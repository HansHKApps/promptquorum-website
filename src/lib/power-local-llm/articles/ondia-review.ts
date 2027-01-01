// Ondia Review: free offline speech-to-text app for iPhone and iPad whose free plan covers only the first 3 minutes of each recording (FeatureAppPost)
// Slug: ondia-review
// Companion to: whisper-notes-review, aiko-review, macwhisper-review
// Sources (all read 2026-12-26, no hands-on testing): App Store listing id6827977930 and the iTunes lookup API (version 1.0.2, currentVersionReleaseDate 2026-12-13, first release 2026-11-09, free, iOS 18.0+, 14.3 MB, 4+),
// getondia.com (home incl. pricing and FAQ, privacy policy and terms effective 2026-10-28, support; robots.txt allows all; a Spanish site exists at /es/). Seller NORVANI HOLDINGS LLC; no address or country in the policy or terms, no imprint: no HQ flag.
// Pro prices ($3.99 month, $17.99 year, $34.99 once) are vendor-billed in USD via Apple: canonical fallback note kept in de/fr/es/ja/pt/ko, no local-currency figures.
// geo-translation: APPLIED (8 locales). ja/ko local example: the JP and KR App Stores show the app as free (無料 / 무료) and list Japanese and Korean among the app languages; the site names both among transcription languages. es links use the maker's Spanish site.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://getondia.com/",
    nugget: {
      angle: "on-device transcripts with named speakers",
      fact: "Per the maker, Ondia runs Whisper Large V3 Turbo on the iPhone or iPad in about 100 languages and separates the voices on the device with editable speaker names.",
      sourceUrl: "https://getondia.com/",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-26",
    dateModified: "2026-12-26",
    next_refresh_due: "2027-06-26",
    theme: "Voice, Speech & Multimodal",
    title: "Ondia Review: Offline Transcripts With Speaker Names",
    seoTitle: "Ondia Review: Offline Transcripts With Speaker Names",
    intro: "Ondia is a free iPhone and iPad app that, per its maker, transcribes speech on the device with Whisper Large V3 Turbo. This review is based on its App Store listing, website, privacy policy and terms.",
    metaDescription: "Ondia review: offline speech-to-text for iPhone and iPad with Whisper on the device and named speakers, about 100 languages. Setup, Pro prices and limits.",
    twitterDescription: "Ondia review: offline speech-to-text for iPhone and iPad with Whisper on the device and named speakers, about 100 languages. Setup, Pro prices and limits.",
    audience: "iPhone and iPad owners who want to know what Ondia’s free plan includes, what Pro adds, what it needs, what data its policy says leaves the device, and which claims the sources leave unconfirmed.",
    readTime: "7 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Ondia review",
    targetKeywords: [
      "ondia review",
      "ondia app",
      "ondia speech to text offline",
      "ondia whisper",
      "ondia iphone transcription",
      "ondia pro price",
      "ondia privacy",
      "ondia norvani"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Apple Watch"
    ],
    leadAnswerBlock: "**Ondia turns meetings and lectures into text with named speakers right on your iPhone or iPad, using Whisper Large V3 Turbo in about 100 languages, and per its maker nothing is uploaded.** The first 3 minutes of every recording are free; longer recordings, every export format and summaries need Ondia Pro.",
    quickAnswerTop: {
      en: {
        question: "Is Ondia free and really offline?",
        answer: "Per its maker, it is free to install and works offline after a one-time speech-model download from Hugging Face, but the free plan transcribes only the first 3 minutes of each recording. Longer recordings, every export format, batch export and summaries need Ondia Pro. Its strength, per the maker: it names who said what, on the device.",
        bullets: [
          "The maker lists Pro at $3.99 a month, $17.99 a year or $34.99 once, in US dollars.",
          "It needs iOS 18 or later and works best on iPhone 13 or newer, per the maker.",
          "Summaries need a device with Apple Intelligence and are part of Pro.",
          "There is no account, and the maker says it runs no server that receives your recordings."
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
        label: "Before You Install Ondia",
        anchor: "before-you-install"
      },
      {
        label: "What Is Ondia?",
        anchor: "what-is-ondia"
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
        label: "How to Set Up Ondia",
        anchor: "setup"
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
        label: "Who Should Choose Something Else",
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
            text: "Ondia is a free iPhone and iPad app that, per its maker, transcribes speech on the device in about 100 languages, with the first 3 minutes of each recording free."
          },
          {
            type: "plain-terms",
            text: "You install the app, download the speech model once, and record or import audio; according to the maker, nothing is uploaded, and Pro unlocks longer recordings, more exports and summaries."
          }
        ],
        items: [
          "Maintenance: App Store version 1.0.2 is dated 13 December 2026; the app was first released on 9 November 2026.",
          "Free plan: the first 3 minutes of every recording, with speaker labels, playback and editing and plain-text export, per the maker’s pricing section.",
          "Pro: unlimited length, every export format, batch export and summaries; $3.99 a month, $17.99 a year or $34.99 once, per the maker.",
          "Network: a one-time model download from Hugging Face, and purchases handled by Apple, per the privacy policy."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested: PromptQuorum has not run Ondia. Privacy, offline and accuracy statements on this page are the maker’s own."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Ondia",
        content: "**Ondia is free to install; check the Pro prices before you plan to transcribe a meeting or lecture.**",
        items: [
          "Free plan: the [terms](https://getondia.com/terms) and [pricing section](https://getondia.com/#pricing) say it transcribes the first 3 minutes of every recording; Pro is a monthly, yearly or lifetime purchase.",
          "Device: the [App Store listing](https://apps.apple.com/us/app/ondia-speech-to-text-offline/id6827977930) requires iOS 18.0 or later, and the [support page](https://getondia.com/support) says it works best on iPhone 13 or newer.",
          "Be careful: the [terms](https://getondia.com/terms) say transcripts, speaker labels and summaries may not be accurate, and that you must record other people only where the law allows and with consent where required. This review is not legal advice.",
          "Alternatives: [Whisper Notes](/power-local-llm/whisper-notes-review), [Aiko](/power-local-llm/aiko-review) or [MacWhisper](/power-local-llm/macwhisper-review)."
        ],
        note: "Read on 1 January 2027."
      },
      overview: {
        id: "what-is-ondia",
        title: "What Is Ondia?",
        content: [
          "**Ondia is a voice recorder and transcriber that, per its maker, runs the Whisper Large V3 Turbo speech model on the iPhone or iPad instead of a cloud server.** The website lists speaker identification, word-by-word playback, custom vocabulary, folders, a calendar view, an Apple Watch app, widgets and a Live Activity while recording.",
          "It is sold on the [App Store](https://apps.apple.com/us/app/ondia-speech-to-text-offline/id6827977930) as “Ondia: Speech to Text Offline” by NORVANI HOLDINGS LLC and described on [getondia.com](https://getondia.com/). The site covers iPhone, iPad and Apple Watch; no Mac version is described there, so this review does not cover one."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Ondia is installed from the App Store; no other download is offered.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "iPhone and iPad",
            "How to get it": "[App Store listing](https://apps.apple.com/us/app/ondia-speech-to-text-offline/id6827977930)"
          },
          {
            Option: "Website",
            "How to get it": "[getondia.com](https://getondia.com/)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[getondia.com/privacy](https://getondia.com/privacy)"
          },
          {
            Option: "Terms of use",
            "How to get it": "[getondia.com/terms](https://getondia.com/terms)"
          },
          {
            Option: "Free plan",
            "How to get it": "First 3 minutes of every recording, no account"
          },
          {
            Option: "Ondia Pro",
            "How to get it": "$3.99 a month, $17.99 a year or $34.99 once, per the maker"
          }
        ],
        note: "Version reviewed: 1.0.2, dated 13 December 2026 per the App Store lookup, which is the latest upstream update at the time of checking; its release note only mentions a rating prompt. The app is 14.3 MB per the listing, plus the model download. The maker states prices in US dollars and says the App Store shows them in your currency; subscriptions renew automatically until cancelled in iOS Settings."
      },
      requirements: {
        id: "requirements",
        title: "What You Need",
        content: [
          "**Ondia needs iOS 18.0 or later and, per the maker, works best on iPhone 13 or newer.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Operating system",
            "What the sources say": "iOS 18.0 or later on iPhone and iPad"
          },
          {
            Item: "Speech model",
            "What the sources say": "Whisper Large V3 Turbo, downloaded once from Hugging Face"
          },
          {
            Item: "Device",
            "What the sources say": "iPhone 13 or newer recommended; an Apple Watch app starts recordings from the wrist"
          },
          {
            Item: "Summaries",
            "What the sources say": "Need an Apple Intelligence-capable device and Ondia Pro"
          },
          {
            Item: "Storage",
            "What the sources say": "The app (14.3 MB on the App Store) plus the model and your recordings"
          },
          {
            Item: "Languages",
            "What the sources say": "About 100 transcription languages per the maker, including Japanese and Korean; the website is in English and Spanish"
          }
        ],
        note: "No transcription speed, battery or accuracy figures are published, so performance on your device is unknown."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Ondia",
        content: [
          "**The order follows the maker’s site and support page.**"
        ],
        numberedItems: [
          "Install Ondia from the [App Store](https://apps.apple.com/us/app/ondia-speech-to-text-offline/id6827977930) on an iPhone or iPad with iOS 18 or later.",
          "Open the app and download the speech model once, while you are online.",
          "Allow microphone access when you start your first recording.",
          "Record, or import an audio or video file from Files, Photos or another app’s share menu.",
          "Rename the speakers, then export the transcript; the free plan exports plain text."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        itemHeadings: true,
        columns: [
          "Task",
          "Model or service",
          "Where it runs"
        ],
        rows: [
          {
            Task: "Transcription",
            "Model or service": "Whisper Large V3 Turbo",
            "Where it runs": "On the iPhone or iPad"
          },
          {
            Task: "Speaker labels",
            "Model or service": "Built into the app",
            "Where it runs": "On the device"
          },
          {
            Task: "Summaries (Pro)",
            "Model or service": "Apple Intelligence",
            "Where it runs": "Supported devices"
          },
          {
            Task: "Model download",
            "Model or service": "Hugging Face, once",
            "Where it runs": "Needs a connection"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**These are the functions the listing and the maker’s website describe.**"
        ],
        items: [
          "**On-device transcription.** Whisper Large V3 Turbo, per the maker, in about 100 languages, after a one-time model download.",
          "**Speaker identification.** Per the maker, separates voices on the device, with editable speaker names that carry into exports.",
          "**Playback and editing.** Text highlighted word by word during playback, editing in place, custom vocabulary and find and replace across notes.",
          "**Import and export.** Record or import audio and video, including from the share menu; export to TXT, SRT, VTT, Markdown, PDF, Word and audio, with the free plan limited to plain text.",
          "**Summaries.** Overview, key points and action items through Apple Intelligence on supported devices, included in Pro.",
          "**Apple Watch, widgets and Live Activity.** Start a recording from the wrist, the Home Screen, the Lock Screen or Control Center."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Meeting notes.** Record the meeting, rename Speaker 1 to the real name and export the text.",
          "**Lecture.** Add names and technical terms to the custom vocabulary before you record.",
          "**Subtitles.** Import a video and export SRT or VTT (Pro).",
          "**From the wrist.** Start a recording with the Apple Watch app when the phone is in your bag."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Expecting the free plan to cover a whole meeting.** It transcribes the first 3 minutes of each recording.",
          "**Recording others without asking.** The terms say to record other people only where the law allows and with consent where required; this is not legal advice.",
          "**Going offline before the model is downloaded.** Download it once first.",
          "**Trusting the transcript unchecked.** The terms say transcripts, speaker labels and summaries may be inaccurate.",
          "**Deleting the app to end a subscription.** Subscriptions are cancelled in iOS Settings, per the support page."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Per its privacy policy, effective 28 October 2026, Ondia has no account, collects no personal data, uses no analytics or advertising, and runs no servers that receive your content.** The maker says recordings, transcripts, summaries, folders and vocabulary are stored only on the device and that it cannot access them.",
          "What does leave the device, per the same policy: the speech models are downloaded from Hugging Face, which can see your device’s IP address, and purchases are processed by Apple. The policy says the microphone is used only when you start a recording."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker’s statements, not audit results."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**iPhone and iPad owners who want private transcription** of short voice notes and are fine with the 3-minute free limit per recording.",
          "**People who need long meetings or lectures transcribed** and are willing to pay for Pro, monthly, yearly or once.",
          "**Journalists and students** who want speaker names, subtitles export and Apple Watch recording, per the maker’s feature list."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Who Should Choose Something Else",
        items: [
          "**Mac, Windows or Android users.** The maker’s site covers iPhone, iPad and Apple Watch.",
          "**People who need long recordings free of charge.** The free plan covers the first 3 minutes of each one.",
          "**Anyone who requires open source.** Ondia is closed source."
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
            "Key difference": "Offline speech-to-text for iPhone, iPad and Apple-silicon Mac, with speaker labels and no cloud"
          },
          {
            App: "[Aiko](/power-local-llm/aiko-review)",
            Platforms: "iPhone, iPad, Mac",
            "Price / license": "Paid / closed source",
            "Key difference": "On-device Whisper transcription with a one-time price and Shortcuts support"
          },
          {
            App: "[MacWhisper](/power-local-llm/macwhisper-review)",
            Platforms: "Mac, iPhone, iPad",
            "Price / license": "Free tier / proprietary",
            "Key difference": "Local Whisper and Parakeet transcription, with an iPhone and iPad edition"
          }
        ],
        note: "Competitor details change often; confirm each app’s current price, license and platforms on its own listing."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does Ondia work offline?",
            a: "Per the maker, yes after the speech model is downloaded once; transcription then runs on the device without a connection."
          },
          {
            q: "Is my audio uploaded anywhere?",
            a: "Per its privacy policy, no: recordings and transcripts stay on the device and the maker runs no server that receives them. The only download named is the speech model from Hugging Face."
          },
          {
            q: "Is Ondia free?",
            a: "Free to install on the US App Store. The free plan transcribes the first 3 minutes of every recording; Ondia Pro removes the limit at $3.99 a month, $17.99 a year or $34.99 once, per the maker."
          },
          {
            q: "What does Ondia need?",
            a: "iOS 18.0 or later per the App Store listing, and per the maker an iPhone 13 or newer for best results. Summaries also need Apple Intelligence."
          },
          {
            q: "What is the latest version of Ondia?",
            a: "The App Store lists version 1.0.2, dated 13 December 2026. Checked on 1 January 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Ondia is a good fit for iPhone and iPad owners who want transcripts with named speakers made on the device, in about 100 languages and without an account. The first 3 minutes of each recording are free; longer recordings, most exports and summaries need Pro. Try a short recording first, and check the transcript before you rely on it."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Ondia on the App Store](https://apps.apple.com/us/app/ondia-speech-to-text-offline/id6827977930) — version 1.0.2, price, requirements and release note, checked 1 January 2027.",
          "[Ondia website](https://getondia.com/) — features, privacy section, pricing and FAQ, checked 1 January 2027.",
          "[Ondia privacy policy](https://getondia.com/privacy) — effective 28 October 2026.",
          "[Ondia terms of use](https://getondia.com/terms) — effective 28 October 2026.",
          "[Ondia support page](https://getondia.com/support) — device requirements and common questions."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Whisper Notes Review](/power-local-llm/whisper-notes-review) — offline speech-to-text for iPhone, iPad and Mac.",
          "[Aiko Review](/power-local-llm/aiko-review) — on-device Whisper transcription for Apple devices.",
          "[MacWhisper Review](/power-local-llm/macwhisper-review) — local Whisper transcription for Mac, iPhone and iPad."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Ondia Review: Offline Transcripts With Speaker Names",
      description: "Ondia review: offline speech-to-text for iPhone and iPad with Whisper on the device and named speakers, about 100 languages. Setup, Pro prices and limits.",
      url: "https://www.promptquorum.com/power-local-llm/ondia-review",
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
        audienceType: "iPhone and iPad owners evaluating an offline speech-to-text app that uses a local model"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "Ondia",
          url: "https://getondia.com/",
          applicationCategory: "ProductivityApplication",
          operatingSystem: "iOS",
          softwareVersion: "1.0.2",
          offers: {
            "@type": "Offer",
            price: 0,
            priceCurrency: "USD"
          }
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/ondia-review"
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
          name: "Ondia Review",
          item: "https://www.promptquorum.com/power-local-llm/ondia-review"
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
    theme: "Voice, Speech & Multimodal",
    title: "Ondia Review: Offline-Transkripte mit Sprechernamen",
    seoTitle: "Ondia Review: Offline-Transkripte mit Sprechernamen",
    intro: "Ondia ist eine kostenlose iPhone- und iPad-App, die laut Hersteller Sprache auf dem Gerät mit Whisper Large V3 Turbo transkribiert. Diese Rezension beruht auf dem App-Store-Eintrag, der Website, der Datenschutzerklärung und den Bedingungen.",
    metaDescription: "Ondia Review: Offline-Sprache-zu-Text für iPhone und iPad mit Whisper auf dem Gerät und benannten Sprechern, rund 100 Sprachen. Einrichtung und Pro-Preise.",
    twitterDescription: "Ondia Review: Offline-Sprache-zu-Text für iPhone und iPad mit Whisper auf dem Gerät und benannten Sprechern, rund 100 Sprachen. Einrichtung und Pro-Preise.",
    audience: "iPhone- und iPad-Besitzer, die wissen wollen, was der Gratisplan von Ondia enthält, was Pro ergänzt, was die App braucht, welche Daten laut Richtlinie das Gerät verlassen und welche Aussagen die Quellen offenlassen.",
    readTime: "7 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Ondia Rezension",
    targetKeywords: [
      "ondia rezension",
      "ondia app",
      "ondia speech to text offline",
      "ondia whisper",
      "ondia iphone transkription",
      "ondia pro preis",
      "ondia datenschutz",
      "ondia norvani"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Apple Watch"
    ],
    leadAnswerBlock: "**Ondia macht aus Meetings und Vorlesungen Text mit benannten Sprechern, direkt auf iPhone oder iPad, mit Whisper Large V3 Turbo in rund 100 Sprachen, und laut Hersteller wird nichts hochgeladen.** Die ersten 3 Minuten jeder Aufnahme sind gratis; längere Aufnahmen, alle Exportformate und Zusammenfassungen brauchen Ondia Pro.",
    quickAnswerTop: {
      de: {
        question: "Ist Ondia kostenlos und wirklich offline?",
        answer: "Laut Hersteller ist die App kostenlos installierbar und arbeitet nach einem einmaligen Download des Sprachmodells von Hugging Face offline, doch der Gratisplan transkribiert nur die ersten 3 Minuten jeder Aufnahme. Längere Aufnahmen, alle Exportformate, Stapelexport und Zusammenfassungen brauchen Ondia Pro. Die Stärke laut Hersteller: Die App benennt auf dem Gerät, wer was gesagt hat.",
        bullets: [
          "Der Hersteller nennt Pro mit 3,99 $ im Monat, 17,99 $ im Jahr oder 34,99 $ einmalig, in US-Dollar.",
          "Laut Hersteller braucht die App iOS 18 oder neuer und läuft am besten auf dem iPhone 13 oder neuer.",
          "Zusammenfassungen brauchen ein Gerät mit Apple Intelligence und gehören zu Pro.",
          "Es gibt kein Konto, und der Hersteller sagt, er betreibe keinen Server, der Ihre Aufnahmen empfängt."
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
        label: "Vor der Installation von Ondia",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Ondia?",
        anchor: "what-is-ondia"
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
        label: "Ondia einrichten",
        anchor: "setup"
      },
      {
        label: "Lokale Modellunterstützung",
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
        label: "Wer besser etwas anderes wählt",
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
            text: "Ondia ist eine kostenlose iPhone- und iPad-App, die laut Hersteller Sprache auf dem Gerät in etwa 100 Sprachen transkribiert, wobei die ersten 3 Minuten jeder Aufnahme gratis sind."
          },
          {
            type: "plain-terms",
            text: "Sie installieren die App, laden das Sprachmodell einmal herunter und nehmen Audio auf oder importieren es; laut Hersteller wird nichts hochgeladen, und Pro schaltet längere Aufnahmen, mehr Exporte und Zusammenfassungen frei."
          }
        ],
        items: [
          "Pflege: Die App-Store-Version 1.0.2 ist auf den 13. Dezember 2026 datiert; die App erschien erstmals am 9. November 2026.",
          "Gratisplan: die ersten 3 Minuten jeder Aufnahme, mit Sprecherlabels, Wiedergabe, Bearbeitung und Klartext-Export, laut Preisabschnitt des Herstellers.",
          "Pro: unbegrenzte Länge, alle Exportformate, Stapelexport und Zusammenfassungen; 3,99 $ im Monat, 17,99 $ im Jahr oder 34,99 $ einmalig, laut Hersteller.",
          "Netzwerk: ein einmaliger Modell-Download von Hugging Face und Käufe über Apple, laut Datenschutzerklärung."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst ausprobiert: PromptQuorum hat Ondia nicht ausgeführt. Aussagen zu Datenschutz, Offline-Betrieb und Genauigkeit stammen vom Hersteller."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Ondia",
        content: "**Ondia ist kostenlos installierbar; prüfen Sie die Pro-Preise, bevor Sie ein Meeting oder eine Vorlesung transkribieren wollen.**",
        items: [
          "Gratisplan: Laut [Bedingungen](https://getondia.com/terms) und [Preisabschnitt](https://getondia.com/#pricing) transkribiert er die ersten 3 Minuten jeder Aufnahme; Pro gibt es als Monats-, Jahres- oder Lebenszeitkauf.",
          "Gerät: Der [App-Store-Eintrag](https://apps.apple.com/de/app/ondia-speech-to-text-offline/id6827977930) verlangt iOS 18.0 oder neuer, und laut [Support-Seite](https://getondia.com/support) läuft die App am besten ab iPhone 13.",
          "Vorsicht: Laut [Bedingungen](https://getondia.com/terms) können Transkripte, Sprecherlabels und Zusammenfassungen ungenau sein, und Aufnahmen anderer Personen sind nur zulässig, wo das Recht es erlaubt und, wo nötig, mit Einwilligung. Diese Rezension ist keine Rechtsberatung.",
          "Alternativen: [Whisper Notes](/de/power-local-llm/whisper-notes-review), [Aiko](/de/power-local-llm/aiko-review) oder [MacWhisper](/de/power-local-llm/macwhisper-review)."
        ],
        note: "Gelesen am 1. Januar 2027."
      },
      overview: {
        id: "what-is-ondia",
        title: "Was ist Ondia?",
        content: [
          "**Ondia ist ein Sprachrekorder und Transkribierer, der laut Hersteller das Sprachmodell Whisper Large V3 Turbo auf dem iPhone oder iPad statt auf einem Cloud-Server ausführt.** Die Website nennt Sprechererkennung, Wiedergabe Wort für Wort, eigenes Vokabular, Ordner, eine Kalenderansicht, eine Apple-Watch-App, Widgets und eine Live-Aktivität während der Aufnahme.",
          "Sie wird im [App Store](https://apps.apple.com/de/app/ondia-speech-to-text-offline/id6827977930) als „Ondia: Speech to Text Offline“ von NORVANI HOLDINGS LLC verkauft und auf [getondia.com](https://getondia.com/) beschrieben. Die Seite behandelt iPhone, iPad und Apple Watch; eine Mac-Version wird dort nicht beschrieben, daher deckt diese Rezension keine ab."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Ondia wird über den App Store installiert; einen anderen Download gibt es nicht.**"
        ],
        columns: [
          "Möglichkeit",
          "So bekommen Sie sie"
        ],
        rows: [
          {
            "Möglichkeit": "iPhone und iPad",
            "So bekommen Sie sie": "[App-Store-Eintrag](https://apps.apple.com/de/app/ondia-speech-to-text-offline/id6827977930)"
          },
          {
            "Möglichkeit": "Website",
            "So bekommen Sie sie": "[getondia.com](https://getondia.com/)"
          },
          {
            "Möglichkeit": "Datenschutzerklärung",
            "So bekommen Sie sie": "[getondia.com/privacy](https://getondia.com/privacy)"
          },
          {
            "Möglichkeit": "Nutzungsbedingungen",
            "So bekommen Sie sie": "[getondia.com/terms](https://getondia.com/terms)"
          },
          {
            "Möglichkeit": "Gratisplan",
            "So bekommen Sie sie": "Die ersten 3 Minuten jeder Aufnahme, ohne Konto"
          },
          {
            "Möglichkeit": "Ondia Pro",
            "So bekommen Sie sie": "3,99 $ im Monat, 17,99 $ im Jahr oder 34,99 $ einmalig, laut Hersteller"
          }
        ],
        note: "Geprüfte Version: 1.0.2, laut App-Store-Abfrage vom 13. Dezember 2026; das ist das neueste Upstream-Update zum Prüfzeitpunkt, und die Versionsnotiz erwähnt nur eine Bewertungsabfrage. Die App umfasst laut Eintrag 14,3 MB, dazu kommt der Modell-Download. Der Hersteller nennt Preise in US-Dollar und sagt, der App Store zeige sie in Ihrer Währung; Abos verlängern sich automatisch, bis sie in den iOS-Einstellungen gekündigt werden. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      requirements: {
        id: "requirements",
        title: "Das brauchen Sie",
        content: [
          "**Ondia braucht iOS 18.0 oder neuer und läuft laut Hersteller am besten auf dem iPhone 13 oder neuer.**"
        ],
        columns: [
          "Punkt",
          "Was die Quellen sagen"
        ],
        rows: [
          {
            Punkt: "Betriebssystem",
            "Was die Quellen sagen": "iOS 18.0 oder neuer auf iPhone und iPad"
          },
          {
            Punkt: "Sprachmodell",
            "Was die Quellen sagen": "Whisper Large V3 Turbo, einmal von Hugging Face geladen"
          },
          {
            Punkt: "Gerät",
            "Was die Quellen sagen": "iPhone 13 oder neuer empfohlen; eine Apple-Watch-App startet Aufnahmen vom Handgelenk"
          },
          {
            Punkt: "Zusammenfassungen",
            "Was die Quellen sagen": "Brauchen ein Gerät mit Apple Intelligence und Ondia Pro"
          },
          {
            Punkt: "Speicherplatz",
            "Was die Quellen sagen": "Die App (14,3 MB im App Store) plus Modell und Ihre Aufnahmen"
          },
          {
            Punkt: "Sprachen",
            "Was die Quellen sagen": "Laut Hersteller etwa 100 Transkriptionssprachen, darunter Japanisch und Koreanisch; die Website ist auf Englisch und Spanisch"
          }
        ],
        note: "Zu Transkriptionsgeschwindigkeit, Akku oder Genauigkeit werden keine Werte veröffentlicht, daher ist die Leistung auf Ihrem Gerät unbekannt."
      },
      setup: {
        id: "setup",
        title: "Ondia einrichten",
        content: [
          "**Die Reihenfolge folgt der Website und der Support-Seite des Herstellers.**"
        ],
        numberedItems: [
          "Ondia aus dem [App Store](https://apps.apple.com/de/app/ondia-speech-to-text-offline/id6827977930) auf einem iPhone oder iPad mit iOS 18 oder neuer installieren.",
          "Die App öffnen und das Sprachmodell einmal herunterladen, solange Sie online sind.",
          "Beim ersten Aufnehmen den Mikrofonzugriff erlauben.",
          "Aufnehmen oder eine Audio- bzw. Videodatei aus Dateien, Fotos oder dem Teilen-Menü einer anderen App importieren.",
          "Sprecher umbenennen und das Transkript exportieren; der Gratisplan exportiert reinen Text."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modellunterstützung",
        itemHeadings: true,
        columns: [
          "Aufgabe",
          "Modell oder Dienst",
          "Wo es läuft"
        ],
        rows: [
          {
            Aufgabe: "Transkription",
            "Modell oder Dienst": "Whisper Large V3 Turbo",
            "Wo es läuft": "Auf iPhone oder iPad"
          },
          {
            Aufgabe: "Sprecherlabels",
            "Modell oder Dienst": "In der App eingebaut",
            "Wo es läuft": "Auf dem Gerät"
          },
          {
            Aufgabe: "Zusammenfassungen (Pro)",
            "Modell oder Dienst": "Apple Intelligence",
            "Wo es läuft": "Unterstützte Geräte"
          },
          {
            Aufgabe: "Modell-Download",
            "Modell oder Dienst": "Einmal von Hugging Face",
            "Wo es läuft": "Braucht Verbindung"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Diese Funktionen beschreiben der Store-Eintrag und die Website des Herstellers.**"
        ],
        items: [
          "**Transkription auf dem Gerät.** Whisper Large V3 Turbo, laut Hersteller in etwa 100 Sprachen, nach einem einmaligen Modell-Download.",
          "**Sprechererkennung.** Laut Hersteller trennt die App Stimmen auf dem Gerät, mit bearbeitbaren Sprechernamen, die in Exporte übernommen werden.",
          "**Wiedergabe und Bearbeitung.** Text wird bei der Wiedergabe Wort für Wort hervorgehoben; Bearbeitung an Ort und Stelle, eigenes Vokabular sowie Suchen und Ersetzen über alle Notizen.",
          "**Import und Export.** Audio und Video aufnehmen oder importieren, auch über das Teilen-Menü; Export als TXT, SRT, VTT, Markdown, PDF, Word und Audio, wobei der Gratisplan auf Klartext beschränkt ist.",
          "**Zusammenfassungen.** Überblick, Kernpunkte und Aufgaben über Apple Intelligence auf unterstützten Geräten, in Pro enthalten.",
          "**Apple Watch, Widgets und Live-Aktivität.** Aufnahme vom Handgelenk, vom Home-Bildschirm, vom Sperrbildschirm oder aus dem Kontrollzentrum starten."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Meeting-Notizen.** Besprechung aufnehmen, „Speaker 1“ in den echten Namen umbenennen und den Text exportieren.",
          "**Vorlesung.** Vor der Aufnahme Namen und Fachbegriffe ins eigene Vokabular eintragen.",
          "**Untertitel.** Ein Video importieren und als SRT oder VTT exportieren (Pro).",
          "**Vom Handgelenk.** Die Aufnahme mit der Apple-Watch-App starten, wenn das iPhone in der Tasche ist."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Vom Gratisplan ein ganzes Meeting erwarten.** Er transkribiert die ersten 3 Minuten jeder Aufnahme.",
          "**Andere ohne Nachfrage aufnehmen.** Laut Bedingungen nur, wo das Recht es erlaubt und, wo nötig, mit Einwilligung; keine Rechtsberatung.",
          "**Offline gehen, bevor das Modell geladen ist.** Laden Sie es zuerst einmal herunter.",
          "**Das Transkript ungeprüft übernehmen.** Laut Bedingungen können Transkripte, Sprecherlabels und Zusammenfassungen ungenau sein.",
          "**Die App löschen, um ein Abo zu beenden.** Laut Support-Seite wird in den iOS-Einstellungen gekündigt."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Datenschutzerklärung, gültig ab 28. Oktober 2026, hat Ondia kein Konto, erhebt keine personenbezogenen Daten, nutzt weder Analyse noch Werbung und betreibt keine Server, die Ihre Inhalte empfangen.** Der Hersteller sagt, Aufnahmen, Transkripte, Zusammenfassungen, Ordner und Vokabular würden nur auf dem Gerät gespeichert, und er könne nicht darauf zugreifen.",
          "Was laut derselben Erklärung das Gerät verlässt: Die Sprachmodelle werden von Hugging Face geladen, das die IP-Adresse Ihres Geräts sehen kann, und Käufe werden von Apple abgewickelt. Laut Erklärung wird das Mikrofon nur genutzt, wenn Sie eine Aufnahme starten."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Aussagen des Herstellers, keine Prüfergebnisse."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich die App eignet",
        items: [
          "**iPhone- und iPad-Besitzer, die private Transkription** kurzer Sprachnotizen wollen und mit der Gratisgrenze von 3 Minuten je Aufnahme leben können.",
          "**Menschen, die lange Meetings oder Vorlesungen transkribieren müssen** und bereit sind, für Pro zu zahlen, monatlich, jährlich oder einmalig.",
          "**Journalisten und Studierende**, die laut Funktionsliste des Herstellers Sprechernamen, Untertitel-Export und Aufnahme per Apple Watch wollen."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Wer besser etwas anderes wählt",
        items: [
          "**Mac-, Windows- oder Android-Nutzer.** Die Website des Herstellers behandelt iPhone, iPad und Apple Watch.",
          "**Wer lange Aufnahmen kostenlos braucht.** Der Gratisplan deckt die ersten 3 Minuten jeder Aufnahme ab.",
          "**Wer offenen Quellcode verlangt.** Ondia ist Closed Source."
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
            Hauptunterschied: "Offline-Sprache-zu-Text für iPhone, iPad und Mac mit Apple-Chip, mit Sprecherlabels und ohne Cloud"
          },
          {
            App: "[Aiko](/de/power-local-llm/aiko-review)",
            Plattformen: "iPhone, iPad, Mac",
            "Preis / Lizenz": "Kostenpflichtig / Closed Source",
            Hauptunterschied: "Whisper-Transkription auf dem Gerät mit Einmalpreis und Kurzbefehle-Unterstützung"
          },
          {
            App: "[MacWhisper](/de/power-local-llm/macwhisper-review)",
            Plattformen: "Mac, iPhone, iPad",
            "Preis / Lizenz": "Gratisstufe / proprietär",
            Hauptunterschied: "Lokale Whisper- und Parakeet-Transkription, mit iPhone- und iPad-Ausgabe"
          }
        ],
        note: "Wettbewerbsdaten ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen jeder App in ihrem eigenen Eintrag."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Funktioniert Ondia offline?",
            a: "Laut Hersteller ja, sobald das Sprachmodell einmal geladen ist; die Transkription läuft dann ohne Verbindung auf dem Gerät."
          },
          {
            q: "Wird mein Audio irgendwo hochgeladen?",
            a: "Laut Datenschutzerklärung nein: Aufnahmen und Transkripte bleiben auf dem Gerät, und der Hersteller betreibt keinen Server, der sie empfängt. Als einziger Download wird das Sprachmodell von Hugging Face genannt."
          },
          {
            q: "Ist Ondia kostenlos?",
            a: "Im deutschen App Store kostenlos installierbar („Gratis“). Der Gratisplan transkribiert die ersten 3 Minuten jeder Aufnahme; Ondia Pro hebt die Grenze auf, laut Hersteller für 3,99 $ im Monat, 17,99 $ im Jahr oder 34,99 $ einmalig."
          },
          {
            q: "Was braucht Ondia?",
            a: "Laut App-Store-Eintrag iOS 18.0 oder neuer und laut Hersteller ein iPhone 13 oder neuer für beste Ergebnisse. Zusammenfassungen brauchen außerdem Apple Intelligence."
          },
          {
            q: "Was ist die neueste Version von Ondia?",
            a: "Der App Store zeigt Version 1.0.2 vom 13. Dezember 2026. Geprüft am 1. Januar 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Ondia passt zu iPhone- und iPad-Besitzern, die Transkripte mit benannten Sprechern direkt auf dem Gerät wollen, in rund 100 Sprachen und ohne Konto. Die ersten 3 Minuten jeder Aufnahme sind gratis; längere Aufnahmen, die meisten Exporte und Zusammenfassungen brauchen Pro. Probieren Sie zuerst eine kurze Aufnahme und prüfen Sie das Transkript, bevor Sie sich darauf verlassen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Ondia im App Store](https://apps.apple.com/de/app/ondia-speech-to-text-offline/id6827977930) — Version 1.0.2, Preis, Voraussetzungen und Versionsnotiz, geprüft am 1. Januar 2027.",
          "[Ondia-Website](https://getondia.com/) — Funktionen, Datenschutzabschnitt, Preise und FAQ, geprüft am 1. Januar 2027.",
          "[Ondia-Datenschutzerklärung](https://getondia.com/privacy) — gültig ab 28. Oktober 2026.",
          "[Ondia-Nutzungsbedingungen](https://getondia.com/terms) — gültig ab 28. Oktober 2026.",
          "[Ondia-Support-Seite](https://getondia.com/support) — Geräteanforderungen und häufige Fragen."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Whisper Notes Review](/de/power-local-llm/whisper-notes-review) — Offline-Sprache-zu-Text für iPhone, iPad und Mac.",
          "[Aiko Review](/de/power-local-llm/aiko-review) — Whisper-Transkription auf dem Gerät für Apple-Geräte.",
          "[MacWhisper Review](/de/power-local-llm/macwhisper-review) — lokale Whisper-Transkription für Mac, iPhone und iPad."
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
    theme: "Voice, Speech & Multimodal",
    title: "Reseña de Ondia: transcripción offline con hablantes",
    seoTitle: "Reseña de Ondia: transcripción offline con hablantes",
    intro: "Ondia es una app gratuita para iPhone y iPad que, según su desarrollador, transcribe la voz en el dispositivo con Whisper Large V3 Turbo. Esta reseña se basa en su ficha de App Store, su web, su política de privacidad y sus términos.",
    metaDescription: "Reseña de Ondia: voz a texto sin conexión en iPhone y iPad con Whisper en el dispositivo y hablantes con nombre, unos 100 idiomas. Instalación y precios.",
    twitterDescription: "Reseña de Ondia: voz a texto sin conexión en iPhone y iPad con Whisper en el dispositivo y hablantes con nombre, unos 100 idiomas. Instalación y precios.",
    audience: "Personas con iPhone o iPad que quieren saber qué incluye el plan gratis de Ondia, qué añade Pro, qué necesita, qué datos salen del dispositivo según su política y qué afirmaciones dejan sin confirmar las fuentes.",
    readTime: "7 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análisis de Ondia",
    targetKeywords: [
      "ondia análisis",
      "ondia app",
      "ondia speech to text offline",
      "ondia whisper",
      "ondia transcripción iphone",
      "ondia pro precio",
      "ondia privacidad",
      "ondia norvani"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Apple Watch"
    ],
    leadAnswerBlock: "**Ondia convierte reuniones y clases en texto con hablantes identificados por nombre, en tu iPhone o iPad, con Whisper Large V3 Turbo en unos 100 idiomas, y según su desarrollador no se sube nada.** Los primeros 3 minutos de cada grabación son gratis; las grabaciones largas, todos los formatos de exportación y los resúmenes requieren Ondia Pro.",
    quickAnswerTop: {
      es: {
        question: "¿Ondia es gratis y funciona de verdad sin conexión?",
        answer: "Según el desarrollador, se instala gratis y funciona sin conexión tras una descarga única del modelo de voz desde Hugging Face, pero el plan gratis transcribe solo los primeros 3 minutos de cada grabación. Las grabaciones más largas, todos los formatos de exportación, la exportación por lotes y los resúmenes requieren Ondia Pro. Su punto fuerte según el desarrollador: indica en el dispositivo quién dijo cada cosa.",
        bullets: [
          "El desarrollador indica Pro a $3.99 al mes, $17.99 al año o $34.99 una vez, en dólares estadounidenses.",
          "Según el desarrollador, necesita iOS 18 o posterior y rinde mejor en un iPhone 13 o posterior.",
          "Los resúmenes requieren un dispositivo con Apple Intelligence y forman parte de Pro.",
          "No hay cuenta, y el desarrollador dice que no tiene ningún servidor que reciba tus grabaciones."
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
        label: "Antes de instalar Ondia",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Ondia?",
        anchor: "what-is-ondia"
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
        label: "Cómo instalar Ondia",
        anchor: "setup"
      },
      {
        label: "Modelos locales",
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
        label: "Quién debería elegir otra opción",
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
            text: "Ondia es una app gratuita para iPhone y iPad que, según su desarrollador, transcribe la voz en el dispositivo en unos 100 idiomas, con los primeros 3 minutos de cada grabación gratis."
          },
          {
            type: "plain-terms",
            text: "Instalas la app, descargas el modelo de voz una vez y grabas o importas audio; según el desarrollador, no se sube nada, y Pro desbloquea grabaciones más largas, más exportaciones y resúmenes."
          }
        ],
        items: [
          "Mantenimiento: la versión 1.0.2 de App Store es del 13 de diciembre de 2026; la app salió el 9 de noviembre de 2026.",
          "Plan gratis: los primeros 3 minutos de cada grabación, con etiquetas de hablantes, reproducción y edición y exportación en texto plano, según la sección de precios del desarrollador.",
          "Pro: duración ilimitada, todos los formatos de exportación, exportación por lotes y resúmenes; $3.99 al mes, $17.99 al año o $34.99 una vez, según el desarrollador.",
          "Red: una descarga única del modelo desde Hugging Face y compras gestionadas por Apple, según la política de privacidad."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin prueba práctica: PromptQuorum no ha ejecutado Ondia. Las afirmaciones sobre privacidad, uso sin conexión y exactitud son del desarrollador."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Ondia",
        content: "**Ondia se instala gratis; revisa los precios de Pro antes de pensar en transcribir una reunión o una clase.**",
        items: [
          "Plan gratis: según los [términos](https://getondia.com/es/terms) y la [sección de precios](https://getondia.com/es/#pricing), transcribe los primeros 3 minutos de cada grabación; Pro es una compra mensual, anual o vitalicia.",
          "Dispositivo: la [ficha de App Store](https://apps.apple.com/es/app/ondia-speech-to-text-offline/id6827977930) exige iOS 18.0 o posterior, y la [página de soporte](https://getondia.com/es/support) dice que rinde mejor a partir del iPhone 13.",
          "Precaución: según los [términos](https://getondia.com/es/terms), las transcripciones, las etiquetas de hablantes y los resúmenes pueden ser inexactos, y solo debes grabar a otras personas donde la ley lo permita y, si hace falta, con su consentimiento. Este análisis no es asesoramiento legal.",
          "Alternativas: [Whisper Notes](/es/power-local-llm/whisper-notes-review), [Aiko](/es/power-local-llm/aiko-review) o [MacWhisper](/es/power-local-llm/macwhisper-review)."
        ],
        note: "Leído el 1 de enero de 2027."
      },
      overview: {
        id: "what-is-ondia",
        title: "¿Qué es Ondia?",
        content: [
          "**Ondia es una grabadora y transcriptora de voz que, según su desarrollador, ejecuta el modelo de voz Whisper Large V3 Turbo en el iPhone o el iPad en lugar de en un servidor en la nube.** La web cita identificación de hablantes, reproducción palabra por palabra, vocabulario personalizado, carpetas, vista de calendario, una app para Apple Watch, widgets y una Live Activity durante la grabación.",
          "Se vende en [App Store](https://apps.apple.com/es/app/ondia-speech-to-text-offline/id6827977930) como «Ondia: Speech to Text Offline» por NORVANI HOLDINGS LLC y se describe en [getondia.com](https://getondia.com/es/). El sitio cubre iPhone, iPad y Apple Watch; no describe ninguna versión para Mac, así que este análisis no cubre ninguna."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Dónde conseguirla",
        content: [
          "**Ondia se instala desde App Store; no se ofrece otra descarga.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirla"
        ],
        rows: [
          {
            "Opción": "iPhone y iPad",
            "Cómo conseguirla": "[Ficha de App Store](https://apps.apple.com/es/app/ondia-speech-to-text-offline/id6827977930)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirla": "[getondia.com](https://getondia.com/es/)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirla": "[getondia.com/es/privacy](https://getondia.com/es/privacy)"
          },
          {
            "Opción": "Términos de uso",
            "Cómo conseguirla": "[getondia.com/es/terms](https://getondia.com/es/terms)"
          },
          {
            "Opción": "Plan gratis",
            "Cómo conseguirla": "Los primeros 3 minutos de cada grabación, sin cuenta"
          },
          {
            "Opción": "Ondia Pro",
            "Cómo conseguirla": "$3.99 al mes, $17.99 al año o $34.99 una vez, según el desarrollador"
          }
        ],
        note: "Versión revisada: 1.0.2, con fecha del 13 de diciembre de 2026 según la consulta a App Store, que es la última actualización original en el momento de la comprobación; su nota de versión solo menciona una petición de valoración. La app ocupa 14.3 MB según la ficha, más la descarga del modelo. El desarrollador indica precios en dólares y dice que App Store los muestra en tu moneda; las suscripciones se renuevan automáticamente hasta que las canceles en los ajustes de iOS. Los precios en tu país pueden variar según impuestos locales."
      },
      requirements: {
        id: "requirements",
        title: "Qué necesitas",
        content: [
          "**Ondia necesita iOS 18.0 o posterior y, según el desarrollador, rinde mejor en un iPhone 13 o posterior.**"
        ],
        columns: [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        rows: [
          {
            Elemento: "Sistema operativo",
            "Qué dicen las fuentes": "iOS 18.0 o posterior en iPhone y iPad"
          },
          {
            Elemento: "Modelo de voz",
            "Qué dicen las fuentes": "Whisper Large V3 Turbo, descargado una vez desde Hugging Face"
          },
          {
            Elemento: "Dispositivo",
            "Qué dicen las fuentes": "Se recomienda iPhone 13 o posterior; una app para Apple Watch inicia grabaciones desde la muñeca"
          },
          {
            Elemento: "Resúmenes",
            "Qué dicen las fuentes": "Requieren un dispositivo con Apple Intelligence y Ondia Pro"
          },
          {
            Elemento: "Almacenamiento",
            "Qué dicen las fuentes": "La app (14.3 MB en App Store) más el modelo y tus grabaciones"
          },
          {
            Elemento: "Idiomas",
            "Qué dicen las fuentes": "Unos 100 idiomas de transcripción según el desarrollador, incluidos japonés y coreano; la web está en inglés y español"
          }
        ],
        note: "No se publican cifras de velocidad de transcripción, batería ni exactitud, así que el rendimiento en tu dispositivo es desconocido."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Ondia",
        content: [
          "**El orden sigue la web y la página de soporte del desarrollador.**"
        ],
        numberedItems: [
          "Instala Ondia desde la [App Store](https://apps.apple.com/es/app/ondia-speech-to-text-offline/id6827977930) en un iPhone o iPad con iOS 18 o posterior.",
          "Abre la app y descarga una vez el modelo de voz mientras tengas conexión.",
          "Permite el acceso al micrófono en la primera grabación.",
          "Graba, o importa un audio o vídeo desde Archivos, Fotos o el menú compartir de otra app.",
          "Renombra los hablantes y exporta la transcripción; el plan gratis exporta texto plano."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales",
        itemHeadings: true,
        columns: [
          "Tarea",
          "Modelo o servicio",
          "Dónde corre"
        ],
        rows: [
          {
            Tarea: "Transcripción",
            "Modelo o servicio": "Whisper Large V3 Turbo",
            "Dónde corre": "En el iPhone o iPad"
          },
          {
            Tarea: "Hablantes",
            "Modelo o servicio": "Integrado en la app",
            "Dónde corre": "En el dispositivo"
          },
          {
            Tarea: "Resúmenes (Pro)",
            "Modelo o servicio": "Apple Intelligence",
            "Dónde corre": "Dispositivos compatibles"
          },
          {
            Tarea: "Descarga del modelo",
            "Modelo o servicio": "Hugging Face, una vez",
            "Dónde corre": "Requiere conexión"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**Estas son las funciones que describen la ficha y la web del desarrollador.**"
        ],
        items: [
          "**Transcripción en el dispositivo.** Whisper Large V3 Turbo, según el desarrollador, en unos 100 idiomas, tras una descarga única del modelo.",
          "**Identificación de hablantes.** Separa las voces en el dispositivo, con nombres de hablantes editables que pasan a las exportaciones.",
          "**Reproducción y edición.** Texto resaltado palabra por palabra durante la reproducción, edición in situ, vocabulario personalizado y buscar y reemplazar en todas las notas.",
          "**Importación y exportación.** Grabar o importar audio y vídeo, también desde el menú de compartir; exportar a TXT, SRT, VTT, Markdown, PDF, Word y audio, con el plan gratis limitado a texto plano.",
          "**Resúmenes.** Visión general, puntos clave y tareas mediante Apple Intelligence en dispositivos compatibles, incluidos en Pro.",
          "**Apple Watch, widgets y Live Activity.** Iniciar una grabación desde la muñeca, la pantalla de inicio, la pantalla de bloqueo o el centro de control."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Notas de reunión.** Graba, cambia «Speaker 1» por el nombre real y exporta el texto.",
          "**Clase.** Añade nombres y términos técnicos al vocabulario propio antes de grabar.",
          "**Subtítulos.** Importa un vídeo y exporta SRT o VTT (Pro).",
          "**Desde la muñeca.** Inicia la grabación con la app de Apple Watch si el móvil está en la mochila."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Esperar una reunión entera gratis.** El plan gratis transcribe los primeros 3 minutos de cada grabación.",
          "**Grabar a otros sin preguntar.** Según los términos, solo donde la ley lo permita y, si hace falta, con consentimiento; no es asesoramiento legal.",
          "**Quedarse sin conexión antes de descargar el modelo.** Descárgalo primero una vez.",
          "**Dar por buena la transcripción sin revisarla.** Según los términos, transcripciones, hablantes y resúmenes pueden ser inexactos.",
          "**Borrar la app para cancelar.** Según soporte, la suscripción se cancela en los Ajustes de iOS."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según su política de privacidad, vigente desde el 28 de octubre de 2026, Ondia no tiene cuenta, no recopila datos personales, no usa analítica ni publicidad y no tiene servidores que reciban tu contenido.** El desarrollador dice que las grabaciones, las transcripciones, los resúmenes, las carpetas y el vocabulario se guardan solo en el dispositivo y que no puede acceder a ellos.",
          "Lo que sale del dispositivo según la misma política: los modelos de voz se descargan de Hugging Face, que puede ver la dirección IP de tu dispositivo, y las compras las procesa Apple. Según la política, el micrófono se usa solo cuando inicias una grabación."
        ],
        callouts: [
          {
            type: "note",
            text: "Son afirmaciones del desarrollador, no resultados de una auditoría."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Personas con iPhone o iPad que quieren transcripción privada** de notas de voz cortas y aceptan el límite gratis de 3 minutos por grabación.",
          "**Quien necesita transcribir reuniones o clases largas** y está dispuesto a pagar Pro, al mes, al año o una vez.",
          "**Periodistas y estudiantes** que quieren nombres de hablantes, exportación de subtítulos y grabación desde el Apple Watch, según la lista de funciones del desarrollador."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Quién debería elegir otra opción",
        items: [
          "**Usuarios de Mac, Windows o Android.** La web del desarrollador trata iPhone, iPad y Apple Watch.",
          "**Quien necesite grabaciones largas gratis.** El plan gratis cubre los primeros 3 minutos de cada una.",
          "**Quien exija código abierto.** Ondia es de código cerrado."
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
          "Diferencia principal"
        ],
        rows: [
          {
            App: "[Whisper Notes](/es/power-local-llm/whisper-notes-review)",
            Plataformas: "iPhone, iPad, Mac",
            "Precio / licencia": "De pago / código cerrado",
            "Diferencia principal": "Voz a texto sin conexión para iPhone, iPad y Mac con chip Apple, con etiquetas de hablantes y sin nube"
          },
          {
            App: "[Aiko](/es/power-local-llm/aiko-review)",
            Plataformas: "iPhone, iPad, Mac",
            "Precio / licencia": "De pago / código cerrado",
            "Diferencia principal": "Transcripción Whisper en el dispositivo con precio único y compatibilidad con Atajos"
          },
          {
            App: "[MacWhisper](/es/power-local-llm/macwhisper-review)",
            Plataformas: "Mac, iPhone, iPad",
            "Precio / licencia": "Plan gratis / propietaria",
            "Diferencia principal": "Transcripción local con Whisper y Parakeet, con edición para iPhone y iPad"
          }
        ],
        note: "Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas de cada app en su propia ficha."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Ondia funciona sin conexión?",
            a: "Según el desarrollador, sí una vez descargado el modelo de voz; la transcripción se ejecuta entonces en el dispositivo sin conexión."
          },
          {
            q: "¿Mi audio se sube a algún sitio?",
            a: "Según su política de privacidad, no: las grabaciones y las transcripciones se quedan en el dispositivo, y el desarrollador no tiene ningún servidor que las reciba. La única descarga que cita es el modelo de voz desde Hugging Face."
          },
          {
            q: "¿Ondia es gratis?",
            a: "Se instala gratis en la App Store de España («Gratis»). El plan gratis transcribe los primeros 3 minutos de cada grabación; Ondia Pro quita el límite, según el desarrollador a $3.99 al mes, $17.99 al año o $34.99 una vez."
          },
          {
            q: "¿Qué necesita Ondia?",
            a: "iOS 18.0 o posterior según la ficha de App Store y, según el desarrollador, un iPhone 13 o posterior para mejores resultados. Los resúmenes requieren además Apple Intelligence."
          },
          {
            q: "¿Cuál es la última versión de Ondia?",
            a: "App Store muestra la versión 1.0.2 del 13 de diciembre de 2026. Comprobado el 1 de enero de 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Ondia encaja con quien tiene iPhone o iPad y quiere transcripciones con hablantes identificados hechas en el dispositivo, en unos 100 idiomas y sin cuenta. Los primeros 3 minutos de cada grabación son gratis; las grabaciones largas, la mayoría de las exportaciones y los resúmenes requieren Pro. Prueba primero una grabación corta y revisa la transcripción antes de fiarte de ella."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Ondia en App Store](https://apps.apple.com/es/app/ondia-speech-to-text-offline/id6827977930) — versión 1.0.2, precio, requisitos y nota de versión, comprobados el 1 de enero de 2027.",
          "[Web de Ondia](https://getondia.com/es/) — funciones, sección de privacidad, precios y preguntas frecuentes, comprobados el 1 de enero de 2027.",
          "[Política de privacidad de Ondia](https://getondia.com/es/privacy) — vigente desde el 28 de octubre de 2026.",
          "[Términos de uso de Ondia](https://getondia.com/es/terms) — vigentes desde el 28 de octubre de 2026.",
          "[Página de soporte de Ondia](https://getondia.com/es/support) — requisitos y preguntas habituales."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Whisper Notes](/es/power-local-llm/whisper-notes-review) — voz a texto sin conexión para iPhone, iPad y Mac.",
          "[Reseña de Aiko](/es/power-local-llm/aiko-review) — transcripción Whisper en el dispositivo para dispositivos Apple.",
          "[Reseña de MacWhisper](/es/power-local-llm/macwhisper-review) — transcripción local con Whisper para Mac, iPhone y iPad."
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
    theme: "Voice, Speech & Multimodal",
    title: "Avis Ondia : transcription hors ligne avec les locuteurs",
    seoTitle: "Avis Ondia : transcription hors ligne avec les locuteurs",
    intro: "Ondia est une appli gratuite pour iPhone et iPad qui, selon son éditeur, transcrit la voix sur l’appareil avec Whisper Large V3 Turbo. Cet avis s’appuie sur sa fiche App Store, son site, sa politique de confidentialité et ses conditions.",
    metaDescription: "Avis Ondia : transcription hors ligne sur iPhone et iPad avec Whisper en local et des locuteurs nommés, environ 100 langues. Installation et tarifs.",
    twitterDescription: "Avis Ondia : transcription hors ligne sur iPhone et iPad avec Whisper en local et des locuteurs nommés, environ 100 langues. Installation et tarifs.",
    audience: "Les propriétaires d’iPhone et d’iPad qui veulent savoir ce que comprend l’offre gratuite d’Ondia, ce qu’ajoute Pro, ce qu’il faut pour l’utiliser, quelles données quittent l’appareil selon sa politique et quelles affirmations les sources laissent sans confirmation.",
    readTime: "7 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis Ondia",
    targetKeywords: [
      "avis ondia",
      "ondia appli",
      "ondia speech to text offline",
      "ondia whisper",
      "ondia transcription iphone",
      "ondia pro prix",
      "ondia confidentialité",
      "ondia norvani"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Apple Watch"
    ],
    leadAnswerBlock: "**Ondia transforme réunions et cours en texte avec des locuteurs nommés, directement sur iPhone ou iPad, avec Whisper Large V3 Turbo dans une centaine de langues, et selon son éditeur rien n’est envoyé en ligne.** Les 3 premières minutes de chaque enregistrement sont gratuites ; les enregistrements plus longs, tous les formats d’export et les résumés exigent Ondia Pro.",
    quickAnswerTop: {
      fr: {
        question: "Ondia est-elle gratuite et vraiment hors ligne ?",
        answer: "Selon l’éditeur, elle s’installe gratuitement et fonctionne hors ligne après un téléchargement unique du modèle vocal depuis Hugging Face, mais l’offre gratuite ne transcrit que les 3 premières minutes de chaque enregistrement. Les enregistrements plus longs, tous les formats d’export, l’export par lot et les résumés exigent Ondia Pro. Son atout selon l’éditeur : l’appli indique sur l’appareil qui a dit quoi.",
        bullets: [
          "L’éditeur indique Pro à $3.99 par mois, $17.99 par an ou $34.99 une fois, en dollars américains.",
          "Selon l’éditeur, elle exige iOS 18 ou plus récent et fonctionne mieux sur iPhone 13 ou plus récent.",
          "Les résumés exigent un appareil compatible Apple Intelligence et font partie de Pro.",
          "Il n’y a pas de compte, et l’éditeur dit n’exploiter aucun serveur qui reçoive vos enregistrements."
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
        label: "Avant d’installer Ondia",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce qu’Ondia ?",
        anchor: "what-is-ondia"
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
        label: "Installer Ondia",
        anchor: "setup"
      },
      {
        label: "Prise en charge des modèles locaux",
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
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "À qui il s’adresse",
        anchor: "who-should-use"
      },
      {
        label: "Qui devrait choisir autre chose",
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
            text: "Ondia est une appli gratuite pour iPhone et iPad qui, selon son éditeur, transcrit la voix sur l’appareil dans une centaine de langues, avec les 3 premières minutes de chaque enregistrement gratuites."
          },
          {
            type: "plain-terms",
            text: "Vous installez l’appli, téléchargez le modèle vocal une fois, puis enregistrez ou importez de l’audio ; selon l’éditeur, rien n’est envoyé en ligne, et Pro débloque les enregistrements plus longs, plus d’exports et les résumés."
          }
        ],
        items: [
          "Maintenance : la version 1.0.2 de l’App Store est datée du 13 décembre 2026 ; l’appli est sortie le 9 novembre 2026.",
          "Offre gratuite : les 3 premières minutes de chaque enregistrement, avec étiquettes de locuteurs, lecture et édition et export en texte brut, selon la section tarifs de l’éditeur.",
          "Pro : durée illimitée, tous les formats d’export, export par lot et résumés ; $3.99 par mois, $17.99 par an ou $34.99 une fois, selon l’éditeur.",
          "Réseau : un téléchargement unique du modèle depuis Hugging Face et des achats gérés par Apple, selon la politique de confidentialité."
        ],
        callouts: [
          {
            type: "note",
            text: "Non essayé en pratique : PromptQuorum n’a pas exécuté Ondia. Les affirmations sur la confidentialité, le hors ligne et l’exactitude sont celles de l’éditeur."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Ondia",
        content: "**Ondia s’installe gratuitement ; vérifiez les tarifs Pro avant de prévoir de transcrire une réunion ou un cours.**",
        items: [
          "Offre gratuite : selon les [conditions](https://getondia.com/terms) et la [section tarifs](https://getondia.com/#pricing), elle transcrit les 3 premières minutes de chaque enregistrement ; Pro est un achat mensuel, annuel ou à vie.",
          "Appareil : la [fiche App Store](https://apps.apple.com/fr/app/ondia-speech-to-text-offline/id6827977930) exige iOS 18.0 ou plus récent, et la [page d’assistance](https://getondia.com/support) indique un meilleur fonctionnement à partir de l’iPhone 13.",
          "Prudence : selon les [conditions](https://getondia.com/terms), les transcriptions, étiquettes de locuteurs et résumés peuvent être inexacts, et vous ne devez enregistrer d’autres personnes que là où la loi le permet et, si nécessaire, avec leur consentement. Cet avis n’est pas un conseil juridique.",
          "Alternatives : [Whisper Notes](/fr/power-local-llm/whisper-notes-review), [Aiko](/fr/power-local-llm/aiko-review) ou [MacWhisper](/fr/power-local-llm/macwhisper-review)."
        ],
        note: "Lu le 1er janvier 2027."
      },
      overview: {
        id: "what-is-ondia",
        title: "Qu’est-ce qu’Ondia ?",
        content: [
          "**Ondia est un enregistreur et transcripteur vocal qui, selon son éditeur, exécute le modèle vocal Whisper Large V3 Turbo sur l’iPhone ou l’iPad plutôt que sur un serveur cloud.** Le site cite l’identification des locuteurs, la lecture mot à mot, le vocabulaire personnalisé, des dossiers, une vue calendrier, une appli Apple Watch, des widgets et une Live Activity pendant l’enregistrement.",
          "Elle est proposée sur l’[App Store](https://apps.apple.com/fr/app/ondia-speech-to-text-offline/id6827977930) sous le nom « Ondia: Speech to Text Offline » par NORVANI HOLDINGS LLC et décrite sur [getondia.com](https://getondia.com/). Le site couvre l’iPhone, l’iPad et l’Apple Watch ; aucune version Mac n’y est décrite, donc cet avis n’en couvre pas."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Ondia s’installe depuis l’App Store ; aucun autre téléchargement n’est proposé.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "iPhone et iPad",
            "Comment l’obtenir": "[Fiche App Store](https://apps.apple.com/fr/app/ondia-speech-to-text-offline/id6827977930)"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[getondia.com](https://getondia.com/)"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "[getondia.com/privacy](https://getondia.com/privacy)"
          },
          {
            Option: "Conditions d’utilisation",
            "Comment l’obtenir": "[getondia.com/terms](https://getondia.com/terms)"
          },
          {
            Option: "Offre gratuite",
            "Comment l’obtenir": "Les 3 premières minutes de chaque enregistrement, sans compte"
          },
          {
            Option: "Ondia Pro",
            "Comment l’obtenir": "$3.99 par mois, $17.99 par an ou $34.99 une fois, selon l’éditeur"
          }
        ],
        note: "Version examinée : 1.0.2, datée du 13 décembre 2026 d’après la requête App Store, soit la dernière mise à jour en amont au moment de la vérification ; sa note de version ne mentionne qu’une invitation à noter l’appli. L’appli pèse 14.3 Mo selon la fiche, plus le téléchargement du modèle. L’éditeur indique des prix en dollars américains et dit que l’App Store les affiche dans votre devise ; les abonnements se renouvellent automatiquement jusqu’à résiliation dans les réglages iOS. Prix en dollars US ; les prix en France peuvent varier."
      },
      requirements: {
        id: "requirements",
        title: "Ce qu’il vous faut",
        content: [
          "**Ondia exige iOS 18.0 ou plus récent et, selon l’éditeur, fonctionne mieux sur iPhone 13 ou plus récent.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "Système d’exploitation",
            "Ce que disent les sources": "iOS 18.0 ou plus récent sur iPhone et iPad"
          },
          {
            "Élément": "Modèle vocal",
            "Ce que disent les sources": "Whisper Large V3 Turbo, téléchargé une fois depuis Hugging Face"
          },
          {
            "Élément": "Appareil",
            "Ce que disent les sources": "iPhone 13 ou plus récent recommandé ; une appli Apple Watch lance les enregistrements depuis le poignet"
          },
          {
            "Élément": "Résumés",
            "Ce que disent les sources": "Exigent un appareil compatible Apple Intelligence et Ondia Pro"
          },
          {
            "Élément": "Stockage",
            "Ce que disent les sources": "L’appli (14.3 Mo sur l’App Store) plus le modèle et vos enregistrements"
          },
          {
            "Élément": "Langues",
            "Ce que disent les sources": "Environ 100 langues de transcription selon l’éditeur, dont le japonais et le coréen ; le site est en anglais et en espagnol"
          }
        ],
        note: "Aucune donnée de vitesse de transcription, de batterie ou d’exactitude n’est publiée : les performances sur votre appareil sont inconnues."
      },
      setup: {
        id: "setup",
        title: "Installer Ondia",
        content: [
          "**L’ordre suit le site et la page d’assistance de l’éditeur.**"
        ],
        numberedItems: [
          "Installez Ondia depuis l’[App Store](https://apps.apple.com/fr/app/ondia-speech-to-text-offline/id6827977930) sur un iPhone ou un iPad sous iOS 18 ou plus récent.",
          "Ouvrez l’appli et téléchargez une fois le modèle vocal, tant que vous êtes en ligne.",
          "Autorisez le micro au premier enregistrement.",
          "Enregistrez, ou importez un fichier audio ou vidéo depuis Fichiers, Photos ou le menu de partage d’une autre appli.",
          "Renommez les locuteurs puis exportez la transcription ; l’offre gratuite exporte en texte brut."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        itemHeadings: true,
        columns: [
          "Tâche",
          "Modèle ou service",
          "Exécution"
        ],
        rows: [
          {
            "Tâche": "Transcription",
            "Modèle ou service": "Whisper Large V3 Turbo",
            "Exécution": "Sur iPhone ou iPad"
          },
          {
            "Tâche": "Locuteurs",
            "Modèle ou service": "Intégré à l’appli",
            "Exécution": "Sur l’appareil"
          },
          {
            "Tâche": "Résumés (Pro)",
            "Modèle ou service": "Apple Intelligence",
            "Exécution": "Appareils compatibles"
          },
          {
            "Tâche": "Téléchargement",
            "Modèle ou service": "Hugging Face, une fois",
            "Exécution": "Connexion requise"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Voici les fonctions décrites par la fiche et le site de l’éditeur.**"
        ],
        items: [
          "**Transcription sur l’appareil.** Whisper Large V3 Turbo, selon l’éditeur, dans une centaine de langues, après un téléchargement unique du modèle.",
          "**Identification des locuteurs.** Sépare les voix sur l’appareil, avec des noms de locuteurs modifiables repris dans les exports.",
          "**Lecture et édition.** Texte surligné mot à mot pendant la lecture, édition sur place, vocabulaire personnalisé et rechercher-remplacer dans toutes les notes.",
          "**Import et export.** Enregistrer ou importer de l’audio et de la vidéo, y compris depuis le menu de partage ; export en TXT, SRT, VTT, Markdown, PDF, Word et audio, l’offre gratuite se limitant au texte brut.",
          "**Résumés.** Aperçu, points clés et actions via Apple Intelligence sur les appareils compatibles, inclus dans Pro.",
          "**Apple Watch, widgets et Live Activity.** Lancer un enregistrement depuis le poignet, l’écran d’accueil, l’écran verrouillé ou le centre de contrôle."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Notes de réunion.** Enregistrez, remplacez « Speaker 1 » par le vrai nom et exportez le texte.",
          "**Cours.** Ajoutez noms et termes techniques au vocabulaire personnalisé avant d’enregistrer.",
          "**Sous-titres.** Importez une vidéo et exportez en SRT ou VTT (Pro).",
          "**Depuis le poignet.** Lancez l’enregistrement avec l’appli Apple Watch quand le téléphone est dans le sac."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Attendre une réunion entière en version gratuite.** Elle transcrit les 3 premières minutes de chaque enregistrement.",
          "**Enregistrer autrui sans demander.** Les conditions limitent cela aux cas permis par la loi et, si nécessaire, avec consentement ; ce n’est pas un conseil juridique.",
          "**Passer hors ligne avant le téléchargement du modèle.** Téléchargez-le d’abord une fois.",
          "**Reprendre la transcription sans relire.** Selon les conditions, transcriptions, locuteurs et résumés peuvent être inexacts.",
          "**Supprimer l’appli pour résilier.** Selon l’assistance, l’abonnement se résilie dans les Réglages iOS."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon sa politique de confidentialité, en vigueur depuis le 28 octobre 2026, Ondia n’a pas de compte, ne collecte aucune donnée personnelle, n’utilise ni analyse ni publicité et n’exploite aucun serveur qui reçoive votre contenu.** L’éditeur dit que les enregistrements, transcriptions, résumés, dossiers et vocabulaire sont stockés uniquement sur l’appareil et qu’il ne peut pas y accéder.",
          "Ce qui quitte l’appareil selon la même politique : les modèles vocaux sont téléchargés depuis Hugging Face, qui peut voir l’adresse IP de votre appareil, et les achats sont traités par Apple. Selon la politique, le microphone n’est utilisé que lorsque vous lancez un enregistrement."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont des déclarations de l’éditeur, pas des résultats d’audit."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il s’adresse",
        items: [
          "**Les propriétaires d’iPhone et d’iPad qui veulent une transcription privée** de courtes notes vocales et s’accommodent de la limite gratuite de 3 minutes par enregistrement.",
          "**Les personnes qui doivent transcrire de longues réunions ou de longs cours** et acceptent de payer Pro, au mois, à l’année ou une fois.",
          "**Les journalistes et étudiants** qui veulent des noms de locuteurs, l’export de sous-titres et l’enregistrement depuis l’Apple Watch, selon la liste de fonctions de l’éditeur."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Qui devrait choisir autre chose",
        items: [
          "**Utilisateurs de Mac, Windows ou Android.** Le site de l’éditeur couvre iPhone, iPad et Apple Watch.",
          "**Ceux qui veulent de longs enregistrements gratuits.** L’offre gratuite couvre les 3 premières minutes de chacun.",
          "**Ceux qui exigent du code ouvert.** Ondia est propriétaire."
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
          "Différence principale"
        ],
        rows: [
          {
            Appli: "[Whisper Notes](/fr/power-local-llm/whisper-notes-review)",
            Plateformes: "iPhone, iPad, Mac",
            "Prix / licence": "Payant / code fermé",
            "Différence principale": "Transcription hors ligne pour iPhone, iPad et Mac Apple silicon, avec étiquettes de locuteurs et sans cloud"
          },
          {
            Appli: "[Aiko](/fr/power-local-llm/aiko-review)",
            Plateformes: "iPhone, iPad, Mac",
            "Prix / licence": "Payant / code fermé",
            "Différence principale": "Transcription Whisper sur l’appareil avec prix unique et prise en charge de Raccourcis"
          },
          {
            Appli: "[MacWhisper](/fr/power-local-llm/macwhisper-review)",
            Plateformes: "Mac, iPhone, iPad",
            "Prix / licence": "Offre gratuite / propriétaire",
            "Différence principale": "Transcription locale Whisper et Parakeet, avec une édition iPhone et iPad"
          }
        ],
        note: "Les données des concurrents changent souvent ; vérifiez le prix, la licence et les plateformes de chaque appli sur sa propre fiche."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Ondia fonctionne-t-elle hors ligne ?",
            a: "Selon l’éditeur, oui une fois le modèle vocal téléchargé ; la transcription tourne alors sur l’appareil sans connexion."
          },
          {
            q: "Mon audio est-il envoyé quelque part ?",
            a: "Selon sa politique de confidentialité, non : enregistrements et transcriptions restent sur l’appareil, et l’éditeur n’exploite aucun serveur qui les reçoive. Le seul téléchargement cité est le modèle vocal depuis Hugging Face."
          },
          {
            q: "Ondia est-elle gratuite ?",
            a: "Gratuite à l’installation sur l’App Store français (« Gratuit »). L’offre gratuite transcrit les 3 premières minutes de chaque enregistrement ; Ondia Pro lève la limite, selon l’éditeur à $3.99 par mois, $17.99 par an ou $34.99 une fois."
          },
          {
            q: "Que faut-il pour Ondia ?",
            a: "iOS 18.0 ou plus récent d’après la fiche App Store, et selon l’éditeur un iPhone 13 ou plus récent pour de meilleurs résultats. Les résumés exigent aussi Apple Intelligence."
          },
          {
            q: "Quelle est la dernière version d’Ondia ?",
            a: "L’App Store affiche la version 1.0.2 du 13 décembre 2026. Vérifié le 1er janvier 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Ondia convient aux détenteurs d’iPhone et d’iPad qui veulent des transcriptions avec locuteurs nommés produites sur l’appareil, dans une centaine de langues et sans compte. Les 3 premières minutes de chaque enregistrement sont gratuites ; les enregistrements plus longs, la plupart des exports et les résumés exigent Pro. Essayez d’abord un court enregistrement et relisez la transcription avant de vous y fier."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Ondia sur l’App Store](https://apps.apple.com/fr/app/ondia-speech-to-text-offline/id6827977930) — version 1.0.2, prix, prérequis et note de version, vérifiés le 1er janvier 2027.",
          "[Site d’Ondia](https://getondia.com/) — fonctions, section confidentialité, tarifs et FAQ, vérifiés le 1er janvier 2027.",
          "[Politique de confidentialité d’Ondia](https://getondia.com/privacy) — en vigueur depuis le 28 octobre 2026.",
          "[Conditions d’utilisation d’Ondia](https://getondia.com/terms) — en vigueur depuis le 28 octobre 2026.",
          "[Page d’assistance d’Ondia](https://getondia.com/support) — prérequis et questions courantes."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis Whisper Notes](/fr/power-local-llm/whisper-notes-review) — transcription hors ligne pour iPhone, iPad et Mac.",
          "[Avis Aiko](/fr/power-local-llm/aiko-review) — transcription Whisper sur l’appareil pour les appareils Apple.",
          "[Avis MacWhisper](/fr/power-local-llm/macwhisper-review) — transcription Whisper locale pour Mac, iPhone et iPad."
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
    theme: "Voice, Speech & Multimodal",
    title: "Ondiaレビュー：話者名つきのオフライン文字起こし",
    seoTitle: "Ondiaレビュー：話者名つきのオフライン文字起こし",
    intro: "Ondiaは、メーカーによればWhisper Large V3 Turboで端末上で音声を文字起こしする無料のiPhone／iPadアプリです。このレビューはApp Storeの掲載ページ、公式サイト、プライバシーポリシー、利用規約に基づきます。",
    metaDescription: "Ondiaレビュー：iPhoneとiPadの端末上でWhisperを動かし、話者名つきで約100言語を文字起こしするオフラインアプリ。導入手順、Proの料金、制限をまとめます。",
    twitterDescription: "Ondiaレビュー：iPhoneとiPadの端末上でWhisperを動かし、話者名つきで約100言語を文字起こしするオフラインアプリ。導入手順、Proの料金、制限をまとめます。",
    audience: "Ondiaの無料プランの内容、Proで追加されるもの、必要な環境、ポリシー上で端末の外に出るデータ、情報源で確認できない主張を知りたいiPhone・iPadユーザー。",
    readTime: "7分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Ondiaレビュー",
    targetKeywords: [
      "ondia レビュー",
      "ondia アプリ",
      "ondia speech to text offline",
      "ondia whisper",
      "ondia iphone 文字起こし",
      "ondia pro 料金",
      "ondia プライバシー",
      "ondia norvani"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Apple Watch"
    ],
    leadAnswerBlock: "**Ondiaは、会議や講義をiPhoneやiPadの端末上で話者名つきのテキストにするアプリで、Whisper Large V3 Turboにより約100言語に対応し、メーカーによれば何もアップロードされません。** 各録音の最初の3分は無料で、長い録音、全書き出し形式、要約にはOndia Proが必要です。",
    quickAnswerTop: {
      ja: {
        question: "Ondiaは無料で、本当にオフラインで使えますか？",
        answer: "メーカーによれば、インストールは無料で、Hugging Faceから音声モデルを1回ダウンロードした後はオフラインで動きます。ただし無料プランが文字起こしするのは各録音の最初の3分だけです。それより長い録音、すべての書き出し形式、一括書き出し、要約にはOndia Proが必要です。メーカーが挙げる強みは、誰が何を話したかを端末上で区別することです。",
        bullets: [
          "メーカーはProを月額$3.99、年額$17.99、買い切り$34.99（米ドル）と表示しています。",
          "メーカーによれば、iOS 18以降が必要で、iPhone 13以降で最もよく動作します。",
          "要約にはApple Intelligence対応の端末が必要で、Proに含まれます。",
          "アカウントは不要で、メーカーは録音を受け取るサーバーを運用していないと述べています。"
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
        label: "Ondiaを入れる前に",
        anchor: "before-you-install"
      },
      {
        label: "Ondiaとは？",
        anchor: "what-is-ondia"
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
        label: "Ondiaの導入手順",
        anchor: "setup"
      },
      {
        label: "ローカルモデルの対応",
        anchor: "local-models"
      },
      {
        label: "機能",
        anchor: "key-features"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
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
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "別の選択が向いている人",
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
            text: "Ondiaは、メーカーによれば約100言語の音声を端末上で文字起こしする無料のiPhone／iPadアプリで、各録音の最初の3分は無料です。"
          },
          {
            type: "plain-terms",
            text: "アプリを入れて音声モデルを1回ダウンロードし、録音または取り込みを行います。メーカーによれば何もアップロードされず、Proで長い録音、書き出し形式、要約が使えるようになります。"
          }
        ],
        items: [
          "更新状況：App Storeのバージョン1.0.2は2026年12月13日付で、初回リリースは2026年11月9日です。",
          "無料プラン：各録音の最初の3分。話者ラベル、再生と編集、テキスト形式の書き出しは含まれます（メーカーの料金欄による）。",
          "Pro：録音時間の制限なし、すべての書き出し形式、一括書き出し、要約。月額$3.99、年額$17.99、買い切り$34.99（メーカーによる）。",
          "通信：Hugging Faceからの1回限りのモデルダウンロードと、Appleによる購入処理（プライバシーポリシーによる）。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機では未検証です。PromptQuorumはOndiaを実行していません。プライバシー、オフライン動作、精度の記述はメーカーによるものです。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Ondiaを入れる前に",
        content: "**Ondiaは無料で入手できます。会議や講義の文字起こしを予定する前にProの料金を確認してください。**",
        items: [
          "無料プラン：[利用規約](https://getondia.com/terms)と[料金欄](https://getondia.com/#pricing)によると、各録音の最初の3分を文字起こしします。Proは月額、年額、買い切りです。",
          "対応端末：[App Storeの掲載ページ](https://apps.apple.com/jp/app/ondia-speech-to-text-offline/id6827977930)はiOS 18.0以降を求め、[サポートページ](https://getondia.com/support)はiPhone 13以降が最適としています。",
          "注意：[利用規約](https://getondia.com/terms)によれば、文字起こし、話者ラベル、要約は不正確なことがあり、他人の録音は法律が認める範囲で、必要な場合は同意を得て行う必要があります。このレビューは法的助言ではありません。",
          "代替：[Whisper Notes](/ja/power-local-llm/whisper-notes-review)、[Aiko](/ja/power-local-llm/aiko-review)、[MacWhisper](/ja/power-local-llm/macwhisper-review)。"
        ],
        note: "2027年1月1日確認。"
      },
      overview: {
        id: "what-is-ondia",
        title: "Ondiaとは？",
        content: [
          "**Ondiaは音声レコーダー兼文字起こしアプリで、メーカーによればクラウドサーバーではなくiPhoneやiPad上で音声モデルWhisper Large V3 Turboを動かします。** 公式サイトには、話者の識別、単語ごとのハイライト再生、カスタム語彙、フォルダ、カレンダー表示、Apple Watchアプリ、ウィジェット、録音中のライブアクティビティが挙げられています。",
          "[App Store](https://apps.apple.com/jp/app/ondia-speech-to-text-offline/id6827977930)では「Ondia: Speech to Text Offline」としてNORVANI HOLDINGS LLCが提供し、[getondia.com](https://getondia.com/)で紹介されています。サイトが扱うのはiPhone、iPad、Apple Watchで、Mac版の記載はないため、このレビューもMac版は扱いません。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**OndiaはApp Storeからインストールします。ほかのダウンロード方法はありません。**"
        ],
        columns: [
          "方法",
          "入手先"
        ],
        rows: [
          {
            "方法": "iPhone・iPad",
            "入手先": "[App Storeの掲載ページ](https://apps.apple.com/jp/app/ondia-speech-to-text-offline/id6827977930)"
          },
          {
            "方法": "公式サイト",
            "入手先": "[getondia.com](https://getondia.com/)"
          },
          {
            "方法": "プライバシーポリシー",
            "入手先": "[getondia.com/privacy](https://getondia.com/privacy)"
          },
          {
            "方法": "利用規約",
            "入手先": "[getondia.com/terms](https://getondia.com/terms)"
          },
          {
            "方法": "無料プラン",
            "入手先": "各録音の最初の3分、アカウント不要"
          },
          {
            "方法": "Ondia Pro",
            "入手先": "月額$3.99、年額$17.99、買い切り$34.99（メーカーによる）"
          }
        ],
        note: "確認したバージョン：1.0.2（App Store照会で2026年12月13日付）。確認時点の最新のアップストリーム更新で、リリースノートには評価依頼の表示についてだけ記載があります。アプリは掲載ページによれば14.3 MBで、これにモデルのダウンロードが加わります。メーカーは料金を米ドルで示し、App Storeでは各自の通貨で表示されると述べています。サブスクリプションはiOSの設定で解約するまで自動更新されます。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      requirements: {
        id: "requirements",
        title: "必要な環境",
        content: [
          "**OndiaはiOS 18.0以降が必要で、メーカーによればiPhone 13以降で最もよく動作します。**"
        ],
        columns: [
          "項目",
          "情報源の記述"
        ],
        rows: [
          {
            "項目": "OS",
            "情報源の記述": "iPhone・iPadはiOS 18.0以降"
          },
          {
            "項目": "音声モデル",
            "情報源の記述": "Whisper Large V3 Turbo。Hugging Faceから1回ダウンロード"
          },
          {
            "項目": "端末",
            "情報源の記述": "iPhone 13以降を推奨。Apple Watchアプリから手首で録音を開始できます"
          },
          {
            "項目": "要約",
            "情報源の記述": "Apple Intelligence対応の端末とOndia Proが必要"
          },
          {
            "項目": "ストレージ",
            "情報源の記述": "アプリ本体（App Storeで14.3 MB）と、モデルおよび録音データ"
          },
          {
            "項目": "対応言語",
            "情報源の記述": "メーカーによれば約100の文字起こし言語で、日本語と韓国語を含みます。公式サイトは英語とスペイン語、App Storeの表示言語には日本語も含まれます"
          }
        ],
        note: "文字起こしの速度、バッテリー、精度の数値は公開されていないため、お使いの端末での性能は不明です。"
      },
      setup: {
        id: "setup",
        title: "Ondiaの導入手順",
        content: [
          "**手順は公式サイトとサポートページに沿っています。**"
        ],
        numberedItems: [
          "iOS 18以降のiPhoneまたはiPadに[App Store](https://apps.apple.com/jp/app/ondia-speech-to-text-offline/id6827977930)からOndiaを入れます。",
          "アプリを開き、オンラインのうちに音声モデルを一度ダウンロードします。",
          "最初の録音でマイクの使用を許可します。",
          "録音するか、ファイル、写真、他のアプリの共有メニューから音声や動画を読み込みます。",
          "話者名を直して書き出します。無料プランはテキスト形式です。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデルの対応",
        itemHeadings: true,
        columns: [
          "用途",
          "モデル・サービス",
          "実行場所"
        ],
        rows: [
          {
            "用途": "文字起こし",
            "モデル・サービス": "Whisper Large V3 Turbo",
            "実行場所": "iPhone・iPad上"
          },
          {
            "用途": "話者の区別",
            "モデル・サービス": "アプリに内蔵",
            "実行場所": "端末上"
          },
          {
            "用途": "要約（Pro）",
            "モデル・サービス": "Apple Intelligence",
            "実行場所": "対応端末"
          },
          {
            "用途": "モデル取得",
            "モデル・サービス": "Hugging Faceから一度",
            "実行場所": "要通信"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "機能",
        content: [
          "**掲載ページと公式サイトが説明する機能です。**"
        ],
        items: [
          "**端末上の文字起こし。** メーカーによればWhisper Large V3 Turboで約100言語。モデルを1回ダウンロードした後に使えます。",
          "**話者の識別。** 端末上で声を分け、編集できる話者名が書き出しにも反映されます。",
          "**再生と編集。** 再生中に単語ごとにテキストが強調され、その場で編集でき、カスタム語彙と全ノート横断の検索・置換があります。",
          "**取り込みと書き出し。** 音声や動画を録音または取り込み（共有メニューからも可能）、TXT、SRT、VTT、Markdown、PDF、Word、音声に書き出せます。無料プランはテキスト形式のみです。",
          "**要約。** 対応端末ではApple Intelligenceで概要、要点、アクション項目を作成。Proに含まれます。",
          "**Apple Watch、ウィジェット、ライブアクティビティ。** 手首、ホーム画面、ロック画面、コントロールセンターから録音を開始できます。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**会議メモ。** 録音し、「Speaker 1」を実名に直してテキストを書き出します。",
          "**講義。** 録音前に人名や専門用語をカスタム辞書に登録します。",
          "**字幕。** 動画を読み込み、SRTやVTTで書き出します（Pro）。",
          "**手首から。** スマートフォンがかばんの中でも、Apple Watchアプリで録音を始めます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**無料プランで会議全体を期待する。** 各録音の最初の3分だけです。",
          "**断らずに他人を録音する。** 利用規約では、法律が認める場合に限り、必要なら同意を得るとされています（法的助言ではありません）。",
          "**モデル取得前にオフラインになる。** 先に一度ダウンロードします。",
          "**結果を確認せず使う。** 利用規約は、文字起こし、話者ラベル、要約が不正確な場合があるとしています。",
          "**アプリ削除で解約したと思う。** サポートによると、解約はiOSの設定で行います。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**2026年10月28日施行のプライバシーポリシーによれば、Ondiaにはアカウントがなく、個人データを収集せず、解析も広告も使わず、コンテンツを受け取るサーバーを運用していません。** メーカーは、録音、文字起こし、要約、フォルダ、語彙は端末内にのみ保存され、自社からはアクセスできないと述べています。",
          "同じポリシーによれば、端末の外に出るのは次のものです。音声モデルはHugging Faceからダウンロードされ、Hugging Faceは端末のIPアドレスを見ることができます。購入処理はAppleが行います。ポリシーによれば、マイクは録音を開始したときだけ使われます。"
        ],
        callouts: [
          {
            type: "note",
            text: "これらはメーカーの説明であり、監査結果ではありません。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**短いボイスメモを非公開で文字起こししたいiPhone・iPadユーザー。** 録音ごとの無料3分という上限を許容できる人。",
          "**長い会議や講義を文字起こしする必要があり、Proに支払える人。** 月額、年額、買い切りから選べます。",
          "**話者名、字幕の書き出し、Apple Watchでの録音を求めるジャーナリストや学生。** メーカーの機能一覧による。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "別の選択が向いている人",
        items: [
          "**Mac、Windows、Androidの利用者。** 公式サイトが扱うのはiPhone、iPad、Apple Watchです。",
          "**長い録音を無料で使いたい人。** 無料プランは各録音の最初の3分までです。",
          "**オープンソースが必須の人。** Ondiaはクローズドソースです。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応プラットフォーム",
          "料金／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Whisper Notes](/ja/power-local-llm/whisper-notes-review)",
            "対応プラットフォーム": "iPhone、iPad、Mac",
            "料金／ライセンス": "有料／クローズドソース",
            "主な違い": "話者ラベル付きでクラウド不要のオフライン文字起こし。iPhone、iPad、Apple silicon搭載Mac向け"
          },
          {
            "アプリ": "[Aiko](/ja/power-local-llm/aiko-review)",
            "対応プラットフォーム": "iPhone、iPad、Mac",
            "料金／ライセンス": "有料／クローズドソース",
            "主な違い": "買い切り価格とショートカット対応の、端末上のWhisper文字起こし"
          },
          {
            "アプリ": "[MacWhisper](/ja/power-local-llm/macwhisper-review)",
            "対応プラットフォーム": "Mac、iPhone、iPad",
            "料金／ライセンス": "無料枠あり／プロプライエタリ",
            "主な違い": "WhisperとParakeetによるローカル文字起こし。iPhone・iPad版あり"
          }
        ],
        note: "競合の情報は変わりやすいため、各アプリの料金、ライセンス、対応プラットフォームは各自の掲載ページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Ondiaはオフラインで動きますか？",
            a: "メーカーによれば、音声モデルを1回ダウンロードした後は、接続なしで端末上で文字起こしできます。"
          },
          {
            q: "音声はどこかにアップロードされますか？",
            a: "プライバシーポリシーによればされません。録音と文字起こしは端末内にとどまり、メーカーはそれらを受け取るサーバーを運用していません。挙げられているダウンロードはHugging Faceの音声モデルだけです。"
          },
          {
            q: "Ondiaは無料ですか？",
            a: "日本のApp Storeではインストール無料（「無料」と表示）です。無料プランは各録音の最初の3分を文字起こしし、Ondia Proで上限がなくなります。メーカーによれば月額$3.99、年額$17.99、買い切り$34.99です。"
          },
          {
            q: "Ondiaには何が必要ですか？",
            a: "App Storeの掲載ページではiOS 18.0以降、メーカーによれば最良の結果にはiPhone 13以降です。要約にはApple Intelligenceも必要です。"
          },
          {
            q: "Ondiaの最新バージョンは？",
            a: "App Storeはバージョン1.0.2（2026年12月13日付）を表示しています。2027年1月1日に確認しました。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "Ondiaは、話者名つきの文字起こしを端末上で、約100言語、アカウントなしで行いたいiPhone／iPadの利用者に向いています。各録音の最初の3分は無料で、長い録音、多くの書き出し形式、要約にはProが必要です。まず短い録音で試し、頼る前に結果を確認してください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[App StoreのOndia](https://apps.apple.com/jp/app/ondia-speech-to-text-offline/id6827977930) — バージョン1.0.2、価格、要件、リリースノート。2027年1月1日に確認。",
          "[Ondia公式サイト](https://getondia.com/) — 機能、プライバシー欄、料金、FAQ。2027年1月1日に確認。",
          "[Ondiaのプライバシーポリシー](https://getondia.com/privacy) — 2026年10月28日施行。",
          "[Ondiaの利用規約](https://getondia.com/terms) — 2026年10月28日施行。",
          "[Ondiaのサポートページ](https://getondia.com/support) — 動作環境とよくある質問。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Whisper Notesレビュー](/ja/power-local-llm/whisper-notes-review) — iPhone、iPad、Mac向けのオフライン文字起こし。",
          "[Aikoレビュー](/ja/power-local-llm/aiko-review) — Apple製品向けの端末上Whisper文字起こし。",
          "[MacWhisperレビュー](/ja/power-local-llm/macwhisper-review) — Mac、iPhone、iPad向けのローカルWhisper文字起こし。"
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
    theme: "Voice, Speech & Multimodal",
    title: "Análise do Ondia: transcrição offline com os falantes",
    seoTitle: "Análise do Ondia: transcrição offline com os falantes",
    intro: "O Ondia é um app gratuito para iPhone e iPad que, segundo o desenvolvedor, transcreve a voz no aparelho com o Whisper Large V3 Turbo. Esta análise se baseia na página da App Store, no site, na política de privacidade e nos termos.",
    metaDescription: "Análise do Ondia: voz para texto offline no iPhone e iPad com Whisper no aparelho e falantes identificados, cerca de 100 idiomas. Instalação e preços Pro.",
    twitterDescription: "Análise do Ondia: voz para texto offline no iPhone e iPad com Whisper no aparelho e falantes identificados, cerca de 100 idiomas. Instalação e preços Pro.",
    audience: "Donos de iPhone e iPad que querem saber o que o plano grátis do Ondia inclui, o que o Pro acrescenta, o que ele exige, que dados saem do aparelho segundo a política e quais afirmações as fontes deixam sem confirmação.",
    readTime: "7 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do Ondia",
    targetKeywords: [
      "ondia análise",
      "ondia app",
      "ondia speech to text offline",
      "ondia whisper",
      "ondia transcrição iphone",
      "ondia pro preço",
      "ondia privacidade",
      "ondia norvani"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Apple Watch"
    ],
    leadAnswerBlock: "**O Ondia transforma reuniões e aulas em texto com os falantes identificados por nome, no seu iPhone ou iPad, com Whisper Large V3 Turbo em cerca de 100 idiomas, e segundo o desenvolvedor nada é enviado.** Os primeiros 3 minutos de cada gravação são grátis; gravações mais longas, todos os formatos de exportação e os resumos exigem o Ondia Pro.",
    quickAnswerTop: {
      pt: {
        question: "O Ondia é grátis e realmente offline?",
        answer: "Segundo o desenvolvedor, ele é grátis para instalar e funciona offline depois de um download único do modelo de voz do Hugging Face, mas o plano grátis transcreve só os primeiros 3 minutos de cada gravação. Gravações mais longas, todos os formatos de exportação, exportação em lote e resumos exigem o Ondia Pro. O destaque segundo o desenvolvedor: o app mostra no aparelho quem disse o quê.",
        bullets: [
          "O desenvolvedor lista o Pro a $3.99 por mês, $17.99 por ano ou $34.99 uma vez, em dólares americanos.",
          "Segundo o desenvolvedor, ele exige iOS 18 ou posterior e funciona melhor no iPhone 13 ou mais novo.",
          "Os resumos exigem um aparelho com Apple Intelligence e fazem parte do Pro.",
          "Não há conta, e o desenvolvedor diz não ter servidor que receba suas gravações."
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
        label: "Antes de instalar o Ondia",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Ondia?",
        anchor: "what-is-ondia"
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
        label: "Como instalar o Ondia",
        anchor: "setup"
      },
      {
        label: "Modelos locais",
        anchor: "local-models"
      },
      {
        label: "Recursos",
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
        label: "Quem deve escolher outra opção",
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
            text: "O Ondia é um app gratuito para iPhone e iPad que, segundo o desenvolvedor, transcreve a voz no aparelho em cerca de 100 idiomas, com os primeiros 3 minutos de cada gravação grátis."
          },
          {
            type: "plain-terms",
            text: "Você instala o app, baixa o modelo de voz uma vez e grava ou importa áudio; segundo o desenvolvedor, nada é enviado, e o Pro libera gravações mais longas, mais exportações e resumos."
          }
        ],
        items: [
          "Manutenção: a versão 1.0.2 da App Store é de 13 de dezembro de 2026; o app foi lançado em 9 de novembro de 2026.",
          "Plano grátis: os primeiros 3 minutos de cada gravação, com rótulos de falantes, reprodução, edição e exportação em texto simples, segundo a seção de preços do desenvolvedor.",
          "Pro: duração ilimitada, todos os formatos de exportação, exportação em lote e resumos; $3.99 por mês, $17.99 por ano ou $34.99 uma vez, segundo o desenvolvedor.",
          "Rede: um download único do modelo do Hugging Face e compras tratadas pela Apple, segundo a política de privacidade."
        ],
        callouts: [
          {
            type: "note",
            text: "Sem teste prático: a PromptQuorum não executou o Ondia. As afirmações sobre privacidade, uso offline e precisão são do desenvolvedor."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Ondia",
        content: "**O Ondia é grátis para instalar; confira os preços do Pro antes de planejar transcrever uma reunião ou aula.**",
        items: [
          "Plano grátis: segundo os [termos](https://getondia.com/terms) e a [seção de preços](https://getondia.com/#pricing), ele transcreve os primeiros 3 minutos de cada gravação; o Pro é uma compra mensal, anual ou vitalícia.",
          "Aparelho: a [página da App Store](https://apps.apple.com/br/app/ondia-speech-to-text-offline/id6827977930) exige iOS 18.0 ou posterior, e a [página de suporte](https://getondia.com/support) diz que funciona melhor a partir do iPhone 13.",
          "Cuidado: segundo os [termos](https://getondia.com/terms), transcrições, rótulos de falantes e resumos podem ser imprecisos, e você só deve gravar outras pessoas onde a lei permitir e, se exigido, com consentimento. Esta análise não é aconselhamento jurídico.",
          "Alternativas: [Whisper Notes](/pt/power-local-llm/whisper-notes-review), [Aiko](/pt/power-local-llm/aiko-review) ou [MacWhisper](/pt/power-local-llm/macwhisper-review)."
        ],
        note: "Lido em 1º de janeiro de 2027."
      },
      overview: {
        id: "what-is-ondia",
        title: "O que é o Ondia?",
        content: [
          "**O Ondia é um gravador e transcritor de voz que, segundo o desenvolvedor, executa o modelo de voz Whisper Large V3 Turbo no iPhone ou iPad em vez de num servidor na nuvem.** O site cita identificação de falantes, reprodução palavra por palavra, vocabulário personalizado, pastas, visão de calendário, um app para Apple Watch, widgets e uma Live Activity durante a gravação.",
          "Ele é vendido na [App Store](https://apps.apple.com/br/app/ondia-speech-to-text-offline/id6827977930) como “Ondia: Speech to Text Offline” pela NORVANI HOLDINGS LLC e descrito em [getondia.com](https://getondia.com/). O site cobre iPhone, iPad e Apple Watch; nenhuma versão para Mac é descrita lá, então esta análise não cobre nenhuma."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**O Ondia é instalado pela App Store; não há outro download.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "iPhone e iPad",
            "Como obter": "[Página da App Store](https://apps.apple.com/br/app/ondia-speech-to-text-offline/id6827977930)"
          },
          {
            "Opção": "Site",
            "Como obter": "[getondia.com](https://getondia.com/)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[getondia.com/privacy](https://getondia.com/privacy)"
          },
          {
            "Opção": "Termos de uso",
            "Como obter": "[getondia.com/terms](https://getondia.com/terms)"
          },
          {
            "Opção": "Plano grátis",
            "Como obter": "Os primeiros 3 minutos de cada gravação, sem conta"
          },
          {
            "Opção": "Ondia Pro",
            "Como obter": "$3.99 por mês, $17.99 por ano ou $34.99 uma vez, segundo o desenvolvedor"
          }
        ],
        note: "Versão analisada: 1.0.2, com data de 13 de dezembro de 2026 segundo a consulta à App Store, que é a atualização mais recente do projeto na hora da verificação; a nota da versão só menciona um pedido de avaliação. O app tem 14.3 MB segundo a página, mais o download do modelo. O desenvolvedor informa preços em dólares americanos e diz que a App Store os mostra na sua moeda; as assinaturas renovam automaticamente até serem canceladas nos ajustes do iOS. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      requirements: {
        id: "requirements",
        title: "O que você precisa",
        content: [
          "**O Ondia exige iOS 18.0 ou posterior e, segundo o desenvolvedor, funciona melhor no iPhone 13 ou mais novo.**"
        ],
        columns: [
          "Item",
          "O que as fontes dizem"
        ],
        rows: [
          {
            Item: "Sistema operacional",
            "O que as fontes dizem": "iOS 18.0 ou posterior no iPhone e no iPad"
          },
          {
            Item: "Modelo de voz",
            "O que as fontes dizem": "Whisper Large V3 Turbo, baixado uma vez do Hugging Face"
          },
          {
            Item: "Aparelho",
            "O que as fontes dizem": "iPhone 13 ou mais novo recomendado; um app para Apple Watch inicia gravações pelo pulso"
          },
          {
            Item: "Resumos",
            "O que as fontes dizem": "Exigem um aparelho com Apple Intelligence e o Ondia Pro"
          },
          {
            Item: "Armazenamento",
            "O que as fontes dizem": "O app (14.3 MB na App Store) mais o modelo e suas gravações"
          },
          {
            Item: "Idiomas",
            "O que as fontes dizem": "Cerca de 100 idiomas de transcrição segundo o desenvolvedor, incluindo japonês e coreano; o site está em inglês e espanhol"
          }
        ],
        note: "Não há números publicados de velocidade de transcrição, bateria ou precisão, então o desempenho no seu aparelho é desconhecido."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Ondia",
        content: [
          "**A ordem segue o site e a página de suporte do desenvolvedor.**"
        ],
        numberedItems: [
          "Instale o Ondia pela [App Store](https://apps.apple.com/br/app/ondia-speech-to-text-offline/id6827977930) em um iPhone ou iPad com iOS 18 ou posterior.",
          "Abra o app e baixe uma vez o modelo de voz enquanto estiver online.",
          "Permita o acesso ao microfone na primeira gravação.",
          "Grave, ou importe um áudio ou vídeo de Arquivos, Fotos ou do menu compartilhar de outro app.",
          "Renomeie os falantes e exporte a transcrição; o plano grátis exporta texto simples."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais",
        itemHeadings: true,
        columns: [
          "Tarefa",
          "Modelo ou serviço",
          "Onde roda"
        ],
        rows: [
          {
            Tarefa: "Transcrição",
            "Modelo ou serviço": "Whisper Large V3 Turbo",
            "Onde roda": "No iPhone ou iPad"
          },
          {
            Tarefa: "Falantes",
            "Modelo ou serviço": "Embutido no app",
            "Onde roda": "No aparelho"
          },
          {
            Tarefa: "Resumos (Pro)",
            "Modelo ou serviço": "Apple Intelligence",
            "Onde roda": "Aparelhos compatíveis"
          },
          {
            Tarefa: "Download do modelo",
            "Modelo ou serviço": "Hugging Face, uma vez",
            "Onde roda": "Precisa de conexão"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**Estes são os recursos descritos pela página da loja e pelo site do desenvolvedor.**"
        ],
        items: [
          "**Transcrição no aparelho.** Whisper Large V3 Turbo, segundo o desenvolvedor, em cerca de 100 idiomas, após um download único do modelo.",
          "**Identificação de falantes.** Separa as vozes no aparelho, com nomes de falantes editáveis que passam para as exportações.",
          "**Reprodução e edição.** Texto destacado palavra por palavra durante a reprodução, edição no local, vocabulário personalizado e localizar e substituir em todas as notas.",
          "**Importação e exportação.** Gravar ou importar áudio e vídeo, inclusive pelo menu de compartilhamento; exportar para TXT, SRT, VTT, Markdown, PDF, Word e áudio, com o plano grátis limitado a texto simples.",
          "**Resumos.** Visão geral, pontos principais e tarefas pela Apple Intelligence em aparelhos compatíveis, incluídos no Pro.",
          "**Apple Watch, widgets e Live Activity.** Iniciar uma gravação pelo pulso, pela tela de início, pela tela de bloqueio ou pela central de controle."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Notas de reunião.** Grave, troque “Speaker 1” pelo nome real e exporte o texto.",
          "**Aula.** Adicione nomes e termos técnicos ao vocabulário próprio antes de gravar.",
          "**Legendas.** Importe um vídeo e exporte em SRT ou VTT (Pro).",
          "**Pelo pulso.** Inicie a gravação pelo app do Apple Watch com o celular na mochila."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Esperar uma reunião inteira de graça.** O plano grátis transcreve os primeiros 3 minutos de cada gravação.",
          "**Gravar outras pessoas sem perguntar.** Segundo os termos, só onde a lei permitir e, se necessário, com consentimento; não é aconselhamento jurídico.",
          "**Ficar offline antes de baixar o modelo.** Baixe-o uma vez primeiro.",
          "**Aceitar a transcrição sem revisar.** Segundo os termos, transcrições, falantes e resumos podem conter erros.",
          "**Apagar o app para cancelar.** Segundo o suporte, a assinatura é cancelada nos Ajustes do iOS."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo a política de privacidade, em vigor desde 28 de outubro de 2026, o Ondia não tem conta, não coleta dados pessoais, não usa análise nem publicidade e não opera servidores que recebam seu conteúdo.** O desenvolvedor diz que gravações, transcrições, resumos, pastas e vocabulário ficam armazenados só no aparelho e que ele não consegue acessá-los.",
          "O que sai do aparelho segundo a mesma política: os modelos de voz são baixados do Hugging Face, que pode ver o endereço IP do seu aparelho, e as compras são processadas pela Apple. Segundo a política, o microfone só é usado quando você inicia uma gravação."
        ],
        callouts: [
          {
            type: "note",
            text: "São afirmações do desenvolvedor, não resultados de auditoria."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Donos de iPhone e iPad que querem transcrição privada** de notas de voz curtas e aceitam o limite grátis de 3 minutos por gravação.",
          "**Quem precisa transcrever reuniões ou aulas longas** e está disposto a pagar o Pro, por mês, por ano ou uma vez.",
          "**Jornalistas e estudantes** que querem nomes de falantes, exportação de legendas e gravação pelo Apple Watch, segundo a lista de recursos do desenvolvedor."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Quem deve escolher outra opção",
        items: [
          "**Usuários de Mac, Windows ou Android.** O site do desenvolvedor trata de iPhone, iPad e Apple Watch.",
          "**Quem precisa de gravações longas sem pagar.** O plano grátis cobre os primeiros 3 minutos de cada uma.",
          "**Quem exige código aberto.** O Ondia é de código fechado."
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
            App: "[Whisper Notes](/pt/power-local-llm/whisper-notes-review)",
            Plataformas: "iPhone, iPad, Mac",
            "Preço / licença": "Pago / código fechado",
            "Principal diferença": "Voz para texto offline para iPhone, iPad e Mac com chip Apple, com rótulos de falantes e sem nuvem"
          },
          {
            App: "[Aiko](/pt/power-local-llm/aiko-review)",
            Plataformas: "iPhone, iPad, Mac",
            "Preço / licença": "Pago / código fechado",
            "Principal diferença": "Transcrição Whisper no aparelho com preço único e suporte a Atalhos"
          },
          {
            App: "[MacWhisper](/pt/power-local-llm/macwhisper-review)",
            Plataformas: "Mac, iPhone, iPad",
            "Preço / licença": "Plano grátis / proprietário",
            "Principal diferença": "Transcrição local com Whisper e Parakeet, com edição para iPhone e iPad"
          }
        ],
        note: "Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas de cada app na própria página."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Ondia funciona offline?",
            a: "Segundo o desenvolvedor, sim depois que o modelo de voz é baixado uma vez; a transcrição roda então no aparelho sem conexão."
          },
          {
            q: "Meu áudio é enviado para algum lugar?",
            a: "Segundo a política de privacidade, não: gravações e transcrições ficam no aparelho, e o desenvolvedor não opera servidor que as receba. O único download citado é o modelo de voz do Hugging Face."
          },
          {
            q: "O Ondia é grátis?",
            a: "Grátis para instalar na App Store do Brasil (“Grátis”). O plano grátis transcreve os primeiros 3 minutos de cada gravação; o Ondia Pro tira o limite, segundo o desenvolvedor a $3.99 por mês, $17.99 por ano ou $34.99 uma vez."
          },
          {
            q: "O que o Ondia exige?",
            a: "iOS 18.0 ou posterior segundo a página da App Store e, segundo o desenvolvedor, um iPhone 13 ou mais novo para melhores resultados. Os resumos exigem também Apple Intelligence."
          },
          {
            q: "Qual é a versão mais recente do Ondia?",
            a: "A App Store mostra a versão 1.0.2 de 13 de dezembro de 2026. Verificado em 1º de janeiro de 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "O Ondia serve para donos de iPhone e iPad que querem transcrições com falantes identificados feitas no aparelho, em cerca de 100 idiomas e sem conta. Os primeiros 3 minutos de cada gravação são grátis; gravações longas, a maioria das exportações e os resumos exigem o Pro. Teste primeiro uma gravação curta e revise a transcrição antes de confiar nela."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Ondia na App Store](https://apps.apple.com/br/app/ondia-speech-to-text-offline/id6827977930) — versão 1.0.2, preço, requisitos e nota da versão, verificados em 1º de janeiro de 2027.",
          "[Site do Ondia](https://getondia.com/) — recursos, seção de privacidade, preços e perguntas frequentes, verificados em 1º de janeiro de 2027.",
          "[Política de privacidade do Ondia](https://getondia.com/privacy) — em vigor desde 28 de outubro de 2026.",
          "[Termos de uso do Ondia](https://getondia.com/terms) — em vigor desde 28 de outubro de 2026.",
          "[Página de suporte do Ondia](https://getondia.com/support) — requisitos e perguntas comuns."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Whisper Notes](/pt/power-local-llm/whisper-notes-review) — voz para texto offline para iPhone, iPad e Mac.",
          "[Análise do Aiko](/pt/power-local-llm/aiko-review) — transcrição Whisper no aparelho para dispositivos Apple.",
          "[Análise do MacWhisper](/pt/power-local-llm/macwhisper-review) — transcrição Whisper local para Mac, iPhone e iPad."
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
    theme: "Voice, Speech & Multimodal",
    title: "مراجعة Ondia: تفريغ دون إنترنت بأسماء المتحدثين",
    seoTitle: "مراجعة Ondia: تفريغ دون إنترنت بأسماء المتحدثين",
    intro: "Ondia تطبيق مجاني لـ iPhone وiPad يحوّل الكلام إلى نص على الجهاز، بحسب مطوّره، باستخدام Whisper Large V3 Turbo. تستند هذه المراجعة إلى صفحة App Store والموقع الرسمي وسياسة الخصوصية والشروط.",
    metaDescription: "مراجعة Ondia: تحويل الكلام إلى نص دون إنترنت على iPhone وiPad بنموذج Whisper على الجهاز مع أسماء المتحدثين ونحو 100 لغة. التثبيت وأسعار Pro والحدود.",
    twitterDescription: "مراجعة Ondia: تحويل الكلام إلى نص دون إنترنت على iPhone وiPad بنموذج Whisper على الجهاز مع أسماء المتحدثين ونحو 100 لغة. التثبيت وأسعار Pro والحدود.",
    audience: "مستخدمو iPhone وiPad الذين يريدون معرفة ما تشمله الخطة المجانية في Ondia، وما يضيفه Pro، وما يتطلبه التطبيق، وما البيانات التي تغادر الجهاز بحسب سياسته، وما الادعاءات التي تتركها المصادر دون تأكيد.",
    readTime: "7 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Ondia",
    targetKeywords: [
      "مراجعة ondia",
      "تطبيق ondia",
      "ondia speech to text offline",
      "ondia whisper",
      "ondia تفريغ صوتي iphone",
      "سعر ondia pro",
      "خصوصية ondia",
      "ondia norvani"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Apple Watch"
    ],
    leadAnswerBlock: "**يحوّل Ondia الاجتماعات والمحاضرات إلى نص بأسماء المتحدثين على iPhone أو iPad نفسه، باستخدام Whisper Large V3 Turbo وبنحو 100 لغة، ويقول مطوّره إن شيئًا لا يُرفع.** أول 3 دقائق من كل تسجيل مجانية؛ أما التسجيلات الأطول وكل صيغ التصدير والملخصات فتتطلب Ondia Pro.",
    quickAnswerTop: {
      ar: {
        question: "هل Ondia مجاني ويعمل فعلًا دون إنترنت؟",
        answer: "بحسب المطوّر، التثبيت مجاني ويعمل دون إنترنت بعد تنزيل نموذج الصوت مرة واحدة من Hugging Face، لكن الخطة المجانية تفرّغ الدقائق الثلاث الأولى فقط من كل تسجيل. أما التسجيلات الأطول وجميع صيغ التصدير والتصدير الجماعي والملخصات فتتطلب Ondia Pro. وأبرز ما يذكره المطوّر: يحدد على الجهاز من قال ماذا.",
        bullets: [
          "يذكر المطوّر أن Pro بسعر $3.99 شهريًا أو $17.99 سنويًا أو $34.99 مرة واحدة، بالدولار الأمريكي.",
          "بحسب المطوّر يتطلب iOS 18 أو أحدث ويعمل بأفضل صورة على iPhone 13 أو أحدث.",
          "تتطلب الملخصات جهازًا يدعم Apple Intelligence وهي جزء من Pro.",
          "لا يوجد حساب، ويقول المطوّر إنه لا يشغّل خادمًا يستقبل تسجيلاتك."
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
        label: "قبل تثبيت Ondia",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Ondia؟",
        anchor: "what-is-ondia"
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
        label: "تثبيت Ondia",
        anchor: "setup"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "الميزات",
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
        label: "من الأفضل له خيار آخر",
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
            text: "Ondia تطبيق مجاني لـ iPhone وiPad يحوّل الكلام إلى نص على الجهاز، بحسب مطوّره، بنحو 100 لغة، مع أول 3 دقائق من كل تسجيل مجانًا."
          },
          {
            type: "plain-terms",
            text: "تثبّت التطبيق وتنزّل نموذج الصوت مرة واحدة ثم تسجّل أو تستورد الصوت؛ وبحسب المطوّر لا يُرفع شيء، ويفتح Pro التسجيلات الأطول والمزيد من صيغ التصدير والملخصات."
          }
        ],
        items: [
          "الصيانة: إصدار App Store 1.0.2 مؤرَّخ 13 ديسمبر 2026، وصدر التطبيق أول مرة في 9 نوفمبر 2026.",
          "الخطة المجانية: أول 3 دقائق من كل تسجيل، مع وسوم المتحدثين والتشغيل والتحرير والتصدير بنص عادي، بحسب قسم الأسعار لدى المطوّر.",
          "Pro: مدة غير محدودة وجميع صيغ التصدير والتصدير الجماعي والملخصات؛ $3.99 شهريًا أو $17.99 سنويًا أو $34.99 مرة واحدة، بحسب المطوّر.",
          "الشبكة: تنزيل واحد للنموذج من Hugging Face، والمشتريات تعالجها Apple، بحسب سياسة الخصوصية."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نجرّبه عمليًا: لم يشغّل PromptQuorum تطبيق Ondia. وما يرد عن الخصوصية والعمل دون إنترنت والدقة هو قول المطوّر."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Ondia",
        content: "**تثبيت Ondia مجاني؛ راجع أسعار Pro قبل أن تخطط لتفريغ اجتماع أو محاضرة.**",
        items: [
          "الخطة المجانية: بحسب [الشروط](https://getondia.com/terms) و[قسم الأسعار](https://getondia.com/#pricing) تفرّغ أول 3 دقائق من كل تسجيل؛ وPro شراء شهري أو سنوي أو مدى الحياة.",
          "الجهاز: تشترط [صفحة App Store](https://apps.apple.com/us/app/ondia-speech-to-text-offline/id6827977930) نظام iOS 18.0 أو أحدث، وتقول [صفحة الدعم](https://getondia.com/support) إنه يعمل على أفضل وجه من iPhone 13 فما فوق.",
          "احترس: بحسب [الشروط](https://getondia.com/terms) قد تكون التفريغات ووسوم المتحدثين والملخصات غير دقيقة، ولا يجوز تسجيل الآخرين إلا حيث يسمح القانون وبموافقتهم عند اللزوم. وهذه المراجعة ليست استشارة قانونية.",
          "البدائل: [Whisper Notes](/ar/power-local-llm/whisper-notes-review) أو [Aiko](/ar/power-local-llm/aiko-review) أو [MacWhisper](/ar/power-local-llm/macwhisper-review)."
        ],
        note: "قُرئت في 1 يناير 2027."
      },
      overview: {
        id: "what-is-ondia",
        title: "ما هو Ondia؟",
        content: [
          "**Ondia مسجّل صوت ومحوّل كلام إلى نص يشغّل، بحسب مطوّره، نموذج الصوت Whisper Large V3 Turbo على iPhone أو iPad بدل خادم سحابي.** يذكر الموقع التعرف على المتحدثين والتشغيل كلمةً بكلمة ومفردات مخصصة ومجلدات وعرض تقويم وتطبيق Apple Watch وأدوات وLive Activity أثناء التسجيل.",
          "يُباع على [App Store](https://apps.apple.com/sa/app/ondia-speech-to-text-offline/id6827977930) باسم «Ondia: Speech to Text Offline» من NORVANI HOLDINGS LLC ويُعرَّف به في [getondia.com](https://getondia.com/). يغطي الموقع iPhone وiPad وApple Watch ولا يصف نسخة لنظام Mac، لذا لا تغطي هذه المراجعة نسخة Mac."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيف تحصل عليه",
        content: [
          "**يُثبَّت Ondia من App Store؛ ولا يُعرض تنزيل آخر.**"
        ],
        columns: [
          "الخيار",
          "كيف تحصل عليه"
        ],
        rows: [
          {
            "الخيار": "iPhone وiPad",
            "كيف تحصل عليه": "[صفحة App Store](https://apps.apple.com/sa/app/ondia-speech-to-text-offline/id6827977930)"
          },
          {
            "الخيار": "الموقع",
            "كيف تحصل عليه": "[getondia.com](https://getondia.com/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيف تحصل عليه": "[getondia.com/privacy](https://getondia.com/privacy)"
          },
          {
            "الخيار": "شروط الاستخدام",
            "كيف تحصل عليه": "[getondia.com/terms](https://getondia.com/terms)"
          },
          {
            "الخيار": "الخطة المجانية",
            "كيف تحصل عليه": "أول 3 دقائق من كل تسجيل، دون حساب"
          },
          {
            "الخيار": "Ondia Pro",
            "كيف تحصل عليه": "$3.99 شهريًا أو $17.99 سنويًا أو $34.99 مرة واحدة، بحسب المطوّر"
          }
        ],
        note: "الإصدار المفحوص: 1.0.2 بتاريخ 13 ديسمبر 2026 بحسب استعلام App Store، وهو آخر تحديث من المصدر وقت الفحص؛ وتذكر ملاحظة الإصدار طلب التقييم فقط. حجم التطبيق 14.3 MB بحسب الصفحة، يضاف إليه تنزيل النموذج. يذكر المطوّر الأسعار بالدولار الأمريكي ويقول إن App Store يعرضها بعملتك؛ وتتجدد الاشتراكات تلقائيًا حتى تُلغى من إعدادات iOS."
      },
      requirements: {
        id: "requirements",
        title: "ما تحتاجه",
        content: [
          "**يتطلب Ondia نظام iOS 18.0 أو أحدث، وبحسب المطوّر يعمل بأفضل صورة على iPhone 13 أو أحدث.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "نظام التشغيل",
            "ما تقوله المصادر": "iOS 18.0 أو أحدث على iPhone وiPad"
          },
          {
            "البند": "نموذج الصوت",
            "ما تقوله المصادر": "Whisper Large V3 Turbo، يُنزَّل مرة واحدة من Hugging Face"
          },
          {
            "البند": "الجهاز",
            "ما تقوله المصادر": "يُوصى بـ iPhone 13 أو أحدث؛ ويبدأ تطبيق Apple Watch التسجيل من المعصم"
          },
          {
            "البند": "الملخصات",
            "ما تقوله المصادر": "تتطلب جهازًا يدعم Apple Intelligence وOndia Pro"
          },
          {
            "البند": "التخزين",
            "ما تقوله المصادر": "التطبيق (14.3 MB على App Store) إضافةً إلى النموذج وتسجيلاتك"
          },
          {
            "البند": "اللغات",
            "ما تقوله المصادر": "نحو 100 لغة تفريغ بحسب المطوّر، منها اليابانية والكورية؛ والموقع بالإنجليزية والإسبانية"
          }
        ],
        note: "لا تُنشر أرقام لسرعة التفريغ أو البطارية أو الدقة، لذا فالأداء على جهازك غير معروف."
      },
      setup: {
        id: "setup",
        title: "تثبيت Ondia",
        content: [
          "**الترتيب يتبع موقع المطوّر وصفحة الدعم.**"
        ],
        numberedItems: [
          "ثبّت Ondia من [App Store](https://apps.apple.com/us/app/ondia-speech-to-text-offline/id6827977930) على iPhone أو iPad بنظام iOS 18 أو أحدث.",
          "افتح التطبيق ونزّل نموذج الصوت مرة واحدة وأنت متصل.",
          "اسمح بالوصول إلى الميكروفون عند أول تسجيل.",
          "سجّل، أو استورد ملف صوت أو فيديو من «الملفات» أو «الصور» أو قائمة المشاركة في تطبيق آخر.",
          "أعد تسمية المتحدثين ثم صدّر النص؛ تصدّر الخطة المجانية نصًا عاديًا."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        itemHeadings: true,
        columns: [
          "المهمة",
          "النموذج أو الخدمة",
          "مكان التشغيل"
        ],
        rows: [
          {
            "المهمة": "التفريغ",
            "النموذج أو الخدمة": "Whisper Large V3 Turbo",
            "مكان التشغيل": "على iPhone أو iPad"
          },
          {
            "المهمة": "تمييز المتحدثين",
            "النموذج أو الخدمة": "مدمج في التطبيق",
            "مكان التشغيل": "على الجهاز"
          },
          {
            "المهمة": "الملخصات (Pro)",
            "النموذج أو الخدمة": "Apple Intelligence",
            "مكان التشغيل": "الأجهزة الداعمة"
          },
          {
            "المهمة": "تنزيل النموذج",
            "النموذج أو الخدمة": "Hugging Face مرة واحدة",
            "مكان التشغيل": "يحتاج اتصالًا"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**هذه الوظائف كما تصفها صفحة المتجر وموقع المطوّر.**"
        ],
        items: [
          "**تفريغ على الجهاز.** Whisper Large V3 Turbo بحسب المطوّر، بنحو 100 لغة، بعد تنزيل النموذج مرة واحدة.",
          "**التعرف على المتحدثين.** يفصل الأصوات على الجهاز، مع أسماء متحدثين قابلة للتعديل تنتقل إلى الملفات المصدَّرة.",
          "**التشغيل والتحرير.** يُبرَز النص كلمةً بكلمة أثناء التشغيل، مع تحرير في مكانه ومفردات مخصصة وبحث واستبدال عبر كل الملاحظات.",
          "**الاستيراد والتصدير.** تسجيل الصوت والفيديو أو استيرادهما، ومنها عبر قائمة المشاركة؛ والتصدير إلى TXT وSRT وVTT وMarkdown وPDF وWord وصوت، مع حصر الخطة المجانية بالنص العادي.",
          "**الملخصات.** نظرة عامة ونقاط رئيسية وبنود عمل عبر Apple Intelligence على الأجهزة المدعومة، وهي مضمّنة في Pro.",
          "**Apple Watch والأدوات وLive Activity.** ابدأ التسجيل من المعصم أو الشاشة الرئيسية أو شاشة القفل أو مركز التحكم."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**محضر اجتماع.** سجّل ثم غيّر “Speaker 1” إلى الاسم الحقيقي وصدّر النص.",
          "**محاضرة.** أضف الأسماء والمصطلحات إلى المفردات المخصصة قبل التسجيل.",
          "**ترجمة مكتوبة.** استورد فيديو وصدّره بصيغة SRT أو VTT (Pro).",
          "**من المعصم.** ابدأ التسجيل بتطبيق Apple Watch والهاتف في حقيبتك."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**توقع اجتماع كامل مجانًا.** تفرّغ الخطة المجانية أول 3 دقائق من كل تسجيل.",
          "**تسجيل الآخرين دون استئذان.** تنص الشروط على التسجيل حيث يسمح القانون فقط وبموافقة عند اللزوم؛ وهذا ليس مشورة قانونية.",
          "**قطع الاتصال قبل تنزيل النموذج.** نزّله مرة أولًا.",
          "**اعتماد النص دون مراجعة.** تقول الشروط إن النص ووسوم المتحدثين والملخصات قد لا تكون دقيقة.",
          "**حذف التطبيق لإنهاء الاشتراك.** تقول صفحة الدعم إن الإلغاء يتم من إعدادات iOS."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**بحسب سياسة الخصوصية السارية منذ 28 أكتوبر 2026، لا يملك Ondia حسابًا ولا يجمع بيانات شخصية ولا يستخدم تحليلات أو إعلانات ولا يشغّل خوادم تستقبل محتواك.** ويقول المطوّر إن التسجيلات والتفريغات والملخصات والمجلدات والمفردات تُخزَّن على الجهاز فقط وإنه لا يستطيع الوصول إليها.",
          "وبحسب السياسة نفسها، ما يغادر الجهاز هو: تنزيل نماذج الصوت من Hugging Face الذي يستطيع رؤية عنوان IP الخاص بجهازك، ومعالجة Apple للمشتريات. وتقول السياسة إن الميكروفون يُستخدم فقط عندما تبدأ تسجيلًا."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه أقوال المطوّر وليست نتائج تدقيق."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**مستخدمو iPhone وiPad الذين يريدون تفريغًا خاصًا** للمذكرات الصوتية القصيرة ويتقبلون حدّ الدقائق الثلاث المجانية لكل تسجيل.",
          "**من يحتاجون إلى تفريغ اجتماعات أو محاضرات طويلة** ومستعدون لدفع ثمن Pro، شهريًا أو سنويًا أو مرة واحدة.",
          "**الصحفيون والطلاب** الذين يريدون أسماء المتحدثين وتصدير الترجمات والتسجيل من Apple Watch، بحسب قائمة ميزات المطوّر."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "من الأفضل له خيار آخر",
        items: [
          "**مستخدمو Mac أو Windows أو Android.** يتناول موقع المطوّر iPhone وiPad وApple Watch.",
          "**من يريد تسجيلات طويلة مجانًا.** تغطي الخطة المجانية أول 3 دقائق من كل تسجيل.",
          "**من يشترط المصدر المفتوح.** Ondia مغلق المصدر."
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
            "الفرق الرئيسي": "تحويل كلام إلى نص دون إنترنت لـ iPhone وiPad وMac بمعالج Apple، مع وسوم المتحدثين ودون سحابة"
          },
          {
            "التطبيق": "[Aiko](/ar/power-local-llm/aiko-review)",
            "المنصات": "iPhone وiPad وMac",
            "السعر / الترخيص": "مدفوع / مغلق المصدر",
            "الفرق الرئيسي": "تفريغ Whisper على الجهاز بسعر لمرة واحدة ودعم الاختصارات"
          },
          {
            "التطبيق": "[MacWhisper](/ar/power-local-llm/macwhisper-review)",
            "المنصات": "Mac وiPhone وiPad",
            "السعر / الترخيص": "مستوى مجاني / ملكية خاصة",
            "الفرق الرئيسي": "تفريغ محلي بـ Whisper وParakeet، مع إصدار لـ iPhone وiPad"
          }
        ],
        note: "تتغير بيانات المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل Ondia دون إنترنت؟",
            a: "بحسب المطوّر نعم بعد تنزيل نموذج الصوت مرة واحدة؛ ثم يعمل التفريغ على الجهاز دون اتصال."
          },
          {
            q: "هل يُرفع صوتي إلى أي مكان؟",
            a: "بحسب سياسة الخصوصية لا: تبقى التسجيلات والتفريغات على الجهاز، ولا يشغّل المطوّر خادمًا يستقبلها. والتنزيل الوحيد المذكور هو نموذج الصوت من Hugging Face."
          },
          {
            q: "هل Ondia مجاني؟",
            a: "مجاني للتثبيت على App Store الأمريكي. تفرّغ الخطة المجانية أول 3 دقائق من كل تسجيل؛ ويزيل Ondia Pro هذا الحد بسعر $3.99 شهريًا أو $17.99 سنويًا أو $34.99 مرة واحدة بحسب المطوّر."
          },
          {
            q: "ماذا يحتاج Ondia؟",
            a: "iOS 18.0 أو أحدث بحسب صفحة App Store، وبحسب المطوّر iPhone 13 أو أحدث لأفضل النتائج. وتتطلب الملخصات أيضًا Apple Intelligence."
          },
          {
            q: "ما أحدث إصدار من Ondia؟",
            a: "يعرض App Store الإصدار 1.0.2 بتاريخ 13 ديسمبر 2026. فُحص في 1 يناير 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Ondia مالكي iPhone وiPad الذين يريدون تفريغًا بأسماء المتحدثين يُنجز على الجهاز، بنحو 100 لغة ودون حساب. أول 3 دقائق من كل تسجيل مجانية؛ والتسجيلات الأطول ومعظم صيغ التصدير والملخصات تتطلب Pro. جرّب تسجيلًا قصيرًا أولًا وراجع النص قبل الاعتماد عليه."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[Ondia على App Store](https://apps.apple.com/sa/app/ondia-speech-to-text-offline/id6827977930) — الإصدار 1.0.2 والسعر والمتطلبات وملاحظة الإصدار، فُحصت في 1 يناير 2027.",
          "[موقع Ondia](https://getondia.com/) — الميزات وقسم الخصوصية والأسعار والأسئلة الشائعة، فُحص في 1 يناير 2027.",
          "[سياسة خصوصية Ondia](https://getondia.com/privacy) — سارية منذ 28 أكتوبر 2026.",
          "[شروط استخدام Ondia](https://getondia.com/terms) — سارية منذ 28 أكتوبر 2026.",
          "[صفحة دعم Ondia](https://getondia.com/support) — متطلبات الأجهزة والأسئلة الشائعة."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Whisper Notes](/ar/power-local-llm/whisper-notes-review) — تحويل كلام إلى نص دون إنترنت لـ iPhone وiPad وMac.",
          "[مراجعة Aiko](/ar/power-local-llm/aiko-review) — تفريغ Whisper على الجهاز لأجهزة Apple.",
          "[مراجعة MacWhisper](/ar/power-local-llm/macwhisper-review) — تفريغ Whisper محلي لـ Mac وiPhone وiPad."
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
    theme: "Voice, Speech & Multimodal",
    title: "Ondia 评测：带说话人姓名的离线转写",
    seoTitle: "Ondia 评测：带说话人姓名的离线转写",
    intro: "Ondia 是一款免费的 iPhone 和 iPad 应用，据开发者称，它在设备上用 Whisper Large V3 Turbo 把语音转成文字。本评测依据其 App Store 页面、官网、隐私政策和使用条款。",
    metaDescription: "Ondia 评测：在 iPhone 和 iPad 设备上运行 Whisper 的离线语音转文字应用，可为说话人命名，支持约 100 种语言。介绍安装步骤、Pro 价格和免费版限制。",
    twitterDescription: "Ondia 评测：在 iPhone 和 iPad 设备上运行 Whisper 的离线语音转文字应用，可为说话人命名，支持约 100 种语言。介绍安装步骤、Pro 价格和免费版限制。",
    audience: "想了解Ondia免费版包含什么、Pro增加了什么、需要什么设备、隐私政策说哪些数据会离开设备，以及哪些说法来源尚未证实的iPhone和iPad用户。",
    readTime: "阅读约7分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Ondia评测",
    targetKeywords: [
      "ondia 评测",
      "ondia 应用",
      "ondia speech to text offline",
      "ondia whisper",
      "ondia iphone 转写",
      "ondia pro 价格",
      "ondia 隐私",
      "ondia norvani"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Apple Watch"
    ],
    leadAnswerBlock: "**Ondia 在你的 iPhone 或 iPad 上把会议和课堂转成带说话人姓名的文字，使用 Whisper Large V3 Turbo，支持约 100 种语言，开发者称不上传任何内容。** 每段录音前 3 分钟免费；更长的录音、全部导出格式和摘要需要 Ondia Pro。",
    quickAnswerTop: {
      zh: {
        question: "Ondia是免费的，而且真的能离线使用吗？",
        answer: "据开发者称，安装免费，从Hugging Face一次性下载语音模型后可离线使用，但免费版只转写每段录音的前3分钟。更长的录音、所有导出格式、批量导出和摘要需要Ondia Pro。开发者介绍的亮点：在设备上区分谁说了什么。",
        bullets: [
          "开发者列出的Pro价格为每月$3.99、每年$17.99或一次性$34.99，均为美元。",
          "据开发者称，它需要iOS 18或更高版本，在iPhone 13或更新机型上表现最佳。",
          "摘要需要支持Apple Intelligence的设备，并包含在Pro中。",
          "无需账号，开发者称自己没有接收你录音的服务器。"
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
        label: "安装Ondia之前",
        anchor: "before-you-install"
      },
      {
        label: "Ondia是什么？",
        anchor: "what-is-ondia"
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
        label: "安装 Ondia",
        anchor: "setup"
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
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "适合哪些人",
        anchor: "who-should-use"
      },
      {
        label: "哪些人应考虑其他应用",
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
            text: "Ondia是一款免费的iPhone和iPad应用，据开发者称，它在设备上转写约100种语言的语音，每段录音的前3分钟免费。"
          },
          {
            type: "plain-terms",
            text: "安装应用、下载一次语音模型，然后录音或导入音频；据开发者称不会上传任何内容，Pro可解锁更长的录音、更多导出格式和摘要。"
          }
        ],
        items: [
          "维护情况：App Store 版本 1.0.2 日期为 2026年12月13日；应用首次发布于 2026年11月9日。",
          "免费版：每段录音的前3分钟，含说话人标签、播放与编辑以及纯文本导出（据开发者的定价部分）。",
          "Pro：不限录音时长、所有导出格式、批量导出和摘要；每月$3.99、每年$17.99或一次性$34.99（据开发者）。",
          "网络：从Hugging Face一次性下载模型，购买由苹果处理（据隐私政策）。"
        ],
        callouts: [
          {
            type: "note",
            text: "未经实机测试：PromptQuorum 没有运行过 Ondia。本页关于隐私、离线和准确度的说法来自开发者。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装Ondia之前",
        content: "**Ondia 可免费安装；计划转写会议或课程前，请先查看 Pro 价格。**",
        items: [
          "免费版：据[使用条款](https://getondia.com/terms)和[定价部分](https://getondia.com/#pricing)，转写每段录音的前 3 分钟；Pro 分月付、年付和买断。",
          "设备：[App Store 页面](https://apps.apple.com/us/app/ondia-speech-to-text-offline/id6827977930)要求 iOS 18.0 或更高版本，[支持页面](https://getondia.com/support)称 iPhone 13 及更新机型效果最佳。",
          "注意：据[条款](https://getondia.com/terms)，转写、说话人标签和摘要可能不准确，录制他人只能在法律允许且需要时取得同意的情况下进行。本评测不构成法律建议。",
          "替代方案：[Whisper Notes](/zh/power-local-llm/whisper-notes-review)、[Aiko](/zh/power-local-llm/aiko-review)或[MacWhisper](/zh/power-local-llm/macwhisper-review)。"
        ],
        note: "查阅于 2027年1月1日。"
      },
      overview: {
        id: "what-is-ondia",
        title: "Ondia是什么？",
        content: [
          "**Ondia是一款录音和转写应用，据开发者称，它在iPhone或iPad上运行Whisper Large V3 Turbo语音模型，而不是使用云服务器。** 官网列出了说话人识别、逐词高亮播放、自定义词汇、文件夹、日历视图、Apple Watch应用、小组件以及录音时的实时活动。",
          "它在[App Store](https://apps.apple.com/us/app/ondia-speech-to-text-offline/id6827977930)上的名称为“Ondia: Speech to Text Offline”，由NORVANI HOLDINGS LLC发布，并在[getondia.com](https://getondia.com/)上介绍。官网涵盖iPhone、iPad和Apple Watch，没有描述Mac版本，因此本评测也不涉及Mac版。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**Ondia通过App Store安装；没有其他下载方式。**"
        ],
        columns: [
          "方式",
          "获取途径"
        ],
        rows: [
          {
            "方式": "iPhone和iPad",
            "获取途径": "[App Store页面](https://apps.apple.com/us/app/ondia-speech-to-text-offline/id6827977930)"
          },
          {
            "方式": "官网",
            "获取途径": "[getondia.com](https://getondia.com/)"
          },
          {
            "方式": "隐私政策",
            "获取途径": "[getondia.com/privacy](https://getondia.com/privacy)"
          },
          {
            "方式": "使用条款",
            "获取途径": "[getondia.com/terms](https://getondia.com/terms)"
          },
          {
            "方式": "免费版",
            "获取途径": "每段录音的前3分钟，无需账号"
          },
          {
            "方式": "Ondia Pro",
            "获取途径": "每月$3.99、每年$17.99或一次性$34.99（据开发者）"
          }
        ],
        note: "核查的版本：1.0.2，据App Store查询日期为2026年12月13日，是核查时最新的上游更新；其更新说明只提到评分提示。据页面，应用大小为14.3 MB，另需下载模型。开发者以美元标价，并称App Store会按你所在地区的货币显示；订阅会自动续订，直到你在iOS设置中取消。"
      },
      requirements: {
        id: "requirements",
        title: "配置要求",
        content: [
          "**Ondia需要iOS 18.0或更高版本，据开发者称在iPhone 13或更新机型上表现最佳。**"
        ],
        columns: [
          "项目",
          "来源的说法"
        ],
        rows: [
          {
            "项目": "操作系统",
            "来源的说法": "iPhone和iPad需要iOS 18.0或更高版本"
          },
          {
            "项目": "语音模型",
            "来源的说法": "Whisper Large V3 Turbo，从Hugging Face一次性下载"
          },
          {
            "项目": "设备",
            "来源的说法": "建议使用iPhone 13或更新机型；Apple Watch应用可从手腕开始录音"
          },
          {
            "项目": "摘要",
            "来源的说法": "需要支持Apple Intelligence的设备和Ondia Pro"
          },
          {
            "项目": "存储空间",
            "来源的说法": "应用本身（App Store上14.3 MB）加上模型和你的录音"
          },
          {
            "项目": "语言",
            "来源的说法": "据开发者称约100种转写语言，包括日语和韩语；官网提供英语和西班牙语"
          }
        ],
        note: "没有公布转写速度、电池或准确度数据，因此在你的设备上的表现未知。"
      },
      setup: {
        id: "setup",
        title: "安装 Ondia",
        content: [
          "**步骤顺序依照开发者官网和支持页面。**"
        ],
        numberedItems: [
          "在装有 iOS 18 或更新版本的 iPhone 或 iPad 上，从 [App Store](https://apps.apple.com/us/app/ondia-speech-to-text-offline/id6827977930) 安装 Ondia。",
          "打开应用，趁联网时下载一次语音模型。",
          "首次录音时允许使用麦克风。",
          "直接录音，或从“文件”、“照片”及其他应用的分享菜单导入音频或视频。",
          "给说话人改名后导出转写稿；免费版导出纯文本。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        itemHeadings: true,
        columns: [
          "任务",
          "模型或服务",
          "运行位置"
        ],
        rows: [
          {
            "任务": "转写",
            "模型或服务": "Whisper Large V3 Turbo",
            "运行位置": "iPhone 或 iPad 上"
          },
          {
            "任务": "说话人区分",
            "模型或服务": "应用内置",
            "运行位置": "设备上"
          },
          {
            "任务": "摘要（Pro）",
            "模型或服务": "Apple Intelligence",
            "运行位置": "支持的设备"
          },
          {
            "任务": "模型下载",
            "模型或服务": "Hugging Face，一次",
            "运行位置": "需要联网"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**以下为商店页面和开发者官网介绍的功能。**"
        ],
        items: [
          "**设备端转写。** 据开发者称使用Whisper Large V3 Turbo，约100种语言，需一次性下载模型。",
          "**说话人识别。** 在设备上区分声音，说话人名称可编辑并带入导出文件。",
          "**播放与编辑。** 播放时文字逐词高亮，可原地编辑，支持自定义词汇和跨笔记查找替换。",
          "**导入与导出。** 录制或导入音频和视频（包括通过共享菜单）；可导出为TXT、SRT、VTT、Markdown、PDF、Word和音频，免费版仅限纯文本。",
          "**摘要。** 在受支持的设备上通过Apple Intelligence生成概述、要点和待办事项，包含在Pro中。",
          "**Apple Watch、小组件和实时活动。** 可从手腕、主屏幕、锁屏或控制中心开始录音。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**会议纪要。** 录音后把 “Speaker 1” 改成真实姓名并导出文字。",
          "**课堂。** 录音前把人名和术语加入自定义词表。",
          "**字幕。** 导入视频，导出 SRT 或 VTT（Pro）。",
          "**用手表开始。** 手机放在包里时，用 Apple Watch 应用开始录音。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**以为免费版能转写整场会议。** 它只转写每段录音的前 3 分钟。",
          "**未征得同意就录别人。** 条款要求仅在法律允许时录制，必要时取得同意；本文不构成法律意见。",
          "**模型未下载就离线。** 请先下载一次。",
          "**不核对就使用转写稿。** 条款称转写、说话人标签和摘要可能不准确。",
          "**以为删除应用就取消订阅。** 支持页面称需在 iOS 设置中取消。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**据2026年10月28日生效的隐私政策，Ondia没有账号，不收集个人数据，不使用统计分析或广告，也没有接收你内容的服务器。** 开发者称，录音、转写、摘要、文件夹和词汇只保存在设备上，他们无法访问。",
          "据同一份政策，离开设备的内容有：语音模型从Hugging Face下载，对方可以看到你设备的IP地址；购买由苹果处理。据该政策，只有在你开始录音时才会使用麦克风。"
        ],
        callouts: [
          {
            type: "note",
            text: "这些是开发者的说法，不是审计结果。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合哪些人",
        items: [
          "**想对短语音备忘做私密转写的iPhone和iPad用户**，并能接受每段录音3分钟的免费上限。",
          "**需要转写长会议或课程的人**，并愿意为Pro付费，按月、按年或一次性买断。",
          "**需要说话人姓名、字幕导出和Apple Watch录音的记者和学生**（据开发者的功能列表）。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "哪些人应考虑其他应用",
        items: [
          "**Mac、Windows 或 Android 用户。** 开发者官网涵盖 iPhone、iPad 和 Apple Watch。",
          "**需要免费转写长录音的人。** 免费版只覆盖每段录音的前 3 分钟。",
          "**要求开源的人。** Ondia 是闭源软件。"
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
            "应用": "[Whisper Notes](/zh/power-local-llm/whisper-notes-review)",
            "平台": "iPhone、iPad、Mac",
            "价格／许可证": "付费／闭源",
            "主要区别": "面向iPhone、iPad和Apple芯片Mac的离线语音转文字，带说话人标签，无需云"
          },
          {
            "应用": "[Aiko](/zh/power-local-llm/aiko-review)",
            "平台": "iPhone、iPad、Mac",
            "价格／许可证": "付费／闭源",
            "主要区别": "设备端Whisper转写，一次性定价，支持快捷指令"
          },
          {
            "应用": "[MacWhisper](/zh/power-local-llm/macwhisper-review)",
            "平台": "Mac、iPhone、iPad",
            "价格／许可证": "含免费档／专有",
            "主要区别": "使用Whisper和Parakeet的本地转写，另有iPhone和iPad版"
          }
        ],
        note: "竞品信息经常变化；请在各应用自己的页面上确认当前价格、许可证和平台。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Ondia可以离线使用吗？",
            a: "据开发者称可以，语音模型下载一次后，转写在设备上运行，不需要联网。"
          },
          {
            q: "我的音频会被上传到哪里吗？",
            a: "据隐私政策不会：录音和转写留在设备上，开发者没有接收它们的服务器。政策提到的唯一下载是来自Hugging Face的语音模型。"
          },
          {
            q: "Ondia免费吗？",
            a: "在美国App Store可免费安装。免费版转写每段录音的前3分钟；Ondia Pro取消这一限制，据开发者称每月$3.99、每年$17.99或一次性$34.99。"
          },
          {
            q: "使用Ondia需要什么？",
            a: "据App Store页面需要iOS 18.0或更高版本，据开发者称iPhone 13或更新机型效果最佳。摘要还需要Apple Intelligence。"
          },
          {
            q: "Ondia的最新版本是什么？",
            a: "App Store显示版本1.0.2，日期为2026年12月13日。2027年1月1日核查。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Ondia 适合想在设备上得到带说话人姓名转写稿的 iPhone 和 iPad 用户，支持约 100 种语言且无需账号。每段录音前 3 分钟免费；更长录音、多数导出格式和摘要需要 Pro。建议先用短录音试用，依赖前请核对转写稿。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[App Store上的Ondia](https://apps.apple.com/us/app/ondia-speech-to-text-offline/id6827977930) — 版本1.0.2、价格、要求和更新说明，2027年1月1日核查。",
          "[Ondia官网](https://getondia.com/) — 功能、隐私部分、定价和常见问题，2027年1月1日核查。",
          "[Ondia隐私政策](https://getondia.com/privacy) — 2026年10月28日生效。",
          "[Ondia使用条款](https://getondia.com/terms) — 2026年10月28日生效。",
          "[Ondia支持页面](https://getondia.com/support) — 设备要求和常见问题。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Whisper Notes评测](/zh/power-local-llm/whisper-notes-review) — 面向iPhone、iPad和Mac的离线语音转文字。",
          "[Aiko评测](/zh/power-local-llm/aiko-review) — 面向苹果设备的设备端Whisper转写。",
          "[MacWhisper评测](/zh/power-local-llm/macwhisper-review) — 面向Mac、iPhone和iPad的本地Whisper转写。"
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
    theme: "Voice, Speech & Multimodal",
    title: "Ondia 리뷰: 화자 이름까지 받아쓰는 오프라인 앱",
    seoTitle: "Ondia 리뷰: 화자 이름까지 받아쓰는 오프라인 앱",
    intro: "Ondia는 제작사에 따르면 Whisper Large V3 Turbo로 기기에서 음성을 텍스트로 변환하는 무료 iPhone·iPad 앱입니다. 이 리뷰는 App Store 페이지, 공식 웹사이트, 개인정보 처리방침, 이용약관을 바탕으로 합니다.",
    metaDescription: "Ondia 리뷰: iPhone과 iPad 기기에서 Whisper를 실행해 화자 이름과 함께 약 100개 언어를 받아쓰는 오프라인 앱입니다. 설치 방법, Pro 가격, 제한을 정리했습니다.",
    twitterDescription: "Ondia 리뷰: iPhone과 iPad 기기에서 Whisper를 실행해 화자 이름과 함께 약 100개 언어를 받아쓰는 오프라인 앱입니다. 설치 방법, Pro 가격, 제한을 정리했습니다.",
    audience: "Ondia 무료 플랜의 범위, Pro가 더하는 기능, 필요한 환경, 방침상 기기 밖으로 나가는 데이터, 출처로 확인되지 않는 주장을 알고 싶은 iPhone·iPad 사용자.",
    readTime: "7분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Ondia 리뷰",
    targetKeywords: [
      "ondia 리뷰",
      "ondia 앱",
      "ondia speech to text offline",
      "ondia whisper",
      "ondia iphone 받아쓰기",
      "ondia pro 가격",
      "ondia 개인정보",
      "ondia norvani"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Apple Watch"
    ],
    leadAnswerBlock: "**Ondia는 iPhone이나 iPad 기기에서 회의와 강의를 화자 이름이 붙은 텍스트로 바꾸는 앱으로, Whisper Large V3 Turbo로 약 100개 언어를 지원하며 제작사에 따르면 아무것도 업로드되지 않습니다.** 각 녹음의 처음 3분은 무료이고, 더 긴 녹음과 모든 내보내기 형식, 요약에는 Ondia Pro가 필요합니다.",
    quickAnswerTop: {
      ko: {
        question: "Ondia는 무료이고 정말 오프라인으로 작동합니까?",
        answer: "제작사에 따르면 설치는 무료이고, Hugging Face에서 음성 모델을 한 번 내려받은 뒤에는 오프라인으로 작동합니다. 다만 무료 플랜은 각 녹음의 처음 3분만 변환합니다. 더 긴 녹음, 모든 내보내기 형식, 일괄 내보내기, 요약에는 Ondia Pro가 필요합니다. 제작사가 내세우는 강점은 누가 무엇을 말했는지 기기에서 구분한다는 점입니다.",
        bullets: [
          "제작사는 Pro를 월 $3.99, 연 $17.99, 일시불 $34.99(미국 달러)로 안내합니다.",
          "제작사에 따르면 iOS 18 이상이 필요하고 iPhone 13 이상에서 가장 잘 작동합니다.",
          "요약에는 Apple Intelligence를 지원하는 기기가 필요하며 Pro에 포함됩니다.",
          "계정이 필요 없으며, 제작사는 녹음을 받는 서버를 운영하지 않는다고 밝힙니다."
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
        label: "Ondia를 설치하기 전에",
        anchor: "before-you-install"
      },
      {
        label: "Ondia란 무엇입니까?",
        anchor: "what-is-ondia"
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
        label: "Ondia 설치하기",
        anchor: "setup"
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
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보 보호",
        anchor: "privacy"
      },
      {
        label: "이런 분께 적합합니다",
        anchor: "who-should-use"
      },
      {
        label: "다른 선택이 나은 경우",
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
            text: "Ondia는 제작사에 따르면 약 100개 언어의 음성을 기기에서 변환하는 무료 iPhone·iPad 앱이며, 각 녹음의 처음 3분은 무료입니다."
          },
          {
            type: "plain-terms",
            text: "앱을 설치하고 음성 모델을 한 번 내려받은 뒤 녹음하거나 가져옵니다. 제작사에 따르면 아무것도 업로드되지 않으며, Pro는 더 긴 녹음, 더 많은 내보내기 형식, 요약을 열어 줍니다."
          }
        ],
        items: [
          "유지 관리: App Store 버전 1.0.2는 2026년 12월 13일자이며, 첫 출시는 2026년 11월 9일입니다.",
          "무료 플랜: 각 녹음의 처음 3분. 화자 라벨, 재생과 편집, 일반 텍스트 내보내기 포함(제작사의 요금 항목 기준).",
          "Pro: 길이 제한 없음, 모든 내보내기 형식, 일괄 내보내기, 요약. 월 $3.99, 연 $17.99, 일시불 $34.99(제작사 기준).",
          "네트워크: Hugging Face에서 한 번 내려받는 모델과 Apple이 처리하는 결제(개인정보 처리방침 기준)."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 사용해 보지 않았습니다. PromptQuorum은 Ondia를 실행하지 않았습니다. 개인정보, 오프라인, 정확도에 관한 설명은 제작사의 것입니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Ondia를 설치하기 전에",
        content: "**Ondia는 무료로 설치합니다. 회의나 강의 받아쓰기를 계획하기 전에 Pro 가격을 확인하세요.**",
        items: [
          "무료 플랜: [이용약관](https://getondia.com/terms)과 [요금 항목](https://getondia.com/#pricing)에 따르면 각 녹음의 처음 3분을 변환합니다. Pro는 월간, 연간, 평생 구매입니다.",
          "기기: [App Store 페이지](https://apps.apple.com/kr/app/ondia-speech-to-text-offline/id6827977930)는 iOS 18.0 이상을 요구하며, [지원 페이지](https://getondia.com/support)는 iPhone 13 이상에서 가장 잘 작동한다고 안내합니다.",
          "주의: [이용약관](https://getondia.com/terms)에 따르면 변환 결과, 화자 라벨, 요약은 부정확할 수 있으며, 다른 사람의 녹음은 법이 허용하는 경우에, 필요하면 동의를 받아 해야 합니다. 이 리뷰는 법률 자문이 아닙니다.",
          "대안: [Whisper Notes](/ko/power-local-llm/whisper-notes-review), [Aiko](/ko/power-local-llm/aiko-review), [MacWhisper](/ko/power-local-llm/macwhisper-review)."
        ],
        note: "2027년 1월 1일에 확인했습니다."
      },
      overview: {
        id: "what-is-ondia",
        title: "Ondia란 무엇입니까?",
        content: [
          "**Ondia는 음성 녹음 및 변환 앱으로, 제작사에 따르면 클라우드 서버가 아니라 iPhone이나 iPad에서 Whisper Large V3 Turbo 음성 모델을 실행합니다.** 공식 웹사이트에는 화자 구분, 단어 단위 하이라이트 재생, 사용자 지정 어휘, 폴더, 캘린더 보기, Apple Watch 앱, 위젯, 녹음 중 실시간 현황이 나와 있습니다.",
          "[App Store](https://apps.apple.com/kr/app/ondia-speech-to-text-offline/id6827977930)에서는 “Ondia: Speech to Text Offline”이라는 이름으로 NORVANI HOLDINGS LLC가 판매하며, [getondia.com](https://getondia.com/)에서 소개합니다. 사이트는 iPhone, iPad, Apple Watch를 다루고 Mac 버전은 설명하지 않으므로, 이 리뷰도 Mac 버전은 다루지 않습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "입수 방법",
        content: [
          "**Ondia는 App Store에서 설치하며, 다른 다운로드 방법은 없습니다.**"
        ],
        columns: [
          "방법",
          "입수처"
        ],
        rows: [
          {
            "방법": "iPhone·iPad",
            "입수처": "[App Store 페이지](https://apps.apple.com/kr/app/ondia-speech-to-text-offline/id6827977930)"
          },
          {
            "방법": "웹사이트",
            "입수처": "[getondia.com](https://getondia.com/)"
          },
          {
            "방법": "개인정보 처리방침",
            "입수처": "[getondia.com/privacy](https://getondia.com/privacy)"
          },
          {
            "방법": "이용약관",
            "입수처": "[getondia.com/terms](https://getondia.com/terms)"
          },
          {
            "방법": "무료 플랜",
            "입수처": "각 녹음의 처음 3분, 계정 불필요"
          },
          {
            "방법": "Ondia Pro",
            "입수처": "월 $3.99, 연 $17.99, 일시불 $34.99(제작사 기준)"
          }
        ],
        note: "확인한 버전: 1.0.2(App Store 조회 기준 2026년 12월 13일자). 확인 시점의 최신 업스트림 업데이트이며, 릴리스 노트에는 평점 요청 표시만 언급됩니다. 앱 크기는 페이지 기준 14.3 MB이며 모델 다운로드가 별도로 필요합니다. 제작사는 가격을 미국 달러로 표시하고 App Store에서는 각자의 통화로 보인다고 밝힙니다. 구독은 iOS 설정에서 해지할 때까지 자동 갱신됩니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      requirements: {
        id: "requirements",
        title: "필요한 사양",
        content: [
          "**Ondia는 iOS 18.0 이상이 필요하며, 제작사에 따르면 iPhone 13 이상에서 가장 잘 작동합니다.**"
        ],
        columns: [
          "항목",
          "출처의 설명"
        ],
        rows: [
          {
            "항목": "운영체제",
            "출처의 설명": "iPhone·iPad는 iOS 18.0 이상"
          },
          {
            "항목": "음성 모델",
            "출처의 설명": "Whisper Large V3 Turbo. Hugging Face에서 한 번 다운로드"
          },
          {
            "항목": "기기",
            "출처의 설명": "iPhone 13 이상 권장. Apple Watch 앱으로 손목에서 녹음을 시작할 수 있음"
          },
          {
            "항목": "요약",
            "출처의 설명": "Apple Intelligence 지원 기기와 Ondia Pro 필요"
          },
          {
            "항목": "저장 공간",
            "출처의 설명": "앱(App Store 기준 14.3 MB)과 모델 및 녹음 파일"
          },
          {
            "항목": "언어",
            "출처의 설명": "제작사에 따르면 일본어와 한국어를 포함한 약 100개 변환 언어. 웹사이트는 영어와 스페인어이며 App Store 표시 언어에는 한국어도 포함"
          }
        ],
        note: "변환 속도, 배터리, 정확도 수치는 공개되어 있지 않으므로 사용 중인 기기에서의 성능은 알 수 없습니다."
      },
      setup: {
        id: "setup",
        title: "Ondia 설치하기",
        content: [
          "**순서는 제작사 웹사이트와 지원 페이지를 따릅니다.**"
        ],
        numberedItems: [
          "iOS 18 이상의 iPhone이나 iPad에서 [App Store](https://apps.apple.com/kr/app/ondia-speech-to-text-offline/id6827977930)로 Ondia를 설치합니다.",
          "앱을 열고 온라인 상태에서 음성 모델을 한 번 내려받습니다.",
          "첫 녹음 때 마이크 접근을 허용합니다.",
          "녹음하거나 파일, 사진, 다른 앱의 공유 메뉴에서 음성이나 영상을 가져옵니다.",
          "화자 이름을 바꾼 뒤 내보냅니다. 무료 플랜은 일반 텍스트로 내보냅니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        itemHeadings: true,
        columns: [
          "작업",
          "모델·서비스",
          "실행 위치"
        ],
        rows: [
          {
            "작업": "받아쓰기",
            "모델·서비스": "Whisper Large V3 Turbo",
            "실행 위치": "iPhone·iPad"
          },
          {
            "작업": "화자 구분",
            "모델·서비스": "앱에 내장",
            "실행 위치": "기기"
          },
          {
            "작업": "요약(Pro)",
            "모델·서비스": "Apple Intelligence",
            "실행 위치": "지원 기기"
          },
          {
            "작업": "모델 다운로드",
            "모델·서비스": "Hugging Face에서 한 번",
            "실행 위치": "연결 필요"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "기능",
        content: [
          "**스토어 페이지와 제작사 웹사이트가 설명하는 기능입니다.**"
        ],
        items: [
          "**기기 내 변환.** 제작사에 따르면 Whisper Large V3 Turbo로 약 100개 언어를 지원하며, 모델을 한 번 내려받은 뒤 사용합니다.",
          "**화자 구분.** 기기에서 목소리를 나누며, 수정 가능한 화자 이름이 내보내기에도 반영됩니다.",
          "**재생과 편집.** 재생 중 단어 단위로 텍스트가 강조되고, 제자리 편집, 사용자 지정 어휘, 모든 노트에 걸친 찾기 및 바꾸기를 지원합니다.",
          "**가져오기와 내보내기.** 오디오와 동영상을 녹음하거나 가져오고(공유 메뉴 포함), TXT, SRT, VTT, Markdown, PDF, Word, 오디오로 내보냅니다. 무료 플랜은 일반 텍스트만 가능합니다.",
          "**요약.** 지원 기기에서 Apple Intelligence로 개요, 핵심 내용, 할 일을 만들며 Pro에 포함됩니다.",
          "**Apple Watch, 위젯, 실시간 현황.** 손목, 홈 화면, 잠금 화면, 제어 센터에서 녹음을 시작할 수 있습니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**회의록.** 녹음한 뒤 “Speaker 1”을 실제 이름으로 바꾸고 텍스트를 내보냅니다.",
          "**강의.** 녹음 전에 이름과 전문 용어를 사용자 단어에 추가합니다.",
          "**자막.** 영상을 가져와 SRT나 VTT로 내보냅니다(Pro).",
          "**손목에서.** 휴대폰이 가방에 있어도 Apple Watch 앱으로 녹음을 시작합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**무료 플랜으로 회의 전체를 기대하기.** 각 녹음의 처음 3분만 변환합니다.",
          "**묻지 않고 다른 사람 녹음하기.** 약관은 법이 허용하는 경우에만, 필요하면 동의를 받고 녹음하라고 합니다. 법률 자문이 아닙니다.",
          "**모델을 받기 전에 오프라인 되기.** 먼저 한 번 내려받으세요.",
          "**확인 없이 결과 쓰기.** 약관에 따르면 변환 결과, 화자 라벨, 요약은 부정확할 수 있습니다.",
          "**앱을 지우면 구독이 끝난다고 생각하기.** 지원 페이지에 따르면 iOS 설정에서 해지합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보 보호",
        content: [
          "**2026년 10월 28일 시행된 개인정보 처리방침에 따르면 Ondia에는 계정이 없고, 개인 데이터를 수집하지 않으며, 분석이나 광고를 사용하지 않고, 사용자의 콘텐츠를 받는 서버를 운영하지 않습니다.** 제작사는 녹음, 변환 결과, 요약, 폴더, 어휘가 기기에만 저장되며 자신들은 접근할 수 없다고 밝힙니다.",
          "같은 방침에 따라 기기 밖으로 나가는 것은 다음과 같습니다. 음성 모델은 Hugging Face에서 내려받으며 Hugging Face는 기기의 IP 주소를 볼 수 있고, 결제는 Apple이 처리합니다. 방침에 따르면 마이크는 사용자가 녹음을 시작할 때만 사용됩니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 제작사의 설명이며 감사 결과가 아닙니다."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합합니다",
        items: [
          "**짧은 음성 메모를 비공개로 변환하려는 iPhone·iPad 사용자.** 녹음당 무료 3분 한도를 감수할 수 있는 분.",
          "**긴 회의나 강의를 변환해야 하고 Pro 비용을 낼 수 있는 분.** 월간, 연간, 일시불 중에서 고를 수 있습니다.",
          "**화자 이름, 자막 내보내기, Apple Watch 녹음이 필요한 기자와 학생.** 제작사의 기능 목록 기준."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "다른 선택이 나은 경우",
        items: [
          "**Mac, Windows, Android 사용자.** 제작사 웹사이트는 iPhone, iPad, Apple Watch를 다룹니다.",
          "**긴 녹음을 무료로 쓰려는 경우.** 무료 플랜은 각 녹음의 처음 3분까지입니다.",
          "**오픈소스가 필수인 경우.** Ondia는 비공개 소스입니다."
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
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Whisper Notes](/ko/power-local-llm/whisper-notes-review)",
            "플랫폼": "iPhone, iPad, Mac",
            "가격/라이선스": "유료 / 비공개 소스",
            "주요 차이": "화자 라벨이 있고 클라우드가 필요 없는 iPhone, iPad, Apple 실리콘 Mac용 오프라인 음성 인식"
          },
          {
            "앱": "[Aiko](/ko/power-local-llm/aiko-review)",
            "플랫폼": "iPhone, iPad, Mac",
            "가격/라이선스": "유료 / 비공개 소스",
            "주요 차이": "일시불 가격과 단축어 지원을 갖춘 기기 내 Whisper 변환"
          },
          {
            "앱": "[MacWhisper](/ko/power-local-llm/macwhisper-review)",
            "플랫폼": "Mac, iPhone, iPad",
            "가격/라이선스": "무료 구간 / 독점",
            "주요 차이": "Whisper와 Parakeet을 쓰는 로컬 변환, iPhone·iPad 버전도 있음"
          }
        ],
        note: "경쟁 앱의 정보는 자주 바뀌므로 각 앱의 현재 가격, 라이선스, 플랫폼은 해당 앱 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Ondia는 오프라인으로 작동합니까?",
            a: "제작사에 따르면 음성 모델을 한 번 내려받은 뒤에는 연결 없이 기기에서 변환이 이루어집니다."
          },
          {
            q: "내 오디오가 어딘가에 업로드됩니까?",
            a: "개인정보 처리방침에 따르면 아니요. 녹음과 변환 결과는 기기에 남으며 제작사는 이를 받는 서버를 운영하지 않습니다. 방침이 언급하는 다운로드는 Hugging Face의 음성 모델뿐입니다."
          },
          {
            q: "Ondia는 무료입니까?",
            a: "네. 한국 App Store에서 설치가 무료이며 “무료”로 표시됩니다. 무료 플랜은 각 녹음의 처음 3분을 변환하고, Ondia Pro는 이 한도를 없애며 제작사 기준 월 $3.99, 연 $17.99, 일시불 $34.99입니다."
          },
          {
            q: "Ondia에는 무엇이 필요합니까?",
            a: "App Store 페이지 기준 iOS 18.0 이상이며, 제작사에 따르면 최상의 결과에는 iPhone 13 이상이 좋습니다. 요약에는 Apple Intelligence도 필요합니다."
          },
          {
            q: "Ondia의 최신 버전은 무엇입니까?",
            a: "App Store에는 2026년 12월 13일자 버전 1.0.2가 표시됩니다. 2027년 1월 1일에 확인했습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Ondia는 화자 이름이 붙은 받아쓰기를 기기에서, 약 100개 언어로, 계정 없이 하려는 iPhone·iPad 사용자에게 맞습니다. 각 녹음의 처음 3분은 무료이고 더 긴 녹음, 대부분의 내보내기, 요약에는 Pro가 필요합니다. 먼저 짧은 녹음으로 써 보고 의지하기 전에 결과를 확인하세요."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[App Store의 Ondia](https://apps.apple.com/kr/app/ondia-speech-to-text-offline/id6827977930) — 버전 1.0.2, 가격, 요건, 릴리스 노트. 2027년 1월 1일 확인.",
          "[Ondia 공식 웹사이트](https://getondia.com/) — 기능, 개인정보 항목, 요금, FAQ. 2027년 1월 1일 확인.",
          "[Ondia 개인정보 처리방침](https://getondia.com/privacy) — 2026년 10월 28일 시행.",
          "[Ondia 이용약관](https://getondia.com/terms) — 2026년 10월 28일 시행.",
          "[Ondia 지원 페이지](https://getondia.com/support) — 기기 요건과 자주 묻는 질문."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Whisper Notes 리뷰](/ko/power-local-llm/whisper-notes-review) — iPhone, iPad, Mac용 오프라인 음성 인식.",
          "[Aiko 리뷰](/ko/power-local-llm/aiko-review) — Apple 기기용 기기 내 Whisper 변환.",
          "[MacWhisper 리뷰](/ko/power-local-llm/macwhisper-review) — Mac, iPhone, iPad용 로컬 Whisper 변환."
        ]
      }
    }
  }
}
