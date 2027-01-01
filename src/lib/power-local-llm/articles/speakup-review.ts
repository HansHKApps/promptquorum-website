// SpeakUp Review: local dictation for Mac, Windows (beta) and iPhone
// Slug: speakup-review
// Sources (all read 2027-01-01, no hands-on testing): getspeakup.app home, /windows/, /ios/, /releases/, /privacy (December 2026), /terms, /impressum,
// and the App Store listing id6761625487 (version 1.2.1, 2026-10-12, iOS 18.0+, free). Mac 1.0.36 (2026-12-25), Windows 1.0.9 beta (December 2026).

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
    originalSource: "https://getspeakup.app",
    nugget: {
      angle: "on-device dictation for Mac, Windows (beta) and iPhone with your own word list",
      fact: "SpeakUp transcribes speech on the device on Mac, Windows (beta) and iPhone; one licence covers Mac and Windows, and the desktop apps take a user word list.",
      sourceUrl: "https://getspeakup.app/windows/",
      readDate: "2027-01-01"
    },
    title: "SpeakUp Review: Local Dictation for Mac, Windows, iPhone",
    seoTitle: "SpeakUp Review: Local Dictation for Mac, Windows, iPhone",
    intro: "SpeakUp is a closed-source dictation app for Apple Silicon Macs and Windows PCs (beta), with a free iPhone keyboard. Speech is transcribed on the device with local models, according to the [maker](https://getspeakup.app). The latest releases are Mac 1.0.36 of 25 December 2026, Windows 1.0.9 beta of December 2026 and iPhone 1.2.1 of 12 October 2026.",
    metaDescription: "SpeakUp turns speech into text on your Mac, Windows PC (beta) or iPhone. One €29 licence for Mac and Windows, free iPhone keyboard, own word list.",
    twitterDescription: "SpeakUp turns speech into text on your Mac, Windows PC (beta) or iPhone. One €29 licence for Mac and Windows, free iPhone keyboard, own word list.",
    audience: "Mac, Windows and iPhone users who want offline dictation that can learn their names and terms.",
    readTime: "4 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "speakup review",
    targetKeywords: [
      "speakup review",
      "speakup dictation",
      "speakup mac",
      "offline dictation mac",
      "local whisper dictation",
      "speakup iphone keyboard",
      "speakup privacy"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone"
    ],
    leadAnswerBlock: "**SpeakUp turns speech into text on your own Mac, Windows PC or iPhone, and on the desktop apps you can add your own names and jargon, according to the maker.** **One €29 licence covers Mac and Windows; the Windows app is a beta and the iPhone keyboard is free.**",
    quickAnswerTop: {
      en: {
        question: "Does SpeakUp work without internet?",
        answer: "Yes for dictation, according to the maker: speech is processed on your own Mac, PC or iPhone. The app still connects for the model download, updates, license checks and usage signals.",
        bullets: [
          "Mac: macOS 14.6 or later on Apple Silicon; a Low Memory mode exists for 8 GB Macs.",
          "Windows (beta): Windows 10 or 11, 64-bit, no graphics card needed.",
          "Price: 29 € once for Mac and Windows; iPhone free.",
          "Trial: 14 days on Mac, 42 days for the Windows beta."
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
        label: "Before You Install SpeakUp",
        anchor: "before-you-install"
      },
      {
        label: "What Is SpeakUp?",
        anchor: "what-is-speakup"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "How to Set Up SpeakUp",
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
        label: "Data and Privacy",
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
            text: "SpeakUp is a dictation app for Mac and Windows and a keyboard for iPhone that types what you say using speech models stored on the device."
          },
          {
            type: "plain-terms",
            text: "Press a shortcut, speak, press again, and the text appears where your cursor is; on the iPhone you tap a microphone key."
          }
        ],
        items: [
          "Latest releases: Mac 1.0.36 (25 December 2026), Windows 1.0.9 beta (December 2026), iPhone 1.2.1 (12 October 2026).",
          "Models: Whisper on the Mac, an NVIDIA speech model on Windows, Parakeet on the iPhone.",
          "Languages: English, German and Turkish plus 30+ more on Mac; 25 on Windows, 7 of them working well; nine on iPhone.",
          "Cost: closed source; 29 € once for Mac and Windows, iPhone free.",
          "Maker: a sole operator in Berlin, Germany."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested SpeakUp. This review rests on the maker’s pages and the App Store listing."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install SpeakUp",
        content: "**Read the list of network connections before you rely on the app for confidential work.**",
        items: [
          "Licence check: activation sends your key and your computer’s name, which on a Mac often includes your first name, to the SpeakUp server and on to the payment provider Creem ([privacy policy](https://getspeakup.app/privacy)).",
          "Voice demo: the demo on the website sends audio to Cloudflare for transcription; this is separate from the apps.",
          "Usage signals: the apps send anonymous event counts without audio, text or device ID; the [privacy policy](https://getspeakup.app/privacy) says they cannot currently be turned off.",
          "Accuracy: the [terms](https://getspeakup.app/terms) say transcription can contain errors, so check the text before you rely on it, especially for medical, legal or financial work.",
          "Alternatives: [Handy](/power-local-llm/handy-review) if you want open source, [VoiceInk](/power-local-llm/voiceink-review) for a GPL-licensed Mac app."
        ]
      },
      overview: {
        id: "what-is-speakup",
        title: "What Is SpeakUp?",
        content: [
          "**SpeakUp runs speech recognition locally and pastes the result into whatever text field is active on your computer.** The release notes describe a word list of up to 500 entries for names and jargon that stays on the Mac.",
          "The iPhone app, SpeakUp Dictation, adds its own keyboard with a microphone key. The maker says it transcribes rather than rewrites what you said.",
          "The Windows app (beta) works the same way: double-tap the right Ctrl key, speak, double-tap again. It runs on the processor, without a graphics card."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        itemHeadings: true,
        content: [
          "**SpeakUp for Mac and Windows is downloaded from the maker’s site; the iPhone app comes from the App Store.**"
        ],
        columns: [
          "Item",
          "Details"
        ],
        rows: [
          {
            Item: "Website",
            Details: "[getspeakup.app](https://getspeakup.app)"
          },
          {
            Item: "Windows beta",
            Details: "[getspeakup.app/windows](https://getspeakup.app/windows/)"
          },
          {
            Item: "iPhone",
            Details: "[SpeakUp Dictation on the App Store](https://apps.apple.com/app/speakup-dictation/id6761625487), free"
          },
          {
            Item: "Price (Mac and Windows)",
            Details: "29 € once, no subscription; one licence for both, on up to 2 devices"
          },
          {
            Item: "Trial",
            Details: "14 days on Mac, 42 days for the Windows beta, no credit card"
          },
          {
            Item: "Refund",
            Details: "The home page offers a 30-day money-back guarantee"
          },
          {
            Item: "Privacy policy",
            Details: "[getspeakup.app/privacy](https://getspeakup.app/privacy)"
          }
        ],
        note: "Prices are in euros; VAT depends on your location."
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        content: [
          "**SpeakUp needs an Apple Silicon Mac or a 64-bit Windows PC; the iPhone app runs on the phone itself.**"
        ],
        items: [
          "Mac: macOS 14.6 or later on Apple Silicon (M1 or newer); Low Memory mode for 8 GB.",
          "Windows: Windows 10 or 11, 64-bit, Intel or AMD processor, a microphone and about 1 GB of memory while the model is loaded; no graphics card. The [maker](https://getspeakup.app/windows/) has not tested ARM PCs.",
          "iPhone: iOS 18.0 or later per the [App Store](https://apps.apple.com/app/speakup-dictation/id6761625487); the maker’s iPhone page still says iOS 17.",
          "Downloads: about 670 MB for the Windows model (plus an 11 MB installer) and about 630 MB for the iPhone model."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up SpeakUp",
        content: [
          "**Download only from [getspeakup.app](https://getspeakup.app) or the App Store; the steps follow the maker’s pages.**"
        ],
        numberedItems: [
          "Get the Mac app from [getspeakup.app](https://getspeakup.app), the Windows beta from the [Windows page](https://getspeakup.app/windows/) or the iPhone app from the [App Store](https://apps.apple.com/app/speakup-dictation/id6761625487).",
          "On Windows, Edge or SmartScreen may warn about a new publisher. The maker says the installer is signed and to choose “Keep”, then “More info” and “Run anyway”; do this only for a file you downloaded from getspeakup.app.",
          "Let the first start download the speech model.",
          "Mac: allow Accessibility so text can be typed into apps. iPhone: add the keyboard and allow Full Access.",
          "Mac: change the shortcut under Settings → Shortcuts. Windows: the default is a double tap on the right Ctrl key.",
          "Add names and jargon to your own word list (on Mac: Settings → Lexicons)."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**SpeakUp downloads and runs its own speech models on your device.**"
        ],
        items: [
          "Mac: Whisper (whisper.cpp) on the Apple GPU and Neural Engine.",
          "Windows: an NVIDIA speech model on the processor; the maker lists a second “Accurate” mode as coming soon.",
          "iPhone: Parakeet Ultra, a post-trained version of NVIDIA’s Parakeet TDT v3, on the Neural Engine.",
          "The maker says the apps transcribe what you said and do not rewrite it with AI."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**These functions come from the maker’s pages and release notes.**"
        ],
        items: [
          "**Hotkey dictation.** Press once to record and again to insert the text; the shortcut can be changed.",
          "**Languages.** Automatic language detection is advertised.",
          "**Word list.** Your own spellings for names and terms, with import and export as a text file.",
          "**Clipboard.** Version 1.0.34 keeps what you had copied before a dictation.",
          "**Missed target.** If the target app closed, the text waits on the clipboard instead of being pasted elsewhere.",
          "**iPhone keyboard.** A full keyboard with a mic key; the model is a download of about 630 MB.",
          "**Windows (beta).** Double-tap the right Ctrl key in almost any app; up to 2 minutes per recording."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Email and documents.** Place the cursor in any text field, press the shortcut and speak.",
          "**Names and jargon.** On a Mac, add a word such as a client or street name through “Add New Word” so it is written your way.",
          "**Messages on iPhone.** Switch to the SpeakUp keyboard, tap the mic and speak.",
          "**Switching languages.** Speak; the Mac and Windows apps detect the language themselves."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Missing Accessibility permission on Mac.** The text then waits on the clipboard; press ⌘V and grant the permission.",
          "**Using the shortcut in an app run as administrator on Windows.** SpeakUp cannot see the shortcut there.",
          "**Mixing Romanian and English in one Windows recording.** The [maker](https://getspeakup.app/windows/) says some words can come out in Cyrillic letters; record them separately.",
          "**Dictating next to someone who is talking.** On Windows their words can get into your text.",
          "**Talking past 60 seconds on iPhone.** Tap the mic again to continue."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data and Privacy",
        content: [
          "**According to the privacy policy, audio stays on the device and is discarded after processing; the Mac app stores no transcript.**",
          "The Mac app connects for a one-time model download (from getspeakup.app, with Hugging Face as fallback), update checks that you can turn off, license checks and usage signals. The Windows app connects similarly and keeps a diagnostic log without dictated text, which includes the name of the app you pasted into and is sent only if you send it; its optional feedback messages are summarised with an AI service and stored at Cloudflare. On iPhone, a diagnostic log on the device holds the first 50 characters of each dictation of the current day and, after automatic cleanup or word-list corrections, the text before and after the change. The [policy](https://getspeakup.app/privacy) says it is never transmitted, but it can be part of an iPhone backup."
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
            App: "[Superwhisper](/power-local-llm/superwhisper-review)",
            Platforms: "Mac, Windows, Linux, iOS, Android",
            "Price / license": "Freemium / closed source",
            "Key difference": "Local and cloud models; more platforms"
          },
          {
            App: "[VoiceInk](/power-local-llm/voiceink-review)",
            Platforms: "Mac",
            "Price / license": "Paid / GPL-3.0 source",
            "Key difference": "Source available under GPL"
          },
          {
            App: "[Handy](/power-local-llm/handy-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Free and open source"
          }
        ],
        note: "Check current prices on each maker’s page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "What happens when the trial ends?",
            a: "The maker says the app stops recording until you buy a licence; your settings are kept."
          },
          {
            q: "Does SpeakUp rewrite my text with AI?",
            a: "No, according to the maker: the word list only fixes listed words and nothing rewrites your text with AI."
          },
          {
            q: "Is there a Windows version?",
            a: "Yes, a [public beta](https://getspeakup.app/windows/) for Windows 10 and 11 since December 2026. One licence works on Mac and Windows."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "SpeakUp suits people who want simple push-to-talk dictation on Mac or Windows that keeps audio on the device for a one-time fee, with a free iPhone keyboard. The trade-offs are closed source, a Windows app still in beta, no Android app yet (announced) and usage signals that cannot be switched off. If no outbound connection at all is a requirement, check with a network monitor before relying on it."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[SpeakUp home page](https://getspeakup.app): features, price and requirements, read 1 January 2027.",
          "[SpeakUp for Windows](https://getspeakup.app/windows/): beta, requirements and languages, read 1 January 2027.",
          "[SpeakUp for iPhone](https://getspeakup.app/ios/): iPhone models and languages, read 1 January 2027.",
          "[SpeakUp release notes](https://getspeakup.app/releases/): version dates, read 1 January 2027.",
          "[SpeakUp privacy policy](https://getspeakup.app/privacy): network connections and data, read 1 January 2027.",
          "[SpeakUp terms](https://getspeakup.app/terms): licence and accuracy notice, read 1 January 2027.",
          "[SpeakUp Dictation on the App Store](https://apps.apple.com/app/speakup-dictation/id6761625487): iOS requirement and version, read 1 January 2027.",
          "[SpeakUp legal notice](https://getspeakup.app/impressum): operator address, read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Superwhisper Review](/power-local-llm/superwhisper-review): dictation with local and cloud models.",
          "[VoiceInk Review](/power-local-llm/voiceink-review): a GPL-licensed Mac dictation app.",
          "[Handy Review](/power-local-llm/handy-review): free open-source dictation for desktop.",
          "[Local AI App Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "SpeakUp Review: Local Dictation for Mac, Windows, iPhone",
      description: "SpeakUp turns speech into text on your Mac, Windows PC (beta) or iPhone. One €29 licence for Mac and Windows, free iPhone keyboard, own word list.",
      url: "https://www.promptquorum.com/power-local-llm/speakup-review",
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
        audienceType: "Mac, Windows and iPhone users choosing a local dictation app"
      },
      about: [
        {
          "@type": "Thing",
          name: "SpeakUp"
        },
        {
          "@type": "Thing",
          name: "Dictation software"
        },
        {
          "@type": "Thing",
          name: "Whisper"
        },
        {
          "@type": "Thing",
          name: "Parakeet"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/speakup-review"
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
          name: "SpeakUp Review",
          item: "https://www.promptquorum.com/power-local-llm/speakup-review"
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
    title: "SpeakUp Review: Lokales Diktat für Mac, Windows, iPhone",
    seoTitle: "SpeakUp Review: Lokales Diktat für Mac, Windows, iPhone",
    intro: "SpeakUp ist eine Diktier-App mit geschlossenem Quellcode für Apple-Silicon-Macs und Windows-PCs (Beta), dazu eine kostenlose iPhone-Tastatur. Laut [Hersteller](https://getspeakup.app/de/) wird Sprache mit lokalen Modellen auf dem Gerät transkribiert. Die neuesten Versionen sind Mac 1.0.36 vom 25. Dezember 2026, Windows 1.0.9 Beta vom Dezember 2026 und iPhone 1.2.1 vom 12. Oktober 2026.",
    metaDescription: "SpeakUp macht auf Mac, Windows-PC (Beta) oder iPhone aus Sprache Text. Eine 29-€-Lizenz für Mac und Windows, kostenlose iPhone-Tastatur, eigene Wörter.",
    twitterDescription: "SpeakUp macht auf Mac, Windows-PC (Beta) oder iPhone aus Sprache Text. Eine 29-€-Lizenz für Mac und Windows, kostenlose iPhone-Tastatur, eigene Wörter.",
    audience: "Mac-, Windows- und iPhone-Nutzer, die offline diktieren und ihre Namen und Begriffe richtig geschrieben haben wollen.",
    readTime: "4 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "SpeakUp Test",
    targetKeywords: [
      "SpeakUp Test",
      "SpeakUp Diktier-App",
      "SpeakUp Mac",
      "Offline Diktat Mac",
      "lokales Whisper Diktat",
      "SpeakUp iPhone Tastatur",
      "SpeakUp Datenschutz"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone"
    ],
    leadAnswerBlock: "**SpeakUp macht laut Hersteller auf Ihrem eigenen Mac, Windows-PC oder iPhone aus Sprache Text; in den Desktop-Apps können Sie eigene Namen und Fachwörter ergänzen.** **Eine Lizenz für 29 € gilt für Mac und Windows; die Windows-App ist eine Beta, die iPhone-Tastatur kostenlos.**",
    quickAnswerTop: {
      de: {
        question: "Funktioniert SpeakUp ohne Internet?",
        answer: "Beim Diktieren laut Hersteller ja: Verarbeitet wird auf Ihrem eigenen Mac, PC oder iPhone. Verbindungen gibt es dennoch für Modell-Download, Updates, Lizenzprüfung und Nutzungssignale.",
        bullets: [
          "Mac: macOS 14.6 oder neuer auf Apple Silicon; für Macs mit 8 GB gibt es einen Low-Memory-Modus.",
          "Windows (Beta): Windows 10 oder 11, 64 Bit, ohne Grafikkarte.",
          "Preis: einmalig 29 € für Mac und Windows; iPhone kostenlos.",
          "Test: 14 Tage am Mac, 42 Tage für die Windows-Beta."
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
        label: "Bevor Sie SpeakUp installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist SpeakUp?",
        anchor: "what-is-speakup"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "SpeakUp einrichten",
        anchor: "setup"
      },
      {
        label: "Lokale Modelle",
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
        label: "Daten und Datenschutz",
        anchor: "privacy"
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
            text: "SpeakUp ist eine Diktier-App für Mac und Windows und eine iPhone-Tastatur, die mit Sprachmodellen auf dem Gerät schreibt, was Sie sagen."
          },
          {
            type: "plain-terms",
            text: "Kurzbefehl drücken, sprechen, erneut drücken, und der Text steht an der Cursorposition; am iPhone tippen Sie auf eine Mikrofontaste."
          }
        ],
        items: [
          "Neueste Versionen: Mac 1.0.36 (25. Dezember 2026), Windows 1.0.9 Beta (Dezember 2026), iPhone 1.2.1 (12. Oktober 2026).",
          "Modelle: Whisper am Mac, ein NVIDIA-Sprachmodell unter Windows, Parakeet am iPhone.",
          "Sprachen: am Mac Englisch, Deutsch, Türkisch und über 30 weitere; unter Windows 25, davon 7 mit guten Ergebnissen; am iPhone neun.",
          "Kosten: geschlossener Quellcode; einmalig 29 € für Mac und Windows, iPhone kostenlos.",
          "Anbieter: Einzelunternehmen in Berlin."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat SpeakUp nicht praktisch getestet. Diese Rezension stützt sich auf die Seiten des Herstellers und den App-Store-Eintrag."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie SpeakUp installieren",
        content: "**Lesen Sie die Liste der Netzverbindungen, bevor Sie die App für Vertrauliches nutzen.**",
        items: [
          "Lizenzprüfung: Bei der Aktivierung gehen Schlüssel und Rechnername, am Mac oft mit Ihrem Vornamen, an den SpeakUp-Server und weiter an den Zahlungsanbieter Creem ([Datenschutzerklärung](https://getspeakup.app/privacy)).",
          "Sprachdemo: Die Demo auf der Website schickt Audio zur Transkription an Cloudflare; das ist von den Apps getrennt.",
          "Nutzungssignale: Die Apps senden anonyme Ereigniszähler ohne Audio, Text oder Geräte-ID; laut [Datenschutzerklärung](https://getspeakup.app/privacy) lassen sie sich derzeit nicht abschalten.",
          "Genauigkeit: Laut [Nutzungsbedingungen](https://getspeakup.app/terms) kann die Transkription Fehler enthalten. Prüfen Sie den Text, bevor Sie sich darauf verlassen, besonders bei medizinischen, rechtlichen oder finanziellen Inhalten.",
          "Alternativen: [Handy](/de/power-local-llm/handy-review) für Open Source, [VoiceInk](/de/power-local-llm/voiceink-review) als Mac-App unter GPL."
        ]
      },
      overview: {
        id: "what-is-speakup",
        title: "Was ist SpeakUp?",
        content: [
          "**SpeakUp führt die Spracherkennung lokal aus und fügt das Ergebnis in das aktive Textfeld auf Ihrem Rechner ein.** Die Versionshinweise beschreiben eine Wortliste mit bis zu 500 Einträgen für Namen und Fachbegriffe, die auf dem Mac bleibt.",
          "Die iPhone-App SpeakUp Dictation bringt eine eigene Tastatur mit Mikrofontaste mit. Laut Hersteller transkribiert sie, statt Gesagtes umzuschreiben.",
          "Die Windows-App (Beta) arbeitet ähnlich: rechte Strg-Taste doppelt tippen, sprechen, erneut doppelt tippen. Sie läuft auf dem Prozessor, ohne Grafikkarte."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        itemHeadings: true,
        content: [
          "**SpeakUp für Mac und Windows wird von der Website des Herstellers geladen, die iPhone-App aus dem App Store.**"
        ],
        columns: [
          "Punkt",
          "Angaben"
        ],
        rows: [
          {
            Punkt: "Website",
            Angaben: "[getspeakup.app/de](https://getspeakup.app/de/)"
          },
          {
            Punkt: "Windows-Beta",
            Angaben: "[getspeakup.app/de/windows](https://getspeakup.app/de/windows/)"
          },
          {
            Punkt: "iPhone",
            Angaben: "[SpeakUp Dictation im App Store](https://apps.apple.com/de/app/speakup-dictation/id6761625487), kostenlos"
          },
          {
            Punkt: "Preis (Mac und Windows)",
            Angaben: "einmalig 29 €, kein Abo; eine Lizenz für beide, auf bis zu 2 Geräten"
          },
          {
            Punkt: "Testphase",
            Angaben: "14 Tage am Mac, 42 Tage für die Windows-Beta, ohne Kreditkarte"
          },
          {
            Punkt: "Erstattung",
            Angaben: "Die Startseite nennt 30 Tage Geld-zurück-Garantie"
          },
          {
            Punkt: "Datenschutz",
            Angaben: "[getspeakup.app/privacy](https://getspeakup.app/privacy)"
          }
        ],
        note: "Preise in Euro; die Umsatzsteuer hängt von Ihrem Land ab."
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        content: [
          "**SpeakUp braucht einen Mac mit Apple Silicon oder einen 64-Bit-Windows-PC; die iPhone-App läuft auf dem Telefon selbst.**"
        ],
        items: [
          "Mac: macOS 14.6 oder neuer auf Apple Silicon (M1 oder neuer); Low-Memory-Modus für 8 GB.",
          "Windows: Windows 10 oder 11, 64 Bit, Intel- oder AMD-Prozessor, Mikrofon und etwa 1 GB Arbeitsspeicher bei geladenem Modell; keine Grafikkarte. ARM-PCs hat der [Hersteller](https://getspeakup.app/de/windows/) nicht getestet.",
          "iPhone: laut [App Store](https://apps.apple.com/app/speakup-dictation/id6761625487) ab iOS 18.0; die iPhone-Seite des Herstellers nennt noch iOS 17.",
          "Downloads: etwa 670 MB für das Windows-Modell (plus 11 MB Installer) und etwa 630 MB für das iPhone-Modell."
        ]
      },
      setup: {
        id: "setup",
        title: "SpeakUp einrichten",
        content: [
          "**Laden Sie nur von [getspeakup.app](https://getspeakup.app/de/) oder aus dem App Store; die Schritte folgen den Seiten des Herstellers.**"
        ],
        numberedItems: [
          "Die Mac-App von [getspeakup.app](https://getspeakup.app/de/), die Windows-Beta von der [Windows-Seite](https://getspeakup.app/de/windows/) oder die iPhone-App aus dem [App Store](https://apps.apple.com/app/speakup-dictation/id6761625487) laden.",
          "Unter Windows können Edge oder SmartScreen vor einem neuen Herausgeber warnen. Laut Hersteller ist der Installer signiert und man wählt „Behalten“, dann „Weitere Informationen“ und „Trotzdem ausführen“; tun Sie das nur bei einer Datei von getspeakup.app.",
          "Beim ersten Start das Sprachmodell laden lassen.",
          "Mac: Bedienungshilfen erlauben, damit Text in Apps geschrieben werden kann. iPhone: Tastatur hinzufügen und vollen Zugriff erlauben.",
          "Mac: Kurzbefehl unter Settings → Shortcuts ändern. Windows: Standard ist ein Doppeltipp auf die rechte Strg-Taste.",
          "Namen und Fachwörter in die eigene Wortliste eintragen (am Mac: Settings → Lexicons)."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle",
        content: [
          "**SpeakUp lädt eigene Sprachmodelle und führt sie auf Ihrem Gerät aus.**"
        ],
        items: [
          "Mac: Whisper (whisper.cpp) auf Apple-GPU und Neural Engine.",
          "Windows: ein NVIDIA-Sprachmodell auf dem Prozessor; ein zweiter Modus „Accurate“ ist als bald verfügbar angekündigt.",
          "iPhone: Parakeet Ultra, eine nachtrainierte Fassung von NVIDIAs Parakeet TDT v3, auf der Neural Engine.",
          "Laut Hersteller schreiben die Apps, was Sie gesagt haben, und formulieren es nicht mit KI um."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Diese Funktionen stammen von den Seiten und Versionshinweisen des Herstellers.**"
        ],
        items: [
          "**Diktat per Kürzel.** Einmal drücken zum Aufnehmen, erneut zum Einfügen; das Kürzel ist änderbar.",
          "**Sprachen.** Beworben wird die automatische Erkennung der Sprache.",
          "**Wortliste.** Eigene Schreibweisen für Namen und Begriffe, Import und Export als Textdatei.",
          "**Zwischenablage.** Seit 1.0.34 bleibt Kopiertes nach einem Diktat erhalten.",
          "**Verlorenes Ziel.** Ist die Ziel-App geschlossen, wartet der Text in der Zwischenablage, statt woanders zu landen.",
          "**iPhone-Tastatur.** Volle Tastatur mit Mikrofontaste; das Modell ist etwa 630 MB groß.",
          "**Windows (Beta).** Doppeltipp auf die rechte Strg-Taste in fast jeder App; bis zu 2 Minuten pro Aufnahme."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**E-Mails und Dokumente.** Einfügemarke in ein Textfeld setzen, Kurzbefehl drücken, sprechen.",
          "**Namen und Fachwörter.** Am Mac etwa einen Kunden- oder Straßennamen über „Add New Word“ eintragen, damit er in Ihrer Schreibweise erscheint.",
          "**Nachrichten am iPhone.** Zur SpeakUp-Tastatur wechseln, Mikrofon antippen und sprechen.",
          "**Sprachwechsel.** Einfach sprechen; die Mac- und Windows-App erkennen die Sprache selbst."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Fehlende Bedienungshilfen-Berechtigung am Mac.** Der Text wartet dann in der Zwischenablage; ⌘V drücken und die Berechtigung erteilen.",
          "**Den Kurzbefehl in einer als Administrator gestarteten Windows-App nutzen.** SpeakUp sieht ihn dort nicht.",
          "**Rumänisch und Englisch in einer Windows-Aufnahme mischen.** Laut [Hersteller](https://getspeakup.app/de/windows/) können Wörter in kyrillischer Schrift erscheinen; getrennt aufnehmen.",
          "**Neben einer sprechenden Person diktieren.** Unter Windows können deren Wörter im Text landen.",
          "**Am iPhone über 60 Sekunden hinaus reden.** Erneut auf das Mikrofon tippen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Daten und Datenschutz",
        content: [
          "**Laut Datenschutzerklärung bleibt Audio auf dem Gerät und wird nach der Verarbeitung verworfen; die Mac-App speichert kein Transkript.**",
          "Die Mac-App verbindet sich für den einmaligen Modell-Download (von getspeakup.app, ersatzweise Hugging Face), abschaltbare Update-Prüfungen, Lizenzprüfung und Nutzungssignale. Die Windows-App verbindet sich ähnlich und führt ein Diagnoseprotokoll ohne diktierten Text, das den Namen der Ziel-App enthält und nur gesendet wird, wenn Sie es senden; freiwillige Feedback-Nachrichten werden mit einem KI-Dienst zusammengefasst und bei Cloudflare gespeichert. Am iPhone enthält ein Diagnoseprotokoll auf dem Gerät die ersten 50 Zeichen jedes Diktats des laufenden Tages und nach automatischer Bereinigung oder Wortlisten-Korrektur auch den Text vor und nach der Änderung. Laut [Erklärung](https://getspeakup.app/privacy) wird es nie übertragen, kann aber Teil eines iPhone-Backups sein."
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
            App: "[Superwhisper](/de/power-local-llm/superwhisper-review)",
            Plattformen: "Mac, Windows, Linux, iOS, Android",
            "Preis / Lizenz": "Freemium / proprietär",
            "Wichtigster Unterschied": "Lokale und Cloud-Modelle; mehr Plattformen"
          },
          {
            App: "[VoiceInk](/de/power-local-llm/voiceink-review)",
            Plattformen: "Mac",
            "Preis / Lizenz": "Kostenpflichtig / GPL-3.0",
            "Wichtigster Unterschied": "Quellcode unter GPL verfügbar"
          },
          {
            App: "[Handy](/de/power-local-llm/handy-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Kostenlos und quelloffen"
          }
        ],
        note: "Aktuelle Preise bitte auf den Seiten der Anbieter prüfen."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Was passiert nach Ende des Tests?",
            a: "Laut Hersteller nimmt die App nicht mehr auf, bis Sie eine Lizenz kaufen; Ihre Einstellungen bleiben erhalten."
          },
          {
            q: "Formuliert SpeakUp meinen Text mit KI um?",
            a: "Laut Hersteller nein: Die Wortliste korrigiert nur eingetragene Wörter, und nichts schreibt Ihren Text mit KI um."
          },
          {
            q: "Gibt es eine Windows-Version?",
            a: "Ja, seit Dezember 2026 eine [öffentliche Beta](https://getspeakup.app/de/windows/) für Windows 10 und 11. Eine Lizenz gilt für Mac und Windows."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "SpeakUp passt zu allen, die am Mac oder unter Windows einfach auf Tastendruck diktieren wollen, mit Audio auf dem Gerät, einmaliger Zahlung und kostenloser iPhone-Tastatur. Dagegen stehen geschlossener Quellcode, eine Windows-App im Beta-Stadium, noch keine Android-App (angekündigt) und nicht abschaltbare Nutzungssignale. Wenn gar keine ausgehende Verbindung erlaubt ist, prüfen Sie das vorher mit einem Netzwerkmonitor."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[SpeakUp Startseite](https://getspeakup.app/de/): Funktionen, Preis und Anforderungen, gelesen am 1. Januar 2027.",
          "[SpeakUp für Windows](https://getspeakup.app/de/windows/): Beta, Anforderungen und Sprachen, gelesen am 1. Januar 2027.",
          "[SpeakUp für iPhone](https://getspeakup.app/de/ios/): iPhone-Modelle und Sprachen, gelesen am 1. Januar 2027.",
          "[SpeakUp Versionshinweise](https://getspeakup.app/releases/): Versionsdaten, gelesen am 1. Januar 2027.",
          "[SpeakUp Datenschutzerklärung](https://getspeakup.app/privacy): Netzverbindungen und Daten, gelesen am 1. Januar 2027.",
          "[SpeakUp Nutzungsbedingungen](https://getspeakup.app/terms): Lizenz und Genauigkeitshinweis, gelesen am 1. Januar 2027.",
          "[SpeakUp Dictation im App Store](https://apps.apple.com/app/speakup-dictation/id6761625487): iOS-Anforderung und Version, gelesen am 1. Januar 2027.",
          "[SpeakUp Impressum](https://getspeakup.app/impressum): Anschrift des Anbieters, gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Superwhisper im Test](/de/power-local-llm/superwhisper-review): Diktat mit lokalen und Cloud-Modellen.",
          "[VoiceInk im Test](/de/power-local-llm/voiceink-review): eine Mac-Diktier-App unter GPL.",
          "[Handy im Test](/de/power-local-llm/handy-review): kostenloses quelloffenes Desktop-Diktat.",
          "[Verzeichnis für lokale KI-Apps](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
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
    title: "Avis SpeakUp : dictée locale sur Mac, Windows et iPhone",
    seoTitle: "Avis SpeakUp : dictée locale sur Mac, Windows et iPhone",
    intro: "SpeakUp est une application de dictée propriétaire pour Mac Apple Silicon et PC Windows (bêta), avec un clavier iPhone gratuit. Selon l’[éditeur](https://getspeakup.app), la voix est transcrite sur l’appareil par des modèles locaux. Les dernières versions sont la 1.0.36 sur Mac (25 décembre 2026), la 1.0.9 bêta sur Windows (décembre 2026) et la 1.2.1 sur iPhone (12 octobre 2026).",
    metaDescription: "SpeakUp transcrit la voix sur Mac, PC Windows (bêta) ou iPhone. Une licence à 29 € pour Mac et Windows, clavier iPhone gratuit, liste de mots.",
    twitterDescription: "SpeakUp transcrit la voix sur Mac, PC Windows (bêta) ou iPhone. Une licence à 29 € pour Mac et Windows, clavier iPhone gratuit, liste de mots.",
    audience: "Utilisateurs Mac, Windows et iPhone qui veulent dicter hors ligne avec leurs noms et termes bien écrits.",
    readTime: "4 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "speakup avis",
    targetKeywords: [
      "speakup avis",
      "speakup dictée",
      "speakup mac",
      "dictée hors ligne mac",
      "dictée whisper locale",
      "speakup clavier iphone",
      "speakup confidentialité"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone"
    ],
    leadAnswerBlock: "**Selon l’éditeur, SpeakUp transforme la voix en texte directement sur votre Mac, votre PC Windows ou votre iPhone, et les applications de bureau acceptent vos noms et votre jargon.** **Une licence à 29 € couvre Mac et Windows ; l’application Windows est en bêta et le clavier iPhone est gratuit.**",
    quickAnswerTop: {
      fr: {
        question: "SpeakUp fonctionne-t-il sans internet ?",
        answer: "Pour la dictée, oui selon l’éditeur : le traitement se fait sur votre propre Mac, PC ou iPhone. L’application se connecte tout de même pour le modèle, les mises à jour, la licence et les signaux d’usage.",
        bullets: [
          "Mac : macOS 14.6 ou plus récent sur Apple Silicon ; un mode mémoire réduite existe pour les Mac 8 Go.",
          "Windows (bêta) : Windows 10 ou 11, 64 bits, sans carte graphique.",
          "Prix : 29 € une fois pour Mac et Windows ; iPhone gratuit.",
          "Essai : 14 jours sur Mac, 42 jours pour la bêta Windows."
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
        label: "Avant d’installer SpeakUp",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que SpeakUp ?",
        anchor: "what-is-speakup"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware-requirements"
      },
      {
        label: "Installer SpeakUp",
        anchor: "setup"
      },
      {
        label: "Modèles locaux",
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
        label: "Données et confidentialité",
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
            text: "SpeakUp est une application de dictée pour Mac et Windows et un clavier iPhone qui écrit ce que vous dites avec des modèles vocaux stockés sur l’appareil."
          },
          {
            type: "plain-terms",
            text: "Appuyez sur un raccourci, parlez, appuyez de nouveau : le texte apparaît au curseur ; sur iPhone, touchez la touche micro."
          }
        ],
        items: [
          "Dernières versions : Mac 1.0.36 (25 décembre 2026), Windows 1.0.9 bêta (décembre 2026), iPhone 1.2.1 (12 octobre 2026).",
          "Modèles : Whisper sur Mac, un modèle vocal NVIDIA sur Windows, Parakeet sur iPhone.",
          "Langues : anglais, allemand, turc et plus de 30 autres sur Mac ; 25 sur Windows, dont 7 qui fonctionnent bien ; neuf sur iPhone.",
          "Coût : code fermé ; 29 € une fois pour Mac et Windows, iPhone gratuit.",
          "Éditeur : un entrepreneur individuel à Berlin."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas essayé SpeakUp en main propre. Cet avis s’appuie sur les pages de l’éditeur et la fiche App Store."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer SpeakUp",
        content: "**Lisez la liste des connexions réseau avant d’y confier un travail confidentiel.**",
        items: [
          "Licence : l’activation envoie la clé et le nom de l’ordinateur, qui sur Mac contient souvent votre prénom, au serveur SpeakUp puis au prestataire de paiement Creem ([politique de confidentialité](https://getspeakup.app/privacy)).",
          "Démo vocale : la démo du site envoie l’audio à Cloudflare pour transcription ; elle est distincte des applications.",
          "Signaux d’usage : les applications envoient des compteurs d’événements anonymes, sans audio, texte ni identifiant d’appareil ; la [politique de confidentialité](https://getspeakup.app/privacy) indique qu’ils ne peuvent pas être désactivés pour l’instant.",
          "Précision : les [conditions](https://getspeakup.app/terms) précisent que la transcription peut contenir des erreurs ; relisez le texte avant de vous y fier, surtout en matière médicale, juridique ou financière.",
          "Alternatives : [Handy](/fr/power-local-llm/handy-review) pour l’open source, [VoiceInk](/fr/power-local-llm/voiceink-review) pour une app Mac sous GPL."
        ]
      },
      overview: {
        id: "what-is-speakup",
        title: "Qu’est-ce que SpeakUp ?",
        content: [
          "**SpeakUp fait la reconnaissance vocale en local et colle le résultat dans le champ de texte actif de votre ordinateur.** Les notes de version décrivent une liste de mots, jusqu’à 500 entrées, pour les noms et le jargon, qui reste sur le Mac.",
          "L’application iPhone, SpeakUp Dictation, ajoute son clavier avec une touche micro. L’éditeur affirme qu’elle transcrit sans reformuler.",
          "L’application Windows (bêta) fonctionne de la même façon : double appui sur la touche Ctrl droite, vous parlez, nouveau double appui. Elle tourne sur le processeur, sans carte graphique."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        itemHeadings: true,
        content: [
          "**Les versions Mac et Windows se téléchargent sur le site de l’éditeur, l’app iPhone depuis l’App Store.**"
        ],
        columns: [
          "Élément",
          "Détails"
        ],
        rows: [
          {
            "Élément": "Site web",
            "Détails": "[getspeakup.app](https://getspeakup.app)"
          },
          {
            "Élément": "Bêta Windows",
            "Détails": "[getspeakup.app/windows](https://getspeakup.app/windows/)"
          },
          {
            "Élément": "iPhone",
            "Détails": "[SpeakUp Dictation sur l’App Store](https://apps.apple.com/fr/app/speakup-dictation/id6761625487), gratuit"
          },
          {
            "Élément": "Prix (Mac et Windows)",
            "Détails": "29 € une fois, sans abonnement ; une licence pour les deux, sur 2 appareils au plus"
          },
          {
            "Élément": "Essai",
            "Détails": "14 jours sur Mac, 42 jours pour la bêta Windows, sans carte"
          },
          {
            "Élément": "Remboursement",
            "Détails": "La page d’accueil annonce 30 jours satisfait ou remboursé"
          },
          {
            "Élément": "Confidentialité",
            "Détails": "[getspeakup.app/privacy](https://getspeakup.app/privacy)"
          }
        ],
        note: "Prix en euros ; la TVA dépend de votre pays."
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle",
        content: [
          "**SpeakUp demande un Mac Apple Silicon ou un PC Windows 64 bits ; l’application iPhone tourne sur le téléphone.**"
        ],
        items: [
          "Mac : macOS 14.6 ou plus sur Apple Silicon (M1 ou plus) ; mode mémoire réduite pour 8 Go.",
          "Windows : Windows 10 ou 11, 64 bits, processeur Intel ou AMD, un micro et environ 1 Go de mémoire modèle chargé ; sans carte graphique. L’[éditeur](https://getspeakup.app/windows/) n’a pas testé les PC ARM.",
          "iPhone : iOS 18.0 ou plus selon l’[App Store](https://apps.apple.com/app/speakup-dictation/id6761625487) ; la page iPhone de l’éditeur indique encore iOS 17.",
          "Téléchargements : environ 670 Mo pour le modèle Windows (plus un installeur de 11 Mo) et 630 Mo environ pour le modèle iPhone."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer SpeakUp",
        content: [
          "**Téléchargez uniquement depuis [getspeakup.app](https://getspeakup.app) ou l’App Store ; les étapes suivent les pages de l’éditeur.**"
        ],
        numberedItems: [
          "Récupérez l’application Mac sur [getspeakup.app](https://getspeakup.app), la bêta Windows sur la [page Windows](https://getspeakup.app/windows/) ou l’application iPhone sur l’[App Store](https://apps.apple.com/app/speakup-dictation/id6761625487).",
          "Sur Windows, Edge ou SmartScreen peuvent signaler un nouvel éditeur. Selon l’éditeur, l’installeur est signé et il faut choisir « Conserver », puis « Informations complémentaires » et « Exécuter quand même » ; ne le faites que pour un fichier venant de getspeakup.app.",
          "Laissez le premier lancement télécharger le modèle vocal.",
          "Mac : autorisez l’Accessibilité pour que le texte soit saisi dans les applis. iPhone : ajoutez le clavier et autorisez l’accès complet.",
          "Mac : changez le raccourci dans Settings → Shortcuts. Windows : par défaut, double appui sur Ctrl droite.",
          "Ajoutez noms et jargon à votre liste de mots (sur Mac : Settings → Lexicons)."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux",
        content: [
          "**SpeakUp télécharge ses propres modèles vocaux et les exécute sur votre appareil.**"
        ],
        items: [
          "Mac : Whisper (whisper.cpp) sur le GPU et le Neural Engine d’Apple.",
          "Windows : un modèle vocal NVIDIA sur le processeur ; un second mode « Accurate » est annoncé.",
          "iPhone : Parakeet Ultra, version réentraînée de Parakeet TDT v3 de NVIDIA, sur le Neural Engine.",
          "Selon l’éditeur, les applications écrivent ce que vous avez dit sans le reformuler par IA."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Ces fonctions viennent des pages et notes de version de l’éditeur.**"
        ],
        items: [
          "**Dictée par raccourci.** Un appui pour enregistrer, un autre pour insérer ; le raccourci se change.",
          "**Langues.** Détection automatique annoncée.",
          "**Liste de mots.** Vos orthographes pour noms et termes, import et export en fichier texte.",
          "**Presse-papiers.** Depuis la 1.0.34, ce que vous aviez copié reste après une dictée.",
          "**Cible perdue.** Si l’app cible est fermée, le texte attend dans le presse-papiers au lieu d’être collé ailleurs.",
          "**Clavier iPhone.** Clavier complet avec touche micro ; modèle d’environ 630 Mo.",
          "**Windows (bêta).** Double appui sur Ctrl droite dans presque toute application ; jusqu’à 2 minutes par enregistrement."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**E-mails et documents.** Placez le curseur dans un champ, appuyez sur le raccourci et parlez.",
          "**Noms et jargon.** Sur Mac, ajoutez un nom de client ou de rue avec « Add New Word » pour qu’il soit écrit à votre façon.",
          "**Messages sur iPhone.** Passez au clavier SpeakUp, touchez le micro et parlez.",
          "**Changer de langue.** Parlez ; les applications Mac et Windows détectent la langue."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Autorisation Accessibilité manquante sur Mac.** Le texte attend alors dans le presse-papiers ; faites ⌘V et accordez l’autorisation.",
          "**Utiliser le raccourci dans une application Windows lancée en administrateur.** SpeakUp ne le voit pas.",
          "**Mélanger roumain et anglais dans un même enregistrement Windows.** Selon l’[éditeur](https://getspeakup.app/windows/), des mots peuvent sortir en cyrillique ; enregistrez séparément.",
          "**Dicter à côté de quelqu’un qui parle.** Sur Windows, ses mots peuvent se glisser dans le texte.",
          "**Dépasser 60 secondes sur iPhone.** Touchez de nouveau le micro."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Données et confidentialité",
        content: [
          "**Selon la politique de confidentialité, l’audio reste sur l’appareil puis est effacé ; l’app Mac ne conserve pas de transcription.**",
          "L’app Mac se connecte pour le téléchargement unique du modèle (getspeakup.app, Hugging Face en secours), des recherches de mise à jour désactivables, la licence et les signaux d’usage. L’app Windows se connecte de manière comparable et tient un journal de diagnostic sans texte dicté, qui contient le nom de l’application cible et n’est envoyé que si vous l’envoyez ; les retours facultatifs sont résumés par un service d’IA et stockés chez Cloudflare. Sur iPhone, un journal de diagnostic garde sur l’appareil les 50 premiers caractères de chaque dictée du jour et, après nettoyage automatique ou correction par la liste de mots, le texte avant et après la modification. Selon la [politique](https://getspeakup.app/privacy), il n’est jamais transmis, mais il peut figurer dans une sauvegarde de l’iPhone."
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
            Application: "[Superwhisper](/fr/power-local-llm/superwhisper-review)",
            Plateformes: "Mac, Windows, Linux, iOS, Android",
            "Prix / licence": "Freemium / propriétaire",
            "Différence principale": "Modèles locaux et cloud, plus de plateformes"
          },
          {
            Application: "[VoiceInk](/fr/power-local-llm/voiceink-review)",
            Plateformes: "Mac",
            "Prix / licence": "Payant / GPL-3.0",
            "Différence principale": "Code source sous GPL"
          },
          {
            Application: "[Handy](/fr/power-local-llm/handy-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Gratuit et open source"
          }
        ],
        note: "Vérifiez les prix actuels sur le site de chaque éditeur."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Que se passe-t-il à la fin de l’essai ?",
            a: "Selon l’éditeur, l’application n’enregistre plus tant que vous n’achetez pas de licence ; vos réglages sont conservés."
          },
          {
            q: "SpeakUp réécrit-il mon texte avec une IA ?",
            a: "Non, selon l’éditeur : la liste de mots ne corrige que les mots inscrits et rien ne réécrit votre texte par IA."
          },
          {
            q: "Existe-t-il une version Windows ?",
            a: "Oui, une [bêta publique](https://getspeakup.app/windows/) pour Windows 10 et 11 depuis décembre 2026. Une licence fonctionne sur Mac et Windows."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "SpeakUp convient à qui veut dicter simplement sur Mac ou Windows, l’audio restant sur l’appareil, pour un paiement unique, avec un clavier iPhone gratuit. En face : code fermé, application Windows encore en bêta, pas encore d’app Android (annoncée) et signaux d’usage impossibles à couper. Si aucune connexion sortante n’est tolérée, vérifiez avec un moniteur réseau avant de vous y fier."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Page d’accueil SpeakUp](https://getspeakup.app) : fonctions, prix et configuration, consulté le 1er janvier 2027.",
          "[SpeakUp pour Windows](https://getspeakup.app/windows/) : bêta, configuration et langues, consulté le 1er janvier 2027.",
          "[SpeakUp pour iPhone](https://getspeakup.app/ios/) : modèles et langues iPhone, consulté le 1er janvier 2027.",
          "[Notes de version SpeakUp](https://getspeakup.app/releases/) : dates des versions, consulté le 1er janvier 2027.",
          "[Politique de confidentialité SpeakUp](https://getspeakup.app/privacy) : connexions et données, consulté le 1er janvier 2027.",
          "[Conditions SpeakUp](https://getspeakup.app/terms) : licence et avertissement de précision, consulté le 1er janvier 2027.",
          "[SpeakUp Dictation sur l’App Store](https://apps.apple.com/app/speakup-dictation/id6761625487) : version iOS requise, consulté le 1er janvier 2027.",
          "[Mentions légales SpeakUp](https://getspeakup.app/impressum) : adresse de l’éditeur, consulté le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis Superwhisper](/fr/power-local-llm/superwhisper-review) : dictée avec modèles locaux et cloud.",
          "[Avis VoiceInk](/fr/power-local-llm/voiceink-review) : une app Mac de dictée sous GPL.",
          "[Avis Handy](/fr/power-local-llm/handy-review) : dictée de bureau gratuite et open source.",
          "[Annuaire des applis d’IA locale](/fr/directory) : le catalogue complet des outils d’IA locale."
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
    title: "Reseña de SpeakUp: dictado local en Mac, Windows y iPhone",
    seoTitle: "Reseña de SpeakUp: dictado local en Mac, Windows y iPhone",
    intro: "SpeakUp es una app de dictado de código cerrado para Mac con Apple Silicon y PC con Windows (beta), con un teclado gratuito para iPhone. Según el [fabricante](https://getspeakup.app), la voz se transcribe en el dispositivo con modelos locales. Las versiones más recientes son Mac 1.0.36 (25 de diciembre de 2026), Windows 1.0.9 beta (diciembre de 2026) e iPhone 1.2.1 (12 de octubre de 2026).",
    metaDescription: "SpeakUp convierte voz en texto en Mac, PC Windows (beta) o iPhone. Una licencia de 29 € para Mac y Windows, teclado iPhone gratis y palabras propias.",
    twitterDescription: "SpeakUp convierte voz en texto en Mac, PC Windows (beta) o iPhone. Una licencia de 29 € para Mac y Windows, teclado iPhone gratis y palabras propias.",
    audience: "Usuarios de Mac, Windows y iPhone que quieren dictar sin conexión con sus nombres y términos bien escritos.",
    readTime: "4 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "speakup análisis",
    targetKeywords: [
      "speakup análisis",
      "speakup dictado",
      "speakup mac",
      "dictado sin conexión mac",
      "dictado whisper local",
      "speakup teclado iphone",
      "speakup privacidad"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone"
    ],
    leadAnswerBlock: "**Según el fabricante, SpeakUp convierte la voz en texto en tu propio Mac, PC con Windows o iPhone, y las apps de escritorio admiten tus nombres y tu jerga.** **Una licencia de 29 € cubre Mac y Windows; la app de Windows es una beta y el teclado de iPhone es gratis.**",
    quickAnswerTop: {
      es: {
        question: "¿Funciona SpeakUp sin internet?",
        answer: "Para dictar, sí según el fabricante: la voz se procesa en tu propio Mac, PC o iPhone. La app sí se conecta para descargar el modelo, actualizar, comprobar la licencia y enviar señales de uso.",
        bullets: [
          "Mac: macOS 14.6 o posterior en Apple Silicon; hay un modo de poca memoria para Mac de 8 GB.",
          "Windows (beta): Windows 10 u 11 de 64 bits, sin tarjeta gráfica.",
          "Precio: 29 € una vez para Mac y Windows; iPhone gratis.",
          "Prueba: 14 días en Mac, 42 días en la beta de Windows."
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
        label: "Antes de instalar SpeakUp",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es SpeakUp?",
        anchor: "what-is-speakup"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Cómo configurar SpeakUp",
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
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Datos y privacidad",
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
            text: "SpeakUp es una app de dictado para Mac y Windows y un teclado para iPhone que escribe lo que dices con modelos de voz guardados en el dispositivo."
          },
          {
            type: "plain-terms",
            text: "Pulsas un atajo, hablas, lo pulsas de nuevo y el texto aparece en el cursor; en el iPhone tocas la tecla del micrófono."
          }
        ],
        items: [
          "Versiones recientes: Mac 1.0.36 (25 de diciembre de 2026), Windows 1.0.9 beta (diciembre de 2026), iPhone 1.2.1 (12 de octubre de 2026).",
          "Modelos: Whisper en Mac, un modelo de voz de NVIDIA en Windows, Parakeet en iPhone.",
          "Idiomas: inglés, alemán, turco y más de 30 otros en Mac; 25 en Windows, 7 de ellos con buen resultado; nueve en iPhone.",
          "Coste: código cerrado; 29 € una vez para Mac y Windows, iPhone gratis.",
          "Fabricante: un empresario individual en Berlín."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado SpeakUp de primera mano. Esta reseña se basa en las páginas del fabricante y la ficha del App Store."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar SpeakUp",
        content: "**Lee la lista de conexiones de red antes de usarla para trabajo confidencial.**",
        items: [
          "Licencia: la activación envía la clave y el nombre del equipo, que en Mac suele incluir tu nombre de pila, al servidor de SpeakUp y después al proveedor de pagos Creem ([política de privacidad](https://getspeakup.app/privacy)).",
          "Demo de voz: la demostración de la web envía audio a Cloudflare para transcribirlo; es distinta de las apps.",
          "Señales de uso: las apps envían recuentos anónimos de eventos, sin audio, texto ni identificador de dispositivo; la [política de privacidad](https://getspeakup.app/privacy) dice que por ahora no se pueden desactivar.",
          "Precisión: los [términos](https://getspeakup.app/terms) indican que la transcripción puede contener errores; revisa el texto antes de confiar en él, sobre todo en asuntos médicos, legales o financieros.",
          "Alternativas: [Handy](/es/power-local-llm/handy-review) si quieres código abierto, [VoiceInk](/es/power-local-llm/voiceink-review) como app de Mac bajo GPL."
        ]
      },
      overview: {
        id: "what-is-speakup",
        title: "¿Qué es SpeakUp?",
        content: [
          "**SpeakUp hace el reconocimiento de voz en local y pega el resultado en el campo de texto activo de tu ordenador.** Las notas de versión describen una lista de hasta 500 palabras para nombres y jerga, que se queda en el Mac.",
          "La app de iPhone, SpeakUp Dictation, añade su propio teclado con tecla de micrófono. El fabricante dice que transcribe sin reescribir.",
          "La app de Windows (beta) funciona igual: doble toque en la tecla Ctrl derecha, hablas y vuelves a tocar dos veces. Se ejecuta en el procesador, sin tarjeta gráfica."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        itemHeadings: true,
        content: [
          "**Las versiones de Mac y Windows se descargan desde la web del fabricante y la de iPhone desde App Store.**"
        ],
        columns: [
          "Elemento",
          "Detalles"
        ],
        rows: [
          {
            Elemento: "Web",
            Detalles: "[getspeakup.app](https://getspeakup.app)"
          },
          {
            Elemento: "Beta de Windows",
            Detalles: "[getspeakup.app/windows](https://getspeakup.app/windows/)"
          },
          {
            Elemento: "iPhone",
            Detalles: "[SpeakUp Dictation en App Store](https://apps.apple.com/es/app/speakup-dictation/id6761625487), gratis"
          },
          {
            Elemento: "Precio (Mac y Windows)",
            Detalles: "29 € una vez, sin suscripción; una licencia para ambos, en hasta 2 equipos"
          },
          {
            Elemento: "Prueba",
            Detalles: "14 días en Mac, 42 días en la beta de Windows, sin tarjeta"
          },
          {
            Elemento: "Reembolso",
            Detalles: "La portada anuncia garantía de devolución de 30 días"
          },
          {
            Elemento: "Privacidad",
            Detalles: "[getspeakup.app/privacy](https://getspeakup.app/privacy)"
          }
        ],
        note: "Precios en euros; el IVA depende de tu país."
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**SpeakUp necesita un Mac con Apple Silicon o un PC con Windows de 64 bits; la app de iPhone funciona en el propio teléfono.**"
        ],
        items: [
          "Mac: macOS 14.6 o posterior en Apple Silicon (M1 o posterior); modo de poca memoria para 8 GB.",
          "Windows: Windows 10 u 11 de 64 bits, procesador Intel o AMD, micrófono y cerca de 1 GB de memoria con el modelo cargado; sin tarjeta gráfica. El [fabricante](https://getspeakup.app/windows/) no ha probado PC ARM.",
          "iPhone: iOS 18.0 o posterior según el [App Store](https://apps.apple.com/app/speakup-dictation/id6761625487); la página de iPhone del fabricante aún dice iOS 17.",
          "Descargas: unos 670 MB del modelo de Windows (más un instalador de 11 MB) y unos 630 MB del modelo de iPhone."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo configurar SpeakUp",
        content: [
          "**Descarga solo desde [getspeakup.app](https://getspeakup.app) o el App Store; los pasos siguen las páginas del fabricante.**"
        ],
        numberedItems: [
          "Obtén la app de Mac en [getspeakup.app](https://getspeakup.app), la beta de Windows en la [página de Windows](https://getspeakup.app/windows/) o la app de iPhone en el [App Store](https://apps.apple.com/app/speakup-dictation/id6761625487).",
          "En Windows, Edge o SmartScreen pueden avisar de un editor nuevo. Según el fabricante, el instalador está firmado y hay que elegir «Conservar», luego «Más información» y «Ejecutar de todas formas»; hazlo solo con un archivo bajado de getspeakup.app.",
          "Deja que el primer arranque descargue el modelo de voz.",
          "Mac: permite Accesibilidad para que el texto se escriba en las apps. iPhone: añade el teclado y permite el acceso completo.",
          "Mac: cambia el atajo en Settings → Shortcuts. Windows: por defecto es un doble toque en Ctrl derecha.",
          "Añade nombres y jerga a tu lista de palabras (en Mac: Settings → Lexicons)."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales",
        content: [
          "**SpeakUp descarga sus propios modelos de voz y los ejecuta en tu dispositivo.**"
        ],
        items: [
          "Mac: Whisper (whisper.cpp) en la GPU y el Neural Engine de Apple.",
          "Windows: un modelo de voz de NVIDIA en el procesador; se anuncia un segundo modo «Accurate».",
          "iPhone: Parakeet Ultra, versión reentrenada de Parakeet TDT v3 de NVIDIA, en el Neural Engine.",
          "Según el fabricante, las apps escriben lo que dijiste y no lo reescriben con IA."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**Estas funciones proceden de las páginas y notas de versión del fabricante.**"
        ],
        items: [
          "**Dictado con atajo.** Una pulsación graba y otra inserta el texto; el atajo se puede cambiar.",
          "**Idiomas.** Anuncia detección automática.",
          "**Lista de palabras.** Tus grafías para nombres y términos, con importación y exportación en texto.",
          "**Portapapeles.** Desde la 1.0.34 lo que habías copiado se conserva tras dictar.",
          "**Destino perdido.** Si la app de destino se cerró, el texto espera en el portapapeles en lugar de pegarse en otro sitio.",
          "**Teclado de iPhone.** Teclado completo con micrófono; modelo de unos 630 MB.",
          "**Windows (beta).** Doble toque en Ctrl derecha en casi cualquier app; hasta 2 minutos por grabación."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Correos y documentos.** Pon el cursor en un campo, pulsa el atajo y habla.",
          "**Nombres y jerga.** En Mac, añade un nombre de cliente o de calle con «Add New Word» para que se escriba a tu manera.",
          "**Mensajes en iPhone.** Cambia al teclado SpeakUp, toca el micrófono y habla.",
          "**Cambiar de idioma.** Habla; las apps de Mac y Windows detectan el idioma."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Falta el permiso de Accesibilidad en Mac.** El texto queda en el portapapeles; pulsa ⌘V y concede el permiso.",
          "**Usar el atajo en una app de Windows ejecutada como administrador.** SpeakUp no lo detecta ahí.",
          "**Mezclar rumano e inglés en una grabación de Windows.** Según el [fabricante](https://getspeakup.app/windows/), algunas palabras pueden salir en cirílico; graba por separado.",
          "**Dictar junto a alguien que habla.** En Windows sus palabras pueden colarse en el texto.",
          "**Pasar de 60 segundos en iPhone.** Vuelve a tocar el micrófono."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datos y privacidad",
        content: [
          "**Según la política de privacidad, el audio no sale del dispositivo y se descarta tras procesarlo; la app de Mac no guarda transcripciones.**",
          "La app de Mac se conecta para la descarga única del modelo (de getspeakup.app, con Hugging Face como alternativa), la búsqueda de actualizaciones que puedes desactivar, la licencia y las señales de uso. La app de Windows se conecta de forma parecida y guarda un registro de diagnóstico sin texto dictado, que incluye el nombre de la app de destino y solo se envía si tú lo envías; los comentarios voluntarios se resumen con un servicio de IA y se almacenan en Cloudflare. En iPhone, un registro en el dispositivo guarda los primeros 50 caracteres de cada dictado del día y, tras la limpieza automática o las correcciones de la lista de palabras, el texto antes y después del cambio. Según la [política](https://getspeakup.app/privacy) nunca se transmite, pero puede formar parte de una copia de seguridad del iPhone."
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
            App: "[Superwhisper](/es/power-local-llm/superwhisper-review)",
            Plataformas: "Mac, Windows, Linux, iOS, Android",
            "Precio / licencia": "Freemium / propietario",
            "Diferencia principal": "Modelos locales y en la nube; más plataformas"
          },
          {
            App: "[VoiceInk](/es/power-local-llm/voiceink-review)",
            Plataformas: "Mac",
            "Precio / licencia": "De pago / GPL-3.0",
            "Diferencia principal": "Código fuente bajo GPL"
          },
          {
            App: "[Handy](/es/power-local-llm/handy-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Gratis y de código abierto"
          }
        ],
        note: "Consulta los precios actuales en la web de cada fabricante."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Qué pasa al terminar la prueba?",
            a: "Según el fabricante, la app deja de grabar hasta que compres una licencia; se conservan tus ajustes."
          },
          {
            q: "¿SpeakUp reescribe mi texto con IA?",
            a: "No, según el fabricante: la lista de palabras solo corrige las palabras añadidas y nada reescribe tu texto con IA."
          },
          {
            q: "¿Hay versión para Windows?",
            a: "Sí, una [beta pública](https://getspeakup.app/windows/) para Windows 10 y 11 desde diciembre de 2026. Una licencia sirve para Mac y Windows."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "SpeakUp encaja con quien quiere dictar de forma sencilla en Mac o Windows, con el audio en el dispositivo y un pago único, más un teclado gratis para iPhone. En contra: código cerrado, app de Windows aún en beta, sin app de Android todavía (anunciada) y señales de uso que no se pueden apagar. Si no se admite ninguna conexión saliente, compruébalo con un monitor de red antes de confiar en ella."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Página principal de SpeakUp](https://getspeakup.app): funciones, precio y requisitos, consultado el 1 de enero de 2027.",
          "[SpeakUp para Windows](https://getspeakup.app/windows/): beta, requisitos e idiomas, consultado el 1 de enero de 2027.",
          "[SpeakUp para iPhone](https://getspeakup.app/ios/): modelos e idiomas en iPhone, consultado el 1 de enero de 2027.",
          "[Notas de versión de SpeakUp](https://getspeakup.app/releases/): fechas de versiones, consultado el 1 de enero de 2027.",
          "[Política de privacidad de SpeakUp](https://getspeakup.app/privacy): conexiones y datos, consultado el 1 de enero de 2027.",
          "[Términos de SpeakUp](https://getspeakup.app/terms): licencia y aviso de precisión, consultado el 1 de enero de 2027.",
          "[SpeakUp Dictation en el App Store](https://apps.apple.com/app/speakup-dictation/id6761625487): requisito de iOS y versión, consultado el 1 de enero de 2027.",
          "[Aviso legal de SpeakUp](https://getspeakup.app/impressum): dirección del fabricante, consultado el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de Superwhisper](/es/power-local-llm/superwhisper-review): dictado con modelos locales y en la nube.",
          "[Análisis de VoiceInk](/es/power-local-llm/voiceink-review): app de dictado para Mac bajo GPL.",
          "[Análisis de Handy](/es/power-local-llm/handy-review): dictado de escritorio gratuito y abierto.",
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
    title: "Análise do SpeakUp: ditado local no Mac, Windows e iPhone",
    seoTitle: "Análise do SpeakUp: ditado local no Mac, Windows e iPhone",
    intro: "O SpeakUp é um app de ditado de código fechado para Macs com Apple Silicon e PCs com Windows (beta), com um teclado gratuito para iPhone. Segundo o [desenvolvedor](https://getspeakup.app), a fala é transcrita no aparelho com modelos locais. As versões mais recentes são Mac 1.0.36 (25 de dezembro de 2026), Windows 1.0.9 beta (dezembro de 2026) e iPhone 1.2.1 (12 de outubro de 2026).",
    metaDescription: "O SpeakUp transforma fala em texto no Mac, PC Windows (beta) ou iPhone. Uma licença de 29 € para Mac e Windows, teclado grátis no iPhone e palavras suas.",
    twitterDescription: "O SpeakUp transforma fala em texto no Mac, PC Windows (beta) ou iPhone. Uma licença de 29 € para Mac e Windows, teclado grátis no iPhone e palavras suas.",
    audience: "Usuários de Mac, Windows e iPhone que querem ditar offline com seus nomes e termos escritos corretamente.",
    readTime: "4 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "speakup análise",
    targetKeywords: [
      "speakup análise",
      "speakup ditado",
      "speakup mac",
      "ditado offline mac",
      "ditado whisper local",
      "speakup teclado iphone",
      "speakup privacidade"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone"
    ],
    leadAnswerBlock: "**Segundo o desenvolvedor, o SpeakUp transforma a fala em texto no seu próprio Mac, PC com Windows ou iPhone, e os apps de computador aceitam seus nomes e jargões.** **Uma licença de 29 € vale para Mac e Windows; o app para Windows é beta e o teclado do iPhone é grátis.**",
    quickAnswerTop: {
      pt: {
        question: "O SpeakUp funciona sem internet?",
        answer: "Para ditar, sim, segundo o desenvolvedor: a fala é processada no seu próprio Mac, PC ou iPhone. O app ainda se conecta para baixar o modelo, atualizar, verificar a licença e enviar sinais de uso.",
        bullets: [
          "Mac: macOS 14.6 ou superior em Apple Silicon; há um modo de pouca memória para Macs de 8 GB.",
          "Windows (beta): Windows 10 ou 11 de 64 bits, sem placa de vídeo.",
          "Preço: 29 € uma vez para Mac e Windows; iPhone grátis.",
          "Teste: 14 dias no Mac, 42 dias na beta do Windows."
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
        label: "Antes de instalar o SpeakUp",
        anchor: "before-you-install"
      },
      {
        label: "O que é o SpeakUp?",
        anchor: "what-is-speakup"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Como configurar o SpeakUp",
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
        label: "Dados e privacidade",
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
            text: "O SpeakUp é um app de ditado para Mac e Windows e um teclado para iPhone que escreve o que você diz com modelos de voz guardados no aparelho."
          },
          {
            type: "plain-terms",
            text: "Aperte um atalho, fale, aperte de novo e o texto aparece onde está o cursor; no iPhone, toque na tecla do microfone."
          }
        ],
        items: [
          "Versões recentes: Mac 1.0.36 (25 de dezembro de 2026), Windows 1.0.9 beta (dezembro de 2026), iPhone 1.2.1 (12 de outubro de 2026).",
          "Modelos: Whisper no Mac, um modelo de voz da NVIDIA no Windows, Parakeet no iPhone.",
          "Idiomas: inglês, alemão, turco e mais de 30 outros no Mac; 25 no Windows, 7 deles com bom resultado; nove no iPhone.",
          "Custo: código fechado; 29 € uma vez para Mac e Windows, iPhone grátis.",
          "Desenvolvedor: empresário individual em Berlim."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não fez teste prático do SpeakUp. Esta análise se baseia nas páginas do desenvolvedor e na ficha da App Store."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o SpeakUp",
        content: "**Leia a lista de conexões de rede antes de usar o app em trabalho confidencial.**",
        items: [
          "Licença: a ativação envia a chave e o nome do computador, que no Mac costuma incluir seu primeiro nome, ao servidor do SpeakUp e depois ao provedor de pagamentos Creem ([política de privacidade](https://getspeakup.app/privacy)).",
          "Demo de voz: a demonstração do site envia áudio à Cloudflare para transcrição; ela é separada dos apps.",
          "Sinais de uso: os apps enviam contagens anônimas de eventos, sem áudio, texto ou ID do aparelho; a [política de privacidade](https://getspeakup.app/privacy) diz que por enquanto não dá para desativá-las.",
          "Precisão: os [termos](https://getspeakup.app/terms) dizem que a transcrição pode conter erros; revise o texto antes de confiar nele, principalmente em assuntos médicos, jurídicos ou financeiros.",
          "Alternativas: [Handy](/pt/power-local-llm/handy-review) para código aberto, [VoiceInk](/pt/power-local-llm/voiceink-review) como app de Mac sob GPL."
        ]
      },
      overview: {
        id: "what-is-speakup",
        title: "O que é o SpeakUp?",
        content: [
          "**O SpeakUp faz o reconhecimento de fala localmente e cola o resultado no campo de texto ativo do seu computador.** As notas de versão descrevem uma lista de até 500 palavras para nomes e jargões, que fica no Mac.",
          "O app de iPhone, SpeakUp Dictation, traz seu próprio teclado com tecla de microfone. O desenvolvedor diz que ele transcreve sem reescrever.",
          "O app para Windows (beta) funciona do mesmo jeito: toque duas vezes na tecla Ctrl direita, fale e toque duas vezes de novo. Ele roda no processador, sem placa de vídeo."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        itemHeadings: true,
        content: [
          "**As versões para Mac e Windows são baixadas no site do desenvolvedor e a de iPhone na App Store.**"
        ],
        columns: [
          "Item",
          "Detalhes"
        ],
        rows: [
          {
            Item: "Site",
            Detalhes: "[getspeakup.app](https://getspeakup.app)"
          },
          {
            Item: "Beta para Windows",
            Detalhes: "[getspeakup.app/windows](https://getspeakup.app/windows/)"
          },
          {
            Item: "iPhone",
            Detalhes: "[SpeakUp Dictation na App Store](https://apps.apple.com/br/app/speakup-dictation/id6761625487), grátis"
          },
          {
            Item: "Preço (Mac e Windows)",
            Detalhes: "29 € uma vez, sem assinatura; uma licença para os dois, em até 2 aparelhos"
          },
          {
            Item: "Teste",
            Detalhes: "14 dias no Mac, 42 dias na beta do Windows, sem cartão"
          },
          {
            Item: "Reembolso",
            Detalhes: "A página inicial anuncia garantia de devolução em 30 dias"
          },
          {
            Item: "Privacidade",
            Detalhes: "[getspeakup.app/privacy](https://getspeakup.app/privacy)"
          }
        ],
        note: "Preços em euros; os impostos dependem do seu país."
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**O SpeakUp exige um Mac com Apple Silicon ou um PC com Windows de 64 bits; o app de iPhone roda no próprio telefone.**"
        ],
        items: [
          "Mac: macOS 14.6 ou superior em Apple Silicon (M1 ou mais novo); modo de pouca memória para 8 GB.",
          "Windows: Windows 10 ou 11 de 64 bits, processador Intel ou AMD, microfone e cerca de 1 GB de memória com o modelo carregado; sem placa de vídeo. O [desenvolvedor](https://getspeakup.app/windows/) não testou PCs ARM.",
          "iPhone: iOS 18.0 ou superior segundo a [App Store](https://apps.apple.com/app/speakup-dictation/id6761625487); a página do desenvolvedor para iPhone ainda diz iOS 17.",
          "Downloads: cerca de 670 MB do modelo para Windows (mais um instalador de 11 MB) e cerca de 630 MB do modelo para iPhone."
        ]
      },
      setup: {
        id: "setup",
        title: "Como configurar o SpeakUp",
        content: [
          "**Baixe apenas de [getspeakup.app](https://getspeakup.app) ou da App Store; os passos seguem as páginas do desenvolvedor.**"
        ],
        numberedItems: [
          "Baixe o app para Mac em [getspeakup.app](https://getspeakup.app), a beta para Windows na [página do Windows](https://getspeakup.app/windows/) ou o app para iPhone na [App Store](https://apps.apple.com/app/speakup-dictation/id6761625487).",
          "No Windows, o Edge ou o SmartScreen podem avisar sobre um editor novo. Segundo o desenvolvedor, o instalador é assinado e deve-se escolher “Manter”, depois “Mais informações” e “Executar assim mesmo”; faça isso só com um arquivo vindo de getspeakup.app.",
          "Deixe a primeira execução baixar o modelo de voz.",
          "Mac: libere a Acessibilidade para o texto ser digitado nos apps. iPhone: adicione o teclado e permita o acesso total.",
          "Mac: mude o atalho em Settings → Shortcuts. Windows: o padrão é um toque duplo na tecla Ctrl direita.",
          "Adicione nomes e jargões à sua lista de palavras (no Mac: Settings → Lexicons)."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais",
        content: [
          "**O SpeakUp baixa os próprios modelos de voz e os executa no seu aparelho.**"
        ],
        items: [
          "Mac: Whisper (whisper.cpp) na GPU e no Neural Engine da Apple.",
          "Windows: um modelo de voz da NVIDIA no processador; um segundo modo, “Accurate”, é anunciado para breve.",
          "iPhone: Parakeet Ultra, versão retreinada do Parakeet TDT v3 da NVIDIA, no Neural Engine.",
          "Segundo o desenvolvedor, os apps escrevem o que você disse e não reescrevem com IA."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**Estas funções vêm das páginas e notas de versão do desenvolvedor.**"
        ],
        items: [
          "**Ditado por atalho.** Um toque grava e outro insere o texto; o atalho pode ser mudado.",
          "**Idiomas.** Anuncia detecção automática.",
          "**Lista de palavras.** Suas grafias para nomes e termos, com importação e exportação em texto.",
          "**Área de transferência.** Desde a 1.0.34, o que você tinha copiado permanece após o ditado.",
          "**Destino perdido.** Se o app de destino fechou, o texto espera na área de transferência em vez de ir para outro lugar.",
          "**Teclado do iPhone.** Teclado completo com microfone; modelo de cerca de 630 MB.",
          "**Windows (beta).** Toque duplo na tecla Ctrl direita em quase qualquer app; até 2 minutos por gravação."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**E-mails e documentos.** Coloque o cursor em um campo, aperte o atalho e fale.",
          "**Nomes e jargões.** No Mac, adicione um nome de cliente ou de rua com “Add New Word” para sair do seu jeito.",
          "**Mensagens no iPhone.** Troque para o teclado SpeakUp, toque no microfone e fale.",
          "**Troca de idioma.** Apenas fale; os apps de Mac e Windows detectam o idioma."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Falta a permissão de Acessibilidade no Mac.** O texto fica na área de transferência; aperte ⌘V e conceda a permissão.",
          "**Usar o atalho em um app do Windows aberto como administrador.** O SpeakUp não o enxerga ali.",
          "**Misturar romeno e inglês numa gravação no Windows.** Segundo o [desenvolvedor](https://getspeakup.app/windows/), palavras podem sair em cirílico; grave separado.",
          "**Ditar ao lado de alguém falando.** No Windows, as palavras dessa pessoa podem entrar no texto.",
          "**Passar de 60 segundos no iPhone.** Toque de novo no microfone."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Dados e privacidade",
        content: [
          "**Segundo a política de privacidade, o áudio não sai do aparelho e é descartado após o processamento; o app de Mac não guarda transcrições.**",
          "O app para Mac se conecta para o download único do modelo (de getspeakup.app, com Hugging Face como reserva), verificações de atualização que você pode desligar, licença e sinais de uso. O app para Windows se conecta de forma parecida e mantém um registro de diagnóstico sem texto ditado, que inclui o nome do app de destino e só é enviado se você enviar; comentários opcionais são resumidos por um serviço de IA e armazenados na Cloudflare. No iPhone, um registro no aparelho guarda os primeiros 50 caracteres de cada ditado do dia e, após limpeza automática ou correções da lista de palavras, o texto antes e depois da alteração. Segundo a [política](https://getspeakup.app/privacy), ele nunca é transmitido, mas pode fazer parte de um backup do iPhone."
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
            App: "[Superwhisper](/pt/power-local-llm/superwhisper-review)",
            Plataformas: "Mac, Windows, Linux, iOS, Android",
            "Preço / licença": "Freemium / proprietário",
            "Principal diferença": "Modelos locais e na nuvem; mais plataformas"
          },
          {
            App: "[VoiceInk](/pt/power-local-llm/voiceink-review)",
            Plataformas: "Mac",
            "Preço / licença": "Pago / GPL-3.0",
            "Principal diferença": "Código-fonte sob GPL"
          },
          {
            App: "[Handy](/pt/power-local-llm/handy-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Gratuito e de código aberto"
          }
        ],
        note: "Confira os preços atuais no site de cada desenvolvedor."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O que acontece quando o teste acaba?",
            a: "Segundo o desenvolvedor, o app para de gravar até você comprar uma licença; seus ajustes são mantidos."
          },
          {
            q: "O SpeakUp reescreve meu texto com IA?",
            a: "Não, segundo o desenvolvedor: a lista de palavras só corrige as palavras cadastradas e nada reescreve seu texto com IA."
          },
          {
            q: "Existe versão para Windows?",
            a: "Sim, uma [beta pública](https://getspeakup.app/windows/) para Windows 10 e 11 desde dezembro de 2026. Uma licença vale para Mac e Windows."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O SpeakUp serve a quem quer ditar de forma simples no Mac ou no Windows, com o áudio no aparelho e pagamento único, além de um teclado grátis no iPhone. Do outro lado: código fechado, app para Windows ainda em beta, sem app para Android por enquanto (anunciado) e sinais de uso que não se desligam. Se nenhuma conexão de saída for permitida, confira com um monitor de rede antes de confiar nele."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Página inicial do SpeakUp](https://getspeakup.app): funções, preço e requisitos, consultado em 1º de janeiro de 2027.",
          "[SpeakUp para Windows](https://getspeakup.app/windows/): beta, requisitos e idiomas, consultado em 1º de janeiro de 2027.",
          "[SpeakUp para iPhone](https://getspeakup.app/ios/): modelos e idiomas no iPhone, consultado em 1º de janeiro de 2027.",
          "[Notas de versão do SpeakUp](https://getspeakup.app/releases/): datas das versões, consultado em 1º de janeiro de 2027.",
          "[Política de privacidade do SpeakUp](https://getspeakup.app/privacy): conexões e dados, consultado em 1º de janeiro de 2027.",
          "[Termos do SpeakUp](https://getspeakup.app/terms): licença e aviso de precisão, consultado em 1º de janeiro de 2027.",
          "[SpeakUp Dictation na App Store](https://apps.apple.com/app/speakup-dictation/id6761625487): requisito de iOS e versão, consultado em 1º de janeiro de 2027.",
          "[Aviso legal do SpeakUp](https://getspeakup.app/impressum): endereço do desenvolvedor, consultado em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Superwhisper](/pt/power-local-llm/superwhisper-review): ditado com modelos locais e na nuvem.",
          "[Análise do VoiceInk](/pt/power-local-llm/voiceink-review): app de ditado para Mac sob GPL.",
          "[Análise do Handy](/pt/power-local-llm/handy-review): ditado gratuito e aberto para desktop.",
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
    title: "SpeakUpレビュー：Mac・Windows・iPhone対応",
    seoTitle: "SpeakUpレビュー：Mac・Windows・iPhone対応",
    intro: "SpeakUpは、Apple Silicon搭載MacとWindows PC（ベータ版）向けのソース非公開の音声入力アプリで、無料のiPhoneキーボードもあります。[開発元](https://getspeakup.app)によると、音声は端末内のローカルモデルで文字起こしされます。最新版はMac版1.0.36（2026年12月25日）、Windows版1.0.9ベータ（2026年12月）、iPhone版1.2.1（2026年10月12日）です。",
    metaDescription: "SpeakUpはMac、Windows（ベータ版）、iPhoneの端末内で音声を文字にします。MacとWindows共通の29 €ライセンス、無料のiPhoneキーボード、単語登録に対応。",
    twitterDescription: "SpeakUpはMac、Windows（ベータ版）、iPhoneの端末内で音声を文字にします。MacとWindows共通の29 €ライセンス、無料のiPhoneキーボード、単語登録に対応。",
    audience: "オフラインで音声入力し、名前や用語を正しく書きたいMac・Windows・iPhoneユーザー。",
    readTime: "4分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "speakup レビュー",
    targetKeywords: [
      "speakup レビュー",
      "speakup 音声入力",
      "speakup mac",
      "オフライン 音声入力 mac",
      "ローカル whisper 音声入力",
      "speakup iphone キーボード",
      "speakup プライバシー"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone"
    ],
    leadAnswerBlock: "**開発元によると、SpeakUpは手元のMac、Windows PC、iPhoneで音声を文字にし、パソコン版では固有名詞や専門用語を登録できます。** **29 €の1ライセンスでMacとWindowsに対応します。Windows版はベータで、iPhoneキーボードは無料です。**",
    quickAnswerTop: {
      ja: {
        question: "SpeakUpはインターネットなしで使えますか？",
        answer: "音声入力は使えると開発元は説明しています。処理は手元のMac、PC、iPhoneで行われます。ただしモデルのダウンロード、更新、ライセンス確認、利用シグナルのために接続します。",
        bullets: [
          "Mac：Apple SiliconのmacOS 14.6以降。8 GB機向けの省メモリモードあり。",
          "Windows（ベータ）：64ビットのWindows 10／11。グラフィックボード不要。",
          "価格：MacとWindowsで29 €の買い切り。iPhone版は無料。",
          "試用：Macは14日間、Windowsベータは42日間。"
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
        label: "SpeakUpをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "SpeakUpとは？",
        anchor: "what-is-speakup"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware-requirements"
      },
      {
        label: "SpeakUpの設定手順",
        anchor: "setup"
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
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "データとプライバシー",
        anchor: "privacy"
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
            text: "SpeakUpはMac・Windows向けの音声入力アプリとiPhone向けキーボードで、端末内の音声モデルで話した内容を入力します。"
          },
          {
            type: "plain-terms",
            text: "ショートカットを押して話し、もう一度押すとカーソル位置に文字が入ります。iPhoneではマイクキーをタップします。"
          }
        ],
        items: [
          "最新版：Mac版1.0.36（2026年12月25日）、Windows版1.0.9ベータ（2026年12月）、iPhone版1.2.1（2026年10月12日）。",
          "モデル：MacはWhisper、WindowsはNVIDIAの音声モデル、iPhoneはParakeet。",
          "言語：Macは英語・ドイツ語・トルコ語ほか30以上、Windowsは25（うち7言語が良好）、iPhoneは9言語。",
          "費用：ソース非公開。MacとWindowsで29 €の買い切り、iPhone版は無料。",
          "運営：ベルリンの個人事業者。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはSpeakUpを実機で検証していません。本レビューは開発元のページとApp Storeの掲載情報に基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "SpeakUpをインストールする前に",
        content: "**機密の仕事に使う前に、通信の一覧を読んでください。**",
        items: [
          "ライセンス確認：有効化の際、キーとコンピューター名（Macでは下の名前を含むことが多い）がSpeakUpのサーバーを経て決済事業者Creemに送られます（[プライバシーポリシー](https://getspeakup.app/privacy)）。",
          "音声デモ：公式サイトのデモは文字起こしのため音声をCloudflareに送ります。アプリとは別です。",
          "利用シグナル：アプリは音声・テキスト・端末IDを含まない匿名のイベント件数を送信します。[プライバシーポリシー](https://getspeakup.app/privacy)によると、現在は無効にできません。",
          "精度：[利用規約](https://getspeakup.app/terms)は文字起こしに誤りが含まれる場合があるとしています。特に医療・法律・金融の内容は、確認してから使ってください。",
          "代替：オープンソースなら[Handy](/ja/power-local-llm/handy-review)、GPLのMacアプリなら[VoiceInk](/ja/power-local-llm/voiceink-review)。"
        ]
      },
      overview: {
        id: "what-is-speakup",
        title: "SpeakUpとは？",
        content: [
          "**SpeakUpは音声認識を端末内で行い、結果をパソコンの入力中の欄に貼り付けます。** リリースノートには、固有名詞や専門用語を最大500語登録でき、Mac内に保存される単語リストがあります。",
          "iPhone版のSpeakUp Dictationは、マイクキー付きの独自キーボードを追加します。開発元は、話した内容を書き換えず文字起こしすると説明しています。",
          "Windows版（ベータ）も同様で、右Ctrlキーを2回押して話し、もう一度2回押します。グラフィックボードなしでプロセッサー上で動きます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        itemHeadings: true,
        content: [
          "**Mac版とWindows版は開発元のサイトから、iPhone版はApp Storeから入手します。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "内容": "[getspeakup.app](https://getspeakup.app)"
          },
          {
            "項目": "Windowsベータ版",
            "内容": "[getspeakup.app/windows](https://getspeakup.app/windows/)"
          },
          {
            "項目": "iPhone",
            "内容": "[App StoreのSpeakUp Dictation](https://apps.apple.com/jp/app/speakup-dictation/id6761625487)、無料"
          },
          {
            "項目": "価格（MacとWindows）",
            "内容": "29 €の買い切り、定期購読なし。1ライセンスで両方、最大2台"
          },
          {
            "項目": "試用",
            "内容": "Macは14日間、Windowsベータは42日間。クレジットカード不要"
          },
          {
            "項目": "返金",
            "内容": "トップページは30日間の返金保証を案内"
          },
          {
            "項目": "プライバシー",
            "内容": "[getspeakup.app/privacy](https://getspeakup.app/privacy)"
          }
        ],
        note: "価格はユーロ表示で、付加価値税は国により異なります。"
      },
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェア要件",
        content: [
          "**SpeakUpにはApple Silicon搭載Macか64ビットのWindows PCが必要です。iPhone版は端末内で動きます。**"
        ],
        items: [
          "Mac：Apple Silicon（M1以降）のmacOS 14.6以降。8 GB向けの省メモリモードあり。",
          "Windows：64ビットのWindows 10／11、IntelかAMDのプロセッサー、マイク、モデル読み込み時に約1 GBのメモリ。グラフィックボード不要。ARM搭載PCは[開発元](https://getspeakup.app/windows/)が未検証です。",
          "iPhone：[App Store](https://apps.apple.com/app/speakup-dictation/id6761625487)ではiOS 18.0以降。開発元のiPhoneページはまだiOS 17と記載しています。",
          "ダウンロード：Windows版モデル約670 MB（ほかに11 MBのインストーラー）、iPhone版モデル約630 MB。"
        ]
      },
      setup: {
        id: "setup",
        title: "SpeakUpの設定手順",
        content: [
          "**入手先は[getspeakup.app](https://getspeakup.app)かApp Storeに限ってください。手順は開発元のページに沿っています。**"
        ],
        numberedItems: [
          "Mac版は[getspeakup.app](https://getspeakup.app)、Windowsベータ版は[Windowsのページ](https://getspeakup.app/windows/)、iPhone版は[App Store](https://apps.apple.com/app/speakup-dictation/id6761625487)から入手します。",
          "WindowsではEdgeやSmartScreenが新しい発行元として警告することがあります。開発元はインストーラーは署名済みで、「保持」、次に「詳細情報」「実行」を選ぶと説明しています。getspeakup.appから入手したファイルに限ってください。",
          "初回起動で音声モデルをダウンロードします。",
          "Mac：アプリへの入力のためアクセシビリティを許可します。iPhone：キーボードを追加し、フルアクセスを許可します。",
          "Mac：ショートカットはSettings → Shortcutsで変更できます。Windowsの標準は右Ctrlキーの2回押しです。",
          "名前や専門用語を単語リストに登録します（MacはSettings → Lexicons）。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: [
          "**SpeakUpは専用の音声モデルをダウンロードし、端末内で実行します。**"
        ],
        items: [
          "Mac：AppleのGPUとNeural Engineで動くWhisper（whisper.cpp）。",
          "Windows：プロセッサーで動くNVIDIAの音声モデル。2つ目の「Accurate」モードは近日公開とされています。",
          "iPhone：NVIDIAのParakeet TDT v3を追加学習したParakeet Ultra（Neural Engine）。",
          "開発元によると、アプリは話した内容を書き起こし、AIで言い換えません。"
        ]
      },
      features: {
        id: "key-features",
        title: "機能",
        content: [
          "**以下の機能は開発元のページとリリースノートに基づきます。**"
        ],
        items: [
          "**ショートカット入力。** 1回で録音開始、もう1回で挿入。キーは変更できます。",
          "**言語。** 言語の自動判別をうたっています。",
          "**単語リスト。** 固有名詞などの表記を登録し、テキストで読み書きできます。",
          "**クリップボード。** 1.0.34以降、入力前にコピーした内容は残ります。",
          "**入力先がない場合。** 対象アプリが閉じていると、別の場所に貼らずクリップボードに残します。",
          "**iPhoneキーボード。** マイク付きのフルキーボード。モデルは約630 MB。",
          "**Windows（ベータ）。** ほぼどのアプリでも右Ctrlキーの2回押しで入力。1回の録音は最長2分。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**メールや文書。** 入力欄にカーソルを置き、ショートカットを押して話します。",
          "**名前と専門用語。** Macでは取引先名や通り名を「Add New Word」で登録すると、指定の表記になります。",
          "**iPhoneのメッセージ。** SpeakUpキーボードに切り替え、マイクをタップして話します。",
          "**言語の切り替え。** そのまま話せばMac版とWindows版が言語を判別します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**Macでアクセシビリティの許可がない。** 文字はクリップボードに残るので、⌘Vで貼り付けて許可します。",
          "**管理者として実行中のWindowsアプリでショートカットを使う。** そこではSpeakUpが検知できません。",
          "**Windowsで1回の録音にルーマニア語と英語を混ぜる。** [開発元](https://getspeakup.app/windows/)によると、一部がキリル文字になることがあります。分けて録音します。",
          "**話している人のそばで入力する。** Windowsではその人の言葉が混ざることがあります。",
          "**iPhoneで60秒を超えて話し続ける。** もう一度マイクをタップします。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データとプライバシー",
        content: [
          "**プライバシーポリシーによると、音声は端末から出ず処理後に破棄され、Mac版は文字起こしを保存しません。**",
          "Mac版は初回のモデルダウンロード（getspeakup.app、予備はHugging Face）、オフにできる更新確認、ライセンス確認、利用シグナルのために接続します。Windows版も同様に接続し、入力先アプリ名を含み入力テキストは含まない診断ログを保持します。ログは利用者が送信した場合のみ送られます。任意のフィードバックはAIサービスで要約され、Cloudflareに保存されます。iPhoneでは端末内の診断ログに当日の各音声入力の最初の50文字と、自動整形や単語リストで修正された場合は変更前後の文章が残ります。[ポリシー](https://getspeakup.app/privacy)によると送信されませんが、iPhoneのバックアップに含まれることがあります。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替候補",
        columns: [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Superwhisper](/ja/power-local-llm/superwhisper-review)",
            "対応環境": "Mac、Windows、Linux、iOS、Android",
            "価格／ライセンス": "フリーミアム／非公開",
            "主な違い": "ローカルとクラウドのモデル、対応環境が広い"
          },
          {
            "アプリ": "[VoiceInk](/ja/power-local-llm/voiceink-review)",
            "対応環境": "Mac",
            "価格／ライセンス": "有料／GPL-3.0",
            "主な違い": "ソースをGPLで公開"
          },
          {
            "アプリ": "[Handy](/ja/power-local-llm/handy-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "無料のオープンソース"
          }
        ],
        note: "最新の価格は各開発元のサイトで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "試用期間が終わるとどうなりますか？",
            a: "開発元によると、ライセンスを購入するまで録音できなくなります。設定は保持されます。"
          },
          {
            q: "SpeakUpはAIで文章を書き換えますか？",
            a: "開発元によると書き換えません。単語リストは登録した語だけを直し、AIによる言い換えはありません。"
          },
          {
            q: "Windows版はありますか？",
            a: "はい。2026年12月からWindows 10／11向けの[公開ベータ版](https://getspeakup.app/windows/)があります。1ライセンスでMacとWindowsに使えます。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: [
          "SpeakUpは、音声を端末内に置いたまま、MacやWindowsで手軽に音声入力したい人に向き、支払いは買い切りで、無料のiPhoneキーボードも使えます。一方、ソースは非公開、Windows版はベータ、Android版は予告段階で、利用シグナルは止められません。外部通信が一切許されない場合は、事前にネットワーク監視ツールで確認してください。"
        ]
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[SpeakUp公式サイト](https://getspeakup.app)：機能・価格・要件、2027年1月1日確認。",
          "[Windows版SpeakUp](https://getspeakup.app/windows/)：ベータ版の要件と言語、2027年1月1日確認。",
          "[iPhone版SpeakUp](https://getspeakup.app/ios/)：iPhoneのモデルと言語、2027年1月1日確認。",
          "[SpeakUpリリースノート](https://getspeakup.app/releases/)：バージョンの日付、2027年1月1日確認。",
          "[SpeakUpプライバシーポリシー](https://getspeakup.app/privacy)：通信とデータ、2027年1月1日確認。",
          "[SpeakUp利用規約](https://getspeakup.app/terms)：ライセンスと精度の注意、2027年1月1日確認。",
          "[App StoreのSpeakUp Dictation](https://apps.apple.com/app/speakup-dictation/id6761625487)：iOS要件とバージョン、2027年1月1日確認。",
          "[SpeakUp運営者情報](https://getspeakup.app/impressum)：運営者の所在地、2027年1月1日確認。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Superwhisperレビュー](/ja/power-local-llm/superwhisper-review) — ローカルとクラウドのモデルを使う音声入力。",
          "[VoiceInkレビュー](/ja/power-local-llm/voiceink-review) — GPLのMac向け音声入力アプリ。",
          "[Handyレビュー](/ja/power-local-llm/handy-review) — 無料オープンソースのデスクトップ音声入力。",
          "[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    title: "SpeakUp 评测：Mac、Windows 本地听写",
    seoTitle: "SpeakUp 评测：Mac、Windows 本地听写",
    intro: "SpeakUp 是一款闭源听写应用，支持 Apple 芯片 Mac 和 Windows 电脑（测试版），另有免费的 iPhone 键盘。据[开发者](https://getspeakup.app)称，语音在设备上由本地模型转写。最新版本为 Mac 1.0.36（2026年12月25日）、Windows 1.0.9 测试版（2026年12月）和 iPhone 1.2.1（2026年10月12日）。",
    metaDescription: "SpeakUp 在 Mac、Windows（测试版）和 iPhone 本机把语音转成文字。Mac 与 Windows 共用 29 € 许可证，iPhone 键盘免费，可添加自定义词。",
    twitterDescription: "SpeakUp 在 Mac、Windows（测试版）和 iPhone 本机把语音转成文字。Mac 与 Windows 共用 29 € 许可证，iPhone 键盘免费，可添加自定义词。",
    audience: "想离线听写、并让人名和术语写对的 Mac、Windows 和 iPhone 用户。",
    readTime: "阅读约4分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "speakup 评测",
    targetKeywords: [
      "speakup 评测",
      "speakup 听写",
      "speakup mac",
      "mac 离线听写",
      "本地 whisper 听写",
      "speakup iphone 键盘",
      "speakup 隐私"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone"
    ],
    leadAnswerBlock: "**据开发者称，SpeakUp 在您自己的 Mac、Windows 电脑或 iPhone 上把语音转成文字，桌面版还可添加您的人名和术语。** **一份 29 € 许可证通用于 Mac 和 Windows；Windows 版仍是测试版，iPhone 键盘免费。**",
    quickAnswerTop: {
      zh: {
        question: "SpeakUp 不联网能用吗？",
        answer: "据开发者称，听写可以：语音在您自己的 Mac、电脑或 iPhone 上处理。应用仍会为下载模型、更新、许可证验证和使用信号而联网。",
        bullets: [
          "Mac：Apple 芯片、macOS 14.6 或更高版本；8 GB 机型有低内存模式。",
          "Windows（测试版）：64 位 Windows 10 或 11，无需独立显卡。",
          "价格：Mac 与 Windows 一次性 29 €；iPhone 免费。",
          "试用：Mac 14 天，Windows 测试版 42 天。"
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
        label: "安装 SpeakUp 之前",
        anchor: "before-you-install"
      },
      {
        label: "什么是 SpeakUp？",
        anchor: "what-is-speakup"
      },
      {
        label: "如何获取",
        anchor: "get-it"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "如何设置 SpeakUp",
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
        label: "数据与隐私",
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
            text: "SpeakUp 是 Mac 和 Windows 上的听写应用，也是 iPhone 键盘，用设备上的语音模型打出您说的话。"
          },
          {
            type: "plain-terms",
            text: "按快捷键、说话、再按一次，文字出现在光标处；在 iPhone 上点按麦克风键。"
          }
        ],
        items: [
          "最新版本：Mac 1.0.36（2026年12月25日）、Windows 1.0.9 测试版（2026年12月）、iPhone 1.2.1（2026年10月12日）。",
          "模型：Mac 用 Whisper，Windows 用 NVIDIA 语音模型，iPhone 用 Parakeet。",
          "语言：Mac 支持英语、德语、土耳其语及另外 30 多种；Windows 支持 25 种，其中 7 种效果好；iPhone 支持 9 种。",
          "费用：闭源；Mac 与 Windows 一次性 29 €，iPhone 免费。",
          "开发者：位于德国柏林的个体经营者。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未实际上手测试 SpeakUp。本评测依据开发者页面和 App Store 信息。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 SpeakUp 之前",
        content: "**用于保密工作前，请先看完联网项目清单。**",
        items: [
          "许可证验证：激活时会把密钥和电脑名称（Mac 上常含您的名字）发送到 SpeakUp 服务器，再转给支付商 Creem（[隐私政策](https://getspeakup.app/privacy)）。",
          "语音演示：官网的演示会把音频发送到 Cloudflare 转写，与应用本身无关。",
          "使用信号：应用发送匿名事件计数，不含音频、文字或设备 ID；[隐私政策](https://getspeakup.app/privacy)称目前无法关闭。",
          "准确性：[服务条款](https://getspeakup.app/terms)称转写可能有错误，依赖前请核对文字，尤其是医疗、法律或财务内容。",
          "替代方案：想要开源可看 [Handy](/zh/power-local-llm/handy-review)，GPL 许可的 Mac 应用可看 [VoiceInk](/zh/power-local-llm/voiceink-review)。"
        ]
      },
      overview: {
        id: "what-is-speakup",
        title: "什么是 SpeakUp？",
        content: [
          "**SpeakUp 在本地进行语音识别，并把结果粘贴到电脑当前的输入框。** 版本说明提到可添加最多 500 个词的词表，用于人名和术语，仅保存在 Mac 上。",
          "iPhone 应用 SpeakUp Dictation 带有自己的麦克风键盘。开发者称它只转写，不改写你说的话。",
          "Windows 版（测试版）用法相同：连按两下右 Ctrl 键，说话，再连按两下。它在处理器上运行，无需独立显卡。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "如何获取",
        itemHeadings: true,
        content: [
          "**Mac 版和 Windows 版从开发者官网下载，iPhone 版在 App Store 获取。**"
        ],
        columns: [
          "项目",
          "说明"
        ],
        rows: [
          {
            "项目": "官网",
            "说明": "[getspeakup.app](https://getspeakup.app)"
          },
          {
            "项目": "Windows 测试版",
            "说明": "[getspeakup.app/windows](https://getspeakup.app/windows/)"
          },
          {
            "项目": "iPhone",
            "说明": "[App Store 上的 SpeakUp Dictation](https://apps.apple.com/app/speakup-dictation/id6761625487)，免费"
          },
          {
            "项目": "价格（Mac 与 Windows）",
            "说明": "一次性 29 €，无订阅；一份许可证两端通用，最多 2 台设备"
          },
          {
            "项目": "试用",
            "说明": "Mac 14 天，Windows 测试版 42 天，无需信用卡"
          },
          {
            "项目": "退款",
            "说明": "首页称提供 30 天退款保证"
          },
          {
            "项目": "隐私政策",
            "说明": "[getspeakup.app/privacy](https://getspeakup.app/privacy)"
          }
        ],
        note: "价格以欧元计；增值税因国家而异。"
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        content: [
          "**SpeakUp 需要 Apple 芯片 Mac 或 64 位 Windows 电脑；iPhone 版直接在手机上运行。**"
        ],
        items: [
          "Mac：Apple 芯片（M1 或更新）、macOS 14.6 或更高版本；8 GB 有低内存模式。",
          "Windows：64 位 Windows 10 或 11，Intel 或 AMD 处理器，麦克风，模型加载时约 1 GB 内存；无需显卡。[开发者](https://getspeakup.app/windows/)未测试 ARM 电脑。",
          "iPhone：据 [App Store](https://apps.apple.com/app/speakup-dictation/id6761625487) 需 iOS 18.0 或更高版本；开发者的 iPhone 页面仍写 iOS 17。",
          "下载量：Windows 模型约 670 MB（另有 11 MB 安装程序），iPhone 模型约 630 MB。"
        ]
      },
      setup: {
        id: "setup",
        title: "如何设置 SpeakUp",
        content: [
          "**只从 [getspeakup.app](https://getspeakup.app) 或 App Store 下载；步骤依照开发者页面。**"
        ],
        numberedItems: [
          "从 [getspeakup.app](https://getspeakup.app) 下载 Mac 版，从 [Windows 页面](https://getspeakup.app/windows/)下载 Windows 测试版，或从 [App Store](https://apps.apple.com/app/speakup-dictation/id6761625487) 安装 iPhone 版。",
          "Windows 上 Edge 或 SmartScreen 可能因发布者较新而提示。开发者称安装程序已签名，应选“保留”，再选“更多信息”和“仍要运行”；仅对来自 getspeakup.app 的文件这样做。",
          "首次启动时下载语音模型。",
          "Mac：授予辅助功能权限，文字才能输入到应用中。iPhone：添加键盘并允许完全访问。",
          "Mac：在 Settings → Shortcuts 中修改快捷键。Windows 默认连按两下右 Ctrl。",
          "把人名和术语加入自己的词表（Mac：Settings → Lexicons）。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**SpeakUp 下载自带的语音模型，并在您的设备上运行。**"
        ],
        items: [
          "Mac：在 Apple GPU 和 Neural Engine 上运行的 Whisper（whisper.cpp）。",
          "Windows：在处理器上运行的 NVIDIA 语音模型；第二种“Accurate”模式据称即将推出。",
          "iPhone：Parakeet Ultra，即经后训练的 NVIDIA Parakeet TDT v3，运行于 Neural Engine。",
          "开发者称应用按您所说转写，不用 AI 改写。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**以下功能来自开发者页面和版本说明。**"
        ],
        items: [
          "**快捷键听写。** 按一次开始录音，再按一次插入文字；快捷键可改。",
          "**语言。** 宣称自动识别语言。",
          "**词表。** 自定义人名和术语写法，可用文本文件导入导出。",
          "**剪贴板。** 1.0.34 起，听写后仍保留之前复制的内容。",
          "**目标丢失。** 目标应用关闭时，文字留在剪贴板，不会贴到别处。",
          "**iPhone 键盘。** 带麦克风键的完整键盘；模型约 630 MB。",
          "**Windows（测试版）。**几乎任何应用中连按两下右 Ctrl 即可；每段最长 2 分钟。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**邮件和文档。**把光标放在输入框，按快捷键说话。",
          "**人名和术语。**在 Mac 上用“Add New Word”添加客户名或街道名，之后按您的写法输出。",
          "**iPhone 发消息。**切换到 SpeakUp 键盘，点麦克风说话。",
          "**切换语言。**直接说话，Mac 和 Windows 版会自动识别语言。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**Mac 上缺少辅助功能权限。**文字会留在剪贴板；按 ⌘V 并授予权限。",
          "**在以管理员身份运行的 Windows 应用中用快捷键。**SpeakUp 在那里无法感知。",
          "**Windows 上一段录音混说罗马尼亚语和英语。**[开发者](https://getspeakup.app/windows/)称部分词可能变成西里尔字母，请分开录。",
          "**旁边有人说话时听写。**在 Windows 上对方的话可能混入文字。",
          "**在 iPhone 上连续说超过 60 秒。**再点一次麦克风继续。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据与隐私",
        content: [
          "**据隐私政策，音频不离开设备，处理后即丢弃；Mac 应用不保存转写内容。**",
          "Mac 版为一次性模型下载（getspeakup.app，备用 Hugging Face）、可关闭的更新检查、许可证验证和使用信号而联网。Windows 版联网方式类似，并保留不含听写文字的诊断日志，其中包含目标应用名称，只有您主动发送才会传出；可选的反馈信息会用 AI 服务做摘要并存储在 Cloudflare。iPhone 上的设备内诊断日志保存当天每次听写的前 50 个字符；若经过自动整理或词表修正，还会保存修改前后的文字。[政策](https://getspeakup.app/privacy)称从不传输，但它可能包含在 iPhone 备份中。"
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
            "应用": "[Superwhisper](/zh/power-local-llm/superwhisper-review)",
            "平台": "Mac、Windows、Linux、iOS、Android",
            "价格 / 许可": "免费增值 / 闭源",
            "主要区别": "本地与云端模型，平台更多"
          },
          {
            "应用": "[VoiceInk](/zh/power-local-llm/voiceink-review)",
            "平台": "Mac",
            "价格 / 许可": "付费 / GPL-3.0",
            "主要区别": "按 GPL 提供源代码"
          },
          {
            "应用": "[Handy](/zh/power-local-llm/handy-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "免费开源"
          }
        ],
        note: "当前价格请以各开发者网站为准。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "试用结束后会怎样？",
            a: "开发者称应用会停止录音，直到您购买许可证；设置会保留。"
          },
          {
            q: "SpeakUp 会用 AI 改写我的文字吗？",
            a: "开发者称不会：词表只修正已添加的词，没有任何 AI 改写。"
          },
          {
            q: "有 Windows 版吗？",
            a: "有，2026年12月起提供面向 Windows 10 和 11 的[公开测试版](https://getspeakup.app/windows/)。一份许可证可用于 Mac 和 Windows。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "SpeakUp 适合想在 Mac 或 Windows 上简单听写、音频留在本机、一次性付费的用户，另有免费 iPhone 键盘。代价是闭源、Windows 版仍在测试、暂无 Android 应用（已预告），以及无法关闭的使用信号。如果要求完全没有外发连接，请先用网络监控工具核实。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[SpeakUp 官网](https://getspeakup.app)：功能、价格与要求，2027年1月1日查阅。",
          "[SpeakUp Windows 版](https://getspeakup.app/windows/)：测试版要求与语言，2027年1月1日查阅。",
          "[SpeakUp iPhone 版](https://getspeakup.app/ios/)：iPhone 模型与语言，2027年1月1日查阅。",
          "[SpeakUp 版本说明](https://getspeakup.app/releases/)：版本日期，2027年1月1日查阅。",
          "[SpeakUp 隐私政策](https://getspeakup.app/privacy)：网络连接与数据，2027年1月1日查阅。",
          "[SpeakUp 服务条款](https://getspeakup.app/terms)：许可与准确性提示，2027年1月1日查阅。",
          "[App Store 上的 SpeakUp Dictation](https://apps.apple.com/app/speakup-dictation/id6761625487)：iOS 要求与版本，2027年1月1日查阅。",
          "[SpeakUp 法律声明](https://getspeakup.app/impressum)：运营者地址，2027年1月1日查阅。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Superwhisper 评测](/zh/power-local-llm/superwhisper-review)：使用本地与云端模型的听写。",
          "[VoiceInk 评测](/zh/power-local-llm/voiceink-review)：GPL 许可的 Mac 听写应用。",
          "[Handy 评测](/zh/power-local-llm/handy-review)：免费开源的桌面听写。",
          "[本地 AI 应用目录](/zh/directory)：本地 AI 工具总目录。"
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
    title: "مراجعة SpeakUp: إملاء محلي على Mac وWindows وiPhone",
    seoTitle: "مراجعة SpeakUp: إملاء محلي على Mac وWindows وiPhone",
    intro: "SpeakUp تطبيق إملاء مغلق المصدر لأجهزة Mac بمعالجات Apple Silicon وحواسيب Windows (إصدار تجريبي)، مع لوحة مفاتيح مجانية على iPhone. ووفق [المطوّر](https://getspeakup.app) يُحوَّل الكلام إلى نص على الجهاز بنماذج محلية. أحدث الإصدارات: Mac 1.0.36 بتاريخ 25 ديسمبر 2026، وWindows 1.0.9 التجريبي في ديسمبر 2026، وiPhone 1.2.1 بتاريخ 12 أكتوبر 2026.",
    metaDescription: "يحوّل SpeakUp الكلام إلى نص على Mac أو Windows (تجريبي) أو iPhone. ترخيص واحد بسعر 29 € لنظامي Mac وWindows ولوحة iPhone مجانية وقائمة كلماتك.",
    twitterDescription: "يحوّل SpeakUp الكلام إلى نص على Mac أو Windows (تجريبي) أو iPhone. ترخيص واحد بسعر 29 € لنظامي Mac وWindows ولوحة iPhone مجانية وقائمة كلماتك.",
    audience: "مستخدمو Mac وWindows وiPhone الذين يريدون الإملاء دون اتصال مع كتابة أسمائهم ومصطلحاتهم بشكل صحيح.",
    readTime: "4 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة SpeakUp",
    targetKeywords: [
      "مراجعة SpeakUp",
      "إملاء SpeakUp",
      "SpeakUp لنظام Mac",
      "إملاء دون إنترنت",
      "إملاء Whisper محلي",
      "لوحة SpeakUp لهاتف iPhone",
      "خصوصية SpeakUp"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone"
    ],
    leadAnswerBlock: "**وفق المطوّر، يحوّل SpeakUp الكلام إلى نص على جهاز Mac أو حاسوب Windows أو هاتف iPhone الخاص بك، وتقبل تطبيقات الحاسوب أسماءك ومصطلحاتك.** **ترخيص واحد بسعر 29 € يشمل Mac وWindows، وتطبيق Windows تجريبي، ولوحة iPhone مجانية.**",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل SpeakUp دون إنترنت؟",
        answer: "الإملاء نعم وفق المطوّر، إذ تجري المعالجة على جهازك نفسه. ويظل التطبيق يتصل لتنزيل النموذج والتحديث وفحص الترخيص وإرسال إشارات الاستخدام.",
        bullets: [
          "Mac: ‏macOS 14.6 فأحدث على Apple Silicon، مع وضع ذاكرة منخفضة لأجهزة 8 GB.",
          "Windows (تجريبي): ‏Windows 10 أو 11 بنواة 64 بت دون بطاقة رسوميات.",
          "السعر: ‏29 € مرة واحدة لنظامي Mac وWindows، وiPhone مجاني.",
          "التجربة: 14 يومًا على Mac و42 يومًا لإصدار Windows التجريبي."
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
        label: "قبل تثبيت SpeakUp",
        anchor: "before-you-install"
      },
      {
        label: "ما هو SpeakUp؟",
        anchor: "what-is-speakup"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "طريقة إعداد SpeakUp",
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
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "البيانات والخصوصية",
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
            text: "SpeakUp تطبيق إملاء على Mac وWindows ولوحة مفاتيح على iPhone يكتب ما تقوله بنماذج صوتية محفوظة على الجهاز."
          },
          {
            type: "plain-terms",
            text: "تضغط اختصارًا وتتكلم ثم تضغط ثانية فيظهر النص عند المؤشر، وعلى iPhone تلمس زر الميكروفون."
          }
        ],
        items: [
          "أحدث الإصدارات: Mac 1.0.36 (25 ديسمبر 2026)، وWindows 1.0.9 التجريبي (ديسمبر 2026)، وiPhone 1.2.1 (12 أكتوبر 2026).",
          "النماذج: Whisper على Mac، ونموذج صوتي من NVIDIA على Windows، وParakeet على iPhone.",
          "اللغات: الإنجليزية والألمانية والتركية وأكثر من 30 غيرها على Mac، و25 لغة على Windows منها 7 بنتائج جيدة، وتسع على iPhone.",
          "التكلفة: مغلق المصدر، 29 € مرة واحدة لنظامي Mac وWindows، ومجاني على iPhone.",
          "المشغّل: منشأة فردية في برلين بألمانيا."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum تطبيق SpeakUp عمليًا، وتعتمد هذه المراجعة على صفحات المطوّر وبيانات App Store."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت SpeakUp",
        content: "**اقرأ قائمة اتصالات الشبكة قبل الاعتماد على التطبيق في العمل السرّي.**",
        items: [
          "فحص الترخيص: يرسل التفعيل المفتاح واسم الحاسوب، الذي يتضمن على Mac غالبًا اسمك الأول، إلى خادم SpeakUp ثم إلى مزوّد الدفع Creem ([سياسة الخصوصية](https://getspeakup.app/privacy)).",
          "العرض الصوتي: العرض التجريبي في الموقع يرسل الصوت إلى Cloudflare لتحويله، وهو منفصل عن التطبيقات.",
          "إشارات الاستخدام: ترسل التطبيقات أعداد أحداث مجهولة دون صوت أو نص أو معرّف جهاز، وتقول [سياسة الخصوصية](https://getspeakup.app/privacy) إنه لا يمكن إيقافها حاليًا.",
          "الدقة: تنص [الشروط](https://getspeakup.app/terms) على أن التحويل قد يحتوي أخطاء، فراجع النص قبل الاعتماد عليه، خصوصًا في الأمور الطبية أو القانونية أو المالية.",
          "بدائل: [Handy](/ar/power-local-llm/handy-review) إن أردت المصدر المفتوح، و[VoiceInk](/ar/power-local-llm/voiceink-review) كتطبيق Mac برخصة GPL."
        ]
      },
      overview: {
        id: "what-is-speakup",
        title: "ما هو SpeakUp؟",
        content: [
          "**يجري SpeakUp التعرف على الكلام محليًا ويلصق الناتج في حقل النص النشط على حاسوبك.** تصف ملاحظات الإصدارات قائمة كلمات حتى 500 مدخلة للأسماء والمصطلحات تبقى على الجهاز.",
          "يضيف تطبيق iPhone، ‏SpeakUp Dictation، لوحة مفاتيح خاصة بزر ميكروفون. ويقول المطوّر إنه يحوّل الكلام دون إعادة صياغته.",
          "يعمل تطبيق Windows (التجريبي) بالطريقة نفسها: اضغط مفتاح Ctrl الأيمن مرتين وتكلم ثم اضغط مرتين. ويعمل على المعالج دون بطاقة رسوميات."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        itemHeadings: true,
        content: [
          "**يُنزَّل إصدارا Mac وWindows من موقع المطوّر، وتطبيق iPhone من App Store.**"
        ],
        columns: [
          "البند",
          "التفاصيل"
        ],
        rows: [
          {
            "البند": "الموقع",
            "التفاصيل": "[getspeakup.app](https://getspeakup.app)"
          },
          {
            "البند": "إصدار Windows التجريبي",
            "التفاصيل": "[getspeakup.app/windows](https://getspeakup.app/windows/)"
          },
          {
            "البند": "iPhone",
            "التفاصيل": "[SpeakUp Dictation في App Store](https://apps.apple.com/app/speakup-dictation/id6761625487) مجانًا"
          },
          {
            "البند": "السعر (Mac وWindows)",
            "التفاصيل": "29 € مرة واحدة دون اشتراك، ترخيص واحد للنظامين على جهازين كحد أقصى"
          },
          {
            "البند": "التجربة",
            "التفاصيل": "14 يومًا على Mac و42 يومًا لإصدار Windows التجريبي دون بطاقة"
          },
          {
            "البند": "الاسترداد",
            "التفاصيل": "تعلن الصفحة الرئيسية ضمان استرداد خلال 30 يومًا"
          },
          {
            "البند": "الخصوصية",
            "التفاصيل": "[getspeakup.app/privacy](https://getspeakup.app/privacy)"
          }
        ],
        note: "الأسعار باليورو، وتختلف الضريبة حسب بلدك."
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        content: [
          "**يحتاج SpeakUp إلى Mac بمعالج Apple Silicon أو حاسوب Windows بنواة 64 بت، ويعمل تطبيق iPhone على الهاتف نفسه.**"
        ],
        items: [
          "Mac: ‏macOS 14.6 فأحدث على Apple Silicon (M1 فأحدث)، مع وضع ذاكرة منخفضة لأجهزة 8 GB.",
          "Windows: ‏Windows 10 أو 11 بنواة 64 بت ومعالج Intel أو AMD وميكروفون ونحو 1 GB من الذاكرة عند تحميل النموذج، دون بطاقة رسوميات. لم يختبر [المطوّر](https://getspeakup.app/windows/) حواسيب ARM.",
          "iPhone: ‏iOS 18.0 فأحدث وفق [App Store](https://apps.apple.com/app/speakup-dictation/id6761625487)، بينما ما زالت صفحة المطوّر تذكر iOS 17.",
          "التنزيلات: نحو 670 MB لنموذج Windows (مع مثبّت بحجم 11 MB) ونحو 630 MB لنموذج iPhone."
        ]
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد SpeakUp",
        content: [
          "**نزّل فقط من [getspeakup.app](https://getspeakup.app) أو من App Store، والخطوات تتبع صفحات المطوّر.**"
        ],
        numberedItems: [
          "احصل على تطبيق Mac من [getspeakup.app](https://getspeakup.app)، وعلى الإصدار التجريبي لنظام Windows من [صفحة Windows](https://getspeakup.app/windows/)، وعلى تطبيق iPhone من [App Store](https://apps.apple.com/app/speakup-dictation/id6761625487).",
          "قد يحذّر Edge أو SmartScreen على Windows من ناشر جديد. يقول المطوّر إن المثبّت موقّع وإنك تختار الاحتفاظ بالملف ثم «More info» ثم «Run anyway»، فافعل ذلك فقط مع ملف من getspeakup.app.",
          "دع التشغيل الأول ينزّل النموذج الصوتي.",
          "Mac: امنح إذن إمكانية الوصول ليُكتب النص في التطبيقات. iPhone: أضف لوحة المفاتيح واسمح بالوصول الكامل.",
          "Mac: غيّر الاختصار من Settings → Shortcuts. وعلى Windows الاختصار الافتراضي ضغطتان على Ctrl الأيمن.",
          "أضف الأسماء والمصطلحات إلى قائمة كلماتك (على Mac: Settings → Lexicons)."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**ينزّل SpeakUp نماذجه الصوتية الخاصة ويشغّلها على جهازك.**"
        ],
        items: [
          "Mac: ‏Whisper ‏(whisper.cpp) على معالج رسوميات Apple والمحرك العصبي.",
          "Windows: نموذج صوتي من NVIDIA على المعالج، ويُعلن عن وضع ثانٍ «Accurate» قريبًا.",
          "iPhone: ‏Parakeet Ultra، نسخة معادة التدريب من Parakeet TDT v3 من NVIDIA على المحرك العصبي.",
          "يقول المطوّر إن التطبيقات تكتب ما قلته ولا تعيد صياغته بالذكاء الاصطناعي."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**هذه الوظائف من صفحات المطوّر وملاحظات الإصدارات.**"
        ],
        items: [
          "**إملاء باختصار.** ضغطة للتسجيل وأخرى لإدراج النص، ويمكن تغيير الاختصار.",
          "**اللغات.** يُعلن عن كشف اللغة تلقائيًا.",
          "**قائمة كلمات.** كتابتك للأسماء والمصطلحات مع استيراد وتصدير نصي.",
          "**الحافظة.** منذ 1.0.34 يبقى ما نسخته قبل الإملاء.",
          "**هدف مفقود.** إن أُغلق التطبيق المقصود ينتظر النص في الحافظة بدل لصقه في مكان آخر.",
          "**لوحة iPhone.** لوحة كاملة بزر ميكروفون، والنموذج نحو 630 MB.",
          "**Windows (تجريبي).** ضغطتان على Ctrl الأيمن في أي تطبيق تقريبًا، بحد دقيقتين لكل تسجيل."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**البريد والمستندات.** ضع المؤشر في حقل نصي واضغط الاختصار وتكلم.",
          "**الأسماء والمصطلحات.** على Mac أضف اسم عميل أو شارع عبر «Add New Word» ليُكتب بطريقتك.",
          "**رسائل iPhone.** انتقل إلى لوحة SpeakUp والمس الميكروفون وتكلم.",
          "**تبديل اللغة.** تكلم فقط، ويكتشف تطبيقا Mac وWindows اللغة."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**غياب إذن إمكانية الوصول على Mac.** يبقى النص في الحافظة، فاضغط ⌘V وامنح الإذن.",
          "**استخدام الاختصار في تطبيق Windows يعمل بصلاحية المسؤول.** لا يلتقطه SpeakUp هناك.",
          "**خلط الرومانية والإنجليزية في تسجيل واحد على Windows.** يقول [المطوّر](https://getspeakup.app/windows/) إن بعض الكلمات قد تظهر بالحروف السيريلية، فسجّلها منفصلة.",
          "**الإملاء بجوار شخص يتكلم.** على Windows قد تدخل كلماته في نصك.",
          "**تجاوز 60 ثانية على iPhone.** المس الميكروفون مرة أخرى."
        ]
      },
      privacy: {
        id: "privacy",
        title: "البيانات والخصوصية",
        content: [
          "**وفق سياسة الخصوصية يبقى الصوت على الجهاز ويُتلف بعد المعالجة، ولا يحفظ تطبيق Mac نصوصًا.**",
          "يتصل تطبيق Mac لتنزيل النموذج مرة واحدة (من getspeakup.app مع Hugging Face احتياطًا)، وفحص التحديثات الذي يمكن إيقافه، وفحص الترخيص، وإشارات الاستخدام. ويتصل تطبيق Windows بطريقة مشابهة ويحتفظ بسجل تشخيص دون النص المُملى، يتضمن اسم التطبيق المستهدف ولا يُرسل إلا إذا أرسلته، أما رسائل الملاحظات الاختيارية فتُلخَّص بخدمة ذكاء اصطناعي وتُخزَّن لدى Cloudflare. وعلى iPhone يحتفظ سجل تشخيص على الجهاز بأول 50 حرفًا من كل إملاء في اليوم الحالي، وبالنص قبل التعديل وبعده عند التنقيح التلقائي أو التصحيح بقائمة الكلمات. وتقول [السياسة](https://getspeakup.app/privacy) إنه لا يُرسل أبدًا، لكنه قد يُضمَّن في النسخة الاحتياطية لجهاز iPhone."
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
            "التطبيق": "[Superwhisper](/ar/power-local-llm/superwhisper-review)",
            "المنصات": "Mac وWindows وLinux وiOS وAndroid",
            "السعر / الترخيص": "مجاني جزئيًا / مغلق",
            "الفرق الرئيسي": "نماذج محلية وسحابية ومنصات أكثر"
          },
          {
            "التطبيق": "[VoiceInk](/ar/power-local-llm/voiceink-review)",
            "المنصات": "Mac",
            "السعر / الترخيص": "مدفوع / GPL-3.0",
            "الفرق الرئيسي": "المصدر متاح برخصة GPL"
          },
          {
            "التطبيق": "[Handy](/ar/power-local-llm/handy-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "مجاني ومفتوح المصدر"
          }
        ],
        note: "تحقّق من الأسعار الحالية في موقع كل مطوّر."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "ماذا يحدث بعد انتهاء التجربة؟",
            a: "يقول المطوّر إن التطبيق يتوقف عن التسجيل حتى تشتري ترخيصًا، وتُحفظ إعداداتك."
          },
          {
            q: "هل يعيد SpeakUp صياغة نصي بالذكاء الاصطناعي؟",
            a: "لا وفق المطوّر، فقائمة الكلمات تصحّح الكلمات المدرجة فقط ولا شيء يعيد الصياغة."
          },
          {
            q: "هل يوجد إصدار Windows؟",
            a: "نعم، [إصدار تجريبي عام](https://getspeakup.app/windows/) لنظامي Windows 10 و11 منذ ديسمبر 2026. ويعمل ترخيص واحد على Mac وWindows."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب SpeakUp من يريد إملاءً بسيطًا على Mac أو Windows مع بقاء الصوت على الجهاز ودفعة واحدة، إضافة إلى لوحة iPhone مجانية. وفي المقابل: مصدر مغلق، وتطبيق Windows ما زال تجريبيًا، ولا تطبيق Android بعد (معلن عنه)، وإشارات استخدام لا يمكن إيقافها. وإن كان المطلوب ألا يخرج أي اتصال فتحقق بمراقب شبكة قبل الاعتماد عليه."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[الصفحة الرئيسية لـ SpeakUp](https://getspeakup.app): الميزات والسعر والمتطلبات، قُرئت في 1 يناير 2027.",
          "[SpeakUp لنظام Windows](https://getspeakup.app/windows/): متطلبات الإصدار التجريبي واللغات، قُرئت في 1 يناير 2027.",
          "[SpeakUp لهاتف iPhone](https://getspeakup.app/ios/): النماذج واللغات، قُرئت في 1 يناير 2027.",
          "[ملاحظات الإصدارات](https://getspeakup.app/releases/): تواريخ الإصدارات، قُرئت في 1 يناير 2027.",
          "[سياسة الخصوصية](https://getspeakup.app/privacy): الاتصالات والبيانات، قُرئت في 1 يناير 2027.",
          "[شروط SpeakUp](https://getspeakup.app/terms): الترخيص وتنبيه الدقة، قُرئت في 1 يناير 2027.",
          "[SpeakUp Dictation في App Store](https://apps.apple.com/app/speakup-dictation/id6761625487): متطلب iOS والإصدار، قُرئت في 1 يناير 2027.",
          "[البيانات القانونية](https://getspeakup.app/impressum): عنوان المنشأة، قُرئت في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Superwhisper](/ar/power-local-llm/superwhisper-review): إملاء بنماذج محلية وسحابية.",
          "[مراجعة VoiceInk](/ar/power-local-llm/voiceink-review): تطبيق إملاء لنظام Mac برخصة GPL.",
          "[مراجعة Handy](/ar/power-local-llm/handy-review): إملاء مكتبي مجاني ومفتوح المصدر.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل للأدوات المحلية."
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
    title: "SpeakUp 리뷰: Mac·Windows·iPhone 로컬 받아쓰기",
    seoTitle: "SpeakUp 리뷰: Mac·Windows·iPhone 로컬 받아쓰기",
    intro: "SpeakUp은 Apple Silicon Mac과 Windows PC(베타)용 비공개 소스 받아쓰기 앱이며 무료 iPhone 키보드도 제공합니다. [개발자](https://getspeakup.app)에 따르면 음성은 기기 안의 로컬 모델로 받아씁니다. 최신 버전은 Mac 1.0.36(2026년 12월 25일), Windows 1.0.9 베타(2026년 12월), iPhone 1.2.1(2026년 10월 12일)입니다.",
    metaDescription: "SpeakUp은 Mac, Windows PC(베타), iPhone에서 음성을 기기 안에서 글로 바꿉니다. Mac·Windows 공용 29 € 라이선스, 무료 iPhone 키보드, 사용자 단어장.",
    twitterDescription: "SpeakUp은 Mac, Windows PC(베타), iPhone에서 음성을 기기 안에서 글로 바꿉니다. Mac·Windows 공용 29 € 라이선스, 무료 iPhone 키보드, 사용자 단어장.",
    audience: "이름과 용어를 정확히 쓰면서 오프라인으로 받아쓰고 싶은 Mac·Windows·iPhone 사용자.",
    readTime: "4분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "speakup 리뷰",
    targetKeywords: [
      "speakup 리뷰",
      "speakup 받아쓰기",
      "speakup mac",
      "mac 오프라인 받아쓰기",
      "로컬 whisper 받아쓰기",
      "speakup iphone 키보드",
      "speakup 개인정보"
    ],
    current_models_mentioned: [
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac",
      "iPhone"
    ],
    leadAnswerBlock: "**개발자에 따르면 SpeakUp은 자신의 Mac, Windows PC, iPhone에서 음성을 글로 바꾸며, 데스크톱 앱에는 이름과 전문 용어를 추가할 수 있습니다.** **29 € 라이선스 하나로 Mac과 Windows를 모두 쓰며, Windows 앱은 베타이고 iPhone 키보드는 무료입니다.**",
    quickAnswerTop: {
      ko: {
        question: "SpeakUp은 인터넷 없이 작동하나요?",
        answer: "받아쓰기는 그렇다고 개발자는 밝힙니다. 처리는 자신의 Mac, PC, iPhone에서 이뤄집니다. 다만 모델 다운로드, 업데이트, 라이선스 확인, 사용 신호를 위해 연결합니다.",
        bullets: [
          "Mac: Apple Silicon의 macOS 14.6 이상. 8 GB 기기용 저메모리 모드 제공.",
          "Windows(베타): 64비트 Windows 10 또는 11, 그래픽 카드 불필요.",
          "가격: Mac·Windows 29 € 일회 결제, iPhone 무료.",
          "체험: Mac 14일, Windows 베타 42일."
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
        label: "SpeakUp 설치 전 확인할 점",
        anchor: "before-you-install"
      },
      {
        label: "SpeakUp란 무엇인가요?",
        anchor: "what-is-speakup"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "SpeakUp 설정 방법",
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
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터와 개인정보",
        anchor: "privacy"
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
            text: "SpeakUp은 Mac·Windows용 받아쓰기 앱이자 iPhone 키보드로, 기기에 저장된 음성 모델이 말한 내용을 입력합니다."
          },
          {
            type: "plain-terms",
            text: "단축키를 누르고 말한 뒤 다시 누르면 커서 위치에 글이 나타납니다. iPhone에서는 마이크 키를 누릅니다."
          }
        ],
        items: [
          "최신 버전: Mac 1.0.36(2026년 12월 25일), Windows 1.0.9 베타(2026년 12월), iPhone 1.2.1(2026년 10월 12일).",
          "모델: Mac은 Whisper, Windows는 NVIDIA 음성 모델, iPhone은 Parakeet.",
          "언어: Mac은 영어·독일어·터키어 외 30개 이상, Windows는 25개(그중 7개가 잘 작동), iPhone은 9개.",
          "비용: 비공개 소스. Mac·Windows 29 € 일회 결제, iPhone 무료.",
          "운영: 독일 베를린의 개인 사업자."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 SpeakUp을 직접 사용해 테스트하지 않았습니다. 이 리뷰는 개발자 페이지와 App Store 정보를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "SpeakUp 설치 전 확인할 점",
        content: "**기밀 업무에 쓰기 전에 네트워크 연결 목록을 확인하세요.**",
        items: [
          "라이선스 확인: 활성화 때 키와 컴퓨터 이름(Mac에서는 이름이 포함되는 경우가 많음)이 SpeakUp 서버를 거쳐 결제사 Creem에 전달됩니다([개인정보 처리방침](https://getspeakup.app/privacy)).",
          "음성 데모: 웹사이트 데모는 받아쓰기를 위해 오디오를 Cloudflare로 보내며, 앱과는 별개입니다.",
          "사용 신호: 앱은 오디오, 텍스트, 기기 ID 없이 익명 이벤트 횟수를 보냅니다. [개인정보 처리방침](https://getspeakup.app/privacy)에 따르면 현재 끌 수 없습니다.",
          "정확도: [이용약관](https://getspeakup.app/terms)은 받아쓰기에 오류가 있을 수 있다고 밝힙니다. 특히 의료, 법률, 금융 내용은 확인한 뒤 사용하세요.",
          "대안: 오픈소스라면 [Handy](/ko/power-local-llm/handy-review), GPL Mac 앱은 [VoiceInk](/ko/power-local-llm/voiceink-review)."
        ]
      },
      overview: {
        id: "what-is-speakup",
        title: "SpeakUp란 무엇인가요?",
        content: [
          "**SpeakUp은 음성 인식을 기기에서 수행하고 결과를 컴퓨터의 활성 입력란에 붙여 넣습니다.** 릴리스 노트에는 이름과 전문 용어를 최대 500개까지 등록해 Mac에 보관하는 단어 목록이 나옵니다.",
          "iPhone 앱 SpeakUp Dictation은 마이크 키가 있는 자체 키보드를 추가합니다. 개발자는 말한 내용을 고쳐 쓰지 않고 받아쓴다고 설명합니다.",
          "Windows 앱(베타)도 같은 방식입니다. 오른쪽 Ctrl 키를 두 번 누르고 말한 뒤 다시 두 번 누릅니다. 그래픽 카드 없이 프로세서에서 실행됩니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        itemHeadings: true,
        content: [
          "**Mac·Windows 버전은 개발자 사이트에서, iPhone 앱은 App Store에서 받습니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "내용": "[getspeakup.app](https://getspeakup.app)"
          },
          {
            "항목": "Windows 베타",
            "내용": "[getspeakup.app/windows](https://getspeakup.app/windows/)"
          },
          {
            "항목": "iPhone",
            "내용": "[App Store의 SpeakUp Dictation](https://apps.apple.com/kr/app/speakup-dictation/id6761625487), 무료"
          },
          {
            "항목": "가격(Mac·Windows)",
            "내용": "29 € 일회 결제, 구독 없음. 라이선스 하나로 두 운영체제, 최대 2대"
          },
          {
            "항목": "체험",
            "내용": "Mac 14일, Windows 베타 42일, 카드 불필요"
          },
          {
            "항목": "환불",
            "내용": "첫 페이지에 30일 환불 보장 안내"
          },
          {
            "항목": "개인정보",
            "내용": "[getspeakup.app/privacy](https://getspeakup.app/privacy)"
          }
        ],
        note: "가격은 유로 기준이며 부가세는 국가마다 다릅니다."
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        content: [
          "**SpeakUp에는 Apple Silicon Mac 또는 64비트 Windows PC가 필요하며, iPhone 앱은 휴대폰에서 바로 실행됩니다.**"
        ],
        items: [
          "Mac: Apple Silicon(M1 이상)의 macOS 14.6 이상. 8 GB용 저메모리 모드.",
          "Windows: 64비트 Windows 10/11, Intel 또는 AMD 프로세서, 마이크, 모델 로드 시 약 1 GB 메모리. 그래픽 카드 불필요. ARM PC는 [개발자](https://getspeakup.app/windows/)가 테스트하지 않았습니다.",
          "iPhone: [App Store](https://apps.apple.com/app/speakup-dictation/id6761625487) 기준 iOS 18.0 이상. 개발자의 iPhone 페이지는 아직 iOS 17로 안내합니다.",
          "다운로드: Windows 모델 약 670 MB(설치 파일 11 MB 별도), iPhone 모델 약 630 MB."
        ]
      },
      setup: {
        id: "setup",
        title: "SpeakUp 설정 방법",
        content: [
          "**[getspeakup.app](https://getspeakup.app) 또는 App Store에서만 내려받으세요. 단계는 개발자 페이지를 따릅니다.**"
        ],
        numberedItems: [
          "Mac 앱은 [getspeakup.app](https://getspeakup.app), Windows 베타는 [Windows 페이지](https://getspeakup.app/windows/), iPhone 앱은 [App Store](https://apps.apple.com/app/speakup-dictation/id6761625487)에서 받습니다.",
          "Windows에서는 Edge나 SmartScreen이 새 게시자라며 경고할 수 있습니다. 개발자는 설치 파일이 서명돼 있으며 \"유지\" 후 \"추가 정보\", \"실행\"을 선택하라고 안내합니다. getspeakup.app에서 받은 파일에만 그렇게 하세요.",
          "첫 실행 때 음성 모델을 내려받게 둡니다.",
          "Mac: 앱에 글이 입력되도록 손쉬운 사용 권한을 허용합니다. iPhone: 키보드를 추가하고 전체 접근을 허용합니다.",
          "Mac: Settings → Shortcuts에서 단축키를 바꿉니다. Windows 기본값은 오른쪽 Ctrl 두 번 누르기입니다.",
          "이름과 전문 용어를 단어 목록에 추가합니다(Mac: Settings → Lexicons)."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**SpeakUp은 자체 음성 모델을 내려받아 기기에서 실행합니다.**"
        ],
        items: [
          "Mac: Apple GPU와 Neural Engine에서 실행되는 Whisper(whisper.cpp).",
          "Windows: 프로세서에서 실행되는 NVIDIA 음성 모델. 두 번째 \"Accurate\" 모드는 출시 예정으로 안내됩니다.",
          "iPhone: NVIDIA Parakeet TDT v3를 추가 학습한 Parakeet Ultra(Neural Engine).",
          "개발자에 따르면 앱은 말한 그대로 받아쓰며 AI로 다시 쓰지 않습니다."
        ]
      },
      features: {
        id: "key-features",
        title: "기능",
        content: [
          "**아래 기능은 개발자 페이지와 릴리스 노트에 나온 내용입니다.**"
        ],
        items: [
          "**단축키 받아쓰기.** 한 번 눌러 녹음하고 다시 눌러 삽입하며 단축키를 바꿀 수 있습니다.",
          "**언어.** 자동 언어 감지를 내세웁니다.",
          "**단어 목록.** 이름과 용어의 표기를 등록하고 텍스트로 가져오고 내보냅니다.",
          "**클립보드.** 1.0.34부터 받아쓰기 전에 복사한 내용이 남습니다.",
          "**대상 앱이 없을 때.** 대상이 닫혔으면 다른 곳에 붙이지 않고 클립보드에 둡니다.",
          "**iPhone 키보드.** 마이크 키가 있는 전체 키보드. 모델은 약 630 MB.",
          "**Windows(베타).** 대부분의 앱에서 오른쪽 Ctrl 두 번 누르기. 녹음당 최대 2분."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**이메일과 문서.** 입력란에 커서를 두고 단축키를 누른 뒤 말합니다.",
          "**이름과 전문 용어.** Mac에서 고객명이나 거리명을 \"Add New Word\"로 추가하면 원하는 표기로 입력됩니다.",
          "**iPhone 메시지.** SpeakUp 키보드로 바꾸고 마이크를 눌러 말합니다.",
          "**언어 전환.** 그냥 말하면 Mac·Windows 앱이 언어를 감지합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**Mac에서 손쉬운 사용 권한이 없음.** 글이 클립보드에 남으므로 ⌘V로 붙여 넣고 권한을 허용하세요.",
          "**관리자 권한으로 실행한 Windows 앱에서 단축키 사용.** SpeakUp이 감지하지 못합니다.",
          "**Windows 녹음 하나에 루마니아어와 영어를 섞기.** [개발자](https://getspeakup.app/windows/)에 따르면 일부 단어가 키릴 문자로 나올 수 있으니 따로 녹음하세요.",
          "**말하는 사람 옆에서 받아쓰기.** Windows에서는 그 사람의 말이 섞일 수 있습니다.",
          "**iPhone에서 60초를 넘겨 말하기.** 마이크를 다시 누르세요."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터와 개인정보",
        content: [
          "**개인정보 처리방침에 따르면 오디오는 기기를 벗어나지 않고 처리 후 폐기되며, Mac 앱은 받아쓴 내용을 저장하지 않습니다.**",
          "Mac 앱은 최초 모델 다운로드(getspeakup.app, 대체 경로 Hugging Face), 끌 수 있는 업데이트 확인, 라이선스, 사용 신호를 위해 연결합니다. Windows 앱도 비슷하게 연결하며, 받아쓴 글은 없고 대상 앱 이름이 담긴 진단 로그를 보관합니다. 로그는 사용자가 보낼 때만 전송됩니다. 선택 사항인 의견 메시지는 AI 서비스로 요약되어 Cloudflare에 저장됩니다. iPhone의 기기 내 진단 로그에는 당일 받아쓰기마다 앞 50자가 남고, 자동 정리나 단어 목록으로 수정된 경우에는 변경 전후의 글도 남습니다. [정책](https://getspeakup.app/privacy)에 따르면 전송되지 않지만 iPhone 백업에 포함될 수 있습니다."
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
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Superwhisper](/ko/power-local-llm/superwhisper-review)",
            "플랫폼": "Mac, Windows, Linux, iOS, Android",
            "가격 / 라이선스": "부분 유료 / 비공개",
            "주요 차이": "로컬·클라우드 모델, 더 많은 플랫폼"
          },
          {
            "앱": "[VoiceInk](/ko/power-local-llm/voiceink-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "유료 / GPL-3.0",
            "주요 차이": "GPL 소스 제공"
          },
          {
            "앱": "[Handy](/ko/power-local-llm/handy-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "무료 오픈소스"
          }
        ],
        note: "현재 가격은 각 개발자 사이트에서 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "체험 기간이 끝나면 어떻게 되나요?",
            a: "개발자에 따르면 라이선스를 살 때까지 녹음이 중단되며 설정은 유지됩니다."
          },
          {
            q: "SpeakUp이 AI로 글을 다시 쓰나요?",
            a: "개발자에 따르면 아닙니다. 단어 목록은 등록한 단어만 고치며 AI 재작성은 없습니다."
          },
          {
            q: "Windows 버전이 있나요?",
            a: "네, 2026년 12월부터 Windows 10·11용 [공개 베타](https://getspeakup.app/windows/)가 있습니다. 라이선스 하나로 Mac과 Windows에서 씁니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: [
          "SpeakUp은 오디오를 기기에 둔 채 Mac이나 Windows에서 간단히 받아쓰고 한 번만 결제하려는 사람에게 맞으며, 무료 iPhone 키보드도 있습니다. 대신 비공개 소스이고 Windows 앱은 아직 베타이며 Android 앱은 예고 단계이고 사용 신호를 끌 수 없습니다. 외부 연결이 전혀 없어야 한다면 네트워크 모니터로 먼저 확인하세요."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[SpeakUp 홈페이지](https://getspeakup.app): 기능, 가격, 요구 사항, 2027년 1월 1일 확인.",
          "[Windows용 SpeakUp](https://getspeakup.app/windows/): 베타 요구 사항과 언어, 2027년 1월 1일 확인.",
          "[iPhone용 SpeakUp](https://getspeakup.app/ios/): iPhone 모델과 언어, 2027년 1월 1일 확인.",
          "[SpeakUp 릴리스 노트](https://getspeakup.app/releases/): 버전 날짜, 2027년 1월 1일 확인.",
          "[SpeakUp 개인정보 처리방침](https://getspeakup.app/privacy): 연결과 데이터, 2027년 1월 1일 확인.",
          "[SpeakUp 이용약관](https://getspeakup.app/terms): 라이선스와 정확도 고지, 2027년 1월 1일 확인.",
          "[App Store의 SpeakUp Dictation](https://apps.apple.com/app/speakup-dictation/id6761625487): iOS 요구 사항과 버전, 2027년 1월 1일 확인.",
          "[SpeakUp 법적 고지](https://getspeakup.app/impressum): 운영자 주소, 2027년 1월 1일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Superwhisper 리뷰](/ko/power-local-llm/superwhisper-review): 로컬·클라우드 모델 받아쓰기.",
          "[VoiceInk 리뷰](/ko/power-local-llm/voiceink-review): GPL Mac 받아쓰기 앱.",
          "[Handy 리뷰](/ko/power-local-llm/handy-review): 무료 오픈소스 데스크톱 받아쓰기.",
          "[로컬 AI 앱 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
