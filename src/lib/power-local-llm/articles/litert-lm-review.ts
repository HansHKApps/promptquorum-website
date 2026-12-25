// LiteRT-LM Review: A Runtime for .litertlm Models, Not a Chat App
// Slug: litert-lm-review
// Companion to: llama-cpp-explained, koboldcpp-review, openllm-review, ollitert-review
// Sources (all read 2026-12-25, no hands-on testing): developers.google.com/edge/litert-lm (home, overview, CLI, Python guides;
// ai.google.dev redirects there), the google-ai-edge/LiteRT-LM README, serve command source, v0.21.0 release notes and open issues
// #3087, #3508, #4001. Speed and size figures are Google's. Free, no prices, so non-EN blocks carry no currency figures.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://ai.google.dev/edge/litert-lm",
    "nugget": {
      "angle": "runs .litertlm files, not a chat app",
      "fact": "The CLI guide says the command line tool runs .litertlm models; LiteRT-LM is a runtime with a CLI and language APIs rather than an end-user chat app.",
      "sourceUrl": "https://developers.google.com/edge/litert-lm/cli",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Mobile & Edge LLMs",
    "title": "LiteRT-LM Review: A Runtime for .litertlm Models, Not a Chat App",
    "seoTitle": "LiteRT-LM: A Runtime for .litertlm Models, Not an App",
    "intro": "LiteRT-LM is Google’s open-source layer for running language models on your own devices, from Android phones to a Raspberry Pi. The current release is v0.21.0, published on 17 December 2026. This review is based on the [official LiteRT-LM pages](https://developers.google.com/edge/litert-lm) and the [GitHub repository](https://github.com/google-ai-edge/LiteRT-LM), read on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "LiteRT-LM is Google’s open-source runtime for local AI on phones, desktops and Raspberry Pi. It runs .litertlm files. Setup, open issues, alternatives.",
    "twitterDescription": "LiteRT-LM is Google’s open-source runtime for local AI on phones, desktops and Raspberry Pi. It runs .litertlm files. Setup, open issues, alternatives.",
    "audience": "Developers who want to embed a language model in an app, and users who want a command-line runtime with a local API.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "LiteRT-LM review",
    "targetKeywords": [
      "litert-lm",
      "litert lm review",
      "google ai edge llm runtime",
      ".litertlm format",
      "on-device llm android",
      "litert-lm cli"
    ],
    "current_hardware_mentioned": [
      "Android phones",
      "iPhone",
      "Raspberry Pi 5",
      "Mac",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LiteRT-LM is a free, Apache-2.0 runtime from Google for running language models on your own hardware.** **Its [command-line tool](https://developers.google.com/edge/litert-lm/cli) runs models in the .litertlm format, so it is a developer building block rather than a ready-made chat app.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can I use LiteRT-LM without writing code?",
        "answer": "Partly. The CLI gives an interactive chat in the terminal, and the README shows it running a model from Hugging Face in one command.",
        "bullets": [
          "Install with uv or pip.",
          "Models come as .litertlm files; pre-converted ones are on Hugging Face.",
          "The CLI can start an OpenAI-compatible server.",
          "For a touch app, Google points to AI Edge Gallery."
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
        "label": "Before You Install LiteRT-LM",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is LiteRT-LM?",
        "anchor": "what-is"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Key Features",
        "anchor": "key-features"
      },
      {
        "label": "Data, Privacy and License",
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
            "text": "LiteRT-LM is Google’s open-source runtime that executes language models directly on phones, computers and small boards."
          },
          {
            "type": "plain-terms",
            "text": "It is the engine part: you bring a model file and either use the terminal or build your own app on top."
          }
        ],
        "items": [
          "Release: v0.21.0 on 17 December 2026, so no stale-project warning applies.",
          "Platforms: Android, iOS, web, Linux, macOS, Windows and Raspberry Pi.",
          "APIs: Python, Kotlin and C++ are listed as stable; Swift and JavaScript as early preview.",
          "Flutter support is community-maintained.",
          "Maker: Google; license Apache-2.0."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install LiteRT-LM",
        "content": "**Check that the model you want exists as a .litertlm file.**",
        "items": [
          "What a quick install does not show: the [CLI guide](https://developers.google.com/edge/litert-lm/cli) describes running .litertlm models, so a model in another format has to be converted or replaced.",
          "Known limit: the Python wheels of [v0.21.0](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0) require Python 3.11 or newer.",
          "Be careful: open user reports describe GPU and NPU problems, for example [scrambled digits on an Adreno 840](https://github.com/google-ai-edge/LiteRT-LM/issues/4001) and [lost prefill chunks on some NPUs](https://github.com/google-ai-edge/LiteRT-LM/issues/3508).",
          "Alternatives: [llama.cpp](/power-local-llm/llama-cpp-explained), [KoboldCpp](/power-local-llm/koboldcpp-review) or [OpenLLM](/power-local-llm/openllm-review).",
          "What this page adds: the format constraint, the API maturity levels and open hardware reports in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested LiteRT-LM."
      },
      "overview": {
        "id": "what-is",
        "title": "What Is LiteRT-LM?",
        "content": [
          "**LiteRT-LM is the orchestration layer that runs language models on top of Google’s LiteRT.** Google says it powers on-device features in Chrome, Chromebook Plus and Pixel Watch.",
          "It handles text, vision and audio input and function calling. The overview lists Gemma, EmbeddingGemma 2, Llama, Phi-4 and Qwen among supported models, with converted files on [Hugging Face](https://huggingface.co/litert-community)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The quickest route on a computer is `uv tool install litert-lm`; the [repository](https://github.com/google-ai-edge/LiteRT-LM) also documents building from source.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Website",
            "How to get it": "[LiteRT-LM](https://developers.google.com/edge/litert-lm)"
          },
          {
            "Option": "Command line",
            "How to get it": "`uv tool install litert-lm`, or pip ([CLI guide](https://developers.google.com/edge/litert-lm/cli))"
          },
          {
            "Option": "Python",
            "How to get it": "`pip install litert-lm-api` ([Python guide](https://developers.google.com/edge/litert-lm/python))"
          },
          {
            "Option": "Release files",
            "How to get it": "[v0.21.0 on GitHub](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0)"
          },
          {
            "Option": "No-code trial",
            "How to get it": "[Google AI Edge Gallery](/power-local-llm/google-ai-edge-gallery-review) on Android and iOS"
          }
        ],
        "note": "Using the --from-huggingface-repo option downloads the model from Hugging Face first."
      },
      "features": {
        "id": "key-features",
        "title": "Key Features",
        "content": [
          "**These points come from Google’s documentation and source code; none was tested here.**"
        ],
        "items": [
          "**Local server.** The CLI has a serve command for an OpenAI-compatible API; in the [source](https://github.com/google-ai-edge/LiteRT-LM/blob/main/python/litert_lm_cli/commands/serve/module.py) it listens on 127.0.0.1, port 9379, by default.",
          "**Hardware acceleration.** CPU, GPU and NPU backends; v0.21.0 added Windows ARM64 builds.",
          "**Speculative decoding.** The README shows Gemma 4 with multi-token prediction switched on.",
          "**Google’s own figures.** The [overview](https://developers.google.com/edge/litert-lm/overview) reports 160 tokens per second decode for Gemma-4-E2B (2.58 GB) on a MacBook Pro M4 Max GPU and 8 on a Raspberry Pi 5 CPU."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data, Privacy and License",
        "content": [
          "**Inference runs on your own device.** Downloading models contacts Hugging Face, and an app built on LiteRT-LM has its own data practices, which you need to check separately.",
          "The code is licensed under Apache-2.0 ([repository](https://github.com/google-ai-edge/LiteRT-LM)). Model weights carry their own licenses; check each model card."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "License / price",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[llama.cpp](/power-local-llm/llama-cpp-explained)",
            "Platforms": "Mac, Windows, Linux",
            "License / price": "MIT",
            "Key difference": "C++ engine for GGUF models with a very wide base of tools"
          },
          {
            "App": "[KoboldCpp](/power-local-llm/koboldcpp-review)",
            "Platforms": "Mac, Windows, Linux",
            "License / price": "AGPL 3.0",
            "Key difference": "llama.cpp-based package with a built-in interface"
          },
          {
            "App": "[OpenLLM](/power-local-llm/openllm-review)",
            "Platforms": "Self-hosted",
            "License / price": "Apache-2.0",
            "Key difference": "Server for open-source models behind an OpenAI-compatible API"
          },
          {
            "App": "[OlliteRT](/power-local-llm/ollitert-review)",
            "Platforms": "Android",
            "License / price": "Apache-2.0",
            "Key difference": "Ready Android server app that uses LiteRT-LM underneath"
          }
        ],
        "note": "Descriptions come from the directory records; none was benchmarked against LiteRT-LM."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does LiteRT-LM run GGUF files?",
            "a": "The documentation describes the .litertlm format and does not list GGUF. Use llama.cpp or KoboldCpp for GGUF."
          },
          {
            "q": "Does it work on an iPhone?",
            "a": "iOS is a listed platform and the Swift API is marked early preview. An [open user report](https://github.com/google-ai-edge/LiteRT-LM/issues/3087) describes a hang with Gemma 4 E4B on the iOS GPU backend."
          },
          {
            "q": "Is it the same as AI Edge Gallery?",
            "a": "No. The Gallery is Google’s experimental demo app; LiteRT-LM is the runtime it uses."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "LiteRT-LM fits developers who ship on-device models across Android, iOS, web and desktop, and tinkerers who want a small local server. It is a poor match if your models are GGUF files or you want a finished chat window. Check the open issues for your chip before building on a GPU or NPU backend."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[LiteRT-LM pages](https://developers.google.com/edge/litert-lm) — overview, CLI and Python guides.",
          "[GitHub repository](https://github.com/google-ai-edge/LiteRT-LM) — README and license.",
          "[v0.21.0 release notes](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0) — changes and date.",
          "[Serve command source](https://github.com/google-ai-edge/LiteRT-LM/blob/main/python/litert_lm_cli/commands/serve/module.py) — default address and port.",
          "Open issues [#3087](https://github.com/google-ai-edge/LiteRT-LM/issues/3087), [#3508](https://github.com/google-ai-edge/LiteRT-LM/issues/3508) and [#4001](https://github.com/google-ai-edge/LiteRT-LM/issues/4001) — user reports."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[llama.cpp Explained](/power-local-llm/llama-cpp-explained) — the common engine for GGUF models.",
          "[OlliteRT Review](/power-local-llm/ollitert-review) — an Android server built on LiteRT-LM.",
          "[Google AI Edge Gallery Review](/power-local-llm/google-ai-edge-gallery-review) — Google’s demo app.",
          "[Local AI App Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "LiteRT-LM: A Runtime for .litertlm Models, Not an App",
      "description": "LiteRT-LM is Google’s open-source runtime for local AI on phones, desktops and Raspberry Pi. It runs .litertlm files. Setup, open issues, alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/litert-lm-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "url": "https://www.promptquorum.com/author/hans-kuepper"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "LiteRT-LM"
        },
        {
          "@type": "Thing",
          "name": "On-device LLM inference"
        },
        {
          "@type": "Thing",
          "name": "Google AI Edge"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/litert-lm-review"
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
          "name": "LiteRT-LM Review",
          "item": "https://www.promptquorum.com/power-local-llm/litert-lm-review"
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
    "title": "LiteRT-LM im Überblick: Laufzeit für .litertlm-Modelle, keine Chat-App",
    "seoTitle": "LiteRT-LM: Laufzeit für .litertlm, keine Chat-App",
    "intro": "LiteRT-LM ist Googles quelloffene Schicht, um Sprachmodelle auf eigenen Geräten auszuführen, vom Android-Telefon bis zum Raspberry Pi. Die aktuelle Version ist v0.21.0 vom 17. Dezember 2026. Diese Übersicht stützt sich auf die [offiziellen LiteRT-LM-Seiten](https://developers.google.com/edge/litert-lm?hl=de) und das [GitHub-Repository](https://github.com/google-ai-edge/LiteRT-LM), gelesen am 25. Dezember 2026; PromptQuorum hat LiteRT-LM weder installiert noch getestet.",
    "metaDescription": "LiteRT-LM ist Googles offene Laufzeit für lokale KI auf Handy, PC und Raspberry Pi. Sie führt .litertlm-Dateien aus. Einrichtung, Probleme, Alternativen.",
    "twitterDescription": "LiteRT-LM ist Googles offene Laufzeit für lokale KI auf Handy, PC und Raspberry Pi. Sie führt .litertlm-Dateien aus. Einrichtung, Probleme, Alternativen.",
    "audience": "Entwickler, die ein Sprachmodell in eine App einbauen wollen, und Nutzer, die eine Kommandozeilen-Laufzeit mit lokaler API suchen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "LiteRT-LM Erfahrungen",
    "targetKeywords": [
      "litert-lm",
      "litert lm deutsch",
      "google ai edge llm laufzeit",
      ".litertlm format",
      "llm auf android offline",
      "litert-lm cli"
    ],
    "current_hardware_mentioned": [
      "Android phones",
      "iPhone",
      "Raspberry Pi 5",
      "Mac",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LiteRT-LM ist eine kostenlose Laufzeit von Google unter Apache-2.0, die Sprachmodelle auf eigener Hardware ausführt.** **Das [Kommandozeilenwerkzeug](https://developers.google.com/edge/litert-lm/cli?hl=de) führt Modelle im Format .litertlm aus; es ist ein Baustein für Entwickler, keine fertige Chat-App.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann ich LiteRT-LM ohne Programmieren nutzen?",
        "answer": "Teilweise. Die CLI bietet einen interaktiven Chat im Terminal, und laut README startet ein Befehl ein Modell direkt von Hugging Face.",
        "bullets": [
          "Installation mit uv oder pip.",
          "Modelle liegen als .litertlm-Dateien vor; konvertierte gibt es auf Hugging Face.",
          "Die CLI kann einen OpenAI-kompatiblen Server starten.",
          "Für eine Touch-App verweist Google auf AI Edge Gallery."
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
        "label": "Bevor Sie LiteRT-LM installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist LiteRT-LM?",
        "anchor": "what-is"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Wichtige Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Daten, Datenschutz und Lizenz",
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
            "text": "LiteRT-LM ist Googles quelloffene Laufzeit, die Sprachmodelle direkt auf Telefonen, Rechnern und Einplatinencomputern ausführt."
          },
          {
            "type": "plain-terms",
            "text": "Es ist der Motor: Sie bringen eine Modelldatei mit und nutzen das Terminal oder bauen Ihre eigene App darauf."
          }
        ],
        "items": [
          "Version: v0.21.0 vom 17. Dezember 2026, daher kein Hinweis auf ein verwaistes Projekt.",
          "Plattformen: Android, iOS, Web, Linux, macOS, Windows und Raspberry Pi.",
          "APIs: Python, Kotlin und C++ gelten als stabil; Swift und JavaScript als frühe Vorschau.",
          "Die Flutter-Unterstützung pflegt die Community.",
          "Anbieter: Google; Lizenz Apache-2.0."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie LiteRT-LM installieren",
        "content": "**Prüfen Sie, ob Ihr Wunschmodell als .litertlm-Datei vorliegt.**",
        "items": [
          "Was die schnelle Installation nicht zeigt: Die [CLI-Anleitung](https://developers.google.com/edge/litert-lm/cli?hl=de) beschreibt das Ausführen von .litertlm-Modellen; ein Modell in anderem Format muss konvertiert oder ersetzt werden.",
          "Bekannte Grenze: Die Python-Pakete von [v0.21.0](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0) verlangen Python 3.11 oder neuer.",
          "Vorsicht: Offene Nutzerberichte beschreiben GPU- und NPU-Probleme, etwa [vertauschte Ziffern auf einer Adreno 840](https://github.com/google-ai-edge/LiteRT-LM/issues/4001) und [verlorene Prefill-Blöcke auf manchen NPUs](https://github.com/google-ai-edge/LiteRT-LM/issues/3508).",
          "Alternativen: [llama.cpp](/de/power-local-llm/llama-cpp-explained), [KoboldCpp](/de/power-local-llm/koboldcpp-review) oder [OpenLLM](/de/power-local-llm/openllm-review).",
          "Was diese Seite ergänzt: die Formatbindung, den Reifegrad der APIs und offene Hardware-Berichte an einem Ort."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat LiteRT-LM nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist LiteRT-LM?",
        "content": [
          "**LiteRT-LM ist die Orchestrierungsschicht, die Sprachmodelle auf Googles LiteRT ausführt.** Laut Google steckt sie hinter geräteinternen Funktionen in Chrome, Chromebook Plus und Pixel Watch.",
          "Sie verarbeitet Text-, Bild- und Audioeingaben sowie Funktionsaufrufe. Die Übersicht nennt unter anderem Gemma, EmbeddingGemma 2, Llama, Phi-4 und Qwen; konvertierte Dateien liegen auf [Hugging Face](https://huggingface.co/litert-community)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "content": [
          "**Am schnellsten geht es am Rechner mit `uv tool install litert-lm`; das [Repository](https://github.com/google-ai-edge/LiteRT-LM) beschreibt auch den Bau aus dem Quellcode.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Website",
            "So erhalten Sie es": "[LiteRT-LM](https://developers.google.com/edge/litert-lm?hl=de)"
          },
          {
            "Option": "Kommandozeile",
            "So erhalten Sie es": "`uv tool install litert-lm` oder pip ([CLI-Anleitung](https://developers.google.com/edge/litert-lm/cli?hl=de))"
          },
          {
            "Option": "Python",
            "So erhalten Sie es": "`pip install litert-lm-api` ([Python-Anleitung](https://developers.google.com/edge/litert-lm/python?hl=de))"
          },
          {
            "Option": "Release-Dateien",
            "So erhalten Sie es": "[v0.21.0 auf GitHub](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0)"
          },
          {
            "Option": "Test ohne Code",
            "So erhalten Sie es": "[Google AI Edge Gallery](/de/power-local-llm/google-ai-edge-gallery-review) für Android und iOS"
          }
        ],
        "note": "Mit der Option --from-huggingface-repo wird das Modell zuerst von Hugging Face geladen."
      },
      "features": {
        "id": "key-features",
        "title": "Wichtige Funktionen",
        "content": [
          "**Diese Punkte stammen aus Googles Dokumentation und dem Quellcode; keiner wurde hier getestet.**"
        ],
        "items": [
          "**Lokaler Server.** Der Befehl serve stellt eine OpenAI-kompatible API bereit; laut [Quellcode](https://github.com/google-ai-edge/LiteRT-LM/blob/main/python/litert_lm_cli/commands/serve/module.py) standardmäßig auf 127.0.0.1, Port 9379.",
          "**Hardwarebeschleunigung.** Backends für CPU, GPU und NPU; v0.21.0 brachte Builds für Windows ARM64.",
          "**Spekulatives Decoding.** Das README zeigt Gemma 4 mit aktivierter Multi-Token-Vorhersage.",
          "**Googles eigene Werte.** Die [Übersicht](https://developers.google.com/edge/litert-lm/overview?hl=de) nennt für Gemma-4-E2B (2,58 GB) 160 Token pro Sekunde beim Dekodieren auf der GPU eines MacBook Pro M4 Max und 8 auf der CPU eines Raspberry Pi 5."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Daten, Datenschutz und Lizenz",
        "content": [
          "**Die Inferenz läuft auf Ihrem Gerät.** Beim Herunterladen von Modellen wird Hugging Face kontaktiert, und eine auf LiteRT-LM gebaute App hat eigene Datenpraktiken, die Sie separat prüfen müssen.",
          "Der Code steht unter Apache-2.0 ([Repository](https://github.com/google-ai-edge/LiteRT-LM)). Für Modellgewichte gelten eigene Lizenzen; sehen Sie in die jeweilige Modellkarte."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz / Preis",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[llama.cpp](/de/power-local-llm/llama-cpp-explained)",
            "Plattformen": "Mac, Windows, Linux",
            "Lizenz / Preis": "MIT",
            "Wichtigster Unterschied": "C++-Engine für GGUF-Modelle mit sehr breitem Werkzeugumfeld"
          },
          {
            "App": "[KoboldCpp](/de/power-local-llm/koboldcpp-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Lizenz / Preis": "AGPL 3.0",
            "Wichtigster Unterschied": "Paket auf llama.cpp-Basis mit eingebauter Oberfläche"
          },
          {
            "App": "[OpenLLM](/de/power-local-llm/openllm-review)",
            "Plattformen": "Selbst gehostet",
            "Lizenz / Preis": "Apache-2.0",
            "Wichtigster Unterschied": "Server für offene Modelle hinter OpenAI-kompatibler API"
          },
          {
            "App": "[OlliteRT](/de/power-local-llm/ollitert-review)",
            "Plattformen": "Android",
            "Lizenz / Preis": "Apache-2.0",
            "Wichtigster Unterschied": "Fertige Android-Server-App auf LiteRT-LM-Basis"
          }
        ],
        "note": "Die Beschreibungen stammen aus den Verzeichniseinträgen; nichts wurde gegen LiteRT-LM gemessen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Führt LiteRT-LM GGUF-Dateien aus?",
            "a": "Die Dokumentation beschreibt das Format .litertlm und führt GGUF nicht auf. Für GGUF eignen sich llama.cpp oder KoboldCpp."
          },
          {
            "q": "Läuft es auf dem iPhone?",
            "a": "iOS ist als Plattform genannt, die Swift-API als frühe Vorschau markiert. Ein [offener Nutzerbericht](https://github.com/google-ai-edge/LiteRT-LM/issues/3087) beschreibt ein Hängen mit Gemma 4 E4B auf dem iOS-GPU-Backend."
          },
          {
            "q": "Ist das dasselbe wie AI Edge Gallery?",
            "a": "Nein. Die Gallery ist Googles experimentelle Demo-App; LiteRT-LM ist die Laufzeit darunter."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "LiteRT-LM passt zu Entwicklern, die Modelle auf Android, iOS, im Web und am Desktop ausliefern, und zu Bastlern, die einen kleinen lokalen Server suchen. Weniger geeignet ist es, wenn Ihre Modelle GGUF-Dateien sind oder Sie ein fertiges Chatfenster wollen. Prüfen Sie vor dem Einsatz von GPU oder NPU die offenen Meldungen zu Ihrem Chip."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[LiteRT-LM-Seiten](https://developers.google.com/edge/litert-lm?hl=de) — Übersicht, CLI- und Python-Anleitung.",
          "[GitHub-Repository](https://github.com/google-ai-edge/LiteRT-LM) — README und Lizenz.",
          "[Release Notes v0.21.0](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0) — Änderungen und Datum.",
          "[Quellcode des serve-Befehls](https://github.com/google-ai-edge/LiteRT-LM/blob/main/python/litert_lm_cli/commands/serve/module.py) — Standardadresse und Port.",
          "Offene Issues [#3087](https://github.com/google-ai-edge/LiteRT-LM/issues/3087), [#3508](https://github.com/google-ai-edge/LiteRT-LM/issues/3508) und [#4001](https://github.com/google-ai-edge/LiteRT-LM/issues/4001) — Nutzerberichte."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[llama.cpp erklärt](/de/power-local-llm/llama-cpp-explained) — die verbreitete Engine für GGUF-Modelle.",
          "[OlliteRT im Überblick](/de/power-local-llm/ollitert-review) — ein Android-Server auf LiteRT-LM.",
          "[Google AI Edge Gallery im Überblick](/de/power-local-llm/google-ai-edge-gallery-review) — Googles Demo-App.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "LiteRT-LM : un moteur pour modèles .litertlm, pas une appli de chat",
    "seoTitle": "LiteRT-LM : un moteur .litertlm, pas une appli de chat",
    "intro": "LiteRT-LM est la couche open source de Google qui exécute des modèles de langage sur vos propres appareils, du téléphone Android au Raspberry Pi. La version actuelle est la v0.21.0, publiée le 17 décembre 2026. Cet article s’appuie sur les [pages officielles de LiteRT-LM](https://developers.google.com/edge/litert-lm?hl=fr) et le [dépôt GitHub](https://github.com/google-ai-edge/LiteRT-LM), consultés le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.",
    "metaDescription": "LiteRT-LM est le moteur libre de Google pour l’IA locale sur téléphone, PC et Raspberry Pi. Il exécute des fichiers .litertlm. Limites et alternatives.",
    "twitterDescription": "LiteRT-LM est le moteur libre de Google pour l’IA locale sur téléphone, PC et Raspberry Pi. Il exécute des fichiers .litertlm. Limites et alternatives.",
    "audience": "Les développeurs qui veulent intégrer un modèle dans une application et ceux qui cherchent un moteur en ligne de commande avec API locale.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "LiteRT-LM avis",
    "targetKeywords": [
      "litert-lm",
      "litert lm avis",
      "moteur llm google ai edge",
      "format .litertlm",
      "llm sur android hors ligne",
      "litert-lm cli"
    ],
    "current_hardware_mentioned": [
      "Android phones",
      "iPhone",
      "Raspberry Pi 5",
      "Mac",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LiteRT-LM est un moteur gratuit de Google, sous licence Apache-2.0, pour exécuter des modèles de langage sur votre matériel.** **Son [outil en ligne de commande](https://developers.google.com/edge/litert-lm/cli?hl=fr) exécute des modèles au format .litertlm : c’est une brique pour développeurs, pas une application de chat prête à l’emploi.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Peut-on utiliser LiteRT-LM sans programmer ?",
        "answer": "En partie. La CLI propose un chat interactif dans le terminal, et le README montre une commande qui lance un modèle depuis Hugging Face.",
        "bullets": [
          "Installation avec uv ou pip.",
          "Les modèles sont des fichiers .litertlm, disponibles convertis sur Hugging Face.",
          "La CLI peut démarrer un serveur compatible OpenAI.",
          "Pour une application tactile, Google renvoie vers AI Edge Gallery."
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
        "label": "Avant d’installer LiteRT-LM",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que LiteRT-LM ?",
        "anchor": "what-is"
      },
      {
        "label": "Se le procurer",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions principales",
        "anchor": "key-features"
      },
      {
        "label": "Données, confidentialité et licence",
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
            "text": "LiteRT-LM est le moteur open source de Google qui exécute des modèles de langage sur téléphones, ordinateurs et cartes compactes."
          },
          {
            "type": "plain-terms",
            "text": "C’est le moteur seul : vous apportez un fichier de modèle, puis utilisez le terminal ou construisez votre propre application."
          }
        ],
        "items": [
          "Version : v0.21.0 du 17 décembre 2026, donc pas d’alerte de projet délaissé.",
          "Plateformes : Android, iOS, web, Linux, macOS, Windows et Raspberry Pi.",
          "API : Python, Kotlin et C++ sont indiquées stables ; Swift et JavaScript en préversion.",
          "La prise en charge de Flutter est maintenue par la communauté.",
          "Éditeur : Google ; licence Apache-2.0."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer LiteRT-LM",
        "content": "**Vérifiez que le modèle voulu existe en fichier .litertlm.**",
        "items": [
          "Ce que l’installation rapide ne montre pas : le [guide de la CLI](https://developers.google.com/edge/litert-lm/cli?hl=fr) décrit l’exécution de modèles .litertlm ; un autre format doit être converti ou remplacé.",
          "Limite connue : les paquets Python de la [v0.21.0](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0) exigent Python 3.11 ou plus.",
          "Prudence : des signalements ouverts d’utilisateurs décrivent des problèmes GPU et NPU, par exemple des [chiffres brouillés sur Adreno 840](https://github.com/google-ai-edge/LiteRT-LM/issues/4001) et des [blocs de préremplissage perdus sur certains NPU](https://github.com/google-ai-edge/LiteRT-LM/issues/3508).",
          "Alternatives : [llama.cpp](/fr/power-local-llm/llama-cpp-explained), [KoboldCpp](/fr/power-local-llm/koboldcpp-review) ou [OpenLLM](/fr/power-local-llm/openllm-review).",
          "Ce que cette page apporte : la contrainte de format, la maturité des API et les signalements matériels au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé LiteRT-LM."
      },
      "overview": {
        "id": "what-is",
        "title": "Qu’est-ce que LiteRT-LM ?",
        "content": [
          "**LiteRT-LM est la couche d’orchestration qui fait tourner des modèles de langage sur LiteRT de Google.** Selon Google, elle alimente des fonctions embarquées dans Chrome, Chromebook Plus et Pixel Watch.",
          "Elle gère le texte, l’image et l’audio en entrée ainsi que les appels de fonctions. La présentation cite notamment Gemma, EmbeddingGemma 2, Llama, Phi-4 et Qwen, avec des fichiers convertis sur [Hugging Face](https://huggingface.co/litert-community)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": [
          "**Sur ordinateur, le plus rapide est `uv tool install litert-lm` ; le [dépôt](https://github.com/google-ai-edge/LiteRT-LM) documente aussi la compilation.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Site web",
            "Comment l’obtenir": "[LiteRT-LM](https://developers.google.com/edge/litert-lm?hl=fr)"
          },
          {
            "Option": "Ligne de commande",
            "Comment l’obtenir": "`uv tool install litert-lm`, ou pip ([guide CLI](https://developers.google.com/edge/litert-lm/cli?hl=fr))"
          },
          {
            "Option": "Python",
            "Comment l’obtenir": "`pip install litert-lm-api` ([guide Python](https://developers.google.com/edge/litert-lm/python?hl=fr))"
          },
          {
            "Option": "Fichiers de version",
            "Comment l’obtenir": "[v0.21.0 sur GitHub](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0)"
          },
          {
            "Option": "Essai sans code",
            "Comment l’obtenir": "[Google AI Edge Gallery](/fr/power-local-llm/google-ai-edge-gallery-review) sur Android et iOS"
          }
        ],
        "note": "L’option --from-huggingface-repo télécharge d’abord le modèle depuis Hugging Face."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions principales",
        "content": [
          "**Ces points viennent de la documentation et du code de Google ; aucun n’a été testé ici.**"
        ],
        "items": [
          "**Serveur local.** La commande serve fournit une API compatible OpenAI ; dans le [code source](https://github.com/google-ai-edge/LiteRT-LM/blob/main/python/litert_lm_cli/commands/serve/module.py), elle écoute par défaut sur 127.0.0.1, port 9379.",
          "**Accélération matérielle.** Moteurs CPU, GPU et NPU ; la v0.21.0 ajoute des builds Windows ARM64.",
          "**Décodage spéculatif.** Le README montre Gemma 4 avec la prédiction multi-tokens activée.",
          "**Chiffres de Google.** La [présentation](https://developers.google.com/edge/litert-lm/overview?hl=fr) indique pour Gemma-4-E2B (2,58 Go) 160 tokens par seconde au décodage sur le GPU d’un MacBook Pro M4 Max et 8 sur le CPU d’un Raspberry Pi 5."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Données, confidentialité et licence",
        "content": [
          "**L’inférence s’exécute sur votre appareil.** Le téléchargement de modèles contacte Hugging Face, et une application bâtie sur LiteRT-LM a ses propres pratiques de données à vérifier séparément.",
          "Le code est sous licence Apache-2.0 ([dépôt](https://github.com/google-ai-edge/LiteRT-LM)). Les poids des modèles ont leurs propres licences : consultez chaque fiche."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Licence / prix",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[llama.cpp](/fr/power-local-llm/llama-cpp-explained)",
            "Plateformes": "Mac, Windows, Linux",
            "Licence / prix": "MIT",
            "Différence principale": "Moteur C++ pour modèles GGUF, avec un très large écosystème"
          },
          {
            "Application": "[KoboldCpp](/fr/power-local-llm/koboldcpp-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Licence / prix": "AGPL 3.0",
            "Différence principale": "Paquet basé sur llama.cpp avec interface intégrée"
          },
          {
            "Application": "[OpenLLM](/fr/power-local-llm/openllm-review)",
            "Plateformes": "Auto-hébergé",
            "Licence / prix": "Apache-2.0",
            "Différence principale": "Serveur de modèles libres derrière une API compatible OpenAI"
          },
          {
            "Application": "[OlliteRT](/fr/power-local-llm/ollitert-review)",
            "Plateformes": "Android",
            "Licence / prix": "Apache-2.0",
            "Différence principale": "Application serveur Android prête, bâtie sur LiteRT-LM"
          }
        ],
        "note": "Les descriptions viennent des fiches de l’annuaire ; aucun comparatif de performance n’a été réalisé."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "LiteRT-LM lit-il les fichiers GGUF ?",
            "a": "La documentation décrit le format .litertlm et ne mentionne pas GGUF. Pour le GGUF, utilisez llama.cpp ou KoboldCpp."
          },
          {
            "q": "Fonctionne-t-il sur iPhone ?",
            "a": "iOS figure parmi les plateformes et l’API Swift est en préversion. Un [signalement ouvert](https://github.com/google-ai-edge/LiteRT-LM/issues/3087) décrit un blocage avec Gemma 4 E4B sur le moteur GPU d’iOS."
          },
          {
            "q": "Est-ce la même chose qu’AI Edge Gallery ?",
            "a": "Non. La Gallery est l’application de démonstration expérimentale de Google ; LiteRT-LM est le moteur qu’elle utilise."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "LiteRT-LM convient aux développeurs qui embarquent des modèles sur Android, iOS, le web et le bureau, et aux bricoleurs qui veulent un petit serveur local. Il convient mal si vos modèles sont en GGUF ou si vous voulez une fenêtre de chat toute faite. Consultez les tickets ouverts pour votre puce avant de miser sur le GPU ou le NPU."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Pages LiteRT-LM](https://developers.google.com/edge/litert-lm?hl=fr) — présentation, guides CLI et Python.",
          "[Dépôt GitHub](https://github.com/google-ai-edge/LiteRT-LM) — README et licence.",
          "[Notes de la v0.21.0](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0) — changements et date.",
          "[Code de la commande serve](https://github.com/google-ai-edge/LiteRT-LM/blob/main/python/litert_lm_cli/commands/serve/module.py) — adresse et port par défaut.",
          "Tickets ouverts [#3087](https://github.com/google-ai-edge/LiteRT-LM/issues/3087), [#3508](https://github.com/google-ai-edge/LiteRT-LM/issues/3508) et [#4001](https://github.com/google-ai-edge/LiteRT-LM/issues/4001) — signalements d’utilisateurs."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[llama.cpp expliqué](/fr/power-local-llm/llama-cpp-explained) — le moteur courant pour les modèles GGUF.",
          "[Présentation d’OlliteRT](/fr/power-local-llm/ollitert-review) — un serveur Android bâti sur LiteRT-LM.",
          "[Présentation de Google AI Edge Gallery](/fr/power-local-llm/google-ai-edge-gallery-review) — l’application de démonstration.",
          "[Annuaire des applications d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "LiteRT-LM: un motor para modelos .litertlm, no una app de chat",
    "seoTitle": "LiteRT-LM: motor para modelos .litertlm, no app de chat",
    "intro": "LiteRT-LM es la capa de código abierto de Google para ejecutar modelos de lenguaje en tus propios dispositivos, desde un Android hasta una Raspberry Pi. La versión actual es la v0.21.0, publicada el 17 de diciembre de 2026. Este artículo se basa en las [páginas oficiales de LiteRT-LM](https://developers.google.com/edge/litert-lm?hl=es) y el [repositorio de GitHub](https://github.com/google-ai-edge/LiteRT-LM), consultados el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "LiteRT-LM es el motor abierto de Google para IA local en móvil, PC y Raspberry Pi. Ejecuta archivos .litertlm. Instalación, fallos y alternativas.",
    "twitterDescription": "LiteRT-LM es el motor abierto de Google para IA local en móvil, PC y Raspberry Pi. Ejecuta archivos .litertlm. Instalación, fallos y alternativas.",
    "audience": "Desarrolladores que quieren integrar un modelo en una app y usuarios que buscan un motor de línea de comandos con API local.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "LiteRT-LM opiniones",
    "targetKeywords": [
      "litert-lm",
      "litert lm español",
      "motor llm google ai edge",
      "formato .litertlm",
      "llm en android sin conexión",
      "litert-lm cli"
    ],
    "current_hardware_mentioned": [
      "Android phones",
      "iPhone",
      "Raspberry Pi 5",
      "Mac",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LiteRT-LM es un motor gratuito de Google, con licencia Apache-2.0, para ejecutar modelos de lenguaje en tu propio hardware.** **Su [herramienta de línea de comandos](https://developers.google.com/edge/litert-lm/cli?hl=es) ejecuta modelos en formato .litertlm: es una pieza para desarrolladores, no una app de chat lista.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puedo usar LiteRT-LM sin programar?",
        "answer": "En parte. La CLI ofrece un chat interactivo en el terminal y el README muestra un comando que ejecuta un modelo desde Hugging Face.",
        "bullets": [
          "Se instala con uv o pip.",
          "Los modelos son archivos .litertlm; hay versiones convertidas en Hugging Face.",
          "La CLI puede iniciar un servidor compatible con OpenAI.",
          "Para una app táctil, Google remite a AI Edge Gallery."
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
        "label": "Antes de instalar LiteRT-LM",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es LiteRT-LM?",
        "anchor": "what-is"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones principales",
        "anchor": "key-features"
      },
      {
        "label": "Datos, privacidad y licencia",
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
            "text": "LiteRT-LM es el motor de código abierto de Google que ejecuta modelos de lenguaje en teléfonos, ordenadores y placas pequeñas."
          },
          {
            "type": "plain-terms",
            "text": "Es solo el motor: aportas un archivo de modelo y usas el terminal o construyes tu propia app encima."
          }
        ],
        "items": [
          "Versión: v0.21.0 del 17 de diciembre de 2026, así que no corresponde aviso de proyecto abandonado.",
          "Plataformas: Android, iOS, web, Linux, macOS, Windows y Raspberry Pi.",
          "API: Python, Kotlin y C++ figuran como estables; Swift y JavaScript como vista previa.",
          "El soporte para Flutter lo mantiene la comunidad.",
          "Fabricante: Google; licencia Apache-2.0."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar LiteRT-LM",
        "content": "**Comprueba que el modelo que quieres existe como archivo .litertlm.**",
        "items": [
          "Lo que no muestra la instalación rápida: la [guía de la CLI](https://developers.google.com/edge/litert-lm/cli?hl=es) describe la ejecución de modelos .litertlm; otro formato hay que convertirlo o sustituirlo.",
          "Límite conocido: los paquetes de Python de la [v0.21.0](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0) requieren Python 3.11 o posterior.",
          "Cuidado: hay informes de usuarios abiertos sobre problemas de GPU y NPU, como [cifras desordenadas en Adreno 840](https://github.com/google-ai-edge/LiteRT-LM/issues/4001) y [bloques de prefill perdidos en algunas NPU](https://github.com/google-ai-edge/LiteRT-LM/issues/3508).",
          "Alternativas: [llama.cpp](/es/power-local-llm/llama-cpp-explained), [KoboldCpp](/es/power-local-llm/koboldcpp-review) u [OpenLLM](/es/power-local-llm/openllm-review).",
          "Lo que añade esta página: la limitación de formato, la madurez de las API y los informes de hardware en un solo lugar."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado LiteRT-LM."
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es LiteRT-LM?",
        "content": [
          "**LiteRT-LM es la capa de orquestación que ejecuta modelos de lenguaje sobre LiteRT de Google.** Según Google, impulsa funciones en el dispositivo en Chrome, Chromebook Plus y Pixel Watch.",
          "Admite entrada de texto, imagen y audio y llamadas a funciones. El resumen cita Gemma, EmbeddingGemma 2, Llama, Phi-4 y Qwen, entre otros, con archivos convertidos en [Hugging Face](https://huggingface.co/litert-community)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**En un ordenador, lo más rápido es `uv tool install litert-lm`; el [repositorio](https://github.com/google-ai-edge/LiteRT-LM) explica también la compilación.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[LiteRT-LM](https://developers.google.com/edge/litert-lm?hl=es)"
          },
          {
            "Opción": "Línea de comandos",
            "Cómo conseguirlo": "`uv tool install litert-lm` o pip ([guía CLI](https://developers.google.com/edge/litert-lm/cli?hl=es))"
          },
          {
            "Opción": "Python",
            "Cómo conseguirlo": "`pip install litert-lm-api` ([guía de Python](https://developers.google.com/edge/litert-lm/python?hl=es))"
          },
          {
            "Opción": "Archivos de la versión",
            "Cómo conseguirlo": "[v0.21.0 en GitHub](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0)"
          },
          {
            "Opción": "Prueba sin código",
            "Cómo conseguirlo": "[Google AI Edge Gallery](/es/power-local-llm/google-ai-edge-gallery-review) en Android e iOS"
          }
        ],
        "note": "La opción --from-huggingface-repo descarga antes el modelo desde Hugging Face."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones principales",
        "content": [
          "**Estos puntos proceden de la documentación y el código de Google; ninguno se ha probado aquí.**"
        ],
        "items": [
          "**Servidor local.** El comando serve ofrece una API compatible con OpenAI; según el [código](https://github.com/google-ai-edge/LiteRT-LM/blob/main/python/litert_lm_cli/commands/serve/module.py), escucha por defecto en 127.0.0.1, puerto 9379.",
          "**Aceleración por hardware.** Motores de CPU, GPU y NPU; la v0.21.0 añadió compilaciones para Windows ARM64.",
          "**Decodificación especulativa.** El README muestra Gemma 4 con la predicción multitoken activada.",
          "**Cifras de Google.** El [resumen](https://developers.google.com/edge/litert-lm/overview?hl=es) indica para Gemma-4-E2B (2.58 GB) 160 tokens por segundo al decodificar en la GPU de un MacBook Pro M4 Max y 8 en la CPU de una Raspberry Pi 5."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datos, privacidad y licencia",
        "content": [
          "**La inferencia se ejecuta en tu dispositivo.** Al descargar modelos se contacta con Hugging Face, y una app construida sobre LiteRT-LM tiene sus propias prácticas de datos que debes revisar aparte.",
          "El código tiene licencia Apache-2.0 ([repositorio](https://github.com/google-ai-edge/LiteRT-LM)). Los pesos de los modelos tienen licencias propias; revisa cada ficha."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Licencia / precio",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[llama.cpp](/es/power-local-llm/llama-cpp-explained)",
            "Plataformas": "Mac, Windows, Linux",
            "Licencia / precio": "MIT",
            "Diferencia principal": "Motor en C++ para modelos GGUF con un ecosistema muy amplio"
          },
          {
            "Aplicación": "[KoboldCpp](/es/power-local-llm/koboldcpp-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licencia / precio": "AGPL 3.0",
            "Diferencia principal": "Paquete basado en llama.cpp con interfaz integrada"
          },
          {
            "Aplicación": "[OpenLLM](/es/power-local-llm/openllm-review)",
            "Plataformas": "Autoalojado",
            "Licencia / precio": "Apache-2.0",
            "Diferencia principal": "Servidor de modelos abiertos tras una API compatible con OpenAI"
          },
          {
            "Aplicación": "[OlliteRT](/es/power-local-llm/ollitert-review)",
            "Plataformas": "Android",
            "Licencia / precio": "Apache-2.0",
            "Diferencia principal": "App servidor para Android ya lista, basada en LiteRT-LM"
          }
        ],
        "note": "Las descripciones vienen de las fichas del directorio; no se ha medido ninguno frente a LiteRT-LM."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Ejecuta LiteRT-LM archivos GGUF?",
            "a": "La documentación describe el formato .litertlm y no menciona GGUF. Para GGUF usa llama.cpp o KoboldCpp."
          },
          {
            "q": "¿Funciona en un iPhone?",
            "a": "iOS figura como plataforma y la API de Swift está en vista previa. Un [informe abierto de un usuario](https://github.com/google-ai-edge/LiteRT-LM/issues/3087) describe un bloqueo con Gemma 4 E4B en el motor GPU de iOS."
          },
          {
            "q": "¿Es lo mismo que AI Edge Gallery?",
            "a": "No. La Gallery es la app de demostración experimental de Google; LiteRT-LM es el motor que usa."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "LiteRT-LM encaja con desarrolladores que llevan modelos a Android, iOS, web y escritorio, y con quien quiera un servidor local pequeño. Encaja mal si tus modelos son GGUF o quieres una ventana de chat terminada. Revisa las incidencias abiertas de tu chip antes de apoyarte en la GPU o la NPU."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Páginas de LiteRT-LM](https://developers.google.com/edge/litert-lm?hl=es) — resumen y guías de CLI y Python.",
          "[Repositorio de GitHub](https://github.com/google-ai-edge/LiteRT-LM) — README y licencia.",
          "[Notas de la v0.21.0](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0) — cambios y fecha.",
          "[Código del comando serve](https://github.com/google-ai-edge/LiteRT-LM/blob/main/python/litert_lm_cli/commands/serve/module.py) — dirección y puerto por defecto.",
          "Incidencias abiertas [#3087](https://github.com/google-ai-edge/LiteRT-LM/issues/3087), [#3508](https://github.com/google-ai-edge/LiteRT-LM/issues/3508) y [#4001](https://github.com/google-ai-edge/LiteRT-LM/issues/4001) — informes de usuarios."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[llama.cpp explicado](/es/power-local-llm/llama-cpp-explained) — el motor habitual para modelos GGUF.",
          "[Análisis de OlliteRT](/es/power-local-llm/ollitert-review) — un servidor Android basado en LiteRT-LM.",
          "[Análisis de Google AI Edge Gallery](/es/power-local-llm/google-ai-edge-gallery-review) — la app de demostración de Google.",
          "[Directorio de aplicaciones de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "LiteRT-LM: um motor para modelos .litertlm, não um app de chat",
    "seoTitle": "LiteRT-LM: motor para .litertlm, não um app de chat",
    "intro": "O LiteRT-LM é a camada de código aberto do Google para rodar modelos de linguagem nos seus próprios aparelhos, de um celular Android a um Raspberry Pi. A versão atual é a v0.21.0, publicada em 17 de dezembro de 2026. Este texto se baseia nas [páginas oficiais do LiteRT-LM](https://developers.google.com/edge/litert-lm?hl=pt-br) e no [repositório no GitHub](https://github.com/google-ai-edge/LiteRT-LM), consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o software.",
    "metaDescription": "O LiteRT-LM é o motor aberto do Google para IA local em celular, PC e Raspberry Pi. Ele roda arquivos .litertlm. Instalação, falhas e alternativas.",
    "twitterDescription": "O LiteRT-LM é o motor aberto do Google para IA local em celular, PC e Raspberry Pi. Ele roda arquivos .litertlm. Instalação, falhas e alternativas.",
    "audience": "Desenvolvedores que querem embutir um modelo em um app e usuários que procuram um motor de linha de comando com API local.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "LiteRT-LM análise",
    "targetKeywords": [
      "litert-lm",
      "litert lm português",
      "motor llm google ai edge",
      "formato .litertlm",
      "llm no android offline",
      "litert-lm cli"
    ],
    "current_hardware_mentioned": [
      "Android phones",
      "iPhone",
      "Raspberry Pi 5",
      "Mac",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**O LiteRT-LM é um motor gratuito do Google, sob Apache-2.0, para rodar modelos de linguagem no seu próprio hardware.** **A [ferramenta de linha de comando](https://developers.google.com/edge/litert-lm/cli?hl=pt-br) roda modelos no formato .litertlm: é uma peça para desenvolvedores, não um app de chat pronto.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Dá para usar o LiteRT-LM sem programar?",
        "answer": "Em parte. A CLI oferece um chat interativo no terminal, e o README mostra um comando que roda um modelo direto do Hugging Face.",
        "bullets": [
          "Instalação com uv ou pip.",
          "Os modelos são arquivos .litertlm; há versões convertidas no Hugging Face.",
          "A CLI pode iniciar um servidor compatível com OpenAI.",
          "Para um app de toque, o Google indica o AI Edge Gallery."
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
        "label": "Antes de instalar o LiteRT-LM",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é LiteRT-LM?",
        "anchor": "what-is"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Principais recursos",
        "anchor": "key-features"
      },
      {
        "label": "Dados, privacidade e licença",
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
            "text": "O LiteRT-LM é o motor de código aberto do Google que executa modelos de linguagem em celulares, computadores e placas compactas."
          },
          {
            "type": "plain-terms",
            "text": "É só o motor: você traz um arquivo de modelo e usa o terminal ou constrói seu próprio app em cima."
          }
        ],
        "items": [
          "Versão: v0.21.0 de 17 de dezembro de 2026, portanto sem aviso de projeto parado.",
          "Plataformas: Android, iOS, web, Linux, macOS, Windows e Raspberry Pi.",
          "APIs: Python, Kotlin e C++ constam como estáveis; Swift e JavaScript como prévia.",
          "O suporte a Flutter é mantido pela comunidade.",
          "Fabricante: Google; licença Apache-2.0."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o LiteRT-LM",
        "content": "**Confira se o modelo que você quer existe como arquivo .litertlm.**",
        "items": [
          "O que a instalação rápida não mostra: o [guia da CLI](https://developers.google.com/edge/litert-lm/cli?hl=pt-br) descreve a execução de modelos .litertlm; outro formato precisa ser convertido ou trocado.",
          "Limite conhecido: os pacotes Python da [v0.21.0](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0) exigem Python 3.11 ou mais novo.",
          "Cuidado: há relatos abertos de usuários sobre problemas de GPU e NPU, como [dígitos embaralhados em Adreno 840](https://github.com/google-ai-edge/LiteRT-LM/issues/4001) e [blocos de prefill perdidos em algumas NPUs](https://github.com/google-ai-edge/LiteRT-LM/issues/3508).",
          "Alternativas: [llama.cpp](/pt/power-local-llm/llama-cpp-explained), [KoboldCpp](/pt/power-local-llm/koboldcpp-review) ou [OpenLLM](/pt/power-local-llm/openllm-review).",
          "O que esta página acrescenta: a restrição de formato, a maturidade das APIs e os relatos de hardware em um só lugar."
        ],
        "note": "Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o LiteRT-LM."
      },
      "overview": {
        "id": "what-is",
        "title": "O que é LiteRT-LM?",
        "content": [
          "**O LiteRT-LM é a camada de orquestração que executa modelos de linguagem sobre o LiteRT do Google.** Segundo o Google, ele está por trás de recursos no dispositivo no Chrome, no Chromebook Plus e no Pixel Watch.",
          "Aceita entrada de texto, imagem e áudio e chamadas de função. A visão geral cita Gemma, EmbeddingGemma 2, Llama, Phi-4 e Qwen, entre outros, com arquivos convertidos no [Hugging Face](https://huggingface.co/litert-community)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**No computador, o caminho mais rápido é `uv tool install litert-lm`; o [repositório](https://github.com/google-ai-edge/LiteRT-LM) também explica a compilação.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Site",
            "Como obter": "[LiteRT-LM](https://developers.google.com/edge/litert-lm?hl=pt-br)"
          },
          {
            "Opção": "Linha de comando",
            "Como obter": "`uv tool install litert-lm` ou pip ([guia da CLI](https://developers.google.com/edge/litert-lm/cli?hl=pt-br))"
          },
          {
            "Opção": "Python",
            "Como obter": "`pip install litert-lm-api` ([guia de Python](https://developers.google.com/edge/litert-lm/python?hl=pt-br))"
          },
          {
            "Opção": "Arquivos da versão",
            "Como obter": "[v0.21.0 no GitHub](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0)"
          },
          {
            "Opção": "Teste sem código",
            "Como obter": "[Google AI Edge Gallery](/pt/power-local-llm/google-ai-edge-gallery-review) no Android e no iOS"
          }
        ],
        "note": "A opção --from-huggingface-repo baixa antes o modelo do Hugging Face."
      },
      "features": {
        "id": "key-features",
        "title": "Principais recursos",
        "content": [
          "**Estes pontos vêm da documentação e do código do Google; nenhum foi testado aqui.**"
        ],
        "items": [
          "**Servidor local.** O comando serve oferece uma API compatível com OpenAI; no [código](https://github.com/google-ai-edge/LiteRT-LM/blob/main/python/litert_lm_cli/commands/serve/module.py), ele escuta por padrão em 127.0.0.1, porta 9379.",
          "**Aceleração por hardware.** Motores de CPU, GPU e NPU; a v0.21.0 trouxe builds para Windows ARM64.",
          "**Decodificação especulativa.** O README mostra o Gemma 4 com predição multitoken ativada.",
          "**Números do Google.** A [visão geral](https://developers.google.com/edge/litert-lm/overview?hl=pt-br) informa para o Gemma-4-E2B (2.58 GB) 160 tokens por segundo na decodificação na GPU de um MacBook Pro M4 Max e 8 na CPU de um Raspberry Pi 5."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Dados, privacidade e licença",
        "content": [
          "**A inferência roda no seu aparelho.** O download de modelos acessa o Hugging Face, e um app feito sobre o LiteRT-LM tem práticas de dados próprias, que você precisa verificar à parte.",
          "O código usa a licença Apache-2.0 ([repositório](https://github.com/google-ai-edge/LiteRT-LM)). Os pesos dos modelos têm licenças próprias; confira cada ficha."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Licença / preço",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[llama.cpp](/pt/power-local-llm/llama-cpp-explained)",
            "Plataformas": "Mac, Windows, Linux",
            "Licença / preço": "MIT",
            "Principal diferença": "Motor em C++ para modelos GGUF com ecossistema muito amplo"
          },
          {
            "Aplicativo": "[KoboldCpp](/pt/power-local-llm/koboldcpp-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licença / preço": "AGPL 3.0",
            "Principal diferença": "Pacote baseado em llama.cpp com interface própria"
          },
          {
            "Aplicativo": "[OpenLLM](/pt/power-local-llm/openllm-review)",
            "Plataformas": "Auto-hospedado",
            "Licença / preço": "Apache-2.0",
            "Principal diferença": "Servidor de modelos abertos atrás de API compatível com OpenAI"
          },
          {
            "Aplicativo": "[OlliteRT](/pt/power-local-llm/ollitert-review)",
            "Plataformas": "Android",
            "Licença / preço": "Apache-2.0",
            "Principal diferença": "App servidor para Android pronto, baseado no LiteRT-LM"
          }
        ],
        "note": "As descrições vêm das fichas do diretório; nada foi medido contra o LiteRT-LM."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O LiteRT-LM roda arquivos GGUF?",
            "a": "A documentação descreve o formato .litertlm e não cita GGUF. Para GGUF, use llama.cpp ou KoboldCpp."
          },
          {
            "q": "Funciona no iPhone?",
            "a": "O iOS consta como plataforma e a API Swift está em prévia. Um [relato aberto de usuário](https://github.com/google-ai-edge/LiteRT-LM/issues/3087) descreve travamento com o Gemma 4 E4B no motor de GPU do iOS."
          },
          {
            "q": "É a mesma coisa que o AI Edge Gallery?",
            "a": "Não. O Gallery é o app experimental de demonstração do Google; o LiteRT-LM é o motor que ele usa."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O LiteRT-LM serve a desenvolvedores que distribuem modelos em Android, iOS, web e desktop e a quem quer um pequeno servidor local. Não é boa escolha se seus modelos são GGUF ou se você quer uma janela de chat pronta. Veja os relatos abertos sobre o seu chip antes de depender de GPU ou NPU."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Páginas do LiteRT-LM](https://developers.google.com/edge/litert-lm?hl=pt-br) — visão geral e guias de CLI e Python.",
          "[Repositório no GitHub](https://github.com/google-ai-edge/LiteRT-LM) — README e licença.",
          "[Notas da v0.21.0](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0) — mudanças e data.",
          "[Código do comando serve](https://github.com/google-ai-edge/LiteRT-LM/blob/main/python/litert_lm_cli/commands/serve/module.py) — endereço e porta padrão.",
          "Issues abertas [#3087](https://github.com/google-ai-edge/LiteRT-LM/issues/3087), [#3508](https://github.com/google-ai-edge/LiteRT-LM/issues/3508) e [#4001](https://github.com/google-ai-edge/LiteRT-LM/issues/4001) — relatos de usuários."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[llama.cpp explicado](/pt/power-local-llm/llama-cpp-explained) — o motor comum para modelos GGUF.",
          "[Análise do OlliteRT](/pt/power-local-llm/ollitert-review) — um servidor Android sobre o LiteRT-LM.",
          "[Análise do Google AI Edge Gallery](/pt/power-local-llm/google-ai-edge-gallery-review) — o app de demonstração.",
          "[Diretório de apps de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "LiteRT-LM：.litertlmモデル用の実行環境でチャットアプリではない",
    "seoTitle": "LiteRT-LM：.litertlm用の実行環境、チャットアプリではない",
    "intro": "LiteRT-LMは、AndroidスマホからRaspberry Piまで、手元の機器で言語モデルを動かすGoogleのオープンソース基盤です。現在のバージョンはv0.21.0で、2026年12月17日に公開されました。この記事は[LiteRT-LM公式ページ](https://developers.google.com/edge/litert-lm?hl=ja)と[GitHubリポジトリ](https://github.com/google-ai-edge/LiteRT-LM)を2026年12月25日に確認した内容に基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "LiteRT-LMはスマホ、PC、Raspberry PiでローカルAIを動かすGoogleの公開実行環境です。.litertlm形式を使います。導入方法、報告中の不具合、代替候補を解説。",
    "twitterDescription": "LiteRT-LMはスマホ、PC、Raspberry PiでローカルAIを動かすGoogleの公開実行環境です。.litertlm形式を使います。導入方法、報告中の不具合、代替候補を解説。",
    "audience": "アプリに言語モデルを組み込みたい開発者と、ローカルAPIを持つコマンドライン実行環境を探している方。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "LiteRT-LM レビュー",
    "targetKeywords": [
      "litert-lm",
      "litert lm 使い方",
      "google ai edge llm",
      ".litertlm 形式",
      "android llm オフライン",
      "litert-lm cli"
    ],
    "current_hardware_mentioned": [
      "Android phones",
      "iPhone",
      "Raspberry Pi 5",
      "Mac",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LiteRT-LMは、手元のハードウェアで言語モデルを動かすGoogleの無料の実行環境（Apache-2.0）です。** **[コマンドラインツール](https://developers.google.com/edge/litert-lm/cli?hl=ja)は.litertlm形式のモデルを実行するもので、完成したチャットアプリではなく開発者向けの部品です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "プログラミングなしで使えますか。",
        "answer": "一部は可能です。CLIにはターミナルでの対話チャットがあり、READMEではHugging Faceのモデルを1つのコマンドで実行する例が示されています。",
        "bullets": [
          "uvまたはpipでインストールします。",
          "モデルは.litertlmファイルで、変換済みのものがHugging Faceにあります。",
          "CLIからOpenAI互換サーバーを起動できます。",
          "画面操作のアプリとしてはGoogleはAI Edge Galleryを案内しています。"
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
        "label": "LiteRT-LMをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "LiteRT-LMとは",
        "anchor": "what-is"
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
        "label": "データ・プライバシー・ライセンス",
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
            "text": "LiteRT-LMは、スマホ、パソコン、小型ボード上で言語モデルを直接実行するGoogleの公開実行環境です。"
          },
          {
            "type": "plain-terms",
            "text": "いわばエンジン部分で、モデルファイルを用意し、ターミナルで使うか自分のアプリに組み込みます。"
          }
        ],
        "items": [
          "バージョン：2026年12月17日公開のv0.21.0のため、更新停止の警告は不要です。",
          "対応環境：Android、iOS、Web、Linux、macOS、Windows、Raspberry Pi。",
          "API：Python、Kotlin、C++は安定版、SwiftとJavaScriptは早期プレビューです。",
          "Flutter対応はコミュニティが保守しています。",
          "開発元：Google、ライセンスはApache-2.0。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "LiteRT-LMをインストールする前に",
        "content": "**使いたいモデルが.litertlm形式で提供されているかを確認してください。**",
        "items": [
          "かんたん導入では分からないこと：[CLIガイド](https://developers.google.com/edge/litert-lm/cli?hl=ja)は.litertlmモデルの実行を説明しています。他の形式のモデルは変換するか別のものに替える必要があります。",
          "既知の制限：[v0.21.0](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0)のPythonパッケージはPython 3.11以降が必要です。",
          "注意点：未解決のユーザー報告にGPUやNPUの不具合があります。例として[Adreno 840で数字が崩れる件](https://github.com/google-ai-edge/LiteRT-LM/issues/4001)や[一部のNPUでプリフィルの断片が失われる件](https://github.com/google-ai-edge/LiteRT-LM/issues/3508)です。",
          "代替候補：[llama.cpp](/ja/power-local-llm/llama-cpp-explained)、[KoboldCpp](/ja/power-local-llm/koboldcpp-review)、[OpenLLM](/ja/power-local-llm/openllm-review)。",
          "このページで分かること：形式の制約、APIの成熟度、ハードウェアに関する報告をまとめています。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはLiteRT-LMをインストール・テストしていません。"
      },
      "overview": {
        "id": "what-is",
        "title": "LiteRT-LMとは",
        "content": [
          "**LiteRT-LMは、GoogleのLiteRT上で言語モデルを動かすためのオーケストレーション層です。** Googleによると、Chrome、Chromebook Plus、Pixel Watchの端末内機能に使われています。",
          "テキスト、画像、音声の入力と関数呼び出しに対応します。概要ページはGemma、EmbeddingGemma 2、Llama、Phi-4、Qwenなどを挙げ、変換済みファイルは[Hugging Face](https://huggingface.co/litert-community)にあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**パソコンでは`uv tool install litert-lm`が最短です。[リポジトリ](https://github.com/google-ai-edge/LiteRT-LM)にはソースからのビルドも記載されています。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "入手方法": "[LiteRT-LM](https://developers.google.com/edge/litert-lm?hl=ja)"
          },
          {
            "項目": "コマンドライン",
            "入手方法": "`uv tool install litert-lm`またはpip（[CLIガイド](https://developers.google.com/edge/litert-lm/cli?hl=ja)）"
          },
          {
            "項目": "Python",
            "入手方法": "`pip install litert-lm-api`（[Pythonガイド](https://developers.google.com/edge/litert-lm/python?hl=ja)）"
          },
          {
            "項目": "リリースファイル",
            "入手方法": "[GitHubのv0.21.0](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0)"
          },
          {
            "項目": "コードなしで試す",
            "入手方法": "Android・iOSの[Google AI Edge Gallery](/ja/power-local-llm/google-ai-edge-gallery-review)"
          }
        ],
        "note": "--from-huggingface-repoオプションを使うと、先にHugging Faceからモデルを取得します。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": [
          "**以下はGoogleの資料とソースコードに基づくもので、ここではテストしていません。**"
        ],
        "items": [
          "**ローカルサーバー。** serveコマンドはOpenAI互換APIを提供します。[ソースコード](https://github.com/google-ai-edge/LiteRT-LM/blob/main/python/litert_lm_cli/commands/serve/module.py)では既定で127.0.0.1のポート9379で待ち受けます。",
          "**ハードウェア支援。** CPU、GPU、NPUに対応し、v0.21.0でWindows ARM64版が追加されました。",
          "**投機的デコード。** READMEにはGemma 4でマルチトークン予測を有効にした例があります。",
          "**Googleの公称値。** [概要ページ](https://developers.google.com/edge/litert-lm/overview?hl=ja)は、Gemma-4-E2B（2.58 GB）のデコードがMacBook Pro M4 MaxのGPUで毎秒160トークン、Raspberry Pi 5のCPUで8トークンとしています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データ・プライバシー・ライセンス",
        "content": [
          "**推論は手元の端末で実行されます。** モデルの取得ではHugging Faceに接続します。LiteRT-LMを使ったアプリのデータの扱いは、アプリごとに確認してください。",
          "コードはApache-2.0です（[リポジトリ](https://github.com/google-ai-edge/LiteRT-LM)）。モデルの重みには別のライセンスがあるため、各モデルカードを確認してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応環境",
          "ライセンス／価格",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[llama.cpp](/ja/power-local-llm/llama-cpp-explained)",
            "対応環境": "Mac, Windows, Linux",
            "ライセンス／価格": "MIT",
            "主な違い": "周辺ツールが豊富なGGUF向けC++エンジン"
          },
          {
            "アプリ": "[KoboldCpp](/ja/power-local-llm/koboldcpp-review)",
            "対応環境": "Mac, Windows, Linux",
            "ライセンス／価格": "AGPL 3.0",
            "主な違い": "画面を内蔵したllama.cppベースのパッケージ"
          },
          {
            "アプリ": "[OpenLLM](/ja/power-local-llm/openllm-review)",
            "対応環境": "セルフホスト",
            "ライセンス／価格": "Apache-2.0",
            "主な違い": "OpenAI互換APIで公開モデルを提供するサーバー"
          },
          {
            "アプリ": "[OlliteRT](/ja/power-local-llm/ollitert-review)",
            "対応環境": "Android",
            "ライセンス／価格": "Apache-2.0",
            "主な違い": "LiteRT-LMを使う完成済みAndroidサーバーアプリ"
          }
        ],
        "note": "説明はディレクトリの登録情報に基づきます。性能の比較測定はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "GGUFファイルは実行できますか。",
            "a": "資料が説明しているのは.litertlm形式で、GGUFは挙げられていません。GGUFにはllama.cppかKoboldCppが適します。"
          },
          {
            "q": "iPhoneで動きますか。",
            "a": "iOSは対応環境に含まれ、Swift APIは早期プレビューです。[未解決のユーザー報告](https://github.com/google-ai-edge/LiteRT-LM/issues/3087)では、iOSのGPUバックエンドでGemma 4 E4Bが停止する例が挙げられています。"
          },
          {
            "q": "AI Edge Galleryと同じものですか。",
            "a": "違います。GalleryはGoogleの実験的なデモアプリで、LiteRT-LMはその中で使われる実行環境です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "LiteRT-LMは、Android、iOS、Web、デスクトップにモデルを組み込みたい開発者と、小さなローカルサーバーが欲しい方に向いています。モデルがGGUF形式の場合や、完成したチャット画面が欲しい場合には向きません。GPUやNPUを使う前に、お使いのチップに関する未解決の報告を確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[LiteRT-LM公式ページ](https://developers.google.com/edge/litert-lm?hl=ja) — 概要、CLI・Pythonガイド。",
          "[GitHubリポジトリ](https://github.com/google-ai-edge/LiteRT-LM) — READMEとライセンス。",
          "[v0.21.0リリースノート](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0) — 変更点と日付。",
          "[serveコマンドのソース](https://github.com/google-ai-edge/LiteRT-LM/blob/main/python/litert_lm_cli/commands/serve/module.py) — 既定のアドレスとポート。",
          "未解決のIssue [#3087](https://github.com/google-ai-edge/LiteRT-LM/issues/3087)、[#3508](https://github.com/google-ai-edge/LiteRT-LM/issues/3508)、[#4001](https://github.com/google-ai-edge/LiteRT-LM/issues/4001) — ユーザー報告。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[llama.cppの解説](/ja/power-local-llm/llama-cpp-explained) — GGUFモデルの定番エンジン。",
          "[OlliteRTの解説](/ja/power-local-llm/ollitert-review) — LiteRT-LMを使うAndroidサーバー。",
          "[Google AI Edge Galleryの解説](/ja/power-local-llm/google-ai-edge-gallery-review) — Googleのデモアプリ。",
          "[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "title": "LiteRT-LM：运行 .litertlm 模型的引擎，不是聊天应用",
    "seoTitle": "LiteRT-LM：.litertlm 运行引擎，并非聊天应用",
    "intro": "LiteRT-LM 是 Google 的开源运行层，可在从 Android 手机到树莓派的自有设备上运行语言模型。当前版本为 v0.21.0，发布于 2026年12月17日。本文依据 [LiteRT-LM 官方页面](https://developers.google.com/edge/litert-lm?hl=zh-cn)和 [GitHub 仓库](https://github.com/google-ai-edge/LiteRT-LM)，查阅日期为 2026年12月25日；PromptQuorum 未安装或测试该软件。",
    "metaDescription": "LiteRT-LM 是 Google 开源的本地 AI 运行引擎，支持手机、电脑和树莓派，运行 .litertlm 模型。本文介绍安装方式、已报告的问题和替代方案。",
    "twitterDescription": "LiteRT-LM 是 Google 开源的本地 AI 运行引擎，支持手机、电脑和树莓派，运行 .litertlm 模型。本文介绍安装方式、已报告的问题和替代方案。",
    "audience": "想把语言模型嵌入应用的开发者，以及需要带本地 API 的命令行运行环境的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "LiteRT-LM 评测",
    "targetKeywords": [
      "litert-lm",
      "litert lm 使用",
      "google ai edge 大模型",
      ".litertlm 格式",
      "安卓离线大模型",
      "litert-lm cli"
    ],
    "current_hardware_mentioned": [
      "Android phones",
      "iPhone",
      "Raspberry Pi 5",
      "Mac",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LiteRT-LM 是 Google 的免费运行引擎（Apache-2.0），用于在自有硬件上运行语言模型。** **其[命令行工具](https://developers.google.com/edge/litert-lm/cli?hl=zh-cn)运行 .litertlm 格式的模型，因此它是开发者组件，而不是现成的聊天应用。**",
    "quickAnswerTop": {
      "zh": {
        "question": "不写代码能用 LiteRT-LM 吗？",
        "answer": "部分可以。CLI 提供终端内的交互式聊天，README 也给出一条命令直接运行 Hugging Face 上模型的示例。",
        "bullets": [
          "用 uv 或 pip 安装。",
          "模型为 .litertlm 文件，Hugging Face 上有已转换版本。",
          "CLI 可启动兼容 OpenAI 的服务器。",
          "需要触屏应用时，Google 指向 AI Edge Gallery。"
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
        "label": "安装 LiteRT-LM 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 LiteRT-LM？",
        "anchor": "what-is"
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
        "label": "数据、隐私与许可证",
        "anchor": "privacy"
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
            "text": "LiteRT-LM 是 Google 开源的运行引擎，直接在手机、电脑和小型开发板上执行语言模型。"
          },
          {
            "type": "plain-terms",
            "text": "它只是引擎部分：你提供模型文件，在终端中使用，或在其上开发自己的应用。"
          }
        ],
        "items": [
          "版本：2026年12月17日发布的 v0.21.0，无需停更警告。",
          "平台：Android、iOS、网页、Linux、macOS、Windows 和树莓派。",
          "API：Python、Kotlin、C++ 标为稳定版；Swift 和 JavaScript 为早期预览。",
          "Flutter 支持由社区维护。",
          "开发方：Google；许可证 Apache-2.0。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 LiteRT-LM 之前",
        "content": "**先确认你要用的模型是否有 .litertlm 文件。**",
        "items": [
          "快速安装时看不到的内容：[CLI 指南](https://developers.google.com/edge/litert-lm/cli?hl=zh-cn)说明的是运行 .litertlm 模型，其他格式需要转换或更换模型。",
          "已知限制：[v0.21.0](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0) 的 Python 包要求 Python 3.11 及以上。",
          "注意：有尚未关闭的用户报告涉及 GPU 和 NPU 问题，例如 [Adreno 840 上数字错乱](https://github.com/google-ai-edge/LiteRT-LM/issues/4001)和[部分 NPU 丢失预填充分块](https://github.com/google-ai-edge/LiteRT-LM/issues/3508)。",
          "替代方案：[llama.cpp](/zh/power-local-llm/llama-cpp-explained)、[KoboldCpp](/zh/power-local-llm/koboldcpp-review) 或 [OpenLLM](/zh/power-local-llm/openllm-review)。",
          "本页的补充：把格式限制、API 成熟度和硬件问题报告汇总在一处。"
        ],
        "note": "查阅日期：2026年12月25日；PromptQuorum 未安装或测试 LiteRT-LM。"
      },
      "overview": {
        "id": "what-is",
        "title": "什么是 LiteRT-LM？",
        "content": [
          "**LiteRT-LM 是在 Google LiteRT 之上运行语言模型的编排层。** Google 称它支撑着 Chrome、Chromebook Plus 和 Pixel Watch 中的端侧功能。",
          "它支持文本、图像、音频输入和函数调用。概览页列出 Gemma、EmbeddingGemma 2、Llama、Phi-4、Qwen 等模型，转换好的文件在 [Hugging Face](https://huggingface.co/litert-community) 上。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**在电脑上最快的方式是 `uv tool install litert-lm`；[仓库](https://github.com/google-ai-edge/LiteRT-LM)也说明了从源码编译。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "官网",
            "获取方式": "[LiteRT-LM](https://developers.google.com/edge/litert-lm?hl=zh-cn)"
          },
          {
            "项目": "命令行",
            "获取方式": "`uv tool install litert-lm` 或 pip（[CLI 指南](https://developers.google.com/edge/litert-lm/cli?hl=zh-cn)）"
          },
          {
            "项目": "Python",
            "获取方式": "`pip install litert-lm-api`（[Python 指南](https://developers.google.com/edge/litert-lm/python?hl=zh-cn)）"
          },
          {
            "项目": "发布文件",
            "获取方式": "[GitHub 上的 v0.21.0](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0)"
          },
          {
            "项目": "免代码试用",
            "获取方式": "Android 和 iOS 上的 [Google AI Edge Gallery](/zh/power-local-llm/google-ai-edge-gallery-review)"
          }
        ],
        "note": "使用 --from-huggingface-repo 参数时，会先从 Hugging Face 下载模型。"
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": [
          "**以下内容来自 Google 的文档和源代码，本文未做测试。**"
        ],
        "items": [
          "**本地服务器。** serve 命令提供兼容 OpenAI 的 API；按[源代码](https://github.com/google-ai-edge/LiteRT-LM/blob/main/python/litert_lm_cli/commands/serve/module.py)，默认监听 127.0.0.1 的 9379 端口。",
          "**硬件加速。** 支持 CPU、GPU 和 NPU 后端；v0.21.0 增加了 Windows ARM64 版本。",
          "**推测解码。** README 展示了开启多 token 预测的 Gemma 4 示例。",
          "**Google 官方数据。** [概览页](https://developers.google.com/edge/litert-lm/overview?hl=zh-cn)称 Gemma-4-E2B（2.58 GB）的解码速度在 MacBook Pro M4 Max 的 GPU 上为每秒 160 个 token，在树莓派 5 的 CPU 上为 8 个。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据、隐私与许可证",
        "content": [
          "**推理在你自己的设备上进行。** 下载模型时会连接 Hugging Face；基于 LiteRT-LM 开发的应用有各自的数据处理方式，需要另行核实。",
          "代码采用 Apache-2.0 许可证（[仓库](https://github.com/google-ai-edge/LiteRT-LM)）。模型权重另有许可证，请查看各模型卡。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "许可证 / 价格",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[llama.cpp](/zh/power-local-llm/llama-cpp-explained)",
            "平台": "Mac, Windows, Linux",
            "许可证 / 价格": "MIT",
            "主要区别": "运行 GGUF 模型、生态很广的 C++ 引擎"
          },
          {
            "应用": "[KoboldCpp](/zh/power-local-llm/koboldcpp-review)",
            "平台": "Mac, Windows, Linux",
            "许可证 / 价格": "AGPL 3.0",
            "主要区别": "基于 llama.cpp 并内置界面的软件包"
          },
          {
            "应用": "[OpenLLM](/zh/power-local-llm/openllm-review)",
            "平台": "自托管",
            "许可证 / 价格": "Apache-2.0",
            "主要区别": "以兼容 OpenAI 的 API 提供开源模型的服务器"
          },
          {
            "应用": "[OlliteRT](/zh/power-local-llm/ollitert-review)",
            "平台": "Android",
            "许可证 / 价格": "Apache-2.0",
            "主要区别": "基于 LiteRT-LM 的现成 Android 服务器应用"
          }
        ],
        "note": "说明取自目录记录；未做性能对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "LiteRT-LM 能运行 GGUF 文件吗？",
            "a": "文档介绍的是 .litertlm 格式，未列出 GGUF。运行 GGUF 请用 llama.cpp 或 KoboldCpp。"
          },
          {
            "q": "能在 iPhone 上运行吗？",
            "a": "iOS 在支持平台之列，Swift API 标为早期预览。一份[未关闭的用户报告](https://github.com/google-ai-edge/LiteRT-LM/issues/3087)描述了 iOS GPU 后端运行 Gemma 4 E4B 时卡死。"
          },
          {
            "q": "它和 AI Edge Gallery 是一回事吗？",
            "a": "不是。Gallery 是 Google 的实验性演示应用，LiteRT-LM 是它使用的运行引擎。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "LiteRT-LM 适合要把模型带到 Android、iOS、网页和桌面的开发者，也适合想搭一个小型本地服务器的爱好者。如果你的模型是 GGUF 文件，或想要现成的聊天窗口，它并不合适。在依赖 GPU 或 NPU 后端前，请先查看与你芯片相关的未关闭问题。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[LiteRT-LM 页面](https://developers.google.com/edge/litert-lm?hl=zh-cn) — 概览、CLI 与 Python 指南。",
          "[GitHub 仓库](https://github.com/google-ai-edge/LiteRT-LM) — README 与许可证。",
          "[v0.21.0 发布说明](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0) — 改动与日期。",
          "[serve 命令源码](https://github.com/google-ai-edge/LiteRT-LM/blob/main/python/litert_lm_cli/commands/serve/module.py) — 默认地址与端口。",
          "未关闭的 Issue [#3087](https://github.com/google-ai-edge/LiteRT-LM/issues/3087)、[#3508](https://github.com/google-ai-edge/LiteRT-LM/issues/3508)、[#4001](https://github.com/google-ai-edge/LiteRT-LM/issues/4001) — 用户报告。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[llama.cpp 解析](/zh/power-local-llm/llama-cpp-explained) — 常用的 GGUF 模型引擎。",
          "[OlliteRT 介绍](/zh/power-local-llm/ollitert-review) — 基于 LiteRT-LM 的 Android 服务器。",
          "[Google AI Edge Gallery 介绍](/zh/power-local-llm/google-ai-edge-gallery-review) — Google 的演示应用。",
          "[本地 AI 应用目录](/zh/directory) — 完整的本地 AI 工具清单。"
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
    "title": "LiteRT-LM: محرك لنماذج .litertlm وليس تطبيق دردشة",
    "seoTitle": "LiteRT-LM: محرك لنماذج .litertlm وليس تطبيق دردشة",
    "intro": "LiteRT-LM طبقة مفتوحة المصدر من Google لتشغيل النماذج اللغوية على أجهزتك، من هاتف Android إلى Raspberry Pi. الإصدار الحالي v0.21.0 المنشور في 17 ديسمبر 2026. يستند هذا المقال إلى [صفحات LiteRT-LM الرسمية](https://developers.google.com/edge/litert-lm?hl=ar) و[المستودع على GitHub](https://github.com/google-ai-edge/LiteRT-LM) كما اطّلعنا عليها في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيته أو اختباره.",
    "metaDescription": "LiteRT-LM محرك مفتوح من Google لتشغيل الذكاء الاصطناعي المحلي على الهاتف والحاسوب وRaspberry Pi بملفات .litertlm. التثبيت والمشكلات والبدائل.",
    "twitterDescription": "LiteRT-LM محرك مفتوح من Google لتشغيل الذكاء الاصطناعي المحلي على الهاتف والحاسوب وRaspberry Pi بملفات .litertlm. التثبيت والمشكلات والبدائل.",
    "audience": "المطورون الذين يريدون دمج نموذج لغوي في تطبيق، والمستخدمون الباحثون عن محرك سطر أوامر بواجهة API محلية.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة LiteRT-LM",
    "targetKeywords": [
      "litert-lm",
      "محرك litert lm",
      "google ai edge llm",
      "صيغة .litertlm",
      "نموذج لغوي على android دون إنترنت",
      "litert-lm cli"
    ],
    "current_hardware_mentioned": [
      "Android phones",
      "iPhone",
      "Raspberry Pi 5",
      "Mac",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LiteRT-LM محرك مجاني من Google برخصة Apache-2.0 لتشغيل النماذج اللغوية على عتادك.** **[أداة سطر الأوامر](https://developers.google.com/edge/litert-lm/cli?hl=ar) فيه تشغّل نماذج بصيغة .litertlm، فهو لبنة للمطورين لا تطبيق دردشة جاهز.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يمكن استخدام LiteRT-LM دون برمجة؟",
        "answer": "جزئيًا. توفر أداة CLI دردشة تفاعلية في الطرفية، ويعرض ملف README أمرًا واحدًا لتشغيل نموذج من Hugging Face.",
        "bullets": [
          "التثبيت عبر uv أو pip.",
          "النماذج ملفات .litertlm، وتتوفر نسخ محوّلة على Hugging Face.",
          "يمكن لأداة CLI تشغيل خادم متوافق مع OpenAI.",
          "لمن يريد تطبيقًا باللمس، تشير Google إلى AI Edge Gallery."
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
        "label": "قبل تثبيت LiteRT-LM",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو LiteRT-LM؟",
        "anchor": "what-is"
      },
      {
        "label": "طرق الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "أبرز الميزات",
        "anchor": "key-features"
      },
      {
        "label": "البيانات والخصوصية والترخيص",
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
            "text": "LiteRT-LM محرك مفتوح المصدر من Google ينفذ النماذج اللغوية مباشرة على الهواتف والحواسيب واللوحات الصغيرة."
          },
          {
            "type": "plain-terms",
            "text": "هو المحرك فقط: تأتي بملف النموذج ثم تستخدم الطرفية أو تبني تطبيقك فوقه."
          }
        ],
        "items": [
          "الإصدار: v0.21.0 بتاريخ 17 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.",
          "المنصات: Android وiOS والويب وLinux وmacOS وWindows وRaspberry Pi.",
          "واجهات البرمجة: Python وKotlin وC++ مستقرة، وSwift وJavaScript في معاينة مبكرة.",
          "دعم Flutter يتولاه المجتمع.",
          "المطوّر: Google، والترخيص Apache-2.0."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت LiteRT-LM",
        "content": "**تأكد من توفر النموذج الذي تريده بملف .litertlm.**",
        "items": [
          "ما لا يظهره التثبيت السريع: يشرح [دليل CLI](https://developers.google.com/edge/litert-lm/cli?hl=ar) تشغيل نماذج .litertlm، وأي صيغة أخرى تحتاج إلى تحويل أو استبدال.",
          "قيد معروف: تتطلب حزم Python في [الإصدار v0.21.0](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0) إصدار Python 3.11 أو أحدث.",
          "احذر: توجد بلاغات مستخدمين مفتوحة عن مشكلات في GPU وNPU، مثل [اختلاط الأرقام على Adreno 840](https://github.com/google-ai-edge/LiteRT-LM/issues/4001) و[فقدان أجزاء التعبئة المسبقة على بعض وحدات NPU](https://github.com/google-ai-edge/LiteRT-LM/issues/3508).",
          "البدائل: [llama.cpp](/ar/power-local-llm/llama-cpp-explained) أو [KoboldCpp](/ar/power-local-llm/koboldcpp-review) أو [OpenLLM](/ar/power-local-llm/openllm-review).",
          "ما تضيفه هذه الصفحة: قيد الصيغة ونضج واجهات البرمجة وبلاغات العتاد في مكان واحد."
        ],
        "note": "اطّلعنا على المصادر في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت LiteRT-LM أو اختباره."
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو LiteRT-LM؟",
        "content": [
          "**LiteRT-LM طبقة تنسيق تشغّل النماذج اللغوية فوق LiteRT من Google.** تقول Google إنه يشغّل ميزات داخل الجهاز في Chrome وChromebook Plus وPixel Watch.",
          "يقبل النصوص والصور والصوت ويدعم استدعاء الدوال. تذكر صفحة النظرة العامة نماذج Gemma وEmbeddingGemma 2 وLlama وPhi-4 وQwen وغيرها، والملفات المحوّلة على [Hugging Face](https://huggingface.co/litert-community)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "content": [
          "**أسرع طريقة على الحاسوب هي `uv tool install litert-lm`، ويوثّق [المستودع](https://github.com/google-ai-edge/LiteRT-LM) البناء من المصدر أيضًا.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[LiteRT-LM](https://developers.google.com/edge/litert-lm?hl=ar)"
          },
          {
            "الخيار": "سطر الأوامر",
            "كيفية الحصول عليه": "`uv tool install litert-lm` أو pip ([دليل CLI](https://developers.google.com/edge/litert-lm/cli?hl=ar))"
          },
          {
            "الخيار": "Python",
            "كيفية الحصول عليه": "`pip install litert-lm-api` ([دليل Python](https://developers.google.com/edge/litert-lm/python?hl=ar))"
          },
          {
            "الخيار": "ملفات الإصدار",
            "كيفية الحصول عليه": "[v0.21.0 على GitHub](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0)"
          },
          {
            "الخيار": "تجربة دون برمجة",
            "كيفية الحصول عليه": "[Google AI Edge Gallery](/ar/power-local-llm/google-ai-edge-gallery-review) على Android وiOS"
          }
        ],
        "note": "عند استخدام الخيار --from-huggingface-repo يُنزَّل النموذج من Hugging Face أولًا."
      },
      "features": {
        "id": "key-features",
        "title": "أبرز الميزات",
        "content": [
          "**هذه النقاط مأخوذة من وثائق Google وشيفرتها ولم تُختبر هنا.**"
        ],
        "items": [
          "**خادم محلي.** يقدّم أمر serve واجهة API متوافقة مع OpenAI، وتظهر [الشيفرة](https://github.com/google-ai-edge/LiteRT-LM/blob/main/python/litert_lm_cli/commands/serve/module.py) أنه يستمع افتراضيًا على 127.0.0.1 بالمنفذ 9379.",
          "**تسريع العتاد.** دعم CPU وGPU وNPU، وأضاف v0.21.0 نسخًا لـ Windows ARM64.",
          "**فك الترميز التخميني.** يعرض README نموذج Gemma 4 مع تفعيل التنبؤ متعدد الرموز.",
          "**أرقام Google.** تذكر [النظرة العامة](https://developers.google.com/edge/litert-lm/overview?hl=ar) لنموذج Gemma-4-E2B (2.58 GB) سرعة 160 token في الثانية على GPU في MacBook Pro M4 Max و8 على CPU في Raspberry Pi 5."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "البيانات والخصوصية والترخيص",
        "content": [
          "**الاستدلال يجري على جهازك.** يتصل تنزيل النماذج بـ Hugging Face، ولكل تطبيق مبني على LiteRT-LM ممارساته الخاصة بالبيانات التي ينبغي التحقق منها.",
          "الشيفرة برخصة Apache-2.0 ([المستودع](https://github.com/google-ai-edge/LiteRT-LM)). ولأوزان النماذج تراخيصها الخاصة، فراجع بطاقة كل نموذج."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الترخيص / السعر",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[llama.cpp](/ar/power-local-llm/llama-cpp-explained)",
            "المنصات": "Mac, Windows, Linux",
            "الترخيص / السعر": "MIT",
            "الفرق الرئيسي": "محرك C++ لنماذج GGUF بمنظومة أدوات واسعة"
          },
          {
            "التطبيق": "[KoboldCpp](/ar/power-local-llm/koboldcpp-review)",
            "المنصات": "Mac, Windows, Linux",
            "الترخيص / السعر": "AGPL 3.0",
            "الفرق الرئيسي": "حزمة مبنية على llama.cpp بواجهة مدمجة"
          },
          {
            "التطبيق": "[OpenLLM](/ar/power-local-llm/openllm-review)",
            "المنصات": "ذاتي الاستضافة",
            "الترخيص / السعر": "Apache-2.0",
            "الفرق الرئيسي": "خادم لنماذج مفتوحة خلف API متوافقة مع OpenAI"
          },
          {
            "التطبيق": "[OlliteRT](/ar/power-local-llm/ollitert-review)",
            "المنصات": "Android",
            "الترخيص / السعر": "Apache-2.0",
            "الفرق الرئيسي": "تطبيق خادم جاهز على Android يستخدم LiteRT-LM"
          }
        ],
        "note": "الأوصاف مأخوذة من سجلات الدليل، ولم تُجرَ قياسات أداء مقارنة."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يشغّل LiteRT-LM ملفات GGUF؟",
            "a": "تصف الوثائق صيغة .litertlm ولا تذكر GGUF. لملفات GGUF استخدم llama.cpp أو KoboldCpp."
          },
          {
            "q": "هل يعمل على iPhone؟",
            "a": "iOS ضمن المنصات المذكورة وواجهة Swift في معاينة مبكرة. ويصف [بلاغ مستخدم مفتوح](https://github.com/google-ai-edge/LiteRT-LM/issues/3087) توقفًا عند تشغيل Gemma 4 E4B على محرك GPU في iOS."
          },
          {
            "q": "هل هو نفسه AI Edge Gallery؟",
            "a": "لا. Gallery تطبيق عرض تجريبي من Google، وLiteRT-LM هو المحرك الذي يستخدمه."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب LiteRT-LM المطورين الذين ينشرون النماذج على Android وiOS والويب وسطح المكتب، ومن يريد خادمًا محليًا صغيرًا. ولا يناسبك إن كانت نماذجك بصيغة GGUF أو أردت نافذة دردشة جاهزة. راجع البلاغات المفتوحة الخاصة بشريحتك قبل الاعتماد على GPU أو NPU."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحات LiteRT-LM](https://developers.google.com/edge/litert-lm?hl=ar) — النظرة العامة ودليلا CLI وPython.",
          "[مستودع GitHub](https://github.com/google-ai-edge/LiteRT-LM) — ملف README والترخيص.",
          "[ملاحظات الإصدار v0.21.0](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0) — التغييرات والتاريخ.",
          "[شيفرة أمر serve](https://github.com/google-ai-edge/LiteRT-LM/blob/main/python/litert_lm_cli/commands/serve/module.py) — العنوان والمنفذ الافتراضيان.",
          "البلاغات المفتوحة [#3087](https://github.com/google-ai-edge/LiteRT-LM/issues/3087) و[#3508](https://github.com/google-ai-edge/LiteRT-LM/issues/3508) و[#4001](https://github.com/google-ai-edge/LiteRT-LM/issues/4001) — تقارير مستخدمين."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[شرح llama.cpp](/ar/power-local-llm/llama-cpp-explained) — المحرك الشائع لنماذج GGUF.",
          "[مراجعة OlliteRT](/ar/power-local-llm/ollitert-review) — خادم Android مبني على LiteRT-LM.",
          "[مراجعة Google AI Edge Gallery](/ar/power-local-llm/google-ai-edge-gallery-review) — تطبيق العرض من Google.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "LiteRT-LM: .litertlm 모델 실행 엔진이며 채팅 앱은 아닙니다",
    "seoTitle": "LiteRT-LM: .litertlm 실행 엔진, 채팅 앱은 아닙니다",
    "intro": "LiteRT-LM은 Android 휴대전화부터 Raspberry Pi까지 자신의 기기에서 언어 모델을 실행하는 Google의 오픈소스 계층입니다. 현재 버전은 2026년 12월 17일에 공개된 v0.21.0입니다. 이 글은 [LiteRT-LM 공식 페이지](https://developers.google.com/edge/litert-lm?hl=ko)와 [GitHub 저장소](https://github.com/google-ai-edge/LiteRT-LM)를 2026년 12월 25일에 확인한 내용입니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "LiteRT-LM은 휴대전화, PC, Raspberry Pi에서 로컬 AI를 돌리는 Google의 공개 실행 엔진으로 .litertlm 파일을 사용합니다. 설치, 알려진 문제, 대안 정리.",
    "twitterDescription": "LiteRT-LM은 휴대전화, PC, Raspberry Pi에서 로컬 AI를 돌리는 Google의 공개 실행 엔진으로 .litertlm 파일을 사용합니다. 설치, 알려진 문제, 대안 정리.",
    "audience": "앱에 언어 모델을 넣으려는 개발자와 로컬 API를 갖춘 명령줄 실행 환경을 찾는 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "LiteRT-LM 리뷰",
    "targetKeywords": [
      "litert-lm",
      "litert lm 사용법",
      "google ai edge llm",
      ".litertlm 형식",
      "안드로이드 오프라인 llm",
      "litert-lm cli"
    ],
    "current_hardware_mentioned": [
      "Android phones",
      "iPhone",
      "Raspberry Pi 5",
      "Mac",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LiteRT-LM은 자신의 하드웨어에서 언어 모델을 실행하는 Google의 무료 엔진(Apache-2.0)입니다.** **[명령줄 도구](https://developers.google.com/edge/litert-lm/cli?hl=ko)는 .litertlm 형식의 모델을 실행하며, 완성된 채팅 앱이 아니라 개발자용 구성 요소입니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "코딩 없이 LiteRT-LM을 쓸 수 있습니까?",
        "answer": "일부는 가능합니다. CLI에는 터미널 대화 기능이 있고, README에는 Hugging Face 모델을 명령 한 줄로 실행하는 예가 있습니다.",
        "bullets": [
          "uv 또는 pip로 설치합니다.",
          "모델은 .litertlm 파일이며 변환본이 Hugging Face에 있습니다.",
          "CLI로 OpenAI 호환 서버를 띄울 수 있습니다.",
          "화면 조작 앱이 필요하면 Google은 AI Edge Gallery를 안내합니다."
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
        "label": "LiteRT-LM 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "LiteRT-LM란 무엇입니까",
        "anchor": "what-is"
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
        "label": "데이터, 개인정보 보호, 라이선스",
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
        "label": "함께 읽을 글",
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
            "text": "LiteRT-LM은 휴대전화, 컴퓨터, 소형 보드에서 언어 모델을 직접 실행하는 Google의 오픈소스 엔진입니다."
          },
          {
            "type": "plain-terms",
            "text": "엔진 부분만 제공하므로, 모델 파일을 준비해 터미널에서 쓰거나 직접 앱을 만들어야 합니다."
          }
        ],
        "items": [
          "버전: 2026년 12월 17일 공개된 v0.21.0이므로 방치 프로젝트 경고는 해당하지 않습니다.",
          "플랫폼: Android, iOS, 웹, Linux, macOS, Windows, Raspberry Pi.",
          "API: Python, Kotlin, C++는 안정 버전, Swift와 JavaScript는 초기 프리뷰입니다.",
          "Flutter 지원은 커뮤니티가 관리합니다.",
          "개발사: Google, 라이선스는 Apache-2.0."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "LiteRT-LM 설치 전에 확인할 점",
        "content": "**사용할 모델이 .litertlm 파일로 제공되는지 먼저 확인해야 합니다.**",
        "items": [
          "빠른 설치 안내에서 보이지 않는 점: [CLI 안내](https://developers.google.com/edge/litert-lm/cli?hl=ko)는 .litertlm 모델 실행을 설명합니다. 다른 형식의 모델은 변환하거나 바꿔야 합니다.",
          "알려진 제한: [v0.21.0](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0)의 Python 패키지는 Python 3.11 이상이 필요합니다.",
          "주의: 해결되지 않은 사용자 보고에 GPU와 NPU 문제가 있습니다. 예를 들면 [Adreno 840에서 숫자가 뒤섞이는 현상](https://github.com/google-ai-edge/LiteRT-LM/issues/4001)과 [일부 NPU에서 프리필 조각이 사라지는 현상](https://github.com/google-ai-edge/LiteRT-LM/issues/3508)입니다.",
          "대안: [llama.cpp](/ko/power-local-llm/llama-cpp-explained), [KoboldCpp](/ko/power-local-llm/koboldcpp-review), [OpenLLM](/ko/power-local-llm/openllm-review).",
          "이 페이지가 더하는 내용: 형식 제약, API 성숙도, 하드웨어 관련 보고를 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 LiteRT-LM를 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is",
        "title": "LiteRT-LM란 무엇입니까",
        "content": [
          "**LiteRT-LM은 Google의 LiteRT 위에서 언어 모델을 실행하는 오케스트레이션 계층입니다.** Google은 Chrome, Chromebook Plus, Pixel Watch의 기기 내 기능에 쓰인다고 밝힙니다.",
          "텍스트, 이미지, 음성 입력과 함수 호출을 지원합니다. 개요 페이지는 Gemma, EmbeddingGemma 2, Llama, Phi-4, Qwen 등을 지원 모델로 들며, 변환 파일은 [Hugging Face](https://huggingface.co/litert-community)에 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**컴퓨터에서는 `uv tool install litert-lm`이 가장 빠르며, [저장소](https://github.com/google-ai-edge/LiteRT-LM)에는 소스 빌드 방법도 있습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "받는 방법": "[LiteRT-LM](https://developers.google.com/edge/litert-lm?hl=ko)"
          },
          {
            "항목": "명령줄",
            "받는 방법": "`uv tool install litert-lm` 또는 pip([CLI 안내](https://developers.google.com/edge/litert-lm/cli?hl=ko))"
          },
          {
            "항목": "Python",
            "받는 방법": "`pip install litert-lm-api`([Python 안내](https://developers.google.com/edge/litert-lm/python?hl=ko))"
          },
          {
            "항목": "릴리스 파일",
            "받는 방법": "[GitHub의 v0.21.0](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0)"
          },
          {
            "항목": "코드 없이 체험",
            "받는 방법": "Android·iOS용 [Google AI Edge Gallery](/ko/power-local-llm/google-ai-edge-gallery-review)"
          }
        ],
        "note": "--from-huggingface-repo 옵션을 쓰면 먼저 Hugging Face에서 모델을 내려받습니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**아래 내용은 Google의 문서와 소스 코드에 근거하며 여기에서 테스트하지 않았습니다.**"
        ],
        "items": [
          "**로컬 서버.** serve 명령은 OpenAI 호환 API를 제공하며, [소스 코드](https://github.com/google-ai-edge/LiteRT-LM/blob/main/python/litert_lm_cli/commands/serve/module.py) 기준 기본값은 127.0.0.1의 9379 포트입니다.",
          "**하드웨어 가속.** CPU, GPU, NPU 백엔드를 지원하며 v0.21.0에서 Windows ARM64 빌드가 추가되었습니다.",
          "**추측 디코딩.** README에는 다중 토큰 예측을 켠 Gemma 4 예제가 있습니다.",
          "**Google 공식 수치.** [개요 페이지](https://developers.google.com/edge/litert-lm/overview?hl=ko)는 Gemma-4-E2B(2.58 GB)의 디코드 속도를 MacBook Pro M4 Max GPU에서 초당 160 토큰, Raspberry Pi 5 CPU에서 8 토큰으로 제시합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터, 개인정보 보호, 라이선스",
        "content": [
          "**추론은 자신의 기기에서 실행됩니다.** 모델을 내려받을 때 Hugging Face에 접속하며, LiteRT-LM으로 만든 앱의 데이터 처리 방식은 앱별로 따로 확인해야 합니다.",
          "코드는 Apache-2.0 라이선스입니다([저장소](https://github.com/google-ai-edge/LiteRT-LM)). 모델 가중치에는 별도 라이선스가 있으므로 모델 카드를 확인해야 합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "라이선스 / 가격",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[llama.cpp](/ko/power-local-llm/llama-cpp-explained)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스 / 가격": "MIT",
            "주요 차이": "도구 생태계가 넓은 GGUF용 C++ 엔진"
          },
          {
            "앱": "[KoboldCpp](/ko/power-local-llm/koboldcpp-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스 / 가격": "AGPL 3.0",
            "주요 차이": "화면이 내장된 llama.cpp 기반 패키지"
          },
          {
            "앱": "[OpenLLM](/ko/power-local-llm/openllm-review)",
            "플랫폼": "셀프호스팅",
            "라이선스 / 가격": "Apache-2.0",
            "주요 차이": "OpenAI 호환 API로 공개 모델을 제공하는 서버"
          },
          {
            "앱": "[OlliteRT](/ko/power-local-llm/ollitert-review)",
            "플랫폼": "Android",
            "라이선스 / 가격": "Apache-2.0",
            "주요 차이": "LiteRT-LM을 사용하는 완성형 Android 서버 앱"
          }
        ],
        "note": "설명은 디렉터리 등록 정보에 근거하며 성능 비교 측정은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "GGUF 파일을 실행할 수 있습니까?",
            "a": "문서는 .litertlm 형식을 설명하며 GGUF는 언급하지 않습니다. GGUF에는 llama.cpp나 KoboldCpp가 적합합니다."
          },
          {
            "q": "iPhone에서 동작합니까?",
            "a": "iOS는 지원 플랫폼이며 Swift API는 초기 프리뷰입니다. [미해결 사용자 보고](https://github.com/google-ai-edge/LiteRT-LM/issues/3087)에는 iOS GPU 백엔드에서 Gemma 4 E4B가 멈추는 사례가 있습니다."
          },
          {
            "q": "AI Edge Gallery와 같은 것입니까?",
            "a": "아닙니다. Gallery는 Google의 실험용 데모 앱이고 LiteRT-LM은 그 안에서 쓰는 실행 엔진입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "LiteRT-LM은 Android, iOS, 웹, 데스크톱에 모델을 탑재하려는 개발자와 작은 로컬 서버가 필요한 사용자에게 맞습니다. 모델이 GGUF 파일이거나 완성된 채팅 창을 원한다면 맞지 않습니다. GPU나 NPU를 쓰기 전에 해당 칩의 미해결 이슈를 확인해야 합니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[LiteRT-LM 페이지](https://developers.google.com/edge/litert-lm?hl=ko) — 개요, CLI·Python 안내.",
          "[GitHub 저장소](https://github.com/google-ai-edge/LiteRT-LM) — README와 라이선스.",
          "[v0.21.0 릴리스 노트](https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0) — 변경 사항과 날짜.",
          "[serve 명령 소스](https://github.com/google-ai-edge/LiteRT-LM/blob/main/python/litert_lm_cli/commands/serve/module.py) — 기본 주소와 포트.",
          "미해결 이슈 [#3087](https://github.com/google-ai-edge/LiteRT-LM/issues/3087), [#3508](https://github.com/google-ai-edge/LiteRT-LM/issues/3508), [#4001](https://github.com/google-ai-edge/LiteRT-LM/issues/4001) — 사용자 보고."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽을 글",
        "items": [
          "[llama.cpp 해설](/ko/power-local-llm/llama-cpp-explained) — GGUF 모델의 대표 엔진.",
          "[OlliteRT 소개](/ko/power-local-llm/ollitert-review) — LiteRT-LM 기반 Android 서버.",
          "[Google AI Edge Gallery 소개](/ko/power-local-llm/google-ai-edge-gallery-review) — Google의 데모 앱.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  },
}
