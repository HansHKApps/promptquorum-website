// OvertChat Review (self-hosted chat server with desktop and mobile clients)
// Slug: overtchat-review
// Companion to: open-webui-review (local-llms), anythingllm-review, hollama-review
// Sources (all read 2026-12-25, no hands-on testing): overtchat.com (home, downloads, setup, privacy; robots.txt allows all),
// github.com/yoloyash/overtchat (README, docs/deploy.md, releases, commits), App Store listing. No founder badge.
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
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://overtchat.com/",
    "nugget": {
      "angle": "apps need your own server",
      "fact": "OvertChat's desktop and mobile apps require an existing server and do not run models on the device.",
      "sourceUrl": "https://overtchat.com/downloads/",
      "readDate": "2026-12-25"
    },
    "title": "OvertChat Review: The Apps Need a Server of Your Own",
    "seoTitle": "OvertChat Review: The Apps Need a Server of Your Own",
    "intro": "OvertChat is an MIT-licensed, self-hosted chat for local and hosted AI models: you run the server with Docker on a computer you control and reach it from a browser, desktop app or phone. The server release is 0.40.0 of 19 December 2026, with commits on 24 December 2026. PromptQuorum has read the [official site](https://overtchat.com/), documentation and repository but has not installed or tested OvertChat.",
    "metaDescription": "OvertChat reviewed: a self-hosted chat for local and hosted models with voice, search and phone apps. Setup needs, unsigned Windows builds, data flow.",
    "twitterDescription": "OvertChat is a self-hosted AI chat. Its desktop and phone apps only work with a server you set up.",
    "audience": "People who want one private chat for a household across devices and can keep a computer running as the server.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OvertChat review",
    "targetKeywords": [
      "overtchat",
      "overtchat review",
      "overtchat ollama",
      "overtchat self-hosted",
      "overtchat app",
      "overtchat download",
      "self-hosted ai chat local models"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Kokoro"
    ],
    "current_hardware_mentioned": [
      "Linux PC",
      "Mac",
      "Windows PC",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**OvertChat gives local models one chat with voice, search and accounts across your devices.** **The [desktop and phone apps](https://overtchat.com/downloads/) are clients only: without a server of your own they do nothing.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does OvertChat run models on my phone?",
        "answer": "No. The maker says the apps require an existing OvertChat server and do not install it or run models on the device.",
        "bullets": [
          "Works with Ollama, vLLM, llama.cpp, SGLang, LM Studio and any OpenAI-compatible server, plus hosted providers.",
          "Server on Linux, macOS or Windows 11 with Docker.",
          "Bundled speech recognition, speech output, web search and an offline code sandbox.",
          "Server release 0.40.0, dated 19 December 2026."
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
        "label": "Before You Install OvertChat",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is OvertChat?",
        "anchor": "what-is-overtchat"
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
            "text": "OvertChat is a self-hosted web chat with desktop and mobile apps that connects to your own model servers."
          },
          {
            "type": "plain-terms",
            "text": "You install it once on a computer that stays on, and everyone signs in to it from their own device."
          }
        ],
        "items": [
          "Maintenance: releases on 19 December 2026 and commits on 24 December 2026, so no stale-project warning applies.",
          "Models: your own local server or a hosted provider; OvertChat is not itself a model.",
          "Licence: MIT, according to the repository.",
          "Data: accounts, chats and files are kept in one SQLite database on your server, per the project."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the official site, documentation and repository, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked OvertChat."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install OvertChat",
        "content": "**Check that you have a computer to act as the server before you download an app.**",
        "items": [
          "The [apps](https://overtchat.com/downloads/) need an existing server and do not run models on the device.",
          "You need a computer that stays on, Docker (Docker Desktop on Mac and Windows) and a terminal for setup.",
          "The [download page](https://overtchat.com/downloads/) says the Windows installer is unsigned, so Windows may warn or block it.",
          "A hosted model provider receives the requests you route to it, so “self-hosted” does not make every chat local.",
          "Alternatives: [Open WebUI](/local-llms/open-webui-review), [AnythingLLM](/power-local-llm/anythingllm-review) or [Hollama](/power-local-llm/hollama-review)."
        ]
      },
      "overview": {
        "id": "what-is-overtchat",
        "title": "What Is OvertChat?",
        "content": [
          "**You point OvertChat at models you already run and use the same conversations on every screen.** The first account is the administrator, and further accounts can be added for other people.",
          "The project also lists documents and charts beside the chat, projects, memory, MCP servers and a connector that drives coding agents on your own machines with that machine’s tools and credentials."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The server comes from one install command on the setup page; the apps are separate downloads.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Server",
            "Details": "[Setup page](https://overtchat.com/setup/): install script for Linux, macOS and Windows 11"
          },
          {
            "Item": "Desktop apps",
            "Details": "macOS 13 or later, Windows 11 x64, Linux x64 (deb, rpm, AppImage)"
          },
          {
            "Item": "Downloads",
            "Details": "[overtchat.com/downloads](https://overtchat.com/downloads/)"
          },
          {
            "Item": "iPhone / iPad",
            "Details": "[App Store](https://apps.apple.com/us/app/overtchat/id6812165221)"
          },
          {
            "Item": "Android",
            "Details": "[Google Play](https://play.google.com/store/apps/details?id=com.overtchat.mobile)"
          },
          {
            "Item": "Source",
            "Details": "[GitHub](https://github.com/yoloyash/overtchat)"
          }
        ],
        "note": "Server 0.40.0 and mobile app 1.32.0 are dated 19 December 2026, as is desktop app 0.19.0 ([releases](https://github.com/yoloyash/overtchat/releases)). The install script runs code from the web in your shell; read it first if that matters to you."
      },
      "features": {
        "id": "key-features",
        "title": "Features the Sources Describe",
        "content": [
          "**These functions come from the project’s pages; none has been tested here.**"
        ],
        "items": [
          "**Live voice** with bundled Parakeet and Kokoro, including interrupting a reply.",
          "**Web search** through bundled SearXNG or Brave, with citations.",
          "**Python sandbox** that runs offline on attached files.",
          "**Files** such as PDF, Word, Excel and CSV, plus images and memory.",
          "**Accounts** for several people, with an optional relay for a public address."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements and Limits",
        "content": [
          "**Hardware needs depend mostly on the models you connect.**"
        ],
        "items": [
          "Server: Linux x64 or ARM64, Apple Silicon or Intel Mac, or a Windows 11 x64 PC.",
          "Voice runs on a CPU; on NVIDIA GPUs the maker says the speech layer fits in under 8 GB of VRAM.",
          "The [operator guide](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) puts Kokoro at roughly 3–4 GB of VRAM.",
          "Coding-agent connections on Windows also need Node.js 22 or newer."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**According to the [privacy policy](https://overtchat.com/privacy/), the publisher runs no hosted chat service; your chats live on the server you use.** Requests to a hosted model provider go to that provider under its own policy.",
          "The mobile app may send crash reports to Sentry, which can include the server address; optional push notifications pass through Expo and Apple or Google services. The optional OvertChat Cloud stores a small account record from your Google sign-in and relays encrypted traffic that the maker says it cannot read."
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
            "App": "[Open WebUI](/local-llms/open-webui-review)",
            "Platforms": "Web, self-hosted",
            "Price / license": "Free / see review",
            "Key difference": "Widely used self-hosted chat; its licence has a branding condition"
          },
          {
            "App": "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Platforms": "Windows, macOS, Linux, Web",
            "Price / license": "Free / MIT",
            "Key difference": "Document chat with a built-in vector store"
          },
          {
            "App": "[Hollama](/power-local-llm/hollama-review)",
            "Platforms": "Windows, macOS, Linux, Web",
            "Price / license": "Free / MIT",
            "Key difference": "Small chat interface for Ollama and OpenAI-compatible servers"
          }
        ],
        "note": "None of these was tested against OvertChat; check each project’s current licence and features."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is OvertChat free?",
            "a": "The software is MIT-licensed. The maker describes OvertChat Cloud as a free beta with limits. Hardware and any hosted model provider cost extra."
          },
          {
            "q": "Can I use it without the internet?",
            "a": "Local models and bundled services run on your server. Web search, hosted providers, update checks and push notifications need a connection."
          },
          {
            "q": "Which model servers work?",
            "a": "The project names Ollama, vLLM, llama.cpp, SGLang, LM Studio and any OpenAI-compatible server."
          },
          {
            "q": "Is there an iPhone app?",
            "a": "Yes, on the App Store, and an Android app on Google Play or as an APK. Both connect to your own server."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OvertChat is an actively developed, MIT-licensed chat server with unusually complete client coverage. It suits households and small teams that already run models and are comfortable with Docker. Look elsewhere if you want one app that runs a model on the device itself, or a signed Windows installer."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[OvertChat website](https://overtchat.com/), [downloads](https://overtchat.com/downloads/) and [setup](https://overtchat.com/setup/), read 25 December 2026.",
          "[Privacy policy](https://overtchat.com/privacy/), dated 18 October 2026, read 25 December 2026.",
          "[Repository](https://github.com/yoloyash/overtchat), [operator guide](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) and [releases](https://github.com/yoloyash/overtchat/releases), read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Open WebUI Review](/local-llms/open-webui-review) — self-hosted chat UI.",
          "[AnythingLLM Review](/power-local-llm/anythingllm-review) — document chat.",
          "[Hollama Review](/power-local-llm/hollama-review) — small chat interface.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "OvertChat Review: The Apps Need a Server of Your Own",
      "description": "OvertChat reviewed: a self-hosted chat for local and hosted models with voice, search and phone apps. Setup needs, unsigned Windows builds, data flow.",
      "url": "https://www.promptquorum.com/power-local-llm/overtchat-review",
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
        "audienceType": "People evaluating a self-hosted chat server for local models"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "OvertChat"
        },
        {
          "@type": "Thing",
          "name": "Self-hosted AI chat"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/overtchat-review"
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
          "name": "OvertChat Review",
          "item": "https://www.promptquorum.com/power-local-llm/overtchat-review"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "OvertChat Review: Die Apps brauchen einen eigenen Server",
    "seoTitle": "OvertChat Review: Die Apps brauchen einen eigenen Server",
    "intro": "OvertChat ist ein selbst gehosteter Chat unter MIT-Lizenz für lokale und gehostete KI-Modelle: Den Server betreiben Sie mit Docker auf einem eigenen Rechner und erreichen ihn per Browser, Desktop-App oder Handy. Das Server-Release ist 0.40.0 vom 19. Dezember 2026, Commits gab es am 24. Dezember 2026. PromptQuorum hat [offizielle Website](https://overtchat.com/), Dokumentation und Repository gelesen, OvertChat aber weder installiert noch getestet.",
    "metaDescription": "OvertChat im Überblick: selbst gehosteter Chat für lokale und Cloud-Modelle mit Sprache, Suche und Handy-Apps. Einrichtung, Windows-Builds, Datenfluss.",
    "twitterDescription": "OvertChat ist ein selbst gehosteter KI-Chat. Die Desktop- und Handy-Apps funktionieren nur mit einem eigenen Server.",
    "audience": "Für alle, die einen privaten Chat für den Haushalt auf mehreren Geräten wollen und einen Rechner als Server betreiben können.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OvertChat Review",
    "targetKeywords": [
      "overtchat",
      "overtchat review",
      "overtchat ollama",
      "overtchat selbst hosten",
      "overtchat app",
      "overtchat download",
      "selbst gehosteter ki chat lokale modelle"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Kokoro"
    ],
    "current_hardware_mentioned": [
      "Linux PC",
      "Mac",
      "Windows PC",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**OvertChat gibt lokalen Modellen einen gemeinsamen Chat mit Sprache, Suche und Konten auf allen Geräten.** **Die [Desktop- und Handy-Apps](https://overtchat.com/downloads/) sind reine Clients: Ohne eigenen Server tun sie nichts.**",
    "quickAnswerTop": {
      "de": {
        "question": "Führt OvertChat Modelle auf meinem Handy aus?",
        "answer": "Nein. Laut Anbieter brauchen die Apps einen vorhandenen OvertChat-Server; sie installieren ihn nicht und führen keine Modelle auf dem Gerät aus.",
        "bullets": [
          "Funktioniert mit Ollama, vLLM, llama.cpp, SGLang, LM Studio und jedem OpenAI-kompatiblen Server sowie gehosteten Anbietern.",
          "Server unter Linux, macOS oder Windows 11 mit Docker.",
          "Mitgeliefert: Spracherkennung, Sprachausgabe, Websuche und eine Offline-Code-Sandbox.",
          "Server-Release 0.40.0 vom 19. Dezember 2026."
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
        "label": "Vor der Installation von OvertChat",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist OvertChat?",
        "anchor": "what-is-overtchat"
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
            "text": "OvertChat ist ein selbst gehosteter Web-Chat mit Desktop- und Handy-Apps, der sich mit Ihren Modellservern verbindet."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren ihn einmal auf einem Rechner, der läuft, und alle melden sich vom eigenen Gerät an."
          }
        ],
        "items": [
          "Wartung: Releases am 19. und Commits am 24. Dezember 2026, daher kein Hinweis auf ein verwaistes Projekt.",
          "Modelle: eigener lokaler Server oder gehosteter Anbieter; OvertChat ist selbst kein Modell.",
          "Lizenz: MIT laut Repository.",
          "Daten: Konten, Chats und Dateien liegen laut Projekt in einer SQLite-Datenbank auf Ihrem Server."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind offizielle Website, Dokumentation und Repository, gelesen am 25. Dezember 2026. PromptQuorum hat OvertChat weder installiert noch ausgeführt oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von OvertChat",
        "content": "**Prüfen Sie vor dem App-Download, ob Sie einen Rechner als Server haben.**",
        "items": [
          "Die [Apps](https://overtchat.com/downloads/) brauchen einen vorhandenen Server und führen keine Modelle auf dem Gerät aus.",
          "Nötig sind ein laufender Rechner, Docker (Docker Desktop auf Mac und Windows) und ein Terminal für die Einrichtung.",
          "Laut [Download-Seite](https://overtchat.com/downloads/) ist der Windows-Installer unsigniert, Windows kann warnen oder ihn blockieren.",
          "Ein gehosteter Modellanbieter erhält die an ihn geleiteten Anfragen; „selbst gehostet“ macht also nicht jeden Chat lokal.",
          "Alternativen: [Open WebUI](/de/local-llms/open-webui-review), [AnythingLLM](/de/power-local-llm/anythingllm-review) oder [Hollama](/de/power-local-llm/hollama-review)."
        ]
      },
      "overview": {
        "id": "what-is-overtchat",
        "title": "Was ist OvertChat?",
        "content": [
          "**Sie verbinden OvertChat mit Modellen, die Sie schon betreiben, und nutzen dieselben Unterhaltungen auf jedem Bildschirm.** Das erste Konto ist der Administrator, weitere Konten lassen sich anlegen.",
          "Außerdem nennt das Projekt Dokumente und Diagramme neben dem Chat, Projekte, Gedächtnis, MCP-Server und einen Connector, der Coding-Agenten auf Ihren Rechnern mit deren Werkzeugen und Zugangsdaten steuert."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Den Server installiert ein Befehl von der Einrichtungsseite; die Apps laden Sie separat.**"
        ],
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "Server",
            "Details": "[Einrichtungsseite](https://overtchat.com/setup/): Installationsskript für Linux, macOS und Windows 11"
          },
          {
            "Punkt": "Desktop-Apps",
            "Details": "macOS ab 13, Windows 11 x64, Linux x64 (deb, rpm, AppImage)"
          },
          {
            "Punkt": "Downloads",
            "Details": "[overtchat.com/downloads](https://overtchat.com/downloads/)"
          },
          {
            "Punkt": "iPhone / iPad",
            "Details": "[App Store](https://apps.apple.com/de/app/overtchat/id6812165221)"
          },
          {
            "Punkt": "Android",
            "Details": "[Google Play](https://play.google.com/store/apps/details?id=com.overtchat.mobile)"
          },
          {
            "Punkt": "Quellcode",
            "Details": "[GitHub](https://github.com/yoloyash/overtchat)"
          }
        ],
        "note": "Server 0.40.0, Handy-App 1.32.0 und Desktop-App 0.19.0 sind vom 19. Dezember 2026 ([Releases](https://github.com/yoloyash/overtchat/releases)). Das Installationsskript führt Code aus dem Netz in Ihrer Shell aus; lesen Sie es bei Bedarf vorher."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut den Quellen",
        "content": [
          "**Diese Funktionen stammen von den Seiten des Projekts; keine wurde hier getestet.**"
        ],
        "items": [
          "**Live-Sprache** mit Parakeet und Kokoro, inklusive Unterbrechen der Antwort.",
          "**Websuche** über SearXNG oder Brave mit Quellenangaben.",
          "**Python-Sandbox**, die offline auf angehängten Dateien läuft.",
          "**Dateien** wie PDF, Word, Excel und CSV sowie Bilder und Gedächtnis.",
          "**Konten** für mehrere Personen, optional mit Relay für eine öffentliche Adresse."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Voraussetzungen und Grenzen",
        "content": [
          "**Der Hardwarebedarf hängt vor allem von den angebundenen Modellen ab.**"
        ],
        "items": [
          "Server: Linux x64 oder ARM64, Mac mit Apple Silicon oder Intel, oder Windows-11-PC (x64).",
          "Sprache läuft auf der CPU; auf NVIDIA-GPUs passt die Sprachschicht laut Anbieter in unter 8 GB VRAM.",
          "Die [Betriebsanleitung](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) nennt für Kokoro etwa 3–4 GB VRAM.",
          "Coding-Agent-Verbindungen unter Windows brauchen zusätzlich Node.js 22 oder neuer."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut [Datenschutzerklärung](https://overtchat.com/privacy/) betreibt der Herausgeber keinen Chat-Dienst; Ihre Chats liegen auf dem von Ihnen genutzten Server.** Anfragen an einen gehosteten Modellanbieter gehen an diesen, nach dessen Regeln.",
          "Die Handy-App kann Absturzberichte an Sentry senden, die die Serveradresse enthalten können; optionale Push-Nachrichten laufen über Expo und Apple oder Google. Die optionale OvertChat Cloud speichert einen kleinen Kontoeintrag aus der Google-Anmeldung und leitet verschlüsselten Verkehr weiter, den der Anbieter nach eigener Aussage nicht lesen kann."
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
            "App": "[Open WebUI](/de/local-llms/open-webui-review)",
            "Plattformen": "Web, self-hosted",
            "Preis / Lizenz": "Kostenlos / siehe Review",
            "Wichtigster Unterschied": "Weit verbreiteter selbst gehosteter Chat; Lizenz mit Branding-Bedingung"
          },
          {
            "App": "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Plattformen": "Windows, macOS, Linux, Web",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Dokumenten-Chat mit integriertem Vektorspeicher"
          },
          {
            "App": "[Hollama](/de/power-local-llm/hollama-review)",
            "Plattformen": "Windows, macOS, Linux, Web",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Kleine Chat-Oberfläche für Ollama und OpenAI-kompatible Server"
          }
        ],
        "note": "Keines wurde gegen OvertChat getestet; prüfen Sie Lizenz und Funktionen der Projekte."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist OvertChat kostenlos?",
            "a": "Die Software steht unter MIT-Lizenz. Die OvertChat Cloud beschreibt der Anbieter als kostenlose Beta mit Grenzen. Hardware und gehostete Anbieter kosten extra."
          },
          {
            "q": "Geht es ohne Internet?",
            "a": "Lokale Modelle und mitgelieferte Dienste laufen auf Ihrem Server. Websuche, gehostete Anbieter, Update-Prüfungen und Push brauchen eine Verbindung."
          },
          {
            "q": "Welche Modellserver funktionieren?",
            "a": "Das Projekt nennt Ollama, vLLM, llama.cpp, SGLang, LM Studio und jeden OpenAI-kompatiblen Server."
          },
          {
            "q": "Gibt es eine iPhone-App?",
            "a": "Ja, im App Store, dazu eine Android-App bei Google Play oder als APK. Beide verbinden sich mit Ihrem eigenen Server."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "OvertChat ist ein aktiv entwickelter Chat-Server unter MIT-Lizenz mit ungewöhnlich vollständiger Client-Abdeckung. Er passt zu Haushalten und kleinen Teams, die bereits Modelle betreiben und mit Docker umgehen können. Suchen Sie etwas anderes, wenn eine App das Modell auf dem Gerät selbst ausführen oder der Windows-Installer signiert sein soll."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von OvertChat](https://overtchat.com/), [Downloads](https://overtchat.com/downloads/) und [Einrichtung](https://overtchat.com/setup/), gelesen am 25. Dezember 2026.",
          "[Datenschutzerklärung](https://overtchat.com/privacy/) vom 18. Oktober 2026, gelesen am 25. Dezember 2026.",
          "[Repository](https://github.com/yoloyash/overtchat), [Betriebsanleitung](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) und [Releases](https://github.com/yoloyash/overtchat/releases), gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Open WebUI Review](/de/local-llms/open-webui-review) — selbst gehostete Chat-Oberfläche.",
          "[AnythingLLM Review](/de/power-local-llm/anythingllm-review) — Dokumenten-Chat.",
          "[Hollama Review](/de/power-local-llm/hollama-review) — kleine Chat-Oberfläche.",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "OvertChat Review : les applis exigent votre serveur",
    "seoTitle": "OvertChat Review : les applis exigent votre serveur",
    "intro": "OvertChat est un chat auto-hébergé sous licence MIT pour des modèles d’IA locaux et hébergés : vous exécutez le serveur avec Docker sur votre ordinateur et y accédez par navigateur, application de bureau ou téléphone. La version serveur est la 0.40.0 du 19 décembre 2026, avec des commits le 24 décembre 2026. PromptQuorum a lu le [site officiel](https://overtchat.com/), la documentation et le dépôt, sans installer ni tester OvertChat.",
    "metaDescription": "Avis OvertChat : chat auto-hébergé pour modèles locaux et hébergés, avec voix, recherche et applis mobiles. Installation, Windows non signé, données.",
    "twitterDescription": "OvertChat est un chat IA auto-hébergé. Ses applis de bureau et mobiles ne fonctionnent qu’avec un serveur que vous installez.",
    "audience": "Pour ceux qui veulent un chat privé pour le foyer sur plusieurs appareils et peuvent laisser un ordinateur allumé comme serveur.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OvertChat avis",
    "targetKeywords": [
      "overtchat",
      "overtchat avis",
      "overtchat ollama",
      "overtchat auto-hébergé",
      "overtchat application",
      "overtchat télécharger",
      "chat ia auto-hébergé modèles locaux"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Kokoro"
    ],
    "current_hardware_mentioned": [
      "Linux PC",
      "Mac",
      "Windows PC",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**OvertChat donne aux modèles locaux un même chat avec voix, recherche et comptes sur tous vos appareils.** **Les [applis de bureau et mobiles](https://overtchat.com/downloads/) ne sont que des clients : sans votre serveur, elles ne font rien.**",
    "quickAnswerTop": {
      "fr": {
        "question": "OvertChat exécute-t-il des modèles sur mon téléphone ?",
        "answer": "Non. L’éditeur indique que les applis exigent un serveur OvertChat existant et ne l’installent pas ni n’exécutent de modèles sur l’appareil.",
        "bullets": [
          "Compatible Ollama, vLLM, llama.cpp, SGLang, LM Studio et tout serveur compatible OpenAI, plus des fournisseurs hébergés.",
          "Serveur sous Linux, macOS ou Windows 11 avec Docker.",
          "Reconnaissance vocale, synthèse, recherche web et bac à sable hors ligne inclus.",
          "Version serveur 0.40.0 du 19 décembre 2026."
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
        "label": "Avant d’installer OvertChat",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que OvertChat ?",
        "anchor": "what-is-overtchat"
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
            "text": "OvertChat est un chat web auto-hébergé, avec applis de bureau et mobiles, relié à vos propres serveurs de modèles."
          },
          {
            "type": "plain-terms",
            "text": "On l’installe une fois sur un ordinateur allumé, et chacun se connecte depuis son appareil."
          }
        ],
        "items": [
          "Maintenance : versions le 19 et commits le 24 décembre 2026, aucun avertissement de projet abandonné.",
          "Modèles : votre serveur local ou un fournisseur hébergé ; OvertChat n’est pas un modèle.",
          "Licence : MIT, d’après le dépôt.",
          "Données : comptes, discussions et fichiers dans une base SQLite sur votre serveur, selon le projet."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Revue fondée sur le site officiel, la documentation et le dépôt, lus le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré OvertChat."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer OvertChat",
        "content": "**Vérifiez que vous disposez d’un ordinateur serveur avant de télécharger une appli.**",
        "items": [
          "Les [applis](https://overtchat.com/downloads/) exigent un serveur existant et n’exécutent pas de modèles sur l’appareil.",
          "Il faut un ordinateur allumé, Docker (Docker Desktop sur Mac et Windows) et un terminal pour l’installation.",
          "La [page de téléchargement](https://overtchat.com/downloads/) indique que l’installeur Windows n’est pas signé : Windows peut avertir ou bloquer.",
          "Un fournisseur de modèles hébergé reçoit les requêtes qu’on lui envoie ; « auto-hébergé » ne rend pas chaque discussion locale.",
          "Alternatives : [Open WebUI](/fr/local-llms/open-webui-review), [AnythingLLM](/fr/power-local-llm/anythingllm-review) ou [Hollama](/fr/power-local-llm/hollama-review)."
        ]
      },
      "overview": {
        "id": "what-is-overtchat",
        "title": "Qu’est-ce que OvertChat ?",
        "content": [
          "**Vous reliez OvertChat aux modèles que vous faites déjà tourner et retrouvez les mêmes conversations partout.** Le premier compte est l’administrateur et d’autres comptes peuvent être ajoutés.",
          "Le projet cite aussi documents et graphiques à côté du chat, projets, mémoire, serveurs MCP et un connecteur qui pilote des agents de code sur vos machines avec leurs outils et identifiants."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Le serveur s’installe avec une commande de la page d’installation ; les applis se téléchargent à part.**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Serveur",
            "Détails": "[Page d’installation](https://overtchat.com/setup/) : script pour Linux, macOS et Windows 11"
          },
          {
            "Élément": "Applis de bureau",
            "Détails": "macOS 13 ou plus, Windows 11 x64, Linux x64 (deb, rpm, AppImage)"
          },
          {
            "Élément": "Téléchargements",
            "Détails": "[overtchat.com/downloads](https://overtchat.com/downloads/)"
          },
          {
            "Élément": "iPhone / iPad",
            "Détails": "[App Store](https://apps.apple.com/fr/app/overtchat/id6812165221)"
          },
          {
            "Élément": "Android",
            "Détails": "[Google Play](https://play.google.com/store/apps/details?id=com.overtchat.mobile)"
          },
          {
            "Élément": "Code source",
            "Détails": "[GitHub](https://github.com/yoloyash/overtchat)"
          }
        ],
        "note": "Le serveur 0.40.0, l’appli mobile 1.32.0 et l’appli de bureau 0.19.0 datent du 19 décembre 2026 ([versions](https://github.com/yoloyash/overtchat/releases)). Le script d’installation exécute du code du web dans votre shell : lisez-le d’abord si cela compte."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par les sources",
        "content": [
          "**Ces fonctions viennent des pages du projet ; aucune n’a été testée ici.**"
        ],
        "items": [
          "**Voix en direct** avec Parakeet et Kokoro, avec interruption de la réponse.",
          "**Recherche web** via SearXNG ou Brave, avec citations.",
          "**Bac à sable Python** qui travaille hors ligne sur les fichiers joints.",
          "**Fichiers** PDF, Word, Excel et CSV, plus images et mémoire.",
          "**Comptes** pour plusieurs personnes, avec relais optionnel pour une adresse publique."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration requise et limites",
        "content": [
          "**Le matériel nécessaire dépend surtout des modèles reliés.**"
        ],
        "items": [
          "Serveur : Linux x64 ou ARM64, Mac Apple Silicon ou Intel, ou PC Windows 11 x64.",
          "La voix tourne sur le processeur ; sur GPU NVIDIA, l’éditeur dit que la couche vocale tient sous 8 Go de VRAM.",
          "Le [guide d’exploitation](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) situe Kokoro autour de 3 à 4 Go de VRAM.",
          "Les connexions aux agents de code sous Windows exigent aussi Node.js 22 ou plus."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon la [politique de confidentialité](https://overtchat.com/privacy/), l’éditeur n’exploite aucun service de chat hébergé ; vos discussions restent sur le serveur que vous utilisez.** Les requêtes vers un fournisseur hébergé vont chez lui, selon ses règles.",
          "L’appli mobile peut envoyer des rapports de plantage à Sentry, pouvant inclure l’adresse du serveur ; les notifications optionnelles passent par Expo et Apple ou Google. Le service facultatif OvertChat Cloud garde une petite fiche de compte issue de Google et relaie un trafic chiffré que l’éditeur dit ne pas pouvoir lire."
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
            "Application": "[Open WebUI](/fr/local-llms/open-webui-review)",
            "Plateformes": "Web, self-hosted",
            "Prix / licence": "Gratuit / voir la revue",
            "Différence principale": "Chat auto-hébergé très répandu ; sa licence impose une clause de marque"
          },
          {
            "Application": "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "Plateformes": "Windows, macOS, Linux, Web",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Chat documentaire avec base vectorielle intégrée"
          },
          {
            "Application": "[Hollama](/fr/power-local-llm/hollama-review)",
            "Plateformes": "Windows, macOS, Linux, Web",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Petite interface pour Ollama et serveurs compatibles OpenAI"
          }
        ],
        "note": "Aucun n’a été comparé par test à OvertChat ; vérifiez licence et fonctions actuelles."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "OvertChat est-il gratuit ?",
            "a": "Le logiciel est sous licence MIT. L’éditeur présente OvertChat Cloud comme une bêta gratuite et limitée. Le matériel et un fournisseur hébergé sont à part."
          },
          {
            "q": "Fonctionne-t-il sans Internet ?",
            "a": "Les modèles locaux et services inclus tournent sur votre serveur. Recherche web, fournisseurs hébergés, mises à jour et notifications exigent une connexion."
          },
          {
            "q": "Quels serveurs de modèles sont pris en charge ?",
            "a": "Le projet cite Ollama, vLLM, llama.cpp, SGLang, LM Studio et tout serveur compatible OpenAI."
          },
          {
            "q": "Existe-t-il une appli iPhone ?",
            "a": "Oui, sur l’App Store, et une appli Android sur Google Play ou en APK. Les deux se relient à votre serveur."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OvertChat est un serveur de chat sous licence MIT, activement développé, avec une couverture de clients rare. Il convient aux foyers et petites équipes qui font déjà tourner des modèles et maîtrisent Docker. Cherchez ailleurs si vous voulez une appli qui exécute le modèle sur l’appareil ou un installeur Windows signé."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site OvertChat](https://overtchat.com/), [téléchargements](https://overtchat.com/downloads/) et [installation](https://overtchat.com/setup/), lus le 25 décembre 2026.",
          "[Confidentialité](https://overtchat.com/privacy/), datée du 18 octobre 2026, lue le 25 décembre 2026.",
          "[Dépôt](https://github.com/yoloyash/overtchat), [guide d’exploitation](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) et [versions](https://github.com/yoloyash/overtchat/releases), lus le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis Open WebUI](/fr/local-llms/open-webui-review) — interface de chat auto-hébergée.",
          "[Avis AnythingLLM](/fr/power-local-llm/anythingllm-review) — chat documentaire.",
          "[Avis Hollama](/fr/power-local-llm/hollama-review) — petite interface de chat.",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "OvertChat Review: las apps necesitan tu propio servidor",
    "seoTitle": "OvertChat Review: las apps necesitan tu propio servidor",
    "intro": "OvertChat es un chat autoalojado con licencia MIT para modelos de IA locales y alojados: ejecutas el servidor con Docker en tu equipo y entras desde el navegador, la app de escritorio o el móvil. La versión del servidor es la 0.40.0 del 19 de diciembre de 2026, con commits el 24 de diciembre de 2026. PromptQuorum ha leído la [web oficial](https://overtchat.com/), la documentación y el repositorio, pero no ha instalado ni probado OvertChat.",
    "metaDescription": "Reseña de OvertChat: chat autoalojado para modelos locales y alojados, con voz, búsqueda y apps móviles. Instalación, Windows sin firmar y datos.",
    "twitterDescription": "OvertChat es un chat de IA autoalojado. Sus apps de escritorio y móvil solo funcionan con un servidor que tú montas.",
    "audience": "Para quienes quieren un chat privado en casa en varios dispositivos y pueden dejar un ordenador encendido como servidor.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OvertChat review",
    "targetKeywords": [
      "overtchat",
      "overtchat review",
      "overtchat ollama",
      "overtchat autoalojado",
      "overtchat app",
      "overtchat descargar",
      "chat ia autoalojado modelos locales"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Kokoro"
    ],
    "current_hardware_mentioned": [
      "Linux PC",
      "Mac",
      "Windows PC",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**OvertChat da a los modelos locales un mismo chat con voz, búsqueda y cuentas en todos tus dispositivos.** **Las [apps de escritorio y móvil](https://overtchat.com/downloads/) son solo clientes: sin tu propio servidor no hacen nada.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿OvertChat ejecuta modelos en mi móvil?",
        "answer": "No. El fabricante indica que las apps requieren un servidor OvertChat existente y no lo instalan ni ejecutan modelos en el dispositivo.",
        "bullets": [
          "Funciona con Ollama, vLLM, llama.cpp, SGLang, LM Studio y cualquier servidor compatible con OpenAI, además de proveedores alojados.",
          "Servidor en Linux, macOS o Windows 11 con Docker.",
          "Incluye reconocimiento de voz, síntesis, búsqueda web y un sandbox de código sin conexión.",
          "Versión del servidor 0.40.0 del 19 de diciembre de 2026."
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
        "label": "Antes de instalar OvertChat",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es OvertChat?",
        "anchor": "what-is-overtchat"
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
            "text": "OvertChat es un chat web autoalojado con apps de escritorio y móvil que se conecta a tus servidores de modelos."
          },
          {
            "type": "plain-terms",
            "text": "Se instala una vez en un equipo encendido y cada persona entra desde su dispositivo."
          }
        ],
        "items": [
          "Mantenimiento: versiones el 19 y commits el 24 de diciembre de 2026, sin aviso de proyecto abandonado.",
          "Modelos: tu servidor local o un proveedor alojado; OvertChat no es un modelo.",
          "Licencia: MIT según el repositorio.",
          "Datos: cuentas, chats y archivos en una base SQLite en tu servidor, según el proyecto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Reseña basada en la web oficial, la documentación y el repositorio, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido OvertChat."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar OvertChat",
        "content": "**Comprueba que tienes un equipo que haga de servidor antes de bajar una app.**",
        "items": [
          "Las [apps](https://overtchat.com/downloads/) necesitan un servidor existente y no ejecutan modelos en el dispositivo.",
          "Hace falta un equipo encendido, Docker (Docker Desktop en Mac y Windows) y una terminal para instalar.",
          "La [página de descargas](https://overtchat.com/downloads/) dice que el instalador de Windows no está firmado: Windows puede avisar o bloquearlo.",
          "Un proveedor de modelos alojado recibe las peticiones que le envíes; «autoalojado» no hace local cada chat.",
          "Alternativas: [Open WebUI](/es/local-llms/open-webui-review), [AnythingLLM](/es/power-local-llm/anythingllm-review) o [Hollama](/es/power-local-llm/hollama-review)."
        ]
      },
      "overview": {
        "id": "what-is-overtchat",
        "title": "¿Qué es OvertChat?",
        "content": [
          "**Apuntas OvertChat a los modelos que ya ejecutas y tienes las mismas conversaciones en todas las pantallas.** La primera cuenta es la del administrador y se pueden añadir más.",
          "El proyecto menciona también documentos y gráficos junto al chat, proyectos, memoria, servidores MCP y un conector que maneja agentes de programación en tus equipos con sus herramientas y credenciales."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**El servidor se instala con una orden de la página de instalación; las apps se descargan aparte.**"
        ],
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Servidor",
            "Detalles": "[Página de instalación](https://overtchat.com/setup/): script para Linux, macOS y Windows 11"
          },
          {
            "Elemento": "Apps de escritorio",
            "Detalles": "macOS 13 o posterior, Windows 11 x64, Linux x64 (deb, rpm, AppImage)"
          },
          {
            "Elemento": "Descargas",
            "Detalles": "[overtchat.com/downloads](https://overtchat.com/downloads/)"
          },
          {
            "Elemento": "iPhone / iPad",
            "Detalles": "[App Store](https://apps.apple.com/es/app/overtchat/id6812165221)"
          },
          {
            "Elemento": "Android",
            "Detalles": "[Google Play](https://play.google.com/store/apps/details?id=com.overtchat.mobile)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[GitHub](https://github.com/yoloyash/overtchat)"
          }
        ],
        "note": "El servidor 0.40.0, la app móvil 1.32.0 y la app de escritorio 0.19.0 son del 19 de diciembre de 2026 ([versiones](https://github.com/yoloyash/overtchat/releases)). El script de instalación ejecuta código de la web en tu shell; léelo antes si te importa."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones descritas por las fuentes",
        "content": [
          "**Estas funciones proceden de las páginas del proyecto; ninguna se ha probado aquí.**"
        ],
        "items": [
          "**Voz en directo** con Parakeet y Kokoro, con interrupción de la respuesta.",
          "**Búsqueda web** con SearXNG o Brave y citas.",
          "**Sandbox de Python** que trabaja sin conexión sobre los archivos adjuntos.",
          "**Archivos** PDF, Word, Excel y CSV, además de imágenes y memoria.",
          "**Cuentas** para varias personas, con un relay opcional para una dirección pública."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos y límites",
        "content": [
          "**El hardware necesario depende sobre todo de los modelos conectados.**"
        ],
        "items": [
          "Servidor: Linux x64 o ARM64, Mac Apple Silicon o Intel, o PC con Windows 11 x64.",
          "La voz funciona en CPU; en GPU NVIDIA, el fabricante dice que la capa de voz cabe en menos de 8 GB de VRAM.",
          "La [guía de operación](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) calcula para Kokoro unos 3-4 GB de VRAM.",
          "Las conexiones con agentes de código en Windows requieren además Node.js 22 o posterior."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según la [política de privacidad](https://overtchat.com/privacy/), el editor no ofrece un servicio de chat alojado; tus chats viven en el servidor que uses.** Las peticiones a un proveedor alojado van a ese proveedor, bajo sus condiciones.",
          "La app móvil puede enviar informes de fallos a Sentry, que pueden incluir la dirección del servidor; las notificaciones opcionales pasan por Expo y Apple o Google. El servicio opcional OvertChat Cloud guarda un registro mínimo de tu cuenta de Google y retransmite tráfico cifrado que el fabricante dice no poder leer."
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
            "Aplicación": "[Open WebUI](/es/local-llms/open-webui-review)",
            "Plataformas": "Web, self-hosted",
            "Precio / licencia": "Gratis / ver reseña",
            "Diferencia principal": "Chat autoalojado muy usado; su licencia incluye una condición de marca"
          },
          {
            "Aplicación": "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Plataformas": "Windows, macOS, Linux, Web",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Chat con documentos con base vectorial integrada"
          },
          {
            "Aplicación": "[Hollama](/es/power-local-llm/hollama-review)",
            "Plataformas": "Windows, macOS, Linux, Web",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Interfaz pequeña para Ollama y servidores compatibles con OpenAI"
          }
        ],
        "note": "Ninguno se ha probado frente a OvertChat; comprueba licencia y funciones actuales."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿OvertChat es gratis?",
            "a": "El software tiene licencia MIT. El fabricante describe OvertChat Cloud como beta gratuita con límites. El hardware y un proveedor alojado van aparte."
          },
          {
            "q": "¿Funciona sin Internet?",
            "a": "Los modelos locales y los servicios incluidos corren en tu servidor. La búsqueda web, proveedores alojados, actualizaciones y notificaciones necesitan conexión."
          },
          {
            "q": "¿Qué servidores de modelos admite?",
            "a": "El proyecto cita Ollama, vLLM, llama.cpp, SGLang, LM Studio y cualquier servidor compatible con OpenAI."
          },
          {
            "q": "¿Hay app para iPhone?",
            "a": "Sí, en la App Store, y app Android en Google Play o como APK. Ambas se conectan a tu servidor."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "OvertChat es un servidor de chat con licencia MIT, desarrollado activamente y con una cobertura de clientes poco común. Encaja en hogares y equipos pequeños que ya ejecutan modelos y se manejan con Docker. Busca otra cosa si quieres una app que ejecute el modelo en el propio dispositivo o un instalador de Windows firmado."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de OvertChat](https://overtchat.com/), [descargas](https://overtchat.com/downloads/) e [instalación](https://overtchat.com/setup/), leídas el 25 de diciembre de 2026.",
          "[Privacidad](https://overtchat.com/privacy/), fechada el 18 de octubre de 2026, leída el 25 de diciembre de 2026.",
          "[Repositorio](https://github.com/yoloyash/overtchat), [guía de operación](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) y [versiones](https://github.com/yoloyash/overtchat/releases), leídos el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Open WebUI](/es/local-llms/open-webui-review) — interfaz de chat autoalojada.",
          "[Reseña de AnythingLLM](/es/power-local-llm/anythingllm-review) — chat con documentos.",
          "[Reseña de Hollama](/es/power-local-llm/hollama-review) — interfaz de chat pequeña.",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "OvertChat Review: os apps exigem seu próprio servidor",
    "seoTitle": "OvertChat Review: os apps exigem seu próprio servidor",
    "intro": "O OvertChat é um chat auto-hospedado sob licença MIT para modelos de IA locais e hospedados: você roda o servidor com Docker no seu computador e acessa pelo navegador, app de desktop ou celular. A versão do servidor é a 0.40.0, de 19 de dezembro de 2026, com commits em 24 de dezembro de 2026. A PromptQuorum leu o [site oficial](https://overtchat.com/), a documentação e o repositório, mas não instalou nem testou o OvertChat.",
    "metaDescription": "Análise do OvertChat: chat auto-hospedado para modelos locais e hospedados, com voz, busca e apps de celular. Instalação, Windows sem assinatura, dados.",
    "twitterDescription": "O OvertChat é um chat de IA auto-hospedado. Os apps de desktop e celular só funcionam com um servidor que você configura.",
    "audience": "Para quem quer um chat privado em casa em vários dispositivos e pode deixar um computador ligado como servidor.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OvertChat review",
    "targetKeywords": [
      "overtchat",
      "overtchat review",
      "overtchat ollama",
      "overtchat auto-hospedado",
      "overtchat app",
      "overtchat baixar",
      "chat de ia auto-hospedado modelos locais"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Kokoro"
    ],
    "current_hardware_mentioned": [
      "Linux PC",
      "Mac",
      "Windows PC",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**O OvertChat dá aos modelos locais um único chat com voz, busca e contas em todos os seus dispositivos.** **Os [apps de desktop e celular](https://overtchat.com/downloads/) são apenas clientes: sem servidor próprio, não fazem nada.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O OvertChat roda modelos no meu celular?",
        "answer": "Não. O fabricante informa que os apps exigem um servidor OvertChat existente e não o instalam nem rodam modelos no aparelho.",
        "bullets": [
          "Funciona com Ollama, vLLM, llama.cpp, SGLang, LM Studio e qualquer servidor compatível com OpenAI, além de provedores hospedados.",
          "Servidor em Linux, macOS ou Windows 11 com Docker.",
          "Inclui reconhecimento de fala, síntese, busca na web e um sandbox de código offline.",
          "Versão do servidor 0.40.0, de 19 de dezembro de 2026."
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
        "label": "Antes de instalar o OvertChat",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o OvertChat?",
        "anchor": "what-is-overtchat"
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
            "text": "O OvertChat é um chat web auto-hospedado, com apps de desktop e celular, ligado aos seus servidores de modelos."
          },
          {
            "type": "plain-terms",
            "text": "Instala-se uma vez num computador que fica ligado, e cada pessoa entra pelo próprio aparelho."
          }
        ],
        "items": [
          "Manutenção: versões em 19 e commits em 24 de dezembro de 2026, sem aviso de projeto parado.",
          "Modelos: seu servidor local ou um provedor hospedado; o OvertChat não é um modelo.",
          "Licença: MIT, segundo o repositório.",
          "Dados: contas, conversas e arquivos num banco SQLite no seu servidor, segundo o projeto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Análise baseada no site oficial, na documentação e no repositório, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o OvertChat."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o OvertChat",
        "content": "**Confirme que há um computador para ser o servidor antes de baixar um app.**",
        "items": [
          "Os [apps](https://overtchat.com/downloads/) exigem um servidor existente e não rodam modelos no aparelho.",
          "É preciso um computador ligado, Docker (Docker Desktop no Mac e Windows) e um terminal para instalar.",
          "A [página de downloads](https://overtchat.com/downloads/) diz que o instalador de Windows não é assinado: o Windows pode avisar ou bloquear.",
          "Um provedor de modelos hospedado recebe as solicitações que você enviar a ele; “auto-hospedado” não torna cada conversa local.",
          "Alternativas: [Open WebUI](/pt/local-llms/open-webui-review), [AnythingLLM](/pt/power-local-llm/anythingllm-review) ou [Hollama](/pt/power-local-llm/hollama-review)."
        ]
      },
      "overview": {
        "id": "what-is-overtchat",
        "title": "O que é o OvertChat?",
        "content": [
          "**Você aponta o OvertChat para os modelos que já roda e usa as mesmas conversas em todas as telas.** A primeira conta é a do administrador e outras podem ser adicionadas.",
          "O projeto cita ainda documentos e gráficos ao lado do chat, projetos, memória, servidores MCP e um conector que comanda agentes de código nas suas máquinas com as ferramentas e credenciais delas."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O servidor é instalado com um comando da página de instalação; os apps são baixados à parte.**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Servidor",
            "Detalhes": "[Página de instalação](https://overtchat.com/setup/): script para Linux, macOS e Windows 11"
          },
          {
            "Item": "Apps de desktop",
            "Detalhes": "macOS 13 ou mais novo, Windows 11 x64, Linux x64 (deb, rpm, AppImage)"
          },
          {
            "Item": "Downloads",
            "Detalhes": "[overtchat.com/downloads](https://overtchat.com/downloads/)"
          },
          {
            "Item": "iPhone / iPad",
            "Detalhes": "[App Store](https://apps.apple.com/br/app/overtchat/id6812165221)"
          },
          {
            "Item": "Android",
            "Detalhes": "[Google Play](https://play.google.com/store/apps/details?id=com.overtchat.mobile)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[GitHub](https://github.com/yoloyash/overtchat)"
          }
        ],
        "note": "O servidor 0.40.0, o app de celular 1.32.0 e o app de desktop 0.19.0 são de 19 de dezembro de 2026 ([versões](https://github.com/yoloyash/overtchat/releases)). O script de instalação executa código da web no seu shell; leia antes, se isso importar."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelas fontes",
        "content": [
          "**Esses recursos vêm das páginas do projeto; nenhum foi testado aqui.**"
        ],
        "items": [
          "**Voz ao vivo** com Parakeet e Kokoro, com interrupção da resposta.",
          "**Busca na web** com SearXNG ou Brave e citações.",
          "**Sandbox Python** que trabalha offline sobre os arquivos anexados.",
          "**Arquivos** PDF, Word, Excel e CSV, além de imagens e memória.",
          "**Contas** para várias pessoas, com um relay opcional para um endereço público."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos e limites",
        "content": [
          "**O hardware necessário depende sobretudo dos modelos conectados.**"
        ],
        "items": [
          "Servidor: Linux x64 ou ARM64, Mac com Apple Silicon ou Intel, ou PC com Windows 11 x64.",
          "A voz roda na CPU; em GPUs NVIDIA, o fabricante diz que a camada de voz cabe em menos de 8 GB de VRAM.",
          "O [guia de operação](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) estima o Kokoro em cerca de 3 a 4 GB de VRAM.",
          "Conexões com agentes de código no Windows exigem também Node.js 22 ou mais novo."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a [política de privacidade](https://overtchat.com/privacy/), o publicador não mantém serviço de chat hospedado; suas conversas ficam no servidor que você usa.** Solicitações a um provedor hospedado vão para ele, sob as regras dele.",
          "O app de celular pode enviar relatórios de falha ao Sentry, que podem incluir o endereço do servidor; notificações opcionais passam pelo Expo e pela Apple ou Google. O serviço opcional OvertChat Cloud guarda um registro pequeno da sua conta Google e repassa tráfego cifrado que o fabricante diz não conseguir ler."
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
            "Aplicativo": "[Open WebUI](/pt/local-llms/open-webui-review)",
            "Plataformas": "Web, self-hosted",
            "Preço / licença": "Grátis / ver análise",
            "Principal diferença": "Chat auto-hospedado muito usado; a licença tem uma condição de marca"
          },
          {
            "Aplicativo": "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Plataformas": "Windows, macOS, Linux, Web",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Chat com documentos e banco vetorial integrado"
          },
          {
            "Aplicativo": "[Hollama](/pt/power-local-llm/hollama-review)",
            "Plataformas": "Windows, macOS, Linux, Web",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Interface pequena para Ollama e servidores compatíveis com OpenAI"
          }
        ],
        "note": "Nenhum foi testado contra o OvertChat; confira licença e recursos atuais."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O OvertChat é grátis?",
            "a": "O software tem licença MIT. O fabricante descreve o OvertChat Cloud como beta grátis com limites. Hardware e provedor hospedado são à parte."
          },
          {
            "q": "Funciona sem internet?",
            "a": "Modelos locais e serviços incluídos rodam no seu servidor. Busca na web, provedores hospedados, atualizações e notificações precisam de conexão."
          },
          {
            "q": "Quais servidores de modelos funcionam?",
            "a": "O projeto cita Ollama, vLLM, llama.cpp, SGLang, LM Studio e qualquer servidor compatível com OpenAI."
          },
          {
            "q": "Há app para iPhone?",
            "a": "Sim, na App Store, e app Android no Google Play ou em APK. Ambos se conectam ao seu servidor."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O OvertChat é um servidor de chat sob licença MIT, em desenvolvimento ativo, com cobertura de clientes incomum. Serve para famílias e equipes pequenas que já rodam modelos e lidam bem com Docker. Procure outra opção se quiser um app que rode o modelo no próprio aparelho ou um instalador de Windows assinado."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do OvertChat](https://overtchat.com/), [downloads](https://overtchat.com/downloads/) e [instalação](https://overtchat.com/setup/), lidos em 25 de dezembro de 2026.",
          "[Privacidade](https://overtchat.com/privacy/), datada de 18 de outubro de 2026, lida em 25 de dezembro de 2026.",
          "[Repositório](https://github.com/yoloyash/overtchat), [guia de operação](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) e [versões](https://github.com/yoloyash/overtchat/releases), lidos em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Open WebUI](/pt/local-llms/open-webui-review) — interface de chat auto-hospedada.",
          "[Análise do AnythingLLM](/pt/power-local-llm/anythingllm-review) — chat com documentos.",
          "[Análise do Hollama](/pt/power-local-llm/hollama-review) — interface de chat pequena.",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "OvertChat Review：アプリには自分のサーバーが必要",
    "seoTitle": "OvertChat Review：アプリには自分のサーバーが必要",
    "intro": "OvertChatはMITライセンスのセルフホスト型チャットで、ローカルとクラウドのAIモデルに対応します。自分のパソコンでDockerを使ってサーバーを動かし、ブラウザー、デスクトップアプリ、スマホから使います。サーバー版は2026年12月19日の0.40.0で、2026年12月24日にもコミットがあります。PromptQuorumは[公式サイト](https://overtchat.com/)、資料、リポジトリを読みましたが、インストールや試用はしていません。",
    "metaDescription": "OvertChatのレビュー。ローカル・クラウドのモデル向けセルフホスト型チャットで、音声、検索、スマホアプリに対応します。導入要件、署名なしのWindows版、データの扱いを解説。",
    "twitterDescription": "OvertChatはセルフホスト型のAIチャットです。デスクトップとスマホのアプリは、自分で構築したサーバーがないと使えません。",
    "audience": "家族の複数端末で私的なチャットを使いたく、サーバー用のパソコンを動かし続けられる方向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OvertChat レビュー",
    "targetKeywords": [
      "overtchat",
      "overtchat レビュー",
      "overtchat ollama",
      "overtchat セルフホスト",
      "overtchat アプリ",
      "overtchat ダウンロード",
      "セルフホスト AIチャット ローカルモデル"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Kokoro"
    ],
    "current_hardware_mentioned": [
      "Linux PC",
      "Mac",
      "Windows PC",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**OvertChatは、ローカルモデルに音声・検索・アカウント付きの共通チャットを全端末で提供します。** **[デスクトップとスマホのアプリ](https://overtchat.com/downloads/)は接続用にすぎず、自分のサーバーがなければ何もできません。**",
    "quickAnswerTop": {
      "ja": {
        "question": "OvertChatはスマホ上でモデルを動かしますか。",
        "answer": "いいえ。開発元によると、アプリは既存のOvertChatサーバーが必要で、サーバーの導入も端末上でのモデル実行もしません。",
        "bullets": [
          "Ollama、vLLM、llama.cpp、SGLang、LM StudioなどOpenAI互換サーバーとクラウド事業者に対応。",
          "サーバーはDockerを使いLinux、macOS、Windows 11で動作。",
          "音声認識、音声合成、Web検索、オフラインのコード実行環境を同梱。",
          "サーバー版0.40.0（2026年12月19日）。"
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
        "label": "OvertChatをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "OvertChatとは",
        "anchor": "what-is-overtchat"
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
            "text": "OvertChatは、自分のモデルサーバーに接続する、デスクトップ・スマホアプリ付きのセルフホスト型Webチャットです。"
          },
          {
            "type": "plain-terms",
            "text": "常時動くパソコンに一度入れ、各自が自分の端末からサインインします。"
          }
        ],
        "items": [
          "保守状況：2026年12月19日のリリースと24日のコミットがあり、停滞の警告は対象外です。",
          "モデル：自分のローカルサーバーかクラウド事業者。OvertChat自体はモデルではありません。",
          "ライセンス：リポジトリによるとMIT。",
          "データ：アカウント、会話、ファイルはサーバー上のSQLiteに保存される、としています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューは2026年12月25日に読んだ公式サイト、資料、リポジトリに基づきます。PromptQuorumはインストール、実行、計測をしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OvertChatをインストールする前に",
        "content": "**アプリを入れる前に、サーバーにするパソコンがあるか確認してください。**",
        "items": [
          "[アプリ](https://overtchat.com/downloads/)は既存のサーバーが必要で、端末上でモデルは動きません。",
          "常時起動のパソコン、Docker（MacとWindowsはDocker Desktop）、設定用のターミナルが必要です。",
          "[ダウンロードページ](https://overtchat.com/downloads/)によるとWindowsのインストーラーは未署名で、警告やブロックが起こる場合があります。",
          "クラウドのモデル事業者には送った内容が届くため、セルフホストでも会話がすべてローカルとは限りません。",
          "代替：[Open WebUI](/ja/local-llms/open-webui-review)、[AnythingLLM](/ja/power-local-llm/anythingllm-review)、[Hollama](/ja/power-local-llm/hollama-review)。"
        ]
      },
      "overview": {
        "id": "what-is-overtchat",
        "title": "OvertChatとは",
        "content": [
          "**すでに動かしているモデルを指定すれば、同じ会話をどの画面でも使えます。** 最初のアカウントが管理者となり、他の人の分も追加できます。",
          "チャット横の文書やグラフ、プロジェクト、記憶、MCPサーバー、自分のマシンのツールと認証情報でコーディングエージェントを操作する接続機能も挙げられています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**サーバーは設定ページの1コマンドで入れ、アプリは別途ダウンロードします。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "サーバー",
            "内容": "[設定ページ](https://overtchat.com/setup/)：Linux・macOS・Windows 11向けスクリプト"
          },
          {
            "項目": "デスクトップアプリ",
            "内容": "macOS 13以降、Windows 11 x64、Linux x64（deb、rpm、AppImage）"
          },
          {
            "項目": "ダウンロード",
            "内容": "[overtchat.com/downloads](https://overtchat.com/downloads/)"
          },
          {
            "項目": "iPhone / iPad",
            "内容": "[App Store](https://apps.apple.com/jp/app/overtchat/id6812165221)"
          },
          {
            "項目": "Android",
            "内容": "[Google Play](https://play.google.com/store/apps/details?id=com.overtchat.mobile)"
          },
          {
            "項目": "ソース",
            "内容": "[GitHub](https://github.com/yoloyash/overtchat)"
          }
        ],
        "note": "サーバー0.40.0、スマホアプリ1.32.0、デスクトップアプリ0.19.0はいずれも2026年12月19日です（[リリース](https://github.com/yoloyash/overtchat/releases)）。導入スクリプトはWebのコードをシェルで実行するため、気になる場合は先に内容を確認してください。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源に記載された機能",
        "content": [
          "**以下はプロジェクトの掲載内容で、当サイトでは試していません。**"
        ],
        "items": [
          "**ライブ音声：**ParakeetとKokoroを同梱し、返答の途中で割り込めます。",
          "**Web検索：**SearXNGかBraveで出典付き。",
          "**Python実行環境：**添付ファイルをオフラインで処理。",
          "**ファイル：**PDF、Word、Excel、CSVや画像、記憶に対応。",
          "**アカウント：**複数人で利用でき、公開アドレス用の中継も選べます。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "動作要件と制限",
        "content": [
          "**必要なハードウェアは主に接続するモデルで決まります。**"
        ],
        "items": [
          "サーバー：Linux x64かARM64、Apple SiliconかIntelのMac、Windows 11 x64のPC。",
          "音声はCPUでも動き、NVIDIA GPUでは音声部分が8GB未満のVRAMに収まるとされています。",
          "[運用ガイド](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md)はKokoroに約3〜4GBのVRAMを見込んでいます。",
          "Windowsでコーディングエージェントを接続するにはNode.js 22以降も必要です。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[プライバシーポリシー](https://overtchat.com/privacy/)によると発行者はチャットサービスを運営せず、会話は利用するサーバーに保存されます。** クラウド事業者への依頼はその事業者の規約で扱われます。",
          "スマホアプリはSentryに障害報告を送る場合があり、サーバーのアドレスが含まれることがあります。任意の通知はExpoとAppleまたはGoogleを経由します。任意のOvertChat CloudはGoogleサインインの小さな記録を保持し、開発元が読めないとする暗号化通信を中継します。"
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
            "アプリ": "[Open WebUI](/ja/local-llms/open-webui-review)",
            "対応環境": "Web, self-hosted",
            "価格 / ライセンス": "無料 / レビュー参照",
            "主な違い": "広く使われるセルフホスト型チャット。ライセンスにブランド表示の条件あり"
          },
          {
            "アプリ": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "対応環境": "Windows, macOS, Linux, Web",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "ベクトルDB内蔵の文書チャット"
          },
          {
            "アプリ": "[Hollama](/ja/power-local-llm/hollama-review)",
            "対応環境": "Windows, macOS, Linux, Web",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "OllamaやOpenAI互換サーバー向けの小型画面"
          }
        ],
        "note": "いずれもOvertChatと比較試験していません。最新のライセンスと機能を確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OvertChatは無料ですか。",
            "a": "ソフトはMITライセンスです。OvertChat Cloudは制限付きの無料ベータと説明されています。機器やクラウド事業者の費用は別です。"
          },
          {
            "q": "インターネットなしで使えますか。",
            "a": "ローカルモデルと同梱サービスはサーバーで動きます。Web検索、クラウド事業者、更新確認、通知には接続が必要です。"
          },
          {
            "q": "どのモデルサーバーが使えますか。",
            "a": "Ollama、vLLM、llama.cpp、SGLang、LM Studio、OpenAI互換サーバー全般が挙げられています。"
          },
          {
            "q": "iPhoneアプリはありますか。",
            "a": "はい。App Storeにあり、AndroidはGoogle PlayかAPKです。どちらも自分のサーバーに接続します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "OvertChatは活発に開発されているMITライセンスのチャットサーバーで、対応クライアントが非常に揃っています。すでにモデルを動かし、Dockerに慣れた家庭や小さなチームに向きます。端末上でモデルを動かすアプリや、署名付きのWindowsインストーラーが必要なら別を探してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[OvertChat公式サイト](https://overtchat.com/)、[ダウンロード](https://overtchat.com/downloads/)、[設定](https://overtchat.com/setup/)（2026年12月25日確認）。",
          "[プライバシーポリシー](https://overtchat.com/privacy/)（2026年10月18日付、2026年12月25日確認）。",
          "[リポジトリ](https://github.com/yoloyash/overtchat)、[運用ガイド](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md)、[リリース](https://github.com/yoloyash/overtchat/releases)（2026年12月25日確認）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Open WebUIレビュー](/ja/local-llms/open-webui-review) — セルフホスト型チャット画面。",
          "[AnythingLLMレビュー](/ja/power-local-llm/anythingllm-review) — 文書チャット。",
          "[Hollamaレビュー](/ja/power-local-llm/hollama-review) — 小型のチャット画面。",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "OvertChat Review：应用需要自己的服务器",
    "seoTitle": "OvertChat Review：应用需要自己的服务器",
    "intro": "OvertChat 是采用 MIT 许可的自托管聊天，支持本地与云端 AI 模型：你在自己的电脑上用 Docker 运行服务器，通过浏览器、桌面应用或手机访问。服务器版本为 2026年12月19日的 0.40.0，2026年12月24日仍有提交。PromptQuorum 阅读了[官网](https://overtchat.com/)、文档和仓库，但没有安装或测试。",
    "metaDescription": "OvertChat 评测：面向本地与云端模型的自托管聊天，支持语音、搜索和手机应用。梳理部署要求、未签名的 Windows 版本、数据流向以及订阅无关的费用。",
    "twitterDescription": "OvertChat 是自托管 AI 聊天。桌面和手机应用必须连接你自己搭建的服务器。",
    "audience": "适合想让家人在多台设备上使用私有聊天，并能让一台电脑持续开机作服务器的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OvertChat 评测",
    "targetKeywords": [
      "overtchat",
      "overtchat 评测",
      "overtchat ollama",
      "overtchat 自托管",
      "overtchat 应用",
      "overtchat 下载",
      "自托管 AI 聊天 本地模型"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Kokoro"
    ],
    "current_hardware_mentioned": [
      "Linux PC",
      "Mac",
      "Windows PC",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**OvertChat 让本地模型拥有一个带语音、搜索和账号、各设备通用的聊天界面。** **它的[桌面和手机应用](https://overtchat.com/downloads/)只是客户端，没有你自己的服务器就无法使用。**",
    "quickAnswerTop": {
      "zh": {
        "question": "OvertChat 会在手机上运行模型吗？",
        "answer": "不会。开发者说明应用需要已有的 OvertChat 服务器，应用既不安装服务器，也不在设备上运行模型。",
        "bullets": [
          "支持 Ollama、vLLM、llama.cpp、SGLang、LM Studio 及任何兼容 OpenAI 的服务器，也支持云端服务商。",
          "服务器可在 Linux、macOS 或 Windows 11 上用 Docker 运行。",
          "内置语音识别、语音合成、网页搜索和离线代码沙盒。",
          "服务器版本 0.40.0，发布于 2026年12月19日。"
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
        "label": "安装 OvertChat 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "OvertChat 是什么？",
        "anchor": "what-is-overtchat"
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
            "text": "OvertChat 是连接你自己模型服务器的自托管网页聊天，带桌面和手机应用。"
          },
          {
            "type": "plain-terms",
            "text": "在常开的电脑上安装一次，每个人用自己的设备登录。"
          }
        ],
        "items": [
          "维护状态：2026年12月19日有版本发布、24日有提交，不适用停更警告。",
          "模型：自己的本地服务器或云端服务商，OvertChat 本身不是模型。",
          "许可：仓库标明 MIT。",
          "数据：项目称账号、聊天和文件保存在服务器上的一个 SQLite 数据库中。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据 2026年12月25日阅读的官网、文档和仓库。PromptQuorum 没有安装、运行或实测 OvertChat。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 OvertChat 之前",
        "content": "**下载应用前，先确认你有一台可作服务器的电脑。**",
        "items": [
          "[应用](https://overtchat.com/downloads/)需要现有服务器，不会在设备上运行模型。",
          "需要常开的电脑、Docker（Mac 和 Windows 用 Docker Desktop）以及用于安装的终端。",
          "[下载页面](https://overtchat.com/downloads/)注明 Windows 安装程序未签名，系统可能提示或拦截。",
          "云端模型服务商会收到发给它的请求，“自托管”并不代表每段对话都在本地。",
          "替代品：[Open WebUI](/zh/local-llms/open-webui-review)、[AnythingLLM](/zh/power-local-llm/anythingllm-review) 或 [Hollama](/zh/power-local-llm/hollama-review)。"
        ]
      },
      "overview": {
        "id": "what-is-overtchat",
        "title": "OvertChat 是什么？",
        "content": [
          "**把 OvertChat 指向你已在运行的模型，即可在所有屏幕上使用同一批对话。** 第一个账号为管理员，可以再为其他人添加账号。",
          "项目还列出聊天旁的文档与图表、项目分组、记忆、MCP 服务器，以及用机器自带工具和凭据操控编程代理的连接器。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**服务器用安装页面的一条命令安装，应用另行下载。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "服务器",
            "说明": "[安装页面](https://overtchat.com/setup/)：适用于 Linux、macOS、Windows 11 的脚本"
          },
          {
            "项目": "桌面应用",
            "说明": "macOS 13 及以上、Windows 11 x64、Linux x64（deb、rpm、AppImage）"
          },
          {
            "项目": "下载",
            "说明": "[overtchat.com/downloads](https://overtchat.com/downloads/)"
          },
          {
            "项目": "iPhone / iPad",
            "说明": "[App Store](https://apps.apple.com/cn/app/overtchat/id6812165221)"
          },
          {
            "项目": "Android",
            "说明": "[Google Play](https://play.google.com/store/apps/details?id=com.overtchat.mobile)"
          },
          {
            "项目": "源码",
            "说明": "[GitHub](https://github.com/yoloyash/overtchat)"
          }
        ],
        "note": "服务器 0.40.0、手机应用 1.32.0 和桌面应用 0.19.0 均发布于 2026年12月19日（[版本记录](https://github.com/yoloyash/overtchat/releases)）。安装脚本会在终端运行网上代码，如在意请先阅读。"
      },
      "features": {
        "id": "key-features",
        "title": "资料中记载的功能",
        "content": [
          "**以下功能来自项目页面，本站没有测试。**"
        ],
        "items": [
          "**实时语音：**内置 Parakeet 和 Kokoro，可打断回复。",
          "**网页搜索：**通过 SearXNG 或 Brave，附引用。",
          "**Python 沙盒：**离线处理附件。",
          "**文件：**支持 PDF、Word、Excel、CSV，以及图片和记忆。",
          "**多账号：**可多人使用，可选中继提供公网地址。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "运行要求与限制",
        "content": [
          "**硬件需求主要取决于所连接的模型。**"
        ],
        "items": [
          "服务器：Linux x64 或 ARM64、Apple Silicon 或 Intel 的 Mac、Windows 11 x64 电脑。",
          "语音可用 CPU 运行；开发者称在 NVIDIA GPU 上语音部分占用不到 8 GB 显存。",
          "[运维指南](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md)估计 Kokoro 约需 3–4 GB 显存。",
          "在 Windows 上连接编程代理还需要 Node.js 22 及以上。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**根据[隐私政策](https://overtchat.com/privacy/)，发布者不运营聊天服务，你的对话保存在你使用的服务器上。** 发给云端服务商的请求按其政策处理。",
          "手机应用可能向 Sentry 发送崩溃报告，其中可能包含服务器地址；可选推送通过 Expo 及苹果或谷歌服务。可选的 OvertChat Cloud 保存来自 Google 登录的少量账号记录，并中继开发者称无法读取的加密流量。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发者的声明。PromptQuorum 没有分析网络流量。"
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
            "应用": "[Open WebUI](/zh/local-llms/open-webui-review)",
            "平台": "Web, self-hosted",
            "价格 / 许可": "免费 / 见评测",
            "主要区别": "使用广泛的自托管聊天，许可含品牌保留条件"
          },
          {
            "应用": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "平台": "Windows, macOS, Linux, Web",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "内置向量库的文档聊天"
          },
          {
            "应用": "[Hollama](/zh/power-local-llm/hollama-review)",
            "平台": "Windows, macOS, Linux, Web",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "面向 Ollama 和兼容 OpenAI 服务器的小型界面"
          }
        ],
        "note": "它们均未与 OvertChat 做过对比测试，请核对最新许可与功能。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "OvertChat 免费吗？",
            "a": "软件采用 MIT 许可。开发者称 OvertChat Cloud 是有限额的免费测试版。硬件和云端服务商费用另计。"
          },
          {
            "q": "没有网络能用吗？",
            "a": "本地模型和内置服务在你的服务器上运行。网页搜索、云端服务商、更新检查和推送需要联网。"
          },
          {
            "q": "支持哪些模型服务器？",
            "a": "项目列出 Ollama、vLLM、llama.cpp、SGLang、LM Studio 以及任何兼容 OpenAI 的服务器。"
          },
          {
            "q": "有 iPhone 应用吗？",
            "a": "有，可在 App Store 下载；Android 应用在 Google Play 或以 APK 提供。两者都连接你自己的服务器。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "OvertChat 是持续开发、采用 MIT 许可的聊天服务器，客户端覆盖罕见地完整。适合已经在运行模型并熟悉 Docker 的家庭和小团队。如果你想要在设备上直接运行模型的应用，或带签名的 Windows 安装程序，请另找方案。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[OvertChat 官网](https://overtchat.com/)、[下载页](https://overtchat.com/downloads/)和[安装页](https://overtchat.com/setup/)，2026年12月25日查阅。",
          "[隐私政策](https://overtchat.com/privacy/)（标注日期 2026年10月18日），2026年12月25日查阅。",
          "[代码仓库](https://github.com/yoloyash/overtchat)、[运维指南](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md)和[版本记录](https://github.com/yoloyash/overtchat/releases)，2026年12月25日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Open WebUI 评测](/zh/local-llms/open-webui-review) — 自托管聊天界面。",
          "[AnythingLLM 评测](/zh/power-local-llm/anythingllm-review) — 文档聊天。",
          "[Hollama 评测](/zh/power-local-llm/hollama-review) — 小型聊天界面。",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "مراجعة OvertChat: التطبيقات تحتاج إلى خادمك الخاص",
    "seoTitle": "مراجعة OvertChat: التطبيقات تحتاج إلى خادمك الخاص",
    "intro": "‏OvertChat محادثة مستضافة ذاتياً برخصة MIT لنماذج ذكاء اصطناعي محلية وسحابية: تشغّل الخادم عبر Docker على حاسوبك وتصل إليه من المتصفح أو تطبيق سطح المكتب أو الهاتف. إصدار الخادم 0.40.0 بتاريخ 19 ديسمبر 2026، مع تغييرات في 24 ديسمبر 2026. قرأت PromptQuorum [الموقع الرسمي](https://overtchat.com/) والوثائق والمستودع، لكنها لم تثبّت OvertChat ولم تختبره.",
    "metaDescription": "مراجعة OvertChat: محادثة مستضافة ذاتياً لنماذج محلية وسحابية مع الصوت والبحث وتطبيقات الهاتف. متطلبات الإعداد ونسخة Windows غير الموقّعة والبيانات.",
    "twitterDescription": "‏OvertChat محادثة ذكاء اصطناعي تستضيفها بنفسك. تطبيقات الحاسوب والهاتف لا تعمل إلا مع خادم تُعدّه.",
    "audience": "لمن يريد محادثة خاصة للأسرة على عدة أجهزة ويستطيع إبقاء حاسوب يعمل خادماً.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة OvertChat",
    "targetKeywords": [
      "overtchat",
      "مراجعة overtchat",
      "overtchat ollama",
      "overtchat استضافة ذاتية",
      "تطبيق overtchat",
      "تنزيل overtchat",
      "محادثة ذكاء اصطناعي محلية"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Kokoro"
    ],
    "current_hardware_mentioned": [
      "Linux PC",
      "Mac",
      "Windows PC",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**يمنح OvertChat النماذج المحلية محادثة واحدة بالصوت والبحث والحسابات على كل أجهزتك.** **[تطبيقات الحاسوب والهاتف](https://overtchat.com/downloads/) مجرد عملاء: بلا خادم خاص بك لا تفعل شيئاً.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل OvertChat النماذج على هاتفي؟",
        "answer": "لا. تقول الشركة إن التطبيقات تتطلب خادم OvertChat قائماً، ولا تثبّته ولا تشغّل النماذج على الجهاز.",
        "bullets": [
          "يعمل مع Ollama وvLLM وllama.cpp وSGLang وLM Studio وأي خادم متوافق مع OpenAI، ومع المزودين السحابيين.",
          "الخادم على Linux أو macOS أو Windows 11 عبر Docker.",
          "تعرف على الكلام وتوليد صوت وبحث ويب وبيئة شفرة معزولة دون اتصال، مرفقة.",
          "إصدار الخادم 0.40.0 بتاريخ 19 ديسمبر 2026."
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
        "label": "قبل تثبيت OvertChat",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو OvertChat؟",
        "anchor": "what-is-overtchat"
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
            "text": "‏OvertChat محادثة ويب تستضيفها بنفسك مع تطبيقات للحاسوب والهاتف، تتصل بخوادم نماذجك."
          },
          {
            "type": "plain-terms",
            "text": "تثبّته مرة على حاسوب يبقى يعمل، ويدخل كل شخص من جهازه."
          }
        ],
        "items": [
          "الصيانة: إصدارات في 19 وتغييرات في 24 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.",
          "النماذج: خادمك المحلي أو مزود سحابي؛ وOvertChat ليس نموذجاً.",
          "الرخصة: MIT بحسب المستودع.",
          "البيانات: الحسابات والمحادثات والملفات في قاعدة SQLite على خادمك بحسب المشروع."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند المراجعة إلى الموقع الرسمي والوثائق والمستودع كما قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تشغّله ولم تقسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت OvertChat",
        "content": "**تأكد من وجود حاسوب يعمل خادماً قبل تنزيل أي تطبيق.**",
        "items": [
          "تتطلب [التطبيقات](https://overtchat.com/downloads/) خادماً قائماً ولا تشغّل النماذج على الجهاز.",
          "تحتاج إلى حاسوب يبقى يعمل وDocker (‏Docker Desktop على Mac وWindows) وطرفية للإعداد.",
          "تذكر [صفحة التنزيل](https://overtchat.com/downloads/) أن مثبّت Windows غير موقّع، وقد يحذّر النظام أو يمنعه.",
          "يتلقى المزود السحابي الطلبات التي توجهها إليه؛ فالاستضافة الذاتية لا تجعل كل محادثة محلية.",
          "البدائل: [Open WebUI](/ar/local-llms/open-webui-review) أو [AnythingLLM](/ar/power-local-llm/anythingllm-review) أو [Hollama](/ar/power-local-llm/hollama-review)."
        ]
      },
      "overview": {
        "id": "what-is-overtchat",
        "title": "ما هو OvertChat؟",
        "content": [
          "**توجّه OvertChat إلى النماذج التي تشغّلها فعلاً وتستخدم المحادثات نفسها على كل شاشة.** الحساب الأول هو المدير، ويمكن إضافة حسابات أخرى.",
          "ويذكر المشروع أيضاً مستندات ورسوماً بجانب المحادثة ومشاريع وذاكرة وخوادم MCP ووصلة تقود وكلاء البرمجة على أجهزتك بأدواتها وبيانات اعتمادها."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يُثبَّت الخادم بأمر من صفحة الإعداد، وتُنزَّل التطبيقات على حدة.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "الخادم",
            "التفاصيل": "[صفحة الإعداد](https://overtchat.com/setup/): سكربت لأنظمة Linux وmacOS وWindows 11"
          },
          {
            "البند": "تطبيقات الحاسوب",
            "التفاصيل": "macOS 13 أو أحدث وWindows 11 x64 وLinux x64 (‏deb وrpm وAppImage)"
          },
          {
            "البند": "التنزيلات",
            "التفاصيل": "[overtchat.com/downloads](https://overtchat.com/downloads/)"
          },
          {
            "البند": "iPhone / iPad",
            "التفاصيل": "[App Store](https://apps.apple.com/sa/app/overtchat/id6812165221)"
          },
          {
            "البند": "Android",
            "التفاصيل": "[Google Play](https://play.google.com/store/apps/details?id=com.overtchat.mobile)"
          },
          {
            "البند": "المصدر",
            "التفاصيل": "[GitHub](https://github.com/yoloyash/overtchat)"
          }
        ],
        "note": "الخادم 0.40.0 وتطبيق الهاتف 1.32.0 وتطبيق الحاسوب 0.19.0 بتاريخ 19 ديسمبر 2026 ([الإصدارات](https://github.com/yoloyash/overtchat/releases)). سكربت التثبيت ينفّذ شفرة من الويب في الطرفية، فاقرأه أولاً إن كان ذلك يهمك."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات كما تصفها المصادر",
        "content": [
          "**هذه الميزات من صفحات المشروع، ولم نختبر أياً منها.**"
        ],
        "items": [
          "**صوت مباشر** عبر Parakeet وKokoro مع إمكان مقاطعة الرد.",
          "**بحث ويب** عبر SearXNG أو Brave مع ذكر المصادر.",
          "**بيئة Python معزولة** تعمل دون اتصال على الملفات المرفقة.",
          "**ملفات** PDF وWord وExcel وCSV، وصور وذاكرة.",
          "**حسابات** لعدة أشخاص مع وسيط اختياري لعنوان عام."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات والقيود",
        "content": [
          "**تعتمد متطلبات العتاد أساساً على النماذج المتصلة.**"
        ],
        "items": [
          "الخادم: ‏Linux x64 أو ARM64، أو Mac بمعالج Apple Silicon أو Intel، أو حاسوب Windows 11 x64.",
          "يعمل الصوت على المعالج؛ وعلى معالجات NVIDIA الرسومية تقول الشركة إن طبقة الصوت تكفيها أقل من 8 جيجابايت VRAM.",
          "يقدّر [دليل التشغيل](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) حاجة Kokoro بنحو 3 إلى 4 جيجابايت VRAM.",
          "تتطلب وصلات وكلاء البرمجة على Windows كذلك Node.js 22 أو أحدث."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب [سياسة الخصوصية](https://overtchat.com/privacy/) لا يدير الناشر خدمة محادثة مستضافة، وتبقى محادثاتك على الخادم الذي تستخدمه.** أما الطلبات إلى مزود سحابي فتذهب إليه وفق سياسته.",
          "قد يرسل تطبيق الهاتف تقارير أعطال إلى Sentry قد تتضمن عنوان الخادم، وتمر الإشعارات الاختيارية عبر Expo وخدمات Apple أو Google. وتحفظ خدمة OvertChat Cloud الاختيارية سجلاً صغيراً من تسجيل دخول Google وتنقل حركة مشفرة تقول الشركة إنها لا تستطيع قراءتها."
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
            "التطبيق": "[Open WebUI](/ar/local-llms/open-webui-review)",
            "المنصات": "Web, self-hosted",
            "السعر / الترخيص": "مجاني / راجع المراجعة",
            "الفرق الأساسي": "محادثة مستضافة ذاتياً واسعة الانتشار، ورخصتها تشترط إبقاء العلامة"
          },
          {
            "التطبيق": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "المنصات": "Windows, macOS, Linux, Web",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "محادثة المستندات مع قاعدة متجهات مدمجة"
          },
          {
            "التطبيق": "[Hollama](/ar/power-local-llm/hollama-review)",
            "المنصات": "Windows, macOS, Linux, Web",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "واجهة صغيرة لـ Ollama والخوادم المتوافقة مع OpenAI"
          }
        ],
        "note": "لم نقارن أياً منها اختبارياً مع OvertChat، فتحقق من رخصها وميزاتها الحالية."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل OvertChat مجاني؟",
            "a": "البرنامج برخصة MIT. وتصف الشركة OvertChat Cloud بأنه نسخة تجريبية مجانية بحدود. أما العتاد والمزود السحابي فبتكلفة منفصلة."
          },
          {
            "q": "هل يعمل دون إنترنت؟",
            "a": "تعمل النماذج المحلية والخدمات المرفقة على خادمك. أما بحث الويب والمزودون السحابيون وفحص التحديثات والإشعارات فتحتاج إلى اتصال."
          },
          {
            "q": "ما خوادم النماذج المدعومة؟",
            "a": "يذكر المشروع Ollama وvLLM وllama.cpp وSGLang وLM Studio وأي خادم متوافق مع OpenAI."
          },
          {
            "q": "هل يوجد تطبيق iPhone؟",
            "a": "نعم على App Store، وتطبيق Android على Google Play أو كملف APK. وكلاهما يتصل بخادمك."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "‏OvertChat خادم محادثة برخصة MIT يُطوَّر بنشاط، وتغطية عملائه واسعة بشكل نادر. يناسب الأسر والفرق الصغيرة التي تشغّل النماذج فعلاً وتتقن Docker. ابحث عن غيره إن أردت تطبيقاً يشغّل النموذج على الجهاز نفسه أو مثبّتاً موقّعاً لنظام Windows."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع OvertChat](https://overtchat.com/) و[التنزيلات](https://overtchat.com/downloads/) و[الإعداد](https://overtchat.com/setup/)، قُرئت في 25 ديسمبر 2026.",
          "[سياسة الخصوصية](https://overtchat.com/privacy/) المؤرخة 18 أكتوبر 2026، قُرئت في 25 ديسمبر 2026.",
          "[المستودع](https://github.com/yoloyash/overtchat) و[دليل التشغيل](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) و[الإصدارات](https://github.com/yoloyash/overtchat/releases)، قُرئت في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Open WebUI](/ar/local-llms/open-webui-review) — واجهة محادثة مستضافة ذاتياً.",
          "[مراجعة AnythingLLM](/ar/power-local-llm/anythingllm-review) — محادثة المستندات.",
          "[مراجعة Hollama](/ar/power-local-llm/hollama-review) — واجهة محادثة صغيرة.",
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
    "theme": "Productivity & Knowledge Tools",
    "title": "OvertChat Review: 앱에는 내 서버가 필요합니다",
    "seoTitle": "OvertChat Review: 앱에는 내 서버가 필요합니다",
    "intro": "OvertChat은 로컬·클라우드 AI 모델을 위한 MIT 라이선스 자체 호스팅 채팅입니다. 내 컴퓨터에서 Docker로 서버를 실행하고 브라우저, 데스크톱 앱, 휴대전화로 접속합니다. 서버 버전은 2026년 12월 19일의 0.40.0이며 2026년 12월 24일에도 커밋이 있습니다. PromptQuorum은 [공식 사이트](https://overtchat.com/), 문서, 저장소를 읽었지만 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "OvertChat 리뷰. 로컬·클라우드 모델용 자체 호스팅 채팅으로 음성, 검색, 휴대전화 앱을 지원합니다. 설치 요건, 서명 없는 Windows 버전, 데이터 흐름.",
    "twitterDescription": "OvertChat은 직접 호스팅하는 AI 채팅입니다. 데스크톱과 휴대전화 앱은 내가 만든 서버가 있어야 작동합니다.",
    "audience": "가족이 여러 기기에서 비공개 채팅을 쓰길 원하고, 서버용 컴퓨터를 켜 둘 수 있는 분을 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OvertChat 리뷰",
    "targetKeywords": [
      "overtchat",
      "overtchat 리뷰",
      "overtchat ollama",
      "overtchat 셀프 호스팅",
      "overtchat 앱",
      "overtchat 다운로드",
      "셀프 호스팅 AI 채팅 로컬 모델"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Kokoro"
    ],
    "current_hardware_mentioned": [
      "Linux PC",
      "Mac",
      "Windows PC",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**OvertChat은 로컬 모델에 음성, 검색, 계정을 갖춘 채팅을 모든 기기에서 제공합니다.** **[데스크톱·휴대전화 앱](https://overtchat.com/downloads/)은 클라이언트일 뿐이어서 내 서버가 없으면 아무것도 하지 못합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "OvertChat은 휴대전화에서 모델을 실행하나요?",
        "answer": "아닙니다. 개발사에 따르면 앱은 기존 OvertChat 서버가 필요하며, 서버를 설치하지도 기기에서 모델을 돌리지도 않습니다.",
        "bullets": [
          "Ollama, vLLM, llama.cpp, SGLang, LM Studio 등 OpenAI 호환 서버와 클라우드 제공업체 지원.",
          "서버는 Docker로 Linux, macOS, Windows 11에서 실행.",
          "음성 인식, 음성 합성, 웹 검색, 오프라인 코드 샌드박스 포함.",
          "서버 버전 0.40.0, 2026년 12월 19일."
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
        "label": "OvertChat 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "OvertChat란?",
        "anchor": "what-is-overtchat"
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
            "text": "OvertChat은 내 모델 서버에 연결하는, 데스크톱·휴대전화 앱이 있는 자체 호스팅 웹 채팅입니다."
          },
          {
            "type": "plain-terms",
            "text": "계속 켜 두는 컴퓨터에 한 번 설치하면 각자 자기 기기로 로그인합니다."
          }
        ],
        "items": [
          "관리 상태: 2026년 12월 19일 릴리스와 24일 커밋이 있어 방치 경고 대상이 아닙니다.",
          "모델: 내 로컬 서버나 클라우드 제공업체. OvertChat 자체는 모델이 아닙니다.",
          "라이선스: 저장소 기준 MIT.",
          "데이터: 계정, 대화, 파일은 서버의 SQLite 데이터베이스 하나에 저장된다고 합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 25일에 읽은 공식 사이트, 문서, 저장소를 바탕으로 합니다. PromptQuorum은 설치, 실행, 측정을 하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OvertChat 설치 전에",
        "content": "**앱을 받기 전에 서버로 쓸 컴퓨터가 있는지 확인하세요.**",
        "items": [
          "[앱](https://overtchat.com/downloads/)은 기존 서버가 필요하며 기기에서 모델을 실행하지 않습니다.",
          "켜 둘 컴퓨터, Docker(Mac과 Windows는 Docker Desktop), 설치용 터미널이 필요합니다.",
          "[다운로드 페이지](https://overtchat.com/downloads/)에 따르면 Windows 설치 파일은 서명이 없어 경고하거나 차단될 수 있습니다.",
          "클라우드 모델 제공업체에는 보낸 요청이 전달되므로, 자체 호스팅이라고 모든 대화가 로컬인 것은 아닙니다.",
          "대안: [Open WebUI](/ko/local-llms/open-webui-review), [AnythingLLM](/ko/power-local-llm/anythingllm-review), [Hollama](/ko/power-local-llm/hollama-review)."
        ]
      },
      "overview": {
        "id": "what-is-overtchat",
        "title": "OvertChat란?",
        "content": [
          "**이미 실행 중인 모델을 연결하면 모든 화면에서 같은 대화를 씁니다.** 첫 계정이 관리자이며 다른 사람의 계정도 추가할 수 있습니다.",
          "채팅 옆 문서와 차트, 프로젝트, 기억, MCP 서버, 내 컴퓨터의 도구와 자격 증명으로 코딩 에이전트를 조작하는 연결 기능도 소개합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**서버는 설치 페이지의 명령 한 줄로 설치하고 앱은 따로 받습니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "서버",
            "내용": "[설치 페이지](https://overtchat.com/setup/): Linux, macOS, Windows 11용 스크립트"
          },
          {
            "항목": "데스크톱 앱",
            "내용": "macOS 13 이상, Windows 11 x64, Linux x64(deb, rpm, AppImage)"
          },
          {
            "항목": "다운로드",
            "내용": "[overtchat.com/downloads](https://overtchat.com/downloads/)"
          },
          {
            "항목": "iPhone / iPad",
            "내용": "[App Store](https://apps.apple.com/kr/app/overtchat/id6812165221)"
          },
          {
            "항목": "Android",
            "내용": "[Google Play](https://play.google.com/store/apps/details?id=com.overtchat.mobile)"
          },
          {
            "항목": "소스",
            "내용": "[GitHub](https://github.com/yoloyash/overtchat)"
          }
        ],
        "note": "서버 0.40.0, 휴대전화 앱 1.32.0, 데스크톱 앱 0.19.0은 모두 2026년 12월 19일자입니다([릴리스](https://github.com/yoloyash/overtchat/releases)). 설치 스크립트는 웹의 코드를 셸에서 실행하므로, 신경 쓰이면 먼저 읽어 보세요."
      },
      "features": {
        "id": "key-features",
        "title": "자료에 기재된 기능",
        "content": [
          "**아래 기능은 프로젝트 페이지의 설명이며 여기서는 테스트하지 않았습니다.**"
        ],
        "items": [
          "**실시간 음성:** Parakeet과 Kokoro 포함, 답변 중간에 끼어들 수 있음.",
          "**웹 검색:** SearXNG 또는 Brave, 출처 표시.",
          "**Python 샌드박스:** 첨부 파일을 오프라인으로 처리.",
          "**파일:** PDF, Word, Excel, CSV와 이미지, 기억.",
          "**계정:** 여러 사람이 사용하며, 공개 주소용 중계는 선택."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항과 제한",
        "content": [
          "**필요한 하드웨어는 주로 연결하는 모델에 달려 있습니다.**"
        ],
        "items": [
          "서버: Linux x64 또는 ARM64, Apple Silicon·Intel Mac, Windows 11 x64 PC.",
          "음성은 CPU로도 동작하며, NVIDIA GPU에서는 음성 계층이 VRAM 8GB 미만에 들어간다고 합니다.",
          "[운영 가이드](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md)는 Kokoro에 약 3–4GB VRAM을 예상합니다.",
          "Windows에서 코딩 에이전트를 연결하려면 Node.js 22 이상도 필요합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**[개인정보 처리방침](https://overtchat.com/privacy/)에 따르면 발행자는 호스팅 채팅 서비스를 운영하지 않으며 대화는 사용하는 서버에 있습니다.** 클라우드 제공업체로 보낸 요청은 해당 업체의 정책을 따릅니다.",
          "휴대전화 앱은 Sentry에 오류 보고를 보낼 수 있고 서버 주소가 포함될 수 있으며, 선택형 알림은 Expo와 Apple 또는 Google을 거칩니다. 선택형 OvertChat Cloud는 Google 로그인 기반의 작은 계정 기록을 보관하고, 개발사가 읽을 수 없다고 하는 암호화 트래픽을 중계합니다."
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
            "앱": "[Open WebUI](/ko/local-llms/open-webui-review)",
            "플랫폼": "Web, self-hosted",
            "가격 / 라이선스": "무료 / 리뷰 참조",
            "주요 차이": "널리 쓰이는 자체 호스팅 채팅. 라이선스에 브랜드 유지 조건이 있음"
          },
          {
            "앱": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "플랫폼": "Windows, macOS, Linux, Web",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "벡터 저장소가 내장된 문서 채팅"
          },
          {
            "앱": "[Hollama](/ko/power-local-llm/hollama-review)",
            "플랫폼": "Windows, macOS, Linux, Web",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "Ollama와 OpenAI 호환 서버용 소형 화면"
          }
        ],
        "note": "어느 것도 OvertChat과 비교 테스트하지 않았습니다. 최신 라이선스와 기능을 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OvertChat은 무료인가요?",
            "a": "소프트웨어는 MIT 라이선스입니다. OvertChat Cloud는 제한이 있는 무료 베타라고 설명됩니다. 장비와 클라우드 업체 비용은 별도입니다."
          },
          {
            "q": "인터넷 없이 쓸 수 있나요?",
            "a": "로컬 모델과 포함된 서비스는 서버에서 동작합니다. 웹 검색, 클라우드 업체, 업데이트 확인, 알림은 연결이 필요합니다."
          },
          {
            "q": "어떤 모델 서버를 지원하나요?",
            "a": "Ollama, vLLM, llama.cpp, SGLang, LM Studio와 OpenAI 호환 서버를 소개합니다."
          },
          {
            "q": "iPhone 앱이 있나요?",
            "a": "네, App Store에 있고 Android 앱은 Google Play나 APK로 제공됩니다. 둘 다 내 서버에 연결합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "OvertChat은 활발히 개발되는 MIT 라이선스 채팅 서버로, 클라이언트 지원이 드물게 폭넓습니다. 이미 모델을 운영하고 Docker에 익숙한 가정과 소규모 팀에 맞습니다. 기기에서 직접 모델을 돌리는 앱이나 서명된 Windows 설치 파일이 필요하면 다른 선택지를 찾으세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[OvertChat 웹사이트](https://overtchat.com/), [다운로드](https://overtchat.com/downloads/), [설치](https://overtchat.com/setup/) (2026년 12월 25일 확인).",
          "[개인정보 처리방침](https://overtchat.com/privacy/) (2026년 10월 18일자, 2026년 12월 25일 확인).",
          "[저장소](https://github.com/yoloyash/overtchat), [운영 가이드](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md), [릴리스](https://github.com/yoloyash/overtchat/releases) (2026년 12월 25일 확인)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Open WebUI 리뷰](/ko/local-llms/open-webui-review) — 자체 호스팅 채팅 화면.",
          "[AnythingLLM 리뷰](/ko/power-local-llm/anythingllm-review) — 문서 채팅.",
          "[Hollama 리뷰](/ko/power-local-llm/hollama-review) — 소형 채팅 화면.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
