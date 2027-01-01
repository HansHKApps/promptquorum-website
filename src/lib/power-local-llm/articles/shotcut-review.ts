// Shotcut Review: free GPLv3 video editor with local speech-to-text (whisper.cpp) and text-to-speech (Kokoro via Docker)
// Slug: shotcut-review
// Sources (read 2026-12-25, no hands-on testing): shotcut.org (home, download, features, FAQ, release notes, blog 26.11.15), forum.shotcut.org/tos,
// github.com/mltframework/shotcut (releases, commits, src/jobs/kokorodokijob.cpp, src/dialogs/speechdialog.cpp, src/qml/extensions/whispermodel.qml),
// Microsoft Store catalogue (9PLNFFL3P6LR, per storefront). Prices: US $11.49, DE/FR/ES 11,49 EUR, JP 1,350 JPY, BR R$ 42,95, KR 14,400 KRW, CN 81 CNY, SA 43 SAR.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Image & Video Generation",
    originalSource: "https://www.shotcut.org",
    nugget: {
      angle: "free editor with local subtitles",
      fact: "Per the release notes, Shotcut creates a subtitle track from speech on the computer with whisper.cpp, with GPU support through Metal or Vulkan.",
      sourceUrl: "https://www.shotcut.org/download/releasenotes/",
      readDate: "2027-01-01"
    },
    title: "Shotcut Review: Free Editor With Local AI Subtitles",
    seoTitle: "Shotcut Review: Free Editor With Local AI Subtitles",
    intro: "[Shotcut](https://www.shotcut.org) is a free, open-source video editor for Windows, macOS and Linux from Meltytech, LLC. It includes two AI features that run on your own computer: subtitles from speech and spoken audio from text.",
    metaDescription: "Shotcut review: a free GPLv3 video editor that creates subtitles on your own computer with whisper.cpp and can read them aloud with the Kokoro model.",
    twitterDescription: "Free open-source video editor that turns speech into subtitles and text into speech on your own computer.",
    audience: "People choosing a free video editor who want to know what the local AI features need, what they download and what the store version costs.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Shotcut review",
    targetKeywords: [
      "shotcut review",
      "shotcut speech to text",
      "shotcut text to speech",
      "shotcut whisper",
      "shotcut docker kokoro",
      "free video editor local ai",
      "shotcut microsoft store price"
    ],
    current_models_mentioned: [
      "Whisper",
      "Kokoro"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "x86-64",
      "ARM64"
    ],
    leadAnswerBlock: "**Shotcut is a free, open-source video editor that creates subtitles from speech on your own computer with whisper.cpp and can also turn text into speech.** The voice feature needs Docker and a 13.2 GB image; subtitles do not.",
    quickAnswerTop: {
      en: {
        question: "Is Shotcut free?",
        answer: "Yes, from [shotcut.org](https://www.shotcut.org/download/). The Microsoft Store copy is a paid listing at $11.49 (US store) with a free trial.",
        bullets: [
          "The licence is GPLv3, and the FAQ says commercial use is allowed.",
          "The FAQ says no activation or subscription check needs the network.",
          "Installers exist for Windows, macOS and Linux."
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
        label: "Before You Install",
        anchor: "before-you-install"
      },
      {
        label: "What Is Shotcut?",
        anchor: "what-is-shotcut"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Make Local Subtitles in Shotcut",
        anchor: "setup-guide"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "What the Sources Confirm",
        anchor: "features"
      },
      {
        label: "Local Model Support",
        anchor: "local-model-support"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Local AI Features and Privacy",
        anchor: "data-and-licences"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Who It Fits and Who Should Skip It",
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
            text: "Shotcut is a free desktop video editor that can turn speech into subtitles and subtitles into speech without a cloud account."
          },
          {
            type: "plain-terms",
            text: "You edit on your own computer; the two AI helpers download their models once and then run locally."
          }
        ],
        items: [
          "Current version 26.11.15; the latest upstream commit is dated 31 December 2026.",
          "Speech to Text runs whisper.cpp; you pick and download the model in the dialog.",
          "Text to Speech uses the Kokoro model through a Docker image with nine language choices.",
          "It is a classic timeline editor; the sources name no automatic clipping or AI editing assistant."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the official website, release notes and source code read on 1 January 2027. PromptQuorum has not run Shotcut, so transcription and voice quality are not assessed."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install",
        items: [
          "**Disk and downloads:** plan for the 13.2 GB Docker image if you want voice-over, plus a speech model if you want subtitles.",
          "**Known limits:** the maker expects occasional transcription errors and says it will not add more Text to Speech voices or languages.",
          "**Update first:** release 26.9.27 fixed security flaws in the upgrade and Whisper downloads (failed HTTPS was retried over HTTP), so do not use an older copy.",
          "**Alternative:** if you want an editor that cuts for you, look at the tools in the comparison below."
        ]
      },
      overview: {
        id: "what-is-shotcut",
        title: "What Is Shotcut?",
        content: [
          "**Shotcut is a cross-platform, non-linear video editor built on the MLT framework, licensed under GPLv3.** Dan Dennedy is its lead developer and Meltytech, LLC holds the trademark.",
          "It opens many formats through FFmpeg, edits on a multitrack timeline without importing, and exports video with hardware encoding where available."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Download Shotcut from [shotcut.org](https://www.shotcut.org/download/); the site says its malware-free pledge applies only to downloads from there.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Windows",
            "How to get it": "[Installer or portable zip](https://www.shotcut.org/download/), x86-64 and ARM"
          },
          {
            Option: "macOS",
            "How to get it": "Universal DMG, macOS 12 to 27"
          },
          {
            Option: "Linux",
            "How to get it": "AppImage, portable tar, Snap, Flathub"
          },
          {
            Option: "Microsoft Store",
            "How to get it": "$11.49 (US store), free trial; automatic updates, no ads"
          },
          {
            Option: "Website",
            "How to get it": "[shotcut.org](https://www.shotcut.org)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/mltframework/shotcut](https://github.com/mltframework/shotcut)"
          }
        ],
        note: "Store price read from the Microsoft Store catalogue on 25 December 2026; the download from the website costs nothing and the site carries advertising."
      },
      setup: {
        id: "setup-guide",
        title: "How to Make Local Subtitles in Shotcut",
        content: [
          "**Download Shotcut, add your clip and run Speech to Text from the Subtitles panel, as the [release notes](https://www.shotcut.org/download/releasenotes/) describe.**"
        ],
        numberedItems: [
          "Download the current installer from [shotcut.org](https://www.shotcut.org/download/); the site offers SHA-256 checksums.",
          "Open your video and place it on the timeline.",
          "Open the Subtitles panel menu and choose Speech to Text.",
          "Pick the language, then download a model when Shotcut asks; it shows how much storage the model needs.",
          "Select the tracks with speech and start; one job exports the audio and a second converts it to text.",
          "Check the new subtitle track against the audio, then export SRT or burn the subtitles into the video."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requirements",
        itemHeadings: true,
        content: [
          "**The editor itself has modest requirements; the voice feature adds Docker.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "System",
            "What the sources say": "64-bit Windows 10 (1809) or 11, macOS 12-27, Linux with glibc 2.35+"
          },
          {
            Item: "RAM",
            "What the sources say": "4 GB for SD, 8 GB for HD, 16 GB for 4K"
          },
          {
            Item: "CPU",
            "What the sources say": "x86-64 or 64-bit ARM; 4 cores for HD, 8 for 4K"
          },
          {
            Item: "Voice-over",
            "What the sources say": "Docker plus a 13.2 GB image"
          },
          {
            Item: "Linux note",
            "What the sources say": "Use real Docker, not Podman"
          }
        ]
      },
      features: {
        id: "features",
        title: "Local AI Features",
        content: [
          "**Shotcut turns speech into subtitles and text into speech on your computer.**"
        ],
        items: [
          "**Speech to Text** creates a subtitle track from audio using whisper.cpp; models range from about 32 MB to 3.1 GB and are fetched from Hugging Face.",
          "**GPU use:** Metal on Apple Silicon, and since version 26.4 Vulkan on Windows and Linux; if a GPU run fails, the job is retried without it.",
          "**Text to Speech** turns notes or subtitles into audio in American and British English, Spanish, French, Hindi, Italian, Portuguese, Japanese and Mandarin.",
          "**Subtitles** can be imported and exported as SRT, VTT, ASS or SSA and burned into the picture."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Local Model Support",
        content: [
          "**The [model list](https://github.com/mltframework/shotcut/blob/master/src/qml/extensions/whispermodel.qml) offers whisper.cpp models from Hugging Face, and Text to Speech uses Kokoro.**"
        ],
        items: [
          "**Small:** the quantized tiny model is about 32 MB.",
          "**Large:** models go up to about 3.1 GB; the maker says a bigger model is slower.",
          "**Voices:** Kokoro through Docker, with American and British English, Spanish, French, Hindi, Italian, Portuguese, Japanese and Mandarin.",
          "**Own builds:** a maker reply in the [forum](https://forum.shotcut.org/t/51667) says builds not from the project need whisper-cli installed separately."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        content: [
          "**These options are in Shotcut's dialogs; they are not a test result.**"
        ],
        items: [
          "**Caption an interview:** run Speech to Text on the speech track and set a maximum line length.",
          "**Translate while transcribing:** tick Translate to English for speech in another language.",
          "**Include sound cues:** tick Include non-spoken sounds.",
          "**Narrate from notes:** run Text to Speech on Notes or Subtitles and choose language, voice and speed."
        ]
      },
      privacy: {
        id: "data-and-licences",
        title: "Privacy and Downloads",
        content: [
          "**The Shotcut FAQ says the software does not collect, store or share personal information and sends no usage analytics.** It names the Microsoft Store as the exception, where Microsoft's privacy statement applies.",
          "Model and Docker image downloads need the internet once. The forum has its own privacy policy and is a separate service."
        ],
        callouts: [
          {
            type: "note",
            text: "This is the maker's statement."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Using an old copy.** Release 26.9.27 fixed security flaws in the upgrade and Whisper downloads; update first.",
          "**Expecting perfect text.** The maker expects occasional transcription errors, so proofread the subtitles.",
          "**Choppy voice-over.** The [release notes](https://www.shotcut.org/download/releasenotes/) say to raise the speech speed or lengthen subtitle items, and to avoid multi-line items.",
          "**Podman on Linux.** The maker says to use real Docker for Text to Speech, not Podman.",
          "**Downloading elsewhere.** The maker's no-malware pledge covers downloads from shotcut.org only."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who It Fits and Who Should Skip It",
        items: [
          "**Fits:** creators who want a free timeline editor and subtitles without uploading footage.",
          "**Think twice:** if you cannot install Docker or spare 13.2 GB, use another voice tool for narration.",
          "**Skip:** if you want an AI that selects highlights or edits by chat."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competitors and Alternatives",
        itemHeadings: true,
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[OpenChatCut](/power-local-llm/openchatcut-review)",
            Platforms: "Windows, macOS, Linux",
            "Price / license": "Free open edition (AGPL-3.0) / paid Pro",
            "Key difference": "AI agent edits a timeline by chat or MCP"
          },
          {
            App: "[OpenShorts](/power-local-llm/openshorts-review)",
            Platforms: "Web, Docker",
            "Price / license": "MIT core, self-hosted / paid hosted",
            "Key difference": "Turns long videos into captioned vertical clips"
          },
          {
            App: "[Short Video Factory](/power-local-llm/short-video-factory-review)",
            Platforms: "Windows, macOS, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Builds short videos from a prompt and your clips"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does Shotcut upload my video for subtitles?",
            a: "The release notes describe two local jobs, exporting the audio and converting it to text with whisper.cpp. No upload step is described."
          },
          {
            q: "Can I add more Text to Speech voices?",
            a: "The maker says no: the engine is Kokorodoki and the model Kokoro, and it asks users not to request more languages or voices."
          },
          {
            q: "Why does speech-to-text fail on my own Linux build?",
            a: "A maker reply in the forum says builds not from the project do not include whisper-cli, which must then be installed separately. ([forum thread](https://forum.shotcut.org/t/51667))"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Shotcut is a sensible choice if you want a free, ordinary video editor with subtitles generated on your own machine. Voice-over is the heavier part: Docker and a 13.2 GB image."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Shotcut download page](https://www.shotcut.org/download/) — version and platforms.",
          "[Shotcut release notes](https://www.shotcut.org/download/releasenotes/) — speech features and security fix.",
          "[Shotcut FAQ](https://www.shotcut.org/FAQ/) — requirements and privacy.",
          "[Text to Speech job source](https://github.com/mltframework/shotcut/blob/master/src/jobs/kokorodokijob.cpp) — 13.2 GB Docker image.",
          "[Microsoft Store listing](https://apps.microsoft.com/detail/9PLNFFL3P6LR) — store price.",
          "[forum thread](https://forum.shotcut.org/t/51667) — the maker reply on whisper-cli.",
          "[Speech to Text dialog source](https://github.com/mltframework/shotcut/blob/master/src/dialogs/transcribeaudiodialog.cpp) and [model list](https://github.com/mltframework/shotcut/blob/master/src/qml/extensions/whispermodel.qml), read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[OpenChatCut Review](/power-local-llm/openchatcut-review) — agent-driven video editing on your own machine.",
          "[OpenShorts Review](/power-local-llm/openshorts-review) — long videos into short clips.",
          "[Short Video Factory Review](/power-local-llm/short-video-factory-review) — short videos from a prompt.",
          "[Local AI App Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Shotcut Review: Free Editor With Local AI Subtitles",
      description: "Shotcut review: a free GPLv3 video editor that creates subtitles on your own computer with whisper.cpp and can read them aloud with the Kokoro model.",
      url: "https://www.promptquorum.com/power-local-llm/shotcut-review",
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
      about: [
        {
          "@type": "SoftwareApplication",
          name: "Shotcut"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/shotcut-review"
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
          name: "Shotcut Review",
          item: "https://www.promptquorum.com/power-local-llm/shotcut-review"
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
    theme: "Image & Video Generation",
    title: "Shotcut-Rezension: Gratis-Editor mit lokalen Untertiteln",
    seoTitle: "Shotcut-Rezension: Gratis-Editor mit lokalen Untertiteln",
    intro: "[Shotcut](https://www.shotcut.org) ist ein kostenloser Open-Source-Videoeditor für Windows, macOS und Linux von Meltytech, LLC. Zwei KI-Funktionen laufen auf dem eigenen Rechner: Untertitel aus Sprache und Sprache aus Text.",
    metaDescription: "Shotcut-Rezension: kostenloser Videoeditor (GPLv3), der Untertitel mit whisper.cpp auf dem eigenen Rechner erzeugt und sie mit Kokoro vorlesen kann.",
    twitterDescription: "Kostenloser Open-Source-Videoeditor: Sprache zu Untertiteln und Text zu Sprache auf dem eigenen Rechner.",
    audience: "Wer einen kostenlosen Videoeditor sucht und wissen will, was die lokalen KI-Funktionen brauchen, herunterladen und was die Store-Version kostet.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Shotcut Rezension",
    targetKeywords: [
      "shotcut rezension",
      "shotcut sprache zu text",
      "shotcut text zu sprache",
      "shotcut untertitel whisper",
      "shotcut docker kokoro",
      "kostenloser videoeditor lokale ki",
      "shotcut microsoft store preis"
    ],
    current_models_mentioned: [
      "Whisper",
      "Kokoro"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "x86-64",
      "ARM64"
    ],
    leadAnswerBlock: "**Shotcut ist ein kostenloser Open-Source-Videoeditor, der mit whisper.cpp Untertitel aus Sprache auf dem eigenen Rechner erzeugt und auch Text in Sprache umwandeln kann.** Die Sprachausgabe braucht Docker und ein 13,2 GB großes Image, die Untertitel nicht.",
    quickAnswerTop: {
      de: {
        question: "Ist Shotcut kostenlos?",
        answer: "Ja, über [shotcut.org](https://www.shotcut.org/download/). Im Microsoft Store ist es ein kostenpflichtiger Eintrag für 11,49 € (deutscher Store) mit kostenloser Testversion.",
        bullets: [
          "Die Lizenz ist GPLv3, laut FAQ ist auch kommerzielle Nutzung erlaubt.",
          "Laut FAQ braucht es weder Aktivierung noch Abo-Prüfung über das Netz.",
          "Installationspakete gibt es für Windows, macOS und Linux."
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
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Shotcut?",
        anchor: "what-is-shotcut"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "So erstellen Sie lokale Untertitel in Shotcut",
        anchor: "setup-guide"
      },
      {
        label: "Anforderungen",
        anchor: "requirements"
      },
      {
        label: "Was die Quellen bestätigen",
        anchor: "features"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-model-support"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Lokale KI-Funktionen und Datenschutz",
        anchor: "data-and-licences"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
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
            text: "Shotcut ist ein kostenloser Desktop-Videoeditor, der ohne Cloud-Konto Sprache in Untertitel und Untertitel in Sprache umwandelt."
          },
          {
            type: "plain-terms",
            text: "Sie schneiden auf Ihrem eigenen Rechner; die beiden KI-Helfer laden ihre Modelle einmal und arbeiten dann lokal."
          }
        ],
        items: [
          "Aktuelle Version 26.11.15; der letzte Commit im Projekt stammt vom 31. Dezember 2026.",
          "Die Spracherkennung nutzt whisper.cpp; das Modell wählen und laden Sie im Dialog.",
          "Die Sprachausgabe nutzt das Kokoro-Modell über ein Docker-Image mit neun Sprachoptionen.",
          "Es ist ein klassischer Timeline-Editor; die Quellen nennen weder automatisches Clipping noch einen KI-Schnittassistenten."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind offizielle Website, Versionshinweise und Quellcode, gelesen am 1. Januar 2027. PromptQuorum hat Shotcut nicht ausgeführt, Erkennungs- und Stimmqualität sind daher nicht bewertet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation",
        items: [
          "**Speicher und Downloads:** Für Vertonung rund 13,2 GB für das Docker-Image einplanen, für Untertitel zusätzlich ein Sprachmodell.",
          "**Bekannte Grenzen:** Der Hersteller rechnet mit gelegentlichen Erkennungsfehlern und will keine weiteren Stimmen oder Sprachen ergänzen.",
          "**Zuerst aktualisieren:** Version 26.9.27 behob Sicherheitslücken bei Update- und Whisper-Downloads (fehlgeschlagenes HTTPS wurde über HTTP wiederholt); ältere Versionen nicht verwenden.",
          "**Alternative:** Soll ein Werkzeug selbst schneiden, lohnt der Vergleich weiter unten."
        ]
      },
      overview: {
        id: "what-is-shotcut",
        title: "Was ist Shotcut?",
        content: [
          "**Shotcut ist ein plattformübergreifender, nichtlinearer Videoeditor auf Basis des MLT-Frameworks unter GPLv3.** Hauptentwickler ist Dan Dennedy, die Marke gehört Meltytech, LLC.",
          "Er öffnet viele Formate über FFmpeg, schneidet ohne Import auf mehreren Spuren und exportiert bei Bedarf mit Hardware-Encoding."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Laden Sie Shotcut von [shotcut.org](https://www.shotcut.org/download/); laut Website gilt die Malware-freie Zusage nur für Downloads von dort.**"
        ],
        columns: [
          "Option",
          "So bekommen Sie es"
        ],
        rows: [
          {
            Option: "Windows",
            "So bekommen Sie es": "[Installer oder portables Zip](https://www.shotcut.org/download/), x86-64 und ARM"
          },
          {
            Option: "macOS",
            "So bekommen Sie es": "Universal-DMG, macOS 12 bis 27"
          },
          {
            Option: "Linux",
            "So bekommen Sie es": "AppImage, portables Tar, Snap, Flathub"
          },
          {
            Option: "Microsoft Store",
            "So bekommen Sie es": "11,49 € (deutscher Store), Testversion; Auto-Updates, werbefrei"
          },
          {
            Option: "Website",
            "So bekommen Sie es": "[shotcut.org](https://www.shotcut.org)"
          },
          {
            Option: "Quellcode",
            "So bekommen Sie es": "[github.com/mltframework/shotcut](https://github.com/mltframework/shotcut)"
          }
        ],
        note: "Store-Preis aus dem Microsoft-Store-Katalog vom 25. Dezember 2026; der Download von der Website ist kostenlos, die Website zeigt Werbung."
      },
      setup: {
        id: "setup-guide",
        title: "So erstellen Sie lokale Untertitel in Shotcut",
        content: [
          "**Laden Sie Shotcut, fügen Sie Ihren Clip ein und starten Sie Speech to Text im Untertitel-Bereich, wie die [Versionshinweise](https://www.shotcut.org/download/releasenotes/) beschreiben.**"
        ],
        numberedItems: [
          "Laden Sie den aktuellen Installer von [shotcut.org](https://www.shotcut.org/download/); dort gibt es auch SHA-256-Prüfsummen.",
          "Öffnen Sie Ihr Video und legen Sie es auf die Timeline.",
          "Öffnen Sie das Menü im Bereich Subtitles und wählen Sie Speech to Text.",
          "Wählen Sie die Sprache und laden Sie ein Modell, wenn Shotcut fragt; der Speicherbedarf wird angezeigt.",
          "Markieren Sie die Spuren mit Sprache und starten Sie: Ein Auftrag exportiert den Ton, ein zweiter wandelt ihn in Text um.",
          "Prüfen Sie die neue Untertitelspur am Ton und exportieren Sie SRT oder brennen Sie die Untertitel ins Video ein."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Anforderungen",
        itemHeadings: true,
        content: [
          "**Der Editor selbst ist genügsam; die Vertonung bringt Docker mit.**"
        ],
        columns: [
          "Punkt",
          "Angabe der Quellen"
        ],
        rows: [
          {
            Punkt: "System",
            "Angabe der Quellen": "64-Bit Windows 10 (1809) oder 11, macOS 12-27, Linux mit glibc 2.35+"
          },
          {
            Punkt: "RAM",
            "Angabe der Quellen": "4 GB für SD, 8 GB für HD, 16 GB für 4K"
          },
          {
            Punkt: "CPU",
            "Angabe der Quellen": "x86-64 oder 64-Bit-ARM; 4 Kerne für HD, 8 für 4K"
          },
          {
            Punkt: "Vertonung",
            "Angabe der Quellen": "Docker plus 13,2-GB-Image"
          },
          {
            Punkt: "Linux-Hinweis",
            "Angabe der Quellen": "Echtes Docker nutzen, nicht Podman"
          }
        ]
      },
      features: {
        id: "features",
        title: "Lokale KI-Funktionen",
        content: [
          "**Shotcut wandelt auf Ihrem Rechner Sprache in Untertitel und Text in Sprache um.**"
        ],
        items: [
          "**Spracherkennung** erzeugt mit whisper.cpp eine Untertitelspur; Modelle von etwa 32 MB bis 3,1 GB werden von Hugging Face geladen.",
          "**GPU:** Metal auf Apple Silicon, seit Version 26.4 Vulkan unter Windows und Linux; scheitert ein GPU-Lauf, wird ohne GPU wiederholt.",
          "**Sprachausgabe** vertont Notizen oder Untertitel auf amerikanischem und britischem Englisch, Spanisch, Französisch, Hindi, Italienisch, Portugiesisch, Japanisch und Mandarin.",
          "**Untertitel** lassen sich als SRT, VTT, ASS oder SSA importieren, exportieren und ins Bild einbrennen."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**Die [Modellliste](https://github.com/mltframework/shotcut/blob/master/src/qml/extensions/whispermodel.qml) bietet whisper.cpp-Modelle von Hugging Face; die Sprachausgabe nutzt Kokoro.**"
        ],
        items: [
          "**Klein:** Das quantisierte Tiny-Modell ist rund 32 MB groß.",
          "**Groß:** Die Modelle reichen bis etwa 3,1 GB; laut Hersteller ist ein größeres Modell langsamer.",
          "**Stimmen:** Kokoro über Docker, mit amerikanischem und britischem Englisch, Spanisch, Französisch, Hindi, Italienisch, Portugiesisch, Japanisch und Mandarin.",
          "**Eigene Builds:** Laut einer Antwort des Herstellers im [Forum](https://forum.shotcut.org/t/51667) brauchen Builds, die nicht vom Projekt stammen, whisper-cli separat."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        content: [
          "**Diese Optionen stehen in den Dialogen von Shotcut; sie sind kein Testergebnis.**"
        ],
        items: [
          "**Interview untertiteln:** Speech to Text auf der Sprachspur ausführen und eine maximale Zeilenlänge setzen.",
          "**Beim Erkennen übersetzen:** Bei anderssprachiger Rede Translate to English ankreuzen.",
          "**Geräusche vermerken:** Include non-spoken sounds ankreuzen.",
          "**Notizen vertonen:** Text to Speech auf Notizen oder Untertiteln ausführen und Sprache, Stimme und Tempo wählen."
        ]
      },
      privacy: {
        id: "data-and-licences",
        title: "Datenschutz und Downloads",
        content: [
          "**Laut Shotcut-FAQ sammelt, speichert oder teilt die Software keine personenbezogenen Daten und sendet keine Nutzungsanalysen.** Als Ausnahme nennt sie den Microsoft Store, für den Microsofts Datenschutzerklärung gilt.",
          "Modell- und Image-Downloads brauchen einmalig Internet. Das Forum hat eine eigene Datenschutzerklärung und ist ein getrennter Dienst."
        ],
        callouts: [
          {
            type: "note",
            text: "Das ist eine Angabe des Herstellers."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Eine alte Version nutzen.** Version 26.9.27 hat Sicherheitslücken beim Upgrade und beim Whisper-Download behoben; zuerst aktualisieren.",
          "**Fehlerfreien Text erwarten.** Der Hersteller rechnet mit gelegentlichen Erkennungsfehlern; lesen Sie die Untertitel gegen.",
          "**Abgehackte Vertonung.** Laut [Versionshinweisen](https://www.shotcut.org/download/releasenotes/) höhere Sprechgeschwindigkeit oder längere Untertitel wählen und mehrzeilige Einträge vermeiden.",
          "**Podman unter Linux.** Für die Sprachausgabe laut Hersteller echtes Docker nutzen, nicht Podman.",
          "**Anderswo herunterladen.** Die Zusage des Herstellers zu Schadsoftware gilt nur für Downloads von shotcut.org."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es passt und für wen nicht",
        items: [
          "**Passt:** für alle, die kostenlos auf einer Timeline schneiden und Untertitel ohne Upload möchten.",
          "**Überlegen:** Wer kein Docker installieren kann oder 13,2 GB nicht frei hat, nimmt zur Vertonung ein anderes Werkzeug.",
          "**Nicht passend:** wenn eine KI Höhepunkte auswählen oder per Chat schneiden soll."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Wettbewerber und Alternativen",
        itemHeadings: true,
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        rows: [
          {
            App: "[OpenChatCut](/de/power-local-llm/openchatcut-review)",
            Plattformen: "Windows, macOS, Linux",
            "Preis / Lizenz": "Freie Ausgabe (AGPL-3.0) / kostenpflichtiges Pro",
            Hauptunterschied: "KI-Agent schneidet per Chat oder MCP"
          },
          {
            App: "[OpenShorts](/de/power-local-llm/openshorts-review)",
            Plattformen: "Web, Docker",
            "Preis / Lizenz": "MIT-Kern, selbst gehostet / bezahlter Dienst",
            Hauptunterschied: "Macht aus langen Videos untertitelte Hochkant-Clips"
          },
          {
            App: "[Short Video Factory](/de/power-local-llm/short-video-factory-review)",
            Plattformen: "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            Hauptunterschied: "Erstellt Kurzvideos aus Prompt und eigenen Clips"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Lädt Shotcut mein Video für Untertitel hoch?",
            a: "Die Versionshinweise beschreiben zwei lokale Jobs: Audio exportieren und mit whisper.cpp in Text wandeln. Ein Upload wird nicht beschrieben."
          },
          {
            q: "Kann ich weitere Stimmen ergänzen?",
            a: "Der Hersteller verneint: Engine ist Kokorodoki, Modell Kokoro, und weitere Sprachen oder Stimmen sollen nicht angefragt werden."
          },
          {
            q: "Warum scheitert die Spracherkennung in meinem eigenen Linux-Build?",
            a: "Laut einer Herstellerantwort im Forum enthalten fremde Builds kein whisper-cli; es muss dann separat installiert werden. ([Forenbeitrag](https://forum.shotcut.org/t/51667))"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Shotcut ist eine vernünftige Wahl für einen kostenlosen, klassischen Videoeditor mit Untertiteln vom eigenen Rechner. Die Vertonung ist der schwerere Teil: Docker und 13,2 GB."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Shotcut-Downloadseite](https://www.shotcut.org/download/) — Version und Plattformen.",
          "[Shotcut-Versionshinweise](https://www.shotcut.org/download/releasenotes/) — Sprachfunktionen und Sicherheitsfix.",
          "[Shotcut-FAQ](https://www.shotcut.org/FAQ/) — Anforderungen und Datenschutz.",
          "[Quellcode der Sprachausgabe](https://github.com/mltframework/shotcut/blob/master/src/jobs/kokorodokijob.cpp) — 13,2-GB-Image.",
          "[Microsoft-Store-Eintrag](https://apps.microsoft.com/detail/9PLNFFL3P6LR) — Store-Preis.",
          "[Forenbeitrag](https://forum.shotcut.org/t/51667) — Herstellerantwort zu whisper-cli.",
          "[Quellcode des Speech-to-Text-Dialogs](https://github.com/mltframework/shotcut/blob/master/src/dialogs/transcribeaudiodialog.cpp) und [Modellliste](https://github.com/mltframework/shotcut/blob/master/src/qml/extensions/whispermodel.qml), gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[OpenChatCut-Rezension](/de/power-local-llm/openchatcut-review) — Videoschnitt durch einen Agenten auf dem eigenen Rechner.",
          "[OpenShorts-Rezension](/de/power-local-llm/openshorts-review) — Aus langen Videos kurze Clips.",
          "[Short Video Factory-Rezension](/de/power-local-llm/short-video-factory-review) — Kurzvideos aus einem Prompt.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — alle Werkzeuge für lokale KI."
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
    theme: "Image & Video Generation",
    title: "Shotcut Avis : montage gratuit et sous-titres IA locaux",
    seoTitle: "Shotcut Avis : montage gratuit et sous-titres IA locaux",
    intro: "[Shotcut](https://www.shotcut.org) est un monteur vidéo libre et gratuit pour Windows, macOS et Linux, édité par Meltytech, LLC. Deux fonctions d’IA tournent sur votre ordinateur : des sous-titres à partir de la parole et de la parole à partir du texte.",
    metaDescription: "Avis Shotcut : monteur vidéo gratuit (GPLv3) qui crée des sous-titres sur votre ordinateur avec whisper.cpp et peut les lire avec le modèle Kokoro.",
    twitterDescription: "Monteur vidéo gratuit et open source : parole en sous-titres et texte en voix sur votre ordinateur.",
    audience: "Celles et ceux qui cherchent un monteur gratuit et veulent savoir ce qu’exigent les fonctions d’IA locale, ce qu’elles téléchargent et ce que coûte la version Store.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "test Shotcut",
    targetKeywords: [
      "shotcut avis",
      "shotcut reconnaissance vocale",
      "shotcut synthèse vocale",
      "shotcut sous-titres whisper",
      "shotcut docker kokoro",
      "monteur vidéo gratuit ia locale",
      "shotcut prix microsoft store"
    ],
    current_models_mentioned: [
      "Whisper",
      "Kokoro"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "x86-64",
      "ARM64"
    ],
    leadAnswerBlock: "**Shotcut est un monteur vidéo gratuit et open source qui crée des sous-titres à partir de la parole sur votre ordinateur avec whisper.cpp et peut aussi transformer du texte en voix.** La voix exige Docker et une image de 13,2 Go ; les sous-titres non.",
    quickAnswerTop: {
      fr: {
        question: "Shotcut est-il gratuit ?",
        answer: "Oui, depuis [shotcut.org](https://www.shotcut.org/download/). Sur le Microsoft Store, la fiche est payante : 11,49 € (boutique française), avec essai gratuit.",
        bullets: [
          "La licence est GPLv3 et la FAQ autorise l’usage commercial.",
          "Selon la FAQ, aucune activation ni vérification d’abonnement ne passe par le réseau.",
          "Des paquets existent pour Windows, macOS et Linux."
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
        label: "Avant d’installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Shotcut ?",
        anchor: "what-is-shotcut"
      },
      {
        label: "Téléchargement",
        anchor: "get-it"
      },
      {
        label: "Créer des sous-titres en local avec Shotcut",
        anchor: "setup-guide"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Ce que les sources confirment",
        anchor: "features"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-model-support"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Fonctions d’IA locale et confidentialité",
        anchor: "data-and-licences"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Pour qui, et pour qui pas",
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
            text: "Shotcut est un monteur vidéo de bureau gratuit qui transforme la parole en sous-titres et les sous-titres en parole sans compte cloud."
          },
          {
            type: "plain-terms",
            text: "Vous montez sur votre propre machine ; les deux aides d’IA téléchargent leurs modèles une fois puis fonctionnent en local."
          }
        ],
        items: [
          "Version actuelle 26.11.15 ; le dernier commit du projet date du 31 décembre 2026.",
          "La reconnaissance vocale utilise whisper.cpp ; vous choisissez et téléchargez le modèle dans la boîte de dialogue.",
          "La synthèse vocale utilise le modèle Kokoro via une image Docker avec neuf choix de langue.",
          "C’est un monteur à timeline classique ; les sources ne mentionnent ni découpage automatique ni assistant d’IA."
        ],
        callouts: [
          {
            type: "note",
            text: "D’après le site officiel, les notes de version et le code source lus le 1er janvier 2027. PromptQuorum n’a pas exécuté Shotcut : la qualité de la transcription et de la voix n’est pas évaluée."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer",
        items: [
          "**Disque et téléchargements :** prévoyez l’image Docker de 13,2 Go pour la voix off, plus un modèle vocal pour les sous-titres.",
          "**Limites connues :** l’éditeur s’attend à des erreurs de transcription ponctuelles et n’ajoutera ni voix ni langues.",
          "**Mettez à jour :** la version 26.9.27 a corrigé des failles des téléchargements de mise à jour et de Whisper (un échec HTTPS était relancé en HTTP).",
          "**Alternative :** pour un outil qui monte à votre place, voyez le comparatif ci-dessous."
        ]
      },
      overview: {
        id: "what-is-shotcut",
        title: "Qu’est-ce que Shotcut ?",
        content: [
          "**Shotcut est un monteur vidéo non linéaire multiplateforme, fondé sur le framework MLT, sous licence GPLv3.** Dan Dennedy en est le développeur principal et Meltytech, LLC détient la marque.",
          "Il ouvre de nombreux formats grâce à FFmpeg, monte sur plusieurs pistes sans import et peut exporter avec encodage matériel."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Téléchargement",
        content: [
          "**Téléchargez Shotcut sur [shotcut.org](https://www.shotcut.org/download/) ; le site précise que son engagement sans logiciel malveillant ne vaut que pour ces téléchargements.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Windows",
            "Comment l’obtenir": "[Installateur ou zip portable](https://www.shotcut.org/download/), x86-64 et ARM"
          },
          {
            Option: "macOS",
            "Comment l’obtenir": "DMG universel, macOS 12 à 27"
          },
          {
            Option: "Linux",
            "Comment l’obtenir": "AppImage, archive portable, Snap, Flathub"
          },
          {
            Option: "Microsoft Store",
            "Comment l’obtenir": "11,49 €, essai gratuit ; mises à jour auto, sans publicité"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[shotcut.org](https://www.shotcut.org)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/mltframework/shotcut](https://github.com/mltframework/shotcut)"
          }
        ],
        note: "Prix lu dans le catalogue du Microsoft Store le 25 décembre 2026 ; le téléchargement depuis le site est gratuit et le site affiche de la publicité."
      },
      setup: {
        id: "setup-guide",
        title: "Créer des sous-titres en local avec Shotcut",
        content: [
          "**Téléchargez Shotcut, ajoutez votre clip et lancez Speech to Text depuis le panneau des sous-titres, comme le décrivent les [notes de version](https://www.shotcut.org/download/releasenotes/).**"
        ],
        numberedItems: [
          "Téléchargez l’installateur actuel sur [shotcut.org](https://www.shotcut.org/download/) ; le site fournit des sommes SHA-256.",
          "Ouvrez votre vidéo et placez-la sur la timeline.",
          "Dans le menu du panneau Subtitles, choisissez Speech to Text.",
          "Choisissez la langue, puis téléchargez un modèle quand Shotcut le propose ; l’espace nécessaire est affiché.",
          "Sélectionnez les pistes contenant la parole et lancez : une tâche exporte l’audio, une autre le convertit en texte.",
          "Vérifiez la nouvelle piste de sous-titres avec le son, puis exportez en SRT ou incrustez les sous-titres."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Configuration requise",
        itemHeadings: true,
        content: [
          "**Le monteur est peu exigeant ; la voix off ajoute Docker.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "Système",
            "Ce que disent les sources": "Windows 10 (1809) ou 11 64 bits, macOS 12-27, Linux glibc 2.35+"
          },
          {
            "Élément": "RAM",
            "Ce que disent les sources": "4 Go en SD, 8 Go en HD, 16 Go en 4K"
          },
          {
            "Élément": "CPU",
            "Ce que disent les sources": "x86-64 ou ARM 64 bits ; 4 cœurs HD, 8 en 4K"
          },
          {
            "Élément": "Voix off",
            "Ce que disent les sources": "Docker plus une image de 13,2 Go"
          },
          {
            "Élément": "Sous Linux",
            "Ce que disent les sources": "Utiliser le vrai Docker, pas Podman"
          }
        ]
      },
      features: {
        id: "features",
        title: "Fonctions d’IA locale",
        content: [
          "**Shotcut transforme sur votre machine la parole en sous-titres et le texte en voix.**"
        ],
        items: [
          "**La reconnaissance vocale** crée une piste de sous-titres avec whisper.cpp ; les modèles, d’environ 32 Mo à 3,1 Go, viennent de Hugging Face.",
          "**GPU :** Metal sur Apple Silicon et, depuis la version 26.4, Vulkan sous Windows et Linux ; en cas d’échec, le travail est relancé sans GPU.",
          "**La synthèse vocale** lit notes ou sous-titres en anglais américain et britannique, espagnol, français, hindi, italien, portugais, japonais et mandarin.",
          "**Les sous-titres** s’importent et s’exportent en SRT, VTT, ASS ou SSA et peuvent être incrustés."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Prise en charge des modèles locaux",
        content: [
          "**La [liste des modèles](https://github.com/mltframework/shotcut/blob/master/src/qml/extensions/whispermodel.qml) propose des modèles whisper.cpp depuis Hugging Face ; la synthèse vocale utilise Kokoro.**"
        ],
        items: [
          "**Petit :** le modèle tiny quantifié pèse environ 32 Mo.",
          "**Grand :** les modèles vont jusqu’à environ 3,1 Go ; selon l’éditeur, un modèle plus gros est plus lent.",
          "**Voix :** Kokoro via Docker, avec anglais américain et britannique, espagnol, français, hindi, italien, portugais, japonais et mandarin.",
          "**Compilations maison :** selon une réponse de l’éditeur sur le [forum](https://forum.shotcut.org/t/51667), les compilations hors projet ont besoin de whisper-cli installé à part."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        content: [
          "**Ces options figurent dans les fenêtres de Shotcut ; ce ne sont pas des résultats de test.**"
        ],
        items: [
          "**Sous-titrer un entretien :** lancez Speech to Text sur la piste parlée et fixez une longueur de ligne maximale.",
          "**Traduire en transcrivant :** cochez Translate to English pour une autre langue.",
          "**Signaler les bruits :** cochez Include non-spoken sounds.",
          "**Narrer des notes :** lancez Text to Speech sur les notes ou les sous-titres et choisissez langue, voix et vitesse."
        ]
      },
      privacy: {
        id: "data-and-licences",
        title: "Confidentialité et téléchargements",
        content: [
          "**La FAQ de Shotcut indique que le logiciel ne collecte, ne stocke ni ne partage de données personnelles et n’envoie aucune statistique d’usage.** Elle cite le Microsoft Store comme exception, soumise à la déclaration de Microsoft.",
          "Le téléchargement des modèles et de l’image nécessite Internet une fois. Le forum a sa propre politique de confidentialité et constitue un service distinct."
        ],
        callouts: [
          {
            type: "note",
            text: "C’est une déclaration de l’éditeur."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Garder une ancienne version.** La 26.9.27 a corrigé des failles dans la mise à niveau et le téléchargement de Whisper ; mettez à jour.",
          "**Attendre un texte parfait.** L’éditeur prévoit des erreurs de transcription ; relisez les sous-titres.",
          "**Voix hachée.** Les [notes de version](https://www.shotcut.org/download/releasenotes/) conseillent d’accélérer la voix ou d’allonger les sous-titres et d’éviter les éléments sur plusieurs lignes.",
          "**Podman sous Linux.** Pour la synthèse vocale, l’éditeur demande le vrai Docker, pas Podman.",
          "**Télécharger ailleurs.** L’engagement anti-logiciel malveillant ne vaut que pour shotcut.org."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui, et pour qui pas",
        items: [
          "**Convient :** à qui veut un monteur à timeline gratuit et des sous-titres sans envoyer ses rushes.",
          "**À peser :** sans Docker ou sans 13,2 Go libres, prenez un autre outil pour la narration.",
          "**Pas pour vous :** si vous attendez qu’une IA choisisse les temps forts ou monte par chat."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concurrents et alternatives",
        itemHeadings: true,
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[OpenChatCut](/fr/power-local-llm/openchatcut-review)",
            Plateformes: "Windows, macOS, Linux",
            "Prix / licence": "Édition libre (AGPL-3.0) / Pro payant",
            "Différence principale": "Un agent monte la timeline par chat ou MCP"
          },
          {
            Application: "[OpenShorts](/fr/power-local-llm/openshorts-review)",
            Plateformes: "Web, Docker",
            "Prix / licence": "Cœur MIT auto-hébergé / service payant",
            "Différence principale": "Découpe de longues vidéos en clips verticaux sous-titrés"
          },
          {
            Application: "[Short Video Factory](/fr/power-local-llm/short-video-factory-review)",
            Plateformes: "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Crée des vidéos courtes à partir d’un prompt"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Shotcut envoie-t-il ma vidéo pour les sous-titres ?",
            a: "Les notes décrivent deux tâches locales : exporter l’audio puis le convertir en texte avec whisper.cpp. Aucun envoi n’est décrit."
          },
          {
            q: "Peut-on ajouter des voix ?",
            a: "L’éditeur répond non : le moteur est Kokorodoki et le modèle Kokoro, et il demande de ne pas réclamer d’autres langues ou voix."
          },
          {
            q: "Pourquoi la reconnaissance échoue-t-elle dans ma version Linux maison ?",
            a: "Une réponse de l’éditeur sur le forum indique que les versions tierces n’incluent pas whisper-cli, à installer à part. ([Fil du forum](https://forum.shotcut.org/t/51667))"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Shotcut est un choix raisonnable pour un monteur gratuit et classique, avec des sous-titres produits sur votre machine. La voix off est la partie lourde : Docker et 13,2 Go."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Page de téléchargement](https://www.shotcut.org/download/) — version et plateformes.",
          "[Notes de version](https://www.shotcut.org/download/releasenotes/) — fonctions vocales et correctif de sécurité.",
          "[FAQ de Shotcut](https://www.shotcut.org/FAQ/) — configuration et confidentialité.",
          "[Code de la synthèse vocale](https://github.com/mltframework/shotcut/blob/master/src/jobs/kokorodokijob.cpp) — image de 13,2 Go.",
          "[Fiche Microsoft Store](https://apps.microsoft.com/detail/9PLNFFL3P6LR) — prix.",
          "[Fil du forum](https://forum.shotcut.org/t/51667) — réponse de l’éditeur sur whisper-cli.",
          "[Code de la fenêtre Speech to Text](https://github.com/mltframework/shotcut/blob/master/src/dialogs/transcribeaudiodialog.cpp) et [liste des modèles](https://github.com/mltframework/shotcut/blob/master/src/qml/extensions/whispermodel.qml), lus le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Test de OpenChatCut](/fr/power-local-llm/openchatcut-review) — montage piloté par un agent sur votre machine.",
          "[Test de OpenShorts](/fr/power-local-llm/openshorts-review) — de longues vidéos en clips courts.",
          "[Test de Short Video Factory](/fr/power-local-llm/short-video-factory-review) — vidéos courtes à partir d’un prompt.",
          "[Annuaire des applications d’IA locale](/fr/directory) — tous les outils d’IA locale."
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
    theme: "Image & Video Generation",
    title: "Shotcut Reseña: editor gratis con subtítulos IA locales",
    seoTitle: "Shotcut Reseña: editor gratis con subtítulos IA locales",
    intro: "[Shotcut](https://www.shotcut.org) es un editor de vídeo libre y gratuito para Windows, macOS y Linux, de Meltytech, LLC. Tiene dos funciones de IA que se ejecutan en tu equipo: subtítulos a partir de voz y voz a partir de texto.",
    metaDescription: "Reseña de Shotcut: editor de vídeo gratuito (GPLv3) que crea subtítulos en tu equipo con whisper.cpp y puede leerlos en voz alta con Kokoro.",
    twitterDescription: "Editor de vídeo gratuito y de código abierto: voz a subtítulos y texto a voz en tu propio equipo.",
    audience: "Quien busca un editor gratuito y quiere saber qué necesitan las funciones de IA local, qué descargan y cuánto cuesta la versión de la tienda.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análisis de Shotcut",
    targetKeywords: [
      "shotcut análisis",
      "shotcut voz a texto",
      "shotcut texto a voz",
      "shotcut subtítulos whisper",
      "shotcut docker kokoro",
      "editor de vídeo gratis ia local",
      "shotcut precio microsoft store"
    ],
    current_models_mentioned: [
      "Whisper",
      "Kokoro"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "x86-64",
      "ARM64"
    ],
    leadAnswerBlock: "**Shotcut es un editor de vídeo gratuito y de código abierto que crea subtítulos a partir de la voz en tu equipo con whisper.cpp y también puede convertir texto en voz.** La voz necesita Docker y una imagen de 13,2 GB; los subtítulos no.",
    quickAnswerTop: {
      es: {
        question: "¿Shotcut es gratis?",
        answer: "Sí, desde [shotcut.org](https://www.shotcut.org/download/). En Microsoft Store es una ficha de pago: 11,49 € (tienda de España), con prueba gratuita.",
        bullets: [
          "La licencia es GPLv3 y las preguntas frecuentes permiten el uso comercial.",
          "Según esas preguntas frecuentes, no hay activación ni comprobación de suscripción por red.",
          "Hay paquetes para Windows, macOS y Linux."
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
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Shotcut?",
        anchor: "what-is-shotcut"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo crear subtítulos locales en Shotcut",
        anchor: "setup-guide"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Lo que confirman las fuentes",
        anchor: "features"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-model-support"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Funciones de IA local y privacidad",
        anchor: "data-and-licences"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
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
            text: "Shotcut es un editor de vídeo de escritorio gratuito que convierte voz en subtítulos y subtítulos en voz sin cuenta en la nube."
          },
          {
            type: "plain-terms",
            text: "Editas en tu propio equipo; las dos ayudas de IA descargan sus modelos una vez y después funcionan en local."
          }
        ],
        items: [
          "Versión actual 26.11.15; el último commit del proyecto es del 31 de diciembre de 2026.",
          "El reconocimiento de voz usa whisper.cpp; eliges y descargas el modelo en el cuadro de diálogo.",
          "La voz sintética usa el modelo Kokoro mediante una imagen Docker con nueve opciones de idioma.",
          "Es un editor de línea de tiempo clásico; las fuentes no mencionan recorte automático ni asistente de IA."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en la web oficial, las notas de versión y el código fuente leídos el 1 de enero de 2027. PromptQuorum no ha ejecutado Shotcut, así que no valora la calidad de la transcripción ni de la voz."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Disco y descargas:** reserva la imagen Docker de 13,2 GB si quieres locución y un modelo de voz si quieres subtítulos.",
          "**Límites conocidos:** el fabricante espera errores puntuales de transcripción y dice que no añadirá más voces ni idiomas.",
          "**Actualiza antes:** la versión 26.9.27 corrigió fallos de seguridad en las descargas de actualizaciones y de Whisper (un HTTPS fallido se reintentaba por HTTP).",
          "**Alternativa:** si quieres que la herramienta corte por ti, mira la comparación de abajo."
        ]
      },
      overview: {
        id: "what-is-shotcut",
        title: "¿Qué es Shotcut?",
        content: [
          "**Shotcut es un editor de vídeo no lineal y multiplataforma basado en el framework MLT, con licencia GPLv3.** Dan Dennedy es el desarrollador principal y Meltytech, LLC posee la marca.",
          "Abre muchos formatos con FFmpeg, edita en varias pistas sin importar y puede exportar con codificación por hardware."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Descarga Shotcut desde [shotcut.org](https://www.shotcut.org/download/); la web indica que su promesa de estar libre de malware solo vale para esas descargas.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "[Instalador o zip portátil](https://www.shotcut.org/download/), x86-64 y ARM"
          },
          {
            "Opción": "macOS",
            "Cómo obtenerlo": "DMG universal, macOS 12 a 27"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "AppImage, tar portátil, Snap, Flathub"
          },
          {
            "Opción": "Microsoft Store",
            "Cómo obtenerlo": "11,49 €, prueba gratis; actualizaciones automáticas, sin anuncios"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[shotcut.org](https://www.shotcut.org)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/mltframework/shotcut](https://github.com/mltframework/shotcut)"
          }
        ],
        note: "Precio leído en el catálogo de Microsoft Store el 25 de diciembre de 2026; la descarga desde la web no cuesta nada y la web muestra publicidad."
      },
      setup: {
        id: "setup-guide",
        title: "Cómo crear subtítulos locales en Shotcut",
        content: [
          "**Descarga Shotcut, añade tu clip y ejecuta Speech to Text desde el panel de subtítulos, como describen las [notas de versión](https://www.shotcut.org/download/releasenotes/).**"
        ],
        numberedItems: [
          "Descarga el instalador actual de [shotcut.org](https://www.shotcut.org/download/); el sitio ofrece sumas SHA-256.",
          "Abre tu vídeo y colócalo en la línea de tiempo.",
          "En el menú del panel Subtitles elige Speech to Text.",
          "Elige el idioma y descarga un modelo cuando Shotcut lo pida; muestra el espacio que ocupa.",
          "Marca las pistas con voz e inicia: un trabajo exporta el audio y otro lo convierte en texto.",
          "Revisa la nueva pista de subtítulos con el audio y exporta en SRT o incrústalos en el vídeo."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        itemHeadings: true,
        content: [
          "**El editor pide poco; la locución añade Docker.**"
        ],
        columns: [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        rows: [
          {
            Elemento: "Sistema",
            "Qué dicen las fuentes": "Windows 10 (1809) u 11 de 64 bits, macOS 12-27, Linux glibc 2.35+"
          },
          {
            Elemento: "RAM",
            "Qué dicen las fuentes": "4 GB en SD, 8 GB en HD, 16 GB en 4K"
          },
          {
            Elemento: "CPU",
            "Qué dicen las fuentes": "x86-64 o ARM de 64 bits; 4 núcleos HD, 8 en 4K"
          },
          {
            Elemento: "Locución",
            "Qué dicen las fuentes": "Docker y una imagen de 13,2 GB"
          },
          {
            Elemento: "En Linux",
            "Qué dicen las fuentes": "Usar Docker real, no Podman"
          }
        ]
      },
      features: {
        id: "features",
        title: "Funciones de IA local",
        content: [
          "**Shotcut convierte en tu equipo la voz en subtítulos y el texto en voz.**"
        ],
        items: [
          "**El reconocimiento de voz** crea una pista de subtítulos con whisper.cpp; los modelos, de unos 32 MB a 3,1 GB, se descargan de Hugging Face.",
          "**GPU:** Metal en Apple Silicon y, desde la versión 26.4, Vulkan en Windows y Linux; si falla, se reintenta sin GPU.",
          "**La voz sintética** lee notas o subtítulos en inglés estadounidense y británico, español, francés, hindi, italiano, portugués, japonés y mandarín.",
          "**Los subtítulos** se importan y exportan en SRT, VTT, ASS o SSA y pueden incrustarse."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Compatibilidad con modelos locales",
        content: [
          "**La [lista de modelos](https://github.com/mltframework/shotcut/blob/master/src/qml/extensions/whispermodel.qml) ofrece modelos whisper.cpp de Hugging Face; la voz usa Kokoro.**"
        ],
        items: [
          "**Pequeño:** el modelo tiny cuantizado ocupa unos 32 MB.",
          "**Grande:** llegan hasta unos 3,1 GB; según el desarrollador, un modelo mayor es más lento.",
          "**Voces:** Kokoro mediante Docker, con inglés estadounidense y británico, español, francés, hindi, italiano, portugués, japonés y mandarín.",
          "**Compilaciones propias:** según una respuesta del desarrollador en el [foro](https://forum.shotcut.org/t/51667), las compilaciones ajenas al proyecto necesitan instalar whisper-cli aparte."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        content: [
          "**Son opciones de los diálogos de Shotcut, no resultados de una prueba.**"
        ],
        items: [
          "**Subtitular una entrevista:** ejecuta Speech to Text en la pista hablada y fija una longitud máxima de línea.",
          "**Traducir al transcribir:** marca Translate to English si el audio está en otro idioma.",
          "**Indicar sonidos:** marca Include non-spoken sounds.",
          "**Narrar notas:** ejecuta Text to Speech en las notas o subtítulos y elige idioma, voz y velocidad."
        ]
      },
      privacy: {
        id: "data-and-licences",
        title: "Privacidad y descargas",
        content: [
          "**Las preguntas frecuentes de Shotcut dicen que el software no recopila, guarda ni comparte datos personales y no envía analítica de uso.** Citan Microsoft Store como excepción, donde rige la declaración de Microsoft.",
          "La descarga de modelos e imagen necesita internet una vez. El foro tiene su propia política de privacidad y es un servicio aparte."
        ],
        callouts: [
          {
            type: "note",
            text: "Es una afirmación del fabricante."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Usar una copia antigua.** La versión 26.9.27 corrigió fallos de seguridad en la actualización y la descarga de Whisper; actualiza primero.",
          "**Esperar un texto perfecto.** El desarrollador prevé errores ocasionales; revisa los subtítulos.",
          "**Voz entrecortada.** Las [notas de versión](https://www.shotcut.org/download/releasenotes/) aconsejan subir la velocidad o alargar los subtítulos y evitar elementos de varias líneas.",
          "**Podman en Linux.** Para la voz, el desarrollador pide Docker real, no Podman.",
          "**Descargar en otro sitio.** La promesa contra software malicioso solo cubre shotcut.org."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es y para quién no",
        items: [
          "**Encaja:** para quien quiere un editor gratuito con línea de tiempo y subtítulos sin subir el material.",
          "**Piénsalo:** si no puedes instalar Docker o liberar 13,2 GB, usa otra herramienta para la narración.",
          "**No es para ti:** si esperas que una IA elija los mejores momentos o edite por chat."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competidores y alternativas",
        itemHeadings: true,
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            App: "[OpenChatCut](/es/power-local-llm/openchatcut-review)",
            Plataformas: "Windows, macOS, Linux",
            "Precio / licencia": "Edición libre (AGPL-3.0) / Pro de pago",
            "Diferencia principal": "Un agente edita la línea de tiempo por chat o MCP"
          },
          {
            App: "[OpenShorts](/es/power-local-llm/openshorts-review)",
            Plataformas: "Web, Docker",
            "Precio / licencia": "Núcleo MIT autoalojado / servicio de pago",
            "Diferencia principal": "Convierte vídeos largos en clips verticales subtitulados"
          },
          {
            App: "[Short Video Factory](/es/power-local-llm/short-video-factory-review)",
            Plataformas: "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Crea vídeos cortos a partir de un prompt"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Shotcut sube mi vídeo para los subtítulos?",
            a: "Las notas describen dos tareas locales: exportar el audio y convertirlo en texto con whisper.cpp. No se describe ninguna subida."
          },
          {
            q: "¿Se pueden añadir más voces?",
            a: "El fabricante dice que no: el motor es Kokorodoki y el modelo Kokoro, y pide no solicitar más idiomas ni voces."
          },
          {
            q: "¿Por qué falla el reconocimiento en mi compilación de Linux?",
            a: "Según una respuesta del fabricante en el foro, las compilaciones ajenas no incluyen whisper-cli y hay que instalarlo aparte. ([Hilo del foro](https://forum.shotcut.org/t/51667))"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Shotcut es una opción sensata si quieres un editor gratuito y clásico con subtítulos creados en tu equipo. La locución es la parte pesada: Docker y 13,2 GB."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Página de descarga](https://www.shotcut.org/download/) — versión y plataformas.",
          "[Notas de versión](https://www.shotcut.org/download/releasenotes/) — funciones de voz y corrección de seguridad.",
          "[Preguntas frecuentes](https://www.shotcut.org/FAQ/) — requisitos y privacidad.",
          "[Código de la voz sintética](https://github.com/mltframework/shotcut/blob/master/src/jobs/kokorodokijob.cpp) — imagen de 13,2 GB.",
          "[Ficha de Microsoft Store](https://apps.microsoft.com/detail/9PLNFFL3P6LR) — precio.",
          "[Hilo del foro](https://forum.shotcut.org/t/51667) — respuesta del fabricante sobre whisper-cli.",
          "[Código del diálogo Speech to Text](https://github.com/mltframework/shotcut/blob/master/src/dialogs/transcribeaudiodialog.cpp) y [lista de modelos](https://github.com/mltframework/shotcut/blob/master/src/qml/extensions/whispermodel.qml), leídos el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de OpenChatCut](/es/power-local-llm/openchatcut-review) — edición guiada por un agente en tu equipo.",
          "[Análisis de OpenShorts](/es/power-local-llm/openshorts-review) — de vídeos largos a clips cortos.",
          "[Análisis de Short Video Factory](/es/power-local-llm/short-video-factory-review) — vídeos cortos a partir de un prompt.",
          "[Directorio de apps de IA local](/es/directory) — el catálogo de herramientas de IA local."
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
    theme: "Image & Video Generation",
    title: "Shotcut Análise: editor grátis com legendas por IA local",
    seoTitle: "Shotcut Análise: editor grátis com legendas por IA local",
    intro: "O [Shotcut](https://www.shotcut.org) é um editor de vídeo gratuito e de código aberto para Windows, macOS e Linux, da Meltytech, LLC. Dois recursos de IA rodam no seu computador: legendas a partir da fala e fala a partir de texto.",
    metaDescription: "Análise do Shotcut: editor de vídeo grátis (GPLv3) que cria legendas no seu computador com whisper.cpp e pode lê-las em voz alta com o Kokoro.",
    twitterDescription: "Editor de vídeo gratuito e de código aberto: fala em legendas e texto em voz no seu computador.",
    audience: "Quem procura um editor gratuito e quer saber o que os recursos de IA local exigem, o que baixam e quanto custa a versão da loja.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do Shotcut",
    targetKeywords: [
      "shotcut análise",
      "shotcut voz para texto",
      "shotcut texto para voz",
      "shotcut legendas whisper",
      "shotcut docker kokoro",
      "editor de vídeo grátis ia local",
      "shotcut preço microsoft store"
    ],
    current_models_mentioned: [
      "Whisper",
      "Kokoro"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "x86-64",
      "ARM64"
    ],
    leadAnswerBlock: "**O Shotcut é um editor de vídeo gratuito e de código aberto que cria legendas a partir da fala no seu computador com o whisper.cpp e também transforma texto em voz.** A voz exige Docker e uma imagem de 13,2 GB; as legendas não.",
    quickAnswerTop: {
      pt: {
        question: "O Shotcut é gratuito?",
        answer: "Sim, pelo [shotcut.org](https://www.shotcut.org/download/). Na Microsoft Store a ficha é paga: R$ 42,95 (loja brasileira), com teste gratuito.",
        bullets: [
          "A licença é GPLv3 e as perguntas frequentes permitem uso comercial.",
          "Segundo essas perguntas, não há ativação nem verificação de assinatura pela rede.",
          "Há pacotes para Windows, macOS e Linux."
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
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Shotcut?",
        anchor: "what-is-shotcut"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como criar legendas locais no Shotcut",
        anchor: "setup-guide"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "O que as fontes confirmam",
        anchor: "features"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-model-support"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Recursos de IA local e privacidade",
        anchor: "data-and-licences"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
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
        label: "Leia também",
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
            text: "O Shotcut é um editor de vídeo de desktop gratuito que transforma fala em legendas e legendas em fala sem conta na nuvem."
          },
          {
            type: "plain-terms",
            text: "Você edita no próprio computador; os dois ajudantes de IA baixam os modelos uma vez e depois funcionam localmente."
          }
        ],
        items: [
          "Versão atual 26.11.15; o último commit do projeto é de 31 de dezembro de 2026.",
          "O reconhecimento de voz usa o whisper.cpp; você escolhe e baixa o modelo na caixa de diálogo.",
          "O texto para voz usa o modelo Kokoro por meio de uma imagem Docker com nove opções de idioma.",
          "É um editor de linha do tempo clássico; as fontes não citam corte automático nem assistente de IA."
        ],
        callouts: [
          {
            type: "note",
            text: "Com base no site oficial, nas notas de versão e no código-fonte lidos em 1º de janeiro de 2027. A PromptQuorum não executou o Shotcut, então não avalia a qualidade da transcrição nem da voz."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Disco e downloads:** reserve a imagem Docker de 13,2 GB para narração e um modelo de fala para legendas.",
          "**Limites conhecidos:** o desenvolvedor espera erros ocasionais de transcrição e diz que não vai incluir mais vozes nem idiomas.",
          "**Atualize antes:** a versão 26.9.27 corrigiu falhas de segurança nos downloads de atualização e do Whisper (um HTTPS com falha era refeito por HTTP).",
          "**Alternativa:** se quiser que a ferramenta corte por você, veja a comparação abaixo."
        ]
      },
      overview: {
        id: "what-is-shotcut",
        title: "O que é o Shotcut?",
        content: [
          "**O Shotcut é um editor de vídeo não linear e multiplataforma, baseado no framework MLT, sob licença GPLv3.** Dan Dennedy é o desenvolvedor principal e a Meltytech, LLC detém a marca.",
          "Ele abre muitos formatos com o FFmpeg, edita em várias faixas sem importar e pode exportar com codificação por hardware."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Baixe o Shotcut em [shotcut.org](https://www.shotcut.org/download/); o site diz que a garantia contra malware vale somente para esses downloads.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Windows",
            "Como obter": "[Instalador ou zip portátil](https://www.shotcut.org/download/), x86-64 e ARM"
          },
          {
            "Opção": "macOS",
            "Como obter": "DMG universal, macOS 12 a 27"
          },
          {
            "Opção": "Linux",
            "Como obter": "AppImage, tar portátil, Snap, Flathub"
          },
          {
            "Opção": "Microsoft Store",
            "Como obter": "R$ 42,95, teste grátis; atualização automática, sem anúncios"
          },
          {
            "Opção": "Site",
            "Como obter": "[shotcut.org](https://www.shotcut.org)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/mltframework/shotcut](https://github.com/mltframework/shotcut)"
          }
        ],
        note: "Preço lido no catálogo da Microsoft Store em 25 de dezembro de 2026; o download pelo site não custa nada e o site exibe publicidade."
      },
      setup: {
        id: "setup-guide",
        title: "Como criar legendas locais no Shotcut",
        content: [
          "**Baixe o Shotcut, adicione seu clipe e rode o Speech to Text no painel de legendas, como descrevem as [notas de versão](https://www.shotcut.org/download/releasenotes/).**"
        ],
        numberedItems: [
          "Baixe o instalador atual em [shotcut.org](https://www.shotcut.org/download/); o site oferece somas SHA-256.",
          "Abra o vídeo e coloque-o na linha do tempo.",
          "No menu do painel Subtitles, escolha Speech to Text.",
          "Escolha o idioma e baixe um modelo quando o Shotcut pedir; ele mostra o espaço necessário.",
          "Marque as trilhas com fala e inicie: uma tarefa exporta o áudio e outra o converte em texto.",
          "Confira a nova trilha de legendas com o áudio e exporte em SRT ou grave as legendas no vídeo."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        itemHeadings: true,
        content: [
          "**O editor exige pouco; a narração acrescenta o Docker.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "Sistema",
            "O que dizem as fontes": "Windows 10 (1809) ou 11 64 bits, macOS 12-27, Linux glibc 2.35+"
          },
          {
            Item: "RAM",
            "O que dizem as fontes": "4 GB em SD, 8 GB em HD, 16 GB em 4K"
          },
          {
            Item: "CPU",
            "O que dizem as fontes": "x86-64 ou ARM 64 bits; 4 núcleos em HD, 8 em 4K"
          },
          {
            Item: "Narração",
            "O que dizem as fontes": "Docker e uma imagem de 13,2 GB"
          },
          {
            Item: "No Linux",
            "O que dizem as fontes": "Use o Docker de verdade, não o Podman"
          }
        ]
      },
      features: {
        id: "features",
        title: "Recursos de IA local",
        content: [
          "**O Shotcut transforma, no seu computador, fala em legendas e texto em voz.**"
        ],
        items: [
          "**O reconhecimento de voz** cria uma faixa de legendas com whisper.cpp; os modelos, de cerca de 32 MB a 3,1 GB, vêm do Hugging Face.",
          "**GPU:** Metal no Apple Silicon e, desde a versão 26.4, Vulkan no Windows e Linux; se falhar, a tarefa é refeita sem GPU.",
          "**O texto para voz** narra notas ou legendas em inglês americano e britânico, espanhol, francês, hindi, italiano, português, japonês e mandarim.",
          "**As legendas** podem ser importadas e exportadas em SRT, VTT, ASS ou SSA e gravadas na imagem."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Suporte a modelos locais",
        content: [
          "**A [lista de modelos](https://github.com/mltframework/shotcut/blob/master/src/qml/extensions/whispermodel.qml) traz modelos whisper.cpp do Hugging Face; a voz usa o Kokoro.**"
        ],
        items: [
          "**Pequeno:** o modelo tiny quantizado tem cerca de 32 MB.",
          "**Grande:** chegam a cerca de 3,1 GB; segundo o desenvolvedor, um modelo maior é mais lento.",
          "**Vozes:** Kokoro via Docker, com inglês americano e britânico, espanhol, francês, híndi, italiano, português, japonês e mandarim.",
          "**Builds próprias:** segundo resposta do desenvolvedor no [fórum](https://forum.shotcut.org/t/51667), builds que não são do projeto precisam do whisper-cli instalado à parte."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        content: [
          "**São opções das janelas do Shotcut, não resultado de teste.**"
        ],
        items: [
          "**Legendar uma entrevista:** rode o Speech to Text na trilha de fala e defina um tamanho máximo de linha.",
          "**Traduzir ao transcrever:** marque Translate to English se o áudio for em outro idioma.",
          "**Indicar sons:** marque Include non-spoken sounds.",
          "**Narrar notas:** rode o Text to Speech em notas ou legendas e escolha idioma, voz e velocidade."
        ]
      },
      privacy: {
        id: "data-and-licences",
        title: "Privacidade e downloads",
        content: [
          "**As perguntas frequentes do Shotcut dizem que o software não coleta, armazena nem compartilha dados pessoais e não envia estatísticas de uso.** Elas citam a Microsoft Store como exceção, regida pela declaração da Microsoft.",
          "O download de modelos e da imagem precisa de internet uma vez. O fórum tem política de privacidade própria e é um serviço separado."
        ],
        callouts: [
          {
            type: "note",
            text: "Essa é uma declaração do desenvolvedor."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Usar uma cópia antiga.** A versão 26.9.27 corrigiu falhas de segurança na atualização e no download do Whisper; atualize antes.",
          "**Esperar texto perfeito.** O desenvolvedor prevê erros ocasionais; revise as legendas.",
          "**Narração entrecortada.** As [notas de versão](https://www.shotcut.org/download/releasenotes/) sugerem aumentar a velocidade ou a duração das legendas e evitar itens com várias linhas.",
          "**Podman no Linux.** Para a voz, o desenvolvedor pede o Docker de verdade, não o Podman.",
          "**Baixar em outro lugar.** A promessa contra malware vale só para downloads do shotcut.org."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve e para quem não serve",
        items: [
          "**Serve:** para quem quer um editor gratuito com linha do tempo e legendas sem enviar o material.",
          "**Pense bem:** sem Docker ou sem 13,2 GB livres, use outra ferramenta para narrar.",
          "**Não é para você:** se espera que uma IA escolha os melhores momentos ou edite por chat."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concorrentes e alternativas",
        itemHeadings: true,
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[OpenChatCut](/pt/power-local-llm/openchatcut-review)",
            Plataformas: "Windows, macOS, Linux",
            "Preço / licença": "Edição aberta (AGPL-3.0) / Pro paga",
            "Principal diferença": "Um agente edita a linha do tempo por chat ou MCP"
          },
          {
            App: "[OpenShorts](/pt/power-local-llm/openshorts-review)",
            Plataformas: "Web, Docker",
            "Preço / licença": "Núcleo MIT auto-hospedado / serviço pago",
            "Principal diferença": "Transforma vídeos longos em cortes verticais legendados"
          },
          {
            App: "[Short Video Factory](/pt/power-local-llm/short-video-factory-review)",
            Plataformas: "Windows, macOS, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Monta vídeos curtos a partir de um prompt"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Shotcut envia meu vídeo para gerar legendas?",
            a: "As notas descrevem duas tarefas locais: exportar o áudio e convertê-lo em texto com o whisper.cpp. Nenhum envio é descrito."
          },
          {
            q: "Dá para adicionar mais vozes?",
            a: "O desenvolvedor diz que não: o motor é o Kokorodoki e o modelo é o Kokoro, e pede que não solicitem mais idiomas ou vozes."
          },
          {
            q: "Por que o reconhecimento falha na minha compilação Linux?",
            a: "Uma resposta do desenvolvedor no fórum diz que compilações de terceiros não trazem o whisper-cli, que precisa ser instalado à parte. ([Tópico do fórum](https://forum.shotcut.org/t/51667))"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Shotcut é uma boa escolha para quem quer um editor gratuito e tradicional com legendas geradas na própria máquina. A narração é a parte pesada: Docker e 13,2 GB."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Página de download](https://www.shotcut.org/download/) — versão e plataformas.",
          "[Notas de versão](https://www.shotcut.org/download/releasenotes/) — recursos de voz e correção de segurança.",
          "[Perguntas frequentes](https://www.shotcut.org/FAQ/) — requisitos e privacidade.",
          "[Código do texto para voz](https://github.com/mltframework/shotcut/blob/master/src/jobs/kokorodokijob.cpp) — imagem de 13,2 GB.",
          "[Ficha na Microsoft Store](https://apps.microsoft.com/detail/9PLNFFL3P6LR) — preço.",
          "[Tópico do fórum](https://forum.shotcut.org/t/51667) — resposta do desenvolvedor sobre o whisper-cli.",
          "[Código da janela Speech to Text](https://github.com/mltframework/shotcut/blob/master/src/dialogs/transcribeaudiodialog.cpp) e [lista de modelos](https://github.com/mltframework/shotcut/blob/master/src/qml/extensions/whispermodel.qml), lidos em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do OpenChatCut](/pt/power-local-llm/openchatcut-review) — edição conduzida por agente no seu computador.",
          "[Análise do OpenShorts](/pt/power-local-llm/openshorts-review) — de vídeos longos a cortes curtos.",
          "[Análise do Short Video Factory](/pt/power-local-llm/short-video-factory-review) — vídeos curtos a partir de um prompt.",
          "[Diretório de apps de IA local](/pt/directory) — o catálogo de ferramentas de IA local."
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
    theme: "Image & Video Generation",
    title: "Shotcutレビュー：ローカルAI字幕が無料の編集ソフト",
    seoTitle: "Shotcutレビュー：ローカルAI字幕が無料の編集ソフト",
    intro: "[Shotcut](https://www.shotcut.org)は、Meltytech, LLCが提供するWindows・macOS・Linux向けの無料オープンソース動画編集ソフトです。音声から字幕、テキストから音声を作る2つのAI機能が自分のパソコン上で動きます。",
    metaDescription: "Shotcutレビュー。無料のGPLv3動画編集ソフトで、whisper.cppで字幕を自分のPC上で作り、Kokoroモデルで読み上げることもできます。音声機能にはDockerを使います。",
    twitterDescription: "音声を字幕に、テキストを音声に。自分のPCで動く無料のオープンソース動画編集ソフト。",
    audience: "無料の動画編集ソフトを探していて、ローカルAI機能の要件、ダウンロード内容、ストア版の価格を知りたい方。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Shotcut レビュー",
    targetKeywords: [
      "shotcut レビュー",
      "shotcut 文字起こし",
      "shotcut 読み上げ",
      "shotcut 字幕 whisper",
      "shotcut docker kokoro",
      "無料 動画編集 ローカルAI",
      "shotcut microsoftストア 価格"
    ],
    current_models_mentioned: [
      "Whisper",
      "Kokoro"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "x86-64",
      "ARM64"
    ],
    leadAnswerBlock: "**Shotcutは無料のオープンソース動画編集ソフトで、whisper.cppを使って音声から字幕を自分のPC上で作成でき、テキストの読み上げもできます。** 読み上げにはDockerと13.2GBのイメージが必要ですが、字幕には不要です。",
    quickAnswerTop: {
      ja: {
        question: "Shotcutは無料ですか？",
        answer: "[shotcut.org](https://www.shotcut.org/download/)からは無料です。Microsoftストアでは無料試用つきの有料版で、価格は¥1,350（日本ストア）です。",
        bullets: [
          "ライセンスはGPLv3で、FAQは商用利用を認めています。",
          "FAQによると、有効化や契約確認のための通信はありません。",
          "Windows・macOS・Linux向けの配布物があります。"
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
        label: "インストール前に",
        anchor: "before-you-install"
      },
      {
        label: "Shotcutとは？",
        anchor: "what-is-shotcut"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Shotcutでローカル字幕を作る手順",
        anchor: "setup-guide"
      },
      {
        label: "動作要件",
        anchor: "requirements"
      },
      {
        label: "情報源で確認できること",
        anchor: "features"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-model-support"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "ローカルAI機能とプライバシー",
        anchor: "data-and-licences"
      },
      {
        label: "よくある間違い",
        anchor: "common-mistakes"
      },
      {
        label: "向いている人・向かない人",
        anchor: "who-should-use"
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
        label: "まとめ",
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
            text: "Shotcutは、クラウドのアカウントなしで音声を字幕に、字幕を音声にできる無料のデスクトップ動画編集ソフトです。"
          },
          {
            type: "plain-terms",
            text: "編集は自分のパソコンで行い、2つのAI機能はモデルを一度ダウンロードすれば端末内で動きます。"
          }
        ],
        items: [
          "現行版は26.11.15で、プロジェクトの最新コミットは2026年12月31日です。",
          "音声認識はwhisper.cppを使い、モデルはダイアログで選んでダウンロードします。",
          "読み上げはKokoroモデルをDockerイメージで動かし、言語は9種類から選べます。",
          "従来型のタイムライン編集ソフトで、情報源に自動切り抜きやAI編集アシスタントの記載はありません。"
        ],
        callouts: [
          {
            type: "note",
            text: "2027年1月1日に読んだ公式サイト、リリースノート、ソースコードに基づきます。PromptQuorumは実行していないため、認識精度と音声の品質は評価していません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "インストール前に",
        items: [
          "**容量とダウンロード：**ナレーションには13.2GBのDockerイメージ、字幕には音声モデルも必要です。",
          "**既知の制限：**開発元は認識ミスが時々起こるとし、音声や言語を追加しないとしています。",
          "**先に更新：**26.9.27で更新とWhisperのダウンロードの脆弱性（HTTPS失敗時にHTTPで再試行）が修正されました。古い版は避けてください。",
          "**代替：**自動で切り抜いてほしい場合は、下の比較を参照してください。"
        ]
      },
      overview: {
        id: "what-is-shotcut",
        title: "Shotcutとは？",
        content: [
          "**ShotcutはMLTフレームワークを使うクロスプラットフォームのノンリニア動画編集ソフトで、ライセンスはGPLv3です。**主開発者はDan Dennedy氏、商標はMeltytech, LLCが保有します。",
          "FFmpegで多くの形式を開き、読み込み作業なしで複数トラックを編集し、環境によってはハードウェアエンコードで書き出せます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**[shotcut.org](https://www.shotcut.org/download/)から入手してください。マルウェアがないという保証は、このサイトからのダウンロードに限るとされています。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "Windows",
            "入手方法": "[インストーラーまたはzip](https://www.shotcut.org/download/)、x86-64とARM"
          },
          {
            "項目": "macOS",
            "入手方法": "ユニバーサルDMG、macOS 12〜27"
          },
          {
            "項目": "Linux",
            "入手方法": "AppImage、ポータブルtar、Snap、Flathub"
          },
          {
            "項目": "Microsoftストア",
            "入手方法": "¥1,350（日本ストア）、試用あり。自動更新・広告なし"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[shotcut.org](https://www.shotcut.org)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/mltframework/shotcut](https://github.com/mltframework/shotcut)"
          }
        ],
        note: "価格は2026年12月25日のMicrosoftストアのカタログによります。公式サイトからのダウンロードは無料で、サイトには広告があります。"
      },
      setup: {
        id: "setup-guide",
        title: "Shotcutでローカル字幕を作る手順",
        content: [
          "**Shotcutをダウンロードし、クリップを置いて字幕パネルからSpeech to Textを実行します。[リリースノート](https://www.shotcut.org/download/releasenotes/)の流れです。**"
        ],
        numberedItems: [
          "[shotcut.org](https://www.shotcut.org/download/)から最新のインストーラーを入手します。SHA-256も公開されています。",
          "動画を開いてタイムラインに置きます。",
          "SubtitlesパネルのメニューからSpeech to Textを選びます。",
          "言語を選び、求められたらモデルをダウンロードします。必要な容量が表示されます。",
          "音声のあるトラックを選んで開始します。音声の書き出しと文字起こしの2つのジョブが動きます。",
          "新しい字幕トラックを音と照合し、SRTで書き出すか映像に焼き込みます。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "動作要件",
        itemHeadings: true,
        content: [
          "**編集ソフト本体の要件は控えめで、ナレーションにはDockerが加わります。**"
        ],
        columns: [
          "項目",
          "情報源の記載"
        ],
        rows: [
          {
            "項目": "OS",
            "情報源の記載": "64ビットWindows 10(1809)/11、macOS 12〜27、glibc 2.35以降のLinux"
          },
          {
            "項目": "メモリ",
            "情報源の記載": "SDは4GB、HDは8GB、4Kは16GB"
          },
          {
            "項目": "CPU",
            "情報源の記載": "x86-64または64ビットARM。HDは4コア、4Kは8コア"
          },
          {
            "項目": "ナレーション",
            "情報源の記載": "Dockerと13.2GBのイメージ"
          },
          {
            "項目": "Linuxの注意",
            "情報源の記載": "PodmanではなくDockerを使用"
          }
        ]
      },
      features: {
        id: "features",
        title: "ローカルAI機能",
        content: [
          "**Shotcutは自分のPC上で音声を字幕に、テキストを音声に変換します。**"
        ],
        items: [
          "**音声認識**はwhisper.cppで字幕トラックを作ります。約32MB〜3.1GBのモデルをHugging Faceから取得します。",
          "**GPU：**Apple SiliconはMetal、26.4以降はWindowsとLinuxでVulkanに対応し、失敗するとGPUなしで再試行します。",
          "**読み上げ**はメモや字幕を米英の英語、スペイン語、フランス語、ヒンディー語、イタリア語、ポルトガル語、日本語、北京語で音声化します。",
          "**字幕**はSRT、VTT、ASS、SSAの読み込みと書き出し、映像への焼き込みができます。"
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "ローカルモデル対応",
        content: [
          "**[モデル一覧](https://github.com/mltframework/shotcut/blob/master/src/qml/extensions/whispermodel.qml)にはHugging Faceのwhisper.cppモデルがあり、読み上げはKokoroを使います。**"
        ],
        items: [
          "**小型：** 量子化tinyモデルは約32MBです。",
          "**大型：** 約3.1GBまであり、開発元によると大きいモデルほど遅くなります。",
          "**音声：** Docker経由のKokoroで、米国英語と英国英語、スペイン語、フランス語、ヒンディー語、イタリア語、ポルトガル語、日本語、中国語（普通話）。",
          "**自前ビルド：** [フォーラム](https://forum.shotcut.org/t/51667)の開発元の回答によると、プロジェクト外のビルドではwhisper-cliを別途入れます。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        content: [
          "**以下はShotcutのダイアログにある項目で、テスト結果ではありません。**"
        ],
        items: [
          "**インタビューの字幕：** 話し声のトラックでSpeech to Textを実行し、1行の最大文字数を設定します。",
          "**翻訳しながら起こす：** 他言語の音声ではTranslate to Englishにチェックします。",
          "**効果音も記す：** Include non-spoken soundsにチェックします。",
          "**ノートを読み上げる：** ノートや字幕でText to Speechを実行し、言語、声、速度を選びます。"
        ]
      },
      privacy: {
        id: "data-and-licences",
        title: "プライバシーとダウンロード",
        content: [
          "**ShotcutのFAQは、本ソフトが個人情報を収集・保存・共有せず、利用統計も送らないとしています。**例外はMicrosoftストアで、Microsoftのプライバシー声明が適用されます。",
          "モデルとイメージのダウンロードには一度だけネット接続が必要です。フォーラムは別サービスで、独自のプライバシーポリシーがあります。"
        ],
        callouts: [
          {
            type: "note",
            text: "これは開発元の説明です。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**古い版を使う。** 26.9.27でアップグレードとWhisperダウンロードのセキュリティ上の欠陥が修正されています。先に更新してください。",
          "**完璧な文字起こしを期待する。** 開発元も時々の誤りを想定しています。字幕は見直してください。",
          "**読み上げが途切れる。** [リリースノート](https://www.shotcut.org/download/releasenotes/)は、話速を上げるか字幕の時間を延ばし、複数行の項目を避けるよう勧めています。",
          "**LinuxでPodmanを使う。** 読み上げにはPodmanではなく本物のDockerが必要と開発元は述べています。",
          "**別の場所から入手する。** マルウェアがないという約束はshotcut.orgからの入手のみが対象です。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人・向かない人",
        items: [
          "**向いている：**素材をアップロードせず、無料のタイムライン編集と字幕が欲しい方。",
          "**要検討：**Dockerを導入できない、13.2GBを確保できない場合は、ナレーションに別のツールを使ってください。",
          "**不向き：**AIに見どころの選定やチャット編集を任せたい方。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "競合と代替ツール",
        itemHeadings: true,
        columns: [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[OpenChatCut](/ja/power-local-llm/openchatcut-review)",
            "対応環境": "Windows, macOS, Linux",
            "価格／ライセンス": "無料版(AGPL-3.0)／有料Pro",
            "主な違い": "AIエージェントがチャットやMCPで編集"
          },
          {
            "アプリ": "[OpenShorts](/ja/power-local-llm/openshorts-review)",
            "対応環境": "Web, Docker",
            "価格／ライセンス": "MITコアを自前運用／有料サービス",
            "主な違い": "長尺動画を字幕つき縦型クリップに変換"
          },
          {
            "アプリ": "[Short Video Factory](/ja/power-local-llm/short-video-factory-review)",
            "対応環境": "Windows, macOS, Linux",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "プロンプトと素材から短尺動画を作成"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "字幕作成で動画はアップロードされますか？",
            a: "リリースノートは、音声の書き出しとwhisper.cppでの文字化という2つの端末内処理を説明しています。アップロードの記載はありません。"
          },
          {
            q: "読み上げの声は増やせますか？",
            a: "開発元は増やさないとしています。エンジンはKokorodoki、モデルはKokoroで、追加の要望はしないよう求めています。"
          },
          {
            q: "自分でビルドしたLinux版で認識が失敗するのはなぜ？",
            a: "フォーラムの開発元の回答によると、公式以外のビルドにはwhisper-cliが含まれず、別途導入が必要です。 ([フォーラムの投稿](https://forum.shotcut.org/t/51667))"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "自分のパソコンで字幕を作れる、無料の一般的な動画編集ソフトが欲しいなら妥当な選択です。負担が大きいのはナレーションで、Dockerと13.2GBが必要です。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[ダウンロードページ](https://www.shotcut.org/download/) — 版と対応環境。",
          "[リリースノート](https://www.shotcut.org/download/releasenotes/) — 音声機能と脆弱性修正。",
          "[FAQ](https://www.shotcut.org/FAQ/) — 要件とプライバシー。",
          "[読み上げのソースコード](https://github.com/mltframework/shotcut/blob/master/src/jobs/kokorodokijob.cpp) — 13.2GBのイメージ。",
          "[Microsoftストア](https://apps.microsoft.com/detail/9PLNFFL3P6LR) — 価格。",
          "[フォーラムの投稿](https://forum.shotcut.org/t/51667) — whisper-cliに関する開発元の回答。",
          "[Speech to Textダイアログのソース](https://github.com/mltframework/shotcut/blob/master/src/dialogs/transcribeaudiodialog.cpp)と[モデル一覧](https://github.com/mltframework/shotcut/blob/master/src/qml/extensions/whispermodel.qml)、2027年1月1日確認。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[OpenChatCutレビュー](/ja/power-local-llm/openchatcut-review) — 自分の環境でエージェントが動画を編集。",
          "[OpenShortsレビュー](/ja/power-local-llm/openshorts-review) — 長尺動画を短いクリップに。",
          "[Short Video Factoryレビュー](/ja/power-local-llm/short-video-factory-review) — プロンプトから短尺動画を作成。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ローカルAIツールの一覧。"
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
    theme: "Image & Video Generation",
    title: "Shotcut评测：本地AI生成字幕的免费剪辑软件",
    seoTitle: "Shotcut评测：本地AI生成字幕的免费剪辑软件",
    intro: "[Shotcut](https://www.shotcut.org) 是 Meltytech, LLC 推出的免费开源视频剪辑软件，支持 Windows、macOS 和 Linux。它有两项在本机运行的 AI 功能：语音生成字幕、文字生成语音。",
    metaDescription: "Shotcut评测：免费的 GPLv3 视频剪辑软件，用 whisper.cpp 在自己电脑上生成字幕，还能用 Kokoro 模型朗读，语音功能需要 Docker。",
    twitterDescription: "免费开源剪辑软件：在本机把语音转成字幕、把文字转成语音。",
    audience: "想找免费剪辑软件，并想了解本地 AI 功能的要求、下载内容和商店版价格的读者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Shotcut 评测",
    targetKeywords: [
      "shotcut 评测",
      "shotcut 语音转文字",
      "shotcut 文字转语音",
      "shotcut 字幕 whisper",
      "shotcut docker kokoro",
      "免费视频剪辑 本地 AI",
      "shotcut 微软商店价格"
    ],
    current_models_mentioned: [
      "Whisper",
      "Kokoro"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "x86-64",
      "ARM64"
    ],
    leadAnswerBlock: "**Shotcut 是一款免费开源视频剪辑软件，可用 whisper.cpp 在自己电脑上把语音生成字幕，也能把文字转成语音。** 语音功能需要 Docker 和 13.2 GB 镜像，字幕不需要。",
    quickAnswerTop: {
      zh: {
        question: "Shotcut 免费吗？",
        answer: "从 [shotcut.org](https://www.shotcut.org/download/) 下载是免费的。微软商店中的版本是付费项目，价格 $11.49（美国区商店），可免费试用。",
        bullets: [
          "许可证为 GPLv3，常见问题说明允许商业使用。",
          "据常见问题，激活和订阅检查都不需要联网。",
          "Windows、macOS、Linux 均有安装包。"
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
        label: "安装前须知",
        anchor: "before-you-install"
      },
      {
        label: "Shotcut是什么？",
        anchor: "what-is-shotcut"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何在 Shotcut 中生成本地字幕",
        anchor: "setup-guide"
      },
      {
        label: "运行要求",
        anchor: "requirements"
      },
      {
        label: "来源可确认的功能",
        anchor: "features"
      },
      {
        label: "本地模型支持",
        anchor: "local-model-support"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "本地 AI 功能与隐私",
        anchor: "data-and-licences"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "适合与不适合的人",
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
            text: "Shotcut 是一款免费桌面剪辑软件，无需云账号即可把语音转成字幕、把字幕转成语音。"
          },
          {
            type: "plain-terms",
            text: "剪辑在自己的电脑上完成；两项 AI 功能只需下载一次模型，之后在本机运行。"
          }
        ],
        items: [
          "当前版本 26.11.15，项目最新提交日期为 2026年12月31日。",
          "语音识别使用 whisper.cpp，在对话框中选择并下载模型。",
          "语音合成通过 Docker 镜像运行 Kokoro 模型，提供九种语言选项。",
          "它是传统时间线剪辑软件，资料中未提到自动切片或 AI 剪辑助手。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据 2027年1月1日读取的官网、更新日志和源代码。PromptQuorum 未运行过该软件，因此不评价识别和语音质量。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装前须知",
        items: [
          "**磁盘与下载：**配音需要 13.2 GB 的 Docker 镜像，字幕还需要语音模型。",
          "**已知限制：**开发方表示偶尔会有识别错误，并称不会增加更多音色或语言。",
          "**先更新：**26.9.27 版修复了升级和 Whisper 下载的安全漏洞（HTTPS 失败后会改用 HTTP 重试），请勿使用更旧版本。",
          "**替代方案：**如果想让工具自动剪辑，请看下面的对比。"
        ]
      },
      overview: {
        id: "what-is-shotcut",
        title: "Shotcut是什么？",
        content: [
          "**Shotcut 是基于 MLT 框架的跨平台非线性视频剪辑软件，采用 GPLv3 许可。**主要开发者是 Dan Dennedy，商标归 Meltytech, LLC 所有。",
          "它借助 FFmpeg 打开多种格式，无需导入即可多轨剪辑，并可在支持的设备上使用硬件编码导出。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**请从 [shotcut.org](https://www.shotcut.org/download/) 下载；官网称其无恶意软件承诺仅适用于从该站下载的文件。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "Windows",
            "获取方式": "[安装程序或便携 zip](https://www.shotcut.org/download/)，x86-64 与 ARM"
          },
          {
            "项目": "macOS",
            "获取方式": "通用 DMG，macOS 12 至 27"
          },
          {
            "项目": "Linux",
            "获取方式": "AppImage、便携 tar、Snap、Flathub"
          },
          {
            "项目": "微软商店",
            "获取方式": "$11.49（美国区），可试用；自动更新、无广告"
          },
          {
            "项目": "官网",
            "获取方式": "[shotcut.org](https://www.shotcut.org)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/mltframework/shotcut](https://github.com/mltframework/shotcut)"
          }
        ],
        note: "价格取自 2026年12月25日的微软商店目录；官网下载不收费，但官网有广告。"
      },
      setup: {
        id: "setup-guide",
        title: "如何在 Shotcut 中生成本地字幕",
        content: [
          "**下载 Shotcut，放入片段，在字幕面板运行 Speech to Text，步骤见[更新日志](https://www.shotcut.org/download/releasenotes/)。**"
        ],
        numberedItems: [
          "从 [shotcut.org](https://www.shotcut.org/download/) 下载最新安装程序，网站提供 SHA-256 校验值。",
          "打开视频并放到时间线上。",
          "在 Subtitles 面板菜单中选择 Speech to Text。",
          "选择语言，按提示下载模型；界面会显示所需空间。",
          "勾选含语音的轨道后开始：一个任务导出音频，另一个转成文字。",
          "对照声音检查新字幕轨，再导出 SRT 或把字幕压进画面。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "运行要求",
        itemHeadings: true,
        content: [
          "**剪辑软件本身要求不高，配音功能额外需要 Docker。**"
        ],
        columns: [
          "项目",
          "来源说明"
        ],
        rows: [
          {
            "项目": "系统",
            "来源说明": "64位 Windows 10(1809)/11、macOS 12-27、glibc 2.35 以上 Linux"
          },
          {
            "项目": "内存",
            "来源说明": "标清 4 GB、高清 8 GB、4K 16 GB"
          },
          {
            "项目": "处理器",
            "来源说明": "x86-64 或 64位 ARM；高清 4 核，4K 8 核"
          },
          {
            "项目": "配音",
            "来源说明": "Docker 加 13.2 GB 镜像"
          },
          {
            "项目": "Linux 提示",
            "来源说明": "使用真正的 Docker，而非 Podman"
          }
        ]
      },
      features: {
        id: "features",
        title: "本地 AI 功能",
        content: [
          "**Shotcut 在你的电脑上把语音变成字幕、把文字变成语音。**"
        ],
        items: [
          "**语音识别**用 whisper.cpp 生成字幕轨道；约 32 MB 至 3.1 GB 的模型从 Hugging Face 下载。",
          "**GPU：**Apple Silicon 使用 Metal，26.4 版起 Windows 和 Linux 支持 Vulkan；失败时会改为不用 GPU 重试。",
          "**语音合成**可把备注或字幕读成美式和英式英语、西班牙语、法语、印地语、意大利语、葡萄牙语、日语和普通话。",
          "**字幕**支持导入导出 SRT、VTT、ASS、SSA，并可烧录到画面。"
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "本地模型支持",
        content: [
          "**[模型列表](https://github.com/mltframework/shotcut/blob/master/src/qml/extensions/whispermodel.qml)提供来自 Hugging Face 的 whisper.cpp 模型，语音合成使用 Kokoro。**"
        ],
        items: [
          "**小模型：** 量化版 tiny 约 32 MB。",
          "**大模型：** 最大约 3.1 GB；开发方表示模型越大越慢。",
          "**语音：** 通过 Docker 运行 Kokoro，支持美式和英式英语、西班牙语、法语、印地语、意大利语、葡萄牙语、日语和普通话。",
          "**自行编译：** 据开发方在[论坛](https://forum.shotcut.org/t/51667)的回复，非官方构建需另行安装 whisper-cli。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        content: [
          "**以下是 Shotcut 对话框中的选项，并非测试结果。**"
        ],
        items: [
          "**给访谈加字幕：** 对语音轨运行 Speech to Text，并设置每行最大长度。",
          "**边识别边翻译：** 其他语言的语音可勾选 Translate to English。",
          "**标注声音：** 勾选 Include non-spoken sounds。",
          "**朗读备注：** 对备注或字幕运行 Text to Speech，选择语言、音色和语速。"
        ]
      },
      privacy: {
        id: "data-and-licences",
        title: "隐私与下载",
        content: [
          "**Shotcut 常见问题称软件不收集、不存储、不分享个人信息，也不发送使用统计。**例外是微软商店版本，适用微软的隐私声明。",
          "下载模型和镜像需要联网一次。论坛是独立服务，有自己的隐私政策。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上为开发方的说明。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**使用旧版本。** 26.9.27 修复了升级和 Whisper 下载中的安全漏洞，请先更新。",
          "**期望文字完全正确。** 开发方预计偶有识别错误，请校对字幕。",
          "**配音断断续续。** [更新日志](https://www.shotcut.org/download/releasenotes/)建议提高语速或延长字幕时长，并避免多行条目。",
          "**在 Linux 上用 Podman。** 开发方要求语音功能使用真正的 Docker，而非 Podman。",
          "**从别处下载。** 无恶意软件的承诺只适用于 shotcut.org 的下载。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合与不适合的人",
        items: [
          "**适合：**想要免费时间线剪辑、且不上传素材就能生成字幕的人。",
          "**需斟酌：**无法安装 Docker 或腾不出 13.2 GB 时，请用其他工具配音。",
          "**不适合：**希望 AI 挑选精彩片段或对话式剪辑的人。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "竞品与替代方案",
        itemHeadings: true,
        columns: [
          "应用",
          "平台",
          "价格／许可",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[OpenChatCut](/zh/power-local-llm/openchatcut-review)",
            "平台": "Windows, macOS, Linux",
            "价格／许可": "开源版(AGPL-3.0)免费／Pro 付费",
            "主要区别": "AI 代理通过对话或 MCP 剪辑时间线"
          },
          {
            "应用": "[OpenShorts](/zh/power-local-llm/openshorts-review)",
            "平台": "Web, Docker",
            "价格／许可": "MIT 核心自托管／付费托管",
            "主要区别": "把长视频切成带字幕的竖屏短片"
          },
          {
            "应用": "[Short Video Factory](/zh/power-local-llm/short-video-factory-review)",
            "平台": "Windows, macOS, Linux",
            "价格／许可": "免费／AGPL-3.0",
            "主要区别": "用提示词和素材生成短视频"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "生成字幕时视频会上传吗？",
            a: "更新日志描述的是两个本机任务：导出音频，再用 whisper.cpp 转成文字，未提及上传。"
          },
          {
            q: "能增加语音合成的音色吗？",
            a: "开发方表示不能：引擎是 Kokorodoki，模型是 Kokoro，并请用户不要要求增加语言或音色。"
          },
          {
            q: "自行编译的 Linux 版为什么识别失败？",
            a: "开发方在论坛回复称，非官方版本不包含 whisper-cli，需要另行安装。 ([论坛帖子](https://forum.shotcut.org/t/51667))"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果想要一款免费的传统剪辑软件，并在自己电脑上生成字幕，Shotcut 是稳妥的选择。配音部分较重：需要 Docker 和 13.2 GB。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[下载页面](https://www.shotcut.org/download/) — 版本与平台。",
          "[更新日志](https://www.shotcut.org/download/releasenotes/) — 语音功能与安全修复。",
          "[常见问题](https://www.shotcut.org/FAQ/) — 要求与隐私。",
          "[语音合成源代码](https://github.com/mltframework/shotcut/blob/master/src/jobs/kokorodokijob.cpp) — 13.2 GB 镜像。",
          "[微软商店页面](https://apps.microsoft.com/detail/9PLNFFL3P6LR) — 价格。",
          "[论坛帖子](https://forum.shotcut.org/t/51667) — 开发方关于 whisper-cli 的回复。",
          "[Speech to Text 对话框源码](https://github.com/mltframework/shotcut/blob/master/src/dialogs/transcribeaudiodialog.cpp)与[模型列表](https://github.com/mltframework/shotcut/blob/master/src/qml/extensions/whispermodel.qml)，2027年1月1日查阅。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[OpenChatCut 评测](/zh/power-local-llm/openchatcut-review) — 在本机由代理完成剪辑。",
          "[OpenShorts 评测](/zh/power-local-llm/openshorts-review) — 把长视频变成短片。",
          "[Short Video Factory 评测](/zh/power-local-llm/short-video-factory-review) — 用提示词生成短视频。",
          "[本地 AI 应用目录](/zh/directory) — 本地 AI 工具总览。"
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
    theme: "Image & Video Generation",
    title: "مراجعة Shotcut: محرر فيديو مجاني بترجمات محلية",
    seoTitle: "مراجعة Shotcut: محرر فيديو مجاني بترجمات محلية",
    intro: "[Shotcut](https://www.shotcut.org) محرر فيديو مجاني مفتوح المصدر لأنظمة Windows وmacOS وLinux من شركة Meltytech, LLC. يضم ميزتين بالذكاء الاصطناعي تعملان على جهازك: ترجمة نصية من الكلام، وكلام من النص.",
    metaDescription: "مراجعة Shotcut: محرر فيديو مجاني (GPLv3) ينشئ ترجمات على جهازك عبر whisper.cpp ويمكنه قراءتها بنموذج Kokoro، وميزة الصوت تستخدم Docker.",
    twitterDescription: "محرر فيديو مجاني ومفتوح المصدر: الكلام إلى ترجمات والنص إلى كلام على جهازك.",
    audience: "من يبحث عن محرر فيديو مجاني ويريد معرفة متطلبات ميزات الذكاء الاصطناعي المحلي وما تنزّله وسعر نسخة المتجر.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Shotcut",
    targetKeywords: [
      "مراجعة shotcut",
      "shotcut تحويل الكلام إلى نص",
      "shotcut تحويل النص إلى كلام",
      "shotcut ترجمة whisper",
      "shotcut docker kokoro",
      "محرر فيديو مجاني ذكاء اصطناعي محلي",
      "سعر shotcut في متجر microsoft"
    ],
    current_models_mentioned: [
      "Whisper",
      "Kokoro"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "x86-64",
      "ARM64"
    ],
    leadAnswerBlock: "**Shotcut محرر فيديو مجاني ومفتوح المصدر ينشئ ترجمات من الكلام على جهازك عبر whisper.cpp، ويحوّل النص إلى كلام أيضًا.** ميزة الصوت تحتاج إلى Docker وصورة بحجم 13.2 GB، أما الترجمات فلا.",
    quickAnswerTop: {
      ar: {
        question: "هل Shotcut مجاني؟",
        answer: "نعم من [shotcut.org](https://www.shotcut.org/download/). أما في متجر Microsoft فهو إصدار مدفوع بسعر $11.49 (المتجر الأمريكي) مع تجربة مجانية.",
        bullets: [
          "الترخيص GPLv3، وتقول الأسئلة الشائعة إن الاستخدام التجاري مسموح.",
          "وتقول أيضًا إنه لا يلزم اتصال بالشبكة للتفعيل أو للتحقق من اشتراك.",
          "تتوفر حزم لأنظمة Windows وmacOS وLinux."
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
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Shotcut؟",
        anchor: "what-is-shotcut"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إنشاء ترجمات محلية في Shotcut",
        anchor: "setup-guide"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "ما تؤكده المصادر",
        anchor: "features"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-model-support"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "ميزات الذكاء الاصطناعي المحلي والخصوصية",
        anchor: "data-and-licences"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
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
            text: "Shotcut محرر فيديو مكتبي مجاني يحوّل الكلام إلى ترجمة نصية والترجمة النصية إلى كلام دون حساب سحابي."
          },
          {
            type: "plain-terms",
            text: "تحرّر على جهازك؛ وتنزّل الميزتان نماذجهما مرة واحدة ثم تعملان محليًا."
          }
        ],
        items: [
          "الإصدار الحالي 26.11.15، وآخر commit في المشروع بتاريخ 31 ديسمبر 2026.",
          "يعتمد التعرف على الكلام على whisper.cpp، وتختار النموذج وتنزّله من نافذة الحوار.",
          "يعمل تحويل النص إلى كلام بنموذج Kokoro عبر صورة Docker مع تسعة خيارات لغوية.",
          "هو محرر تقليدي بخط زمني، ولا تذكر المصادر قصًا تلقائيًا ولا مساعد تحرير بالذكاء الاصطناعي."
        ],
        callouts: [
          {
            type: "note",
            text: "بالاستناد إلى الموقع الرسمي وملاحظات الإصدار والشفرة المصدرية المقروءة في 1 يناير 2027. لم تشغّل PromptQuorum البرنامج، لذا لا تقيّم دقة النص ولا جودة الصوت."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل التثبيت",
        items: [
          "**المساحة والتنزيلات:** خصّص 13.2 GB لصورة Docker إن أردت تعليقًا صوتيًا، ونموذج كلام إن أردت ترجمة نصية.",
          "**حدود معروفة:** يتوقع المطوّر أخطاء تعرّف أحيانًا ويقول إنه لن يضيف أصواتًا أو لغات.",
          "**حدّث أولًا:** أصلح الإصدار 26.9.27 ثغرات في تنزيلات التحديث وWhisper (كان فشل HTTPS يُعاد عبر HTTP)، فلا تستخدم نسخة أقدم.",
          "**بديل:** إن أردت أداة تقص بدلًا عنك فانظر المقارنة أدناه."
        ]
      },
      overview: {
        id: "what-is-shotcut",
        title: "ما هو Shotcut؟",
        content: [
          "**Shotcut محرر فيديو غير خطي متعدد المنصات مبني على إطار MLT وبترخيص GPLv3.** مطوّره الرئيسي Dan Dennedy وتملك Meltytech, LLC العلامة التجارية.",
          "يفتح صيغًا كثيرة عبر FFmpeg، ويحرّر على عدة مسارات دون استيراد، ويمكنه التصدير بالترميز العتادي."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**نزّل Shotcut من [shotcut.org](https://www.shotcut.org/download/)؛ ويذكر الموقع أن تعهده بالخلو من البرمجيات الخبيثة يخص هذه التنزيلات وحدها.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "Windows",
            "طريقة الحصول": "[مثبّت أو zip محمول](https://www.shotcut.org/download/)، ‏x86-64 وARM"
          },
          {
            "الخيار": "macOS",
            "طريقة الحصول": "ملف DMG شامل، macOS 12 إلى 27"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "AppImage وtar محمول وSnap وFlathub"
          },
          {
            "الخيار": "متجر Microsoft",
            "طريقة الحصول": "$11.49، تجربة مجانية؛ تحديث تلقائي دون إعلانات"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[shotcut.org](https://www.shotcut.org)"
          },
          {
            "الخيار": "الشفرة المصدرية",
            "طريقة الحصول": "[github.com/mltframework/shotcut](https://github.com/mltframework/shotcut)"
          }
        ],
        note: "السعر من فهرس متجر Microsoft بتاريخ 25 ديسمبر 2026؛ التنزيل من الموقع مجاني ويعرض الموقع إعلانات."
      },
      setup: {
        id: "setup-guide",
        title: "كيفية إنشاء ترجمات محلية في Shotcut",
        content: [
          "**نزّل Shotcut وأضف مقطعك وشغّل Speech to Text من لوحة الترجمة كما تصف [ملاحظات الإصدار](https://www.shotcut.org/download/releasenotes/).**"
        ],
        numberedItems: [
          "نزّل المثبّت الحالي من [shotcut.org](https://www.shotcut.org/download/)، ويوفر الموقع مجاميع SHA-256.",
          "افتح الفيديو وضعه على الخط الزمني.",
          "من قائمة لوحة Subtitles اختر Speech to Text.",
          "اختر اللغة ونزّل نموذجًا عندما يطلب Shotcut؛ ويعرض المساحة المطلوبة.",
          "حدّد المسارات التي فيها كلام وابدأ: مهمة تصدّر الصوت وأخرى تحوّله إلى نص.",
          "راجع مسار الترجمة الجديد مع الصوت ثم صدّر SRT أو ادمج الترجمة في الفيديو."
        ]
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات",
        itemHeadings: true,
        content: [
          "**المحرر نفسه متواضع المتطلبات، والتعليق الصوتي يضيف Docker.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "النظام",
            "ما تقوله المصادر": "Windows 10 (1809) أو 11 بـ64 بت، macOS 12-27، Linux بـ glibc 2.35+"
          },
          {
            "البند": "الذاكرة",
            "ما تقوله المصادر": "4 GB للدقة SD و8 GB للدقة HD و16 GB للدقة 4K"
          },
          {
            "البند": "المعالج",
            "ما تقوله المصادر": "x86-64 أو ARM بـ64 بت؛ 4 أنوية لـHD و8 لـ4K"
          },
          {
            "البند": "التعليق الصوتي",
            "ما تقوله المصادر": "Docker مع صورة 13.2 GB"
          },
          {
            "البند": "على Linux",
            "ما تقوله المصادر": "استخدم Docker الحقيقي لا Podman"
          }
        ]
      },
      features: {
        id: "features",
        title: "ميزات الذكاء الاصطناعي المحلي",
        content: [
          "**يحوّل Shotcut على جهازك الكلام إلى ترجمات والنص إلى كلام.**"
        ],
        items: [
          "**التعرف على الكلام** ينشئ مسار ترجمة نصية بـ whisper.cpp، وتُنزَّل نماذج من نحو 32 MB إلى 3.1 GB من Hugging Face.",
          "**المعالج الرسومي:** Metal على Apple Silicon، ومنذ الإصدار 26.4 Vulkan على Windows وLinux، وعند الفشل تُعاد المهمة دونه.",
          "**تحويل النص إلى كلام** يقرأ الملاحظات أو الترجمة بالإنجليزية الأمريكية والبريطانية والإسبانية والفرنسية والهندية والإيطالية والبرتغالية واليابانية والماندرين.",
          "**الترجمة النصية** تُستورد وتُصدَّر بصيغ SRT وVTT وASS وSSA ويمكن حرقها في الصورة."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "دعم النماذج المحلية",
        content: [
          "**تقدّم [قائمة النماذج](https://github.com/mltframework/shotcut/blob/master/src/qml/extensions/whispermodel.qml) نماذج whisper.cpp من Hugging Face، ويستخدم تحويل النص إلى كلام نموذج Kokoro.**"
        ],
        items: [
          "**صغير:** نموذج tiny المكمَّم نحو 32 ميغابايت.",
          "**كبير:** تصل النماذج إلى نحو 3.1 غيغابايت؛ ويقول المطوّر إن النموذج الأكبر أبطأ.",
          "**الأصوات:** Kokoro عبر Docker، بالإنجليزية الأمريكية والبريطانية والإسبانية والفرنسية والهندية والإيطالية والبرتغالية واليابانية والماندرين.",
          "**البناء الخاص:** وفق رد للمطوّر في [المنتدى](https://forum.shotcut.org/t/51667)، تحتاج النسخ غير الصادرة عن المشروع إلى تثبيت whisper-cli منفصلًا."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        content: [
          "**هذه خيارات في نوافذ Shotcut وليست نتيجة اختبار.**"
        ],
        items: [
          "**ترجمة مقابلة:** شغّل Speech to Text على مسار الكلام وحدّد أقصى طول للسطر.",
          "**الترجمة أثناء النسخ:** فعّل Translate to English للكلام بلغة أخرى.",
          "**ذكر الأصوات:** فعّل Include non-spoken sounds.",
          "**قراءة الملاحظات:** شغّل Text to Speech على الملاحظات أو الترجمات واختر اللغة والصوت والسرعة."
        ]
      },
      privacy: {
        id: "data-and-licences",
        title: "الخصوصية والتنزيلات",
        content: [
          "**تقول الأسئلة الشائعة إن البرنامج لا يجمع بيانات شخصية ولا يخزنها ولا يشاركها ولا يرسل تحليلات استخدام.** وتستثني متجر Microsoft حيث يسري بيان خصوصية Microsoft.",
          "يحتاج تنزيل النماذج والصورة إلى الإنترنت مرة واحدة. والمنتدى خدمة منفصلة لها سياسة خصوصية خاصة."
        ],
        callouts: [
          {
            type: "note",
            text: "هذا تصريح المطوّر."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**استخدام نسخة قديمة.** أصلح الإصدار 26.9.27 ثغرات أمنية في الترقية وتنزيل Whisper؛ فحدّث أولًا.",
          "**توقع نص مثالي.** يتوقع المطوّر أخطاء أحيانًا؛ فراجع الترجمات.",
          "**صوت متقطع.** تنصح [ملاحظات الإصدار](https://www.shotcut.org/download/releasenotes/) بزيادة سرعة الكلام أو إطالة الترجمات وتجنب العناصر متعددة الأسطر.",
          "**استخدام Podman على Linux.** يقول المطوّر إن الصوت يتطلب Docker الحقيقي لا Podman.",
          "**التنزيل من مكان آخر.** تعهّد خلو البرنامج من البرمجيات الخبيثة يخص تنزيلات shotcut.org فقط."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب ولمن لا يناسب",
        items: [
          "**يناسب:** من يريد محررًا مجانيًا بخط زمني وترجمة نصية دون رفع المواد.",
          "**فكّر مليًا:** إن تعذّر تثبيت Docker أو توفير 13.2 GB فاستخدم أداة أخرى للتعليق.",
          "**لا يناسب:** من ينتظر من الذكاء الاصطناعي اختيار اللقطات أو التحرير بالمحادثة."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "المنافسون والبدائل",
        itemHeadings: true,
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "[OpenChatCut](/ar/power-local-llm/openchatcut-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "إصدار مفتوح (AGPL-3.0) / Pro مدفوع",
            "الفرق الرئيسي": "وكيل ذكي يحرّر الخط الزمني بالمحادثة أو MCP"
          },
          {
            "التطبيق": "[OpenShorts](/ar/power-local-llm/openshorts-review)",
            "المنصات": "Web, Docker",
            "السعر / الترخيص": "نواة MIT مستضافة ذاتيًا / خدمة مدفوعة",
            "الفرق الرئيسي": "يحوّل الفيديو الطويل إلى مقاطع عمودية مترجمة"
          },
          {
            "التطبيق": "[Short Video Factory](/ar/power-local-llm/short-video-factory-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "ينشئ فيديوهات قصيرة من موجّه نصي"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يرفع Shotcut الفيديو لإنشاء الترجمة؟",
            a: "تصف ملاحظات الإصدار مهمتين محليتين: تصدير الصوت ثم تحويله إلى نص بـ whisper.cpp، دون ذكر أي رفع."
          },
          {
            q: "هل يمكن إضافة أصوات أخرى؟",
            a: "يقول المطوّر لا: المحرك Kokorodoki والنموذج Kokoro، ويطلب عدم طلب لغات أو أصوات إضافية."
          },
          {
            q: "لماذا يفشل التعرف في نسختي المبنية على Linux؟",
            a: "وفق رد المطوّر في المنتدى، النسخ غير الرسمية لا تتضمن whisper-cli ويجب تثبيته منفصلًا. ([موضوع المنتدى](https://forum.shotcut.org/t/51667))"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "Shotcut خيار معقول لمن يريد محرر فيديو مجانيًا تقليديًا بترجمة تُنشأ على جهازه. الجزء الثقيل هو التعليق الصوتي: Docker و13.2 GB."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[صفحة التنزيل](https://www.shotcut.org/download/) — الإصدار والمنصات.",
          "[ملاحظات الإصدار](https://www.shotcut.org/download/releasenotes/) — ميزات الكلام وإصلاح أمني.",
          "[الأسئلة الشائعة](https://www.shotcut.org/FAQ/) — المتطلبات والخصوصية.",
          "[شفرة تحويل النص إلى كلام](https://github.com/mltframework/shotcut/blob/master/src/jobs/kokorodokijob.cpp) — صورة 13.2 GB.",
          "[صفحة متجر Microsoft](https://apps.microsoft.com/detail/9PLNFFL3P6LR) — السعر.",
          "[موضوع المنتدى](https://forum.shotcut.org/t/51667) — رد المطوّر بشأن whisper-cli.",
          "[شيفرة نافذة Speech to Text](https://github.com/mltframework/shotcut/blob/master/src/dialogs/transcribeaudiodialog.cpp) و[قائمة النماذج](https://github.com/mltframework/shotcut/blob/master/src/qml/extensions/whispermodel.qml)، قُرئت في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "مقالات ذات صلة",
        items: [
          "[مراجعة OpenChatCut](/ar/power-local-llm/openchatcut-review) — تحرير يقوده وكيل على جهازك.",
          "[مراجعة OpenShorts](/ar/power-local-llm/openshorts-review) — من فيديو طويل إلى مقاطع قصيرة.",
          "[مراجعة Short Video Factory](/ar/power-local-llm/short-video-factory-review) — فيديو قصير من موجّه نصي.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي."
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
    theme: "Image & Video Generation",
    title: "Shotcut 리뷰: 로컬 AI 자막을 만드는 무료 편집기",
    seoTitle: "Shotcut 리뷰: 로컬 AI 자막을 만드는 무료 편집기",
    intro: "[Shotcut](https://www.shotcut.org)은 Meltytech, LLC가 만든 Windows·macOS·Linux용 무료 오픈소스 영상 편집기입니다. 음성에서 자막을, 텍스트에서 음성을 만드는 두 AI 기능이 내 컴퓨터에서 실행됩니다.",
    metaDescription: "Shotcut 리뷰: 무료 GPLv3 영상 편집기로 whisper.cpp로 내 컴퓨터에서 자막을 만들고 Kokoro 모델로 읽어 줄 수도 있습니다. 음성 기능은 Docker를 씁니다.",
    twitterDescription: "음성을 자막으로, 글을 음성으로. 내 컴퓨터에서 동작하는 무료 오픈소스 영상 편집기.",
    audience: "무료 영상 편집기를 찾으며 로컬 AI 기능의 요구 사항, 내려받는 항목, 스토어 버전 가격을 알고 싶은 분.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Shotcut 리뷰",
    targetKeywords: [
      "shotcut 리뷰",
      "shotcut 음성 인식",
      "shotcut 음성 합성",
      "shotcut 자막 whisper",
      "shotcut docker kokoro",
      "무료 영상 편집 로컬 AI",
      "shotcut 마이크로소프트 스토어 가격"
    ],
    current_models_mentioned: [
      "Whisper",
      "Kokoro"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "x86-64",
      "ARM64"
    ],
    leadAnswerBlock: "**Shotcut은 whisper.cpp로 내 컴퓨터에서 음성을 자막으로 만들고 텍스트를 음성으로도 바꿀 수 있는 무료 오픈소스 영상 편집기입니다.** 음성 기능에는 Docker와 13.2GB 이미지가 필요하지만 자막에는 필요 없습니다.",
    quickAnswerTop: {
      ko: {
        question: "Shotcut은 무료인가요?",
        answer: "[shotcut.org](https://www.shotcut.org/download/)에서는 무료입니다. 마이크로소프트 스토어 버전은 무료 체험이 있는 유료 항목으로 ₩14,400(한국 스토어)입니다.",
        bullets: [
          "라이선스는 GPLv3이며 FAQ는 상업적 사용을 허용합니다.",
          "FAQ에 따르면 활성화나 구독 확인에 네트워크가 필요하지 않습니다.",
          "Windows, macOS, Linux용 배포 파일이 있습니다."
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
        label: "설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "Shotcut란?",
        anchor: "what-is-shotcut"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "Shotcut에서 로컬 자막 만드는 방법",
        anchor: "setup-guide"
      },
      {
        label: "요구 사항",
        anchor: "requirements"
      },
      {
        label: "자료로 확인되는 기능",
        anchor: "features"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-model-support"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "로컬 AI 기능과 개인정보",
        anchor: "data-and-licences"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "적합한 사용자와 그렇지 않은 사용자",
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
            text: "Shotcut은 클라우드 계정 없이 음성을 자막으로, 자막을 음성으로 바꿀 수 있는 무료 데스크톱 영상 편집기입니다."
          },
          {
            type: "plain-terms",
            text: "편집은 내 컴퓨터에서 하고, 두 AI 기능은 모델을 한 번 내려받은 뒤 기기에서 작동합니다."
          }
        ],
        items: [
          "현재 버전은 26.11.15이며 프로젝트의 최신 커밋은 2026년 12월 31일입니다.",
          "음성 인식은 whisper.cpp를 사용하며 대화 상자에서 모델을 골라 내려받습니다.",
          "음성 합성은 Docker 이미지로 Kokoro 모델을 실행하며 언어는 아홉 가지입니다.",
          "전통적인 타임라인 편집기이며, 자료에는 자동 클립 생성이나 AI 편집 도우미가 언급되지 않습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "2027년 1월 1일에 읽은 공식 사이트, 릴리스 노트, 소스 코드를 바탕으로 합니다. PromptQuorum은 실행하지 않았으므로 인식과 음성 품질은 평가하지 않습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "설치 전 확인",
        items: [
          "**용량과 다운로드:** 더빙에는 13.2GB Docker 이미지가, 자막에는 음성 모델도 필요합니다.",
          "**알려진 제한:** 개발사는 가끔 인식 오류가 있을 수 있고 음성이나 언어를 추가하지 않는다고 밝힙니다.",
          "**먼저 업데이트:** 26.9.27에서 업데이트와 Whisper 다운로드의 보안 결함(HTTPS 실패 시 HTTP로 재시도)이 수정됐습니다. 이전 버전은 쓰지 마세요.",
          "**대안:** 도구가 대신 잘라 주길 원하면 아래 비교를 보세요."
        ]
      },
      overview: {
        id: "what-is-shotcut",
        title: "Shotcut란?",
        content: [
          "**Shotcut은 MLT 프레임워크 기반의 크로스 플랫폼 비선형 영상 편집기로 GPLv3 라이선스입니다.** 주 개발자는 Dan Dennedy이며 상표는 Meltytech, LLC가 보유합니다.",
          "FFmpeg로 다양한 형식을 열고, 가져오기 없이 여러 트랙을 편집하며, 가능한 환경에서는 하드웨어 인코딩으로 내보냅니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**[shotcut.org](https://www.shotcut.org/download/)에서 받으세요. 사이트는 악성코드가 없다는 약속이 이곳에서 받은 파일에만 해당한다고 밝힙니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "Windows",
            "받는 방법": "[설치 파일 또는 휴대용 zip](https://www.shotcut.org/download/), x86-64와 ARM"
          },
          {
            "항목": "macOS",
            "받는 방법": "유니버설 DMG, macOS 12~27"
          },
          {
            "항목": "Linux",
            "받는 방법": "AppImage, 휴대용 tar, Snap, Flathub"
          },
          {
            "항목": "마이크로소프트 스토어",
            "받는 방법": "₩14,400, 무료 체험; 자동 업데이트, 광고 없음"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[shotcut.org](https://www.shotcut.org)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/mltframework/shotcut](https://github.com/mltframework/shotcut)"
          }
        ],
        note: "가격은 2026년 12월 25일 마이크로소프트 스토어 카탈로그 기준입니다. 웹사이트 다운로드는 무료이며 사이트에는 광고가 있습니다."
      },
      setup: {
        id: "setup-guide",
        title: "Shotcut에서 로컬 자막 만드는 방법",
        content: [
          "**Shotcut을 내려받아 클립을 넣고 자막 패널에서 Speech to Text를 실행합니다. [릴리스 노트](https://www.shotcut.org/download/releasenotes/)의 흐름입니다.**"
        ],
        numberedItems: [
          "[shotcut.org](https://www.shotcut.org/download/)에서 최신 설치 파일을 받습니다. SHA-256 값도 제공됩니다.",
          "영상을 열어 타임라인에 놓습니다.",
          "Subtitles 패널 메뉴에서 Speech to Text를 고릅니다.",
          "언어를 고르고 요청되면 모델을 내려받습니다. 필요한 용량이 표시됩니다.",
          "음성이 있는 트랙을 선택해 시작합니다. 오디오 내보내기와 텍스트 변환 두 작업이 돌아갑니다.",
          "새 자막 트랙을 소리와 대조한 뒤 SRT로 내보내거나 영상에 입힙니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "요구 사항",
        itemHeadings: true,
        content: [
          "**편집기 자체의 요구 사항은 낮고, 더빙에는 Docker가 추가됩니다.**"
        ],
        columns: [
          "항목",
          "자료의 설명"
        ],
        rows: [
          {
            "항목": "운영체제",
            "자료의 설명": "64비트 Windows 10(1809)/11, macOS 12~27, glibc 2.35 이상 Linux"
          },
          {
            "항목": "메모리",
            "자료의 설명": "SD 4GB, HD 8GB, 4K 16GB"
          },
          {
            "항목": "CPU",
            "자료의 설명": "x86-64 또는 64비트 ARM, HD 4코어·4K 8코어"
          },
          {
            "항목": "더빙",
            "자료의 설명": "Docker와 13.2GB 이미지"
          },
          {
            "항목": "Linux 참고",
            "자료의 설명": "Podman이 아닌 Docker 사용"
          }
        ]
      },
      features: {
        id: "features",
        title: "로컬 AI 기능",
        content: [
          "**Shotcut은 내 컴퓨터에서 음성을 자막으로, 텍스트를 음성으로 바꿉니다.**"
        ],
        items: [
          "**음성 인식**은 whisper.cpp로 자막 트랙을 만들며, 약 32MB~3.1GB 모델을 Hugging Face에서 받습니다.",
          "**GPU:** Apple Silicon은 Metal, 26.4부터 Windows와 Linux는 Vulkan을 지원하며 실패하면 GPU 없이 다시 시도합니다.",
          "**음성 합성**은 메모나 자막을 미국·영국 영어, 스페인어, 프랑스어, 힌디어, 이탈리아어, 포르투갈어, 일본어, 표준 중국어로 읽어 줍니다.",
          "**자막**은 SRT, VTT, ASS, SSA를 가져오고 내보내며 화면에 입힐 수 있습니다."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "로컬 모델 지원",
        content: [
          "**[모델 목록](https://github.com/mltframework/shotcut/blob/master/src/qml/extensions/whispermodel.qml)은 Hugging Face의 whisper.cpp 모델을 제공하며, 음성 합성은 Kokoro를 씁니다.**"
        ],
        items: [
          "**작은 모델:** 양자화 tiny 모델은 약 32MB입니다.",
          "**큰 모델:** 약 3.1GB까지 있으며 개발사는 큰 모델일수록 느리다고 합니다.",
          "**음성:** Docker로 실행하는 Kokoro로 미국·영국 영어, 스페인어, 프랑스어, 힌디어, 이탈리아어, 포르투갈어, 일본어, 표준 중국어를 지원합니다.",
          "**직접 빌드:** [포럼](https://forum.shotcut.org/t/51667)의 개발사 답변에 따르면 프로젝트 외 빌드는 whisper-cli를 따로 설치해야 합니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        content: [
          "**Shotcut 대화 상자에 있는 항목이며 테스트 결과가 아닙니다.**"
        ],
        items: [
          "**인터뷰 자막:** 말소리 트랙에서 Speech to Text를 실행하고 한 줄 최대 길이를 정합니다.",
          "**번역하며 받아쓰기:** 다른 언어라면 Translate to English를 선택합니다.",
          "**효과음 표시:** Include non-spoken sounds를 선택합니다.",
          "**노트 낭독:** 노트나 자막에서 Text to Speech를 실행하고 언어, 목소리, 속도를 고릅니다."
        ]
      },
      privacy: {
        id: "data-and-licences",
        title: "개인정보와 다운로드",
        content: [
          "**Shotcut FAQ는 소프트웨어가 개인정보를 수집·저장·공유하지 않고 사용 통계도 보내지 않는다고 밝힙니다.** 예외로 마이크로소프트 스토어를 들며, 여기에는 마이크로소프트의 개인정보 방침이 적용됩니다.",
          "모델과 이미지 다운로드에는 인터넷이 한 번 필요합니다. 포럼은 별도 서비스로 자체 개인정보 처리방침이 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 개발사의 설명입니다."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**오래된 버전 사용.** 26.9.27에서 업그레이드와 Whisper 다운로드의 보안 결함이 수정되었습니다. 먼저 업데이트하세요.",
          "**완벽한 텍스트 기대.** 개발사도 가끔의 인식 오류를 예상합니다. 자막을 검토하세요.",
          "**끊기는 음성.** [릴리스 노트](https://www.shotcut.org/download/releasenotes/)는 말 속도를 높이거나 자막 길이를 늘리고 여러 줄 항목을 피하라고 안내합니다.",
          "**Linux에서 Podman 사용.** 개발사는 음성 기능에 Podman이 아닌 실제 Docker를 쓰라고 합니다.",
          "**다른 곳에서 다운로드.** 악성코드가 없다는 약속은 shotcut.org 다운로드에만 적용됩니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "적합한 사용자와 그렇지 않은 사용자",
        items: [
          "**적합:** 영상을 업로드하지 않고 무료 타임라인 편집과 자막을 원하는 분.",
          "**고려 필요:** Docker를 설치할 수 없거나 13.2GB가 부족하면 더빙은 다른 도구를 쓰세요.",
          "**부적합:** AI가 하이라이트를 고르거나 대화로 편집해 주길 바라는 분."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "경쟁 도구와 대안",
        itemHeadings: true,
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[OpenChatCut](/ko/power-local-llm/openchatcut-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "오픈 버전(AGPL-3.0) 무료 / Pro 유료",
            "주요 차이": "AI 에이전트가 대화나 MCP로 타임라인 편집"
          },
          {
            "앱": "[OpenShorts](/ko/power-local-llm/openshorts-review)",
            "플랫폼": "Web, Docker",
            "가격 / 라이선스": "MIT 코어 자체 호스팅 / 유료 서비스",
            "주요 차이": "긴 영상을 자막 있는 세로 클립으로 변환"
          },
          {
            "앱": "[Short Video Factory](/ko/power-local-llm/short-video-factory-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "프롬프트와 소재로 짧은 영상 제작"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "자막을 만들 때 영상이 업로드되나요?",
            a: "릴리스 노트는 오디오 내보내기와 whisper.cpp 변환이라는 두 로컬 작업을 설명하며 업로드 언급은 없습니다."
          },
          {
            q: "음성 합성 목소리를 늘릴 수 있나요?",
            a: "개발사는 불가하다고 합니다. 엔진은 Kokorodoki, 모델은 Kokoro이며 언어나 음성 추가를 요청하지 말라고 합니다."
          },
          {
            q: "직접 빌드한 Linux 버전에서 인식이 실패하는 이유는?",
            a: "포럼의 개발사 답변에 따르면 공식 빌드가 아니면 whisper-cli가 포함되지 않아 따로 설치해야 합니다. ([포럼 게시글](https://forum.shotcut.org/t/51667))"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "내 컴퓨터에서 자막을 만드는 무료의 일반 영상 편집기를 원한다면 합리적인 선택입니다. 무거운 부분은 더빙으로, Docker와 13.2GB가 필요합니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[다운로드 페이지](https://www.shotcut.org/download/) — 버전과 플랫폼.",
          "[릴리스 노트](https://www.shotcut.org/download/releasenotes/) — 음성 기능과 보안 수정.",
          "[FAQ](https://www.shotcut.org/FAQ/) — 요구 사항과 개인정보.",
          "[음성 합성 소스 코드](https://github.com/mltframework/shotcut/blob/master/src/jobs/kokorodokijob.cpp) — 13.2GB 이미지.",
          "[마이크로소프트 스토어](https://apps.microsoft.com/detail/9PLNFFL3P6LR) — 가격.",
          "[포럼 게시글](https://forum.shotcut.org/t/51667) — whisper-cli에 관한 개발사 답변.",
          "[Speech to Text 대화 상자 소스](https://github.com/mltframework/shotcut/blob/master/src/dialogs/transcribeaudiodialog.cpp)와 [모델 목록](https://github.com/mltframework/shotcut/blob/master/src/qml/extensions/whispermodel.qml), 2027년 1월 1일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[OpenChatCut 리뷰](/ko/power-local-llm/openchatcut-review) — 내 컴퓨터에서 에이전트가 편집.",
          "[OpenShorts 리뷰](/ko/power-local-llm/openshorts-review) — 긴 영상을 짧은 클립으로.",
          "[Short Video Factory 리뷰](/ko/power-local-llm/short-video-factory-review) — 프롬프트로 짧은 영상 만들기.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
