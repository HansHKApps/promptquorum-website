// KeySay Review: iPhone voice keyboard with on-device speech models, Allow Full Access and daily free minutes (FeatureAppPost)
// Slug: keysay-review
// Companion to: diction-review, hovor-review, blitztext-review, openwhispr-review
// Sources (all read 2026-12-26, no hands-on testing): App Store listing id6762168533 (US plus DE/FR/ES/JP/BR/KR storefronts for in-app prices) and the iTunes lookup API
// (version 1.80, currentVersionReleaseDate 2026-11-23), keysay.app (home, /keysay-vs-apple-dictation, /offline-dictation-iphone, /is-iphone-dictation-private, privacy policy
// effective 2026-10-26), Hugging Face model card FermionResearch/Phonon-2. Seller MARINER COMPUTING, LLC; no address or country in the privacy policy: no HQ flag.
// Currency: in-app prices from each storefront (DE/FR/ES EUR, JP JPY, BR BRL, KR KRW); zh and ar stay USD.
// geo-translation: APPLIED (8 locales). ja local example: JP App Store price; ko local example: KR App Store price.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://keysay.app",
    nugget: {
      angle: "two on-device speech models, works offline",
      fact: "Per its maker, KeySay runs Whisper (built in) and the optional Phonon-2 model entirely on the iPhone, including in airplane mode.",
      sourceUrl: "https://keysay.app",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-26",
    dateModified: "2026-12-26",
    next_refresh_due: "2027-06-26",
    theme: "Voice, Speech & Multimodal",
    title: "KeySay Review: iPhone Voice Keyboard That Works Offline",
    seoTitle: "KeySay Review: Offline Voice Keyboard for iPhone",
    intro: "KeySay is an iPhone and iPad voice keyboard that, per its maker, turns speech into text with speech models on the device. This review covers setup, the two models, usage, common mistakes, prices and alternatives, based on the App Store listing, website and privacy policy read on 1 January 2027.",
    metaDescription: "KeySay review: per its maker, this iPhone voice keyboard recognizes speech on the device with Whisper or Phonon-2, even offline. Setup and prices.",
    twitterDescription: "KeySay review: per its maker, this iPhone voice keyboard recognizes speech on the device with Whisper or Phonon-2, even offline. Setup and prices.",
    audience: "iPhone owners who want to know whether KeySay really keeps dictation on the phone, what Allow Full Access means, what the free tier covers, and which claims the sources leave unconfirmed.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "KeySay review",
    targetKeywords: [
      "keysay review",
      "keysay app",
      "keysay private dictation",
      "keysay iphone keyboard",
      "keysay full access",
      "keysay price",
      "keysay offline dictation"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad"
    ],
    leadAnswerBlock: "**KeySay is an iPhone and iPad voice keyboard that, per its maker, recognizes speech on the device, so you can dictate even in airplane mode.** Whisper is built in and the English model Phonon-2 is an optional download. Version 1.80 of 23 November 2026 is free with a daily allowance; unlimited use is a $9.99 one-time unlock.",
    quickAnswerTop: {
      en: {
        question: "Does KeySay need an internet connection?",
        answer: "No, per its maker: speech recognition runs on the iPhone, including in airplane mode.",
        bullets: [
          "The network is used for the optional Phonon-2 download and the purchase check with Apple.",
          "The keyboard needs Allow Full Access, because the KeySay app does the listening.",
          "Free use is limited to 5 minutes a day; unlimited costs $9.99 once or $1.99 a month in the US store.",
          "The app needs iOS 17; Phonon-2 needs iOS 18."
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
        label: "Before You Install KeySay",
        anchor: "before-you-install"
      },
      {
        label: "What Is KeySay?",
        anchor: "what-is-keysay"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Install and Set Up KeySay",
        anchor: "setup"
      },
      {
        label: "Hardware and System Requirements",
        anchor: "requirements"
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
            text: "KeySay is an iPhone and iPad voice keyboard that, per its maker, converts speech to text with Whisper models running on the device."
          },
          {
            type: "plain-terms",
            text: "You install the app, add its keyboard in Settings, allow Full Access, and dictate into any app while the KeySay app stays open in the background, according to the maker."
          }
        ],
        items: [
          "Standout: two on-device speech models, Whisper built in and Phonon-2 for English, both usable offline per the maker.",
          "Layouts: Voice Only, or QWERTY plus Voice with autocorrect.",
          "Price: free with a daily allowance; $9.99 once or $1.99 a month for unlimited dictation on the US store.",
          "Maintenance: version 1.80 of 23 November 2026; first released 22 July 2026.",
          "Maker: MARINER COMPUTING, LLC; the privacy policy gives no address or country."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested: PromptQuorum has not installed or run KeySay. Privacy, offline and accuracy statements are the maker’s own."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install KeySay",
        content: "**The keyboard needs Allow Full Access and the KeySay app running in the background, so decide about both before you install.**",
        items: [
          "Full Access: iOS does not let keyboards use the microphone, so the KeySay app listens and passes the text to the keyboard, per the [App Store listing](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533).",
          "Background app: the maker’s [offline dictation guide](https://keysay.app/offline-dictation-iphone/) says to leave KeySay running while you dictate.",
          "Daily limit: the [comparison page](https://keysay.app/keysay-vs-apple-dictation/) gives 5 free minutes every day.",
          "Privacy: the no-server, no-analytics and offline statements come from the [privacy policy](https://keysay.app/privacy.html) and listing; no source code was found to check them.",
          "Alternatives: [Diction](/power-local-llm/diction-review), [Hovor](/power-local-llm/hovor-review) or [Blitztext](/power-local-llm/blitztext-review)."
        ],
        note: "Sources read on 1 January 2027."
      },
      overview: {
        id: "what-is-keysay",
        title: "What Is KeySay?",
        content: [
          "**KeySay is a system keyboard for iPhone and iPad that replaces typing with dictation, using speech models that run on the device.** Per its website, it has a Voice Only layout and a QWERTY plus Voice layout, built-in autocorrect, custom vocabulary and your own word fixes.",
          "It is sold on the [App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533) by MARINER COMPUTING, LLC and described on [keysay.app](https://keysay.app). Whisper from OpenAI is built in; Phonon-2, an English model from Fermion Research, can be downloaded inside the app. On iPhones with Apple Intelligence, the listing says Apple’s on-device model can fix misheard words and remove filler words."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**KeySay is installed from the App Store; no other download is offered.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "iPhone and iPad",
            "How to get it": "[App Store listing](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533)"
          },
          {
            Option: "Website",
            "How to get it": "[keysay.app](https://keysay.app)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[keysay.app/privacy.html](https://keysay.app/privacy.html)"
          },
          {
            Option: "Price on the US App Store",
            "How to get it": "Free with a daily allowance; Unlimited Dictation $9.99 once; Unlimited Monthly $1.99"
          }
        ],
        note: "Version reviewed: 1.80, dated 23 November 2026, the latest App Store update on 1 January 2027. The download is 198.7 MB per the listing; Phonon-2 is a separate download. Prices are those shown on the US store on 1 January 2027 and can differ by country."
      },
      setup: {
        id: "setup",
        title: "Install and Set Up KeySay",
        content: "**Install the app, add its keyboard and allow Full Access.**",
        numberedItems: [
          "Install KeySay from the [App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533).",
          "Open KeySay and follow the setup checklist for microphone access and the speech model.",
          "Go to Settings › General › Keyboard › Keyboards › Add New Keyboard and choose KeySay.",
          "Allow Full Access for the KeySay keyboard.",
          "In any app, tap the globe key to switch to KeySay, then tap to dictate.",
          "Optional: download Phonon-2 inside the app while you are online."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Hardware and System Requirements",
        content: "**KeySay needs iOS 17 or later; the optional Phonon-2 model needs iOS 18 or later.**",
        columns: [
          "Item",
          "Detail"
        ],
        rows: [
          {
            Item: "Device",
            Detail: "iPhone and iPad; the listing also names iPod touch"
          },
          {
            Item: "iOS version",
            Detail: "17.0 or later; Phonon-2 needs iOS 18"
          },
          {
            Item: "Keyboard setup",
            Detail: "Add KeySay under Keyboards and allow Full Access"
          },
          {
            Item: "Download size",
            Detail: "198.7 MB; Phonon-2 is a separate download"
          },
          {
            Item: "Smart cleanup",
            Detail: "iPhones with Apple Intelligence"
          }
        ],
        note: "The maker publishes no minimum RAM figure and no list of dictation languages."
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: "**Both speech models run on the iPhone, per the maker.**",
        items: [
          "**Whisper (OpenAI):** built in and ready after installation.",
          "**Phonon-2 (Fermion Research):** an optional English model downloaded inside the app; see its [model card](https://huggingface.co/FermionResearch/Phonon-2).",
          "**Apple’s on-device model:** on iPhones with Apple Intelligence it can fix misheard words and remove filler words.",
          "**Offline:** download Phonon-2 once while online; dictation then works without a connection."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**These features come from the App Store listing, the website and the release notes.**"
        ],
        items: [
          "**Voice keyboard.** Works as a system keyboard in apps such as Messages, Mail, Notes and Safari, with a Voice Only or a QWERTY plus Voice layout.",
          "**Local speech models.** Whisper built in and Phonon-2 as an optional download, both described as running on the iPhone.",
          "**Offline use.** The maker says dictation works with no connection, including in airplane mode.",
          "**Vocabulary and fixes.** Custom vocabulary for names and jargon, and your own corrections for words it mishears.",
          "**Smart cleanup.** On iPhones with Apple Intelligence, Apple’s on-device model corrects misheard words and removes filler words, per the listing.",
          "**Typing aids.** Autocorrect, emoji search and a trackpad space bar; the 1.80 release notes add a new look and landscape typing."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "**Messages, Mail, Notes, Safari:** switch with the globe key and dictate where you would type.",
          "**Voice Only layout:** for mostly spoken text; QWERTY plus Voice lets you type and talk in turns.",
          "**Names and jargon:** add them to the custom vocabulary.",
          "**Repeated errors:** tell KeySay which word it mishears and what you meant.",
          "**Offline check:** turn on airplane mode, open Notes and dictate a sentence."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Closing the KeySay app:** the keyboard depends on it; leave it running in the background ([guide](https://keysay.app/offline-dictation-iphone/)).",
          "**Skipping Allow Full Access:** without it the text cannot be handed to the keyboard.",
          "**Forgetting the globe key:** adding the keyboard does not switch to it; select it in the app you are typing in.",
          "**Downloading Phonon-2 offline:** the download needs a connection and iOS 18.",
          "**Using Phonon-2 for other languages:** the maker describes it as an English model."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Per its privacy policy, effective 26 October 2026, KeySay collects no personal information, has no accounts, and keeps settings and downloaded speech models on the device.** Purchases are handled by Apple, and the app checks its purchase status with Apple directly.",
          "The only other network use the policy names is the optional Phonon-2 download, where the hosting service may see standard technical information such as an IP address. The App Store privacy label reads “Data Not Collected”. The maker also says there are no ads, analytics or tracking."
        ],
        callouts: [
          {
            type: "note",
            text: "iOS shows its standard warning for keyboards that ask for Full Access. These privacy points are the maker’s statements."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**iPhone owners who dictate often** and want a voice-first keyboard instead of Apple’s microphone button.",
          "**People who care where speech is processed** and are willing to rely on the maker’s statements and test them in airplane mode.",
          "**Users who prefer a one-time purchase** to a subscription, with a monthly plan as the alternative."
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
            App: "[Diction](/power-local-llm/diction-review)",
            Platforms: "iPhone",
            "Price / license": "Free / MIT (server only)",
            "Key difference": "Voice keyboard with an open-source speech server you can run yourself; text for its AI tools can still go to its cloud"
          },
          {
            App: "[Hovor](/power-local-llm/hovor-review)",
            Platforms: "Mac, iPhone, Windows (beta)",
            "Price / license": "Free up to 2,000 words a week / closed source",
            "Key difference": "Dictation app that uses the cloud by default, with optional on-device models"
          },
          {
            App: "[Blitztext](/power-local-llm/blitztext-review)",
            Platforms: "Mac, iPhone, Windows (beta)",
            "Price / license": "Free / MIT",
            "Key difference": "Open-source dictation app with on-device speech models and writing modes"
          },
          {
            App: "[OpenWhispr](/power-local-llm/openwhispr-review)",
            Platforms: "Mac, Windows, Linux, iPhone",
            "Price / license": "Free local dictation / MIT",
            "Key difference": "Dictation and meeting notes with local Whisper or Parakeet models or a cloud provider"
          },
          {
            App: "Apple Dictation",
            Platforms: "iPhone, iPad",
            "Price / license": "Free, built in",
            "Key difference": "On the device or by Apple, depending on settings"
          }
        ],
        note: "Competitor details change often; confirm each app’s price, license and platforms on its own listing."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Why does KeySay ask for Allow Full Access?",
            a: "Per the listing, iOS does not let keyboards use the microphone, so the KeySay app listens and hands the text to the keyboard, and that hand-off needs Full Access. The maker says it has no servers to send anything to."
          },
          {
            q: "How much does KeySay cost?",
            a: "On the US App Store the app is free with a daily allowance of 5 minutes, and unlimited dictation costs $9.99 once or $1.99 a month. Prices differ by country."
          },
          {
            q: "Does KeySay work in airplane mode?",
            a: "Yes, per the maker, because speech recognition runs on the iPhone. Dictate a sentence into Notes in airplane mode to check."
          },
          {
            q: "Which speech models does KeySay use?",
            a: "Whisper from OpenAI is built in, and Phonon-2, an English model from Fermion Research, is an optional download that needs iOS 18 or later."
          },
          {
            q: "What is the latest version of KeySay?",
            a: "The App Store lists version 1.80, dated 23 November 2026, checked on 1 January 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "KeySay is worth trying if you want a voice-first iPhone keyboard that, per its maker, keeps speech recognition on the phone and offers a one-time purchase. Check that you accept Allow Full Access, a background app, closed source and 5 free minutes a day. Start with non-sensitive text and try airplane mode yourself."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[KeySay on the App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533) — version 1.80, prices, requirements and privacy label.",
          "[KeySay website](https://keysay.app) — models, layouts and price.",
          "[KeySay vs Apple Dictation](https://keysay.app/keysay-vs-apple-dictation/) — free daily minutes.",
          "[Offline dictation guide](https://keysay.app/offline-dictation-iphone/) — setup steps and the background app.",
          "[KeySay privacy policy](https://keysay.app/privacy.html) — effective 26 October 2026.",
          "[Phonon-2 model card](https://huggingface.co/FermionResearch/Phonon-2) — the optional English model."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Diction Review](/power-local-llm/diction-review) — an iPhone voice keyboard with an open-source speech server.",
          "[Hovor Review](/power-local-llm/hovor-review) — a dictation app for Mac and iPhone.",
          "[Blitztext Review](/power-local-llm/blitztext-review) — an open-source dictation app for Mac and iPhone.",
          "[OpenWhispr Review](/power-local-llm/openwhispr-review) — dictation and meeting notes with local models."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "KeySay Review: iPhone Voice Keyboard That Works Offline",
      description: "KeySay review: per its maker, this iPhone voice keyboard recognizes speech on the device with Whisper or Phonon-2, even offline. Setup and prices.",
      url: "https://www.promptquorum.com/power-local-llm/keysay-review",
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
        audienceType: "iPhone owners evaluating a voice keyboard with on-device speech models"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "KeySay",
          url: "https://keysay.app",
          applicationCategory: "ProductivityApplication",
          operatingSystem: "iOS",
          softwareVersion: "1.80",
          offers: {
            "@type": "Offer",
            price: 0,
            priceCurrency: "USD"
          }
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/keysay-review"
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
          name: "KeySay Review",
          item: "https://www.promptquorum.com/power-local-llm/keysay-review"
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
    title: "KeySay-Rezension: iPhone-Sprachtastatur, die offline geht",
    seoTitle: "KeySay-Rezension: Sprachtastatur, die offline geht",
    intro: "KeySay ist eine Sprachtastatur für iPhone und iPad, die laut Hersteller Sprache mit Modellen auf dem Gerät in Text umwandelt. Diese Rezension behandelt Einrichtung, die zwei Modelle, Nutzung, häufige Fehler, Preise und Alternativen anhand von App-Store-Eintrag, Website und Datenschutzerklärung, gelesen am 1. Januar 2027.",
    metaDescription: "KeySay-Rezension: Laut Hersteller erkennt diese iPhone-Tastatur Sprache mit Whisper oder Phonon-2 direkt am Gerät, auch offline. Einrichtung und Preise.",
    twitterDescription: "KeySay-Rezension: Laut Hersteller erkennt diese iPhone-Tastatur Sprache mit Whisper oder Phonon-2 direkt am Gerät, auch offline. Einrichtung und Preise.",
    audience: "iPhone-Besitzer, die wissen wollen, ob KeySay das Diktieren wirklich auf dem Telefon hält, was „Vollen Zugriff erlauben“ bedeutet, was der Gratis-Tarif abdeckt und welche Aussagen die Quellen offenlassen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "KeySay Rezension",
    targetKeywords: [
      "keysay rezension",
      "keysay review",
      "keysay app",
      "keysay private dictation",
      "keysay iphone tastatur",
      "keysay voller zugriff",
      "keysay preis",
      "keysay offline diktieren"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad"
    ],
    leadAnswerBlock: "**KeySay ist eine Sprachtastatur für iPhone und iPad, die laut Hersteller Sprache auf dem Gerät erkennt, sodass Sie auch im Flugmodus diktieren können.** Whisper ist eingebaut, das englische Modell Phonon-2 ein optionaler Download. Version 1.80 vom 23. November 2026 ist mit Tageskontingent kostenlos; unbegrenzt kostet sie einmalig 9,99 €.",
    quickAnswerTop: {
      de: {
        question: "Braucht KeySay eine Internetverbindung?",
        answer: "Nein, laut Hersteller: Die Spracherkennung läuft auf dem iPhone, auch im Flugmodus.",
        bullets: [
          "Das Netz wird für den optionalen Phonon-2-Download und die Kaufprüfung bei Apple genutzt.",
          "Die Tastatur braucht „Vollen Zugriff erlauben“, weil die KeySay-App zuhört.",
          "Kostenlos sind 5 Minuten am Tag; unbegrenzt 9,99 € einmalig oder 1,99 € im Monat (deutscher Store).",
          "Die App braucht iOS 17, Phonon-2 iOS 18."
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
        label: "Vor der Installation von KeySay",
        anchor: "before-you-install"
      },
      {
        label: "Was ist KeySay?",
        anchor: "what-is-keysay"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "KeySay installieren und einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware- und Systemanforderungen",
        anchor: "requirements"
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
            text: "KeySay ist eine Sprachtastatur für iPhone und iPad, die laut Hersteller Sprache mit Whisper-Modellen auf dem Gerät in Text umwandelt."
          },
          {
            type: "plain-terms",
            text: "Sie installieren die App, fügen die Tastatur in den Einstellungen hinzu, erlauben den vollen Zugriff und diktieren in jede App, während die KeySay-App laut Hersteller im Hintergrund geöffnet bleibt."
          }
        ],
        items: [
          "Besonderheit: zwei Sprachmodelle auf dem Gerät, Whisper eingebaut und Phonon-2 für Englisch, laut Hersteller beide offline.",
          "Layouts: nur Sprache oder QWERTZ/QWERTY plus Sprache mit Autokorrektur.",
          "Preis: kostenlos mit Tageskontingent; 9,99 € einmalig oder 1,99 € monatlich für unbegrenztes Diktieren.",
          "Pflege: Version 1.80 vom 23. November 2026; erstmals erschienen am 22. Juli 2026.",
          "Anbieter: MARINER COMPUTING, LLC; die Datenschutzerklärung nennt keine Anschrift und kein Land."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst getestet: PromptQuorum hat KeySay weder installiert noch ausgeführt. Angaben zu Datenschutz, Offline-Betrieb und Genauigkeit stammen vom Hersteller."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von KeySay",
        content: "**Die Tastatur braucht vollen Zugriff und die KeySay-App im Hintergrund; entscheiden Sie beides vor der Installation.**",
        items: [
          "Voller Zugriff: iOS erlaubt Tastaturen kein Mikrofon, daher hört die KeySay-App zu und übergibt den Text an die Tastatur, laut [App-Store-Eintrag](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533).",
          "App im Hintergrund: Laut [Offline-Anleitung](https://keysay.app/offline-dictation-iphone/) soll KeySay beim Diktieren geöffnet bleiben.",
          "Tageslimit: Die [Vergleichsseite](https://keysay.app/keysay-vs-apple-dictation/) nennt 5 Gratisminuten pro Tag.",
          "Datenschutz: Die Aussagen „kein Server, keine Analyse, offline“ stammen aus [Datenschutzerklärung](https://keysay.app/privacy.html) und Store-Eintrag; Quellcode zur Prüfung wurde nicht gefunden.",
          "Alternativen: [Diction](/de/power-local-llm/diction-review), [Hovor](/de/power-local-llm/hovor-review) oder [Blitztext](/de/power-local-llm/blitztext-review)."
        ],
        note: "Quellen gelesen am 1. Januar 2027."
      },
      overview: {
        id: "what-is-keysay",
        title: "Was ist KeySay?",
        content: [
          "**KeySay ist eine Systemtastatur für iPhone und iPad, die das Tippen durch Diktieren ersetzt und dafür Sprachmodelle nutzt, die auf dem Gerät laufen.** Laut Website gibt es ein Layout nur für Sprache und ein QWERTY-plus-Sprache-Layout, dazu Autokorrektur, eigenes Vokabular und eigene Wortkorrekturen.",
          "Verkauft wird sie im [App Store](https://apps.apple.com/de/app/keysay-private-dictation/id6762168533) von MARINER COMPUTING, LLC und beschrieben auf [keysay.app](https://keysay.app). Whisper von OpenAI ist eingebaut; Phonon-2, ein englisches Modell von Fermion Research, lässt sich in der App herunterladen. Auf iPhones mit Apple Intelligence kann laut Eintrag das Apple-Modell auf dem Gerät falsch verstandene Wörter korrigieren und Füllwörter entfernen."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**KeySay wird über den App Store installiert; einen anderen Download gibt es nicht.**"
        ],
        columns: [
          "Möglichkeit",
          "So bekommen Sie sie"
        ],
        rows: [
          {
            "Möglichkeit": "iPhone und iPad",
            "So bekommen Sie sie": "[App-Store-Eintrag](https://apps.apple.com/de/app/keysay-private-dictation/id6762168533)"
          },
          {
            "Möglichkeit": "Website",
            "So bekommen Sie sie": "[keysay.app](https://keysay.app)"
          },
          {
            "Möglichkeit": "Datenschutzerklärung",
            "So bekommen Sie sie": "[keysay.app/privacy.html](https://keysay.app/privacy.html)"
          },
          {
            "Möglichkeit": "Preis im deutschen App Store",
            "So bekommen Sie sie": "Kostenlos mit Tageskontingent; Unlimited Dictation 9,99 € einmalig; Unlimited Monthly 1,99 €"
          }
        ],
        note: "Geprüfte Version: 1.80 vom 23. November 2026, am 1. Januar 2027 die neueste Aktualisierung im App Store. Der Download umfasst laut Eintrag 198,7 MB; Phonon-2 ist ein separater Download. Die Preise zeigte der deutsche App Store am 1. Januar 2027; sie können sich ändern."
      },
      setup: {
        id: "setup",
        title: "KeySay installieren und einrichten",
        content: "**Installieren Sie die App, fügen Sie die Tastatur hinzu und erlauben Sie vollen Zugriff.**",
        numberedItems: [
          "KeySay aus dem [App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533) installieren.",
          "KeySay öffnen und der Einrichtungsliste für Mikrofonzugriff und Sprachmodell folgen.",
          "Einstellungen › Allgemein › Tastatur › Tastaturen › Tastatur hinzufügen öffnen und KeySay wählen.",
          "Für die KeySay-Tastatur „Vollen Zugriff erlauben“ aktivieren.",
          "In einer App mit der Globus-Taste zu KeySay wechseln und zum Diktieren tippen.",
          "Optional: Phonon-2 in der App herunterladen, solange Sie online sind."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Hardware- und Systemanforderungen",
        content: "**KeySay braucht iOS 17 oder neuer; das optionale Modell Phonon-2 iOS 18 oder neuer.**",
        columns: [
          "Punkt",
          "Angabe"
        ],
        rows: [
          {
            Punkt: "Gerät",
            Angabe: "iPhone und iPad; der Eintrag nennt auch iPod touch"
          },
          {
            Punkt: "iOS-Version",
            Angabe: "17.0 oder neuer; Phonon-2 ab iOS 18"
          },
          {
            Punkt: "Tastatur",
            Angabe: "KeySay hinzufügen, vollen Zugriff erlauben"
          },
          {
            Punkt: "Downloadgröße",
            Angabe: "198,7 MB; Phonon-2 separat"
          },
          {
            Punkt: "Textbereinigung",
            Angabe: "iPhones mit Apple Intelligence"
          }
        ],
        note: "Der Hersteller nennt weder ein Mindest-RAM noch eine Liste der Diktiersprachen."
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: "**Beide Sprachmodelle laufen laut Hersteller auf dem iPhone.**",
        items: [
          "**Whisper (OpenAI):** eingebaut und nach der Installation bereit.",
          "**Phonon-2 (Fermion Research):** optionales englisches Modell, in der App herunterzuladen; siehe [Model Card](https://huggingface.co/FermionResearch/Phonon-2).",
          "**Apples Modell auf dem Gerät:** Auf iPhones mit Apple Intelligence kann es verhörte Wörter korrigieren und Füllwörter entfernen.",
          "**Offline:** Phonon-2 einmal online laden; danach geht das Diktieren ohne Verbindung."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Diese Funktionen stammen aus App-Store-Eintrag, Website und Versionshinweisen.**"
        ],
        items: [
          "**Sprachtastatur.** Läuft als Systemtastatur in Apps wie Nachrichten, Mail, Notizen und Safari, mit einem Layout nur für Sprache oder QWERTY plus Sprache.",
          "**Lokale Sprachmodelle.** Whisper eingebaut und Phonon-2 als optionaler Download; beide laufen laut Beschreibung auf dem iPhone.",
          "**Offline-Nutzung.** Laut Hersteller funktioniert das Diktieren ohne Verbindung, auch im Flugmodus.",
          "**Vokabular und Korrekturen.** Eigenes Vokabular für Namen und Fachbegriffe sowie eigene Korrekturen für falsch verstandene Wörter.",
          "**Intelligente Bereinigung.** Auf iPhones mit Apple Intelligence korrigiert Apples Modell auf dem Gerät falsch verstandene Wörter und entfernt Füllwörter, laut Eintrag.",
          "**Tipphilfen.** Autokorrektur, Emoji-Suche und eine Trackpad-Leertaste; die Release Notes zu 1.80 nennen ein neues Aussehen und das Tippen im Querformat."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**Nachrichten, Mail, Notizen, Safari:** mit der Globus-Taste wechseln und dort diktieren, wo Sie tippen würden.",
          "**Nur-Sprache-Layout:** für vorwiegend Gesprochenes; QWERTY plus Sprache erlaubt abwechselnd tippen und sprechen.",
          "**Namen und Fachbegriffe:** ins eigene Vokabular aufnehmen.",
          "**Wiederkehrende Fehler:** KeySay sagen, welches Wort falsch verstanden wird und was gemeint war.",
          "**Offline-Probe:** Flugmodus einschalten, Notizen öffnen und einen Satz diktieren."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**KeySay-App beenden:** Die Tastatur hängt von ihr ab; lassen Sie sie im Hintergrund laufen ([Anleitung](https://keysay.app/offline-dictation-iphone/)).",
          "**Vollen Zugriff nicht erlauben:** Dann kann der Text nicht an die Tastatur übergeben werden.",
          "**Globus-Taste vergessen:** Hinzufügen allein wechselt nicht zu KeySay.",
          "**Phonon-2 offline laden wollen:** Der Download braucht Verbindung und iOS 18.",
          "**Phonon-2 für andere Sprachen nutzen:** Laut Hersteller ist es ein englisches Modell."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Datenschutzerklärung, gültig ab 26. Oktober 2026, erhebt KeySay keine personenbezogenen Daten, hat keine Konten und speichert Einstellungen und heruntergeladene Sprachmodelle auf dem Gerät.** Käufe wickelt Apple ab, und die App prüft den Kaufstatus direkt bei Apple.",
          "Die einzige weitere Netzwerknutzung, die die Erklärung nennt, ist der optionale Download von Phonon-2; dabei kann der Hosting-Dienst übliche technische Angaben wie die IP-Adresse sehen. Das Datenschutzlabel im App Store lautet „Daten nicht erfasst“. Der Hersteller sagt außerdem, es gebe keine Werbung, keine Analyse und kein Tracking."
        ],
        callouts: [
          {
            type: "note",
            text: "iOS zeigt bei Tastaturen mit vollem Zugriff seinen üblichen Warnhinweis. Die Datenschutzangaben stammen vom Hersteller."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich die App eignet",
        items: [
          "**iPhone-Besitzer, die oft diktieren** und eine Tastatur für Sprache statt Apples Mikrofontaste wollen.",
          "**Menschen, denen der Verarbeitungsort der Sprache wichtig ist** und die sich auf Herstellerangaben stützen und sie selbst im Flugmodus testen.",
          "**Nutzer, die einen Einmalkauf einem Abo vorziehen**, mit einem Monatsplan als Alternative."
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
            App: "[Diction](/de/power-local-llm/diction-review)",
            Plattformen: "iPhone",
            "Preis / Lizenz": "Kostenlos / MIT (nur Server)",
            Hauptunterschied: "Sprachtastatur mit quelloffenem Sprachserver zum Selbstbetrieb; Text für die KI-Werkzeuge kann trotzdem in die Cloud gehen"
          },
          {
            App: "[Hovor](/de/power-local-llm/hovor-review)",
            Plattformen: "Mac, iPhone, Windows (Beta)",
            "Preis / Lizenz": "Kostenlos bis 2.000 Wörter pro Woche / Closed Source",
            Hauptunterschied: "Diktier-App, die standardmäßig die Cloud nutzt, mit optionalen Modellen auf dem Gerät"
          },
          {
            App: "[Blitztext](/de/power-local-llm/blitztext-review)",
            Plattformen: "Mac, iPhone, Windows (Beta)",
            "Preis / Lizenz": "Kostenlos / MIT",
            Hauptunterschied: "Quelloffene Diktier-App mit Sprachmodellen auf dem Gerät und Schreibmodi"
          },
          {
            App: "[OpenWhispr](/de/power-local-llm/openwhispr-review)",
            Plattformen: "Mac, Windows, Linux, iPhone",
            "Preis / Lizenz": "Lokales Diktieren kostenlos / MIT",
            Hauptunterschied: "Diktieren und Besprechungsnotizen mit lokalen Whisper- oder Parakeet-Modellen oder einem Cloud-Anbieter"
          },
          {
            App: "Apple-Diktierfunktion",
            Plattformen: "iPhone, iPad",
            "Preis / Lizenz": "Kostenlos, integriert",
            Hauptunterschied: "Auf dem Gerät oder bei Apple, je nach Einstellung"
          }
        ],
        note: "Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen im jeweiligen Eintrag."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Warum verlangt KeySay vollen Zugriff?",
            a: "Laut Store-Eintrag erlaubt iOS Tastaturen kein Mikrofon; deshalb hört die KeySay-App zu und übergibt den Text an die Tastatur, und dafür ist der volle Zugriff nötig. Der Hersteller sagt, er habe keine Server, an die etwas gesendet werden könnte."
          },
          {
            q: "Was kostet KeySay?",
            a: "Im deutschen App Store ist die App mit 5 Minuten Tageskontingent kostenlos; unbegrenztes Diktieren kostet einmalig 9,99 € oder 1,99 € im Monat. Preise unterscheiden sich je nach Land."
          },
          {
            q: "Funktioniert KeySay im Flugmodus?",
            a: "Ja, laut Hersteller, weil die Erkennung auf dem iPhone läuft. Diktieren Sie zur Probe im Flugmodus einen Satz in Notizen."
          },
          {
            q: "Welche Sprachmodelle nutzt KeySay?",
            a: "Whisper von OpenAI ist eingebaut; Phonon-2, ein englisches Modell von Fermion Research, ist ein optionaler Download ab iOS 18."
          },
          {
            q: "Was ist die neueste Version von KeySay?",
            a: "Der App Store führt Version 1.80 vom 23. November 2026, geprüft am 1. Januar 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "KeySay lohnt einen Versuch, wenn Sie eine sprachzentrierte iPhone-Tastatur möchten, die laut Hersteller die Erkennung auf dem Telefon behält und einmalig bezahlt werden kann. Prüfen Sie, ob Sie vollen Zugriff, eine App im Hintergrund, geschlossenen Quellcode und 5 Gratisminuten am Tag akzeptieren. Beginnen Sie mit unkritischem Text und probieren Sie den Flugmodus selbst."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[KeySay im App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533) — Version 1.80, Preise, Anforderungen und Datenschutzlabel.",
          "[Website von KeySay](https://keysay.app) — Modelle, Layouts und Preis.",
          "[KeySay im Vergleich zum Apple-Diktat](https://keysay.app/keysay-vs-apple-dictation/) — Gratisminuten pro Tag.",
          "[Offline-Anleitung](https://keysay.app/offline-dictation-iphone/) — Einrichtung und App im Hintergrund.",
          "[Datenschutzerklärung](https://keysay.app/privacy.html) — gültig ab 26. Oktober 2026.",
          "[Model Card zu Phonon-2](https://huggingface.co/FermionResearch/Phonon-2) — das optionale englische Modell."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Diction Review](/de/power-local-llm/diction-review) — eine iPhone-Sprachtastatur mit quelloffenem Sprachserver.",
          "[Hovor Review](/de/power-local-llm/hovor-review) — eine Diktier-App für Mac und iPhone.",
          "[Blitztext Review](/de/power-local-llm/blitztext-review) — eine quelloffene Diktier-App für Mac und iPhone.",
          "[OpenWhispr Review](/de/power-local-llm/openwhispr-review) — Diktieren und Besprechungsnotizen mit lokalen Modellen."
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
    title: "Reseña de KeySay: teclado de voz iPhone que va sin red",
    seoTitle: "Reseña de KeySay: teclado de voz que va sin red",
    intro: "KeySay es un teclado de voz para iPhone y iPad que, según su creador, convierte la voz en texto con modelos en el dispositivo. Esta reseña cubre la instalación, los dos modelos, el uso, los errores frecuentes, los precios y las alternativas, a partir de la ficha de la App Store, la web y la política de privacidad leídas el 1 de enero de 2027.",
    metaDescription: "Reseña de KeySay: según su creador, este teclado para iPhone reconoce la voz en el dispositivo con Whisper o Phonon-2, incluso sin red. Precios.",
    twitterDescription: "Reseña de KeySay: según su creador, este teclado para iPhone reconoce la voz en el dispositivo con Whisper o Phonon-2, incluso sin red. Precios.",
    audience: "Dueños de iPhone que quieren saber si KeySay mantiene de verdad el dictado en el teléfono, qué significa «Permitir acceso completo», qué cubre el nivel gratuito y qué afirmaciones las fuentes dejan sin confirmar.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de KeySay",
    targetKeywords: [
      "reseña keysay",
      "keysay review",
      "keysay app",
      "keysay private dictation",
      "keysay teclado iphone",
      "keysay acceso completo",
      "keysay precio",
      "keysay dictado sin conexión"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad"
    ],
    leadAnswerBlock: "**KeySay es un teclado de voz para iPhone y iPad que, según su creador, reconoce la voz en el dispositivo, así que puedes dictar incluso en modo avión.** Whisper viene integrado y el modelo inglés Phonon-2 es una descarga opcional. La versión 1.80 del 23 de noviembre de 2026 es gratis con cupo diario; el uso ilimitado cuesta 9,99 € una sola vez.",
    quickAnswerTop: {
      es: {
        question: "¿KeySay necesita conexión a internet?",
        answer: "No, según su creador: el reconocimiento de voz se ejecuta en el iPhone, también en modo avión.",
        bullets: [
          "La red se usa para la descarga opcional de Phonon-2 y para comprobar la compra con Apple.",
          "El teclado necesita acceso total, porque quien escucha es la app KeySay.",
          "Gratis hasta 5 minutos al día; ilimitado 9,99 € una vez o 1,99 € al mes (tienda de España).",
          "La app necesita iOS 17 y Phonon-2, iOS 18."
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
        label: "Antes de instalar KeySay",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es KeySay?",
        anchor: "what-is-keysay"
      },
      {
        label: "Dónde conseguirla",
        anchor: "get-it"
      },
      {
        label: "Instalar y configurar KeySay",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware y sistema",
        anchor: "requirements"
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
            text: "KeySay es un teclado de voz para iPhone y iPad que, según su creador, convierte la voz en texto con modelos Whisper que se ejecutan en el dispositivo."
          },
          {
            type: "plain-terms",
            text: "Instalas la app, añades su teclado en Ajustes, permites el acceso completo y dictas en cualquier app mientras la app KeySay sigue abierta en segundo plano, según el creador."
          }
        ],
        items: [
          "Lo destacado: dos modelos de voz en el dispositivo, Whisper integrado y Phonon-2 para inglés, utilizables sin conexión según el creador.",
          "Disposiciones: solo voz, o QWERTY más voz con autocorrección.",
          "Precio: gratis con cupo diario; 9,99 € una vez o 1,99 € al mes para dictado ilimitado.",
          "Mantenimiento: versión 1.80 del 23 de noviembre de 2026; primer lanzamiento el 22 de julio de 2026.",
          "Editor: MARINER COMPUTING, LLC; la política de privacidad no indica dirección ni país."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin prueba propia: PromptQuorum no ha instalado ni ejecutado KeySay. Lo que se dice sobre privacidad, uso sin red y precisión es afirmación del creador."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar KeySay",
        content: "**El teclado necesita acceso total y la app KeySay en segundo plano: decide ambas cosas antes de instalarlo.**",
        items: [
          "Acceso total: iOS no permite que los teclados usen el micrófono, así que la app KeySay escucha y pasa el texto al teclado, según la [ficha de la App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533).",
          "App en segundo plano: la [guía sin conexión](https://keysay.app/offline-dictation-iphone/) pide dejar KeySay abierto mientras dictas.",
          "Límite diario: la [página comparativa](https://keysay.app/keysay-vs-apple-dictation/) indica 5 minutos gratis cada día.",
          "Privacidad: «sin servidores, sin analítica, sin conexión» procede de la [política de privacidad](https://keysay.app/privacy.html) y de la ficha; no se encontró código fuente para comprobarlo.",
          "Alternativas: [Diction](/es/power-local-llm/diction-review), [Hovor](/es/power-local-llm/hovor-review) o [Blitztext](/es/power-local-llm/blitztext-review)."
        ],
        note: "Fuentes leídas el 1 de enero de 2027."
      },
      overview: {
        id: "what-is-keysay",
        title: "¿Qué es KeySay?",
        content: [
          "**KeySay es un teclado de sistema para iPhone y iPad que sustituye la escritura por el dictado, con modelos de voz que se ejecutan en el dispositivo.** Según su web, tiene un diseño solo de voz y otro QWERTY más voz, además de autocorrección, vocabulario propio y correcciones de palabras a tu gusto.",
          "Se vende en la [App Store](https://apps.apple.com/es/app/keysay-private-dictation/id6762168533) por MARINER COMPUTING, LLC y se describe en [keysay.app](https://keysay.app). Whisper de OpenAI viene integrado; Phonon-2, un modelo en inglés de Fermion Research, se puede descargar dentro de la app. En iPhone con Apple Intelligence, la ficha dice que el modelo de Apple en el dispositivo puede corregir palabras mal entendidas y quitar muletillas."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Dónde conseguirla",
        content: [
          "**KeySay se instala desde la App Store; no se ofrece otra descarga.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirla"
        ],
        rows: [
          {
            "Opción": "iPhone y iPad",
            "Cómo conseguirla": "[Ficha de la App Store](https://apps.apple.com/es/app/keysay-private-dictation/id6762168533)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirla": "[keysay.app](https://keysay.app)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirla": "[keysay.app/privacy.html](https://keysay.app/privacy.html)"
          },
          {
            "Opción": "Precio en la App Store de España",
            "Cómo conseguirla": "Gratis con cupo diario; Unlimited Dictation 9,99 € una vez; Unlimited Monthly 1,99 €"
          }
        ],
        note: "Versión revisada: 1.80, del 23 de noviembre de 2026, la última actualización en la App Store el 1 de enero de 2027. La descarga ocupa 198,7 MB según la ficha; Phonon-2 se descarga aparte. Los precios son los de la tienda de España el 1 de enero de 2027 y pueden cambiar."
      },
      setup: {
        id: "setup",
        title: "Instalar y configurar KeySay",
        content: "**Instala la app, añade el teclado y permite el acceso total.**",
        numberedItems: [
          "Instala KeySay desde la [App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533).",
          "Abre KeySay y sigue la lista de configuración del micrófono y del modelo de voz.",
          "Ve a Ajustes › General › Teclado › Teclados › Añadir nuevo teclado y elige KeySay.",
          "Activa «Permitir acceso total» para el teclado KeySay.",
          "En cualquier app, cambia a KeySay con la tecla del globo y toca para dictar.",
          "Opcional: descarga Phonon-2 dentro de la app mientras tengas conexión."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos de hardware y sistema",
        content: "**KeySay necesita iOS 17 o posterior; el modelo opcional Phonon-2, iOS 18 o posterior.**",
        columns: [
          "Elemento",
          "Detalle"
        ],
        rows: [
          {
            Elemento: "Dispositivo",
            Detalle: "iPhone y iPad; la ficha cita también iPod touch"
          },
          {
            Elemento: "Versión de iOS",
            Detalle: "17.0 o posterior; Phonon-2 desde iOS 18"
          },
          {
            Elemento: "Teclado",
            Detalle: "Añadir KeySay y permitir acceso total"
          },
          {
            Elemento: "Descarga",
            Detalle: "198,7 MB; Phonon-2 aparte"
          },
          {
            Elemento: "Limpieza de texto",
            Detalle: "iPhone con Apple Intelligence"
          }
        ],
        note: "El creador no publica RAM mínima ni lista de idiomas de dictado."
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: "**Según el creador, los dos modelos de voz se ejecutan en el iPhone.**",
        items: [
          "**Whisper (OpenAI):** integrado y listo tras instalar.",
          "**Phonon-2 (Fermion Research):** modelo inglés opcional que se descarga dentro de la app; mira su [ficha de modelo](https://huggingface.co/FermionResearch/Phonon-2).",
          "**Modelo de Apple en el dispositivo:** con Apple Intelligence puede corregir palabras mal oídas y quitar muletillas.",
          "**Sin conexión:** descarga Phonon-2 una vez con red; después se dicta sin ella."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**Estas funciones proceden de la ficha de la App Store, la web y las notas de la versión.**"
        ],
        items: [
          "**Teclado de voz.** Funciona como teclado de sistema en apps como Mensajes, Mail, Notas y Safari, con un diseño solo de voz o QWERTY más voz.",
          "**Modelos de voz locales.** Whisper integrado y Phonon-2 como descarga opcional; ambos se describen como ejecutados en el iPhone.",
          "**Uso sin conexión.** El creador dice que el dictado funciona sin conexión, también en modo avión.",
          "**Vocabulario y correcciones.** Vocabulario propio para nombres y jerga, y correcciones tuyas para palabras que entiende mal.",
          "**Limpieza inteligente.** En iPhone con Apple Intelligence, el modelo de Apple en el dispositivo corrige palabras mal entendidas y quita muletillas, según la ficha.",
          "**Ayudas de escritura.** Autocorrección, búsqueda de emojis y barra espaciadora tipo trackpad; las notas de la versión 1.80 añaden un nuevo aspecto y la escritura en horizontal."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Mensajes, Mail, Notas, Safari:** cambia con la tecla del globo y dicta donde escribirías.",
          "**Disposición solo voz:** para texto sobre todo hablado; QWERTY más voz permite alternar.",
          "**Nombres y jerga:** añádelos al vocabulario personalizado.",
          "**Errores repetidos:** indica a KeySay qué palabra oye mal y cuál querías.",
          "**Prueba sin red:** activa el modo avión, abre Notas y dicta una frase."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Cerrar la app KeySay:** el teclado depende de ella; déjala en segundo plano ([guía](https://keysay.app/offline-dictation-iphone/)).",
          "**No permitir el acceso total:** así el texto no puede llegar al teclado.",
          "**Olvidar la tecla del globo:** añadir el teclado no lo selecciona.",
          "**Descargar Phonon-2 sin red:** hace falta conexión e iOS 18.",
          "**Usar Phonon-2 en otros idiomas:** el creador lo describe como un modelo inglés."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según su política de privacidad, vigente desde el 26 de octubre de 2026, KeySay no recoge información personal, no tiene cuentas y guarda los ajustes y los modelos de voz descargados en el dispositivo.** Las compras las gestiona Apple, y la app comprueba el estado de la compra directamente con Apple.",
          "El único otro uso de red que cita la política es la descarga opcional de Phonon-2, en la que el servicio de alojamiento puede ver datos técnicos habituales como la dirección IP. La etiqueta de privacidad de la App Store dice «Datos no recopilados». El creador añade que no hay anuncios, analítica ni seguimiento."
        ],
        callouts: [
          {
            type: "note",
            text: "iOS muestra su aviso habitual para los teclados que piden acceso total. Estos puntos de privacidad son afirmaciones del creador."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Dueños de iPhone que dictan a menudo** y quieren un teclado centrado en la voz en lugar del botón de micrófono de Apple.",
          "**Personas a quienes importa dónde se procesa la voz** y que aceptan basarse en lo que dice el creador y comprobarlo ellas mismas en modo avión.",
          "**Usuarios que prefieren un pago único a una suscripción**, con un plan mensual como alternativa."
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
            App: "[Diction](/es/power-local-llm/diction-review)",
            Plataformas: "iPhone",
            "Precio / licencia": "Gratis / MIT (solo el servidor)",
            "Diferencia clave": "Teclado de voz con un servidor de voz de código abierto que puedes ejecutar tú; el texto de sus herramientas de IA aún puede ir a su nube"
          },
          {
            App: "[Hovor](/es/power-local-llm/hovor-review)",
            Plataformas: "Mac, iPhone, Windows (beta)",
            "Precio / licencia": "Gratis hasta 2.000 palabras por semana / código cerrado",
            "Diferencia clave": "App de dictado que usa la nube por defecto, con modelos opcionales en el dispositivo"
          },
          {
            App: "[Blitztext](/es/power-local-llm/blitztext-review)",
            Plataformas: "Mac, iPhone, Windows (beta)",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "App de dictado de código abierto con modelos de voz en el dispositivo y modos de escritura"
          },
          {
            App: "[OpenWhispr](/es/power-local-llm/openwhispr-review)",
            Plataformas: "Mac, Windows, Linux, iPhone",
            "Precio / licencia": "Dictado local gratis / MIT",
            "Diferencia clave": "Dictado y notas de reuniones con modelos locales Whisper o Parakeet o un proveedor en la nube"
          },
          {
            App: "Dictado de Apple",
            Plataformas: "iPhone, iPad",
            "Precio / licencia": "Gratis, integrado",
            "Diferencia clave": "En el dispositivo o en Apple según los ajustes"
          }
        ],
        note: "Los datos de la competencia cambian a menudo; confirma precio, licencia y plataformas en cada ficha."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Por qué KeySay pide acceso total?",
            a: "Según la ficha, iOS no deja que los teclados usen el micrófono, así que la app KeySay escucha y entrega el texto al teclado, y eso requiere acceso total. El creador dice que no tiene servidores a los que enviar nada."
          },
          {
            q: "¿Cuánto cuesta KeySay?",
            a: "En la App Store de España es gratis con 5 minutos al día; el dictado ilimitado cuesta 9,99 € una vez o 1,99 € al mes. Los precios cambian según el país."
          },
          {
            q: "¿KeySay funciona en modo avión?",
            a: "Sí, según el creador, porque el reconocimiento se hace en el iPhone. Dicta una frase en Notas en modo avión para comprobarlo."
          },
          {
            q: "¿Qué modelos de voz usa KeySay?",
            a: "Whisper de OpenAI viene integrado y Phonon-2, un modelo inglés de Fermion Research, es una descarga opcional a partir de iOS 18."
          },
          {
            q: "¿Cuál es la última versión de KeySay?",
            a: "La App Store muestra la versión 1.80, del 23 de noviembre de 2026, comprobada el 1 de enero de 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "KeySay merece una prueba si quieres un teclado de iPhone pensado para la voz que, según su creador, mantiene el reconocimiento en el teléfono y se compra una sola vez. Comprueba que aceptas el acceso total, una app en segundo plano, código cerrado y 5 minutos gratis al día. Empieza con texto sin datos sensibles y prueba tú mismo el modo avión."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[KeySay en la App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533) — versión 1.80, precios, requisitos y etiqueta de privacidad.",
          "[Web de KeySay](https://keysay.app) — modelos, disposiciones y precio.",
          "[KeySay frente al Dictado de Apple](https://keysay.app/keysay-vs-apple-dictation/) — minutos gratis al día.",
          "[Guía sin conexión](https://keysay.app/offline-dictation-iphone/) — instalación y app en segundo plano.",
          "[Política de privacidad](https://keysay.app/privacy.html) — vigente desde el 26 de octubre de 2026.",
          "[Ficha del modelo Phonon-2](https://huggingface.co/FermionResearch/Phonon-2) — el modelo inglés opcional."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Diction Review](/es/power-local-llm/diction-review) — un teclado de voz para iPhone con servidor de voz de código abierto.",
          "[Hovor Review](/es/power-local-llm/hovor-review) — una app de dictado para Mac y iPhone.",
          "[Blitztext Review](/es/power-local-llm/blitztext-review) — una app de dictado de código abierto para Mac y iPhone.",
          "[OpenWhispr Review](/es/power-local-llm/openwhispr-review) — dictado y notas de reuniones con modelos locales."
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
    title: "Avis KeySay : clavier vocal iPhone qui marche hors ligne",
    seoTitle: "Avis KeySay : clavier vocal qui marche hors ligne",
    intro: "KeySay est un clavier vocal pour iPhone et iPad qui, selon son éditeur, transforme la parole en texte avec des modèles sur l’appareil. Cet avis couvre l’installation, les deux modèles, l’usage, les erreurs courantes, les prix et les alternatives, d’après la fiche App Store, le site et la politique de confidentialité lus le 1er janvier 2027.",
    metaDescription: "Avis KeySay : selon l’éditeur, ce clavier iPhone reconnaît la voix sur l’appareil avec Whisper ou Phonon-2, même hors ligne. Installation et prix.",
    twitterDescription: "Avis KeySay : selon l’éditeur, ce clavier iPhone reconnaît la voix sur l’appareil avec Whisper ou Phonon-2, même hors ligne. Installation et prix.",
    audience: "Les propriétaires d’iPhone qui veulent savoir si KeySay garde vraiment la dictée sur le téléphone, ce que signifie « Autoriser l’accès complet », ce que couvre l’offre gratuite et quelles affirmations les sources laissent sans confirmation.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis KeySay",
    targetKeywords: [
      "avis keysay",
      "keysay review",
      "keysay app",
      "keysay private dictation",
      "keysay clavier iphone",
      "keysay accès complet",
      "keysay prix",
      "keysay dictée hors ligne"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad"
    ],
    leadAnswerBlock: "**KeySay est un clavier vocal pour iPhone et iPad qui, selon son éditeur, reconnaît la voix sur l’appareil : vous pouvez dicter même en mode avion.** Whisper est intégré et le modèle anglais Phonon-2 se télécharge en option. La version 1.80 du 23 novembre 2026 est gratuite avec un quota quotidien ; l’illimité coûte 9,99 € une fois.",
    quickAnswerTop: {
      fr: {
        question: "KeySay a-t-il besoin d’Internet ?",
        answer: "Non, selon l’éditeur : la reconnaissance vocale tourne sur l’iPhone, y compris en mode avion.",
        bullets: [
          "Le réseau sert au téléchargement optionnel de Phonon-2 et à la vérification d’achat auprès d’Apple.",
          "Le clavier exige l’accès complet, car c’est l’app KeySay qui écoute.",
          "Gratuit jusqu’à 5 minutes par jour ; illimité à 9,99 € une fois ou 1,99 € par mois (boutique française).",
          "L’app demande iOS 17, Phonon-2 iOS 18."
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
        label: "Avant d’installer KeySay",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que KeySay ?",
        anchor: "what-is-keysay"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer KeySay",
        anchor: "setup"
      },
      {
        label: "Matériel et configuration requise",
        anchor: "requirements"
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
        anchor: "usage"
      },
      {
        label: "Erreurs courantes",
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
            text: "KeySay est un clavier vocal pour iPhone et iPad qui, selon son éditeur, transforme la voix en texte avec des modèles Whisper exécutés sur l’appareil."
          },
          {
            type: "plain-terms",
            text: "Vous installez l’app, ajoutez son clavier dans les Réglages, autorisez l’accès complet et dictez dans n’importe quelle app pendant que l’app KeySay reste ouverte en arrière-plan, selon l’éditeur."
          }
        ],
        items: [
          "Point fort : deux modèles vocaux sur l’appareil, Whisper intégré et Phonon-2 pour l’anglais, utilisables hors ligne selon l’éditeur.",
          "Dispositions : voix seule, ou QWERTY et voix avec correction automatique.",
          "Prix : gratuit avec quota quotidien ; 9,99 € une fois ou 1,99 € par mois pour l’illimité.",
          "Entretien : version 1.80 du 23 novembre 2026 ; première sortie le 22 juillet 2026.",
          "Éditeur : MARINER COMPUTING, LLC ; la politique de confidentialité ne donne ni adresse ni pays."
        ],
        callouts: [
          {
            type: "note",
            text: "Non testé par nous : PromptQuorum n’a ni installé ni exécuté KeySay. Les affirmations sur la confidentialité, le hors-ligne et la précision sont celles de l’éditeur."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer KeySay",
        content: "**Le clavier demande l’accès complet et l’app KeySay en arrière-plan : décidez des deux avant d’installer.**",
        items: [
          "Accès complet : iOS n’autorise pas les claviers à utiliser le micro ; l’app KeySay écoute et transmet le texte au clavier, selon la [fiche App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533).",
          "App en arrière-plan : le [guide hors ligne](https://keysay.app/offline-dictation-iphone/) demande de laisser KeySay ouvert pendant la dictée.",
          "Limite quotidienne : la [page de comparaison](https://keysay.app/keysay-vs-apple-dictation/) indique 5 minutes gratuites par jour.",
          "Confidentialité : « sans serveur, sans analyse, hors ligne » vient de la [politique de confidentialité](https://keysay.app/privacy.html) et de la fiche ; aucun code source n’a été trouvé pour le vérifier.",
          "Alternatives : [Diction](/fr/power-local-llm/diction-review), [Hovor](/fr/power-local-llm/hovor-review) ou [Blitztext](/fr/power-local-llm/blitztext-review)."
        ],
        note: "Sources lues le 1er janvier 2027."
      },
      overview: {
        id: "what-is-keysay",
        title: "Qu’est-ce que KeySay ?",
        content: [
          "**KeySay est un clavier système pour iPhone et iPad qui remplace la saisie par la dictée, avec des modèles vocaux exécutés sur l’appareil.** Selon son site, il propose une disposition voix seule et une disposition QWERTY avec voix, ainsi que la correction automatique, un vocabulaire personnalisé et vos propres corrections de mots.",
          "Il est vendu sur l’[App Store](https://apps.apple.com/fr/app/keysay-private-dictation/id6762168533) par MARINER COMPUTING, LLC et décrit sur [keysay.app](https://keysay.app). Whisper d’OpenAI est intégré ; Phonon-2, un modèle anglais de Fermion Research, peut être téléchargé dans l’app. Sur les iPhone avec Apple Intelligence, la fiche indique que le modèle Apple sur l’appareil peut corriger des mots mal compris et retirer les mots de remplissage."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**KeySay s’installe depuis l’App Store ; aucun autre téléchargement n’est proposé.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "iPhone et iPad",
            "Comment l’obtenir": "[Fiche App Store](https://apps.apple.com/fr/app/keysay-private-dictation/id6762168533)"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[keysay.app](https://keysay.app)"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "[keysay.app/privacy.html](https://keysay.app/privacy.html)"
          },
          {
            Option: "Prix sur l’App Store France",
            "Comment l’obtenir": "Gratuit avec quota quotidien ; Unlimited Dictation 9,99 € une fois ; Unlimited Monthly 1,99 €"
          }
        ],
        note: "Version examinée : 1.80 du 23 novembre 2026, dernière mise à jour de l’App Store au 1er janvier 2027. Le téléchargement pèse 198,7 Mo d’après la fiche ; Phonon-2 se télécharge à part. Les prix sont ceux de la boutique française le 1er janvier 2027 et peuvent changer."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer KeySay",
        content: "**Installez l’app, ajoutez le clavier et autorisez l’accès complet.**",
        numberedItems: [
          "Installez KeySay depuis l’[App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533).",
          "Ouvrez KeySay et suivez la liste de configuration pour le micro et le modèle vocal.",
          "Allez dans Réglages › Général › Clavier › Claviers › Ajouter un clavier et choisissez KeySay.",
          "Activez « Autoriser l’accès complet » pour le clavier KeySay.",
          "Dans une app, passez à KeySay avec la touche globe, puis touchez pour dicter.",
          "Facultatif : téléchargez Phonon-2 dans l’app tant que vous êtes en ligne."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Matériel et configuration requise",
        content: "**KeySay demande iOS 17 ou plus récent ; le modèle optionnel Phonon-2, iOS 18 ou plus.**",
        columns: [
          "Élément",
          "Détail"
        ],
        rows: [
          {
            "Élément": "Appareil",
            "Détail": "iPhone et iPad ; la fiche cite aussi l’iPod touch"
          },
          {
            "Élément": "Version iOS",
            "Détail": "17.0 ou plus ; Phonon-2 dès iOS 18"
          },
          {
            "Élément": "Clavier",
            "Détail": "Ajouter KeySay et autoriser l’accès complet"
          },
          {
            "Élément": "Téléchargement",
            "Détail": "198,7 Mo ; Phonon-2 à part"
          },
          {
            "Élément": "Nettoyage du texte",
            "Détail": "iPhone avec Apple Intelligence"
          }
        ],
        note: "L’éditeur ne publie ni RAM minimale ni liste des langues de dictée."
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: "**Selon l’éditeur, les deux modèles vocaux tournent sur l’iPhone.**",
        items: [
          "**Whisper (OpenAI) :** intégré et prêt après installation.",
          "**Phonon-2 (Fermion Research) :** modèle anglais optionnel téléchargé dans l’app ; voir sa [fiche modèle](https://huggingface.co/FermionResearch/Phonon-2).",
          "**Modèle Apple sur l’appareil :** avec Apple Intelligence, il peut corriger les mots mal entendus et retirer les mots de remplissage.",
          "**Hors ligne :** téléchargez Phonon-2 une fois en ligne ; la dictée fonctionne ensuite sans connexion."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Ces fonctions viennent de la fiche App Store, du site et des notes de version.**"
        ],
        items: [
          "**Clavier vocal.** Fonctionne comme clavier système dans des apps telles que Messages, Mail, Notes et Safari, avec une disposition voix seule ou clavier plus voix.",
          "**Modèles vocaux locaux.** Whisper intégré et Phonon-2 en téléchargement facultatif ; les deux sont décrits comme exécutés sur l’iPhone.",
          "**Usage hors ligne.** L’éditeur dit que la dictée fonctionne sans connexion, y compris en mode avion.",
          "**Vocabulaire et corrections.** Vocabulaire personnalisé pour les noms et le jargon, et vos propres corrections pour les mots mal compris.",
          "**Nettoyage intelligent.** Sur les iPhone avec Apple Intelligence, le modèle Apple sur l’appareil corrige les mots mal compris et retire les mots de remplissage, d’après la fiche.",
          "**Aides à la saisie.** Correction automatique, recherche d’émojis et barre d’espace façon trackpad ; les notes de la version 1.80 ajoutent un nouveau look et la saisie en mode paysage."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Messages, Mail, Notes, Safari :** passez au clavier avec la touche globe et dictez là où vous taperiez.",
          "**Disposition voix seule :** pour du texte surtout parlé ; QWERTY et voix permet d’alterner.",
          "**Noms et jargon :** ajoutez-les au vocabulaire personnalisé.",
          "**Erreurs répétées :** indiquez à KeySay le mot mal entendu et celui que vous vouliez.",
          "**Test hors ligne :** activez le mode avion, ouvrez Notes et dictez une phrase."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Fermer l’app KeySay :** le clavier en dépend ; laissez-la en arrière-plan ([guide](https://keysay.app/offline-dictation-iphone/)).",
          "**Refuser l’accès complet :** le texte ne peut alors pas être transmis au clavier.",
          "**Oublier la touche globe :** ajouter le clavier ne suffit pas à le sélectionner.",
          "**Télécharger Phonon-2 hors ligne :** il faut une connexion et iOS 18.",
          "**Utiliser Phonon-2 pour d’autres langues :** l’éditeur le présente comme un modèle anglais."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon sa politique de confidentialité, en vigueur depuis le 26 octobre 2026, KeySay ne collecte aucune donnée personnelle, n’a pas de comptes et garde les réglages et les modèles vocaux téléchargés sur l’appareil.** Les achats sont gérés par Apple, et l’app vérifie l’état de l’achat directement auprès d’Apple.",
          "Le seul autre usage du réseau cité par la politique est le téléchargement facultatif de Phonon-2, pour lequel le service d’hébergement peut voir des informations techniques habituelles comme l’adresse IP. L’étiquette de confidentialité de l’App Store indique « Données non collectées ». L’éditeur dit aussi qu’il n’y a ni publicité, ni analyse, ni suivi."
        ],
        callouts: [
          {
            type: "note",
            text: "iOS affiche son avertissement habituel pour les claviers qui demandent l’accès complet. Ces points de confidentialité sont ceux de l’éditeur."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il s’adresse",
        items: [
          "**Les propriétaires d’iPhone qui dictent souvent** et veulent un clavier tourné vers la voix plutôt que le bouton micro d’Apple.",
          "**Les personnes qui se soucient du lieu de traitement de la voix** et acceptent de s’appuyer sur l’éditeur tout en testant elles-mêmes le mode avion.",
          "**Les utilisateurs qui préfèrent un achat unique à un abonnement**, avec un plan mensuel en alternative."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        rows: [
          {
            App: "[Diction](/fr/power-local-llm/diction-review)",
            Plateformes: "iPhone",
            "Prix / licence": "Gratuit / MIT (serveur seulement)",
            "Différence clé": "Clavier vocal avec un serveur vocal open source à héberger soi-même ; le texte des outils d’IA peut quand même aller dans son cloud"
          },
          {
            App: "[Hovor](/fr/power-local-llm/hovor-review)",
            Plateformes: "Mac, iPhone, Windows (bêta)",
            "Prix / licence": "Gratuit jusqu’à 2 000 mots par semaine / code fermé",
            "Différence clé": "App de dictée qui utilise le cloud par défaut, avec des modèles facultatifs sur l’appareil"
          },
          {
            App: "[Blitztext](/fr/power-local-llm/blitztext-review)",
            Plateformes: "Mac, iPhone, Windows (bêta)",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "App de dictée open source avec modèles vocaux sur l’appareil et modes d’écriture"
          },
          {
            App: "[OpenWhispr](/fr/power-local-llm/openwhispr-review)",
            Plateformes: "Mac, Windows, Linux, iPhone",
            "Prix / licence": "Dictée locale gratuite / MIT",
            "Différence clé": "Dictée et notes de réunion avec des modèles locaux Whisper ou Parakeet ou un fournisseur cloud"
          },
          {
            App: "Dictée Apple",
            Plateformes: "iPhone, iPad",
            "Prix / licence": "Gratuite, intégrée",
            "Différence clé": "Sur l’appareil ou chez Apple selon les réglages"
          }
        ],
        note: "Les informations sur les concurrents changent souvent ; vérifiez prix, licence et plateformes sur leur fiche."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Pourquoi KeySay demande-t-il l’accès complet ?",
            a: "Selon la fiche, iOS interdit le micro aux claviers : l’app KeySay écoute et transmet le texte au clavier, ce qui exige l’accès complet. L’éditeur dit n’avoir aucun serveur vers lequel envoyer des données."
          },
          {
            q: "Combien coûte KeySay ?",
            a: "Sur l’App Store français, l’app est gratuite avec 5 minutes par jour ; la dictée illimitée coûte 9,99 € une fois ou 1,99 € par mois. Les prix varient selon le pays."
          },
          {
            q: "KeySay fonctionne-t-il en mode avion ?",
            a: "Oui, selon l’éditeur, car la reconnaissance tourne sur l’iPhone. Dictez une phrase dans Notes en mode avion pour le vérifier."
          },
          {
            q: "Quels modèles vocaux utilise KeySay ?",
            a: "Whisper d’OpenAI est intégré ; Phonon-2, un modèle anglais de Fermion Research, se télécharge en option à partir d’iOS 18."
          },
          {
            q: "Quelle est la dernière version de KeySay ?",
            a: "L’App Store affiche la version 1.80 du 23 novembre 2026, vérifiée le 1er janvier 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "KeySay mérite un essai si vous voulez un clavier iPhone pensé pour la voix qui, selon son éditeur, garde la reconnaissance sur le téléphone et s’achète en une fois. Vérifiez que l’accès complet, une app en arrière-plan, un code fermé et 5 minutes gratuites par jour vous conviennent. Commencez par un texte sans enjeu et essayez le mode avion."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[KeySay sur l’App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533) — version 1.80, prix, configuration et étiquette de confidentialité.",
          "[Site de KeySay](https://keysay.app) — modèles, dispositions et prix.",
          "[KeySay face à la Dictée Apple](https://keysay.app/keysay-vs-apple-dictation/) — minutes gratuites par jour.",
          "[Guide hors ligne](https://keysay.app/offline-dictation-iphone/) — installation et app en arrière-plan.",
          "[Politique de confidentialité](https://keysay.app/privacy.html) — en vigueur au 26 octobre 2026.",
          "[Fiche modèle Phonon-2](https://huggingface.co/FermionResearch/Phonon-2) — le modèle anglais optionnel."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Diction Review](/fr/power-local-llm/diction-review) — un clavier vocal pour iPhone avec serveur vocal open source.",
          "[Hovor Review](/fr/power-local-llm/hovor-review) — une app de dictée pour Mac et iPhone.",
          "[Blitztext Review](/fr/power-local-llm/blitztext-review) — une app de dictée open source pour Mac et iPhone.",
          "[OpenWhispr Review](/fr/power-local-llm/openwhispr-review) — dictée et notes de réunion avec des modèles locaux."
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
    title: "KeySayレビュー：オフラインで使える音声キーボード",
    seoTitle: "KeySayレビュー：オフライン対応のiPhone音声入力",
    intro: "KeySayは、メーカーによれば端末内のモデルで音声を文字にするiPhone・iPad向け音声キーボードです。本レビューでは、2027年1月1日に確認したApp Storeの掲載情報、公式サイト、プライバシーポリシーをもとに、導入、2つのモデル、使い方、よくあるミス、料金、代替アプリを扱います。",
    metaDescription: "KeySayレビュー。メーカーによれば、WhisperかPhonon-2で端末内で音声認識し、オフラインでも使えるiPhone向けキーボードです。導入手順、料金、よくあるミスを解説します。",
    twitterDescription: "KeySayレビュー。メーカーによれば、WhisperかPhonon-2で端末内で音声認識し、オフラインでも使えるiPhone向けキーボードです。導入手順、料金、よくあるミスを解説します。",
    audience: "KeySayが本当に音声入力を端末内にとどめるのか、「フルアクセスを許可」とは何か、無料プランの範囲、情報源が確認していない主張を知りたいiPhoneユーザー。",
    readTime: "約6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "KeySay レビュー",
    targetKeywords: [
      "keysay レビュー",
      "keysay アプリ",
      "keysay private dictation",
      "keysay iphone キーボード",
      "keysay フルアクセス",
      "keysay 料金",
      "keysay オフライン 音声入力"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad"
    ],
    leadAnswerBlock: "**KeySayは、メーカーによれば端末内で音声認識するiPhone・iPad向け音声キーボードで、機内モードでも音声入力できます。** Whisperは内蔵で、英語モデルPhonon-2は任意ダウンロードです。2026年11月23日のバージョン1.80は毎日の利用枠付きで無料、無制限利用は¥1,500の買い切りです。",
    quickAnswerTop: {
      ja: {
        question: "KeySayはインターネット接続が必要ですか？",
        answer: "いいえ。メーカーによれば、音声認識は機内モードでもiPhone上で動きます。",
        bullets: [
          "通信は任意のPhonon-2ダウンロードと、Appleへの購入確認に使われます。",
          "聞き取りはKeySayアプリが行うため、キーボードには「フルアクセスを許可」が必要です。",
          "無料枠は1日5分。無制限は¥1,500（買い切り）または月¥300です（日本のストア）。",
          "アプリはiOS 17以降、Phonon-2はiOS 18以降が必要です。"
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
        label: "KeySayをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "KeySayとは？",
        anchor: "what-is-keysay"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "KeySayのインストールと設定",
        anchor: "setup"
      },
      {
        label: "ハードウェアとシステム要件",
        anchor: "requirements"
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
        label: "使用例",
        anchor: "usage"
      },
      {
        label: "よくあるミス",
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
            text: "KeySayは、メーカーによれば端末上で動くWhisperモデルで音声を文字にする、iPhone・iPad向けの音声キーボードです。"
          },
          {
            type: "plain-terms",
            text: "アプリをインストールし、設定でキーボードを追加し、フルアクセスを許可すれば、メーカーの説明ではKeySayアプリをバックグラウンドで開いたまま、どのアプリにも音声入力できます。"
          }
        ],
        items: [
          "特長：端末内の音声モデルが2つ（内蔵のWhisperと英語向けPhonon-2）。メーカーによればどちらもオフラインで使えます。",
          "レイアウト：音声専用、または自動修正付きのQWERTY＋音声。",
          "料金：1日の利用枠付きで無料。無制限は¥1,500（買い切り）または月¥300。",
          "更新状況：2026年11月23日のバージョン1.80。初公開は2026年7月22日。",
          "提供元：MARINER COMPUTING, LLC。プライバシーポリシーに住所や国の記載はありません。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機テストは行っていません。PromptQuorumはKeySayをインストールも実行もしていません。プライバシー、オフライン動作、精度の説明はメーカーの主張です。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "KeySayをインストールする前に",
        content: "**キーボードにはフルアクセスが必要で、KeySayアプリをバックグラウンドで起動しておきます。導入前に両方を確認してください。**",
        items: [
          "フルアクセス：iOSはキーボードにマイクを使わせないため、KeySayアプリが聞き取り、文字をキーボードに渡します（[App Storeの掲載情報](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533)）。",
          "バックグラウンド：[オフライン入力ガイド](https://keysay.app/offline-dictation-iphone/)は、音声入力中はKeySayを起動したままにするよう案内しています。",
          "1日の上限：[比較ページ](https://keysay.app/keysay-vs-apple-dictation/)によれば、無料枠は毎日5分です。",
          "プライバシー：「サーバーなし・解析なし・オフライン」は[プライバシーポリシー](https://keysay.app/privacy.html)と掲載情報の説明で、確認に使えるソースコードは見つかりませんでした。",
          "代替：[Diction](/ja/power-local-llm/diction-review)、[Hovor](/ja/power-local-llm/hovor-review)、[Blitztext](/ja/power-local-llm/blitztext-review)。"
        ],
        note: "情報の確認日：2027年1月1日。"
      },
      overview: {
        id: "what-is-keysay",
        title: "KeySayとは？",
        content: [
          "**KeySayは、入力を音声入力に置き換えるiPhone・iPad向けのシステムキーボードで、端末上で動く音声モデルを使います。** 公式サイトによれば、音声のみのレイアウトとQWERTY＋音声のレイアウトがあり、自動修正、独自の語彙、聞き間違いの修正登録に対応します。",
          "[App Store](https://apps.apple.com/jp/app/keysay-private-dictation/id6762168533)でMARINER COMPUTING, LLCが販売し、[keysay.app](https://keysay.app)で説明されています。OpenAIのWhisperを内蔵し、Fermion Researchの英語モデルPhonon-2はアプリ内でダウンロードできます。Apple Intelligence対応のiPhoneでは、端末上のAppleのモデルが聞き間違いの修正やフィラー語の削除を行えると掲載情報にあります。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**KeySayはApp Storeからインストールします。ほかのダウンロード方法はありません。**"
        ],
        columns: [
          "入手先",
          "入手方法"
        ],
        rows: [
          {
            "入手先": "iPhone・iPad",
            "入手方法": "[App Storeの掲載ページ](https://apps.apple.com/jp/app/keysay-private-dictation/id6762168533)"
          },
          {
            "入手先": "公式サイト",
            "入手方法": "[keysay.app](https://keysay.app)"
          },
          {
            "入手先": "プライバシーポリシー",
            "入手方法": "[keysay.app/privacy.html](https://keysay.app/privacy.html)"
          },
          {
            "入手先": "日本のApp Storeでの料金",
            "入手方法": "1日の利用枠付きで無料。Unlimited Dictation ¥1,500（買い切り）、Unlimited Monthly ¥300"
          }
        ],
        note: "確認したバージョン：1.80（2026年11月23日）。2027年1月1日時点のApp Storeの最新更新です。ダウンロードサイズは掲載情報で198.7MB、Phonon-2は別ダウンロードです。料金は2027年1月1日時点の日本のストア表示で、変わる場合があります。"
      },
      setup: {
        id: "setup",
        title: "KeySayのインストールと設定",
        content: "**アプリを入れ、キーボードを追加してフルアクセスを許可します。**",
        numberedItems: [
          "[App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533)からKeySayをインストールします。",
          "KeySayを開き、マイク権限と音声モデルの設定チェックリストに従います。",
          "「設定 › 一般 › キーボード › キーボード › 新しいキーボードを追加」でKeySayを選びます。",
          "KeySayキーボードの「フルアクセスを許可」をオンにします。",
          "任意のアプリで地球儀キーからKeySayに切り替え、タップして話します。",
          "任意：オンラインのうちにアプリ内でPhonon-2をダウンロードします。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "ハードウェアとシステム要件",
        content: "**KeySayはiOS 17以降が必要で、任意のPhonon-2モデルはiOS 18以降です。**",
        columns: [
          "項目",
          "内容"
        ],
        rows: [
          {
            "項目": "対応端末",
            "内容": "iPhone、iPad（掲載情報にはiPod touchも記載）"
          },
          {
            "項目": "iOSバージョン",
            "内容": "17.0以降。Phonon-2はiOS 18以降"
          },
          {
            "項目": "キーボード設定",
            "内容": "KeySayを追加しフルアクセスを許可"
          },
          {
            "項目": "ダウンロード容量",
            "内容": "198.7MB。Phonon-2は別途"
          },
          {
            "項目": "文章の整形",
            "内容": "Apple Intelligence対応のiPhone"
          }
        ],
        note: "メーカーは最低RAMも音声入力の対応言語一覧も公開していません。"
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデルの対応",
        content: "**メーカーによれば、2つの音声モデルはどちらもiPhone上で動きます。**",
        items: [
          "**Whisper（OpenAI）：** 内蔵で、インストール後すぐ使えます。",
          "**Phonon-2（Fermion Research）：** アプリ内でダウンロードする任意の英語モデル（[モデルカード](https://huggingface.co/FermionResearch/Phonon-2)）。",
          "**Appleの端末内モデル：** Apple Intelligence対応機では、聞き間違いの修正や不要語の除去ができます。",
          "**オフライン：** Phonon-2はオンライン中に一度ダウンロードすれば、その後は接続なしで使えます。"
        ]
      },
      features: {
        id: "key-features",
        title: "機能",
        content: [
          "**以下の機能はApp Storeの掲載情報、公式サイト、リリースノートによるものです。**"
        ],
        items: [
          "**音声キーボード。** メッセージ、メール、メモ、Safariなどでシステムキーボードとして使え、音声のみまたはQWERTY＋音声のレイアウトを選べます。",
          "**ローカルの音声モデル。** Whisperを内蔵し、Phonon-2は任意のダウンロードです。どちらもiPhone上で動くと説明されています。",
          "**オフライン利用。** メーカーによれば、機内モードを含め、接続なしで音声入力できます。",
          "**語彙と修正。** 名前や専門用語の独自語彙と、聞き間違えやすい言葉の修正を登録できます。",
          "**スマート整形。** Apple Intelligence対応のiPhoneでは、端末上のAppleのモデルが聞き間違いを直し、フィラー語を取り除くと掲載情報にあります。",
          "**入力の補助。** 自動修正、絵文字検索、トラックパッド式のスペースバー。バージョン1.80のリリースノートには、新しいデザインと横向き入力が書かれています。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用例",
        items: [
          "**メッセージ、メール、メモ、Safari：** 地球儀キーで切り替え、入力欄に向かって話します。",
          "**音声専用レイアウト：** ほぼ話して入力する場合向け。QWERTY＋音声なら打つのと話すのを切り替えられます。",
          "**固有名詞と専門用語：** カスタム語彙に登録します。",
          "**繰り返す誤り：** 聞き間違える単語と正しい単語をKeySayに教えます。",
          "**オフライン確認：** 機内モードにしてメモを開き、一文を話します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるミス",
        items: [
          "**KeySayアプリを終了する：** キーボードはアプリに依存します。バックグラウンドで起動したままにします（[ガイド](https://keysay.app/offline-dictation-iphone/)）。",
          "**フルアクセスを許可しない：** 文字がキーボードに渡りません。",
          "**地球儀キーを忘れる：** 追加しただけでは切り替わりません。",
          "**オフラインでPhonon-2を取得しようとする：** 接続とiOS 18が必要です。",
          "**Phonon-2を他言語に使う：** メーカーは英語モデルと説明しています。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**2026年10月26日施行のプライバシーポリシーによれば、KeySayは個人情報を収集せず、アカウントもなく、設定とダウンロードした音声モデルを端末内に保存します。** 購入はAppleが処理し、アプリは購入状況をAppleに直接確認します。",
          "ポリシーが挙げるそのほかのネットワーク利用は、任意のPhonon-2のダウンロードだけで、このときホスティングサービスがIPアドレスなどの一般的な技術情報を取得する場合があります。App Storeのプライバシー表示は「データは収集されません」です。メーカーは広告、分析、トラッキングもないとしています。"
        ],
        callouts: [
          {
            type: "note",
            text: "フルアクセスを求めるキーボードには、iOSが通常の警告を表示します。プライバシーの説明はメーカーの主張です。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**音声入力を頻繁に使うiPhoneユーザー**で、Appleのマイクボタンより音声中心のキーボードを求める人。",
          "**音声がどこで処理されるかを重視する人**で、メーカーの説明を前提にしつつ、機内モードで自分で試せる人。",
          "**サブスクより買い切りを好むユーザー**（代替として月額プランもあります）。"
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
            "アプリ": "[Diction](/ja/power-local-llm/diction-review)",
            "対応プラットフォーム": "iPhone",
            "料金／ライセンス": "無料／MIT（サーバーのみ）",
            "主な違い": "自分で動かせるオープンソースの音声サーバーを持つ音声キーボード。AIツール用のテキストはクラウドへ送られる場合あり"
          },
          {
            "アプリ": "[Hovor](/ja/power-local-llm/hovor-review)",
            "対応プラットフォーム": "Mac、iPhone、Windows（ベータ）",
            "料金／ライセンス": "週2,000語まで無料／クローズドソース",
            "主な違い": "既定でクラウドを使う音声入力アプリ。端末上のモデルは任意"
          },
          {
            "アプリ": "[Blitztext](/ja/power-local-llm/blitztext-review)",
            "対応プラットフォーム": "Mac、iPhone、Windows（ベータ）",
            "料金／ライセンス": "無料／MIT",
            "主な違い": "端末上の音声モデルと文章モードを備えたオープンソースの音声入力アプリ"
          },
          {
            "アプリ": "[OpenWhispr](/ja/power-local-llm/openwhispr-review)",
            "対応プラットフォーム": "Mac、Windows、Linux、iPhone",
            "料金／ライセンス": "ローカル音声入力は無料／MIT",
            "主な違い": "ローカルのWhisperやParakeetモデル、またはクラウドを使う音声入力と会議メモ"
          },
          {
            "アプリ": "Appleの音声入力",
            "対応プラットフォーム": "iPhone、iPad",
            "料金／ライセンス": "無料・標準搭載",
            "主な違い": "設定により端末内またはAppleで処理"
          }
        ],
        note: "他社アプリの情報は変わりやすいため、料金、ライセンス、対応環境は各掲載ページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "KeySayがフルアクセスを求めるのはなぜですか？",
            a: "掲載情報によれば、iOSはキーボードにマイクを使わせないため、KeySayアプリが聞き取って文字をキーボードに渡し、その受け渡しにフルアクセスが必要です。メーカーは送信先となるサーバーはないと説明しています。"
          },
          {
            q: "KeySayの料金はいくらですか？",
            a: "日本のApp Storeでは1日5分の無料枠があり、無制限の音声入力は¥1,500の買い切りまたは月¥300です。料金は国によって異なります。"
          },
          {
            q: "KeySayは機内モードで使えますか？",
            a: "はい。メーカーによれば認識はiPhone上で行われます。機内モードでメモに一文を話して確認できます。"
          },
          {
            q: "KeySayはどの音声モデルを使いますか？",
            a: "OpenAIのWhisperが内蔵され、Fermion Researchの英語モデルPhonon-2はiOS 18以降で任意にダウンロードできます。"
          },
          {
            q: "KeySayの最新バージョンは？",
            a: "App Storeの掲載は2026年11月23日付のバージョン1.80です（2027年1月1日確認）。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "メーカーの説明どおり認識を端末内にとどめ、買い切りも選べる音声中心のiPhoneキーボードがほしいなら、KeySayは試す価値があります。フルアクセス、バックグラウンド起動、非公開ソース、1日5分の無料枠を受け入れられるか確認してください。まずは機密でない文章で試し、機内モードでの動作もご自身で確かめてください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[App StoreのKeySay](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533) — バージョン1.80、料金、要件、プライバシーラベル。",
          "[KeySay公式サイト](https://keysay.app) — モデル、レイアウト、料金。",
          "[KeySayとApple音声入力の比較](https://keysay.app/keysay-vs-apple-dictation/) — 1日の無料枠。",
          "[オフライン入力ガイド](https://keysay.app/offline-dictation-iphone/) — 設定手順とバックグラウンド起動。",
          "[プライバシーポリシー](https://keysay.app/privacy.html) — 2026年10月26日発効。",
          "[Phonon-2モデルカード](https://huggingface.co/FermionResearch/Phonon-2) — 任意の英語モデル。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Dictionレビュー](/ja/power-local-llm/diction-review) — オープンソースの音声サーバーを持つiPhone用音声キーボード。",
          "[Hovorレビュー](/ja/power-local-llm/hovor-review) — MacとiPhone向けの音声入力アプリ。",
          "[Blitztextレビュー](/ja/power-local-llm/blitztext-review) — MacとiPhone向けのオープンソース音声入力アプリ。",
          "[OpenWhisprレビュー](/ja/power-local-llm/openwhispr-review) — ローカルモデルによる音声入力と会議メモ。"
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
    title: "Análise do KeySay: teclado de voz do iPhone sem internet",
    seoTitle: "Análise do KeySay: teclado de voz que roda offline",
    intro: "O KeySay é um teclado de voz para iPhone e iPad que, segundo o fabricante, transforma fala em texto com modelos no aparelho. Esta análise cobre a instalação, os dois modelos, o uso, erros comuns, preços e alternativas, com base na página da App Store, no site e na política de privacidade lidos em 1º de janeiro de 2027.",
    metaDescription: "Análise do KeySay: segundo o fabricante, este teclado de iPhone reconhece a fala no aparelho com Whisper ou Phonon-2, até offline. Veja os preços.",
    twitterDescription: "Análise do KeySay: segundo o fabricante, este teclado de iPhone reconhece a fala no aparelho com Whisper ou Phonon-2, até offline. Veja os preços.",
    audience: "Donos de iPhone que querem saber se o KeySay mantém mesmo o ditado no celular, o que significa «Permitir acesso total», o que o plano gratuito cobre e quais afirmações as fontes deixam sem confirmação.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do KeySay",
    targetKeywords: [
      "análise keysay",
      "keysay review",
      "keysay app",
      "keysay private dictation",
      "keysay teclado iphone",
      "keysay acesso total",
      "keysay preço",
      "keysay ditado offline"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad"
    ],
    leadAnswerBlock: "**O KeySay é um teclado de voz para iPhone e iPad que, segundo o fabricante, reconhece a fala no aparelho, então você pode ditar até no modo avião.** O Whisper vem embutido e o modelo em inglês Phonon-2 é um download opcional. A versão 1.80, de 23 de novembro de 2026, é grátis com cota diária; o uso ilimitado custa R$ 59,90 uma única vez.",
    quickAnswerTop: {
      pt: {
        question: "O KeySay precisa de internet?",
        answer: "Não, segundo o fabricante: o reconhecimento de fala roda no iPhone, inclusive no modo avião.",
        bullets: [
          "A rede é usada no download opcional do Phonon-2 e na checagem de compra com a Apple.",
          "O teclado exige acesso total, porque quem escuta é o app KeySay.",
          "Grátis até 5 minutos por dia; ilimitado por R$ 59,90 uma vez ou R$ 12,90 por mês (loja do Brasil).",
          "O app exige iOS 17, e o Phonon-2, iOS 18."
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
        label: "Antes de instalar o KeySay",
        anchor: "before-you-install"
      },
      {
        label: "O que é o KeySay?",
        anchor: "what-is-keysay"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "Instalar e configurar o KeySay",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware e sistema",
        anchor: "requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Recursos",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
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
            text: "O KeySay é um teclado de voz para iPhone e iPad que, segundo o fabricante, converte fala em texto com modelos Whisper executados no aparelho."
          },
          {
            type: "plain-terms",
            text: "Você instala o app, adiciona o teclado em Ajustes, permite o acesso total e dita em qualquer app enquanto o app KeySay fica aberto em segundo plano, segundo o fabricante."
          }
        ],
        items: [
          "Destaque: dois modelos de voz no aparelho, Whisper embutido e Phonon-2 para inglês, utilizáveis sem internet segundo o fabricante.",
          "Layouts: só voz, ou QWERTY com voz e autocorreção.",
          "Preço: grátis com cota diária; R$ 59,90 uma vez ou R$ 12,90 por mês para ditado ilimitado.",
          "Manutenção: versão 1.80 de 23 de novembro de 2026; lançado em 22 de julho de 2026.",
          "Fabricante: MARINER COMPUTING, LLC; a política de privacidade não informa endereço nem país."
        ],
        callouts: [
          {
            type: "note",
            text: "Sem teste próprio: a PromptQuorum não instalou nem executou o KeySay. As informações sobre privacidade, uso offline e precisão são do fabricante."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o KeySay",
        content: "**O teclado exige acesso total e o app KeySay em segundo plano: decida sobre os dois antes de instalar.**",
        items: [
          "Acesso total: o iOS não deixa teclados usarem o microfone, então o app KeySay escuta e passa o texto ao teclado, segundo a [página da App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533).",
          "App em segundo plano: o [guia offline](https://keysay.app/offline-dictation-iphone/) pede para deixar o KeySay aberto enquanto você dita.",
          "Limite diário: a [página de comparação](https://keysay.app/keysay-vs-apple-dictation/) informa 5 minutos grátis por dia.",
          "Privacidade: “sem servidores, sem análise, offline” vem da [política de privacidade](https://keysay.app/privacy.html) e da página da loja; não foi encontrado código-fonte para conferir.",
          "Alternativas: [Diction](/pt/power-local-llm/diction-review), [Hovor](/pt/power-local-llm/hovor-review) ou [Blitztext](/pt/power-local-llm/blitztext-review)."
        ],
        note: "Fontes lidas em 1º de janeiro de 2027."
      },
      overview: {
        id: "what-is-keysay",
        title: "O que é o KeySay?",
        content: [
          "**O KeySay é um teclado de sistema para iPhone e iPad que troca a digitação pelo ditado, com modelos de voz executados no aparelho.** Segundo o site, há um layout só de voz e outro QWERTY mais voz, além de autocorreção, vocabulário próprio e correções de palavras definidas por você.",
          "Ele é vendido na [App Store](https://apps.apple.com/br/app/keysay-private-dictation/id6762168533) pela MARINER COMPUTING, LLC e descrito em [keysay.app](https://keysay.app). O Whisper da OpenAI vem embutido; o Phonon-2, um modelo em inglês da Fermion Research, pode ser baixado dentro do app. Em iPhones com Apple Intelligence, a página diz que o modelo da Apple no aparelho pode corrigir palavras mal entendidas e remover vícios de fala."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**O KeySay é instalado pela App Store; não há outro download.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "iPhone e iPad",
            "Como obter": "[Página da App Store](https://apps.apple.com/br/app/keysay-private-dictation/id6762168533)"
          },
          {
            "Opção": "Site",
            "Como obter": "[keysay.app](https://keysay.app)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[keysay.app/privacy.html](https://keysay.app/privacy.html)"
          },
          {
            "Opção": "Preço na App Store do Brasil",
            "Como obter": "Grátis com cota diária; Unlimited Dictation R$ 59,90 uma vez; Unlimited Monthly R$ 12,90"
          }
        ],
        note: "Versão analisada: 1.80, de 23 de novembro de 2026, a atualização mais recente na App Store em 1º de janeiro de 2027. O download tem 198,7 MB segundo a loja; o Phonon-2 é baixado à parte. Os preços são os da loja do Brasil em 1º de janeiro de 2027 e podem mudar."
      },
      setup: {
        id: "setup",
        title: "Instalar e configurar o KeySay",
        content: "**Instale o app, adicione o teclado e permita o acesso total.**",
        numberedItems: [
          "Instale o KeySay pela [App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533).",
          "Abra o KeySay e siga a lista de configuração do microfone e do modelo de voz.",
          "Vá em Ajustes › Geral › Teclado › Teclados › Adicionar Novo Teclado e escolha KeySay.",
          "Ative “Permitir Acesso Total” para o teclado KeySay.",
          "Em qualquer app, troque para o KeySay na tecla do globo e toque para ditar.",
          "Opcional: baixe o Phonon-2 no app enquanto estiver online."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos de hardware e sistema",
        content: "**O KeySay exige iOS 17 ou posterior; o modelo opcional Phonon-2, iOS 18 ou posterior.**",
        columns: [
          "Item",
          "Detalhe"
        ],
        rows: [
          {
            Item: "Aparelho",
            Detalhe: "iPhone e iPad; a loja cita também iPod touch"
          },
          {
            Item: "Versão do iOS",
            Detalhe: "17.0 ou posterior; Phonon-2 no iOS 18"
          },
          {
            Item: "Teclado",
            Detalhe: "Adicionar o KeySay e permitir acesso total"
          },
          {
            Item: "Download",
            Detalhe: "198,7 MB; Phonon-2 separado"
          },
          {
            Item: "Limpeza do texto",
            Detalhe: "iPhones com Apple Intelligence"
          }
        ],
        note: "O fabricante não publica RAM mínima nem lista de idiomas de ditado."
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: "**Segundo o fabricante, os dois modelos de voz rodam no iPhone.**",
        items: [
          "**Whisper (OpenAI):** embutido e pronto após a instalação.",
          "**Phonon-2 (Fermion Research):** modelo opcional em inglês, baixado dentro do app; veja o [cartão do modelo](https://huggingface.co/FermionResearch/Phonon-2).",
          "**Modelo da Apple no aparelho:** com Apple Intelligence, pode corrigir palavras mal entendidas e tirar vícios de fala.",
          "**Offline:** baixe o Phonon-2 uma vez online; depois o ditado funciona sem conexão."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**Estes recursos vêm da página da App Store, do site e das notas da versão.**"
        ],
        items: [
          "**Teclado de voz.** Funciona como teclado de sistema em apps como Mensagens, Mail, Notas e Safari, com layout só de voz ou QWERTY mais voz.",
          "**Modelos de voz locais.** Whisper embutido e Phonon-2 como download opcional; ambos descritos como executados no iPhone.",
          "**Uso offline.** O fabricante diz que o ditado funciona sem conexão, inclusive no modo avião.",
          "**Vocabulário e correções.** Vocabulário próprio para nomes e jargões, e correções suas para palavras que ele entende mal.",
          "**Limpeza inteligente.** Em iPhones com Apple Intelligence, o modelo da Apple no aparelho corrige palavras mal entendidas e remove vícios de fala, segundo a página.",
          "**Ajudas de digitação.** Autocorreção, busca de emojis e barra de espaço tipo trackpad; as notas da versão 1.80 trazem novo visual e digitação na horizontal."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Mensagens, Mail, Notas, Safari:** troque na tecla do globo e dite onde você digitaria.",
          "**Layout só voz:** para texto quase todo falado; QWERTY com voz permite alternar.",
          "**Nomes e jargões:** adicione ao vocabulário personalizado.",
          "**Erros repetidos:** diga ao KeySay qual palavra ele entende errado e o que você quis dizer.",
          "**Teste offline:** ative o modo avião, abra o Notas e dite uma frase."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Fechar o app KeySay:** o teclado depende dele; deixe-o em segundo plano ([guia](https://keysay.app/offline-dictation-iphone/)).",
          "**Não permitir acesso total:** sem isso o texto não chega ao teclado.",
          "**Esquecer a tecla do globo:** adicionar o teclado não o seleciona.",
          "**Baixar o Phonon-2 offline:** é preciso conexão e iOS 18.",
          "**Usar o Phonon-2 em outros idiomas:** o fabricante o descreve como modelo em inglês."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo a política de privacidade, em vigor desde 26 de outubro de 2026, o KeySay não coleta informações pessoais, não tem contas e guarda ajustes e modelos de voz baixados no aparelho.** As compras são processadas pela Apple, e o app verifica o status da compra diretamente com a Apple.",
          "O único outro uso de rede citado pela política é o download opcional do Phonon-2, em que o serviço de hospedagem pode ver dados técnicos comuns, como o endereço IP. O selo de privacidade da App Store diz «Dados não coletados». O fabricante também diz que não há anúncios, análise nem rastreamento."
        ],
        callouts: [
          {
            type: "note",
            text: "O iOS mostra o aviso padrão para teclados que pedem acesso total. Esses pontos de privacidade são informações do fabricante."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Donos de iPhone que ditam com frequência** e querem um teclado voltado à voz em vez do botão de microfone da Apple.",
          "**Quem se importa com onde a fala é processada** e aceita se apoiar no fabricante e testar o modo avião por conta própria.",
          "**Usuários que preferem compra única a assinatura**, com um plano mensal como alternativa."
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
            App: "[Diction](/pt/power-local-llm/diction-review)",
            Plataformas: "iPhone",
            "Preço / licença": "Grátis / MIT (só o servidor)",
            "Diferença principal": "Teclado de voz com servidor de voz de código aberto que você mesmo roda; o texto das ferramentas de IA ainda pode ir para a nuvem"
          },
          {
            App: "[Hovor](/pt/power-local-llm/hovor-review)",
            Plataformas: "Mac, iPhone, Windows (beta)",
            "Preço / licença": "Grátis até 2.000 palavras por semana / código fechado",
            "Diferença principal": "App de ditado que usa a nuvem por padrão, com modelos opcionais no aparelho"
          },
          {
            App: "[Blitztext](/pt/power-local-llm/blitztext-review)",
            Plataformas: "Mac, iPhone, Windows (beta)",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "App de ditado de código aberto com modelos de voz no aparelho e modos de escrita"
          },
          {
            App: "[OpenWhispr](/pt/power-local-llm/openwhispr-review)",
            Plataformas: "Mac, Windows, Linux, iPhone",
            "Preço / licença": "Ditado local grátis / MIT",
            "Diferença principal": "Ditado e notas de reunião com modelos locais Whisper ou Parakeet ou um provedor na nuvem"
          },
          {
            App: "Ditado da Apple",
            Plataformas: "iPhone, iPad",
            "Preço / licença": "Grátis, nativo",
            "Diferença principal": "No aparelho ou na Apple, conforme os ajustes"
          }
        ],
        note: "Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas na página de cada um."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Por que o KeySay pede acesso total?",
            a: "Segundo a loja, o iOS não deixa teclados usarem o microfone, então o app KeySay escuta e entrega o texto ao teclado, o que exige acesso total. O fabricante diz não ter servidores para onde enviar algo."
          },
          {
            q: "Quanto custa o KeySay?",
            a: "Na App Store do Brasil é grátis com 5 minutos por dia; o ditado ilimitado custa R$ 59,90 uma vez ou R$ 12,90 por mês. Os preços mudam conforme o país."
          },
          {
            q: "O KeySay funciona no modo avião?",
            a: "Sim, segundo o fabricante, porque o reconhecimento roda no iPhone. Dite uma frase no Notas em modo avião para conferir."
          },
          {
            q: "Quais modelos de voz o KeySay usa?",
            a: "O Whisper da OpenAI vem embutido, e o Phonon-2, modelo em inglês da Fermion Research, é um download opcional a partir do iOS 18."
          },
          {
            q: "Qual é a versão mais recente do KeySay?",
            a: "A App Store mostra a versão 1.80, de 23 de novembro de 2026, conferida em 1º de janeiro de 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Vale testar o KeySay se você quer um teclado de iPhone pensado para voz que, segundo o fabricante, mantém o reconhecimento no telefone e pode ser comprado uma vez só. Veja se você aceita acesso total, app em segundo plano, código fechado e 5 minutos grátis por dia. Comece com texto sem dados sensíveis e teste o modo avião."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[KeySay na App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533) — versão 1.80, preços, requisitos e rótulo de privacidade.",
          "[Site do KeySay](https://keysay.app) — modelos, layouts e preço.",
          "[KeySay x Ditado da Apple](https://keysay.app/keysay-vs-apple-dictation/) — minutos grátis por dia.",
          "[Guia offline](https://keysay.app/offline-dictation-iphone/) — instalação e app em segundo plano.",
          "[Política de privacidade](https://keysay.app/privacy.html) — em vigor desde 26 de outubro de 2026.",
          "[Cartão do modelo Phonon-2](https://huggingface.co/FermionResearch/Phonon-2) — o modelo opcional em inglês."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Diction Review](/pt/power-local-llm/diction-review) — um teclado de voz para iPhone com servidor de voz de código aberto.",
          "[Hovor Review](/pt/power-local-llm/hovor-review) — um app de ditado para Mac e iPhone.",
          "[Blitztext Review](/pt/power-local-llm/blitztext-review) — um app de ditado de código aberto para Mac e iPhone.",
          "[OpenWhispr Review](/pt/power-local-llm/openwhispr-review) — ditado e notas de reunião com modelos locais."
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
    title: "مراجعة KeySay: لوحة مفاتيح صوتية تعمل دون إنترنت",
    seoTitle: "مراجعة KeySay: إملاء صوتي على iPhone دون إنترنت",
    intro: "KeySay لوحة مفاتيح صوتية لـ iPhone وiPad تحوّل الكلام إلى نص، بحسب صانعها، بنماذج تعمل على الجهاز. تغطي هذه المراجعة التثبيت والنموذجين والاستخدام والأخطاء الشائعة والأسعار والبدائل، استنادًا إلى صفحة App Store والموقع وسياسة الخصوصية المقروءة في 1 يناير 2027.",
    metaDescription: "مراجعة KeySay: بحسب صانعها، تتعرّف هذه اللوحة على الكلام داخل iPhone بنموذج Whisper أو Phonon-2 حتى دون إنترنت. خطوات الإعداد والأسعار والأخطاء.",
    twitterDescription: "مراجعة KeySay: بحسب صانعها، تتعرّف هذه اللوحة على الكلام داخل iPhone بنموذج Whisper أو Phonon-2 حتى دون إنترنت. خطوات الإعداد والأسعار والأخطاء.",
    audience: "مستخدمو iPhone الذين يريدون معرفة هل يُبقي KeySay الإملاء على الهاتف فعلاً، وماذا يعني «السماح بالوصول الكامل»، وما الذي تغطيه الخطة المجانية، وأي ادعاءات تتركها المصادر دون تأكيد.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة KeySay",
    targetKeywords: [
      "مراجعة keysay",
      "تطبيق keysay",
      "keysay private dictation",
      "لوحة مفاتيح keysay iphone",
      "keysay الوصول الكامل",
      "سعر keysay",
      "keysay إملاء بدون إنترنت"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad"
    ],
    leadAnswerBlock: "**KeySay لوحة مفاتيح صوتية لـ iPhone وiPad تتعرّف على الكلام على الجهاز بحسب صانعها، فيمكنك الإملاء حتى في وضع الطيران.** نموذج Whisper مدمج، ونموذج Phonon-2 للإنجليزية تنزيل اختياري. الإصدار 1.80 بتاريخ 23 نوفمبر 2026 مجاني بحصة يومية، والاستخدام غير المحدود بسعر 9.99 دولار مرة واحدة.",
    quickAnswerTop: {
      ar: {
        question: "هل يحتاج KeySay إلى اتصال بالإنترنت؟",
        answer: "لا، بحسب صانعه: يعمل التعرّف على الكلام داخل iPhone، حتى في وضع الطيران.",
        bullets: [
          "تُستخدم الشبكة للتنزيل الاختياري لنموذج Phonon-2 وللتحقق من الشراء لدى Apple.",
          "تحتاج اللوحة إلى «السماح بالوصول الكامل» لأن تطبيق KeySay هو الذي يستمع.",
          "المجاني 5 دقائق يوميًا؛ وغير المحدود 9.99 دولار مرة واحدة أو 1.99 دولار شهريًا (المتجر الأمريكي).",
          "يحتاج التطبيق إلى iOS 17، ونموذج Phonon-2 إلى iOS 18."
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
        label: "قبل تثبيت KeySay",
        anchor: "before-you-install"
      },
      {
        label: "ما هو KeySay؟",
        anchor: "what-is-keysay"
      },
      {
        label: "كيف تحصل عليه",
        anchor: "get-it"
      },
      {
        label: "تثبيت KeySay وإعداده",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد والنظام",
        anchor: "requirements"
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
            text: "KeySay لوحة مفاتيح صوتية لـ iPhone وiPad تحوّل الكلام إلى نص، بحسب صانعها، بنماذج Whisper التي تعمل على الجهاز."
          },
          {
            type: "plain-terms",
            text: "تثبّت التطبيق وتضيف لوحة المفاتيح من الإعدادات وتسمح بالوصول الكامل، ثم تُملي في أي تطبيق بينما يبقى تطبيق KeySay مفتوحاً في الخلفية، بحسب الصانع."
          }
        ],
        items: [
          "الميزة الأبرز: نموذجان صوتيان على الجهاز، Whisper المدمج وPhonon-2 للإنجليزية، ويعملان دون اتصال بحسب الصانع.",
          "التخطيطان: الصوت فقط، أو QWERTY مع الصوت والتصحيح التلقائي.",
          "السعر: مجاني بحصة يومية؛ والإملاء غير المحدود 9.99 دولار مرة واحدة أو 1.99 دولار شهريًا.",
          "الصيانة: الإصدار 1.80 بتاريخ 23 نوفمبر 2026؛ وأول إصدار في 22 يوليو 2026.",
          "الناشر: MARINER COMPUTING, LLC؛ ولا تذكر سياسة الخصوصية عنوانًا ولا دولة."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نختبره عمليًا: لم تثبّت PromptQuorum تطبيق KeySay ولم تشغّله. ما يرد عن الخصوصية والعمل دون اتصال والدقة هو كلام الصانع."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت KeySay",
        content: "**تحتاج اللوحة إلى الوصول الكامل وإلى بقاء تطبيق KeySay في الخلفية، فاحسم الأمرين قبل التثبيت.**",
        items: [
          "الوصول الكامل: لا يسمح iOS للوحات المفاتيح باستخدام الميكروفون، لذلك يستمع تطبيق KeySay ويمرّر النص إلى اللوحة، بحسب [صفحة App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533).",
          "التطبيق في الخلفية: يطلب [دليل الإملاء دون اتصال](https://keysay.app/offline-dictation-iphone/) إبقاء KeySay يعمل أثناء الإملاء.",
          "الحد اليومي: تذكر [صفحة المقارنة](https://keysay.app/keysay-vs-apple-dictation/) 5 دقائق مجانية كل يوم.",
          "الخصوصية: عبارة «لا خوادم ولا تحليلات ويعمل دون اتصال» مصدرها [سياسة الخصوصية](https://keysay.app/privacy.html) وصفحة المتجر؛ ولم يُعثر على شيفرة مصدرية للتحقق.",
          "البدائل: [Diction](/ar/power-local-llm/diction-review)، [Hovor](/ar/power-local-llm/hovor-review) أو [Blitztext](/ar/power-local-llm/blitztext-review)."
        ],
        note: "قُرئت المصادر في 1 يناير 2027."
      },
      overview: {
        id: "what-is-keysay",
        title: "ما هو KeySay؟",
        content: [
          "**KeySay لوحة مفاتيح نظامية لـ iPhone وiPad تستبدل الكتابة بالإملاء، وتستخدم نماذج صوتية تعمل على الجهاز.** بحسب موقعه، فيه تخطيط للصوت فقط وتخطيط QWERTY مع الصوت، إضافة إلى التصحيح التلقائي ومفردات مخصصة وتصحيحاتك الخاصة للكلمات.",
          "يُباع في [App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533) من MARINER COMPUTING, LLC ويُوصف في [keysay.app](https://keysay.app). نموذج Whisper من OpenAI مدمج؛ أما Phonon-2 وهو نموذج إنجليزي من Fermion Research فيمكن تنزيله داخل التطبيق. وعلى أجهزة iPhone التي تدعم Apple Intelligence تقول الصفحة إن نموذج Apple على الجهاز يمكنه تصحيح الكلمات المفهومة خطأً وحذف كلمات الحشو."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيف تحصل عليه",
        content: [
          "**يُثبَّت KeySay من App Store ولا يُعرض تنزيل آخر.**"
        ],
        columns: [
          "الخيار",
          "كيف تحصل عليه"
        ],
        rows: [
          {
            "الخيار": "iPhone وiPad",
            "كيف تحصل عليه": "[صفحة App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533)"
          },
          {
            "الخيار": "الموقع",
            "كيف تحصل عليه": "[keysay.app](https://keysay.app)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيف تحصل عليه": "[keysay.app/privacy.html](https://keysay.app/privacy.html)"
          },
          {
            "الخيار": "السعر في App Store الأمريكي",
            "كيف تحصل عليه": "مجاني بحصة يومية؛ Unlimited Dictation بسعر 9.99 دولار مرة واحدة؛ Unlimited Monthly بسعر 1.99 دولار"
          }
        ],
        note: "الإصدار المفحوص: 1.80 بتاريخ 23 نوفمبر 2026، وهو أحدث تحديث في App Store في 1 يناير 2027. حجم التنزيل 198.7 ميغابايت بحسب الصفحة؛ وPhonon-2 تنزيل منفصل. الأسعار هي ما عرضه المتجر الأمريكي في 1 يناير 2027 وقد تختلف من بلد إلى آخر."
      },
      setup: {
        id: "setup",
        title: "تثبيت KeySay وإعداده",
        content: "**ثبّت التطبيق وأضف لوحة المفاتيح واسمح بالوصول الكامل.**",
        numberedItems: [
          "ثبّت KeySay من [App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533).",
          "افتح KeySay واتبع قائمة الإعداد الخاصة بالميكروفون والنموذج الصوتي.",
          "انتقل إلى الإعدادات › عام › لوحة المفاتيح › لوحات المفاتيح › إضافة لوحة مفاتيح جديدة واختر KeySay.",
          "فعّل «السماح بالوصول الكامل» للوحة KeySay.",
          "في أي تطبيق، بدّل إلى KeySay بمفتاح الكرة الأرضية ثم انقر للإملاء.",
          "اختياري: نزّل Phonon-2 من داخل التطبيق وأنت متصل."
        ]
      },
      requirements: {
        id: "requirements",
        title: "متطلبات العتاد والنظام",
        content: "**يحتاج KeySay إلى iOS 17 أو أحدث، ويحتاج نموذج Phonon-2 الاختياري إلى iOS 18 أو أحدث.**",
        columns: [
          "البند",
          "التفاصيل"
        ],
        rows: [
          {
            "البند": "الجهاز",
            "التفاصيل": "iPhone وiPad؛ وتذكر الصفحة iPod touch"
          },
          {
            "البند": "إصدار iOS",
            "التفاصيل": "17.0 أو أحدث؛ وPhonon-2 من iOS 18"
          },
          {
            "البند": "لوحة المفاتيح",
            "التفاصيل": "إضافة KeySay والسماح بالوصول الكامل"
          },
          {
            "البند": "حجم التنزيل",
            "التفاصيل": "198.7 ميغابايت؛ وPhonon-2 منفصل"
          },
          {
            "البند": "تنقيح النص",
            "التفاصيل": "هواتف تدعم Apple Intelligence"
          }
        ],
        note: "لا ينشر الصانع حدًا أدنى للذاكرة ولا قائمة بلغات الإملاء."
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: "**يعمل النموذجان الصوتيان على iPhone بحسب الصانع.**",
        items: [
          "**Whisper (من OpenAI):** مدمج وجاهز بعد التثبيت.",
          "**Phonon-2 (من Fermion Research):** نموذج إنجليزي اختياري يُنزَّل داخل التطبيق؛ انظر [بطاقة النموذج](https://huggingface.co/FermionResearch/Phonon-2).",
          "**نموذج Apple على الجهاز:** في الهواتف الداعمة لـ Apple Intelligence يمكنه تصحيح الكلمات المسموعة خطأً وحذف الحشو.",
          "**دون اتصال:** نزّل Phonon-2 مرة وأنت متصل، ثم يعمل الإملاء دون شبكة."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**هذه الميزات مأخوذة من صفحة App Store والموقع وملاحظات الإصدار.**"
        ],
        items: [
          "**لوحة مفاتيح صوتية.** تعمل لوحة مفاتيح نظامية في تطبيقات مثل الرسائل والبريد والملاحظات وSafari، بتخطيط صوتي فقط أو QWERTY مع الصوت.",
          "**نماذج صوتية محلية.** Whisper مدمج وPhonon-2 تنزيل اختياري؛ وكلاهما موصوف بأنه يعمل على الـ iPhone.",
          "**الاستخدام دون إنترنت.** يقول الصانع إن الإملاء يعمل دون اتصال، بما في ذلك وضع الطيران.",
          "**المفردات والتصحيحات.** مفردات مخصصة للأسماء والمصطلحات، وتصحيحاتك الخاصة للكلمات التي يسيء فهمها.",
          "**التنظيف الذكي.** في أجهزة iPhone التي تدعم Apple Intelligence يصحّح نموذج Apple على الجهاز الكلمات المفهومة خطأً ويحذف كلمات الحشو، بحسب الصفحة.",
          "**مساعدات الكتابة.** تصحيح تلقائي وبحث عن الرموز التعبيرية ومفتاح مسافة بشكل لوحة لمس؛ وتذكر ملاحظات الإصدار 1.80 مظهراً جديداً وكتابة بالوضع الأفقي."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**الرسائل والبريد والملاحظات وSafari:** بدّل بمفتاح الكرة الأرضية وأملِ حيث تكتب.",
          "**تخطيط الصوت فقط:** للنص المنطوق غالبًا؛ ويتيح QWERTY مع الصوت التناوب بين الكتابة والكلام.",
          "**الأسماء والمصطلحات:** أضفها إلى المفردات المخصصة.",
          "**الأخطاء المتكررة:** أخبر KeySay بالكلمة التي يسمعها خطأ وبما قصدت.",
          "**تجربة دون اتصال:** فعّل وضع الطيران وافتح الملاحظات وأملِ جملة."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**إغلاق تطبيق KeySay:** اللوحة تعتمد عليه؛ أبقه في الخلفية ([الدليل](https://keysay.app/offline-dictation-iphone/)).",
          "**رفض الوصول الكامل:** عندها لا يصل النص إلى اللوحة.",
          "**نسيان مفتاح الكرة الأرضية:** إضافة اللوحة لا تعني اختيارها.",
          "**تنزيل Phonon-2 دون اتصال:** يتطلب اتصالًا وiOS 18.",
          "**استخدام Phonon-2 للغات أخرى:** يصفه الصانع بأنه نموذج إنجليزي."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**بحسب سياسة الخصوصية السارية منذ 26 أكتوبر 2026، لا يجمع KeySay أي معلومات شخصية، ولا توجد حسابات، وتُحفظ الإعدادات والنماذج الصوتية المنزَّلة على الجهاز.** تتولى Apple عمليات الشراء، ويتحقق التطبيق من حالة الشراء مباشرة لدى Apple.",
          "الاستخدام الوحيد الآخر للشبكة الذي تذكره السياسة هو تنزيل Phonon-2 الاختياري، وفيه قد ترى خدمة الاستضافة معلومات تقنية معتادة مثل عنوان IP. وتقول بطاقة الخصوصية في App Store «لا تُجمع بيانات». ويضيف الصانع أنه لا توجد إعلانات ولا تحليلات ولا تتبع."
        ],
        callouts: [
          {
            type: "note",
            text: "يعرض iOS تحذيره المعتاد للوحات المفاتيح التي تطلب الوصول الكامل. ونقاط الخصوصية هذه هي كلام الصانع."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**مستخدمو iPhone الذين يُملون كثيراً** ويريدون لوحة مفاتيح تتمحور حول الصوت بدل زر الميكروفون من Apple.",
          "**من يهمّهم مكان معالجة الكلام** ويقبلون الاعتماد على كلام الصانع مع اختبار وضع الطيران بأنفسهم.",
          "**المستخدمون الذين يفضلون الشراء مرة واحدة على الاشتراك**، مع خطة شهرية بديلاً."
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
            "التطبيق": "[Diction](/ar/power-local-llm/diction-review)",
            "المنصات": "iPhone",
            "السعر / الترخيص": "مجاني / MIT (الخادم فقط)",
            "الفرق الرئيسي": "لوحة مفاتيح صوتية مع خادم صوتي مفتوح المصدر تشغّله بنفسك؛ وقد يذهب نص أدوات الذكاء الاصطناعي إلى سحابتها"
          },
          {
            "التطبيق": "[Hovor](/ar/power-local-llm/hovor-review)",
            "المنصات": "Mac وiPhone وWindows (تجريبي)",
            "السعر / الترخيص": "مجاني حتى 2,000 كلمة أسبوعياً / مغلق المصدر",
            "الفرق الرئيسي": "تطبيق إملاء يستخدم السحابة افتراضياً، مع نماذج اختيارية على الجهاز"
          },
          {
            "التطبيق": "[Blitztext](/ar/power-local-llm/blitztext-review)",
            "المنصات": "Mac وiPhone وWindows (تجريبي)",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "تطبيق إملاء مفتوح المصدر بنماذج صوتية على الجهاز وأنماط كتابة"
          },
          {
            "التطبيق": "[OpenWhispr](/ar/power-local-llm/openwhispr-review)",
            "المنصات": "Mac وWindows وLinux وiPhone",
            "السعر / الترخيص": "الإملاء المحلي مجاني / MIT",
            "الفرق الرئيسي": "إملاء وملاحظات اجتماعات بنماذج Whisper أو Parakeet محلية أو بمزوّد سحابي"
          },
          {
            "التطبيق": "إملاء Apple",
            "المنصات": "iPhone وiPad",
            "السعر / الترخيص": "مجاني ومدمج",
            "الفرق الرئيسي": "على الجهاز أو لدى Apple بحسب الإعدادات"
          }
        ],
        note: "تتغير معلومات المنافسين كثيرًا؛ تحقق من السعر والترخيص والمنصات في صفحة كل تطبيق."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "لماذا يطلب KeySay الوصول الكامل؟",
            a: "بحسب صفحة المتجر، لا يسمح iOS للوحات المفاتيح باستخدام الميكروفون، فيستمع تطبيق KeySay ويسلّم النص إلى اللوحة، وهذا يتطلب الوصول الكامل. ويقول الصانع إنه لا يملك خوادم يُرسل إليها شيء."
          },
          {
            q: "كم سعر KeySay؟",
            a: "في App Store الأمريكي التطبيق مجاني بحصة 5 دقائق يوميًا، والإملاء غير المحدود 9.99 دولار مرة واحدة أو 1.99 دولار شهريًا. وتختلف الأسعار بين البلدان."
          },
          {
            q: "هل يعمل KeySay في وضع الطيران؟",
            a: "نعم بحسب الصانع، لأن التعرّف يتم على iPhone. أملِ جملة في الملاحظات في وضع الطيران للتحقق."
          },
          {
            q: "ما النماذج الصوتية التي يستخدمها KeySay؟",
            a: "Whisper من OpenAI مدمج، وPhonon-2 النموذج الإنجليزي من Fermion Research تنزيل اختياري من iOS 18."
          },
          {
            q: "ما أحدث إصدار من KeySay؟",
            a: "يعرض App Store الإصدار 1.80 بتاريخ 23 نوفمبر 2026، وقد تُحقق منه في 1 يناير 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يستحق KeySay التجربة إن أردت لوحة مفاتيح على iPhone محورها الصوت، تبقي التعرّف داخل الهاتف بحسب صانعها ويمكن شراؤها مرة واحدة. تأكد من قبولك الوصول الكامل وتطبيقًا في الخلفية وشيفرة مغلقة و5 دقائق مجانية يوميًا. ابدأ بنص غير حساس وجرّب وضع الطيران بنفسك."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[KeySay في App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533) — الإصدار 1.80 والأسعار والمتطلبات وبطاقة الخصوصية.",
          "[موقع KeySay](https://keysay.app) — النماذج والتخطيطان والسعر.",
          "[مقارنة KeySay بإملاء Apple](https://keysay.app/keysay-vs-apple-dictation/) — الدقائق المجانية اليومية.",
          "[دليل الإملاء دون اتصال](https://keysay.app/offline-dictation-iphone/) — خطوات الإعداد والتطبيق في الخلفية.",
          "[سياسة الخصوصية](https://keysay.app/privacy.html) — سارية من 26 أكتوبر 2026.",
          "[بطاقة نموذج Phonon-2](https://huggingface.co/FermionResearch/Phonon-2) — النموذج الإنجليزي الاختياري."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Diction](/ar/power-local-llm/diction-review) — لوحة مفاتيح صوتية لـ iPhone مع خادم صوتي مفتوح المصدر.",
          "[مراجعة Hovor](/ar/power-local-llm/hovor-review) — تطبيق إملاء لنظامي Mac وiPhone.",
          "[مراجعة Blitztext](/ar/power-local-llm/blitztext-review) — تطبيق إملاء مفتوح المصدر لنظامي Mac وiPhone.",
          "[مراجعة OpenWhispr](/ar/power-local-llm/openwhispr-review) — إملاء وملاحظات اجتماعات بنماذج محلية."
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
    title: "KeySay 评测：离线也能用的 iPhone 语音键盘",
    seoTitle: "KeySay 评测：支持离线的 iPhone 语音键盘",
    intro: "KeySay 是一款 iPhone 和 iPad 语音键盘，据开发者称，它用设备上的模型把语音转成文字。本评测依据 2027 年 1 月 1 日查阅的 App Store 页面、官网和隐私政策，介绍安装、两个模型、用法、常见错误、价格和替代应用。",
    metaDescription: "KeySay 评测：据开发者称，这款 iPhone 语音键盘用 Whisper 或 Phonon-2 在设备端识别语音，离线也能用。本文介绍安装步骤、价格与常见错误。",
    twitterDescription: "KeySay 评测：据开发者称，这款 iPhone 语音键盘用 Whisper 或 Phonon-2 在设备端识别语音，离线也能用。本文介绍安装步骤、价格与常见错误。",
    audience: "想知道 KeySay 是否真的把听写留在手机上、“允许完全访问”是什么意思、免费版覆盖什么，以及哪些说法来源尚未证实的 iPhone 用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "KeySay 点评",
    targetKeywords: [
      "keysay 点评",
      "keysay 应用",
      "keysay private dictation",
      "keysay iphone 键盘",
      "keysay 完全访问",
      "keysay 价格",
      "keysay 离线听写"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad"
    ],
    leadAnswerBlock: "**KeySay 是一款 iPhone 和 iPad 语音键盘，据开发者称语音在设备上识别，因此飞行模式下也能听写。** Whisper 已内置，英语模型 Phonon-2 可选下载。2026 年 11 月 23 日发布的 1.80 版有每日免费额度；无限使用为一次性 $9.99。",
    quickAnswerTop: {
      zh: {
        question: "KeySay 需要联网吗？",
        answer: "不需要。据开发者称，语音识别在 iPhone 上运行，飞行模式下也可以。",
        bullets: [
          "网络用于可选的 Phonon-2 下载和向 Apple 核对购买状态。",
          "收音由 KeySay 应用完成，因此键盘需要“允许完全访问”。",
          "免费额度为每天 5 分钟；无限使用一次性 $9.99 或每月 $1.99（美国商店）。",
          "应用需要 iOS 17，Phonon-2 需要 iOS 18。"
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
        label: "安装 KeySay 之前",
        anchor: "before-you-install"
      },
      {
        label: "KeySay 是什么？",
        anchor: "what-is-keysay"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "安装与设置 KeySay",
        anchor: "setup"
      },
      {
        label: "硬件与系统要求",
        anchor: "requirements"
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
        label: "适合哪些人",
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
            text: "KeySay 是一款 iPhone 和 iPad 语音键盘，据开发者称，它用在设备上运行的 Whisper 模型把语音转成文字。"
          },
          {
            type: "plain-terms",
            text: "你安装应用，在设置里添加键盘并允许完全访问，据开发者称，在 KeySay 应用保持后台打开的同时，就可以在任何应用里听写。"
          }
        ],
        items: [
          "亮点：设备端有两个语音模型，内置的 Whisper 和面向英语的 Phonon-2，据开发者称都可离线使用。",
          "布局：纯语音，或带自动纠错的 QWERTY 加语音。",
          "价格：有每日免费额度；无限听写一次性 $9.99 或每月 $1.99。",
          "维护：2026 年 11 月 23 日的 1.80 版；首次发布于 2026 年 7 月 22 日。",
          "发行方：MARINER COMPUTING, LLC；隐私政策未给出地址或国家。"
        ],
        callouts: [
          {
            type: "note",
            text: "未经实测：PromptQuorum 没有安装或运行过 KeySay。关于隐私、离线和准确度的说法均来自开发者。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 KeySay 之前",
        content: "**键盘需要完全访问权限，且 KeySay 应用要在后台运行，安装前请先考虑这两点。**",
        items: [
          "完全访问：iOS 不允许键盘使用麦克风，因此由 KeySay 应用收音再把文字交给键盘（见 [App Store 页面](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533)）。",
          "后台运行：[离线听写指南](https://keysay.app/offline-dictation-iphone/)要求听写时让 KeySay 保持运行。",
          "每日上限：[对比页面](https://keysay.app/keysay-vs-apple-dictation/)称每天有 5 分钟免费时长。",
          "隐私：“无服务器、无分析、可离线”来自[隐私政策](https://keysay.app/privacy.html)和商店页面；未找到可供核对的源代码。",
          "替代应用：[Diction](/zh/power-local-llm/diction-review)、[Hovor](/zh/power-local-llm/hovor-review)、[Blitztext](/zh/power-local-llm/blitztext-review)。"
        ],
        note: "资料查阅日期：2027 年 1 月 1 日。"
      },
      overview: {
        id: "what-is-keysay",
        title: "KeySay 是什么？",
        content: [
          "**KeySay 是 iPhone 和 iPad 上的系统键盘，用听写取代打字，使用在设备上运行的语音模型。** 据官网介绍，它有纯语音布局和 QWERTY 加语音布局，并带有自动更正、自定义词汇和你自己设定的纠错词。",
          "它由 MARINER COMPUTING, LLC 在 [App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533) 销售，并在 [keysay.app](https://keysay.app) 介绍。内置 OpenAI 的 Whisper；Fermion Research 的英语模型 Phonon-2 可以在应用内下载。页面称，在支持 Apple Intelligence 的 iPhone 上，设备端的 Apple 模型可以修正听错的词并去掉口头语。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**KeySay 通过 App Store 安装，没有其他下载渠道。**"
        ],
        columns: [
          "方式",
          "获取方法"
        ],
        rows: [
          {
            "方式": "iPhone 和 iPad",
            "获取方法": "[App Store 页面](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533)"
          },
          {
            "方式": "官网",
            "获取方法": "[keysay.app](https://keysay.app)"
          },
          {
            "方式": "隐私政策",
            "获取方法": "[keysay.app/privacy.html](https://keysay.app/privacy.html)"
          },
          {
            "方式": "美国 App Store 价格",
            "获取方法": "免费并有每日额度；Unlimited Dictation 一次性 $9.99；Unlimited Monthly $1.99"
          }
        ],
        note: "核查的版本：1.80（2026 年 11 月 23 日），是 2027 年 1 月 1 日时 App Store 上的最新更新。页面显示下载大小为 198.7 MB；Phonon-2 另行下载。价格为 2027 年 1 月 1 日美国商店所示，各国可能不同。"
      },
      setup: {
        id: "setup",
        title: "安装与设置 KeySay",
        content: "**安装应用、添加键盘并允许完全访问。**",
        numberedItems: [
          "从 [App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533) 安装 KeySay。",
          "打开 KeySay，按清单完成麦克风权限和语音模型设置。",
          "进入“设置 › 通用 › 键盘 › 键盘 › 添加新键盘”，选择 KeySay。",
          "为 KeySay 键盘开启“允许完全访问”。",
          "在任意应用中用地球键切换到 KeySay，点击开始听写。",
          "可选：联网时在应用内下载 Phonon-2。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "硬件与系统要求",
        content: "**KeySay 需要 iOS 17 或更高版本；可选的 Phonon-2 模型需要 iOS 18 或更高版本。**",
        columns: [
          "项目",
          "说明"
        ],
        rows: [
          {
            "项目": "设备",
            "说明": "iPhone 和 iPad（页面还列出 iPod touch）"
          },
          {
            "项目": "iOS 版本",
            "说明": "17.0 及以上；Phonon-2 需 iOS 18"
          },
          {
            "项目": "键盘设置",
            "说明": "添加 KeySay 并允许完全访问"
          },
          {
            "项目": "下载大小",
            "说明": "198.7 MB；Phonon-2 另行下载"
          },
          {
            "项目": "文本整理",
            "说明": "支持 Apple Intelligence 的 iPhone"
          }
        ],
        note: "开发者未公布最低内存，也未列出听写支持的语言。"
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: "**据开发者称，两个语音模型都在 iPhone 上运行。**",
        items: [
          "**Whisper（OpenAI）：** 内置，安装后即可使用。",
          "**Phonon-2（Fermion Research）：** 可选的英语模型，在应用内下载，见[模型卡](https://huggingface.co/FermionResearch/Phonon-2)。",
          "**Apple 设备端模型：** 在支持 Apple Intelligence 的 iPhone 上可纠正听错的词并去掉口头语。",
          "**离线：** 联网时下载一次 Phonon-2，之后无需网络即可听写。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**以下功能来自 App Store 页面、官网和版本说明。**"
        ],
        items: [
          "**语音键盘。** 在信息、邮件、备忘录和 Safari 等应用中作为系统键盘使用，可选纯语音或 QWERTY 加语音布局。",
          "**本地语音模型。** 内置 Whisper，Phonon-2 为可选下载；两者都被描述为在 iPhone 上运行。",
          "**离线使用。** 开发者称，听写无需联网，飞行模式下也可用。",
          "**词汇与纠错。** 可为人名和行话添加自定义词汇，并为听错的词设置自己的纠正。",
          "**智能整理。** 页面称，在支持 Apple Intelligence 的 iPhone 上，设备端的 Apple 模型会修正听错的词并去掉口头语。",
          "**输入辅助。** 自动更正、表情符号搜索和触控板式空格键；1.80 版发行说明提到新外观和横屏输入。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**信息、邮件、备忘录、Safari：** 用地球键切换，在打字的地方直接说话。",
          "**纯语音布局：** 适合以说话为主；QWERTY 加语音可打字和说话交替。",
          "**人名和术语：** 添加到自定义词汇。",
          "**反复出错的词：** 告诉 KeySay 它听错了什么、你本来想说什么。",
          "**离线验证：** 打开飞行模式，在备忘录里说一句话。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**关闭 KeySay 应用：** 键盘依赖它，请保持后台运行（[指南](https://keysay.app/offline-dictation-iphone/)）。",
          "**不允许完全访问：** 文字无法交给键盘。",
          "**忘记地球键：** 添加键盘并不会自动切换。",
          "**离线时下载 Phonon-2：** 下载需要网络和 iOS 18。",
          "**用 Phonon-2 听写其他语言：** 开发者称它是英语模型。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**据 2026 年 10 月 26 日生效的隐私政策，KeySay 不收集个人信息，没有账户，设置和已下载的语音模型都保存在设备上。** 购买由 Apple 处理，应用直接向 Apple 核对购买状态。",
          "政策提到的唯一其他联网用途是可选的 Phonon-2 下载，此时托管服务可能看到 IP 地址等常规技术信息。App Store 的隐私标签为“未收集数据”。开发者还称没有广告、分析或跟踪。"
        ],
        callouts: [
          {
            type: "note",
            text: "对请求完全访问的键盘，iOS 会显示其通用警告。以上隐私要点来自开发者的说明。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合哪些人",
        items: [
          "**经常听写的 iPhone 用户**，想要以语音为主的键盘，而不是苹果自带的麦克风按钮。",
          "**在意语音在哪里处理的人**，愿意参考开发者的说法，并自己在飞行模式下验证。",
          "**更喜欢一次性购买而非订阅的用户**，月付方案可作为替代。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Diction](/zh/power-local-llm/diction-review)",
            "平台": "iPhone",
            "价格 / 许可证": "免费 / MIT（仅服务器）",
            "主要区别": "带可自行运行的开源语音服务器的语音键盘；其 AI 工具用的文字仍可能发往云端"
          },
          {
            "应用": "[Hovor](/zh/power-local-llm/hovor-review)",
            "平台": "Mac、iPhone、Windows（测试版）",
            "价格 / 许可证": "每周 2,000 词内免费 / 闭源",
            "主要区别": "默认使用云端的听写应用，设备端模型为可选"
          },
          {
            "应用": "[Blitztext](/zh/power-local-llm/blitztext-review)",
            "平台": "Mac、iPhone、Windows（测试版）",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "带设备端语音模型和写作模式的开源听写应用"
          },
          {
            "应用": "[OpenWhispr](/zh/power-local-llm/openwhispr-review)",
            "平台": "Mac、Windows、Linux、iPhone",
            "价格 / 许可证": "本地听写免费 / MIT",
            "主要区别": "用本地 Whisper 或 Parakeet 模型或云端服务商做听写和会议笔记"
          },
          {
            "应用": "Apple 听写",
            "平台": "iPhone、iPad",
            "价格 / 许可证": "免费，系统内置",
            "主要区别": "视设置在设备上或由 Apple 处理"
          }
        ],
        note: "竞品信息变化较快，价格、许可和平台请以各自页面为准。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "KeySay 为什么要求完全访问？",
            a: "据商店页面说明，iOS 不允许键盘使用麦克风，所以由 KeySay 应用收音并把文字交给键盘，这一步需要完全访问。开发者称没有可接收数据的服务器。"
          },
          {
            q: "KeySay 多少钱？",
            a: "在美国 App Store 上有每天 5 分钟的免费额度，无限听写为一次性 $9.99 或每月 $1.99。各国价格不同。"
          },
          {
            q: "KeySay 在飞行模式下能用吗？",
            a: "据开发者称可以，因为识别在 iPhone 上完成。可在飞行模式下向备忘录说一句话验证。"
          },
          {
            q: "KeySay 使用哪些语音模型？",
            a: "内置 OpenAI 的 Whisper；Fermion Research 的英语模型 Phonon-2 可在 iOS 18 及以上版本选择下载。"
          },
          {
            q: "KeySay 最新版本是什么？",
            a: "App Store 显示 1.80 版，日期为 2026 年 11 月 23 日（2027 年 1 月 1 日核查）。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果你想要一款以语音为主、据开发者称识别留在手机上、且可一次性买断的 iPhone 键盘，KeySay 值得一试。请确认你能接受完全访问、应用后台运行、闭源以及每天 5 分钟的免费额度。先用不敏感的文字试用，并亲自在飞行模式下验证。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[App Store 上的 KeySay](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533) — 1.80 版、价格、要求和隐私标签。",
          "[KeySay 官网](https://keysay.app) — 模型、布局和价格。",
          "[KeySay 与 Apple 听写对比](https://keysay.app/keysay-vs-apple-dictation/) — 每日免费时长。",
          "[离线听写指南](https://keysay.app/offline-dictation-iphone/) — 设置步骤与后台运行。",
          "[隐私政策](https://keysay.app/privacy.html) — 2026 年 10 月 26 日生效。",
          "[Phonon-2 模型卡](https://huggingface.co/FermionResearch/Phonon-2) — 可选英语模型。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Diction 点评](/zh/power-local-llm/diction-review) — 带开源语音服务器的 iPhone 语音键盘。",
          "[Hovor 点评](/zh/power-local-llm/hovor-review) — 面向 Mac 和 iPhone 的听写应用。",
          "[Blitztext 点评](/zh/power-local-llm/blitztext-review) — 面向 Mac 和 iPhone 的开源听写应用。",
          "[OpenWhispr 点评](/zh/power-local-llm/openwhispr-review) — 用本地模型做听写和会议笔记。"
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
    title: "KeySay 리뷰: 오프라인에서도 되는 iPhone 음성 키보드",
    seoTitle: "KeySay 리뷰: 오프라인 iPhone 음성 입력 키보드",
    intro: "KeySay는 제작사에 따르면 기기 안의 모델로 음성을 글자로 바꾸는 iPhone·iPad용 음성 키보드입니다. 이 리뷰는 2027년 1월 1일에 확인한 App Store 정보, 웹사이트, 개인정보 처리방침을 바탕으로 설치, 두 모델, 사용법, 흔한 실수, 가격, 대안을 다룹니다.",
    metaDescription: "KeySay 리뷰: 제작사에 따르면 Whisper 또는 Phonon-2로 기기 안에서 음성을 인식해 오프라인에서도 쓰는 iPhone 키보드입니다. 설치 방법과 가격을 정리했습니다.",
    twitterDescription: "KeySay 리뷰: 제작사에 따르면 Whisper 또는 Phonon-2로 기기 안에서 음성을 인식해 오프라인에서도 쓰는 iPhone 키보드입니다. 설치 방법과 가격을 정리했습니다.",
    audience: "KeySay가 정말 받아쓰기를 휴대폰 안에서만 처리하는지, 전체 접근 허용이 무슨 뜻인지, 무료 요금제가 어디까지인지, 출처가 확인해 주지 않은 주장이 무엇인지 알고 싶은 iPhone 사용자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "KeySay 리뷰",
    targetKeywords: [
      "keysay 리뷰",
      "keysay 앱",
      "keysay private dictation",
      "keysay 아이폰 키보드",
      "keysay 전체 접근",
      "keysay 가격",
      "keysay 오프라인 받아쓰기"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad"
    ],
    leadAnswerBlock: "**KeySay는 제작사에 따르면 음성을 기기 안에서 인식하는 iPhone·iPad용 음성 키보드라서 비행기 모드에서도 받아쓰기가 됩니다.** Whisper가 내장되어 있고 영어 모델 Phonon-2는 선택 다운로드입니다. 2026년 11월 23일의 1.80 버전은 하루 무료 사용량이 있으며, 무제한은 ₩17,000 한 번 결제입니다.",
    quickAnswerTop: {
      ko: {
        question: "KeySay는 인터넷 연결이 필요합니까?",
        answer: "아닙니다. 제작사에 따르면 음성 인식은 비행기 모드에서도 iPhone에서 실행됩니다.",
        bullets: [
          "통신은 선택 사항인 Phonon-2 다운로드와 Apple 구매 확인에 쓰입니다.",
          "KeySay 앱이 듣기 때문에 키보드에 “전체 접근 허용”이 필요합니다.",
          "무료는 하루 5분, 무제한은 ₩17,000(한 번 결제) 또는 월 ₩3,300입니다(한국 스토어).",
          "앱은 iOS 17, Phonon-2는 iOS 18 이상이 필요합니다."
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
        label: "KeySay 설치 전에 확인할 점",
        anchor: "before-you-install"
      },
      {
        label: "KeySay란?",
        anchor: "what-is-keysay"
      },
      {
        label: "입수 방법",
        anchor: "get-it"
      },
      {
        label: "KeySay 설치와 설정",
        anchor: "setup"
      },
      {
        label: "하드웨어 및 시스템 요구 사항",
        anchor: "requirements"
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
        anchor: "usage"
      },
      {
        label: "흔한 실수",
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
            text: "KeySay는 제작사에 따르면 기기에서 실행되는 Whisper 모델로 음성을 텍스트로 바꾸는 iPhone·iPad용 음성 키보드입니다."
          },
          {
            type: "plain-terms",
            text: "앱을 설치하고 설정에서 키보드를 추가한 뒤 전체 접근을 허용하면, 제작사 설명으로는 KeySay 앱을 백그라운드에 열어 둔 채 어느 앱에서든 받아쓰기를 할 수 있습니다."
          }
        ],
        items: [
          "강점: 기기 안의 음성 모델 두 가지(내장 Whisper, 영어용 Phonon-2)이며 제작사에 따르면 모두 오프라인에서 작동합니다.",
          "레이아웃: 음성 전용 또는 자동 수정이 있는 QWERTY+음성.",
          "가격: 하루 사용량이 있는 무료, 무제한은 ₩17,000(한 번 결제) 또는 월 ₩3,300.",
          "유지 관리: 2026년 11월 23일의 1.80 버전, 첫 출시는 2026년 7월 22일.",
          "배급사: MARINER COMPUTING, LLC. 개인정보 처리방침에 주소나 국가는 없습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 테스트하지 않았습니다. PromptQuorum은 KeySay를 설치하거나 실행하지 않았습니다. 개인정보, 오프라인 작동, 정확도에 관한 설명은 제작사의 주장입니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "KeySay 설치 전에 확인할 점",
        content: "**키보드에는 전체 접근 권한이 필요하고 KeySay 앱이 백그라운드에서 실행되어야 하므로 설치 전에 두 가지를 확인하십시오.**",
        items: [
          "전체 접근: iOS는 키보드의 마이크 사용을 허용하지 않으므로 KeySay 앱이 듣고 글자를 키보드에 전달합니다([App Store 정보](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533)).",
          "백그라운드 실행: [오프라인 받아쓰기 안내](https://keysay.app/offline-dictation-iphone/)는 받아쓰는 동안 KeySay를 켜 두라고 설명합니다.",
          "하루 한도: [비교 페이지](https://keysay.app/keysay-vs-apple-dictation/)에 따르면 매일 5분이 무료입니다.",
          "개인정보: “서버 없음, 분석 없음, 오프라인”은 [개인정보 처리방침](https://keysay.app/privacy.html)과 스토어 설명이며, 확인할 소스 코드는 찾지 못했습니다.",
          "대안: [Diction](/ko/power-local-llm/diction-review), [Hovor](/ko/power-local-llm/hovor-review), [Blitztext](/ko/power-local-llm/blitztext-review)."
        ],
        note: "자료 확인일: 2027년 1월 1일."
      },
      overview: {
        id: "what-is-keysay",
        title: "KeySay란?",
        content: [
          "**KeySay는 타이핑 대신 받아쓰기를 쓰게 해 주는 iPhone·iPad용 시스템 키보드로, 기기에서 실행되는 음성 모델을 사용합니다.** 웹사이트에 따르면 음성 전용 레이아웃과 QWERTY+음성 레이아웃이 있고, 자동 수정, 사용자 어휘, 잘못 알아듣는 단어에 대한 직접 수정을 지원합니다.",
          "MARINER COMPUTING, LLC가 [App Store](https://apps.apple.com/kr/app/keysay-private-dictation/id6762168533)에서 판매하며 [keysay.app](https://keysay.app)에서 소개합니다. OpenAI의 Whisper가 내장되어 있고, Fermion Research의 영어 모델 Phonon-2는 앱 안에서 내려받을 수 있습니다. Apple Intelligence가 있는 iPhone에서는 기기 안의 Apple 모델이 잘못 알아들은 단어를 고치고 군더더기 말을 지울 수 있다고 스토어 정보에 적혀 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "입수 방법",
        content: [
          "**KeySay는 App Store에서 설치하며 다른 다운로드는 제공되지 않습니다.**"
        ],
        columns: [
          "방법",
          "입수 방법"
        ],
        rows: [
          {
            "방법": "iPhone·iPad",
            "입수 방법": "[App Store 정보 페이지](https://apps.apple.com/kr/app/keysay-private-dictation/id6762168533)"
          },
          {
            "방법": "웹사이트",
            "입수 방법": "[keysay.app](https://keysay.app)"
          },
          {
            "방법": "개인정보 처리방침",
            "입수 방법": "[keysay.app/privacy.html](https://keysay.app/privacy.html)"
          },
          {
            "방법": "한국 App Store 가격",
            "입수 방법": "하루 사용량이 제한된 무료, Unlimited Dictation ₩17,000(한 번 결제), Unlimited Monthly ₩3,300"
          }
        ],
        note: "검토한 버전: 1.80(2026년 11월 23일). 2027년 1월 1일 기준 App Store의 최신 업데이트입니다. 다운로드 크기는 스토어 정보 기준 198.7MB이며 Phonon-2는 별도입니다. 가격은 2027년 1월 1일 한국 스토어 표시이며 바뀔 수 있습니다."
      },
      setup: {
        id: "setup",
        title: "KeySay 설치와 설정",
        content: "**앱을 설치하고 키보드를 추가한 뒤 전체 접근을 허용합니다.**",
        numberedItems: [
          "[App Store](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533)에서 KeySay를 설치합니다.",
          "KeySay를 열고 마이크 권한과 음성 모델 설정 목록을 따릅니다.",
          "설정 › 일반 › 키보드 › 키보드 › 새로운 키보드 추가에서 KeySay를 선택합니다.",
          "KeySay 키보드의 “전체 접근 허용”을 켭니다.",
          "원하는 앱에서 지구본 키로 KeySay로 바꾼 뒤 눌러서 말합니다.",
          "선택: 온라인 상태에서 앱 안에서 Phonon-2를 내려받습니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "하드웨어 및 시스템 요구 사항",
        content: "**KeySay는 iOS 17 이상이 필요하고, 선택 모델 Phonon-2는 iOS 18 이상이 필요합니다.**",
        columns: [
          "항목",
          "내용"
        ],
        rows: [
          {
            "항목": "기기",
            "내용": "iPhone, iPad(스토어에는 iPod touch도 표기)"
          },
          {
            "항목": "iOS 버전",
            "내용": "17.0 이상, Phonon-2는 iOS 18 이상"
          },
          {
            "항목": "키보드 설정",
            "내용": "KeySay 추가 후 전체 접근 허용"
          },
          {
            "항목": "다운로드 크기",
            "내용": "198.7MB, Phonon-2는 별도"
          },
          {
            "항목": "글 다듬기",
            "내용": "Apple Intelligence 지원 iPhone"
          }
        ],
        note: "제작사는 최소 RAM이나 받아쓰기 지원 언어 목록을 공개하지 않습니다."
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: "**제작사에 따르면 두 음성 모델 모두 iPhone에서 실행됩니다.**",
        items: [
          "**Whisper(OpenAI):** 내장되어 설치 후 바로 쓸 수 있습니다.",
          "**Phonon-2(Fermion Research):** 앱 안에서 내려받는 선택 영어 모델입니다([모델 카드](https://huggingface.co/FermionResearch/Phonon-2)).",
          "**Apple 온디바이스 모델:** Apple Intelligence 지원 iPhone에서 잘못 들은 단어를 고치고 군말을 뺄 수 있습니다.",
          "**오프라인:** 온라인에서 Phonon-2를 한 번 내려받으면 이후에는 연결 없이 받아쓸 수 있습니다."
        ]
      },
      features: {
        id: "key-features",
        title: "기능",
        content: [
          "**아래 기능은 App Store 정보, 웹사이트, 버전 안내에 따른 것입니다.**"
        ],
        items: [
          "**음성 키보드.** 메시지, 메일, 메모, Safari 같은 앱에서 시스템 키보드로 작동하며 음성 전용 또는 QWERTY+음성 레이아웃을 선택할 수 있습니다.",
          "**로컬 음성 모델.** Whisper 내장, Phonon-2는 선택 다운로드이며 둘 다 iPhone에서 실행된다고 설명됩니다.",
          "**오프라인 사용.** 제작사는 비행기 모드를 포함해 연결 없이 받아쓰기가 된다고 말합니다.",
          "**어휘와 수정.** 이름과 전문 용어를 위한 사용자 어휘, 잘못 알아듣는 단어를 바로잡는 직접 수정을 지원합니다.",
          "**스마트 정리.** Apple Intelligence가 있는 iPhone에서 기기 안의 Apple 모델이 잘못 알아들은 단어를 고치고 군더더기 말을 지운다고 스토어 정보에 나옵니다.",
          "**입력 보조.** 자동 수정, 이모지 검색, 트랙패드형 스페이스 바를 제공하며 1.80 릴리스 노트에는 새 디자인과 가로 모드 입력이 적혀 있습니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        items: [
          "**메시지, Mail, 메모, Safari:** 지구본 키로 바꾸고 입력하던 곳에 말합니다.",
          "**음성 전용 레이아웃:** 주로 말로 입력할 때 적합하며, QWERTY+음성은 타이핑과 말하기를 번갈아 할 수 있습니다.",
          "**이름과 전문 용어:** 사용자 단어장에 추가합니다.",
          "**반복되는 오류:** 잘못 듣는 단어와 원래 뜻한 단어를 KeySay에 알려 줍니다.",
          "**오프라인 확인:** 비행기 모드를 켜고 메모를 열어 한 문장을 말합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**KeySay 앱 종료:** 키보드가 앱에 의존하므로 백그라운드에 두십시오([안내](https://keysay.app/offline-dictation-iphone/)).",
          "**전체 접근 거부:** 글자가 키보드에 전달되지 않습니다.",
          "**지구본 키를 잊음:** 키보드를 추가해도 자동으로 바뀌지 않습니다.",
          "**오프라인에서 Phonon-2 내려받기:** 연결과 iOS 18이 필요합니다.",
          "**다른 언어에 Phonon-2 사용:** 제작사는 영어 모델로 설명합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보 보호",
        content: [
          "**2026년 10월 26일 시행된 개인정보 처리방침에 따르면 KeySay는 개인 정보를 수집하지 않고 계정도 없으며, 설정과 내려받은 음성 모델을 기기에 저장합니다.** 구매는 Apple이 처리하고, 앱은 구매 상태를 Apple에 직접 확인합니다.",
          "처리방침이 밝힌 그 밖의 네트워크 사용은 선택 사항인 Phonon-2 다운로드뿐이며, 이때 호스팅 서비스가 IP 주소 같은 일반적인 기술 정보를 볼 수 있습니다. App Store 개인정보 라벨은 \"수집된 데이터 없음\"입니다. 제작사는 광고, 분석, 추적도 없다고 밝힙니다."
        ],
        callouts: [
          {
            type: "note",
            text: "전체 접근을 요청하는 키보드에는 iOS가 일반 경고를 표시합니다. 위 개인정보 내용은 제작사의 설명입니다."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합합니다",
        items: [
          "**받아쓰기를 자주 쓰는 iPhone 사용자**로 Apple의 마이크 버튼 대신 음성 중심 키보드를 원하는 분.",
          "**음성이 어디서 처리되는지가 중요한 분**으로 제작사의 설명을 바탕으로 하되 비행기 모드에서 직접 시험해 볼 수 있는 분.",
          "**구독보다 한 번 결제를 선호하는 사용자**(대안으로 월간 요금제도 있음)."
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
            "앱": "[Diction](/ko/power-local-llm/diction-review)",
            "플랫폼": "iPhone",
            "가격 / 라이선스": "무료 / MIT(서버만)",
            "핵심 차이": "직접 운영할 수 있는 오픈소스 음성 서버가 있는 음성 키보드. AI 도구용 텍스트는 클라우드로 갈 수 있음"
          },
          {
            "앱": "[Hovor](/ko/power-local-llm/hovor-review)",
            "플랫폼": "Mac, iPhone, Windows(베타)",
            "가격 / 라이선스": "주 2,000단어까지 무료 / 비공개 소스",
            "핵심 차이": "기본적으로 클라우드를 쓰는 받아쓰기 앱이며 기기 안 모델은 선택 사항"
          },
          {
            "앱": "[Blitztext](/ko/power-local-llm/blitztext-review)",
            "플랫폼": "Mac, iPhone, Windows(베타)",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "기기 안 음성 모델과 글쓰기 모드를 갖춘 오픈소스 받아쓰기 앱"
          },
          {
            "앱": "[OpenWhispr](/ko/power-local-llm/openwhispr-review)",
            "플랫폼": "Mac, Windows, Linux, iPhone",
            "가격 / 라이선스": "로컬 받아쓰기 무료 / MIT",
            "핵심 차이": "로컬 Whisper나 Parakeet 모델 또는 클라우드 제공업체를 쓰는 받아쓰기와 회의 노트"
          },
          {
            "앱": "Apple 받아쓰기",
            "플랫폼": "iPhone, iPad",
            "가격 / 라이선스": "무료, 기본 내장",
            "핵심 차이": "설정에 따라 기기 또는 Apple에서 처리"
          }
        ],
        note: "경쟁 앱 정보는 자주 바뀌므로 가격, 라이선스, 지원 플랫폼은 각 앱 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "KeySay는 왜 전체 접근을 요청합니까?",
            a: "스토어 설명에 따르면 iOS는 키보드의 마이크 사용을 허용하지 않아 KeySay 앱이 듣고 글자를 키보드에 넘기며, 이 과정에 전체 접근이 필요합니다. 제작사는 데이터를 보낼 서버가 없다고 말합니다."
          },
          {
            q: "KeySay 가격은 얼마입니까?",
            a: "한국 App Store에서는 하루 5분 무료이며, 무제한 받아쓰기는 ₩17,000(한 번 결제) 또는 월 ₩3,300입니다. 가격은 국가마다 다릅니다."
          },
          {
            q: "KeySay는 비행기 모드에서 작동합니까?",
            a: "제작사에 따르면 그렇습니다. 인식이 iPhone에서 이루어지기 때문입니다. 비행기 모드에서 메모에 한 문장을 말해 확인할 수 있습니다."
          },
          {
            q: "KeySay는 어떤 음성 모델을 씁니까?",
            a: "OpenAI의 Whisper가 내장되어 있고, Fermion Research의 영어 모델 Phonon-2는 iOS 18부터 선택해서 내려받습니다."
          },
          {
            q: "KeySay의 최신 버전은 무엇입니까?",
            a: "App Store에는 2026년 11월 23일자 1.80 버전이 표시됩니다(2027년 1월 1일 확인)."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "제작사의 설명대로 인식을 휴대폰 안에 두고 한 번 결제로도 살 수 있는 음성 중심 iPhone 키보드를 원한다면 KeySay는 써 볼 만합니다. 전체 접근, 백그라운드 앱, 비공개 소스, 하루 5분 무료를 받아들일 수 있는지 확인하십시오. 민감하지 않은 글로 시작하고 비행기 모드도 직접 확인해 보십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[App Store의 KeySay](https://apps.apple.com/us/app/keysay-private-dictation/id6762168533) — 1.80 버전, 가격, 요구 사항, 개인정보 라벨.",
          "[KeySay 웹사이트](https://keysay.app) — 모델, 레이아웃, 가격.",
          "[KeySay와 Apple 받아쓰기 비교](https://keysay.app/keysay-vs-apple-dictation/) — 하루 무료 시간.",
          "[오프라인 받아쓰기 안내](https://keysay.app/offline-dictation-iphone/) — 설정 단계와 백그라운드 실행.",
          "[개인정보 처리방침](https://keysay.app/privacy.html) — 2026년 10월 26일 시행.",
          "[Phonon-2 모델 카드](https://huggingface.co/FermionResearch/Phonon-2) — 선택 영어 모델."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Diction 리뷰](/ko/power-local-llm/diction-review) — 오픈소스 음성 서버를 갖춘 iPhone 음성 키보드.",
          "[Hovor 리뷰](/ko/power-local-llm/hovor-review) — Mac과 iPhone용 받아쓰기 앱.",
          "[Blitztext 리뷰](/ko/power-local-llm/blitztext-review) — Mac과 iPhone용 오픈소스 받아쓰기 앱.",
          "[OpenWhispr 리뷰](/ko/power-local-llm/openwhispr-review) — 로컬 모델로 하는 받아쓰기와 회의 노트."
        ]
      }
    }
  }
}
