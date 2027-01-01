// Jenny Review: free Android AI agent (flagDiZero)
// Slug: jenny-review
// Sources (all read 2026-12-25, no hands-on testing): jenny.flagdizero.com home, docs, /privacy/, /play/privacy/en/, /play/terms/; GitHub README,
// FORK_BOUNDARY.md, release v3.1.0, commits, issue #47; Google Play listing. Added at the owner's request (no founder badge). Last upstream update 2026-12-22.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://jenny.flagdizero.com",
    "nugget": {
      "angle": "free Android agent that can run on your own Ollama or LM Studio server",
      "fact": "The developer says the GitHub APK can be pointed at Ollama or LM Studio, and with the model on your LAN and Telegram off no model traffic leaves your network.",
      "sourceUrl": "https://github.com/flagdizero/jenny-android-ai-agent#readme",
      "readDate": "2027-01-01"
    },
    "title": "Jenny Review: Free Android Agent With Local Model Support",
    "seoTitle": "Jenny Review: Free Android Agent With Local Model Support",
    "intro": "Jenny is an AI agent for Android that keeps its memory and files on the phone. There are two different apps under this name, and only one lets you choose the model. This review is based on the maker's website, documentation, privacy policies and source repository.",
    "metaDescription": "Jenny is a free, open-source Android agent with on-device memory. The free GitHub APK can use your own Ollama or LM Studio server as its model.",
    "twitterDescription": "Jenny is a free, open-source Android agent with on-device memory. The free GitHub APK can use your own Ollama or LM Studio server as its model.",
    "audience": "Android users who want a personal AI agent on their own phone and want to know which build can stay local",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Jenny review",
    "targetKeywords": [
      "Jenny review",
      "Jenny AI agent Android",
      "Jenny APK",
      "Jenny local model",
      "Jenny Ollama Android",
      "flagDiZero Jenny"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Android"
    ],
    "leadAnswerBlock": "**Jenny is an Android agent that can run on a model you host: point the free GitHub APK at your own Ollama or LM Studio server and, per the [developer’s README](https://github.com/flagdizero/jenny-android-ai-agent#readme), model traffic stays on your network.** It is open source (AGPL-3.0), built by one developer and keeps its memory as files on the phone; the Google Play app of the same name is a separate subscription product.",
    "quickAnswerTop": {
      "en": {
        "question": "Which Jenny should I install if I want to stay local?",
        "answer": "The signed APK from [GitHub Releases](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest). You point it at a model server you run, such as Ollama or LM Studio, or you use a hosted provider with your own API key.",
        "bullets": [
          "Android 8 or later; the APK is about 82 MB.",
          "The app ships no model.",
          "You sideload it; it is signed by the maker, not by a store.",
          "Code under AGPL-3.0; name and mascot are excluded."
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
        "label": "Before You Install Jenny",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Jenny?",
        "anchor": "what-is"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Jenny",
        "anchor": "setup"
      },
      {
        "label": "Jenny Hardware Requirements",
        "anchor": "hardware-requirements"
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
        "label": "Features",
        "anchor": "key-features"
      },
      {
        "label": "What Leaves the Phone",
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
            "text": "Jenny is an assistant that lives on an Android phone, remembers what you tell it and can carry out tasks on a schedule."
          },
          {
            "type": "plain-terms",
            "text": "You install an app file, give it access to a model, and keep talking to it in one ongoing conversation."
          }
        ],
        "items": [
          "Maintenance: release [v3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0) is from 18 December 2026 and the latest commit from 22 December 2026, so no stale-project warning applies.",
          "Memory is plain Markdown files on the phone.",
          "It can write small apps, run Python and act on reminders.",
          "Origin: a fork of the nanobot project, narrowed to Android."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on documents read on 25 December 2026. PromptQuorum has not installed, run or benchmarked Jenny."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Jenny",
        "content": "**Four points to settle before you sideload it.**",
        "items": [
          "Two builds: the [Play privacy policy](https://jenny.flagdizero.com/play/privacy/en/) says the store version forwards requests through the maker's server and a routing service to a zero-data-retention model provider.",
          "Setup risk: the [local models guide](https://jenny.flagdizero.com/docs/reference/local-models/) says the full loop from a phone to your own server over your network with TLS has not been verified on a real device.",
          "Be careful: the [security model](https://jenny.flagdizero.com/docs/internals/security-model/) says `python_exec` is not a sandbox, prompt injection is not solved and API keys are stored in plain text.",
          "Alternatives: on a computer, [nanobot](/power-local-llm/nanobot-review) or [OpenClaw](/power-local-llm/openclaw-review); on an iPhone, [PhoneClaw](/power-local-llm/phoneclaw-review)."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "What Is Jenny?",
        "content": [
          "**Jenny is an Android app with an embedded Python runtime that runs an agent loop, a local gateway and its interface on the phone.** It can keep notebooks, propose step-by-step plans you approve, and optionally act as your home screen.",
          "The project is published under the name flagDiZero; the privacy policy for the Play version names Ludovico Ragno in Rome as the data controller."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The free build comes as a signed APK from GitHub; the maker offers no iPhone version.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Free build",
            "Details": "[Download the APK](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest), Android 8.0 or later"
          },
          {
            "Option": "Store build",
            "Details": "[Google Play](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=en), 3-day trial, then a monthly plan"
          },
          {
            "Option": "Website",
            "Details": "[jenny.flagdizero.com](https://jenny.flagdizero.com)"
          },
          {
            "Option": "Privacy policy",
            "Details": "[GitHub build](https://jenny.flagdizero.com/privacy/) / [Play build](https://jenny.flagdizero.com/play/privacy/en/)"
          },
          {
            "Option": "Source code",
            "Details": "[GitHub](https://github.com/flagdizero/jenny-android-ai-agent), AGPL-3.0"
          },
          {
            "Option": "Version",
            "Details": "3.1.0, released 18 December 2026"
          },
          {
            "Option": "Last upstream update",
            "Details": "22 December 2026"
          }
        ],
        "note": "Android asks you to allow installation from outside the store. The [install guide](https://jenny.flagdizero.com/docs/start/install/) explains how to compare the SHA-256 hash. Coming from version 2.0.0 or earlier, install 3.0.0 first."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Jenny",
        "content": [
          "**The order follows the maker’s [install](https://jenny.flagdizero.com/docs/start/install/) and [first-run](https://jenny.flagdizero.com/docs/start/first-run/) guides.**"
        ],
        "numberedItems": [
          "Download the APK from [GitHub Releases](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest). The file ending in -play.apk only adds an optional Google Drive backup.",
          "Compare its SHA-256 hash with the one on the release page (`shasum -a 256` followed by the file name).",
          "Allow installation from outside the Play Store and install the file.",
          "Open Jenny. The first start is slow while the built-in Python runtime is unpacked; the notification and location prompts can be refused.",
          "In the setup wizard choose OpenAI Compatible or Anthropic Compatible, then enter a provider name and an API key. Both fields are required; set the Base URL for your own server.",
          "Pick a model and tap Launch: Jenny sends a test question before it saves anything. Pairing Telegram is optional.",
          "Exempt Jenny from battery optimisation, otherwise reminders and scheduled jobs can arrive late."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Jenny Hardware Requirements",
        "content": [
          "**The phone runs the agent; the model runs on your server or at a provider.**"
        ],
        "items": [
          "**Android:** version 8.0 or later; the APK is about 82 MB.",
          "**Operating other apps:** needs Android 14 or later and an accessibility permission.",
          "**Model:** none is included, so memory and graphics needs depend on the computer that serves your model."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "content": [
          "**Your own model server works like any other OpenAI-compatible provider, per the [local models guide](https://jenny.flagdizero.com/docs/reference/local-models/).**"
        ],
        "columns": [
          "Topic",
          "Detail"
        ],
        "rows": [
          {
            "Topic": "Servers named in the guide",
            "Detail": "Ollama, LM Studio, vLLM, llama.cpp or another server with the OpenAI Chat Completions API"
          },
          {
            "Topic": "Address",
            "Detail": "Must be reachable from the phone: same network, VPN or Tailscale"
          },
          {
            "Topic": "Encryption",
            "Detail": "The maker advises HTTPS for every address that is not on the phone itself"
          },
          {
            "Topic": "Model quality",
            "Detail": "The maker says small models struggle with the agent loop"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Weekly summary.** Ask for a recurring job, for example “every Monday, summarise my week”; Jenny messages you when it runs.",
          "**Your own mini-app.** Describe what you want to track, such as your plants, and the agent builds a small app for it.",
          "**Notes into a wiki.** Feed it articles, notes or PDFs and ask it to compile linked Markdown pages."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Using the server’s plain http address.** The guide says to put HTTPS in front of Ollama or LM Studio before the phone connects.",
          "**Entering 10.0.2.2 on a real phone.** That address only works inside the Android emulator.",
          "**Leaving battery optimisation on.** The first-run guide says scheduled work then arrives late or not at all while the screen is off.",
          "**Switching between the GitHub build and a build signed with another key.** It requires an uninstall, which erases data; export a backup first."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": [
          "**These are the features the maker describes.**"
        ],
        "items": [
          "**On-device memory.** Notes are written as Markdown; a background pass tidies them.",
          "**Scheduling.** One-off and recurring jobs can message you with the screen off.",
          "**Mini-apps.** You describe a small app in chat and the agent builds it.",
          "**Phone use.** It can operate other apps after you enable an accessibility service; this needs [Android 14 or later](https://jenny.flagdizero.com/docs/using/phone-use/).",
          "**Providers.** Anthropic-style and OpenAI-compatible endpoints, including Ollama and LM Studio."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "What Leaves the Phone",
        "content": [
          "**With the free build there is no Jenny account or server, according to the [privacy page](https://jenny.flagdizero.com/privacy/); your chosen model provider still receives messages, tool results and files the agent reads.** If location sharing is on, your last known position goes with every turn.",
          "Web searches go to Bing when the agent uses the search tool, and the app checks GitHub daily for updates. A model server on your own network keeps model traffic at home; Android's rules allow plain HTTP only to the phone itself, so the maker advises HTTPS for other addresses."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's statements."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Owners of a spare Android phone** who want an always-on agent they control.",
          "**People comfortable with API keys** or with running a model server.",
          "**Not for** anyone who needs an audited app or a one-tap store install without a subscription."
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
            "App": "[nanobot](/power-local-llm/nanobot-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Upstream project for computers and servers"
          },
          {
            "App": "[OpenClaw](/power-local-llm/openclaw-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Agent gateway for desktop and server"
          },
          {
            "App": "[PhoneClaw](/power-local-llm/phoneclaw-review)",
            "Platforms": "iOS",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "iPhone agent with on-device models"
          },
          {
            "App": "[Pocketbot](/power-local-llm/pocketbot-review)",
            "Platforms": "iOS, iPadOS",
            "Price / license": "Freemium / closed source",
            "Key difference": "On-device chat, not an agent on your files"
          }
        ],
        "note": "Facts from each app's directory entry."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does Jenny cost anything?",
            "a": "The GitHub build is free. A hosted model is billed by its provider; the Play build is sold as a monthly plan and the price is shown in the store."
          },
          {
            "q": "Can I move from the APK to the Play version?",
            "a": "Not in place: the install guide says builds signed with a different key require an uninstall, which erases data, so export a backup first."
          },
          {
            "q": "Is there a launcher mode?",
            "a": "Yes, it can be set as your home app, but the maker says it has no widgets, folders or icon packs."
          },
          {
            "q": "Can I reach it from a computer?",
            "a": "The maker describes access from your own devices over Tailscale, plus an optional Telegram bridge that routes messages through Telegram."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Jenny is an ambitious one-person project with unusually open documentation about its limits. The free APK is the version to look at if you want to choose the model yourself. Give it a spare phone, not your main one, until you are comfortable with what it can do, and do not assume the store app behaves like the GitHub one."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Jenny website](https://jenny.flagdizero.com)",
          "[Privacy, GitHub build](https://jenny.flagdizero.com/privacy/)",
          "[Privacy, Play build](https://jenny.flagdizero.com/play/privacy/en/)",
          "[Local models guide](https://jenny.flagdizero.com/docs/reference/local-models/)",
          "[Security model](https://jenny.flagdizero.com/docs/internals/security-model/)",
          "[Install guide](https://jenny.flagdizero.com/docs/start/install/)",
          "[Using the phone](https://jenny.flagdizero.com/docs/using/phone-use/)",
          "[GitHub: README, FORK_BOUNDARY](https://github.com/flagdizero/jenny-android-ai-agent/blob/main/FORK_BOUNDARY.md)",
          "[GitHub: v3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0)",
          "[GitHub: issue #47](https://github.com/flagdizero/jenny-android-ai-agent/issues/47)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[nanobot Review](/power-local-llm/nanobot-review)",
          "[OpenClaw Review](/power-local-llm/openclaw-review)",
          "[Pocketbot Review](/power-local-llm/pocketbot-review)",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Jenny-Rezension: Android-Agent gratis mit eigenem Modell",
    "seoTitle": "Jenny-Rezension: Android-Agent gratis mit eigenem Modell",
    "intro": "Jenny ist ein KI-Agent für Android, der Gedächtnis und Dateien auf dem Telefon speichert. Unter diesem Namen gibt es zwei verschiedene Apps, und nur bei einer wählen Sie das Modell selbst. Grundlage sind Website, Dokumentation, Datenschutzerklärungen und Quellcode-Repository des Herstellers.",
    "metaDescription": "Jenny-Rezension: kostenloser Open-Source-Agent für Android. Die GitHub-APK nutzt Ihren Ollama- oder LM-Studio-Server. Einrichtung, Hardware und Risiken.",
    "twitterDescription": "Jenny-Rezension: kostenloser Open-Source-Agent für Android. Die GitHub-APK nutzt Ihren Ollama- oder LM-Studio-Server. Einrichtung, Hardware und Risiken.",
    "audience": "Android-Nutzer, die einen persönlichen KI-Agenten auf dem eigenen Telefon möchten und wissen wollen, welche Version lokal bleiben kann",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Jenny Erfahrungen",
    "targetKeywords": [
      "Jenny App",
      "Jenny KI Agent Android",
      "Jenny APK",
      "Jenny lokales Modell",
      "Jenny Ollama Android",
      "lokale KI Android Agent"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Android"
    ],
    "leadAnswerBlock": "**Jenny ist ein Android-Agent, der mit einem selbst betriebenen Modell arbeiten kann: Richten Sie die kostenlose GitHub-APK auf Ihren Ollama- oder LM-Studio-Server, dann bleibt der Modellverkehr laut [README des Entwicklers](https://github.com/flagdizero/jenny-android-ai-agent#readme) in Ihrem Netz.** Die App ist quelloffen (AGPL-3.0), stammt von einem einzelnen Entwickler und speichert ihr Gedächtnis als Dateien auf dem Telefon; die gleichnamige Google-Play-App ist ein eigenes Abo-Produkt.",
    "quickAnswerTop": {
      "de": {
        "question": "Welche Jenny sollte ich installieren, wenn alles lokal bleiben soll?",
        "answer": "Die signierte APK aus den [GitHub-Releases](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest). Sie verbinden sie mit einem eigenen Modellserver wie Ollama oder LM Studio oder nutzen einen gehosteten Anbieter mit Ihrem API-Schlüssel.",
        "bullets": [
          "Android 8 oder neuer; die APK ist etwa 82 MB groß.",
          "Die App bringt kein Modell mit.",
          "Sie installieren sie per Sideload; signiert vom Entwickler, nicht von einem Store.",
          "Code unter AGPL-3.0; Name und Maskottchen sind ausgenommen."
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
        "label": "Vor der Installation von Jenny",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Jenny?",
        "anchor": "what-is"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Jenny einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen für Jenny",
        "anchor": "hardware-requirements"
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
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Was das Telefon verlässt",
        "anchor": "privacy"
      },
      {
        "label": "Für wen sich das eignet",
        "anchor": "who-should-use"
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
            "text": "Jenny ist ein Assistent auf dem Android-Telefon, der sich Angaben merkt und Aufgaben nach Zeitplan ausführen kann."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren eine App-Datei, verbinden sie mit einem Modell und führen ein fortlaufendes Gespräch."
          }
        ],
        "items": [
          "Pflege: Version [v3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0) stammt vom 18. Dezember 2026, der letzte Commit vom 22. Dezember 2026; ein Veraltungshinweis entfällt.",
          "Das Gedächtnis besteht aus Markdown-Dateien auf dem Telefon.",
          "Die App kann kleine Apps schreiben, Python ausführen und auf Erinnerungen reagieren.",
          "Herkunft: ein auf Android zugeschnittener Fork des Projekts nanobot."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind am 25. Dezember 2026 gelesene Unterlagen. PromptQuorum hat Jenny nicht installiert, ausgeführt oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Jenny",
        "content": "**Vier Punkte, die Sie vor dem Sideload klären sollten.**",
        "items": [
          "Zwei Versionen: Laut [Play-Datenschutzerklärung](https://jenny.flagdizero.com/play/privacy/en/) leitet die Store-Version Anfragen über den Server des Entwicklers und einen Vermittlungsdienst an einen Modellanbieter ohne Datenspeicherung weiter.",
          "Einrichtungsrisiko: Laut [Anleitung für lokale Modelle](https://jenny.flagdizero.com/docs/reference/local-models/) ist der gesamte Weg vom Telefon zu einem eigenen Server im Netz mit TLS nicht auf einem echten Gerät verifiziert.",
          "Vorsicht: Laut [Sicherheitsmodell](https://jenny.flagdizero.com/docs/internals/security-model/) ist `python_exec` keine Sandbox, Prompt Injection ist nicht gelöst und API-Schlüssel liegen im Klartext.",
          "Alternativen: am Rechner [nanobot](/de/power-local-llm/nanobot-review) oder [OpenClaw](/de/power-local-llm/openclaw-review), auf dem iPhone [PhoneClaw](/de/power-local-llm/phoneclaw-review)."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist Jenny?",
        "content": [
          "**Jenny ist eine Android-App mit eingebauter Python-Laufzeit, die Agentenschleife, lokales Gateway und Oberfläche auf dem Telefon ausführt.** Sie führt Notizbücher, schlägt Pläne in Schritten vor, die Sie freigeben, und kann optional Ihr Startbildschirm sein.",
          "Veröffentlicht wird das Projekt unter dem Namen flagDiZero; die Datenschutzerklärung der Play-Version nennt Ludovico Ragno in Rom als Verantwortlichen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Die freie Version gibt es als signierte APK auf GitHub; eine iPhone-Version bietet der Entwickler nicht an.**"
        ],
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Freie Version",
            "Angaben": "[APK herunterladen](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest), ab Android 8.0"
          },
          {
            "Punkt": "Store-Version",
            "Angaben": "[Google Play](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=de), 3 Tage testen, dann Monatsplan"
          },
          {
            "Punkt": "Website",
            "Angaben": "[jenny.flagdizero.com](https://jenny.flagdizero.com)"
          },
          {
            "Punkt": "Datenschutz",
            "Angaben": "[GitHub-Version](https://jenny.flagdizero.com/privacy/) / [Play-Version](https://jenny.flagdizero.com/play/privacy/en/)"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[GitHub](https://github.com/flagdizero/jenny-android-ai-agent), AGPL-3.0"
          },
          {
            "Punkt": "Version",
            "Angaben": "3.1.0, veröffentlicht am 18. Dezember 2026"
          },
          {
            "Punkt": "Letztes Update",
            "Angaben": "22. Dezember 2026"
          }
        ],
        "note": "Android fragt nach der Erlaubnis für die Installation außerhalb des Stores. Die [Installationsanleitung](https://jenny.flagdizero.com/docs/start/install/) erklärt den Vergleich des SHA-256-Werts. Von Version 2.0.0 oder älter kommend, installieren Sie zuerst 3.0.0."
      },
      "setup": {
        "id": "setup",
        "title": "Jenny einrichten",
        "content": [
          "**Die Reihenfolge folgt der [Installations-](https://jenny.flagdizero.com/docs/start/install/) und [Erststart-Anleitung](https://jenny.flagdizero.com/docs/start/first-run/) des Entwicklers.**"
        ],
        "numberedItems": [
          "Laden Sie die APK aus den [GitHub-Releases](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest). Die Datei mit der Endung -play.apk ergänzt nur eine optionale Sicherung in Google Drive.",
          "Vergleichen Sie den SHA-256-Hash mit dem Wert auf der Release-Seite (`shasum -a 256` und der Dateiname).",
          "Erlauben Sie die Installation außerhalb des Play Store und installieren Sie die Datei.",
          "Öffnen Sie Jenny. Der erste Start dauert länger, weil die eingebaute Python-Laufzeit entpackt wird; die Abfragen zu Benachrichtigungen und Standort dürfen Sie ablehnen.",
          "Wählen Sie im Assistenten OpenAI Compatible oder Anthropic Compatible und geben Sie Anbietername und API-Schlüssel ein. Beide Felder sind Pflicht; für einen eigenen Server setzen Sie die Base URL.",
          "Wählen Sie ein Modell und tippen Sie auf Launch: Jenny stellt vor dem Speichern eine Testfrage. Die Kopplung mit Telegram ist freiwillig.",
          "Nehmen Sie Jenny von der Akkuoptimierung aus, sonst kommen Erinnerungen und geplante Aufgaben verspätet."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen für Jenny",
        "content": [
          "**Auf dem Telefon läuft der Agent, das Modell läuft auf Ihrem Server oder bei einem Anbieter.**"
        ],
        "items": [
          "**Android:** ab Version 8.0; die APK ist etwa 82 MB groß.",
          "**Bedienen anderer Apps:** erfordert Android 14 oder neuer und eine Bedienungshilfen-Berechtigung.",
          "**Modell:** Keines ist enthalten; Speicher- und Grafikbedarf richten sich nach dem Rechner, der Ihr Modell bereitstellt."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "content": [
          "**Ein eigener Modellserver funktioniert laut [Anleitung für lokale Modelle](https://jenny.flagdizero.com/docs/reference/local-models/) wie jeder andere OpenAI-kompatible Anbieter.**"
        ],
        "columns": [
          "Punkt",
          "Angabe"
        ],
        "rows": [
          {
            "Punkt": "Genannte Server",
            "Angabe": "Ollama, LM Studio, vLLM, llama.cpp oder ein anderer Server mit der OpenAI-Chat-Completions-API"
          },
          {
            "Punkt": "Adresse",
            "Angabe": "Muss vom Telefon aus erreichbar sein: gleiches Netz, VPN oder Tailscale"
          },
          {
            "Punkt": "Verschlüsselung",
            "Angabe": "Der Entwickler rät zu HTTPS für jede Adresse außerhalb des Telefons"
          },
          {
            "Punkt": "Modellqualität",
            "Angabe": "Laut Entwickler tun sich kleine Modelle mit der Agentenschleife schwer"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Wochenüberblick.** Legen Sie eine wiederkehrende Aufgabe an, etwa eine Zusammenfassung jeden Montag; Jenny meldet sich, wenn sie läuft.",
          "**Eigene Mini-App.** Beschreiben Sie, was Sie verfolgen möchten, etwa Ihre Pflanzen; der Agent baut dafür eine kleine App.",
          "**Notizen als Wiki.** Geben Sie Artikel, Notizen oder PDFs hinein und lassen Sie verknüpfte Markdown-Seiten erstellen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Die unverschlüsselte http-Adresse des Servers verwenden.** Laut Anleitung gehört HTTPS vor Ollama oder LM Studio, bevor sich das Telefon verbindet.",
          "**10.0.2.2 auf einem echten Telefon eintragen.** Diese Adresse funktioniert nur im Android-Emulator.",
          "**Die Akkuoptimierung aktiv lassen.** Laut Erststart-Anleitung kommen geplante Aufgaben dann bei ausgeschaltetem Bildschirm verspätet oder gar nicht.",
          "**Auf eine Version mit anderem Signaturschlüssel wechseln.** Das erfordert eine Deinstallation, die Daten löscht; exportieren Sie vorher eine Sicherung."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": [
          "**Diese Funktionen beschreibt der Entwickler.**"
        ],
        "items": [
          "**Gedächtnis auf dem Gerät.** Notizen entstehen als Markdown; ein Hintergrundlauf räumt sie auf.",
          "**Zeitplanung.** Einmalige und wiederkehrende Aufgaben können Sie auch bei ausgeschaltetem Bildschirm anschreiben.",
          "**Mini-Apps.** Sie beschreiben eine kleine App im Chat, der Agent baut sie.",
          "**Telefonsteuerung.** Nach Aktivieren eines Bedienungshilfe-Dienstes bedient er andere Apps; dafür ist [Android 14 oder neuer](https://jenny.flagdizero.com/docs/using/phone-use/) nötig.",
          "**Anbieter.** Anthropic- und OpenAI-kompatible Endpunkte, darunter Ollama und LM Studio."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Was das Telefon verlässt",
        "content": [
          "**Bei der freien Version gibt es laut [Datenschutzseite](https://jenny.flagdizero.com/privacy/) weder Jenny-Konto noch Server; der gewählte Modellanbieter erhält trotzdem Nachrichten, Werkzeugergebnisse und gelesene Dateien.** Ist die Standortfreigabe aktiv, geht die letzte Position bei jeder Anfrage mit.",
          "Websuchen gehen an Bing, wenn der Agent das Suchwerkzeug nutzt, und die App prüft täglich GitHub auf Updates. Ein Modellserver im eigenen Netz hält den Modellverkehr zu Hause; Android erlaubt unverschlüsseltes HTTP nur zum Telefon selbst, daher rät der Entwickler sonst zu HTTPS."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Angaben des Entwicklers."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich das eignet",
        "items": [
          "**Besitzer eines übrigen Android-Telefons**, die einen dauerhaft laufenden, selbst kontrollierten Agenten wollen.",
          "**Wer mit API-Schlüsseln** oder einem eigenen Modellserver zurechtkommt.",
          "**Nicht geeignet**, wenn Sie eine geprüfte App oder eine Ein-Klick-Installation aus dem Store ohne Abo brauchen."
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
            "App": "[nanobot](/de/power-local-llm/nanobot-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Ursprungsprojekt für Rechner und Server"
          },
          {
            "App": "[OpenClaw](/de/power-local-llm/openclaw-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Agenten-Gateway für Desktop und Server"
          },
          {
            "App": "[PhoneClaw](/de/power-local-llm/phoneclaw-review)",
            "Plattformen": "iOS",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "iPhone-Agent mit Modellen auf dem Gerät"
          },
          {
            "App": "[Pocketbot](/de/power-local-llm/pocketbot-review)",
            "Plattformen": "iOS, iPadOS",
            "Preis / Lizenz": "Freemium / Closed Source",
            "Wichtigster Unterschied": "Chat auf dem Gerät, kein Agent für Ihre Dateien"
          }
        ],
        "note": "Angaben aus den jeweiligen Verzeichniseinträgen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Kostet Jenny etwas?",
            "a": "Die GitHub-Version ist kostenlos. Ein gehostetes Modell rechnet sein Anbieter ab; die Play-Version wird als Monatsplan verkauft, den Preis zeigt der Store."
          },
          {
            "q": "Kann ich von der APK zur Play-Version wechseln?",
            "a": "Nicht direkt: Laut Installationsanleitung verlangen Builds mit anderem Schlüssel eine Deinstallation, die Daten löscht. Exportieren Sie vorher ein Backup."
          },
          {
            "q": "Gibt es einen Launcher-Modus?",
            "a": "Ja, die App lässt sich als Start-App festlegen; laut Entwickler ohne Widgets, Ordner oder Icon-Packs."
          },
          {
            "q": "Erreiche ich sie vom Computer?",
            "a": "Der Entwickler beschreibt den Zugriff von eigenen Geräten über Tailscale sowie eine optionale Telegram-Brücke, deren Nachrichten über Telegram laufen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Jenny ist ein ehrgeiziges Ein-Personen-Projekt, das seine Grenzen ungewöhnlich offen dokumentiert. Wer das Modell selbst wählen will, sollte die freie APK ansehen. Nutzen Sie zunächst ein Zweitgerät, bis Sie wissen, was der Agent darf, und gehen Sie nicht davon aus, dass sich die Store-App wie die GitHub-Version verhält."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Jenny-Website](https://jenny.flagdizero.com)",
          "[Datenschutz, GitHub-Version](https://jenny.flagdizero.com/privacy/)",
          "[Datenschutz, Play-Version](https://jenny.flagdizero.com/play/privacy/en/)",
          "[Anleitung lokale Modelle](https://jenny.flagdizero.com/docs/reference/local-models/)",
          "[Sicherheitsmodell](https://jenny.flagdizero.com/docs/internals/security-model/)",
          "[Installationsanleitung](https://jenny.flagdizero.com/docs/start/install/)",
          "[Telefonsteuerung](https://jenny.flagdizero.com/docs/using/phone-use/)",
          "[GitHub: README, FORK_BOUNDARY](https://github.com/flagdizero/jenny-android-ai-agent/blob/main/FORK_BOUNDARY.md)",
          "[GitHub: v3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0)",
          "[GitHub: issue #47](https://github.com/flagdizero/jenny-android-ai-agent/issues/47)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[nanobot im Überblick](/de/power-local-llm/nanobot-review)",
          "[OpenClaw im Überblick](/de/power-local-llm/openclaw-review)",
          "[Pocketbot im Überblick](/de/power-local-llm/pocketbot-review)",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Reseña de Jenny: agente Android gratis con tu modelo",
    "seoTitle": "Reseña de Jenny: agente Android gratis con tu modelo",
    "intro": "Jenny es un agente de IA para Android que guarda su memoria y sus archivos en el teléfono. Con ese nombre hay dos apps distintas y solo una te deja elegir el modelo. Esta reseña se basa en la web, la documentación, las políticas de privacidad y el repositorio del desarrollador.",
    "metaDescription": "Reseña de Jenny: agente Android gratuito y de código abierto. La APK de GitHub usa tu servidor Ollama o LM Studio. Instalación, requisitos y riesgos.",
    "twitterDescription": "Reseña de Jenny: agente Android gratuito y de código abierto. La APK de GitHub usa tu servidor Ollama o LM Studio. Instalación, requisitos y riesgos.",
    "audience": "Usuarios de Android que quieren un agente de IA personal en su teléfono y saber qué versión puede quedarse en local",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Jenny reseña",
    "targetKeywords": [
      "Jenny app Android",
      "agente IA Android",
      "Jenny APK",
      "Jenny modelo local",
      "Jenny Ollama Android",
      "IA local en el móvil"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Android"
    ],
    "leadAnswerBlock": "**Jenny es un agente para Android que puede funcionar con un modelo alojado por ti: conecta la APK gratuita de GitHub a tu servidor Ollama o LM Studio y, según el [README del desarrollador](https://github.com/flagdizero/jenny-android-ai-agent#readme), el tráfico del modelo no sale de tu red.** Es de código abierto (AGPL-3.0), la crea un solo desarrollador y guarda su memoria como archivos en el teléfono; la app del mismo nombre en Google Play es otro producto, de suscripción.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué Jenny instalo si quiero que todo sea local?",
        "answer": "La APK firmada de [GitHub Releases](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest). La conectas a un servidor de modelos tuyo, como Ollama o LM Studio, o usas un proveedor alojado con tu propia clave de API.",
        "bullets": [
          "Android 8 o posterior; la APK ocupa unos 82 MB.",
          "La app no incluye ningún modelo.",
          "Se instala manualmente; la firma el desarrollador, no una tienda.",
          "Código bajo AGPL-3.0; el nombre y la mascota quedan excluidos."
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
        "label": "Antes de instalar Jenny",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Jenny?",
        "anchor": "what-is"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar Jenny",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware de Jenny",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Funciones",
        "anchor": "key-features"
      },
      {
        "label": "Qué sale del teléfono",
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
            "text": "Jenny es un asistente que vive en un teléfono Android, recuerda lo que le dices y ejecuta tareas programadas."
          },
          {
            "type": "plain-terms",
            "text": "Instalas un archivo de app, le das acceso a un modelo y mantienes una conversación continua."
          }
        ],
        "items": [
          "Mantenimiento: la versión [v3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0) es del 18 de diciembre de 2026 y el último commit del 22 de diciembre de 2026; no procede aviso de proyecto parado.",
          "La memoria son archivos Markdown en el teléfono.",
          "Puede crear miniapps, ejecutar Python y actuar según recordatorios.",
          "Origen: un fork del proyecto nanobot centrado en Android."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en documentos consultados el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido Jenny."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Jenny",
        "content": "**Cuatro puntos que conviene aclarar antes de instalarla.**",
        "items": [
          "Dos versiones: según la [política de privacidad de Play](https://jenny.flagdizero.com/play/privacy/en/), la de la tienda envía las peticiones a través del servidor del desarrollador y un enrutador a un proveedor de modelos sin retención de datos.",
          "Riesgo de configuración: la [guía de modelos locales](https://jenny.flagdizero.com/docs/reference/local-models/) dice que el recorrido completo del teléfono a tu servidor por la red con TLS no se ha verificado en un dispositivo real.",
          "Cuidado: el [modelo de seguridad](https://jenny.flagdizero.com/docs/internals/security-model/) indica que `python_exec` no es una sandbox, que la inyección de prompts no está resuelta y que las claves de API se guardan en texto plano.",
          "Alternativas: en un ordenador, [nanobot](/es/power-local-llm/nanobot-review) u [OpenClaw](/es/power-local-llm/openclaw-review); en iPhone, [PhoneClaw](/es/power-local-llm/phoneclaw-review)."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es Jenny?",
        "content": [
          "**Jenny es una app Android con un entorno Python incorporado que ejecuta en el teléfono el bucle del agente, una pasarela local y la interfaz.** Lleva cuadernos, propone planes por pasos que tú apruebas y puede servir como pantalla de inicio.",
          "El proyecto se publica con el nombre flagDiZero; la política de la versión de Play nombra a Ludovico Ragno, en Roma, como responsable del tratamiento."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**La versión gratuita se distribuye como APK firmada en GitHub; el desarrollador no ofrece versión para iPhone.**"
        ],
        "columns": [
          "Aspecto",
          "Detalles"
        ],
        "rows": [
          {
            "Aspecto": "Versión libre",
            "Detalles": "[Descargar la APK](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest), Android 8.0 o posterior"
          },
          {
            "Aspecto": "Versión tienda",
            "Detalles": "[Google Play](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=es), prueba de 3 días y plan mensual"
          },
          {
            "Aspecto": "Web",
            "Detalles": "[jenny.flagdizero.com](https://jenny.flagdizero.com)"
          },
          {
            "Aspecto": "Privacidad",
            "Detalles": "[Versión GitHub](https://jenny.flagdizero.com/privacy/) / [versión Play](https://jenny.flagdizero.com/play/privacy/en/)"
          },
          {
            "Aspecto": "Código fuente",
            "Detalles": "[GitHub](https://github.com/flagdizero/jenny-android-ai-agent), AGPL-3.0"
          },
          {
            "Aspecto": "Versión",
            "Detalles": "3.1.0, publicada el 18 de diciembre de 2026"
          },
          {
            "Aspecto": "Última actualización",
            "Detalles": "22 de diciembre de 2026"
          }
        ],
        "note": "Android te pedirá permiso para instalar desde fuera de la tienda. La [guía de instalación](https://jenny.flagdizero.com/docs/start/install/) explica cómo comparar el hash SHA-256. Si vienes de la 2.0.0 o anterior, instala antes la 3.0.0."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Jenny",
        "content": [
          "**El orden sigue las guías de [instalación](https://jenny.flagdizero.com/docs/start/install/) y [primer arranque](https://jenny.flagdizero.com/docs/start/first-run/) del desarrollador.**"
        ],
        "numberedItems": [
          "Descarga la APK desde [GitHub Releases](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest). El archivo terminado en -play.apk solo añade una copia opcional en Google Drive.",
          "Compara su hash SHA-256 con el de la página de la versión (`shasum -a 256` y el nombre del archivo).",
          "Permite la instalación fuera de Play Store e instala el archivo.",
          "Abre Jenny. El primer arranque es lento porque se descomprime el entorno Python incluido; puedes rechazar los permisos de notificaciones y ubicación.",
          "En el asistente elige OpenAI Compatible o Anthropic Compatible y escribe un nombre de proveedor y una clave de API. Los dos campos son obligatorios; para tu propio servidor indica la Base URL.",
          "Elige un modelo y pulsa Launch: Jenny envía una pregunta de comprobación antes de guardar. Vincular Telegram es opcional.",
          "Excluye a Jenny de la optimización de batería; si no, los recordatorios y tareas programadas pueden llegar tarde."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware de Jenny",
        "content": [
          "**El teléfono ejecuta el agente; el modelo se ejecuta en tu servidor o en un proveedor.**"
        ],
        "items": [
          "**Android:** 8.0 o posterior; la APK ocupa unos 82 MB.",
          "**Manejar otras apps:** requiere Android 14 o posterior y un permiso de accesibilidad.",
          "**Modelo:** no incluye ninguno, así que la memoria y la gráfica necesarias dependen del equipo que sirve tu modelo."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales",
        "content": [
          "**Tu propio servidor funciona como cualquier otro proveedor compatible con OpenAI, según la [guía de modelos locales](https://jenny.flagdizero.com/docs/reference/local-models/).**"
        ],
        "columns": [
          "Aspecto",
          "Detalle"
        ],
        "rows": [
          {
            "Aspecto": "Servidores citados",
            "Detalle": "Ollama, LM Studio, vLLM, llama.cpp u otro servidor con la API Chat Completions de OpenAI"
          },
          {
            "Aspecto": "Dirección",
            "Detalle": "Debe ser accesible desde el teléfono: misma red, VPN o Tailscale"
          },
          {
            "Aspecto": "Cifrado",
            "Detalle": "El desarrollador recomienda HTTPS para toda dirección fuera del propio teléfono"
          },
          {
            "Aspecto": "Calidad del modelo",
            "Detalle": "Según el desarrollador, a los modelos pequeños les cuesta el bucle de agente"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Resumen semanal.** Pide una tarea periódica, por ejemplo un resumen cada lunes; Jenny te escribe cuando se ejecuta.",
          "**Tu propia mini-app.** Describe qué quieres seguir, como tus plantas, y el agente crea una pequeña app.",
          "**Notas convertidas en wiki.** Dale artículos, notas o PDF y pídele páginas Markdown enlazadas."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "items": [
          "**Usar la dirección http sin cifrar del servidor.** La guía indica poner HTTPS delante de Ollama o LM Studio antes de conectar el teléfono.",
          "**Escribir 10.0.2.2 en un teléfono real.** Esa dirección solo funciona en el emulador de Android.",
          "**Dejar activa la optimización de batería.** Según la guía de primer arranque, las tareas programadas llegan tarde o no llegan con la pantalla apagada.",
          "**Pasar a una versión firmada con otra clave.** Obliga a desinstalar y borra los datos; exporta antes una copia."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": [
          "**Estas funciones las describe el desarrollador.**"
        ],
        "items": [
          "**Memoria en el dispositivo.** Las notas se escriben en Markdown y una tarea en segundo plano las ordena.",
          "**Programación.** Tareas puntuales o periódicas pueden escribirte con la pantalla apagada.",
          "**Miniapps.** Describes una app pequeña en el chat y el agente la crea.",
          "**Uso del teléfono.** Maneja otras apps tras activar un servicio de accesibilidad; requiere [Android 14 o posterior](https://jenny.flagdizero.com/docs/using/phone-use/).",
          "**Proveedores.** Endpoints compatibles con Anthropic y OpenAI, incluidos Ollama y LM Studio."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Qué sale del teléfono",
        "content": [
          "**Según la [página de privacidad](https://jenny.flagdizero.com/privacy/), la versión libre no tiene cuenta ni servidor de Jenny; aun así, el proveedor de modelos elegido recibe mensajes, resultados de herramientas y archivos leídos.** Si compartes la ubicación, tu última posición va en cada turno.",
          "Las búsquedas web van a Bing cuando el agente usa esa herramienta, y la app consulta GitHub a diario por actualizaciones. Un servidor en tu red mantiene en casa el tráfico del modelo; Android solo permite HTTP sin cifrar hacia el propio teléfono, por eso el desarrollador recomienda HTTPS."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del desarrollador."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Quien tenga un Android de sobra** y quiera un agente siempre encendido bajo su control.",
          "**Personas cómodas con claves de API** o con un servidor de modelos.",
          "**No es para** quien necesite una app auditada o instalarla desde la tienda sin suscripción."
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
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[nanobot](/es/power-local-llm/nanobot-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Proyecto original para ordenadores y servidores"
          },
          {
            "App": "[OpenClaw](/es/power-local-llm/openclaw-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Pasarela de agentes para escritorio y servidor"
          },
          {
            "App": "[PhoneClaw](/es/power-local-llm/phoneclaw-review)",
            "Plataformas": "iOS",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Agente para iPhone con modelos locales"
          },
          {
            "App": "[Pocketbot](/es/power-local-llm/pocketbot-review)",
            "Plataformas": "iOS, iPadOS",
            "Precio / licencia": "Freemium / código cerrado",
            "Diferencia clave": "Chat en el dispositivo, no un agente de archivos"
          }
        ],
        "note": "Datos de la ficha de cada app en el directorio."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Jenny cuesta algo?",
            "a": "La versión de GitHub es gratuita. Un modelo alojado lo factura su proveedor; la de Play se vende como plan mensual y el precio aparece en la tienda."
          },
          {
            "q": "¿Puedo pasar de la APK a la versión de Play?",
            "a": "No directamente: la guía indica que las compilaciones con otra clave exigen desinstalar, lo que borra los datos. Exporta antes una copia."
          },
          {
            "q": "¿Tiene modo lanzador?",
            "a": "Sí, puede ser tu app de inicio, aunque según el desarrollador no ofrece widgets, carpetas ni paquetes de iconos."
          },
          {
            "q": "¿Puedo usarla desde un ordenador?",
            "a": "El desarrollador describe el acceso desde tus dispositivos mediante Tailscale y un puente opcional de Telegram, cuyos mensajes pasan por Telegram."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Jenny es un proyecto ambicioso de una sola persona que documenta sus límites con una franqueza poco habitual. Si quieres elegir el modelo, mira la APK gratuita. Empieza con un teléfono secundario hasta que sepas qué puede hacer y no des por hecho que la app de la tienda se comporta como la de GitHub."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Jenny](https://jenny.flagdizero.com)",
          "[Privacidad, versión GitHub](https://jenny.flagdizero.com/privacy/)",
          "[Privacidad, versión Play](https://jenny.flagdizero.com/play/privacy/en/)",
          "[Guía de modelos locales](https://jenny.flagdizero.com/docs/reference/local-models/)",
          "[Modelo de seguridad](https://jenny.flagdizero.com/docs/internals/security-model/)",
          "[Guía de instalación](https://jenny.flagdizero.com/docs/start/install/)",
          "[Uso del teléfono](https://jenny.flagdizero.com/docs/using/phone-use/)",
          "[GitHub: README, FORK_BOUNDARY](https://github.com/flagdizero/jenny-android-ai-agent/blob/main/FORK_BOUNDARY.md)",
          "[GitHub: v3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0)",
          "[GitHub: issue #47](https://github.com/flagdizero/jenny-android-ai-agent/issues/47)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de nanobot](/es/power-local-llm/nanobot-review)",
          "[Reseña de OpenClaw](/es/power-local-llm/openclaw-review)",
          "[Reseña de Pocketbot](/es/power-local-llm/pocketbot-review)",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Avis Jenny : agent Android gratuit avec votre modèle",
    "seoTitle": "Avis Jenny : agent Android gratuit avec votre modèle",
    "intro": "Jenny est un agent IA pour Android qui conserve sa mémoire et ses fichiers sur le téléphone. Deux applications différentes portent ce nom, et une seule vous laisse choisir le modèle. Cet avis repose sur le site, la documentation, les politiques de confidentialité et le dépôt du développeur.",
    "metaDescription": "Avis sur Jenny : agent Android gratuit et open source. L’APK GitHub utilise votre serveur Ollama ou LM Studio. Installation, configuration et risques.",
    "twitterDescription": "Avis sur Jenny : agent Android gratuit et open source. L’APK GitHub utilise votre serveur Ollama ou LM Studio. Installation, configuration et risques.",
    "audience": "Utilisateurs Android qui veulent un agent IA personnel sur leur téléphone et savoir quelle version peut rester locale",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Jenny",
    "targetKeywords": [
      "Jenny application Android",
      "agent IA Android",
      "Jenny APK",
      "Jenny modèle local",
      "Jenny Ollama Android",
      "IA locale sur smartphone"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Android"
    ],
    "leadAnswerBlock": "**Jenny est un agent Android capable de fonctionner avec un modèle que vous hébergez : reliez l’APK gratuite de GitHub à votre serveur Ollama ou LM Studio et, selon le [README du développeur](https://github.com/flagdizero/jenny-android-ai-agent#readme), le trafic du modèle reste sur votre réseau.** L’application est open source (AGPL-3.0), conçue par un seul développeur et conserve sa mémoire sous forme de fichiers sur le téléphone ; l’application Google Play du même nom est un produit distinct, sur abonnement.",
    "quickAnswerTop": {
      "fr": {
        "question": "Quelle Jenny installer pour rester en local ?",
        "answer": "L’APK signée des [GitHub Releases](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest). Vous la reliez à un serveur de modèle que vous faites tourner, comme Ollama ou LM Studio, ou à un fournisseur hébergé avec votre clé API.",
        "bullets": [
          "Android 8 ou plus récent ; l’APK pèse environ 82 MB.",
          "L’application n’embarque aucun modèle.",
          "Installation manuelle ; signature du développeur, pas d’une boutique.",
          "Code sous AGPL-3.0 ; le nom et la mascotte sont exclus."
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
        "label": "Avant d’installer Jenny",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Jenny ?",
        "anchor": "what-is"
      },
      {
        "label": "Où le trouver",
        "anchor": "get-it"
      },
      {
        "label": "Configurer Jenny",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle pour Jenny",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles locaux",
        "anchor": "local-models"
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
        "label": "Fonctionnalités",
        "anchor": "key-features"
      },
      {
        "label": "Ce qui quitte le téléphone",
        "anchor": "privacy"
      },
      {
        "label": "À qui cela convient",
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
            "text": "Jenny est un assistant installé sur un téléphone Android, qui retient vos informations et exécute des tâches planifiées."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez un fichier d’application, lui donnez accès à un modèle et poursuivez une conversation unique."
          }
        ],
        "items": [
          "Maintenance : la version [v3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0) date du 18 décembre 2026 et le dernier commit du 22 décembre 2026 ; aucun avertissement d’abandon.",
          "La mémoire est constituée de fichiers Markdown sur le téléphone.",
          "Il peut créer de petites applications, exécuter Python et agir sur rappel.",
          "Origine : un fork du projet nanobot recentré sur Android."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après des documents consultés le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré Jenny."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Jenny",
        "content": "**Quatre points à régler avant l’installation manuelle.**",
        "items": [
          "Deux versions : selon la [politique de confidentialité Play](https://jenny.flagdizero.com/play/privacy/en/), la version boutique fait transiter les requêtes par le serveur du développeur et un routeur vers un fournisseur sans conservation des données.",
          "Risque de configuration : le [guide des modèles locaux](https://jenny.flagdizero.com/docs/reference/local-models/) indique que la boucle complète entre le téléphone et votre serveur via le réseau avec TLS n’a pas été vérifiée sur un appareil réel.",
          "Prudence : d’après le [modèle de sécurité](https://jenny.flagdizero.com/docs/internals/security-model/), `python_exec` n’est pas un bac à sable, l’injection de prompt n’est pas résolue et les clés API sont stockées en clair.",
          "Alternatives : sur ordinateur, [nanobot](/fr/power-local-llm/nanobot-review) ou [OpenClaw](/fr/power-local-llm/openclaw-review) ; sur iPhone, [PhoneClaw](/fr/power-local-llm/phoneclaw-review)."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Qu’est-ce que Jenny ?",
        "content": [
          "**Jenny est une application Android avec Python intégré, qui fait tourner sur le téléphone la boucle de l’agent, une passerelle locale et l’interface.** Elle tient des carnets, propose des plans par étapes que vous validez et peut servir d’écran d’accueil.",
          "Le projet est publié sous le nom flagDiZero ; la politique de la version Play désigne Ludovico Ragno, à Rome, comme responsable du traitement."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où le trouver",
        "content": [
          "**La version gratuite est une APK signée sur GitHub ; le développeur ne propose pas de version iPhone.**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Version libre",
            "Détails": "[Télécharger l’APK](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest), Android 8.0 ou plus"
          },
          {
            "Élément": "Version boutique",
            "Détails": "[Google Play](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=fr), essai de 3 jours puis forfait mensuel"
          },
          {
            "Élément": "Site web",
            "Détails": "[jenny.flagdizero.com](https://jenny.flagdizero.com)"
          },
          {
            "Élément": "Confidentialité",
            "Détails": "[Version GitHub](https://jenny.flagdizero.com/privacy/) / [version Play](https://jenny.flagdizero.com/play/privacy/en/)"
          },
          {
            "Élément": "Code source",
            "Détails": "[GitHub](https://github.com/flagdizero/jenny-android-ai-agent), AGPL-3.0"
          },
          {
            "Élément": "Version",
            "Détails": "3.1.0, publiée le 18 décembre 2026"
          },
          {
            "Élément": "Dernière mise à jour",
            "Détails": "22 décembre 2026"
          }
        ],
        "note": "Android demande d’autoriser l’installation hors boutique. Le [guide d’installation](https://jenny.flagdizero.com/docs/start/install/) explique comment comparer l’empreinte SHA-256. Depuis la 2.0.0 ou antérieure, installez d’abord la 3.0.0."
      },
      "setup": {
        "id": "setup",
        "title": "Configurer Jenny",
        "content": [
          "**L’ordre suit les guides d’[installation](https://jenny.flagdizero.com/docs/start/install/) et de [premier lancement](https://jenny.flagdizero.com/docs/start/first-run/) du développeur.**"
        ],
        "numberedItems": [
          "Téléchargez l’APK depuis les [GitHub Releases](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest). Le fichier finissant par -play.apk ajoute seulement une sauvegarde facultative sur Google Drive.",
          "Comparez son empreinte SHA-256 avec celle de la page de version (`shasum -a 256` suivi du nom du fichier).",
          "Autorisez l’installation hors du Play Store puis installez le fichier.",
          "Ouvrez Jenny. Le premier démarrage est lent, le temps de décompresser l’environnement Python intégré ; les demandes de notifications et de position peuvent être refusées.",
          "Dans l’assistant, choisissez OpenAI Compatible ou Anthropic Compatible, puis saisissez un nom de fournisseur et une clé API. Les deux champs sont obligatoires ; pour votre serveur, renseignez la Base URL.",
          "Choisissez un modèle et touchez Launch : Jenny envoie une question d’essai avant d’enregistrer. L’association avec Telegram est facultative.",
          "Excluez Jenny de l’optimisation de la batterie, sinon rappels et tâches planifiées peuvent arriver en retard."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle pour Jenny",
        "content": [
          "**Le téléphone exécute l’agent ; le modèle tourne sur votre serveur ou chez un fournisseur.**"
        ],
        "items": [
          "**Android :** version 8.0 ou plus ; l’APK pèse environ 82 Mo.",
          "**Piloter d’autres applications :** exige Android 14 ou plus et une autorisation d’accessibilité.",
          "**Modèle :** aucun n’est fourni ; les besoins en mémoire et en carte graphique dépendent de la machine qui sert votre modèle."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux",
        "content": [
          "**Votre propre serveur fonctionne comme tout autre fournisseur compatible OpenAI, selon le [guide des modèles locaux](https://jenny.flagdizero.com/docs/reference/local-models/).**"
        ],
        "columns": [
          "Point",
          "Détail"
        ],
        "rows": [
          {
            "Point": "Serveurs cités",
            "Détail": "Ollama, LM Studio, vLLM, llama.cpp ou un autre serveur avec l’API Chat Completions d’OpenAI"
          },
          {
            "Point": "Adresse",
            "Détail": "Doit être joignable depuis le téléphone : même réseau, VPN ou Tailscale"
          },
          {
            "Point": "Chiffrement",
            "Détail": "Le développeur conseille HTTPS pour toute adresse hors du téléphone"
          },
          {
            "Point": "Qualité du modèle",
            "Détail": "Selon le développeur, les petits modèles peinent avec la boucle d’agent"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Bilan hebdomadaire.** Demandez une tâche récurrente, par exemple un résumé chaque lundi ; Jenny vous écrit quand elle s’exécute.",
          "**Votre mini-application.** Décrivez ce que vous voulez suivre, vos plantes par exemple, et l’agent crée une petite application.",
          "**Des notes au wiki.** Donnez-lui des articles, des notes ou des PDF et demandez des pages Markdown reliées."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Utiliser l’adresse http non chiffrée du serveur.** Le guide demande de placer HTTPS devant Ollama ou LM Studio avant de connecter le téléphone.",
          "**Saisir 10.0.2.2 sur un vrai téléphone.** Cette adresse ne fonctionne que dans l’émulateur Android.",
          "**Laisser l’optimisation de la batterie active.** D’après le guide de premier lancement, les tâches planifiées arrivent alors en retard ou pas du tout, écran éteint.",
          "**Passer à une version signée avec une autre clé.** Il faut désinstaller, ce qui efface les données ; exportez d’abord une sauvegarde."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctionnalités",
        "content": [
          "**Ces fonctions sont décrites par le développeur.**"
        ],
        "items": [
          "**Mémoire sur l’appareil.** Les notes sont écrites en Markdown et rangées en arrière-plan.",
          "**Planification.** Des tâches ponctuelles ou récurrentes peuvent vous écrire écran éteint.",
          "**Mini-applications.** Vous décrivez une petite application et l’agent la construit.",
          "**Contrôle du téléphone.** Il pilote d’autres applications après activation d’un service d’accessibilité ; il faut [Android 14 ou plus](https://jenny.flagdizero.com/docs/using/phone-use/).",
          "**Fournisseurs.** Points d’accès compatibles Anthropic et OpenAI, dont Ollama et LM Studio."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Ce qui quitte le téléphone",
        "content": [
          "**Selon la [page de confidentialité](https://jenny.flagdizero.com/privacy/), la version libre n’a ni compte ni serveur Jenny ; le fournisseur de modèle choisi reçoit toutefois messages, résultats d’outils et fichiers lus.** Si le partage de position est actif, votre dernière position part à chaque tour.",
          "Les recherches web vont vers Bing quand l’agent utilise cet outil, et l’application interroge GitHub chaque jour pour les mises à jour. Un serveur sur votre réseau garde le trafic du modèle chez vous ; Android n’autorise le HTTP non chiffré que vers le téléphone, d’où le conseil d’utiliser HTTPS."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du développeur."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui cela convient",
        "items": [
          "**Ceux qui ont un Android inutilisé** et veulent un agent allumé en permanence sous leur contrôle.",
          "**Les personnes à l’aise avec les clés API** ou un serveur de modèle.",
          "**Pas pour** qui exige une application auditée ou une installation en boutique sans abonnement."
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
            "Application": "[nanobot](/fr/power-local-llm/nanobot-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Projet d’origine pour ordinateurs et serveurs"
          },
          {
            "Application": "[OpenClaw](/fr/power-local-llm/openclaw-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Passerelle d’agents pour bureau et serveur"
          },
          {
            "Application": "[PhoneClaw](/fr/power-local-llm/phoneclaw-review)",
            "Plateformes": "iOS",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Agent iPhone avec modèles sur l’appareil"
          },
          {
            "Application": "[Pocketbot](/fr/power-local-llm/pocketbot-review)",
            "Plateformes": "iOS, iPadOS",
            "Prix / licence": "Freemium / code fermé",
            "Différence principale": "Chat local, pas un agent sur vos fichiers"
          }
        ],
        "note": "Données issues des fiches de l’annuaire."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Jenny est-elle payante ?",
            "a": "La version GitHub est gratuite. Un modèle hébergé est facturé par son fournisseur ; la version Play est vendue en forfait mensuel, au prix affiché en boutique."
          },
          {
            "q": "Puis-je passer de l’APK à la version Play ?",
            "a": "Pas directement : le guide précise que des versions signées avec une autre clé imposent une désinstallation qui efface les données. Exportez d’abord une sauvegarde."
          },
          {
            "q": "Existe-t-il un mode lanceur ?",
            "a": "Oui, elle peut devenir l’écran d’accueil, mais selon le développeur sans widgets, dossiers ni packs d’icônes."
          },
          {
            "q": "Peut-on y accéder depuis un ordinateur ?",
            "a": "Le développeur décrit un accès depuis vos appareils via Tailscale et une passerelle Telegram facultative, dont les messages transitent par Telegram."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Jenny est un projet ambitieux mené par une seule personne, qui documente ses limites avec une franchise rare. Pour choisir le modèle vous-même, regardez l’APK gratuite. Commencez sur un téléphone secondaire tant que vous ne maîtrisez pas ce qu’elle peut faire, et ne supposez pas que l’application de la boutique se comporte comme celle de GitHub."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Jenny](https://jenny.flagdizero.com)",
          "[Confidentialité, version GitHub](https://jenny.flagdizero.com/privacy/)",
          "[Confidentialité, version Play](https://jenny.flagdizero.com/play/privacy/en/)",
          "[Guide des modèles locaux](https://jenny.flagdizero.com/docs/reference/local-models/)",
          "[Modèle de sécurité](https://jenny.flagdizero.com/docs/internals/security-model/)",
          "[Guide d’installation](https://jenny.flagdizero.com/docs/start/install/)",
          "[Contrôle du téléphone](https://jenny.flagdizero.com/docs/using/phone-use/)",
          "[GitHub: README, FORK_BOUNDARY](https://github.com/flagdizero/jenny-android-ai-agent/blob/main/FORK_BOUNDARY.md)",
          "[GitHub: v3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0)",
          "[GitHub: issue #47](https://github.com/flagdizero/jenny-android-ai-agent/issues/47)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis nanobot](/fr/power-local-llm/nanobot-review)",
          "[Avis OpenClaw](/fr/power-local-llm/openclaw-review)",
          "[Avis Pocketbot](/fr/power-local-llm/pocketbot-review)",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Jennyレビュー：自分のモデルで動く無料AIエージェント",
    "seoTitle": "Jennyレビュー：自分のモデルで動く無料AIエージェント",
    "intro": "Jennyは記憶とファイルを端末内に保存するAndroid向けAIエージェントです。同じ名前のアプリが2種類あり、モデルを自分で選べるのは一方だけです。本稿は開発者のサイト、ドキュメント、プライバシーポリシー、リポジトリに基づきます。",
    "metaDescription": "Jennyレビュー：無料でオープンソースのAndroidエージェント。GitHubのAPKは自分のOllamaやLM Studioサーバーを使えます。設定手順、要件、注意点を紹介。",
    "twitterDescription": "Jennyレビュー：無料でオープンソースのAndroidエージェント。GitHubのAPKは自分のOllamaやLM Studioサーバーを使えます。設定手順、要件、注意点を紹介。",
    "audience": "自分のスマホで個人用AIエージェントを使いたく、どの版ならローカルに保てるか知りたいAndroidユーザー",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Jenny レビュー",
    "targetKeywords": [
      "Jenny アプリ",
      "Jenny AIエージェント Android",
      "Jenny APK",
      "Jenny ローカルモデル",
      "Jenny Ollama Android",
      "スマホ ローカルAI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Android"
    ],
    "leadAnswerBlock": "**Jennyは自分で動かすモデルを使えるAndroidエージェントです。[開発者のREADME](https://github.com/flagdizero/jenny-android-ai-agent#readme)によると、GitHubの無料APKを自分のOllamaやLM Studioサーバーにつなげば、モデルとの通信は自分のネットワーク内にとどまります。** オープンソース（AGPL-3.0）で、1人の開発者が作り、記憶は端末内のファイルに保存されます。同名のGoogle Playアプリは別のサブスクリプション製品です。",
    "quickAnswerTop": {
      "ja": {
        "question": "ローカルで使いたい場合、どちらを入れるべきですか？",
        "answer": "[GitHub Releases](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest)の署名付きAPKです。OllamaやLM Studioなど自分で動かすモデルサーバーにつなぐか、自分のAPIキーで外部プロバイダーを使います。",
        "bullets": [
          "Android 8以降、APKは約82 MBです。",
          "モデルは同梱されません。",
          "手動インストールで、署名はストアではなく開発者のものです。",
          "コードはAGPL-3.0、名称とマスコットは対象外です。"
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
        "label": "Jennyを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Jennyとは",
        "anchor": "what-is"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Jennyの設定手順",
        "anchor": "setup"
      },
      {
        "label": "Jennyの動作要件",
        "anchor": "hardware-requirements"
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
        "label": "主な機能",
        "anchor": "key-features"
      },
      {
        "label": "端末の外に出るデータ",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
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
            "text": "JennyはAndroid端末で動き、伝えたことを覚えて予定どおりに作業するアシスタントです。"
          },
          {
            "type": "plain-terms",
            "text": "アプリのファイルを入れてモデルにつなぎ、ひと続きの会話で使います。"
          }
        ],
        "items": [
          "保守状況：[v3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0)は2026年12月18日公開、最新コミットは2026年12月22日で、放置の警告は不要です。",
          "記憶は端末内のMarkdownファイルです。",
          "小さなアプリの作成、Python実行、リマインダーでの動作ができます。",
          "由来：nanobotをAndroid向けに絞ったフォークです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に確認した資料に基づきます。PromptQuorumはJennyをインストール・実行・計測していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Jennyを入れる前に",
        "content": "**手動インストールの前に確認したい4点です。**",
        "items": [
          "2つの版：[Play版のプライバシーポリシー](https://jenny.flagdizero.com/play/privacy/en/)によると、ストア版は開発者のサーバーと中継サービスを経て、データを保持しないモデル提供元へ要求を送ります。",
          "設定上の注意：[ローカルモデルの案内](https://jenny.flagdizero.com/docs/reference/local-models/)は、端末から自分のサーバーへTLSでつなぐ一連の流れを実機で検証していないと述べています。",
          "安全面：[セキュリティモデル](https://jenny.flagdizero.com/docs/internals/security-model/)によると`python_exec`はサンドボックスではなく、プロンプトインジェクションは未解決で、APIキーは平文保存です。",
          "代替候補：PCなら[nanobot](/ja/power-local-llm/nanobot-review)や[OpenClaw](/ja/power-local-llm/openclaw-review)、iPhoneなら[PhoneClaw](/ja/power-local-llm/phoneclaw-review)です。"
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Jennyとは",
        "content": [
          "**JennyはPythonを内蔵したAndroidアプリで、エージェント処理、ローカルゲートウェイ、画面を端末上で動かします。** ノートブックを持ち、承認制の手順プランを提案し、ホーム画面にすることもできます。",
          "プロジェクトはflagDiZero名義で公開され、Play版のポリシーはローマのLudovico Ragno氏を管理者としています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**無料版はGitHubの署名付きAPKで、開発者はiPhone版を提供していません。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "無料版",
            "内容": "[APKをダウンロード](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest)（Android 8.0以降）"
          },
          {
            "項目": "ストア版",
            "内容": "[Google Play](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=ja)：3日間の試用後に月額プラン"
          },
          {
            "項目": "公式サイト",
            "内容": "[jenny.flagdizero.com](https://jenny.flagdizero.com)"
          },
          {
            "項目": "プライバシー",
            "内容": "[GitHub版](https://jenny.flagdizero.com/privacy/) / [Play版](https://jenny.flagdizero.com/play/privacy/en/)"
          },
          {
            "項目": "ソースコード",
            "内容": "[GitHub](https://github.com/flagdizero/jenny-android-ai-agent)（AGPL-3.0）"
          },
          {
            "項目": "バージョン",
            "内容": "3.1.0（2026年12月18日公開）"
          },
          {
            "項目": "最終更新",
            "内容": "2026年12月22日"
          }
        ],
        "note": "ストア外インストールの許可が求められます。SHA-256の照合方法は[インストール案内](https://jenny.flagdizero.com/docs/start/install/)にあります。2.0.0以前からは先に3.0.0を入れてください。"
      },
      "setup": {
        "id": "setup",
        "title": "Jennyの設定手順",
        "content": [
          "**順番は開発者の[インストール](https://jenny.flagdizero.com/docs/start/install/)と[初回起動](https://jenny.flagdizero.com/docs/start/first-run/)の案内に沿っています。**"
        ],
        "numberedItems": [
          "[GitHub Releases](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest)からAPKをダウンロードします。-play.apkで終わるファイルは、任意のGoogle Driveバックアップが加わるだけです。",
          "SHA-256ハッシュをリリースページの値と照合します（`shasum -a 256`に続けてファイル名）。",
          "Playストア外からのインストールを許可して導入します。",
          "Jennyを開きます。内蔵Pythonを展開するため初回は時間がかかります。通知と位置情報の許可は拒否できます。",
          "ウィザードでOpenAI CompatibleかAnthropic Compatibleを選び、プロバイダー名とAPIキーを入力します。どちらも必須で、自分のサーバーを使う場合はBase URLを設定します。",
          "モデルを選んでLaunchを押すと、保存前に確認の質問が送られます。Telegram連携は任意です。",
          "電池の最適化からJennyを除外します。除外しないとリマインダーや予定した作業が遅れることがあります。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Jennyの動作要件",
        "content": [
          "**端末はエージェントを動かし、モデルは自分のサーバーか外部プロバイダーで動きます。**"
        ],
        "items": [
          "**Android：**8.0以降。APKは約82 MBです。",
          "**他のアプリの操作：**Android 14以降とユーザー補助の権限が必要です。",
          "**モデル：**同梱されないため、必要なメモリやGPUはモデルを提供するパソコン次第です。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "content": [
          "**[ローカルモデルの案内](https://jenny.flagdizero.com/docs/reference/local-models/)によると、自分のサーバーはほかのOpenAI互換プロバイダーと同じように扱えます。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "案内にあるサーバー",
            "内容": "Ollama、LM Studio、vLLM、llama.cpp、またはOpenAI Chat Completions APIに対応するサーバー"
          },
          {
            "項目": "アドレス",
            "内容": "端末から到達できること（同じネットワーク、VPN、Tailscale）"
          },
          {
            "項目": "暗号化",
            "内容": "開発者は、端末内以外のアドレスにはHTTPSを勧めています"
          },
          {
            "項目": "モデルの品質",
            "内容": "開発者は、小型モデルはエージェント処理が苦手だと述べています"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**週次のまとめ。**「毎週月曜に要約」のような定期作業を頼むと、実行時にJennyから連絡が来ます。",
          "**自分専用のミニアプリ。**植物の管理など記録したいことを伝えると、エージェントが小さなアプリを作ります。",
          "**メモをWikiに。**記事、メモ、PDFを渡し、相互リンクしたMarkdownページにまとめてもらいます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**暗号化していないhttpアドレスを使う。**案内では、端末から接続する前にOllamaやLM Studioの前段にHTTPSを置くよう勧めています。",
          "**実機で10.0.2.2を入力する。**このアドレスはAndroidエミュレーター内でのみ有効です。",
          "**電池の最適化を有効のままにする。**初回起動の案内によると、画面オフ時に予定の作業が遅れるか実行されません。",
          "**別の鍵で署名された版に切り替える。**アンインストールが必要でデータが消えるため、先にバックアップを書き出します。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": [
          "**以下は開発者の説明で、当サイトでは未検証です。**"
        ],
        "items": [
          "**端末内の記憶。** メモはMarkdownで書かれ、裏で整理されます。",
          "**予定実行。** 単発や繰り返しの作業が、画面オフでも通知します。",
          "**ミニアプリ。** チャットで説明するとエージェントが作ります。",
          "**端末操作。** ユーザー補助を有効にすると他のアプリを操作します。[Android 14以降](https://jenny.flagdizero.com/docs/using/phone-use/)が必要です。",
          "**接続先。** Anthropic形式とOpenAI互換の接続に対応し、OllamaやLM Studioも使えます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "端末の外に出るデータ",
        "content": [
          "**[プライバシーページ](https://jenny.flagdizero.com/privacy/)によると無料版にはJennyのアカウントもサーバーもありませんが、選んだ提供元にはメッセージ、ツール結果、読み込んだファイルが送られます。** 位置共有が有効なら、直近の位置も毎回送られます。",
          "検索ツール使用時はBingに検索語が送られ、更新確認のため毎日GitHubに接続します。自宅ネットワーク内のサーバーならモデル通信は家の中に留まります。Androidは平文HTTPを端末自身に限るため、他の宛先にはHTTPSが推奨されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これは開発者の説明です。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**余ったAndroid端末がある人**で、自分で管理する常時稼働エージェントが欲しい人。",
          "**APIキーや自前のモデルサーバー**を扱える人。",
          "**不向き：**監査済みアプリや、定期購入なしのストア導入が必要な人。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応環境",
          "料金 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[nanobot](/ja/power-local-llm/nanobot-review)",
            "対応環境": "Mac, Windows, Linux",
            "料金 / ライセンス": "無料 / MIT",
            "主な違い": "PC・サーバー向けの元プロジェクト"
          },
          {
            "アプリ": "[OpenClaw](/ja/power-local-llm/openclaw-review)",
            "対応環境": "Mac, Windows, Linux",
            "料金 / ライセンス": "無料 / MIT",
            "主な違い": "デスクトップ・サーバー向けエージェント基盤"
          },
          {
            "アプリ": "[PhoneClaw](/ja/power-local-llm/phoneclaw-review)",
            "対応環境": "iOS",
            "料金 / ライセンス": "無料 / Apache-2.0",
            "主な違い": "端末内モデル対応のiPhoneエージェント"
          },
          {
            "アプリ": "[Pocketbot](/ja/power-local-llm/pocketbot-review)",
            "対応環境": "iOS, iPadOS",
            "料金 / ライセンス": "フリーミアム / 非公開",
            "主な違い": "端末内チャットでファイル操作型ではない"
          }
        ],
        "note": "各アプリの掲載情報に基づきます。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Jennyは有料ですか？",
            "a": "GitHub版は無料です。外部モデルは提供元が課金し、Play版は月額プランで価格はストアに表示されます。"
          },
          {
            "q": "APKからPlay版へ移れますか？",
            "a": "そのままは無理です。署名が異なるためアンインストールが必要でデータは消えるので、先にバックアップしてください。"
          },
          {
            "q": "ランチャーとして使えますか？",
            "a": "ホームアプリに設定できますが、開発者によるとウィジェット、フォルダー、アイコンパックはありません。"
          },
          {
            "q": "PCから使えますか？",
            "a": "開発者はTailscale経由の自分の端末からの利用と、任意のTelegram連携（通信はTelegramを経由）を説明しています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "Jennyは1人で作る意欲的なプロジェクトで、限界を率直に公開しています。モデルを自分で選びたいなら無料APKが対象です。できることを把握するまではサブ端末で試し、ストア版がGitHub版と同じ動きだと考えないでください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Jenny公式サイト](https://jenny.flagdizero.com)",
          "[プライバシー（GitHub版）](https://jenny.flagdizero.com/privacy/)",
          "[プライバシー（Play版）](https://jenny.flagdizero.com/play/privacy/en/)",
          "[ローカルモデルの案内](https://jenny.flagdizero.com/docs/reference/local-models/)",
          "[セキュリティモデル](https://jenny.flagdizero.com/docs/internals/security-model/)",
          "[インストール案内](https://jenny.flagdizero.com/docs/start/install/)",
          "[端末操作の案内](https://jenny.flagdizero.com/docs/using/phone-use/)",
          "[GitHub: README, FORK_BOUNDARY](https://github.com/flagdizero/jenny-android-ai-agent/blob/main/FORK_BOUNDARY.md)",
          "[GitHub: v3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0)",
          "[GitHub: issue #47](https://github.com/flagdizero/jenny-android-ai-agent/issues/47)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[nanobotレビュー](/ja/power-local-llm/nanobot-review)",
          "[OpenClawレビュー](/ja/power-local-llm/openclaw-review)",
          "[Pocketbotレビュー](/ja/power-local-llm/pocketbot-review)",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Análise do Jenny: agente Android grátis com seu modelo",
    "seoTitle": "Análise do Jenny: agente Android grátis com seu modelo",
    "intro": "O Jenny é um agente de IA para Android que guarda memória e arquivos no celular. Há dois apps diferentes com esse nome, e só um deixa você escolher o modelo. Este review se baseia no site, na documentação, nas políticas de privacidade e no repositório do desenvolvedor.",
    "metaDescription": "Análise do Jenny: agente Android grátis e de código aberto. O APK do GitHub usa seu servidor Ollama ou LM Studio. Instalação, requisitos e riscos.",
    "twitterDescription": "Análise do Jenny: agente Android grátis e de código aberto. O APK do GitHub usa seu servidor Ollama ou LM Studio. Instalação, requisitos e riscos.",
    "audience": "Usuários de Android que querem um agente de IA pessoal no próprio celular e saber qual versão pode ficar local",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Jenny review",
    "targetKeywords": [
      "Jenny app Android",
      "agente de IA Android",
      "Jenny APK",
      "Jenny modelo local",
      "Jenny Ollama Android",
      "IA local no celular"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Android"
    ],
    "leadAnswerBlock": "**O Jenny é um agente para Android que pode funcionar com um modelo hospedado por você: aponte o APK grátis do GitHub para o seu servidor Ollama ou LM Studio e, segundo o [README do desenvolvedor](https://github.com/flagdizero/jenny-android-ai-agent#readme), o tráfego do modelo não sai da sua rede.** Ele tem código aberto (AGPL-3.0), é feito por um único desenvolvedor e guarda a memória em arquivos no celular; o app de mesmo nome no Google Play é outro produto, por assinatura.",
    "quickAnswerTop": {
      "pt": {
        "question": "Qual Jenny instalar para manter tudo local?",
        "answer": "O APK assinado das [GitHub Releases](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest). Você o conecta a um servidor de modelo seu, como Ollama ou LM Studio, ou usa um provedor hospedado com sua chave de API.",
        "bullets": [
          "Android 8 ou superior; o APK tem cerca de 82 MB.",
          "O app não traz nenhum modelo.",
          "A instalação é manual; a assinatura é do desenvolvedor, não de uma loja.",
          "Código sob AGPL-3.0; nome e mascote ficam de fora."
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
        "label": "Antes de instalar o Jenny",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Jenny?",
        "anchor": "what-is"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o Jenny",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware do Jenny",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos locais",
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
        "label": "Recursos",
        "anchor": "key-features"
      },
      {
        "label": "O que sai do celular",
        "anchor": "privacy"
      },
      {
        "label": "Para quem serve",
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
            "text": "O Jenny é um assistente no celular Android que lembra o que você diz e executa tarefas agendadas."
          },
          {
            "type": "plain-terms",
            "text": "Você instala um arquivo de app, liga a um modelo e mantém uma conversa contínua."
          }
        ],
        "items": [
          "Manutenção: a versão [v3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0) é de 18 de dezembro de 2026 e o último commit de 22 de dezembro de 2026; não há aviso de projeto parado.",
          "A memória são arquivos Markdown no celular.",
          "Ele cria pequenos apps, executa Python e age por lembretes.",
          "Origem: um fork do projeto nanobot voltado ao Android."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base em documentos lidos em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o Jenny."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Jenny",
        "content": "**Quatro pontos para resolver antes da instalação manual.**",
        "items": [
          "Duas versões: segundo a [política de privacidade do Play](https://jenny.flagdizero.com/play/privacy/en/), a versão da loja envia os pedidos pelo servidor do desenvolvedor e por um roteador a um provedor de modelo sem retenção de dados.",
          "Risco de configuração: o [guia de modelos locais](https://jenny.flagdizero.com/docs/reference/local-models/) diz que o caminho completo do celular ao seu servidor pela rede com TLS não foi verificado em um aparelho real.",
          "Cuidado: o [modelo de segurança](https://jenny.flagdizero.com/docs/internals/security-model/) informa que `python_exec` não é sandbox, que a injeção de prompt não está resolvida e que as chaves de API ficam em texto puro.",
          "Alternativas: no computador, [nanobot](/pt/power-local-llm/nanobot-review) ou [OpenClaw](/pt/power-local-llm/openclaw-review); no iPhone, [PhoneClaw](/pt/power-local-llm/phoneclaw-review)."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o Jenny?",
        "content": [
          "**O Jenny é um app Android com Python embutido que roda no celular o ciclo do agente, um gateway local e a interface.** Ele mantém cadernos, propõe planos em etapas que você aprova e pode ser a tela inicial.",
          "O projeto é publicado como flagDiZero; a política da versão do Play nomeia Ludovico Ragno, em Roma, como controlador dos dados."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**A versão grátis é um APK assinado no GitHub; o desenvolvedor não oferece versão para iPhone.**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Versão livre",
            "Detalhes": "[Baixar o APK](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest), Android 8.0 ou superior"
          },
          {
            "Item": "Versão loja",
            "Detalhes": "[Google Play](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=pt-BR), teste de 3 dias e plano mensal"
          },
          {
            "Item": "Site",
            "Detalhes": "[jenny.flagdizero.com](https://jenny.flagdizero.com)"
          },
          {
            "Item": "Privacidade",
            "Detalhes": "[Versão GitHub](https://jenny.flagdizero.com/privacy/) / [versão Play](https://jenny.flagdizero.com/play/privacy/en/)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[GitHub](https://github.com/flagdizero/jenny-android-ai-agent), AGPL-3.0"
          },
          {
            "Item": "Versão",
            "Detalhes": "3.1.0, lançada em 18 de dezembro de 2026"
          },
          {
            "Item": "Última atualização",
            "Detalhes": "22 de dezembro de 2026"
          }
        ],
        "note": "O Android pede permissão para instalar fora da loja. O [guia de instalação](https://jenny.flagdizero.com/docs/start/install/) explica como comparar o hash SHA-256. Vindo da 2.0.0 ou anterior, instale antes a 3.0.0."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Jenny",
        "content": [
          "**A ordem segue os guias de [instalação](https://jenny.flagdizero.com/docs/start/install/) e [primeira execução](https://jenny.flagdizero.com/docs/start/first-run/) do desenvolvedor.**"
        ],
        "numberedItems": [
          "Baixe o APK em [GitHub Releases](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest). O arquivo terminado em -play.apk só acrescenta um backup opcional no Google Drive.",
          "Compare o hash SHA-256 com o da página da versão (`shasum -a 256` e o nome do arquivo).",
          "Permita a instalação fora da Play Store e instale o arquivo.",
          "Abra o Jenny. A primeira inicialização é lenta porque o Python embutido é descompactado; você pode recusar as permissões de notificação e localização.",
          "No assistente, escolha OpenAI Compatible ou Anthropic Compatible e informe um nome de provedor e uma chave de API. Os dois campos são obrigatórios; para seu servidor, preencha a Base URL.",
          "Escolha um modelo e toque em Launch: o Jenny faz uma pergunta de verificação antes de salvar. Vincular o Telegram é opcional.",
          "Retire o Jenny da otimização de bateria, senão lembretes e tarefas agendadas podem atrasar."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware do Jenny",
        "content": [
          "**O celular executa o agente; o modelo roda no seu servidor ou em um provedor.**"
        ],
        "items": [
          "**Android:** 8.0 ou superior; o APK tem cerca de 82 MB.",
          "**Operar outros apps:** exige Android 14 ou superior e uma permissão de acessibilidade.",
          "**Modelo:** nenhum vem incluído, então a memória e a placa necessárias dependem da máquina que serve o seu modelo."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais",
        "content": [
          "**Seu próprio servidor funciona como qualquer provedor compatível com OpenAI, segundo o [guia de modelos locais](https://jenny.flagdizero.com/docs/reference/local-models/).**"
        ],
        "columns": [
          "Item",
          "Detalhe"
        ],
        "rows": [
          {
            "Item": "Servidores citados",
            "Detalhe": "Ollama, LM Studio, vLLM, llama.cpp ou outro servidor com a API Chat Completions da OpenAI"
          },
          {
            "Item": "Endereço",
            "Detalhe": "Precisa ser acessível pelo celular: mesma rede, VPN ou Tailscale"
          },
          {
            "Item": "Criptografia",
            "Detalhe": "O desenvolvedor recomenda HTTPS para todo endereço fora do próprio celular"
          },
          {
            "Item": "Qualidade do modelo",
            "Detalhe": "Segundo o desenvolvedor, modelos pequenos têm dificuldade com o ciclo de agente"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Resumo semanal.** Peça uma tarefa recorrente, como um resumo toda segunda; o Jenny avisa quando ela roda.",
          "**Seu próprio mini-app.** Descreva o que quer acompanhar, como suas plantas, e o agente cria um pequeno app.",
          "**Notas viram wiki.** Envie artigos, notas ou PDFs e peça páginas Markdown interligadas."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Usar o endereço http sem criptografia do servidor.** O guia manda colocar HTTPS na frente do Ollama ou LM Studio antes de conectar o celular.",
          "**Digitar 10.0.2.2 em um celular real.** Esse endereço só funciona no emulador do Android.",
          "**Deixar a otimização de bateria ligada.** Segundo o guia de primeira execução, as tarefas agendadas atrasam ou não chegam com a tela apagada.",
          "**Trocar para uma versão assinada com outra chave.** É preciso desinstalar, o que apaga os dados; exporte um backup antes."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": [
          "**Estes recursos são descritos pelo desenvolvedor.**"
        ],
        "items": [
          "**Memória no aparelho.** As notas são escritas em Markdown e organizadas em segundo plano.",
          "**Agendamento.** Tarefas únicas ou recorrentes podem escrever para você com a tela apagada.",
          "**Miniapps.** Você descreve um app pequeno no chat e o agente o cria.",
          "**Uso do celular.** Opera outros apps depois de ativar um serviço de acessibilidade; exige [Android 14 ou superior](https://jenny.flagdizero.com/docs/using/phone-use/).",
          "**Provedores.** Endpoints compatíveis com Anthropic e OpenAI, incluindo Ollama e LM Studio."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "O que sai do celular",
        "content": [
          "**Segundo a [página de privacidade](https://jenny.flagdizero.com/privacy/), a versão livre não tem conta nem servidor do Jenny; mesmo assim o provedor escolhido recebe mensagens, resultados de ferramentas e arquivos lidos.** Com a localização compartilhada, a última posição vai em todo turno.",
          "Buscas na web vão para o Bing quando o agente usa a ferramenta, e o app consulta o GitHub diariamente por atualizações. Um servidor na sua rede mantém em casa o tráfego do modelo; o Android só permite HTTP sem criptografia para o próprio celular, por isso o desenvolvedor recomenda HTTPS."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Quem tem um Android sobrando** e quer um agente sempre ligado sob seu controle.",
          "**Pessoas à vontade com chaves de API** ou com um servidor de modelo.",
          "**Não é para** quem precisa de app auditado ou de instalação pela loja sem assinatura."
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
            "App": "[nanobot](/pt/power-local-llm/nanobot-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Projeto original para computadores e servidores"
          },
          {
            "App": "[OpenClaw](/pt/power-local-llm/openclaw-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Gateway de agentes para desktop e servidor"
          },
          {
            "App": "[PhoneClaw](/pt/power-local-llm/phoneclaw-review)",
            "Plataformas": "iOS",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Agente para iPhone com modelos no aparelho"
          },
          {
            "App": "[Pocketbot](/pt/power-local-llm/pocketbot-review)",
            "Plataformas": "iOS, iPadOS",
            "Preço / licença": "Freemium / código fechado",
            "Principal diferença": "Chat no aparelho, não um agente de arquivos"
          }
        ],
        "note": "Dados das fichas de cada app no diretório."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Jenny custa algo?",
            "a": "A versão do GitHub é grátis. Um modelo hospedado é cobrado pelo provedor; a do Play é vendida como plano mensal, com preço mostrado na loja."
          },
          {
            "q": "Dá para passar do APK para a versão do Play?",
            "a": "Não direto: o guia diz que compilações com outra chave exigem desinstalar, o que apaga os dados. Exporte um backup antes."
          },
          {
            "q": "Há modo launcher?",
            "a": "Sim, ele pode ser o app inicial, mas segundo o desenvolvedor sem widgets, pastas ou pacotes de ícones."
          },
          {
            "q": "Posso acessar pelo computador?",
            "a": "O desenvolvedor descreve o acesso pelos seus aparelhos via Tailscale e uma ponte opcional do Telegram, cujas mensagens passam pelo Telegram."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Jenny é um projeto ambicioso de uma só pessoa que documenta seus limites com rara franqueza. Para escolher o modelo, olhe o APK grátis. Comece em um celular reserva até saber o que ele pode fazer e não presuma que o app da loja se comporte como o do GitHub."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Jenny](https://jenny.flagdizero.com)",
          "[Privacidade, versão GitHub](https://jenny.flagdizero.com/privacy/)",
          "[Privacidade, versão Play](https://jenny.flagdizero.com/play/privacy/en/)",
          "[Guia de modelos locais](https://jenny.flagdizero.com/docs/reference/local-models/)",
          "[Modelo de segurança](https://jenny.flagdizero.com/docs/internals/security-model/)",
          "[Guia de instalação](https://jenny.flagdizero.com/docs/start/install/)",
          "[Uso do celular](https://jenny.flagdizero.com/docs/using/phone-use/)",
          "[GitHub: README, FORK_BOUNDARY](https://github.com/flagdizero/jenny-android-ai-agent/blob/main/FORK_BOUNDARY.md)",
          "[GitHub: v3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0)",
          "[GitHub: issue #47](https://github.com/flagdizero/jenny-android-ai-agent/issues/47)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Review do nanobot](/pt/power-local-llm/nanobot-review)",
          "[Review do OpenClaw](/pt/power-local-llm/openclaw-review)",
          "[Review do Pocketbot](/pt/power-local-llm/pocketbot-review)",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "مراجعة Jenny: وكيل أندرويد مجاني يعمل بنموذجك",
    "seoTitle": "مراجعة Jenny: وكيل أندرويد مجاني يعمل بنموذجك",
    "intro": "Jenny وكيل ذكاء اصطناعي لنظام Android يحفظ ذاكرته وملفاته على الهاتف. يوجد تطبيقان مختلفان بهذا الاسم، وواحد فقط يتيح لك اختيار النموذج. تستند هذه المراجعة إلى موقع المطوّر ووثائقه وسياسات الخصوصية ومستودع الشيفرة.",
    "metaDescription": "مراجعة Jenny: وكيل أندرويد مجاني مفتوح المصدر. يتصل ملف APK من GitHub بخادم Ollama أو LM Studio الخاص بك. خطوات الإعداد والمتطلبات والمخاطر.",
    "twitterDescription": "مراجعة Jenny: وكيل أندرويد مجاني مفتوح المصدر. يتصل ملف APK من GitHub بخادم Ollama أو LM Studio الخاص بك. خطوات الإعداد والمتطلبات والمخاطر.",
    "audience": "مستخدمو Android الذين يريدون وكيلًا شخصيًا على هواتفهم ومعرفة أي نسخة يمكن إبقاؤها محلية",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Jenny",
    "targetKeywords": [
      "تطبيق Jenny",
      "وكيل ذكاء اصطناعي Android",
      "Jenny APK",
      "Jenny نموذج محلي",
      "Jenny Ollama",
      "الذكاء الاصطناعي المحلي على الهاتف"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Android"
    ],
    "leadAnswerBlock": "**Jenny وكيل لنظام أندرويد يمكنه العمل بنموذج تستضيفه بنفسك: وجّه ملف APK المجاني من GitHub إلى خادم Ollama أو LM Studio لديك، وعندها تبقى حركة النموذج داخل شبكتك وفق [ملف README للمطوّر](https://github.com/flagdizero/jenny-android-ai-agent#readme).** التطبيق مفتوح المصدر (AGPL-3.0) من عمل مطوّر واحد ويحفظ ذاكرته في ملفات على الهاتف؛ أما التطبيق الذي يحمل الاسم نفسه على Google Play فمنتج منفصل باشتراك.",
    "quickAnswerTop": {
      "ar": {
        "question": "أي نسخة أثبّت إذا أردت البقاء محليًا؟",
        "answer": "ملف APK الموقّع من [GitHub Releases](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest). تربطه بخادم نماذج تشغّله بنفسك مثل Ollama أو LM Studio، أو بمزوّد مستضاف بمفتاح API الخاص بك.",
        "bullets": [
          "يتطلب Android 8 أو أحدث؛ حجم الملف نحو 82 MB.",
          "لا يأتي التطبيق بأي نموذج.",
          "التثبيت يدوي، والتوقيع من المطوّر لا من متجر.",
          "الشيفرة برخصة AGPL-3.0، ولا يشمل ذلك الاسم والشخصية."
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
        "label": "قبل تثبيت Jenny",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Jenny؟",
        "anchor": "what-is"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "طريقة إعداد Jenny",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد لتشغيل Jenny",
        "anchor": "hardware-requirements"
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
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "ما الذي يغادر الهاتف",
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
            "text": "Jenny مساعد على هاتف Android يتذكر ما تقوله وينفّذ مهامًا مجدولة."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت ملف التطبيق وتمنحه الوصول إلى نموذج وتتابع محادثة واحدة مستمرة."
          }
        ],
        "items": [
          "الصيانة: الإصدار [v3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0) بتاريخ 18 ديسمبر 2026 وآخر commit بتاريخ 22 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.",
          "الذاكرة ملفات Markdown على الهاتف.",
          "يمكنه إنشاء تطبيقات صغيرة وتشغيل Python والعمل وفق التذكيرات.",
          "الأصل: تفرّع من مشروع nanobot مخصّص لنظام Android."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى وثائق قُرئت في 25 ديسمبر 2026. لم تقم PromptQuorum بتثبيت Jenny أو تشغيله أو قياسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Jenny",
        "content": "**أربع نقاط يجدر حسمها قبل التثبيت اليدوي.**",
        "items": [
          "نسختان: وفق [سياسة خصوصية Play](https://jenny.flagdizero.com/play/privacy/en/) تمرر نسخة المتجر الطلبات عبر خادم المطوّر وخدمة توجيه إلى مزوّد نماذج لا يحتفظ بالبيانات.",
          "مخاطرة في الإعداد: يذكر [دليل النماذج المحلية](https://jenny.flagdizero.com/docs/reference/local-models/) أن المسار الكامل من الهاتف إلى خادمك عبر الشبكة مع TLS لم يُتحقق منه على جهاز حقيقي.",
          "احذر: يوضّح [نموذج الأمان](https://jenny.flagdizero.com/docs/internals/security-model/) أن `python_exec` ليس بيئة معزولة، وأن حقن التعليمات لم يُحل، وأن مفاتيح API تُحفظ نصًا واضحًا.",
          "البدائل: على الحاسوب [nanobot](/ar/power-local-llm/nanobot-review) أو [OpenClaw](/ar/power-local-llm/openclaw-review)، وعلى iPhone ‏[PhoneClaw](/ar/power-local-llm/phoneclaw-review)."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو Jenny؟",
        "content": [
          "**Jenny تطبيق Android يضم بيئة Python ويشغّل على الهاتف حلقة الوكيل وبوابة محلية والواجهة.** يحتفظ بدفاتر، ويقترح خططًا على خطوات توافق عليها، ويمكن جعله الشاشة الرئيسية.",
          "يُنشر المشروع باسم flagDiZero، وتسمّي سياسة نسخة Play ‏Ludovico Ragno في روما مسؤولًا عن البيانات."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**النسخة المجانية ملف APK موقّع على GitHub، ولا يقدّم المطوّر نسخة لهاتف iPhone.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "النسخة المجانية",
            "التفاصيل": "[تنزيل APK](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest)، ‏Android 8.0 أو أحدث"
          },
          {
            "البند": "نسخة المتجر",
            "التفاصيل": "[Google Play](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=ar)، تجربة 3 أيام ثم خطة شهرية"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[jenny.flagdizero.com](https://jenny.flagdizero.com)"
          },
          {
            "البند": "الخصوصية",
            "التفاصيل": "[نسخة GitHub](https://jenny.flagdizero.com/privacy/) / [نسخة Play](https://jenny.flagdizero.com/play/privacy/en/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[GitHub](https://github.com/flagdizero/jenny-android-ai-agent)، ‏AGPL-3.0"
          },
          {
            "البند": "الإصدار",
            "التفاصيل": "3.1.0، صدر في 18 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "التفاصيل": "22 ديسمبر 2026"
          }
        ],
        "note": "يطلب Android السماح بالتثبيت من خارج المتجر. يشرح [دليل التثبيت](https://jenny.flagdizero.com/docs/start/install/) مقارنة بصمة SHA-256. من الإصدار 2.0.0 أو أقدم ثبّت 3.0.0 أولًا."
      },
      "setup": {
        "id": "setup",
        "title": "طريقة إعداد Jenny",
        "content": [
          "**الترتيب مأخوذ من دليلي المطوّر [للتثبيت](https://jenny.flagdizero.com/docs/start/install/) و[للتشغيل الأول](https://jenny.flagdizero.com/docs/start/first-run/).**"
        ],
        "numberedItems": [
          "نزّل ملف APK من [GitHub Releases](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest). الملف المنتهي بـ ‎-play.apk يضيف فقط نسخًا احتياطيًا اختياريًا إلى Google Drive.",
          "طابق بصمة SHA-256 مع القيمة المنشورة في صفحة الإصدار (`shasum -a 256` يتبعها اسم الملف).",
          "اسمح بالتثبيت من خارج متجر Play ثم ثبّت الملف.",
          "افتح Jenny. التشغيل الأول بطيء لأن بيئة Python المدمجة تُفكّ؛ ويمكنك رفض إذني الإشعارات والموقع.",
          "في معالج الإعداد اختر OpenAI Compatible أو Anthropic Compatible ثم أدخل اسم المزوّد ومفتاح API. الحقلان إلزاميان؛ ولخادمك الخاص حدّد Base URL.",
          "اختر نموذجًا واضغط Launch: يرسل Jenny سؤال تحقّق قبل حفظ أي شيء. ربط Telegram اختياري.",
          "استثنِ Jenny من تحسين البطارية وإلا فقد تتأخر التذكيرات والمهام المجدولة."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد لتشغيل Jenny",
        "content": [
          "**الهاتف يشغّل الوكيل، أما النموذج فيعمل على خادمك أو لدى مزوّد.**"
        ],
        "items": [
          "**أندرويد:** الإصدار 8.0 أو أحدث؛ وحجم ملف APK نحو 82 ميغابايت.",
          "**التحكم بتطبيقات أخرى:** يتطلب أندرويد 14 أو أحدث وإذن إمكانية الوصول.",
          "**النموذج:** لا يأتي مع التطبيق، لذا تتوقف حاجة الذاكرة وبطاقة الرسوميات على الحاسوب الذي يقدّم نموذجك."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "content": [
          "**يعمل خادمك الخاص مثل أي مزوّد متوافق مع OpenAI، وفق [دليل النماذج المحلية](https://jenny.flagdizero.com/docs/reference/local-models/).**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "الخوادم المذكورة",
            "التفاصيل": "Ollama أو LM Studio أو vLLM أو llama.cpp أو خادم آخر يدعم واجهة OpenAI Chat Completions"
          },
          {
            "البند": "العنوان",
            "التفاصيل": "يجب أن يصل إليه الهاتف: الشبكة نفسها أو VPN أو Tailscale"
          },
          {
            "البند": "التشفير",
            "التفاصيل": "ينصح المطوّر باستخدام HTTPS لكل عنوان خارج الهاتف نفسه"
          },
          {
            "البند": "جودة النموذج",
            "التفاصيل": "يقول المطوّر إن النماذج الصغيرة تتعثر في حلقة الوكيل"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**ملخص أسبوعي.** اطلب مهمة متكررة، مثل تلخيص كل يوم اثنين؛ ويراسلك Jenny عند تنفيذها.",
          "**تطبيق صغير خاص بك.** صف ما تريد متابعته، كنباتاتك مثلًا، فيبني الوكيل تطبيقًا صغيرًا له.",
          "**من الملاحظات إلى ويكي.** زوّده بمقالات أو ملاحظات أو ملفات PDF واطلب صفحات Markdown مترابطة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**استخدام عنوان http غير المشفّر للخادم.** يوصي الدليل بوضع HTTPS أمام Ollama أو LM Studio قبل اتصال الهاتف.",
          "**إدخال 10.0.2.2 على هاتف حقيقي.** هذا العنوان لا يعمل إلا داخل محاكي أندرويد.",
          "**ترك تحسين البطارية مفعّلًا.** وفق دليل التشغيل الأول تتأخر المهام المجدولة أو لا تُنفَّذ والشاشة مطفأة.",
          "**الانتقال إلى نسخة موقّعة بمفتاح آخر.** يتطلب ذلك إلغاء التثبيت فتُمحى البيانات؛ صدّر نسخة احتياطية أولًا."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": [
          "**هذه هي الميزات كما يصفها المطوّر.**"
        ],
        "items": [
          "**ذاكرة على الجهاز.** تُكتب الملاحظات بصيغة Markdown وتُرتَّب في الخلفية.",
          "**الجدولة.** مهام لمرة واحدة أو متكررة تراسلك والشاشة مطفأة.",
          "**تطبيقات مصغّرة.** تصف تطبيقًا صغيرًا في المحادثة فيبنيه الوكيل.",
          "**التحكم بالهاتف.** يشغّل تطبيقات أخرى بعد تفعيل خدمة إمكانية الوصول، ويتطلب [Android 14 أو أحدث](https://jenny.flagdizero.com/docs/using/phone-use/).",
          "**المزوّدون.** نقاط اتصال متوافقة مع Anthropic وOpenAI، ومنها Ollama وLM Studio."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "ما الذي يغادر الهاتف",
        "content": [
          "**وفق [صفحة الخصوصية](https://jenny.flagdizero.com/privacy/) لا حساب ولا خادم لـ Jenny في النسخة المجانية، لكن مزوّد النموذج المختار يتلقى الرسائل ونتائج الأدوات والملفات المقروءة.** وإذا فعّلت مشاركة الموقع أُرسل آخر موقع مع كل طلب.",
          "تذهب عمليات البحث إلى Bing عند استخدام أداة البحث، ويتصل التطبيق يوميًا بـ GitHub للتحقق من التحديثات. خادم على شبكتك يُبقي حركة النموذج في المنزل؛ ولا يسمح Android بـ HTTP غير المشفّر إلا إلى الهاتف نفسه، لذا ينصح المطوّر بـ HTTPS."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**من لديه هاتف Android إضافي** ويريد وكيلًا يعمل دائمًا تحت سيطرته.",
          "**من يجيد التعامل مع مفاتيح API** أو تشغيل خادم نماذج.",
          "**لا يناسب** من يحتاج تطبيقًا مدققًا أو تثبيتًا من المتجر بلا اشتراك."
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
            "التطبيق": "[nanobot](/ar/power-local-llm/nanobot-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "المشروع الأصلي للحواسيب والخوادم"
          },
          {
            "التطبيق": "[OpenClaw](/ar/power-local-llm/openclaw-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "بوابة وكلاء لسطح المكتب والخادم"
          },
          {
            "التطبيق": "[PhoneClaw](/ar/power-local-llm/phoneclaw-review)",
            "المنصات": "iOS",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأساسي": "وكيل iPhone بنماذج على الجهاز"
          },
          {
            "التطبيق": "[Pocketbot](/ar/power-local-llm/pocketbot-review)",
            "المنصات": "iOS, iPadOS",
            "السعر / الترخيص": "مجاني جزئيًا / مغلق المصدر",
            "الفرق الأساسي": "محادثة على الجهاز لا وكيل على ملفاتك"
          }
        ],
        "note": "البيانات من صفحة كل تطبيق في الدليل."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل لـ Jenny تكلفة؟",
            "a": "نسخة GitHub مجانية. يفوتر مزوّد النموذج المستضاف استخدامه، ونسخة Play خطة شهرية يظهر سعرها في المتجر."
          },
          {
            "q": "هل يمكن الانتقال من APK إلى نسخة Play؟",
            "a": "ليس مباشرة: يذكر الدليل أن النسخ الموقّعة بمفتاح آخر تتطلب إلغاء التثبيت ومحو البيانات، فصدّر نسخة احتياطية أولًا."
          },
          {
            "q": "هل يعمل كمشغّل للشاشة الرئيسية؟",
            "a": "نعم، لكنه حسب المطوّر بلا عناصر واجهة ولا مجلدات ولا حزم أيقونات."
          },
          {
            "q": "هل أصل إليه من الحاسوب؟",
            "a": "يصف المطوّر الوصول من أجهزتك عبر Tailscale، وجسر Telegram اختياري تمر رسائله عبر Telegram."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "Jenny مشروع طموح لشخص واحد يوثّق حدوده بصراحة غير معتادة. إن أردت اختيار النموذج بنفسك فانظر إلى ملف APK المجاني. ابدأ على هاتف احتياطي حتى تعرف ما يستطيع فعله، ولا تفترض أن تطبيق المتجر يتصرف مثل نسخة GitHub."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Jenny](https://jenny.flagdizero.com)",
          "[الخصوصية، نسخة GitHub](https://jenny.flagdizero.com/privacy/)",
          "[الخصوصية، نسخة Play](https://jenny.flagdizero.com/play/privacy/en/)",
          "[دليل النماذج المحلية](https://jenny.flagdizero.com/docs/reference/local-models/)",
          "[نموذج الأمان](https://jenny.flagdizero.com/docs/internals/security-model/)",
          "[دليل التثبيت](https://jenny.flagdizero.com/docs/start/install/)",
          "[التحكم بالهاتف](https://jenny.flagdizero.com/docs/using/phone-use/)",
          "[GitHub: README, FORK_BOUNDARY](https://github.com/flagdizero/jenny-android-ai-agent/blob/main/FORK_BOUNDARY.md)",
          "[GitHub: v3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0)",
          "[GitHub: issue #47](https://github.com/flagdizero/jenny-android-ai-agent/issues/47)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة nanobot](/ar/power-local-llm/nanobot-review)",
          "[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review)",
          "[مراجعة Pocketbot](/ar/power-local-llm/pocketbot-review)",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Jenny 评测：可接入自有模型的免费 Android 智能体",
    "seoTitle": "Jenny 评测：可接入自有模型的免费 Android 智能体",
    "intro": "Jenny 是一款把记忆和文件保存在手机上的 Android AI 智能体。同一名称下有两款不同的应用，只有一款允许你自选模型。本文依据开发者的网站、文档、隐私政策和代码仓库。",
    "metaDescription": "Jenny 评测：免费开源的 Android 智能体，GitHub 版 APK 可连接你自己的 Ollama 或 LM Studio 服务器。本文介绍安装步骤、硬件要求、使用示例与风险。",
    "twitterDescription": "Jenny 评测：免费开源的 Android 智能体，GitHub 版 APK 可连接你自己的 Ollama 或 LM Studio 服务器。本文介绍安装步骤、硬件要求、使用示例与风险。",
    "audience": "想在自己手机上运行个人 AI 智能体、并想知道哪个版本能保持本地的 Android 用户",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Jenny 评测",
    "targetKeywords": [
      "Jenny 应用",
      "Android AI 智能体",
      "Jenny APK",
      "Jenny 本地模型",
      "Jenny Ollama",
      "手机本地 AI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Android"
    ],
    "leadAnswerBlock": "**Jenny 是一款可以使用你自己部署的模型的 Android 智能体：据[开发者的 README](https://github.com/flagdizero/jenny-android-ai-agent#readme)，把 GitHub 上的免费 APK 指向你的 Ollama 或 LM Studio 服务器，模型流量就只在你的网络内。** 它开源（AGPL-3.0），由一名开发者制作，记忆以文件形式保存在手机上；Google Play 上的同名应用是另一款订阅产品。",
    "quickAnswerTop": {
      "zh": {
        "question": "想保持本地，应该装哪个？",
        "answer": "安装 [GitHub Releases](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest) 上的签名 APK。让它连接你自己运行的模型服务器（如 Ollama 或 LM Studio），或用你自己的 API 密钥接入托管服务商。",
        "bullets": [
          "需要 Android 8 及以上，APK 约 82 MB。",
          "应用不内置模型。",
          "需手动安装，签名来自开发者而非应用商店。",
          "代码采用 AGPL-3.0，名称和吉祥物除外。"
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
        "label": "安装 Jenny 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Jenny 是什么？",
        "anchor": "what-is"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何设置 Jenny",
        "anchor": "setup"
      },
      {
        "label": "Jenny 硬件要求",
        "anchor": "hardware-requirements"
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
        "label": "主要功能",
        "anchor": "key-features"
      },
      {
        "label": "哪些数据会离开手机",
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
            "text": "Jenny 是运行在 Android 手机上的助手，能记住你说过的事并按计划执行任务。"
          },
          {
            "type": "plain-terms",
            "text": "安装应用文件，接入一个模型，然后在一个持续的对话中使用。"
          }
        ],
        "items": [
          "维护情况：[v3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0) 发布于 2026年12月18日，最新提交为 2026年12月22日，无需停更警告。",
          "记忆以 Markdown 文件保存在手机上。",
          "可编写小应用、运行 Python、按提醒行动。",
          "来源：nanobot 项目面向 Android 的分支。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2026年12月25日查阅的资料。PromptQuorum 未安装、运行或测量 Jenny。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Jenny 之前",
        "content": "**手动安装前应先弄清四点。**",
        "items": [
          "两个版本：据 [Play 版隐私政策](https://jenny.flagdizero.com/play/privacy/en/)，商店版经开发者服务器和路由服务，把请求发给不保留数据的模型提供方。",
          "配置风险：[本地模型指南](https://jenny.flagdizero.com/docs/reference/local-models/)称，从手机经网络并使用 TLS 连接自建服务器的完整流程尚未在真机上验证。",
          "注意：[安全模型](https://jenny.flagdizero.com/docs/internals/security-model/)说明 `python_exec` 不是沙箱，提示注入问题未解决，API 密钥以明文保存。",
          "替代方案：电脑上可选 [nanobot](/zh/power-local-llm/nanobot-review) 或 [OpenClaw](/zh/power-local-llm/openclaw-review)，iPhone 上可选 [PhoneClaw](/zh/power-local-llm/phoneclaw-review)。"
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Jenny 是什么？",
        "content": [
          "**Jenny 是内置 Python 运行时的 Android 应用，在手机上运行智能体循环、本地网关和界面。** 它能维护笔记本、提出需你批准的分步计划，也可设为主屏幕。",
          "项目以 flagDiZero 名义发布；Play 版隐私政策指明数据控制者是罗马的 Ludovico Ragno。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**免费版以签名 APK 形式在 GitHub 发布，开发者未提供 iPhone 版。**"
        ],
        "columns": [
          "项目",
          "详情"
        ],
        "rows": [
          {
            "项目": "免费版",
            "详情": "[下载 APK](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest)，Android 8.0 及以上"
          },
          {
            "项目": "商店版",
            "详情": "[Google Play](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=zh-CN)，试用 3 天后按月订阅"
          },
          {
            "项目": "官网",
            "详情": "[jenny.flagdizero.com](https://jenny.flagdizero.com)"
          },
          {
            "项目": "隐私政策",
            "详情": "[GitHub 版](https://jenny.flagdizero.com/privacy/) / [Play 版](https://jenny.flagdizero.com/play/privacy/en/)"
          },
          {
            "项目": "源代码",
            "详情": "[GitHub](https://github.com/flagdizero/jenny-android-ai-agent)，AGPL-3.0"
          },
          {
            "项目": "版本",
            "详情": "3.1.0，2026年12月18日发布"
          },
          {
            "项目": "最近更新",
            "详情": "2026年12月22日"
          }
        ],
        "note": "Android 会要求允许从商店外安装。[安装指南](https://jenny.flagdizero.com/docs/start/install/)说明如何核对 SHA-256。从 2.0.0 或更早版本升级需先装 3.0.0。"
      },
      "setup": {
        "id": "setup",
        "title": "如何设置 Jenny",
        "content": [
          "**顺序依照开发者的[安装指南](https://jenny.flagdizero.com/docs/start/install/)和[首次启动指南](https://jenny.flagdizero.com/docs/start/first-run/)。**"
        ],
        "numberedItems": [
          "从 [GitHub Releases](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest) 下载 APK。以 -play.apk 结尾的文件只是多了可选的 Google Drive 备份。",
          "将 SHA-256 哈希与发布页的值核对（`shasum -a 256` 加文件名）。",
          "允许安装 Play 商店以外的应用，然后安装。",
          "打开 Jenny。首次启动需要解压内置 Python 运行环境，会比较慢；通知和位置权限可以拒绝。",
          "在向导中选择 OpenAI Compatible 或 Anthropic Compatible，填写提供方名称和 API 密钥，两项都必填；使用自己的服务器时填写 Base URL。",
          "选择模型并点击 Launch：Jenny 会先发送一个测试问题再保存设置。绑定 Telegram 是可选的。",
          "将 Jenny 排除在电池优化之外，否则提醒和定时任务可能延迟。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Jenny 硬件要求",
        "content": [
          "**手机运行智能体，模型运行在你的服务器或服务商处。**"
        ],
        "items": [
          "**Android：**8.0 及以上；APK 约 82 MB。",
          "**操作其他应用：**需要 Android 14 及以上和无障碍权限。",
          "**模型：**不附带模型，因此内存和显卡需求取决于运行模型的那台电脑。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "content": [
          "**据[本地模型指南](https://jenny.flagdizero.com/docs/reference/local-models/)，自建服务器与其他 OpenAI 兼容提供方用法相同。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "指南提到的服务器",
            "说明": "Ollama、LM Studio、vLLM、llama.cpp 或其他支持 OpenAI Chat Completions API 的服务器"
          },
          {
            "项目": "地址",
            "说明": "必须能从手机访问：同一网络、VPN 或 Tailscale"
          },
          {
            "项目": "加密",
            "说明": "开发者建议：只要地址不在手机本机，就使用 HTTPS"
          },
          {
            "项目": "模型质量",
            "说明": "开发者称小模型难以胜任智能体循环"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**每周总结。**设定一个重复任务，例如每周一总结本周；任务运行时 Jenny 会主动发消息。",
          "**自制小应用。**说出想记录的内容，比如家里的植物，智能体会为它做一个小应用。",
          "**笔记变维基。**把文章、笔记或 PDF 交给它，让它整理成互相链接的 Markdown 页面。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**直接使用服务器未加密的 http 地址。**指南建议手机连接前先在 Ollama 或 LM Studio 前面加上 HTTPS。",
          "**在真机上填写 10.0.2.2。**该地址只在 Android 模拟器中有效。",
          "**保留电池优化。**首次启动指南称，熄屏时定时任务会延迟甚至不执行。",
          "**换装用其他密钥签名的版本。**必须先卸载，数据会被清除；请先导出备份。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": [
          "**以下是开发者介绍的功能。**"
        ],
        "items": [
          "**设备端记忆。** 笔记以 Markdown 写入，并在后台整理。",
          "**定时任务。** 一次性或周期任务可在熄屏时给你发消息。",
          "**小应用。** 在聊天中描述需求，智能体即可生成。",
          "**操作手机。** 开启无障碍服务后可操作其他应用，需要 [Android 14 及以上](https://jenny.flagdizero.com/docs/using/phone-use/)。",
          "**服务商。** 支持兼容 Anthropic 与 OpenAI 的接口，包括 Ollama 和 LM Studio。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "哪些数据会离开手机",
        "content": [
          "**据[隐私页面](https://jenny.flagdizero.com/privacy/)，免费版没有 Jenny 账号或服务器，但你选择的模型服务商仍会收到消息、工具结果和被读取的文件。** 开启位置共享时，每轮请求都会附带最近位置。",
          "智能体使用搜索工具时查询会发给 Bing，应用每天访问 GitHub 检查更新。局域网内的模型服务器可让模型流量留在家中；Android 只允许对手机自身使用明文 HTTP，因此开发者建议其他地址使用 HTTPS。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发者的说法。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**有闲置 Android 手机**、想要自己掌控的常开智能体的人。",
          "**熟悉 API 密钥**或能运行模型服务器的人。",
          "**不适合**需要经过审计的应用，或想免订阅从商店一键安装的人。"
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
            "应用": "[nanobot](/zh/power-local-llm/nanobot-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "面向电脑和服务器的上游项目"
          },
          {
            "应用": "[OpenClaw](/zh/power-local-llm/openclaw-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "桌面与服务器智能体网关"
          },
          {
            "应用": "[PhoneClaw](/zh/power-local-llm/phoneclaw-review)",
            "平台": "iOS",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "使用端侧模型的 iPhone 智能体"
          },
          {
            "应用": "[Pocketbot](/zh/power-local-llm/pocketbot-review)",
            "平台": "iOS, iPadOS",
            "价格 / 许可证": "免费增值 / 闭源",
            "主要区别": "端侧聊天，并非操作文件的智能体"
          }
        ],
        "note": "数据来自各应用的目录条目。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Jenny 收费吗？",
            "a": "GitHub 版免费。托管模型由服务商计费；Play 版按月订阅，价格见商店页面。"
          },
          {
            "q": "能从 APK 切换到 Play 版吗？",
            "a": "不能直接覆盖：安装指南称签名不同的版本需先卸载，数据会被清除，请先导出备份。"
          },
          {
            "q": "能当启动器吗？",
            "a": "可以设为主屏应用，但开发者称没有小组件、文件夹和图标包。"
          },
          {
            "q": "能从电脑访问吗？",
            "a": "开发者介绍可通过 Tailscale 从自己的设备访问，另有可选的 Telegram 桥接，消息会经过 Telegram。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Jenny 是一个有野心的单人项目，对自身局限的记录相当坦率。想自选模型就看免费 APK。在弄清它能做什么之前先用备用手机，也不要以为商店版与 GitHub 版行为一致。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Jenny 官网](https://jenny.flagdizero.com)",
          "[隐私（GitHub 版）](https://jenny.flagdizero.com/privacy/)",
          "[隐私（Play 版）](https://jenny.flagdizero.com/play/privacy/en/)",
          "[本地模型指南](https://jenny.flagdizero.com/docs/reference/local-models/)",
          "[安全模型](https://jenny.flagdizero.com/docs/internals/security-model/)",
          "[安装指南](https://jenny.flagdizero.com/docs/start/install/)",
          "[操作手机说明](https://jenny.flagdizero.com/docs/using/phone-use/)",
          "[GitHub: README, FORK_BOUNDARY](https://github.com/flagdizero/jenny-android-ai-agent/blob/main/FORK_BOUNDARY.md)",
          "[GitHub: v3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0)",
          "[GitHub: issue #47](https://github.com/flagdizero/jenny-android-ai-agent/issues/47)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[nanobot 评测](/zh/power-local-llm/nanobot-review)",
          "[OpenClaw 评测](/zh/power-local-llm/openclaw-review)",
          "[Pocketbot 评测](/zh/power-local-llm/pocketbot-review)",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Jenny 리뷰: 내 모델로 쓰는 무료 안드로이드 에이전트",
    "seoTitle": "Jenny 리뷰: 내 모델로 쓰는 무료 안드로이드 에이전트",
    "intro": "Jenny는 기억과 파일을 휴대전화에 보관하는 Android용 AI 에이전트입니다. 같은 이름의 앱이 두 가지이며, 모델을 직접 고를 수 있는 것은 하나뿐입니다. 이 리뷰는 개발자의 웹사이트, 문서, 개인정보 처리방침, 저장소를 2026년 12월 25일에 읽고 작성했습니다.",
    "metaDescription": "Jenny 리뷰: 무료 오픈소스 안드로이드 에이전트. GitHub APK를 내 Ollama 또는 LM Studio 서버에 연결할 수 있습니다. 설정 순서, 요구 사항, 주의점.",
    "twitterDescription": "Jenny 리뷰: 무료 오픈소스 안드로이드 에이전트. GitHub APK를 내 Ollama 또는 LM Studio 서버에 연결할 수 있습니다. 설정 순서, 요구 사항, 주의점.",
    "audience": "자신의 휴대전화에서 개인 AI 에이전트를 쓰고 어떤 버전이 로컬로 유지되는지 알고 싶은 Android 사용자",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Jenny 리뷰",
    "targetKeywords": [
      "Jenny 앱",
      "Android AI 에이전트",
      "Jenny APK",
      "Jenny 로컬 모델",
      "Jenny Ollama",
      "휴대전화 로컬 AI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Android"
    ],
    "leadAnswerBlock": "**Jenny는 직접 운영하는 모델로 쓸 수 있는 안드로이드 에이전트입니다. [개발자 README](https://github.com/flagdizero/jenny-android-ai-agent#readme)에 따르면 GitHub의 무료 APK를 내 Ollama 또는 LM Studio 서버에 연결하면 모델 통신이 내 네트워크 안에 머뭅니다.** 오픈소스(AGPL-3.0)이고 개발자 한 명이 만들며 기억은 휴대전화의 파일로 저장됩니다. Google Play의 같은 이름 앱은 별도의 구독 제품입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "로컬로 쓰려면 어느 쪽을 설치해야 합니까?",
        "answer": "[GitHub Releases](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest)의 서명된 APK입니다. Ollama나 LM Studio처럼 직접 운영하는 모델 서버에 연결하거나, 본인의 API 키로 호스팅 제공업체를 사용합니다.",
        "bullets": [
          "Android 8 이상이 필요하며 APK는 약 82 MB입니다.",
          "모델은 포함되어 있지 않습니다.",
          "수동 설치이며 서명은 스토어가 아닌 개발자의 것입니다.",
          "코드는 AGPL-3.0이며 이름과 마스코트는 제외됩니다."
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
        "label": "Jenny 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Jenny란 무엇입니까?",
        "anchor": "what-is"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "Jenny 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "Jenny 하드웨어 요구 사항",
        "anchor": "hardware-requirements"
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
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "휴대전화를 벗어나는 데이터",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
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
            "text": "Jenny는 Android 휴대전화에서 말한 내용을 기억하고 예약 작업을 수행하는 비서입니다."
          },
          {
            "type": "plain-terms",
            "text": "앱 파일을 설치하고 모델을 연결한 뒤 하나의 이어지는 대화로 사용합니다."
          }
        ],
        "items": [
          "유지 관리: [v3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0)은 2026년 12월 18일, 최신 커밋은 2026년 12월 22일이어서 방치 경고는 해당하지 않습니다.",
          "기억은 휴대전화의 Markdown 파일입니다.",
          "작은 앱 작성, Python 실행, 알림 기반 작업이 가능합니다.",
          "출처: nanobot 프로젝트를 Android에 맞춘 포크입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 읽은 자료를 바탕으로 합니다. PromptQuorum은 Jenny를 설치, 실행, 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Jenny 설치 전에",
        "content": "**수동 설치 전에 정리할 네 가지입니다.**",
        "items": [
          "두 가지 빌드: [Play 개인정보 처리방침](https://jenny.flagdizero.com/play/privacy/en/)에 따르면 스토어 버전은 개발자 서버와 라우팅 서비스를 거쳐 데이터를 보관하지 않는 모델 제공업체로 요청을 보냅니다.",
          "설정 위험: [로컬 모델 안내](https://jenny.flagdizero.com/docs/reference/local-models/)는 휴대전화에서 내 서버까지 TLS로 연결하는 전체 과정을 실제 기기에서 검증하지 않았다고 밝힙니다.",
          "주의: [보안 모델](https://jenny.flagdizero.com/docs/internals/security-model/)에 따르면 `python_exec`는 샌드박스가 아니고 프롬프트 인젝션은 해결되지 않았으며 API 키는 평문으로 저장됩니다.",
          "대안: PC에서는 [nanobot](/ko/power-local-llm/nanobot-review) 또는 [OpenClaw](/ko/power-local-llm/openclaw-review), iPhone에서는 [PhoneClaw](/ko/power-local-llm/phoneclaw-review)입니다."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Jenny란 무엇입니까?",
        "content": [
          "**Jenny는 Python 런타임을 내장한 Android 앱으로, 에이전트 루프와 로컬 게이트웨이, 화면을 휴대전화에서 실행합니다.** 노트북을 관리하고 승인 후 진행하는 단계별 계획을 제안하며 홈 화면으로도 쓸 수 있습니다.",
          "프로젝트는 flagDiZero 이름으로 공개되며, Play 버전 처리방침은 로마의 Ludovico Ragno를 개인정보 관리자로 명시합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**무료 버전은 GitHub의 서명된 APK이며 개발자는 iPhone 버전을 제공하지 않습니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "무료 버전",
            "내용": "[APK 내려받기](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest), Android 8.0 이상"
          },
          {
            "항목": "스토어 버전",
            "내용": "[Google Play](https://play.google.com/store/apps/details?id=com.flagdizero.jenny&hl=ko), 3일 체험 후 월 구독"
          },
          {
            "항목": "웹사이트",
            "내용": "[jenny.flagdizero.com](https://jenny.flagdizero.com)"
          },
          {
            "항목": "개인정보",
            "내용": "[GitHub 버전](https://jenny.flagdizero.com/privacy/) / [Play 버전](https://jenny.flagdizero.com/play/privacy/en/)"
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub](https://github.com/flagdizero/jenny-android-ai-agent), AGPL-3.0"
          },
          {
            "항목": "버전",
            "내용": "3.1.0, 2026년 12월 18일 공개"
          },
          {
            "항목": "최근 업데이트",
            "내용": "2026년 12월 22일"
          }
        ],
        "note": "Android가 스토어 외부 설치 허용을 요청합니다. SHA-256 확인 방법은 [설치 안내](https://jenny.flagdizero.com/docs/start/install/)에 있습니다. 2.0.0 이하에서 올릴 때는 먼저 3.0.0을 설치합니다."
      },
      "setup": {
        "id": "setup",
        "title": "Jenny 설정 방법",
        "content": [
          "**순서는 개발자의 [설치](https://jenny.flagdizero.com/docs/start/install/) 및 [첫 실행](https://jenny.flagdizero.com/docs/start/first-run/) 안내를 따릅니다.**"
        ],
        "numberedItems": [
          "[GitHub Releases](https://github.com/flagdizero/jenny-android-ai-agent/releases/latest)에서 APK를 내려받습니다. -play.apk로 끝나는 파일은 선택 기능인 Google Drive 백업만 추가합니다.",
          "SHA-256 해시를 릴리스 페이지의 값과 비교합니다(`shasum -a 256` 뒤에 파일 이름).",
          "Play 스토어 밖의 설치를 허용하고 파일을 설치합니다.",
          "Jenny를 엽니다. 내장 Python을 푸는 첫 실행은 느립니다. 알림과 위치 권한은 거부할 수 있습니다.",
          "설정 마법사에서 OpenAI Compatible 또는 Anthropic Compatible을 고르고 제공자 이름과 API 키를 입력합니다. 둘 다 필수이며, 내 서버를 쓸 때는 Base URL을 지정합니다.",
          "모델을 고르고 Launch를 누르면 저장 전에 확인 질문을 보냅니다. Telegram 연결은 선택입니다.",
          "배터리 최적화에서 Jenny를 제외합니다. 그렇지 않으면 알림과 예약 작업이 늦어질 수 있습니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Jenny 하드웨어 요구 사항",
        "content": [
          "**휴대전화는 에이전트를 실행하고, 모델은 내 서버나 제공자에서 실행됩니다.**"
        ],
        "items": [
          "**안드로이드:** 8.0 이상. APK는 약 82 MB입니다.",
          "**다른 앱 조작:** 안드로이드 14 이상과 접근성 권한이 필요합니다.",
          "**모델:** 포함되어 있지 않으므로 필요한 메모리와 그래픽 사양은 모델을 제공하는 컴퓨터에 달려 있습니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "content": [
          "**[로컬 모델 안내](https://jenny.flagdizero.com/docs/reference/local-models/)에 따르면 내 서버는 다른 OpenAI 호환 제공자와 똑같이 작동합니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "안내에 나온 서버",
            "내용": "Ollama, LM Studio, vLLM, llama.cpp 또는 OpenAI Chat Completions API를 지원하는 서버"
          },
          {
            "항목": "주소",
            "내용": "휴대전화에서 접속할 수 있어야 함: 같은 네트워크, VPN 또는 Tailscale"
          },
          {
            "항목": "암호화",
            "내용": "개발자는 휴대전화 자체가 아닌 모든 주소에 HTTPS를 권장합니다"
          },
          {
            "항목": "모델 품질",
            "내용": "개발자는 작은 모델이 에이전트 루프를 버거워한다고 말합니다"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**주간 요약.** 매주 월요일 요약 같은 반복 작업을 맡기면 실행될 때 Jenny가 알려 줍니다.",
          "**나만의 미니 앱.** 식물처럼 기록할 대상을 설명하면 에이전트가 작은 앱을 만듭니다.",
          "**메모를 위키로.** 글, 메모, PDF를 넣고 서로 연결된 Markdown 페이지로 정리해 달라고 합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**암호화되지 않은 http 주소를 그대로 쓰기.** 안내는 휴대전화가 접속하기 전에 Ollama나 LM Studio 앞에 HTTPS를 두라고 합니다.",
          "**실제 휴대전화에 10.0.2.2 입력하기.** 이 주소는 안드로이드 에뮬레이터 안에서만 작동합니다.",
          "**배터리 최적화를 켜 두기.** 첫 실행 안내에 따르면 화면이 꺼진 동안 예약 작업이 늦어지거나 실행되지 않습니다.",
          "**다른 키로 서명된 버전으로 바꾸기.** 삭제해야 하며 데이터가 지워지므로 먼저 백업을 내보내세요."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**아래는 개발자가 설명하는 기능입니다.**"
        ],
        "items": [
          "**기기 내 기억.** 메모는 Markdown으로 기록되고 백그라운드에서 정리됩니다.",
          "**예약 작업.** 일회성·반복 작업이 화면이 꺼져 있어도 알려 줍니다.",
          "**미니 앱.** 대화로 설명하면 에이전트가 작은 앱을 만듭니다.",
          "**휴대전화 조작.** 접근성 서비스를 켜면 다른 앱을 조작합니다. [Android 14 이상](https://jenny.flagdizero.com/docs/using/phone-use/)이 필요합니다.",
          "**제공업체.** Anthropic 및 OpenAI 호환 엔드포인트를 지원하며 Ollama, LM Studio를 포함합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "휴대전화를 벗어나는 데이터",
        "content": [
          "**[개인정보 페이지](https://jenny.flagdizero.com/privacy/)에 따르면 무료 버전에는 Jenny 계정이나 서버가 없지만, 선택한 모델 제공업체는 메시지, 도구 결과, 읽은 파일을 받습니다.** 위치 공유를 켜면 마지막 위치가 매번 전송됩니다.",
          "에이전트가 검색 도구를 쓰면 검색어가 Bing으로 가며, 앱은 매일 GitHub에서 업데이트를 확인합니다. 내 네트워크의 모델 서버를 쓰면 모델 통신이 집 안에 머뭅니다. Android는 평문 HTTP를 휴대전화 자신에게만 허용하므로 개발자는 HTTPS를 권합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발자의 설명입니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**남는 Android 휴대전화**로 직접 관리하는 상시 에이전트를 원하는 분.",
          "**API 키나 모델 서버**를 다룰 수 있는 분.",
          "**적합하지 않음:** 감사받은 앱이나 구독 없는 스토어 설치가 필요한 분."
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
            "앱": "[nanobot](/ko/power-local-llm/nanobot-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "PC와 서버용 원본 프로젝트"
          },
          {
            "앱": "[OpenClaw](/ko/power-local-llm/openclaw-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "데스크톱·서버용 에이전트 게이트웨이"
          },
          {
            "앱": "[PhoneClaw](/ko/power-local-llm/phoneclaw-review)",
            "플랫폼": "iOS",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "기기 내 모델을 쓰는 iPhone 에이전트"
          },
          {
            "앱": "[Pocketbot](/ko/power-local-llm/pocketbot-review)",
            "플랫폼": "iOS, iPadOS",
            "가격 / 라이선스": "부분 유료 / 비공개 소스",
            "주요 차이": "기기 내 채팅이며 파일 에이전트는 아님"
          }
        ],
        "note": "각 앱의 디렉터리 정보입니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Jenny는 유료입니까?",
            "a": "GitHub 버전은 무료입니다. 호스팅 모델은 제공업체가 청구하며, Play 버전은 월 구독이고 가격은 스토어에 표시됩니다."
          },
          {
            "q": "APK에서 Play 버전으로 옮길 수 있습니까?",
            "a": "바로는 안 됩니다. 서명 키가 달라 삭제 후 설치해야 하며 데이터가 지워지므로 먼저 백업하십시오."
          },
          {
            "q": "런처로 쓸 수 있습니까?",
            "a": "홈 앱으로 설정할 수 있지만 개발자에 따르면 위젯, 폴더, 아이콘 팩은 없습니다."
          },
          {
            "q": "PC에서 접속할 수 있습니까?",
            "a": "개발자는 Tailscale로 본인 기기에서 접속하는 방법과, 메시지가 Telegram을 거치는 선택형 Telegram 연동을 설명합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "Jenny는 한 사람이 만드는 야심 찬 프로젝트이며 한계를 드물게 솔직히 공개합니다. 모델을 직접 고르려면 무료 APK를 살펴보십시오. 무엇을 할 수 있는지 익숙해지기 전에는 보조 휴대전화를 쓰고, 스토어 앱이 GitHub 버전처럼 동작한다고 가정하지 마십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Jenny 웹사이트](https://jenny.flagdizero.com)",
          "[개인정보 (GitHub 버전)](https://jenny.flagdizero.com/privacy/)",
          "[개인정보 (Play 버전)](https://jenny.flagdizero.com/play/privacy/en/)",
          "[로컬 모델 안내](https://jenny.flagdizero.com/docs/reference/local-models/)",
          "[보안 모델](https://jenny.flagdizero.com/docs/internals/security-model/)",
          "[설치 안내](https://jenny.flagdizero.com/docs/start/install/)",
          "[휴대전화 조작 안내](https://jenny.flagdizero.com/docs/using/phone-use/)",
          "[GitHub: README, FORK_BOUNDARY](https://github.com/flagdizero/jenny-android-ai-agent/blob/main/FORK_BOUNDARY.md)",
          "[GitHub: v3.1.0](https://github.com/flagdizero/jenny-android-ai-agent/releases/tag/v3.1.0)",
          "[GitHub: issue #47](https://github.com/flagdizero/jenny-android-ai-agent/issues/47)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[nanobot 리뷰](/ko/power-local-llm/nanobot-review)",
          "[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review)",
          "[Pocketbot 리뷰](/ko/power-local-llm/pocketbot-review)",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
