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
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    originalSource: "https://overtchat.com/",
    nugget: {
      angle: "built-in live voice",
      fact: "The maker says OvertChat runs live voice with bundled Parakeet speech recognition and Kokoro speech output, and you can cut in mid-answer.",
      sourceUrl: "https://overtchat.com/",
      readDate: "2027-01-01"
    },
    title: "OvertChat Review: Self-Hosted AI Chat With Live Voice",
    seoTitle: "OvertChat Review: Self-Hosted AI Chat With Live Voice",
    intro: "OvertChat is an MIT-licensed, self-hosted chat for local and hosted AI models. You run the server with Docker on a computer you control and reach it from a browser, a desktop app or a phone, with voice, web search and accounts for several people. The server release is 0.41.0, dated 26 December 2026.",
    metaDescription: "OvertChat review: self-hosted AI chat with built-in live voice, web search and phone apps for your own models. Setup steps, downloads and limits.",
    twitterDescription: "OvertChat review: talk to your own local model with built-in live voice, then continue the chat on your phone or desktop.",
    audience: "People who want one private chat for a household across devices and can keep a computer running as the server.",
    readTime: "6 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "OvertChat review",
    targetKeywords: [
      "overtchat",
      "overtchat review",
      "overtchat ollama",
      "overtchat self-hosted",
      "overtchat app",
      "overtchat download",
      "self-hosted ai chat local models"
    ],
    current_models_mentioned: [
      "Parakeet",
      "Kokoro"
    ],
    current_hardware_mentioned: [
      "Linux PC",
      "Mac",
      "Windows PC",
      "NVIDIA GPU"
    ],
    leadAnswerBlock: "**OvertChat ships live voice with the server: speech recognition and speech output are bundled, so you can talk to your own model and cut in mid-answer, according to the [maker](https://overtchat.com/).** The same chats open in a browser and in desktop and phone apps that connect to your server.",
    quickAnswerTop: {
      en: {
        question: "What makes OvertChat worth trying?",
        answer: "Live voice comes built in: OvertChat bundles Parakeet speech recognition and Kokoro speech output, and the maker says you can cut in mid-answer. It works with your own model server or a hosted provider.",
        bullets: [
          "Works with Ollama, vLLM, llama.cpp, SGLang, LM Studio and any OpenAI-compatible server, plus hosted providers.",
          "Server on Linux, macOS or Windows 11 with Docker.",
          "Bundled speech recognition, speech output, web search and an offline code sandbox.",
          "Server release 0.41.0, dated 26 December 2026."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install OvertChat",
        anchor: "before-you-install"
      },
      {
        label: "What Is OvertChat?",
        anchor: "what-is-overtchat"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up OvertChat",
        anchor: "setup"
      },
      {
        label: "Requirements and Limits",
        anchor: "requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Key Features",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OvertChat is a self-hosted web chat with desktop and mobile apps that connects to your own model servers."
          },
          {
            type: "plain-terms",
            text: "You install it once on a computer that stays on, and everyone signs in to it from their own device."
          }
        ],
        items: [
          "Standout: live voice with Parakeet and Kokoro bundled, including interrupting a reply.",
          "Last update: server release 0.41.0, dated 26 December 2026.",
          "Models: your own local server or a hosted provider; OvertChat is not itself a model.",
          "Licence: MIT, according to the repository; bundled third-party software and models keep their own licences.",
          "Data: accounts, chats and files are kept in one SQLite database on your server, per the project."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested OvertChat. This review rests on the official site, documentation and repository, read on 1 January 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install OvertChat",
        content: "**Check that you have a computer to act as the server before you download an app.**",
        items: [
          "The [apps](https://overtchat.com/downloads/) need an existing server and do not run models on the device.",
          "You need a computer that stays on, Docker (Docker Desktop on Mac and Windows) and a terminal for setup.",
          "The [download page](https://overtchat.com/downloads/) says the Windows installer is unsigned, so Windows may warn or block it.",
          "A hosted model provider receives the requests you route to it, so “self-hosted” does not make every chat local.",
          "Alternatives: [Open WebUI](/local-llms/open-webui-review), [AnythingLLM](/power-local-llm/anythingllm-review) or [Hollama](/power-local-llm/hollama-review)."
        ]
      },
      overview: {
        id: "what-is-overtchat",
        title: "What Is OvertChat?",
        content: [
          "**You point OvertChat at models you already run and use the same conversations on every screen.** The first account is the administrator, and further accounts can be added for other people.",
          "The project also lists documents and charts beside the chat, projects, memory, MCP servers and a connector that drives coding agents on your own machines with that machine’s tools and credentials."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**The server comes from one install command on the setup page; the apps are separate downloads.**"
        ],
        columns: [
          "Item",
          "Details"
        ],
        rows: [
          {
            Item: "Server",
            Details: "[Setup page](https://overtchat.com/setup/): install script for Linux, macOS and Windows 11"
          },
          {
            Item: "Desktop apps",
            Details: "macOS 13 or later, Windows 11 x64, Linux x64 (deb, rpm, AppImage)"
          },
          {
            Item: "Downloads",
            Details: "[overtchat.com/downloads](https://overtchat.com/downloads/)"
          },
          {
            Item: "iPhone / iPad",
            Details: "[App Store](https://apps.apple.com/us/app/overtchat/id6812165221)"
          },
          {
            Item: "Android",
            Details: "[Google Play](https://play.google.com/store/apps/details?id=com.overtchat.mobile)"
          },
          {
            Item: "Source",
            Details: "[GitHub](https://github.com/yoloyash/overtchat)"
          }
        ],
        note: "Server 0.41.0, desktop app 0.20.0 and mobile app 1.33.0 are dated 26 December 2026 ([releases](https://github.com/yoloyash/overtchat/releases)). The install script runs code from the web in your shell; read it first if that matters to you."
      },
      setup: {
        id: "setup",
        title: "How to Set Up OvertChat",
        content: [
          "**The order follows the [setup page](https://overtchat.com/setup/).**"
        ],
        numberedItems: [
          "On the computer that will be the server, start Docker Desktop (Mac and Windows). On Linux the setup can install Docker.",
          "Linux or macOS: run `curl -fsSL https://overtchat.com/install | sh`. Windows 11, in PowerShell as your normal user: `irm https://overtchat.com/install.ps1 | iex`.",
          "Choose how you will connect: this computer, your home network, or remote access through OvertChat Cloud (beta), Tailscale or your own HTTPS address.",
          "Open the address printed at the end and create the first account, which becomes the administrator.",
          "Add your local model endpoint or a hosted provider.",
          "Install a desktop or phone app if you want one, enter the same server address and sign in."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requirements and Limits",
        content: [
          "**Hardware needs depend mostly on the models you connect.**"
        ],
        items: [
          "Server: Linux x64 or ARM64, Apple Silicon or Intel Mac, or a Windows 11 x64 PC.",
          "Voice runs on a CPU; on NVIDIA GPUs the maker says the speech layer fits in under 8 GB of VRAM.",
          "The [operator guide](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) puts Kokoro at roughly 3–4 GB of VRAM.",
          "Coding-agent connections on Windows also need Node.js 22 or newer."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**OvertChat does not include a chat model: it connects to a model server you run or to a hosted provider.**"
        ],
        items: [
          "Local servers named by the project: Ollama, vLLM, llama.cpp, SGLang, LM Studio and any OpenAI-compatible server.",
          "The address must be reachable from the app container. On the same computer the [operator guide](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) uses `host.docker.internal` rather than `localhost`.",
          "Voice uses the bundled Parakeet and Kokoro on a CPU or an NVIDIA GPU, with native acceleration on Apple Silicon."
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        content: [
          "**Live voice is the headline feature; the list follows the project’s own pages.**"
        ],
        items: [
          "**Live voice** with bundled Parakeet and Kokoro, including interrupting a reply.",
          "**Web search** through bundled SearXNG or Brave, with citations.",
          "**Python sandbox** that runs offline on attached files.",
          "**Files** such as PDF, Word, Excel and CSV, plus images and memory.",
          "**Accounts** for several people, with an optional relay for a public address."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "Ask a question by voice and interrupt the answer to change direction.",
          "Attach a spreadsheet and let the optional offline Python sandbox analyse it.",
          "Search the web through the bundled SearXNG and get citations with the answer.",
          "Ask a tool-capable model to reply with a chart, table or form.",
          "Start a reply, close the tab and return later: the server keeps generating."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Using `localhost` for a model on the host.** Inside the container it points to the container; use `host.docker.internal` or an IP address.",
          "**No microphone outside localhost.** The operator guide says microphone access requires HTTPS there.",
          "**Reverse proxy without WebSocket support.** The guide says upgrades must be allowed.",
          "**Moving back to an older version.** Database migrations are forward-only; back up before `overtchat update`.",
          "**AppImage on Ubuntu 24.04.** The download page says to use the .deb there."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**According to the [privacy policy](https://overtchat.com/privacy/), the publisher runs no hosted chat service; your chats live on the server you use.** Requests to a hosted model provider go to that provider under its own policy.",
          "The mobile app may send crash reports to Sentry, which can include the server address; optional push notifications pass through Expo and Apple or Google services. The optional OvertChat Cloud stores a small account record from your Google sign-in and relays encrypted traffic that the maker says it cannot read."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker’s statements. The privacy policy also says the app has no usage analytics or advertising SDKs."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[Open WebUI](/local-llms/open-webui-review)",
            Platforms: "Web, self-hosted",
            "Price / license": "Free / see review",
            "Key difference": "Widely used self-hosted chat; its licence has a branding condition"
          },
          {
            App: "[AnythingLLM](/power-local-llm/anythingllm-review)",
            Platforms: "Windows, macOS, Linux, Web",
            "Price / license": "Free / MIT",
            "Key difference": "Document chat with a built-in vector store"
          },
          {
            App: "[Hollama](/power-local-llm/hollama-review)",
            Platforms: "Windows, macOS, Linux, Web",
            "Price / license": "Free / MIT",
            "Key difference": "Small chat interface for Ollama and OpenAI-compatible servers"
          }
        ],
        note: "Check each project’s current licence and features before you choose."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is OvertChat free?",
            a: "The software is MIT-licensed. The maker describes OvertChat Cloud as a free beta with limits. Hardware and any hosted model provider cost extra."
          },
          {
            q: "Can I use it without the internet?",
            a: "Local models and bundled services run on your server. Web search, hosted providers, update checks and push notifications need a connection."
          },
          {
            q: "Which model servers work?",
            a: "The project names Ollama, vLLM, llama.cpp, SGLang, LM Studio and any OpenAI-compatible server."
          },
          {
            q: "Is there an iPhone app?",
            a: "Yes, on the App Store, and an Android app on Google Play or as an APK. Both connect to your own server."
          },
          {
            q: "Is OvertChat safe to use?",
            a: "It depends on your setup and providers. Chats are stored on your own server, but a hosted provider receives what you send it, and a public address needs strong passwords. The [operator guide](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) recommends two-factor authentication and says the Host Connector token lets the server run processes on that machine, so keep it private."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "OvertChat is an actively developed, MIT-licensed chat server with unusually complete client coverage. It suits households and small teams that already run models and are comfortable with Docker. Look elsewhere if you want one app that runs a model on the device itself, or a signed Windows installer."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[OvertChat website](https://overtchat.com/), [downloads](https://overtchat.com/downloads/) and [setup](https://overtchat.com/setup/), read 1 January 2027.",
          "[Privacy policy](https://overtchat.com/privacy/), updated 27 December 2026, read 1 January 2027.",
          "[Repository](https://github.com/yoloyash/overtchat), [operator guide](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) and [releases](https://github.com/yoloyash/overtchat/releases), read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Open WebUI Review](/local-llms/open-webui-review) — self-hosted chat UI.",
          "[AnythingLLM Review](/power-local-llm/anythingllm-review) — document chat.",
          "[Hollama Review](/power-local-llm/hollama-review) — small chat interface.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "OvertChat Review: Self-Hosted AI Chat With Live Voice",
      description: "OvertChat review: self-hosted AI chat with built-in live voice, web search and phone apps for your own models. Setup steps, downloads and limits.",
      url: "https://www.promptquorum.com/power-local-llm/overtchat-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        name: "Hans Kuepper",
        alternateName: "Hans Küpper",
        url: "https://www.promptquorum.com/author/hans-kuepper",
        jobTitle: "Founder & Developer",
        description: "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        image: "https://www.promptquorum.com/images/hans-kuepper.jpg",
        worksFor: {
          "@id": "https://www.promptquorum.com/#organization"
        },
        homeLocation: {
          "@type": "Place",
          name: "Baden-Württemberg, Germany"
        },
        sameAs: [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "People evaluating a self-hosted chat server for local models"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "OvertChat"
        },
        {
          "@type": "Thing",
          name: "Self-hosted AI chat"
        },
        {
          "@type": "Thing",
          name: "Ollama"
        },
        {
          "@type": "Thing",
          name: "Local AI"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/overtchat-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "OvertChat Review",
          item: "https://www.promptquorum.com/power-local-llm/overtchat-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "OvertChat Rezension: Eigener KI-Chat mit Live-Sprache",
    seoTitle: "OvertChat Rezension: Eigener KI-Chat mit Live-Sprache",
    intro: "OvertChat ist ein selbst gehosteter Chat unter MIT-Lizenz für lokale und gehostete KI-Modelle. Den Server betreiben Sie mit Docker auf einem eigenen Rechner und erreichen ihn per Browser, Desktop-App oder Handy, mit Sprache, Websuche und Konten für mehrere Personen. Das Server-Release ist 0.41.0 vom 26. Dezember 2026.",
    metaDescription: "OvertChat Rezension: selbst gehosteter KI-Chat mit integrierter Live-Sprache, Websuche und Handy-Apps für eigene Modelle. Einrichtung, Downloads, Grenzen.",
    twitterDescription: "OvertChat Rezension: mit dem eigenen lokalen Modell sprechen und den Chat auf Handy oder Desktop fortsetzen.",
    audience: "Für alle, die einen privaten Chat für den Haushalt auf mehreren Geräten wollen und einen Rechner als Server betreiben können.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "OvertChat Review",
    targetKeywords: [
      "overtchat",
      "overtchat review",
      "overtchat ollama",
      "overtchat selbst hosten",
      "overtchat app",
      "overtchat download",
      "selbst gehosteter ki chat lokale modelle"
    ],
    current_models_mentioned: [
      "Parakeet",
      "Kokoro"
    ],
    current_hardware_mentioned: [
      "Linux PC",
      "Mac",
      "Windows PC",
      "NVIDIA GPU"
    ],
    leadAnswerBlock: "**OvertChat bringt Live-Sprache direkt mit dem Server: Spracherkennung und Sprachausgabe sind enthalten, sodass Sie laut [Anbieter](https://overtchat.com/) mit Ihrem Modell sprechen und ihm ins Wort fallen können.** Dieselben Chats öffnen sich im Browser und in Desktop- und Handy-Apps, die sich mit Ihrem Server verbinden.",
    quickAnswerTop: {
      de: {
        question: "Warum lohnt sich ein Blick auf OvertChat?",
        answer: "Live-Sprache ist eingebaut: OvertChat liefert die Spracherkennung Parakeet und die Sprachausgabe Kokoro mit, und laut Anbieter können Sie die Antwort unterbrechen. Es arbeitet mit Ihrem eigenen Modellserver oder einem gehosteten Anbieter.",
        bullets: [
          "Funktioniert mit Ollama, vLLM, llama.cpp, SGLang, LM Studio und jedem OpenAI-kompatiblen Server sowie gehosteten Anbietern.",
          "Server unter Linux, macOS oder Windows 11 mit Docker.",
          "Mitgeliefert: Spracherkennung, Sprachausgabe, Websuche und eine Offline-Code-Sandbox.",
          "Server-Release 0.41.0 vom 26. Dezember 2026."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation von OvertChat",
        anchor: "before-you-install"
      },
      {
        label: "Was ist OvertChat?",
        anchor: "what-is-overtchat"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "OvertChat einrichten",
        anchor: "setup"
      },
      {
        label: "Voraussetzungen und Grenzen",
        anchor: "requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Wichtige Funktionen",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Konkurrenten und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufige Fragen",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterlesen",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OvertChat ist ein selbst gehosteter Web-Chat mit Desktop- und Handy-Apps, der sich mit Ihren Modellservern verbindet."
          },
          {
            type: "plain-terms",
            text: "Sie installieren ihn einmal auf einem Rechner, der läuft, und alle melden sich vom eigenen Gerät an."
          }
        ],
        items: [
          "Besonderheit: Live-Sprache mit Parakeet und Kokoro, inklusive Unterbrechen der Antwort.",
          "Letzte Aktualisierung: Server-Release 0.41.0 vom 26. Dezember 2026.",
          "Modelle: eigener lokaler Server oder gehosteter Anbieter; OvertChat ist selbst kein Modell.",
          "Lizenz: MIT laut Repository; mitgelieferte Drittsoftware und Modelle behalten ihre eigenen Lizenzen.",
          "Daten: Konten, Chats und Dateien liegen laut Projekt in einer SQLite-Datenbank auf Ihrem Server."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat OvertChat nicht selbst ausprobiert. Grundlage dieser Rezension sind offizielle Website, Dokumentation und Repository, gelesen am 1. Januar 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von OvertChat",
        content: "**Prüfen Sie vor dem App-Download, ob Sie einen Rechner als Server haben.**",
        items: [
          "Die [Apps](https://overtchat.com/downloads/) brauchen einen vorhandenen Server und führen keine Modelle auf dem Gerät aus.",
          "Nötig sind ein laufender Rechner, Docker (Docker Desktop auf Mac und Windows) und ein Terminal für die Einrichtung.",
          "Laut [Download-Seite](https://overtchat.com/downloads/) ist der Windows-Installer unsigniert, Windows kann warnen oder ihn blockieren.",
          "Ein gehosteter Modellanbieter erhält die an ihn geleiteten Anfragen; „selbst gehostet“ macht also nicht jeden Chat lokal.",
          "Alternativen: [Open WebUI](/de/local-llms/open-webui-review), [AnythingLLM](/de/power-local-llm/anythingllm-review) oder [Hollama](/de/power-local-llm/hollama-review)."
        ]
      },
      overview: {
        id: "what-is-overtchat",
        title: "Was ist OvertChat?",
        content: [
          "**Sie verbinden OvertChat mit Modellen, die Sie schon betreiben, und nutzen dieselben Unterhaltungen auf jedem Bildschirm.** Das erste Konto ist der Administrator, weitere Konten lassen sich anlegen.",
          "Außerdem nennt das Projekt Dokumente und Diagramme neben dem Chat, Projekte, Gedächtnis, MCP-Server und einen Connector, der Coding-Agenten auf Ihren Rechnern mit deren Werkzeugen und Zugangsdaten steuert."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Den Server installiert ein Befehl von der Einrichtungsseite; die Apps laden Sie separat.**"
        ],
        columns: [
          "Punkt",
          "Details"
        ],
        rows: [
          {
            Punkt: "Server",
            Details: "[Einrichtungsseite](https://overtchat.com/setup/): Installationsskript für Linux, macOS und Windows 11"
          },
          {
            Punkt: "Desktop-Apps",
            Details: "macOS ab 13, Windows 11 x64, Linux x64 (deb, rpm, AppImage)"
          },
          {
            Punkt: "Downloads",
            Details: "[overtchat.com/downloads](https://overtchat.com/downloads/)"
          },
          {
            Punkt: "iPhone / iPad",
            Details: "[App Store](https://apps.apple.com/de/app/overtchat/id6812165221)"
          },
          {
            Punkt: "Android",
            Details: "[Google Play](https://play.google.com/store/apps/details?id=com.overtchat.mobile)"
          },
          {
            Punkt: "Quellcode",
            Details: "[GitHub](https://github.com/yoloyash/overtchat)"
          }
        ],
        note: "Server 0.41.0, Desktop-App 0.20.0 und Handy-App 1.33.0 sind vom 26. Dezember 2026 ([Releases](https://github.com/yoloyash/overtchat/releases)). Das Installationsskript führt Code aus dem Netz in Ihrer Shell aus; lesen Sie es bei Bedarf vorher."
      },
      setup: {
        id: "setup",
        title: "OvertChat einrichten",
        content: [
          "**Die Reihenfolge folgt der [Einrichtungsseite](https://overtchat.com/setup/).**"
        ],
        numberedItems: [
          "Starten Sie auf dem künftigen Server Docker Desktop (Mac und Windows). Unter Linux kann die Einrichtung Docker installieren.",
          "Linux oder macOS: `curl -fsSL https://overtchat.com/install | sh`. Windows 11, in PowerShell als normaler Benutzer: `irm https://overtchat.com/install.ps1 | iex`.",
          "Wählen Sie den Zugang: nur dieser Rechner, Heimnetz oder Fernzugriff über OvertChat Cloud (Beta), Tailscale oder eine eigene HTTPS-Adresse.",
          "Öffnen Sie die am Ende angezeigte Adresse und legen Sie das erste Konto an, das Administrator wird.",
          "Fügen Sie Ihren lokalen Modell-Endpunkt oder einen gehosteten Anbieter hinzu.",
          "Installieren Sie bei Bedarf eine Desktop- oder Handy-App, geben Sie dieselbe Serveradresse ein und melden Sie sich an."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Voraussetzungen und Grenzen",
        content: [
          "**Der Hardwarebedarf hängt vor allem von den angebundenen Modellen ab.**"
        ],
        items: [
          "Server: Linux x64 oder ARM64, Mac mit Apple Silicon oder Intel, oder Windows-11-PC (x64).",
          "Sprache läuft auf der CPU; auf NVIDIA-GPUs passt die Sprachschicht laut Anbieter in unter 8 GB VRAM.",
          "Die [Betriebsanleitung](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) nennt für Kokoro etwa 3–4 GB VRAM.",
          "Coding-Agent-Verbindungen unter Windows brauchen zusätzlich Node.js 22 oder neuer."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**OvertChat enthält kein Chatmodell: Es verbindet sich mit Ihrem Modellserver oder einem gehosteten Anbieter.**"
        ],
        items: [
          "Vom Projekt genannte lokale Server: Ollama, vLLM, llama.cpp, SGLang, LM Studio und jeder OpenAI-kompatible Server.",
          "Die Adresse muss aus dem App-Container erreichbar sein. Auf demselben Rechner nutzt die [Betriebsanleitung](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) `host.docker.internal` statt `localhost`.",
          "Die Sprachfunktion nutzt die mitgelieferten Parakeet und Kokoro auf CPU oder NVIDIA-GPU, mit nativer Beschleunigung auf Apple Silicon."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtige Funktionen",
        content: [
          "**Live-Sprache ist die Hauptfunktion; die Liste folgt den Seiten des Projekts.**"
        ],
        items: [
          "**Live-Sprache** mit Parakeet und Kokoro, inklusive Unterbrechen der Antwort.",
          "**Websuche** über SearXNG oder Brave mit Quellenangaben.",
          "**Python-Sandbox**, die offline auf angehängten Dateien läuft.",
          "**Dateien** wie PDF, Word, Excel und CSV sowie Bilder und Gedächtnis.",
          "**Konten** für mehrere Personen, optional mit Relay für eine öffentliche Adresse."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "Eine Frage sprechen und die Antwort unterbrechen, um die Richtung zu ändern.",
          "Eine Tabelle anhängen und von der optionalen Offline-Python-Sandbox auswerten lassen.",
          "Über das mitgelieferte SearXNG im Web suchen und Antworten mit Quellen erhalten.",
          "Ein werkzeugfähiges Modell um ein Diagramm, eine Tabelle oder ein Formular bitten.",
          "Eine Antwort starten, den Tab schließen und später zurückkehren: Der Server erzeugt weiter."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**`localhost` für ein Modell auf dem Host.** Im Container zeigt das auf den Container; nutzen Sie `host.docker.internal` oder eine IP-Adresse.",
          "**Kein Mikrofon außerhalb von localhost.** Laut Betriebsanleitung braucht der Mikrofonzugriff dort HTTPS.",
          "**Reverse Proxy ohne WebSocket.** Laut Anleitung müssen Upgrades erlaubt sein.",
          "**Zurück auf eine ältere Version.** Datenbankmigrationen gehen nur vorwärts; vor `overtchat update` sichern.",
          "**AppImage unter Ubuntu 24.04.** Die Download-Seite rät dort zum .deb."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut [Datenschutzerklärung](https://overtchat.com/privacy/) betreibt der Herausgeber keinen Chat-Dienst; Ihre Chats liegen auf dem von Ihnen genutzten Server.** Anfragen an einen gehosteten Modellanbieter gehen an diesen, nach dessen Regeln.",
          "Die Handy-App kann Absturzberichte an Sentry senden, die die Serveradresse enthalten können; optionale Push-Nachrichten laufen über Expo und Apple oder Google. Die optionale OvertChat Cloud speichert einen kleinen Kontoeintrag aus der Google-Anmeldung und leitet verschlüsselten Verkehr weiter, den der Anbieter nach eigener Aussage nicht lesen kann."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Anbieters. Laut Datenschutzerklärung enthält die App außerdem keine Nutzungsanalyse und keine Werbe-SDKs."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Konkurrenten und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Open WebUI](/de/local-llms/open-webui-review)",
            Plattformen: "Web, self-hosted",
            "Preis / Lizenz": "Kostenlos / siehe Review",
            "Wichtigster Unterschied": "Weit verbreiteter selbst gehosteter Chat; Lizenz mit Branding-Bedingung"
          },
          {
            App: "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            Plattformen: "Windows, macOS, Linux, Web",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Dokumenten-Chat mit integriertem Vektorspeicher"
          },
          {
            App: "[Hollama](/de/power-local-llm/hollama-review)",
            Plattformen: "Windows, macOS, Linux, Web",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Kleine Chat-Oberfläche für Ollama und OpenAI-kompatible Server"
          }
        ],
        note: "Prüfen Sie vor der Wahl Lizenz und Funktionen jedes Projekts."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist OvertChat kostenlos?",
            a: "Die Software steht unter MIT-Lizenz. Die OvertChat Cloud beschreibt der Anbieter als kostenlose Beta mit Grenzen. Hardware und gehostete Anbieter kosten extra."
          },
          {
            q: "Geht es ohne Internet?",
            a: "Lokale Modelle und mitgelieferte Dienste laufen auf Ihrem Server. Websuche, gehostete Anbieter, Update-Prüfungen und Push brauchen eine Verbindung."
          },
          {
            q: "Welche Modellserver funktionieren?",
            a: "Das Projekt nennt Ollama, vLLM, llama.cpp, SGLang, LM Studio und jeden OpenAI-kompatiblen Server."
          },
          {
            q: "Gibt es eine iPhone-App?",
            a: "Ja, im App Store, dazu eine Android-App bei Google Play oder als APK. Beide verbinden sich mit Ihrem eigenen Server."
          },
          {
            q: "Ist OvertChat sicher?",
            a: "Das hängt von Einrichtung und Anbietern ab. Chats liegen auf Ihrem Server, ein gehosteter Anbieter erhält aber, was Sie ihm senden, und eine öffentliche Adresse braucht starke Passwörter. Die [Betriebsanleitung](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) empfiehlt Zwei-Faktor-Anmeldung und weist darauf hin, dass das Token des Host Connectors dem Server das Ausführen von Prozessen erlaubt; halten Sie es geheim."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "OvertChat ist ein aktiv entwickelter Chat-Server unter MIT-Lizenz mit ungewöhnlich vollständiger Client-Abdeckung. Er passt zu Haushalten und kleinen Teams, die bereits Modelle betreiben und mit Docker umgehen können. Suchen Sie etwas anderes, wenn eine App das Modell auf dem Gerät selbst ausführen oder der Windows-Installer signiert sein soll."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Website von OvertChat](https://overtchat.com/), [Downloads](https://overtchat.com/downloads/) und [Einrichtung](https://overtchat.com/setup/), gelesen am 1. Januar 2027.",
          "[Datenschutzerklärung](https://overtchat.com/privacy/), Stand 27. Dezember 2026, gelesen am 1. Januar 2027.",
          "[Repository](https://github.com/yoloyash/overtchat), [Betriebsanleitung](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) und [Releases](https://github.com/yoloyash/overtchat/releases), gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Open WebUI Review](/de/local-llms/open-webui-review) — selbst gehostete Chat-Oberfläche.",
          "[AnythingLLM Review](/de/power-local-llm/anythingllm-review) — Dokumenten-Chat.",
          "[Hollama Review](/de/power-local-llm/hollama-review) — kleine Chat-Oberfläche.",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — alle lokalen KI-Werkzeuge im Überblick."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "OvertChat Review : chat IA auto-hébergé avec voix live",
    seoTitle: "OvertChat Review : chat IA auto-hébergé avec voix live",
    intro: "OvertChat est un chat auto-hébergé sous licence MIT pour modèles d’IA locaux et hébergés. Vous exécutez le serveur avec Docker sur votre propre machine et y accédez par navigateur, appli de bureau ou téléphone, avec voix, recherche web et comptes pour plusieurs personnes. La version serveur est la 0.41.0 du 26 décembre 2026.",
    metaDescription: "Avis OvertChat : chat IA auto-hébergé avec voix en direct intégrée, recherche web et applis mobiles pour vos modèles. Installation, limites.",
    twitterDescription: "Avis OvertChat : parlez à votre propre modèle local, puis reprenez la conversation sur mobile ou ordinateur.",
    audience: "Pour ceux qui veulent un chat privé pour le foyer sur plusieurs appareils et peuvent laisser un ordinateur allumé comme serveur.",
    readTime: "6 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "OvertChat avis",
    targetKeywords: [
      "overtchat",
      "overtchat avis",
      "overtchat ollama",
      "overtchat auto-hébergé",
      "overtchat application",
      "overtchat télécharger",
      "chat ia auto-hébergé modèles locaux"
    ],
    current_models_mentioned: [
      "Parakeet",
      "Kokoro"
    ],
    current_hardware_mentioned: [
      "Linux PC",
      "Mac",
      "Windows PC",
      "NVIDIA GPU"
    ],
    leadAnswerBlock: "**OvertChat fournit la voix en direct avec le serveur : reconnaissance et synthèse vocales sont incluses, et selon [l’éditeur](https://overtchat.com/) vous pouvez couper la réponse en parlant.** Les mêmes conversations s’ouvrent dans un navigateur et dans les applis de bureau et mobiles reliées à votre serveur.",
    quickAnswerTop: {
      fr: {
        question: "Pourquoi essayer OvertChat ?",
        answer: "La voix en direct est intégrée : OvertChat embarque la reconnaissance Parakeet et la synthèse Kokoro, et selon l’éditeur vous pouvez interrompre la réponse. Il fonctionne avec votre serveur de modèles ou un fournisseur hébergé.",
        bullets: [
          "Compatible avec Ollama, vLLM, llama.cpp, SGLang, LM Studio, tout serveur compatible OpenAI et des fournisseurs hébergés.",
          "Serveur sous Linux, macOS ou Windows 11 avec Docker.",
          "Inclus : reconnaissance vocale, synthèse vocale, recherche web et bac à sable de code hors ligne.",
          "Version serveur 0.41.0 du 26 décembre 2026."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer OvertChat",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que OvertChat ?",
        anchor: "what-is-overtchat"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer OvertChat",
        anchor: "setup"
      },
      {
        label: "Configuration requise et limites",
        anchor: "requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Fonctions principales",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "À lire aussi",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OvertChat est un chat web auto-hébergé, avec applis de bureau et mobiles, relié à vos propres serveurs de modèles."
          },
          {
            type: "plain-terms",
            text: "On l’installe une fois sur un ordinateur allumé, et chacun se connecte depuis son appareil."
          }
        ],
        items: [
          "Point fort : voix en direct avec Parakeet et Kokoro, interruption de la réponse comprise.",
          "Dernière mise à jour : version serveur 0.41.0 du 26 décembre 2026.",
          "Modèles : votre serveur local ou un fournisseur hébergé ; OvertChat n’est pas un modèle.",
          "Licence : MIT d’après le dépôt ; les logiciels et modèles tiers inclus gardent leurs licences.",
          "Données : selon le projet, comptes, conversations et fichiers sont dans une base SQLite sur votre serveur."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas pris en main OvertChat. Cet article repose sur le site officiel, la documentation et le dépôt, consultés le 1er janvier 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer OvertChat",
        content: "**Vérifiez que vous disposez d’un ordinateur serveur avant de télécharger une appli.**",
        items: [
          "Les [applis](https://overtchat.com/downloads/) exigent un serveur existant et n’exécutent pas de modèles sur l’appareil.",
          "Il faut un ordinateur allumé, Docker (Docker Desktop sur Mac et Windows) et un terminal pour l’installation.",
          "La [page de téléchargement](https://overtchat.com/downloads/) indique que l’installeur Windows n’est pas signé : Windows peut avertir ou bloquer.",
          "Un fournisseur de modèles hébergé reçoit les requêtes qu’on lui envoie ; « auto-hébergé » ne rend pas chaque discussion locale.",
          "Alternatives : [Open WebUI](/fr/local-llms/open-webui-review), [AnythingLLM](/fr/power-local-llm/anythingllm-review) ou [Hollama](/fr/power-local-llm/hollama-review)."
        ]
      },
      overview: {
        id: "what-is-overtchat",
        title: "Qu’est-ce que OvertChat ?",
        content: [
          "**Vous reliez OvertChat aux modèles que vous faites déjà tourner et retrouvez les mêmes conversations partout.** Le premier compte est l’administrateur et d’autres comptes peuvent être ajoutés.",
          "Le projet cite aussi documents et graphiques à côté du chat, projets, mémoire, serveurs MCP et un connecteur qui pilote des agents de code sur vos machines avec leurs outils et identifiants."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Le serveur s’installe avec une commande de la page d’installation ; les applis se téléchargent à part.**"
        ],
        columns: [
          "Élément",
          "Détails"
        ],
        rows: [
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
        note: "Le serveur 0.41.0, l’appli de bureau 0.20.0 et l’appli mobile 1.33.0 sont du 26 décembre 2026 ([versions](https://github.com/yoloyash/overtchat/releases)). Le script d’installation exécute du code venu du web dans votre terminal ; lisez-le d’abord si cela vous importe."
      },
      setup: {
        id: "setup",
        title: "Installer OvertChat",
        content: [
          "**L’ordre suit la [page d’installation](https://overtchat.com/setup/).**"
        ],
        numberedItems: [
          "Sur la machine serveur, lancez Docker Desktop (Mac et Windows). Sous Linux, l’installation peut installer Docker.",
          "Linux ou macOS : `curl -fsSL https://overtchat.com/install | sh`. Windows 11, dans PowerShell avec votre compte habituel : `irm https://overtchat.com/install.ps1 | iex`.",
          "Choisissez l’accès : cette machine, le réseau domestique, ou à distance via OvertChat Cloud (bêta), Tailscale ou votre propre adresse HTTPS.",
          "Ouvrez l’adresse affichée à la fin et créez le premier compte, qui devient administrateur.",
          "Ajoutez votre point d’accès de modèle local ou un fournisseur hébergé.",
          "Installez au besoin une appli de bureau ou mobile, saisissez la même adresse de serveur et connectez-vous."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Configuration requise et limites",
        content: [
          "**Le matériel nécessaire dépend surtout des modèles reliés.**"
        ],
        items: [
          "Serveur : Linux x64 ou ARM64, Mac Apple Silicon ou Intel, ou PC Windows 11 x64.",
          "La voix tourne sur le processeur ; sur GPU NVIDIA, l’éditeur dit que la couche vocale tient sous 8 Go de VRAM.",
          "Le [guide d’exploitation](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) situe Kokoro autour de 3 à 4 Go de VRAM.",
          "Les connexions aux agents de code sous Windows exigent aussi Node.js 22 ou plus."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: [
          "**OvertChat n’inclut pas de modèle de chat : il se connecte à votre serveur de modèles ou à un fournisseur hébergé.**"
        ],
        items: [
          "Serveurs locaux cités par le projet : Ollama, vLLM, llama.cpp, SGLang, LM Studio et tout serveur compatible OpenAI.",
          "L’adresse doit être joignable depuis le conteneur. Sur la même machine, le [guide d’exploitation](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) utilise `host.docker.internal` plutôt que `localhost`.",
          "La voix utilise Parakeet et Kokoro inclus, sur CPU ou GPU NVIDIA, avec accélération native sur Apple Silicon."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        content: [
          "**La voix en direct est la fonction phare ; la liste suit les pages du projet.**"
        ],
        items: [
          "**Voix en direct** avec Parakeet et Kokoro, avec interruption de la réponse.",
          "**Recherche web** via SearXNG ou Brave, avec citations.",
          "**Bac à sable Python** qui travaille hors ligne sur les fichiers joints.",
          "**Fichiers** PDF, Word, Excel et CSV, plus images et mémoire.",
          "**Comptes** pour plusieurs personnes, avec relais optionnel pour une adresse publique."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "Poser une question à voix haute et interrompre la réponse pour changer de direction.",
          "Joindre un tableur et le faire analyser par le bac à sable Python hors ligne, facultatif.",
          "Chercher sur le web via SearXNG inclus et obtenir les sources avec la réponse.",
          "Demander à un modèle capable d’outils un graphique, un tableau ou un formulaire.",
          "Lancer une réponse, fermer l’onglet et revenir plus tard : le serveur continue."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**`localhost` pour un modèle sur l’hôte.** Dans le conteneur, cela désigne le conteneur ; utilisez `host.docker.internal` ou une adresse IP.",
          "**Pas de micro hors localhost.** Selon le guide, le micro exige alors HTTPS.",
          "**Proxy inverse sans WebSocket.** Le guide demande d’autoriser la mise à niveau.",
          "**Revenir à une version antérieure.** Les migrations de base vont seulement vers l’avant ; sauvegardez avant `overtchat update`.",
          "**AppImage sous Ubuntu 24.04.** La page de téléchargement conseille le .deb."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon la [politique de confidentialité](https://overtchat.com/privacy/), l’éditeur n’exploite aucun service de chat hébergé ; vos discussions restent sur le serveur que vous utilisez.** Les requêtes vers un fournisseur hébergé vont chez lui, selon ses règles.",
          "L’appli mobile peut envoyer des rapports de plantage à Sentry, pouvant inclure l’adresse du serveur ; les notifications optionnelles passent par Expo et Apple ou Google. Le service facultatif OvertChat Cloud garde une petite fiche de compte issue de Google et relaie un trafic chiffré que l’éditeur dit ne pas pouvoir lire."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont les déclarations de l’éditeur. La politique de confidentialité indique aussi que l’appli n’a ni mesure d’usage ni SDK publicitaire."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[Open WebUI](/fr/local-llms/open-webui-review)",
            Plateformes: "Web, self-hosted",
            "Prix / licence": "Gratuit / voir la revue",
            "Différence principale": "Chat auto-hébergé très répandu ; sa licence impose une clause de marque"
          },
          {
            Application: "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            Plateformes: "Windows, macOS, Linux, Web",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Chat documentaire avec base vectorielle intégrée"
          },
          {
            Application: "[Hollama](/fr/power-local-llm/hollama-review)",
            Plateformes: "Windows, macOS, Linux, Web",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Petite interface pour Ollama et serveurs compatibles OpenAI"
          }
        ],
        note: "Vérifiez la licence et les fonctions actuelles de chaque projet avant de choisir."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "OvertChat est-il gratuit ?",
            a: "Le logiciel est sous licence MIT. L’éditeur présente OvertChat Cloud comme une bêta gratuite et limitée. Le matériel et un fournisseur hébergé sont à part."
          },
          {
            q: "Fonctionne-t-il sans Internet ?",
            a: "Les modèles locaux et services inclus tournent sur votre serveur. Recherche web, fournisseurs hébergés, mises à jour et notifications exigent une connexion."
          },
          {
            q: "Quels serveurs de modèles sont pris en charge ?",
            a: "Le projet cite Ollama, vLLM, llama.cpp, SGLang, LM Studio et tout serveur compatible OpenAI."
          },
          {
            q: "Existe-t-il une appli iPhone ?",
            a: "Oui, sur l’App Store, et une appli Android sur Google Play ou en APK. Les deux se relient à votre serveur."
          },
          {
            q: "OvertChat est-il sûr ?",
            a: "Cela dépend de votre installation et des fournisseurs. Les conversations sont stockées sur votre serveur, mais un fournisseur hébergé reçoit ce que vous lui envoyez, et une adresse publique exige des mots de passe robustes. Le [guide d’exploitation](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) recommande la double authentification et indique que le jeton du Host Connector permet au serveur de lancer des processus sur la machine : gardez-le secret."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "OvertChat est un serveur de chat sous licence MIT, activement développé, avec une couverture de clients rare. Il convient aux foyers et petites équipes qui font déjà tourner des modèles et maîtrisent Docker. Cherchez ailleurs si vous voulez une appli qui exécute le modèle sur l’appareil ou un installeur Windows signé."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site d’OvertChat](https://overtchat.com/), [téléchargements](https://overtchat.com/downloads/) et [installation](https://overtchat.com/setup/), consultés le 1er janvier 2027.",
          "[Politique de confidentialité](https://overtchat.com/privacy/), mise à jour le 27 décembre 2026, consultée le 1er janvier 2027.",
          "[Dépôt](https://github.com/yoloyash/overtchat), [guide d’exploitation](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) et [versions](https://github.com/yoloyash/overtchat/releases), consultés le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis Open WebUI](/fr/local-llms/open-webui-review) — interface de chat auto-hébergée.",
          "[Avis AnythingLLM](/fr/power-local-llm/anythingllm-review) — chat documentaire.",
          "[Avis Hollama](/fr/power-local-llm/hollama-review) — petite interface de chat.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — tous les outils d’IA locale."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "OvertChat Reseña: chat de IA propio con voz en directo",
    seoTitle: "OvertChat Reseña: chat de IA propio con voz en directo",
    intro: "OvertChat es un chat autoalojado con licencia MIT para modelos de IA locales y en la nube. Ejecutas el servidor con Docker en un equipo tuyo y accedes desde el navegador, la app de escritorio o el teléfono, con voz, búsqueda web y cuentas para varias personas. La versión del servidor es la 0.41.0, del 26 de diciembre de 2026.",
    metaDescription: "Reseña de OvertChat: chat de IA autoalojado con voz en directo integrada, búsqueda web y apps móviles para tus modelos. Instalación, descargas y límites.",
    twitterDescription: "Reseña de OvertChat: habla con tu propio modelo local y sigue la conversación en el móvil o el escritorio.",
    audience: "Para quienes quieren un chat privado en casa en varios dispositivos y pueden dejar un ordenador encendido como servidor.",
    readTime: "6 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "OvertChat review",
    targetKeywords: [
      "overtchat",
      "overtchat review",
      "overtchat ollama",
      "overtchat autoalojado",
      "overtchat app",
      "overtchat descargar",
      "chat ia autoalojado modelos locales"
    ],
    current_models_mentioned: [
      "Parakeet",
      "Kokoro"
    ],
    current_hardware_mentioned: [
      "Linux PC",
      "Mac",
      "Windows PC",
      "NVIDIA GPU"
    ],
    leadAnswerBlock: "**OvertChat incluye voz en directo con el propio servidor: reconocimiento y síntesis de voz vienen integrados y, según el [fabricante](https://overtchat.com/), puedes interrumpir la respuesta hablando.** Las mismas conversaciones se abren en el navegador y en las apps de escritorio y móvil conectadas a tu servidor.",
    quickAnswerTop: {
      es: {
        question: "¿Por qué merece la pena probar OvertChat?",
        answer: "La voz en directo viene integrada: OvertChat incluye el reconocimiento Parakeet y la voz Kokoro, y según el fabricante puedes interrumpir la respuesta. Funciona con tu propio servidor de modelos o con un proveedor en la nube.",
        bullets: [
          "Funciona con Ollama, vLLM, llama.cpp, SGLang, LM Studio, cualquier servidor compatible con OpenAI y proveedores en la nube.",
          "Servidor en Linux, macOS o Windows 11 con Docker.",
          "Incluye reconocimiento de voz, síntesis de voz, búsqueda web y un entorno de código sin conexión.",
          "Versión del servidor 0.41.0, del 26 de diciembre de 2026."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar OvertChat",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es OvertChat?",
        anchor: "what-is-overtchat"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar OvertChat",
        anchor: "setup"
      },
      {
        label: "Requisitos y límites",
        anchor: "requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Funciones principales",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OvertChat es un chat web autoalojado con apps de escritorio y móvil que se conecta a tus servidores de modelos."
          },
          {
            type: "plain-terms",
            text: "Se instala una vez en un equipo encendido y cada persona entra desde su dispositivo."
          }
        ],
        items: [
          "Destaca: voz en directo con Parakeet y Kokoro, con posibilidad de interrumpir la respuesta.",
          "Última actualización: servidor 0.41.0, del 26 de diciembre de 2026.",
          "Modelos: tu servidor local o un proveedor en la nube; OvertChat no es un modelo.",
          "Licencia: MIT según el repositorio; el software y los modelos de terceros incluidos mantienen sus licencias.",
          "Datos: según el proyecto, cuentas, chats y archivos están en una base SQLite en tu servidor."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado OvertChat de forma práctica. Esta reseña se basa en la web oficial, la documentación y el repositorio, consultados el 1 de enero de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar OvertChat",
        content: "**Comprueba que tienes un equipo que haga de servidor antes de bajar una app.**",
        items: [
          "Las [apps](https://overtchat.com/downloads/) necesitan un servidor existente y no ejecutan modelos en el dispositivo.",
          "Hace falta un equipo encendido, Docker (Docker Desktop en Mac y Windows) y una terminal para instalar.",
          "La [página de descargas](https://overtchat.com/downloads/) dice que el instalador de Windows no está firmado: Windows puede avisar o bloquearlo.",
          "Un proveedor de modelos alojado recibe las peticiones que le envíes; «autoalojado» no hace local cada chat.",
          "Alternativas: [Open WebUI](/es/local-llms/open-webui-review), [AnythingLLM](/es/power-local-llm/anythingllm-review) o [Hollama](/es/power-local-llm/hollama-review)."
        ]
      },
      overview: {
        id: "what-is-overtchat",
        title: "¿Qué es OvertChat?",
        content: [
          "**Apuntas OvertChat a los modelos que ya ejecutas y tienes las mismas conversaciones en todas las pantallas.** La primera cuenta es la del administrador y se pueden añadir más.",
          "El proyecto menciona también documentos y gráficos junto al chat, proyectos, memoria, servidores MCP y un conector que maneja agentes de programación en tus equipos con sus herramientas y credenciales."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**El servidor se instala con una orden de la página de instalación; las apps se descargan aparte.**"
        ],
        columns: [
          "Elemento",
          "Detalles"
        ],
        rows: [
          {
            Elemento: "Servidor",
            Detalles: "[Página de instalación](https://overtchat.com/setup/): script para Linux, macOS y Windows 11"
          },
          {
            Elemento: "Apps de escritorio",
            Detalles: "macOS 13 o posterior, Windows 11 x64, Linux x64 (deb, rpm, AppImage)"
          },
          {
            Elemento: "Descargas",
            Detalles: "[overtchat.com/downloads](https://overtchat.com/downloads/)"
          },
          {
            Elemento: "iPhone / iPad",
            Detalles: "[App Store](https://apps.apple.com/es/app/overtchat/id6812165221)"
          },
          {
            Elemento: "Android",
            Detalles: "[Google Play](https://play.google.com/store/apps/details?id=com.overtchat.mobile)"
          },
          {
            Elemento: "Código fuente",
            Detalles: "[GitHub](https://github.com/yoloyash/overtchat)"
          }
        ],
        note: "El servidor 0.41.0, la app de escritorio 0.20.0 y la app móvil 1.33.0 son del 26 de diciembre de 2026 ([versiones](https://github.com/yoloyash/overtchat/releases)). El script de instalación ejecuta código de la web en tu terminal; léelo antes si eso te importa."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar OvertChat",
        content: [
          "**El orden sigue la [página de instalación](https://overtchat.com/setup/).**"
        ],
        numberedItems: [
          "En el equipo que hará de servidor, inicia Docker Desktop (Mac y Windows). En Linux la instalación puede instalar Docker.",
          "Linux o macOS: `curl -fsSL https://overtchat.com/install | sh`. Windows 11, en PowerShell con tu usuario normal: `irm https://overtchat.com/install.ps1 | iex`.",
          "Elige el acceso: este equipo, tu red doméstica o acceso remoto con OvertChat Cloud (beta), Tailscale o tu propia dirección HTTPS.",
          "Abre la dirección que aparece al final y crea la primera cuenta, que será la de administrador.",
          "Añade tu endpoint de modelo local o un proveedor en la nube.",
          "Si quieres, instala una app de escritorio o móvil, introduce la misma dirección del servidor e inicia sesión."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos y límites",
        content: [
          "**El hardware necesario depende sobre todo de los modelos conectados.**"
        ],
        items: [
          "Servidor: Linux x64 o ARM64, Mac Apple Silicon o Intel, o PC con Windows 11 x64.",
          "La voz funciona en CPU; en GPU NVIDIA, el fabricante dice que la capa de voz cabe en menos de 8 GB de VRAM.",
          "La [guía de operación](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) calcula para Kokoro unos 3-4 GB de VRAM.",
          "Las conexiones con agentes de código en Windows requieren además Node.js 22 o posterior."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: [
          "**OvertChat no incluye un modelo de chat: se conecta a tu servidor de modelos o a un proveedor en la nube.**"
        ],
        items: [
          "Servidores locales que nombra el proyecto: Ollama, vLLM, llama.cpp, SGLang, LM Studio y cualquier servidor compatible con OpenAI.",
          "La dirección debe ser accesible desde el contenedor. En el mismo equipo, la [guía de operación](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) usa `host.docker.internal` en vez de `localhost`.",
          "La voz usa Parakeet y Kokoro incluidos, en CPU o GPU NVIDIA, con aceleración nativa en Apple Silicon."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        content: [
          "**La voz en directo es la función estrella; la lista sigue las páginas del proyecto.**"
        ],
        items: [
          "**Voz en directo** con Parakeet y Kokoro, con interrupción de la respuesta.",
          "**Búsqueda web** con SearXNG o Brave y citas.",
          "**Sandbox de Python** que trabaja sin conexión sobre los archivos adjuntos.",
          "**Archivos** PDF, Word, Excel y CSV, además de imágenes y memoria.",
          "**Cuentas** para varias personas, con un relay opcional para una dirección pública."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "Preguntar de viva voz e interrumpir la respuesta para cambiar de rumbo.",
          "Adjuntar una hoja de cálculo y que la analice el entorno Python sin conexión, opcional.",
          "Buscar en la web con SearXNG incluido y recibir las fuentes con la respuesta.",
          "Pedir a un modelo con herramientas un gráfico, una tabla o un formulario.",
          "Empezar una respuesta, cerrar la pestaña y volver después: el servidor sigue generando."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Usar `localhost` para un modelo del host.** Dentro del contenedor apunta al contenedor; usa `host.docker.internal` o una IP.",
          "**Sin micrófono fuera de localhost.** Según la guía, allí el micrófono exige HTTPS.",
          "**Proxy inverso sin WebSocket.** La guía pide permitir la actualización de conexión.",
          "**Volver a una versión anterior.** Las migraciones de la base solo avanzan; haz copia antes de `overtchat update`.",
          "**AppImage en Ubuntu 24.04.** La página de descargas recomienda el .deb."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según la [política de privacidad](https://overtchat.com/privacy/), el editor no ofrece un servicio de chat alojado; tus chats viven en el servidor que uses.** Las peticiones a un proveedor alojado van a ese proveedor, bajo sus condiciones.",
          "La app móvil puede enviar informes de fallos a Sentry, que pueden incluir la dirección del servidor; las notificaciones opcionales pasan por Expo y Apple o Google. El servicio opcional OvertChat Cloud guarda un registro mínimo de tu cuenta de Google y retransmite tráfico cifrado que el fabricante dice no poder leer."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del fabricante. La política de privacidad añade que la app no tiene analítica de uso ni SDK publicitarios."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            "Aplicación": "[Open WebUI](/es/local-llms/open-webui-review)",
            Plataformas: "Web, self-hosted",
            "Precio / licencia": "Gratis / ver reseña",
            "Diferencia principal": "Chat autoalojado muy usado; su licencia incluye una condición de marca"
          },
          {
            "Aplicación": "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            Plataformas: "Windows, macOS, Linux, Web",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Chat con documentos con base vectorial integrada"
          },
          {
            "Aplicación": "[Hollama](/es/power-local-llm/hollama-review)",
            Plataformas: "Windows, macOS, Linux, Web",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Interfaz pequeña para Ollama y servidores compatibles con OpenAI"
          }
        ],
        note: "Comprueba la licencia y las funciones actuales de cada proyecto antes de elegir."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿OvertChat es gratis?",
            a: "El software tiene licencia MIT. El fabricante describe OvertChat Cloud como beta gratuita con límites. El hardware y un proveedor alojado van aparte."
          },
          {
            q: "¿Funciona sin Internet?",
            a: "Los modelos locales y los servicios incluidos corren en tu servidor. La búsqueda web, proveedores alojados, actualizaciones y notificaciones necesitan conexión."
          },
          {
            q: "¿Qué servidores de modelos admite?",
            a: "El proyecto cita Ollama, vLLM, llama.cpp, SGLang, LM Studio y cualquier servidor compatible con OpenAI."
          },
          {
            q: "¿Hay app para iPhone?",
            a: "Sí, en la App Store, y app Android en Google Play o como APK. Ambas se conectan a tu servidor."
          },
          {
            q: "¿Es seguro usar OvertChat?",
            a: "Depende de tu instalación y de los proveedores. Los chats se guardan en tu servidor, pero un proveedor en la nube recibe lo que le envías, y una dirección pública exige contraseñas seguras. La [guía de operación](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) recomienda la autenticación en dos pasos y advierte que el token del Host Connector permite al servidor ejecutar procesos en ese equipo: mantenlo en secreto."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "OvertChat es un servidor de chat con licencia MIT, desarrollado activamente y con una cobertura de clientes poco común. Encaja en hogares y equipos pequeños que ya ejecutan modelos y se manejan con Docker. Busca otra cosa si quieres una app que ejecute el modelo en el propio dispositivo o un instalador de Windows firmado."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Web de OvertChat](https://overtchat.com/), [descargas](https://overtchat.com/downloads/) e [instalación](https://overtchat.com/setup/), consultados el 1 de enero de 2027.",
          "[Política de privacidad](https://overtchat.com/privacy/), actualizada el 27 de diciembre de 2026, consultada el 1 de enero de 2027.",
          "[Repositorio](https://github.com/yoloyash/overtchat), [guía de operación](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) y [versiones](https://github.com/yoloyash/overtchat/releases), consultados el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Open WebUI](/es/local-llms/open-webui-review) — interfaz de chat autoalojada.",
          "[Reseña de AnythingLLM](/es/power-local-llm/anythingllm-review) — chat con documentos.",
          "[Reseña de Hollama](/es/power-local-llm/hollama-review) — interfaz de chat pequeña.",
          "[Directorio de software de LLM locales](/es/directory) — todas las herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "OvertChat Análise: chat de IA próprio com voz ao vivo",
    seoTitle: "OvertChat Análise: chat de IA próprio com voz ao vivo",
    intro: "O OvertChat é um chat auto-hospedado com licença MIT para modelos de IA locais e em nuvem. Você roda o servidor com Docker em um computador seu e acessa pelo navegador, pelo app de desktop ou pelo celular, com voz, busca na web e contas para várias pessoas. A versão do servidor é a 0.41.0, de 26 de dezembro de 2026.",
    metaDescription: "Análise do OvertChat: chat de IA auto-hospedado com voz ao vivo integrada, busca na web e apps de celular para seus modelos. Instalação e limites.",
    twitterDescription: "Análise do OvertChat: converse com seu próprio modelo local e continue no celular ou no computador.",
    audience: "Para quem quer um chat privado em casa em vários dispositivos e pode deixar um computador ligado como servidor.",
    readTime: "6 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "OvertChat review",
    targetKeywords: [
      "overtchat",
      "overtchat review",
      "overtchat ollama",
      "overtchat auto-hospedado",
      "overtchat app",
      "overtchat baixar",
      "chat de ia auto-hospedado modelos locais"
    ],
    current_models_mentioned: [
      "Parakeet",
      "Kokoro"
    ],
    current_hardware_mentioned: [
      "Linux PC",
      "Mac",
      "Windows PC",
      "NVIDIA GPU"
    ],
    leadAnswerBlock: "**O OvertChat traz voz ao vivo junto com o servidor: reconhecimento e síntese de fala vêm incluídos e, segundo o [desenvolvedor](https://overtchat.com/), você pode interromper a resposta falando.** As mesmas conversas abrem no navegador e nos apps de desktop e celular ligados ao seu servidor.",
    quickAnswerTop: {
      pt: {
        question: "Por que vale a pena experimentar o OvertChat?",
        answer: "A voz ao vivo já vem embutida: o OvertChat inclui o reconhecimento Parakeet e a fala Kokoro, e segundo o desenvolvedor você pode interromper a resposta. Funciona com seu próprio servidor de modelos ou com um provedor em nuvem.",
        bullets: [
          "Funciona com Ollama, vLLM, llama.cpp, SGLang, LM Studio, qualquer servidor compatível com OpenAI e provedores em nuvem.",
          "Servidor em Linux, macOS ou Windows 11 com Docker.",
          "Inclui reconhecimento de fala, síntese de fala, busca na web e um ambiente de código offline.",
          "Versão do servidor 0.41.0, de 26 de dezembro de 2026."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o OvertChat",
        anchor: "before-you-install"
      },
      {
        label: "O que é o OvertChat?",
        anchor: "what-is-overtchat"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o OvertChat",
        anchor: "setup"
      },
      {
        label: "Requisitos e limites",
        anchor: "requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Principais recursos",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq"
      },
      {
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leitura relacionada",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O OvertChat é um chat web auto-hospedado, com apps de desktop e celular, ligado aos seus servidores de modelos."
          },
          {
            type: "plain-terms",
            text: "Instala-se uma vez num computador que fica ligado, e cada pessoa entra pelo próprio aparelho."
          }
        ],
        items: [
          "Destaque: voz ao vivo com Parakeet e Kokoro, incluindo interromper a resposta.",
          "Última atualização: servidor 0.41.0, de 26 de dezembro de 2026.",
          "Modelos: seu servidor local ou um provedor em nuvem; o OvertChat não é um modelo.",
          "Licença: MIT segundo o repositório; software e modelos de terceiros incluídos mantêm suas licenças.",
          "Dados: segundo o projeto, contas, conversas e arquivos ficam em um banco SQLite no seu servidor."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o OvertChat na prática. Esta análise se baseia no site oficial, na documentação e no repositório, consultados em 1º de janeiro de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o OvertChat",
        content: "**Confirme que há um computador para ser o servidor antes de baixar um app.**",
        items: [
          "Os [apps](https://overtchat.com/downloads/) exigem um servidor existente e não rodam modelos no aparelho.",
          "É preciso um computador ligado, Docker (Docker Desktop no Mac e Windows) e um terminal para instalar.",
          "A [página de downloads](https://overtchat.com/downloads/) diz que o instalador de Windows não é assinado: o Windows pode avisar ou bloquear.",
          "Um provedor de modelos hospedado recebe as solicitações que você enviar a ele; “auto-hospedado” não torna cada conversa local.",
          "Alternativas: [Open WebUI](/pt/local-llms/open-webui-review), [AnythingLLM](/pt/power-local-llm/anythingllm-review) ou [Hollama](/pt/power-local-llm/hollama-review)."
        ]
      },
      overview: {
        id: "what-is-overtchat",
        title: "O que é o OvertChat?",
        content: [
          "**Você aponta o OvertChat para os modelos que já roda e usa as mesmas conversas em todas as telas.** A primeira conta é a do administrador e outras podem ser adicionadas.",
          "O projeto cita ainda documentos e gráficos ao lado do chat, projetos, memória, servidores MCP e um conector que comanda agentes de código nas suas máquinas com as ferramentas e credenciais delas."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**O servidor é instalado com um comando da página de instalação; os apps são baixados à parte.**"
        ],
        columns: [
          "Item",
          "Detalhes"
        ],
        rows: [
          {
            Item: "Servidor",
            Detalhes: "[Página de instalação](https://overtchat.com/setup/): script para Linux, macOS e Windows 11"
          },
          {
            Item: "Apps de desktop",
            Detalhes: "macOS 13 ou mais novo, Windows 11 x64, Linux x64 (deb, rpm, AppImage)"
          },
          {
            Item: "Downloads",
            Detalhes: "[overtchat.com/downloads](https://overtchat.com/downloads/)"
          },
          {
            Item: "iPhone / iPad",
            Detalhes: "[App Store](https://apps.apple.com/br/app/overtchat/id6812165221)"
          },
          {
            Item: "Android",
            Detalhes: "[Google Play](https://play.google.com/store/apps/details?id=com.overtchat.mobile)"
          },
          {
            Item: "Código-fonte",
            Detalhes: "[GitHub](https://github.com/yoloyash/overtchat)"
          }
        ],
        note: "O servidor 0.41.0, o app de desktop 0.20.0 e o app de celular 1.33.0 são de 26 de dezembro de 2026 ([versões](https://github.com/yoloyash/overtchat/releases)). O script de instalação executa código da web no seu terminal; leia antes se isso importa para você."
      },
      setup: {
        id: "setup",
        title: "Como instalar o OvertChat",
        content: [
          "**A ordem segue a [página de instalação](https://overtchat.com/setup/).**"
        ],
        numberedItems: [
          "No computador que será o servidor, abra o Docker Desktop (Mac e Windows). No Linux a instalação pode instalar o Docker.",
          "Linux ou macOS: `curl -fsSL https://overtchat.com/install | sh`. Windows 11, no PowerShell com seu usuário normal: `irm https://overtchat.com/install.ps1 | iex`.",
          "Escolha o acesso: este computador, sua rede doméstica ou acesso remoto pelo OvertChat Cloud (beta), Tailscale ou seu próprio endereço HTTPS.",
          "Abra o endereço mostrado no final e crie a primeira conta, que será a de administrador.",
          "Adicione o endpoint do seu modelo local ou um provedor em nuvem.",
          "Se quiser, instale um app de desktop ou celular, informe o mesmo endereço do servidor e entre."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos e limites",
        content: [
          "**O hardware necessário depende sobretudo dos modelos conectados.**"
        ],
        items: [
          "Servidor: Linux x64 ou ARM64, Mac com Apple Silicon ou Intel, ou PC com Windows 11 x64.",
          "A voz roda na CPU; em GPUs NVIDIA, o fabricante diz que a camada de voz cabe em menos de 8 GB de VRAM.",
          "O [guia de operação](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) estima o Kokoro em cerca de 3 a 4 GB de VRAM.",
          "Conexões com agentes de código no Windows exigem também Node.js 22 ou mais novo."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: [
          "**O OvertChat não inclui um modelo de chat: ele se conecta ao seu servidor de modelos ou a um provedor em nuvem.**"
        ],
        items: [
          "Servidores locais citados pelo projeto: Ollama, vLLM, llama.cpp, SGLang, LM Studio e qualquer servidor compatível com OpenAI.",
          "O endereço precisa ser acessível de dentro do contêiner. No mesmo computador, o [guia de operação](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) usa `host.docker.internal` em vez de `localhost`.",
          "A voz usa o Parakeet e o Kokoro incluídos, em CPU ou GPU NVIDIA, com aceleração nativa no Apple Silicon."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        content: [
          "**A voz ao vivo é o principal recurso; a lista segue as páginas do projeto.**"
        ],
        items: [
          "**Voz ao vivo** com Parakeet e Kokoro, com interrupção da resposta.",
          "**Busca na web** com SearXNG ou Brave e citações.",
          "**Sandbox Python** que trabalha offline sobre os arquivos anexados.",
          "**Arquivos** PDF, Word, Excel e CSV, além de imagens e memória.",
          "**Contas** para várias pessoas, com um relay opcional para um endereço público."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "Perguntar por voz e interromper a resposta para mudar de rumo.",
          "Anexar uma planilha para o ambiente Python offline, opcional, analisar.",
          "Buscar na web pelo SearXNG incluído e receber as fontes junto com a resposta.",
          "Pedir a um modelo com ferramentas um gráfico, uma tabela ou um formulário.",
          "Iniciar uma resposta, fechar a aba e voltar depois: o servidor continua gerando."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Usar `localhost` para um modelo no host.** Dentro do contêiner isso aponta para o contêiner; use `host.docker.internal` ou um IP.",
          "**Sem microfone fora do localhost.** Segundo o guia, ali o microfone exige HTTPS.",
          "**Proxy reverso sem WebSocket.** O guia pede que o upgrade de conexão seja permitido.",
          "**Voltar para uma versão antiga.** As migrações do banco só avançam; faça backup antes de `overtchat update`.",
          "**AppImage no Ubuntu 24.04.** A página de downloads recomenda o .deb."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo a [política de privacidade](https://overtchat.com/privacy/), o publicador não mantém serviço de chat hospedado; suas conversas ficam no servidor que você usa.** Solicitações a um provedor hospedado vão para ele, sob as regras dele.",
          "O app de celular pode enviar relatórios de falha ao Sentry, que podem incluir o endereço do servidor; notificações opcionais passam pelo Expo e pela Apple ou Google. O serviço opcional OvertChat Cloud guarda um registro pequeno da sua conta Google e repassa tráfego cifrado que o fabricante diz não conseguir ler."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do desenvolvedor. A política de privacidade também diz que o app não tem análise de uso nem SDKs de publicidade."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            Aplicativo: "[Open WebUI](/pt/local-llms/open-webui-review)",
            Plataformas: "Web, self-hosted",
            "Preço / licença": "Grátis / ver análise",
            "Principal diferença": "Chat auto-hospedado muito usado; a licença tem uma condição de marca"
          },
          {
            Aplicativo: "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            Plataformas: "Windows, macOS, Linux, Web",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Chat com documentos e banco vetorial integrado"
          },
          {
            Aplicativo: "[Hollama](/pt/power-local-llm/hollama-review)",
            Plataformas: "Windows, macOS, Linux, Web",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Interface pequena para Ollama e servidores compatíveis com OpenAI"
          }
        ],
        note: "Confira a licença e os recursos atuais de cada projeto antes de escolher."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O OvertChat é grátis?",
            a: "O software tem licença MIT. O fabricante descreve o OvertChat Cloud como beta grátis com limites. Hardware e provedor hospedado são à parte."
          },
          {
            q: "Funciona sem internet?",
            a: "Modelos locais e serviços incluídos rodam no seu servidor. Busca na web, provedores hospedados, atualizações e notificações precisam de conexão."
          },
          {
            q: "Quais servidores de modelos funcionam?",
            a: "O projeto cita Ollama, vLLM, llama.cpp, SGLang, LM Studio e qualquer servidor compatível com OpenAI."
          },
          {
            q: "Há app para iPhone?",
            a: "Sim, na App Store, e app Android no Google Play ou em APK. Ambos se conectam ao seu servidor."
          },
          {
            q: "O OvertChat é seguro?",
            a: "Depende da sua instalação e dos provedores. As conversas ficam no seu servidor, mas um provedor em nuvem recebe o que você envia, e um endereço público exige senhas fortes. O [guia de operação](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) recomenda autenticação em dois fatores e informa que o token do Host Connector permite ao servidor executar processos naquela máquina: mantenha-o em sigilo."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O OvertChat é um servidor de chat sob licença MIT, em desenvolvimento ativo, com cobertura de clientes incomum. Serve para famílias e equipes pequenas que já rodam modelos e lidam bem com Docker. Procure outra opção se quiser um app que rode o modelo no próprio aparelho ou um instalador de Windows assinado."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do OvertChat](https://overtchat.com/), [downloads](https://overtchat.com/downloads/) e [instalação](https://overtchat.com/setup/), consultados em 1º de janeiro de 2027.",
          "[Política de privacidade](https://overtchat.com/privacy/), atualizada em 27 de dezembro de 2026, consultada em 1º de janeiro de 2027.",
          "[Repositório](https://github.com/yoloyash/overtchat), [guia de operação](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) e [versões](https://github.com/yoloyash/overtchat/releases), consultados em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Open WebUI](/pt/local-llms/open-webui-review) — interface de chat auto-hospedada.",
          "[Análise do AnythingLLM](/pt/power-local-llm/anythingllm-review) — chat com documentos.",
          "[Análise do Hollama](/pt/power-local-llm/hollama-review) — interface de chat pequena.",
          "[Diretório de software de LLM local](/pt/directory) — todas as ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "OvertChat レビュー：音声会話内蔵の自宅AIチャット",
    seoTitle: "OvertChat レビュー：音声会話内蔵の自宅AIチャット",
    intro: "OvertChatは、ローカルとクラウドのAIモデル向けの、MITライセンスのセルフホスト型チャットです。自分のコンピューターでDockerを使ってサーバーを動かし、ブラウザ、デスクトップアプリ、スマホから利用します。音声、Web検索、複数人のアカウントに対応します。サーバー版は0.41.0（2026年12月26日）です。",
    metaDescription: "OvertChatレビュー。音声会話、Web検索、スマホアプリを備えた、自分のモデル向けセルフホスト型AIチャット。導入手順、ダウンロード、制限を公式情報から紹介。",
    twitterDescription: "OvertChatレビュー：自分のローカルモデルと声で会話し、スマホやPCで続きを読めます。",
    audience: "家族の複数端末で私的なチャットを使いたく、サーバー用のパソコンを動かし続けられる方向けです。",
    readTime: "6分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "OvertChat レビュー",
    targetKeywords: [
      "overtchat",
      "overtchat レビュー",
      "overtchat ollama",
      "overtchat セルフホスト",
      "overtchat アプリ",
      "overtchat ダウンロード",
      "セルフホスト AIチャット ローカルモデル"
    ],
    current_models_mentioned: [
      "Parakeet",
      "Kokoro"
    ],
    current_hardware_mentioned: [
      "Linux PC",
      "Mac",
      "Windows PC",
      "NVIDIA GPU"
    ],
    leadAnswerBlock: "**OvertChatはサーバーに音声会話を内蔵しています。音声認識と音声合成が同梱され、[開発元](https://overtchat.com/)によると返答の途中で割り込んで話せます。** 同じ会話を、ブラウザや自分のサーバーに接続するデスクトップ・スマホアプリで開けます。",
    quickAnswerTop: {
      ja: {
        question: "OvertChatを試す価値はどこにありますか。",
        answer: "音声会話が最初から組み込まれています。音声認識のParakeetと音声合成のKokoroが同梱され、開発元によると返答に割り込めます。自分のモデルサーバーでもクラウド事業者でも使えます。",
        bullets: [
          "Ollama、vLLM、llama.cpp、SGLang、LM StudioなどのOpenAI互換サーバーとクラウド事業者に対応。",
          "サーバーはDockerを使いLinux、macOS、Windows 11で動作。",
          "音声認識、音声合成、Web検索、オフラインのコード実行環境を同梱。",
          "サーバー版0.41.0（2026年12月26日）。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "簡潔な回答",
        anchor: "quick-answer"
      },
      {
        label: "OvertChatをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "OvertChatとは",
        anchor: "what-is-overtchat"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "OvertChatの導入手順",
        anchor: "setup"
      },
      {
        label: "動作要件と制限",
        anchor: "requirements"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "競合と代替アプリ",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
        anchor: "verdict"
      },
      {
        label: "出典",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OvertChatは、自分のモデルサーバーに接続する、デスクトップ・スマホアプリ付きのセルフホスト型Webチャットです。"
          },
          {
            type: "plain-terms",
            text: "常時動くパソコンに一度入れ、各自が自分の端末からサインインします。"
          }
        ],
        items: [
          "強み：ParakeetとKokoroを同梱した音声会話。返答への割り込みも可能。",
          "最終更新：サーバー版0.41.0（2026年12月26日）。",
          "モデル：自分のローカルサーバーかクラウド事業者。OvertChat自体はモデルではありません。",
          "ライセンス：リポジトリによるとMIT。同梱の他社ソフトとモデルはそれぞれのライセンスに従います。",
          "データ：プロジェクトによると、アカウント、会話、ファイルはサーバー上のSQLiteに保存されます。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはOvertChatを実機で試していません。このレビューは公式サイト、ドキュメント、リポジトリ（2027年1月1日確認）に基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "OvertChatをインストールする前に",
        content: "**アプリを入れる前に、サーバーにするパソコンがあるか確認してください。**",
        items: [
          "[アプリ](https://overtchat.com/downloads/)は既存のサーバーが必要で、端末上でモデルは動きません。",
          "常時起動のパソコン、Docker（MacとWindowsはDocker Desktop）、設定用のターミナルが必要です。",
          "[ダウンロードページ](https://overtchat.com/downloads/)によるとWindowsのインストーラーは未署名で、警告やブロックが起こる場合があります。",
          "クラウドのモデル事業者には送った内容が届くため、セルフホストでも会話がすべてローカルとは限りません。",
          "代替：[Open WebUI](/ja/local-llms/open-webui-review)、[AnythingLLM](/ja/power-local-llm/anythingllm-review)、[Hollama](/ja/power-local-llm/hollama-review)。"
        ]
      },
      overview: {
        id: "what-is-overtchat",
        title: "OvertChatとは",
        content: [
          "**すでに動かしているモデルを指定すれば、同じ会話をどの画面でも使えます。** 最初のアカウントが管理者となり、他の人の分も追加できます。",
          "チャット横の文書やグラフ、プロジェクト、記憶、MCPサーバー、自分のマシンのツールと認証情報でコーディングエージェントを操作する接続機能も挙げられています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**サーバーは設定ページの1コマンドで入れ、アプリは別途ダウンロードします。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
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
        note: "サーバー0.41.0、デスクトップアプリ0.20.0、スマホアプリ1.33.0はいずれも2026年12月26日です（[リリース](https://github.com/yoloyash/overtchat/releases)）。導入スクリプトはWebのコードをシェルで実行するため、気になる場合は先に内容を確認してください。"
      },
      setup: {
        id: "setup",
        title: "OvertChatの導入手順",
        content: [
          "**順序は[設定ページ](https://overtchat.com/setup/)に沿っています。**"
        ],
        numberedItems: [
          "サーバーにするコンピューターでDocker Desktopを起動します（MacとWindows）。Linuxでは導入時にDockerを入れられます。",
          "LinuxかmacOS：`curl -fsSL https://overtchat.com/install | sh`。Windows 11は通常ユーザーのPowerShellで `irm https://overtchat.com/install.ps1 | iex`。",
          "接続方法を選びます。この端末のみ、家庭内ネットワーク、またはOvertChat Cloud（ベータ）、Tailscale、独自HTTPSアドレスによる外部接続。",
          "最後に表示されるアドレスを開き、最初のアカウント（管理者）を作成します。",
          "ローカルモデルの接続先かクラウド事業者を追加します。",
          "必要ならデスクトップかスマホのアプリを入れ、同じサーバーアドレスを入力してログインします。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "動作要件と制限",
        content: [
          "**必要なハードウェアは主に接続するモデルで決まります。**"
        ],
        items: [
          "サーバー：Linux x64かARM64、Apple SiliconかIntelのMac、Windows 11 x64のPC。",
          "音声はCPUでも動き、NVIDIA GPUでは音声部分が8GB未満のVRAMに収まるとされています。",
          "[運用ガイド](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md)はKokoroに約3〜4GBのVRAMを見込んでいます。",
          "Windowsでコーディングエージェントを接続するにはNode.js 22以降も必要です。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: [
          "**OvertChatにチャットモデルは含まれません。自分のモデルサーバーかクラウド事業者に接続します。**"
        ],
        items: [
          "プロジェクトが挙げるローカルサーバー：Ollama、vLLM、llama.cpp、SGLang、LM Studio、OpenAI互換サーバー全般。",
          "接続先はアプリのコンテナから到達できる必要があります。同じPCでは[運用ガイド](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md)は`localhost`ではなく`host.docker.internal`を使います。",
          "音声は同梱のParakeetとKokoroをCPUかNVIDIA GPUで使い、Apple Siliconではネイティブ高速化されます。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**中心となる機能は音声会話です。以下はプロジェクトの掲載内容に沿っています。**"
        ],
        items: [
          "**ライブ音声：**ParakeetとKokoroを同梱し、返答の途中で割り込めます。",
          "**Web検索：**SearXNGかBraveで出典付き。",
          "**Python実行環境：**添付ファイルをオフラインで処理。",
          "**ファイル：**PDF、Word、Excel、CSVや画像、記憶に対応。",
          "**アカウント：**複数人で利用でき、公開アドレス用の中継も選べます。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        items: [
          "声で質問し、返答に割り込んで話題を変える。",
          "表計算ファイルを添付し、任意のオフラインPython実行環境で分析する。",
          "同梱のSearXNGでWeb検索し、出典付きの回答を得る。",
          "ツール対応モデルにグラフ、表、フォームでの回答を頼む。",
          "返答の生成中にタブを閉じて後で戻る。サーバーは生成を続けます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        items: [
          "**ホスト上のモデルに`localhost`を使う。**コンテナ内では自分自身を指すため、`host.docker.internal`かIPアドレスを使います。",
          "**localhost以外でマイクが使えない。**運用ガイドによると、HTTPSが必要です。",
          "**WebSocket非対応のリバースプロキシ。**ガイドはアップグレードを許可するよう求めています。",
          "**古い版に戻す。**データベース移行は一方向です。`overtchat update`の前にバックアップしてください。",
          "**Ubuntu 24.04でAppImageを使う。**ダウンロードページは.debを勧めています。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**[プライバシーポリシー](https://overtchat.com/privacy/)によると発行者はチャットサービスを運営せず、会話は利用するサーバーに保存されます。** クラウド事業者への依頼はその事業者の規約で扱われます。",
          "スマホアプリはSentryに障害報告を送る場合があり、サーバーのアドレスが含まれることがあります。任意の通知はExpoとAppleまたはGoogleを経由します。任意のOvertChat CloudはGoogleサインインの小さな記録を保持し、開発元が読めないとする暗号化通信を中継します。"
        ],
        callouts: [
          {
            type: "note",
            text: "これらは開発元の説明です。プライバシーポリシーには、アプリに利用状況の解析や広告SDKはないとも書かれています。"
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替アプリ",
        columns: [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        rows: [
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
        note: "選ぶ前に、各プロジェクトの現在のライセンスと機能を確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "OvertChatは無料ですか。",
            a: "ソフトはMITライセンスです。OvertChat Cloudは制限付きの無料ベータと説明されています。機器やクラウド事業者の費用は別です。"
          },
          {
            q: "インターネットなしで使えますか。",
            a: "ローカルモデルと同梱サービスはサーバーで動きます。Web検索、クラウド事業者、更新確認、通知には接続が必要です。"
          },
          {
            q: "どのモデルサーバーが使えますか。",
            a: "Ollama、vLLM、llama.cpp、SGLang、LM Studio、OpenAI互換サーバー全般が挙げられています。"
          },
          {
            q: "iPhoneアプリはありますか。",
            a: "はい。App Storeにあり、AndroidはGoogle PlayかAPKです。どちらも自分のサーバーに接続します。"
          },
          {
            q: "OvertChatは安全に使えますか。",
            a: "設定と利用する事業者によります。会話は自分のサーバーに保存されますが、クラウド事業者には送った内容が届き、公開アドレスには強いパスワードが必要です。[運用ガイド](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md)は二要素認証を勧め、Host Connectorのトークンがあるとサーバーがそのマシンでプロセスを実行できるとしているため、秘密にしてください。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "OvertChatは活発に開発されているMITライセンスのチャットサーバーで、対応クライアントが非常に揃っています。すでにモデルを動かし、Dockerに慣れた家庭や小さなチームに向きます。端末上でモデルを動かすアプリや、署名付きのWindowsインストーラーが必要なら別を探してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[OvertChat公式サイト](https://overtchat.com/)、[ダウンロード](https://overtchat.com/downloads/)、[設定](https://overtchat.com/setup/)（2027年1月1日確認）。",
          "[プライバシーポリシー](https://overtchat.com/privacy/)（2026年12月27日更新、2027年1月1日確認）。",
          "[リポジトリ](https://github.com/yoloyash/overtchat)、[運用ガイド](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md)、[リリース](https://github.com/yoloyash/overtchat/releases)（2027年1月1日確認）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Open WebUIレビュー](/ja/local-llms/open-webui-review) — セルフホスト型チャット画面。",
          "[AnythingLLMレビュー](/ja/power-local-llm/anythingllm-review) — 文書チャット。",
          "[Hollamaレビュー](/ja/power-local-llm/hollama-review) — 小型のチャット画面。",
          "[ローカルLLMソフト一覧](/ja/directory) — ローカルAIツールの総覧。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "OvertChat 评测：内置实时语音的自托管聊天",
    seoTitle: "OvertChat 评测：内置实时语音的自托管聊天",
    intro: "OvertChat 是 MIT 许可的自托管聊天工具，支持本地和云端 AI 模型。你用 Docker 在自己的电脑上运行服务器，通过浏览器、桌面应用或手机访问，支持语音、网页搜索和多人账号。当前服务器版本为 2026 年 12 月 26 日的 0.41.0。",
    metaDescription: "OvertChat 评测：内置实时语音、网页搜索和手机应用的自托管 AI 聊天工具，连接你自己的模型服务器或云端服务商。本文依据官方资料说明安装步骤、下载方式、数据流向与使用限制。",
    twitterDescription: "OvertChat 评测：用语音和自己的本地模型对话，再到手机或电脑上继续。",
    audience: "适合想让家人在多台设备上使用私有聊天，并能让一台电脑持续开机作服务器的用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "OvertChat 评测",
    targetKeywords: [
      "overtchat",
      "overtchat 评测",
      "overtchat ollama",
      "overtchat 自托管",
      "overtchat 应用",
      "overtchat 下载",
      "自托管 AI 聊天 本地模型"
    ],
    current_models_mentioned: [
      "Parakeet",
      "Kokoro"
    ],
    current_hardware_mentioned: [
      "Linux PC",
      "Mac",
      "Windows PC",
      "NVIDIA GPU"
    ],
    leadAnswerBlock: "**OvertChat 的服务器自带实时语音：语音识别和语音合成都已内置，据[开发者](https://overtchat.com/)介绍，你可以在回答中途插话。** 同一批对话可在浏览器以及连接你服务器的桌面和手机应用中打开。",
    quickAnswerTop: {
      zh: {
        question: "OvertChat 值得一试的理由是什么？",
        answer: "实时语音是内置的：OvertChat 附带 Parakeet 语音识别和 Kokoro 语音合成，据开发者介绍可以中途打断回答。它可连接你自己的模型服务器或云端服务商。",
        bullets: [
          "支持 Ollama、vLLM、llama.cpp、SGLang、LM Studio 及任何 OpenAI 兼容服务器，也支持云端服务商。",
          "服务器运行于 Linux、macOS 或 Windows 11，需要 Docker。",
          "内置语音识别、语音合成、网页搜索和离线代码沙盒。",
          "服务器版本 0.41.0，发布于 2026 年 12 月 26 日。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 OvertChat 之前",
        anchor: "before-you-install"
      },
      {
        label: "OvertChat 是什么？",
        anchor: "what-is-overtchat"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何安装 OvertChat",
        anchor: "setup"
      },
      {
        label: "运行要求与限制",
        anchor: "requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "主要功能",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "竞品与替代方案",
        anchor: "vs-alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "来源",
        anchor: "sources"
      },
      {
        label: "延伸阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OvertChat 是连接你自己模型服务器的自托管网页聊天，带桌面和手机应用。"
          },
          {
            type: "plain-terms",
            text: "在常开的电脑上安装一次，每个人用自己的设备登录。"
          }
        ],
        items: [
          "亮点：内置 Parakeet 与 Kokoro 的实时语音，可打断回答。",
          "最近更新：2026 年 12 月 26 日发布服务器 0.41.0。",
          "模型：使用你自己的本地服务器或云端服务商；OvertChat 本身不是模型。",
          "许可：仓库标明为 MIT；附带的第三方软件和模型适用各自许可。",
          "数据：据项目说明，账号、对话和文件保存在你服务器上的 SQLite 数据库中。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 OvertChat 做过上手实测。本评测依据官方网站、文档和代码仓库（2027 年 1 月 1 日查阅）。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 OvertChat 之前",
        content: "**下载应用前，先确认你有一台可作服务器的电脑。**",
        items: [
          "[应用](https://overtchat.com/downloads/)需要现有服务器，不会在设备上运行模型。",
          "需要常开的电脑、Docker（Mac 和 Windows 用 Docker Desktop）以及用于安装的终端。",
          "[下载页面](https://overtchat.com/downloads/)注明 Windows 安装程序未签名，系统可能提示或拦截。",
          "云端模型服务商会收到发给它的请求，“自托管”并不代表每段对话都在本地。",
          "替代品：[Open WebUI](/zh/local-llms/open-webui-review)、[AnythingLLM](/zh/power-local-llm/anythingllm-review) 或 [Hollama](/zh/power-local-llm/hollama-review)。"
        ]
      },
      overview: {
        id: "what-is-overtchat",
        title: "OvertChat 是什么？",
        content: [
          "**把 OvertChat 指向你已在运行的模型，即可在所有屏幕上使用同一批对话。** 第一个账号为管理员，可以再为其他人添加账号。",
          "项目还列出聊天旁的文档与图表、项目分组、记忆、MCP 服务器，以及用机器自带工具和凭据操控编程代理的连接器。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**服务器用安装页面的一条命令安装，应用另行下载。**"
        ],
        columns: [
          "项目",
          "说明"
        ],
        rows: [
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
        note: "服务器 0.41.0、桌面应用 0.20.0 和手机应用 1.33.0 均为 2026 年 12 月 26 日版本（[发布记录](https://github.com/yoloyash/overtchat/releases)）。安装脚本会在你的终端里执行来自网络的代码，如介意请先阅读脚本内容。"
      },
      setup: {
        id: "setup",
        title: "如何安装 OvertChat",
        content: [
          "**顺序依据[安装页面](https://overtchat.com/setup/)。**"
        ],
        numberedItems: [
          "在作为服务器的电脑上启动 Docker Desktop（Mac 和 Windows）。Linux 上安装程序可代为安装 Docker。",
          "Linux 或 macOS：运行 `curl -fsSL https://overtchat.com/install | sh`。Windows 11 用普通用户在 PowerShell 中运行 `irm https://overtchat.com/install.ps1 | iex`。",
          "选择连接方式：仅本机、家庭网络，或通过 OvertChat Cloud（测试版）、Tailscale、自有 HTTPS 地址远程访问。",
          "打开安装结束时显示的地址，创建第一个账号，它即管理员。",
          "添加本地模型接口或云端服务商。",
          "如需应用，安装桌面或手机版，输入同一服务器地址并登录。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "运行要求与限制",
        content: [
          "**硬件需求主要取决于所连接的模型。**"
        ],
        items: [
          "服务器：Linux x64 或 ARM64、Apple Silicon 或 Intel 的 Mac、Windows 11 x64 电脑。",
          "语音可用 CPU 运行；开发者称在 NVIDIA GPU 上语音部分占用不到 8 GB 显存。",
          "[运维指南](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md)估计 Kokoro 约需 3–4 GB 显存。",
          "在 Windows 上连接编程代理还需要 Node.js 22 及以上。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**OvertChat 不自带聊天模型，需连接你运行的模型服务器或云端服务商。**"
        ],
        items: [
          "项目列出的本地服务器：Ollama、vLLM、llama.cpp、SGLang、LM Studio 及任何 OpenAI 兼容服务器。",
          "地址必须能从应用容器访问。同一台电脑上，[运维指南](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md)使用 `host.docker.internal` 而不是 `localhost`。",
          "语音使用内置的 Parakeet 和 Kokoro，可跑在 CPU 或 NVIDIA 显卡上，Apple Silicon 支持原生加速。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**实时语音是核心功能；以下内容依据项目官方页面整理。**"
        ],
        items: [
          "**实时语音：**内置 Parakeet 和 Kokoro，可打断回复。",
          "**网页搜索：**通过 SearXNG 或 Brave，附引用。",
          "**Python 沙盒：**离线处理附件。",
          "**文件：**支持 PDF、Word、Excel、CSV，以及图片和记忆。",
          "**多账号：**可多人使用，可选中继提供公网地址。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "用语音提问，并中途打断回答改变方向。",
          "附上电子表格，让可选的离线 Python 沙盒进行分析。",
          "通过内置的 SearXNG 搜索网页，回答附带来源。",
          "让支持工具调用的模型以图表、表格或表单回答。",
          "开始生成回答后关闭标签页，稍后再看：服务器会继续生成。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**宿主机上的模型用 `localhost` 连接。**在容器里它指向容器本身，应改用 `host.docker.internal` 或 IP 地址。",
          "**非 localhost 访问时麦克风不可用。**运维指南称此时麦克风需要 HTTPS。",
          "**反向代理不支持 WebSocket。**指南要求允许协议升级。",
          "**回退到旧版本。**数据库迁移只能向前，运行 `overtchat update` 前请备份。",
          "**在 Ubuntu 24.04 上用 AppImage。**下载页面建议改用 .deb。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**根据[隐私政策](https://overtchat.com/privacy/)，发布者不运营聊天服务，你的对话保存在你使用的服务器上。** 发给云端服务商的请求按其政策处理。",
          "手机应用可能向 Sentry 发送崩溃报告，其中可能包含服务器地址；可选推送通过 Expo 及苹果或谷歌服务。可选的 OvertChat Cloud 保存来自 Google 登录的少量账号记录，并中继开发者称无法读取的加密流量。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上为开发者的说明。隐私政策还称应用不含使用情况分析或广告 SDK。"
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        rows: [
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
        note: "选择前请核对各项目当前的许可和功能。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "OvertChat 免费吗？",
            a: "软件采用 MIT 许可。开发者称 OvertChat Cloud 是有限额的免费测试版。硬件和云端服务商费用另计。"
          },
          {
            q: "没有网络能用吗？",
            a: "本地模型和内置服务在你的服务器上运行。网页搜索、云端服务商、更新检查和推送需要联网。"
          },
          {
            q: "支持哪些模型服务器？",
            a: "项目列出 Ollama、vLLM、llama.cpp、SGLang、LM Studio 以及任何兼容 OpenAI 的服务器。"
          },
          {
            q: "有 iPhone 应用吗？",
            a: "有，可在 App Store 下载；Android 应用在 Google Play 或以 APK 提供。两者都连接你自己的服务器。"
          },
          {
            q: "OvertChat 安全吗？",
            a: "取决于你的部署方式和所选服务商。对话保存在自己的服务器上，但云端服务商会收到你发送给它的内容，公网地址需要强密码。[运维指南](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md)建议启用双重验证，并指出持有 Host Connector 令牌即可让服务器在该机器上运行进程，请妥善保密。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "OvertChat 是持续开发、采用 MIT 许可的聊天服务器，客户端覆盖罕见地完整。适合已经在运行模型并熟悉 Docker 的家庭和小团队。如果你想要在设备上直接运行模型的应用，或带签名的 Windows 安装程序，请另找方案。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[OvertChat 官网](https://overtchat.com/)、[下载页](https://overtchat.com/downloads/)和[安装页](https://overtchat.com/setup/)（2027 年 1 月 1 日查阅）。",
          "[隐私政策](https://overtchat.com/privacy/)（2026 年 12 月 27 日更新，2027 年 1 月 1 日查阅）。",
          "[代码仓库](https://github.com/yoloyash/overtchat)、[运维指南](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md)和[发布记录](https://github.com/yoloyash/overtchat/releases)（2027 年 1 月 1 日查阅）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[Open WebUI 评测](/zh/local-llms/open-webui-review) — 自托管聊天界面。",
          "[AnythingLLM 评测](/zh/power-local-llm/anythingllm-review) — 文档聊天。",
          "[Hollama 评测](/zh/power-local-llm/hollama-review) — 小型聊天界面。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具总览。"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "مراجعة OvertChat: محادثة ذاتية الاستضافة بصوت مباشر",
    seoTitle: "مراجعة OvertChat: محادثة ذاتية الاستضافة بصوت مباشر",
    intro: "OvertChat محادثة ذاتية الاستضافة برخصة MIT لنماذج الذكاء الاصطناعي المحلية والسحابية. تشغّل الخادم عبر Docker على حاسوب تملكه وتصل إليه من المتصفح أو تطبيق الحاسوب أو الهاتف، مع الصوت وبحث الويب وحسابات لعدة أشخاص. إصدار الخادم 0.41.0 بتاريخ 26 ديسمبر 2026.",
    metaDescription: "مراجعة OvertChat: محادثة ذكاء اصطناعي تستضيفها بنفسك بصوت مباشر مدمج وبحث ويب وتطبيقات هاتف لنماذجك الخاصة. خطوات التثبيت والتنزيلات والقيود.",
    twitterDescription: "مراجعة OvertChat: تحدّث صوتياً مع نموذجك المحلي ثم أكمل المحادثة على الهاتف أو الحاسوب.",
    audience: "لمن يريد محادثة خاصة للأسرة على عدة أجهزة ويستطيع إبقاء حاسوب يعمل خادماً.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة OvertChat",
    targetKeywords: [
      "overtchat",
      "مراجعة overtchat",
      "overtchat ollama",
      "overtchat استضافة ذاتية",
      "تطبيق overtchat",
      "تنزيل overtchat",
      "محادثة ذكاء اصطناعي محلية"
    ],
    current_models_mentioned: [
      "Parakeet",
      "Kokoro"
    ],
    current_hardware_mentioned: [
      "Linux PC",
      "Mac",
      "Windows PC",
      "NVIDIA GPU"
    ],
    leadAnswerBlock: "**يأتي OvertChat بالصوت المباشر مع الخادم: التعرف على الكلام وتوليد الصوت مدمجان، ويقول [المطوّر](https://overtchat.com/) إنه يمكنك مقاطعة الرد أثناء توليده.** وتُفتح المحادثات نفسها في المتصفح وفي تطبيقات الحاسوب والهاتف المتصلة بخادمك.",
    quickAnswerTop: {
      ar: {
        question: "لماذا يستحق OvertChat التجربة؟",
        answer: "الصوت المباشر مدمج: يضم OvertChat التعرف على الكلام Parakeet وتوليد الصوت Kokoro، ويقول المطوّر إن بإمكانك مقاطعة الرد. ويعمل مع خادم نماذجك أو مع مزود سحابي.",
        bullets: [
          "يعمل مع Ollama وvLLM وllama.cpp وSGLang وLM Studio وأي خادم متوافق مع OpenAI، ومع المزودين السحابيين.",
          "الخادم على Linux أو macOS أو Windows 11 عبر Docker.",
          "تعرف على الكلام وتوليد صوت وبحث ويب وبيئة شفرة معزولة دون اتصال، مرفقة.",
          "إصدار الخادم 0.41.0 بتاريخ 26 ديسمبر 2026."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت OvertChat",
        anchor: "before-you-install"
      },
      {
        label: "ما هو OvertChat؟",
        anchor: "what-is-overtchat"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "طريقة تثبيت OvertChat",
        anchor: "setup"
      },
      {
        label: "المتطلبات والقيود",
        anchor: "requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أبرز الميزات",
        anchor: "key-features"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الخلاصة",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "‏OvertChat محادثة ويب تستضيفها بنفسك مع تطبيقات للحاسوب والهاتف، تتصل بخوادم نماذجك."
          },
          {
            type: "plain-terms",
            text: "تثبّته مرة على حاسوب يبقى يعمل، ويدخل كل شخص من جهازه."
          }
        ],
        items: [
          "الميزة الأبرز: صوت مباشر عبر Parakeet وKokoro مع إمكان مقاطعة الرد.",
          "آخر تحديث: إصدار الخادم 0.41.0 بتاريخ 26 ديسمبر 2026.",
          "النماذج: خادمك المحلي أو مزود سحابي؛ وOvertChat ليس نموذجاً.",
          "الرخصة: MIT حسب المستودع، وتحتفظ البرمجيات والنماذج المرفقة من أطراف أخرى برخصها.",
          "البيانات: حسب المشروع، تُحفظ الحسابات والمحادثات والملفات في قاعدة SQLite على خادمك."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تجرّب PromptQuorum تطبيق OvertChat عملياً. تستند هذه المراجعة إلى الموقع الرسمي والوثائق والمستودع، وقد قُرئت في 1 يناير 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت OvertChat",
        content: "**تأكد من وجود حاسوب يعمل خادماً قبل تنزيل أي تطبيق.**",
        items: [
          "تتطلب [التطبيقات](https://overtchat.com/downloads/) خادماً قائماً ولا تشغّل النماذج على الجهاز.",
          "تحتاج إلى حاسوب يبقى يعمل وDocker (‏Docker Desktop على Mac وWindows) وطرفية للإعداد.",
          "تذكر [صفحة التنزيل](https://overtchat.com/downloads/) أن مثبّت Windows غير موقّع، وقد يحذّر النظام أو يمنعه.",
          "يتلقى المزود السحابي الطلبات التي توجهها إليه؛ فالاستضافة الذاتية لا تجعل كل محادثة محلية.",
          "البدائل: [Open WebUI](/ar/local-llms/open-webui-review) أو [AnythingLLM](/ar/power-local-llm/anythingllm-review) أو [Hollama](/ar/power-local-llm/hollama-review)."
        ]
      },
      overview: {
        id: "what-is-overtchat",
        title: "ما هو OvertChat؟",
        content: [
          "**توجّه OvertChat إلى النماذج التي تشغّلها فعلاً وتستخدم المحادثات نفسها على كل شاشة.** الحساب الأول هو المدير، ويمكن إضافة حسابات أخرى.",
          "ويذكر المشروع أيضاً مستندات ورسوماً بجانب المحادثة ومشاريع وذاكرة وخوادم MCP ووصلة تقود وكلاء البرمجة على أجهزتك بأدواتها وبيانات اعتمادها."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**يُثبَّت الخادم بأمر من صفحة الإعداد، وتُنزَّل التطبيقات على حدة.**"
        ],
        columns: [
          "البند",
          "التفاصيل"
        ],
        rows: [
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
        note: "الخادم 0.41.0 وتطبيق الحاسوب 0.20.0 وتطبيق الهاتف 1.33.0 بتاريخ 26 ديسمبر 2026 ([الإصدارات](https://github.com/yoloyash/overtchat/releases)). سكربت التثبيت ينفّذ شفرة من الويب في الطرفية، فاقرأه أولاً إن كان ذلك يهمك."
      },
      setup: {
        id: "setup",
        title: "طريقة تثبيت OvertChat",
        content: [
          "**الترتيب يتبع [صفحة الإعداد](https://overtchat.com/setup/).**"
        ],
        numberedItems: [
          "على الحاسوب الذي سيكون خادماً شغّل Docker Desktop (على Mac وWindows). وعلى Linux يمكن للإعداد تثبيت Docker.",
          "على Linux أو macOS نفّذ `curl -fsSL https://overtchat.com/install | sh`. وعلى Windows 11 في PowerShell بمستخدمك العادي: `irm https://overtchat.com/install.ps1 | iex`.",
          "اختر طريقة الاتصال: هذا الحاسوب فقط، أو الشبكة المنزلية، أو الوصول عن بعد عبر OvertChat Cloud (تجريبي) أو Tailscale أو عنوان HTTPS خاص بك.",
          "افتح العنوان المعروض في النهاية وأنشئ الحساب الأول، وهو حساب المدير.",
          "أضف نقطة اتصال نموذجك المحلي أو مزوداً سحابياً.",
          "ثبّت تطبيق الحاسوب أو الهاتف إن أردت، وأدخل عنوان الخادم نفسه وسجّل الدخول."
        ]
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات والقيود",
        content: [
          "**تعتمد متطلبات العتاد أساساً على النماذج المتصلة.**"
        ],
        items: [
          "الخادم: ‏Linux x64 أو ARM64، أو Mac بمعالج Apple Silicon أو Intel، أو حاسوب Windows 11 x64.",
          "يعمل الصوت على المعالج؛ وعلى معالجات NVIDIA الرسومية تقول الشركة إن طبقة الصوت تكفيها أقل من 8 جيجابايت VRAM.",
          "يقدّر [دليل التشغيل](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) حاجة Kokoro بنحو 3 إلى 4 جيجابايت VRAM.",
          "تتطلب وصلات وكلاء البرمجة على Windows كذلك Node.js 22 أو أحدث."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**لا يتضمن OvertChat نموذج محادثة، بل يتصل بخادم نماذج تشغّله أو بمزود سحابي.**"
        ],
        items: [
          "الخوادم المحلية التي يذكرها المشروع: Ollama وvLLM وllama.cpp وSGLang وLM Studio وأي خادم متوافق مع OpenAI.",
          "يجب أن يكون العنوان قابلاً للوصول من داخل حاوية التطبيق. على الحاسوب نفسه يستخدم [دليل التشغيل](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) العنوان `host.docker.internal` بدلاً من `localhost`.",
          "يستخدم الصوت Parakeet وKokoro المرفقين على المعالج أو بطاقة NVIDIA، مع تسريع أصلي على Apple Silicon."
        ]
      },
      features: {
        id: "key-features",
        title: "أبرز الميزات",
        content: [
          "**الصوت المباشر هو الميزة الرئيسية، والقائمة تتبع صفحات المشروع.**"
        ],
        items: [
          "**صوت مباشر** عبر Parakeet وKokoro مع إمكان مقاطعة الرد.",
          "**بحث ويب** عبر SearXNG أو Brave مع ذكر المصادر.",
          "**بيئة Python معزولة** تعمل دون اتصال على الملفات المرفقة.",
          "**ملفات** PDF وWord وExcel وCSV، وصور وذاكرة.",
          "**حسابات** لعدة أشخاص مع وسيط اختياري لعنوان عام."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "اطرح سؤالاً بصوتك وقاطع الرد لتغيير الاتجاه.",
          "أرفق جدول بيانات ليحلله صندوق Python الاختياري دون اتصال.",
          "ابحث في الويب عبر SearXNG المرفق واحصل على المصادر مع الإجابة.",
          "اطلب من نموذج يدعم الأدوات رداً على شكل رسم بياني أو جدول أو نموذج.",
          "ابدأ رداً ثم أغلق التبويب وعد لاحقاً: يواصل الخادم التوليد."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**استخدام `localhost` لنموذج على الجهاز المضيف.** داخل الحاوية يشير إلى الحاوية نفسها، فاستخدم `host.docker.internal` أو عنوان IP.",
          "**تعذر استخدام الميكروفون خارج localhost.** يذكر دليل التشغيل أنه يتطلب HTTPS.",
          "**وكيل عكسي دون دعم WebSocket.** يطلب الدليل السماح بترقية الاتصال.",
          "**الرجوع إلى إصدار أقدم.** ترحيل قاعدة البيانات باتجاه واحد، فانسخ احتياطياً قبل `overtchat update`.",
          "**استخدام AppImage على Ubuntu 24.04.** توصي صفحة التنزيل بحزمة .deb."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**بحسب [سياسة الخصوصية](https://overtchat.com/privacy/) لا يدير الناشر خدمة محادثة مستضافة، وتبقى محادثاتك على الخادم الذي تستخدمه.** أما الطلبات إلى مزود سحابي فتذهب إليه وفق سياسته.",
          "قد يرسل تطبيق الهاتف تقارير أعطال إلى Sentry قد تتضمن عنوان الخادم، وتمر الإشعارات الاختيارية عبر Expo وخدمات Apple أو Google. وتحفظ خدمة OvertChat Cloud الاختيارية سجلاً صغيراً من تسجيل دخول Google وتنقل حركة مشفرة تقول الشركة إنها لا تستطيع قراءتها."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه تصريحات المطوّر. وتذكر سياسة الخصوصية أيضاً أن التطبيق لا يتضمن تحليلات استخدام أو حزم إعلانات."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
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
        note: "تحقق من رخصة كل مشروع وميزاته الحالية قبل الاختيار."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل OvertChat مجاني؟",
            a: "البرنامج برخصة MIT. وتصف الشركة OvertChat Cloud بأنه نسخة تجريبية مجانية بحدود. أما العتاد والمزود السحابي فبتكلفة منفصلة."
          },
          {
            q: "هل يعمل دون إنترنت؟",
            a: "تعمل النماذج المحلية والخدمات المرفقة على خادمك. أما بحث الويب والمزودون السحابيون وفحص التحديثات والإشعارات فتحتاج إلى اتصال."
          },
          {
            q: "ما خوادم النماذج المدعومة؟",
            a: "يذكر المشروع Ollama وvLLM وllama.cpp وSGLang وLM Studio وأي خادم متوافق مع OpenAI."
          },
          {
            q: "هل يوجد تطبيق iPhone؟",
            a: "نعم على App Store، وتطبيق Android على Google Play أو كملف APK. وكلاهما يتصل بخادمك."
          },
          {
            q: "هل استخدام OvertChat آمن؟",
            a: "يعتمد ذلك على طريقة الإعداد والمزودين. تُحفظ المحادثات على خادمك، لكن المزود السحابي يتلقى ما ترسله إليه، ويحتاج العنوان العام إلى كلمات مرور قوية. ويوصي [دليل التشغيل](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) بالتحقق بخطوتين، ويذكر أن رمز Host Connector يتيح للخادم تشغيل عمليات على ذلك الجهاز، فأبقه سرياً."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "‏OvertChat خادم محادثة برخصة MIT يُطوَّر بنشاط، وتغطية عملائه واسعة بشكل نادر. يناسب الأسر والفرق الصغيرة التي تشغّل النماذج فعلاً وتتقن Docker. ابحث عن غيره إن أردت تطبيقاً يشغّل النموذج على الجهاز نفسه أو مثبّتاً موقّعاً لنظام Windows."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع OvertChat](https://overtchat.com/) و[التنزيلات](https://overtchat.com/downloads/) و[الإعداد](https://overtchat.com/setup/)، قُرئت في 1 يناير 2027.",
          "[سياسة الخصوصية](https://overtchat.com/privacy/) المحدّثة في 27 ديسمبر 2026، قُرئت في 1 يناير 2027.",
          "[المستودع](https://github.com/yoloyash/overtchat) و[دليل التشغيل](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md) و[الإصدارات](https://github.com/yoloyash/overtchat/releases)، قُرئت في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Open WebUI](/ar/local-llms/open-webui-review) — واجهة محادثة مستضافة ذاتياً.",
          "[مراجعة AnythingLLM](/ar/power-local-llm/anythingllm-review) — محادثة المستندات.",
          "[مراجعة Hollama](/ar/power-local-llm/hollama-review) — واجهة محادثة صغيرة.",
          "[دليل برامج النماذج المحلية](/ar/directory) — جميع أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "OvertChat 리뷰: 실시간 음성을 갖춘 자체 호스팅 채팅",
    seoTitle: "OvertChat 리뷰: 실시간 음성을 갖춘 자체 호스팅 채팅",
    intro: "OvertChat은 로컬 및 클라우드 AI 모델을 위한 MIT 라이선스의 자체 호스팅 채팅입니다. 내 컴퓨터에서 Docker로 서버를 실행하고 브라우저, 데스크톱 앱, 휴대전화로 접속하며 음성, 웹 검색, 여러 사람의 계정을 지원합니다. 서버 릴리스는 2026년 12월 26일의 0.41.0입니다.",
    metaDescription: "OvertChat 리뷰: 실시간 음성이 내장된 자체 호스팅 AI 채팅. 웹 검색과 휴대전화 앱, 내 모델 연결, 설치 단계와 제한 사항을 공식 자료로 정리했습니다.",
    twitterDescription: "OvertChat 리뷰: 내 로컬 모델과 음성으로 대화하고 휴대전화나 PC에서 이어 보세요.",
    audience: "가족이 여러 기기에서 비공개 채팅을 쓰길 원하고, 서버용 컴퓨터를 켜 둘 수 있는 분을 위한 글입니다.",
    readTime: "6분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "OvertChat 리뷰",
    targetKeywords: [
      "overtchat",
      "overtchat 리뷰",
      "overtchat ollama",
      "overtchat 셀프 호스팅",
      "overtchat 앱",
      "overtchat 다운로드",
      "셀프 호스팅 AI 채팅 로컬 모델"
    ],
    current_models_mentioned: [
      "Parakeet",
      "Kokoro"
    ],
    current_hardware_mentioned: [
      "Linux PC",
      "Mac",
      "Windows PC",
      "NVIDIA GPU"
    ],
    leadAnswerBlock: "**OvertChat은 서버에 실시간 음성이 함께 들어 있습니다. 음성 인식과 음성 합성이 내장되어 있어, [개발사](https://overtchat.com/)에 따르면 답변 중간에 끼어들어 말할 수 있습니다.** 같은 대화를 브라우저와 내 서버에 연결하는 데스크톱·휴대전화 앱에서 열 수 있습니다.",
    quickAnswerTop: {
      ko: {
        question: "OvertChat을 써 볼 만한 이유는 무엇입니까?",
        answer: "실시간 음성이 내장되어 있습니다. OvertChat은 Parakeet 음성 인식과 Kokoro 음성 합성을 함께 제공하며, 개발사에 따르면 답변을 끊고 말할 수 있습니다. 내 모델 서버나 클라우드 제공업체와 함께 작동합니다.",
        bullets: [
          "Ollama, vLLM, llama.cpp, SGLang, LM Studio 등 OpenAI 호환 서버와 클라우드 제공업체 지원.",
          "서버는 Docker를 사용해 Linux, macOS, Windows 11에서 실행.",
          "음성 인식, 음성 합성, 웹 검색, 오프라인 코드 샌드박스 내장.",
          "서버 릴리스 0.41.0(2026년 12월 26일)."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "OvertChat 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "OvertChat란?",
        anchor: "what-is-overtchat"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "OvertChat 설치 방법",
        anchor: "setup"
      },
      {
        label: "요구 사항과 제한",
        anchor: "requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예",
        anchor: "usage"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "경쟁 앱과 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "결론",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "함께 읽기",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OvertChat은 내 모델 서버에 연결하는, 데스크톱·휴대전화 앱이 있는 자체 호스팅 웹 채팅입니다."
          },
          {
            type: "plain-terms",
            text: "계속 켜 두는 컴퓨터에 한 번 설치하면 각자 자기 기기로 로그인합니다."
          }
        ],
        items: [
          "강점: Parakeet과 Kokoro를 내장한 실시간 음성, 답변 끼어들기 포함.",
          "최근 업데이트: 서버 릴리스 0.41.0(2026년 12월 26일).",
          "모델: 내 로컬 서버 또는 클라우드 제공업체. OvertChat 자체는 모델이 아닙니다.",
          "라이선스: 저장소 기준 MIT이며, 함께 제공되는 타사 소프트웨어와 모델은 각자의 라이선스를 따릅니다.",
          "데이터: 프로젝트 설명에 따르면 계정, 대화, 파일은 내 서버의 SQLite 데이터베이스에 저장됩니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 OvertChat을 직접 테스트하지 않았습니다. 이 리뷰는 공식 사이트, 문서, 저장소(2027년 1월 1일 확인)를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "OvertChat 설치 전에",
        content: "**앱을 받기 전에 서버로 쓸 컴퓨터가 있는지 확인하세요.**",
        items: [
          "[앱](https://overtchat.com/downloads/)은 기존 서버가 필요하며 기기에서 모델을 실행하지 않습니다.",
          "켜 둘 컴퓨터, Docker(Mac과 Windows는 Docker Desktop), 설치용 터미널이 필요합니다.",
          "[다운로드 페이지](https://overtchat.com/downloads/)에 따르면 Windows 설치 파일은 서명이 없어 경고하거나 차단될 수 있습니다.",
          "클라우드 모델 제공업체에는 보낸 요청이 전달되므로, 자체 호스팅이라고 모든 대화가 로컬인 것은 아닙니다.",
          "대안: [Open WebUI](/ko/local-llms/open-webui-review), [AnythingLLM](/ko/power-local-llm/anythingllm-review), [Hollama](/ko/power-local-llm/hollama-review)."
        ]
      },
      overview: {
        id: "what-is-overtchat",
        title: "OvertChat란?",
        content: [
          "**이미 실행 중인 모델을 연결하면 모든 화면에서 같은 대화를 씁니다.** 첫 계정이 관리자이며 다른 사람의 계정도 추가할 수 있습니다.",
          "채팅 옆 문서와 차트, 프로젝트, 기억, MCP 서버, 내 컴퓨터의 도구와 자격 증명으로 코딩 에이전트를 조작하는 연결 기능도 소개합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**서버는 설치 페이지의 명령 한 줄로 설치하고 앱은 따로 받습니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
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
        note: "서버 0.41.0, 데스크톱 앱 0.20.0, 휴대전화 앱 1.33.0은 모두 2026년 12월 26일자입니다([릴리스](https://github.com/yoloyash/overtchat/releases)). 설치 스크립트는 웹의 코드를 터미널에서 실행하므로, 신경 쓰이면 먼저 내용을 읽어 보십시오."
      },
      setup: {
        id: "setup",
        title: "OvertChat 설치 방법",
        content: [
          "**순서는 [설치 페이지](https://overtchat.com/setup/)를 따릅니다.**"
        ],
        numberedItems: [
          "서버로 쓸 컴퓨터에서 Docker Desktop을 실행합니다(Mac과 Windows). Linux에서는 설치 과정에서 Docker를 설치할 수 있습니다.",
          "Linux 또는 macOS: `curl -fsSL https://overtchat.com/install | sh`. Windows 11은 일반 사용자 PowerShell에서 `irm https://overtchat.com/install.ps1 | iex`.",
          "접속 방식을 고릅니다. 이 컴퓨터만, 가정 네트워크, 또는 OvertChat Cloud(베타), Tailscale, 자체 HTTPS 주소를 통한 원격 접속.",
          "마지막에 표시되는 주소를 열고 첫 계정(관리자)을 만듭니다.",
          "로컬 모델 엔드포인트나 클라우드 제공업체를 추가합니다.",
          "원하면 데스크톱이나 휴대전화 앱을 설치하고 같은 서버 주소를 입력해 로그인합니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "요구 사항과 제한",
        content: [
          "**필요한 하드웨어는 주로 연결하는 모델에 달려 있습니다.**"
        ],
        items: [
          "서버: Linux x64 또는 ARM64, Apple Silicon·Intel Mac, Windows 11 x64 PC.",
          "음성은 CPU로도 동작하며, NVIDIA GPU에서는 음성 계층이 VRAM 8GB 미만에 들어간다고 합니다.",
          "[운영 가이드](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md)는 Kokoro에 약 3–4GB VRAM을 예상합니다.",
          "Windows에서 코딩 에이전트를 연결하려면 Node.js 22 이상도 필요합니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**OvertChat에는 채팅 모델이 포함되지 않으며, 내가 운영하는 모델 서버나 클라우드 제공업체에 연결합니다.**"
        ],
        items: [
          "프로젝트가 밝힌 로컬 서버: Ollama, vLLM, llama.cpp, SGLang, LM Studio 및 모든 OpenAI 호환 서버.",
          "주소는 앱 컨테이너에서 접근할 수 있어야 합니다. 같은 컴퓨터라면 [운영 가이드](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md)는 `localhost` 대신 `host.docker.internal`을 사용합니다.",
          "음성은 내장된 Parakeet과 Kokoro를 CPU 또는 NVIDIA GPU에서 사용하며, Apple Silicon에서는 네이티브 가속을 지원합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**실시간 음성이 대표 기능이며, 목록은 프로젝트 공식 페이지를 따릅니다.**"
        ],
        items: [
          "**실시간 음성:** Parakeet과 Kokoro 포함, 답변 중간에 끼어들 수 있음.",
          "**웹 검색:** SearXNG 또는 Brave, 출처 표시.",
          "**Python 샌드박스:** 첨부 파일을 오프라인으로 처리.",
          "**파일:** PDF, Word, Excel, CSV와 이미지, 기억.",
          "**계정:** 여러 사람이 사용하며, 공개 주소용 중계는 선택."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        items: [
          "음성으로 질문하고 답변을 끊어 방향을 바꿉니다.",
          "스프레드시트를 첨부하고 선택 사항인 오프라인 Python 샌드박스로 분석합니다.",
          "내장 SearXNG로 웹을 검색하고 출처가 달린 답을 받습니다.",
          "도구를 지원하는 모델에 차트, 표, 양식 형태의 답을 요청합니다.",
          "답변 생성 중 탭을 닫았다가 나중에 돌아옵니다. 서버가 계속 생성합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**호스트의 모델에 `localhost`를 사용.** 컨테이너 안에서는 컨테이너 자신을 가리키므로 `host.docker.internal`이나 IP 주소를 쓰십시오.",
          "**localhost 밖에서 마이크가 작동하지 않음.** 운영 가이드에 따르면 HTTPS가 필요합니다.",
          "**WebSocket을 지원하지 않는 리버스 프록시.** 가이드는 업그레이드를 허용하라고 안내합니다.",
          "**이전 버전으로 되돌리기.** 데이터베이스 마이그레이션은 한 방향이므로 `overtchat update` 전에 백업하십시오.",
          "**Ubuntu 24.04에서 AppImage 사용.** 다운로드 페이지는 .deb를 권장합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**[개인정보 처리방침](https://overtchat.com/privacy/)에 따르면 발행자는 호스팅 채팅 서비스를 운영하지 않으며 대화는 사용하는 서버에 있습니다.** 클라우드 제공업체로 보낸 요청은 해당 업체의 정책을 따릅니다.",
          "휴대전화 앱은 Sentry에 오류 보고를 보낼 수 있고 서버 주소가 포함될 수 있으며, 선택형 알림은 Expo와 Apple 또는 Google을 거칩니다. 선택형 OvertChat Cloud는 Google 로그인 기반의 작은 계정 기록을 보관하고, 개발사가 읽을 수 없다고 하는 암호화 트래픽을 중계합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 개발사의 설명입니다. 개인정보 처리방침에는 앱에 사용 분석이나 광고 SDK가 없다는 내용도 있습니다."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 앱과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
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
        note: "선택하기 전에 각 프로젝트의 현재 라이선스와 기능을 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "OvertChat은 무료인가요?",
            a: "소프트웨어는 MIT 라이선스입니다. OvertChat Cloud는 제한이 있는 무료 베타라고 설명됩니다. 장비와 클라우드 업체 비용은 별도입니다."
          },
          {
            q: "인터넷 없이 쓸 수 있나요?",
            a: "로컬 모델과 포함된 서비스는 서버에서 동작합니다. 웹 검색, 클라우드 업체, 업데이트 확인, 알림은 연결이 필요합니다."
          },
          {
            q: "어떤 모델 서버를 지원하나요?",
            a: "Ollama, vLLM, llama.cpp, SGLang, LM Studio와 OpenAI 호환 서버를 소개합니다."
          },
          {
            q: "iPhone 앱이 있나요?",
            a: "네, App Store에 있고 Android 앱은 Google Play나 APK로 제공됩니다. 둘 다 내 서버에 연결합니다."
          },
          {
            q: "OvertChat은 안전합니까?",
            a: "설치 방식과 이용하는 제공업체에 따라 다릅니다. 대화는 내 서버에 저장되지만 클라우드 제공업체에는 보낸 내용이 전달되며, 공개 주소에는 강력한 비밀번호가 필요합니다. [운영 가이드](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md)는 2단계 인증을 권장하고, Host Connector 토큰이 있으면 서버가 해당 컴퓨터에서 프로세스를 실행할 수 있다고 밝히므로 비밀로 보관하십시오."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "OvertChat은 활발히 개발되는 MIT 라이선스 채팅 서버로, 클라이언트 지원이 드물게 폭넓습니다. 이미 모델을 운영하고 Docker에 익숙한 가정과 소규모 팀에 맞습니다. 기기에서 직접 모델을 돌리는 앱이나 서명된 Windows 설치 파일이 필요하면 다른 선택지를 찾으세요."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[OvertChat 웹사이트](https://overtchat.com/), [다운로드](https://overtchat.com/downloads/), [설치](https://overtchat.com/setup/)(2027년 1월 1일 확인).",
          "[개인정보 처리방침](https://overtchat.com/privacy/)(2026년 12월 27일 갱신, 2027년 1월 1일 확인).",
          "[저장소](https://github.com/yoloyash/overtchat), [운영 가이드](https://github.com/yoloyash/overtchat/blob/main/docs/deploy.md), [릴리스](https://github.com/yoloyash/overtchat/releases)(2027년 1월 1일 확인)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[Open WebUI 리뷰](/ko/local-llms/open-webui-review) — 자체 호스팅 채팅 화면.",
          "[AnythingLLM 리뷰](/ko/power-local-llm/anythingllm-review) — 문서 채팅.",
          "[Hollama 리뷰](/ko/power-local-llm/hollama-review) — 소형 채팅 화면.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
