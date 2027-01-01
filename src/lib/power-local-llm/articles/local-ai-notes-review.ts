// Local AI Notes Review: iOS 26.2 requirement, no device sync and on-device data flow (FeatureAppPost)
// Slug: local-ai-notes-review
// Companion to: whisper-notes-review, hillnote-review, ai-notebook-review, knownote-review
// Sources (all read 2026-12-26, no hands-on testing): local-ai-notes.app (home incl. FAQ and models, /privacy-policy last updated 2026-12-22, /terms-of-use,
// /impressum: an individual developer, Germany), App Store listing id6761732368 and iTunes lookup (version 1.7, currentVersionReleaseDate 2026-12-22, released 2026-05-05,
// free, 4+, iPhone/iPad/Mac Universal Purchase). Free app, no currency figures (the licence revenue threshold is stated without a number), so no currency localisation.
// geo-translation: APPLIED (8 locales). ja/ko local example: none found.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://local-ai-notes.app",
    nugget: {
      angle: "free search by meaning and answers from your notes on the device",
      fact: "Per the maker, Local AI Notes is free without an account and finds notes by meaning and answers from your notes, documents and recordings with models that run on the iPhone, iPad or Mac.",
      sourceUrl: "https://local-ai-notes.app",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-26",
    dateModified: "2026-12-26",
    next_refresh_due: "2027-06-26",
    theme: "Productivity & Knowledge Tools",
    title: "Local AI Notes Review: Free On-Device Notes for Apple",
    seoTitle: "Local AI Notes Review: Free On-Device Notes for Apple",
    intro: "Local AI Notes is a free notes app for iPhone, iPad and Mac that, per its maker, searches by meaning and answers from your own notes, documents and recordings on the device, with no account and no servers that receive your content. The listing, website, privacy policy and terms were read on 26 December 2026.",
    metaDescription: "Local AI Notes is a free notes app for iPhone, iPad and Mac that searches by meaning and answers from your notes with on-device models, per its maker.",
    twitterDescription: "Local AI Notes is a free notes app for iPhone, iPad and Mac that searches by meaning and answers from your notes with on-device models, per its maker.",
    audience: "People who want to know what Local AI Notes needs to run, what stays on the device per its privacy policy, and which limits and claims the sources leave open.",
    readTime: "7 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Local AI Notes review",
    targetKeywords: [
      "local ai notes",
      "local ai notes review",
      "local ai notes app",
      "local-ai-notes.app",
      "local ai notes iphone",
      "local ai notes mac",
      "on-device notes app"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac"
    ],
    leadAnswerBlock: "**Local AI Notes is a free notes app for iPhone, iPad and Mac that, per its maker, finds notes by meaning and answers questions from your notes, documents and recordings with models that run on the device.** It needs iOS 26.2 or macOS 26 (version 1.7, updated 22 December 2026).",
    quickAnswerTop: {
      en: {
        question: "What do I need to run Local AI Notes?",
        answer: "Per its maker, you get free search by meaning and answers from your own notes, on the device. You need an iPhone or iPad on iOS or iPadOS 26.2, or a Mac on macOS 26 or later; no account is needed and the interface is English only.",
        bullets: [
          "One free App Store download covers iPhone, iPad and Mac, per the maker.",
          "The optional Smart Mode language model is a separate download of about 0.8 to 5 GB.",
          "Notes, documents and recordings stay on the device, per the privacy policy.",
          "Moving notes between devices means exporting and importing a file."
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
        label: "Before You Install Local AI Notes",
        anchor: "before-you-install"
      },
      {
        label: "What Is Local AI Notes?",
        anchor: "what-is-local-ai-notes"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "What You Need",
        anchor: "requirements"
      },
      {
        label: "How to Set Up Local AI Notes",
        anchor: "setup"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Key Features",
        anchor: "key-features"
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
        label: "Who Should Use It",
        anchor: "who-should-use"
      },
      {
        label: "Limits",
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
            text: "Local AI Notes is a free notes app that sorts notes, searches by meaning and answers questions about your notes and documents with models that run on the device, per its maker."
          },
          {
            type: "plain-terms",
            text: "You write, speak or drop in a PDF; the app files and links it, and an optional downloaded language model writes fuller answers and summaries, according to the maker."
          }
        ],
        items: [
          "Maintenance: version 1.7 was released on 22 December 2026 per the App Store listing, and the app first appeared on 5 May 2026.",
          "Requirements: iOS and iPadOS 26.2 or macOS 26; the interface is English only.",
          "Smart Mode: an optional language model (LFM2.5 or, on Macs with 16 GB or more, Qwen3 8B) downloaded once from Hugging Face.",
          "Maker: an individual developer in Germany, per the imprint; the app is closed source.",
          "Basis: App Store listing, website, privacy policy, terms and imprint, read on 26 December 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not installed, run or benchmarked Local AI Notes. Privacy, speed and quality statements below are the maker’s own."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Local AI Notes",
        content: "**Local AI Notes needs a very recent operating system and does not sync between devices, so check both before moving your notes into it.**",
        items: [
          "It requires [iOS or iPadOS 26.2 or macOS 26](https://local-ai-notes.app) and its interface is in English only; dates, reminders and cluster names are tuned for English and German, per the maker’s FAQ.",
          "Known limit: per the [FAQ](https://local-ai-notes.app), notes do not sync between iPhone and Mac; you export a file (optionally encrypted) and import it on the other device.",
          "Be careful: per the [privacy policy](https://local-ai-notes.app/privacy-policy), locking a note is access protection, not separate encryption, and titles stay visible in lists, notifications and Spotlight.",
          "Licence: the app is closed source and the [terms](https://local-ai-notes.app/terms-of-use) forbid reverse-engineering, so its on-device claims cannot be checked in code; the terms also say the LFM2.5 model needs a licence from Liquid AI above an annual revenue threshold.",
          "Alternatives: [Whisper Notes](/power-local-llm/whisper-notes-review) for recording, [Hillnote](/power-local-llm/hillnote-review) for synced Markdown notes, [AI Notebook](/power-local-llm/ai-notebook-review) for an open-source desktop option."
        ],
        note: "Read on 26 December 2026."
      },
      overview: {
        id: "what-is-local-ai-notes",
        title: "What Is Local AI Notes?",
        content: [
          "**Local AI Notes is a notes, documents, recordings, calendar and goals app published under one person’s name, which the maker says processes everything on the device.** Per the website, one field takes typed or spoken input, decides whether it is a note, reminder, event or question, and files it; notes form clusters by meaning, and the Assist chat answers from your own material with sources.",
          "The app is published by an individual developer, whose imprint gives a German address. The [website](https://local-ai-notes.app) and the [App Store listing](https://apps.apple.com/us/app/local-ai-notes/id6761732368) describe the same app. The App Store lists it as free with no in-app purchases shown, and the website says no account, no ads and no tracking."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Local AI Notes is one free download from the App Store, with a separate Mac App Store link on the website.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "iPhone and iPad",
            "How to get it": "[App Store listing](https://apps.apple.com/us/app/local-ai-notes/id6761732368)"
          },
          {
            Option: "Mac",
            "How to get it": "[Mac App Store](https://apps.apple.com/app/local-ai-notes/id6761732368?platform=mac)"
          },
          {
            Option: "Website",
            "How to get it": "[local-ai-notes.app](https://local-ai-notes.app)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[local-ai-notes.app/privacy-policy](https://local-ai-notes.app/privacy-policy)"
          },
          {
            Option: "Terms and imprint",
            "How to get it": "[Terms of use](https://local-ai-notes.app/terms-of-use) and [imprint](https://local-ai-notes.app/impressum)"
          }
        ],
        note: "Version reviewed: 1.7, released on 22 December 2026 per the App Store lookup, which is the latest upstream update at the time of checking. The App Store lists about 288 MB. No price other than free was found."
      },
      requirements: {
        id: "requirements",
        title: "What You Need",
        content: [
          "**The sources name an operating-system minimum and model sizes, but no RAM minimum for the app itself.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "iPhone and iPad",
            "What the sources say": "iOS and iPadOS 26.2 or later"
          },
          {
            Item: "Mac",
            "What the sources say": "macOS 26 or later"
          },
          {
            Item: "Interface language",
            "What the sources say": "English only"
          },
          {
            Item: "Content languages",
            "What the sources say": "Many; dates tuned for English and German"
          },
          {
            Item: "Smart Mode download",
            "What the sources say": "About 0.8 GB (LFM2.5 1.2B) to 5 GB (Qwen3 8B)"
          },
          {
            Item: "Qwen3 8B",
            "What the sources say": "Macs with 16 GB of memory or more"
          }
        ],
        note: "No iPhone model or memory minimum is published for Smart Mode, so speed on your device is unknown."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Local AI Notes",
        numberedItems: [
          "Install the free app from the App Store on iPhone or iPad, or from the Mac App Store.",
          "Write, speak or type a slash command such as `/remind`, `/task`, `/cal` or `/goal` in the one input field.",
          "Add PDFs, text, Markdown, RTF or images to the Library; on an iPhone you can also scan paper.",
          "Optional: switch on Smart Mode and download a language model, or import a model file yourself.",
          "Optional: set a folder for automatic encrypted backups and keep the password safe."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        columns: [
          "Model",
          "Where it is used",
          "Download",
          "Licence"
        ],
        rows: [
          {
            Model: "Built-in MiniLM embedding model",
            "Where it is used": "Clusters, search and filing on all devices",
            Download: "Included in the app",
            Licence: "Not stated here"
          },
          {
            Model: "LFM2.5 1.2B",
            "Where it is used": "Smart Mode default on iPhone",
            Download: "About 0.8 GB",
            Licence: "LFM Open License v1.0"
          },
          {
            Model: "LFM2.5 2.6B",
            "Where it is used": "Smart Mode default on Mac",
            Download: "About 1.7 GB",
            Licence: "LFM Open License v1.0"
          },
          {
            Model: "Qwen3 8B",
            "Where it is used": "Macs with 16 GB of memory or more",
            Download: "About 5 GB",
            Licence: "Apache 2.0"
          }
        ],
        note: "Source: the maker’s website. The app runs the models through llama.cpp. The listed models are the choices the website names."
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "**Ask your material.** Use `/ask` for a question across notes and documents; the sources are listed below the answer.",
          "**Record a meeting.** Tap once; per the maker, you get a transcript and, with Smart Mode, a summary with steps and decisions. Tell the people you record.",
          "**Plan a day.** `/plan` proposes time blocks around your calendar; only the blocks you confirm are written.",
          "**Search by meaning.** `/find` looks for what you meant, not just the words."
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        content: [
          "**Every item below comes from the maker’s website or App Store text.**"
        ],
        items: [
          "**Capture.** One field for typed or spoken input and commands such as /remind, /cal, /task and /goal; several items can be split from one dictation.",
          "**Library.** PDFs, text, Markdown, RTF and images, plus camera scans on iPhone and iPad, are read on the device and filed into folders.",
          "**Search and answers.** Search by meaning; the Assist chat answers from your notes, documents and transcripts and shows its sources.",
          "**Recording.** Long recordings with Apple’s on-device speech engine, with summaries, steps and decisions; the maker asks you to tell the people you record.",
          "**Calendar and goals.** An agenda with reminders and events, a /plan command that fits tasks into free time, and goals with stages.",
          "**Smart Mode.** An optional downloaded language model that writes fuller answers, drafts and summaries; core features work without it, per the maker."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Per the privacy policy, notes, documents, recordings, transcripts and chats stay on your device, and the maker runs no server that receives them.** The policy, last updated 22 December 2026, says the app has no accounts, no analytics or crash-reporting SDKs and no advertising.",
          "Data can still leave in the cases the policy lists: the Smart Mode download (Hugging Face sees your IP address and app version), Apple’s speech language pack, calendar events you create and your calendar provider syncs, Siri, iCloud Drive backups you choose, and exports you share. Apple sends the maker crash reports only if you share analytics."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker’s statements, not audit results, and the app is closed source."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Expecting sync.** Per the FAQ, each device keeps its own notes; move them with an export file.",
          "**Losing the backup password.** The website says a lost password cannot be recovered.",
          "**Treating a locked note as encrypted separately.** Per the maker, titles still show in lists, notifications and Spotlight, so use a device passcode.",
          "**Expecting full-sentence answers without Smart Mode.** Without the model you get the matching passages word for word.",
          "**Missing record button.** Recording needs a language that Apple’s on-device speech engine supports."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**People with a current iPhone, iPad or Mac** on iOS 26.2 or macOS 26 who want notes and documents searched by meaning on the device.",
          "**Users who prefer a free app without an account** and can accept an English interface.",
          "**People who record lectures or meetings** and want transcription with Apple’s on-device engine, where they are allowed to record."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limits",
        items: [
          "**On-device claims.** The app is closed source, so they cannot be checked in code.",
          "**Quality and speed.** The maker publishes no benchmark, and answer quality depends on the model you download.",
          "**Memory needs.** No memory minimum is stated for iPhones.",
          "**Longevity.** The app first appeared on 5 May 2026 and is published under one person’s name."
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
            App: "[Whisper Notes](/power-local-llm/whisper-notes-review)",
            Platforms: "iPhone, iPad, Mac",
            "Price / license": "Paid / closed source",
            "Key difference": "On-device transcription focus rather than a notes library"
          },
          {
            App: "[Hillnote](/power-local-llm/hillnote-review)",
            Platforms: "Mac, Windows, iPhone, Android",
            "Price / license": "Freemium / proprietary",
            "Key difference": "Markdown files with sync options and optional cloud models"
          },
          {
            App: "[AI Notebook](/power-local-llm/ai-notebook-review)",
            Platforms: "Mac, Windows",
            "Price / license": "Free / MIT",
            "Key difference": "Open-source desktop notebook that works with Ollama"
          },
          {
            App: "[KnowNote](/power-local-llm/knownote-review)",
            Platforms: "Mac (Apple Silicon)",
            "Price / license": "Free / GPL 3.0",
            "Key difference": "Open-source desktop note app with local or cloud chat"
          }
        ],
        note: "Competitor details change often; confirm each app’s current price, license and platforms on its own listing."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Local AI Notes free?",
            a: "The App Store lists it as free and the website says there is no account and no ads. The App Store lookup showed no in-app purchases; this was checked on 26 December 2026."
          },
          {
            q: "Does Local AI Notes work offline?",
            a: "Per the maker’s FAQ, yes: the app goes online only for the optional Smart Mode download, and the system may fetch Apple’s speech language pack once."
          },
          {
            q: "Can I sync notes between iPhone and Mac?",
            a: "No. The FAQ says each device keeps its own notes, and moving them means exporting a file and importing it on the other device."
          },
          {
            q: "Who makes Local AI Notes?",
            a: "The imprint names an individual developer with an address in Germany, and the privacy policy names the same controller."
          },
          {
            q: "What is the latest version of Local AI Notes?",
            a: "Version 1.7, released on 22 December 2026 per the [App Store lookup](https://itunes.apple.com/lookup?id=6761732368). Checked on 26 December 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Local AI Notes is a free, fast-moving notes app that, per its maker, keeps notes, documents and recordings on the device and offers an optional downloaded language model. Against that, it needs iOS 26.2 or macOS 26, has an English interface, does not sync between devices and is closed source. Check your operating system first, then try it with non-sensitive notes."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Local AI Notes website](https://local-ai-notes.app) — features, FAQ and models, checked 26 December 2026.",
          "[App Store listing](https://apps.apple.com/us/app/local-ai-notes/id6761732368) — description and platforms.",
          "[App Store lookup](https://itunes.apple.com/lookup?id=6761732368) — version 1.7 and release date 22 December 2026.",
          "[Privacy policy](https://local-ai-notes.app/privacy-policy) — last updated 22 December 2026.",
          "[Terms of use](https://local-ai-notes.app/terms-of-use) — licence, recording notice and model licences.",
          "[Imprint](https://local-ai-notes.app/impressum) — maker and address."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Whisper Notes Review](/power-local-llm/whisper-notes-review) — an on-device transcription app for iPhone and Mac.",
          "[Hillnote Review](/power-local-llm/hillnote-review) — local-first Markdown notes with on-device AI.",
          "[AI Notebook Review](/power-local-llm/ai-notebook-review) — an open-source notebook for Mac and Windows.",
          "[KnowNote Review](/power-local-llm/knownote-review) — an open-source desktop note app."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Local AI Notes Review: Free On-Device Notes for Apple",
      description: "Local AI Notes is a free notes app for iPhone, iPad and Mac that searches by meaning and answers from your notes with on-device models, per its maker.",
      url: "https://www.promptquorum.com/power-local-llm/local-ai-notes-review",
      inLanguage: "en",
      datePublished: "2026-12-26",
      dateModified: "2026-12-26",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "People evaluating a notes app that runs its AI on the device"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "Local AI Notes",
          url: "https://local-ai-notes.app",
          applicationCategory: "ProductivityApplication",
          operatingSystem: "iOS, iPadOS, macOS",
          softwareVersion: "1.7",
          offers: {
            "@type": "Offer",
            price: 0,
            priceCurrency: "USD"
          }
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/local-ai-notes-review"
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
          name: "Local AI Notes Review",
          item: "https://www.promptquorum.com/power-local-llm/local-ai-notes-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-26",
    dateModified: "2026-12-26",
    next_refresh_due: "2027-06-26",
    theme: "Productivity & Knowledge Tools",
    title: "Local AI Notes Rezension: Gratis-Notizen auf dem Gerät",
    seoTitle: "Local AI Notes Rezension: Gratis-Notizen auf dem Gerät",
    intro: "Local AI Notes ist eine kostenlose Notiz-App für iPhone, iPad und Mac, die laut Hersteller nach Bedeutung sucht und aus Ihren eigenen Notizen, Dokumenten und Aufnahmen auf dem Gerät antwortet, ohne Konto und ohne Server, die Ihre Inhalte empfangen. App-Store-Eintrag, Website, Datenschutzerklärung und Nutzungsbedingungen wurden am 26. Dezember 2026 gelesen.",
    metaDescription: "Local AI Notes: kostenlose Notiz-App für iPhone, iPad und Mac. Sucht laut Hersteller nach Bedeutung und antwortet aus Ihren Notizen direkt auf dem Gerät.",
    twitterDescription: "Local AI Notes: kostenlose Notiz-App für iPhone, iPad und Mac. Sucht laut Hersteller nach Bedeutung und antwortet aus Ihren Notizen direkt auf dem Gerät.",
    audience: "Menschen, die wissen wollen, was Local AI Notes zum Laufen braucht, was laut Datenschutzerklärung auf dem Gerät bleibt und welche Grenzen und Aussagen die Quellen offenlassen.",
    readTime: "7 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Local AI Notes Review",
    targetKeywords: [
      "local ai notes",
      "local ai notes review",
      "local ai notes app",
      "local-ai-notes.app",
      "local ai notes iphone",
      "local ai notes mac",
      "Notiz-App mit lokaler KI"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac"
    ],
    leadAnswerBlock: "**Local AI Notes ist eine kostenlose Notiz-App für iPhone, iPad und Mac, die laut Hersteller Notizen nach Bedeutung findet und Fragen aus Ihren Notizen, Dokumenten und Aufnahmen mit Modellen auf dem Gerät beantwortet.** Sie braucht iOS 26.2 oder macOS 26 (Version 1.7, aktualisiert am 22. Dezember 2026).",
    quickAnswerTop: {
      de: {
        question: "Was brauche ich, um Local AI Notes zu nutzen?",
        answer: "Laut Hersteller erhalten Sie kostenlos eine Suche nach Bedeutung und Antworten aus Ihren eigenen Notizen, direkt auf dem Gerät. Nötig sind iOS bzw. iPadOS 26.2 oder macOS 26; ein Konto braucht es nicht, die Oberfläche ist nur Englisch.",
        bullets: [
          "Laut Hersteller deckt ein kostenloser App-Store-Download iPhone, iPad und Mac ab.",
          "Das optionale Sprachmodell des Smart Mode ist ein eigener Download von etwa 0,8 bis 5 GB.",
          "Notizen, Dokumente und Aufnahmen bleiben laut Datenschutzerklärung auf dem Gerät.",
          "Notizen zwischen Geräten zu bewegen heißt, eine Datei zu exportieren und zu importieren."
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
        label: "Vor der Installation von Local AI Notes",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Local AI Notes?",
        anchor: "what-is-local-ai-notes"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Das brauchen Sie",
        anchor: "requirements"
      },
      {
        label: "Local AI Notes einrichten",
        anchor: "setup"
      },
      {
        label: "Lokale Modelle",
        anchor: "local-models"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Wichtige Funktionen",
        anchor: "key-features"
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
        label: "Für wen sich die App eignet",
        anchor: "who-should-use"
      },
      {
        label: "Grenzen",
        anchor: "who-should-not-use"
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
            text: "Local AI Notes ist eine kostenlose Notiz-App, die laut Hersteller Notizen sortiert, nach Bedeutung sucht und Fragen zu Ihren Notizen und Dokumenten mit Modellen beantwortet, die auf dem Gerät laufen."
          },
          {
            type: "plain-terms",
            text: "Sie schreiben, sprechen oder legen ein PDF ab; die App ordnet und verknüpft es, und ein optional geladenes Sprachmodell formuliert laut Hersteller ausführlichere Antworten und Zusammenfassungen."
          }
        ],
        items: [
          "Pflege: Version 1.7 erschien laut App-Store-Eintrag am 22. Dezember 2026, die App kam erstmals am 5. Mai 2026 heraus.",
          "Voraussetzungen: iOS und iPadOS 26.2 oder macOS 26; die Oberfläche ist nur Englisch.",
          "Smart Mode: ein optionales Sprachmodell (LFM2.5 oder auf Macs mit mindestens 16 GB Qwen3 8B), einmalig von Hugging Face geladen.",
          "Hersteller: ein Einzelentwickler in Deutschland, laut Impressum; die App ist Closed Source.",
          "Grundlage: App-Store-Eintrag, Website, Datenschutzerklärung, Nutzungsbedingungen und Impressum, gelesen am 26. Dezember 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Local AI Notes nicht installiert, ausgeführt oder gemessen. Aussagen zu Datenschutz, Tempo und Qualität stammen vom Hersteller."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Local AI Notes",
        content: "**Local AI Notes braucht ein sehr aktuelles Betriebssystem und synchronisiert nicht zwischen Geräten; prüfen Sie beides, bevor Sie Ihre Notizen dorthin verschieben.**",
        items: [
          "Die App verlangt [iOS oder iPadOS 26.2 bzw. macOS 26](https://local-ai-notes.app) und hat nur eine englische Oberfläche; Datumsangaben, Erinnerungen und Cluster-Namen sind laut FAQ des Herstellers auf Englisch und Deutsch abgestimmt.",
          "Bekannte Grenze: Laut [FAQ](https://local-ai-notes.app) werden Notizen nicht zwischen iPhone und Mac synchronisiert; Sie exportieren eine Datei (optional verschlüsselt) und importieren sie auf dem anderen Gerät.",
          "Vorsicht: Laut [Datenschutzerklärung](https://local-ai-notes.app/privacy-policy) ist das Sperren einer Notiz ein Zugriffsschutz und keine eigene Verschlüsselung; Titel bleiben in Listen, Mitteilungen und Spotlight sichtbar.",
          "Lizenz: Die App ist Closed Source, und die [Nutzungsbedingungen](https://local-ai-notes.app/terms-of-use) verbieten Reverse Engineering; die Aussagen zur Verarbeitung auf dem Gerät lassen sich also nicht im Code prüfen. Laut Bedingungen braucht das Modell LFM2.5 ab einer bestimmten Jahresumsatzgrenze eine Lizenz von Liquid AI.",
          "Alternativen: [Whisper Notes](/de/power-local-llm/whisper-notes-review) zum Aufnehmen, [Hillnote](/de/power-local-llm/hillnote-review) für synchronisierte Markdown-Notizen, [AI Notebook](/de/power-local-llm/ai-notebook-review) als Open-Source-Desktop-Option."
        ],
        note: "Gelesen am 26. Dezember 2026."
      },
      overview: {
        id: "what-is-local-ai-notes",
        title: "Was ist Local AI Notes?",
        content: [
          "**Local AI Notes ist eine App für Notizen, Dokumente, Aufnahmen, Kalender und Ziele unter dem Namen einer einzelnen Person, die laut Hersteller alles auf dem Gerät verarbeitet.** Laut Website nimmt ein Eingabefeld getippte oder gesprochene Eingaben an, erkennt, ob es sich um Notiz, Erinnerung, Termin oder Frage handelt, und legt sie ab; Notizen bilden Cluster nach Bedeutung, und der Assist-Chat antwortet aus Ihrem eigenen Material mit Quellen.",
          "Herausgeber ist ein Einzelentwickler, dessen Impressum eine Adresse in Deutschland nennt. [Website](https://local-ai-notes.app) und [App-Store-Eintrag](https://apps.apple.com/us/app/local-ai-notes/id6761732368) beschreiben dieselbe App. Der App Store führt sie als kostenlos ohne angezeigte In-App-Käufe, die Website nennt kein Konto, keine Werbung und kein Tracking."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Local AI Notes ist ein kostenloser Download aus dem App Store, mit separatem Mac-App-Store-Link auf der Website.**"
        ],
        columns: [
          "Option",
          "So erhalten Sie sie"
        ],
        rows: [
          {
            Option: "iPhone und iPad",
            "So erhalten Sie sie": "[App-Store-Eintrag](https://apps.apple.com/us/app/local-ai-notes/id6761732368)"
          },
          {
            Option: "Mac",
            "So erhalten Sie sie": "[Mac App Store](https://apps.apple.com/app/local-ai-notes/id6761732368?platform=mac)"
          },
          {
            Option: "Website",
            "So erhalten Sie sie": "[local-ai-notes.app](https://local-ai-notes.app)"
          },
          {
            Option: "Datenschutzerklärung",
            "So erhalten Sie sie": "[local-ai-notes.app/privacy-policy](https://local-ai-notes.app/privacy-policy)"
          },
          {
            Option: "Bedingungen und Impressum",
            "So erhalten Sie sie": "[Nutzungsbedingungen](https://local-ai-notes.app/terms-of-use) und [Impressum](https://local-ai-notes.app/impressum)"
          }
        ],
        note: "Geprüfte Version: 1.7, laut App-Store-Abfrage am 22. Dezember 2026 veröffentlicht; das war zum Zeitpunkt der Prüfung das jüngste Update des Herstellers. Der App Store nennt etwa 288 MB. Einen anderen Preis als kostenlos fanden wir nicht."
      },
      requirements: {
        id: "requirements",
        title: "Das brauchen Sie",
        content: [
          "**Die Quellen nennen ein Mindest-Betriebssystem und Modellgrößen, aber keinen Arbeitsspeicher-Mindestwert für die App selbst.**"
        ],
        columns: [
          "Punkt",
          "Das sagen die Quellen"
        ],
        rows: [
          {
            Punkt: "iPhone und iPad",
            "Das sagen die Quellen": "iOS und iPadOS 26.2 oder neuer"
          },
          {
            Punkt: "Mac",
            "Das sagen die Quellen": "macOS 26 oder neuer"
          },
          {
            Punkt: "Oberflächensprache",
            "Das sagen die Quellen": "Nur Englisch"
          },
          {
            Punkt: "Inhaltssprachen",
            "Das sagen die Quellen": "Viele; Daten auf Englisch und Deutsch abgestimmt"
          },
          {
            Punkt: "Smart-Mode-Download",
            "Das sagen die Quellen": "Etwa 0,8 GB (LFM2.5 1.2B) bis 5 GB (Qwen3 8B)"
          },
          {
            Punkt: "Qwen3 8B",
            "Das sagen die Quellen": "Macs mit mindestens 16 GB Speicher"
          }
        ],
        note: "Für den Smart Mode ist kein iPhone-Modell und kein Speicher-Minimum angegeben; das Tempo auf Ihrem Gerät ist daher unbekannt."
      },
      setup: {
        id: "setup",
        title: "Local AI Notes einrichten",
        numberedItems: [
          "Die kostenlose App aus dem App Store auf iPhone oder iPad oder aus dem Mac App Store laden.",
          "Im Eingabefeld schreiben, sprechen oder einen Befehl wie `/remind`, `/task`, `/cal` oder `/goal` tippen.",
          "PDFs, Text, Markdown, RTF oder Bilder in die Bibliothek legen; auf dem iPhone kann man auch Papier scannen.",
          "Optional: Smart Mode einschalten und ein Sprachmodell laden oder eine Modelldatei selbst importieren.",
          "Optional: einen Ordner für automatische verschlüsselte Backups wählen und das Passwort sicher aufbewahren."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle",
        columns: [
          "Modell",
          "Einsatz",
          "Download",
          "Lizenz"
        ],
        rows: [
          {
            Modell: "Eingebautes MiniLM-Einbettungsmodell",
            Einsatz: "Cluster, Suche und Ablage auf allen Geräten",
            Download: "In der App enthalten",
            Lizenz: "Hier nicht angegeben"
          },
          {
            Modell: "LFM2.5 1.2B",
            Einsatz: "Smart-Mode-Standard auf dem iPhone",
            Download: "Etwa 0,8 GB",
            Lizenz: "LFM Open License v1.0"
          },
          {
            Modell: "LFM2.5 2.6B",
            Einsatz: "Smart-Mode-Standard auf dem Mac",
            Download: "Etwa 1,7 GB",
            Lizenz: "LFM Open License v1.0"
          },
          {
            Modell: "Qwen3 8B",
            Einsatz: "Macs mit mindestens 16 GB Arbeitsspeicher",
            Download: "Etwa 5 GB",
            Lizenz: "Apache 2.0"
          }
        ],
        note: "Quelle: Website des Herstellers. Die App führt die Modelle über llama.cpp aus."
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**Eigenes Material befragen.** Mit `/ask` eine Frage über Notizen und Dokumente stellen; die Quellen stehen unter der Antwort.",
          "**Besprechung aufnehmen.** Ein Tipp genügt; laut Hersteller entsteht ein Transkript und mit Smart Mode eine Zusammenfassung mit Schritten und Entscheidungen. Informieren Sie die Aufgenommenen.",
          "**Tag planen.** `/plan` schlägt Zeitblöcke rund um den Kalender vor; nur bestätigte Blöcke werden eingetragen.",
          "**Nach Bedeutung suchen.** `/find` sucht, was gemeint war, nicht nur die Wörter."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtige Funktionen",
        content: [
          "**Alle folgenden Punkte stammen aus Website oder App-Store-Text des Herstellers.**"
        ],
        items: [
          "**Erfassen.** Ein Feld für getippte oder gesprochene Eingaben und Befehle wie /remind, /cal, /task und /goal; aus einem Diktat lassen sich mehrere Einträge trennen.",
          "**Bibliothek.** PDFs, Text, Markdown, RTF und Bilder, auf iPhone und iPad auch Kamerascans, werden auf dem Gerät gelesen und in Ordnern abgelegt.",
          "**Suche und Antworten.** Suche nach Bedeutung; der Assist-Chat antwortet aus Notizen, Dokumenten und Transkripten und zeigt seine Quellen.",
          "**Aufnahme.** Lange Aufnahmen mit Apples Spracherkennung auf dem Gerät, mit Zusammenfassungen, Schritten und Entscheidungen; der Hersteller bittet, die Aufgenommenen zu informieren.",
          "**Kalender und Ziele.** Eine Agenda mit Erinnerungen und Terminen, der Befehl /plan, der Aufgaben in freie Zeit einpasst, und Ziele mit Etappen.",
          "**Smart Mode.** Ein optional geladenes Sprachmodell für ausführlichere Antworten, Entwürfe und Zusammenfassungen; die Kernfunktionen laufen laut Hersteller auch ohne."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Datenschutzerklärung bleiben Notizen, Dokumente, Aufnahmen, Transkripte und Chats auf Ihrem Gerät, und der Hersteller betreibt keinen Server, der sie empfängt.** Die Erklärung, zuletzt aktualisiert am 22. Dezember 2026, nennt keine Konten, keine Analyse- oder Absturzberichts-SDKs und keine Werbung.",
          "Daten können dennoch in den aufgeführten Fällen das Gerät verlassen: beim Smart-Mode-Download (Hugging Face sieht IP-Adresse und App-Version), beim Sprachpaket von Apple, bei Kalendereinträgen, die Ihr Kalenderanbieter synchronisiert, bei Siri, bei iCloud-Drive-Backups, die Sie wählen, und bei Exporten, die Sie teilen. Absturzberichte erhält der Hersteller von Apple nur, wenn Sie Analysen teilen."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Aussagen des Herstellers, keine Prüfergebnisse; die App ist Closed Source."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Synchronisation erwarten.** Laut FAQ behält jedes Gerät eigene Notizen; verschieben Sie sie per Exportdatei.",
          "**Backup-Passwort verlieren.** Laut Website lässt sich ein verlorenes Passwort nicht wiederherstellen.",
          "**Gesperrte Notiz für separat verschlüsselt halten.** Laut Hersteller bleiben Titel in Listen, Mitteilungen und Spotlight sichtbar; nutzen Sie einen Gerätecode.",
          "**Ausformulierte Antworten ohne Smart Mode erwarten.** Ohne Modell erscheinen die passenden Textstellen wörtlich.",
          "**Fehlende Aufnahmetaste.** Die Aufnahme braucht eine Sprache, die Apples Spracherkennung auf dem Gerät unterstützt."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich die App eignet",
        items: [
          "**Menschen mit aktuellem iPhone, iPad oder Mac** unter iOS 26.2 bzw. macOS 26, die Notizen und Dokumente auf dem Gerät nach Bedeutung durchsuchen möchten.",
          "**Nutzer, die eine kostenlose App ohne Konto bevorzugen** und eine englische Oberfläche akzeptieren.",
          "**Menschen, die Vorlesungen oder Meetings aufnehmen** und die Spracherkennung von Apple auf dem Gerät nutzen möchten, wo Aufnahmen erlaubt sind."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Grenzen",
        items: [
          "**Aussagen zur Verarbeitung auf dem Gerät.** Die App ist Closed Source, sie lassen sich also nicht im Code prüfen.",
          "**Qualität und Tempo.** Der Hersteller veröffentlicht keinen Benchmark; die Antwortqualität hängt vom geladenen Modell ab.",
          "**Speicherbedarf.** Für iPhones ist kein Mindestwert angegeben.",
          "**Langlebigkeit.** Die App erschien erstmals am 5. Mai 2026 und wird unter dem Namen einer einzelnen Person veröffentlicht."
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
          "Hauptunterschied"
        ],
        rows: [
          {
            App: "[Whisper Notes](/de/power-local-llm/whisper-notes-review)",
            Plattformen: "iPhone, iPad, Mac",
            "Preis / Lizenz": "Kostenpflichtig / Closed Source",
            Hauptunterschied: "Schwerpunkt Transkription auf dem Gerät statt Notizbibliothek"
          },
          {
            App: "[Hillnote](/de/power-local-llm/hillnote-review)",
            Plattformen: "Mac, Windows, iPhone, Android",
            "Preis / Lizenz": "Freemium / proprietär",
            Hauptunterschied: "Markdown-Dateien mit Sync-Optionen und optionalen Cloud-Modellen"
          },
          {
            App: "[AI Notebook](/de/power-local-llm/ai-notebook-review)",
            Plattformen: "Mac, Windows",
            "Preis / Lizenz": "Kostenlos / MIT",
            Hauptunterschied: "Open-Source-Notizbuch für den Desktop, arbeitet mit Ollama"
          },
          {
            App: "[KnowNote](/de/power-local-llm/knownote-review)",
            Plattformen: "Mac (Apple Silicon)",
            "Preis / Lizenz": "Kostenlos / GPL 3.0",
            Hauptunterschied: "Open-Source-Notiz-App für den Desktop mit lokalem oder Cloud-Chat"
          }
        ],
        note: "Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ist Local AI Notes kostenlos?",
            a: "Der App Store führt sie als kostenlos, und die Website nennt kein Konto und keine Werbung. Die App-Store-Abfrage zeigte keine In-App-Käufe; geprüft am 26. Dezember 2026."
          },
          {
            q: "Funktioniert Local AI Notes offline?",
            a: "Laut FAQ des Herstellers ja: Die App geht nur für den optionalen Smart-Mode-Download online, und das System lädt eventuell einmal Apples Sprachpaket."
          },
          {
            q: "Kann ich Notizen zwischen iPhone und Mac synchronisieren?",
            a: "Nein. Laut FAQ führt jedes Gerät seine eigenen Notizen; zum Übertragen exportieren Sie eine Datei und importieren sie auf dem anderen Gerät."
          },
          {
            q: "Wer steht hinter Local AI Notes?",
            a: "Das Impressum nennt einen Einzelentwickler mit Adresse in Deutschland; die Datenschutzerklärung nennt denselben Verantwortlichen."
          },
          {
            q: "Welche Version von Local AI Notes ist aktuell?",
            a: "Version 1.7, laut [App-Store-Abfrage](https://itunes.apple.com/lookup?id=6761732368) am 22. Dezember 2026 veröffentlicht. Geprüft am 26. Dezember 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Local AI Notes ist eine kostenlose, zügig weiterentwickelte Notiz-App, die laut Hersteller Notizen, Dokumente und Aufnahmen auf dem Gerät hält und ein optionales Sprachmodell zum Nachladen anbietet. Dagegen sprechen: Sie braucht iOS 26.2 oder macOS 26, hat eine englische Oberfläche, synchronisiert nicht zwischen Geräten und ist Closed Source. Prüfen Sie zuerst Ihr Betriebssystem und probieren Sie die App dann mit unkritischen Notizen aus."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Website von Local AI Notes](https://local-ai-notes.app) — Funktionen, FAQ und Modelle, geprüft am 26. Dezember 2026.",
          "[App-Store-Eintrag](https://apps.apple.com/us/app/local-ai-notes/id6761732368) — Beschreibung und Plattformen.",
          "[App-Store-Abfrage](https://itunes.apple.com/lookup?id=6761732368) — Version 1.7 und Veröffentlichung am 22. Dezember 2026.",
          "[Datenschutzerklärung](https://local-ai-notes.app/privacy-policy) — zuletzt aktualisiert am 22. Dezember 2026.",
          "[Nutzungsbedingungen](https://local-ai-notes.app/terms-of-use) — Lizenz, Hinweis zu Aufnahmen und Modelllizenzen.",
          "[Impressum](https://local-ai-notes.app/impressum) — Hersteller und Adresse."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Whisper Notes Review](/de/power-local-llm/whisper-notes-review) — eine Transkriptions-App auf dem Gerät für iPhone und Mac.",
          "[Hillnote Review](/de/power-local-llm/hillnote-review) — lokale Markdown-Notizen mit KI auf dem Gerät.",
          "[AI Notebook Review](/de/power-local-llm/ai-notebook-review) — ein Open-Source-Notizbuch für Mac und Windows.",
          "[KnowNote Review](/de/power-local-llm/knownote-review) — eine Open-Source-Notiz-App für den Desktop."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-26",
    dateModified: "2026-12-26",
    next_refresh_due: "2027-06-26",
    theme: "Productivity & Knowledge Tools",
    title: "Reseña de Local AI Notes: notas gratis en el móvil y Mac",
    seoTitle: "Reseña de Local AI Notes: notas gratis en el móvil y Mac",
    intro: "Local AI Notes es una app de notas gratuita para iPhone, iPad y Mac que, según su creador, busca por significado y responde con tus propias notas, documentos y grabaciones en el dispositivo, sin cuenta ni servidores que reciban tu contenido. La ficha, la web, la política de privacidad y los términos se leyeron el 26 de diciembre de 2026.",
    metaDescription: "Local AI Notes: app de notas gratis para iPhone, iPad y Mac que busca por significado y responde con tus notas en el dispositivo, según su creador.",
    twitterDescription: "Local AI Notes: app de notas gratis para iPhone, iPad y Mac que busca por significado y responde con tus notas en el dispositivo, según su creador.",
    audience: "Personas que quieren saber qué necesita Local AI Notes para funcionar, qué se queda en el dispositivo según su política de privacidad y qué límites y afirmaciones dejan abiertos las fuentes.",
    readTime: "7 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de Local AI Notes",
    targetKeywords: [
      "local ai notes",
      "reseña local ai notes",
      "local ai notes app",
      "local-ai-notes.app",
      "local ai notes iphone",
      "local ai notes mac",
      "app de notas con IA local"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac"
    ],
    leadAnswerBlock: "**Local AI Notes es una app de notas gratuita para iPhone, iPad y Mac que, según su creador, encuentra notas por significado y responde con tus notas, documentos y grabaciones usando modelos en el dispositivo.** Requiere iOS 26.2 o macOS 26 (versión 1.7, actualizada el 22 de diciembre de 2026).",
    quickAnswerTop: {
      es: {
        question: "¿Qué necesito para usar Local AI Notes?",
        answer: "Según su creador, obtienes gratis búsqueda por significado y respuestas a partir de tus notas, en el dispositivo. Necesitas iOS o iPadOS 26.2, o macOS 26; no hace falta cuenta y la interfaz está solo en inglés.",
        bullets: [
          "Según el creador, una sola descarga gratuita de la App Store cubre iPhone, iPad y Mac.",
          "El modelo de lenguaje opcional del Smart Mode es una descarga aparte de entre 0.8 y 5 GB.",
          "Las notas, los documentos y las grabaciones se quedan en el dispositivo, según la política de privacidad.",
          "Para pasar notas de un dispositivo a otro hay que exportar e importar un archivo."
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
        label: "Antes de instalar Local AI Notes",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Local AI Notes?",
        anchor: "what-is-local-ai-notes"
      },
      {
        label: "Dónde conseguirla",
        anchor: "get-it"
      },
      {
        label: "Qué necesitas",
        anchor: "requirements"
      },
      {
        label: "Cómo configurar Local AI Notes",
        anchor: "setup"
      },
      {
        label: "Modelos locales compatibles",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Funciones principales",
        anchor: "key-features"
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
        label: "Para quién es",
        anchor: "who-should-use"
      },
      {
        label: "Límites",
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
            text: "Local AI Notes es una app de notas gratuita que, según su creador, ordena las notas, busca por significado y responde preguntas sobre tus notas y documentos con modelos que se ejecutan en el dispositivo."
          },
          {
            type: "plain-terms",
            text: "Escribes, hablas o sueltas un PDF; la app lo archiva y lo enlaza, y un modelo de lenguaje opcional descargado redacta, según el creador, respuestas y resúmenes más completos."
          }
        ],
        items: [
          "Mantenimiento: la versión 1.7 se publicó el 22 de diciembre de 2026 según la ficha de la App Store y la app apareció por primera vez el 5 de mayo de 2026.",
          "Requisitos: iOS y iPadOS 26.2 o macOS 26; la interfaz está solo en inglés.",
          "Smart Mode: un modelo de lenguaje opcional (LFM2.5 o, en Macs con 16 GB o más, Qwen3 8B) que se descarga una vez desde Hugging Face.",
          "Creador: un desarrollador individual en Alemania, según el aviso legal; la app es de código cerrado.",
          "Base: ficha de la App Store, web, política de privacidad, términos y aviso legal, leídos el 26 de diciembre de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha instalado, ejecutado ni medido Local AI Notes. Las afirmaciones sobre privacidad, velocidad y calidad son del creador."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Local AI Notes",
        content: "**Local AI Notes exige un sistema operativo muy reciente y no sincroniza entre dispositivos; revisa ambas cosas antes de trasladar tus notas.**",
        items: [
          "Requiere [iOS o iPadOS 26.2 o macOS 26](https://local-ai-notes.app) y su interfaz está solo en inglés; las fechas, los recordatorios y los nombres de grupos están ajustados al inglés y al alemán, según las preguntas frecuentes del creador.",
          "Límite conocido: según las [preguntas frecuentes](https://local-ai-notes.app), las notas no se sincronizan entre iPhone y Mac; exportas un archivo (opcionalmente cifrado) y lo importas en el otro dispositivo.",
          "Cuidado: según la [política de privacidad](https://local-ai-notes.app/privacy-policy), bloquear una nota es una protección de acceso y no un cifrado aparte, y los títulos siguen visibles en listas, notificaciones y Spotlight.",
          "Licencia: la app es de código cerrado y los [términos](https://local-ai-notes.app/terms-of-use) prohíben la ingeniería inversa, así que sus afirmaciones sobre el procesamiento local no se pueden comprobar en el código; los términos añaden que el modelo LFM2.5 requiere una licencia de Liquid AI por encima de cierto umbral de ingresos anuales.",
          "Alternativas: [Whisper Notes](/es/power-local-llm/whisper-notes-review) para grabar, [Hillnote](/es/power-local-llm/hillnote-review) para notas Markdown sincronizadas y [AI Notebook](/es/power-local-llm/ai-notebook-review) como opción de escritorio de código abierto."
        ],
        note: "Leído el 26 de diciembre de 2026."
      },
      overview: {
        id: "what-is-local-ai-notes",
        title: "¿Qué es Local AI Notes?",
        content: [
          "**Local AI Notes es una app de notas, documentos, grabaciones, calendario y objetivos publicada a nombre de una sola persona que, según el creador, procesa todo en el dispositivo.** Según la web, un campo admite entrada escrita o hablada, decide si es una nota, un recordatorio, un evento o una pregunta y la archiva; las notas forman grupos por significado y el chat Assist responde con tu propio material y sus fuentes.",
          "La publica un desarrollador individual, cuyo aviso legal indica una dirección en Alemania. La [web](https://local-ai-notes.app) y la [ficha de la App Store](https://apps.apple.com/us/app/local-ai-notes/id6761732368) describen la misma app. La App Store la lista como gratuita sin compras dentro de la app, y la web dice que no hay cuenta, anuncios ni rastreo."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Dónde conseguirla",
        content: [
          "**Local AI Notes es una descarga gratuita de la App Store, con un enlace aparte a la Mac App Store en la web.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirla"
        ],
        rows: [
          {
            "Opción": "iPhone y iPad",
            "Cómo conseguirla": "[Ficha de la App Store](https://apps.apple.com/us/app/local-ai-notes/id6761732368)"
          },
          {
            "Opción": "Mac",
            "Cómo conseguirla": "[Mac App Store](https://apps.apple.com/app/local-ai-notes/id6761732368?platform=mac)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirla": "[local-ai-notes.app](https://local-ai-notes.app)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirla": "[local-ai-notes.app/privacy-policy](https://local-ai-notes.app/privacy-policy)"
          },
          {
            "Opción": "Términos y aviso legal",
            "Cómo conseguirla": "[Términos de uso](https://local-ai-notes.app/terms-of-use) y [aviso legal](https://local-ai-notes.app/impressum)"
          }
        ],
        note: "Versión revisada: 1.7, publicada el 22 de diciembre de 2026 según la consulta a la App Store, la última actualización del creador en el momento de comprobarlo. La App Store indica unos 288 MB. No se encontró ningún precio distinto de gratis."
      },
      requirements: {
        id: "requirements",
        title: "Qué necesitas",
        content: [
          "**Las fuentes indican un sistema operativo mínimo y el tamaño de los modelos, pero no una memoria mínima para la app en sí.**"
        ],
        columns: [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        rows: [
          {
            Elemento: "iPhone y iPad",
            "Qué dicen las fuentes": "iOS y iPadOS 26.2 o posterior"
          },
          {
            Elemento: "Mac",
            "Qué dicen las fuentes": "macOS 26 o posterior"
          },
          {
            Elemento: "Idioma de la interfaz",
            "Qué dicen las fuentes": "Solo inglés"
          },
          {
            Elemento: "Idiomas del contenido",
            "Qué dicen las fuentes": "Muchos; fechas ajustadas a inglés y alemán"
          },
          {
            Elemento: "Descarga del Smart Mode",
            "Qué dicen las fuentes": "Entre 0.8 GB (LFM2.5 1.2B) y 5 GB (Qwen3 8B)"
          },
          {
            Elemento: "Qwen3 8B",
            "Qué dicen las fuentes": "Macs con 16 GB de memoria o más"
          }
        ],
        note: "No se publica ningún modelo de iPhone ni memoria mínima para el Smart Mode, así que se desconoce la velocidad en tu dispositivo."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Local AI Notes",
        numberedItems: [
          "Instala la app gratuita desde la App Store en iPhone o iPad, o desde la Mac App Store.",
          "En el único campo de entrada escribe, dicta o usa un comando como `/remind`, `/task`, `/cal` o `/goal`.",
          "Añade PDF, texto, Markdown, RTF o imágenes a la Biblioteca; en iPhone también puedes escanear papel.",
          "Opcional: activa Smart Mode y descarga un modelo de lenguaje, o importa tú un archivo de modelo.",
          "Opcional: elige una carpeta para copias cifradas automáticas y guarda bien la contraseña."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales compatibles",
        columns: [
          "Modelo",
          "Uso",
          "Descarga",
          "Licencia"
        ],
        rows: [
          {
            Modelo: "Modelo de embeddings MiniLM integrado",
            Uso: "Grupos, búsqueda y archivado en todos los dispositivos",
            Descarga: "Incluido en la app",
            Licencia: "No indicada aquí"
          },
          {
            Modelo: "LFM2.5 1.2B",
            Uso: "Smart Mode por defecto en iPhone",
            Descarga: "Unos 0,8 GB",
            Licencia: "LFM Open License v1.0"
          },
          {
            Modelo: "LFM2.5 2.6B",
            Uso: "Smart Mode por defecto en Mac",
            Descarga: "Unos 1,7 GB",
            Licencia: "LFM Open License v1.0"
          },
          {
            Modelo: "Qwen3 8B",
            Uso: "Macs con 16 GB de memoria o más",
            Descarga: "Unos 5 GB",
            Licencia: "Apache 2.0"
          }
        ],
        note: "Fuente: web del creador. La app ejecuta los modelos con llama.cpp."
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Pregunta a tu material.** Con `/ask` preguntas sobre notas y documentos; las fuentes aparecen bajo la respuesta.",
          "**Graba una reunión.** Con un toque; según el creador, obtienes una transcripción y, con Smart Mode, un resumen con pasos y decisiones. Avisa a las personas grabadas.",
          "**Planifica el día.** `/plan` propone bloques de tiempo alrededor de tu calendario; solo se escriben los que confirmes.",
          "**Busca por significado.** `/find` busca lo que querías decir, no solo las palabras."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        content: [
          "**Todo lo siguiente procede de la web del creador o del texto de la App Store.**"
        ],
        items: [
          "**Captura.** Un campo para entrada escrita o hablada y comandos como /remind, /cal, /task y /goal; de un dictado se pueden separar varios elementos.",
          "**Biblioteca.** PDF, texto, Markdown, RTF e imágenes, y escaneos con la cámara en iPhone y iPad, se leen en el dispositivo y se archivan en carpetas.",
          "**Búsqueda y respuestas.** Búsqueda por significado; el chat Assist responde desde tus notas, documentos y transcripciones y muestra sus fuentes.",
          "**Grabación.** Grabaciones largas con el motor de voz de Apple en el dispositivo, con resúmenes, pasos y decisiones; el creador pide avisar a las personas grabadas.",
          "**Calendario y objetivos.** Una agenda con recordatorios y eventos, el comando /plan que encaja tareas en el tiempo libre y objetivos con etapas.",
          "**Smart Mode.** Un modelo de lenguaje opcional descargado que redacta respuestas, borradores y resúmenes más completos; las funciones básicas funcionan sin él, según el creador."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según la política de privacidad, las notas, los documentos, las grabaciones, las transcripciones y los chats se quedan en tu dispositivo, y el creador no tiene ningún servidor que los reciba.** La política, actualizada por última vez el 22 de diciembre de 2026, indica que la app no tiene cuentas, ni SDK de analítica o de informes de fallos, ni publicidad.",
          "Aun así, los datos pueden salir en los casos que la política enumera: la descarga del Smart Mode (Hugging Face ve tu dirección IP y la versión de la app), el paquete de idioma de voz de Apple, los eventos de calendario que creas y que tu proveedor sincroniza, Siri, las copias en iCloud Drive que eliges y las exportaciones que compartes. El creador recibe informes de fallos de Apple solo si compartes analíticas."
        ],
        callouts: [
          {
            type: "note",
            text: "Son afirmaciones del creador, no resultados de una auditoría; la app es de código cerrado."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Esperar sincronización.** Según las preguntas frecuentes, cada dispositivo guarda sus notas; muévelas con un archivo exportado.",
          "**Perder la contraseña de la copia.** Según la web, una contraseña perdida no se puede recuperar.",
          "**Creer que una nota bloqueada tiene cifrado aparte.** Según el creador, los títulos siguen visibles en listas, notificaciones y Spotlight; usa un código en el dispositivo.",
          "**Esperar respuestas redactadas sin Smart Mode.** Sin modelo obtienes los pasajes que coinciden, palabra por palabra.",
          "**No aparece el botón de grabar.** La grabación necesita un idioma compatible con el motor de voz de Apple en el dispositivo."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Personas con un iPhone, iPad o Mac actual** con iOS 26.2 o macOS 26 que quieran buscar notas y documentos por significado en el dispositivo.",
          "**Usuarios que prefieren una app gratuita sin cuenta** y aceptan una interfaz en inglés.",
          "**Personas que graban clases o reuniones** y quieren transcribir con el motor de Apple en el dispositivo, donde esté permitido grabar."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Límites",
        items: [
          "**Afirmaciones sobre el procesamiento local.** La app es de código cerrado, así que no se pueden comprobar en el código.",
          "**Calidad y velocidad.** El creador no publica ninguna medición y la calidad de las respuestas depende del modelo que descargues.",
          "**Necesidades de memoria.** No se indica un mínimo para iPhone.",
          "**Continuidad.** La app apareció por primera vez el 5 de mayo de 2026 y se publica a nombre de una sola persona."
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
            App: "[Whisper Notes](/es/power-local-llm/whisper-notes-review)",
            Plataformas: "iPhone, iPad, Mac",
            "Precio / licencia": "De pago / código cerrado",
            "Diferencia clave": "Centrada en transcribir en el dispositivo, no en una biblioteca de notas"
          },
          {
            App: "[Hillnote](/es/power-local-llm/hillnote-review)",
            Plataformas: "Mac, Windows, iPhone, Android",
            "Precio / licencia": "Freemium / propietaria",
            "Diferencia clave": "Archivos Markdown con opciones de sincronización y modelos en la nube opcionales"
          },
          {
            App: "[AI Notebook](/es/power-local-llm/ai-notebook-review)",
            Plataformas: "Mac, Windows",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Cuaderno de escritorio de código abierto que funciona con Ollama"
          },
          {
            App: "[KnowNote](/es/power-local-llm/knownote-review)",
            Plataformas: "Mac (Apple Silicon)",
            "Precio / licencia": "Gratis / GPL 3.0",
            "Diferencia clave": "App de notas de escritorio de código abierto con chat local o en la nube"
          }
        ],
        note: "Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas en la ficha de cada app."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Local AI Notes es gratuita?",
            a: "La App Store la lista como gratuita y la web dice que no hay cuenta ni anuncios. La consulta a la App Store no mostró compras dentro de la app; comprobado el 26 de diciembre de 2026."
          },
          {
            q: "¿Local AI Notes funciona sin conexión?",
            a: "Según las preguntas frecuentes del creador, sí: la app solo se conecta para la descarga opcional del Smart Mode y el sistema puede bajar una vez el paquete de voz de Apple."
          },
          {
            q: "¿Puedo sincronizar notas entre iPhone y Mac?",
            a: "No. Según las preguntas frecuentes, cada dispositivo guarda sus propias notas; para moverlas se exporta un archivo y se importa en el otro dispositivo."
          },
          {
            q: "¿Quién crea Local AI Notes?",
            a: "El aviso legal nombra a un desarrollador individual con una dirección en Alemania, y la política de privacidad indica al mismo responsable."
          },
          {
            q: "¿Cuál es la última versión de Local AI Notes?",
            a: "La versión 1.7, publicada el 22 de diciembre de 2026 según la [consulta a la App Store](https://itunes.apple.com/lookup?id=6761732368). Comprobado el 26 de diciembre de 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Local AI Notes es una app de notas gratuita y de desarrollo rápido que, según su creador, mantiene notas, documentos y grabaciones en el dispositivo y ofrece un modelo de lenguaje opcional. En contra: exige iOS 26.2 o macOS 26, tiene interfaz en inglés, no sincroniza entre dispositivos y es de código cerrado. Comprueba primero tu sistema operativo y prueba la app con notas no sensibles."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Web de Local AI Notes](https://local-ai-notes.app) — funciones, preguntas frecuentes y modelos, consultada el 26 de diciembre de 2026.",
          "[Ficha de la App Store](https://apps.apple.com/us/app/local-ai-notes/id6761732368) — descripción y plataformas.",
          "[Consulta a la App Store](https://itunes.apple.com/lookup?id=6761732368) — versión 1.7 y publicación el 22 de diciembre de 2026.",
          "[Política de privacidad](https://local-ai-notes.app/privacy-policy) — actualizada el 22 de diciembre de 2026.",
          "[Términos de uso](https://local-ai-notes.app/terms-of-use) — licencia, aviso sobre grabaciones y licencias de modelos.",
          "[Aviso legal](https://local-ai-notes.app/impressum) — creador y dirección."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Whisper Notes](/es/power-local-llm/whisper-notes-review) — una app de transcripción en el dispositivo para iPhone y Mac.",
          "[Reseña de Hillnote](/es/power-local-llm/hillnote-review) — notas Markdown locales con IA en el dispositivo.",
          "[Reseña de AI Notebook](/es/power-local-llm/ai-notebook-review) — un cuaderno de código abierto para Mac y Windows.",
          "[Reseña de KnowNote](/es/power-local-llm/knownote-review) — una app de notas de escritorio de código abierto."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-26",
    dateModified: "2026-12-26",
    next_refresh_due: "2027-06-26",
    theme: "Productivity & Knowledge Tools",
    title: "Avis Local AI Notes : notes gratuites sur l’appareil",
    seoTitle: "Avis Local AI Notes : notes gratuites sur l’appareil",
    intro: "Local AI Notes est une appli de notes gratuite pour iPhone, iPad et Mac qui, selon son éditeur, cherche par le sens et répond à partir de vos propres notes, documents et enregistrements sur l’appareil, sans compte et sans serveur recevant votre contenu. La fiche, le site, la politique de confidentialité et les conditions ont été lus le 26 décembre 2026.",
    metaDescription: "Local AI Notes : appli de notes gratuite pour iPhone, iPad et Mac, avec recherche par le sens et réponses sur vos notes, sur l’appareil selon l’éditeur.",
    twitterDescription: "Local AI Notes : appli de notes gratuite pour iPhone, iPad et Mac, avec recherche par le sens et réponses sur vos notes, sur l’appareil selon l’éditeur.",
    audience: "Les personnes qui veulent savoir ce que Local AI Notes exige pour fonctionner, ce qui reste sur l’appareil selon sa politique de confidentialité et quelles limites et affirmations les sources laissent ouvertes.",
    readTime: "7 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis Local AI Notes",
    targetKeywords: [
      "local ai notes",
      "avis local ai notes",
      "local ai notes app",
      "local-ai-notes.app",
      "local ai notes iphone",
      "local ai notes mac",
      "appli de notes avec IA locale"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac"
    ],
    leadAnswerBlock: "**Local AI Notes est une appli de notes gratuite pour iPhone, iPad et Mac qui, selon son éditeur, retrouve les notes par le sens et répond à partir de vos notes, documents et enregistrements avec des modèles exécutés sur l’appareil.** Elle exige iOS 26.2 ou macOS 26 (version 1.7, mise à jour le 22 décembre 2026).",
    quickAnswerTop: {
      fr: {
        question: "Que faut-il pour utiliser Local AI Notes ?",
        answer: "Selon l’éditeur, vous obtenez gratuitement une recherche par le sens et des réponses tirées de vos notes, sur l’appareil. Il faut iOS ou iPadOS 26.2, ou macOS 26 ; aucun compte n’est requis et l’interface est uniquement en anglais.",
        bullets: [
          "Selon l’éditeur, un seul téléchargement gratuit sur l’App Store couvre iPhone, iPad et Mac.",
          "Le modèle de langage facultatif du Smart Mode est un téléchargement séparé d’environ 0.8 à 5 Go.",
          "Notes, documents et enregistrements restent sur l’appareil, selon la politique de confidentialité.",
          "Pour déplacer des notes d’un appareil à l’autre, il faut exporter puis importer un fichier."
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
        label: "Avant d’installer Local AI Notes",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Local AI Notes ?",
        anchor: "what-is-local-ai-notes"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Ce qu’il vous faut",
        anchor: "requirements"
      },
      {
        label: "Installer Local AI Notes",
        anchor: "setup"
      },
      {
        label: "Modèles locaux pris en charge",
        anchor: "local-models"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Fonctions principales",
        anchor: "key-features"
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
        label: "À qui il s’adresse",
        anchor: "who-should-use"
      },
      {
        label: "Limites",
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
        label: "Lectures associées",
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
            text: "Local AI Notes est une appli de notes gratuite qui, selon son éditeur, classe les notes, cherche par sens et répond aux questions sur vos notes et documents avec des modèles exécutés sur l’appareil."
          },
          {
            type: "plain-terms",
            text: "Vous écrivez, dictez ou déposez un PDF ; l’appli le range et le relie, et un modèle de langage facultatif téléchargé rédige, selon l’éditeur, des réponses et résumés plus complets."
          }
        ],
        items: [
          "Maintenance : la version 1.7 est sortie le 22 décembre 2026 selon la fiche App Store, et l’appli est apparue le 5 mai 2026.",
          "Prérequis : iOS et iPadOS 26.2 ou macOS 26 ; l’interface n’existe qu’en anglais.",
          "Smart Mode : un modèle de langage facultatif (LFM2.5 ou, sur les Mac avec 16 Go ou plus, Qwen3 8B) téléchargé une fois depuis Hugging Face.",
          "Éditeur : un développeur indépendant en Allemagne, selon les mentions légales ; l’appli est à code fermé.",
          "Base : fiche App Store, site, politique de confidentialité, conditions et mentions légales, lus le 26 décembre 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a ni installé, ni exécuté, ni mesuré Local AI Notes. Les affirmations sur la confidentialité, la vitesse et la qualité sont celles de l’éditeur."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Local AI Notes",
        content: "**Local AI Notes exige un système très récent et ne synchronise pas entre appareils ; vérifiez les deux avant d’y déplacer vos notes.**",
        items: [
          "L’appli exige [iOS ou iPadOS 26.2 ou macOS 26](https://local-ai-notes.app) et son interface n’existe qu’en anglais ; les dates, rappels et noms de regroupements sont réglés pour l’anglais et l’allemand, selon la FAQ de l’éditeur.",
          "Limite connue : selon la [FAQ](https://local-ai-notes.app), les notes ne se synchronisent pas entre iPhone et Mac ; vous exportez un fichier (chiffré en option) et l’importez sur l’autre appareil.",
          "À savoir : selon la [politique de confidentialité](https://local-ai-notes.app/privacy-policy), verrouiller une note est une protection d’accès et non un chiffrement distinct, et les titres restent visibles dans les listes, les notifications et Spotlight.",
          "Licence : l’appli est à code fermé et les [conditions](https://local-ai-notes.app/terms-of-use) interdisent la rétro-ingénierie ; ses affirmations sur le traitement local ne se vérifient donc pas dans le code. Les conditions précisent aussi que le modèle LFM2.5 exige une licence de Liquid AI au-delà d’un certain seuil de chiffre d’affaires annuel.",
          "Alternatives : [Whisper Notes](/fr/power-local-llm/whisper-notes-review) pour enregistrer, [Hillnote](/fr/power-local-llm/hillnote-review) pour des notes Markdown synchronisées, [AI Notebook](/fr/power-local-llm/ai-notebook-review) comme option de bureau open source."
        ],
        note: "Lu le 26 décembre 2026."
      },
      overview: {
        id: "what-is-local-ai-notes",
        title: "Qu’est-ce que Local AI Notes ?",
        content: [
          "**Local AI Notes est une appli de notes, documents, enregistrements, agenda et objectifs publiée au nom d’une seule personne qui, selon l’éditeur, traite tout sur l’appareil.** Selon le site, un champ unique accepte la saisie écrite ou dictée, détermine s’il s’agit d’une note, d’un rappel, d’un événement ou d’une question, puis la range ; les notes forment des regroupements par sens et le chat Assist répond à partir de votre propre contenu, sources à l’appui.",
          "Elle est publiée par un développeur indépendant, dont les mentions légales indiquent une adresse en Allemagne. Le [site](https://local-ai-notes.app) et la [fiche App Store](https://apps.apple.com/us/app/local-ai-notes/id6761732368) décrivent la même appli. L’App Store la liste comme gratuite sans achat intégré affiché, et le site annonce ni compte, ni publicité, ni suivi."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Local AI Notes se télécharge gratuitement sur l’App Store, avec un lien distinct vers le Mac App Store sur le site.**"
        ],
        columns: [
          "Option",
          "Où l’obtenir"
        ],
        rows: [
          {
            Option: "iPhone et iPad",
            "Où l’obtenir": "[Fiche App Store](https://apps.apple.com/us/app/local-ai-notes/id6761732368)"
          },
          {
            Option: "Mac",
            "Où l’obtenir": "[Mac App Store](https://apps.apple.com/app/local-ai-notes/id6761732368?platform=mac)"
          },
          {
            Option: "Site web",
            "Où l’obtenir": "[local-ai-notes.app](https://local-ai-notes.app)"
          },
          {
            Option: "Politique de confidentialité",
            "Où l’obtenir": "[local-ai-notes.app/privacy-policy](https://local-ai-notes.app/privacy-policy)"
          },
          {
            Option: "Conditions et mentions légales",
            "Où l’obtenir": "[Conditions d’utilisation](https://local-ai-notes.app/terms-of-use) et [mentions légales](https://local-ai-notes.app/impressum)"
          }
        ],
        note: "Version examinée : 1.7, publiée le 22 décembre 2026 selon la requête App Store, soit la dernière mise à jour de l’éditeur au moment de la vérification. L’App Store indique environ 288 Mo. Aucun prix autre que gratuit n’a été trouvé."
      },
      requirements: {
        id: "requirements",
        title: "Ce qu’il vous faut",
        content: [
          "**Les sources donnent un système minimal et la taille des modèles, mais aucune mémoire minimale pour l’appli elle-même.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "iPhone et iPad",
            "Ce que disent les sources": "iOS et iPadOS 26.2 ou plus récent"
          },
          {
            "Élément": "Mac",
            "Ce que disent les sources": "macOS 26 ou plus récent"
          },
          {
            "Élément": "Langue de l’interface",
            "Ce que disent les sources": "Anglais uniquement"
          },
          {
            "Élément": "Langues du contenu",
            "Ce que disent les sources": "Nombreuses ; dates réglées pour l’anglais et l’allemand"
          },
          {
            "Élément": "Téléchargement Smart Mode",
            "Ce que disent les sources": "Environ 0.8 Go (LFM2.5 1.2B) à 5 Go (Qwen3 8B)"
          },
          {
            "Élément": "Qwen3 8B",
            "Ce que disent les sources": "Mac avec 16 Go de mémoire ou plus"
          }
        ],
        note: "Aucun modèle d’iPhone ni minimum de mémoire n’est publié pour le Smart Mode ; la vitesse sur votre appareil est donc inconnue."
      },
      setup: {
        id: "setup",
        title: "Installer Local AI Notes",
        numberedItems: [
          "Installer l’appli gratuite depuis l’App Store sur iPhone ou iPad, ou depuis le Mac App Store.",
          "Dans le champ unique, écrire, dicter ou taper une commande comme `/remind`, `/task`, `/cal` ou `/goal`.",
          "Ajouter des PDF, du texte, du Markdown, du RTF ou des images à la Bibliothèque ; sur iPhone, on peut aussi numériser du papier.",
          "En option : activer Smart Mode et télécharger un modèle de langage, ou importer soi-même un fichier de modèle.",
          "En option : choisir un dossier pour les sauvegardes chiffrées automatiques et conserver le mot de passe."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux pris en charge",
        columns: [
          "Modèle",
          "Usage",
          "Téléchargement",
          "Licence"
        ],
        rows: [
          {
            "Modèle": "Modèle d’embeddings MiniLM intégré",
            Usage: "Regroupements, recherche et classement sur tous les appareils",
            "Téléchargement": "Inclus dans l’appli",
            Licence: "Non précisée ici"
          },
          {
            "Modèle": "LFM2.5 1.2B",
            Usage: "Smart Mode par défaut sur iPhone",
            "Téléchargement": "Environ 0,8 Go",
            Licence: "LFM Open License v1.0"
          },
          {
            "Modèle": "LFM2.5 2.6B",
            Usage: "Smart Mode par défaut sur Mac",
            "Téléchargement": "Environ 1,7 Go",
            Licence: "LFM Open License v1.0"
          },
          {
            "Modèle": "Qwen3 8B",
            Usage: "Mac avec 16 Go de mémoire ou plus",
            "Téléchargement": "Environ 5 Go",
            Licence: "Apache 2.0"
          }
        ],
        note: "Source : site de l’éditeur. L’appli exécute les modèles avec llama.cpp."
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Interroger ses contenus.** `/ask` pose une question sur les notes et documents ; les sources figurent sous la réponse.",
          "**Enregistrer une réunion.** Un toucher suffit ; selon l’éditeur, vous obtenez une transcription et, avec Smart Mode, un résumé avec étapes et décisions. Prévenez les personnes enregistrées.",
          "**Planifier la journée.** `/plan` propose des créneaux autour de l’agenda ; seuls les créneaux confirmés sont inscrits.",
          "**Chercher par le sens.** `/find` cherche l’idée, pas seulement les mots."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        content: [
          "**Tout ce qui suit provient du site de l’éditeur ou du texte de l’App Store.**"
        ],
        items: [
          "**Saisie.** Un champ pour la saisie écrite ou dictée et des commandes comme /remind, /cal, /task et /goal ; une dictée peut être découpée en plusieurs éléments.",
          "**Bibliothèque.** PDF, texte, Markdown, RTF et images, plus numérisations par l’appareil photo sur iPhone et iPad, sont lus sur l’appareil et rangés dans des dossiers.",
          "**Recherche et réponses.** Recherche par sens ; le chat Assist répond à partir des notes, documents et transcriptions et affiche ses sources.",
          "**Enregistrement.** Longs enregistrements avec le moteur vocal d’Apple sur l’appareil, avec résumés, étapes et décisions ; l’éditeur demande de prévenir les personnes enregistrées.",
          "**Agenda et objectifs.** Un agenda avec rappels et événements, la commande /plan qui place les tâches dans le temps libre, et des objectifs par étapes.",
          "**Smart Mode.** Un modèle de langage facultatif téléchargé qui rédige réponses, brouillons et résumés plus complets ; les fonctions de base marchent sans lui, selon l’éditeur."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon la politique de confidentialité, notes, documents, enregistrements, transcriptions et chats restent sur votre appareil, et l’éditeur n’exploite aucun serveur qui les reçoive.** La politique, mise à jour le 22 décembre 2026, indique l’absence de comptes, de SDK d’analyse ou de rapports de plantage et de publicité.",
          "Des données peuvent néanmoins quitter l’appareil dans les cas listés : le téléchargement du Smart Mode (Hugging Face voit votre adresse IP et la version de l’appli), le pack de langue vocale d’Apple, les événements d’agenda que vous créez et que votre fournisseur synchronise, Siri, les sauvegardes iCloud Drive que vous choisissez et les exports que vous partagez. L’éditeur ne reçoit des rapports de plantage d’Apple que si vous partagez les données d’analyse."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont des affirmations de l’éditeur, non des résultats d’audit ; l’appli est à code fermé."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Attendre une synchronisation.** Selon la FAQ, chaque appareil garde ses notes ; déplacez-les avec un fichier exporté.",
          "**Perdre le mot de passe de sauvegarde.** Selon le site, un mot de passe perdu ne peut pas être récupéré.",
          "**Croire qu’une note verrouillée est chiffrée à part.** Selon l’éditeur, les titres restent visibles dans les listes, notifications et Spotlight ; utilisez un code d’appareil.",
          "**Attendre des réponses rédigées sans Smart Mode.** Sans modèle, vous obtenez les passages correspondants mot pour mot.",
          "**Bouton d’enregistrement absent.** L’enregistrement exige une langue prise en charge par la reconnaissance vocale d’Apple sur l’appareil."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il s’adresse",
        items: [
          "**Les personnes avec un iPhone, un iPad ou un Mac récent** sous iOS 26.2 ou macOS 26 qui veulent chercher leurs notes et documents par sens sur l’appareil.",
          "**Les utilisateurs qui préfèrent une appli gratuite sans compte** et acceptent une interface en anglais.",
          "**Les personnes qui enregistrent cours ou réunions** et veulent transcrire avec le moteur d’Apple sur l’appareil, là où l’enregistrement est permis."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites",
        items: [
          "**Affirmations sur le traitement local.** L’appli est à code fermé, elles ne se vérifient donc pas dans le code.",
          "**Qualité et vitesse.** L’éditeur ne publie aucun test de performance, et la qualité des réponses dépend du modèle téléchargé.",
          "**Besoins en mémoire.** Aucun minimum n’est indiqué pour les iPhone.",
          "**Pérennité.** L’appli est apparue le 5 mai 2026 et est publiée au nom d’une seule personne."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Appli",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        rows: [
          {
            Appli: "[Whisper Notes](/fr/power-local-llm/whisper-notes-review)",
            Plateformes: "iPhone, iPad, Mac",
            "Prix / licence": "Payant / code fermé",
            "Différence clé": "Centrée sur la transcription sur l’appareil plutôt que sur une bibliothèque de notes"
          },
          {
            Appli: "[Hillnote](/fr/power-local-llm/hillnote-review)",
            Plateformes: "Mac, Windows, iPhone, Android",
            "Prix / licence": "Freemium / propriétaire",
            "Différence clé": "Fichiers Markdown avec options de synchronisation et modèles cloud facultatifs"
          },
          {
            Appli: "[AI Notebook](/fr/power-local-llm/ai-notebook-review)",
            Plateformes: "Mac, Windows",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Carnet de bureau open source compatible avec Ollama"
          },
          {
            Appli: "[KnowNote](/fr/power-local-llm/knownote-review)",
            Plateformes: "Mac (Apple Silicon)",
            "Prix / licence": "Gratuit / GPL 3.0",
            "Différence clé": "Appli de notes de bureau open source avec chat local ou cloud"
          }
        ],
        note: "Les données des concurrents changent souvent ; vérifiez prix, licence et plateformes sur la fiche de chaque appli."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Local AI Notes est-elle gratuite ?",
            a: "L’App Store la liste comme gratuite et le site annonce ni compte ni publicité. La requête App Store n’a montré aucun achat intégré ; vérifié le 26 décembre 2026."
          },
          {
            q: "Local AI Notes fonctionne-t-elle hors ligne ?",
            a: "Selon la FAQ de l’éditeur, oui : l’appli ne se connecte que pour le téléchargement facultatif du Smart Mode, et le système peut récupérer une fois le pack vocal d’Apple."
          },
          {
            q: "Puis-je synchroniser mes notes entre iPhone et Mac ?",
            a: "Non. Selon la FAQ, chaque appareil garde ses propres notes ; pour les déplacer, on exporte un fichier et on l’importe sur l’autre appareil."
          },
          {
            q: "Qui édite Local AI Notes ?",
            a: "Les mentions légales nomment un développeur indépendant, avec une adresse en Allemagne, et la politique de confidentialité désigne le même responsable."
          },
          {
            q: "Quelle est la dernière version de Local AI Notes ?",
            a: "La version 1.7, publiée le 22 décembre 2026 selon la [requête App Store](https://itunes.apple.com/lookup?id=6761732368). Vérifié le 26 décembre 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Local AI Notes est une appli de notes gratuite et activement mise à jour qui, selon son éditeur, garde notes, documents et enregistrements sur l’appareil et propose un modèle de langage facultatif. En face : elle exige iOS 26.2 ou macOS 26, son interface est en anglais, elle ne synchronise pas entre appareils et son code est fermé. Vérifiez d’abord votre système, puis essayez-la avec des notes non sensibles."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de Local AI Notes](https://local-ai-notes.app) — fonctions, FAQ et modèles, consulté le 26 décembre 2026.",
          "[Fiche App Store](https://apps.apple.com/us/app/local-ai-notes/id6761732368) — description et plateformes.",
          "[Requête App Store](https://itunes.apple.com/lookup?id=6761732368) — version 1.7 et sortie le 22 décembre 2026.",
          "[Politique de confidentialité](https://local-ai-notes.app/privacy-policy) — mise à jour le 22 décembre 2026.",
          "[Conditions d’utilisation](https://local-ai-notes.app/terms-of-use) — licence, avis sur les enregistrements et licences des modèles.",
          "[Mentions légales](https://local-ai-notes.app/impressum) — éditeur et adresse."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis sur Whisper Notes](/fr/power-local-llm/whisper-notes-review) — une appli de transcription sur l’appareil pour iPhone et Mac.",
          "[Avis sur Hillnote](/fr/power-local-llm/hillnote-review) — notes Markdown locales avec IA sur l’appareil.",
          "[Avis sur AI Notebook](/fr/power-local-llm/ai-notebook-review) — un carnet open source pour Mac et Windows.",
          "[Avis sur KnowNote](/fr/power-local-llm/knownote-review) — une appli de notes de bureau open source."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-26",
    dateModified: "2026-12-26",
    next_refresh_due: "2027-06-26",
    theme: "Productivity & Knowledge Tools",
    title: "Local AI Notesレビュー：端末内の無料メモ",
    seoTitle: "Local AI Notesレビュー：端末内の無料メモ",
    intro: "Local AI NotesはiPhone・iPad・Mac向けの無料ノートアプリです。開発元によると、意味で検索し、自分のノート、書類、録音をもとに端末上で回答します。アカウントは不要で、内容を受け取るサーバーもありません。掲載情報、ウェブサイト、プライバシーポリシー、利用規約は2026年12月26日に確認しました。",
    metaDescription: "Local AI Notesは、iPhone・iPad・Mac向けの無料ノートアプリ。開発元によると、端末内のモデルで意味から検索し、自分のノートをもとに質問に答えます。動作条件と制限も解説。",
    twitterDescription: "Local AI Notesは、iPhone・iPad・Mac向けの無料ノートアプリ。開発元によると、端末内のモデルで意味から検索し、自分のノートをもとに質問に答えます。動作条件と制限も解説。",
    audience: "Local AI Notesの動作条件、プライバシーポリシー上で端末内にとどまるデータ、情報源が確認していない制限や主張を知りたい方。",
    readTime: "7分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Local AI Notes レビュー",
    targetKeywords: [
      "local ai notes",
      "local ai notes レビュー",
      "local ai notes アプリ",
      "local-ai-notes.app",
      "local ai notes iphone",
      "local ai notes mac",
      "ローカルAIノートアプリ"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac"
    ],
    leadAnswerBlock: "**Local AI Notesは、iPhone・iPad・Mac向けの無料ノートアプリです。開発元によると、端末上のモデルでノートを意味から探し、ノート、書類、録音をもとに質問に答えます。** 動作条件はiOS 26.2またはmacOS 26です（バージョン1.7、2026年12月22日更新）。",
    quickAnswerTop: {
      ja: {
        question: "Local AI Notesを使うには何が必要ですか？",
        answer: "開発元によると、意味での検索と自分のノートに基づく回答を端末内で無料で使えます。iOS・iPadOS 26.2またはmacOS 26が必要で、アカウントは不要、画面は英語のみです。",
        bullets: [
          "開発元によると、App Storeの無料ダウンロード1本でiPhone・iPad・Macに対応します。",
          "任意のスマートモード用言語モデルは、約0.8〜5GBの別ダウンロードです。",
          "プライバシーポリシーによると、ノート・書類・録音は端末内にとどまります。",
          "端末間でノートを移すには、ファイルの書き出しと読み込みが必要です。"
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
        label: "Local AI Notesをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Local AI Notesとは？",
        anchor: "what-is-local-ai-notes"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "必要な環境",
        anchor: "requirements"
      },
      {
        label: "Local AI Notesの始め方",
        anchor: "setup"
      },
      {
        label: "対応するローカルモデル",
        anchor: "local-models"
      },
      {
        label: "使用例",
        anchor: "usage"
      },
      {
        label: "主な機能",
        anchor: "key-features"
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
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "限界",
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
        label: "総評",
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
            text: "Local AI Notesは、開発元によると、ノートの自動整理、意味での検索、ノートや書類への質問への回答を端末上のモデルで行う無料のノートアプリです。"
          },
          {
            type: "plain-terms",
            text: "文字入力、音声、PDFの追加でき、アプリが分類して関連付けます。任意でダウンロードする言語モデルが、開発元によるとより詳しい回答や要約を作成します。"
          }
        ],
        items: [
          "保守状況：App Storeの掲載情報ではバージョン1.7が2026年12月22日に公開され、初公開は2026年5月5日です。",
          "動作条件：iOS・iPadOS 26.2またはmacOS 26。画面は英語のみです。",
          "スマートモード：任意の言語モデル（LFM2.5、16GB以上のMacではQwen3 8B）をHugging Faceから一度だけダウンロードします。",
          "開発元：インプレッサム（ドイツの法定表示）によるとドイツの個人開発者で、アプリはクローズドソースです。",
          "根拠：App Storeの掲載情報、ウェブサイト、プライバシーポリシー、利用規約、インプレッサムを2026年12月26日に確認。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはLocal AI Notesをインストール、実行、計測していません。プライバシー、速度、品質に関する記述は開発元の説明です。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Local AI Notesをインストールする前に",
        content: "**Local AI Notesは非常に新しいOSを必要とし、端末間で同期しません。ノートを移す前に両方を確認してください。**",
        items: [
          "[iOS・iPadOS 26.2またはmacOS 26](https://local-ai-notes.app)が必要で、画面は英語のみです。開発元のFAQによると、日付、リマインダー、クラスター名は英語とドイツ語向けに調整されています。",
          "既知の制限：[FAQ](https://local-ai-notes.app)によると、iPhoneとMacの間でノートは同期されません。ファイル（任意で暗号化）を書き出し、もう一方の端末で読み込みます。",
          "注意点：[プライバシーポリシー](https://local-ai-notes.app/privacy-policy)によると、ノートのロックはアクセス保護であり別の暗号化ではなく、タイトルは一覧、通知、Spotlightに表示されたままです。",
          "ライセンス：アプリはクローズドソースで、[利用規約](https://local-ai-notes.app/terms-of-use)はリバースエンジニアリングを禁じているため、端末内処理の主張をコードで確認することはできません。規約には、LFM2.5モデルは一定の年間売上を超える場合Liquid AIのライセンスが必要とも書かれています。",
          "代替：録音なら[Whisper Notes](/ja/power-local-llm/whisper-notes-review)、同期できるMarkdownノートなら[Hillnote](/ja/power-local-llm/hillnote-review)、オープンソースのデスクトップなら[AI Notebook](/ja/power-local-llm/ai-notebook-review)。"
        ],
        note: "2026年12月26日に確認。"
      },
      overview: {
        id: "what-is-local-ai-notes",
        title: "Local AI Notesとは？",
        content: [
          "**Local AI Notesは、ノート、書類、録音、カレンダー、目標を扱う、個人名で公開されているアプリで、開発元によるとすべてを端末上で処理します。** ウェブサイトによると、1つの入力欄に文字または音声で入力すると、ノート、リマインダー、予定、質問のどれかをアプリが判断して振り分けます。ノートは意味でクラスターにまとまり、Assistチャットは自分の資料から出典付きで回答します。",
          "公開元は個人開発者で、インプレッサムにはドイツの住所があります。[ウェブサイト](https://local-ai-notes.app)と[App Storeの掲載情報](https://apps.apple.com/us/app/local-ai-notes/id6761732368)は同じアプリを説明しており。App Storeでは無料でアプリ内課金の表示はなく、ウェブサイトにはアカウント不要、広告なし、トラッキングなしと書かれています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Local AI NotesはApp Storeから無料でダウンロードでき、ウェブサイトにはMac App Storeへの別リンクがあります。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "iPhone・iPad",
            "入手方法": "[App Storeの掲載ページ](https://apps.apple.com/us/app/local-ai-notes/id6761732368)"
          },
          {
            "項目": "Mac",
            "入手方法": "[Mac App Store](https://apps.apple.com/app/local-ai-notes/id6761732368?platform=mac)"
          },
          {
            "項目": "ウェブサイト",
            "入手方法": "[local-ai-notes.app](https://local-ai-notes.app)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[local-ai-notes.app/privacy-policy](https://local-ai-notes.app/privacy-policy)"
          },
          {
            "項目": "規約とインプレッサム",
            "入手方法": "[利用規約](https://local-ai-notes.app/terms-of-use)と[インプレッサム](https://local-ai-notes.app/impressum)"
          }
        ],
        note: "確認したバージョン：1.7。App Storeの照会では2026年12月22日公開で、確認時点での開発元による最新の更新です。App Storeの表示サイズは約288MBです。無料以外の価格は見つかりませんでした。"
      },
      requirements: {
        id: "requirements",
        title: "必要な環境",
        content: [
          "**情報源にはOSの最低条件とモデルのサイズはありますが、アプリ本体の最低メモリ容量は載っていません。**"
        ],
        columns: [
          "項目",
          "情報源の記載"
        ],
        rows: [
          {
            "項目": "iPhone・iPad",
            "情報源の記載": "iOS・iPadOS 26.2以降"
          },
          {
            "項目": "Mac",
            "情報源の記載": "macOS 26以降"
          },
          {
            "項目": "画面の言語",
            "情報源の記載": "英語のみ"
          },
          {
            "項目": "コンテンツの言語",
            "情報源の記載": "多数に対応。日付は英語とドイツ語向けに調整"
          },
          {
            "項目": "スマートモードのダウンロード",
            "情報源の記載": "約0.8GB（LFM2.5 1.2B）〜5GB（Qwen3 8B）"
          },
          {
            "項目": "Qwen3 8B",
            "情報源の記載": "メモリ16GB以上のMac"
          }
        ],
        note: "スマートモードのiPhone機種やメモリの最低条件は公表されておらず、お使いの端末での速度は不明です。"
      },
      setup: {
        id: "setup",
        title: "Local AI Notesの始め方",
        numberedItems: [
          "iPhoneやiPadはApp Store、MacはMac App Storeから無料アプリを入れます。",
          "1つの入力欄に書くか話すか、`/remind`、`/task`、`/cal`、`/goal`などのコマンドを打ちます。",
          "PDF、テキスト、Markdown、RTF、画像をライブラリに追加します。iPhoneでは紙のスキャンもできます。",
          "任意：スマートモードをオンにして言語モデルをダウンロードするか、モデルファイルを自分で読み込みます。",
          "任意：暗号化した自動バックアップ先のフォルダを決め、パスワードを保管します。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "対応するローカルモデル",
        columns: [
          "モデル",
          "用途",
          "ダウンロード",
          "ライセンス"
        ],
        rows: [
          {
            "モデル": "内蔵のMiniLM埋め込みモデル",
            "用途": "全端末のクラスター、検索、分類",
            "ダウンロード": "アプリに同梱",
            "ライセンス": "ここでは記載なし"
          },
          {
            "モデル": "LFM2.5 1.2B",
            "用途": "iPhoneのスマートモード既定",
            "ダウンロード": "約0.8 GB",
            "ライセンス": "LFM Open License v1.0"
          },
          {
            "モデル": "LFM2.5 2.6B",
            "用途": "Macのスマートモード既定",
            "ダウンロード": "約1.7 GB",
            "ライセンス": "LFM Open License v1.0"
          },
          {
            "モデル": "Qwen3 8B",
            "用途": "16GB以上のMac",
            "ダウンロード": "約5 GB",
            "ライセンス": "Apache 2.0"
          }
        ],
        note: "出典：開発元のウェブサイト。モデルはllama.cppで実行されます。"
      },
      usage: {
        id: "usage",
        title: "使用例",
        items: [
          "**自分の資料に質問。** `/ask`でノートや書類に質問すると、回答の下に出典が出ます。",
          "**会議を録音。** 1タップで開始。開発元によると文字起こしが得られ、スマートモードでは手順と決定事項の要約もできます。録音する相手には伝えてください。",
          "**1日を計画。** `/plan`はカレンダーの空きに時間枠を提案し、確定した分だけを書き込みます。",
          "**意味で検索。** `/find`は言葉そのものでなく意図を探します。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**以下はすべて開発元のウェブサイトまたはApp Storeの説明に基づきます。**"
        ],
        items: [
          "**入力。** 文字または音声で入力でき、/remind、/cal、/task、/goalなどのコマンドが使えます。1回の音声入力から複数の項目に分けることもできます。",
          "**ライブラリ。** PDF、テキスト、Markdown、RTF、画像（iPhone・iPadではカメラでのスキャンも）を端末上で読み取り、フォルダに整理します。",
          "**検索と回答。** 意味での検索ができ、Assistチャットはノート、書類、文字起こしから出典を示して回答します。",
          "**録音。** Appleの端末内音声認識で長い録音を文字起こしし、要約、手順、決定事項を作成します。開発元は録音相手への告知を求めています。",
          "**カレンダーと目標。** リマインダーと予定のアジェンダ、空き時間にタスクを割り当てる/planコマンド、段階付きの目標があります。",
          "**スマートモード。** ダウンロードする任意の言語モデルで、より詳しい回答、下書き、要約を作ります。開発元によると、基本機能はなくても動作します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**プライバシーポリシーによると、ノート、書類、録音、文字起こし、チャットは端末内にとどまり、開発元にはそれらを受け取るサーバーがありません。** 2026年12月22日更新のポリシーには、アカウントなし、分析・クラッシュレポートのSDKなし、広告なしと記載されています。",
          "ただし、ポリシーが挙げるケースではデータが端末外に出ます。スマートモードのダウンロード（Hugging Faceがお使いのIPアドレスとアプリのバージョンを確認）、Appleの音声言語パック、作成してカレンダー提供元が同期する予定、Siri、選択したiCloud Driveへのバックアップ、共有する書き出しファイルです。Appleから開発元にクラッシュレポートが届くのは、分析データの共有を許可した場合のみです。"
        ],
        callouts: [
          {
            type: "note",
            text: "これらは開発元の説明であり、監査結果ではありません。アプリはクローズドソースです。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**同期を期待する。** FAQによると端末ごとにノートを保持します。移すには書き出しファイルを使います。",
          "**バックアップのパスワードをなくす。** ウェブサイトによると、失ったパスワードは復元できません。",
          "**ロックしたノートを別途暗号化済みと思う。** 開発元によるとタイトルは一覧、通知、Spotlightに表示されるので、端末のパスコードを使ってください。",
          "**スマートモードなしで文章の回答を期待する。** モデルがない場合は該当箇所がそのまま表示されます。",
          "**録音ボタンがない。** 録音にはAppleの端末内音声認識が対応する言語が必要です。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**iOS 26.2またはmacOS 26の新しいiPhone・iPad・Mac** を使い、ノートや書類を端末上で意味検索したい人。",
          "**アカウント不要の無料アプリを好み**、英語の画面を受け入れられる人。",
          "**講義や会議を録音し**、録音が許される場面でAppleの端末内エンジンで文字起こししたい人。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "限界",
        items: [
          "**端末内処理の主張。** アプリはクローズドソースのため、コードでは確認できません。",
          "**品質と速度。** 開発元はベンチマークを公表しておらず、回答の質はダウンロードするモデルによります。",
          "**メモリ要件。** iPhoneの最低条件は示されていません。",
          "**継続性。** 初公開は2026年5月5日で、公開者は個人名1名です。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Whisper Notes](/ja/power-local-llm/whisper-notes-review)",
            "対応環境": "iPhone、iPad、Mac",
            "価格／ライセンス": "有料／クローズドソース",
            "主な違い": "ノートの整理より端末内の文字起こしが中心"
          },
          {
            "アプリ": "[Hillnote](/ja/power-local-llm/hillnote-review)",
            "対応環境": "Mac、Windows、iPhone、Android",
            "価格／ライセンス": "フリーミアム／プロプライエタリ",
            "主な違い": "同期の選択肢と任意のクラウドモデルを備えたMarkdownファイル"
          },
          {
            "アプリ": "[AI Notebook](/ja/power-local-llm/ai-notebook-review)",
            "対応環境": "Mac、Windows",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "Ollamaと連携するオープンソースのデスクトップノート"
          },
          {
            "アプリ": "[KnowNote](/ja/power-local-llm/knownote-review)",
            "対応環境": "Mac（Apple Silicon）",
            "価格／ライセンス": "無料／GPL 3.0",
            "主な違い": "ローカルまたはクラウドのチャットを選べるオープンソースのデスクトップノート"
          }
        ],
        note: "競合の情報は変わりやすいため、各アプリの掲載ページで価格、ライセンス、対応環境を確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Local AI Notesは無料ですか？",
            a: "App Storeでは無料と表示され、ウェブサイトにはアカウント不要・広告なしと書かれています。App Storeの照会ではアプリ内課金は見当たりませんでした（2026年12月26日確認）。"
          },
          {
            q: "Local AI Notesはオフラインで使えますか？",
            a: "開発元のFAQによると使えます。アプリが通信するのは任意のスマートモードのダウンロード時だけで、システムがAppleの音声言語パックを一度取得する場合があります。"
          },
          {
            q: "iPhoneとMacでノートを同期できますか？",
            a: "できません。FAQによると各端末が独自のノートを持ち、移すにはファイルを書き出してもう一方の端末で読み込みます。"
          },
          {
            q: "Local AI Notesを作っているのは誰ですか？",
            a: "インプレッサムにはドイツに住所を持つ個人開発者が記載され、プライバシーポリシーの管理者も同じ人物です。"
          },
          {
            q: "Local AI Notesの最新バージョンは？",
            a: "[App Storeの照会](https://itunes.apple.com/lookup?id=6761732368)ではバージョン1.7で、2026年12月22日公開です（2026年12月26日確認）。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "Local AI Notesは、開発元によるとノート、書類、録音を端末内にとどめ、任意の言語モデルも使える、更新の活発な無料ノートアプリです。一方で、iOS 26.2またはmacOS 26が必要で、画面は英語のみ、端末間の同期はなく、クローズドソースです。まずOSのバージョンを確認し、機密性の低いノートで試してください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Local AI Notesのウェブサイト](https://local-ai-notes.app) — 機能、FAQ、モデル。2026年12月26日確認。",
          "[App Storeの掲載ページ](https://apps.apple.com/us/app/local-ai-notes/id6761732368) — 説明と対応環境。",
          "[App Storeの照会](https://itunes.apple.com/lookup?id=6761732368) — バージョン1.7と2026年12月22日の公開。",
          "[プライバシーポリシー](https://local-ai-notes.app/privacy-policy) — 2026年12月22日更新。",
          "[利用規約](https://local-ai-notes.app/terms-of-use) — ライセンス、録音に関する注意、モデルのライセンス。",
          "[インプレッサム](https://local-ai-notes.app/impressum) — 開発元と住所。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Whisper Notesレビュー](/ja/power-local-llm/whisper-notes-review) — iPhoneとMac向けの端末内文字起こしアプリ。",
          "[Hillnoteレビュー](/ja/power-local-llm/hillnote-review) — 端末内AIを備えたローカル優先のMarkdownノート。",
          "[AI Notebookレビュー](/ja/power-local-llm/ai-notebook-review) — MacとWindows向けのオープンソースノート。",
          "[KnowNoteレビュー](/ja/power-local-llm/knownote-review) — オープンソースのデスクトップノートアプリ。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-26",
    dateModified: "2026-12-26",
    next_refresh_due: "2027-06-26",
    theme: "Productivity & Knowledge Tools",
    title: "Análise do Local AI Notes: notas grátis no aparelho",
    seoTitle: "Análise do Local AI Notes: notas grátis no aparelho",
    intro: "O Local AI Notes é um app de notas gratuito para iPhone, iPad e Mac que, segundo o criador, busca pelo significado e responde com suas próprias notas, documentos e gravações no dispositivo, sem conta e sem servidores que recebam seu conteúdo. A página da loja, o site, a política de privacidade e os termos foram lidos em 26 de dezembro de 2026.",
    metaDescription: "Local AI Notes: app de notas grátis para iPhone, iPad e Mac que busca pelo significado e responde com suas notas no dispositivo, segundo o criador.",
    twitterDescription: "Local AI Notes: app de notas grátis para iPhone, iPad e Mac que busca pelo significado e responde com suas notas no dispositivo, segundo o criador.",
    audience: "Pessoas que querem saber o que o Local AI Notes exige para rodar, o que fica no dispositivo segundo a política de privacidade e quais limites e afirmações as fontes deixam em aberto.",
    readTime: "7 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do Local AI Notes",
    targetKeywords: [
      "local ai notes",
      "análise local ai notes",
      "local ai notes app",
      "local-ai-notes.app",
      "local ai notes iphone",
      "local ai notes mac",
      "app de notas com IA local"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac"
    ],
    leadAnswerBlock: "**O Local AI Notes é um app de notas gratuito para iPhone, iPad e Mac que, segundo o criador, encontra notas pelo significado e responde com suas notas, documentos e gravações usando modelos no dispositivo.** Exige iOS 26.2 ou macOS 26 (versão 1.7, atualizada em 22 de dezembro de 2026).",
    quickAnswerTop: {
      pt: {
        question: "O que preciso para usar o Local AI Notes?",
        answer: "Segundo o criador, você tem de graça busca pelo significado e respostas a partir das suas notas, no dispositivo. É preciso iOS ou iPadOS 26.2, ou macOS 26; não é necessária conta e a interface é só em inglês.",
        bullets: [
          "Segundo o criador, um único download gratuito da App Store cobre iPhone, iPad e Mac.",
          "O modelo de linguagem opcional do Smart Mode é um download à parte de cerca de 0.8 a 5 GB.",
          "Notas, documentos e gravações ficam no dispositivo, segundo a política de privacidade.",
          "Levar notas de um dispositivo para outro exige exportar e importar um arquivo."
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
        label: "Antes de instalar o Local AI Notes",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Local AI Notes?",
        anchor: "what-is-local-ai-notes"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "O que você precisa",
        anchor: "requirements"
      },
      {
        label: "Como configurar o Local AI Notes",
        anchor: "setup"
      },
      {
        label: "Modelos locais compatíveis",
        anchor: "local-models"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Principais recursos",
        anchor: "key-features"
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
        label: "Para quem serve",
        anchor: "who-should-use"
      },
      {
        label: "Limites",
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
        label: "Leituras relacionadas",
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
            text: "O Local AI Notes é um app de notas gratuito que, segundo o criador, organiza notas, busca por significado e responde perguntas sobre suas notas e documentos com modelos que rodam no dispositivo."
          },
          {
            type: "plain-terms",
            text: "Você escreve, fala ou solta um PDF; o app o arquiva e o conecta, e um modelo de linguagem opcional baixado redige, segundo o criador, respostas e resumos mais completos."
          }
        ],
        items: [
          "Manutenção: a versão 1.7 saiu em 22 de dezembro de 2026, segundo a página da App Store, e o app apareceu pela primeira vez em 5 de maio de 2026.",
          "Requisitos: iOS e iPadOS 26.2 ou macOS 26; a interface está só em inglês.",
          "Smart Mode: um modelo de linguagem opcional (LFM2.5 ou, em Macs com 16 GB ou mais, Qwen3 8B) baixado uma vez do Hugging Face.",
          "Criador: um desenvolvedor individual na Alemanha, segundo o aviso legal; o app é de código fechado.",
          "Base: página da App Store, site, política de privacidade, termos e aviso legal, lidos em 26 de dezembro de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não instalou, executou nem mediu o Local AI Notes. As afirmações sobre privacidade, velocidade e qualidade são do criador."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Local AI Notes",
        content: "**O Local AI Notes exige um sistema operacional muito recente e não sincroniza entre dispositivos; confira os dois antes de mudar suas notas para ele.**",
        items: [
          "O app exige [iOS ou iPadOS 26.2 ou macOS 26](https://local-ai-notes.app) e sua interface está só em inglês; datas, lembretes e nomes de grupos são ajustados para inglês e alemão, segundo as perguntas frequentes do criador.",
          "Limite conhecido: segundo as [perguntas frequentes](https://local-ai-notes.app), as notas não sincronizam entre iPhone e Mac; você exporta um arquivo (opcionalmente criptografado) e o importa no outro dispositivo.",
          "Cuidado: segundo a [política de privacidade](https://local-ai-notes.app/privacy-policy), bloquear uma nota é uma proteção de acesso e não uma criptografia à parte, e os títulos continuam visíveis em listas, notificações e no Spotlight.",
          "Licença: o app é de código fechado e os [termos](https://local-ai-notes.app/terms-of-use) proíbem engenharia reversa, então suas afirmações sobre o processamento local não podem ser conferidas no código; os termos também dizem que o modelo LFM2.5 exige uma licença da Liquid AI acima de certo limite de receita anual.",
          "Alternativas: [Whisper Notes](/pt/power-local-llm/whisper-notes-review) para gravar, [Hillnote](/pt/power-local-llm/hillnote-review) para notas Markdown sincronizadas e [AI Notebook](/pt/power-local-llm/ai-notebook-review) como opção de desktop de código aberto."
        ],
        note: "Lido em 26 de dezembro de 2026."
      },
      overview: {
        id: "what-is-local-ai-notes",
        title: "O que é o Local AI Notes?",
        content: [
          "**O Local AI Notes é um app de notas, documentos, gravações, agenda e metas publicado em nome de uma única pessoa que, segundo o criador, processa tudo no dispositivo.** Segundo o site, um campo aceita entrada digitada ou falada, decide se é nota, lembrete, evento ou pergunta e a arquiva; as notas formam grupos por significado e o chat Assist responde com o seu próprio material e mostra as fontes.",
          "Quem o publica é um desenvolvedor individual, cujo aviso legal informa um endereço na Alemanha. O [site](https://local-ai-notes.app) e a [página da App Store](https://apps.apple.com/us/app/local-ai-notes/id6761732368) descrevem o mesmo app. A App Store o lista como gratuito, sem compras no app exibidas, e o site diz que não há conta, anúncios nem rastreamento."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**O Local AI Notes é um download gratuito da App Store, com um link separado para a Mac App Store no site.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "iPhone e iPad",
            "Como obter": "[Página da App Store](https://apps.apple.com/us/app/local-ai-notes/id6761732368)"
          },
          {
            "Opção": "Mac",
            "Como obter": "[Mac App Store](https://apps.apple.com/app/local-ai-notes/id6761732368?platform=mac)"
          },
          {
            "Opção": "Site",
            "Como obter": "[local-ai-notes.app](https://local-ai-notes.app)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[local-ai-notes.app/privacy-policy](https://local-ai-notes.app/privacy-policy)"
          },
          {
            "Opção": "Termos e aviso legal",
            "Como obter": "[Termos de uso](https://local-ai-notes.app/terms-of-use) e [aviso legal](https://local-ai-notes.app/impressum)"
          }
        ],
        note: "Versão analisada: 1.7, lançada em 22 de dezembro de 2026 segundo a consulta à App Store, a atualização mais recente do criador no momento da verificação. A App Store indica cerca de 288 MB. Nenhum preço além de gratuito foi encontrado."
      },
      requirements: {
        id: "requirements",
        title: "O que você precisa",
        content: [
          "**As fontes indicam um sistema operacional mínimo e o tamanho dos modelos, mas nenhuma memória mínima para o app em si.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "iPhone e iPad",
            "O que dizem as fontes": "iOS e iPadOS 26.2 ou posterior"
          },
          {
            Item: "Mac",
            "O que dizem as fontes": "macOS 26 ou posterior"
          },
          {
            Item: "Idioma da interface",
            "O que dizem as fontes": "Só inglês"
          },
          {
            Item: "Idiomas do conteúdo",
            "O que dizem as fontes": "Vários; datas ajustadas para inglês e alemão"
          },
          {
            Item: "Download do Smart Mode",
            "O que dizem as fontes": "De 0.8 GB (LFM2.5 1.2B) a 5 GB (Qwen3 8B)"
          },
          {
            Item: "Qwen3 8B",
            "O que dizem as fontes": "Macs com 16 GB de memória ou mais"
          }
        ],
        note: "Não há modelo de iPhone nem memória mínima publicados para o Smart Mode, então a velocidade no seu dispositivo é desconhecida."
      },
      setup: {
        id: "setup",
        title: "Como configurar o Local AI Notes",
        numberedItems: [
          "Instale o app gratuito pela App Store no iPhone ou iPad, ou pela Mac App Store.",
          "No campo único, escreva, dite ou use um comando como `/remind`, `/task`, `/cal` ou `/goal`.",
          "Adicione PDFs, texto, Markdown, RTF ou imagens à Biblioteca; no iPhone também dá para escanear papel.",
          "Opcional: ative o Smart Mode e baixe um modelo de linguagem, ou importe um arquivo de modelo.",
          "Opcional: escolha uma pasta para backups criptografados automáticos e guarde a senha."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais compatíveis",
        columns: [
          "Modelo",
          "Uso",
          "Download",
          "Licença"
        ],
        rows: [
          {
            Modelo: "Modelo de embeddings MiniLM embutido",
            Uso: "Grupos, busca e arquivamento em todos os aparelhos",
            Download: "Incluído no app",
            "Licença": "Não informada aqui"
          },
          {
            Modelo: "LFM2.5 1.2B",
            Uso: "Smart Mode padrão no iPhone",
            Download: "Cerca de 0,8 GB",
            "Licença": "LFM Open License v1.0"
          },
          {
            Modelo: "LFM2.5 2.6B",
            Uso: "Smart Mode padrão no Mac",
            Download: "Cerca de 1,7 GB",
            "Licença": "LFM Open License v1.0"
          },
          {
            Modelo: "Qwen3 8B",
            Uso: "Macs com 16 GB de memória ou mais",
            Download: "Cerca de 5 GB",
            "Licença": "Apache 2.0"
          }
        ],
        note: "Fonte: site do criador. O app executa os modelos com llama.cpp."
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Pergunte ao seu material.** Com `/ask` você pergunta sobre notas e documentos; as fontes aparecem abaixo da resposta.",
          "**Grave uma reunião.** Com um toque; segundo o criador, você recebe a transcrição e, com Smart Mode, um resumo com passos e decisões. Avise quem for gravado.",
          "**Planeje o dia.** `/plan` propõe blocos de tempo em volta da agenda; só os confirmados são gravados.",
          "**Busque pelo significado.** `/find` procura a ideia, não só as palavras."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        content: [
          "**Tudo abaixo vem do site do criador ou do texto da App Store.**"
        ],
        items: [
          "**Captura.** Um campo para entrada digitada ou falada e comandos como /remind, /cal, /task e /goal; de um ditado dá para separar vários itens.",
          "**Biblioteca.** PDFs, texto, Markdown, RTF e imagens, além de digitalizações pela câmera no iPhone e no iPad, são lidos no dispositivo e arquivados em pastas.",
          "**Busca e respostas.** Busca por significado; o chat Assist responde a partir de notas, documentos e transcrições e mostra suas fontes.",
          "**Gravação.** Gravações longas com o motor de voz da Apple no dispositivo, com resumos, passos e decisões; o criador pede que as pessoas gravadas sejam avisadas.",
          "**Agenda e metas.** Uma agenda com lembretes e eventos, o comando /plan que encaixa tarefas no tempo livre e metas com etapas.",
          "**Smart Mode.** Um modelo de linguagem opcional baixado que redige respostas, rascunhos e resumos mais completos; as funções básicas funcionam sem ele, segundo o criador."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo a política de privacidade, notas, documentos, gravações, transcrições e chats ficam no seu dispositivo, e o criador não opera nenhum servidor que os receba.** A política, atualizada pela última vez em 22 de dezembro de 2026, diz que o app não tem contas, SDKs de análise ou de relatórios de falha, nem publicidade.",
          "Os dados ainda podem sair nos casos que a política lista: o download do Smart Mode (o Hugging Face vê seu endereço IP e a versão do app), o pacote de idioma de voz da Apple, eventos de agenda que você cria e seu provedor sincroniza, a Siri, backups no iCloud Drive que você escolhe e exportações que você compartilha. O criador recebe relatórios de falha da Apple só se você compartilhar análises."
        ],
        callouts: [
          {
            type: "note",
            text: "São afirmações do criador, não resultados de auditoria; o app é de código fechado."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Esperar sincronização.** Segundo as perguntas frequentes, cada aparelho guarda suas notas; mova-as com um arquivo exportado.",
          "**Perder a senha do backup.** Segundo o site, uma senha perdida não pode ser recuperada.",
          "**Achar que a nota bloqueada tem criptografia à parte.** Segundo o criador, os títulos seguem visíveis em listas, notificações e no Spotlight; use senha no aparelho.",
          "**Esperar respostas redigidas sem Smart Mode.** Sem o modelo, você recebe os trechos encontrados palavra por palavra.",
          "**Botão de gravar ausente.** A gravação exige um idioma aceito pelo reconhecimento de voz da Apple no aparelho."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Pessoas com iPhone, iPad ou Mac atual** com iOS 26.2 ou macOS 26 que querem buscar notas e documentos por significado no dispositivo.",
          "**Usuários que preferem um app gratuito sem conta** e aceitam uma interface em inglês.",
          "**Pessoas que gravam aulas ou reuniões** e querem transcrever com o motor da Apple no dispositivo, onde gravar for permitido."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites",
        items: [
          "**Afirmações sobre o processamento local.** O app é de código fechado, então não podem ser conferidas no código.",
          "**Qualidade e velocidade.** O criador não publica nenhum benchmark e a qualidade das respostas depende do modelo baixado.",
          "**Necessidade de memória.** Nenhum mínimo é informado para iPhones.",
          "**Longevidade.** O app surgiu em 5 de maio de 2026 e é publicado em nome de uma única pessoa."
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
            App: "[Whisper Notes](/pt/power-local-llm/whisper-notes-review)",
            Plataformas: "iPhone, iPad, Mac",
            "Preço / licença": "Pago / código fechado",
            "Diferença principal": "Foco em transcrição no dispositivo, não em biblioteca de notas"
          },
          {
            App: "[Hillnote](/pt/power-local-llm/hillnote-review)",
            Plataformas: "Mac, Windows, iPhone, Android",
            "Preço / licença": "Freemium / proprietária",
            "Diferença principal": "Arquivos Markdown com opções de sincronização e modelos em nuvem opcionais"
          },
          {
            App: "[AI Notebook](/pt/power-local-llm/ai-notebook-review)",
            Plataformas: "Mac, Windows",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Caderno de desktop de código aberto que funciona com Ollama"
          },
          {
            App: "[KnowNote](/pt/power-local-llm/knownote-review)",
            Plataformas: "Mac (Apple Silicon)",
            "Preço / licença": "Grátis / GPL 3.0",
            "Diferença principal": "App de notas de desktop de código aberto com chat local ou em nuvem"
          }
        ],
        note: "Os dados dos concorrentes mudam com frequência; confira preço, licença e plataformas na página de cada app."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Local AI Notes é gratuito?",
            a: "A App Store o lista como gratuito e o site diz que não há conta nem anúncios. A consulta à App Store não mostrou compras no app; verificado em 26 de dezembro de 2026."
          },
          {
            q: "O Local AI Notes funciona offline?",
            a: "Segundo as perguntas frequentes do criador, sim: o app só se conecta para o download opcional do Smart Mode, e o sistema pode baixar uma vez o pacote de voz da Apple."
          },
          {
            q: "Posso sincronizar notas entre iPhone e Mac?",
            a: "Não. Segundo as perguntas frequentes, cada dispositivo guarda suas próprias notas; para movê-las, exporte um arquivo e importe no outro dispositivo."
          },
          {
            q: "Quem faz o Local AI Notes?",
            a: "O aviso legal cita um desenvolvedor individual com endereço na Alemanha, e a política de privacidade indica o mesmo responsável."
          },
          {
            q: "Qual é a versão mais recente do Local AI Notes?",
            a: "A versão 1.7, lançada em 22 de dezembro de 2026 segundo a [consulta à App Store](https://itunes.apple.com/lookup?id=6761732368). Verificado em 26 de dezembro de 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "O Local AI Notes é um app de notas gratuito e de desenvolvimento ativo que, segundo o criador, mantém notas, documentos e gravações no dispositivo e oferece um modelo de linguagem opcional. Em contrapartida, exige iOS 26.2 ou macOS 26, tem interface em inglês, não sincroniza entre dispositivos e é de código fechado. Confira primeiro o seu sistema e depois experimente com notas não sensíveis."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Local AI Notes](https://local-ai-notes.app) — recursos, perguntas frequentes e modelos, consultado em 26 de dezembro de 2026.",
          "[Página da App Store](https://apps.apple.com/us/app/local-ai-notes/id6761732368) — descrição e plataformas.",
          "[Consulta à App Store](https://itunes.apple.com/lookup?id=6761732368) — versão 1.7 e lançamento em 22 de dezembro de 2026.",
          "[Política de privacidade](https://local-ai-notes.app/privacy-policy) — atualizada em 22 de dezembro de 2026.",
          "[Termos de uso](https://local-ai-notes.app/terms-of-use) — licença, aviso sobre gravações e licenças dos modelos.",
          "[Aviso legal](https://local-ai-notes.app/impressum) — criador e endereço."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Whisper Notes](/pt/power-local-llm/whisper-notes-review) — um app de transcrição no dispositivo para iPhone e Mac.",
          "[Análise do Hillnote](/pt/power-local-llm/hillnote-review) — notas Markdown locais com IA no dispositivo.",
          "[Análise do AI Notebook](/pt/power-local-llm/ai-notebook-review) — um caderno de código aberto para Mac e Windows.",
          "[Análise do KnowNote](/pt/power-local-llm/knownote-review) — um app de notas de desktop de código aberto."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-26",
    dateModified: "2026-12-26",
    next_refresh_due: "2027-06-26",
    theme: "Productivity & Knowledge Tools",
    title: "مراجعة Local AI Notes: ملاحظات مجانية على جهازك",
    seoTitle: "مراجعة Local AI Notes: ملاحظات مجانية على جهازك",
    intro: "Local AI Notes تطبيق ملاحظات مجاني لأجهزة iPhone وiPad وMac، وبحسب مطوّره يبحث بالمعنى ويجيب من ملاحظاتك ومستنداتك وتسجيلاتك على الجهاز، بلا حساب ولا خوادم تستقبل محتواك. قُرئت صفحة المتجر والموقع وسياسة الخصوصية والشروط في 26 ديسمبر 2026.",
    metaDescription: "Local AI Notes تطبيق ملاحظات مجاني لأجهزة iPhone وiPad وMac، يبحث بالمعنى ويجيب من ملاحظاتك بنماذج على الجهاز بحسب مطوّره.",
    twitterDescription: "Local AI Notes تطبيق ملاحظات مجاني لأجهزة iPhone وiPad وMac، يبحث بالمعنى ويجيب من ملاحظاتك بنماذج على الجهاز بحسب مطوّره.",
    audience: "من يريد معرفة ما يتطلبه تشغيل Local AI Notes، وما يبقى على الجهاز بحسب سياسة الخصوصية، وما تتركه المصادر مفتوحاً من حدود وادعاءات.",
    readTime: "7 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Local AI Notes",
    targetKeywords: [
      "local ai notes",
      "مراجعة local ai notes",
      "تطبيق local ai notes",
      "local-ai-notes.app",
      "local ai notes iphone",
      "local ai notes mac",
      "تطبيق ملاحظات بذكاء اصطناعي محلي"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac"
    ],
    leadAnswerBlock: "**Local AI Notes تطبيق ملاحظات مجاني لأجهزة iPhone وiPad وMac، وبحسب مطوّره يعثر على الملاحظات بالمعنى ويجيب من ملاحظاتك ومستنداتك وتسجيلاتك بنماذج تعمل على الجهاز.** يتطلب iOS 26.2 أو macOS 26 (الإصدار 1.7، حُدّث في 22 ديسمبر 2026).",
    quickAnswerTop: {
      ar: {
        question: "ما الذي أحتاجه لتشغيل Local AI Notes؟",
        answer: "بحسب المطوّر تحصل مجانا على بحث بالمعنى وإجابات من ملاحظاتك على الجهاز. تحتاج إلى iOS أو iPadOS 26.2 أو macOS 26؛ ولا يلزم حساب، والواجهة بالإنجليزية فقط.",
        bullets: [
          "بحسب المطوّر، يغطي تنزيل واحد مجاني من App Store أجهزة iPhone وiPad وMac.",
          "نموذج اللغة الاختياري للوضع الذكي تنزيل منفصل بحجم يتراوح بين نحو 0.8 و5 GB.",
          "بحسب سياسة الخصوصية، تبقى الملاحظات والمستندات والتسجيلات على الجهاز.",
          "نقل الملاحظات بين الأجهزة يعني تصدير ملف واستيراده."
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
        label: "قبل تثبيت Local AI Notes",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Local AI Notes؟",
        anchor: "what-is-local-ai-notes"
      },
      {
        label: "كيف تحصل عليه",
        anchor: "get-it"
      },
      {
        label: "ما تحتاجه",
        anchor: "requirements"
      },
      {
        label: "إعداد Local AI Notes",
        anchor: "setup"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "الميزات الرئيسية",
        anchor: "key-features"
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
        label: "لمن يناسب",
        anchor: "who-should-use"
      },
      {
        label: "الحدود",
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
            text: "Local AI Notes تطبيق ملاحظات مجاني يرتّب الملاحظات ويبحث بحسب المعنى ويجيب عن أسئلة حول ملاحظاتك ومستنداتك بنماذج تعمل على الجهاز، بحسب مطوّره."
          },
          {
            type: "plain-terms",
            text: "تكتب أو تتحدث أو تضيف ملف PDF، فيصنّفه التطبيق ويربطه، ويكتب نموذج لغة اختياري يُنزَّل إجابات وملخصات أوفى بحسب المطوّر."
          }
        ],
        items: [
          "الصيانة: صدر الإصدار 1.7 في 22 ديسمبر 2026 بحسب صفحة App Store، وظهر التطبيق أول مرة في 5 مايو 2026.",
          "المتطلبات: iOS وiPadOS 26.2 أو macOS 26؛ والواجهة بالإنجليزية فقط.",
          "الوضع الذكي: نموذج لغة اختياري (LFM2.5، أو Qwen3 8B على أجهزة Mac بذاكرة 16 GB فأكثر) يُنزَّل مرة واحدة من Hugging Face.",
          "المطوّر: مطوّر فرد في ألمانيا بحسب صفحة البيانات القانونية (Impressum)؛ والتطبيق مغلق المصدر.",
          "الأساس: صفحة App Store والموقع وسياسة الخصوصية والشروط والبيانات القانونية، قُرئت في 26 ديسمبر 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تثبّت PromptQuorum تطبيق Local AI Notes ولم تشغّله ولم تقِس أداءه. ما يرد أدناه عن الخصوصية والسرعة والجودة هو قول المطوّر."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Local AI Notes",
        content: "**يتطلب Local AI Notes نظام تشغيل حديثاً جداً ولا يزامن بين الأجهزة؛ تحقق من الأمرين قبل نقل ملاحظاتك إليه.**",
        items: [
          "يتطلب التطبيق [iOS أو iPadOS 26.2 أو macOS 26](https://local-ai-notes.app) وواجهته بالإنجليزية فقط؛ والتواريخ والتذكيرات وأسماء المجموعات مضبوطة للإنجليزية والألمانية بحسب الأسئلة الشائعة لدى المطوّر.",
          "حد معروف: بحسب [الأسئلة الشائعة](https://local-ai-notes.app) لا تتم مزامنة الملاحظات بين iPhone وMac؛ تصدّر ملفاً (مشفراً اختيارياً) وتستورده على الجهاز الآخر.",
          "تنبيه: بحسب [سياسة الخصوصية](https://local-ai-notes.app/privacy-policy) فإن قفل الملاحظة حماية للوصول وليس تشفيراً مستقلاً، وتبقى العناوين ظاهرة في القوائم والإشعارات وSpotlight.",
          "الترخيص: التطبيق مغلق المصدر و[الشروط](https://local-ai-notes.app/terms-of-use) تمنع الهندسة العكسية، فلا يمكن التحقق من ادعاءات المعالجة المحلية في الشيفرة؛ وتذكر الشروط أيضاً أن نموذج LFM2.5 يتطلب ترخيصاً من Liquid AI فوق حد معين للإيرادات السنوية.",
          "البدائل: [Whisper Notes](/ar/power-local-llm/whisper-notes-review) للتسجيل، و[Hillnote](/ar/power-local-llm/hillnote-review) لملاحظات Markdown المتزامنة، و[AI Notebook](/ar/power-local-llm/ai-notebook-review) كخيار مكتبي مفتوح المصدر."
        ],
        note: "قُرئ في 26 ديسمبر 2026."
      },
      overview: {
        id: "what-is-local-ai-notes",
        title: "ما هو Local AI Notes؟",
        content: [
          "**Local AI Notes تطبيق للملاحظات والمستندات والتسجيلات والتقويم والأهداف منشورة باسم شخص واحد، ويعالج كل شيء على الجهاز بحسب المطوّر.** بحسب الموقع، يقبل حقل واحد إدخالاً مكتوباً أو منطوقاً، ويحدد إن كان ملاحظة أو تذكيراً أو موعداً أو سؤالاً ثم يصنّفه؛ وتتجمع الملاحظات في مجموعات بحسب المعنى، ويجيب محادثة Assist من مادتك الخاصة مع ذكر المصادر.",
          "ناشر التطبيق مطوّر فرد، وتذكر صفحة بياناته القانونية عنواناً في ألمانيا. يصف [الموقع](https://local-ai-notes.app) و[صفحة App Store](https://apps.apple.com/us/app/local-ai-notes/id6761732368) التطبيق نفسه. يعرضه App Store مجانياً دون مشتريات داخل التطبيق ظاهرة، ويقول الموقع إنه بلا حساب ولا إعلانات ولا تتبع."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيف تحصل عليه",
        content: [
          "**يُنزَّل Local AI Notes مجاناً من App Store، مع رابط منفصل إلى Mac App Store على الموقع.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "iPhone وiPad",
            "طريقة الحصول عليه": "[صفحة App Store](https://apps.apple.com/us/app/local-ai-notes/id6761732368)"
          },
          {
            "الخيار": "Mac",
            "طريقة الحصول عليه": "[Mac App Store](https://apps.apple.com/app/local-ai-notes/id6761732368?platform=mac)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[local-ai-notes.app](https://local-ai-notes.app)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[local-ai-notes.app/privacy-policy](https://local-ai-notes.app/privacy-policy)"
          },
          {
            "الخيار": "الشروط والبيانات القانونية",
            "طريقة الحصول عليه": "[شروط الاستخدام](https://local-ai-notes.app/terms-of-use) و[البيانات القانونية](https://local-ai-notes.app/impressum)"
          }
        ],
        note: "الإصدار المراجَع: 1.7، صدر في 22 ديسمبر 2026 بحسب استعلام App Store، وهو آخر تحديث للمطوّر وقت التحقق. يذكر App Store حجماً يقارب 288 MB. لم يُعثر على سعر غير المجاني."
      },
      requirements: {
        id: "requirements",
        title: "ما تحتاجه",
        content: [
          "**تذكر المصادر حداً أدنى لنظام التشغيل وأحجام النماذج، لكنها لا تذكر حداً أدنى للذاكرة للتطبيق نفسه.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "iPhone وiPad",
            "ما تقوله المصادر": "iOS وiPadOS 26.2 أو أحدث"
          },
          {
            "البند": "Mac",
            "ما تقوله المصادر": "macOS 26 أو أحدث"
          },
          {
            "البند": "لغة الواجهة",
            "ما تقوله المصادر": "الإنجليزية فقط"
          },
          {
            "البند": "لغات المحتوى",
            "ما تقوله المصادر": "عديدة؛ والتواريخ مضبوطة للإنجليزية والألمانية"
          },
          {
            "البند": "تنزيل الوضع الذكي",
            "ما تقوله المصادر": "من نحو 0.8 GB (LFM2.5 1.2B) إلى 5 GB (Qwen3 8B)"
          },
          {
            "البند": "Qwen3 8B",
            "ما تقوله المصادر": "أجهزة Mac بذاكرة 16 GB أو أكثر"
          }
        ],
        note: "لم يُنشر طراز iPhone ولا حد أدنى للذاكرة للوضع الذكي، لذا فسرعته على جهازك غير معروفة."
      },
      setup: {
        id: "setup",
        title: "إعداد Local AI Notes",
        numberedItems: [
          "ثبّت التطبيق المجاني من App Store على iPhone أو iPad، أو من Mac App Store.",
          "في حقل الإدخال الوحيد اكتب أو تحدّث أو استخدم أمرا مثل `/remind` أو `/task` أو `/cal` أو `/goal`.",
          "أضف ملفات PDF أو النصوص أو Markdown أو RTF أو الصور إلى المكتبة؛ وعلى iPhone يمكنك مسح الورق ضوئيا.",
          "اختياريا: فعّل الوضع الذكي ونزّل نموذج لغة، أو استورد ملف النموذج بنفسك.",
          "اختياريا: حدّد مجلدا للنسخ الاحتياطية المشفرة التلقائية واحفظ كلمة المرور."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        columns: [
          "النموذج",
          "الاستخدام",
          "حجم التنزيل",
          "الترخيص"
        ],
        rows: [
          {
            "النموذج": "نموذج التضمين MiniLM المدمج",
            "الاستخدام": "التجميع والبحث والتصنيف على كل الأجهزة",
            "حجم التنزيل": "مضمّن في التطبيق",
            "الترخيص": "غير مذكور هنا"
          },
          {
            "النموذج": "LFM2.5 1.2B",
            "الاستخدام": "الافتراضي للوضع الذكي على iPhone",
            "حجم التنزيل": "نحو 0.8 GB",
            "الترخيص": "LFM Open License v1.0"
          },
          {
            "النموذج": "LFM2.5 2.6B",
            "الاستخدام": "الافتراضي للوضع الذكي على Mac",
            "حجم التنزيل": "نحو 1.7 GB",
            "الترخيص": "LFM Open License v1.0"
          },
          {
            "النموذج": "Qwen3 8B",
            "الاستخدام": "أجهزة Mac بذاكرة 16 GB فأكثر",
            "حجم التنزيل": "نحو 5 GB",
            "الترخيص": "Apache 2.0"
          }
        ],
        note: "المصدر: موقع المطوّر. يشغّل التطبيق النماذج عبر llama.cpp."
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**اسأل مادتك.** استخدم `/ask` لطرح سؤال عبر الملاحظات والمستندات؛ وتظهر المصادر أسفل الإجابة.",
          "**سجّل اجتماعا.** بلمسة واحدة؛ وبحسب المطوّر تحصل على نص مكتوب، ومع الوضع الذكي على ملخص بالخطوات والقرارات. أخبر من تسجّلهم.",
          "**خطّط يومك.** يقترح `/plan` فترات زمنية حول تقويمك ولا يكتب إلا ما تؤكده.",
          "**ابحث بالمعنى.** يبحث `/find` عمّا قصدته لا عن الكلمات فقط."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات الرئيسية",
        content: [
          "**كل ما يلي مأخوذ من موقع المطوّر أو نص App Store.**"
        ],
        items: [
          "**الإدخال.** حقل واحد للإدخال المكتوب أو المنطوق وأوامر مثل /remind و/cal و/task و/goal؛ ويمكن فصل عدة عناصر من إملاء واحد.",
          "**المكتبة.** تُقرأ ملفات PDF والنصوص وMarkdown وRTF والصور، ومسح الكاميرا على iPhone وiPad، على الجهاز وتُصنَّف في مجلدات.",
          "**البحث والإجابات.** بحث بحسب المعنى؛ ويجيب Assist من الملاحظات والمستندات والنصوص المفرّغة ويعرض مصادره.",
          "**التسجيل.** تسجيلات طويلة بمحرك الكلام من Apple على الجهاز، مع ملخصات وخطوات وقرارات؛ ويطلب المطوّر إبلاغ الأشخاص الذين تسجّلهم.",
          "**التقويم والأهداف.** أجندة بتذكيرات ومواعيد، وأمر /plan الذي يوزع المهام على الوقت الفارغ، وأهداف ذات مراحل.",
          "**الوضع الذكي.** نموذج لغة اختياري يُنزَّل لكتابة إجابات ومسودات وملخصات أوفى؛ وتعمل الميزات الأساسية بدونه بحسب المطوّر."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**بحسب سياسة الخصوصية، تبقى الملاحظات والمستندات والتسجيلات والنصوص المفرّغة والمحادثات على جهازك، ولا يشغّل المطوّر خادماً يستقبلها.** وتقول السياسة، المحدّثة آخر مرة في 22 ديسمبر 2026، إن التطبيق بلا حسابات ولا أدوات تحليل أو تقارير أعطال ولا إعلانات.",
          "ومع ذلك قد تغادر البيانات الجهاز في الحالات التي تعددها السياسة: تنزيل الوضع الذكي (يرى Hugging Face عنوان IP وإصدار التطبيق)، وحزمة لغة الكلام من Apple، ومواعيد التقويم التي تنشئها ويزامنها مزوّد التقويم، وSiri، ونسخ iCloud Drive الاحتياطية التي تختارها، والملفات المصدّرة التي تشاركها. ولا يتلقى المطوّر تقارير أعطال من Apple إلا إذا شاركت بيانات التحليلات."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه أقوال المطوّر وليست نتائج تدقيق، والتطبيق مغلق المصدر."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**توقّع المزامنة.** بحسب الأسئلة الشائعة يحتفظ كل جهاز بملاحظاته؛ انقلها بملف تصدير.",
          "**فقدان كلمة مرور النسخ الاحتياطي.** يذكر الموقع أنه لا يمكن استعادة كلمة مرور مفقودة.",
          "**اعتبار الملاحظة المقفلة مشفرة بشكل مستقل.** بحسب المطوّر تبقى العناوين ظاهرة في القوائم والإشعارات وSpotlight، فاستخدم رمز دخول للجهاز.",
          "**انتظار إجابات مصاغة دون الوضع الذكي.** دون النموذج تحصل على المقاطع المطابقة حرفيا.",
          "**غياب زر التسجيل.** يحتاج التسجيل إلى لغة يدعمها محرك الكلام على الجهاز من Apple."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**أصحاب أجهزة iPhone أو iPad أو Mac الحديثة** بنظام iOS 26.2 أو macOS 26 ممن يريدون البحث في الملاحظات والمستندات بحسب المعنى على الجهاز.",
          "**من يفضّلون تطبيقاً مجانياً بلا حساب** ويقبلون واجهة بالإنجليزية.",
          "**من يسجّلون المحاضرات أو الاجتماعات** ويريدون التفريغ بمحرك Apple على الجهاز حيث يُسمح بالتسجيل."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "الحدود",
        items: [
          "**ادعاءات المعالجة المحلية.** التطبيق مغلق المصدر فلا يمكن التحقق منها في الشيفرة.",
          "**الجودة والسرعة.** لا ينشر المطوّر أي اختبار أداء، وتعتمد جودة الإجابات على النموذج الذي تنزّله.",
          "**احتياجات الذاكرة.** لم يُذكر حد أدنى لأجهزة iPhone.",
          "**الاستمرارية.** ظهر التطبيق أول مرة في 5 مايو 2026 وهو منشور باسم شخص واحد."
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
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "[Whisper Notes](/ar/power-local-llm/whisper-notes-review)",
            "المنصات": "iPhone وiPad وMac",
            "السعر / الترخيص": "مدفوع / مغلق المصدر",
            "الفرق الرئيسي": "يركّز على التفريغ على الجهاز لا على مكتبة ملاحظات"
          },
          {
            "التطبيق": "[Hillnote](/ar/power-local-llm/hillnote-review)",
            "المنصات": "Mac وWindows وiPhone وAndroid",
            "السعر / الترخيص": "مجاني جزئياً / مملوك",
            "الفرق الرئيسي": "ملفات Markdown بخيارات مزامنة ونماذج سحابية اختيارية"
          },
          {
            "التطبيق": "[AI Notebook](/ar/power-local-llm/ai-notebook-review)",
            "المنصات": "Mac وWindows",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "دفتر مكتبي مفتوح المصدر يعمل مع Ollama"
          },
          {
            "التطبيق": "[KnowNote](/ar/power-local-llm/knownote-review)",
            "المنصات": "Mac (Apple Silicon)",
            "السعر / الترخيص": "مجاني / GPL 3.0",
            "الفرق الرئيسي": "تطبيق ملاحظات مكتبي مفتوح المصدر بمحادثة محلية أو سحابية"
          }
        ],
        note: "تتغير بيانات المنافسين كثيراً؛ تأكد من السعر والترخيص والمنصات في صفحة كل تطبيق."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Local AI Notes مجاني؟",
            a: "يعرضه App Store مجانياً ويقول الموقع إنه بلا حساب ولا إعلانات. ولم يُظهر استعلام App Store مشتريات داخل التطبيق؛ جرى التحقق في 26 ديسمبر 2026."
          },
          {
            q: "هل يعمل Local AI Notes دون إنترنت؟",
            a: "بحسب الأسئلة الشائعة لدى المطوّر، نعم: يتصل التطبيق بالإنترنت فقط لتنزيل الوضع الذكي الاختياري، وقد ينزّل النظام مرة واحدة حزمة الكلام من Apple."
          },
          {
            q: "هل يمكنني مزامنة الملاحظات بين iPhone وMac؟",
            a: "لا. بحسب الأسئلة الشائعة يحتفظ كل جهاز بملاحظاته؛ ولنقلها تصدّر ملفاً وتستورده على الجهاز الآخر."
          },
          {
            q: "من يطوّر Local AI Notes؟",
            a: "تذكر البيانات القانونية مطوّراً فرداً بعنوان في ألمانيا، وتسمّي سياسة الخصوصية المسؤول نفسه."
          },
          {
            q: "ما أحدث إصدار من Local AI Notes؟",
            a: "الإصدار 1.7، صدر في 22 ديسمبر 2026 بحسب [استعلام App Store](https://itunes.apple.com/lookup?id=6761732368). جرى التحقق في 26 ديسمبر 2026."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "Local AI Notes تطبيق ملاحظات مجاني سريع التحديث يُبقي الملاحظات والمستندات والتسجيلات على الجهاز بحسب مطوّره، ويتيح نموذج لغة اختيارياً. في المقابل يتطلب iOS 26.2 أو macOS 26، وواجهته بالإنجليزية، ولا يزامن بين الأجهزة، وهو مغلق المصدر. تحقق أولاً من نظام التشغيل لديك، ثم جرّبه بملاحظات غير حساسة."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Local AI Notes](https://local-ai-notes.app) — الميزات والأسئلة الشائعة والنماذج، قُرئ في 26 ديسمبر 2026.",
          "[صفحة App Store](https://apps.apple.com/us/app/local-ai-notes/id6761732368) — الوصف والمنصات.",
          "[استعلام App Store](https://itunes.apple.com/lookup?id=6761732368) — الإصدار 1.7 وتاريخ الصدور 22 ديسمبر 2026.",
          "[سياسة الخصوصية](https://local-ai-notes.app/privacy-policy) — حُدّثت في 22 ديسمبر 2026.",
          "[شروط الاستخدام](https://local-ai-notes.app/terms-of-use) — الترخيص وتنبيه التسجيل وتراخيص النماذج.",
          "[البيانات القانونية](https://local-ai-notes.app/impressum) — المطوّر والعنوان."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Whisper Notes](/ar/power-local-llm/whisper-notes-review) — تطبيق تفريغ صوتي على الجهاز لأجهزة iPhone وMac.",
          "[مراجعة Hillnote](/ar/power-local-llm/hillnote-review) — ملاحظات Markdown محلية أولاً بذكاء اصطناعي على الجهاز.",
          "[مراجعة AI Notebook](/ar/power-local-llm/ai-notebook-review) — دفتر مفتوح المصدر لـ Mac وWindows.",
          "[مراجعة KnowNote](/ar/power-local-llm/knownote-review) — تطبيق ملاحظات مكتبي مفتوح المصدر."
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-26",
    dateModified: "2026-12-26",
    next_refresh_due: "2027-06-26",
    theme: "Productivity & Knowledge Tools",
    title: "Local AI Notes 评测：设备端免费笔记",
    seoTitle: "Local AI Notes 评测：设备端免费笔记",
    intro: "Local AI Notes 是适用于 iPhone、iPad 和 Mac 的免费笔记应用。据开发者称，它按语义搜索，并在设备上根据你自己的笔记、文档和录音作答，无需账号，也没有接收你内容的服务器。本文于 2026 年 12 月 26 日查阅了商店页面、网站、隐私政策和使用条款。",
    metaDescription: "Local AI Notes 是适用于 iPhone、iPad 和 Mac 的免费笔记应用。据开发者称，它用设备上的模型按语义搜索，并根据你的笔记回答问题。本文介绍运行条件、本地模型和使用限制。",
    twitterDescription: "Local AI Notes 是适用于 iPhone、iPad 和 Mac 的免费笔记应用。据开发者称，它用设备上的模型按语义搜索，并根据你的笔记回答问题。本文介绍运行条件、本地模型和使用限制。",
    audience: "想了解 Local AI Notes 运行条件、隐私政策中哪些数据留在设备上，以及哪些限制和说法尚无法核实的读者。",
    readTime: "阅读约7分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Local AI Notes 评测",
    targetKeywords: [
      "local ai notes",
      "local ai notes 评测",
      "local ai notes 应用",
      "local-ai-notes.app",
      "local ai notes iphone",
      "local ai notes mac",
      "本地 AI 笔记应用"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac"
    ],
    leadAnswerBlock: "**Local AI Notes 是适用于 iPhone、iPad 和 Mac 的免费笔记应用。据开发者称，它用设备上的模型按语义查找笔记，并根据你的笔记、文档和录音回答问题。** 需要 iOS 26.2 或 macOS 26（1.7 版，2026 年 12 月 22 日更新）。",
    quickAnswerTop: {
      zh: {
        question: "运行 Local AI Notes 需要什么？",
        answer: "据开发者称，你可以免费在设备上按语义搜索，并得到基于自己笔记的回答。需要 iOS 或 iPadOS 26.2、或 macOS 26；无需账号，界面仅英文。",
        bullets: [
          "据开发者称，一次免费的 App Store 下载即可覆盖 iPhone、iPad 和 Mac。",
          "可选的智能模式语言模型需单独下载，约 0.8 至 5 GB。",
          "据隐私政策，笔记、文档和录音保留在设备上。",
          "在设备之间转移笔记需要导出并导入文件。"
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
        label: "安装 Local AI Notes 之前",
        anchor: "before-you-install"
      },
      {
        label: "Local AI Notes 是什么？",
        anchor: "what-is-local-ai-notes"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "配置要求",
        anchor: "requirements"
      },
      {
        label: "Local AI Notes 上手步骤",
        anchor: "setup"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "主要功能",
        anchor: "key-features"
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
        label: "适合哪些人",
        anchor: "who-should-use"
      },
      {
        label: "局限",
        anchor: "who-should-not-use"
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
            text: "Local AI Notes 是一款免费笔记应用，据开发者称，它用在设备上运行的模型整理笔记、按语义搜索，并回答关于你的笔记和文档的问题。"
          },
          {
            type: "plain-terms",
            text: "你可以输入文字、语音或放入 PDF，应用会归类并关联；据开发者称，可选下载的语言模型能写出更完整的回答和摘要。"
          }
        ],
        items: [
          "维护情况：据 App Store 页面，1.7 版于 2026 年 12 月 22 日发布，应用首次上架于 2026 年 5 月 5 日。",
          "运行条件：iOS 和 iPadOS 26.2 或 macOS 26；界面仅英文。",
          "智能模式：可选语言模型（LFM2.5；内存 16 GB 及以上的 Mac 还可用 Qwen3 8B），从 Hugging Face 下载一次。",
          "开发者：据法定披露页（Impressum），为位于德国的个人开发者；应用为闭源。",
          "依据：App Store 页面、网站、隐私政策、使用条款和法定披露页，2026 年 12 月 26 日查阅。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未安装、运行或测评 Local AI Notes。下文关于隐私、速度和质量的说法均来自开发者。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Local AI Notes 之前",
        content: "**Local AI Notes 需要非常新的操作系统，且不在设备之间同步；转移笔记之前请先确认这两点。**",
        items: [
          "应用需要 [iOS 或 iPadOS 26.2、或 macOS 26](https://local-ai-notes.app)，界面仅有英文；据开发者的常见问题，日期、提醒和聚类名称针对英语和德语调校。",
          "已知限制：据[常见问题](https://local-ai-notes.app)，笔记不会在 iPhone 和 Mac 之间同步；需导出文件（可选加密），再在另一台设备上导入。",
          "注意：据[隐私政策](https://local-ai-notes.app/privacy-policy)，给笔记加锁属于访问保护而非单独加密，标题仍会显示在列表、通知和 Spotlight 中。",
          "许可：应用为闭源，[使用条款](https://local-ai-notes.app/terms-of-use)禁止逆向工程，因此其本地处理的说法无法通过代码核实；条款还称，年收入超过一定门槛时，使用 LFM2.5 模型需要 Liquid AI 的许可。",
          "替代选择：录音可看 [Whisper Notes](/zh/power-local-llm/whisper-notes-review)，需要同步的 Markdown 笔记可看 [Hillnote](/zh/power-local-llm/hillnote-review)，开源桌面方案可看 [AI Notebook](/zh/power-local-llm/ai-notebook-review)。"
        ],
        note: "2026 年 12 月 26 日查阅。"
      },
      overview: {
        id: "what-is-local-ai-notes",
        title: "Local AI Notes 是什么？",
        content: [
          "**Local AI Notes 是以个人名义发布的笔记、文档、录音、日历和目标应用，据开发者称，所有内容都在设备上处理。** 据网站介绍，一个输入框接受文字或语音输入，判断它是笔记、提醒、日程还是问题并归档；笔记按语义形成聚类，Assist 聊天会基于你自己的资料作答并给出来源。",
          "发布者是一位个人开发者，其法定披露页给出了德国的地址。[网站](https://local-ai-notes.app)与 [App Store 页面](https://apps.apple.com/us/app/local-ai-notes/id6761732368)描述的是同一款应用。App Store 显示为免费且未列出应用内购买，网站称无需账号、无广告、无跟踪。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**Local AI Notes 可从 App Store 免费下载，网站上另有 Mac App Store 链接。**"
        ],
        columns: [
          "选项",
          "获取方式"
        ],
        rows: [
          {
            "选项": "iPhone 和 iPad",
            "获取方式": "[App Store 页面](https://apps.apple.com/us/app/local-ai-notes/id6761732368)"
          },
          {
            "选项": "Mac",
            "获取方式": "[Mac App Store](https://apps.apple.com/app/local-ai-notes/id6761732368?platform=mac)"
          },
          {
            "选项": "网站",
            "获取方式": "[local-ai-notes.app](https://local-ai-notes.app)"
          },
          {
            "选项": "隐私政策",
            "获取方式": "[local-ai-notes.app/privacy-policy](https://local-ai-notes.app/privacy-policy)"
          },
          {
            "选项": "条款与法定披露",
            "获取方式": "[使用条款](https://local-ai-notes.app/terms-of-use)和[法定披露页](https://local-ai-notes.app/impressum)"
          }
        ],
        note: "评测版本：1.7，据 App Store 查询于 2026 年 12 月 22 日发布，是核查时开发者的最新更新。App Store 标注约 288 MB。未发现免费以外的价格。"
      },
      requirements: {
        id: "requirements",
        title: "配置要求",
        content: [
          "**来源给出了最低操作系统和模型大小，但没有给出应用本身的最低内存。**"
        ],
        columns: [
          "项目",
          "来源所述"
        ],
        rows: [
          {
            "项目": "iPhone 和 iPad",
            "来源所述": "iOS 和 iPadOS 26.2 及以上"
          },
          {
            "项目": "Mac",
            "来源所述": "macOS 26 及以上"
          },
          {
            "项目": "界面语言",
            "来源所述": "仅英文"
          },
          {
            "项目": "内容语言",
            "来源所述": "支持多种；日期针对英语和德语调校"
          },
          {
            "项目": "智能模式下载",
            "来源所述": "约 0.8 GB（LFM2.5 1.2B）至 5 GB（Qwen3 8B）"
          },
          {
            "项目": "Qwen3 8B",
            "来源所述": "内存 16 GB 及以上的 Mac"
          }
        ],
        note: "智能模式未公布 iPhone 机型或最低内存，因此你的设备上的速度未知。"
      },
      setup: {
        id: "setup",
        title: "Local AI Notes 上手步骤",
        numberedItems: [
          "iPhone 或 iPad 从 App Store，Mac 从 Mac App Store 安装免费应用。",
          "在唯一的输入框中书写、口述，或输入 `/remind`、`/task`、`/cal`、`/goal` 等命令。",
          "把 PDF、文本、Markdown、RTF 或图片加入资料库；iPhone 还可以扫描纸质文件。",
          "可选：开启智能模式并下载语言模型，或自行导入模型文件。",
          "可选：设定自动加密备份的文件夹，并妥善保存密码。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        columns: [
          "模型",
          "用途",
          "下载大小",
          "许可"
        ],
        rows: [
          {
            "模型": "内置 MiniLM 嵌入模型",
            "用途": "所有设备上的聚类、搜索和归档",
            "下载大小": "随应用附带",
            "许可": "此处未注明"
          },
          {
            "模型": "LFM2.5 1.2B",
            "用途": "iPhone 智能模式默认",
            "下载大小": "约 0.8 GB",
            "许可": "LFM Open License v1.0"
          },
          {
            "模型": "LFM2.5 2.6B",
            "用途": "Mac 智能模式默认",
            "下载大小": "约 1.7 GB",
            "许可": "LFM Open License v1.0"
          },
          {
            "模型": "Qwen3 8B",
            "用途": "内存 16 GB 及以上的 Mac",
            "下载大小": "约 5 GB",
            "许可": "Apache 2.0"
          }
        ],
        note: "来源：开发者网站。应用通过 llama.cpp 运行模型。"
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**向自己的资料提问。** 用 `/ask` 就笔记和文档提问，回答下方列出来源。",
          "**录制会议。** 一键开始；据开发者称可得到文字记录，开启智能模式还会生成含步骤和决定的摘要。请告知被录音的人。",
          "**规划一天。** `/plan` 在日历空档中建议时间块，只有你确认的才会写入。",
          "**按语义搜索。** `/find` 查找你想表达的意思，而不只是字词。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**以下内容均来自开发者的网站或 App Store 文字。**"
        ],
        items: [
          "**输入。** 一个输入框支持文字或语音，以及 /remind、/cal、/task、/goal 等命令；一次口述可拆分成多个条目。",
          "**资料库。** PDF、文本、Markdown、RTF 和图片（iPhone、iPad 上还可用相机扫描）在设备上读取并归入文件夹。",
          "**搜索与回答。** 按语义搜索；Assist 聊天基于笔记、文档和转写内容作答，并显示来源。",
          "**录音。** 借助苹果的设备端语音引擎进行长录音转写，并生成摘要、步骤和决定；开发者要求提醒被录音的人。",
          "**日历与目标。** 含提醒和日程的议程、把任务排入空闲时间的 /plan 命令，以及分阶段的目标。",
          "**智能模式。** 可选下载的语言模型，用于写出更完整的回答、草稿和摘要；据开发者称，核心功能不依赖它。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**据隐私政策，笔记、文档、录音、转写和聊天都保留在你的设备上，开发者不运营任何接收这些内容的服务器。** 该政策最近更新于 2026 年 12 月 22 日，称应用没有账号，没有分析或崩溃报告 SDK，也没有广告。",
          "不过，在政策列出的情形下数据仍可能离开设备：下载智能模式（Hugging Face 会看到你的 IP 地址和应用版本）、苹果的语音语言包、你创建并由日历服务商同步的日程、Siri、你选择的 iCloud Drive 备份，以及你分享的导出文件。只有在你共享分析数据时，开发者才会从苹果收到崩溃报告。"
        ],
        callouts: [
          {
            type: "note",
            text: "这些是开发者的说法，而非审计结果；应用为闭源。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**以为会同步。** 据常见问题，每台设备各自保存笔记；需用导出文件转移。",
          "**丢失备份密码。** 网站称丢失的密码无法找回。",
          "**以为加锁笔记另有加密。** 据开发者称，标题仍会显示在列表、通知和 Spotlight 中，请给设备设置密码。",
          "**未开智能模式却期待整句回答。** 没有模型时只原样给出匹配段落。",
          "**找不到录音按钮。** 录音需要苹果设备端语音引擎支持的语言。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合哪些人",
        items: [
          "**使用较新 iPhone、iPad 或 Mac 的人**（iOS 26.2 或 macOS 26），想在设备上按语义搜索笔记和文档。",
          "**偏好免费且无需账号的应用**、能接受英文界面的用户。",
          "**需要录制课程或会议的人**，在允许录音的场合用苹果的设备端引擎转写。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "局限",
        items: [
          "**本地处理的说法。** 应用为闭源，无法通过代码核实。",
          "**质量与速度。** 开发者未公布基准测试，回答质量取决于你下载的模型。",
          "**内存需求。** 未给出 iPhone 的最低要求。",
          "**持续性。** 2026 年 5 月 5 日首次上架，以个人名义发布。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格／许可",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Whisper Notes](/zh/power-local-llm/whisper-notes-review)",
            "平台": "iPhone、iPad、Mac",
            "价格／许可": "付费／闭源",
            "主要区别": "侧重设备端转写，而非笔记库"
          },
          {
            "应用": "[Hillnote](/zh/power-local-llm/hillnote-review)",
            "平台": "Mac、Windows、iPhone、Android",
            "价格／许可": "免费增值／专有",
            "主要区别": "Markdown 文件，提供同步选项和可选云端模型"
          },
          {
            "应用": "[AI Notebook](/zh/power-local-llm/ai-notebook-review)",
            "平台": "Mac、Windows",
            "价格／许可": "免费／MIT",
            "主要区别": "可配合 Ollama 的开源桌面笔记本"
          },
          {
            "应用": "[KnowNote](/zh/power-local-llm/knownote-review)",
            "平台": "Mac（Apple Silicon）",
            "价格／许可": "免费／GPL 3.0",
            "主要区别": "可选本地或云端聊天的开源桌面笔记应用"
          }
        ],
        note: "竞品信息变化较快，请在各应用页面确认当前价格、许可和平台。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Local AI Notes 免费吗？",
            a: "App Store 显示为免费，网站称无需账号、无广告。App Store 查询未显示应用内购买；2026 年 12 月 26 日核查。"
          },
          {
            q: "Local AI Notes 能离线使用吗？",
            a: "据开发者的常见问题，可以：应用只在可选的智能模式下载时联网，系统可能一次性获取苹果的语音语言包。"
          },
          {
            q: "能在 iPhone 和 Mac 之间同步笔记吗？",
            a: "不能。据常见问题，每台设备各自保存笔记；转移时需导出文件并在另一台设备上导入。"
          },
          {
            q: "Local AI Notes 是谁开发的？",
            a: "法定披露页列出了地址在德国的一位个人开发者，隐私政策中的责任主体也是他。"
          },
          {
            q: "Local AI Notes 的最新版本是什么？",
            a: "据 [App Store 查询](https://itunes.apple.com/lookup?id=6761732368)，最新版本为 1.7，于 2026 年 12 月 22 日发布。2026 年 12 月 26 日核查。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Local AI Notes 是一款免费且更新积极的笔记应用，据开发者称，它把笔记、文档和录音留在设备上，并提供可选的语言模型。但它需要 iOS 26.2 或 macOS 26，界面仅有英文，设备间不同步，为闭源。请先确认你的系统版本，再用非敏感笔记试用。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Local AI Notes 网站](https://local-ai-notes.app) — 功能、常见问题和模型，2026 年 12 月 26 日查阅。",
          "[App Store 页面](https://apps.apple.com/us/app/local-ai-notes/id6761732368) — 说明和平台。",
          "[App Store 查询](https://itunes.apple.com/lookup?id=6761732368) — 1.7 版及 2026 年 12 月 22 日的发布日期。",
          "[隐私政策](https://local-ai-notes.app/privacy-policy) — 更新于 2026 年 12 月 22 日。",
          "[使用条款](https://local-ai-notes.app/terms-of-use) — 许可、录音提示和模型许可。",
          "[法定披露页](https://local-ai-notes.app/impressum) — 开发者和地址。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Whisper Notes 评测](/zh/power-local-llm/whisper-notes-review) — 面向 iPhone 和 Mac 的设备端转写应用。",
          "[Hillnote 评测](/zh/power-local-llm/hillnote-review) — 带设备端 AI 的本地优先 Markdown 笔记。",
          "[AI Notebook 评测](/zh/power-local-llm/ai-notebook-review) — 面向 Mac 和 Windows 的开源笔记本。",
          "[KnowNote 评测](/zh/power-local-llm/knownote-review) — 开源桌面笔记应用。"
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-26",
    dateModified: "2026-12-26",
    next_refresh_due: "2027-06-26",
    theme: "Productivity & Knowledge Tools",
    title: "Local AI Notes 리뷰: 기기 속 무료 노트",
    seoTitle: "Local AI Notes 리뷰: 기기 속 무료 노트",
    intro: "Local AI Notes는 iPhone, iPad, Mac용 무료 노트 앱입니다. 개발자에 따르면 의미로 검색하고 내 노트, 문서, 녹음을 바탕으로 기기에서 답하며, 계정이 필요 없고 내용을 받는 서버도 없습니다. 스토어 정보, 웹사이트, 개인정보 처리방침, 이용 약관은 2026년 12월 26일에 확인했습니다.",
    metaDescription: "Local AI Notes는 iPhone, iPad, Mac용 무료 노트 앱입니다. 개발자에 따르면 기기 내 모델로 의미 검색을 하고 내 노트를 바탕으로 답합니다. 요구 사항과 제한도 정리했습니다.",
    twitterDescription: "Local AI Notes는 iPhone, iPad, Mac용 무료 노트 앱입니다. 개발자에 따르면 기기 내 모델로 의미 검색을 하고 내 노트를 바탕으로 답합니다. 요구 사항과 제한도 정리했습니다.",
    audience: "Local AI Notes를 실행하는 데 무엇이 필요한지, 개인정보 처리방침상 무엇이 기기에 남는지, 출처가 확인하지 못한 제한과 주장이 무엇인지 알고 싶은 분.",
    readTime: "7분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Local AI Notes 리뷰",
    targetKeywords: [
      "local ai notes",
      "local ai notes 리뷰",
      "local ai notes 앱",
      "local-ai-notes.app",
      "local ai notes iphone",
      "local ai notes mac",
      "로컬 AI 노트 앱"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac"
    ],
    leadAnswerBlock: "**Local AI Notes는 iPhone, iPad, Mac용 무료 노트 앱입니다. 개발자에 따르면 기기에서 실행되는 모델로 노트를 의미로 찾고, 노트·문서·녹음을 바탕으로 질문에 답합니다.** iOS 26.2 또는 macOS 26이 필요합니다(버전 1.7, 2026년 12월 22일 업데이트).",
    quickAnswerTop: {
      ko: {
        question: "Local AI Notes를 쓰려면 무엇이 필요합니까?",
        answer: "개발자에 따르면 의미 검색과 내 노트 기반 답변을 기기에서 무료로 쓸 수 있습니다. iOS·iPadOS 26.2 또는 macOS 26이 필요하며 계정은 필요 없고 화면은 영어뿐입니다.",
        bullets: [
          "개발자에 따르면 App Store 무료 다운로드 한 번으로 iPhone, iPad, Mac을 모두 지원합니다.",
          "선택 사항인 스마트 모드 언어 모델은 약 0.8~5GB의 별도 다운로드입니다.",
          "개인정보 처리방침에 따르면 노트, 문서, 녹음은 기기에 남습니다.",
          "기기 간에 노트를 옮기려면 파일을 내보내고 가져와야 합니다."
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
        label: "Local AI Notes 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Local AI Notes란?",
        anchor: "what-is-local-ai-notes"
      },
      {
        label: "입수 방법",
        anchor: "get-it"
      },
      {
        label: "필요한 사양",
        anchor: "requirements"
      },
      {
        label: "Local AI Notes 시작하기",
        anchor: "setup"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "데이터 흐름과 개인정보 보호",
        anchor: "privacy"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "이런 분께 적합합니다",
        anchor: "who-should-use"
      },
      {
        label: "한계",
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
            text: "Local AI Notes는 개발자에 따르면 기기에서 실행되는 모델로 노트를 정리하고, 의미로 검색하고, 노트와 문서에 대한 질문에 답하는 무료 노트 앱입니다."
          },
          {
            type: "plain-terms",
            text: "글, 음성, PDF를 넣으면 앱이 분류하고 연결하며, 선택적으로 내려받는 언어 모델이 개발자에 따르면 더 자세한 답변과 요약을 작성합니다."
          }
        ],
        items: [
          "유지보수: App Store 정보상 버전 1.7이 2026년 12월 22일에 출시되었고 앱은 2026년 5월 5일에 처음 등장했습니다.",
          "요구 사항: iOS·iPadOS 26.2 또는 macOS 26이며 화면은 영어뿐입니다.",
          "스마트 모드: 선택 사항인 언어 모델(LFM2.5, 메모리 16GB 이상 Mac에서는 Qwen3 8B)을 Hugging Face에서 한 번 내려받습니다.",
          "개발자: 법적 고지(임프레숨)에 따르면 독일의 개인 개발자이며 앱은 비공개 소스입니다.",
          "근거: App Store 정보, 웹사이트, 개인정보 처리방침, 이용 약관, 법적 고지를 2026년 12월 26일에 확인했습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Local AI Notes를 설치, 실행, 측정하지 않았습니다. 개인정보, 속도, 품질에 관한 아래 설명은 개발자의 주장입니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Local AI Notes 설치 전에",
        content: "**Local AI Notes는 매우 최신 운영체제가 필요하고 기기 간 동기화가 없으므로, 노트를 옮기기 전에 두 가지를 확인하십시오.**",
        items: [
          "[iOS·iPadOS 26.2 또는 macOS 26](https://local-ai-notes.app)이 필요하며 화면은 영어뿐입니다. 개발자의 FAQ에 따르면 날짜, 알림, 클러스터 이름은 영어와 독일어에 맞춰져 있습니다.",
          "알려진 제한: [FAQ](https://local-ai-notes.app)에 따르면 iPhone과 Mac 사이에 노트가 동기화되지 않습니다. 파일(선택적으로 암호화)을 내보내 다른 기기에서 가져와야 합니다.",
          "주의: [개인정보 처리방침](https://local-ai-notes.app/privacy-policy)에 따르면 노트 잠금은 접근 보호일 뿐 별도의 암호화가 아니며, 제목은 목록, 알림, Spotlight에 계속 표시됩니다.",
          "라이선스: 앱은 비공개 소스이고 [이용 약관](https://local-ai-notes.app/terms-of-use)이 리버스 엔지니어링을 금지하므로, 기기 내 처리 주장은 코드로 확인할 수 없습니다. 약관은 또한 LFM2.5 모델이 일정 연매출 기준을 넘으면 Liquid AI의 라이선스가 필요하다고 밝힙니다.",
          "대안: 녹음에는 [Whisper Notes](/ko/power-local-llm/whisper-notes-review), 동기화되는 Markdown 노트에는 [Hillnote](/ko/power-local-llm/hillnote-review), 오픈 소스 데스크톱에는 [AI Notebook](/ko/power-local-llm/ai-notebook-review)."
        ],
        note: "2026년 12월 26일에 확인했습니다."
      },
      overview: {
        id: "what-is-local-ai-notes",
        title: "Local AI Notes란?",
        content: [
          "**Local AI Notes는 노트, 문서, 녹음, 캘린더, 목표를 다루는, 개인 명의로 게시된 앱으로, 개발자에 따르면 모든 것을 기기에서 처리합니다.** 웹사이트에 따르면 입력창 하나에 글이나 음성을 입력하면 앱이 노트, 알림, 일정, 질문 중 무엇인지 판단해 분류합니다. 노트는 의미에 따라 클러스터를 이루고, Assist 채팅은 내 자료에서 출처와 함께 답합니다.",
          "게시자는 개인 개발자이며 법적 고지에는 독일 주소가 적혀 있습니다. [웹사이트](https://local-ai-notes.app)와 [App Store 정보](https://apps.apple.com/us/app/local-ai-notes/id6761732368)는 같은 앱을 설명하며. App Store에는 무료로 표시되고 앱 내 구입은 표시되지 않으며, 웹사이트는 계정, 광고, 추적이 없다고 밝힙니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "입수 방법",
        content: [
          "**Local AI Notes는 App Store에서 무료로 내려받으며, 웹사이트에는 Mac App Store 링크가 따로 있습니다.**"
        ],
        columns: [
          "항목",
          "입수 방법"
        ],
        rows: [
          {
            "항목": "iPhone·iPad",
            "입수 방법": "[App Store 정보](https://apps.apple.com/us/app/local-ai-notes/id6761732368)"
          },
          {
            "항목": "Mac",
            "입수 방법": "[Mac App Store](https://apps.apple.com/app/local-ai-notes/id6761732368?platform=mac)"
          },
          {
            "항목": "웹사이트",
            "입수 방법": "[local-ai-notes.app](https://local-ai-notes.app)"
          },
          {
            "항목": "개인정보 처리방침",
            "입수 방법": "[local-ai-notes.app/privacy-policy](https://local-ai-notes.app/privacy-policy)"
          },
          {
            "항목": "약관 및 법적 고지",
            "입수 방법": "[이용 약관](https://local-ai-notes.app/terms-of-use) 및 [법적 고지](https://local-ai-notes.app/impressum)"
          }
        ],
        note: "검토한 버전: 1.7. App Store 조회에 따르면 2026년 12월 22일에 출시되었으며 확인 시점의 개발자 최신 업데이트입니다. App Store에는 약 288MB로 표시됩니다. 무료 외의 가격은 찾지 못했으며."
      },
      requirements: {
        id: "requirements",
        title: "필요한 사양",
        content: [
          "**출처에는 최소 운영체제와 모델 크기는 있지만 앱 자체의 최소 메모리는 나와 있지 않습니다.**"
        ],
        columns: [
          "항목",
          "출처의 설명"
        ],
        rows: [
          {
            "항목": "iPhone·iPad",
            "출처의 설명": "iOS·iPadOS 26.2 이상"
          },
          {
            "항목": "Mac",
            "출처의 설명": "macOS 26 이상"
          },
          {
            "항목": "화면 언어",
            "출처의 설명": "영어뿐"
          },
          {
            "항목": "콘텐츠 언어",
            "출처의 설명": "여러 언어. 날짜는 영어·독일어에 맞춰짐"
          },
          {
            "항목": "스마트 모드 다운로드",
            "출처의 설명": "약 0.8GB(LFM2.5 1.2B)~5GB(Qwen3 8B)"
          },
          {
            "항목": "Qwen3 8B",
            "출처의 설명": "메모리 16GB 이상 Mac"
          }
        ],
        note: "스마트 모드에 대한 iPhone 기종이나 최소 메모리는 공개되어 있지 않아, 사용 중인 기기에서의 속도는 알 수 없습니다."
      },
      setup: {
        id: "setup",
        title: "Local AI Notes 시작하기",
        numberedItems: [
          "iPhone·iPad는 App Store, Mac은 Mac App Store에서 무료 앱을 설치합니다.",
          "하나의 입력창에 쓰거나 말하거나 `/remind`, `/task`, `/cal`, `/goal` 같은 명령을 입력합니다.",
          "PDF, 텍스트, Markdown, RTF, 이미지를 라이브러리에 추가합니다. iPhone에서는 종이 스캔도 됩니다.",
          "선택: 스마트 모드를 켜고 언어 모델을 내려받거나 모델 파일을 직접 가져옵니다.",
          "선택: 자동 암호화 백업 폴더를 지정하고 비밀번호를 보관합니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        columns: [
          "모델",
          "용도",
          "다운로드",
          "라이선스"
        ],
        rows: [
          {
            "모델": "내장 MiniLM 임베딩 모델",
            "용도": "모든 기기의 클러스터, 검색, 분류",
            "다운로드": "앱에 포함",
            "라이선스": "여기서는 미표기"
          },
          {
            "모델": "LFM2.5 1.2B",
            "용도": "iPhone 스마트 모드 기본",
            "다운로드": "약 0.8 GB",
            "라이선스": "LFM Open License v1.0"
          },
          {
            "모델": "LFM2.5 2.6B",
            "용도": "Mac 스마트 모드 기본",
            "다운로드": "약 1.7 GB",
            "라이선스": "LFM Open License v1.0"
          },
          {
            "모델": "Qwen3 8B",
            "용도": "메모리 16GB 이상 Mac",
            "다운로드": "약 5 GB",
            "라이선스": "Apache 2.0"
          }
        ],
        note: "출처: 개발자 웹사이트. 앱은 llama.cpp로 모델을 실행합니다."
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        items: [
          "**내 자료에 질문.** `/ask`로 노트와 문서에 질문하면 답 아래에 출처가 표시됩니다.",
          "**회의 녹음.** 한 번 눌러 시작합니다. 개발자에 따르면 전사문이 생기고, 스마트 모드에서는 할 일과 결정 요약도 만듭니다. 녹음 대상에게 알리십시오.",
          "**하루 계획.** `/plan`은 일정 사이 빈 시간에 블록을 제안하며 확인한 것만 기록합니다.",
          "**의미 검색.** `/find`는 단어가 아니라 뜻을 찾습니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**아래 내용은 모두 개발자의 웹사이트 또는 App Store 설명에서 가져왔습니다.**"
        ],
        items: [
          "**입력.** 글이나 음성으로 입력하며 /remind, /cal, /task, /goal 같은 명령을 쓸 수 있습니다. 한 번의 음성 입력을 여러 항목으로 나눌 수도 있습니다.",
          "**라이브러리.** PDF, 텍스트, Markdown, RTF, 이미지(iPhone·iPad에서는 카메라 스캔 포함)를 기기에서 읽어 폴더에 정리합니다.",
          "**검색과 답변.** 의미로 검색하고, Assist 채팅이 노트, 문서, 녹취록에서 출처와 함께 답합니다.",
          "**녹음.** Apple의 기기 내 음성 엔진으로 긴 녹음을 전사하고 요약, 단계, 결정 사항을 만듭니다. 개발자는 녹음 대상자에게 알릴 것을 요청합니다.",
          "**캘린더와 목표.** 알림과 일정이 있는 아젠다, 빈 시간에 할 일을 배치하는 /plan 명령, 단계별 목표를 제공합니다.",
          "**스마트 모드.** 내려받는 선택형 언어 모델로 더 자세한 답변, 초안, 요약을 작성합니다. 개발자에 따르면 핵심 기능은 이것 없이도 작동합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보 보호",
        content: [
          "**개인정보 처리방침에 따르면 노트, 문서, 녹음, 녹취록, 채팅은 기기에 남으며 개발자는 이를 받는 서버를 운영하지 않습니다.** 2026년 12월 22일에 갱신된 이 방침은 계정, 분석·충돌 보고 SDK, 광고가 없다고 밝힙니다.",
          "다만 방침이 나열한 경우에는 데이터가 기기 밖으로 나갈 수 있습니다. 스마트 모드 다운로드(Hugging Face가 IP 주소와 앱 버전을 확인), Apple의 음성 언어 팩, 직접 만들고 캘린더 제공업체가 동기화하는 일정, Siri, 선택한 iCloud Drive 백업, 공유하는 내보내기 파일이 그 경우입니다. 개발자는 사용자가 분석 데이터를 공유할 때만 Apple로부터 충돌 보고서를 받습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 개발자의 설명이며 감사 결과가 아닙니다. 앱은 비공개 소스입니다."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**동기화를 기대함.** FAQ에 따르면 기기마다 노트를 따로 보관합니다. 내보내기 파일로 옮기십시오.",
          "**백업 비밀번호를 잃어버림.** 웹사이트에 따르면 잃어버린 비밀번호는 복구할 수 없습니다.",
          "**잠근 노트가 따로 암호화된다고 생각함.** 개발자에 따르면 제목은 목록, 알림, Spotlight에 계속 보이므로 기기 암호를 설정하십시오.",
          "**스마트 모드 없이 문장형 답을 기대함.** 모델이 없으면 일치하는 구절을 그대로 보여 줍니다.",
          "**녹음 버튼이 없음.** 녹음은 Apple 기기 내 음성 엔진이 지원하는 언어가 필요합니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합합니다",
        items: [
          "**iOS 26.2 또는 macOS 26의 최신 iPhone·iPad·Mac 사용자**로, 기기에서 노트와 문서를 의미로 검색하려는 분.",
          "**계정 없는 무료 앱을 선호하고** 영어 화면을 받아들일 수 있는 분.",
          "**강의나 회의를 녹음하는 분**으로, 녹음이 허용되는 곳에서 Apple의 기기 내 엔진으로 전사하려는 분."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "한계",
        items: [
          "**기기 내 처리 주장.** 앱이 비공개 소스여서 코드로 확인할 수 없습니다.",
          "**품질과 속도.** 개발자는 벤치마크를 공개하지 않았고 답변 품질은 내려받는 모델에 달려 있습니다.",
          "**메모리 요구량.** iPhone용 최소 사양은 제시되어 있지 않습니다.",
          "**지속성.** 2026년 5월 5일에 처음 출시되었으며 개인 명의로 게시되어 있습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격/라이선스",
          "핵심 차이"
        ],
        rows: [
          {
            "앱": "[Whisper Notes](/ko/power-local-llm/whisper-notes-review)",
            "플랫폼": "iPhone, iPad, Mac",
            "가격/라이선스": "유료/비공개 소스",
            "핵심 차이": "노트 라이브러리보다 기기 내 전사에 초점"
          },
          {
            "앱": "[Hillnote](/ko/power-local-llm/hillnote-review)",
            "플랫폼": "Mac, Windows, iPhone, Android",
            "가격/라이선스": "프리미엄/독점",
            "핵심 차이": "동기화 옵션과 선택형 클라우드 모델을 갖춘 Markdown 파일"
          },
          {
            "앱": "[AI Notebook](/ko/power-local-llm/ai-notebook-review)",
            "플랫폼": "Mac, Windows",
            "가격/라이선스": "무료/MIT",
            "핵심 차이": "Ollama와 함께 쓰는 오픈 소스 데스크톱 노트북"
          },
          {
            "앱": "[KnowNote](/ko/power-local-llm/knownote-review)",
            "플랫폼": "Mac(Apple Silicon)",
            "가격/라이선스": "무료/GPL 3.0",
            "핵심 차이": "로컬 또는 클라우드 채팅을 쓰는 오픈 소스 데스크톱 노트 앱"
          }
        ],
        note: "경쟁 앱 정보는 자주 바뀌므로 각 앱의 목록에서 현재 가격, 라이선스, 플랫폼을 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Local AI Notes는 무료입니까?",
            a: "App Store에는 무료로 표시되고 웹사이트는 계정과 광고가 없다고 밝힙니다. App Store 조회에서는 앱 내 구입이 보이지 않았습니다(2026년 12월 26일 확인)."
          },
          {
            q: "Local AI Notes는 오프라인에서 작동합니까?",
            a: "개발자의 FAQ에 따르면 그렇습니다. 앱은 선택형 스마트 모드 다운로드 때만 인터넷에 연결되며, 시스템이 Apple의 음성 언어 팩을 한 번 받을 수 있습니다."
          },
          {
            q: "iPhone과 Mac 사이에서 노트를 동기화할 수 있습니까?",
            a: "아니요. FAQ에 따르면 각 기기가 자체 노트를 보관하며, 옮기려면 파일을 내보내 다른 기기에서 가져와야 합니다."
          },
          {
            q: "Local AI Notes는 누가 만듭니까?",
            a: "법적 고지에는 독일에 주소를 둔 개인 개발자가 적혀 있고, 개인정보 처리방침의 책임자도 같은 사람입니다."
          },
          {
            q: "Local AI Notes의 최신 버전은 무엇입니까?",
            a: "[App Store 조회](https://itunes.apple.com/lookup?id=6761732368)에 따르면 버전 1.7이며 2026년 12월 22일에 출시되었습니다. 2026년 12월 26일에 확인했습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Local AI Notes는 개발자에 따르면 노트, 문서, 녹음을 기기에 두고 선택형 언어 모델도 제공하는, 업데이트가 활발한 무료 노트 앱입니다. 반면 iOS 26.2 또는 macOS 26이 필요하고, 화면은 영어뿐이며, 기기 간 동기화가 없고, 비공개 소스입니다. 먼저 운영체제 버전을 확인하고, 민감하지 않은 노트로 시험해 보십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Local AI Notes 웹사이트](https://local-ai-notes.app) — 기능, FAQ, 모델. 2026년 12월 26일 확인.",
          "[App Store 정보](https://apps.apple.com/us/app/local-ai-notes/id6761732368) — 설명과 플랫폼.",
          "[App Store 조회](https://itunes.apple.com/lookup?id=6761732368) — 버전 1.7과 2026년 12월 22일 출시.",
          "[개인정보 처리방침](https://local-ai-notes.app/privacy-policy) — 2026년 12월 22일 갱신.",
          "[이용 약관](https://local-ai-notes.app/terms-of-use) — 라이선스, 녹음 안내, 모델 라이선스.",
          "[법적 고지](https://local-ai-notes.app/impressum) — 개발자와 주소."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Whisper Notes 리뷰](/ko/power-local-llm/whisper-notes-review) — iPhone과 Mac용 기기 내 전사 앱.",
          "[Hillnote 리뷰](/ko/power-local-llm/hillnote-review) — 기기 내 AI를 갖춘 로컬 우선 Markdown 노트.",
          "[AI Notebook 리뷰](/ko/power-local-llm/ai-notebook-review) — Mac과 Windows용 오픈 소스 노트북.",
          "[KnowNote 리뷰](/ko/power-local-llm/knownote-review) — 오픈 소스 데스크톱 노트 앱."
        ]
      }
    }
  }
}
