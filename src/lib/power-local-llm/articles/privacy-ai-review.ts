// Privacy AI Review: iPhone, iPad and Mac chat app for downloaded open models; one model free, the rest paid unlocks (FeatureAppPost)
// Slug: privacy-ai-review
// Companion to: locally-ai-review, pocket-ai-review, private-mind-review, kernelai-review
// Sources (all read 2026-12-26, no hands-on testing): App Store listing id6526463185 and the iTunes lookup API (version 4.2.6, currentVersionReleaseDate 2026-10-12, free with in-app purchases,
// iOS/iPadOS 17.0+, macOS 14.0+ on Apple M1 or later), privacyai.app (home, pricing, FAQ, about, terms, privacy policy last updated 17/08/2024; robots.txt allows these pages).
// Operator is an individual developer; neither the privacy policy nor the terms state a company country (terms only name Bolivian governing law, which does not count): no HQ flag.
// Currency: website prices are USD only; de/es/ja/pt/ko cite the local App Store price of PRO Monthly-Access (read 2026-12-26) and carry the canonical fallback note; fr carries the fallback note.
// geo-translation: APPLIED (8 locales). ja local example: Japan App Store price (¥140, PRO Monthly-Access); ko local example: Korea App Store price (￦3,300, PRO Monthly-Access).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://privacyai.app",
    nugget: {
      angle: "tunable offline chat",
      fact: "The website says the system prompt, sampling temperature and top-p can be set for downloaded open models on iPhone, iPad and Mac, and the app shows only models the device can run.",
      sourceUrl: "https://privacyai.app/",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-26",
    dateModified: "2026-12-26",
    next_refresh_due: "2027-06-26",
    theme: "Mobile & Edge LLMs",
    title: "Privacy AI Review: Offline Chat With Your Own Settings",
    seoTitle: "Privacy AI Review: Offline Chat With Your Own Settings",
    intro: "Privacy AI is a chat app for iPhone, iPad and Mac that, per its maker, runs downloaded open models on the device and works without an internet connection once a model is there. Version 4.2.6 is dated 12 October 2026 per the [App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185).",
    metaDescription: "Privacy AI review: offline chat on iPhone, iPad and Mac with adjustable temperature, top-p and system prompt. One model included; prices and setup.",
    twitterDescription: "Privacy AI review: offline chat with open models on iPhone, iPad and Mac, with your own temperature, top-p and system prompt.",
    audience: "iPhone, iPad and Mac owners who want to know what Privacy AI includes for free, what the other models cost, what leaves the device, and which claims the sources leave unconfirmed.",
    readTime: "7 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Privacy AI review",
    targetKeywords: [
      "privacy ai review",
      "privacy ai app",
      "privacy ai offline chat bot",
      "privacy ai iphone",
      "privacy ai mac",
      "privacy ai pro subscription",
      "privacy ai founders purchase"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**Privacy AI lets you tune an offline chat model yourself: per the [website](https://privacyai.app), you can set the system prompt, sampling temperature and top-p on iPhone, iPad or Mac.** The app shows only models your device can run. One model is included; the others need a subscription or a one-time purchase.",
    quickAnswerTop: {
      en: {
        question: "Is Privacy AI free?",
        answer: "The download is free and includes one model, per the maker; other models need a PRO subscription or a one-time purchase. Its strength is control: you can set the system prompt, temperature and top-p for offline chats.",
        bullets: [
          "The US App Store lists in-app purchases, among them PRO Monthly-Access at $1.99 and PRO Yearly-Access at $19.99.",
          "The website’s pricing page shows $0.99 monthly, $9.99 yearly and a one-time Founders purchase at $14.99 described as a limited-time offer.",
          "The app runs on iPhone and iPad with iOS or iPadOS 17.0 or later, and on a Mac with macOS 14.0 or later and an Apple M1 chip or later.",
          "The privacy policy read is dated 17 August 2024, older than the 2026 app version."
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
        label: "Before You Install Privacy AI",
        anchor: "before-you-install"
      },
      {
        label: "What Is Privacy AI?",
        anchor: "what-is-privacy-ai"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Privacy AI",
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
        label: "Features Confirmed by the Sources",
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
            text: "Privacy AI is a chat app for iPhone, iPad and Mac that, per its maker, runs downloaded open models on the device and collects no data."
          },
          {
            type: "plain-terms",
            text: "You install the app, use the one included model, and pay through Apple if you want the other models; according to the maker, no data leaves the device."
          }
        ],
        items: [
          "Standout: your own system prompt, temperature and top-p for models running on the device, per the website.",
          "Last update: version 4.2.6, dated 12 October 2026 per the App Store; first released on 23 July 2024.",
          "Price: free download with one model; the other models need a subscription or a one-time purchase, and the store and the website list different amounts.",
          "Platforms: iPhone and iPad (iOS or iPadOS 17.0 or later) and Mac (macOS 14.0 or later, Apple M1 or later), per the store.",
          "Maker: an individual developer, per the store listing."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Privacy AI. Privacy, offline and quality statements are the maker’s own, from the store listing, website and privacy policy read on 1 January 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Privacy AI",
        content: "**Privacy AI includes one model only, so check what the other models cost and how old the privacy policy is before you rely on it.**",
        items: [
          "What the store text does not lead with: per the [FAQ](https://privacyai.app/frequently-asked-questions/), the app “comes by default with one LLM” and all others need a subscription or one-time payment.",
          "Known limit: the website’s [pricing page](https://privacyai.app/our-pricing-plans/) shows $0.99 monthly, $9.99 yearly and $14.99 one-time, while the US store lists PRO Monthly-Access at $1.99 and PRO Yearly-Access at $19.99, so confirm the price in the purchase dialog.",
          "Be careful: the [privacy policy](https://privacyai.app/privacypolicy/) is dated 17 August 2024, and the store rates the app 16+ (profanity or crude humor) while the policy says 13+.",
          "Alternatives: [Locally AI](/power-local-llm/locally-ai-review), [Pocket AI](/power-local-llm/pocket-ai-review), [Private Mind](/power-local-llm/private-mind-review) or [KernelAI](/power-local-llm/kernelai-review)."
        ]
      },
      overview: {
        id: "what-is-privacy-ai",
        title: "What Is Privacy AI?",
        content: [
          "**Privacy AI is a chat app that, per its maker, downloads open language models and runs them on the iPhone, iPad or Mac itself.** The website names LLaMA, Mistral, Phi3, StableLM and Gemma2 as examples, says the app shows only the models that can run on your device, and lets you set sampling temperature, system prompt and Top-p. PromptQuorum has not seen the current in-app model list.",
          "It is sold on the [App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185) by an individual developer and described on [privacyai.app](https://privacyai.app). The maker’s [about page](https://privacyai.app/about/) says there are no cloud servers and no data collection, and that one purchase works across your devices. No source code repository was found."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Privacy AI is installed from the App Store; no other download is offered.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "iPhone, iPad, Mac",
            "How to get it": "[App Store listing](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185)"
          },
          {
            Option: "Website",
            "How to get it": "[privacyai.app](https://privacyai.app)"
          },
          {
            Option: "Pricing page",
            "How to get it": "[privacyai.app/our-pricing-plans](https://privacyai.app/our-pricing-plans/)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[privacyai.app/privacypolicy](https://privacyai.app/privacypolicy/)"
          },
          {
            Option: "Price on the US App Store",
            "How to get it": "Free download; in-app purchases from $1.99 per the listing"
          }
        ],
        note: "Version reviewed: 4.2.6, dated 12 October 2026 per the App Store lookup, which is the latest upstream update at the time of checking. The app is about 1 GB per the listing, before any extra model. The store also lists a visionOS version; this review does not cover it."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Privacy AI",
        content: [
          "**The steps follow the maker’s [FAQ](https://privacyai.app/frequently-asked-questions/) and website.**"
        ],
        numberedItems: [
          "Install Privacy AI from the [App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185) on iPhone, iPad or Mac.",
          "Start with the included model.",
          "To use other models, choose a PRO subscription or one-time purchase and check the price in the purchase dialog.",
          "Download a model from the list while you are online; the list shows what your device can run.",
          "Adjust the system prompt, temperature and top-p, then chat offline."
        ]
      },
      requirements: {
        id: "requirements",
        title: "What You Need",
        content: [
          "**Privacy AI needs iOS or iPadOS 17.0 or later, or macOS 14.0 or later on a Mac with an Apple M1 chip or later.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "iPhone and iPad",
            "What the sources say": "iOS or iPadOS 17.0 or later"
          },
          {
            Item: "Mac",
            "What the sources say": "macOS 14.0 or later, Apple M1 chip or later"
          },
          {
            Item: "Models",
            "What the sources say": "Shown only if they can run on your device, per the maker; one included"
          },
          {
            Item: "Storage",
            "What the sources say": "The app is about 1 GB, plus each model you download"
          },
          {
            Item: "Subscription",
            "What the sources say": "PRO subscription or one-time purchase unlocks the other models; Family Sharing per the maker"
          },
          {
            Item: "Languages",
            "What the sources say": "English and Spanish per the store listing"
          }
        ],
        note: "No speed, memory or battery figures were found, so performance on your device is unknown."
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**Models are downloaded to the device and run there, per the maker.**"
        ],
        items: [
          "The website names LLaMA, Mistral, Phi3, StableLM and Gemma2.",
          "The list depends on the device; the maker describes it as regularly updated.",
          "The maker says its models are quantized to suit Apple devices with limited memory."
        ]
      },
      features: {
        id: "key-features",
        title: "Features Confirmed by the Sources",
        content: [
          "**The list follows the store listing and the maker’s website.**"
        ],
        items: [
          "**Local chat.** Chat with downloaded open models without an internet connection once a model is on the device, per the FAQ.",
          "**Model choice.** A list of open models that depends on the device; the website names LLaMA, Mistral, Phi3, StableLM and Gemma2.",
          "**Settings.** Sampling temperature, system prompt and Top-p value can be changed, per the website.",
          "**One purchase, all devices.** The unlock applies on all compatible devices, and the subscription supports Family Sharing, per the FAQ.",
          "**Privacy screen.** The 4.2.6 release notes say a privacy screen hides your data in the app switcher.",
          "**No account.** The policy says no account or registration is needed."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "Chat with a downloaded model on a flight or anywhere without a connection.",
          "Set a system prompt so answers follow a fixed role or tone.",
          "Lower the temperature for steadier answers, or raise it for more variety.",
          "Share a subscription with family members through Family Sharing."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Expecting every model for free.** Per the FAQ, one model is included.",
          "**Going offline before downloading.** Initial model downloads need the internet.",
          "**Relying on the website price.** The store lists different amounts, so check the purchase dialog.",
          "**Looking for a model your device cannot run.** The app hides those."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Per its privacy policy, dated 17 August 2024, Privacy AI collects no data, needs no account, handles payment only through the App Store and names Lottie, an animation library, as its only third-party component.** The App Store privacy label reads “Data Not Collected”, and the maker says no data leaves the device.",
          "The sources read do not say where model files are downloaded from, so the download step is the part of the data flow they leave open. The policy says the app is for users aged 13 and above, while the store lists 16+. The policy is older than the 2026 app version, so it may not describe everything the current version does."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**iPhone, iPad or Mac owners who want a simple chat app** for downloaded open models and are fine with paying for more than one model.",
          "**People who value one purchase across devices,** since the maker says the unlock applies on all compatible devices.",
          "**Users who want a free app with no purchase at all** should compare the alternatives below first, because only one model is included."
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
            "Key difference": "Runs open models on the device via MLX, no in-app purchases listed when reviewed"
          },
          {
            App: "[Pocket AI](/power-local-llm/pocket-ai-review)",
            Platforms: "iPhone",
            "Price / license": "Free tier / closed source",
            "Key difference": "Local chat app for iOS with a free tier and a model catalogue"
          },
          {
            App: "[Private Mind](/power-local-llm/private-mind-review)",
            Platforms: "iPhone, Android",
            "Price / license": "Free / MIT",
            "Key difference": "Open-source offline chat app with on-device document questions"
          },
          {
            App: "[KernelAI](/power-local-llm/kernelai-review)",
            Platforms: "iPhone, iPad, Android",
            "Price / license": "Free / closed source",
            "Key difference": "Chat app that downloads open models and runs them on the phone"
          }
        ],
        note: "Competitor details change often; confirm each app’s current price, license and platforms on its own listing."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Privacy AI free?",
            a: "The download is free, and per the maker one model is included. Other models need a PRO subscription or a one-time purchase; the US store lists in-app purchases from $1.99, while the website shows lower monthly and yearly prices."
          },
          {
            q: "Does Privacy AI collect my data?",
            a: "The maker says no: its policy says it collects no data and needs no account, and the store label reads Data Not Collected. The policy is dated 17 August 2024."
          },
          {
            q: "Which devices does Privacy AI run on?",
            a: "iPhone and iPad with iOS or iPadOS 17.0 or later, and a Mac with macOS 14.0 or later and an Apple M1 chip or later, per the store listing. The app shows only models that can run on your device, per the maker."
          },
          {
            q: "Can I share the subscription with my family?",
            a: "Per the maker’s FAQ, the subscription supports Family Sharing. The store says some in-app purchases may be shareable with a family group."
          },
          {
            q: "What is the latest version of Privacy AI?",
            a: "The App Store lists version 4.2.6, dated 12 October 2026. Checked on 1 January 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Privacy AI suits iPhone, iPad and Mac owners who want offline chat with their own system prompt and sampling settings, and one unlock across devices, per its maker. Try the included model first. Check the price in the purchase dialog, note that the privacy policy is dated 17 August 2024, and that no source code repository or model download source was found."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Privacy AI on the App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185) — version 4.2.6, in-app purchases, requirements and release notes, checked 1 January 2027.",
          "[Privacy AI website](https://privacyai.app) — product summary, checked 1 January 2027.",
          "[Privacy AI pricing page](https://privacyai.app/our-pricing-plans/) — plan prices and FAQ, checked 1 January 2027.",
          "[Privacy AI FAQ](https://privacyai.app/frequently-asked-questions/) — models, devices and Family Sharing.",
          "[Privacy AI privacy policy](https://privacyai.app/privacypolicy/) — last updated 17 August 2024.",
          "[Privacy AI terms and conditions](https://privacyai.app/terms-and-conditions/) — payments and liability."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Locally AI Review](/power-local-llm/locally-ai-review) — a free app for open models on iPhone, iPad and Mac.",
          "[Pocket AI Review](/power-local-llm/pocket-ai-review) — a local chat app for iOS.",
          "[Private Mind Review](/power-local-llm/private-mind-review) — an open-source offline chat app for iPhone and Android.",
          "[KernelAI Review](/power-local-llm/kernelai-review) — a chat app that runs open models on the phone."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Privacy AI Review: Offline Chat With Your Own Settings",
      description: "Privacy AI review: offline chat on iPhone, iPad and Mac with adjustable temperature, top-p and system prompt. One model included; prices and setup.",
      url: "https://www.promptquorum.com/power-local-llm/privacy-ai-review",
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
        audienceType: "iPhone, iPad and Mac owners evaluating a chat app that runs downloaded open models"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "Privacy AI",
          url: "https://privacyai.app",
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "iOS, iPadOS, macOS",
          softwareVersion: "4.2.6",
          offers: {
            "@type": "Offer",
            price: 0,
            priceCurrency: "USD"
          }
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/privacy-ai-review"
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
          name: "Privacy AI Review",
          item: "https://www.promptquorum.com/power-local-llm/privacy-ai-review"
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
    title: "Privacy AI Review: Offline-Chat mit eigenen Einstellungen",
    seoTitle: "Privacy AI Review: Offline-Chat mit eigenen Einstellungen",
    intro: "Privacy AI ist eine Chat-App für iPhone, iPad und Mac, die laut Hersteller heruntergeladene offene Modelle auf dem Gerät ausführt und danach ohne Internet funktioniert. Version 4.2.6 ist laut [App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185) vom 12. Oktober 2026.",
    metaDescription: "Privacy AI Review: Offline-Chat auf iPhone, iPad und Mac mit einstellbarer Temperatur, Top-p und System-Prompt. Ein Modell inklusive; Preise, Start.",
    twitterDescription: "Privacy AI Review: Offline-Chat mit offenen Modellen auf iPhone, iPad und Mac, mit eigener Temperatur, Top-p und eigenem System-Prompt.",
    audience: "Besitzer von iPhone, iPad und Mac, die wissen wollen, was Privacy AI gratis enthält, was die weiteren Modelle kosten, was das Gerät verlässt und welche Aussagen die Quellen offenlassen.",
    readTime: "7 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Privacy AI Rezension",
    targetKeywords: [
      "privacy ai rezension",
      "privacy ai app",
      "privacy ai offline chat bot",
      "privacy ai iphone",
      "privacy ai mac",
      "privacy ai pro abo",
      "privacy ai founders kauf"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**Bei Privacy AI stellen Sie Ihr Offline-Chatmodell selbst ein: Laut [Website](https://privacyai.app) lassen sich System-Prompt, Temperatur und Top-p auf iPhone, iPad oder Mac festlegen.** Die App zeigt nur Modelle, die Ihr Gerät ausführen kann. Ein Modell ist enthalten, die anderen erfordern Abo oder Einmalkauf.",
    quickAnswerTop: {
      de: {
        question: "Ist Privacy AI kostenlos?",
        answer: "Der Download ist kostenlos und enthält laut Hersteller ein Modell; weitere Modelle brauchen ein PRO-Abo oder einen Einmalkauf. Die Stärke ist die Kontrolle: System-Prompt, Temperatur und Top-p sind einstellbar.",
        bullets: [
          "Der deutsche App Store listet unter den In-App-Käufen PRO Monthly-Access für 1,49 €.",
          "Die Preisseite der Website nennt $0.99 pro Monat, $9.99 pro Jahr und einen einmaligen Founders-Kauf für $14.99 als zeitlich begrenztes Angebot.",
          "Die App läuft auf iPhone und iPad mit iOS oder iPadOS 17.0 oder neuer sowie auf einem Mac mit macOS 14.0 oder neuer und Apple-M1-Chip oder neuer.",
          "Die gelesene Datenschutzerklärung ist auf den 17. August 2024 datiert und damit älter als die App-Version von 2026."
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
        label: "Vor der Installation von Privacy AI",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Privacy AI?",
        anchor: "what-is-privacy-ai"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Privacy AI einrichten",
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
        label: "Von den Quellen bestätigte Funktionen",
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
            text: "Privacy AI ist eine Chat-App für iPhone, iPad und Mac, die laut Hersteller heruntergeladene offene Modelle auf dem Gerät ausführt und keine Daten erhebt."
          },
          {
            type: "plain-terms",
            text: "Sie installieren die App, nutzen das enthaltene Modell und zahlen über Apple, wenn Sie die weiteren Modelle wollen; laut Hersteller verlassen keine Daten das Gerät."
          }
        ],
        items: [
          "Besonderheit: laut Website eigener System-Prompt, Temperatur und Top-p für Modelle auf dem Gerät.",
          "Letzte Aktualisierung: Version 4.2.6 vom 12. Oktober 2026 laut App Store; Erstveröffentlichung am 23. Juli 2024.",
          "Preis: kostenloser Download mit einem Modell; die übrigen brauchen ein Abo oder einen Einmalkauf, und Store und Website nennen unterschiedliche Beträge.",
          "Plattformen: iPhone und iPad (iOS oder iPadOS 17.0 oder neuer) sowie Mac (macOS 14.0 oder neuer, Apple M1 oder neuer) laut Store.",
          "Anbieter: ein einzelner Entwickler laut Store-Eintrag."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Privacy AI nicht selbst ausprobiert. Angaben zu Datenschutz, Offline-Betrieb und Qualität stammen vom Hersteller (Store-Eintrag, Website, Datenschutzerklärung, gelesen am 1. Januar 2027)."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Privacy AI",
        content: "**Privacy AI enthält nur ein Modell; prüfen Sie, was die anderen kosten und wie alt die Datenschutzerklärung ist, bevor Sie sich darauf verlassen.**",
        items: [
          "Was der Store-Text nicht voranstellt: Laut [FAQ](https://privacyai.app/frequently-asked-questions/) kommt die App „standardmäßig mit einem LLM“, alle weiteren brauchen ein Abo oder eine Einmalzahlung.",
          "Bekannte Grenze: Die [Preisseite](https://privacyai.app/our-pricing-plans/) der Website nennt $0.99 monatlich, $9.99 jährlich und $14.99 einmalig, während der deutsche Store PRO Monthly-Access für 1,49 € listet; prüfen Sie den Preis daher im Kaufdialog.",
          "Vorsicht: Die [Datenschutzerklärung](https://privacyai.app/privacypolicy/) trägt das Datum 17. August 2024, und der Store stuft die App ab 16 ein (Kraftausdrücke oder derber Humor), während die Erklärung ab 13 sagt.",
          "Alternativen: [Locally AI](/de/power-local-llm/locally-ai-review), [Pocket AI](/de/power-local-llm/pocket-ai-review), [Private Mind](/de/power-local-llm/private-mind-review) oder [KernelAI](/de/power-local-llm/kernelai-review)."
        ]
      },
      overview: {
        id: "what-is-privacy-ai",
        title: "Was ist Privacy AI?",
        content: [
          "**Privacy AI ist eine Chat-App, die laut Hersteller offene Sprachmodelle herunterlädt und auf dem iPhone, iPad oder Mac selbst ausführt.** Die Website nennt LLaMA, Mistral, Phi3, StableLM und Gemma2 als Beispiele, sagt, die App zeige nur Modelle, die auf Ihrem Gerät laufen können, und erlaubt, Sampling-Temperatur, Systemprompt und Top-p einzustellen. Die aktuelle Modellliste in der App hat PromptQuorum nicht gesehen.",
          "Verkauft wird die App im [App Store](https://apps.apple.com/de/app/privacy-ai-offline-chat-bot/id6526463185) von einem einzelnen Entwickler und auf [privacyai.app](https://privacyai.app) beschrieben. Die [Über-uns-Seite](https://privacyai.app/about/) des Herstellers sagt, es gebe keine Cloud-Server und keine Datenerhebung, und ein Kauf gelte auf allen Ihren Geräten. Ein Quellcode-Repository wurde nicht gefunden."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Privacy AI wird aus dem App Store installiert; einen anderen Download gibt es nicht.**"
        ],
        columns: [
          "Option",
          "So erhalten Sie sie"
        ],
        rows: [
          {
            Option: "iPhone, iPad, Mac",
            "So erhalten Sie sie": "[App-Store-Eintrag](https://apps.apple.com/de/app/privacy-ai-offline-chat-bot/id6526463185)"
          },
          {
            Option: "Website",
            "So erhalten Sie sie": "[privacyai.app](https://privacyai.app)"
          },
          {
            Option: "Preisseite",
            "So erhalten Sie sie": "[privacyai.app/our-pricing-plans](https://privacyai.app/our-pricing-plans/)"
          },
          {
            Option: "Datenschutzerklärung",
            "So erhalten Sie sie": "[privacyai.app/privacypolicy](https://privacyai.app/privacypolicy/)"
          },
          {
            Option: "Preis im deutschen App Store",
            "So erhalten Sie sie": "Kostenloser Download; In-App-Käufe laut Eintrag ab 1,49 €"
          }
        ],
        note: "Geprüfte Version: 4.2.6, laut App-Store-Abfrage vom 12. Oktober 2026; das ist zum Zeitpunkt der Prüfung das letzte Update des Herstellers. Die App ist laut Eintrag rund 1 GB groß, vor jedem zusätzlichen Modell. Der Store nennt auch eine visionOS-Version; diese Rezension behandelt sie nicht. Preise der Website in US-Dollar; die Preise in Deutschland können abweichen."
      },
      setup: {
        id: "setup",
        title: "Privacy AI einrichten",
        content: [
          "**Die Schritte folgen den [FAQ](https://privacyai.app/frequently-asked-questions/) und der Website des Herstellers.**"
        ],
        numberedItems: [
          "Installieren Sie Privacy AI aus dem [App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185) auf iPhone, iPad oder Mac.",
          "Beginnen Sie mit dem enthaltenen Modell.",
          "Für weitere Modelle wählen Sie PRO-Abo oder Einmalkauf und prüfen den Preis im Kaufdialog.",
          "Laden Sie online ein Modell aus der Liste; sie zeigt, was Ihr Gerät ausführen kann.",
          "Passen Sie System-Prompt, Temperatur und Top-p an und chatten Sie offline."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Das brauchen Sie",
        content: [
          "**Privacy AI braucht iOS oder iPadOS 17.0 oder neuer, oder macOS 14.0 oder neuer auf einem Mac mit Apple-M1-Chip oder neuer.**"
        ],
        columns: [
          "Punkt",
          "Was die Quellen sagen"
        ],
        rows: [
          {
            Punkt: "iPhone und iPad",
            "Was die Quellen sagen": "iOS oder iPadOS 17.0 oder neuer"
          },
          {
            Punkt: "Mac",
            "Was die Quellen sagen": "macOS 14.0 oder neuer, Apple-M1-Chip oder neuer"
          },
          {
            Punkt: "Modelle",
            "Was die Quellen sagen": "Laut Hersteller nur angezeigt, wenn sie auf Ihrem Gerät laufen; eines enthalten"
          },
          {
            Punkt: "Speicher",
            "Was die Quellen sagen": "Die App ist rund 1 GB groß, dazu jedes heruntergeladene Modell"
          },
          {
            Punkt: "Abo",
            "Was die Quellen sagen": "PRO-Abo oder Einmalkauf schaltet die anderen Modelle frei; Familienfreigabe laut Hersteller"
          },
          {
            Punkt: "Sprachen",
            "Was die Quellen sagen": "Englisch und Spanisch laut Store-Eintrag"
          }
        ],
        note: "Es wurden keine Angaben zu Tempo, Speicher oder Akku gefunden; die Leistung auf Ihrem Gerät ist unbekannt."
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**Modelle werden laut Hersteller auf das Gerät geladen und dort ausgeführt.**"
        ],
        items: [
          "Die Website nennt LLaMA, Mistral, Phi3, StableLM und Gemma2.",
          "Die Liste hängt vom Gerät ab; laut Hersteller wird sie regelmäßig aktualisiert.",
          "Laut Hersteller sind die Modelle für Apple-Geräte mit begrenztem Speicher quantisiert."
        ]
      },
      features: {
        id: "key-features",
        title: "Von den Quellen bestätigte Funktionen",
        content: [
          "**Die Liste folgt dem Store-Eintrag und der Website des Herstellers.**"
        ],
        items: [
          "**Lokaler Chat.** Laut FAQ lässt sich mit heruntergeladenen offenen Modellen ohne Internetverbindung chatten, sobald ein Modell auf dem Gerät ist.",
          "**Modellauswahl.** Eine geräteabhängige Liste offener Modelle; die Website nennt LLaMA, Mistral, Phi3, StableLM und Gemma2.",
          "**Einstellungen.** Sampling-Temperatur, Systemprompt und Top-p-Wert lassen sich laut Website ändern.",
          "**Ein Kauf, alle Geräte.** Laut FAQ gilt die Freischaltung auf allen kompatiblen Geräten, und das Abo unterstützt die Familienfreigabe.",
          "**Sichtschutz.** Laut Versionshinweisen zu 4.2.6 verbirgt ein Datenschutz-Bildschirm Ihre Daten in der App-Umschaltung.",
          "**Kein Konto.** Laut Erklärung ist weder Konto noch Registrierung nötig."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "Im Flugzeug oder ohne Netz mit einem geladenen Modell chatten.",
          "Per System-Prompt eine feste Rolle oder Tonlage vorgeben.",
          "Die Temperatur für gleichmäßigere Antworten senken oder für mehr Vielfalt erhöhen.",
          "Das Abo über die Familienfreigabe teilen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Alle Modelle kostenlos erwarten.** Laut FAQ ist eines enthalten.",
          "**Vor dem Download offline gehen.** Der erste Modell-Download braucht Internet.",
          "**Sich auf den Website-Preis verlassen.** Der Store nennt andere Beträge, prüfen Sie den Kaufdialog.",
          "**Ein Modell suchen, das das Gerät nicht schafft.** Die App blendet es aus."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Datenschutzerklärung vom 17. August 2024 erhebt Privacy AI keine Daten, braucht kein Konto, wickelt Zahlungen nur über den App Store ab und nennt Lottie, eine Animationsbibliothek, als einzige Drittkomponente.** Das Datenschutzetikett im App Store lautet „Daten nicht erhoben“, und der Hersteller sagt, keine Daten verließen das Gerät.",
          "Wo die Modelldateien heruntergeladen werden, sagen die gelesenen Quellen nicht; der Download-Schritt bleibt daher im Datenfluss offen. Die Erklärung nennt die App für Nutzer ab 13 Jahren, der Store dagegen ab 16. Die Erklärung ist älter als die App-Version von 2026 und beschreibt womöglich nicht alles, was die aktuelle Version tut."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich die App eignet",
        items: [
          "**Besitzer von iPhone, iPad oder Mac, die eine einfache Chat-App** für heruntergeladene offene Modelle wollen und bereit sind, für mehr als ein Modell zu zahlen.",
          "**Menschen, denen ein Kauf für alle Geräte wichtig ist,** denn laut Hersteller gilt die Freischaltung auf allen kompatiblen Geräten.",
          "**Wer eine App ganz ohne Kauf will,** sollte zuerst die Alternativen unten vergleichen, denn enthalten ist nur ein Modell."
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
            App: "[Locally AI](/de/power-local-llm/locally-ai-review)",
            Plattformen: "iPhone, iPad, Mac",
            "Preis / Lizenz": "Kostenlos / Closed Source",
            Hauptunterschied: "Führt offene Modelle über MLX auf dem Gerät aus, bei der Prüfung keine In-App-Käufe gelistet"
          },
          {
            App: "[Pocket AI](/de/power-local-llm/pocket-ai-review)",
            Plattformen: "iPhone",
            "Preis / Lizenz": "Gratis-Stufe / Closed Source",
            Hauptunterschied: "Lokale Chat-App für iOS mit Gratis-Stufe und Modellkatalog"
          },
          {
            App: "[Private Mind](/de/power-local-llm/private-mind-review)",
            Plattformen: "iPhone, Android",
            "Preis / Lizenz": "Kostenlos / MIT",
            Hauptunterschied: "Open-Source-Offline-Chat-App mit Dokumentfragen auf dem Gerät"
          },
          {
            App: "[KernelAI](/de/power-local-llm/kernelai-review)",
            Plattformen: "iPhone, iPad, Android",
            "Preis / Lizenz": "Kostenlos / Closed Source",
            Hauptunterschied: "Chat-App, die offene Modelle lädt und auf dem Telefon ausführt"
          }
        ],
        note: "Details der Wettbewerber ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen jeder App in ihrem eigenen Eintrag."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ist Privacy AI kostenlos?",
            a: "Der Download ist kostenlos, und laut Hersteller ist ein Modell enthalten. Weitere Modelle brauchen ein PRO-Abo oder einen Einmalkauf; der deutsche Store listet In-App-Käufe ab 1,49 €, die Website nennt andere Beträge."
          },
          {
            q: "Erhebt Privacy AI meine Daten?",
            a: "Laut Hersteller nein: Die Erklärung sagt, es würden keine Daten erhoben und kein Konto gebraucht, und das Store-Etikett lautet „Daten nicht erhoben“. August 2024 datiert. Die Erklärung ist auf den 17. August 2024 datiert."
          },
          {
            q: "Auf welchen Geräten läuft Privacy AI?",
            a: "Laut Store-Eintrag auf iPhone und iPad mit iOS oder iPadOS 17.0 oder neuer sowie auf einem Mac mit macOS 14.0 oder neuer und Apple-M1-Chip oder neuer. Laut Hersteller zeigt die App nur Modelle, die auf Ihrem Gerät laufen können."
          },
          {
            q: "Kann ich das Abo mit meiner Familie teilen?",
            a: "Laut FAQ des Herstellers unterstützt das Abo die Familienfreigabe. Der Store sagt, manche In-App-Käufe ließen sich mit einer Familiengruppe teilen."
          },
          {
            q: "Was ist die aktuelle Version von Privacy AI?",
            a: "Der App Store führt Version 4.2.6 vom 12. Oktober 2026. Geprüft am 1. Januar 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Privacy AI passt zu Besitzern von iPhone, iPad und Mac, die offline mit eigenem System-Prompt und eigenen Sampling-Werten chatten wollen, mit einer Freischaltung für alle Geräte laut Hersteller. Testen Sie zuerst das enthaltene Modell. Prüfen Sie den Preis im Kaufdialog; die Datenschutzerklärung ist auf den 17. August 2024 datiert, und weder ein Quellcode-Repository noch eine Quelle der Modell-Downloads wurde gefunden."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Privacy AI im App Store](https://apps.apple.com/de/app/privacy-ai-offline-chat-bot/id6526463185) — Version 4.2.6, In-App-Käufe, Anforderungen und Versionshinweise, geprüft am 1. Januar 2027.",
          "[Privacy-AI-Website](https://privacyai.app) — Produktübersicht, geprüft am 1. Januar 2027.",
          "[Privacy-AI-Preisseite](https://privacyai.app/our-pricing-plans/) — Tarifpreise und FAQ, geprüft am 1. Januar 2027.",
          "[Privacy-AI-FAQ](https://privacyai.app/frequently-asked-questions/) — Modelle, Geräte und Familienfreigabe.",
          "[Privacy-AI-Datenschutzerklärung](https://privacyai.app/privacypolicy/) — zuletzt aktualisiert am 17. August 2024.",
          "[Privacy-AI-Nutzungsbedingungen](https://privacyai.app/terms-and-conditions/) — Zahlungen und Haftung."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Locally-AI-Rezension](/de/power-local-llm/locally-ai-review) — eine kostenlose App für offene Modelle auf iPhone, iPad und Mac.",
          "[Pocket-AI-Rezension](/de/power-local-llm/pocket-ai-review) — eine lokale Chat-App für iOS.",
          "[Private-Mind-Rezension](/de/power-local-llm/private-mind-review) — eine Open-Source-Offline-Chat-App für iPhone und Android.",
          "[KernelAI-Rezension](/de/power-local-llm/kernelai-review) — eine Chat-App, die offene Modelle auf dem Telefon ausführt."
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
    title: "Privacy AI Reseña: chat sin conexión con tus ajustes",
    seoTitle: "Privacy AI Reseña: chat sin conexión con tus ajustes",
    intro: "Privacy AI es una app de chat para iPhone, iPad y Mac que, según su creador, ejecuta en el dispositivo modelos abiertos descargados y después funciona sin internet. La versión 4.2.6 es del 12 de octubre de 2026 según la [App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185).",
    metaDescription: "Reseña de Privacy AI: chat sin conexión en iPhone, iPad y Mac con temperatura, top-p y prompt de sistema ajustables. Un modelo incluido; precios.",
    twitterDescription: "Reseña de Privacy AI: modelos abiertos sin conexión en iPhone, iPad y Mac, con tu temperatura, top-p y prompt de sistema.",
    audience: "Personas con iPhone, iPad o Mac que quieren saber qué incluye gratis Privacy AI, cuánto cuestan los demás modelos, qué sale del dispositivo y qué afirmaciones las fuentes dejan sin confirmar.",
    readTime: "7 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de Privacy AI",
    targetKeywords: [
      "reseña privacy ai",
      "app privacy ai",
      "privacy ai offline chat bot",
      "privacy ai iphone",
      "privacy ai mac",
      "privacy ai suscripción pro",
      "privacy ai compra fundador"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**Con Privacy AI ajustas tú mismo el modelo de chat sin conexión: según la [web](https://privacyai.app), puedes fijar el prompt de sistema, la temperatura y el top-p en iPhone, iPad o Mac.** La app solo muestra los modelos que tu dispositivo puede ejecutar. Incluye un modelo; los demás requieren suscripción o compra única.",
    quickAnswerTop: {
      es: {
        question: "¿Privacy AI es gratis?",
        answer: "La descarga es gratuita e incluye un modelo, según el desarrollador; los demás requieren suscripción PRO o compra única. Su punto fuerte es el control: puedes ajustar prompt de sistema, temperatura y top-p.",
        bullets: [
          "La App Store de España lista entre las compras dentro de la app PRO Monthly-Access por 0,99 €.",
          "La página de precios de la web muestra $0.99 al mes, $9.99 al año y una compra única Founders de $14.99 descrita como oferta por tiempo limitado.",
          "La app funciona en iPhone y iPad con iOS o iPadOS 17.0 o posterior, y en un Mac con macOS 14.0 o posterior y chip Apple M1 o posterior.",
          "La política de privacidad leída tiene fecha del 17 de agosto de 2024, anterior a la versión de 2026 de la app."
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
        label: "Antes de instalar Privacy AI",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Privacy AI?",
        anchor: "what-is-privacy-ai"
      },
      {
        label: "Dónde conseguirla",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar Privacy AI",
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
        label: "Funciones confirmadas por las fuentes",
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
            text: "Privacy AI es una app de chat para iPhone, iPad y Mac que, según su creador, ejecuta modelos abiertos descargados en el dispositivo y no recoge datos."
          },
          {
            type: "plain-terms",
            text: "Instalas la app, usas el modelo incluido y pagas a través de Apple si quieres los demás; según el creador, ningún dato sale del dispositivo."
          }
        ],
        items: [
          "Destaca: según la web, prompt de sistema, temperatura y top-p propios para modelos que se ejecutan en el dispositivo.",
          "Última actualización: versión 4.2.6 del 12 de octubre de 2026 según la App Store; lanzada por primera vez el 23 de julio de 2024.",
          "Precio: descarga gratuita con un modelo; los demás exigen suscripción o compra única, y la tienda y la web indican importes distintos.",
          "Plataformas: iPhone y iPad (iOS o iPadOS 17.0 o posterior) y Mac (macOS 14.0 o posterior, Apple M1 o posterior), según la tienda.",
          "Creador: un desarrollador individual, según la ficha de la tienda."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Privacy AI de forma práctica. Lo dicho sobre privacidad, uso sin conexión y calidad es del desarrollador (ficha de la tienda, web y política de privacidad, consultadas el 1 de enero de 2027)."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Privacy AI",
        content: "**Privacy AI incluye un solo modelo, así que comprueba cuánto cuestan los demás y qué antigüedad tiene la política de privacidad antes de fiarte.**",
        items: [
          "Lo que el texto de la tienda no pone primero: según las [preguntas frecuentes](https://privacyai.app/frequently-asked-questions/), la app «viene por defecto con un LLM» y todos los demás exigen suscripción o pago único.",
          "Límite conocido: la [página de precios](https://privacyai.app/our-pricing-plans/) de la web muestra $0.99 al mes, $9.99 al año y $14.99 único, mientras que la tienda de España lista PRO Monthly-Access por 0,99 €; confirma el precio en el cuadro de compra.",
          "Ten cuidado: la [política de privacidad](https://privacyai.app/privacypolicy/) tiene fecha del 17 de agosto de 2024, y la tienda clasifica la app 16+ (lenguaje soez o humor grosero) mientras que la política dice 13+.",
          "Alternativas: [Locally AI](/es/power-local-llm/locally-ai-review), [Pocket AI](/es/power-local-llm/pocket-ai-review), [Private Mind](/es/power-local-llm/private-mind-review) o [KernelAI](/es/power-local-llm/kernelai-review)."
        ]
      },
      overview: {
        id: "what-is-privacy-ai",
        title: "¿Qué es Privacy AI?",
        content: [
          "**Privacy AI es una app de chat que, según su creador, descarga modelos de lenguaje abiertos y los ejecuta en el propio iPhone, iPad o Mac.** La web nombra LLaMA, Mistral, Phi3, StableLM y Gemma2 como ejemplos, dice que la app solo muestra los modelos que pueden funcionar en tu dispositivo y permite ajustar la temperatura de muestreo, el prompt de sistema y el valor Top-p. PromptQuorum no ha visto la lista actual de modelos dentro de la app.",
          "Se vende en la [App Store](https://apps.apple.com/es/app/privacy-ai-offline-chat-bot/id6526463185) por un desarrollador individual y se describe en [privacyai.app](https://privacyai.app). La [página «Acerca de»](https://privacyai.app/about/) del creador dice que no hay servidores en la nube ni recogida de datos, y que una compra vale en todos tus dispositivos. No se encontró ningún repositorio de código fuente."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Dónde conseguirla",
        content: [
          "**Privacy AI se instala desde la App Store; no se ofrece otra descarga.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirla"
        ],
        rows: [
          {
            "Opción": "iPhone, iPad, Mac",
            "Cómo conseguirla": "[Ficha de la App Store](https://apps.apple.com/es/app/privacy-ai-offline-chat-bot/id6526463185)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirla": "[privacyai.app](https://privacyai.app)"
          },
          {
            "Opción": "Página de precios",
            "Cómo conseguirla": "[privacyai.app/our-pricing-plans](https://privacyai.app/our-pricing-plans/)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirla": "[privacyai.app/privacypolicy](https://privacyai.app/privacypolicy/)"
          },
          {
            "Opción": "Precio en la App Store de España",
            "Cómo conseguirla": "Descarga gratuita; compras dentro de la app desde 0,99 € según la ficha"
          }
        ],
        note: "Versión revisada: 4.2.6, del 12 de octubre de 2026 según la consulta a la App Store, que es la última actualización del creador en el momento de la comprobación. La app pesa unos 1 GB según la ficha, antes de cualquier modelo adicional. La tienda también lista una versión para visionOS; esta reseña no la cubre. Los precios de la web están en dólares estadounidenses. Los precios en tu país pueden variar según impuestos locales."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Privacy AI",
        content: [
          "**Los pasos siguen las [preguntas frecuentes](https://privacyai.app/frequently-asked-questions/) y la web del desarrollador.**"
        ],
        numberedItems: [
          "Instala Privacy AI desde la [App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185) en iPhone, iPad o Mac.",
          "Empieza con el modelo incluido.",
          "Para usar otros modelos, elige suscripción PRO o compra única y comprueba el precio en el cuadro de compra.",
          "Descarga un modelo con conexión; la lista muestra lo que tu dispositivo puede ejecutar.",
          "Ajusta el prompt de sistema, la temperatura y el top-p, y chatea sin conexión."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Qué necesitas",
        content: [
          "**Privacy AI necesita iOS o iPadOS 17.0 o posterior, o macOS 14.0 o posterior en un Mac con chip Apple M1 o posterior.**"
        ],
        columns: [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        rows: [
          {
            Elemento: "iPhone y iPad",
            "Qué dicen las fuentes": "iOS o iPadOS 17.0 o posterior"
          },
          {
            Elemento: "Mac",
            "Qué dicen las fuentes": "macOS 14.0 o posterior, chip Apple M1 o posterior"
          },
          {
            Elemento: "Modelos",
            "Qué dicen las fuentes": "Según el creador, solo se muestran los que funcionan en tu dispositivo; uno incluido"
          },
          {
            Elemento: "Almacenamiento",
            "Qué dicen las fuentes": "La app ocupa unos 1 GB, más cada modelo que descargues"
          },
          {
            Elemento: "Suscripción",
            "Qué dicen las fuentes": "Una suscripción PRO o una compra única desbloquea los demás modelos; Compartir en familia según el creador"
          },
          {
            Elemento: "Idiomas",
            "Qué dicen las fuentes": "Inglés y español según la ficha de la tienda"
          }
        ],
        note: "No se encontraron cifras de velocidad, memoria ni batería, así que se desconoce el rendimiento en tu dispositivo."
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: [
          "**Según el desarrollador, los modelos se descargan al dispositivo y se ejecutan allí.**"
        ],
        items: [
          "La web nombra LLaMA, Mistral, Phi3, StableLM y Gemma2.",
          "La lista depende del dispositivo; el desarrollador dice que se actualiza con regularidad.",
          "El desarrollador indica que los modelos están cuantizados para dispositivos Apple con memoria limitada."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones confirmadas por las fuentes",
        content: [
          "**La lista sigue la ficha de la tienda y la web del desarrollador.**"
        ],
        items: [
          "**Chat local.** Según las preguntas frecuentes, se puede chatear con modelos abiertos descargados sin conexión a internet una vez que hay un modelo en el dispositivo.",
          "**Elección de modelo.** Una lista de modelos abiertos que depende del dispositivo; la web nombra LLaMA, Mistral, Phi3, StableLM y Gemma2.",
          "**Ajustes.** La temperatura de muestreo, el prompt de sistema y el valor Top-p se pueden cambiar, según la web.",
          "**Una compra, todos los dispositivos.** Según las preguntas frecuentes, el desbloqueo vale en todos los dispositivos compatibles y la suscripción admite Compartir en familia.",
          "**Pantalla de privacidad.** Las notas de la versión 4.2.6 dicen que una pantalla de privacidad oculta tus datos en el selector de apps.",
          "**Sin cuenta.** La política dice que no hace falta cuenta ni registro."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "Chatear con un modelo descargado en un avión o sin red.",
          "Fijar un papel o un tono con un prompt de sistema.",
          "Bajar la temperatura para respuestas más estables o subirla para más variedad.",
          "Compartir la suscripción con la familia mediante En familia."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Esperar todos los modelos gratis.** Según las preguntas frecuentes, solo hay uno incluido.",
          "**Quedarte sin conexión antes de descargar.** La primera descarga necesita internet.",
          "**Fiarte del precio de la web.** La tienda muestra otras cifras: mira el cuadro de compra.",
          "**Buscar un modelo que tu dispositivo no puede ejecutar.** La app lo oculta."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según su política de privacidad, con fecha del 17 de agosto de 2024, Privacy AI no recoge datos, no necesita cuenta, gestiona los pagos solo a través de la App Store y nombra a Lottie, una biblioteca de animaciones, como su único componente de terceros.** La etiqueta de privacidad de la App Store dice «Datos no recopilados», y el creador afirma que ningún dato sale del dispositivo.",
          "Las fuentes leídas no dicen de dónde se descargan los archivos de los modelos, así que ese paso queda abierto en el flujo de datos. La política indica que la app es para mayores de 13 años, mientras que la tienda indica 16+. La política es anterior a la versión de 2026 de la app, por lo que quizá no describa todo lo que hace la versión actual."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Quienes tienen iPhone, iPad o Mac y quieren una app de chat sencilla** para modelos abiertos descargados y no les importa pagar por más de un modelo.",
          "**Quienes valoran una sola compra para todos los dispositivos,** ya que el creador dice que el desbloqueo vale en todos los compatibles.",
          "**Quien quiera una app sin ninguna compra** debería comparar antes las alternativas de abajo, porque solo se incluye un modelo."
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
            "Diferencia clave": "Ejecuta modelos abiertos en el dispositivo con MLX; sin compras dentro de la app listadas al revisarla"
          },
          {
            App: "[Pocket AI](/es/power-local-llm/pocket-ai-review)",
            Plataformas: "iPhone",
            "Precio / licencia": "Nivel gratuito / código cerrado",
            "Diferencia clave": "App de chat local para iOS con nivel gratuito y catálogo de modelos"
          },
          {
            App: "[Private Mind](/es/power-local-llm/private-mind-review)",
            Plataformas: "iPhone, Android",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "App de chat sin conexión y de código abierto con preguntas sobre documentos en el dispositivo"
          },
          {
            App: "[KernelAI](/es/power-local-llm/kernelai-review)",
            Plataformas: "iPhone, iPad, Android",
            "Precio / licencia": "Gratis / código cerrado",
            "Diferencia clave": "App de chat que descarga modelos abiertos y los ejecuta en el teléfono"
          }
        ],
        note: "Los detalles de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas actuales en la ficha de cada app."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Es gratis Privacy AI?",
            a: "La descarga es gratis y, según el creador, incluye un modelo. Los demás exigen una suscripción PRO o una compra única; la tienda de España lista compras dentro de la app desde 0,99 €, mientras que la web muestra otros importes."
          },
          {
            q: "¿Privacy AI recoge mis datos?",
            a: "Según el creador no: su política dice que no recoge datos ni necesita cuenta, y la etiqueta de la tienda dice «Datos no recopilados». La política tiene fecha del 17 de agosto de 2024."
          },
          {
            q: "¿En qué dispositivos funciona Privacy AI?",
            a: "Según la ficha de la tienda, en iPhone y iPad con iOS o iPadOS 17.0 o posterior, y en un Mac con macOS 14.0 o posterior y chip Apple M1 o posterior. Según el creador, la app solo muestra los modelos que pueden funcionar en tu dispositivo."
          },
          {
            q: "¿Puedo compartir la suscripción con mi familia?",
            a: "Según las preguntas frecuentes del creador, la suscripción admite Compartir en familia. La tienda dice que algunas compras dentro de la app pueden compartirse con un grupo familiar."
          },
          {
            q: "¿Cuál es la última versión de Privacy AI?",
            a: "La App Store indica la versión 4.2.6, del 12 de octubre de 2026. Comprobado el 1 de enero de 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Privacy AI encaja con quienes tienen iPhone, iPad o Mac y quieren chatear sin conexión con su propio prompt de sistema y sus ajustes, con un único desbloqueo para todos los dispositivos según el desarrollador. Prueba primero el modelo incluido. Comprueba el precio en el cuadro de compra; la política de privacidad es del 17 de agosto de 2024 y no se encontró repositorio de código ni origen de las descargas de modelos."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Privacy AI en la App Store](https://apps.apple.com/es/app/privacy-ai-offline-chat-bot/id6526463185) — versión 4.2.6, compras dentro de la app, requisitos y notas de versión, comprobado el 1 de enero de 2027.",
          "[Web de Privacy AI](https://privacyai.app) — resumen del producto, comprobado el 1 de enero de 2027.",
          "[Página de precios de Privacy AI](https://privacyai.app/our-pricing-plans/) — precios de los planes y preguntas frecuentes, comprobado el 1 de enero de 2027.",
          "[Preguntas frecuentes de Privacy AI](https://privacyai.app/frequently-asked-questions/) — modelos, dispositivos y Compartir en familia.",
          "[Política de privacidad de Privacy AI](https://privacyai.app/privacypolicy/) — última actualización el 17 de agosto de 2024.",
          "[Términos y condiciones de Privacy AI](https://privacyai.app/terms-and-conditions/) — pagos y responsabilidad."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Locally AI](/es/power-local-llm/locally-ai-review) — una app gratuita para modelos abiertos en iPhone, iPad y Mac.",
          "[Reseña de Pocket AI](/es/power-local-llm/pocket-ai-review) — una app de chat local para iOS.",
          "[Reseña de Private Mind](/es/power-local-llm/private-mind-review) — una app de chat sin conexión y de código abierto para iPhone y Android.",
          "[Reseña de KernelAI](/es/power-local-llm/kernelai-review) — una app de chat que ejecuta modelos abiertos en el teléfono."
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
    title: "Privacy AI Avis : chat hors ligne avec vos réglages",
    seoTitle: "Privacy AI Avis : chat hors ligne avec vos réglages",
    intro: "Privacy AI est une application de chat pour iPhone, iPad et Mac qui, selon son créateur, exécute sur l’appareil des modèles ouverts téléchargés et fonctionne ensuite sans internet. La version 4.2.6 date du 12 octobre 2026 selon l’[App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185).",
    metaDescription: "Avis Privacy AI : chat hors ligne sur iPhone, iPad et Mac avec température, top-p et prompt système réglables. Un modèle inclus ; prix et installation.",
    twitterDescription: "Avis Privacy AI : des modèles ouverts hors ligne sur iPhone, iPad et Mac, avec vos réglages de température, top-p et prompt système.",
    audience: "Les possesseurs d’iPhone, d’iPad ou de Mac qui veulent savoir ce que Privacy AI inclut gratuitement, ce que coûtent les autres modèles, ce qui quitte l’appareil et ce que les sources laissent sans confirmation.",
    readTime: "7 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis Privacy AI",
    targetKeywords: [
      "avis privacy ai",
      "app privacy ai",
      "privacy ai offline chat bot",
      "privacy ai iphone",
      "privacy ai mac",
      "privacy ai abonnement pro",
      "privacy ai achat fondateur"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**Avec Privacy AI, vous réglez vous-même votre modèle de chat hors ligne : selon le [site](https://privacyai.app), prompt système, température et top-p sont modifiables sur iPhone, iPad ou Mac.** L’application n’affiche que les modèles compatibles avec votre appareil. Un modèle est inclus ; les autres exigent un abonnement ou un achat unique.",
    quickAnswerTop: {
      fr: {
        question: "Privacy AI est-il gratuit ?",
        answer: "Le téléchargement est gratuit et inclut un modèle, selon l’éditeur ; les autres demandent un abonnement PRO ou un achat unique. Son atout est le contrôle : prompt système, température et top-p sont réglables.",
        bullets: [
          "L’App Store américain liste des achats intégrés, dont PRO Monthly-Access à $1.99 et PRO Yearly-Access à $19.99.",
          "La page de tarifs du site affiche $0.99 par mois, $9.99 par an et un achat unique Founders à $14.99 présenté comme une offre limitée dans le temps.",
          "L’app fonctionne sur iPhone et iPad sous iOS ou iPadOS 17.0 ou ultérieur, et sur un Mac sous macOS 14.0 ou ultérieur avec une puce Apple M1 ou plus récente.",
          "La politique de confidentialité lue est datée du 17 août 2024, donc antérieure à la version 2026 de l’app."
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
        label: "Avant d’installer Privacy AI",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Privacy AI ?",
        anchor: "what-is-privacy-ai"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer Privacy AI",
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
        label: "Fonctions confirmées par les sources",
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
            text: "Privacy AI est une app de discussion pour iPhone, iPad et Mac qui, selon son créateur, exécute sur l’appareil des modèles ouverts téléchargés et ne collecte aucune donnée."
          },
          {
            type: "plain-terms",
            text: "Vous installez l’app, utilisez le modèle inclus et payez via Apple pour les autres ; selon le créateur, aucune donnée ne quitte l’appareil."
          }
        ],
        items: [
          "Point fort : selon le site, votre propre prompt système, température et top-p pour des modèles exécutés sur l’appareil.",
          "Dernière mise à jour : version 4.2.6 du 12 octobre 2026 selon l’App Store ; première publication le 23 juillet 2024.",
          "Prix : téléchargement gratuit avec un modèle ; les autres exigent un abonnement ou un achat unique, et le store et le site indiquent des montants différents.",
          "Plateformes : iPhone et iPad (iOS ou iPadOS 17.0 ou ultérieur) et Mac (macOS 14.0 ou ultérieur, Apple M1 ou plus récent), selon le store.",
          "Éditeur : un développeur individuel, selon la fiche du store."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas pris en main Privacy AI. Les affirmations sur la confidentialité, le hors ligne et la qualité sont celles de l’éditeur (fiche du store, site, politique de confidentialité, consultés le 1er janvier 2027)."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Privacy AI",
        content: "**Privacy AI n’inclut qu’un seul modèle : vérifiez ce que coûtent les autres et l’ancienneté de la politique de confidentialité avant de vous y fier.**",
        items: [
          "Ce que le texte du store ne met pas en avant : selon la [FAQ](https://privacyai.app/frequently-asked-questions/), l’app « est livrée par défaut avec un LLM » et tous les autres exigent un abonnement ou un paiement unique.",
          "Limite connue : la [page de tarifs](https://privacyai.app/our-pricing-plans/) du site affiche $0.99 par mois, $9.99 par an et $14.99 en une fois, alors que le store américain liste PRO Monthly-Access à $1.99 et PRO Yearly-Access à $19.99 ; confirmez donc le prix dans la fenêtre d’achat.",
          "À surveiller : la [politique de confidentialité](https://privacyai.app/privacypolicy/) est datée du 17 août 2024, et le store classe l’app 16+ (grossièretés ou humour cru) alors que la politique indique 13+.",
          "Alternatives : [Locally AI](/fr/power-local-llm/locally-ai-review), [Pocket AI](/fr/power-local-llm/pocket-ai-review), [Private Mind](/fr/power-local-llm/private-mind-review) ou [KernelAI](/fr/power-local-llm/kernelai-review)."
        ]
      },
      overview: {
        id: "what-is-privacy-ai",
        title: "Qu’est-ce que Privacy AI ?",
        content: [
          "**Privacy AI est une app de discussion qui, selon son créateur, télécharge des modèles de langage ouverts et les exécute sur l’iPhone, l’iPad ou le Mac lui-même.** Le site cite LLaMA, Mistral, Phi3, StableLM et Gemma2 en exemples, dit que l’app n’affiche que les modèles qui peuvent tourner sur votre appareil et permet de régler la température d’échantillonnage, le prompt système et la valeur Top-p. PromptQuorum n’a pas vu la liste actuelle des modèles dans l’app.",
          "Elle est vendue sur l’[App Store](https://apps.apple.com/fr/app/privacy-ai-offline-chat-bot/id6526463185) par un développeur individuel et décrite sur [privacyai.app](https://privacyai.app). La [page « À propos »](https://privacyai.app/about/) du créateur dit qu’il n’y a ni serveur cloud ni collecte de données, et qu’un achat vaut sur tous vos appareils. Aucun dépôt de code source n’a été trouvé."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Privacy AI s’installe depuis l’App Store ; aucun autre téléchargement n’est proposé.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "iPhone, iPad, Mac",
            "Comment l’obtenir": "[Fiche App Store](https://apps.apple.com/fr/app/privacy-ai-offline-chat-bot/id6526463185)"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[privacyai.app](https://privacyai.app)"
          },
          {
            Option: "Page de tarifs",
            "Comment l’obtenir": "[privacyai.app/our-pricing-plans](https://privacyai.app/our-pricing-plans/)"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "[privacyai.app/privacypolicy](https://privacyai.app/privacypolicy/)"
          },
          {
            Option: "Prix sur l’App Store américain",
            "Comment l’obtenir": "Téléchargement gratuit ; achats intégrés à partir de $1.99 selon la fiche"
          }
        ],
        note: "Version examinée : 4.2.6, datée du 12 octobre 2026 d’après la requête App Store, soit la dernière mise à jour du créateur au moment de la vérification. L’app fait environ 1 Go selon la fiche, avant tout modèle supplémentaire. Le store liste aussi une version visionOS ; cet avis ne la couvre pas. Prix en dollars US ; les prix en France peuvent varier."
      },
      setup: {
        id: "setup",
        title: "Installer Privacy AI",
        content: [
          "**Les étapes suivent la [FAQ](https://privacyai.app/frequently-asked-questions/) et le site de l’éditeur.**"
        ],
        numberedItems: [
          "Installez Privacy AI depuis l’[App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185) sur iPhone, iPad ou Mac.",
          "Commencez avec le modèle inclus.",
          "Pour d’autres modèles, choisissez un abonnement PRO ou un achat unique et vérifiez le prix dans la fenêtre d’achat.",
          "Téléchargez un modèle en ligne ; la liste montre ce que votre appareil peut exécuter.",
          "Réglez le prompt système, la température et le top-p, puis discutez hors ligne."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Ce qu’il vous faut",
        content: [
          "**Privacy AI demande iOS ou iPadOS 17.0 ou ultérieur, ou macOS 14.0 ou ultérieur sur un Mac avec une puce Apple M1 ou plus récente.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "iPhone et iPad",
            "Ce que disent les sources": "iOS ou iPadOS 17.0 ou ultérieur"
          },
          {
            "Élément": "Mac",
            "Ce que disent les sources": "macOS 14.0 ou ultérieur, puce Apple M1 ou plus récente"
          },
          {
            "Élément": "Modèles",
            "Ce que disent les sources": "Selon le créateur, affichés seulement s’ils tournent sur votre appareil ; un inclus"
          },
          {
            "Élément": "Stockage",
            "Ce que disent les sources": "L’app fait environ 1 Go, plus chaque modèle téléchargé"
          },
          {
            "Élément": "Abonnement",
            "Ce que disent les sources": "Un abonnement PRO ou un achat unique débloque les autres modèles ; Partage familial selon le créateur"
          },
          {
            "Élément": "Langues",
            "Ce que disent les sources": "Anglais et espagnol selon la fiche du store"
          }
        ],
        note: "Aucun chiffre de vitesse, de mémoire ou de batterie n’a été trouvé ; les performances sur votre appareil sont inconnues."
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: [
          "**Selon l’éditeur, les modèles sont téléchargés sur l’appareil et y sont exécutés.**"
        ],
        items: [
          "Le site cite LLaMA, Mistral, Phi3, StableLM et Gemma2.",
          "La liste dépend de l’appareil ; l’éditeur la dit régulièrement mise à jour.",
          "L’éditeur indique que les modèles sont quantifiés pour les appareils Apple à mémoire limitée."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions confirmées par les sources",
        content: [
          "**La liste suit la fiche du store et le site de l’éditeur.**"
        ],
        items: [
          "**Discussion locale.** Selon la FAQ, on peut discuter avec des modèles ouverts téléchargés sans connexion internet une fois un modèle présent sur l’appareil.",
          "**Choix du modèle.** Une liste de modèles ouverts qui dépend de l’appareil ; le site cite LLaMA, Mistral, Phi3, StableLM et Gemma2.",
          "**Réglages.** La température d’échantillonnage, le prompt système et la valeur Top-p sont modifiables, selon le site.",
          "**Un achat, tous les appareils.** Selon la FAQ, le déblocage vaut sur tous les appareils compatibles et l’abonnement prend en charge le Partage familial.",
          "**Écran de confidentialité.** Les notes de la version 4.2.6 disent qu’un écran de confidentialité masque vos données dans le sélecteur d’apps.",
          "**Pas de compte.** La politique dit qu’aucun compte ni inscription n’est nécessaire."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "Discuter avec un modèle téléchargé en avion ou sans réseau.",
          "Fixer un rôle ou un ton avec un prompt système.",
          "Baisser la température pour des réponses plus régulières, ou l’augmenter pour plus de variété.",
          "Partager l’abonnement avec la famille via le partage familial."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Attendre tous les modèles gratuitement.** Selon la FAQ, un seul est inclus.",
          "**Passer hors ligne avant de télécharger.** Le premier téléchargement exige internet.",
          "**Se fier au prix du site.** Le store affiche d’autres montants : vérifiez la fenêtre d’achat.",
          "**Chercher un modèle que l’appareil ne peut pas exécuter.** L’application le masque."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon sa politique de confidentialité, datée du 17 août 2024, Privacy AI ne collecte aucune donnée, n’exige pas de compte, traite les paiements uniquement via l’App Store et cite Lottie, une bibliothèque d’animations, comme seul composant tiers.** L’étiquette de confidentialité de l’App Store indique « Données non collectées », et le créateur affirme qu’aucune donnée ne quitte l’appareil.",
          "Les sources lues ne disent pas d’où les fichiers de modèles sont téléchargés ; cette étape reste donc ouverte dans le flux de données. La politique dit que l’app s’adresse aux utilisateurs de 13 ans et plus, alors que le store indique 16+. La politique est antérieure à la version 2026 de l’app et ne décrit peut-être pas tout ce que fait la version actuelle."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il s’adresse",
        items: [
          "**Les possesseurs d’iPhone, d’iPad ou de Mac qui veulent une app de discussion simple** pour des modèles ouverts téléchargés et acceptent de payer pour plus d’un modèle.",
          "**Ceux qui tiennent à un seul achat pour tous leurs appareils,** puisque le créateur dit que le déblocage vaut sur tous les appareils compatibles.",
          "**Ceux qui veulent une app sans aucun achat** devraient d’abord comparer les alternatives ci-dessous, car un seul modèle est inclus."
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
            App: "[Locally AI](/fr/power-local-llm/locally-ai-review)",
            Plateformes: "iPhone, iPad, Mac",
            "Prix / licence": "Gratuit / code fermé",
            "Différence clé": "Exécute des modèles ouverts sur l’appareil via MLX ; aucun achat intégré listé lors de l’examen"
          },
          {
            App: "[Pocket AI](/fr/power-local-llm/pocket-ai-review)",
            Plateformes: "iPhone",
            "Prix / licence": "Niveau gratuit / code fermé",
            "Différence clé": "App de discussion locale pour iOS avec niveau gratuit et catalogue de modèles"
          },
          {
            App: "[Private Mind](/fr/power-local-llm/private-mind-review)",
            Plateformes: "iPhone, Android",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "App de discussion hors ligne open source avec questions sur documents sur l’appareil"
          },
          {
            App: "[KernelAI](/fr/power-local-llm/kernelai-review)",
            Plateformes: "iPhone, iPad, Android",
            "Prix / licence": "Gratuit / code fermé",
            "Différence clé": "App de discussion qui télécharge des modèles ouverts et les exécute sur le téléphone"
          }
        ],
        note: "Les détails des concurrents changent souvent ; vérifiez le prix, la licence et les plateformes actuels sur la fiche de chaque app."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Privacy AI est-elle gratuite ?",
            a: "Le téléchargement est gratuit et, selon le créateur, un modèle est inclus. Les autres exigent un abonnement PRO ou un achat unique ; l’App Store américain liste des achats intégrés à partir de $1.99, tandis que le site affiche des prix mensuels et annuels plus bas."
          },
          {
            q: "Privacy AI collecte-t-elle mes données ?",
            a: "Selon le créateur, non : sa politique dit qu’elle ne collecte aucune donnée et n’exige pas de compte, et l’étiquette du store indique « Données non collectées ». La politique est datée du 17 août 2024."
          },
          {
            q: "Sur quels appareils Privacy AI fonctionne-t-elle ?",
            a: "Selon la fiche du store, sur iPhone et iPad sous iOS ou iPadOS 17.0 ou ultérieur, et sur un Mac sous macOS 14.0 ou ultérieur avec une puce Apple M1 ou plus récente. Selon le créateur, l’app n’affiche que les modèles qui peuvent tourner sur votre appareil."
          },
          {
            q: "Puis-je partager l’abonnement avec ma famille ?",
            a: "Selon la FAQ du créateur, l’abonnement prend en charge le Partage familial. Le store dit que certains achats intégrés peuvent être partagés avec un groupe familial."
          },
          {
            q: "Quelle est la dernière version de Privacy AI ?",
            a: "L’App Store indique la version 4.2.6, datée du 12 octobre 2026. Vérifié le 1er janvier 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Privacy AI convient aux possesseurs d’iPhone, d’iPad et de Mac qui veulent discuter hors ligne avec leur propre prompt système et leurs réglages, avec un seul déblocage pour tous les appareils selon l’éditeur. Essayez d’abord le modèle inclus. Vérifiez le prix dans la fenêtre d’achat ; la politique de confidentialité date du 17 août 2024, et ni dépôt de code source ni source des modèles n’a été trouvé."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Privacy AI sur l’App Store](https://apps.apple.com/fr/app/privacy-ai-offline-chat-bot/id6526463185) — version 4.2.6, achats intégrés, exigences et notes de version, vérifiés le 1er janvier 2027.",
          "[Site de Privacy AI](https://privacyai.app) — présentation du produit, vérifiée le 1er janvier 2027.",
          "[Page de tarifs de Privacy AI](https://privacyai.app/our-pricing-plans/) — prix des formules et FAQ, vérifiés le 1er janvier 2027.",
          "[FAQ de Privacy AI](https://privacyai.app/frequently-asked-questions/) — modèles, appareils et Partage familial.",
          "[Politique de confidentialité de Privacy AI](https://privacyai.app/privacypolicy/) — dernière mise à jour le 17 août 2024.",
          "[Conditions générales de Privacy AI](https://privacyai.app/terms-and-conditions/) — paiements et responsabilité."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis Locally AI](/fr/power-local-llm/locally-ai-review) — une app gratuite pour modèles ouverts sur iPhone, iPad et Mac.",
          "[Avis Pocket AI](/fr/power-local-llm/pocket-ai-review) — une app de discussion locale pour iOS.",
          "[Avis Private Mind](/fr/power-local-llm/private-mind-review) — une app de discussion hors ligne open source pour iPhone et Android.",
          "[Avis KernelAI](/fr/power-local-llm/kernelai-review) — une app de discussion qui exécute des modèles ouverts sur le téléphone."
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
    title: "Privacy AIレビュー：設定を調整できる端末内AI",
    seoTitle: "Privacy AIレビュー：設定を調整できる端末内AI",
    intro: "Privacy AIはiPhone、iPad、Mac向けのチャットアプリです。開発者によると、ダウンロードしたオープンモデルを端末上で動かし、その後はインターネットなしで使えます。[App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185)によるとバージョン4.2.6は2026年10月12日付です。",
    metaDescription: "Privacy AIレビュー。iPhone、iPad、Macのオフラインチャットで、温度、top-p、システムプロンプトを調整可能。モデル1つが付属し、料金と導入手順も紹介します。",
    twitterDescription: "Privacy AIレビュー：iPhone、iPad、Macでオープンモデルをオフライン実行し、温度やtop-pを自分で調整できます。",
    audience: "Privacy AI が無料で何を含むか、他のモデルにいくらかかるか、何が端末の外に出るか、情報源が確認していない点は何かを知りたいiPhone・iPad・Macユーザー。",
    readTime: "7分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Privacy AI レビュー",
    targetKeywords: [
      "privacy ai レビュー",
      "privacy ai アプリ",
      "privacy ai offline chat bot",
      "privacy ai iphone",
      "privacy ai mac",
      "privacy ai pro サブスク",
      "privacy ai founders 買い切り"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**Privacy AIではオフラインのチャットモデルを自分で調整できます。[公式サイト](https://privacyai.app)によると、iPhone、iPad、Macでシステムプロンプト、サンプリング温度、top-pを設定できます。** アプリには端末で動くモデルだけが表示されます。1つは付属し、他はサブスクリプションか買い切りが必要です。",
    quickAnswerTop: {
      ja: {
        question: "Privacy AIは無料ですか。",
        answer: "開発元によるとダウンロードは無料でモデルが1つ付属し、他のモデルはPROのサブスクリプションか買い切りが必要です。強みは、システムプロンプト、温度、top-pを調整できることです。",
        bullets: [
          "日本のApp Storeには、アプリ内課金としてPRO Monthly-Accessが¥140で掲載されています。",
          "公式サイトの料金ページには月額$0.99、年額$9.99、期間限定とされる買い切りのFounders $14.99が表示されています。",
          "アプリはiOSまたはiPadOS 17.0以降のiPhone・iPad、およびmacOS 14.0以降でApple M1チップ以降のMacで動きます。",
          "確認したプライバシーポリシーは2024年8月17日付で、2026年のアプリバージョンより古いものです。"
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
        label: "Privacy AI をインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Privacy AI とは？",
        anchor: "what-is-privacy-ai"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Privacy AIの導入手順",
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
        label: "情報源で確認できた機能",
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
            text: "Privacy AI は、開発者によると、ダウンロードしたオープンモデルを端末上で動かし、データを収集しないiPhone・iPad・Mac用のチャットアプリです。"
          },
          {
            type: "plain-terms",
            text: "アプリを入れ、同梱モデルを使い、他のモデルが欲しければAppleを通じて支払います。開発者によると、データは端末の外に出ません。"
          }
        ],
        items: [
          "強み：公式サイトによると、端末で動くモデルのシステムプロンプト、温度、top-pを自分で設定可能。",
          "最終更新：App Storeによるとバージョン4.2.6（2026年10月12日）。初公開は2024年7月23日。",
          "価格：ダウンロードは無料でモデルは1つ付属。他はサブスクか買い切りが必要で、ストアと公式サイトで金額が異なります。",
          "対応環境：iPhoneとiPad（iOSまたはiPadOS 17.0以降）、Mac（macOS 14.0以降、Apple M1以降）。ストアの記載です。",
          "開発元：ストア掲載によると個人の開発者です。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはPrivacy AIを実機で試していません。プライバシー、オフライン動作、品質に関する記述は開発元の説明です（ストア掲載、公式サイト、プライバシーポリシーを2027年1月1日に確認）。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Privacy AI をインストールする前に",
        content: "**Privacy AI が含むモデルは1つだけです。頼る前に、他のモデルの料金とプライバシーポリシーの古さを確認してください。**",
        items: [
          "ストアの説明が前面に出していない点：[FAQ](https://privacyai.app/frequently-asked-questions/)によると、アプリには標準でLLMが1つ付属し、他のすべてにはサブスクか一括払いが必要です。",
          "既知の制限：公式サイトの[料金ページ](https://privacyai.app/our-pricing-plans/)は月額$0.99、年額$9.99、買い切り$14.99ですが、日本のストアはPRO Monthly-Accessを¥140で掲載しています。購入画面で価格を確認してください。",
          "注意点：[プライバシーポリシー](https://privacyai.app/privacypolicy/)は2024年8月17日付で、ストアの年齢区分は16+（不適切な表現や下品なユーモア）ですが、ポリシーは13歳以上としています。",
          "代替：[Locally AI](/ja/power-local-llm/locally-ai-review)、[Pocket AI](/ja/power-local-llm/pocket-ai-review)、[Private Mind](/ja/power-local-llm/private-mind-review)、[KernelAI](/ja/power-local-llm/kernelai-review)。"
        ]
      },
      overview: {
        id: "what-is-privacy-ai",
        title: "Privacy AI とは？",
        content: [
          "**Privacy AI は、開発者によるとオープンな言語モデルをダウンロードし、iPhone・iPad・Mac自体の上で動かすチャットアプリです。** 公式サイトはLLaMA、Mistral、Phi3、StableLM、Gemma2を例に挙げ、アプリはお使いの端末で動くモデルだけを表示するとし、サンプリング温度、システムプロンプト、Top-p値を調整できると説明しています。アプリ内の現在のモデル一覧はPromptQuorumでは確認していません。",
          "[App Store](https://apps.apple.com/jp/app/privacy-ai-offline-chat-bot/id6526463185)で個人開発者が販売し、[privacyai.app](https://privacyai.app)で説明されています。開発者の[概要ページ](https://privacyai.app/about/)は、クラウドサーバーもデータ収集もなく、1回の購入がすべての端末で使えるとしています。ソースコードのリポジトリは見つかりませんでした。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Privacy AI はApp Storeからインストールします。ほかのダウンロード方法は案内されていません。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "iPhone・iPad・Mac",
            "入手方法": "[App Storeの掲載ページ](https://apps.apple.com/jp/app/privacy-ai-offline-chat-bot/id6526463185)"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[privacyai.app](https://privacyai.app)"
          },
          {
            "項目": "料金ページ",
            "入手方法": "[privacyai.app/our-pricing-plans](https://privacyai.app/our-pricing-plans/)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[privacyai.app/privacypolicy](https://privacyai.app/privacypolicy/)"
          },
          {
            "項目": "日本のApp Storeの価格",
            "入手方法": "ダウンロードは無料、アプリ内課金は掲載情報で¥140から"
          }
        ],
        note: "確認したバージョン：4.2.6。App Storeの照会では2026年10月12日付で、確認時点での開発元の最新アップデートです。アプリ本体は掲載情報で約1 GBで、追加モデルは別です。ストアにはvisionOS版も掲載されていますが、このレビューでは扱いません。公式サイトの価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      setup: {
        id: "setup",
        title: "Privacy AIの導入手順",
        content: [
          "**手順は開発元の[FAQ](https://privacyai.app/frequently-asked-questions/)と公式サイトに沿っています。**"
        ],
        numberedItems: [
          "iPhone、iPad、Macの[App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185)からPrivacy AIをインストールします。",
          "まず付属モデルで試します。",
          "他のモデルを使うにはPROのサブスクリプションか買い切りを選び、購入画面で価格を確認します。",
          "オンラインの状態でモデルをダウンロードします。一覧には端末で動くものが表示されます。",
          "システムプロンプト、温度、top-pを調整し、オフラインでチャットします。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "必要な環境",
        content: [
          "**Privacy AI にはiOSまたはiPadOS 17.0以降、またはApple M1チップ以降のMacでmacOS 14.0以降が必要です。**"
        ],
        columns: [
          "項目",
          "情報源の記載"
        ],
        rows: [
          {
            "項目": "iPhoneとiPad",
            "情報源の記載": "iOSまたはiPadOS 17.0以降"
          },
          {
            "項目": "Mac",
            "情報源の記載": "macOS 14.0以降、Apple M1チップ以降"
          },
          {
            "項目": "モデル",
            "情報源の記載": "開発者によると端末で動くものだけ表示。1つは同梱"
          },
          {
            "項目": "ストレージ",
            "情報源の記載": "アプリは約1 GB、ダウンロードするモデルごとに追加"
          },
          {
            "項目": "サブスク",
            "情報源の記載": "PROサブスクか買い切りで他のモデルが解放。ファミリー共有は開発者の説明"
          },
          {
            "項目": "言語",
            "情報源の記載": "英語とスペイン語（ストア掲載情報）"
          }
        ],
        note: "速度、メモリ、バッテリーの数値は見つからなかったため、お使いの端末での性能は不明です。"
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: [
          "**開発元によると、モデルは端末にダウンロードして端末上で実行します。**"
        ],
        items: [
          "公式サイトはLLaMA、Mistral、Phi3、StableLM、Gemma2を挙げています。",
          "一覧は端末により異なり、開発元は定期的に更新すると説明しています。",
          "開発元は、メモリの限られたApple端末向けに量子化していると述べています。"
        ]
      },
      features: {
        id: "key-features",
        title: "情報源で確認できた機能",
        content: [
          "**以下はストア掲載と開発元の公式サイトに沿っています。**"
        ],
        items: [
          "**ローカルチャット。** FAQによると、モデルが端末に入ればインターネット接続なしでダウンロード済みのオープンモデルとチャットできます。",
          "**モデルの選択。** 端末に応じたオープンモデルの一覧で、公式サイトはLLaMA、Mistral、Phi3、StableLM、Gemma2を挙げています。",
          "**設定。** 公式サイトによると、サンプリング温度、システムプロンプト、Top-p値を変更できます。",
          "**1回の購入で全端末。** FAQによると、解放は対応するすべての端末で有効で、サブスクはファミリー共有に対応します。",
          "**プライバシー画面。** 4.2.6のリリースノートによると、アプリスイッチャーでデータを隠すプライバシー画面があります。",
          "**アカウント不要。** ポリシーによると、アカウントも登録も不要です。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        items: [
          "機内や圏外で、ダウンロード済みモデルと会話する。",
          "システムプロンプトで役割や口調を固定する。",
          "温度を下げて安定した回答に、上げて多様な回答にする。",
          "ファミリー共有でサブスクリプションを家族と使う。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        items: [
          "**すべてのモデルが無料だと思う。**FAQによると付属は1つです。",
          "**ダウンロード前にオフラインになる。**最初のモデル取得には接続が必要です。",
          "**公式サイトの価格を当てにする。**ストアの金額は異なるため、購入画面を確認します。",
          "**端末で動かないモデルを探す。**アプリには表示されません。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**2024年8月17日付のプライバシーポリシーによると、Privacy AI はデータを収集せず、アカウントも不要で、支払いはApp Store経由のみ、第三者コンポーネントとして挙げるのはアニメーション用ライブラリのLottieだけです。** App Storeのプライバシー表示は「データの収集なし」で、開発者はデータが端末の外に出ないと述べています。",
          "確認した情報源には、モデルファイルのダウンロード元が書かれていません。そのためデータの流れのうちダウンロードの段階は不明のままです。ポリシーは13歳以上向けとしていますが、ストアは16+です。ポリシーは2026年のアプリバージョンより古く、現行バージョンの動作をすべて説明しているとは限りません。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**iPhone・iPad・Macを持ち、シンプルなチャットアプリを求める人。** ダウンロードしたオープンモデルを使い、複数のモデルに支払ってもよい人。",
          "**1回の購入を全端末で使いたい人。** 開発者によると、解放は対応するすべての端末で有効です。",
          "**購入なしで使えるアプリを探す人。** モデルが1つしか付属しないので、先に下の代替アプリを比べてください。"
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
            "アプリ": "[Locally AI](/ja/power-local-llm/locally-ai-review)",
            "対応環境": "iPhone、iPad、Mac",
            "価格／ライセンス": "無料／クローズドソース",
            "主な違い": "MLXでオープンモデルを端末上で実行。確認時にアプリ内課金の掲載なし"
          },
          {
            "アプリ": "[Pocket AI](/ja/power-local-llm/pocket-ai-review)",
            "対応環境": "iPhone",
            "価格／ライセンス": "無料枠あり／クローズドソース",
            "主な違い": "無料枠とモデルカタログを備えたiOS向けのローカルチャットアプリ"
          },
          {
            "アプリ": "[Private Mind](/ja/power-local-llm/private-mind-review)",
            "対応環境": "iPhone、Android",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "端末上で書類に質問できるオープンソースのオフラインチャットアプリ"
          },
          {
            "アプリ": "[KernelAI](/ja/power-local-llm/kernelai-review)",
            "対応環境": "iPhone、iPad、Android",
            "価格／ライセンス": "無料／クローズドソース",
            "主な違い": "オープンモデルをダウンロードしてスマホ上で動かすチャットアプリ"
          }
        ],
        note: "競合の情報は頻繁に変わります。価格、ライセンス、対応環境は各アプリの掲載ページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Privacy AI は無料ですか？",
            a: "ダウンロードは無料で、開発者によるとモデルが1つ含まれます。他のモデルにはPROサブスクか買い切りが必要で、日本のストアはアプリ内課金を¥140から掲載していますが、公式サイトは別の金額を示しています。"
          },
          {
            q: "Privacy AI は私のデータを収集しますか？",
            a: "開発者によると収集しません。ポリシーはデータを収集せずアカウントも不要としており、ストアのラベルは「データの収集なし」です。ポリシーは2024年8月17日付です。"
          },
          {
            q: "Privacy AI はどの端末で動きますか？",
            a: "ストアの掲載情報によると、iOSまたはiPadOS 17.0以降のiPhoneとiPad、およびmacOS 14.0以降でApple M1チップ以降のMacです。開発者によると、アプリは端末で動くモデルだけを表示します。"
          },
          {
            q: "サブスクを家族と共有できますか？",
            a: "開発者のFAQによると、サブスクはファミリー共有に対応します。ストアには、一部のアプリ内課金はファミリーグループで共有できる場合があると書かれています。"
          },
          {
            q: "Privacy AI の最新バージョンは？",
            a: "App Storeではバージョン4.2.6（2026年10月12日付）です。2027年1月1日に確認しました。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "Privacy AIは、独自のシステムプロンプトとサンプリング設定でオフラインチャットをしたいiPhone、iPad、Macの利用者に向いています（開発元によると購入は全端末で有効）。まず付属モデルを試してください。価格は購入画面で確認しましょう。プライバシーポリシーは2024年8月17日付で、ソースコードのリポジトリやモデルの取得元は見つかりませんでした。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[App StoreのPrivacy AI](https://apps.apple.com/jp/app/privacy-ai-offline-chat-bot/id6526463185)：バージョン4.2.6、アプリ内課金、要件、リリースノート（2027年1月1日確認）。",
          "[Privacy AI公式サイト](https://privacyai.app)：製品概要（2027年1月1日確認）。",
          "[Privacy AIの料金ページ](https://privacyai.app/our-pricing-plans/)：プランの価格とFAQ（2027年1月1日確認）。",
          "[Privacy AIのFAQ](https://privacyai.app/frequently-asked-questions/)：モデル、端末、ファミリー共有。",
          "[Privacy AIのプライバシーポリシー](https://privacyai.app/privacypolicy/)：2024年8月17日更新。",
          "[Privacy AIの利用規約](https://privacyai.app/terms-and-conditions/)：支払いと責任。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Locally AI レビュー](/ja/power-local-llm/locally-ai-review)：iPhone・iPad・Mac向けにオープンモデルを動かす無料アプリ。",
          "[Pocket AI レビュー](/ja/power-local-llm/pocket-ai-review)：iOS向けのローカルチャットアプリ。",
          "[Private Mind レビュー](/ja/power-local-llm/private-mind-review)：iPhoneとAndroid向けのオープンソースのオフラインチャットアプリ。",
          "[KernelAI レビュー](/ja/power-local-llm/kernelai-review)：オープンモデルをスマホ上で動かすチャットアプリ。"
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
    title: "Privacy AI Análise: chat offline com seus ajustes",
    seoTitle: "Privacy AI Análise: chat offline com seus ajustes",
    intro: "O Privacy AI é um app de chat para iPhone, iPad e Mac que, segundo o criador, executa no aparelho modelos abertos baixados e depois funciona sem internet. A versão 4.2.6 é de 12 de outubro de 2026 segundo a [App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185).",
    metaDescription: "Análise do Privacy AI: chat offline no iPhone, iPad e Mac com temperatura, top-p e prompt de sistema ajustáveis. Um modelo incluído; preços e uso.",
    twitterDescription: "Análise do Privacy AI: modelos abertos offline no iPhone, iPad e Mac, com sua temperatura, top-p e prompt de sistema.",
    audience: "Donos de iPhone, iPad e Mac que querem saber o que o Privacy AI inclui de graça, quanto custam os outros modelos, o que sai do aparelho e quais afirmações as fontes deixam sem confirmação.",
    readTime: "7 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do Privacy AI",
    targetKeywords: [
      "análise privacy ai",
      "app privacy ai",
      "privacy ai offline chat bot",
      "privacy ai iphone",
      "privacy ai mac",
      "privacy ai assinatura pro",
      "privacy ai compra fundador"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**No Privacy AI você ajusta o modelo de chat offline do seu jeito: segundo o [site](https://privacyai.app), dá para definir o prompt de sistema, a temperatura e o top-p no iPhone, iPad ou Mac.** O app só mostra modelos que seu aparelho consegue executar. Um modelo vem incluído; os outros exigem assinatura ou compra única.",
    quickAnswerTop: {
      pt: {
        question: "O Privacy AI é gratuito?",
        answer: "O download é gratuito e inclui um modelo, segundo o desenvolvedor; os outros exigem assinatura PRO ou compra única. O ponto forte é o controle: prompt de sistema, temperatura e top-p são ajustáveis.",
        bullets: [
          "A App Store do Brasil lista entre as compras dentro do app o PRO Monthly-Access por R$ 1,90.",
          "A página de preços do site mostra $0.99 por mês, $9.99 por ano e uma compra única Founders de $14.99 descrita como oferta por tempo limitado.",
          "O app roda em iPhone e iPad com iOS ou iPadOS 17.0 ou superior, e em um Mac com macOS 14.0 ou superior e chip Apple M1 ou mais novo.",
          "A política de privacidade lida é datada de 17 de agosto de 2024, anterior à versão de 2026 do app."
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
        label: "Antes de instalar o Privacy AI",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Privacy AI?",
        anchor: "what-is-privacy-ai"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o Privacy AI",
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
        label: "Recursos confirmados pelas fontes",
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
            text: "O Privacy AI é um app de chat para iPhone, iPad e Mac que, segundo o criador, executa modelos abertos baixados no aparelho e não coleta dados."
          },
          {
            type: "plain-terms",
            text: "Você instala o app, usa o modelo incluído e paga pela Apple se quiser os outros; segundo o criador, nenhum dado sai do aparelho."
          }
        ],
        items: [
          "Destaque: segundo o site, prompt de sistema, temperatura e top-p próprios para modelos que rodam no aparelho.",
          "Última atualização: versão 4.2.6 de 12 de outubro de 2026 segundo a App Store; primeiro lançamento em 23 de julho de 2024.",
          "Preço: download grátis com um modelo; os outros exigem assinatura ou compra única, e a loja e o site indicam valores diferentes.",
          "Plataformas: iPhone e iPad (iOS ou iPadOS 17.0 ou superior) e Mac (macOS 14.0 ou superior, Apple M1 ou mais novo), segundo a loja.",
          "Criador: um desenvolvedor individual, segundo a página da loja."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o Privacy AI na prática. O que se diz sobre privacidade, uso offline e qualidade é do desenvolvedor (página da loja, site e política de privacidade, consultados em 1º de janeiro de 2027)."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Privacy AI",
        content: "**O Privacy AI inclui só um modelo; confira quanto custam os outros e a idade da política de privacidade antes de confiar nele.**",
        items: [
          "O que o texto da loja não destaca: segundo o [FAQ](https://privacyai.app/frequently-asked-questions/), o app «vem por padrão com um LLM» e todos os outros exigem assinatura ou pagamento único.",
          "Limite conhecido: a [página de preços](https://privacyai.app/our-pricing-plans/) do site mostra $0.99 por mês, $9.99 por ano e $14.99 únicos, enquanto a loja do Brasil lista o PRO Monthly-Access por R$ 1,90; confirme o preço na janela de compra.",
          "Cuidado: a [política de privacidade](https://privacyai.app/privacypolicy/) é datada de 17 de agosto de 2024, e a loja classifica o app como 16+ (palavrões ou humor grosseiro), enquanto a política diz 13+.",
          "Alternativas: [Locally AI](/pt/power-local-llm/locally-ai-review), [Pocket AI](/pt/power-local-llm/pocket-ai-review), [Private Mind](/pt/power-local-llm/private-mind-review) ou [KernelAI](/pt/power-local-llm/kernelai-review)."
        ]
      },
      overview: {
        id: "what-is-privacy-ai",
        title: "O que é o Privacy AI?",
        content: [
          "**O Privacy AI é um app de chat que, segundo o criador, baixa modelos de linguagem abertos e os executa no próprio iPhone, iPad ou Mac.** O site cita LLaMA, Mistral, Phi3, StableLM e Gemma2 como exemplos, diz que o app mostra só os modelos que podem rodar no seu aparelho e permite ajustar a temperatura de amostragem, o prompt de sistema e o valor Top-p. A PromptQuorum não viu a lista atual de modelos dentro do app.",
          "Ele é vendido na [App Store](https://apps.apple.com/br/app/privacy-ai-offline-chat-bot/id6526463185) por um desenvolvedor individual e descrito em [privacyai.app](https://privacyai.app). A [página «Sobre»](https://privacyai.app/about/) do criador diz que não há servidores na nuvem nem coleta de dados, e que uma compra vale em todos os seus aparelhos. Nenhum repositório de código-fonte foi encontrado."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**O Privacy AI é instalado pela App Store; nenhum outro download é oferecido.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "iPhone, iPad, Mac",
            "Como obter": "[Página da App Store](https://apps.apple.com/br/app/privacy-ai-offline-chat-bot/id6526463185)"
          },
          {
            "Opção": "Site",
            "Como obter": "[privacyai.app](https://privacyai.app)"
          },
          {
            "Opção": "Página de preços",
            "Como obter": "[privacyai.app/our-pricing-plans](https://privacyai.app/our-pricing-plans/)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[privacyai.app/privacypolicy](https://privacyai.app/privacypolicy/)"
          },
          {
            "Opção": "Preço na App Store do Brasil",
            "Como obter": "Download grátis; compras dentro do app a partir de R$ 1,90 segundo a página"
          }
        ],
        note: "Versão analisada: 4.2.6, de 12 de outubro de 2026 segundo a consulta à App Store, que é a última atualização do criador no momento da verificação. O app tem cerca de 1 GB segundo a página, antes de qualquer modelo extra. A loja também lista uma versão para visionOS; esta análise não a cobre. Os preços do site estão em dólares americanos. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Privacy AI",
        content: [
          "**Os passos seguem as [perguntas frequentes](https://privacyai.app/frequently-asked-questions/) e o site do desenvolvedor.**"
        ],
        numberedItems: [
          "Instale o Privacy AI pela [App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185) no iPhone, iPad ou Mac.",
          "Comece com o modelo incluído.",
          "Para outros modelos, escolha assinatura PRO ou compra única e confira o preço na janela de compra.",
          "Baixe um modelo com internet; a lista mostra o que seu aparelho consegue rodar.",
          "Ajuste o prompt de sistema, a temperatura e o top-p e converse offline."
        ]
      },
      requirements: {
        id: "requirements",
        title: "O que você precisa",
        content: [
          "**O Privacy AI precisa de iOS ou iPadOS 17.0 ou superior, ou macOS 14.0 ou superior em um Mac com chip Apple M1 ou mais novo.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "iPhone e iPad",
            "O que dizem as fontes": "iOS ou iPadOS 17.0 ou superior"
          },
          {
            Item: "Mac",
            "O que dizem as fontes": "macOS 14.0 ou superior, chip Apple M1 ou mais novo"
          },
          {
            Item: "Modelos",
            "O que dizem as fontes": "Segundo o criador, só aparecem os que rodam no seu aparelho; um incluído"
          },
          {
            Item: "Armazenamento",
            "O que dizem as fontes": "O app tem cerca de 1 GB, mais cada modelo baixado"
          },
          {
            Item: "Assinatura",
            "O que dizem as fontes": "Assinatura PRO ou compra única libera os outros modelos; Compartilhamento em Família segundo o criador"
          },
          {
            Item: "Idiomas",
            "O que dizem as fontes": "Inglês e espanhol segundo a página da loja"
          }
        ],
        note: "Não foram encontrados números de velocidade, memória ou bateria; o desempenho no seu aparelho é desconhecido."
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: [
          "**Segundo o desenvolvedor, os modelos são baixados para o aparelho e rodam nele.**"
        ],
        items: [
          "O site cita LLaMA, Mistral, Phi3, StableLM e Gemma2.",
          "A lista depende do aparelho; o desenvolvedor diz que é atualizada com frequência.",
          "O desenvolvedor informa que os modelos são quantizados para aparelhos Apple com memória limitada."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos confirmados pelas fontes",
        content: [
          "**A lista segue a página da loja e o site do desenvolvedor.**"
        ],
        items: [
          "**Chat local.** Segundo o FAQ, dá para conversar com modelos abertos baixados sem conexão com a internet depois que um modelo está no aparelho.",
          "**Escolha de modelo.** Uma lista de modelos abertos que depende do aparelho; o site cita LLaMA, Mistral, Phi3, StableLM e Gemma2.",
          "**Ajustes.** A temperatura de amostragem, o prompt de sistema e o valor Top-p podem ser alterados, segundo o site.",
          "**Uma compra, todos os aparelhos.** Segundo o FAQ, a liberação vale em todos os aparelhos compatíveis e a assinatura aceita o Compartilhamento em Família.",
          "**Tela de privacidade.** As notas da versão 4.2.6 dizem que uma tela de privacidade oculta seus dados no seletor de apps.",
          "**Sem conta.** A política diz que não é preciso conta nem cadastro."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "Conversar com um modelo baixado no avião ou sem sinal.",
          "Definir um papel ou tom com um prompt de sistema.",
          "Baixar a temperatura para respostas mais estáveis ou aumentar para mais variedade.",
          "Dividir a assinatura com a família pelo Compartilhamento Familiar."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Esperar todos os modelos de graça.** Segundo as perguntas frequentes, só um vem incluído.",
          "**Ficar offline antes de baixar.** O primeiro download precisa de internet.",
          "**Confiar no preço do site.** A loja mostra outros valores: veja a janela de compra.",
          "**Procurar um modelo que o aparelho não roda.** O app o esconde."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo a política de privacidade, datada de 17 de agosto de 2024, o Privacy AI não coleta dados, não exige conta, processa pagamentos apenas pela App Store e cita o Lottie, uma biblioteca de animações, como único componente de terceiros.** O rótulo de privacidade da App Store diz «Dados não coletados», e o criador afirma que nenhum dado sai do aparelho.",
          "As fontes lidas não dizem de onde os arquivos dos modelos são baixados; essa etapa fica em aberto no fluxo de dados. A política diz que o app é para usuários a partir de 13 anos, enquanto a loja indica 16+. A política é anterior à versão de 2026 do app e talvez não descreva tudo o que a versão atual faz."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Donos de iPhone, iPad ou Mac que querem um app de chat simples** para modelos abertos baixados e aceitam pagar por mais de um modelo.",
          "**Quem valoriza uma só compra para todos os aparelhos,** já que o criador diz que a liberação vale em todos os compatíveis.",
          "**Quem quer um app sem nenhuma compra** deve comparar antes as alternativas abaixo, porque só um modelo está incluído."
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
            App: "[Locally AI](/pt/power-local-llm/locally-ai-review)",
            Plataformas: "iPhone, iPad, Mac",
            "Preço / licença": "Grátis / código fechado",
            "Diferença principal": "Executa modelos abertos no aparelho via MLX; sem compras dentro do app listadas na análise"
          },
          {
            App: "[Pocket AI](/pt/power-local-llm/pocket-ai-review)",
            Plataformas: "iPhone",
            "Preço / licença": "Nível grátis / código fechado",
            "Diferença principal": "App de chat local para iOS com nível grátis e catálogo de modelos"
          },
          {
            App: "[Private Mind](/pt/power-local-llm/private-mind-review)",
            Plataformas: "iPhone, Android",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "App de chat offline de código aberto com perguntas sobre documentos no aparelho"
          },
          {
            App: "[KernelAI](/pt/power-local-llm/kernelai-review)",
            Plataformas: "iPhone, iPad, Android",
            "Preço / licença": "Grátis / código fechado",
            "Diferença principal": "App de chat que baixa modelos abertos e os executa no celular"
          }
        ],
        note: "Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Privacy AI é grátis?",
            a: "O download é grátis e, segundo o criador, um modelo está incluído. Os outros exigem assinatura PRO ou compra única; a loja do Brasil lista compras dentro do app a partir de R$ 1,90, enquanto o site mostra outros valores."
          },
          {
            q: "O Privacy AI coleta meus dados?",
            a: "Segundo o criador, não: a política diz que não coleta dados nem exige conta, e o rótulo da loja diz «Dados não coletados». A política é datada de 17 de agosto de 2024."
          },
          {
            q: "Em quais aparelhos o Privacy AI roda?",
            a: "Segundo a página da loja, em iPhone e iPad com iOS ou iPadOS 17.0 ou superior, e em um Mac com macOS 14.0 ou superior e chip Apple M1 ou mais novo. Segundo o criador, o app mostra só os modelos que podem rodar no seu aparelho."
          },
          {
            q: "Posso compartilhar a assinatura com minha família?",
            a: "Segundo o FAQ do criador, a assinatura aceita o Compartilhamento em Família. A loja diz que algumas compras dentro do app podem ser compartilhadas com um grupo familiar."
          },
          {
            q: "Qual é a versão mais recente do Privacy AI?",
            a: "A App Store lista a versão 4.2.6, de 12 de outubro de 2026. Verificado em 1º de janeiro de 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "O Privacy AI serve a quem tem iPhone, iPad ou Mac e quer conversar offline com o próprio prompt de sistema e ajustes, com um desbloqueio único para todos os aparelhos segundo o desenvolvedor. Experimente primeiro o modelo incluído. Confira o preço na janela de compra; a política de privacidade é de 17 de agosto de 2024, e não foram encontrados repositório de código nem origem dos downloads de modelos."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Privacy AI na App Store](https://apps.apple.com/br/app/privacy-ai-offline-chat-bot/id6526463185) — versão 4.2.6, compras dentro do app, requisitos e notas da versão, verificados em 1º de janeiro de 2027.",
          "[Site do Privacy AI](https://privacyai.app) — resumo do produto, verificado em 1º de janeiro de 2027.",
          "[Página de preços do Privacy AI](https://privacyai.app/our-pricing-plans/) — preços dos planos e FAQ, verificados em 1º de janeiro de 2027.",
          "[FAQ do Privacy AI](https://privacyai.app/frequently-asked-questions/) — modelos, aparelhos e Compartilhamento em Família.",
          "[Política de privacidade do Privacy AI](https://privacyai.app/privacypolicy/) — última atualização em 17 de agosto de 2024.",
          "[Termos e condições do Privacy AI](https://privacyai.app/terms-and-conditions/) — pagamentos e responsabilidade."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Locally AI](/pt/power-local-llm/locally-ai-review) — um app grátis para modelos abertos em iPhone, iPad e Mac.",
          "[Análise do Pocket AI](/pt/power-local-llm/pocket-ai-review) — um app de chat local para iOS.",
          "[Análise do Private Mind](/pt/power-local-llm/private-mind-review) — um app de chat offline de código aberto para iPhone e Android.",
          "[Análise do KernelAI](/pt/power-local-llm/kernelai-review) — um app de chat que executa modelos abertos no celular."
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
    title: "مراجعة Privacy AI: محادثة دون اتصال بإعداداتك",
    seoTitle: "مراجعة Privacy AI: محادثة دون اتصال بإعداداتك",
    intro: "Privacy AI تطبيق محادثة لأجهزة iPhone وiPad وMac يشغّل بحسب مطوّره نماذج مفتوحة منزَّلة على الجهاز ويعمل بعدها دون إنترنت. الإصدار 4.2.6 مؤرخ في 12 أكتوبر 2026 بحسب [App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185).",
    metaDescription: "مراجعة Privacy AI: محادثة دون اتصال على iPhone وiPad وMac مع ضبط الحرارة وtop-p ونص النظام. نموذج واحد مرفق، مع الأسعار وخطوات الإعداد.",
    twitterDescription: "مراجعة Privacy AI: نماذج مفتوحة دون اتصال على iPhone وiPad وMac مع ضبط الحرارة وtop-p ونص النظام بنفسك.",
    audience: "أصحاب iPhone وiPad وMac الذين يريدون معرفة ما يتضمنه Privacy AI مجاناً، وكم تكلف النماذج الأخرى، وما الذي يغادر الجهاز، وأي ادعاءات لم تؤكدها المصادر.",
    readTime: "7 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Privacy AI",
    targetKeywords: [
      "مراجعة privacy ai",
      "تطبيق privacy ai",
      "privacy ai offline chat bot",
      "privacy ai iphone",
      "privacy ai mac",
      "اشتراك privacy ai pro",
      "شراء privacy ai founders"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**يتيح لك Privacy AI ضبط نموذج المحادثة دون اتصال بنفسك: بحسب [الموقع](https://privacyai.app) يمكنك تحديد نص النظام ودرجة الحرارة وtop-p على iPhone أو iPad أو Mac.** يعرض التطبيق فقط النماذج التي يستطيع جهازك تشغيلها. يأتي بنموذج واحد، وتتطلب البقية اشتراكًا أو شراءً لمرة واحدة.",
    quickAnswerTop: {
      ar: {
        question: "هل Privacy AI مجاني؟",
        answer: "التنزيل مجاني ويتضمن نموذجًا واحدًا بحسب المطوّر، وتتطلب النماذج الأخرى اشتراك PRO أو شراءً لمرة واحدة. ونقطة قوته التحكم: يمكنك ضبط نص النظام والحرارة وtop-p.",
        bullets: [
          "يسرد App Store الأمريكي مشتريات داخل التطبيق منها PRO Monthly-Access بسعر $1.99 وPRO Yearly-Access بسعر $19.99.",
          "تعرض صفحة الأسعار في الموقع $0.99 شهرياً و$9.99 سنوياً وشراءً لمرة واحدة باسم Founders بسعر $14.99 يوصف بأنه عرض محدود المدة.",
          "يعمل التطبيق على iPhone وiPad مع iOS أو iPadOS 17.0 أو أحدث، وعلى Mac مع macOS 14.0 أو أحدث ومعالج Apple M1 أو أحدث.",
          "سياسة الخصوصية التي قرأناها مؤرخة في 17 أغسطس 2024، أي أقدم من إصدار التطبيق لعام 2026."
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
        label: "قبل تثبيت Privacy AI",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Privacy AI؟",
        anchor: "what-is-privacy-ai"
      },
      {
        label: "كيف تحصل عليه",
        anchor: "get-it"
      },
      {
        label: "طريقة إعداد Privacy AI",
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
        label: "الميزات التي أكدتها المصادر",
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
            text: "Privacy AI تطبيق دردشة لـ iPhone وiPad وMac يشغّل، بحسب مطوّره، نماذج مفتوحة منزَّلة على الجهاز ولا يجمع بيانات."
          },
          {
            type: "plain-terms",
            text: "تثبّت التطبيق وتستخدم النموذج المرفق وتدفع عبر Apple إن أردت النماذج الأخرى؛ وبحسب المطوّر لا تغادر أي بيانات الجهاز."
          }
        ],
        items: [
          "الميزة الأبرز: بحسب الموقع، نص نظام وحرارة وtop-p خاصة بك لنماذج تعمل على الجهاز.",
          "آخر تحديث: الإصدار 4.2.6 في 12 أكتوبر 2026 بحسب App Store، وأول إصدار في 23 يوليو 2024.",
          "السعر: تنزيل مجاني مع نموذج واحد؛ وبقية النماذج تتطلب اشتراكاً أو شراءً لمرة واحدة، ويذكر المتجر والموقع مبالغ مختلفة.",
          "المنصات: iPhone وiPad (iOS أو iPadOS 17.0 أو أحدث) وMac (macOS 14.0 أو أحدث وApple M1 أو أحدث) بحسب المتجر.",
          "المطوّر: مطوّر فرد بحسب صفحة المتجر."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تجرّب PromptQuorum تطبيق Privacy AI عمليًا. ما يُذكر عن الخصوصية والعمل دون اتصال والجودة هو كلام المطوّر (صفحة المتجر والموقع وسياسة الخصوصية، قُرئت في 1 يناير 2027)."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Privacy AI",
        content: "**يتضمن Privacy AI نموذجاً واحداً فقط، فتحقق من سعر النماذج الأخرى ومن قِدم سياسة الخصوصية قبل الاعتماد عليه.**",
        items: [
          "ما لا يبرزه نص المتجر: بحسب [الأسئلة الشائعة](https://privacyai.app/frequently-asked-questions/) يأتي التطبيق افتراضياً بنموذج LLM واحد، وكل النماذج الأخرى تتطلب اشتراكاً أو دفعة واحدة.",
          "حد معروف: تعرض [صفحة الأسعار](https://privacyai.app/our-pricing-plans/) في الموقع $0.99 شهرياً و$9.99 سنوياً و$14.99 دفعة واحدة، بينما يسرد المتجر الأمريكي PRO Monthly-Access بسعر $1.99 وPRO Yearly-Access بسعر $19.99، فتأكد من السعر في نافذة الشراء.",
          "احذر: [سياسة الخصوصية](https://privacyai.app/privacypolicy/) مؤرخة في 17 أغسطس 2024، ويصنّف المتجر التطبيق بتقييم +16 (ألفاظ نابية أو فكاهة فجة) بينما تقول السياسة +13.",
          "البدائل: [Locally AI](/ar/power-local-llm/locally-ai-review) أو [Pocket AI](/ar/power-local-llm/pocket-ai-review) أو [Private Mind](/ar/power-local-llm/private-mind-review) أو [KernelAI](/ar/power-local-llm/kernelai-review)."
        ]
      },
      overview: {
        id: "what-is-privacy-ai",
        title: "ما هو Privacy AI؟",
        content: [
          "**Privacy AI تطبيق دردشة ينزّل، بحسب مطوّره، نماذج لغوية مفتوحة ويشغّلها على iPhone أو iPad أو Mac نفسه.** يذكر الموقع LLaMA وMistral وPhi3 وStableLM وGemma2 أمثلة، ويقول إن التطبيق يعرض فقط النماذج التي يمكن تشغيلها على جهازك، ويتيح ضبط درجة حرارة العينات وموجّه النظام وقيمة Top-p. ولم تطّلع PromptQuorum على قائمة النماذج الحالية داخل التطبيق.",
          "يُباع في [App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185) عبر مطوّر فرد ويُشرح في [privacyai.app](https://privacyai.app). وتقول [صفحة «من نحن»](https://privacyai.app/about/) لدى المطوّر إنه لا توجد خوادم سحابية ولا جمع للبيانات، وإن شراءً واحداً يصلح على كل أجهزتك. ولم يُعثر على مستودع للشيفرة المصدرية."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيف تحصل عليه",
        content: [
          "**يُثبَّت Privacy AI من App Store، ولا يُعرض تنزيل آخر.**"
        ],
        columns: [
          "الخيار",
          "كيف تحصل عليه"
        ],
        rows: [
          {
            "الخيار": "iPhone وiPad وMac",
            "كيف تحصل عليه": "[صفحة App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185)"
          },
          {
            "الخيار": "الموقع",
            "كيف تحصل عليه": "[privacyai.app](https://privacyai.app)"
          },
          {
            "الخيار": "صفحة الأسعار",
            "كيف تحصل عليه": "[privacyai.app/our-pricing-plans](https://privacyai.app/our-pricing-plans/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيف تحصل عليه": "[privacyai.app/privacypolicy](https://privacyai.app/privacypolicy/)"
          },
          {
            "الخيار": "السعر في App Store الأمريكي",
            "كيف تحصل عليه": "تنزيل مجاني؛ ومشتريات داخل التطبيق تبدأ من $1.99 بحسب الصفحة"
          }
        ],
        note: "الإصدار الذي روجع: 4.2.6، مؤرخ في 12 أكتوبر 2026 بحسب استعلام App Store، وهو آخر تحديث من المطوّر وقت الفحص. حجم التطبيق نحو 1 GB بحسب الصفحة، قبل أي نموذج إضافي. ويسرد المتجر أيضاً إصداراً لـ visionOS؛ ولا تغطيه هذه المراجعة."
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد Privacy AI",
        content: [
          "**الخطوات تتبع [الأسئلة الشائعة](https://privacyai.app/frequently-asked-questions/) وموقع المطوّر.**"
        ],
        numberedItems: [
          "ثبّت Privacy AI من [App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185) على iPhone أو iPad أو Mac.",
          "ابدأ بالنموذج المرفق.",
          "لاستخدام نماذج أخرى اختر اشتراك PRO أو شراءً لمرة واحدة وتأكد من السعر في نافذة الشراء.",
          "نزّل نموذجًا وأنت متصل، وتعرض القائمة ما يستطيع جهازك تشغيله.",
          "اضبط نص النظام والحرارة وtop-p ثم حادثه دون اتصال."
        ]
      },
      requirements: {
        id: "requirements",
        title: "ما تحتاجه",
        content: [
          "**يحتاج Privacy AI إلى iOS أو iPadOS 17.0 أو أحدث، أو macOS 14.0 أو أحدث على Mac بمعالج Apple M1 أو أحدث.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "iPhone وiPad",
            "ما تقوله المصادر": "iOS أو iPadOS 17.0 أو أحدث"
          },
          {
            "البند": "Mac",
            "ما تقوله المصادر": "macOS 14.0 أو أحدث، ومعالج Apple M1 أو أحدث"
          },
          {
            "البند": "النماذج",
            "ما تقوله المصادر": "بحسب المطوّر تظهر فقط التي تعمل على جهازك؛ واحد مرفق"
          },
          {
            "البند": "التخزين",
            "ما تقوله المصادر": "التطبيق نحو 1 GB، إضافة إلى كل نموذج تنزّله"
          },
          {
            "البند": "الاشتراك",
            "ما تقوله المصادر": "اشتراك PRO أو شراء لمرة واحدة يفتح النماذج الأخرى؛ والمشاركة العائلية بحسب المطوّر"
          },
          {
            "البند": "اللغات",
            "ما تقوله المصادر": "الإنجليزية والإسبانية بحسب صفحة المتجر"
          }
        ],
        note: "لم نجد أرقاماً للسرعة أو الذاكرة أو البطارية، لذلك فالأداء على جهازك غير معروف."
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**بحسب المطوّر تُنزَّل النماذج على الجهاز وتعمل عليه.**"
        ],
        items: [
          "يذكر الموقع LLaMA وMistral وPhi3 وStableLM وGemma2.",
          "تعتمد القائمة على الجهاز، ويقول المطوّر إنها تُحدَّث بانتظام.",
          "يقول المطوّر إن النماذج مكمّاة لتناسب أجهزة Apple محدودة الذاكرة."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات التي أكدتها المصادر",
        content: [
          "**القائمة تتبع صفحة المتجر وموقع المطوّر.**"
        ],
        items: [
          "**دردشة محلية.** بحسب الأسئلة الشائعة يمكن الدردشة مع النماذج المفتوحة المنزَّلة دون اتصال بالإنترنت متى كان نموذج على الجهاز.",
          "**اختيار النموذج.** قائمة نماذج مفتوحة تعتمد على الجهاز؛ ويذكر الموقع LLaMA وMistral وPhi3 وStableLM وGemma2.",
          "**الإعدادات.** بحسب الموقع يمكن تغيير درجة حرارة العينات وموجّه النظام وقيمة Top-p.",
          "**شراء واحد لكل الأجهزة.** بحسب الأسئلة الشائعة يسري الفتح على كل الأجهزة المتوافقة، ويدعم الاشتراك المشاركة العائلية.",
          "**شاشة الخصوصية.** تقول ملاحظات الإصدار 4.2.6 إن شاشة خصوصية تخفي بياناتك في مبدّل التطبيقات.",
          "**بلا حساب.** تقول السياسة إنه لا حاجة إلى حساب أو تسجيل."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "محادثة نموذج منزَّل في الطائرة أو دون شبكة.",
          "تثبيت دور أو أسلوب عبر نص النظام.",
          "خفض الحرارة لإجابات أكثر ثباتًا أو رفعها لمزيد من التنوع.",
          "مشاركة الاشتراك مع العائلة عبر المشاركة العائلية."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**توقع كل النماذج مجانًا.** تقول الأسئلة الشائعة إن نموذجًا واحدًا مرفق.",
          "**قطع الاتصال قبل التنزيل.** التنزيل الأول يحتاج إلى الإنترنت.",
          "**الاعتماد على سعر الموقع.** يعرض المتجر مبالغ مختلفة، فراجع نافذة الشراء.",
          "**البحث عن نموذج لا يشغّله جهازك.** التطبيق يخفيه."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**بحسب سياسة الخصوصية المؤرخة في 17 أغسطس 2024، لا يجمع Privacy AI بيانات، ولا يحتاج إلى حساب، ويعالج المدفوعات عبر App Store فقط، ويذكر Lottie، وهي مكتبة رسوم متحركة، مكوّناً وحيداً من طرف ثالث.** وتسمية الخصوصية في App Store تقول «لا يتم جمع البيانات»، ويقول المطوّر إن لا بيانات تغادر الجهاز.",
          "لا تذكر المصادر التي قرأناها من أين تُنزَّل ملفات النماذج، فتبقى خطوة التنزيل مفتوحة في تدفق البيانات. وتقول السياسة إن التطبيق لمن هم في سن 13 فأكثر، بينما يعرض المتجر +16. والسياسة أقدم من إصدار التطبيق لعام 2026، وقد لا تصف كل ما يفعله الإصدار الحالي."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**أصحاب iPhone أو iPad أو Mac الراغبون في تطبيق دردشة بسيط** للنماذج المفتوحة المنزَّلة ولا يمانعون الدفع لأكثر من نموذج.",
          "**من يقدّرون شراءً واحداً لكل الأجهزة،** لأن المطوّر يقول إن الفتح يسري على كل الأجهزة المتوافقة.",
          "**من يريد تطبيقاً دون أي شراء** عليه مقارنة البدائل أدناه أولاً، لأن نموذجاً واحداً فقط مرفق."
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
            "الفرق الرئيسي": "يشغّل نماذج مفتوحة على الجهاز عبر MLX؛ ولم تُسرد مشتريات داخلية وقت المراجعة"
          },
          {
            "التطبيق": "[Pocket AI](/ar/power-local-llm/pocket-ai-review)",
            "المنصات": "iPhone",
            "السعر / الترخيص": "مستوى مجاني / مغلق المصدر",
            "الفرق الرئيسي": "تطبيق دردشة محلي لـ iOS بمستوى مجاني وفهرس نماذج"
          },
          {
            "التطبيق": "[Private Mind](/ar/power-local-llm/private-mind-review)",
            "المنصات": "iPhone وAndroid",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "تطبيق دردشة مفتوح المصدر دون إنترنت مع أسئلة عن المستندات على الجهاز"
          },
          {
            "التطبيق": "[KernelAI](/ar/power-local-llm/kernelai-review)",
            "المنصات": "iPhone وiPad وAndroid",
            "السعر / الترخيص": "مجاني / مغلق المصدر",
            "الفرق الرئيسي": "تطبيق دردشة ينزّل نماذج مفتوحة ويشغّلها على الهاتف"
          }
        ],
        note: "تتغير تفاصيل المنافسين كثيراً؛ تحقق من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Privacy AI مجاني؟",
            a: "التنزيل مجاني، وبحسب المطوّر يتضمن نموذجاً واحداً. أما النماذج الأخرى فتتطلب اشتراك PRO أو شراءً لمرة واحدة؛ ويسرد المتجر الأمريكي مشتريات داخلية تبدأ من $1.99، بينما يعرض الموقع أسعاراً شهرية وسنوية أقل."
          },
          {
            q: "هل يجمع Privacy AI بياناتي؟",
            a: "بحسب المطوّر لا: تقول سياسته إنه لا يجمع بيانات ولا يحتاج إلى حساب، وتسمية المتجر تقول «لا يتم جمع البيانات». والسياسة مؤرخة في 17 أغسطس 2024."
          },
          {
            q: "على أي أجهزة يعمل Privacy AI؟",
            a: "بحسب صفحة المتجر، على iPhone وiPad مع iOS أو iPadOS 17.0 أو أحدث، وعلى Mac مع macOS 14.0 أو أحدث ومعالج Apple M1 أو أحدث. وبحسب المطوّر يعرض التطبيق فقط النماذج التي يمكن تشغيلها على جهازك."
          },
          {
            q: "هل يمكنني مشاركة الاشتراك مع عائلتي؟",
            a: "بحسب الأسئلة الشائعة لدى المطوّر يدعم الاشتراك المشاركة العائلية. ويقول المتجر إن بعض المشتريات داخل التطبيق قد تُشارك مع مجموعة العائلة."
          },
          {
            q: "ما أحدث إصدار من Privacy AI؟",
            a: "يعرض App Store الإصدار 4.2.6 المؤرخ في 12 أكتوبر 2026. جرى الفحص في 1 يناير 2027."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Privacy AI أصحاب iPhone وiPad وMac الذين يريدون محادثة دون اتصال بنص نظام وإعدادات خاصة بهم، مع فتح واحد لكل الأجهزة بحسب المطوّر. جرّب النموذج المرفق أولًا. تأكد من السعر في نافذة الشراء، وسياسة الخصوصية مؤرخة في 17 أغسطس 2024، ولم يُعثر على مستودع للشيفرة المصدرية ولا على مصدر تنزيل النماذج."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[Privacy AI في App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185) — الإصدار 4.2.6 والمشتريات داخل التطبيق والمتطلبات وملاحظات الإصدار، فُحصت في 1 يناير 2027.",
          "[موقع Privacy AI](https://privacyai.app) — ملخص المنتج، فُحص في 1 يناير 2027.",
          "[صفحة أسعار Privacy AI](https://privacyai.app/our-pricing-plans/) — أسعار الخطط والأسئلة الشائعة، فُحصت في 1 يناير 2027.",
          "[الأسئلة الشائعة في Privacy AI](https://privacyai.app/frequently-asked-questions/) — النماذج والأجهزة والمشاركة العائلية.",
          "[سياسة خصوصية Privacy AI](https://privacyai.app/privacypolicy/) — آخر تحديث في 17 أغسطس 2024.",
          "[شروط وأحكام Privacy AI](https://privacyai.app/terms-and-conditions/) — المدفوعات والمسؤولية."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Locally AI](/ar/power-local-llm/locally-ai-review) — تطبيق مجاني للنماذج المفتوحة على iPhone وiPad وMac.",
          "[مراجعة Pocket AI](/ar/power-local-llm/pocket-ai-review) — تطبيق دردشة محلي لـ iOS.",
          "[مراجعة Private Mind](/ar/power-local-llm/private-mind-review) — تطبيق دردشة مفتوح المصدر دون إنترنت لـ iPhone وAndroid.",
          "[مراجعة KernelAI](/ar/power-local-llm/kernelai-review) — تطبيق دردشة يشغّل نماذج مفتوحة على الهاتف."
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
    title: "Privacy AI 评测：参数可调的离线 AI 聊天",
    seoTitle: "Privacy AI 评测：参数可调的离线 AI 聊天",
    intro: "Privacy AI 是适用于 iPhone、iPad 和 Mac 的聊天应用。据开发者称，它在设备上运行下载的开放模型，之后无需联网。据 [App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185)，4.2.6 版日期为 2026 年 10 月 12 日。",
    metaDescription: "Privacy AI 评测：在 iPhone、iPad 和 Mac 上离线聊天，可调节温度、top-p 和系统提示词。附带一个模型，其他模型需订阅或一次性购买；本文介绍价格与设置步骤。",
    twitterDescription: "Privacy AI 评测：在 iPhone、iPad 和 Mac 上离线运行开放模型，温度、top-p 和系统提示词可自行设置。",
    audience: "想了解 Privacy AI 免费包含什么、其他模型要花多少钱、哪些数据会离开设备，以及哪些说法来源尚未证实的 iPhone、iPad 和 Mac 用户。",
    readTime: "阅读约7分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Privacy AI 评测",
    targetKeywords: [
      "privacy ai 评测",
      "privacy ai 应用",
      "privacy ai offline chat bot",
      "privacy ai iphone",
      "privacy ai mac",
      "privacy ai pro 订阅",
      "privacy ai founders 买断"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**Privacy AI 让你自己调节离线聊天模型：据[官网](https://privacyai.app)，可在 iPhone、iPad 或 Mac 上设置系统提示词、采样温度和 top-p。** 应用只显示你的设备能运行的模型。附带一个模型，其他模型需要订阅或一次性购买。",
    quickAnswerTop: {
      zh: {
        question: "Privacy AI 免费吗？",
        answer: "据开发者称，下载免费并附带一个模型；其他模型需要 PRO 订阅或一次性购买。它的长处是可控：系统提示词、温度和 top-p 都可设置。",
        bullets: [
          "美国 App Store 列出的应用内购买包括 PRO Monthly-Access $1.99 和 PRO Yearly-Access $19.99。",
          "官网价格页显示月付 $0.99、年付 $9.99，以及标为限时优惠的一次性 Founders 购买 $14.99。",
          "应用可在 iOS 或 iPadOS 17.0 及更高版本的 iPhone 和 iPad 上运行，也可在 macOS 14.0 或更高版本且为 Apple M1 芯片或更新的 Mac 上运行。",
          "所查阅的隐私政策日期为2024年8月17日，早于2026年的应用版本。"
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
        label: "安装 Privacy AI 之前",
        anchor: "before-you-install"
      },
      {
        label: "Privacy AI 是什么？",
        anchor: "what-is-privacy-ai"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何设置 Privacy AI",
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
        label: "来源已证实的功能",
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
            text: "Privacy AI 是一款适用于 iPhone、iPad 和 Mac 的聊天应用，据开发者称，它在设备上运行下载的开放模型，并且不收集数据。"
          },
          {
            type: "plain-terms",
            text: "安装应用，使用附带的模型，想用其他模型就通过 Apple 付费；据开发者称，没有数据离开设备。"
          }
        ],
        items: [
          "亮点：据官网，可为设备上运行的模型自定义系统提示词、温度和 top-p。",
          "最近更新：据 App Store，2026 年 10 月 12 日发布 4.2.6 版；首次发布于 2024 年 7 月 23 日。",
          "价格：免费下载并附带一个模型；其他模型需订阅或一次性购买，商店与官网列出的金额不同。",
          "平台：据商店，iPhone 和 iPad（iOS 或 iPadOS 17.0 及以上）以及 Mac（macOS 14.0 及以上，Apple M1 及更新芯片）。",
          "开发者：据商店页面为个人开发者。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 Privacy AI 做过上手实测。关于隐私、离线和质量的说法来自开发者（商店页面、官网和隐私政策，2027 年 1 月 1 日查阅）。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Privacy AI 之前",
        content: "**Privacy AI 只附带一个模型，所以在依赖它之前，请先看清其他模型的价格和隐私政策有多旧。**",
        items: [
          "商店文字没有放在前面的信息：据[常见问题](https://privacyai.app/frequently-asked-questions/)，应用“默认附带一个 LLM”，其他所有模型都需要订阅或一次性付费。",
          "已知局限：官网的[价格页](https://privacyai.app/our-pricing-plans/)显示月付 $0.99、年付 $9.99、一次性 $14.99，而美国商店列出 PRO Monthly-Access $1.99 和 PRO Yearly-Access $19.99，因此请以购买对话框中的价格为准。",
          "需要留意：[隐私政策](https://privacyai.app/privacypolicy/)的日期是2024年8月17日；商店把应用评为 16+（不雅用语或粗俗幽默），而政策说适合13岁以上。",
          "替代方案：[Locally AI](/zh/power-local-llm/locally-ai-review)、[Pocket AI](/zh/power-local-llm/pocket-ai-review)、[Private Mind](/zh/power-local-llm/private-mind-review) 或 [KernelAI](/zh/power-local-llm/kernelai-review)。"
        ]
      },
      overview: {
        id: "what-is-privacy-ai",
        title: "Privacy AI 是什么？",
        content: [
          "**Privacy AI 是一款聊天应用，据开发者称，它下载开放语言模型，并直接在 iPhone、iPad 或 Mac 上运行。** 官网以 LLaMA、Mistral、Phi3、StableLM 和 Gemma2 为例，称应用只显示能在你的设备上运行的模型，并允许调整采样温度、系统提示词和 Top-p 值。PromptQuorum 没有看到应用内当前的模型列表。",
          "它由个人开发者在 [App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185) 上架，并在 [privacyai.app](https://privacyai.app) 介绍。开发者的[关于页面](https://privacyai.app/about/)称没有云服务器、不收集数据，并且一次购买可在你的所有设备上使用。没有找到源代码仓库。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**Privacy AI 通过 App Store 安装；没有提供其他下载方式。**"
        ],
        columns: [
          "选项",
          "获取方式"
        ],
        rows: [
          {
            "选项": "iPhone、iPad、Mac",
            "获取方式": "[App Store 页面](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185)"
          },
          {
            "选项": "官网",
            "获取方式": "[privacyai.app](https://privacyai.app)"
          },
          {
            "选项": "价格页",
            "获取方式": "[privacyai.app/our-pricing-plans](https://privacyai.app/our-pricing-plans/)"
          },
          {
            "选项": "隐私政策",
            "获取方式": "[privacyai.app/privacypolicy](https://privacyai.app/privacypolicy/)"
          },
          {
            "选项": "美国 App Store 价格",
            "获取方式": "免费下载；据页面，应用内购买从 $1.99 起"
          }
        ],
        note: "评测版本：4.2.6，据 App Store 查询日期为2026年10月12日，是核查时开发方的最新更新。据页面，应用约1 GB，额外模型不计在内。商店还列出 visionOS 版本，本评测不涉及。"
      },
      setup: {
        id: "setup",
        title: "如何设置 Privacy AI",
        content: [
          "**步骤依据开发者的[常见问题](https://privacyai.app/frequently-asked-questions/)和官网。**"
        ],
        numberedItems: [
          "在 iPhone、iPad 或 Mac 的 [App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185) 安装 Privacy AI。",
          "先使用附带的模型。",
          "如需其他模型，选择 PRO 订阅或一次性购买，并在购买对话框中确认价格。",
          "联网下载模型；列表只显示设备能运行的项目。",
          "调整系统提示词、温度和 top-p，然后离线聊天。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "配置要求",
        content: [
          "**Privacy AI 需要 iOS 或 iPadOS 17.0 及更高版本，或在 Apple M1 及更新芯片的 Mac 上运行 macOS 14.0 及更高版本。**"
        ],
        columns: [
          "项目",
          "来源的说法"
        ],
        rows: [
          {
            "项目": "iPhone 和 iPad",
            "来源的说法": "iOS 或 iPadOS 17.0 及更高版本"
          },
          {
            "项目": "Mac",
            "来源的说法": "macOS 14.0 及更高版本，Apple M1 及更新芯片"
          },
          {
            "项目": "模型",
            "来源的说法": "据开发者称，只显示能在你的设备上运行的；附带一个"
          },
          {
            "项目": "存储",
            "来源的说法": "应用约1 GB，另加每个下载的模型"
          },
          {
            "项目": "订阅",
            "来源的说法": "PRO 订阅或一次性购买可解锁其他模型；据开发者称支持家人共享"
          },
          {
            "项目": "语言",
            "来源的说法": "商店页面显示英语和西班牙语"
          }
        ],
        note: "没有找到速度、内存或电池的数字，因此你的设备上的性能未知。"
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**据开发者称，模型下载到设备并在设备上运行。**"
        ],
        items: [
          "官网列出 LLaMA、Mistral、Phi3、StableLM 和 Gemma2。",
          "列表随设备而定；开发者称会定期更新。",
          "开发者称模型经过量化，以适应内存有限的 Apple 设备。"
        ]
      },
      features: {
        id: "key-features",
        title: "来源已证实的功能",
        content: [
          "**以下内容依据商店页面和开发者官网。**"
        ],
        items: [
          "**本地聊天。** 据常见问题，模型存入设备后，无需联网即可与下载的开放模型聊天。",
          "**模型选择。** 开放模型列表因设备而异；官网列出 LLaMA、Mistral、Phi3、StableLM 和 Gemma2。",
          "**设置。** 据官网，可修改采样温度、系统提示词和 Top-p 值。",
          "**一次购买，所有设备。** 据常见问题，解锁在所有兼容设备上有效，订阅支持家人共享。",
          "**隐私屏幕。** 4.2.6 的更新说明称，有一个隐私屏幕会在应用切换器中隐藏你的数据。",
          "**无需账号。** 政策称无需账号或注册。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "在飞机上或无网络时与已下载的模型聊天。",
          "用系统提示词固定角色或语气。",
          "调低温度让回答更稳定，调高则更多样。",
          "通过家人共享与家人一起使用订阅。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**以为所有模型都免费。**常见问题称只附带一个。",
          "**下载前就断网。**首次下载模型需要联网。",
          "**只看官网价格。**商店金额不同，请以购买对话框为准。",
          "**寻找设备无法运行的模型。**应用不会显示它。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**据2024年8月17日的隐私政策，Privacy AI 不收集数据，无需账号，付款只通过 App Store 处理，并且只把动画库 Lottie 列为第三方组件。** App Store 隐私标签为“未收集数据”，开发者称没有数据离开设备。",
          "所查阅的来源没有说明模型文件从哪里下载，所以下载这一步在数据流向中仍是空白。政策称应用面向13岁以上用户，而商店标注为 16+。政策早于2026年的应用版本，可能没有描述当前版本的全部行为。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合哪些人",
        items: [
          "**拥有 iPhone、iPad 或 Mac、想要简单聊天应用的人**，用于下载的开放模型，并愿意为多个模型付费。",
          "**看重一次购买覆盖所有设备的人**，因为开发者称解锁在所有兼容设备上有效。",
          "**想要完全不用购买的应用的人**，应先对比下面的替代方案，因为只附带一个模型。"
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
            "应用": "[Locally AI](/zh/power-local-llm/locally-ai-review)",
            "平台": "iPhone、iPad、Mac",
            "价格 / 许可证": "免费 / 闭源",
            "主要区别": "通过 MLX 在设备上运行开放模型；评测时未列出应用内购买"
          },
          {
            "应用": "[Pocket AI](/zh/power-local-llm/pocket-ai-review)",
            "平台": "iPhone",
            "价格 / 许可证": "免费层 / 闭源",
            "主要区别": "带免费层和模型目录的 iOS 本地聊天应用"
          },
          {
            "应用": "[Private Mind](/zh/power-local-llm/private-mind-review)",
            "平台": "iPhone、Android",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "可在设备上对文档提问的开源离线聊天应用"
          },
          {
            "应用": "[KernelAI](/zh/power-local-llm/kernelai-review)",
            "平台": "iPhone、iPad、Android",
            "价格 / 许可证": "免费 / 闭源",
            "主要区别": "下载开放模型并在手机上运行的聊天应用"
          }
        ],
        note: "竞品信息经常变化，请在各应用自己的页面确认当前价格、许可证和平台。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Privacy AI 免费吗？",
            a: "下载免费，据开发者称附带一个模型。其他模型需要 PRO 订阅或一次性购买；美国商店列出的应用内购买从 $1.99 起，而官网显示的月付和年付价格更低。"
          },
          {
            q: "Privacy AI 会收集我的数据吗？",
            a: "据开发者称不会：政策称不收集数据也无需账号，商店标签为“未收集数据”。政策日期为2024年8月17日。"
          },
          {
            q: "Privacy AI 能在哪些设备上运行？",
            a: "据商店页面，可在 iOS 或 iPadOS 17.0 及以上的 iPhone 和 iPad 上运行，也可在 macOS 14.0 及以上且为 Apple M1 及更新芯片的 Mac 上运行。据开发者称，应用只显示能在你的设备上运行的模型。"
          },
          {
            q: "可以和家人共享订阅吗？",
            a: "据开发者的常见问题，订阅支持家人共享。商店称部分应用内购买可与家庭组共享。"
          },
          {
            q: "Privacy AI 的最新版本是什么？",
            a: "App Store 显示版本4.2.6，日期为2026年10月12日。2027 年 1 月 1 日核查。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果你想在 iPhone、iPad 或 Mac 上用自定义系统提示词和采样参数离线聊天，Privacy AI 很合适（据开发者称一次解锁即可在各设备使用）。先试用附带模型，付款前在购买对话框确认价格。隐私政策日期为 2024 年 8 月 17 日，未找到源代码仓库或模型下载来源。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[App Store 上的 Privacy AI](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185)：版本4.2.6、应用内购买、要求和更新说明，2027 年 1 月 1 日查阅。",
          "[Privacy AI 官网](https://privacyai.app)：产品简介，2027 年 1 月 1 日查阅。",
          "[Privacy AI 价格页](https://privacyai.app/our-pricing-plans/)：套餐价格和常见问题，2027 年 1 月 1 日查阅。",
          "[Privacy AI 常见问题](https://privacyai.app/frequently-asked-questions/)：模型、设备和家人共享。",
          "[Privacy AI 隐私政策](https://privacyai.app/privacypolicy/)：最后更新于2024年8月17日。",
          "[Privacy AI 条款与条件](https://privacyai.app/terms-and-conditions/)：付款与责任。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Locally AI 评测](/zh/power-local-llm/locally-ai-review)：在 iPhone、iPad 和 Mac 上运行开放模型的免费应用。",
          "[Pocket AI 评测](/zh/power-local-llm/pocket-ai-review)：面向 iOS 的本地聊天应用。",
          "[Private Mind 评测](/zh/power-local-llm/private-mind-review)：面向 iPhone 和 Android 的开源离线聊天应用。",
          "[KernelAI 评测](/zh/power-local-llm/kernelai-review)：在手机上运行开放模型的聊天应用。"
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
    title: "Privacy AI Review: 설정을 조절하는 오프라인 AI",
    seoTitle: "Privacy AI Review: 설정을 조절하는 오프라인 AI",
    intro: "Privacy AI는 iPhone, iPad, Mac용 채팅 앱입니다. 제작자에 따르면 내려받은 오픈 모델을 기기에서 실행하며 이후에는 인터넷 없이 작동합니다. [App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185)에 따르면 4.2.6 버전은 2026년 10월 12일자입니다.",
    metaDescription: "Privacy AI 리뷰: iPhone, iPad, Mac에서 오프라인 채팅. 온도, top-p, 시스템 프롬프트를 조절할 수 있고 모델 하나가 포함됩니다. 가격과 설정 단계.",
    twitterDescription: "Privacy AI 리뷰: iPhone, iPad, Mac에서 오픈 모델을 오프라인으로 실행하고 온도와 top-p를 직접 설정합니다.",
    audience: "Privacy AI가 무료로 무엇을 포함하는지, 다른 모델은 얼마인지, 무엇이 기기 밖으로 나가는지, 출처가 확인하지 못한 주장이 무엇인지 알고 싶은 iPhone·iPad·Mac 사용자.",
    readTime: "7분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Privacy AI 리뷰",
    targetKeywords: [
      "privacy ai 리뷰",
      "privacy ai 앱",
      "privacy ai offline chat bot",
      "privacy ai iphone",
      "privacy ai mac",
      "privacy ai pro 구독",
      "privacy ai founders 구매"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "iPad",
      "Mac",
      "Apple Silicon"
    ],
    leadAnswerBlock: "**Privacy AI에서는 오프라인 채팅 모델을 직접 조절합니다. [웹사이트](https://privacyai.app)에 따르면 iPhone, iPad, Mac에서 시스템 프롬프트, 샘플링 온도, top-p를 설정할 수 있습니다.** 앱은 기기에서 실행 가능한 모델만 보여 줍니다. 모델 하나가 포함되며 나머지는 구독이나 일회성 구매가 필요합니다.",
    quickAnswerTop: {
      ko: {
        question: "Privacy AI는 무료입니까?",
        answer: "제작자에 따르면 다운로드는 무료이며 모델 하나가 포함되고, 다른 모델은 PRO 구독이나 일회성 구매가 필요합니다. 강점은 시스템 프롬프트, 온도, top-p를 직접 조절할 수 있다는 점입니다.",
        bullets: [
          "한국 App Store에는 인앱 구매로 PRO Monthly-Access가 ₩3,300으로 표시되어 있습니다.",
          "웹사이트 가격 페이지에는 월 $0.99, 연 $9.99, 기간 한정으로 소개된 일회성 Founders 구매 $14.99가 표시됩니다.",
          "앱은 iOS 또는 iPadOS 17.0 이상의 iPhone·iPad, 그리고 macOS 14.0 이상에 Apple M1 칩 이상인 Mac에서 실행됩니다.",
          "확인한 개인정보 처리방침은 2024년 8월 17일자로, 2026년 앱 버전보다 오래되었습니다."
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
        label: "Privacy AI를 설치하기 전에",
        anchor: "before-you-install"
      },
      {
        label: "Privacy AI란?",
        anchor: "what-is-privacy-ai"
      },
      {
        label: "입수 방법",
        anchor: "get-it"
      },
      {
        label: "Privacy AI 설정 방법",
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
        label: "출처로 확인된 기능",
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
            text: "Privacy AI는 제작자에 따르면 내려받은 오픈 모델을 기기에서 실행하고 데이터를 수집하지 않는 iPhone·iPad·Mac용 채팅 앱입니다."
          },
          {
            type: "plain-terms",
            text: "앱을 설치해 포함된 모델을 쓰고, 다른 모델이 필요하면 Apple을 통해 결제합니다. 제작자에 따르면 데이터는 기기 밖으로 나가지 않습니다."
          }
        ],
        items: [
          "강점: 웹사이트에 따르면 기기에서 도는 모델의 시스템 프롬프트, 온도, top-p를 직접 설정.",
          "최근 업데이트: App Store 기준 4.2.6 버전(2026년 10월 12일). 최초 출시는 2024년 7월 23일.",
          "가격: 다운로드는 무료이고 모델 하나가 포함됩니다. 나머지는 구독이나 일회성 구매가 필요하며 스토어와 웹사이트의 금액이 다릅니다.",
          "플랫폼: 스토어 기준으로 iPhone·iPad(iOS 또는 iPadOS 17.0 이상)와 Mac(macOS 14.0 이상, Apple M1 이상).",
          "제작자: 스토어 페이지에 따르면 개인 개발자입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Privacy AI를 직접 테스트하지 않았습니다. 개인정보, 오프라인, 품질에 관한 내용은 제작자의 설명입니다(스토어 페이지, 웹사이트, 개인정보 처리방침을 2027년 1월 1일 확인)."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Privacy AI를 설치하기 전에",
        content: "**Privacy AI에는 모델이 하나만 포함되어 있으므로, 의존하기 전에 다른 모델의 가격과 개인정보 처리방침의 날짜를 확인하십시오.**",
        items: [
          "스토어 설명이 앞세우지 않는 점: [FAQ](https://privacyai.app/frequently-asked-questions/)에 따르면 앱에는 기본으로 LLM 하나가 포함되고, 나머지는 모두 구독이나 일회성 결제가 필요합니다.",
          "알려진 한계: 웹사이트의 [가격 페이지](https://privacyai.app/our-pricing-plans/)는 월 $0.99, 연 $9.99, 일회성 $14.99를 보여 주지만, 한국 스토어는 PRO Monthly-Access를 ₩3,300으로 표시합니다. 구매 창에서 가격을 확인하십시오.",
          "주의할 점: [개인정보 처리방침](https://privacyai.app/privacypolicy/)은 2024년 8월 17일자이고, 스토어는 연령 등급을 16+(비속어 또는 저속한 유머)로 표시하지만 방침은 13세 이상이라고 합니다.",
          "대안: [Locally AI](/ko/power-local-llm/locally-ai-review), [Pocket AI](/ko/power-local-llm/pocket-ai-review), [Private Mind](/ko/power-local-llm/private-mind-review), [KernelAI](/ko/power-local-llm/kernelai-review)."
        ]
      },
      overview: {
        id: "what-is-privacy-ai",
        title: "Privacy AI란?",
        content: [
          "**Privacy AI는 제작자에 따르면 오픈 언어 모델을 내려받아 iPhone·iPad·Mac 자체에서 실행하는 채팅 앱입니다.** 웹사이트는 LLaMA, Mistral, Phi3, StableLM, Gemma2를 예로 들고, 앱이 사용자의 기기에서 실행 가능한 모델만 보여 주며 샘플링 온도, 시스템 프롬프트, Top-p 값을 조정할 수 있다고 설명합니다. 앱 안의 현재 모델 목록은 PromptQuorum이 확인하지 못했습니다.",
          "개인 개발자가 [App Store](https://apps.apple.com/kr/app/privacy-ai-offline-chat-bot/id6526463185)에서 판매하며 [privacyai.app](https://privacyai.app)에서 설명합니다. 제작자의 [소개 페이지](https://privacyai.app/about/)는 클라우드 서버도 데이터 수집도 없고 한 번의 구매가 모든 기기에서 유효하다고 말합니다. 소스 코드 저장소는 찾지 못했습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "입수 방법",
        content: [
          "**Privacy AI는 App Store에서 설치하며, 다른 다운로드 경로는 제공되지 않습니다.**"
        ],
        columns: [
          "항목",
          "입수 방법"
        ],
        rows: [
          {
            "항목": "iPhone·iPad·Mac",
            "입수 방법": "[App Store 페이지](https://apps.apple.com/kr/app/privacy-ai-offline-chat-bot/id6526463185)"
          },
          {
            "항목": "웹사이트",
            "입수 방법": "[privacyai.app](https://privacyai.app)"
          },
          {
            "항목": "가격 페이지",
            "입수 방법": "[privacyai.app/our-pricing-plans](https://privacyai.app/our-pricing-plans/)"
          },
          {
            "항목": "개인정보 처리방침",
            "입수 방법": "[privacyai.app/privacypolicy](https://privacyai.app/privacypolicy/)"
          },
          {
            "항목": "한국 App Store 가격",
            "입수 방법": "다운로드 무료, 인앱 구매는 페이지 기준 ₩3,300부터"
          }
        ],
        note: "확인한 버전: 4.2.6. App Store 조회로 2026년 10월 12일자이며, 확인 시점의 개발 측 최신 업데이트입니다. 앱 자체는 페이지에 따르면 약 1 GB이고 추가 모델은 별도입니다. 스토어에는 visionOS 버전도 표시되지만 이 리뷰에서는 다루지 않습니다. 웹사이트의 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      setup: {
        id: "setup",
        title: "Privacy AI 설정 방법",
        content: [
          "**단계는 제작자의 [FAQ](https://privacyai.app/frequently-asked-questions/)와 웹사이트를 따릅니다.**"
        ],
        numberedItems: [
          "iPhone, iPad, Mac의 [App Store](https://apps.apple.com/us/app/privacy-ai-offline-chat-bot/id6526463185)에서 Privacy AI를 설치합니다.",
          "포함된 모델로 시작합니다.",
          "다른 모델을 쓰려면 PRO 구독이나 일회성 구매를 고르고 구매 창에서 가격을 확인합니다.",
          "인터넷에 연결한 상태에서 모델을 내려받습니다. 목록에는 기기에서 실행 가능한 것이 표시됩니다.",
          "시스템 프롬프트, 온도, top-p를 조절한 뒤 오프라인으로 대화합니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "필요한 사양",
        content: [
          "**Privacy AI에는 iOS 또는 iPadOS 17.0 이상, 또는 Apple M1 칩 이상의 Mac에서 macOS 14.0 이상이 필요합니다.**"
        ],
        columns: [
          "항목",
          "출처의 설명"
        ],
        rows: [
          {
            "항목": "iPhone과 iPad",
            "출처의 설명": "iOS 또는 iPadOS 17.0 이상"
          },
          {
            "항목": "Mac",
            "출처의 설명": "macOS 14.0 이상, Apple M1 칩 이상"
          },
          {
            "항목": "모델",
            "출처의 설명": "제작자에 따르면 기기에서 실행 가능한 것만 표시, 하나 포함"
          },
          {
            "항목": "저장 공간",
            "출처의 설명": "앱 약 1 GB에 내려받은 모델마다 추가"
          },
          {
            "항목": "구독",
            "출처의 설명": "PRO 구독이나 일회성 구매로 다른 모델 해제, 가족 공유는 제작자 설명"
          },
          {
            "항목": "언어",
            "출처의 설명": "스토어 정보에 따르면 영어와 스페인어"
          }
        ],
        note: "속도, 메모리, 배터리 수치는 찾지 못했으므로 사용자의 기기에서의 성능은 알 수 없습니다."
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**제작자에 따르면 모델은 기기로 내려받아 기기에서 실행합니다.**"
        ],
        items: [
          "웹사이트는 LLaMA, Mistral, Phi3, StableLM, Gemma2를 언급합니다.",
          "목록은 기기에 따라 다르며, 제작자는 정기적으로 업데이트한다고 설명합니다.",
          "제작자는 메모리가 제한된 Apple 기기에 맞춰 모델을 양자화했다고 밝힙니다."
        ]
      },
      features: {
        id: "key-features",
        title: "출처로 확인된 기능",
        content: [
          "**목록은 스토어 페이지와 제작자 웹사이트를 따릅니다.**"
        ],
        items: [
          "**로컬 채팅.** FAQ에 따르면 모델이 기기에 있으면 인터넷 연결 없이 내려받은 오픈 모델과 채팅할 수 있습니다.",
          "**모델 선택.** 기기에 따라 달라지는 오픈 모델 목록이며 웹사이트는 LLaMA, Mistral, Phi3, StableLM, Gemma2를 언급합니다.",
          "**설정.** 웹사이트에 따르면 샘플링 온도, 시스템 프롬프트, Top-p 값을 바꿀 수 있습니다.",
          "**한 번 구매로 모든 기기.** FAQ에 따르면 해제는 호환되는 모든 기기에서 유효하고 구독은 가족 공유를 지원합니다.",
          "**개인정보 보호 화면.** 4.2.6 릴리스 노트에 따르면 앱 전환 화면에서 데이터를 가리는 보호 화면이 있습니다.",
          "**계정 불필요.** 방침에 따르면 계정이나 가입이 필요하지 않습니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        items: [
          "비행기나 통신이 없는 곳에서 내려받은 모델과 대화하기.",
          "시스템 프롬프트로 역할이나 말투 고정하기.",
          "온도를 낮춰 답을 안정시키거나 높여 다양하게 만들기.",
          "가족 공유로 구독을 함께 쓰기."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**모든 모델이 무료라고 생각하기.** FAQ에 따르면 하나만 포함됩니다.",
          "**내려받기 전에 오프라인이 되기.** 첫 모델 다운로드에는 인터넷이 필요합니다.",
          "**웹사이트 가격만 믿기.** 스토어 금액이 다르므로 구매 창을 확인하십시오.",
          "**기기가 못 돌리는 모델 찾기.** 앱에 표시되지 않습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보 보호",
        content: [
          "**2024년 8월 17일자 개인정보 처리방침에 따르면 Privacy AI는 데이터를 수집하지 않고, 계정이 필요 없으며, 결제는 App Store를 통해서만 처리하고, 제3자 구성 요소로는 애니메이션 라이브러리 Lottie만 언급합니다.** App Store 개인정보 라벨은 “데이터 수집 안 함”이며, 제작자는 데이터가 기기 밖으로 나가지 않는다고 말합니다.",
          "확인한 출처에는 모델 파일을 어디서 내려받는지 나와 있지 않아, 데이터 흐름 중 다운로드 단계는 열려 있습니다. 방침은 13세 이상 사용자용이라고 하지만 스토어는 16+로 표시합니다. 방침은 2026년 앱 버전보다 오래되어 현재 버전의 동작을 모두 설명하지 않을 수 있습니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합합니다",
        items: [
          "**iPhone·iPad·Mac으로 간단한 채팅 앱을 원하는 분.** 내려받은 오픈 모델을 쓰며 모델 하나 이상에 비용을 낼 수 있는 분.",
          "**한 번 구매로 모든 기기에서 쓰고 싶은 분.** 제작자에 따르면 해제는 호환되는 모든 기기에서 유효합니다.",
          "**구매 없이 쓰는 앱을 찾는 분.** 포함된 모델이 하나뿐이므로 먼저 아래 대안을 비교해 보십시오."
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
            "주요 차이": "MLX로 오픈 모델을 기기에서 실행, 확인 시 인앱 구매 표시 없음"
          },
          {
            "앱": "[Pocket AI](/ko/power-local-llm/pocket-ai-review)",
            "플랫폼": "iPhone",
            "가격 / 라이선스": "무료 등급 / 비공개 소스",
            "주요 차이": "무료 등급과 모델 카탈로그가 있는 iOS용 로컬 채팅 앱"
          },
          {
            "앱": "[Private Mind](/ko/power-local-llm/private-mind-review)",
            "플랫폼": "iPhone, Android",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "기기 안에서 문서에 질문할 수 있는 오픈소스 오프라인 채팅 앱"
          },
          {
            "앱": "[KernelAI](/ko/power-local-llm/kernelai-review)",
            "플랫폼": "iPhone, iPad, Android",
            "가격 / 라이선스": "무료 / 비공개 소스",
            "주요 차이": "오픈 모델을 내려받아 휴대폰에서 실행하는 채팅 앱"
          }
        ],
        note: "경쟁 앱 정보는 자주 바뀝니다.현재 가격, 라이선스, 플랫폼은 각 앱의 자체 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Privacy AI는 무료인가요?",
            a: "다운로드는 무료이고 제작자에 따르면 모델 하나가 포함됩니다. 다른 모델에는 PRO 구독이나 일회성 구매가 필요하며, 한국 스토어는 인앱 구매를 ₩3,300부터 표시하고 웹사이트는 다른 금액을 보여 줍니다."
          },
          {
            q: "Privacy AI는 내 데이터를 수집하나요?",
            a: "제작자에 따르면 아니요. 방침은 데이터를 수집하지 않고 계정도 필요 없다고 하며 스토어 라벨은 “데이터 수집 안 함”입니다. 방침은 2024년 8월 17일자입니다."
          },
          {
            q: "Privacy AI는 어떤 기기에서 실행되나요?",
            a: "스토어 정보에 따르면 iOS 또는 iPadOS 17.0 이상의 iPhone·iPad, 그리고 macOS 14.0 이상에 Apple M1 칩 이상인 Mac입니다. 제작자에 따르면 앱은 기기에서 실행 가능한 모델만 표시합니다."
          },
          {
            q: "구독을 가족과 공유할 수 있나요?",
            a: "제작자의 FAQ에 따르면 구독은 가족 공유를 지원합니다. 스토어에는 일부 인앱 구매를 가족 그룹과 공유할 수 있다고 적혀 있습니다."
          },
          {
            q: "Privacy AI의 최신 버전은 무엇인가요?",
            a: "App Store에는 버전 4.2.6(2026년 10월 12일자)이 표시됩니다. 2027년 1월 1일에 확인했습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Privacy AI는 자신만의 시스템 프롬프트와 샘플링 설정으로 오프라인 채팅을 하려는 iPhone, iPad, Mac 사용자에게 맞습니다(제작자에 따르면 한 번의 잠금 해제가 모든 기기에 적용). 먼저 포함된 모델을 써 보십시오. 가격은 구매 창에서 확인하십시오. 개인정보 처리방침은 2024년 8월 17일자이며 소스 코드 저장소나 모델 다운로드 출처는 찾지 못했습니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[App Store의 Privacy AI](https://apps.apple.com/kr/app/privacy-ai-offline-chat-bot/id6526463185): 버전 4.2.6, 인앱 구매, 요건, 릴리스 노트(2027년 1월 1일 확인).",
          "[Privacy AI 웹사이트](https://privacyai.app): 제품 개요(2027년 1월 1일 확인).",
          "[Privacy AI 가격 페이지](https://privacyai.app/our-pricing-plans/): 요금제 가격과 FAQ(2027년 1월 1일 확인).",
          "[Privacy AI FAQ](https://privacyai.app/frequently-asked-questions/): 모델, 기기, 가족 공유.",
          "[Privacy AI 개인정보 처리방침](https://privacyai.app/privacypolicy/): 2024년 8월 17일 최종 업데이트.",
          "[Privacy AI 이용 약관](https://privacyai.app/terms-and-conditions/): 결제와 책임."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Locally AI 리뷰](/ko/power-local-llm/locally-ai-review): iPhone·iPad·Mac에서 오픈 모델을 실행하는 무료 앱.",
          "[Pocket AI 리뷰](/ko/power-local-llm/pocket-ai-review): iOS용 로컬 채팅 앱.",
          "[Private Mind 리뷰](/ko/power-local-llm/private-mind-review): iPhone과 Android용 오픈소스 오프라인 채팅 앱.",
          "[KernelAI 리뷰](/ko/power-local-llm/kernelai-review): 오픈 모델을 휴대폰에서 실행하는 채팅 앱."
        ]
      }
    }
  }
}
