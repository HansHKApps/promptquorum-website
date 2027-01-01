// Riffado review. Sources read 2026-12-25 (repository, docs, issues, website). Not hands-on tested.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://github.com/riffado/riffado",
    nugget: {
      angle: "free in-browser transcription of Plaud recordings",
      fact: "Riffado is an open-source app that syncs Plaud recordings to your own server and can transcribe them in the browser with Whisper without an API key.",
      sourceUrl: "https://github.com/riffado/riffado",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Riffado Review: Self-Hosted Transcripts for Plaud",
    seoTitle: "Riffado Review: Self-Hosted Transcripts for Plaud",
    intro: "[Riffado](https://riffado.com) is an open-source companion app for Plaud voice recorders: it pulls your recordings from Plaud’s cloud and transcribes them with a model you choose. Version 0.7.1 was published on 21 November 2026; the latest upstream commit is dated 31 December 2026. This review draws on the project repository and website, checked on 1 January 2027.",
    metaDescription: "Riffado moves Plaud recordings onto your own server and transcribes them for free in your browser with Whisper, or with Ollama, LM Studio or a cloud API.",
    twitterDescription: "Riffado moves Plaud recordings onto your own server and transcribes them for free in your browser with Whisper, or with Ollama, LM Studio or a cloud API.",
    audience: "Plaud Note owners who want transcripts on a server they control and are comfortable running Docker.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "riffado review",
    targetKeywords: [
      "riffado review",
      "riffado",
      "openplaud",
      "plaud self-hosted transcription",
      "plaud ollama",
      "plaud alternative transcription",
      "riffado docker"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Riffado, formerly OpenPlaud, moves Plaud recordings onto your own server and can transcribe them for free with Whisper in your browser.** **For the Ollama route, note the [open user report](https://github.com/riffado/riffado/issues/377) that Ollama rejected the Ogg audio Riffado sent.**",
    quickAnswerTop: {
      en: {
        question: "What is Riffado?",
        answer: "An AGPL-3.0 app that syncs Plaud recordings and transcribes them in the browser, on a local model server or with a cloud provider.",
        bullets: [
          "Supports Plaud Note, Note Pro and NotePin only.",
          "Self-hosting needs Docker and a Plaud account.",
          "Transcription can run in the browser for free.",
          "Not affiliated with Plaud Inc."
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
        label: "Before You Install Riffado",
        anchor: "before-you-install"
      },
      {
        label: "What Is Riffado?",
        anchor: "what-is-riffado"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Riffado",
        anchor: "setup"
      },
      {
        label: "System Requirements",
        anchor: "hardware"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Features",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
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
            text: "Riffado is a web app that collects the recordings from a Plaud recorder and turns them into searchable transcripts and summaries."
          },
          {
            type: "plain-terms",
            text: "Your recorder uploads to Plaud as before; Riffado downloads the audio and transcribes it with the engine you select."
          }
        ],
        items: [
          "Maintenance: version 0.7.1 of 21 November 2026, latest commit 31 December 2026.",
          "Interface: a web app, self-hosted with Docker Compose or used as the maker’s hosted service.",
          "Local options: Whisper in the browser, Ollama or LM Studio.",
          "Speaker labels: only through ElevenLabs or one OpenAI model, both cloud services.",
          "Operator of the hosted service: PERIER sp. z o.o. in Poland."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the repository, its documentation, two open issues and the website. PromptQuorum has not run Riffado, so transcript quality is not assessed."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Riffado",
        content: "**Check your recorder, your sign-in method and your transcription route before installing.**",
        items: [
          "Devices: Plaud Note, Note Pro and NotePin. Other recorders are not supported.",
          "Sign-in: if you registered with Google or Apple, the email code returns no recordings. The [connection guide](https://github.com/riffado/riffado/blob/main/content/docs/guides/connect-plaud-account.mdx) names the Riffado Connector browser extension or a pasted token, which lasts 24 hours.",
          "Known problem: an [open user report](https://github.com/riffado/riffado/issues/377) on v0.7.1 says Ollama answered with a 400 error on the Ogg file, while the same audio worked after conversion to WAV or MP3. A [second open report](https://github.com/riffado/riffado/issues/373) says email-code connections on some Plaud 4.0 accounts import nothing.",
          "Legal: recording-consent laws differ between places, and Plaud’s terms of service still apply to your account. Both are your responsibility.",
          "Alternatives: [Vibe](/power-local-llm/vibe-transcribe-review) if you only have audio files to transcribe on one computer."
        ]
      },
      overview: {
        id: "what-is-riffado",
        title: "What Is Riffado?",
        content: [
          "**Riffado is the software layer after the recorder.** It signs in to your Plaud account, downloads new recordings on a schedule and stores audio and transcripts on your disk or an S3-compatible bucket.",
          "The project was renamed from OpenPlaud in May 2026. The source is on [GitHub](https://github.com/riffado/riffado)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**You can run it yourself or pay the maker to host it.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Self-host",
            "How to get it": "`curl -fsSL https://riffado.com/install.sh | sh` on Linux or macOS with Docker, then open `http://localhost:3000`"
          },
          {
            Option: "Version",
            "How to get it": "0.7.1; latest commit 31 December 2026"
          },
          {
            Option: "Release notes",
            "How to get it": "[v0.7.1 on GitHub](https://github.com/riffado/riffado/releases/tag/v0.7.1)"
          },
          {
            Option: "Website",
            "How to get it": "[riffado.com](https://riffado.com)"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub](https://github.com/riffado/riffado)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "Hosted service only; policy text in the repository"
          },
          {
            Option: "Price",
            "How to get it": "Self-host free; hosted plan $5 per month as a limited founding offer, $90 per year billed annually, 14-day trial"
          }
        ],
        note: "Prices as shown on riffado.com on 25 December 2026; the site shows $9 as the regular monthly price. Read the install script before piping it into a shell."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Riffado",
        content: [
          "**The order follows the [README quick start](https://github.com/riffado/riffado#quick-start).**"
        ],
        numberedItems: [
          "Install Docker with Docker Compose and have your Plaud account ready.",
          "Run the one-line installer after reading it, or download `docker-compose.yml` and `env.example` from the latest release and set your own secrets.",
          "Start the stack and open `http://localhost:3000/register`.",
          "Connect Plaud: Sign in with Plaud through the Riffado Connector, an email code, or a pasted token.",
          "Under Settings, add a transcription provider, or use Transcribe in browser.",
          "Try one short recording before syncing everything into your routine."
        ]
      },
      hardware: {
        id: "hardware",
        title: "System Requirements",
        items: [
          "A machine with Docker and Docker Compose; the one-line installer is for Linux and macOS.",
          "A Plaud Note, Note Pro or NotePin and a Plaud account.",
          "No minimum memory or graphics figure was found for the app; a local model server sets its own needs."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        items: [
          "**In the browser:** Whisper tiny, base or small, without an API key, for files up to 150 MiB.",
          "**Ollama or LM Studio:** from inside Docker use `http://host.docker.internal:<port>` on Mac or Windows, per the [provider guide](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx).",
          "Neither local server is offered on the hosted service."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**The README, documentation and changelog list these features.**"
        ],
        items: [
          "**Sync.** Scheduled download of recordings with browser and email notifications.",
          "**Transcription.** Any OpenAI-compatible endpoint, ElevenLabs Scribe, or Whisper in the browser (tiny, base or small models).",
          "**Summaries.** Preset and custom prompts, with optional automatic summaries after transcription.",
          "**Storage.** Local filesystem or S3-compatible services.",
          "**Export.** JSON, TXT, SRT and VTT, plus a full backup archive.",
          "**Automation.** A read-only API and signed webhooks."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Automatic sync.** New recordings arrive on a schedule with a notification.",
          "**Subtitles.** Export a transcript as SRT or VTT.",
          "**Your own storage.** Keep audio in a local folder or an S3-compatible bucket.",
          "**Automation.** Send signed webhooks to your own scripts."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Recordings reach Riffado through Plaud’s cloud, so a self-hosted setup does not remove Plaud from the chain.** With Ollama or LM Studio on the same machine, the maker’s [provider guide](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx) says transcription and summaries stay on your hardware; a cloud provider receives the audio or text in readable form.",
          "The [encryption notes](https://github.com/riffado/riffado/blob/main/content/docs/reference/encryption-at-rest.mdx) say tokens, keys and transcripts are encrypted in the database, but audio files are not encrypted by the app. Browser transcription downloads its Whisper model from Hugging Face on first use.",
          "The website says self-hosting has no telemetry, and the policy for the hosted service names cookieless usage analytics."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Using the email code with a Google or Apple Plaud account.** It can appear to work and return no recordings.",
          "**Pointing Docker at `localhost` for Ollama.** That is the container itself.",
          "**Building from `main`.** The README says to deploy tagged releases.",
          "**Relying on a pasted token.** It lasts 24 hours."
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
            App: "[Vibe](/power-local-llm/vibe-transcribe-review)",
            Platforms: "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Desktop app that transcribes files on the computer, no recorder account needed"
          },
          {
            App: "[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)",
            Platforms: "Windows, macOS, Linux",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Local speech-to-text with speaker diarization and an audio notebook"
          },
          {
            App: "[Meetily](/power-local-llm/meetily-review)",
            Platforms: "Windows, macOS, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "Meeting assistant that records on the computer and summarizes with Ollama"
          },
          {
            App: "[Buzz](/power-local-llm/buzz-captions-review)",
            Platforms: "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Desktop app for transcripts and subtitles from files"
          }
        ],
        note: "Price, license and platforms are taken from each tool’s directory entry; check the project page before choosing."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does Riffado need a Plaud account?",
            a: "Yes, the README lists one as a requirement, because recordings are synced from Plaud’s cloud."
          },
          {
            q: "Can Riffado transcribe without an API key?",
            a: "Yes. It can run Whisper in the browser. The code limits that route to files of up to 150 MiB."
          },
          {
            q: "Is Riffado an official Plaud product?",
            a: "No. The README states it is not affiliated with, endorsed by or sponsored by Plaud Inc."
          },
          {
            q: "Can I move from the hosted service to my own server?",
            a: "The maker says both run the same source and that a full-archive export works in both directions."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Riffado fits Plaud owners who want to keep transcripts on their own hardware and can maintain a Docker stack. It does not replace the Plaud account, and the route through Ollama has an open format report. Try browser transcription or your chosen local server on a short recording first."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Riffado repository](https://github.com/riffado/riffado) — README, checked 25 December 2026.",
          "[Release v0.7.1](https://github.com/riffado/riffado/releases/tag/v0.7.1) — published 21 November 2026.",
          "[AI providers guide](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx) — provider presets and data sent.",
          "[Connection guide](https://github.com/riffado/riffado/blob/main/content/docs/guides/connect-plaud-account.mdx) — sign-in limits.",
          "[Encryption at rest](https://github.com/riffado/riffado/blob/main/content/docs/reference/encryption-at-rest.mdx) — what is and is not encrypted.",
          "[Issue 377](https://github.com/riffado/riffado/issues/377) — open user report on Ollama and Ogg audio.",
          "[Issue 373](https://github.com/riffado/riffado/issues/373) — open user report on Plaud 4.0 accounts.",
          "[Legal constants](https://github.com/riffado/riffado/blob/main/src/lib/legal/constants.ts) — operator of the hosted service.",
          "[riffado.com](https://riffado.com) — plans and prices."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Vibe Review](/power-local-llm/vibe-transcribe-review) — file transcription on your own computer.",
          "[TranscriptionSuite Review](/power-local-llm/transcriptionsuite-review) — local transcription with speaker labels.",
          "[Meetily Review](/power-local-llm/meetily-review) — a local meeting assistant.",
          "[Buzz Review](/power-local-llm/buzz-captions-review) — offline transcripts and subtitles.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Riffado Review: Self-Hosted Transcripts for Plaud",
      description: "Riffado moves Plaud recordings onto your own server and transcribes them for free in your browser with Whisper, or with Ollama, LM Studio or a cloud API.",
      url: "https://www.promptquorum.com/power-local-llm/riffado-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      about: [
        {
          "@type": "Thing",
          name: "Riffado"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/riffado-review"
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
          name: "Riffado Review",
          item: "https://www.promptquorum.com/power-local-llm/riffado-review"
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
    title: "Riffado im Check: Plaud-Aufnahmen selbst transkribieren",
    seoTitle: "Riffado im Check: Plaud-Aufnahmen selbst transkribieren",
    intro: "[Riffado](https://riffado.com) ist eine quelloffene Begleit-App für Plaud-Aufnahmegeräte: Sie holt Ihre Aufnahmen aus der Plaud-Cloud und transkribiert sie mit einem Modell Ihrer Wahl. Version 0.7.1 erschien am 21. November 2026; der letzte Commit stammt vom 31. Dezember 2026. Diese Rezension stützt sich auf Repository und Website, geprüft am 1. Januar 2027.",
    metaDescription: "Riffado holt Plaud-Aufnahmen auf Ihren Server und transkribiert sie kostenlos im Browser mit Whisper oder mit Ollama, LM Studio oder Cloud-API.",
    twitterDescription: "Riffado holt Plaud-Aufnahmen auf Ihren Server und transkribiert sie kostenlos im Browser mit Whisper oder mit Ollama, LM Studio oder Cloud-API.",
    audience: "Besitzer eines Plaud Note, die Transkripte auf einem eigenen Server wollen und mit Docker zurechtkommen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "riffado test",
    targetKeywords: [
      "riffado test",
      "riffado",
      "openplaud",
      "plaud selbst hosten",
      "plaud ollama",
      "plaud transkription alternative",
      "riffado docker"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Riffado, früher OpenPlaud, holt Plaud-Aufnahmen auf Ihren eigenen Server und kann sie kostenlos mit Whisper im Browser transkribieren.** **Beim Weg über Ollama beachten Sie den [offenen Nutzerbericht](https://github.com/riffado/riffado/issues/377) dazu, dass Ollama das von Riffado gesendete Ogg-Audio abgelehnt hat.**",
    quickAnswerTop: {
      de: {
        question: "Was ist Riffado?",
        answer: "Eine App unter AGPL-3.0, die Plaud-Aufnahmen synchronisiert und sie im Browser, auf einem lokalen Modellserver oder bei einem Cloud-Anbieter transkribiert.",
        bullets: [
          "Unterstützt nur Plaud Note, Note Pro und NotePin.",
          "Selbsthosting braucht Docker und ein Plaud-Konto.",
          "Transkription im Browser ist kostenlos möglich.",
          "Keine Verbindung zu Plaud Inc."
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
        label: "Vor der Installation von Riffado",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Riffado?",
        anchor: "what-is-riffado"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Riffado einrichten",
        anchor: "setup"
      },
      {
        label: "Systemanforderungen",
        anchor: "hardware"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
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
            text: "Riffado ist eine Web-App, die die Aufnahmen eines Plaud-Rekorders sammelt und daraus durchsuchbare Transkripte und Zusammenfassungen macht."
          },
          {
            type: "plain-terms",
            text: "Ihr Rekorder lädt wie bisher zu Plaud hoch; Riffado holt die Audiodateien ab und transkribiert sie mit dem gewählten Verfahren."
          }
        ],
        items: [
          "Pflege: Version 0.7.1 vom 21. November 2026, letzter Commit am 31. Dezember 2026.",
          "Oberfläche: eine Web-App, selbst gehostet mit Docker Compose oder als Hosting-Dienst des Herstellers.",
          "Lokale Wege: Whisper im Browser, Ollama oder LM Studio.",
          "Sprecherkennzeichnung: nur über ElevenLabs oder ein OpenAI-Modell, beides Cloud-Dienste.",
          "Betreiber des Hosting-Dienstes: PERIER sp. z o.o. in Polen."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage: Repository, Dokumentation, zwei offene Fehlerberichte und Website. PromptQuorum hat Riffado nicht ausgeführt; die Qualität der Transkripte ist nicht bewertet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Riffado",
        content: "**Prüfen Sie vor der Installation Rekorder, Anmeldeart und Transkriptionsweg.**",
        items: [
          "Geräte: Plaud Note, Note Pro und NotePin. Andere Rekorder werden nicht unterstützt.",
          "Anmeldung: Bei Registrierung über Google oder Apple liefert der E-Mail-Code keine Aufnahmen. Die [Anleitung zur Verbindung](https://github.com/riffado/riffado/blob/main/content/docs/guides/connect-plaud-account.mdx) nennt die Browser-Erweiterung Riffado Connector oder ein eingefügtes Token, das 24 Stunden gilt.",
          "Bekanntes Problem: Ein [offener Nutzerbericht](https://github.com/riffado/riffado/issues/377) zu v0.7.1 schildert, dass Ollama die Ogg-Datei mit Fehler 400 ablehnte, nach Umwandlung in WAV oder MP3 aber verarbeitete. Ein [zweiter offener Bericht](https://github.com/riffado/riffado/issues/373) sagt, dass Verbindungen per E-Mail-Code bei manchen Plaud-4.0-Konten nichts importieren.",
          "Rechtliches: Die Regeln zur Einwilligung in Aufnahmen unterscheiden sich je nach Land, und die Nutzungsbedingungen von Plaud gelten weiter. Beides liegt in Ihrer Verantwortung.",
          "Alternative: [Vibe](/de/power-local-llm/vibe-transcribe-review), wenn Sie nur Audiodateien auf einem Rechner transkribieren wollen."
        ]
      },
      overview: {
        id: "what-is-riffado",
        title: "Was ist Riffado?",
        content: [
          "**Riffado ist die Softwareschicht hinter dem Rekorder.** Es meldet sich bei Ihrem Plaud-Konto an, lädt neue Aufnahmen nach Zeitplan herunter und speichert Audio und Transkripte auf Ihrem Datenträger oder in einem S3-kompatiblen Speicher.",
          "Das Projekt hieß bis Mai 2026 OpenPlaud. Der Quellcode liegt auf [GitHub](https://github.com/riffado/riffado)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Sie können es selbst betreiben oder den Hersteller für das Hosting bezahlen.**"
        ],
        columns: [
          "Option",
          "So bekommen Sie es"
        ],
        rows: [
          {
            Option: "Selbst hosten",
            "So bekommen Sie es": "`curl -fsSL https://riffado.com/install.sh | sh` unter Linux oder macOS mit Docker, dann `http://localhost:3000` öffnen"
          },
          {
            Option: "Version",
            "So bekommen Sie es": "0.7.1; letzter Commit 31. Dezember 2026"
          },
          {
            Option: "Versionshinweise",
            "So bekommen Sie es": "[v0.7.1 auf GitHub](https://github.com/riffado/riffado/releases/tag/v0.7.1)"
          },
          {
            Option: "Website",
            "So bekommen Sie es": "[riffado.com](https://riffado.com)"
          },
          {
            Option: "Quellcode",
            "So bekommen Sie es": "[GitHub](https://github.com/riffado/riffado)"
          },
          {
            Option: "Datenschutzerklärung",
            "So bekommen Sie es": "Nur für den Hosting-Dienst; Text im Repository"
          },
          {
            Option: "Preis",
            "So bekommen Sie es": "Selbsthosting kostenlos; Hosting für $5 pro Monat als begrenztes Gründerangebot, $90 pro Jahr bei jährlicher Zahlung, 14 Tage Test"
          }
        ],
        note: "Preise laut riffado.com am 25. Dezember 2026; als regulärer Monatspreis werden $9 genannt. Preise in US-Dollar; die Preise in Deutschland können abweichen. Lesen Sie das Installationsskript, bevor Sie es an eine Shell übergeben."
      },
      setup: {
        id: "setup",
        title: "Riffado einrichten",
        content: [
          "**Die Reihenfolge folgt dem [Schnellstart im README](https://github.com/riffado/riffado#quick-start).**"
        ],
        numberedItems: [
          "Docker mit Docker Compose installieren und das Plaud-Konto bereithalten.",
          "Das Installationsskript nach dem Lesen ausführen oder `docker-compose.yml` und `env.example` aus dem neuesten Release laden und eigene Geheimnisse setzen.",
          "Den Stack starten und `http://localhost:3000/register` öffnen.",
          "Plaud verbinden: Sign in with Plaud über den Riffado Connector, E-Mail-Code oder eingefügtes Token.",
          "In den Einstellungen einen Transkriptionsanbieter hinzufügen oder im Browser transkribieren.",
          "Erst eine kurze Aufnahme testen, bevor Sie alles einplanen."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Systemanforderungen",
        items: [
          "Ein Rechner mit Docker und Docker Compose; der Einzeiler ist für Linux und macOS.",
          "Plaud Note, Note Pro oder NotePin und ein Plaud-Konto.",
          "Eine Mindestangabe für Speicher oder Grafik fand sich für die App nicht; ein lokaler Modellserver hat eigene Anforderungen."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        items: [
          "**Im Browser:** Whisper tiny, base oder small ohne API-Schlüssel, für Dateien bis 150 MiB.",
          "**Ollama oder LM Studio:** aus Docker heraus auf Mac oder Windows `http://host.docker.internal:<port>` nutzen, laut [Anbieteranleitung](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx).",
          "Beim gehosteten Dienst stehen beide lokalen Server nicht zur Wahl."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**README, Dokumentation und Changelog nennen diese Funktionen.**"
        ],
        items: [
          "**Synchronisation.** Geplanter Abruf der Aufnahmen mit Benachrichtigungen im Browser und per E-Mail.",
          "**Transkription.** Jeder OpenAI-kompatible Endpunkt, ElevenLabs Scribe oder Whisper im Browser (Modelle tiny, base oder small).",
          "**Zusammenfassungen.** Vorlagen und eigene Prompts, auf Wunsch automatisch nach der Transkription.",
          "**Speicher.** Lokales Dateisystem oder S3-kompatible Dienste.",
          "**Export.** JSON, TXT, SRT und VTT sowie ein vollständiges Backup-Archiv.",
          "**Automatisierung.** Eine nur lesende API und signierte Webhooks."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Automatische Synchronisation.** Neue Aufnahmen kommen nach Zeitplan mit Benachrichtigung an.",
          "**Untertitel.** Transkript als SRT oder VTT exportieren.",
          "**Eigener Speicher.** Audio in einem lokalen Ordner oder S3-kompatiblen Bucket halten.",
          "**Automatisierung.** Signierte Webhooks an eigene Skripte senden."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Die Aufnahmen gelangen über die Plaud-Cloud zu Riffado; auch beim Selbsthosting bleibt Plaud also Teil der Kette.** Mit Ollama oder LM Studio auf demselben Rechner bleiben Transkription und Zusammenfassung laut [Anbieter-Anleitung](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx) auf Ihrer Hardware; ein Cloud-Anbieter erhält Audio oder Text in lesbarer Form.",
          "Laut den [Angaben zur Verschlüsselung](https://github.com/riffado/riffado/blob/main/content/docs/reference/encryption-at-rest.mdx) werden Token, Schlüssel und Transkripte in der Datenbank verschlüsselt, Audiodateien verschlüsselt die App jedoch nicht. Die Transkription im Browser lädt beim ersten Mal das Whisper-Modell von Hugging Face.",
          "Die Website gibt an, dass beim Selbsthosting keine Telemetrie anfällt; die Erklärung für den Hosting-Dienst nennt eine Nutzungsanalyse ohne Cookies."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**E-Mail-Code bei Plaud-Konto über Google oder Apple.** Das scheint zu klappen und liefert keine Aufnahmen.",
          "**In Docker `localhost` für Ollama eintragen.** Das ist der Container selbst.",
          "**Aus `main` bauen.** Laut README getaggte Releases ausrollen.",
          "**Auf ein eingefügtes Token setzen.** Es gilt 24 Stunden."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Vibe](/de/power-local-llm/vibe-transcribe-review)",
            Plattformen: "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Desktop-App, die Dateien auf dem Rechner transkribiert, ohne Rekorderkonto"
          },
          {
            App: "[TranscriptionSuite](/de/power-local-llm/transcriptionsuite-review)",
            Plattformen: "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wichtigster Unterschied": "Lokale Spracherkennung mit Sprechertrennung und Audio-Notizbuch"
          },
          {
            App: "[Meetily](/de/power-local-llm/meetily-review)",
            Plattformen: "Windows, macOS, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "Meeting-Assistent, der am Rechner aufnimmt und mit Ollama zusammenfasst"
          },
          {
            App: "[Buzz](/de/power-local-llm/buzz-captions-review)",
            Plattformen: "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Desktop-App für Transkripte und Untertitel aus Dateien"
          }
        ],
        note: "Preis, Lizenz und Plattformen stammen aus dem Verzeichniseintrag des jeweiligen Werkzeugs; prüfen Sie vor der Wahl die Projektseite."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Braucht Riffado ein Plaud-Konto?",
            a: "Ja, das README nennt es als Voraussetzung, weil die Aufnahmen aus der Plaud-Cloud synchronisiert werden."
          },
          {
            q: "Kann Riffado ohne API-Schlüssel transkribieren?",
            a: "Ja, mit Whisper im Browser. Der Code begrenzt diesen Weg auf Dateien bis 150 MiB."
          },
          {
            q: "Ist Riffado ein offizielles Plaud-Produkt?",
            a: "Nein. Laut README besteht weder eine Verbindung zu Plaud Inc. noch eine Billigung oder Förderung durch das Unternehmen."
          },
          {
            q: "Kann ich vom Hosting-Dienst auf meinen Server umziehen?",
            a: "Laut Hersteller laufen beide mit demselben Quellcode, und ein vollständiger Archivexport funktioniert in beide Richtungen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Riffado passt zu Plaud-Besitzern, die Transkripte auf eigener Hardware halten wollen und einen Docker-Stack pflegen können. Das Plaud-Konto ersetzt es nicht, und zum Weg über Ollama gibt es einen offenen Formatbericht. Testen Sie zuerst die Transkription im Browser oder Ihren lokalen Server mit einer kurzen Aufnahme."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Riffado-Repository](https://github.com/riffado/riffado) — README, geprüft am 25. Dezember 2026.",
          "[Version 0.7.1](https://github.com/riffado/riffado/releases/tag/v0.7.1) — veröffentlicht am 21. November 2026.",
          "[Anbieter-Anleitung](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx) — Voreinstellungen und übertragene Daten.",
          "[Anleitung zur Verbindung](https://github.com/riffado/riffado/blob/main/content/docs/guides/connect-plaud-account.mdx) — Grenzen der Anmeldung.",
          "[Verschlüsselung](https://github.com/riffado/riffado/blob/main/content/docs/reference/encryption-at-rest.mdx) — was verschlüsselt wird und was nicht.",
          "[Issue 377](https://github.com/riffado/riffado/issues/377) — offener Nutzerbericht zu Ollama und Ogg.",
          "[Issue 373](https://github.com/riffado/riffado/issues/373) — offener Nutzerbericht zu Plaud-4.0-Konten.",
          "[Rechtliche Angaben](https://github.com/riffado/riffado/blob/main/src/lib/legal/constants.ts) — Betreiber des Hosting-Dienstes.",
          "[riffado.com](https://riffado.com) — Tarife und Preise."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Vibe-Rezension](/de/power-local-llm/vibe-transcribe-review) — Dateien auf dem eigenen Rechner transkribieren.",
          "[TranscriptionSuite-Rezension](/de/power-local-llm/transcriptionsuite-review) — lokale Transkription mit Sprechern.",
          "[Meetily-Rezension](/de/power-local-llm/meetily-review) — ein lokaler Meeting-Assistent.",
          "[Buzz-Rezension](/de/power-local-llm/buzz-captions-review) — Transkripte und Untertitel offline.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    title: "Reseña de Riffado: transcribe tu Plaud en tu servidor",
    seoTitle: "Reseña de Riffado: transcribe tu Plaud en tu servidor",
    intro: "[Riffado](https://riffado.com) es una app complementaria de código abierto para grabadoras Plaud: recoge tus grabaciones de la nube de Plaud y las transcribe con el modelo que elijas. La versión 0.7.1 se publicó el 21 de noviembre de 2026; el último commit es del 31 de diciembre de 2026. Esta reseña se basa en el repositorio y el sitio web, revisados el 1 de enero de 2027.",
    metaDescription: "Riffado trae tus grabaciones de Plaud a tu servidor y las transcribe gratis en el navegador con Whisper, o con Ollama, LM Studio o una API en la nube.",
    twitterDescription: "Riffado trae tus grabaciones de Plaud a tu servidor y las transcribe gratis en el navegador con Whisper, o con Ollama, LM Studio o una API en la nube.",
    audience: "Propietarios de un Plaud Note que quieren las transcripciones en un servidor propio y se manejan con Docker.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "riffado reseña",
    targetKeywords: [
      "riffado reseña",
      "riffado",
      "openplaud",
      "plaud autoalojado",
      "plaud ollama",
      "alternativa transcripcion plaud",
      "riffado docker"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Riffado, antes OpenPlaud, trae tus grabaciones de Plaud a tu propio servidor y puede transcribirlas gratis con Whisper en el navegador.** **Para la vía de Ollama, ten en cuenta el [informe abierto](https://github.com/riffado/riffado/issues/377) según el cual Ollama rechazó el audio Ogg que envió Riffado.**",
    quickAnswerTop: {
      es: {
        question: "¿Qué es Riffado?",
        answer: "Una aplicación AGPL-3.0 que sincroniza las grabaciones de Plaud y las transcribe en el navegador, en un servidor de modelos local o con un proveedor en la nube.",
        bullets: [
          "Solo admite Plaud Note, Note Pro y NotePin.",
          "Para autoalojarlo hacen falta Docker y una cuenta Plaud.",
          "La transcripción en el navegador es gratuita.",
          "No está afiliado a Plaud Inc."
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
        label: "Antes de instalar Riffado",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Riffado?",
        anchor: "what-is-riffado"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Riffado",
        anchor: "setup"
      },
      {
        label: "Requisitos del sistema",
        anchor: "hardware"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Funciones",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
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
            text: "Riffado es una aplicación web que reúne las grabaciones de una grabadora Plaud y las convierte en transcripciones y resúmenes que se pueden buscar."
          },
          {
            type: "plain-terms",
            text: "La grabadora sigue subiendo a Plaud; Riffado descarga el audio y lo transcribe con el motor que selecciones."
          }
        ],
        items: [
          "Mantenimiento: versión 0.7.1 del 21 de noviembre de 2026, último commit el 31 de diciembre de 2026.",
          "Interfaz: aplicación web, autoalojada con Docker Compose o como servicio alojado del fabricante.",
          "Vías locales: Whisper en el navegador, Ollama o LM Studio.",
          "Identificación de hablantes: solo con ElevenLabs o un modelo de OpenAI, ambos en la nube.",
          "Operador del servicio alojado: PERIER sp. z o.o., en Polonia."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el repositorio, su documentación, dos incidencias abiertas y el sitio web. PromptQuorum no ha ejecutado Riffado, así que no valora la calidad de las transcripciones."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Riffado",
        content: "**Comprueba tu grabadora, tu forma de inicio de sesión y la vía de transcripción antes de instalar.**",
        items: [
          "Dispositivos: Plaud Note, Note Pro y NotePin. Otras grabadoras no son compatibles.",
          "Inicio de sesión: si te registraste con Google o Apple, el código por correo no devuelve grabaciones. La [guía de conexión](https://github.com/riffado/riffado/blob/main/content/docs/guides/connect-plaud-account.mdx) indica la extensión Riffado Connector o pegar un token, que dura 24 horas.",
          "Problema conocido: un [informe abierto](https://github.com/riffado/riffado/issues/377) sobre la v0.7.1 dice que Ollama respondió con un error 400 al archivo Ogg, mientras que el mismo audio funcionó convertido a WAV o MP3. Un [segundo informe abierto](https://github.com/riffado/riffado/issues/373) dice que en algunas cuentas Plaud 4.0 la conexión por código no importa nada.",
          "Aspecto legal: las normas sobre consentimiento para grabar varían según el lugar y los términos de servicio de Plaud siguen vigentes. Ambas cosas son responsabilidad tuya.",
          "Alternativa: [Vibe](/es/power-local-llm/vibe-transcribe-review) si solo quieres transcribir archivos de audio en un ordenador."
        ]
      },
      overview: {
        id: "what-is-riffado",
        title: "¿Qué es Riffado?",
        content: [
          "**Riffado es la capa de software posterior a la grabadora.** Inicia sesión en tu cuenta Plaud, descarga las grabaciones nuevas de forma programada y guarda audio y transcripciones en tu disco o en un almacenamiento compatible con S3.",
          "El proyecto se llamó OpenPlaud hasta mayo de 2026. El código está en [GitHub](https://github.com/riffado/riffado)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Puedes ejecutarlo tú o pagar al fabricante para que lo aloje.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Autoalojado",
            "Cómo obtenerlo": "`curl -fsSL https://riffado.com/install.sh | sh` en Linux o macOS con Docker y abrir `http://localhost:3000`"
          },
          {
            "Opción": "Versión",
            "Cómo obtenerlo": "0.7.1; último commit el 31 de diciembre de 2026"
          },
          {
            "Opción": "Notas de versión",
            "Cómo obtenerlo": "[v0.7.1 en GitHub](https://github.com/riffado/riffado/releases/tag/v0.7.1)"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[riffado.com](https://riffado.com)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/riffado/riffado)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "Solo para el servicio alojado; texto en el repositorio"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Autoalojado gratis; plan alojado de $5 al mes como oferta de lanzamiento limitada, $90 al año con pago anual, 14 días de prueba"
          }
        ],
        note: "Precios que mostraba riffado.com el 25 de diciembre de 2026; el sitio indica $9 como precio mensual normal. Los precios en tu país pueden variar según impuestos locales. Lee el script de instalación antes de pasarlo a una shell."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Riffado",
        content: [
          "**El orden sigue el [inicio rápido del README](https://github.com/riffado/riffado#quick-start).**"
        ],
        numberedItems: [
          "Instala Docker con Docker Compose y ten a mano tu cuenta de Plaud.",
          "Ejecuta el instalador de una línea después de leerlo, o descarga `docker-compose.yml` y `env.example` de la última versión y define tus propios secretos.",
          "Arranca la pila y abre `http://localhost:3000/register`.",
          "Conecta Plaud: Sign in with Plaud mediante Riffado Connector, un código por correo o un token pegado.",
          "En los ajustes añade un proveedor de transcripción, o transcribe en el navegador.",
          "Prueba primero una grabación corta antes de incorporarlo a tu rutina."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos del sistema",
        items: [
          "Un equipo con Docker y Docker Compose; el instalador de una línea es para Linux y macOS.",
          "Un Plaud Note, Note Pro o NotePin y una cuenta de Plaud.",
          "No se encontró un mínimo de memoria o gráfica para la app; un servidor de modelos local tiene sus propias necesidades."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        items: [
          "**En el navegador:** Whisper tiny, base o small, sin clave API, para archivos de hasta 150 MiB.",
          "**Ollama o LM Studio:** desde Docker en Mac o Windows usa `http://host.docker.internal:<port>`, según la [guía de proveedores](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx).",
          "El servicio alojado no ofrece ninguno de los dos servidores locales."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**El README, la documentación y el registro de cambios enumeran estas funciones.**"
        ],
        items: [
          "**Sincronización.** Descarga programada de grabaciones con avisos en el navegador y por correo.",
          "**Transcripción.** Cualquier endpoint compatible con OpenAI, ElevenLabs Scribe o Whisper en el navegador (modelos tiny, base o small).",
          "**Resúmenes.** Plantillas y prompts propios, con resumen automático opcional tras transcribir.",
          "**Almacenamiento.** Sistema de archivos local o servicios compatibles con S3.",
          "**Exportación.** JSON, TXT, SRT y VTT, además de una copia de seguridad completa.",
          "**Automatización.** Una API de solo lectura y webhooks firmados."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Sincronización automática.** Las grabaciones nuevas llegan según un horario, con aviso.",
          "**Subtítulos.** Exporta una transcripción como SRT o VTT.",
          "**Tu almacenamiento.** Guarda el audio en una carpeta local o un bucket compatible con S3.",
          "**Automatización.** Envía webhooks firmados a tus scripts."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Las grabaciones llegan a Riffado a través de la nube de Plaud, así que autoalojarlo no saca a Plaud de la cadena.** Con Ollama o LM Studio en el mismo equipo, la [guía de proveedores](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx) dice que la transcripción y los resúmenes quedan en tu hardware; un proveedor en la nube recibe el audio o el texto en forma legible.",
          "Las [notas de cifrado](https://github.com/riffado/riffado/blob/main/content/docs/reference/encryption-at-rest.mdx) indican que tokens, claves y transcripciones se cifran en la base de datos, pero la aplicación no cifra los archivos de audio. La transcripción en el navegador descarga el modelo Whisper de Hugging Face la primera vez.",
          "El sitio afirma que el autoalojamiento no tiene telemetría y la política del servicio alojado menciona analítica de uso sin cookies."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Usar el código por correo con una cuenta Plaud de Google o Apple.** Parece funcionar y no devuelve grabaciones.",
          "**Poner `localhost` para Ollama desde Docker.** Es el propio contenedor.",
          "**Compilar desde `main`.** El README pide desplegar versiones etiquetadas.",
          "**Depender de un token pegado.** Dura 24 horas."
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
            App: "[Vibe](/es/power-local-llm/vibe-transcribe-review)",
            Plataformas: "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Aplicación de escritorio que transcribe archivos en el equipo, sin cuenta de grabadora"
          },
          {
            App: "[TranscriptionSuite](/es/power-local-llm/transcriptionsuite-review)",
            Plataformas: "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia clave": "Voz a texto local con separación de hablantes y cuaderno de audio"
          },
          {
            App: "[Meetily](/es/power-local-llm/meetily-review)",
            Plataformas: "Windows, macOS, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia clave": "Asistente de reuniones que graba en el equipo y resume con Ollama"
          },
          {
            App: "[Buzz](/es/power-local-llm/buzz-captions-review)",
            Plataformas: "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Aplicación de escritorio para transcripciones y subtítulos de archivos"
          }
        ],
        note: "Precio, licencia y plataformas proceden de la ficha de cada herramienta en el directorio; revisa la página del proyecto antes de elegir."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Riffado necesita una cuenta Plaud?",
            a: "Sí, el README la exige porque las grabaciones se sincronizan desde la nube de Plaud."
          },
          {
            q: "¿Puede Riffado transcribir sin clave de API?",
            a: "Sí, con Whisper en el navegador. El código limita esta vía a archivos de hasta 150 MiB."
          },
          {
            q: "¿Riffado es un producto oficial de Plaud?",
            a: "No. El README afirma que no está afiliado, avalado ni patrocinado por Plaud Inc."
          },
          {
            q: "¿Puedo pasar del servicio alojado a mi servidor?",
            a: "El fabricante dice que ambos usan el mismo código y que la exportación completa funciona en los dos sentidos."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Riffado encaja con propietarios de Plaud que quieren guardar las transcripciones en su propio hardware y pueden mantener una pila Docker. No sustituye la cuenta Plaud y la vía con Ollama tiene un informe de formato abierto. Prueba primero la transcripción en el navegador o tu servidor local con una grabación corta."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Repositorio de Riffado](https://github.com/riffado/riffado) — README, consultado el 25 de diciembre de 2026.",
          "[Versión 0.7.1](https://github.com/riffado/riffado/releases/tag/v0.7.1) — publicada el 21 de noviembre de 2026.",
          "[Guía de proveedores](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx) — ajustes y datos enviados.",
          "[Guía de conexión](https://github.com/riffado/riffado/blob/main/content/docs/guides/connect-plaud-account.mdx) — límites de inicio de sesión.",
          "[Cifrado en reposo](https://github.com/riffado/riffado/blob/main/content/docs/reference/encryption-at-rest.mdx) — qué se cifra y qué no.",
          "[Incidencia 377](https://github.com/riffado/riffado/issues/377) — informe abierto sobre Ollama y audio Ogg.",
          "[Incidencia 373](https://github.com/riffado/riffado/issues/373) — informe abierto sobre cuentas Plaud 4.0.",
          "[Datos legales](https://github.com/riffado/riffado/blob/main/src/lib/legal/constants.ts) — operador del servicio alojado.",
          "[riffado.com](https://riffado.com) — planes y precios."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Vibe](/es/power-local-llm/vibe-transcribe-review) — transcripción de archivos en tu equipo.",
          "[Reseña de TranscriptionSuite](/es/power-local-llm/transcriptionsuite-review) — transcripción local con hablantes.",
          "[Reseña de Meetily](/es/power-local-llm/meetily-review) — un asistente de reuniones local.",
          "[Reseña de Buzz](/es/power-local-llm/buzz-captions-review) — transcripciones y subtítulos sin conexión.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    title: "Avis Riffado : transcrire son Plaud sur son serveur",
    seoTitle: "Avis Riffado : transcrire son Plaud sur son serveur",
    intro: "[Riffado](https://riffado.com) est une application compagnon open source pour les enregistreurs Plaud : elle récupère vos enregistrements dans le cloud Plaud et les transcrit avec le modèle de votre choix. La version 0.7.1 est sortie le 21 novembre 2026 ; le dernier commit date du 31 décembre 2026. Cet avis s’appuie sur le dépôt et le site, vérifiés le 1er janvier 2027.",
    metaDescription: "Riffado rapatrie vos enregistrements Plaud sur votre serveur et les transcrit gratuitement dans le navigateur avec Whisper, Ollama, LM Studio ou le cloud.",
    twitterDescription: "Riffado rapatrie vos enregistrements Plaud sur votre serveur et les transcrit gratuitement dans le navigateur avec Whisper, Ollama, LM Studio ou le cloud.",
    audience: "Les propriétaires d’un Plaud Note qui veulent leurs transcriptions sur leur propre serveur et sont à l’aise avec Docker.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis riffado",
    targetKeywords: [
      "avis riffado",
      "riffado",
      "openplaud",
      "plaud auto-hébergé",
      "plaud ollama",
      "alternative transcription plaud",
      "riffado docker"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Riffado, ex-OpenPlaud, rapatrie vos enregistrements Plaud sur votre serveur et peut les transcrire gratuitement avec Whisper dans le navigateur.** **Pour la voie Ollama, notez le [signalement ouvert](https://github.com/riffado/riffado/issues/377) selon lequel Ollama a rejeté l’audio Ogg envoyé par Riffado.**",
    quickAnswerTop: {
      fr: {
        question: "Qu’est-ce que Riffado ?",
        answer: "Une application AGPL-3.0 qui synchronise les enregistrements Plaud et les transcrit dans le navigateur, sur un serveur de modèles local ou chez un fournisseur cloud.",
        bullets: [
          "Compatible uniquement avec Plaud Note, Note Pro et NotePin.",
          "L’auto-hébergement demande Docker et un compte Plaud.",
          "La transcription dans le navigateur est gratuite.",
          "Aucune affiliation avec Plaud Inc."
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
        label: "Avant d’installer Riffado",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Riffado ?",
        anchor: "what-is-riffado"
      },
      {
        label: "Se le procurer",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer Riffado",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "hardware"
      },
      {
        label: "Modèles locaux pris en charge",
        anchor: "local-models"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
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
            text: "Riffado est une application web qui rassemble les enregistrements d’un appareil Plaud et les transforme en transcriptions et résumés consultables."
          },
          {
            type: "plain-terms",
            text: "L’enregistreur continue d’envoyer vers Plaud ; Riffado télécharge l’audio et le transcrit avec le moteur choisi."
          }
        ],
        items: [
          "Maintenance : version 0.7.1 du 21 novembre 2026, dernier commit le 31 décembre 2026.",
          "Interface : une application web, auto-hébergée avec Docker Compose ou proposée en service hébergé.",
          "Voies locales : Whisper dans le navigateur, Ollama ou LM Studio.",
          "Identification des locuteurs : uniquement via ElevenLabs ou un modèle OpenAI, deux services cloud.",
          "Exploitant du service hébergé : PERIER sp. z o.o., en Pologne."
        ],
        callouts: [
          {
            type: "note",
            text: "D’après le dépôt, sa documentation, deux tickets ouverts et le site. PromptQuorum n’a pas exécuté Riffado et n’évalue donc pas la qualité des transcriptions."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Riffado",
        content: "**Vérifiez votre appareil, votre mode de connexion et la voie de transcription avant d’installer.**",
        items: [
          "Appareils : Plaud Note, Note Pro et NotePin. Les autres enregistreurs ne sont pas pris en charge.",
          "Connexion : avec une inscription via Google ou Apple, le code envoyé par e-mail ne renvoie aucun enregistrement. Le [guide de connexion](https://github.com/riffado/riffado/blob/main/content/docs/guides/connect-plaud-account.mdx) cite l’extension Riffado Connector ou un jeton collé à la main, valable 24 heures.",
          "Problème connu : un [signalement ouvert](https://github.com/riffado/riffado/issues/377) sur la v0.7.1 indique qu’Ollama a répondu par une erreur 400 au fichier Ogg, alors que le même audio passait après conversion en WAV ou MP3. Un [second signalement ouvert](https://github.com/riffado/riffado/issues/373) indique que la connexion par code n’importe rien sur certains comptes Plaud 4.0.",
          "Juridique : les règles de consentement à l’enregistrement varient selon les pays et les conditions d’utilisation de Plaud continuent de s’appliquer. Les deux relèvent de votre responsabilité.",
          "Alternative : [Vibe](/fr/power-local-llm/vibe-transcribe-review) si vous voulez seulement transcrire des fichiers audio sur un ordinateur."
        ]
      },
      overview: {
        id: "what-is-riffado",
        title: "Qu’est-ce que Riffado ?",
        content: [
          "**Riffado est la couche logicielle qui suit l’enregistreur.** Il se connecte à votre compte Plaud, télécharge les nouveaux enregistrements selon un calendrier et stocke audio et transcriptions sur votre disque ou un stockage compatible S3.",
          "Le projet s’appelait OpenPlaud jusqu’en mai 2026. Le code est sur [GitHub](https://github.com/riffado/riffado)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Se le procurer",
        content: [
          "**Vous pouvez l’exploiter vous-même ou payer l’éditeur pour l’héberger.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Auto-hébergement",
            "Comment l’obtenir": "`curl -fsSL https://riffado.com/install.sh | sh` sous Linux ou macOS avec Docker, puis ouvrir `http://localhost:3000`"
          },
          {
            Option: "Version",
            "Comment l’obtenir": "0.7.1 ; dernier commit le 31 décembre 2026"
          },
          {
            Option: "Notes de version",
            "Comment l’obtenir": "[v0.7.1 sur GitHub](https://github.com/riffado/riffado/releases/tag/v0.7.1)"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[riffado.com](https://riffado.com)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/riffado/riffado)"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "Service hébergé uniquement ; texte dans le dépôt"
          },
          {
            Option: "Prix",
            "Comment l’obtenir": "Auto-hébergement gratuit ; offre hébergée à $5 par mois (offre de lancement limitée), $90 par an en paiement annuel, 14 jours d’essai"
          }
        ],
        note: "Prix affichés sur riffado.com le 25 décembre 2026 ; le site indique $9 comme tarif mensuel normal. Prix en dollars US ; les prix en France peuvent varier. Lisez le script d’installation avant de le passer à un shell."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Riffado",
        content: [
          "**L’ordre suit le [démarrage rapide du README](https://github.com/riffado/riffado#quick-start).**"
        ],
        numberedItems: [
          "Installez Docker avec Docker Compose et préparez votre compte Plaud.",
          "Lancez le script d’installation après l’avoir lu, ou téléchargez `docker-compose.yml` et `env.example` de la dernière version et définissez vos propres secrets.",
          "Démarrez la pile et ouvrez `http://localhost:3000/register`.",
          "Connectez Plaud : Sign in with Plaud via le Riffado Connector, un code par e-mail ou un jeton collé.",
          "Dans les réglages, ajoutez un fournisseur de transcription, ou transcrivez dans le navigateur.",
          "Essayez d’abord un enregistrement court avant d’en faire votre routine."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration requise",
        items: [
          "Une machine avec Docker et Docker Compose ; le script en une ligne vise Linux et macOS.",
          "Un Plaud Note, Note Pro ou NotePin et un compte Plaud.",
          "Aucun minimum de mémoire ou de carte graphique trouvé pour l’application ; un serveur de modèles local a ses propres besoins."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux pris en charge",
        items: [
          "**Dans le navigateur :** Whisper tiny, base ou small, sans clé API, pour des fichiers jusqu’à 150 MiB.",
          "**Ollama ou LM Studio :** depuis Docker sur Mac ou Windows, utilisez `http://host.docker.internal:<port>`, selon le [guide des fournisseurs](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx).",
          "Aucun des deux serveurs locaux n’est proposé sur le service hébergé."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Le README, la documentation et le journal des modifications citent ces fonctions.**"
        ],
        items: [
          "**Synchronisation.** Téléchargement planifié des enregistrements avec notifications dans le navigateur et par e-mail.",
          "**Transcription.** Tout point d’accès compatible OpenAI, ElevenLabs Scribe ou Whisper dans le navigateur (modèles tiny, base ou small).",
          "**Résumés.** Modèles et prompts personnalisés, avec résumé automatique en option.",
          "**Stockage.** Système de fichiers local ou services compatibles S3.",
          "**Export.** JSON, TXT, SRT et VTT, plus une archive de sauvegarde complète.",
          "**Automatisation.** Une API en lecture seule et des webhooks signés."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Synchronisation automatique.** Les nouveaux enregistrements arrivent selon un calendrier, avec notification.",
          "**Sous-titres.** Exportez une transcription en SRT ou VTT.",
          "**Votre stockage.** Gardez l’audio dans un dossier local ou un compartiment compatible S3.",
          "**Automatisation.** Envoyez des webhooks signés vers vos scripts."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Les enregistrements arrivent dans Riffado par le cloud Plaud : l’auto-hébergement ne retire donc pas Plaud de la chaîne.** Avec Ollama ou LM Studio sur la même machine, le [guide des fournisseurs](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx) indique que transcription et résumés restent sur votre matériel ; un fournisseur cloud reçoit l’audio ou le texte sous forme lisible.",
          "Les [notes sur le chiffrement](https://github.com/riffado/riffado/blob/main/content/docs/reference/encryption-at-rest.mdx) précisent que jetons, clés et transcriptions sont chiffrés en base, mais que l’application ne chiffre pas les fichiers audio. La transcription dans le navigateur télécharge le modèle Whisper depuis Hugging Face à la première utilisation.",
          "Le site affirme que l’auto-hébergement n’a aucune télémétrie, et la politique du service hébergé mentionne une mesure d’usage sans cookies."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Utiliser le code e-mail avec un compte Plaud Google ou Apple.** Cela semble marcher mais ne renvoie aucun enregistrement.",
          "**Indiquer `localhost` pour Ollama depuis Docker.** C’est le conteneur lui-même.",
          "**Construire depuis `main`.** Le README demande de déployer les versions étiquetées.",
          "**Compter sur un jeton collé.** Il dure 24 heures."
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
            Application: "[Vibe](/fr/power-local-llm/vibe-transcribe-review)",
            Plateformes: "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Application de bureau qui transcrit des fichiers sur l’ordinateur, sans compte d’enregistreur"
          },
          {
            Application: "[TranscriptionSuite](/fr/power-local-llm/transcriptionsuite-review)",
            Plateformes: "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence clé": "Reconnaissance vocale locale avec séparation des locuteurs et carnet audio"
          },
          {
            Application: "[Meetily](/fr/power-local-llm/meetily-review)",
            Plateformes: "Windows, macOS, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence clé": "Assistant de réunion qui enregistre sur l’ordinateur et résume avec Ollama"
          },
          {
            Application: "[Buzz](/fr/power-local-llm/buzz-captions-review)",
            Plateformes: "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Application de bureau pour transcriptions et sous-titres de fichiers"
          }
        ],
        note: "Prix, licence et plateformes proviennent de la fiche de chaque outil dans l’annuaire ; vérifiez la page du projet avant de choisir."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Riffado exige-t-il un compte Plaud ?",
            a: "Oui, le README en fait un prérequis, car les enregistrements sont synchronisés depuis le cloud Plaud."
          },
          {
            q: "Riffado peut-il transcrire sans clé d’API ?",
            a: "Oui, avec Whisper dans le navigateur. Le code limite cette voie aux fichiers de 150 MiB au plus."
          },
          {
            q: "Riffado est-il un produit officiel Plaud ?",
            a: "Non. Le README précise qu’il n’est ni affilié à Plaud Inc., ni approuvé ou sponsorisé par elle."
          },
          {
            q: "Puis-je passer du service hébergé à mon serveur ?",
            a: "L’éditeur indique que les deux utilisent le même code et que l’export complet fonctionne dans les deux sens."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Riffado convient aux propriétaires de Plaud qui veulent garder leurs transcriptions sur leur matériel et savent entretenir une pile Docker. Il ne remplace pas le compte Plaud, et la voie Ollama fait l’objet d’un signalement de format ouvert. Essayez d’abord la transcription dans le navigateur ou votre serveur local sur un court enregistrement."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Dépôt Riffado](https://github.com/riffado/riffado) — README, consulté le 25 décembre 2026.",
          "[Version 0.7.1](https://github.com/riffado/riffado/releases/tag/v0.7.1) — publiée le 21 novembre 2026.",
          "[Guide des fournisseurs](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx) — préréglages et données envoyées.",
          "[Guide de connexion](https://github.com/riffado/riffado/blob/main/content/docs/guides/connect-plaud-account.mdx) — limites de connexion.",
          "[Chiffrement au repos](https://github.com/riffado/riffado/blob/main/content/docs/reference/encryption-at-rest.mdx) — ce qui est chiffré ou non.",
          "[Ticket 377](https://github.com/riffado/riffado/issues/377) — signalement ouvert sur Ollama et l’audio Ogg.",
          "[Ticket 373](https://github.com/riffado/riffado/issues/373) — signalement ouvert sur les comptes Plaud 4.0.",
          "[Mentions légales](https://github.com/riffado/riffado/blob/main/src/lib/legal/constants.ts) — exploitant du service hébergé.",
          "[riffado.com](https://riffado.com) — offres et prix."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur Vibe](/fr/power-local-llm/vibe-transcribe-review) — transcription de fichiers sur votre ordinateur.",
          "[Avis sur TranscriptionSuite](/fr/power-local-llm/transcriptionsuite-review) — transcription locale avec locuteurs.",
          "[Avis sur Meetily](/fr/power-local-llm/meetily-review) — un assistant de réunion local.",
          "[Avis sur Buzz](/fr/power-local-llm/buzz-captions-review) — transcriptions et sous-titres hors ligne.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    title: "Riffadoレビュー：Plaud録音を自分で文字起こし",
    seoTitle: "Riffadoレビュー：Plaud録音を自分で文字起こし",
    intro: "[Riffado](https://riffado.com)はPlaudレコーダー向けのオープンソース連携アプリです。Plaudのクラウドから録音を取得し、選んだモデルで文字起こしします。バージョン0.7.1は2026年11月21日公開で、最新のコミットは2026年12月31日です。本レビューは2027年1月1日に確認したリポジトリと公式サイトに基づきます。",
    metaDescription: "RiffadoはPlaudの録音を自分のサーバーに取り込み、ブラウザ内のWhisperで無料で文字起こし。Ollama、LM Studio、クラウドAPIも使えます。",
    twitterDescription: "RiffadoはPlaudの録音を自分のサーバーに取り込み、ブラウザ内のWhisperで無料で文字起こし。Ollama、LM Studio、クラウドAPIも使えます。",
    audience: "Plaud Noteを使い、文字起こしを自分のサーバーに置きたく、Dockerを扱える人。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "riffado レビュー",
    targetKeywords: [
      "riffado レビュー",
      "riffado",
      "openplaud",
      "plaud 文字起こし 自己ホスト",
      "plaud ollama",
      "plaud 代替",
      "riffado docker"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Riffado（旧OpenPlaud）は、Plaudの録音を自分のサーバーに取り込み、ブラウザ内のWhisperで無料で文字起こしできます。** **Ollamaを使う場合は、OllamaがRiffadoから送られたOgg音声を拒否したという[未解決の利用者報告](https://github.com/riffado/riffado/issues/377)をご確認ください。**",
    quickAnswerTop: {
      ja: {
        question: "Riffadoとは何ですか。",
        answer: "Plaudの録音を同期し、ブラウザ、ローカルのモデルサーバー、クラウド事業者のいずれかで文字起こしするAGPL-3.0のアプリです。",
        bullets: [
          "対応機種はPlaud Note、Note Pro、NotePinのみ。",
          "自己ホストにはDockerとPlaudアカウントが必要。",
          "ブラウザでの文字起こしは無料。",
          "Plaud Inc.とは無関係。"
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
        label: "Riffadoをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Riffadoとは",
        anchor: "what-is-riffado"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Riffadoの始め方",
        anchor: "setup"
      },
      {
        label: "動作環境",
        anchor: "hardware"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "機能",
        anchor: "key-features"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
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
            text: "RiffadoはPlaudレコーダーの録音を集め、検索できる文字起こしと要約にするウェブアプリです。"
          },
          {
            type: "plain-terms",
            text: "レコーダーはこれまで通りPlaudへ送信し、Riffadoが音声を取得して選んだ方式で文字にします。"
          }
        ],
        items: [
          "保守状況：バージョン0.7.1（2026年11月21日）、最新コミットは2026年12月31日です。",
          "形態：ウェブアプリ。Docker Composeで自己ホストするか、開発元のホスティングを利用します。",
          "ローカルの方式：ブラウザ内Whisper、Ollama、LM Studio。",
          "話者の識別：ElevenLabsか一部のOpenAIモデルのみで、いずれもクラウドです。",
          "ホスティングの運営者：ポーランドのPERIER sp. z o.o.。"
        ],
        callouts: [
          {
            type: "note",
            text: "リポジトリ、ドキュメント、未解決の課題2件、公式サイトに基づきます。実行していないため、文字起こしの精度は評価していません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Riffadoをインストールする前に",
        content: "**導入前に、機種、ログイン方法、文字起こしの方式を確認してください。**",
        items: [
          "対応機種：Plaud Note、Note Pro、NotePin。他のレコーダーは非対応です。",
          "ログイン：GoogleやAppleで登録した場合、メールの認証コードでは録音が取得できません。[接続ガイド](https://github.com/riffado/riffado/blob/main/content/docs/guides/connect-plaud-account.mdx)は拡張機能Riffado Connectorか、24時間有効のトークン貼り付けを案内しています。",
          "既知の問題：v0.7.1についての[未解決の報告](https://github.com/riffado/riffado/issues/377)は、OllamaがOggファイルに400エラーを返し、WAVやMP3に変換すると処理できたとしています。[別の未解決の報告](https://github.com/riffado/riffado/issues/373)は、一部のPlaud 4.0アカウントでメールコード接続が何も取り込まないとしています。",
          "法的な注意：録音の同意に関する決まりは地域で異なり、Plaudの利用規約も引き続き適用されます。いずれも利用者の責任です。",
          "代替：1台のパソコンで音声ファイルを文字起こしするだけなら[Vibe](/ja/power-local-llm/vibe-transcribe-review)があります。"
        ]
      },
      overview: {
        id: "what-is-riffado",
        title: "Riffadoとは",
        content: [
          "**Riffadoはレコーダーの後段を担うソフトです。** Plaudアカウントにログインし、新しい録音を定期的に取得して、音声と文字起こしを自分のディスクかS3互換ストレージに保存します。",
          "2026年5月まではOpenPlaudという名称でした。ソースは[GitHub](https://github.com/riffado/riffado)で公開されています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**自分で運用するか、開発元に料金を払ってホストしてもらうかを選べます。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "自己ホスト",
            "入手方法": "DockerがあるLinuxまたはmacOSで`curl -fsSL https://riffado.com/install.sh | sh`を実行し、`http://localhost:3000`を開く"
          },
          {
            "項目": "バージョン",
            "入手方法": "0.7.1、最新コミット2026年12月31日"
          },
          {
            "項目": "リリースノート",
            "入手方法": "[GitHubのv0.7.1](https://github.com/riffado/riffado/releases/tag/v0.7.1)"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[riffado.com](https://riffado.com)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/riffado/riffado)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "ホスティング版のみ。本文はリポジトリ内"
          },
          {
            "項目": "料金",
            "入手方法": "自己ホストは無料。ホスティングは期間限定の創設者価格で月$5、年払いは年$90、14日間の試用"
          }
        ],
        note: "料金は2026年12月25日時点のriffado.comの表示で、通常の月額は$9とされています。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。インストールスクリプトは実行前に内容を確認してください。"
      },
      setup: {
        id: "setup",
        title: "Riffadoの始め方",
        content: [
          "**手順は[READMEのクイックスタート](https://github.com/riffado/riffado#quick-start)に沿っています。**"
        ],
        numberedItems: [
          "Docker（Docker Compose）を入れ、Plaudアカウントを用意します。",
          "内容を読んだうえで1行インストーラーを実行するか、最新リリースの`docker-compose.yml`と`env.example`を取得し、自分のシークレットを設定します。",
          "起動して`http://localhost:3000/register`を開きます。",
          "Plaudを接続します。Riffado ConnectorでのSign in with Plaud、メールコード、トークン貼り付けのいずれかです。",
          "設定で文字起こしの提供元を追加するか、ブラウザ内で文字起こしします。",
          "まず短い録音で試してから日常利用に組み込みます。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "動作環境",
        items: [
          "DockerとDocker Composeが動くマシン。1行インストーラーはLinuxとmacOS向けです。",
          "Plaud Note、Note Pro、NotePinのいずれかとPlaudアカウント。",
          "アプリのメモリやGPUの最低要件は見当たりませんでした。ローカルモデルサーバーには別の要件があります。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        items: [
          "**ブラウザ内：**Whisperのtiny、base、smallをAPIキーなしで使えます。対象は150 MiBまでのファイルです。",
          "**OllamaまたはLM Studio：**[提供元ガイド](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx)によると、MacやWindowsのDocker内からは`http://host.docker.internal:<port>`を指定します。",
          "ホスティング版ではどちらのローカルサーバーも選べません。"
        ]
      },
      features: {
        id: "key-features",
        title: "機能",
        content: [
          "**README、ドキュメント、変更履歴には次の機能が挙げられています。**"
        ],
        items: [
          "**同期。** 録音を定期取得し、ブラウザとメールで通知します。",
          "**文字起こし。** OpenAI互換の接続先、ElevenLabs Scribe、ブラウザ内Whisper（tiny、base、small）。",
          "**要約。** 定型と独自のプロンプト。文字起こし後の自動要約も選べます。",
          "**保存先。** ローカルのファイルシステムまたはS3互換サービス。",
          "**書き出し。** JSON、TXT、SRT、VTTと、全体のバックアップ。",
          "**自動化。** 読み取り専用APIと署名付きWebhook。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**自動同期。** 新しい録音が定期的に届き、通知されます。",
          "**字幕。** 文字起こしをSRTやVTTで書き出します。",
          "**自前の保存先。** 音声をローカルフォルダーやS3互換バケットに置きます。",
          "**自動化。** 署名付きWebhookを自分のスクリプトに送ります。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**録音はPlaudのクラウドを経由してRiffadoに届くため、自己ホストしてもPlaudは経路に残ります。** 同じマシンのOllamaやLM Studioを使えば、文字起こしと要約は手元に留まると[事業者ガイド](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx)は説明しています。クラウド事業者には音声や文章がそのまま送られます。",
          "[暗号化の説明](https://github.com/riffado/riffado/blob/main/content/docs/reference/encryption-at-rest.mdx)では、トークン、鍵、文字起こしはデータベースで暗号化されますが、音声ファイルはアプリでは暗号化されません。ブラウザ内の文字起こしは初回にHugging FaceからWhisperモデルを取得します。",
          "公式サイトは自己ホストにテレメトリはないと述べ、ホスティング版のポリシーはCookieを使わない利用状況の分析を挙げています。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**GoogleやAppleで登録したPlaudアカウントでメールコードを使う。** 成功したように見えても録音が取得されません。",
          "**Docker内からOllamaに`localhost`を指定する。** コンテナ自身を指します。",
          "**`main`からビルドする。** READMEはタグ付きリリースの利用を指示しています。",
          "**貼り付けたトークンに頼る。** 有効期間は24時間です。"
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
            "アプリ": "[Vibe](/ja/power-local-llm/vibe-transcribe-review)",
            "対応環境": "Windows, macOS, Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "レコーダーのアカウント不要で、パソコン内のファイルを文字起こしするデスクトップアプリ"
          },
          {
            "アプリ": "[TranscriptionSuite](/ja/power-local-llm/transcriptionsuite-review)",
            "対応環境": "Windows, macOS, Linux",
            "価格 / ライセンス": "無料 / GPL-3.0",
            "主な違い": "話者分離と音声ノートを備えたローカル音声認識"
          },
          {
            "アプリ": "[Meetily](/ja/power-local-llm/meetily-review)",
            "対応環境": "Windows, macOS, Linux",
            "価格 / ライセンス": "基本無料 / MIT",
            "主な違い": "パソコンで録音しOllamaで要約する会議アシスタント"
          },
          {
            "アプリ": "[Buzz](/ja/power-local-llm/buzz-captions-review)",
            "対応環境": "Windows, macOS, Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "ファイルから文字起こしと字幕を作るデスクトップアプリ"
          }
        ],
        note: "価格、ライセンス、対応環境はディレクトリの各項目によります。選ぶ前に各プロジェクトのページを確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "RiffadoにはPlaudアカウントが必要ですか。",
            a: "はい。録音をPlaudのクラウドから同期するため、READMEで必須とされています。"
          },
          {
            q: "APIキーなしで文字起こしできますか。",
            a: "できます。ブラウザ内のWhisperを使います。コード上、この方式は150 MiBまでのファイルに限られます。"
          },
          {
            q: "RiffadoはPlaudの公式製品ですか。",
            a: "いいえ。READMEはPlaud Inc.の提携、承認、後援のいずれもないと明記しています。"
          },
          {
            q: "ホスティング版から自分のサーバーへ移れますか。",
            a: "開発元は、両者は同じソースで、全データの書き出しはどちら向きにも使えるとしています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "RiffadoはPlaudを使い、文字起こしを自分の機器に置きたく、Dockerを保守できる人に向きます。Plaudアカウントの代わりにはならず、Ollama経由には形式に関する未解決の報告があります。まず短い録音で、ブラウザ内の文字起こしかローカルサーバーを試してください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Riffadoのリポジトリ](https://github.com/riffado/riffado) — README、2026年12月25日確認。",
          "[リリースv0.7.1](https://github.com/riffado/riffado/releases/tag/v0.7.1) — 2026年11月21日公開。",
          "[事業者ガイド](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx) — 設定と送信データ。",
          "[接続ガイド](https://github.com/riffado/riffado/blob/main/content/docs/guides/connect-plaud-account.mdx) — ログインの制限。",
          "[保存時の暗号化](https://github.com/riffado/riffado/blob/main/content/docs/reference/encryption-at-rest.mdx) — 暗号化される範囲。",
          "[Issue 377](https://github.com/riffado/riffado/issues/377) — OllamaとOgg音声の未解決報告。",
          "[Issue 373](https://github.com/riffado/riffado/issues/373) — Plaud 4.0アカウントの未解決報告。",
          "[法的情報](https://github.com/riffado/riffado/blob/main/src/lib/legal/constants.ts) — ホスティングの運営者。",
          "[riffado.com](https://riffado.com) — プランと料金。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Vibeレビュー](/ja/power-local-llm/vibe-transcribe-review) — 手元のパソコンでのファイル文字起こし。",
          "[TranscriptionSuiteレビュー](/ja/power-local-llm/transcriptionsuite-review) — 話者分離付きのローカル文字起こし。",
          "[Meetilyレビュー](/ja/power-local-llm/meetily-review) — ローカルの会議アシスタント。",
          "[Buzzレビュー](/ja/power-local-llm/buzz-captions-review) — オフラインの文字起こしと字幕。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。"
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
    title: "Análise do Riffado: transcreva seu Plaud em casa",
    seoTitle: "Análise do Riffado: transcreva seu Plaud em casa",
    intro: "[Riffado](https://riffado.com) é um app complementar de código aberto para gravadores Plaud: ele busca suas gravações na nuvem da Plaud e as transcreve com o modelo que você escolher. A versão 0.7.1 saiu em 21 de novembro de 2026; o último commit é de 31 de dezembro de 2026. Esta análise se baseia no repositório e no site, verificados em 1º de janeiro de 2027.",
    metaDescription: "O Riffado traz suas gravações do Plaud para o seu servidor e as transcreve de graça no navegador com Whisper, ou com Ollama, LM Studio ou uma API na nuvem.",
    twitterDescription: "O Riffado traz suas gravações do Plaud para o seu servidor e as transcreve de graça no navegador com Whisper, ou com Ollama, LM Studio ou uma API na nuvem.",
    audience: "Donos de um Plaud Note que querem as transcrições em um servidor próprio e se viram com Docker.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "riffado análise",
    targetKeywords: [
      "riffado análise",
      "riffado",
      "openplaud",
      "plaud auto-hospedado",
      "plaud ollama",
      "alternativa transcrição plaud",
      "riffado docker"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Riffado, antigo OpenPlaud, traz suas gravações do Plaud para o seu próprio servidor e pode transcrevê-las de graça com Whisper no navegador.** **Na rota pelo Ollama, observe o [relato em aberto](https://github.com/riffado/riffado/issues/377) de que o Ollama rejeitou o áudio Ogg enviado pelo Riffado.**",
    quickAnswerTop: {
      pt: {
        question: "O que é o Riffado?",
        answer: "Um aplicativo AGPL-3.0 que sincroniza gravações do Plaud e as transcreve no navegador, em um servidor de modelos local ou em um provedor na nuvem.",
        bullets: [
          "Atende apenas Plaud Note, Note Pro e NotePin.",
          "Para hospedar por conta própria são necessários Docker e uma conta Plaud.",
          "A transcrição no navegador é gratuita.",
          "Sem vínculo com a Plaud Inc."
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
        label: "Antes de instalar o Riffado",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Riffado?",
        anchor: "what-is-riffado"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Riffado",
        anchor: "setup"
      },
      {
        label: "Requisitos do sistema",
        anchor: "hardware"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Funções",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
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
            text: "O Riffado é um aplicativo web que reúne as gravações de um gravador Plaud e as transforma em transcrições e resumos pesquisáveis."
          },
          {
            type: "plain-terms",
            text: "O gravador continua enviando para a Plaud; o Riffado baixa o áudio e o transcreve com o mecanismo escolhido."
          }
        ],
        items: [
          "Manutenção: versão 0.7.1 de 21 de novembro de 2026, último commit em 31 de dezembro de 2026.",
          "Interface: aplicativo web, auto-hospedado com Docker Compose ou como serviço hospedado do fabricante.",
          "Caminhos locais: Whisper no navegador, Ollama ou LM Studio.",
          "Identificação de falantes: só com ElevenLabs ou um modelo da OpenAI, ambos na nuvem.",
          "Operadora do serviço hospedado: PERIER sp. z o.o., na Polônia."
        ],
        callouts: [
          {
            type: "note",
            text: "Com base no repositório, na documentação, em duas issues abertas e no site. A PromptQuorum não executou o Riffado e não avalia a qualidade das transcrições."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Riffado",
        content: "**Confira o gravador, a forma de login e o caminho de transcrição antes de instalar.**",
        items: [
          "Aparelhos: Plaud Note, Note Pro e NotePin. Outros gravadores não são compatíveis.",
          "Login: se você se cadastrou com Google ou Apple, o código por e-mail não traz gravações. O [guia de conexão](https://github.com/riffado/riffado/blob/main/content/docs/guides/connect-plaud-account.mdx) indica a extensão Riffado Connector ou um token colado manualmente, que dura 24 horas.",
          "Problema conhecido: um [relato aberto](https://github.com/riffado/riffado/issues/377) sobre a v0.7.1 diz que o Ollama respondeu com erro 400 ao arquivo Ogg, enquanto o mesmo áudio funcionou convertido para WAV ou MP3. Um [segundo relato aberto](https://github.com/riffado/riffado/issues/373) diz que, em algumas contas Plaud 4.0, a conexão por código não importa nada.",
          "Questão legal: as regras de consentimento para gravar variam conforme o lugar e os termos de uso da Plaud continuam valendo. As duas coisas são responsabilidade sua.",
          "Alternativa: [Vibe](/pt/power-local-llm/vibe-transcribe-review) se você só quer transcrever arquivos de áudio em um computador."
        ]
      },
      overview: {
        id: "what-is-riffado",
        title: "O que é o Riffado?",
        content: [
          "**O Riffado é a camada de software depois do gravador.** Ele entra na sua conta Plaud, baixa as gravações novas em horários programados e guarda áudio e transcrições no seu disco ou em um armazenamento compatível com S3.",
          "O projeto se chamava OpenPlaud até maio de 2026. O código está no [GitHub](https://github.com/riffado/riffado)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Você pode rodar por conta própria ou pagar o fabricante para hospedar.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Auto-hospedagem",
            "Como obter": "`curl -fsSL https://riffado.com/install.sh | sh` no Linux ou macOS com Docker e depois abrir `http://localhost:3000`"
          },
          {
            "Opção": "Versão",
            "Como obter": "0.7.1; último commit em 31 de dezembro de 2026"
          },
          {
            "Opção": "Notas de versão",
            "Como obter": "[v0.7.1 no GitHub](https://github.com/riffado/riffado/releases/tag/v0.7.1)"
          },
          {
            "Opção": "Site",
            "Como obter": "[riffado.com](https://riffado.com)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/riffado/riffado)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "Somente para o serviço hospedado; texto no repositório"
          },
          {
            "Opção": "Preço",
            "Como obter": "Auto-hospedagem grátis; plano hospedado a $5 por mês como oferta de fundador limitada, $90 por ano no plano anual, 14 dias de teste"
          }
        ],
        note: "Preços exibidos no riffado.com em 25 de dezembro de 2026; o site mostra $9 como preço mensal normal. Os preços no Brasil podem variar bastante devido a impostos de importação. Leia o script de instalação antes de enviá-lo a um shell."
      },
      setup: {
        id: "setup",
        title: "Como configurar o Riffado",
        content: [
          "**A ordem segue o [início rápido do README](https://github.com/riffado/riffado#quick-start).**"
        ],
        numberedItems: [
          "Instale o Docker com Docker Compose e tenha sua conta Plaud em mãos.",
          "Rode o instalador de uma linha depois de lê-lo, ou baixe `docker-compose.yml` e `env.example` da versão mais recente e defina seus próprios segredos.",
          "Suba a pilha e abra `http://localhost:3000/register`.",
          "Conecte o Plaud: Sign in with Plaud pelo Riffado Connector, código por e-mail ou token colado.",
          "Nas configurações, adicione um provedor de transcrição, ou transcreva no navegador.",
          "Teste primeiro uma gravação curta antes de adotar na rotina."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos do sistema",
        items: [
          "Um computador com Docker e Docker Compose; o instalador de uma linha é para Linux e macOS.",
          "Um Plaud Note, Note Pro ou NotePin e uma conta Plaud.",
          "Não encontramos mínimo de memória ou placa de vídeo para o app; um servidor de modelos local tem suas próprias exigências."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        items: [
          "**No navegador:** Whisper tiny, base ou small, sem chave de API, para arquivos de até 150 MiB.",
          "**Ollama ou LM Studio:** de dentro do Docker no Mac ou Windows, use `http://host.docker.internal:<port>`, segundo o [guia de provedores](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx).",
          "O serviço hospedado não oferece nenhum dos dois servidores locais."
        ]
      },
      features: {
        id: "key-features",
        title: "Funções",
        content: [
          "**O README, a documentação e o changelog listam estas funções.**"
        ],
        items: [
          "**Sincronização.** Download programado das gravações com avisos no navegador e por e-mail.",
          "**Transcrição.** Qualquer endpoint compatível com OpenAI, ElevenLabs Scribe ou Whisper no navegador (modelos tiny, base ou small).",
          "**Resumos.** Modelos prontos e prompts próprios, com resumo automático opcional.",
          "**Armazenamento.** Sistema de arquivos local ou serviços compatíveis com S3.",
          "**Exportação.** JSON, TXT, SRT e VTT, além de um arquivo completo de backup.",
          "**Automação.** Uma API somente de leitura e webhooks assinados."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Sincronização automática.** Gravações novas chegam em horários definidos, com aviso.",
          "**Legendas.** Exporte a transcrição em SRT ou VTT.",
          "**Seu armazenamento.** Guarde o áudio em pasta local ou bucket compatível com S3.",
          "**Automação.** Envie webhooks assinados para seus scripts."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**As gravações chegam ao Riffado pela nuvem da Plaud, então hospedar por conta própria não tira a Plaud do caminho.** Com Ollama ou LM Studio na mesma máquina, o [guia de provedores](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx) diz que transcrição e resumos ficam no seu hardware; um provedor na nuvem recebe o áudio ou o texto em formato legível.",
          "As [notas sobre criptografia](https://github.com/riffado/riffado/blob/main/content/docs/reference/encryption-at-rest.mdx) dizem que tokens, chaves e transcrições são criptografados no banco de dados, mas o aplicativo não criptografa os arquivos de áudio. A transcrição no navegador baixa o modelo Whisper do Hugging Face no primeiro uso.",
          "O site afirma que a auto-hospedagem não tem telemetria, e a política do serviço hospedado cita análise de uso sem cookies."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Usar o código por e-mail com conta Plaud do Google ou Apple.** Parece funcionar, mas não traz gravações.",
          "**Apontar `localhost` para o Ollama de dentro do Docker.** É o próprio contêiner.",
          "**Compilar a partir do `main`.** O README pede para implantar versões com tag.",
          "**Contar com um token colado.** Ele dura 24 horas."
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
          "Principal diferença"
        ],
        rows: [
          {
            App: "[Vibe](/pt/power-local-llm/vibe-transcribe-review)",
            Plataformas: "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "App de desktop que transcreve arquivos no computador, sem conta de gravador"
          },
          {
            App: "[TranscriptionSuite](/pt/power-local-llm/transcriptionsuite-review)",
            Plataformas: "Windows, macOS, Linux",
            "Preço / licença": "Grátis / GPL-3.0",
            "Principal diferença": "Transcrição local com separação de falantes e caderno de áudio"
          },
          {
            App: "[Meetily](/pt/power-local-llm/meetily-review)",
            Plataformas: "Windows, macOS, Linux",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "Assistente de reuniões que grava no computador e resume com Ollama"
          },
          {
            App: "[Buzz](/pt/power-local-llm/buzz-captions-review)",
            Plataformas: "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "App de desktop para transcrições e legendas de arquivos"
          }
        ],
        note: "Preço, licença e plataformas vêm da ficha de cada ferramenta no diretório; confira a página do projeto antes de escolher."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Riffado precisa de uma conta Plaud?",
            a: "Sim, o README a exige porque as gravações são sincronizadas a partir da nuvem da Plaud."
          },
          {
            q: "O Riffado transcreve sem chave de API?",
            a: "Sim, com Whisper no navegador. O código limita esse caminho a arquivos de até 150 MiB."
          },
          {
            q: "O Riffado é um produto oficial da Plaud?",
            a: "Não. O README informa que não é afiliado, endossado nem patrocinado pela Plaud Inc."
          },
          {
            q: "Posso migrar do serviço hospedado para meu servidor?",
            a: "O fabricante diz que ambos usam o mesmo código e que a exportação completa funciona nos dois sentidos."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Riffado atende donos de Plaud que querem manter as transcrições no próprio hardware e conseguem cuidar de uma pilha Docker. Ele não substitui a conta Plaud, e o caminho com Ollama tem um relato de formato em aberto. Teste antes a transcrição no navegador ou seu servidor local com uma gravação curta."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Repositório do Riffado](https://github.com/riffado/riffado) — README, consultado em 25 de dezembro de 2026.",
          "[Versão 0.7.1](https://github.com/riffado/riffado/releases/tag/v0.7.1) — publicada em 21 de novembro de 2026.",
          "[Guia de provedores](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx) — predefinições e dados enviados.",
          "[Guia de conexão](https://github.com/riffado/riffado/blob/main/content/docs/guides/connect-plaud-account.mdx) — limites de login.",
          "[Criptografia em repouso](https://github.com/riffado/riffado/blob/main/content/docs/reference/encryption-at-rest.mdx) — o que é e o que não é criptografado.",
          "[Issue 377](https://github.com/riffado/riffado/issues/377) — relato aberto sobre Ollama e áudio Ogg.",
          "[Issue 373](https://github.com/riffado/riffado/issues/373) — relato aberto sobre contas Plaud 4.0.",
          "[Dados legais](https://github.com/riffado/riffado/blob/main/src/lib/legal/constants.ts) — operadora do serviço hospedado.",
          "[riffado.com](https://riffado.com) — planos e preços."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Vibe](/pt/power-local-llm/vibe-transcribe-review) — transcrição de arquivos no seu computador.",
          "[Análise do TranscriptionSuite](/pt/power-local-llm/transcriptionsuite-review) — transcrição local com falantes.",
          "[Análise do Meetily](/pt/power-local-llm/meetily-review) — um assistente de reuniões local.",
          "[Análise do Buzz](/pt/power-local-llm/buzz-captions-review) — transcrições e legendas offline.",
          "[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    title: "مراجعة Riffado: تفريغ تسجيلات Plaud على خادمك الخاص",
    seoTitle: "مراجعة Riffado: تفريغ تسجيلات Plaud على خادمك الخاص",
    intro: "[Riffado](https://riffado.com) تطبيق مرافق مفتوح المصدر لمسجّلات Plaud: يسحب تسجيلاتك من سحابة Plaud ويفرّغها بالنموذج الذي تختاره. صدر الإصدار 0.7.1 في 21 نوفمبر 2026، وآخر تعديل بتاريخ 31 ديسمبر 2026. تستند هذه المراجعة إلى المستودع والموقع، وقد فُحصا في 1 يناير 2027.",
    metaDescription: "ينقل Riffado تسجيلات Plaud إلى خادمك ويفرّغها مجاناً داخل المتصفح بنموذج Whisper، أو عبر Ollama أو LM Studio أو واجهة سحابية.",
    twitterDescription: "ينقل Riffado تسجيلات Plaud إلى خادمك ويفرّغها مجاناً داخل المتصفح بنموذج Whisper، أو عبر Ollama أو LM Studio أو واجهة سحابية.",
    audience: "مالكو Plaud Note الذين يريدون نصوصهم على خادم خاص بهم ويجيدون استخدام Docker.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة riffado",
    targetKeywords: [
      "مراجعة riffado",
      "riffado",
      "openplaud",
      "تفريغ plaud ذاتي الاستضافة",
      "plaud ollama",
      "بديل تفريغ plaud",
      "riffado docker"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Riffado، المعروف سابقاً باسم OpenPlaud، ينقل تسجيلات Plaud إلى خادمك ويمكنه تفريغها مجاناً بنموذج Whisper داخل المتصفح.** **وفي مسار Ollama انتبه إلى [بلاغ المستخدم المفتوح](https://github.com/riffado/riffado/issues/377) الذي يفيد بأن Ollama رفض صوت Ogg الذي أرسله Riffado.**",
    quickAnswerTop: {
      ar: {
        question: "ما هو Riffado؟",
        answer: "تطبيق برخصة AGPL-3.0 يزامن تسجيلات Plaud ويفرّغها في المتصفح أو على خادم نماذج محلي أو لدى مزود سحابي.",
        bullets: [
          "يدعم Plaud Note وNote Pro وNotePin فقط.",
          "الاستضافة الذاتية تحتاج إلى Docker وحساب Plaud.",
          "التفريغ داخل المتصفح مجاني.",
          "غير مرتبط بشركة Plaud Inc."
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
        label: "قبل تثبيت Riffado",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Riffado؟",
        anchor: "what-is-riffado"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Riffado",
        anchor: "setup"
      },
      {
        label: "متطلبات النظام",
        anchor: "hardware"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "الوظائف",
        anchor: "key-features"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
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
        label: "مقالات ذات صلة",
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
            text: "Riffado تطبيق ويب يجمع تسجيلات مسجل Plaud ويحولها إلى نصوص وملخصات قابلة للبحث."
          },
          {
            type: "plain-terms",
            text: "يبقى المسجل يرفع إلى Plaud كالمعتاد، ثم ينزّل Riffado الصوت ويفرّغه بالطريقة التي تختارها."
          }
        ],
        items: [
          "الصيانة: الإصدار 0.7.1 بتاريخ 21 نوفمبر 2026، وآخر تعديل في 31 ديسمبر 2026.",
          "الواجهة: تطبيق ويب تستضيفه بنفسك عبر Docker Compose أو تستخدمه خدمةً مستضافة من المطوّر.",
          "الخيارات المحلية: Whisper في المتصفح أو Ollama أو LM Studio.",
          "تمييز المتحدثين: عبر ElevenLabs أو أحد نماذج OpenAI فقط، وكلاهما خدمة سحابية.",
          "مشغّل الخدمة المستضافة: PERIER sp. z o.o. في بولندا."
        ],
        callouts: [
          {
            type: "note",
            text: "استنادًا إلى المستودع ووثائقه وبلاغين مفتوحين والموقع. لم تشغّل PromptQuorum التطبيق، لذا لا تقيّم جودة النصوص."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Riffado",
        content: "**تحقق من المسجل وطريقة تسجيل الدخول ومسار التفريغ قبل التثبيت.**",
        items: [
          "الأجهزة: Plaud Note وNote Pro وNotePin. المسجلات الأخرى غير مدعومة.",
          "تسجيل الدخول: إن سجلت عبر Google أو Apple فلن يعيد رمز البريد أي تسجيلات. ويذكر [دليل الربط](https://github.com/riffado/riffado/blob/main/content/docs/guides/connect-plaud-account.mdx) إضافة المتصفح Riffado Connector أو لصق رمز وصول صالح لمدة 24 ساعة.",
          "مشكلة معروفة: يقول [بلاغ مفتوح](https://github.com/riffado/riffado/issues/377) على الإصدار v0.7.1 إن Ollama أعاد خطأ 400 لملف Ogg، بينما نجح الصوت نفسه بعد تحويله إلى WAV أو MP3. ويقول [بلاغ مفتوح آخر](https://github.com/riffado/riffado/issues/373) إن الربط برمز البريد لا يستورد شيئًا في بعض حسابات Plaud 4.0.",
          "الجانب القانوني: تختلف قواعد الموافقة على التسجيل من مكان إلى آخر، وتظل شروط خدمة Plaud سارية، وكلاهما مسؤوليتك.",
          "بديل: [Vibe](/ar/power-local-llm/vibe-transcribe-review) إن كنت تريد تفريغ ملفات صوتية على حاسوب واحد فقط."
        ]
      },
      overview: {
        id: "what-is-riffado",
        title: "ما هو Riffado؟",
        content: [
          "**Riffado هو الطبقة البرمجية التي تلي المسجل.** يسجل الدخول إلى حسابك في Plaud وينزّل التسجيلات الجديدة وفق جدول، ويحفظ الصوت والنصوص على قرصك أو في تخزين متوافق مع S3.",
          "كان المشروع يسمى OpenPlaud حتى مايو 2026. الشيفرة المصدرية على [GitHub](https://github.com/riffado/riffado)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**يمكنك تشغيله بنفسك أو الدفع للمطوّر مقابل استضافته.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "استضافة ذاتية",
            "طريقة الحصول": "`curl -fsSL https://riffado.com/install.sh | sh` على Linux أو macOS مع Docker، ثم افتح `http://localhost:3000`"
          },
          {
            "الخيار": "الإصدار",
            "طريقة الحصول": "0.7.1؛ آخر تعديل 31 ديسمبر 2026"
          },
          {
            "الخيار": "ملاحظات الإصدار",
            "طريقة الحصول": "[v0.7.1 على GitHub](https://github.com/riffado/riffado/releases/tag/v0.7.1)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[riffado.com](https://riffado.com)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub](https://github.com/riffado/riffado)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "للخدمة المستضافة فقط؛ النص في المستودع"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "الاستضافة الذاتية مجانية؛ الخطة المستضافة $5 شهريًا ضمن عرض تأسيسي محدود، و$90 سنويًا بالدفع السنوي، مع تجربة 14 يومًا"
          }
        ],
        note: "الأسعار كما ظهرت في riffado.com بتاريخ 25 ديسمبر 2026، ويذكر الموقع $9 سعرًا شهريًا اعتياديًا. اقرأ سكربت التثبيت قبل تمريره إلى الصدفة."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Riffado",
        content: [
          "**الترتيب يتبع [البدء السريع في README](https://github.com/riffado/riffado#quick-start).**"
        ],
        numberedItems: [
          "ثبّت Docker مع Docker Compose وجهّز حساب Plaud.",
          "شغّل سكربت التثبيت ذي السطر الواحد بعد قراءته، أو نزّل `docker-compose.yml` و`env.example` من أحدث إصدار وعيّن مفاتيحك السرية.",
          "شغّل الخدمة وافتح `http://localhost:3000/register`.",
          "اربط Plaud: عبر Sign in with Plaud بإضافة Riffado Connector، أو رمز البريد، أو لصق رمز الوصول.",
          "أضف من الإعدادات مزوّد تفريغ، أو فرّغ داخل المتصفح.",
          "جرّب تسجيلاً قصيراً أولاً قبل اعتماده في عملك اليومي."
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات النظام",
        items: [
          "جهاز عليه Docker وDocker Compose؛ وسكربت السطر الواحد لنظامي Linux وmacOS.",
          "جهاز Plaud Note أو Note Pro أو NotePin وحساب Plaud.",
          "لم نجد حداً أدنى معلناً للذاكرة أو البطاقة الرسومية للتطبيق؛ ولخادم النماذج المحلي متطلباته."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        items: [
          "**داخل المتصفح:** Whisper بأحجام tiny أو base أو small دون مفتاح API، للملفات حتى 150 MiB.",
          "**Ollama أو LM Studio:** من داخل Docker على Mac أو Windows استخدم `http://host.docker.internal:<port>` وفق [دليل المزوّدين](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx).",
          "لا تتوفر هاتان الخدمتان المحليتان في النسخة المستضافة."
        ]
      },
      features: {
        id: "key-features",
        title: "الوظائف",
        content: [
          "**يذكر README والوثائق وسجل التغييرات هذه الوظائف.**"
        ],
        items: [
          "**المزامنة.** تنزيل مجدول للتسجيلات مع تنبيهات في المتصفح وبالبريد.",
          "**التفريغ.** أي واجهة متوافقة مع OpenAI أو ElevenLabs Scribe أو Whisper في المتصفح (نماذج tiny وbase وsmall).",
          "**الملخصات.** قوالب جاهزة وأوامر مخصصة، مع تلخيص تلقائي اختياري.",
          "**التخزين.** نظام ملفات محلي أو خدمات متوافقة مع S3.",
          "**التصدير.** JSON وTXT وSRT وVTT، إضافة إلى أرشيف نسخ احتياطي كامل.",
          "**الأتمتة.** واجهة برمجية للقراءة فقط وWebhooks موقّعة."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**مزامنة تلقائية.** تصل التسجيلات الجديدة وفق جدول مع إشعار.",
          "**ترجمات مكتوبة.** صدّر التفريغ بصيغة SRT أو VTT.",
          "**تخزينك الخاص.** احفظ الصوت في مجلد محلي أو حاوية متوافقة مع S3.",
          "**أتمتة.** أرسل webhooks موقّعة إلى سكربتاتك."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تصل التسجيلات إلى Riffado عبر سحابة Plaud، لذا لا تُخرج الاستضافة الذاتية Plaud من المسار.** ووفق [دليل المزودين](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx)، يبقى التفريغ والتلخيص على عتادك عند استخدام Ollama أو LM Studio على الجهاز نفسه، أما المزود السحابي فيستلم الصوت أو النص بصيغة مقروءة.",
          "تذكر [ملاحظات التشفير](https://github.com/riffado/riffado/blob/main/content/docs/reference/encryption-at-rest.mdx) أن رموز الوصول والمفاتيح والنصوص مشفرة في قاعدة البيانات، لكن التطبيق لا يشفّر ملفات الصوت. وينزّل التفريغ داخل المتصفح نموذج Whisper من Hugging Face عند أول استخدام.",
          "يقول الموقع إن الاستضافة الذاتية بلا قياس عن بُعد، وتذكر سياسة الخدمة المستضافة تحليلات استخدام دون ملفات تعريف ارتباط."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**استخدام رمز البريد مع حساب Plaud مسجّل عبر Google أو Apple.** يبدو ناجحاً لكنه لا يجلب تسجيلات.",
          "**كتابة `localhost` لعنوان Ollama من داخل Docker.** فهو الحاوية نفسها.",
          "**البناء من فرع `main`.** يطلب README نشر الإصدارات الموسومة.",
          "**الاعتماد على رمز ملصق.** صلاحيته 24 ساعة."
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
          "الفرق الأبرز"
        ],
        rows: [
          {
            "التطبيق": "[Vibe](/ar/power-local-llm/vibe-transcribe-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأبرز": "تطبيق مكتبي يفرّغ الملفات على الحاسوب دون حساب مسجل"
          },
          {
            "التطبيق": "[TranscriptionSuite](/ar/power-local-llm/transcriptionsuite-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الأبرز": "تحويل كلام إلى نص محليًا مع فصل المتحدثين ودفتر صوتي"
          },
          {
            "التطبيق": "[Meetily](/ar/power-local-llm/meetily-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني مع خطة مدفوعة / MIT",
            "الفرق الأبرز": "مساعد اجتماعات يسجل على الحاسوب ويلخص عبر Ollama"
          },
          {
            "التطبيق": "[Buzz](/ar/power-local-llm/buzz-captions-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأبرز": "تطبيق مكتبي لإنتاج النصوص والترجمات من الملفات"
          }
        ],
        note: "السعر والترخيص والمنصات مأخوذة من مدخل كل أداة في الدليل؛ راجع صفحة المشروع قبل الاختيار."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يحتاج Riffado إلى حساب Plaud؟",
            a: "نعم، يشترطه ملف README لأن التسجيلات تتزامن من سحابة Plaud."
          },
          {
            q: "هل يمكنه التفريغ دون مفتاح API؟",
            a: "نعم، عبر Whisper في المتصفح. وتحصر الشيفرة هذا المسار في ملفات لا تتجاوز 150 MiB."
          },
          {
            q: "هل Riffado منتج رسمي من Plaud؟",
            a: "لا. يذكر ملف README أنه غير مرتبط بشركة Plaud Inc. ولا معتمد منها ولا مدعوم."
          },
          {
            q: "هل يمكنني الانتقال من الخدمة المستضافة إلى خادمي؟",
            a: "يقول المطوّر إن كليهما يشغّل الشيفرة نفسها وإن تصدير الأرشيف الكامل يعمل في الاتجاهين."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Riffado مالكي Plaud الذين يريدون إبقاء النصوص على عتادهم ويستطيعون صيانة بيئة Docker. وهو لا يغني عن حساب Plaud، ولمسار Ollama بلاغ مفتوح بشأن صيغة الصوت. جرّب أولًا التفريغ في المتصفح أو خادمك المحلي على تسجيل قصير."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[مستودع Riffado](https://github.com/riffado/riffado) — ملف README، اطُّلع عليه في 25 ديسمبر 2026.",
          "[الإصدار v0.7.1](https://github.com/riffado/riffado/releases/tag/v0.7.1) — نُشر في 21 نوفمبر 2026.",
          "[دليل المزودين](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx) — الإعدادات والبيانات المرسلة.",
          "[دليل الربط](https://github.com/riffado/riffado/blob/main/content/docs/guides/connect-plaud-account.mdx) — قيود تسجيل الدخول.",
          "[التشفير أثناء التخزين](https://github.com/riffado/riffado/blob/main/content/docs/reference/encryption-at-rest.mdx) — ما يُشفَّر وما لا يُشفَّر.",
          "[البلاغ 377](https://github.com/riffado/riffado/issues/377) — بلاغ مفتوح عن Ollama وصوت Ogg.",
          "[البلاغ 373](https://github.com/riffado/riffado/issues/373) — بلاغ مفتوح عن حسابات Plaud 4.0.",
          "[المعلومات القانونية](https://github.com/riffado/riffado/blob/main/src/lib/legal/constants.ts) — مشغّل الخدمة المستضافة.",
          "[riffado.com](https://riffado.com) — الخطط والأسعار."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "مقالات ذات صلة",
        items: [
          "[مراجعة Vibe](/ar/power-local-llm/vibe-transcribe-review) — تفريغ الملفات على حاسوبك.",
          "[مراجعة TranscriptionSuite](/ar/power-local-llm/transcriptionsuite-review) — تفريغ محلي مع تمييز المتحدثين.",
          "[مراجعة Meetily](/ar/power-local-llm/meetily-review) — مساعد اجتماعات محلي.",
          "[مراجعة Buzz](/ar/power-local-llm/buzz-captions-review) — نصوص وترجمات دون اتصال.",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    title: "Riffado 评测：自托管转录 Plaud 录音",
    seoTitle: "Riffado 评测：自托管转录 Plaud 录音",
    intro: "[Riffado](https://riffado.com) 是 Plaud 录音设备的开源配套应用：从 Plaud 云端取回录音，并用您选择的模型转写。0.7.1 版本发布于 2026 年 11 月 21 日，最近一次提交为 2026 年 12 月 31 日。本评测依据 2027 年 1 月 1 日核对的代码仓库和官网。",
    metaDescription: "Riffado 将 Plaud 录音取回到您自己的服务器，可在浏览器中用 Whisper 免费转写，也支持 Ollama、LM Studio 或云端接口。",
    twitterDescription: "Riffado 将 Plaud 录音取回到您自己的服务器，可在浏览器中用 Whisper 免费转写，也支持 Ollama、LM Studio 或云端接口。",
    audience: "使用 Plaud Note、希望把转录稿放在自己服务器上、会用 Docker 的用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "riffado 评测",
    targetKeywords: [
      "riffado 评测",
      "riffado",
      "openplaud",
      "plaud 自托管转录",
      "plaud ollama",
      "plaud 转录替代",
      "riffado docker"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Riffado（原名 OpenPlaud）把 Plaud 录音取回到您自己的服务器，并可在浏览器中用 Whisper 免费转写。** **若走 Ollama 路线，请留意称 Ollama 拒绝了 Riffado 发送的 Ogg 音频的[未解决用户反馈](https://github.com/riffado/riffado/issues/377)。**",
    quickAnswerTop: {
      zh: {
        question: "Riffado 是什么？",
        answer: "一款 AGPL-3.0 应用，同步 Plaud 录音，并在浏览器、本地模型服务器或云服务商处完成转录。",
        bullets: [
          "仅支持 Plaud Note、Note Pro 和 NotePin。",
          "自托管需要 Docker 和 Plaud 账户。",
          "浏览器内转录免费。",
          "与 Plaud Inc. 无隶属关系。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速解答",
        anchor: "quick-answer"
      },
      {
        label: "安装 Riffado 之前",
        anchor: "before-you-install"
      },
      {
        label: "Riffado 是什么？",
        anchor: "what-is-riffado"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何部署 Riffado",
        anchor: "setup"
      },
      {
        label: "系统要求",
        anchor: "hardware"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "功能",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "同类工具与替代方案",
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
        label: "资料来源",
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
            text: "Riffado 是一款网页应用，汇集 Plaud 录音笔的录音，生成可检索的转录稿和摘要。"
          },
          {
            type: "plain-terms",
            text: "录音笔照常上传到 Plaud；Riffado 下载音频，再用你选定的方式转成文字。"
          }
        ],
        items: [
          "维护情况：0.7.1 版本（2026 年 11 月 21 日），最近提交 2026 年 12 月 31 日。",
          "形态：网页应用，可用 Docker Compose 自托管，也可使用开发方的托管服务。",
          "本地方式：浏览器内 Whisper、Ollama 或 LM Studio。",
          "说话人区分：仅通过 ElevenLabs 或某个 OpenAI 模型，两者都是云服务。",
          "托管服务运营方：波兰的 PERIER sp. z o.o.。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据代码仓库、文档、两条未关闭的问题和官网。PromptQuorum 未运行 Riffado，因此不评价转录质量。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Riffado 之前",
        content: "**安装前请确认录音笔型号、登录方式和转录途径。**",
        items: [
          "设备：Plaud Note、Note Pro 和 NotePin。其他录音笔不受支持。",
          "登录：若用 Google 或 Apple 注册，邮箱验证码方式取不到录音。[连接指南](https://github.com/riffado/riffado/blob/main/content/docs/guides/connect-plaud-account.mdx)给出 Riffado Connector 浏览器扩展，或手动粘贴有效期 24 小时的令牌。",
          "已知问题：一条针对 v0.7.1 的[未关闭报告](https://github.com/riffado/riffado/issues/377)称，Ollama 对 Ogg 文件返回 400 错误，同一音频转成 WAV 或 MP3 后可以处理。[另一条未关闭报告](https://github.com/riffado/riffado/issues/373)称，部分 Plaud 4.0 账户用验证码连接后什么也导不进来。",
          "法律方面：各地对录音须征得同意的规定不同，Plaud 的服务条款也仍然适用，两者均由用户自行负责。",
          "替代选择：如果只需在一台电脑上转录音频文件，可看 [Vibe](/zh/power-local-llm/vibe-transcribe-review)。"
        ]
      },
      overview: {
        id: "what-is-riffado",
        title: "Riffado 是什么？",
        content: [
          "**Riffado 是录音笔之后的软件层。** 它登录你的 Plaud 账户，按计划下载新录音，把音频和转录稿存到你的磁盘或兼容 S3 的存储。",
          "项目在 2026 年 5 月之前名为 OpenPlaud。源代码在 [GitHub](https://github.com/riffado/riffado)。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**可以自己运行，也可以付费让开发方托管。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "自托管",
            "获取方式": "在装有 Docker 的 Linux 或 macOS 上运行 `curl -fsSL https://riffado.com/install.sh | sh`，然后打开 `http://localhost:3000`"
          },
          {
            "项目": "版本",
            "获取方式": "0.7.1；最近提交 2026 年 12 月 31 日"
          },
          {
            "项目": "发布说明",
            "获取方式": "[GitHub 上的 v0.7.1](https://github.com/riffado/riffado/releases/tag/v0.7.1)"
          },
          {
            "项目": "官网",
            "获取方式": "[riffado.com](https://riffado.com)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/riffado/riffado)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "仅适用于托管服务；文本在仓库中"
          },
          {
            "项目": "价格",
            "获取方式": "自托管免费；托管方案为限量创始价每月 $5，按年付费每年 $90，可试用 14 天"
          }
        ],
        note: "以上为2026年12月25日 riffado.com 显示的价格，官网标注的常规月费为 $9。把安装脚本交给 shell 执行前请先阅读。"
      },
      setup: {
        id: "setup",
        title: "如何部署 Riffado",
        content: [
          "**步骤依照 [README 快速上手](https://github.com/riffado/riffado#quick-start)。**"
        ],
        numberedItems: [
          "安装带 Docker Compose 的 Docker，并准备好 Plaud 账户。",
          "阅读脚本后运行一键安装，或从最新版本下载 `docker-compose.yml` 和 `env.example` 并设置自己的密钥。",
          "启动服务并打开 `http://localhost:3000/register`。",
          "连接 Plaud：通过 Riffado Connector 使用 Sign in with Plaud、邮箱验证码或粘贴令牌。",
          "在设置中添加转写服务，或在浏览器中转写。",
          "先用一段短录音试用，再纳入日常流程。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "系统要求",
        items: [
          "装有 Docker 和 Docker Compose 的机器；一键脚本面向 Linux 和 macOS。",
          "Plaud Note、Note Pro 或 NotePin，以及 Plaud 账户。",
          "未查到该应用的内存或显卡最低要求；本地模型服务另有自身要求。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        items: [
          "**浏览器内：**无需 API 密钥即可用 Whisper tiny、base 或 small，适用于 150 MiB 以内的文件。",
          "**Ollama 或 LM Studio：**根据[服务商指南](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx)，Mac 或 Windows 上从 Docker 内使用 `http://host.docker.internal:<port>`。",
          "托管版不提供这两种本地服务。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**README、文档和更新日志列出了以下功能。**"
        ],
        items: [
          "**同步。** 按计划下载录音，可在浏览器和邮件中通知。",
          "**转录。** 任何兼容 OpenAI 的接口、ElevenLabs Scribe，或浏览器内 Whisper（tiny、base、small 模型）。",
          "**摘要。** 预设与自定义提示词，可选在转录后自动生成。",
          "**存储。** 本地文件系统或兼容 S3 的服务。",
          "**导出。** JSON、TXT、SRT、VTT，以及完整备份包。",
          "**自动化。** 只读 API 和带签名的 Webhook。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**自动同步。** 新录音按计划取回并发送通知。",
          "**字幕。** 将转写导出为 SRT 或 VTT。",
          "**自有存储。** 音频保存在本地文件夹或兼容 S3 的存储桶。",
          "**自动化。** 向您的脚本发送签名 Webhook。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**录音经由 Plaud 云端到达 Riffado，因此自托管并不能把 Plaud 从链路中移除。** 按[服务商指南](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx)的说法，在同一台机器上用 Ollama 或 LM Studio 时，转录和摘要留在你的硬件上；云服务商收到的是可直接读取的音频或文字。",
          "[加密说明](https://github.com/riffado/riffado/blob/main/content/docs/reference/encryption-at-rest.mdx)指出，令牌、密钥和转录稿在数据库中加密，但应用不加密音频文件。浏览器内转录首次使用时会从 Hugging Face 下载 Whisper 模型。",
          "官网称自托管没有遥测，托管服务的政策提到不使用 Cookie 的使用情况分析。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**用 Google 或 Apple 注册的 Plaud 账户走邮箱验证码。** 看似成功，却取不到任何录音。",
          "**在 Docker 内把 Ollama 地址写成 `localhost`。** 那是容器自身。",
          "**从 `main` 分支构建。** README 要求部署带标签的版本。",
          "**长期依赖粘贴的令牌。** 它只有效 24 小时。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类工具与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Vibe](/zh/power-local-llm/vibe-transcribe-review)",
            "平台": "Windows, macOS, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "在电脑上转录文件的桌面应用，无需录音笔账户"
          },
          {
            "应用": "[TranscriptionSuite](/zh/power-local-llm/transcriptionsuite-review)",
            "平台": "Windows, macOS, Linux",
            "价格 / 许可证": "免费 / GPL-3.0",
            "主要区别": "带说话人分离和音频笔记本的本地语音转文字"
          },
          {
            "应用": "[Meetily](/zh/power-local-llm/meetily-review)",
            "平台": "Windows, macOS, Linux",
            "价格 / 许可证": "免费增值 / MIT",
            "主要区别": "在电脑上录制并用 Ollama 做摘要的会议助手"
          },
          {
            "应用": "[Buzz](/zh/power-local-llm/buzz-captions-review)",
            "平台": "Windows, macOS, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "从文件生成转录稿和字幕的桌面应用"
          }
        ],
        note: "价格、许可证和平台信息取自各工具的目录条目，选择前请查看项目页面。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Riffado 需要 Plaud 账户吗？",
            a: "需要。README 将其列为前提，因为录音从 Plaud 云端同步。"
          },
          {
            q: "没有 API 密钥能转录吗？",
            a: "可以，使用浏览器内的 Whisper。按代码，该途径仅限不超过 150 MiB 的文件。"
          },
          {
            q: "Riffado 是 Plaud 官方产品吗？",
            a: "不是。README 写明与 Plaud Inc. 无隶属、认可或赞助关系。"
          },
          {
            q: "能从托管服务迁到自己的服务器吗？",
            a: "开发方称两者运行同一套源代码，完整归档导出在两个方向都可用。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Riffado 适合拥有 Plaud、想把转录稿留在自己硬件上并能维护 Docker 环境的用户。它不能取代 Plaud 账户，Ollama 途径还有一条关于格式的未关闭报告。建议先用一段短录音试试浏览器转录或你的本地服务器。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[Riffado 仓库](https://github.com/riffado/riffado) — README，2026年12月25日查阅。",
          "[v0.7.1 版本](https://github.com/riffado/riffado/releases/tag/v0.7.1) — 发布于2026年11月21日。",
          "[服务商指南](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx) — 预设和发送的数据。",
          "[连接指南](https://github.com/riffado/riffado/blob/main/content/docs/guides/connect-plaud-account.mdx) — 登录限制。",
          "[静态加密](https://github.com/riffado/riffado/blob/main/content/docs/reference/encryption-at-rest.mdx) — 哪些加密、哪些不加密。",
          "[Issue 377](https://github.com/riffado/riffado/issues/377) — 关于 Ollama 与 Ogg 音频的未关闭报告。",
          "[Issue 373](https://github.com/riffado/riffado/issues/373) — 关于 Plaud 4.0 账户的未关闭报告。",
          "[法律信息](https://github.com/riffado/riffado/blob/main/src/lib/legal/constants.ts) — 托管服务运营方。",
          "[riffado.com](https://riffado.com) — 方案与价格。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Vibe 评测](/zh/power-local-llm/vibe-transcribe-review) — 在自己电脑上转录文件。",
          "[TranscriptionSuite 评测](/zh/power-local-llm/transcriptionsuite-review) — 带说话人区分的本地转录。",
          "[Meetily 评测](/zh/power-local-llm/meetily-review) — 本地会议助手。",
          "[Buzz 评测](/zh/power-local-llm/buzz-captions-review) — 离线转录和字幕。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    title: "Riffado 리뷰: Plaud 녹음을 내 서버에서 전사",
    seoTitle: "Riffado 리뷰: Plaud 녹음을 내 서버에서 전사",
    intro: "[Riffado](https://riffado.com)는 Plaud 녹음기용 오픈소스 동반 앱으로, Plaud 클라우드에서 녹음을 가져와 원하는 모델로 전사합니다. 버전 0.7.1은 2026년 11월 21일에 출시되었고 최근 커밋은 2026년 12월 31일입니다. 이 리뷰는 2027년 1월 1일에 확인한 저장소와 웹사이트를 바탕으로 합니다.",
    metaDescription: "Riffado는 Plaud 녹음을 내 서버로 가져와 브라우저의 Whisper로 무료 전사하며, Ollama, LM Studio, 클라우드 API도 지원합니다.",
    twitterDescription: "Riffado는 Plaud 녹음을 내 서버로 가져와 브라우저의 Whisper로 무료 전사하며, Ollama, LM Studio, 클라우드 API도 지원합니다.",
    audience: "Plaud Note를 쓰며 전사문을 자신의 서버에 두고 싶고 Docker를 다룰 수 있는 사용자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "riffado 리뷰",
    targetKeywords: [
      "riffado 리뷰",
      "riffado",
      "openplaud",
      "plaud 셀프 호스팅 전사",
      "plaud ollama",
      "plaud 전사 대안",
      "riffado docker"
    ],
    current_models_mentioned: [
      "Whisper"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Riffado(옛 이름 OpenPlaud)는 Plaud 녹음을 내 서버로 가져오며 브라우저의 Whisper로 무료 전사할 수 있습니다.** **Ollama를 쓴다면 Ollama가 Riffado가 보낸 Ogg 오디오를 거부했다는 [미해결 사용자 보고](https://github.com/riffado/riffado/issues/377)를 확인하십시오.**",
    quickAnswerTop: {
      ko: {
        question: "Riffado란 무엇인가요?",
        answer: "Plaud 녹음을 동기화하고 브라우저, 로컬 모델 서버, 클라우드 업체 중 한 곳에서 전사하는 AGPL-3.0 앱입니다.",
        bullets: [
          "Plaud Note, Note Pro, NotePin만 지원합니다.",
          "직접 호스팅하려면 Docker와 Plaud 계정이 필요합니다.",
          "브라우저 전사는 무료입니다.",
          "Plaud Inc.와 관계가 없습니다."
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
        label: "Riffado 설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "Riffado란 무엇인가",
        anchor: "what-is-riffado"
      },
      {
        label: "다운로드",
        anchor: "get-it"
      },
      {
        label: "Riffado 설정 방법",
        anchor: "setup"
      },
      {
        label: "시스템 요구 사항",
        anchor: "hardware"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "기능",
        anchor: "key-features"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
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
            text: "Riffado는 Plaud 녹음기의 녹음을 모아 검색 가능한 전사문과 요약으로 만드는 웹 앱입니다."
          },
          {
            type: "plain-terms",
            text: "녹음기는 그대로 Plaud에 업로드하고, Riffado가 오디오를 내려받아 선택한 방식으로 글로 바꿉니다."
          }
        ],
        items: [
          "유지 관리: 버전 0.7.1(2026년 11월 21일), 최근 커밋 2026년 12월 31일.",
          "형태: 웹 앱이며 Docker Compose로 직접 호스팅하거나 개발사의 호스팅 서비스를 씁니다.",
          "로컬 방식: 브라우저 내 Whisper, Ollama, LM Studio.",
          "화자 구분: ElevenLabs 또는 일부 OpenAI 모델에서만 가능하며 둘 다 클라우드입니다.",
          "호스팅 서비스 운영사: 폴란드의 PERIER sp. z o.o."
        ],
        callouts: [
          {
            type: "note",
            text: "저장소, 문서, 미해결 이슈 2건, 웹사이트를 근거로 합니다. 실행하지 않았으므로 전사 품질은 평가하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Riffado 설치 전 확인",
        content: "**설치 전에 녹음기, 로그인 방식, 전사 경로를 확인하세요.**",
        items: [
          "지원 기기: Plaud Note, Note Pro, NotePin. 다른 녹음기는 지원하지 않습니다.",
          "로그인: Google이나 Apple로 가입했다면 이메일 코드로는 녹음이 내려오지 않습니다. [연결 안내서](https://github.com/riffado/riffado/blob/main/content/docs/guides/connect-plaud-account.mdx)는 Riffado Connector 확장 프로그램 또는 24시간짜리 토큰 붙여넣기를 안내합니다.",
          "알려진 문제: v0.7.1에 대한 [미해결 보고](https://github.com/riffado/riffado/issues/377)는 Ollama가 Ogg 파일에 400 오류를 냈고 WAV나 MP3로 바꾸면 처리됐다고 합니다. [다른 미해결 보고](https://github.com/riffado/riffado/issues/373)는 일부 Plaud 4.0 계정에서 이메일 코드 연결이 아무것도 가져오지 않는다고 합니다.",
          "법적 주의: 녹음 동의 규정은 지역마다 다르고 Plaud 이용약관도 계속 적용됩니다. 둘 다 사용자 책임입니다.",
          "대안: 컴퓨터 한 대에서 음성 파일만 전사하려면 [Vibe](/ko/power-local-llm/vibe-transcribe-review)가 있습니다."
        ]
      },
      overview: {
        id: "what-is-riffado",
        title: "Riffado란 무엇인가",
        content: [
          "**Riffado는 녹음기 다음 단계를 맡는 소프트웨어입니다.** Plaud 계정에 로그인해 새 녹음을 일정에 따라 내려받고, 오디오와 전사문을 내 디스크나 S3 호환 저장소에 둡니다.",
          "2026년 5월까지는 OpenPlaud라는 이름이었습니다. 소스는 [GitHub](https://github.com/riffado/riffado)에 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "다운로드",
        content: [
          "**직접 운영하거나 개발사에 비용을 내고 호스팅을 맡길 수 있습니다.**"
        ],
        columns: [
          "항목",
          "확인 방법"
        ],
        rows: [
          {
            "항목": "직접 호스팅",
            "확인 방법": "Docker가 있는 Linux 또는 macOS에서 `curl -fsSL https://riffado.com/install.sh | sh` 실행 후 `http://localhost:3000` 열기"
          },
          {
            "항목": "버전",
            "확인 방법": "0.7.1, 최근 커밋 2026년 12월 31일"
          },
          {
            "항목": "릴리스 노트",
            "확인 방법": "[GitHub의 v0.7.1](https://github.com/riffado/riffado/releases/tag/v0.7.1)"
          },
          {
            "항목": "웹사이트",
            "확인 방법": "[riffado.com](https://riffado.com)"
          },
          {
            "항목": "소스 코드",
            "확인 방법": "[GitHub](https://github.com/riffado/riffado)"
          },
          {
            "항목": "개인정보 처리방침",
            "확인 방법": "호스팅 서비스에만 적용, 본문은 저장소에 있음"
          },
          {
            "항목": "가격",
            "확인 방법": "직접 호스팅은 무료, 호스팅 요금제는 한정 창립 가격 월 $5, 연 결제 시 연 $90, 14일 체험"
          }
        ],
        note: "2026년 12월 25일 riffado.com에 표시된 가격이며 정상 월 요금은 $9로 안내됩니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. 설치 스크립트는 셸에 넘기기 전에 읽어 보세요."
      },
      setup: {
        id: "setup",
        title: "Riffado 설정 방법",
        content: [
          "**순서는 [README 빠른 시작](https://github.com/riffado/riffado#quick-start)을 따릅니다.**"
        ],
        numberedItems: [
          "Docker Compose가 포함된 Docker를 설치하고 Plaud 계정을 준비합니다.",
          "내용을 읽은 뒤 한 줄 설치 스크립트를 실행하거나, 최신 릴리스의 `docker-compose.yml`과 `env.example`을 받아 비밀 값을 직접 설정합니다.",
          "서비스를 시작하고 `http://localhost:3000/register`를 엽니다.",
          "Plaud를 연결합니다. Riffado Connector를 통한 Sign in with Plaud, 이메일 코드, 토큰 붙여넣기 중에서 고릅니다.",
          "설정에서 전사 제공업체를 추가하거나 브라우저에서 전사합니다.",
          "일상에 적용하기 전에 짧은 녹음으로 먼저 확인합니다."
        ]
      },
      hardware: {
        id: "hardware",
        title: "시스템 요구 사항",
        items: [
          "Docker와 Docker Compose가 있는 컴퓨터. 한 줄 설치 스크립트는 Linux와 macOS용입니다.",
          "Plaud Note, Note Pro 또는 NotePin과 Plaud 계정.",
          "앱의 메모리나 그래픽 최소 사양은 찾지 못했습니다. 로컬 모델 서버에는 별도 요구 사항이 있습니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        items: [
          "**브라우저:** API 키 없이 Whisper tiny, base, small을 150 MiB 이하 파일에 사용할 수 있습니다.",
          "**Ollama 또는 LM Studio:** [제공업체 안내](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx)에 따라 Mac이나 Windows의 Docker 안에서는 `http://host.docker.internal:<port>`를 사용합니다.",
          "호스팅 서비스에서는 두 로컬 서버를 선택할 수 없습니다."
        ]
      },
      features: {
        id: "key-features",
        title: "기능",
        content: [
          "**README, 문서, 변경 기록에 나온 기능입니다.**"
        ],
        items: [
          "**동기화.** 녹음을 일정에 따라 내려받고 브라우저와 이메일로 알립니다.",
          "**전사.** OpenAI 호환 엔드포인트, ElevenLabs Scribe, 브라우저 내 Whisper(tiny, base, small 모델).",
          "**요약.** 기본 및 사용자 프롬프트, 전사 후 자동 요약도 선택할 수 있습니다.",
          "**저장.** 로컬 파일 시스템 또는 S3 호환 서비스.",
          "**내보내기.** JSON, TXT, SRT, VTT와 전체 백업 파일.",
          "**자동화.** 읽기 전용 API와 서명된 웹훅."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**자동 동기화.** 새 녹음이 일정에 따라 들어오고 알림이 옵니다.",
          "**자막.** 전사본을 SRT나 VTT로 내보냅니다.",
          "**내 저장소.** 오디오를 로컬 폴더나 S3 호환 버킷에 보관합니다.",
          "**자동화.** 서명된 웹훅을 스크립트로 보냅니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**녹음은 Plaud 클라우드를 거쳐 Riffado에 들어오므로, 직접 호스팅해도 Plaud는 경로에 남습니다.** 같은 컴퓨터의 Ollama나 LM Studio를 쓰면 전사와 요약이 내 하드웨어에 머문다고 [업체 안내서](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx)는 설명합니다. 클라우드 업체에는 오디오나 글이 읽을 수 있는 형태로 전달됩니다.",
          "[암호화 설명](https://github.com/riffado/riffado/blob/main/content/docs/reference/encryption-at-rest.mdx)에 따르면 토큰, 키, 전사문은 데이터베이스에서 암호화되지만 앱은 오디오 파일을 암호화하지 않습니다. 브라우저 전사는 처음 사용할 때 Hugging Face에서 Whisper 모델을 내려받습니다.",
          "웹사이트는 직접 호스팅에 원격 측정이 없다고 밝히고, 호스팅 서비스 방침은 쿠키 없는 사용 분석을 언급합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**Google이나 Apple로 가입한 Plaud 계정에 이메일 코드를 사용.** 성공한 듯 보여도 녹음이 오지 않습니다.",
          "**Docker 안에서 Ollama 주소를 `localhost`로 지정.** 컨테이너 자신입니다.",
          "**`main`에서 빌드.** README는 태그가 붙은 릴리스를 배포하라고 합니다.",
          "**붙여넣은 토큰에 의존.** 유효 시간은 24시간입니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Vibe](/ko/power-local-llm/vibe-transcribe-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "녹음기 계정 없이 컴퓨터의 파일을 전사하는 데스크톱 앱"
          },
          {
            "앱": "[TranscriptionSuite](/ko/power-local-llm/transcriptionsuite-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이": "화자 분리와 오디오 노트를 갖춘 로컬 음성 인식"
          },
          {
            "앱": "[Meetily](/ko/power-local-llm/meetily-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "부분 유료 / MIT",
            "주요 차이": "컴퓨터에서 녹음하고 Ollama로 요약하는 회의 도우미"
          },
          {
            "앱": "[Buzz](/ko/power-local-llm/buzz-captions-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "파일에서 전사문과 자막을 만드는 데스크톱 앱"
          }
        ],
        note: "가격, 라이선스, 플랫폼은 디렉터리의 각 도구 항목을 따릅니다. 고르기 전에 프로젝트 페이지를 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Riffado에는 Plaud 계정이 필요한가요?",
            a: "네. 녹음을 Plaud 클라우드에서 동기화하므로 README가 필수로 안내합니다."
          },
          {
            q: "API 키 없이 전사할 수 있나요?",
            a: "네, 브라우저 내 Whisper를 씁니다. 코드상 이 경로는 150 MiB 이하 파일로 제한됩니다."
          },
          {
            q: "Riffado는 Plaud 공식 제품인가요?",
            a: "아니요. README는 Plaud Inc.와 제휴, 보증, 후원 관계가 없다고 밝힙니다."
          },
          {
            q: "호스팅 서비스에서 내 서버로 옮길 수 있나요?",
            a: "개발사는 둘 다 같은 소스를 쓰며 전체 보관 파일 내보내기가 양방향으로 된다고 설명합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Riffado는 전사문을 자신의 하드웨어에 두고 싶고 Docker 환경을 관리할 수 있는 Plaud 사용자에게 맞습니다. Plaud 계정을 대신하지는 않으며, Ollama 경로에는 형식 관련 미해결 보고가 있습니다. 먼저 짧은 녹음으로 브라우저 전사나 로컬 서버를 시험해 보세요."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Riffado 저장소](https://github.com/riffado/riffado) — README, 2026년 12월 25일 확인.",
          "[릴리스 v0.7.1](https://github.com/riffado/riffado/releases/tag/v0.7.1) — 2026년 11월 21일 공개.",
          "[업체 안내서](https://github.com/riffado/riffado/blob/main/content/docs/guides/ai-providers.mdx) — 설정과 전송 데이터.",
          "[연결 안내서](https://github.com/riffado/riffado/blob/main/content/docs/guides/connect-plaud-account.mdx) — 로그인 제한.",
          "[저장 데이터 암호화](https://github.com/riffado/riffado/blob/main/content/docs/reference/encryption-at-rest.mdx) — 암호화 범위.",
          "[이슈 377](https://github.com/riffado/riffado/issues/377) — Ollama와 Ogg 오디오에 관한 미해결 보고.",
          "[이슈 373](https://github.com/riffado/riffado/issues/373) — Plaud 4.0 계정에 관한 미해결 보고.",
          "[법적 정보](https://github.com/riffado/riffado/blob/main/src/lib/legal/constants.ts) — 호스팅 서비스 운영사.",
          "[riffado.com](https://riffado.com) — 요금제와 가격."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Vibe 리뷰](/ko/power-local-llm/vibe-transcribe-review) — 내 컴퓨터에서 파일 전사.",
          "[TranscriptionSuite 리뷰](/ko/power-local-llm/transcriptionsuite-review) — 화자 구분이 있는 로컬 전사.",
          "[Meetily 리뷰](/ko/power-local-llm/meetily-review) — 로컬 회의 도우미.",
          "[Buzz 리뷰](/ko/power-local-llm/buzz-captions-review) — 오프라인 전사와 자막.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
