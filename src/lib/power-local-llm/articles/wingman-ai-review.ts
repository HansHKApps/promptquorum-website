// Wingman AI Review (ShipBit voice copilot for games)
// Slug: wingman-ai-review
// Companion to: voxa-review, open-llm-vtuber-review, home-assistant-assist-review
// Sources (all read 2026-12-25, no hands-on testing): wingman-ai.com (home, pricing, privacy, terms; robots.txt allows /),
// github.com/ShipBit/wingman-ai (README, templates/configs/defaults.yaml, release 3.3.4). No founder badge.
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
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://www.wingman-ai.com/",
    "nugget": {
      "angle": "voice copilot that can run fully local",
      "fact": "Parakeet, a local LLM and Pocket TTS run all three steps on your own computer without the subscription (maker README).",
      "sourceUrl": "https://github.com/ShipBit/wingman-ai#providers--cost",
      "readDate": "2027-01-01"
    },
    "title": "Wingman AI Review: A Game Voice Copilot That Can Run Fully Local",
    "seoTitle": "Wingman AI Review: Voice Copilot That Can Run Locally",
    "intro": "Wingman AI by ShipBit GmbH in Dortmund is a voice copilot for Star Citizen and other games: you talk, an AI model picks a command, and the app presses keys or runs a skill. The latest release is 3.3.4 of 24 December 2026.",
    "metaDescription": "Wingman AI presses game keys from plain speech and can run speech, model and voice on your PC. Setup, requirements, game rules, alternatives.",
    "twitterDescription": "Wingman AI review: speak to your game in plain words, with an option to run speech, model and voice on your own PC.",
    "audience": "Gamers who want to control a game by voice and need to know what runs on their own PC and what goes to a server.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Wingman AI review",
    "targetKeywords": [
      "wingman ai",
      "wingman ai review",
      "wingman ai star citizen",
      "wingman ai local llm",
      "wingman ai price",
      "shipbit wingman ai",
      "ai voice copilot games"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Pocket TTS",
      "Qwen",
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Apple Silicon Mac",
      "Linux PC",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Wingman AI lets you command your game in your own words, and speech recognition, language model and voice can all run on your own computer without a subscription, per its maker.** You switch the conversation model to a local LLM yourself; the [default settings](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) use ShipBit’s cloud for it.",
    "quickAnswerTop": {
      "en": {
        "question": "Why try Wingman AI?",
        "answer": "You talk in plain words and the AI picks the right command and presses the keys. Per the README, Parakeet, a local LLM and Pocket TTS can run all three steps on your PC.",
        "bullets": [
          "Voice control for keyboard, mouse and joystick commands, with skills and MCP servers.",
          "Windows, macOS 14 or newer on Apple Silicon, and experimental Linux.",
          "Free plan; Pro €5.99 and Ultra €9.99 per month, as listed on 25 December 2026.",
          "Release 3.3.4, dated 24 December 2026."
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
        "label": "Before You Install Wingman AI",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Wingman AI?",
        "anchor": "what-is-wingman-ai"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Wingman AI",
        "anchor": "setup"
      },
      {
        "label": "Features the Sources Describe",
        "anchor": "key-features"
      },
      {
        "label": "Requirements and Limits",
        "anchor": "requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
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
            "text": "Wingman AI is a desktop app that turns spoken sentences into game commands and spoken answers."
          },
          {
            "type": "plain-terms",
            "text": "You say what you want in your own words, and a character you set up answers and presses the keys."
          }
        ],
        "items": [
          "Maintenance: release 3.3.4 on 24 December 2026, so no stale-project warning applies.",
          "Models: local Parakeet and Pocket TTS by default for speech; the language model defaults to the Wingman cloud service.",
          "Licence: the Core backend is GPL-3.0; the desktop client interface is not open source.",
          "Account: needed for the cloud service."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Wingman AI. This review rests on the official site, legal pages and repository."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Wingman AI",
        "content": "**Decide first what may leave your PC and which game you use it with.**",
        "items": [
          "The default conversation model is a cloud service. Choose the “Local LLM” provider (llama.cpp, Ollama or LM Studio) to change that; the background support model also runs in the cloud by default.",
          "The [terms](https://www.wingman-ai.com/terms) say you must follow each game’s rules on automation and macros; ShipBit says the game provider decides whether Wingman AI is allowed, and that it is not responsible for bans unless it is at fault.",
          "Only the Core backend is open source. The client you actually use is not.",
          "Voice Activation needs a Pro or Ultra plan; push-to-talk is in the Free plan.",
          "Alternatives: [Voxa](/power-local-llm/voxa-review), [Open-LLM-VTuber](/power-local-llm/open-llm-vtuber-review) or [Home Assistant Assist](/power-local-llm/home-assistant-assist-review), depending on the job."
        ]
      },
      "overview": {
        "id": "what-is-wingman-ai",
        "title": "What Is Wingman AI?",
        "content": [
          "**Wingman AI sits next to your game and listens by push-to-talk or voice activation.** Each “Wingman” is a character with its own backstory, voice, commands and skills, and it can show information on an overlay.",
          "For Star Citizen the project lists a game-log reader and live telemetry; it says it never reads or changes game memory. ShipBit states that the product is not affiliated with the maker of Star Citizen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Downloads are offered on the official website.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Windows",
            "Details": ".exe installer; the project tests every release here first"
          },
          {
            "Item": "macOS",
            "Details": ".dmg for Apple Silicon, macOS 14 or newer"
          },
          {
            "Item": "Linux",
            "Details": "AppImage, experimental; needs glibc 2.39 or newer"
          },
          {
            "Item": "Website",
            "Details": "[wingman-ai.com](https://www.wingman-ai.com/)"
          },
          {
            "Item": "Pricing",
            "Details": "[wingman-ai.com/pricing](https://www.wingman-ai.com/pricing)"
          },
          {
            "Item": "Source of Core",
            "Details": "[GitHub](https://github.com/ShipBit/wingman-ai)"
          }
        ],
        "note": "[Release 3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4) is dated 24 December 2026. Prices are those listed on 25 December 2026 and may change."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Wingman AI",
        "content": [
          "**The order follows the README; the client updates itself after the first install.**"
        ],
        "numberedItems": [
          "Download the installer for your system from [wingman-ai.com](https://www.wingman-ai.com).",
          "On macOS, allow microphone and Accessibility access; on Linux, install PortAudio and the PipeWire ALSA plugin and join the `input` group.",
          "Start the client; on first start it asks whether you play Star Citizen.",
          "Select the `Local LLM` provider and connect a llama.cpp, Ollama or LM Studio server.",
          "Set the support model to local llama.cpp if it should stay on your PC.",
          "Test a command with push-to-talk."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features the Sources Describe",
        "content": [
          "**These functions come from the maker’s pages.**"
        ],
        "items": [
          "**Smart commands** that choose a key action from a free-form sentence.",
          "**Local voices and voice cloning** with Pocket TTS on the CPU.",
          "**Persistent memory** stored on your device that you can view and edit.",
          "**Skills and MCP servers**, including a HUD overlay and a Star Citizen log reader.",
          "**Developer API** (REST and WebSocket) on your own machine."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements and Limits",
        "content": [
          "**Requirements differ by platform and by the models you pick.**"
        ],
        "items": [
          "Windows: GPU speech recognition needs an NVIDIA GTX 16xx or RTX 20xx or newer with driver 580 or newer; otherwise it uses the CPU.",
          "Mac: Apple Silicon and macOS 14 or newer, with microphone and Accessibility permission.",
          "Linux: PortAudio and PipeWire ALSA plugin; hotkeys need membership in the input group.",
          "A local language model needs its own server and enough memory."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Step",
          "Local option",
          "Note"
        ],
        "rows": [
          {
            "Step": "Speech to text",
            "Local option": "Parakeet",
            "Note": "Default; GPU with NVIDIA CUDA"
          },
          {
            "Step": "Language model",
            "Local option": "llama.cpp, Ollama, LM Studio",
            "Note": "Select it yourself"
          },
          {
            "Step": "Text to speech",
            "Local option": "Pocket TTS",
            "Note": "Runs on the CPU"
          },
          {
            "Step": "Support model",
            "Local option": "llama.cpp (Qwen 3.5 4B / Gemma 4 E2B)",
            "Note": "Cloud by default"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Run a macro:** say “Power up my ship!” and the Wingman presses the keys.",
          "**Ask a question:** “Where do I get the best price for Laranite?” triggers a live lookup.",
          "**Let it remember:** ask what you did in your last session.",
          "**Timer:** “Set a timer for ten minutes.”"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Assuming it is local from the start.** The conversation and support models use the cloud until you change them.",
          "**Missing Linux packages.** Without PortAudio or membership in the `input` group, audio or hotkeys fail ([install notes](https://github.com/ShipBit/wingman-ai#installing-wingman-ai)).",
          "**Skipping macOS permissions.** Hotkeys and push-to-talk need Accessibility access.",
          "**Expecting Voice Activation on Free.** It needs Pro or Ultra; push-to-talk works in Free."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**According to the [privacy policy](https://www.wingman-ai.com/privacy), ShipBit does not store conversation content, but requests that use the plan’s cloud features go to AI providers.** Processing can take place in the USA and other countries, possibly including China; providers may keep data for a limited time, often up to 30 days.",
          "Your Wingmen’s memory is stored on your device. Error reports are sent only with your consent and may include what was said; anonymous usage statistics can be switched off. With your own API keys, requests go directly to that provider."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s statements."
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
            "App": "[Voxa](/power-local-llm/voxa-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Desktop voice assistant with cloud voice or your own local daemon"
          },
          {
            "App": "[Open-LLM-VTuber](/power-local-llm/open-llm-vtuber-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Self-hosted voice companion with a Live2D avatar"
          },
          {
            "App": "[Home Assistant Assist](/power-local-llm/home-assistant-assist-review)",
            "Platforms": "Home Assistant, Android, iOS",
            "Price / license": "Free / Apache 2.0",
            "Key difference": "Voice assistant for a smart home rather than games"
          }
        ],
        "note": "Check each project’s current requirements."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Wingman AI free?",
            "a": "There is a Free plan with a monthly usage budget, and use of your own API keys or local AI does not count against it. Pro and Ultra were listed at €5.99 and €9.99 per month on 25 December 2026."
          },
          {
            "q": "Does it only work with Star Citizen?",
            "a": "No. The project says it works alongside any game or program, though its Star Citizen features go furthest."
          },
          {
            "q": "Is it allowed in online games?",
            "a": "That depends on the game. The terms tell you to follow each game’s rules on automation and macros, so read them first."
          },
          {
            "q": "Is the whole app open source?",
            "a": "No. The Core backend is GPL-3.0; the client interface is not open source."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Wingman AI is an actively developed voice copilot with an unusual depth of Star Citizen features and a documented route to local speech and language models. It suits players who are willing to configure it and to check game rules. Look elsewhere if you want a fully open-source app or one that is local from the first start."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Wingman AI website](https://www.wingman-ai.com/) and [pricing](https://www.wingman-ai.com/pricing), read 25 December 2026.",
          "[Privacy policy](https://www.wingman-ai.com/privacy) and [terms](https://www.wingman-ai.com/terms), read 25 December 2026.",
          "[Repository](https://github.com/ShipBit/wingman-ai), [default settings](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) and [release 3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4), read 25 December 2026.",
          "[README](https://github.com/ShipBit/wingman-ai#readme): installation, local providers and features."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Voxa Review](/power-local-llm/voxa-review) — desktop voice assistant.",
          "[Open-LLM-VTuber Review](/power-local-llm/open-llm-vtuber-review) — voice companion with avatar.",
          "[Home Assistant Assist Review](/power-local-llm/home-assistant-assist-review) — voice for the smart home.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Wingman AI Review: A Game Voice Copilot That Can Run Fully Local",
      "description": "Wingman AI presses game keys from plain speech and can run speech, model and voice on your PC. Setup, requirements, game rules, alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/wingman-ai-review",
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
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Gamers evaluating a voice copilot that can run on local models"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Wingman AI"
        },
        {
          "@type": "Thing",
          "name": "Voice copilot"
        },
        {
          "@type": "Thing",
          "name": "Star Citizen"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/wingman-ai-review"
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
          "name": "Wingman AI Review",
          "item": "https://www.promptquorum.com/power-local-llm/wingman-ai-review"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Wingman AI Review: Sprach-Copilot für Spiele, der komplett lokal laufen kann",
    "seoTitle": "Wingman AI Review: Sprach-Copilot, der lokal läuft",
    "intro": "Wingman AI der ShipBit GmbH aus Dortmund ist ein Sprach-Copilot für Star Citizen und andere Spiele: Sie sprechen, ein KI-Modell wählt einen Befehl, und die App drückt Tasten oder startet einen Skill. Das neueste Release ist 3.3.4 vom 24. Dezember 2026.",
    "metaDescription": "Wingman AI drückt Spieltasten nach freier Sprache und kann Sprache, Modell und Stimme auf Ihrem PC ausführen. Einrichtung, Regeln, Alternativen.",
    "twitterDescription": "Wingman AI Review: mit dem Spiel frei sprechen, Sprache, Modell und Stimme auf Wunsch auf dem eigenen PC.",
    "audience": "Für Spieler, die per Sprache steuern wollen und wissen müssen, was auf dem eigenen PC läuft und was an Server geht.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Wingman AI Review",
    "targetKeywords": [
      "wingman ai",
      "wingman ai review",
      "wingman ai star citizen",
      "wingman ai lokales llm",
      "wingman ai preis",
      "shipbit wingman ai",
      "ki sprachsteuerung spiele"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Pocket TTS",
      "Qwen",
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Apple Silicon Mac",
      "Linux PC",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Mit Wingman AI steuern Sie Ihr Spiel in eigenen Worten, und laut Anbieter können Spracherkennung, Sprachmodell und Stimme ohne Abo komplett auf Ihrem Rechner laufen.** Das Gesprächsmodell stellen Sie selbst auf ein lokales LLM um; die [Standardeinstellungen](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) nutzen dafür die Cloud von ShipBit.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum Wingman AI ausprobieren?",
        "answer": "Sie sprechen in normalen Worten, die KI wählt den passenden Befehl und drückt die Tasten. Laut README können Parakeet, ein lokales LLM und Pocket TTS alle drei Schritte auf Ihrem PC ausführen.",
        "bullets": [
          "Sprachsteuerung für Tastatur-, Maus- und Joystick-Befehle mit Skills und MCP-Servern.",
          "Windows, macOS ab 14 auf Apple Silicon, Linux experimentell.",
          "Kostenloser Plan; Pro 5,99 € und Ultra 9,99 € pro Monat, Stand 25. Dezember 2026.",
          "Release 3.3.4 vom 24. Dezember 2026."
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
        "label": "Vor der Installation von Wingman AI",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Wingman AI?",
        "anchor": "what-is-wingman-ai"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Wingman AI einrichten",
        "anchor": "setup"
      },
      {
        "label": "Funktionen laut den Quellen",
        "anchor": "key-features"
      },
      {
        "label": "Voraussetzungen und Grenzen",
        "anchor": "requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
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
            "text": "Wingman AI ist eine Desktop-App, die gesprochene Sätze in Spielbefehle und gesprochene Antworten verwandelt."
          },
          {
            "type": "plain-terms",
            "text": "Sie sagen in eigenen Worten, was Sie wollen, und eine eingerichtete Figur antwortet und drückt die Tasten."
          }
        ],
        "items": [
          "Wartung: Release 3.3.4 am 24. Dezember 2026, daher kein Hinweis auf ein verwaistes Projekt.",
          "Modelle: Parakeet und Pocket TTS für Sprache laufen standardmäßig lokal, das Sprachmodell standardmäßig in der Wingman-Cloud.",
          "Lizenz: Das Core-Backend ist GPL-3.0, die Oberfläche des Desktop-Clients ist nicht quelloffen.",
          "Konto: für den Cloud-Dienst nötig."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Wingman AI nicht selbst getestet. Dieser Beitrag stützt sich auf offizielle Website, Rechtstexte und Repository."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Wingman AI",
        "content": "**Klären Sie zuerst, was Ihren PC verlassen darf und mit welchem Spiel Sie es nutzen.**",
        "items": [
          "Das Gesprächsmodell ist standardmäßig ein Cloud-Dienst. Mit dem Anbieter „Local LLM“ (llama.cpp, Ollama oder LM Studio) ändern Sie das; auch das Hilfsmodell im Hintergrund läuft standardmäßig in der Cloud.",
          "Laut [AGB](https://www.wingman-ai.com/terms) müssen Sie die Regeln jedes Spiels zu Automatisierung und Makros beachten; ob Wingman AI erlaubt ist, entscheidet der Spieleanbieter; für Sperren haftet ShipBit laut AGB nur bei eigenem Verschulden.",
          "Nur das Core-Backend ist quelloffen. Der Client, den Sie bedienen, ist es nicht.",
          "Die Sprachaktivierung braucht Pro oder Ultra; Push-to-Talk gibt es im Free-Plan.",
          "Alternativen: [Voxa](/de/power-local-llm/voxa-review), [Open-LLM-VTuber](/de/power-local-llm/open-llm-vtuber-review) oder [Home Assistant Assist](/de/power-local-llm/home-assistant-assist-review), je nach Aufgabe."
        ]
      },
      "overview": {
        "id": "what-is-wingman-ai",
        "title": "Was ist Wingman AI?",
        "content": [
          "**Wingman AI läuft neben dem Spiel und hört per Push-to-Talk oder Sprachaktivierung zu.** Jeder „Wingman“ ist eine Figur mit Hintergrund, Stimme, Befehlen und Skills und kann Infos in einem Overlay anzeigen.",
          "Für Star Citizen nennt das Projekt einen Log-Leser und Live-Telemetrie; laut Projekt wird der Spielspeicher nie gelesen oder verändert. ShipBit gibt an, nicht mit dem Hersteller von Star Citizen verbunden zu sein."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Die Downloads gibt es auf der offiziellen Website.**"
        ],
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "Windows",
            "Details": ".exe-Installer; laut Projekt wird jedes Release zuerst hier getestet"
          },
          {
            "Punkt": "macOS",
            "Details": ".dmg für Apple Silicon, ab macOS 14"
          },
          {
            "Punkt": "Linux",
            "Details": "AppImage, experimentell; braucht glibc 2.39 oder neuer"
          },
          {
            "Punkt": "Website",
            "Details": "[wingman-ai.com](https://www.wingman-ai.com/)"
          },
          {
            "Punkt": "Preise",
            "Details": "[wingman-ai.com/pricing](https://www.wingman-ai.com/pricing)"
          },
          {
            "Punkt": "Quellcode des Core",
            "Details": "[GitHub](https://github.com/ShipBit/wingman-ai)"
          }
        ],
        "note": "[Release 3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4) ist vom 24. Dezember 2026. Die Preise gelten laut Website vom 25. Dezember 2026 und können sich ändern."
      },
      "setup": {
        "id": "setup",
        "title": "Wingman AI einrichten",
        "content": [
          "**Die Reihenfolge folgt dem README; nach der ersten Installation aktualisiert sich der Client selbst.**"
        ],
        "numberedItems": [
          "Laden Sie das Installationsprogramm für Ihr System von [wingman-ai.com](https://www.wingman-ai.com).",
          "Unter macOS Mikrofon- und Bedienungshilfenzugriff erlauben; unter Linux PortAudio und das PipeWire-ALSA-Plugin installieren und der Gruppe `input` beitreten.",
          "Client starten; beim ersten Start fragt er, ob Sie Star Citizen spielen.",
          "Den Anbieter `Local LLM` wählen und einen llama.cpp-, Ollama- oder LM-Studio-Server verbinden.",
          "Das Support-Modell auf lokales llama.cpp stellen, wenn es auf Ihrem PC bleiben soll.",
          "Einen Befehl per Push-to-talk testen."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut den Quellen",
        "content": [
          "**Diese Funktionen stammen von den Seiten des Anbieters.**"
        ],
        "items": [
          "**Intelligente Befehle**, die aus freier Sprache eine Tastenaktion wählen.",
          "**Lokale Stimmen und Stimmenklonen** mit Pocket TTS auf der CPU.",
          "**Dauerhaftes Gedächtnis** auf Ihrem Gerät, einsehbar und bearbeitbar.",
          "**Skills und MCP-Server**, darunter HUD-Overlay und Star-Citizen-Log-Leser.",
          "**Entwickler-API** (REST und WebSocket) auf Ihrem Rechner."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Voraussetzungen und Grenzen",
        "content": [
          "**Die Anforderungen hängen von Plattform und Modellwahl ab.**"
        ],
        "items": [
          "Windows: GPU-Spracherkennung braucht NVIDIA GTX 16xx oder RTX 20xx oder neuer mit Treiber ab 580; sonst läuft sie auf der CPU.",
          "Mac: Apple Silicon und macOS 14 oder neuer, mit Mikrofon- und Bedienungshilfen-Freigabe.",
          "Linux: PortAudio und PipeWire-ALSA-Plugin; Hotkeys brauchen die Gruppe input.",
          "Ein lokales Sprachmodell braucht einen eigenen Server und genug Speicher."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "columns": [
          "Schritt",
          "Lokale Option",
          "Hinweis"
        ],
        "rows": [
          {
            "Schritt": "Spracherkennung",
            "Lokale Option": "Parakeet",
            "Hinweis": "Standard; GPU mit NVIDIA CUDA"
          },
          {
            "Schritt": "Sprachmodell",
            "Lokale Option": "llama.cpp, Ollama, LM Studio",
            "Hinweis": "Selbst auswählen"
          },
          {
            "Schritt": "Sprachausgabe",
            "Lokale Option": "Pocket TTS",
            "Hinweis": "Läuft auf der CPU"
          },
          {
            "Schritt": "Support-Modell",
            "Lokale Option": "llama.cpp (Qwen 3.5 4B / Gemma 4 E2B)",
            "Hinweis": "Standardmäßig in der Cloud"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Makro ausführen:** „Power up my ship!“ sagen, und der Wingman drückt die Tasten.",
          "**Frage stellen:** „Where do I get the best price for Laranite?“ löst eine Live-Abfrage aus.",
          "**Erinnern lassen:** nach der letzten Sitzung fragen.",
          "**Timer:** „Set a timer for ten minutes.“"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Lokalen Betrieb ab Werk annehmen.** Gesprächs- und Support-Modell nutzen die Cloud, bis Sie sie umstellen.",
          "**Fehlende Linux-Pakete.** Ohne PortAudio oder Mitgliedschaft in der Gruppe `input` fallen Ton oder Hotkeys aus ([Installationshinweise](https://github.com/ShipBit/wingman-ai#installing-wingman-ai)).",
          "**macOS-Rechte überspringen.** Hotkeys und Push-to-talk brauchen Bedienungshilfenzugriff.",
          "**Sprachaktivierung im Free-Plan erwarten.** Sie braucht Pro oder Ultra; Push-to-talk gibt es im Free-Plan."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut [Datenschutzerklärung](https://www.wingman-ai.com/privacy) speichert ShipBit keine Gesprächsinhalte, Anfragen an die Cloud-Funktionen der Pläne gehen aber an KI-Anbieter.** Verarbeitet werden kann in den USA und anderen Ländern, möglicherweise auch in China; Anbieter dürfen Daten befristet speichern, oft bis zu 30 Tage.",
          "Das Gedächtnis der Wingmen liegt auf Ihrem Gerät. Fehlerberichte werden nur mit Einwilligung gesendet und können Gesagtes enthalten; anonyme Nutzungsstatistiken sind abschaltbar. Mit eigenen API-Schlüsseln gehen Anfragen direkt an den Anbieter."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Anbieters."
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
            "App": "[Voxa](/de/power-local-llm/voxa-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Desktop-Sprachassistent mit Cloud-Stimme oder eigenem lokalen Dienst"
          },
          {
            "App": "[Open-LLM-VTuber](/de/power-local-llm/open-llm-vtuber-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Selbst gehosteter Sprachbegleiter mit Live2D-Avatar"
          },
          {
            "App": "[Home Assistant Assist](/de/power-local-llm/home-assistant-assist-review)",
            "Plattformen": "Home Assistant, Android, iOS",
            "Preis / Lizenz": "Kostenlos / Apache 2.0",
            "Wichtigster Unterschied": "Sprachassistent fürs Smart Home statt für Spiele"
          }
        ],
        "note": "Prüfen Sie die aktuellen Voraussetzungen jedes Projekts."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Wingman AI kostenlos?",
            "a": "Es gibt einen Free-Plan mit monatlichem Kontingent; eigene API-Schlüssel und lokale KI zählen nicht darauf. Pro und Ultra standen am 25. Dezember 2026 mit 5,99 € und 9,99 € pro Monat auf der Website."
          },
          {
            "q": "Geht es nur mit Star Citizen?",
            "a": "Nein. Laut Projekt läuft es neben jedem Spiel oder Programm, die Star-Citizen-Funktionen reichen aber am weitesten."
          },
          {
            "q": "Ist es in Online-Spielen erlaubt?",
            "a": "Das hängt vom Spiel ab. Die AGB verlangen, die Regeln zu Automatisierung und Makros einzuhalten; lesen Sie diese vorher."
          },
          {
            "q": "Ist die ganze App quelloffen?",
            "a": "Nein. Das Core-Backend ist GPL-3.0, die Client-Oberfläche ist es nicht."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Wingman AI ist ein aktiv entwickelter Sprach-Copilot mit ungewöhnlich vielen Star-Citizen-Funktionen und einem dokumentierten Weg zu lokaler Sprache und lokalem Sprachmodell. Er passt zu Spielern, die konfigurieren und Spielregeln prüfen wollen. Suchen Sie etwas anderes, wenn Sie eine vollständig quelloffene oder ab dem ersten Start lokale App wollen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von Wingman AI](https://www.wingman-ai.com/) und [Preise](https://www.wingman-ai.com/pricing), gelesen am 25. Dezember 2026.",
          "[Datenschutzerklärung](https://www.wingman-ai.com/privacy) und [AGB](https://www.wingman-ai.com/terms), gelesen am 25. Dezember 2026.",
          "[Repository](https://github.com/ShipBit/wingman-ai), [Standardeinstellungen](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) und [Release 3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4), gelesen am 25. Dezember 2026.",
          "[README](https://github.com/ShipBit/wingman-ai#readme): Installation, lokale Anbieter und Funktionen."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Voxa Review](/de/power-local-llm/voxa-review) — Desktop-Sprachassistent.",
          "[Open-LLM-VTuber Review](/de/power-local-llm/open-llm-vtuber-review) — Sprachbegleiter mit Avatar.",
          "[Home Assistant Assist Review](/de/power-local-llm/home-assistant-assist-review) — Sprache fürs Smart Home.",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — alle lokalen KI-Werkzeuge im Überblick."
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Avis sur Wingman AI : copilote vocal de jeu pouvant tourner en local",
    "seoTitle": "Avis Wingman AI : copilote vocal exécutable en local",
    "intro": "Wingman AI, de ShipBit GmbH à Dortmund, est un copilote vocal pour Star Citizen et d’autres jeux : vous parlez, un modèle d’IA choisit une commande, et l’application appuie sur des touches ou lance un skill. La dernière version est la 3.3.4 du 24 décembre 2026.",
    "metaDescription": "Wingman AI appuie sur les touches à la voix et peut exécuter parole, modèle et voix sur votre PC. Installation, prérequis, règles des jeux.",
    "twitterDescription": "Avis sur Wingman AI : parlez à votre jeu avec vos mots, avec parole, modèle et voix exécutables sur votre PC.",
    "audience": "Pour les joueurs qui veulent commander à la voix et savoir ce qui tourne sur leur PC et ce qui part vers un serveur.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Wingman AI avis",
    "targetKeywords": [
      "wingman ai",
      "wingman ai avis",
      "wingman ai star citizen",
      "wingman ai llm local",
      "wingman ai prix",
      "shipbit wingman ai",
      "copilote vocal ia jeux"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Pocket TTS",
      "Qwen",
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Apple Silicon Mac",
      "Linux PC",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Wingman AI permet de commander votre jeu avec vos propres mots, et selon l’éditeur, reconnaissance vocale, modèle et voix peuvent tous tourner sur votre ordinateur sans abonnement.** C’est à vous de choisir un LLM local pour la conversation ; les [réglages par défaut](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) utilisent le cloud de ShipBit.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer Wingman AI ?",
        "answer": "Vous parlez normalement, l’IA choisit la bonne commande et appuie sur les touches. Selon le README, Parakeet, un LLM local et Pocket TTS peuvent assurer les trois étapes sur votre PC.",
        "bullets": [
          "Commandes vocales pour clavier, souris et manette, avec compétences et serveurs MCP.",
          "Windows, macOS 14 ou plus sur Apple Silicon, Linux expérimental.",
          "Offre gratuite ; Pro à 5,99 € et Ultra à 9,99 € par mois, au 25 décembre 2026.",
          "Version 3.3.4 du 24 décembre 2026."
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
        "label": "Avant d’installer Wingman AI",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Wingman AI ?",
        "anchor": "what-is-wingman-ai"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer Wingman AI",
        "anchor": "setup"
      },
      {
        "label": "Fonctions décrites par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Configuration requise et limites",
        "anchor": "requirements"
      },
      {
        "label": "Modèles locaux pris en charge",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs courantes",
        "anchor": "common-mistakes"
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
            "text": "Wingman AI est une application de bureau qui transforme des phrases parlées en commandes de jeu et en réponses vocales."
          },
          {
            "type": "plain-terms",
            "text": "Vous dites ce que vous voulez avec vos mots, et un personnage que vous avez réglé répond et appuie sur les touches."
          }
        ],
        "items": [
          "Maintenance : version 3.3.4 le 24 décembre 2026, aucun avertissement de projet abandonné.",
          "Modèles : Parakeet et Pocket TTS locaux par défaut pour la voix ; le modèle de langage passe par défaut par le cloud Wingman.",
          "Licence : le backend Core est sous GPL-3.0 ; l’interface du client de bureau n’est pas open source.",
          "Compte : requis pour le service cloud."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Wingman AI en pratique. Cet avis s’appuie sur le site officiel, les pages légales et le dépôt."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Wingman AI",
        "content": "**Décidez d’abord ce qui peut quitter votre PC et avec quel jeu vous l’utiliserez.**",
        "items": [
          "Le modèle de conversation est par défaut un service cloud. Choisissez le fournisseur « Local LLM » (llama.cpp, Ollama ou LM Studio) pour changer ; le modèle d’arrière-plan tourne lui aussi en cloud par défaut.",
          "Les [conditions](https://www.wingman-ai.com/terms) imposent de respecter les règles de chaque jeu sur l’automatisation et les macros ; l’éditeur du jeu décide si Wingman AI est permis et ShipBit dit ne répondre des bannissements qu’en cas de faute de sa part.",
          "Seul le backend Core est open source. Le client que vous utilisez ne l’est pas.",
          "L’activation vocale exige Pro ou Ultra ; le push-to-talk est inclus dans l’offre gratuite.",
          "Alternatives : [Voxa](/fr/power-local-llm/voxa-review), [Open-LLM-VTuber](/fr/power-local-llm/open-llm-vtuber-review) ou [Home Assistant Assist](/fr/power-local-llm/home-assistant-assist-review), selon le besoin."
        ]
      },
      "overview": {
        "id": "what-is-wingman-ai",
        "title": "Qu’est-ce que Wingman AI ?",
        "content": [
          "**Wingman AI tourne à côté du jeu et écoute par push-to-talk ou activation vocale.** Chaque « Wingman » est un personnage avec histoire, voix, commandes et compétences, et peut afficher des informations en surimpression.",
          "Pour Star Citizen, le projet cite un lecteur de journal et une télémétrie en direct ; il affirme ne jamais lire ni modifier la mémoire du jeu. ShipBit précise ne pas être affilié à l’éditeur de Star Citizen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Les téléchargements sont proposés sur le site officiel.**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Windows",
            "Détails": "Installeur .exe ; chaque version y est d’abord testée selon le projet"
          },
          {
            "Élément": "macOS",
            "Détails": ".dmg pour Apple Silicon, macOS 14 ou plus"
          },
          {
            "Élément": "Linux",
            "Détails": "AppImage expérimentale ; exige glibc 2.39 ou plus"
          },
          {
            "Élément": "Site",
            "Détails": "[wingman-ai.com](https://www.wingman-ai.com/)"
          },
          {
            "Élément": "Tarifs",
            "Détails": "[wingman-ai.com/pricing](https://www.wingman-ai.com/pricing)"
          },
          {
            "Élément": "Code du Core",
            "Détails": "[GitHub](https://github.com/ShipBit/wingman-ai)"
          }
        ],
        "note": "La [version 3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4) date du 24 décembre 2026. Les prix sont ceux affichés le 25 décembre 2026 et peuvent changer."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Wingman AI",
        "content": [
          "**L’ordre suit le README ; après la première installation, le client se met à jour seul.**"
        ],
        "numberedItems": [
          "Téléchargez l’installateur de votre système sur [wingman-ai.com](https://www.wingman-ai.com).",
          "Sur macOS, autorisez le micro et l’accessibilité ; sur Linux, installez PortAudio et le plugin ALSA de PipeWire et rejoignez le groupe `input`.",
          "Lancez le client ; au premier démarrage, il demande si vous jouez à Star Citizen.",
          "Choisissez le fournisseur `Local LLM` et connectez un serveur llama.cpp, Ollama ou LM Studio.",
          "Passez le modèle de support sur llama.cpp local s’il doit rester sur votre PC.",
          "Testez une commande avec le push-to-talk."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par les sources",
        "content": [
          "**Ces fonctions viennent des pages de l’éditeur.**"
        ],
        "items": [
          "**Commandes intelligentes** qui choisissent une action clavier à partir d’une phrase libre.",
          "**Voix locales et clonage vocal** avec Pocket TTS sur le processeur.",
          "**Mémoire persistante** sur votre appareil, consultable et modifiable.",
          "**Compétences et serveurs MCP**, dont une surimpression HUD et un lecteur de journal Star Citizen.",
          "**API pour développeurs** (REST et WebSocket) sur votre machine."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration requise et limites",
        "content": [
          "**La configuration dépend de la plateforme et des modèles choisis.**"
        ],
        "items": [
          "Windows : la reconnaissance sur GPU exige une NVIDIA GTX 16xx ou RTX 20xx ou plus récente avec pilote 580 ou plus ; sinon elle passe par le processeur.",
          "Mac : Apple Silicon et macOS 14 ou plus, avec autorisations micro et accessibilité.",
          "Linux : PortAudio et le module ALSA de PipeWire ; les raccourcis exigent le groupe input.",
          "Un modèle de langage local demande son propre serveur et assez de mémoire."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux pris en charge",
        "columns": [
          "Étape",
          "Option locale",
          "Remarque"
        ],
        "rows": [
          {
            "Étape": "Reconnaissance vocale",
            "Option locale": "Parakeet",
            "Remarque": "Par défaut ; GPU avec NVIDIA CUDA"
          },
          {
            "Étape": "Modèle de langage",
            "Option locale": "llama.cpp, Ollama, LM Studio",
            "Remarque": "À sélectionner"
          },
          {
            "Étape": "Synthèse vocale",
            "Option locale": "Pocket TTS",
            "Remarque": "Tourne sur le CPU"
          },
          {
            "Étape": "Modèle de support",
            "Option locale": "llama.cpp (Qwen 3.5 4B / Gemma 4 E2B)",
            "Remarque": "Cloud par défaut"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Lancer une macro :** dites « Power up my ship! » et le Wingman appuie sur les touches.",
          "**Poser une question :** « Where do I get the best price for Laranite? » déclenche une recherche en direct.",
          "**Faire appel à la mémoire :** demandez ce que vous avez fait à la dernière session.",
          "**Minuteur :** « Set a timer for ten minutes. »"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs courantes",
        "items": [
          "**Le croire local dès le départ.** Les modèles de conversation et de support passent par le cloud tant que vous ne changez rien.",
          "**Paquets Linux manquants.** Sans PortAudio ou sans le groupe `input`, le son ou les raccourcis échouent ([notes d’installation](https://github.com/ShipBit/wingman-ai#installing-wingman-ai)).",
          "**Oublier les autorisations macOS.** Les raccourcis et le push-to-talk exigent l’accessibilité.",
          "**Attendre l’activation vocale en Free.** Elle exige Pro ou Ultra ; le push-to-talk fonctionne en Free."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon la [politique de confidentialité](https://www.wingman-ai.com/privacy), ShipBit ne conserve pas le contenu des conversations, mais les requêtes aux fonctions cloud des offres partent vers des fournisseurs d’IA.** Le traitement peut avoir lieu aux États-Unis et dans d’autres pays, éventuellement la Chine ; les fournisseurs peuvent garder les données un temps, souvent jusqu’à 30 jours.",
          "La mémoire des Wingmen reste sur votre appareil. Les rapports d’erreur ne partent qu’avec votre accord et peuvent contenir ce qui a été dit ; les statistiques anonymes se désactivent. Avec vos propres clés API, les requêtes vont directement au fournisseur."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations de l’éditeur."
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
            "Application": "[Voxa](/fr/power-local-llm/voxa-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Assistant vocal de bureau avec voix cloud ou démon local"
          },
          {
            "Application": "[Open-LLM-VTuber](/fr/power-local-llm/open-llm-vtuber-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Compagnon vocal auto-hébergé avec avatar Live2D"
          },
          {
            "Application": "[Home Assistant Assist](/fr/power-local-llm/home-assistant-assist-review)",
            "Plateformes": "Home Assistant, Android, iOS",
            "Prix / licence": "Gratuit / Apache 2.0",
            "Différence principale": "Assistant vocal pour la maison connectée plutôt que les jeux"
          }
        ],
        "note": "Vérifiez les prérequis actuels de chaque projet."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Wingman AI est-il gratuit ?",
            "a": "Il existe une offre gratuite avec un quota mensuel ; vos clés API ou l’IA locale ne le consomment pas. Pro et Ultra étaient affichés à 5,99 € et 9,99 € par mois le 25 décembre 2026."
          },
          {
            "q": "Fonctionne-t-il seulement avec Star Citizen ?",
            "a": "Non. Le projet dit qu’il accompagne tout jeu ou programme, mais ses fonctions Star Citizen vont le plus loin."
          },
          {
            "q": "Est-il autorisé dans les jeux en ligne ?",
            "a": "Cela dépend du jeu. Les conditions demandent de respecter ses règles sur l’automatisation et les macros ; lisez-les avant."
          },
          {
            "q": "Toute l’application est-elle open source ?",
            "a": "Non. Le backend Core est sous GPL-3.0 ; l’interface du client ne l’est pas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Wingman AI est un copilote vocal activement développé, très poussé pour Star Citizen, avec une voie documentée vers la voix et un modèle de langage locaux. Il convient aux joueurs prêts à le configurer et à vérifier les règles de leurs jeux. Cherchez ailleurs si vous voulez une application entièrement open source ou locale dès le premier lancement."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Wingman AI](https://www.wingman-ai.com/) et [tarifs](https://www.wingman-ai.com/pricing), lus le 25 décembre 2026.",
          "[Confidentialité](https://www.wingman-ai.com/privacy) et [conditions](https://www.wingman-ai.com/terms), lues le 25 décembre 2026.",
          "[Dépôt](https://github.com/ShipBit/wingman-ai), [réglages par défaut](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) et [version 3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4), lus le 25 décembre 2026.",
          "[README](https://github.com/ShipBit/wingman-ai#readme) : installation, fournisseurs locaux et fonctions."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis Voxa](/fr/power-local-llm/voxa-review) — assistant vocal de bureau.",
          "[Avis Open-LLM-VTuber](/fr/power-local-llm/open-llm-vtuber-review) — compagnon vocal avec avatar.",
          "[Avis Home Assistant Assist](/fr/power-local-llm/home-assistant-assist-review) — voix pour la maison.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — tous les outils d’IA locale."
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Wingman AI, reseña: copiloto de voz para juegos que puede ir en local",
    "seoTitle": "Reseña de Wingman AI: copiloto de voz en local",
    "intro": "Wingman AI, de ShipBit GmbH (Dortmund), es un copiloto de voz para Star Citizen y otros juegos: hablas, un modelo de IA elige una orden y la aplicación pulsa teclas o ejecuta un skill. La última versión es la 3.3.4 del 24 de diciembre de 2026.",
    "metaDescription": "Wingman AI pulsa teclas a partir de tu voz y puede ejecutar voz, modelo y habla en tu PC. Instalación, requisitos, normas de juego y alternativas.",
    "twitterDescription": "Reseña de Wingman AI: habla con tu juego con tus palabras y ejecuta voz, modelo y habla en tu propio PC si quieres.",
    "audience": "Para jugadores que quieren dar órdenes por voz y saber qué se ejecuta en su PC y qué sale a un servidor.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Wingman AI review",
    "targetKeywords": [
      "wingman ai",
      "wingman ai review",
      "wingman ai star citizen",
      "wingman ai llm local",
      "wingman ai precio",
      "shipbit wingman ai",
      "copiloto de voz ia juegos"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Pocket TTS",
      "Qwen",
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Apple Silicon Mac",
      "Linux PC",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Wingman AI te deja mandar en tu juego con tus propias palabras y, según su creador, reconocimiento de voz, modelo y voz pueden ejecutarse en tu equipo sin suscripción.** El modelo de conversación lo cambias tú a un LLM local; la [configuración por defecto](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) usa la nube de ShipBit.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué probar Wingman AI?",
        "answer": "Hablas con naturalidad y la IA elige la orden y pulsa las teclas. Según el README, Parakeet, un LLM local y Pocket TTS pueden cubrir los tres pasos en tu PC.",
        "bullets": [
          "Control por voz de teclado, ratón y joystick, con habilidades y servidores MCP.",
          "Windows, macOS 14 o posterior en Apple Silicon y Linux experimental.",
          "Plan gratuito; Pro a 5,99 € y Ultra a 9,99 € al mes, según la web el 25 de diciembre de 2026.",
          "Versión 3.3.4 del 24 de diciembre de 2026."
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
        "label": "Antes de instalar Wingman AI",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Wingman AI?",
        "anchor": "what-is-wingman-ai"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar Wingman AI",
        "anchor": "setup"
      },
      {
        "label": "Funciones descritas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Requisitos y límites",
        "anchor": "requirements"
      },
      {
        "label": "Soporte de modelos locales",
        "anchor": "local-models"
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
            "text": "Wingman AI es una app de escritorio que convierte frases habladas en órdenes de juego y respuestas de voz."
          },
          {
            "type": "plain-terms",
            "text": "Dices lo que quieres con tus palabras y un personaje que has configurado responde y pulsa las teclas."
          }
        ],
        "items": [
          "Mantenimiento: versión 3.3.4 el 24 de diciembre de 2026, sin aviso de proyecto abandonado.",
          "Modelos: Parakeet y Pocket TTS locales por defecto para la voz; el modelo de lenguaje usa por defecto la nube de Wingman.",
          "Licencia: el backend Core es GPL-3.0; la interfaz del cliente de escritorio no es de código abierto.",
          "Cuenta: necesaria para el servicio en la nube."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Wingman AI en la práctica. Esta reseña se basa en el sitio oficial, las páginas legales y el repositorio."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Wingman AI",
        "content": "**Decide primero qué puede salir de tu PC y con qué juego lo usarás.**",
        "items": [
          "El modelo de conversación es por defecto un servicio en la nube. Elige el proveedor «Local LLM» (llama.cpp, Ollama o LM Studio) para cambiarlo; el modelo auxiliar de fondo también va en la nube por defecto.",
          "Los [términos](https://www.wingman-ai.com/terms) exigen cumplir las normas de cada juego sobre automatización y macros; el proveedor del juego decide si Wingman AI está permitido y ShipBit indica que solo responde de sanciones si hay culpa suya.",
          "Solo el backend Core es de código abierto. El cliente que usas no lo es.",
          "La activación por voz requiere Pro o Ultra; pulsar para hablar está en el plan gratuito.",
          "Alternativas: [Voxa](/es/power-local-llm/voxa-review), [Open-LLM-VTuber](/es/power-local-llm/open-llm-vtuber-review) o [Home Assistant Assist](/es/power-local-llm/home-assistant-assist-review), según la tarea."
        ]
      },
      "overview": {
        "id": "what-is-wingman-ai",
        "title": "¿Qué es Wingman AI?",
        "content": [
          "**Wingman AI funciona junto al juego y escucha con pulsar para hablar o activación por voz.** Cada «Wingman» es un personaje con historia, voz, órdenes y habilidades, y puede mostrar información en una superposición.",
          "Para Star Citizen el proyecto menciona un lector de registros y telemetría en vivo; afirma que nunca lee ni modifica la memoria del juego. ShipBit indica que no está afiliada al creador de Star Citizen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Las descargas están en la web oficial.**"
        ],
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Windows",
            "Detalles": "Instalador .exe; según el proyecto, cada versión se prueba aquí primero"
          },
          {
            "Elemento": "macOS",
            "Detalles": ".dmg para Apple Silicon, macOS 14 o posterior"
          },
          {
            "Elemento": "Linux",
            "Detalles": "AppImage experimental; requiere glibc 2.39 o posterior"
          },
          {
            "Elemento": "Web",
            "Detalles": "[wingman-ai.com](https://www.wingman-ai.com/)"
          },
          {
            "Elemento": "Precios",
            "Detalles": "[wingman-ai.com/pricing](https://www.wingman-ai.com/pricing)"
          },
          {
            "Elemento": "Código del Core",
            "Detalles": "[GitHub](https://github.com/ShipBit/wingman-ai)"
          }
        ],
        "note": "La [versión 3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4) es del 24 de diciembre de 2026. Los precios son los publicados el 25 de diciembre de 2026 y pueden cambiar."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Wingman AI",
        "content": [
          "**El orden sigue el README; tras la primera instalación, el cliente se actualiza solo.**"
        ],
        "numberedItems": [
          "Descarga el instalador para tu sistema en [wingman-ai.com](https://www.wingman-ai.com).",
          "En macOS permite micrófono y accesibilidad; en Linux instala PortAudio y el plugin ALSA de PipeWire y únete al grupo `input`.",
          "Abre el cliente; en el primer arranque pregunta si juegas a Star Citizen.",
          "Elige el proveedor `Local LLM` y conecta un servidor llama.cpp, Ollama o LM Studio.",
          "Pon el modelo de apoyo en llama.cpp local si debe quedarse en tu PC.",
          "Prueba una orden con pulsar para hablar."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones descritas por las fuentes",
        "content": [
          "**Estas funciones proceden de las páginas del fabricante.**"
        ],
        "items": [
          "**Órdenes inteligentes** que eligen una acción de teclado a partir de una frase libre.",
          "**Voces locales y clonación de voz** con Pocket TTS en la CPU.",
          "**Memoria persistente** en tu dispositivo, que puedes ver y editar.",
          "**Habilidades y servidores MCP**, con superposición HUD y lector de registros de Star Citizen.",
          "**API para desarrolladores** (REST y WebSocket) en tu equipo."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos y límites",
        "content": [
          "**Los requisitos dependen de la plataforma y de los modelos elegidos.**"
        ],
        "items": [
          "Windows: el reconocimiento en GPU necesita una NVIDIA GTX 16xx o RTX 20xx o posterior con controlador 580 o superior; si no, usa la CPU.",
          "Mac: Apple Silicon y macOS 14 o posterior, con permisos de micrófono y accesibilidad.",
          "Linux: PortAudio y el complemento ALSA de PipeWire; los atajos exigen el grupo input.",
          "Un modelo de lenguaje local necesita su propio servidor y memoria suficiente."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Soporte de modelos locales",
        "columns": [
          "Paso",
          "Opción local",
          "Nota"
        ],
        "rows": [
          {
            "Paso": "Voz a texto",
            "Opción local": "Parakeet",
            "Nota": "Por defecto; GPU con NVIDIA CUDA"
          },
          {
            "Paso": "Modelo de lenguaje",
            "Opción local": "llama.cpp, Ollama, LM Studio",
            "Nota": "Lo eliges tú"
          },
          {
            "Paso": "Texto a voz",
            "Opción local": "Pocket TTS",
            "Nota": "Funciona en la CPU"
          },
          {
            "Paso": "Modelo de apoyo",
            "Opción local": "llama.cpp (Qwen 3.5 4B / Gemma 4 E2B)",
            "Nota": "En la nube por defecto"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Ejecutar una macro:** di «Power up my ship!» y el Wingman pulsa las teclas.",
          "**Preguntar:** «Where do I get the best price for Laranite?» lanza una consulta en vivo.",
          "**Usar la memoria:** pregunta qué hiciste en la última sesión.",
          "**Temporizador:** «Set a timer for ten minutes.»"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Darlo por local desde el inicio.** Los modelos de conversación y de apoyo usan la nube hasta que los cambies.",
          "**Faltan paquetes en Linux.** Sin PortAudio o sin el grupo `input`, fallan el audio o las teclas rápidas ([notas de instalación](https://github.com/ShipBit/wingman-ai#installing-wingman-ai)).",
          "**Saltarse los permisos de macOS.** Las teclas rápidas y pulsar para hablar necesitan accesibilidad.",
          "**Esperar activación por voz en Free.** Requiere Pro o Ultra; pulsar para hablar funciona en Free."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según la [política de privacidad](https://www.wingman-ai.com/privacy), ShipBit no almacena el contenido de las conversaciones, pero las peticiones a las funciones en la nube de los planes van a proveedores de IA.** El tratamiento puede hacerse en EE. UU. y otros países, posiblemente China; los proveedores pueden conservar datos un tiempo, a menudo hasta 30 días.",
          "La memoria de tus Wingmen se guarda en tu dispositivo. Los informes de error solo se envían con tu consentimiento y pueden incluir lo dicho; las estadísticas anónimas se pueden desactivar. Con tus propias claves API, las peticiones van directas al proveedor."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del fabricante."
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
            "Aplicación": "[Voxa](/es/power-local-llm/voxa-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Asistente de voz de escritorio con voz en la nube o servicio local propio"
          },
          {
            "Aplicación": "[Open-LLM-VTuber](/es/power-local-llm/open-llm-vtuber-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Compañero de voz autoalojado con avatar Live2D"
          },
          {
            "Aplicación": "[Home Assistant Assist](/es/power-local-llm/home-assistant-assist-review)",
            "Plataformas": "Home Assistant, Android, iOS",
            "Precio / licencia": "Gratis / Apache 2.0",
            "Diferencia principal": "Asistente de voz para domótica más que para juegos"
          }
        ],
        "note": "Revisa los requisitos actuales de cada proyecto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Wingman AI es gratis?",
            "a": "Hay un plan gratuito con un cupo mensual; tus claves API o la IA local no lo consumen. El 25 de diciembre de 2026 Pro y Ultra figuraban a 5,99 € y 9,99 € al mes."
          },
          {
            "q": "¿Solo funciona con Star Citizen?",
            "a": "No. El proyecto dice que acompaña a cualquier juego o programa, aunque sus funciones para Star Citizen llegan más lejos."
          },
          {
            "q": "¿Está permitido en juegos en línea?",
            "a": "Depende del juego. Los términos piden cumplir sus normas sobre automatización y macros; léelas antes."
          },
          {
            "q": "¿Toda la app es de código abierto?",
            "a": "No. El backend Core es GPL-3.0; la interfaz del cliente no lo es."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Wingman AI es un copiloto de voz con desarrollo activo, muy completo para Star Citizen y con una vía documentada hacia voz y modelo de lenguaje locales. Encaja con jugadores dispuestos a configurarlo y a revisar las normas de sus juegos. Busca otra cosa si quieres una app totalmente de código abierto o local desde el primer arranque."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Wingman AI](https://www.wingman-ai.com/) y [precios](https://www.wingman-ai.com/pricing), leídos el 25 de diciembre de 2026.",
          "[Privacidad](https://www.wingman-ai.com/privacy) y [términos](https://www.wingman-ai.com/terms), leídos el 25 de diciembre de 2026.",
          "[Repositorio](https://github.com/ShipBit/wingman-ai), [ajustes por defecto](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) y [versión 3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4), leídos el 25 de diciembre de 2026.",
          "[README](https://github.com/ShipBit/wingman-ai#readme): instalación, proveedores locales y funciones."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Voxa](/es/power-local-llm/voxa-review) — asistente de voz de escritorio.",
          "[Reseña de Open-LLM-VTuber](/es/power-local-llm/open-llm-vtuber-review) — compañero de voz con avatar.",
          "[Reseña de Home Assistant Assist](/es/power-local-llm/home-assistant-assist-review) — voz para el hogar.",
          "[Directorio de software de LLM locales](/es/directory) — todas las herramientas de IA local."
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Wingman AI, análise: copiloto de voz para jogos que pode rodar local",
    "seoTitle": "Análise do Wingman AI: copiloto de voz local",
    "intro": "O Wingman AI, da ShipBit GmbH de Dortmund, é um copiloto de voz para Star Citizen e outros jogos: você fala, um modelo de IA escolhe um comando e o app pressiona teclas ou executa um skill. A versão mais recente é a 3.3.4, de 24 de dezembro de 2026.",
    "metaDescription": "O Wingman AI pressiona teclas a partir da sua fala e pode rodar fala, modelo e voz no seu PC. Instalação, requisitos, regras de jogo.",
    "twitterDescription": "Análise do Wingman AI: fale com o jogo com suas palavras e, se quiser, rode fala, modelo e voz no seu PC.",
    "audience": "Para jogadores que querem comandar por voz e saber o que roda no próprio PC e o que vai para um servidor.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Wingman AI review",
    "targetKeywords": [
      "wingman ai",
      "wingman ai review",
      "wingman ai star citizen",
      "wingman ai llm local",
      "wingman ai preço",
      "shipbit wingman ai",
      "copiloto de voz ia jogos"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Pocket TTS",
      "Qwen",
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Apple Silicon Mac",
      "Linux PC",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**O Wingman AI deixa você comandar o jogo com suas próprias palavras e, segundo o fabricante, reconhecimento de fala, modelo e voz podem rodar no seu computador sem assinatura.** Você mesmo troca o modelo de conversa por um LLM local; as [configurações padrão](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) usam a nuvem da ShipBit.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que experimentar o Wingman AI?",
        "answer": "Você fala naturalmente e a IA escolhe o comando e pressiona as teclas. Segundo o README, Parakeet, um LLM local e Pocket TTS podem cobrir as três etapas no seu PC.",
        "bullets": [
          "Controle por voz de teclado, mouse e joystick, com habilidades e servidores MCP.",
          "Windows, macOS 14 ou mais novo em Apple Silicon e Linux experimental.",
          "Plano grátis; Pro a € 5,99 e Ultra a € 9,99 por mês, conforme o site em 25 de dezembro de 2026.",
          "Versão 3.3.4, de 24 de dezembro de 2026."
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
        "label": "Antes de instalar o Wingman AI",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Wingman AI?",
        "anchor": "what-is-wingman-ai"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o Wingman AI",
        "anchor": "setup"
      },
      {
        "label": "Recursos descritos pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Requisitos e limites",
        "anchor": "requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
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
            "text": "O Wingman AI é um app de desktop que transforma frases faladas em comandos de jogo e respostas por voz."
          },
          {
            "type": "plain-terms",
            "text": "Você diz o que quer com suas palavras, e um personagem que configurou responde e aperta as teclas."
          }
        ],
        "items": [
          "Manutenção: versão 3.3.4 em 24 de dezembro de 2026, sem aviso de projeto parado.",
          "Modelos: Parakeet e Pocket TTS locais por padrão para a voz; o modelo de linguagem usa por padrão a nuvem do Wingman.",
          "Licença: o backend Core é GPL-3.0; a interface do cliente de desktop não é de código aberto.",
          "Conta: necessária para o serviço em nuvem."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Wingman AI na prática. Esta análise se baseia no site oficial, nas páginas legais e no repositório."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Wingman AI",
        "content": "**Decida primeiro o que pode sair do seu PC e em qual jogo vai usar.**",
        "items": [
          "O modelo de conversa é por padrão um serviço em nuvem. Escolha o provedor “Local LLM” (llama.cpp, Ollama ou LM Studio) para mudar; o modelo auxiliar em segundo plano também roda na nuvem por padrão.",
          "Os [termos](https://www.wingman-ai.com/terms) exigem seguir as regras de cada jogo sobre automação e macros; quem decide se o Wingman AI é permitido é o fornecedor do jogo, e a ShipBit diz só responder por banimentos se houver culpa dela.",
          "Só o backend Core é de código aberto. O cliente que você usa não é.",
          "A ativação por voz exige Pro ou Ultra; o apertar para falar está no plano grátis.",
          "Alternativas: [Voxa](/pt/power-local-llm/voxa-review), [Open-LLM-VTuber](/pt/power-local-llm/open-llm-vtuber-review) ou [Home Assistant Assist](/pt/power-local-llm/home-assistant-assist-review), conforme a tarefa."
        ]
      },
      "overview": {
        "id": "what-is-wingman-ai",
        "title": "O que é o Wingman AI?",
        "content": [
          "**O Wingman AI roda ao lado do jogo e escuta por apertar para falar ou ativação por voz.** Cada “Wingman” é um personagem com história, voz, comandos e habilidades, e pode mostrar informações numa sobreposição.",
          "Para Star Citizen o projeto cita um leitor de log e telemetria ao vivo; afirma nunca ler nem alterar a memória do jogo. A ShipBit informa não ter vínculo com o criador de Star Citizen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**Os downloads ficam no site oficial.**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Windows",
            "Detalhes": "Instalador .exe; segundo o projeto, cada versão é testada aqui primeiro"
          },
          {
            "Item": "macOS",
            "Detalhes": ".dmg para Apple Silicon, macOS 14 ou mais novo"
          },
          {
            "Item": "Linux",
            "Detalhes": "AppImage experimental; requer glibc 2.39 ou mais novo"
          },
          {
            "Item": "Site",
            "Detalhes": "[wingman-ai.com](https://www.wingman-ai.com/)"
          },
          {
            "Item": "Preços",
            "Detalhes": "[wingman-ai.com/pricing](https://www.wingman-ai.com/pricing)"
          },
          {
            "Item": "Código do Core",
            "Detalhes": "[GitHub](https://github.com/ShipBit/wingman-ai)"
          }
        ],
        "note": "A [versão 3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4) é de 24 de dezembro de 2026. Os preços são os publicados em 25 de dezembro de 2026 e podem mudar."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Wingman AI",
        "content": [
          "**A ordem segue o README; depois da primeira instalação, o cliente se atualiza sozinho.**"
        ],
        "numberedItems": [
          "Baixe o instalador do seu sistema em [wingman-ai.com](https://www.wingman-ai.com).",
          "No macOS, libere microfone e acessibilidade; no Linux, instale o PortAudio e o plugin ALSA do PipeWire e entre no grupo `input`.",
          "Abra o cliente; na primeira execução ele pergunta se você joga Star Citizen.",
          "Selecione o provedor `Local LLM` e conecte um servidor llama.cpp, Ollama ou LM Studio.",
          "Mude o modelo de apoio para llama.cpp local se ele deve ficar no seu PC.",
          "Teste um comando com push-to-talk."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelas fontes",
        "content": [
          "**Essas funções vêm das páginas do fabricante.**"
        ],
        "items": [
          "**Comandos inteligentes** que escolhem uma ação de teclado a partir de uma frase livre.",
          "**Vozes locais e clonagem de voz** com o Pocket TTS na CPU.",
          "**Memória persistente** no seu dispositivo, que você pode ver e editar.",
          "**Habilidades e servidores MCP**, com sobreposição HUD e leitor de log de Star Citizen.",
          "**API para desenvolvedores** (REST e WebSocket) na sua máquina."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos e limites",
        "content": [
          "**Os requisitos dependem da plataforma e dos modelos escolhidos.**"
        ],
        "items": [
          "Windows: o reconhecimento na GPU exige NVIDIA GTX 16xx ou RTX 20xx ou mais nova com driver 580 ou superior; caso contrário, usa a CPU.",
          "Mac: Apple Silicon e macOS 14 ou mais novo, com permissões de microfone e acessibilidade.",
          "Linux: PortAudio e o plugin ALSA do PipeWire; atalhos exigem o grupo input.",
          "Um modelo de linguagem local precisa de servidor próprio e memória suficiente."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "columns": [
          "Etapa",
          "Opção local",
          "Observação"
        ],
        "rows": [
          {
            "Etapa": "Fala para texto",
            "Opção local": "Parakeet",
            "Observação": "Padrão; GPU com NVIDIA CUDA"
          },
          {
            "Etapa": "Modelo de linguagem",
            "Opção local": "llama.cpp, Ollama, LM Studio",
            "Observação": "Você seleciona"
          },
          {
            "Etapa": "Texto para fala",
            "Opção local": "Pocket TTS",
            "Observação": "Roda na CPU"
          },
          {
            "Etapa": "Modelo de apoio",
            "Opção local": "llama.cpp (Qwen 3.5 4B / Gemma 4 E2B)",
            "Observação": "Na nuvem por padrão"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Rodar uma macro:** diga “Power up my ship!” e o Wingman pressiona as teclas.",
          "**Perguntar:** “Where do I get the best price for Laranite?” dispara uma consulta ao vivo.",
          "**Usar a memória:** pergunte o que você fez na última sessão.",
          "**Temporizador:** “Set a timer for ten minutes.”"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Achar que já é local de fábrica.** Os modelos de conversa e de apoio usam a nuvem até você mudar.",
          "**Faltam pacotes no Linux.** Sem PortAudio ou sem o grupo `input`, áudio ou atalhos falham ([notas de instalação](https://github.com/ShipBit/wingman-ai#installing-wingman-ai)).",
          "**Pular permissões do macOS.** Atalhos e push-to-talk precisam de acessibilidade.",
          "**Esperar ativação por voz no Free.** Ela exige Pro ou Ultra; push-to-talk funciona no Free."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a [política de privacidade](https://www.wingman-ai.com/privacy), a ShipBit não guarda o conteúdo das conversas, mas solicitações aos recursos em nuvem dos planos vão para provedores de IA.** O processamento pode ocorrer nos EUA e em outros países, possivelmente na China; os provedores podem reter dados por um tempo, muitas vezes até 30 dias.",
          "A memória dos Wingmen fica no seu dispositivo. Relatórios de erro só são enviados com consentimento e podem conter o que foi dito; estatísticas anônimas podem ser desligadas. Com chaves de API próprias, as solicitações vão direto ao provedor."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do fabricante."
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
            "Aplicativo": "[Voxa](/pt/power-local-llm/voxa-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Assistente de voz de desktop com voz em nuvem ou serviço local próprio"
          },
          {
            "Aplicativo": "[Open-LLM-VTuber](/pt/power-local-llm/open-llm-vtuber-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Companheiro de voz auto-hospedado com avatar Live2D"
          },
          {
            "Aplicativo": "[Home Assistant Assist](/pt/power-local-llm/home-assistant-assist-review)",
            "Plataformas": "Home Assistant, Android, iOS",
            "Preço / licença": "Grátis / Apache 2.0",
            "Principal diferença": "Assistente de voz para casa inteligente, não para jogos"
          }
        ],
        "note": "Confira os requisitos atuais de cada projeto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Wingman AI é grátis?",
            "a": "Há um plano grátis com cota mensal; chaves próprias ou IA local não a consomem. Em 25 de dezembro de 2026 o site listava Pro a € 5,99 e Ultra a € 9,99 por mês."
          },
          {
            "q": "Só funciona com Star Citizen?",
            "a": "Não. O projeto diz que acompanha qualquer jogo ou programa, mas os recursos para Star Citizen vão mais longe."
          },
          {
            "q": "É permitido em jogos online?",
            "a": "Depende do jogo. Os termos pedem que você cumpra as regras sobre automação e macros; leia antes."
          },
          {
            "q": "O app inteiro é de código aberto?",
            "a": "Não. O backend Core é GPL-3.0; a interface do cliente não."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Wingman AI é um copiloto de voz em desenvolvimento ativo, muito completo para Star Citizen e com um caminho documentado para voz e modelo de linguagem locais. Serve para jogadores dispostos a configurar e a conferir as regras dos jogos. Procure outra opção se quiser um app totalmente aberto ou local desde o primeiro início."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Wingman AI](https://www.wingman-ai.com/) e [preços](https://www.wingman-ai.com/pricing), lidos em 25 de dezembro de 2026.",
          "[Privacidade](https://www.wingman-ai.com/privacy) e [termos](https://www.wingman-ai.com/terms), lidos em 25 de dezembro de 2026.",
          "[Repositório](https://github.com/ShipBit/wingman-ai), [ajustes padrão](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) e [versão 3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4), lidos em 25 de dezembro de 2026.",
          "[README](https://github.com/ShipBit/wingman-ai#readme): instalação, provedores locais e funções."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Voxa](/pt/power-local-llm/voxa-review) — assistente de voz de desktop.",
          "[Análise do Open-LLM-VTuber](/pt/power-local-llm/open-llm-vtuber-review) — companheiro de voz com avatar.",
          "[Análise do Home Assistant Assist](/pt/power-local-llm/home-assistant-assist-review) — voz para a casa.",
          "[Diretório de software de LLM local](/pt/directory) — todas as ferramentas de IA local."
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Wingman AIレビュー：すべてローカルでも動くゲーム用音声コパイロット",
    "seoTitle": "Wingman AIレビュー：ローカルでも動く音声補佐",
    "intro": "ドルトムントのShipBit GmbHが提供するWingman AIは、Star Citizenなどのゲーム向け音声コパイロットです。話しかけるとAIモデルがコマンドを選び、アプリがキーを押すかスキルを実行します。最新版は2026年12月24日の3.3.4です。",
    "metaDescription": "Wingman AIは話し言葉でゲームのキーを押し、音声認識・モデル・声をPC上で動かすこともできます。導入、要件、ゲームの規約、代替を解説。",
    "twitterDescription": "Wingman AIレビュー：自分の言葉でゲームに指示。音声、モデル、声をPC上で動かす構成も可能。",
    "audience": "声でゲームを操作したく、何が自分のPCで動き何がサーバーに送られるかを知りたいプレイヤー向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Wingman AI レビュー",
    "targetKeywords": [
      "wingman ai",
      "wingman ai レビュー",
      "wingman ai star citizen",
      "wingman ai ローカルLLM",
      "wingman ai 料金",
      "shipbit wingman ai",
      "ゲーム AI 音声アシスタント"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Pocket TTS",
      "Qwen",
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Apple Silicon Mac",
      "Linux PC",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Wingman AIは自分の言葉でゲームを操作でき、開発元によるとサブスクリプションなしで音声認識・言語モデル・声をすべて自分のPCで動かせます。** 会話モデルをローカルLLMに切り替えるのは利用者自身で、[初期設定](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml)はShipBitのクラウドを使います。",
    "quickAnswerTop": {
      "ja": {
        "question": "Wingman AIを試す理由は？",
        "answer": "普通の言葉で話すと、AIが該当するコマンドを選んでキーを押します。READMEによると、Parakeet、ローカルLLM、Pocket TTSで3つの処理をすべてPC上で実行できます。",
        "bullets": [
          "キーボード・マウス・ジョイスティックを声で操作し、スキルとMCPサーバーも利用。",
          "Windows、Apple SiliconのmacOS 14以降、実験的なLinux。",
          "無料プランあり。2026年12月25日時点でProは月5.99ユーロ、Ultraは月9.99ユーロ。",
          "2026年12月24日のリリース3.3.4。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡潔な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Wingman AIをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Wingman AIとは",
        "anchor": "what-is-wingman-ai"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Wingman AIの導入手順",
        "anchor": "setup"
      },
      {
        "label": "情報源に記載された機能",
        "anchor": "key-features"
      },
      {
        "label": "動作要件と制限",
        "anchor": "requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくあるつまずき",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替アプリ",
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
            "text": "Wingman AIは、話した言葉をゲームのコマンドと音声の返答に変えるデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "自分の言い方で頼むと、設定したキャラクターが答えてキーを押します。"
          }
        ],
        "items": [
          "保守状況：2026年12月24日のリリース3.3.4があり、停滞の警告は対象外です。",
          "モデル：音声はParakeetとPocket TTSが既定でローカル、言語モデルは既定でWingmanのクラウドです。",
          "ライセンス：CoreバックエンドはGPL-3.0で、デスクトップ版の画面はオープンソースではありません。",
          "アカウント：クラウドサービスの利用に必要です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはWingman AIを実際にテストしていません。このレビューは公式サイト、法的ページ、リポジトリに基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Wingman AIをインストールする前に",
        "content": "**まず何をPCの外に出してよいか、どのゲームで使うかを決めてください。**",
        "items": [
          "会話モデルは初期状態でクラウドです。「Local LLM」（llama.cpp、Ollama、LM Studio）を選ぶと変えられます。裏で動く補助モデルも既定はクラウドです。",
          "[利用規約](https://www.wingman-ai.com/terms)は各ゲームの自動化・マクロの規則を守るよう求めています。使用可否はゲーム運営が決め、ShipBitは自社に過失がない限り利用停止の責任を負わないとしています。",
          "オープンソースなのはCoreバックエンドだけで、実際に操作する画面は違います。",
          "音声起動はProかUltraが必要で、押して話す方式は無料プランにもあります。",
          "代替：用途に応じて[Voxa](/ja/power-local-llm/voxa-review)、[Open-LLM-VTuber](/ja/power-local-llm/open-llm-vtuber-review)、[Home Assistant Assist](/ja/power-local-llm/home-assistant-assist-review)。"
        ]
      },
      "overview": {
        "id": "what-is-wingman-ai",
        "title": "Wingman AIとは",
        "content": [
          "**Wingman AIはゲームの横で動き、押して話すか音声起動で聞き取ります。** 各「Wingman」は背景、声、コマンド、スキルを持つキャラクターで、情報をオーバーレイ表示できます。",
          "Star Citizen向けにはログ読み取りと実況テレメトリーを挙げ、ゲームのメモリーは読みも書き換えもしないとしています。ShipBitは開発元と提携していないと明記しています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**ダウンロードは公式サイトから行います。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "Windows",
            "内容": ".exeインストーラー。各版はまずここで試験されるとされています"
          },
          {
            "項目": "macOS",
            "内容": "Apple Silicon向け.dmg。macOS 14以降"
          },
          {
            "項目": "Linux",
            "内容": "実験的なAppImage。glibc 2.39以降が必要"
          },
          {
            "項目": "公式サイト",
            "内容": "[wingman-ai.com](https://www.wingman-ai.com/)"
          },
          {
            "項目": "料金",
            "内容": "[wingman-ai.com/pricing](https://www.wingman-ai.com/pricing)"
          },
          {
            "項目": "Coreのソース",
            "内容": "[GitHub](https://github.com/ShipBit/wingman-ai)"
          }
        ],
        "note": "[リリース3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4)は2026年12月24日付です。料金は2026年12月25日の掲載値で、変わる可能性があります。"
      },
      "setup": {
        "id": "setup",
        "title": "Wingman AIの導入手順",
        "content": [
          "**順序はREADMEに沿っています。最初の導入後はクライアントが自動更新します。**"
        ],
        "numberedItems": [
          "[wingman-ai.com](https://www.wingman-ai.com)から使用OS用のインストーラーを入手します。",
          "macOSはマイクとアクセシビリティを許可し、LinuxはPortAudioとPipeWireのALSAプラグインを入れて`input`グループに参加します。",
          "クライアントを起動します。初回にStar Citizenを遊ぶかどうかを聞かれます。",
          "`Local LLM`プロバイダーを選び、llama.cpp、Ollama、LM Studioのサーバーを接続します。",
          "サポートモデルもPC内で動かすならローカルのllama.cppにします。",
          "プッシュトゥトークでコマンドを試します。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源に記載された機能",
        "content": [
          "**以下は開発元の掲載内容です。**"
        ],
        "items": [
          "**柔軟なコマンド：**自由な言い方からキー操作を選びます。",
          "**ローカル音声と声の複製：**Pocket TTSがCPUで動きます。",
          "**記憶：**端末内に保存され、閲覧と編集ができます。",
          "**スキルとMCPサーバー：**HUD表示やStar Citizenのログ読み取りなど。",
          "**開発者向けAPI：**自分のPCで動くRESTとWebSocket。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "動作要件と制限",
        "content": [
          "**必要環境はOSと選ぶモデルで変わります。**"
        ],
        "items": [
          "Windows：GPUでの音声認識はNVIDIA GTX 16xx／RTX 20xx以降とドライバー580以降が必要で、それ以外はCPUを使います。",
          "Mac：Apple SiliconとmacOS 14以降。マイクとアクセシビリティの許可が必要です。",
          "Linux：PortAudioとPipeWireのALSAプラグイン。ホットキーにはinputグループが必要です。",
          "ローカル言語モデルには別のサーバーと十分なメモリが必要です。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "columns": [
          "処理",
          "ローカルの選択肢",
          "備考"
        ],
        "rows": [
          {
            "処理": "音声認識",
            "ローカルの選択肢": "Parakeet",
            "備考": "初期設定。NVIDIA CUDAでGPU利用"
          },
          {
            "処理": "言語モデル",
            "ローカルの選択肢": "llama.cpp、Ollama、LM Studio",
            "備考": "自分で選択"
          },
          {
            "処理": "音声合成",
            "ローカルの選択肢": "Pocket TTS",
            "備考": "CPUで動作"
          },
          {
            "処理": "サポートモデル",
            "ローカルの選択肢": "llama.cpp（Qwen 3.5 4B / Gemma 4 E2B）",
            "備考": "初期はクラウド"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**マクロ実行：** 「Power up my ship!」と言うと、Wingmanがキーを押します。",
          "**質問：** 「Where do I get the best price for Laranite?」で最新情報を調べます。",
          "**記憶の活用：** 前回のセッションで何をしたか尋ねます。",
          "**タイマー：** 「Set a timer for ten minutes.」"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**最初からローカルだと思う。** 会話モデルとサポートモデルは、変更するまでクラウドを使います。",
          "**Linuxのパッケージ不足。** PortAudioや`input`グループがないと、音声やホットキーが動きません（[導入の注意](https://github.com/ShipBit/wingman-ai#installing-wingman-ai)）。",
          "**macOSの権限を省く。** ホットキーとプッシュトゥトークにはアクセシビリティの許可が必要です。",
          "**Freeで音声起動を期待する。** 音声起動はProかUltraが必要で、プッシュトゥトークはFreeで使えます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[プライバシーポリシー](https://www.wingman-ai.com/privacy)によるとShipBitは会話内容を保存しませんが、プランのクラウド機能への依頼はAI事業者に送られます。** 処理は米国などで行われ、中国を含む可能性があり、事業者が一定期間（多くは最大30日）保持する場合があります。",
          "記憶は端末内に保存されます。エラー報告は同意した場合のみ送られ、発言内容を含むことがあります。匿名の利用統計は無効にできます。自分のAPIキーを使うと依頼は直接その事業者に送られます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発元の説明です。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替アプリ",
        "columns": [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Voxa](/ja/power-local-llm/voxa-review)",
            "対応環境": "Windows, macOS, Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "クラウド音声か自前のローカル常駐を使う音声アシスタント"
          },
          {
            "アプリ": "[Open-LLM-VTuber](/ja/power-local-llm/open-llm-vtuber-review)",
            "対応環境": "Windows, macOS, Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "Live2Dアバター付きの自己ホスト型会話相手"
          },
          {
            "アプリ": "[Home Assistant Assist](/ja/power-local-llm/home-assistant-assist-review)",
            "対応環境": "Home Assistant, Android, iOS",
            "価格 / ライセンス": "無料 / Apache 2.0",
            "主な違い": "ゲームより家の自動化向けの音声アシスタント"
          }
        ],
        "note": "各プロジェクトの最新の要件を確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Wingman AIは無料ですか。",
            "a": "月ごとの利用枠がある無料プランがあり、自分のAPIキーやローカルAIは枠を消費しません。2026年12月25日時点でProは月5.99ユーロ、Ultraは月9.99ユーロと掲載されていました。"
          },
          {
            "q": "Star Citizen専用ですか。",
            "a": "いいえ。どのゲームやソフトとも併用できるとされていますが、Star Citizen向け機能が最も充実しています。"
          },
          {
            "q": "オンラインゲームで使えますか。",
            "a": "ゲームによります。規約は自動化やマクロの規則を守るよう求めているので、先に確認してください。"
          },
          {
            "q": "アプリ全体がオープンソースですか。",
            "a": "いいえ。CoreはGPL-3.0ですが、画面部分は違います。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Wingman AIは活発に開発され、Star Citizen向け機能が非常に豊富で、音声と言語モデルをローカルにする手順も示されている音声コパイロットです。設定を厭わず、ゲーム規約を確認できるプレイヤーに向きます。全体がオープンソースのものや、最初からローカルで動くものが必要なら別を探してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Wingman AI公式サイト](https://www.wingman-ai.com/)と[料金](https://www.wingman-ai.com/pricing)（2026年12月25日確認）。",
          "[プライバシー](https://www.wingman-ai.com/privacy)と[利用規約](https://www.wingman-ai.com/terms)（2026年12月25日確認）。",
          "[リポジトリ](https://github.com/ShipBit/wingman-ai)、[初期設定](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml)、[リリース3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4)（2026年12月25日確認）。",
          "[README](https://github.com/ShipBit/wingman-ai#readme) — 導入、ローカルプロバイダー、機能。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Voxaレビュー](/ja/power-local-llm/voxa-review) — デスクトップ音声アシスタント。",
          "[Open-LLM-VTuberレビュー](/ja/power-local-llm/open-llm-vtuber-review) — アバター付き会話相手。",
          "[Home Assistant Assistレビュー](/ja/power-local-llm/home-assistant-assist-review) — 家庭向け音声操作。",
          "[ローカルLLMソフト一覧](/ja/directory) — ローカルAIツールの総覧。"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Wingman AI 评测：可全程本地运行的游戏语音副驾",
    "seoTitle": "Wingman AI 评测：可本地运行的语音副驾",
    "intro": "Wingman AI 由多特蒙德的 ShipBit GmbH 开发，是面向 Star Citizen 等游戏的语音副驾：你说话，AI 模型选择指令，应用按下按键或运行技能。最新版本为 2026年12月24日的 3.3.4。",
    "metaDescription": "Wingman AI 根据口语指令按下游戏按键，语音、模型和发声也可在本机运行。附安装步骤、配置要求、游戏规则与替代方案。",
    "twitterDescription": "Wingman AI 评测：用自己的话指挥游戏，语音、模型和发声可在本机运行。",
    "audience": "适合想用语音操作游戏、并需要清楚哪些内容在本机运行、哪些发往服务器的玩家。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Wingman AI 评测",
    "targetKeywords": [
      "wingman ai",
      "wingman ai 评测",
      "wingman ai star citizen",
      "wingman ai 本地 llm",
      "wingman ai 价格",
      "shipbit wingman ai",
      "游戏 AI 语音助手"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Pocket TTS",
      "Qwen",
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Apple Silicon Mac",
      "Linux PC",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Wingman AI 让你用自己的话指挥游戏；据开发方介绍，语音识别、语言模型和语音合成都可以在你的电脑上运行，无需订阅。** 会话模型需要你自己切换到本地 LLM；[默认设置](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml)使用 ShipBit 的云端。",
    "quickAnswerTop": {
      "zh": {
        "question": "为什么值得试试 Wingman AI？",
        "answer": "你用日常语言说话，AI 选出对应指令并按键。据 README，Parakeet、本地 LLM 和 Pocket TTS 可在你的电脑上完成全部三步。",
        "bullets": [
          "语音控制键盘、鼠标和摇杆指令，支持技能和 MCP 服务器。",
          "支持 Windows、Apple Silicon 上的 macOS 14 及以上，Linux 为实验性。",
          "有免费方案；2026年12月25日官网标价 Pro 每月 5.99 欧元、Ultra 每月 9.99 欧元。",
          "3.3.4 版本发布于 2026年12月24日。"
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
        "label": "安装 Wingman AI 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Wingman AI 是什么？",
        "anchor": "what-is-wingman-ai"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何安装 Wingman AI",
        "anchor": "setup"
      },
      {
        "label": "资料中记载的功能",
        "anchor": "key-features"
      },
      {
        "label": "运行要求与限制",
        "anchor": "requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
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
        "label": "数据流向与隐私",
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
            "text": "Wingman AI 是一款桌面应用，把说出的话变成游戏指令和语音回答。"
          },
          {
            "type": "plain-terms",
            "text": "用自己的话提出要求，你设定的角色会回答并按下按键。"
          }
        ],
        "items": [
          "维护状态：2026年12月24日发布 3.3.4，不适用停更警告。",
          "模型：语音默认用本地 Parakeet 和 Pocket TTS；语言模型默认走 Wingman 云服务。",
          "许可：Core 后端为 GPL-3.0，桌面客户端界面并非开源。",
          "账号：使用云服务需要账号。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未实际测试过 Wingman AI。本文基于官网、法律页面和代码仓库。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Wingman AI 之前",
        "content": "**先想清楚哪些内容可以离开本机，以及用在哪款游戏上。**",
        "items": [
          "对话模型默认是云服务。选择“Local LLM”提供方（llama.cpp、Ollama 或 LM Studio）即可更改；后台辅助模型默认也在云端运行。",
          "[服务条款](https://www.wingman-ai.com/terms)要求遵守各游戏关于自动化和宏的规则；是否允许由游戏运营方决定；ShipBit 称除非自身有过错，否则不对封号负责。",
          "开源的只有 Core 后端，你实际操作的客户端并不开源。",
          "语音唤起需要 Pro 或 Ultra；免费方案提供按键说话。",
          "替代品：按用途选择 [Voxa](/zh/power-local-llm/voxa-review)、[Open-LLM-VTuber](/zh/power-local-llm/open-llm-vtuber-review) 或 [Home Assistant Assist](/zh/power-local-llm/home-assistant-assist-review)。"
        ]
      },
      "overview": {
        "id": "what-is-wingman-ai",
        "title": "Wingman AI 是什么？",
        "content": [
          "**Wingman AI 在游戏旁运行，通过按键说话或语音唤起聆听。** 每个“Wingman”都是带背景、声音、指令和技能的角色，并可在叠加层显示信息。",
          "针对 Star Citizen，项目列出日志读取和实时遥测，并称从不读取或修改游戏内存。ShipBit 声明与该游戏开发商没有关联。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**下载入口在官方网站。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "Windows",
            "说明": ".exe 安装程序；项目称每个版本先在此测试"
          },
          {
            "项目": "macOS",
            "说明": "适用于 Apple Silicon 的 .dmg，macOS 14 及以上"
          },
          {
            "项目": "Linux",
            "说明": "实验性 AppImage，需要 glibc 2.39 及以上"
          },
          {
            "项目": "官网",
            "说明": "[wingman-ai.com](https://www.wingman-ai.com/)"
          },
          {
            "项目": "价格",
            "说明": "[wingman-ai.com/pricing](https://www.wingman-ai.com/pricing)"
          },
          {
            "项目": "Core 源码",
            "说明": "[GitHub](https://github.com/ShipBit/wingman-ai)"
          }
        ],
        "note": "[3.3.4 版本](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4)日期为 2026年12月24日。价格为 2026年12月25日官网所列，可能变化。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 Wingman AI",
        "content": [
          "**顺序依据 README；首次安装后客户端会自动更新。**"
        ],
        "numberedItems": [
          "从 [wingman-ai.com](https://www.wingman-ai.com) 下载适用于你系统的安装包。",
          "macOS 上授予麦克风和辅助功能权限；Linux 上安装 PortAudio 和 PipeWire ALSA 插件并加入 `input` 组。",
          "启动客户端；首次启动会询问你是否玩 Star Citizen。",
          "选择 `Local LLM` 提供方，连接 llama.cpp、Ollama 或 LM Studio 服务。",
          "若支持模型也要留在本机，将其设为本地 llama.cpp。",
          "用按键说话测试一条指令。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "资料中记载的功能",
        "content": [
          "**以下功能来自开发方页面。**"
        ],
        "items": [
          "**智能指令：**从自由表达中选出按键动作。",
          "**本地语音与声音克隆：**Pocket TTS 在 CPU 上运行。",
          "**持久记忆：**保存在本机，可查看和修改。",
          "**技能与 MCP 服务器：**包括 HUD 叠加层和 Star Citizen 日志读取。",
          "**开发者 API：**在本机提供 REST 和 WebSocket。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "运行要求与限制",
        "content": [
          "**配置要求因平台和所选模型而异。**"
        ],
        "items": [
          "Windows：GPU 语音识别需要 NVIDIA GTX 16xx 或 RTX 20xx 及以上、驱动 580 及以上，否则使用 CPU。",
          "Mac：Apple Silicon、macOS 14 及以上，并授予麦克风和辅助功能权限。",
          "Linux：需要 PortAudio 和 PipeWire ALSA 插件；热键需要加入 input 组。",
          "本地语言模型需要独立服务器和足够内存。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "columns": [
          "环节",
          "本地方案",
          "备注"
        ],
        "rows": [
          {
            "环节": "语音识别",
            "本地方案": "Parakeet",
            "备注": "默认；NVIDIA CUDA 下用 GPU"
          },
          {
            "环节": "语言模型",
            "本地方案": "llama.cpp、Ollama、LM Studio",
            "备注": "需自行选择"
          },
          {
            "环节": "语音合成",
            "本地方案": "Pocket TTS",
            "备注": "在 CPU 上运行"
          },
          {
            "环节": "支持模型",
            "本地方案": "llama.cpp（Qwen 3.5 4B / Gemma 4 E2B）",
            "备注": "默认走云端"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**执行宏：** 说“Power up my ship!”，Wingman 会按下按键。",
          "**提问：** “Where do I get the best price for Laranite?” 会实时查询。",
          "**调用记忆：** 询问上次游戏做了什么。",
          "**定时：** “Set a timer for ten minutes.”"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**以为开箱即本地。** 在你修改之前，会话模型和支持模型使用云端。",
          "**缺少 Linux 依赖。** 没有 PortAudio 或未加入 `input` 组，音频或热键会失效（[安装说明](https://github.com/ShipBit/wingman-ai#installing-wingman-ai)）。",
          "**跳过 macOS 权限。** 热键和按键说话需要辅助功能权限。",
          "**在 Free 方案中期待语音激活。** 它需要 Pro 或 Ultra；Free 支持按键说话。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**根据[隐私政策](https://www.wingman-ai.com/privacy)，ShipBit 不保存对话内容，但使用方案云端功能的请求会发给 AI 服务商。** 处理地点可能在美国等国家，也可能包括中国；服务商可能保留数据一段时间，常见最长 30 天。",
          "记忆保存在你的设备上。错误报告仅在同意后发送，可能包含说话内容；匿名使用统计可以关闭。使用自己的 API 密钥时，请求直接发往对应服务商。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发方说明。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Voxa](/zh/power-local-llm/voxa-review)",
            "平台": "Windows, macOS, Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "可用云语音或自建本地服务的桌面语音助手"
          },
          {
            "应用": "[Open-LLM-VTuber](/zh/power-local-llm/open-llm-vtuber-review)",
            "平台": "Windows, macOS, Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "带 Live2D 形象的自托管语音伙伴"
          },
          {
            "应用": "[Home Assistant Assist](/zh/power-local-llm/home-assistant-assist-review)",
            "平台": "Home Assistant, Android, iOS",
            "价格 / 许可": "免费 / Apache 2.0",
            "主要区别": "面向智能家居而非游戏的语音助手"
          }
        ],
        "note": "请查看各项目当前的要求。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Wingman AI 免费吗？",
            "a": "有按月计额度的免费方案；使用自己的 API 密钥或本地 AI 不占额度。2026年12月25日 Pro 和 Ultra 标价为每月 5.99 欧元和 9.99 欧元。"
          },
          {
            "q": "只能用于 Star Citizen 吗？",
            "a": "不是。项目称可配合任何游戏或程序使用，但针对 Star Citizen 的功能最深入。"
          },
          {
            "q": "网络游戏里允许使用吗？",
            "a": "取决于游戏。条款要求遵守其关于自动化和宏的规则，请先阅读。"
          },
          {
            "q": "整个应用都开源吗？",
            "a": "不是。Core 后端为 GPL-3.0，客户端界面未开源。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Wingman AI 是一款持续开发的语音副驾，Star Citizen 功能丰富，并提供把语音和语言模型改为本地的文档化途径。适合愿意动手配置并核对游戏规则的玩家。如果你想要完全开源或首次启动即本地运行的应用，请另找方案。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Wingman AI 官网](https://www.wingman-ai.com/)与[价格页](https://www.wingman-ai.com/pricing)，2026年12月25日查阅。",
          "[隐私政策](https://www.wingman-ai.com/privacy)与[服务条款](https://www.wingman-ai.com/terms)，2026年12月25日查阅。",
          "[代码仓库](https://github.com/ShipBit/wingman-ai)、[默认设置](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml)和 [3.3.4 版本](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4)，2026年12月25日查阅。",
          "[README](https://github.com/ShipBit/wingman-ai#readme) — 安装、本地提供方与功能。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Voxa 评测](/zh/power-local-llm/voxa-review) — 桌面语音助手。",
          "[Open-LLM-VTuber 评测](/zh/power-local-llm/open-llm-vtuber-review) — 带形象的语音伙伴。",
          "[Home Assistant Assist 评测](/zh/power-local-llm/home-assistant-assist-review) — 家居语音控制。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具总览。"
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
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة Wingman AI: مساعد صوتي للألعاب يمكنه العمل محلياً بالكامل",
    "seoTitle": "مراجعة Wingman AI: مساعد صوتي يعمل محلياً",
    "intro": "‏Wingman AI من شركة ShipBit GmbH في دورتموند مساعد صوتي للعبة Star Citizen وغيرها: تتحدث فيختار نموذج ذكاء اصطناعي أمراً ويضغط التطبيق المفاتيح أو يشغّل مهارة. أحدث إصدار هو 3.3.4 بتاريخ 24 ديسمبر 2026.",
    "metaDescription": "يضغط Wingman AI مفاتيح اللعبة من كلامك ويمكنه تشغيل الكلام والنموذج والصوت على حاسوبك. الإعداد والمتطلبات وقواعد الألعاب والبدائل.",
    "twitterDescription": "مراجعة Wingman AI: خاطب لعبتك بكلماتك، مع إمكانية تشغيل الكلام والنموذج والصوت على حاسوبك.",
    "audience": "للاعبين الذين يريدون التحكم بالصوت ومعرفة ما يعمل على حاسوبهم وما يُرسل إلى خادم.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Wingman AI",
    "targetKeywords": [
      "wingman ai",
      "مراجعة wingman ai",
      "wingman ai star citizen",
      "wingman ai نموذج محلي",
      "سعر wingman ai",
      "shipbit wingman ai",
      "مساعد صوتي للألعاب"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Pocket TTS",
      "Qwen",
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Apple Silicon Mac",
      "Linux PC",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**يتيح Wingman AI التحكم في لعبتك بكلماتك، ووفق الشركة يمكن تشغيل التعرف على الكلام ونموذج اللغة والصوت كلها على حاسوبك دون اشتراك.** وتغيير نموذج المحادثة إلى نموذج محلي يتم بيدك؛ إذ تستخدم [الإعدادات الافتراضية](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) سحابة ShipBit.",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا تجرّب Wingman AI؟",
        "answer": "تتحدث بلغة عادية فيختار الذكاء الاصطناعي الأمر المناسب ويضغط المفاتيح. ووفق ملف README يمكن لـ Parakeet ونموذج محلي وPocket TTS تنفيذ الخطوات الثلاث على حاسوبك.",
        "bullets": [
          "تحكم صوتي في أوامر لوحة المفاتيح والفأرة وعصا التحكم مع مهارات وخوادم MCP.",
          "‏Windows وmacOS 14 أو أحدث على Apple Silicon، وLinux تجريبي.",
          "خطة مجانية؛ وPro بسعر 5.99 يورو وUltra بسعر 9.99 يورو شهرياً وفق الموقع في 25 ديسمبر 2026.",
          "الإصدار 3.3.4 بتاريخ 24 ديسمبر 2026."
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
        "label": "قبل تثبيت Wingman AI",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Wingman AI؟",
        "anchor": "what-is-wingman-ai"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "طريقة إعداد Wingman AI",
        "anchor": "setup"
      },
      {
        "label": "الميزات كما تصفها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "المتطلبات والقيود",
        "anchor": "requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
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
        "label": "تدفق البيانات والخصوصية",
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
            "text": "‏Wingman AI تطبيق مكتبي يحوّل الجمل المنطوقة إلى أوامر في اللعبة وردود صوتية."
          },
          {
            "type": "plain-terms",
            "text": "تقول ما تريد بكلماتك فترد شخصية أعددتها وتضغط المفاتيح."
          }
        ],
        "items": [
          "الصيانة: الإصدار 3.3.4 في 24 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.",
          "النماذج: Parakeet وPocket TTS محليان افتراضياً للصوت، ونموذج اللغة يستخدم افتراضياً سحابة Wingman.",
          "الرخصة: واجهة Core الخلفية برخصة GPL-3.0، وواجهة تطبيق سطح المكتب ليست مفتوحة المصدر.",
          "الحساب: لازم للخدمة السحابية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum تطبيق Wingman AI عملياً. تستند هذه المراجعة إلى الموقع الرسمي والصفحات القانونية والمستودع."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Wingman AI",
        "content": "**حدد أولاً ما يُسمح بخروجه من حاسوبك وفي أي لعبة ستستخدمه.**",
        "items": [
          "نموذج المحادثة خدمة سحابية افتراضياً. اختر مزود «Local LLM» (‏llama.cpp أو Ollama أو LM Studio) لتغييره؛ والنموذج المساعد في الخلفية سحابي افتراضياً أيضاً.",
          "تطلب [الشروط](https://www.wingman-ai.com/terms) الالتزام بقواعد كل لعبة بشأن الأتمتة والماكرو؛ ومزود اللعبة هو من يقرر السماح؛ وتقول ShipBit إنها لا تتحمل مسؤولية الحظر إلا إذا كانت مخطئة.",
          "المفتوح المصدر هو Core الخلفي فقط، أما التطبيق الذي تستخدمه فليس كذلك.",
          "التفعيل الصوتي يتطلب Pro أو Ultra، والضغط للتحدث متاح في الخطة المجانية.",
          "البدائل بحسب الحاجة: [Voxa](/ar/power-local-llm/voxa-review) أو [Open-LLM-VTuber](/ar/power-local-llm/open-llm-vtuber-review) أو [Home Assistant Assist](/ar/power-local-llm/home-assistant-assist-review)."
        ]
      },
      "overview": {
        "id": "what-is-wingman-ai",
        "title": "ما هو Wingman AI؟",
        "content": [
          "**يعمل Wingman AI بجانب اللعبة ويستمع بالضغط للتحدث أو بالتفعيل الصوتي.** كل «Wingman» شخصية لها خلفية وصوت وأوامر ومهارات، ويمكنها عرض معلومات في طبقة فوق اللعبة.",
          "لـ Star Citizen يذكر المشروع قارئ سجل اللعبة وبيانات حية، ويقول إنه لا يقرأ ذاكرة اللعبة ولا يغيّرها. وتقول ShipBit إنها غير مرتبطة بمطوّر اللعبة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**تتوفر التنزيلات على الموقع الرسمي.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "Windows",
            "التفاصيل": "مثبّت ‎.exe؛ يقول المشروع إن كل إصدار يُختبر هنا أولاً"
          },
          {
            "البند": "macOS",
            "التفاصيل": "ملف ‎.dmg لأجهزة Apple Silicon، macOS 14 أو أحدث"
          },
          {
            "البند": "Linux",
            "التفاصيل": "AppImage تجريبي؛ يتطلب glibc 2.39 أو أحدث"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[wingman-ai.com](https://www.wingman-ai.com/)"
          },
          {
            "البند": "الأسعار",
            "التفاصيل": "[wingman-ai.com/pricing](https://www.wingman-ai.com/pricing)"
          },
          {
            "البند": "مصدر Core",
            "التفاصيل": "[GitHub](https://github.com/ShipBit/wingman-ai)"
          }
        ],
        "note": "[الإصدار 3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4) بتاريخ 24 ديسمبر 2026. الأسعار كما نُشرت في 25 ديسمبر 2026 وقد تتغير."
      },
      "setup": {
        "id": "setup",
        "title": "طريقة إعداد Wingman AI",
        "content": [
          "**الترتيب وفق ملف README؛ وبعد أول تثبيت يحدّث العميل نفسه.**"
        ],
        "numberedItems": [
          "نزّل المثبّت المناسب لنظامك من [wingman-ai.com](https://www.wingman-ai.com).",
          "على macOS اسمح بالميكروفون وإمكانية الوصول؛ وعلى Linux ثبّت PortAudio وإضافة ALSA لـ PipeWire وانضم إلى المجموعة `input`.",
          "شغّل العميل؛ ويسألك في أول تشغيل إن كنت تلعب Star Citizen.",
          "اختر المزوّد `Local LLM` وصِل خادم llama.cpp أو Ollama أو LM Studio.",
          "اضبط نموذج الدعم على llama.cpp محلي إن أردت بقاءه على حاسوبك.",
          "جرّب أمراً بزر اضغط لتتحدث."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات كما تصفها المصادر",
        "content": [
          "**هذه الميزات من صفحات الشركة.**"
        ],
        "items": [
          "**أوامر ذكية** تختار فعلاً بالمفاتيح من جملة حرة.",
          "**أصوات محلية واستنساخ الصوت** عبر Pocket TTS على المعالج.",
          "**ذاكرة دائمة** على جهازك يمكنك عرضها وتعديلها.",
          "**مهارات وخوادم MCP** منها طبقة HUD وقارئ سجل Star Citizen.",
          "**واجهة للمطورين** (‏REST وWebSocket) على جهازك."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات والقيود",
        "content": [
          "**تختلف المتطلبات بحسب المنصة والنماذج المختارة.**"
        ],
        "items": [
          "‏Windows: التعرف على الكلام بالمعالج الرسومي يتطلب NVIDIA GTX 16xx أو RTX 20xx أو أحدث بتعريف 580 فأعلى، وإلا استُخدم المعالج.",
          "‏Mac: ‏Apple Silicon وmacOS 14 أو أحدث مع إذني الميكروفون وإمكانية الوصول.",
          "‏Linux: ‏PortAudio وإضافة ALSA في PipeWire، والاختصارات تتطلب مجموعة input.",
          "يحتاج نموذج اللغة المحلي إلى خادم خاص وذاكرة كافية."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "columns": [
          "الخطوة",
          "الخيار المحلي",
          "ملاحظة"
        ],
        "rows": [
          {
            "الخطوة": "تحويل الكلام إلى نص",
            "الخيار المحلي": "Parakeet",
            "ملاحظة": "افتراضي؛ معالج رسومي مع NVIDIA CUDA"
          },
          {
            "الخطوة": "نموذج اللغة",
            "الخيار المحلي": "llama.cpp وOllama وLM Studio",
            "ملاحظة": "تختاره بنفسك"
          },
          {
            "الخطوة": "تحويل النص إلى كلام",
            "الخيار المحلي": "Pocket TTS",
            "ملاحظة": "يعمل على المعالج"
          },
          {
            "الخطوة": "نموذج الدعم",
            "الخيار المحلي": "llama.cpp (Qwen 3.5 4B / Gemma 4 E2B)",
            "ملاحظة": "سحابي افتراضياً"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**تشغيل ماكرو:** قل «Power up my ship!» فيضغط الـ Wingman المفاتيح.",
          "**طرح سؤال:** «Where do I get the best price for Laranite?» يطلق بحثاً مباشراً.",
          "**الاستفادة من الذاكرة:** اسأل عما فعلته في الجلسة الماضية.",
          "**مؤقت:** «Set a timer for ten minutes.»"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**افتراض أنه محلي من البداية.** نموذجا المحادثة والدعم يستخدمان السحابة حتى تغيّرهما.",
          "**نقص حزم Linux.** دون PortAudio أو المجموعة `input` يتعطل الصوت أو الاختصارات ([ملاحظات التثبيت](https://github.com/ShipBit/wingman-ai#installing-wingman-ai)).",
          "**تخطي أذونات macOS.** تحتاج الاختصارات وزر التحدث إلى إذن إمكانية الوصول.",
          "**توقع التفعيل الصوتي في الخطة المجانية.** يتطلب Pro أو Ultra؛ أما زر التحدث فمتاح مجاناً."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب [سياسة الخصوصية](https://www.wingman-ai.com/privacy) لا تخزّن ShipBit محتوى المحادثات، لكن طلبات الميزات السحابية في الخطط تُرسل إلى مزودي ذكاء اصطناعي.** وقد تتم المعالجة في الولايات المتحدة ودول أخرى، وربما الصين؛ وقد يحتفظ المزودون بالبيانات مدة محدودة، غالباً حتى 30 يوماً.",
          "تُحفظ ذاكرة الشخصيات على جهازك. ولا تُرسل تقارير الأخطاء إلا بموافقتك وقد تتضمن ما قيل، ويمكن إيقاف الإحصاءات المجهولة. ومع مفاتيح API الخاصة بك تذهب الطلبات مباشرة إلى المزود."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات الشركة."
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
            "التطبيق": "[Voxa](/ar/power-local-llm/voxa-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "مساعد صوتي مكتبي بصوت سحابي أو خدمة محلية خاصة"
          },
          {
            "التطبيق": "[Open-LLM-VTuber](/ar/power-local-llm/open-llm-vtuber-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "رفيق صوتي مستضاف ذاتياً مع شخصية Live2D"
          },
          {
            "التطبيق": "[Home Assistant Assist](/ar/power-local-llm/home-assistant-assist-review)",
            "المنصات": "Home Assistant, Android, iOS",
            "السعر / الترخيص": "مجاني / Apache 2.0",
            "الفرق الأساسي": "مساعد صوتي للمنزل الذكي لا للألعاب"
          }
        ],
        "note": "تحقق من متطلبات كل مشروع الحالية."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Wingman AI مجاني؟",
            "a": "توجد خطة مجانية بحصة شهرية، ولا تُحتسب عليها مفاتيحك الخاصة أو الذكاء الاصطناعي المحلي. وفي 25 ديسمبر 2026 كان سعر Pro وUltra ‏5.99 و9.99 يورو شهرياً."
          },
          {
            "q": "هل يعمل مع Star Citizen فقط؟",
            "a": "لا. يقول المشروع إنه يعمل مع أي لعبة أو برنامج، لكن ميزاته الخاصة بـ Star Citizen أعمق."
          },
          {
            "q": "هل هو مسموح في الألعاب عبر الإنترنت؟",
            "a": "يعتمد على اللعبة. تطلب الشروط الالتزام بقواعدها بشأن الأتمتة والماكرو، فاقرأها أولاً."
          },
          {
            "q": "هل التطبيق كله مفتوح المصدر؟",
            "a": "لا. Core الخلفي برخصة GPL-3.0، وواجهة التطبيق ليست كذلك."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "‏Wingman AI مساعد صوتي يُطوَّر بنشاط، غني بميزات Star Citizen، ويوثّق طريقاً إلى الصوت ونموذج اللغة المحليين. يناسب اللاعب المستعد لإعداده ومراجعة قواعد ألعابه. ابحث عن غيره إن أردت تطبيقاً مفتوح المصدر بالكامل أو محلياً منذ أول تشغيل."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Wingman AI](https://www.wingman-ai.com/) و[الأسعار](https://www.wingman-ai.com/pricing)، قُرئت في 25 ديسمبر 2026.",
          "[الخصوصية](https://www.wingman-ai.com/privacy) و[الشروط](https://www.wingman-ai.com/terms)، قُرئت في 25 ديسمبر 2026.",
          "[المستودع](https://github.com/ShipBit/wingman-ai) و[الإعدادات الافتراضية](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) و[الإصدار 3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4)، قُرئت في 25 ديسمبر 2026.",
          "[README](https://github.com/ShipBit/wingman-ai#readme): التثبيت والمزوّدون المحليون والميزات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Voxa](/ar/power-local-llm/voxa-review) — مساعد صوتي مكتبي.",
          "[مراجعة Open-LLM-VTuber](/ar/power-local-llm/open-llm-vtuber-review) — رفيق صوتي بشخصية.",
          "[مراجعة Home Assistant Assist](/ar/power-local-llm/home-assistant-assist-review) — صوت للمنزل.",
          "[دليل برامج النماذج المحلية](/ar/directory) — جميع أدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Voice, Speech & Multimodal",
    "title": "Wingman AI 리뷰: 전부 로컬로도 돌릴 수 있는 게임 음성 코파일럿",
    "seoTitle": "Wingman AI 리뷰: 로컬 실행도 되는 음성 코파일럿",
    "intro": "도르트문트의 ShipBit GmbH가 만든 Wingman AI는 Star Citizen 등 게임용 음성 코파일럿입니다. 말하면 AI 모델이 명령을 고르고 앱이 키를 누르거나 스킬을 실행합니다. 최신 버전은 2026년 12월 24일의 3.3.4입니다.",
    "metaDescription": "Wingman AI는 말로 게임 키를 누르며 음성, 모델, 목소리를 PC에서 실행할 수도 있습니다. 설치, 요구사항, 게임 규칙, 대안을 정리했습니다.",
    "twitterDescription": "Wingman AI 리뷰: 내 말로 게임에 지시하고, 원하면 음성·모델·목소리를 PC에서 실행.",
    "audience": "음성으로 게임을 조작하려 하고, 무엇이 내 PC에서 돌고 무엇이 서버로 가는지 알아야 하는 게이머를 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Wingman AI 리뷰",
    "targetKeywords": [
      "wingman ai",
      "wingman ai 리뷰",
      "wingman ai star citizen",
      "wingman ai 로컬 llm",
      "wingman ai 가격",
      "shipbit wingman ai",
      "게임 AI 음성 비서"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Pocket TTS",
      "Qwen",
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Apple Silicon Mac",
      "Linux PC",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Wingman AI는 내 말로 게임을 조작하게 해 주며, 개발사에 따르면 구독 없이 음성 인식, 언어 모델, 음성 합성을 모두 내 컴퓨터에서 실행할 수 있습니다.** 대화 모델은 직접 로컬 LLM으로 바꿔야 하며, [기본 설정](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml)은 ShipBit 클라우드를 사용합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Wingman AI를 써볼 이유는?",
        "answer": "평소 말투로 말하면 AI가 맞는 명령을 골라 키를 누릅니다. README에 따르면 Parakeet, 로컬 LLM, Pocket TTS로 세 단계를 모두 PC에서 실행할 수 있습니다.",
        "bullets": [
          "키보드·마우스·조이스틱 명령을 음성으로 조작하며 스킬과 MCP 서버를 지원.",
          "Windows, Apple Silicon의 macOS 14 이상, 실험 단계 Linux.",
          "무료 요금제 있음. 2026년 12월 25일 기준 Pro 월 5.99유로, Ultra 월 9.99유로.",
          "2026년 12월 24일 릴리스 3.3.4."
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
        "label": "Wingman AI 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Wingman AI란?",
        "anchor": "what-is-wingman-ai"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "Wingman AI 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "자료에 기재된 기능",
        "anchor": "key-features"
      },
      {
        "label": "요구 사항과 제한",
        "anchor": "requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 앱과 대안",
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
            "text": "Wingman AI는 말한 문장을 게임 명령과 음성 답변으로 바꾸는 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "원하는 것을 평소 말로 하면 설정한 캐릭터가 답하고 키를 눌러 줍니다."
          }
        ],
        "items": [
          "관리 상태: 2026년 12월 24일 릴리스 3.3.4가 있어 방치 경고 대상이 아닙니다.",
          "모델: 음성은 기본이 로컬 Parakeet과 Pocket TTS이고, 언어 모델은 기본이 Wingman 클라우드입니다.",
          "라이선스: Core 백엔드는 GPL-3.0이며 데스크톱 클라이언트 화면은 오픈 소스가 아닙니다.",
          "계정: 클라우드 서비스에 필요합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Wingman AI를 직접 테스트하지 않았습니다. 이 리뷰는 공식 웹사이트, 법적 고지, 저장소를 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Wingman AI 설치 전에",
        "content": "**무엇이 PC 밖으로 나가도 되는지, 어떤 게임에 쓸지 먼저 정하세요.**",
        "items": [
          "대화 모델은 기본이 클라우드 서비스입니다. “Local LLM” 제공자(llama.cpp, Ollama, LM Studio)를 선택하면 바뀝니다. 배경 보조 모델도 기본은 클라우드입니다.",
          "[이용 약관](https://www.wingman-ai.com/terms)은 각 게임의 자동화·매크로 규정을 지키라고 요구합니다. 허용 여부는 게임사가 정하며, ShipBit은 자사 과실이 없는 한 이용 정지에 책임지지 않는다고 밝힙니다.",
          "오픈 소스는 Core 백엔드뿐이며 실제로 쓰는 클라이언트는 아닙니다.",
          "음성 감지 활성화는 Pro나 Ultra가 필요하고, 눌러서 말하기는 무료 요금제에 있습니다.",
          "대안: 용도에 따라 [Voxa](/ko/power-local-llm/voxa-review), [Open-LLM-VTuber](/ko/power-local-llm/open-llm-vtuber-review), [Home Assistant Assist](/ko/power-local-llm/home-assistant-assist-review)."
        ]
      },
      "overview": {
        "id": "what-is-wingman-ai",
        "title": "Wingman AI란?",
        "content": [
          "**Wingman AI는 게임 옆에서 실행되며 눌러서 말하기나 음성 감지로 듣습니다.** 각 “Wingman”은 배경 이야기, 목소리, 명령, 스킬을 가진 캐릭터이며 오버레이에 정보를 표시할 수 있습니다.",
          "Star Citizen용으로 게임 로그 읽기와 실시간 텔레메트리를 소개하며, 게임 메모리는 읽거나 바꾸지 않는다고 말합니다. ShipBit은 게임 개발사와 제휴 관계가 아니라고 밝힙니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**다운로드는 공식 웹사이트에서 제공합니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "Windows",
            "내용": ".exe 설치 파일. 모든 버전을 먼저 여기서 시험한다고 함"
          },
          {
            "항목": "macOS",
            "내용": "Apple Silicon용 .dmg, macOS 14 이상"
          },
          {
            "항목": "Linux",
            "내용": "실험적 AppImage, glibc 2.39 이상 필요"
          },
          {
            "항목": "웹사이트",
            "내용": "[wingman-ai.com](https://www.wingman-ai.com/)"
          },
          {
            "항목": "요금",
            "내용": "[wingman-ai.com/pricing](https://www.wingman-ai.com/pricing)"
          },
          {
            "항목": "Core 소스",
            "내용": "[GitHub](https://github.com/ShipBit/wingman-ai)"
          }
        ],
        "note": "[릴리스 3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4)는 2026년 12월 24일자입니다. 요금은 2026년 12월 25일 게시 기준이며 바뀔 수 있습니다."
      },
      "setup": {
        "id": "setup",
        "title": "Wingman AI 설치 방법",
        "content": [
          "**순서는 README를 따릅니다. 처음 설치한 뒤에는 클라이언트가 스스로 업데이트합니다.**"
        ],
        "numberedItems": [
          "[wingman-ai.com](https://www.wingman-ai.com)에서 내 운영체제용 설치 파일을 받습니다.",
          "macOS에서는 마이크와 손쉬운 사용 권한을 허용하고, Linux에서는 PortAudio와 PipeWire ALSA 플러그인을 설치한 뒤 `input` 그룹에 들어갑니다.",
          "클라이언트를 실행합니다. 처음 실행하면 Star Citizen을 하는지 묻습니다.",
          "`Local LLM` 제공자를 선택하고 llama.cpp, Ollama, LM Studio 서버를 연결합니다.",
          "지원 모델도 PC에 두려면 로컬 llama.cpp로 설정합니다.",
          "푸시투토크로 명령을 시험합니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "자료에 기재된 기능",
        "content": [
          "**아래 기능은 개발사 페이지에 나온 내용입니다.**"
        ],
        "items": [
          "**스마트 명령:** 자유로운 문장에서 키 동작을 고릅니다.",
          "**로컬 음성과 음성 복제:** Pocket TTS가 CPU에서 동작합니다.",
          "**지속 기억:** 기기에 저장되며 확인하고 수정할 수 있습니다.",
          "**스킬과 MCP 서버:** HUD 오버레이와 Star Citizen 로그 읽기 포함.",
          "**개발자 API:** 내 컴퓨터에서 REST와 WebSocket 제공."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항과 제한",
        "content": [
          "**요구 사항은 플랫폼과 선택한 모델에 따라 다릅니다.**"
        ],
        "items": [
          "Windows: GPU 음성 인식은 NVIDIA GTX 16xx 또는 RTX 20xx 이상과 드라이버 580 이상이 필요하며, 아니면 CPU를 씁니다.",
          "Mac: Apple Silicon과 macOS 14 이상, 마이크와 손쉬운 사용 권한 필요.",
          "Linux: PortAudio와 PipeWire ALSA 플러그인이 필요하고 단축키는 input 그룹이 필요합니다.",
          "로컬 언어 모델에는 별도 서버와 충분한 메모리가 필요합니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "columns": [
          "단계",
          "로컬 선택지",
          "비고"
        ],
        "rows": [
          {
            "단계": "음성 인식",
            "로컬 선택지": "Parakeet",
            "비고": "기본값, NVIDIA CUDA로 GPU 사용"
          },
          {
            "단계": "언어 모델",
            "로컬 선택지": "llama.cpp, Ollama, LM Studio",
            "비고": "직접 선택"
          },
          {
            "단계": "음성 합성",
            "로컬 선택지": "Pocket TTS",
            "비고": "CPU에서 실행"
          },
          {
            "단계": "지원 모델",
            "로컬 선택지": "llama.cpp (Qwen 3.5 4B / Gemma 4 E2B)",
            "비고": "기본은 클라우드"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**매크로 실행:** “Power up my ship!”이라고 말하면 Wingman이 키를 누릅니다.",
          "**질문:** “Where do I get the best price for Laranite?”는 실시간 조회를 실행합니다.",
          "**기억 활용:** 지난 세션에 무엇을 했는지 묻습니다.",
          "**타이머:** “Set a timer for ten minutes.”"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**처음부터 로컬이라고 여기기.** 바꾸기 전까지 대화 모델과 지원 모델은 클라우드를 씁니다.",
          "**Linux 패키지 누락.** PortAudio나 `input` 그룹이 없으면 소리나 단축키가 동작하지 않습니다([설치 안내](https://github.com/ShipBit/wingman-ai#installing-wingman-ai)).",
          "**macOS 권한 건너뛰기.** 단축키와 푸시투토크에는 손쉬운 사용 권한이 필요합니다.",
          "**무료 요금제에서 음성 활성화 기대.** Pro나 Ultra가 필요하며, 푸시투토크는 무료에서도 됩니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**[개인정보 처리방침](https://www.wingman-ai.com/privacy)에 따르면 ShipBit은 대화 내용을 저장하지 않지만, 요금제의 클라우드 기능 요청은 AI 제공업체로 전달됩니다.** 처리는 미국 등에서 이뤄지며 중국이 포함될 수 있고, 제공업체가 일정 기간(흔히 최대 30일) 보관할 수 있습니다.",
          "Wingman의 기억은 기기에 저장됩니다. 오류 보고는 동의한 경우에만 전송되며 말한 내용이 포함될 수 있고, 익명 사용 통계는 끌 수 있습니다. 자신의 API 키를 쓰면 요청이 해당 업체로 바로 갑니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발사의 설명입니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 앱과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Voxa](/ko/power-local-llm/voxa-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "클라우드 음성 또는 자체 로컬 데몬을 쓰는 데스크톱 음성 비서"
          },
          {
            "앱": "[Open-LLM-VTuber](/ko/power-local-llm/open-llm-vtuber-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "Live2D 아바타가 있는 자체 호스팅 음성 친구"
          },
          {
            "앱": "[Home Assistant Assist](/ko/power-local-llm/home-assistant-assist-review)",
            "플랫폼": "Home Assistant, Android, iOS",
            "가격 / 라이선스": "무료 / Apache 2.0",
            "주요 차이": "게임보다 스마트 홈용 음성 비서"
          }
        ],
        "note": "각 프로젝트의 현재 요구사항을 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Wingman AI는 무료인가요?",
            "a": "월 사용량이 있는 무료 요금제가 있고, 자신의 API 키나 로컬 AI는 사용량에 들지 않습니다. 2026년 12월 25일 기준 Pro와 Ultra는 월 5.99유로와 9.99유로였습니다."
          },
          {
            "q": "Star Citizen에서만 되나요?",
            "a": "아닙니다. 어떤 게임이나 프로그램과도 쓸 수 있다고 하지만 Star Citizen 기능이 가장 깊습니다."
          },
          {
            "q": "온라인 게임에서 써도 되나요?",
            "a": "게임에 따라 다릅니다. 약관은 자동화와 매크로 규정 준수를 요구하므로 먼저 확인하세요."
          },
          {
            "q": "앱 전체가 오픈 소스인가요?",
            "a": "아닙니다. Core는 GPL-3.0이지만 클라이언트 화면은 아닙니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Wingman AI는 활발히 개발 중이고 Star Citizen 기능이 풍부하며, 음성과 언어 모델을 로컬로 바꾸는 방법이 문서화된 음성 코파일럿입니다. 직접 설정하고 게임 규정을 확인할 플레이어에게 맞습니다. 전체가 오픈 소스이거나 첫 실행부터 로컬인 앱을 원한다면 다른 선택지를 찾으세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Wingman AI 웹사이트](https://www.wingman-ai.com/)와 [요금](https://www.wingman-ai.com/pricing) (2026년 12월 25일 확인).",
          "[개인정보 처리방침](https://www.wingman-ai.com/privacy)과 [약관](https://www.wingman-ai.com/terms) (2026년 12월 25일 확인).",
          "[저장소](https://github.com/ShipBit/wingman-ai), [기본 설정](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml), [릴리스 3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4) (2026년 12월 25일 확인).",
          "[README](https://github.com/ShipBit/wingman-ai#readme): 설치, 로컬 제공자, 기능."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Voxa 리뷰](/ko/power-local-llm/voxa-review) — 데스크톱 음성 비서.",
          "[Open-LLM-VTuber 리뷰](/ko/power-local-llm/open-llm-vtuber-review) — 아바타가 있는 음성 친구.",
          "[Home Assistant Assist 리뷰](/ko/power-local-llm/home-assistant-assist-review) — 가정용 음성 제어.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
