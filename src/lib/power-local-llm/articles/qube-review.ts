// Qube Review: desktop local AI assistant with a document Library and cited answers
// Slug: qube-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/dagaza/Qube (README, LICENSE, CHANGELOG.md, docs/user/*,
// docs/privacy-policy.md, release v1.5.0), qubeapp.eu (pricing, privacy, terms, about, contact). Fact file: docs/name-search-facts/qube.md

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://www.qubeapp.eu/",
    nugget: {
      angle: "answers from your own documents with numbered citations, on your computer",
      fact: "Qube answers from documents in its Library with numbered citations, using models on your computer through its built-in engine.",
      sourceUrl: "https://github.com/dagaza/Qube",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "RAG & Document Chat",
    title: "Qube Review: Local AI That Cites Your Own Documents",
    seoTitle: "Qube Review: Local AI That Cites Your Own Documents",
    intro: "Qube is a desktop assistant for Windows, macOS and Linux that runs models on your computer and answers from your documents with numbered citations. It is MIT-licensed, the publisher describes itself as EU-based, and the latest release is [v1.6.1](https://github.com/dagaza/Qube/releases/tag/v1.6.1) of 30 December 2026.",
    metaDescription: "Qube is a free desktop AI app that answers from your own documents with numbered citations, using local models. Version 1.6.1: needs and setup.",
    twitterDescription: "Qube is a free desktop AI app that answers from your own documents with numbered citations, using local models. Version 1.6.1: needs and setup.",
    audience: "People who want a desktop app for chatting with their own documents on their own hardware, and need to know the memory requirement and network behaviour.",
    readTime: "6 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "qube review",
    targetKeywords: [
      "qube review",
      "qube ai app",
      "qube local ai",
      "qube github",
      "dagaza qube",
      "qube document chat"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Qube is a free, open-source desktop app for local AI chat that can search your own documents and cite the passages it used.** It runs models with its own engine, or connects to a server such as Ollama or LM Studio.",
    quickAnswerTop: {
      en: {
        question: "What is Qube and what does it need?",
        answer: "A native desktop assistant with a built-in model engine, a document Library and editable memory. It can also use LM Studio or Ollama. The [system requirements](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md) list 16 GB of RAM as the minimum and 20 GB as recommended.",
        bullets: [
          "The GPU is optional; Windows and Linux have CPU, Vulkan and CUDA builds.",
          "The Library takes PDF, EPUB, TXT and Markdown files.",
          "Web search and online sources are used when you switch them on or ask for them."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install Qube",
        anchor: "before-you-install"
      },
      {
        label: "What Is Qube?",
        anchor: "what-is-qube"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Set It Up",
        anchor: "setup"
      },
      {
        label: "Features: Library, Memory and Live Sources",
        anchor: "how-it-works"
      },
      {
        label: "How to Use It",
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
        label: "Who It Suits and Who Should Skip It",
        anchor: "who-should-use"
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
            text: "Qube is a desktop assistant that runs a language model on your computer and can answer from your own files."
          },
          {
            type: "plain-terms",
            text: "You add documents to its Library and ask questions; the answer carries numbers that point back to the passages used."
          }
        ],
        items: [
          "Price: the app is free; a Pro licence is offered as pay what you want, suggested at €19.",
          "Memory: 16 GB of RAM minimum, 20 GB recommended.",
          "Licence: MIT.",
          "Release: version 1.6.1 is dated 30 December 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not tested Qube hands-on; this review is based on published sources."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Qube",
        content: "**Check these points before you download, because the app, its models and its builds differ by computer.**",
        items: [
          "Memory: the [system requirements](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md) give 16 GB of RAM as the minimum. They suggest a small model at that size.",
          "Disk space: plan about 2 GB for the app and voice models, plus each chat model; the project gives about 2 GB to more than 40 GB per model.",
          "Builds: on Windows and Linux choose one of CPU, Vulkan (AMD or Intel graphics) or CUDA (NVIDIA). On macOS the README says the disk image is unsigned, so Gatekeeper asks you to allow it.",
          "Network: the [privacy policy](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md) lists update checks, model downloads, web search, online sources and licence checks as connections the app may make. It also connects to an external model server if you configure one.",
          "Pro: the [pricing page](https://www.qubeapp.eu/pricing) lists precision document indexing and reranking under Pro, and also says paid-tier gating is not active yet. That can change."
        ]
      },
      overview: {
        id: "what-is-qube",
        title: "What Is Qube?",
        content: [
          "**Qube is a Python and Qt desktop application that stores chat, documents and memory on your computer.** You can run GGUF models with its own engine, or connect an external server such as LM Studio, Ollama or vLLM on your network or the internet; text sent to that server leaves the app, as the [privacy policy](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md) describes.",
          "It is a desktop program for one computer. The documentation describes no Docker image, server mode for several users or mobile app."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Installers come from GitHub Releases, with package manager options on each desktop system.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Windows",
            "How to get it": "`winget install -e --id dagaza.Qube` or `choco install qube` (CPU build; GPU builds have their own IDs)"
          },
          {
            Option: "macOS",
            "How to get it": "`brew tap dagaza/qube`, then `brew install --cask qube`"
          },
          {
            Option: "Linux",
            "How to get it": "AppImage, `.deb`, `.rpm` or `.tar.gz` from [GitHub Releases](https://github.com/dagaza/Qube/releases)"
          },
          {
            Option: "Website",
            "How to get it": "[qubeapp.eu](https://www.qubeapp.eu/)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[App privacy policy](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md) and [website privacy notice](https://www.qubeapp.eu/privacy)"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub](https://github.com/dagaza/Qube)"
          }
        ],
        note: "The README lists Windows 10 or newer, macOS 12 or newer and Linux on amd64."
      },
      setup: {
        id: "setup",
        title: "Set It Up",
        content: [
          "**Pick the engine first, then add documents.** The steps follow the user guide."
        ],
        numberedItems: [
          "Open Settings → AI & Models and choose Internal Engine or External Server.",
          "For the internal engine, load a GGUF file in the Model Manager.",
          "Import PDF, EPUB, TXT or Markdown files into the Library.",
          "Ask with `@library` to answer from your documents."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "Features: Library, Memory and Live Sources",
        content: [
          "**The project describes these features.**"
        ],
        items: [
          "**Library with citations.** Documents are parsed and indexed on your computer, and replies number the source passages.",
          "**Memory Manager.** Facts that Qube keeps about you can be edited, flagged or deleted.",
          "**Live Sources.** 58+ adapters for scientific papers, SEC filings, US case law and other sources, plus multi-step research reports.",
          "**Model Manager.** Search Hugging Face and download GGUF files inside the app.",
          "**New in 1.6.** External servers on your network or the internet (Ollama, LM Studio, vLLM, llama.cpp, SGLang, LiteLLM; Azure OpenAI marked untested), voice off by default, and logs that no longer hold chat text, per the [changelog](https://github.com/dagaza/Qube/blob/main/CHANGELOG.md).",
          "**Voice.** Speech input and spoken replies are optional."
        ]
      },
      usage: {
        id: "usage",
        title: "How to Use It",
        items: [
          "`@library` answers from your documents with numbered citations.",
          "`@research` runs a multi-step research report; `@internet` searches the web.",
          "`@finance` and `@legal` route a question to the matching live sources."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "On Windows and Linux, install only one build variant: CPU, Vulkan or CUDA.",
          "On a 16 GB machine, start with a small model such as Nemotron 3 Nano 4B.",
          "macOS blocks the unsigned disk image: System Settings → Privacy & Security → Open Anyway, if you trust the download.",
          "The AppImage needs FUSE; without it, set `APPIMAGE_EXTRACT_AND_RUN=1`.",
          "After updating to 1.6: choose Ollama again, re-enter Knowledge API keys, clear old logs in Settings → Diagnostics and the debug logs in Settings → Privacy & data (old logs hold chat text) and, on Windows, make a new backup."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The maker says the app sends no telemetry to the vendor, and the built-in engine runs models on your computer.** No account is needed for the core features.",
          "Web search uses DuckDuckGo and Wikipedia by default, or your own SearXNG server. When you search or use an online source, your query goes to that service. If you connect an external server, which may be on the internet, it receives your messages, the chat so far, attached text, Library passages, memories, custom instructions and web results; per the policy of 28 December 2026, Qube asks before the first message to a non-local server."
        ],
        callouts: [
          {
            type: "note",
            text: "These are statements by the project, not audit results. The changelog also notes that smaller models can still make up an answer when a remembered fact is missing."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who It Suits and Who Should Skip It",
        items: [
          "**Suits:** someone who wants to question their own PDFs and notes in a desktop app.",
          "**Suits:** users of LM Studio or Ollama who want documents and memory on top.",
          "**Suits:** people who want to read and change the source code.",
          "**Skip:** a computer with less than 16 GB of RAM.",
          "**Skip:** if you need a shared web server for a team.",
          "**Skip:** if you need a phone app."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "License",
          "Choose it when"
        ],
        rows: [
          {
            App: "[Jan](/power-local-llm/jan-review)",
            Platforms: "Mac, Windows, Linux",
            License: "Apache 2.0 (variant)",
            "Choose it when": "you mainly want offline chat with downloaded models"
          },
          {
            App: "[AnythingLLM](/power-local-llm/anythingllm-review)",
            Platforms: "Mac, Windows, Linux, Web",
            License: "MIT",
            "Choose it when": "you want document workspaces, also as a web or Docker setup"
          },
          {
            App: "[LM Studio](/power-local-llm/lm-studio-review)",
            Platforms: "Mac, Windows, Linux",
            License: "Proprietary",
            "Choose it when": "you want to browse and serve models first"
          }
        ],
        note: "These apps overlap with Qube in different ways."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Qube free?",
            a: "The app is free and MIT-licensed. The pricing page offers Pro as a one-time licence at a price you choose, with €19 suggested."
          },
          {
            q: "Does Qube work offline?",
            a: "With the built-in engine, chat and the Library run on your computer once the models are downloaded. Web search, online sources, update checks and an external server need a connection."
          },
          {
            q: "Can I use Ollama or LM Studio?",
            a: "Yes. Both are documented as external backends, chosen under Settings, AI & Models."
          },
          {
            q: "Which file types does the Library read?",
            a: "The user guide names PDF, EPUB, TXT and Markdown."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Qube is an actively developed desktop app that combines local models, cited document search and editable memory. Check your RAM first, pick the build for your graphics card and treat the online features as opt-in connections."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Repository and README](https://github.com/dagaza/Qube), checked 1 January 2027.",
          "[Release v1.6.1](https://github.com/dagaza/Qube/releases/tag/v1.6.1) and [changelog](https://github.com/dagaza/Qube/blob/main/CHANGELOG.md).",
          "[System requirements](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md).",
          "[App privacy policy](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md) and [website privacy notice](https://www.qubeapp.eu/privacy).",
          "[Pricing](https://www.qubeapp.eu/pricing) and [terms](https://www.qubeapp.eu/terms)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Jan](/power-local-llm/jan-review) — an offline chat app.",
          "[AnythingLLM](/power-local-llm/anythingllm-review) — document chat with workspaces.",
          "[LM Studio](/power-local-llm/lm-studio-review) — a model runner with a chat window.",
          "[Local AI Directory](/directory) — more local AI apps."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Qube Review: Local AI That Cites Your Own Documents",
      description: "Qube is a free desktop AI app that answers from your own documents with numbered citations, using local models. Version 1.6.1: needs and setup.",
      url: "https://www.promptquorum.com/power-local-llm/qube-review",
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
      about: [
        {
          "@type": "Thing",
          name: "Qube"
        },
        {
          "@type": "Thing",
          name: "Local AI assistant"
        },
        {
          "@type": "Thing",
          name: "Document chat"
        },
        {
          "@type": "Thing",
          name: "Retrieval-augmented generation"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/qube-review"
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
          name: "Qube Review",
          item: "https://www.promptquorum.com/power-local-llm/qube-review"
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
    theme: "RAG & Document Chat",
    title: "Qube Review: Lokale KI, die Ihre Dokumente zitiert",
    seoTitle: "Qube Review: Lokale KI, die Ihre Dokumente zitiert",
    intro: "Qube ist ein Desktop-Assistent für Windows, macOS und Linux, der Modelle auf Ihrem Computer ausführt und aus Ihren Dokumenten mit nummerierten Quellenangaben antwortet. Die Software steht unter MIT-Lizenz, der Herausgeber bezeichnet sich als EU-basiert, und das neueste Release ist [v1.6.1](https://github.com/dagaza/Qube/releases/tag/v1.6.1) vom 30. Dezember 2026.",
    metaDescription: "Qube: kostenlose Desktop-KI-App, die aus Ihren Dokumenten mit nummerierten Quellen antwortet, mit lokalen Modellen. Version 1.6.1 und Einrichtung.",
    twitterDescription: "Qube: kostenlose Desktop-KI-App, die aus Ihren Dokumenten mit nummerierten Quellen antwortet, mit lokalen Modellen. Version 1.6.1 und Einrichtung.",
    audience: "Alle, die auf eigener Hardware mit eigenen Dokumenten arbeiten wollen und Speicherbedarf und Netzverhalten kennen müssen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Qube Test",
    targetKeywords: [
      "qube test",
      "qube ki app",
      "qube lokale ki",
      "qube github",
      "dagaza qube",
      "qube dokumentenchat"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Qube ist eine kostenlose Open-Source-Desktop-App für lokale KI, die Ihre Dokumente durchsuchen und die verwendeten Stellen zitieren kann.** Modelle laufen mit der eigenen Engine, oder Qube verbindet sich mit einem Server wie Ollama oder LM Studio.",
    quickAnswerTop: {
      de: {
        question: "Was ist Qube und was braucht es?",
        answer: "Ein nativer Desktop-Assistent mit eingebauter Modell-Engine, Dokumentenbibliothek und bearbeitbarem Gedächtnis. LM Studio oder Ollama lassen sich ebenfalls nutzen. Die [Systemanforderungen](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md) nennen 16 GB RAM als Minimum und 20 GB als Empfehlung.",
        bullets: [
          "Eine Grafikkarte ist optional; für Windows und Linux gibt es CPU-, Vulkan- und CUDA-Builds.",
          "Die Bibliothek liest PDF-, EPUB-, TXT- und Markdown-Dateien.",
          "Websuche und Onlinequellen werden genutzt, wenn Sie sie einschalten oder anfordern."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie Qube installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Qube?",
        anchor: "what-is-qube"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Einrichtung",
        anchor: "setup"
      },
      {
        label: "Funktionen: Bibliothek, Gedächtnis und Live Sources",
        anchor: "how-it-works"
      },
      {
        label: "So nutzen Sie es",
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
        label: "Für wen es passt und für wen nicht",
        anchor: "who-should-use"
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufig gestellte Fragen",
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
        label: "Weiterführende Artikel",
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
            text: "Qube ist ein Desktop-Assistent, der ein Sprachmodell auf Ihrem Computer ausführt und aus Ihren eigenen Dateien antworten kann."
          },
          {
            type: "plain-terms",
            text: "Sie legen Dokumente in die Bibliothek und stellen Fragen; die Antwort trägt Nummern, die auf die verwendeten Stellen verweisen."
          }
        ],
        items: [
          "Preis: Die App ist kostenlos; eine Pro-Lizenz gibt es zum selbst gewählten Preis, vorgeschlagen sind 19 €.",
          "Speicher: mindestens 16 GB RAM, empfohlen 20 GB.",
          "Lizenz: MIT.",
          "Release: Version 1.6.1 ist vom 30. Dezember 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Qube nicht selbst getestet; diese Rezension beruht auf veröffentlichten Quellen."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Qube installieren",
        content: "**Prüfen Sie diese Punkte vor dem Download, denn App, Modelle und Builds hängen von Ihrem Computer ab.**",
        items: [
          "Arbeitsspeicher: Die [Systemanforderungen](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md) nennen 16 GB RAM als Minimum. Für diese Größe wird ein kleines Modell empfohlen.",
          "Speicherplatz: Rechnen Sie mit etwa 2 GB für App und Stimmmodelle, dazu jedes Chatmodell; das Projekt nennt etwa 2 GB bis über 40 GB je Modell.",
          "Builds: Unter Windows und Linux wählen Sie CPU, Vulkan (AMD- oder Intel-Grafik) oder CUDA (NVIDIA). Unter macOS ist das Disk-Image laut README nicht signiert, daher müssen Sie es in Gatekeeper freigeben.",
          "Netzwerk: Die [Datenschutzerklärung](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md) nennt Update-Prüfungen, Modelldownloads, Websuche, Onlinequellen und Lizenzprüfungen als mögliche Verbindungen. Dazu kommt ein externer Modellserver, falls Sie einen einrichten.",
          "Pro: Die [Preisseite](https://www.qubeapp.eu/pricing) führt präzise Dokumentindexierung und Reranking unter Pro und schreibt zugleich, dass die Sperre für Bezahlstufen noch nicht aktiv ist. Das kann sich ändern."
        ]
      },
      overview: {
        id: "what-is-qube",
        title: "Was ist Qube?",
        content: [
          "**Qube ist eine Desktop-Anwendung auf Basis von Python und Qt, die Chat, Dokumente und Gedächtnis auf Ihrem Computer speichert.** Sie können GGUF-Modelle mit der eigenen Engine ausführen oder einen externen Server wie LM Studio, Ollama oder vLLM im Netzwerk oder Internet verbinden; an diesen Server gesendeter Text verlässt die App, wie die [Datenschutzerklärung](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md) beschreibt.",
          "Es ist ein Desktop-Programm für einen Computer. Die Dokumentation beschreibt weder ein Docker-Image noch einen Mehrbenutzerserver oder eine Mobil-App."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Die Installer liegen auf GitHub Releases, dazu gibt es Paketmanager für jedes Desktopsystem.**"
        ],
        columns: [
          "Option",
          "Bezug"
        ],
        rows: [
          {
            Option: "Windows",
            Bezug: "`winget install -e --id dagaza.Qube` oder `choco install qube` (CPU-Build; GPU-Builds haben eigene IDs)"
          },
          {
            Option: "macOS",
            Bezug: "`brew tap dagaza/qube`, danach `brew install --cask qube`"
          },
          {
            Option: "Linux",
            Bezug: "AppImage, `.deb`, `.rpm` oder `.tar.gz` von [GitHub Releases](https://github.com/dagaza/Qube/releases)"
          },
          {
            Option: "Website",
            Bezug: "[qubeapp.eu](https://www.qubeapp.eu/)"
          },
          {
            Option: "Datenschutzerklärung",
            Bezug: "[Datenschutzerklärung der App](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md) und [Datenschutzhinweis der Website](https://www.qubeapp.eu/privacy)"
          },
          {
            Option: "Quellcode",
            Bezug: "[GitHub](https://github.com/dagaza/Qube)"
          }
        ],
        note: "Die README nennt Windows 10 oder neuer, macOS 12 oder neuer und Linux auf amd64."
      },
      setup: {
        id: "setup",
        title: "Einrichtung",
        content: [
          "**Wählen Sie zuerst die Engine, dann fügen Sie Dokumente hinzu.** Die Schritte folgen dem Benutzerhandbuch."
        ],
        numberedItems: [
          "Einstellungen → AI & Models öffnen und „Internal Engine“ oder „External Server“ wählen.",
          "Für die interne Engine im Model Manager eine GGUF-Datei laden.",
          "PDF-, EPUB-, TXT- oder Markdown-Dateien in die Bibliothek importieren.",
          "Mit `@library` fragen, damit aus Ihren Dokumenten geantwortet wird."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "Funktionen: Bibliothek, Gedächtnis und Live Sources",
        content: [
          "**Diese Funktionen beschreibt das Projekt.**"
        ],
        items: [
          "**Bibliothek mit Quellenangaben.** Dokumente werden auf Ihrem Computer gelesen und indexiert, Antworten nummerieren die Fundstellen.",
          "**Memory Manager.** Fakten, die Qube über Sie speichert, lassen sich bearbeiten, markieren oder löschen.",
          "**Live Sources.** 58+ Adapter für Fachartikel, SEC-Berichte, US-Rechtsprechung und weitere Quellen sowie mehrstufige Rechercheberichte.",
          "**Model Manager.** Hugging Face durchsuchen und GGUF-Dateien in der App laden.",
          "**Neu in 1.6.** Externe Server im Netzwerk oder Internet (Ollama, LM Studio, vLLM, llama.cpp, SGLang, LiteLLM; Azure OpenAI als ungetestet gekennzeichnet), Sprache standardmäßig aus und Logs ohne Chattext, laut [Änderungsprotokoll](https://github.com/dagaza/Qube/blob/main/CHANGELOG.md).",
          "**Sprache.** Spracheingabe und gesprochene Antworten sind optional."
        ]
      },
      usage: {
        id: "usage",
        title: "So nutzen Sie es",
        items: [
          "`@library` antwortet aus Ihren Dokumenten mit nummerierten Quellen.",
          "`@research` erstellt einen mehrstufigen Recherchebericht; `@internet` durchsucht das Web.",
          "`@finance` und `@legal` leiten die Frage an passende Online-Quellen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "Unter Windows und Linux nur eine Build-Variante installieren: CPU, Vulkan oder CUDA.",
          "Auf einem 16-GB-Rechner mit einem kleinen Modell wie Nemotron 3 Nano 4B beginnen.",
          "macOS blockiert das nicht signierte Disk-Image: Systemeinstellungen → Datenschutz & Sicherheit → „Dennoch öffnen“, wenn Sie dem Download trauen.",
          "Das AppImage braucht FUSE; ohne FUSE `APPIMAGE_EXTRACT_AND_RUN=1` setzen.",
          "Nach dem Update auf 1.6: Ollama neu auswählen, Knowledge-API-Schlüssel neu eingeben, alte Logs unter Einstellungen → Diagnostics und die Debug-Logs unter Einstellungen → Privacy & data löschen (alte Logs enthalten Chattext) und unter Windows ein neues Backup anlegen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Hersteller sendet die App keine Telemetrie an den Anbieter, und die eingebaute Engine rechnet auf Ihrem Computer.** Für die Kernfunktionen ist kein Konto nötig.",
          "Die Websuche nutzt standardmäßig DuckDuckGo und Wikipedia oder Ihren eigenen SearXNG-Server. Bei einer Suche oder einer Onlinequelle geht Ihre Anfrage an diesen Dienst. Verbinden Sie einen externen Server, auch im Internet, erhält er Ihre Nachrichten, den bisherigen Chat, angehängten Text, Bibliotheksauszüge, Erinnerungen, eigene Anweisungen und Webergebnisse; laut Richtlinie vom 28. Dezember 2026 fragt Qube vor der ersten Nachricht an einen nicht lokalen Server."
        ],
        callouts: [
          {
            type: "note",
            text: "Dies sind Angaben des Projekts, keine Prüfergebnisse. Das Änderungsprotokoll merkt außerdem an, dass kleinere Modelle noch Antworten erfinden können, wenn eine gemerkte Angabe fehlt."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es passt und für wen nicht",
        items: [
          "**Passt:** für alle, die eigene PDFs und Notizen in einer Desktop-App befragen wollen.",
          "**Passt:** für Nutzer von LM Studio oder Ollama, die Dokumente und Gedächtnis ergänzen wollen.",
          "**Passt:** für alle, die den Quellcode lesen und ändern wollen.",
          "**Passt nicht:** bei einem Computer mit weniger als 16 GB RAM.",
          "**Passt nicht:** wenn ein Team einen gemeinsamen Webserver braucht.",
          "**Passt nicht:** wenn Sie eine Smartphone-App brauchen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Lizenz",
          "Wählen, wenn"
        ],
        rows: [
          {
            App: "[Jan](/de/power-local-llm/jan-review)",
            Plattformen: "Mac, Windows, Linux",
            Lizenz: "Apache 2.0 (variant)",
            "Wählen, wenn": "Sie vor allem offline mit geladenen Modellen chatten wollen"
          },
          {
            App: "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            Plattformen: "Mac, Windows, Linux, Web",
            Lizenz: "MIT",
            "Wählen, wenn": "Sie Dokumenten-Arbeitsbereiche wollen, auch als Web- oder Docker-Setup"
          },
          {
            App: "[LM Studio](/de/power-local-llm/lm-studio-review)",
            Plattformen: "Mac, Windows, Linux",
            Lizenz: "Proprietär",
            "Wählen, wenn": "Sie zuerst Modelle stöbern und bereitstellen wollen"
          }
        ],
        note: "Diese Apps überschneiden sich auf verschiedene Weise mit Qube."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ist Qube kostenlos?",
            a: "Die App ist kostenlos und steht unter der MIT-Lizenz. Die Preisseite bietet Pro als einmalige Lizenz zum selbst gewählten Preis an, vorgeschlagen sind 19 €."
          },
          {
            q: "Funktioniert Qube offline?",
            a: "Mit der eingebauten Engine laufen Chat und Bibliothek nach dem Modelldownload auf Ihrem Computer. Websuche, Onlinequellen, Update-Prüfungen und ein externer Server brauchen eine Verbindung."
          },
          {
            q: "Kann ich Ollama oder LM Studio nutzen?",
            a: "Ja. Beide sind als externe Backends dokumentiert und werden in den Einstellungen unter AI & Models gewählt."
          },
          {
            q: "Welche Dateitypen liest die Bibliothek?",
            a: "Die Anleitung nennt PDF, EPUB, TXT und Markdown."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Qube ist eine aktiv entwickelte Desktop-App, die lokale Modelle, Dokumentensuche mit Quellen und bearbeitbares Gedächtnis verbindet. Prüfen Sie zuerst Ihren Arbeitsspeicher, wählen Sie den Build passend zur Grafikkarte und behandeln Sie die Onlinefunktionen als bewusst einzuschaltende Verbindungen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Repository und README](https://github.com/dagaza/Qube), geprüft am 1. Januar 2027.",
          "[Release v1.6.1](https://github.com/dagaza/Qube/releases/tag/v1.6.1) und [Änderungsprotokoll](https://github.com/dagaza/Qube/blob/main/CHANGELOG.md).",
          "[Systemanforderungen](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md).",
          "[Datenschutzerklärung der App](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md) und [Datenschutzhinweis der Website](https://www.qubeapp.eu/privacy).",
          "[Preise](https://www.qubeapp.eu/pricing) und [Nutzungsbedingungen](https://www.qubeapp.eu/terms)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Jan](/de/power-local-llm/jan-review) — eine Offline-Chat-App.",
          "[AnythingLLM](/de/power-local-llm/anythingllm-review) — Dokumentenchat mit Arbeitsbereichen.",
          "[LM Studio](/de/power-local-llm/lm-studio-review) — ein Modell-Runner mit Chatfenster.",
          "[Lokales KI-Verzeichnis](/de/directory) — weitere lokale KI-Apps."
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
    theme: "RAG & Document Chat",
    title: "Análisis de Qube: IA local que cita tus documentos",
    seoTitle: "Análisis de Qube: IA local que cita tus documentos",
    intro: "Qube es un asistente de escritorio para Windows, macOS y Linux que ejecuta modelos en su equipo y responde a partir de sus documentos con citas numeradas. Tiene licencia MIT, el editor se declara con sede en la UE y la última versión es la [v1.6.1](https://github.com/dagaza/Qube/releases/tag/v1.6.1) del 30 de diciembre de 2026.",
    metaDescription: "Qube: app de IA de escritorio gratuita que responde con citas numeradas a partir de tus documentos, con modelos locales. Versión 1.6.1 y ajustes.",
    twitterDescription: "Qube: app de IA de escritorio gratuita que responde con citas numeradas a partir de tus documentos, con modelos locales. Versión 1.6.1 y ajustes.",
    audience: "Personas que quieren conversar con sus propios documentos en su propio equipo y necesitan conocer la memoria requerida y el uso de la red.",
    readTime: "6 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análisis de Qube",
    targetKeywords: [
      "qube análisis",
      "qube ia",
      "qube ia local",
      "qube github",
      "dagaza qube",
      "chat con documentos qube"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Qube es una aplicación de escritorio gratuita y de código abierto para IA local que puede buscar en sus documentos y citar los pasajes usados.** Ejecuta los modelos con su propio motor o se conecta a un servidor como Ollama o LM Studio.",
    quickAnswerTop: {
      es: {
        question: "¿Qué es Qube y qué necesita?",
        answer: "Un asistente de escritorio nativo con motor de modelos integrado, biblioteca de documentos y memoria editable. También puede usar LM Studio u Ollama. Los [requisitos del sistema](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md) indican 16 GB de RAM como mínimo y 20 GB recomendados.",
        bullets: [
          "La tarjeta gráfica es opcional; en Windows y Linux hay versiones CPU, Vulkan y CUDA.",
          "La biblioteca admite archivos PDF, EPUB, TXT y Markdown.",
          "La búsqueda web y las fuentes en línea se usan cuando usted las activa o las pide."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar Qube",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Qube?",
        anchor: "what-is-qube"
      },
      {
        label: "Dónde conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Configuración",
        anchor: "setup"
      },
      {
        label: "Funciones: biblioteca, memoria y Live Sources",
        anchor: "how-it-works"
      },
      {
        label: "Cómo se usa",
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
        label: "Para quién es y para quién no",
        anchor: "who-should-use"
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
            text: "Qube es un asistente de escritorio que ejecuta un modelo de lenguaje en su equipo y puede responder a partir de sus archivos."
          },
          {
            type: "plain-terms",
            text: "Usted añade documentos a la biblioteca y pregunta; la respuesta lleva números que remiten a los pasajes usados."
          }
        ],
        items: [
          "Precio: la aplicación es gratuita; hay una licencia Pro de pago voluntario, con 19 € sugeridos.",
          "Memoria: mínimo 16 GB de RAM, recomendados 20 GB.",
          "Licencia: MIT.",
          "Versión: la 1.6.1 está fechada el 30 de diciembre de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Qube en la práctica; esta reseña se basa en fuentes publicadas."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Qube",
        content: "**Compruebe estos puntos antes de descargar, porque la aplicación, los modelos y las versiones dependen de su equipo.**",
        items: [
          "Memoria: los [requisitos del sistema](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md) indican 16 GB de RAM como mínimo y aconsejan un modelo pequeño con esa cantidad.",
          "Disco: calcule unos 2 GB para la aplicación y los modelos de voz, más cada modelo de chat; el proyecto da entre unos 2 GB y más de 40 GB por modelo.",
          "Versiones: en Windows y Linux elija CPU, Vulkan (gráficos AMD o Intel) o CUDA (NVIDIA). En macOS, según el README, la imagen de disco no está firmada y hay que autorizarla en Gatekeeper.",
          "Red: la [política de privacidad](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md) enumera búsquedas de actualizaciones, descarga de modelos, búsqueda web, fuentes en línea y comprobación de licencias como posibles conexiones. A ello se suma un servidor de modelos externo si lo configuras.",
          "Pro: la [página de precios](https://www.qubeapp.eu/pricing) incluye en Pro la indexación de precisión y la reordenación de resultados, y a la vez dice que el bloqueo de los niveles de pago aún no está activo. Eso puede cambiar."
        ]
      },
      overview: {
        id: "what-is-qube",
        title: "¿Qué es Qube?",
        content: [
          "**Qube es una aplicación de escritorio hecha con Python y Qt que guarda el chat, los documentos y la memoria en tu equipo.** Puedes ejecutar modelos GGUF con su propio motor o conectar un servidor externo como LM Studio, Ollama o vLLM en tu red o en internet; el texto enviado a ese servidor sale de la app, según la [política de privacidad](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md).",
          "Es un programa de escritorio para un solo equipo. La documentación no describe imagen de Docker, servidor para varios usuarios ni aplicación móvil."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Dónde conseguirlo",
        content: [
          "**Los instaladores están en GitHub Releases y hay gestores de paquetes para cada sistema de escritorio.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "`winget install -e --id dagaza.Qube` o `choco install qube` (versión CPU; las de GPU tienen su propio identificador)"
          },
          {
            "Opción": "macOS",
            "Cómo conseguirlo": "`brew tap dagaza/qube` y después `brew install --cask qube`"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirlo": "AppImage, `.deb`, `.rpm` o `.tar.gz` desde [GitHub Releases](https://github.com/dagaza/Qube/releases)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[qubeapp.eu](https://www.qubeapp.eu/)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[Política de la aplicación](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md) y [aviso de privacidad del sitio](https://www.qubeapp.eu/privacy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/dagaza/Qube)"
          }
        ],
        note: "El README indica Windows 10 o posterior, macOS 12 o posterior y Linux amd64."
      },
      setup: {
        id: "setup",
        title: "Configuración",
        content: [
          "**Elige primero el motor y después añade documentos.** Los pasos siguen la guía de usuario."
        ],
        numberedItems: [
          "Abre Ajustes → AI & Models y elige «Internal Engine» o «External Server».",
          "Para el motor interno, carga un archivo GGUF en el Model Manager.",
          "Importa archivos PDF, EPUB, TXT o Markdown a la biblioteca.",
          "Pregunta con `@library` para que responda desde tus documentos."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "Funciones: biblioteca, memoria y Live Sources",
        content: [
          "**El proyecto describe estas funciones.**"
        ],
        items: [
          "**Biblioteca con citas.** Los documentos se leen e indexan en su equipo y las respuestas numeran los pasajes de origen.",
          "**Memory Manager.** Los datos que Qube guarda sobre usted se pueden editar, marcar o borrar.",
          "**Live Sources.** 58+ adaptadores para artículos científicos, informes de la SEC, jurisprudencia de EE. UU. y otras fuentes, además de informes de investigación por pasos.",
          "**Model Manager.** Permite buscar en Hugging Face y descargar archivos GGUF desde la aplicación.",
          "**Novedades de 1.6.** Servidores externos en tu red o en internet (Ollama, LM Studio, vLLM, llama.cpp, SGLang, LiteLLM; Azure OpenAI marcado como no probado), voz desactivada por defecto y registros que ya no guardan texto de chat, según el [registro de cambios](https://github.com/dagaza/Qube/blob/main/CHANGELOG.md).",
          "**Voz.** La entrada por voz y las respuestas habladas son opcionales."
        ]
      },
      usage: {
        id: "usage",
        title: "Cómo se usa",
        items: [
          "`@library` responde desde tus documentos con citas numeradas.",
          "`@research` crea un informe de investigación en varios pasos; `@internet` busca en la web.",
          "`@finance` y `@legal` dirigen la pregunta a las fuentes en línea correspondientes."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "En Windows y Linux instala una sola variante: CPU, Vulkan o CUDA.",
          "En un equipo de 16 GB, empieza con un modelo pequeño como Nemotron 3 Nano 4B.",
          "macOS bloquea la imagen sin firmar: Ajustes del Sistema → Privacidad y seguridad → «Abrir igualmente», si confías en la descarga.",
          "El AppImage necesita FUSE; sin él, define `APPIMAGE_EXTRACT_AND_RUN=1`.",
          "Tras actualizar a 1.6: vuelve a elegir Ollama, reintroduce las claves API de Knowledge, borra los registros antiguos en Ajustes → Diagnostics y los de depuración en Ajustes → Privacy & data (contienen texto de chat) y, en Windows, haz una copia de seguridad nueva."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**El autor afirma que la app no envía telemetría al proveedor y que el motor integrado ejecuta los modelos en tu equipo.** Las funciones básicas no requieren cuenta.",
          "La búsqueda web usa por defecto DuckDuckGo y Wikipedia, o su propio servidor SearXNG. Al buscar o usar una fuente en línea, su consulta llega a ese servicio. Si conectas un servidor externo, que puede estar en internet, recibe tus mensajes, el chat previo, texto adjunto, pasajes de la biblioteca, recuerdos, instrucciones propias y resultados web; según la política del 28 de diciembre de 2026, Qube pregunta antes del primer mensaje a un servidor no local."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del proyecto, no resultados de una auditoría. El registro de cambios advierte además que los modelos pequeños aún pueden inventar una respuesta si falta un dato memorizado."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es y para quién no",
        items: [
          "**Encaja:** con quien quiere preguntar a sus propios PDF y notas en una aplicación de escritorio.",
          "**Encaja:** con usuarios de LM Studio u Ollama que quieren añadir documentos y memoria.",
          "**Encaja:** con quien quiere leer y cambiar el código fuente.",
          "**No encaja:** un equipo con menos de 16 GB de RAM.",
          "**No encaja:** si un grupo necesita un servidor web compartido.",
          "**No encaja:** si necesita una aplicación para el móvil."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Licencia",
          "Elíjala si"
        ],
        rows: [
          {
            App: "[Jan](/es/power-local-llm/jan-review)",
            Plataformas: "Mac, Windows, Linux",
            Licencia: "Apache 2.0 (variant)",
            "Elíjala si": "quiere sobre todo chatear sin conexión con modelos descargados"
          },
          {
            App: "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            Plataformas: "Mac, Windows, Linux, Web",
            Licencia: "MIT",
            "Elíjala si": "quiere espacios de trabajo con documentos, también en web o Docker"
          },
          {
            App: "[LM Studio](/es/power-local-llm/lm-studio-review)",
            Plataformas: "Mac, Windows, Linux",
            Licencia: "Propietaria",
            "Elíjala si": "quiere primero explorar y servir modelos"
          }
        ],
        note: "Estas aplicaciones coinciden con Qube de distintas maneras."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Qube es gratis?",
            a: "La aplicación es gratuita y tiene licencia MIT. La página de precios ofrece Pro como licencia única al precio que usted elija, con 19 € sugeridos."
          },
          {
            q: "¿Funciona sin conexión?",
            a: "Con el motor integrado, el chat y la biblioteca funcionan en tu equipo una vez descargados los modelos. La búsqueda web, las fuentes en línea, las actualizaciones y un servidor externo necesitan conexión."
          },
          {
            q: "¿Puedo usar Ollama o LM Studio?",
            a: "Sí. Ambos figuran como motores externos y se eligen en los ajustes, en AI & Models."
          },
          {
            q: "¿Qué archivos lee la biblioteca?",
            a: "La guía de usuario nombra PDF, EPUB, TXT y Markdown."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Qube es una aplicación de escritorio en desarrollo activo que une modelos locales, búsqueda en documentos con citas y memoria editable. Revise primero su RAM, elija la versión según su tarjeta gráfica y considere las funciones en línea como conexiones que usted decide activar."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Repositorio y README](https://github.com/dagaza/Qube), revisados el 1 de enero de 2027.",
          "[Versión v1.6.1](https://github.com/dagaza/Qube/releases/tag/v1.6.1) y [registro de cambios](https://github.com/dagaza/Qube/blob/main/CHANGELOG.md).",
          "[Requisitos del sistema](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md).",
          "[Política de la aplicación](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md) y [aviso de privacidad del sitio](https://www.qubeapp.eu/privacy).",
          "[Precios](https://www.qubeapp.eu/pricing) y [términos](https://www.qubeapp.eu/terms)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Jan](/es/power-local-llm/jan-review) — una aplicación de chat sin conexión.",
          "[AnythingLLM](/es/power-local-llm/anythingllm-review) — chat con documentos por espacios de trabajo.",
          "[LM Studio](/es/power-local-llm/lm-studio-review) — un ejecutor de modelos con ventana de chat.",
          "[Directorio de IA local](/es/directory) — más aplicaciones de IA local."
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
    theme: "RAG & Document Chat",
    title: "Avis sur Qube : une IA locale qui cite vos documents",
    seoTitle: "Avis sur Qube : une IA locale qui cite vos documents",
    intro: "Qube est un assistant de bureau pour Windows, macOS et Linux qui exécute des modèles sur votre ordinateur et répond à partir de vos documents avec des citations numérotées. Elle est sous licence MIT, l’éditeur se dit basé dans l’UE et la dernière version est la [v1.6.1](https://github.com/dagaza/Qube/releases/tag/v1.6.1) du 30 décembre 2026.",
    metaDescription: "Qube : appli d’IA de bureau gratuite qui répond à partir de vos documents avec des citations numérotées, en local. Version 1.6.1 et installation.",
    twitterDescription: "Qube : appli d’IA de bureau gratuite qui répond à partir de vos documents avec des citations numérotées, en local. Version 1.6.1 et installation.",
    audience: "Les personnes qui veulent interroger leurs propres documents sur leur matériel et doivent connaître la mémoire requise et les accès réseau.",
    readTime: "6 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "test de Qube",
    targetKeywords: [
      "qube test",
      "qube avis",
      "qube ia locale",
      "qube github",
      "dagaza qube",
      "chat documents qube"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Qube est une application de bureau gratuite et open source pour l’IA locale, capable de chercher dans vos documents et de citer les passages utilisés.** Les modèles tournent avec son propre moteur, ou Qube se connecte à un serveur comme Ollama ou LM Studio.",
    quickAnswerTop: {
      fr: {
        question: "Qu’est-ce que Qube et que faut-il ?",
        answer: "Un assistant de bureau natif avec un moteur de modèles intégré, une bibliothèque de documents et une mémoire modifiable. Il peut aussi utiliser LM Studio ou Ollama. La [configuration requise](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md) indique 16 Go de RAM au minimum et 20 Go recommandés.",
        bullets: [
          "La carte graphique est facultative ; Windows et Linux ont des versions CPU, Vulkan et CUDA.",
          "La bibliothèque accepte les fichiers PDF, EPUB, TXT et Markdown.",
          "La recherche web et les sources en ligne servent quand vous les activez ou les demandez."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer Qube",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Qube ?",
        anchor: "what-is-qube"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Configuration",
        anchor: "setup"
      },
      {
        label: "Fonctions : bibliothèque, mémoire et Live Sources",
        anchor: "how-it-works"
      },
      {
        label: "Comment l’utiliser",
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
        label: "Pour qui, et pour qui non",
        anchor: "who-should-use"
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
            text: "Qube est un assistant de bureau qui exécute un modèle de langage sur votre ordinateur et peut répondre à partir de vos fichiers."
          },
          {
            type: "plain-terms",
            text: "Vous ajoutez des documents à la bibliothèque puis vous posez des questions ; la réponse porte des numéros renvoyant aux passages utilisés."
          }
        ],
        items: [
          "Prix : l’application est gratuite ; une licence Pro est à prix libre, avec 19 € suggérés.",
          "Mémoire : 16 Go de RAM au minimum, 20 Go recommandés.",
          "Licence : MIT.",
          "Version : la 1.6.1 est datée du 30 décembre 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé Qube en pratique ; cet article repose sur des sources publiées."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Qube",
        content: "**Vérifiez ces points avant de télécharger, car l’application, les modèles et les versions dépendent de votre ordinateur.**",
        items: [
          "Mémoire : la [configuration requise](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md) indique 16 Go de RAM au minimum et conseille un petit modèle avec cette capacité.",
          "Disque : prévoyez environ 2 Go pour l’application et les modèles vocaux, plus chaque modèle de chat ; le projet donne d’environ 2 Go à plus de 40 Go par modèle.",
          "Versions : sous Windows et Linux, choisissez CPU, Vulkan (graphismes AMD ou Intel) ou CUDA (NVIDIA). Sous macOS, selon le README, l’image disque n’est pas signée et Gatekeeper doit l’autoriser.",
          "Réseau : la [politique de confidentialité](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md) cite la recherche de mises à jour, le téléchargement de modèles, la recherche web, les sources en ligne et la vérification de licence parmi les connexions possibles. S’y ajoute un serveur de modèles externe si vous en configurez un.",
          "Pro : la [page des tarifs](https://www.qubeapp.eu/pricing) range l’indexation de précision et le reclassement dans Pro, et précise que le verrouillage des offres payantes n’est pas encore actif. Cela peut changer."
        ]
      },
      overview: {
        id: "what-is-qube",
        title: "Qu’est-ce que Qube ?",
        content: [
          "**Qube est une application de bureau en Python et Qt qui enregistre le chat, les documents et la mémoire sur votre ordinateur.** Vous pouvez exécuter des modèles GGUF avec son moteur ou relier un serveur externe comme LM Studio, Ollama ou vLLM sur votre réseau ou sur Internet ; le texte envoyé à ce serveur quitte l’application, comme le décrit la [politique de confidentialité](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md).",
          "C’est un programme de bureau pour un seul ordinateur. La documentation ne décrit ni image Docker, ni serveur pour plusieurs utilisateurs, ni application mobile."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Les programmes d’installation sont sur GitHub Releases, avec des gestionnaires de paquets sur chaque système de bureau.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Windows",
            "Comment l’obtenir": "`winget install -e --id dagaza.Qube` ou `choco install qube` (version CPU ; les versions GPU ont leurs propres identifiants)"
          },
          {
            Option: "macOS",
            "Comment l’obtenir": "`brew tap dagaza/qube`, puis `brew install --cask qube`"
          },
          {
            Option: "Linux",
            "Comment l’obtenir": "AppImage, `.deb`, `.rpm` ou `.tar.gz` depuis [GitHub Releases](https://github.com/dagaza/Qube/releases)"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[qubeapp.eu](https://www.qubeapp.eu/)"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "[Politique de l’application](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md) et [notice du site](https://www.qubeapp.eu/privacy)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/dagaza/Qube)"
          }
        ],
        note: "Le README indique Windows 10 ou plus récent, macOS 12 ou plus récent et Linux amd64."
      },
      setup: {
        id: "setup",
        title: "Configuration",
        content: [
          "**Choisissez d’abord le moteur, puis ajoutez des documents.** Les étapes suivent le guide d’utilisation."
        ],
        numberedItems: [
          "Ouvrez Réglages → AI & Models et choisissez « Internal Engine » ou « External Server ».",
          "Pour le moteur interne, chargez un fichier GGUF dans le Model Manager.",
          "Importez des fichiers PDF, EPUB, TXT ou Markdown dans la bibliothèque.",
          "Posez la question avec `@library` pour répondre à partir de vos documents."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "Fonctions : bibliothèque, mémoire et Live Sources",
        content: [
          "**Le projet décrit ces fonctions.**"
        ],
        items: [
          "**Bibliothèque avec citations.** Les documents sont lus et indexés sur votre ordinateur et les réponses numérotent les passages sources.",
          "**Memory Manager.** Les informations que Qube retient sur vous peuvent être modifiées, signalées ou supprimées.",
          "**Live Sources.** 58+ connecteurs pour les articles scientifiques, les dépôts auprès de la SEC, la jurisprudence américaine et d’autres sources, avec des rapports de recherche en plusieurs étapes.",
          "**Model Manager.** Recherche sur Hugging Face et téléchargement de fichiers GGUF dans l’application.",
          "**Nouveau en 1.6.** Serveurs externes sur votre réseau ou Internet (Ollama, LM Studio, vLLM, llama.cpp, SGLang, LiteLLM ; Azure OpenAI signalé comme non testé), voix désactivée par défaut et journaux sans texte de chat, selon le [journal des modifications](https://github.com/dagaza/Qube/blob/main/CHANGELOG.md).",
          "**Voix.** La dictée et les réponses parlées sont facultatives."
        ]
      },
      usage: {
        id: "usage",
        title: "Comment l’utiliser",
        items: [
          "`@library` répond à partir de vos documents avec des citations numérotées.",
          "`@research` produit un rapport de recherche en plusieurs étapes ; `@internet` cherche sur le web.",
          "`@finance` et `@legal` dirigent la question vers les sources en ligne adaptées."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "Sous Windows et Linux, n’installez qu’une variante : CPU, Vulkan ou CUDA.",
          "Sur une machine de 16 Go, commencez par un petit modèle comme Nemotron 3 Nano 4B.",
          "macOS bloque l’image disque non signée : Réglages Système → Confidentialité et sécurité → « Ouvrir quand même », si vous faites confiance au téléchargement.",
          "L’AppImage demande FUSE ; sinon, définissez `APPIMAGE_EXTRACT_AND_RUN=1`.",
          "Après la mise à jour en 1.6 : resélectionnez Ollama, ressaisissez les clés API Knowledge, effacez les anciens journaux dans Réglages → Diagnostics et les journaux de débogage dans Réglages → Privacy & data (ils contiennent du texte de chat) et, sous Windows, refaites une sauvegarde."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon l’auteur, l’application n’envoie aucune télémétrie à l’éditeur et le moteur intégré calcule sur votre ordinateur.** Les fonctions de base ne demandent pas de compte.",
          "La recherche web utilise par défaut DuckDuckGo et Wikipédia, ou votre propre serveur SearXNG. Lors d’une recherche ou avec une source en ligne, votre requête part vers ce service. Si vous reliez un serveur externe, éventuellement sur Internet, il reçoit vos messages, la discussion, le texte joint, des passages de la bibliothèque, les souvenirs, vos instructions et les résultats web ; selon la politique du 28 décembre 2026, Qube demande avant le premier message vers un serveur non local."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont des déclarations du projet, pas des résultats d’audit. Le journal des modifications signale aussi que de petits modèles peuvent encore inventer une réponse lorsqu’une information mémorisée manque."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui, et pour qui non",
        items: [
          "**Convient :** à qui veut interroger ses PDF et notes dans une application de bureau.",
          "**Convient :** aux utilisateurs de LM Studio ou d’Ollama qui veulent ajouter documents et mémoire.",
          "**Convient :** à qui veut lire et modifier le code source.",
          "**À éviter :** sur un ordinateur de moins de 16 Go de RAM.",
          "**À éviter :** si une équipe a besoin d’un serveur web partagé.",
          "**À éviter :** s’il vous faut une application sur téléphone."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "App",
          "Plateformes",
          "Licence",
          "À choisir si"
        ],
        rows: [
          {
            App: "[Jan](/fr/power-local-llm/jan-review)",
            Plateformes: "Mac, Windows, Linux",
            Licence: "Apache 2.0 (variant)",
            "À choisir si": "vous voulez surtout discuter hors ligne avec des modèles téléchargés"
          },
          {
            App: "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            Plateformes: "Mac, Windows, Linux, Web",
            Licence: "MIT",
            "À choisir si": "vous voulez des espaces de documents, aussi en version web ou Docker"
          },
          {
            App: "[LM Studio](/fr/power-local-llm/lm-studio-review)",
            Plateformes: "Mac, Windows, Linux",
            Licence: "Propriétaire",
            "À choisir si": "vous voulez d’abord parcourir et servir des modèles"
          }
        ],
        note: "Ces applications recoupent Qube de façons différentes."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Qube est-il gratuit ?",
            a: "L’application est gratuite et sous licence MIT. La page des tarifs propose Pro en licence unique à prix libre, avec 19 € suggérés."
          },
          {
            q: "Fonctionne-t-il hors ligne ?",
            a: "Avec le moteur intégré, le chat et la bibliothèque tournent sur votre ordinateur une fois les modèles téléchargés. La recherche web, les sources en ligne, les mises à jour et un serveur externe demandent une connexion."
          },
          {
            q: "Puis-je utiliser Ollama ou LM Studio ?",
            a: "Oui. Les deux sont documentés comme moteurs externes et se choisissent dans les réglages, sous AI & Models."
          },
          {
            q: "Quels fichiers la bibliothèque lit-elle ?",
            a: "Le guide d’utilisation cite PDF, EPUB, TXT et Markdown."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Qube est une application de bureau activement développée qui réunit modèles locaux, recherche documentaire avec sources et mémoire modifiable. Vérifiez d’abord votre RAM, choisissez la version adaptée à votre carte graphique et considérez les fonctions en ligne comme des connexions à activer en connaissance de cause."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Dépôt et README](https://github.com/dagaza/Qube), consultés le 1er janvier 2027.",
          "[Version v1.6.1](https://github.com/dagaza/Qube/releases/tag/v1.6.1) et [journal des modifications](https://github.com/dagaza/Qube/blob/main/CHANGELOG.md).",
          "[Configuration requise](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md).",
          "[Politique de l’application](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md) et [notice du site](https://www.qubeapp.eu/privacy).",
          "[Tarifs](https://www.qubeapp.eu/pricing) et [conditions](https://www.qubeapp.eu/terms)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Jan](/fr/power-local-llm/jan-review) — une application de chat hors ligne.",
          "[AnythingLLM](/fr/power-local-llm/anythingllm-review) — le chat documentaire par espaces de travail.",
          "[LM Studio](/fr/power-local-llm/lm-studio-review) — un lanceur de modèles avec fenêtre de chat.",
          "[Annuaire de l’IA locale](/fr/directory) — d’autres applications d’IA locale."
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
    theme: "RAG & Document Chat",
    title: "Análise do Qube: IA local que cita seus documentos",
    seoTitle: "Análise do Qube: IA local que cita seus documentos",
    intro: "O Qube é um assistente de desktop para Windows, macOS e Linux que executa modelos no seu computador e responde com base nos seus documentos, com citações numeradas. Tem licença MIT, o editor diz ter sede na UE e a versão mais recente é a [v1.6.1](https://github.com/dagaza/Qube/releases/tag/v1.6.1), de 30 de dezembro de 2026.",
    metaDescription: "Qube: app de IA para desktop gratuito que responde com citações numeradas a partir dos seus documentos, com modelos locais. Versão 1.6.1 e ajustes.",
    twitterDescription: "Qube: app de IA para desktop gratuito que responde com citações numeradas a partir dos seus documentos, com modelos locais. Versão 1.6.1 e ajustes.",
    audience: "Quem quer conversar com os próprios documentos no próprio hardware e precisa saber a memória exigida e o uso da rede.",
    readTime: "6 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise do Qube",
    targetKeywords: [
      "qube análise",
      "qube ia",
      "qube ia local",
      "qube github",
      "dagaza qube",
      "chat com documentos qube"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Qube é um aplicativo de desktop gratuito e de código aberto para IA local, capaz de pesquisar os seus documentos e citar os trechos usados.** Os modelos rodam no motor próprio, ou o Qube se conecta a um servidor como Ollama ou LM Studio.",
    quickAnswerTop: {
      pt: {
        question: "O que é o Qube e o que ele exige?",
        answer: "Um assistente de desktop nativo com motor de modelos embutido, biblioteca de documentos e memória editável. Também pode usar o LM Studio ou o Ollama. Os [requisitos do sistema](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md) indicam 16 GB de RAM como mínimo e 20 GB como recomendado.",
        bullets: [
          "A placa de vídeo é opcional; no Windows e no Linux há versões CPU, Vulkan e CUDA.",
          "A biblioteca aceita arquivos PDF, EPUB, TXT e Markdown.",
          "A busca na web e as fontes on-line são usadas quando você as ativa ou pede."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o Qube",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Qube?",
        anchor: "what-is-qube"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "Configuração",
        anchor: "setup"
      },
      {
        label: "Recursos: biblioteca, memória e Live Sources",
        anchor: "how-it-works"
      },
      {
        label: "Como usar",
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
        label: "Para quem serve e para quem não serve",
        anchor: "who-should-use"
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
            text: "O Qube é um assistente de desktop que executa um modelo de linguagem no seu computador e pode responder com base nos seus arquivos."
          },
          {
            type: "plain-terms",
            text: "Você adiciona documentos à biblioteca e faz perguntas; a resposta traz números que apontam para os trechos usados."
          }
        ],
        items: [
          "Preço: o aplicativo é gratuito; há uma licença Pro de valor livre, com 19 € sugeridos.",
          "Memória: mínimo de 16 GB de RAM, 20 GB recomendados.",
          "Licença: MIT.",
          "Versão: a 1.6.1 é de 30 de dezembro de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o Qube na prática; esta análise se baseia em fontes publicadas."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Qube",
        content: "**Confira estes pontos antes de baixar, porque o aplicativo, os modelos e as versões dependem do seu computador.**",
        items: [
          "Memória: os [requisitos do sistema](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md) indicam 16 GB de RAM como mínimo e aconselham um modelo pequeno nessa faixa.",
          "Disco: reserve cerca de 2 GB para o aplicativo e os modelos de voz, além de cada modelo de chat; o projeto cita de cerca de 2 GB a mais de 40 GB por modelo.",
          "Versões: no Windows e no Linux escolha CPU, Vulkan (gráficos AMD ou Intel) ou CUDA (NVIDIA). No macOS, segundo o README, a imagem de disco não é assinada e precisa ser liberada no Gatekeeper.",
          "Rede: a [política de privacidade](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md) cita verificação de atualizações, download de modelos, busca na web, fontes on-line e validação de licença entre as conexões possíveis. Há ainda um servidor de modelos externo, se você configurar um.",
          "Pro: a [página de preços](https://www.qubeapp.eu/pricing) inclui no Pro a indexação de precisão e a reordenação de resultados e, ao mesmo tempo, informa que o bloqueio dos planos pagos ainda não está ativo. Isso pode mudar."
        ]
      },
      overview: {
        id: "what-is-qube",
        title: "O que é o Qube?",
        content: [
          "**O Qube é um aplicativo de desktop feito em Python e Qt que guarda chat, documentos e memória no seu computador.** Você pode executar modelos GGUF com o motor próprio ou conectar um servidor externo como LM Studio, Ollama ou vLLM na sua rede ou na internet; o texto enviado a esse servidor sai do app, como descreve a [política de privacidade](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md).",
          "É um programa de desktop para um computador. A documentação não descreve imagem Docker, servidor para vários usuários nem aplicativo móvel."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**Os instaladores ficam no GitHub Releases, com gerenciadores de pacotes em cada sistema de desktop.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Windows",
            "Como obter": "`winget install -e --id dagaza.Qube` ou `choco install qube` (versão CPU; as de GPU têm identificadores próprios)"
          },
          {
            "Opção": "macOS",
            "Como obter": "`brew tap dagaza/qube` e depois `brew install --cask qube`"
          },
          {
            "Opção": "Linux",
            "Como obter": "AppImage, `.deb`, `.rpm` ou `.tar.gz` no [GitHub Releases](https://github.com/dagaza/Qube/releases)"
          },
          {
            "Opção": "Site",
            "Como obter": "[qubeapp.eu](https://www.qubeapp.eu/)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[Política do aplicativo](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md) e [aviso de privacidade do site](https://www.qubeapp.eu/privacy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/dagaza/Qube)"
          }
        ],
        note: "O README indica Windows 10 ou mais recente, macOS 12 ou mais recente e Linux amd64."
      },
      setup: {
        id: "setup",
        title: "Configuração",
        content: [
          "**Escolha primeiro o motor e depois adicione documentos.** Os passos seguem o guia do usuário."
        ],
        numberedItems: [
          "Abra Configurações → AI & Models e escolha “Internal Engine” ou “External Server”.",
          "Para o motor interno, carregue um arquivo GGUF no Model Manager.",
          "Importe arquivos PDF, EPUB, TXT ou Markdown para a biblioteca.",
          "Pergunte com `@library` para responder a partir dos seus documentos."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "Recursos: biblioteca, memória e Live Sources",
        content: [
          "**O projeto descreve estes recursos.**"
        ],
        items: [
          "**Biblioteca com citações.** Os documentos são lidos e indexados no seu computador, e as respostas numeram os trechos de origem.",
          "**Memory Manager.** Os fatos que o Qube guarda sobre você podem ser editados, marcados ou apagados.",
          "**Live Sources.** 58+ adaptadores para artigos científicos, documentos da SEC, jurisprudência dos EUA e outras fontes, além de relatórios de pesquisa em várias etapas.",
          "**Model Manager.** Busca no Hugging Face e download de arquivos GGUF dentro do aplicativo.",
          "**Novidades da 1.6.** Servidores externos na sua rede ou na internet (Ollama, LM Studio, vLLM, llama.cpp, SGLang, LiteLLM; Azure OpenAI marcado como não testado), voz desativada por padrão e logs que já não guardam texto de chat, segundo o [registro de alterações](https://github.com/dagaza/Qube/blob/main/CHANGELOG.md).",
          "**Voz.** Entrada por voz e respostas faladas são opcionais."
        ]
      },
      usage: {
        id: "usage",
        title: "Como usar",
        items: [
          "`@library` responde a partir dos seus documentos com citações numeradas.",
          "`@research` gera um relatório de pesquisa em etapas; `@internet` busca na web.",
          "`@finance` e `@legal` encaminham a pergunta às fontes on-line adequadas."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "No Windows e no Linux, instale apenas uma variante: CPU, Vulkan ou CUDA.",
          "Em um computador de 16 GB, comece com um modelo pequeno como o Nemotron 3 Nano 4B.",
          "O macOS bloqueia a imagem sem assinatura: Ajustes do Sistema → Privacidade e Segurança → “Abrir Mesmo Assim”, se você confia no download.",
          "O AppImage precisa de FUSE; sem ele, defina `APPIMAGE_EXTRACT_AND_RUN=1`.",
          "Depois de atualizar para a 1.6: escolha o Ollama de novo, informe novamente as chaves de API do Knowledge, apague os logs antigos em Configurações → Diagnostics e os logs de depuração em Configurações → Privacy & data (eles contêm texto de chat) e, no Windows, faça um novo backup."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo o autor, o app não envia telemetria ao fornecedor e o motor integrado roda os modelos no seu computador.** Os recursos básicos não exigem conta.",
          "A busca na web usa por padrão o DuckDuckGo e a Wikipédia, ou o seu próprio servidor SearXNG. Ao buscar ou usar uma fonte on-line, a consulta vai para esse serviço. Se você conectar um servidor externo, que pode estar na internet, ele recebe suas mensagens, o chat até ali, texto anexado, trechos da biblioteca, memórias, instruções personalizadas e resultados da web; segundo a política de 28 de dezembro de 2026, o Qube pergunta antes da primeira mensagem a um servidor não local."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do projeto, não resultados de auditoria. O registro de alterações também observa que modelos pequenos ainda podem inventar uma resposta quando falta um dado memorizado."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve e para quem não serve",
        items: [
          "**Serve:** para quem quer consultar os próprios PDFs e anotações em um aplicativo de desktop.",
          "**Serve:** para usuários do LM Studio ou do Ollama que querem somar documentos e memória.",
          "**Serve:** para quem quer ler e alterar o código-fonte.",
          "**Não serve:** em um computador com menos de 16 GB de RAM.",
          "**Não serve:** se uma equipe precisa de um servidor web compartilhado.",
          "**Não serve:** se você precisa de um aplicativo para celular."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Licença",
          "Escolha se"
        ],
        rows: [
          {
            App: "[Jan](/pt/power-local-llm/jan-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licença": "Apache 2.0 (variant)",
            "Escolha se": "quiser sobretudo conversar off-line com modelos baixados"
          },
          {
            App: "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            Plataformas: "Mac, Windows, Linux, Web",
            "Licença": "MIT",
            "Escolha se": "quiser espaços de trabalho com documentos, também via web ou Docker"
          },
          {
            App: "[LM Studio](/pt/power-local-llm/lm-studio-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licença": "Proprietária",
            "Escolha se": "quiser primeiro explorar e servir modelos"
          }
        ],
        note: "Esses aplicativos se sobrepõem ao Qube de maneiras diferentes."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Qube é gratuito?",
            a: "O aplicativo é gratuito e tem licença MIT. A página de preços oferece o Pro como licença única de valor livre, com 19 € sugeridos."
          },
          {
            q: "Funciona off-line?",
            a: "Com o motor integrado, o chat e a biblioteca rodam no seu computador depois do download dos modelos. Busca na web, fontes on-line, atualizações e um servidor externo precisam de conexão."
          },
          {
            q: "Posso usar o Ollama ou o LM Studio?",
            a: "Sim. Os dois estão documentados como motores externos e são escolhidos nas configurações, em AI & Models."
          },
          {
            q: "Quais arquivos a biblioteca lê?",
            a: "O guia do usuário cita PDF, EPUB, TXT e Markdown."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Qube é um aplicativo de desktop em desenvolvimento ativo que reúne modelos locais, busca em documentos com fontes e memória editável. Confira primeiro a sua RAM, escolha a versão adequada à placa de vídeo e trate os recursos on-line como conexões que você decide ligar."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Repositório e README](https://github.com/dagaza/Qube), consultados em 1º de janeiro de 2027.",
          "[Versão v1.6.1](https://github.com/dagaza/Qube/releases/tag/v1.6.1) e [registro de alterações](https://github.com/dagaza/Qube/blob/main/CHANGELOG.md).",
          "[Requisitos do sistema](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md).",
          "[Política do aplicativo](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md) e [aviso de privacidade do site](https://www.qubeapp.eu/privacy).",
          "[Preços](https://www.qubeapp.eu/pricing) e [termos](https://www.qubeapp.eu/terms)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Jan](/pt/power-local-llm/jan-review) — um aplicativo de chat off-line.",
          "[AnythingLLM](/pt/power-local-llm/anythingllm-review) — chat com documentos em espaços de trabalho.",
          "[LM Studio](/pt/power-local-llm/lm-studio-review) — um executor de modelos com janela de chat.",
          "[Diretório de IA local](/pt/directory) — mais aplicativos de IA local."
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
    theme: "RAG & Document Chat",
    title: "Qubeレビュー：自分の文書を引用して答えるローカルAI",
    seoTitle: "Qubeレビュー：自分の文書を引用して答えるローカルAI",
    intro: "QubeはWindows、macOS、Linux向けのデスクトップアシスタントです。モデルを自分のPCで動かし、手元の文書をもとに番号付きの出典を示して回答します。MITライセンスで、発行者はEU拠点と説明しています。最新版は2026年12月30日の[v1.6.1](https://github.com/dagaza/Qube/releases/tag/v1.6.1)です。",
    metaDescription: "Qubeは無料のデスクトップAIアプリ。ローカルモデルで自分の文書を読み、番号付きの出典を示して答えます。バージョン1.6.1の要件と導入。",
    twitterDescription: "Qubeは無料のデスクトップAIアプリ。ローカルモデルで自分の文書を読み、番号付きの出典を示して答えます。バージョン1.6.1の要件と導入。",
    audience: "自分のハードウェアで手元の文書に質問したい人で、必要なメモリと通信の内容を知りたい方。",
    readTime: "6分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Qube レビュー",
    targetKeywords: [
      "qube レビュー",
      "qube ai アプリ",
      "qube ローカルai",
      "qube github",
      "dagaza qube",
      "qube 文書チャット"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Qubeは、手元の文書を検索して使った箇所を示せる、無料でオープンソースのローカルAIデスクトップアプリです。**内蔵エンジンでモデルを動かすほか、OllamaやLM Studioなどのサーバーにも接続できます。",
    quickAnswerTop: {
      ja: {
        question: "Qubeとは何で、何が必要ですか。",
        answer: "モデル実行エンジン、文書ライブラリ、編集できるメモリを備えたネイティブのデスクトップアシスタントです。LM StudioやOllamaも利用できます。[システム要件](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md)では最低16GB、推奨20GBのRAMとされています。",
        bullets: [
          "GPUは任意で、WindowsとLinuxにはCPU版、Vulkan版、CUDA版があります。",
          "ライブラリはPDF、EPUB、TXT、Markdownに対応します。",
          "ウェブ検索とオンライン情報源は、有効にするか指示した場合に使われます。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "Qubeをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Qubeとは",
        anchor: "what-is-qube"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "セットアップ",
        anchor: "setup"
      },
      {
        label: "機能：ライブラリ、メモリ、Live Sources",
        anchor: "how-it-works"
      },
      {
        label: "使い方",
        anchor: "usage"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "向いている人・向いていない人",
        anchor: "who-should-use"
      },
      {
        label: "競合と代替候補",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "まとめ",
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
            text: "Qubeは言語モデルを自分のPCで動かし、手元のファイルをもとに回答できるデスクトップアシスタントです。"
          },
          {
            type: "plain-terms",
            text: "ライブラリに文書を追加して質問すると、回答に使った箇所を示す番号が付きます。"
          }
        ],
        items: [
          "価格：アプリは無料です。Proライセンスは任意の金額で、目安は€19です。",
          "メモリ：最低16GB、推奨20GBのRAM。",
          "ライセンス：MIT。",
          "リリース：バージョン1.6.1は2026年12月30日付です。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはQubeを実機で検証していません。このレビューは公開情報に基づいています。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Qubeをインストールする前に",
        content: "**アプリ、モデル、ビルドはPCによって変わるため、ダウンロード前に次の点を確認してください。**",
        items: [
          "メモリ：[システム要件](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md)は最低16GBのRAMを挙げ、この容量では小さなモデルを勧めています。",
          "ディスク：アプリと音声モデルで約2GBに加え、チャットモデルごとの容量が必要です。プロジェクトはモデル1つあたり約2GBから40GB超としています。",
          "ビルド：WindowsとLinuxではCPU版、Vulkan版（AMDまたはIntelのGPU）、CUDA版（NVIDIA）から1つを選びます。READMEによるとmacOSのディスクイメージは未署名のため、Gatekeeperで許可する必要があります。",
          "通信：[プライバシーポリシー](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md)は、更新確認、モデルの取得、ウェブ検索、オンライン情報源、ライセンス確認を接続の例に挙げています。外部のモデルサーバーを設定した場合は、そこにも接続します。",
          "Pro：[料金ページ](https://www.qubeapp.eu/pricing)は高精度の文書インデックスと再ランキングをPro機能としつつ、有料プランの制限はまだ有効ではないと記しています。今後変わる可能性があります。"
        ]
      },
      overview: {
        id: "what-is-qube",
        title: "Qubeとは",
        content: [
          "**QubeはPythonとQtで作られたデスクトップアプリで、チャット、文書、メモリをパソコン内に保存します。** 内蔵エンジンでGGUFモデルを動かすほか、ネットワーク上やインターネット上のLM Studio、Ollama、vLLMなどの外部サーバーも接続できます。[プライバシーポリシー](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md)のとおり、そのサーバーに送る文章はアプリの外に出ます。",
          "1台のPCで使うデスクトップ向けのプログラムです。ドキュメントには、Dockerイメージ、複数人向けサーバー、モバイルアプリの記載はありません。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**インストーラーはGitHub Releasesで配布され、各デスクトップOSでパッケージマネージャーも使えます。**"
        ],
        columns: [
          "項目",
          "入手先"
        ],
        rows: [
          {
            "項目": "Windows",
            "入手先": "`winget install -e --id dagaza.Qube` または `choco install qube`（CPU版。GPU版は別のIDです）"
          },
          {
            "項目": "macOS",
            "入手先": "`brew tap dagaza/qube` の後に `brew install --cask qube`"
          },
          {
            "項目": "Linux",
            "入手先": "[GitHub Releases](https://github.com/dagaza/Qube/releases)のAppImage、`.deb`、`.rpm`、`.tar.gz`"
          },
          {
            "項目": "公式サイト",
            "入手先": "[qubeapp.eu](https://www.qubeapp.eu/)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先": "[アプリのポリシー](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md)と[サイトのプライバシー通知](https://www.qubeapp.eu/privacy)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[GitHub](https://github.com/dagaza/Qube)"
          }
        ],
        note: "READMEはWindows 10以降、macOS 12以降、amd64のLinuxを挙げています。"
      },
      setup: {
        id: "setup",
        title: "セットアップ",
        content: [
          "**まずエンジンを選び、次に文書を追加します。** 手順はユーザーガイドに沿っています。"
        ],
        numberedItems: [
          "「Settings → AI & Models」で「Internal Engine」か「External Server」を選びます。",
          "内蔵エンジンはModel ManagerでGGUFファイルを読み込みます。",
          "PDF、EPUB、TXT、Markdownのファイルをライブラリに取り込みます。",
          "`@library` を付けて質問すると、自分の文書から回答します。"
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "機能：ライブラリ、メモリ、Live Sources",
        content: [
          "**以下はプロジェクトが説明する機能です。**"
        ],
        items: [
          "**出典付きライブラリ。** 文書はPC上で解析・索引化され、回答には参照箇所の番号が付きます。",
          "**Memory Manager。** Qubeが記憶した情報は編集、フラグ付け、削除ができます。",
          "**Live Sources。** 学術論文、SECへの提出書類、米国の判例などに対応する58以上のアダプターと、複数段階の調査レポートがあります。",
          "**Model Manager。** アプリ内でHugging Faceを検索し、GGUFファイルを取得できます。",
          "**1.6の新機能。** ネットワークやインターネット上の外部サーバー（Ollama、LM Studio、vLLM、llama.cpp、SGLang、LiteLLM。Azure OpenAIは未検証と明記）に対応し、音声は標準でオフ、ログにはチャット本文を残しません（[変更履歴](https://github.com/dagaza/Qube/blob/main/CHANGELOG.md)）。",
          "**音声。** 音声入力と読み上げは任意です。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方",
        items: [
          "`@library` は自分の文書から番号付きの出典で答えます。",
          "`@research` は多段階の調査レポート、`@internet` はウェブ検索です。",
          "`@finance` と `@legal` は対応するオンライン情報源に質問を回します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "WindowsとLinuxでは、CPU・Vulkan・CUDAのうち1つの版だけを入れます。",
          "16 GBのマシンでは、Nemotron 3 Nano 4Bのような小さいモデルから始めます。",
          "macOSが未署名のディスクイメージを止める：ダウンロードを信頼できる場合は「システム設定」→「プライバシーとセキュリティ」→「このまま開く」。",
          "AppImageにはFUSEが必要です。ない場合は `APPIMAGE_EXTRACT_AND_RUN=1` を設定します。",
          "1.6への更新後：Ollamaを選び直し、KnowledgeのAPIキーを再入力し、「Settings → Diagnostics」の古いログと「Settings → Privacy & data」のデバッグログ（チャット本文を含む）を消し、Windowsでは新しいバックアップを作ります。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**開発者によると、アプリは提供元へテレメトリーを送らず、内蔵エンジンはパソコン上でモデルを動かします。** 基本機能にアカウントは不要です。",
          "ウェブ検索は標準でDuckDuckGoとWikipediaを使い、自分のSearXNGサーバーも指定できます。検索やオンライン情報源を使うと、問い合わせはそのサービスに送られます。インターネット上を含む外部サーバーを接続すると、メッセージ、それまでの会話、添付テキスト、ライブラリの抜粋、メモリ、独自の指示、ウェブ結果が送られます。2026年12月28日のポリシーによると、ローカルでないサーバーへの最初の送信前にQubeが確認します。"
        ],
        callouts: [
          {
            type: "note",
            text: "これらはプロジェクトの説明であり、監査結果ではありません。変更履歴には、記憶した情報がない場合に小さなモデルが回答を作ってしまうことがあるとの注記もあります。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人・向いていない人",
        items: [
          "**向いている：** 手元のPDFやメモにデスクトップアプリで質問したい人。",
          "**向いている：** LM StudioやOllamaに文書とメモリを加えたい人。",
          "**向いている：** ソースコードを読んだり変更したりしたい人。",
          "**向いていない：** RAMが16GB未満のPC。",
          "**向いていない：** チームで共有するウェブサーバーが必要な場合。",
          "**向いていない：** スマートフォンアプリが必要な場合。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替候補",
        columns: [
          "アプリ",
          "対応OS",
          "ライセンス",
          "選ぶ場面"
        ],
        rows: [
          {
            "アプリ": "[Jan](/ja/power-local-llm/jan-review)",
            "対応OS": "Mac, Windows, Linux",
            "ライセンス": "Apache 2.0 (variant)",
            "選ぶ場面": "取得したモデルとのオフライン会話が中心の場合"
          },
          {
            "アプリ": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "対応OS": "Mac, Windows, Linux, Web",
            "ライセンス": "MIT",
            "選ぶ場面": "文書のワークスペースを使い、ウェブやDockerでも動かしたい場合"
          },
          {
            "アプリ": "[LM Studio](/ja/power-local-llm/lm-studio-review)",
            "対応OS": "Mac, Windows, Linux",
            "ライセンス": "プロプライエタリ",
            "選ぶ場面": "まずモデルを探して配信したい場合"
          }
        ],
        note: "これらはQubeと重なる点がそれぞれ異なります。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Qubeは無料ですか。",
            a: "アプリは無料でMITライセンスです。料金ページはProを任意の金額の買い切りライセンスとして案内し、目安を€19としています。"
          },
          {
            q: "オフラインで使えますか。",
            a: "内蔵エンジンなら、モデル取得後はチャットとライブラリがパソコン上で動きます。ウェブ検索、オンライン情報源、更新確認、外部サーバーには接続が必要です。"
          },
          {
            q: "OllamaやLM Studioを使えますか。",
            a: "はい。どちらも外部バックエンドとして案内され、設定のAI & Modelsで選びます。"
          },
          {
            q: "ライブラリはどの形式を読めますか。",
            a: "ユーザーガイドはPDF、EPUB、TXT、Markdownを挙げています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "Qubeは、ローカルモデル、出典付きの文書検索、編集できるメモリをまとめた、開発が活発なデスクトップアプリです。まずRAMを確認し、GPUに合うビルドを選び、オンライン機能は自分で有効にする通信として扱ってください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[リポジトリとREADME](https://github.com/dagaza/Qube)（2027年1月1日確認）。",
          "[リリースv1.6.1](https://github.com/dagaza/Qube/releases/tag/v1.6.1)と[変更履歴](https://github.com/dagaza/Qube/blob/main/CHANGELOG.md)。",
          "[システム要件](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md)。",
          "[アプリのポリシー](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md)と[サイトのプライバシー通知](https://www.qubeapp.eu/privacy)。",
          "[料金](https://www.qubeapp.eu/pricing)と[利用規約](https://www.qubeapp.eu/terms)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Jan](/ja/power-local-llm/jan-review) — オフライン向けのチャットアプリ。",
          "[AnythingLLM](/ja/power-local-llm/anythingllm-review) — ワークスペース型の文書チャット。",
          "[LM Studio](/ja/power-local-llm/lm-studio-review) — チャット画面を備えたモデル実行アプリ。",
          "[ローカルAIディレクトリ](/ja/directory) — ほかのローカルAIアプリ。"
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
    theme: "RAG & Document Chat",
    title: "Qube 评测：引用你自己文档来作答的本地 AI 助手",
    seoTitle: "Qube 评测：引用你自己文档来作答的本地 AI 助手",
    intro: "Qube 是一款支持 Windows、macOS 和 Linux 的桌面助手，在您的电脑上运行模型，并根据您的文档作答、附上编号引用。它采用 MIT 许可，发布方自称位于欧盟，最新版本是 2026 年 12 月 30 日的 [v1.6.1](https://github.com/dagaza/Qube/releases/tag/v1.6.1)。",
    metaDescription: "Qube 是免费的桌面 AI 应用，用本地模型基于你的文档作答并附编号引用。1.6.1 版的系统要求、安装步骤、网络连接行为与常见问题说明。",
    twitterDescription: "Qube 是免费的桌面 AI 应用，用本地模型基于你的文档作答并附编号引用。1.6.1 版的系统要求、安装步骤、网络连接行为与常见问题说明。",
    audience: "想在自己的硬件上向自有文档提问、需要了解内存要求和联网行为的用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Qube 评测",
    targetKeywords: [
      "qube 评测",
      "qube ai 应用",
      "qube 本地 ai",
      "qube github",
      "dagaza qube",
      "qube 文档问答"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Qube 是一款免费开源的本地 AI 桌面应用，可以检索您的文档并标出引用的段落。**它可用自带引擎运行模型，也可连接 Ollama 或 LM Studio 等服务器。",
    quickAnswerTop: {
      zh: {
        question: "Qube 是什么，需要什么配置？",
        answer: "它是一款原生桌面助手，内置模型引擎、文档资料库和可编辑的记忆，也可使用 LM Studio 或 Ollama。[系统要求](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md)写明最低 16 GB 内存，建议 20 GB。",
        bullets: [
          "显卡非必需；Windows 和 Linux 提供 CPU、Vulkan 和 CUDA 版本。",
          "资料库支持 PDF、EPUB、TXT 和 Markdown 文件。",
          "网页搜索和在线来源仅在您开启或提出要求时使用。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 Qube 之前",
        anchor: "before-you-install"
      },
      {
        label: "Qube 是什么？",
        anchor: "what-is-qube"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "设置步骤",
        anchor: "setup"
      },
      {
        label: "功能：资料库、记忆与 Live Sources",
        anchor: "how-it-works"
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
        label: "适合谁、不适合谁",
        anchor: "who-should-use"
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
        label: "相关阅读",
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
            text: "Qube 是一款在您电脑上运行语言模型、并能根据您的文件作答的桌面助手。"
          },
          {
            type: "plain-terms",
            text: "把文档加入资料库后提问，回答会带有指向所用段落的编号。"
          }
        ],
        items: [
          "价格：应用免费；Pro 许可证由用户自定金额，建议 €19。",
          "内存：最低 16 GB，建议 20 GB。",
          "许可证：MIT。",
          "版本：1.6.1 的日期为 2026 年 12 月 30 日。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未实际测试 Qube，本评测基于公开资料。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Qube 之前",
        content: "**应用、模型和版本的选择取决于您的电脑，下载前请先核对以下几点。**",
        items: [
          "内存：[系统要求](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md)写明最低 16 GB，并建议此容量下使用小型模型。",
          "磁盘：应用和语音模型约需 2 GB，另加每个对话模型；项目给出的单个模型大小约为 2 GB 至 40 GB 以上。",
          "版本：Windows 和 Linux 上从 CPU、Vulkan（AMD 或 Intel 显卡）或 CUDA（NVIDIA）中选一个。README 称 macOS 磁盘映像未签名，需要在 Gatekeeper 中放行。",
          "联网：[隐私政策](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md)列出的可能连接包括检查更新、下载模型、网页搜索、在线来源和许可证验证。如果配置了外部模型服务器，也会连接到它。",
          "Pro：[价格页](https://www.qubeapp.eu/pricing)把高精度文档索引和重排序列在 Pro 下，同时说明付费档位限制尚未启用。这一点可能改变。"
        ]
      },
      overview: {
        id: "what-is-qube",
        title: "Qube 是什么？",
        content: [
          "**Qube 是用 Python 和 Qt 开发的桌面应用，对话、文档和记忆保存在你的电脑上。** 可用内置引擎运行 GGUF 模型，也可连接局域网或互联网上的 LM Studio、Ollama、vLLM 等外部服务器；按[隐私政策](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md)说明，发给该服务器的文本会离开应用。",
          "它是面向单台电脑的桌面程序。文档未提及 Docker 镜像、多用户服务器或手机应用。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**安装包在 GitHub Releases 发布，各桌面系统也有包管理器方式。**"
        ],
        columns: [
          "项目",
          "获取途径"
        ],
        rows: [
          {
            "项目": "Windows",
            "获取途径": "`winget install -e --id dagaza.Qube` 或 `choco install qube`（CPU 版；GPU 版使用单独的 ID）"
          },
          {
            "项目": "macOS",
            "获取途径": "先 `brew tap dagaza/qube`，再 `brew install --cask qube`"
          },
          {
            "项目": "Linux",
            "获取途径": "从 [GitHub Releases](https://github.com/dagaza/Qube/releases) 下载 AppImage、`.deb`、`.rpm` 或 `.tar.gz`"
          },
          {
            "项目": "官网",
            "获取途径": "[qubeapp.eu](https://www.qubeapp.eu/)"
          },
          {
            "项目": "隐私政策",
            "获取途径": "[应用隐私政策](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md)和[网站隐私声明](https://www.qubeapp.eu/privacy)"
          },
          {
            "项目": "源代码",
            "获取途径": "[GitHub](https://github.com/dagaza/Qube)"
          }
        ],
        note: "README 列出 Windows 10 及以上、macOS 12 及以上和 amd64 Linux。"
      },
      setup: {
        id: "setup",
        title: "设置步骤",
        content: [
          "**先选引擎，再添加文档。** 步骤依据用户指南。"
        ],
        numberedItems: [
          "打开“Settings → AI & Models”，选择“Internal Engine”或“External Server”。",
          "使用内置引擎时，在 Model Manager 中加载 GGUF 文件。",
          "把 PDF、EPUB、TXT 或 Markdown 文件导入资料库。",
          "用 `@library` 提问，让回答基于你的文档。"
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "功能：资料库、记忆与 Live Sources",
        content: [
          "**以下功能来自项目说明。**"
        ],
        items: [
          "**带引用的资料库。** 文档在您的电脑上解析和建立索引，回答会为来源段落编号。",
          "**Memory Manager。** Qube 记住的信息可以编辑、标记或删除。",
          "**Live Sources。** 58+ 个适配器，覆盖科学文献、SEC 文件、美国判例等来源，并可生成多步研究报告。",
          "**Model Manager。** 在应用内搜索 Hugging Face 并下载 GGUF 文件。",
          "**1.6 新增。** 支持局域网或互联网上的外部服务器（Ollama、LM Studio、vLLM、llama.cpp、SGLang、LiteLLM；Azure OpenAI 标注为未测试），语音默认关闭，日志不再记录对话内容（见[更新日志](https://github.com/dagaza/Qube/blob/main/CHANGELOG.md)）。",
          "**语音。** 语音输入和朗读回答为可选功能。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "`@library` 基于你的文档作答并附编号引用。",
          "`@research` 生成多步研究报告；`@internet` 搜索网页。",
          "`@finance` 和 `@legal` 把问题转到对应的在线来源。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "在 Windows 和 Linux 上只安装一个版本：CPU、Vulkan 或 CUDA。",
          "16 GB 内存的机器先用 Nemotron 3 Nano 4B 这类小模型。",
          "macOS 拦截未签名磁盘镜像：若信任下载来源，在“系统设置 → 隐私与安全性”中点“仍要打开”。",
          "AppImage 需要 FUSE；没有时设置 `APPIMAGE_EXTRACT_AND_RUN=1`。",
          "升级到 1.6 后：重新选择 Ollama，重新输入 Knowledge API 密钥，在“Settings → Diagnostics”清除旧日志、在“Settings → Privacy & data”清除调试日志（含对话内容），Windows 上重新备份。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**开发者称应用不向发布方发送遥测数据，内置引擎在你的电脑上运行模型。** 核心功能无需账户。",
          "网页搜索默认使用 DuckDuckGo 和 Wikipedia，也可指向自建的 SearXNG 服务器。进行搜索或使用在线来源时，查询内容会发给相应服务。若连接外部服务器（可能位于互联网），它会收到你的消息、此前对话、附加文本、资料库段落、记忆、自定义指令和网页结果；按 2026 年 12 月 28 日的政策，首次向非本地服务器发送前 Qube 会询问。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上是项目方的说法，并非审计结果。更新日志还指出，当记忆中缺少某项信息时，较小的模型仍可能编造答案。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁、不适合谁",
        items: [
          "**适合：** 想在桌面应用里向自己的 PDF 和笔记提问的人。",
          "**适合：** 希望在 LM Studio 或 Ollama 之上增加文档与记忆功能的用户。",
          "**适合：** 想阅读和修改源代码的人。",
          "**不适合：** 内存少于 16 GB 的电脑。",
          "**不适合：** 团队需要共享网页服务器的情况。",
          "**不适合：** 需要手机应用的情况。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "许可证",
          "适用情形"
        ],
        rows: [
          {
            "应用": "[Jan](/zh/power-local-llm/jan-review)",
            "平台": "Mac, Windows, Linux",
            "许可证": "Apache 2.0 (variant)",
            "适用情形": "主要想用下载好的模型离线对话"
          },
          {
            "应用": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "平台": "Mac, Windows, Linux, Web",
            "许可证": "MIT",
            "适用情形": "想要文档工作区，也可用网页或 Docker 部署"
          },
          {
            "应用": "[LM Studio](/zh/power-local-llm/lm-studio-review)",
            "平台": "Mac, Windows, Linux",
            "许可证": "专有软件",
            "适用情形": "想先浏览并对外提供模型服务"
          }
        ],
        note: "这些应用与 Qube 的重合方式各不相同。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Qube 免费吗？",
            a: "应用免费并采用 MIT 许可证。价格页将 Pro 作为一次性许可证提供，金额自定，建议 €19。"
          },
          {
            q: "能离线使用吗？",
            a: "使用内置引擎时，模型下载完成后对话和资料库在你的电脑上运行。网页搜索、在线来源、检查更新和外部服务器需要联网。"
          },
          {
            q: "可以使用 Ollama 或 LM Studio 吗？",
            a: "可以。两者都被列为外部后端，在设置的 AI & Models 中选择。"
          },
          {
            q: "资料库能读取哪些文件？",
            a: "用户指南列出 PDF、EPUB、TXT 和 Markdown。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Qube 是一款开发活跃的桌面应用，把本地模型、带引用的文档检索和可编辑记忆结合在一起。请先确认内存，按显卡选择版本，并把联网功能视为需要您主动开启的连接。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[代码仓库与 README](https://github.com/dagaza/Qube)，2027年1月1日查阅。",
          "[v1.6.1 发布页](https://github.com/dagaza/Qube/releases/tag/v1.6.1)与[更新日志](https://github.com/dagaza/Qube/blob/main/CHANGELOG.md)。",
          "[系统要求](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md)。",
          "[应用隐私政策](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md)和[网站隐私声明](https://www.qubeapp.eu/privacy)。",
          "[价格](https://www.qubeapp.eu/pricing)与[服务条款](https://www.qubeapp.eu/terms)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Jan](/zh/power-local-llm/jan-review) — 离线对话应用。",
          "[AnythingLLM](/zh/power-local-llm/anythingllm-review) — 带工作区的文档问答。",
          "[LM Studio](/zh/power-local-llm/lm-studio-review) — 带对话窗口的模型运行工具。",
          "[本地 AI 目录](/zh/directory) — 更多本地 AI 应用。"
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
    theme: "RAG & Document Chat",
    title: "مراجعة Qube: ذكاء محلي يستشهد بمستنداتك",
    seoTitle: "مراجعة Qube: ذكاء محلي يستشهد بمستنداتك",
    intro: "Qube مساعد مكتبي لأنظمة Windows وmacOS وLinux يشغّل النماذج على حاسوبك ويجيب من مستنداتك مع إشارات مرقمة إلى المصادر. وهو برخصة MIT، ويصف الناشر نفسه بأنه مقرّه في الاتحاد الأوروبي، وأحدث إصدار هو [v1.6.1](https://github.com/dagaza/Qube/releases/tag/v1.6.1) بتاريخ 30 ديسمبر 2026.",
    metaDescription: "Qube تطبيق ذكاء اصطناعي مكتبي مجاني يجيب من مستنداتك مع استشهادات مرقّمة بنماذج محلية. الإصدار 1.6.1: المتطلبات والإعداد.",
    twitterDescription: "Qube تطبيق ذكاء اصطناعي مكتبي مجاني يجيب من مستنداتك مع استشهادات مرقّمة بنماذج محلية. الإصدار 1.6.1: المتطلبات والإعداد.",
    audience: "من يريد طرح الأسئلة على مستنداته فوق عتاده الخاص ويحتاج إلى معرفة الذاكرة المطلوبة وسلوك الشبكة.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Qube",
    targetKeywords: [
      "مراجعة qube",
      "qube ذكاء اصطناعي",
      "qube ذكاء محلي",
      "qube github",
      "dagaza qube",
      "محادثة المستندات qube"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Qube تطبيق مكتبي مجاني مفتوح المصدر للذكاء الاصطناعي المحلي، يستطيع البحث في مستنداتك والإشارة إلى المقاطع التي استخدمها.** يشغّل النماذج بمحركه الخاص، أو يتصل بخادم مثل Ollama أو LM Studio.",
    quickAnswerTop: {
      ar: {
        question: "ما هو Qube وماذا يحتاج؟",
        answer: "مساعد مكتبي أصلي فيه محرك نماذج مدمج ومكتبة مستندات وذاكرة قابلة للتحرير، ويمكنه أيضًا استخدام LM Studio أو Ollama. تذكر [متطلبات النظام](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md) 16 GB من RAM حدًا أدنى و20 GB موصى بها.",
        bullets: [
          "بطاقة الرسوميات اختيارية، وتتوفر على Windows وLinux نسخ CPU وVulkan وCUDA.",
          "تقبل المكتبة ملفات PDF وEPUB وTXT وMarkdown.",
          "يُستخدم البحث في الويب والمصادر الإلكترونية عندما تفعّلها أو تطلبها."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت Qube",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Qube؟",
        anchor: "what-is-qube"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "الإعداد",
        anchor: "setup"
      },
      {
        label: "الميزات: المكتبة والذاكرة والمصادر الحية",
        anchor: "how-it-works"
      },
      {
        label: "طريقة الاستخدام",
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
        label: "لمن يناسب ولمن لا يناسب",
        anchor: "who-should-use"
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
        label: "الحكم",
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
            text: "Qube مساعد مكتبي يشغّل نموذجًا لغويًا على حاسوبك ويستطيع الإجابة من ملفاتك."
          },
          {
            type: "plain-terms",
            text: "تضيف المستندات إلى المكتبة ثم تسأل، فتأتي الإجابة بأرقام تشير إلى المقاطع المستخدمة."
          }
        ],
        items: [
          "السعر: التطبيق مجاني، وترخيص Pro بمبلغ تختاره، والمقترح €19.",
          "الذاكرة: 16 GB من RAM حدًا أدنى و20 GB موصى بها.",
          "الرخصة: MIT.",
          "الإصدار: النسخة 1.6.1 مؤرخة في 30 ديسمبر 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum تطبيق Qube عمليًا؛ وتستند هذه المراجعة إلى مصادر منشورة."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Qube",
        content: "**تحقق من هذه النقاط قبل التنزيل، فالتطبيق والنماذج والنسخ تختلف باختلاف حاسوبك.**",
        items: [
          "الذاكرة: تذكر [متطلبات النظام](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md) 16 GB من RAM حدًا أدنى، وتنصح بنموذج صغير عند هذه السعة.",
          "القرص: احسب نحو 2 GB للتطبيق ونماذج الصوت، إضافة إلى كل نموذج محادثة؛ ويذكر المشروع ما بين نحو 2 GB وأكثر من 40 GB للنموذج.",
          "النسخ: على Windows وLinux اختر واحدة من CPU أو Vulkan (رسوميات AMD أو Intel) أو CUDA (NVIDIA). وبحسب ملف README فإن صورة القرص على macOS غير موقّعة ويلزم السماح بها في Gatekeeper.",
          "الشبكة: تذكر [سياسة الخصوصية](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md) فحص التحديثات وتنزيل النماذج والبحث في الويب والمصادر الإلكترونية والتحقق من الترخيص ضمن الاتصالات الممكنة. ويتصل أيضًا بخادم نماذج خارجي إن أعددت واحدًا.",
          "Pro: تدرج [صفحة الأسعار](https://www.qubeapp.eu/pricing) الفهرسة الدقيقة للمستندات وإعادة ترتيب النتائج ضمن Pro، وتقول أيضًا إن تقييد الفئات المدفوعة لم يُفعّل بعد. وقد يتغير ذلك."
        ]
      },
      overview: {
        id: "what-is-qube",
        title: "ما هو Qube؟",
        content: [
          "**Qube تطبيق مكتبي مبني بلغة Python وإطار Qt يحفظ المحادثات والمستندات والذاكرة على حاسوبك.** يمكنك تشغيل نماذج GGUF بمحركه الخاص أو ربط خادم خارجي مثل LM Studio أو Ollama أو vLLM على شبكتك أو على الإنترنت؛ والنص المرسل إلى ذلك الخادم يغادر التطبيق كما توضح [سياسة الخصوصية](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md).",
          "هو برنامج مكتبي لحاسوب واحد. ولا تصف الوثائق صورة Docker ولا خادمًا لعدة مستخدمين ولا تطبيقًا للهاتف."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**تتوفر برامج التثبيت على GitHub Releases، مع مديري حزم لكل نظام مكتبي.**"
        ],
        columns: [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "Windows",
            "كيفية الحصول عليه": "`winget install -e --id dagaza.Qube` أو `choco install qube` (نسخة CPU؛ ولنسخ GPU معرّفات خاصة)"
          },
          {
            "الخيار": "macOS",
            "كيفية الحصول عليه": "`brew tap dagaza/qube` ثم `brew install --cask qube`"
          },
          {
            "الخيار": "Linux",
            "كيفية الحصول عليه": "AppImage أو `.deb` أو `.rpm` أو `.tar.gz` من [GitHub Releases](https://github.com/dagaza/Qube/releases)"
          },
          {
            "الخيار": "الموقع الإلكتروني",
            "كيفية الحصول عليه": "[qubeapp.eu](https://www.qubeapp.eu/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيفية الحصول عليه": "[سياسة التطبيق](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md) و[إشعار خصوصية الموقع](https://www.qubeapp.eu/privacy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[GitHub](https://github.com/dagaza/Qube)"
          }
        ],
        note: "يذكر ملف README نظام Windows 10 أو أحدث وmacOS 12 أو أحدث وLinux على amd64."
      },
      setup: {
        id: "setup",
        title: "الإعداد",
        content: [
          "**اختر المحرك أولًا ثم أضف المستندات.** تتبع الخطوات دليل المستخدم."
        ],
        numberedItems: [
          "افتح Settings → AI & Models واختر «Internal Engine» أو «External Server».",
          "للمحرك الداخلي حمّل ملف GGUF في Model Manager.",
          "استورد ملفات PDF أو EPUB أو TXT أو Markdown إلى المكتبة.",
          "اسأل مع `@library` ليجيب من مستنداتك."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "الميزات: المكتبة والذاكرة والمصادر الحية",
        content: [
          "**هذه الميزات كما يصفها المشروع.**"
        ],
        items: [
          "**مكتبة مع إشارات للمصادر.** تُقرأ المستندات وتُفهرس على حاسوبك، وترقّم الإجابات المقاطع المصدرية.",
          "**Memory Manager.** يمكن تحرير ما يحفظه Qube عنك أو وسمه أو حذفه.",
          "**المصادر الحية.** 58+ موصلًا للأبحاث العلمية وملفات SEC والأحكام القضائية الأمريكية وغيرها، مع تقارير بحثية متعددة الخطوات.",
          "**Model Manager.** بحث في Hugging Face وتنزيل ملفات GGUF من داخل التطبيق.",
          "**الجديد في 1.6.** خوادم خارجية على شبكتك أو الإنترنت (Ollama وLM Studio وvLLM وllama.cpp وSGLang وLiteLLM؛ ويُذكر أن Azure OpenAI غير مختبر)، والصوت متوقف افتراضيًا، والسجلات لم تعد تحفظ نص المحادثة، وفق [سجل التغييرات](https://github.com/dagaza/Qube/blob/main/CHANGELOG.md).",
          "**الصوت.** الإدخال الصوتي والردود المنطوقة اختيارية."
        ]
      },
      usage: {
        id: "usage",
        title: "طريقة الاستخدام",
        items: [
          "`@library` يجيب من مستنداتك مع استشهادات مرقّمة.",
          "`@research` ينشئ تقرير بحث متعدد الخطوات، و`@internet` يبحث في الويب.",
          "يوجّه `@finance` و`@legal` السؤال إلى المصادر الإلكترونية المناسبة."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "على Windows وLinux ثبّت نسخة واحدة فقط: CPU أو Vulkan أو CUDA.",
          "على جهاز بذاكرة 16 GB ابدأ بنموذج صغير مثل Nemotron 3 Nano 4B.",
          "يحظر macOS صورة القرص غير الموقعة: إعدادات النظام ← الخصوصية والأمن ← «فتح على أي حال» إن كنت تثق بالتنزيل.",
          "يحتاج AppImage إلى FUSE، وبدونه اضبط `APPIMAGE_EXTRACT_AND_RUN=1`.",
          "بعد التحديث إلى 1.6: اختر Ollama مجددًا، وأعد إدخال مفاتيح Knowledge API، وامسح السجلات القديمة من Settings → Diagnostics وسجلات التصحيح من Settings → Privacy & data (فيها نص المحادثات)، وعلى Windows أنشئ نسخة احتياطية جديدة."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**يقول المطوّر إن التطبيق لا يرسل بيانات قياس إلى الناشر، وإن المحرك المدمج يشغّل النماذج على حاسوبك.** ولا تتطلب الميزات الأساسية حسابًا.",
          "يستخدم البحث في الويب DuckDuckGo وWikipedia افتراضيًا، أو خادم SearXNG خاصًا بك. عند البحث أو استخدام مصدر إلكتروني يذهب استعلامك إلى تلك الخدمة. إذا ربطت خادمًا خارجيًا قد يكون على الإنترنت فإنه يتلقى رسائلك والمحادثة السابقة والنص المرفق ومقاطع المكتبة والذكريات والتعليمات المخصصة ونتائج الويب؛ ووفق سياسة 28 ديسمبر 2026 يستأذنك Qube قبل أول رسالة إلى خادم غير محلي."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه تصريحات المشروع وليست نتائج تدقيق. ويشير سجل التغييرات أيضًا إلى أن النماذج الصغيرة قد تختلق إجابة عند غياب معلومة محفوظة."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب ولمن لا يناسب",
        items: [
          "**يناسب:** من يريد سؤال ملفات PDF وملاحظاته في تطبيق مكتبي.",
          "**يناسب:** مستخدمي LM Studio أو Ollama الراغبين في إضافة المستندات والذاكرة.",
          "**يناسب:** من يريد قراءة الشيفرة المصدرية وتعديلها.",
          "**لا يناسب:** حاسوبًا بذاكرة تقل عن 16 GB.",
          "**لا يناسب:** فريقًا يحتاج إلى خادم ويب مشترك.",
          "**لا يناسب:** من يحتاج إلى تطبيق للهاتف."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "الأنظمة",
          "الرخصة",
          "اختره عندما"
        ],
        rows: [
          {
            "التطبيق": "[Jan](/ar/power-local-llm/jan-review)",
            "الأنظمة": "Mac, Windows, Linux",
            "الرخصة": "Apache 2.0 (variant)",
            "اختره عندما": "تريد أساسًا محادثة دون اتصال بنماذج منزّلة"
          },
          {
            "التطبيق": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "الأنظمة": "Mac, Windows, Linux, Web",
            "الرخصة": "MIT",
            "اختره عندما": "تريد مساحات عمل للمستندات، أيضًا عبر الويب أو Docker"
          },
          {
            "التطبيق": "[LM Studio](/ar/power-local-llm/lm-studio-review)",
            "الأنظمة": "Mac, Windows, Linux",
            "الرخصة": "مملوكة",
            "اختره عندما": "تريد أولًا استعراض النماذج وتقديمها"
          }
        ],
        note: "تتقاطع هذه التطبيقات مع Qube بطرق مختلفة."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Qube مجاني؟",
            a: "التطبيق مجاني برخصة MIT. وتعرض صفحة الأسعار Pro ترخيصًا لمرة واحدة بمبلغ تختاره، والمقترح €19."
          },
          {
            q: "هل يعمل دون اتصال؟",
            a: "مع المحرك المدمج تعمل المحادثة والمكتبة على حاسوبك بعد تنزيل النماذج. أما البحث في الويب والمصادر الإلكترونية وفحص التحديثات والخادم الخارجي فتحتاج إلى اتصال."
          },
          {
            q: "هل يمكنني استخدام Ollama أو LM Studio؟",
            a: "نعم. كلاهما موثّق كمحرك خارجي ويُختار من الإعدادات تحت AI & Models."
          },
          {
            q: "ما الملفات التي تقرؤها المكتبة؟",
            a: "يذكر دليل المستخدم PDF وEPUB وTXT وMarkdown."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الحكم",
        content: "Qube تطبيق مكتبي نشط التطوير يجمع بين النماذج المحلية والبحث في المستندات مع المصادر والذاكرة القابلة للتحرير. تحقق من ذاكرة حاسوبك أولًا، واختر النسخة المناسبة لبطاقة الرسوميات، وتعامل مع الميزات الإلكترونية على أنها اتصالات تفعّلها بنفسك."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[المستودع وملف README](https://github.com/dagaza/Qube)، فُحصا في 1 يناير 2027.",
          "[الإصدار v1.6.1](https://github.com/dagaza/Qube/releases/tag/v1.6.1) و[سجل التغييرات](https://github.com/dagaza/Qube/blob/main/CHANGELOG.md).",
          "[متطلبات النظام](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md).",
          "[سياسة التطبيق](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md) و[إشعار خصوصية الموقع](https://www.qubeapp.eu/privacy).",
          "[الأسعار](https://www.qubeapp.eu/pricing) و[الشروط](https://www.qubeapp.eu/terms)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Jan](/ar/power-local-llm/jan-review) — تطبيق محادثة دون اتصال.",
          "[AnythingLLM](/ar/power-local-llm/anythingllm-review) — محادثة مع المستندات ضمن مساحات عمل.",
          "[LM Studio](/ar/power-local-llm/lm-studio-review) — مشغّل نماذج مع نافذة محادثة.",
          "[دليل الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من تطبيقات الذكاء الاصطناعي المحلي."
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
    theme: "RAG & Document Chat",
    title: "Qube 리뷰: 내 문서를 인용해 답하는 로컬 AI",
    seoTitle: "Qube 리뷰: 내 문서를 인용해 답하는 로컬 AI",
    intro: "Qube는 Windows, macOS, Linux용 데스크톱 어시스턴트로, 내 컴퓨터에서 모델을 실행하고 내 문서를 바탕으로 번호가 붙은 출처와 함께 답합니다. MIT 라이선스이며 배포자는 EU 기반이라고 밝히고, 최신 릴리스는 2026년 12월 30일의 [v1.6.1](https://github.com/dagaza/Qube/releases/tag/v1.6.1)입니다.",
    metaDescription: "Qube는 로컬 모델로 내 문서를 읽고 번호 인용을 붙여 답하는 무료 데스크톱 AI 앱입니다. 1.6.1 버전의 요구 사항과 설정.",
    twitterDescription: "Qube는 로컬 모델로 내 문서를 읽고 번호 인용을 붙여 답하는 무료 데스크톱 AI 앱입니다. 1.6.1 버전의 요구 사항과 설정.",
    audience: "자신의 하드웨어에서 자기 문서에 질문하려 하며 필요한 메모리와 네트워크 동작을 알아야 하는 사용자.",
    readTime: "6분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Qube 리뷰",
    targetKeywords: [
      "qube 리뷰",
      "qube ai 앱",
      "qube 로컬 ai",
      "qube github",
      "dagaza qube",
      "qube 문서 채팅"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Qube는 내 문서를 검색해 사용한 구절을 표시할 수 있는 무료 오픈 소스 로컬 AI 데스크톱 앱입니다.** 자체 엔진으로 모델을 실행하거나 Ollama, LM Studio 같은 서버에 연결합니다.",
    quickAnswerTop: {
      ko: {
        question: "Qube는 무엇이며 무엇이 필요한가요?",
        answer: "내장 모델 엔진, 문서 라이브러리, 편집 가능한 메모리를 갖춘 네이티브 데스크톱 어시스턴트입니다. LM Studio나 Ollama도 사용할 수 있습니다. [시스템 요구 사항](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md)은 RAM 최소 16GB, 권장 20GB입니다.",
        bullets: [
          "GPU는 선택 사항이며 Windows와 Linux에는 CPU, Vulkan, CUDA 빌드가 있습니다.",
          "라이브러리는 PDF, EPUB, TXT, Markdown 파일을 지원합니다.",
          "웹 검색과 온라인 출처는 직접 켜거나 요청할 때 사용됩니다."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Qube 설치 전에 확인할 점",
        anchor: "before-you-install"
      },
      {
        label: "Qube란?",
        anchor: "what-is-qube"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "설정 방법",
        anchor: "setup"
      },
      {
        label: "기능: 라이브러리, 메모리, Live Sources",
        anchor: "how-it-works"
      },
      {
        label: "사용 예",
        anchor: "usage"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "맞는 사람과 맞지 않는 사람",
        anchor: "who-should-use"
      },
      {
        label: "경쟁 도구와 대안",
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
        label: "관련 글",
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
            text: "Qube는 언어 모델을 내 컴퓨터에서 실행하고 내 파일을 바탕으로 답할 수 있는 데스크톱 어시스턴트입니다."
          },
          {
            type: "plain-terms",
            text: "라이브러리에 문서를 넣고 질문하면, 사용한 구절을 가리키는 번호가 답변에 붙습니다."
          }
        ],
        items: [
          "가격: 앱은 무료이며, Pro 라이선스는 원하는 금액을 내는 방식으로 €19가 제안됩니다.",
          "메모리: RAM 최소 16GB, 권장 20GB.",
          "라이선스: MIT.",
          "릴리스: 버전 1.6.1의 날짜는 2026년 12월 30일입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Qube을(를) 직접 테스트하지 않았으며, 이 리뷰는 공개된 자료를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Qube 설치 전에 확인할 점",
        content: "**앱, 모델, 빌드는 컴퓨터에 따라 달라지므로 내려받기 전에 다음을 확인하세요.**",
        items: [
          "메모리: [시스템 요구 사항](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md)은 최소 16GB RAM을 제시하고, 이 용량에서는 작은 모델을 권합니다.",
          "디스크: 앱과 음성 모델에 약 2GB가 필요하고 채팅 모델 용량이 추가됩니다. 프로젝트는 모델당 약 2GB에서 40GB 이상이라고 안내합니다.",
          "빌드: Windows와 Linux에서는 CPU, Vulkan(AMD 또는 Intel 그래픽), CUDA(NVIDIA) 중 하나를 고릅니다. README에 따르면 macOS 디스크 이미지는 서명되지 않아 Gatekeeper에서 허용해야 합니다.",
          "네트워크: [개인정보 처리방침](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md)은 업데이트 확인, 모델 다운로드, 웹 검색, 온라인 출처, 라이선스 확인을 가능한 접속으로 나열합니다. 외부 모델 서버를 설정하면 그 서버에도 연결합니다.",
          "Pro: [가격 페이지](https://www.qubeapp.eu/pricing)는 정밀 문서 색인과 재순위화를 Pro에 두면서, 유료 등급 제한은 아직 적용되지 않는다고 밝힙니다. 바뀔 수 있습니다."
        ]
      },
      overview: {
        id: "what-is-qube",
        title: "Qube란?",
        content: [
          "**Qube는 Python과 Qt로 만든 데스크톱 앱으로 채팅, 문서, 메모리를 내 컴퓨터에 저장합니다.** 내장 엔진으로 GGUF 모델을 실행하거나 네트워크나 인터넷의 LM Studio, Ollama, vLLM 같은 외부 서버를 연결할 수 있습니다. [개인정보 처리방침](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md)에 따르면 그 서버로 보내는 텍스트는 앱 밖으로 나갑니다.",
          "컴퓨터 한 대에서 쓰는 데스크톱 프로그램입니다. 문서에는 Docker 이미지, 다중 사용자 서버, 모바일 앱에 대한 설명이 없습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**설치 파일은 GitHub Releases에서 제공되며 데스크톱 OS별 패키지 관리자도 사용할 수 있습니다.**"
        ],
        columns: [
          "항목",
          "받는 곳"
        ],
        rows: [
          {
            "항목": "Windows",
            "받는 곳": "`winget install -e --id dagaza.Qube` 또는 `choco install qube`(CPU 빌드, GPU 빌드는 별도 ID)"
          },
          {
            "항목": "macOS",
            "받는 곳": "`brew tap dagaza/qube` 후 `brew install --cask qube`"
          },
          {
            "항목": "Linux",
            "받는 곳": "[GitHub Releases](https://github.com/dagaza/Qube/releases)의 AppImage, `.deb`, `.rpm`, `.tar.gz`"
          },
          {
            "항목": "웹사이트",
            "받는 곳": "[qubeapp.eu](https://www.qubeapp.eu/)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 곳": "[앱 처리방침](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md) 및 [웹사이트 개인정보 안내](https://www.qubeapp.eu/privacy)"
          },
          {
            "항목": "소스 코드",
            "받는 곳": "[GitHub](https://github.com/dagaza/Qube)"
          }
        ],
        note: "README는 Windows 10 이상, macOS 12 이상, amd64 Linux를 제시합니다."
      },
      setup: {
        id: "setup",
        title: "설정 방법",
        content: [
          "**먼저 엔진을 고르고 문서를 추가합니다.** 단계는 사용자 가이드를 따릅니다."
        ],
        numberedItems: [
          "Settings → AI & Models에서 ‘Internal Engine’이나 ‘External Server’를 고릅니다.",
          "내장 엔진은 Model Manager에서 GGUF 파일을 불러옵니다.",
          "PDF, EPUB, TXT, Markdown 파일을 라이브러리로 가져옵니다.",
          "`@library`를 붙여 질문하면 내 문서를 바탕으로 답합니다."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "기능: 라이브러리, 메모리, Live Sources",
        content: [
          "**아래는 프로젝트가 설명하는 기능입니다.**"
        ],
        items: [
          "**출처가 있는 라이브러리.** 문서를 내 컴퓨터에서 분석해 색인하고, 답변에 원문 구절 번호를 붙입니다.",
          "**Memory Manager.** Qube가 기억한 내용을 편집, 표시, 삭제할 수 있습니다.",
          "**Live Sources.** 학술 논문, SEC 공시, 미국 판례 등을 위한 58개 이상의 어댑터와 다단계 조사 보고서를 제공합니다.",
          "**Model Manager.** 앱에서 Hugging Face를 검색해 GGUF 파일을 내려받습니다.",
          "**1.6의 새 기능.** 네트워크나 인터넷의 외부 서버(Ollama, LM Studio, vLLM, llama.cpp, SGLang, LiteLLM. Azure OpenAI는 테스트되지 않았다고 표시) 지원, 음성 기본 꺼짐, 로그에 채팅 본문을 남기지 않음([변경 기록](https://github.com/dagaza/Qube/blob/main/CHANGELOG.md)).",
          "**음성.** 음성 입력과 음성 답변은 선택 사항입니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        items: [
          "`@library`는 내 문서를 바탕으로 번호 인용과 함께 답합니다.",
          "`@research`는 여러 단계의 조사 보고서를 만들고 `@internet`은 웹을 검색합니다.",
          "`@finance`와 `@legal`은 질문을 해당 온라인 출처로 보냅니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "Windows와 Linux에서는 CPU, Vulkan, CUDA 중 한 가지 빌드만 설치합니다.",
          "16 GB 컴퓨터에서는 Nemotron 3 Nano 4B 같은 작은 모델부터 시작합니다.",
          "macOS가 서명 없는 디스크 이미지를 막으면, 다운로드를 신뢰할 때 시스템 설정 → 개인정보 보호 및 보안 → ‘확인 없이 열기’를 선택합니다.",
          "AppImage는 FUSE가 필요하며 없으면 `APPIMAGE_EXTRACT_AND_RUN=1`을 설정합니다.",
          "1.6으로 업데이트한 뒤에는 Ollama를 다시 선택하고 Knowledge API 키를 다시 입력하며, Settings → Diagnostics에서 오래된 로그를, Settings → Privacy & data에서 디버그 로그를 지우고(채팅 본문 포함) Windows에서는 새 백업을 만듭니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**개발자는 앱이 배포자에게 원격 측정 데이터를 보내지 않으며 내장 엔진은 내 컴퓨터에서 모델을 실행한다고 밝힙니다.** 핵심 기능에는 계정이 필요 없습니다.",
          "웹 검색은 기본으로 DuckDuckGo와 Wikipedia를 사용하며 자체 SearXNG 서버를 지정할 수도 있습니다. 검색하거나 온라인 출처를 쓰면 질의가 해당 서비스로 전송됩니다. 인터넷에 있을 수도 있는 외부 서버를 연결하면 그 서버가 메시지, 이전 대화, 첨부 텍스트, 라이브러리 구절, 메모리, 사용자 지시, 웹 결과를 받습니다. 2026년 12월 28일 정책에 따르면 로컬이 아닌 서버에 처음 보내기 전에 Qube가 확인합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 프로젝트의 설명이며 감사 결과가 아닙니다. 변경 기록은 기억해 둔 정보가 없을 때 작은 모델이 답을 지어낼 수 있다는 점도 언급합니다."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "맞는 사람과 맞지 않는 사람",
        items: [
          "**적합:** 자기 PDF와 노트에 데스크톱 앱으로 질문하려는 사람.",
          "**적합:** LM Studio나 Ollama에 문서와 메모리를 더하려는 사용자.",
          "**적합:** 소스 코드를 읽고 바꾸려는 사람.",
          "**부적합:** RAM이 16GB 미만인 컴퓨터.",
          "**부적합:** 팀이 공유 웹 서버를 필요로 하는 경우.",
          "**부적합:** 휴대전화 앱이 필요한 경우."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "앱",
          "플랫폼",
          "라이선스",
          "이럴 때 선택"
        ],
        rows: [
          {
            "앱": "[Jan](/ko/power-local-llm/jan-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "Apache 2.0 (variant)",
            "이럴 때 선택": "내려받은 모델과의 오프라인 대화가 주목적일 때"
          },
          {
            "앱": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "플랫폼": "Mac, Windows, Linux, Web",
            "라이선스": "MIT",
            "이럴 때 선택": "문서 작업 공간이 필요하고 웹이나 Docker 구성도 원할 때"
          },
          {
            "앱": "[LM Studio](/ko/power-local-llm/lm-studio-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "독점",
            "이럴 때 선택": "먼저 모델을 탐색하고 서버로 제공하려 할 때"
          }
        ],
        note: "이 앱들은 각기 다른 방식으로 Qube와 겹칩니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Qube는 무료인가요?",
            a: "앱은 무료이며 MIT 라이선스입니다. 가격 페이지는 Pro를 원하는 금액을 내는 일회성 라이선스로 안내하며 €19를 제안합니다."
          },
          {
            q: "오프라인에서 작동하나요?",
            a: "내장 엔진을 쓰면 모델을 내려받은 뒤 채팅과 라이브러리가 내 컴퓨터에서 실행됩니다. 웹 검색, 온라인 출처, 업데이트 확인, 외부 서버에는 연결이 필요합니다."
          },
          {
            q: "Ollama나 LM Studio를 쓸 수 있나요?",
            a: "네. 둘 다 외부 백엔드로 문서화되어 있으며 설정의 AI & Models에서 선택합니다."
          },
          {
            q: "라이브러리는 어떤 파일을 읽나요?",
            a: "사용자 가이드는 PDF, EPUB, TXT, Markdown을 제시합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Qube는 로컬 모델, 출처를 표시하는 문서 검색, 편집 가능한 메모리를 결합한 활발히 개발 중인 데스크톱 앱입니다. 먼저 RAM을 확인하고 그래픽 카드에 맞는 빌드를 고른 뒤, 온라인 기능은 직접 켜는 접속으로 다루세요."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[저장소와 README](https://github.com/dagaza/Qube), 2027년 1월 1일 확인.",
          "[v1.6.1 릴리스](https://github.com/dagaza/Qube/releases/tag/v1.6.1) 및 [변경 기록](https://github.com/dagaza/Qube/blob/main/CHANGELOG.md).",
          "[시스템 요구 사항](https://github.com/dagaza/Qube/blob/main/docs/user/system-requirements.md).",
          "[앱 처리방침](https://github.com/dagaza/Qube/blob/main/docs/privacy-policy.md) 및 [웹사이트 개인정보 안내](https://www.qubeapp.eu/privacy).",
          "[가격](https://www.qubeapp.eu/pricing) 및 [이용 약관](https://www.qubeapp.eu/terms)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Jan](/ko/power-local-llm/jan-review) — 오프라인 채팅 앱.",
          "[AnythingLLM](/ko/power-local-llm/anythingllm-review) — 작업 공간 기반 문서 채팅.",
          "[LM Studio](/ko/power-local-llm/lm-studio-review) — 채팅 창을 갖춘 모델 실행기.",
          "[로컬 AI 디렉터리](/ko/directory) — 더 많은 로컬 AI 앱."
        ]
      }
    }
  }
}
