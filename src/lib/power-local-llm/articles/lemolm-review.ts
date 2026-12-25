// LemoLM Review: Two Free Models, a One-Time Unlock for 12 More
// Slug: lemolm-review
// Companion to: pocketpal-ai-review, locally-ai-review, google-ai-edge-gallery-review
// Sources (all read 2026-12-25, no hands-on testing): lemocu.com (developer index; robots.txt is a 404, no restriction), its LemoLM support page and privacy policy (effective 13.05.2026)
// and the App Store listing id6768808566 (version history: 1.8.0 on 27 Oct, 1.7.1 on 26 Sep, 1.7.0 on 21 Sep; first release 2026-05-14 per iTunes lookup).
// Store prices: US $3.99, DE/FR/ES 4,99 EUR, JP 600 JPY for the Full Model Playground Unlock (one-time). The listing returns 404 in the br/kr/cn/sa storefronts when checked:
// pt/ko/zh/ar use the US storefront and USD; pt/ko carry the canonical USD fallback note.
// HQ: not clear (the privacy policy names no country; seller label is an individual) -> no flag.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://lemocu.com",
    "nugget": {
      "angle": "only two downloadable models are free; twelve more need a one-time unlock, and gpt-oss-20b needs a 24 GB Mac",
      "fact": "The App Store text lists Qwen3 1.7B and SmolLM2 1.7B as the free downloadable models and twelve more, including OpenAI gpt-oss-20b, behind a one-time Full Model Playground unlock, and says gpt-oss-20b is intended for Apple silicon Macs with at least 24 GB of unified memory.",
      "sourceUrl": "https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Mobile & Edge LLMs",
    "title": "LemoLM Review: Two Free Models, a One-Time Unlock for 12 More",
    "seoTitle": "LemoLM: Two Free Models, One-Time Unlock for 12 More",
    "intro": "LemoLM is an iPhone, iPad and Mac app, listed on the App Store under an individual developer account, that runs downloadable language models on the device and shows performance details for each reply. This review reflects the [developer's site](https://lemocu.com), its support page and privacy policy, and the App Store listing with its version history (version 1.8.0, 27 October 2026), checked on 25 December 2026; PromptQuorum has not installed or tested LemoLM.",
    "metaDescription": "LemoLM review: on-device model playground for iPhone and Mac with two free models and a one-time unlock for twelve more. Requirements and privacy.",
    "twitterDescription": "LemoLM review: two free downloadable models, a one-time unlock for twelve more, gpt-oss-20b needs a 24 GB Mac. What the listing says about privacy.",
    "audience": "People who want to compare small language models on an iPhone, iPad or Apple silicon Mac and need to know what is free, what the unlock adds and what the maker says about data.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LemoLM review",
    "targetKeywords": [
      "lemolm review",
      "lemolm app",
      "lemolm unlock",
      "lemolm iphone",
      "local llm app iphone mac",
      "lemolm vs pocketpal"
    ],
    "leadAnswerBlock": "**LemoLM (version 1.8.0) is a free iPhone, iPad and Mac app that runs downloadable language models on the device and shows performance details for each reply.** **Per the App Store text, only two downloadable models are free; twelve more, including gpt-oss-20b, need a one-time unlock.**",
    "quickAnswerTop": {
      "en": {
        "question": "What is free in LemoLM and what does the unlock add?",
        "answer": "The download is free and includes Qwen3 1.7B and SmolLM2 1.7B as downloadable models, plus Apple Foundation Models on supported devices and a Mock Engine for exploring the interface. A one-time Full Model Playground Unlock, with no subscription, adds twelve more models such as Mistral 7B Instruct and OpenAI gpt-oss-20b, per the App Store text.",
        "bullets": [
          "US App Store price of the unlock at the last check: $3.99, paid once.",
          "gpt-oss-20b is intended for Apple silicon Macs with at least 24 GB of unified memory, per the listing.",
          "Requires iOS 17.6 or later on iPhone; the app itself is under 10 MB and models download separately.",
          "The listing opened in the US, German, French, Spanish and Japanese App Stores, but not in the Brazilian or Korean ones."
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
        "label": "Before You Install LemoLM",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is LemoLM?",
        "anchor": "what-is-lemolm"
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
            "text": "LemoLM is an Apple-device app that downloads open language models, runs them on the device and shows measured timing, memory and thermal readings for each reply."
          },
          {
            "type": "plain-terms",
            "text": "You install it from the App Store, download a free model such as Qwen3 1.7B, and chat; a one-time purchase adds twelve more models, and the maker says the app collects no data."
          }
        ],
        "items": [
          "Maintenance: version 1.8.0 was released on 27 October 2026 per the App Store version history, so no stale-project warning applies.",
          "Cost: free download; one one-time unlock adds twelve models, with no subscription listed.",
          "Platforms: iPhone and iPad, and Apple silicon Macs through the App Store as \"Designed for iPad\"; no Android or Windows version.",
          "Privacy: the maker says conversations stay on the device and the app collects no data; model downloads come from third-party hosts such as Hugging Face.",
          "Availability: the App Store listing was not found in every country, so check your own store before relying on it."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the developer's site and the App Store listing, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked LemoLM."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install LemoLM",
        "content": [
          "**LemoLM is free to download, but only two downloadable models are free, and the listing is not available in every country, so check what you get and where it works before you plan around it.**"
        ],
        "items": [
          "What the headline does not lead with: the [App Store text](https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566) names Qwen3, DeepSeek R1, Mistral and Phi-4 in its first line, while the free models are Qwen3 1.7B and SmolLM2 1.7B and the others sit behind a one-time unlock.",
          "Known limit: the listing says gpt-oss-20b is intended for Apple silicon Macs with at least 24 GB of unified memory, that Apple Foundation Models need a device that supports Apple Intelligence, and that compact models can hallucinate, misread prompts or state incorrect things.",
          "Be careful: model files are downloaded from third-party hosts such as Hugging Face, model licences differ, and the listing says availability, files and sources may change.",
          "Availability: the listing opened in the US, German, French, Spanish and Japanese stores but not in the Brazilian, Korean, Chinese or Saudi ones when checked, and the [support page](https://lemocu.com) still showed notes for version 1.7.0 while the store listed 1.8.0.",
          "Alternatives: [PocketPal AI](/power-local-llm/pocketpal-ai-review), [Locally AI](/power-local-llm/locally-ai-review) or [Google AI Edge Gallery](/power-local-llm/google-ai-edge-gallery-review). What this page adds: the free-versus-unlock split and the availability check in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested LemoLM."
      },
      "overview": {
        "id": "what-is-lemolm",
        "title": "What Is LemoLM?",
        "content": [
          "**LemoLM is a local-first playground for running, testing and comparing language models on Apple devices, according to its App Store text.** You download a model, chat with it, and the app shows loading and generation timing, token and speed estimates, memory readings and thermal state for each reply.",
          "The App Store lists an individual seller account, and lemocu.com is the developer's index of apps. The privacy policy, effective 13 May 2026, names no country, so PromptQuorum shows no headquarters flag."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**LemoLM installs from the App Store; the listing is free with one in-app purchase, and no other download is offered.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "iPhone and iPad",
            "How to get it": "[App Store](https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566): free, in-app purchase"
          },
          {
            "Option": "Mac",
            "How to get it": "Apple silicon Macs, listed as \"Designed for iPad\""
          },
          {
            "Option": "Android and Windows",
            "How to get it": "No version found"
          },
          {
            "Option": "Developer site",
            "How to get it": "[lemocu.com](https://lemocu.com)"
          },
          {
            "Option": "Source code",
            "How to get it": "No public repository found"
          }
        ],
        "note": "Version reviewed: 1.8.0, released on 27 October 2026 per the [App Store](https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566) version history (first release 14 May 2026). PromptQuorum did not install it."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**LemoLM needs iOS 17.6 or later on iPhone or iPad, or macOS 14.6 or later on an Apple silicon Mac, plus space for each model you download.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "iPhone and iPad",
            "What the sources say": "iOS or iPadOS 17.6 or later"
          },
          {
            "Item": "Mac",
            "What the sources say": "macOS 14.6 or later, Apple silicon (M1 or newer)"
          },
          {
            "Item": "App size",
            "What the sources say": "About 9 MB; models download separately"
          },
          {
            "Item": "gpt-oss-20b",
            "What the sources say": "Apple silicon Mac with at least 24 GB memory"
          },
          {
            "Item": "Apple Foundation Models",
            "What the sources say": "Device that supports Apple Intelligence"
          },
          {
            "Item": "Internet",
            "What the sources say": "Needed to download a model"
          }
        ],
        "note": "Larger models are best on recent Pro-class iPhones, M-series iPads and Apple silicon Macs, per the listing; performance depends on device memory and model size."
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "Pricing",
        "content": [
          "**The app is free to download; one in-app purchase, the Full Model Playground Unlock, costs $3.99 in the US App Store and is paid once.**"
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
            "Plan": "Full Model Playground Unlock",
            "US App Store price": "$3.99, one-time"
          }
        ],
        "note": "Prices from the US App Store listing on 25 December 2026; they differ by country, and the listing says there is no subscription."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Every item below is the maker's statement from its App Store text or support page; none has been tested.**"
        ],
        "items": [
          "**Performance Snapshot.** Measured loading and generation timing, token and speed estimates, device details, memory readings, thermal state and battery context for each reply.",
          "**Load Diagnostics.** Shows device memory, runtime mode and model file status when a model will not load.",
          "**Output controls.** Precise, Balanced and Creative presets, custom Temperature, Top-p, Top-k and Seed, and adjustable reasoning effort on supported models.",
          "**Model details and export.** Size, runtime, quantization, licence and source per model, plus Markdown export of a conversation, a snapshot or both.",
          "**Translation models.** The unlock includes LFM2-350M ENJP-MT for English and Japanese translation and the Japanese-focused TinySwallow 1.5B."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The App Store text says conversations are stored on the device, supported local models process prompts and responses on the device, and \"LemoLM collects no data\".** Downloading a model needs internet access and may connect to third-party hosts such as Hugging Face.",
          "The maker's privacy policy, effective 13 May 2026, and its support page cover the app; neither names a country. Apple Foundation Models, where available, are Apple's on-device models and follow Apple's terms."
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
          "**Tinkerers with a recent iPhone, iPad or Mac** who want to compare small models and see timing and memory readings per reply.",
          "**People who want a free start** with one or two models and are fine buying a one-time unlock later if they need more.",
          "**Japanese and English translation users** who want to try a small translation model on the device."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Speed and quality.** The sources publish no benchmark, and PromptQuorum ran none; the readings the app shows were not checked.",
          "**Offline and privacy claims.** The maker's statements were not tested and no traffic was inspected.",
          "**Model licences.** The listing says licences are shown per model; PromptQuorum did not review them.",
          "**Source and audits.** No public repository or independent security audit was found.",
          "**Ratings.** The store shows too few ratings for an overview, so no user feedback is summarised here."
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
            "Key difference": "Open-source phone app that runs downloadable models"
          },
          {
            "App": "[Locally AI](/power-local-llm/locally-ai-review)",
            "Platforms": "iPhone, Mac",
            "Price / license": "Free / closed source",
            "Key difference": "Runs models on Apple devices with MLX; no public source"
          },
          {
            "App": "[Google AI Edge Gallery](/power-local-llm/google-ai-edge-gallery-review)",
            "Platforms": "iPhone, Android, Mac",
            "Price / license": "Free / Apache 2.0",
            "Key difference": "Google's open-source app for trying on-device models"
          }
        ],
        "note": "Compare current price, license and platforms on each app's own page before choosing; none of these was tested against LemoLM."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does LemoLM work without internet?",
            "a": "Per the listing, supported downloaded models can run without an internet connection once installed; you need a connection to download a model. PromptQuorum did not test offline use."
          },
          {
            "q": "Does the unlock include a subscription?",
            "a": "No. The listing describes one purchase with no subscription that adds twelve more supported models."
          },
          {
            "q": "Why can I not find LemoLM in my App Store?",
            "a": "When checked, the listing opened in the US, German, French, Spanish and Japanese stores but not in the Brazilian or Korean ones; availability may change, so search your own store."
          },
          {
            "q": "Where can I get help?",
            "a": "The developer's site lemocu.com has a LemoLM support page, and the App Store listing links the developer; PromptQuorum found no other contact in the text read."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "LemoLM is a recently updated Apple-device playground that shows per-reply timing and memory readings, offers two free downloadable models and says it collects no data. Against that, most of its model catalogue sits behind a one-time unlock, its headline names models that need that unlock or a 24 GB Mac, the listing is not available in every country, the seller is an individual account, and none of its speed, offline or privacy statements was tested here. It suits iPhone, iPad and Mac users who want to compare small models and pay once if they need more; anyone who wants an open-source app should look at the alternatives above."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Developer site (lemocu.com)](https://lemocu.com) — app index, LemoLM support page and privacy policy, read 25 December 2026.",
          "[LemoLM on the App Store](https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566) — description, in-app purchase, version history and requirements, read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — an open-source phone app for local models.",
          "[Locally AI Review](/power-local-llm/locally-ai-review) — a free Apple-device app that runs models with MLX.",
          "[Google AI Edge Gallery Review](/power-local-llm/google-ai-edge-gallery-review) — Google's open-source app for on-device models.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "LemoLM Review: Two Free Models, a One-Time Unlock for 12 More",
      "description": "LemoLM review: on-device model playground for iPhone and Mac with two free models and a one-time unlock for twelve more. Requirements and privacy.",
      "url": "https://www.promptquorum.com/power-local-llm/lemolm-review",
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
        "audienceType": "iPhone, iPad and Mac users evaluating an on-device model playground"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "LemoLM"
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
          "name": "Apple silicon"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/lemolm-review"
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
          "name": "LemoLM Review",
          "item": "https://www.promptquorum.com/power-local-llm/lemolm-review"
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
    "title": "LemoLM-Rezension: Zwei kostenlose Modelle, ein Einmalkauf für zwölf weitere",
    "seoTitle": "LemoLM: Zwei Gratis-Modelle, Einmalkauf für zwölf weitere",
    "intro": "LemoLM ist eine App für iPhone, iPad und Mac, die im App Store unter einem Einzelentwickler-Konto geführt wird, ladbare Sprachmodelle auf dem Gerät ausführt und für jede Antwort Leistungsdetails zeigt. Diese Rezension stützt sich auf die [Website des Entwicklers](https://lemocu.com), seine Support-Seite und Datenschutzerklärung sowie den App-Store-Eintrag mit Versionsverlauf (Version 1.8.0, 27. Oktober 2026), geprüft am 25. Dezember 2026; PromptQuorum hat LemoLM weder installiert noch getestet.",
    "metaDescription": "LemoLM-Rezension: Modell-Spielplatz für iPhone und Mac mit zwei Gratis-Modellen und Einmalkauf für zwölf weitere. Anforderungen, Datenschutz.",
    "twitterDescription": "LemoLM-Rezension: zwei ladbare Gratis-Modelle, Einmalkauf für zwölf weitere, gpt-oss-20b braucht einen Mac mit 24 GB. Was der Eintrag zum Datenschutz sagt.",
    "audience": "Menschen, die kleine Sprachmodelle auf iPhone, iPad oder Apple-Silicon-Mac vergleichen wollen und wissen müssen, was kostenlos ist, was die Freischaltung ergänzt und was der Hersteller zu Daten sagt.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LemoLM Rezension",
    "targetKeywords": [
      "lemolm rezension",
      "lemolm app",
      "lemolm freischaltung",
      "lemolm iphone",
      "lokale llm app iphone mac",
      "lemolm vs pocketpal"
    ],
    "leadAnswerBlock": "**LemoLM (Version 1.8.0) ist eine kostenlose App für iPhone, iPad und Mac, die ladbare Sprachmodelle auf dem Gerät ausführt und für jede Antwort Leistungsdetails zeigt.** **Laut App-Store-Text sind nur zwei ladbare Modelle kostenlos; zwölf weitere, darunter gpt-oss-20b, brauchen eine einmalige Freischaltung.**",
    "quickAnswerTop": {
      "de": {
        "question": "Was ist in LemoLM kostenlos, und was ergänzt die Freischaltung?",
        "answer": "Der Download ist kostenlos und enthält Qwen3 1.7B und SmolLM2 1.7B als ladbare Modelle, dazu Apple Foundation Models auf unterstützten Geräten und eine Mock Engine zum Erkunden der Oberfläche. Eine einmalige Freischaltung „Full Model Playground“ ohne Abo ergänzt laut App-Store-Text zwölf weitere Modelle wie Mistral 7B Instruct und OpenAI gpt-oss-20b.",
        "bullets": [
          "Preis der Freischaltung im deutschen App Store bei der letzten Prüfung: 4,99 €, einmalig.",
          "gpt-oss-20b ist laut Eintrag für Apple-Silicon-Macs mit mindestens 24 GB einheitlichem Speicher gedacht.",
          "Erfordert iOS 17.6 oder neuer auf dem iPhone; die App selbst ist unter 10 MB groß, Modelle werden separat geladen.",
          "Der Eintrag ließ sich in den App Stores von USA, Deutschland, Frankreich, Spanien und Japan öffnen, nicht aber in denen von Brasilien und Korea."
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
        "label": "Bevor Sie LemoLM installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist LemoLM?",
        "anchor": "what-is-lemolm"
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
            "text": "LemoLM ist eine App für Apple-Geräte, die offene Sprachmodelle herunterlädt, auf dem Gerät ausführt und für jede Antwort gemessene Zeit-, Speicher- und Temperaturwerte zeigt."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren sie aus dem App Store, laden ein kostenloses Modell wie Qwen3 1.7B und chatten; ein Einmalkauf ergänzt zwölf weitere Modelle, und der Hersteller sagt, die App sammle keine Daten."
          }
        ],
        "items": [
          "Pflege: Version 1.8.0 erschien laut App-Store-Versionsverlauf am 27. Oktober 2026, ein Warnhinweis für veraltete Projekte entfällt daher.",
          "Kosten: kostenloser Download; eine einmalige Freischaltung ergänzt zwölf Modelle, ein Abo ist nicht gelistet.",
          "Plattformen: iPhone und iPad sowie Apple-Silicon-Macs über den App Store als „Für iPad entwickelt“; keine Android- oder Windows-Version.",
          "Datenschutz: Der Hersteller sagt, Gespräche blieben auf dem Gerät und die App sammle keine Daten; Modell-Downloads kommen von Drittanbietern wie Hugging Face.",
          "Verfügbarkeit: Der App-Store-Eintrag war nicht in jedem Land zu finden; prüfen Sie Ihren eigenen Store, bevor Sie sich darauf verlassen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension stützt sich auf die Website des Entwicklers und den App-Store-Eintrag, gelesen am 25. Dezember 2026. PromptQuorum hat LemoLM weder installiert noch ausgeführt oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie LemoLM installieren",
        "content": [
          "**LemoLM ist kostenlos ladbar, doch nur zwei ladbare Modelle sind gratis, und der Eintrag ist nicht in jedem Land verfügbar; prüfen Sie, was Sie bekommen und wo es funktioniert, bevor Sie darauf bauen.**"
        ],
        "items": [
          "Was die Überschrift nicht in den Vordergrund stellt: Der [App-Store-Text](https://apps.apple.com/de/app/lemolm-local-llm-ai-chat/id6768808566) nennt Qwen3, DeepSeek R1, Mistral und Phi-4 gleich in der ersten Zeile, während kostenlos nur Qwen3 1.7B und SmolLM2 1.7B sind und die übrigen hinter einer Einmalfreischaltung liegen.",
          "Bekannte Grenze: Laut Eintrag ist gpt-oss-20b für Apple-Silicon-Macs mit mindestens 24 GB einheitlichem Speicher gedacht, Apple Foundation Models brauchen ein Gerät mit Apple Intelligence, und kompakte Modelle können halluzinieren, Prompts missverstehen oder Falsches behaupten.",
          "Vorsicht: Modelldateien werden von Drittanbietern wie Hugging Face geladen, Modelllizenzen unterscheiden sich, und laut Eintrag können sich Verfügbarkeit, Dateien und Quellen ändern.",
          "Verfügbarkeit: Der Eintrag ließ sich in den Stores von USA, Deutschland, Frankreich, Spanien und Japan öffnen, bei der Prüfung aber nicht in denen von Brasilien, Korea, China und Saudi-Arabien; die [Support-Seite](https://lemocu.com) zeigte noch Hinweise zu Version 1.7.0, während der Store 1.8.0 führte.",
          "Alternativen: [PocketPal AI](/de/power-local-llm/pocketpal-ai-review), [Locally AI](/de/power-local-llm/locally-ai-review) oder [Google AI Edge Gallery](/de/power-local-llm/google-ai-edge-gallery-review). Was diese Seite ergänzt: die Trennung zwischen gratis und Freischaltung sowie die Verfügbarkeitsprüfung an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat LemoLM weder installiert noch getestet."
      },
      "overview": {
        "id": "what-is-lemolm",
        "title": "Was ist LemoLM?",
        "content": [
          "**LemoLM ist laut App-Store-Text ein Local-First-Spielplatz, um Sprachmodelle auf Apple-Geräten auszuführen, zu testen und zu vergleichen.** Sie laden ein Modell herunter, chatten damit, und die App zeigt für jede Antwort Lade- und Erzeugungszeit, Token- und Geschwindigkeitsschätzungen, Speicherwerte und Temperaturzustand.",
          "Der App Store nennt als Anbieter ein Einzelkonto, und lemocu.com ist der App-Index des Entwicklers. Die Datenschutzerklärung (gültig ab 13. Mai 2026) nennt kein Land, daher zeigt PromptQuorum keine Firmensitz-Flagge an."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**LemoLM wird aus dem App Store installiert; der Eintrag ist kostenlos mit einem In-App-Kauf, einen anderen Download gibt es nicht.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "iPhone und iPad",
            "Bezug": "[App Store](https://apps.apple.com/de/app/lemolm-local-llm-ai-chat/id6768808566): kostenlos, In-App-Kauf"
          },
          {
            "Option": "Mac",
            "Bezug": "Apple-Silicon-Macs, als „Für iPad entwickelt“ gelistet"
          },
          {
            "Option": "Android und Windows",
            "Bezug": "Keine Version gefunden"
          },
          {
            "Option": "Entwickler-Website",
            "Bezug": "[lemocu.com](https://lemocu.com)"
          },
          {
            "Option": "Quellcode",
            "Bezug": "Kein öffentliches Repository gefunden"
          }
        ],
        "note": "Geprüfte Version: 1.8.0, laut Versionsverlauf im [App Store](https://apps.apple.com/de/app/lemolm-local-llm-ai-chat/id6768808566) am 27. Oktober 2026 veröffentlicht (erste Veröffentlichung 14. Mai 2026). PromptQuorum hat sie nicht installiert."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**LemoLM braucht iOS 17.6 oder neuer auf iPhone oder iPad bzw. macOS 14.6 oder neuer auf einem Apple-Silicon-Mac sowie Platz für jedes geladene Modell.**"
        ],
        "columns": [
          "Punkt",
          "Angaben der Quellen"
        ],
        "rows": [
          {
            "Punkt": "iPhone und iPad",
            "Angaben der Quellen": "iOS oder iPadOS 17.6 oder neuer"
          },
          {
            "Punkt": "Mac",
            "Angaben der Quellen": "macOS 14.6 oder neuer, Apple Silicon (M1 oder neuer)"
          },
          {
            "Punkt": "App-Größe",
            "Angaben der Quellen": "Etwa 9 MB; Modelle werden separat geladen"
          },
          {
            "Punkt": "gpt-oss-20b",
            "Angaben der Quellen": "Apple-Silicon-Mac mit mindestens 24 GB Speicher"
          },
          {
            "Punkt": "Apple Foundation Models",
            "Angaben der Quellen": "Gerät mit Apple-Intelligence-Unterstützung"
          },
          {
            "Punkt": "Internet",
            "Angaben der Quellen": "Zum Laden eines Modells nötig"
          }
        ],
        "note": "Größere Modelle laufen laut Eintrag am besten auf aktuellen iPhones der Pro-Klasse, iPads mit M-Chip und Apple-Silicon-Macs; die Leistung hängt von Gerätespeicher und Modellgröße ab."
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "Preise",
        "content": [
          "**Die App ist kostenlos ladbar; ein In-App-Kauf, die Freischaltung „Full Model Playground“, kostet im deutschen App Store 4,99 € und wird einmal bezahlt.**"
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
            "Plan": "Freischaltung Full Model Playground",
            "Preis (deutscher Store)": "4,99 €, einmalig"
          }
        ],
        "note": "Preise laut deutschem App-Store-Eintrag am 25. Dezember 2026; sie unterscheiden sich je Land, und laut Eintrag gibt es kein Abo."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Jeder Punkt unten ist eine Aussage des Herstellers aus App-Store-Text oder Support-Seite; nichts davon wurde getestet.**"
        ],
        "items": [
          "**Performance Snapshot.** Gemessene Lade- und Erzeugungszeit, Token- und Geschwindigkeitsschätzungen, Gerätedetails, Speicherwerte, Temperaturzustand und Akkukontext für jede Antwort.",
          "**Load Diagnostics.** Zeigt Gerätespeicher, Laufzeitmodus und Status der Modelldatei, wenn ein Modell nicht lädt.",
          "**Ausgabesteuerung.** Voreinstellungen Precise, Balanced und Creative, eigene Werte für Temperature, Top-p, Top-k und Seed sowie einstellbarer Denkaufwand bei unterstützten Modellen.",
          "**Modelldetails und Export.** Größe, Laufzeit, Quantisierung, Lizenz und Quelle je Modell sowie Markdown-Export einer Unterhaltung, eines Snapshots oder beider.",
          "**Übersetzungsmodelle.** Die Freischaltung enthält LFM2-350M ENJP-MT für Englisch–Japanisch und das auf Japanisch ausgerichtete TinySwallow 1.5B."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut App-Store-Text werden Gespräche auf dem Gerät gespeichert, verarbeiten unterstützte lokale Modelle Prompts und Antworten auf dem Gerät, und „LemoLM collects no data“.** Das Laden eines Modells braucht Internetzugang und kann Verbindungen zu Drittanbietern wie Hugging Face herstellen.",
          "Die Datenschutzerklärung des Herstellers (gültig ab 13. Mai 2026) und seine Support-Seite betreffen die App; keine nennt ein Land. Apple Foundation Models sind, wo verfügbar, Apples Modelle auf dem Gerät und folgen Apples Bedingungen."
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
          "**Tüftler mit aktuellem iPhone, iPad oder Mac**, die kleine Modelle vergleichen und Zeit- und Speicherwerte je Antwort sehen wollen.",
          "**Menschen, die kostenlos starten wollen**, mit einem oder zwei Modellen, und später bei Bedarf einmalig freischalten.",
          "**Nutzer von Übersetzung Japanisch–Englisch**, die ein kleines Übersetzungsmodell auf dem Gerät ausprobieren wollen."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Tempo und Qualität.** Die Quellen veröffentlichen keinen Benchmark, und PromptQuorum hat keinen durchgeführt; die von der App angezeigten Werte wurden nicht geprüft.",
          "**Offline- und Datenschutzangaben.** Die Aussagen des Herstellers wurden nicht getestet, und es wurde kein Datenverkehr untersucht.",
          "**Modelllizenzen.** Laut Eintrag werden Lizenzen je Modell angezeigt; PromptQuorum hat sie nicht geprüft.",
          "**Quellcode und Audits.** Weder ein öffentliches Repository noch ein unabhängiges Sicherheitsaudit wurde gefunden.",
          "**Bewertungen.** Der Store zeigt zu wenige Bewertungen für eine Übersicht, daher fasst diese Seite kein Nutzerfeedback zusammen."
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
            "Kernunterschied": "Quelloffene Telefon-App, die ladbare Modelle ausführt"
          },
          {
            "App": "[Locally AI](/de/power-local-llm/locally-ai-review)",
            "Plattformen": "iPhone, Mac",
            "Preis / Lizenz": "Kostenlos / Closed Source",
            "Kernunterschied": "Führt Modelle auf Apple-Geräten mit MLX aus; kein öffentlicher Quellcode"
          },
          {
            "App": "[Google AI Edge Gallery](/de/power-local-llm/google-ai-edge-gallery-review)",
            "Plattformen": "iPhone, Android, Mac",
            "Preis / Lizenz": "Kostenlos / Apache 2.0",
            "Kernunterschied": "Googles quelloffene App zum Ausprobieren von Modellen auf dem Gerät"
          }
        ],
        "note": "Vergleichen Sie aktuellen Preis, Lizenz und Plattformen auf der jeweiligen Seite, bevor Sie wählen; keine dieser Apps wurde gegen LemoLM getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Funktioniert LemoLM ohne Internet?",
            "a": "Laut Eintrag können unterstützte, heruntergeladene Modelle nach der Installation ohne Internetverbindung laufen; zum Laden eines Modells brauchen Sie eine Verbindung. PromptQuorum hat die Offline-Nutzung nicht getestet."
          },
          {
            "q": "Enthält die Freischaltung ein Abo?",
            "a": "Nein. Der Eintrag beschreibt einen einzelnen Kauf ohne Abo, der zwölf weitere unterstützte Modelle ergänzt."
          },
          {
            "q": "Warum finde ich LemoLM nicht in meinem App Store?",
            "a": "Bei der Prüfung ließ sich der Eintrag in den Stores von USA, Deutschland, Frankreich, Spanien und Japan öffnen, nicht aber in denen von Brasilien und Korea; die Verfügbarkeit kann sich ändern, suchen Sie daher in Ihrem eigenen Store."
          },
          {
            "q": "Wo bekomme ich Hilfe?",
            "a": "Die Entwickler-Website lemocu.com hat eine Support-Seite zu LemoLM, und der App-Store-Eintrag verlinkt den Entwickler; im gelesenen Text fand PromptQuorum keinen weiteren Kontakt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "LemoLM ist ein kürzlich aktualisierter Spielplatz für Apple-Geräte, der Zeit- und Speicherwerte je Antwort zeigt, zwei ladbare Modelle gratis anbietet und nach eigener Aussage keine Daten sammelt. Dagegen liegt der größte Teil des Modellkatalogs hinter einer Einmalfreischaltung, die Überschrift nennt Modelle, die diese Freischaltung oder einen Mac mit 24 GB brauchen, der Eintrag ist nicht in jedem Land verfügbar, der Anbieter ist ein Einzelkonto, und keine Aussage zu Tempo, Offline-Betrieb oder Datenschutz wurde hier getestet. Geeignet ist die App für iPhone-, iPad- und Mac-Nutzer, die kleine Modelle vergleichen und bei Bedarf einmal zahlen; wer eine quelloffene App braucht, sollte die Alternativen oben ansehen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Entwickler-Website (lemocu.com)](https://lemocu.com) — App-Index, Support-Seite zu LemoLM und Datenschutzerklärung, gelesen am 25. Dezember 2026.",
          "[LemoLM im App Store](https://apps.apple.com/de/app/lemolm-local-llm-ai-chat/id6768808566) — Beschreibung, In-App-Kauf, Versionsverlauf und Anforderungen, gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — eine quelloffene Telefon-App für lokale Modelle.",
          "[Locally-AI-Rezension](/de/power-local-llm/locally-ai-review) — eine kostenlose App für Apple-Geräte, die Modelle mit MLX ausführt.",
          "[Google-AI-Edge-Gallery-Rezension](/de/power-local-llm/google-ai-edge-gallery-review) — Googles quelloffene App für Modelle auf dem Gerät.",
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
    "title": "Avis sur LemoLM : deux modèles gratuits, un achat unique pour douze autres",
    "seoTitle": "LemoLM : deux modèles gratuits, achat unique pour 12",
    "intro": "LemoLM est une application pour iPhone, iPad et Mac, référencée sur l’App Store sous un compte de développeur individuel, qui exécute des modèles de langage téléchargeables sur l’appareil et affiche des détails de performance pour chaque réponse. Cet avis s’appuie sur le [site du développeur](https://lemocu.com), sa page d’assistance et sa politique de confidentialité, ainsi que sur la fiche App Store et son historique de versions (version 1.8.0, 27 octobre 2026), consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé LemoLM.",
    "metaDescription": "Avis LemoLM : bac à sable de modèles sur iPhone et Mac, deux modèles gratuits et un achat unique pour douze autres. Prérequis, données et alternatives.",
    "twitterDescription": "Avis LemoLM : deux modèles téléchargeables gratuits, un achat unique pour douze autres, gpt-oss-20b exige un Mac de 24 Go. Ce que dit la fiche sur la confidentialité.",
    "audience": "Les personnes qui veulent comparer de petits modèles de langage sur iPhone, iPad ou Mac Apple silicon et doivent savoir ce qui est gratuit, ce qu’ajoute le déblocage et ce que dit l’éditeur des données.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis LemoLM",
    "targetKeywords": [
      "avis lemolm",
      "lemolm app",
      "lemolm déblocage",
      "lemolm iphone",
      "app llm local iphone mac",
      "lemolm vs pocketpal"
    ],
    "leadAnswerBlock": "**LemoLM (version 1.8.0) est une application gratuite pour iPhone, iPad et Mac qui exécute des modèles de langage téléchargeables sur l’appareil et affiche des détails de performance pour chaque réponse.** **Selon le texte de l’App Store, seuls deux modèles téléchargeables sont gratuits ; douze autres, dont gpt-oss-20b, demandent un déblocage unique.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Qu’est-ce qui est gratuit dans LemoLM et qu’ajoute le déblocage ?",
        "answer": "Le téléchargement est gratuit et inclut Qwen3 1.7B et SmolLM2 1.7B comme modèles téléchargeables, plus Apple Foundation Models sur les appareils compatibles et un Mock Engine pour explorer l’interface. Un déblocage unique « Full Model Playground », sans abonnement, ajoute douze modèles comme Mistral 7B Instruct et OpenAI gpt-oss-20b, selon le texte de l’App Store.",
        "bullets": [
          "Prix du déblocage dans l’App Store France à la dernière vérification : 4,99 €, payé une fois.",
          "gpt-oss-20b est prévu pour les Mac Apple silicon avec au moins 24 Go de mémoire unifiée, selon la fiche.",
          "Nécessite iOS 17.6 ou plus récent sur iPhone ; l’app elle-même pèse moins de 10 Mo et les modèles se téléchargent à part.",
          "La fiche s’ouvrait dans les App Stores des États-Unis, d’Allemagne, de France, d’Espagne et du Japon, mais pas dans ceux du Brésil et de Corée."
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
        "label": "Avant d’installer LemoLM",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que LemoLM ?",
        "anchor": "what-is-lemolm"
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
            "text": "LemoLM est une app pour appareils Apple qui télécharge des modèles de langage ouverts, les exécute sur l’appareil et affiche des mesures de temps, de mémoire et de température pour chaque réponse."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’installez depuis l’App Store, téléchargez un modèle gratuit comme Qwen3 1.7B et discutez ; un achat unique ajoute douze modèles, et l’éditeur dit que l’app ne collecte aucune donnée."
          }
        ],
        "items": [
          "Maintenance : la version 1.8.0 est sortie le 27 octobre 2026 d’après l’historique de l’App Store, donc aucun avertissement de projet délaissé ne s’applique.",
          "Coût : téléchargement gratuit ; un déblocage unique ajoute douze modèles, aucun abonnement n’est listé.",
          "Plateformes : iPhone et iPad, et Mac Apple silicon via l’App Store comme « conçu pour iPad » ; pas de version Android ni Windows.",
          "Confidentialité : l’éditeur dit que les conversations restent sur l’appareil et que l’app ne collecte aucune donnée ; les modèles sont téléchargés depuis des hébergeurs tiers comme Hugging Face.",
          "Disponibilité : la fiche App Store n’a pas été trouvée dans tous les pays ; vérifiez votre propre store avant de compter dessus."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis s’appuie sur le site du développeur et la fiche App Store, lus le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré LemoLM."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer LemoLM",
        "content": [
          "**LemoLM se télécharge gratuitement, mais seuls deux modèles téléchargeables sont gratuits et la fiche n’est pas disponible dans tous les pays ; vérifiez ce que vous obtenez et où cela fonctionne avant de vous y fier.**"
        ],
        "items": [
          "Ce que l’accroche ne met pas en avant : le [texte de l’App Store](https://apps.apple.com/fr/app/lemolm-local-llm-ai-chat/id6768808566) cite Qwen3, DeepSeek R1, Mistral et Phi-4 dès la première ligne, alors que les modèles gratuits sont Qwen3 1.7B et SmolLM2 1.7B et que les autres sont derrière un déblocage unique.",
          "Limite connue : la fiche indique que gpt-oss-20b est prévu pour les Mac Apple silicon avec au moins 24 Go de mémoire unifiée, qu’Apple Foundation Models demande un appareil compatible Apple Intelligence et que les modèles compacts peuvent halluciner, mal lire les requêtes ou affirmer des choses fausses.",
          "Attention : les fichiers de modèles sont téléchargés depuis des hébergeurs tiers comme Hugging Face, les licences des modèles diffèrent, et la fiche précise que disponibilité, fichiers et sources peuvent changer.",
          "Disponibilité : la fiche s’ouvrait dans les stores des États-Unis, d’Allemagne, de France, d’Espagne et du Japon, mais pas dans ceux du Brésil, de Corée, de Chine et d’Arabie saoudite lors de la vérification, et la [page d’assistance](https://lemocu.com) montrait encore des notes de la version 1.7.0 alors que le store affichait 1.8.0.",
          "Alternatives : [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review), [Locally AI](/fr/power-local-llm/locally-ai-review) ou [Google AI Edge Gallery](/fr/power-local-llm/google-ai-edge-gallery-review). Ce que cette page ajoute : la séparation gratuit / déblocage et la vérification de disponibilité au même endroit."
        ],
        "note": "Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé LemoLM."
      },
      "overview": {
        "id": "what-is-lemolm",
        "title": "Qu’est-ce que LemoLM ?",
        "content": [
          "**LemoLM est, selon son texte App Store, un bac à sable local-first pour exécuter, tester et comparer des modèles de langage sur appareils Apple.** Vous téléchargez un modèle, discutez avec lui, et l’app affiche pour chaque réponse les temps de chargement et de génération, des estimations de jetons et de vitesse, des mesures de mémoire et l’état thermique.",
          "L’App Store indique comme vendeur un compte individuel, et lemocu.com est l’index d’applications du développeur. La politique de confidentialité, en vigueur le 13 mai 2026, ne nomme aucun pays, donc PromptQuorum n’affiche pas de drapeau de siège."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**LemoLM s’installe depuis l’App Store ; la fiche est gratuite avec un achat intégré et aucun autre téléchargement n’est proposé.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "iPhone et iPad",
            "Comment l’obtenir": "[App Store](https://apps.apple.com/fr/app/lemolm-local-llm-ai-chat/id6768808566) : gratuit, achat intégré"
          },
          {
            "Option": "Mac",
            "Comment l’obtenir": "Mac Apple silicon, listé « conçu pour iPad »"
          },
          {
            "Option": "Android et Windows",
            "Comment l’obtenir": "Aucune version trouvée"
          },
          {
            "Option": "Site du développeur",
            "Comment l’obtenir": "[lemocu.com](https://lemocu.com)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "Aucun dépôt public trouvé"
          }
        ],
        "note": "Version examinée : 1.8.0, sortie le 27 octobre 2026 d’après l’historique de l’[App Store](https://apps.apple.com/fr/app/lemolm-local-llm-ai-chat/id6768808566) (première sortie le 14 mai 2026). PromptQuorum ne l’a pas installée."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Prérequis",
        "content": [
          "**LemoLM demande iOS 17.6 ou plus récent sur iPhone ou iPad, ou macOS 14.6 ou plus récent sur un Mac Apple silicon, et de la place pour chaque modèle téléchargé.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "iPhone et iPad",
            "Ce que disent les sources": "iOS ou iPadOS 17.6 ou plus récent"
          },
          {
            "Élément": "Mac",
            "Ce que disent les sources": "macOS 14.6 ou plus, Apple silicon (M1 ou plus)"
          },
          {
            "Élément": "Taille de l’app",
            "Ce que disent les sources": "Environ 9 Mo ; modèles téléchargés à part"
          },
          {
            "Élément": "gpt-oss-20b",
            "Ce que disent les sources": "Mac Apple silicon avec au moins 24 Go de mémoire"
          },
          {
            "Élément": "Apple Foundation Models",
            "Ce que disent les sources": "Appareil compatible Apple Intelligence"
          },
          {
            "Élément": "Internet",
            "Ce que disent les sources": "Nécessaire pour télécharger un modèle"
          }
        ],
        "note": "Les modèles plus gros conviennent mieux aux iPhone récents de classe Pro, aux iPad à puce M et aux Mac Apple silicon, selon la fiche ; les performances dépendent de la mémoire de l’appareil et de la taille du modèle."
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "Tarifs",
        "content": [
          "**L’app se télécharge gratuitement ; un achat intégré, le déblocage Full Model Playground, coûte 4,99 € dans l’App Store France et se paie une fois.**"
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
            "Offre": "Déblocage Full Model Playground",
            "Prix (App Store France)": "4,99 €, une fois"
          }
        ],
        "note": "Prix de la fiche App Store France au 25 décembre 2026 ; ils varient selon le pays, et la fiche indique qu’il n’y a pas d’abonnement."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Chaque point ci-dessous est une déclaration de l’éditeur tirée du texte App Store ou de la page d’assistance ; rien n’a été testé.**"
        ],
        "items": [
          "**Performance Snapshot.** Temps de chargement et de génération mesurés, estimations de jetons et de vitesse, détails de l’appareil, mesures de mémoire, état thermique et contexte batterie pour chaque réponse.",
          "**Load Diagnostics.** Affiche la mémoire de l’appareil, le mode d’exécution et l’état du fichier modèle quand un modèle ne se charge pas.",
          "**Contrôle de la sortie.** Préréglages Precise, Balanced et Creative, Temperature, Top-p, Top-k et Seed personnalisés, et effort de raisonnement réglable sur les modèles compatibles.",
          "**Détails des modèles et export.** Taille, runtime, quantification, licence et source par modèle, plus export Markdown d’une conversation, d’un snapshot ou des deux.",
          "**Modèles de traduction.** Le déblocage inclut LFM2-350M ENJP-MT pour l’anglais et le japonais et TinySwallow 1.5B, axé sur le japonais."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Le texte de l’App Store dit que les conversations sont stockées sur l’appareil, que les modèles locaux compatibles traitent requêtes et réponses sur l’appareil et que « LemoLM collects no data ».** Télécharger un modèle demande un accès Internet et peut se connecter à des hébergeurs tiers comme Hugging Face.",
          "La politique de confidentialité de l’éditeur, en vigueur le 13 mai 2026, et sa page d’assistance couvrent l’app ; aucune ne nomme de pays. Apple Foundation Models, lorsqu’ils sont disponibles, sont les modèles sur l’appareil d’Apple et suivent les conditions d’Apple."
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
          "**Les bricoleurs avec un iPhone, un iPad ou un Mac récent** qui veulent comparer de petits modèles et voir des mesures de temps et de mémoire par réponse.",
          "**Ceux qui veulent démarrer gratuitement** avec un ou deux modèles et sont prêts à payer une fois plus tard s’il leur en faut davantage.",
          "**Les utilisateurs de traduction japonais–anglais** qui veulent essayer un petit modèle de traduction sur l’appareil."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Vitesse et qualité.** Les sources ne publient aucun benchmark et PromptQuorum n’en a mené aucun ; les mesures affichées par l’app n’ont pas été vérifiées.",
          "**Déclarations hors ligne et de confidentialité.** Les déclarations de l’éditeur n’ont pas été testées et aucun trafic n’a été inspecté.",
          "**Licences des modèles.** La fiche dit que les licences sont affichées par modèle ; PromptQuorum ne les a pas examinées.",
          "**Source et audits.** Aucun dépôt public ni audit de sécurité indépendant n’a été trouvé.",
          "**Évaluations.** Le store affiche trop peu d’évaluations pour un aperçu, donc aucun retour d’utilisateurs n’est résumé ici."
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
            "Différence clé": "App open source qui exécute des modèles téléchargeables"
          },
          {
            "App": "[Locally AI](/fr/power-local-llm/locally-ai-review)",
            "Plateformes": "iPhone, Mac",
            "Prix / licence": "Gratuit / code fermé",
            "Différence clé": "Exécute des modèles sur appareils Apple avec MLX ; pas de source publique"
          },
          {
            "App": "[Google AI Edge Gallery](/fr/power-local-llm/google-ai-edge-gallery-review)",
            "Plateformes": "iPhone, Android, Mac",
            "Prix / licence": "Gratuit / Apache 2.0",
            "Différence clé": "App open source de Google pour essayer des modèles sur l’appareil"
          }
        ],
        "note": "Comparez prix, licence et plateformes actuels sur la page de chaque app avant de choisir ; aucune de ces apps n’a été testée face à LemoLM."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "LemoLM fonctionne-t-il sans Internet ?",
            "a": "Selon la fiche, les modèles téléchargés compatibles peuvent fonctionner sans connexion une fois installés ; il faut une connexion pour télécharger un modèle. PromptQuorum n’a pas testé l’usage hors ligne."
          },
          {
            "q": "Le déblocage inclut-il un abonnement ?",
            "a": "Non. La fiche décrit un achat unique, sans abonnement, qui ajoute douze modèles compatibles."
          },
          {
            "q": "Pourquoi LemoLM n’apparaît-il pas dans mon App Store ?",
            "a": "Lors de la vérification, la fiche s’ouvrait dans les stores des États-Unis, d’Allemagne, de France, d’Espagne et du Japon, mais pas dans ceux du Brésil et de Corée ; la disponibilité peut changer, cherchez donc dans votre propre store."
          },
          {
            "q": "Où obtenir de l’aide ?",
            "a": "Le site du développeur lemocu.com a une page d’assistance pour LemoLM, et la fiche App Store renvoie au développeur ; PromptQuorum n’a trouvé aucun autre contact dans le texte lu."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "LemoLM est un bac à sable pour appareils Apple récemment mis à jour, qui affiche des mesures de temps et de mémoire par réponse, offre deux modèles téléchargeables gratuits et dit ne collecter aucune donnée. En face, l’essentiel du catalogue de modèles est derrière un déblocage unique, son accroche cite des modèles qui exigent ce déblocage ou un Mac de 24 Go, la fiche n’est pas disponible dans tous les pays, le vendeur est un compte individuel, et aucune de ses déclarations sur la vitesse, le hors ligne ou la confidentialité n’a été testée ici. Elle convient aux utilisateurs d’iPhone, d’iPad et de Mac qui veulent comparer de petits modèles et payer une fois s’il leur en faut plus ; qui veut une app open source regardera les alternatives ci-dessus."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site du développeur (lemocu.com)](https://lemocu.com) — index des apps, page d’assistance LemoLM et politique de confidentialité, lus le 25 décembre 2026.",
          "[LemoLM sur l’App Store](https://apps.apple.com/fr/app/lemolm-local-llm-ai-chat/id6768808566) — description, achat intégré, historique de versions et prérequis, lus le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — une app de téléphone open source pour modèles locaux.",
          "[Avis sur Locally AI](/fr/power-local-llm/locally-ai-review) — une app gratuite pour appareils Apple qui exécute des modèles avec MLX.",
          "[Avis sur Google AI Edge Gallery](/fr/power-local-llm/google-ai-edge-gallery-review) — l’app open source de Google pour modèles sur l’appareil.",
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
    "title": "Reseña de LemoLM: dos modelos gratis y un pago único para doce más",
    "seoTitle": "LemoLM: dos modelos gratis y pago único para otros doce",
    "intro": "LemoLM es una app para iPhone, iPad y Mac, listada en el App Store bajo una cuenta de desarrollador individual, que ejecuta modelos de lenguaje descargables en el dispositivo y muestra detalles de rendimiento de cada respuesta. Esta reseña se basa en el [sitio del desarrollador](https://lemocu.com), su página de soporte y su política de privacidad, y en la ficha del App Store con su historial de versiones (versión 1.8.0, 27 de octubre de 2026), consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado LemoLM.",
    "metaDescription": "Reseña de LemoLM: banco de pruebas de modelos en iPhone y Mac con dos modelos gratis y un pago único para doce más. Requisitos y privacidad.",
    "twitterDescription": "Reseña de LemoLM: dos modelos descargables gratis, un pago único por doce más, gpt-oss-20b exige un Mac de 24 GB. Qué dice la ficha sobre privacidad.",
    "audience": "Quienes quieren comparar modelos de lenguaje pequeños en un iPhone, iPad o Mac con Apple silicon y necesitan saber qué es gratis, qué añade el desbloqueo y qué dice el desarrollador sobre los datos.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de LemoLM",
    "targetKeywords": [
      "reseña lemolm",
      "lemolm app",
      "lemolm desbloqueo",
      "lemolm iphone",
      "app llm local iphone mac",
      "lemolm vs pocketpal"
    ],
    "leadAnswerBlock": "**LemoLM (versión 1.8.0) es una app gratuita para iPhone, iPad y Mac que ejecuta modelos de lenguaje descargables en el dispositivo y muestra detalles de rendimiento de cada respuesta.** **Según el texto del App Store, solo dos modelos descargables son gratis; otros doce, entre ellos gpt-oss-20b, requieren un desbloqueo único.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué es gratis en LemoLM y qué añade el desbloqueo?",
        "answer": "La descarga es gratuita e incluye Qwen3 1.7B y SmolLM2 1.7B como modelos descargables, además de Apple Foundation Models en dispositivos compatibles y un Mock Engine para explorar la interfaz. Un desbloqueo único «Full Model Playground», sin suscripción, añade doce modelos más, como Mistral 7B Instruct y OpenAI gpt-oss-20b, según el texto del App Store.",
        "bullets": [
          "Precio del desbloqueo en el App Store de España en la última comprobación: 4,99 €, pago único.",
          "gpt-oss-20b está pensado para Mac con Apple silicon y al menos 24 GB de memoria unificada, según la ficha.",
          "Requiere iOS 17.6 o posterior en iPhone; la app pesa menos de 10 MB y los modelos se descargan aparte.",
          "La ficha se abría en los App Store de EE. UU., Alemania, Francia, España y Japón, pero no en los de Brasil y Corea."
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
        "label": "Antes de instalar LemoLM",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es LemoLM?",
        "anchor": "what-is-lemolm"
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
            "text": "LemoLM es una app para dispositivos Apple que descarga modelos de lenguaje abiertos, los ejecuta en el dispositivo y muestra mediciones de tiempo, memoria y temperatura de cada respuesta."
          },
          {
            "type": "plain-terms",
            "text": "La instalas desde el App Store, descargas un modelo gratis como Qwen3 1.7B y chateas; un pago único añade doce modelos, y el desarrollador dice que la app no recopila datos."
          }
        ],
        "items": [
          "Mantenimiento: la versión 1.8.0 salió el 27 de octubre de 2026 según el historial del App Store, así que no se aplica ninguna advertencia de proyecto abandonado.",
          "Coste: descarga gratuita; un desbloqueo único añade doce modelos y no figura ninguna suscripción.",
          "Plataformas: iPhone e iPad, y Mac con Apple silicon a través del App Store como «diseñada para iPad»; sin versión para Android ni Windows.",
          "Privacidad: el desarrollador dice que las conversaciones se quedan en el dispositivo y que la app no recopila datos; los modelos se descargan de alojamientos de terceros como Hugging Face.",
          "Disponibilidad: la ficha del App Store no se encontró en todos los países; comprueba tu propia tienda antes de contar con ella."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en el sitio del desarrollador y la ficha del App Store, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido LemoLM."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar LemoLM",
        "content": [
          "**LemoLM se descarga gratis, pero solo dos modelos descargables son gratuitos y la ficha no está disponible en todos los países; comprueba qué obtienes y dónde funciona antes de contar con ella.**"
        ],
        "items": [
          "Lo que el titular no destaca: el [texto del App Store](https://apps.apple.com/es/app/lemolm-local-llm-ai-chat/id6768808566) nombra Qwen3, DeepSeek R1, Mistral y Phi-4 en la primera línea, mientras que los modelos gratuitos son Qwen3 1.7B y SmolLM2 1.7B y el resto está tras un desbloqueo único.",
          "Límite conocido: la ficha dice que gpt-oss-20b está pensado para Mac con Apple silicon y al menos 24 GB de memoria unificada, que Apple Foundation Models necesita un dispositivo compatible con Apple Intelligence y que los modelos compactos pueden alucinar, malinterpretar instrucciones o afirmar cosas incorrectas.",
          "Ojo: los archivos de modelo se descargan de alojamientos de terceros como Hugging Face, las licencias de los modelos difieren y la ficha avisa de que disponibilidad, archivos y fuentes pueden cambiar.",
          "Disponibilidad: la ficha se abría en las tiendas de EE. UU., Alemania, Francia, España y Japón, pero no en las de Brasil, Corea, China y Arabia Saudí en la comprobación, y la [página de soporte](https://lemocu.com) aún mostraba notas de la versión 1.7.0 mientras la tienda listaba la 1.8.0.",
          "Alternativas: [PocketPal AI](/es/power-local-llm/pocketpal-ai-review), [Locally AI](/es/power-local-llm/locally-ai-review) o [Google AI Edge Gallery](/es/power-local-llm/google-ai-edge-gallery-review). Lo que añade esta página: la separación entre gratis y desbloqueo y la comprobación de disponibilidad en un solo lugar."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado LemoLM."
      },
      "overview": {
        "id": "what-is-lemolm",
        "title": "¿Qué es LemoLM?",
        "content": [
          "**LemoLM es, según el texto de su App Store, un banco de pruebas local-first para ejecutar, probar y comparar modelos de lenguaje en dispositivos Apple.** Descargas un modelo, chateas con él y la app muestra por respuesta los tiempos de carga y generación, estimaciones de tokens y velocidad, lecturas de memoria y estado térmico.",
          "El App Store indica como vendedor una cuenta individual, y lemocu.com es el índice de apps del desarrollador. La política de privacidad, vigente desde el 13 de mayo de 2026, no nombra ningún país, así que PromptQuorum no muestra bandera de sede."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**LemoLM se instala desde el App Store; la ficha es gratuita con una compra dentro de la app y no se ofrece otra descarga.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "iPhone y iPad",
            "Cómo obtenerlo": "[App Store](https://apps.apple.com/es/app/lemolm-local-llm-ai-chat/id6768808566): gratis, compra en la app"
          },
          {
            "Opción": "Mac",
            "Cómo obtenerlo": "Mac con Apple silicon, listado «diseñada para iPad»"
          },
          {
            "Opción": "Android y Windows",
            "Cómo obtenerlo": "No se encontró versión"
          },
          {
            "Opción": "Sitio del desarrollador",
            "Cómo obtenerlo": "[lemocu.com](https://lemocu.com)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "No se encontró repositorio público"
          }
        ],
        "note": "Versión revisada: 1.8.0, publicada el 27 de octubre de 2026 según el historial del [App Store](https://apps.apple.com/es/app/lemolm-local-llm-ai-chat/id6768808566) (primera publicación el 14 de mayo de 2026). PromptQuorum no la instaló."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**LemoLM necesita iOS 17.6 o posterior en iPhone o iPad, o macOS 14.6 o posterior en un Mac con Apple silicon, y espacio para cada modelo descargado.**"
        ],
        "columns": [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "iPhone y iPad",
            "Lo que dicen las fuentes": "iOS o iPadOS 17.6 o posterior"
          },
          {
            "Elemento": "Mac",
            "Lo que dicen las fuentes": "macOS 14.6 o posterior, Apple silicon (M1 o más)"
          },
          {
            "Elemento": "Tamaño de la app",
            "Lo que dicen las fuentes": "Unos 9 MB; los modelos se descargan aparte"
          },
          {
            "Elemento": "gpt-oss-20b",
            "Lo que dicen las fuentes": "Mac con Apple silicon y al menos 24 GB de memoria"
          },
          {
            "Elemento": "Apple Foundation Models",
            "Lo que dicen las fuentes": "Dispositivo compatible con Apple Intelligence"
          },
          {
            "Elemento": "Internet",
            "Lo que dicen las fuentes": "Necesario para descargar un modelo"
          }
        ],
        "note": "Los modelos grandes rinden mejor en iPhone recientes de gama Pro, iPad con chip M y Mac con Apple silicon, según la ficha; el rendimiento depende de la memoria del dispositivo y del tamaño del modelo."
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "Precios",
        "content": [
          "**La app se descarga gratis; una compra dentro de la app, el desbloqueo Full Model Playground, cuesta 4,99 € en el App Store de España y se paga una vez.**"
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
            "Plan": "Desbloqueo Full Model Playground",
            "Precio (App Store España)": "4,99 €, pago único"
          }
        ],
        "note": "Precios de la ficha del App Store de España el 25 de diciembre de 2026; cambian según el país, y la ficha dice que no hay suscripción."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Cada punto de abajo es una afirmación del desarrollador tomada del texto del App Store o de su página de soporte; nada se ha probado.**"
        ],
        "items": [
          "**Performance Snapshot.** Tiempos de carga y generación medidos, estimaciones de tokens y velocidad, detalles del dispositivo, lecturas de memoria, estado térmico y contexto de batería de cada respuesta.",
          "**Load Diagnostics.** Muestra la memoria del dispositivo, el modo de ejecución y el estado del archivo del modelo cuando un modelo no carga.",
          "**Control de la salida.** Preajustes Precise, Balanced y Creative, Temperature, Top-p, Top-k y Seed personalizados, y esfuerzo de razonamiento ajustable en modelos compatibles.",
          "**Detalles de modelos y exportación.** Tamaño, runtime, cuantización, licencia y fuente por modelo, además de exportación a Markdown de una conversación, un snapshot o ambos.",
          "**Modelos de traducción.** El desbloqueo incluye LFM2-350M ENJP-MT para inglés y japonés y TinySwallow 1.5B, centrado en japonés."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El texto del App Store dice que las conversaciones se guardan en el dispositivo, que los modelos locales compatibles procesan instrucciones y respuestas en el dispositivo y que «LemoLM collects no data».** Descargar un modelo requiere acceso a Internet y puede conectarse a alojamientos de terceros como Hugging Face.",
          "La política de privacidad del desarrollador, vigente desde el 13 de mayo de 2026, y su página de soporte cubren la app; ninguna nombra un país. Apple Foundation Models, donde estén disponibles, son los modelos en el dispositivo de Apple y siguen las condiciones de Apple."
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
          "**Aficionados con un iPhone, iPad o Mac reciente** que quieren comparar modelos pequeños y ver mediciones de tiempo y memoria por respuesta.",
          "**Quienes quieren empezar gratis** con uno o dos modelos y pagar una vez más adelante si necesitan más.",
          "**Usuarios de traducción japonés–inglés** que quieren probar un modelo de traducción pequeño en el dispositivo."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Velocidad y calidad.** Las fuentes no publican ningún benchmark y PromptQuorum no hizo ninguno; las mediciones que muestra la app no se comprobaron.",
          "**Afirmaciones sobre uso sin conexión y privacidad.** Las afirmaciones del desarrollador no se probaron y no se inspeccionó tráfico.",
          "**Licencias de los modelos.** La ficha dice que las licencias se muestran por modelo; PromptQuorum no las revisó.",
          "**Código y auditorías.** No se encontró repositorio público ni auditoría de seguridad independiente.",
          "**Valoraciones.** La tienda muestra pocas valoraciones para un resumen, así que aquí no se resume opinión de usuarios."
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
            "Diferencia clave": "App de código abierto que ejecuta modelos descargables"
          },
          {
            "App": "[Locally AI](/es/power-local-llm/locally-ai-review)",
            "Plataformas": "iPhone, Mac",
            "Precio / licencia": "Gratis / código cerrado",
            "Diferencia clave": "Ejecuta modelos en dispositivos Apple con MLX; sin código público"
          },
          {
            "App": "[Google AI Edge Gallery](/es/power-local-llm/google-ai-edge-gallery-review)",
            "Plataformas": "iPhone, Android, Mac",
            "Precio / licencia": "Gratis / Apache 2.0",
            "Diferencia clave": "App de código abierto de Google para probar modelos en el dispositivo"
          }
        ],
        "note": "Compara el precio, la licencia y las plataformas actuales en la página de cada app antes de elegir; ninguna de estas apps se probó frente a LemoLM."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona LemoLM sin Internet?",
            "a": "Según la ficha, los modelos descargados compatibles pueden funcionar sin conexión una vez instalados; hace falta conexión para descargar un modelo. PromptQuorum no probó el uso sin conexión."
          },
          {
            "q": "¿El desbloqueo incluye una suscripción?",
            "a": "No. La ficha describe una única compra, sin suscripción, que añade doce modelos compatibles."
          },
          {
            "q": "¿Por qué no encuentro LemoLM en mi App Store?",
            "a": "En la comprobación, la ficha se abría en las tiendas de EE. UU., Alemania, Francia, España y Japón, pero no en las de Brasil y Corea; la disponibilidad puede cambiar, así que busca en tu propia tienda."
          },
          {
            "q": "¿Dónde pido ayuda?",
            "a": "El sitio del desarrollador lemocu.com tiene una página de soporte de LemoLM y la ficha del App Store enlaza al desarrollador; PromptQuorum no encontró otro contacto en el texto leído."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "LemoLM es un banco de pruebas para dispositivos Apple actualizado hace poco que muestra mediciones de tiempo y memoria por respuesta, ofrece dos modelos descargables gratis y dice que no recopila datos. En contra, la mayor parte de su catálogo de modelos está tras un desbloqueo único, su titular nombra modelos que exigen ese desbloqueo o un Mac de 24 GB, la ficha no está disponible en todos los países, el vendedor es una cuenta individual y ninguna de sus afirmaciones sobre velocidad, uso sin conexión o privacidad se probó aquí. Encaja con usuarios de iPhone, iPad y Mac que quieren comparar modelos pequeños y pagar una vez si necesitan más; quien quiera una app de código abierto debería mirar las alternativas de arriba."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio del desarrollador (lemocu.com)](https://lemocu.com) — índice de apps, página de soporte de LemoLM y política de privacidad, leídos el 25 de diciembre de 2026.",
          "[LemoLM en el App Store](https://apps.apple.com/es/app/lemolm-local-llm-ai-chat/id6768808566) — descripción, compra en la app, historial de versiones y requisitos, leídos el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — una app de teléfono de código abierto para modelos locales.",
          "[Reseña de Locally AI](/es/power-local-llm/locally-ai-review) — una app gratuita para dispositivos Apple que ejecuta modelos con MLX.",
          "[Reseña de Google AI Edge Gallery](/es/power-local-llm/google-ai-edge-gallery-review) — la app de código abierto de Google para modelos en el dispositivo.",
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
    "title": "Análise do LemoLM: dois modelos grátis e uma compra única para mais doze",
    "seoTitle": "LemoLM: dois modelos grátis e compra única para mais doze",
    "intro": "O LemoLM é um app para iPhone, iPad e Mac, listado na App Store em uma conta de desenvolvedor individual, que executa modelos de linguagem baixáveis no aparelho e mostra detalhes de desempenho de cada resposta. Esta análise se baseia no [site do desenvolvedor](https://lemocu.com), em sua página de suporte e política de privacidade e na página da App Store com o histórico de versões (versão 1.8.0, 27 de outubro de 2026), consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o LemoLM.",
    "metaDescription": "Análise do LemoLM: laboratório de modelos no iPhone e no Mac, com dois modelos grátis e compra única para mais doze. Requisitos e privacidade.",
    "twitterDescription": "Análise do LemoLM: dois modelos baixáveis grátis, compra única para mais doze, gpt-oss-20b exige um Mac de 24 GB. O que a página diz sobre privacidade.",
    "audience": "Quem quer comparar modelos de linguagem pequenos em um iPhone, iPad ou Mac com Apple silicon e precisa saber o que é grátis, o que o desbloqueio acrescenta e o que o desenvolvedor diz sobre dados.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do LemoLM",
    "targetKeywords": [
      "análise lemolm",
      "lemolm app",
      "lemolm desbloqueio",
      "lemolm iphone",
      "app llm local iphone mac",
      "lemolm vs pocketpal"
    ],
    "leadAnswerBlock": "**O LemoLM (versão 1.8.0) é um app gratuito para iPhone, iPad e Mac que executa modelos de linguagem baixáveis no aparelho e mostra detalhes de desempenho de cada resposta.** **Segundo o texto da App Store, só dois modelos baixáveis são grátis; outros doze, incluindo o gpt-oss-20b, exigem um desbloqueio único.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O que é grátis no LemoLM e o que o desbloqueio acrescenta?",
        "answer": "O download é gratuito e inclui Qwen3 1.7B e SmolLM2 1.7B como modelos baixáveis, além do Apple Foundation Models em aparelhos compatíveis e de um Mock Engine para explorar a interface. Um desbloqueio único “Full Model Playground”, sem assinatura, acrescenta doze modelos, como Mistral 7B Instruct e OpenAI gpt-oss-20b, segundo o texto da App Store.",
        "bullets": [
          "Preço do desbloqueio na App Store dos EUA na última verificação: $3.99, pago uma vez.",
          "O gpt-oss-20b é indicado para Macs com Apple silicon e pelo menos 24 GB de memória unificada, segundo a página.",
          "Exige iOS 17.6 ou posterior no iPhone; o app tem menos de 10 MB e os modelos são baixados à parte.",
          "A página abria nas App Stores dos EUA, Alemanha, França, Espanha e Japão, mas não nas do Brasil e da Coreia."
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
        "label": "Antes de instalar o LemoLM",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o LemoLM?",
        "anchor": "what-is-lemolm"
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
            "text": "O LemoLM é um app para aparelhos Apple que baixa modelos de linguagem abertos, os executa no aparelho e mostra medições de tempo, memória e temperatura de cada resposta."
          },
          {
            "type": "plain-terms",
            "text": "Você instala pela App Store, baixa um modelo grátis como o Qwen3 1.7B e conversa; uma compra única acrescenta doze modelos, e o desenvolvedor diz que o app não coleta dados."
          }
        ],
        "items": [
          "Manutenção: a versão 1.8.0 saiu em 27 de outubro de 2026 segundo o histórico da App Store, então nenhum aviso de projeto parado se aplica.",
          "Custo: download gratuito; um desbloqueio único acrescenta doze modelos e nenhuma assinatura é listada.",
          "Plataformas: iPhone e iPad, e Macs com Apple silicon pela App Store como “projetado para iPad”; sem versão para Android ou Windows.",
          "Privacidade: o desenvolvedor diz que as conversas ficam no aparelho e que o app não coleta dados; os modelos são baixados de hospedagens de terceiros, como o Hugging Face.",
          "Disponibilidade: a página da App Store não foi encontrada em todos os países, inclusive no Brasil; confira a sua própria loja antes de contar com ela."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no site do desenvolvedor e na página da App Store, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o LemoLM."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o LemoLM",
        "content": [
          "**O LemoLM é grátis para baixar, mas só dois modelos baixáveis são gratuitos e a página não está disponível em todos os países, inclusive no Brasil; confira o que você recebe e onde funciona antes de contar com ele.**"
        ],
        "items": [
          "O que o título não destaca: o [texto da App Store](https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566) cita Qwen3, DeepSeek R1, Mistral e Phi-4 já na primeira linha, enquanto os modelos grátis são o Qwen3 1.7B e o SmolLM2 1.7B e os demais ficam atrás de um desbloqueio único.",
          "Limite conhecido: a página diz que o gpt-oss-20b é indicado para Macs com Apple silicon e pelo menos 24 GB de memória unificada, que o Apple Foundation Models exige um aparelho com Apple Intelligence e que modelos compactos podem alucinar, entender mal os comandos ou afirmar coisas incorretas.",
          "Cuidado: os arquivos de modelo são baixados de hospedagens de terceiros, como o Hugging Face, as licenças dos modelos variam e a página avisa que disponibilidade, arquivos e fontes podem mudar.",
          "Disponibilidade: a página abria nas lojas dos EUA, Alemanha, França, Espanha e Japão, mas não nas do Brasil, Coreia, China e Arábia Saudita na verificação, e a [página de suporte](https://lemocu.com) ainda mostrava notas da versão 1.7.0 enquanto a loja listava a 1.8.0.",
          "Alternativas: [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review), [Locally AI](/pt/power-local-llm/locally-ai-review) ou [Google AI Edge Gallery](/pt/power-local-llm/google-ai-edge-gallery-review). O que esta página acrescenta: a separação entre grátis e desbloqueio e a checagem de disponibilidade num só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o LemoLM."
      },
      "overview": {
        "id": "what-is-lemolm",
        "title": "O que é o LemoLM?",
        "content": [
          "**O LemoLM é, segundo o texto da App Store, um laboratório local-first para executar, testar e comparar modelos de linguagem em aparelhos Apple.** Você baixa um modelo, conversa com ele e o app mostra, para cada resposta, tempos de carregamento e geração, estimativas de tokens e velocidade, leituras de memória e estado térmico.",
          "A App Store indica como vendedor uma conta individual, e lemocu.com é o índice de apps do desenvolvedor. A política de privacidade, em vigor desde 13 de maio de 2026, não cita país, por isso a PromptQuorum não mostra bandeira de sede."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O LemoLM é instalado pela App Store; a página é gratuita com uma compra no app e nenhum outro download é oferecido.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "iPhone e iPad",
            "Como obter": "[App Store](https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566): grátis, compra no app"
          },
          {
            "Opção": "Mac",
            "Como obter": "Macs com Apple silicon, listado “projetado para iPad”"
          },
          {
            "Opção": "Android e Windows",
            "Como obter": "Nenhuma versão encontrada"
          },
          {
            "Opção": "Site do desenvolvedor",
            "Como obter": "[lemocu.com](https://lemocu.com)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "Nenhum repositório público encontrado"
          }
        ],
        "note": "Versão analisada: 1.8.0, lançada em 27 de outubro de 2026 segundo o histórico da [App Store](https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566) (primeiro lançamento em 14 de maio de 2026). A PromptQuorum não a instalou."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**O LemoLM precisa de iOS 17.6 ou posterior no iPhone ou iPad, ou macOS 14.6 ou posterior em um Mac com Apple silicon, e de espaço para cada modelo baixado.**"
        ],
        "columns": [
          "Item",
          "O que as fontes dizem"
        ],
        "rows": [
          {
            "Item": "iPhone e iPad",
            "O que as fontes dizem": "iOS ou iPadOS 17.6 ou posterior"
          },
          {
            "Item": "Mac",
            "O que as fontes dizem": "macOS 14.6 ou posterior, Apple silicon (M1 ou mais)"
          },
          {
            "Item": "Tamanho do app",
            "O que as fontes dizem": "Cerca de 9 MB; modelos são baixados à parte"
          },
          {
            "Item": "gpt-oss-20b",
            "O que as fontes dizem": "Mac com Apple silicon e pelo menos 24 GB de memória"
          },
          {
            "Item": "Apple Foundation Models",
            "O que as fontes dizem": "Aparelho compatível com Apple Intelligence"
          },
          {
            "Item": "Internet",
            "O que as fontes dizem": "Necessária para baixar um modelo"
          }
        ],
        "note": "Modelos maiores funcionam melhor em iPhones recentes da linha Pro, iPads com chip M e Macs com Apple silicon, segundo a página; o desempenho depende da memória do aparelho e do tamanho do modelo."
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "Preços",
        "content": [
          "**O app é grátis para baixar; uma compra no app, o desbloqueio Full Model Playground, custa $3.99 na App Store dos EUA e é paga uma vez.**"
        ],
        "columns": [
          "Plano",
          "Preço (App Store EUA)"
        ],
        "rows": [
          {
            "Plano": "Download gratuito",
            "Preço (App Store EUA)": "$0"
          },
          {
            "Plano": "Desbloqueio Full Model Playground",
            "Preço (App Store EUA)": "$3.99, compra única"
          }
        ],
        "note": "Os preços da página da App Store dos EUA em 25 de dezembro de 2026 estão em dólares; a página não abre na loja do Brasil, e a página informa que não há assinatura. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Cada item abaixo é uma declaração do desenvolvedor tirada do texto da App Store ou da página de suporte; nada foi testado.**"
        ],
        "items": [
          "**Performance Snapshot.** Tempos de carregamento e geração medidos, estimativas de tokens e velocidade, detalhes do aparelho, leituras de memória, estado térmico e contexto de bateria de cada resposta.",
          "**Load Diagnostics.** Mostra a memória do aparelho, o modo de execução e o estado do arquivo do modelo quando um modelo não carrega.",
          "**Controle da saída.** Predefinições Precise, Balanced e Creative, Temperature, Top-p, Top-k e Seed personalizados e esforço de raciocínio ajustável em modelos compatíveis.",
          "**Detalhes dos modelos e exportação.** Tamanho, runtime, quantização, licença e fonte por modelo, além de exportação em Markdown de uma conversa, de um snapshot ou de ambos.",
          "**Modelos de tradução.** O desbloqueio inclui o LFM2-350M ENJP-MT para inglês e japonês e o TinySwallow 1.5B, voltado ao japonês."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O texto da App Store diz que as conversas ficam armazenadas no aparelho, que os modelos locais compatíveis processam comandos e respostas no aparelho e que “LemoLM collects no data”.** Baixar um modelo exige acesso à internet e pode conectar a hospedagens de terceiros, como o Hugging Face.",
          "A política de privacidade do desenvolvedor, em vigor desde 13 de maio de 2026, e a página de suporte cobrem o app; nenhuma cita um país. O Apple Foundation Models, onde disponível, são os modelos no aparelho da Apple e seguem os termos da Apple."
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
          "**Curiosos com iPhone, iPad ou Mac recente** que querem comparar modelos pequenos e ver medições de tempo e memória por resposta.",
          "**Quem quer começar de graça** com um ou dois modelos e pagar uma vez depois, se precisar de mais.",
          "**Quem usa tradução japonês–inglês** e quer testar um modelo de tradução pequeno no aparelho."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Velocidade e qualidade.** As fontes não publicam benchmark e a PromptQuorum não fez nenhum; as medições que o app mostra não foram conferidas.",
          "**Declarações sobre uso offline e privacidade.** As declarações do desenvolvedor não foram testadas e nenhum tráfego foi inspecionado.",
          "**Licenças dos modelos.** A página diz que as licenças aparecem por modelo; a PromptQuorum não as revisou.",
          "**Código e auditorias.** Não foi encontrado repositório público nem auditoria de segurança independente.",
          "**Avaliações.** A loja mostra poucas avaliações para um resumo, então nenhuma opinião de usuários é resumida aqui."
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
            "Diferença principal": "App de código aberto que executa modelos baixáveis"
          },
          {
            "App": "[Locally AI](/pt/power-local-llm/locally-ai-review)",
            "Plataformas": "iPhone, Mac",
            "Preço / licença": "Grátis / código fechado",
            "Diferença principal": "Executa modelos em aparelhos Apple com MLX; sem fonte pública"
          },
          {
            "App": "[Google AI Edge Gallery](/pt/power-local-llm/google-ai-edge-gallery-review)",
            "Plataformas": "iPhone, Android, Mac",
            "Preço / licença": "Grátis / Apache 2.0",
            "Diferença principal": "App de código aberto do Google para testar modelos no aparelho"
          }
        ],
        "note": "Compare o preço, a licença e as plataformas atuais na página de cada app antes de escolher; nenhum desses apps foi testado contra o LemoLM."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O LemoLM funciona sem internet?",
            "a": "Segundo a página, os modelos baixados compatíveis podem funcionar sem conexão depois de instalados; é preciso conexão para baixar um modelo. A PromptQuorum não testou o uso offline."
          },
          {
            "q": "O desbloqueio inclui uma assinatura?",
            "a": "Não. A página descreve uma única compra, sem assinatura, que acrescenta doze modelos compatíveis."
          },
          {
            "q": "Por que não encontro o LemoLM na minha App Store?",
            "a": "Na verificação, a página abria nas lojas dos EUA, Alemanha, França, Espanha e Japão, mas não nas do Brasil e da Coreia; a disponibilidade pode mudar, então procure na sua própria loja."
          },
          {
            "q": "Onde peço ajuda?",
            "a": "O site do desenvolvedor lemocu.com tem uma página de suporte do LemoLM e a página da App Store leva ao desenvolvedor; a PromptQuorum não achou outro contato no texto lido."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O LemoLM é um laboratório para aparelhos Apple atualizado recentemente que mostra medições de tempo e memória por resposta, oferece dois modelos baixáveis grátis e diz não coletar dados. Em contrapartida, a maior parte do catálogo de modelos fica atrás de um desbloqueio único, o título cita modelos que exigem esse desbloqueio ou um Mac de 24 GB, a página não está disponível em todos os países (inclusive no Brasil), o vendedor é uma conta individual e nenhuma de suas declarações sobre velocidade, uso offline ou privacidade foi testada aqui. Serve para quem usa iPhone, iPad e Mac fora desses países, quer comparar modelos pequenos e pagar uma vez se precisar de mais; quem quer um app de código aberto deve olhar as alternativas acima."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do desenvolvedor (lemocu.com)](https://lemocu.com) — índice de apps, página de suporte do LemoLM e política de privacidade, lidos em 25 de dezembro de 2026.",
          "[LemoLM na App Store](https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566) — descrição, compra no app, histórico de versões e requisitos, lidos em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — um app de telefone de código aberto para modelos locais.",
          "[Análise do Locally AI](/pt/power-local-llm/locally-ai-review) — um app gratuito para aparelhos Apple que executa modelos com MLX.",
          "[Análise do Google AI Edge Gallery](/pt/power-local-llm/google-ai-edge-gallery-review) — o app de código aberto do Google para modelos no aparelho.",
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
    "title": "LemoLMレビュー：無料モデルは2つ、残り12モデルは買い切りで解放",
    "seoTitle": "LemoLM：無料モデルは2つ、12モデルは買い切りで解放",
    "intro": "LemoLMは、App Storeで個人の開発者アカウント名義で公開されているiPhone・iPad・Mac向けアプリで、ダウンロードした言語モデルを端末内で実行し、返答ごとに性能の詳細を表示します。このレビューは、[開発者のサイト](https://lemocu.com)、サポートページ、プライバシーポリシー、App Storeの掲載情報とバージョン履歴（バージョン1.8.0、2026年10月27日）を2026年12月25日に確認した内容に基づいており、PromptQuorumはLemoLMをインストールもテストもしていません。",
    "metaDescription": "LemoLMレビュー：iPhoneとMacで使える無料のモデル試用アプリ。無料モデルは2つで、残り12モデルは買い切りで解放されます。必要環境、プライバシー、代替アプリを整理します。",
    "twitterDescription": "LemoLMレビュー：無料のダウンロード可能モデルは2つ、残り12モデルは買い切り。gpt-oss-20bは24 GBのMacが前提。プライバシーについての記載を整理。",
    "audience": "iPhone、iPad、Apple siliconのMacで小型の言語モデルを比較したく、何が無料で、解放で何が増え、データについて開発元が何と述べているかを知りたい方。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LemoLMレビュー",
    "targetKeywords": [
      "lemolm レビュー",
      "lemolm アプリ",
      "lemolm 解放",
      "lemolm iphone",
      "ローカル llm アプリ iphone mac",
      "lemolm pocketpal 比較"
    ],
    "leadAnswerBlock": "**LemoLM（バージョン1.8.0）は、ダウンロードした言語モデルを端末内で実行し、返答ごとに性能の詳細を表示する、iPhone・iPad・Mac向けの無料アプリです。** **App Storeの説明によれば、無料のダウンロード可能モデルは2つだけで、gpt-oss-20bを含む残り12モデルは買い切りの解放が必要です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "LemoLMで無料なのは何で、解放で何が増えますか？",
        "answer": "ダウンロードは無料で、ダウンロード可能なモデルとしてQwen3 1.7BとSmolLM2 1.7Bが含まれ、対応端末ではApple Foundation Models、画面を試すためのMock Engineも使えます。サブスクリプションなしの買い切り「Full Model Playground」の解放で、App Storeの説明によればMistral 7B InstructやOpenAI gpt-oss-20bなど12モデルが加わります。",
        "bullets": [
          "最後に確認した日本のApp Storeでの解放の価格：¥600、1回払い。",
          "掲載情報によれば、gpt-oss-20bは統合メモリ24 GB以上のApple silicon Mac向けです。",
          "iPhoneではiOS 17.6以降が必要で、アプリ本体は10 MB未満、モデルは別途ダウンロードします。",
          "掲載は米国、ドイツ、フランス、スペイン、日本のApp Storeでは開きましたが、ブラジルと韓国では開きませんでした。"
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
        "label": "LemoLMをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "LemoLMとは",
        "anchor": "what-is-lemolm"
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
            "text": "LemoLMは、オープンな言語モデルをダウンロードして端末内で実行し、返答ごとに計測した時間・メモリ・温度の値を表示するAppleデバイス向けアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "App Storeからインストールし、Qwen3 1.7Bなどの無料モデルをダウンロードしてチャットします。買い切りで12モデルが加わり、開発元はアプリがデータを収集しないとしています。"
          }
        ],
        "items": [
          "メンテナンス：App Storeのバージョン履歴によれば、バージョン1.8.0は2026年10月27日に公開されたため、放置プロジェクトの警告は該当しません。",
          "費用：ダウンロードは無料。買い切りの解放で12モデルが加わり、サブスクリプションは掲載されていません。",
          "対応端末：iPhoneとiPad、そしてApple silicon MacはApp Store経由で「iPad向けに設計」として利用でき、AndroidとWindowsの版はありません。",
          "プライバシー：開発元は会話は端末内に残り、アプリはデータを収集しないとしています。モデルのダウンロード元はHugging Faceなどの第三者ホストです。",
          "提供地域：App Storeの掲載はすべての国で見つかったわけではないため、頼る前にお使いのストアで確認してください。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "このレビューは、2026年12月25日に読んだ開発者のサイトとApp Storeの掲載情報に基づきます。PromptQuorumはLemoLMをインストール・実行・計測していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "LemoLMをインストールする前に",
        "content": [
          "**LemoLMは無料でダウンロードできますが、無料のダウンロード可能モデルは2つだけで、掲載はすべての国で利用できるわけではありません。頼る前に、何が得られ、どこで使えるかを確認してください。**"
        ],
        "items": [
          "見出しが前面に出していないこと：[App Storeの説明](https://apps.apple.com/jp/app/lemolm-local-llm-ai-chat/id6768808566)は冒頭でQwen3、DeepSeek R1、Mistral、Phi-4を挙げていますが、無料なのはQwen3 1.7BとSmolLM2 1.7Bで、他は買い切りの解放の先にあります。",
          "既知の制限：掲載情報には、gpt-oss-20bは統合メモリ24 GB以上のApple silicon Mac向けであること、Apple Foundation ModelsにはApple Intelligence対応端末が必要なこと、小型モデルは幻覚を起こしたり指示を読み違えたり誤った内容を述べたりすることがあることが書かれています。",
          "注意点：モデルファイルはHugging Faceなどの第三者ホストからダウンロードされ、モデルごとにライセンスが異なります。掲載情報も、提供状況・ファイル・入手元は変わる場合があるとしています。",
          "提供地域：確認時、掲載は米国、ドイツ、フランス、スペイン、日本のストアでは開きましたが、ブラジル、韓国、中国、サウジアラビアのストアでは開きませんでした。また[サポートページ](https://lemocu.com)はストアが1.8.0としているのにバージョン1.7.0の内容のままでした。",
          "代替候補：[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)、[Locally AI](/ja/power-local-llm/locally-ai-review)、[Google AI Edge Gallery](/ja/power-local-llm/google-ai-edge-gallery-review)。このページが補うもの：無料と解放の違い、提供地域の確認を一か所にまとめています。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはLemoLMをインストールもテストもしていません。"
      },
      "overview": {
        "id": "what-is-lemolm",
        "title": "LemoLMとは",
        "content": [
          "**LemoLMは、App Storeの説明によれば、Appleデバイス上で言語モデルを実行・テスト・比較するためのローカルファーストの試用環境です。** モデルをダウンロードしてチャットすると、返答ごとに読み込み・生成の時間、トークン数と速度の推定、メモリの値、温度の状態が表示されます。",
          "App Storeでは販売元が個人アカウントと表示され、lemocu.comは開発者のアプリ一覧です。2026年5月13日施行のプライバシーポリシーには国名の記載がないため、PromptQuorumは本社所在国の旗を表示していません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**LemoLMはApp Storeからインストールします。掲載は無料でアプリ内課金が1つあり、他のダウンロード方法は提供されていません。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "iPhone・iPad",
            "入手方法": "[App Store](https://apps.apple.com/jp/app/lemolm-local-llm-ai-chat/id6768808566)：無料、アプリ内課金"
          },
          {
            "項目": "Mac",
            "入手方法": "Apple silicon Mac、「iPad向けに設計」と表示"
          },
          {
            "項目": "AndroidとWindows",
            "入手方法": "版は見つからず"
          },
          {
            "項目": "開発者のサイト",
            "入手方法": "[lemocu.com](https://lemocu.com)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "公開リポジトリは見つからず"
          }
        ],
        "note": "確認したバージョン：1.8.0。[App Store](https://apps.apple.com/jp/app/lemolm-local-llm-ai-chat/id6768808566)のバージョン履歴によれば2026年10月27日の公開で、初回公開は2026年5月14日です。PromptQuorumはインストールしていません。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "必要環境",
        "content": [
          "**LemoLMにはiPhone・iPadではiOS 17.6以降、Apple silicon MacではmacOS 14.6以降が必要で、ダウンロードするモデルごとに空き容量も必要です。**"
        ],
        "columns": [
          "項目",
          "情報源の記述"
        ],
        "rows": [
          {
            "項目": "iPhone・iPad",
            "情報源の記述": "iOSまたはiPadOS 17.6以降"
          },
          {
            "項目": "Mac",
            "情報源の記述": "macOS 14.6以降、Apple silicon（M1以降）"
          },
          {
            "項目": "アプリサイズ",
            "情報源の記述": "約9 MB。モデルは別途ダウンロード"
          },
          {
            "項目": "gpt-oss-20b",
            "情報源の記述": "メモリ24 GB以上のApple silicon Mac"
          },
          {
            "項目": "Apple Foundation Models",
            "情報源の記述": "Apple Intelligence対応端末"
          },
          {
            "項目": "インターネット",
            "情報源の記述": "モデルのダウンロード時に必要"
          }
        ],
        "note": "掲載情報によれば、大きなモデルは最近のPro級iPhone、Mシリーズ搭載iPad、Apple silicon Macで最も快適で、性能は端末のメモリとモデルのサイズに左右されます。"
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "料金",
        "content": [
          "**アプリは無料でダウンロードでき、アプリ内課金のFull Model Playgroundの解放は日本のApp Storeで¥600、1回払いです。**"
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
            "プラン": "Full Model Playgroundの解放",
            "価格（日本のApp Store）": "¥600、買い切り"
          }
        ],
        "note": "2026年12月25日時点の日本のApp Store掲載価格です。国によって異なり、掲載情報にはサブスクリプションはないと書かれています。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はすべてApp Storeの説明またはサポートページに書かれた開発元の主張で、いずれもテストしていません。**"
        ],
        "items": [
          "**Performance Snapshot。** 返答ごとに、計測した読み込み・生成の時間、トークン数と速度の推定、端末の詳細、メモリの値、温度の状態、バッテリーの状況を表示します。",
          "**Load Diagnostics。** モデルが読み込めないとき、端末のメモリ、実行モード、モデルファイルの状態を表示します。",
          "**出力の調整。** Precise、Balanced、Creativeのプリセット、Temperature・Top-p・Top-k・Seedの個別設定、対応モデルでの推論の強さの調整。",
          "**モデルの詳細とエクスポート。** モデルごとのサイズ、ランタイム、量子化、ライセンス、入手元と、会話・スナップショット・両方のMarkdownエクスポート。",
          "**翻訳モデル。** 解放には英日翻訳向けのLFM2-350M ENJP-MTと、日本語に特化したTinySwallow 1.5Bが含まれます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**App Storeの説明は、会話は端末に保存され、対応するローカルモデルはプロンプトと応答を端末内で処理し、「LemoLM collects no data」としています。** モデルのダウンロードにはインターネット接続が必要で、Hugging Faceなどの第三者ホストに接続する場合があります。",
          "開発元のプライバシーポリシー（2026年5月13日施行）とサポートページはアプリを対象としており、どちらも国名には触れていません。Apple Foundation Modelsは、利用できる場合にはAppleの端末内モデルで、Appleの規約に従います。"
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
          "**最近のiPhone、iPad、Macを持つ試行錯誤好きな方**で、小型モデルを比較し、返答ごとの時間とメモリの値を見たい方。",
          "**無料で始めたい方**で、1〜2モデルから試し、必要になれば後で一度だけ購入する方。",
          "**日英翻訳を使う方**で、小型の翻訳モデルを端末上で試したい方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**速度と品質。** 情報源はベンチマークを公開しておらず、PromptQuorumも計測していません。アプリが表示する値も検証していません。",
          "**オフラインとプライバシーの主張。** 開発元の記述はテストしておらず、通信も検査していません。",
          "**モデルのライセンス。** 掲載情報はモデルごとにライセンスを表示するとしていますが、PromptQuorumは確認していません。",
          "**ソースと監査。** 公開リポジトリも独立したセキュリティ監査も見つかりませんでした。",
          "**評価。** ストアには概要を出すだけの評価がないため、ユーザーの声はここでは要約していません。"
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
            "主な違い": "ダウンロードしたモデルを実行するオープンソースのスマホアプリ"
          },
          {
            "アプリ": "[Locally AI](/ja/power-local-llm/locally-ai-review)",
            "対応OS": "iPhone、Mac",
            "価格／ライセンス": "無料／クローズドソース",
            "主な違い": "MLXでAppleデバイス上でモデルを実行。ソースは非公開"
          },
          {
            "アプリ": "[Google AI Edge Gallery](/ja/power-local-llm/google-ai-edge-gallery-review)",
            "対応OS": "iPhone、Android、Mac",
            "価格／ライセンス": "無料／Apache 2.0",
            "主な違い": "端末内モデルを試せるGoogleのオープンソースアプリ"
          }
        ],
        "note": "選ぶ前に、各アプリのページで最新の価格・ライセンス・対応OSを確認してください。これらのアプリをLemoLMと比較テストしたわけではありません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "LemoLMはインターネットなしで動きますか？",
            "a": "掲載情報によれば、対応するダウンロード済みモデルはインストール後に接続なしで動作します。モデルのダウンロードには接続が必要です。PromptQuorumはオフライン動作を試していません。"
          },
          {
            "q": "解放にはサブスクリプションが含まれますか？",
            "a": "いいえ。掲載情報は、サブスクリプションなしの1回の購入で、対応する12モデルが加わると説明しています。"
          },
          {
            "q": "自分のApp StoreでLemoLMが見つからないのはなぜですか？",
            "a": "確認時、掲載は米国、ドイツ、フランス、スペイン、日本のストアでは開きましたが、ブラジルと韓国では開きませんでした。提供状況は変わる場合があるため、お使いのストアで検索してください。"
          },
          {
            "q": "サポートはどこで受けられますか？",
            "a": "開発者のサイトlemocu.comにLemoLMのサポートページがあり、App Storeの掲載から開発者に移れます。読んだ範囲でPromptQuorumが見つけた連絡先は他にありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "LemoLMは、返答ごとの時間とメモリの値を表示し、ダウンロード可能な無料モデルを2つ用意し、データを収集しないとするAppleデバイス向けの、最近更新された試用アプリです。一方で、モデルの大半は買い切りの解放の先にあり、見出しが挙げるモデルにはその解放か24 GBのMacが必要で、掲載はすべての国で利用できず、販売元は個人アカウントで、速度・オフライン動作・プライバシーに関する記述はここでは検証していません。小型モデルを比較し、必要になれば一度だけ支払うiPhone・iPad・Macユーザーに向きます。オープンソースのアプリが必要な方は、上の代替候補を見てください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[開発者のサイト（lemocu.com）](https://lemocu.com) — アプリ一覧、LemoLMのサポートページとプライバシーポリシー。2026年12月25日に確認。",
          "[App StoreのLemoLM](https://apps.apple.com/jp/app/lemolm-local-llm-ai-chat/id6768808566) — 説明、アプリ内課金、バージョン履歴、動作環境。2026年12月25日に確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — ローカルモデル向けのオープンソースのスマホアプリ。",
          "[Locally AIレビュー](/ja/power-local-llm/locally-ai-review) — MLXでモデルを動かす、Appleデバイス向けの無料アプリ。",
          "[Google AI Edge Galleryレビュー](/ja/power-local-llm/google-ai-edge-gallery-review) — 端末内モデルを試せるGoogleのオープンソースアプリ。",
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
    "title": "LemoLM 评测：两个免费模型，一次性解锁另外 12 个",
    "seoTitle": "LemoLM：两个免费模型，一次性解锁另外 12 个",
    "intro": "LemoLM 是一款面向 iPhone、iPad 和 Mac 的应用，在 App Store 上以个人开发者账号上架，可在设备上运行可下载的语言模型，并为每次回复显示性能细节。本评测基于[开发者网站](https://lemocu.com)、其支持页面和隐私政策，以及 App Store 的商店页面和版本历史（1.8.0 版，2026 年 10 月 27 日），查阅日期为 2026 年 12 月 25 日；PromptQuorum 没有安装或测试过 LemoLM。",
    "metaDescription": "LemoLM 评测：iPhone 和 Mac 上的免费模型试用应用，两个模型免费，另外十二个需一次性解锁。梳理运行要求、隐私说法和替代应用，并提示各国商店的上架差异。",
    "twitterDescription": "LemoLM 评测：两个可下载的免费模型，一次性解锁另外十二个，gpt-oss-20b 需要 24 GB 内存的 Mac。商店页面对隐私的说明。",
    "audience": "想在 iPhone、iPad 或 Apple 芯片 Mac 上比较小型语言模型，并想弄清哪些免费、解锁增加什么、开发方对数据怎么说的读者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LemoLM 评测",
    "targetKeywords": [
      "lemolm 评测",
      "lemolm 应用",
      "lemolm 解锁",
      "lemolm iphone",
      "iphone mac 本地 llm 应用",
      "lemolm 对比 pocketpal"
    ],
    "leadAnswerBlock": "**LemoLM（1.8.0 版）是一款免费的 iPhone、iPad 和 Mac 应用，在设备上运行可下载的语言模型，并为每次回复显示性能细节。** **据 App Store 的说明，免费的可下载模型只有两个；包括 gpt-oss-20b 在内的另外十二个需要一次性解锁。**",
    "quickAnswerTop": {
      "zh": {
        "question": "LemoLM 里什么是免费的，解锁又增加了什么？",
        "answer": "下载免费，包含 Qwen3 1.7B 和 SmolLM2 1.7B 两个可下载模型，另有支持设备上的 Apple Foundation Models 和用于体验界面的 Mock Engine。据 App Store 的说明，一次性的“Full Model Playground”解锁无需订阅，可再增加十二个模型，如 Mistral 7B Instruct 和 OpenAI gpt-oss-20b。",
        "bullets": [
          "最近一次查看的美国 App Store 解锁价格：$3.99，一次付清。",
          "据商店页面，gpt-oss-20b 面向统一内存至少 24 GB 的 Apple 芯片 Mac。",
          "iPhone 需要 iOS 17.6 或更高版本；应用本身不到 10 MB，模型另行下载。",
          "该页面在美国、德国、法国、西班牙和日本的 App Store 可以打开，但在巴西和韩国的打不开。"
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
        "label": "安装 LemoLM 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "LemoLM 是什么？",
        "anchor": "what-is-lemolm"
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
            "text": "LemoLM 是一款苹果设备应用，下载开放的语言模型并在设备上运行，为每次回复显示实测的耗时、内存和温度读数。"
          },
          {
            "type": "plain-terms",
            "text": "你从 App Store 安装，下载 Qwen3 1.7B 等免费模型后开始聊天；一次性购买可再增加十二个模型，开发方称应用不收集数据。"
          }
        ],
        "items": [
          "维护情况：据 App Store 版本历史，1.8.0 版发布于 2026 年 10 月 27 日，因此不适用“项目已停更”警告。",
          "费用：下载免费；一次性解锁增加十二个模型，未列出订阅。",
          "平台：iPhone 和 iPad，Apple 芯片 Mac 通过 App Store 以“为 iPad 设计”的方式使用；没有 Android 或 Windows 版本。",
          "隐私：开发方称对话留在设备上、应用不收集数据；模型下载自 Hugging Face 等第三方主机。",
          "上架地区：App Store 页面并非在所有国家都能找到，依赖它之前请先在你自己的商店里确认。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测基于 2026 年 12 月 25 日阅读的开发者网站和 App Store 页面。PromptQuorum 没有安装、运行或测量过 LemoLM。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 LemoLM 之前",
        "content": [
          "**LemoLM 可免费下载，但免费的可下载模型只有两个，且该页面并非在所有国家都能打开；依赖它之前，请先确认你能得到什么、在哪里可用。**"
        ],
        "items": [
          "标题没有突出的一点：[App Store 说明](https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566)第一行就列出 Qwen3、DeepSeek R1、Mistral 和 Phi-4，而免费的只有 Qwen3 1.7B 和 SmolLM2 1.7B，其余在一次性解锁之后。",
          "已知限制：商店页面称 gpt-oss-20b 面向统一内存至少 24 GB 的 Apple 芯片 Mac，Apple Foundation Models 需要支持 Apple Intelligence 的设备，并提醒小型模型可能出现幻觉、误解提示或给出错误内容。",
          "注意：模型文件从 Hugging Face 等第三方主机下载，各模型的许可不同，页面也提醒可用性、文件和来源可能变化。",
          "上架地区：查看时，该页面在美国、德国、法国、西班牙和日本的商店可以打开，在巴西、韩国、中国和沙特阿拉伯的商店打不开；另外[支持页面](https://lemocu.com)仍显示 1.7.0 版的说明，而商店已是 1.8.0 版。",
          "替代方案：[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)、[Locally AI](/zh/power-local-llm/locally-ai-review)、[Google AI Edge Gallery](/zh/power-local-llm/google-ai-edge-gallery-review)。本页补充的内容：把免费与解锁的区别、各地区可用性核对集中在一处。"
        ],
        "note": "查阅日期：2026 年 12 月 25 日；PromptQuorum 未安装或测试 LemoLM。"
      },
      "overview": {
        "id": "what-is-lemolm",
        "title": "LemoLM 是什么？",
        "content": [
          "**据其 App Store 说明，LemoLM 是一个本地优先的试验场，用于在苹果设备上运行、测试和比较语言模型。** 你下载模型并与之聊天，应用会为每次回复显示加载和生成耗时、词元与速度估算、内存读数和温度状态。",
          "App Store 把卖家标为个人账号，lemocu.com 是该开发者的应用索引。自 2026 年 5 月 13 日生效的隐私政策没有写明国家，因此 PromptQuorum 不显示总部国旗。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**LemoLM 通过 App Store 安装；商店页面免费并带一项应用内购买，没有其他下载渠道。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "iPhone 和 iPad",
            "获取方式": "[App Store](https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566)：免费，含应用内购买"
          },
          {
            "选项": "Mac",
            "获取方式": "Apple 芯片 Mac，标为“为 iPad 设计”"
          },
          {
            "选项": "Android 和 Windows",
            "获取方式": "未找到版本"
          },
          {
            "选项": "开发者网站",
            "获取方式": "[lemocu.com](https://lemocu.com)"
          },
          {
            "选项": "源代码",
            "获取方式": "未找到公开仓库"
          }
        ],
        "note": "评测版本：1.8.0，据 [App Store](https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566) 版本历史发布于 2026 年 10 月 27 日（首次发布为 2026 年 5 月 14 日）。PromptQuorum 没有安装。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "运行要求",
        "content": [
          "**LemoLM 在 iPhone 或 iPad 上需要 iOS 17.6 或更高版本，在 Apple 芯片 Mac 上需要 macOS 14.6 或更高版本，并为每个下载的模型留出空间。**"
        ],
        "columns": [
          "项目",
          "资料说明"
        ],
        "rows": [
          {
            "项目": "iPhone 和 iPad",
            "资料说明": "iOS 或 iPadOS 17.6 或更高"
          },
          {
            "项目": "Mac",
            "资料说明": "macOS 14.6 或更高，Apple 芯片（M1 或更新）"
          },
          {
            "项目": "应用大小",
            "资料说明": "约 9 MB；模型另行下载"
          },
          {
            "项目": "gpt-oss-20b",
            "资料说明": "内存至少 24 GB 的 Apple 芯片 Mac"
          },
          {
            "项目": "Apple Foundation Models",
            "资料说明": "支持 Apple Intelligence 的设备"
          },
          {
            "项目": "网络",
            "资料说明": "下载模型时需要"
          }
        ],
        "note": "据商店页面，较大的模型在近期的 Pro 级 iPhone、M 系列 iPad 和 Apple 芯片 Mac 上表现最佳；性能取决于设备内存和模型大小。"
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "价格",
        "content": [
          "**应用可免费下载；应用内购买“Full Model Playground”解锁在美国 App Store 为 $3.99，一次付清。**"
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
            "方案": "Full Model Playground 解锁",
            "美国 App Store 价格": "$3.99，一次性"
          }
        ],
        "note": "价格取自 2026 年 12 月 25 日的美国 App Store 页面；各国不同，页面称没有订阅。"
      },
      "features": {
        "id": "key-features",
        "title": "资料确认的功能",
        "content": [
          "**以下每一项都是开发方在 App Store 说明或支持页面中的说法，均未经测试。**"
        ],
        "items": [
          "**Performance Snapshot。** 为每次回复显示实测的加载和生成耗时、词元与速度估算、设备详情、内存读数、温度状态和电池情况。",
          "**Load Diagnostics。** 模型无法加载时显示设备内存、运行模式和模型文件状态。",
          "**输出控制。** Precise、Balanced、Creative 预设，自定义 Temperature、Top-p、Top-k 和 Seed，以及支持的模型上的推理强度调节。",
          "**模型详情与导出。** 每个模型的大小、运行时、量化、许可和来源，以及把对话、快照或两者导出为 Markdown。",
          "**翻译模型。** 解锁包含用于英日互译的 LFM2-350M ENJP-MT，以及侧重日语的 TinySwallow 1.5B。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**App Store 说明称对话保存在设备上，支持的本地模型在设备上处理提示和回复，并称“LemoLM collects no data”。** 下载模型需要联网，并可能连接 Hugging Face 等第三方主机。",
          "开发方的隐私政策（2026 年 5 月 13 日生效）和支持页面涵盖该应用，二者都没有写明国家。Apple Foundation Models 在可用时是苹果的设备端模型，适用苹果的条款。"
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
          "**拥有较新 iPhone、iPad 或 Mac 的爱折腾的用户**，想比较小型模型并查看每次回复的耗时和内存读数。",
          "**想免费起步的人**，先用一两个模型，需要更多时再一次性付费。",
          "**使用日英翻译的人**，想在设备上试用小型翻译模型。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**速度与质量。** 资料没有发布基准测试，PromptQuorum 也没有做过；应用显示的读数未经核对。",
          "**离线和隐私说法。** 开发方的说法未经测试，也没有检查流量。",
          "**模型许可。** 商店页面称许可按模型显示；PromptQuorum 没有逐一查看。",
          "**源码与审计。** 没有找到公开仓库或独立的安全审计。",
          "**评分。** 商店的评分数量不足以显示概览，因此这里不总结用户反馈。"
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
            "主要区别": "运行可下载模型的开源手机应用"
          },
          {
            "应用": "[Locally AI](/zh/power-local-llm/locally-ai-review)",
            "平台": "iPhone、Mac",
            "价格 / 许可": "免费 / 闭源",
            "主要区别": "用 MLX 在苹果设备上运行模型；源码不公开"
          },
          {
            "应用": "[Google AI Edge Gallery](/zh/power-local-llm/google-ai-edge-gallery-review)",
            "平台": "iPhone、Android、Mac",
            "价格 / 许可": "免费 / Apache 2.0",
            "主要区别": "谷歌用于体验设备端模型的开源应用"
          }
        ],
        "note": "选择前请在各应用自己的页面核对最新价格、许可和平台；这些应用均未与 LemoLM 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "LemoLM 不联网能用吗？",
            "a": "据商店页面，支持的已下载模型安装后可在无网络时运行；下载模型需要联网。PromptQuorum 没有测试离线使用。"
          },
          {
            "q": "解锁包含订阅吗？",
            "a": "不包含。商店页面描述的是一次性购买、无订阅，可增加十二个受支持的模型。"
          },
          {
            "q": "为什么我在自己的 App Store 里找不到 LemoLM？",
            "a": "查看时，该页面在美国、德国、法国、西班牙和日本的商店可以打开，在巴西和韩国的打不开；上架情况可能变化，请在你自己的商店里搜索。"
          },
          {
            "q": "在哪里获得帮助？",
            "a": "开发者网站 lemocu.com 有 LemoLM 的支持页面，App Store 页面也链接到开发者；在所读文本中 PromptQuorum 没有找到其他联系方式。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "LemoLM 是一款近期有更新的苹果设备试验应用，显示每次回复的耗时和内存读数，提供两个免费的可下载模型，并称不收集数据。不足之处在于，大部分模型目录在一次性解锁之后，标题里提到的模型需要该解锁或 24 GB 内存的 Mac，页面并非在所有国家都能打开，卖家是个人账号，且其速度、离线和隐私方面的说法在此均未测试。它适合想比较小型模型、需要更多时一次性付费的 iPhone、iPad 和 Mac 用户；需要开源应用的读者请看上面的替代方案。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[开发者网站（lemocu.com）](https://lemocu.com) — 应用索引、LemoLM 支持页面和隐私政策，阅读于 2026 年 12 月 25 日。",
          "[App Store 上的 LemoLM](https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566) — 说明、应用内购买、版本历史和运行要求，阅读于 2026 年 12 月 25 日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[PocketPal AI 评测](/zh/power-local-llm/pocketpal-ai-review) — 面向本地模型的开源手机应用。",
          "[Locally AI 评测](/zh/power-local-llm/locally-ai-review) — 用 MLX 运行模型的免费苹果设备应用。",
          "[Google AI Edge Gallery 评测](/zh/power-local-llm/google-ai-edge-gallery-review) — 谷歌用于设备端模型的开源应用。",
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
    "title": "مراجعة LemoLM: نموذجان مجانيان وفتح لاثني عشر آخرين بدفعة واحدة",
    "seoTitle": "LemoLM: نموذجان مجانيان وفتح 12 نموذجًا بدفعة واحدة",
    "intro": "LemoLM تطبيق لأجهزة iPhone وiPad وMac مدرج في App Store تحت حساب مطوّر فردي، يشغّل نماذج لغوية قابلة للتنزيل على الجهاز ويعرض تفاصيل الأداء لكل رد. تستند هذه المراجعة إلى [موقع المطوّر](https://lemocu.com) وصفحة الدعم وسياسة الخصوصية وإلى صفحة App Store وسجل الإصدارات (الإصدار 1.8.0، 27 أكتوبر 2026)، وقد اطّلعنا عليها في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت LemoLM أو اختباره.",
    "metaDescription": "مراجعة LemoLM: ملعب نماذج مجاني على iPhone وMac بنموذجين مجانيين وفتح اثني عشر آخرين بدفعة واحدة. المتطلبات والخصوصية والبدائل وتوفره حسب البلد.",
    "twitterDescription": "مراجعة LemoLM: نموذجان قابلان للتنزيل مجانًا وفتح اثني عشر آخرين بدفعة واحدة، وgpt-oss-20b يحتاج Mac بذاكرة 24 GB. ما تقوله الصفحة عن الخصوصية.",
    "audience": "من يريدون مقارنة نماذج لغوية صغيرة على iPhone أو iPad أو Mac بمعالج Apple ويحتاجون إلى معرفة ما هو مجاني وما يضيفه الفتح وماذا يقول المطوّر عن البيانات.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة LemoLM",
    "targetKeywords": [
      "مراجعة lemolm",
      "تطبيق lemolm",
      "lemolm فتح النماذج",
      "lemolm iphone",
      "تطبيق llm محلي iphone mac",
      "lemolm مقابل pocketpal"
    ],
    "leadAnswerBlock": "**LemoLM (الإصدار 1.8.0) تطبيق مجاني لأجهزة iPhone وiPad وMac يشغّل نماذج لغوية قابلة للتنزيل على الجهاز ويعرض تفاصيل الأداء لكل رد.** **بحسب نص App Store، نموذجان فقط من النماذج القابلة للتنزيل مجانيان؛ أما الاثنا عشر الأخرى ومنها gpt-oss-20b فتحتاج إلى فتح بدفعة واحدة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "ما المجاني في LemoLM وما الذي يضيفه الفتح؟",
        "answer": "التنزيل مجاني ويتضمن Qwen3 1.7B وSmolLM2 1.7B كنموذجين قابلين للتنزيل، إضافة إلى Apple Foundation Models على الأجهزة المدعومة وMock Engine لاستكشاف الواجهة. ويضيف فتح «Full Model Playground» بدفعة واحدة ودون اشتراك اثني عشر نموذجًا آخر مثل Mistral 7B Instruct وOpenAI gpt-oss-20b، بحسب نص App Store.",
        "bullets": [
          "سعر الفتح في App Store الأمريكي عند آخر فحص: $3.99 تُدفع مرة واحدة.",
          "بحسب الصفحة، gpt-oss-20b مخصص لأجهزة Mac بمعالج Apple وذاكرة موحدة لا تقل عن 24 GB.",
          "يتطلب iOS 17.6 أو أحدث على iPhone؛ وحجم التطبيق أقل من 10 MB وتُنزَّل النماذج منفصلة.",
          "فُتحت الصفحة في متاجر App Store في الولايات المتحدة وألمانيا وفرنسا وإسبانيا واليابان، لكنها لم تُفتح في متجري البرازيل وكوريا."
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
        "label": "قبل تثبيت LemoLM",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو LemoLM؟",
        "anchor": "what-is-lemolm"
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
            "text": "LemoLM تطبيق لأجهزة Apple ينزّل نماذج لغوية مفتوحة ويشغّلها على الجهاز ويعرض قياسات الزمن والذاكرة ودرجة الحرارة لكل رد."
          },
          {
            "type": "plain-terms",
            "text": "تثبّته من App Store وتنزّل نموذجًا مجانيًا مثل Qwen3 1.7B وتتحدث؛ ويضيف شراء واحد اثني عشر نموذجًا، ويقول المطوّر إن التطبيق لا يجمع بيانات."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 1.8.0 في 27 أكتوبر 2026 بحسب سجل إصدارات App Store، لذا لا ينطبق تحذير المشروع المهجور.",
          "التكلفة: التنزيل مجاني؛ ويضيف فتح واحد اثني عشر نموذجًا، ولا يُدرج أي اشتراك.",
          "المنصات: iPhone وiPad، وأجهزة Mac بمعالج Apple عبر App Store بوصفها «مصمم لـ iPad»؛ ولا توجد نسخة لـ Android أو Windows.",
          "الخصوصية: يقول المطوّر إن المحادثات تبقى على الجهاز وإن التطبيق لا يجمع بيانات؛ وتُنزَّل النماذج من مضيفين خارجيين مثل Hugging Face.",
          "التوفر: لم تُوجد صفحة App Store في كل البلدان، فتحقق من متجرك قبل الاعتماد عليها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى موقع المطوّر وصفحة App Store، اللذين قرأناهما في 25 ديسمبر 2026. لم تقم PromptQuorum بتثبيت LemoLM أو تشغيله أو قياس أدائه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت LemoLM",
        "content": [
          "**تنزيل LemoLM مجاني، لكن نموذجين فقط مجانيان والصفحة غير متاحة في كل البلدان؛ تحقق مما ستحصل عليه وأين يعمل قبل الاعتماد عليه.**"
        ],
        "items": [
          "ما لا يبرزه العنوان: يذكر [نص App Store](https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566) Qwen3 وDeepSeek R1 وMistral وPhi-4 في سطره الأول، بينما المجاني منها Qwen3 1.7B وSmolLM2 1.7B فقط وبقيتها خلف فتح بدفعة واحدة.",
          "قيد معروف: تقول الصفحة إن gpt-oss-20b مخصص لأجهزة Mac بمعالج Apple وذاكرة موحدة لا تقل عن 24 GB، وإن Apple Foundation Models تحتاج جهازًا يدعم Apple Intelligence، وإن النماذج الصغيرة قد تهلوس أو تسيء فهم الأوامر أو تذكر أشياء غير صحيحة.",
          "احذر: تُنزَّل ملفات النماذج من مضيفين خارجيين مثل Hugging Face، وتختلف تراخيص النماذج، وتنبّه الصفحة إلى أن التوفر والملفات والمصادر قد تتغير.",
          "التوفر: فُتحت الصفحة في متاجر الولايات المتحدة وألمانيا وفرنسا وإسبانيا واليابان، ولم تُفتح عند الفحص في متاجر البرازيل وكوريا والصين والسعودية؛ وما زالت [صفحة الدعم](https://lemocu.com) تعرض ملاحظات الإصدار 1.7.0 بينما يعرض المتجر 1.8.0.",
          "البدائل: [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) أو [Locally AI](/ar/power-local-llm/locally-ai-review) أو [Google AI Edge Gallery](/ar/power-local-llm/google-ai-edge-gallery-review). ما تضيفه هذه الصفحة: الفصل بين المجاني والفتح وفحص التوفر في مكان واحد."
        ],
        "note": "اطّلعنا عليها في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت LemoLM أو اختباره."
      },
      "overview": {
        "id": "what-is-lemolm",
        "title": "ما هو LemoLM؟",
        "content": [
          "**LemoLM، بحسب نص App Store، ملعب محلي أولًا لتشغيل النماذج اللغوية واختبارها ومقارنتها على أجهزة Apple.** تنزّل نموذجًا وتتحدث معه، ويعرض التطبيق لكل رد أزمنة التحميل والتوليد وتقديرات الرموز والسرعة وقراءات الذاكرة والحالة الحرارية.",
          "يذكر App Store أن البائع حساب فردي، وlemocu.com هو فهرس تطبيقات المطوّر. ولا تذكر سياسة الخصوصية السارية منذ 13 مايو 2026 أي بلد، لذلك لا تعرض PromptQuorum علم المقرّ الرئيسي."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**يُثبَّت LemoLM من App Store؛ والصفحة مجانية مع عملية شراء واحدة داخل التطبيق، ولا تُقدَّم طريقة تنزيل أخرى.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "iPhone وiPad",
            "طريقة الحصول": "[App Store](https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566): مجاني، شراء داخل التطبيق"
          },
          {
            "الخيار": "Mac",
            "طريقة الحصول": "أجهزة Mac بمعالج Apple، مدرج «مصمم لـ iPad»"
          },
          {
            "الخيار": "Android وWindows",
            "طريقة الحصول": "لم يُعثر على نسخة"
          },
          {
            "الخيار": "موقع المطوّر",
            "طريقة الحصول": "[lemocu.com](https://lemocu.com)"
          },
          {
            "الخيار": "الشفرة المصدرية",
            "طريقة الحصول": "لم يُعثر على مستودع عام"
          }
        ],
        "note": "الإصدار الذي راجعناه: 1.8.0، صدر في 27 أكتوبر 2026 بحسب سجل إصدارات [App Store](https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566) (أول إصدار في 14 مايو 2026). ولم تثبّته PromptQuorum."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**يحتاج LemoLM إلى iOS 17.6 أو أحدث على iPhone أو iPad، أو macOS 14.6 أو أحدث على Mac بمعالج Apple، ومساحة لكل نموذج تنزّله.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "iPhone وiPad",
            "ما تقوله المصادر": "iOS أو iPadOS 17.6 أو أحدث"
          },
          {
            "البند": "Mac",
            "ما تقوله المصادر": "macOS 14.6 أو أحدث، معالج Apple (M1 أو أحدث)"
          },
          {
            "البند": "حجم التطبيق",
            "ما تقوله المصادر": "نحو 9 MB؛ وتُنزَّل النماذج منفصلة"
          },
          {
            "البند": "gpt-oss-20b",
            "ما تقوله المصادر": "Mac بمعالج Apple وذاكرة 24 GB على الأقل"
          },
          {
            "البند": "Apple Foundation Models",
            "ما تقوله المصادر": "جهاز يدعم Apple Intelligence"
          },
          {
            "البند": "الإنترنت",
            "ما تقوله المصادر": "مطلوب لتنزيل نموذج"
          }
        ],
        "note": "بحسب الصفحة، تعمل النماذج الأكبر أفضل على أجهزة iPhone الحديثة من فئة Pro وiPad بمعالج M وأجهزة Mac بمعالج Apple؛ ويعتمد الأداء على ذاكرة الجهاز وحجم النموذج."
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "الأسعار",
        "content": [
          "**التطبيق مجاني للتنزيل؛ وعملية الشراء داخل التطبيق، أي فتح Full Model Playground، تكلّف $3.99 في App Store الأمريكي وتُدفع مرة واحدة.**"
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
            "الخطة": "فتح Full Model Playground",
            "سعر App Store الأمريكي": "$3.99 مرة واحدة"
          }
        ],
        "note": "الأسعار من صفحة App Store الأمريكي في 25 ديسمبر 2026؛ وتختلف حسب البلد، وتقول الصفحة إنه لا يوجد اشتراك."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**كل بند أدناه تصريح من المطوّر في نص App Store أو صفحة الدعم، ولم يُختبر أي منها.**"
        ],
        "items": [
          "**Performance Snapshot.** لكل رد: أزمنة التحميل والتوليد المقيسة وتقديرات الرموز والسرعة وتفاصيل الجهاز وقراءات الذاكرة والحالة الحرارية وسياق البطارية.",
          "**Load Diagnostics.** يعرض ذاكرة الجهاز ووضع التشغيل وحالة ملف النموذج عندما يتعذر تحميل نموذج.",
          "**التحكم في المخرجات.** إعدادات مسبقة Precise وBalanced وCreative، وقيم مخصصة لـ Temperature وTop-p وTop-k وSeed، وجهد استدلال قابل للضبط في النماذج المدعومة.",
          "**تفاصيل النماذج والتصدير.** الحجم ووقت التشغيل والتكميم والترخيص والمصدر لكل نموذج، وتصدير Markdown لمحادثة أو لقطة أو كليهما.",
          "**نماذج الترجمة.** يتضمن الفتح LFM2-350M ENJP-MT للترجمة بين الإنجليزية واليابانية وTinySwallow 1.5B الموجّه إلى اليابانية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يقول نص App Store إن المحادثات تُخزَّن على الجهاز، وإن النماذج المحلية المدعومة تعالج الأوامر والردود على الجهاز، وإن «LemoLM collects no data».** ويتطلب تنزيل نموذج اتصالًا بالإنترنت وقد يتصل بمضيفين خارجيين مثل Hugging Face.",
          "تغطي سياسة خصوصية المطوّر السارية منذ 13 مايو 2026 وصفحة الدعم التطبيق، ولا تذكر أي منهما بلدًا. أما Apple Foundation Models، حيث تتوفر، فهي نماذج Apple على الجهاز وتخضع لشروط Apple."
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
          "**الهواة الذين لديهم iPhone أو iPad أو Mac حديث** ويريدون مقارنة نماذج صغيرة ورؤية قراءات الزمن والذاكرة لكل رد.",
          "**من يريدون البدء مجانًا** بنموذج أو اثنين ثم الدفع مرة واحدة لاحقًا إذا احتاجوا المزيد.",
          "**مستخدمو الترجمة بين اليابانية والإنجليزية** الراغبون في تجربة نموذج ترجمة صغير على الجهاز."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**السرعة والجودة.** لا تنشر المصادر اختبارات أداء ولم تُجرِ PromptQuorum أيًا منها؛ ولم تُراجَع القراءات التي يعرضها التطبيق.",
          "**ادعاءات العمل دون اتصال والخصوصية.** لم تُختبر تصريحات المطوّر ولم تُفحص حركة الشبكة.",
          "**تراخيص النماذج.** تقول الصفحة إن التراخيص تُعرض لكل نموذج؛ ولم تراجعها PromptQuorum.",
          "**الشفرة والتدقيق.** لم نجد مستودعًا عامًا ولا تدقيقًا أمنيًا مستقلًا.",
          "**التقييمات.** عدد التقييمات في المتجر لا يكفي لعرض ملخص، لذا لا نلخّص هنا آراء المستخدمين."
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
            "الفرق الرئيسي": "تطبيق هاتف مفتوح المصدر يشغّل نماذج قابلة للتنزيل"
          },
          {
            "التطبيق": "[Locally AI](/ar/power-local-llm/locally-ai-review)",
            "المنصات": "iPhone وMac",
            "السعر / الترخيص": "مجاني / مغلق المصدر",
            "الفرق الرئيسي": "يشغّل النماذج على أجهزة Apple بتقنية MLX؛ دون مصدر عام"
          },
          {
            "التطبيق": "[Google AI Edge Gallery](/ar/power-local-llm/google-ai-edge-gallery-review)",
            "المنصات": "iPhone وAndroid وMac",
            "السعر / الترخيص": "مجاني / Apache 2.0",
            "الفرق الرئيسي": "تطبيق Google مفتوح المصدر لتجربة النماذج على الجهاز"
          }
        ],
        "note": "قارن السعر والترخيص والمنصات الحالية في صفحة كل تطبيق قبل الاختيار؛ ولم يُختبر أي من هذه التطبيقات مقابل LemoLM."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل LemoLM دون إنترنت؟",
            "a": "بحسب الصفحة، يمكن للنماذج المنزّلة المدعومة أن تعمل دون اتصال بعد التثبيت؛ ويلزم الاتصال لتنزيل نموذج. ولم تختبر PromptQuorum الاستخدام دون اتصال."
          },
          {
            "q": "هل يتضمن الفتح اشتراكًا؟",
            "a": "لا. تصف الصفحة عملية شراء واحدة دون اشتراك تضيف اثني عشر نموذجًا مدعومًا."
          },
          {
            "q": "لماذا لا أجد LemoLM في متجر App Store الخاص بي؟",
            "a": "عند الفحص فُتحت الصفحة في متاجر الولايات المتحدة وألمانيا وفرنسا وإسبانيا واليابان، ولم تُفتح في متجري البرازيل وكوريا؛ وقد يتغير التوفر، فابحث في متجرك."
          },
          {
            "q": "أين أجد المساعدة؟",
            "a": "لموقع المطوّر lemocu.com صفحة دعم لـ LemoLM، وتربط صفحة App Store بالمطوّر؛ ولم تجد PromptQuorum جهة اتصال أخرى في النص المقروء."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "LemoLM ملعب حُدّث مؤخرًا لأجهزة Apple يعرض قراءات الزمن والذاكرة لكل رد ويقدّم نموذجين قابلين للتنزيل مجانًا ويقول إنه لا يجمع بيانات. في المقابل، معظم كتالوج النماذج خلف فتح بدفعة واحدة، وعنوانه يذكر نماذج تحتاج هذا الفتح أو Mac بذاكرة 24 GB، والصفحة غير متاحة في كل البلدان، والبائع حساب فردي، ولم تُختبر هنا أي من تصريحاته عن السرعة أو العمل دون اتصال أو الخصوصية. يناسب مستخدمي iPhone وiPad وMac الذين يريدون مقارنة نماذج صغيرة والدفع مرة واحدة إذا احتاجوا المزيد؛ ومن يحتاج تطبيقًا مفتوح المصدر فليطّلع على البدائل أعلاه."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع المطوّر (lemocu.com)](https://lemocu.com) — فهرس التطبيقات وصفحة دعم LemoLM وسياسة الخصوصية، اطّلعنا عليها في 25 ديسمبر 2026.",
          "[LemoLM في App Store](https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566) — الوصف والشراء داخل التطبيق وسجل الإصدارات والمتطلبات، اطّلعنا عليها في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — تطبيق هاتف مفتوح المصدر للنماذج المحلية.",
          "[مراجعة Locally AI](/ar/power-local-llm/locally-ai-review) — تطبيق مجاني لأجهزة Apple يشغّل النماذج بتقنية MLX.",
          "[مراجعة Google AI Edge Gallery](/ar/power-local-llm/google-ai-edge-gallery-review) — تطبيق Google مفتوح المصدر للنماذج على الجهاز.",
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
    "title": "LemoLM 리뷰: 무료 모델 2개, 나머지 12개는 한 번 결제로 해제",
    "seoTitle": "LemoLM: 무료 모델 2개, 12개는 한 번 결제로 해제",
    "intro": "LemoLM은 App Store에 개인 개발자 계정으로 올라 있는 iPhone·iPad·Mac용 앱으로, 내려받은 언어 모델을 기기 안에서 실행하고 답변마다 성능 정보를 보여 줍니다. 이 리뷰는 [개발자 사이트](https://lemocu.com), 지원 페이지와 개인정보 처리방침, App Store 등록 정보와 버전 기록(버전 1.8.0, 2026년 10월 27일)을 2026년 12월 25일에 확인한 내용에 근거하며, PromptQuorum은 LemoLM을 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "LemoLM 리뷰: iPhone과 Mac에서 쓰는 무료 모델 체험 앱으로 무료 모델은 2개, 나머지 12개는 한 번 결제로 해제됩니다. 요구 사항, 개인정보, 대안, 국가별 제공 여부 정리.",
    "twitterDescription": "LemoLM 리뷰: 내려받을 수 있는 무료 모델은 2개, 나머지 12개는 한 번 결제. gpt-oss-20b는 24 GB Mac이 전제. 개인정보에 대한 등록 정보 내용을 정리.",
    "audience": "iPhone, iPad, Apple silicon Mac에서 작은 언어 모델을 비교하고 싶고, 무엇이 무료이며 해제로 무엇이 늘고 데이터에 대해 개발사가 무엇이라 하는지 알고 싶은 분.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LemoLM 리뷰",
    "targetKeywords": [
      "lemolm 리뷰",
      "lemolm 앱",
      "lemolm 해제",
      "lemolm iphone",
      "로컬 llm 앱 iphone mac",
      "lemolm pocketpal 비교"
    ],
    "leadAnswerBlock": "**LemoLM(버전 1.8.0)은 내려받은 언어 모델을 기기 안에서 실행하고 답변마다 성능 정보를 보여 주는 무료 iPhone·iPad·Mac 앱입니다.** **App Store 설명에 따르면 내려받을 수 있는 무료 모델은 2개뿐이며, gpt-oss-20b를 포함한 나머지 12개는 한 번 결제로 해제해야 합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "LemoLM에서 무엇이 무료이며 해제하면 무엇이 늘어납니까?",
        "answer": "다운로드는 무료이며 내려받을 수 있는 모델로 Qwen3 1.7B와 SmolLM2 1.7B가 포함되고, 지원 기기에서는 Apple Foundation Models, 화면을 살펴보는 Mock Engine도 쓸 수 있습니다. 구독 없는 한 번 결제 「Full Model Playground」 해제로 App Store 설명에 따르면 Mistral 7B Instruct, OpenAI gpt-oss-20b 등 12개 모델이 추가됩니다.",
        "bullets": [
          "마지막으로 확인한 미국 App Store의 해제 가격: $3.99, 한 번 결제.",
          "등록 정보에 따르면 gpt-oss-20b는 통합 메모리 24 GB 이상의 Apple silicon Mac용입니다.",
          "iPhone에서는 iOS 17.6 이상이 필요하며 앱 자체는 10 MB 미만이고 모델은 따로 내려받습니다.",
          "등록 페이지는 미국, 독일, 프랑스, 스페인, 일본 App Store에서는 열렸지만 브라질과 한국에서는 열리지 않았습니다."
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
        "label": "LemoLM을 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "LemoLM이란 무엇인가",
        "anchor": "what-is-lemolm"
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
            "text": "LemoLM은 오픈 언어 모델을 내려받아 기기 안에서 실행하고, 답변마다 측정한 시간·메모리·온도 값을 보여 주는 Apple 기기용 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "App Store에서 설치하고 Qwen3 1.7B 같은 무료 모델을 내려받아 채팅합니다. 한 번 결제로 12개 모델이 추가되며, 개발사는 앱이 데이터를 수집하지 않는다고 합니다."
          }
        ],
        "items": [
          "유지보수: App Store 버전 기록에 따르면 버전 1.8.0은 2026년 10월 27일에 나왔으므로 방치 프로젝트 경고는 해당되지 않습니다.",
          "비용: 다운로드는 무료이며, 한 번 결제하는 해제로 12개 모델이 추가되고 구독은 나와 있지 않습니다.",
          "플랫폼: iPhone과 iPad, 그리고 Apple silicon Mac은 App Store에서 「iPad용으로 설계됨」으로 쓸 수 있으며 Android나 Windows 버전은 없습니다.",
          "개인정보: 개발사는 대화가 기기에 남고 앱이 데이터를 수집하지 않는다고 하며, 모델은 Hugging Face 같은 외부 호스트에서 내려받습니다.",
          "제공 국가: App Store 등록 페이지가 모든 나라에서 확인되지는 않았습니다. 한국에서도 열리지 않았으니 의존하기 전에 본인의 스토어에서 확인하십시오."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 25일에 읽은 개발자 사이트와 App Store 등록 정보에 근거합니다. PromptQuorum은 LemoLM을 설치·실행·측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "LemoLM을 설치하기 전에",
        "content": [
          "**LemoLM은 무료로 내려받을 수 있지만 무료로 내려받는 모델은 2개뿐이며, 등록 페이지가 한국을 포함한 모든 나라에서 열리는 것은 아닙니다. 의존하기 전에 무엇을 얻고 어디서 쓸 수 있는지 확인하십시오.**"
        ],
        "items": [
          "헤드라인이 앞세우지 않는 점: [App Store 설명](https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566)은 첫 줄에 Qwen3, DeepSeek R1, Mistral, Phi-4를 나열하지만 무료는 Qwen3 1.7B와 SmolLM2 1.7B뿐이고 나머지는 한 번 결제 해제 뒤에 있습니다.",
          "알려진 제한: 등록 정보에는 gpt-oss-20b가 통합 메모리 24 GB 이상의 Apple silicon Mac용이고, Apple Foundation Models에는 Apple Intelligence를 지원하는 기기가 필요하며, 작은 모델은 환각을 일으키거나 지시를 잘못 이해하거나 틀린 내용을 말할 수 있다고 적혀 있습니다.",
          "주의: 모델 파일은 Hugging Face 같은 외부 호스트에서 내려받고, 모델마다 라이선스가 다르며, 등록 정보도 제공 여부·파일·출처가 바뀔 수 있다고 밝힙니다.",
          "제공 국가: 확인 당시 등록 페이지는 미국, 독일, 프랑스, 스페인, 일본 스토어에서는 열렸지만 브라질, 한국, 중국, 사우디아라비아 스토어에서는 열리지 않았습니다. 또한 [지원 페이지](https://lemocu.com)는 스토어가 1.8.0인데도 버전 1.7.0 내용 그대로였습니다.",
          "대안: [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review), [Locally AI](/ko/power-local-llm/locally-ai-review), [Google AI Edge Gallery](/ko/power-local-llm/google-ai-edge-gallery-review). 이 페이지가 더하는 것: 무료와 해제의 구분, 국가별 제공 확인을 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 LemoLM을 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-lemolm",
        "title": "LemoLM이란 무엇인가",
        "content": [
          "**LemoLM은 App Store 설명에 따르면 Apple 기기에서 언어 모델을 실행하고 테스트하고 비교하는 로컬 우선 실험 환경입니다.** 모델을 내려받아 채팅하면 앱이 답변마다 로딩·생성 시간, 토큰과 속도 추정치, 메모리 값, 온도 상태를 보여 줍니다.",
          "App Store는 판매자를 개인 계정으로 표시하며 lemocu.com은 개발자의 앱 목록입니다. 2026년 5월 13일 시행된 개인정보 처리방침에는 국가가 나오지 않아 PromptQuorum은 본사 국기를 표시하지 않습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**LemoLM은 App Store에서 설치하며, 등록 정보는 앱 내 구매가 하나 있는 무료이고 다른 내려받기 방법은 제공되지 않습니다.**"
        ],
        "columns": [
          "항목",
          "입수 방법"
        ],
        "rows": [
          {
            "항목": "iPhone·iPad",
            "입수 방법": "[App Store](https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566): 무료, 앱 내 구매"
          },
          {
            "항목": "Mac",
            "입수 방법": "Apple silicon Mac, 「iPad용으로 설계됨」 표시"
          },
          {
            "항목": "Android·Windows",
            "입수 방법": "버전을 찾지 못함"
          },
          {
            "항목": "개발자 사이트",
            "입수 방법": "[lemocu.com](https://lemocu.com)"
          },
          {
            "항목": "소스 코드",
            "입수 방법": "공개 저장소를 찾지 못함"
          }
        ],
        "note": "확인한 버전: 1.8.0. [App Store](https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566) 버전 기록에 따르면 2026년 10월 27일에 나왔으며 첫 출시는 2026년 5월 14일입니다. PromptQuorum은 설치하지 않았습니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**LemoLM에는 iPhone·iPad에서 iOS 17.6 이상, Apple silicon Mac에서 macOS 14.6 이상이 필요하며 내려받는 모델마다 저장 공간이 필요합니다.**"
        ],
        "columns": [
          "항목",
          "자료의 설명"
        ],
        "rows": [
          {
            "항목": "iPhone·iPad",
            "자료의 설명": "iOS 또는 iPadOS 17.6 이상"
          },
          {
            "항목": "Mac",
            "자료의 설명": "macOS 14.6 이상, Apple silicon(M1 이상)"
          },
          {
            "항목": "앱 크기",
            "자료의 설명": "약 9 MB, 모델은 따로 내려받음"
          },
          {
            "항목": "gpt-oss-20b",
            "자료의 설명": "메모리 24 GB 이상의 Apple silicon Mac"
          },
          {
            "항목": "Apple Foundation Models",
            "자료의 설명": "Apple Intelligence 지원 기기"
          },
          {
            "항목": "인터넷",
            "자료의 설명": "모델을 내려받을 때 필요"
          }
        ],
        "note": "등록 정보에 따르면 큰 모델은 최근 Pro급 iPhone, M 시리즈 iPad, Apple silicon Mac에서 가장 잘 돌아가며 성능은 기기 메모리와 모델 크기에 좌우됩니다."
      },
      "pricing": {
        "id": "pricing",
        "itemHeadings": true,
        "title": "가격",
        "content": [
          "**앱은 무료로 내려받을 수 있으며, 앱 내 구매인 Full Model Playground 해제는 미국 App Store에서 $3.99이고 한 번만 결제합니다.**"
        ],
        "columns": [
          "플랜",
          "가격(미국 App Store)"
        ],
        "rows": [
          {
            "플랜": "무료 다운로드",
            "가격(미국 App Store)": "$0"
          },
          {
            "플랜": "Full Model Playground 해제",
            "가격(미국 App Store)": "$3.99, 한 번 결제"
          }
        ],
        "note": "가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. 2026년 12월 25일 미국 App Store 등록 정보 기준이고, 등록 정보에는 구독이 없다고 되어 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료로 확인된 기능",
        "content": [
          "**아래 항목은 모두 App Store 설명이나 지원 페이지에 나온 개발사의 주장이며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**Performance Snapshot.** 답변마다 측정한 로딩·생성 시간, 토큰과 속도 추정치, 기기 정보, 메모리 값, 온도 상태, 배터리 상황을 보여 줍니다.",
          "**Load Diagnostics.** 모델이 로드되지 않을 때 기기 메모리, 실행 모드, 모델 파일 상태를 보여 줍니다.",
          "**출력 조절.** Precise, Balanced, Creative 프리셋, Temperature·Top-p·Top-k·Seed 개별 설정, 지원 모델에서의 추론 강도 조절.",
          "**모델 정보와 내보내기.** 모델별 크기, 런타임, 양자화, 라이선스, 출처와 대화·스냅샷·둘 다의 Markdown 내보내기.",
          "**번역 모델.** 해제에는 영어–일본어 번역용 LFM2-350M ENJP-MT와 일본어에 특화된 TinySwallow 1.5B가 포함됩니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**App Store 설명은 대화가 기기에 저장되고, 지원되는 로컬 모델이 프롬프트와 응답을 기기 안에서 처리하며, 「LemoLM collects no data」라고 밝힙니다.** 모델을 내려받으려면 인터넷 접속이 필요하고 Hugging Face 같은 외부 호스트에 연결될 수 있습니다.",
          "개발사의 개인정보 처리방침(2026년 5월 13일 시행)과 지원 페이지는 앱을 다루며 어느 쪽도 국가를 밝히지 않습니다. Apple Foundation Models는 이용 가능한 경우 Apple의 기기 내 모델이며 Apple의 약관을 따릅니다."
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
          "**최근 iPhone, iPad, Mac을 가진 실험을 즐기는 분**으로, 작은 모델을 비교하고 답변마다 시간과 메모리 값을 보고 싶은 분.",
          "**무료로 시작하려는 분**으로, 모델 한두 개로 시작해 더 필요하면 나중에 한 번 결제하는 분.",
          "**일본어–영어 번역을 쓰는 분**으로, 작은 번역 모델을 기기에서 시험해 보려는 분."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 내용",
        "items": [
          "**속도와 품질.** 자료는 벤치마크를 공개하지 않으며 PromptQuorum도 측정하지 않았습니다. 앱이 보여 주는 값도 검증하지 않았습니다.",
          "**오프라인·개인정보 주장.** 개발사의 설명은 테스트하지 않았고 트래픽도 검사하지 않았습니다.",
          "**모델 라이선스.** 등록 정보는 모델별로 라이선스를 보여 준다고 하지만 PromptQuorum은 확인하지 않았습니다.",
          "**소스와 감사.** 공개 저장소도 독립적인 보안 감사도 찾지 못했습니다.",
          "**평점.** 스토어에 개요를 보여 줄 만큼의 평점이 없어 사용자 의견은 여기서 요약하지 않았습니다."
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
            "핵심 차이": "내려받은 모델을 실행하는 오픈소스 휴대폰 앱"
          },
          {
            "앱": "[Locally AI](/ko/power-local-llm/locally-ai-review)",
            "플랫폼": "iPhone, Mac",
            "가격 / 라이선스": "무료 / 비공개 소스",
            "핵심 차이": "MLX로 Apple 기기에서 모델 실행, 소스는 비공개"
          },
          {
            "앱": "[Google AI Edge Gallery](/ko/power-local-llm/google-ai-edge-gallery-review)",
            "플랫폼": "iPhone, Android, Mac",
            "가격 / 라이선스": "무료 / Apache 2.0",
            "핵심 차이": "기기 내 모델을 체험하는 Google의 오픈소스 앱"
          }
        ],
        "note": "고르기 전에 각 앱의 페이지에서 최신 가격·라이선스·플랫폼을 확인하십시오. 이 앱들을 LemoLM과 비교 테스트한 것은 아닙니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "LemoLM은 인터넷 없이 작동합니까?",
            "a": "등록 정보에 따르면 지원되는 내려받은 모델은 설치 후 연결 없이 실행할 수 있으며, 모델을 내려받을 때는 연결이 필요합니다. PromptQuorum은 오프라인 사용을 테스트하지 않았습니다."
          },
          {
            "q": "해제에 구독이 포함됩니까?",
            "a": "아니요. 등록 정보는 구독 없이 한 번 결제하면 지원되는 12개 모델이 추가된다고 설명합니다."
          },
          {
            "q": "내 App Store에서 LemoLM이 보이지 않는 이유는 무엇입니까?",
            "a": "확인 당시 등록 페이지는 미국, 독일, 프랑스, 스페인, 일본 스토어에서는 열렸지만 브라질과 한국에서는 열리지 않았습니다. 제공 여부는 바뀔 수 있으니 본인의 스토어에서 검색해 보십시오."
          },
          {
            "q": "도움은 어디서 받습니까?",
            "a": "개발자 사이트 lemocu.com에 LemoLM 지원 페이지가 있고 App Store 등록 정보에서 개발자로 이동할 수 있습니다. 읽은 범위에서 PromptQuorum이 찾은 다른 연락처는 없습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "LemoLM은 답변마다 시간과 메모리 값을 보여 주고, 내려받는 무료 모델 2개를 제공하며, 데이터를 수집하지 않는다고 하는 최근 업데이트된 Apple 기기용 실험 앱입니다. 반면 모델 목록의 대부분은 한 번 결제 해제 뒤에 있고, 헤드라인이 나열한 모델에는 그 해제나 24 GB Mac이 필요하며, 등록 페이지는 한국을 포함한 모든 나라에서 열리지 않고, 판매자는 개인 계정이며, 속도·오프라인·개인정보에 관한 설명은 여기서 시험하지 않았습니다. 작은 모델을 비교하고 더 필요하면 한 번 결제하려는 iPhone·iPad·Mac 사용자에게 맞으며, 한국 스토어 이용자는 먼저 제공 여부를 확인해야 합니다. 오픈소스 앱이 필요하다면 위의 대안을 보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[개발자 사이트(lemocu.com)](https://lemocu.com) — 앱 목록, LemoLM 지원 페이지와 개인정보 처리방침. 2026년 12월 25일 확인.",
          "[App Store의 LemoLM](https://apps.apple.com/us/app/lemolm-local-llm-ai-chat/id6768808566) — 설명, 앱 내 구매, 버전 기록, 요구 사항. 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — 로컬 모델을 위한 오픈소스 휴대폰 앱.",
          "[Locally AI 리뷰](/ko/power-local-llm/locally-ai-review) — MLX로 모델을 실행하는 무료 Apple 기기 앱.",
          "[Google AI Edge Gallery 리뷰](/ko/power-local-llm/google-ai-edge-gallery-review) — 기기 내 모델을 위한 Google의 오픈소스 앱.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구의 전체 카탈로그."
        ]
      }
    }
  },
}
