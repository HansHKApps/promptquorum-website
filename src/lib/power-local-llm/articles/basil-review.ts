// Basil Review: OS 26 requirement, free-plan limit and data flow (FeatureAppPost)
// Slug: basil-review
// Companion to: whisper-notes-review, aiko-review, meetily-review
// Sources (all read 2026-12-26, no hands-on testing): basilai.app (robots.txt allows all; home, pricing, help, llms.txt, privacy last updated 2026-11-15,
// terms last updated 2026-11-02), the App Store page and Apple's lookup API for id6749776500 (v2.3.1, currentVersionReleaseDate 2026-12-08, free, minimum OS 26.0, 25.3 MB).
// Operator TONSOR LLC: no postal address or country on any page, governing law "United States" only -> no HQ flag.
// Prices are US App Store in-app purchases billed in USD: kept in USD with the canonical fallback note (de/fr/es/pt/ja/ko).
// geo-translation: APPLIED (8 locales). ja/ko local example: none found (listing is English/FR/DE/ES).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://basilai.app",
    "nugget": {
      "angle": "on-device meeting notes without a bot in the call",
      "fact": "Per the App Store description, recording, transcription and summaries run on the device, Basil has no server, and on a Mac both sides of a call are captured without a bot joining.",
      "sourceUrl": "https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-26",
    "dateModified": "2026-12-26",
    "next_refresh_due": "2027-06-26",
    "theme": "Voice, Speech & Multimodal",
    "title": "Basil Review: Meeting Notes on iPhone With No Bot",
    "seoTitle": "Basil Review: Meeting Notes on iPhone With No Bot",
    "intro": "Basil (listed on the App Store as Private AI Note Taker: Basil) is a meeting recorder and note taker for iPhone, iPad and Apple silicon Macs that, per its maker, transcribes and summarizes on the device without a meeting bot.",
    "metaDescription": "Basil review: records and summarizes meetings on your iPhone, iPad or Mac with no bot joining the call. Setup, requirements, plans and privacy.",
    "twitterDescription": "Meeting notes made on your iPhone, iPad or Mac, with no bot in the call. Setup, requirements, plans and privacy.",
    "audience": "People who record meetings, lectures or voice notes and want to know which OS Basil needs, what the free plan allows, what leaves the device and which claims the sources leave unconfirmed.",
    "readTime": "7 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Basil review",
    "targetKeywords": [
      "basil review",
      "basil ai note taker",
      "basilai.app",
      "basil private ai note taker",
      "basil free plan limit",
      "basil ios 26",
      "basil on-device meeting notes"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac",
      "Apple Silicon",
      "Apple Intelligence"
    ],
    "leadAnswerBlock": "**Basil records, transcribes and summarizes meetings on your iPhone, iPad or Apple silicon Mac, with no bot joining the call and no Basil server receiving them, per its maker.** It is free to download with 60 minutes of recording or upload transcription a month, and the App Store lists iOS, iPadOS and macOS 26.0 as the minimum.",
    "quickAnswerTop": {
      "en": {
        "question": "What does Basil cost?",
        "answer": "The app is free to download with a limit of 60 minutes a month of recording or upload transcription. On the US App Store Pro is $15.99 a month, $129.99 a year or $199.00 once, and the Basil for Law edition is $19.99 a month or $199.99 a year.",
        "bullets": [
          "Per the maker, Basil has no server and never receives your audio, transcripts or summaries.",
          "The terms add a 30-minute cap per recording on the free plan; the pricing page and the terms disagree on whether Free includes summaries.",
          "Pro trials last 3 days on the monthly plan and 7 days on the annual plan, per the maker.",
          "Intel Macs, Windows, Android and Linux are not supported, per the maker."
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
        "label": "Before You Install Basil",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Basil?",
        "anchor": "what-is-basil"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "What You Need",
        "anchor": "requirements"
      },
      {
        "label": "Set Up Basil",
        "anchor": "setup-steps"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-model-support"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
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
            "text": "Basil is a local AI note taker for iPhone, iPad and Apple silicon Macs that records, transcribes and summarizes meetings on the device."
          },
          {
            "type": "plain-terms",
            "text": "You record a meeting, import a file, or on a Mac capture a call; Basil transcribes it on the device, labels speakers and writes a summary, according to the maker."
          }
        ],
        "items": [
          "Main reason to try it: per the maker, meetings are transcribed and summarized on the device, and on a Mac a call is captured without a bot joining it.",
          "Maintenance: version 2.3.1 was released on 8 December 2026, so no stale-project warning applies.",
          "Requirement: iOS 26.0, iPadOS 26.0 or macOS 26.0 or later, per the App Store.",
          "Plans: Free covers 60 minutes a month; Pro, at $15.99 a month in the US store, removes the limit."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the sources listed below, read on 26 December 2026 and 1 January 2027. PromptQuorum has not hands-on tested Basil; speed, accuracy and privacy statements are the maker’s own."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Basil",
        "content": "**Check your device and your monthly recording time first: Basil needs OS 26 per the App Store, and Free covers 60 minutes a month.**",
        "items": [
          "The [App Store listing](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500) names version 26.0 for iPhone, iPad and Mac; Intel Macs, Windows and Android are unsupported.",
          "iCloud sync is on by default per the store text, so the library including audio goes to your own iCloud account.",
          "With on-device transcription off, some languages use Apple’s speech service.",
          "The [terms](https://basilai.app/terms.html) leave compliance with recording and consent laws to you."
        ]
      },
      "overview": {
        "id": "what-is-basil",
        "title": "What Is Basil?",
        "content": [
          "**Basil is a universal App Store app that records meetings and turns them into transcripts, speaker labels and summaries on the device.** Per the maker, you can record in person, import audio or video files, or on a Mac capture both sides of a Zoom, Teams or Meet call without putting a bot in the meeting. Summaries come from Apple Intelligence on supported devices, and transcription covers about 60 languages, some of which need Apple’s online recognition.",
          "The app is published by TONSOR LLC. A separate Basil for Law tier adds privilege attestation, a consent log and matter folders; per the store text these are record-keeping tools that are not legal services or legal advice, and this review makes no legal claims about them."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Basil is installed from the App Store on iPhone, iPad and Mac; no direct download or source repository was found.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "iPhone, iPad and Mac",
            "How to get it": "[App Store: Private AI Note Taker: Basil](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500)"
          },
          {
            "Option": "Website",
            "How to get it": "[basilai.app](https://basilai.app)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[basilai.app/privacy](https://basilai.app/privacy.html)"
          },
          {
            "Option": "Terms of use",
            "How to get it": "[basilai.app/terms](https://basilai.app/terms.html)"
          },
          {
            "Option": "Free plan",
            "How to get it": "$0, 60 minutes a month"
          },
          {
            "Option": "Pro",
            "How to get it": "$15.99 a month, $129.99 a year or $199.00 once"
          },
          {
            "Option": "Basil for Law",
            "How to get it": "$19.99 a month or $199.99 a year"
          }
        ],
        "note": "Version reviewed: 2.3.1, released on 8 December 2026 per [Apple’s lookup data](https://itunes.apple.com/lookup?id=6749776500). The download is 25.3 MB per the store page; speech models are fetched from Hugging Face. Prices are the US App Store in-app purchases read on 26 December 2026 and are billed in US dollars by Apple."
      },
      "requirements": {
        "id": "requirements",
        "title": "What You Need",
        "content": [
          "**The App Store lists version 26.0 of iOS, iPadOS and macOS as the minimum; the website names none.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Operating system",
            "What the sources say": "iOS 26.0, iPadOS 26.0 or macOS 26.0 or later"
          },
          {
            "Item": "Mac",
            "What the sources say": "Apple silicon only; Intel Macs unsupported"
          },
          {
            "Item": "Summaries",
            "What the sources say": "Apple Intelligence, on devices that support it"
          },
          {
            "Item": "Speech models",
            "What the sources say": "Downloaded from Hugging Face; size not stated"
          },
          {
            "Item": "Storage",
            "What the sources say": "25.3 MB app; its help page asks for at least 1 GB free when troubleshooting"
          },
          {
            "Item": "Languages",
            "What the sources say": "About 60 for transcription; app interface in four"
          }
        ],
        "note": "No RAM minimum is published."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Set Up Basil",
        "content": "**Four steps from install to notes** ([help page](https://basilai.app/pages/help.html)).",
        "numberedItems": [
          "Install it from the [App Store](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500) on a device with OS 26.",
          "Enable **On-Device Real-Time Transcription** and choose a recognition language.",
          "Record in person, import a file, or on a Mac use Computer mode for a call.",
          "Review the transcript, correct words or speakers, and export."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Local Model Support",
        "content": "**Transcription runs on the device, and summaries are written by Apple Intelligence on devices that support it** ([help page](https://basilai.app/pages/help.html)). Speech models are downloaded from Hugging Face. There is no Basil account to create. Speech models listed by the privacy policy: Apple Speech in on-device mode, WhisperKit and Parakeet ([privacy policy](https://basilai.app/privacy.html))."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "content": "**Typical uses the maker describes.**",
        "items": [
          "Record a meeting in the room and get takeaways, decisions and action items.",
          "Capture a Zoom, Teams or Meet call on a Mac without a bot in it.",
          "Import an MP3, M4A, WAV or DRM-free video file and transcribe it.",
          "Say “Basil” while recording to set a bookmark."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Every item below is the maker’s description from its website or App Store text.**"
        ],
        "items": [
          "**Recording.** In person with the microphone, import of MP3, M4A, WAV and DRM-free video files, and on a Mac a computer mode for calls; the maker says no bot joins the meeting.",
          "**Transcripts.** A live transcript while recording and a more accurate final pass, with speaker labels that work best on close-microphone audio and full-text search.",
          "**Summaries.** Takeaways, decisions and action items generated on the device with Apple Intelligence.",
          "**Organizing.** Folders, search, bookmarks by saying “Basil” mid-recording, Siri Shortcuts and optional location tagging.",
          "**Export.** Text, Markdown, Notes and Files on every plan; JSON and CSV on Pro.",
          "**Sync.** Optional iCloud sync through your own account, with what is sent shown before it moves."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "content": "**From the [help page](https://basilai.app/pages/help.html) and store text.**",
        "items": [
          "Relying on airplane mode before testing your language with on-device transcription.",
          "Expecting summaries on a device without Apple Intelligence.",
          "Assuming iCloud sync is off: the store text says it is on by default.",
          "Recording other people without the consent your jurisdiction requires."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Per the privacy policy (last updated 15 November 2026), Basil does not receive your audio, transcripts or summaries, and the app contains no third-party analytics or advertising trackers.** The website does use Google Analytics and a Meta pixel, which the policy says never receive anything from the app.",
          "Data leaves the device only in these cases, per the policy: the library goes to your own iCloud account when sync is on; audio may go to Apple’s speech service for some languages when on-device transcription is off; speech models download from Hugging Face; and a support email can carry a log of the last hour of app events. The App Store privacy label, which Apple states is developer-provided and not verified, says the developer collects no data."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Transcripts and summaries can contain errors, and the terms leave compliance with recording and consent laws to the user."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**iPhone and Mac owners on OS 26** who want meeting notes made on the device and can live with 60 free minutes a month or pay for Pro.",
          "**People who record calls on a Mac** and want no bot in the meeting.",
          "**People who import existing recordings** and want transcripts and summaries without a cloud service."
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
            "App": "[Whisper Notes](/power-local-llm/whisper-notes-review)",
            "Platforms": "iPhone, iPad, Mac",
            "Price / license": "Paid one-time / closed source",
            "Key difference": "Offline speech-to-text with speaker labels"
          },
          {
            "App": "[Aiko](/power-local-llm/aiko-review)",
            "Platforms": "iPhone, iPad, Mac",
            "Price / license": "Paid one-time / closed source",
            "Key difference": "On-device Whisper transcription in 100 languages"
          },
          {
            "App": "[Meetily](/power-local-llm/meetily-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free community edition / MIT",
            "Key difference": "Local meeting assistant with Ollama-based summaries"
          }
        ],
        "note": "Competitor details change often; confirm each app’s current price, license and platforms on its own listing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which devices does Basil run on?",
            "a": "The App Store lists iOS 26.0, iPadOS 26.0 and macOS 26.0 or later, and the maker says Intel Macs, Windows, Android and Linux are unsupported. Summaries need Apple Intelligence on supported devices."
          },
          {
            "q": "Does Basil work offline?",
            "a": "Per the maker, live transcription runs on the device by default, and some languages use Apple’s online recognition if you turn that off. Whether it works fully offline depends on the language."
          },
          {
            "q": "How much does Basil cost?",
            "a": "It is free to download with 60 minutes a month. On the US App Store Pro is $15.99 a month, $129.99 a year or $199.00 once, and Basil for Law is $19.99 a month or $199.99 a year. Prices differ by store."
          },
          {
            "q": "Who makes Basil?",
            "a": "TONSOR LLC is named on the App Store and in the privacy policy. Neither gives a postal address or country, so the directory shows no headquarters flag."
          },
          {
            "q": "What is the latest version of Basil?",
            "a": "Version 2.3.1, released on 8 December 2026 per Apple’s lookup data. Checked on 26 December 2026."
          },
          {
            "q": "Is Basil safe for private meetings?",
            "a": "Per the privacy policy, transcription and summaries run on your device and Basil receives no audio, transcripts or summaries. iCloud sync, which is on by default per the store text, and Apple’s speech service when on-device transcription is off can send data off the device. Get consent before recording."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Basil is worth trying if you own an iPhone or Apple silicon Mac on OS 26 and want meeting notes made on the device, without a bot in the call. It is actively updated. Check your monthly recording time against the 60 free minutes, and check the recording and consent rules where you are before recording other people."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Basil website](https://basilai.app) — product summary and plans, checked 26 December 2026.",
          "[Basil on the App Store](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500) — compatibility, in-app purchases, version history and privacy label.",
          "[Apple lookup data for Basil](https://itunes.apple.com/lookup?id=6749776500) — version 2.3.1, release date 8 December 2026 and release notes.",
          "[Basil privacy policy](https://basilai.app/privacy.html) — last updated 15 November 2026.",
          "[Basil terms of use](https://basilai.app/terms.html) — free-plan limits and disclaimers, last updated 2 November 2026.",
          "[Basil pricing page](https://basilai.app/pages/pricing.html) — plans and trial lengths.",
          "[Basil help page](https://basilai.app/pages/help.html) — setup and limitations, checked 1 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Whisper Notes Review](/power-local-llm/whisper-notes-review) — an offline speech-to-text app for iPhone, iPad and Mac.",
          "[Aiko Review](/power-local-llm/aiko-review) — on-device Whisper transcription for Mac, iPhone and Vision Pro.",
          "[Meetily Review](/power-local-llm/meetily-review) — a local meeting assistant for desktop with Ollama-based summaries."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Basil Review: Meeting Notes on iPhone With No Bot",
      "description": "Basil review: records and summarizes meetings on your iPhone, iPad or Mac with no bot joining the call. Setup, requirements, plans and privacy.",
      "url": "https://www.promptquorum.com/power-local-llm/basil-review",
      "inLanguage": "en",
      "datePublished": "2026-12-26",
      "dateModified": "2026-12-26",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "People evaluating a local AI note taker for iPhone, iPad and Mac"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Basil",
          "url": "https://basilai.app",
          "applicationCategory": "ProductivityApplication",
          "operatingSystem": "iOS, iPadOS, macOS",
          "softwareVersion": "2.3.1"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/basil-review"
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
          "name": "Basil Review",
          "item": "https://www.promptquorum.com/power-local-llm/basil-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-26",
    "dateModified": "2026-12-26",
    "next_refresh_due": "2027-06-26",
    "theme": "Voice, Speech & Multimodal",
    "title": "Basil Review: Meeting-Notizen am iPhone ohne Bot",
    "seoTitle": "Basil Review: Meeting-Notizen am iPhone ohne Bot",
    "intro": "Basil (im App Store als Private AI Note Taker: Basil gelistet) ist ein Meeting-Rekorder und Notizprogramm für iPhone, iPad und Macs mit Apple Silicon, das laut Hersteller auf dem Gerät und ohne Meeting-Bot transkribiert und zusammenfasst.",
    "metaDescription": "Basil Review: nimmt Meetings auf iPhone, iPad oder Mac auf und fasst sie zusammen, ohne Bot im Gespräch. Einrichtung, Voraussetzungen, Tarife, Datenschutz.",
    "twitterDescription": "Meeting-Notizen direkt auf iPhone, iPad oder Mac, ohne Bot im Gespräch. Einrichtung, Voraussetzungen, Tarife und Datenschutz.",
    "audience": "Menschen, die Meetings, Vorlesungen oder Sprachnotizen aufnehmen und wissen möchten, welches Betriebssystem Basil braucht, was der Gratistarif erlaubt, was das Gerät verlässt und welche Angaben die Quellen unbestätigt lassen.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Basil Rezension",
    "targetKeywords": [
      "basil rezension",
      "basil ki notizen",
      "basilai.app",
      "basil private ai note taker",
      "basil gratis limit",
      "basil ios 26",
      "basil meeting notizen auf dem gerät"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac",
      "Apple Silicon",
      "Apple Intelligence"
    ],
    "leadAnswerBlock": "**Basil nimmt Meetings auf iPhone, iPad oder Mac mit Apple Silicon auf, transkribiert und fasst sie zusammen, laut Hersteller ohne Bot im Gespräch und ohne dass ein Basil-Server sie erhält.** Die App ist kostenlos ladbar, mit 60 Minuten Aufnahme oder Datei-Transkription im Monat; der App Store nennt iOS, iPadOS und macOS 26.0 als Minimum.",
    "quickAnswerTop": {
      "de": {
        "question": "Was kostet Basil?",
        "answer": "Die App ist kostenlos ladbar, mit einem Limit von 60 Minuten Aufnahme oder Upload-Transkription pro Monat. Im US-App-Store kostet Pro $15.99 im Monat, $129.99 im Jahr oder einmalig $199.00, und die Edition Basil for Law $19.99 im Monat oder $199.99 im Jahr.",
        "bullets": [
          "Laut Hersteller hat Basil keinen Server und erhält nie Ihr Audio, Ihre Transkripte oder Zusammenfassungen.",
          "Die Bedingungen nennen im Gratistarif zusätzlich 30 Minuten pro Aufnahme; Preisseite und Bedingungen widersprechen sich, ob Free Zusammenfassungen enthält.",
          "Die Pro-Testphasen dauern laut Hersteller 3 Tage beim Monatstarif und 7 Tage beim Jahrestarif.",
          "Intel-Macs, Windows, Android und Linux werden laut Hersteller nicht unterstützt."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie Basil installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Basil?",
        "anchor": "what-is-basil"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Das brauchen Sie",
        "anchor": "requirements"
      },
      {
        "label": "Basil einrichten",
        "anchor": "setup-steps"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-model-support"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen sich die App eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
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
        "label": "Weiterführende Artikel",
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
            "text": "Basil ist ein lokales KI-Notizprogramm für iPhone, iPad und Macs mit Apple Silicon, das Meetings auf dem Gerät aufnimmt, transkribiert und zusammenfasst."
          },
          {
            "type": "plain-terms",
            "text": "Sie nehmen ein Meeting auf, importieren eine Datei oder erfassen am Mac ein Gespräch; Basil transkribiert es laut Hersteller auf dem Gerät, kennzeichnet Sprecher und schreibt eine Zusammenfassung."
          }
        ],
        "items": [
          "Der wichtigste Grund für einen Versuch: Laut Hersteller werden Meetings auf dem Gerät transkribiert und zusammengefasst, und am Mac wird ein Anruf ohne Bot mitgeschnitten.",
          "Pflege: Version 2.3.1 erschien am 8. Dezember 2026; keine Warnung vor einem verwaisten Projekt.",
          "Voraussetzung: iOS 26.0, iPadOS 26.0 oder macOS 26.0 oder neuer, laut App Store.",
          "Tarife: Gratis umfasst 60 Minuten im Monat; Pro für 15,99 US-Dollar monatlich (US-Store) hebt die Grenze auf."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension beruht auf den unten genannten Quellen, gelesen am 26. Dezember 2026 und 1. Januar 2027. PromptQuorum hat Basil nicht selbst getestet; Angaben zu Tempo, Genauigkeit und Datenschutz stammen vom Hersteller."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Basil installieren",
        "content": "**Prüfen Sie zuerst Ihr Gerät und Ihre Aufnahmezeit: Basil braucht laut App Store OS 26, und der Gratistarif umfasst 60 Minuten im Monat.**",
        "items": [
          "Der [App-Store-Eintrag](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500) nennt Version 26.0 für iPhone, iPad und Mac; Intel-Macs, Windows und Android werden nicht unterstützt.",
          "Die iCloud-Synchronisierung ist laut Store-Text standardmäßig an, die Bibliothek samt Audio geht also in Ihr eigenes iCloud-Konto.",
          "Ist die Transkription auf dem Gerät aus, nutzen manche Sprachen Apples Spracherkennungsdienst.",
          "Die [Nutzungsbedingungen](https://basilai.app/terms.html) überlassen Ihnen die Einhaltung der Gesetze zu Aufnahmen und Einwilligung."
        ]
      },
      "overview": {
        "id": "what-is-basil",
        "title": "Was ist Basil?",
        "content": [
          "**Basil ist eine universelle App-Store-App, die Meetings aufnimmt und auf dem Gerät in Transkripte, Sprecherkennzeichnungen und Zusammenfassungen verwandelt.** Laut Hersteller können Sie persönlich anwesend aufnehmen, Audio- oder Videodateien importieren oder am Mac beide Seiten eines Zoom-, Teams- oder Meet-Gesprächs erfassen, ohne einen Bot ins Meeting zu setzen. Zusammenfassungen kommen auf unterstützten Geräten von Apple Intelligence, und die Transkription deckt etwa 60 Sprachen ab, von denen einige Apples Online-Erkennung brauchen.",
          "Die App wird von TONSOR LLC veröffentlicht. Eine separate Stufe Basil for Law ergänzt Privilegiennachweis, Einwilligungsprotokoll und Mandatsordner; laut Store-Text sind das Werkzeuge zur Dokumentation, die keine Rechtsdienstleistung und keine Rechtsberatung sind, und diese Rezension macht dazu keine rechtlichen Aussagen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Basil wird über den App Store auf iPhone, iPad und Mac installiert; ein direkter Download oder ein Quellcode-Repository wurde nicht gefunden.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "iPhone, iPad und Mac",
            "So erhalten Sie es": "[App Store: Private AI Note Taker: Basil](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500)"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[basilai.app](https://basilai.app)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "[basilai.app/privacy](https://basilai.app/privacy.html)"
          },
          {
            "Option": "Nutzungsbedingungen",
            "So erhalten Sie es": "[basilai.app/terms](https://basilai.app/terms.html)"
          },
          {
            "Option": "Gratistarif",
            "So erhalten Sie es": "$0, 60 Minuten im Monat"
          },
          {
            "Option": "Pro",
            "So erhalten Sie es": "$15.99 im Monat, $129.99 im Jahr oder einmalig $199.00"
          },
          {
            "Option": "Basil for Law",
            "So erhalten Sie es": "$19.99 im Monat oder $199.99 im Jahr"
          }
        ],
        "note": "Geprüfte Version: 2.3.1 vom 8. Dezember 2026 laut [Apples Lookup-Daten](https://itunes.apple.com/lookup?id=6749776500). Der Download ist laut Store 25,3 MB groß; Sprachmodelle kommen von Hugging Face. Die Preise sind In-App-Käufe des US App Store, gelesen am 26. Dezember 2026, abgerechnet von Apple in US-Dollar. Preise in Deutschland können abweichen."
      },
      "requirements": {
        "id": "requirements",
        "title": "Das brauchen Sie",
        "content": [
          "**Der App Store nennt Version 26.0 von iOS, iPadOS und macOS als Minimum; die Website nennt keine.**"
        ],
        "columns": [
          "Punkt",
          "Das sagen die Quellen"
        ],
        "rows": [
          {
            "Punkt": "Betriebssystem",
            "Das sagen die Quellen": "iOS 26.0, iPadOS 26.0 oder macOS 26.0 oder neuer"
          },
          {
            "Punkt": "Mac",
            "Das sagen die Quellen": "Nur Apple Silicon; Intel-Macs nicht unterstützt"
          },
          {
            "Punkt": "Zusammenfassungen",
            "Das sagen die Quellen": "Apple Intelligence, auf unterstützten Geräten"
          },
          {
            "Punkt": "Sprachmodelle",
            "Das sagen die Quellen": "Von Hugging Face geladen; Größe nicht genannt"
          },
          {
            "Punkt": "Speicher",
            "Das sagen die Quellen": "App 25,3 MB; die Hilfeseite verlangt bei Problemen mindestens 1 GB frei"
          },
          {
            "Punkt": "Sprachen",
            "Das sagen die Quellen": "Etwa 60 für die Transkription; Oberfläche in vier"
          }
        ],
        "note": "Ein Mindest-RAM wird nicht genannt."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Basil einrichten",
        "content": "**Vier Schritte von der Installation zu den Notizen** ([Hilfeseite](https://basilai.app/pages/help.html)).",
        "numberedItems": [
          "Aus dem [App Store](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500) auf einem Gerät mit OS 26 installieren.",
          "**On-Device Real-Time Transcription** einschalten und eine Erkennungssprache wählen.",
          "Vor Ort aufnehmen, eine Datei importieren oder am Mac den Computer-Modus für einen Anruf nutzen.",
          "Transkript prüfen, Wörter oder Sprecher korrigieren und exportieren."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Unterstützung lokaler Modelle",
        "content": "**Die Transkription läuft auf dem Gerät, Zusammenfassungen schreibt Apple Intelligence auf unterstützten Geräten** ([Hilfeseite](https://basilai.app/pages/help.html)). Sprachmodelle werden von Hugging Face geladen. Ein Basil-Konto gibt es nicht. Die Datenschutzerklärung nennt als Sprachmodelle Apple Speech im Gerätemodus, WhisperKit und Parakeet ([Datenschutzerklärung](https://basilai.app/privacy.html))."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "content": "**Typische Einsätze laut Hersteller.**",
        "items": [
          "Ein Meeting im Raum aufnehmen und Kernpunkte, Entscheidungen und Aufgaben erhalten.",
          "Am Mac einen Zoom-, Teams- oder Meet-Anruf ohne Bot mitschneiden.",
          "Eine MP3-, M4A-, WAV- oder DRM-freie Videodatei importieren und transkribieren.",
          "Während der Aufnahme „Basil“ sagen, um ein Lesezeichen zu setzen."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Alle Punkte sind Beschreibungen des Herstellers von Website oder App Store.**"
        ],
        "items": [
          "**Aufnahme.** Persönlich mit dem Mikrofon, Import von MP3-, M4A-, WAV- und DRM-freien Videodateien und am Mac ein Computer-Modus für Gespräche; laut Hersteller tritt kein Bot dem Meeting bei.",
          "**Transkripte.** Ein Live-Transkript während der Aufnahme und ein genauerer Endlauf, mit Sprecherkennzeichnung, die bei Nahmikrofon-Audio am besten funktioniert, und Volltextsuche.",
          "**Zusammenfassungen.** Kernpunkte, Entscheidungen und Aufgaben, auf dem Gerät mit Apple Intelligence erzeugt.",
          "**Organisation.** Ordner, Suche, Lesezeichen durch das Sagen von „Basil“ während der Aufnahme, Siri-Kurzbefehle und optionale Ortsmarkierung.",
          "**Export.** Text, Markdown, Notizen und Dateien in jedem Tarif; JSON und CSV in Pro.",
          "**Synchronisierung.** Optionale iCloud-Synchronisierung über Ihr eigenes Konto, wobei vor dem Senden angezeigt wird, was übertragen wird."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "content": "**Aus der [Hilfeseite](https://basilai.app/pages/help.html) und dem Store-Text.**",
        "items": [
          "Sich auf den Flugmodus verlassen, ohne die eigene Sprache mit Erkennung auf dem Gerät getestet zu haben.",
          "Zusammenfassungen auf einem Gerät ohne Apple Intelligence erwarten.",
          "Annehmen, die iCloud-Synchronisierung sei aus: Laut Store-Text ist sie standardmäßig an.",
          "Andere ohne die vor Ort nötige Einwilligung aufnehmen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Datenschutzerklärung (zuletzt aktualisiert am 15. November 2026) erhält Basil weder Ihr Audio noch Ihre Transkripte oder Zusammenfassungen, und die App enthält keine Analysewerkzeuge von Drittanbietern und keine Werbe-Tracker.** Die Website nutzt dagegen Google Analytics und einen Meta-Pixel, die laut Erklärung nie etwas aus der App erhalten.",
          "Daten verlassen das Gerät laut Erklärung nur in diesen Fällen: Die Bibliothek geht bei aktiver Synchronisierung an Ihr eigenes iCloud-Konto; Audio kann bei abgeschalteter Transkription auf dem Gerät für einige Sprachen an Apples Spracherkennung gehen; Sprachmodelle werden von Hugging Face geladen; und eine Support-E-Mail kann ein Protokoll der letzten Stunde App-Ereignisse enthalten. Das Datenschutzlabel im App Store, das laut Apple vom Entwickler stammt und nicht geprüft ist, sagt, der Entwickler erhebe keine Daten."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Transkripte und Zusammenfassungen können Fehler enthalten, und die Einhaltung der Gesetze zu Aufnahmen und Einwilligung liegt laut Nutzungsbedingungen bei Ihnen."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**iPhone- und Mac-Besitzer mit OS 26,** die Meeting-Notizen auf dem Gerät erzeugen möchten und mit 60 Gratisminuten im Monat leben können oder Pro bezahlen.",
          "**Menschen, die Gespräche am Mac aufnehmen** und keinen Bot im Meeting wollen.",
          "**Menschen, die vorhandene Aufnahmen importieren** und Transkripte und Zusammenfassungen ohne Cloud-Dienst wünschen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Whisper Notes](/de/power-local-llm/whisper-notes-review)",
            "Plattformen": "iPhone, iPad, Mac",
            "Preis / Lizenz": "Bezahlt, einmalig / Closed Source",
            "Wichtigster Unterschied": "Offline-Spracherkennung mit Sprecherkennzeichnung"
          },
          {
            "App": "[Aiko](/de/power-local-llm/aiko-review)",
            "Plattformen": "iPhone, iPad, Mac",
            "Preis / Lizenz": "Bezahlt, einmalig / Closed Source",
            "Wichtigster Unterschied": "Whisper-Transkription auf dem Gerät in 100 Sprachen"
          },
          {
            "App": "[Meetily](/de/power-local-llm/meetily-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Gratis-Community-Edition / MIT",
            "Wichtigster Unterschied": "Lokaler Meeting-Assistent mit Zusammenfassungen über Ollama"
          }
        ],
        "note": "Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Auf welchen Geräten läuft Basil?",
            "a": "Der App Store nennt iOS 26.0, iPadOS 26.0 und macOS 26.0 oder neuer, und laut Hersteller werden Intel-Macs, Windows, Android und Linux nicht unterstützt. Zusammenfassungen brauchen auf unterstützten Geräten Apple Intelligence."
          },
          {
            "q": "Funktioniert Basil offline?",
            "a": "Laut Hersteller läuft die Live-Transkription standardmäßig auf dem Gerät; manche Sprachen nutzen Apples Online-Erkennung, wenn Sie das ausschalten. Ob alles offline geht, hängt von der Sprache ab."
          },
          {
            "q": "Was kostet Basil?",
            "a": "Der Download ist kostenlos mit 60 Minuten im Monat. Im US-App-Store kostet Pro $15.99 im Monat, $129.99 im Jahr oder einmalig $199.00, und Basil for Law $19.99 im Monat oder $199.99 im Jahr. Die Preise unterscheiden sich je nach Store."
          },
          {
            "q": "Wer steht hinter Basil?",
            "a": "TONSOR LLC wird im App Store und in der Datenschutzerklärung genannt. Keines von beiden nennt eine Postanschrift oder ein Land, daher zeigt das Verzeichnis keine Länderflagge."
          },
          {
            "q": "Welche Version von Basil ist aktuell?",
            "a": "Version 2.3.1, laut Apples Lookup-Daten am 8. Dezember 2026 veröffentlicht. Geprüft am 26. Dezember 2026."
          },
          {
            "q": "Ist Basil für vertrauliche Meetings sicher?",
            "a": "Laut Datenschutzerklärung laufen Transkription und Zusammenfassungen auf Ihrem Gerät, und Basil erhält weder Audio noch Transkripte oder Zusammenfassungen. Die laut Store-Text standardmäßig aktive iCloud-Synchronisierung und Apples Spracherkennung bei abgeschalteter Gerätetranskription können Daten vom Gerät senden. Holen Sie vor Aufnahmen die Einwilligung ein."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Basil lohnt einen Versuch, wenn Sie ein iPhone oder einen Mac mit Apple Silicon auf OS 26 haben und Meeting-Notizen auf dem Gerät ohne Bot wollen. Die App wird aktiv gepflegt. Vergleichen Sie Ihre monatliche Aufnahmezeit mit den 60 Gratisminuten und klären Sie vor Aufnahmen die Einwilligungsregeln an Ihrem Ort."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Basil-Website](https://basilai.app) — Produktübersicht und Tarife, geprüft am 26. Dezember 2026.",
          "[Basil im App Store](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500) — Kompatibilität, In-App-Käufe, Versionshistorie und Datenschutzlabel.",
          "[Apple-Lookup-Daten zu Basil](https://itunes.apple.com/lookup?id=6749776500) — Version 2.3.1, Veröffentlichungsdatum 8. Dezember 2026 und Release-Notizen.",
          "[Basil-Datenschutzerklärung](https://basilai.app/privacy.html) — zuletzt aktualisiert am 15. November 2026.",
          "[Basil-Nutzungsbedingungen](https://basilai.app/terms.html) — Grenzen des Gratistarifs und Haftungsausschlüsse, zuletzt aktualisiert am 2. November 2026.",
          "[Basil-Preisseite](https://basilai.app/pages/pricing.html) — Tarife und Testphasen.",
          "[Basil help page](https://basilai.app/pages/help.html) — Einrichtung und Grenzen, geprüft am 1. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Whisper-Notes-Rezension](/de/power-local-llm/whisper-notes-review) — eine Offline-Spracherkennungs-App für iPhone, iPad und Mac.",
          "[Aiko-Rezension](/de/power-local-llm/aiko-review) — Whisper-Transkription auf dem Gerät für Mac, iPhone und Vision Pro.",
          "[Meetily-Rezension](/de/power-local-llm/meetily-review) — ein lokaler Meeting-Assistent für den Desktop mit Zusammenfassungen über Ollama."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-26",
    "dateModified": "2026-12-26",
    "next_refresh_due": "2027-06-26",
    "theme": "Voice, Speech & Multimodal",
    "title": "Análisis de Basil: notas de reuniones en iPhone sin bot",
    "seoTitle": "Análisis de Basil: notas de reuniones en iPhone sin bot",
    "intro": "Basil (en la App Store figura como Private AI Note Taker: Basil) es un grabador de reuniones y app de notas para iPhone, iPad y Mac con Apple Silicon que, según su desarrollador, transcribe y resume en el dispositivo sin bot de reunión.",
    "metaDescription": "Análisis de Basil: graba y resume reuniones en tu iPhone, iPad o Mac sin ningún bot en la llamada. Instalación, requisitos, planes y privacidad.",
    "twitterDescription": "Notas de reuniones creadas en tu iPhone, iPad o Mac, sin bot en la llamada. Instalación, requisitos, planes y privacidad.",
    "audience": "Personas que graban reuniones, clases o notas de voz y quieren saber qué sistema exige Basil, qué permite el plan gratuito, qué sale del dispositivo y qué afirmaciones las fuentes dejan sin confirmar.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Basil",
    "targetKeywords": [
      "reseña basil",
      "basil notas ia",
      "basilai.app",
      "basil private ai note taker",
      "límite gratis basil",
      "basil ios 26",
      "basil notas de reuniones en el dispositivo"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac",
      "Apple Silicon",
      "Apple Intelligence"
    ],
    "leadAnswerBlock": "**Basil graba, transcribe y resume reuniones en tu iPhone, iPad o Mac con Apple silicon, sin bots en la llamada y sin que ningún servidor de Basil las reciba, según el autor.** La descarga es gratuita con 60 minutos al mes de grabación o transcripción de archivos, y la App Store indica iOS, iPadOS y macOS 26.0 como mínimo.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Cuánto cuesta Basil?",
        "answer": "La app es gratuita de descargar, con un límite de 60 minutos al mes de grabación o de transcripción de archivos importados. En la App Store de EE. UU., Pro cuesta $15.99 al mes, $129.99 al año o $199.00 una sola vez, y la edición Basil for Law $19.99 al mes o $199.99 al año.",
        "bullets": [
          "Según el desarrollador, Basil no tiene servidor y nunca recibe tu audio, transcripciones ni resúmenes.",
          "Los términos añaden un tope de 30 minutos por grabación en el plan gratuito; la página de precios y los términos discrepan sobre si Free incluye resúmenes.",
          "Las pruebas de Pro duran 3 días en el plan mensual y 7 días en el anual, según el desarrollador.",
          "Los Mac Intel, Windows, Android y Linux no son compatibles, según el desarrollador."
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
        "label": "Antes de instalar Basil",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Basil?",
        "anchor": "what-is-basil"
      },
      {
        "label": "Dónde conseguirla",
        "anchor": "get-it"
      },
      {
        "label": "Qué necesitas",
        "anchor": "requirements"
      },
      {
        "label": "Instalar Basil",
        "anchor": "setup-steps"
      },
      {
        "label": "Soporte para modelos locales",
        "anchor": "local-model-support"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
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
            "text": "Basil es una app de notas de IA local para iPhone, iPad y Mac con Apple Silicon que graba, transcribe y resume reuniones en el dispositivo."
          },
          {
            "type": "plain-terms",
            "text": "Grabas una reunión, importas un archivo o, en un Mac, capturas una llamada; según el desarrollador, Basil la transcribe en el dispositivo, etiqueta a los hablantes y escribe un resumen."
          }
        ],
        "items": [
          "La razón principal para probarlo: según el autor, las reuniones se transcriben y resumen en el dispositivo, y en Mac se capta una llamada sin bot.",
          "Mantenimiento: la versión 2.3.1 salió el 8 de diciembre de 2026, así que no se aplica aviso de proyecto parado.",
          "Requisito: iOS 26.0, iPadOS 26.0 o macOS 26.0 o posterior, según la App Store.",
          "Planes: Gratis cubre 60 minutos al mes; Pro, a 15,99 dólares al mes en la tienda de EE. UU., elimina el límite."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se basa en las fuentes citadas abajo, consultadas el 26 de diciembre de 2026 y el 1 de enero de 2027. PromptQuorum no ha probado Basil en la práctica; las afirmaciones de velocidad, precisión y privacidad son del autor."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Basil",
        "content": "**Comprueba primero tu dispositivo y tu tiempo de grabación: según la App Store, Basil necesita OS 26, y el plan gratuito cubre 60 minutos al mes.**",
        "items": [
          "La [ficha de la App Store](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500) indica la versión 26.0 para iPhone, iPad y Mac; no admite Mac Intel, Windows ni Android.",
          "La sincronización con iCloud está activada por defecto según el texto de la tienda: la biblioteca, audio incluido, va a tu propia cuenta de iCloud.",
          "Con la transcripción en el dispositivo desactivada, algunos idiomas usan el servicio de voz de Apple.",
          "Los [términos](https://basilai.app/terms.html) dejan en tus manos cumplir las leyes de grabación y consentimiento."
        ]
      },
      "overview": {
        "id": "what-is-basil",
        "title": "¿Qué es Basil?",
        "content": [
          "**Basil es una app universal de la App Store que graba reuniones y las convierte, en el dispositivo, en transcripciones, etiquetas de hablantes y resúmenes.** Según el desarrollador, puedes grabar en persona, importar archivos de audio o vídeo o, en un Mac, capturar ambos lados de una llamada de Zoom, Teams o Meet sin meter un bot en la reunión. Los resúmenes los genera Apple Intelligence en los dispositivos compatibles, y la transcripción abarca unos 60 idiomas, algunos de los cuales necesitan el reconocimiento en línea de Apple.",
          "La app la publica TONSOR LLC. Un nivel aparte, Basil for Law, añade atestación de privilegio, registro de consentimiento y carpetas por asunto; según el texto de la tienda son herramientas de registro que no constituyen servicios ni asesoramiento jurídico, y esta reseña no hace afirmaciones legales sobre ellas."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirla",
        "content": [
          "**Basil se instala desde la App Store en iPhone, iPad y Mac; no se encontró descarga directa ni repositorio de código.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirla"
        ],
        "rows": [
          {
            "Opción": "iPhone, iPad y Mac",
            "Cómo conseguirla": "[App Store: Private AI Note Taker: Basil](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirla": "[basilai.app](https://basilai.app)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirla": "[basilai.app/privacy](https://basilai.app/privacy.html)"
          },
          {
            "Opción": "Términos de uso",
            "Cómo conseguirla": "[basilai.app/terms](https://basilai.app/terms.html)"
          },
          {
            "Opción": "Plan gratuito",
            "Cómo conseguirla": "$0, 60 minutos al mes"
          },
          {
            "Opción": "Pro",
            "Cómo conseguirla": "$15.99 al mes, $129.99 al año o $199.00 una vez"
          },
          {
            "Opción": "Basil for Law",
            "Cómo conseguirla": "$19.99 al mes o $199.99 al año"
          }
        ],
        "note": "Versión analizada: 2.3.1, publicada el 8 de diciembre de 2026 según los [datos de Apple](https://itunes.apple.com/lookup?id=6749776500). La descarga pesa 25,3 MB según la tienda; los modelos de voz vienen de Hugging Face. Los precios son compras dentro de la app de la App Store de EE. UU., leídos el 26 de diciembre de 2026 y cobrados en dólares por Apple. Los precios en tu país pueden variar."
      },
      "requirements": {
        "id": "requirements",
        "title": "Qué necesitas",
        "content": [
          "**La App Store indica la versión 26.0 de iOS, iPadOS y macOS como mínimo; el sitio web no indica ninguna.**"
        ],
        "columns": [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Sistema operativo",
            "Lo que dicen las fuentes": "iOS 26.0, iPadOS 26.0 o macOS 26.0 o posterior"
          },
          {
            "Elemento": "Mac",
            "Lo que dicen las fuentes": "Solo Apple Silicon; los Mac Intel no son compatibles"
          },
          {
            "Elemento": "Resúmenes",
            "Lo que dicen las fuentes": "Apple Intelligence, en dispositivos compatibles"
          },
          {
            "Elemento": "Modelos de voz",
            "Lo que dicen las fuentes": "Descargados de Hugging Face; tamaño no indicado"
          },
          {
            "Elemento": "Almacenamiento",
            "Lo que dicen las fuentes": "App de 25.3 MB; la ayuda pide al menos 1 GB libre si hay problemas"
          },
          {
            "Elemento": "Idiomas",
            "Lo que dicen las fuentes": "Unos 60 para la transcripción; interfaz en cuatro"
          }
        ],
        "note": "No se publica una RAM mínima."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Instalar Basil",
        "content": "**Cuatro pasos desde la instalación hasta las notas** ([página de ayuda](https://basilai.app/pages/help.html)).",
        "numberedItems": [
          "Instálalo desde la [App Store](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500) en un dispositivo con OS 26.",
          "Activa **On-Device Real-Time Transcription** y elige un idioma de reconocimiento.",
          "Graba en persona, importa un archivo o usa el modo ordenador en Mac para una llamada.",
          "Revisa la transcripción, corrige palabras o hablantes y exporta."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Soporte para modelos locales",
        "content": "**La transcripción se ejecuta en el dispositivo, y los resúmenes los escribe Apple Intelligence en los dispositivos compatibles** ([página de ayuda](https://basilai.app/pages/help.html)). Los modelos de voz se descargan de Hugging Face. No hay que crear cuenta de Basil. La política de privacidad cita como modelos de voz Apple Speech en modo local, WhisperKit y Parakeet ([política de privacidad](https://basilai.app/privacy.html))."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "content": "**Usos habituales que describe el autor.**",
        "items": [
          "Grabar una reunión presencial y obtener puntos clave, decisiones y tareas.",
          "Captar en Mac una llamada de Zoom, Teams o Meet sin bot.",
          "Importar un MP3, M4A, WAV o un vídeo sin DRM y transcribirlo.",
          "Decir «Basil» durante la grabación para poner un marcador."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Cada punto siguiente es la descripción del autor en su web o en la App Store.**"
        ],
        "items": [
          "**Grabación.** En persona con el micrófono, importación de archivos MP3, M4A, WAV y vídeo sin DRM, y en un Mac un modo ordenador para llamadas; según el desarrollador, ningún bot se une a la reunión.",
          "**Transcripciones.** Una transcripción en directo durante la grabación y una pasada final más precisa, con etiquetas de hablantes que funcionan mejor con audio de micrófono cercano, y búsqueda de texto completo.",
          "**Resúmenes.** Puntos clave, decisiones y tareas generados en el dispositivo con Apple Intelligence.",
          "**Organización.** Carpetas, búsqueda, marcadores al decir «Basil» durante la grabación, Atajos de Siri y etiquetado de ubicación opcional.",
          "**Exportación.** Texto, Markdown, Notas y Archivos en todos los planes; JSON y CSV con Pro.",
          "**Sincronización.** Sincronización opcional con iCloud mediante tu propia cuenta, mostrando qué se envía antes de moverlo."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "content": "**De la [página de ayuda](https://basilai.app/pages/help.html) y el texto de la tienda.**",
        "items": [
          "Confiar en el modo avión sin probar antes tu idioma con la transcripción en el dispositivo.",
          "Esperar resúmenes en un dispositivo sin Apple Intelligence.",
          "Suponer que iCloud está desactivado: el texto de la tienda dice que está activado por defecto.",
          "Grabar a otras personas sin el consentimiento que exija tu jurisdicción."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según la política de privacidad (actualizada el 15 de noviembre de 2026), Basil no recibe tu audio, transcripciones ni resúmenes, y la app no contiene analítica de terceros ni rastreadores publicitarios.** El sitio web sí usa Google Analytics y un píxel de Meta, que según la política nunca reciben nada de la app.",
          "Según la política, los datos salen del dispositivo solo en estos casos: la biblioteca va a tu propia cuenta de iCloud cuando la sincronización está activada; el audio puede ir al servicio de voz de Apple en algunos idiomas cuando la transcripción en el dispositivo está desactivada; los modelos de voz se descargan de Hugging Face; y un correo a soporte puede incluir un registro de la última hora de eventos de la app. La etiqueta de privacidad de la App Store, que según Apple la rellena el desarrollador y no está verificada, dice que el desarrollador no recopila datos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Las transcripciones y resúmenes pueden tener errores, y los términos dejan en manos del usuario cumplir las leyes de grabación y consentimiento."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Propietarios de iPhone y Mac con OS 26** que quieren notas de reuniones hechas en el dispositivo y pueden vivir con 60 minutos gratis al mes o pagar Pro.",
          "**Personas que graban llamadas en un Mac** y no quieren un bot en la reunión.",
          "**Personas que importan grabaciones existentes** y quieren transcripciones y resúmenes sin un servicio en la nube."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Whisper Notes](/es/power-local-llm/whisper-notes-review)",
            "Plataformas": "iPhone, iPad, Mac",
            "Precio / licencia": "De pago, pago único / código cerrado",
            "Diferencia principal": "Reconocimiento de voz sin conexión con etiquetas de hablantes"
          },
          {
            "App": "[Aiko](/es/power-local-llm/aiko-review)",
            "Plataformas": "iPhone, iPad, Mac",
            "Precio / licencia": "De pago, pago único / código cerrado",
            "Diferencia principal": "Transcripción Whisper en el dispositivo en 100 idiomas"
          },
          {
            "App": "[Meetily](/es/power-local-llm/meetily-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Edición comunitaria gratuita / MIT",
            "Diferencia principal": "Asistente de reuniones local con resúmenes vía Ollama"
          }
        ],
        "note": "Los datos de la competencia cambian a menudo; confirma precio, licencia y plataformas en su propia ficha."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿En qué dispositivos funciona Basil?",
            "a": "La App Store indica iOS 26.0, iPadOS 26.0 y macOS 26.0 o posterior, y según el desarrollador los Mac Intel, Windows, Android y Linux no son compatibles. Los resúmenes necesitan Apple Intelligence en los dispositivos compatibles."
          },
          {
            "q": "¿Basil funciona sin conexión?",
            "a": "Según el autor, la transcripción en directo se hace en el dispositivo por defecto, y algunos idiomas usan el reconocimiento en línea de Apple si la desactivas. Que funcione del todo sin conexión depende del idioma."
          },
          {
            "q": "¿Cuánto cuesta Basil?",
            "a": "La descarga es gratuita con 60 minutos al mes. En la App Store de EE. UU., Pro cuesta $15.99 al mes, $129.99 al año o $199.00 una vez, y Basil for Law $19.99 al mes o $199.99 al año. Los precios difieren según la tienda."
          },
          {
            "q": "¿Quién hace Basil?",
            "a": "TONSOR LLC aparece en la App Store y en la política de privacidad. Ninguna indica dirección postal ni país, por lo que el directorio no muestra bandera de sede."
          },
          {
            "q": "¿Cuál es la última versión de Basil?",
            "a": "La versión 2.3.1, publicada el 8 de diciembre de 2026 según los datos de consulta de Apple. Comprobado el 26 de diciembre de 2026."
          },
          {
            "q": "¿Es seguro Basil para reuniones privadas?",
            "a": "Según la política de privacidad, la transcripción y los resúmenes se ejecutan en tu dispositivo y Basil no recibe audio, transcripciones ni resúmenes. La sincronización con iCloud, activada por defecto según el texto de la tienda, y el servicio de voz de Apple con la transcripción local desactivada pueden sacar datos del dispositivo. Pide consentimiento antes de grabar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Basil merece la pena si tienes un iPhone o un Mac con Apple silicon con OS 26 y quieres notas de reuniones hechas en el dispositivo, sin bot en la llamada. Se actualiza activamente. Compara tu tiempo de grabación con los 60 minutos gratuitos y revisa las normas de consentimiento de tu país antes de grabar a otras personas."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Basil](https://basilai.app) — resumen del producto y planes, comprobados el 26 de diciembre de 2026.",
          "[Basil en la App Store](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500) — compatibilidad, compras dentro de la app, historial de versiones y etiqueta de privacidad.",
          "[Datos de consulta de Apple sobre Basil](https://itunes.apple.com/lookup?id=6749776500) — versión 2.3.1, fecha de lanzamiento del 8 de diciembre de 2026 y notas de la versión.",
          "[Política de privacidad de Basil](https://basilai.app/privacy.html) — actualizada el 15 de noviembre de 2026.",
          "[Términos de uso de Basil](https://basilai.app/terms.html) — límites del plan gratuito y descargos, actualizados el 2 de noviembre de 2026.",
          "[Página de precios de Basil](https://basilai.app/pages/pricing.html) — planes y duración de las pruebas.",
          "[Basil help page](https://basilai.app/pages/help.html) — instalación y límites, consultada el 1 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Whisper Notes](/es/power-local-llm/whisper-notes-review) — una app de reconocimiento de voz sin conexión para iPhone, iPad y Mac.",
          "[Reseña de Aiko](/es/power-local-llm/aiko-review) — transcripción Whisper en el dispositivo para Mac, iPhone y Vision Pro.",
          "[Reseña de Meetily](/es/power-local-llm/meetily-review) — un asistente de reuniones local para escritorio con resúmenes vía Ollama."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-26",
    "dateModified": "2026-12-26",
    "next_refresh_due": "2027-06-26",
    "theme": "Voice, Speech & Multimodal",
    "title": "Basil : avis, des comptes rendus sur iPhone sans bot",
    "seoTitle": "Basil : avis, des comptes rendus sur iPhone sans bot",
    "intro": "Basil (listée sur l’App Store sous le nom Private AI Note Taker: Basil) est un enregistreur de réunions et un outil de prise de notes pour iPhone, iPad et Mac Apple Silicon qui, selon son éditeur, transcrit et résume sur l’appareil sans robot de réunion.",
    "metaDescription": "Avis Basil : enregistre et résume vos réunions sur iPhone, iPad ou Mac sans bot dans l’appel. Installation, prérequis, forfaits et confidentialité.",
    "twitterDescription": "Des comptes rendus créés sur iPhone, iPad ou Mac, sans bot dans l’appel. Installation, prérequis, forfaits et confidentialité.",
    "audience": "Les personnes qui enregistrent réunions, cours ou notes vocales et veulent savoir quel système Basil exige, ce que permet l’offre gratuite, ce qui quitte l’appareil et quelles affirmations les sources laissent non confirmées.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Basil",
    "targetKeywords": [
      "avis basil",
      "basil notes ia",
      "basilai.app",
      "basil private ai note taker",
      "limite gratuite basil",
      "basil ios 26",
      "basil notes de réunion sur l’appareil"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac",
      "Apple Silicon",
      "Apple Intelligence"
    ],
    "leadAnswerBlock": "**Basil enregistre, transcrit et résume vos réunions sur iPhone, iPad ou Mac Apple silicon, sans bot dans l’appel et sans qu’aucun serveur Basil ne les reçoive, selon l’éditeur.** L’application est téléchargeable gratuitement avec 60 minutes d’enregistrement ou de transcription par mois, et l’App Store indique iOS, iPadOS et macOS 26.0 au minimum.",
    "quickAnswerTop": {
      "fr": {
        "question": "Combien coûte Basil ?",
        "answer": "L’app se télécharge gratuitement, avec une limite de 60 minutes par mois d’enregistrement ou de transcription de fichiers importés. Sur l’App Store américain, Pro coûte $15.99 par mois, $129.99 par an ou $199.00 en une fois, et l’édition Basil for Law $19.99 par mois ou $199.99 par an.",
        "bullets": [
          "Selon l’éditeur, Basil n’a pas de serveur et ne reçoit jamais votre audio, vos transcriptions ni vos résumés.",
          "Les conditions ajoutent une limite de 30 minutes par enregistrement dans l’offre gratuite ; la page de tarifs et les conditions se contredisent sur la présence de résumés dans Free.",
          "Les essais Pro durent 3 jours pour l’offre mensuelle et 7 jours pour l’offre annuelle, selon l’éditeur.",
          "Les Mac Intel, Windows, Android et Linux ne sont pas pris en charge, selon l’éditeur."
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
        "label": "Avant d’installer Basil",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Basil ?",
        "anchor": "what-is-basil"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Ce qu’il vous faut",
        "anchor": "requirements"
      },
      {
        "label": "Installer Basil",
        "anchor": "setup-steps"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-model-support"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui il s’adresse",
        "anchor": "who-should-use"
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
        "label": "Lectures associées",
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
            "text": "Basil est un outil de notes d’IA locale pour iPhone, iPad et Mac Apple Silicon qui enregistre, transcrit et résume les réunions sur l’appareil."
          },
          {
            "type": "plain-terms",
            "text": "Vous enregistrez une réunion, importez un fichier ou, sur Mac, capturez un appel ; selon l’éditeur, Basil le transcrit sur l’appareil, identifie les locuteurs et rédige un résumé."
          }
        ],
        "items": [
          "La principale raison de l’essayer : selon l’éditeur, les réunions sont transcrites et résumées sur l’appareil, et sur Mac un appel est capté sans bot.",
          "Suivi : la version 2.3.1 est sortie le 8 décembre 2026 ; pas d’avertissement de projet délaissé.",
          "Prérequis : iOS 26.0, iPadOS 26.0 ou macOS 26.0 ou plus récent, selon l’App Store.",
          "Forfaits : le gratuit couvre 60 minutes par mois ; Pro, à 15,99 dollars US par mois (boutique américaine), supprime la limite."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur les sources listées ci-dessous, consultées le 26 décembre 2026 et le 1er janvier 2027. PromptQuorum n’a pas testé Basil en pratique ; les affirmations sur la vitesse, la précision et la confidentialité sont celles de l’éditeur."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Basil",
        "content": "**Vérifiez d’abord votre appareil et votre temps d’enregistrement : selon l’App Store, Basil exige OS 26, et le forfait gratuit couvre 60 minutes par mois.**",
        "items": [
          "La [fiche App Store](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500) indique la version 26.0 pour iPhone, iPad et Mac ; les Mac Intel, Windows et Android ne sont pas pris en charge.",
          "La synchronisation iCloud est activée par défaut selon le texte de la boutique : la bibliothèque, audio compris, va dans votre propre compte iCloud.",
          "Si la transcription sur l’appareil est désactivée, certaines langues passent par le service vocal d’Apple.",
          "Les [conditions](https://basilai.app/terms.html) vous laissent le respect des lois sur l’enregistrement et le consentement."
        ]
      },
      "overview": {
        "id": "what-is-basil",
        "title": "Qu’est-ce que Basil ?",
        "content": [
          "**Basil est une app universelle de l’App Store qui enregistre les réunions et les transforme, sur l’appareil, en transcriptions, identifications de locuteurs et résumés.** Selon l’éditeur, vous pouvez enregistrer en présentiel, importer des fichiers audio ou vidéo ou, sur Mac, capturer les deux côtés d’un appel Zoom, Teams ou Meet sans placer de robot dans la réunion. Les résumés viennent d’Apple Intelligence sur les appareils compatibles, et la transcription couvre environ 60 langues, dont certaines exigent la reconnaissance en ligne d’Apple.",
          "L’app est publiée par TONSOR LLC. Une offre distincte, Basil for Law, ajoute une attestation de privilège, un journal de consentement et des dossiers par affaire ; selon le texte du store, ce sont des outils de conservation de preuves qui ne constituent ni un service juridique ni un conseil juridique, et cet avis n’avance aucune affirmation juridique à leur sujet."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Basil s’installe depuis l’App Store sur iPhone, iPad et Mac ; aucun téléchargement direct ni dépôt de code source n’a été trouvé.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "iPhone, iPad et Mac",
            "Comment l’obtenir": "[App Store : Private AI Note Taker: Basil](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500)"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[basilai.app](https://basilai.app)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[basilai.app/privacy](https://basilai.app/privacy.html)"
          },
          {
            "Option": "Conditions d’utilisation",
            "Comment l’obtenir": "[basilai.app/terms](https://basilai.app/terms.html)"
          },
          {
            "Option": "Offre gratuite",
            "Comment l’obtenir": "$0, 60 minutes par mois"
          },
          {
            "Option": "Pro",
            "Comment l’obtenir": "$15.99 par mois, $129.99 par an ou $199.00 en une fois"
          },
          {
            "Option": "Basil for Law",
            "Comment l’obtenir": "$19.99 par mois ou $199.99 par an"
          }
        ],
        "note": "Version examinée : 2.3.1, publiée le 8 décembre 2026 selon les [données Apple](https://itunes.apple.com/lookup?id=6749776500). Le téléchargement pèse 25,3 Mo selon la boutique ; les modèles vocaux viennent de Hugging Face. Les prix sont les achats intégrés de l’App Store américain, consultés le 26 décembre 2026 et facturés en dollars US par Apple . Les prix en France peuvent varier."
      },
      "requirements": {
        "id": "requirements",
        "title": "Ce qu’il vous faut",
        "content": [
          "**L’App Store indique la version 26.0 d’iOS, d’iPadOS et de macOS comme minimum ; le site n’en indique aucune.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Système d’exploitation",
            "Ce que disent les sources": "iOS 26.0, iPadOS 26.0 ou macOS 26.0 ou plus récent"
          },
          {
            "Élément": "Mac",
            "Ce que disent les sources": "Apple Silicon uniquement ; Mac Intel non pris en charge"
          },
          {
            "Élément": "Résumés",
            "Ce que disent les sources": "Apple Intelligence, sur les appareils compatibles"
          },
          {
            "Élément": "Modèles vocaux",
            "Ce que disent les sources": "Téléchargés depuis Hugging Face ; taille non indiquée"
          },
          {
            "Élément": "Stockage",
            "Ce que disent les sources": "App de 25,3 Mo ; l’aide demande au moins 1 Go libre en cas de problème"
          },
          {
            "Élément": "Langues",
            "Ce que disent les sources": "Environ 60 pour la transcription ; interface en quatre"
          }
        ],
        "note": "Aucune RAM minimale n’est publiée."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Installer Basil",
        "content": "**Quatre étapes de l’installation aux notes** ([page d’aide](https://basilai.app/pages/help.html)).",
        "numberedItems": [
          "Installez-le depuis l’[App Store](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500) sur un appareil sous OS 26.",
          "Activez **On-Device Real-Time Transcription** et choisissez une langue de reconnaissance.",
          "Enregistrez sur place, importez un fichier ou utilisez le mode ordinateur sur Mac pour un appel.",
          "Relisez la transcription, corrigez mots ou intervenants, puis exportez."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Prise en charge des modèles locaux",
        "content": "**La transcription s’exécute sur l’appareil, et les résumés sont rédigés par Apple Intelligence sur les appareils compatibles** ([page d’aide](https://basilai.app/pages/help.html)). Les modèles vocaux sont téléchargés depuis Hugging Face. Aucun compte Basil n’est à créer. La politique de confidentialité cite comme modèles vocaux Apple Speech en mode sur l’appareil, WhisperKit et Parakeet ([politique de confidentialité](https://basilai.app/privacy.html))."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "content": "**Usages courants décrits par l’éditeur.**",
        "items": [
          "Enregistrer une réunion en salle et obtenir points clés, décisions et actions.",
          "Capter sur Mac un appel Zoom, Teams ou Meet sans bot.",
          "Importer un fichier MP3, M4A, WAV ou une vidéo sans DRM et le transcrire.",
          "Dire « Basil » pendant l’enregistrement pour poser un signet."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Chaque point ci-dessous est la description de l’éditeur, tirée de son site ou de l’App Store.**"
        ],
        "items": [
          "**Enregistrement.** En présentiel avec le micro, import de fichiers MP3, M4A, WAV et vidéo sans DRM, et, sur Mac, un mode ordinateur pour les appels ; selon l’éditeur, aucun robot ne rejoint la réunion.",
          "**Transcriptions.** Une transcription en direct pendant l’enregistrement et une passe finale plus précise, avec identification des locuteurs qui marche mieux avec un micro proche, et recherche plein texte.",
          "**Résumés.** Points clés, décisions et actions générés sur l’appareil avec Apple Intelligence.",
          "**Organisation.** Dossiers, recherche, marque-pages en disant « Basil » pendant l’enregistrement, Raccourcis Siri et géolocalisation facultative.",
          "**Export.** Texte, Markdown, Notes et Fichiers dans chaque offre ; JSON et CSV avec Pro.",
          "**Synchronisation.** Synchronisation iCloud facultative via votre propre compte, avec affichage de ce qui est envoyé avant tout transfert."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "content": "**D’après la [page d’aide](https://basilai.app/pages/help.html) et le texte de la boutique.**",
        "items": [
          "Compter sur le mode avion sans avoir testé sa langue en transcription sur l’appareil.",
          "Attendre des résumés sur un appareil sans Apple Intelligence.",
          "Croire la synchronisation iCloud désactivée : le texte de la boutique la dit activée par défaut.",
          "Enregistrer des personnes sans le consentement exigé chez vous."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon la politique de confidentialité (mise à jour le 15 novembre 2026), Basil ne reçoit ni votre audio, ni vos transcriptions, ni vos résumés, et l’app ne contient ni outil d’analyse tiers ni traceur publicitaire.** Le site, lui, utilise Google Analytics et un pixel Meta, qui, dit la politique, ne reçoivent rien de l’app.",
          "Selon la politique, des données quittent l’appareil seulement dans ces cas : la bibliothèque part vers votre propre compte iCloud quand la synchronisation est active ; l’audio peut aller au service vocal d’Apple pour certaines langues quand la transcription sur l’appareil est désactivée ; les modèles vocaux se téléchargent depuis Hugging Face ; et un e-mail d’assistance peut contenir un journal de la dernière heure d’événements de l’app. L’étiquette de confidentialité de l’App Store, que selon Apple le développeur a renseignée sans vérification, dit que le développeur ne collecte aucune donnée."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Les transcriptions et résumés peuvent contenir des erreurs, et les conditions vous laissent le respect des lois sur l’enregistrement et le consentement."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Les propriétaires d’iPhone et de Mac sous OS 26** qui veulent des notes de réunion produites sur l’appareil et peuvent se contenter de 60 minutes gratuites par mois ou payer Pro.",
          "**Les personnes qui enregistrent des appels sur Mac** et ne veulent pas de robot dans la réunion.",
          "**Les personnes qui importent des enregistrements existants** et veulent transcriptions et résumés sans service cloud."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "App": "[Whisper Notes](/fr/power-local-llm/whisper-notes-review)",
            "Plateformes": "iPhone, iPad, Mac",
            "Prix / licence": "Payant, achat unique / code fermé",
            "Différence principale": "Reconnaissance vocale hors ligne avec identification des locuteurs"
          },
          {
            "App": "[Aiko](/fr/power-local-llm/aiko-review)",
            "Plateformes": "iPhone, iPad, Mac",
            "Prix / licence": "Payant, achat unique / code fermé",
            "Différence principale": "Transcription Whisper sur l’appareil en 100 langues"
          },
          {
            "App": "[Meetily](/fr/power-local-llm/meetily-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Édition communautaire gratuite / MIT",
            "Différence principale": "Assistant de réunion local avec résumés via Ollama"
          }
        ],
        "note": "Les informations sur les concurrents changent souvent ; vérifiez prix, licence et plateformes sur leur propre fiche."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Sur quels appareils Basil fonctionne-t-elle ?",
            "a": "L’App Store indique iOS 26.0, iPadOS 26.0 et macOS 26.0 ou plus récent, et selon l’éditeur les Mac Intel, Windows, Android et Linux ne sont pas pris en charge. Les résumés exigent Apple Intelligence sur les appareils compatibles."
          },
          {
            "q": "Basil fonctionne-t-elle hors ligne ?",
            "a": "Selon l’éditeur, la transcription en direct se fait par défaut sur l’appareil, et certaines langues utilisent la reconnaissance en ligne d’Apple si vous la désactivez. Le fonctionnement hors ligne complet dépend de la langue."
          },
          {
            "q": "Combien coûte Basil ?",
            "a": "Le téléchargement est gratuit avec 60 minutes par mois. Sur l’App Store américain, Pro coûte $15.99 par mois, $129.99 par an ou $199.00 en une fois, et Basil for Law $19.99 par mois ou $199.99 par an. Les prix diffèrent selon le store."
          },
          {
            "q": "Qui fait Basil ?",
            "a": "TONSOR LLC est citée sur l’App Store et dans la politique de confidentialité. Aucune des deux n’indique d’adresse postale ni de pays, donc le répertoire n’affiche aucun drapeau de siège."
          },
          {
            "q": "Quelle est la dernière version de Basil ?",
            "a": "La version 2.3.1, publiée le 8 décembre 2026 selon les données de recherche d’Apple. Vérifié le 26 décembre 2026."
          },
          {
            "q": "Basil est-il sûr pour des réunions confidentielles ?",
            "a": "Selon la politique de confidentialité, la transcription et les résumés s’exécutent sur votre appareil et Basil ne reçoit ni audio, ni transcriptions, ni résumés. La synchronisation iCloud, activée par défaut selon le texte de la boutique, et le service vocal d’Apple quand la transcription locale est désactivée peuvent envoyer des données hors de l’appareil. Obtenez le consentement avant d’enregistrer."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Basil mérite un essai si vous avez un iPhone ou un Mac Apple silicon sous OS 26 et voulez des comptes rendus créés sur l’appareil, sans bot dans l’appel. L’application est activement mise à jour. Comparez votre temps d’enregistrement aux 60 minutes gratuites et vérifiez les règles de consentement de votre pays avant d’enregistrer autrui."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Basil](https://basilai.app) — présentation du produit et offres, vérifiés le 26 décembre 2026.",
          "[Basil sur l’App Store](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500) — compatibilité, achats intégrés, historique des versions et étiquette de confidentialité.",
          "[Données de recherche d’Apple pour Basil](https://itunes.apple.com/lookup?id=6749776500) — version 2.3.1, date de sortie du 8 décembre 2026 et notes de version.",
          "[Politique de confidentialité de Basil](https://basilai.app/privacy.html) — mise à jour le 15 novembre 2026.",
          "[Conditions d’utilisation de Basil](https://basilai.app/terms.html) — limites de l’offre gratuite et avertissements, mises à jour le 2 novembre 2026.",
          "[Page de tarifs de Basil](https://basilai.app/pages/pricing.html) — offres et durées d’essai.",
          "[Basil help page](https://basilai.app/pages/help.html) — installation et limites, consultée le 1er janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur Whisper Notes](/fr/power-local-llm/whisper-notes-review) — une app de reconnaissance vocale hors ligne pour iPhone, iPad et Mac.",
          "[Avis sur Aiko](/fr/power-local-llm/aiko-review) — transcription Whisper sur l’appareil pour Mac, iPhone et Vision Pro.",
          "[Avis sur Meetily](/fr/power-local-llm/meetily-review) — un assistant de réunion local pour ordinateur avec résumés via Ollama."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-26",
    "dateModified": "2026-12-26",
    "next_refresh_due": "2027-06-26",
    "theme": "Voice, Speech & Multimodal",
    "title": "Basilレビュー：iPhoneでボットなしの議事録",
    "seoTitle": "Basilレビュー：iPhoneでボットなしの議事録",
    "intro": "Basil（App Storeでの掲載名はPrivate AI Note Taker: Basil）は、開発元によると、会議のボットを使わずに端末上で文字起こしと要約を行う、iPhone・iPad・Apple Silicon Mac向けの会議レコーダー兼ノートアプリです。",
    "metaDescription": "Basilレビュー。会議にボットを参加させず、iPhone・iPad・Mac上で録音と要約ができるアプリです。導入手順、動作条件、料金プラン、データの扱いを解説します。",
    "twitterDescription": "会議にボットを入れず、iPhone・iPad・Macの端末上で議事録を作成。導入手順、動作条件、料金、データの扱いを解説。",
    "audience": "会議、講義、音声メモを録音し、Basilに必要なOS、無料プランでできること、端末の外に出るデータ、情報源が未確認のままにしている点を知りたい方。",
    "readTime": "7分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Basil レビュー",
    "targetKeywords": [
      "basil レビュー",
      "basil ai ノート",
      "basilai.app",
      "basil private ai note taker",
      "basil 無料 上限",
      "basil ios 26",
      "basil 端末内 議事録"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac",
      "Apple Silicon",
      "Apple Intelligence"
    ],
    "leadAnswerBlock": "**Basilは、開発元によると、会議にボットを参加させず、Basilのサーバーに送ることもなく、iPhone・iPad・Apple Silicon Mac上で会議を録音、文字起こし、要約します。** ダウンロードは無料で、録音またはファイルの文字起こしは月60分まで、App Storeは最低条件をiOS、iPadOS、macOS 26.0としています。",
    "quickAnswerTop": {
      "ja": {
        "question": "Basilの費用はいくらですか。",
        "answer": "アプリは無料でダウンロードでき、録音またはインポートファイルの文字起こしは月60分までです。米国のApp StoreではProが月額$15.99、年額$129.99、買い切り$199.00、Basil for Law版が月額$19.99または年額$199.99です。",
        "bullets": [
          "開発元によると、Basilにはサーバーがなく、音声、文字起こし、要約を受け取ることはありません。",
          "利用規約には無料プランで1回の録音30分までという上限もあり、Freeに要約が含まれるかについて料金ページと規約の記載が食い違います。",
          "開発元によると、Proの体験期間は月額プランが3日間、年額プランが7日間です。",
          "開発元によると、Intel Mac、Windows、Android、Linuxには対応していません。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "Basilをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Basilとは",
        "anchor": "what-is-basil"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "必要な環境",
        "anchor": "requirements"
      },
      {
        "label": "Basilの導入手順",
        "anchor": "setup-steps"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-model-support"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "競合と代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "総評",
        "anchor": "verdict"
      },
      {
        "label": "情報源",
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
            "text": "Basilは、会議を端末上で録音・文字起こし・要約する、iPhone・iPad・Apple Silicon Mac向けのローカルAIノートアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "会議を録音するか、ファイルをインポートするか、Macで通話を取り込みます。開発元によると、Basilは端末上で文字起こしを行い、話者を区別し、要約を作成します。"
          }
        ],
        "items": [
          "試す主な理由：開発元によると会議は端末上で文字起こし・要約され、Macではボットなしで通話を録れます。",
          "保守状況：バージョン2.3.1は2026年12月8日公開で、放置の警告は対象外です。",
          "動作条件：App StoreによるとiOS 26.0、iPadOS 26.0、macOS 26.0以降。",
          "プラン：無料は月60分まで。米国ストアで月15.99米ドルのProは上限がなくなります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューは下記の出典を2026年12月26日と2027年1月1日に確認してまとめました。PromptQuorumはBasilの実機検証をしていません。速度、精度、プライバシーに関する内容は開発元の説明です。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Basilをインストールする前に",
        "content": "**まず端末と月の録音時間を確認してください。App StoreによるとOS 26が必要で、無料プランは月60分です。**",
        "items": [
          "[App Storeのページ](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500)はiPhone、iPad、Macのバージョン26.0を条件としています。Intel Mac、Windows、Androidは対象外です。",
          "ストアの説明ではiCloud同期は既定でオンのため、音声を含むライブラリは自分のiCloudに保存されます。",
          "端末上の文字起こしをオフにすると、一部の言語はAppleの音声認識サービスを使います。",
          "[利用規約](https://basilai.app/terms.html)では、録音と同意に関する法律の順守は利用者の責任です。"
        ]
      },
      "overview": {
        "id": "what-is-basil",
        "title": "Basilとは",
        "content": [
          "**Basilは、会議を録音し、端末上で文字起こし、話者表示、要約にするApp Storeのユニバーサルアプリです。** 開発元によると、対面での録音、音声・動画ファイルのインポート、Macでの通話の両側の取り込み（ボットを会議に入れずに、Zoom、Teams、Meet）ができます。要約は対応端末ではApple Intelligenceが作成し、文字起こしは約60言語に対応しますが、一部の言語はAppleのオンライン認識を必要とします。",
          "アプリの提供元はTONSOR LLCです。別枠のBasil for Lawは、特権の証明、同意ログ、案件フォルダを加えます。ストアの文面によればこれらは記録用のツールで、法的サービスでも法的助言でもなく、このレビューはそれらについて法的な主張をしません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**BasilはiPhone・iPad・MacのApp Storeからインストールします。直接ダウンロードやソースコードのリポジトリは見つかりませんでした。**"
        ],
        "columns": [
          "入手先",
          "入手方法"
        ],
        "rows": [
          {
            "入手先": "iPhone・iPad・Mac",
            "入手方法": "[App Store：Private AI Note Taker: Basil](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500)"
          },
          {
            "入手先": "ウェブサイト",
            "入手方法": "[basilai.app](https://basilai.app)"
          },
          {
            "入手先": "プライバシーポリシー",
            "入手方法": "[basilai.app/privacy](https://basilai.app/privacy.html)"
          },
          {
            "入手先": "利用規約",
            "入手方法": "[basilai.app/terms](https://basilai.app/terms.html)"
          },
          {
            "入手先": "無料プラン",
            "入手方法": "$0、月60分"
          },
          {
            "入手先": "Pro",
            "入手方法": "月額$15.99、年額$129.99、または買い切り$199.00"
          },
          {
            "入手先": "Basil for Law",
            "入手方法": "月額$19.99または年額$199.99"
          }
        ],
        "note": "対象バージョン：2.3.1（[Appleのデータ](https://itunes.apple.com/lookup?id=6749776500)によると2026年12月8日公開）。ストアの表示でサイズは25.3 MB、音声モデルはHugging Faceから取得します。価格は米国App Storeのアプリ内課金を2026年12月26日に確認したもので、Appleが米ドルで請求します。 日本での価格は異なる場合があります。"
      },
      "requirements": {
        "id": "requirements",
        "title": "必要な環境",
        "content": [
          "**App StoreはiOS、iPadOS、macOSのバージョン26.0を最低条件としています。ウェブサイトには記載がありません。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "OS",
            "情報源の記載": "iOS 26.0、iPadOS 26.0、macOS 26.0以降"
          },
          {
            "項目": "Mac",
            "情報源の記載": "Apple Siliconのみ。Intel Macは非対応"
          },
          {
            "項目": "要約",
            "情報源の記載": "対応端末でのApple Intelligence"
          },
          {
            "項目": "音声モデル",
            "情報源の記載": "Hugging Faceからダウンロード。サイズは未記載"
          },
          {
            "項目": "ストレージ",
            "情報源の記載": "アプリは25.3 MB。不具合時はヘルプが1 GB以上の空きを要求"
          },
          {
            "項目": "言語",
            "情報源の記載": "文字起こしは約60言語。アプリの表示言語は4つ"
          }
        ],
        "note": "最小RAMの公表はありません。"
      },
      "setup": {
        "id": "setup-steps",
        "title": "Basilの導入手順",
        "content": "**インストールから議事録まで4つの手順です**（[ヘルプ](https://basilai.app/pages/help.html)）。",
        "numberedItems": [
          "OS 26の端末に[App Store](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500)から入れます。",
          "**On-Device Real-Time Transcription** をオンにし、認識言語を選びます。",
          "対面で録音するか、ファイルを読み込むか、Macではコンピュータモードで通話を録ります。",
          "文字起こしを確認し、語句や話者を直して書き出します。"
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "ローカルモデル対応",
        "content": "**文字起こしは端末上で動き、要約は対応端末のApple Intelligenceが作成します**（[ヘルプ](https://basilai.app/pages/help.html)）。音声モデルはHugging Faceから取得します。Basilのアカウント作成は不要です。 プライバシーポリシーは音声モデルとして端末内モードのApple Speech、WhisperKit、Parakeetを挙げています（[プライバシーポリシー](https://basilai.app/privacy.html)）。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "content": "**開発元が説明する代表的な使い方です。**",
        "items": [
          "対面の会議を録音し、要点、決定事項、やることを得る。",
          "MacでZoom、Teams、Meetの通話をボットなしで録る。",
          "MP3、M4A、WAV、DRMのない動画を読み込んで文字起こしする。",
          "録音中に「Basil」と言ってしおりを付ける。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はすべて、公式サイトまたはApp Storeにある開発元の説明です。**"
        ],
        "items": [
          "**録音。** マイクでの対面録音、MP3・M4A・WAVおよびDRMなしの動画ファイルのインポート、Macでは通話用のコンピュータモード。開発元によると会議にボットは参加しません。",
          "**文字起こし。** 録音中のライブ文字起こしと、その後のより正確な最終処理。話者表示は近接マイクの音声で最もよく働き、全文検索もできます。",
          "**要約。** 要点、決定事項、アクション項目を、Apple Intelligenceで端末上で生成します。",
          "**整理。** フォルダ、検索、録音中に「Basil」と言うブックマーク、Siriショートカット、任意の位置情報タグ。",
          "**書き出し。** どのプランでもテキスト、Markdown、メモ、ファイル。ProではJSONとCSVも。",
          "**同期。** ご自身のアカウントを通じた任意のiCloud同期。送信前に何が送られるかが表示されます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "content": "**[ヘルプ](https://basilai.app/pages/help.html)とストアの説明に基づきます。**",
        "items": [
          "使う言語を端末上の文字起こしで試さずに機内モードに頼る。",
          "Apple Intelligence非対応の端末で要約を期待する。",
          "iCloud同期がオフだと思い込む：ストアの説明では既定でオンです。",
          "お住まいの地域で必要な同意なしに他人を録音する。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**プライバシーポリシー（2026年11月15日更新）によれば、Basilは音声、文字起こし、要約を受け取らず、アプリにはサードパーティの分析も広告トラッカーも含まれません。** 一方、ウェブサイトはGoogle AnalyticsとMetaピクセルを使っており、ポリシーによればアプリからは何も届きません。",
          "ポリシーによれば、データが端末の外に出るのは次の場合だけです。同期がオンのときにライブラリがご自身のiCloudアカウントに送られる、端末内文字起こしがオフのときに一部の言語で音声がAppleの音声認識サービスに送られる、音声モデルがHugging Faceからダウンロードされる、サポートへのメールに直近1時間のアプリのイベントログを添付できる。App Storeのプライバシー表示は、Appleによれば開発者の自己申告で未検証ですが、開発者はデータを収集しないとしています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "文字起こしや要約には誤りが含まれることがあり、録音と同意の法律を守る責任は利用者にあります。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**OS 26のiPhone・Macユーザー**で、会議メモを端末上で作りたく、月60分の無料枠で足りるかProを払える方。",
          "**Macで通話を録音する方**で、会議にボットを入れたくない方。",
          "**既存の録音をインポートする方**で、クラウドサービスなしで文字起こしと要約がほしい方。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応機種",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Whisper Notes](/ja/power-local-llm/whisper-notes-review)",
            "対応機種": "iPhone、iPad、Mac",
            "価格・ライセンス": "有料・買い切り / クローズドソース",
            "主な違い": "話者表示付きのオフライン音声認識"
          },
          {
            "アプリ": "[Aiko](/ja/power-local-llm/aiko-review)",
            "対応機種": "iPhone、iPad、Mac",
            "価格・ライセンス": "有料・買い切り / クローズドソース",
            "主な違い": "100言語の端末上のWhisper文字起こし"
          },
          {
            "アプリ": "[Meetily](/ja/power-local-llm/meetily-review)",
            "対応機種": "Mac、Windows、Linux",
            "価格・ライセンス": "無料のコミュニティ版 / MIT",
            "主な違い": "Ollamaによる要約を備えたローカル会議アシスタント"
          }
        ],
        "note": "競合の情報はよく変わります。価格、ライセンス、対応環境は各ページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Basilはどの機種で動きますか。",
            "a": "App StoreはiOS 26.0、iPadOS 26.0、macOS 26.0以降を示し、開発元によればIntel Mac、Windows、Android、Linuxは非対応です。要約には対応端末のApple Intelligenceが必要です。"
          },
          {
            "q": "Basilはオフラインで使えますか。",
            "a": "開発元によると、ライブ文字起こしは既定で端末上で動き、オフにすると一部の言語はAppleのオンライン認識を使います。完全にオフラインで使えるかは言語によります。"
          },
          {
            "q": "Basilの費用はいくらですか。",
            "a": "ダウンロードは無料で、月60分まで使えます。米国のApp StoreではProが月額$15.99、年額$129.99、買い切り$199.00、Basil for Lawが月額$19.99または年額$199.99です。価格はストアによって異なります。"
          },
          {
            "q": "Basilを作っているのは誰ですか。",
            "a": "App Storeとプライバシーポリシーに記載されているのはTONSOR LLCです。どちらにも郵送先住所や国の記載はないため、ディレクトリに本社の国旗は表示しません。"
          },
          {
            "q": "Basilの最新バージョンはどれですか。",
            "a": "Appleのlookupデータでは、2026年12月8日公開のバージョン2.3.1です。2026年12月26日に確認しました。"
          },
          {
            "q": "Basilは非公開の会議に使っても安全ですか？",
            "a": "プライバシーポリシーによると、文字起こしと要約は端末上で行われ、Basilは音声も文字起こしも要約も受け取りません。ストアの説明で既定オンとされるiCloud同期や、端末内文字起こしをオフにした場合のAppleの音声サービスでは、データが端末外に送られることがあります。録音前に同意を得てください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "OS 26のiPhoneやApple Silicon Macがあり、ボットを入れずに端末上で議事録を作りたい人は試す価値があります。更新は活発です。月の録音時間と無料の60分を比べ、他人を録音する前に地域の同意ルールを確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Basilのウェブサイト](https://basilai.app) — 製品概要とプラン。2026年12月26日に確認。",
          "[App StoreのBasil](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500) — 対応環境、アプリ内課金、バージョン履歴、プライバシー表示。",
          "[AppleのBasil lookupデータ](https://itunes.apple.com/lookup?id=6749776500) — バージョン2.3.1、2026年12月8日の公開日、リリースノート。",
          "[Basilのプライバシーポリシー](https://basilai.app/privacy.html) — 2026年11月15日更新。",
          "[Basilの利用規約](https://basilai.app/terms.html) — 無料プランの制限と免責。2026年11月2日更新。",
          "[Basilの料金ページ](https://basilai.app/pages/pricing.html) — プランと体験期間。",
          "[Basil help page](https://basilai.app/pages/help.html) — 導入と制限事項、2027年1月1日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Whisper Notesレビュー](/ja/power-local-llm/whisper-notes-review) — iPhone・iPad・Mac向けのオフライン音声認識アプリ。",
          "[Aikoレビュー](/ja/power-local-llm/aiko-review) — Mac、iPhone、Vision Pro向けの端末上のWhisper文字起こし。",
          "[Meetilyレビュー](/ja/power-local-llm/meetily-review) — Ollamaによる要約を備えたデスクトップ向けのローカル会議アシスタント。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-26",
    "dateModified": "2026-12-26",
    "next_refresh_due": "2027-06-26",
    "theme": "Voice, Speech & Multimodal",
    "title": "Avaliação do Basil: notas de reunião no iPhone sem bot",
    "seoTitle": "Avaliação do Basil: notas de reunião no iPhone sem bot",
    "intro": "O Basil (listado na App Store como Private AI Note Taker: Basil) é um gravador de reuniões e app de notas para iPhone, iPad e Mac com Apple Silicon que, segundo o desenvolvedor, transcreve e resume no dispositivo sem bot de reunião.",
    "metaDescription": "Avaliação do Basil: grava e resume reuniões no seu iPhone, iPad ou Mac sem nenhum bot na chamada. Instalação, requisitos, planos e privacidade.",
    "twitterDescription": "Notas de reunião criadas no seu iPhone, iPad ou Mac, sem bot na chamada. Instalação, requisitos, planos e privacidade.",
    "audience": "Pessoas que gravam reuniões, aulas ou notas de voz e querem saber qual sistema o Basil exige, o que o plano gratuito permite, o que sai do dispositivo e quais afirmações as fontes deixam sem confirmação.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Basil",
    "targetKeywords": [
      "análise basil",
      "basil notas ia",
      "basilai.app",
      "basil private ai note taker",
      "limite grátis basil",
      "basil ios 26",
      "basil notas de reuniões no dispositivo"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac",
      "Apple Silicon",
      "Apple Intelligence"
    ],
    "leadAnswerBlock": "**O Basil grava, transcreve e resume reuniões no seu iPhone, iPad ou Mac com Apple silicon, sem bot na chamada e sem que nenhum servidor do Basil as receba, segundo o autor.** O download é grátis, com 60 minutos por mês de gravação ou transcrição de arquivos, e a App Store indica iOS, iPadOS e macOS 26.0 como mínimo.",
    "quickAnswerTop": {
      "pt": {
        "question": "Quanto custa o Basil?",
        "answer": "O app é gratuito para baixar, com limite de 60 minutos por mês de gravação ou de transcrição de arquivos importados. Na App Store dos EUA, o Pro custa $15.99 por mês, $129.99 por ano ou $199.00 uma única vez, e a edição Basil for Law $19.99 por mês ou $199.99 por ano.",
        "bullets": [
          "Segundo o desenvolvedor, o Basil não tem servidor e nunca recebe seu áudio, transcrições nem resumos.",
          "Os termos acrescentam um teto de 30 minutos por gravação no plano gratuito; a página de preços e os termos divergem sobre se o Free inclui resumos.",
          "Os testes do Pro duram 3 dias no plano mensal e 7 dias no anual, segundo o desenvolvedor.",
          "Macs Intel, Windows, Android e Linux não são compatíveis, segundo o desenvolvedor."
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
        "label": "Antes de instalar o Basil",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Basil?",
        "anchor": "what-is-basil"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "O que você precisa",
        "anchor": "requirements"
      },
      {
        "label": "Instalar o Basil",
        "anchor": "setup-steps"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-model-support"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem serve",
        "anchor": "who-should-use"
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
        "label": "Veredicto",
        "anchor": "verdict"
      },
      {
        "label": "Fontes",
        "anchor": "sources"
      },
      {
        "label": "Leituras relacionadas",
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
            "text": "O Basil é um app de notas de IA local para iPhone, iPad e Mac com Apple Silicon que grava, transcreve e resume reuniões no dispositivo."
          },
          {
            "type": "plain-terms",
            "text": "Você grava uma reunião, importa um arquivo ou, no Mac, captura uma chamada; segundo o desenvolvedor, o Basil a transcreve no dispositivo, identifica quem fala e escreve um resumo."
          }
        ],
        "items": [
          "O principal motivo para testar: segundo o autor, as reuniões são transcritas e resumidas no dispositivo, e no Mac uma chamada é capturada sem bot.",
          "Manutenção: a versão 2.3.1 saiu em 8 de dezembro de 2026, então não há alerta de projeto abandonado.",
          "Requisito: iOS 26.0, iPadOS 26.0 ou macOS 26.0 ou posterior, segundo a App Store.",
          "Planos: o Grátis cobre 60 minutos por mês; o Pro, a 15,99 dólares por mês na loja dos EUA, remove o limite."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas fontes listadas abaixo, lidas em 26 de dezembro de 2026 e 1º de janeiro de 2027. A PromptQuorum não testou o Basil na prática; as afirmações sobre velocidade, precisão e privacidade são do autor."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Basil",
        "content": "**Confira primeiro o aparelho e o tempo de gravação: segundo a App Store, o Basil exige OS 26, e o plano grátis cobre 60 minutos por mês.**",
        "items": [
          "A [página na App Store](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500) indica a versão 26.0 para iPhone, iPad e Mac; Macs Intel, Windows e Android não são suportados.",
          "A sincronização com o iCloud vem ligada segundo o texto da loja: a biblioteca, incluindo o áudio, vai para a sua própria conta iCloud.",
          "Com a transcrição no dispositivo desligada, alguns idiomas usam o serviço de voz da Apple.",
          "Os [termos](https://basilai.app/terms.html) deixam com você o cumprimento das leis de gravação e consentimento."
        ]
      },
      "overview": {
        "id": "what-is-basil",
        "title": "O que é o Basil?",
        "content": [
          "**O Basil é um app universal da App Store que grava reuniões e as transforma, no dispositivo, em transcrições, identificação de falantes e resumos.** Segundo o desenvolvedor, você pode gravar presencialmente, importar arquivos de áudio ou vídeo ou, no Mac, capturar os dois lados de uma chamada do Zoom, Teams ou Meet sem colocar um bot na reunião. Os resumos vêm do Apple Intelligence nos aparelhos compatíveis, e a transcrição cobre cerca de 60 idiomas, alguns dos quais exigem o reconhecimento online da Apple.",
          "O app é publicado pela TONSOR LLC. Um nível separado, o Basil for Law, acrescenta atestado de privilégio, registro de consentimento e pastas por caso; segundo o texto da loja, são ferramentas de registro que não são serviços jurídicos nem aconselhamento jurídico, e esta análise não faz afirmações legais sobre elas."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O Basil é instalado pela App Store no iPhone, iPad e Mac; não foi encontrado download direto nem repositório de código.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "iPhone, iPad e Mac",
            "Como obter": "[App Store: Private AI Note Taker: Basil](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500)"
          },
          {
            "Opção": "Site",
            "Como obter": "[basilai.app](https://basilai.app)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[basilai.app/privacy](https://basilai.app/privacy.html)"
          },
          {
            "Opção": "Termos de uso",
            "Como obter": "[basilai.app/terms](https://basilai.app/terms.html)"
          },
          {
            "Opção": "Plano gratuito",
            "Como obter": "$0, 60 minutos por mês"
          },
          {
            "Opção": "Pro",
            "Como obter": "$15.99 por mês, $129.99 por ano ou $199.00 uma vez"
          },
          {
            "Opção": "Basil for Law",
            "Como obter": "$19.99 por mês ou $199.99 por ano"
          }
        ],
        "note": "Versão analisada: 2.3.1, lançada em 8 de dezembro de 2026 segundo os [dados da Apple](https://itunes.apple.com/lookup?id=6749776500). O download tem 25,3 MB segundo a loja; os modelos de voz vêm do Hugging Face. Os preços são compras no app da App Store dos EUA, lidos em 26 de dezembro de 2026 e cobrados em dólares pela Apple. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "requirements": {
        "id": "requirements",
        "title": "O que você precisa",
        "content": [
          "**A App Store indica a versão 26.0 de iOS, iPadOS e macOS como mínimo; o site não indica nenhuma.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Sistema operacional",
            "O que dizem as fontes": "iOS 26.0, iPadOS 26.0 ou macOS 26.0 ou posterior"
          },
          {
            "Item": "Mac",
            "O que dizem as fontes": "Somente Apple Silicon; Macs Intel não são compatíveis"
          },
          {
            "Item": "Resumos",
            "O que dizem as fontes": "Apple Intelligence, em aparelhos compatíveis"
          },
          {
            "Item": "Modelos de fala",
            "O que dizem as fontes": "Baixados do Hugging Face; tamanho não informado"
          },
          {
            "Item": "Armazenamento",
            "O que dizem as fontes": "App de 25.3 MB; a ajuda pede ao menos 1 GB livre em caso de problemas"
          },
          {
            "Item": "Idiomas",
            "O que dizem as fontes": "Cerca de 60 para transcrição; interface em quatro"
          }
        ],
        "note": "Não há RAM mínima publicada."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Instalar o Basil",
        "content": "**Quatro passos da instalação às notas** ([página de ajuda](https://basilai.app/pages/help.html)).",
        "numberedItems": [
          "Instale pela [App Store](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500) em um aparelho com OS 26.",
          "Ative **On-Device Real-Time Transcription** e escolha um idioma de reconhecimento.",
          "Grave presencialmente, importe um arquivo ou use o modo computador no Mac para uma chamada.",
          "Revise a transcrição, corrija palavras ou falantes e exporte."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Suporte a modelos locais",
        "content": "**A transcrição roda no dispositivo, e os resumos são escritos pela Apple Intelligence nos aparelhos compatíveis** ([página de ajuda](https://basilai.app/pages/help.html)). Os modelos de voz são baixados do Hugging Face. Não há conta Basil para criar. A política de privacidade cita como modelos de voz o Apple Speech no modo local, o WhisperKit e o Parakeet ([política de privacidade](https://basilai.app/privacy.html))."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "content": "**Usos comuns descritos pelo autor.**",
        "items": [
          "Gravar uma reunião presencial e receber pontos principais, decisões e tarefas.",
          "Capturar no Mac uma chamada do Zoom, Teams ou Meet sem bot.",
          "Importar um MP3, M4A, WAV ou vídeo sem DRM e transcrever.",
          "Dizer “Basil” durante a gravação para criar um marcador."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Cada item abaixo é a descrição do autor no site ou na App Store.**"
        ],
        "items": [
          "**Gravação.** Presencial com o microfone, importação de arquivos MP3, M4A, WAV e vídeo sem DRM e, no Mac, um modo computador para chamadas; segundo o desenvolvedor, nenhum bot entra na reunião.",
          "**Transcrições.** Uma transcrição ao vivo durante a gravação e uma passagem final mais precisa, com identificação de falantes que funciona melhor com áudio de microfone próximo, e busca em texto completo.",
          "**Resumos.** Pontos principais, decisões e tarefas gerados no dispositivo com o Apple Intelligence.",
          "**Organização.** Pastas, busca, marcadores ao dizer “Basil” durante a gravação, Atalhos da Siri e marcação de local opcional.",
          "**Exportação.** Texto, Markdown, Notas e Arquivos em todos os planos; JSON e CSV no Pro.",
          "**Sincronização.** Sincronização opcional com o iCloud pela sua própria conta, mostrando o que é enviado antes de mover."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "content": "**Da [página de ajuda](https://basilai.app/pages/help.html) e do texto da loja.**",
        "items": [
          "Confiar no modo avião sem testar antes o seu idioma na transcrição no dispositivo.",
          "Esperar resumos em um aparelho sem Apple Intelligence.",
          "Supor que o iCloud está desligado: o texto da loja diz que vem ligado.",
          "Gravar outras pessoas sem o consentimento exigido onde você está."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a política de privacidade (atualizada em 15 de novembro de 2026), o Basil não recebe seu áudio, transcrições nem resumos, e o app não contém análise de terceiros nem rastreadores de publicidade.** O site, por sua vez, usa o Google Analytics e um pixel da Meta, que segundo a política nunca recebem nada do app.",
          "Segundo a política, os dados saem do dispositivo apenas nestes casos: a biblioteca vai para a sua própria conta do iCloud quando a sincronização está ativa; o áudio pode ir ao serviço de fala da Apple em alguns idiomas quando a transcrição no dispositivo está desativada; os modelos de fala são baixados do Hugging Face; e um e-mail ao suporte pode trazer um registro da última hora de eventos do app. O rótulo de privacidade da App Store, que segundo a Apple é informado pelo desenvolvedor e não verificado, diz que o desenvolvedor não coleta dados."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Transcrições e resumos podem conter erros, e os termos deixam com o usuário o cumprimento das leis de gravação e consentimento."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Donos de iPhone e Mac com OS 26** que querem notas de reuniões feitas no dispositivo e conseguem conviver com 60 minutos grátis por mês ou pagar o Pro.",
          "**Pessoas que gravam chamadas no Mac** e não querem um bot na reunião.",
          "**Pessoas que importam gravações existentes** e querem transcrições e resumos sem serviço em nuvem."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Whisper Notes](/pt/power-local-llm/whisper-notes-review)",
            "Plataformas": "iPhone, iPad, Mac",
            "Preço / licença": "Pago, compra única / código fechado",
            "Principal diferença": "Reconhecimento de fala offline com identificação de falantes"
          },
          {
            "App": "[Aiko](/pt/power-local-llm/aiko-review)",
            "Plataformas": "iPhone, iPad, Mac",
            "Preço / licença": "Pago, compra única / código fechado",
            "Principal diferença": "Transcrição Whisper no dispositivo em 100 idiomas"
          },
          {
            "App": "[Meetily](/pt/power-local-llm/meetily-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Edição comunitária grátis / MIT",
            "Principal diferença": "Assistente de reuniões local com resumos via Ollama"
          }
        ],
        "note": "Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas na página de cada um."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Em quais aparelhos o Basil funciona?",
            "a": "A App Store indica iOS 26.0, iPadOS 26.0 e macOS 26.0 ou posterior, e segundo o desenvolvedor Macs Intel, Windows, Android e Linux não são compatíveis. Os resumos exigem o Apple Intelligence em aparelhos compatíveis."
          },
          {
            "q": "O Basil funciona offline?",
            "a": "Segundo o autor, a transcrição ao vivo roda no dispositivo por padrão, e alguns idiomas usam o reconhecimento on-line da Apple se você desligar isso. Funcionar totalmente off-line depende do idioma."
          },
          {
            "q": "Quanto custa o Basil?",
            "a": "O download é gratuito com 60 minutos por mês. Na App Store dos EUA, o Pro custa $15.99 por mês, $129.99 por ano ou $199.00 uma vez, e o Basil for Law $19.99 por mês ou $199.99 por ano. Os preços variam conforme a loja."
          },
          {
            "q": "Quem faz o Basil?",
            "a": "A TONSOR LLC é citada na App Store e na política de privacidade. Nenhuma das duas informa endereço postal nem país, então o diretório não mostra bandeira de sede."
          },
          {
            "q": "Qual é a versão mais recente do Basil?",
            "a": "A versão 2.3.1, publicada em 8 de dezembro de 2026 segundo os dados de consulta da Apple. Verificado em 26 de dezembro de 2026."
          },
          {
            "q": "O Basil é seguro para reuniões privadas?",
            "a": "Segundo a política de privacidade, a transcrição e os resumos rodam no seu aparelho e o Basil não recebe áudio, transcrições nem resumos. A sincronização com o iCloud, ligada por padrão segundo o texto da loja, e o serviço de voz da Apple com a transcrição local desligada podem enviar dados para fora do aparelho. Obtenha consentimento antes de gravar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O Basil vale o teste se você tem um iPhone ou um Mac com Apple silicon no OS 26 e quer notas de reunião feitas no dispositivo, sem bot na chamada. É atualizado ativamente. Compare seu tempo de gravação com os 60 minutos grátis e confira as regras de consentimento antes de gravar outras pessoas."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Basil](https://basilai.app) — resumo do produto e planos, verificados em 26 de dezembro de 2026.",
          "[Basil na App Store](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500) — compatibilidade, compras no app, histórico de versões e rótulo de privacidade.",
          "[Dados de consulta da Apple sobre o Basil](https://itunes.apple.com/lookup?id=6749776500) — versão 2.3.1, data de lançamento de 8 de dezembro de 2026 e notas da versão.",
          "[Política de privacidade do Basil](https://basilai.app/privacy.html) — atualizada em 15 de novembro de 2026.",
          "[Termos de uso do Basil](https://basilai.app/terms.html) — limites do plano gratuito e isenções, atualizados em 2 de novembro de 2026.",
          "[Página de preços do Basil](https://basilai.app/pages/pricing.html) — planos e duração dos testes.",
          "[Basil help page](https://basilai.app/pages/help.html) — instalação e limites, consultada em 1º de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Whisper Notes](/pt/power-local-llm/whisper-notes-review) — um app de reconhecimento de fala offline para iPhone, iPad e Mac.",
          "[Análise do Aiko](/pt/power-local-llm/aiko-review) — transcrição Whisper no dispositivo para Mac, iPhone e Vision Pro.",
          "[Análise do Meetily](/pt/power-local-llm/meetily-review) — um assistente de reuniões local para desktop com resumos via Ollama."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-26",
    "dateModified": "2026-12-26",
    "next_refresh_due": "2027-06-26",
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة Basil: محاضر اجتماعات على iPhone دون روبوت",
    "seoTitle": "مراجعة Basil: محاضر اجتماعات على iPhone دون روبوت",
    "intro": "Basil (اسمه في App Store هو Private AI Note Taker: Basil) تطبيق تسجيل اجتماعات وتدوين ملاحظات لأجهزة iPhone وiPad وأجهزة Mac بمعالج Apple، ويقوم بالتفريغ والتلخيص على الجهاز دون روبوت اجتماعات بحسب مطوّره.",
    "metaDescription": "مراجعة Basil: يسجل اجتماعاتك ويلخصها على iPhone أو iPad أو Mac دون انضمام روبوت إلى المكالمة. التثبيت والمتطلبات والخطط والخصوصية.",
    "twitterDescription": "محاضر اجتماعات تُنشأ على iPhone أو iPad أو Mac دون روبوت في المكالمة. التثبيت والمتطلبات والخطط والخصوصية.",
    "audience": "من يسجّل اجتماعات أو محاضرات أو ملاحظات صوتية ويريد معرفة نظام التشغيل الذي يحتاجه Basil وما تتيحه الخطة المجانية وما يغادر الجهاز وما لم تؤكده المصادر.",
    "readTime": "قراءة في 7 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Basil",
    "targetKeywords": [
      "مراجعة basil",
      "basil ai ملاحظات",
      "basilai.app",
      "basil private ai note taker",
      "basil الخطة المجانية",
      "basil ios 26",
      "basil تفريغ الاجتماعات على الجهاز"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac",
      "Apple Silicon",
      "Apple Intelligence"
    ],
    "leadAnswerBlock": "**بحسب المطوّر، يسجل Basil اجتماعاتك ويفرّغها ويلخصها على iPhone أو iPad أو Mac بمعالج Apple دون روبوت في المكالمة ودون أن يستلمها أي خادم لـ Basil.** التنزيل مجاني مع 60 دقيقة شهريًا من التسجيل أو تفريغ الملفات، ويذكر App Store أن الحد الأدنى هو iOS وiPadOS وmacOS 26.0.",
    "quickAnswerTop": {
      "ar": {
        "question": "كم يكلّف Basil؟",
        "answer": "التنزيل مجاني ويشمل 60 دقيقة شهريًا من التسجيل أو تفريغ الملفات المستوردة. في App Store الأمريكي تبلغ تكلفة Pro ‏15.99$ شهريًا أو 129.99$ سنويًا أو 199.00$ مرة واحدة، وتبلغ تكلفة Basil for Law ‏19.99$ شهريًا أو 199.99$ سنويًا.",
        "bullets": [
          "بحسب المطوّر، ليس لدى Basil خوادم ولا يستلم صوتك أو تفريغاتك أو ملخصاتك.",
          "تضيف شروط الاستخدام حدًا قدره 30 دقيقة للتسجيل الواحد في الخطة المجانية، وتختلف صفحة الأسعار عن الشروط في ما إذا كانت الملخصات ضمن Free.",
          "بحسب المطوّر، تجربة Pro مدتها 3 أيام للشهري و7 أيام للسنوي.",
          "بحسب المطوّر، لا يدعم Basil أجهزة Mac بمعالج Intel ولا Windows ولا Android ولا Linux."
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
        "label": "قبل تثبيت Basil",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Basil؟",
        "anchor": "what-is-basil"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "ما تحتاجه",
        "anchor": "requirements"
      },
      {
        "label": "إعداد Basil",
        "anchor": "setup-steps"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-model-support"
      },
      {
        "label": "أمثلة للاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "الميزات التي أكدتها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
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
            "text": "Basil تطبيق ذكاء اصطناعي محلي للملاحظات على iPhone وiPad وأجهزة Mac بمعالج Apple، يسجّل الاجتماعات ويفرّغها ويلخّصها على الجهاز."
          },
          {
            "type": "plain-terms",
            "text": "تسجّل اجتماعًا أو تستورد ملفًا أو تلتقط مكالمة على Mac، وبحسب المطوّر يفرّغ Basil الكلام على الجهاز ويميّز المتحدثين ويكتب ملخصًا."
          }
        ],
        "items": [
          "السبب الأبرز لتجربته: بحسب المطوّر تُفرَّغ الاجتماعات وتُلخَّص على الجهاز، وعلى Mac تُلتقط المكالمة دون روبوت.",
          "الصيانة: صدر الإصدار 2.3.1 في 8 ديسمبر 2026، فلا ينطبق تحذير المشروع المهمل.",
          "المتطلبات: iOS 26.0 أو iPadOS 26.0 أو macOS 26.0 أو أحدث بحسب App Store.",
          "الخطط: المجانية 60 دقيقة شهريًا، وخطة Pro بسعر 15.99 دولارًا شهريًا في المتجر الأمريكي تزيل الحد."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى المصادر المدرجة أدناه، وقد قُرئت في 26 ديسمبر 2026 و1 يناير 2027. لم تختبر PromptQuorum تطبيق Basil عمليًا، وأقوال السرعة والدقة والخصوصية هي أقوال المطوّر."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Basil",
        "content": "**تحقق أولًا من جهازك ومدة تسجيلك الشهرية: يحتاج Basil بحسب App Store إلى نظام 26، والخطة المجانية 60 دقيقة شهريًا.**",
        "items": [
          "تذكر [صفحة App Store](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500) الإصدار 26.0 لأجهزة iPhone وiPad وMac، ولا تدعم أجهزة Mac بمعالج Intel ولا Windows ولا Android.",
          "مزامنة iCloud مفعّلة افتراضيًا بحسب نص المتجر، فتذهب المكتبة ومنها الصوت إلى حساب iCloud الخاص بك.",
          "عند إيقاف التفريغ على الجهاز تستخدم بعض اللغات خدمة Apple للتعرف على الكلام.",
          "تترك [شروط الاستخدام](https://basilai.app/terms.html) لك الالتزام بقوانين التسجيل والموافقة."
        ]
      },
      "overview": {
        "id": "what-is-basil",
        "title": "ما هو Basil؟",
        "content": [
          "**Basil تطبيق شامل في App Store يحوّل تسجيلات الاجتماعات إلى تفريغ وتمييز للمتحدثين وملخص على الجهاز.** بحسب المطوّر يمكنك التسجيل حضوريًا واستيراد ملفات صوت أو فيديو والتقاط طرفي مكالمات Zoom وTeams وMeet على Mac دون إدخال روبوت إلى الاجتماع. يكتب Apple Intelligence الملخصات على الأجهزة المدعومة، ويغطي التفريغ نحو 60 لغة، وبعضها يتطلب التعرف عبر الإنترنت لدى Apple.",
          "الناشر هو TONSOR LLC. وهناك فئة منفصلة اسمها Basil for Law تضيف إثبات الامتياز وسجلات الموافقة ومجلدات القضايا؛ بحسب نص المتجر هي أدوات حفظ سجلات وليست خدمة قانونية ولا استشارة قانونية، ولا تقدّم هذه المراجعة أي ادعاء قانوني بشأنها."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**يُثبَّت Basil من App Store على iPhone وiPad وMac؛ ولم نعثر على تنزيل مباشر ولا مستودع شيفرة مصدرية.**"
        ],
        "columns": [
          "الطريقة",
          "المصدر"
        ],
        "rows": [
          {
            "الطريقة": "iPhone وiPad وMac",
            "المصدر": "[App Store: Private AI Note Taker: Basil](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500)"
          },
          {
            "الطريقة": "الموقع الرسمي",
            "المصدر": "[basilai.app](https://basilai.app)"
          },
          {
            "الطريقة": "سياسة الخصوصية",
            "المصدر": "[basilai.app/privacy](https://basilai.app/privacy.html)"
          },
          {
            "الطريقة": "شروط الاستخدام",
            "المصدر": "[basilai.app/terms](https://basilai.app/terms.html)"
          },
          {
            "الطريقة": "الخطة المجانية",
            "المصدر": "0$، 60 دقيقة شهريًا"
          },
          {
            "الطريقة": "Pro",
            "المصدر": "15.99$ شهريًا أو 129.99$ سنويًا أو 199.00$ مرة واحدة"
          },
          {
            "الطريقة": "Basil for Law",
            "المصدر": "19.99$ شهريًا أو 199.99$ سنويًا"
          }
        ],
        "note": "الإصدار المراجَع: 2.3.1، صدر في 8 ديسمبر 2026 بحسب [بيانات Apple](https://itunes.apple.com/lookup?id=6749776500). حجم التنزيل 25.3 MB بحسب المتجر، وتُنزَّل نماذج الكلام من Hugging Face. الأسعار هي المشتريات داخل التطبيق في App Store الأمريكي، قُرئت في 26 ديسمبر 2026 وتحصّلها Apple بالدولار، وقد تختلف في بلدك."
      },
      "requirements": {
        "id": "requirements",
        "title": "ما تحتاجه",
        "content": [
          "**يذكر App Store الإصدار 26.0 من iOS وiPadOS وmacOS حدًا أدنى، ولا يذكره الموقع.**"
        ],
        "columns": [
          "البند",
          "ما تذكره المصادر"
        ],
        "rows": [
          {
            "البند": "النظام",
            "ما تذكره المصادر": "iOS 26.0 وiPadOS 26.0 وmacOS 26.0 أو أحدث"
          },
          {
            "البند": "Mac",
            "ما تذكره المصادر": "معالج Apple فقط؛ لا يدعم Intel"
          },
          {
            "البند": "الملخصات",
            "ما تذكره المصادر": "Apple Intelligence على الأجهزة المدعومة"
          },
          {
            "البند": "نماذج الصوت",
            "ما تذكره المصادر": "تنزيل من Hugging Face؛ الحجم غير مذكور"
          },
          {
            "البند": "التخزين",
            "ما تذكره المصادر": "التطبيق 25.3 ميغابايت؛ تطلب المساعدة 1 غيغابايت فارغة عند المشكلات"
          },
          {
            "البند": "اللغات",
            "ما تذكره المصادر": "نحو 60 للتفريغ؛ 4 لواجهة التطبيق"
          }
        ],
        "note": "لا يُنشر حد أدنى للذاكرة."
      },
      "setup": {
        "id": "setup-steps",
        "title": "إعداد Basil",
        "content": "**أربع خطوات من التثبيت إلى المحضر** ([صفحة المساعدة](https://basilai.app/pages/help.html)).",
        "numberedItems": [
          "ثبّته من [App Store](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500) على جهاز بنظام 26.",
          "فعّل **On-Device Real-Time Transcription** واختر لغة التعرف.",
          "سجّل حضوريًا أو استورد ملفًا أو استخدم وضع الحاسوب على Mac للمكالمة.",
          "راجع التفريغ وصحح الكلمات أو المتحدثين ثم صدّره."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "دعم النماذج المحلية",
        "content": "**يعمل التفريغ على الجهاز، وتكتب Apple Intelligence الملخصات على الأجهزة المدعومة** ([صفحة المساعدة](https://basilai.app/pages/help.html)). تُنزَّل نماذج الكلام من Hugging Face، ولا حاجة إلى حساب Basil. تذكر سياسة الخصوصية نماذج الكلام: Apple Speech في وضع الجهاز، وWhisperKit وParakeet ([سياسة الخصوصية](https://basilai.app/privacy.html))."
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة للاستخدام",
        "content": "**استخدامات شائعة يصفها المطوّر.**",
        "items": [
          "سجّل اجتماعًا حضوريًا واحصل على النقاط الرئيسية والقرارات والمهام.",
          "التقط مكالمة Zoom أو Teams أو Meet على Mac دون روبوت.",
          "استورد ملف MP3 أو M4A أو WAV أو فيديو دون DRM وفرّغه.",
          "قل «Basil» أثناء التسجيل لوضع علامة مرجعية."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**كل بند أدناه وصف المطوّر في موقعه أو في App Store.**"
        ],
        "items": [
          "**التسجيل.** تسجيل حضوري بالميكروفون واستيراد MP3 وM4A وWAV وملفات فيديو بلا DRM، ووضع الكمبيوتر للمكالمات على Mac؛ بحسب المطوّر لا ينضم روبوت إلى الاجتماع.",
          "**التفريغ.** تفريغ مباشر أثناء التسجيل ومعالجة نهائية أدق بعده؛ يعمل تمييز المتحدثين بأفضل شكل مع صوت الميكروفون القريب، مع بحث في النص الكامل.",
          "**الملخصات.** نقاط رئيسية وقرارات وبنود عمل يولّدها Apple Intelligence على الجهاز.",
          "**التنظيم.** مجلدات وبحث وإشارات مرجعية بقول «Basil» أثناء التسجيل واختصارات Siri ووسم موقع اختياري.",
          "**التصدير.** نص وMarkdown وNotes وملفات في كل الخطط، وJSON وCSV في Pro.",
          "**المزامنة.** مزامنة iCloud اختيارية عبر حسابك، مع عرض ما سيُرسل قبل الإرسال."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "content": "**من [صفحة المساعدة](https://basilai.app/pages/help.html) ونص المتجر.**",
        "items": [
          "الاعتماد على وضع الطيران دون تجربة لغتك بالتفريغ على الجهاز أولًا.",
          "انتظار ملخصات على جهاز لا يدعم Apple Intelligence.",
          "الظن بأن مزامنة iCloud متوقفة: يقول نص المتجر إنها مفعّلة افتراضيًا.",
          "تسجيل الآخرين دون الموافقة المطلوبة حيث أنت."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب سياسة الخصوصية (محدّثة في 15 نوفمبر 2026) لا يستلم Basil صوتك ولا تفريغاتك ولا ملخصاتك، ولا يتضمن التطبيق تحليلات من جهات خارجية ولا متتبعات إعلانية.** أما الموقع فيستخدم Google Analytics وبكسل Meta، وتقول السياسة إن شيئًا من التطبيق لا يصل إليهما.",
          "تذكر السياسة أن البيانات تغادر الجهاز في هذه الحالات فقط: إرسال المكتبة إلى حساب iCloud الخاص بك عند تفعيل المزامنة، وإرسال الصوت إلى خدمة Apple للتعرف على الكلام في بعض اللغات عند إيقاف التفريغ على الجهاز، وتنزيل نماذج الصوت من Hugging Face، وإرفاق سجل أحداث التطبيق لآخر ساعة برسالة الدعم. تقول بطاقة الخصوصية في App Store، التي يملؤها المطوّر دون تحقق من Apple، إن المطوّر لا يجمع أي بيانات."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "قد تحتوي التفريغات والملخصات على أخطاء، وتترك الشروط للمستخدم الالتزام بقوانين التسجيل والموافقة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو iPhone وMac بنظام 26** الذين يريدون ملاحظات اجتماعات على الجهاز وتكفيهم 60 دقيقة مجانية شهريًا أو يقبلون دفع Pro.",
          "**من يسجّل المكالمات على Mac** ولا يريد روبوتًا داخل الاجتماع.",
          "**من يستورد تسجيلات موجودة** ويريد تفريغًا وتلخيصًا دون خدمة سحابية."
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
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Whisper Notes](/ar/power-local-llm/whisper-notes-review)",
            "المنصات": "iPhone وiPad وMac",
            "السعر / الترخيص": "مدفوع لمرة واحدة / مغلق",
            "الفرق الرئيسي": "تعرّف على الكلام دون اتصال مع تمييز المتحدثين"
          },
          {
            "التطبيق": "[Aiko](/ar/power-local-llm/aiko-review)",
            "المنصات": "iPhone وiPad وMac",
            "السعر / الترخيص": "مدفوع لمرة واحدة / مغلق",
            "الفرق الرئيسي": "تفريغ Whisper على الجهاز بـ100 لغة"
          },
          {
            "التطبيق": "[Meetily](/ar/power-local-llm/meetily-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجتمعي مجاني / MIT",
            "الفرق الرئيسي": "مساعد اجتماعات محلي بملخصات عبر Ollama"
          }
        ],
        "note": "تتغير بيانات المنافسين كثيرًا، فتحقق من السعر والرخصة والمنصات في صفحة كل منها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "على أي أجهزة يعمل Basil؟",
            "a": "يذكر App Store النظام iOS 26.0 وiPadOS 26.0 وmacOS 26.0 أو أحدث، وبحسب المطوّر لا يعمل على Mac بمعالج Intel ولا Windows ولا Android ولا Linux. تحتاج الملخصات إلى Apple Intelligence على جهاز مدعوم."
          },
          {
            "q": "هل يعمل Basil دون اتصال؟",
            "a": "بحسب المطوّر يجري التفريغ المباشر على الجهاز افتراضيًا، وتستخدم بعض اللغات تعرف Apple عبر الإنترنت إذا أوقفت ذلك. والعمل دون اتصال تمامًا يتوقف على اللغة."
          },
          {
            "q": "كم يكلّف Basil؟",
            "a": "التنزيل مجاني بـ60 دقيقة شهريًا. في App Store الأمريكي يكلّف Pro ‏15.99$ شهريًا أو 129.99$ سنويًا أو 199.00$ مرة واحدة، وBasil for Law ‏19.99$ شهريًا أو 199.99$ سنويًا. قد تختلف الأسعار بحسب المتجر."
          },
          {
            "q": "من يصنع Basil؟",
            "a": "يذكر App Store وسياسة الخصوصية شركة TONSOR LLC. ولا تذكر أي منهما عنوانًا بريديًا ولا دولة، فلا يعرض الدليل علم المقر."
          },
          {
            "q": "ما أحدث إصدار من Basil؟",
            "a": "بحسب بيانات Apple هو 2.3.1 الذي صدر في 8 ديسمبر 2026. تم التحقق في 26 ديسمبر 2026."
          },
          {
            "q": "هل Basil آمن للاجتماعات الخاصة؟",
            "a": "بحسب سياسة الخصوصية يجري التفريغ والتلخيص على جهازك ولا يستلم Basil الصوت ولا التفريغات ولا الملخصات. وقد تخرج البيانات من الجهاز عبر مزامنة iCloud المفعّلة افتراضيًا بحسب نص المتجر، وعبر خدمة Apple للكلام عند إيقاف التفريغ على الجهاز. احصل على الموافقة قبل التسجيل."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق Basil التجربة إن كان لديك iPhone أو Mac بمعالج Apple بنظام 26 وتريد محاضر تُنشأ على الجهاز دون روبوت في المكالمة. وهو يُحدَّث بنشاط. قارن مدة تسجيلك الشهرية بالدقائق الستين المجانية، وراجع قواعد الموافقة في بلدك قبل تسجيل الآخرين."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Basil](https://basilai.app) — نظرة على المنتج والخطط، قُرئ في 26 ديسمبر 2026.",
          "[Basil في App Store](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500) — التوافق والمشتريات داخل التطبيق وسجل الإصدارات وبطاقة الخصوصية.",
          "[بيانات Apple لتطبيق Basil](https://itunes.apple.com/lookup?id=6749776500) — الإصدار 2.3.1 وتاريخ 8 ديسمبر 2026 وملاحظات الإصدار.",
          "[سياسة خصوصية Basil](https://basilai.app/privacy.html) — محدّثة في 15 نوفمبر 2026.",
          "[شروط استخدام Basil](https://basilai.app/terms.html) — حدود الخطة المجانية وإخلاء المسؤولية، محدّثة في 2 نوفمبر 2026.",
          "[صفحة أسعار Basil](https://basilai.app/pages/pricing.html) — الخطط وفترات التجربة.",
          "[Basil help page](https://basilai.app/pages/help.html) — الإعداد والقيود، قُرئت في 1 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Whisper Notes](/ar/power-local-llm/whisper-notes-review) — تطبيق تعرف على الكلام دون اتصال لأجهزة iPhone وiPad وMac.",
          "[مراجعة Aiko](/ar/power-local-llm/aiko-review) — تفريغ Whisper على الجهاز لأجهزة Mac وiPhone وVision Pro.",
          "[مراجعة Meetily](/ar/power-local-llm/meetily-review) — مساعد اجتماعات محلي لسطح المكتب بملخصات عبر Ollama."
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-26",
    "dateModified": "2026-12-26",
    "next_refresh_due": "2027-06-26",
    "theme": "Voice, Speech & Multimodal",
    "title": "Basil 评测：iPhone 上无机器人的会议记录",
    "seoTitle": "Basil 评测：iPhone 上无机器人的会议记录",
    "intro": "Basil（App Store 上的名称为 Private AI Note Taker: Basil）是适用于 iPhone、iPad 和 Apple 芯片 Mac 的会议录音与笔记应用，据开发者称，它在设备上转写并生成摘要，无需会议机器人。",
    "metaDescription": "Basil 评测：无需会议机器人加入通话，即可在 iPhone、iPad 或 Mac 上录音并总结会议。本文介绍安装步骤、系统要求、收费方案、常见错误以及隐私与数据流向。",
    "twitterDescription": "会议记录直接在 iPhone、iPad 或 Mac 上生成，通话里没有机器人。安装步骤、要求、方案与隐私。",
    "audience": "会录制会议、课程或语音笔记，想了解 Basil 需要什么系统、免费版能做什么、哪些数据会离开设备，以及哪些说法来源未能证实的读者。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Basil 点评",
    "targetKeywords": [
      "basil 点评",
      "basil ai 笔记",
      "basilai.app",
      "basil private ai note taker",
      "basil 免费额度",
      "basil ios 26",
      "basil 设备端会议笔记"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac",
      "Apple Silicon",
      "Apple Intelligence"
    ],
    "leadAnswerBlock": "**据开发方介绍，Basil 在 iPhone、iPad 或 Apple 芯片 Mac 上录音、转写并总结会议，通话中没有机器人加入，Basil 服务器也收不到内容。** 应用可免费下载，每月含 60 分钟录音或文件转写，App Store 标明最低需 iOS、iPadOS、macOS 26.0。",
    "quickAnswerTop": {
      "zh": {
        "question": "Basil 要多少钱？",
        "answer": "应用可免费下载，每月录音或导入文件转写限 60 分钟。在美国 App Store，Pro 为每月 $15.99、每年 $129.99 或一次性 $199.00，Basil for Law 版为每月 $19.99 或每年 $199.99。",
        "bullets": [
          "据开发者称，Basil 没有服务器，从不接收你的音频、转写或摘要。",
          "使用条款还给免费版加了每次录音 30 分钟的上限；价格页与条款对 Free 是否含摘要说法不一。",
          "据开发者称，Pro 的试用期为月付 3 天、年付 7 天。",
          "据开发者称，不支持 Intel Mac、Windows、Android 和 Linux。"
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
        "label": "安装 Basil 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Basil 是什么？",
        "anchor": "what-is-basil"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "配置要求",
        "anchor": "requirements"
      },
      {
        "label": "安装 Basil",
        "anchor": "setup-steps"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-model-support"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "来源已证实的功能",
        "anchor": "key-features"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合哪些人",
        "anchor": "who-should-use"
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
        "label": "相关阅读",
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
            "text": "Basil 是一款适用于 iPhone、iPad 和 Apple 芯片 Mac 的本地 AI 笔记应用，在设备上录制、转写并总结会议。"
          },
          {
            "type": "plain-terms",
            "text": "你录制会议、导入文件，或在 Mac 上捕获通话；据开发者称，Basil 在设备上转写，区分说话人并写出摘要。"
          }
        ],
        "items": [
          "值得一试的主要理由：据开发方介绍，会议在设备上转写和总结，Mac 上可在没有机器人的情况下录下通话。",
          "维护情况：2.3.1 版本于 2026年12月8日发布，因此不适用“项目停更”提醒。",
          "系统要求：据 App Store，需 iOS 26.0、iPadOS 26.0 或 macOS 26.0 及以上。",
          "方案：免费版每月 60 分钟；Pro 在美国区每月 15.99 美元，取消时长限制。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测基于下列来源，查阅于 2026年12月26日和 2027年1月1日。PromptQuorum 未对 Basil 做过实机测试；速度、准确度和隐私方面的说法均来自开发方。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Basil 之前",
        "content": "**请先确认设备和每月录音时长：据 App Store，Basil 需要 OS 26，免费版每月 60 分钟。**",
        "items": [
          "[App Store 页面](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500)标明 iPhone、iPad 和 Mac 需 26.0 版本；不支持 Intel Mac、Windows 和 Android。",
          "据商店介绍，iCloud 同步默认开启，资料库（含音频）会存入你自己的 iCloud 账户。",
          "关闭设备端转写后，部分语言会使用 Apple 的语音服务。",
          "[使用条款](https://basilai.app/terms.html)规定，遵守录音与同意相关法律的责任在你。"
        ]
      },
      "overview": {
        "id": "what-is-basil",
        "title": "Basil 是什么？",
        "content": [
          "**Basil 是一款 App Store 通用应用，在设备上把会议录音变成转写、说话人标注和摘要。** 据开发者称，你可以现场录音、导入音频或视频文件，或在 Mac 上捕获 Zoom、Teams 或 Meet 通话的双方声音，而无需让机器人加入会议。在支持的设备上，摘要由 Apple Intelligence 生成，转写覆盖约 60 种语言，其中部分语言需要 Apple 的在线识别。",
          "该应用由 TONSOR LLC 发布。另有单独的 Basil for Law 层级，增加特权证明、同意记录和案件文件夹；据商店文案，这些是记录工具，不属于法律服务或法律建议，本点评不对它们作任何法律主张。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Basil 通过 App Store 在 iPhone、iPad 和 Mac 上安装；未找到直接下载或源代码仓库。**"
        ],
        "columns": [
          "方式",
          "获取途径"
        ],
        "rows": [
          {
            "方式": "iPhone、iPad 和 Mac",
            "获取途径": "[App Store：Private AI Note Taker: Basil](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500)"
          },
          {
            "方式": "官方网站",
            "获取途径": "[basilai.app](https://basilai.app)"
          },
          {
            "方式": "隐私政策",
            "获取途径": "[basilai.app/privacy](https://basilai.app/privacy.html)"
          },
          {
            "方式": "使用条款",
            "获取途径": "[basilai.app/terms](https://basilai.app/terms.html)"
          },
          {
            "方式": "免费版",
            "获取途径": "$0，每月 60 分钟"
          },
          {
            "方式": "Pro",
            "获取途径": "每月 $15.99、每年 $129.99 或一次性 $199.00"
          },
          {
            "方式": "Basil for Law",
            "获取途径": "每月 $19.99 或每年 $199.99"
          }
        ],
        "note": "评测版本：2.3.1，据 [Apple 数据](https://itunes.apple.com/lookup?id=6749776500)于 2026年12月8日发布。商店标示大小为 25.3 MB，语音模型从 Hugging Face 下载。价格为美国区 App Store 内购价（查阅于 2026年12月26日），由 Apple 以美元收费；其他地区价格可能不同。"
      },
      "requirements": {
        "id": "requirements",
        "title": "配置要求",
        "content": [
          "**App Store 将 iOS、iPadOS 和 macOS 的 26.0 版列为最低要求；网站未写。**"
        ],
        "columns": [
          "项目",
          "来源所述"
        ],
        "rows": [
          {
            "项目": "操作系统",
            "来源所述": "iOS 26.0、iPadOS 26.0 或 macOS 26.0 或更高"
          },
          {
            "项目": "Mac",
            "来源所述": "仅限 Apple 芯片；不支持 Intel Mac"
          },
          {
            "项目": "摘要",
            "来源所述": "支持的设备上的 Apple Intelligence"
          },
          {
            "项目": "语音模型",
            "来源所述": "从 Hugging Face 下载；大小未说明"
          },
          {
            "项目": "存储",
            "来源所述": "应用 25.3 MB；出问题时帮助页要求至少 1 GB 可用空间"
          },
          {
            "项目": "语言",
            "来源所述": "转写约 60 种；应用界面 4 种"
          }
        ],
        "note": "开发方未公布最低内存要求。"
      },
      "setup": {
        "id": "setup-steps",
        "title": "安装 Basil",
        "content": "**从安装到得到记录共四步**（[帮助页面](https://basilai.app/pages/help.html)）。",
        "numberedItems": [
          "在运行 OS 26 的设备上从 [App Store](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500) 安装。",
          "开启 **On-Device Real-Time Transcription** 并选择识别语言。",
          "现场录音、导入文件，或在 Mac 上用电脑模式录通话。",
          "校对转写，修改文字或发言人后导出。"
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "本地模型支持",
        "content": "**转写在设备上运行，总结由支持设备上的 Apple Intelligence 生成**（[帮助页面](https://basilai.app/pages/help.html)）。语音模型从 Hugging Face 下载，无需创建 Basil 账号。 隐私政策列出的语音模型为设备端模式的 Apple Speech、WhisperKit 和 Parakeet（[隐私政策](https://basilai.app/privacy.html)）。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "content": "**开发方介绍的常见用法。**",
        "items": [
          "录下现场会议，得到要点、决定和待办。",
          "在 Mac 上无机器人录下 Zoom、Teams 或 Meet 通话。",
          "导入 MP3、M4A、WAV 或无 DRM 的视频并转写。",
          "录音时说“Basil”添加书签。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源已证实的功能",
        "content": [
          "**以下各项均为开发方在官网或 App Store 上的描述。**"
        ],
        "items": [
          "**录音。** 用麦克风现场录音，导入 MP3、M4A、WAV 和无 DRM 的视频文件，Mac 上还有用于通话的电脑模式；据开发者称，没有机器人加入会议。",
          "**转写。** 录音时有实时转写，之后有更准确的最终处理；说话人标注在近距离麦克风的音频上效果最好，并支持全文搜索。",
          "**摘要。** 要点、决定和待办事项，用 Apple Intelligence 在设备上生成。",
          "**整理。** 文件夹、搜索、录音中说“Basil”添加书签、Siri 快捷指令和可选的位置标记。",
          "**导出。** 所有套餐都支持文本、Markdown、备忘录和文件；Pro 另有 JSON 和 CSV。",
          "**同步。** 通过你自己的账户进行可选的 iCloud 同步，在发送前显示将传输的内容。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "content": "**来自[帮助页面](https://basilai.app/pages/help.html)和商店介绍。**",
        "items": [
          "没有先用设备端转写测试所用语言，就依赖飞行模式。",
          "在不支持 Apple Intelligence 的设备上期待总结。",
          "以为 iCloud 同步是关闭的：商店介绍称默认开启。",
          "未取得当地要求的同意就录他人。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据隐私政策（2026 年 11 月 15 日更新），Basil 不接收你的音频、转写或摘要，应用中不含第三方分析或广告追踪器。** 网站则使用 Google Analytics 和 Meta 像素，政策称它们不会收到来自应用的任何内容。",
          "据政策，数据仅在以下情况离开设备：同步开启时资料库发送到你自己的 iCloud 账户；设备端转写关闭时，部分语言的音频可能发往 Apple 的语音服务；语音模型从 Hugging Face 下载；给客服的邮件可附带最近一小时的应用事件日志。App Store 的隐私标签由开发者自行填写、未经 Apple 验证，称开发者不收集任何数据。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "转写和总结可能有错误，遵守录音与同意相关法律的责任在用户。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人",
        "items": [
          "**使用 OS 26 的 iPhone 和 Mac 用户**，想在设备上生成会议笔记，并能接受每月 60 分钟免费额度或愿意购买 Pro。",
          "**在 Mac 上录制通话的人**，不想让机器人加入会议。",
          "**导入已有录音的人**，想要不经云服务的转写和摘要。"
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
            "应用": "[Whisper Notes](/zh/power-local-llm/whisper-notes-review)",
            "平台": "iPhone、iPad、Mac",
            "价格 / 许可": "付费一次性 / 闭源",
            "主要区别": "带说话人标注的离线语音识别"
          },
          {
            "应用": "[Aiko](/zh/power-local-llm/aiko-review)",
            "平台": "iPhone、iPad、Mac",
            "价格 / 许可": "付费一次性 / 闭源",
            "主要区别": "设备端 Whisper 转写，支持 100 种语言"
          },
          {
            "应用": "[Meetily](/zh/power-local-llm/meetily-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费社区版 / MIT",
            "主要区别": "本地会议助手，用 Ollama 生成摘要"
          }
        ],
        "note": "竞品信息变化频繁，价格、许可证和平台请以各自页面为准。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Basil 能在哪些设备上运行？",
            "a": "App Store 列出 iOS 26.0、iPadOS 26.0 和 macOS 26.0 或更高版本，据开发者称不支持 Intel Mac、Windows、Android 和 Linux。在支持的设备上，摘要需要 Apple Intelligence。"
          },
          {
            "q": "Basil 能离线使用吗？",
            "a": "据开发方介绍，实时转写默认在设备上进行；关闭后部分语言使用 Apple 的在线识别。能否完全离线取决于语言。"
          },
          {
            "q": "Basil 要多少钱？",
            "a": "下载免费，每月 60 分钟。在美国 App Store，Pro 为每月 $15.99、每年 $129.99 或一次性 $199.00，Basil for Law 为每月 $19.99 或每年 $199.99。各地商店价格可能不同。"
          },
          {
            "q": "Basil 是谁做的？",
            "a": "App Store 和隐私政策都写着 TONSOR LLC。两者均未给出邮寄地址或国家，因此目录不显示总部旗帜。"
          },
          {
            "q": "Basil 的最新版本是什么？",
            "a": "据 Apple 查询数据，是 2026 年 12 月 8 日发布的 2.3.1 版。核查于 2026 年 12 月 26 日。"
          },
          {
            "q": "Basil 用于私密会议安全吗？",
            "a": "据隐私政策，转写和总结在你的设备上进行，Basil 不接收任何音频、转写或总结。商店介绍称默认开启的 iCloud 同步，以及关闭设备端转写后使用的 Apple 语音服务，可能把数据传出设备。录音前请先取得同意。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你有运行 OS 26 的 iPhone 或 Apple 芯片 Mac，想在设备上生成会议记录且不让机器人进入通话，Basil 值得一试。它更新活跃。请对照每月录音时长与 60 分钟免费额度，录他人之前先确认当地的同意规定。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Basil 网站](https://basilai.app) — 产品概述和套餐，核查于 2026 年 12 月 26 日。",
          "[App Store 上的 Basil](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500) — 兼容性、内购、版本历史和隐私标签。",
          "[Apple 的 Basil 查询数据](https://itunes.apple.com/lookup?id=6749776500) — 2.3.1 版、2026 年 12 月 8 日的发布日期和发布说明。",
          "[Basil 隐私政策](https://basilai.app/privacy.html) — 2026 年 11 月 15 日更新。",
          "[Basil 使用条款](https://basilai.app/terms.html) — 免费版限制和免责声明，2026 年 11 月 2 日更新。",
          "[Basil 价格页](https://basilai.app/pages/pricing.html) — 套餐和试用期。",
          "[Basil help page](https://basilai.app/pages/help.html) — 安装与限制，查阅于 2027年1月1日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Whisper Notes 点评](/zh/power-local-llm/whisper-notes-review) — 面向 iPhone、iPad 和 Mac 的离线语音识别应用。",
          "[Aiko 点评](/zh/power-local-llm/aiko-review) — 面向 Mac、iPhone 和 Vision Pro 的设备端 Whisper 转写。",
          "[Meetily 点评](/zh/power-local-llm/meetily-review) — 桌面端的本地会议助手，用 Ollama 生成摘要。"
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-26",
    "dateModified": "2026-12-26",
    "next_refresh_due": "2027-06-26",
    "theme": "Voice, Speech & Multimodal",
    "title": "Basil 리뷰: 봇 없이 iPhone에서 만드는 회의록",
    "seoTitle": "Basil 리뷰: 봇 없이 iPhone에서 만드는 회의록",
    "intro": "Basil(App Store 표기는 Private AI Note Taker: Basil)은 개발사 설명에 따르면 회의 봇 없이 기기 안에서 받아쓰기와 요약을 처리하는 iPhone, iPad, Apple 실리콘 Mac용 회의 녹음·노트 앱입니다.",
    "metaDescription": "Basil 리뷰: 통화에 봇을 참여시키지 않고 iPhone, iPad, Mac에서 회의를 녹음하고 요약합니다. 설치, 요구 사항, 요금제, 개인정보와 데이터 흐름을 정리했습니다.",
    "twitterDescription": "통화에 봇 없이 iPhone, iPad, Mac에서 회의록을 만듭니다. 설치, 요구 사항, 요금제, 개인정보를 정리했습니다.",
    "audience": "회의, 강의, 음성 메모를 녹음하면서 Basil에 필요한 OS, 무료 플랜의 범위, 기기 밖으로 나가는 데이터, 출처가 확인하지 못한 부분을 알고 싶은 분.",
    "readTime": "7분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Basil 리뷰",
    "targetKeywords": [
      "basil 리뷰",
      "basil ai 노트",
      "basilai.app",
      "basil private ai note taker",
      "basil 무료 한도",
      "basil ios 26",
      "basil 기기 내 회의록"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac",
      "Apple Silicon",
      "Apple Intelligence"
    ],
    "leadAnswerBlock": "**개발사에 따르면 Basil은 통화에 봇을 참여시키지 않고, Basil 서버로 보내지도 않으면서 iPhone, iPad, Apple 실리콘 Mac에서 회의를 녹음하고 받아쓰고 요약합니다.** 내려받기는 무료이며 녹음 또는 파일 받아쓰기는 월 60분까지이고, App Store는 최소 조건을 iOS, iPadOS, macOS 26.0으로 안내합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Basil은 얼마인가요?",
        "answer": "앱은 무료로 내려받을 수 있고 녹음 또는 가져온 파일 받아쓰기는 월 60분까지입니다. 미국 App Store에서 Pro는 월 $15.99, 연 $129.99, 일시불 $199.00이고 Basil for Law는 월 $19.99 또는 연 $199.99입니다.",
        "bullets": [
          "개발사에 따르면 Basil은 서버가 없고 음성, 받아쓰기, 요약을 받지 않습니다.",
          "이용약관에는 무료 플랜의 녹음당 30분 한도가 추가로 있으며, 요약이 Free에 포함되는지는 가격 페이지와 약관의 설명이 다릅니다.",
          "개발사에 따르면 Pro 체험은 월간 3일, 연간 7일입니다.",
          "개발사에 따르면 Intel Mac, Windows, Android, Linux는 지원하지 않습니다."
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
        "label": "Basil을 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Basil이란?",
        "anchor": "what-is-basil"
      },
      {
        "label": "입수 방법",
        "anchor": "get-it"
      },
      {
        "label": "필요한 사양",
        "anchor": "requirements"
      },
      {
        "label": "Basil 설정",
        "anchor": "setup-steps"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-model-support"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "출처로 확인된 기능",
        "anchor": "key-features"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터 흐름과 개인정보 보호",
        "anchor": "privacy"
      },
      {
        "label": "이런 분께 적합합니다",
        "anchor": "who-should-use"
      },
      {
        "label": "경쟁 제품과 대안",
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
        "label": "관련 글",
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
            "text": "Basil은 회의를 기기 안에서 녹음, 받아쓰기, 요약하는 iPhone, iPad, Apple 실리콘 Mac용 로컬 AI 노트 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "회의를 녹음하거나 파일을 가져오거나 Mac에서 통화를 캡처합니다. 개발사에 따르면 Basil은 기기에서 받아쓰고 화자를 구분하며 요약을 작성합니다."
          }
        ],
        "items": [
          "써 볼 주된 이유: 개발사에 따르면 회의가 기기 안에서 받아쓰기·요약되고, Mac에서는 봇 없이 통화를 담습니다.",
          "유지보수: 2.3.1 버전은 2026년 12월 8일 출시되어 방치 경고 대상이 아닙니다.",
          "요구 사항: App Store에 따르면 iOS 26.0, iPadOS 26.0 또는 macOS 26.0 이상.",
          "요금제: 무료는 월 60분, 미국 스토어 월 15.99달러의 Pro는 한도가 없습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 아래 출처를 2026년 12월 26일과 2027년 1월 1일에 확인해 작성했습니다. PromptQuorum은 Basil을 직접 시험하지 않았으며, 속도·정확도·개인정보에 관한 내용은 개발사의 설명입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Basil을 설치하기 전에",
        "content": "**먼저 기기와 월 녹음 시간을 확인하십시오. App Store에 따르면 Basil은 OS 26이 필요하고 무료 플랜은 월 60분입니다.**",
        "items": [
          "[App Store 페이지](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500)는 iPhone, iPad, Mac에 26.0 버전을 요구하며 Intel Mac, Windows, Android는 지원하지 않습니다.",
          "스토어 설명에 따르면 iCloud 동기화는 기본으로 켜져 있어 음성을 포함한 보관함이 내 iCloud 계정에 저장됩니다.",
          "기기 내 받아쓰기를 끄면 일부 언어는 Apple 음성 서비스를 사용합니다.",
          "[이용 약관](https://basilai.app/terms.html)상 녹음과 동의에 관한 법률 준수는 사용자의 책임입니다."
        ]
      },
      "overview": {
        "id": "what-is-basil",
        "title": "Basil이란?",
        "content": [
          "**Basil은 회의 녹음을 기기 안에서 받아쓰기, 화자 표시, 요약으로 바꾸는 App Store 유니버설 앱입니다.** 개발사에 따르면 대면 녹음, 음성·영상 파일 가져오기, Mac에서 Zoom, Teams, Meet 통화의 양쪽 음성 캡처를 회의에 봇을 넣지 않고 처리합니다. 요약은 지원 기기에서 Apple Intelligence가 작성하며, 받아쓰기는 약 60개 언어를 다루지만 일부 언어는 Apple의 온라인 인식이 필요합니다.",
          "앱은 TONSOR LLC가 게시합니다. 별도 단계인 Basil for Law는 특권 증명, 동의 기록, 사건 폴더를 더합니다. 스토어 문구에 따르면 이들은 기록 보관 도구이며 법률 서비스나 법률 자문이 아니고, 이 리뷰는 그에 대해 어떤 법적 주장도 하지 않습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**Basil은 iPhone, iPad, Mac의 App Store에서 설치합니다. 직접 다운로드나 소스 코드 저장소는 찾지 못했습니다.**"
        ],
        "columns": [
          "방법",
          "출처"
        ],
        "rows": [
          {
            "방법": "iPhone, iPad, Mac",
            "출처": "[App Store: Private AI Note Taker: Basil](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500)"
          },
          {
            "방법": "공식 웹사이트",
            "출처": "[basilai.app](https://basilai.app)"
          },
          {
            "방법": "개인정보 처리방침",
            "출처": "[basilai.app/privacy](https://basilai.app/privacy.html)"
          },
          {
            "방법": "이용약관",
            "출처": "[basilai.app/terms](https://basilai.app/terms.html)"
          },
          {
            "방법": "무료 플랜",
            "출처": "$0, 월 60분"
          },
          {
            "방법": "Pro",
            "출처": "월 $15.99, 연 $129.99 또는 일시불 $199.00"
          },
          {
            "방법": "Basil for Law",
            "출처": "월 $19.99 또는 연 $199.99"
          }
        ],
        "note": "검토 버전: 2.3.1([Apple 데이터](https://itunes.apple.com/lookup?id=6749776500) 기준 2026년 12월 8일 출시). 스토어 표시 용량은 25.3 MB이며 음성 모델은 Hugging Face에서 받습니다. 가격은 2026년 12월 26일에 확인한 미국 App Store 인앱 구매가이며 Apple이 달러로 청구합니다. 한국에서의 가격은 다를 수 있습니다."
      },
      "requirements": {
        "id": "requirements",
        "title": "필요한 사양",
        "content": [
          "**App Store는 iOS, iPadOS, macOS 26.0 이상을 최소 요건으로 표시하며 웹사이트에는 없습니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "OS",
            "출처의 설명": "iOS 26.0, iPadOS 26.0, macOS 26.0 이상"
          },
          {
            "항목": "Mac",
            "출처의 설명": "Apple 실리콘만. Intel Mac 미지원"
          },
          {
            "항목": "요약",
            "출처의 설명": "지원 기기의 Apple Intelligence"
          },
          {
            "항목": "음성 모델",
            "출처의 설명": "Hugging Face에서 다운로드, 크기 미기재"
          },
          {
            "항목": "저장 공간",
            "출처의 설명": "앱 25.3 MB, 문제 시 도움말은 1 GB 이상 여유 요구"
          },
          {
            "항목": "언어",
            "출처의 설명": "받아쓰기 약 60개, 앱 화면 4개"
          }
        ],
        "note": "최소 RAM은 공개되어 있지 않습니다."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Basil 설정",
        "content": "**설치부터 회의록까지 네 단계입니다**([도움말](https://basilai.app/pages/help.html)).",
        "numberedItems": [
          "OS 26 기기에서 [App Store](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500)로 설치합니다.",
          "**On-Device Real-Time Transcription**을 켜고 인식 언어를 고릅니다.",
          "대면으로 녹음하거나 파일을 가져오거나, Mac에서는 컴퓨터 모드로 통화를 담습니다.",
          "받아쓰기를 검토해 단어나 화자를 고치고 내보냅니다."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "로컬 모델 지원",
        "content": "**받아쓰기는 기기에서 실행되고, 요약은 지원 기기의 Apple Intelligence가 작성합니다**([도움말](https://basilai.app/pages/help.html)). 음성 모델은 Hugging Face에서 내려받으며 Basil 계정은 필요 없습니다. 개인정보 처리방침은 음성 모델로 기기 내 모드의 Apple Speech, WhisperKit, Parakeet을 명시합니다([개인정보 처리방침](https://basilai.app/privacy.html))."
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "content": "**개발사가 설명하는 대표적인 사용법입니다.**",
        "items": [
          "대면 회의를 녹음해 요점, 결정, 할 일을 받습니다.",
          "Mac에서 Zoom, Teams, Meet 통화를 봇 없이 담습니다.",
          "MP3, M4A, WAV 또는 DRM 없는 영상을 가져와 받아씁니다.",
          "녹음 중 “Basil”이라고 말해 책갈피를 남깁니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "content": [
          "**아래 항목은 모두 웹사이트나 App Store에 있는 개발사의 설명입니다.**"
        ],
        "items": [
          "**녹음.** 마이크 대면 녹음, MP3, M4A, WAV 및 DRM 없는 영상 파일 가져오기, Mac의 통화용 컴퓨터 모드. 개발사에 따르면 회의에 봇이 들어가지 않습니다.",
          "**받아쓰기.** 녹음 중 실시간 받아쓰기와 이후 더 정확한 최종 처리. 화자 표시는 가까운 마이크 음성에서 가장 잘 작동하며 전체 텍스트 검색이 됩니다.",
          "**요약.** 핵심 요점, 결정, 할 일을 Apple Intelligence로 기기 안에서 생성합니다.",
          "**정리.** 폴더, 검색, 녹음 중 “Basil”이라고 말해 넣는 북마크, Siri 단축어, 선택적 위치 태그.",
          "**내보내기.** 모든 플랜에서 텍스트, Markdown, 메모, 파일. Pro는 JSON과 CSV도 지원합니다.",
          "**동기화.** 본인 계정을 통한 선택적 iCloud 동기화로, 전송 전에 무엇이 전송되는지 표시합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "content": "**[도움말](https://basilai.app/pages/help.html)과 스토어 설명에서 가져왔습니다.**",
        "items": [
          "기기 내 받아쓰기로 언어를 시험하지 않고 비행기 모드에 의존합니다.",
          "Apple Intelligence가 없는 기기에서 요약을 기대합니다.",
          "iCloud 동기화가 꺼져 있다고 생각합니다. 스토어 설명에 따르면 기본으로 켜져 있습니다.",
          "거주 지역에서 요구하는 동의 없이 다른 사람을 녹음합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보 보호",
        "content": [
          "**개인정보 처리방침(2026년 11월 15일 업데이트)에 따르면 Basil은 음성, 받아쓰기, 요약을 받지 않으며 앱에는 제3자 분석이나 광고 추적기가 없습니다.** 웹사이트는 Google Analytics와 Meta 픽셀을 쓰며, 방침에 따르면 앱의 어떤 데이터도 이들에게 가지 않습니다.",
          "방침에 따르면 데이터가 기기를 떠나는 경우는 다음뿐입니다. 동기화를 켜면 라이브러리가 본인 iCloud 계정으로 전송, 기기 내 받아쓰기를 끄면 일부 언어에서 음성이 Apple 음성 인식 서비스로 전송, 음성 모델을 Hugging Face에서 다운로드, 지원 이메일에 최근 1시간의 앱 이벤트 로그를 첨부. App Store 개인정보 라벨은 개발자가 직접 작성하고 Apple이 검증하지 않은 것으로, 개발자가 데이터를 수집하지 않는다고 표시합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "받아쓰기와 요약에는 오류가 있을 수 있으며, 녹음·동의 관련 법률 준수는 사용자의 책임입니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**OS 26을 쓰는 iPhone·Mac 사용자**로 기기 안에서 회의 노트를 만들고 싶고 월 60분 무료로 충분하거나 Pro를 낼 의향이 있는 분.",
          "**Mac에서 통화를 녹음하는 분**으로 회의에 봇을 넣고 싶지 않은 분.",
          "**기존 녹음을 가져오는 분**으로 클라우드 서비스 없이 받아쓰기와 요약을 원하는 분."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Whisper Notes](/ko/power-local-llm/whisper-notes-review)",
            "플랫폼": "iPhone, iPad, Mac",
            "가격 / 라이선스": "유료 일시불 / 클로즈드",
            "주요 차이": "화자 표시가 있는 오프라인 음성 인식"
          },
          {
            "앱": "[Aiko](/ko/power-local-llm/aiko-review)",
            "플랫폼": "iPhone, iPad, Mac",
            "가격 / 라이선스": "유료 일시불 / 클로즈드",
            "주요 차이": "100개 언어 기기 내 Whisper 받아쓰기"
          },
          {
            "앱": "[Meetily](/ko/power-local-llm/meetily-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 커뮤니티 / MIT",
            "주요 차이": "Ollama 요약이 있는 로컬 회의 도우미"
          }
        ],
        "note": "경쟁 앱 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Basil은 어떤 기기에서 작동하나요?",
            "a": "App Store는 iOS 26.0, iPadOS 26.0, macOS 26.0 이상을 표시하며 개발사에 따르면 Intel Mac, Windows, Android, Linux는 지원하지 않습니다. 요약에는 지원 기기의 Apple Intelligence가 필요합니다."
          },
          {
            "q": "Basil은 오프라인에서 되나요?",
            "a": "개발사에 따르면 실시간 받아쓰기는 기본적으로 기기에서 실행되며, 이를 끄면 일부 언어는 Apple 온라인 인식을 사용합니다. 완전한 오프라인 동작은 언어에 따라 다릅니다."
          },
          {
            "q": "Basil은 얼마인가요?",
            "a": "다운로드는 무료이며 월 60분까지입니다. 미국 App Store에서 Pro는 월 $15.99, 연 $129.99, 일시불 $199.00이고 Basil for Law는 월 $19.99 또는 연 $199.99입니다. 스토어마다 가격이 다를 수 있습니다."
          },
          {
            "q": "Basil은 누가 만드나요?",
            "a": "App Store와 개인정보 처리방침에는 TONSOR LLC가 표시됩니다. 둘 다 우편 주소나 국가를 밝히지 않아 디렉터리에는 본사 국기를 표시하지 않습니다."
          },
          {
            "q": "Basil의 최신 버전은 무엇인가요?",
            "a": "Apple 조회 데이터상 2026년 12월 8일에 공개된 2.3.1입니다. 2026년 12월 26일에 확인했습니다."
          },
          {
            "q": "Basil은 비공개 회의에 써도 안전한가요?",
            "a": "개인정보 처리방침에 따르면 받아쓰기와 요약은 기기에서 실행되며 Basil은 음성, 받아쓰기, 요약을 받지 않습니다. 스토어 설명상 기본으로 켜진 iCloud 동기화와, 기기 내 받아쓰기를 끈 경우의 Apple 음성 서비스는 데이터를 기기 밖으로 보낼 수 있습니다. 녹음 전에 동의를 받으십시오."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "OS 26을 쓰는 iPhone이나 Apple 실리콘 Mac이 있고, 통화에 봇 없이 기기 안에서 회의록을 만들고 싶다면 써 볼 만합니다. 업데이트가 활발합니다. 월 녹음 시간을 무료 60분과 비교하고, 다른 사람을 녹음하기 전에 거주 지역의 동의 규정을 확인하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Basil 웹사이트](https://basilai.app) — 제품 개요와 요금제. 2026년 12월 26일 확인.",
          "[App Store의 Basil](https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500) — 호환성, 인앱 결제, 버전 기록, 개인정보 라벨.",
          "[Apple의 Basil 조회 데이터](https://itunes.apple.com/lookup?id=6749776500) — 버전 2.3.1, 2026년 12월 8일 공개일, 릴리스 노트.",
          "[Basil 개인정보 처리방침](https://basilai.app/privacy.html) — 2026년 11월 15일 업데이트.",
          "[Basil 이용약관](https://basilai.app/terms.html) — 무료 플랜 한도와 면책, 2026년 11월 2일 업데이트.",
          "[Basil 가격 페이지](https://basilai.app/pages/pricing.html) — 요금제와 체험 기간.",
          "[Basil help page](https://basilai.app/pages/help.html) — 설치와 제한 사항, 2027년 1월 1일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Whisper Notes 리뷰](/ko/power-local-llm/whisper-notes-review) — iPhone, iPad, Mac용 오프라인 음성 인식 앱.",
          "[Aiko 리뷰](/ko/power-local-llm/aiko-review) — Mac, iPhone, Vision Pro용 기기 내 Whisper 받아쓰기.",
          "[Meetily 리뷰](/ko/power-local-llm/meetily-review) — Ollama 요약이 있는 데스크톱 로컬 회의 도우미."
        ]
      }
    }
  }
}
