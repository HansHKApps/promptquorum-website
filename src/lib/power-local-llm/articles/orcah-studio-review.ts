// Orcah Studio Review (formerly Edit Mind): video knowledge base with natural-language search; paid native Mac app plus a free self-hosted Docker edition
// Slug: orcah-studio-review
// Facts read 2026-12-22 from the GitHub repository IliasHad/orcah-studio (README, LICENSE, releases 0.40.1, API), orcah.app (home, pricing, changelog, privacy policy, terms, about, MCP page). edit-mind.com redirects to orcah.app. Not hands-on tested, no network capture.
// Stale-project warning is OFF (last push to main 2026-11-18; release 0.40.1 on 2026-10-25; Mac app 0.2.9 on 2026-11-02).
// HQ flag MA from the governing-law clause of the terms (laws of Morocco, courts of Rabat); the privacy policy names no country.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/orcah-studio-review-hero-en.webp",
    title: "Orcah Studio Review (formerly Edit Mind): Video Search With a Free Docker Edition",
    seoTitle: "Orcah Studio Review: Video Search, Free Docker Edition",
    intro: "Orcah Studio, formerly called Edit Mind, indexes your video library and lets you search scenes in natural language. It comes as a native Mac app (free for the first 8 hours of footage, then a one-time licence) and as a free self-hosted Docker edition under AGPL-3.0. This review covers editions, setup, hardware, local AI and privacy.",
    metaDescription: "Orcah Studio Review (formerly Edit Mind): search your video library on your own hardware, with a free AGPL-3.0 Docker edition or a native Mac app.",
    twitterDescription: "Orcah Studio Review: natural-language video search on your own hardware, as a free Docker edition or a native Mac app.",
    audience: "Editors, archivists and home-lab users with large video libraries who want to find scenes by spoken words, faces or objects and want to know what runs on their own machine.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "orcah studio review",
    targetKeywords: [
      "orcah studio review",
      "edit mind video search",
      "local video indexing",
      "self-hosted video knowledge base",
      "orcah studio pricing"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Orcah Studio, formerly Edit Mind, lets you search your own video library in natural language, and its open-source Docker edition is free to self-host under AGPL-3.0.** The native Mac app for Apple Silicon is free for the first 8 hours of footage, then a one-time licence; the project calls the Mac app production-ready and the Docker edition not yet production-ready.",
    quickAnswerTop: {
      en: {
        question: "Does Orcah Studio keep my footage on my own machine?",
        answer: "According to the project, yes: the Mac app indexes and searches on the device and never uploads footage. An outside AI assistant you connect through MCP can read your library data and video files, and the Docker edition can use the cloud Gemini API if you choose it.",
        bullets: [
          "Mac app: free for 8 hours of footage, then $199 once until 11 January 2027 (regular $249); Docker edition free under AGPL-3.0.",
          "Mac app needs an Apple Silicon Mac with 16 GB of memory or more and macOS 14 or later.",
          "Mac app 0.5.2 was published on 30 December 2026; the latest Docker release on GitHub is 0.40.1 of 25 October 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get Orcah Studio",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "Set Up the Docker Edition",
        anchor: "setup"
      },
      {
        label: "What It Does",
        anchor: "what-is-orcah-studio"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Local AI and Limits",
        anchor: "local-ai-and-limits"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Privacy and Limits",
        anchor: "privacy"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Orcah Studio indexes your own video library and lets you search scenes by what was said, shown or heard, as a paid Mac app or a free Docker edition."
          },
          {
            type: "plain-terms",
            text: "You point it at a folder of videos, it transcribes and analyses them, and you search in plain language. The indexing and search run on your machine, and an optional agent and MCP server let other tools query the library."
          }
        ],
        items: [
          "Docker edition: AGPL-3.0, free, self-hosted; the README says it is in active development and not yet production-ready.",
          "Mac app: free for the first 8 hours, then $199 once until 11 January 2027 (regular $249), with future updates included and up to 3 devices. The free hours cover one Mac, require an email address, and do not include sending clips to an editor or MCP access.",
          "A headless Linux server version (beta) and an invite-only iPhone app pair with the Mac app.",
          "According to the project, Mac indexing, search and the agent’s language model run on the device after the models are downloaded.",
          "Latest versions: Mac app 0.5.2 (30 December 2026), Docker release 0.40.1 (25 October 2026)."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the repository, website, privacy policy and changelog; Orcah Studio was not hands-on tested."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Orcah Studio",
        content: [
          "**Download the Mac app from the website, or install the free Docker edition from GitHub.** The README offers a one-line installer script that asks for your video folder and whether to use a local Ollama model, Gemini or no AI, and needs Docker Desktop."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[orcah.app](https://orcah.app)"
          },
          {
            Item: "Pricing",
            Link: "[Orcah Studio pricing](https://orcah.app/pricing)"
          },
          {
            Item: "Source code (Docker edition)",
            Link: "[Orcah Studio on GitHub](https://github.com/IliasHad/orcah-studio)"
          },
          {
            Item: "Releases",
            Link: "[Releases](https://github.com/IliasHad/orcah-studio/releases)"
          },
          {
            Item: "Changelog (Mac app)",
            Link: "[Changelog](https://orcah.app/changelog)"
          },
          {
            Item: "MCP server page",
            Link: "[MCP server](https://orcah.app/mcp)"
          }
        ],
        note: "The Mac app is a separate, closed-source product from the Docker edition: it runs without Docker and sends clips to Premiere Pro and DaVinci Resolve or by drag into Final Cut Pro, according to the website. The project says sales of the app help fund the free Docker version."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Orcah Studio"
        ],
        rows: [
          {
            Attribute: "Version",
            "Orcah Studio": "Mac app 0.5.2; Docker 0.40.1"
          },
          {
            Attribute: "Released",
            "Orcah Studio": "30 December 2026 (Docker release 25 October 2026)"
          },
          {
            Attribute: "Last commit on main",
            "Orcah Studio": "30 December 2026"
          },
          {
            Attribute: "Licence",
            "Orcah Studio": "AGPL-3.0 (Docker edition); Mac app sold as a paid licence"
          },
          {
            Attribute: "Platform",
            "Orcah Studio": "macOS 14+ (Apple Silicon, 16 GB+), Linux server (beta), Docker on Mac, Linux, Windows"
          },
          {
            Attribute: "Price",
            "Orcah Studio": "Docker free; Mac app free for 8 hours, then $199 once until 11 January 2027 (regular $249)"
          },
          {
            Attribute: "Built with",
            "Orcah Studio": "TypeScript, Python, ChromaDB, PostgreSQL"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Set Up the Docker Edition",
        content: [
          "**Install Docker Desktop, run the installer and add a video folder.**"
        ],
        numberedItems: [
          "Install Docker Desktop and start it.",
          "Run `bash <(curl -fsSL https://raw.githubusercontent.com/IliasHad/orcah-studio/main/install.sh)` in Terminal (Git Bash or WSL on Windows).",
          "Answer the questions: video folder, then local Ollama, Gemini or no AI.",
          "Open `http://localhost:3745`, create an account, add the folder in Settings and click Rescan."
        ]
      },
      whatIs: {
        id: "what-is-orcah-studio",
        title: "What Orcah Studio Does",
        content: [
          "**Orcah Studio turns a folder of videos into a searchable knowledge base.** According to the README, it transcribes speech, recognises faces, objects and on-screen text, analyses scenes and stores multi-model embeddings in a ChromaDB vector database.",
          "You search by spoken words, people, objects, colour or sound, and the results land on the matching scene rather than the file. The website lists transcripts with speakers, face labeling, visual and audio match, and an AI video agent.",
          "The Mac app sends clips to Adobe Premiere Pro and DaVinci Resolve, and you can drag them into Final Cut Pro. Its MCP server page lists 49 tools that let clients such as Claude, Claude Code, Cursor, Codex and OpenCode query the indexed library. Both need the paid licence; the free plan has neither."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "**Find a quote.** Search for something that was said and jump to the scene.",
          "**Find a person or object.** Search by face, object or on-screen text.",
          "**Edit.** From the Mac app, send a clip to Premiere Pro or DaVinci Resolve, or drag it into Final Cut Pro."
        ]
      },
      details: {
        id: "local-ai-and-limits",
        title: "Local AI and Limits",
        content: [
          "**The Mac app runs its models on the device, while the Docker edition lets you choose local Ollama or the cloud Gemini API.** The site says the models download once, need about 20 GB of free space and then work offline."
        ],
        columns: [
          "Item",
          "What the project says",
          "Limit"
        ],
        rows: [
          {
            Item: "Mac app AI",
            "What the project says": "Indexing, search and the agent's language model run on the Mac, offline after model download",
            Limit: "16 GB+ memory; 8 GB and Intel Macs not supported"
          },
          {
            Item: "Docker edition AI",
            "What the project says": "Setup offers local Ollama (README example: qwen2.5:7b-instruct), Gemini API or no AI",
            Limit: "Gemini is a cloud service"
          },
          {
            Item: "Memory tiers",
            "What the project says": "16 GB: full search with short captions; 32 GB+: full scene descriptions",
            Limit: "Index depth depends on RAM"
          },
          {
            Item: "Project status",
            "What the project says": "README: the Mac app is production-ready; the Docker edition is not yet",
            Limit: "Expect incomplete features in the Docker edition"
          }
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware Requirements",
        items: [
          "**Mac app:** Apple Silicon, 16 GB of memory or more, macOS 14 or later, about 20 GB free for the models.",
          "**Docker edition:** x86-64 or ARM64; an NVIDIA GPU is optional through the `docker-compose.cuda.yml` file; the project publishes no minimum.",
          "**Full scene descriptions** in the Mac app need 32 GB of memory or more, per the project."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Ollama not reachable.** The README has you start it with `OLLAMA_HOST=0.0.0.0:11434 ollama serve` and pull the model first; that address exposes Ollama to your network, so use it only on a trusted one.",
          "**Folder not shared with Docker.** Add the video folder under Docker Desktop file sharing; it must match `HOST_MEDIA_PATH`.",
          "**Safari:** use `http://127.0.0.1:3745` instead of localhost.",
          "**GPU unused (user reports):** some issues say processing fell back to the CPU despite an NVIDIA card."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**Orcah Studio says your footage is never uploaded; its privacy policy also lists what the app does send.** This reading is of the policy dated 30 December 2026."
        ],
        items: [
          "The policy says indexing, transcription, face detection, embeddings and search run locally, and that no network is needed after the models are downloaded.",
          "The policy lists licence checks, a daily update check, model downloads and feedback you send; crash reports go to Sentry and are on by default (turn them off in Settings, Privacy). Place names, music identification, maps and Strava are off until you enable them. On the free plan the licence check carries the email you signed up with; activating a licence also sends your Mac’s name, chip, memory, macOS version and serial number.",
          "An outside assistant connected through MCP can access thumbnails, transcripts, names of people and places and file locations, and the video files if it can open files on your Mac.",
          "The website uses Google Analytics 4 and X and Reddit advertising pixels with consent in the EU, UK and Switzerland; elsewhere the policy treats a visit as permission.",
          "Face detection and clustering process biometric data; if your footage shows other people, data protection rules may apply to you.",
          "The terms are governed by the laws of Morocco, with disputes handled by the courts of Rabat, except where mandatory consumer law gives you local courts."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Orcah Studio vs. Alternatives",
        content: [
          "These photo and video library tools are also in the directory."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "Orcah Studio",
            "Pick it when": "You want to search spoken words, faces and objects across a video library",
            Price: "Docker free; Mac app $199 until 11 January 2027"
          },
          {
            Tool: "[Excire Foto](/power-local-llm/excire-foto-review)",
            "Pick it when": "You want AI search for photo libraries on Windows or Mac",
            Price: "One-time purchase"
          },
          {
            Tool: "[PhotoPrism](/power-local-llm/photoprism-review)",
            "Pick it when": "You want a self-hosted photo and video library with local AI labels",
            Price: "Free edition; paid plans"
          },
          {
            Tool: "[Home-Gallery](/power-local-llm/home-gallery-review)",
            "Pick it when": "You want a self-hosted photo and video web gallery",
            Price: "Free"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Orcah Studio the same as Edit Mind?",
            a: "Yes. The README says Orcah Studio was previously called Edit Mind, and edit-mind.com redirects to orcah.app. The repository and some package names still use the former name."
          },
          {
            q: "Is Orcah Studio free?",
            a: "The self-hosted Docker edition is free under AGPL-3.0. The Mac app indexes the first 8 hours of footage free; the licence costs $199 once until 11 January 2027 (regular $249), covers up to 3 devices and includes future updates, according to the pricing page. The free hours cover one Mac, require an email address, and do not include sending clips to an editor or MCP access."
          },
          {
            q: "Can I use Orcah Studio with local models only?",
            a: "According to the project, yes. The Mac app runs its models on the device, and the Docker setup offers a local Ollama option. Choosing Gemini in the Docker edition uses a cloud service."
          },
          {
            q: "Which platforms does Orcah Studio run on?",
            a: "The Mac app needs an Apple Silicon Mac with macOS 14 or later and 16 GB of memory or more. A Linux server version is in beta and the iPhone app is invite only. The Docker edition runs wherever Docker runs, on x86-64 or ARM64."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Orcah Studio suits people with large video libraries who want to search by speech, faces and objects on their own hardware, with a free Docker edition and a native Mac app.",
          "The reservations: the Docker edition is not yet production-ready, the Mac app needs 16 GB or more memory, Gemini in the Docker edition is a cloud service, and connected AI assistants can read your library."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/IliasHad/orcah-studio) — README and licence.",
          "[Releases](https://github.com/IliasHad/orcah-studio/releases) — release 0.40.1.",
          "[Pricing](https://orcah.app/pricing) — Mac app price. [Orcah Studio Free](https://orcah.app/free) — Free plan limits.",
          "[Privacy](https://orcah.app/privacy) — policy dated 30 December 2026.",
          "[Terms](https://orcah.app/terms-and-conditions) — governing law and contact.",
          "[Changelog](https://orcah.app/changelog) — Mac app releases.",
          "[Docker vs Mac](https://orcah.app/vs/docker-version) — editions compared, checked by the project 30 December 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Local Image, Video and Vision Tools Compared](/power-local-llm/local-llm-images-video-compared) — video and image tools side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    originalSource: "https://orcah.app",
    nugget: {
      angle: "free self-hosted Docker edition",
      fact: "Besides the paid Mac app, Orcah Studio has an open-source Docker edition (AGPL-3.0) that is free to self-host and offers a local Ollama option.",
      sourceUrl: "https://github.com/IliasHad/orcah-studio",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/orcah-studio-review-hero-de.webp",
    title: "Orcah Studio Rezension (früher Edit Mind): Videosuche mit Gratis-Docker-Edition",
    seoTitle: "Orcah Studio Rezension: Videosuche, Docker gratis",
    intro: "Orcah Studio, früher Edit Mind, indexiert Ihre Videosammlung und lässt Sie Szenen in natürlicher Sprache suchen. Es gibt eine native Mac-App (die ersten 8 Stunden Material kostenlos, danach eine einmalige Lizenz) und eine kostenlose selbst gehostete Docker-Edition unter AGPL-3.0. Diese Rezension behandelt Editionen, Einrichtung, Hardware, lokale KI und Datenschutz.",
    metaDescription: "Orcah Studio Rezension (früher Edit Mind): Videosammlung auf eigener Hardware durchsuchen, mit freier Docker-Edition (AGPL-3.0) oder nativer Mac-App.",
    twitterDescription: "Orcah Studio Rezension: Videosuche in natürlicher Sprache auf eigener Hardware, als freie Docker-Edition oder Mac-App.",
    audience: "Cutter, Archivare und Home-Lab-Nutzer mit großen Videobibliotheken, die Szenen anhand gesprochener Worte, Gesichter oder Objekte finden wollen und wissen möchten, was auf dem eigenen Rechner läuft.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "orcah studio review",
    targetKeywords: [
      "orcah studio test",
      "edit mind videosuche",
      "lokale video-indizierung",
      "selbst gehostete video-wissensdatenbank",
      "orcah studio preis"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mit Orcah Studio, früher Edit Mind, durchsuchen Sie Ihre eigene Videosammlung in natürlicher Sprache, und die Open-Source-Docker-Edition hosten Sie unter AGPL-3.0 kostenlos selbst.** Die native Mac-App für Apple Silicon ist für die ersten 8 Stunden Material kostenlos, danach folgt eine einmalige Lizenz; das Projekt nennt die Mac-App produktionsreif, die Docker-Edition noch nicht.",
    quickAnswerTop: {
      de: {
        question: "Bleibt mein Filmmaterial bei Orcah Studio auf meinem Rechner?",
        answer: "Laut Projekt ja: Die Mac-App indexiert und sucht auf dem Gerät und lädt kein Material hoch. Ein externer KI-Assistent, den Sie per MCP verbinden, kann Bibliotheksdaten und Videodateien lesen, und die Docker-Edition kann auf Wunsch die Cloud-API Gemini nutzen.",
        bullets: [
          "Mac-App: 8 Stunden Material kostenlos, danach bis 11. Januar 2027 einmalig 199 US-Dollar (regulär 249); Docker-Edition kostenlos unter AGPL-3.0.",
          "Die Mac-App braucht einen Mac mit Apple Silicon, mindestens 16 GB Speicher und macOS 14 oder neuer.",
          "Mac-App 0.5.2 erschien am 30. Dezember 2026; das neueste Docker-Release auf GitHub ist 0.40.1 vom 25. Oktober 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Orcah Studio holen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Docker-Edition einrichten",
        anchor: "setup"
      },
      {
        label: "Was es leistet",
        anchor: "what-is-orcah-studio"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Lokale KI und Grenzen",
        anchor: "local-ai-and-limits"
      },
      {
        label: "Hardwareanforderungen",
        anchor: "hardware"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenschutz und Grenzen",
        anchor: "privacy"
      },
      {
        label: "Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Orcah Studio indexiert Ihre eigene Videobibliothek und lässt Sie Szenen nach Gesprochenem, Sichtbarem oder Hörbarem suchen, als kostenpflichtige Mac-App oder kostenlose Docker-Edition."
          },
          {
            type: "plain-terms",
            text: "Sie zeigen auf einen Ordner mit Videos, die Software transkribiert und analysiert sie, und Sie suchen in normaler Sprache. Indexierung und Suche laufen auf Ihrem Rechner, ein optionaler Agent und ein MCP-Server lassen andere Werkzeuge die Bibliothek abfragen."
          }
        ],
        items: [
          "Docker-Edition: AGPL-3.0, kostenlos, selbst gehostet; laut README in aktiver Entwicklung und noch nicht produktionsreif.",
          "Mac-App: erste 8 Stunden kostenlos, danach bis 11. Januar 2027 einmalig 199 US-Dollar (regulär 249), künftige Updates inklusive, bis zu 3 Geräte. Die Gratis-Stunden gelten für einen Mac, erfordern eine E-Mail-Adresse und enthalten weder das Senden von Clips an ein Schnittprogramm noch den MCP-Zugriff.",
          "Eine Linux-Server-Version ohne Oberfläche (Beta) und eine iPhone-App nur auf Einladung koppeln sich mit der Mac-App.",
          "Laut Projekt laufen Indexierung, Suche und das Sprachmodell des Agenten auf dem Mac, nachdem die Modelle geladen sind.",
          "Neueste Versionen: Mac-App 0.5.2 (30. Dezember 2026), Docker-Release 0.40.1 (25. Oktober 2026)."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind Repository, Website, Datenschutzerklärung und Änderungsprotokoll; Orcah Studio wurde nicht selbst getestet."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Orcah Studio beziehen",
        content: [
          "**Laden Sie die Mac-App von der Website oder installieren Sie die kostenlose Docker-Edition von GitHub.** Das README bietet ein einzeiliges Installationsskript, das nach Videoordner und lokalem Ollama-Modell, Gemini oder keiner KI fragt und Docker Desktop braucht."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[orcah.app](https://orcah.app)"
          },
          {
            Angebot: "Preise",
            Link: "[Orcah Studio pricing](https://orcah.app/pricing)"
          },
          {
            Angebot: "Quellcode (Docker-Edition)",
            Link: "[Orcah Studio on GitHub](https://github.com/IliasHad/orcah-studio)"
          },
          {
            Angebot: "Releases",
            Link: "[Releases](https://github.com/IliasHad/orcah-studio/releases)"
          },
          {
            Angebot: "Changelog (Mac-App)",
            Link: "[Changelog](https://orcah.app/changelog)"
          },
          {
            Angebot: "Seite zum MCP-Server",
            Link: "[MCP server](https://orcah.app/mcp)"
          }
        ],
        note: "Die Mac-App ist ein eigenes, nicht quelloffenes Produkt: Sie läuft ohne Docker und sendet laut Website Clips an Premiere Pro und DaVinci Resolve, in Final Cut Pro ziehen Sie sie hinein. Laut Projekt finanziert der Verkauf der App die kostenlose Docker-Version mit."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Orcah Studio"
        ],
        rows: [
          {
            Merkmal: "Version",
            "Orcah Studio": "Mac-App 0.5.2; Docker 0.40.1"
          },
          {
            Merkmal: "Veröffentlicht",
            "Orcah Studio": "30. Dezember 2026 (Docker-Release 25. Oktober 2026)"
          },
          {
            Merkmal: "Letzter Commit auf main",
            "Orcah Studio": "30. Dezember 2026"
          },
          {
            Merkmal: "Lizenz",
            "Orcah Studio": "AGPL-3.0 (Docker-Edition); Mac-App als kostenpflichtige Lizenz"
          },
          {
            Merkmal: "Plattform",
            "Orcah Studio": "macOS 14+ (Apple Silicon, ab 16 GB), Linux-Server (Beta), Docker auf Mac, Linux, Windows"
          },
          {
            Merkmal: "Preis",
            "Orcah Studio": "Docker kostenlos; Mac-App 8 Stunden gratis, dann bis 11. Januar 2027 einmalig $199 (regulär $249)"
          },
          {
            Merkmal: "Gebaut mit",
            "Orcah Studio": "TypeScript, Python, ChromaDB, PostgreSQL"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Docker-Edition einrichten",
        content: [
          "**Docker Desktop installieren, Installer ausführen und Videoordner hinzufügen.**"
        ],
        numberedItems: [
          "Installieren und starten Sie Docker Desktop.",
          "Führen Sie `bash <(curl -fsSL https://raw.githubusercontent.com/IliasHad/orcah-studio/main/install.sh)` im Terminal aus (unter Windows in Git Bash oder WSL).",
          "Beantworten Sie die Fragen: Videoordner, dann lokales Ollama, Gemini oder keine KI.",
          "Öffnen Sie `http://localhost:3745`, legen Sie ein Konto an, fügen Sie den Ordner in den Einstellungen hinzu und klicken Sie auf Rescan."
        ]
      },
      whatIs: {
        id: "what-is-orcah-studio",
        title: "Was Orcah Studio leistet",
        content: [
          "**Orcah Studio macht aus einem Ordner voller Videos eine durchsuchbare Wissensdatenbank.** Laut README transkribiert es Sprache, erkennt Gesichter, Objekte und Text im Bild, analysiert Szenen und speichert Multi-Modell-Embeddings in der Vektordatenbank ChromaDB.",
          "Sie suchen nach gesprochenen Worten, Personen, Objekten, Farbe oder Klang, und die Treffer führen zur passenden Szene statt nur zur Datei. Die Website nennt Transkripte mit Sprechern, Gesichtsmarkierung, visuellen und akustischen Abgleich sowie einen KI-Videoagenten.",
          "Die Mac-App sendet Clips an Adobe Premiere Pro und DaVinci Resolve, in Final Cut Pro ziehen Sie sie hinein. Die Seite zum MCP-Server listet 49 Werkzeuge, mit denen Clients wie Claude, Claude Code, Cursor, Codex und OpenCode die indexierte Bibliothek abfragen. Beides setzt die kostenpflichtige Lizenz voraus; im Gratis-Tarif fehlt es."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**Zitat finden.** Suchen Sie nach etwas Gesagtem und springen Sie zur Szene.",
          "**Person oder Objekt finden.** Suche nach Gesicht, Objekt oder Text im Bild.",
          "**Schneiden.** Senden Sie aus der Mac-App einen Clip an Premiere Pro oder DaVinci Resolve oder ziehen Sie ihn in Final Cut Pro."
        ]
      },
      details: {
        id: "local-ai-and-limits",
        title: "Lokale KI und Grenzen",
        content: [
          "**Die Mac-App führt ihre Modelle auf dem Gerät aus, die Docker-Edition lässt Sie zwischen lokalem Ollama und der Cloud-API Gemini wählen.** Laut Website werden die Modelle einmal heruntergeladen, brauchen etwa 20 GB freien Speicher und arbeiten danach offline."
        ],
        columns: [
          "Punkt",
          "Aussage des Projekts",
          "Grenze"
        ],
        rows: [
          {
            Punkt: "KI der Mac-App",
            "Aussage des Projekts": "Indexierung, Suche und das Sprachmodell des Agenten laufen auf dem Mac, nach dem Modell-Download offline",
            Grenze: "16 GB+ Speicher; 8 GB und Intel-Macs nicht unterstützt"
          },
          {
            Punkt: "KI der Docker-Edition",
            "Aussage des Projekts": "Einrichtung bietet lokales Ollama (README-Beispiel: qwen2.5:7b-instruct), Gemini-API oder keine KI",
            Grenze: "Gemini ist ein Cloud-Dienst"
          },
          {
            Punkt: "Speicherstufen",
            "Aussage des Projekts": "16 GB: volle Suche mit kurzen Bildbeschreibungen; 32 GB+: vollständige Szenenbeschreibungen",
            Grenze: "Indextiefe hängt vom RAM ab"
          },
          {
            Punkt: "Projektstatus",
            "Aussage des Projekts": "README: Mac-App produktionsreif, Docker-Edition noch nicht",
            Grenze: "In der Docker-Edition mit unfertigen Funktionen rechnen"
          }
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardwareanforderungen",
        items: [
          "**Mac-App:** Apple Silicon, mindestens 16 GB Speicher, macOS 14 oder neuer, rund 20 GB frei für die Modelle.",
          "**Docker-Edition:** x86-64 oder ARM64; eine NVIDIA-GPU ist optional über die Datei `docker-compose.cuda.yml`; ein Minimum nennt das Projekt nicht.",
          "**Vollständige Szenenbeschreibungen** in der Mac-App brauchen laut Projekt mindestens 32 GB Speicher."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Ollama nicht erreichbar.** Laut README starten Sie es mit `OLLAMA_HOST=0.0.0.0:11434 ollama serve` und laden vorher das Modell; diese Adresse macht Ollama im Netzwerk sichtbar, nutzen Sie sie nur in einem vertrauenswürdigen.",
          "**Ordner nicht für Docker freigegeben.** Tragen Sie den Videoordner in der Dateifreigabe von Docker Desktop ein; er muss zu `HOST_MEDIA_PATH` passen.",
          "**Safari:** `http://127.0.0.1:3745` statt localhost verwenden.",
          "**GPU ungenutzt (Nutzerberichte):** Einzelne Issues melden, dass trotz NVIDIA-Karte auf der CPU gerechnet wurde."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Orcah Studio sagt, Ihr Material werde nie hochgeladen; die Datenschutzerklärung nennt auch, was die App dennoch sendet.** Gelesen wurde die Fassung vom 30. Dezember 2026."
        ],
        items: [
          "Laut Erklärung laufen Indexierung, Transkription, Gesichtserkennung, Embeddings und Suche lokal, und nach dem Laden der Modelle ist kein Netz nötig.",
          "Die Erklärung nennt Lizenzprüfungen, einen täglichen Update-Check, Modell-Downloads und von Ihnen gesendetes Feedback; Absturzberichte gehen an Sentry und sind standardmäßig an (abschaltbar unter Settings, Privacy). Ortsnamen, Musikerkennung, Karten und Strava sind bis zur Aktivierung aus. Im Gratis-Tarif wird bei der Lizenzprüfung Ihre Anmelde-E-Mail übermittelt; beim Aktivieren einer Lizenz gehen auch Name, Chip, Arbeitsspeicher, macOS-Version und Seriennummer Ihres Mac mit.",
          "Ein per MCP verbundener externer Assistent kann auf Vorschaubilder, Transkripte, Namen von Personen und Orten und Dateipfade zugreifen, auf die Videodateien selbst, wenn er Dateien auf Ihrem Mac öffnen kann.",
          "Die Website nutzt Google Analytics 4 sowie Werbepixel von X und Reddit, in EU, Großbritannien und Schweiz nur mit Einwilligung; anderswo wertet die Erklärung den Besuch als Zustimmung.",
          "Gesichtserkennung und -gruppierung verarbeiten biometrische Daten; zeigt Ihr Material andere Personen, können für Sie Datenschutzregeln gelten.",
          "Die Nutzungsbedingungen unterliegen marokkanischem Recht mit Gerichtsstand Rabat, außer zwingendes Verbraucherrecht gibt Ihnen Ihre örtlichen Gerichte."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Orcah Studio im Vergleich mit Alternativen",
        content: [
          "Diese Werkzeuge für Foto- und Videobibliotheken stehen ebenfalls im Verzeichnis."
        ],
        columns: [
          "Werkzeug",
          "Wählen Sie es, wenn",
          "Preis"
        ],
        rows: [
          {
            Werkzeug: "Orcah Studio",
            "Wählen Sie es, wenn": "Sie gesprochene Worte, Gesichter und Objekte in einer Videobibliothek suchen wollen",
            Preis: "Docker kostenlos; Mac-App $199 bis 11. Januar 2027"
          },
          {
            Werkzeug: "[Excire Foto](/de/power-local-llm/excire-foto-review)",
            "Wählen Sie es, wenn": "Sie KI-Suche für Fotobibliotheken unter Windows oder Mac wollen",
            Preis: "Einmalkauf"
          },
          {
            Werkzeug: "[PhotoPrism](/de/power-local-llm/photoprism-review)",
            "Wählen Sie es, wenn": "Sie eine selbst gehostete Foto- und Videobibliothek mit lokalen KI-Labels wollen",
            Preis: "Gratis-Edition; Bezahlpläne"
          },
          {
            Werkzeug: "[Home-Gallery](/de/power-local-llm/home-gallery-review)",
            "Wählen Sie es, wenn": "Sie eine selbst gehostete Web-Galerie für Fotos und Videos wollen",
            Preis: "Kostenlos"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Orcah Studio dasselbe wie Edit Mind?",
            a: "Ja. Laut README hieß Orcah Studio früher Edit Mind, und edit-mind.com leitet auf orcah.app weiter. Repository und einige Paketnamen tragen noch den alten Namen."
          },
          {
            q: "Ist Orcah Studio kostenlos?",
            a: "Die selbst gehostete Docker-Edition ist unter AGPL-3.0 kostenlos. Die Mac-App indexiert die ersten 8 Stunden Material gratis; die Lizenz kostet laut Preisseite bis 11. Januar 2027 einmalig 199 US-Dollar (regulär 249), gilt für bis zu 3 Geräte und enthält künftige Updates. Preise in US-Dollar; die Preise in Deutschland können abweichen. Die Gratis-Stunden gelten für einen Mac, erfordern eine E-Mail-Adresse und enthalten weder das Senden von Clips an ein Schnittprogramm noch den MCP-Zugriff."
          },
          {
            q: "Kann ich Orcah Studio nur mit lokalen Modellen nutzen?",
            a: "Laut Projekt ja. Die Mac-App führt ihre Modelle auf dem Gerät aus, und die Docker-Einrichtung bietet eine lokale Ollama-Option. Wer in der Docker-Edition Gemini wählt, nutzt einen Cloud-Dienst."
          },
          {
            q: "Auf welchen Plattformen läuft Orcah Studio?",
            a: "Die Mac-App braucht einen Mac mit Apple Silicon, macOS 14 oder neuer und mindestens 16 GB Speicher. Eine Linux-Server-Version ist in der Beta, die iPhone-App nur auf Einladung erhältlich. Die Docker-Edition läuft überall, wo Docker läuft, auf x86-64 oder ARM64."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Orcah Studio eignet sich für große Videosammlungen, die Sie auf eigener Hardware nach Sprache, Gesichtern und Objekten durchsuchen wollen, mit freier Docker-Edition und nativer Mac-App.",
          "Vorbehalte: Die Docker-Edition ist noch nicht produktionsreif, die Mac-App braucht mindestens 16 GB, Gemini in der Docker-Edition ist ein Cloud-Dienst, und verbundene KI-Assistenten können Ihre Bibliothek lesen."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/IliasHad/orcah-studio) — README und Lizenz.",
          "[Releases](https://github.com/IliasHad/orcah-studio/releases) — Release 0.40.1.",
          "[Pricing](https://orcah.app/pricing) — Preis der Mac-App. [Orcah Studio Free](https://orcah.app/free) — Grenzen des Gratis-Tarifs.",
          "[Datenschutz](https://orcah.app/privacy) — Fassung vom 30. Dezember 2026.",
          "[Terms](https://orcah.app/terms-and-conditions) — anwendbares Recht und Kontakt.",
          "[Changelog](https://orcah.app/changelog) — Releases der Mac-App.",
          "[Docker vs Mac](https://orcah.app/vs/docker-version) — Editionen im Vergleich, Stand laut Projekt 30. Dezember 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Lokale Bild-, Video- und Vision-Werkzeuge im Vergleich](/de/power-local-llm/local-llm-images-video-compared) — Bild- und Videowerkzeuge nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/orcah-studio-review-hero-es.webp",
    title: "Reseña de Orcah Studio (antes Edit Mind): búsqueda de vídeo con Docker gratis",
    seoTitle: "Reseña de Orcah Studio: busca vídeo, Docker gratis",
    intro: "Orcah Studio, antes llamado Edit Mind, indexa tu videoteca y permite buscar escenas en lenguaje natural. Existe como app nativa para Mac (gratis las primeras 8 horas de material, después licencia de pago único) y como edición Docker autoalojada gratuita bajo AGPL-3.0. Esta reseña cubre ediciones, instalación, hardware, IA local y privacidad.",
    metaDescription: "Reseña de Orcah Studio (antes Edit Mind): busca en tu videoteca en tu propio hardware, con edición Docker gratuita (AGPL-3.0) o app nativa para Mac.",
    twitterDescription: "Reseña de Orcah Studio: búsqueda de vídeo en lenguaje natural en tu hardware, como Docker gratuito o app para Mac.",
    audience: "Editores, archivistas y usuarios de home lab con bibliotecas de vídeo grandes que quieren encontrar escenas por palabras habladas, caras u objetos y saber qué se ejecuta en su propio equipo.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "orcah studio review",
    targetKeywords: [
      "reseña orcah studio",
      "edit mind búsqueda de vídeo",
      "indexación local de vídeo",
      "base de conocimiento de vídeo autoalojada",
      "precio orcah studio"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Orcah Studio, antes Edit Mind, te permite buscar en tu propia videoteca en lenguaje natural, y su edición Docker de código abierto se autoaloja gratis bajo AGPL-3.0.** La app nativa para Mac con Apple Silicon es gratis las primeras 8 horas de material y después requiere una licencia de pago único; el proyecto da la app de Mac por lista para producción y la edición Docker todavía no.",
    quickAnswerTop: {
      es: {
        question: "¿Orcah Studio mantiene mis grabaciones en mi propio equipo?",
        answer: "Según el proyecto, sí: la app de Mac indexa y busca en el equipo y nunca sube tu material. Un asistente de IA externo conectado por MCP puede leer los datos de la biblioteca y los archivos de vídeo, y la edición Docker puede usar la API en la nube de Gemini si la eliges.",
        bullets: [
          "App de Mac: gratis 8 horas de material, luego $199 en un pago hasta el 11 de enero de 2027 (precio normal $249); edición Docker gratis bajo AGPL-3.0.",
          "La app de Mac necesita un Mac con Apple Silicon, 16 GB de memoria o más y macOS 14 o posterior.",
          "La app de Mac 0.5.2 salió el 30 de diciembre de 2026; la última versión Docker en GitHub es la 0.40.1 del 25 de octubre de 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obtener Orcah Studio",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Instalar la edición Docker",
        anchor: "setup"
      },
      {
        label: "Qué hace",
        anchor: "what-is-orcah-studio"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "IA local y límites",
        anchor: "local-ai-and-limits"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidad y límites",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Orcah Studio indexa tu propia biblioteca de vídeo y permite buscar escenas por lo dicho, lo visto o lo oído, como app de pago para Mac o edición Docker gratuita."
          },
          {
            type: "plain-terms",
            text: "Indicas una carpeta con vídeos, el programa los transcribe y analiza, y buscas en lenguaje normal. La indexación y la búsqueda se ejecutan en tu equipo, y un agente opcional y un servidor MCP permiten que otras herramientas consulten la biblioteca."
          }
        ],
        items: [
          "Edición Docker: AGPL-3.0, gratuita y autoalojada; el README dice que está en desarrollo activo y aún no está lista para producción.",
          "App de Mac: primeras 8 horas gratis, luego $199 en un pago hasta el 11 de enero de 2027 (precio normal $249), con actualizaciones futuras incluidas y hasta 3 dispositivos. Las horas gratis valen para un solo Mac, requieren una dirección de correo y no incluyen el envío de clips a un editor ni el acceso MCP.",
          "Una versión de servidor Linux sin interfaz (beta) y una app de iPhone solo con invitación se emparejan con la app de Mac.",
          "Según el proyecto, la indexación, la búsqueda y el modelo de lenguaje del agente funcionan en el Mac una vez descargados los modelos.",
          "Últimas versiones: app de Mac 0.5.2 (30 de diciembre de 2026), Docker 0.40.1 (25 de octubre de 2026)."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el repositorio, la web, la política de privacidad y el registro de cambios; no hemos probado Orcah Studio."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguir Orcah Studio",
        content: [
          "**Descarga la app de Mac en la web o instala la edición Docker gratuita desde GitHub.** El README ofrece un instalador de una línea que pregunta por la carpeta de vídeos y por un modelo Ollama local, Gemini o ninguna IA; requiere Docker Desktop."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[orcah.app](https://orcah.app)"
          },
          {
            Elemento: "Precios",
            Enlace: "[Orcah Studio pricing](https://orcah.app/pricing)"
          },
          {
            Elemento: "Código fuente (edición Docker)",
            Enlace: "[Orcah Studio on GitHub](https://github.com/IliasHad/orcah-studio)"
          },
          {
            Elemento: "Versiones",
            Enlace: "[Releases](https://github.com/IliasHad/orcah-studio/releases)"
          },
          {
            Elemento: "Registro de cambios (app para Mac)",
            Enlace: "[Changelog](https://orcah.app/changelog)"
          },
          {
            Elemento: "Página del servidor MCP",
            Enlace: "[MCP server](https://orcah.app/mcp)"
          }
        ],
        note: "La app de Mac es un producto aparte y de código cerrado: funciona sin Docker y, según la web, envía clips a Premiere Pro y DaVinci Resolve; en Final Cut Pro se arrastran. El proyecto dice que las ventas de la app ayudan a financiar la versión Docker gratuita."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Orcah Studio"
        ],
        rows: [
          {
            Atributo: "Versión",
            "Orcah Studio": "App de Mac 0.5.2; Docker 0.40.1"
          },
          {
            Atributo: "Publicada",
            "Orcah Studio": "30 de diciembre de 2026 (Docker: 25 de octubre de 2026)"
          },
          {
            Atributo: "Último commit en main",
            "Orcah Studio": "30 de diciembre de 2026"
          },
          {
            Atributo: "Licencia",
            "Orcah Studio": "AGPL-3.0 (edición Docker); app para Mac con licencia de pago"
          },
          {
            Atributo: "Plataforma",
            "Orcah Studio": "macOS 14+ (Apple Silicon, 16 GB+), servidor Linux (beta), Docker en Mac, Linux, Windows"
          },
          {
            Atributo: "Precio",
            "Orcah Studio": "Docker gratis; app de Mac gratis 8 horas, luego $199 una vez hasta el 11 de enero de 2027 ($249 normal)"
          },
          {
            Atributo: "Creado con",
            "Orcah Studio": "TypeScript, Python, ChromaDB, PostgreSQL"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Instalar la edición Docker",
        content: [
          "**Instala Docker Desktop, ejecuta el instalador y añade una carpeta de vídeos.**"
        ],
        numberedItems: [
          "Instala e inicia Docker Desktop.",
          "Ejecuta `bash <(curl -fsSL https://raw.githubusercontent.com/IliasHad/orcah-studio/main/install.sh)` en la terminal (Git Bash o WSL en Windows).",
          "Responde: carpeta de vídeos y después Ollama local, Gemini o sin IA.",
          "Abre `http://localhost:3745`, crea una cuenta, añade la carpeta en los ajustes y pulsa Rescan."
        ]
      },
      whatIs: {
        id: "what-is-orcah-studio",
        title: "Qué hace Orcah Studio",
        content: [
          "**Orcah Studio convierte una carpeta de vídeos en una base de conocimiento en la que se puede buscar.** Según el README, transcribe el habla, reconoce caras, objetos y texto en pantalla, analiza escenas y guarda embeddings multimodelo en la base de datos vectorial ChromaDB.",
          "Buscas por palabras habladas, personas, objetos, color o sonido, y los resultados llevan a la escena concreta y no solo al archivo. El sitio web menciona transcripciones con hablantes, etiquetado de caras, coincidencia visual y de audio, y un agente de vídeo con IA.",
          "La app de Mac envía clips a Adobe Premiere Pro y DaVinci Resolve, y puedes arrastrarlos a Final Cut Pro. La página del servidor MCP enumera 49 herramientas para que clientes como Claude, Claude Code, Cursor, Codex y OpenCode consulten la biblioteca indexada. Ambas funciones requieren la licencia de pago; el plan gratuito no las incluye."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Encontrar una frase.** Busca algo que se dijo y salta a la escena.",
          "**Encontrar una persona u objeto.** Busca por cara, objeto o texto en pantalla.",
          "**Editar.** Desde la app de Mac, envía un clip a Premiere Pro o DaVinci Resolve, o arrástralo a Final Cut Pro."
        ]
      },
      details: {
        id: "local-ai-and-limits",
        title: "IA local y límites",
        content: [
          "**La app para Mac ejecuta sus modelos en el dispositivo, mientras que la edición Docker permite elegir Ollama local o la API en la nube de Gemini.** El sitio indica que los modelos se descargan una vez, necesitan unos 20 GB libres y luego funcionan sin conexión."
        ],
        columns: [
          "Elemento",
          "Qué dice el proyecto",
          "Límite"
        ],
        rows: [
          {
            Elemento: "IA de la app para Mac",
            "Qué dice el proyecto": "La indexación, la búsqueda y el modelo de lenguaje del agente se ejecutan en el Mac, sin conexión tras descargar los modelos",
            "Límite": "16 GB+ de memoria; sin soporte para 8 GB ni Mac Intel"
          },
          {
            Elemento: "IA de la edición Docker",
            "Qué dice el proyecto": "La configuración ofrece Ollama local (ejemplo del README: qwen2.5:7b-instruct), API de Gemini o ninguna IA",
            "Límite": "Gemini es un servicio en la nube"
          },
          {
            Elemento: "Niveles de memoria",
            "Qué dice el proyecto": "16 GB: búsqueda completa con descripciones cortas; 32 GB+: descripciones completas de escenas",
            "Límite": "La profundidad del índice depende de la RAM"
          },
          {
            Elemento: "Estado del proyecto",
            "Qué dice el proyecto": "README: app de Mac lista para producción; la edición Docker aún no",
            "Límite": "Espera funciones incompletas en la edición Docker"
          }
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        items: [
          "**App de Mac:** Apple Silicon, 16 GB de memoria o más, macOS 14 o posterior y unos 20 GB libres para los modelos.",
          "**Edición Docker:** x86-64 o ARM64; GPU NVIDIA opcional con el archivo `docker-compose.cuda.yml`; no se publica un mínimo.",
          "**Las descripciones de escena completas** en la app de Mac requieren 32 GB de memoria o más, según el proyecto."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Ollama no responde.** El README indica iniciarlo con `OLLAMA_HOST=0.0.0.0:11434 ollama serve` y descargar antes el modelo; esa dirección expone Ollama en la red, úsala solo en una de confianza.",
          "**Carpeta no compartida con Docker.** Añade la carpeta de vídeos al uso compartido de archivos de Docker Desktop; debe coincidir con `HOST_MEDIA_PATH`.",
          "**Safari:** usa `http://127.0.0.1:3745` en lugar de localhost.",
          "**GPU sin usar (informes de usuarios):** algunas incidencias indican que se usó la CPU pese a tener una tarjeta NVIDIA."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**Orcah Studio afirma que tu material nunca se sube; su política de privacidad también enumera lo que la app sí envía.** Se leyó la versión del 30 de diciembre de 2026."
        ],
        items: [
          "Según la política, la indexación, la transcripción, la detección de caras, los embeddings y la búsqueda se ejecutan en local, y no hace falta red tras descargar los modelos.",
          "La política enumera la comprobación de licencia, una búsqueda diaria de actualizaciones, descargas de modelos y los comentarios que envíes; los informes de fallos van a Sentry y vienen activados (se desactivan en Settings, Privacy). Nombres de lugares, identificación de música, mapas y Strava están apagados hasta que los actives. En el plan gratuito, la comprobación envía el correo con el que te registraste; al activar una licencia se envían además el nombre, el chip, la memoria, la versión de macOS y el número de serie de tu Mac.",
          "Un asistente externo conectado por MCP puede acceder a miniaturas, transcripciones, nombres de personas y lugares y ubicaciones de archivos, y a los vídeos si puede abrir archivos en tu Mac.",
          "La web usa Google Analytics 4 y píxeles publicitarios de X y Reddit, con consentimiento en la UE, Reino Unido y Suiza; en otros lugares la política considera la visita como permiso.",
          "La detección y agrupación de caras trata datos biométricos; si tu material muestra a otras personas, pueden aplicarte normas de protección de datos.",
          "Los términos se rigen por las leyes de Marruecos, con los tribunales de Rabat, salvo que la normativa imperativa de consumo te dé tus tribunales locales."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Orcah Studio frente a alternativas",
        content: [
          "Estas herramientas de bibliotecas de fotos y vídeo también están en el directorio."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "Orcah Studio",
            "Elígela si": "Quieres buscar palabras habladas, caras y objetos en una biblioteca de vídeo",
            Precio: "Docker gratis; app de Mac $199 hasta el 11 de enero de 2027"
          },
          {
            Herramienta: "[Excire Foto](/es/power-local-llm/excire-foto-review)",
            "Elígela si": "Quieres búsqueda con IA en bibliotecas de fotos en Windows o Mac",
            Precio: "Compra única"
          },
          {
            Herramienta: "[PhotoPrism](/es/power-local-llm/photoprism-review)",
            "Elígela si": "Quieres una biblioteca de fotos y vídeo autoalojada con etiquetas de IA locales",
            Precio: "Edición gratuita; planes de pago"
          },
          {
            Herramienta: "[Home-Gallery](/es/power-local-llm/home-gallery-review)",
            "Elígela si": "Quieres una galería web autoalojada de fotos y vídeos",
            Precio: "Gratis"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Orcah Studio es lo mismo que Edit Mind?",
            a: "Sí. El README dice que Orcah Studio se llamaba antes Edit Mind, y edit-mind.com redirige a orcah.app. El repositorio y algunos nombres de paquetes aún usan el nombre anterior."
          },
          {
            q: "¿Orcah Studio es gratis?",
            a: "La edición Docker autoalojada es gratuita bajo AGPL-3.0. La app de Mac indexa gratis las primeras 8 horas; según la página de precios, la licencia cuesta $199 en un pago hasta el 11 de enero de 2027 (normal $249), cubre hasta 3 dispositivos e incluye futuras actualizaciones. Los precios en tu país pueden variar según impuestos locales. Las horas gratis valen para un solo Mac, requieren una dirección de correo y no incluyen el envío de clips a un editor ni el acceso MCP."
          },
          {
            q: "¿Puedo usar Orcah Studio solo con modelos locales?",
            a: "Según el proyecto, sí. La app para Mac ejecuta sus modelos en el dispositivo y la configuración Docker ofrece una opción local de Ollama. Elegir Gemini en la edición Docker usa un servicio en la nube."
          },
          {
            q: "¿En qué plataformas funciona Orcah Studio?",
            a: "La app de Mac requiere un Mac con Apple Silicon, macOS 14 o posterior y 16 GB de memoria o más. Hay una versión de servidor Linux en beta y la app de iPhone es solo con invitación. La edición Docker funciona donde funcione Docker, en x86-64 o ARM64."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Orcah Studio encaja con videotecas grandes que quieras consultar por voz, caras y objetos en tu propio hardware, con edición Docker gratuita y app nativa para Mac.",
          "Las reservas: la edición Docker aún no está lista para producción, la app de Mac pide 16 GB o más, Gemini es un servicio en la nube en la edición Docker y los asistentes de IA conectados pueden leer tu biblioteca."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/IliasHad/orcah-studio) — README y licencia.",
          "[Releases](https://github.com/IliasHad/orcah-studio/releases) — versión 0.40.1.",
          "[Pricing](https://orcah.app/pricing) — precio de la app para Mac. [Orcah Studio Free](https://orcah.app/free) — límites del plan gratuito.",
          "[Privacidad](https://orcah.app/privacy) — política del 30 de diciembre de 2026.",
          "[Terms](https://orcah.app/terms-and-conditions) — ley aplicable y contacto.",
          "[Changelog](https://orcah.app/changelog) — versiones de la app para Mac.",
          "[Docker vs Mac](https://orcah.app/vs/docker-version) — comparación de ediciones, fechada por el proyecto el 30 de diciembre de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Herramientas locales de imagen, vídeo y visión comparadas](/es/power-local-llm/local-llm-images-video-compared) — herramientas de imagen y vídeo una al lado de otra.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/orcah-studio-review-hero-fr.webp",
    title: "Avis Orcah Studio (ex-Edit Mind) : recherche vidéo, édition Docker gratuite",
    seoTitle: "Avis Orcah Studio : recherche vidéo, Docker gratuit",
    intro: "Orcah Studio, anciennement Edit Mind, indexe votre vidéothèque et permet de chercher des scènes en langage naturel. Il existe en application Mac native (gratuite pour les 8 premières heures de rushes, puis licence unique) et en édition Docker auto-hébergée gratuite sous AGPL-3.0. Cet avis couvre les éditions, l’installation, le matériel, l’IA locale et la confidentialité.",
    metaDescription: "Avis Orcah Studio (ex-Edit Mind) : cherchez dans votre vidéothèque sur votre matériel, avec l’édition Docker gratuite (AGPL-3.0) ou l’app Mac native.",
    twitterDescription: "Avis Orcah Studio : recherche vidéo en langage naturel sur votre matériel, en édition Docker gratuite ou en app Mac.",
    audience: "Monteurs, archivistes et utilisateurs de home lab dotés de grandes vidéothèques, qui veulent retrouver des scènes par les paroles, les visages ou les objets et savoir ce qui tourne sur leur propre machine.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "orcah studio review",
    targetKeywords: [
      "test orcah studio",
      "edit mind recherche vidéo",
      "indexation vidéo locale",
      "base de connaissances vidéo auto-hébergée",
      "prix orcah studio"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Orcah Studio, anciennement Edit Mind, permet de chercher dans votre propre vidéothèque en langage naturel, et son édition Docker open source s’auto-héberge gratuitement sous AGPL-3.0.** L’app Mac native pour Apple Silicon est gratuite pour les 8 premières heures de rushes, puis demande une licence unique ; le projet dit l’app Mac prête pour la production et l’édition Docker pas encore.",
    quickAnswerTop: {
      fr: {
        question: "Orcah Studio garde-t-il mes rushes sur ma propre machine ?",
        answer: "Selon le projet, oui : l’app Mac indexe et cherche sur l’appareil et n’envoie jamais vos rushes. Un assistant IA externe connecté via MCP peut lire les données de la bibliothèque et les fichiers vidéo, et l’édition Docker peut utiliser l’API cloud Gemini si vous la choisissez.",
        bullets: [
          "App Mac : gratuite pour 8 heures de rushes, puis 199 $ en une fois jusqu’au 11 janvier 2027 (249 $ au tarif normal) ; édition Docker gratuite sous AGPL-3.0.",
          "L’app Mac exige un Mac Apple Silicon avec 16 Go de mémoire ou plus et macOS 14 ou ultérieur.",
          "L’app Mac 0.5.2 est parue le 30 décembre 2026 ; la dernière version Docker sur GitHub est la 0.40.1 du 25 octobre 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir Orcah Studio",
        anchor: "get-it"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Installer l’édition Docker",
        anchor: "setup"
      },
      {
        label: "Ce qu’il fait",
        anchor: "what-is-orcah-studio"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "IA locale et limites",
        anchor: "local-ai-and-limits"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Confidentialité et limites",
        anchor: "privacy"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        label: "Lectures associées",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Orcah Studio indexe votre propre vidéothèque et vous laisse chercher des scènes d’après ce qui est dit, vu ou entendu, en app Mac payante ou en édition Docker gratuite."
          },
          {
            type: "plain-terms",
            text: "Vous indiquez un dossier de vidéos, le logiciel les transcrit et les analyse, puis vous cherchez en langage courant. L’indexation et la recherche s’exécutent sur votre machine, et un agent facultatif ainsi qu’un serveur MCP permettent à d’autres outils d’interroger la bibliothèque."
          }
        ],
        items: [
          "Édition Docker : AGPL-3.0, gratuite, auto-hébergée ; le README la dit en développement actif et pas encore prête pour la production.",
          "App Mac : 8 premières heures gratuites, puis 199 $ en une fois jusqu’au 11 janvier 2027 (249 $ au tarif normal), mises à jour futures incluses, jusqu’à 3 appareils. Les heures gratuites valent pour un seul Mac, demandent une adresse e-mail et n’incluent ni l’envoi de clips vers un logiciel de montage ni l’accès MCP.",
          "Une version serveur Linux sans interface (bêta) et une app iPhone sur invitation s’associent à l’app Mac.",
          "Selon le projet, l’indexation, la recherche et le modèle de langage de l’agent tournent sur le Mac une fois les modèles téléchargés.",
          "Dernières versions : app Mac 0.5.2 (30 décembre 2026), version Docker 0.40.1 (25 octobre 2026)."
        ],
        callouts: [
          {
            type: "note",
            text: "Fondé sur le dépôt, le site, la politique de confidentialité et le journal des versions ; Orcah Studio n’a pas été testé par nous."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Orcah Studio",
        content: [
          "**Téléchargez l’app Mac sur le site ou installez l’édition Docker gratuite depuis GitHub.** Le README propose un script d’installation en une ligne qui demande le dossier des vidéos et le choix entre un modèle Ollama local, Gemini ou aucune IA ; Docker Desktop est nécessaire."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[orcah.app](https://orcah.app)"
          },
          {
            "Élément": "Tarifs",
            Lien: "[Orcah Studio pricing](https://orcah.app/pricing)"
          },
          {
            "Élément": "Code source (édition Docker)",
            Lien: "[Orcah Studio on GitHub](https://github.com/IliasHad/orcah-studio)"
          },
          {
            "Élément": "Versions",
            Lien: "[Releases](https://github.com/IliasHad/orcah-studio/releases)"
          },
          {
            "Élément": "Journal des modifications (app Mac)",
            Lien: "[Changelog](https://orcah.app/changelog)"
          },
          {
            "Élément": "Page du serveur MCP",
            Lien: "[MCP server](https://orcah.app/mcp)"
          }
        ],
        note: "L’app Mac est un produit distinct et non open source : elle fonctionne sans Docker et, selon le site, envoie les clips vers Premiere Pro et DaVinci Resolve ; dans Final Cut Pro, on les glisse. Le projet dit que les ventes de l’app financent en partie la version Docker gratuite."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "Orcah Studio"
        ],
        rows: [
          {
            "Critère": "Version",
            "Orcah Studio": "App Mac 0.5.2 ; Docker 0.40.1"
          },
          {
            "Critère": "Publiée",
            "Orcah Studio": "30 décembre 2026 (version Docker du 25 octobre 2026)"
          },
          {
            "Critère": "Dernier commit sur main",
            "Orcah Studio": "30 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Orcah Studio": "AGPL-3.0 (édition Docker) ; app Mac sous licence payante"
          },
          {
            "Critère": "Plateforme",
            "Orcah Studio": "macOS 14+ (Apple Silicon, 16 Go+), serveur Linux (bêta), Docker sur Mac, Linux, Windows"
          },
          {
            "Critère": "Prix",
            "Orcah Studio": "Docker gratuit ; app Mac gratuite 8 heures, puis $199 une fois jusqu’au 11 janvier 2027 ($249 normal)"
          },
          {
            "Critère": "Conçu avec",
            "Orcah Studio": "TypeScript, Python, ChromaDB, PostgreSQL"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Installer l’édition Docker",
        content: [
          "**Installez Docker Desktop, lancez l’installeur et ajoutez un dossier vidéo.**"
        ],
        numberedItems: [
          "Installez et démarrez Docker Desktop.",
          "Exécutez `bash <(curl -fsSL https://raw.githubusercontent.com/IliasHad/orcah-studio/main/install.sh)` dans le terminal (Git Bash ou WSL sous Windows).",
          "Répondez aux questions : dossier vidéo, puis Ollama local, Gemini ou aucune IA.",
          "Ouvrez `http://localhost:3745`, créez un compte, ajoutez le dossier dans les réglages et cliquez sur Rescan."
        ]
      },
      whatIs: {
        id: "what-is-orcah-studio",
        title: "Ce que fait Orcah Studio",
        content: [
          "**Orcah Studio transforme un dossier de vidéos en base de connaissances interrogeable.** Selon le README, il transcrit la parole, reconnaît les visages, les objets et le texte à l’écran, analyse les scènes et stocke des embeddings multimodèles dans la base vectorielle ChromaDB.",
          "Vous cherchez par paroles, personnes, objets, couleur ou son, et les résultats mènent à la scène voulue et non seulement au fichier. Le site cite des transcriptions avec locuteurs, l’étiquetage des visages, la recherche par similarité visuelle et sonore, et un agent vidéo IA.",
          "L’app Mac envoie les clips vers Adobe Premiere Pro et DaVinci Resolve, et vous les glissez dans Final Cut Pro. La page du serveur MCP liste 49 outils permettant à des clients comme Claude, Claude Code, Cursor, Codex et OpenCode d’interroger la bibliothèque indexée. Ces deux fonctions exigent la licence payante ; l’offre gratuite ne les comprend pas."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Retrouver une phrase.** Cherchez des paroles et sautez à la scène.",
          "**Retrouver une personne ou un objet.** Recherche par visage, objet ou texte à l’écran.",
          "**Monter.** Depuis l’app Mac, envoyez un clip vers Premiere Pro ou DaVinci Resolve, ou glissez-le dans Final Cut Pro."
        ]
      },
      details: {
        id: "local-ai-and-limits",
        title: "IA locale et limites",
        content: [
          "**L’app Mac exécute ses modèles sur l’appareil, alors que l’édition Docker vous laisse choisir entre Ollama en local et l’API cloud Gemini.** Selon le site, les modèles se téléchargent une fois, demandent environ 20 Go d’espace libre, puis fonctionnent hors ligne."
        ],
        columns: [
          "Élément",
          "Ce que dit le projet",
          "Limite"
        ],
        rows: [
          {
            "Élément": "IA de l’app Mac",
            "Ce que dit le projet": "L’indexation, la recherche et le modèle de langage de l’agent s’exécutent sur le Mac, hors ligne après le téléchargement des modèles",
            Limite: "16 Go+ de mémoire ; 8 Go et Mac Intel non pris en charge"
          },
          {
            "Élément": "IA de l’édition Docker",
            "Ce que dit le projet": "L’installation propose Ollama en local (exemple du README : qwen2.5:7b-instruct), l’API Gemini ou aucune IA",
            Limite: "Gemini est un service cloud"
          },
          {
            "Élément": "Paliers de mémoire",
            "Ce que dit le projet": "16 Go : recherche complète avec légendes courtes ; 32 Go+ : descriptions complètes des scènes",
            Limite: "La profondeur de l’index dépend de la RAM"
          },
          {
            "Élément": "État du projet",
            "Ce que dit le projet": "README : app Mac prête pour la production, édition Docker pas encore",
            Limite: "Attendez-vous à des fonctions inachevées dans l’édition Docker"
          }
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration matérielle",
        items: [
          "**App Mac :** Apple Silicon, 16 Go de mémoire ou plus, macOS 14 ou ultérieur, environ 20 Go libres pour les modèles.",
          "**Édition Docker :** x86-64 ou ARM64 ; GPU NVIDIA facultatif via le fichier `docker-compose.cuda.yml` ; aucun minimum publié.",
          "**Les descriptions de scènes complètes** dans l’app Mac demandent 32 Go de mémoire ou plus, selon le projet."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Ollama injoignable.** Le README fait lancer `OLLAMA_HOST=0.0.0.0:11434 ollama serve` après avoir téléchargé le modèle ; cette adresse expose Ollama sur le réseau, à réserver à un réseau de confiance.",
          "**Dossier non partagé avec Docker.** Ajoutez le dossier vidéo au partage de fichiers de Docker Desktop ; il doit correspondre à `HOST_MEDIA_PATH`.",
          "**Safari :** utilisez `http://127.0.0.1:3745` au lieu de localhost.",
          "**GPU inutilisé (signalements d’utilisateurs) :** des tickets indiquent un repli sur le CPU malgré une carte NVIDIA."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**Orcah Studio dit ne jamais envoyer vos rushes ; sa politique de confidentialité liste aussi ce que l’app transmet.** Version lue : celle du 30 décembre 2026."
        ],
        items: [
          "Selon la politique, indexation, transcription, détection de visages, embeddings et recherche s’exécutent en local, et aucun réseau n’est nécessaire une fois les modèles téléchargés.",
          "La politique cite la vérification de licence, un contrôle quotidien des mises à jour, le téléchargement des modèles et les retours que vous envoyez ; les rapports de plantage vont à Sentry et sont activés par défaut (à désactiver dans Settings, Privacy). Noms de lieux, identification musicale, cartes et Strava restent coupés tant que vous ne les activez pas. Avec l’offre gratuite, la vérification transmet l’e-mail d’inscription ; l’activation d’une licence envoie aussi le nom, la puce, la mémoire, la version de macOS et le numéro de série de votre Mac.",
          "Un assistant externe connecté via MCP peut accéder aux vignettes, transcriptions, noms de personnes et de lieux et emplacements des fichiers, et aux vidéos s’il peut ouvrir des fichiers sur votre Mac.",
          "Le site utilise Google Analytics 4 et des pixels publicitaires X et Reddit, avec consentement dans l’UE, au Royaume-Uni et en Suisse ; ailleurs, la politique considère la visite comme un accord.",
          "La détection et le regroupement de visages traitent des données biométriques ; si vos rushes montrent d’autres personnes, des règles de protection des données peuvent s’appliquer à vous.",
          "Les conditions relèvent du droit marocain, avec les tribunaux de Rabat, sauf lorsque le droit impératif de la consommation vous ouvre vos tribunaux locaux."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Orcah Studio face aux alternatives",
        content: [
          "Ces outils de photothèque et de vidéothèque figurent aussi dans l’annuaire."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "Orcah Studio",
            "À choisir si": "Vous voulez chercher paroles, visages et objets dans une vidéothèque",
            Prix: "Docker gratuit ; app Mac $199 jusqu’au 11 janvier 2027"
          },
          {
            Outil: "[Excire Foto](/fr/power-local-llm/excire-foto-review)",
            "À choisir si": "Vous voulez une recherche IA pour photothèques sous Windows ou Mac",
            Prix: "Achat unique"
          },
          {
            Outil: "[PhotoPrism](/fr/power-local-llm/photoprism-review)",
            "À choisir si": "Vous voulez une photothèque et vidéothèque auto-hébergée avec étiquettes IA locales",
            Prix: "Édition gratuite ; offres payantes"
          },
          {
            Outil: "[Home-Gallery](/fr/power-local-llm/home-gallery-review)",
            "À choisir si": "Vous voulez une galerie web auto-hébergée de photos et vidéos",
            Prix: "Gratuit"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Orcah Studio est-il la même chose qu’Edit Mind ?",
            a: "Oui. Le README indique qu’Orcah Studio s’appelait auparavant Edit Mind, et edit-mind.com redirige vers orcah.app. Le dépôt et certains noms de paquets utilisent encore l’ancien nom."
          },
          {
            q: "Orcah Studio est-il gratuit ?",
            a: "L’édition Docker auto-hébergée est gratuite sous AGPL-3.0. L’app Mac indexe gratuitement les 8 premières heures ; selon la page tarifaire, la licence coûte 199 $ en une fois jusqu’au 11 janvier 2027 (249 $ au tarif normal), couvre jusqu’à 3 appareils et inclut les mises à jour futures. Prix en dollars US ; les prix en France peuvent varier. Les heures gratuites valent pour un seul Mac, demandent une adresse e-mail et n’incluent ni l’envoi de clips vers un logiciel de montage ni l’accès MCP."
          },
          {
            q: "Puis-je utiliser Orcah Studio uniquement avec des modèles locaux ?",
            a: "Selon le projet, oui. L’app Mac exécute ses modèles sur l’appareil et l’installation Docker propose une option Ollama locale. Choisir Gemini dans l’édition Docker fait appel à un service cloud."
          },
          {
            q: "Sur quelles plateformes Orcah Studio fonctionne-t-il ?",
            a: "L’app Mac exige un Mac Apple Silicon sous macOS 14 ou ultérieur avec au moins 16 Go de mémoire. Une version serveur Linux est en bêta et l’app iPhone est sur invitation. L’édition Docker tourne partout où Docker tourne, en x86-64 ou ARM64."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Orcah Studio convient aux grandes vidéothèques à explorer par la parole, les visages et les objets sur son propre matériel, avec une édition Docker gratuite et une app Mac native.",
          "Les réserves : l’édition Docker n’est pas encore prête pour la production, l’app Mac exige 16 Go ou plus, Gemini est un service cloud dans l’édition Docker, et les assistants IA connectés peuvent lire votre bibliothèque."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/IliasHad/orcah-studio) — README et licence.",
          "[Releases](https://github.com/IliasHad/orcah-studio/releases) — version 0.40.1.",
          "[Pricing](https://orcah.app/pricing) — prix de l’app Mac. [Orcah Studio Free](https://orcah.app/free) — limites de l’offre gratuite.",
          "[Confidentialité](https://orcah.app/privacy) — politique du 30 décembre 2026.",
          "[Terms](https://orcah.app/terms-and-conditions) — droit applicable et contact.",
          "[Changelog](https://orcah.app/changelog) — versions de l’app Mac.",
          "[Docker vs Mac](https://orcah.app/vs/docker-version) — comparaison des éditions, datée par le projet du 30 décembre 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Outils locaux d’image, de vidéo et de vision comparés](/fr/power-local-llm/local-llm-images-video-compared) — outils d’image et de vidéo côte à côte.",
          "[Annuaire des apps d’IA locale](/fr/directory) — davantage d’outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/orcah-studio-review-hero-ja.webp",
    title: "Orcah Studioレビュー（旧Edit Mind）：無料Docker版がある動画検索",
    seoTitle: "Orcah Studioレビュー：無料Docker版の動画検索",
    intro: "Orcah Studio（旧名Edit Mind）は動画ライブラリをインデックス化し、自然な言葉でシーンを検索できます。ネイティブのMacアプリ（映像8時間まで無料、以降は買い切りライセンス）と、AGPL-3.0の無料セルフホストDocker版があります。本レビューではエディション、導入、ハードウェア、ローカルAI、プライバシーを扱います。",
    metaDescription: "Orcah Studioレビュー（旧Edit Mind）：自分のハードウェアで動画ライブラリを検索。AGPL-3.0の無料Docker版とネイティブMacアプリの違い、導入手順、必要環境、データの扱いを解説します。",
    twitterDescription: "Orcah Studioレビュー：自分の環境で自然な言葉による動画検索。無料のDocker版かMacアプリを選べます。",
    audience: "大量の動画ライブラリを持ち、話された言葉・顔・物体からシーンを探したい編集者、アーキビスト、ホームラボ利用者で、自分のマシンで何が動くのかを知りたい方。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "orcah studio review",
    targetKeywords: [
      "orcah studio レビュー",
      "edit mind 動画検索",
      "ローカル動画インデックス",
      "セルフホスト 動画ナレッジベース",
      "orcah studio 料金"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Orcah Studio（旧Edit Mind）は自分の動画ライブラリを自然な言葉で検索でき、オープンソースのDocker版はAGPL-3.0で無料でセルフホストできます。**Apple Silicon向けのMacアプリは映像8時間まで無料で、以降は買い切りライセンスです。プロジェクトはMacアプリを本番利用可能、Docker版は未到達としています。",
    quickAnswerTop: {
      ja: {
        question: "Orcah Studioは映像を自分のマシンに置いたままにしますか？",
        answer: "プロジェクトによれば「はい」です。Macアプリは端末上でインデックス化と検索を行い、映像をアップロードしません。ただしMCPで接続した外部AIアシスタントはライブラリのデータや動画ファイルを読めます。Docker版は選択すればクラウドのGemini APIも使えます。",
        bullets: [
          "Macアプリは映像8時間まで無料、以降は2027年1月11日まで買い切り199米ドル（通常249米ドル）。Docker版はAGPL-3.0で無料。",
          "MacアプリはApple Silicon搭載Mac、メモリ16GB以上、macOS 14以降が必要です。",
          "Macアプリ0.5.2は2026年12月30日公開。GitHubの最新Dockerリリースは2026年10月25日の0.40.1です。"
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "すぐ分かる答え",
        anchor: "quick-answer"
      },
      {
        label: "Orcah Studioの入手",
        anchor: "get-it"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "Docker版のセットアップ",
        anchor: "setup"
      },
      {
        label: "できること",
        anchor: "what-is-orcah-studio"
      },
      {
        label: "利用例",
        anchor: "usage"
      },
      {
        label: "ローカルAIと制約",
        anchor: "local-ai-and-limits"
      },
      {
        label: "必要なハードウェア",
        anchor: "hardware"
      },
      {
        label: "よくあるミス",
        anchor: "common-mistakes"
      },
      {
        label: "プライバシーと制約",
        anchor: "privacy"
      },
      {
        label: "代替候補",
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
        id: "key-takeaways",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Orcah Studioは自分の動画ライブラリをインデックス化し、話された内容・映っているもの・聞こえる音からシーンを検索できます。有料のMacアプリと無料のDocker版があります。"
          },
          {
            type: "plain-terms",
            text: "動画フォルダを指定すると、文字起こしと解析が行われ、普通の言葉で検索できます。インデックスと検索は手元のマシンで動き、任意のエージェントとMCPサーバーにより他のツールからライブラリに問い合わせることもできます。"
          }
        ],
        items: [
          "Docker版：AGPL-3.0、無料、セルフホスト。READMEは開発中で本番利用にはまだ適さないとしています。",
          "Macアプリ：最初の8時間は無料、以降は2027年1月11日まで買い切り199米ドル（通常249米ドル）。今後の更新込み、3台まで。無料枠はMac 1台が対象で、メールアドレスの登録が必要です。編集ソフトへのクリップ送信とMCPアクセスは含まれません。",
          "画面なしのLinuxサーバー版（ベータ）と招待制のiPhoneアプリがMacアプリと連携します。",
          "プロジェクトによると、モデルのダウンロード後、インデックス化、検索、エージェントの言語モデルはMac上で動作します。",
          "最新版：Macアプリ0.5.2（2026年12月30日）、Dockerリリース0.40.1（2026年10月25日）。"
        ],
        callouts: [
          {
            type: "note",
            text: "リポジトリ、公式サイト、プライバシーポリシー、変更履歴に基づく内容で、Orcah Studioの実機テストは行っていません。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Orcah Studioを入手する",
        content: [
          "**Macアプリは公式サイトから、無料のDocker版はGitHubから入手します。**READMEには1行のインストールスクリプトがあり、動画フォルダと、ローカルのOllamaモデル、Gemini、AIなしのいずれかを尋ねます。Docker Desktopが必要です。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[orcah.app](https://orcah.app)"
          },
          {
            "項目": "料金",
            "リンク": "[Orcah Studio pricing](https://orcah.app/pricing)"
          },
          {
            "項目": "ソースコード（Docker版）",
            "リンク": "[Orcah Studio on GitHub](https://github.com/IliasHad/orcah-studio)"
          },
          {
            "項目": "リリース",
            "リンク": "[Releases](https://github.com/IliasHad/orcah-studio/releases)"
          },
          {
            "項目": "変更履歴（Macアプリ）",
            "リンク": "[Changelog](https://orcah.app/changelog)"
          },
          {
            "項目": "MCPサーバーのページ",
            "リンク": "[MCP server](https://orcah.app/mcp)"
          }
        ],
        note: "MacアプリはDocker版とは別のクローズドソース製品で、Dockerなしで動き、公式サイトによるとPremiere ProとDaVinci Resolveへクリップを送れます。Final Cut Proへはドラッグします。アプリの売上が無料のDocker版の開発を支えているとプロジェクトは説明しています。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "Orcah Studio"
        ],
        rows: [
          {
            "項目": "バージョン",
            "Orcah Studio": "Macアプリ0.5.2／Docker 0.40.1"
          },
          {
            "項目": "公開日",
            "Orcah Studio": "2026年12月30日（Dockerは2026年10月25日）"
          },
          {
            "項目": "mainの最終コミット",
            "Orcah Studio": "2026年12月30日"
          },
          {
            "項目": "ライセンス",
            "Orcah Studio": "AGPL-3.0（Docker版）、Macアプリは有料ライセンス"
          },
          {
            "項目": "プラットフォーム",
            "Orcah Studio": "macOS 14以降（Apple Silicon、16GB以上）、Linuxサーバー（ベータ）、Mac・Linux・WindowsのDocker"
          },
          {
            "項目": "価格",
            "Orcah Studio": "Docker版は無料。Macアプリは8時間まで無料、以降2027年1月11日まで$199の買い切り（通常$249）"
          },
          {
            "項目": "開発技術",
            "Orcah Studio": "TypeScript、Python、ChromaDB、PostgreSQL"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Docker版のセットアップ",
        content: [
          "**Docker Desktopを入れ、インストーラーを実行して動画フォルダを追加します。**"
        ],
        numberedItems: [
          "Docker Desktopをインストールして起動します。",
          "ターミナル（WindowsはGit BashまたはWSL）で`bash <(curl -fsSL https://raw.githubusercontent.com/IliasHad/orcah-studio/main/install.sh)`を実行します。",
          "質問に答えます。動画フォルダ、次にローカルOllama、Gemini、AIなしのいずれかです。",
          "`http://localhost:3745`を開いてアカウントを作成し、設定でフォルダを追加してRescanを押します。"
        ]
      },
      whatIs: {
        id: "what-is-orcah-studio",
        title: "Orcah Studioでできること",
        content: [
          "**Orcah Studioは、動画フォルダを検索可能なナレッジベースに変えます。** READMEによると、音声の文字起こし、顔・物体・画面上の文字の認識、シーン解析を行い、マルチモデルの埋め込みをベクターDBのChromaDBに保存します。",
          "話された言葉、人物、物体、色、音で検索すると、ファイルではなく該当シーンに移動します。公式サイトには、話者付き文字起こし、顔ラベル付け、映像・音声によるマッチ、AI動画エージェントが挙げられています。",
          "MacアプリはAdobe Premiere ProとDaVinci Resolveへクリップを送れ、Final Cut Proへはドラッグできます。MCPサーバーのページには49のツールが掲載され、Claude、Claude Code、Cursor、Codex、OpenCodeなどからインデックス済みライブラリを検索できます。どちらも有料ライセンスが必要で、無料プランでは使えません。"
        ]
      },
      usage: {
        id: "usage",
        title: "利用例",
        items: [
          "**発言を探す。**話された内容で検索して該当シーンへ移動します。",
          "**人物や物を探す。**顔、物体、画面内の文字で検索します。",
          "**編集する。**MacアプリからPremiere ProやDaVinci Resolveへ送るか、Final Cut Proへドラッグします。"
        ]
      },
      details: {
        id: "local-ai-and-limits",
        title: "ローカルAIと制約",
        content: [
          "**Macアプリはモデルを端末上で動かし、Docker版ではローカルのOllamaとクラウドのGemini APIから選べます。** 公式サイトによると、モデルは一度ダウンロードし、約20 GBの空き容量が必要で、その後はオフラインで動作します。"
        ],
        columns: [
          "項目",
          "プロジェクトの説明",
          "制約"
        ],
        rows: [
          {
            "項目": "MacアプリのAI",
            "プロジェクトの説明": "インデックス、検索、エージェントの言語モデルはMac上で動作し、モデルのダウンロード後はオフライン",
            "制約": "16 GB以上のメモリ。8 GBとIntel Macは非対応"
          },
          {
            "項目": "Docker版のAI",
            "プロジェクトの説明": "セットアップでローカルOllama（READMEの例：qwen2.5:7b-instruct）、Gemini API、AIなしを選択",
            "制約": "Geminiはクラウドサービス"
          },
          {
            "項目": "メモリ段階",
            "プロジェクトの説明": "16 GB：短いキャプション付きの全検索、32 GB以上：シーンの詳細説明",
            "制約": "インデックスの深さはRAM次第"
          },
          {
            "項目": "プロジェクトの状況",
            "プロジェクトの説明": "README：Macアプリは本番利用可能、Docker版はまだ",
            "制約": "Docker版では未完成の機能があり得ます"
          }
        ]
      },
      hardware: {
        id: "hardware",
        title: "必要なハードウェア",
        items: [
          "**Macアプリ：**Apple Silicon、メモリ16GB以上、macOS 14以降、モデル用に約20GBの空き。",
          "**Docker版：**x86-64またはARM64。`docker-compose.cuda.yml`でNVIDIA GPUも利用可。最小要件は公開されていません。",
          "**詳細なシーン説明**には、プロジェクトによるとMacアプリでメモリ32GB以上が必要です。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるミス",
        items: [
          "**Ollamaに接続できない。**READMEでは事前にモデルを取得し、`OLLAMA_HOST=0.0.0.0:11434 ollama serve`で起動します。このアドレスはOllamaをネットワークに公開するため、信頼できるネットワークでのみ使ってください。",
          "**Dockerにフォルダを共有していない。**Docker Desktopのファイル共有に動画フォルダを追加し、`HOST_MEDIA_PATH`と一致させます。",
          "**Safari：**localhostではなく`http://127.0.0.1:3745`を使います。",
          "**GPUが使われない（利用者の報告）：**NVIDIAカードがあってもCPU処理になったというissueがあります。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制約",
        content: [
          "**Orcah Studioは映像をアップロードしないとしていますが、プライバシーポリシーにはアプリが送る情報も記載されています。**確認したのは2026年12月30日版です。"
        ],
        items: [
          "ポリシーによると、インデックス化、文字起こし、顔検出、埋め込み、検索はローカルで実行され、モデル取得後はネットワーク不要です。",
          "ポリシーはライセンス確認、毎日の更新確認、モデルのダウンロード、送信したフィードバックを挙げています。クラッシュ報告はSentryへ送られ、初期状態で有効です（Settings の Privacy で無効化）。地名取得、音楽識別、地図、Stravaは有効にするまでオフです。無料プランではライセンス確認の際に登録メールアドレスが送られます。ライセンスの有効化では、Macの名前、チップ、メモリ、macOSのバージョン、シリアル番号も送信されます。",
          "MCPで接続した外部アシスタントは、サムネイル、文字起こし、人名や地名、ファイルの場所にアクセスでき、Mac上のファイルを開ける場合は動画自体も開けます。",
          "公式サイトはGoogle Analytics 4とX・Redditの広告ピクセルを使用し、EU、英国、スイスでは同意制、それ以外の地域では訪問を許可とみなします。",
          "顔検出とグループ化は生体データを扱います。映像に他人が映る場合、データ保護のルールが適用される可能性があります。",
          "利用規約はモロッコ法に準拠し、紛争はラバトの裁判所が扱います。ただし消費者保護の強行法規により地元の裁判所を利用できる場合を除きます。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Orcah Studioと代替ツールの比較",
        content: [
          "写真・動画ライブラリ向けの次のツールもディレクトリに掲載しています。"
        ],
        columns: [
          "ツール",
          "こんなときに",
          "価格"
        ],
        rows: [
          {
            "ツール": "Orcah Studio",
            "こんなときに": "動画ライブラリで話された言葉・顔・物体を検索したいとき",
            "価格": "Docker版は無料、Macアプリは2027年1月11日まで$199"
          },
          {
            "ツール": "[Excire Foto](/ja/power-local-llm/excire-foto-review)",
            "こんなときに": "WindowsやMacで写真ライブラリをAI検索したいとき",
            "価格": "買い切り"
          },
          {
            "ツール": "[PhotoPrism](/ja/power-local-llm/photoprism-review)",
            "こんなときに": "ローカルAIのラベル付きでセルフホストの写真・動画ライブラリがほしいとき",
            "価格": "無料版、有料プランあり"
          },
          {
            "ツール": "[Home-Gallery](/ja/power-local-llm/home-gallery-review)",
            "こんなときに": "セルフホストの写真・動画Webギャラリーがほしいとき",
            "価格": "無料"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Orcah StudioはEdit Mindと同じものですか？",
            a: "はい。READMEによるとOrcah Studioは以前Edit Mindと呼ばれ、edit-mind.comはorcah.appへリダイレクトされます。リポジトリや一部のパッケージ名には旧名が残っています。"
          },
          {
            q: "Orcah Studioは無料ですか？",
            a: "セルフホストのDocker版はAGPL-3.0で無料です。Macアプリは最初の8時間を無料でインデックス化します。料金ページによると、ライセンスは2027年1月11日まで買い切り199米ドル（通常249米ドル）で、3台まで利用でき、今後の更新も含まれます。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。無料枠はMac 1台が対象で、メールアドレスの登録が必要です。編集ソフトへのクリップ送信とMCPアクセスは含まれません。"
          },
          {
            q: "Orcah Studioをローカルモデルだけで使えますか？",
            a: "プロジェクトによると、使えます。Macアプリはモデルを端末上で動かし、DockerのセットアップにはローカルのOllamaの選択肢があります。Docker版でGeminiを選ぶとクラウドサービスを使います。"
          },
          {
            q: "Orcah Studioはどのプラットフォームで動きますか？",
            a: "MacアプリはApple Silicon搭載Mac、macOS 14以降、メモリ16GB以上が必要です。Linuxサーバー版はベータ、iPhoneアプリは招待制です。Docker版はDockerが動くx86-64またはARM64の環境で利用できます。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "Orcah Studioは、大量の動画を自分のハードウェア上で発話、顔、物体から探したい人に向いています。無料のDocker版とネイティブのMacアプリがあります。",
          "注意点は、Docker版がまだ本番向けでないこと、Macアプリに16GB以上が必要なこと、Docker版のGeminiはクラウドサービスであること、接続したAIアシスタントがライブラリを読めることです。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[GitHub](https://github.com/IliasHad/orcah-studio) — READMEとライセンス。",
          "[Releases](https://github.com/IliasHad/orcah-studio/releases) — リリース0.40.1。",
          "[Pricing](https://orcah.app/pricing) — Macアプリの価格。[Orcah Studio Free](https://orcah.app/free) — 無料プランの制限。",
          "[プライバシー](https://orcah.app/privacy) — 2026年12月30日版。",
          "[Terms](https://orcah.app/terms-and-conditions) — 準拠法と連絡先。",
          "[Changelog](https://orcah.app/changelog) — Macアプリのリリース。",
          "[Docker vs Mac](https://orcah.app/vs/docker-version) — エディション比較（プロジェクトの確認日は2026年12月30日）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ローカル画像・動画・ビジョンツール比較](/ja/power-local-llm/local-llm-images-video-compared) — 画像・動画ツールを並べて比較。",
          "[ローカルAIアプリのディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/orcah-studio-review-hero-zh.webp",
    title: "Orcah Studio评测（原Edit Mind）：带免费Docker版的视频搜索",
    seoTitle: "Orcah Studio评测：带免费Docker版的视频搜索",
    intro: "Orcah Studio（原名 Edit Mind）为你的视频库建立索引，让你用自然语言搜索场景。它提供原生 Mac 应用（前 8 小时素材免费，之后为一次性授权）和基于 AGPL-3.0 的免费自托管 Docker 版。本评测涵盖版本、安装、硬件、本地 AI 和隐私。",
    metaDescription: "Orcah Studio评测（原Edit Mind）：在自己的硬件上搜索视频库。比较 AGPL-3.0 免费 Docker 版与原生 Mac 应用，并说明安装步骤、硬件要求、本地模型支持和数据处理方式。",
    twitterDescription: "Orcah Studio评测：在自己的设备上用自然语言搜索视频，可选免费 Docker 版或 Mac 应用。",
    audience: "拥有大型视频库的剪辑师、档案管理员和家庭实验室用户，想按说话内容、人脸或物体查找场景，并想了解哪些功能在自己的机器上运行。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "orcah studio review",
    targetKeywords: [
      "orcah studio 评测",
      "edit mind 视频搜索",
      "本地视频索引",
      "自托管视频知识库",
      "orcah studio 价格"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Orcah Studio（原 Edit Mind）让你用自然语言搜索自己的视频库，其开源 Docker 版可按 AGPL-3.0 免费自托管。**面向 Apple Silicon 的 Mac 应用前 8 小时素材免费，之后为一次性授权；项目称 Mac 应用已可用于生产，Docker 版尚未达到。",
    quickAnswerTop: {
      zh: {
        question: "Orcah Studio 会把我的素材留在自己的机器上吗？",
        answer: "项目称是的：Mac 应用在本机完成索引和搜索，从不上传素材。不过通过 MCP 连接的外部 AI 助手可以读取库数据和视频文件；Docker 版如果选择 Gemini，则会使用云端 API。",
        bullets: [
          "Mac 应用前 8 小时素材免费，之后至 2027 年 1 月 11 日一次性 199 美元（原价 249 美元）；Docker 版按 AGPL-3.0 免费。",
          "Mac 应用需要搭载 Apple Silicon 的 Mac、16 GB 及以上内存和 macOS 14 或更高版本。",
          "Mac 应用 0.5.2 发布于 2026 年 12 月 30 日；GitHub 上最新的 Docker 版本是 2026 年 10 月 25 日的 0.40.1。"
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 Orcah Studio",
        anchor: "get-it"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "安装 Docker 版",
        anchor: "setup"
      },
      {
        label: "功能",
        anchor: "what-is-orcah-studio"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "本地 AI 与限制",
        anchor: "local-ai-and-limits"
      },
      {
        label: "硬件要求",
        anchor: "hardware"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "隐私与限制",
        anchor: "privacy"
      },
      {
        label: "同类工具",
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
        id: "key-takeaways",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Orcah Studio 为你自己的视频库建立索引，可按说话内容、画面或声音搜索场景，提供付费 Mac 应用和免费 Docker 版。"
          },
          {
            type: "plain-terms",
            text: "你指定一个视频文件夹，它会转写并分析视频，然后你用日常语言搜索。索引和搜索在你的机器上运行，可选的智能体和 MCP 服务器让其他工具查询这个视频库。"
          }
        ],
        items: [
          "Docker 版：AGPL-3.0，免费，自托管；README 称其正在积极开发，尚不适合生产环境。",
          "Mac 应用：前 8 小时免费，之后至 2027 年 1 月 11 日一次性 199 美元（原价 249 美元），包含后续更新，最多 3 台设备。免费额度仅限一台 Mac，需要提供电子邮箱，且不含向剪辑软件发送片段和 MCP 访问。",
          "无界面的 Linux 服务器版（测试版）和仅限邀请的 iPhone 应用可与 Mac 应用配对。",
          "项目称模型下载后，索引、搜索和智能体的语言模型都在 Mac 上运行。",
          "最新版本：Mac 应用 0.5.2（2026 年 12 月 30 日），Docker 版本 0.40.1（2026 年 10 月 25 日）。"
        ],
        callouts: [
          {
            type: "note",
            text: "内容基于代码仓库、官网、隐私政策和更新日志；我们没有亲手测试过 Orcah Studio。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Orcah Studio",
        content: [
          "**从官网下载 Mac 应用，或从 GitHub 安装免费的 Docker 版。**README 提供一行安装脚本，会询问视频文件夹以及使用本地 Ollama 模型、Gemini 还是不用 AI；需要 Docker Desktop。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[orcah.app](https://orcah.app)"
          },
          {
            "项目": "价格",
            "链接": "[Orcah Studio pricing](https://orcah.app/pricing)"
          },
          {
            "项目": "源代码（Docker 版）",
            "链接": "[Orcah Studio on GitHub](https://github.com/IliasHad/orcah-studio)"
          },
          {
            "项目": "发布版本",
            "链接": "[Releases](https://github.com/IliasHad/orcah-studio/releases)"
          },
          {
            "项目": "更新日志（Mac 应用）",
            "链接": "[Changelog](https://orcah.app/changelog)"
          },
          {
            "项目": "MCP 服务器页面",
            "链接": "[MCP server](https://orcah.app/mcp)"
          }
        ],
        note: "Mac 应用是与 Docker 版分开的闭源产品：无需 Docker，官网称可将片段发送到 Premiere Pro 和 DaVinci Resolve，Final Cut Pro 则通过拖入。项目称应用销售收入有助于支持免费的 Docker 版。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "Orcah Studio"
        ],
        rows: [
          {
            "项目": "版本",
            "Orcah Studio": "Mac 应用 0.5.2；Docker 0.40.1"
          },
          {
            "项目": "发布日期",
            "Orcah Studio": "2026 年 12 月 30 日（Docker 版本 2026 年 10 月 25 日）"
          },
          {
            "项目": "main 最近提交",
            "Orcah Studio": "2026 年 12 月 30 日"
          },
          {
            "项目": "许可证",
            "Orcah Studio": "AGPL-3.0（Docker 版）；Mac 应用为付费许可"
          },
          {
            "项目": "平台",
            "Orcah Studio": "macOS 14+（Apple Silicon，16 GB+）、Linux 服务器（测试版）、Mac/Linux/Windows 上的 Docker"
          },
          {
            "项目": "价格",
            "Orcah Studio": "Docker 免费；Mac 应用前 8 小时免费，之后至 2027 年 1 月 11 日一次性 $199（原价 $249）"
          },
          {
            "项目": "技术栈",
            "Orcah Studio": "TypeScript、Python、ChromaDB、PostgreSQL"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "安装 Docker 版",
        content: [
          "**安装 Docker Desktop，运行安装脚本并添加视频文件夹。**"
        ],
        numberedItems: [
          "安装并启动 Docker Desktop。",
          "在终端（Windows 使用 Git Bash 或 WSL）运行 `bash <(curl -fsSL https://raw.githubusercontent.com/IliasHad/orcah-studio/main/install.sh)`。",
          "回答问题：视频文件夹，然后选择本地 Ollama、Gemini 或不用 AI。",
          "打开 `http://localhost:3745`，创建账户，在设置中添加文件夹并点击 Rescan。"
        ]
      },
      whatIs: {
        id: "what-is-orcah-studio",
        title: "Orcah Studio 的功能",
        content: [
          "**Orcah Studio 把一个视频文件夹变成可搜索的知识库。** 据 README，它会转写语音，识别人脸、物体和画面文字，分析场景，并把多模型嵌入存入向量数据库 ChromaDB。",
          "你可以按说话内容、人物、物体、颜色或声音搜索，结果直接定位到相应场景，而不只是文件。官网列出了带说话人的转写、人脸标注、画面与音频匹配以及 AI 视频智能体。",
          "Mac 应用可将片段发送到 Adobe Premiere Pro 和 DaVinci Resolve，也可拖入 Final Cut Pro。其 MCP 服务器页面列出 49 个工具，供 Claude、Claude Code、Cursor、Codex 和 OpenCode 等客户端查询已索引的库。这两项功能都需要付费授权，免费版不包含。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**查找某句话。**按说过的内容搜索并跳到对应场景。",
          "**查找人物或物体。**按人脸、物体或画面文字搜索。",
          "**剪辑。**从 Mac 应用发送片段到 Premiere Pro 或 DaVinci Resolve，或拖入 Final Cut Pro。"
        ]
      },
      details: {
        id: "local-ai-and-limits",
        title: "本地 AI 与限制",
        content: [
          "**Mac 应用在设备上运行模型，Docker 版则可在本地 Ollama 和云端 Gemini API 之间选择。** 官网称模型只需下载一次，约需 20 GB 可用空间，之后可离线使用。"
        ],
        columns: [
          "项目",
          "项目的说法",
          "限制"
        ],
        rows: [
          {
            "项目": "Mac 应用的 AI",
            "项目的说法": "索引、搜索和智能体的语言模型在 Mac 上运行，模型下载后可离线",
            "限制": "16 GB 以上内存；不支持 8 GB 和 Intel Mac"
          },
          {
            "项目": "Docker 版的 AI",
            "项目的说法": "设置时可选本地 Ollama（README 示例：qwen2.5:7b-instruct）、Gemini API 或不使用 AI",
            "限制": "Gemini 是云服务"
          },
          {
            "项目": "内存档位",
            "项目的说法": "16 GB：完整搜索加简短描述；32 GB 以上：完整场景描述",
            "限制": "索引深度取决于内存"
          },
          {
            "项目": "项目状态",
            "项目的说法": "README：Mac 应用可用于生产，Docker 版尚未",
            "限制": "Docker 版可能有未完成的功能"
          }
        ]
      },
      hardware: {
        id: "hardware",
        title: "硬件要求",
        items: [
          "**Mac 应用：**Apple Silicon、16 GB 及以上内存、macOS 14 或更高版本，模型约需 20 GB 空闲空间。",
          "**Docker 版：**x86-64 或 ARM64；可通过 `docker-compose.cuda.yml` 选用 NVIDIA GPU；未公布最低配置。",
          "**完整场景描述**在 Mac 应用中需要 32 GB 及以上内存（项目说明）。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**无法连接 Ollama。**README 要求先拉取模型，再用 `OLLAMA_HOST=0.0.0.0:11434 ollama serve` 启动；该地址会把 Ollama 暴露到网络，仅在可信网络中使用。",
          "**未向 Docker 共享文件夹。**在 Docker Desktop 文件共享中添加视频文件夹，并与 `HOST_MEDIA_PATH` 一致。",
          "**Safari：**请用 `http://127.0.0.1:3745` 代替 localhost。",
          "**GPU 未被使用（用户反馈）：**有 issue 称即使有 NVIDIA 显卡仍回退到 CPU。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**Orcah Studio 称你的素材绝不上传；其隐私政策也列出了应用实际会发送的内容。**本文阅读的是 2026 年 12 月 30 日版本。"
        ],
        items: [
          "政策称索引、转写、人脸检测、向量嵌入和搜索均在本地运行，下载模型后无需联网。",
          "政策列出授权校验、每日更新检查、模型下载和你主动发送的反馈；崩溃报告发送给 Sentry，默认开启（可在 Settings 的 Privacy 中关闭）。地名查询、音乐识别、地图和 Strava 在启用前均关闭。免费版在授权校验时会发送注册邮箱；激活授权时还会发送 Mac 的名称、芯片、内存、macOS 版本和序列号。",
          "通过 MCP 连接的外部助手可访问缩略图、转写文本、人名和地名以及文件位置；如果它能打开你 Mac 上的文件，也能打开视频本身。",
          "官网使用 Google Analytics 4 以及 X 和 Reddit 广告像素，在欧盟、英国和瑞士需经同意；其他地区政策将访问视为许可。",
          "人脸检测和聚类会处理生物特征数据；如果素材中有他人，数据保护规定可能对你适用。",
          "条款适用摩洛哥法律，争议由拉巴特法院处理，但强制性消费者法律赋予你当地法院管辖的除外。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Orcah Studio 与替代方案",
        content: [
          "目录中还有这些照片和视频库工具。"
        ],
        columns: [
          "工具",
          "适合在以下情况选择",
          "价格"
        ],
        rows: [
          {
            "工具": "Orcah Studio",
            "适合在以下情况选择": "你想在视频库中搜索说话内容、人脸和物体",
            "价格": "Docker 免费；Mac 应用至 2027 年 1 月 11 日 $199"
          },
          {
            "工具": "[Excire Foto](/zh/power-local-llm/excire-foto-review)",
            "适合在以下情况选择": "你想在 Windows 或 Mac 上对照片库做 AI 搜索",
            "价格": "一次性购买"
          },
          {
            "工具": "[PhotoPrism](/zh/power-local-llm/photoprism-review)",
            "适合在以下情况选择": "你想要带本地 AI 标签的自托管照片和视频库",
            "价格": "免费版；付费方案"
          },
          {
            "工具": "[Home-Gallery](/zh/power-local-llm/home-gallery-review)",
            "适合在以下情况选择": "你想要自托管的照片和视频网页图库",
            "价格": "免费"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Orcah Studio 就是 Edit Mind 吗？",
            a: "是。README 说明 Orcah Studio 以前叫 Edit Mind，edit-mind.com 会跳转到 orcah.app。代码仓库和部分软件包名称仍使用旧名。"
          },
          {
            q: "Orcah Studio 免费吗？",
            a: "自托管 Docker 版按 AGPL-3.0 免费。Mac 应用免费索引前 8 小时素材；定价页显示授权至 2027 年 1 月 11 日一次性 199 美元（原价 249 美元），最多 3 台设备，包含后续更新。免费额度仅限一台 Mac，需要提供电子邮箱，且不含向剪辑软件发送片段和 MCP 访问。"
          },
          {
            q: "可以只用本地模型使用 Orcah Studio 吗？",
            a: "据项目称可以。Mac 应用在设备上运行模型，Docker 设置提供本地 Ollama 选项。在 Docker 版中选择 Gemini 则会使用云服务。"
          },
          {
            q: "Orcah Studio 支持哪些平台？",
            a: "Mac 应用需要 Apple Silicon Mac、macOS 14 或更高版本和至少 16 GB 内存。Linux 服务器版处于测试阶段，iPhone 应用仅限邀请。Docker 版可在能运行 Docker 的 x86-64 或 ARM64 环境使用。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "Orcah Studio 适合想在自己的硬件上按语音、人脸和物体搜索大型视频库的用户，提供免费 Docker 版和原生 Mac 应用。",
          "需要注意：Docker 版尚未适合生产，Mac 应用需要 16 GB 以上内存，Docker 版中的 Gemini 是云服务，连接的 AI 助手可以读取你的库。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/IliasHad/orcah-studio) — README 与许可证。",
          "[Releases](https://github.com/IliasHad/orcah-studio/releases) — 版本 0.40.1。",
          "[Pricing](https://orcah.app/pricing) — Mac 应用价格。[Orcah Studio Free](https://orcah.app/free) — 免费版限制。",
          "[隐私政策](https://orcah.app/privacy) — 2026 年 12 月 30 日版本。",
          "[Terms](https://orcah.app/terms-and-conditions) — 适用法律与联系方式。",
          "[Changelog](https://orcah.app/changelog) — Mac 应用的发布记录。",
          "[Docker vs Mac](https://orcah.app/vs/docker-version) — 版本对比，项目标注核对日期为 2026 年 12 月 30 日。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[本地图像、视频与视觉工具对比](/zh/power-local-llm/local-llm-images-video-compared) — 图像和视频工具并排比较。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/orcah-studio-review-hero-pt.webp",
    title: "Análise do Orcah Studio (ex-Edit Mind): busca em vídeo com Docker grátis",
    seoTitle: "Análise do Orcah Studio: busca em vídeo, Docker grátis",
    intro: "O Orcah Studio, antes chamado Edit Mind, indexa sua videoteca e permite buscar cenas em linguagem natural. Existe como app nativo para Mac (grátis nas primeiras 8 horas de material, depois licença em pagamento único) e como edição Docker auto-hospedada gratuita sob AGPL-3.0. Esta análise cobre edições, instalação, hardware, IA local e privacidade.",
    metaDescription: "Análise do Orcah Studio (ex-Edit Mind): busque sua videoteca no seu hardware, com edição Docker grátis (AGPL-3.0) ou app nativo para Mac.",
    twitterDescription: "Análise do Orcah Studio: busca em vídeo em linguagem natural no seu hardware, em Docker grátis ou app para Mac.",
    audience: "Editores, arquivistas e usuários de home lab com grandes bibliotecas de vídeo que querem achar cenas por palavras faladas, rostos ou objetos e saber o que roda no próprio computador.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "orcah studio review",
    targetKeywords: [
      "análise orcah studio",
      "edit mind busca de vídeo",
      "indexação local de vídeo",
      "base de conhecimento de vídeo autohospedada",
      "preço orcah studio"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Orcah Studio, antes Edit Mind, permite buscar na sua própria videoteca em linguagem natural, e a edição Docker de código aberto pode ser auto-hospedada de graça sob AGPL-3.0.** O app nativo para Mac com Apple Silicon é grátis nas primeiras 8 horas de material e depois exige uma licença de pagamento único; o projeto considera o app de Mac pronto para produção e a edição Docker ainda não.",
    quickAnswerTop: {
      pt: {
        question: "O Orcah Studio mantém as minhas gravações no meu próprio computador?",
        answer: "Segundo o projeto, sim: o app de Mac indexa e busca no próprio aparelho e nunca envia seu material. Um assistente de IA externo conectado por MCP pode ler os dados da biblioteca e os arquivos de vídeo, e a edição Docker pode usar a API em nuvem Gemini, se você escolher.",
        bullets: [
          "App de Mac: grátis em 8 horas de material, depois $199 uma única vez até 11 de janeiro de 2027 (preço normal $249); edição Docker grátis sob AGPL-3.0.",
          "O app de Mac exige um Mac com Apple Silicon, 16 GB de memória ou mais e macOS 14 ou posterior.",
          "O app de Mac 0.5.2 saiu em 30 de dezembro de 2026; o último release Docker no GitHub é o 0.40.1, de 25 de outubro de 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o Orcah Studio",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "Instalar a edição Docker",
        anchor: "setup"
      },
      {
        label: "O que ele faz",
        anchor: "what-is-orcah-studio"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "IA local e limites",
        anchor: "local-ai-and-limits"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidade e limites",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        label: "Leituras relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Orcah Studio indexa a sua própria biblioteca de vídeos e permite buscar cenas pelo que foi dito, visto ou ouvido, como app pago para Mac ou edição Docker gratuita."
          },
          {
            type: "plain-terms",
            text: "Você aponta uma pasta de vídeos, o programa transcreve e analisa o conteúdo, e você busca em linguagem comum. A indexação e a busca rodam no seu computador, e um agente opcional e um servidor MCP permitem que outras ferramentas consultem a biblioteca."
          }
        ],
        items: [
          "Edição Docker: AGPL-3.0, gratuita e auto-hospedada; o README diz que está em desenvolvimento ativo e ainda não está pronta para produção.",
          "App de Mac: primeiras 8 horas grátis, depois $199 uma vez até 11 de janeiro de 2027 (preço normal $249), com atualizações futuras incluídas e até 3 dispositivos. As horas grátis valem para um único Mac, exigem um endereço de e-mail e não incluem o envio de clipes para um editor nem o acesso MCP.",
          "Uma versão de servidor Linux sem interface (beta) e um app de iPhone só por convite se pareiam com o app de Mac.",
          "Segundo o projeto, indexação, busca e o modelo de linguagem do agente rodam no Mac depois que os modelos são baixados.",
          "Versões mais recentes: app de Mac 0.5.2 (30 de dezembro de 2026), Docker 0.40.1 (25 de outubro de 2026)."
        ],
        callouts: [
          {
            type: "note",
            text: "Baseado no repositório, no site, na política de privacidade e no registro de alterações; não testamos o Orcah Studio."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter o Orcah Studio",
        content: [
          "**Baixe o app de Mac no site ou instale a edição Docker gratuita pelo GitHub.** O README oferece um instalador de uma linha que pergunta a pasta de vídeos e se você quer um modelo Ollama local, Gemini ou nenhuma IA; requer Docker Desktop."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[orcah.app](https://orcah.app)"
          },
          {
            Item: "Preços",
            Link: "[Orcah Studio pricing](https://orcah.app/pricing)"
          },
          {
            Item: "Código-fonte (edição Docker)",
            Link: "[Orcah Studio on GitHub](https://github.com/IliasHad/orcah-studio)"
          },
          {
            Item: "Versões",
            Link: "[Releases](https://github.com/IliasHad/orcah-studio/releases)"
          },
          {
            Item: "Registro de alterações (app para Mac)",
            Link: "[Changelog](https://orcah.app/changelog)"
          },
          {
            Item: "Página do servidor MCP",
            Link: "[MCP server](https://orcah.app/mcp)"
          }
        ],
        note: "O app de Mac é um produto separado e de código fechado: roda sem Docker e, segundo o site, envia clipes ao Premiere Pro e ao DaVinci Resolve; no Final Cut Pro, é só arrastar. O projeto diz que as vendas do app ajudam a financiar a versão Docker gratuita."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Orcah Studio"
        ],
        rows: [
          {
            Atributo: "Versão",
            "Orcah Studio": "App de Mac 0.5.2; Docker 0.40.1"
          },
          {
            Atributo: "Publicada",
            "Orcah Studio": "30 de dezembro de 2026 (Docker: 25 de outubro de 2026)"
          },
          {
            Atributo: "Último commit na main",
            "Orcah Studio": "30 de dezembro de 2026"
          },
          {
            Atributo: "Licença",
            "Orcah Studio": "AGPL-3.0 (edição Docker); app para Mac com licença paga"
          },
          {
            Atributo: "Plataforma",
            "Orcah Studio": "macOS 14+ (Apple Silicon, 16 GB+), servidor Linux (beta), Docker em Mac, Linux, Windows"
          },
          {
            Atributo: "Preço",
            "Orcah Studio": "Docker grátis; app de Mac grátis por 8 horas, depois $199 uma vez até 11 de janeiro de 2027 ($249 normal)"
          },
          {
            Atributo: "Feito com",
            "Orcah Studio": "TypeScript, Python, ChromaDB, PostgreSQL"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Instalar a edição Docker",
        content: [
          "**Instale o Docker Desktop, rode o instalador e adicione uma pasta de vídeos.**"
        ],
        numberedItems: [
          "Instale e inicie o Docker Desktop.",
          "Execute `bash <(curl -fsSL https://raw.githubusercontent.com/IliasHad/orcah-studio/main/install.sh)` no terminal (Git Bash ou WSL no Windows).",
          "Responda: pasta de vídeos e depois Ollama local, Gemini ou sem IA.",
          "Abra `http://localhost:3745`, crie uma conta, adicione a pasta nas configurações e clique em Rescan."
        ]
      },
      whatIs: {
        id: "what-is-orcah-studio",
        title: "O que o Orcah Studio faz",
        content: [
          "**O Orcah Studio transforma uma pasta de vídeos em uma base de conhecimento pesquisável.** Segundo o README, ele transcreve a fala, reconhece rostos, objetos e texto na tela, analisa cenas e guarda embeddings multimodelo no banco vetorial ChromaDB.",
          "Você busca por palavras faladas, pessoas, objetos, cor ou som, e os resultados levam à cena certa, não apenas ao arquivo. O site cita transcrições com falantes, marcação de rostos, correspondência visual e de áudio e um agente de vídeo com IA.",
          "O app de Mac envia clipes ao Adobe Premiere Pro e ao DaVinci Resolve, e você pode arrastá-los para o Final Cut Pro. A página do servidor MCP lista 49 ferramentas para que clientes como Claude, Claude Code, Cursor, Codex e OpenCode consultem a biblioteca indexada. As duas funções exigem a licença paga; o plano gratuito não as inclui."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Achar uma fala.** Busque algo que foi dito e vá direto à cena.",
          "**Achar uma pessoa ou objeto.** Busque por rosto, objeto ou texto na tela.",
          "**Editar.** Pelo app de Mac, envie um clipe ao Premiere Pro ou DaVinci Resolve, ou arraste para o Final Cut Pro."
        ]
      },
      details: {
        id: "local-ai-and-limits",
        title: "IA local e limites",
        content: [
          "**O app para Mac executa seus modelos no dispositivo, enquanto a edição Docker permite escolher entre o Ollama local e a API de nuvem Gemini.** O site diz que os modelos são baixados uma vez, ocupam cerca de 20 GB livres e depois funcionam offline."
        ],
        columns: [
          "Item",
          "O que o projeto diz",
          "Limite"
        ],
        rows: [
          {
            Item: "IA do app para Mac",
            "O que o projeto diz": "A indexação, a busca e o modelo de linguagem do agente rodam no Mac, offline após o download dos modelos",
            Limite: "16 GB+ de memória; sem suporte a 8 GB e Macs Intel"
          },
          {
            Item: "IA da edição Docker",
            "O que o projeto diz": "A configuração oferece Ollama local (exemplo do README: qwen2.5:7b-instruct), API Gemini ou nenhuma IA",
            Limite: "O Gemini é um serviço na nuvem"
          },
          {
            Item: "Faixas de memória",
            "O que o projeto diz": "16 GB: busca completa com legendas curtas; 32 GB+: descrições completas das cenas",
            Limite: "A profundidade do índice depende da RAM"
          },
          {
            Item: "Situação do projeto",
            "O que o projeto diz": "README: app de Mac pronto para produção; edição Docker ainda não",
            Limite: "Espere recursos incompletos na edição Docker"
          }
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        items: [
          "**App de Mac:** Apple Silicon, 16 GB de memória ou mais, macOS 14 ou posterior e cerca de 20 GB livres para os modelos.",
          "**Edição Docker:** x86-64 ou ARM64; GPU NVIDIA opcional com o arquivo `docker-compose.cuda.yml`; não há mínimo publicado.",
          "**Descrições completas de cena** no app de Mac exigem 32 GB de memória ou mais, segundo o projeto."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Ollama inacessível.** O README manda iniciar com `OLLAMA_HOST=0.0.0.0:11434 ollama serve` e baixar o modelo antes; esse endereço expõe o Ollama na rede, use só em uma rede confiável.",
          "**Pasta não compartilhada com o Docker.** Inclua a pasta de vídeos no compartilhamento de arquivos do Docker Desktop; ela deve bater com `HOST_MEDIA_PATH`.",
          "**Safari:** use `http://127.0.0.1:3745` em vez de localhost.",
          "**GPU sem uso (relatos de usuários):** algumas issues indicam processamento na CPU mesmo com placa NVIDIA."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**O Orcah Studio diz que seu material nunca é enviado; a política de privacidade também lista o que o app envia.** Foi lida a versão de 30 de dezembro de 2026."
        ],
        items: [
          "Segundo a política, indexação, transcrição, detecção de rostos, embeddings e busca rodam localmente, e não é preciso rede depois de baixar os modelos.",
          "A política lista verificação de licença, checagem diária de atualizações, download de modelos e o feedback que você enviar; relatórios de falha vão para o Sentry e vêm ativados (desative em Settings, Privacy). Nomes de lugares, identificação de música, mapas e Strava ficam desligados até você ativar. No plano gratuito, a verificação envia o e-mail do cadastro; ao ativar uma licença, também são enviados o nome, o chip, a memória, a versão do macOS e o número de série do seu Mac.",
          "Um assistente externo conectado por MCP pode acessar miniaturas, transcrições, nomes de pessoas e lugares e o local dos arquivos, e os vídeos, se puder abrir arquivos no seu Mac.",
          "O site usa Google Analytics 4 e pixels de publicidade do X e do Reddit, com consentimento na UE, no Reino Unido e na Suíça; em outros lugares a política trata a visita como permissão.",
          "A detecção e o agrupamento de rostos processam dados biométricos; se o material mostrar outras pessoas, regras de proteção de dados podem valer para você.",
          "Os termos seguem as leis do Marrocos, com os tribunais de Rabat, salvo quando o direito do consumidor obrigatório der a você os tribunais locais."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Orcah Studio frente às alternativas",
        content: [
          "Estas ferramentas de bibliotecas de fotos e vídeos também estão no diretório."
        ],
        columns: [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "Orcah Studio",
            "Escolha se": "Você quer buscar palavras faladas, rostos e objetos em uma biblioteca de vídeos",
            "Preço": "Docker grátis; app de Mac $199 até 11 de janeiro de 2027"
          },
          {
            Ferramenta: "[Excire Foto](/pt/power-local-llm/excire-foto-review)",
            "Escolha se": "Você quer busca com IA em bibliotecas de fotos no Windows ou Mac",
            "Preço": "Compra única"
          },
          {
            Ferramenta: "[PhotoPrism](/pt/power-local-llm/photoprism-review)",
            "Escolha se": "Você quer uma biblioteca de fotos e vídeos autohospedada com rótulos de IA locais",
            "Preço": "Edição gratuita; planos pagos"
          },
          {
            Ferramenta: "[Home-Gallery](/pt/power-local-llm/home-gallery-review)",
            "Escolha se": "Você quer uma galeria web autohospedada de fotos e vídeos",
            "Preço": "Grátis"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Orcah Studio é o mesmo que o Edit Mind?",
            a: "Sim. O README diz que o Orcah Studio se chamava antes Edit Mind, e edit-mind.com redireciona para orcah.app. O repositório e alguns nomes de pacotes ainda usam o nome anterior."
          },
          {
            q: "O Orcah Studio é grátis?",
            a: "A edição Docker auto-hospedada é gratuita sob AGPL-3.0. O app de Mac indexa de graça as primeiras 8 horas; segundo a página de preços, a licença custa $199 uma única vez até 11 de janeiro de 2027 (normal $249), vale para até 3 dispositivos e inclui atualizações futuras. Os preços no Brasil podem variar bastante devido a impostos de importação. As horas grátis valem para um único Mac, exigem um endereço de e-mail e não incluem o envio de clipes para um editor nem o acesso MCP."
          },
          {
            q: "Posso usar o Orcah Studio só com modelos locais?",
            a: "Segundo o projeto, sim. O app para Mac executa seus modelos no dispositivo, e a configuração Docker oferece uma opção local do Ollama. Escolher o Gemini na edição Docker usa um serviço na nuvem."
          },
          {
            q: "Em quais plataformas o Orcah Studio roda?",
            a: "O app de Mac exige um Mac com Apple Silicon, macOS 14 ou posterior e 16 GB de memória ou mais. Há uma versão de servidor Linux em beta e o app de iPhone é só por convite. A edição Docker roda onde o Docker rodar, em x86-64 ou ARM64."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O Orcah Studio serve para grandes videotecas que você quer consultar por fala, rostos e objetos no seu próprio hardware, com edição Docker gratuita e app nativo para Mac.",
          "As ressalvas: a edição Docker ainda não está pronta para produção, o app de Mac pede 16 GB ou mais, o Gemini na edição Docker é um serviço em nuvem e assistentes de IA conectados podem ler sua biblioteca."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/IliasHad/orcah-studio) — README e licença.",
          "[Releases](https://github.com/IliasHad/orcah-studio/releases) — versão 0.40.1.",
          "[Pricing](https://orcah.app/pricing) — preço do app para Mac. [Orcah Studio Free](https://orcah.app/free) — limites do plano gratuito.",
          "[Privacidade](https://orcah.app/privacy) — política de 30 de dezembro de 2026.",
          "[Terms](https://orcah.app/terms-and-conditions) — lei aplicável e contato.",
          "[Changelog](https://orcah.app/changelog) — versões do app para Mac.",
          "[Docker vs Mac](https://orcah.app/vs/docker-version) — comparação das edições, datada pelo projeto em 30 de dezembro de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Ferramentas locais de imagem, vídeo e visão comparadas](/pt/power-local-llm/local-llm-images-video-compared) — ferramentas de imagem e vídeo lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/orcah-studio-review-hero-ar.webp",
    title: "مراجعة Orcah Studio (Edit Mind سابقًا): بحث في الفيديو ونسخة Docker مجانية",
    seoTitle: "مراجعة Orcah Studio: بحث فيديو وDocker مجاني",
    intro: "يفهرس Orcah Studio (الاسم السابق Edit Mind) مكتبة الفيديو لديك ويتيح البحث عن المشاهد بلغة طبيعية. يتوفر كتطبيق Mac أصلي (مجاني لأول 8 ساعات من اللقطات ثم رخصة تُدفع مرة واحدة) وكنسخة Docker مجانية مستضافة ذاتيًا بترخيص AGPL-3.0. تتناول المراجعة النسخ والتثبيت والعتاد والذكاء الاصطناعي المحلي والخصوصية.",
    metaDescription: "مراجعة Orcah Studio (Edit Mind سابقًا): ابحث في مكتبة الفيديو على عتادك بنسخة Docker مجانية (AGPL-3.0) أو تطبيق Mac أصلي. التثبيت والمتطلبات.",
    twitterDescription: "مراجعة Orcah Studio: بحث في الفيديو بلغة طبيعية على عتادك، بنسخة Docker مجانية أو تطبيق Mac.",
    audience: "المونتيرون وأمناء الأرشيف ومستخدمو المختبرات المنزلية الذين لديهم مكتبات فيديو كبيرة ويريدون العثور على المشاهد بالكلام أو الوجوه أو الأشياء ومعرفة ما يعمل على أجهزتهم.",
    readTime: "قراءة 5 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "orcah studio review",
    targetKeywords: [
      "مراجعة orcah studio",
      "edit mind بحث في الفيديو",
      "فهرسة الفيديو محليًا",
      "قاعدة معرفة فيديو مستضافة ذاتيًا",
      "سعر orcah studio"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يتيح Orcah Studio (Edit Mind سابقًا) البحث في مكتبة الفيديو الخاصة بك بلغة طبيعية، ونسخة Docker مفتوحة المصدر تُستضاف ذاتيًا مجانًا بترخيص AGPL-3.0.** تطبيق Mac الأصلي لأجهزة Apple Silicon مجاني لأول 8 ساعات من اللقطات ثم يتطلب رخصة تُدفع مرة واحدة؛ ويصف المشروع تطبيق Mac بأنه جاهز للإنتاج ونسخة Docker بأنها لم تصل لذلك بعد.",
    quickAnswerTop: {
      ar: {
        question: "هل يُبقي Orcah Studio لقطاتي على جهازي؟",
        answer: "وفق المشروع نعم: تطبيق Mac يفهرس ويبحث على الجهاز ولا يرفع اللقطات أبدًا. لكن مساعد ذكاء اصطناعي خارجي تربطه عبر MCP يمكنه قراءة بيانات المكتبة وملفات الفيديو، ونسخة Docker قد تستخدم واجهة Gemini السحابية إن اخترتها.",
        bullets: [
          "تطبيق Mac مجاني لأول 8 ساعات، ثم $199 مرة واحدة حتى 11 يناير 2027 (السعر العادي $249)؛ ونسخة Docker مجانية بترخيص AGPL-3.0.",
          "يحتاج تطبيق Mac إلى جهاز Apple Silicon بذاكرة 16 GB أو أكثر وmacOS 14 أو أحدث.",
          "صدر تطبيق Mac 0.5.2 في 30 ديسمبر 2026؛ وأحدث إصدار Docker على GitHub هو 0.40.1 بتاريخ 25 أكتوبر 2026."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على Orcah Studio",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "تثبيت نسخة Docker",
        anchor: "setup"
      },
      {
        label: "ما الذي يفعله",
        anchor: "what-is-orcah-studio"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "الذكاء الاصطناعي المحلي والحدود",
        anchor: "local-ai-and-limits"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "الخصوصية والحدود",
        anchor: "privacy"
      },
      {
        label: "البدائل",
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
        id: "key-takeaways",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "يفهرس Orcah Studio مكتبة الفيديو الخاصة بك ويتيح البحث عن المشاهد بحسب ما قيل أو ظهر أو سُمع، كتطبيق ماك مدفوع أو كنسخة Docker مجانية."
          },
          {
            type: "plain-terms",
            text: "تحدد مجلد فيديوهات فيقوم البرنامج بتفريغها وتحليلها، ثم تبحث بلغة عادية. تعمل الفهرسة والبحث على جهازك، ويتيح وكيل اختياري وخادم MCP لأدوات أخرى الاستعلام عن المكتبة."
          }
        ],
        items: [
          "نسخة Docker: AGPL-3.0، مجانية ومستضافة ذاتيًا؛ ويقول README إنها قيد التطوير النشط وليست جاهزة للإنتاج بعد.",
          "تطبيق Mac: أول 8 ساعات مجانًا ثم $199 مرة واحدة حتى 11 يناير 2027 (السعر العادي $249)، مع التحديثات المستقبلية وحتى 3 أجهزة. تقتصر الساعات المجانية على جهاز Mac واحد وتتطلب عنوان بريد إلكتروني، ولا تشمل إرسال المقاطع إلى برنامج المونتاج ولا الوصول عبر MCP.",
          "نسخة خادم Linux بلا واجهة (تجريبية) وتطبيق iPhone بدعوة فقط يقترنان بتطبيق Mac.",
          "وفق المشروع، تعمل الفهرسة والبحث ونموذج اللغة للوكيل على جهاز Mac بعد تنزيل النماذج.",
          "أحدث الإصدارات: تطبيق Mac 0.5.2 (30 ديسمبر 2026)، وإصدار Docker 0.40.1 (25 أكتوبر 2026)."
        ],
        callouts: [
          {
            type: "note",
            text: "تستند المادة إلى المستودع والموقع وسياسة الخصوصية وسجل التغييرات؛ ولم نجرّب Orcah Studio بأنفسنا."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Orcah Studio",
        content: [
          "**نزّل تطبيق Mac من الموقع أو ثبّت نسخة Docker المجانية من GitHub.** يوفّر README سكربت تثبيت بسطر واحد يسأل عن مجلد الفيديو وعن نموذج Ollama محلي أو Gemini أو بلا ذكاء اصطناعي، ويحتاج إلى Docker Desktop."
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
          {
            "البند": "الموقع",
            "الرابط": "[orcah.app](https://orcah.app)"
          },
          {
            "البند": "الأسعار",
            "الرابط": "[Orcah Studio pricing](https://orcah.app/pricing)"
          },
          {
            "البند": "الشيفرة المصدرية (نسخة Docker)",
            "الرابط": "[Orcah Studio on GitHub](https://github.com/IliasHad/orcah-studio)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[Releases](https://github.com/IliasHad/orcah-studio/releases)"
          },
          {
            "البند": "سجل التغييرات (تطبيق ماك)",
            "الرابط": "[Changelog](https://orcah.app/changelog)"
          },
          {
            "البند": "صفحة خادم MCP",
            "الرابط": "[MCP server](https://orcah.app/mcp)"
          }
        ],
        note: "تطبيق Mac منتج منفصل مغلق المصدر: يعمل دون Docker ووفق الموقع يرسل المقاطع إلى Premiere Pro وDaVinci Resolve، وتُسحب إلى Final Cut Pro. ويقول المشروع إن مبيعات التطبيق تساعد في تمويل نسخة Docker المجانية."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "Orcah Studio"
        ],
        rows: [
          {
            "البند": "الإصدار",
            "Orcah Studio": "تطبيق Mac 0.5.2؛ Docker 0.40.1"
          },
          {
            "البند": "تاريخ النشر",
            "Orcah Studio": "30 ديسمبر 2026 (إصدار Docker: 25 أكتوبر 2026)"
          },
          {
            "البند": "آخر إيداع على main",
            "Orcah Studio": "30 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "Orcah Studio": "AGPL-3.0 (نسخة Docker)؛ تطبيق ماك بترخيص مدفوع"
          },
          {
            "البند": "المنصة",
            "Orcah Studio": "macOS 14+ (Apple Silicon، 16 GB+)، خادم Linux (تجريبي)، Docker على Mac وLinux وWindows"
          },
          {
            "البند": "السعر",
            "Orcah Studio": "Docker مجاني؛ تطبيق Mac مجاني 8 ساعات ثم $199 مرة واحدة حتى 11 يناير 2027 ($249 عادي)"
          },
          {
            "البند": "مبني بـ",
            "Orcah Studio": "TypeScript وPython وChromaDB وPostgreSQL"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "تثبيت نسخة Docker",
        content: [
          "**ثبّت Docker Desktop وشغّل المثبّت وأضف مجلد فيديو.**"
        ],
        numberedItems: [
          "ثبّت Docker Desktop وشغّله.",
          "نفّذ `bash <(curl -fsSL https://raw.githubusercontent.com/IliasHad/orcah-studio/main/install.sh)` في الطرفية (Git Bash أو WSL على Windows).",
          "أجب عن الأسئلة: مجلد الفيديو ثم Ollama محلي أو Gemini أو بلا ذكاء اصطناعي.",
          "افتح `http://localhost:3745` وأنشئ حسابًا وأضف المجلد من الإعدادات واضغط Rescan."
        ]
      },
      whatIs: {
        id: "what-is-orcah-studio",
        title: "ما الذي يفعله Orcah Studio",
        content: [
          "**يحوّل Orcah Studio مجلد فيديوهات إلى قاعدة معرفة قابلة للبحث.** بحسب README، يفرّغ الكلام نصيًا ويتعرف على الوجوه والأشياء والنصوص على الشاشة ويحلل المشاهد ويخزن تمثيلات متعددة النماذج في قاعدة البيانات المتجهية ChromaDB.",
          "تبحث بالكلام المنطوق أو الأشخاص أو الأشياء أو اللون أو الصوت، فتقودك النتائج إلى المشهد المطلوب لا إلى الملف فقط. يذكر الموقع تفريغًا نصيًا مع تمييز المتحدثين ووسم الوجوه ومطابقة بصرية وصوتية ووكيل فيديو بالذكاء الاصطناعي.",
          "يرسل تطبيق Mac المقاطع إلى Adobe Premiere Pro وDaVinci Resolve، ويمكنك سحبها إلى Final Cut Pro. وتسرد صفحة خادم MCP 49 أداة تتيح لعملاء مثل Claude وClaude Code وCursor وCodex وOpenCode الاستعلام عن المكتبة المفهرسة. وتتطلب الميزتان الرخصة المدفوعة، ولا تتوفران في الخطة المجانية."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**العثور على عبارة.** ابحث عما قيل وانتقل إلى المشهد.",
          "**العثور على شخص أو شيء.** ابحث بالوجه أو الشيء أو النص الظاهر.",
          "**المونتاج.** من تطبيق Mac أرسل المقطع إلى Premiere Pro أو DaVinci Resolve أو اسحبه إلى Final Cut Pro."
        ]
      },
      details: {
        id: "local-ai-and-limits",
        title: "الذكاء الاصطناعي المحلي والحدود",
        content: [
          "**يشغّل تطبيق ماك نماذجه على الجهاز، أما نسخة Docker فتتيح الاختيار بين Ollama المحلي وواجهة Gemini السحابية.** يذكر الموقع أن النماذج تُنزَّل مرة واحدة وتحتاج نحو 20 GB من المساحة الحرة ثم تعمل دون اتصال."
        ],
        columns: [
          "البند",
          "ما يقوله المشروع",
          "الحد"
        ],
        rows: [
          {
            "البند": "ذكاء تطبيق ماك",
            "ما يقوله المشروع": "تعمل الفهرسة والبحث ونموذج اللغة الخاص بالوكيل على Mac، ودون اتصال بعد تنزيل النماذج",
            "الحد": "ذاكرة 16 GB+؛ لا دعم لأجهزة 8 GB ولا لأجهزة Mac بمعالج Intel"
          },
          {
            "البند": "ذكاء نسخة Docker",
            "ما يقوله المشروع": "يتيح الإعداد Ollama محليًا (مثال README: qwen2.5:7b-instruct) أو واجهة Gemini أو بلا ذكاء اصطناعي",
            "الحد": "Gemini خدمة سحابية"
          },
          {
            "البند": "مستويات الذاكرة",
            "ما يقوله المشروع": "16 GB: بحث كامل مع وصف قصير؛ 32 GB+: وصف كامل للمشاهد",
            "الحد": "عمق الفهرس يعتمد على الذاكرة"
          },
          {
            "البند": "حالة المشروع",
            "ما يقوله المشروع": "README: تطبيق Mac جاهز للإنتاج ونسخة Docker ليست بعد",
            "الحد": "توقّع ميزات غير مكتملة في نسخة Docker"
          }
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات العتاد",
        items: [
          "**تطبيق Mac:** Apple Silicon وذاكرة 16 GB أو أكثر وmacOS 14 أو أحدث ونحو 20 GB فارغة للنماذج.",
          "**نسخة Docker:** x86-64 أو ARM64، وبطاقة NVIDIA اختيارية عبر `docker-compose.cuda.yml`، ولا حد أدنى منشور.",
          "**أوصاف المشاهد الكاملة** في تطبيق Mac تحتاج وفق المشروع إلى 32 GB أو أكثر."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**تعذّر الوصول إلى Ollama.** يطلب README تشغيله بـ `OLLAMA_HOST=0.0.0.0:11434 ollama serve` بعد سحب النموذج؛ وهذا العنوان يكشف Ollama على الشبكة، فاستخدمه على شبكة موثوقة فقط.",
          "**مجلد غير مشارك مع Docker.** أضف مجلد الفيديو إلى مشاركة الملفات في Docker Desktop ويجب أن يطابق `HOST_MEDIA_PATH`.",
          "**Safari:** استخدم `http://127.0.0.1:3745` بدل localhost.",
          "**بطاقة رسومية غير مستخدمة (بلاغات مستخدمين):** تذكر بعض المشكلات الرجوع إلى المعالج رغم وجود بطاقة NVIDIA."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والحدود",
        content: [
          "**يقول Orcah Studio إن لقطاتك لا تُرفع أبدًا، وتسرد سياسة الخصوصية أيضًا ما يرسله التطبيق.** قُرئت النسخة المؤرخة 30 ديسمبر 2026."
        ],
        items: [
          "وفق السياسة تعمل الفهرسة والتفريغ واكتشاف الوجوه والتضمينات والبحث محليًا، ولا حاجة إلى شبكة بعد تنزيل النماذج.",
          "تذكر السياسة فحص الرخصة وفحصًا يوميًا للتحديثات وتنزيل النماذج والملاحظات التي ترسلها؛ تقارير الأعطال تذهب إلى Sentry وتكون مفعّلة افتراضيًا (أوقفها من Settings ثم Privacy). أسماء الأماكن والتعرف على الموسيقى والخرائط وStrava متوقفة حتى تفعّلها. في الخطة المجانية يُرسل فحص الرخصة بريدك الإلكتروني المسجَّل، وعند تفعيل رخصة يُرسل أيضًا اسم جهاز Mac وشريحته وذاكرته وإصدار macOS ورقمه التسلسلي.",
          "يمكن لمساعد خارجي مربوط عبر MCP الوصول إلى الصور المصغّرة والنصوص المفرغة وأسماء الأشخاص والأماكن ومواقع الملفات، وإلى ملفات الفيديو إن استطاع فتح الملفات على جهازك.",
          "يستخدم الموقع Google Analytics 4 وبكسلات إعلانية من X وReddit بموافقة في الاتحاد الأوروبي والمملكة المتحدة وسويسرا؛ وفي غيرها تعدّ السياسة الزيارة إذنًا.",
          "يعالج اكتشاف الوجوه وتجميعها بيانات حيوية؛ فإذا ظهر أشخاص آخرون في لقطاتك فقد تنطبق عليك قواعد حماية البيانات.",
          "تخضع الشروط لقانون المغرب وتنظر محاكم الرباط في النزاعات، إلا إذا منحك قانون المستهلك الإلزامي محاكمك المحلية."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Orcah Studio مقابل البدائل",
        content: [
          "هذه الأدوات الخاصة بمكتبات الصور والفيديو موجودة أيضًا في الدليل."
        ],
        columns: [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        rows: [
          {
            "الأداة": "Orcah Studio",
            "اخترها إذا": "كنت تريد البحث عن الكلام والوجوه والأشياء في مكتبة فيديو",
            "السعر": "Docker مجاني؛ تطبيق Mac $199 حتى 11 يناير 2027"
          },
          {
            "الأداة": "[Excire Foto](/ar/power-local-llm/excire-foto-review)",
            "اخترها إذا": "كنت تريد بحثًا بالذكاء الاصطناعي في مكتبات الصور على Windows أو Mac",
            "السعر": "شراء لمرة واحدة"
          },
          {
            "الأداة": "[PhotoPrism](/ar/power-local-llm/photoprism-review)",
            "اخترها إذا": "كنت تريد مكتبة صور وفيديو مستضافة ذاتيًا مع وسوم ذكاء اصطناعي محلية",
            "السعر": "نسخة مجانية؛ خطط مدفوعة"
          },
          {
            "الأداة": "[Home-Gallery](/ar/power-local-llm/home-gallery-review)",
            "اخترها إذا": "كنت تريد معرض ويب مستضافًا ذاتيًا للصور والفيديو",
            "السعر": "مجاني"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Orcah Studio هو نفسه Edit Mind؟",
            a: "نعم. يذكر README أن Orcah Studio كان يُسمى سابقًا Edit Mind، ويعيد edit-mind.com التوجيه إلى orcah.app. ما زال المستودع وبعض أسماء الحزم يستخدمان الاسم القديم."
          },
          {
            q: "هل Orcah Studio مجاني؟",
            a: "نسخة Docker المستضافة ذاتيًا مجانية بترخيص AGPL-3.0. يفهرس تطبيق Mac أول 8 ساعات مجانًا؛ ووفق صفحة الأسعار تكلّف الرخصة $199 مرة واحدة حتى 11 يناير 2027 (السعر العادي $249)، وتشمل حتى 3 أجهزة والتحديثات المستقبلية. تقتصر الساعات المجانية على جهاز Mac واحد وتتطلب عنوان بريد إلكتروني، ولا تشمل إرسال المقاطع إلى برنامج المونتاج ولا الوصول عبر MCP."
          },
          {
            q: "هل أستطيع استخدام Orcah Studio مع النماذج المحلية فقط؟",
            a: "بحسب المشروع، نعم. يشغّل تطبيق ماك نماذجه على الجهاز، ويقدم إعداد Docker خيار Ollama محليًا. أما اختيار Gemini في نسخة Docker فيعني استخدام خدمة سحابية."
          },
          {
            q: "على أي منصات يعمل Orcah Studio؟",
            a: "يحتاج تطبيق Mac إلى جهاز Apple Silicon بنظام macOS 14 أو أحدث وذاكرة 16 GB أو أكثر. نسخة خادم Linux تجريبية وتطبيق iPhone بدعوة فقط. وتعمل نسخة Docker حيثما يعمل Docker على x86-64 أو ARM64."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب Orcah Studio مكتبات الفيديو الكبيرة التي تريد البحث فيها بالكلام والوجوه والأشياء على عتادك، مع نسخة Docker مجانية وتطبيق Mac أصلي.",
          "التحفظات: نسخة Docker ليست جاهزة للإنتاج بعد، وتطبيق Mac يحتاج 16 GB أو أكثر، وGemini في نسخة Docker خدمة سحابية، ومساعدو الذكاء الاصطناعي المربوطون يمكنهم قراءة مكتبتك."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/IliasHad/orcah-studio) — README والترخيص.",
          "[Releases](https://github.com/IliasHad/orcah-studio/releases) — الإصدار 0.40.1.",
          "[Pricing](https://orcah.app/pricing) — سعر تطبيق ماك. [Orcah Studio Free](https://orcah.app/free) — حدود الخطة المجانية.",
          "[الخصوصية](https://orcah.app/privacy) — السياسة المؤرخة 30 ديسمبر 2026.",
          "[Terms](https://orcah.app/terms-and-conditions) — القانون الواجب التطبيق وجهة الاتصال.",
          "[Changelog](https://orcah.app/changelog) — إصدارات تطبيق ماك.",
          "[Docker vs Mac](https://orcah.app/vs/docker-version) — مقارنة النسخ، مؤرخة من المشروع في 30 ديسمبر 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مقارنة أدوات الصور والفيديو والرؤية المحلية](/ar/power-local-llm/local-llm-images-video-compared) — أدوات الصور والفيديو جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/orcah-studio-review-hero-ko.webp",
    title: "Orcah Studio 리뷰(구 Edit Mind): 무료 Docker 에디션을 갖춘 영상 검색",
    seoTitle: "Orcah Studio 리뷰: 무료 Docker판 영상 검색",
    intro: "Orcah Studio(구 Edit Mind)는 영상 라이브러리를 색인해 자연어로 장면을 검색하게 해 줍니다. 네이티브 Mac 앱(영상 8시간까지 무료, 이후 1회 결제 라이선스)과 AGPL-3.0의 무료 셀프 호스팅 Docker 에디션이 있습니다. 이 리뷰는 에디션, 설치, 하드웨어, 로컬 AI, 개인정보 처리를 다룹니다.",
    metaDescription: "Orcah Studio 리뷰(구 Edit Mind): 내 하드웨어에서 영상 라이브러리를 검색합니다. AGPL-3.0 무료 Docker 에디션과 네이티브 Mac 앱, 설치, 필요 사양을 안내합니다.",
    twitterDescription: "Orcah Studio 리뷰: 내 장비에서 자연어로 영상 검색. 무료 Docker 에디션이나 Mac 앱을 선택할 수 있습니다.",
    audience: "대규모 영상 라이브러리를 가진 편집자, 아카이브 담당자, 홈랩 사용자로, 말한 내용·얼굴·사물로 장면을 찾고 자신의 기기에서 무엇이 실행되는지 알고 싶은 분.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "orcah studio review",
    targetKeywords: [
      "orcah studio 리뷰",
      "edit mind 영상 검색",
      "로컬 영상 색인",
      "셀프 호스팅 영상 지식 베이스",
      "orcah studio 가격"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Orcah Studio(구 Edit Mind)는 내 영상 라이브러리를 자연어로 검색하게 해 주며, 오픈소스 Docker 에디션은 AGPL-3.0으로 무료 셀프 호스팅할 수 있습니다.** Apple Silicon용 Mac 앱은 영상 8시간까지 무료이고 이후에는 1회 결제 라이선스가 필요합니다. 프로젝트는 Mac 앱은 운영용으로 준비되었고 Docker 에디션은 아직 아니라고 합니다.",
    quickAnswerTop: {
      ko: {
        question: "Orcah Studio는 내 영상을 내 기기에만 두나요?",
        answer: "프로젝트에 따르면 그렇습니다. Mac 앱은 기기에서 색인과 검색을 수행하며 영상을 업로드하지 않습니다. 다만 MCP로 연결한 외부 AI 어시스턴트는 라이브러리 데이터와 영상 파일을 읽을 수 있고, Docker 에디션은 선택 시 클라우드 Gemini API를 씁니다.",
        bullets: [
          "Mac 앱은 영상 8시간까지 무료, 이후 2027년 1월 11일까지 1회 $199(정가 $249). Docker 에디션은 AGPL-3.0으로 무료입니다.",
          "Mac 앱은 Apple Silicon Mac, 메모리 16GB 이상, macOS 14 이상이 필요합니다.",
          "Mac 앱 0.5.2는 2026년 12월 30일 공개되었고, GitHub의 최신 Docker 릴리스는 2026년 10월 25일의 0.40.1입니다."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "빠른 답",
        anchor: "quick-answer"
      },
      {
        label: "Orcah Studio 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "Docker 에디션 설치",
        anchor: "setup"
      },
      {
        label: "하는 일",
        anchor: "what-is-orcah-studio"
      },
      {
        label: "사용 예",
        anchor: "usage"
      },
      {
        label: "로컬 AI와 한계",
        anchor: "local-ai-and-limits"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "개인정보와 한계",
        anchor: "privacy"
      },
      {
        label: "대안",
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
        id: "key-takeaways",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Orcah Studio는 내 영상 라이브러리를 색인하고 말한 내용, 보이는 장면, 들리는 소리로 장면을 검색하게 해 주며, 유료 Mac 앱과 무료 Docker 판이 있습니다."
          },
          {
            type: "plain-terms",
            text: "영상 폴더를 지정하면 전사와 분석이 이루어지고 일상 언어로 검색할 수 있습니다. 색인과 검색은 내 기기에서 실행되며, 선택형 에이전트와 MCP 서버로 다른 도구가 라이브러리를 조회할 수 있습니다."
          }
        ],
        items: [
          "Docker 에디션: AGPL-3.0, 무료, 셀프 호스팅. README는 활발히 개발 중이며 아직 운영용이 아니라고 합니다.",
          "Mac 앱: 처음 8시간 무료, 이후 2027년 1월 11일까지 1회 $199(정가 $249), 향후 업데이트 포함, 최대 3대. 무료 시간은 Mac 1대에만 적용되고 이메일 주소가 필요하며, 편집 프로그램으로 클립 보내기와 MCP 접근은 포함되지 않습니다.",
          "화면 없는 Linux 서버판(베타)과 초대제 iPhone 앱이 Mac 앱과 연결됩니다.",
          "프로젝트에 따르면 모델을 내려받은 뒤 색인, 검색, 에이전트 언어 모델은 Mac에서 동작합니다.",
          "최신 버전: Mac 앱 0.5.2(2026년 12월 30일), Docker 릴리스 0.40.1(2026년 10월 25일)."
        ],
        callouts: [
          {
            type: "note",
            text: "저장소, 웹사이트, 개인정보처리방침, 변경 로그를 바탕으로 했으며 Orcah Studio를 직접 테스트하지는 않았습니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Orcah Studio 받기",
        content: [
          "**Mac 앱은 웹사이트에서 받고, 무료 Docker 에디션은 GitHub에서 설치합니다.** README의 한 줄 설치 스크립트는 영상 폴더와 로컬 Ollama 모델, Gemini, AI 미사용 중 선택을 묻습니다. Docker Desktop이 필요합니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[orcah.app](https://orcah.app)"
          },
          {
            "항목": "가격",
            "링크": "[Orcah Studio pricing](https://orcah.app/pricing)"
          },
          {
            "항목": "소스 코드(Docker 판)",
            "링크": "[Orcah Studio on GitHub](https://github.com/IliasHad/orcah-studio)"
          },
          {
            "항목": "릴리스",
            "링크": "[Releases](https://github.com/IliasHad/orcah-studio/releases)"
          },
          {
            "항목": "변경 내역(Mac 앱)",
            "링크": "[Changelog](https://orcah.app/changelog)"
          },
          {
            "항목": "MCP 서버 페이지",
            "링크": "[MCP server](https://orcah.app/mcp)"
          }
        ],
        note: "Mac 앱은 Docker 에디션과 별개인 비공개 소스 제품입니다. Docker 없이 실행되며, 웹사이트에 따르면 Premiere Pro와 DaVinci Resolve로 클립을 보내고 Final Cut Pro에는 끌어다 놓습니다. 프로젝트는 앱 판매가 무료 Docker 버전 개발을 돕는다고 설명합니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Orcah Studio"
        ],
        rows: [
          {
            "항목": "버전",
            "Orcah Studio": "Mac 앱 0.5.2, Docker 0.40.1"
          },
          {
            "항목": "공개일",
            "Orcah Studio": "2026년 12월 30일(Docker 릴리스 2026년 10월 25일)"
          },
          {
            "항목": "main 마지막 커밋",
            "Orcah Studio": "2026년 12월 30일"
          },
          {
            "항목": "라이선스",
            "Orcah Studio": "AGPL-3.0(Docker 판), Mac 앱은 유료 라이선스"
          },
          {
            "항목": "플랫폼",
            "Orcah Studio": "macOS 14+(Apple Silicon, 16GB 이상), Linux 서버(베타), Mac·Linux·Windows의 Docker"
          },
          {
            "항목": "가격",
            "Orcah Studio": "Docker 무료. Mac 앱은 8시간 무료, 이후 2027년 1월 11일까지 1회 $199(정가 $249)"
          },
          {
            "항목": "개발 기술",
            "Orcah Studio": "TypeScript, Python, ChromaDB, PostgreSQL"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Docker 에디션 설치",
        content: [
          "**Docker Desktop을 설치하고 설치 스크립트를 실행한 뒤 영상 폴더를 추가합니다.**"
        ],
        numberedItems: [
          "Docker Desktop을 설치해 실행합니다.",
          "터미널(Windows는 Git Bash 또는 WSL)에서 `bash <(curl -fsSL https://raw.githubusercontent.com/IliasHad/orcah-studio/main/install.sh)` 명령을 실행합니다.",
          "질문에 답합니다. 영상 폴더, 그다음 로컬 Ollama, Gemini, AI 미사용 중 선택합니다.",
          "`http://localhost:3745`를 열어 계정을 만들고 설정에서 폴더를 추가한 뒤 Rescan을 누릅니다."
        ]
      },
      whatIs: {
        id: "what-is-orcah-studio",
        title: "Orcah Studio가 하는 일",
        content: [
          "**Orcah Studio는 영상 폴더를 검색 가능한 지식 베이스로 바꿉니다.** README에 따르면 음성을 전사하고, 얼굴·사물·화면 속 글자를 인식하고, 장면을 분석하며, 멀티 모델 임베딩을 벡터 DB인 ChromaDB에 저장합니다.",
          "말한 내용, 인물, 사물, 색, 소리로 검색하면 파일이 아니라 해당 장면으로 이동합니다. 웹사이트는 화자별 전사, 얼굴 라벨링, 영상·오디오 매치, AI 영상 에이전트를 소개합니다.",
          "Mac 앱은 Adobe Premiere Pro와 DaVinci Resolve로 클립을 보내고, Final Cut Pro에는 끌어다 놓을 수 있습니다. MCP 서버 페이지에는 49개 도구가 나와 있으며 Claude, Claude Code, Cursor, Codex, OpenCode 같은 클라이언트가 색인된 라이브러리를 조회합니다. 두 기능 모두 유료 라이선스가 필요하며 무료 요금제에는 없습니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        items: [
          "**발언 찾기.** 말한 내용으로 검색해 해당 장면으로 이동합니다.",
          "**인물·사물 찾기.** 얼굴, 사물, 화면 글자로 검색합니다.",
          "**편집.** Mac 앱에서 Premiere Pro나 DaVinci Resolve로 보내거나 Final Cut Pro에 끌어다 놓습니다."
        ]
      },
      details: {
        id: "local-ai-and-limits",
        title: "로컬 AI와 한계",
        content: [
          "**Mac 앱은 모델을 기기에서 실행하고, Docker 판에서는 로컬 Ollama와 클라우드 Gemini API 중에서 고를 수 있습니다.** 웹사이트에 따르면 모델은 한 번 내려받고 약 20 GB의 여유 공간이 필요하며 이후에는 오프라인으로 동작합니다."
        ],
        columns: [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        rows: [
          {
            "항목": "Mac 앱의 AI",
            "프로젝트 설명": "색인, 검색, 에이전트의 언어 모델이 Mac에서 실행되며 모델을 내려받은 뒤에는 오프라인",
            "한계": "메모리 16 GB 이상, 8 GB와 Intel Mac은 미지원"
          },
          {
            "항목": "Docker 판의 AI",
            "프로젝트 설명": "설치 시 로컬 Ollama(README 예: qwen2.5:7b-instruct), Gemini API, AI 없음 중 선택",
            "한계": "Gemini는 클라우드 서비스"
          },
          {
            "항목": "메모리 구간",
            "프로젝트 설명": "16 GB: 짧은 캡션을 갖춘 전체 검색, 32 GB 이상: 장면 전체 설명",
            "한계": "색인 깊이는 RAM에 따라 달라짐"
          },
          {
            "항목": "프로젝트 상태",
            "프로젝트 설명": "README: Mac 앱은 운영용, Docker 에디션은 아직 아님",
            "한계": "Docker 에디션은 미완성 기능이 있을 수 있음"
          }
        ]
      },
      hardware: {
        id: "hardware",
        title: "하드웨어 요구 사항",
        items: [
          "**Mac 앱:** Apple Silicon, 메모리 16GB 이상, macOS 14 이상, 모델용 여유 공간 약 20GB.",
          "**Docker 에디션:** x86-64 또는 ARM64. `docker-compose.cuda.yml`로 NVIDIA GPU를 선택할 수 있으며 최소 사양은 공개되지 않았습니다.",
          "**전체 장면 설명**은 프로젝트에 따르면 Mac 앱에서 메모리 32GB 이상이 필요합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**Ollama에 연결되지 않음.** README는 모델을 먼저 받고 `OLLAMA_HOST=0.0.0.0:11434 ollama serve`로 실행하게 합니다. 이 주소는 Ollama를 네트워크에 노출하므로 신뢰하는 네트워크에서만 쓰세요.",
          "**Docker에 폴더를 공유하지 않음.** Docker Desktop 파일 공유에 영상 폴더를 추가하고 `HOST_MEDIA_PATH`와 맞춥니다.",
          "**Safari:** localhost 대신 `http://127.0.0.1:3745`를 사용합니다.",
          "**GPU 미사용(사용자 보고):** NVIDIA 카드가 있어도 CPU로 처리됐다는 이슈가 있습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**Orcah Studio는 영상을 업로드하지 않는다고 하며, 개인정보처리방침에는 앱이 전송하는 항목도 적혀 있습니다.** 2026년 12월 30일자를 확인했습니다."
        ],
        items: [
          "방침에 따르면 색인, 전사, 얼굴 감지, 임베딩, 검색은 로컬에서 실행되며 모델을 받은 뒤에는 네트워크가 필요 없습니다.",
          "방침은 라이선스 확인, 매일 업데이트 확인, 모델 다운로드, 직접 보낸 피드백을 나열합니다. 오류 보고는 Sentry로 전송되며 기본으로 켜져 있습니다(Settings의 Privacy에서 끌 수 있음). 지명 조회, 음악 식별, 지도, Strava는 켜기 전까지 꺼져 있습니다. 무료 요금제에서는 라이선스 확인 시 가입 이메일이 전송되며, 라이선스를 활성화하면 Mac의 이름, 칩, 메모리, macOS 버전, 일련번호도 전송됩니다.",
          "MCP로 연결한 외부 어시스턴트는 썸네일, 전사, 인물·장소 이름, 파일 위치에 접근할 수 있고, Mac의 파일을 열 수 있으면 영상 파일도 열 수 있습니다.",
          "웹사이트는 Google Analytics 4와 X·Reddit 광고 픽셀을 쓰며 EU, 영국, 스위스에서는 동의를 받고, 그 외 지역에서는 방문을 허락으로 간주합니다.",
          "얼굴 감지와 묶기는 생체 정보를 처리합니다. 영상에 다른 사람이 나오면 개인정보 보호 규정이 적용될 수 있습니다.",
          "약관은 모로코 법을 따르며 분쟁은 라바트 법원이 관할합니다. 강행 소비자법이 거주지 법원을 허용하는 경우는 예외입니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Orcah Studio와 대안 비교",
        content: [
          "디렉터리에는 다음 사진·영상 라이브러리 도구도 있습니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
          {
            "도구": "Orcah Studio",
            "이럴 때 선택": "영상 라이브러리에서 말한 내용, 얼굴, 사물을 검색하고 싶을 때",
            "가격": "Docker 무료. Mac 앱은 2027년 1월 11일까지 $199"
          },
          {
            "도구": "[Excire Foto](/ko/power-local-llm/excire-foto-review)",
            "이럴 때 선택": "Windows나 Mac에서 사진 라이브러리를 AI로 검색하고 싶을 때",
            "가격": "1회 구매"
          },
          {
            "도구": "[PhotoPrism](/ko/power-local-llm/photoprism-review)",
            "이럴 때 선택": "로컬 AI 라벨이 있는 셀프 호스팅 사진·영상 라이브러리를 원할 때",
            "가격": "무료 판, 유료 요금제"
          },
          {
            "도구": "[Home-Gallery](/ko/power-local-llm/home-gallery-review)",
            "이럴 때 선택": "셀프 호스팅 사진·영상 웹 갤러리를 원할 때",
            "가격": "무료"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Orcah Studio는 Edit Mind와 같은 것인가요?",
            a: "네. README에 따르면 Orcah Studio는 예전에 Edit Mind라고 불렸고, edit-mind.com은 orcah.app으로 리디렉션됩니다. 저장소와 일부 패키지 이름에는 아직 예전 이름이 남아 있습니다."
          },
          {
            q: "Orcah Studio는 무료인가요?",
            a: "셀프 호스팅 Docker 에디션은 AGPL-3.0으로 무료입니다. Mac 앱은 처음 8시간을 무료로 색인합니다. 요금 페이지에 따르면 라이선스는 2027년 1월 11일까지 1회 $199(정가 $249)이며 최대 3대, 향후 업데이트를 포함합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. 무료 시간은 Mac 1대에만 적용되고 이메일 주소가 필요하며, 편집 프로그램으로 클립 보내기와 MCP 접근은 포함되지 않습니다."
          },
          {
            q: "로컬 모델만으로 Orcah Studio를 쓸 수 있나요?",
            a: "프로젝트에 따르면 가능합니다. Mac 앱은 모델을 기기에서 실행하고, Docker 설치에는 로컬 Ollama 옵션이 있습니다. Docker 판에서 Gemini를 고르면 클라우드 서비스를 사용합니다."
          },
          {
            q: "Orcah Studio는 어떤 플랫폼에서 실행되나요?",
            a: "Mac 앱은 Apple Silicon Mac, macOS 14 이상, 메모리 16GB 이상이 필요합니다. Linux 서버판은 베타이고 iPhone 앱은 초대제입니다. Docker 에디션은 Docker가 동작하는 x86-64 또는 ARM64에서 쓸 수 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "Orcah Studio는 큰 영상 라이브러리를 내 하드웨어에서 음성, 얼굴, 사물로 검색하려는 사람에게 맞으며, 무료 Docker 에디션과 네이티브 Mac 앱이 있습니다.",
          "유의점: Docker 에디션은 아직 운영용이 아니고, Mac 앱은 16GB 이상이 필요하며, Docker 에디션의 Gemini는 클라우드 서비스이고, 연결한 AI 어시스턴트는 라이브러리를 읽을 수 있습니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/IliasHad/orcah-studio) — README와 라이선스.",
          "[Releases](https://github.com/IliasHad/orcah-studio/releases) — 릴리스 0.40.1.",
          "[Pricing](https://orcah.app/pricing) — Mac 앱 가격. [Orcah Studio Free](https://orcah.app/free) — 무료 요금제의 제한.",
          "[개인정보처리방침](https://orcah.app/privacy) — 2026년 12월 30일자.",
          "[Terms](https://orcah.app/terms-and-conditions) — 준거법과 연락처.",
          "[Changelog](https://orcah.app/changelog) — Mac 앱 릴리스.",
          "[Docker vs Mac](https://orcah.app/vs/docker-version) — 에디션 비교, 프로젝트 확인일 2026년 12월 30일."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[로컬 이미지·영상·비전 도구 비교](/ko/power-local-llm/local-llm-images-video-compared) — 이미지와 영상 도구를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
