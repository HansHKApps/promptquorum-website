// AskBotty Review: free-plan limit, iOS 18 requirement and data flow (FeatureAppPost)
// Slug: askbotty-review
// Companion to: locally-ai-review, pocketpal-ai-review, fullmoon-review, private-llm-review
// Sources (all read 2026-12-26, no hands-on testing): ask-botty.com (home, privacy.html updated 2026-12-25, terms.html updated 2026-12-25), the App Store
// listing id6736393254 (version 3.0.0, iTunes lookup currentVersionReleaseDate 2026-12-07, in-app purchases, privacy label). Operator Venus Cloud Ltd,
// registered in England and Wales (privacy policy + terms) -> hqCountry GB. Prices are vendor-billed USD subscriptions: fallback currency note kept in de/fr/es/ja/pt/ko.
// geo-translation: APPLIED (8 locales). ja/ko local example: none found.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://ask-botty.com",
    nugget: {
      angle: "every chat organised on the device",
      fact: "The maker says the on-device model gives each chat a category, three tags and a short summary, searchable, and answers offline after the model download.",
      sourceUrl: "https://ask-botty.com/",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-26",
    dateModified: "2026-12-26",
    next_refresh_due: "2027-06-26",
    theme: "Mobile & Edge LLMs",
    title: "AskBotty Review: Local iPhone AI That Tags Every Chat",
    seoTitle: "AskBotty Review: Local iPhone AI That Tags Every Chat",
    intro: "AskBotty is an iPhone and iPad chat app that, per its maker, writes every answer with a local AI model on the device and sends no messages to an AI service. Version 3.0.0 was updated on 7 December 2026 per the [App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254).",
    metaDescription: "AskBotty review: a local AI model on iPhone that files each chat with category, tags and summary. 3 free messages a day; setup, price and iOS 18 needs.",
    twitterDescription: "AskBotty review: a small AI model on your iPhone that sorts every chat with a category, tags and a summary, per the maker.",
    audience: "People with an iPhone or iPad who want to know what AskBotty needs, what the free plan and Premium cost, what leaves the device and which claims the sources leave unconfirmed.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "AskBotty review",
    targetKeywords: [
      "askbotty review",
      "askbotty app",
      "askbotty private offline ai",
      "ask-botty.com",
      "askbotty premium price",
      "askbotty ios 18",
      "offline ai chat iphone"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**AskBotty sorts your chats for you: per the [maker](https://ask-botty.com/), a model running on the iPhone or iPad gives each chat a category, three tags and a short summary, and you can search by them.** The same on-device model writes the answers, also in airplane mode once it is downloaded. The free plan allows 3 messages a day and chatting needs iOS 18.",
    quickAnswerTop: {
      en: {
        question: "Why try AskBotty?",
        answer: "It files every chat for you: per the maker, the local model adds a category, three tags and a summary on the device. It answers offline after a download of about 1 GB, free for 3 messages a day.",
        bullets: [
          "The model is LFM3 1.7B from Liquid AI (4-bit MLX build, 991 MB), per the website.",
          "Chatting needs iOS 18, iPadOS 18 or macOS 15.",
          "Premium is $4.99 a week (3-day trial for new subscribers) or $52 a year.",
          "Chat history syncs to your own iCloud; usage statistics and crash reports go to Google, per the privacy policy."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install AskBotty",
        anchor: "before-you-install"
      },
      {
        label: "What Is AskBotty?",
        anchor: "what-is-askbotty"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up AskBotty",
        anchor: "setup"
      },
      {
        label: "What You Need",
        anchor: "requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Key Features",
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
            text: "AskBotty is a chat app that writes answers with a small local AI model on your iPhone or iPad after a one-time download of about 1 GB."
          },
          {
            type: "plain-terms",
            text: "You install the app, download the model once, and chat with a limit of 3 messages a day unless you pay for Premium; per the maker, answers are written on the device."
          }
        ],
        items: [
          "Standout: a category, three tags and a summary for each chat, made on the device, per the maker.",
          "Last update: version 3.0.0 on 7 December 2026, per the App Store.",
          "Requirements: the App Store lists iOS 17.0 as the minimum, but the website says chatting needs iOS 18, iPadOS 18 or macOS 15.",
          "Price: free with 3 messages a day; Premium is $4.99 a week or $52 a year, per the website.",
          "Maker: Venus Cloud Ltd, registered in England and Wales, per its privacy policy and terms."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested AskBotty. Speed, answer quality and privacy statements are the maker’s own, from its website, privacy policy, terms and store listing read on 1 January 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install AskBotty",
        content: "**Per its website and privacy policy, AskBotty installs on iOS 17 but only chats on iOS 18 or later, limits the free plan to 3 messages a day and sends usage statistics and crash reports to Google.**",
        items: [
          "What the store page does not lead with: the [website](https://ask-botty.com/) says the app installs on iOS 17 but Botty cannot answer until the device is updated to iOS 18 or later, and that the free plan is limited to 3 messages a day; the [App Store listing](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254) shows Premium at $4.99 for one week and $52.00 for one year.",
          "Known limits: per the website, Botty is a small model that does not browse the web, can make mistakes, and replies stop if you switch apps while it answers. Version 3.0 turned memory across chats off.",
          "Be careful: the [privacy policy](https://ask-botty.com/privacy.html) names Google Analytics for Firebase and Firebase Crashlytics, says crash reports have no in-app opt-out, and describes an update check to a server on Amazon Web Services in the US that reveals your IP address.",
          "Alternatives: [Locally AI](/power-local-llm/locally-ai-review), [PocketPal AI](/power-local-llm/pocketpal-ai-review) or [fullmoon](/power-local-llm/fullmoon-review)."
        ]
      },
      overview: {
        id: "what-is-askbotty",
        title: "What Is AskBotty?",
        content: [
          "**AskBotty is a private chat app whose assistant, Botty, per the website writes every answer with a local AI model on the device and works offline after the model is downloaded.** It also makes a category, three tags and a short summary for each chat on the device, and lets you search by them.",
          "The maker is Venus Cloud Ltd, a company registered in England and Wales according to its [privacy policy](https://ask-botty.com/privacy.html) and [terms](https://ask-botty.com/terms.html), which also set England and Wales as governing law. The site is [ask-botty.com](https://ask-botty.com/)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**AskBotty is installed from the App Store; the sources list no Windows or Android version.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "iPhone and iPad",
            "How to get it": "[App Store listing](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254), iOS 17.0 or later; chat needs iOS 18"
          },
          {
            Option: "Mac",
            "How to get it": "Site says macOS 15; the store says not verified for macOS"
          },
          {
            Option: "Free plan",
            "How to get it": "$0, 3 messages a day, per the website"
          },
          {
            Option: "Premium, weekly",
            "How to get it": "$4.99 a week, 3-day trial for new subscribers"
          },
          {
            Option: "Premium, yearly",
            "How to get it": "$52 a year, per the website and store listing"
          },
          {
            Option: "Website",
            "How to get it": "[ask-botty.com](https://ask-botty.com/)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[ask-botty.com/privacy.html](https://ask-botty.com/privacy.html)"
          }
        ],
        note: "Version reviewed: 3.0.0, updated on 7 December 2026 per the App Store listing, which is the latest upstream update at the time of checking. The app is 35 MB and the model about 1 GB, downloaded separately. Prices are US prices from the website and store listing; the store shows local currency."
      },
      setup: {
        id: "setup",
        title: "How to Set Up AskBotty",
        content: [
          "**The steps follow the [website](https://ask-botty.com/).**"
        ],
        numberedItems: [
          "Check that the device runs iOS 18, iPadOS 18 or macOS 15 and has about 1.2 GB free.",
          "Install AskBotty from the [App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254).",
          "Start the model download from any chat or from Settings; Wi-Fi is recommended. Keep the app open until it finishes.",
          "Start chatting. You can turn off the think-before-answering mode in Settings."
        ]
      },
      requirements: {
        id: "requirements",
        title: "What You Need",
        content: [
          "**Chatting needs iOS 18, iPadOS 18 or macOS 15 and about 1.2 GB of free storage, per the website; the sources give no RAM figure.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "App Store minimum",
            "What the sources say": "iOS and iPadOS 17.0, macOS 14.0 with M1 or later"
          },
          {
            Item: "Needed to chat",
            "What the sources say": "iOS 18, iPadOS 18 or macOS 15, per the website"
          },
          {
            Item: "Storage",
            "What the sources say": "Model download about 1 GB; roughly 1.2 GB free space"
          },
          {
            Item: "Memory",
            "What the sources say": "No figure published"
          },
          {
            Item: "Internet",
            "What the sources say": "Needed for the model download; offline afterwards, per the maker"
          },
          {
            Item: "Model",
            "What the sources say": "LFM3 1.7B by Liquid AI, 4-bit MLX, 991 MB"
          }
        ],
        note: "The store header reads “Designed for iPad. Not verified for macOS,” so the Mac claim on the website is unconfirmed here."
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**AskBotty comes with one local model; the sources describe no way to add others.**"
        ],
        items: [
          "LFM3 1.7B by Liquid AI, 1.7 billion parameters, a 991 MB download that runs on Apple’s MLX framework.",
          "The website names the model licence as LFM Open License v1.0.",
          "The model is trained on 16 languages, including English, Chinese, Spanish, French, Japanese and Hindi."
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        content: [
          "**The list follows the maker’s website and store text.**"
        ],
        items: [
          "**On-device chat.** Botty answers on the device, with an optional think-before-answering mode that can be turned off in Settings.",
          "**Organised chats.** A category, three tags and a summary per chat, made on the device; search covers these, not the full message text.",
          "**iCloud sync.** Chat history syncs through your personal iCloud; the maker says it has no access to that space.",
          "**Writing help.** The store text lists emails, speeches, brainstorming, summaries and planning as uses.",
          "**Data controls.** Swipe to delete a chat, Clear All Data for all devices, and Delete Downloaded Model in Settings.",
          "**Languages.** The model is trained on 16 languages per the website; app menus are English, Simplified Chinese and Traditional Chinese."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "Draft an email or a speech.",
          "Brainstorm ideas or plan a task.",
          "Summarize a text you paste in.",
          "Find an earlier chat by its category, tags or summary."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Installing on iOS 17 and expecting replies.** The website says Botty cannot answer until you update to iOS 18.",
          "**Switching apps while it answers.** Per the website, the reply stops.",
          "**Closing the app during the model download.** Keep it open until the download finishes.",
          "**Treating answers as checked facts.** It is a small model without web access and can make mistakes.",
          "**Deleting the app to end Premium.** Subscriptions renew until you cancel them in your App Store settings."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Per its website, AskBotty never sends your messages to an AI service and does not keep conversations on its servers; the model runs on your device.** Chats, categories, tags and summaries are generated and stored on the device, and sync to your private iCloud if iCloud is on.",
          "The [privacy policy](https://ask-botty.com/privacy.html), updated 25 December 2026, also names other flows: the model download from Hugging Face, Google Analytics for Firebase usage events with a random installation ID, Firebase Crashlytics crash reports with no in-app opt-out, subscription checks with Apple and an update check to a server on Amazon Web Services in the US. Retention is stated as up to 14 months for usage statistics and 90 days for crash reports. The App Store label reads Data Not Linked to You for usage data and diagnostics."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**iPhone and iPad owners on iOS 18** who want a simple local AI chat for short tasks and can live with 3 free messages a day.",
          "**People who prefer a small download** of about 1 GB over multi-gigabyte models.",
          "**Users comfortable with Google-run usage statistics** as described in the privacy policy."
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
            App: "[Locally AI](/power-local-llm/locally-ai-review)",
            Platforms: "iPhone, iPad, Mac",
            "Price / license": "Free / closed source",
            "Key difference": "Runs open models on Apple devices through MLX"
          },
          {
            App: "[PocketPal AI](/power-local-llm/pocketpal-ai-review)",
            Platforms: "iPhone, Android",
            "Price / license": "Free / MIT",
            "Key difference": "Open-source local chat app for phones"
          },
          {
            App: "[fullmoon](/power-local-llm/fullmoon-review)",
            Platforms: "iPhone, iPad, Mac",
            "Price / license": "Free / MIT",
            "Key difference": "Open-source local chat app for Apple devices"
          },
          {
            App: "[Private LLM](/power-local-llm/private-llm-review)",
            Platforms: "iPhone, iPad, Mac",
            "Price / license": "Paid / closed source",
            "Key difference": "Local chat app for Apple devices; paid, per its directory entry"
          }
        ],
        note: "Competitor details change often; confirm each app’s current price, license and platforms on its own listing."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does AskBotty work offline?",
            a: "Per the maker, once the model is downloaded, Botty answers on the device even in airplane mode; Premium checks need occasional internet access."
          },
          {
            q: "How much does AskBotty Premium cost?",
            a: "The website lists $4.99 a week with a 3-day trial for new subscribers or $52 a year, in US prices; the store shows local currency. Checked on 1 January 2027."
          },
          {
            q: "Does AskBotty run on iOS 17?",
            a: "The App Store lists iOS 17.0 as the minimum, but the website says Botty cannot answer until the device runs iOS 18 or later."
          },
          {
            q: "Who makes AskBotty?",
            a: "Venus Cloud Ltd, a company registered in England and Wales, per the privacy policy and terms; the directory shows the United Kingdom as headquarters on that basis."
          },
          {
            q: "What is the latest version of AskBotty?",
            a: "The App Store lists version 3.0.0, updated on 7 December 2026. Checked on 1 January 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "AskBotty is worth a try if you want a small local chat model on iPhone or iPad that keeps your conversations organised by itself, per its maker. Start with the free plan (3 messages a day) and check that your device runs iOS 18. The model is small and can be wrong, and the privacy policy describes Google usage statistics and crash reports without an in-app opt-out."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[AskBotty website](https://ask-botty.com/) — requirements, prices, model and limits, checked 1 January 2027.",
          "[App Store listing](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254) — version 3.0.0, compatibility, in-app purchases and privacy label.",
          "[AskBotty privacy policy](https://ask-botty.com/privacy.html) — operator, data flows and retention, updated 25 December 2026.",
          "[AskBotty terms](https://ask-botty.com/terms.html) — subscription terms, disclaimers and governing law, updated 25 December 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Locally AI Review](/power-local-llm/locally-ai-review) — a local chat app for iPhone, iPad and Mac.",
          "[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — an open-source local chat app for phones.",
          "[fullmoon Review](/power-local-llm/fullmoon-review) — an open-source local chat app for Apple devices.",
          "[Private LLM Review](/power-local-llm/private-llm-review) — a paid local chat app for Apple devices."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "AskBotty Review: Local iPhone AI That Tags Every Chat",
      description: "AskBotty review: a local AI model on iPhone that files each chat with category, tags and summary. 3 free messages a day; setup, price and iOS 18 needs.",
      url: "https://www.promptquorum.com/power-local-llm/askbotty-review",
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
        audienceType: "People evaluating a local AI chat app for iPhone or iPad"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "AskBotty",
          url: "https://ask-botty.com/",
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "iOS, iPadOS",
          softwareVersion: "3.0.0",
          offers: {
            "@type": "Offer",
            price: 0,
            priceCurrency: "USD"
          }
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/askbotty-review"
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
          name: "AskBotty Review",
          item: "https://www.promptquorum.com/power-local-llm/askbotty-review"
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
    theme: "Mobile & Edge LLMs",
    title: "AskBotty Review: Lokale iPhone-KI, die Chats sortiert",
    seoTitle: "AskBotty Review: Lokale iPhone-KI, die Chats sortiert",
    intro: "AskBotty ist eine Chat-App für iPhone und iPad, die laut Hersteller jede Antwort mit einem lokalen KI-Modell auf dem Gerät schreibt und keine Nachrichten an einen KI-Dienst sendet. Version 3.0.0 wurde laut [App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254) am 7. Dezember 2026 aktualisiert.",
    metaDescription: "AskBotty Review: lokales KI-Modell auf dem iPhone, das Chats mit Kategorie, Tags und Kurzfassung sortiert. 3 Gratis-Nachrichten, Preise und iOS 18.",
    twitterDescription: "AskBotty Review: ein kleines KI-Modell auf dem iPhone, das laut Hersteller jeden Chat mit Kategorie, Tags und Kurzfassung sortiert.",
    audience: "Menschen mit iPhone oder iPad, die wissen möchten, was AskBotty braucht, was der Gratis-Tarif und Premium kosten, was das Gerät verlässt und welche Angaben die Quellen unbestätigt lassen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "AskBotty Rezension",
    targetKeywords: [
      "askbotty rezension",
      "askbotty app",
      "askbotty private offline ki",
      "ask-botty.com",
      "askbotty premium preis",
      "askbotty ios 18",
      "offline ki chat iphone"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**AskBotty sortiert Ihre Chats selbst: Laut [Hersteller](https://ask-botty.com/) vergibt ein Modell auf iPhone oder iPad für jeden Chat eine Kategorie, drei Tags und eine Kurzfassung, nach denen Sie suchen können.** Dasselbe Modell auf dem Gerät schreibt die Antworten, nach dem Download auch im Flugmodus. Gratis sind 3 Nachrichten am Tag, zum Chatten braucht es iOS 18.",
    quickAnswerTop: {
      de: {
        question: "Warum AskBotty ausprobieren?",
        answer: "Es sortiert jeden Chat für Sie: Laut Hersteller ergänzt das lokale Modell auf dem Gerät Kategorie, drei Tags und Kurzfassung. Nach einem Download von etwa 1 GB antwortet es offline, gratis für 3 Nachrichten am Tag.",
        bullets: [
          "Das Modell ist laut Website LFM3 1.7B von Liquid AI (4-Bit-MLX-Version, 991 MB).",
          "Zum Chatten braucht es iOS 18, iPadOS 18 oder macOS 15.",
          "Premium kostet 4,99 $ pro Woche (3 Tage Test für Neukunden) oder 52 $ pro Jahr.",
          "Der Chatverlauf synchronisiert mit Ihrer iCloud; Nutzungsstatistiken und Absturzberichte gehen laut Datenschutzerklärung an Google."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie AskBotty installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist AskBotty?",
        anchor: "what-is-askbotty"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "AskBotty einrichten",
        anchor: "setup"
      },
      {
        label: "Das brauchen Sie",
        anchor: "requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Wichtige Funktionen",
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
            text: "AskBotty ist eine Chat-App, die nach einem einmaligen Download von etwa 1 GB Antworten mit einem kleinen lokalen KI-Modell auf Ihrem iPhone oder iPad schreibt."
          },
          {
            type: "plain-terms",
            text: "Sie installieren die App, laden das Modell einmal und chatten mit einem Limit von 3 Nachrichten am Tag, sofern Sie nicht Premium bezahlen; laut Hersteller entstehen die Antworten auf dem Gerät."
          }
        ],
        items: [
          "Besonderheit: Kategorie, drei Tags und Kurzfassung je Chat, laut Hersteller auf dem Gerät erstellt.",
          "Letzte Aktualisierung: Version 3.0.0 am 7. Dezember 2026 laut App Store.",
          "Voraussetzungen: Der App Store nennt iOS 17.0 als Minimum, doch laut Website braucht der Chat iOS 18, iPadOS 18 oder macOS 15.",
          "Preis: gratis mit 3 Nachrichten am Tag; Premium kostet laut Website 4,99 $ pro Woche oder 52 $ pro Jahr.",
          "Hersteller: Venus Cloud Ltd, laut Datenschutzerklärung und Bedingungen in England und Wales eingetragen."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat AskBotty nicht selbst ausprobiert. Angaben zu Tempo, Antwortqualität und Datenschutz stammen vom Hersteller (Website, Datenschutzerklärung, Bedingungen, Store-Eintrag, gelesen am 1. Januar 2027)."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie AskBotty installieren",
        content: "**Laut Website und Datenschutzerklärung lässt sich AskBotty unter iOS 17 installieren, chattet aber erst ab iOS 18, begrenzt den Gratis-Tarif auf 3 Nachrichten am Tag und sendet Nutzungsstatistiken und Absturzberichte an Google.**",
        items: [
          "Was die Store-Seite nicht in den Vordergrund stellt: Laut [Website](https://ask-botty.com/) lässt sich die App unter iOS 17 installieren, doch Botty antwortet erst nach einem Update auf iOS 18 oder neuer, und der Gratis-Tarif ist auf 3 Nachrichten am Tag begrenzt; der [App-Store-Eintrag](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254) zeigt Premium mit 4,99 $ für eine Woche und 52,00 $ für ein Jahr.",
          "Bekannte Grenzen: Laut Website ist Botty ein kleines Modell, das nicht im Web sucht, Fehler machen kann, und Antworten brechen ab, wenn Sie währenddessen die App wechseln. Version 3.0 schaltete das Gedächtnis über Chats hinweg ab.",
          "Vorsicht: Die [Datenschutzerklärung](https://ask-botty.com/privacy.html) nennt Google Analytics for Firebase und Firebase Crashlytics, sagt, Absturzberichte ließen sich in der App nicht abschalten, und beschreibt eine Update-Prüfung bei einem Server auf Amazon Web Services in den USA, die Ihre IP-Adresse offenlegt.",
          "Alternativen: [Locally AI](/de/power-local-llm/locally-ai-review), [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) oder [fullmoon](/de/power-local-llm/fullmoon-review)."
        ]
      },
      overview: {
        id: "what-is-askbotty",
        title: "Was ist AskBotty?",
        content: [
          "**AskBotty ist eine private Chat-App, deren Assistent Botty laut Website jede Antwort mit einem lokalen KI-Modell auf dem Gerät schreibt und nach dem Modell-Download offline arbeitet.** Außerdem erzeugt die App auf dem Gerät für jeden Chat eine Kategorie, drei Tags und eine kurze Zusammenfassung und lässt Sie danach suchen.",
          "Hersteller ist Venus Cloud Ltd, laut [Datenschutzerklärung](https://ask-botty.com/privacy.html) und [Bedingungen](https://ask-botty.com/terms.html) ein in England und Wales eingetragenes Unternehmen, dessen Recht dort auch gilt. Die Website ist [ask-botty.com](https://ask-botty.com/)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**AskBotty wird über den App Store installiert; die Quellen nennen keine Windows- oder Android-Version.**"
        ],
        columns: [
          "Option",
          "So erhalten Sie es"
        ],
        rows: [
          {
            Option: "iPhone und iPad",
            "So erhalten Sie es": "[App-Store-Eintrag](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254), iOS 17.0 oder neuer; Chat braucht iOS 18"
          },
          {
            Option: "Mac",
            "So erhalten Sie es": "Website: macOS 15; Store: nicht für macOS geprüft"
          },
          {
            Option: "Gratis-Tarif",
            "So erhalten Sie es": "0 $, 3 Nachrichten am Tag, laut Website"
          },
          {
            Option: "Premium, wöchentlich",
            "So erhalten Sie es": "4,99 $ pro Woche, 3 Tage Probe für Neukunden"
          },
          {
            Option: "Premium, jährlich",
            "So erhalten Sie es": "52 $ pro Jahr, laut Website und Store-Eintrag"
          },
          {
            Option: "Website",
            "So erhalten Sie es": "[ask-botty.com](https://ask-botty.com/)"
          },
          {
            Option: "Datenschutzerklärung",
            "So erhalten Sie es": "[ask-botty.com/privacy.html](https://ask-botty.com/privacy.html)"
          }
        ],
        note: "Geprüfte Version: 3.0.0, laut App-Store-Eintrag am 7. Dezember 2026 aktualisiert und damit das neueste Upstream-Update zum Prüfzeitpunkt. Die App ist 35 MB groß, das Modell etwa 1 GB und wird separat geladen. Die Preise sind US-Preise von Website und Store-Eintrag; der Store zeigt die Landeswährung. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      setup: {
        id: "setup",
        title: "AskBotty einrichten",
        content: [
          "**Die Schritte folgen der [Website](https://ask-botty.com/).**"
        ],
        numberedItems: [
          "Prüfen Sie, dass das Gerät iOS 18, iPadOS 18 oder macOS 15 nutzt und etwa 1,2 GB frei sind.",
          "Installieren Sie AskBotty aus dem [App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254).",
          "Starten Sie den Modell-Download aus einem Chat oder den Einstellungen; WLAN wird empfohlen. Lassen Sie die App bis zum Ende geöffnet.",
          "Beginnen Sie zu chatten. Der Nachdenkmodus vor der Antwort lässt sich in den Einstellungen abschalten."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Das brauchen Sie",
        content: [
          "**Zum Chatten braucht es laut Website iOS 18, iPadOS 18 oder macOS 15 und etwa 1,2 GB freien Speicher; die Quellen nennen keinen RAM-Wert.**"
        ],
        columns: [
          "Punkt",
          "Das sagen die Quellen"
        ],
        rows: [
          {
            Punkt: "App-Store-Minimum",
            "Das sagen die Quellen": "iOS und iPadOS 17.0, macOS 14.0 mit M1 oder neuer"
          },
          {
            Punkt: "Zum Chatten nötig",
            "Das sagen die Quellen": "iOS 18, iPadOS 18 oder macOS 15, laut Website"
          },
          {
            Punkt: "Speicher",
            "Das sagen die Quellen": "Modell-Download etwa 1 GB; rund 1,2 GB frei"
          },
          {
            Punkt: "Arbeitsspeicher",
            "Das sagen die Quellen": "Keine Angabe"
          },
          {
            Punkt: "Internet",
            "Das sagen die Quellen": "Für den Modell-Download; danach laut Hersteller offline"
          },
          {
            Punkt: "Modell",
            "Das sagen die Quellen": "LFM3 1.7B von Liquid AI, 4-Bit-MLX, 991 MB"
          }
        ],
        note: "Die Store-Kopfzeile lautet „Designed for iPad. Not verified for macOS“, daher ist die Mac-Angabe der Website hier unbestätigt."
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**AskBotty bringt ein lokales Modell mit; die Quellen beschreiben keine Möglichkeit, weitere hinzuzufügen.**"
        ],
        items: [
          "LFM3 1.7B von Liquid AI, 1,7 Milliarden Parameter, 991 MB Download auf Apples MLX-Framework.",
          "Die Website nennt als Modelllizenz die LFM Open License v1.0.",
          "Das Modell ist für 16 Sprachen trainiert, darunter Englisch, Chinesisch, Spanisch, Französisch, Japanisch und Hindi."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtige Funktionen",
        content: [
          "**Die Liste folgt der Website und dem Store-Text des Herstellers.**"
        ],
        items: [
          "**Chat auf dem Gerät.** Botty antwortet auf dem Gerät, mit einem optionalen Modus „vor der Antwort nachdenken“, den Sie in den Einstellungen abschalten können.",
          "**Geordnete Chats.** Pro Chat eine Kategorie, drei Tags und eine Zusammenfassung, auf dem Gerät erzeugt; die Suche erfasst diese, nicht den vollen Nachrichtentext.",
          "**iCloud-Sync.** Der Chatverlauf wird über Ihr persönliches iCloud-Konto synchronisiert; laut Hersteller hat er keinen Zugriff darauf.",
          "**Schreibhilfe.** Der Store-Text nennt E-Mails, Reden, Ideenfindung, Zusammenfassungen und Planung als Einsatzzwecke.",
          "**Datenkontrolle.** Chat per Wischen löschen, „Clear All Data“ für alle Geräte und „Delete Downloaded Model“ in den Einstellungen.",
          "**Sprachen.** Das Modell ist laut Website auf 16 Sprachen trainiert; die App-Menüs sind Englisch, vereinfachtes Chinesisch und traditionelles Chinesisch."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "Eine E-Mail oder Rede entwerfen.",
          "Ideen sammeln oder eine Aufgabe planen.",
          "Einen eingefügten Text zusammenfassen.",
          "Einen früheren Chat über Kategorie, Tags oder Kurzfassung finden."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Auf iOS 17 installieren und Antworten erwarten.** Laut Website antwortet Botty erst ab iOS 18.",
          "**Während der Antwort die App wechseln.** Laut Website bricht die Antwort ab.",
          "**Die App während des Modell-Downloads schließen.** Lassen Sie sie geöffnet, bis der Download fertig ist.",
          "**Antworten als geprüfte Fakten behandeln.** Das Modell ist klein, ohne Webzugriff und kann sich irren.",
          "**Die App löschen, um Premium zu beenden.** Abos verlängern sich, bis Sie sie in den App-Store-Einstellungen kündigen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Website sendet AskBotty Ihre Nachrichten nie an einen KI-Dienst und speichert keine Unterhaltungen auf seinen Servern; das Modell läuft auf Ihrem Gerät.** Chats, Kategorien, Tags und Zusammenfassungen werden auf dem Gerät erzeugt und gespeichert und bei eingeschaltetem iCloud mit Ihrem privaten iCloud-Konto synchronisiert.",
          "Die [Datenschutzerklärung](https://ask-botty.com/privacy.html), aktualisiert am 25. Dezember 2026, nennt weitere Datenflüsse: den Modell-Download von Hugging Face, Nutzungsereignisse über Google Analytics for Firebase mit zufälliger Installations-ID, Absturzberichte über Firebase Crashlytics ohne Abschaltmöglichkeit in der App, Abo-Prüfungen bei Apple und eine Update-Prüfung bei einem Server auf Amazon Web Services in den USA. Die Aufbewahrung beträgt bis zu 14 Monate für Nutzungsstatistiken und 90 Tage für Absturzberichte. Das App-Store-Label lautet „Nicht mit Ihnen verknüpfte Daten“ für Nutzungsdaten und Diagnose."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich die App eignet",
        items: [
          "**iPhone- und iPad-Besitzer mit iOS 18,** die einen einfachen lokalen KI-Chat für kurze Aufgaben suchen und mit 3 Gratis-Nachrichten am Tag leben können.",
          "**Menschen, die einen kleinen Modell-Download** von etwa 1 GB gegenüber Modellen mit mehreren Gigabyte bevorzugen.",
          "**Nutzer, die mit von Google betriebenen Nutzungsstatistiken** gemäß Datenschutzerklärung einverstanden sind."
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
            App: "[Locally AI](/de/power-local-llm/locally-ai-review)",
            Plattformen: "iPhone, iPad, Mac",
            "Preis / Lizenz": "Kostenlos / Closed Source",
            "Wichtigster Unterschied": "Führt offene Modelle auf Apple-Geräten über MLX aus"
          },
          {
            App: "[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)",
            Plattformen: "iPhone, Android",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Quelloffene lokale Chat-App für Smartphones"
          },
          {
            App: "[fullmoon](/de/power-local-llm/fullmoon-review)",
            Plattformen: "iPhone, iPad, Mac",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Quelloffene lokale Chat-App für Apple-Geräte"
          },
          {
            App: "[Private LLM](/de/power-local-llm/private-llm-review)",
            Plattformen: "iPhone, iPad, Mac",
            "Preis / Lizenz": "Kostenpflichtig / Closed Source",
            "Wichtigster Unterschied": "Lokale Chat-App für Apple-Geräte; kostenpflichtig laut Verzeichniseintrag"
          }
        ],
        note: "Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen auf der jeweiligen Seite."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Funktioniert AskBotty offline?",
            a: "Laut Hersteller antwortet Botty nach dem Modell-Download auf dem Gerät, auch im Flugmodus; Premium-Prüfungen brauchen gelegentlich Internet."
          },
          {
            q: "Was kostet AskBotty Premium?",
            a: "Die Website nennt 4,99 $ pro Woche mit 3 Tagen Probe für Neukunden oder 52 $ pro Jahr, in US-Preisen; der Store zeigt die Landeswährung. Geprüft am 1. Januar 2027."
          },
          {
            q: "Läuft AskBotty unter iOS 17?",
            a: "Der App Store nennt iOS 17.0 als Minimum, doch laut Website kann Botty erst antworten, wenn das Gerät iOS 18 oder neuer nutzt."
          },
          {
            q: "Wer steht hinter AskBotty?",
            a: "Venus Cloud Ltd, laut Datenschutzerklärung und Bedingungen in England und Wales eingetragen; das Verzeichnis zeigt auf dieser Grundlage das Vereinigte Königreich als Sitz."
          },
          {
            q: "Welche Version von AskBotty ist aktuell?",
            a: "Der App Store führt Version 3.0.0, aktualisiert am 7. Dezember 2026. Geprüft am 1. Januar 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "AskBotty lohnt einen Versuch, wenn Sie auf iPhone oder iPad ein kleines lokales Chatmodell wollen, das laut Hersteller Ihre Unterhaltungen selbst ordnet. Beginnen Sie mit dem Gratis-Tarif (3 Nachrichten am Tag) und prüfen Sie, ob Ihr Gerät iOS 18 nutzt. Das Modell ist klein und kann falsch liegen, und die Datenschutzerklärung nennt Google-Nutzungsstatistiken und Absturzberichte ohne Abschaltung in der App."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[AskBotty-Website](https://ask-botty.com/) — Voraussetzungen, Preise, Modell und Grenzen, geprüft am 1. Januar 2027.",
          "[App-Store-Eintrag](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254) — Version 3.0.0, Kompatibilität, In-App-Käufe und Datenschutz-Label.",
          "[AskBotty-Datenschutzerklärung](https://ask-botty.com/privacy.html) — Betreiber, Datenflüsse und Aufbewahrung, aktualisiert am 25. Dezember 2026.",
          "[AskBotty-Bedingungen](https://ask-botty.com/terms.html) — Abo-Bedingungen, Haftungsausschlüsse und anwendbares Recht, aktualisiert am 25. Dezember 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Locally-AI-Rezension](/de/power-local-llm/locally-ai-review) — eine lokale Chat-App für iPhone, iPad und Mac.",
          "[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — eine quelloffene lokale Chat-App für Smartphones.",
          "[fullmoon-Rezension](/de/power-local-llm/fullmoon-review) — eine quelloffene lokale Chat-App für Apple-Geräte.",
          "[Private-LLM-Rezension](/de/power-local-llm/private-llm-review) — eine kostenpflichtige lokale Chat-App für Apple-Geräte."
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
    theme: "Mobile & Edge LLMs",
    title: "AskBotty Reseña: IA local en iPhone que ordena tus chats",
    seoTitle: "AskBotty Reseña: IA local en iPhone que ordena tus chats",
    intro: "AskBotty es una app de chat para iPhone y iPad que, según su desarrollador, escribe cada respuesta con un modelo de IA local y no envía mensajes a ningún servicio de IA. La versión 3.0.0 se actualizó el 7 de diciembre de 2026 según la [App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254).",
    metaDescription: "Reseña de AskBotty: un modelo de IA local en iPhone que ordena cada chat con categoría, etiquetas y resumen. 3 mensajes gratis al día, precio e iOS 18.",
    twitterDescription: "Reseña de AskBotty: un pequeño modelo de IA en el iPhone que, según el desarrollador, ordena cada chat con categoría, etiquetas y resumen.",
    audience: "Personas con iPhone o iPad que quieren saber qué necesita AskBotty, cuánto cuestan el plan gratuito y Premium, qué sale del dispositivo y qué afirmaciones las fuentes dejan sin confirmar.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de AskBotty",
    targetKeywords: [
      "reseña askbotty",
      "app askbotty",
      "askbotty ia privada sin conexión",
      "ask-botty.com",
      "askbotty premium precio",
      "askbotty ios 18",
      "chat ia sin conexión iphone"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**AskBotty ordena tus chats por ti: según el [desarrollador](https://ask-botty.com/), un modelo que funciona en el iPhone o iPad pone a cada chat una categoría, tres etiquetas y un breve resumen, y puedes buscar por ellos.** El mismo modelo escribe las respuestas, también en modo avión una vez descargado. El plan gratuito permite 3 mensajes al día y para chatear hace falta iOS 18.",
    quickAnswerTop: {
      es: {
        question: "¿Por qué probar AskBotty?",
        answer: "Ordena cada chat por ti: según el desarrollador, el modelo local añade en el dispositivo una categoría, tres etiquetas y un resumen. Responde sin conexión tras descargar cerca de 1 GB, gratis con 3 mensajes al día.",
        bullets: [
          "El modelo es LFM3 1.7B de Liquid AI (versión MLX de 4 bits, 991 MB), según la web.",
          "Para chatear hace falta iOS 18, iPadOS 18 o macOS 15.",
          "Premium cuesta 4,99 $ a la semana (3 días de prueba para nuevos suscriptores) o 52 $ al año.",
          "El historial se sincroniza con tu iCloud; las estadísticas de uso y los informes de fallos van a Google, según la política de privacidad."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar AskBotty",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es AskBotty?",
        anchor: "what-is-askbotty"
      },
      {
        label: "Dónde conseguirla",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar AskBotty",
        anchor: "setup"
      },
      {
        label: "Qué necesitas",
        anchor: "requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Funciones principales",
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
            text: "AskBotty es una app de chat que escribe respuestas con un pequeño modelo de IA local en tu iPhone o iPad tras una descarga única de unos 1 GB."
          },
          {
            type: "plain-terms",
            text: "Instalas la app, descargas el modelo una vez y chateas con un límite de 3 mensajes al día salvo que pagues Premium; según el desarrollador, las respuestas se escriben en el dispositivo."
          }
        ],
        items: [
          "Destaca: categoría, tres etiquetas y resumen por chat, creados en el dispositivo según el desarrollador.",
          "Última actualización: versión 3.0.0 el 7 de diciembre de 2026, según la App Store.",
          "Requisitos: la App Store indica iOS 17.0 como mínimo, pero según la web el chat requiere iOS 18, iPadOS 18 o macOS 15.",
          "Precio: gratis con 3 mensajes al día; Premium cuesta 4,99 $ por semana o 52 $ al año, según la web.",
          "Desarrollador: Venus Cloud Ltd, registrada en Inglaterra y Gales según su política de privacidad y sus términos."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado AskBotty de forma práctica. Lo dicho sobre velocidad, calidad y privacidad es del desarrollador (web, política de privacidad, condiciones y ficha, consultados el 1 de enero de 2027)."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar AskBotty",
        content: "**Según su sitio web y su política de privacidad, AskBotty se instala en iOS 17 pero solo chatea en iOS 18 o posterior, limita el plan gratuito a 3 mensajes al día y envía estadísticas de uso e informes de fallos a Google.**",
        items: [
          "Lo que la página de la tienda no destaca: según la [web](https://ask-botty.com/), la app se instala en iOS 17 pero Botty no responde hasta actualizar a iOS 18 o posterior, y el plan gratuito se limita a 3 mensajes al día; la [ficha de la App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254) muestra Premium a 4,99 $ por una semana y 52,00 $ por un año.",
          "Límites conocidos: según la web, Botty es un modelo pequeño que no navega por la web, puede equivocarse, y las respuestas se detienen si cambias de app mientras responde. La versión 3.0 desactivó la memoria entre chats.",
          "Precaución: la [política de privacidad](https://ask-botty.com/privacy.html) nombra Google Analytics for Firebase y Firebase Crashlytics, dice que los informes de fallos no tienen opción de desactivarse en la app y describe una comprobación de actualizaciones en un servidor de Amazon Web Services en EE. UU. que revela tu dirección IP.",
          "Alternativas: [Locally AI](/es/power-local-llm/locally-ai-review), [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) o [fullmoon](/es/power-local-llm/fullmoon-review)."
        ]
      },
      overview: {
        id: "what-is-askbotty",
        title: "¿Qué es AskBotty?",
        content: [
          "**AskBotty es una app de chat privada cuyo asistente, Botty, escribe según la web cada respuesta con un modelo de IA local en el dispositivo y funciona sin conexión una vez descargado el modelo.** También crea en el dispositivo una categoría, tres etiquetas y un breve resumen para cada chat y permite buscar por ellos.",
          "El desarrollador es Venus Cloud Ltd, empresa registrada en Inglaterra y Gales según su [política de privacidad](https://ask-botty.com/privacy.html) y sus [términos](https://ask-botty.com/terms.html), que además fijan allí la ley aplicable. El sitio es [ask-botty.com](https://ask-botty.com/)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Dónde conseguirla",
        content: [
          "**AskBotty se instala desde la App Store; las fuentes no citan versión para Windows ni Android.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirla"
        ],
        rows: [
          {
            "Opción": "iPhone y iPad",
            "Cómo conseguirla": "[Ficha de la App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254), iOS 17.0 o posterior; el chat exige iOS 18"
          },
          {
            "Opción": "Mac",
            "Cómo conseguirla": "Web: macOS 15; tienda: no verificado para macOS"
          },
          {
            "Opción": "Plan gratuito",
            "Cómo conseguirla": "0 $, 3 mensajes al día, según la web"
          },
          {
            "Opción": "Premium, semanal",
            "Cómo conseguirla": "4,99 $ por semana, prueba de 3 días para nuevos"
          },
          {
            "Opción": "Premium, anual",
            "Cómo conseguirla": "52 $ al año, según la web y la ficha"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirla": "[ask-botty.com](https://ask-botty.com/)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirla": "[ask-botty.com/privacy.html](https://ask-botty.com/privacy.html)"
          }
        ],
        note: "Versión revisada: 3.0.0, actualizada el 7 de diciembre de 2026 según la ficha de la App Store, la última actualización del proyecto en el momento de la comprobación. La app pesa 35 MB y el modelo unos 1 GB, descargado aparte. Los precios son precios de EE. UU. de la web y la ficha; la tienda muestra la moneda local. Los precios en tu país pueden variar según impuestos locales."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar AskBotty",
        content: [
          "**Los pasos siguen la [web](https://ask-botty.com/).**"
        ],
        numberedItems: [
          "Comprueba que el dispositivo tiene iOS 18, iPadOS 18 o macOS 15 y unos 1,2 GB libres.",
          "Instala AskBotty desde la [App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254).",
          "Inicia la descarga del modelo desde un chat o desde Ajustes; se recomienda wifi. Deja la app abierta hasta que termine.",
          "Empieza a chatear. El modo de pensar antes de responder se puede desactivar en Ajustes."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Qué necesitas",
        content: [
          "**Para chatear hacen falta iOS 18, iPadOS 18 o macOS 15 y unos 1,2 GB libres, según la web; las fuentes no dan cifra de RAM.**"
        ],
        columns: [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        rows: [
          {
            Elemento: "Mínimo en la App Store",
            "Qué dicen las fuentes": "iOS y iPadOS 17.0, macOS 14.0 con M1 o posterior"
          },
          {
            Elemento: "Para chatear",
            "Qué dicen las fuentes": "iOS 18, iPadOS 18 o macOS 15, según la web"
          },
          {
            Elemento: "Almacenamiento",
            "Qué dicen las fuentes": "Modelo de unos 1 GB; unos 1,2 GB libres"
          },
          {
            Elemento: "Memoria",
            "Qué dicen las fuentes": "Sin cifra publicada"
          },
          {
            Elemento: "Internet",
            "Qué dicen las fuentes": "Para descargar el modelo; sin conexión después, según el desarrollador"
          },
          {
            Elemento: "Modelo",
            "Qué dicen las fuentes": "LFM3 1.7B de Liquid AI, MLX de 4 bits, 991 MB"
          }
        ],
        note: "La cabecera de la tienda dice «Designed for iPad. Not verified for macOS», así que la afirmación sobre Mac de la web queda sin confirmar aquí."
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: [
          "**AskBotty trae un modelo local; las fuentes no describen cómo añadir otros.**"
        ],
        items: [
          "LFM3 1.7B de Liquid AI, 1700 millones de parámetros, descarga de 991 MB sobre el framework MLX de Apple.",
          "La web indica que la licencia del modelo es LFM Open License v1.0.",
          "El modelo está entrenado en 16 idiomas, entre ellos inglés, chino, español, francés, japonés e hindi."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        content: [
          "**La lista sigue la web y el texto de la tienda del desarrollador.**"
        ],
        items: [
          "**Chat en el dispositivo.** Botty responde en el dispositivo, con un modo opcional de pensar antes de responder que se puede desactivar en Ajustes.",
          "**Chats ordenados.** Una categoría, tres etiquetas y un resumen por chat, creados en el dispositivo; la búsqueda los cubre a ellos, no el texto completo de los mensajes.",
          "**Sincronización con iCloud.** El historial se sincroniza por tu iCloud personal; el desarrollador dice no tener acceso a ese espacio.",
          "**Ayuda para escribir.** El texto de la tienda cita correos, discursos, lluvia de ideas, resúmenes y planificación.",
          "**Control de datos.** Deslizar para borrar un chat, «Clear All Data» para todos los dispositivos y «Delete Downloaded Model» en Ajustes.",
          "**Idiomas.** El modelo está entrenado en 16 idiomas según la web; los menús de la app están en inglés, chino simplificado y chino tradicional."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "Redactar un correo o un discurso.",
          "Generar ideas o planificar una tarea.",
          "Resumir un texto pegado.",
          "Encontrar un chat anterior por su categoría, etiquetas o resumen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Instalar en iOS 17 y esperar respuestas.** Según la web, Botty no responde hasta actualizar a iOS 18.",
          "**Cambiar de app mientras responde.** Según la web, la respuesta se detiene.",
          "**Cerrar la app durante la descarga del modelo.** Déjala abierta hasta que termine.",
          "**Tomar las respuestas como datos comprobados.** Es un modelo pequeño sin acceso a la web y puede equivocarse.",
          "**Borrar la app para acabar con Premium.** La suscripción se renueva hasta que la canceles en los ajustes de la App Store."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según su web, AskBotty nunca envía tus mensajes a un servicio de IA y no guarda conversaciones en sus servidores; el modelo se ejecuta en tu dispositivo.** Chats, categorías, etiquetas y resúmenes se crean y almacenan en el dispositivo y se sincronizan con tu iCloud privado si iCloud está activado.",
          "La [política de privacidad](https://ask-botty.com/privacy.html), actualizada el 25 de diciembre de 2026, nombra otros flujos: la descarga del modelo desde Hugging Face, eventos de uso mediante Google Analytics for Firebase con un identificador de instalación aleatorio, informes de fallos mediante Firebase Crashlytics sin opción de desactivarlos en la app, comprobaciones de suscripción con Apple y una comprobación de actualizaciones en un servidor de Amazon Web Services en EE. UU. La conservación se indica hasta 14 meses para las estadísticas de uso y 90 días para los informes de fallos. La etiqueta de la App Store indica «Datos no vinculados contigo» para datos de uso y diagnósticos."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Propietarios de iPhone y iPad con iOS 18** que quieren un chat de IA local sencillo para tareas cortas y pueden vivir con 3 mensajes gratis al día.",
          "**Personas que prefieren una descarga pequeña** de unos 1 GB a modelos de varios gigabytes.",
          "**Usuarios cómodos con estadísticas de uso gestionadas por Google** como describe la política de privacidad."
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
            App: "[Locally AI](/es/power-local-llm/locally-ai-review)",
            Plataformas: "iPhone, iPad, Mac",
            "Precio / licencia": "Gratis / código cerrado",
            "Diferencia clave": "Ejecuta modelos abiertos en dispositivos Apple mediante MLX"
          },
          {
            App: "[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)",
            Plataformas: "iPhone, Android",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "App de chat local de código abierto para móviles"
          },
          {
            App: "[fullmoon](/es/power-local-llm/fullmoon-review)",
            Plataformas: "iPhone, iPad, Mac",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "App de chat local de código abierto para dispositivos Apple"
          },
          {
            App: "[Private LLM](/es/power-local-llm/private-llm-review)",
            Plataformas: "iPhone, iPad, Mac",
            "Precio / licencia": "De pago / código cerrado",
            "Diferencia clave": "App de chat local para dispositivos Apple; de pago según su ficha del directorio"
          }
        ],
        note: "Los datos de la competencia cambian a menudo; confirma precio, licencia y plataformas en la ficha de cada app."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿AskBotty funciona sin conexión?",
            a: "Según el desarrollador, una vez descargado el modelo, Botty responde en el dispositivo incluso en modo avión; las comprobaciones de Premium necesitan acceso ocasional a internet."
          },
          {
            q: "¿Cuánto cuesta AskBotty Premium?",
            a: "La web indica 4,99 $ por semana con 3 días de prueba para nuevos suscriptores o 52 $ al año, en precios de EE. UU.; la tienda muestra la moneda local. Comprobado el 1 de enero de 2027."
          },
          {
            q: "¿AskBotty funciona en iOS 17?",
            a: "La App Store indica iOS 17.0 como mínimo, pero según la web Botty no puede responder hasta que el dispositivo use iOS 18 o posterior."
          },
          {
            q: "¿Quién hace AskBotty?",
            a: "Venus Cloud Ltd, registrada en Inglaterra y Gales según la política de privacidad y los términos; el directorio muestra el Reino Unido como sede sobre esa base."
          },
          {
            q: "¿Cuál es la última versión de AskBotty?",
            a: "La App Store lista la versión 3.0.0, actualizada el 7 de diciembre de 2026. Comprobado el 1 de enero de 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "AskBotty merece una prueba si quieres en iPhone o iPad un pequeño modelo de chat local que, según el desarrollador, organiza solo tus conversaciones. Empieza con el plan gratuito (3 mensajes al día) y comprueba que tu dispositivo tiene iOS 18. El modelo es pequeño y puede equivocarse, y la política de privacidad describe estadísticas de uso e informes de fallos de Google sin opción para desactivarlos en la app."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Web de AskBotty](https://ask-botty.com/) — requisitos, precios, modelo y límites, consultada el 1 de enero de 2027.",
          "[Ficha de la App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254) — versión 3.0.0, compatibilidad, compras integradas y etiqueta de privacidad.",
          "[Política de privacidad de AskBotty](https://ask-botty.com/privacy.html) — responsable, flujos de datos y conservación, actualizada el 25 de diciembre de 2026.",
          "[Términos de AskBotty](https://ask-botty.com/terms.html) — condiciones de suscripción, descargos y ley aplicable, actualizados el 25 de diciembre de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Locally AI](/es/power-local-llm/locally-ai-review) — una app de chat local para iPhone, iPad y Mac.",
          "[Reseña de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — una app de chat local de código abierto para móviles.",
          "[Reseña de fullmoon](/es/power-local-llm/fullmoon-review) — una app de chat local de código abierto para dispositivos Apple.",
          "[Reseña de Private LLM](/es/power-local-llm/private-llm-review) — una app de chat local de pago para dispositivos Apple."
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
    theme: "Mobile & Edge LLMs",
    title: "AskBotty Avis : l’IA locale iPhone qui classe vos chats",
    seoTitle: "AskBotty Avis : l’IA locale iPhone qui classe vos chats",
    intro: "AskBotty est une application de chat pour iPhone et iPad qui, selon son éditeur, rédige chaque réponse avec un modèle d’IA local et n’envoie aucun message à un service d’IA. La version 3.0.0 a été mise à jour le 7 décembre 2026 selon l’[App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254).",
    metaDescription: "Avis AskBotty : un modèle d’IA local sur iPhone qui classe chaque chat (catégorie, tags, résumé). 3 messages gratuits par jour, prix et iOS 18 requis.",
    twitterDescription: "Avis AskBotty : un petit modèle d’IA sur iPhone qui, selon l’éditeur, range chaque chat avec catégorie, tags et résumé.",
    audience: "Les personnes ayant un iPhone ou un iPad qui veulent savoir ce que demande AskBotty, ce que coûtent l’offre gratuite et Premium, ce qui quitte l’appareil et quelles affirmations les sources laissent non confirmées.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis AskBotty",
    targetKeywords: [
      "avis askbotty",
      "application askbotty",
      "askbotty ia privée hors ligne",
      "ask-botty.com",
      "askbotty premium prix",
      "askbotty ios 18",
      "chat ia hors ligne iphone"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**AskBotty range vos conversations à votre place : selon [l’éditeur](https://ask-botty.com/), un modèle exécuté sur l’iPhone ou l’iPad donne à chaque chat une catégorie, trois tags et un court résumé, utilisables pour la recherche.** Ce même modèle rédige les réponses, aussi en mode avion après téléchargement. L’offre gratuite permet 3 messages par jour et le chat exige iOS 18.",
    quickAnswerTop: {
      fr: {
        question: "Pourquoi essayer AskBotty ?",
        answer: "Il classe chaque chat pour vous : selon l’éditeur, le modèle local ajoute sur l’appareil une catégorie, trois tags et un résumé. Il répond hors ligne après un téléchargement d’environ 1 Go, gratuitement pour 3 messages par jour.",
        bullets: [
          "Le modèle est LFM3 1.7B de Liquid AI (version MLX 4 bits, 991 Mo), d’après le site.",
          "Le chat exige iOS 18, iPadOS 18 ou macOS 15.",
          "Premium coûte 4,99 $ par semaine (essai de 3 jours pour les nouveaux abonnés) ou 52 $ par an.",
          "L’historique se synchronise avec votre iCloud ; statistiques d’usage et rapports de plantage vont à Google, selon la politique de confidentialité."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer AskBotty",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce qu’AskBotty ?",
        anchor: "what-is-askbotty"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer AskBotty",
        anchor: "setup"
      },
      {
        label: "Ce qu’il vous faut",
        anchor: "requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Fonctions principales",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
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
            text: "AskBotty est une application de chat qui rédige des réponses avec un petit modèle d’IA locale sur votre iPhone ou iPad après un téléchargement unique d’environ 1 Go."
          },
          {
            type: "plain-terms",
            text: "Vous installez l’application, téléchargez le modèle une fois et discutez avec une limite de 3 messages par jour sauf si vous payez Premium ; selon l’éditeur, les réponses sont écrites sur l’appareil."
          }
        ],
        items: [
          "Point fort : une catégorie, trois tags et un résumé par chat, créés sur l’appareil selon l’éditeur.",
          "Dernière mise à jour : version 3.0.0 le 7 décembre 2026, selon l’App Store.",
          "Prérequis : l’App Store indique iOS 17.0 comme minimum, mais selon le site le chat exige iOS 18, iPadOS 18 ou macOS 15.",
          "Prix : gratuit avec 3 messages par jour ; Premium coûte 4,99 $ par semaine ou 52 $ par an, selon le site.",
          "Éditeur : Venus Cloud Ltd, immatriculée en Angleterre et au pays de Galles selon sa politique de confidentialité et ses conditions."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas pris en main AskBotty. Les affirmations sur la vitesse, la qualité et la confidentialité sont celles de l’éditeur (site, politique de confidentialité, conditions, fiche du store, consultés le 1er janvier 2027)."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer AskBotty",
        content: "**Selon son site web et sa politique de confidentialité, AskBotty s’installe sous iOS 17 mais ne discute que sous iOS 18 ou plus récent, limite l’offre gratuite à 3 messages par jour et envoie des statistiques d’usage et des rapports de plantage à Google.**",
        items: [
          "Ce que la page du store ne met pas en avant : selon le [site](https://ask-botty.com/), l’application s’installe sous iOS 17 mais Botty ne répond qu’après une mise à jour vers iOS 18 ou plus récent, et l’offre gratuite est limitée à 3 messages par jour ; la [fiche App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254) affiche Premium à 4,99 $ pour une semaine et 52,00 $ pour un an.",
          "Limites connues : selon le site, Botty est un petit modèle qui ne navigue pas sur le web, peut se tromper, et les réponses s’interrompent si vous changez d’application pendant qu’il répond. La version 3.0 a désactivé la mémoire entre conversations.",
          "Prudence : la [politique de confidentialité](https://ask-botty.com/privacy.html) cite Google Analytics for Firebase et Firebase Crashlytics, indique que les rapports de plantage n’ont pas de désactivation dans l’application et décrit une vérification de mise à jour auprès d’un serveur d’Amazon Web Services aux États-Unis qui révèle votre adresse IP.",
          "Alternatives : [Locally AI](/fr/power-local-llm/locally-ai-review), [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) ou [fullmoon](/fr/power-local-llm/fullmoon-review)."
        ]
      },
      overview: {
        id: "what-is-askbotty",
        title: "Qu’est-ce qu’AskBotty ?",
        content: [
          "**AskBotty est une application de chat privée dont l’assistant, Botty, rédige selon le site chaque réponse avec un modèle d’IA locale sur l’appareil et fonctionne hors ligne une fois le modèle téléchargé.** Elle crée aussi sur l’appareil une catégorie, trois étiquettes et un court résumé pour chaque conversation, et permet de chercher par ce biais.",
          "L’éditeur est Venus Cloud Ltd, société immatriculée en Angleterre et au pays de Galles d’après sa [politique de confidentialité](https://ask-botty.com/privacy.html) et ses [conditions](https://ask-botty.com/terms.html), qui y fixent aussi le droit applicable. Le site est [ask-botty.com](https://ask-botty.com/)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**AskBotty s’installe depuis l’App Store ; les sources ne citent aucune version Windows ou Android.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "iPhone et iPad",
            "Comment l’obtenir": "[Fiche App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254), iOS 17.0 ou plus récent ; le chat exige iOS 18"
          },
          {
            Option: "Mac",
            "Comment l’obtenir": "Site : macOS 15 ; store : non vérifié pour macOS"
          },
          {
            Option: "Offre gratuite",
            "Comment l’obtenir": "0 $, 3 messages par jour, selon le site"
          },
          {
            Option: "Premium, hebdomadaire",
            "Comment l’obtenir": "4,99 $ par semaine, essai de 3 jours pour les nouveaux"
          },
          {
            Option: "Premium, annuel",
            "Comment l’obtenir": "52 $ par an, selon le site et la fiche du store"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[ask-botty.com](https://ask-botty.com/)"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "[ask-botty.com/privacy.html](https://ask-botty.com/privacy.html)"
          }
        ],
        note: "Version examinée : 3.0.0, mise à jour le 7 décembre 2026 selon la fiche App Store, soit la dernière mise à jour en amont au moment de la vérification. L’application pèse 35 Mo et le modèle environ 1 Go, téléchargé à part. Les prix sont les prix américains du site et de la fiche ; le store affiche la devise locale. Prix en dollars US ; les prix en France peuvent varier."
      },
      setup: {
        id: "setup",
        title: "Installer AskBotty",
        content: [
          "**Les étapes suivent le [site](https://ask-botty.com/).**"
        ],
        numberedItems: [
          "Vérifiez que l’appareil tourne sous iOS 18, iPadOS 18 ou macOS 15 et dispose d’environ 1,2 Go libres.",
          "Installez AskBotty depuis l’[App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254).",
          "Lancez le téléchargement du modèle depuis un chat ou les réglages ; le Wi-Fi est conseillé. Gardez l’application ouverte jusqu’à la fin.",
          "Commencez à discuter. Le mode de réflexion avant réponse peut être désactivé dans les réglages."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Ce qu’il vous faut",
        content: [
          "**Le chat exige iOS 18, iPadOS 18 ou macOS 15 et environ 1,2 Go d’espace libre, selon le site ; les sources ne donnent aucun chiffre de RAM.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "Minimum App Store",
            "Ce que disent les sources": "iOS et iPadOS 17.0, macOS 14.0 avec M1 ou plus récent"
          },
          {
            "Élément": "Pour discuter",
            "Ce que disent les sources": "iOS 18, iPadOS 18 ou macOS 15, selon le site"
          },
          {
            "Élément": "Stockage",
            "Ce que disent les sources": "Modèle d’environ 1 Go ; environ 1,2 Go libres"
          },
          {
            "Élément": "Mémoire",
            "Ce que disent les sources": "Aucun chiffre publié"
          },
          {
            "Élément": "Internet",
            "Ce que disent les sources": "Pour télécharger le modèle ; hors ligne ensuite, selon l’éditeur"
          },
          {
            "Élément": "Modèle",
            "Ce que disent les sources": "LFM3 1.7B de Liquid AI, MLX 4 bits, 991 Mo"
          }
        ],
        note: "L’en-tête du store indique « Designed for iPad. Not verified for macOS », donc l’affirmation Mac du site n’est pas confirmée ici."
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: [
          "**AskBotty est fourni avec un modèle local ; les sources ne décrivent aucun moyen d’en ajouter.**"
        ],
        items: [
          "LFM3 1.7B de Liquid AI, 1,7 milliard de paramètres, 991 Mo à télécharger, exécuté sur le framework MLX d’Apple.",
          "Le site indique la licence du modèle : LFM Open License v1.0.",
          "Le modèle est entraîné sur 16 langues, dont l’anglais, le chinois, l’espagnol, le français, le japonais et le hindi."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        content: [
          "**La liste suit le site et le texte de la fiche de l’éditeur.**"
        ],
        items: [
          "**Chat sur l’appareil.** Botty répond sur l’appareil, avec un mode facultatif de réflexion avant réponse que l’on peut désactiver dans les réglages.",
          "**Conversations classées.** Une catégorie, trois étiquettes et un résumé par conversation, créés sur l’appareil ; la recherche porte sur ceux-ci, pas sur le texte complet des messages.",
          "**Synchronisation iCloud.** L’historique se synchronise via votre iCloud personnel ; l’éditeur dit ne pas y avoir accès.",
          "**Aide à l’écriture.** Le texte du store cite e-mails, discours, brainstorming, résumés et planification.",
          "**Contrôle des données.** Glisser pour supprimer une conversation, « Clear All Data » pour tous les appareils et « Delete Downloaded Model » dans les réglages.",
          "**Langues.** Le modèle est entraîné sur 16 langues selon le site ; les menus de l’application sont en anglais, chinois simplifié et chinois traditionnel."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "Rédiger un e-mail ou un discours.",
          "Trouver des idées ou planifier une tâche.",
          "Résumer un texte collé.",
          "Retrouver un ancien chat par sa catégorie, ses tags ou son résumé."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Installer sous iOS 17 et attendre des réponses.** D’après le site, Botty ne répond qu’à partir d’iOS 18.",
          "**Changer d’application pendant la réponse.** Selon le site, la réponse s’arrête.",
          "**Fermer l’application pendant le téléchargement du modèle.** Laissez-la ouverte jusqu’au bout.",
          "**Prendre les réponses pour des faits vérifiés.** Le modèle est petit, sans accès au web, et peut se tromper.",
          "**Supprimer l’application pour mettre fin à Premium.** L’abonnement se renouvelle jusqu’à résiliation dans les réglages de l’App Store."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon son site, AskBotty n’envoie jamais vos messages à un service d’IA et ne conserve pas les conversations sur ses serveurs ; le modèle tourne sur votre appareil.** Conversations, catégories, étiquettes et résumés sont créés et stockés sur l’appareil, et synchronisés avec votre iCloud privé si iCloud est activé.",
          "La [politique de confidentialité](https://ask-botty.com/privacy.html), mise à jour le 25 décembre 2026, cite d’autres flux : le téléchargement du modèle depuis Hugging Face, des événements d’usage via Google Analytics for Firebase avec un identifiant d’installation aléatoire, des rapports de plantage via Firebase Crashlytics sans désactivation dans l’application, des vérifications d’abonnement auprès d’Apple et une vérification de mise à jour auprès d’un serveur d’Amazon Web Services aux États-Unis. La conservation est indiquée jusqu’à 14 mois pour les statistiques d’usage et 90 jours pour les rapports de plantage. L’étiquette App Store indique « Données non liées à vous » pour les données d’usage et les diagnostics."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il s’adresse",
        items: [
          "**Les propriétaires d’iPhone et d’iPad sous iOS 18** qui veulent un chat d’IA locale simple pour de courtes tâches et peuvent vivre avec 3 messages gratuits par jour.",
          "**Les personnes qui préfèrent un petit téléchargement** d’environ 1 Go à des modèles de plusieurs gigaoctets.",
          "**Les utilisateurs à l’aise avec des statistiques d’usage gérées par Google** comme décrit dans la politique de confidentialité."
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
            Application: "[Locally AI](/fr/power-local-llm/locally-ai-review)",
            Plateformes: "iPhone, iPad, Mac",
            "Prix / licence": "Gratuit / source fermée",
            "Différence principale": "Exécute des modèles ouverts sur appareils Apple via MLX"
          },
          {
            Application: "[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)",
            Plateformes: "iPhone, Android",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Application de chat locale open source pour smartphones"
          },
          {
            Application: "[fullmoon](/fr/power-local-llm/fullmoon-review)",
            Plateformes: "iPhone, iPad, Mac",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Application de chat locale open source pour appareils Apple"
          },
          {
            Application: "[Private LLM](/fr/power-local-llm/private-llm-review)",
            Plateformes: "iPhone, iPad, Mac",
            "Prix / licence": "Payant / source fermée",
            "Différence principale": "Application de chat locale pour appareils Apple ; payante selon sa fiche d’annuaire"
          }
        ],
        note: "Les informations sur les concurrents changent souvent ; vérifiez prix, licence et plateformes sur chaque fiche."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "AskBotty fonctionne-t-il hors ligne ?",
            a: "Selon l’éditeur, une fois le modèle téléchargé, Botty répond sur l’appareil même en mode avion ; les vérifications Premium demandent un accès internet occasionnel."
          },
          {
            q: "Combien coûte AskBotty Premium ?",
            a: "Le site indique 4,99 $ par semaine avec 3 jours d’essai pour les nouveaux abonnés ou 52 $ par an, en prix américains ; le store affiche la devise locale. Vérifié le 1er janvier 2027."
          },
          {
            q: "AskBotty fonctionne-t-il sous iOS 17 ?",
            a: "L’App Store indique iOS 17.0 comme minimum, mais selon le site Botty ne peut répondre que si l’appareil tourne sous iOS 18 ou plus récent."
          },
          {
            q: "Qui édite AskBotty ?",
            a: "Venus Cloud Ltd, immatriculée en Angleterre et au pays de Galles selon la politique de confidentialité et les conditions ; l’annuaire affiche le Royaume-Uni comme siège sur cette base."
          },
          {
            q: "Quelle est la dernière version d’AskBotty ?",
            a: "L’App Store liste la version 3.0.0, mise à jour le 7 décembre 2026. Vérifié le 1er janvier 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "AskBotty mérite un essai si vous voulez sur iPhone ou iPad un petit modèle de chat local qui, selon l’éditeur, organise lui-même vos conversations. Commencez par l’offre gratuite (3 messages par jour) et vérifiez que votre appareil est sous iOS 18. Le modèle est petit et peut se tromper, et la politique de confidentialité décrit des statistiques et rapports de plantage envoyés à Google sans désactivation dans l’application."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site AskBotty](https://ask-botty.com/) — prérequis, prix, modèle et limites, vérifié le 1er janvier 2027.",
          "[Fiche App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254) — version 3.0.0, compatibilité, achats intégrés et étiquette de confidentialité.",
          "[Politique de confidentialité d’AskBotty](https://ask-botty.com/privacy.html) — éditeur, flux de données et conservation, mise à jour le 25 décembre 2026.",
          "[Conditions d’AskBotty](https://ask-botty.com/terms.html) — conditions d’abonnement, avertissements et droit applicable, mises à jour le 25 décembre 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis Locally AI](/fr/power-local-llm/locally-ai-review) — une application de chat locale pour iPhone, iPad et Mac.",
          "[Avis PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — une application de chat locale open source pour smartphones.",
          "[Avis fullmoon](/fr/power-local-llm/fullmoon-review) — une application de chat locale open source pour appareils Apple.",
          "[Avis Private LLM](/fr/power-local-llm/private-llm-review) — une application de chat locale payante pour appareils Apple."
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
    theme: "Mobile & Edge LLMs",
    title: "AskBottyレビュー：会話を自動整理する端末内AI",
    seoTitle: "AskBottyレビュー：会話を自動整理する端末内AI",
    intro: "AskBottyはiPhoneとiPad向けのチャットアプリです。開発元によると、すべての回答を端末内のローカルAIモデルが書き、メッセージをAIサービスに送りません。[App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254)によるとバージョン3.0.0は2026年12月7日に更新されました。",
    metaDescription: "AskBottyレビュー。iPhone上のローカルAIが各会話にカテゴリ・タグ・要約を付けて整理。無料は1日3通、Premium料金、iOS 18の条件と導入手順を公式情報から紹介。",
    twitterDescription: "AskBottyレビュー：開発元によると、iPhone内の小型AIが会話ごとにカテゴリ、タグ、要約を付けて整理します。",
    audience: "iPhoneやiPadでAskBottyを検討していて、必要な環境、無料プランとPremiumの料金、端末から外に出る情報、情報源が確認していない点を知りたい人。",
    readTime: "読了時間：約6分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "AskBotty レビュー",
    targetKeywords: [
      "askbotty レビュー",
      "askbotty アプリ",
      "askbotty プライベート オフライン ai",
      "ask-botty.com",
      "askbotty premium 料金",
      "askbotty ios 18",
      "オフライン ai チャット iphone"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**AskBottyは会話を自動で整理します。[開発元](https://ask-botty.com/)によると、iPhoneやiPad上のモデルが会話ごとにカテゴリ1つ、タグ3つ、短い要約を付け、それで検索できます。** 回答も同じ端末内モデルが書き、ダウンロード後は機内モードでも使えます。無料は1日3通で、チャットにはiOS 18が必要です。",
    quickAnswerTop: {
      ja: {
        question: "AskBottyを試す理由は何ですか。",
        answer: "会話を自動で整理するからです。開発元によると、ローカルモデルが端末上でカテゴリ、3つのタグ、要約を付けます。約1GBのダウンロード後はオフラインで回答し、1日3通まで無料です。",
        bullets: [
          "モデルは公式サイトによるとLiquid AIのLFM3 1.7B（4ビットMLX版、991MB）です。",
          "チャットにはiOS 18、iPadOS 18、macOS 15のいずれかが必要です。",
          "Premiumは週4.99ドル（新規登録者は3日間の試用）か年52ドルです。",
          "履歴は自分のiCloudに同期され、プライバシーポリシーによると利用統計とクラッシュ報告はGoogleに送られます。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "AskBottyをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "AskBottyとは？",
        anchor: "what-is-askbotty"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "AskBottyの導入手順",
        anchor: "setup"
      },
      {
        label: "必要な環境",
        anchor: "requirements"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "使い方の例",
        anchor: "usage"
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
            text: "AskBottyは、約1GBを一度ダウンロードした後、iPhoneやiPad上の小さなローカルAIモデルで回答を作成するチャットアプリです。"
          },
          {
            type: "plain-terms",
            text: "アプリをインストールしてモデルを一度ダウンロードし、Premiumに加入しなければ1日3通までの制限でチャットします。開発元によれば、回答は端末上で作成されます。"
          }
        ],
        items: [
          "強み：開発元によると、会話ごとのカテゴリ、3つのタグ、要約を端末上で作成。",
          "最終更新：App Storeによるとバージョン3.0.0（2026年12月7日）。",
          "要件：App Storeは最低要件をiOS 17.0としていますが、公式サイトによればチャットにはiOS 18、iPadOS 18、またはmacOS 15が必要です。",
          "料金：無料は1日3通まで。公式サイトによればPremiumは週$4.99または年$52です。",
          "開発元：Venus Cloud Ltd。プライバシーポリシーと利用規約によれば、イングランド・ウェールズで登記されています。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはAskBottyを実機で試していません。速度、回答品質、プライバシーに関する記述は開発元の説明です（公式サイト、プライバシーポリシー、利用規約、ストア掲載を2027年1月1日に確認）。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "AskBottyをインストールする前に",
        content: "**公式サイトとプライバシーポリシーによると、AskBottyはiOS 17にインストールできますが、チャットできるのはiOS 18以降で、無料プランは1日3通までに制限され、利用統計とクラッシュレポートがGoogleに送られます。**",
        items: [
          "ストアのページが前面に出していない点：[公式サイト](https://ask-botty.com/)によると、アプリはiOS 17にインストールできますが、iOS 18以降に更新するまでBottyは回答できず、無料プランは1日3通までです。[App Storeの掲載情報](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254)にはPremiumが1週間$4.99、1年$52.00と表示されています。",
          "既知の制約：公式サイトによると、Bottyは小さなモデルでウェブを閲覧せず、間違えることがあり、回答中にアプリを切り替えると返信が止まります。バージョン3.0でチャット間のメモリはオフになりました。",
          "注意点：[プライバシーポリシー](https://ask-botty.com/privacy.html)はGoogle Analytics for FirebaseとFirebase Crashlyticsを挙げ、クラッシュレポートにアプリ内のオプトアウトはないと述べ、米国のAmazon Web Servicesのサーバーへのアップデート確認でIPアドレスが分かると説明しています。",
          "代替：[Locally AI](/ja/power-local-llm/locally-ai-review)、[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)、[fullmoon](/ja/power-local-llm/fullmoon-review)。"
        ]
      },
      overview: {
        id: "what-is-askbotty",
        title: "AskBottyとは？",
        content: [
          "**AskBottyはプライベートなチャットアプリで、公式サイトによれば、アシスタントのBottyはすべての回答を端末上のローカルAIモデルで作成し、モデルのダウンロード後はオフラインで動作します。** さらに、各チャットのカテゴリ、3つのタグ、短い要約を端末上で作成し、それらで検索できます。",
          "開発元はVenus Cloud Ltdで、[プライバシーポリシー](https://ask-botty.com/privacy.html)と[利用規約](https://ask-botty.com/terms.html)によればイングランド・ウェールズで登記された会社で、準拠法も同地とされています。サイトは[ask-botty.com](https://ask-botty.com/)です。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**AskBottyはApp Storeからインストールします。情報源にWindowsやAndroid版の記載はありません。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "iPhoneとiPad",
            "入手方法": "[App Storeの掲載ページ](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254)、iOS 17.0以降。チャットはiOS 18が必要"
          },
          {
            "項目": "Mac",
            "入手方法": "サイトはmacOS 15、ストアはmacOS未検証"
          },
          {
            "項目": "無料プラン",
            "入手方法": "$0、1日3通まで（公式サイトによる）"
          },
          {
            "項目": "Premium（週）",
            "入手方法": "週$4.99、新規は3日間試用"
          },
          {
            "項目": "Premium（年）",
            "入手方法": "年$52（公式サイトとストア掲載による）"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[ask-botty.com](https://ask-botty.com/)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[ask-botty.com/privacy.html](https://ask-botty.com/privacy.html)"
          }
        ],
        note: "確認したバージョン：3.0.0。App Storeの掲載情報では2026年12月7日に更新されており、確認時点での最新の更新です。アプリは35MB、モデルは約1GBで別にダウンロードします。料金は公式サイトとストア掲載の米国価格で、ストアでは現地通貨で表示されます。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      setup: {
        id: "setup",
        title: "AskBottyの導入手順",
        content: [
          "**手順は[公式サイト](https://ask-botty.com/)に沿っています。**"
        ],
        numberedItems: [
          "端末がiOS 18、iPadOS 18、macOS 15のいずれかで、空き容量が約1.2GBあることを確認します。",
          "[App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254)からAskBottyをインストールします。",
          "チャット画面か設定からモデルのダウンロードを開始します。Wi-Fi推奨です。完了までアプリを開いたままにします。",
          "チャットを始めます。回答前に考えるモードは設定でオフにできます。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "必要な環境",
        content: [
          "**公式サイトによると、チャットにはiOS 18、iPadOS 18、またはmacOS 15と約1.2GBの空き容量が必要です。情報源にRAMの数値はありません。**"
        ],
        columns: [
          "項目",
          "情報源の記載"
        ],
        rows: [
          {
            "項目": "App Storeの最低要件",
            "情報源の記載": "iOS・iPadOS 17.0、macOS 14.0とM1以降"
          },
          {
            "項目": "チャットに必要",
            "情報源の記載": "iOS 18、iPadOS 18、またはmacOS 15（公式サイト）"
          },
          {
            "項目": "保存容量",
            "情報源の記載": "モデルは約1GB、空きは約1.2GB"
          },
          {
            "項目": "メモリ",
            "情報源の記載": "数値は非公開"
          },
          {
            "項目": "インターネット",
            "情報源の記載": "モデルのダウンロードに必要。その後は開発元によればオフライン"
          },
          {
            "項目": "モデル",
            "情報源の記載": "Liquid AIのLFM3 1.7B、4ビットMLX、991MB"
          }
        ],
        note: "ストアの見出しは「Designed for iPad. Not verified for macOS」で、サイトのMac対応の記載はここでは確認できていません。"
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: [
          "**AskBottyには1つのローカルモデルが付属します。他のモデルを追加する方法は資料にありません。**"
        ],
        items: [
          "Liquid AIのLFM3 1.7B（17億パラメータ）。991MBをダウンロードし、AppleのMLXで動作します。",
          "公式サイトはモデルのライセンスをLFM Open License v1.0としています。",
          "英語、中国語、スペイン語、フランス語、日本語、ヒンディー語を含む16言語で学習されています。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**以下は開発元のサイトとストアの説明に沿っています。**"
        ],
        items: [
          "**端末上のチャット。** Bottyは端末上で回答し、答える前に考えるモードは設定でオフにできます。",
          "**整理されたチャット。** チャットごとにカテゴリ、3つのタグ、要約を端末上で作成します。検索はメッセージ本文ではなくこれらが対象です。",
          "**iCloud同期。** チャット履歴は個人のiCloudを通じて同期され、開発元はその領域にアクセスできないと述べています。",
          "**文章作成の支援。** ストアの説明文には、メール、スピーチ、アイデア出し、要約、計画づくりが挙げられています。",
          "**データの管理。** スワイプでチャットを削除、設定で「Clear All Data」により全端末のデータを削除、「Delete Downloaded Model」でモデルを削除できます。",
          "**言語。** 公式サイトによればモデルは16言語で学習されており、アプリのメニューは英語、簡体字中国語、繁体字中国語です。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        items: [
          "メールやスピーチの下書き。",
          "アイデア出しや作業の計画。",
          "貼り付けた文章の要約。",
          "カテゴリ、タグ、要約から過去の会話を探す。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        items: [
          "**iOS 17に入れて回答を期待する。**公式サイトによると、iOS 18に更新するまで回答できません。",
          "**回答中に別のアプリに切り替える。**公式サイトによると回答が止まります。",
          "**モデルのダウンロード中にアプリを閉じる。**完了まで開いたままにします。",
          "**回答を確認済みの事実とみなす。**小型モデルでWeb検索はできず、間違えることがあります。",
          "**アプリを削除してPremiumをやめようとする。**App Storeの設定で解約するまで自動更新されます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**公式サイトによると、AskBottyはメッセージをAIサービスに送らず、会話を自社のサーバーに保管せず、モデルは端末上で動きます。** チャット、カテゴリ、タグ、要約は端末上で作成・保存され、iCloudがオンなら自分のプライベートなiCloudに同期されます。",
          "2026年12月25日に更新された[プライバシーポリシー](https://ask-botty.com/privacy.html)は、ほかのデータの流れも挙げています。Hugging Faceからのモデルのダウンロード、ランダムなインストールIDを伴うGoogle Analytics for Firebaseの利用イベント、アプリ内でオフにできないFirebase Crashlyticsのクラッシュレポート、Appleでのサブスクリプション確認、米国のAmazon Web Servicesのサーバーへのアップデート確認です。保持期間は利用統計が最長14か月、クラッシュレポートが90日とされています。App Storeのラベルは、利用データと診断について「ユーザーに関連付けられないデータ」です。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**iOS 18のiPhoneやiPadを持つ人**で、短い作業向けのシンプルなローカルAIチャットがほしく、無料の1日3通で足りる人。",
          "**小さなダウンロードを好む人**で、数GBのモデルより約1GBのモデルがよい人。",
          "**Googleが運営する利用統計を許容できる人**（プライバシーポリシーの記載のとおり）。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応プラットフォーム",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Locally AI](/ja/power-local-llm/locally-ai-review)",
            "対応プラットフォーム": "iPhone、iPad、Mac",
            "価格／ライセンス": "無料／クローズドソース",
            "主な違い": "MLX経由でApple端末上でオープンモデルを実行"
          },
          {
            "アプリ": "[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)",
            "対応プラットフォーム": "iPhone、Android",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "スマートフォン向けのオープンソースのローカルチャットアプリ"
          },
          {
            "アプリ": "[fullmoon](/ja/power-local-llm/fullmoon-review)",
            "対応プラットフォーム": "iPhone、iPad、Mac",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "Apple端末向けのオープンソースのローカルチャットアプリ"
          },
          {
            "アプリ": "[Private LLM](/ja/power-local-llm/private-llm-review)",
            "対応プラットフォーム": "iPhone、iPad、Mac",
            "価格／ライセンス": "有料／クローズドソース",
            "主な違い": "Apple端末向けのローカルチャットアプリ。ディレクトリの掲載では有料"
          }
        ],
        note: "競合の情報は変わりやすいため、価格、ライセンス、対応プラットフォームは各アプリの掲載ページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "AskBottyはオフラインで動きますか？",
            a: "開発元によれば、モデルをダウンロードした後はBottyが機内モードでも端末上で回答します。Premiumの確認には時々インターネット接続が必要です。"
          },
          {
            q: "AskBotty Premiumの料金は？",
            a: "公式サイトでは週$4.99（新規登録者は3日間の試用あり）または年$52で、いずれも米国価格です。ストアでは現地通貨で表示されます。2027年1月1日に確認。"
          },
          {
            q: "AskBottyはiOS 17で動きますか？",
            a: "App Storeは最低要件をiOS 17.0としていますが、公式サイトによれば、端末がiOS 18以降でなければBottyは回答できません。"
          },
          {
            q: "AskBottyを作っているのは誰ですか？",
            a: "プライバシーポリシーと利用規約によれば、イングランド・ウェールズで登記されたVenus Cloud Ltdです。これを根拠に、ディレクトリでは本社を英国として表示しています。"
          },
          {
            q: "AskBottyの最新バージョンは？",
            a: "App Storeでは2026年12月7日に更新されたバージョン3.0.0です。2027年1月1日に確認。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "会話を自動で整理する小型のローカルチャットAIをiPhoneやiPadで使いたいなら、AskBottyは試す価値があります（整理機能は開発元の説明）。まず無料プラン（1日3通）で試し、端末がiOS 18か確認してください。モデルは小型で間違えることがあり、プライバシーポリシーにはGoogleの利用統計とクラッシュ報告をアプリ内で停止できないと記されています。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[AskBotty公式サイト](https://ask-botty.com/) — 要件、料金、モデル、制約。2027年1月1日に確認。",
          "[App Storeの掲載情報](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254) — バージョン3.0.0、互換性、アプリ内課金、プライバシーラベル。",
          "[AskBottyのプライバシーポリシー](https://ask-botty.com/privacy.html) — 運営者、データの流れ、保持期間、2026年12月25日更新。",
          "[AskBottyの利用規約](https://ask-botty.com/terms.html) — サブスクリプション条件、免責事項、準拠法、2026年12月25日更新。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Locally AIレビュー](/ja/power-local-llm/locally-ai-review) — iPhone、iPad、Mac向けのローカルチャットアプリ。",
          "[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — スマートフォン向けのオープンソースのローカルチャットアプリ。",
          "[fullmoonレビュー](/ja/power-local-llm/fullmoon-review) — Apple端末向けのオープンソースのローカルチャットアプリ。",
          "[Private LLMレビュー](/ja/power-local-llm/private-llm-review) — Apple端末向けの有料ローカルチャットアプリ。"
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
    theme: "Mobile & Edge LLMs",
    title: "AskBotty Análise: IA local no iPhone que organiza chats",
    seoTitle: "AskBotty Análise: IA local no iPhone que organiza chats",
    intro: "O AskBotty é um app de chat para iPhone e iPad que, segundo o desenvolvedor, escreve cada resposta com um modelo de IA local e não envia mensagens a nenhum serviço de IA. A versão 3.0.0 foi atualizada em 7 de dezembro de 2026 segundo a [App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254).",
    metaDescription: "Análise do AskBotty: um modelo de IA local no iPhone que organiza cada chat com categoria, tags e resumo. 3 mensagens grátis por dia, preço e iOS 18.",
    twitterDescription: "Análise do AskBotty: um pequeno modelo de IA no iPhone que, segundo o desenvolvedor, organiza cada chat com categoria, tags e resumo.",
    audience: "Pessoas com iPhone ou iPad que querem saber o que o AskBotty exige, quanto custam o plano grátis e o Premium, o que sai do aparelho e quais afirmações as fontes deixam sem confirmação.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do AskBotty",
    targetKeywords: [
      "análise askbotty",
      "app askbotty",
      "askbotty ia privada offline",
      "ask-botty.com",
      "askbotty premium preço",
      "askbotty ios 18",
      "chat ia offline iphone"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**O AskBotty organiza seus chats por você: segundo o [desenvolvedor](https://ask-botty.com/), um modelo rodando no iPhone ou iPad dá a cada chat uma categoria, três tags e um breve resumo, e dá para buscar por eles.** O mesmo modelo escreve as respostas, também no modo avião depois de baixado. O plano grátis permite 3 mensagens por dia e o chat exige iOS 18.",
    quickAnswerTop: {
      pt: {
        question: "Por que experimentar o AskBotty?",
        answer: "Ele organiza cada chat para você: segundo o desenvolvedor, o modelo local acrescenta no aparelho uma categoria, três tags e um resumo. Responde offline depois de baixar cerca de 1 GB, grátis com 3 mensagens por dia.",
        bullets: [
          "O modelo é o LFM3 1.7B da Liquid AI (versão MLX de 4 bits, 991 MB), segundo o site.",
          "Para conversar é preciso iOS 18, iPadOS 18 ou macOS 15.",
          "O Premium custa US$ 4,99 por semana (3 dias de teste para novos assinantes) ou US$ 52 por ano.",
          "O histórico sincroniza com seu iCloud; estatísticas de uso e relatórios de falhas vão para o Google, segundo a política de privacidade."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o AskBotty",
        anchor: "before-you-install"
      },
      {
        label: "O que é o AskBotty?",
        anchor: "what-is-askbotty"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o AskBotty",
        anchor: "setup"
      },
      {
        label: "O que você precisa",
        anchor: "requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Principais recursos",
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
            text: "O AskBotty é um app de chat que escreve respostas com um pequeno modelo de IA local no seu iPhone ou iPad depois de um download único de cerca de 1 GB."
          },
          {
            type: "plain-terms",
            text: "Você instala o app, baixa o modelo uma vez e conversa com limite de 3 mensagens por dia, a menos que pague o Premium; segundo o desenvolvedor, as respostas são escritas no aparelho."
          }
        ],
        items: [
          "Destaque: categoria, três tags e resumo em cada chat, criados no aparelho segundo o desenvolvedor.",
          "Última atualização: versão 3.0.0 em 7 de dezembro de 2026, segundo a App Store.",
          "Requisitos: a App Store indica iOS 17.0 como mínimo, mas segundo o site o chat exige iOS 18, iPadOS 18 ou macOS 15.",
          "Preço: grátis com 3 mensagens por dia; o Premium custa US$ 4,99 por semana ou US$ 52 por ano, segundo o site.",
          "Desenvolvedor: Venus Cloud Ltd, registrada na Inglaterra e no País de Gales segundo a política de privacidade e os termos."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o AskBotty na prática. O que se diz sobre velocidade, qualidade e privacidade é do desenvolvedor (site, política de privacidade, termos e página da loja, consultados em 1º de janeiro de 2027)."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o AskBotty",
        content: "**Segundo seu site e sua política de privacidade, o AskBotty instala no iOS 17, mas só conversa no iOS 18 ou posterior, limita o plano grátis a 3 mensagens por dia e envia estatísticas de uso e relatórios de falhas ao Google.**",
        items: [
          "O que a página da loja não destaca: segundo o [site](https://ask-botty.com/), o app instala no iOS 17, mas o Botty só responde depois da atualização para iOS 18 ou posterior, e o plano grátis é limitado a 3 mensagens por dia; a [página da App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254) mostra o Premium a US$ 4,99 por uma semana e US$ 52,00 por um ano.",
          "Limites conhecidos: segundo o site, o Botty é um modelo pequeno que não navega na web, pode errar, e as respostas param se você trocar de app enquanto ele responde. A versão 3.0 desativou a memória entre conversas.",
          "Cuidado: a [política de privacidade](https://ask-botty.com/privacy.html) cita o Google Analytics for Firebase e o Firebase Crashlytics, diz que os relatórios de falhas não têm opção de desativar no app e descreve uma verificação de atualização em um servidor da Amazon Web Services nos EUA que revela seu endereço IP.",
          "Alternativas: [Locally AI](/pt/power-local-llm/locally-ai-review), [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) ou [fullmoon](/pt/power-local-llm/fullmoon-review)."
        ]
      },
      overview: {
        id: "what-is-askbotty",
        title: "O que é o AskBotty?",
        content: [
          "**O AskBotty é um app de chat privado cujo assistente, o Botty, escreve segundo o site cada resposta com um modelo de IA local no aparelho e funciona offline depois que o modelo é baixado.** Ele também cria no aparelho uma categoria, três tags e um breve resumo para cada conversa e permite buscar por eles.",
          "O desenvolvedor é a Venus Cloud Ltd, empresa registrada na Inglaterra e no País de Gales segundo a [política de privacidade](https://ask-botty.com/privacy.html) e os [termos](https://ask-botty.com/terms.html), que também definem ali a lei aplicável. O site é [ask-botty.com](https://ask-botty.com/)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**O AskBotty é instalado pela App Store; as fontes não citam versão para Windows nem Android.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "iPhone e iPad",
            "Como obter": "[Página da App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254), iOS 17.0 ou posterior; o chat exige iOS 18"
          },
          {
            "Opção": "Mac",
            "Como obter": "Site: macOS 15; loja: não verificado para macOS"
          },
          {
            "Opção": "Plano grátis",
            "Como obter": "US$ 0, 3 mensagens por dia, segundo o site"
          },
          {
            "Opção": "Premium, semanal",
            "Como obter": "US$ 4,99 por semana, teste de 3 dias para novos"
          },
          {
            "Opção": "Premium, anual",
            "Como obter": "US$ 52 por ano, segundo o site e a página da loja"
          },
          {
            "Opção": "Site",
            "Como obter": "[ask-botty.com](https://ask-botty.com/)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[ask-botty.com/privacy.html](https://ask-botty.com/privacy.html)"
          }
        ],
        note: "Versão analisada: 3.0.0, atualizada em 7 de dezembro de 2026 segundo a página da App Store, a atualização mais recente do projeto no momento da verificação. O app tem 35 MB e o modelo cerca de 1 GB, baixado à parte. Os preços são preços dos EUA do site e da página da loja; a loja mostra a moeda local. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      setup: {
        id: "setup",
        title: "Como instalar o AskBotty",
        content: [
          "**Os passos seguem o [site](https://ask-botty.com/).**"
        ],
        numberedItems: [
          "Confira se o aparelho usa iOS 18, iPadOS 18 ou macOS 15 e tem cerca de 1,2 GB livres.",
          "Instale o AskBotty pela [App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254).",
          "Inicie o download do modelo em um chat ou nos Ajustes; recomenda-se Wi-Fi. Mantenha o app aberto até terminar.",
          "Comece a conversar. O modo de pensar antes de responder pode ser desligado nos Ajustes."
        ]
      },
      requirements: {
        id: "requirements",
        title: "O que você precisa",
        content: [
          "**Para conversar são necessários iOS 18, iPadOS 18 ou macOS 15 e cerca de 1,2 GB livres, segundo o site; as fontes não dão número de RAM.**"
        ],
        columns: [
          "Item",
          "O que as fontes dizem"
        ],
        rows: [
          {
            Item: "Mínimo na App Store",
            "O que as fontes dizem": "iOS e iPadOS 17.0, macOS 14.0 com M1 ou posterior"
          },
          {
            Item: "Para conversar",
            "O que as fontes dizem": "iOS 18, iPadOS 18 ou macOS 15, segundo o site"
          },
          {
            Item: "Armazenamento",
            "O que as fontes dizem": "Modelo de cerca de 1 GB; cerca de 1,2 GB livres"
          },
          {
            Item: "Memória",
            "O que as fontes dizem": "Sem número publicado"
          },
          {
            Item: "Internet",
            "O que as fontes dizem": "Para baixar o modelo; offline depois, segundo o desenvolvedor"
          },
          {
            Item: "Modelo",
            "O que as fontes dizem": "LFM3 1.7B da Liquid AI, MLX de 4 bits, 991 MB"
          }
        ],
        note: "O cabeçalho da loja diz “Designed for iPad. Not verified for macOS”, então a afirmação do site sobre o Mac fica sem confirmação aqui."
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: [
          "**O AskBotty vem com um modelo local; as fontes não descrevem como adicionar outros.**"
        ],
        items: [
          "LFM3 1.7B da Liquid AI, 1,7 bilhão de parâmetros, download de 991 MB que roda no framework MLX da Apple.",
          "O site informa a licença do modelo: LFM Open License v1.0.",
          "O modelo é treinado em 16 idiomas, entre eles inglês, chinês, espanhol, francês, japonês e hindi."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        content: [
          "**A lista segue o site e o texto da loja do desenvolvedor.**"
        ],
        items: [
          "**Chat no aparelho.** O Botty responde no aparelho, com um modo opcional de pensar antes de responder que pode ser desativado nos Ajustes.",
          "**Conversas organizadas.** Uma categoria, três tags e um resumo por conversa, criados no aparelho; a busca cobre esses itens, não o texto completo das mensagens.",
          "**Sincronização com o iCloud.** O histórico sincroniza pelo seu iCloud pessoal; o desenvolvedor diz não ter acesso a esse espaço.",
          "**Ajuda para escrever.** O texto da loja cita e-mails, discursos, ideias, resumos e planejamento.",
          "**Controle dos dados.** Deslizar para apagar uma conversa, “Clear All Data” para todos os aparelhos e “Delete Downloaded Model” nos Ajustes.",
          "**Idiomas.** O modelo é treinado em 16 idiomas segundo o site; os menus do app estão em inglês, chinês simplificado e chinês tradicional."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "Rascunhar um e-mail ou um discurso.",
          "Ter ideias ou planejar uma tarefa.",
          "Resumir um texto colado.",
          "Achar um chat antigo pela categoria, pelas tags ou pelo resumo."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Instalar no iOS 17 e esperar respostas.** Segundo o site, o Botty só responde a partir do iOS 18.",
          "**Trocar de app enquanto ele responde.** Segundo o site, a resposta para.",
          "**Fechar o app durante o download do modelo.** Deixe aberto até terminar.",
          "**Tratar respostas como fatos conferidos.** É um modelo pequeno, sem acesso à web, e pode errar.",
          "**Apagar o app para encerrar o Premium.** A assinatura se renova até você cancelar nos ajustes da App Store."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo o site, o AskBotty nunca envia suas mensagens a um serviço de IA e não guarda conversas em seus servidores; o modelo roda no seu aparelho.** Conversas, categorias, tags e resumos são criados e armazenados no aparelho e sincronizados com seu iCloud privado se o iCloud estiver ativado.",
          "A [política de privacidade](https://ask-botty.com/privacy.html), atualizada em 25 de dezembro de 2026, cita outros fluxos: o download do modelo pelo Hugging Face, eventos de uso pelo Google Analytics for Firebase com um identificador de instalação aleatório, relatórios de falhas pelo Firebase Crashlytics sem opção de desativar no app, verificações de assinatura com a Apple e uma verificação de atualização em um servidor da Amazon Web Services nos EUA. A retenção é de até 14 meses para estatísticas de uso e 90 dias para relatórios de falhas. O rótulo da App Store indica “Dados não vinculados a você” para dados de uso e diagnósticos."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Donos de iPhone e iPad com iOS 18** que querem um chat de IA local simples para tarefas curtas e aceitam 3 mensagens grátis por dia.",
          "**Pessoas que preferem um download pequeno** de cerca de 1 GB a modelos de vários gigabytes.",
          "**Usuários confortáveis com estatísticas de uso operadas pelo Google** como descreve a política de privacidade."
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
            App: "[Locally AI](/pt/power-local-llm/locally-ai-review)",
            Plataformas: "iPhone, iPad, Mac",
            "Preço / licença": "Grátis / código fechado",
            "Principal diferença": "Executa modelos abertos em aparelhos Apple via MLX"
          },
          {
            App: "[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)",
            Plataformas: "iPhone, Android",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "App de chat local de código aberto para celulares"
          },
          {
            App: "[fullmoon](/pt/power-local-llm/fullmoon-review)",
            Plataformas: "iPhone, iPad, Mac",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "App de chat local de código aberto para aparelhos Apple"
          },
          {
            App: "[Private LLM](/pt/power-local-llm/private-llm-review)",
            Plataformas: "iPhone, iPad, Mac",
            "Preço / licença": "Pago / código fechado",
            "Principal diferença": "App de chat local para aparelhos Apple; pago segundo sua ficha no diretório"
          }
        ],
        note: "Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas na página de cada app."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O AskBotty funciona offline?",
            a: "Segundo o desenvolvedor, depois que o modelo é baixado, o Botty responde no aparelho até no modo avião; as verificações do Premium precisam de acesso ocasional à internet."
          },
          {
            q: "Quanto custa o AskBotty Premium?",
            a: "O site indica US$ 4,99 por semana com 3 dias de teste para novos assinantes ou US$ 52 por ano, em preços dos EUA; a loja mostra a moeda local. Verificado em 1º de janeiro de 2027."
          },
          {
            q: "O AskBotty roda no iOS 17?",
            a: "A App Store indica iOS 17.0 como mínimo, mas segundo o site o Botty só consegue responder quando o aparelho usa iOS 18 ou posterior."
          },
          {
            q: "Quem faz o AskBotty?",
            a: "A Venus Cloud Ltd, registrada na Inglaterra e no País de Gales segundo a política de privacidade e os termos; o diretório mostra o Reino Unido como sede com base nisso."
          },
          {
            q: "Qual é a versão mais recente do AskBotty?",
            a: "A App Store lista a versão 3.0.0, atualizada em 7 de dezembro de 2026. Verificado em 1º de janeiro de 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Vale experimentar o AskBotty se você quer no iPhone ou iPad um pequeno modelo de chat local que, segundo o desenvolvedor, organiza sozinho suas conversas. Comece pelo plano grátis (3 mensagens por dia) e confira se o aparelho usa iOS 18. O modelo é pequeno e pode errar, e a política de privacidade descreve estatísticas de uso e relatórios de falhas do Google sem opção de desligar no app."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do AskBotty](https://ask-botty.com/) — requisitos, preços, modelo e limites, consultado em 1º de janeiro de 2027.",
          "[Página da App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254) — versão 3.0.0, compatibilidade, compras no app e rótulo de privacidade.",
          "[Política de privacidade do AskBotty](https://ask-botty.com/privacy.html) — responsável, fluxos de dados e retenção, atualizada em 25 de dezembro de 2026.",
          "[Termos do AskBotty](https://ask-botty.com/terms.html) — condições de assinatura, isenções e lei aplicável, atualizados em 25 de dezembro de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Locally AI](/pt/power-local-llm/locally-ai-review) — um app de chat local para iPhone, iPad e Mac.",
          "[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — um app de chat local de código aberto para celulares.",
          "[Análise do fullmoon](/pt/power-local-llm/fullmoon-review) — um app de chat local de código aberto para aparelhos Apple.",
          "[Análise do Private LLM](/pt/power-local-llm/private-llm-review) — um app de chat local pago para aparelhos Apple."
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
    theme: "Mobile & Edge LLMs",
    title: "مراجعة AskBotty: ذكاء محلي على iPhone يرتّب محادثاتك",
    seoTitle: "مراجعة AskBotty: ذكاء محلي على iPhone يرتّب محادثاتك",
    intro: "AskBotty تطبيق محادثة لأجهزة iPhone وiPad يقول مطوّره إنه يكتب كل إجابة بنموذج ذكاء اصطناعي محلي على الجهاز ولا يرسل الرسائل إلى أي خدمة ذكاء اصطناعي. وقد حُدّث الإصدار 3.0.0 في 7 ديسمبر 2026 بحسب [App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254).",
    metaDescription: "مراجعة AskBotty: نموذج ذكاء اصطناعي محلي على iPhone يصنّف كل محادثة بفئة ووسوم وملخص. 3 رسائل مجانية يوميًا، مع السعر ومتطلب iOS 18 وخطوات الإعداد.",
    twitterDescription: "مراجعة AskBotty: نموذج صغير على iPhone يرتّب كل محادثة بفئة ووسوم وملخص، بحسب المطوّر.",
    audience: "من يملك iPhone أو iPad ويريد معرفة ما يحتاجه AskBotty، وتكلفة الخطة المجانية وPremium، وما الذي يغادر الجهاز، وأي الادعاءات تركتها المصادر بلا تأكيد.",
    readTime: "قراءة في 6 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة AskBotty",
    targetKeywords: [
      "مراجعة askbotty",
      "تطبيق askbotty",
      "askbotty ذكاء اصطناعي خاص دون اتصال",
      "ask-botty.com",
      "askbotty premium السعر",
      "askbotty ios 18",
      "دردشة ذكاء اصطناعي دون اتصال iphone"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**يرتّب AskBotty محادثاتك نيابة عنك: بحسب [المطوّر](https://ask-botty.com/) يمنح نموذج يعمل على iPhone أو iPad كل محادثة فئة وثلاثة وسوم وملخصًا قصيرًا يمكنك البحث بها.** والنموذج نفسه يكتب الردود، ويعمل في وضع الطيران بعد تنزيله. تتيح الخطة المجانية 3 رسائل يوميًا، وتحتاج المحادثة إلى iOS 18.",
    quickAnswerTop: {
      ar: {
        question: "لماذا تجرّب AskBotty؟",
        answer: "لأنه يرتّب كل محادثة نيابة عنك: بحسب المطوّر يضيف النموذج المحلي على الجهاز فئة وثلاثة وسوم وملخصًا. ويجيب دون اتصال بعد تنزيل نحو 1 جيجابايت، مجانًا لثلاث رسائل يوميًا.",
        bullets: [
          "النموذج بحسب الموقع هو LFM3 1.7B من Liquid AI (نسخة MLX بدقة 4 بت، 991 ميجابايت).",
          "تحتاج المحادثة إلى iOS 18 أو iPadOS 18 أو macOS 15.",
          "يكلف Premium ‏4.99 دولارًا أسبوعيًا (تجربة 3 أيام للمشتركين الجدد) أو 52 دولارًا سنويًا.",
          "يتزامن السجل مع iCloud الخاص بك، وتذهب إحصاءات الاستخدام وتقارير الأعطال إلى Google بحسب سياسة الخصوصية."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت AskBotty",
        anchor: "before-you-install"
      },
      {
        label: "ما هو AskBotty؟",
        anchor: "what-is-askbotty"
      },
      {
        label: "كيف تحصل عليه",
        anchor: "get-it"
      },
      {
        label: "طريقة إعداد AskBotty",
        anchor: "setup"
      },
      {
        label: "ما تحتاجه",
        anchor: "requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أبرز الميزات",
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
            text: "AskBotty تطبيق دردشة يكتب الإجابات بنموذج ذكاء اصطناعي محلي صغير على iPhone أو iPad بعد تنزيل لمرة واحدة بحجم نحو 1 جيجابايت."
          },
          {
            type: "plain-terms",
            text: "تثبّت التطبيق وتنزّل النموذج مرة واحدة وتدردش بحد 3 رسائل يوميًا ما لم تدفع مقابل Premium؛ وبحسب المطوّر تُكتب الإجابات على الجهاز."
          }
        ],
        items: [
          "الميزة الأبرز: فئة وثلاثة وسوم وملخص لكل محادثة تُنشأ على الجهاز بحسب المطوّر.",
          "آخر تحديث: الإصدار 3.0.0 في 7 ديسمبر 2026 بحسب App Store.",
          "المتطلبات: يذكر App Store الحد الأدنى iOS 17.0، لكن بحسب الموقع تتطلب الدردشة iOS 18 أو iPadOS 18 أو macOS 15.",
          "السعر: مجاني بثلاث رسائل يوميًا؛ وبحسب الموقع يكلف Premium ‏4.99 دولارًا أسبوعيًا أو 52 دولارًا سنويًا.",
          "المطوّر: شركة Venus Cloud Ltd المسجلة في إنجلترا وويلز بحسب سياسة الخصوصية والشروط."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تجرّب PromptQuorum تطبيق AskBotty عمليًا. ما يُذكر عن السرعة وجودة الإجابات والخصوصية هو كلام المطوّر (الموقع وسياسة الخصوصية والشروط وصفحة المتجر، قُرئت في 1 يناير 2027)."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت AskBotty",
        content: "**بحسب موقعه وسياسة الخصوصية، يُثبَّت AskBotty على iOS 17 لكنه لا يدردش إلا على iOS 18 أو أحدث، ويحدّ الخطة المجانية بثلاث رسائل يوميًا، ويرسل إحصاءات الاستخدام وتقارير الأعطال إلى Google.**",
        items: [
          "ما لا تبرزه صفحة المتجر: بحسب [الموقع](https://ask-botty.com/) يُثبَّت التطبيق على iOS 17 لكن Botty لا يجيب حتى يُحدَّث الجهاز إلى iOS 18 أو أحدث، والخطة المجانية محدودة بثلاث رسائل يوميًا؛ وتعرض [صفحة App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254) سعر Premium ‏4.99 دولارًا للأسبوع و52.00 دولارًا للسنة.",
          "حدود معروفة: بحسب الموقع Botty نموذج صغير لا يتصفح الويب وقد يخطئ، وتتوقف الردود إذا بدّلت التطبيق أثناء إجابته. وعطّل الإصدار 3.0 الذاكرة بين المحادثات.",
          "تنبيه: تذكر [سياسة الخصوصية](https://ask-botty.com/privacy.html) أداتي Google Analytics for Firebase وFirebase Crashlytics، وتقول إن تقارير الأعطال لا يمكن إيقافها داخل التطبيق، وتصف فحص التحديث على خادم في Amazon Web Services بالولايات المتحدة يكشف عنوان IP الخاص بك.",
          "بدائل: [Locally AI](/ar/power-local-llm/locally-ai-review) أو [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) أو [fullmoon](/ar/power-local-llm/fullmoon-review)."
        ]
      },
      overview: {
        id: "what-is-askbotty",
        title: "ما هو AskBotty؟",
        content: [
          "**AskBotty تطبيق دردشة خاص، وبحسب الموقع يكتب مساعده Botty كل إجابة بنموذج ذكاء اصطناعي محلي على الجهاز ويعمل دون اتصال بعد تنزيل النموذج.** كما يُنشئ على الجهاز تصنيفًا وثلاث وسوم وملخصًا قصيرًا لكل محادثة ويتيح البحث بها.",
          "المطوّر هو Venus Cloud Ltd، وهي شركة مسجلة في إنجلترا وويلز بحسب [سياسة الخصوصية](https://ask-botty.com/privacy.html) و[الشروط](https://ask-botty.com/terms.html) اللتين تجعلان القانون الساري هناك أيضًا. الموقع هو [ask-botty.com](https://ask-botty.com/)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيف تحصل عليه",
        content: [
          "**يُثبَّت AskBotty من App Store؛ ولا تذكر المصادر نسخة لنظامي Windows أو Android.**"
        ],
        columns: [
          "الخيار",
          "كيف تحصل عليه"
        ],
        rows: [
          {
            "الخيار": "iPhone وiPad",
            "كيف تحصل عليه": "[صفحة App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254)، iOS 17.0 أو أحدث؛ والدردشة تتطلب iOS 18"
          },
          {
            "الخيار": "Mac",
            "كيف تحصل عليه": "الموقع: macOS 15؛ المتجر: غير موثّق لـ macOS"
          },
          {
            "الخيار": "الخطة المجانية",
            "كيف تحصل عليه": "0 دولار، 3 رسائل يوميًا بحسب الموقع"
          },
          {
            "الخيار": "Premium أسبوعيًا",
            "كيف تحصل عليه": "4.99 دولارًا أسبوعيًا، تجربة 3 أيام للجدد"
          },
          {
            "الخيار": "Premium سنويًا",
            "كيف تحصل عليه": "52 دولارًا سنويًا بحسب الموقع والمتجر"
          },
          {
            "الخيار": "الموقع",
            "كيف تحصل عليه": "[ask-botty.com](https://ask-botty.com/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيف تحصل عليه": "[ask-botty.com/privacy.html](https://ask-botty.com/privacy.html)"
          }
        ],
        note: "الإصدار الذي روجع: 3.0.0، وقد حُدّث في 7 ديسمبر 2026 بحسب صفحة App Store، وهو أحدث تحديث للمشروع عند الفحص. حجم التطبيق 35 ميجابايت والنموذج نحو 1 جيجابايت يُنزَّل منفصلًا. الأسعار أسعار الولايات المتحدة من الموقع وصفحة المتجر؛ ويعرض المتجر العملة المحلية."
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد AskBotty",
        content: [
          "**الخطوات تتبع [الموقع](https://ask-botty.com/).**"
        ],
        numberedItems: [
          "تأكد من أن الجهاز يعمل بنظام iOS 18 أو iPadOS 18 أو macOS 15 وفيه نحو 1.2 جيجابايت فارغة.",
          "ثبّت AskBotty من [App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254).",
          "ابدأ تنزيل النموذج من أي محادثة أو من الإعدادات، ويُنصح بشبكة Wi-Fi. أبقِ التطبيق مفتوحًا حتى يكتمل.",
          "ابدأ المحادثة. يمكن إيقاف وضع التفكير قبل الإجابة من الإعدادات."
        ]
      },
      requirements: {
        id: "requirements",
        title: "ما تحتاجه",
        content: [
          "**بحسب الموقع تتطلب الدردشة iOS 18 أو iPadOS 18 أو macOS 15 ونحو 1.2 جيجابايت من المساحة الحرة؛ ولا تذكر المصادر رقم ذاكرة.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "الحد الأدنى في App Store",
            "ما تقوله المصادر": "iOS وiPadOS 17.0، وmacOS 14.0 مع M1 أو أحدث"
          },
          {
            "البند": "المطلوب للدردشة",
            "ما تقوله المصادر": "iOS 18 أو iPadOS 18 أو macOS 15 بحسب الموقع"
          },
          {
            "البند": "التخزين",
            "ما تقوله المصادر": "تنزيل النموذج نحو 1 جيجابايت؛ ونحو 1.2 جيجابايت حرة"
          },
          {
            "البند": "الذاكرة",
            "ما تقوله المصادر": "لا رقم منشورًا"
          },
          {
            "البند": "الإنترنت",
            "ما تقوله المصادر": "لتنزيل النموذج؛ ودون اتصال بعد ذلك بحسب المطوّر"
          },
          {
            "البند": "النموذج",
            "ما تقوله المصادر": "LFM3 1.7B من Liquid AI، MLX بدقة 4 بت، 991 ميجابايت"
          }
        ],
        note: "يقول رأس صفحة المتجر «Designed for iPad. Not verified for macOS»، لذا يبقى ادعاء الموقع عن Mac غير مؤكد هنا."
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**يأتي AskBotty بنموذج محلي واحد، ولا تصف المصادر طريقة لإضافة نماذج أخرى.**"
        ],
        items: [
          "LFM3 1.7B من Liquid AI بـ1.7 مليار معامل، تنزيل بحجم 991 ميجابايت يعمل على إطار MLX من Apple.",
          "يذكر الموقع أن رخصة النموذج هي LFM Open License v1.0.",
          "دُرّب النموذج على 16 لغة منها الإنجليزية والصينية والإسبانية والفرنسية واليابانية والهندية."
        ]
      },
      features: {
        id: "key-features",
        title: "أبرز الميزات",
        content: [
          "**القائمة تتبع موقع المطوّر ونص صفحة المتجر.**"
        ],
        items: [
          "**دردشة على الجهاز.** يجيب Botty على الجهاز، مع وضع اختياري للتفكير قبل الإجابة يمكن إيقافه من الإعدادات.",
          "**محادثات منظمة.** تصنيف وثلاث وسوم وملخص لكل محادثة يُنشأ على الجهاز؛ ويشمل البحث هذه العناصر لا النص الكامل للرسائل.",
          "**مزامنة iCloud.** يُزامَن سجل الدردشة عبر iCloud الشخصي؛ ويقول المطوّر إنه لا يصل إلى تلك المساحة.",
          "**مساعدة في الكتابة.** يذكر نص المتجر الرسائل الإلكترونية والخطب وتوليد الأفكار والملخصات والتخطيط.",
          "**التحكم بالبيانات.** السحب لحذف محادثة، و«Clear All Data» لكل الأجهزة، و«Delete Downloaded Model» في الإعدادات.",
          "**اللغات.** بحسب الموقع دُرّب النموذج على 16 لغة؛ وقوائم التطبيق بالإنجليزية والصينية المبسطة والتقليدية."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "صياغة رسالة بريد أو خطاب.",
          "توليد أفكار أو تخطيط مهمة.",
          "تلخيص نص تلصقه.",
          "العثور على محادثة سابقة من فئتها أو وسومها أو ملخصها."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**تثبيته على iOS 17 وانتظار الردود.** يقول الموقع إن Botty لا يجيب قبل التحديث إلى iOS 18.",
          "**الانتقال إلى تطبيق آخر أثناء الإجابة.** يقول الموقع إن الرد يتوقف.",
          "**إغلاق التطبيق أثناء تنزيل النموذج.** أبقِه مفتوحًا حتى يكتمل.",
          "**معاملة الإجابات كحقائق مدققة.** النموذج صغير ولا يتصفح الويب وقد يخطئ.",
          "**حذف التطبيق لإنهاء Premium.** يتجدد الاشتراك حتى تلغيه من إعدادات App Store."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**بحسب الموقع لا يرسل AskBotty رسائلك إلى أي خدمة ذكاء اصطناعي ولا يحتفظ بالمحادثات على خوادمه؛ ويعمل النموذج على جهازك.** تُنشأ المحادثات والتصنيفات والوسوم والملخصات وتُخزَّن على الجهاز، وتُزامَن مع iCloud الخاص بك إذا كان iCloud مفعّلًا.",
          "تذكر [سياسة الخصوصية](https://ask-botty.com/privacy.html)، المحدّثة في 25 ديسمبر 2026، تدفقات أخرى: تنزيل النموذج من Hugging Face، وأحداث استخدام عبر Google Analytics for Firebase مع معرّف تثبيت عشوائي، وتقارير أعطال عبر Firebase Crashlytics لا يمكن إيقافها داخل التطبيق، وفحوص الاشتراك لدى Apple، وفحص التحديث على خادم في Amazon Web Services بالولايات المتحدة. وتُذكر مدة الاحتفاظ حتى 14 شهرًا لإحصاءات الاستخدام و90 يومًا لتقارير الأعطال. ويعرض ملصق App Store «بيانات غير مرتبطة بك» لبيانات الاستخدام والتشخيص."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**أصحاب iPhone وiPad بنظام iOS 18** ممن يريدون دردشة ذكاء اصطناعي محلي بسيطة لمهام قصيرة ويكفيهم 3 رسائل مجانية يوميًا.",
          "**من يفضلون تنزيلًا صغيرًا** بحجم نحو 1 جيجابايت بدل نماذج بعدة جيجابايت.",
          "**المستخدمون الذين يقبلون إحصاءات الاستخدام التي تديرها Google** كما تصفها سياسة الخصوصية."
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
            "التطبيق": "[Locally AI](/ar/power-local-llm/locally-ai-review)",
            "المنصات": "iPhone وiPad وMac",
            "السعر / الترخيص": "مجاني / مغلق المصدر",
            "الفرق الرئيسي": "يشغّل نماذج مفتوحة على أجهزة Apple عبر MLX"
          },
          {
            "التطبيق": "[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)",
            "المنصات": "iPhone وAndroid",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "تطبيق دردشة محلي مفتوح المصدر للهواتف"
          },
          {
            "التطبيق": "[fullmoon](/ar/power-local-llm/fullmoon-review)",
            "المنصات": "iPhone وiPad وMac",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "تطبيق دردشة محلي مفتوح المصدر لأجهزة Apple"
          },
          {
            "التطبيق": "[Private LLM](/ar/power-local-llm/private-llm-review)",
            "المنصات": "iPhone وiPad وMac",
            "السعر / الترخيص": "مدفوع / مغلق المصدر",
            "الفرق الرئيسي": "تطبيق دردشة محلي لأجهزة Apple؛ مدفوع بحسب مدخله في الدليل"
          }
        ],
        note: "تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات في صفحة كل تطبيق."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل AskBotty دون اتصال؟",
            a: "بحسب المطوّر يجيب Botty على الجهاز بعد تنزيل النموذج حتى في وضع الطيران؛ وتحتاج فحوص Premium إلى اتصال بالإنترنت من حين لآخر."
          },
          {
            q: "كم يكلف AskBotty Premium؟",
            a: "يذكر الموقع 4.99 دولارًا أسبوعيًا مع تجربة 3 أيام للمشتركين الجدد أو 52 دولارًا سنويًا بأسعار الولايات المتحدة؛ ويعرض المتجر العملة المحلية. روجع في 1 يناير 2027."
          },
          {
            q: "هل يعمل AskBotty على iOS 17؟",
            a: "يذكر App Store الحد الأدنى iOS 17.0، لكن بحسب الموقع لا يستطيع Botty الإجابة إلا إذا كان الجهاز يعمل بنظام iOS 18 أو أحدث."
          },
          {
            q: "من يصنع AskBotty؟",
            a: "شركة Venus Cloud Ltd المسجلة في إنجلترا وويلز بحسب سياسة الخصوصية والشروط؛ وعلى هذا الأساس يعرض الدليل المملكة المتحدة مقرًّا."
          },
          {
            q: "ما أحدث إصدار من AskBotty؟",
            a: "يعرض App Store الإصدار 3.0.0 المحدَّث في 7 ديسمبر 2026. روجع في 1 يناير 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يستحق AskBotty التجربة إن أردت على iPhone أو iPad نموذج محادثة محليًا صغيرًا ينظّم محادثاتك بنفسه بحسب المطوّر. ابدأ بالخطة المجانية (3 رسائل يوميًا) وتأكد من أن جهازك يعمل بنظام iOS 18. النموذج صغير وقد يخطئ، وتذكر سياسة الخصوصية إحصاءات استخدام وتقارير أعطال تُرسل إلى Google دون خيار لإيقافها داخل التطبيق."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع AskBotty](https://ask-botty.com/) — المتطلبات والأسعار والنموذج والحدود، روجع في 1 يناير 2027.",
          "[صفحة App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254) — الإصدار 3.0.0 والتوافق والمشتريات داخل التطبيق وملصق الخصوصية.",
          "[سياسة خصوصية AskBotty](https://ask-botty.com/privacy.html) — الجهة المشغّلة وتدفق البيانات والاحتفاظ، محدّثة في 25 ديسمبر 2026.",
          "[شروط AskBotty](https://ask-botty.com/terms.html) — شروط الاشتراك وإخلاءات المسؤولية والقانون الساري، محدّثة في 25 ديسمبر 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Locally AI](/ar/power-local-llm/locally-ai-review) — تطبيق دردشة محلي لأجهزة iPhone وiPad وMac.",
          "[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — تطبيق دردشة محلي مفتوح المصدر للهواتف.",
          "[مراجعة fullmoon](/ar/power-local-llm/fullmoon-review) — تطبيق دردشة محلي مفتوح المصدر لأجهزة Apple.",
          "[مراجعة Private LLM](/ar/power-local-llm/private-llm-review) — تطبيق دردشة محلي مدفوع لأجهزة Apple."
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
    theme: "Mobile & Edge LLMs",
    title: "AskBotty 评测：自动整理对话的手机本地 AI",
    seoTitle: "AskBotty 评测：自动整理对话的手机本地 AI",
    intro: "AskBotty 是 iPhone 和 iPad 聊天应用。开发者称，所有回答都由设备上的本地 AI 模型生成，消息不会发送给任何 AI 服务。据 [App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254)，3.0.0 版于 2026 年 12 月 7 日更新。",
    metaDescription: "AskBotty 评测：iPhone 上的本地 AI 模型为每段对话添加分类、标签和摘要。免费版每天 3 条消息，本文介绍 Premium 价格、iOS 18 要求、安装步骤和数据流向。",
    twitterDescription: "AskBotty 评测：据开发者介绍，iPhone 上的小型 AI 模型为每段对话加上分类、标签和摘要。",
    audience: "拥有iPhone或iPad，想了解AskBotty需要什么、免费版和Premium费用、哪些内容会离开设备，以及哪些说法来源未能证实的读者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "AskBotty 评测",
    targetKeywords: [
      "askbotty 评测",
      "askbotty 应用",
      "askbotty 私密 离线 ai",
      "ask-botty.com",
      "askbotty premium 价格",
      "askbotty ios 18",
      "离线 ai 聊天 iphone"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**AskBotty 会替你整理对话：据[开发者](https://ask-botty.com/)介绍，在 iPhone 或 iPad 上运行的模型为每段对话生成一个分类、三个标签和一段简短摘要，并可据此搜索。** 回答也由同一个端侧模型生成，下载完成后飞行模式下也能用。免费版每天 3 条消息，聊天需要 iOS 18。",
    quickAnswerTop: {
      zh: {
        question: "为什么值得试试 AskBotty？",
        answer: "它会自动整理每段对话：据开发者介绍，本地模型在设备上添加分类、三个标签和摘要。下载约 1 GB 后可离线回答，每天 3 条消息免费。",
        bullets: [
          "据官网，模型为 Liquid AI 的 LFM3 1.7B（4 位 MLX 版本，991 MB）。",
          "聊天需要 iOS 18、iPadOS 18 或 macOS 15。",
          "Premium 为每周 4.99 美元（新订阅用户可试用 3 天）或每年 52 美元。",
          "对话记录同步到你自己的 iCloud；隐私政策称使用统计和崩溃报告会发送给 Google。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装AskBotty之前",
        anchor: "before-you-install"
      },
      {
        label: "AskBotty是什么？",
        anchor: "what-is-askbotty"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何安装 AskBotty",
        anchor: "setup"
      },
      {
        label: "配置要求",
        anchor: "requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "主要功能",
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
            text: "AskBotty是一款聊天应用，一次性下载约1GB后，用iPhone或iPad上的小型本地AI模型生成回答。"
          },
          {
            type: "plain-terms",
            text: "你安装应用，一次性下载模型，除非付费订阅Premium，否则每天最多聊3条；据开发者称，回答在设备上生成。"
          }
        ],
        items: [
          "亮点：据开发者介绍，每段对话的分类、三个标签和摘要都在设备上生成。",
          "最近更新：据 App Store，2026 年 12 月 7 日发布 3.0.0 版。",
          "要求：App Store将最低系统列为iOS 17.0，但据官网聊天需要iOS 18、iPadOS 18或macOS 15。",
          "价格：免费版每天3条消息；据官网，Premium每周$4.99或每年$52。",
          "开发者：Venus Cloud Ltd，据隐私政策和条款在英格兰和威尔士注册。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 AskBotty 做过上手实测。关于速度、回答质量和隐私的说法均来自开发者（官网、隐私政策、条款和商店页面，2027 年 1 月 1 日查阅）。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装AskBotty之前",
        content: "**据其官网和隐私政策，AskBotty可以安装在iOS 17上，但只有iOS 18或更高版本才能聊天；免费版限每天3条消息，并会把使用统计和崩溃报告发给Google。**",
        items: [
          "商店页面没有突出的信息：据[官网](https://ask-botty.com/)，应用可安装在iOS 17上，但设备更新到iOS 18或更高版本之前Botty无法回答，免费版限每天3条消息；[App Store页面](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254)显示Premium一周$4.99、一年$52.00。",
          "已知限制：据官网，Botty是小模型，不能联网浏览，可能出错，回答过程中切换应用会使回复中断。3.0版关闭了跨聊天记忆。",
          "注意：[隐私政策](https://ask-botty.com/privacy.html)提到Google Analytics for Firebase和Firebase Crashlytics，称崩溃报告在应用内无法关闭，并描述了向美国Amazon Web Services服务器检查更新的过程，会暴露你的IP地址。",
          "替代选择：[Locally AI](/zh/power-local-llm/locally-ai-review)、[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)或[fullmoon](/zh/power-local-llm/fullmoon-review)。"
        ]
      },
      overview: {
        id: "what-is-askbotty",
        title: "AskBotty是什么？",
        content: [
          "**AskBotty是一款私密聊天应用，据官网，其助手Botty用设备上的本地AI模型生成每个回答，模型下载后可离线使用。** 它还会在设备上为每个聊天生成一个分类、三个标签和一段简短摘要，并支持按这些内容搜索。",
          "开发者是Venus Cloud Ltd，据其[隐私政策](https://ask-botty.com/privacy.html)和[条款](https://ask-botty.com/terms.html)，是在英格兰和威尔士注册的公司，适用法律也是当地法律。网站为[ask-botty.com](https://ask-botty.com/)。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**AskBotty通过App Store安装；来源没有提到Windows或Android版本。**"
        ],
        columns: [
          "选项",
          "获取方式"
        ],
        rows: [
          {
            "选项": "iPhone和iPad",
            "获取方式": "[App Store页面](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254)，iOS 17.0或更高；聊天需要iOS 18"
          },
          {
            "选项": "Mac",
            "获取方式": "官网称macOS 15；商店称未针对macOS验证"
          },
          {
            "选项": "免费版",
            "获取方式": "$0，每天3条消息（据官网）"
          },
          {
            "选项": "Premium（周）",
            "获取方式": "每周$4.99，新订阅者有3天试用"
          },
          {
            "选项": "Premium（年）",
            "获取方式": "每年$52（据官网和商店页面）"
          },
          {
            "选项": "官网",
            "获取方式": "[ask-botty.com](https://ask-botty.com/)"
          },
          {
            "选项": "隐私政策",
            "获取方式": "[ask-botty.com/privacy.html](https://ask-botty.com/privacy.html)"
          }
        ],
        note: "评测版本：3.0.0，据App Store页面于2026年12月7日更新，是核对时的最新上游更新。应用35MB，模型约1GB，另行下载。价格为官网和商店页面的美国价格；商店显示本地货币。"
      },
      setup: {
        id: "setup",
        title: "如何安装 AskBotty",
        content: [
          "**步骤依据[官网](https://ask-botty.com/)。**"
        ],
        numberedItems: [
          "确认设备运行 iOS 18、iPadOS 18 或 macOS 15，并有约 1.2 GB 可用空间。",
          "从 [App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254) 安装 AskBotty。",
          "在任意对话或设置中开始下载模型，建议使用 Wi-Fi。下载完成前保持应用打开。",
          "开始聊天。回答前思考模式可在设置中关闭。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "配置要求",
        content: [
          "**据官网，聊天需要iOS 18、iPadOS 18或macOS 15以及约1.2GB可用空间；来源没有给出内存数字。**"
        ],
        columns: [
          "项目",
          "来源的说法"
        ],
        rows: [
          {
            "项目": "App Store最低要求",
            "来源的说法": "iOS和iPadOS 17.0，macOS 14.0及M1或更新芯片"
          },
          {
            "项目": "聊天所需",
            "来源的说法": "iOS 18、iPadOS 18或macOS 15（据官网）"
          },
          {
            "项目": "存储",
            "来源的说法": "模型约1GB；约需1.2GB可用空间"
          },
          {
            "项目": "内存",
            "来源的说法": "未公布数字"
          },
          {
            "项目": "联网",
            "来源的说法": "下载模型时需要；之后据开发者称可离线"
          },
          {
            "项目": "模型",
            "来源的说法": "Liquid AI的LFM3 1.7B，4位MLX，991MB"
          }
        ],
        note: "商店页眉写着“Designed for iPad. Not verified for macOS”，因此官网关于Mac的说法在这里无法确认。"
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**AskBotty 自带一个本地模型；资料中没有添加其他模型的方法。**"
        ],
        items: [
          "Liquid AI 的 LFM3 1.7B，17 亿参数，下载 991 MB，运行于 Apple 的 MLX 框架。",
          "官网标明模型许可为 LFM Open License v1.0。",
          "模型用 16 种语言训练，包括英语、中文、西班牙语、法语、日语和印地语。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**以下内容依据开发者官网和商店说明。**"
        ],
        items: [
          "**设备端聊天。** Botty在设备上回答，另有可选的“先思考再回答”模式，可在设置中关闭。",
          "**整理聊天。** 每个聊天在设备上生成一个分类、三个标签和一段摘要；搜索针对这些内容，而不是完整消息文本。",
          "**iCloud同步。** 聊天记录通过你个人的iCloud同步；开发者称无法访问该空间。",
          "**写作帮助。** 商店文字列出了邮件、演讲、头脑风暴、摘要和计划。",
          "**数据控制。** 滑动删除聊天，在设置中“Clear All Data”清除所有设备的数据，“Delete Downloaded Model”删除模型。",
          "**语言。** 据官网，模型用16种语言训练；应用菜单为英语、简体中文和繁体中文。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "起草邮件或演讲稿。",
          "头脑风暴或规划任务。",
          "总结粘贴的文字。",
          "按分类、标签或摘要找回以前的对话。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**装在 iOS 17 上就期待回答。**官网称需升级到 iOS 18 才能回答。",
          "**回答过程中切换应用。**官网称回答会中断。",
          "**下载模型时关闭应用。**请保持打开直到完成。",
          "**把回答当作已核实的事实。**这是无法上网的小模型，可能出错。",
          "**以为删除应用就能结束 Premium。**订阅会自动续费，需在 App Store 设置中取消。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**据官网，AskBotty从不把你的消息发给AI服务，也不在其服务器上保存对话；模型在你的设备上运行。** 聊天、分类、标签和摘要在设备上生成和存储，开启iCloud时同步到你的私人iCloud。",
          "2026年12月25日更新的[隐私政策](https://ask-botty.com/privacy.html)还列出了其他数据流：从Hugging Face下载模型、通过Google Analytics for Firebase发送带随机安装ID的使用事件、通过Firebase Crashlytics发送无法在应用内关闭的崩溃报告、向Apple核对订阅，以及向美国Amazon Web Services服务器检查更新。保留期限为使用统计最长14个月、崩溃报告90天。App Store标签对使用数据和诊断显示“未关联到你的数据”。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合哪些人",
        items: [
          "**使用iOS 18的iPhone和iPad用户**，想要简单的本地AI聊天来做短任务，能接受每天3条免费消息。",
          "**偏好较小下载量的人**，希望模型约1GB而不是数GB。",
          "**能接受由Google运营的使用统计的用户**，如隐私政策所述。"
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
            "应用": "[Locally AI](/zh/power-local-llm/locally-ai-review)",
            "平台": "iPhone、iPad、Mac",
            "价格／许可证": "免费／闭源",
            "主要区别": "通过MLX在Apple设备上运行开源模型"
          },
          {
            "应用": "[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)",
            "平台": "iPhone、Android",
            "价格／许可证": "免费／MIT",
            "主要区别": "面向手机的开源本地聊天应用"
          },
          {
            "应用": "[fullmoon](/zh/power-local-llm/fullmoon-review)",
            "平台": "iPhone、iPad、Mac",
            "价格／许可证": "免费／MIT",
            "主要区别": "面向Apple设备的开源本地聊天应用"
          },
          {
            "应用": "[Private LLM](/zh/power-local-llm/private-llm-review)",
            "平台": "iPhone、iPad、Mac",
            "价格／许可证": "付费／闭源",
            "主要区别": "面向Apple设备的本地聊天应用；据目录条目为付费"
          }
        ],
        note: "竞品信息变化频繁；请在各应用自己的页面确认价格、许可证和平台。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "AskBotty可以离线使用吗？",
            a: "据开发者称，下载模型后，Botty在设备上回答，飞行模式下也可以；Premium校验需要偶尔联网。"
          },
          {
            q: "AskBotty Premium多少钱？",
            a: "官网列出每周$4.99（新订阅者有3天试用）或每年$52，均为美国价格；商店显示本地货币。核对于2027 年 1 月 1 日。"
          },
          {
            q: "AskBotty能在iOS 17上运行吗？",
            a: "App Store将最低系统列为iOS 17.0，但据官网，设备运行iOS 18或更高版本后Botty才能回答。"
          },
          {
            q: "AskBotty是谁做的？",
            a: "Venus Cloud Ltd，据隐私政策和条款在英格兰和威尔士注册；目录据此显示英国为总部。"
          },
          {
            q: "AskBotty的最新版本是多少？",
            a: "App Store列出的是2026年12月7日更新的3.0.0版。核对于2027 年 1 月 1 日。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果你想在 iPhone 或 iPad 上用一个小型本地聊天模型，并像开发者所说的那样自动整理对话，AskBotty 值得一试。先用免费版（每天 3 条消息），并确认设备为 iOS 18。模型较小，可能出错；隐私政策还说明使用统计和崩溃报告会发给 Google，应用内无法关闭。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[AskBotty官网](https://ask-botty.com/) — 要求、价格、模型和限制，核对于2027 年 1 月 1 日。",
          "[App Store页面](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254) — 3.0.0版、兼容性、内购和隐私标签。",
          "[AskBotty隐私政策](https://ask-botty.com/privacy.html) — 运营者、数据流向和保留期限，2026年12月25日更新。",
          "[AskBotty条款](https://ask-botty.com/terms.html) — 订阅条款、免责声明和适用法律，2026年12月25日更新。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Locally AI评测](/zh/power-local-llm/locally-ai-review) — 面向iPhone、iPad和Mac的本地聊天应用。",
          "[PocketPal AI评测](/zh/power-local-llm/pocketpal-ai-review) — 面向手机的开源本地聊天应用。",
          "[fullmoon评测](/zh/power-local-llm/fullmoon-review) — 面向Apple设备的开源本地聊天应用。",
          "[Private LLM评测](/zh/power-local-llm/private-llm-review) — 面向Apple设备的付费本地聊天应用。"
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
    theme: "Mobile & Edge LLMs",
    title: "AskBotty Review: 대화를 자동 정리하는 iPhone AI",
    seoTitle: "AskBotty Review: 대화를 자동 정리하는 iPhone AI",
    intro: "AskBotty는 iPhone과 iPad용 채팅 앱입니다. 개발사에 따르면 모든 답변을 기기의 로컬 AI 모델이 작성하고 메시지를 AI 서비스로 보내지 않습니다. [App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254)에 따르면 3.0.0 버전은 2026년 12월 7일에 업데이트되었습니다.",
    metaDescription: "AskBotty 리뷰: iPhone의 로컬 AI가 대화마다 분류, 태그, 요약을 붙여 정리합니다. 무료는 하루 3개 메시지이며 Premium 가격, iOS 18 조건, 설치 단계를 담았습니다.",
    twitterDescription: "AskBotty 리뷰: 개발사에 따르면 iPhone의 소형 AI 모델이 대화마다 분류, 태그, 요약을 붙입니다.",
    audience: "iPhone이나 iPad에서 AskBotty를 고려하며 필요한 환경, 무료 플랜과 Premium 요금, 기기 밖으로 나가는 정보, 출처가 확인하지 못한 주장을 알고 싶은 분.",
    readTime: "읽는 시간 약 6분",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "AskBotty 리뷰",
    targetKeywords: [
      "askbotty 리뷰",
      "askbotty 앱",
      "askbotty 프라이빗 오프라인 ai",
      "ask-botty.com",
      "askbotty premium 가격",
      "askbotty ios 18",
      "오프라인 ai 채팅 아이폰"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**AskBotty는 대화를 알아서 정리합니다. [개발사](https://ask-botty.com/)에 따르면 iPhone이나 iPad에서 실행되는 모델이 대화마다 분류 하나, 태그 세 개, 짧은 요약을 붙이며 이를 검색에 쓸 수 있습니다.** 답변도 같은 기기 내 모델이 작성하고, 내려받은 뒤에는 비행기 모드에서도 됩니다. 무료는 하루 3개 메시지이며 채팅에는 iOS 18이 필요합니다.",
    quickAnswerTop: {
      ko: {
        question: "AskBotty를 써 볼 이유는 무엇입니까?",
        answer: "대화를 알아서 정리해 주기 때문입니다. 개발사에 따르면 로컬 모델이 기기에서 분류, 태그 세 개, 요약을 붙입니다. 약 1GB를 내려받으면 오프라인으로 답하며 하루 3개 메시지까지 무료입니다.",
        bullets: [
          "웹사이트에 따르면 모델은 Liquid AI의 LFM3 1.7B(4비트 MLX 버전, 991MB)입니다.",
          "채팅에는 iOS 18, iPadOS 18 또는 macOS 15가 필요합니다.",
          "Premium은 주 4.99달러(신규 구독자 3일 체험) 또는 연 52달러입니다.",
          "대화 기록은 내 iCloud에 동기화되며, 개인정보 처리방침에 따르면 사용 통계와 충돌 보고서는 Google로 전송됩니다."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "AskBotty를 설치하기 전에",
        anchor: "before-you-install"
      },
      {
        label: "AskBotty란?",
        anchor: "what-is-askbotty"
      },
      {
        label: "입수 방법",
        anchor: "get-it"
      },
      {
        label: "AskBotty 설치 방법",
        anchor: "setup"
      },
      {
        label: "필요한 사양",
        anchor: "requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예",
        anchor: "usage"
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
            text: "AskBotty는 약 1GB를 한 번 내려받은 뒤 iPhone이나 iPad의 작은 로컬 AI 모델로 답변을 작성하는 채팅 앱입니다."
          },
          {
            type: "plain-terms",
            text: "앱을 설치하고 모델을 한 번 내려받은 뒤 Premium을 결제하지 않으면 하루 3건 제한으로 채팅합니다. 개발사에 따르면 답변은 기기에서 작성됩니다."
          }
        ],
        items: [
          "강점: 개발사에 따르면 대화마다 분류, 태그 세 개, 요약을 기기에서 생성합니다.",
          "최근 업데이트: App Store 기준 3.0.0 버전, 2026년 12월 7일.",
          "요건: App Store는 최소 iOS 17.0으로 표시하지만 공식 웹사이트에 따르면 채팅에는 iOS 18, iPadOS 18 또는 macOS 15가 필요합니다.",
          "요금: 무료는 하루 3건, 공식 웹사이트에 따르면 Premium은 주 $4.99 또는 연 $52입니다.",
          "개발사: Venus Cloud Ltd. 개인정보 처리방침과 약관에 따르면 잉글랜드와 웨일스에 등록된 회사입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 AskBotty를 직접 테스트하지 않았습니다. 속도, 답변 품질, 개인정보에 관한 내용은 개발사의 설명입니다(웹사이트, 개인정보 처리방침, 약관, 스토어 페이지를 2027년 1월 1일 확인)."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "AskBotty를 설치하기 전에",
        content: "**공식 사이트와 개인정보 처리방침에 따르면 AskBotty는 iOS 17에도 설치되지만 채팅은 iOS 18 이상에서만 되고, 무료 플랜은 하루 3건으로 제한되며, 사용 통계와 충돌 보고서가 Google로 전송됩니다.**",
        items: [
          "스토어 페이지가 앞세우지 않는 점: [공식 웹사이트](https://ask-botty.com/)에 따르면 앱은 iOS 17에도 설치되지만 iOS 18 이상으로 업데이트하기 전에는 Botty가 답하지 못하며, 무료 플랜은 하루 3건으로 제한됩니다. [App Store 페이지](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254)에는 Premium이 1주 $4.99, 1년 $52.00로 표시됩니다.",
          "알려진 한계: 공식 웹사이트에 따르면 Botty는 웹을 검색하지 않는 작은 모델이라 틀릴 수 있고, 답하는 동안 다른 앱으로 전환하면 응답이 멈춥니다. 버전 3.0에서 대화 간 메모리가 꺼졌습니다.",
          "주의할 점: [개인정보 처리방침](https://ask-botty.com/privacy.html)은 Google Analytics for Firebase와 Firebase Crashlytics를 언급하고, 충돌 보고서는 앱 안에서 끌 수 없다고 하며, 미국 Amazon Web Services 서버에 업데이트를 확인하면 IP 주소가 드러난다고 설명합니다.",
          "대안: [Locally AI](/ko/power-local-llm/locally-ai-review), [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review), [fullmoon](/ko/power-local-llm/fullmoon-review)."
        ]
      },
      overview: {
        id: "what-is-askbotty",
        title: "AskBotty란?",
        content: [
          "**AskBotty는 프라이빗 채팅 앱으로, 공식 웹사이트에 따르면 도우미 Botty가 모든 답변을 기기 안의 로컬 AI 모델로 작성하며 모델을 내려받은 뒤에는 오프라인에서 작동합니다.** 또한 채팅마다 카테고리, 태그 3개, 짧은 요약을 기기에서 만들어 이를 기준으로 검색할 수 있습니다.",
          "개발사는 Venus Cloud Ltd로, [개인정보 처리방침](https://ask-botty.com/privacy.html)과 [약관](https://ask-botty.com/terms.html)에 따르면 잉글랜드와 웨일스에 등록된 회사이며 준거법도 그곳의 법입니다. 사이트는 [ask-botty.com](https://ask-botty.com/)입니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "입수 방법",
        content: [
          "**AskBotty는 App Store에서 설치하며 출처에는 Windows나 Android 버전이 나오지 않습니다.**"
        ],
        columns: [
          "옵션",
          "입수 방법"
        ],
        rows: [
          {
            "옵션": "iPhone과 iPad",
            "입수 방법": "[App Store 페이지](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254), iOS 17.0 이상. 채팅은 iOS 18 필요"
          },
          {
            "옵션": "Mac",
            "입수 방법": "사이트는 macOS 15, 스토어는 macOS 미검증"
          },
          {
            "옵션": "무료 플랜",
            "입수 방법": "$0, 하루 3건(공식 웹사이트)"
          },
          {
            "옵션": "Premium(주간)",
            "입수 방법": "주 $4.99, 신규 3일 체험"
          },
          {
            "옵션": "Premium(연간)",
            "입수 방법": "연 $52(웹사이트와 스토어 페이지)"
          },
          {
            "옵션": "웹사이트",
            "입수 방법": "[ask-botty.com](https://ask-botty.com/)"
          },
          {
            "옵션": "개인정보 처리방침",
            "입수 방법": "[ask-botty.com/privacy.html](https://ask-botty.com/privacy.html)"
          }
        ],
        note: "확인한 버전: 3.0.0.App Store 페이지에 따르면 2026년 12월 7일에 업데이트되었으며 확인 시점의 최신 업스트림 업데이트입니다.앱은 35MB, 모델은 약 1GB로 따로 내려받습니다.요금은 웹사이트와 스토어 페이지의 미국 가격이며 스토어는 현지 통화로 표시합니다.가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      setup: {
        id: "setup",
        title: "AskBotty 설치 방법",
        content: [
          "**단계는 [웹사이트](https://ask-botty.com/)를 따릅니다.**"
        ],
        numberedItems: [
          "기기가 iOS 18, iPadOS 18 또는 macOS 15이고 약 1.2GB의 여유 공간이 있는지 확인합니다.",
          "[App Store](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254)에서 AskBotty를 설치합니다.",
          "대화 화면이나 설정에서 모델 내려받기를 시작합니다. Wi-Fi를 권장하며 끝날 때까지 앱을 열어 둡니다.",
          "대화를 시작합니다. 답변 전 생각 모드는 설정에서 끌 수 있습니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "필요한 사양",
        content: [
          "**공식 웹사이트에 따르면 채팅에는 iOS 18, iPadOS 18 또는 macOS 15와 약 1.2GB의 여유 공간이 필요하며, 출처에는 RAM 수치가 없습니다.**"
        ],
        columns: [
          "항목",
          "출처의 설명"
        ],
        rows: [
          {
            "항목": "App Store 최소 요건",
            "출처의 설명": "iOS·iPadOS 17.0, macOS 14.0과 M1 이상"
          },
          {
            "항목": "채팅에 필요",
            "출처의 설명": "iOS 18, iPadOS 18 또는 macOS 15(웹사이트)"
          },
          {
            "항목": "저장 공간",
            "출처의 설명": "모델 약 1GB, 여유 약 1.2GB"
          },
          {
            "항목": "메모리",
            "출처의 설명": "수치 비공개"
          },
          {
            "항목": "인터넷",
            "출처의 설명": "모델 다운로드에 필요. 이후 개발사에 따르면 오프라인"
          },
          {
            "항목": "모델",
            "출처의 설명": "Liquid AI의 LFM3 1.7B, 4비트 MLX, 991MB"
          }
        ],
        note: "스토어 머리글에는 “Designed for iPad. Not verified for macOS”라고 되어 있어, 웹사이트의 Mac 지원 주장은 여기서 확인되지 않았습니다."
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**AskBotty에는 로컬 모델 하나가 포함되며, 다른 모델을 추가하는 방법은 자료에 없습니다.**"
        ],
        items: [
          "Liquid AI의 LFM3 1.7B(17억 파라미터), 991MB 다운로드, Apple의 MLX 프레임워크에서 실행.",
          "웹사이트는 모델 라이선스를 LFM Open License v1.0으로 밝힙니다.",
          "영어, 중국어, 스페인어, 프랑스어, 일본어, 힌디어를 포함한 16개 언어로 학습되었습니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**목록은 개발사의 웹사이트와 스토어 설명을 따릅니다.**"
        ],
        items: [
          "**기기 내 채팅.** Botty는 기기에서 답하며, 답하기 전에 생각하는 선택 모드는 설정에서 끌 수 있습니다.",
          "**정리된 채팅.** 채팅마다 카테고리, 태그 3개, 요약을 기기에서 만들며, 검색은 전체 메시지 텍스트가 아니라 이것들을 대상으로 합니다.",
          "**iCloud 동기화.** 채팅 기록은 개인 iCloud를 통해 동기화되며 개발사는 그 공간에 접근할 수 없다고 합니다.",
          "**글쓰기 도움.** 스토어 설명에는 이메일, 연설문, 아이디어 구상, 요약, 계획 짜기가 나옵니다.",
          "**데이터 관리.** 밀어서 채팅 삭제, 설정에서 모든 기기의 데이터를 지우는 “Clear All Data”와 모델을 지우는 “Delete Downloaded Model”.",
          "**언어.** 공식 웹사이트에 따르면 모델은 16개 언어로 학습되었고, 앱 메뉴는 영어, 중국어 간체, 중국어 번체입니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        items: [
          "이메일이나 연설문 초안 작성.",
          "아이디어 정리나 작업 계획.",
          "붙여 넣은 글 요약.",
          "분류, 태그, 요약으로 이전 대화 찾기."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**iOS 17에 설치하고 답변을 기대.** 웹사이트에 따르면 iOS 18로 업데이트해야 답할 수 있습니다.",
          "**답변 중에 다른 앱으로 전환.** 웹사이트에 따르면 답변이 멈춥니다.",
          "**모델을 내려받는 중에 앱을 닫기.** 끝날 때까지 열어 두십시오.",
          "**답변을 검증된 사실로 여기기.** 웹 검색이 없는 소형 모델이라 틀릴 수 있습니다.",
          "**앱을 지우면 Premium이 끝난다고 생각하기.** App Store 설정에서 해지할 때까지 자동 갱신됩니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보 보호",
        content: [
          "**공식 웹사이트에 따르면 AskBotty는 메시지를 AI 서비스로 보내지 않고 대화를 자사 서버에 보관하지 않으며, 모델은 기기에서 실행됩니다.** 채팅, 카테고리, 태그, 요약은 기기에서 만들어 저장되고, iCloud가 켜져 있으면 개인 iCloud에 동기화됩니다.",
          "2026년 12월 25일에 갱신된 [개인정보 처리방침](https://ask-botty.com/privacy.html)은 다른 데이터 흐름도 언급합니다. Hugging Face에서의 모델 다운로드, 무작위 설치 ID가 붙는 Google Analytics for Firebase 사용 이벤트, 앱 안에서 끌 수 없는 Firebase Crashlytics 충돌 보고서, Apple에서의 구독 확인, 미국 Amazon Web Services 서버로의 업데이트 확인입니다. 보관 기간은 사용 통계 최대 14개월, 충돌 보고서 90일로 안내됩니다. App Store 라벨은 사용 데이터와 진단에 대해 “사용자와 연결되지 않은 데이터”로 표시합니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합합니다",
        items: [
          "**iOS 18을 쓰는 iPhone과 iPad 사용자**로, 짧은 작업용의 간단한 로컬 AI 채팅을 원하고 하루 무료 3건으로 충분한 분.",
          "**작은 다운로드를 선호하는 분**으로, 수 GB 모델보다 약 1GB 모델이 나은 분.",
          "**Google이 운영하는 사용 통계를 받아들일 수 있는 분**(개인정보 처리방침에 설명된 대로)."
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
            "앱": "[Locally AI](/ko/power-local-llm/locally-ai-review)",
            "플랫폼": "iPhone, iPad, Mac",
            "가격 / 라이선스": "무료 / 비공개 소스",
            "주요 차이": "MLX로 Apple 기기에서 오픈 모델 실행"
          },
          {
            "앱": "[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)",
            "플랫폼": "iPhone, Android",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "스마트폰용 오픈소스 로컬 채팅 앱"
          },
          {
            "앱": "[fullmoon](/ko/power-local-llm/fullmoon-review)",
            "플랫폼": "iPhone, iPad, Mac",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "Apple 기기용 오픈소스 로컬 채팅 앱"
          },
          {
            "앱": "[Private LLM](/ko/power-local-llm/private-llm-review)",
            "플랫폼": "iPhone, iPad, Mac",
            "가격 / 라이선스": "유료 / 비공개 소스",
            "주요 차이": "Apple 기기용 로컬 채팅 앱. 디렉터리 항목 기준 유료"
          }
        ],
        note: "경쟁 앱 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱의 페이지에서 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "AskBotty는 오프라인에서 작동하나요?",
            a: "개발사에 따르면 모델을 내려받은 뒤에는 비행기 모드에서도 Botty가 기기에서 답합니다.Premium 확인에는 가끔 인터넷 접속이 필요합니다."
          },
          {
            q: "AskBotty Premium 요금은 얼마인가요?",
            a: "공식 웹사이트에는 주 $4.99(신규 구독자 3일 체험) 또는 연 $52로 나와 있으며 모두 미국 가격입니다. 스토어는 현지 통화로 표시합니다. 2027년 1월 1일에 확인했습니다."
          },
          {
            q: "AskBotty는 iOS 17에서 실행되나요?",
            a: "App Store는 최소 iOS 17.0으로 표시하지만, 공식 웹사이트에 따르면 기기가 iOS 18 이상이어야 Botty가 답할 수 있습니다."
          },
          {
            q: "AskBotty는 누가 만드나요?",
            a: "개인정보 처리방침과 약관에 따르면 잉글랜드와 웨일스에 등록된 Venus Cloud Ltd이며, 이를 근거로 디렉터리는 영국을 본사로 표시합니다."
          },
          {
            q: "AskBotty의 최신 버전은 무엇인가요?",
            a: "App Store에는 2026년 12월 7일에 업데이트된 버전 3.0.0이 올라와 있습니다. 2027년 1월 1일에 확인했습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "대화를 스스로 정리해 주는 작은 로컬 채팅 모델을 iPhone이나 iPad에서 원한다면 AskBotty를 써 볼 만합니다(정리 기능은 개발사 설명). 먼저 무료 플랜(하루 3개 메시지)으로 시작하고 기기가 iOS 18인지 확인하십시오. 모델이 작아 틀릴 수 있고, 개인정보 처리방침에 따르면 Google 사용 통계와 충돌 보고서를 앱에서 끌 수 없습니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[AskBotty 웹사이트](https://ask-botty.com/) — 요건, 요금, 모델, 한계. 2027년 1월 1일 확인.",
          "[App Store 페이지](https://apps.apple.com/us/app/askbotty-private-offline-ai/id6736393254) — 버전 3.0.0, 호환성, 인앱 결제, 개인정보 라벨.",
          "[AskBotty 개인정보 처리방침](https://ask-botty.com/privacy.html) — 운영자, 데이터 흐름, 보관 기간. 2026년 12월 25일 갱신.",
          "[AskBotty 약관](https://ask-botty.com/terms.html) — 구독 조건, 면책, 준거법. 2026년 12월 25일 갱신."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Locally AI 리뷰](/ko/power-local-llm/locally-ai-review) — iPhone, iPad, Mac용 로컬 채팅 앱.",
          "[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — 스마트폰용 오픈소스 로컬 채팅 앱.",
          "[fullmoon 리뷰](/ko/power-local-llm/fullmoon-review) — Apple 기기용 오픈소스 로컬 채팅 앱.",
          "[Private LLM 리뷰](/ko/power-local-llm/private-llm-review) — Apple 기기용 유료 로컬 채팅 앱."
        ]
      }
    }
  }
}
