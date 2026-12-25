// OfflineGPT Review: Free to Download, With a Premium Subscription
// Slug: offlinegpt-review
// Companion to: pocketpal-ai-review, locally-ai-review, enclave-ai-review
// Sources (all read 2026-12-25, no hands-on testing): offlinegptapp.com (home, FAQ and privacy page, read from the site's own JS bundle because the pages render client-side;
// robots.txt allows crawling except /dist/, *.json, *.map) and the App Store listing id6755918504 (version history: 1.3.1 on 15 Dec, 1.3.0 on 28 Nov;
// first release 2025-12-05 per iTunes lookup; in-app purchases and prices per storefront us/de/fr/es/br/jp/kr).
// Store prices stay store prices (local storefront price per locale). zh/ar use the US storefront.
// HQ: not clear (the maker's privacy page names no country; App Store seller label "KasTech Solutions LLC (U.S.)" is not a policy source) -> no flag.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://offlinegptapp.com",
    "nugget": {
      "angle": "free download, but the App Store lists a Premium subscription the site FAQ only calls optional in-app purchases",
      "fact": "The maker's FAQ says OfflineGPT is free to download and that some premium models or features may be optional in-app purchases, while the US App Store listing shows Premium Monthly at $4.99 and Premium Yearly at $39.99 and does not spell out what Premium unlocks.",
      "sourceUrl": "https://apps.apple.com/us/app/offlinegpt-offline-private/id6755918504",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Mobile & Edge LLMs",
    "title": "OfflineGPT Review: Free to Download, With a Premium Subscription",
    "seoTitle": "OfflineGPT: Free to Download, With a Premium Subscription",
    "intro": "OfflineGPT is an iPhone app, listed on the App Store under KasTech Solutions LLC, that the maker says runs open-source language models fully on the phone. This review reflects the maker's [website](https://offlinegptapp.com) and FAQ and the App Store listing with its version history (version 1.3.1, 15 December 2026), checked on 25 December 2026; PromptQuorum has not installed or tested OfflineGPT.",
    "metaDescription": "OfflineGPT review: free iPhone download with a Premium subscription in the App Store. What the maker says about on-device AI, models and alternatives.",
    "twitterDescription": "OfflineGPT review: free to download, Premium subscription listed in the App Store, other apps share the name. What the maker says about on-device AI.",
    "audience": "iPhone owners who want an offline AI chat app and need to know which app this is, what Premium costs and what the maker says about privacy and models.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OfflineGPT review",
    "targetKeywords": [
      "offlinegpt review",
      "offlinegpt app",
      "offlinegpt premium",
      "offlinegpt iphone",
      "offline ai app iphone",
      "offlinegpt vs pocketpal"
    ],
    "leadAnswerBlock": "**OfflineGPT (version 1.3.1) is a free iPhone app from KasTech Solutions LLC that, per the maker, runs open-source language models fully on the device.** **The App Store lists a Premium subscription, and other apps on the store carry a similar name.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is OfflineGPT really free?",
        "answer": "The download is free, but the App Store lists in-app purchases, including a Premium Monthly and a Premium Yearly subscription. The maker's FAQ says the core offline function is free and that some premium models or features may be optional purchases; neither source spells out what Premium unlocks.",
        "bullets": [
          "US App Store prices at the last check: Premium Monthly $4.99, Premium Yearly $39.99.",
          "Maker's FAQ: iOS 16 or later, iPhone 12 or newer, iPhone 14 Pro or newer recommended.",
          "Models download once over the internet; the FAQ puts small ones at about 1 to 2 GB and larger ones at 3 to 5 GB.",
          "Other iPhone apps on the App Store also have \"OfflineGPT\" in their name, so check the developer name."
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
        "label": "Before You Install OfflineGPT",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is OfflineGPT?",
        "anchor": "what-is-offlinegpt"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Pricing",
        "anchor": "pricing"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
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
        "label": "What We Could Not Verify",
        "anchor": "who-should-not-use"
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
            "text": "OfflineGPT is an iPhone chat app that, per its maker, downloads quantized open-source language models once and then answers on the phone without an account."
          },
          {
            "type": "plain-terms",
            "text": "You install it from the App Store, download a model while online, and chat; the maker says the app then needs no network, and a Premium subscription is listed in the store."
          }
        ],
        "items": [
          "Maintenance: version 1.3.1 was released on 15 December 2026 per the App Store version history, so no stale-project warning applies.",
          "Cost: free download; Premium Monthly and Premium Yearly are listed as in-app purchases, with prices that differ by country.",
          "Platforms: iPhone with iOS 16 or later per the maker; the App Store listing also shows iPad and Mac as \"Designed for iPad\", which the maker's FAQ does not offer.",
          "Privacy: the maker says zero telemetry, no account and no network connection after setup; PromptQuorum could not check this.",
          "Name: other apps on the App Store share the name OfflineGPT; the maker's site links to the KasTech Solutions LLC listing."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the maker's website and FAQ and the App Store listing, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked OfflineGPT."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install OfflineGPT",
        "content": [
          "**OfflineGPT is free to download, but the App Store lists a Premium subscription and other apps share the name, so check the developer and the price before you tap Get.**"
        ],
        "items": [
          "What the site does not lead with: the [maker's FAQ](https://offlinegptapp.com) calls premium models or features \"optional in-app purchases\", while the [App Store listing](https://apps.apple.com/us/app/offlinegpt-offline-private/id6755918504) shows Premium Monthly and Premium Yearly subscriptions without saying what they unlock.",
          "Known limit: a store reviewer reported crashes when loading downloaded premium models, and the developer replied that some larger models need a lot of memory that certain devices may not have; the FAQ itself recommends an iPhone 14 Pro or newer for fast replies.",
          "Be careful: the maker offers \"uncensored\" models and says nothing then filters the output, so answers are your responsibility; the FAQ also tells you to keep the phone itself secured with a passcode.",
          "Which app: an App Store search for the name also returns other apps titled OfflineGPT, from other publishers; use the link on the maker's site and check the developer name KasTech Solutions LLC.",
          "Alternatives: [PocketPal AI](/power-local-llm/pocketpal-ai-review), [Locally AI](/power-local-llm/locally-ai-review) or [Enclave AI](/power-local-llm/enclave-ai-review). What this page adds: the price, platform and naming checks in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested OfflineGPT."
      },
      "overview": {
        "id": "what-is-offlinegpt",
        "title": "What Is OfflineGPT?",
        "content": [
          "**OfflineGPT is an iPhone chat app that, according to its maker, runs quantized open-source language models on the device with no account.** The maker says you pick a model, download it once and then chat, summarize, translate and write code without a connection.",
          "The App Store lists the seller as KasTech Solutions LLC (U.S.). The maker's privacy page names no company or country, so PromptQuorum shows no headquarters flag for it."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**OfflineGPT installs from the App Store; the listing is free with in-app purchases, and no other download is offered.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "iPhone",
            "How to get it": "[App Store](https://apps.apple.com/us/app/offlinegpt-offline-private/id6755918504): free, in-app purchases"
          },
          {
            "Option": "iPad and Mac",
            "How to get it": "Listed as \"Designed for iPad\"; the FAQ says no iPad version"
          },
          {
            "Option": "Android",
            "How to get it": "No version, per the FAQ"
          },
          {
            "Option": "Website",
            "How to get it": "[offlinegptapp.com](https://offlinegptapp.com)"
          },
          {
            "Option": "Source code",
            "How to get it": "No public repository found"
          }
        ],
        "note": "Version reviewed: 1.3.1, released on 15 December 2026 per the [App Store](https://apps.apple.com/us/app/offlinegpt-offline-private/id6755918504) version history (first release 5 December 2025). PromptQuorum did not install it."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**OfflineGPT needs an iPhone 12 or newer with iOS 16 or later, plus several GB of free storage for each model.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Device",
            "What the sources say": "iPhone 12 or newer; 14 Pro or newer recommended"
          },
          {
            "Item": "Operating system",
            "What the sources say": "iOS 16 or later"
          },
          {
            "Item": "Storage",
            "What the sources say": "App under 60 MB; models about 1 to 5 GB each"
          },
          {
            "Item": "Internet",
            "What the sources say": "Needed once per model download"
          },
          {
            "Item": "Account",
            "What the sources say": "None, per the maker"
          },
          {
            "Item": "Languages",
            "What the sources say": "App Store UI in 12 languages, not German, Japanese, Korean or Chinese"
          }
        ],
        "note": "Model sizes and the device list come from the maker's FAQ; the interface languages come from the App Store listing."
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "Pricing",
        "content": [
          "**The app is free to download; the App Store lists a Premium subscription at $4.99 a month or $39.99 a year in the US.**"
        ],
        "columns": [
          "Plan",
          "US App Store price"
        ],
        "rows": [
          {
            "Plan": "Free download",
            "US App Store price": "$0"
          },
          {
            "Plan": "Premium Monthly",
            "US App Store price": "$4.99 a month"
          },
          {
            "Plan": "Premium Yearly",
            "US App Store price": "$39.99 a year"
          }
        ],
        "note": "Prices from the US App Store listing on 25 December 2026; they differ by country, and neither the listing nor the FAQ says exactly which models or features Premium unlocks."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Every item below is the maker's statement from its website, FAQ or App Store text; none has been tested.**"
        ],
        "items": [
          "**On-device chat.** Answers questions, summarizes, translates, helps with writing and code, and works in airplane mode once a model is downloaded, per the FAQ.",
          "**Model choice.** Several quantized open-source models, some tuned for speed, some for capability and some \"uncensored\", which you can switch between.",
          "**Neural Engine.** The FAQ says the app is optimized for Apple's Neural Engine to save battery on longer sessions.",
          "**Local history.** Conversations are stored on the phone and can be cleared automatically on close, per the FAQ.",
          "**No account.** No email or phone number is requested, per the FAQ."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The maker's FAQ says conversations never leave the iPhone, with zero telemetry, no tracking SDK, no crash-reporting service and no ad network, and that the app makes no network connection after setup.** Model downloads and updates need the internet, and in-app purchases go through the App Store.",
          "The privacy page on the site is labeled \"Last updated: December 2024\", a year before the first App Store release in December 2025, and the site footer shows 2024 as well. PromptQuorum could not tell whether the text was reviewed for the current app."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's statements, not audit results. PromptQuorum has not inspected network traffic or the App Store privacy label."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**iPhone owners with a recent model** who want to try a chat app that, per its maker, keeps working without a connection.",
          "**People who often have no signal** and only need short answers, summaries or translations.",
          "**Anyone who wants a free start** and is fine checking what a Premium subscription adds before paying."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Speed and quality.** The sources publish no benchmark, and PromptQuorum ran none; the FAQ compares the app with ChatGPT and Claude, but PromptQuorum did not test that comparison.",
          "**Which models are included.** The sources do not name the models, their licences or their versions.",
          "**What Premium unlocks.** Neither the listing nor the FAQ says exactly which models or features need it.",
          "**Offline and privacy claims.** The maker's statements were not tested and no traffic was inspected.",
          "**Source and audits.** No public repository or independent security audit was found."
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
            "App": "[PocketPal AI](/power-local-llm/pocketpal-ai-review)",
            "Platforms": "iPhone, Android",
            "Price / license": "Free / MIT",
            "Key difference": "Open-source phone app that runs downloadable models on the device"
          },
          {
            "App": "[Locally AI](/power-local-llm/locally-ai-review)",
            "Platforms": "iPhone, Mac",
            "Price / license": "Free / closed source",
            "Key difference": "Runs models on Apple devices with MLX; no public source"
          },
          {
            "App": "[Enclave AI](/power-local-llm/enclave-ai-review)",
            "Platforms": "iPhone, Mac",
            "Price / license": "Freemium / closed source",
            "Key difference": "Hybrid app with a Pro subscription; local and cloud options"
          }
        ],
        "note": "Compare current price, license and platforms on each app's own page before choosing; none of these was tested against OfflineGPT."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does OfflineGPT work without internet?",
            "a": "Per the maker, yes after setup: you need a connection to download a model, and then the app answers on the phone. PromptQuorum did not test offline use."
          },
          {
            "q": "Is there an iPad, Mac or Android version?",
            "a": "The maker's FAQ says iPhone only. The App Store listing shows iPad and Mac as \"Designed for iPad\", which means the iPhone app runs there; there is no Android version."
          },
          {
            "q": "Why do several apps called OfflineGPT show up?",
            "a": "The name is used by more than one publisher on the App Store. The maker's site links to the KasTech Solutions LLC listing, so start from that link and check the developer name."
          },
          {
            "q": "Where can I get help?",
            "a": "The maker's site and the App Store listing are the contact points PromptQuorum found; the FAQ names no support address in the text read."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OfflineGPT is a recently updated iPhone chat app that says it runs open-source models on the device without an account, and the download is free. Against that, the App Store lists a Premium subscription whose benefits are not spelled out, other apps share the name, the maker's privacy page is dated 2024, the sources name no models, and none of its speed, offline or privacy statements was tested here. It suits iPhone owners who want to try a free offline chat app and check the Premium terms first; anyone who wants an open-source app or a Mac client should look at the alternatives above."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[OfflineGPT website](https://offlinegptapp.com) — product description, FAQ and privacy page, read 25 December 2026.",
          "[OfflineGPT on the App Store](https://apps.apple.com/us/app/offlinegpt-offline-private/id6755918504) — version history, in-app purchases, requirements and ratings page, read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — an open-source phone app for local models.",
          "[Locally AI Review](/power-local-llm/locally-ai-review) — a free Apple-device app that runs models with MLX.",
          "[Enclave AI Review](/power-local-llm/enclave-ai-review) — a hybrid app with a Pro subscription.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "OfflineGPT Review: Free to Download, With a Premium Subscription",
      "description": "OfflineGPT review: free iPhone download with a Premium subscription in the App Store. What the maker says about on-device AI, models and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/offlinegpt-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "iPhone owners evaluating an offline AI chat app"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "OfflineGPT"
        },
        {
          "@type": "Thing",
          "name": "On-device AI"
        },
        {
          "@type": "Thing",
          "name": "iPhone"
        },
        {
          "@type": "Thing",
          "name": "KasTech Solutions LLC"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/offlinegpt-review"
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
          "name": "OfflineGPT Review",
          "item": "https://www.promptquorum.com/power-local-llm/offlinegpt-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Mobile & Edge LLMs",
    "title": "OfflineGPT-Rezension: Kostenloser Download, dazu ein Premium-Abo",
    "seoTitle": "OfflineGPT: Kostenloser Download, dazu ein Premium-Abo",
    "intro": "OfflineGPT ist eine iPhone-App, die im App Store unter KasTech Solutions LLC geführt wird und laut Hersteller Open-Source-Sprachmodelle vollständig auf dem Telefon ausführt. Diese Rezension stützt sich auf die [Website](https://offlinegptapp.com) und die FAQ des Herstellers sowie auf den App-Store-Eintrag mit Versionsverlauf (Version 1.3.1, 15. Dezember 2026), geprüft am 25. Dezember 2026; PromptQuorum hat OfflineGPT weder installiert noch getestet.",
    "metaDescription": "OfflineGPT-Rezension: kostenloser iPhone-Download mit Premium-Abo im App Store. Was der Hersteller zu KI auf dem Gerät, Modellen und Alternativen angibt.",
    "twitterDescription": "OfflineGPT-Rezension: kostenlos ladbar, Premium-Abo im App Store gelistet, andere Apps tragen denselben Namen. Was der Hersteller zu KI auf dem Gerät sagt.",
    "audience": "iPhone-Nutzer, die eine Offline-KI-Chat-App wollen und wissen müssen, um welche App es geht, was Premium kostet und was der Hersteller zu Datenschutz und Modellen sagt.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OfflineGPT Rezension",
    "targetKeywords": [
      "offlinegpt rezension",
      "offlinegpt app",
      "offlinegpt premium",
      "offlinegpt iphone",
      "offline ki app iphone",
      "offlinegpt vs pocketpal"
    ],
    "leadAnswerBlock": "**OfflineGPT (Version 1.3.1) ist eine kostenlose iPhone-App von KasTech Solutions LLC, die laut Hersteller Open-Source-Sprachmodelle vollständig auf dem Gerät ausführt.** **Im App Store ist ein Premium-Abo gelistet, und andere Apps im Store tragen einen ähnlichen Namen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Ist OfflineGPT wirklich kostenlos?",
        "answer": "Der Download ist kostenlos, aber der App Store führt In-App-Käufe auf, darunter ein Premium-Monatsabo und ein Premium-Jahresabo. Laut FAQ des Herstellers ist die Kernfunktion offline kostenlos, und einige Premium-Modelle oder -Funktionen können optionale Käufe sein; was Premium freischaltet, nennt keine der beiden Quellen genau.",
        "bullets": [
          "Preise im deutschen App Store bei der letzten Prüfung: Premium monatlich 5,99 €, Premium jährlich 44,99 €.",
          "FAQ des Herstellers: iOS 16 oder neuer, iPhone 12 oder neuer, empfohlen ab iPhone 14 Pro.",
          "Modelle werden einmal über das Internet geladen; die FAQ nennt für kleine etwa 1 bis 2 GB, für größere 3 bis 5 GB.",
          "Auch andere iPhone-Apps im App Store tragen „OfflineGPT“ im Namen; prüfen Sie den Entwicklernamen."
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
        "label": "Bevor Sie OfflineGPT installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist OfflineGPT?",
        "anchor": "what-is-offlinegpt"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "Preise",
        "anchor": "pricing"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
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
        "label": "Was wir nicht überprüfen konnten",
        "anchor": "who-should-not-use"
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
            "text": "OfflineGPT ist eine iPhone-Chat-App, die laut Hersteller quantisierte Open-Source-Sprachmodelle einmal herunterlädt und danach ohne Konto auf dem Telefon antwortet."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren sie aus dem App Store, laden online ein Modell herunter und chatten; laut Hersteller braucht die App danach kein Netz, und im Store ist ein Premium-Abo gelistet."
          }
        ],
        "items": [
          "Pflege: Version 1.3.1 erschien laut App-Store-Versionsverlauf am 15. Dezember 2026, ein Warnhinweis für veraltete Projekte entfällt daher.",
          "Kosten: kostenloser Download; Premium monatlich und jährlich sind als In-App-Käufe gelistet, mit länderabhängigen Preisen.",
          "Plattformen: iPhone mit iOS 16 oder neuer laut Hersteller; der App-Store-Eintrag zeigt iPad und Mac zusätzlich als „Für iPad entwickelt“, was die FAQ des Herstellers nicht anbietet.",
          "Datenschutz: Der Hersteller nennt keine Telemetrie, kein Konto und nach der Einrichtung keine Netzwerkverbindung; PromptQuorum konnte das nicht prüfen.",
          "Name: Andere Apps im App Store heißen ebenfalls OfflineGPT; die Website des Herstellers verlinkt den Eintrag von KasTech Solutions LLC."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension stützt sich auf Website und FAQ des Herstellers und den App-Store-Eintrag, gelesen am 25. Dezember 2026. PromptQuorum hat OfflineGPT weder installiert noch ausgeführt oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie OfflineGPT installieren",
        "content": [
          "**OfflineGPT ist kostenlos ladbar, doch der App Store führt ein Premium-Abo, und andere Apps tragen denselben Namen; prüfen Sie Entwickler und Preis, bevor Sie „Laden“ tippen.**"
        ],
        "items": [
          "Was die Website nicht in den Vordergrund stellt: Die [FAQ des Herstellers](https://offlinegptapp.com) nennt Premium-Modelle oder -Funktionen „optionale In-App-Käufe“, während der [App-Store-Eintrag](https://apps.apple.com/us/app/offlinegpt-offline-private/id6755918504) Premium-Abos monatlich und jährlich zeigt, ohne zu sagen, was sie freischalten.",
          "Bekannte Grenze: Ein Store-Rezensent meldete Abstürze beim Laden heruntergeladener Premium-Modelle, und der Entwickler antwortete, manche größeren Modelle bräuchten viel Speicher, den manche Geräte nicht hätten; die FAQ selbst empfiehlt ein iPhone 14 Pro oder neuer für schnelle Antworten.",
          "Vorsicht: Der Hersteller bietet „unzensierte“ Modelle an und sagt, dass dann nichts die Ausgabe filtert; für die Antworten sind Sie selbst verantwortlich. Die FAQ rät außerdem, das Telefon selbst mit einem Code zu sichern.",
          "Welche App: Eine App-Store-Suche nach dem Namen liefert auch andere Apps mit dem Titel OfflineGPT von anderen Anbietern; nutzen Sie den Link auf der Website des Herstellers und prüfen Sie den Entwicklernamen KasTech Solutions LLC.",
          "Alternativen: [PocketPal AI](/de/power-local-llm/pocketpal-ai-review), [Locally AI](/de/power-local-llm/locally-ai-review) oder [Enclave AI](/de/power-local-llm/enclave-ai-review). Was diese Seite ergänzt: die Prüfung von Preis, Plattformen und Namen an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat OfflineGPT weder installiert noch getestet."
      },
      "overview": {
        "id": "what-is-offlinegpt",
        "title": "Was ist OfflineGPT?",
        "content": [
          "**OfflineGPT ist eine iPhone-Chat-App, die laut Hersteller quantisierte Open-Source-Sprachmodelle ohne Konto auf dem Gerät ausführt.** Der Hersteller sagt, Sie wählen ein Modell, laden es einmal herunter und können dann ohne Verbindung chatten, zusammenfassen, übersetzen und Code schreiben.",
          "Der App Store nennt als Anbieter KasTech Solutions LLC (U.S.). Die Datenschutzseite des Herstellers nennt weder Firma noch Land, daher zeigt PromptQuorum keine Firmensitz-Flagge an."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**OfflineGPT wird aus dem App Store installiert; der Eintrag ist kostenlos mit In-App-Käufen, einen anderen Download gibt es nicht.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "iPhone",
            "Bezug": "[App Store](https://apps.apple.com/de/app/offlinegpt-offline-private/id6755918504): kostenlos, In-App-Käufe"
          },
          {
            "Option": "iPad und Mac",
            "Bezug": "Als „Für iPad entwickelt“ gelistet; FAQ: keine iPad-Version"
          },
          {
            "Option": "Android",
            "Bezug": "Laut FAQ keine Version"
          },
          {
            "Option": "Website",
            "Bezug": "[offlinegptapp.com](https://offlinegptapp.com)"
          },
          {
            "Option": "Quellcode",
            "Bezug": "Kein öffentliches Repository gefunden"
          }
        ],
        "note": "Geprüfte Version: 1.3.1, laut Versionsverlauf im [App Store](https://apps.apple.com/de/app/offlinegpt-offline-private/id6755918504) am 15. Dezember 2026 veröffentlicht (erste Veröffentlichung 5. Dezember 2025). PromptQuorum hat sie nicht installiert."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**OfflineGPT braucht ein iPhone 12 oder neuer mit iOS 16 oder höher und für jedes Modell mehrere GB freien Speicher.**"
        ],
        "columns": [
          "Punkt",
          "Angaben der Quellen"
        ],
        "rows": [
          {
            "Punkt": "Gerät",
            "Angaben der Quellen": "iPhone 12 oder neuer; ab 14 Pro empfohlen"
          },
          {
            "Punkt": "Betriebssystem",
            "Angaben der Quellen": "iOS 16 oder neuer"
          },
          {
            "Punkt": "Speicher",
            "Angaben der Quellen": "App unter 60 MB; Modelle je etwa 1 bis 5 GB"
          },
          {
            "Punkt": "Internet",
            "Angaben der Quellen": "Einmal pro Modell-Download nötig"
          },
          {
            "Punkt": "Konto",
            "Angaben der Quellen": "Laut Hersteller keines"
          },
          {
            "Punkt": "Sprachen",
            "Angaben der Quellen": "App-Store-Oberfläche in 12 Sprachen, nicht Deutsch, Japanisch, Koreanisch, Chinesisch"
          }
        ],
        "note": "Modellgrößen und Geräteliste stammen aus der FAQ des Herstellers; die Oberflächensprachen aus dem App-Store-Eintrag."
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "Preise",
        "content": [
          "**Die App ist kostenlos ladbar; der App Store führt ein Premium-Abo für 5,99 € im Monat oder 44,99 € im Jahr (deutscher Store).**"
        ],
        "columns": [
          "Plan",
          "Preis (deutscher Store)"
        ],
        "rows": [
          {
            "Plan": "Kostenloser Download",
            "Preis (deutscher Store)": "0 €"
          },
          {
            "Plan": "Premium monatlich",
            "Preis (deutscher Store)": "5,99 € pro Monat"
          },
          {
            "Plan": "Premium jährlich",
            "Preis (deutscher Store)": "44,99 € pro Jahr"
          }
        ],
        "note": "Preise laut deutschem App-Store-Eintrag am 25. Dezember 2026; sie unterscheiden sich je Land, und weder Eintrag noch FAQ nennen genau, welche Modelle oder Funktionen Premium freischaltet."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Jeder Punkt unten ist eine Aussage des Herstellers aus Website, FAQ oder App-Store-Text; nichts davon wurde getestet.**"
        ],
        "items": [
          "**Chat auf dem Gerät.** Beantwortet Fragen, fasst zusammen, übersetzt, hilft bei Texten und Code und funktioniert laut FAQ im Flugmodus, sobald ein Modell geladen ist.",
          "**Modellauswahl.** Mehrere quantisierte Open-Source-Modelle, manche auf Tempo, manche auf Leistung getrimmt und manche „unzensiert“, zwischen denen Sie wechseln können.",
          "**Neural Engine.** Laut FAQ ist die App auf Apples Neural Engine optimiert, um bei längeren Sitzungen Akku zu sparen.",
          "**Lokaler Verlauf.** Gespräche werden laut FAQ auf dem Telefon gespeichert und können beim Schließen automatisch gelöscht werden.",
          "**Kein Konto.** Laut FAQ werden weder E-Mail noch Telefonnummer verlangt."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut FAQ des Herstellers verlassen Gespräche das iPhone nie, es gibt keine Telemetrie, kein Tracking-SDK, keinen Crash-Report-Dienst und kein Werbenetz, und die App baut nach der Einrichtung keine Netzwerkverbindung auf.** Modell-Downloads und Updates brauchen das Internet, und In-App-Käufe laufen über den App Store.",
          "Die Datenschutzseite der Website trägt den Stand „Last updated: December 2024“, ein Jahr vor der ersten App-Store-Veröffentlichung im Dezember 2025, und auch die Fußzeile nennt 2024. PromptQuorum konnte nicht erkennen, ob der Text für die aktuelle App überprüft wurde."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat weder den Netzwerkverkehr noch das Datenschutz-Label im App Store untersucht."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**iPhone-Nutzer mit einem aktuellen Modell**, die eine Chat-App ausprobieren wollen, die laut Hersteller ohne Verbindung weiterläuft.",
          "**Menschen, die oft keinen Empfang haben** und nur kurze Antworten, Zusammenfassungen oder Übersetzungen brauchen.",
          "**Wer kostenlos starten will** und vor dem Bezahlen prüft, was ein Premium-Abo ergänzt."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Tempo und Qualität.** Die Quellen veröffentlichen keinen Benchmark, und PromptQuorum hat keinen durchgeführt; die FAQ vergleicht die App mit ChatGPT und Claude, doch PromptQuorum hat diesen Vergleich nicht getestet.",
          "**Welche Modelle enthalten sind.** Die Quellen nennen weder Modelle noch deren Lizenzen oder Versionen.",
          "**Was Premium freischaltet.** Weder Eintrag noch FAQ nennen genau, welche Modelle oder Funktionen es braucht.",
          "**Offline- und Datenschutzangaben.** Die Aussagen des Herstellers wurden nicht getestet, und es wurde kein Datenverkehr untersucht.",
          "**Quellcode und Audits.** Weder ein öffentliches Repository noch ein unabhängiges Sicherheitsaudit wurde gefunden."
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
          "Kernunterschied"
        ],
        "rows": [
          {
            "App": "[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)",
            "Plattformen": "iPhone, Android",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Kernunterschied": "Quelloffene Telefon-App, die ladbare Modelle auf dem Gerät ausführt"
          },
          {
            "App": "[Locally AI](/de/power-local-llm/locally-ai-review)",
            "Plattformen": "iPhone, Mac",
            "Preis / Lizenz": "Kostenlos / Closed Source",
            "Kernunterschied": "Führt Modelle auf Apple-Geräten mit MLX aus; kein öffentlicher Quellcode"
          },
          {
            "App": "[Enclave AI](/de/power-local-llm/enclave-ai-review)",
            "Plattformen": "iPhone, Mac",
            "Preis / Lizenz": "Freemium / Closed Source",
            "Kernunterschied": "Hybrid-App mit Pro-Abo; lokale und Cloud-Optionen"
          }
        ],
        "note": "Vergleichen Sie aktuellen Preis, Lizenz und Plattformen auf der jeweiligen Seite, bevor Sie wählen; keine dieser Apps wurde gegen OfflineGPT getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Funktioniert OfflineGPT ohne Internet?",
            "a": "Laut Hersteller ja, nach der Einrichtung: Für den Download eines Modells brauchen Sie eine Verbindung, danach antwortet die App auf dem Telefon. PromptQuorum hat die Offline-Nutzung nicht getestet."
          },
          {
            "q": "Gibt es eine Version für iPad, Mac oder Android?",
            "a": "Die FAQ des Herstellers nennt nur das iPhone. Der App-Store-Eintrag zeigt iPad und Mac als „Für iPad entwickelt“, die iPhone-App läuft dort also; eine Android-Version gibt es nicht."
          },
          {
            "q": "Warum tauchen mehrere Apps namens OfflineGPT auf?",
            "a": "Den Namen verwenden mehrere Anbieter im App Store. Die Website des Herstellers verlinkt den Eintrag von KasTech Solutions LLC; gehen Sie von diesem Link aus und prüfen Sie den Entwicklernamen."
          },
          {
            "q": "Wo bekomme ich Hilfe?",
            "a": "Website des Herstellers und App-Store-Eintrag sind die Anlaufstellen, die PromptQuorum gefunden hat; im gelesenen FAQ-Text steht keine Support-Adresse."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "OfflineGPT ist eine kürzlich aktualisierte iPhone-Chat-App, die nach eigener Aussage Open-Source-Modelle ohne Konto auf dem Gerät ausführt, und der Download ist kostenlos. Dagegen führt der App Store ein Premium-Abo, dessen Inhalt nicht genannt wird, andere Apps tragen denselben Namen, die Datenschutzseite des Herstellers stammt von 2024, die Quellen nennen keine Modelle, und keine Aussage zu Tempo, Offline-Betrieb oder Datenschutz wurde hier getestet. Geeignet ist die App für iPhone-Nutzer, die eine kostenlose Offline-Chat-App probieren und die Premium-Bedingungen vorher prüfen; wer eine quelloffene App oder einen Mac-Client braucht, sollte die Alternativen oben ansehen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[OfflineGPT-Website](https://offlinegptapp.com) — Produktbeschreibung, FAQ und Datenschutzseite, gelesen am 25. Dezember 2026.",
          "[OfflineGPT im App Store](https://apps.apple.com/de/app/offlinegpt-offline-private/id6755918504) — Versionsverlauf, In-App-Käufe, Anforderungen und Bewertungsseite, gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — eine quelloffene Telefon-App für lokale Modelle.",
          "[Locally-AI-Rezension](/de/power-local-llm/locally-ai-review) — eine kostenlose App für Apple-Geräte, die Modelle mit MLX ausführt.",
          "[Enclave-AI-Rezension](/de/power-local-llm/enclave-ai-review) — eine Hybrid-App mit Pro-Abo.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Mobile & Edge LLMs",
    "title": "Avis sur OfflineGPT : téléchargement gratuit, avec un abonnement Premium",
    "seoTitle": "OfflineGPT : gratuit, avec un abonnement Premium",
    "intro": "OfflineGPT est une application iPhone, référencée sur l’App Store sous KasTech Solutions LLC, qui exécute selon son éditeur des modèles de langage open source entièrement sur le téléphone. Cet avis s’appuie sur le [site](https://offlinegptapp.com) et la FAQ de l’éditeur ainsi que sur la fiche App Store et son historique de versions (version 1.3.1, 15 décembre 2026), consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé OfflineGPT.",
    "metaDescription": "Avis OfflineGPT : téléchargement gratuit sur iPhone, abonnement Premium dans l’App Store. Ce que dit l’éditeur sur l’IA locale et les alternatives.",
    "twitterDescription": "Avis OfflineGPT : gratuit à télécharger, abonnement Premium listé dans l’App Store, d’autres apps portent le même nom. Ce que dit l’éditeur sur l’IA locale.",
    "audience": "Les propriétaires d’iPhone qui veulent une application de chat IA hors ligne et doivent savoir de quelle app il s’agit, ce que coûte Premium et ce que l’éditeur dit des données et des modèles.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis OfflineGPT",
    "targetKeywords": [
      "avis offlinegpt",
      "offlinegpt app",
      "offlinegpt premium",
      "offlinegpt iphone",
      "app ia hors ligne iphone",
      "offlinegpt vs pocketpal"
    ],
    "leadAnswerBlock": "**OfflineGPT (version 1.3.1) est une application iPhone gratuite de KasTech Solutions LLC qui, selon l’éditeur, exécute des modèles de langage open source entièrement sur l’appareil.** **L’App Store liste un abonnement Premium, et d’autres apps du store portent un nom proche.**",
    "quickAnswerTop": {
      "fr": {
        "question": "OfflineGPT est-elle vraiment gratuite ?",
        "answer": "Le téléchargement est gratuit, mais l’App Store liste des achats intégrés, dont un abonnement Premium mensuel et un annuel. La FAQ de l’éditeur dit que la fonction hors ligne de base est gratuite et que certains modèles ou fonctions premium peuvent être des achats facultatifs ; aucune des deux sources ne précise ce que Premium débloque.",
        "bullets": [
          "Prix dans l’App Store France à la dernière vérification : Premium mensuel 5,99 €, Premium annuel 44,99 €.",
          "FAQ de l’éditeur : iOS 16 ou plus récent, iPhone 12 ou plus récent, iPhone 14 Pro ou plus récent recommandé.",
          "Les modèles se téléchargent une fois via Internet ; la FAQ donne environ 1 à 2 Go pour les petits, 3 à 5 Go pour les plus grands.",
          "D’autres apps iPhone de l’App Store ont aussi « OfflineGPT » dans leur nom : vérifiez le nom du développeur."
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
        "label": "Avant d’installer OfflineGPT",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce qu’OfflineGPT ?",
        "anchor": "what-is-offlinegpt"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Prérequis",
        "anchor": "requirements"
      },
      {
        "label": "Tarifs",
        "anchor": "pricing"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui s’adresse-t-il",
        "anchor": "who-should-use"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "who-should-not-use"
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
            "text": "OfflineGPT est une application de chat pour iPhone qui, selon son éditeur, télécharge une fois des modèles de langage open source quantifiés puis répond sur le téléphone sans compte."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’installez depuis l’App Store, téléchargez un modèle en ligne et discutez ; l’éditeur dit que l’app n’a ensuite plus besoin du réseau, et un abonnement Premium est listé dans le store."
          }
        ],
        "items": [
          "Maintenance : la version 1.3.1 est sortie le 15 décembre 2026 d’après l’historique de l’App Store, donc aucun avertissement de projet délaissé ne s’applique.",
          "Coût : téléchargement gratuit ; Premium mensuel et annuel sont listés comme achats intégrés, à des prix qui varient selon le pays.",
          "Plateformes : iPhone avec iOS 16 ou plus selon l’éditeur ; la fiche App Store montre aussi iPad et Mac comme « conçu pour iPad », ce que la FAQ de l’éditeur ne propose pas.",
          "Confidentialité : l’éditeur annonce zéro télémétrie, aucun compte et aucune connexion réseau après l’installation ; PromptQuorum n’a pas pu le vérifier.",
          "Nom : d’autres apps de l’App Store s’appellent aussi OfflineGPT ; le site de l’éditeur renvoie vers la fiche de KasTech Solutions LLC."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis s’appuie sur le site et la FAQ de l’éditeur et sur la fiche App Store, lus le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré OfflineGPT."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer OfflineGPT",
        "content": [
          "**OfflineGPT se télécharge gratuitement, mais l’App Store liste un abonnement Premium et d’autres apps portent le même nom : vérifiez le développeur et le prix avant d’appuyer sur Obtenir.**"
        ],
        "items": [
          "Ce que le site ne met pas en avant : la [FAQ de l’éditeur](https://offlinegptapp.com) parle de modèles ou fonctions premium en « achats intégrés facultatifs », tandis que la [fiche App Store](https://apps.apple.com/fr/app/offlinegpt-offline-private/id6755918504) montre des abonnements Premium mensuel et annuel sans dire ce qu’ils débloquent.",
          "Limite connue : un évaluateur du store a signalé des plantages au chargement de modèles premium téléchargés, et le développeur a répondu que certains modèles plus gros demandent beaucoup de mémoire que certains appareils n’ont pas ; la FAQ recommande elle-même un iPhone 14 Pro ou plus récent pour des réponses rapides.",
          "Attention : l’éditeur propose des modèles « non censurés » et dit que rien ne filtre alors la sortie ; vous restez responsable des réponses. La FAQ conseille aussi de sécuriser le téléphone lui-même avec un code.",
          "Quelle app : une recherche dans l’App Store avec ce nom renvoie aussi d’autres apps intitulées OfflineGPT, d’autres éditeurs ; utilisez le lien du site de l’éditeur et vérifiez le nom du développeur KasTech Solutions LLC.",
          "Alternatives : [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review), [Locally AI](/fr/power-local-llm/locally-ai-review) ou [Enclave AI](/fr/power-local-llm/enclave-ai-review). Ce que cette page ajoute : les vérifications de prix, de plateformes et de nom au même endroit."
        ],
        "note": "Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé OfflineGPT."
      },
      "overview": {
        "id": "what-is-offlinegpt",
        "title": "Qu’est-ce qu’OfflineGPT ?",
        "content": [
          "**OfflineGPT est une application de chat pour iPhone qui, selon son éditeur, exécute des modèles de langage open source quantifiés sur l’appareil, sans compte.** L’éditeur dit que vous choisissez un modèle, le téléchargez une fois, puis pouvez discuter, résumer, traduire et écrire du code sans connexion.",
          "L’App Store indique comme vendeur KasTech Solutions LLC (U.S.). La page de confidentialité de l’éditeur ne nomme ni société ni pays, donc PromptQuorum n’affiche pas de drapeau de siège."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**OfflineGPT s’installe depuis l’App Store ; la fiche est gratuite avec achats intégrés et aucun autre téléchargement n’est proposé.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "iPhone",
            "Comment l’obtenir": "[App Store](https://apps.apple.com/fr/app/offlinegpt-offline-private/id6755918504) : gratuit, achats intégrés"
          },
          {
            "Option": "iPad et Mac",
            "Comment l’obtenir": "Listé « conçu pour iPad » ; FAQ : pas de version iPad"
          },
          {
            "Option": "Android",
            "Comment l’obtenir": "Aucune version, selon la FAQ"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[offlinegptapp.com](https://offlinegptapp.com)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "Aucun dépôt public trouvé"
          }
        ],
        "note": "Version examinée : 1.3.1, sortie le 15 décembre 2026 d’après l’historique de l’[App Store](https://apps.apple.com/fr/app/offlinegpt-offline-private/id6755918504) (première sortie le 5 décembre 2025). PromptQuorum ne l’a pas installée."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Prérequis",
        "content": [
          "**OfflineGPT demande un iPhone 12 ou plus récent avec iOS 16 ou plus, et plusieurs Go d’espace libre par modèle.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Appareil",
            "Ce que disent les sources": "iPhone 12 ou plus ; 14 Pro ou plus recommandé"
          },
          {
            "Élément": "Système",
            "Ce que disent les sources": "iOS 16 ou plus récent"
          },
          {
            "Élément": "Stockage",
            "Ce que disent les sources": "App sous 60 Mo ; modèles d’environ 1 à 5 Go"
          },
          {
            "Élément": "Internet",
            "Ce que disent les sources": "Nécessaire une fois par modèle téléchargé"
          },
          {
            "Élément": "Compte",
            "Ce que disent les sources": "Aucun, selon l’éditeur"
          },
          {
            "Élément": "Langues",
            "Ce que disent les sources": "Interface App Store en 12 langues, pas allemand, japonais, coréen, chinois"
          }
        ],
        "note": "Les tailles de modèles et la liste d’appareils viennent de la FAQ de l’éditeur ; les langues de l’interface viennent de la fiche App Store."
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "Tarifs",
        "content": [
          "**L’app se télécharge gratuitement ; l’App Store liste un abonnement Premium à 5,99 € par mois ou 44,99 € par an (store France).**"
        ],
        "columns": [
          "Offre",
          "Prix (App Store France)"
        ],
        "rows": [
          {
            "Offre": "Téléchargement gratuit",
            "Prix (App Store France)": "0 €"
          },
          {
            "Offre": "Premium mensuel",
            "Prix (App Store France)": "5,99 € par mois"
          },
          {
            "Offre": "Premium annuel",
            "Prix (App Store France)": "44,99 € par an"
          }
        ],
        "note": "Prix de la fiche App Store France au 25 décembre 2026 ; ils varient selon le pays, et ni la fiche ni la FAQ ne disent précisément quels modèles ou fonctions Premium débloque."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Chaque point ci-dessous est une déclaration de l’éditeur tirée de son site, de sa FAQ ou du texte App Store ; rien n’a été testé.**"
        ],
        "items": [
          "**Chat sur l’appareil.** Répond aux questions, résume, traduit, aide pour les textes et le code, et fonctionne en mode avion une fois un modèle téléchargé, selon la FAQ.",
          "**Choix du modèle.** Plusieurs modèles open source quantifiés, certains réglés pour la vitesse, d’autres pour la capacité et certains « non censurés », entre lesquels vous pouvez basculer.",
          "**Neural Engine.** La FAQ dit que l’app est optimisée pour le Neural Engine d’Apple afin d’économiser la batterie lors de longues sessions.",
          "**Historique local.** Selon la FAQ, les conversations sont stockées sur le téléphone et peuvent être effacées automatiquement à la fermeture.",
          "**Sans compte.** Selon la FAQ, ni e-mail ni numéro de téléphone ne sont demandés."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La FAQ de l’éditeur dit que les conversations ne quittent jamais l’iPhone, avec zéro télémétrie, aucun SDK de suivi, aucun service de rapport de plantage et aucun réseau publicitaire, et que l’app n’ouvre aucune connexion réseau après l’installation.** Les téléchargements de modèles et les mises à jour demandent Internet, et les achats intégrés passent par l’App Store.",
          "La page de confidentialité du site porte la mention « Last updated: December 2024 », un an avant la première sortie sur l’App Store en décembre 2025, et le pied de page affiche aussi 2024. PromptQuorum n’a pas pu savoir si le texte a été revu pour l’app actuelle."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a inspecté ni le trafic réseau ni l’étiquette de confidentialité de l’App Store."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui s’adresse-t-il",
        "items": [
          "**Les propriétaires d’un iPhone récent** qui veulent essayer une app de chat qui, selon l’éditeur, continue de fonctionner sans connexion.",
          "**Ceux qui n’ont souvent pas de réseau** et ont seulement besoin de réponses courtes, de résumés ou de traductions.",
          "**Ceux qui veulent commencer gratuitement** et vérifier ce qu’ajoute un abonnement Premium avant de payer."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Vitesse et qualité.** Les sources ne publient aucun benchmark et PromptQuorum n’en a mené aucun ; la FAQ compare l’app à ChatGPT et Claude, mais PromptQuorum n’a pas testé cette comparaison.",
          "**Quels modèles sont inclus.** Les sources ne nomment ni les modèles, ni leurs licences, ni leurs versions.",
          "**Ce que Premium débloque.** Ni la fiche ni la FAQ ne disent précisément quels modèles ou fonctions l’exigent.",
          "**Déclarations hors ligne et de confidentialité.** Les déclarations de l’éditeur n’ont pas été testées et aucun trafic n’a été inspecté.",
          "**Source et audits.** Aucun dépôt public ni audit de sécurité indépendant n’a été trouvé."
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
          "Différence clé"
        ],
        "rows": [
          {
            "App": "[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)",
            "Plateformes": "iPhone, Android",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "App open source qui exécute des modèles téléchargeables sur le téléphone"
          },
          {
            "App": "[Locally AI](/fr/power-local-llm/locally-ai-review)",
            "Plateformes": "iPhone, Mac",
            "Prix / licence": "Gratuit / code fermé",
            "Différence clé": "Exécute des modèles sur appareils Apple avec MLX ; pas de source publique"
          },
          {
            "App": "[Enclave AI](/fr/power-local-llm/enclave-ai-review)",
            "Plateformes": "iPhone, Mac",
            "Prix / licence": "Freemium / code fermé",
            "Différence clé": "App hybride avec abonnement Pro ; options locales et cloud"
          }
        ],
        "note": "Comparez prix, licence et plateformes actuels sur la page de chaque app avant de choisir ; aucune de ces apps n’a été testée face à OfflineGPT."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "OfflineGPT fonctionne-t-elle sans Internet ?",
            "a": "Selon l’éditeur, oui après l’installation : il faut une connexion pour télécharger un modèle, puis l’app répond sur le téléphone. PromptQuorum n’a pas testé l’usage hors ligne."
          },
          {
            "q": "Existe-t-il une version iPad, Mac ou Android ?",
            "a": "La FAQ de l’éditeur indique iPhone seulement. La fiche App Store montre iPad et Mac comme « conçu pour iPad », donc l’app iPhone y fonctionne ; il n’y a pas de version Android."
          },
          {
            "q": "Pourquoi plusieurs apps nommées OfflineGPT apparaissent-elles ?",
            "a": "Le nom est utilisé par plusieurs éditeurs sur l’App Store. Le site de l’éditeur renvoie vers la fiche de KasTech Solutions LLC ; partez de ce lien et vérifiez le nom du développeur."
          },
          {
            "q": "Où obtenir de l’aide ?",
            "a": "Le site de l’éditeur et la fiche App Store sont les points de contact trouvés par PromptQuorum ; le texte de la FAQ lu ne mentionne aucune adresse de support."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OfflineGPT est une application de chat iPhone récemment mise à jour qui dit exécuter des modèles open source sur l’appareil sans compte, et le téléchargement est gratuit. En face, l’App Store liste un abonnement Premium dont le contenu n’est pas précisé, d’autres apps portent le même nom, la page de confidentialité de l’éditeur date de 2024, les sources ne nomment aucun modèle et aucune de ses déclarations sur la vitesse, le hors ligne ou la confidentialité n’a été testée ici. Elle convient aux propriétaires d’iPhone qui veulent essayer une app de chat hors ligne gratuite en vérifiant d’abord les conditions de Premium ; qui veut une app open source ou un client Mac regardera les alternatives ci-dessus."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site d’OfflineGPT](https://offlinegptapp.com) — description du produit, FAQ et page de confidentialité, lus le 25 décembre 2026.",
          "[OfflineGPT sur l’App Store](https://apps.apple.com/fr/app/offlinegpt-offline-private/id6755918504) — historique de versions, achats intégrés, prérequis et page d’évaluations, lus le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — une app de téléphone open source pour modèles locaux.",
          "[Avis sur Locally AI](/fr/power-local-llm/locally-ai-review) — une app gratuite pour appareils Apple qui exécute des modèles avec MLX.",
          "[Avis sur Enclave AI](/fr/power-local-llm/enclave-ai-review) — une app hybride avec abonnement Pro.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Mobile & Edge LLMs",
    "title": "Reseña de OfflineGPT: descarga gratuita, con suscripción Premium",
    "seoTitle": "OfflineGPT: descarga gratuita, con suscripción Premium",
    "intro": "OfflineGPT es una app para iPhone, listada en el App Store bajo KasTech Solutions LLC, que según su desarrollador ejecuta modelos de lenguaje de código abierto por completo en el teléfono. Esta reseña se basa en el [sitio web](https://offlinegptapp.com) y las preguntas frecuentes del desarrollador y en la ficha del App Store con su historial de versiones (versión 1.3.1, 15 de diciembre de 2026), consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado OfflineGPT.",
    "metaDescription": "Reseña de OfflineGPT: descarga gratuita en iPhone y suscripción Premium en el App Store. Qué afirma el desarrollador sobre IA local y alternativas.",
    "twitterDescription": "Reseña de OfflineGPT: descarga gratuita, suscripción Premium en el App Store y otras apps con el mismo nombre. Qué dice el desarrollador sobre la IA local.",
    "audience": "Quienes tienen un iPhone y quieren una app de chat de IA sin conexión, y necesitan saber de qué app se trata, cuánto cuesta Premium y qué dice el desarrollador sobre privacidad y modelos.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de OfflineGPT",
    "targetKeywords": [
      "reseña offlinegpt",
      "offlinegpt app",
      "offlinegpt premium",
      "offlinegpt iphone",
      "app ia sin conexión iphone",
      "offlinegpt vs pocketpal"
    ],
    "leadAnswerBlock": "**OfflineGPT (versión 1.3.1) es una app gratuita para iPhone de KasTech Solutions LLC que, según su desarrollador, ejecuta modelos de lenguaje de código abierto por completo en el dispositivo.** **El App Store lista una suscripción Premium, y otras apps de la tienda llevan un nombre parecido.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿OfflineGPT es realmente gratis?",
        "answer": "La descarga es gratuita, pero el App Store lista compras dentro de la app, entre ellas una suscripción Premium mensual y otra anual. Las preguntas frecuentes del desarrollador dicen que la función básica sin conexión es gratis y que algunos modelos o funciones premium pueden ser compras opcionales; ninguna de las dos fuentes detalla qué desbloquea Premium.",
        "bullets": [
          "Precios en el App Store de España en la última comprobación: Premium mensual 5,99 €, Premium anual 44,99 €.",
          "Preguntas frecuentes del desarrollador: iOS 16 o posterior, iPhone 12 o más reciente, se recomienda iPhone 14 Pro o posterior.",
          "Los modelos se descargan una vez por Internet; las preguntas frecuentes dan unos 1 a 2 GB para los pequeños y 3 a 5 GB para los mayores.",
          "Otras apps de iPhone del App Store también llevan «OfflineGPT» en el nombre: comprueba el nombre del desarrollador."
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
        "label": "Antes de instalar OfflineGPT",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es OfflineGPT?",
        "anchor": "what-is-offlinegpt"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Precios",
        "anchor": "pricing"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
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
        "label": "Lo que no pudimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "OfflineGPT es una app de chat para iPhone que, según su desarrollador, descarga una vez modelos de lenguaje de código abierto cuantizados y después responde en el teléfono sin cuenta."
          },
          {
            "type": "plain-terms",
            "text": "La instalas desde el App Store, descargas un modelo con conexión y chateas; el desarrollador dice que después la app no necesita red, y en la tienda figura una suscripción Premium."
          }
        ],
        "items": [
          "Mantenimiento: la versión 1.3.1 salió el 15 de diciembre de 2026 según el historial del App Store, así que no se aplica ninguna advertencia de proyecto abandonado.",
          "Coste: descarga gratuita; Premium mensual y anual figuran como compras dentro de la app, con precios que cambian según el país.",
          "Plataformas: iPhone con iOS 16 o posterior según el desarrollador; la ficha del App Store muestra además iPad y Mac como «diseñada para iPad», algo que las preguntas frecuentes no ofrecen.",
          "Privacidad: el desarrollador declara cero telemetría, sin cuenta y sin conexión de red tras la configuración; PromptQuorum no pudo comprobarlo.",
          "Nombre: otras apps del App Store se llaman también OfflineGPT; el sitio del desarrollador enlaza la ficha de KasTech Solutions LLC."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en el sitio web y las preguntas frecuentes del desarrollador y en la ficha del App Store, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido OfflineGPT."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar OfflineGPT",
        "content": [
          "**OfflineGPT se descarga gratis, pero el App Store lista una suscripción Premium y otras apps comparten el nombre: comprueba el desarrollador y el precio antes de pulsar Obtener.**"
        ],
        "items": [
          "Lo que el sitio no destaca: las [preguntas frecuentes del desarrollador](https://offlinegptapp.com) hablan de modelos o funciones premium como «compras opcionales dentro de la app», mientras que la [ficha del App Store](https://apps.apple.com/es/app/offlinegpt-offline-private/id6755918504) muestra suscripciones Premium mensual y anual sin decir qué desbloquean.",
          "Límite conocido: un usuario de la tienda informó de cierres inesperados al cargar modelos premium descargados, y el desarrollador respondió que algunos modelos grandes necesitan mucha memoria que ciertos dispositivos pueden no tener; las propias preguntas frecuentes recomiendan un iPhone 14 Pro o posterior para respuestas rápidas.",
          "Ojo: el desarrollador ofrece modelos «sin censura» y dice que entonces nada filtra la salida; de las respuestas eres responsable tú. Las preguntas frecuentes también aconsejan proteger el propio teléfono con un código.",
          "Qué app: una búsqueda del nombre en el App Store devuelve también otras apps tituladas OfflineGPT, de otros editores; usa el enlace del sitio del desarrollador y comprueba el nombre KasTech Solutions LLC.",
          "Alternativas: [PocketPal AI](/es/power-local-llm/pocketpal-ai-review), [Locally AI](/es/power-local-llm/locally-ai-review) o [Enclave AI](/es/power-local-llm/enclave-ai-review). Lo que añade esta página: las comprobaciones de precio, plataformas y nombre en un solo lugar."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado OfflineGPT."
      },
      "overview": {
        "id": "what-is-offlinegpt",
        "title": "¿Qué es OfflineGPT?",
        "content": [
          "**OfflineGPT es una app de chat para iPhone que, según su desarrollador, ejecuta modelos de lenguaje de código abierto cuantizados en el dispositivo y sin cuenta.** El desarrollador dice que eliges un modelo, lo descargas una vez y luego puedes chatear, resumir, traducir y escribir código sin conexión.",
          "El App Store indica como vendedor a KasTech Solutions LLC (U.S.). La página de privacidad del desarrollador no nombra empresa ni país, así que PromptQuorum no muestra bandera de sede."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**OfflineGPT se instala desde el App Store; la ficha es gratuita con compras dentro de la app y no se ofrece otra descarga.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "iPhone",
            "Cómo obtenerlo": "[App Store](https://apps.apple.com/es/app/offlinegpt-offline-private/id6755918504): gratis, compras en la app"
          },
          {
            "Opción": "iPad y Mac",
            "Cómo obtenerlo": "Figura «diseñada para iPad»; FAQ: sin versión de iPad"
          },
          {
            "Opción": "Android",
            "Cómo obtenerlo": "Sin versión, según las preguntas frecuentes"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[offlinegptapp.com](https://offlinegptapp.com)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "No se encontró repositorio público"
          }
        ],
        "note": "Versión revisada: 1.3.1, publicada el 15 de diciembre de 2026 según el historial del [App Store](https://apps.apple.com/es/app/offlinegpt-offline-private/id6755918504) (primera publicación el 5 de diciembre de 2025). PromptQuorum no la instaló."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**OfflineGPT necesita un iPhone 12 o más reciente con iOS 16 o posterior, y varios GB libres por cada modelo.**"
        ],
        "columns": [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Dispositivo",
            "Lo que dicen las fuentes": "iPhone 12 o más reciente; 14 Pro o posterior recomendado"
          },
          {
            "Elemento": "Sistema operativo",
            "Lo que dicen las fuentes": "iOS 16 o posterior"
          },
          {
            "Elemento": "Almacenamiento",
            "Lo que dicen las fuentes": "App de menos de 60 MB; modelos de 1 a 5 GB cada uno"
          },
          {
            "Elemento": "Internet",
            "Lo que dicen las fuentes": "Necesario una vez por cada modelo descargado"
          },
          {
            "Elemento": "Cuenta",
            "Lo que dicen las fuentes": "Ninguna, según el desarrollador"
          },
          {
            "Elemento": "Idiomas",
            "Lo que dicen las fuentes": "Interfaz en 12 idiomas, sin alemán, japonés, coreano ni chino"
          }
        ],
        "note": "Los tamaños de modelo y la lista de dispositivos vienen de las preguntas frecuentes del desarrollador; los idiomas de la interfaz, de la ficha del App Store."
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "Precios",
        "content": [
          "**La app se descarga gratis; el App Store lista una suscripción Premium de 5,99 € al mes o 44,99 € al año (tienda de España).**"
        ],
        "columns": [
          "Plan",
          "Precio (App Store España)"
        ],
        "rows": [
          {
            "Plan": "Descarga gratuita",
            "Precio (App Store España)": "0 €"
          },
          {
            "Plan": "Premium mensual",
            "Precio (App Store España)": "5,99 € al mes"
          },
          {
            "Plan": "Premium anual",
            "Precio (App Store España)": "44,99 € al año"
          }
        ],
        "note": "Precios de la ficha del App Store de España el 25 de diciembre de 2026; cambian según el país, y ni la ficha ni las preguntas frecuentes dicen con exactitud qué modelos o funciones desbloquea Premium."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Cada punto de abajo es una afirmación del desarrollador tomada de su sitio, sus preguntas frecuentes o el texto del App Store; nada se ha probado.**"
        ],
        "items": [
          "**Chat en el dispositivo.** Responde preguntas, resume, traduce, ayuda con textos y código, y funciona en modo avión una vez descargado un modelo, según las preguntas frecuentes.",
          "**Elección de modelo.** Varios modelos de código abierto cuantizados, unos ajustados para velocidad, otros para capacidad y algunos «sin censura», entre los que puedes cambiar.",
          "**Neural Engine.** Las preguntas frecuentes dicen que la app está optimizada para el Neural Engine de Apple para ahorrar batería en sesiones largas.",
          "**Historial local.** Según las preguntas frecuentes, las conversaciones se guardan en el teléfono y pueden borrarse automáticamente al cerrar.",
          "**Sin cuenta.** Según las preguntas frecuentes, no se pide correo ni número de teléfono."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Las preguntas frecuentes del desarrollador dicen que las conversaciones nunca salen del iPhone, con cero telemetría, sin SDK de seguimiento, sin servicio de informes de fallos y sin red publicitaria, y que la app no abre conexión de red tras la configuración.** Las descargas de modelos y las actualizaciones necesitan Internet, y las compras dentro de la app pasan por el App Store.",
          "La página de privacidad del sitio lleva la indicación «Last updated: December 2024», un año antes de la primera publicación en el App Store en diciembre de 2025, y el pie de página también muestra 2024. PromptQuorum no pudo saber si el texto se revisó para la app actual."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son afirmaciones del desarrollador, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red ni la etiqueta de privacidad del App Store."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Quienes tienen un iPhone reciente** y quieren probar una app de chat que, según el desarrollador, sigue funcionando sin conexión.",
          "**Quienes a menudo no tienen cobertura** y solo necesitan respuestas cortas, resúmenes o traducciones.",
          "**Quienes quieren empezar gratis** y comprobar qué añade una suscripción Premium antes de pagar."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Velocidad y calidad.** Las fuentes no publican ningún benchmark y PromptQuorum no hizo ninguno; las preguntas frecuentes comparan la app con ChatGPT y Claude, pero PromptQuorum no probó esa comparación.",
          "**Qué modelos incluye.** Las fuentes no nombran los modelos, sus licencias ni sus versiones.",
          "**Qué desbloquea Premium.** Ni la ficha ni las preguntas frecuentes dicen con exactitud qué modelos o funciones lo requieren.",
          "**Afirmaciones sobre uso sin conexión y privacidad.** Las afirmaciones del desarrollador no se probaron y no se inspeccionó tráfico.",
          "**Código y auditorías.** No se encontró repositorio público ni auditoría de seguridad independiente."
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
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)",
            "Plataformas": "iPhone, Android",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "App de código abierto que ejecuta modelos descargables en el teléfono"
          },
          {
            "App": "[Locally AI](/es/power-local-llm/locally-ai-review)",
            "Plataformas": "iPhone, Mac",
            "Precio / licencia": "Gratis / código cerrado",
            "Diferencia clave": "Ejecuta modelos en dispositivos Apple con MLX; sin código público"
          },
          {
            "App": "[Enclave AI](/es/power-local-llm/enclave-ai-review)",
            "Plataformas": "iPhone, Mac",
            "Precio / licencia": "Freemium / código cerrado",
            "Diferencia clave": "App híbrida con suscripción Pro; opciones locales y en la nube"
          }
        ],
        "note": "Compara el precio, la licencia y las plataformas actuales en la página de cada app antes de elegir; ninguna de estas apps se probó frente a OfflineGPT."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona OfflineGPT sin Internet?",
            "a": "Según el desarrollador, sí tras la configuración: hace falta conexión para descargar un modelo y después la app responde en el teléfono. PromptQuorum no probó el uso sin conexión."
          },
          {
            "q": "¿Hay versión para iPad, Mac o Android?",
            "a": "Las preguntas frecuentes del desarrollador dicen que solo iPhone. La ficha del App Store muestra iPad y Mac como «diseñada para iPad», es decir, la app de iPhone funciona allí; no hay versión de Android."
          },
          {
            "q": "¿Por qué aparecen varias apps llamadas OfflineGPT?",
            "a": "El nombre lo usan varios editores en el App Store. El sitio del desarrollador enlaza la ficha de KasTech Solutions LLC; parte de ese enlace y comprueba el nombre del desarrollador."
          },
          {
            "q": "¿Dónde pido ayuda?",
            "a": "El sitio del desarrollador y la ficha del App Store son los puntos de contacto que encontró PromptQuorum; el texto de las preguntas frecuentes leído no indica ninguna dirección de soporte."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "OfflineGPT es una app de chat para iPhone actualizada hace poco que dice ejecutar modelos de código abierto en el dispositivo sin cuenta, y la descarga es gratuita. En contra, el App Store lista una suscripción Premium cuyo contenido no se detalla, otras apps comparten el nombre, la página de privacidad del desarrollador es de 2024, las fuentes no nombran modelos y ninguna de sus afirmaciones sobre velocidad, uso sin conexión o privacidad se probó aquí. Encaja con quienes tienen iPhone y quieren probar una app de chat sin conexión gratuita comprobando antes las condiciones de Premium; quien necesite una app de código abierto o un cliente para Mac debería mirar las alternativas de arriba."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de OfflineGPT](https://offlinegptapp.com) — descripción del producto, preguntas frecuentes y página de privacidad, leídos el 25 de diciembre de 2026.",
          "[OfflineGPT en el App Store](https://apps.apple.com/es/app/offlinegpt-offline-private/id6755918504) — historial de versiones, compras dentro de la app, requisitos y página de valoraciones, leídos el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — una app de teléfono de código abierto para modelos locales.",
          "[Reseña de Locally AI](/es/power-local-llm/locally-ai-review) — una app gratuita para dispositivos Apple que ejecuta modelos con MLX.",
          "[Reseña de Enclave AI](/es/power-local-llm/enclave-ai-review) — una app híbrida con suscripción Pro.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Mobile & Edge LLMs",
    "title": "Análise do OfflineGPT: download grátis, com assinatura Premium",
    "seoTitle": "OfflineGPT: download grátis, com assinatura Premium",
    "intro": "O OfflineGPT é um app de iPhone, listado na App Store em nome da KasTech Solutions LLC, que segundo o desenvolvedor executa modelos de linguagem de código aberto inteiramente no telefone. Esta análise se baseia no [site](https://offlinegptapp.com) e nas perguntas frequentes do desenvolvedor e na página da App Store com o histórico de versões (versão 1.3.1, 15 de dezembro de 2026), consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o OfflineGPT.",
    "metaDescription": "Análise do OfflineGPT: download grátis no iPhone e assinatura Premium na App Store. O que o desenvolvedor afirma sobre IA local, modelos e alternativas.",
    "twitterDescription": "Análise do OfflineGPT: download grátis, assinatura Premium na App Store e outros apps com o mesmo nome. O que o desenvolvedor diz sobre IA local.",
    "audience": "Quem tem iPhone e quer um app de chat de IA offline e precisa saber de qual app se trata, quanto custa o Premium e o que o desenvolvedor diz sobre privacidade e modelos.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do OfflineGPT",
    "targetKeywords": [
      "análise offlinegpt",
      "offlinegpt app",
      "offlinegpt premium",
      "offlinegpt iphone",
      "app de ia offline iphone",
      "offlinegpt vs pocketpal"
    ],
    "leadAnswerBlock": "**O OfflineGPT (versão 1.3.1) é um app gratuito de iPhone da KasTech Solutions LLC que, segundo o desenvolvedor, executa modelos de linguagem de código aberto inteiramente no aparelho.** **A App Store lista uma assinatura Premium, e outros apps da loja têm nome parecido.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O OfflineGPT é mesmo grátis?",
        "answer": "O download é gratuito, mas a App Store lista compras dentro do app, entre elas uma assinatura Premium mensal e uma anual. As perguntas frequentes do desenvolvedor dizem que a função offline básica é gratuita e que alguns modelos ou recursos premium podem ser compras opcionais; nenhuma das duas fontes detalha o que o Premium libera.",
        "bullets": [
          "Preços na App Store do Brasil na última verificação: Premium mensal R$ 29,90, Premium anual R$ 249,90.",
          "Perguntas frequentes do desenvolvedor: iOS 16 ou posterior, iPhone 12 ou mais novo, recomendado iPhone 14 Pro ou mais novo.",
          "Os modelos são baixados uma vez pela internet; as perguntas frequentes citam cerca de 1 a 2 GB para os pequenos e 3 a 5 GB para os maiores.",
          "Outros apps de iPhone na App Store também têm “OfflineGPT” no nome: confira o nome do desenvolvedor."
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
        "label": "Antes de instalar o OfflineGPT",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o OfflineGPT?",
        "anchor": "what-is-offlinegpt"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Preços",
        "anchor": "pricing"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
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
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "O OfflineGPT é um app de chat para iPhone que, segundo o desenvolvedor, baixa uma vez modelos de linguagem de código aberto quantizados e depois responde no telefone sem conta."
          },
          {
            "type": "plain-terms",
            "text": "Você instala pela App Store, baixa um modelo com internet e conversa; o desenvolvedor diz que depois o app não precisa de rede, e a loja lista uma assinatura Premium."
          }
        ],
        "items": [
          "Manutenção: a versão 1.3.1 saiu em 15 de dezembro de 2026 segundo o histórico da App Store, então nenhum aviso de projeto parado se aplica.",
          "Custo: download gratuito; Premium mensal e anual aparecem como compras no app, com preços que variam por país.",
          "Plataformas: iPhone com iOS 16 ou posterior segundo o desenvolvedor; a página da App Store mostra também iPad e Mac como “projetado para iPad”, o que as perguntas frequentes do desenvolvedor não oferecem.",
          "Privacidade: o desenvolvedor declara zero telemetria, nenhuma conta e nenhuma conexão de rede após a configuração; a PromptQuorum não pôde verificar.",
          "Nome: outros apps da App Store também se chamam OfflineGPT; o site do desenvolvedor aponta para a página da KasTech Solutions LLC."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no site e nas perguntas frequentes do desenvolvedor e na página da App Store, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o OfflineGPT."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o OfflineGPT",
        "content": [
          "**O OfflineGPT é grátis para baixar, mas a App Store lista uma assinatura Premium e outros apps usam o mesmo nome: confira o desenvolvedor e o preço antes de tocar em Obter.**"
        ],
        "items": [
          "O que o site não destaca: as [perguntas frequentes do desenvolvedor](https://offlinegptapp.com) chamam modelos ou recursos premium de “compras opcionais no app”, enquanto a [página da App Store](https://apps.apple.com/br/app/offlinegpt-offline-private/id6755918504) mostra assinaturas Premium mensal e anual sem dizer o que elas liberam.",
          "Limite conhecido: um avaliador da loja relatou travamentos ao carregar modelos premium baixados, e o desenvolvedor respondeu que alguns modelos maiores exigem muita memória que certos aparelhos podem não ter; as próprias perguntas frequentes recomendam um iPhone 14 Pro ou mais novo para respostas rápidas.",
          "Cuidado: o desenvolvedor oferece modelos “sem censura” e diz que nada filtra então a saída; pelas respostas você é responsável. As perguntas frequentes também recomendam proteger o próprio telefone com senha.",
          "Qual app: uma busca pelo nome na App Store retorna também outros apps intitulados OfflineGPT, de outros editores; use o link do site do desenvolvedor e confira o nome KasTech Solutions LLC.",
          "Alternativas: [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review), [Locally AI](/pt/power-local-llm/locally-ai-review) ou [Enclave AI](/pt/power-local-llm/enclave-ai-review). O que esta página acrescenta: as checagens de preço, plataformas e nome num só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o OfflineGPT."
      },
      "overview": {
        "id": "what-is-offlinegpt",
        "title": "O que é o OfflineGPT?",
        "content": [
          "**O OfflineGPT é um app de chat para iPhone que, segundo o desenvolvedor, executa modelos de linguagem de código aberto quantizados no aparelho, sem conta.** O desenvolvedor diz que você escolhe um modelo, baixa uma vez e depois pode conversar, resumir, traduzir e escrever código sem conexão.",
          "A App Store indica como vendedor a KasTech Solutions LLC (U.S.). A página de privacidade do desenvolvedor não cita empresa nem país, por isso a PromptQuorum não mostra bandeira de sede."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O OfflineGPT é instalado pela App Store; a página é gratuita com compras no app e nenhum outro download é oferecido.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "iPhone",
            "Como obter": "[App Store](https://apps.apple.com/br/app/offlinegpt-offline-private/id6755918504): grátis, compras no app"
          },
          {
            "Opção": "iPad e Mac",
            "Como obter": "Listado como “projetado para iPad”; FAQ: sem versão de iPad"
          },
          {
            "Opção": "Android",
            "Como obter": "Sem versão, segundo as perguntas frequentes"
          },
          {
            "Opção": "Site",
            "Como obter": "[offlinegptapp.com](https://offlinegptapp.com)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "Nenhum repositório público encontrado"
          }
        ],
        "note": "Versão analisada: 1.3.1, lançada em 15 de dezembro de 2026 segundo o histórico da [App Store](https://apps.apple.com/br/app/offlinegpt-offline-private/id6755918504) (primeiro lançamento em 5 de dezembro de 2025). A PromptQuorum não a instalou."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**O OfflineGPT precisa de um iPhone 12 ou mais novo com iOS 16 ou posterior e de vários GB livres para cada modelo.**"
        ],
        "columns": [
          "Item",
          "O que as fontes dizem"
        ],
        "rows": [
          {
            "Item": "Aparelho",
            "O que as fontes dizem": "iPhone 12 ou mais novo; 14 Pro ou mais novo recomendado"
          },
          {
            "Item": "Sistema",
            "O que as fontes dizem": "iOS 16 ou posterior"
          },
          {
            "Item": "Armazenamento",
            "O que as fontes dizem": "App abaixo de 60 MB; modelos de cerca de 1 a 5 GB cada"
          },
          {
            "Item": "Internet",
            "O que as fontes dizem": "Necessária uma vez por modelo baixado"
          },
          {
            "Item": "Conta",
            "O que as fontes dizem": "Nenhuma, segundo o desenvolvedor"
          },
          {
            "Item": "Idiomas",
            "O que as fontes dizem": "Interface em 12 idiomas, sem alemão, japonês, coreano nem chinês"
          }
        ],
        "note": "Os tamanhos de modelo e a lista de aparelhos vêm das perguntas frequentes do desenvolvedor; os idiomas da interface, da página da App Store."
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "Preços",
        "content": [
          "**O app é grátis para baixar; a App Store lista uma assinatura Premium por R$ 29,90 ao mês ou R$ 249,90 ao ano (loja do Brasil).**"
        ],
        "columns": [
          "Plano",
          "Preço (App Store Brasil)"
        ],
        "rows": [
          {
            "Plano": "Download gratuito",
            "Preço (App Store Brasil)": "R$ 0"
          },
          {
            "Plano": "Premium mensal",
            "Preço (App Store Brasil)": "R$ 29,90 por mês"
          },
          {
            "Plano": "Premium anual",
            "Preço (App Store Brasil)": "R$ 249,90 por ano"
          }
        ],
        "note": "Preços da página da App Store do Brasil em 25 de dezembro de 2026; variam por país, e nem a página nem as perguntas frequentes dizem exatamente quais modelos ou recursos o Premium libera."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Cada item abaixo é uma declaração do desenvolvedor tirada do site, das perguntas frequentes ou do texto da App Store; nada foi testado.**"
        ],
        "items": [
          "**Chat no aparelho.** Responde perguntas, resume, traduz, ajuda com textos e código e funciona em modo avião depois de baixar um modelo, segundo as perguntas frequentes.",
          "**Escolha de modelo.** Vários modelos de código aberto quantizados, alguns ajustados para velocidade, outros para capacidade e alguns “sem censura”, entre os quais você pode alternar.",
          "**Neural Engine.** As perguntas frequentes dizem que o app é otimizado para o Neural Engine da Apple para poupar bateria em sessões longas.",
          "**Histórico local.** Segundo as perguntas frequentes, as conversas ficam no telefone e podem ser apagadas automaticamente ao fechar.",
          "**Sem conta.** Segundo as perguntas frequentes, não se pede e-mail nem número de telefone."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**As perguntas frequentes do desenvolvedor dizem que as conversas nunca saem do iPhone, com zero telemetria, nenhum SDK de rastreamento, nenhum serviço de relatório de falhas e nenhuma rede de anúncios, e que o app não abre conexão de rede após a configuração.** Downloads de modelos e atualizações precisam de internet, e as compras no app passam pela App Store.",
          "A página de privacidade do site traz “Last updated: December 2024”, um ano antes do primeiro lançamento na App Store em dezembro de 2025, e o rodapé também mostra 2024. A PromptQuorum não conseguiu saber se o texto foi revisto para o app atual."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede nem o rótulo de privacidade da App Store."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Quem tem um iPhone recente** e quer testar um app de chat que, segundo o desenvolvedor, continua funcionando sem conexão.",
          "**Quem muitas vezes fica sem sinal** e só precisa de respostas curtas, resumos ou traduções.",
          "**Quem quer começar de graça** e conferir o que uma assinatura Premium acrescenta antes de pagar."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Velocidade e qualidade.** As fontes não publicam benchmark e a PromptQuorum não fez nenhum; as perguntas frequentes comparam o app com ChatGPT e Claude, mas a PromptQuorum não testou essa comparação.",
          "**Quais modelos estão incluídos.** As fontes não citam os modelos, suas licenças nem suas versões.",
          "**O que o Premium libera.** Nem a página nem as perguntas frequentes dizem exatamente quais modelos ou recursos o exigem.",
          "**Declarações sobre uso offline e privacidade.** As declarações do desenvolvedor não foram testadas e nenhum tráfego foi inspecionado.",
          "**Código e auditorias.** Não foi encontrado repositório público nem auditoria de segurança independente."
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
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)",
            "Plataformas": "iPhone, Android",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "App de código aberto que executa modelos baixáveis no telefone"
          },
          {
            "App": "[Locally AI](/pt/power-local-llm/locally-ai-review)",
            "Plataformas": "iPhone, Mac",
            "Preço / licença": "Grátis / código fechado",
            "Diferença principal": "Executa modelos em aparelhos Apple com MLX; sem fonte pública"
          },
          {
            "App": "[Enclave AI](/pt/power-local-llm/enclave-ai-review)",
            "Plataformas": "iPhone, Mac",
            "Preço / licença": "Freemium / código fechado",
            "Diferença principal": "App híbrido com assinatura Pro; opções locais e na nuvem"
          }
        ],
        "note": "Compare o preço, a licença e as plataformas atuais na página de cada app antes de escolher; nenhum desses apps foi testado contra o OfflineGPT."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O OfflineGPT funciona sem internet?",
            "a": "Segundo o desenvolvedor, sim após a configuração: é preciso conexão para baixar um modelo e depois o app responde no telefone. A PromptQuorum não testou o uso offline."
          },
          {
            "q": "Existe versão para iPad, Mac ou Android?",
            "a": "As perguntas frequentes do desenvolvedor dizem que só iPhone. A página da App Store mostra iPad e Mac como “projetado para iPad”, ou seja, o app de iPhone roda lá; não há versão para Android."
          },
          {
            "q": "Por que aparecem vários apps chamados OfflineGPT?",
            "a": "O nome é usado por mais de um editor na App Store. O site do desenvolvedor aponta para a página da KasTech Solutions LLC; comece por esse link e confira o nome do desenvolvedor."
          },
          {
            "q": "Onde peço ajuda?",
            "a": "O site do desenvolvedor e a página da App Store são os pontos de contato que a PromptQuorum encontrou; o texto das perguntas frequentes lido não traz endereço de suporte."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O OfflineGPT é um app de chat para iPhone atualizado recentemente que diz executar modelos de código aberto no aparelho sem conta, e o download é gratuito. Em contrapartida, a App Store lista uma assinatura Premium cujo conteúdo não é detalhado, outros apps usam o mesmo nome, a página de privacidade do desenvolvedor é de 2024, as fontes não citam modelos e nenhuma de suas declarações sobre velocidade, uso offline ou privacidade foi testada aqui. Serve para quem tem iPhone e quer experimentar um app de chat offline gratuito conferindo antes as condições do Premium; quem precisa de um app de código aberto ou de um cliente para Mac deve olhar as alternativas acima."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do OfflineGPT](https://offlinegptapp.com) — descrição do produto, perguntas frequentes e página de privacidade, lidos em 25 de dezembro de 2026.",
          "[OfflineGPT na App Store](https://apps.apple.com/br/app/offlinegpt-offline-private/id6755918504) — histórico de versões, compras no app, requisitos e página de avaliações, lidos em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — um app de telefone de código aberto para modelos locais.",
          "[Análise do Locally AI](/pt/power-local-llm/locally-ai-review) — um app gratuito para aparelhos Apple que executa modelos com MLX.",
          "[Análise do Enclave AI](/pt/power-local-llm/enclave-ai-review) — um app híbrido com assinatura Pro.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Mobile & Edge LLMs",
    "title": "OfflineGPTレビュー：ダウンロードは無料、Premiumサブスクリプションあり",
    "seoTitle": "OfflineGPT：無料ダウンロード、Premiumサブスクあり",
    "intro": "OfflineGPTは、App StoreでKasTech Solutions LLCの名義で公開されているiPhoneアプリで、開発元によればオープンソースの言語モデルを端末内だけで実行します。このレビューは、開発元の[サイト](https://offlinegptapp.com)とFAQ、App Storeの掲載情報とバージョン履歴（バージョン1.3.1、2026年12月15日）を2026年12月25日に確認した内容に基づいており、PromptQuorumはOfflineGPTをインストールもテストもしていません。",
    "metaDescription": "OfflineGPTレビュー：iPhoneで無料ダウンロードでき、App StoreにはPremiumサブスクリプションがあります。端末内AI、モデル、代替アプリについて開発元の主張を整理します。",
    "twitterDescription": "OfflineGPTレビュー：無料ダウンロード、App StoreにPremiumサブスクあり、同名の別アプリも存在。端末内AIについての開発元の説明を整理。",
    "audience": "オフラインで使えるAIチャットアプリをiPhoneで探していて、どのアプリなのか、Premiumの料金はいくらか、プライバシーとモデルについて開発元が何と述べているかを知りたい方。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OfflineGPTレビュー",
    "targetKeywords": [
      "offlinegpt レビュー",
      "offlinegpt アプリ",
      "offlinegpt premium",
      "offlinegpt iphone",
      "オフライン ai アプリ iphone",
      "offlinegpt pocketpal 比較"
    ],
    "leadAnswerBlock": "**OfflineGPT（バージョン1.3.1）は、KasTech Solutions LLCが提供する無料のiPhoneアプリで、開発元によればオープンソースの言語モデルを端末内だけで実行します。** **App StoreにはPremiumサブスクリプションが掲載されており、似た名前の別アプリもあります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "OfflineGPTは本当に無料ですか？",
        "answer": "ダウンロードは無料ですが、App Storeには月額と年額のPremiumサブスクリプションを含むアプリ内課金が掲載されています。開発元のFAQは、オフラインの基本機能は無料で、一部のプレミアムモデルや機能は任意のアプリ内課金になる場合があると述べていますが、Premiumで何が使えるようになるかはどちらの情報源にも明記されていません。",
        "bullets": [
          "最後に確認した日本のApp Storeの価格：Premium月額¥800、Premium年額¥6,000。",
          "開発元のFAQ：iOS 16以降、iPhone 12以降、高速な応答にはiPhone 14 Pro以降を推奨。",
          "モデルはインターネット経由で一度ダウンロードします。FAQでは小型が約1〜2 GB、大型が3〜5 GBとされています。",
          "App Storeには名前に「OfflineGPT」を含む他社のiPhoneアプリもあるため、開発元名を確認してください。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡易回答",
        "anchor": "quick-answer"
      },
      {
        "label": "OfflineGPTをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "OfflineGPTとは",
        "anchor": "what-is-offlinegpt"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "必要環境",
        "anchor": "requirements"
      },
      {
        "label": "料金",
        "anchor": "pricing"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "こんな人向け",
        "anchor": "who-should-use"
      },
      {
        "label": "確認できなかったこと",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合と代替",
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
            "text": "OfflineGPTは、開発元によれば量子化されたオープンソースの言語モデルを一度ダウンロードし、その後はアカウントなしでiPhone上で応答するチャットアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "App Storeからインストールし、オンラインでモデルをダウンロードしてチャットします。開発元はその後ネットワークは不要としており、ストアにはPremiumサブスクリプションが掲載されています。"
          }
        ],
        "items": [
          "メンテナンス：App Storeのバージョン履歴によれば、バージョン1.3.1は2026年12月15日に公開されたため、放置プロジェクトの警告は該当しません。",
          "費用：ダウンロードは無料。Premiumの月額・年額はアプリ内課金として掲載され、価格は国によって異なります。",
          "対応端末：開発元によればiOS 16以降のiPhone。App Storeの掲載には、iPadとMacも「iPad向けに設計」と表示されていますが、開発元のFAQは提供していないとしています。",
          "プライバシー：開発元はテレメトリーなし、アカウントなし、セットアップ後はネットワーク接続なしとしていますが、PromptQuorumは確認できていません。",
          "名前：App Storeには同名のOfflineGPTという別アプリもあり、開発元のサイトはKasTech Solutions LLCの掲載へリンクしています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "このレビューは、2026年12月25日に読んだ開発元のサイトとFAQ、App Storeの掲載情報に基づきます。PromptQuorumはOfflineGPTをインストール・実行・計測していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OfflineGPTをインストールする前に",
        "content": [
          "**OfflineGPTは無料でダウンロードできますが、App StoreにはPremiumサブスクリプションがあり、同名の別アプリもあります。「入手」を押す前に開発元と価格を確認してください。**"
        ],
        "items": [
          "サイトが前面に出していないこと：[開発元のFAQ](https://offlinegptapp.com)はプレミアムモデルや機能を「任意のアプリ内課金」と述べる一方、[App Storeの掲載](https://apps.apple.com/jp/app/offlinegpt-offline-private/id6755918504)にはPremiumの月額・年額サブスクリプションが載っており、何が使えるようになるかは書かれていません。",
          "既知の制限：ストアのレビューには、ダウンロードしたプレミアムモデルの読み込み時にクラッシュするという報告があり、開発元は、大型モデルは大量のメモリを要し、端末によっては足りない場合があると返信しています。FAQ自体も、高速な応答にはiPhone 14 Pro以降を推奨しています。",
          "注意点：開発元は「検閲なし」のモデルを提供し、その場合は出力を何もフィルターしないとしています。回答の扱いは利用者の責任です。FAQは端末自体もパスコードで保護するよう勧めています。",
          "どのアプリか：App Storeで名前を検索すると、別の提供元のOfflineGPTというタイトルのアプリも表示されます。開発元のサイトのリンクから入り、開発元名がKasTech Solutions LLCであることを確認してください。",
          "代替候補：[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)、[Locally AI](/ja/power-local-llm/locally-ai-review)、[Enclave AI](/ja/power-local-llm/enclave-ai-review)。このページが補うもの：価格・対応端末・名前の確認を一か所にまとめています。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはOfflineGPTをインストールもテストもしていません。"
      },
      "overview": {
        "id": "what-is-offlinegpt",
        "title": "OfflineGPTとは",
        "content": [
          "**OfflineGPTは、開発元によれば量子化されたオープンソースの言語モデルをアカウントなしで端末内で実行するiPhone向けチャットアプリです。** 開発元は、モデルを選んで一度ダウンロードすれば、その後は接続なしでチャット、要約、翻訳、コード作成ができるとしています。",
          "App Storeでは販売元がKasTech Solutions LLC (U.S.)と表示されています。開発元のプライバシーページには会社名も国も記載がないため、PromptQuorumは本社所在国の旗を表示していません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**OfflineGPTはApp Storeからインストールします。掲載は無料でアプリ内課金があり、他のダウンロード方法は提供されていません。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "iPhone",
            "入手方法": "[App Store](https://apps.apple.com/jp/app/offlinegpt-offline-private/id6755918504)：無料、アプリ内課金"
          },
          {
            "項目": "iPad・Mac",
            "入手方法": "「iPad向けに設計」と表示。FAQはiPad版なしとする"
          },
          {
            "項目": "Android",
            "入手方法": "FAQによれば提供なし"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[offlinegptapp.com](https://offlinegptapp.com)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "公開リポジトリは見つからず"
          }
        ],
        "note": "確認したバージョン：1.3.1。[App Store](https://apps.apple.com/jp/app/offlinegpt-offline-private/id6755918504)のバージョン履歴によれば2026年12月15日の公開で、初回公開は2025年12月5日です。PromptQuorumはインストールしていません。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "必要環境",
        "content": [
          "**OfflineGPTにはiOS 16以降のiPhone 12以降と、モデルごとに数GBの空き容量が必要です。**"
        ],
        "columns": [
          "項目",
          "情報源の記述"
        ],
        "rows": [
          {
            "項目": "端末",
            "情報源の記述": "iPhone 12以降。14 Pro以降を推奨"
          },
          {
            "項目": "OS",
            "情報源の記述": "iOS 16以降"
          },
          {
            "項目": "ストレージ",
            "情報源の記述": "アプリは60 MB未満、モデルは各約1〜5 GB"
          },
          {
            "項目": "インターネット",
            "情報源の記述": "モデルのダウンロード時に一度必要"
          },
          {
            "項目": "アカウント",
            "情報源の記述": "開発元によれば不要"
          },
          {
            "項目": "言語",
            "情報源の記述": "App Storeの表示は12言語で、日本語は含まれない"
          }
        ],
        "note": "モデルのサイズと対応端末は開発元のFAQ、表示言語はApp Storeの掲載情報に基づきます。日本語、ドイツ語、韓国語、中国語の表示は含まれていません。"
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "料金",
        "content": [
          "**アプリは無料でダウンロードでき、App StoreにはPremiumサブスクリプションが月額¥800または年額¥6,000で掲載されています（日本のストア）。**"
        ],
        "columns": [
          "プラン",
          "価格（日本のApp Store）"
        ],
        "rows": [
          {
            "プラン": "無料ダウンロード",
            "価格（日本のApp Store）": "¥0"
          },
          {
            "プラン": "Premium月額",
            "価格（日本のApp Store）": "月額¥800"
          },
          {
            "プラン": "Premium年額",
            "価格（日本のApp Store）": "年額¥6,000"
          }
        ],
        "note": "2026年12月25日時点の日本のApp Store掲載価格です。国によって異なり、掲載情報にもFAQにもPremiumで利用できるモデルや機能は明確に書かれていません。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はすべて開発元のサイト、FAQ、App Storeの説明に書かれた開発元の主張で、いずれもテストしていません。**"
        ],
        "items": [
          "**端末内チャット。** FAQによれば、質問への回答、要約、翻訳、文章とコードの支援ができ、モデルをダウンロードした後は機内モードでも動作します。",
          "**モデルの選択。** 量子化されたオープンソースモデルが複数あり、速度重視、能力重視、「検閲なし」のものがあって切り替えられます。",
          "**Neural Engine。** FAQによれば、長時間の利用でバッテリーを節約するためAppleのNeural Engineに最適化されています。",
          "**ローカル履歴。** FAQによれば、会話は端末内に保存され、終了時に自動で消去する設定もできます。",
          "**アカウント不要。** FAQによれば、メールアドレスも電話番号も求められません。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**開発元のFAQは、会話はiPhoneの外に出ず、テレメトリー、トラッキングSDK、クラッシュ報告サービス、広告ネットワークはなく、セットアップ後はネットワーク接続も行わないとしています。** モデルのダウンロードと更新にはインターネットが必要で、アプリ内課金はApp Store経由です。",
          "サイトのプライバシーページには「Last updated: December 2024」とあり、2025年12月のApp Store初公開より1年前で、フッターにも2024年と表示されています。PromptQuorumは、この文面が現在のアプリ向けに見直されたかどうかを判断できませんでした。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発元の記述であり、監査結果ではありません。PromptQuorumはネットワーク通信もApp Storeのプライバシー表示も確認していません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "こんな人向け",
        "items": [
          "**比較的新しいiPhoneを使っている方**で、開発元によれば接続なしでも動くチャットアプリを試したい方。",
          "**電波が届かない場面が多い方**で、短い回答、要約、翻訳があれば足りる方。",
          "**無料で始めたい方**で、支払う前にPremiumで何が増えるか確認する方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**速度と品質。** 情報源はベンチマークを公開しておらず、PromptQuorumも計測していません。FAQはChatGPTやClaudeとの比較に触れますが、PromptQuorumはその比較を検証していません。",
          "**含まれるモデル。** 情報源はモデル名、ライセンス、バージョンを挙げていません。",
          "**Premiumで使えるもの。** 掲載情報にもFAQにも、どのモデルや機能に必要かは明記されていません。",
          "**オフラインとプライバシーの主張。** 開発元の記述はテストしておらず、通信も検査していません。",
          "**ソースと監査。** 公開リポジトリも独立したセキュリティ監査も見つかりませんでした。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)",
            "対応OS": "iPhone、Android",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "ダウンロードしたモデルを端末で実行するオープンソースのスマホアプリ"
          },
          {
            "アプリ": "[Locally AI](/ja/power-local-llm/locally-ai-review)",
            "対応OS": "iPhone、Mac",
            "価格／ライセンス": "無料／クローズドソース",
            "主な違い": "MLXでAppleデバイス上でモデルを実行。ソースは非公開"
          },
          {
            "アプリ": "[Enclave AI](/ja/power-local-llm/enclave-ai-review)",
            "対応OS": "iPhone、Mac",
            "価格／ライセンス": "フリーミアム／クローズドソース",
            "主な違い": "Proサブスクリプションがあるハイブリッドアプリ。ローカルとクラウドの両方"
          }
        ],
        "note": "選ぶ前に、各アプリのページで最新の価格・ライセンス・対応OSを確認してください。これらのアプリをOfflineGPTと比較テストしたわけではありません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OfflineGPTはインターネットなしで動きますか？",
            "a": "開発元によれば、セットアップ後は動きます。モデルのダウンロードには接続が必要で、その後はiPhone上で応答します。PromptQuorumはオフライン動作を試していません。"
          },
          {
            "q": "iPad版、Mac版、Android版はありますか？",
            "a": "開発元のFAQはiPhoneのみとしています。App StoreではiPadとMacが「iPad向けに設計」と表示されており、iPhoneアプリがそこで動くという意味です。Android版はありません。"
          },
          {
            "q": "OfflineGPTという名前のアプリが複数出てくるのはなぜですか？",
            "a": "この名前はApp Storeで複数の提供元が使っています。開発元のサイトはKasTech Solutions LLCの掲載へリンクしているので、そのリンクから入り、開発元名を確認してください。"
          },
          {
            "q": "サポートはどこで受けられますか？",
            "a": "PromptQuorumが見つけた連絡先は開発元のサイトとApp Storeの掲載で、読んだFAQの本文にサポート用の連絡先は記載されていません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "OfflineGPTは、最近更新されたiPhone向けチャットアプリで、アカウントなしでオープンソースのモデルを端末内で実行するとされ、ダウンロードは無料です。一方で、App StoreにはPremiumサブスクリプションが掲載されているのに内容が明記されておらず、同名の別アプリがあり、開発元のプライバシーページは2024年付けで、情報源はモデル名を挙げておらず、速度・オフライン動作・プライバシーに関する記述はここでは検証していません。無料のオフラインチャットアプリを試したく、先にPremiumの条件を確認するiPhoneユーザーに向きます。オープンソースのアプリやMac向けクライアントが必要な方は、上の代替候補を見てください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[OfflineGPTサイト](https://offlinegptapp.com) — 製品説明、FAQ、プライバシーページ。2026年12月25日に確認。",
          "[App StoreのOfflineGPT](https://apps.apple.com/jp/app/offlinegpt-offline-private/id6755918504) — バージョン履歴、アプリ内課金、動作環境、評価ページ。2026年12月25日に確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — ローカルモデル向けのオープンソースのスマホアプリ。",
          "[Locally AIレビュー](/ja/power-local-llm/locally-ai-review) — MLXでモデルを動かす、Appleデバイス向けの無料アプリ。",
          "[Enclave AIレビュー](/ja/power-local-llm/enclave-ai-review) — Proサブスクリプションがあるハイブリッドアプリ。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの完全なカタログ。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Mobile & Edge LLMs",
    "title": "OfflineGPT 评测：免费下载，另有 Premium 订阅",
    "seoTitle": "OfflineGPT：免费下载，另有 Premium 订阅",
    "intro": "OfflineGPT 是一款 iPhone 应用，在 App Store 上以 KasTech Solutions LLC 的名义上架，据开发方称完全在手机上运行开源语言模型。本评测基于开发方的[网站](https://offlinegptapp.com)和常见问题，以及 App Store 的商店页面和版本历史（1.3.1 版，2026 年 12 月 15 日），查阅日期为 2026 年 12 月 25 日；PromptQuorum 没有安装或测试过 OfflineGPT。",
    "metaDescription": "OfflineGPT 评测：iPhone 上可免费下载，App Store 另列 Premium 订阅。梳理开发方对设备端 AI、模型和替代应用的说法，另有同名应用提示。",
    "twitterDescription": "OfflineGPT 评测：免费下载，App Store 列有 Premium 订阅，还有同名的其他应用。开发方对设备端 AI 的说法。",
    "audience": "想在 iPhone 上使用离线 AI 聊天应用，并想弄清是哪一款应用、Premium 多少钱、开发方对隐私和模型怎么说的读者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OfflineGPT 评测",
    "targetKeywords": [
      "offlinegpt 评测",
      "offlinegpt 应用",
      "offlinegpt premium",
      "offlinegpt iphone",
      "iphone 离线 ai 应用",
      "offlinegpt 对比 pocketpal"
    ],
    "leadAnswerBlock": "**OfflineGPT（1.3.1 版）是 KasTech Solutions LLC 推出的免费 iPhone 应用，据开发方称完全在设备上运行开源语言模型。** **App Store 列有 Premium 订阅，商店里还有名称相近的其他应用。**",
    "quickAnswerTop": {
      "zh": {
        "question": "OfflineGPT 真的免费吗？",
        "answer": "下载免费，但 App Store 列出了应用内购买，其中有 Premium 月度订阅和年度订阅。开发方的常见问题称基础离线功能免费，部分高级模型或功能可能是可选的应用内购买；这两个来源都没有说明 Premium 具体解锁什么。",
        "bullets": [
          "最近一次查看的美国 App Store 价格：Premium 月度 $4.99，Premium 年度 $39.99。",
          "开发方常见问题：需要 iOS 16 或更高版本，iPhone 12 或更新机型，快速响应建议 iPhone 14 Pro 或更新机型。",
          "模型需通过互联网下载一次；常见问题给出的体积是小型约 1 到 2 GB，大型 3 到 5 GB。",
          "App Store 上还有其他名称含“OfflineGPT”的 iPhone 应用，请核对开发者名称。"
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
        "label": "安装 OfflineGPT 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "OfflineGPT 是什么？",
        "anchor": "what-is-offlinegpt"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "运行要求",
        "anchor": "requirements"
      },
      {
        "label": "价格",
        "anchor": "pricing"
      },
      {
        "label": "资料确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁使用",
        "anchor": "who-should-use"
      },
      {
        "label": "我们无法核实的内容",
        "anchor": "who-should-not-use"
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
        "label": "资料来源",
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
            "text": "OfflineGPT 是一款 iPhone 聊天应用，据开发方称先一次性下载量化的开源语言模型，之后无需账号即可在手机上回答。"
          },
          {
            "type": "plain-terms",
            "text": "你从 App Store 安装，联网下载一个模型后开始聊天；开发方称此后应用不需要网络，商店里则列有 Premium 订阅。"
          }
        ],
        "items": [
          "维护情况：据 App Store 版本历史，1.3.1 版发布于 2026 年 12 月 15 日，因此不适用“项目已停更”警告。",
          "费用：下载免费；Premium 月度和年度订阅列为应用内购买，价格因国家而异。",
          "平台：据开发方为 iOS 16 或更高版本的 iPhone；App Store 页面还把 iPad 和 Mac 标为“为 iPad 设计”，而开发方的常见问题称不提供。",
          "隐私：开发方称零遥测、无需账号、设置完成后不再联网；PromptQuorum 无法核实。",
          "名称：App Store 上还有其他应用同名 OfflineGPT；开发方网站链接的是 KasTech Solutions LLC 的商店页面。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测基于 2026 年 12 月 25 日阅读的开发方网站、常见问题和 App Store 页面。PromptQuorum 没有安装、运行或测量过 OfflineGPT。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 OfflineGPT 之前",
        "content": [
          "**OfflineGPT 可免费下载，但 App Store 列有 Premium 订阅，且有其他应用同名；点“获取”之前请先核对开发者和价格。**"
        ],
        "items": [
          "网站没有突出的一点：[开发方常见问题](https://offlinegptapp.com)把高级模型或功能称为“可选的应用内购买”，而 [App Store 页面](https://apps.apple.com/us/app/offlinegpt-offline-private/id6755918504)列有 Premium 月度和年度订阅，却没有说明它们解锁什么。",
          "已知限制：有商店评论者反映加载已下载的高级模型时应用崩溃，开发方回复称部分大型模型需要大量内存，某些设备可能不足；常见问题本身也建议用 iPhone 14 Pro 或更新机型获得快速响应。",
          "注意：开发方提供“无审查”模型，并称此时没有任何内容过滤，回答由你自行负责；常见问题还建议给手机本身设置密码保护。",
          "哪一款：在 App Store 搜索该名称，还会出现其他发行方的同名应用；请从开发方网站上的链接进入，并核对开发者名称为 KasTech Solutions LLC。",
          "替代方案：[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)、[Locally AI](/zh/power-local-llm/locally-ai-review)、[Enclave AI](/zh/power-local-llm/enclave-ai-review)。本页补充的内容：把价格、平台和名称核对集中在一处。"
        ],
        "note": "查阅日期：2026 年 12 月 25 日；PromptQuorum 未安装或测试 OfflineGPT。"
      },
      "overview": {
        "id": "what-is-offlinegpt",
        "title": "OfflineGPT 是什么？",
        "content": [
          "**OfflineGPT 是一款 iPhone 聊天应用，据开发方称无需账号即可在设备上运行量化的开源语言模型。** 开发方称，你选择并一次性下载模型后，无需联网即可聊天、总结、翻译和写代码。",
          "App Store 把卖家标为 KasTech Solutions LLC (U.S.)。开发方的隐私页面没有写明公司或国家，因此 PromptQuorum 不显示总部国旗。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**OfflineGPT 通过 App Store 安装；商店页面免费并带应用内购买，没有其他下载渠道。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "iPhone",
            "获取方式": "[App Store](https://apps.apple.com/us/app/offlinegpt-offline-private/id6755918504)：免费，含应用内购买"
          },
          {
            "选项": "iPad 和 Mac",
            "获取方式": "标为“为 iPad 设计”；常见问题称无 iPad 版"
          },
          {
            "选项": "Android",
            "获取方式": "据常见问题无版本"
          },
          {
            "选项": "官网",
            "获取方式": "[offlinegptapp.com](https://offlinegptapp.com)"
          },
          {
            "选项": "源代码",
            "获取方式": "未找到公开仓库"
          }
        ],
        "note": "评测版本：1.3.1，据 [App Store](https://apps.apple.com/us/app/offlinegpt-offline-private/id6755918504) 版本历史发布于 2026 年 12 月 15 日（首次发布为 2025 年 12 月 5 日）。PromptQuorum 没有安装。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "运行要求",
        "content": [
          "**OfflineGPT 需要 iPhone 12 或更新机型并运行 iOS 16 或更高版本，每个模型还需要数 GB 可用空间。**"
        ],
        "columns": [
          "项目",
          "资料说明"
        ],
        "rows": [
          {
            "项目": "设备",
            "资料说明": "iPhone 12 或更新；建议 14 Pro 或更新"
          },
          {
            "项目": "操作系统",
            "资料说明": "iOS 16 或更高"
          },
          {
            "项目": "存储",
            "资料说明": "应用小于 60 MB；模型各约 1 到 5 GB"
          },
          {
            "项目": "网络",
            "资料说明": "每次下载模型时需要一次"
          },
          {
            "项目": "账号",
            "资料说明": "据开发方无需账号"
          },
          {
            "项目": "语言",
            "资料说明": "App Store 界面 12 种语言，不含中文"
          }
        ],
        "note": "模型体积和设备列表来自开发方常见问题；界面语言来自 App Store 页面，其中不含德语、日语、韩语和中文。"
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "价格",
        "content": [
          "**应用可免费下载；App Store 列有 Premium 订阅，美国区每月 $4.99 或每年 $39.99。**"
        ],
        "columns": [
          "方案",
          "美国 App Store 价格"
        ],
        "rows": [
          {
            "方案": "免费下载",
            "美国 App Store 价格": "$0"
          },
          {
            "方案": "Premium 月度",
            "美国 App Store 价格": "每月 $4.99"
          },
          {
            "方案": "Premium 年度",
            "美国 App Store 价格": "每年 $39.99"
          }
        ],
        "note": "价格取自 2026 年 12 月 25 日的美国 App Store 页面；各国不同，页面和常见问题都没有明确说明 Premium 解锁哪些模型或功能。"
      },
      "features": {
        "id": "key-features",
        "title": "资料确认的功能",
        "content": [
          "**以下每一项都是开发方在网站、常见问题或 App Store 文字中的说法，均未经测试。**"
        ],
        "items": [
          "**设备端聊天。** 据常见问题，可回答问题、总结、翻译、协助写作和代码，下载模型后在飞行模式下也能使用。",
          "**模型选择。** 多个量化的开源模型，有的偏重速度，有的偏重能力，也有“无审查”的，可随时切换。",
          "**Neural Engine。** 常见问题称应用针对 Apple 的 Neural Engine 优化，以便在长时间使用时省电。",
          "**本地历史。** 据常见问题，对话保存在手机上，并可设置关闭时自动清除。",
          "**无需账号。** 据常见问题，不要求邮箱或电话号码。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**开发方的常见问题称对话不会离开 iPhone，没有遥测、追踪 SDK、崩溃报告服务或广告网络，设置完成后应用也不建立网络连接。** 下载模型和更新需要联网，应用内购买则通过 App Store 完成。",
          "网站上的隐私页面标注“Last updated: December 2024”，比 2025 年 12 月的 App Store 首次发布早一年，页脚也显示 2024 年。PromptQuorum 无法判断该文本是否针对当前应用审阅过。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是开发方自己的说法，不是审计结果。PromptQuorum 没有检查网络流量，也没有检查 App Store 的隐私标签。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁使用",
        "items": [
          "**使用较新 iPhone 的用户**，想试试据开发方称断网也能继续工作的聊天应用。",
          "**经常没有信号的人**，只需要简短回答、总结或翻译。",
          "**想免费起步的人**，并愿意在付费前先看清 Premium 增加了什么。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**速度与质量。** 资料没有发布基准测试，PromptQuorum 也没有做过；常见问题把应用与 ChatGPT 和 Claude 作了比较，但 PromptQuorum 没有测试过这一比较。",
          "**包含哪些模型。** 资料没有写出模型名称、许可或版本。",
          "**Premium 解锁什么。** 页面和常见问题都没有明确说明哪些模型或功能需要它。",
          "**离线和隐私说法。** 开发方的说法未经测试，也没有检查流量。",
          "**源码与审计。** 没有找到公开仓库或独立的安全审计。"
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
            "应用": "[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)",
            "平台": "iPhone、Android",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "在手机上运行可下载模型的开源应用"
          },
          {
            "应用": "[Locally AI](/zh/power-local-llm/locally-ai-review)",
            "平台": "iPhone、Mac",
            "价格 / 许可": "免费 / 闭源",
            "主要区别": "用 MLX 在苹果设备上运行模型；源码不公开"
          },
          {
            "应用": "[Enclave AI](/zh/power-local-llm/enclave-ai-review)",
            "平台": "iPhone、Mac",
            "价格 / 许可": "免费增值 / 闭源",
            "主要区别": "带 Pro 订阅的混合应用；有本地和云端选项"
          }
        ],
        "note": "选择前请在各应用自己的页面核对最新价格、许可和平台；这些应用均未与 OfflineGPT 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "OfflineGPT 不联网能用吗？",
            "a": "据开发方称，设置完成后可以：下载模型需要联网，之后应用在手机上回答。PromptQuorum 没有测试离线使用。"
          },
          {
            "q": "有 iPad、Mac 或 Android 版本吗？",
            "a": "开发方的常见问题称仅限 iPhone。App Store 页面把 iPad 和 Mac 标为“为 iPad 设计”，意味着 iPhone 应用可在其上运行；没有 Android 版本。"
          },
          {
            "q": "为什么会出现多个叫 OfflineGPT 的应用？",
            "a": "该名称在 App Store 上被多个发行方使用。开发方网站链接的是 KasTech Solutions LLC 的页面，请从该链接进入并核对开发者名称。"
          },
          {
            "q": "在哪里获得帮助？",
            "a": "PromptQuorum 找到的联系渠道是开发方网站和 App Store 页面；所读的常见问题文本没有列出支持邮箱。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "OfflineGPT 是一款近期有更新的 iPhone 聊天应用，据称无需账号即可在设备上运行开源模型，下载免费。不足之处在于，App Store 列有 Premium 订阅却没有说明内容，另有应用同名，开发方的隐私页面注明 2024 年，资料没有写出任何模型，且其速度、离线和隐私方面的说法在此均未测试。它适合想试用免费离线聊天应用、并先看清 Premium 条件的 iPhone 用户；需要开源应用或 Mac 客户端的读者请看上面的替代方案。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[OfflineGPT 网站](https://offlinegptapp.com) — 产品介绍、常见问题和隐私页面，阅读于 2026 年 12 月 25 日。",
          "[App Store 上的 OfflineGPT](https://apps.apple.com/us/app/offlinegpt-offline-private/id6755918504) — 版本历史、应用内购买、运行要求和评分页面，阅读于 2026 年 12 月 25 日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[PocketPal AI 评测](/zh/power-local-llm/pocketpal-ai-review) — 面向本地模型的开源手机应用。",
          "[Locally AI 评测](/zh/power-local-llm/locally-ai-review) — 用 MLX 运行模型的免费苹果设备应用。",
          "[Enclave AI 评测](/zh/power-local-llm/enclave-ai-review) — 带 Pro 订阅的混合应用。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Mobile & Edge LLMs",
    "title": "مراجعة OfflineGPT: تنزيل مجاني مع اشتراك Premium",
    "seoTitle": "OfflineGPT: تنزيل مجاني مع اشتراك Premium مدفوع اختياري",
    "intro": "OfflineGPT تطبيق لهواتف iPhone مدرج في App Store باسم KasTech Solutions LLC، ويقول المطوّر إنه يشغّل نماذج لغوية مفتوحة المصدر بالكامل على الهاتف. تستند هذه المراجعة إلى [موقع](https://offlinegptapp.com) المطوّر وأسئلته الشائعة وإلى صفحة App Store وسجل الإصدارات (الإصدار 1.3.1، 15 ديسمبر 2026)، وقد اطّلعنا عليها في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت OfflineGPT أو اختباره.",
    "metaDescription": "مراجعة OfflineGPT: تنزيل مجاني على iPhone مع اشتراك Premium في App Store. ما يقوله المطوّر عن الذكاء الاصطناعي على الجهاز والنماذج والبدائل.",
    "twitterDescription": "مراجعة OfflineGPT: مجاني للتنزيل، واشتراك Premium مدرج في App Store، وتطبيقات أخرى بالاسم نفسه. ما يقوله المطوّر عن الذكاء الاصطناعي على الجهاز.",
    "audience": "أصحاب iPhone الذين يريدون تطبيق دردشة ذكاء اصطناعي دون اتصال ويحتاجون إلى معرفة أي تطبيق هو وكم يكلّف Premium وماذا يقول المطوّر عن الخصوصية والنماذج.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة OfflineGPT",
    "targetKeywords": [
      "مراجعة offlinegpt",
      "تطبيق offlinegpt",
      "offlinegpt premium",
      "offlinegpt iphone",
      "تطبيق ذكاء اصطناعي دون اتصال iphone",
      "offlinegpt مقابل pocketpal"
    ],
    "leadAnswerBlock": "**OfflineGPT (الإصدار 1.3.1) تطبيق iPhone مجاني من KasTech Solutions LLC يشغّل، بحسب المطوّر، نماذج لغوية مفتوحة المصدر بالكامل على الجهاز.** **يدرج App Store اشتراك Premium، وتحمل تطبيقات أخرى في المتجر اسمًا مشابهًا.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل OfflineGPT مجاني فعلًا؟",
        "answer": "التنزيل مجاني، لكن App Store يدرج عمليات شراء داخل التطبيق، منها اشتراك Premium شهري وآخر سنوي. وتقول الأسئلة الشائعة للمطوّر إن الوظيفة الأساسية دون اتصال مجانية وإن بعض النماذج أو الميزات المتقدمة قد تكون مشتريات اختيارية؛ ولا يوضح أي من المصدرين ما الذي يفتحه Premium بالتحديد.",
        "bullets": [
          "أسعار App Store الأمريكي عند آخر فحص: Premium شهريًا $4.99 وPremium سنويًا $39.99.",
          "الأسئلة الشائعة للمطوّر: iOS 16 أو أحدث، وiPhone 12 أو أحدث، ويوصى بـ iPhone 14 Pro أو أحدث.",
          "تُنزَّل النماذج مرة واحدة عبر الإنترنت؛ وتذكر الأسئلة الشائعة نحو 1 إلى 2 GB للصغيرة و3 إلى 5 GB للأكبر.",
          "توجد تطبيقات iPhone أخرى في App Store تحمل «OfflineGPT» في اسمها، فتحقق من اسم المطوّر."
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
        "label": "قبل تثبيت OfflineGPT",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو OfflineGPT؟",
        "anchor": "what-is-offlinegpt"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "الأسعار",
        "anchor": "pricing"
      },
      {
        "label": "الميزات التي أكدتها المصادر",
        "anchor": "key-features"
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
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "who-should-not-use"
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
            "text": "OfflineGPT تطبيق دردشة لـ iPhone ينزّل، بحسب المطوّر، نماذج لغوية مفتوحة المصدر مكمّمة مرة واحدة ثم يجيب على الهاتف دون حساب."
          },
          {
            "type": "plain-terms",
            "text": "تثبّته من App Store وتنزّل نموذجًا أثناء الاتصال ثم تتحدث؛ ويقول المطوّر إن التطبيق لا يحتاج بعد ذلك إلى شبكة، ويدرج المتجر اشتراك Premium."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 1.3.1 في 15 ديسمبر 2026 بحسب سجل إصدارات App Store، لذا لا ينطبق تحذير المشروع المهجور.",
          "التكلفة: التنزيل مجاني؛ ويُدرج Premium الشهري والسنوي كمشتريات داخل التطبيق بأسعار تختلف حسب البلد.",
          "المنصات: iPhone بنظام iOS 16 أو أحدث بحسب المطوّر؛ وتعرض صفحة App Store أيضًا iPad وMac بوصفهما «مصمم لـ iPad»، بينما لا تقدمهما الأسئلة الشائعة للمطوّر.",
          "الخصوصية: يذكر المطوّر عدم وجود قياس عن بُعد ولا حساب ولا اتصال بالشبكة بعد الإعداد؛ ولم تتمكن PromptQuorum من التحقق.",
          "الاسم: تحمل تطبيقات أخرى في App Store الاسم OfflineGPT؛ ويربط موقع المطوّر بصفحة KasTech Solutions LLC."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى موقع المطوّر وأسئلته الشائعة وصفحة App Store، التي قرأناها في 25 ديسمبر 2026. لم تقم PromptQuorum بتثبيت OfflineGPT أو تشغيله أو قياس أدائه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت OfflineGPT",
        "content": [
          "**تنزيل OfflineGPT مجاني، لكن App Store يدرج اشتراك Premium وتتشارك تطبيقات أخرى الاسم نفسه، لذا تحقق من المطوّر والسعر قبل الضغط على «الحصول».**"
        ],
        "items": [
          "ما لا يبرزه الموقع: تصف [الأسئلة الشائعة للمطوّر](https://offlinegptapp.com) النماذج أو الميزات المتقدمة بأنها «مشتريات اختيارية داخل التطبيق»، بينما تعرض [صفحة App Store](https://apps.apple.com/us/app/offlinegpt-offline-private/id6755918504) اشتراكي Premium الشهري والسنوي دون أن تذكر ما يفتحانه.",
          "قيد معروف: أبلغ أحد المقيّمين في المتجر عن تعطل التطبيق عند تحميل نماذج Premium المنزّلة، وردّ المطوّر بأن بعض النماذج الأكبر تحتاج ذاكرة كبيرة قد لا تتوفر في بعض الأجهزة؛ وتوصي الأسئلة الشائعة نفسها بـ iPhone 14 Pro أو أحدث لاستجابة سريعة.",
          "احذر: يقدّم المطوّر نماذج «دون رقابة» ويقول إن شيئًا لا يرشّح المخرجات حينها، فمسؤولية الإجابات عليك؛ كما تنصح الأسئلة الشائعة بحماية الهاتف نفسه برمز مرور.",
          "أي تطبيق: يُظهر البحث عن الاسم في App Store تطبيقات أخرى بعنوان OfflineGPT من ناشرين آخرين؛ استخدم الرابط الموجود في موقع المطوّر وتحقق من اسم المطوّر KasTech Solutions LLC.",
          "البدائل: [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) أو [Locally AI](/ar/power-local-llm/locally-ai-review) أو [Enclave AI](/ar/power-local-llm/enclave-ai-review). ما تضيفه هذه الصفحة: فحوص السعر والمنصات والاسم في مكان واحد."
        ],
        "note": "اطّلعنا عليها في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت OfflineGPT أو اختباره."
      },
      "overview": {
        "id": "what-is-offlinegpt",
        "title": "ما هو OfflineGPT؟",
        "content": [
          "**OfflineGPT تطبيق دردشة لـ iPhone يشغّل، بحسب المطوّر، نماذج لغوية مفتوحة المصدر مكمّمة على الجهاز دون حساب.** ويقول المطوّر إنك تختار نموذجًا وتنزّله مرة واحدة ثم يمكنك الدردشة والتلخيص والترجمة وكتابة الشيفرة دون اتصال.",
          "يذكر App Store أن البائع هو KasTech Solutions LLC (U.S.). ولا تذكر صفحة الخصوصية لدى المطوّر شركة ولا بلدًا، لذلك لا تعرض PromptQuorum علم المقرّ الرئيسي."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**يُثبَّت OfflineGPT من App Store؛ والصفحة مجانية مع مشتريات داخل التطبيق، ولا تُقدَّم طريقة تنزيل أخرى.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "iPhone",
            "طريقة الحصول": "[App Store](https://apps.apple.com/us/app/offlinegpt-offline-private/id6755918504): مجاني، مشتريات داخل التطبيق"
          },
          {
            "الخيار": "iPad وMac",
            "طريقة الحصول": "مدرج «مصمم لـ iPad»؛ والأسئلة الشائعة تنفي وجود نسخة iPad"
          },
          {
            "الخيار": "Android",
            "طريقة الحصول": "لا توجد نسخة بحسب الأسئلة الشائعة"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[offlinegptapp.com](https://offlinegptapp.com)"
          },
          {
            "الخيار": "الشفرة المصدرية",
            "طريقة الحصول": "لم يُعثر على مستودع عام"
          }
        ],
        "note": "الإصدار الذي راجعناه: 1.3.1، صدر في 15 ديسمبر 2026 بحسب سجل إصدارات [App Store](https://apps.apple.com/us/app/offlinegpt-offline-private/id6755918504) (أول إصدار في 5 ديسمبر 2025). ولم تثبّته PromptQuorum."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**يحتاج OfflineGPT إلى iPhone 12 أو أحدث بنظام iOS 16 أو أحدث، ومساحة فارغة تبلغ عدة GB لكل نموذج.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "الجهاز",
            "ما تقوله المصادر": "iPhone 12 أو أحدث؛ يُوصى بـ 14 Pro أو أحدث"
          },
          {
            "البند": "نظام التشغيل",
            "ما تقوله المصادر": "iOS 16 أو أحدث"
          },
          {
            "البند": "التخزين",
            "ما تقوله المصادر": "التطبيق أقل من 60 MB؛ والنماذج نحو 1 إلى 5 GB لكل منها"
          },
          {
            "البند": "الإنترنت",
            "ما تقوله المصادر": "مطلوب مرة عند تنزيل كل نموذج"
          },
          {
            "البند": "الحساب",
            "ما تقوله المصادر": "لا يوجد بحسب المطوّر"
          },
          {
            "البند": "اللغات",
            "ما تقوله المصادر": "واجهة App Store بـ 12 لغة، ومنها العربية"
          }
        ],
        "note": "أحجام النماذج وقائمة الأجهزة من الأسئلة الشائعة للمطوّر؛ ولغات الواجهة من صفحة App Store، وليست بينها الألمانية ولا اليابانية ولا الكورية ولا الصينية."
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "الأسعار",
        "content": [
          "**التطبيق مجاني للتنزيل؛ ويدرج App Store اشتراك Premium بسعر $4.99 شهريًا أو $39.99 سنويًا في المتجر الأمريكي.**"
        ],
        "columns": [
          "الخطة",
          "سعر App Store الأمريكي"
        ],
        "rows": [
          {
            "الخطة": "تنزيل مجاني",
            "سعر App Store الأمريكي": "$0"
          },
          {
            "الخطة": "Premium شهري",
            "سعر App Store الأمريكي": "$4.99 شهريًا"
          },
          {
            "الخطة": "Premium سنوي",
            "سعر App Store الأمريكي": "$39.99 سنويًا"
          }
        ],
        "note": "الأسعار من صفحة App Store الأمريكي في 25 ديسمبر 2026؛ وتختلف حسب البلد، ولا توضح الصفحة ولا الأسئلة الشائعة بدقة أي النماذج أو الميزات يفتحها Premium."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**كل بند أدناه تصريح من المطوّر في موقعه أو أسئلته الشائعة أو نص App Store، ولم يُختبر أي منها.**"
        ],
        "items": [
          "**دردشة على الجهاز.** تجيب عن الأسئلة وتلخّص وتترجم وتساعد في الكتابة والشيفرة، وتعمل في وضع الطيران بعد تنزيل نموذج، بحسب الأسئلة الشائعة.",
          "**اختيار النموذج.** عدة نماذج مفتوحة المصدر مكمّمة، بعضها مضبوط للسرعة وبعضها للقدرة وبعضها «دون رقابة»، ويمكنك التبديل بينها.",
          "**Neural Engine.** تقول الأسئلة الشائعة إن التطبيق مهيّأ لـ Neural Engine من Apple لتوفير البطارية في الجلسات الطويلة.",
          "**سجل محلي.** بحسب الأسئلة الشائعة تُحفظ المحادثات على الهاتف ويمكن مسحها تلقائيًا عند الإغلاق.",
          "**دون حساب.** بحسب الأسئلة الشائعة لا يُطلب بريد إلكتروني ولا رقم هاتف."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول الأسئلة الشائعة للمطوّر إن المحادثات لا تغادر الـ iPhone أبدًا، مع انعدام القياس عن بُعد وعدم وجود حزمة تتبّع أو خدمة تقارير أعطال أو شبكة إعلانات، وإن التطبيق لا يفتح اتصالًا بالشبكة بعد الإعداد.** أما تنزيل النماذج والتحديثات فيحتاجان إلى الإنترنت، وتمرّ المشتريات داخل التطبيق عبر App Store.",
          "تحمل صفحة الخصوصية في الموقع عبارة «Last updated: December 2024»، أي قبل أول إصدار في App Store في ديسمبر 2025 بعام، ويظهر 2024 أيضًا في تذييل الموقع. ولم تستطع PromptQuorum معرفة ما إذا كان النص قد روجع للتطبيق الحالي."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات من المطوّر وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة ولا ملصق الخصوصية في App Store."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**أصحاب iPhone حديث** الذين يريدون تجربة تطبيق دردشة يواصل العمل، بحسب المطوّر، دون اتصال.",
          "**من يفتقدون الإشارة كثيرًا** ويكفيهم إجابات قصيرة أو تلخيص أو ترجمة.",
          "**من يريدون البدء مجانًا** ويتحققون مما يضيفه اشتراك Premium قبل الدفع."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**السرعة والجودة.** لا تنشر المصادر اختبارات أداء ولم تُجرِ PromptQuorum أيًا منها؛ وتقارن الأسئلة الشائعة التطبيق بـ ChatGPT وClaude، لكن PromptQuorum لم تختبر هذه المقارنة.",
          "**أي النماذج مضمّنة.** لا تذكر المصادر أسماء النماذج ولا تراخيصها ولا إصداراتها.",
          "**ما يفتحه Premium.** لا توضح الصفحة ولا الأسئلة الشائعة بدقة أي النماذج أو الميزات تتطلبه.",
          "**ادعاءات العمل دون اتصال والخصوصية.** لم تُختبر تصريحات المطوّر ولم تُفحص حركة الشبكة.",
          "**الشفرة والتدقيق.** لم نجد مستودعًا عامًا ولا تدقيقًا أمنيًا مستقلًا."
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
            "التطبيق": "[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)",
            "المنصات": "iPhone وAndroid",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "تطبيق مفتوح المصدر يشغّل نماذج قابلة للتنزيل على الهاتف"
          },
          {
            "التطبيق": "[Locally AI](/ar/power-local-llm/locally-ai-review)",
            "المنصات": "iPhone وMac",
            "السعر / الترخيص": "مجاني / مغلق المصدر",
            "الفرق الرئيسي": "يشغّل النماذج على أجهزة Apple بتقنية MLX؛ دون مصدر عام"
          },
          {
            "التطبيق": "[Enclave AI](/ar/power-local-llm/enclave-ai-review)",
            "المنصات": "iPhone وMac",
            "السعر / الترخيص": "مجاني جزئيًا / مغلق المصدر",
            "الفرق الرئيسي": "تطبيق هجين باشتراك Pro؛ بخيارات محلية وسحابية"
          }
        ],
        "note": "قارن السعر والترخيص والمنصات الحالية في صفحة كل تطبيق قبل الاختيار؛ ولم يُختبر أي من هذه التطبيقات مقابل OfflineGPT."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل OfflineGPT دون إنترنت؟",
            "a": "بحسب المطوّر نعم بعد الإعداد: تحتاج إلى اتصال لتنزيل نموذج ثم يجيب التطبيق على الهاتف. ولم تختبر PromptQuorum الاستخدام دون اتصال."
          },
          {
            "q": "هل توجد نسخة لـ iPad أو Mac أو Android؟",
            "a": "تقول الأسئلة الشائعة للمطوّر إنه iPhone فقط. وتعرض صفحة App Store جهازي iPad وMac بوصفهما «مصمم لـ iPad»، أي أن تطبيق iPhone يعمل عليهما؛ ولا توجد نسخة Android."
          },
          {
            "q": "لماذا تظهر عدة تطبيقات باسم OfflineGPT؟",
            "a": "يستخدم الاسم أكثر من ناشر في App Store. ويربط موقع المطوّر بصفحة KasTech Solutions LLC؛ فابدأ من ذلك الرابط وتحقق من اسم المطوّر."
          },
          {
            "q": "أين أجد المساعدة؟",
            "a": "موقع المطوّر وصفحة App Store هما جهتا الاتصال اللتان وجدتهما PromptQuorum؛ ولا يذكر نص الأسئلة الشائعة المقروء عنوان دعم."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "OfflineGPT تطبيق دردشة لـ iPhone حُدّث مؤخرًا ويقول إنه يشغّل نماذج مفتوحة المصدر على الجهاز دون حساب، والتنزيل مجاني. في المقابل يدرج App Store اشتراك Premium دون توضيح محتواه، وتتشارك تطبيقات أخرى الاسم نفسه، وصفحة خصوصية المطوّر مؤرخة بعام 2024، ولا تذكر المصادر أي نموذج، ولم تُختبر هنا أي من تصريحاته عن السرعة أو العمل دون اتصال أو الخصوصية. يناسب أصحاب iPhone الذين يريدون تجربة تطبيق دردشة مجاني دون اتصال مع مراجعة شروط Premium أولًا؛ ومن يحتاج تطبيقًا مفتوح المصدر أو عميلًا لنظام Mac فليطّلع على البدائل أعلاه."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع OfflineGPT](https://offlinegptapp.com) — وصف المنتج والأسئلة الشائعة وصفحة الخصوصية، اطّلعنا عليه في 25 ديسمبر 2026.",
          "[OfflineGPT في App Store](https://apps.apple.com/us/app/offlinegpt-offline-private/id6755918504) — سجل الإصدارات والمشتريات داخل التطبيق والمتطلبات وصفحة التقييمات، اطّلعنا عليه في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — تطبيق هاتف مفتوح المصدر للنماذج المحلية.",
          "[مراجعة Locally AI](/ar/power-local-llm/locally-ai-review) — تطبيق مجاني لأجهزة Apple يشغّل النماذج بتقنية MLX.",
          "[مراجعة Enclave AI](/ar/power-local-llm/enclave-ai-review) — تطبيق هجين باشتراك Pro.",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Mobile & Edge LLMs",
    "title": "OfflineGPT 리뷰: 무료 다운로드, Premium 구독 별도",
    "seoTitle": "OfflineGPT: 무료 다운로드, Premium 구독 별도",
    "intro": "OfflineGPT는 App Store에 KasTech Solutions LLC 명의로 올라 있는 iPhone 앱으로, 개발사에 따르면 오픈소스 언어 모델을 휴대폰 안에서만 실행합니다. 이 리뷰는 개발사의 [웹사이트](https://offlinegptapp.com)와 FAQ, App Store 등록 정보와 버전 기록(버전 1.3.1, 2026년 12월 15일)을 2026년 12월 25일에 확인한 내용에 근거하며, PromptQuorum은 OfflineGPT를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "OfflineGPT 리뷰: iPhone에서 무료로 내려받을 수 있고 App Store에 Premium 구독이 있습니다. 기기 내 AI, 모델, 대안 앱에 대한 개발사의 설명을 정리했습니다.",
    "twitterDescription": "OfflineGPT 리뷰: 무료 다운로드, App Store에 Premium 구독, 이름이 같은 다른 앱도 있음. 기기 내 AI에 대한 개발사의 설명.",
    "audience": "iPhone에서 오프라인으로 쓸 수 있는 AI 채팅 앱을 찾고, 어떤 앱인지, Premium 요금이 얼마인지, 개인정보와 모델에 대해 개발사가 무엇이라 하는지 알고 싶은 분.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "OfflineGPT 리뷰",
    "targetKeywords": [
      "offlinegpt 리뷰",
      "offlinegpt 앱",
      "offlinegpt premium",
      "offlinegpt iphone",
      "오프라인 ai 앱 iphone",
      "offlinegpt pocketpal 비교"
    ],
    "leadAnswerBlock": "**OfflineGPT(버전 1.3.1)는 KasTech Solutions LLC의 무료 iPhone 앱으로, 개발사에 따르면 오픈소스 언어 모델을 기기 안에서만 실행합니다.** **App Store에는 Premium 구독이 등록되어 있고, 이름이 비슷한 다른 앱도 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "OfflineGPT는 정말 무료입니까?",
        "answer": "다운로드는 무료이지만 App Store에는 월간·연간 Premium 구독을 포함한 앱 내 구매가 올라 있습니다. 개발사의 FAQ는 오프라인 핵심 기능은 무료이고 일부 프리미엄 모델이나 기능은 선택적 앱 내 구매일 수 있다고 하지만, Premium이 무엇을 여는지는 두 출처 모두 구체적으로 밝히지 않습니다.",
        "bullets": [
          "마지막으로 확인한 한국 App Store 가격: Premium 월간 ₩7,700, Premium 연간 ₩66,000.",
          "개발사 FAQ: iOS 16 이상, iPhone 12 이상, 빠른 응답에는 iPhone 14 Pro 이상 권장.",
          "모델은 인터넷으로 한 번 내려받으며, FAQ는 작은 모델을 약 1~2 GB, 큰 모델을 3~5 GB로 안내합니다.",
          "App Store에는 이름에 「OfflineGPT」가 들어간 다른 iPhone 앱도 있으니 개발자 이름을 확인하십시오."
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
        "label": "OfflineGPT를 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "OfflineGPT란 무엇인가",
        "anchor": "what-is-offlinegpt"
      },
      {
        "label": "입수 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "가격",
        "anchor": "pricing"
      },
      {
        "label": "자료로 확인된 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "이런 분께 적합",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 내용",
        "anchor": "who-should-not-use"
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
        "label": "총평",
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
            "text": "OfflineGPT는 개발사에 따르면 양자화된 오픈소스 언어 모델을 한 번 내려받은 뒤 계정 없이 휴대폰에서 답하는 iPhone 채팅 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "App Store에서 설치하고, 온라인 상태에서 모델을 내려받아 채팅합니다. 개발사는 이후 네트워크가 필요 없다고 하며, 스토어에는 Premium 구독이 등록되어 있습니다."
          }
        ],
        "items": [
          "유지보수: App Store 버전 기록에 따르면 버전 1.3.1은 2026년 12월 15일에 나왔으므로 방치 프로젝트 경고는 해당되지 않습니다.",
          "비용: 다운로드는 무료이며, Premium 월간·연간은 앱 내 구매로 올라 있고 가격은 국가마다 다릅니다.",
          "플랫폼: 개발사에 따르면 iOS 16 이상의 iPhone이며, App Store 등록 정보에는 iPad와 Mac도 「iPad용으로 설계됨」으로 나오지만 개발사 FAQ는 제공하지 않는다고 합니다.",
          "개인정보: 개발사는 텔레메트리 없음, 계정 없음, 설정 후 네트워크 연결 없음이라 하지만 PromptQuorum은 확인하지 못했습니다.",
          "이름: App Store에는 같은 이름 OfflineGPT의 다른 앱도 있으며, 개발사 사이트는 KasTech Solutions LLC의 등록 페이지로 연결됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 25일에 읽은 개발사 웹사이트와 FAQ, App Store 등록 정보에 근거합니다. PromptQuorum은 OfflineGPT를 설치·실행·측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OfflineGPT를 설치하기 전에",
        "content": [
          "**OfflineGPT는 무료로 내려받을 수 있지만 App Store에 Premium 구독이 있고 이름이 같은 다른 앱도 있으니, 「받기」를 누르기 전에 개발자와 가격을 확인하십시오.**"
        ],
        "items": [
          "사이트가 앞세우지 않는 점: [개발사 FAQ](https://offlinegptapp.com)는 프리미엄 모델이나 기능을 「선택적 앱 내 구매」라고 하지만, [App Store 등록 정보](https://apps.apple.com/kr/app/offlinegpt-offline-private/id6755918504)에는 Premium 월간·연간 구독이 올라 있고 무엇을 여는지는 적혀 있지 않습니다.",
          "알려진 제한: 스토어 리뷰에는 내려받은 프리미엄 모델을 불러올 때 앱이 종료된다는 신고가 있었고, 개발사는 일부 큰 모델이 많은 메모리를 요구해 기기에 따라 감당하지 못할 수 있다고 답했습니다. FAQ 자체도 빠른 응답에는 iPhone 14 Pro 이상을 권장합니다.",
          "주의: 개발사는 「검열 없는」 모델을 제공하며 이 경우 출력을 걸러 주는 것이 없다고 합니다. 답변에 대한 책임은 사용자에게 있습니다. FAQ는 휴대폰 자체도 암호로 보호하라고 권합니다.",
          "어떤 앱인가: App Store에서 이름을 검색하면 다른 제공자의 OfflineGPT라는 제목의 앱도 나옵니다. 개발사 사이트의 링크로 들어가 개발자 이름이 KasTech Solutions LLC인지 확인하십시오.",
          "대안: [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review), [Locally AI](/ko/power-local-llm/locally-ai-review), [Enclave AI](/ko/power-local-llm/enclave-ai-review). 이 페이지가 더하는 것: 가격·플랫폼·이름 확인을 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 OfflineGPT를 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-offlinegpt",
        "title": "OfflineGPT란 무엇인가",
        "content": [
          "**OfflineGPT는 개발사에 따르면 양자화된 오픈소스 언어 모델을 계정 없이 기기 안에서 실행하는 iPhone용 채팅 앱입니다.** 개발사는 모델을 골라 한 번 내려받으면 이후 연결 없이 채팅, 요약, 번역, 코드 작성을 할 수 있다고 합니다.",
          "App Store는 판매자를 KasTech Solutions LLC (U.S.)로 표시합니다. 개발사의 개인정보 페이지에는 회사명도 국가도 나오지 않아 PromptQuorum은 본사 국기를 표시하지 않습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**OfflineGPT는 App Store에서 설치하며, 등록 정보는 앱 내 구매가 있는 무료이고 다른 내려받기 방법은 제공되지 않습니다.**"
        ],
        "columns": [
          "항목",
          "입수 방법"
        ],
        "rows": [
          {
            "항목": "iPhone",
            "입수 방법": "[App Store](https://apps.apple.com/kr/app/offlinegpt-offline-private/id6755918504): 무료, 앱 내 구매"
          },
          {
            "항목": "iPad·Mac",
            "입수 방법": "「iPad용으로 설계됨」 표시, FAQ는 iPad 버전 없음"
          },
          {
            "항목": "Android",
            "입수 방법": "FAQ에 따르면 버전 없음"
          },
          {
            "항목": "웹사이트",
            "입수 방법": "[offlinegptapp.com](https://offlinegptapp.com)"
          },
          {
            "항목": "소스 코드",
            "입수 방법": "공개 저장소를 찾지 못함"
          }
        ],
        "note": "확인한 버전: 1.3.1. [App Store](https://apps.apple.com/kr/app/offlinegpt-offline-private/id6755918504) 버전 기록에 따르면 2026년 12월 15일에 나왔으며 첫 출시는 2025년 12월 5일입니다. PromptQuorum은 설치하지 않았습니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**OfflineGPT에는 iOS 16 이상이 설치된 iPhone 12 이상과 모델마다 수 GB의 여유 저장 공간이 필요합니다.**"
        ],
        "columns": [
          "항목",
          "자료의 설명"
        ],
        "rows": [
          {
            "항목": "기기",
            "자료의 설명": "iPhone 12 이상, 14 Pro 이상 권장"
          },
          {
            "항목": "운영체제",
            "자료의 설명": "iOS 16 이상"
          },
          {
            "항목": "저장 공간",
            "자료의 설명": "앱 60 MB 미만, 모델은 각 약 1~5 GB"
          },
          {
            "항목": "인터넷",
            "자료의 설명": "모델을 내려받을 때 한 번 필요"
          },
          {
            "항목": "계정",
            "자료의 설명": "개발사에 따르면 불필요"
          },
          {
            "항목": "언어",
            "자료의 설명": "App Store 화면 12개 언어, 한국어 미포함"
          }
        ],
        "note": "모델 크기와 기기 목록은 개발사 FAQ에서, 화면 언어는 App Store 등록 정보에서 가져왔으며 독일어·일본어·한국어·중국어는 포함되어 있지 않습니다."
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "가격",
        "content": [
          "**앱은 무료로 내려받을 수 있으며, App Store에는 Premium 구독이 월 ₩7,700 또는 연 ₩66,000으로 올라 있습니다(한국 스토어).**"
        ],
        "columns": [
          "플랜",
          "가격(한국 App Store)"
        ],
        "rows": [
          {
            "플랜": "무료 다운로드",
            "가격(한국 App Store)": "₩0"
          },
          {
            "플랜": "Premium 월간",
            "가격(한국 App Store)": "월 ₩7,700"
          },
          {
            "플랜": "Premium 연간",
            "가격(한국 App Store)": "연 ₩66,000"
          }
        ],
        "note": "2026년 12월 25일 기준 한국 App Store 등록 가격입니다. 국가마다 다르며, 등록 정보와 FAQ 모두 Premium이 어떤 모델이나 기능을 여는지 정확히 밝히지 않습니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료로 확인된 기능",
        "content": [
          "**아래 항목은 모두 개발사의 웹사이트, FAQ, App Store 설명에 나온 개발사의 주장이며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**기기 내 채팅.** FAQ에 따르면 질문 답변, 요약, 번역, 글쓰기와 코드 지원이 가능하며 모델을 내려받은 뒤에는 비행기 모드에서도 작동합니다.",
          "**모델 선택.** 양자화된 오픈소스 모델 여러 개가 있고 속도 중심, 성능 중심, 「검열 없는」 모델이 있으며 전환할 수 있습니다.",
          "**Neural Engine.** FAQ는 긴 사용 시간에 배터리를 아끼도록 Apple의 Neural Engine에 맞춰 최적화했다고 합니다.",
          "**로컬 기록.** FAQ에 따르면 대화는 휴대폰에 저장되며 종료 시 자동으로 지우도록 설정할 수 있습니다.",
          "**계정 불필요.** FAQ에 따르면 이메일과 전화번호를 요구하지 않습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**개발사 FAQ는 대화가 iPhone 밖으로 나가지 않으며 텔레메트리, 추적 SDK, 충돌 보고 서비스, 광고 네트워크가 없고 설정 후에는 네트워크 연결도 하지 않는다고 밝힙니다.** 모델 내려받기와 업데이트에는 인터넷이 필요하고 앱 내 구매는 App Store를 거칩니다.",
          "사이트의 개인정보 페이지에는 「Last updated: December 2024」라고 되어 있어 2025년 12월 App Store 첫 출시보다 1년 앞서며, 하단에도 2024년이 표시됩니다. PromptQuorum은 이 문서가 현재 앱에 맞게 검토되었는지 알 수 없었습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발사의 설명이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽이나 App Store의 개인정보 표시를 검사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합",
        "items": [
          "**비교적 최신 iPhone을 쓰는 분**으로, 개발사에 따르면 연결 없이도 계속 작동하는 채팅 앱을 시험해 보고 싶은 분.",
          "**신호가 자주 끊기는 환경의 분**으로, 짧은 답변, 요약, 번역이면 충분한 분.",
          "**무료로 시작하려는 분**으로, 결제 전에 Premium이 무엇을 더하는지 확인하려는 분."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 내용",
        "items": [
          "**속도와 품질.** 자료는 벤치마크를 공개하지 않으며 PromptQuorum도 측정하지 않았습니다. FAQ는 앱을 ChatGPT, Claude와 비교하지만 PromptQuorum은 그 비교를 검증하지 않았습니다.",
          "**포함된 모델.** 자료는 모델 이름, 라이선스, 버전을 밝히지 않습니다.",
          "**Premium이 여는 것.** 등록 정보와 FAQ 모두 어떤 모델이나 기능에 필요한지 정확히 밝히지 않습니다.",
          "**오프라인·개인정보 주장.** 개발사의 설명은 테스트하지 않았고 트래픽도 검사하지 않았습니다.",
          "**소스와 감사.** 공개 저장소도 독립적인 보안 감사도 찾지 못했습니다."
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
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)",
            "플랫폼": "iPhone, Android",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "내려받은 모델을 휴대폰에서 실행하는 오픈소스 앱"
          },
          {
            "앱": "[Locally AI](/ko/power-local-llm/locally-ai-review)",
            "플랫폼": "iPhone, Mac",
            "가격 / 라이선스": "무료 / 비공개 소스",
            "핵심 차이": "MLX로 Apple 기기에서 모델 실행, 소스는 비공개"
          },
          {
            "앱": "[Enclave AI](/ko/power-local-llm/enclave-ai-review)",
            "플랫폼": "iPhone, Mac",
            "가격 / 라이선스": "부분 무료 / 비공개 소스",
            "핵심 차이": "Pro 구독이 있는 하이브리드 앱, 로컬과 클라우드 선택"
          }
        ],
        "note": "고르기 전에 각 앱의 페이지에서 최신 가격·라이선스·플랫폼을 확인하십시오. 이 앱들을 OfflineGPT와 비교 테스트한 것은 아닙니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OfflineGPT는 인터넷 없이 작동합니까?",
            "a": "개발사에 따르면 설정 후에는 그렇습니다. 모델을 내려받을 때는 연결이 필요하고, 이후 앱은 휴대폰에서 답합니다. PromptQuorum은 오프라인 사용을 테스트하지 않았습니다."
          },
          {
            "q": "iPad, Mac, Android 버전이 있습니까?",
            "a": "개발사 FAQ는 iPhone만이라고 합니다. App Store에는 iPad와 Mac이 「iPad용으로 설계됨」으로 표시되는데, 이는 iPhone 앱이 거기서 실행된다는 뜻이며 Android 버전은 없습니다."
          },
          {
            "q": "왜 OfflineGPT라는 앱이 여러 개 나옵니까?",
            "a": "이 이름은 App Store에서 여러 제공자가 사용합니다. 개발사 사이트는 KasTech Solutions LLC의 등록 페이지로 연결되므로 그 링크에서 시작해 개발자 이름을 확인하십시오."
          },
          {
            "q": "도움은 어디서 받습니까?",
            "a": "PromptQuorum이 찾은 연락처는 개발사 사이트와 App Store 등록 정보이며, 읽은 FAQ 본문에는 지원 주소가 없습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "OfflineGPT는 최근 업데이트된 iPhone 채팅 앱으로, 계정 없이 오픈소스 모델을 기기 안에서 실행한다고 하며 다운로드는 무료입니다. 반면 App Store에는 내용이 밝혀지지 않은 Premium 구독이 있고, 같은 이름의 다른 앱이 있으며, 개발사의 개인정보 페이지는 2024년 자료이고, 자료가 모델 이름을 밝히지 않으며, 속도·오프라인·개인정보에 관한 설명은 여기서 시험하지 않았습니다. 무료 오프라인 채팅 앱을 시험해 보되 Premium 조건을 먼저 확인하려는 iPhone 사용자에게 맞으며, 오픈소스 앱이나 Mac용 클라이언트가 필요하다면 위의 대안을 보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[OfflineGPT 웹사이트](https://offlinegptapp.com) — 제품 설명, FAQ, 개인정보 페이지. 2026년 12월 25일 확인.",
          "[App Store의 OfflineGPT](https://apps.apple.com/kr/app/offlinegpt-offline-private/id6755918504) — 버전 기록, 앱 내 구매, 요구 사항, 평점 페이지. 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — 로컬 모델을 위한 오픈소스 휴대폰 앱.",
          "[Locally AI 리뷰](/ko/power-local-llm/locally-ai-review) — MLX로 모델을 실행하는 무료 Apple 기기 앱.",
          "[Enclave AI 리뷰](/ko/power-local-llm/enclave-ai-review) — Pro 구독이 있는 하이브리드 앱.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구의 전체 카탈로그."
        ]
      }
    }
  },
}
