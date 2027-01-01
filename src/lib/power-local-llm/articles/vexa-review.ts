// Vexa Review
// Slug: vexa-review
// Companion to: meetily-review, anarlog-review, transcriptionsuite-review
// Sources read 2026-12-25 (no hands-on testing): repository, docs.vexa.ai, vexa.ai. Hosted prices are vendor-billed USD.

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
    theme: "Voice, Speech & Multimodal",
    originalSource: "https://vexa.ai",
    nugget: {
      angle: "live speaker transcripts into your own database",
      fact: "Per the README, transcripts are rows in your own Postgres and recordings plain files in your own object storage, with an API and MCP endpoint.",
      sourceUrl: "https://github.com/Vexa-ai/vexa",
      readDate: "2027-01-01"
    },
    title: "Vexa Review: Meeting Bot With Live Transcripts via API",
    seoTitle: "Vexa Review: Meeting Bot With Live Transcripts via API",
    intro: "[Vexa](https://vexa.ai) is an open-source meeting bot and transcription API from Vexa.ai Inc. for Google Meet, Microsoft Teams, Zoom and Jitsi, with different maturity per platform. This review covers Vexa 1.0 (tag v1.0.2, 27 December 2026), read in December 2026 and January 2027.",
    metaDescription: "Vexa review: self-hostable meeting bot with live speaker transcripts by API and MCP. Setup, local speech-to-text, default audio path and common mistakes.",
    twitterDescription: "Vexa review: self-hostable meeting bot with live speaker transcripts by API and MCP. Setup, local speech-to-text, default audio path and common mistakes.",
    audience: "Developers and IT teams who want to run a meeting bot themselves and need to know where audio goes and which safeguards they must add.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Vexa review",
    targetKeywords: [
      "Vexa review",
      "vexa",
      "vexa self hosted",
      "vexa meeting bot",
      "vexa transcription api",
      "vexa privacy"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**Vexa sends a named bot into Google Meet and Microsoft Teams calls and streams live, speaker-attributed transcripts through an API you can host yourself.** **To keep audio on your own infrastructure, you also have to run your own speech-to-text service.**",
    quickAnswerTop: {
      en: {
        question: "Can Vexa run entirely on your own servers?",
        answer: "What sets it apart is that transcripts land in your own Postgres and object storage when you self-host. The documentation says yes, when you point Vexa at your own transcription unit or endpoint and your own language model. The quickstart instead hands you a hosted transcription token.",
        bullets: [
          "Runs as Docker containers or on Kubernetes.",
          "A hosted service is also sold.",
          "Code is Apache 2.0."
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
        label: "Before You Install Vexa",
        anchor: "before-you-install"
      },
      {
        label: "What Is Vexa?",
        anchor: "what-is-vexa"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "How to Set Up Vexa",
        anchor: "setup"
      },
      {
        label: "Local Models for Vexa",
        anchor: "local-models"
      },
      {
        label: "Features in the Sources",
        anchor: "key-features"
      },
      {
        label: "Vexa Usage Examples",
        anchor: "usage"
      },
      {
        label: "Common Mistakes With Vexa",
        anchor: "common-mistakes"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
      },
      {
        label: "What We Could Not Verify",
        anchor: "who-should-not-use"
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
            text: "Vexa is server software that joins video meetings as a participant and turns what is said into text."
          },
          {
            type: "plain-terms",
            text: "You start it with Docker, give it a meeting link, and a bot joins and writes down who said what."
          }
        ],
        items: [
          "Maintenance: the latest tag, v1.0.2, and the newest commit are dated 27 December 2026.",
          "Scope: meeting bots, transcripts, recordings, an MCP endpoint and, when self-hosted, agents that build Markdown notes.",
          "Licence: Apache 2.0.",
          "Maker: Vexa.ai Inc., a Delaware corporation."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not installed or tested Vexa; this review is based on the repository, documentation and website. Per the README, Zoom bot sound and transcript are not yet shown with the current release."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Vexa",
        content: "**The defaults decide where your meeting goes.**",
        items: [
          "**Speech-to-text.** The [architecture review](https://docs.vexa.ai/architecture/evaluation) says self-hosting alone does not stop audio from leaving: the quickstart uses a hosted token. The maker’s [security page](https://vexa.ai/security) says that default runs on Cloudflare Workers AI.",
          "**Hosted service.** The [privacy notice](https://vexa.ai/legal/privacy) says data is stored in the United States and recording is on unless a request turns it off.",
          "**Consent.** The maker states that Vexa has no consent or notice feature. Telling participants, and getting consent where the law requires it, is up to you.",
          "**Agent network access.** The [security notes](https://docs.vexa.ai/security-compliance) say agent containers can reach the internet unless your firewall or cluster stops them.",
          "**Raw copies.** The [README](https://github.com/Vexa-ai/vexa) says bots also keep a raw copy of sound, captions and speaker events in your object storage, by default in Compose and Lite, even when recording is off. Set `VEXA_CAPTURE_SIGNAL_DEFAULT=false` in `meetings/shared/deploy/compose/.env` and run `make all` again; existing copies stay until you delete the meeting or they reach the size limit (50 GiB).",
          "**Bot browser.** By default the bot’s browser hides that it is automated, per the [README](https://github.com/Vexa-ai/vexa); it still joins under the name you give it. `BOT_HIDE_AUTOMATION=false` launches a plain browser, and Google Meet may then refuse more guest bots.",
          "**Alternatives.** For a desktop tool without a meeting bot, see the table below."
        ],
        note: ""
      },
      overview: {
        id: "what-is-vexa",
        title: "What Is Vexa?",
        content: [
          "**Vexa runs a browser container per meeting that captures audio and streams a transcript.** The README marks Meet and Teams as production, says a Zoom bot joins but its sound and transcript are not yet shown with this release, and has tried Jitsi with synthetic speakers only.",
          "Self-hosted installs also offer agents that file meetings into a git repository of Markdown notes. The [documentation](https://docs.vexa.ai) says the hosted service does not run these agents."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Self-hosting is a command-line setup; the hosted service needs only an account and an API key.**"
        ],
        columns: [
          "Option",
          "Details"
        ],
        rows: [
          {
            Option: "Self-host",
            Details: "Clone the [repository](https://github.com/Vexa-ai/vexa) at tag v1.0.2, then run `make all`"
          },
          {
            Option: "Single container",
            Details: "`make lite`, described in the README"
          },
          {
            Option: "Hosted prices",
            Details: "[Pricing](https://vexa.ai/pricing): $12 per seat a month, or $0.30 per bot hour plus $0.20 for transcription"
          },
          {
            Option: "Website",
            Details: "[vexa.ai](https://vexa.ai)"
          },
          {
            Option: "Documentation",
            Details: "[docs.vexa.ai](https://docs.vexa.ai)"
          },
          {
            Option: "Privacy notice",
            Details: "[vexa.ai/legal/privacy](https://vexa.ai/legal/privacy)"
          }
        ],
        note: "The pricing page lists self-hosting with no licence fee."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**You need Docker 26 or newer, and a transcription service for any text output.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Software",
            "What the sources say": "make, git and Docker engine 26 or newer"
          },
          {
            Item: "Operating system",
            "What the sources say": "Ubuntu 24.04 for production; Mac with Docker Desktop for trials"
          },
          {
            Item: "Apple Silicon",
            "What the sources say": "Experimental: the release check does not join a call on ARM, and the bot image is amd64 only"
          },
          {
            Item: "Transcription",
            "What the sources say": "A separate unit, GPU by default with a CPU compose file"
          },
          {
            Item: "Agent model",
            "What the sources say": "Anthropic, or your own model through a compatible gateway"
          },
          {
            Item: "Speech-to-text model",
            "What the sources say": "large-v3-turbo with int8, about 2.1 GB VRAM ([example settings](https://github.com/Vexa-ai/vexa/blob/v1.0.2/meetings/transcription/deploy/.env.example))"
          },
          {
            Item: "Building from source",
            "What the sources say": "8 vCPUs and 16 GB RAM (not needed for `make all`)"
          }
        ],
        note: "The project publishes no minimum RAM for running the stack in the pages read."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Vexa",
        content: "**One host with Docker runs the stack; speech-to-text is a separate service you choose first.**",
        numberedItems: [
          "Install Docker Engine 26 or newer plus git, make, curl, openssl and python3; production target is Ubuntu 24.04.",
          "Run `git clone --branch v1.0.2 https://github.com/Vexa-ai/vexa.git && cd vexa`.",
          "Run `make all`; it pulls the images and prints an API key and the URLs.",
          "Set `TRANSCRIPTION_SERVICE_URL` and `TRANSCRIPTION_SERVICE_TOKEN` for your own unit or a hosted token.",
          "Open `http://localhost:13000` and request a sign-in link with `make -C meetings/shared/deploy/compose signin-link EMAIL=you@example.com`.",
          "Paste a meeting link and admit the bot if the host is asked."
        ],
        note: "Source: [deployment guide](https://docs.vexa.ai/deployment)."
      },
      localModels: {
        id: "local-models",
        title: "Local Models for Vexa",
        content: "**Speech recognition can run fully on your hardware with the bundled faster-whisper unit.**",
        items: [
          "Start it in `meetings/transcription/deploy` with `docker compose up -d --build` on a GPU, per the [unit guide](https://github.com/Vexa-ai/vexa/tree/v1.0.2/meetings/transcription/deploy).",
          "Without a GPU use `docker-compose.cpu.yml` and set `MODEL_SIZE=small` or smaller first; the project calls large-v3-turbo too slow on a CPU.",
          "Any OpenAI-compatible transcription endpoint works too.",
          "Agents can use Anthropic or your own model through a compatible gateway."
        ]
      },
      features: {
        id: "key-features",
        title: "Features in the Sources",
        content: [
          "**These functions are described by the project.**"
        ],
        items: [
          "**Speaker-attributed live transcripts.** The project says a speaker name can be left empty, about 4 to 7 percent of rows under heavy crosstalk.",
          "**REST API and MCP endpoint** for scripts and AI clients.",
          "**Calendar sync** so bots join planned meetings.",
          "**Recordings** stored in your own S3-compatible storage."
        ]
      },
      usage: {
        id: "usage",
        title: "Vexa Usage Examples",
        content: "**The same actions work in the dashboard, over REST and over MCP.**",
        items: [
          "Send a bot: `POST /bots` with `platform`, `native_meeting_id` and `bot_name`.",
          "Read the live transcript: `GET /transcripts/{platform}/{native_meeting_id}`.",
          "Capture audio without a transcript: add `\"transcribe_enabled\": false`.",
          "Connect an AI client to the MCP endpoint at `/mcp`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes With Vexa",
        content: "**Most of these come from the troubleshooting guide.**",
        items: [
          "Passing the whole join URL: `native_meeting_id` is only the code inside it.",
          "No speech service set: `POST /bots` answers 503.",
          "Using `localhost` as the speech service address: inside a container it means the container itself.",
          "Using brackets or a colon in a Teams bot name, which Teams refuses.",
          "Forgetting to admit the bot from the Meet or Teams lobby."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Developers** who want meeting transcripts inside their own product.",
          "**IT teams** that must keep recordings on company servers.",
          "**Not for** people who want a notetaker without any server work."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Check Before Production Use",
        items: [
          "**Accuracy and latency.** Measure them on your own calls; the project says speaker names can be left empty.",
          "**Offline operation.** The maker says it has not run an install on a disconnected network.",
          "**Security.** The maker lists no external audit or published penetration test, and at-rest encryption of transcripts is planned, not shipped."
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
            App: "[Meetily](/power-local-llm/meetily-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "Desktop app that records locally, no meeting bot"
          },
          {
            App: "[Anarlog](/power-local-llm/anarlog-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "Bot-free meeting notepad"
          },
          {
            App: "[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Local speech-to-text with speaker labels"
          }
        ],
        note: "Compare current terms on each project’s page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does the bot join meetings secretly?",
            a: "According to the maker, no: it joins as a participant under the name you give it, and Teams or Meet hosts may have to admit it."
          },
          {
            q: "Which meeting platforms work?",
            a: "Google Meet and Microsoft Teams are listed as production. A Zoom bot joins, but its sound and transcript are not yet shown with this release. Jitsi transcripts have been seen with synthetic speakers only."
          },
          {
            q: "Do I need a GPU?",
            a: "Not for the main stack. The separate transcription unit is built for a GPU, and the repository also ships a CPU variant."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Vexa suits developers and IT teams that want a meeting bot and transcription API under a permissive licence on their own servers. Point it at your own speech-to-text before real meetings, decide how participants are informed, and restrict agent network access. If you only want personal meeting notes, a desktop tool is simpler."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/Vexa-ai/vexa), [troubleshooting](https://docs.vexa.ai/troubleshooting), [deployment](https://docs.vexa.ai/deployment), read 1 January 2027.",
          "[Vexa repository](https://github.com/Vexa-ai/vexa): README, transcription unit and releases, read 25 December 2026.",
          "[Architecture review](https://docs.vexa.ai/architecture/evaluation), [security notes](https://docs.vexa.ai/security-compliance) and [deployment](https://docs.vexa.ai/deployment), read 25 December 2026.",
          "[Security page](https://vexa.ai/security), [pricing](https://vexa.ai/pricing), [privacy notice](https://vexa.ai/legal/privacy) and [terms](https://vexa.ai/legal/terms), read 25 December 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Meetily Review](/power-local-llm/meetily-review)",
          "[Anarlog Review](/power-local-llm/anarlog-review)",
          "[TranscriptionSuite Review](/power-local-llm/transcriptionsuite-review)",
          "[Local LLM Software Directory](/directory)"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Vexa Review: Meeting Bot With Live Transcripts via API",
      description: "Vexa review: self-hostable meeting bot with live speaker transcripts by API and MCP. Setup, local speech-to-text, default audio path and common mistakes.",
      url: "https://www.promptquorum.com/power-local-llm/vexa-review",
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
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "Developers evaluating a self-hosted meeting transcription API"
      },
      about: [
        {
          "@type": "Thing",
          name: "Vexa"
        },
        {
          "@type": "Thing",
          name: "Meeting transcription"
        },
        {
          "@type": "Thing",
          name: "Self-hosting"
        },
        {
          "@type": "Thing",
          name: "Vexa.ai Inc."
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/vexa-review"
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
          name: "Vexa Review",
          item: "https://www.promptquorum.com/power-local-llm/vexa-review"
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
    theme: "Voice, Speech & Multimodal",
    title: "Vexa Review: Meeting-Bot mit Live-Transkripten per API",
    seoTitle: "Vexa Review: Meeting-Bot mit Live-Transkripten per API",
    intro: "[Vexa](https://vexa.ai) ist ein quelloffener Meeting-Bot mit Transkriptions-API der Vexa.ai Inc. für Google Meet, Microsoft Teams, Zoom und Jitsi, je nach Plattform unterschiedlich ausgereift. Diese Rezension behandelt Vexa 1.0 (Tag v1.0.2, 27. Dezember 2026), gelesen im Dezember 2026 und Januar 2027.",
    metaDescription: "Vexa Review: selbst hostbarer Meeting-Bot mit Live-Transkripten je Sprecher per API und MCP. Einrichtung, lokale Spracherkennung und häufige Fehler.",
    twitterDescription: "Vexa Review: selbst hostbarer Meeting-Bot mit Live-Transkripten je Sprecher per API und MCP. Einrichtung, lokale Spracherkennung und häufige Fehler.",
    audience: "Entwickler und IT-Teams, die einen Meeting-Bot selbst betreiben wollen und wissen müssen, wohin Audio geht und welche Schutzmaßnahmen sie ergänzen müssen.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Vexa Review",
    targetKeywords: [
      "Vexa Review",
      "vexa",
      "vexa selbst hosten",
      "vexa meeting bot",
      "vexa transkription api",
      "vexa datenschutz"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**Vexa schickt einen namentlich erkennbaren Bot in Google-Meet- und Microsoft-Teams-Termine und streamt Live-Transkripte mit Sprecherzuordnung über eine API, die Sie selbst hosten können.** **Damit das Audio auf Ihrer Infrastruktur bleibt, müssen Sie auch die Spracherkennung selbst betreiben.**",
    quickAnswerTop: {
      de: {
        question: "Läuft Vexa vollständig auf eigenen Servern?",
        answer: "Das Besondere: Beim Selbsthosting landen die Transkripte in Ihrer eigenen Postgres-Datenbank und Ihrem Objektspeicher. Laut Dokumentation ja, wenn Sie Vexa auf eine eigene Transkriptionseinheit oder einen eigenen Endpunkt und ein eigenes Sprachmodell richten. Der Schnellstart gibt Ihnen stattdessen ein Token für gehostete Transkription.",
        bullets: [
          "Läuft als Docker-Container oder auf Kubernetes.",
          "Ein gehosteter Dienst wird ebenfalls verkauft.",
          "Der Code steht unter Apache 2.0."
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
        label: "Bevor Sie Vexa installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Vexa?",
        anchor: "what-is-vexa"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Anforderungen",
        anchor: "requirements"
      },
      {
        label: "So richten Sie Vexa ein",
        anchor: "setup"
      },
      {
        label: "Lokale Modelle für Vexa",
        anchor: "local-models"
      },
      {
        label: "Funktionen laut Quellen",
        anchor: "key-features"
      },
      {
        label: "Vexa in der Praxis",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler mit Vexa",
        anchor: "common-mistakes"
      },
      {
        label: "Für wen es passt",
        anchor: "who-should-use"
      },
      {
        label: "Was wir nicht prüfen konnten",
        anchor: "who-should-not-use"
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
            text: "Vexa ist Serversoftware, die als Teilnehmer in Videokonferenzen geht und Gesprochenes in Text wandelt."
          },
          {
            type: "plain-terms",
            text: "Sie starten es mit Docker, geben einen Meeting-Link an, und ein Bot tritt bei und notiert, wer was gesagt hat."
          }
        ],
        items: [
          "Pflege: Der neueste Tag v1.0.2 und der neueste Commit stammen vom 27. Dezember 2026.",
          "Umfang: Meeting-Bots, Transkripte, Aufzeichnungen, ein MCP-Endpunkt und selbst gehostet Agenten, die Markdown-Notizen anlegen.",
          "Lizenz: Apache 2.0.",
          "Hersteller: Vexa.ai Inc., eine Gesellschaft aus Delaware."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Vexa weder installiert noch getestet; diese Rezension beruht auf Repository, Dokumentation und Website. Laut README werden Ton und Transkript des Zoom-Bots in der aktuellen Version noch nicht angezeigt."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Vexa installieren",
        content: "**Die Voreinstellungen entscheiden, wohin Ihr Meeting geht.**",
        items: [
          "**Spracherkennung.** Laut [Architekturprüfung](https://docs.vexa.ai/architecture/evaluation) verhindert Selbsthosting allein nicht, dass Audio nach außen geht: Der Schnellstart nutzt ein gehostetes Token. Laut [Sicherheitsseite](https://vexa.ai/security) des Herstellers läuft diese Vorgabe auf Cloudflare Workers AI.",
          "**Gehosteter Dienst.** Laut [Datenschutzhinweis](https://vexa.ai/legal/privacy) liegen die Daten in den USA, und die Aufzeichnung ist an, sofern eine Anfrage sie nicht abschaltet.",
          "**Einwilligung.** Der Hersteller schreibt, Vexa habe keine Einwilligungs- oder Hinweisfunktion. Die Teilnehmer zu informieren und nötige Einwilligungen einzuholen, liegt bei Ihnen.",
          "**Netzzugriff der Agenten.** Laut [Sicherheitsnotizen](https://docs.vexa.ai/security-compliance) erreichen Agenten-Container das Internet, solange Firewall oder Cluster das nicht verhindern.",
          "**Rohkopien.** Laut [README](https://github.com/Vexa-ai/vexa) speichern die Bots zusätzlich eine Rohkopie von Ton, Untertiteln und Sprecherereignissen in Ihrem Objektspeicher, in Compose und Lite standardmäßig, auch wenn die Aufzeichnung aus ist. Setzen Sie `VEXA_CAPTURE_SIGNAL_DEFAULT=false` in `meetings/shared/deploy/compose/.env` und führen Sie `make all` erneut aus; vorhandene Kopien bleiben, bis Sie das Meeting löschen oder die Größengrenze (50 GiB) erreicht ist.",
          "**Bot-Browser.** Standardmäßig verbirgt der Browser des Bots laut [README](https://github.com/Vexa-ai/vexa), dass er automatisiert ist; er tritt weiterhin unter dem gewählten Namen bei. Mit `BOT_HIDE_AUTOMATION=false` startet ein normaler Browser, Google Meet kann dann mehr Gast-Bots ablehnen.",
          "**Alternativen.** Für ein Desktop-Werkzeug ohne Meeting-Bot siehe die Tabelle unten."
        ],
        note: ""
      },
      overview: {
        id: "what-is-vexa",
        title: "Was ist Vexa?",
        content: [
          "**Vexa startet je Meeting einen Browser-Container, der Audio erfasst und ein Transkript streamt.** Die README führt Meet und Teams als produktiv; ein Zoom-Bot tritt bei, Ton und Transkript werden in dieser Version aber noch nicht angezeigt; Jitsi wurde nur mit synthetischen Sprechern erprobt.",
          "Selbst gehostet gibt es außerdem Agenten, die Meetings in einem Git-Repository aus Markdown-Notizen ablegen. Laut [Dokumentation](https://docs.vexa.ai) führt der gehostete Dienst diese Agenten nicht aus."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Selbsthosting ist eine Einrichtung per Kommandozeile; der gehostete Dienst braucht nur Konto und API-Schlüssel.**"
        ],
        columns: [
          "Option",
          "Details"
        ],
        rows: [
          {
            Option: "Selbst hosten",
            Details: "[Repository](https://github.com/Vexa-ai/vexa) mit Tag v1.0.2 klonen, dann `make all` ausführen"
          },
          {
            Option: "Ein Container",
            Details: "`make lite`, in der README beschrieben"
          },
          {
            Option: "Preise gehostet",
            Details: "[Preisseite](https://vexa.ai/pricing): $12 je Platz und Monat oder $0.30 je Bot-Stunde plus $0.20 für Transkription"
          },
          {
            Option: "Website",
            Details: "[vexa.ai](https://vexa.ai)"
          },
          {
            Option: "Dokumentation",
            Details: "[docs.vexa.ai](https://docs.vexa.ai)"
          },
          {
            Option: "Datenschutz",
            Details: "[vexa.ai/legal/privacy](https://vexa.ai/legal/privacy)"
          }
        ],
        note: "Die Preisseite nennt Selbsthosting ohne Lizenzgebühr. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen",
        content: [
          "**Sie brauchen Docker ab Version 26 und für jede Textausgabe einen Transkriptionsdienst.**"
        ],
        columns: [
          "Punkt",
          "Laut Quellen"
        ],
        rows: [
          {
            Punkt: "Software",
            "Laut Quellen": "make, git und Docker Engine 26 oder neuer"
          },
          {
            Punkt: "Betriebssystem",
            "Laut Quellen": "Ubuntu 24.04 für den Betrieb; Mac mit Docker Desktop zum Ausprobieren"
          },
          {
            Punkt: "Apple Silicon",
            "Laut Quellen": "Experimentell: Die Release-Prüfung tritt auf ARM keinem Anruf bei, das Bot-Image gibt es nur für amd64"
          },
          {
            Punkt: "Transkription",
            "Laut Quellen": "Eigene Einheit, standardmäßig GPU, mit CPU-Compose-Datei"
          },
          {
            Punkt: "Agentenmodell",
            "Laut Quellen": "Anthropic oder eigenes Modell über ein kompatibles Gateway"
          },
          {
            Punkt: "Modell zur Spracherkennung",
            "Laut Quellen": "large-v3-turbo mit int8, rund 2,1 GB VRAM ([Beispieleinstellungen](https://github.com/Vexa-ai/vexa/blob/v1.0.2/meetings/transcription/deploy/.env.example))"
          },
          {
            Punkt: "Bauen aus dem Quellcode",
            "Laut Quellen": "8 vCPUs und 16 GB RAM (für `make all` nicht nötig)"
          }
        ],
        note: "Auf den gelesenen Seiten nennt das Projekt keinen Mindest-RAM für den Betrieb."
      },
      setup: {
        id: "setup",
        title: "So richten Sie Vexa ein",
        content: "**Ein Rechner mit Docker betreibt den Stack; die Spracherkennung ist ein eigener Dienst, den Sie zuerst wählen.**",
        numberedItems: [
          "Installieren Sie Docker Engine 26 oder neuer sowie git, make, curl, openssl und python3; Ziel für den Betrieb ist Ubuntu 24.04.",
          "Führen Sie `git clone --branch v1.0.2 https://github.com/Vexa-ai/vexa.git && cd vexa` aus.",
          "Führen Sie `make all` aus; es lädt die Images und zeigt API-Schlüssel und Adressen.",
          "Setzen Sie `TRANSCRIPTION_SERVICE_URL` und `TRANSCRIPTION_SERVICE_TOKEN` für die eigene Einheit oder ein gehostetes Token.",
          "Öffnen Sie `http://localhost:13000` und erzeugen Sie einen Anmeldelink mit `make -C meetings/shared/deploy/compose signin-link EMAIL=you@example.com`.",
          "Fügen Sie einen Meeting-Link ein und lassen Sie den Bot zu, falls der Gastgeber gefragt wird."
        ],
        note: "Quelle: [Installationsanleitung](https://docs.vexa.ai/deployment)."
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle für Vexa",
        content: "**Die Spracherkennung kann mit der mitgelieferten faster-whisper-Einheit vollständig auf eigener Hardware laufen.**",
        items: [
          "Starten Sie sie in `meetings/transcription/deploy` mit `docker compose up -d --build` auf einer GPU, siehe [Anleitung der Einheit](https://github.com/Vexa-ai/vexa/tree/v1.0.2/meetings/transcription/deploy).",
          "Ohne GPU nutzen Sie `docker-compose.cpu.yml` und setzen vorher `MODEL_SIZE=small` oder kleiner; large-v3-turbo ist laut Projekt auf der CPU zu langsam.",
          "Auch jeder OpenAI-kompatible Transkriptions-Endpunkt funktioniert.",
          "Agenten nutzen Anthropic oder ein eigenes Modell über ein kompatibles Gateway."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen laut Quellen",
        content: [
          "**Diese Funktionen beschreibt das Projekt.**"
        ],
        items: [
          "**Live-Transkripte mit Sprecherzuordnung.** Laut Projekt kann der Name leer bleiben, bei starkem Durcheinanderreden in etwa 4 bis 7 Prozent der Zeilen.",
          "**REST-API und MCP-Endpunkt** für Skripte und KI-Clients.",
          "**Kalenderabgleich**, damit Bots geplanten Terminen beitreten.",
          "**Aufzeichnungen** in eigenem S3-kompatiblem Speicher."
        ]
      },
      usage: {
        id: "usage",
        title: "Vexa in der Praxis",
        content: "**Dieselben Aktionen gibt es im Dashboard, per REST und per MCP.**",
        items: [
          "Bot schicken: `POST /bots` mit `platform`, `native_meeting_id` und `bot_name`.",
          "Live-Transkript lesen: `GET /transcripts/{platform}/{native_meeting_id}`.",
          "Nur Audio ohne Transkript: `\"transcribe_enabled\": false` mitgeben.",
          "Einen KI-Client mit dem MCP-Endpunkt unter `/mcp` verbinden."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler mit Vexa",
        content: "**Die meisten stammen aus der Fehlerbehebung.**",
        items: [
          "Die ganze Beitritts-URL übergeben: `native_meeting_id` ist nur der Code darin.",
          "Kein Sprachdienst gesetzt: `POST /bots` antwortet mit 503.",
          "`localhost` als Adresse des Sprachdiensts: Im Container meint das den Container selbst.",
          "Klammern oder Doppelpunkt im Teams-Botnamen, den Teams dann ablehnt.",
          "Vergessen, den Bot aus der Meet- oder Teams-Lobby zuzulassen."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es passt",
        items: [
          "**Entwickler**, die Meeting-Transkripte in ein eigenes Produkt einbauen.",
          "**IT-Teams**, die Aufzeichnungen auf Firmenservern halten müssen.",
          "**Nicht geeignet** für alle, die Notizen ohne Serverarbeit wollen."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Vor dem Produktivbetrieb prüfen",
        items: [
          "**Genauigkeit und Verzögerung.** Messen Sie beides in eigenen Terminen; laut Projekt kann ein Sprechername leer bleiben.",
          "**Betrieb ohne Netz.** Der Hersteller schreibt, er habe noch keine Installation in einem getrennten Netz betrieben.",
          "**Sicherheit.** Der Hersteller nennt kein externes Audit und keinen veröffentlichten Penetrationstest; die Verschlüsselung ruhender Transkripte ist geplant, nicht ausgeliefert."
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
          "Hauptunterschied"
        ],
        rows: [
          {
            App: "[Meetily](/power-local-llm/meetily-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            Hauptunterschied: "Desktop-App mit lokaler Aufnahme, ohne Meeting-Bot"
          },
          {
            App: "[Anarlog](/power-local-llm/anarlog-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            Hauptunterschied: "Meeting-Notizbuch ohne Bot"
          },
          {
            App: "[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            Hauptunterschied: "Lokale Spracherkennung mit Sprecherlabels"
          }
        ],
        note: "Vergleichen Sie die Bedingungen auf den Projektseiten."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Tritt der Bot Meetings heimlich bei?",
            a: "Laut Hersteller nein: Er tritt als Teilnehmer unter dem von Ihnen gewählten Namen bei; Gastgeber in Teams oder Meet müssen ihn eventuell zulassen."
          },
          {
            q: "Welche Plattformen funktionieren?",
            a: "Google Meet und Microsoft Teams gelten als produktiv. Ein Zoom-Bot tritt bei, Ton und Transkript werden in dieser Version aber noch nicht angezeigt. Jitsi-Transkripte wurden nur mit synthetischen Sprechern gesehen."
          },
          {
            q: "Brauche ich eine GPU?",
            a: "Für den Hauptstack nicht. Die getrennte Transkriptionseinheit ist auf eine GPU ausgelegt; das Repository liefert auch eine CPU-Variante."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Vexa passt zu Entwicklern und IT-Teams, die Meeting-Bot und Transkriptions-API unter freizügiger Lizenz auf eigenen Servern wollen. Richten Sie vor echten Terminen eine eigene Spracherkennung ein, regeln Sie die Information der Teilnehmer und begrenzen Sie den Netzzugriff der Agenten. Für reine persönliche Notizen ist ein Desktop-Werkzeug einfacher."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[README](https://github.com/Vexa-ai/vexa), [troubleshooting](https://docs.vexa.ai/troubleshooting), [deployment](https://docs.vexa.ai/deployment), gelesen am 1. Januar 2027.",
          "[Vexa-Repository](https://github.com/Vexa-ai/vexa): README, Transkriptionseinheit und Releases, gelesen am 25. Dezember 2026.",
          "[Architekturprüfung](https://docs.vexa.ai/architecture/evaluation), [Sicherheitsnotizen](https://docs.vexa.ai/security-compliance) und [Deployment](https://docs.vexa.ai/deployment), gelesen am 25. Dezember 2026.",
          "[Sicherheitsseite](https://vexa.ai/security), [Preise](https://vexa.ai/pricing), [Datenschutz](https://vexa.ai/legal/privacy) und [Bedingungen](https://vexa.ai/legal/terms), gelesen am 25. Dezember 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Meetily Review](/de/power-local-llm/meetily-review)",
          "[Anarlog Review](/de/power-local-llm/anarlog-review)",
          "[TranscriptionSuite Review](/de/power-local-llm/transcriptionsuite-review)",
          "[Verzeichnis lokaler LLM-Software](/de/directory)"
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
    theme: "Voice, Speech & Multimodal",
    title: "Vexa Review : bot de réunion et transcription en direct",
    seoTitle: "Vexa Review : bot de réunion et transcription en direct",
    intro: "[Vexa](https://vexa.ai) est un bot de réunion open source avec API de transcription, édité par Vexa.ai Inc. pour Google Meet, Microsoft Teams, Zoom et Jitsi, avec une maturité différente selon la plateforme. Cet article porte sur Vexa 1.0 (tag v1.0.2, 27 décembre 2026), d’après des pages consultées en décembre 2026 et janvier 2027.",
    metaDescription: "Vexa Review : bot de réunion auto-hébergeable, transcription en direct par intervenant via API et MCP. Installation, voix locale et erreurs fréquentes.",
    twitterDescription: "Vexa Review : bot de réunion auto-hébergeable, transcription en direct par intervenant via API et MCP. Installation, voix locale et erreurs fréquentes.",
    audience: "Développeurs et équipes informatiques qui veulent exploiter eux-mêmes un bot de réunion et doivent savoir où part l’audio et quelles protections ajouter.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis Vexa",
    targetKeywords: [
      "avis Vexa",
      "vexa",
      "vexa auto-hébergé",
      "vexa bot de réunion",
      "vexa api transcription",
      "vexa confidentialité"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**Vexa envoie un bot nommé dans les réunions Google Meet et Microsoft Teams et diffuse en direct des transcriptions par intervenant via une API que vous pouvez héberger.** **Pour que l’audio reste chez vous, vous devez aussi exploiter vous-même la reconnaissance vocale.**",
    quickAnswerTop: {
      fr: {
        question: "Vexa peut-il tourner entièrement sur vos serveurs ?",
        answer: "Son atout : en auto-hébergement, les transcriptions arrivent dans votre propre base Postgres et votre stockage objet. La documentation répond oui, si vous dirigez Vexa vers votre propre unité ou point d’accès de transcription et votre propre modèle. Le démarrage rapide fournit plutôt un jeton de transcription hébergée.",
        bullets: [
          "S’exécute en conteneurs Docker ou sur Kubernetes.",
          "Un service hébergé est aussi vendu.",
          "Le code est sous Apache 2.0."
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
        label: "Avant d’installer Vexa",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Vexa ?",
        anchor: "what-is-vexa"
      },
      {
        label: "Téléchargement",
        anchor: "get-it"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Installer Vexa",
        anchor: "setup"
      },
      {
        label: "Modèles locaux pour Vexa",
        anchor: "local-models"
      },
      {
        label: "Fonctions selon les sources",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation de Vexa",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes avec Vexa",
        anchor: "common-mistakes"
      },
      {
        label: "À qui il convient",
        anchor: "who-should-use"
      },
      {
        label: "Ce que nous n’avons pas pu vérifier",
        anchor: "who-should-not-use"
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
            text: "Vexa est un logiciel serveur qui rejoint des visioconférences comme participant et transforme la parole en texte."
          },
          {
            type: "plain-terms",
            text: "Vous le lancez avec Docker, donnez un lien de réunion, et un bot rejoint et note qui a dit quoi."
          }
        ],
        items: [
          "Maintenance : le dernier tag, v1.0.2, et le commit le plus récent datent du 27 décembre 2026.",
          "Périmètre : bots, transcriptions, enregistrements, point d’accès MCP et, en auto-hébergement, des agents qui rédigent des notes Markdown.",
          "Licence : Apache 2.0.",
          "Éditeur : Vexa.ai Inc., société du Delaware."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a ni installé ni testé Vexa ; cet article s’appuie sur le dépôt, la documentation et le site. Selon le README, le son et la transcription du bot Zoom ne s’affichent pas encore dans la version actuelle."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Vexa",
        content: "**Les réglages par défaut décident où part votre réunion.**",
        items: [
          "**Reconnaissance vocale.** Selon la [revue d’architecture](https://docs.vexa.ai/architecture/evaluation), l’auto-hébergement seul n’empêche pas l’audio de sortir : le démarrage rapide utilise un jeton hébergé. D’après la [page sécurité](https://vexa.ai/security) de l’éditeur, ce réglage passe par Cloudflare Workers AI.",
          "**Service hébergé.** La [notice de confidentialité](https://vexa.ai/legal/privacy) indique que les données sont stockées aux États-Unis et que l’enregistrement est actif sauf demande contraire.",
          "**Consentement.** L’éditeur précise que Vexa n’a aucune fonction de consentement ou d’information. Prévenir les participants et recueillir l’accord exigé par la loi vous revient.",
          "**Accès réseau des agents.** Les [notes de sécurité](https://docs.vexa.ai/security-compliance) signalent que les conteneurs d’agents accèdent à internet sauf blocage par votre pare-feu ou cluster.",
          "**Copies brutes.** Selon le [README](https://github.com/Vexa-ai/vexa), les bots conservent aussi une copie brute du son, des sous-titres et des événements d’intervenants dans votre stockage objet, par défaut avec Compose et Lite, même quand l’enregistrement est désactivé. Mettez `VEXA_CAPTURE_SIGNAL_DEFAULT=false` dans `meetings/shared/deploy/compose/.env` puis relancez `make all` ; les copies existantes restent jusqu’à la suppression de la réunion ou la limite de taille (50 Gio).",
          "**Navigateur du bot.** Par défaut, selon le [README](https://github.com/Vexa-ai/vexa), le navigateur du bot masque son automatisation ; il rejoint toujours sous le nom choisi. `BOT_HIDE_AUTOMATION=false` lance un navigateur ordinaire, et Google Meet peut alors refuser davantage de bots invités.",
          "**Alternatives.** Pour un outil de bureau sans bot, voir le tableau plus bas."
        ],
        note: ""
      },
      overview: {
        id: "what-is-vexa",
        title: "Qu’est-ce que Vexa ?",
        content: [
          "**Vexa lance un conteneur navigateur par réunion, qui capte l’audio et diffuse une transcription.** Le README classe Meet et Teams en production ; un bot Zoom rejoint l’appel, mais son audio et sa transcription ne s’affichent pas encore ; Jitsi n’a été essayé qu’avec des voix de synthèse.",
          "En auto-hébergement, des agents classent aussi les réunions dans un dépôt git de notes Markdown. La [documentation](https://docs.vexa.ai) précise que le service hébergé ne les exécute pas."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Téléchargement",
        content: [
          "**L’auto-hébergement se fait en ligne de commande ; le service hébergé ne demande qu’un compte et une clé API.**"
        ],
        columns: [
          "Option",
          "Détails"
        ],
        rows: [
          {
            Option: "Auto-hébergement",
            "Détails": "Cloner le [dépôt](https://github.com/Vexa-ai/vexa) au tag v1.0.2, puis lancer `make all`"
          },
          {
            Option: "Conteneur unique",
            "Détails": "`make lite`, décrit dans le README"
          },
          {
            Option: "Prix hébergé",
            "Détails": "[Tarifs](https://vexa.ai/pricing) : $12 par siège et par mois, ou $0.30 par heure de bot plus $0.20 de transcription"
          },
          {
            Option: "Site",
            "Détails": "[vexa.ai](https://vexa.ai)"
          },
          {
            Option: "Documentation",
            "Détails": "[docs.vexa.ai](https://docs.vexa.ai)"
          },
          {
            Option: "Confidentialité",
            "Détails": "[vexa.ai/legal/privacy](https://vexa.ai/legal/privacy)"
          }
        ],
        note: "La page tarifs indique un auto-hébergement sans frais de licence. Prix en dollars US ; les prix en France peuvent varier."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Configuration requise",
        content: [
          "**Il faut Docker 26 ou plus récent et, pour obtenir du texte, un service de transcription.**"
        ],
        columns: [
          "Élément",
          "Selon les sources"
        ],
        rows: [
          {
            "Élément": "Logiciels",
            "Selon les sources": "make, git et Docker Engine 26 ou plus"
          },
          {
            "Élément": "Système",
            "Selon les sources": "Ubuntu 24.04 en production ; Mac avec Docker Desktop pour essayer"
          },
          {
            "Élément": "Apple Silicon",
            "Selon les sources": "Expérimental : le contrôle de version ne rejoint aucun appel sur ARM et l’image du bot est en amd64 seulement"
          },
          {
            "Élément": "Transcription",
            "Selon les sources": "Unité séparée, GPU par défaut, avec fichier compose CPU"
          },
          {
            "Élément": "Modèle des agents",
            "Selon les sources": "Anthropic ou votre modèle via une passerelle compatible"
          },
          {
            "Élément": "Modèle de reconnaissance",
            "Selon les sources": "large-v3-turbo en int8, environ 2,1 Go de VRAM ([réglages d’exemple](https://github.com/Vexa-ai/vexa/blob/v1.0.2/meetings/transcription/deploy/.env.example))"
          },
          {
            "Élément": "Compilation depuis les sources",
            "Selon les sources": "8 vCPU et 16 Go de RAM (inutile pour `make all`)"
          }
        ],
        note: "Les pages consultées n’indiquent aucune RAM minimale pour faire tourner la pile."
      },
      setup: {
        id: "setup",
        title: "Installer Vexa",
        content: "**Une machine avec Docker exécute la pile ; la reconnaissance vocale est un service distinct à choisir d’abord.**",
        numberedItems: [
          "Installez Docker Engine 26 ou plus ainsi que git, make, curl, openssl et python3 ; la cible de production est Ubuntu 24.04.",
          "Lancez `git clone --branch v1.0.2 https://github.com/Vexa-ai/vexa.git && cd vexa`.",
          "Lancez `make all` ; les images sont téléchargées et la clé API et les URL s’affichent.",
          "Définissez `TRANSCRIPTION_SERVICE_URL` et `TRANSCRIPTION_SERVICE_TOKEN` pour votre unité ou un jeton hébergé.",
          "Ouvrez `http://localhost:13000` et obtenez un lien de connexion avec `make -C meetings/shared/deploy/compose signin-link EMAIL=you@example.com`.",
          "Collez un lien de réunion et admettez le bot si l’hôte est sollicité."
        ],
        note: "Source : [guide de déploiement](https://docs.vexa.ai/deployment)."
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux pour Vexa",
        content: "**La reconnaissance vocale peut tourner entièrement sur votre matériel avec l’unité faster-whisper fournie.**",
        items: [
          "Démarrez-la dans `meetings/transcription/deploy` avec `docker compose up -d --build` sur GPU, voir le [guide de l’unité](https://github.com/Vexa-ai/vexa/tree/v1.0.2/meetings/transcription/deploy).",
          "Sans GPU, utilisez `docker-compose.cpu.yml` après avoir mis `MODEL_SIZE=small` ou moins ; le projet juge large-v3-turbo trop lent sur CPU.",
          "Tout point d’accès de transcription compatible OpenAI convient aussi.",
          "Les agents utilisent Anthropic ou votre modèle via une passerelle compatible."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions selon les sources",
        content: [
          "**Ces fonctions sont décrites par le projet.**"
        ],
        items: [
          "**Transcriptions en direct avec intervenants.** Le projet indique qu’un nom peut rester vide, environ 4 à 7 % des lignes en cas de fort chevauchement.",
          "**API REST et point d’accès MCP** pour scripts et clients d’IA.",
          "**Synchronisation d’agenda** pour rejoindre les réunions prévues.",
          "**Enregistrements** dans votre stockage compatible S3."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation de Vexa",
        content: "**Les mêmes actions existent dans le tableau de bord, en REST et via MCP.**",
        items: [
          "Envoyer un bot : `POST /bots` avec `platform`, `native_meeting_id` et `bot_name`.",
          "Lire la transcription en direct : `GET /transcripts/{platform}/{native_meeting_id}`.",
          "Capter l’audio sans transcription : ajouter `\"transcribe_enabled\": false`.",
          "Brancher un client IA sur le point d’accès MCP `/mcp`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes avec Vexa",
        content: "**La plupart viennent du guide de dépannage.**",
        items: [
          "Passer l’URL complète : `native_meeting_id` n’est que le code qu’elle contient.",
          "Aucun service vocal défini : `POST /bots` répond 503.",
          "Indiquer `localhost` pour le service vocal : dans un conteneur, cela désigne le conteneur lui-même.",
          "Mettre des parenthèses ou deux-points dans le nom du bot Teams, que Teams refuse.",
          "Oublier d’admettre le bot depuis la salle d’attente Meet ou Teams."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il convient",
        items: [
          "**Développeurs** qui veulent des transcriptions dans leur propre produit.",
          "**Équipes informatiques** devant garder les enregistrements en interne.",
          "**Pas adapté** à qui veut des notes sans gérer de serveur."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "À vérifier avant la production",
        items: [
          "**Précision et latence.** Mesurez-les sur vos propres appels ; le projet indique qu’un nom d’intervenant peut rester vide.",
          "**Fonctionnement hors réseau.** L’éditeur dit n’avoir exécuté aucune installation sur un réseau déconnecté.",
          "**Sécurité.** L’éditeur ne cite ni audit externe ni test d’intrusion publié ; le chiffrement au repos des transcriptions est prévu, pas livré."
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
          "Différence clé"
        ],
        rows: [
          {
            Application: "[Meetily](/power-local-llm/meetily-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence clé": "Application de bureau, enregistrement local sans bot"
          },
          {
            Application: "[Anarlog](/power-local-llm/anarlog-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence clé": "Bloc-notes de réunion sans bot"
          },
          {
            Application: "[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence clé": "Reconnaissance vocale locale avec intervenants"
          }
        ],
        note: "Comparez les conditions sur la page de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Le bot rejoint-il les réunions en secret ?",
            a: "Non, selon l’éditeur : il entre comme participant sous le nom choisi, et que les hôtes Teams ou Meet peuvent devoir l’admettre."
          },
          {
            q: "Quelles plateformes fonctionnent ?",
            a: "Google Meet et Microsoft Teams sont annoncés en production. Un bot Zoom rejoint l’appel, mais son audio et sa transcription ne s’affichent pas encore. Les transcriptions Jitsi n’ont été observées qu’avec des voix de synthèse."
          },
          {
            q: "Faut-il un GPU ?",
            a: "Pas pour la pile principale. L’unité de transcription séparée vise un GPU, et le dépôt fournit aussi une variante CPU."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Vexa convient aux développeurs et équipes informatiques qui veulent un bot de réunion et une API de transcription sous licence permissive sur leurs serveurs. Avant de vraies réunions, branchez votre propre reconnaissance vocale, décidez comment informer les participants et limitez le réseau des agents. Pour de simples notes personnelles, un outil de bureau est plus simple."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/Vexa-ai/vexa), [troubleshooting](https://docs.vexa.ai/troubleshooting), [deployment](https://docs.vexa.ai/deployment), consultés le 1er janvier 2027.",
          "[Dépôt Vexa](https://github.com/Vexa-ai/vexa) : README, unité de transcription et versions, consultés le 25 décembre 2026.",
          "[Revue d’architecture](https://docs.vexa.ai/architecture/evaluation), [notes de sécurité](https://docs.vexa.ai/security-compliance) et [déploiement](https://docs.vexa.ai/deployment), consultés le 25 décembre 2026.",
          "[Page sécurité](https://vexa.ai/security), [tarifs](https://vexa.ai/pricing), [confidentialité](https://vexa.ai/legal/privacy) et [conditions](https://vexa.ai/legal/terms), consultés le 25 décembre 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Meetily Review](/fr/power-local-llm/meetily-review)",
          "[Anarlog Review](/fr/power-local-llm/anarlog-review)",
          "[TranscriptionSuite Review](/fr/power-local-llm/transcriptionsuite-review)",
          "[Répertoire des logiciels LLM locaux](/fr/directory)"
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
    theme: "Voice, Speech & Multimodal",
    title: "Vexa Review: bot de reuniones con transcripción en vivo",
    seoTitle: "Vexa Review: bot de reuniones con transcripción en vivo",
    intro: "[Vexa](https://vexa.ai) es un bot de reuniones de código abierto con API de transcripción, de Vexa.ai Inc., para Google Meet, Microsoft Teams, Zoom y Jitsi, con distinta madurez según la plataforma. Esta reseña cubre Vexa 1.0 (etiqueta v1.0.2, 27 de diciembre de 2026), con páginas leídas en diciembre de 2026 y enero de 2027.",
    metaDescription: "Vexa Review: bot de reuniones autoalojable con transcripción en vivo por hablante vía API y MCP. Instalación, voz local y errores habituales.",
    twitterDescription: "Vexa Review: bot de reuniones autoalojable con transcripción en vivo por hablante vía API y MCP. Instalación, voz local y errores habituales.",
    audience: "Desarrolladores y equipos de TI que quieren operar un bot de reuniones y necesitan saber a dónde va el audio y qué protecciones añadir.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análisis Vexa",
    targetKeywords: [
      "análisis Vexa",
      "vexa",
      "vexa autoalojado",
      "vexa bot de reuniones",
      "vexa api transcripción",
      "vexa privacidad"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**Vexa envía un bot con nombre a reuniones de Google Meet y Microsoft Teams y emite en vivo transcripciones por hablante mediante una API que puedes alojar tú.** **Para que el audio se quede en tu infraestructura, también debes ejecutar tu propio reconocimiento de voz.**",
    quickAnswerTop: {
      es: {
        question: "¿Puede Vexa funcionar por completo en tus servidores?",
        answer: "Su rasgo distintivo: al autoalojarlo, las transcripciones quedan en tu propia base Postgres y tu almacenamiento de objetos. La documentación dice que sí, si apuntas Vexa a tu propia unidad o endpoint de transcripción y a tu propio modelo. El inicio rápido te da en cambio un token de transcripción alojada.",
        bullets: [
          "Se ejecuta en contenedores Docker o en Kubernetes.",
          "También se vende un servicio alojado.",
          "El código es Apache 2.0."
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
        label: "Antes de instalar Vexa",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Vexa?",
        anchor: "what-is-vexa"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Cómo instalar Vexa",
        anchor: "setup"
      },
      {
        label: "Modelos locales para Vexa",
        anchor: "local-models"
      },
      {
        label: "Funciones según las fuentes",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso de Vexa",
        anchor: "usage"
      },
      {
        label: "Errores habituales con Vexa",
        anchor: "common-mistakes"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
      },
      {
        label: "Lo que no pudimos verificar",
        anchor: "who-should-not-use"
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
            text: "Vexa es un software de servidor que entra en videollamadas como participante y convierte lo dicho en texto."
          },
          {
            type: "plain-terms",
            text: "Lo arrancas con Docker, le das el enlace de la reunión y un bot entra y anota quién dijo qué."
          }
        ],
        items: [
          "Mantenimiento: la última etiqueta, v1.0.2, y el commit más reciente son del 27 de diciembre de 2026.",
          "Alcance: bots, transcripciones, grabaciones, un endpoint MCP y, autoalojado, agentes que crean notas en Markdown.",
          "Licencia: Apache 2.0.",
          "Fabricante: Vexa.ai Inc., sociedad de Delaware."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha instalado ni probado Vexa; esta reseña se basa en el repositorio, la documentación y la web. Según el README, el sonido y la transcripción del bot de Zoom aún no se muestran en la versión actual."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Vexa",
        content: "**Los valores por defecto deciden a dónde va tu reunión.**",
        items: [
          "**Reconocimiento de voz.** La [revisión de arquitectura](https://docs.vexa.ai/architecture/evaluation) dice que autoalojar no basta para que el audio no salga: el inicio rápido usa un token alojado. Según la [página de seguridad](https://vexa.ai/security) del fabricante, ese valor por defecto usa Cloudflare Workers AI.",
          "**Servicio alojado.** El [aviso de privacidad](https://vexa.ai/legal/privacy) indica que los datos se guardan en Estados Unidos y que la grabación está activada salvo que la petición la desactive.",
          "**Consentimiento.** El fabricante afirma que Vexa no tiene función de consentimiento ni de aviso. Informar a los participantes y obtener el consentimiento que exija la ley es cosa tuya.",
          "**Red de los agentes.** Las [notas de seguridad](https://docs.vexa.ai/security-compliance) advierten que los contenedores de agentes acceden a internet salvo que tu cortafuegos o clúster lo impida.",
          "**Copias en bruto.** Según el [README](https://github.com/Vexa-ai/vexa), los bots guardan además una copia en bruto del sonido, los subtítulos y los eventos de hablante en tu almacenamiento de objetos, por defecto en Compose y Lite, incluso con la grabación desactivada. Pon `VEXA_CAPTURE_SIGNAL_DEFAULT=false` en `meetings/shared/deploy/compose/.env` y vuelve a ejecutar `make all`; las copias existentes permanecen hasta borrar la reunión o alcanzar el límite de tamaño (50 GiB).",
          "**Navegador del bot.** Por defecto, según el [README](https://github.com/Vexa-ai/vexa), el navegador del bot oculta que está automatizado; sigue entrando con el nombre que le pongas. `BOT_HIDE_AUTOMATION=false` abre un navegador normal y Google Meet puede entonces rechazar más bots invitados.",
          "**Alternativas.** Para una herramienta de escritorio sin bot, mira la tabla."
        ],
        note: ""
      },
      overview: {
        id: "what-is-vexa",
        title: "¿Qué es Vexa?",
        content: [
          "**Vexa lanza un contenedor de navegador por reunión que capta el audio y emite la transcripción.** El README marca Meet y Teams como producción; un bot de Zoom entra, pero su sonido y transcripción aún no se muestran; Jitsi solo se ha probado con voces sintéticas.",
          "Autoalojado incluye además agentes que archivan las reuniones en un repositorio git de notas Markdown. La [documentación](https://docs.vexa.ai) indica que el servicio alojado no los ejecuta."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Autoalojar es una instalación por línea de comandos; el servicio alojado solo pide cuenta y clave de API.**"
        ],
        columns: [
          "Opción",
          "Detalles"
        ],
        rows: [
          {
            "Opción": "Autoalojar",
            Detalles: "Clona el [repositorio](https://github.com/Vexa-ai/vexa) en la etiqueta v1.0.2 y ejecuta `make all`"
          },
          {
            "Opción": "Contenedor único",
            Detalles: "`make lite`, descrito en el README"
          },
          {
            "Opción": "Precios alojados",
            Detalles: "[Precios](https://vexa.ai/pricing): $12 por puesto al mes, o $0.30 por hora de bot más $0.20 de transcripción"
          },
          {
            "Opción": "Web",
            Detalles: "[vexa.ai](https://vexa.ai)"
          },
          {
            "Opción": "Documentación",
            Detalles: "[docs.vexa.ai](https://docs.vexa.ai)"
          },
          {
            "Opción": "Privacidad",
            Detalles: "[vexa.ai/legal/privacy](https://vexa.ai/legal/privacy)"
          }
        ],
        note: "La página de precios ofrece el autoalojamiento sin cuota de licencia. Los precios en tu país pueden variar según impuestos locales."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Necesitas Docker 26 o posterior y un servicio de transcripción para obtener texto.**"
        ],
        columns: [
          "Elemento",
          "Según las fuentes"
        ],
        rows: [
          {
            Elemento: "Software",
            "Según las fuentes": "make, git y Docker Engine 26 o posterior"
          },
          {
            Elemento: "Sistema",
            "Según las fuentes": "Ubuntu 24.04 en producción; Mac con Docker Desktop para probar"
          },
          {
            Elemento: "Apple Silicon",
            "Según las fuentes": "Experimental: la comprobación de versión no entra en ninguna llamada en ARM y la imagen del bot es solo amd64"
          },
          {
            Elemento: "Transcripción",
            "Según las fuentes": "Unidad aparte, GPU por defecto, con archivo compose para CPU"
          },
          {
            Elemento: "Modelo de agentes",
            "Según las fuentes": "Anthropic o tu modelo mediante una pasarela compatible"
          },
          {
            Elemento: "Modelo de voz a texto",
            "Según las fuentes": "large-v3-turbo con int8, unos 2,1 GB de VRAM ([ajustes de ejemplo](https://github.com/Vexa-ai/vexa/blob/v1.0.2/meetings/transcription/deploy/.env.example))"
          },
          {
            Elemento: "Compilar desde el código",
            "Según las fuentes": "8 vCPU y 16 GB de RAM (no hace falta para `make all`)"
          }
        ],
        note: "Las páginas leídas no indican una RAM mínima para ejecutar la pila."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Vexa",
        content: "**Un equipo con Docker ejecuta la pila; la voz a texto es un servicio aparte que debes elegir primero.**",
        numberedItems: [
          "Instala Docker Engine 26 o posterior y git, make, curl, openssl y python3; el destino de producción es Ubuntu 24.04.",
          "Ejecuta `git clone --branch v1.0.2 https://github.com/Vexa-ai/vexa.git && cd vexa`.",
          "Ejecuta `make all`; descarga las imágenes y muestra la clave API y las URL.",
          "Define `TRANSCRIPTION_SERVICE_URL` y `TRANSCRIPTION_SERVICE_TOKEN` para tu unidad o un token alojado.",
          "Abre `http://localhost:13000` y pide un enlace de acceso con `make -C meetings/shared/deploy/compose signin-link EMAIL=you@example.com`.",
          "Pega un enlace de reunión y admite el bot si se pide al anfitrión."
        ],
        note: "Fuente: [guía de despliegue](https://docs.vexa.ai/deployment)."
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales para Vexa",
        content: "**La voz a texto puede ejecutarse por completo en tu hardware con la unidad faster-whisper incluida.**",
        items: [
          "Arráncala en `meetings/transcription/deploy` con `docker compose up -d --build` en GPU, según la [guía de la unidad](https://github.com/Vexa-ai/vexa/tree/v1.0.2/meetings/transcription/deploy).",
          "Sin GPU, usa `docker-compose.cpu.yml` tras poner `MODEL_SIZE=small` o menor; el proyecto considera large-v3-turbo demasiado lento en CPU.",
          "También sirve cualquier endpoint de transcripción compatible con OpenAI.",
          "Los agentes usan Anthropic o tu modelo mediante una pasarela compatible."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones según las fuentes",
        content: [
          "**Estas funciones las describe el proyecto.**"
        ],
        items: [
          "**Transcripción en vivo con hablantes.** El proyecto indica que un nombre puede quedar vacío, en torno al 4 a 7 % de las líneas cuando hay mucho solapamiento.",
          "**API REST y endpoint MCP** para scripts y clientes de IA.",
          "**Sincronización de calendario** para entrar en reuniones previstas.",
          "**Grabaciones** en tu propio almacenamiento compatible con S3."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso de Vexa",
        content: "**Las mismas acciones están en el panel, por REST y por MCP.**",
        items: [
          "Enviar un bot: `POST /bots` con `platform`, `native_meeting_id` y `bot_name`.",
          "Leer la transcripción en vivo: `GET /transcripts/{platform}/{native_meeting_id}`.",
          "Captar audio sin transcripción: añade `\"transcribe_enabled\": false`.",
          "Conectar un cliente de IA al endpoint MCP `/mcp`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores habituales con Vexa",
        content: "**La mayoría salen de la guía de solución de problemas.**",
        items: [
          "Pasar la URL completa: `native_meeting_id` es solo el código que contiene.",
          "Sin servicio de voz configurado: `POST /bots` responde 503.",
          "Usar `localhost` para el servicio de voz: dentro de un contenedor apunta al propio contenedor.",
          "Poner paréntesis o dos puntos en el nombre del bot en Teams, que Teams rechaza.",
          "Olvidar admitir el bot desde la sala de espera de Meet o Teams."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Desarrolladores** que quieren transcripciones en su producto.",
          "**Equipos de TI** que deben conservar las grabaciones en sus servidores.",
          "**No es para** quien quiere notas sin administrar servidores."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Qué comprobar antes de producción",
        items: [
          "**Precisión y latencia.** Mídelas en tus propias llamadas; el proyecto indica que el nombre de un hablante puede quedar vacío.",
          "**Funcionamiento sin red.** El fabricante dice que no ha ejecutado ninguna instalación en una red desconectada.",
          "**Seguridad.** El fabricante no cita auditoría externa ni prueba de penetración publicada; el cifrado en reposo de las transcripciones está previsto, no entregado."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[Meetily](/power-local-llm/meetily-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia clave": "App de escritorio con grabación local, sin bot"
          },
          {
            App: "[Anarlog](/power-local-llm/anarlog-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia clave": "Bloc de reuniones sin bot"
          },
          {
            App: "[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia clave": "Voz a texto local con etiquetas de hablante"
          }
        ],
        note: "Compara las condiciones en la página de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿El bot entra a escondidas?",
            a: "Según el fabricante, no: entra como participante con el nombre que le pongas y que el anfitrión de Teams o Meet quizá deba admitirlo."
          },
          {
            q: "¿Qué plataformas funcionan?",
            a: "Google Meet y Microsoft Teams figuran como producción. Un bot de Zoom entra, pero su sonido y transcripción aún no se muestran. Las transcripciones de Jitsi solo se han visto con voces sintéticas."
          },
          {
            q: "¿Necesito una GPU?",
            a: "No para la pila principal. La unidad de transcripción aparte está pensada para GPU, y el repositorio incluye también una variante para CPU."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Vexa encaja con desarrolladores y equipos de TI que quieren un bot de reuniones y una API de transcripción con licencia permisiva en sus servidores. Antes de reuniones reales, conecta tu propio reconocimiento de voz, decide cómo informar a los participantes y limita la red de los agentes. Para notas personales es más sencilla una app de escritorio."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[README](https://github.com/Vexa-ai/vexa), [troubleshooting](https://docs.vexa.ai/troubleshooting), [deployment](https://docs.vexa.ai/deployment), leídos el 1 de enero de 2027.",
          "[Repositorio de Vexa](https://github.com/Vexa-ai/vexa): README, unidad de transcripción y versiones, leídos el 25 de diciembre de 2026.",
          "[Revisión de arquitectura](https://docs.vexa.ai/architecture/evaluation), [seguridad](https://docs.vexa.ai/security-compliance) y [despliegue](https://docs.vexa.ai/deployment), leídos el 25 de diciembre de 2026.",
          "[Página de seguridad](https://vexa.ai/security), [precios](https://vexa.ai/pricing), [privacidad](https://vexa.ai/legal/privacy) y [términos](https://vexa.ai/legal/terms), leídos el 25 de diciembre de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Meetily Review](/es/power-local-llm/meetily-review)",
          "[Anarlog Review](/es/power-local-llm/anarlog-review)",
          "[TranscriptionSuite Review](/es/power-local-llm/transcriptionsuite-review)",
          "[Directorio de software LLM local](/es/directory)"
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
    theme: "Voice, Speech & Multimodal",
    title: "Vexa Review: bot de reunião com transcrição ao vivo",
    seoTitle: "Vexa Review: bot de reunião com transcrição ao vivo",
    intro: "[Vexa](https://vexa.ai) é um bot de reuniões de código aberto com API de transcrição, da Vexa.ai Inc., para Google Meet, Microsoft Teams, Zoom e Jitsi, com maturidade diferente em cada plataforma. Esta análise cobre o Vexa 1.0 (tag v1.0.2, 27 de dezembro de 2026), com páginas lidas em dezembro de 2026 e janeiro de 2027.",
    metaDescription: "Vexa Review: bot de reunião auto-hospedável com transcrição ao vivo por participante via API e MCP. Instalação, voz local e erros mais comuns.",
    twitterDescription: "Vexa Review: bot de reunião auto-hospedável com transcrição ao vivo por participante via API e MCP. Instalação, voz local e erros mais comuns.",
    audience: "Desenvolvedores e equipes de TI que querem operar um bot de reuniões e precisam saber para onde vai o áudio e quais proteções acrescentar.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise Vexa",
    targetKeywords: [
      "análise Vexa",
      "vexa",
      "vexa auto-hospedado",
      "vexa bot de reunião",
      "vexa api de transcrição",
      "vexa privacidade"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**O Vexa envia um bot com nome a reuniões do Google Meet e Microsoft Teams e transmite ao vivo transcrições por participante por uma API que você pode hospedar.** **Para o áudio ficar na sua infraestrutura, você também precisa rodar o próprio reconhecimento de fala.**",
    quickAnswerTop: {
      pt: {
        question: "O Vexa pode rodar inteiramente nos seus servidores?",
        answer: "O diferencial: ao auto-hospedar, as transcrições ficam no seu próprio Postgres e no seu armazenamento de objetos. A documentação diz que sim, se você apontar o Vexa para sua própria unidade ou endpoint de transcrição e seu próprio modelo. O início rápido, porém, entrega um token de transcrição hospedada.",
        bullets: [
          "Roda em contêineres Docker ou no Kubernetes.",
          "Também há um serviço hospedado pago.",
          "O código é Apache 2.0."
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
        label: "Antes de instalar o Vexa",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Vexa?",
        anchor: "what-is-vexa"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Como instalar o Vexa",
        anchor: "setup"
      },
      {
        label: "Modelos locais para o Vexa",
        anchor: "local-models"
      },
      {
        label: "Recursos segundo as fontes",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso do Vexa",
        anchor: "usage"
      },
      {
        label: "Erros comuns com o Vexa",
        anchor: "common-mistakes"
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use"
      },
      {
        label: "O que não conseguimos verificar",
        anchor: "who-should-not-use"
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
        label: "Veredicto",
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
            text: "O Vexa é um software de servidor que entra em videochamadas como participante e transforma a fala em texto."
          },
          {
            type: "plain-terms",
            text: "Você o inicia com Docker, informa o link da reunião, e um bot entra e anota quem disse o quê."
          }
        ],
        items: [
          "Manutenção: a tag mais recente, v1.0.2, e o commit mais novo são de 27 de dezembro de 2026.",
          "Escopo: bots, transcrições, gravações, um endpoint MCP e, auto-hospedado, agentes que criam notas em Markdown.",
          "Licença: Apache 2.0.",
          "Fabricante: Vexa.ai Inc., empresa de Delaware."
        ],
        callouts: [
          {
            type: "note",
            text: "O PromptQuorum não instalou nem testou o Vexa; esta análise se baseia no repositório, na documentação e no site. Segundo o README, o som e a transcrição do bot no Zoom ainda não aparecem na versão atual."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Vexa",
        content: "**Os padrões decidem para onde vai a sua reunião.**",
        items: [
          "**Reconhecimento de fala.** A [revisão de arquitetura](https://docs.vexa.ai/architecture/evaluation) diz que auto-hospedar não basta para impedir a saída do áudio: o início rápido usa um token hospedado. Segundo a [página de segurança](https://vexa.ai/security) do fabricante, esse padrão roda no Cloudflare Workers AI.",
          "**Serviço hospedado.** O [aviso de privacidade](https://vexa.ai/legal/privacy) informa que os dados ficam nos Estados Unidos e que a gravação vem ligada, salvo se a requisição desligar.",
          "**Consentimento.** O fabricante afirma que o Vexa não tem função de consentimento ou aviso. Avisar os participantes e obter o consentimento exigido em lei é com você.",
          "**Rede dos agentes.** As [notas de segurança](https://docs.vexa.ai/security-compliance) dizem que os contêineres dos agentes acessam a internet, a menos que firewall ou cluster impeçam.",
          "**Cópias brutas.** Segundo o [README](https://github.com/Vexa-ai/vexa), os bots também guardam uma cópia bruta de som, legendas e eventos de participantes no seu armazenamento de objetos, por padrão no Compose e no Lite, mesmo com a gravação desligada. Defina `VEXA_CAPTURE_SIGNAL_DEFAULT=false` em `meetings/shared/deploy/compose/.env` e rode `make all` de novo; as cópias existentes ficam até você apagar a reunião ou atingir o limite de tamanho (50 GiB).",
          "**Navegador do bot.** Por padrão, segundo o [README](https://github.com/Vexa-ai/vexa), o navegador do bot esconde que é automatizado; ele continua entrando com o nome que você der. `BOT_HIDE_AUTOMATION=false` abre um navegador comum, e o Google Meet pode então recusar mais bots convidados.",
          "**Alternativas.** Para uma ferramenta de desktop sem bot, veja a tabela."
        ],
        note: ""
      },
      overview: {
        id: "what-is-vexa",
        title: "O que é o Vexa?",
        content: [
          "**O Vexa sobe um contêiner de navegador por reunião, que capta o áudio e transmite a transcrição.** O README marca Meet e Teams como produção; um bot do Zoom entra, mas som e transcrição ainda não aparecem; o Jitsi só foi testado pelo projeto com vozes sintéticas.",
          "Auto-hospedado, há também agentes que arquivam as reuniões em um repositório git de notas Markdown. A [documentação](https://docs.vexa.ai) informa que o serviço hospedado não os executa."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Auto-hospedar é uma instalação por linha de comando; o serviço hospedado só pede conta e chave de API.**"
        ],
        columns: [
          "Opção",
          "Detalhes"
        ],
        rows: [
          {
            "Opção": "Auto-hospedar",
            Detalhes: "Clone o [repositório](https://github.com/Vexa-ai/vexa) na tag v1.0.2 e rode `make all`"
          },
          {
            "Opção": "Contêiner único",
            Detalhes: "`make lite`, descrito no README"
          },
          {
            "Opção": "Preços hospedados",
            Detalhes: "[Preços](https://vexa.ai/pricing): $12 por assento ao mês, ou $0.30 por hora de bot mais $0.20 de transcrição"
          },
          {
            "Opção": "Site",
            Detalhes: "[vexa.ai](https://vexa.ai)"
          },
          {
            "Opção": "Documentação",
            Detalhes: "[docs.vexa.ai](https://docs.vexa.ai)"
          },
          {
            "Opção": "Privacidade",
            Detalhes: "[vexa.ai/legal/privacy](https://vexa.ai/legal/privacy)"
          }
        ],
        note: "A página de preços lista a auto-hospedagem sem taxa de licença. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**São necessários Docker 26 ou mais novo e um serviço de transcrição para gerar texto.**"
        ],
        columns: [
          "Item",
          "Segundo as fontes"
        ],
        rows: [
          {
            Item: "Software",
            "Segundo as fontes": "make, git e Docker Engine 26 ou mais novo"
          },
          {
            Item: "Sistema",
            "Segundo as fontes": "Ubuntu 24.04 em produção; Mac com Docker Desktop para testar"
          },
          {
            Item: "Apple Silicon",
            "Segundo as fontes": "Experimental: a checagem de versão não entra em chamada em ARM e a imagem do bot é só amd64"
          },
          {
            Item: "Transcrição",
            "Segundo as fontes": "Unidade separada, GPU por padrão, com compose para CPU"
          },
          {
            Item: "Modelo dos agentes",
            "Segundo as fontes": "Anthropic ou seu modelo por um gateway compatível"
          },
          {
            Item: "Modelo de fala para texto",
            "Segundo as fontes": "large-v3-turbo com int8, cerca de 2,1 GB de VRAM ([configuração de exemplo](https://github.com/Vexa-ai/vexa/blob/v1.0.2/meetings/transcription/deploy/.env.example))"
          },
          {
            Item: "Compilar do código",
            "Segundo as fontes": "8 vCPUs e 16 GB de RAM (desnecessário para `make all`)"
          }
        ],
        note: "As páginas lidas não informam RAM mínima para rodar a pilha."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Vexa",
        content: "**Uma máquina com Docker roda a pilha; a fala para texto é um serviço à parte, que você escolhe antes.**",
        numberedItems: [
          "Instale Docker Engine 26 ou mais novo e git, make, curl, openssl e python3; o alvo de produção é Ubuntu 24.04.",
          "Rode `git clone --branch v1.0.2 https://github.com/Vexa-ai/vexa.git && cd vexa`.",
          "Rode `make all`; ele baixa as imagens e mostra a chave de API e as URLs.",
          "Defina `TRANSCRIPTION_SERVICE_URL` e `TRANSCRIPTION_SERVICE_TOKEN` para a sua unidade ou um token hospedado.",
          "Abra `http://localhost:13000` e gere um link de acesso com `make -C meetings/shared/deploy/compose signin-link EMAIL=you@example.com`.",
          "Cole um link de reunião e admita o bot se o anfitrião for consultado."
        ],
        note: "Fonte: [guia de implantação](https://docs.vexa.ai/deployment)."
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais para o Vexa",
        content: "**A fala para texto pode rodar inteiramente no seu hardware com a unidade faster-whisper incluída.**",
        items: [
          "Suba-a em `meetings/transcription/deploy` com `docker compose up -d --build` em GPU, conforme o [guia da unidade](https://github.com/Vexa-ai/vexa/tree/v1.0.2/meetings/transcription/deploy).",
          "Sem GPU, use `docker-compose.cpu.yml` depois de definir `MODEL_SIZE=small` ou menor; o projeto considera o large-v3-turbo lento demais em CPU.",
          "Qualquer endpoint de transcrição compatível com OpenAI também funciona.",
          "Os agentes usam Anthropic ou seu modelo por um gateway compatível."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos segundo as fontes",
        content: [
          "**Estas funções são descritas pelo projeto.**"
        ],
        items: [
          "**Transcrição ao vivo com falantes.** O projeto informa que o nome pode ficar vazio, em cerca de 4 a 7% das linhas com muita fala sobreposta.",
          "**API REST e endpoint MCP** para scripts e clientes de IA.",
          "**Sincronização de calendário** para entrar em reuniões agendadas.",
          "**Gravações** no seu próprio armazenamento compatível com S3."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso do Vexa",
        content: "**As mesmas ações existem no painel, por REST e por MCP.**",
        items: [
          "Enviar um bot: `POST /bots` com `platform`, `native_meeting_id` e `bot_name`.",
          "Ler a transcrição ao vivo: `GET /transcripts/{platform}/{native_meeting_id}`.",
          "Captar áudio sem transcrição: adicione `\"transcribe_enabled\": false`.",
          "Conectar um cliente de IA ao endpoint MCP `/mcp`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns com o Vexa",
        content: "**A maioria vem do guia de solução de problemas.**",
        items: [
          "Passar a URL inteira: `native_meeting_id` é só o código dentro dela.",
          "Sem serviço de fala configurado: `POST /bots` responde 503.",
          "Usar `localhost` para o serviço de fala: dentro do contêiner isso aponta para o próprio contêiner.",
          "Usar parênteses ou dois-pontos no nome do bot no Teams, que o Teams recusa.",
          "Esquecer de admitir o bot na sala de espera do Meet ou do Teams."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Desenvolvedores** que querem transcrições dentro do próprio produto.",
          "**Equipes de TI** que precisam manter gravações nos servidores da empresa.",
          "**Não serve** para quem quer notas sem cuidar de servidor."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "O que checar antes de usar em produção",
        items: [
          "**Precisão e atraso.** Meça nas suas próprias chamadas; o projeto informa que o nome de um participante pode ficar vazio.",
          "**Operação sem rede.** O fabricante diz que não rodou nenhuma instalação em rede desconectada.",
          "**Segurança.** O fabricante não cita auditoria externa nem teste de invasão publicado; a criptografia em repouso das transcrições está planejada, não entregue."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        rows: [
          {
            App: "[Meetily](/power-local-llm/meetily-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Diferença principal": "App de desktop com gravação local, sem bot"
          },
          {
            App: "[Anarlog](/power-local-llm/anarlog-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Diferença principal": "Bloco de notas de reunião sem bot"
          },
          {
            App: "[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / GPL-3.0",
            "Diferença principal": "Fala para texto local com identificação de falantes"
          }
        ],
        note: "Compare as condições na página de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O bot entra escondido?",
            a: "Segundo o fabricante, não: ele entra como participante com o nome que você der, e o anfitrião do Teams ou Meet pode precisar admiti-lo."
          },
          {
            q: "Quais plataformas funcionam?",
            a: "Google Meet e Microsoft Teams aparecem como produção. Um bot do Zoom entra, mas som e transcrição ainda não aparecem. Transcrições do Jitsi só foram vistas com vozes sintéticas."
          },
          {
            q: "Preciso de GPU?",
            a: "Não para a pilha principal. A unidade de transcrição separada foi feita para GPU, e o repositório também traz uma variante para CPU."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "O Vexa serve a desenvolvedores e equipes de TI que querem um bot de reuniões e uma API de transcrição com licença permissiva nos próprios servidores. Antes de reuniões reais, ligue seu próprio reconhecimento de fala, defina como avisar os participantes e restrinja a rede dos agentes. Para notas pessoais, um app de desktop é mais simples."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[README](https://github.com/Vexa-ai/vexa), [troubleshooting](https://docs.vexa.ai/troubleshooting), [deployment](https://docs.vexa.ai/deployment), lidos em 1º de janeiro de 2027.",
          "[Repositório do Vexa](https://github.com/Vexa-ai/vexa): README, unidade de transcrição e releases, lidos em 25 de dezembro de 2026.",
          "[Revisão de arquitetura](https://docs.vexa.ai/architecture/evaluation), [segurança](https://docs.vexa.ai/security-compliance) e [implantação](https://docs.vexa.ai/deployment), lidos em 25 de dezembro de 2026.",
          "[Página de segurança](https://vexa.ai/security), [preços](https://vexa.ai/pricing), [privacidade](https://vexa.ai/legal/privacy) e [termos](https://vexa.ai/legal/terms), lidos em 25 de dezembro de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Meetily Review](/pt/power-local-llm/meetily-review)",
          "[Anarlog Review](/pt/power-local-llm/anarlog-review)",
          "[TranscriptionSuite Review](/pt/power-local-llm/transcriptionsuite-review)",
          "[Diretório de software de LLM local](/pt/directory)"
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
    theme: "Voice, Speech & Multimodal",
    title: "Vexaレビュー：ライブ文字起こしの会議ボットAPI",
    seoTitle: "Vexaレビュー：ライブ文字起こしの会議ボットAPI",
    intro: "[Vexa](https://vexa.ai)はVexa.ai Inc.のオープンソース会議ボット兼文字起こしAPIで、Google Meet、Microsoft Teams、Zoom、Jitsiに対応しますが、成熟度はサービスごとに異なります。本記事はVexa 1.0（タグv1.0.2、2026年12月27日）を対象に、2026年12月と2027年1月に確認した情報に基づきます。",
    metaDescription: "Vexaレビュー。話者別のライブ文字起こしをAPIとMCPで受け取れる自前運用可能な会議ボット。構築手順、ローカル音声認識、よくあるミスを解説。",
    twitterDescription: "Vexaレビュー。話者別のライブ文字起こしをAPIとMCPで受け取れる自前運用可能な会議ボット。構築手順、ローカル音声認識、よくあるミスを解説。",
    audience: "会議ボットを自分で運用したい開発者やIT担当者で、音声がどこへ行き、どんな対策を追加すべきかを知りたい方。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Vexa レビュー",
    targetKeywords: [
      "Vexa レビュー",
      "vexa",
      "vexa セルフホスト",
      "vexa 会議ボット",
      "vexa 文字起こし api",
      "vexa プライバシー"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**Vexaは名前の表示されるボットをGoogle MeetとMicrosoft Teamsの会議に送り、話者名付きの文字起こしを自前運用も可能なAPIでライブ配信します。** **音声を自社の環境内に留めるには、音声認識も自分で運用する必要があります。**",
    quickAnswerTop: {
      ja: {
        question: "Vexaは自社サーバーだけで動かせますか？",
        answer: "特長は、自前運用なら文字起こしが自分のPostgresとオブジェクトストレージに保存されることです。ドキュメントによれば、自前の文字起こしユニットかエンドポイントと自前の言語モデルを指定すれば可能です。クイックスタートではホスト型文字起こしのトークンが案内されます。",
        bullets: [
          "DockerコンテナかKubernetesで動作します。",
          "ホスト型サービスも販売されています。",
          "コードはApache 2.0です。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "すぐわかる回答",
        anchor: "quick-answer"
      },
      {
        label: "Vexaをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Vexaとは",
        anchor: "what-is-vexa"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "動作要件",
        anchor: "requirements"
      },
      {
        label: "Vexaの構築手順",
        anchor: "setup"
      },
      {
        label: "Vexaのローカルモデル",
        anchor: "local-models"
      },
      {
        label: "情報源に記載された機能",
        anchor: "key-features"
      },
      {
        label: "Vexaの使い方の例",
        anchor: "usage"
      },
      {
        label: "Vexaでよくあるミス",
        anchor: "common-mistakes"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "確認できなかったこと",
        anchor: "who-should-not-use"
      },
      {
        label: "競合と代替ツール",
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
        label: "情報源",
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
            text: "Vexaはビデオ会議に参加者として入り、発言をテキストにするサーバーソフトです。"
          },
          {
            type: "plain-terms",
            text: "Dockerで起動して会議のリンクを渡すと、ボットが参加して誰が何を話したかを記録します。"
          }
        ],
        items: [
          "保守状況：最新タグv1.0.2と最新コミットはいずれも2026年12月27日です。",
          "範囲：会議ボット、文字起こし、録音、MCPエンドポイント。自前運用ではMarkdownノートを作るエージェントも利用可。",
          "ライセンス：Apache 2.0。",
          "開発元：デラウェア州法人のVexa.ai Inc.。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはVexaをインストールもテストもしていません。本記事はリポジトリ、ドキュメント、公式サイトに基づきます。READMEによると、Zoomのボットの音声と文字起こしは現行版ではまだ表示されません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vexaをインストールする前に",
        content: "**初期設定が会議データの行き先を決めます。**",
        items: [
          "**音声認識。** [アーキテクチャ解説](https://docs.vexa.ai/architecture/evaluation)は、自前運用だけでは音声の外部送信は止まらないとします。クイックスタートはホスト型トークンを使い、開発元の[セキュリティページ](https://vexa.ai/security)によればその初期設定はCloudflare Workers AIで処理されます。",
          "**ホスト型サービス。** [プライバシー通知](https://vexa.ai/legal/privacy)では、データは米国に保存され、リクエストで無効にしない限り録音は有効です。",
          "**同意。** 開発元はVexaに同意取得や通知の機能はないと述べています。参加者への告知と法的に必要な同意は利用者の責任です。",
          "**エージェントの通信。** [セキュリティ資料](https://docs.vexa.ai/security-compliance)によると、ファイアウォールやクラスターで制限しない限りエージェントのコンテナはインターネットに接続できます。",
          "**生データの写し。** [README](https://github.com/Vexa-ai/vexa)によると、ボットは音声・字幕・話者イベントの生の写しもオブジェクトストレージに保存します。ComposeとLiteでは既定で有効で、録音がオフでも保存されます。`meetings/shared/deploy/compose/.env`で`VEXA_CAPTURE_SIGNAL_DEFAULT=false`を設定して`make all`を再実行してください。既存の写しは会議を削除するか容量上限（50 GiB）に達するまで残ります。",
          "**ボットのブラウザー。** [README](https://github.com/Vexa-ai/vexa)によると、既定ではボットのブラウザーは自動操作であることを隠します。参加時の名前は指定どおりです。`BOT_HIDE_AUTOMATION=false`で通常のブラウザーになりますが、Google Meetがゲストのボットを拒否しやすくなる可能性があります。",
          "**代替案。** ボットなしのデスクトップ型は下の表を参照。"
        ],
        note: ""
      },
      overview: {
        id: "what-is-vexa",
        title: "Vexaとは",
        content: [
          "**Vexaは会議ごとにブラウザーコンテナを起動し、音声を取得して文字起こしを配信します。** READMEはMeetとTeamsを本番対応とし、Zoomはボットが参加するものの音声と文字起こしは未表示、Jitsiは合成音声でのみ確認済みとしています。",
          "自前運用では、会議をMarkdownノートのgitリポジトリに整理するエージェントも使えます。[ドキュメント](https://docs.vexa.ai)によるとホスト型サービスではこのエージェントは動きません。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**自前運用はコマンドラインでの構築、ホスト型はアカウントとAPIキーだけで使えます。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
          {
            "項目": "自前運用",
            "内容": "[リポジトリ](https://github.com/Vexa-ai/vexa)をタグv1.0.2でクローンして`make all`を実行"
          },
          {
            "項目": "単一コンテナ",
            "内容": "READMEに記載の`make lite`"
          },
          {
            "項目": "ホスト型料金",
            "内容": "[料金](https://vexa.ai/pricing)：1席月$12、またはボット1時間$0.30と文字起こし$0.20"
          },
          {
            "項目": "公式サイト",
            "内容": "[vexa.ai](https://vexa.ai)"
          },
          {
            "項目": "ドキュメント",
            "内容": "[docs.vexa.ai](https://docs.vexa.ai)"
          },
          {
            "項目": "プライバシー",
            "内容": "[vexa.ai/legal/privacy](https://vexa.ai/legal/privacy)"
          }
        ],
        note: "料金ページは自前運用をライセンス料なしとしています。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動作要件",
        content: [
          "**Docker 26以降と、テキスト化のための文字起こしサービスが必要です。**"
        ],
        columns: [
          "要件",
          "情報源の記載"
        ],
        rows: [
          {
            "要件": "ソフトウェア",
            "情報源の記載": "make、git、Docker Engine 26以降"
          },
          {
            "要件": "OS",
            "情報源の記載": "本番はUbuntu 24.04、試用はDocker DesktopのMac"
          },
          {
            "要件": "Apple Silicon",
            "情報源の記載": "実験的扱い：ARMのリリース検証では通話に参加せず、ボットのイメージはamd64のみ"
          },
          {
            "要件": "文字起こし",
            "情報源の記載": "別ユニット。標準はGPU、CPU用composeもあり"
          },
          {
            "要件": "エージェントのモデル",
            "情報源の記載": "Anthropic、または互換ゲートウェイ経由の自前モデル"
          },
          {
            "要件": "音声認識モデル",
            "情報源の記載": "large-v3-turbo（int8）でVRAM約2.1 GB（[設定例](https://github.com/Vexa-ai/vexa/blob/v1.0.2/meetings/transcription/deploy/.env.example)）"
          },
          {
            "要件": "ソースからのビルド",
            "情報源の記載": "8 vCPU・RAM 16 GB（`make all`には不要）"
          }
        ],
        note: "確認したページには、運用に必要な最低RAMは記載されていません。"
      },
      setup: {
        id: "setup",
        title: "Vexaの構築手順",
        content: "**Docker搭載の1台で本体を動かし、音声認識は別サービスとして最初に決めます。**",
        numberedItems: [
          "Docker Engine 26以降とgit、make、curl、openssl、python3を用意します。本番の対象はUbuntu 24.04です。",
          "`git clone --branch v1.0.2 https://github.com/Vexa-ai/vexa.git && cd vexa`を実行します。",
          "`make all`を実行するとイメージを取得し、APIキーとURLを表示します。",
          "自前ユニットかホスト型トークンの`TRANSCRIPTION_SERVICE_URL`と`TRANSCRIPTION_SERVICE_TOKEN`を設定します。",
          "`http://localhost:13000`を開き、`make -C meetings/shared/deploy/compose signin-link EMAIL=you@example.com`でサインインリンクを発行します。",
          "会議のリンクを貼り、ホストに確認が出たらボットを承認します。"
        ],
        note: "出典：[導入手順](https://docs.vexa.ai/deployment)。"
      },
      localModels: {
        id: "local-models",
        title: "Vexaのローカルモデル",
        content: "**同梱のfaster-whisperユニットを使えば、音声認識をすべて自分のハードウェアで実行できます。**",
        items: [
          "GPUでは`meetings/transcription/deploy`で`docker compose up -d --build`を実行します（[ユニットの説明](https://github.com/Vexa-ai/vexa/tree/v1.0.2/meetings/transcription/deploy)）。",
          "GPUがない場合は`MODEL_SIZE=small`以下に設定して`docker-compose.cpu.yml`を使います。CPUではlarge-v3-turboは遅すぎるとされています。",
          "OpenAI互換の文字起こしエンドポイントも利用できます。",
          "エージェントはAnthropic、または互換ゲートウェイ経由の自前モデルを使います。"
        ]
      },
      features: {
        id: "key-features",
        title: "情報源に記載された機能",
        content: [
          "**以下はプロジェクトが説明している機能です。**"
        ],
        items: [
          "**話者付きライブ文字起こし。** 発言が激しく重なると約4〜7%の行で話者名が空になると開発側は述べています。",
          "**REST APIとMCPエンドポイント**でスクリプトやAIクライアントと連携。",
          "**カレンダー同期**で予定の会議にボットが参加。",
          "**録音**は自分のS3互換ストレージに保存。"
        ]
      },
      usage: {
        id: "usage",
        title: "Vexaの使い方の例",
        content: "**同じ操作をダッシュボード、REST、MCPから行えます。**",
        items: [
          "ボットを送る：`platform`、`native_meeting_id`、`bot_name`を指定して`POST /bots`。",
          "ライブ文字起こしを読む：`GET /transcripts/{platform}/{native_meeting_id}`。",
          "文字起こしなしで音声を取得：`\"transcribe_enabled\": false`を追加。",
          "AIクライアントを`/mcp`のMCPエンドポイントに接続。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Vexaでよくあるミス",
        content: "**多くはトラブルシューティングに記載されています。**",
        items: [
          "参加URL全体を渡す：`native_meeting_id`はURL内のコードだけです。",
          "音声認識サービスが未設定：`POST /bots`は503を返します。",
          "音声認識の宛先に`localhost`を指定する：コンテナ内ではコンテナ自身を指します。",
          "Teamsのボット名に括弧やコロンを使う：Teamsが拒否します。",
          "MeetやTeamsのロビーでボットの承認を忘れる。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**開発者**：自社製品に会議の文字起こしを組み込みたい方。",
          "**IT部門**：録音を社内サーバーに置く必要がある場合。",
          "**不向き**：サーバー作業なしで議事録が欲しい方。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "本番投入前の確認事項",
        items: [
          "**精度と遅延。** 自分の通話で測定してください。話者名が空になる場合があるとプロジェクトは述べています。",
          "**閉域での運用。** 開発元は、切断されたネットワークでの導入を実行したことがないと述べています。",
          "**セキュリティ。** 外部監査や公開ペネトレーションテストは挙げられておらず、保存中の文字起こしの暗号化は予定段階で未提供です。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Meetily](/power-local-llm/meetily-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格 / ライセンス": "フリーミアム / MIT",
            "主な違い": "ボットなしでローカル録音するデスクトップアプリ"
          },
          {
            "アプリ": "[Anarlog](/power-local-llm/anarlog-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格 / ライセンス": "フリーミアム / MIT",
            "主な違い": "ボット不要の会議ノート"
          },
          {
            "アプリ": "[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格 / ライセンス": "無料 / GPL-3.0",
            "主な違い": "話者ラベル付きのローカル音声認識"
          }
        ],
        note: "条件は各プロジェクトのページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "ボットはこっそり参加しますか？",
            a: "開発元によれば、いいえ。指定した名前の参加者として入り、TeamsやMeetではホストの承認が必要な場合があります。"
          },
          {
            q: "対応する会議サービスは？",
            a: "Google MeetとMicrosoft Teamsが本番対応です。Zoomはボットが参加しますが、音声と文字起こしは現行版では未表示です。Jitsiの文字起こしは合成音声でのみ確認されています。"
          },
          {
            q: "GPUは必要ですか？",
            a: "本体には不要です。別の文字起こしユニットはGPU向けですが、CPU版もリポジトリにあります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "緩いライセンスの会議ボットと文字起こしAPIを自社サーバーに置きたい開発者やIT部門に向きます。本番の会議の前に自前の音声認識を指定し、参加者への告知方法を決め、エージェントの通信を制限してください。個人の議事録だけならデスクトップアプリが簡単です。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[README](https://github.com/Vexa-ai/vexa), [troubleshooting](https://docs.vexa.ai/troubleshooting), [deployment](https://docs.vexa.ai/deployment)（2027年1月1日確認）。",
          "[Vexaリポジトリ](https://github.com/Vexa-ai/vexa)：README、文字起こしユニット、リリース（2026年12月25日確認）。",
          "[アーキテクチャ解説](https://docs.vexa.ai/architecture/evaluation)、[セキュリティ資料](https://docs.vexa.ai/security-compliance)、[導入手順](https://docs.vexa.ai/deployment)（2026年12月25日確認）。",
          "[セキュリティ](https://vexa.ai/security)、[料金](https://vexa.ai/pricing)、[プライバシー](https://vexa.ai/legal/privacy)、[利用規約](https://vexa.ai/legal/terms)（2026年12月25日確認）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Meetily Review](/ja/power-local-llm/meetily-review)",
          "[Anarlog Review](/ja/power-local-llm/anarlog-review)",
          "[TranscriptionSuite Review](/ja/power-local-llm/transcriptionsuite-review)",
          "[ローカルLLMソフトウェア一覧](/ja/directory)"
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
    theme: "Voice, Speech & Multimodal",
    title: "Vexa评测：实时转写的开源会议机器人与 API",
    seoTitle: "Vexa评测：实时转写的开源会议机器人与 API",
    intro: "[Vexa](https://vexa.ai) 是 Vexa.ai Inc. 的开源会议机器人与转写 API，面向 Google Meet、Microsoft Teams、Zoom 和 Jitsi，各平台成熟度不同。本文针对 Vexa 1.0（标签 v1.0.2，2026年12月27日），依据 2026年12月 和 2027年1月 查阅的资料撰写。",
    metaDescription: "Vexa评测：可自托管的会议机器人，通过 API 和 MCP 获取按发言人区分的实时转写。含部署步骤、本地语音识别、默认数据去向与常见错误。",
    twitterDescription: "Vexa评测：可自托管的会议机器人，通过 API 和 MCP 获取按发言人区分的实时转写。含部署步骤、本地语音识别、默认数据去向与常见错误。",
    audience: "希望自行运行会议机器人、需要了解音频流向和应补充哪些保护措施的开发者与 IT 团队。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Vexa 评测",
    targetKeywords: [
      "Vexa 评测",
      "vexa",
      "vexa 自托管",
      "vexa 会议机器人",
      "vexa 转写 api",
      "vexa 隐私"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**Vexa 让一个带名称的机器人加入 Google Meet 和 Microsoft Teams 会议，并通过可自托管的 API 实时推送带发言人标注的转写。** **要让音频留在自己的基础设施内，语音识别服务也必须由你自己运行。**",
    quickAnswerTop: {
      zh: {
        question: "Vexa 能完全运行在自己的服务器上吗？",
        answer: "它的特点是：自托管时，转写写入你自己的 Postgres 和对象存储。文档称可以：把 Vexa 指向自己的转写单元或端点以及自己的语言模型即可。快速入门则默认提供托管转写令牌。",
        bullets: [
          "以 Docker 容器或 Kubernetes 运行。",
          "同时也出售托管服务。",
          "代码采用 Apache 2.0 许可。"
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
        label: "安装 Vexa 之前",
        anchor: "before-you-install"
      },
      {
        label: "Vexa 是什么？",
        anchor: "what-is-vexa"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "运行要求",
        anchor: "requirements"
      },
      {
        label: "Vexa 部署步骤",
        anchor: "setup"
      },
      {
        label: "Vexa 的本地模型",
        anchor: "local-models"
      },
      {
        label: "来源中列出的功能",
        anchor: "key-features"
      },
      {
        label: "Vexa 使用示例",
        anchor: "usage"
      },
      {
        label: "Vexa 常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "适合谁",
        anchor: "who-should-use"
      },
      {
        label: "我们无法核实的内容",
        anchor: "who-should-not-use"
      },
      {
        label: "同类与替代工具",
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
            text: "Vexa 是一种服务器软件，以参会者身份加入视频会议，把发言转成文字。"
          },
          {
            type: "plain-terms",
            text: "用 Docker 启动后给它会议链接，机器人就会入会并记录谁说了什么。"
          }
        ],
        items: [
          "维护情况：最新标签 v1.0.2 和最新提交均为 2026年12月27日。",
          "范围：会议机器人、转写、录音、MCP 端点；自托管时还有生成 Markdown 笔记的智能体。",
          "许可证：Apache 2.0。",
          "开发商：特拉华州公司 Vexa.ai Inc.。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未安装或测试过 Vexa；本文依据代码仓库、文档和官网撰写。README 称，当前版本中 Zoom 机器人的声音和转写尚未显示。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Vexa 之前",
        content: "**默认设置决定会议数据的去向。**",
        items: [
          "**语音识别。** [架构评审文档](https://docs.vexa.ai/architecture/evaluation)指出，仅自托管并不能阻止音频外传：快速入门使用托管令牌。开发商的[安全页面](https://vexa.ai/security)称该默认方式运行在 Cloudflare Workers AI 上。",
          "**托管服务。** [隐私声明](https://vexa.ai/legal/privacy)称数据存储在美国，除非请求中关闭，否则默认录音。",
          "**同意。** 开发商说明 Vexa 没有同意或告知功能。告知参会者并取得法律要求的同意由你负责。",
          "**智能体联网。** [安全说明](https://docs.vexa.ai/security-compliance)称，除非防火墙或集群加以限制，智能体容器可以访问互联网。",
          "**原始副本。** [README](https://github.com/Vexa-ai/vexa) 称，机器人还会在你的对象存储中保留声音、字幕和发言人事件的原始副本；Compose 和 Lite 默认开启，即使录音关闭也会保存。在 `meetings/shared/deploy/compose/.env` 中设置 `VEXA_CAPTURE_SIGNAL_DEFAULT=false` 并重新运行 `make all`；已有副本会保留到删除会议或达到容量上限（50 GiB）。",
          "**机器人浏览器。** [README](https://github.com/Vexa-ai/vexa) 称，机器人浏览器默认隐藏自动化痕迹；它仍以你指定的名称加入。`BOT_HIDE_AUTOMATION=false` 会启动普通浏览器，Google Meet 届时可能拒绝更多访客机器人。",
          "**替代方案。** 不需要机器人的桌面工具见下表。"
        ],
        note: ""
      },
      overview: {
        id: "what-is-vexa",
        title: "Vexa 是什么？",
        content: [
          "**Vexa 为每场会议启动一个浏览器容器，采集音频并推送转写。** README 称 Meet 和 Teams 可用于生产；Zoom 机器人可以入会，但声音和转写尚未显示；Jitsi 仅用合成语音验证过。",
          "自托管版本还提供智能体，把会议整理进 Markdown 笔记的 git 仓库。[文档](https://docs.vexa.ai)称托管服务不运行这些智能体。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**自托管需要命令行部署；托管服务只需账号和 API 密钥。**"
        ],
        columns: [
          "选项",
          "说明"
        ],
        rows: [
          {
            "选项": "自托管",
            "说明": "按标签 v1.0.2 克隆[仓库](https://github.com/Vexa-ai/vexa)后运行 `make all`"
          },
          {
            "选项": "单容器",
            "说明": "README 中介绍的 `make lite`"
          },
          {
            "选项": "托管价格",
            "说明": "[价格页](https://vexa.ai/pricing)：每席位每月 $12，或机器人每小时 $0.30 加转写 $0.20"
          },
          {
            "选项": "官网",
            "说明": "[vexa.ai](https://vexa.ai)"
          },
          {
            "选项": "文档",
            "说明": "[docs.vexa.ai](https://docs.vexa.ai)"
          },
          {
            "选项": "隐私声明",
            "说明": "[vexa.ai/legal/privacy](https://vexa.ai/legal/privacy)"
          }
        ],
        note: "价格页称自托管无需许可费。"
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "运行要求",
        content: [
          "**需要 Docker 26 或更高版本，要得到文字还需要转写服务。**"
        ],
        columns: [
          "项目",
          "来源说明"
        ],
        rows: [
          {
            "项目": "软件",
            "来源说明": "make、git、Docker Engine 26 及以上"
          },
          {
            "项目": "系统",
            "来源说明": "生产环境用 Ubuntu 24.04；Mac 配 Docker Desktop 可试用"
          },
          {
            "项目": "Apple Silicon",
            "来源说明": "实验性：ARM 发布检查不会加入通话，机器人镜像仅支持 amd64"
          },
          {
            "项目": "转写",
            "来源说明": "独立单元，默认使用 GPU，另有 CPU 版 compose 文件"
          },
          {
            "项目": "智能体模型",
            "来源说明": "Anthropic，或经兼容网关接入的自有模型"
          },
          {
            "项目": "语音识别模型",
            "来源说明": "large-v3-turbo（int8）约需 2.1 GB 显存（[示例配置](https://github.com/Vexa-ai/vexa/blob/v1.0.2/meetings/transcription/deploy/.env.example)）"
          },
          {
            "项目": "从源码构建",
            "来源说明": "8 个 vCPU 和 16 GB 内存（`make all` 不需要）"
          }
        ],
        note: "所查页面未给出运行整套服务的最低内存要求。"
      },
      setup: {
        id: "setup",
        title: "Vexa 部署步骤",
        content: "**一台装有 Docker 的主机运行整套服务；语音识别是需要先确定的独立服务。**",
        numberedItems: [
          "安装 Docker Engine 26 及以上，以及 git、make、curl、openssl 和 python3；生产目标系统为 Ubuntu 24.04。",
          "运行 `git clone --branch v1.0.2 https://github.com/Vexa-ai/vexa.git && cd vexa`。",
          "运行 `make all`，它会拉取镜像并输出 API 密钥和网址。",
          "为自有单元或托管令牌设置 `TRANSCRIPTION_SERVICE_URL` 和 `TRANSCRIPTION_SERVICE_TOKEN`。",
          "打开 `http://localhost:13000`，用 `make -C meetings/shared/deploy/compose signin-link EMAIL=you@example.com` 获取登录链接。",
          "粘贴会议链接，如主持人收到请求则放行机器人。"
        ],
        note: "来源：[部署指南](https://docs.vexa.ai/deployment)。"
      },
      localModels: {
        id: "local-models",
        title: "Vexa 的本地模型",
        content: "**使用自带的 faster-whisper 单元，语音识别可完全在自己的硬件上运行。**",
        items: [
          "有 GPU 时在 `meetings/transcription/deploy` 中运行 `docker compose up -d --build`，见[单元说明](https://github.com/Vexa-ai/vexa/tree/v1.0.2/meetings/transcription/deploy)。",
          "没有 GPU 时先设置 `MODEL_SIZE=small` 或更小，再用 `docker-compose.cpu.yml`；项目称 large-v3-turbo 在 CPU 上太慢。",
          "任何兼容 OpenAI 的转写端点也可使用。",
          "智能体使用 Anthropic，或经兼容网关接入自有模型。"
        ]
      },
      features: {
        id: "key-features",
        title: "来源中列出的功能",
        content: [
          "**以下功能来自项目自身的说明。**"
        ],
        items: [
          "**带发言人的实时转写。** 项目称在大量抢话时约 4% 到 7% 的行发言人姓名可能为空。",
          "**REST API 与 MCP 端点**，供脚本和 AI 客户端使用。",
          "**日历同步**，让机器人加入预定会议。",
          "**录音**存入你自己的 S3 兼容存储。"
        ]
      },
      usage: {
        id: "usage",
        title: "Vexa 使用示例",
        content: "**同样的操作可在控制台、REST 和 MCP 中完成。**",
        items: [
          "派机器人入会：`POST /bots`，带 `platform`、`native_meeting_id` 和 `bot_name`。",
          "读取实时转写：`GET /transcripts/{platform}/{native_meeting_id}`。",
          "只采集音频不转写：加上 `\"transcribe_enabled\": false`。",
          "把 AI 客户端连接到 `/mcp` 的 MCP 端点。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Vexa 常见错误",
        content: "**大部分来自故障排查指南。**",
        items: [
          "传入完整的入会网址：`native_meeting_id` 只是其中的代码。",
          "未配置语音服务：`POST /bots` 返回 503。",
          "语音服务地址写 `localhost`：在容器里它指容器自身。",
          "Teams 机器人名称中使用括号或冒号，会被 Teams 拒绝。",
          "忘记在 Meet 或 Teams 的等候室放行机器人。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**开发者**：想把会议转写集成进自家产品。",
          "**IT 团队**：必须把录音保存在公司服务器。",
          "**不适合**：不想维护服务器只要会议纪要的人。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "投入生产前需确认",
        items: [
          "**准确率和延迟。** 请在自己的会议中测量；项目称发言人姓名可能为空。",
          "**断网运行。** 开发商表示从未在断网环境中做过安装运行。",
          "**安全。** 开发商未列出外部审计或公开的渗透测试，转写的静态加密仍在计划中，尚未提供。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类与替代工具",
        columns: [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Meetily](/power-local-llm/meetily-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费增值 / MIT",
            "主要区别": "本地录音的桌面应用，无会议机器人"
          },
          {
            "应用": "[Anarlog](/power-local-llm/anarlog-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费增值 / MIT",
            "主要区别": "无机器人的会议笔记"
          },
          {
            "应用": "[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / GPL-3.0",
            "主要区别": "带发言人标签的本地语音识别"
          }
        ],
        note: "条款请以各项目页面为准。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "机器人会偷偷入会吗？",
            a: "据开发商称不会：它以你指定的名称作为参会者加入，Teams 或 Meet 的主持人可能需要放行。"
          },
          {
            q: "支持哪些会议平台？",
            a: "Google Meet 和 Microsoft Teams 标为生产可用。Zoom 机器人可以入会，但当前版本尚未显示声音和转写。Jitsi 转写仅用合成语音验证过。"
          },
          {
            q: "需要 GPU 吗？",
            a: "主系统不需要。独立的转写单元面向 GPU，仓库同时提供 CPU 版本。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果开发者或 IT 团队想在自有服务器上运行宽松许可的会议机器人和转写 API，Vexa 很合适。正式会议前请接入自己的语音识别、确定如何告知参会者并限制智能体联网。若只是个人记笔记，桌面工具更简单。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[README](https://github.com/Vexa-ai/vexa), [troubleshooting](https://docs.vexa.ai/troubleshooting), [deployment](https://docs.vexa.ai/deployment)（2027年1月1日查阅）。",
          "[Vexa 仓库](https://github.com/Vexa-ai/vexa)：README、转写单元和发布记录，查阅于 2026年12月25日。",
          "[架构评审](https://docs.vexa.ai/architecture/evaluation)、[安全说明](https://docs.vexa.ai/security-compliance)和[部署文档](https://docs.vexa.ai/deployment)，查阅于 2026年12月25日。",
          "[安全页面](https://vexa.ai/security)、[价格](https://vexa.ai/pricing)、[隐私声明](https://vexa.ai/legal/privacy)和[条款](https://vexa.ai/legal/terms)，查阅于 2026年12月25日。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Meetily Review](/zh/power-local-llm/meetily-review)",
          "[Anarlog Review](/zh/power-local-llm/anarlog-review)",
          "[TranscriptionSuite Review](/zh/power-local-llm/transcriptionsuite-review)",
          "[本地 LLM 软件目录](/zh/directory)"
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
    theme: "Voice, Speech & Multimodal",
    title: "مراجعة Vexa: روبوت اجتماعات بنص مباشر عبر API",
    seoTitle: "مراجعة Vexa: روبوت اجتماعات بنص مباشر عبر API",
    intro: "[Vexa](https://vexa.ai) روبوت اجتماعات مفتوح المصدر مع واجهة برمجية للنسخ الصوتي من Vexa.ai Inc. لمنصات Google Meet وMicrosoft Teams وZoom وJitsi، بدرجات نضج مختلفة بينها. تتناول هذه المراجعة Vexa 1.0 (الوسم v1.0.2 بتاريخ 27 ديسمبر 2026)، استناداً إلى صفحات قُرئت في ديسمبر 2026 ويناير 2027.",
    metaDescription: "مراجعة Vexa: روبوت اجتماعات ذاتي الاستضافة ينقل نصاً مباشراً بأسماء المتحدثين عبر API وMCP، مع التثبيت والتعرف المحلي على الكلام والأخطاء الشائعة.",
    twitterDescription: "مراجعة Vexa: روبوت اجتماعات ذاتي الاستضافة ينقل نصاً مباشراً بأسماء المتحدثين عبر API وMCP، مع التثبيت والتعرف المحلي على الكلام والأخطاء الشائعة.",
    audience: "المطورون وفرق تقنية المعلومات الراغبون في تشغيل روبوت اجتماعات بأنفسهم ومعرفة وجهة الصوت والحماية التي يجب إضافتها.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Vexa",
    targetKeywords: [
      "مراجعة Vexa",
      "vexa",
      "vexa استضافة ذاتية",
      "روبوت اجتماعات vexa",
      "واجهة نسخ vexa",
      "خصوصية vexa"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**يرسل Vexa روبوتاً باسم ظاهر إلى اجتماعات Google Meet وMicrosoft Teams ويبث نصاً مباشراً منسوباً إلى المتحدثين عبر واجهة برمجية يمكنك استضافتها.** **لكي يبقى الصوت في بنيتك التحتية، عليك تشغيل خدمة التعرف على الكلام بنفسك أيضاً.**",
    quickAnswerTop: {
      ar: {
        question: "هل يمكن تشغيل Vexa بالكامل على خوادمك؟",
        answer: "ما يميزه أن النصوص تُحفظ في قاعدة Postgres وتخزين الكائنات لديك عند الاستضافة الذاتية. تقول الوثائق نعم عند توجيهه إلى وحدة أو نقطة نسخ خاصة بك ونموذج لغوي خاص بك. أما البدء السريع فيمنحك رمزاً لنسخ مستضاف.",
        bullets: [
          "يعمل بحاويات Docker أو على Kubernetes.",
          "وتُباع أيضاً خدمة مستضافة.",
          "الشيفرة بترخيص Apache 2.0."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "الإجابة السريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت Vexa",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Vexa؟",
        anchor: "what-is-vexa"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "طريقة تثبيت Vexa",
        anchor: "setup"
      },
      {
        label: "النماذج المحلية في Vexa",
        anchor: "local-models"
      },
      {
        label: "المزايا الواردة في المصادر",
        anchor: "key-features"
      },
      {
        label: "أمثلة على استخدام Vexa",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة مع Vexa",
        anchor: "common-mistakes"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
      },
      {
        label: "ما لم نتمكن من التحقق منه",
        anchor: "who-should-not-use"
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
            text: "Vexa برنامج خادم ينضم إلى اجتماعات الفيديو كمشارك ويحوّل الكلام إلى نص."
          },
          {
            type: "plain-terms",
            text: "تشغّله عبر Docker وتعطيه رابط الاجتماع فينضم روبوت ويدوّن من قال ماذا."
          }
        ],
        items: [
          "الصيانة: أحدث وسم v1.0.2 وأحدث التزام بتاريخ 27 ديسمبر 2026.",
          "النطاق: روبوتات اجتماعات ونصوص وتسجيلات ونقطة MCP، ومع الاستضافة الذاتية وكلاء يكتبون ملاحظات Markdown.",
          "الترخيص: Apache 2.0.",
          "الشركة: Vexa.ai Inc.، شركة مسجلة في ديلاوير."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يثبّت PromptQuorum أداة Vexa ولم يختبرها؛ تستند هذه المراجعة إلى المستودع والوثائق والموقع. وبحسب README لا يظهر صوت روبوت Zoom ولا نصه بعد في الإصدار الحالي."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Vexa",
        content: "**الإعدادات الافتراضية تحدد وجهة اجتماعك.**",
        items: [
          "**التعرف على الكلام.** تقول [مراجعة البنية](https://docs.vexa.ai/architecture/evaluation) إن الاستضافة الذاتية وحدها لا تمنع خروج الصوت: فالبدء السريع يستخدم رمزاً مستضافاً. وتذكر [صفحة الأمان](https://vexa.ai/security) أن هذا الافتراضي يعمل على Cloudflare Workers AI.",
          "**الخدمة المستضافة.** يفيد [إشعار الخصوصية](https://vexa.ai/legal/privacy) بأن البيانات تُخزَّن في الولايات المتحدة وأن التسجيل مفعّل ما لم يعطله الطلب.",
          "**الموافقة.** تقول الشركة إن Vexa لا يملك ميزة موافقة أو إشعار. إبلاغ المشاركين والحصول على الموافقة التي يقتضيها القانون مسؤوليتك.",
          "**وصول الوكلاء إلى الشبكة.** تفيد [ملاحظات الأمان](https://docs.vexa.ai/security-compliance) بأن حاويات الوكلاء تصل إلى الإنترنت ما لم يمنعها جدار ناري أو عنقود.",
          "**نسخ خام.** بحسب [README](https://github.com/Vexa-ai/vexa) تحتفظ الروبوتات أيضاً بنسخة خام من الصوت والترجمات وأحداث المتحدثين في تخزين الكائنات لديك، افتراضياً مع Compose وLite، حتى عند إيقاف التسجيل. اضبط `VEXA_CAPTURE_SIGNAL_DEFAULT=false` في `meetings/shared/deploy/compose/.env` ثم شغّل `make all` مجدداً؛ وتبقى النسخ الموجودة حتى تحذف الاجتماع أو تبلغ حد الحجم (50 GiB).",
          "**متصفح الروبوت.** بحسب [README](https://github.com/Vexa-ai/vexa) يخفي متصفح الروبوت افتراضياً أنه آلي، ويظل ينضم بالاسم الذي تختاره. يشغّل `BOT_HIDE_AUTOMATION=false` متصفحاً عادياً، وقد يرفض Google Meet حينها روبوتات ضيوف أكثر.",
          "**البدائل.** لأداة مكتبية بلا روبوت انظر الجدول أدناه."
        ],
        note: ""
      },
      overview: {
        id: "what-is-vexa",
        title: "ما هو Vexa؟",
        content: [
          "**يشغّل Vexa حاوية متصفح لكل اجتماع تلتقط الصوت وتبث النص.** يصنف README منصتي Meet وTeams على أنهما إنتاجيتان؛ وروبوت Zoom ينضم لكن صوته ونصه لا يظهران بعد؛ وJitsi جُرّب بأصوات مركّبة فقط.",
          "وفي الاستضافة الذاتية يوجد أيضاً وكلاء يرتبون الاجتماعات في مستودع git من ملاحظات Markdown. وتذكر [الوثائق](https://docs.vexa.ai) أن الخدمة المستضافة لا تشغّلهم."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**الاستضافة الذاتية إعداد عبر سطر الأوامر، أما المستضافة فتحتاج حساباً ومفتاح API فقط.**"
        ],
        columns: [
          "الخيار",
          "التفاصيل"
        ],
        rows: [
          {
            "الخيار": "استضافة ذاتية",
            "التفاصيل": "انسخ [المستودع](https://github.com/Vexa-ai/vexa) عند الوسم v1.0.2 ثم شغّل `make all`"
          },
          {
            "الخيار": "حاوية واحدة",
            "التفاصيل": "`make lite` الموصوف في README"
          },
          {
            "الخيار": "أسعار المستضافة",
            "التفاصيل": "[الأسعار](https://vexa.ai/pricing): $12 للمقعد شهرياً، أو $0.30 لساعة الروبوت مع $0.20 للنسخ"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[vexa.ai](https://vexa.ai)"
          },
          {
            "الخيار": "الوثائق",
            "التفاصيل": "[docs.vexa.ai](https://docs.vexa.ai)"
          },
          {
            "الخيار": "الخصوصية",
            "التفاصيل": "[vexa.ai/legal/privacy](https://vexa.ai/legal/privacy)"
          }
        ],
        note: "تذكر صفحة الأسعار أن الاستضافة الذاتية بلا رسوم ترخيص."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**تحتاج إلى Docker 26 أو أحدث، وإلى خدمة نسخ للحصول على أي نص.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "البرامج",
            "ما تقوله المصادر": "make وgit وDocker Engine 26 أو أحدث"
          },
          {
            "البند": "النظام",
            "ما تقوله المصادر": "Ubuntu 24.04 للإنتاج؛ وMac مع Docker Desktop للتجربة"
          },
          {
            "البند": "Apple Silicon",
            "ما تقوله المصادر": "تجريبي: فحص الإصدار على ARM لا ينضم إلى أي مكالمة، وصورة الروبوت متاحة لـ amd64 فقط"
          },
          {
            "البند": "النسخ الصوتي",
            "ما تقوله المصادر": "وحدة منفصلة، GPU افتراضياً مع ملف compose للمعالج"
          },
          {
            "البند": "نموذج الوكلاء",
            "ما تقوله المصادر": "Anthropic أو نموذجك عبر بوابة متوافقة"
          },
          {
            "البند": "نموذج التعرف على الكلام",
            "ما تقوله المصادر": "large-v3-turbo مع int8، نحو 2.1 GB من VRAM ([إعدادات المثال](https://github.com/Vexa-ai/vexa/blob/v1.0.2/meetings/transcription/deploy/.env.example))"
          },
          {
            "البند": "البناء من المصدر",
            "ما تقوله المصادر": "8 vCPU و16 GB من الذاكرة (لا يلزم لأمر `make all`)"
          }
        ],
        note: "لا تذكر الصفحات المقروءة حداً أدنى للذاكرة لتشغيل الحزمة."
      },
      setup: {
        id: "setup",
        title: "طريقة تثبيت Vexa",
        content: "**يشغّل جهاز عليه Docker الحزمة، والتعرف على الكلام خدمة منفصلة تختارها أولاً.**",
        numberedItems: [
          "ثبّت Docker Engine 26 أو أحدث مع git وmake وcurl وopenssl وpython3؛ ونظام الإنتاج المستهدف Ubuntu 24.04.",
          "شغّل `git clone --branch v1.0.2 https://github.com/Vexa-ai/vexa.git && cd vexa`.",
          "شغّل `make all`؛ فيسحب الصور ويعرض مفتاح API والعناوين.",
          "اضبط `TRANSCRIPTION_SERVICE_URL` و`TRANSCRIPTION_SERVICE_TOKEN` لوحدتك أو لرمز مستضاف.",
          "افتح `http://localhost:13000` واطلب رابط دخول بالأمر `make -C meetings/shared/deploy/compose signin-link EMAIL=you@example.com`.",
          "الصق رابط الاجتماع واقبل الروبوت إن طُلب ذلك من المضيف."
        ],
        note: "المصدر: [دليل النشر](https://docs.vexa.ai/deployment)."
      },
      localModels: {
        id: "local-models",
        title: "النماذج المحلية في Vexa",
        content: "**يمكن تشغيل التعرف على الكلام كاملاً على عتادك بوحدة faster-whisper المرفقة.**",
        items: [
          "شغّلها من `meetings/transcription/deploy` بالأمر `docker compose up -d --build` على معالج رسوميات، بحسب [دليل الوحدة](https://github.com/Vexa-ai/vexa/tree/v1.0.2/meetings/transcription/deploy).",
          "دون معالج رسوميات استخدم `docker-compose.cpu.yml` بعد ضبط `MODEL_SIZE=small` أو أصغر؛ فالمشروع يرى large-v3-turbo بطيئاً جداً على المعالج.",
          "تعمل أيضاً أي نقطة نسخ متوافقة مع OpenAI.",
          "يستخدم الوكلاء Anthropic أو نموذجك عبر بوابة متوافقة."
        ]
      },
      features: {
        id: "key-features",
        title: "المزايا الواردة في المصادر",
        content: [
          "**هذه الوظائف كما يصفها المشروع.**"
        ],
        items: [
          "**نص مباشر مع المتحدثين.** يقول المشروع إن الاسم قد يبقى فارغاً في نحو 4 إلى 7% من الأسطر عند تداخل الكلام بشدة.",
          "**واجهة REST ونقطة MCP** للبرامج النصية وعملاء الذكاء الاصطناعي.",
          "**مزامنة التقويم** لانضمام الروبوت إلى الاجتماعات المجدولة.",
          "**التسجيلات** في تخزينك المتوافق مع S3."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على استخدام Vexa",
        content: "**الإجراءات نفسها متاحة في لوحة التحكم وعبر REST وMCP.**",
        items: [
          "إرسال روبوت: `POST /bots` مع `platform` و`native_meeting_id` و`bot_name`.",
          "قراءة النص المباشر: `GET /transcripts/{platform}/{native_meeting_id}`.",
          "التقاط الصوت دون نص: أضف `\"transcribe_enabled\": false`.",
          "توصيل عميل ذكاء اصطناعي بنقطة MCP على `/mcp`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة مع Vexa",
        content: "**معظمها من دليل استكشاف الأخطاء.**",
        items: [
          "تمرير رابط الانضمام كاملاً: `native_meeting_id` هو الرمز داخله فقط.",
          "عدم ضبط خدمة الكلام: يجيب `POST /bots` بالرمز 503.",
          "استخدام `localhost` عنواناً لخدمة الكلام: داخل الحاوية يشير إلى الحاوية نفسها.",
          "وضع أقواس أو نقطتين في اسم روبوت Teams فيرفضه Teams.",
          "نسيان قبول الروبوت من غرفة انتظار Meet أو Teams."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**المطورون** الذين يريدون نصوص الاجتماعات داخل منتجهم.",
          "**فرق تقنية المعلومات** الملزمة بإبقاء التسجيلات على خوادم الشركة.",
          "**لا يناسب** من يريد ملاحظات دون إدارة خادم."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "ما يجب التحقق منه قبل الإنتاج",
        items: [
          "**الدقة وزمن التأخير.** قسهما في مكالماتك؛ يذكر المشروع أن اسم المتحدث قد يبقى فارغاً.",
          "**التشغيل دون شبكة.** تقول الشركة إنها لم تشغّل أي تثبيت على شبكة منقطعة.",
          "**الأمان.** لا تذكر الشركة تدقيقاً خارجياً أو اختبار اختراق منشوراً، وتشفير النصوص المخزنة مخطط له ولم يُطرح."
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
            "التطبيق": "[Meetily](/power-local-llm/meetily-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "فريميوم / MIT",
            "الفرق الأساسي": "تطبيق مكتبي يسجّل محلياً دون روبوت"
          },
          {
            "التطبيق": "[Anarlog](/power-local-llm/anarlog-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "فريميوم / MIT",
            "الفرق الأساسي": "دفتر اجتماعات دون روبوت"
          },
          {
            "التطبيق": "[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الأساسي": "تعرف محلي على الكلام مع تمييز المتحدثين"
          }
        ],
        note: "قارن الشروط في صفحة كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل ينضم الروبوت سراً؟",
            a: "بحسب الشركة لا: ينضم كمشارك بالاسم الذي تختاره، وقد يحتاج مضيف Teams أو Meet إلى قبوله."
          },
          {
            q: "ما المنصات المدعومة؟",
            a: "منصتا Google Meet وMicrosoft Teams مصنفتان إنتاجيتين. روبوت Zoom ينضم لكن صوته ونصه لا يظهران بعد في هذا الإصدار. ونصوص Jitsi شوهدت بأصوات مركّبة فقط."
          },
          {
            q: "هل أحتاج إلى GPU؟",
            a: "ليس للمنظومة الأساسية. وحدة النسخ المنفصلة مصممة لـ GPU، ويتضمن المستودع نسخة للمعالج أيضاً."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Vexa المطورين وفرق التقنية الراغبين في روبوت اجتماعات وواجهة نسخ بترخيص متساهل على خوادمهم. قبل الاجتماعات الحقيقية اربط التعرف على الكلام الخاص بك، وحدّد طريقة إبلاغ المشاركين، وقيّد شبكة الوكلاء. وللملاحظات الشخصية يكون التطبيق المكتبي أبسط."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[README](https://github.com/Vexa-ai/vexa), [troubleshooting](https://docs.vexa.ai/troubleshooting), [deployment](https://docs.vexa.ai/deployment)، قُرئت في 1 يناير 2027.",
          "[مستودع Vexa](https://github.com/Vexa-ai/vexa): README ووحدة النسخ والإصدارات، قُرئت في 25 ديسمبر 2026.",
          "[مراجعة البنية](https://docs.vexa.ai/architecture/evaluation) و[الأمان](https://docs.vexa.ai/security-compliance) و[النشر](https://docs.vexa.ai/deployment)، قُرئت في 25 ديسمبر 2026.",
          "[صفحة الأمان](https://vexa.ai/security) و[الأسعار](https://vexa.ai/pricing) و[الخصوصية](https://vexa.ai/legal/privacy) و[الشروط](https://vexa.ai/legal/terms)، قُرئت في 25 ديسمبر 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Meetily Review](/ar/power-local-llm/meetily-review)",
          "[Anarlog Review](/ar/power-local-llm/anarlog-review)",
          "[TranscriptionSuite Review](/ar/power-local-llm/transcriptionsuite-review)",
          "[دليل برامج LLM المحلية](/ar/directory)"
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
    theme: "Voice, Speech & Multimodal",
    title: "Vexa 리뷰: 실시간 전사를 API로 주는 회의 봇",
    seoTitle: "Vexa 리뷰: 실시간 전사를 API로 주는 회의 봇",
    intro: "[Vexa](https://vexa.ai)는 Vexa.ai Inc.의 오픈소스 회의 봇 겸 전사 API로 Google Meet, Microsoft Teams, Zoom, Jitsi를 대상으로 하며 플랫폼마다 성숙도가 다릅니다. 이 리뷰는 Vexa 1.0(태그 v1.0.2, 2026년 12월 27일)을 대상으로 2026년 12월과 2027년 1월에 확인한 자료에 근거합니다.",
    metaDescription: "Vexa 리뷰: 화자별 실시간 전사를 API와 MCP로 제공하는 직접 호스팅 가능한 회의 봇. 설치 단계, 로컬 음성 인식, 기본 데이터 경로와 흔한 실수.",
    twitterDescription: "Vexa 리뷰: 화자별 실시간 전사를 API와 MCP로 제공하는 직접 호스팅 가능한 회의 봇. 설치 단계, 로컬 음성 인식, 기본 데이터 경로와 흔한 실수.",
    audience: "회의 봇을 직접 운영하려는 개발자와 IT 팀으로, 음성이 어디로 가고 어떤 보호 조치를 더해야 하는지 알아야 하는 분.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Vexa 리뷰",
    targetKeywords: [
      "Vexa 리뷰",
      "vexa",
      "vexa 자체 호스팅",
      "vexa 회의 봇",
      "vexa 전사 api",
      "vexa 개인정보"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**Vexa는 이름이 표시되는 봇을 Google Meet과 Microsoft Teams 회의에 보내고 화자가 표시된 전사를 직접 호스팅할 수 있는 API로 실시간 전송합니다.** **음성을 자체 인프라에 남기려면 음성 인식 서비스도 직접 운영해야 합니다.**",
    quickAnswerTop: {
      ko: {
        question: "Vexa를 자체 서버에서만 실행할 수 있습니까?",
        answer: "특징은 직접 호스팅하면 전사가 사용자의 Postgres와 객체 저장소에 저장된다는 점입니다. 문서에 따르면 자체 전사 장치나 엔드포인트와 자체 언어 모델을 지정하면 가능합니다. 빠른 시작은 호스팅 전사 토큰을 안내합니다.",
        bullets: [
          "Docker 컨테이너나 Kubernetes에서 실행됩니다.",
          "호스팅 서비스도 판매합니다.",
          "코드는 Apache 2.0입니다."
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
        label: "Vexa 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Vexa란?",
        anchor: "what-is-vexa"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "요구 사항",
        anchor: "requirements"
      },
      {
        label: "Vexa 설치 방법",
        anchor: "setup"
      },
      {
        label: "Vexa의 로컬 모델",
        anchor: "local-models"
      },
      {
        label: "출처에 나온 기능",
        anchor: "key-features"
      },
      {
        label: "Vexa 사용 예",
        anchor: "usage"
      },
      {
        label: "Vexa의 흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "적합한 사용자",
        anchor: "who-should-use"
      },
      {
        label: "확인하지 못한 것",
        anchor: "who-should-not-use"
      },
      {
        label: "경쟁 제품과 대안",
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
            text: "Vexa는 화상 회의에 참석자로 들어가 발언을 글로 바꾸는 서버 소프트웨어입니다."
          },
          {
            type: "plain-terms",
            text: "Docker로 실행하고 회의 링크를 주면 봇이 들어와 누가 무엇을 말했는지 기록합니다."
          }
        ],
        items: [
          "유지 관리: 최신 태그 v1.0.2와 최신 커밋 모두 2026년 12월 27일자입니다.",
          "범위: 회의 봇, 전사, 녹음, MCP 엔드포인트. 자체 호스팅에서는 Markdown 노트를 만드는 에이전트도 제공됩니다.",
          "라이선스: Apache 2.0.",
          "개발사: 델라웨어 법인 Vexa.ai Inc."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Vexa를 설치하거나 테스트하지 않았으며, 이 리뷰는 저장소, 문서, 웹사이트를 바탕으로 합니다. README에 따르면 현재 버전에서 Zoom 봇의 소리와 전사는 아직 표시되지 않습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vexa 설치 전에",
        content: "**기본 설정이 회의 데이터의 행선지를 정합니다.**",
        items: [
          "**음성 인식.** [아키텍처 검토 문서](https://docs.vexa.ai/architecture/evaluation)는 직접 호스팅만으로는 음성 반출이 막히지 않는다고 밝힙니다. 빠른 시작은 호스팅 토큰을 쓰며, 개발사의 [보안 페이지](https://vexa.ai/security)에 따르면 이 기본값은 Cloudflare Workers AI에서 처리됩니다.",
          "**호스팅 서비스.** [개인정보 고지](https://vexa.ai/legal/privacy)에 따르면 데이터는 미국에 저장되고, 요청에서 끄지 않으면 녹음이 켜집니다.",
          "**동의.** 개발사는 Vexa에 동의나 고지 기능이 없다고 밝힙니다. 참석자에게 알리고 법이 요구하는 동의를 받는 책임은 사용자에게 있습니다.",
          "**에이전트 네트워크.** [보안 문서](https://docs.vexa.ai/security-compliance)에 따르면 방화벽이나 클러스터로 막지 않으면 에이전트 컨테이너가 인터넷에 접속합니다.",
          "**원본 사본.** [README](https://github.com/Vexa-ai/vexa)에 따르면 봇은 소리, 자막, 화자 이벤트의 원본 사본도 객체 저장소에 보관합니다. Compose와 Lite에서는 기본으로 켜져 있고 녹음을 꺼도 저장됩니다. `meetings/shared/deploy/compose/.env`에 `VEXA_CAPTURE_SIGNAL_DEFAULT=false`를 설정하고 `make all`을 다시 실행하십시오. 기존 사본은 회의를 삭제하거나 용량 한도(50 GiB)에 이를 때까지 남습니다.",
          "**봇 브라우저.** [README](https://github.com/Vexa-ai/vexa)에 따르면 봇 브라우저는 기본적으로 자동화 흔적을 숨기며, 지정한 이름으로 참석합니다. `BOT_HIDE_AUTOMATION=false`는 일반 브라우저를 실행하며, 이 경우 Google Meet이 게스트 봇을 더 많이 거절할 수 있습니다.",
          "**대안.** 봇 없는 데스크톱 도구는 아래 표를 참고하십시오."
        ],
        note: ""
      },
      overview: {
        id: "what-is-vexa",
        title: "Vexa란?",
        content: [
          "**Vexa는 회의마다 브라우저 컨테이너를 띄워 음성을 수집하고 전사를 전송합니다.** README는 Meet과 Teams를 운영 수준으로 표시하며, Zoom 봇은 참석하지만 소리와 전사가 아직 표시되지 않고, Jitsi는 합성 음성으로만 확인했다고 합니다.",
          "자체 호스팅에서는 회의를 Markdown 노트 git 저장소로 정리하는 에이전트도 있습니다. [문서](https://docs.vexa.ai)에 따르면 호스팅 서비스는 이 에이전트를 실행하지 않습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**직접 호스팅은 명령줄 설치이며, 호스팅 서비스는 계정과 API 키만 필요합니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
          {
            "항목": "직접 호스팅",
            "내용": "[저장소](https://github.com/Vexa-ai/vexa)를 태그 v1.0.2로 복제한 뒤 `make all` 실행"
          },
          {
            "항목": "단일 컨테이너",
            "내용": "README에 설명된 `make lite`"
          },
          {
            "항목": "호스팅 요금",
            "내용": "[요금](https://vexa.ai/pricing): 좌석당 월 $12, 또는 봇 시간당 $0.30에 전사 $0.20 추가"
          },
          {
            "항목": "웹사이트",
            "내용": "[vexa.ai](https://vexa.ai)"
          },
          {
            "항목": "문서",
            "내용": "[docs.vexa.ai](https://docs.vexa.ai)"
          },
          {
            "항목": "개인정보",
            "내용": "[vexa.ai/legal/privacy](https://vexa.ai/legal/privacy)"
          }
        ],
        note: "요금 페이지는 직접 호스팅에 라이선스 비용이 없다고 안내합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사항",
        content: [
          "**Docker 26 이상이 필요하고, 텍스트를 얻으려면 전사 서비스가 있어야 합니다.**"
        ],
        columns: [
          "요건",
          "출처 설명"
        ],
        rows: [
          {
            "요건": "소프트웨어",
            "출처 설명": "make, git, Docker Engine 26 이상"
          },
          {
            "요건": "운영체제",
            "출처 설명": "운영용은 Ubuntu 24.04, 시험용은 Docker Desktop을 쓰는 Mac"
          },
          {
            "요건": "Apple Silicon",
            "출처 설명": "실험 단계: ARM 릴리스 검증은 통화에 참석하지 않으며 봇 이미지는 amd64 전용"
          },
          {
            "요건": "전사",
            "출처 설명": "별도 장치. 기본은 GPU이며 CPU용 compose 파일 있음"
          },
          {
            "요건": "에이전트 모델",
            "출처 설명": "Anthropic 또는 호환 게이트웨이를 통한 자체 모델"
          },
          {
            "요건": "음성 인식 모델",
            "출처 설명": "large-v3-turbo(int8) VRAM 약 2.1GB([예시 설정](https://github.com/Vexa-ai/vexa/blob/v1.0.2/meetings/transcription/deploy/.env.example))"
          },
          {
            "요건": "소스에서 빌드",
            "출처 설명": "vCPU 8개, RAM 16GB(`make all`에는 불필요)"
          }
        ],
        note: "확인한 페이지에는 전체 스택 실행의 최소 RAM이 나오지 않습니다."
      },
      setup: {
        id: "setup",
        title: "Vexa 설치 방법",
        content: "**Docker가 있는 한 대에서 전체 스택을 실행하며, 음성 인식은 먼저 정해야 하는 별도 서비스입니다.**",
        numberedItems: [
          "Docker Engine 26 이상과 git, make, curl, openssl, python3를 설치합니다. 운영 대상은 Ubuntu 24.04입니다.",
          "`git clone --branch v1.0.2 https://github.com/Vexa-ai/vexa.git && cd vexa`를 실행합니다.",
          "`make all`을 실행하면 이미지를 받고 API 키와 URL을 표시합니다.",
          "자체 장치나 호스팅 토큰에 맞게 `TRANSCRIPTION_SERVICE_URL`과 `TRANSCRIPTION_SERVICE_TOKEN`을 설정합니다.",
          "`http://localhost:13000`을 열고 `make -C meetings/shared/deploy/compose signin-link EMAIL=you@example.com`으로 로그인 링크를 만듭니다.",
          "회의 링크를 붙여 넣고 주최자에게 요청이 뜨면 봇을 승인합니다."
        ],
        note: "출처: [배포 안내](https://docs.vexa.ai/deployment)."
      },
      localModels: {
        id: "local-models",
        title: "Vexa의 로컬 모델",
        content: "**포함된 faster-whisper 장치를 쓰면 음성 인식을 전부 자체 하드웨어에서 실행할 수 있습니다.**",
        items: [
          "GPU에서는 `meetings/transcription/deploy`에서 `docker compose up -d --build`를 실행합니다([장치 안내](https://github.com/Vexa-ai/vexa/tree/v1.0.2/meetings/transcription/deploy)).",
          "GPU가 없으면 `MODEL_SIZE=small` 이하로 설정한 뒤 `docker-compose.cpu.yml`을 사용합니다. large-v3-turbo는 CPU에서 너무 느리다고 합니다.",
          "OpenAI 호환 전사 엔드포인트도 사용할 수 있습니다.",
          "에이전트는 Anthropic 또는 호환 게이트웨이를 통한 자체 모델을 씁니다."
        ]
      },
      features: {
        id: "key-features",
        title: "출처에 나온 기능",
        content: [
          "**다음은 프로젝트가 설명하는 기능입니다.**"
        ],
        items: [
          "**화자 구분 실시간 전사.** 프로젝트에 따르면 발언이 심하게 겹치면 약 4~7%의 줄에서 화자 이름이 비어 있을 수 있습니다.",
          "**REST API와 MCP 엔드포인트**로 스크립트와 AI 클라이언트 연동.",
          "**캘린더 동기화**로 예정된 회의에 봇 참석.",
          "**녹음**은 자체 S3 호환 저장소에 보관."
        ]
      },
      usage: {
        id: "usage",
        title: "Vexa 사용 예",
        content: "**같은 작업을 대시보드, REST, MCP에서 할 수 있습니다.**",
        items: [
          "봇 보내기: `platform`, `native_meeting_id`, `bot_name`으로 `POST /bots`.",
          "실시간 전사 읽기: `GET /transcripts/{platform}/{native_meeting_id}`.",
          "전사 없이 음성만 수집: `\"transcribe_enabled\": false` 추가.",
          "AI 클라이언트를 `/mcp`의 MCP 엔드포인트에 연결."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Vexa의 흔한 실수",
        content: "**대부분 문제 해결 안내에 있는 내용입니다.**",
        items: [
          "참가 URL 전체를 넘기기: `native_meeting_id`는 URL 안의 코드만입니다.",
          "음성 서비스 미설정: `POST /bots`가 503을 반환합니다.",
          "음성 서비스 주소에 `localhost` 사용: 컨테이너 안에서는 컨테이너 자신을 가리킵니다.",
          "Teams 봇 이름에 괄호나 콜론을 넣으면 Teams가 거절합니다.",
          "Meet나 Teams 대기실에서 봇 승인을 잊기."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "적합한 사용자",
        items: [
          "**개발자**: 자사 제품에 회의 전사를 넣으려는 경우.",
          "**IT 팀**: 녹음을 회사 서버에 두어야 하는 경우.",
          "**부적합**: 서버 작업 없이 회의록만 원하는 분."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "운영 전에 확인할 것",
        items: [
          "**정확도와 지연 시간.** 자신의 통화에서 측정하십시오. 프로젝트는 화자 이름이 비어 있을 수 있다고 밝힙니다.",
          "**오프라인 운영.** 개발사는 연결이 끊긴 네트워크에서 설치를 실행해 본 적이 없다고 밝힙니다.",
          "**보안.** 외부 감사나 공개된 침투 테스트가 제시되지 않았고, 저장 전사본 암호화는 계획 단계로 아직 제공되지 않습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        rows: [
          {
            "앱": "[Meetily](/power-local-llm/meetily-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / MIT",
            "핵심 차이": "봇 없이 로컬 녹음하는 데스크톱 앱"
          },
          {
            "앱": "[Anarlog](/power-local-llm/anarlog-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / MIT",
            "핵심 차이": "봇 없는 회의 노트"
          },
          {
            "앱": "[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "핵심 차이": "화자 라벨이 있는 로컬 음성 인식"
          }
        ],
        note: "조건은 각 프로젝트 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "봇이 몰래 참석합니까?",
            a: "개발사에 따르면 그렇지 않습니다. 지정한 이름의 참석자로 들어가며, Teams나 Meet 주최자의 승인이 필요할 수 있습니다."
          },
          {
            q: "어떤 회의 플랫폼을 지원합니까?",
            a: "Google Meet과 Microsoft Teams가 운영 수준입니다. Zoom 봇은 참석하지만 현재 버전에서 소리와 전사가 아직 표시되지 않습니다. Jitsi 전사는 합성 음성으로만 확인되었습니다."
          },
          {
            q: "GPU가 필요합니까?",
            a: "본체에는 필요 없습니다. 별도 전사 장치는 GPU용이며 저장소에 CPU 버전도 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "관대한 라이선스의 회의 봇과 전사 API를 자체 서버에 두려는 개발자와 IT 팀에 맞습니다. 실제 회의 전에 자체 음성 인식을 연결하고, 참석자 고지 방법을 정하고, 에이전트의 네트워크를 제한하십시오. 개인 회의록만 필요하면 데스크톱 앱이 더 간단합니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[README](https://github.com/Vexa-ai/vexa), [troubleshooting](https://docs.vexa.ai/troubleshooting), [deployment](https://docs.vexa.ai/deployment), 2027년 1월 1일 확인.",
          "[Vexa 저장소](https://github.com/Vexa-ai/vexa): README, 전사 장치, 릴리스 (2026년 12월 25일 확인).",
          "[아키텍처 검토](https://docs.vexa.ai/architecture/evaluation), [보안 문서](https://docs.vexa.ai/security-compliance), [배포 문서](https://docs.vexa.ai/deployment) (2026년 12월 25일 확인).",
          "[보안 페이지](https://vexa.ai/security), [요금](https://vexa.ai/pricing), [개인정보](https://vexa.ai/legal/privacy), [약관](https://vexa.ai/legal/terms) (2026년 12월 25일 확인)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Meetily Review](/ko/power-local-llm/meetily-review)",
          "[Anarlog Review](/ko/power-local-llm/anarlog-review)",
          "[TranscriptionSuite Review](/ko/power-local-llm/transcriptionsuite-review)",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
