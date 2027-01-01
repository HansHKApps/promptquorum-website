// Memo AI Review: transcription, subtitle and translation app for Windows and Mac with local speech models
// Slug: memo-ai-review
// Companion to: vibe-transcribe-review, buzz-captions-review, transcriptionsuite-review
// Sources (all read 2026-12-25, no hands-on testing): memo.ac (home, pricing, download, releases, guide, privacy, terms) and
// github.com/Makememo/MemoAI (README, releases). Prices are billed in USD (fallback note in de/fr/es/ja/pt/ko). No founder badge.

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
    originalSource: "https://memo.ac/",
    nugget: {
      angle: "free plan with unlimited local transcription",
      fact: "The pricing page lists Memo Basic as free forever with unlimited speech-to-text transcription and unlimited subtitle translations.",
      sourceUrl: "https://memo.ac/pricing",
      readDate: "2027-01-01"
    },
    title: "Memo AI Review: Free Local Transcription and Subtitles",
    seoTitle: "Memo AI Review: Free Local Transcription and Subtitles",
    intro: "Memo AI is a Windows and Mac app that turns audio, video and YouTube or podcast links into text, subtitles and notes. Its speech models run on your computer, while translation can use online services. This review is based on the [official website](https://memo.ac/), the privacy policy and the [GitHub releases](https://github.com/Makememo/MemoAI/releases), checked on 1 January 2027.",
    metaDescription: "Memo AI review: free local transcription and subtitles on Windows and Mac. What the Basic plan includes, setup, speech models and online translation.",
    twitterDescription: "Memo AI review: free local transcription and subtitles on Windows and Mac. What the Basic plan includes, setup, speech models and online translation.",
    audience: "People who want local AI transcription and translated subtitles and need to know which steps go online, what it costs and what it requires.",
    readTime: "6 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Memo AI review",
    targetKeywords: [
      "memo ai review",
      "memo ai transcription",
      "memo ai price",
      "memo ai offline",
      "memo ai subtitles",
      "memo ai mac",
      "memo ai windows download"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**Memo AI's free Basic plan includes unlimited speech-to-text transcription and subtitle translations, according to the developer's [pricing page](https://memo.ac/pricing), with speech models running on your own Windows PC or Mac.** **Translation is not necessarily local: the README names Google and Microsoft as the built-in free services, and a local Ollama model is an option you set up yourself.**",
    quickAnswerTop: {
      en: {
        question: "Is Memo AI free, and does it work offline?",
        answer: "The pricing page lists a free Memo Basic plan with unlimited transcription. The home page says the app works offline, but that fits transcription with a downloaded model better than every feature: built-in translation, cloud AI keys, link downloads and ads on the free plan use the internet.",
        bullets: [
          "Version 1.9.2, released 24 December 2026.",
          "Free basic plan; paid yearly and lifetime plans.",
          "Speech recognition runs on your computer.",
          "The website still offered 1.8.10 on 1 January 2027."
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
        label: "What Is Memo AI?",
        anchor: "what-is"
      },
      {
        label: "Get It and Price",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Memo AI",
        anchor: "setup"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Features the Sources Describe",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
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
        label: "Who Should Use It",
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
            text: "Memo AI is a closed-source Windows and Mac app that transcribes media with local speech models and creates translated subtitles."
          },
          {
            type: "plain-terms",
            text: "You drop in a file or paste a link, the app writes out what is said, and you export it as subtitles or notes."
          }
        ],
        items: [
          "Release: version 1.9.2, 24 December 2026.",
          "Platforms: Windows and Mac.",
          "Engine: Whisper, Parakeet and other local speech engines.",
          "Price: free plan, yearly Pro or lifetime Believer.",
          "Operator: the site names Pemo LLC."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested: this review relies on the developer's pages and release notes."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install",
        items: [
          "**Translation:** the free built-in services in the [README](https://github.com/Makememo/MemoAI) are Google and Microsoft.",
          "**Version:** the [download page](https://memo.ac/download) lagged behind [GitHub](https://github.com/Makememo/MemoAI/releases) when checked.",
          "**Beta:** the [guide](https://memo.ac/guide/start-here) says an invitation code is needed.",
          "**Privacy:** the [policy](https://memo.ac/privacy) mentions third-party ads for free-plan users.",
          "**Rights:** check that you may download and transcribe the media you use."
        ]
      },
      overview: {
        id: "what-is",
        title: "What Is Memo AI?",
        content: [
          "**Memo AI is a desktop app for transcribing local media files and links, then translating and exporting the text.** The home page also lists speaker separation, live subtitles, floating notes, AI summaries and speech synthesis.",
          "Release notes add Parakeet, FunASR, Sherpa ONNX and CrispASR as local options next to Whisper."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It and Price",
        content: [
          "**You can download installers from [memo.ac](https://memo.ac/download); newer builds are on [GitHub](https://github.com/Makememo/MemoAI/releases).**"
        ],
        columns: [
          "Option",
          "Details"
        ],
        rows: [
          {
            Option: "Windows (x64)",
            Details: "[GitHub release 1.9.2](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2)"
          },
          {
            Option: "Mac, Apple Silicon",
            Details: "[GitHub release 1.9.2](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2)"
          },
          {
            Option: "Mac, Intel",
            Details: "Version 1.6.8 on the [download page](https://memo.ac/download)"
          },
          {
            Option: "Memo Basic",
            Details: "Free"
          },
          {
            Option: "Memo Pro",
            Details: "$25.99 a year, 1 device"
          },
          {
            Option: "Memo Believer",
            Details: "$49.99 once, 1 device"
          },
          {
            Option: "Privacy policy",
            Details: "[memo.ac/privacy](https://memo.ac/privacy)"
          },
          {
            Option: "Website",
            Details: "[memo.ac](https://memo.ac/)"
          }
        ],
        note: "Prices are from the [pricing page](https://memo.ac/pricing), read on 1 January 2027, and may change. It showed Pro reduced from $39.99 and Believer from $99. Refunds are limited to duplicate purchases or device incompatibility, within 5 days."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Memo AI",
        content: [
          "**Based on the developer's [start guide](https://memo.ac/guide/start-here) and release files.**"
        ],
        numberedItems: [
          "Download the installer for Windows or Apple Silicon Mac from [GitHub](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2) or [memo.ac](https://memo.ac/download).",
          "If the app asks for an invitation code, request one at memo.ac/code; the guide says Memo is still in beta.",
          "Download or import a speech model in the app.",
          "Drop in a file, or paste a YouTube or podcast link.",
          "Click Transcribe and check the text.",
          "Export as SRT, VTT, Markdown or to Notion."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**The developer asks for at least 8 GB of memory on Windows and recommends more than 16 GB.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Windows",
            "What the sources say": "Windows 10 or later, at least 8 GB"
          },
          {
            Item: "Windows on ARM",
            "What the sources say": "Not available"
          },
          {
            Item: "Mac",
            "What the sources say": "Apple Silicon; older build for Intel"
          },
          {
            Item: "Recommended memory",
            "What the sources say": "More than 16 GB, per release page"
          },
          {
            Item: "Speech models",
            "What the sources say": "Downloaded or imported in the app"
          }
        ],
        note: "The guide says large models may not run on weaker machines."
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        columns: [
          "Task",
          "Options",
          "Where it runs"
        ],
        rows: [
          {
            Task: "Speech recognition",
            Options: "Whisper, Parakeet, FunASR, Sherpa ONNX, CrispASR",
            "Where it runs": "Your computer"
          },
          {
            Task: "Translation, local",
            Options: "Ollama",
            "Where it runs": "Your computer"
          },
          {
            Task: "Translation, online",
            Options: "Google, Microsoft (built in), DeepL, AI services",
            "Where it runs": "The provider"
          },
          {
            Task: "Transcription, online",
            Options: "Provider with your API key",
            "Where it runs": "The provider"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        content: [
          "**These features come from the developer's pages.**"
        ],
        items: [
          "**Sources.** Local audio and video files, YouTube links and podcast links.",
          "**Speakers.** Speaker separation that the home page says runs locally.",
          "**Translation.** Google, Microsoft, DeepL and AI services; Ollama for a local model.",
          "**Export.** SRT, VTT, Markdown and Notion.",
          "**Recording.** Version 1.9.0 records microphone and computer audio together."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Transcribe a talk or podcast** from its YouTube or podcast link.",
          "**Subtitle your own videos** from MP4, MP3, AAC or M4A files.",
          "**Translate existing subtitles** by loading an SRT or VTT file.",
          "**Record a call or lecture** with microphone and computer audio together (version 1.9.0 and later)."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: [
          "**From the developer's [guide](https://memo.ac/guide/start-here) and [download page](https://memo.ac/download).**"
        ],
        items: [
          "**Special characters in a file name.** The app may then fail to read the file.",
          "**Large models on a weak machine.** The guide says they will not run there.",
          "**Repeated text in a transcript.** Enable VAD under Settings, Lab.",
          "**A link that will not load.** Enable the system proxy under Settings, Proxy, if link parsing is blocked where you are.",
          "**Translation fails on Windows.** Some antivirus tools switch on a firewall that blocks it."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Speech recognition uses a local model, according to the [download page](https://memo.ac/download).** Text goes to an outside service when you use online translation or a cloud AI key. Since [version 1.9.2](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2), online transcription can use a provider's API key; the audio then goes to that service.",
          "The privacy policy covers both the website and the app. It lists name, email and payment details for accounts and purchases, usage and device information, and third-party advertising for free-plan users."
        ],
        callouts: [
          {
            type: "note",
            text: "The home page says no data leaves your device. The policy and README describe online features, so read that claim as being about local transcription."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Creators** who need subtitles from their own videos.",
          "**Students and researchers** turning lectures and interviews into notes.",
          "**Windows and Mac users** who want local speech models with a graphical app."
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
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Open source, with a local HTTP API"
          },
          {
            App: "[Buzz](/power-local-llm/buzz-captions-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Open source Whisper front end"
          },
          {
            App: "[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Live transcription and an audio notebook"
          }
        ],
        note: "Check current features on each app's own page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Can Memo AI translate without an online service?",
            a: "The release notes describe local AI translation through Ollama, which you add under Integrations. Google and Microsoft are online services."
          },
          {
            q: "Is Memo AI free?",
            a: "The pricing page lists a free Memo Basic plan, plus yearly and lifetime paid plans."
          },
          {
            q: "Does Memo AI run on Linux?",
            a: "No. The developer lists Windows and Mac only."
          },
          {
            q: "Which version should I download?",
            a: "GitHub had 1.9.2 as the latest release on 1 January 2027; the download page still offered 1.8.10."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Memo AI offers a wide set of transcription and subtitle features around local speech models, with a free Basic plan. It is closed source, its website trails its releases, and translation or summaries may send text online unless you pick a local option."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "Memo AI [home](https://memo.ac/), [download](https://memo.ac/download) and [pricing](https://memo.ac/pricing) pages, checked 1 January 2027.",
          "[Privacy policy](https://memo.ac/privacy) and [terms](https://memo.ac/terms), checked 25 December 2026.",
          "[Guide](https://memo.ac/guide/start-here) and [release notes](https://memo.ac/releases), checked 1 January 2027.",
          "[GitHub README](https://github.com/Makememo/MemoAI) and [releases](https://github.com/Makememo/MemoAI/releases), checked 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Vibe Review](/power-local-llm/vibe-transcribe-review): free local transcription.",
          "[Buzz Review](/power-local-llm/buzz-captions-review): captions with Whisper.",
          "[TranscriptionSuite Review](/power-local-llm/transcriptionsuite-review): open-source speech-to-text.",
          "[Local AI App Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Memo AI Review: Free Local Transcription and Subtitles",
      description: "Memo AI review: free local transcription and subtitles on Windows and Mac. What the Basic plan includes, setup, speech models and online translation.",
      url: "https://www.promptquorum.com/power-local-llm/memo-ai-review",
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
        audienceType: "Creators, students and researchers comparing local AI transcription apps"
      },
      about: [
        {
          "@type": "Thing",
          name: "Memo AI"
        },
        {
          "@type": "Thing",
          name: "Speech-to-text"
        },
        {
          "@type": "Thing",
          name: "Subtitles"
        },
        {
          "@type": "Thing",
          name: "Local AI"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/memo-ai-review"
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
          name: "Memo AI Review",
          item: "https://www.promptquorum.com/power-local-llm/memo-ai-review"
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
    title: "Memo AI Rezension: kostenlos lokal transkribieren",
    seoTitle: "Memo AI Rezension: kostenlos lokal transkribieren",
    intro: "Memo AI ist eine App für Windows und Mac, die Audio, Video sowie YouTube- oder Podcast-Links in Text, Untertitel und Notizen umwandelt. Die Sprachmodelle laufen auf Ihrem Rechner, die Übersetzung kann Online-Dienste nutzen. Diese Rezension stützt sich auf die [offizielle Website](https://memo.ac/), die Datenschutzrichtlinie und die [GitHub-Releases](https://github.com/Makememo/MemoAI/releases), geprüft am 1. Januar 2027.",
    metaDescription: "Memo AI Rezension: kostenlos lokal transkribieren und untertiteln unter Windows und Mac. Basic-Tarif, Einrichtung, Modelle und Online-Übersetzung.",
    twitterDescription: "Memo AI Rezension: kostenlos lokal transkribieren und untertiteln unter Windows und Mac. Basic-Tarif, Einrichtung, Modelle und Online-Übersetzung.",
    audience: "Alle, die mit lokaler KI transkribieren und Untertitel übersetzen möchten und wissen wollen, welche Schritte online gehen, was es kostet und was nötig ist.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Memo AI Rezension",
    targetKeywords: [
      "memo ai test",
      "memo ai transkription",
      "memo ai preis",
      "memo ai offline",
      "memo ai untertitel",
      "memo ai mac",
      "memo ai windows download"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**Der kostenlose Basic-Tarif von Memo AI enthält laut [Preisseite](https://memo.ac/pricing) des Entwicklers unbegrenzte Transkription und Untertitel-Übersetzungen; die Sprachmodelle laufen auf Ihrem Windows-PC oder Mac.** **Die Übersetzung ist nicht unbedingt lokal: Die README nennt Google und Microsoft als eingebaute Gratisdienste, ein lokales Ollama-Modell richten Sie selbst ein.**",
    quickAnswerTop: {
      de: {
        question: "Ist Memo AI kostenlos, und funktioniert es offline?",
        answer: "Die Preisseite führt einen kostenlosen Tarif Memo Basic mit unbegrenzter Transkription auf. Laut Startseite arbeitet die App offline, das passt aber eher zur Transkription mit einem heruntergeladenen Modell als zu jeder Funktion: Eingebaute Übersetzung, Cloud-KI-Schlüssel, Link-Downloads und Werbung im Gratistarif nutzen das Internet.",
        bullets: [
          "Version 1.9.2 vom 24. Dezember 2026.",
          "Kostenlose Basisstufe; Jahres- und Lifetime-Tarif.",
          "Die Spracherkennung läuft auf Ihrem Rechner.",
          "Die Website bot am 1. Januar 2027 noch 1.8.10 an."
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
        label: "Was ist Memo AI?",
        anchor: "what-is"
      },
      {
        label: "Bezug und Preis",
        anchor: "get-it"
      },
      {
        label: "So richten Sie Memo AI ein",
        anchor: "setup"
      },
      {
        label: "Anforderungen",
        anchor: "requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Funktionen laut den Quellen",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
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
        label: "Für wen sich die App eignet",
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
            text: "Memo AI ist eine App mit geschlossenem Quellcode für Windows und Mac, die Medien mit lokalen Sprachmodellen transkribiert und übersetzte Untertitel erstellt."
          },
          {
            type: "plain-terms",
            text: "Sie ziehen eine Datei hinein oder fügen einen Link ein, die App schreibt den Text mit, und Sie exportieren Untertitel oder Notizen."
          }
        ],
        items: [
          "Version: 1.9.2 vom 24. Dezember 2026.",
          "Plattformen: Windows und Mac.",
          "Engine: Whisper, Parakeet und weitere lokale Spracherkennungen.",
          "Preis: Gratisstufe, Pro im Jahr oder Believer auf Lebenszeit.",
          "Betreiber: Die Website nennt Pemo LLC."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst getestet: Diese Rezension stützt sich auf die Seiten und Versionshinweise des Entwicklers."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation",
        items: [
          "**Übersetzung:** Die eingebauten Gratisdienste laut [README](https://github.com/Makememo/MemoAI) sind Google und Microsoft.",
          "**Version:** Die [Download-Seite](https://memo.ac/download) lag beim Prüfen hinter [GitHub](https://github.com/Makememo/MemoAI/releases).",
          "**Beta:** Laut [Anleitung](https://memo.ac/guide/start-here) ist ein Einladungscode nötig.",
          "**Datenschutz:** Die [Richtlinie](https://memo.ac/privacy) nennt Werbung Dritter für Gratisnutzer.",
          "**Rechte:** Prüfen Sie, ob Sie die Medien laden und transkribieren dürfen."
        ]
      },
      overview: {
        id: "what-is",
        title: "Was ist Memo AI?",
        content: [
          "**Memo AI ist eine Desktop-App, die lokale Mediendateien und Links transkribiert, den Text übersetzt und exportiert.** Die Startseite nennt außerdem Sprechertrennung, Live-Untertitel, schwebende Notizen, KI-Zusammenfassungen und Sprachausgabe.",
          "Die Versionshinweise führen neben Whisper auch Parakeet, FunASR, Sherpa ONNX und CrispASR als lokale Optionen an."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezug und Preis",
        content: [
          "**Installer gibt es auf [memo.ac](https://memo.ac/download), neuere Builds auf [GitHub](https://github.com/Makememo/MemoAI/releases).**"
        ],
        columns: [
          "Option",
          "Angaben"
        ],
        rows: [
          {
            Option: "Windows (x64)",
            Angaben: "[GitHub-Release 1.9.2](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2)"
          },
          {
            Option: "Mac, Apple Silicon",
            Angaben: "[GitHub-Release 1.9.2](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2)"
          },
          {
            Option: "Mac, Intel",
            Angaben: "Version 1.6.8 auf der [Download-Seite](https://memo.ac/download)"
          },
          {
            Option: "Memo Basic",
            Angaben: "Kostenlos"
          },
          {
            Option: "Memo Pro",
            Angaben: "$25.99 pro Jahr, 1 Gerät"
          },
          {
            Option: "Memo Believer",
            Angaben: "$49.99 einmalig, 1 Gerät"
          },
          {
            Option: "Datenschutzerklärung",
            Angaben: "[memo.ac/privacy](https://memo.ac/privacy)"
          },
          {
            Option: "Website",
            Angaben: "[memo.ac](https://memo.ac/)"
          }
        ],
        note: "Die Preise stammen von der [Preisseite](https://memo.ac/pricing), gelesen am 1. Januar 2027, und können sich ändern. Pro war dort von $39.99, Believer von $99 reduziert. Erstattungen gibt es nur bei Doppelkauf oder Inkompatibilität, binnen 5 Tagen. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      setup: {
        id: "setup",
        title: "So richten Sie Memo AI ein",
        content: [
          "**Nach der [Startanleitung](https://memo.ac/guide/start-here) und den Release-Dateien des Entwicklers.**"
        ],
        numberedItems: [
          "Laden Sie den Installer für Windows oder Mac mit Apple Silicon von [GitHub](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2) oder [memo.ac](https://memo.ac/download).",
          "Fragt die App nach einem Einladungscode, fordern Sie ihn unter memo.ac/code an; laut Anleitung ist Memo noch in der Beta.",
          "Laden oder importieren Sie in der App ein Sprachmodell.",
          "Ziehen Sie eine Datei hinein oder fügen Sie einen YouTube- oder Podcast-Link ein.",
          "Klicken Sie auf Transkribieren und prüfen Sie den Text.",
          "Exportieren Sie als SRT, VTT, Markdown oder nach Notion."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen",
        content: [
          "**Der Entwickler verlangt unter Windows mindestens 8 GB Arbeitsspeicher und empfiehlt mehr als 16 GB.**"
        ],
        columns: [
          "Punkt",
          "Laut den Quellen"
        ],
        rows: [
          {
            Punkt: "Windows",
            "Laut den Quellen": "Windows 10 oder neuer, mindestens 8 GB"
          },
          {
            Punkt: "Windows auf ARM",
            "Laut den Quellen": "Nicht verfügbar"
          },
          {
            Punkt: "Mac",
            "Laut den Quellen": "Apple Silicon; älterer Build für Intel"
          },
          {
            Punkt: "Empfohlener Speicher",
            "Laut den Quellen": "Mehr als 16 GB, laut Release-Seite"
          },
          {
            Punkt: "Sprachmodelle",
            "Laut den Quellen": "In der App laden oder importieren"
          }
        ],
        note: "Laut Anleitung laufen große Modelle auf schwächeren Rechnern eventuell nicht."
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        columns: [
          "Aufgabe",
          "Optionen",
          "Wo es läuft"
        ],
        rows: [
          {
            Aufgabe: "Spracherkennung",
            Optionen: "Whisper, Parakeet, FunASR, Sherpa ONNX, CrispASR",
            "Wo es läuft": "Ihr Rechner"
          },
          {
            Aufgabe: "Übersetzung, lokal",
            Optionen: "Ollama",
            "Wo es läuft": "Ihr Rechner"
          },
          {
            Aufgabe: "Übersetzung, online",
            Optionen: "Google, Microsoft (eingebaut), DeepL, KI-Dienste",
            "Wo es läuft": "Beim Anbieter"
          },
          {
            Aufgabe: "Transkription, online",
            Optionen: "Anbieter mit Ihrem API-Schlüssel",
            "Wo es läuft": "Beim Anbieter"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtigste Funktionen",
        content: [
          "**Diese Funktionen stammen von den Seiten des Entwicklers.**"
        ],
        items: [
          "**Quellen.** Lokale Audio- und Videodateien, YouTube- und Podcast-Links.",
          "**Sprecher.** Sprechertrennung, laut Startseite lokal.",
          "**Übersetzung.** Google, Microsoft, DeepL und KI-Dienste; Ollama für ein lokales Modell.",
          "**Export.** SRT, VTT, Markdown und Notion.",
          "**Aufnahme.** Version 1.9.0 nimmt Mikrofon und Computerton gleichzeitig auf."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Einen Vortrag oder Podcast transkribieren** über den YouTube- oder Podcast-Link.",
          "**Eigene Videos untertiteln** aus MP4-, MP3-, AAC- oder M4A-Dateien.",
          "**Vorhandene Untertitel übersetzen** per SRT- oder VTT-Datei.",
          "**Gespräch oder Vorlesung aufnehmen** mit Mikrofon- und Computerton zugleich (ab Version 1.9.0)."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: [
          "**Aus der [Anleitung](https://memo.ac/guide/start-here) und der [Download-Seite](https://memo.ac/download) des Entwicklers.**"
        ],
        items: [
          "**Sonderzeichen im Dateinamen.** Dann kann die App die Datei nicht lesen.",
          "**Große Modelle auf schwacher Hardware.** Laut Anleitung laufen sie dort nicht.",
          "**Wiederholter Text im Transkript.** Aktivieren Sie VAD unter Settings, Lab.",
          "**Ein Link lädt nicht.** Ist die Link-Auflösung in Ihrer Region gesperrt, aktivieren Sie den Systemproxy unter Settings, Proxy.",
          "**Übersetzung scheitert unter Windows.** Manche Virenschutzprogramme aktivieren eine Firewall, die sie blockiert."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut [Download-Seite](https://memo.ac/download) nutzt die Spracherkennung ein lokales Modell.** Text geht an einen externen Dienst, wenn Sie Online-Übersetzung oder einen Cloud-KI-Schlüssel nutzen. Seit [Version 1.9.2](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2) kann die Online-Transkription den API-Schlüssel eines Anbieters nutzen; dann geht das Audio an diesen Dienst.",
          "Die Datenschutzerklärung gilt für Website und App. Sie nennt Name, E-Mail und Zahlungsdaten bei Konto und Kauf, Nutzungs- und Geräteinformationen sowie Werbung Dritter für Gratisnutzer."
        ],
        callouts: [
          {
            type: "note",
            text: "Die Startseite sagt, keine Daten verlassen das Gerät. Richtlinie und README beschreiben Online-Funktionen; verstehen Sie die Aussage als auf die lokale Transkription bezogen."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich die App eignet",
        items: [
          "**Creator,** die Untertitel für eigene Videos brauchen.",
          "**Studierende und Forschende,** die Vorlesungen und Interviews zu Notizen machen.",
          "**Windows- und Mac-Nutzer,** die lokale Sprachmodelle mit grafischer Oberfläche wollen."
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
          "Wesentlicher Unterschied"
        ],
        rows: [
          {
            App: "[Vibe](/de/power-local-llm/vibe-transcribe-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Open Source mit lokaler HTTP-API"
          },
          {
            App: "[Buzz](/de/power-local-llm/buzz-captions-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Open-Source-Oberfläche für Whisper"
          },
          {
            App: "[TranscriptionSuite](/de/power-local-llm/transcriptionsuite-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wesentlicher Unterschied": "Live-Transkription und Audio-Notizbuch"
          }
        ],
        note: "Prüfen Sie die aktuellen Funktionen auf der Seite der jeweiligen App."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Kann Memo AI ohne Online-Dienst übersetzen?",
            a: "Die Versionshinweise beschreiben lokale KI-Übersetzung über Ollama, einzurichten unter Integrationen. Google und Microsoft sind Online-Dienste."
          },
          {
            q: "Ist Memo AI kostenlos?",
            a: "Die Preisseite nennt die Gratisstufe Memo Basic sowie Jahres- und Lifetime-Tarife."
          },
          {
            q: "Läuft Memo AI unter Linux?",
            a: "Nein. Der Entwickler nennt nur Windows und Mac."
          },
          {
            q: "Welche Version soll ich laden?",
            a: "Am 1. Januar 2027 war 1.9.2 auf GitHub die neueste Version; die Download-Seite bot noch 1.8.10 an."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Memo AI bietet rund um lokale Sprachmodelle viele Funktionen für Transkription und Untertitel, mit kostenlosem Basic-Tarif. Die App ist nicht quelloffen, die Website hinkt den Releases hinterher, und Übersetzung oder Zusammenfassungen können Text online senden, wenn Sie keine lokale Option wählen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Startseite](https://memo.ac/), [Download](https://memo.ac/download)- und [Preisseite](https://memo.ac/pricing) von Memo AI, geprüft am 1. Januar 2027.",
          "[Datenschutzerklärung](https://memo.ac/privacy) und [Bedingungen](https://memo.ac/terms), geprüft am 25. Dezember 2026.",
          "[Anleitung](https://memo.ac/guide/start-here) und [Versionshinweise](https://memo.ac/releases), geprüft am 1. Januar 2027.",
          "[README auf GitHub](https://github.com/Makememo/MemoAI) und [Releases](https://github.com/Makememo/MemoAI/releases), geprüft am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Vibe Rezension](/de/power-local-llm/vibe-transcribe-review): freie lokale Transkription.",
          "[Buzz Rezension](/de/power-local-llm/buzz-captions-review): Untertitel mit Whisper.",
          "[TranscriptionSuite Rezension](/de/power-local-llm/transcriptionsuite-review): Open-Source-Spracherkennung.",
          "[Verzeichnis lokaler KI-Apps](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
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
    title: "Avis Memo AI : transcription locale gratuite, sous-titres",
    seoTitle: "Avis Memo AI : transcription locale gratuite, sous-titres",
    intro: "Memo AI est une application Windows et Mac qui transforme l’audio, la vidéo et les liens YouTube ou de podcasts en texte, sous-titres et notes. Les modèles vocaux tournent sur votre ordinateur, la traduction peut utiliser des services en ligne. Cet article s’appuie sur le [site officiel](https://memo.ac/), la politique de confidentialité et les [versions GitHub](https://github.com/Makememo/MemoAI/releases), consultés le 1er janvier 2027.",
    metaDescription: "Avis Memo AI : transcription et sous-titres gratuits en local sur Windows et Mac. Offre Basic, installation, modèles vocaux et traduction en ligne.",
    twitterDescription: "Avis Memo AI : transcription et sous-titres gratuits en local sur Windows et Mac. Offre Basic, installation, modèles vocaux et traduction en ligne.",
    audience: "Les personnes qui veulent transcrire avec une IA locale et traduire des sous-titres, et savoir ce qui part en ligne, ce que cela coûte et ce qu'il faut.",
    readTime: "6 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "avis Memo AI",
    targetKeywords: [
      "avis memo ai",
      "memo ai transcription",
      "prix memo ai",
      "memo ai hors ligne",
      "memo ai sous-titres",
      "memo ai mac",
      "memo ai télécharger windows"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**L’offre Basic gratuite de Memo AI comprend, selon la [page des tarifs](https://memo.ac/pricing) de l’éditeur, la transcription et la traduction de sous-titres sans limite, avec des modèles vocaux exécutés sur votre PC Windows ou votre Mac.** **La traduction n’est pas forcément locale : le README cite Google et Microsoft comme services gratuits intégrés ; un modèle local via Ollama reste à configurer.**",
    quickAnswerTop: {
      fr: {
        question: "Memo AI est-il gratuit et fonctionne-t-il hors ligne ?",
        answer: "La page des tarifs propose une offre gratuite Memo Basic avec transcription illimitée. La page d’accueil dit que l’application fonctionne hors ligne, mais cela vaut surtout pour la transcription avec un modèle téléchargé : la traduction intégrée, les clés d’IA en ligne, le téléchargement par lien et les publicités de l’offre gratuite utilisent Internet.",
        bullets: [
          "Version 1.9.2 du 24 décembre 2026.",
          "Offre de base gratuite ; formules annuelle et à vie.",
          "La reconnaissance vocale tourne sur votre ordinateur.",
          "Le site proposait encore la 1.8.10 le 1er janvier 2027."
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
        label: "Avant d'installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu'est-ce que Memo AI ?",
        anchor: "what-is"
      },
      {
        label: "Obtenir et prix",
        anchor: "get-it"
      },
      {
        label: "Comment installer Memo AI",
        anchor: "setup"
      },
      {
        label: "Prérequis",
        anchor: "requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Fonctions décrites par les sources",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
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
        label: "Pour qui",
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
            text: "Memo AI est une application à code fermé pour Windows et Mac qui transcrit des médias avec des modèles locaux et crée des sous-titres traduits."
          },
          {
            type: "plain-terms",
            text: "Vous déposez un fichier ou collez un lien, l'application écrit ce qui est dit, et vous exportez sous-titres ou notes."
          }
        ],
        items: [
          "Version : 1.9.2 du 24 décembre 2026.",
          "Plateformes : Windows et Mac.",
          "Moteur : Whisper, Parakeet et d'autres moteurs vocaux locaux.",
          "Prix : offre gratuite, Pro à l'année ou Believer à vie.",
          "Exploitant : le site nomme Pemo LLC."
        ],
        callouts: [
          {
            type: "note",
            text: "Non testé par nos soins : cet article s’appuie sur les pages et notes de version de l’éditeur."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d'installer",
        items: [
          "**Traduction :** les services gratuits intégrés du [README](https://github.com/Makememo/MemoAI) sont Google et Microsoft.",
          "**Version :** la [page de téléchargement](https://memo.ac/download) était en retard sur [GitHub](https://github.com/Makememo/MemoAI/releases).",
          "**Bêta :** le [guide](https://memo.ac/guide/start-here) indique qu'un code d'invitation est nécessaire.",
          "**Confidentialité :** la [politique](https://memo.ac/privacy) mentionne de la publicité tierce pour l'offre gratuite.",
          "**Droits :** vérifiez que vous pouvez télécharger et transcrire les médias utilisés."
        ]
      },
      overview: {
        id: "what-is",
        title: "Qu'est-ce que Memo AI ?",
        content: [
          "**Memo AI est une application de bureau qui transcrit des fichiers et des liens, puis traduit et exporte le texte.** L'accueil cite aussi la séparation des locuteurs, les sous-titres en direct, des notes flottantes, des résumés par IA et la synthèse vocale.",
          "Les notes de version ajoutent Parakeet, FunASR, Sherpa ONNX et CrispASR comme options locales à côté de Whisper."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir et prix",
        content: [
          "**Les installeurs sont sur [memo.ac](https://memo.ac/download) ; les versions plus récentes sur [GitHub](https://github.com/Makememo/MemoAI/releases).**"
        ],
        columns: [
          "Option",
          "Détails"
        ],
        rows: [
          {
            Option: "Windows (x64)",
            "Détails": "[Version GitHub 1.9.2](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2)"
          },
          {
            Option: "Mac Apple Silicon",
            "Détails": "[Version GitHub 1.9.2](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2)"
          },
          {
            Option: "Mac Intel",
            "Détails": "Version 1.6.8 sur la [page de téléchargement](https://memo.ac/download)"
          },
          {
            Option: "Memo Basic",
            "Détails": "Gratuit"
          },
          {
            Option: "Memo Pro",
            "Détails": "$25.99 par an, 1 appareil"
          },
          {
            Option: "Memo Believer",
            "Détails": "$49.99 une fois, 1 appareil"
          },
          {
            Option: "Politique de confidentialité",
            "Détails": "[memo.ac/privacy](https://memo.ac/privacy)"
          },
          {
            Option: "Site web",
            "Détails": "[memo.ac](https://memo.ac/)"
          }
        ],
        note: "Les prix viennent de la [page tarifaire](https://memo.ac/pricing), lue le 1er janvier 2027, et peuvent changer. Pro y était affiché en baisse depuis $39.99, Believer depuis $99. Remboursement limité au double achat ou à l'incompatibilité, sous 5 jours. Prix en dollars US ; les prix en France peuvent varier."
      },
      setup: {
        id: "setup",
        title: "Comment installer Memo AI",
        content: [
          "**D’après le [guide de démarrage](https://memo.ac/guide/start-here) et les fichiers publiés par l’éditeur.**"
        ],
        numberedItems: [
          "Téléchargez l’installateur pour Windows ou Mac Apple Silicon sur [GitHub](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2) ou [memo.ac](https://memo.ac/download).",
          "Si l’application demande un code d’invitation, demandez-le sur memo.ac/code ; le guide indique que Memo est encore en bêta.",
          "Téléchargez ou importez un modèle vocal dans l’application.",
          "Déposez un fichier ou collez un lien YouTube ou de podcast.",
          "Cliquez sur Transcrire et relisez le texte.",
          "Exportez en SRT, VTT, Markdown ou vers Notion."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Prérequis",
        content: [
          "**Le développeur demande au moins 8 Go de mémoire sous Windows et en recommande plus de 16.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "Windows",
            "Ce que disent les sources": "Windows 10 ou plus récent, 8 Go minimum"
          },
          {
            "Élément": "Windows sur ARM",
            "Ce que disent les sources": "Non disponible"
          },
          {
            "Élément": "Mac",
            "Ce que disent les sources": "Apple Silicon ; version ancienne pour Intel"
          },
          {
            "Élément": "Mémoire conseillée",
            "Ce que disent les sources": "Plus de 16 Go, selon la page des versions"
          },
          {
            "Élément": "Modèles vocaux",
            "Ce que disent les sources": "Téléchargés ou importés dans l'application"
          }
        ],
        note: "Selon le guide, les grands modèles peuvent ne pas tourner sur des machines modestes."
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        columns: [
          "Tâche",
          "Options",
          "Où cela s’exécute"
        ],
        rows: [
          {
            "Tâche": "Reconnaissance vocale",
            Options: "Whisper, Parakeet, FunASR, Sherpa ONNX, CrispASR",
            "Où cela s’exécute": "Votre ordinateur"
          },
          {
            "Tâche": "Traduction locale",
            Options: "Ollama",
            "Où cela s’exécute": "Votre ordinateur"
          },
          {
            "Tâche": "Traduction en ligne",
            Options: "Google, Microsoft (intégrés), DeepL, services d’IA",
            "Où cela s’exécute": "Chez le fournisseur"
          },
          {
            "Tâche": "Transcription en ligne",
            Options: "Fournisseur avec votre clé d’API",
            "Où cela s’exécute": "Chez le fournisseur"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        content: [
          "**Ces fonctions viennent des pages de l’éditeur.**"
        ],
        items: [
          "**Sources.** Fichiers audio et vidéo locaux, liens YouTube et de podcasts.",
          "**Locuteurs.** Séparation des voix, locale selon l'accueil.",
          "**Traduction.** Google, Microsoft, DeepL et services d'IA ; Ollama pour un modèle local.",
          "**Export.** SRT, VTT, Markdown et Notion.",
          "**Enregistrement.** La 1.9.0 capte à la fois le micro et le son de l'ordinateur."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Transcrire une conférence ou un podcast** à partir de son lien YouTube ou de podcast.",
          "**Sous-titrer vos vidéos** à partir de fichiers MP4, MP3, AAC ou M4A.",
          "**Traduire des sous-titres existants** en chargeant un fichier SRT ou VTT.",
          "**Enregistrer un appel ou un cours** avec micro et son de l’ordinateur (à partir de la 1.9.0)."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: [
          "**D’après le [guide](https://memo.ac/guide/start-here) et la [page de téléchargement](https://memo.ac/download) de l’éditeur.**"
        ],
        items: [
          "**Caractères spéciaux dans un nom de fichier.** L’application peut alors ne pas le lire.",
          "**Grands modèles sur une machine modeste.** Selon le guide, ils ne tournent pas.",
          "**Texte répété dans la transcription.** Activez le VAD dans Settings, Lab.",
          "**Un lien ne se charge pas.** Si l’analyse des liens est bloquée chez vous, activez le proxy système dans Settings, Proxy.",
          "**La traduction échoue sous Windows.** Certains antivirus activent un pare-feu qui la bloque."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon la [page de téléchargement](https://memo.ac/download), la reconnaissance utilise un modèle local.** Le texte part vers un service externe avec la traduction en ligne ou une clé d'IA cloud. Depuis la [version 1.9.2](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2), la transcription en ligne peut utiliser la clé d’API d’un fournisseur ; l’audio est alors envoyé à ce service.",
          "La politique couvre le site et l'application. Elle cite nom, e-mail et paiement pour les comptes et achats, des données d'usage et d'appareil, et de la publicité tierce pour l'offre gratuite."
        ],
        callouts: [
          {
            type: "note",
            text: "L'accueil dit qu'aucune donnée ne quitte l'appareil. La politique et le README décrivent des fonctions en ligne : comprenez cette affirmation comme visant la transcription locale."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui",
        items: [
          "**Les créateurs** qui veulent sous-titrer leurs vidéos.",
          "**Étudiants et chercheurs** transformant cours et entretiens en notes.",
          "**Utilisateurs Windows et Mac** voulant des modèles locaux avec une interface graphique."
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
            Application: "[Vibe](/fr/power-local-llm/vibe-transcribe-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Open source avec API HTTP locale"
          },
          {
            Application: "[Buzz](/fr/power-local-llm/buzz-captions-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Interface open source pour Whisper"
          },
          {
            Application: "[TranscriptionSuite](/fr/power-local-llm/transcriptionsuite-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Transcription en direct et carnet audio"
          }
        ],
        note: "Vérifiez les fonctions actuelles sur la page de chaque application."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Memo AI peut-il traduire sans service en ligne ?",
            a: "Les notes de version décrivent une traduction locale par Ollama, à ajouter dans les intégrations. Google et Microsoft sont des services en ligne."
          },
          {
            q: "Memo AI est-il gratuit ?",
            a: "La page tarifaire annonce Memo Basic gratuit, plus des formules annuelle et à vie."
          },
          {
            q: "Memo AI fonctionne-t-il sous Linux ?",
            a: "Non. Le développeur ne cite que Windows et Mac."
          },
          {
            q: "Quelle version télécharger ?",
            a: "Au 1er janvier 2027, la 1.9.2 était la dernière version sur GitHub ; la page de téléchargement proposait encore la 1.8.10."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Memo AI réunit autour de modèles vocaux locaux de nombreuses fonctions de transcription et de sous-titrage, avec une offre Basic gratuite. Le code est fermé, le site est en retard sur les versions, et la traduction ou les résumés peuvent envoyer du texte en ligne sauf si vous choisissez une option locale."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Accueil](https://memo.ac/), pages de [téléchargement](https://memo.ac/download) et de [tarifs](https://memo.ac/pricing) de Memo AI, consultées le 1er janvier 2027.",
          "[Politique de confidentialité](https://memo.ac/privacy) et [conditions](https://memo.ac/terms), consultées le 25 décembre 2026.",
          "[Guide](https://memo.ac/guide/start-here) et [notes de version](https://memo.ac/releases), consultés le 1er janvier 2027.",
          "[README GitHub](https://github.com/Makememo/MemoAI) et [versions](https://github.com/Makememo/MemoAI/releases), consultés le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis Vibe](/fr/power-local-llm/vibe-transcribe-review) : transcription locale gratuite.",
          "[Avis Buzz](/fr/power-local-llm/buzz-captions-review) : sous-titres avec Whisper.",
          "[Avis TranscriptionSuite](/fr/power-local-llm/transcriptionsuite-review) : reconnaissance vocale open source.",
          "[Annuaire des applications d'IA locale](/fr/directory) : le catalogue complet des outils d'IA locale."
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
    title: "Reseña de Memo AI: transcripción local gratis y subtítulos",
    seoTitle: "Reseña de Memo AI: transcripción local gratis y subtítulos",
    intro: "Memo AI es una app para Windows y Mac que convierte audio, vídeo y enlaces de YouTube o pódcast en texto, subtítulos y notas. Los modelos de voz se ejecutan en tu ordenador y la traducción puede usar servicios en línea. Esta reseña se basa en la [web oficial](https://memo.ac/), la política de privacidad y las [versiones en GitHub](https://github.com/Makememo/MemoAI/releases), consultadas el 1 de enero de 2027.",
    metaDescription: "Reseña de Memo AI: transcripción y subtítulos locales gratis en Windows y Mac. Plan Basic, instalación, modelos de voz y traducción en línea.",
    twitterDescription: "Reseña de Memo AI: transcripción y subtítulos locales gratis en Windows y Mac. Plan Basic, instalación, modelos de voz y traducción en línea.",
    audience: "Quienes quieren transcribir con IA local y traducir subtítulos y saber qué sale a internet, cuánto cuesta y qué requiere.",
    readTime: "6 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "reseña Memo AI",
    targetKeywords: [
      "memo ai opiniones",
      "memo ai transcripción",
      "precio memo ai",
      "memo ai sin conexión",
      "memo ai subtítulos",
      "memo ai mac",
      "memo ai descargar windows"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**El plan Basic gratuito de Memo AI incluye transcripción y traducción de subtítulos ilimitadas, según la [página de precios](https://memo.ac/pricing) del desarrollador, con modelos de voz que se ejecutan en tu PC con Windows o tu Mac.** **La traducción no es necesariamente local: el README cita Google y Microsoft como servicios gratuitos integrados, y un modelo local con Ollama lo configuras tú.**",
    quickAnswerTop: {
      es: {
        question: "¿Es gratis Memo AI y funciona sin conexión?",
        answer: "La página de precios ofrece un plan gratuito Memo Basic con transcripción ilimitada. La portada dice que la app funciona sin conexión, pero eso vale más para la transcripción con un modelo descargado que para todo: la traducción integrada, las claves de IA en la nube, las descargas por enlace y los anuncios del plan gratuito usan internet.",
        bullets: [
          "Versión 1.9.2 del 24 de diciembre de 2026.",
          "Plan básico gratis; planes anual y de por vida.",
          "El reconocimiento de voz se ejecuta en tu equipo.",
          "La web aún ofrecía la 1.8.10 el 1 de enero de 2027."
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
        label: "¿Qué es Memo AI?",
        anchor: "what-is"
      },
      {
        label: "Cómo conseguirlo y precio",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar Memo AI",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Funciones según las fuentes",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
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
        label: "Para quién es",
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
            text: "Memo AI es una app de código cerrado para Windows y Mac que transcribe medios con modelos locales y crea subtítulos traducidos."
          },
          {
            type: "plain-terms",
            text: "Arrastras un archivo o pegas un enlace, la app escribe lo que se dice y exportas subtítulos o notas."
          }
        ],
        items: [
          "Versión: 1.9.2, del 24 de diciembre de 2026.",
          "Plataformas: Windows y Mac.",
          "Motor: Whisper, Parakeet y otros motores de voz locales.",
          "Precio: plan gratis, Pro anual o Believer de por vida.",
          "Responsable: la web nombra a Pemo LLC."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin prueba práctica: esta reseña se basa en las páginas y notas de versión del desarrollador."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Traducción:** los servicios gratis integrados según el [README](https://github.com/Makememo/MemoAI) son Google y Microsoft.",
          "**Versión:** la [página de descarga](https://memo.ac/download) iba por detrás de [GitHub](https://github.com/Makememo/MemoAI/releases).",
          "**Beta:** la [guía](https://memo.ac/guide/start-here) dice que hace falta un código de invitación.",
          "**Privacidad:** la [política](https://memo.ac/privacy) menciona anuncios de terceros en el plan gratis.",
          "**Derechos:** comprueba que puedes descargar y transcribir los medios que uses."
        ]
      },
      overview: {
        id: "what-is",
        title: "¿Qué es Memo AI?",
        content: [
          "**Memo AI es una app de escritorio que transcribe archivos y enlaces y después traduce y exporta el texto.** La portada cita además separación de hablantes, subtítulos en directo, notas flotantes, resúmenes con IA y síntesis de voz.",
          "Las notas de versión añaden Parakeet, FunASR, Sherpa ONNX y CrispASR como opciones locales junto a Whisper."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo y precio",
        content: [
          "**Los instaladores están en [memo.ac](https://memo.ac/download); las versiones más nuevas, en [GitHub](https://github.com/Makememo/MemoAI/releases).**"
        ],
        columns: [
          "Opción",
          "Detalles"
        ],
        rows: [
          {
            "Opción": "Windows (x64)",
            Detalles: "[Versión 1.9.2 en GitHub](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2)"
          },
          {
            "Opción": "Mac con Apple Silicon",
            Detalles: "[Versión 1.9.2 en GitHub](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2)"
          },
          {
            "Opción": "Mac con Intel",
            Detalles: "Versión 1.6.8 en la [página de descarga](https://memo.ac/download)"
          },
          {
            "Opción": "Memo Basic",
            Detalles: "Gratis"
          },
          {
            "Opción": "Memo Pro",
            Detalles: "$25.99 al año, 1 dispositivo"
          },
          {
            "Opción": "Memo Believer",
            Detalles: "$49.99 una vez, 1 dispositivo"
          },
          {
            "Opción": "Política de privacidad",
            Detalles: "[memo.ac/privacy](https://memo.ac/privacy)"
          },
          {
            "Opción": "Sitio web",
            Detalles: "[memo.ac](https://memo.ac/)"
          }
        ],
        note: "Los precios son de la [página de precios](https://memo.ac/pricing), leída el 1 de enero de 2027, y pueden cambiar. Pro figuraba rebajado desde $39.99 y Believer desde $99. Solo hay reembolso por compra duplicada o incompatibilidad, en 5 días. Los precios en tu país pueden variar según impuestos locales."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Memo AI",
        content: [
          "**Según la [guía de inicio](https://memo.ac/guide/start-here) y los archivos publicados por el desarrollador.**"
        ],
        numberedItems: [
          "Descarga el instalador para Windows o Mac con Apple Silicon desde [GitHub](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2) o [memo.ac](https://memo.ac/download).",
          "Si la app pide un código de invitación, solicítalo en memo.ac/code; la guía dice que Memo sigue en beta.",
          "Descarga o importa un modelo de voz en la app.",
          "Arrastra un archivo o pega un enlace de YouTube o de un pódcast.",
          "Pulsa Transcribir y revisa el texto.",
          "Exporta como SRT, VTT, Markdown o a Notion."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**El desarrollador pide al menos 8 GB de memoria en Windows y recomienda más de 16 GB.**"
        ],
        columns: [
          "Elemento",
          "Según las fuentes"
        ],
        rows: [
          {
            Elemento: "Windows",
            "Según las fuentes": "Windows 10 o posterior, mínimo 8 GB"
          },
          {
            Elemento: "Windows en ARM",
            "Según las fuentes": "No disponible"
          },
          {
            Elemento: "Mac",
            "Según las fuentes": "Apple Silicon; versión antigua para Intel"
          },
          {
            Elemento: "Memoria recomendada",
            "Según las fuentes": "Más de 16 GB, según la página de versiones"
          },
          {
            Elemento: "Modelos de voz",
            "Según las fuentes": "Se descargan o importan en la app"
          }
        ],
        note: "Según la guía, los modelos grandes pueden no funcionar en equipos modestos."
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        columns: [
          "Tarea",
          "Opciones",
          "Dónde se ejecuta"
        ],
        rows: [
          {
            Tarea: "Reconocimiento de voz",
            Opciones: "Whisper, Parakeet, FunASR, Sherpa ONNX, CrispASR",
            "Dónde se ejecuta": "Tu ordenador"
          },
          {
            Tarea: "Traducción local",
            Opciones: "Ollama",
            "Dónde se ejecuta": "Tu ordenador"
          },
          {
            Tarea: "Traducción en línea",
            Opciones: "Google, Microsoft (integrados), DeepL, servicios de IA",
            "Dónde se ejecuta": "En el proveedor"
          },
          {
            Tarea: "Transcripción en línea",
            Opciones: "Proveedor con tu clave de API",
            "Dónde se ejecuta": "En el proveedor"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        content: [
          "**Estas funciones proceden de las páginas del desarrollador.**"
        ],
        items: [
          "**Fuentes.** Archivos locales de audio y vídeo, enlaces de YouTube y pódcast.",
          "**Hablantes.** Separación de voces, local según la portada.",
          "**Traducción.** Google, Microsoft, DeepL y servicios de IA; Ollama para un modelo local.",
          "**Exportación.** SRT, VTT, Markdown y Notion.",
          "**Grabación.** La 1.9.0 graba a la vez micrófono y sonido del equipo."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Transcribir una charla o un pódcast** desde su enlace de YouTube o de pódcast.",
          "**Subtitular tus vídeos** a partir de archivos MP4, MP3, AAC o M4A.",
          "**Traducir subtítulos existentes** cargando un archivo SRT o VTT.",
          "**Grabar una llamada o clase** con micrófono y audio del equipo a la vez (desde la 1.9.0)."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: [
          "**De la [guía](https://memo.ac/guide/start-here) y la [página de descarga](https://memo.ac/download) del desarrollador.**"
        ],
        items: [
          "**Caracteres especiales en el nombre del archivo.** La app puede no leerlo.",
          "**Modelos grandes en un equipo modesto.** Según la guía, no funcionan.",
          "**Texto repetido en la transcripción.** Activa VAD en Settings, Lab.",
          "**Un enlace no carga.** Si el análisis de enlaces está bloqueado donde estás, activa el proxy del sistema en Settings, Proxy.",
          "**La traducción falla en Windows.** Algunos antivirus activan un cortafuegos que la bloquea."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según la [página de descarga](https://memo.ac/download), el reconocimiento usa un modelo local.** El texto va a un servicio externo si usas traducción en línea o una clave de IA en la nube. Desde la [versión 1.9.2](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2), la transcripción en línea puede usar la clave de API de un proveedor; el audio va entonces a ese servicio.",
          "La política cubre la web y la app. Cita nombre, correo y datos de pago para cuentas y compras, información de uso y del dispositivo, y publicidad de terceros para el plan gratis."
        ],
        callouts: [
          {
            type: "note",
            text: "La portada dice que ningún dato sale del dispositivo. La política y el README describen funciones en línea: entiende la frase referida a la transcripción local."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Creadores** que necesitan subtítulos para sus vídeos.",
          "**Estudiantes e investigadores** que convierten clases y entrevistas en notas.",
          "**Usuarios de Windows y Mac** que quieren modelos locales con interfaz gráfica."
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
            "Aplicación": "[Vibe](/es/power-local-llm/vibe-transcribe-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Código abierto con API HTTP local"
          },
          {
            "Aplicación": "[Buzz](/es/power-local-llm/buzz-captions-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Interfaz de código abierto para Whisper"
          },
          {
            "Aplicación": "[TranscriptionSuite](/es/power-local-llm/transcriptionsuite-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia principal": "Transcripción en directo y cuaderno de audio"
          }
        ],
        note: "Comprueba las funciones actuales en la página de cada app."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Puede Memo AI traducir sin un servicio en línea?",
            a: "Las notas de versión describen traducción local con Ollama, que se añade en Integraciones. Google y Microsoft son servicios en línea."
          },
          {
            q: "¿Es gratis Memo AI?",
            a: "La página de precios ofrece Memo Basic gratis, además de planes anual y de por vida."
          },
          {
            q: "¿Funciona en Linux?",
            a: "No. El desarrollador solo cita Windows y Mac."
          },
          {
            q: "¿Qué versión descargo?",
            a: "El 1 de enero de 2027 la última versión en GitHub era la 1.9.2; la página de descarga aún ofrecía la 1.8.10."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Memo AI ofrece muchas funciones de transcripción y subtítulos en torno a modelos de voz locales, con un plan Basic gratuito. Es de código cerrado, su web va por detrás de las versiones y la traducción o los resúmenes pueden enviar texto a internet si no eliges una opción local."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Portada](https://memo.ac/), páginas de [descarga](https://memo.ac/download) y [precios](https://memo.ac/pricing) de Memo AI, consultadas el 1 de enero de 2027.",
          "[Política de privacidad](https://memo.ac/privacy) y [condiciones](https://memo.ac/terms), consultadas el 25 de diciembre de 2026.",
          "[Guía](https://memo.ac/guide/start-here) y [notas de versión](https://memo.ac/releases), consultadas el 1 de enero de 2027.",
          "[README en GitHub](https://github.com/Makememo/MemoAI) y [versiones](https://github.com/Makememo/MemoAI/releases), consultados el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Vibe](/es/power-local-llm/vibe-transcribe-review): transcripción local gratis.",
          "[Reseña de Buzz](/es/power-local-llm/buzz-captions-review): subtítulos con Whisper.",
          "[Reseña de TranscriptionSuite](/es/power-local-llm/transcriptionsuite-review): voz a texto de código abierto.",
          "[Directorio de apps de IA local](/es/directory): el catálogo completo de herramientas de IA local."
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
    title: "Análise do Memo AI: transcrição local grátis e legendas",
    seoTitle: "Análise do Memo AI: transcrição local grátis e legendas",
    intro: "O Memo AI é um app para Windows e Mac que transforma áudio, vídeo e links do YouTube ou de podcasts em texto, legendas e notas. Os modelos de voz rodam no seu computador e a tradução pode usar serviços online. Esta análise se baseia no [site oficial](https://memo.ac/), na política de privacidade e nas [versões no GitHub](https://github.com/Makememo/MemoAI/releases), consultados em 1º de janeiro de 2027.",
    metaDescription: "Análise do Memo AI: transcrição e legendas locais grátis no Windows e no Mac. Plano Basic, instalação, modelos de voz e tradução pela internet.",
    twitterDescription: "Análise do Memo AI: transcrição e legendas locais grátis no Windows e no Mac. Plano Basic, instalação, modelos de voz e tradução pela internet.",
    audience: "Quem quer transcrever com IA local e traduzir legendas e saber o que vai para a internet, quanto custa e o que é necessário.",
    readTime: "6 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise Memo AI",
    targetKeywords: [
      "memo ai análise",
      "memo ai transcrição",
      "preço memo ai",
      "memo ai offline",
      "memo ai legendas",
      "memo ai mac",
      "memo ai baixar windows"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**O plano Basic gratuito do Memo AI inclui transcrição e tradução de legendas ilimitadas, segundo a [página de preços](https://memo.ac/pricing) do desenvolvedor, com modelos de voz rodando no seu PC com Windows ou no Mac.** **A tradução não é necessariamente local: o README cita Google e Microsoft como serviços gratuitos embutidos, e um modelo local com Ollama é configurado por você.**",
    quickAnswerTop: {
      pt: {
        question: "O Memo AI é grátis e funciona offline?",
        answer: "A página de preços traz um plano gratuito Memo Basic com transcrição ilimitada. A página inicial diz que o app funciona offline, mas isso vale mais para a transcrição com um modelo baixado do que para tudo: tradução embutida, chaves de IA na nuvem, downloads por link e anúncios no plano grátis usam a internet.",
        bullets: [
          "Versão 1.9.2 de 24 de dezembro de 2026.",
          "Plano básico grátis; planos anual e vitalício.",
          "O reconhecimento de voz roda no computador.",
          "O site ainda oferecia a 1.8.10 em 1º de janeiro de 2027."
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
        label: "O que é o Memo AI?",
        anchor: "what-is"
      },
      {
        label: "Como obter e preço",
        anchor: "get-it"
      },
      {
        label: "Como instalar o Memo AI",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Recursos descritos pelas fontes",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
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
        label: "Para quem serve",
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
            text: "O Memo AI é um app de código fechado para Windows e Mac que transcreve mídia com modelos locais e cria legendas traduzidas."
          },
          {
            type: "plain-terms",
            text: "Você arrasta um arquivo ou cola um link, o app escreve o que é dito e você exporta legendas ou notas."
          }
        ],
        items: [
          "Versão: 1.9.2, de 24 de dezembro de 2026.",
          "Plataformas: Windows e Mac.",
          "Motor: Whisper, Parakeet e outros motores de voz locais.",
          "Preço: plano grátis, Pro anual ou Believer vitalício.",
          "Responsável: o site cita a Pemo LLC."
        ],
        callouts: [
          {
            type: "note",
            text: "Não testado na prática: esta análise se baseia nas páginas e notas de versão do desenvolvedor."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Tradução:** os serviços grátis integrados no [README](https://github.com/Makememo/MemoAI) são Google e Microsoft.",
          "**Versão:** a [página de download](https://memo.ac/download) estava atrás do [GitHub](https://github.com/Makememo/MemoAI/releases).",
          "**Beta:** o [guia](https://memo.ac/guide/start-here) diz que é preciso um código de convite.",
          "**Privacidade:** a [política](https://memo.ac/privacy) menciona anúncios de terceiros no plano grátis.",
          "**Direitos:** confira se você pode baixar e transcrever a mídia usada."
        ]
      },
      overview: {
        id: "what-is",
        title: "O que é o Memo AI?",
        content: [
          "**O Memo AI é um app de desktop que transcreve arquivos e links e depois traduz e exporta o texto.** A página inicial cita ainda separação de falantes, legendas ao vivo, notas flutuantes, resumos por IA e síntese de voz.",
          "As notas de versão acrescentam Parakeet, FunASR, Sherpa ONNX e CrispASR como opções locais ao lado do Whisper."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter e preço",
        content: [
          "**Os instaladores ficam em [memo.ac](https://memo.ac/download); versões mais novas, no [GitHub](https://github.com/Makememo/MemoAI/releases).**"
        ],
        columns: [
          "Opção",
          "Detalhes"
        ],
        rows: [
          {
            "Opção": "Windows (x64)",
            Detalhes: "[Versão 1.9.2 no GitHub](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2)"
          },
          {
            "Opção": "Mac com Apple Silicon",
            Detalhes: "[Versão 1.9.2 no GitHub](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2)"
          },
          {
            "Opção": "Mac com Intel",
            Detalhes: "Versão 1.6.8 na [página de download](https://memo.ac/download)"
          },
          {
            "Opção": "Memo Basic",
            Detalhes: "Grátis"
          },
          {
            "Opção": "Memo Pro",
            Detalhes: "$25.99 por ano, 1 aparelho"
          },
          {
            "Opção": "Memo Believer",
            Detalhes: "$49.99 uma vez, 1 aparelho"
          },
          {
            "Opção": "Política de privacidade",
            Detalhes: "[memo.ac/privacy](https://memo.ac/privacy)"
          },
          {
            "Opção": "Site",
            Detalhes: "[memo.ac](https://memo.ac/)"
          }
        ],
        note: "Os preços são da [página de preços](https://memo.ac/pricing), lida em 1º de janeiro de 2027, e podem mudar. O Pro aparecia com desconto sobre $39.99 e o Believer sobre $99. Reembolso só em compra duplicada ou incompatibilidade, em até 5 dias. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Memo AI",
        content: [
          "**Com base no [guia de início](https://memo.ac/guide/start-here) e nos arquivos publicados pelo desenvolvedor.**"
        ],
        numberedItems: [
          "Baixe o instalador para Windows ou Mac com Apple Silicon no [GitHub](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2) ou em [memo.ac](https://memo.ac/download).",
          "Se o app pedir um código de convite, solicite em memo.ac/code; o guia diz que o Memo ainda está em beta.",
          "Baixe ou importe um modelo de voz no app.",
          "Arraste um arquivo ou cole um link do YouTube ou de podcast.",
          "Clique em Transcrever e confira o texto.",
          "Exporte como SRT, VTT, Markdown ou para o Notion."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**O desenvolvedor pede no mínimo 8 GB de memória no Windows e recomenda mais de 16 GB.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "Windows",
            "O que dizem as fontes": "Windows 10 ou posterior, mínimo 8 GB"
          },
          {
            Item: "Windows em ARM",
            "O que dizem as fontes": "Não disponível"
          },
          {
            Item: "Mac",
            "O que dizem as fontes": "Apple Silicon; versão antiga para Intel"
          },
          {
            Item: "Memória recomendada",
            "O que dizem as fontes": "Mais de 16 GB, segundo a página de versões"
          },
          {
            Item: "Modelos de voz",
            "O que dizem as fontes": "Baixados ou importados no app"
          }
        ],
        note: "Segundo o guia, modelos grandes podem não rodar em máquinas mais fracas."
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        columns: [
          "Tarefa",
          "Opções",
          "Onde roda"
        ],
        rows: [
          {
            Tarefa: "Reconhecimento de voz",
            "Opções": "Whisper, Parakeet, FunASR, Sherpa ONNX, CrispASR",
            "Onde roda": "Seu computador"
          },
          {
            Tarefa: "Tradução local",
            "Opções": "Ollama",
            "Onde roda": "Seu computador"
          },
          {
            Tarefa: "Tradução online",
            "Opções": "Google, Microsoft (embutidos), DeepL, serviços de IA",
            "Onde roda": "No provedor"
          },
          {
            Tarefa: "Transcrição online",
            "Opções": "Provedor com a sua chave de API",
            "Onde roda": "No provedor"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        content: [
          "**Esses recursos vêm das páginas do desenvolvedor.**"
        ],
        items: [
          "**Fontes.** Arquivos locais de áudio e vídeo, links do YouTube e de podcasts.",
          "**Falantes.** Separação de vozes, local segundo a página inicial.",
          "**Tradução.** Google, Microsoft, DeepL e serviços de IA; Ollama para um modelo local.",
          "**Exportação.** SRT, VTT, Markdown e Notion.",
          "**Gravação.** A 1.9.0 grava microfone e som do computador ao mesmo tempo."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Transcrever uma palestra ou podcast** pelo link do YouTube ou do podcast.",
          "**Legendar os próprios vídeos** a partir de arquivos MP4, MP3, AAC ou M4A.",
          "**Traduzir legendas prontas** carregando um arquivo SRT ou VTT.",
          "**Gravar uma chamada ou aula** com microfone e áudio do computador juntos (a partir da 1.9.0)."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: [
          "**Do [guia](https://memo.ac/guide/start-here) e da [página de download](https://memo.ac/download) do desenvolvedor.**"
        ],
        items: [
          "**Caracteres especiais no nome do arquivo.** O app pode não conseguir lê-lo.",
          "**Modelos grandes em máquina fraca.** Segundo o guia, eles não rodam.",
          "**Texto repetido na transcrição.** Ative o VAD em Settings, Lab.",
          "**Um link não carrega.** Se a análise de links é bloqueada onde você está, ative o proxy do sistema em Settings, Proxy.",
          "**A tradução falha no Windows.** Alguns antivírus ativam um firewall que a bloqueia."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo a [página de download](https://memo.ac/download), o reconhecimento usa um modelo local.** O texto vai para um serviço externo se você usar tradução on-line ou uma chave de IA na nuvem. Desde a [versão 1.9.2](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2), a transcrição online pode usar a chave de API de um provedor; o áudio então vai para esse serviço.",
          "A política cobre o site e o app. Cita nome, e-mail e dados de pagamento em contas e compras, informações de uso e do aparelho e publicidade de terceiros para o plano grátis."
        ],
        callouts: [
          {
            type: "note",
            text: "A página inicial diz que nenhum dado sai do aparelho. A política e o README descrevem recursos on-line: entenda a frase como referente à transcrição local."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Criadores** que precisam de legendas para os próprios vídeos.",
          "**Estudantes e pesquisadores** que transformam aulas e entrevistas em notas.",
          "**Usuários de Windows e Mac** que querem modelos locais com interface gráfica."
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
            Aplicativo: "[Vibe](/pt/power-local-llm/vibe-transcribe-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Código aberto com API HTTP local"
          },
          {
            Aplicativo: "[Buzz](/pt/power-local-llm/buzz-captions-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Interface de código aberto para Whisper"
          },
          {
            Aplicativo: "[TranscriptionSuite](/pt/power-local-llm/transcriptionsuite-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / GPL-3.0",
            "Principal diferença": "Transcrição ao vivo e caderno de áudio"
          }
        ],
        note: "Confira os recursos atuais na página de cada app."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Memo AI traduz sem serviço on-line?",
            a: "As notas de versão descrevem tradução local pelo Ollama, adicionada em Integrações. Google e Microsoft são serviços on-line."
          },
          {
            q: "O Memo AI é grátis?",
            a: "A página de preços traz o Memo Basic grátis, além de planos anual e vitalício."
          },
          {
            q: "Funciona no Linux?",
            a: "Não. O desenvolvedor cita apenas Windows e Mac."
          },
          {
            q: "Qual versão devo baixar?",
            a: "Em 1º de janeiro de 2027, a versão mais recente no GitHub era a 1.9.2; a página de download ainda oferecia a 1.8.10."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Memo AI reúne muitos recursos de transcrição e legendas em torno de modelos de voz locais, com plano Basic gratuito. O código é fechado, o site está atrás das versões, e tradução ou resumos podem enviar texto à internet se você não escolher uma opção local."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Página inicial](https://memo.ac/), páginas de [download](https://memo.ac/download) e [preços](https://memo.ac/pricing) do Memo AI, consultadas em 1º de janeiro de 2027.",
          "[Política de privacidade](https://memo.ac/privacy) e [termos](https://memo.ac/terms), consultados em 25 de dezembro de 2026.",
          "[Guia](https://memo.ac/guide/start-here) e [notas de versão](https://memo.ac/releases), consultados em 1º de janeiro de 2027.",
          "[README no GitHub](https://github.com/Makememo/MemoAI) e [versões](https://github.com/Makememo/MemoAI/releases), consultados em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Vibe](/pt/power-local-llm/vibe-transcribe-review): transcrição local grátis.",
          "[Análise do Buzz](/pt/power-local-llm/buzz-captions-review): legendas com Whisper.",
          "[Análise do TranscriptionSuite](/pt/power-local-llm/transcriptionsuite-review): fala para texto em código aberto.",
          "[Diretório de apps de IA local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    title: "Memo AIレビュー：無料のローカル文字起こし",
    seoTitle: "Memo AIレビュー：無料のローカル文字起こし",
    intro: "Memo AIは、音声、動画、YouTubeやポッドキャストのリンクをテキスト、字幕、メモにするWindows・Mac向けアプリです。音声モデルは手元で動き、翻訳はオンラインサービスを使う場合があります。本稿は[公式サイト](https://memo.ac/)、プライバシーポリシー、[GitHubのリリース](https://github.com/Makememo/MemoAI/releases)を2027年1月1日に確認して書いています。",
    metaDescription: "Memo AIレビュー：WindowsとMacで使える無料のローカル文字起こしと字幕作成。Basicプランの内容、導入手順、音声モデル、オンライン翻訳の扱いを解説します。",
    twitterDescription: "Memo AIレビュー：WindowsとMacで使える無料のローカル文字起こしと字幕作成。Basicプランの内容、導入手順、音声モデル、オンライン翻訳の扱いを解説します。",
    audience: "ローカルAIで文字起こしと字幕翻訳をしたい方で、オンラインになる処理、料金、必要環境を知りたい方向けです。",
    readTime: "6分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Memo AI レビュー",
    targetKeywords: [
      "memo ai レビュー",
      "memo ai 文字起こし",
      "memo ai 料金",
      "memo ai オフライン",
      "memo ai 字幕",
      "memo ai mac",
      "memo ai windows ダウンロード"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**Memo AIの無料Basicプランは、開発元の[料金ページ](https://memo.ac/pricing)によると文字起こしと字幕翻訳が無制限で、音声モデルは手元のWindows PCやMacで動きます。** **翻訳は端末内とは限りません。READMEは内蔵の無料サービスとしてGoogleとMicrosoftを挙げ、ローカルのOllamaモデルは自分で設定します。**",
    quickAnswerTop: {
      ja: {
        question: "Memo AIは無料で、オフラインでも使えますか？",
        answer: "料金ページには文字起こし無制限の無料プランMemo Basicがあります。公式サイトはオフラインで動くとしていますが、当てはまるのは主にダウンロード済みモデルでの文字起こしです。内蔵翻訳、クラウドAIのキー、リンクからの取得、無料プランの広告はインターネットを使います。",
        bullets: [
          "バージョン1.9.2（2026年12月24日）。",
          "無料の基本プランと、年額・買い切りの有料プラン。",
          "音声認識は自分のコンピューターで実行。",
          "2027年1月1日時点で公式サイトは1.8.10を配布。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "要点の回答",
        anchor: "quick-answer"
      },
      {
        label: "インストール前に",
        anchor: "before-you-install"
      },
      {
        label: "Memo AIとは",
        anchor: "what-is"
      },
      {
        label: "入手方法と料金",
        anchor: "get-it"
      },
      {
        label: "Memo AIのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "必要な環境",
        anchor: "requirements"
      },
      {
        label: "ローカルモデルの対応",
        anchor: "local-models"
      },
      {
        label: "情報源が示す機能",
        anchor: "key-features"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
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
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "競合と代替手段",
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
            text: "Memo AIは、端末内の音声モデルでメディアを文字起こしし、翻訳字幕を作るWindows・Mac向けのクローズドソースアプリです。"
          },
          {
            type: "plain-terms",
            text: "ファイルを入れるかリンクを貼ると発言が書き出され、字幕やノートとして書き出せます。"
          }
        ],
        items: [
          "リリース：2026年12月24日のバージョン1.9.2。",
          "対応：WindowsとMac。",
          "エンジン：Whisper、Parakeetなどのローカル音声エンジン。",
          "料金：無料版、年額のPro、買い切りのBeliever。",
          "運営：公式サイトはPemo LLCと記載しています。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機テストはしていません。本稿は開発元のページとリリースノートに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "インストール前に",
        items: [
          "**翻訳：**[README](https://github.com/Makememo/MemoAI)が挙げる内蔵の無料サービスはGoogleとMicrosoftです。",
          "**版：**確認時点で[ダウンロードページ](https://memo.ac/download)は[GitHub](https://github.com/Makememo/MemoAI/releases)より古い版でした。",
          "**ベータ：**[ガイド](https://memo.ac/guide/start-here)は招待コードが必要としています。",
          "**プライバシー：**[ポリシー](https://memo.ac/privacy)は無料版の利用者への第三者広告に触れています。",
          "**権利：**取得・文字起こしするメディアを利用してよいか確認してください。"
        ]
      },
      overview: {
        id: "what-is",
        title: "Memo AIとは",
        content: [
          "**Memo AIは手元のメディアやリンクを文字起こしし、翻訳して書き出すデスクトップアプリです。** トップページには話者分離、リアルタイム字幕、フロートノート、AI要約、音声合成も挙げられています。",
          "リリースノートでは、Whisperに加えてParakeet、FunASR、Sherpa ONNX、CrispASRがローカルの選択肢です。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法と料金",
        content: [
          "**インストーラーは[memo.ac](https://memo.ac/download)、新しいビルドは[GitHub](https://github.com/Makememo/MemoAI/releases)にあります。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
          {
            "項目": "Windows（x64）",
            "内容": "[GitHubの1.9.2](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2)"
          },
          {
            "項目": "Mac（Apple Silicon）",
            "内容": "[GitHubの1.9.2](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2)"
          },
          {
            "項目": "Mac（Intel）",
            "内容": "[ダウンロードページ](https://memo.ac/download)の1.6.8"
          },
          {
            "項目": "Memo Basic",
            "内容": "無料"
          },
          {
            "項目": "Memo Pro",
            "内容": "年$25.99、1台"
          },
          {
            "項目": "Memo Believer",
            "内容": "買い切り$49.99、1台"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[memo.ac/privacy](https://memo.ac/privacy)"
          },
          {
            "項目": "公式サイト",
            "内容": "[memo.ac](https://memo.ac/)"
          }
        ],
        note: "価格は[料金ページ](https://memo.ac/pricing)を2027年1月1日に確認したもので、変わる場合があります。表示ではProは$39.99、Believerは$99からの値下げです。返金は二重購入か端末非対応の場合のみで、5日以内です。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      setup: {
        id: "setup",
        title: "Memo AIのセットアップ手順",
        content: [
          "**開発元の[スタートガイド](https://memo.ac/guide/start-here)と配布ファイルに基づきます。**"
        ],
        numberedItems: [
          "[GitHub](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2)か[memo.ac](https://memo.ac/download)から、WindowsまたはApple Silicon Mac用のインストーラーを入手します。",
          "招待コードを求められたら、memo.ac/codeで申請します。ガイドによるとMemoはまだベータ版です。",
          "アプリ内で音声モデルをダウンロードまたは読み込みます。",
          "ファイルをドロップするか、YouTubeやポッドキャストのリンクを貼ります。",
          "文字起こしを実行して内容を確認します。",
          "SRT、VTT、Markdown、またはNotionに書き出します。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "必要な環境",
        content: [
          "**開発元はWindowsでメモリ8GB以上を求め、16GB超を推奨しています。**"
        ],
        columns: [
          "項目",
          "情報源の記載"
        ],
        rows: [
          {
            "項目": "Windows",
            "情報源の記載": "Windows 10以降、8GB以上"
          },
          {
            "項目": "ARM版Windows",
            "情報源の記載": "非対応"
          },
          {
            "項目": "Mac",
            "情報源の記載": "Apple Silicon。Intelは旧版"
          },
          {
            "項目": "推奨メモリ",
            "情報源の記載": "16GB超（リリースページ）"
          },
          {
            "項目": "音声モデル",
            "情報源の記載": "アプリで取得または読み込み"
          }
        ],
        note: "ガイドによると、性能の低い端末では大きなモデルが使えないことがあります。"
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデルの対応",
        columns: [
          "用途",
          "選択肢",
          "実行場所"
        ],
        rows: [
          {
            "用途": "音声認識",
            "選択肢": "Whisper, Parakeet, FunASR, Sherpa ONNX, CrispASR",
            "実行場所": "手元のコンピューター"
          },
          {
            "用途": "翻訳（ローカル）",
            "選択肢": "Ollama",
            "実行場所": "手元のコンピューター"
          },
          {
            "用途": "翻訳（オンライン）",
            "選択肢": "Google・Microsoft（内蔵）、DeepL、AIサービス",
            "実行場所": "事業者側"
          },
          {
            "用途": "文字起こし（オンライン）",
            "選択肢": "APIキーを使う事業者",
            "実行場所": "事業者側"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**以下の機能は開発元のページに基づきます。**"
        ],
        items: [
          "**入力。** 手元の音声・動画、YouTubeとポッドキャストのリンク。",
          "**話者。** 話者分離。トップページではローカル実行とされています。",
          "**翻訳。** Google、Microsoft、DeepL、AIサービス。ローカルモデルはOllama。",
          "**書き出し。** SRT、VTT、Markdown、Notion。",
          "**録音。** 1.9.0でマイクとPCの音を同時に録音できます。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**講演やポッドキャストの文字起こし。** YouTubeやポッドキャストのリンクを使います。",
          "**自分の動画に字幕を付ける。** MP4、MP3、AAC、M4Aファイルを使います。",
          "**既存の字幕を翻訳。** SRTやVTTファイルを読み込みます。",
          "**通話や講義の録音。** マイクとパソコンの音声を同時に録れます（1.9.0以降）。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: [
          "**開発元の[ガイド](https://memo.ac/guide/start-here)と[ダウンロードページ](https://memo.ac/download)に基づきます。**"
        ],
        items: [
          "**ファイル名の特殊文字。** アプリが読み込めないことがあります。",
          "**低性能な機器で大きいモデルを使う。** ガイドによると動きません。",
          "**文字起こしに同じ文が繰り返される。** Settings、LabでVADを有効にします。",
          "**リンクが読み込めない。** 地域でリンク解析が使えない場合は、Settings、Proxyでシステムプロキシを有効にします。",
          "**Windowsで翻訳が失敗する。** 一部のウイルス対策ソフトがファイアウォールを有効にして遮断します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**[ダウンロードページ](https://memo.ac/download)によると、認識にはローカルモデルを使います。** オンライン翻訳やクラウドAIのキーを使うと文章は外部に送られます。[バージョン1.9.2](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2)からは、事業者のAPIキーを使うオンライン文字起こしも選べ、その場合は音声がそのサービスに送られます。",
          "ポリシーはサイトとアプリの両方が対象です。アカウントや購入の氏名・メール・支払い情報、利用や端末の情報、無料版の第三者広告が記載されています。"
        ],
        callouts: [
          {
            type: "note",
            text: "トップページはデータが端末から出ないとしていますが、ポリシーとREADMEはオンライン機能を記載しています。この表現は端末内の文字起こしを指すものと読んでください。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**自分の動画に字幕を付けたい制作者。**",
          "**講義や取材をノートにする学生・研究者。**",
          "**画面操作でローカル音声モデルを使いたいWindows・Mac利用者。**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替手段",
        columns: [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Vibe](/ja/power-local-llm/vibe-transcribe-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "ローカルHTTP APIを持つオープンソース"
          },
          {
            "アプリ": "[Buzz](/ja/power-local-llm/buzz-captions-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "Whisperのオープンソース画面"
          },
          {
            "アプリ": "[TranscriptionSuite](/ja/power-local-llm/transcriptionsuite-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "無料 / GPL-3.0",
            "主な違い": "ライブ文字起こしと音声ノート"
          }
        ],
        note: "最新の機能は各アプリの公式ページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "オンラインサービスなしで翻訳できますか？",
            a: "リリースノートにはOllamaによるローカルAI翻訳があり、連携設定で追加します。GoogleとMicrosoftはオンラインサービスです。"
          },
          {
            q: "Memo AIは無料ですか？",
            a: "料金ページに無料のMemo Basicと、年額・買い切りの有料プランがあります。"
          },
          {
            q: "Linuxで使えますか？",
            a: "いいえ。開発元はWindowsとMacのみを挙げています。"
          },
          {
            q: "どの版を入れればよいですか？",
            a: "2027年1月1日時点でGitHubの最新は1.9.2、ダウンロードページはまだ1.8.10でした。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "Memo AIはローカル音声モデルを軸に文字起こしと字幕の機能が幅広く、無料のBasicプランがあります。ソースは非公開で、公式サイトはリリースより遅れており、ローカルの選択肢を選ばないと翻訳や要約で文章が外部に送られることがあります。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "Memo AIの[トップ](https://memo.ac/)、[ダウンロード](https://memo.ac/download)、[料金](https://memo.ac/pricing)ページ（2027年1月1日確認）",
          "[プライバシーポリシー](https://memo.ac/privacy)と[利用規約](https://memo.ac/terms)（2026年12月25日確認）",
          "[ガイド](https://memo.ac/guide/start-here)と[リリースノート](https://memo.ac/releases)（2027年1月1日確認）",
          "[GitHubのREADME](https://github.com/Makememo/MemoAI)と[リリース](https://github.com/Makememo/MemoAI/releases)（2027年1月1日確認）"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Vibeレビュー](/ja/power-local-llm/vibe-transcribe-review)：無料のローカル文字起こし。",
          "[Buzzレビュー](/ja/power-local-llm/buzz-captions-review)：Whisperで字幕。",
          "[TranscriptionSuiteレビュー](/ja/power-local-llm/transcriptionsuite-review)：オープンソースの音声認識。",
          "[ローカルAIアプリ一覧](/ja/directory)：ローカルAIツールの全カタログ。"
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
    title: "Memo AI 评测：免费的本地语音转写与字幕生成",
    seoTitle: "Memo AI 评测：免费的本地语音转写与字幕生成",
    intro: "Memo AI 是一款 Windows 和 Mac 应用，可把音频、视频以及 YouTube 或播客链接转成文字、字幕和笔记。语音模型在本机运行，翻译可能使用在线服务。本文依据[官方网站](https://memo.ac/)、隐私政策和 [GitHub 发布页](https://github.com/Makememo/MemoAI/releases)，于 2027 年 1 月 1 日查阅。",
    metaDescription: "Memo AI 评测：在 Windows 和 Mac 上免费进行本地转写和生成字幕。介绍 Basic 方案内容、安装步骤、语音模型以及在线翻译的数据流向。",
    twitterDescription: "Memo AI 评测：在 Windows 和 Mac 上免费进行本地转写和生成字幕。介绍 Basic 方案内容、安装步骤、语音模型以及在线翻译的数据流向。",
    audience: "想用本地AI转写并翻译字幕、同时了解哪些步骤会联网、价格和系统要求的用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Memo AI 评测",
    targetKeywords: [
      "memo ai 评测",
      "memo ai 转写",
      "memo ai 价格",
      "memo ai 离线",
      "memo ai 字幕",
      "memo ai mac",
      "memo ai windows 下载"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**据开发者的[价格页面](https://memo.ac/pricing)，Memo AI 的免费 Basic 方案包含不限量的语音转文字和字幕翻译，语音模型在你自己的 Windows 电脑或 Mac 上运行。** **翻译不一定在本地：README 列出的内置免费服务是 Google 和 Microsoft，本地 Ollama 模型需要自行设置。**",
    quickAnswerTop: {
      zh: {
        question: "Memo AI 免费吗？能离线使用吗？",
        answer: "价格页面列出了不限量转写的免费方案 Memo Basic。官网称应用可离线运行，但这主要指使用已下载模型进行转写：内置翻译、云端 AI 密钥、链接下载以及免费版广告都需要联网。",
        bullets: [
          "版本1.9.2，发布于2026年12月24日。",
          "基础版免费，另有年付和终身付费方案。",
          "语音识别在你的电脑上运行。",
          "2027年1月1日官网仍提供1.8.10。"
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
        label: "什么是Memo AI？",
        anchor: "what-is"
      },
      {
        label: "获取方式与价格",
        anchor: "get-it"
      },
      {
        label: "如何安装 Memo AI",
        anchor: "setup"
      },
      {
        label: "系统要求",
        anchor: "requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "来源中描述的功能",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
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
        label: "适合谁",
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
            text: "Memo AI是闭源的Windows和Mac应用，用本地语音模型转写媒体并生成翻译字幕。"
          },
          {
            type: "plain-terms",
            text: "拖入文件或粘贴链接，应用写出所说内容，再导出字幕或笔记。"
          }
        ],
        items: [
          "版本：2026 年 12 月 24 日发布的 1.9.2。",
          "平台：Windows和Mac。",
          "引擎：Whisper、Parakeet等本地语音引擎。",
          "价格：免费版、年付Pro或终身Believer。",
          "运营方：网站标注Pemo LLC。"
        ],
        callouts: [
          {
            type: "note",
            text: "未经实际测试：本文依据开发者的页面和版本说明。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装前须知",
        items: [
          "**翻译：**[README](https://github.com/Makememo/MemoAI)列出的内置免费服务是Google和Microsoft。",
          "**版本：**查阅时[下载页](https://memo.ac/download)落后于[GitHub](https://github.com/Makememo/MemoAI/releases)。",
          "**测试阶段：**[指南](https://memo.ac/guide/start-here)称需要邀请码。",
          "**隐私：**[隐私政策](https://memo.ac/privacy)提到向免费用户投放第三方广告。",
          "**权利：**请确认你有权下载并转写所用媒体。"
        ]
      },
      overview: {
        id: "what-is",
        title: "什么是Memo AI？",
        content: [
          "**Memo AI是桌面应用，转写本地媒体文件和链接，再翻译并导出文本。** 首页还列出说话人区分、实时字幕、悬浮笔记、AI摘要和语音合成。",
          "版本说明显示，除Whisper外还有Parakeet、FunASR、Sherpa ONNX和CrispASR等本地选项。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式与价格",
        content: [
          "**安装包可从[memo.ac](https://memo.ac/download)下载，更新版本见[GitHub](https://github.com/Makememo/MemoAI/releases)。**"
        ],
        columns: [
          "项目",
          "详情"
        ],
        rows: [
          {
            "项目": "Windows（x64）",
            "详情": "[GitHub版本1.9.2](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2)"
          },
          {
            "项目": "Mac（Apple Silicon）",
            "详情": "[GitHub版本1.9.2](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2)"
          },
          {
            "项目": "Mac（Intel）",
            "详情": "[下载页](https://memo.ac/download)上的1.6.8"
          },
          {
            "项目": "Memo Basic",
            "详情": "免费"
          },
          {
            "项目": "Memo Pro",
            "详情": "每年$25.99，1台设备"
          },
          {
            "项目": "Memo Believer",
            "详情": "一次性$49.99，1台设备"
          },
          {
            "项目": "隐私政策",
            "详情": "[memo.ac/privacy](https://memo.ac/privacy)"
          },
          {
            "项目": "官网",
            "详情": "[memo.ac](https://memo.ac/)"
          }
        ],
        note: "价格取自[价格页](https://memo.ac/pricing)，2027年1月1日读取，可能变动。页面显示Pro原价$39.99、Believer原价$99，现为优惠价。仅重复购买或设备不兼容可在5天内退款。"
      },
      setup: {
        id: "setup",
        title: "如何安装 Memo AI",
        content: [
          "**依据开发者的[入门指南](https://memo.ac/guide/start-here)和发布文件。**"
        ],
        numberedItems: [
          "从 [GitHub](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2) 或 [memo.ac](https://memo.ac/download) 下载 Windows 或 Apple 芯片 Mac 安装包。",
          "若应用要求邀请码，可在 memo.ac/code 申请；指南称 Memo 仍处于测试阶段。",
          "在应用内下载或导入语音模型。",
          "拖入文件，或粘贴 YouTube 或播客链接。",
          "点击转写并检查文本。",
          "导出为 SRT、VTT、Markdown 或发送到 Notion。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "系统要求",
        content: [
          "**开发者要求Windows至少8GB内存，并建议16GB以上。**"
        ],
        columns: [
          "项目",
          "来源说明"
        ],
        rows: [
          {
            "项目": "Windows",
            "来源说明": "Windows 10及以上，至少8GB"
          },
          {
            "项目": "ARM版Windows",
            "来源说明": "不支持"
          },
          {
            "项目": "Mac",
            "来源说明": "Apple Silicon；Intel为旧版本"
          },
          {
            "项目": "推荐内存",
            "来源说明": "16GB以上（发布页）"
          },
          {
            "项目": "语音模型",
            "来源说明": "在应用内下载或导入"
          }
        ],
        note: "指南称配置较低的机器可能无法使用大模型。"
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        columns: [
          "任务",
          "选项",
          "运行位置"
        ],
        rows: [
          {
            "任务": "语音识别",
            "选项": "Whisper, Parakeet, FunASR, Sherpa ONNX, CrispASR",
            "运行位置": "你的电脑"
          },
          {
            "任务": "翻译（本地）",
            "选项": "Ollama",
            "运行位置": "你的电脑"
          },
          {
            "任务": "翻译（在线）",
            "选项": "Google、Microsoft（内置）、DeepL、AI 服务",
            "运行位置": "服务商"
          },
          {
            "任务": "转写（在线）",
            "选项": "使用你的 API Key 的服务商",
            "运行位置": "服务商"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**以下功能来自开发者的页面。**"
        ],
        items: [
          "**来源。** 本地音视频文件、YouTube和播客链接。",
          "**说话人。** 说话人区分，首页称在本地运行。",
          "**翻译。** Google、Microsoft、DeepL和AI服务；本地模型用Ollama。",
          "**导出。** SRT、VTT、Markdown和Notion。",
          "**录音。** 1.9.0支持同时录麦克风和电脑声音。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**转写讲座或播客：**使用其 YouTube 或播客链接。",
          "**为自己的视频加字幕：**支持 MP4、MP3、AAC、M4A 文件。",
          "**翻译现有字幕：**载入 SRT 或 VTT 文件。",
          "**录制通话或课程：**同时录麦克风和电脑声音（1.9.0 起）。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: [
          "**来自开发者的[指南](https://memo.ac/guide/start-here)和[下载页面](https://memo.ac/download)。**"
        ],
        items: [
          "**文件名含特殊字符。**应用可能无法读取。",
          "**在低配机器上用大模型。**指南称无法运行。",
          "**转写结果重复。**在 Settings、Lab 中启用 VAD。",
          "**链接无法加载。**若所在地区无法解析链接，在 Settings、Proxy 中启用系统代理。",
          "**Windows 上翻译失败。**部分杀毒软件会开启防火墙将其拦截。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**[下载页](https://memo.ac/download)称语音识别使用本地模型。** 使用在线翻译或云端AI密钥时，文本会发送给外部服务。自[1.9.2 版](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2)起，在线转写可使用服务商的 API Key，此时音频会发送给该服务。",
          "隐私政策同时适用于网站和应用，列出账号与购买所需的姓名、邮箱和支付信息、使用与设备信息，以及面向免费用户的第三方广告。"
        ],
        callouts: [
          {
            type: "note",
            text: "首页称数据不会离开设备，但政策和README描述了联网功能；应理解为指本地转写。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "需要给自己视频加字幕的**创作者**。",
          "把课程和访谈整理成笔记的**学生与研究者**。",
          "想用图形界面运行本地语音模型的**Windows和Mac用户**。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Vibe](/zh/power-local-llm/vibe-transcribe-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费 / MIT",
            "主要区别": "开源，带本地HTTP API"
          },
          {
            "应用": "[Buzz](/zh/power-local-llm/buzz-captions-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费 / MIT",
            "主要区别": "Whisper的开源界面"
          },
          {
            "应用": "[TranscriptionSuite](/zh/power-local-llm/transcriptionsuite-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费 / GPL-3.0",
            "主要区别": "实时转写和音频笔记本"
          }
        ],
        note: "请以各应用官方页面的现有功能为准。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Memo AI能不靠在线服务翻译吗？",
            a: "版本说明提到可通过Ollama做本地AI翻译，在集成设置中添加。Google和Microsoft属于在线服务。"
          },
          {
            q: "Memo AI免费吗？",
            a: "价格页列有免费的Memo Basic，另有年付和终身方案。"
          },
          {
            q: "支持Linux吗？",
            a: "不支持。开发者只列出Windows和Mac。"
          },
          {
            q: "应该下载哪个版本？",
            a: "2027 年 1 月 1 日时，GitHub 最新版为 1.9.2，下载页面仍提供 1.8.10。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Memo AI 围绕本地语音模型提供丰富的转写和字幕功能，并有免费的 Basic 方案。它是闭源软件，官网版本落后于发布页；若不选择本地方案，翻译或摘要可能把文本发送到网上。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "Memo AI[首页](https://memo.ac/)、[下载](https://memo.ac/download)和[价格](https://memo.ac/pricing)页面，2027年1月1日查阅。",
          "[隐私政策](https://memo.ac/privacy)和[服务条款](https://memo.ac/terms)，2026年12月25日查阅。",
          "[指南](https://memo.ac/guide/start-here)和[版本说明](https://memo.ac/releases)，2027年1月1日查阅。",
          "[GitHub README](https://github.com/Makememo/MemoAI)和[发布页](https://github.com/Makememo/MemoAI/releases)，2027年1月1日查阅。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Vibe评测](/zh/power-local-llm/vibe-transcribe-review)：免费本地转写。",
          "[Buzz评测](/zh/power-local-llm/buzz-captions-review)：用Whisper做字幕。",
          "[TranscriptionSuite评测](/zh/power-local-llm/transcriptionsuite-review)：开源语音转文字。",
          "[本地AI应用目录](/zh/directory)：完整的本地AI工具清单。"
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
    title: "مراجعة Memo AI: تفريغ محلي مجاني وترجمة للفيديو",
    seoTitle: "مراجعة Memo AI: تفريغ محلي مجاني وترجمة للفيديو",
    intro: "Memo AI تطبيق لنظامي Windows وMac يحوّل الصوت والفيديو وروابط YouTube أو البودكاست إلى نص وترجمات وملاحظات. تعمل نماذج الكلام على حاسوبك، وقد تستخدم الترجمة خدمات عبر الإنترنت. تستند هذه المراجعة إلى [الموقع الرسمي](https://memo.ac/) وسياسة الخصوصية و[إصدارات GitHub](https://github.com/Makememo/MemoAI/releases)، وقد فُحصت في 1 يناير 2027.",
    metaDescription: "مراجعة Memo AI: تفريغ وترجمات محلية مجانية على Windows وMac. ما تشمله خطة Basic، وخطوات الإعداد، ونماذج الكلام، والترجمة عبر الإنترنت.",
    twitterDescription: "مراجعة Memo AI: تفريغ وترجمات محلية مجانية على Windows وMac. ما تشمله خطة Basic، وخطوات الإعداد، ونماذج الكلام، والترجمة عبر الإنترنت.",
    audience: "من يريد تفريغاً بذكاء اصطناعي محلي وترجمة للنصوص ومعرفة ما يتم عبر الإنترنت والتكلفة والمتطلبات.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Memo AI",
    targetKeywords: [
      "مراجعة Memo AI",
      "تفريغ الصوت Memo AI",
      "سعر Memo AI",
      "Memo AI دون اتصال",
      "ترجمات Memo AI",
      "Memo AI على Mac",
      "تنزيل Memo AI لنظام Windows"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**بحسب [صفحة الأسعار](https://memo.ac/pricing) لدى المطوّر، تشمل خطة Basic المجانية في Memo AI تفريغاً صوتياً وترجمة للترجمات المصاحبة بلا حدود، وتعمل نماذج الكلام على حاسوب Windows أو Mac لديك.** **ليست الترجمة محلية بالضرورة: يذكر README أن Google وMicrosoft هما الخدمتان المجانيتان المدمجتان، أما نموذج Ollama المحلي فتضبطه بنفسك.**",
    quickAnswerTop: {
      ar: {
        question: "هل Memo AI مجاني، وهل يعمل دون اتصال؟",
        answer: "تعرض صفحة الأسعار خطة Memo Basic المجانية بتفريغ غير محدود. وتقول الصفحة الرئيسية إن التطبيق يعمل دون اتصال، لكن ذلك ينطبق على التفريغ بنموذج منزَّل أكثر من كل الميزات: فالترجمة المدمجة ومفاتيح الذكاء السحابي وتنزيل الروابط وإعلانات الخطة المجانية تستخدم الإنترنت.",
        bullets: [
          "الإصدار 1.9.2 بتاريخ 24 ديسمبر 2026.",
          "خطة أساسية مجانية وخطط مدفوعة سنوية ومدى الحياة.",
          "يجري التعرف على الكلام على حاسوبك.",
          "كان الموقع ما زال يقدّم 1.8.10 في 1 يناير 2027."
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
        label: "ما هو Memo AI؟",
        anchor: "what-is"
      },
      {
        label: "الحصول عليه والسعر",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Memo AI",
        anchor: "setup"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "الميزات كما تصفها المصادر",
        anchor: "key-features"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage-examples"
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
        label: "لمن يناسب",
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
            text: "Memo AI تطبيق مغلق المصدر لنظامي Windows وMac يفرّغ الوسائط بنماذج محلية وينشئ ترجمات نصية."
          },
          {
            type: "plain-terms",
            text: "تضيف ملفاً أو تلصق رابطاً فيكتب التطبيق ما يقال، ثم تصدّر الترجمات أو الملاحظات."
          }
        ],
        items: [
          "الإصدار: 1.9.2 بتاريخ 24 ديسمبر 2026.",
          "المنصات: Windows وMac.",
          "المحرك: Whisper وParakeet ومحركات صوت محلية أخرى.",
          "السعر: خطة مجانية أو Pro سنوياً أو Believer مدى الحياة.",
          "المشغّل: يذكر الموقع Pemo LLC."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نختبره عملياً: تستند هذه المراجعة إلى صفحات المطوّر وملاحظات الإصدار."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل التثبيت",
        items: [
          "**الترجمة:** الخدمتان المجانيتان المدمجتان في [README](https://github.com/Makememo/MemoAI) هما Google وMicrosoft.",
          "**الإصدار:** كانت [صفحة التنزيل](https://memo.ac/download) متأخرة عن [GitHub](https://github.com/Makememo/MemoAI/releases) عند التحقق.",
          "**تجريبي:** يقول [الدليل](https://memo.ac/guide/start-here) إن رمز دعوة مطلوب.",
          "**الخصوصية:** تذكر [السياسة](https://memo.ac/privacy) إعلانات من أطراف ثالثة للخطة المجانية.",
          "**الحقوق:** تأكد من حقك في تنزيل الوسائط التي تستخدمها وتفريغها."
        ]
      },
      overview: {
        id: "what-is",
        title: "ما هو Memo AI؟",
        content: [
          "**Memo AI تطبيق سطح مكتب يفرّغ ملفات الوسائط المحلية والروابط ثم يترجم النص ويصدّره.** وتذكر الصفحة الرئيسية أيضاً تمييز المتحدثين والترجمات الفورية وملاحظات عائمة وملخصات بالذكاء الاصطناعي وتوليد الكلام.",
          "تضيف ملاحظات الإصدارات Parakeet وFunASR وSherpa ONNX وCrispASR خيارات محلية إلى جانب Whisper."
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول عليه والسعر",
        content: [
          "**ملفات التثبيت على [memo.ac](https://memo.ac/download)، والإصدارات الأحدث على [GitHub](https://github.com/Makememo/MemoAI/releases).**"
        ],
        columns: [
          "الخيار",
          "التفاصيل"
        ],
        rows: [
          {
            "الخيار": "Windows (x64)",
            "التفاصيل": "[إصدار 1.9.2 على GitHub](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2)"
          },
          {
            "الخيار": "Mac بشريحة Apple",
            "التفاصيل": "[إصدار 1.9.2 على GitHub](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2)"
          },
          {
            "الخيار": "Mac بمعالج Intel",
            "التفاصيل": "الإصدار 1.6.8 في [صفحة التنزيل](https://memo.ac/download)"
          },
          {
            "الخيار": "Memo Basic",
            "التفاصيل": "مجاني"
          },
          {
            "الخيار": "Memo Pro",
            "التفاصيل": "$25.99 سنوياً لجهاز واحد"
          },
          {
            "الخيار": "Memo Believer",
            "التفاصيل": "$49.99 مرة واحدة لجهاز واحد"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "التفاصيل": "[memo.ac/privacy](https://memo.ac/privacy)"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[memo.ac](https://memo.ac/)"
          }
        ],
        note: "الأسعار من [صفحة الأسعار](https://memo.ac/pricing) وقُرئت في 1 يناير 2027 وقد تتغير. وظهر Pro مخفضاً من $39.99 وBeliever من $99. الاسترداد مقصور على الشراء المكرر أو عدم التوافق خلال 5 أيام."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Memo AI",
        content: [
          "**استناداً إلى [دليل البدء](https://memo.ac/guide/start-here) وملفات الإصدار لدى المطوّر.**"
        ],
        numberedItems: [
          "نزّل مثبّت Windows أو Mac بمعالج Apple Silicon من [GitHub](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2) أو [memo.ac](https://memo.ac/download).",
          "إذا طلب التطبيق رمز دعوة فاطلبه من memo.ac/code؛ يذكر الدليل أن Memo ما زال تجريبياً.",
          "نزّل نموذج كلام أو استورده داخل التطبيق.",
          "أفلت ملفاً أو الصق رابط YouTube أو بودكاست.",
          "اضغط على التفريغ وراجع النص.",
          "صدّر بصيغة SRT أو VTT أو Markdown أو إلى Notion."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**يطلب المطوّر 8 GB من الذاكرة على الأقل في Windows ويوصي بأكثر من 16 GB.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "Windows",
            "ما تقوله المصادر": "Windows 10 أو أحدث و8 GB على الأقل"
          },
          {
            "البند": "Windows على ARM",
            "ما تقوله المصادر": "غير متاح"
          },
          {
            "البند": "Mac",
            "ما تقوله المصادر": "Apple Silicon؛ نسخة قديمة لـIntel"
          },
          {
            "البند": "الذاكرة الموصى بها",
            "ما تقوله المصادر": "أكثر من 16 GB بحسب صفحة الإصدارات"
          },
          {
            "البند": "نماذج الصوت",
            "ما تقوله المصادر": "تُنزَّل أو تُستورد داخل التطبيق"
          }
        ],
        note: "يقول الدليل إن النماذج الكبيرة قد لا تعمل على الأجهزة الأضعف."
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        columns: [
          "المهمة",
          "الخيارات",
          "مكان التشغيل"
        ],
        rows: [
          {
            "المهمة": "التعرّف على الكلام",
            "الخيارات": "Whisper, Parakeet, FunASR, Sherpa ONNX, CrispASR",
            "مكان التشغيل": "حاسوبك"
          },
          {
            "المهمة": "ترجمة محلية",
            "الخيارات": "Ollama",
            "مكان التشغيل": "حاسوبك"
          },
          {
            "المهمة": "ترجمة عبر الإنترنت",
            "الخيارات": "Google وMicrosoft (مدمجتان) وDeepL وخدمات الذكاء الاصطناعي",
            "مكان التشغيل": "لدى المزوّد"
          },
          {
            "المهمة": "تفريغ عبر الإنترنت",
            "الخيارات": "مزوّد بمفتاح API الخاص بك",
            "مكان التشغيل": "لدى المزوّد"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات الرئيسية",
        content: [
          "**هذه الميزات مأخوذة من صفحات المطوّر.**"
        ],
        items: [
          "**المصادر.** ملفات صوت وفيديو محلية وروابط YouTube والبودكاست.",
          "**المتحدثون.** تمييز المتحدثين، محلياً بحسب الصفحة الرئيسية.",
          "**الترجمة.** Google وMicrosoft وDeepL وخدمات ذكاء اصطناعي؛ وOllama لنموذج محلي.",
          "**التصدير.** SRT وVTT وMarkdown وNotion.",
          "**التسجيل.** يسجّل الإصدار 1.9.0 الميكروفون وصوت الحاسوب معاً."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**تفريغ محاضرة أو بودكاست** من رابط YouTube أو البودكاست.",
          "**إضافة ترجمة لمقاطعك** من ملفات MP4 أو MP3 أو AAC أو M4A.",
          "**ترجمة ملفات ترجمة موجودة** بتحميل ملف SRT أو VTT.",
          "**تسجيل مكالمة أو درس** بالميكروفون وصوت الحاسوب معاً (من 1.9.0)."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: [
          "**من [دليل](https://memo.ac/guide/start-here) المطوّر و[صفحة التنزيل](https://memo.ac/download).**"
        ],
        items: [
          "**رموز خاصة في اسم الملف.** قد يتعذّر على التطبيق قراءته.",
          "**نماذج كبيرة على جهاز ضعيف.** يقول الدليل إنها لن تعمل.",
          "**نص مكرر في التفريغ.** فعّل VAD من Settings ثم Lab.",
          "**رابط لا يُحمَّل.** إذا كان تحليل الروابط محجوباً لديك ففعّل وكيل النظام من Settings ثم Proxy.",
          "**تعذّر الترجمة على Windows.** تفعّل بعض برامج مكافحة الفيروسات جدار حماية يحجبها."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تقول [صفحة التنزيل](https://memo.ac/download) إن التعرف يستخدم نموذجاً محلياً.** يذهب النص إلى خدمة خارجية عند استخدام الترجمة عبر الإنترنت أو مفتاح ذكاء اصطناعي سحابي. ومنذ [الإصدار 1.9.2](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2) يمكن للتفريغ عبر الإنترنت استخدام مفتاح API لأحد المزوّدين، وعندها يُرسل الصوت إلى تلك الخدمة.",
          "تشمل السياسة الموقع والتطبيق، وتذكر الاسم والبريد وبيانات الدفع للحسابات والمشتريات، ومعلومات الاستخدام والجهاز، وإعلانات أطراف ثالثة للخطة المجانية."
        ],
        callouts: [
          {
            type: "note",
            text: "تقول الصفحة الرئيسية إن أي بيانات لا تغادر الجهاز، لكن السياسة وREADME يصفان ميزات عبر الإنترنت؛ فافهم العبارة على أنها تخص التفريغ المحلي."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**صنّاع المحتوى** الذين يحتاجون ترجمات نصية لفيديوهاتهم.",
          "**الطلاب والباحثون** الذين يحوّلون المحاضرات والمقابلات إلى ملاحظات.",
          "**مستخدمو Windows وMac** الذين يريدون نماذج صوت محلية بواجهة رسومية."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفارق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[Vibe](/ar/power-local-llm/vibe-transcribe-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الرخصة": "مجاني / MIT",
            "الفارق الأساسي": "مفتوح المصدر مع واجهة HTTP محلية"
          },
          {
            "التطبيق": "[Buzz](/ar/power-local-llm/buzz-captions-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الرخصة": "مجاني / MIT",
            "الفارق الأساسي": "واجهة مفتوحة المصدر لـWhisper"
          },
          {
            "التطبيق": "[TranscriptionSuite](/ar/power-local-llm/transcriptionsuite-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الرخصة": "مجاني / GPL-3.0",
            "الفارق الأساسي": "تفريغ مباشر ودفتر صوتي"
          }
        ],
        note: "تحقّق من الميزات الحالية في صفحة كل تطبيق."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يستطيع Memo AI الترجمة دون خدمة عبر الإنترنت؟",
            a: "تصف ملاحظات الإصدارات ترجمة محلية عبر Ollama تضاف من التكاملات. أما Google وMicrosoft فخدمتان عبر الإنترنت."
          },
          {
            q: "هل Memo AI مجاني؟",
            a: "تعرض صفحة الأسعار خطة Memo Basic المجانية وخططاً سنوية ومدى الحياة."
          },
          {
            q: "هل يعمل على Linux؟",
            a: "لا، يذكر المطوّر Windows وMac فقط."
          },
          {
            q: "أي إصدار أنزّل؟",
            a: "في 1 يناير 2027 كان 1.9.2 أحدث إصدار على GitHub، بينما ظلت صفحة التنزيل تقدّم 1.8.10."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يقدّم Memo AI مجموعة واسعة من ميزات التفريغ والترجمات المصاحبة حول نماذج كلام محلية، مع خطة Basic مجانية. وهو مغلق المصدر، وموقعه متأخر عن إصداراته، وقد ترسل الترجمة أو التلخيص النص عبر الإنترنت ما لم تختر خياراً محلياً."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[الصفحة الرئيسية](https://memo.ac/) وصفحتا [التنزيل](https://memo.ac/download) و[الأسعار](https://memo.ac/pricing) لـMemo AI، في 1 يناير 2027.",
          "[سياسة الخصوصية](https://memo.ac/privacy) و[الشروط](https://memo.ac/terms)، في 25 ديسمبر 2026.",
          "[الدليل](https://memo.ac/guide/start-here) و[ملاحظات الإصدارات](https://memo.ac/releases)، في 1 يناير 2027.",
          "[ملف README على GitHub](https://github.com/Makememo/MemoAI) و[الإصدارات](https://github.com/Makememo/MemoAI/releases)، في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Vibe](/ar/power-local-llm/vibe-transcribe-review): تفريغ محلي مجاني.",
          "[مراجعة Buzz](/ar/power-local-llm/buzz-captions-review): ترجمات نصية بواسطة Whisper.",
          "[مراجعة TranscriptionSuite](/ar/power-local-llm/transcriptionsuite-review): تحويل الكلام إلى نص بمصدر مفتوح.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    title: "Memo AI 리뷰: 무료 로컬 받아쓰기와 자막 만들기",
    seoTitle: "Memo AI 리뷰: 무료 로컬 받아쓰기와 자막 만들기",
    intro: "Memo AI는 오디오, 동영상, YouTube나 팟캐스트 링크를 텍스트, 자막, 노트로 바꾸는 Windows·Mac 앱입니다. 음성 모델은 내 컴퓨터에서 실행되고 번역은 온라인 서비스를 쓸 수 있습니다. 이 리뷰는 [공식 웹사이트](https://memo.ac/), 개인정보 처리방침, [GitHub 릴리스](https://github.com/Makememo/MemoAI/releases)를 2027년 1월 1일에 확인해 작성했습니다.",
    metaDescription: "Memo AI 리뷰: Windows와 Mac에서 무료 로컬 받아쓰기와 자막 만들기. Basic 요금제 구성, 설치 방법, 음성 모델, 온라인 번역을 정리했습니다.",
    twitterDescription: "Memo AI 리뷰: Windows와 Mac에서 무료 로컬 받아쓰기와 자막 만들기. Basic 요금제 구성, 설치 방법, 음성 모델, 온라인 번역을 정리했습니다.",
    audience: "로컬 AI로 받아쓰기와 자막 번역을 하려는 분으로, 온라인으로 가는 단계와 가격, 요구 사항을 알고 싶은 분을 위한 글입니다.",
    readTime: "6분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Memo AI 리뷰",
    targetKeywords: [
      "memo ai 리뷰",
      "memo ai 받아쓰기",
      "memo ai 가격",
      "memo ai 오프라인",
      "memo ai 자막",
      "memo ai mac",
      "memo ai windows 다운로드"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "Windows PC"
    ],
    leadAnswerBlock: "**개발사의 [요금 페이지](https://memo.ac/pricing)에 따르면 Memo AI의 무료 Basic 요금제에는 무제한 받아쓰기와 자막 번역이 포함되며, 음성 모델은 내 Windows PC나 Mac에서 실행됩니다.** **번역이 반드시 로컬은 아닙니다. README는 내장 무료 서비스로 Google과 Microsoft를 들며, 로컬 Ollama 모델은 직접 설정해야 합니다.**",
    quickAnswerTop: {
      ko: {
        question: "Memo AI는 무료이며 오프라인에서도 되나요?",
        answer: "요금 페이지에는 받아쓰기가 무제한인 무료 Memo Basic 요금제가 있습니다. 홈페이지는 오프라인에서도 작동한다고 하지만, 이는 모든 기능보다는 내려받은 모델을 쓰는 받아쓰기에 해당합니다. 내장 번역, 클라우드 AI 키, 링크 다운로드, 무료 요금제의 광고는 인터넷을 사용합니다.",
        bullets: [
          "버전 1.9.2, 2026년 12월 24일 출시.",
          "무료 기본 요금제와 연간·평생 유료 요금제.",
          "음성 인식은 내 컴퓨터에서 실행됩니다.",
          "2027년 1월 1일에도 웹사이트는 1.8.10을 제공했습니다."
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
        label: "Memo AI란?",
        anchor: "what-is"
      },
      {
        label: "다운로드와 가격",
        anchor: "get-it"
      },
      {
        label: "Memo AI 설치 방법",
        anchor: "setup"
      },
      {
        label: "요구 사항",
        anchor: "requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "자료에 소개된 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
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
        label: "추천 대상",
        anchor: "who-should-use"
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
        label: "총평",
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
            text: "Memo AI는 로컬 음성 모델로 미디어를 받아쓰고 번역 자막을 만드는 Windows·Mac용 비공개 소스 앱입니다."
          },
          {
            type: "plain-terms",
            text: "파일을 넣거나 링크를 붙여 넣으면 말한 내용을 글로 적고, 자막이나 노트로 내보냅니다."
          }
        ],
        items: [
          "릴리스: 2026년 12월 24일 버전 1.9.2.",
          "플랫폼: Windows와 Mac.",
          "엔진: Whisper, Parakeet 등 로컬 음성 엔진.",
          "가격: 무료 요금제, 연간 Pro, 평생 Believer.",
          "운영: 웹사이트는 Pemo LLC를 표기합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 테스트하지 않았습니다. 이 리뷰는 개발사의 페이지와 릴리스 노트를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "설치 전 확인",
        items: [
          "**번역:** [README](https://github.com/Makememo/MemoAI)의 내장 무료 서비스는 Google과 Microsoft입니다.",
          "**버전:** 확인 당시 [다운로드 페이지](https://memo.ac/download)는 [GitHub](https://github.com/Makememo/MemoAI/releases)보다 뒤처졌습니다.",
          "**베타:** [가이드](https://memo.ac/guide/start-here)는 초대 코드가 필요하다고 합니다.",
          "**개인정보:** [처리방침](https://memo.ac/privacy)은 무료 이용자 대상 제3자 광고를 언급합니다.",
          "**권리:** 사용하는 미디어를 내려받아 받아쓸 권한이 있는지 확인하세요."
        ]
      },
      overview: {
        id: "what-is",
        title: "Memo AI란?",
        content: [
          "**Memo AI는 로컬 미디어 파일과 링크를 받아쓴 뒤 번역해 내보내는 데스크톱 앱입니다.** 홈페이지는 화자 구분, 실시간 자막, 떠 있는 노트, AI 요약, 음성 합성도 안내합니다.",
          "릴리스 노트에 따르면 Whisper 외에 Parakeet, FunASR, Sherpa ONNX, CrispASR도 로컬 선택지입니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "다운로드와 가격",
        content: [
          "**설치 파일은 [memo.ac](https://memo.ac/download)에, 최신 빌드는 [GitHub](https://github.com/Makememo/MemoAI/releases)에 있습니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
          {
            "항목": "Windows (x64)",
            "내용": "[GitHub 1.9.2](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2)"
          },
          {
            "항목": "Mac (Apple Silicon)",
            "내용": "[GitHub 1.9.2](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2)"
          },
          {
            "항목": "Mac (Intel)",
            "내용": "[다운로드 페이지](https://memo.ac/download)의 1.6.8"
          },
          {
            "항목": "Memo Basic",
            "내용": "무료"
          },
          {
            "항목": "Memo Pro",
            "내용": "연 $25.99, 기기 1대"
          },
          {
            "항목": "Memo Believer",
            "내용": "1회 $49.99, 기기 1대"
          },
          {
            "항목": "개인정보처리방침",
            "내용": "[memo.ac/privacy](https://memo.ac/privacy)"
          },
          {
            "항목": "웹사이트",
            "내용": "[memo.ac](https://memo.ac/)"
          }
        ],
        note: "가격은 [요금 페이지](https://memo.ac/pricing)를 2027년 1월 1일에 확인한 것으로 바뀔 수 있습니다. 페이지에는 Pro가 $39.99, Believer가 $99에서 할인된 것으로 표시되었습니다. 환불은 중복 구매나 기기 비호환만 5일 이내에 가능합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      setup: {
        id: "setup",
        title: "Memo AI 설치 방법",
        content: [
          "**개발사의 [시작 가이드](https://memo.ac/guide/start-here)와 배포 파일을 기준으로 합니다.**"
        ],
        numberedItems: [
          "[GitHub](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2) 또는 [memo.ac](https://memo.ac/download)에서 Windows용 또는 Apple Silicon Mac용 설치 파일을 받습니다.",
          "앱이 초대 코드를 요구하면 memo.ac/code에서 신청합니다. 가이드에 따르면 Memo는 아직 베타입니다.",
          "앱에서 음성 모델을 내려받거나 가져옵니다.",
          "파일을 끌어 놓거나 YouTube·팟캐스트 링크를 붙여 넣습니다.",
          "받아쓰기를 실행하고 텍스트를 확인합니다.",
          "SRT, VTT, Markdown 또는 Notion으로 내보냅니다."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사항",
        content: [
          "**개발사는 Windows에서 최소 8GB 메모리를 요구하며 16GB 초과를 권장합니다.**"
        ],
        columns: [
          "항목",
          "자료의 설명"
        ],
        rows: [
          {
            "항목": "Windows",
            "자료의 설명": "Windows 10 이상, 최소 8GB"
          },
          {
            "항목": "ARM용 Windows",
            "자료의 설명": "지원하지 않음"
          },
          {
            "항목": "Mac",
            "자료의 설명": "Apple Silicon, Intel은 구버전"
          },
          {
            "항목": "권장 메모리",
            "자료의 설명": "16GB 초과(릴리스 페이지)"
          },
          {
            "항목": "음성 모델",
            "자료의 설명": "앱에서 다운로드 또는 가져오기"
          }
        ],
        note: "가이드에 따르면 사양이 낮은 컴퓨터에서는 큰 모델을 쓰지 못할 수 있습니다."
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        columns: [
          "작업",
          "선택지",
          "실행 위치"
        ],
        rows: [
          {
            "작업": "음성 인식",
            "선택지": "Whisper, Parakeet, FunASR, Sherpa ONNX, CrispASR",
            "실행 위치": "내 컴퓨터"
          },
          {
            "작업": "번역(로컬)",
            "선택지": "Ollama",
            "실행 위치": "내 컴퓨터"
          },
          {
            "작업": "번역(온라인)",
            "선택지": "Google, Microsoft(내장), DeepL, AI 서비스",
            "실행 위치": "제공업체"
          },
          {
            "작업": "받아쓰기(온라인)",
            "선택지": "내 API 키를 쓰는 제공업체",
            "실행 위치": "제공업체"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**다음 기능은 개발사 페이지에 나온 내용입니다.**"
        ],
        items: [
          "**입력.** 로컬 오디오·영상 파일, YouTube와 팟캐스트 링크.",
          "**화자.** 화자 구분. 홈페이지는 로컬 실행이라고 합니다.",
          "**번역.** Google, Microsoft, DeepL, AI 서비스. 로컬 모델은 Ollama.",
          "**내보내기.** SRT, VTT, Markdown, Notion.",
          "**녹음.** 1.9.0은 마이크와 컴퓨터 소리를 동시에 녹음합니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**강연이나 팟캐스트 받아쓰기.** YouTube나 팟캐스트 링크를 사용합니다.",
          "**내 영상에 자막 달기.** MP4, MP3, AAC, M4A 파일을 씁니다.",
          "**기존 자막 번역.** SRT나 VTT 파일을 불러옵니다.",
          "**통화나 강의 녹음.** 마이크와 컴퓨터 소리를 함께 녹음합니다(1.9.0 이상)."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: [
          "**개발사의 [가이드](https://memo.ac/guide/start-here)와 [다운로드 페이지](https://memo.ac/download)에서 가져왔습니다.**"
        ],
        items: [
          "**파일 이름의 특수 문자.** 앱이 파일을 읽지 못할 수 있습니다.",
          "**저사양 PC에서 큰 모델 사용.** 가이드에 따르면 실행되지 않습니다.",
          "**받아쓰기에 같은 문장이 반복됨.** Settings, Lab에서 VAD를 켭니다.",
          "**링크가 불러와지지 않음.** 지역에서 링크 분석이 막혀 있으면 Settings, Proxy에서 시스템 프록시를 켭니다.",
          "**Windows에서 번역 실패.** 일부 백신이 방화벽을 켜서 차단합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**[다운로드 페이지](https://memo.ac/download)에 따르면 음성 인식은 로컬 모델을 씁니다.** 온라인 번역이나 클라우드 AI 키를 쓰면 글이 외부 서비스로 전송됩니다. [1.9.2 버전](https://github.com/Makememo/MemoAI/releases/tag/v1.9.2)부터는 제공업체의 API 키로 온라인 받아쓰기를 할 수 있으며, 이때 오디오가 해당 서비스로 전송됩니다.",
          "처리방침은 웹사이트와 앱에 모두 적용됩니다. 계정·구매용 이름, 이메일, 결제 정보, 사용 및 기기 정보, 무료 이용자 대상 제3자 광고를 명시합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "홈페이지는 데이터가 기기를 벗어나지 않는다고 하지만 처리방침과 README에는 온라인 기능이 있습니다. 이 표현은 로컬 받아쓰기에 관한 것으로 읽어야 합니다."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "추천 대상",
        items: [
          "자기 영상에 자막이 필요한 **크리에이터**.",
          "강의와 인터뷰를 노트로 만드는 **학생과 연구자**.",
          "그래픽 화면으로 로컬 음성 모델을 쓰려는 **Windows·Mac 사용자**."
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
            "앱": "[Vibe](/ko/power-local-llm/vibe-transcribe-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "로컬 HTTP API를 갖춘 오픈 소스"
          },
          {
            "앱": "[Buzz](/ko/power-local-llm/buzz-captions-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "Whisper용 오픈 소스 화면"
          },
          {
            "앱": "[TranscriptionSuite](/ko/power-local-llm/transcriptionsuite-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "핵심 차이": "실시간 받아쓰기와 오디오 노트"
          }
        ],
        note: "최신 기능은 각 앱의 공식 페이지에서 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "온라인 서비스 없이 번역할 수 있습니까?",
            a: "릴리스 노트에는 Ollama를 통한 로컬 AI 번역이 있으며 연동 설정에서 추가합니다. Google과 Microsoft는 온라인 서비스입니다."
          },
          {
            q: "Memo AI는 무료입니까?",
            a: "요금 페이지에 무료 Memo Basic과 연간·평생 요금제가 있습니다."
          },
          {
            q: "Linux에서 됩니까?",
            a: "아닙니다. 개발사는 Windows와 Mac만 안내합니다."
          },
          {
            q: "어느 버전을 받아야 합니까?",
            a: "2027년 1월 1일 기준 GitHub 최신 버전은 1.9.2이며 다운로드 페이지는 아직 1.8.10을 제공했습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "Memo AI는 로컬 음성 모델을 중심으로 받아쓰기와 자막 기능이 다양하며 무료 Basic 요금제가 있습니다. 소스는 비공개이고 웹사이트 버전이 릴리스보다 늦으며, 로컬 옵션을 선택하지 않으면 번역이나 요약 과정에서 텍스트가 온라인으로 전송될 수 있습니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "Memo AI [홈페이지](https://memo.ac/), [다운로드](https://memo.ac/download)·[요금](https://memo.ac/pricing) 페이지, 2027년 1월 1일 확인.",
          "[개인정보처리방침](https://memo.ac/privacy)과 [약관](https://memo.ac/terms), 2026년 12월 25일 확인.",
          "[가이드](https://memo.ac/guide/start-here)와 [릴리스 노트](https://memo.ac/releases), 2027년 1월 1일 확인.",
          "[GitHub README](https://github.com/Makememo/MemoAI)와 [릴리스](https://github.com/Makememo/MemoAI/releases), 2027년 1월 1일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Vibe 리뷰](/ko/power-local-llm/vibe-transcribe-review): 무료 로컬 받아쓰기.",
          "[Buzz 리뷰](/ko/power-local-llm/buzz-captions-review): Whisper 자막.",
          "[TranscriptionSuite 리뷰](/ko/power-local-llm/transcriptionsuite-review): 오픈 소스 음성 인식.",
          "[로컬 AI 앱 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
