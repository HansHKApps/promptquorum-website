// Wingman AI Review (ShipBit voice copilot for games)
// Slug: wingman-ai-review
// Companion to: voxa-review, open-llm-vtuber-review, home-assistant-assist-review
// Sources (all read 2026-12-25, no hands-on testing): wingman-ai.com (home, pricing, privacy, terms; robots.txt allows /),
// github.com/ShipBit/wingman-ai (README, templates/configs/defaults.yaml, release 3.3.4). No founder badge.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://www.wingman-ai.com/",
    "nugget": {
      "angle": "default conversation model is cloud",
      "fact": "Wingman AI's default settings use the cloud-based Wingman provider for the conversation model; a local LLM has to be selected.",
      "sourceUrl": "https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml",
      "readDate": "2026-12-25"
    },
    "title": "Wingman AI Review: The Default Model Runs in the Cloud",
    "seoTitle": "Wingman AI Review: The Default Model Runs in the Cloud",
    "intro": "Wingman AI by ShipBit GmbH in Dortmund is a voice copilot for Star Citizen and other games: you talk, an AI model picks a command, and the app presses keys or runs a skill. The latest release is 3.3.4 of 24 December 2026. PromptQuorum has read the [official site](https://www.wingman-ai.com/), the legal pages and the repository but has not installed or tested Wingman AI.",
    "metaDescription": "Wingman AI reviewed: a voice copilot for Star Citizen and other games. Local model options, plan prices, game rules, data flow and platform limits.",
    "twitterDescription": "Wingman AI is a voice copilot for games. Out of the box its language model runs in the maker’s cloud; a local model is a setting.",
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
    "leadAnswerBlock": "**Wingman AI can run speech recognition, language model and voice on your own computer, but that is not how it starts.** **Its [default settings](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) use ShipBit’s cloud for the conversation model.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Wingman AI run entirely on local models?",
        "answer": "The project says you do not need the subscription: Parakeet speech recognition, a local LLM server and Pocket TTS can cover all three steps. You select the local language model yourself.",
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
        "label": "Features the Sources Describe",
        "anchor": "key-features"
      },
      {
        "label": "Requirements and Limits",
        "anchor": "requirements"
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
            "text": "This review is based on the official site, legal pages and repository, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked Wingman AI."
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
      "features": {
        "id": "key-features",
        "title": "Features the Sources Describe",
        "content": [
          "**These functions come from the maker’s pages; none has been tested here.**"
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
            "text": "These are the maker’s statements. PromptQuorum has not inspected network traffic."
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
        "note": "None of these was tested against Wingman AI; check each project’s current requirements."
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
          "[Repository](https://github.com/ShipBit/wingman-ai), [default settings](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) and [release 3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4), read 25 December 2026."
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
      "headline": "Wingman AI Review: The Default Model Runs in the Cloud",
      "description": "Wingman AI reviewed: a voice copilot for Star Citizen and other games. Local model options, plan prices, game rules, data flow and platform limits.",
      "url": "https://www.promptquorum.com/power-local-llm/wingman-ai-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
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
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Wingman AI Review: Standardmodell läuft in der Cloud",
    "seoTitle": "Wingman AI Review: Standardmodell läuft in der Cloud",
    "intro": "Wingman AI der ShipBit GmbH aus Dortmund ist ein Sprach-Copilot für Star Citizen und andere Spiele: Sie sprechen, ein KI-Modell wählt einen Befehl, und die App drückt Tasten oder startet einen Skill. Das neueste Release ist 3.3.4 vom 24. Dezember 2026. PromptQuorum hat [offizielle Website](https://www.wingman-ai.com/), Rechtstexte und Repository gelesen, Wingman AI aber weder installiert noch getestet.",
    "metaDescription": "Wingman AI im Überblick: Sprach-Copilot für Star Citizen und andere Spiele. Lokale Modelle, Preise, Spielregeln, Datenfluss und Grenzen je Plattform.",
    "twitterDescription": "Wingman AI ist ein Sprach-Copilot für Spiele. Ab Werk läuft das Sprachmodell in der Cloud des Anbieters, lokal ist eine Einstellung.",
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
    "leadAnswerBlock": "**Wingman AI kann Spracherkennung, Sprachmodell und Stimme auf Ihrem Rechner ausführen, startet aber nicht so.** **Laut den [Standardeinstellungen](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) nutzt das Gesprächsmodell die Cloud von ShipBit.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Wingman AI komplett mit lokalen Modellen?",
        "answer": "Laut Projekt ist kein Abo nötig: Parakeet, ein lokaler LLM-Server und Pocket TTS können alle drei Schritte übernehmen. Das lokale Sprachmodell wählen Sie selbst aus.",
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
        "label": "Funktionen laut den Quellen",
        "anchor": "key-features"
      },
      {
        "label": "Voraussetzungen und Grenzen",
        "anchor": "requirements"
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
            "text": "Grundlage sind offizielle Website, Rechtstexte und Repository, gelesen am 25. Dezember 2026. PromptQuorum hat Wingman AI weder installiert noch ausgeführt oder gemessen."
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
      "features": {
        "id": "key-features",
        "title": "Funktionen laut den Quellen",
        "content": [
          "**Diese Funktionen stammen von den Seiten des Anbieters; keine wurde hier getestet.**"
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
            "text": "Das sind Angaben des Anbieters. PromptQuorum hat den Netzwerkverkehr nicht untersucht."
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
        "note": "Keines wurde gegen Wingman AI getestet; prüfen Sie die aktuellen Voraussetzungen."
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
          "[Repository](https://github.com/ShipBit/wingman-ai), [Standardeinstellungen](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) und [Release 3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4), gelesen am 25. Dezember 2026."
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
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Wingman AI Review : le modèle par défaut est en cloud",
    "seoTitle": "Wingman AI Review : le modèle par défaut est en cloud",
    "intro": "Wingman AI, de ShipBit GmbH à Dortmund, est un copilote vocal pour Star Citizen et d’autres jeux : vous parlez, un modèle d’IA choisit une commande et l’application appuie sur des touches ou lance une compétence. La dernière version est la 3.3.4 du 24 décembre 2026. PromptQuorum a lu le [site officiel](https://www.wingman-ai.com/), les pages légales et le dépôt, sans installer ni tester Wingman AI.",
    "metaDescription": "Avis Wingman AI : copilote vocal pour Star Citizen et autres jeux. Options de modèles locaux, tarifs, règles des jeux, flux de données et limites.",
    "twitterDescription": "Wingman AI est un copilote vocal pour les jeux. Par défaut, le modèle de langage tourne dans le cloud de l’éditeur ; le local est un réglage.",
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
    "leadAnswerBlock": "**Wingman AI peut exécuter reconnaissance vocale, modèle et voix sur votre ordinateur, mais ce n’est pas son réglage de départ.** **Ses [réglages par défaut](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) utilisent le cloud de ShipBit pour le modèle de conversation.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Wingman AI peut-il fonctionner uniquement avec des modèles locaux ?",
        "answer": "Le projet indique qu’aucun abonnement n’est nécessaire : Parakeet, un serveur LLM local et Pocket TTS couvrent les trois étapes. Le modèle local se choisit à la main.",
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
        "label": "Fonctions décrites par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Configuration requise et limites",
        "anchor": "requirements"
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
            "text": "Revue fondée sur le site officiel, les pages légales et le dépôt, lus le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré Wingman AI."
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
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par les sources",
        "content": [
          "**Ces fonctions viennent des pages de l’éditeur ; aucune n’a été testée ici.**"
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
            "text": "Ce sont les déclarations de l’éditeur. PromptQuorum n’a pas inspecté le trafic."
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
        "note": "Aucun n’a été comparé par test à Wingman AI ; vérifiez leurs prérequis actuels."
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
          "[Dépôt](https://github.com/ShipBit/wingman-ai), [réglages par défaut](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) et [version 3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4), lus le 25 décembre 2026."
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
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Wingman AI Review: el modelo por defecto va en la nube",
    "seoTitle": "Wingman AI Review: el modelo por defecto va en la nube",
    "intro": "Wingman AI, de ShipBit GmbH (Dortmund), es un copiloto de voz para Star Citizen y otros juegos: hablas, un modelo de IA elige una orden y la app pulsa teclas o ejecuta una habilidad. La última versión es la 3.3.4 del 24 de diciembre de 2026. PromptQuorum ha leído la [web oficial](https://www.wingman-ai.com/), las páginas legales y el repositorio, pero no ha instalado ni probado Wingman AI.",
    "metaDescription": "Reseña de Wingman AI: copiloto de voz para Star Citizen y otros juegos. Modelos locales, precios, normas de los juegos, datos y límites por sistema.",
    "twitterDescription": "Wingman AI es un copiloto de voz para juegos. De fábrica el modelo de lenguaje corre en la nube del fabricante; lo local es un ajuste.",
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
    "leadAnswerBlock": "**Wingman AI puede ejecutar el reconocimiento de voz, el modelo y la voz en tu equipo, pero no arranca así.** **Sus [ajustes por defecto](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) usan la nube de ShipBit para el modelo de conversación.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede funcionar Wingman AI solo con modelos locales?",
        "answer": "El proyecto indica que no hace falta suscripción: Parakeet, un servidor LLM local y Pocket TTS cubren los tres pasos. El modelo de lenguaje local lo eliges tú.",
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
        "label": "Funciones descritas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Requisitos y límites",
        "anchor": "requirements"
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
            "text": "Reseña basada en la web oficial, las páginas legales y el repositorio, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido Wingman AI."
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
      "features": {
        "id": "key-features",
        "title": "Funciones descritas por las fuentes",
        "content": [
          "**Estas funciones proceden de las páginas del fabricante; ninguna se ha probado aquí.**"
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
            "text": "Son declaraciones del fabricante. PromptQuorum no ha inspeccionado el tráfico."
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
        "note": "Ninguno se ha probado frente a Wingman AI; comprueba sus requisitos actuales."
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
          "[Repositorio](https://github.com/ShipBit/wingman-ai), [ajustes por defecto](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) y [versión 3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4), leídos el 25 de diciembre de 2026."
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
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Wingman AI Review: o modelo padrão roda na nuvem",
    "seoTitle": "Wingman AI Review: o modelo padrão roda na nuvem",
    "intro": "O Wingman AI, da ShipBit GmbH de Dortmund, é um copiloto de voz para Star Citizen e outros jogos: você fala, um modelo de IA escolhe um comando e o app aperta teclas ou executa uma habilidade. A versão mais recente é a 3.3.4, de 24 de dezembro de 2026. A PromptQuorum leu o [site oficial](https://www.wingman-ai.com/), as páginas legais e o repositório, mas não instalou nem testou o Wingman AI.",
    "metaDescription": "Análise do Wingman AI: copiloto de voz para Star Citizen e outros jogos. Modelos locais, preços, regras dos jogos, dados e limites por plataforma.",
    "twitterDescription": "O Wingman AI é um copiloto de voz para jogos. De fábrica, o modelo de linguagem roda na nuvem do fabricante; o local é um ajuste.",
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
    "leadAnswerBlock": "**O Wingman AI consegue rodar reconhecimento de fala, modelo e voz no seu computador, mas não começa assim.** **Os [ajustes padrão](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) usam a nuvem da ShipBit para o modelo de conversa.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Wingman AI funciona só com modelos locais?",
        "answer": "O projeto diz que não é preciso assinar: Parakeet, um servidor LLM local e o Pocket TTS cobrem as três etapas. O modelo de linguagem local você escolhe.",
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
        "label": "Recursos descritos pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Requisitos e limites",
        "anchor": "requirements"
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
            "text": "Análise baseada no site oficial, nas páginas legais e no repositório, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o Wingman AI."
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
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelas fontes",
        "content": [
          "**Esses recursos vêm das páginas do fabricante; nenhum foi testado aqui.**"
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
            "text": "São declarações do fabricante. A PromptQuorum não inspecionou o tráfego."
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
        "note": "Nenhum foi testado contra o Wingman AI; confira os requisitos atuais."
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
          "[Repositório](https://github.com/ShipBit/wingman-ai), [ajustes padrão](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) e [versão 3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4), lidos em 25 de dezembro de 2026."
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
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Wingman AI Review：既定の会話モデルはクラウド",
    "seoTitle": "Wingman AI Review：既定の会話モデルはクラウド",
    "intro": "ドルトムントのShipBit GmbHが提供するWingman AIは、Star Citizenなどのゲーム向け音声コパイロットです。話しかけるとAIモデルがコマンドを選び、アプリがキーを押すかスキルを実行します。最新版は2026年12月24日の3.3.4です。PromptQuorumは[公式サイト](https://www.wingman-ai.com/)、法的ページ、リポジトリを読みましたが、インストールや試用はしていません。",
    "metaDescription": "Wingman AIのレビュー。Star Citizenなどのゲーム向け音声コパイロットです。ローカルモデルの選び方、料金、ゲーム規約、データの流れ、対応環境の制限を解説します。",
    "twitterDescription": "Wingman AIはゲーム向けの音声コパイロットです。初期状態の言語モデルは開発元のクラウドで動き、ローカルは設定で選びます。",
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
    "leadAnswerBlock": "**Wingman AIは音声認識・言語モデル・声をすべて自分のPCで動かせますが、初期状態はそうではありません。** **[初期設定](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml)の会話モデルはShipBitのクラウドを使います。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Wingman AIはローカルモデルだけで動きますか。",
        "answer": "プロジェクトによると契約は不要で、Parakeet、ローカルLLMサーバー、Pocket TTSで3段階すべてをまかなえます。言語モデルは自分で切り替えます。",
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
        "label": "情報源に記載された機能",
        "anchor": "key-features"
      },
      {
        "label": "動作要件と制限",
        "anchor": "requirements"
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
            "text": "本レビューは2026年12月25日に読んだ公式サイト、法的ページ、リポジトリに基づきます。PromptQuorumはインストール、実行、計測をしていません。"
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
      "features": {
        "id": "key-features",
        "title": "情報源に記載された機能",
        "content": [
          "**以下は開発元の掲載内容で、当サイトでは試していません。**"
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
            "text": "これらは開発元の説明です。PromptQuorumは通信を調査していません。"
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
        "note": "いずれもWingman AIと比較試験していません。最新の要件を確認してください。"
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
          "[リポジトリ](https://github.com/ShipBit/wingman-ai)、[初期設定](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml)、[リリース3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4)（2026年12月25日確認）。"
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
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Wingman AI Review：默认模型在云端运行",
    "seoTitle": "Wingman AI Review：默认模型在云端运行",
    "intro": "Wingman AI 由德国多特蒙德的 ShipBit GmbH 开发，是面向 Star Citizen 等游戏的语音副驾：你说话，AI 模型选择指令，应用按下按键或运行技能。最新版本为 2026年12月24日的 3.3.4。PromptQuorum 阅读了[官网](https://www.wingman-ai.com/)、法律页面和代码仓库，但没有安装或测试。",
    "metaDescription": "Wingman AI 评测：面向 Star Citizen 等游戏的语音副驾。梳理本地模型选项、订阅价格、游戏规则、数据流向以及各平台限制，并说明默认使用云端模型这一点。",
    "twitterDescription": "Wingman AI 是游戏语音副驾。默认语言模型运行在开发商云端，改用本地需要手动设置。",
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
    "leadAnswerBlock": "**Wingman AI 可以在你的电脑上运行语音识别、语言模型和语音合成，但默认并非如此。** **其[默认设置](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml)让对话模型使用 ShipBit 的云服务。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Wingman AI 能完全用本地模型运行吗？",
        "answer": "项目称无需订阅：Parakeet、本地 LLM 服务器和 Pocket TTS 可以覆盖三个步骤。本地语言模型需要自行选择。",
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
        "label": "资料中记载的功能",
        "anchor": "key-features"
      },
      {
        "label": "运行要求与限制",
        "anchor": "requirements"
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
            "text": "本评测依据 2026年12月25日阅读的官网、法律页面和仓库。PromptQuorum 没有安装、运行或实测 Wingman AI。"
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
      "features": {
        "id": "key-features",
        "title": "资料中记载的功能",
        "content": [
          "**以下功能来自开发商页面，本站没有测试。**"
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
            "text": "以上为开发商的声明。PromptQuorum 没有分析网络流量。"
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
        "note": "它们均未与 Wingman AI 做过对比测试，请核对各自当前要求。"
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
          "[代码仓库](https://github.com/ShipBit/wingman-ai)、[默认设置](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml)和 [3.3.4 版本](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4)，2026年12月25日查阅。"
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
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة Wingman AI: النموذج الافتراضي يعمل في السحابة",
    "seoTitle": "مراجعة Wingman AI: النموذج الافتراضي يعمل في السحابة",
    "intro": "‏Wingman AI من شركة ShipBit GmbH في دورتموند مساعد صوتي للعبة Star Citizen وغيرها: تتحدث فيختار نموذج ذكاء اصطناعي أمراً ويضغط التطبيق المفاتيح أو يشغّل مهارة. أحدث إصدار هو 3.3.4 بتاريخ 24 ديسمبر 2026. قرأت PromptQuorum [الموقع الرسمي](https://www.wingman-ai.com/) والصفحات القانونية والمستودع، لكنها لم تثبّت التطبيق ولم تختبره.",
    "metaDescription": "مراجعة Wingman AI: مساعد صوتي للعبة Star Citizen وألعاب أخرى. خيارات النماذج المحلية والأسعار وقواعد الألعاب وتدفق البيانات وحدود المنصات.",
    "twitterDescription": "‏Wingman AI مساعد صوتي للألعاب. نموذج اللغة يعمل افتراضياً في سحابة الشركة، والتشغيل المحلي إعداد تختاره.",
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
    "leadAnswerBlock": "**يستطيع Wingman AI تشغيل التعرف على الكلام ونموذج اللغة والصوت على حاسوبك، لكنه لا يبدأ هكذا.** **[الإعدادات الافتراضية](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) تستخدم سحابة ShipBit لنموذج المحادثة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Wingman AI بالنماذج المحلية وحدها؟",
        "answer": "يقول المشروع إن الاشتراك غير ضروري: يغطي Parakeet وخادم نماذج محلي وPocket TTS المراحل الثلاث. وأنت من يختار نموذج اللغة المحلي.",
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
        "label": "الميزات كما تصفها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "المتطلبات والقيود",
        "anchor": "requirements"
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
            "text": "تستند المراجعة إلى الموقع الرسمي والصفحات القانونية والمستودع كما قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تشغّله ولم تقسه."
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
      "features": {
        "id": "key-features",
        "title": "الميزات كما تصفها المصادر",
        "content": [
          "**هذه الميزات من صفحات الشركة، ولم نختبر أياً منها.**"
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
            "text": "هذه تصريحات الشركة. لم تفحص PromptQuorum حركة الشبكة."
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
        "note": "لم نقارن أياً منها اختبارياً مع Wingman AI، فتحقق من متطلباتها الحالية."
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
          "[المستودع](https://github.com/ShipBit/wingman-ai) و[الإعدادات الافتراضية](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml) و[الإصدار 3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4)، قُرئت في 25 ديسمبر 2026."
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
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Wingman AI Review: 기본 모델은 클라우드에서 실행",
    "seoTitle": "Wingman AI Review: 기본 모델은 클라우드에서 실행",
    "intro": "Wingman AI는 도르트문트의 ShipBit GmbH가 만든 Star Citizen 등 게임용 음성 코파일럿입니다. 말을 하면 AI 모델이 명령을 고르고 앱이 키를 누르거나 스킬을 실행합니다. 최신 버전은 2026년 12월 24일의 3.3.4입니다. PromptQuorum은 [공식 사이트](https://www.wingman-ai.com/), 법적 고지, 저장소를 읽었지만 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Wingman AI 리뷰. Star Citizen 등 게임용 음성 코파일럿입니다. 로컬 모델 선택, 요금, 게임 규정, 데이터 흐름, 플랫폼별 제한을 정리했습니다.",
    "twitterDescription": "Wingman AI는 게임용 음성 코파일럿입니다. 기본 언어 모델은 개발사 클라우드에서 실행되며 로컬은 설정으로 바꿉니다.",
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
    "leadAnswerBlock": "**Wingman AI는 음성 인식, 언어 모델, 음성 합성을 내 컴퓨터에서 실행할 수 있지만 처음부터 그렇지는 않습니다.** **[기본 설정](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml)의 대화 모델은 ShipBit 클라우드를 사용합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Wingman AI를 로컬 모델만으로 쓸 수 있나요?",
        "answer": "프로젝트는 구독이 필요 없으며 Parakeet, 로컬 LLM 서버, Pocket TTS로 세 단계를 모두 처리할 수 있다고 말합니다. 로컬 언어 모델은 직접 선택합니다.",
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
        "label": "자료에 기재된 기능",
        "anchor": "key-features"
      },
      {
        "label": "요구 사항과 제한",
        "anchor": "requirements"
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
            "text": "이 리뷰는 2026년 12월 25일에 읽은 공식 사이트, 법적 고지, 저장소를 바탕으로 합니다. PromptQuorum은 설치, 실행, 측정을 하지 않았습니다."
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
      "features": {
        "id": "key-features",
        "title": "자료에 기재된 기능",
        "content": [
          "**아래 기능은 개발사 페이지의 설명이며 여기서는 테스트하지 않았습니다.**"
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
            "text": "이는 개발사의 설명입니다. PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다."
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
        "note": "어느 것도 Wingman AI와 비교 테스트하지 않았습니다. 최신 요구 사항을 확인하세요."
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
          "[저장소](https://github.com/ShipBit/wingman-ai), [기본 설정](https://github.com/ShipBit/wingman-ai/blob/main/templates/configs/defaults.yaml), [릴리스 3.3.4](https://github.com/ShipBit/wingman-ai/releases/tag/3.3.4) (2026년 12월 25일 확인)."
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
  },
}
