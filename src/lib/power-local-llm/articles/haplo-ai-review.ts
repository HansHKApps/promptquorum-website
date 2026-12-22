// Haplo AI Review: Offline Chat and Image App for iPhone and Mac
// Slug: haplo-ai-review
// Companion to: pocketpal-ai-review, private-mind-review, lm-mini-review, frankly-ai-review, llm-hub-review, best-local-llm-apps-iphone-2026
// Sources: App Store listing id6746702574 (US HTML incl. version history, ratings and in-app purchases; DE/ES/JP/KR/BR storefronts for prices and ratings),
// Apple iTunes lookup API, haploapp.com (product page, privacy policy effective 2026-11-15, help, about, open-source) and the maker's two blog
// guides (run-ai-offline-on-iphone, run-llm-locally-on-mac, both updated 2026-10-31) — read 2026-12-22. No hands-on use. Owner request, not a maker comment: no founder block.
// Last upstream update 2026-11-08 (v2.9) => no stale warning. Prices are per-storefront App Store prices, never converted; FR storefront does not list the app.
// Generated from per-locale data following docs/geo-translation.md (geo-translation: APPLIED).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-24",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Mobile & Edge LLMs",
    "heroImage": "/images/haplo-ai-review-hero-en.webp",
    "title": "Haplo AI Review: Offline Chat and Image App for iPhone and Mac",
    "seoTitle": "Haplo AI Review: Offline AI Chat for iPhone and Mac",
    "intro": "Haplo AI is an app for iPhone, iPad and Mac from Haplo, LLC, which describes itself as an independent software company founded in 2021. According to its App Store listing and its maker, you download open language models and run chat, image input and image generation on the device, without an account. This review reflects the store listing, the maker's website, its privacy policy and two guides on its blog, as read on 22 December 2026.",
    "metaDescription": "Haplo AI review: iPhone, iPad and Mac app that downloads open models and runs chat and images on the device. Price, privacy and what is unverified.",
    "twitterDescription": "Haplo AI review: a closed-source iPhone and Mac app that runs open models on the device. What the listing, the maker and its privacy policy say, and where the sources disagree.",
    "audience": "iPhone and Mac owners who want to know whether Haplo AI really runs on the device, what it costs and which privacy claims the sources support.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Haplo AI review",
    "targetKeywords": [
      "haplo ai app review",
      "haplo ai iphone",
      "offline ai iphone",
      "private ai chat mac",
      "on-device llm ios",
      "run llm offline iphone",
      "haplo ai vs pocketpal"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac"
    ],
    "leadAnswerBlock": "**Haplo AI is a closed-source iPhone, iPad and Mac app that, according to its maker, runs open models for chat and images on the device without an account.** **Check the price first: the listing shows Premium in-app purchases, while the maker says there is no subscription.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Haplo AI run on my device?",
        "answer": "According to its maker, yes: after a one-time model download from Hugging Face, chats and generated images stay on the iPhone or Mac. PromptQuorum did not test the app, and its web search, maps and browser tools do send data out when they run.",
        "bullets": [
          "On the [App Store](https://apps.apple.com/us/app/id6746702574), version 2.9 of 8 November 2026, for iOS or iPadOS 17.0 or later and macOS 15.0 or later with an Apple M1 chip or newer.",
          "Premium: the store listing shows two Premium in-app purchases and does not say what they unlock; see Pricing.",
          "No Haplo server receives your prompts, according to the maker's privacy policy."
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
        "label": "What Is Haplo AI?",
        "anchor": "what-is-haplo-ai"
      },
      {
        "label": "Where Your Chats Run",
        "anchor": "where-it-runs"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Pricing",
        "anchor": "pricing"
      },
      {
        "label": "Features Listed by the Maker",
        "anchor": "key-features"
      },
      {
        "label": "Devices and Models",
        "anchor": "devices-models"
      },
      {
        "label": "Privacy Policy and Data Flow",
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
            "text": "Haplo AI is a closed-source chat app for iPhone, iPad and Mac that downloads open language models and runs them on the device without requiring an account."
          },
          {
            "type": "plain-terms",
            "text": "You install it from the App Store, download a model sized for your device and chat. The maker also lists image input, image generation and optional tools such as web search, which do send data out when they run."
          }
        ],
        "items": [
          "Maker: Haplo, LLC, an independent software company founded in 2021 according to its About page; Haplo AI was first released on 3 June 2025, has 25 versions listed, and its latest, version 2.9, came out on 8 November 2026.",
          "Reach: the US App Store shows 78 ratings averaging 4.0, and the German, Spanish, Japanese, Korean and Brazilian storefronts show only 1 to 7 ratings each, too few to judge.",
          "Models: the maker's guides list open models such as Qwen, Phi, Ministral and SmolLM, plus Stable Diffusion image models and a small vision model.",
          "Platforms: one App Store listing covers iPhone, iPad, Mac and Apple Vision; the Mac build needs Apple silicon."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the App Store listing, Apple's lookup data, the maker's website, privacy policy and two blog guides, read on 22 December 2026. It involved no hands-on use, network inspection or benchmarking."
          }
        ]
      },
      "overview": {
        "id": "what-is-haplo-ai",
        "title": "What Is Haplo AI?",
        "content": [
          "**Haplo AI is a chat app for iPhone, iPad and Mac that downloads open language models and runs them on the device.** The US App Store title is \"Haplo AI: Offline & Private AI\"; the German storefront calls it \"Haplo KI: Private & Offline KI\". The maker, Haplo, LLC, describes itself as an independent software company, founded in 2021, that builds native Swift apps for iPhone, iPad, Mac and Apple Watch.",
          "Haplo AI is one of the maker's several apps. Haplo AI Investing, a stock-analysis app from the same company, is a different product."
        ]
      },
      "whereItRuns": {
        "id": "where-it-runs",
        "title": "Where Your Chats Run",
        "content": [
          "**The maker describes Haplo AI as local: models run on the device and chats are saved there, with no Haplo server in between.**"
        ],
        "items": [
          "**Models.** Downloaded once from Hugging Face. The maker's guides describe a catalog from about 100 MB to about 5.7 GB on iPhone, filtered by the device's memory, with models such as Qwen, Phi-4-mini, Ministral 3 and SmolLM, run as 4-bit GGUF files with llama.cpp.",
          "**Apple's model.** The maker's iPhone guide says that on an Apple Intelligence iPhone running iOS 26 or later the app lists Apple's model as \"Apple Intelligence\" in its model picker, ready once Apple Intelligence is turned on; its Mac guide says the app can also use Apple's own on-device model on macOS 26 or later with Apple Intelligence turned on.",
          "**Images.** Image input uses a small vision model. Image generation uses models such as Stable Diffusion 2.1 Base and 1.5, and on phones with 8 GB of RAM or more larger ones such as Z-Image-Turbo.",
          "**What goes online.** Model downloads and the tools covered under privacy."
        ],
        "note": "These details come from the maker's site and two blog guides that describe the app's code; PromptQuorum did not open the app."
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "columns": [
          "Platform",
          "Where to get it"
        ],
        "rows": [
          {
            "Platform": "iPhone and iPad",
            "Where to get it": "[App Store](https://apps.apple.com/us/app/id6746702574)"
          },
          {
            "Platform": "Mac",
            "Where to get it": "[Mac App Store](https://apps.apple.com/us/app/id6746702574)"
          },
          {
            "Platform": "Android and Windows",
            "Where to get it": "No build found"
          },
          {
            "Platform": "Website",
            "Where to get it": "[haploapp.com/haplo_ai](https://www.haploapp.com/haplo_ai)"
          },
          {
            "Platform": "Privacy policy",
            "Where to get it": "[Haplo privacy policy](https://www.haploapp.com/PrivacyPolicy)"
          }
        ],
        "note": "iPhone and iPad: iOS or iPadOS 17.0 or later; one universal listing. Mac: same listing; macOS 15.0 or later and an Apple M1 chip or newer. Website: the maker's product page. Privacy policy: effective 15 November 2026. Version reviewed: 2.9, released on 8 November 2026; this is the app's most recent update, so no stale warning applies. The notes for the current version name a fix for a crash when a downloaded model starts its first answer, a what's-new screen after big updates and no more rating prompts; the entries in the version history carry only a generic note about bug fixes and feature enhancements."
      },
      "pricing": {
        "id": "pricing",
        "title": "Pricing",
        "content": [
          "**The store listing and the maker disagree on whether there is a subscription, so check the listing before buying.** On 22 December 2026 the US listing shows a $5.99 purchase price and two in-app purchases called Haplo AI Premium, $1.99 per month and $12.99 per year, without saying what Premium unlocks. The maker's product page says \"$5.99 once, with no subscription\", its help page lists Haplo AI among one-time purchases with no subscription, its Mac guide (31 October 2026 edition) says the same, and the store description says \"One-time purchase. No subscription.\"",
          "On the same date, other storefronts also listed a purchase price (€6.99 in Germany and Spain, ¥1,000 in Japan, ₩9,900 in Korea, R$ 39.90 in Brazil) and two Premium amounts of their own, and the French storefront did not list the app. Prices can change. According to the maker, one purchase covers iPhone, iPad and Mac."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Listed by the Maker",
        "content": [
          "**Everything below comes from the App Store description, the maker's site and its guides; none of it was tested.**"
        ],
        "items": [
          "**Chat and code.** Streaming answers, switching models per conversation, a custom system prompt, response-length and creativity settings, and help with code offline.",
          "**Image input.** Attach a photo and ask about it; the maker says it is read on the device.",
          "**Image generation and editing.** Local image generation; the listing also describes inpainting with a drawn mask.",
          "**Tools.** Web search, Maps, Browser, Calendar, Health and charts; on a Mac, an iPhone 16 Pro or Pro Max or any iPhone 17, Automatic Tools (on by default) can pick one for you.",
          "**Languages.** The listing shows English and 14 more languages."
        ],
        "note": "The maker's product page also describes on-device video generation and says it needs 12 GB of memory (an iPhone 17 Pro or a Mac with 16 GB or more); the App Store description does not mention it, and PromptQuorum could not confirm it."
      },
      "devicesAndModels": {
        "id": "devices-models",
        "title": "Devices and Models",
        "columns": [
          "Device memory",
          "Examples",
          "Text models offered"
        ],
        "rows": [
          {
            "Device memory": "4 GB (iPhone)",
            "Examples": "iPhone 13, 13 mini, SE (2022)",
            "Text models offered": "Six, up to about 1 GB; Qwen3.5-0.8B suggested"
          },
          {
            "Device memory": "6 GB (iPhone)",
            "Examples": "iPhone 14 family, 15, 15 Plus",
            "Text models offered": "Adds Qwen3.5-2B, SmolLM3-3B, Ministral-3 3B"
          },
          {
            "Device memory": "8 GB (iPhone)",
            "Examples": "iPhone 15 Pro, 16 family, 17",
            "Text models offered": "Adds Phi-4-mini and Qwen3-4B (2.5 GB)"
          },
          {
            "Device memory": "12 GB (iPhone)",
            "Examples": "iPhone 17 Pro, Pro Max, Air",
            "Text models offered": "Adds Qwen3.5-4B and Qwen3.5-9B (5.3 GB)"
          },
          {
            "Device memory": "8 GB (Mac)",
            "Examples": "Apple silicon Mac",
            "Text models offered": "13 of 16 models, files up to 2.5 GB"
          },
          {
            "Device memory": "16 or 24 GB (Mac)",
            "Examples": "Apple silicon Mac",
            "Text models offered": "15 of 16, up to Qwen3.5-9B (5.3 GB)"
          },
          {
            "Device memory": "32 GB or more (Mac)",
            "Examples": "Apple silicon Mac",
            "Text models offered": "All 16, including Qwen3.6-27B (16.5 GB)"
          }
        ],
        "note": "Per the maker's guides: the iPhone rows come from its iPhone guide (31 October 2026 edition, with memory sizes the maker takes from MacRumors), the Mac rows from its Mac guide, which was written for version 2.5 and suggests Qwen3-4B on every Mac. Models that do not fit are dimmed and marked \"Incompatible with device\". Later versions may list other models; PromptQuorum did not open the app."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy Policy and Data Flow",
        "content": [
          "**The App Store privacy label says \"Data Not Collected\", which Apple marks as not verified by Apple, and the maker's policy (effective 15 November 2026) says Haplo AI sends Haplo nothing about you and contains no analytics or advertising SDKs.** Chats and generated images are saved on the device, and the policy says Haplo does not use your content to train any model, naming as the exception the content that the web search, maps and browser tools send to other services.",
          "Data does leave the device in these ways: model downloads from Hugging Face, which sees the download request and your IP address but not your prompts; a model-list request to haploapp.com carrying the device type, app version numbers and device memory; and the tools. Web search goes to DuckDuckGo (Bing if that fails) and loads the top result pages, Maps sends a search term plus your location or a named place to Apple, and the Browser tool visits the sites a task needs and can fill in and submit their forms. When an answer cites web sources, Google's icon service loads the site logos and so sees the site names. The tools send content out whenever they run, including when Automatic Tools starts one. Health data can be read so you can ask about it; the policy says it stays on the device."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Both the label and the policy are statements by the maker. The app is closed source and PromptQuorum has not inspected network traffic. The store description advises keeping online tools disabled for an offline session; confirm what leaves the device before sending sensitive prompts to the tools. The German, Spanish, Japanese, Korean and Brazilian store descriptions say there is no tracking, no cloud and no third-party access, without the online-tools exception that the US listing and the policy state."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**iPhone and Mac owners who want a ready-made offline chat app** without a Terminal.",
          "**People who want chat, image input and image generation in one app.**",
          "**Users who want one purchase across iPhone, iPad and Mac.**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Hands-on behavior.** No answer quality, speed, offline use, battery or storage was measured.",
          "**Price and subscription.** The listing and the maker conflict (see Pricing); what Premium unlocks was not stated, and PromptQuorum did not buy the app.",
          "**Model list.** The store description names Gemma 2B, Phi-3 Mini, Mistral 7B and Llama 3, while the site and guides name other models; this review follows the maker's guides.",
          "**Video generation.** Described on the maker's product page only; not confirmed on the store listing.",
          "**Source code.** The app is closed source; the maker's open-source page lists Swift packages and on-device components such as Mirage, but no repository for Haplo AI itself."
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
            "Platforms": "iOS, Android",
            "Price / license": "Free / MIT",
            "Key difference": "Open-source on-device chat with its own model library"
          },
          {
            "App": "[Private Mind](/power-local-llm/private-mind-review)",
            "Platforms": "iOS, Android",
            "Price / license": "Free / MIT",
            "Key difference": "Open-source offline chat with on-device document Q&A"
          },
          {
            "App": "[LM Mini](/power-local-llm/lm-mini-review)",
            "Platforms": "iOS, macOS",
            "Price / license": "Free + purchases / Closed source",
            "Key difference": "Mixes on-device models with your own LM Studio or Ollama server"
          },
          {
            "App": "[Frankly AI](/power-local-llm/frankly-ai-review)",
            "Platforms": "iOS, iPadOS",
            "Price / license": "Free + Pro / Closed source",
            "Key difference": "iPhone chat with task personas and a daily free limit"
          },
          {
            "App": "[Ollama](/power-local-llm/ollama-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Local model server that other apps can use; Haplo AI does not serve other apps, per its Mac guide"
          },
          {
            "App": "[LM Studio](/power-local-llm/lm-studio-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free / Proprietary",
            "Key difference": "Desktop app with a model browser and a local server for other tools"
          }
        ],
        "note": "Competitor details change often; confirm each app's current price, license and platforms on its own listing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does Haplo AI need an account?",
            "a": "No. The maker's site and policy say there is no account; purchases go through your Apple ID."
          },
          {
            "q": "Does Haplo AI work without internet?",
            "a": "After a model is downloaded, chat runs on the device. The web search, maps and browser tools need a connection by design."
          },
          {
            "q": "Is the Mac version the iPhone app?",
            "a": "The maker's guide says it is a native macOS app, not the iPhone app running on a Mac, and it needs macOS 15.0 and an M1 chip or newer."
          },
          {
            "q": "Will Haplo AI run on an older iPhone?",
            "a": "The maker's guide offers only models that fit the phone's memory, from six small ones on 4 GB iPhones. A [US review of 19 September 2025](https://apps.apple.com/us/app/haplo-ai-offline-private-ai/id6746702574?see-all=reviews) reports crashes and slow replies on an iPhone 13, and the developer's reply suggests lowering the Processing Power setting."
          },
          {
            "q": "Can other apps use Haplo AI's models?",
            "a": "No. The maker's Mac guide marks Haplo AI as not serving other apps, unlike Ollama and LM Studio."
          },
          {
            "q": "Is there an Android version?",
            "a": "Not yet. The maker's help page says its apps are currently available exclusively on iOS and macOS and that it is considering Android based on user demand."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Haplo AI bundles open models, image input and image generation for iPhone and Mac, and received four updates between 22 October and 8 November 2026, the latest being version 2.9. Its limits are closed source, only 78 US ratings, a subscription question that the listing and the maker answer differently, and tools that send data out. It suits readers who want a ready-made offline assistant; anyone who needs open source should compare [PocketPal AI](/power-local-llm/pocketpal-ai-review) or [Private Mind](/power-local-llm/private-mind-review)."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Haplo AI on the App Store](https://apps.apple.com/us/app/id6746702574) — description, version history, in-app purchases, privacy label, requirements and ratings, read 22 December 2026.",
          "Storefront listings for the [United States](https://apps.apple.com/us/app/id6746702574), [Germany](https://apps.apple.com/de/app/id6746702574), [Spain](https://apps.apple.com/es/app/id6746702574), [Japan](https://apps.apple.com/jp/app/id6746702574), [Korea](https://apps.apple.com/kr/app/id6746702574) and [Brazil](https://apps.apple.com/br/app/id6746702574) — local prices and ratings, read 22 December 2026.",
          "[Haplo AI product page](https://www.haploapp.com/haplo_ai) — the maker's feature list, price statement and model examples.",
          "[Haplo privacy policy](https://www.haploapp.com/PrivacyPolicy) — what each app collects; effective 15 November 2026.",
          "[Haplo help page](https://www.haploapp.com/help), [About page](https://www.haploapp.com/about) and [open-source page](https://www.haploapp.com/open-source) — one-time purchases, Android answer, company description and published components.",
          "[How to run AI offline on your iPhone](https://www.haploapp.com/blog/run-ai-offline-on-iphone) — the maker's guide to the model catalog and tools, 31 October 2026 edition.",
          "[How to run an LLM locally on a Mac](https://www.haploapp.com/blog/run-llm-locally-on-mac) — the maker's Mac guide, 31 October 2026 edition, written for version 2.5.",
          "[Apple lookup data for Haplo AI](https://itunes.apple.com/lookup?id=6746702574&country=us) — seller, version, release dates, minimum OS and price, read 22 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — a free, open-source on-device chat client for iOS and Android.",
          "[Private Mind Review](/power-local-llm/private-mind-review) — a free, MIT-licensed offline chat app.",
          "[LM Mini Review](/power-local-llm/lm-mini-review) — an iPhone chat app that also connects to your own model server.",
          "[LLM Hub Review](/power-local-llm/llm-hub-review) — an Android and iOS on-device chat app.",
          "[Best Local LLM Apps for iPhone in 2026](/power-local-llm/best-local-llm-apps-iphone-2026) — the broader iPhone roundup."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Haplo AI Review: Offline Chat and Image App for iPhone and Mac",
      "description": "Haplo AI review: a closed-source iPhone and Mac app that runs open models on the device. What the listing, the maker and its privacy policy say, and where the sources disagree.",
      "url": "https://www.promptquorum.com/power-local-llm/haplo-ai-review",
      "inLanguage": "en",
      "datePublished": "2026-10-24",
      "dateModified": "2026-12-22",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "iPhone and Mac users evaluating an on-device AI app"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Haplo AI"
        },
        {
          "@type": "Thing",
          "name": "On-device AI"
        },
        {
          "@type": "Thing",
          "name": "iPhone"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/haplo-ai-review"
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
          "name": "Haplo AI Review",
          "item": "https://www.promptquorum.com/power-local-llm/haplo-ai-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-24",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Mobile & Edge LLMs",
    "heroImage": "/images/haplo-ai-review-hero-de.webp",
    "title": "Haplo-AI-Rezension: Offline-Chat und Bild-App für iPhone und Mac",
    "seoTitle": "Haplo-AI-Rezension: Offline-KI-Chat für iPhone und Mac",
    "intro": "Haplo AI ist eine App für iPhone, iPad und Mac von Haplo, LLC, das sich laut eigener Angabe als unabhängiges, 2021 gegründetes Softwareunternehmen beschreibt. Laut App-Store-Eintrag und Hersteller laden Sie offene Sprachmodelle herunter und führen Chat, Bildeingabe und Bilderzeugung auf dem Gerät aus, ohne Konto. Diese Rezension gibt den Store-Eintrag, die Website des Herstellers, seine Datenschutzerklärung und zwei Leitfäden seines Blogs wieder, wie am 22. Dezember 2026 geprüft.",
    "metaDescription": "Haplo-AI-Rezension: iPhone-, iPad- und Mac-App, die offene Modelle lädt und Chat und Bilder auf dem Gerät ausführt. Preis, Datenschutz und Ungeprüftes.",
    "twitterDescription": "Haplo-AI-Rezension: eine nicht quelloffene iPhone- und Mac-App, die offene Modelle auf dem Gerät ausführt. Was Eintrag, Hersteller und Datenschutzerklärung sagen und wo sich die Quellen widersprechen.",
    "audience": "iPhone- und Mac-Nutzer, die wissen möchten, ob Haplo AI wirklich auf dem Gerät läuft, was die App kostet und welche Datenschutzangaben die Quellen stützen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Haplo AI review",
    "targetKeywords": [
      "haplo ai app test",
      "haplo ai iphone",
      "offline ki iphone",
      "private ki chat mac",
      "on-device llm ios",
      "llm offline iphone ausführen",
      "haplo ai vs pocketpal"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac"
    ],
    "leadAnswerBlock": "**Haplo AI ist eine nicht quelloffene iPhone-, iPad- und Mac-App, die laut Hersteller offene Modelle für Chat und Bilder ohne Konto auf dem Gerät ausführt.** **Prüfen Sie zuerst den Preis: Der Store-Eintrag zeigt Premium-In-App-Käufe, während der Hersteller sagt, es gebe kein Abo.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Haplo AI auf meinem Gerät?",
        "answer": "Laut Hersteller ja: Nach einem einmaligen Modell-Download von Hugging Face bleiben Chats und erzeugte Bilder auf dem iPhone oder Mac. PromptQuorum hat die App nicht getestet, und ihre Werkzeuge für Websuche, Karten und Browser senden beim Einsatz Daten nach außen.",
        "bullets": [
          "Im [App Store](https://apps.apple.com/us/app/id6746702574), Version 2.9 vom 8. November 2026, für iOS oder iPadOS 17.0 und neuer sowie macOS 15.0 und neuer mit Apple-M1-Chip oder besser.",
          "Premium: Der Store-Eintrag zeigt zwei Premium-In-App-Käufe und sagt nicht, was sie freischalten; siehe Preise.",
          "Laut Datenschutzerklärung des Herstellers erhält kein Haplo-Server Ihre Eingaben."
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
        "label": "Was ist Haplo AI?",
        "anchor": "what-is-haplo-ai"
      },
      {
        "label": "Wo Ihre Chats laufen",
        "anchor": "where-it-runs"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Preise",
        "anchor": "pricing"
      },
      {
        "label": "Vom Hersteller genannte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Geräte und Modelle",
        "anchor": "devices-models"
      },
      {
        "label": "Datenschutzerklärung und Datenfluss",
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
            "text": "Haplo AI ist eine nicht quelloffene Chat-App für iPhone, iPad und Mac, die offene Sprachmodelle lädt und ohne Konto auf dem Gerät ausführt."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren die App aus dem App Store, laden ein zum Gerät passendes Modell herunter und chatten. Der Hersteller nennt außerdem Bildeingabe, Bilderzeugung und optionale Werkzeuge wie die Websuche, die beim Einsatz Daten nach außen senden."
          }
        ],
        "items": [
          "Hersteller: Haplo, LLC, laut Über-uns-Seite ein 2021 gegründetes, unabhängiges Softwareunternehmen; Haplo AI erschien am 3. Juni 2025, hat 25 gelistete Versionen und wurde zuletzt am 8. November 2026 aktualisiert (Version 2.9).",
          "Verbreitung: Der US-App-Store zeigt 78 Bewertungen im Schnitt von 4,0; die Stores für Deutschland, Spanien, Japan, Korea und Brasilien zeigen nur 1 bis 7 Bewertungen, zu wenig für ein Urteil.",
          "Modelle: Die Leitfäden des Herstellers nennen offene Modelle wie Qwen, Phi, Ministral und SmolLM sowie Stable-Diffusion-Bildmodelle und ein kleines Bildverständnis-Modell.",
          "Plattformen: Ein App-Store-Eintrag deckt iPhone, iPad, Mac und Apple Vision ab; der Mac-Build braucht Apple Silicon."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension beruht auf dem App-Store-Eintrag, den Abfragedaten von Apple, der Website, der Datenschutzerklärung und zwei Blog-Leitfäden des Herstellers, geprüft am 22. Dezember 2026. Praktische Tests, Netzwerkanalysen oder Benchmarks gab es nicht."
          }
        ]
      },
      "overview": {
        "id": "what-is-haplo-ai",
        "title": "Was ist Haplo AI?",
        "content": [
          "**Haplo AI ist eine Chat-App für iPhone, iPad und Mac, die offene Sprachmodelle herunterlädt und auf dem Gerät ausführt.** Der Titel im US-App-Store lautet „Haplo AI: Offline & Private AI“, im deutschen Store „Haplo KI: Private & Offline KI“. Der Hersteller Haplo, LLC beschreibt sich als unabhängiges, 2021 gegründetes Softwareunternehmen, das native Swift-Apps für iPhone, iPad, Mac und Apple Watch baut.",
          "Haplo AI ist eine von mehreren Apps des Herstellers. Haplo AI Investing, eine Aktienanalyse-App desselben Unternehmens, ist ein anderes Produkt."
        ]
      },
      "whereItRuns": {
        "id": "where-it-runs",
        "title": "Wo Ihre Chats laufen",
        "content": [
          "**Der Hersteller beschreibt Haplo AI als lokal: Modelle laufen auf dem Gerät, Chats werden dort gespeichert, ohne Haplo-Server dazwischen.**"
        ],
        "items": [
          "**Modelle.** Einmal von Hugging Face geladen. Die Leitfäden des Herstellers beschreiben einen Katalog von rund 100 MB bis rund 5,7 GB auf dem iPhone, nach Gerätespeicher gefiltert, mit Modellen wie Qwen, Phi-4-mini, Ministral 3 und SmolLM, ausgeführt als 4-Bit-GGUF-Dateien mit llama.cpp.",
          "**Apples Modell.** Laut iPhone-Leitfaden des Herstellers listet die App auf einem iPhone mit Apple Intelligence unter iOS 26 oder neuer Apples Modell als „Apple Intelligence“ in der Modellauswahl, einsatzbereit, sobald Apple Intelligence eingeschaltet ist; laut Mac-Leitfaden kann sie unter macOS 26 oder neuer mit eingeschalteter Apple Intelligence auch Apples eigenes Modell auf dem Gerät nutzen.",
          "**Bilder.** Die Bildeingabe nutzt ein kleines Bildverständnis-Modell. Die Bilderzeugung nutzt Modelle wie Stable Diffusion 2.1 Base und 1.5, auf Telefonen mit 8 GB RAM oder mehr auch größere wie Z-Image-Turbo.",
          "**Was online geht.** Modell-Downloads und die Werkzeuge, die im Abschnitt zum Datenschutz behandelt werden."
        ],
        "note": "Diese Angaben stammen von der Website des Herstellers und zwei Blog-Leitfäden, die den Code der App beschreiben; PromptQuorum hat die App nicht geöffnet."
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "columns": [
          "Plattform",
          "Bezugsquelle"
        ],
        "rows": [
          {
            "Plattform": "iPhone und iPad",
            "Bezugsquelle": "[App Store](https://apps.apple.com/de/app/id6746702574)"
          },
          {
            "Plattform": "Mac",
            "Bezugsquelle": "[Mac App Store](https://apps.apple.com/de/app/id6746702574)"
          },
          {
            "Plattform": "Android und Windows",
            "Bezugsquelle": "Kein Build gefunden"
          },
          {
            "Plattform": "Website",
            "Bezugsquelle": "[haploapp.com/haplo_ai](https://www.haploapp.com/haplo_ai)"
          },
          {
            "Plattform": "Datenschutzerklärung",
            "Bezugsquelle": "[Datenschutzerklärung von Haplo](https://www.haploapp.com/PrivacyPolicy)"
          }
        ],
        "note": "iPhone und iPad: iOS oder iPadOS 17.0 und neuer; ein gemeinsamer Eintrag. Mac: derselbe Eintrag; macOS 15.0 und neuer sowie Apple-M1-Chip oder besser. Website: Produktseite des Herstellers. Datenschutzerklärung: gültig ab 15. November 2026. Geprüfte Version: 2.9, veröffentlicht am 8. November 2026; das ist das jüngste Update der App, daher gilt keine Warnung vor fehlender Pflege. Die Hinweise zur aktuellen Version nennen die Behebung eines Absturzes, wenn ein geladenes Modell seine erste Antwort beginnt, einen Neuigkeiten-Bildschirm nach größeren Updates und keine Bewertungsaufforderung mehr; die Einträge im Versionsverlauf tragen nur einen allgemeinen Hinweis zu Fehlerbehebungen und Funktionsverbesserungen."
      },
      "pricing": {
        "id": "pricing",
        "title": "Preise",
        "content": [
          "**Store-Eintrag und Hersteller widersprechen sich bei der Frage, ob es ein Abo gibt; prüfen Sie daher den Eintrag vor dem Kauf.** Am 22. Dezember 2026 zeigte der deutsche Eintrag einen Kaufpreis von 6,99 € und zwei In-App-Käufe namens Haplo AI Premium (1,99 € und 14,99 €), ohne zu sagen, was Premium freischaltet; der US-Eintrag nennt 5,99 $ sowie Premium zu 1,99 $ pro Monat oder 12,99 $ pro Jahr. Die Produktseite des Herstellers sagt „$5.99 once, with no subscription“, seine Hilfeseite zählt Haplo AI zu den Einmalkäufen ohne Abo, sein Mac-Leitfaden (aktualisiert am 31. Oktober 2026) sagt dasselbe, und die Store-Beschreibung sagt „One-time purchase. No subscription.“",
          "Am selben Tag nannten auch andere Storefronts einen Kaufpreis (6,99 € in Spanien, ¥1.000 in Japan, ₩9.900 in Korea, R$ 39,90 in Brasilien) und zwei Premium-Beträge; der französische Store führte die App nicht. Preise können sich ändern. Laut Hersteller gilt ein Kauf für iPhone, iPad und Mac."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Vom Hersteller genannte Funktionen",
        "content": [
          "**Alles Folgende stammt aus der App-Store-Beschreibung, der Website des Herstellers und seinen Leitfäden; nichts davon wurde getestet.**"
        ],
        "items": [
          "**Chat und Code.** Streamende Antworten, Modellwechsel pro Unterhaltung, ein eigener Systemprompt, Einstellungen für Antwortlänge und Kreativität sowie Offline-Hilfe beim Programmieren.",
          "**Bildeingabe.** Ein Foto anhängen und danach fragen; laut Hersteller wird es auf dem Gerät gelesen.",
          "**Bilderzeugung und -bearbeitung.** Lokale Bilderzeugung; der Eintrag beschreibt außerdem Inpainting mit einer gezeichneten Maske.",
          "**Werkzeuge.** Websuche, Karten, Browser, Kalender, Health und Diagramme; auf einem Mac, einem iPhone 16 Pro oder Pro Max oder jedem iPhone 17 kann „Automatic Tools“ (standardmäßig an) eines für Sie wählen.",
          "**Sprachen.** Der Eintrag nennt Englisch und 14 weitere Sprachen."
        ],
        "note": "Die Produktseite des Herstellers beschreibt außerdem Videoerzeugung auf dem Gerät und nennt dafür 12 GB Speicher (ein iPhone 17 Pro oder einen Mac mit 16 GB oder mehr); die App-Store-Beschreibung erwähnt sie nicht, und PromptQuorum konnte sie nicht bestätigen."
      },
      "devicesAndModels": {
        "id": "devices-models",
        "title": "Geräte und Modelle",
        "columns": [
          "Gerätespeicher",
          "Beispiele",
          "Angebotene Textmodelle"
        ],
        "rows": [
          {
            "Gerätespeicher": "4 GB (iPhone)",
            "Beispiele": "iPhone 13, 13 mini, SE (2022)",
            "Angebotene Textmodelle": "Sechs, bis rund 1 GB; Qwen3.5-0.8B empfohlen"
          },
          {
            "Gerätespeicher": "6 GB (iPhone)",
            "Beispiele": "iPhone-14-Reihe, 15, 15 Plus",
            "Angebotene Textmodelle": "Dazu Qwen3.5-2B, SmolLM3-3B, Ministral-3 3B"
          },
          {
            "Gerätespeicher": "8 GB (iPhone)",
            "Beispiele": "iPhone 15 Pro, 16-Reihe, 17",
            "Angebotene Textmodelle": "Dazu Phi-4-mini und Qwen3-4B (2,5 GB)"
          },
          {
            "Gerätespeicher": "12 GB (iPhone)",
            "Beispiele": "iPhone 17 Pro, Pro Max, Air",
            "Angebotene Textmodelle": "Dazu Qwen3.5-4B und Qwen3.5-9B (5,3 GB)"
          },
          {
            "Gerätespeicher": "8 GB (Mac)",
            "Beispiele": "Mac mit Apple Silicon",
            "Angebotene Textmodelle": "13 von 16 Modellen, Dateien bis 2,5 GB"
          },
          {
            "Gerätespeicher": "16 oder 24 GB (Mac)",
            "Beispiele": "Mac mit Apple Silicon",
            "Angebotene Textmodelle": "15 von 16, bis Qwen3.5-9B (5,3 GB)"
          },
          {
            "Gerätespeicher": "32 GB oder mehr (Mac)",
            "Beispiele": "Mac mit Apple Silicon",
            "Angebotene Textmodelle": "Alle 16, auch Qwen3.6-27B (16,5 GB)"
          }
        ],
        "note": "Laut den Leitfäden des Herstellers: Die iPhone-Zeilen stammen aus seinem iPhone-Leitfaden (aktualisiert am 31. Oktober 2026, mit Speichergrößen, die der Hersteller von MacRumors übernimmt), die Mac-Zeilen aus seinem Mac-Leitfaden, der für Version 2.5 geschrieben wurde und auf jedem Mac Qwen3-4B vorschlägt. Modelle, die nicht passen, sind abgedunkelt und mit „Incompatible with device“ markiert. Spätere Versionen können andere Modelle listen; PromptQuorum hat die App nicht geöffnet."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutzerklärung und Datenfluss",
        "content": [
          "**Das Datenschutzlabel im App Store lautet „Daten werden nicht erfasst“, was Apple als nicht von Apple geprüft kennzeichnet, und die Erklärung des Herstellers (gültig ab 15. November 2026) sagt, Haplo AI sende Haplo nichts über Sie und enthalte keine Analyse- oder Werbe-SDKs.** Chats und erzeugte Bilder werden auf dem Gerät gespeichert, und laut Erklärung nutzt Haplo Ihre Inhalte nicht zum Training eines Modells; als Ausnahme nennt sie die Inhalte, die Websuche, Karten und Browser-Werkzeug an andere Dienste senden.",
          "Daten verlassen das Gerät auf diesen Wegen: Modell-Downloads von Hugging Face, das die Download-Anfrage und Ihre IP-Adresse sieht, aber nicht Ihre Eingaben; eine Modelllisten-Anfrage an haploapp.com mit Gerätetyp, App-Versionsnummern und Gerätespeicher; sowie die Werkzeuge. Die Websuche geht an DuckDuckGo (ersatzweise Bing) und lädt die obersten Ergebnisseiten, Karten sendet einen Suchbegriff plus Ihren Standort oder einen genannten Ort an Apple, und das Browser-Werkzeug besucht die Seiten, die eine Aufgabe braucht, und kann deren Formulare ausfüllen und absenden. Zitiert eine Antwort Webquellen, lädt der Icon-Dienst von Google die Seiten-Logos und sieht damit die Seitennamen. Die Werkzeuge senden bei jedem Einsatz Inhalte nach außen, auch wenn „Automatic Tools“ eines startet. Gesundheitsdaten können gelesen werden, damit Sie danach fragen können; laut Erklärung bleiben sie auf dem Gerät."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Label und Erklärung sind Angaben des Herstellers. Die App ist nicht quelloffen, und PromptQuorum hat den Netzwerkverkehr nicht untersucht. Die Store-Beschreibung rät, für eine Offline-Sitzung die Online-Werkzeuge deaktiviert zu lassen; die deutsche Store-Beschreibung nennt dagegen „kein Tracking, keine Cloud, kein Fremdzugriff“ und erwähnt die Ausnahme der Online-Werkzeuge nicht, die der US-Eintrag und die Erklärung nennen. Prüfen Sie, was das Gerät verlässt, bevor Sie sensible Eingaben an die Werkzeuge senden."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**iPhone- und Mac-Nutzer, die eine fertige Offline-Chat-App wollen,** ohne Terminal.",
          "**Alle, die Chat, Bildeingabe und Bilderzeugung in einer App wünschen.**",
          "**Nutzer, die einen Kauf für iPhone, iPad und Mac wollen.**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Praktisches Verhalten.** Antwortqualität, Geschwindigkeit, Offline-Nutzung, Akku und Speicher wurden nicht gemessen.",
          "**Preis und Abo.** Eintrag und Hersteller widersprechen sich (siehe Preise); was Premium freischaltet, wurde nicht genannt, und PromptQuorum hat die App nicht gekauft.",
          "**Modellliste.** Die Store-Beschreibung nennt Gemma 2B, Phi-3 Mini, Mistral 7B und Llama 3, Website und Leitfäden nennen andere Modelle; diese Rezension folgt den Leitfäden des Herstellers.",
          "**Videoerzeugung.** Nur auf der Produktseite des Herstellers beschrieben; im Store-Eintrag nicht bestätigt.",
          "**Quellcode.** Die App ist nicht quelloffen; die Open-Source-Seite des Herstellers listet Swift-Pakete und Komponenten für das Gerät wie Mirage, aber kein Repository für Haplo AI selbst."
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
          "Wesentlicher Unterschied"
        ],
        "rows": [
          {
            "App": "[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)",
            "Plattformen": "iOS, Android",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Quelloffener Chat auf dem Gerät mit eigener Modellbibliothek"
          },
          {
            "App": "[Private Mind](/de/power-local-llm/private-mind-review)",
            "Plattformen": "iOS, Android",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Quelloffener Offline-Chat mit Dokumentenfragen auf dem Gerät"
          },
          {
            "App": "[LM Mini](/de/power-local-llm/lm-mini-review)",
            "Plattformen": "iOS, macOS",
            "Preis / Lizenz": "Gratis + Käufe / Closed Source",
            "Wesentlicher Unterschied": "Verbindet Modelle auf dem Gerät mit Ihrem eigenen LM-Studio- oder Ollama-Server"
          },
          {
            "App": "[Frankly AI](/de/power-local-llm/frankly-ai-review)",
            "Plattformen": "iOS, iPadOS",
            "Preis / Lizenz": "Gratis + Pro / Closed Source",
            "Wesentlicher Unterschied": "iPhone-Chat mit Aufgaben-Personas und kostenlosem Tageslimit"
          },
          {
            "App": "[Ollama](/de/power-local-llm/ollama-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Lokaler Modellserver, den andere Apps nutzen können; Haplo AI bedient laut Mac-Leitfaden keine anderen Apps"
          },
          {
            "App": "[LM Studio](/de/power-local-llm/lm-studio-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Proprietär",
            "Wesentlicher Unterschied": "Desktop-App mit Modellbrowser und lokalem Server für andere Werkzeuge"
          }
        ],
        "note": "Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen jeder App im jeweiligen Eintrag."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Braucht Haplo AI ein Konto?",
            "a": "Nein. Website und Erklärung des Herstellers sagen, es gebe kein Konto; Käufe laufen über Ihre Apple-ID."
          },
          {
            "q": "Funktioniert Haplo AI ohne Internet?",
            "a": "Nach dem Modell-Download läuft der Chat auf dem Gerät. Die Werkzeuge für Websuche, Karten und Browser brauchen bauartbedingt eine Verbindung."
          },
          {
            "q": "Ist die Mac-Version die iPhone-App?",
            "a": "Laut Leitfaden des Herstellers ist es eine native macOS-App und nicht die iPhone-App auf dem Mac; sie braucht macOS 15.0 und einen M1-Chip oder besser."
          },
          {
            "q": "Läuft Haplo AI auf einem älteren iPhone?",
            "a": "Der Leitfaden des Herstellers bietet nur Modelle, die in den Gerätespeicher passen, auf iPhones mit 4 GB sechs kleine. Eine [US-Bewertung vom 19. September 2025](https://apps.apple.com/us/app/haplo-ai-offline-private-ai/id6746702574?see-all=reviews) berichtet von Abstürzen und langsamen Antworten auf einem iPhone 13; die Antwort des Entwicklers empfiehlt, die Einstellung „Processing Power“ zu senken."
          },
          {
            "q": "Können andere Apps die Modelle von Haplo AI nutzen?",
            "a": "Nein. Der Mac-Leitfaden des Herstellers führt Haplo AI als App, die keine anderen Apps bedient, anders als Ollama und LM Studio."
          },
          {
            "q": "Gibt es eine Android-Version?",
            "a": "Noch nicht. Laut Hilfeseite des Herstellers sind seine Apps derzeit ausschließlich für iOS und macOS erhältlich, Android werde je nach Nachfrage erwogen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Haplo AI bündelt offene Modelle, Bildeingabe und Bilderzeugung für iPhone und Mac und erhielt zwischen dem 22. Oktober und dem 8. November 2026 vier Updates, zuletzt Version 2.9. Grenzen sind der nicht quelloffene Code, nur 78 US-Bewertungen, eine Abo-Frage, die Eintrag und Hersteller unterschiedlich beantworten, und Werkzeuge, die Daten nach außen senden. Die App eignet sich für Leser, die einen fertigen Offline-Assistenten wollen; wer Open Source braucht, sollte [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) oder [Private Mind](/de/power-local-llm/private-mind-review) vergleichen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Haplo AI im App Store](https://apps.apple.com/us/app/id6746702574) — Beschreibung, Versionsverlauf, In-App-Käufe, Datenschutzlabel, Voraussetzungen und Bewertungen, geprüft am 22. Dezember 2026.",
          "Store-Einträge für die [USA](https://apps.apple.com/us/app/id6746702574), [Deutschland](https://apps.apple.com/de/app/id6746702574), [Spanien](https://apps.apple.com/es/app/id6746702574), [Japan](https://apps.apple.com/jp/app/id6746702574), [Korea](https://apps.apple.com/kr/app/id6746702574) und [Brasilien](https://apps.apple.com/br/app/id6746702574) — lokale Preise und Bewertungen, geprüft am 22. Dezember 2026.",
          "[Produktseite von Haplo AI](https://www.haploapp.com/haplo_ai) — Funktionsliste, Preisangabe und Modellbeispiele des Herstellers.",
          "[Datenschutzerklärung von Haplo](https://www.haploapp.com/PrivacyPolicy) — was jede App erfasst; gültig ab 15. November 2026.",
          "[Hilfeseite von Haplo](https://www.haploapp.com/help), [Über-uns-Seite](https://www.haploapp.com/about) und [Open-Source-Seite](https://www.haploapp.com/open-source) — Einmalkäufe, Android-Antwort, Unternehmensbeschreibung und veröffentlichte Komponenten (englisch).",
          "[KI offline auf dem iPhone ausführen](https://www.haploapp.com/blog/run-ai-offline-on-iphone) — Leitfaden des Herstellers zu Modellkatalog und Werkzeugen, aktualisiert am 31. Oktober 2026 (englisch).",
          "[Ein LLM lokal auf dem Mac ausführen](https://www.haploapp.com/blog/run-llm-locally-on-mac) — Mac-Leitfaden des Herstellers, aktualisiert am 31. Oktober 2026 und für Version 2.5 geschrieben (englisch).",
          "[Apple-Abfragedaten zu Haplo AI](https://itunes.apple.com/lookup?id=6746702574&country=de) — Anbieter, Version, Veröffentlichungsdaten, Mindest-OS und Preis, geprüft am 22. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — ein kostenloser, quelloffener Chat-Client für iOS und Android auf dem Gerät.",
          "[Private-Mind-Rezension](/de/power-local-llm/private-mind-review) — eine kostenlose Offline-Chat-App unter MIT-Lizenz.",
          "[LM-Mini-Rezension](/de/power-local-llm/lm-mini-review) — eine iPhone-Chat-App, die sich auch mit Ihrem eigenen Modellserver verbindet.",
          "[LLM-Hub-Rezension](/de/power-local-llm/llm-hub-review) — eine Chat-App für Android und iOS mit Modellen auf dem Gerät.",
          "[Die besten lokalen LLM-Apps für das iPhone 2026](/de/power-local-llm/best-local-llm-apps-iphone-2026) — die breitere iPhone-Übersicht."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-24",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Mobile & Edge LLMs",
    "heroImage": "/images/haplo-ai-review-hero-es.webp",
    "title": "Reseña de Haplo AI: app de chat e imágenes sin conexión para iPhone y Mac",
    "seoTitle": "Reseña de Haplo AI: chat de IA offline en iPhone y Mac",
    "intro": "Haplo AI es una app para iPhone, iPad y Mac de Haplo, LLC, que se describe a sí misma como una empresa de software independiente fundada en 2021. Según su ficha de la App Store y su creador, descargas modelos de lenguaje abiertos y ejecutas chat, entrada de imágenes y generación de imágenes en el dispositivo, sin cuenta. Esta reseña recoge la ficha de la tienda, el sitio web del creador, su política de privacidad y dos guías de su blog, comprobados el 22 de diciembre de 2026.",
    "metaDescription": "Reseña de Haplo AI: app para iPhone, iPad y Mac que ejecuta chat e imágenes con modelos abiertos en el dispositivo. Precio, privacidad y dudas.",
    "twitterDescription": "Reseña de Haplo AI: una app de código cerrado para iPhone y Mac que ejecuta modelos abiertos en el dispositivo. Qué dicen la ficha, el creador y su política de privacidad, y dónde discrepan las fuentes.",
    "audience": "Usuarios de iPhone y Mac que quieren saber si Haplo AI funciona de verdad en el dispositivo, cuánto cuesta y qué afirmaciones de privacidad respaldan las fuentes.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Haplo AI review",
    "targetKeywords": [
      "reseña haplo ai",
      "haplo ai iphone",
      "ia sin conexión iphone",
      "chat de ia privado mac",
      "llm en el dispositivo ios",
      "ejecutar llm sin conexión iphone",
      "haplo ai vs pocketpal"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac"
    ],
    "leadAnswerBlock": "**Haplo AI es una app de código cerrado para iPhone, iPad y Mac que, según su creador, ejecuta modelos abiertos de chat e imágenes en el dispositivo, sin cuenta.** **Comprueba primero el precio: la ficha muestra compras Premium, pero el creador dice que no hay suscripción.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Haplo AI se ejecuta en mi dispositivo?",
        "answer": "Según su creador, sí: tras una descarga única del modelo desde Hugging Face, los chats y las imágenes generadas se quedan en el iPhone o el Mac. PromptQuorum no probó la app, y sus herramientas de búsqueda web, mapas y navegador sí envían datos al exterior cuando se usan.",
        "bullets": [
          "En la [App Store](https://apps.apple.com/us/app/id6746702574), versión 2.9 del 8 de noviembre de 2026, para iOS o iPadOS 17.0 o posterior y macOS 15.0 o posterior con un chip Apple M1 o superior.",
          "Premium: la ficha de la tienda muestra dos compras Premium dentro de la app y no dice qué desbloquean; consulta Precio.",
          "Según la política de privacidad del creador, ningún servidor de Haplo recibe tus mensajes."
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
        "label": "¿Qué es Haplo AI?",
        "anchor": "what-is-haplo-ai"
      },
      {
        "label": "Dónde se ejecutan tus chats",
        "anchor": "where-it-runs"
      },
      {
        "label": "Cómo conseguirla",
        "anchor": "get-it"
      },
      {
        "label": "Precio",
        "anchor": "pricing"
      },
      {
        "label": "Funciones indicadas por el creador",
        "anchor": "key-features"
      },
      {
        "label": "Dispositivos y modelos",
        "anchor": "devices-models"
      },
      {
        "label": "Política de privacidad y flujo de datos",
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
            "text": "Haplo AI es una app de chat de código cerrado para iPhone, iPad y Mac que descarga modelos de lenguaje abiertos y los ejecuta en el dispositivo sin exigir cuenta."
          },
          {
            "type": "plain-terms",
            "text": "La instalas desde la App Store, descargas un modelo adecuado para tu dispositivo y chateas. El creador también indica entrada de imágenes, generación de imágenes y herramientas opcionales como la búsqueda web, que sí envían datos al exterior cuando se usan."
          }
        ],
        "items": [
          "Creador: Haplo, LLC, según su página Acerca de una empresa de software independiente fundada en 2021; Haplo AI se lanzó el 3 de junio de 2025, tiene 25 versiones listadas y se actualizó por última vez el 8 de noviembre de 2026 (versión 2.9).",
          "Alcance: la App Store de EE. UU. muestra 78 valoraciones con una media de 4,0, y las tiendas de Alemania, España, Japón, Corea y Brasil solo muestran de 1 a 7 valoraciones cada una, muy pocas para juzgar.",
          "Modelos: las guías del creador citan modelos abiertos como Qwen, Phi, Ministral y SmolLM, además de modelos de imagen Stable Diffusion y un pequeño modelo de visión.",
          "Plataformas: una sola ficha de la App Store cubre iPhone, iPad, Mac y Apple Vision; la versión para Mac requiere Apple silicon."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en la ficha de la App Store, los datos de consulta de Apple, el sitio web del creador, su política de privacidad y dos guías de su blog, comprobados el 22 de diciembre de 2026. No hubo uso práctico, inspección de red ni pruebas de rendimiento."
          }
        ]
      },
      "overview": {
        "id": "what-is-haplo-ai",
        "title": "¿Qué es Haplo AI?",
        "content": [
          "**Haplo AI es una app de chat para iPhone, iPad y Mac que descarga modelos de lenguaje abiertos y los ejecuta en el dispositivo.** El título en la App Store de EE. UU. es «Haplo AI: Offline & Private AI»; la tienda alemana la llama «Haplo KI: Private & Offline KI». El creador, Haplo, LLC, se describe como una empresa de software independiente, fundada en 2021, que crea apps nativas en Swift para iPhone, iPad, Mac y Apple Watch.",
          "Haplo AI es una de las varias apps del creador. Haplo AI Investing, una app de análisis bursátil de la misma empresa, es otro producto."
        ]
      },
      "whereItRuns": {
        "id": "where-it-runs",
        "title": "Dónde se ejecutan tus chats",
        "content": [
          "**El creador describe Haplo AI como local: los modelos se ejecutan en el dispositivo y los chats se guardan allí, sin ningún servidor de Haplo de por medio.**"
        ],
        "items": [
          "**Modelos.** Se descargan una vez desde Hugging Face. Las guías del creador describen un catálogo de unos 100 MB a unos 5.7 GB en iPhone, filtrado según la memoria del dispositivo, con modelos como Qwen, Phi-4-mini, Ministral 3 y SmolLM, ejecutados como archivos GGUF de 4 bits con llama.cpp.",
          "**Modelo de Apple.** Según la guía para iPhone del creador, en un iPhone con Apple Intelligence e iOS 26 o posterior la app muestra el modelo de Apple como «Apple Intelligence» en su selector de modelos, listo cuando Apple Intelligence está activada; según su guía para Mac, también puede usar el modelo propio de Apple en el dispositivo con macOS 26 o posterior y Apple Intelligence activada.",
          "**Imágenes.** La entrada de imágenes usa un pequeño modelo de visión. La generación usa modelos como Stable Diffusion 2.1 Base y 1.5 y, en teléfonos con 8 GB de RAM o más, otros mayores como Z-Image-Turbo.",
          "**Qué sale a internet.** Las descargas de modelos y las herramientas que se tratan en la sección de privacidad."
        ],
        "note": "Estos datos proceden del sitio del creador y de dos guías de su blog que describen el código de la app; PromptQuorum no abrió la app."
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirla",
        "columns": [
          "Plataforma",
          "Dónde conseguirla"
        ],
        "rows": [
          {
            "Plataforma": "iPhone y iPad",
            "Dónde conseguirla": "[App Store](https://apps.apple.com/es/app/id6746702574)"
          },
          {
            "Plataforma": "Mac",
            "Dónde conseguirla": "[Mac App Store](https://apps.apple.com/es/app/id6746702574)"
          },
          {
            "Plataforma": "Android y Windows",
            "Dónde conseguirla": "No se encontró ninguna versión"
          },
          {
            "Plataforma": "Sitio web",
            "Dónde conseguirla": "[haploapp.com/haplo_ai](https://www.haploapp.com/haplo_ai)"
          },
          {
            "Plataforma": "Política de privacidad",
            "Dónde conseguirla": "[Política de privacidad de Haplo](https://www.haploapp.com/PrivacyPolicy)"
          }
        ],
        "note": "iPhone y iPad: iOS o iPadOS 17.0 o posterior; una ficha universal. Mac: misma ficha; macOS 15.0 o posterior y chip Apple M1 o superior. Sitio web: página del producto del creador. Política de privacidad: en vigor desde el 15 de noviembre de 2026. Versión revisada: 2.9, publicada el 8 de noviembre de 2026; es la actualización más reciente de la app, por lo que no se aplica ninguna advertencia de falta de mantenimiento. Las notas de la versión actual mencionan la corrección de un cierre inesperado cuando un modelo descargado empieza su primera respuesta, una pantalla de novedades tras grandes actualizaciones y que ya no se pide una valoración; las entradas del historial de versiones llevan solo una nota genérica sobre correcciones y mejoras."
      },
      "pricing": {
        "id": "pricing",
        "title": "Precio",
        "content": [
          "**La ficha de la tienda y el creador discrepan sobre si hay suscripción, así que consulta la ficha antes de comprar.** El 22 de diciembre de 2026 la ficha de España mostraba un precio de compra de 6,99 € y dos compras dentro de la app llamadas Haplo AI Premium (1,99 € y 14,99 €), sin decir qué desbloquea Premium; la ficha de EE. UU. muestra $5.99 y Premium a $1.99 al mes o $12.99 al año. La página de producto del creador dice «$5.99 once, with no subscription», su página de ayuda incluye Haplo AI entre las compras únicas sin suscripción, su guía para Mac (actualizada el 31 de octubre de 2026) dice lo mismo, y la descripción de la tienda dice «One-time purchase. No subscription.»",
          "Ese mismo día, otras tiendas también indicaban un precio de compra (6,99 € en Alemania, 1.000 ¥ en Japón, 9.900 ₩ en Corea, R$ 39,90 en Brasil) y dos importes Premium propios, y la tienda francesa no incluía la app. Los precios pueden cambiar. Según el creador, una compra cubre iPhone, iPad y Mac."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones indicadas por el creador",
        "content": [
          "**Todo lo siguiente procede de la descripción de la App Store, el sitio del creador y sus guías; nada se probó.**"
        ],
        "items": [
          "**Chat y código.** Respuestas en streaming, cambio de modelo por conversación, un prompt de sistema propio, ajustes de longitud de respuesta y creatividad, y ayuda con código sin conexión.",
          "**Entrada de imágenes.** Adjunta una foto y pregunta sobre ella; el creador dice que se lee en el dispositivo.",
          "**Generación y edición de imágenes.** Generación local de imágenes; la ficha describe además el inpainting con una máscara dibujada.",
          "**Herramientas.** Búsqueda web, Mapas, Navegador, Calendario, Salud y gráficos; en un Mac, un iPhone 16 Pro o Pro Max o cualquier iPhone 17, «Automatic Tools» (activado por defecto) puede elegir una por ti.",
          "**Idiomas.** La ficha muestra inglés y otros 14 idiomas."
        ],
        "note": "La página de producto del creador también describe la generación de vídeo en el dispositivo y dice que necesita 12 GB de memoria (un iPhone 17 Pro o un Mac con 16 GB o más); la descripción de la App Store no la menciona y PromptQuorum no pudo confirmarla."
      },
      "devicesAndModels": {
        "id": "devices-models",
        "title": "Dispositivos y modelos",
        "columns": [
          "Memoria del equipo",
          "Ejemplos",
          "Modelos de texto"
        ],
        "rows": [
          {
            "Memoria del equipo": "4 GB (iPhone)",
            "Ejemplos": "iPhone 13, 13 mini, SE (2022)",
            "Modelos de texto": "Seis, hasta 1 GB aprox.; sugiere Qwen3.5-0.8B"
          },
          {
            "Memoria del equipo": "6 GB (iPhone)",
            "Ejemplos": "Familia iPhone 14, 15, 15 Plus",
            "Modelos de texto": "Añade Qwen3.5-2B, SmolLM3-3B, Ministral-3 3B"
          },
          {
            "Memoria del equipo": "8 GB (iPhone)",
            "Ejemplos": "iPhone 15 Pro, familia 16, 17",
            "Modelos de texto": "Añade Phi-4-mini y Qwen3-4B (2.5 GB)"
          },
          {
            "Memoria del equipo": "12 GB (iPhone)",
            "Ejemplos": "iPhone 17 Pro, Pro Max, Air",
            "Modelos de texto": "Añade Qwen3.5-4B y Qwen3.5-9B (5.3 GB)"
          },
          {
            "Memoria del equipo": "8 GB (Mac)",
            "Ejemplos": "Mac con Apple silicon",
            "Modelos de texto": "13 de 16 modelos, archivos de hasta 2.5 GB"
          },
          {
            "Memoria del equipo": "16 o 24 GB (Mac)",
            "Ejemplos": "Mac con Apple silicon",
            "Modelos de texto": "15 de 16, hasta Qwen3.5-9B (5.3 GB)"
          },
          {
            "Memoria del equipo": "32 GB o más (Mac)",
            "Ejemplos": "Mac con Apple silicon",
            "Modelos de texto": "Los 16, incl. Qwen3.6-27B (16.5 GB)"
          }
        ],
        "note": "Según las guías del creador: las filas de iPhone proceden de su guía para iPhone (actualizada el 31 de octubre de 2026, con tamaños de memoria que el creador toma de MacRumors) y las de Mac, de su guía para Mac, escrita para la versión 2.5, que sugiere Qwen3-4B en cualquier Mac. Los modelos que no caben aparecen atenuados y marcados «Incompatible with device». Versiones posteriores pueden listar otros modelos; PromptQuorum no abrió la app."
      },
      "privacy": {
        "id": "privacy",
        "title": "Política de privacidad y flujo de datos",
        "content": [
          "**La etiqueta de privacidad de la App Store dice «Datos no recopilados», que Apple marca como no verificado por Apple, y la política del creador (en vigor desde el 15 de noviembre de 2026) dice que Haplo AI no envía nada sobre ti a Haplo y no contiene SDK de analítica ni de publicidad.** Los chats y las imágenes generadas se guardan en el dispositivo, y la política dice que Haplo no usa tu contenido para entrenar ningún modelo; como excepción cita el contenido que las herramientas de búsqueda web, mapas y navegador envían a otros servicios.",
          "Los datos salen del dispositivo de estas formas: las descargas de modelos desde Hugging Face, que ve la solicitud de descarga y tu dirección IP pero no tus mensajes; una consulta de la lista de modelos a haploapp.com con el tipo de dispositivo, los números de versión de la app y la memoria del equipo; y las herramientas. La búsqueda web va a DuckDuckGo (a Bing si falla) y carga las primeras páginas de resultados, Mapas envía un término de búsqueda más tu ubicación o un lugar indicado a Apple, y la herramienta Navegador visita los sitios que necesita una tarea y puede rellenar y enviar sus formularios. Cuando una respuesta cita fuentes web, el servicio de iconos de Google carga los logotipos de los sitios y ve así sus nombres. Las herramientas envían contenido al exterior cada vez que se ejecutan, también cuando «Automatic Tools» inicia una. Los datos de salud se pueden leer para que preguntes por ellos; según la política, permanecen en el dispositivo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "La etiqueta y la política son declaraciones del creador. La app es de código cerrado y PromptQuorum no ha inspeccionado el tráfico de red. La descripción de la tienda aconseja mantener desactivadas las herramientas en línea en una sesión sin conexión; en cambio, la descripción de la tienda española dice «sin rastreo, sin nube, sin terceros» y no menciona la excepción de las herramientas en línea que sí indican la ficha de EE. UU. y la política. Comprueba qué sale del dispositivo antes de enviar mensajes sensibles a las herramientas."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de iPhone y Mac que quieren una app de chat sin conexión ya lista,** sin Terminal.",
          "**Quienes quieren chat, entrada de imágenes y generación de imágenes en una sola app.**",
          "**Usuarios que quieren una sola compra para iPhone, iPad y Mac.**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Comportamiento real.** No se midió la calidad de las respuestas, la velocidad, el uso sin conexión, la batería ni el almacenamiento.",
          "**Precio y suscripción.** La ficha y el creador discrepan (consulta Precio); no se indicó qué desbloquea Premium y PromptQuorum no compró la app.",
          "**Lista de modelos.** La descripción de la tienda nombra Gemma 2B, Phi-3 Mini, Mistral 7B y Llama 3, mientras que el sitio y las guías nombran otros modelos; esta reseña sigue las guías del creador.",
          "**Generación de vídeo.** Descrita solo en la página de producto del creador; no confirmada en la ficha de la tienda.",
          "**Código fuente.** La app es de código cerrado; la página de código abierto del creador lista paquetes Swift y componentes en el dispositivo como Mirage, pero ningún repositorio de Haplo AI."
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
            "Plataformas": "iOS, Android",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Chat de código abierto en el dispositivo con su propia biblioteca de modelos"
          },
          {
            "App": "[Private Mind](/es/power-local-llm/private-mind-review)",
            "Plataformas": "iOS, Android",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Chat sin conexión de código abierto con preguntas sobre documentos en el dispositivo"
          },
          {
            "App": "[LM Mini](/es/power-local-llm/lm-mini-review)",
            "Plataformas": "iOS, macOS",
            "Precio / licencia": "Gratis + compras / Código cerrado",
            "Diferencia clave": "Combina modelos en el dispositivo con tu propio servidor LM Studio u Ollama"
          },
          {
            "App": "[Frankly AI](/es/power-local-llm/frankly-ai-review)",
            "Plataformas": "iOS, iPadOS",
            "Precio / licencia": "Gratis + Pro / Código cerrado",
            "Diferencia clave": "Chat para iPhone con personas por tarea y límite diario gratuito"
          },
          {
            "App": "[Ollama](/es/power-local-llm/ollama-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Servidor local de modelos que otras apps pueden usar; Haplo AI no sirve a otras apps, según su guía para Mac"
          },
          {
            "App": "[LM Studio](/es/power-local-llm/lm-studio-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / Propietaria",
            "Diferencia clave": "App de escritorio con explorador de modelos y servidor local para otras herramientas"
          }
        ],
        "note": "Los datos de los competidores cambian a menudo; comprueba el precio, la licencia y las plataformas actuales en la ficha de cada app."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Haplo AI necesita una cuenta?",
            "a": "No. El sitio y la política del creador dicen que no hay cuenta; las compras pasan por tu ID de Apple."
          },
          {
            "q": "¿Haplo AI funciona sin internet?",
            "a": "Una vez descargado el modelo, el chat se ejecuta en el dispositivo. Las herramientas de búsqueda web, mapas y navegador necesitan conexión por diseño."
          },
          {
            "q": "¿La versión para Mac es la app de iPhone?",
            "a": "La guía del creador dice que es una app nativa de macOS, no la app de iPhone ejecutándose en el Mac, y requiere macOS 15.0 y un chip M1 o superior."
          },
          {
            "q": "¿Funcionará Haplo AI en un iPhone antiguo?",
            "a": "La guía del creador solo ofrece modelos que caben en la memoria del teléfono, seis pequeños en los iPhone de 4 GB. Una [valoración de EE. UU. del 19 de septiembre de 2025](https://apps.apple.com/us/app/haplo-ai-offline-private-ai/id6746702574?see-all=reviews) cuenta cierres y respuestas lentas en un iPhone 13, y la respuesta del desarrollador sugiere bajar el ajuste «Processing Power»."
          },
          {
            "q": "¿Pueden otras apps usar los modelos de Haplo AI?",
            "a": "No. La guía para Mac del creador marca a Haplo AI como una app que no sirve a otras apps, a diferencia de Ollama y LM Studio."
          },
          {
            "q": "¿Hay versión para Android?",
            "a": "Todavía no. La página de ayuda del creador dice que sus apps están disponibles por ahora exclusivamente en iOS y macOS y que valora Android según la demanda de los usuarios."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Haplo AI reúne modelos abiertos, entrada de imágenes y generación de imágenes para iPhone y Mac, y recibió cuatro actualizaciones entre el 22 de octubre y el 8 de noviembre de 2026, la última la versión 2.9. Sus límites son el código cerrado, solo 78 valoraciones en EE. UU., una duda sobre la suscripción que la ficha y el creador responden de forma distinta y herramientas que envían datos al exterior. Encaja con quien quiere un asistente sin conexión ya listo; quien necesite código abierto debería comparar [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) o [Private Mind](/es/power-local-llm/private-mind-review)."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Haplo AI en la App Store](https://apps.apple.com/us/app/id6746702574) — descripción, historial de versiones, compras dentro de la app, etiqueta de privacidad, requisitos y valoraciones, comprobados el 22 de diciembre de 2026.",
          "Fichas de las tiendas de [EE. UU.](https://apps.apple.com/us/app/id6746702574), [Alemania](https://apps.apple.com/de/app/id6746702574), [España](https://apps.apple.com/es/app/id6746702574), [Japón](https://apps.apple.com/jp/app/id6746702574), [Corea](https://apps.apple.com/kr/app/id6746702574) y [Brasil](https://apps.apple.com/br/app/id6746702574) — precios y valoraciones locales, comprobados el 22 de diciembre de 2026.",
          "[Página de producto de Haplo AI](https://www.haploapp.com/haplo_ai) — lista de funciones, declaración de precio y ejemplos de modelos del creador.",
          "[Política de privacidad de Haplo](https://www.haploapp.com/PrivacyPolicy) — qué recoge cada app; en vigor desde el 15 de noviembre de 2026.",
          "[Página de ayuda de Haplo](https://www.haploapp.com/help), [Acerca de](https://www.haploapp.com/about) y [código abierto](https://www.haploapp.com/open-source) — compras únicas, respuesta sobre Android, descripción de la empresa y componentes publicados (en inglés).",
          "[Cómo ejecutar IA sin conexión en tu iPhone](https://www.haploapp.com/blog/run-ai-offline-on-iphone) — guía del creador sobre el catálogo de modelos y las herramientas, actualizada el 31 de octubre de 2026 (en inglés).",
          "[Cómo ejecutar un LLM en local en un Mac](https://www.haploapp.com/blog/run-llm-locally-on-mac) — guía para Mac del creador, actualizada el 31 de octubre de 2026 y escrita para la versión 2.5 (en inglés).",
          "[Datos de consulta de Apple sobre Haplo AI](https://itunes.apple.com/lookup?id=6746702574&country=es) — vendedor, versión, fechas de publicación, sistema mínimo y precio, comprobados el 22 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — un cliente de chat gratuito y de código abierto en el dispositivo para iOS y Android.",
          "[Reseña de Private Mind](/es/power-local-llm/private-mind-review) — una app de chat sin conexión gratuita con licencia MIT.",
          "[Reseña de LM Mini](/es/power-local-llm/lm-mini-review) — una app de chat para iPhone que también se conecta a tu propio servidor de modelos.",
          "[Reseña de LLM Hub](/es/power-local-llm/llm-hub-review) — una app de chat con modelos en el dispositivo para Android e iOS.",
          "[Las mejores apps de LLM locales para iPhone en 2026](/es/power-local-llm/best-local-llm-apps-iphone-2026) — el resumen más amplio para iPhone."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-24",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Mobile & Edge LLMs",
    "heroImage": "/images/haplo-ai-review-hero-fr.webp",
    "title": "Test de Haplo AI : appli de chat et d’images hors ligne pour iPhone et Mac",
    "seoTitle": "Test de Haplo AI : chat IA hors ligne sur iPhone et Mac",
    "intro": "Haplo AI est une application pour iPhone, iPad et Mac éditée par Haplo, LLC, qui se décrit comme une entreprise de logiciels indépendante fondée en 2021. Selon sa fiche App Store et son éditeur, vous téléchargez des modèles de langage ouverts et exécutez chat, entrée d’images et génération d’images sur l’appareil, sans compte. Ce test reprend la fiche du store, le site de l’éditeur, sa politique de confidentialité et deux guides de son blog, consultés le 22 décembre 2026.",
    "metaDescription": "Test de Haplo AI : appli iPhone, iPad et Mac qui exécute chat et images avec des modèles ouverts sur l’appareil. Prix, confidentialité, doutes.",
    "twitterDescription": "Test de Haplo AI : une appli iPhone et Mac à code fermé qui exécute des modèles ouverts sur l’appareil. Ce que disent la fiche, l’éditeur et sa politique de confidentialité, et où les sources divergent.",
    "audience": "Utilisateurs d’iPhone et de Mac qui veulent savoir si Haplo AI fonctionne vraiment sur l’appareil, ce qu’elle coûte et quelles affirmations de confidentialité les sources étayent.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Haplo AI review",
    "targetKeywords": [
      "test haplo ai",
      "haplo ai iphone",
      "ia hors ligne iphone",
      "chat ia privé mac",
      "llm sur l’appareil ios",
      "exécuter un llm hors ligne iphone",
      "haplo ai vs pocketpal"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac"
    ],
    "leadAnswerBlock": "**Haplo AI est une appli iPhone, iPad et Mac à code fermé qui, selon son éditeur, exécute des modèles ouverts de chat et d’images sur l’appareil, sans compte.** **Vérifiez d’abord le prix : la fiche affiche des achats Premium intégrés, alors que l’éditeur dit qu’il n’y a pas d’abonnement.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Haplo AI tourne-t-elle sur mon appareil ?",
        "answer": "Selon son éditeur, oui : après un téléchargement unique du modèle depuis Hugging Face, les conversations et les images générées restent sur l’iPhone ou le Mac. PromptQuorum n’a pas testé l’appli, et ses outils de recherche web, de cartes et de navigateur envoient bien des données à l’extérieur quand ils s’exécutent.",
        "bullets": [
          "Sur l’[App Store](https://apps.apple.com/us/app/id6746702574), version 2.9 du 8 novembre 2026, pour iOS ou iPadOS 17.0 et ultérieur, et macOS 15.0 et ultérieur avec une puce Apple M1 ou plus récente.",
          "Premium : la fiche du store affiche deux achats intégrés Premium sans dire ce qu’ils débloquent ; voir Tarifs.",
          "Selon la politique de confidentialité de l’éditeur, aucun serveur Haplo ne reçoit vos requêtes."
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
        "label": "Qu’est-ce que Haplo AI ?",
        "anchor": "what-is-haplo-ai"
      },
      {
        "label": "Où tournent vos conversations",
        "anchor": "where-it-runs"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Tarifs",
        "anchor": "pricing"
      },
      {
        "label": "Fonctions annoncées par l’éditeur",
        "anchor": "key-features"
      },
      {
        "label": "Appareils et modèles",
        "anchor": "devices-models"
      },
      {
        "label": "Politique de confidentialité et flux de données",
        "anchor": "privacy"
      },
      {
        "label": "À qui s’adresse l’appli",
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
            "text": "Haplo AI est une appli de chat à code fermé pour iPhone, iPad et Mac qui télécharge des modèles de langage ouverts et les exécute sur l’appareil, sans exiger de compte."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’installez depuis l’App Store, téléchargez un modèle adapté à votre appareil et discutez. L’éditeur annonce aussi l’entrée d’images, la génération d’images et des outils facultatifs comme la recherche web, qui envoient des données à l’extérieur quand ils s’exécutent."
          }
        ],
        "items": [
          "Éditeur : Haplo, LLC, selon sa page À propos une entreprise de logiciels indépendante fondée en 2021 ; Haplo AI est sortie le 3 juin 2025, compte 25 versions listées et a été mise à jour pour la dernière fois le 8 novembre 2026 (version 2.9).",
          "Audience : l’App Store américain affiche 78 notes d’une moyenne de 4,0, et les stores allemand, espagnol, japonais, coréen et brésilien n’en affichent que 1 à 7 chacun, trop peu pour juger.",
          "Modèles : les guides de l’éditeur citent des modèles ouverts comme Qwen, Phi, Ministral et SmolLM, ainsi que des modèles d’image Stable Diffusion et un petit modèle de vision.",
          "Plateformes : une seule fiche App Store couvre iPhone, iPad, Mac et Apple Vision ; la version Mac exige une puce Apple silicon."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce test s’appuie sur la fiche App Store, les données de recherche d’Apple, le site, la politique de confidentialité et deux guides de blog de l’éditeur, consultés le 22 décembre 2026. Il n’a comporté ni essai concret, ni inspection du réseau, ni benchmark."
          }
        ]
      },
      "overview": {
        "id": "what-is-haplo-ai",
        "title": "Qu’est-ce que Haplo AI ?",
        "content": [
          "**Haplo AI est une appli de chat pour iPhone, iPad et Mac qui télécharge des modèles de langage ouverts et les exécute sur l’appareil.** Le titre sur l’App Store américain est « Haplo AI: Offline & Private AI » ; le store allemand l’appelle « Haplo KI: Private & Offline KI ». L’éditeur, Haplo, LLC, se décrit comme une entreprise de logiciels indépendante, fondée en 2021, qui crée des applis natives en Swift pour iPhone, iPad, Mac et Apple Watch.",
          "Haplo AI est l’une des applis de l’éditeur. Haplo AI Investing, une appli d’analyse boursière de la même entreprise, est un autre produit."
        ]
      },
      "whereItRuns": {
        "id": "where-it-runs",
        "title": "Où tournent vos conversations",
        "content": [
          "**L’éditeur décrit Haplo AI comme locale : les modèles s’exécutent sur l’appareil et les conversations y sont enregistrées, sans serveur Haplo entre les deux.**"
        ],
        "items": [
          "**Modèles.** Téléchargés une fois depuis Hugging Face. Les guides de l’éditeur décrivent un catalogue d’environ 100 Mo à environ 5.7 Go sur iPhone, filtré selon la mémoire de l’appareil, avec des modèles comme Qwen, Phi-4-mini, Ministral 3 et SmolLM, exécutés en fichiers GGUF 4 bits avec llama.cpp.",
          "**Le modèle d’Apple.** Selon le guide iPhone de l’éditeur, sur un iPhone avec Apple Intelligence sous iOS 26 ou ultérieur, l’appli affiche le modèle d’Apple sous le nom « Apple Intelligence » dans son sélecteur de modèles, prêt une fois Apple Intelligence activée ; selon son guide Mac, elle peut aussi utiliser le modèle d’Apple sur l’appareil sous macOS 26 ou ultérieur avec Apple Intelligence activée.",
          "**Images.** L’entrée d’images utilise un petit modèle de vision. La génération utilise des modèles comme Stable Diffusion 2.1 Base et 1.5 et, sur les téléphones avec 8 Go de RAM ou plus, de plus grands comme Z-Image-Turbo.",
          "**Ce qui passe en ligne.** Les téléchargements de modèles et les outils traités dans la section confidentialité."
        ],
        "note": "Ces informations proviennent du site de l’éditeur et de deux guides de son blog qui décrivent le code de l’appli ; PromptQuorum n’a pas ouvert l’appli."
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "columns": [
          "Plateforme",
          "Où l’obtenir"
        ],
        "rows": [
          {
            "Plateforme": "iPhone et iPad",
            "Où l’obtenir": "[App Store](https://apps.apple.com/us/app/id6746702574)"
          },
          {
            "Plateforme": "Mac",
            "Où l’obtenir": "[Mac App Store](https://apps.apple.com/us/app/id6746702574)"
          },
          {
            "Plateforme": "Android et Windows",
            "Où l’obtenir": "Aucune version trouvée"
          },
          {
            "Plateforme": "Site web",
            "Où l’obtenir": "[haploapp.com/haplo_ai](https://www.haploapp.com/haplo_ai)"
          },
          {
            "Plateforme": "Politique de confidentialité",
            "Où l’obtenir": "[Politique de confidentialité de Haplo](https://www.haploapp.com/PrivacyPolicy)"
          }
        ],
        "note": "iPhone et iPad: iOS ou iPadOS 17.0 et ultérieur ; une fiche universelle. Mac: même fiche ; macOS 15.0 et ultérieur et puce Apple M1 ou plus récente. Site web: page produit de l’éditeur. Politique de confidentialité: en vigueur depuis le 15 novembre 2026. Version examinée : 2.9, publiée le 8 novembre 2026 ; c’est la mise à jour la plus récente de l’appli, aucun avertissement d’abandon ne s’applique donc. Les notes de la version actuelle mentionnent la correction d’un plantage quand un modèle téléchargé commence sa première réponse, un écran des nouveautés après les grosses mises à jour et la fin des demandes de notation ; les entrées de l’historique des versions ne portent qu’une note générique sur des corrections et des améliorations."
      },
      "pricing": {
        "id": "pricing",
        "title": "Tarifs",
        "content": [
          "**La fiche du store et l’éditeur divergent sur l’existence d’un abonnement : consultez la fiche avant d’acheter.** Le 22 décembre 2026, la fiche américaine affichait un prix d’achat de 5,99 $ et deux achats intégrés nommés Haplo AI Premium, 1,99 $ par mois et 12,99 $ par an, sans dire ce que Premium débloque. La page produit de l’éditeur dit « $5.99 once, with no subscription », sa page d’aide range Haplo AI parmi les achats uniques sans abonnement, son guide Mac (mis à jour le 31 octobre 2026) dit la même chose, et la description du store dit « One-time purchase. No subscription. »",
          "Le même jour, d’autres storefronts affichaient aussi un prix d’achat (6,99 € en Allemagne et en Espagne, 1 000 ¥ au Japon, 9 900 ₩ en Corée, R$ 39,90 au Brésil) et deux montants Premium qui leur sont propres, et le store français ne proposait pas l’appli. Les prix peuvent changer. Selon l’éditeur, un seul achat couvre iPhone, iPad et Mac."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions annoncées par l’éditeur",
        "content": [
          "**Tout ce qui suit provient de la description App Store, du site de l’éditeur et de ses guides ; rien n’a été testé.**"
        ],
        "items": [
          "**Chat et code.** Réponses en streaming, changement de modèle par conversation, prompt système personnalisé, réglages de longueur des réponses et de créativité, et aide au code hors ligne.",
          "**Entrée d’images.** Joignez une photo et posez une question ; selon l’éditeur, elle est lue sur l’appareil.",
          "**Génération et retouche d’images.** Génération d’images en local ; la fiche décrit aussi l’inpainting avec un masque dessiné.",
          "**Outils.** Recherche web, Plans, navigateur, Calendrier, Santé et graphiques ; sur un Mac, un iPhone 16 Pro ou Pro Max ou n’importe quel iPhone 17, « Automatic Tools » (activé par défaut) peut en choisir un pour vous.",
          "**Langues.** La fiche affiche l’anglais et 14 autres langues."
        ],
        "note": "La page produit de l’éditeur décrit aussi la génération de vidéo sur l’appareil et indique qu’elle demande 12 Go de mémoire (un iPhone 17 Pro ou un Mac avec 16 Go ou plus) ; la description de l’App Store n’en parle pas et PromptQuorum n’a pas pu la confirmer."
      },
      "devicesAndModels": {
        "id": "devices-models",
        "title": "Appareils et modèles",
        "columns": [
          "Mémoire de l’appareil",
          "Exemples",
          "Modèles de texte proposés"
        ],
        "rows": [
          {
            "Mémoire de l’appareil": "4 Go (iPhone)",
            "Exemples": "iPhone 13, 13 mini, SE (2022)",
            "Modèles de texte proposés": "Six, jusqu’à 1 Go env. ; Qwen3.5-0.8B conseillé"
          },
          {
            "Mémoire de l’appareil": "6 Go (iPhone)",
            "Exemples": "Gamme iPhone 14, 15, 15 Plus",
            "Modèles de texte proposés": "Ajoute Qwen3.5-2B, SmolLM3-3B, Ministral-3 3B"
          },
          {
            "Mémoire de l’appareil": "8 Go (iPhone)",
            "Exemples": "iPhone 15 Pro, gamme 16, 17",
            "Modèles de texte proposés": "Ajoute Phi-4-mini et Qwen3-4B (2.5 Go)"
          },
          {
            "Mémoire de l’appareil": "12 Go (iPhone)",
            "Exemples": "iPhone 17 Pro, Pro Max, Air",
            "Modèles de texte proposés": "Ajoute Qwen3.5-4B et Qwen3.5-9B (5.3 Go)"
          },
          {
            "Mémoire de l’appareil": "8 Go (Mac)",
            "Exemples": "Mac Apple silicon",
            "Modèles de texte proposés": "13 modèles sur 16, fichiers jusqu’à 2.5 Go"
          },
          {
            "Mémoire de l’appareil": "16 ou 24 Go (Mac)",
            "Exemples": "Mac Apple silicon",
            "Modèles de texte proposés": "15 sur 16, jusqu’à Qwen3.5-9B (5.3 Go)"
          },
          {
            "Mémoire de l’appareil": "32 Go ou plus (Mac)",
            "Exemples": "Mac Apple silicon",
            "Modèles de texte proposés": "Les 16, dont Qwen3.6-27B (16.5 Go)"
          }
        ],
        "note": "Selon les guides de l’éditeur : les lignes iPhone viennent de son guide iPhone (mis à jour le 31 octobre 2026, avec des tailles de mémoire que l’éditeur reprend de MacRumors), les lignes Mac de son guide Mac, écrit pour la version 2.5, qui conseille Qwen3-4B sur tous les Mac. Les modèles qui ne tiennent pas sont grisés et marqués « Incompatible with device ». Les versions suivantes peuvent lister d’autres modèles ; PromptQuorum n’a pas ouvert l’appli."
      },
      "privacy": {
        "id": "privacy",
        "title": "Politique de confidentialité et flux de données",
        "content": [
          "**L’étiquette de confidentialité de l’App Store indique « Données non collectées », ce qu’Apple signale comme non vérifié par Apple, et la politique de l’éditeur (en vigueur depuis le 15 novembre 2026) dit que Haplo AI n’envoie rien sur vous à Haplo et ne contient aucun SDK d’analyse ni de publicité.** Les conversations et les images générées sont enregistrées sur l’appareil, et la politique dit que Haplo n’utilise pas votre contenu pour entraîner un modèle ; elle cite comme exception le contenu que les outils de recherche web, de cartes et de navigateur envoient à d’autres services.",
          "Des données quittent l’appareil de ces façons : les téléchargements de modèles depuis Hugging Face, qui voit la demande de téléchargement et votre adresse IP mais pas vos requêtes ; une demande de liste de modèles à haploapp.com avec le type d’appareil, les numéros de version de l’appli et la mémoire de l’appareil ; et les outils. La recherche web passe par DuckDuckGo (Bing en cas d’échec) et charge les premières pages de résultats, Cartes envoie un terme de recherche plus votre position ou un lieu nommé à Apple, et l’outil Navigateur visite les sites dont une tâche a besoin et peut remplir et envoyer leurs formulaires. Quand une réponse cite des sources web, le service d’icônes de Google charge les logos des sites et voit donc leurs noms. Les outils envoient du contenu à l’extérieur à chaque exécution, y compris quand « Automatic Tools » en lance un. Les données de santé peuvent être lues pour que vous puissiez les interroger ; selon la politique, elles restent sur l’appareil."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "L’étiquette et la politique sont des déclarations de l’éditeur. L’appli est à code fermé et PromptQuorum n’a pas inspecté le trafic réseau. La description du store conseille de laisser les outils en ligne désactivés pour une session hors ligne ; vérifiez ce qui quitte l’appareil avant d’envoyer des requêtes sensibles aux outils. Les descriptions des stores allemand, espagnol, japonais, coréen et brésilien disent qu’il n’y a ni suivi, ni cloud, ni accès de tiers, sans mentionner l’exception des outils en ligne que signalent la fiche américaine et la politique."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui s’adresse l’appli",
        "items": [
          "**Les utilisateurs d’iPhone et de Mac qui veulent une appli de chat hors ligne prête à l’emploi,** sans Terminal.",
          "**Ceux qui veulent chat, entrée d’images et génération d’images dans une seule appli.**",
          "**Les utilisateurs qui veulent un seul achat pour iPhone, iPad et Mac.**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Comportement réel.** Qualité des réponses, vitesse, usage hors ligne, batterie et stockage n’ont pas été mesurés.",
          "**Prix et abonnement.** La fiche et l’éditeur divergent (voir Tarifs) ; ce que Premium débloque n’est pas indiqué et PromptQuorum n’a pas acheté l’appli.",
          "**Liste de modèles.** La description du store cite Gemma 2B, Phi-3 Mini, Mistral 7B et Llama 3, alors que le site et les guides citent d’autres modèles ; ce test suit les guides de l’éditeur.",
          "**Génération de vidéo.** Décrite uniquement sur la page produit de l’éditeur ; non confirmée sur la fiche du store.",
          "**Code source.** L’appli est à code fermé ; la page open source de l’éditeur liste des paquets Swift et des composants sur l’appareil comme Mirage, mais aucun dépôt pour Haplo AI elle-même."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Appli",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "Appli": "[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)",
            "Plateformes": "iOS, Android",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Chat open source sur l’appareil avec sa propre bibliothèque de modèles"
          },
          {
            "Appli": "[Private Mind](/fr/power-local-llm/private-mind-review)",
            "Plateformes": "iOS, Android",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Chat hors ligne open source avec questions sur documents sur l’appareil"
          },
          {
            "Appli": "[LM Mini](/fr/power-local-llm/lm-mini-review)",
            "Plateformes": "iOS, macOS",
            "Prix / licence": "Gratuit + achats / Code fermé",
            "Différence clé": "Associe des modèles sur l’appareil à votre propre serveur LM Studio ou Ollama"
          },
          {
            "Appli": "[Frankly AI](/fr/power-local-llm/frankly-ai-review)",
            "Plateformes": "iOS, iPadOS",
            "Prix / licence": "Gratuit + Pro / Code fermé",
            "Différence clé": "Chat iPhone avec personas par tâche et limite quotidienne gratuite"
          },
          {
            "Appli": "[Ollama](/fr/power-local-llm/ollama-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Serveur de modèles local que d’autres applis peuvent utiliser ; Haplo AI ne sert pas d’autres applis, selon son guide Mac"
          },
          {
            "Appli": "[LM Studio](/fr/power-local-llm/lm-studio-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / Propriétaire",
            "Différence clé": "Appli de bureau avec navigateur de modèles et serveur local pour d’autres outils"
          }
        ],
        "note": "Les informations sur les concurrents changent souvent ; vérifiez le prix, la licence et les plateformes actuels sur la fiche de chaque appli."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Haplo AI exige-t-elle un compte ?",
            "a": "Non. Le site et la politique de l’éditeur indiquent qu’il n’y a pas de compte ; les achats passent par votre identifiant Apple."
          },
          {
            "q": "Haplo AI fonctionne-t-elle sans internet ?",
            "a": "Une fois le modèle téléchargé, le chat s’exécute sur l’appareil. Les outils de recherche web, de cartes et de navigateur ont besoin d’une connexion par conception."
          },
          {
            "q": "La version Mac est-elle l’appli iPhone ?",
            "a": "Le guide de l’éditeur indique qu’il s’agit d’une appli macOS native, et non de l’appli iPhone exécutée sur un Mac ; elle exige macOS 15.0 et une puce M1 ou plus récente."
          },
          {
            "q": "Haplo AI fonctionnera-t-elle sur un ancien iPhone ?",
            "a": "Le guide de l’éditeur ne propose que des modèles qui tiennent dans la mémoire du téléphone, six petits sur les iPhone de 4 Go. Un [avis américain du 19 septembre 2025](https://apps.apple.com/us/app/haplo-ai-offline-private-ai/id6746702574?see-all=reviews) signale des plantages et des réponses lentes sur un iPhone 13, et la réponse du développeur suggère de baisser le réglage « Processing Power »."
          },
          {
            "q": "D’autres applis peuvent-elles utiliser les modèles de Haplo AI ?",
            "a": "Non. Le guide Mac de l’éditeur indique que Haplo AI ne sert pas d’autres applis, contrairement à Ollama et LM Studio."
          },
          {
            "q": "Existe-t-il une version Android ?",
            "a": "Pas encore. La page d’aide de l’éditeur indique que ses applis sont actuellement disponibles exclusivement sur iOS et macOS et qu’il envisage Android selon la demande des utilisateurs."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Haplo AI réunit modèles ouverts, entrée d’images et génération d’images pour iPhone et Mac, et a reçu quatre mises à jour entre le 22 octobre et le 8 novembre 2026, la dernière étant la version 2.9. Ses limites : le code fermé, seulement 78 notes américaines, une question d’abonnement à laquelle la fiche et l’éditeur répondent différemment, et des outils qui envoient des données à l’extérieur. Elle convient à qui veut un assistant hors ligne prêt à l’emploi ; qui a besoin de l’open source comparera [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) ou [Private Mind](/fr/power-local-llm/private-mind-review)."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Haplo AI sur l’App Store](https://apps.apple.com/us/app/id6746702574) — description, historique des versions, achats intégrés, étiquette de confidentialité, prérequis et notes, consultés le 22 décembre 2026.",
          "Fiches des stores des [États-Unis](https://apps.apple.com/us/app/id6746702574), d’[Allemagne](https://apps.apple.com/de/app/id6746702574), d’[Espagne](https://apps.apple.com/es/app/id6746702574), du [Japon](https://apps.apple.com/jp/app/id6746702574), de [Corée](https://apps.apple.com/kr/app/id6746702574) et du [Brésil](https://apps.apple.com/br/app/id6746702574) — prix et notes locaux, consultés le 22 décembre 2026.",
          "[Page produit de Haplo AI](https://www.haploapp.com/haplo_ai) — liste de fonctions, mention du prix et exemples de modèles de l’éditeur.",
          "[Politique de confidentialité de Haplo](https://www.haploapp.com/PrivacyPolicy) — ce que collecte chaque appli ; en vigueur depuis le 15 novembre 2026.",
          "[Page d’aide de Haplo](https://www.haploapp.com/help), [page À propos](https://www.haploapp.com/about) et [page open source](https://www.haploapp.com/open-source) — achats uniques, réponse sur Android, description de l’entreprise et composants publiés (en anglais).",
          "[Comment exécuter l’IA hors ligne sur votre iPhone](https://www.haploapp.com/blog/run-ai-offline-on-iphone) — guide de l’éditeur sur le catalogue de modèles et les outils, mis à jour le 31 octobre 2026 (en anglais).",
          "[Comment exécuter un LLM en local sur un Mac](https://www.haploapp.com/blog/run-llm-locally-on-mac) — guide Mac de l’éditeur, mis à jour le 31 octobre 2026 et écrit pour la version 2.5 (en anglais).",
          "[Données de recherche d’Apple sur Haplo AI](https://itunes.apple.com/lookup?id=6746702574&country=us) — vendeur, version, dates de sortie, système minimal et prix, consultés le 22 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — un client de chat gratuit et open source sur l’appareil pour iOS et Android.",
          "[Test de Private Mind](/fr/power-local-llm/private-mind-review) — une appli de chat hors ligne gratuite sous licence MIT.",
          "[Test de LM Mini](/fr/power-local-llm/lm-mini-review) — une appli de chat pour iPhone qui se connecte aussi à votre propre serveur de modèles.",
          "[Test de LLM Hub](/fr/power-local-llm/llm-hub-review) — une appli de chat avec modèles sur l’appareil pour Android et iOS.",
          "[Les meilleures applis de LLM locaux pour iPhone en 2026](/fr/power-local-llm/best-local-llm-apps-iphone-2026) — le panorama plus large pour iPhone."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-24",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Mobile & Edge LLMs",
    "heroImage": "/images/haplo-ai-review-hero-ja.webp",
    "title": "Haplo AIレビュー：iPhoneとMacで使えるオフラインのチャット・画像アプリ",
    "seoTitle": "Haplo AIレビュー：iPhone・Mac向けオフラインAI",
    "intro": "Haplo AIは、自らを2021年創業の独立系ソフトウェア会社と説明するHaplo, LLCが公開するiPhone・iPad・Mac向けアプリです。App Storeの掲載情報と開発元によると、オープンな言語モデルをダウンロードし、チャット、画像入力、画像生成をアカウントなしで端末内で実行します。本レビューは、ストアの掲載情報、開発元のサイト、プライバシーポリシー、ブログの解説記事2本を2026年12月22日に確認した内容に基づきます。",
    "metaDescription": "Haplo AIレビュー：オープンモデルを端末にダウンロードし、チャットと画像を端末内で実行するiPhone・iPad・Mac向けアプリ。価格、プライバシー、未確認事項。",
    "twitterDescription": "Haplo AIレビュー：オープンモデルを端末内で動かすクローズドソースのiPhone・Macアプリ。掲載情報、開発元、プライバシーポリシーの内容と、情報源が食い違う点を整理します。",
    "audience": "Haplo AIが本当に端末内で動くのか、費用はいくらか、プライバシーに関するどの主張が情報源で裏付けられるのかを知りたいiPhone・Macユーザー向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Haplo AI review",
    "targetKeywords": [
      "Haplo AI レビュー",
      "Haplo AI iPhone",
      "iPhone オフライン AI",
      "Mac プライベート AIチャット",
      "オンデバイス LLM iOS",
      "iPhone LLM オフライン",
      "Haplo AI PocketPal 比較"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac"
    ],
    "leadAnswerBlock": "**Haplo AIはクローズドソースのiPhone・iPad・Mac向けアプリで、開発元によると、オープンなモデルによるチャットと画像の処理をアカウントなしで端末内で実行します。** **まず価格を確認してください。ストアの掲載情報にはPremiumのアプリ内課金が表示されていますが、開発元は定期購入はないと説明しています。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Haplo AIは自分の端末内で動きますか？",
        "answer": "開発元によると、はい。Hugging Faceからモデルを一度ダウンロードすれば、チャットと生成画像はiPhoneまたはMacに留まります。PromptQuorumはアプリを試しておらず、Web検索・マップ・ブラウザのツールは実行時にデータを外部へ送ります。",
        "bullets": [
          "[App Store](https://apps.apple.com/jp/app/id6746702574)で入手でき、バージョンは2026年11月8日公開の2.9、対応はiOS・iPadOS 17.0以降、およびApple M1以降のチップを搭載したmacOS 15.0以降です。",
          "Premium：ストアの掲載情報にはPremiumのアプリ内課金が2種類ありますが、何が解放されるかは書かれていません。「価格」を参照してください。",
          "開発元のプライバシーポリシーによると、Haploのサーバーがプロンプトを受け取ることはありません。"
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
        "label": "Haplo AIとは",
        "anchor": "what-is-haplo-ai"
      },
      {
        "label": "チャットはどこで動くか",
        "anchor": "where-it-runs"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "価格",
        "anchor": "pricing"
      },
      {
        "label": "開発元が挙げる機能",
        "anchor": "key-features"
      },
      {
        "label": "端末とモデル",
        "anchor": "devices-models"
      },
      {
        "label": "プライバシーポリシーとデータの流れ",
        "anchor": "privacy"
      },
      {
        "label": "おすすめできる人",
        "anchor": "who-should-use"
      },
      {
        "label": "確認できなかった点",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合と代替アプリ",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "結論",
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
            "text": "Haplo AIは、オープンな言語モデルをダウンロードしてアカウントなしで端末内で実行する、クローズドソースのiPhone・iPad・Mac向けチャットアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "App Storeからインストールし、端末に合ったモデルをダウンロードしてチャットします。開発元は画像入力、画像生成、Web検索などの任意ツールも挙げていますが、ツールは実行時にデータを外部へ送ります。"
          }
        ],
        "items": [
          "開発元：Haplo, LLC。Aboutページによると2021年創業の独立系ソフトウェア会社で、Haplo AIは2025年6月3日に初公開され、25のバージョンが掲載され、最新の更新は2026年11月8日（バージョン2.9）です。",
          "評価数：米国App Storeでは78件で平均4.0、ドイツ・スペイン・日本・韓国・ブラジルのストアは各1〜7件で、判断するには少なすぎます。",
          "モデル：開発元の解説記事には、Qwen、Phi、Ministral、SmolLMなどのオープンモデルに加え、Stable Diffusionの画像モデルと小型のビジョンモデルが挙げられています。",
          "対応プラットフォーム：1つのApp Storeページで、iPhone、iPad、Mac、Apple Visionに対応します。Mac版にはApple siliconが必要です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューは、App Storeの掲載情報、Appleの検索データ、開発元のサイト、プライバシーポリシー、ブログの解説記事2本を2026年12月22日に確認した内容に基づきます。実機での使用、通信の検査、ベンチマークは行っていません。"
          }
        ]
      },
      "overview": {
        "id": "what-is-haplo-ai",
        "title": "Haplo AIとは",
        "content": [
          "**Haplo AIは、オープンな言語モデルをダウンロードして端末内で実行する、iPhone・iPad・Mac向けのチャットアプリです。** 米国App Storeでのタイトルは「Haplo AI: Offline & Private AI」、ドイツのストアでは「Haplo KI: Private & Offline KI」です。開発元のHaplo, LLCは、2021年創業の独立系ソフトウェア会社で、iPhone・iPad・Mac・Apple Watch向けにSwiftでネイティブアプリを作っていると説明しています。",
          "Haplo AIは開発元の複数のアプリの1つです。同じ会社の株式分析アプリHaplo AI Investingは別の製品です。"
        ]
      },
      "whereItRuns": {
        "id": "where-it-runs",
        "title": "チャットはどこで動くか",
        "content": [
          "**開発元はHaplo AIをローカル動作だと説明しています。モデルは端末内で動き、チャットも端末に保存され、間にHaploのサーバーはありません。**"
        ],
        "items": [
          "**モデル。** Hugging Faceから一度ダウンロードします。開発元の解説記事によると、カタログはiPhoneで約100 MBから約5.7 GBまで、端末のメモリに応じて絞り込まれます。Qwen、Phi-4-mini、Ministral 3、SmolLMなどが、llama.cppで4ビットGGUFファイルとして実行されます。",
          "**Appleのモデル。** 開発元のiPhone向け解説記事によると、iOS 26以降のApple Intelligence対応iPhoneでは、モデル選択画面にApple自身のモデルが「Apple Intelligence」として表示され、Apple Intelligenceをオンにすると使えます。Mac向け解説記事では、macOS 26以降でApple IntelligenceをオンにしたMacでも、Apple自身の端末内モデルを使えるとしています。",
          "**画像。** 画像入力は小型のビジョンモデルを使います。画像生成にはStable Diffusion 2.1 Baseや1.5などを使い、RAM 8 GB以上のスマートフォンではZ-Image-Turboなどの大きなモデルも使えます。",
          "**ネットに出るもの。** モデルのダウンロードと、プライバシーの項で扱うツールです。"
        ],
        "note": "これらの情報は、開発元のサイトと、アプリのコードを説明するブログの解説記事2本によるものです。PromptQuorumはアプリを開いていません。"
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "columns": [
          "プラットフォーム",
          "入手先"
        ],
        "rows": [
          {
            "プラットフォーム": "iPhone・iPad",
            "入手先": "[App Store](https://apps.apple.com/jp/app/id6746702574)"
          },
          {
            "プラットフォーム": "Mac",
            "入手先": "[Mac App Store](https://apps.apple.com/jp/app/id6746702574)"
          },
          {
            "プラットフォーム": "AndroidとWindows",
            "入手先": "ビルドは見つかりませんでした"
          },
          {
            "プラットフォーム": "ウェブサイト",
            "入手先": "[haploapp.com/haplo_ai](https://www.haploapp.com/haplo_ai)"
          },
          {
            "プラットフォーム": "プライバシーポリシー",
            "入手先": "[Haploのプライバシーポリシー](https://www.haploapp.com/PrivacyPolicy)"
          }
        ],
        "note": "iPhone・iPad: iOS・iPadOS 17.0以降、共通の1ページ。Mac: 同じページ。macOS 15.0以降、Apple M1以降のチップ。ウェブサイト: 開発元の製品ページ。プライバシーポリシー: 2026年11月15日施行。確認したバージョン：2.9（2026年11月8日公開）。これがアプリの最新の更新のため、更新停止の警告は付けません。現行バージョンの更新内容には、ダウンロード済みモデルが最初の回答を始めるときのクラッシュの修正、大きな更新後に新機能を表示する画面、起動時の評価依頼の廃止が挙がっています。バージョン履歴の各項目は不具合修正と機能改善という定型文だけです。"
      },
      "pricing": {
        "id": "pricing",
        "title": "価格",
        "content": [
          "**ストアの掲載情報と開発元で定期購入の有無の説明が食い違うため、購入前に掲載情報を確認してください。** 2026年12月22日時点で、日本のストアでは購入価格が¥1,000で、Haplo AI Premiumというアプリ内課金が¥300と¥2,000の2種類表示されていますが、Premiumで何が解放されるかは書かれていません（評価は3件、平均2.3）。米国の掲載情報は$5.99で、Premiumは月額$1.99、年額$12.99です。開発元の製品ページは「$5.99 once, with no subscription」、ヘルプページはHaplo AIを定期購入のない買い切りに含め、Mac向け解説記事（2026年10月31日更新）も同じ内容で、ストアの説明文は「One-time purchase. No subscription.」としています。",
          "同日時点で、ほかのストアにも購入価格があり（ドイツとスペインは6,99 €、韓国は₩9,900、ブラジルはR$ 39,90）、Premiumの金額も各ストアで異なります。フランスのストアにはアプリが掲載されていませんでした。価格は変わることがあります。開発元によると、1回の購入でiPhone、iPad、Macに対応します。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "開発元が挙げる機能",
        "content": [
          "**以下はすべてApp Storeの説明、開発元のサイト、解説記事によるもので、いずれも検証していません。**"
        ],
        "items": [
          "**チャットとコード。** ストリーミング表示、会話ごとのモデル切り替え、カスタムのシステムプロンプト、回答の長さと創造性の設定、オフラインでのコード支援。",
          "**画像入力。** 写真を添付して質問できます。開発元によると、写真は端末内で読み取られます。",
          "**画像生成と編集。** 画像生成は端末内で行います。掲載情報には、描いたマスクを使うインペインティングの説明もあります。",
          "**ツール。** Web検索、マップ、ブラウザ、カレンダー、ヘルスケア、グラフ。Mac、iPhone 16 Pro／Pro Max、またはiPhone 17では、「Automatic Tools」（初期設定でオン）が自動でツールを選ぶことがあります。",
          "**言語。** 掲載情報には英語とほか14言語が表示されています。"
        ],
        "note": "開発元の製品ページには端末内の動画生成も書かれており、12GBのメモリ（iPhone 17 Proまたはメモリ16GB以上のMac）が必要とされています。App Storeの説明文には記載がなく、PromptQuorumは確認できませんでした。"
      },
      "devicesAndModels": {
        "id": "devices-models",
        "title": "端末とモデル",
        "columns": [
          "端末のメモリ",
          "端末の例",
          "提供されるテキストモデル"
        ],
        "rows": [
          {
            "端末のメモリ": "4GB（iPhone）",
            "端末の例": "iPhone 13、13 mini、SE（2022）",
            "提供されるテキストモデル": "6本、最大約1GB。Qwen3.5-0.8Bを推奨"
          },
          {
            "端末のメモリ": "6GB（iPhone）",
            "端末の例": "iPhone 14シリーズ、15、15 Plus",
            "提供されるテキストモデル": "Qwen3.5-2B、SmolLM3-3B、Ministral-3 3Bが加わる"
          },
          {
            "端末のメモリ": "8GB（iPhone）",
            "端末の例": "iPhone 15 Pro、16シリーズ、17",
            "提供されるテキストモデル": "Phi-4-miniとQwen3-4B（2.5GB）が加わる"
          },
          {
            "端末のメモリ": "12GB（iPhone）",
            "端末の例": "iPhone 17 Pro、Pro Max、Air",
            "提供されるテキストモデル": "Qwen3.5-4BとQwen3.5-9B（5.3GB）が加わる"
          },
          {
            "端末のメモリ": "8GB（Mac）",
            "端末の例": "Apple siliconのMac",
            "提供されるテキストモデル": "16本中13本、ファイルは最大2.5GB"
          },
          {
            "端末のメモリ": "16GBまたは24GB（Mac）",
            "端末の例": "Apple siliconのMac",
            "提供されるテキストモデル": "16本中15本、Qwen3.5-9B（5.3GB）まで"
          },
          {
            "端末のメモリ": "32GB以上（Mac）",
            "端末の例": "Apple siliconのMac",
            "提供されるテキストモデル": "Qwen3.6-27B（16.5GB）を含む16本すべて"
          }
        ],
        "note": "開発元の解説記事によると、iPhoneの行は同社のiPhone向け解説記事（2026年10月31日更新、メモリ容量は開発元がMacRumorsから引用）、Macの行はバージョン2.5向けに書かれたMac向け解説記事に基づき、後者はどのMacでもQwen3-4Bを勧めています。収まらないモデルは暗く表示され「Incompatible with device」と示されます。後のバージョンでは別のモデルが並ぶ可能性があります。PromptQuorumはアプリを開いていません。"
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーポリシーとデータの流れ",
        "content": [
          "**App Storeのプライバシーラベルは「データ収集なし」で、Appleはこれを未検証と表示しています。開発元のポリシー（2026年11月15日施行）は、Haplo AIがHaploにあなたの情報を一切送らず、分析や広告のSDKも含まないとしています。** チャットと生成画像は端末に保存され、ポリシーによればHaploはコンテンツをモデルの学習に使いませんが、例外としてWeb検索・マップ・ブラウザのツールが他のサービスへ送る内容を挙げています。",
          "データが端末の外へ出る経路は次のとおりです。Hugging Faceからのモデルのダウンロード（ダウンロード要求とIPアドレスは見えますが、プロンプトは見えません）、haploapp.comへのモデル一覧の要求（端末の種類、アプリのバージョン番号、端末のメモリを含む）、そしてツールです。Web検索はDuckDuckGo（失敗した場合はBing）に送られ、上位の結果ページを読み込みます。マップは検索語と現在地または指定した場所をAppleに送り、ブラウザツールはタスクに必要なサイトを開き、そのフォームに入力して送信できます。回答がWebの情報源を引用するとき、Googleのアイコンサービスがサイトのロゴを読み込むため、サイト名が見えます。ツールは実行されるたびに内容を外部へ送り、Automatic Toolsがツールを起動する場合も同じです。ヘルスケアのデータは質問のために読み取られることがあり、ポリシーによれば端末内にとどまります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "ラベルもポリシーも開発元自身の説明です。アプリはクローズドソースで、PromptQuorumは通信を調べていません。ストアの説明文は、オフラインで使うときはオンラインのツールを無効にしておくよう勧めています。一方、日本のストアの説明文は「追跡なし、クラウドなし、第三者アクセスなし」とあり、米国の掲載情報とポリシーが述べるオンラインツールの例外には触れていません。機密性の高い内容をツールに送る前に、端末から何が出るかを確認してください。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "おすすめできる人",
        "items": [
          "**すぐ使えるオフラインのチャットアプリが欲しいiPhone・Macユーザー**（ターミナル不要）。",
          "**チャット、画像入力、画像生成を1つのアプリで使いたい人。**",
          "**iPhone、iPad、Macを1回の購入でまかないたい人。**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**実際の動作。** 回答の質、速度、オフライン利用、バッテリー、ストレージは測定していません。",
          "**価格と定期購入。** 掲載情報と開発元の説明が食い違っています（「価格」を参照）。Premiumで何が解放されるかは示されておらず、PromptQuorumはアプリを購入していません。",
          "**モデル一覧。** ストアの説明文はGemma 2B、Phi-3 Mini、Mistral 7B、Llama 3を挙げ、サイトと解説記事は別のモデルを挙げています。本レビューは開発元の解説記事に従います。",
          "**動画生成。** 開発元の製品ページにのみ記載があり、ストアの掲載情報では確認できません。",
          "**ソースコード。** アプリはクローズドソースです。開発元のオープンソースのページにはSwiftパッケージやMirageなどの端末内コンポーネントが並びますが、Haplo AI自体のリポジトリはありません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替アプリ",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)",
            "対応環境": "iOS、Android",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "独自のモデルライブラリを持つオープンソースのオンデバイスチャット"
          },
          {
            "アプリ": "[Private Mind](/ja/power-local-llm/private-mind-review)",
            "対応環境": "iOS、Android",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "端末内の文書Q&Aを備えたオープンソースのオフラインチャット"
          },
          {
            "アプリ": "[LM Mini](/ja/power-local-llm/lm-mini-review)",
            "対応環境": "iOS、macOS",
            "価格／ライセンス": "無料＋課金／クローズドソース",
            "主な違い": "端末内モデルと自分のLM StudioやOllamaサーバーを併用"
          },
          {
            "アプリ": "[Frankly AI](/ja/power-local-llm/frankly-ai-review)",
            "対応環境": "iOS、iPadOS",
            "価格／ライセンス": "無料＋Pro／クローズドソース",
            "主な違い": "用途別ペルソナと1日の無料上限があるiPhone向けチャット"
          },
          {
            "アプリ": "[Ollama](/ja/power-local-llm/ollama-review)",
            "対応環境": "macOS、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "他のアプリが使えるローカルのモデルサーバー。Mac向け解説記事によると、Haplo AIは他のアプリには提供しない"
          },
          {
            "アプリ": "[LM Studio](/ja/power-local-llm/lm-studio-review)",
            "対応環境": "macOS、Windows、Linux",
            "価格／ライセンス": "無料／プロプライエタリ",
            "主な違い": "モデルの検索画面と、他のツール向けのローカルサーバーを備えたデスクトップアプリ"
          }
        ],
        "note": "競合の情報は変わりやすいため、各アプリの最新の価格、ライセンス、対応環境はそれぞれの掲載ページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Haplo AIにアカウントは必要ですか？",
            "a": "いいえ。開発元のサイトとポリシーはアカウントがないとしています。購入はApple IDで行います。"
          },
          {
            "q": "Haplo AIはネットなしで使えますか？",
            "a": "モデルをダウンロードしたあとは、チャットは端末内で動きます。Web検索、マップ、ブラウザのツールは仕組み上、接続が必要です。"
          },
          {
            "q": "Mac版はiPhoneアプリそのものですか？",
            "a": "開発元の解説記事によると、MacでiPhoneアプリを動かすのではなくネイティブのmacOSアプリで、macOS 15.0とM1以降のチップが必要です。"
          },
          {
            "q": "古いiPhoneでもHaplo AIは動きますか？",
            "a": "開発元の解説記事では、端末のメモリに収まるモデルだけが表示され、4GBのiPhoneでは小さな6本です。[2025年9月19日付けの米国レビュー](https://apps.apple.com/us/app/haplo-ai-offline-private-ai/id6746702574?see-all=reviews)にはiPhone 13でのクラッシュと応答の遅さが書かれ、開発者は返信で「Processing Power」の設定を下げるよう案内しています。"
          },
          {
            "q": "ほかのアプリからHaplo AIのモデルを使えますか？",
            "a": "使えません。開発元のMac向け解説記事では、Haplo AIはOllamaやLM Studioと違い、他のアプリには提供しないとされています。"
          },
          {
            "q": "Android版はありますか？",
            "a": "今のところありません。開発元のヘルプページには、アプリは現在iOSとmacOSのみで、Androidはユーザーの需要を見て検討するとあります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Haplo AIは、オープンなモデル、画像入力、画像生成をiPhoneとMac向けにまとめたアプリで、2026年10月22日から11月8日までに4回更新され、最新はバージョン2.9です。弱点は、クローズドソースであること、米国の評価が78件にとどまること、定期購入について掲載情報と開発元の説明が異なること、データを外部へ送るツールがあることです。すぐ使えるオフラインアシスタントを求める方に向いています。オープンソースが必須なら[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)や[Private Mind](/ja/power-local-llm/private-mind-review)を比べてください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[App StoreのHaplo AI](https://apps.apple.com/jp/app/id6746702574) — 説明、バージョン履歴、アプリ内課金、プライバシーラベル、動作条件、評価。2026年12月22日確認。",
          "各国ストアの掲載情報：[米国](https://apps.apple.com/us/app/id6746702574)、[ドイツ](https://apps.apple.com/de/app/id6746702574)、[スペイン](https://apps.apple.com/es/app/id6746702574)、[日本](https://apps.apple.com/jp/app/id6746702574)、[韓国](https://apps.apple.com/kr/app/id6746702574)、[ブラジル](https://apps.apple.com/br/app/id6746702574) — 現地の価格と評価。2026年12月22日確認。",
          "[Haplo AIの製品ページ](https://www.haploapp.com/haplo_ai) — 開発元の機能一覧、価格の説明、モデルの例。",
          "[Haploのプライバシーポリシー](https://www.haploapp.com/PrivacyPolicy) — 各アプリが収集する情報。2026年11月15日施行。",
          "[Haploのヘルプページ](https://www.haploapp.com/help)、[Aboutページ](https://www.haploapp.com/about)、[オープンソースのページ](https://www.haploapp.com/open-source) — 買い切りの扱い、Androidの回答、会社の説明、公開されているコンポーネント（英語）。",
          "[iPhoneでAIをオフライン実行する方法](https://www.haploapp.com/blog/run-ai-offline-on-iphone) — 開発元によるモデルカタログとツールの解説。2026年10月31日更新（英語）。",
          "[MacでLLMをローカル実行する方法](https://www.haploapp.com/blog/run-llm-locally-on-mac) — 開発元によるMac向け解説。2026年10月31日更新、バージョン2.5向けに執筆（英語）。",
          "[AppleのHaplo AI検索データ](https://itunes.apple.com/lookup?id=6746702574&country=jp) — 販売元、バージョン、公開日、最低OS、価格。2026年12月22日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — iOSとAndroid向けの無料のオープンソース・オンデバイスチャットクライアント。",
          "[Private Mindレビュー](/ja/power-local-llm/private-mind-review) — MITライセンスの無料オフラインチャットアプリ。",
          "[LM Miniレビュー](/ja/power-local-llm/lm-mini-review) — 自分のモデルサーバーにも接続できるiPhone向けチャットアプリ。",
          "[LLM Hubレビュー](/ja/power-local-llm/llm-hub-review) — AndroidとiOS向けのオンデバイスチャットアプリ。",
          "[iPhone向けローカルLLMアプリのおすすめ2026](/ja/power-local-llm/best-local-llm-apps-iphone-2026) — iPhone向けのより広い比較記事。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-24",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Mobile & Edge LLMs",
    "heroImage": "/images/haplo-ai-review-hero-pt.webp",
    "title": "Análise do Haplo AI: app de chat e imagens offline para iPhone e Mac",
    "seoTitle": "Análise do Haplo AI: chat de IA offline no iPhone e Mac",
    "intro": "O Haplo AI é um app para iPhone, iPad e Mac da Haplo, LLC, que se descreve como uma empresa de software independente fundada em 2021. Segundo a página da App Store e o criador, você baixa modelos de linguagem abertos e executa chat, entrada de imagens e geração de imagens no aparelho, sem conta. Esta análise reflete a página da loja, o site do criador, a política de privacidade e dois guias do blog dele, verificados em 22 de dezembro de 2026.",
    "metaDescription": "Análise do Haplo AI: app para iPhone, iPad e Mac que roda chat e imagens com modelos abertos no aparelho. Preço, privacidade e pontos em aberto.",
    "twitterDescription": "Análise do Haplo AI: um app de código fechado para iPhone e Mac que executa modelos abertos no aparelho. O que dizem a página, o criador e a política de privacidade, e onde as fontes divergem.",
    "audience": "Usuários de iPhone e Mac que querem saber se o Haplo AI realmente roda no aparelho, quanto custa e quais afirmações de privacidade as fontes sustentam.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Haplo AI review",
    "targetKeywords": [
      "análise haplo ai",
      "haplo ai iphone",
      "ia offline iphone",
      "chat de ia privado mac",
      "llm no aparelho ios",
      "rodar llm offline iphone",
      "haplo ai vs pocketpal"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac"
    ],
    "leadAnswerBlock": "**O Haplo AI é um app de código fechado para iPhone, iPad e Mac que, segundo o criador, executa modelos abertos de chat e imagens no aparelho, sem conta.** **Confira o preço primeiro: a página mostra compras Premium no app, enquanto o criador diz que não há assinatura.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Haplo AI roda no meu aparelho?",
        "answer": "Segundo o criador, sim: depois de um download único do modelo no Hugging Face, os chats e as imagens geradas ficam no iPhone ou no Mac. A PromptQuorum não testou o app, e as ferramentas de busca na web, mapas e navegador enviam dados para fora quando são usadas.",
        "bullets": [
          "Na [App Store](https://apps.apple.com/br/app/id6746702574), versão 2.9 de 8 de novembro de 2026, para iOS ou iPadOS 17.0 ou posterior e macOS 15.0 ou posterior com chip Apple M1 ou mais novo.",
          "Premium: a página da loja mostra duas compras Premium no app e não diz o que elas liberam; veja Preço.",
          "Segundo a política de privacidade do criador, nenhum servidor da Haplo recebe seus prompts."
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
        "label": "O que é o Haplo AI?",
        "anchor": "what-is-haplo-ai"
      },
      {
        "label": "Onde seus chats rodam",
        "anchor": "where-it-runs"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Preço",
        "anchor": "pricing"
      },
      {
        "label": "Recursos citados pelo criador",
        "anchor": "key-features"
      },
      {
        "label": "Aparelhos e modelos",
        "anchor": "devices-models"
      },
      {
        "label": "Política de privacidade e fluxo de dados",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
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
        "label": "Veredito",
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
            "text": "O Haplo AI é um app de chat de código fechado para iPhone, iPad e Mac que baixa modelos de linguagem abertos e os executa no aparelho, sem exigir conta."
          },
          {
            "type": "plain-terms",
            "text": "Você instala pela App Store, baixa um modelo adequado ao aparelho e conversa. O criador também cita entrada de imagens, geração de imagens e ferramentas opcionais, como a busca na web, que enviam dados para fora quando são usadas."
          }
        ],
        "items": [
          "Criador: Haplo, LLC, segundo a página Sobre uma empresa de software independente fundada em 2021; o Haplo AI foi lançado em 3 de junho de 2025, tem 25 versões listadas e foi atualizado pela última vez em 8 de novembro de 2026 (versão 2.9).",
          "Alcance: a App Store dos EUA mostra 78 avaliações com média de 4,0, e as lojas da Alemanha, Espanha, Japão, Coreia e Brasil mostram só de 1 a 7 avaliações cada, poucas para julgar.",
          "Modelos: os guias do criador citam modelos abertos como Qwen, Phi, Ministral e SmolLM, além de modelos de imagem Stable Diffusion e um pequeno modelo de visão.",
          "Plataformas: uma única página da App Store cobre iPhone, iPad, Mac e Apple Vision; a versão para Mac exige Apple silicon."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia na página da App Store, nos dados de consulta da Apple, no site do criador, na política de privacidade e em dois guias do blog dele, verificados em 22 de dezembro de 2026. Não houve uso prático, inspeção de rede nem benchmarks."
          }
        ]
      },
      "overview": {
        "id": "what-is-haplo-ai",
        "title": "O que é o Haplo AI?",
        "content": [
          "**O Haplo AI é um app de chat para iPhone, iPad e Mac que baixa modelos de linguagem abertos e os executa no aparelho.** O título na App Store dos EUA é “Haplo AI: Offline & Private AI”; a loja alemã o chama de “Haplo KI: Private & Offline KI”. O criador, a Haplo, LLC, se descreve como uma empresa de software independente, fundada em 2021, que faz apps nativos em Swift para iPhone, iPad, Mac e Apple Watch.",
          "O Haplo AI é um dos vários apps do criador. O Haplo AI Investing, um app de análise de ações da mesma empresa, é outro produto."
        ]
      },
      "whereItRuns": {
        "id": "where-it-runs",
        "title": "Onde seus chats rodam",
        "content": [
          "**O criador descreve o Haplo AI como local: os modelos rodam no aparelho e os chats são salvos nele, sem servidor da Haplo no meio.**"
        ],
        "items": [
          "**Modelos.** Baixados uma vez do Hugging Face. Os guias do criador descrevem um catálogo de cerca de 100 MB a cerca de 5.7 GB no iPhone, filtrado pela memória do aparelho, com modelos como Qwen, Phi-4-mini, Ministral 3 e SmolLM, executados como arquivos GGUF de 4 bits com llama.cpp.",
          "**Modelo da Apple.** Segundo o guia para iPhone do criador, em um iPhone com Apple Intelligence e iOS 26 ou posterior o app lista o modelo da Apple como “Apple Intelligence” no seletor de modelos, pronto quando a Apple Intelligence está ativada; segundo o guia para Mac, ele também pode usar o modelo próprio da Apple no aparelho com macOS 26 ou posterior e Apple Intelligence ativada.",
          "**Imagens.** A entrada de imagens usa um pequeno modelo de visão. A geração usa modelos como Stable Diffusion 2.1 Base e 1.5 e, em celulares com 8 GB de RAM ou mais, outros maiores, como Z-Image-Turbo.",
          "**O que vai para a internet.** Os downloads de modelos e as ferramentas tratadas na seção de privacidade."
        ],
        "note": "Estes dados vêm do site do criador e de dois guias do blog que descrevem o código do app; a PromptQuorum não abriu o app."
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "columns": [
          "Plataforma",
          "Onde obter"
        ],
        "rows": [
          {
            "Plataforma": "iPhone e iPad",
            "Onde obter": "[App Store](https://apps.apple.com/br/app/id6746702574)"
          },
          {
            "Plataforma": "Mac",
            "Onde obter": "[Mac App Store](https://apps.apple.com/br/app/id6746702574)"
          },
          {
            "Plataforma": "Android e Windows",
            "Onde obter": "Nenhuma versão encontrada"
          },
          {
            "Plataforma": "Site",
            "Onde obter": "[haploapp.com/haplo_ai](https://www.haploapp.com/haplo_ai)"
          },
          {
            "Plataforma": "Política de privacidade",
            "Onde obter": "[Política de privacidade da Haplo](https://www.haploapp.com/PrivacyPolicy)"
          }
        ],
        "note": "iPhone e iPad: iOS ou iPadOS 17.0 ou posterior; uma página universal. Mac: mesma página; macOS 15.0 ou posterior e chip Apple M1 ou mais novo. Site: página do produto do criador. Política de privacidade: em vigor desde 15 de novembro de 2026. Versão analisada: 2.9, lançada em 8 de novembro de 2026; é a atualização mais recente do app, portanto não se aplica aviso de falta de manutenção. As notas da versão atual citam a correção de uma falha quando um modelo baixado começa sua primeira resposta, uma tela de novidades após grandes atualizações e o fim dos pedidos de avaliação; as entradas do histórico de versões trazem só uma nota genérica sobre correções e melhorias."
      },
      "pricing": {
        "id": "pricing",
        "title": "Preço",
        "content": [
          "**A página da loja e o criador divergem sobre haver ou não assinatura, então confira a página antes de comprar.** Em 22 de dezembro de 2026, a página do Brasil mostrava um preço de compra de R$ 39,90 e duas compras no app chamadas Haplo AI Premium (R$ 12,90 e R$ 79,90), sem dizer o que o Premium libera; a página dos EUA mostra US$ 5,99 e o Premium por US$ 1,99 ao mês ou US$ 12,99 ao ano. A página do produto do criador diz “$5.99 once, with no subscription”, a página de ajuda dele inclui o Haplo AI entre as compras únicas sem assinatura, o guia para Mac (atualizado em 31 de outubro de 2026) diz o mesmo, e a descrição da loja diz “One-time purchase. No subscription.”",
          "Na mesma data, outras lojas também listavam um preço de compra (€ 6,99 na Alemanha e na Espanha, ¥ 1.000 no Japão, ₩ 9.900 na Coreia) e dois valores Premium próprios, e a loja francesa não listava o app. Os preços podem mudar. Segundo o criador, uma compra cobre iPhone, iPad e Mac."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos citados pelo criador",
        "content": [
          "**Tudo abaixo vem da descrição da App Store, do site do criador e de seus guias; nada foi testado.**"
        ],
        "items": [
          "**Chat e código.** Respostas em streaming, troca de modelo por conversa, prompt de sistema próprio, ajustes de tamanho da resposta e de criatividade, e ajuda com código offline.",
          "**Entrada de imagens.** Anexe uma foto e pergunte sobre ela; segundo o criador, ela é lida no aparelho.",
          "**Geração e edição de imagens.** Geração local de imagens; a página descreve ainda inpainting com uma máscara desenhada.",
          "**Ferramentas.** Busca na web, Mapas, Navegador, Calendário, Saúde e gráficos; em um Mac, um iPhone 16 Pro ou Pro Max ou qualquer iPhone 17, o “Automatic Tools” (ativado por padrão) pode escolher uma por você.",
          "**Idiomas.** A página mostra inglês e mais 14 idiomas."
        ],
        "note": "A página do produto do criador também descreve geração de vídeo no aparelho e diz que ela exige 12 GB de memória (um iPhone 17 Pro ou um Mac com 16 GB ou mais); a descrição da App Store não a menciona e a PromptQuorum não conseguiu confirmá-la."
      },
      "devicesAndModels": {
        "id": "devices-models",
        "title": "Aparelhos e modelos",
        "columns": [
          "Memória do aparelho",
          "Exemplos",
          "Modelos de texto"
        ],
        "rows": [
          {
            "Memória do aparelho": "4 GB (iPhone)",
            "Exemplos": "iPhone 13, 13 mini, SE (2022)",
            "Modelos de texto": "Seis, até cerca de 1 GB; sugere Qwen3.5-0.8B"
          },
          {
            "Memória do aparelho": "6 GB (iPhone)",
            "Exemplos": "Linha iPhone 14, 15, 15 Plus",
            "Modelos de texto": "Inclui Qwen3.5-2B, SmolLM3-3B, Ministral-3 3B"
          },
          {
            "Memória do aparelho": "8 GB (iPhone)",
            "Exemplos": "iPhone 15 Pro, linha 16, 17",
            "Modelos de texto": "Inclui Phi-4-mini e Qwen3-4B (2.5 GB)"
          },
          {
            "Memória do aparelho": "12 GB (iPhone)",
            "Exemplos": "iPhone 17 Pro, Pro Max, Air",
            "Modelos de texto": "Inclui Qwen3.5-4B e Qwen3.5-9B (5.3 GB)"
          },
          {
            "Memória do aparelho": "8 GB (Mac)",
            "Exemplos": "Mac com Apple silicon",
            "Modelos de texto": "13 de 16 modelos, arquivos de até 2.5 GB"
          },
          {
            "Memória do aparelho": "16 ou 24 GB (Mac)",
            "Exemplos": "Mac com Apple silicon",
            "Modelos de texto": "15 de 16, até o Qwen3.5-9B (5.3 GB)"
          },
          {
            "Memória do aparelho": "32 GB ou mais (Mac)",
            "Exemplos": "Mac com Apple silicon",
            "Modelos de texto": "Todos os 16, incl. Qwen3.6-27B (16.5 GB)"
          }
        ],
        "note": "Segundo os guias do criador: as linhas de iPhone vêm do guia para iPhone (atualizado em 31 de outubro de 2026, com tamanhos de memória que o criador toma da MacRumors) e as de Mac, do guia para Mac, escrito para a versão 2.5, que sugere o Qwen3-4B em qualquer Mac. Modelos que não cabem aparecem esmaecidos e marcados “Incompatible with device”. Versões posteriores podem listar outros modelos; a PromptQuorum não abriu o app."
      },
      "privacy": {
        "id": "privacy",
        "title": "Política de privacidade e fluxo de dados",
        "content": [
          "**O rótulo de privacidade da App Store diz “Dados não coletados”, que a Apple marca como não verificado pela Apple, e a política do criador (em vigor desde 15 de novembro de 2026) diz que o Haplo AI não envia nada sobre você à Haplo e não contém SDKs de análise nem de publicidade.** Os chats e as imagens geradas ficam salvos no aparelho, e a política diz que a Haplo não usa seu conteúdo para treinar nenhum modelo; como exceção, cita o conteúdo que as ferramentas de busca na web, mapas e navegador enviam a outros serviços.",
          "Os dados saem do aparelho destes modos: downloads de modelos do Hugging Face, que vê o pedido de download e seu endereço IP, mas não seus prompts; uma consulta da lista de modelos a haploapp.com com o tipo de aparelho, os números de versão do app e a memória do aparelho; e as ferramentas. A busca na web vai ao DuckDuckGo (ao Bing se falhar) e carrega as primeiras páginas de resultado, Mapas envia um termo de busca mais sua localização ou um lugar citado à Apple, e a ferramenta Navegador visita os sites de que uma tarefa precisa e pode preencher e enviar seus formulários. Quando uma resposta cita fontes da web, o serviço de ícones do Google carrega os logotipos dos sites e vê, assim, os nomes deles. As ferramentas enviam conteúdo para fora sempre que rodam, inclusive quando o “Automatic Tools” inicia uma. Dados de saúde podem ser lidos para que você pergunte sobre eles; segundo a política, ficam no aparelho."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O rótulo e a política são declarações do criador. O app é de código fechado e a PromptQuorum não inspecionou o tráfego de rede. A descrição da loja aconselha manter as ferramentas online desativadas em uma sessão offline; já a descrição da loja brasileira diz “sem rastreamento, sem nuvem, sem terceiros” e não menciona a exceção das ferramentas online que a página dos EUA e a política citam. Confira o que sai do aparelho antes de enviar prompts sensíveis às ferramentas."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Usuários de iPhone e Mac que querem um app de chat offline pronto,** sem Terminal.",
          "**Quem quer chat, entrada de imagens e geração de imagens em um só app.**",
          "**Usuários que querem uma única compra para iPhone, iPad e Mac.**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Comportamento real.** Qualidade das respostas, velocidade, uso offline, bateria e armazenamento não foram medidos.",
          "**Preço e assinatura.** A página da loja e o criador divergem (veja Preço); o que o Premium libera não foi informado e a PromptQuorum não comprou o app.",
          "**Lista de modelos.** A descrição da loja cita Gemma 2B, Phi-3 Mini, Mistral 7B e Llama 3, enquanto o site e os guias citam outros modelos; esta análise segue os guias do criador.",
          "**Geração de vídeo.** Descrita apenas na página do produto do criador; não confirmada na página da loja.",
          "**Código-fonte.** O app é de código fechado; a página de código aberto do criador lista pacotes Swift e componentes no aparelho como o Mirage, mas nenhum repositório do próprio Haplo AI."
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
            "Plataformas": "iOS, Android",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Chat de código aberto no aparelho, com biblioteca própria de modelos"
          },
          {
            "App": "[Private Mind](/pt/power-local-llm/private-mind-review)",
            "Plataformas": "iOS, Android",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Chat offline de código aberto com perguntas sobre documentos no aparelho"
          },
          {
            "App": "[LM Mini](/pt/power-local-llm/lm-mini-review)",
            "Plataformas": "iOS, macOS",
            "Preço / licença": "Grátis + compras / Código fechado",
            "Diferença principal": "Combina modelos no aparelho com seu próprio servidor LM Studio ou Ollama"
          },
          {
            "App": "[Frankly AI](/pt/power-local-llm/frankly-ai-review)",
            "Plataformas": "iOS, iPadOS",
            "Preço / licença": "Grátis + Pro / Código fechado",
            "Diferença principal": "Chat para iPhone com personas por tarefa e limite diário gratuito"
          },
          {
            "App": "[Ollama](/pt/power-local-llm/ollama-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Servidor local de modelos que outros apps podem usar; o Haplo AI não atende outros apps, segundo o guia para Mac"
          },
          {
            "App": "[LM Studio](/pt/power-local-llm/lm-studio-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / Proprietária",
            "Diferença principal": "App de desktop com navegador de modelos e servidor local para outras ferramentas"
          }
        ],
        "note": "Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais na página de cada app."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Haplo AI precisa de conta?",
            "a": "Não. O site e a política do criador dizem que não há conta; as compras passam pelo seu ID Apple."
          },
          {
            "q": "O Haplo AI funciona sem internet?",
            "a": "Depois de baixado o modelo, o chat roda no aparelho. As ferramentas de busca na web, mapas e navegador precisam de conexão por natureza."
          },
          {
            "q": "A versão para Mac é o app do iPhone?",
            "a": "O guia do criador diz que é um app nativo de macOS, e não o app do iPhone rodando no Mac; exige macOS 15.0 e um chip M1 ou mais novo."
          },
          {
            "q": "O Haplo AI roda em um iPhone mais antigo?",
            "a": "O guia do criador só oferece modelos que cabem na memória do telefone, seis pequenos nos iPhones de 4 GB. Uma [avaliação dos EUA de 19 de setembro de 2025](https://apps.apple.com/us/app/haplo-ai-offline-private-ai/id6746702574?see-all=reviews) relata falhas e respostas lentas em um iPhone 13, e a resposta do desenvolvedor sugere reduzir o ajuste “Processing Power”."
          },
          {
            "q": "Outros apps podem usar os modelos do Haplo AI?",
            "a": "Não. O guia para Mac do criador marca o Haplo AI como um app que não atende outros apps, ao contrário do Ollama e do LM Studio."
          },
          {
            "q": "Existe versão para Android?",
            "a": "Ainda não. A página de ajuda do criador diz que os apps dele estão disponíveis, por ora, exclusivamente em iOS e macOS e que ele avalia o Android conforme a demanda dos usuários."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Haplo AI reúne modelos abertos, entrada de imagens e geração de imagens para iPhone e Mac e recebeu quatro atualizações entre 22 de outubro e 8 de novembro de 2026, a última sendo a versão 2.9. Seus limites são o código fechado, só 78 avaliações nos EUA, uma dúvida sobre assinatura que a página da loja e o criador respondem de forma diferente e ferramentas que enviam dados para fora. Serve a quem quer um assistente offline pronto; quem precisa de código aberto deve comparar o [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) ou o [Private Mind](/pt/power-local-llm/private-mind-review)."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Haplo AI na App Store](https://apps.apple.com/br/app/id6746702574) — descrição, histórico de versões, compras no app, rótulo de privacidade, requisitos e avaliações, verificados em 22 de dezembro de 2026.",
          "Páginas das lojas dos [EUA](https://apps.apple.com/us/app/id6746702574), da [Alemanha](https://apps.apple.com/de/app/id6746702574), da [Espanha](https://apps.apple.com/es/app/id6746702574), do [Japão](https://apps.apple.com/jp/app/id6746702574), da [Coreia](https://apps.apple.com/kr/app/id6746702574) e do [Brasil](https://apps.apple.com/br/app/id6746702574) — preços e avaliações locais, verificados em 22 de dezembro de 2026.",
          "[Página do produto Haplo AI](https://www.haploapp.com/haplo_ai) — lista de recursos, declaração de preço e exemplos de modelos do criador.",
          "[Política de privacidade da Haplo](https://www.haploapp.com/PrivacyPolicy) — o que cada app coleta; em vigor desde 15 de novembro de 2026.",
          "[Página de ajuda da Haplo](https://www.haploapp.com/help), [página Sobre](https://www.haploapp.com/about) e [página de código aberto](https://www.haploapp.com/open-source) — compras únicas, resposta sobre Android, descrição da empresa e componentes publicados (em inglês).",
          "[Como rodar IA offline no iPhone](https://www.haploapp.com/blog/run-ai-offline-on-iphone) — guia do criador sobre o catálogo de modelos e as ferramentas, atualizado em 31 de outubro de 2026 (em inglês).",
          "[Como rodar um LLM localmente no Mac](https://www.haploapp.com/blog/run-llm-locally-on-mac) — guia para Mac do criador, atualizado em 31 de outubro de 2026 e escrito para a versão 2.5 (em inglês).",
          "[Dados de consulta da Apple sobre o Haplo AI](https://itunes.apple.com/lookup?id=6746702574&country=br) — vendedor, versão, datas de lançamento, sistema mínimo e preço, verificados em 22 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — um cliente de chat gratuito e de código aberto no aparelho para iOS e Android.",
          "[Análise do Private Mind](/pt/power-local-llm/private-mind-review) — um app de chat offline gratuito com licença MIT.",
          "[Análise do LM Mini](/pt/power-local-llm/lm-mini-review) — um app de chat para iPhone que também se conecta ao seu próprio servidor de modelos.",
          "[Análise do LLM Hub](/pt/power-local-llm/llm-hub-review) — um app de chat com modelos no aparelho para Android e iOS.",
          "[Os melhores apps de LLM local para iPhone em 2026](/pt/power-local-llm/best-local-llm-apps-iphone-2026) — o panorama mais amplo para iPhone."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-24",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Mobile & Edge LLMs",
    "heroImage": "/images/haplo-ai-review-hero-ar.webp",
    "title": "مراجعة Haplo AI: تطبيق دردشة وصور دون اتصال لأجهزة iPhone وMac",
    "seoTitle": "مراجعة Haplo AI: دردشة ذكاء اصطناعي دون اتصال لـ iPhone",
    "intro": "Haplo AI تطبيق لأجهزة iPhone وiPad وMac من شركة Haplo, LLC، التي تصف نفسها بأنها شركة برمجيات مستقلة تأسست عام 2021. بحسب صفحة التطبيق في App Store وصانعه، تنزّل نماذج لغوية مفتوحة وتشغّل الدردشة وإدخال الصور وتوليدها على الجهاز دون حساب. تعتمد هذه المراجعة على صفحة المتجر وموقع الصانع وسياسة الخصوصية ودليلين من مدوّنته، وقد روجعت بتاريخ 22 ديسمبر 2026.",
    "metaDescription": "مراجعة Haplo AI: تطبيق لأجهزة iPhone وiPad وMac ينزّل نماذج مفتوحة ويشغّل الدردشة والصور على الجهاز. السعر والخصوصية وما لم يُتحقق منه بعد، كله هنا.",
    "twitterDescription": "مراجعة Haplo AI: تطبيق مغلق المصدر لأجهزة iPhone وMac يشغّل نماذج مفتوحة على الجهاز. ما تقوله صفحة المتجر والصانع وسياسة الخصوصية، وأين تتعارض المصادر.",
    "audience": "مستخدمو iPhone وMac الذين يريدون معرفة هل يعمل Haplo AI فعلًا على الجهاز، وكم يكلّف، وأي ادعاءات خصوصية تدعمها المصادر.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Haplo AI review",
    "targetKeywords": [
      "مراجعة Haplo AI",
      "Haplo AI iPhone",
      "ذكاء اصطناعي دون اتصال iPhone",
      "دردشة ذكاء اصطناعي خاصة Mac",
      "LLM على الجهاز iOS",
      "تشغيل LLM دون اتصال iPhone",
      "Haplo AI مقابل PocketPal"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac"
    ],
    "leadAnswerBlock": "**Haplo AI تطبيق مغلق المصدر لأجهزة iPhone وiPad وMac يشغّل، بحسب صانعه، نماذج مفتوحة للدردشة والصور على الجهاز دون حساب.** **تحقّق من السعر أولًا: تعرض صفحة المتجر مشتريات Premium داخل التطبيق، بينما يقول الصانع إنه لا يوجد اشتراك.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Haplo AI على جهازي؟",
        "answer": "بحسب صانعه، نعم: بعد تنزيل النموذج مرة واحدة من Hugging Face تبقى المحادثات والصور المولّدة على iPhone أو Mac. لم تختبر PromptQuorum التطبيق، وأدوات البحث في الويب والخرائط والمتصفح ترسل بيانات إلى الخارج عند تشغيلها.",
        "bullets": [
          "في [App Store](https://apps.apple.com/us/app/id6746702574)، الإصدار 2.9 الصادر في 8 نوفمبر 2026، لنظام iOS أو iPadOS 17.0 أو أحدث، ولنظام macOS 15.0 أو أحدث مع معالج Apple M1 أو أحدث.",
          "Premium: تعرض صفحة المتجر عمليتي شراء داخل التطبيق باسم Premium ولا تذكر ما الذي تفتحانه؛ راجع قسم السعر.",
          "بحسب سياسة خصوصية الصانع، لا يتلقى أي خادم تابع لـ Haplo ما تكتبه."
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
        "label": "ما هو Haplo AI؟",
        "anchor": "what-is-haplo-ai"
      },
      {
        "label": "أين تعمل محادثاتك",
        "anchor": "where-it-runs"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "السعر",
        "anchor": "pricing"
      },
      {
        "label": "الميزات التي ذكرها الصانع",
        "anchor": "key-features"
      },
      {
        "label": "الأجهزة والنماذج",
        "anchor": "devices-models"
      },
      {
        "label": "سياسة الخصوصية وتدفق البيانات",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "ما لم نستطع التحقق منه",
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
            "text": "Haplo AI تطبيق دردشة مغلق المصدر لأجهزة iPhone وiPad وMac ينزّل نماذج لغوية مفتوحة ويشغّلها على الجهاز دون اشتراط حساب."
          },
          {
            "type": "plain-terms",
            "text": "تثبّته من App Store وتنزّل نموذجًا يناسب جهازك ثم تبدأ الدردشة. ويذكر الصانع أيضًا إدخال الصور وتوليدها وأدوات اختيارية مثل البحث في الويب، وهي ترسل بيانات إلى الخارج عند تشغيلها."
          }
        ],
        "items": [
          "الصانع: Haplo, LLC، وهي بحسب صفحة «من نحن» شركة برمجيات مستقلة تأسست عام 2021؛ صدر Haplo AI أول مرة في 3 يونيو 2025، وله 25 إصدارًا مدرجًا، وآخر تحديث له في 8 نوفمبر 2026 (الإصدار 2.9).",
          "الانتشار: يعرض App Store الأمريكي 78 تقييمًا بمتوسط 4.0، وتعرض متاجر ألمانيا وإسبانيا واليابان وكوريا والبرازيل من تقييم واحد إلى 7 تقييمات فقط لكل متجر، وهذا قليل جدًا للحكم.",
          "النماذج: تذكر أدلة الصانع نماذج مفتوحة مثل Qwen وPhi وMinistral وSmolLM، إضافة إلى نماذج صور Stable Diffusion ونموذج رؤية صغير.",
          "المنصات: صفحة واحدة في App Store تشمل iPhone وiPad وMac وApple Vision؛ ونسخة Mac تتطلب Apple silicon."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى صفحة App Store وبيانات استعلام Apple وموقع الصانع وسياسة الخصوصية ودليلين من مدوّنته، وقد روجعت بتاريخ 22 ديسمبر 2026. لم يُجرَ أي استخدام عملي ولا فحص للشبكة ولا اختبارات أداء."
          }
        ]
      },
      "overview": {
        "id": "what-is-haplo-ai",
        "title": "ما هو Haplo AI؟",
        "content": [
          "**Haplo AI تطبيق دردشة لأجهزة iPhone وiPad وMac ينزّل نماذج لغوية مفتوحة ويشغّلها على الجهاز.** عنوانه في App Store الأمريكي «Haplo AI: Offline & Private AI»، وفي المتجر الألماني «Haplo KI: Private & Offline KI». وتصف شركة Haplo, LLC نفسها بأنها شركة برمجيات مستقلة تأسست عام 2021 وتبني تطبيقات أصلية بلغة Swift لأجهزة iPhone وiPad وMac وApple Watch.",
          "Haplo AI واحد من عدة تطبيقات للصانع. أما Haplo AI Investing، وهو تطبيق لتحليل الأسهم من الشركة نفسها، فمنتج مختلف."
        ]
      },
      "whereItRuns": {
        "id": "where-it-runs",
        "title": "أين تعمل محادثاتك",
        "content": [
          "**يصف الصانع Haplo AI بأنه محلي: تعمل النماذج على الجهاز وتُحفظ المحادثات فيه، دون خادم تابع لـ Haplo بينهما.**"
        ],
        "items": [
          "**النماذج.** تُنزَّل مرة واحدة من Hugging Face. تصف أدلة الصانع كتالوجًا من نحو 100 MB إلى نحو 5.7 GB على iPhone، تُصفّى بحسب ذاكرة الجهاز، مع نماذج مثل Qwen وPhi-4-mini وMinistral 3 وSmolLM، وتُشغَّل كملفات GGUF بدقة 4 بت عبر llama.cpp.",
          "**نموذج Apple.** بحسب دليل iPhone لدى الصانع، يعرض التطبيق على iPhone يدعم Apple Intelligence مع iOS 26 أو أحدث نموذج Apple باسم «Apple Intelligence» في قائمة اختيار النماذج، وهو جاهز بمجرد تشغيل Apple Intelligence؛ وبحسب دليل Mac لديه يمكنه أيضًا استخدام نموذج Apple نفسه على الجهاز مع macOS 26 أو أحدث وتشغيل Apple Intelligence.",
          "**الصور.** يستخدم إدخال الصور نموذج رؤية صغيرًا. ويستخدم التوليد نماذج مثل Stable Diffusion 2.1 Base و1.5، وعلى الهواتف ذات ذاكرة 8 GB أو أكثر نماذج أكبر مثل Z-Image-Turbo.",
          "**ما يخرج إلى الإنترنت.** تنزيلات النماذج والأدوات المعالجة في قسم الخصوصية."
        ],
        "note": "مصدر هذه التفاصيل موقع الصانع ودليلان من مدوّنته يصفان شيفرة التطبيق؛ ولم تفتح PromptQuorum التطبيق."
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "columns": [
          "المنصة",
          "مكان الحصول عليه"
        ],
        "rows": [
          {
            "المنصة": "iPhone وiPad",
            "مكان الحصول عليه": "[App Store](https://apps.apple.com/us/app/id6746702574)"
          },
          {
            "المنصة": "Mac",
            "مكان الحصول عليه": "[Mac App Store](https://apps.apple.com/us/app/id6746702574)"
          },
          {
            "المنصة": "Android وWindows",
            "مكان الحصول عليه": "لم يُعثر على نسخة"
          },
          {
            "المنصة": "الموقع",
            "مكان الحصول عليه": "[haploapp.com/haplo_ai](https://www.haploapp.com/haplo_ai)"
          },
          {
            "المنصة": "سياسة الخصوصية",
            "مكان الحصول عليه": "[سياسة خصوصية Haplo](https://www.haploapp.com/PrivacyPolicy)"
          }
        ],
        "note": "iPhone وiPad: iOS أو iPadOS 17.0 أو أحدث؛ صفحة واحدة موحّدة. Mac: الصفحة نفسها؛ macOS 15.0 أو أحدث ومعالج Apple M1 أو أحدث. الموقع: صفحة منتج الصانع. سياسة الخصوصية: سارية منذ 15 نوفمبر 2026. الإصدار الذي روجع: 2.9، صدر في 8 نوفمبر 2026؛ وهو آخر تحديث للتطبيق، لذا لا ينطبق تحذير انقطاع الصيانة. تذكر ملاحظات الإصدار الحالي إصلاح عطل يقع عندما يبدأ نموذج منزَّل إجابته الأولى، وشاشة للمستجدات بعد التحديثات الكبيرة، وإيقاف طلب التقييم؛ أما مدخلات سجل الإصدارات فتحمل ملاحظة عامة فقط عن إصلاح الأخطاء وتحسين الميزات."
      },
      "pricing": {
        "id": "pricing",
        "title": "السعر",
        "content": [
          "**تختلف صفحة المتجر والصانع في وجود اشتراك من عدمه، فراجع الصفحة قبل الشراء.** في 22 ديسمبر 2026 تعرض صفحة الولايات المتحدة سعر شراء قدره $5.99 وعمليتي شراء داخل التطبيق باسم Haplo AI Premium بسعر $1.99 شهريًا و$12.99 سنويًا، دون أن تذكر ما الذي يفتحه Premium. وتقول صفحة منتج الصانع «$5.99 once, with no subscription»، وتدرج صفحة المساعدة لديه Haplo AI ضمن المشتريات لمرة واحدة بلا اشتراك، ويقول دليل Mac (حُدّث في 31 أكتوبر 2026) الشيء نفسه، ويقول وصف المتجر «One-time purchase. No subscription.»",
          "وفي التاريخ نفسه عرضت متاجر أخرى سعر شراء أيضًا (6.99 € في ألمانيا وإسبانيا، ¥1,000 في اليابان، ₩9,900 في كوريا، R$ 39.90 في البرازيل) ومبلغين لـ Premium خاصين بكل متجر؛ ولم يكن التطبيق مدرجًا في المتجر الفرنسي. قد تتغير الأسعار. وبحسب الصانع، تغطي عملية شراء واحدة iPhone وiPad وMac."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي ذكرها الصانع",
        "content": [
          "**كل ما يلي مصدره وصف App Store وموقع الصانع وأدلته؛ ولم يُختبر شيء منه.**"
        ],
        "items": [
          "**الدردشة والبرمجة.** ردود متدفقة، وتبديل النموذج لكل محادثة، وموجّه نظام مخصص، وإعدادات لطول الرد والإبداع، ومساعدة في البرمجة دون اتصال.",
          "**إدخال الصور.** أرفق صورة واسأل عنها؛ ويقول الصانع إنها تُقرأ على الجهاز.",
          "**توليد الصور وتحريرها.** توليد محلي للصور؛ وتصف الصفحة أيضًا التعبئة الذكية (inpainting) بقناع مرسوم.",
          "**الأدوات.** البحث في الويب والخرائط والمتصفح والتقويم والصحة والمخططات؛ وعلى Mac أو iPhone 16 Pro أو Pro Max أو أي iPhone 17 يمكن لـ Automatic Tools (مفعّلة افتراضيًا) أن تختار أداة بدلًا منك.",
          "**اللغات.** تعرض الصفحة الإنجليزية و14 لغة أخرى."
        ],
        "note": "تصف صفحة منتج الصانع أيضًا توليد الفيديو على الجهاز وتقول إنه يحتاج إلى 12 غيغابايت من الذاكرة (iPhone 17 Pro أو Mac بذاكرة 16 غيغابايت أو أكثر)؛ ولا يذكره وصف App Store ولم تستطع PromptQuorum تأكيده."
      },
      "devicesAndModels": {
        "id": "devices-models",
        "title": "الأجهزة والنماذج",
        "columns": [
          "ذاكرة الجهاز",
          "أمثلة",
          "نماذج النص المعروضة"
        ],
        "rows": [
          {
            "ذاكرة الجهاز": "4 غيغابايت (iPhone)",
            "أمثلة": "iPhone 13 وiPhone 13 mini وSE (2022)",
            "نماذج النص المعروضة": "ستة، حتى نحو 1 غيغابايت؛ يُقترح Qwen3.5-0.8B"
          },
          {
            "ذاكرة الجهاز": "6 غيغابايت (iPhone)",
            "أمثلة": "عائلة iPhone 14 وiPhone 15 وiPhone 15 Plus",
            "نماذج النص المعروضة": "يضيف Qwen3.5-2B وSmolLM3-3B وMinistral-3 3B"
          },
          {
            "ذاكرة الجهاز": "8 غيغابايت (iPhone)",
            "أمثلة": "iPhone 15 Pro وعائلة iPhone 16 وiPhone 17",
            "نماذج النص المعروضة": "يضيف Phi-4-mini وQwen3-4B (2.5 غيغابايت)"
          },
          {
            "ذاكرة الجهاز": "12 غيغابايت (iPhone)",
            "أمثلة": "iPhone 17 Pro وPro Max وAir",
            "نماذج النص المعروضة": "يضيف Qwen3.5-4B وQwen3.5-9B (5.3 غيغابايت)"
          },
          {
            "ذاكرة الجهاز": "8 غيغابايت (Mac)",
            "أمثلة": "أي Mac بمعالج Apple",
            "نماذج النص المعروضة": "13 من 16 نموذجًا، بملفات حتى 2.5 غيغابايت"
          },
          {
            "ذاكرة الجهاز": "16 أو 24 غيغابايت (Mac)",
            "أمثلة": "أي Mac بمعالج Apple",
            "نماذج النص المعروضة": "15 من 16، حتى Qwen3.5-9B (5.3 غيغابايت)"
          },
          {
            "ذاكرة الجهاز": "32 غيغابايت أو أكثر (Mac)",
            "أمثلة": "أي Mac بمعالج Apple",
            "نماذج النص المعروضة": "كل النماذج الـ16 ومنها Qwen3.6-27B (16.5 غيغابايت)"
          }
        ],
        "note": "بحسب أدلة الصانع: صفوف iPhone مأخوذة من دليل iPhone لديه (حُدّث في 31 أكتوبر 2026، وأحجام الذاكرة ينقلها الصانع من MacRumors)، وصفوف Mac من دليل Mac المكتوب للإصدار 2.5 الذي يقترح Qwen3-4B على أي Mac. تظهر النماذج التي لا تناسب الجهاز باهتة ومكتوب عليها «Incompatible with device». قد تعرض الإصدارات اللاحقة نماذج أخرى؛ ولم تفتح PromptQuorum التطبيق."
      },
      "privacy": {
        "id": "privacy",
        "title": "سياسة الخصوصية وتدفق البيانات",
        "content": [
          "**تقول بطاقة الخصوصية في App Store «لم تُجمع بيانات»، وتشير Apple إلى أن هذه المعلومة لم تتحقق منها، وتقول سياسة الصانع (سارية منذ 15 نوفمبر 2026) إن Haplo AI لا يرسل إلى Haplo أي شيء عنك ولا يتضمن حزم SDK للتحليلات أو الإعلانات.** تُحفظ المحادثات والصور المولّدة على الجهاز، وتقول السياسة إن Haplo لا يستخدم محتواك لتدريب أي نموذج، وتذكر استثناءً هو المحتوى الذي ترسله أدوات البحث في الويب والخرائط والمتصفح إلى خدمات أخرى.",
          "تغادر البيانات الجهاز بهذه الطرق: تنزيل النماذج من Hugging Face، الذي يرى طلب التنزيل وعنوان IP لكنه لا يرى ما تكتبه؛ وطلب قائمة النماذج إلى haploapp.com ويحمل نوع الجهاز وأرقام إصدارات التطبيق وذاكرة الجهاز؛ والأدوات. يذهب البحث في الويب إلى DuckDuckGo (أو إلى Bing إذا فشل) ويحمّل صفحات النتائج الأولى، وترسل الخرائط عبارة البحث مع موقعك أو مكانًا مسمّى إلى Apple، وتزور أداة المتصفح المواقع التي تحتاجها المهمة ويمكنها ملء نماذجها وإرسالها. وعندما تستشهد الإجابة بمصادر ويب تحمّل خدمة الأيقونات من Google شعارات المواقع فترى أسماءها. وترسل الأدوات محتوى إلى الخارج كلما عملت، بما في ذلك حين تبدأ «Automatic Tools» إحداها. ويمكن قراءة بيانات الصحة لتسأل عنها؛ وتقول السياسة إنها تبقى على الجهاز."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "البطاقة والسياسة كلتاهما من إفادات الصانع. التطبيق مغلق المصدر ولم تفحص PromptQuorum حركة الشبكة. ينصح وصف المتجر بإبقاء الأدوات المتصلة بالإنترنت معطّلة في جلسة دون اتصال؛ تحقّق مما يغادر الجهاز قبل إرسال طلبات حساسة إلى الأدوات. تقول أوصاف المتاجر الألمانية والإسبانية واليابانية والكورية والبرازيلية إنه لا تتبع ولا سحابة ولا وصول لأطراف ثالثة، دون ذكر استثناء الأدوات المتصلة بالإنترنت الذي تذكره صفحة الولايات المتحدة والسياسة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو iPhone وMac الذين يريدون تطبيق دردشة جاهزًا يعمل دون اتصال** ودون Terminal.",
          "**من يريد الدردشة وإدخال الصور وتوليدها في تطبيق واحد.**",
          "**من يريد عملية شراء واحدة تغطي iPhone وiPad وMac.**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نستطع التحقق منه",
        "items": [
          "**السلوك الفعلي.** لم تُقَس جودة الإجابات ولا السرعة ولا الاستخدام دون اتصال ولا البطارية ولا التخزين.",
          "**السعر والاشتراك.** تختلف صفحة المتجر والصانع (راجع قسم السعر)؛ ولم يُذكر ما الذي يفتحه Premium، ولم تشترِ PromptQuorum التطبيق.",
          "**قائمة النماذج.** يذكر وصف المتجر Gemma 2B وPhi-3 Mini وMistral 7B وLlama 3 بينما يذكر الموقع والأدلة نماذج أخرى؛ وتتبع هذه المراجعة أدلة الصانع.",
          "**توليد الفيديو.** موصوف في صفحة منتج الصانع فقط؛ ولم يتأكد في صفحة المتجر.",
          "**الشيفرة المصدرية.** التطبيق مغلق المصدر؛ وتدرج صفحة المصدر المفتوح لدى الصانع حزم Swift ومكوّنات على الجهاز مثل Mirage، لكن لا مستودع لـ Haplo AI نفسه."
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
            "المنصات": "iOS وAndroid",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "دردشة مفتوحة المصدر على الجهاز مع مكتبة نماذج خاصة بها"
          },
          {
            "التطبيق": "[Private Mind](/ar/power-local-llm/private-mind-review)",
            "المنصات": "iOS وAndroid",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "دردشة دون اتصال مفتوحة المصدر مع أسئلة عن المستندات على الجهاز"
          },
          {
            "التطبيق": "[LM Mini](/ar/power-local-llm/lm-mini-review)",
            "المنصات": "iOS وmacOS",
            "السعر / الترخيص": "مجاني + مشتريات / مغلق المصدر",
            "الفرق الرئيسي": "يجمع بين نماذج على الجهاز وخادم LM Studio أو Ollama الخاص بك"
          },
          {
            "التطبيق": "[Frankly AI](/ar/power-local-llm/frankly-ai-review)",
            "المنصات": "iOS وiPadOS",
            "السعر / الترخيص": "مجاني + Pro / مغلق المصدر",
            "الفرق الرئيسي": "دردشة لـ iPhone بشخصيات حسب المهمة وحد يومي مجاني"
          },
          {
            "التطبيق": "[Ollama](/ar/power-local-llm/ollama-review)",
            "المنصات": "macOS وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "خادم نماذج محلي يمكن لتطبيقات أخرى استخدامه؛ ولا يخدم Haplo AI تطبيقات أخرى بحسب دليل Mac"
          },
          {
            "التطبيق": "[LM Studio](/ar/power-local-llm/lm-studio-review)",
            "المنصات": "macOS وWindows وLinux",
            "السعر / الترخيص": "مجاني / ملكية خاصة",
            "الفرق الرئيسي": "تطبيق مكتبي بمتصفح نماذج وخادم محلي لأدوات أخرى"
          }
        ],
        "note": "تتغير تفاصيل المنافسين كثيرًا؛ تحقق من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يحتاج Haplo AI إلى حساب؟",
            "a": "لا. يقول موقع الصانع وسياسته إنه لا يوجد حساب؛ وتتم المشتريات عبر Apple ID."
          },
          {
            "q": "هل يعمل Haplo AI دون إنترنت؟",
            "a": "بعد تنزيل النموذج تعمل الدردشة على الجهاز. أما أدوات البحث في الويب والخرائط والمتصفح فتحتاج إلى اتصال بحكم تصميمها."
          },
          {
            "q": "هل نسخة Mac هي تطبيق iPhone نفسه؟",
            "a": "يقول دليل الصانع إنها تطبيق macOS أصلي وليست تطبيق iPhone يعمل على Mac، وتتطلب macOS 15.0 ومعالج M1 أو أحدث."
          },
          {
            "q": "هل يعمل Haplo AI على iPhone قديم؟",
            "a": "يعرض دليل الصانع فقط النماذج التي تناسب ذاكرة الهاتف، وهي ستة نماذج صغيرة على أجهزة iPhone بذاكرة 4 غيغابايت. ويذكر [تقييم أمريكي بتاريخ 19 سبتمبر 2025](https://apps.apple.com/us/app/haplo-ai-offline-private-ai/id6746702574?see-all=reviews) أعطالًا وبطء ردود على iPhone 13، ويقترح رد المطوّر خفض إعداد «Processing Power»."
          },
          {
            "q": "هل تستطيع تطبيقات أخرى استخدام نماذج Haplo AI؟",
            "a": "لا. يُظهر دليل Mac لدى الصانع أن Haplo AI لا يخدم تطبيقات أخرى، بخلاف Ollama وLM Studio."
          },
          {
            "q": "هل توجد نسخة لـ Android؟",
            "a": "ليس بعد. تقول صفحة المساعدة لدى الصانع إن تطبيقاته متاحة حاليًا حصريًا على iOS وmacOS وإنه ينظر في Android بحسب طلب المستخدمين."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يجمع Haplo AI نماذج مفتوحة وإدخال الصور وتوليدها لأجهزة iPhone وMac، وتلقى أربعة تحديثات بين 22 أكتوبر و8 نوفمبر 2026، كان آخرها الإصدار 2.9. حدوده أنه مغلق المصدر، وأن تقييماته الأمريكية 78 فقط، وأن صفحة المتجر والصانع يجيبان بشكل مختلف عن سؤال الاشتراك، وأن أدواته ترسل بيانات إلى الخارج. يناسب من يريد مساعدًا جاهزًا دون اتصال؛ ومن يحتاج إلى المصدر المفتوح فليقارن [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) أو [Private Mind](/ar/power-local-llm/private-mind-review)."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Haplo AI في App Store](https://apps.apple.com/us/app/id6746702574) — الوصف وسجل الإصدارات والمشتريات داخل التطبيق وبطاقة الخصوصية والمتطلبات والتقييمات، روجعت بتاريخ 22 ديسمبر 2026.",
          "صفحات المتاجر: [الولايات المتحدة](https://apps.apple.com/us/app/id6746702574) و[ألمانيا](https://apps.apple.com/de/app/id6746702574) و[إسبانيا](https://apps.apple.com/es/app/id6746702574) و[اليابان](https://apps.apple.com/jp/app/id6746702574) و[كوريا](https://apps.apple.com/kr/app/id6746702574) و[البرازيل](https://apps.apple.com/br/app/id6746702574) — الأسعار والتقييمات المحلية، روجعت بتاريخ 22 ديسمبر 2026.",
          "[صفحة منتج Haplo AI](https://www.haploapp.com/haplo_ai) — قائمة ميزات الصانع وبيان السعر وأمثلة النماذج.",
          "[سياسة خصوصية Haplo](https://www.haploapp.com/PrivacyPolicy) — ما يجمعه كل تطبيق؛ سارية منذ 15 نوفمبر 2026.",
          "[صفحة مساعدة Haplo](https://www.haploapp.com/help) و[صفحة «من نحن»](https://www.haploapp.com/about) و[صفحة المصدر المفتوح](https://www.haploapp.com/open-source) — المشتريات لمرة واحدة، والجواب عن Android، ووصف الشركة، والمكوّنات المنشورة (بالإنجليزية).",
          "[كيف تشغّل الذكاء الاصطناعي دون اتصال على iPhone](https://www.haploapp.com/blog/run-ai-offline-on-iphone) — دليل الصانع عن كتالوج النماذج والأدوات، حُدّث في 31 أكتوبر 2026 (بالإنجليزية).",
          "[كيف تشغّل نموذجًا لغويًا محليًا على Mac](https://www.haploapp.com/blog/run-llm-locally-on-mac) — دليل Mac لدى الصانع، حُدّث في 31 أكتوبر 2026 وكُتب للإصدار 2.5 (بالإنجليزية).",
          "[بيانات استعلام Apple عن Haplo AI](https://itunes.apple.com/lookup?id=6746702574&country=us) — البائع والإصدار وتواريخ الصدور والحد الأدنى للنظام والسعر، روجعت بتاريخ 22 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — عميل دردشة مجاني ومفتوح المصدر على الجهاز لنظامي iOS وAndroid.",
          "[مراجعة Private Mind](/ar/power-local-llm/private-mind-review) — تطبيق دردشة مجاني دون اتصال بترخيص MIT.",
          "[مراجعة LM Mini](/ar/power-local-llm/lm-mini-review) — تطبيق دردشة لـ iPhone يتصل أيضًا بخادم النماذج الخاص بك.",
          "[مراجعة LLM Hub](/ar/power-local-llm/llm-hub-review) — تطبيق دردشة بنماذج على الجهاز لنظامي Android وiOS.",
          "[أفضل تطبيقات LLM المحلية لـ iPhone في 2026](/ar/power-local-llm/best-local-llm-apps-iphone-2026) — نظرة أوسع على تطبيقات iPhone."
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-24",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Mobile & Edge LLMs",
    "heroImage": "/images/haplo-ai-review-hero-zh.webp",
    "title": "Haplo AI 评测：适用于 iPhone 和 Mac 的离线聊天与图像应用",
    "seoTitle": "Haplo AI 评测：iPhone 与 Mac 离线聊天",
    "intro": "Haplo AI 是 Haplo, LLC 推出的 iPhone、iPad 和 Mac 应用，该公司自称是2021年成立的独立软件公司。据 App Store 页面和开发者介绍，你可以下载开放语言模型，在设备上运行聊天、图像输入和图像生成，无需账号。本评测依据商店页面、开发者网站、隐私政策以及其博客上的两篇指南，核查日期为2026年12月22日。",
    "metaDescription": "Haplo AI 评测：可下载开放模型并在设备上运行聊天与图像的 iPhone、iPad 和 Mac 应用。价格、隐私政策以及哪些说法未能核实。",
    "twitterDescription": "Haplo AI 评测：一款在设备上运行开放模型的闭源 iPhone 和 Mac 应用。商店页面、开发者和隐私政策怎么说，以及各来源在哪些地方不一致。",
    "audience": "想了解 Haplo AI 是否真的在设备上运行、费用多少、哪些隐私说法有来源支持的 iPhone 和 Mac 用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Haplo AI review",
    "targetKeywords": [
      "Haplo AI 评测",
      "Haplo AI iPhone",
      "iPhone 离线 AI",
      "Mac 私密 AI 聊天",
      "设备端 LLM iOS",
      "iPhone 离线运行 LLM",
      "Haplo AI 对比 PocketPal"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac"
    ],
    "leadAnswerBlock": "**Haplo AI 是一款闭源的 iPhone、iPad 和 Mac 应用，据开发者称，它在设备上用开放模型运行聊天和图像功能，无需账号。** **请先确认价格：商店页面显示 Premium 内购，而开发者称没有订阅。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Haplo AI 会在我的设备上运行吗？",
        "answer": "据开发者称会：从 Hugging Face 一次性下载模型后，聊天内容和生成的图像都留在 iPhone 或 Mac 上。PromptQuorum 没有测试该应用，而且它的网页搜索、地图和浏览器工具在运行时确实会向外发送数据。",
        "bullets": [
          "在 [App Store](https://apps.apple.com/us/app/id6746702574) 获取，版本 2.9（2026年11月8日发布），要求 iOS 或 iPadOS 17.0 及以上，以及搭载 Apple M1 或更新芯片的 macOS 15.0 及以上。",
          "Premium：商店页面显示两个 Premium 内购项目，没有说明它们解锁什么，见“价格”。",
          "据开发者的隐私政策，没有 Haplo 服务器会收到你的提示词。"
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
        "label": "Haplo AI 是什么？",
        "anchor": "what-is-haplo-ai"
      },
      {
        "label": "聊天在哪里运行",
        "anchor": "where-it-runs"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "价格",
        "anchor": "pricing"
      },
      {
        "label": "开发者列出的功能",
        "anchor": "key-features"
      },
      {
        "label": "设备与模型",
        "anchor": "devices-models"
      },
      {
        "label": "隐私政策与数据流向",
        "anchor": "privacy"
      },
      {
        "label": "适合谁用",
        "anchor": "who-should-use"
      },
      {
        "label": "我们未能核实的内容",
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
            "text": "Haplo AI 是一款闭源的 iPhone、iPad 和 Mac 聊天应用，下载开放语言模型并在设备上运行，无需账号。"
          },
          {
            "type": "plain-terms",
            "text": "从 App Store 安装，下载适合设备的模型即可聊天。开发者还列出了图像输入、图像生成和网页搜索等可选工具，这些工具运行时会向外发送数据。"
          }
        ],
        "items": [
          "开发者：Haplo, LLC，据其“关于”页面是2021年成立的独立软件公司；Haplo AI 于2025年6月3日首次发布，列出25个版本，最近一次更新是2026年11月8日（版本 2.9）。",
          "评分数量：美国 App Store 有 78 个评分，平均 4.0；德国、西班牙、日本、韩国和巴西商店各只有 1 至 7 个评分，样本太少，难以判断。",
          "模型：开发者的指南列出 Qwen、Phi、Ministral 和 SmolLM 等开放模型，以及 Stable Diffusion 图像模型和一个小型视觉模型。",
          "平台：同一个 App Store 页面涵盖 iPhone、iPad、Mac 和 Apple Vision；Mac 版需要 Apple silicon。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据 App Store 页面、苹果的查询数据、开发者网站、隐私政策以及两篇博客指南，核查日期为2026年12月22日。未做实际使用、网络抓包或基准测试。"
          }
        ]
      },
      "overview": {
        "id": "what-is-haplo-ai",
        "title": "Haplo AI 是什么？",
        "content": [
          "**Haplo AI 是一款适用于 iPhone、iPad 和 Mac 的聊天应用，可下载开放语言模型并在设备上运行。** 美国 App Store 中的标题是“Haplo AI: Offline & Private AI”，德国商店称为“Haplo KI: Private & Offline KI”。开发者 Haplo, LLC 自称是2021年成立的独立软件公司，用 Swift 为 iPhone、iPad、Mac 和 Apple Watch 开发原生应用。",
          "Haplo AI 只是开发者的多款应用之一。同一公司的股票分析应用 Haplo AI Investing 是另一款产品。"
        ]
      },
      "whereItRuns": {
        "id": "where-it-runs",
        "title": "聊天在哪里运行",
        "content": [
          "**开发者称 Haplo AI 是本地运行的：模型在设备上运行，聊天记录也保存在设备上，中间没有 Haplo 服务器。**"
        ],
        "items": [
          "**模型。** 从 Hugging Face 一次性下载。开发者的指南描述了一个目录，在 iPhone 上大小从约100 MB到约5.7 GB，按设备内存筛选，包括 Qwen、Phi-4-mini、Ministral 3 和 SmolLM 等模型，以4位 GGUF 文件通过 llama.cpp 运行。",
          "**苹果自家模型。** 据开发者的 iPhone 指南，在运行 iOS 26 及以上、支持 Apple Intelligence 的 iPhone 上，该应用会在模型选择器中把苹果的模型列为“Apple Intelligence”，开启 Apple Intelligence 后即可使用；据其 Mac 指南，在 macOS 26 及以上并开启 Apple Intelligence 的 Mac 上，也可使用苹果自家的设备端模型。",
          "**图像。** 图像输入使用一个小型视觉模型。图像生成使用 Stable Diffusion 2.1 Base 和 1.5 等模型，在 8 GB 及以上内存的手机上还可使用 Z-Image-Turbo 等更大的模型。",
          "**哪些内容会联网。** 模型下载，以及隐私部分说明的工具。"
        ],
        "note": "这些细节来自开发者网站和两篇描述应用代码的博客指南；PromptQuorum 没有打开该应用。"
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "columns": [
          "平台",
          "获取途径"
        ],
        "rows": [
          {
            "平台": "iPhone 和 iPad",
            "获取途径": "[App Store](https://apps.apple.com/us/app/id6746702574)"
          },
          {
            "平台": "Mac",
            "获取途径": "[Mac App Store](https://apps.apple.com/us/app/id6746702574)"
          },
          {
            "平台": "Android 和 Windows",
            "获取途径": "未找到版本"
          },
          {
            "平台": "网站",
            "获取途径": "[haploapp.com/haplo_ai](https://www.haploapp.com/haplo_ai)"
          },
          {
            "平台": "隐私政策",
            "获取途径": "[Haplo 隐私政策](https://www.haploapp.com/PrivacyPolicy)"
          }
        ],
        "note": "iPhone 和 iPad: iOS 或 iPadOS 17.0 及以上；同一通用页面。Mac: 同一页面；macOS 15.0 及以上，Apple M1 或更新芯片。网站: 开发者的产品页。隐私政策: 2026年11月15日生效。评测版本：2.9，发布于2026年11月8日；这是应用的最新更新，因此不适用停止维护警告。当前版本的更新说明提到修复已下载模型开始首次回答时的崩溃、大更新后显示新功能的界面，以及不再弹出评分请求；版本历史中的各条记录只有关于错误修复和功能改进的通用说明。"
      },
      "pricing": {
        "id": "pricing",
        "title": "价格",
        "content": [
          "**商店页面与开发者对是否有订阅说法不一，购买前请先查看商店页面。** 2026年12月22日，美国页面显示购买价 $5.99，另有两个名为 Haplo AI Premium 的内购项目，每月 $1.99 或每年 $12.99，但没有说明 Premium 解锁什么。开发者的产品页写着“$5.99 once, with no subscription”，帮助页把 Haplo AI 归入无需订阅的一次性购买，其 Mac 指南（2026年10月31日更新）说法相同，商店描述则写着“One-time purchase. No subscription.”",
          "同一天，其他地区商店也标有购买价（德国和西班牙 €6.99，日本 ¥1,000，韩国 ₩9,900，巴西 R$ 39.90）以及各自的两个 Premium 金额；法国商店未上架该应用。价格可能变动。据开发者称，一次购买即覆盖 iPhone、iPad 和 Mac。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "开发者列出的功能",
        "content": [
          "**以下内容全部来自 App Store 描述、开发者网站及其指南，均未经测试。**"
        ],
        "items": [
          "**聊天与代码。** 流式回答、按对话切换模型、自定义系统提示词、回复长度和创意程度设置，以及离线代码辅助。",
          "**图像输入。** 附上照片并提问；开发者称照片在设备上读取。",
          "**图像生成与编辑。** 在本地生成图像；页面还描述了用手绘遮罩进行局部重绘（inpainting）。",
          "**工具。** 网页搜索、地图、浏览器、日历、健康和图表；在 Mac、iPhone 16 Pro 或 Pro Max 以及任何 iPhone 17 上，“Automatic Tools”（默认开启）可以替你选用某个工具。",
          "**语言。** 页面显示英语及另外14种语言。"
        ],
        "note": "开发者的产品页还介绍了设备上的视频生成，称需要 12 GB 内存（iPhone 17 Pro 或 16 GB 及以上的 Mac）；App Store 描述没有提到，PromptQuorum 也无法确认。"
      },
      "devicesAndModels": {
        "id": "devices-models",
        "title": "设备与模型",
        "columns": [
          "设备内存",
          "示例设备",
          "提供的文本模型"
        ],
        "rows": [
          {
            "设备内存": "4 GB（iPhone）",
            "示例设备": "iPhone 13、13 mini、SE（2022）",
            "提供的文本模型": "6 个，最大约 1 GB；推荐 Qwen3.5-0.8B"
          },
          {
            "设备内存": "6 GB（iPhone）",
            "示例设备": "iPhone 14 系列、15、15 Plus",
            "提供的文本模型": "新增 Qwen3.5-2B、SmolLM3-3B、Ministral-3 3B"
          },
          {
            "设备内存": "8 GB（iPhone）",
            "示例设备": "iPhone 15 Pro、16 系列、17",
            "提供的文本模型": "新增 Phi-4-mini 和 Qwen3-4B（2.5 GB）"
          },
          {
            "设备内存": "12 GB（iPhone）",
            "示例设备": "iPhone 17 Pro、Pro Max、Air",
            "提供的文本模型": "新增 Qwen3.5-4B 和 Qwen3.5-9B（5.3 GB）"
          },
          {
            "设备内存": "8 GB（Mac）",
            "示例设备": "Apple 芯片 Mac",
            "提供的文本模型": "16 个中的 13 个，文件最大 2.5 GB"
          },
          {
            "设备内存": "16 或 24 GB（Mac）",
            "示例设备": "Apple 芯片 Mac",
            "提供的文本模型": "16 个中的 15 个，最大到 Qwen3.5-9B（5.3 GB）"
          },
          {
            "设备内存": "32 GB 及以上（Mac）",
            "示例设备": "Apple 芯片 Mac",
            "提供的文本模型": "全部 16 个，含 Qwen3.6-27B（16.5 GB）"
          }
        ],
        "note": "据开发者的指南：iPhone 各行来自其 iPhone 指南（2026年10月31日更新，内存容量由开发者引自 MacRumors），Mac 各行来自为版本 2.5 编写的 Mac 指南，后者建议所有 Mac 使用 Qwen3-4B。装不下的模型会变暗并标注“Incompatible with device”。后续版本可能列出其他模型；PromptQuorum 没有打开该应用。"
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私政策与数据流向",
        "content": [
          "**App Store 隐私标签写着“未收集数据”，苹果注明该信息未经苹果核实；开发者的政策（2026年11月15日生效）称 Haplo AI 不会向 Haplo 发送任何关于你的信息，也不含分析或广告 SDK。** 聊天内容和生成的图像保存在设备上，政策还称 Haplo 不会用你的内容训练任何模型，并把网页搜索、地图和浏览器工具发往其他服务的内容列为例外。",
          "数据会通过以下途径离开设备：从 Hugging Face 下载模型（它能看到下载请求和你的 IP 地址，但看不到你的提示词）；向 haploapp.com 发送的模型列表请求（含设备类型、应用版本号和设备内存）；以及各类工具。网页搜索发往 DuckDuckGo（失败时改用 Bing）并加载排名靠前的结果页面，地图会把搜索词加上你的位置或指定地点发给苹果，浏览器工具会访问任务所需的网站，并可填写和提交其表单。当回答引用网页来源时，谷歌的图标服务会加载这些网站的标志，因此能看到网站名称。工具每次运行都会把内容发往外部，包括由 Automatic Tools 启动时。健康数据可被读取，以便你就此提问；据政策，它留在设备上。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "标签和政策都是开发者自己的说法。该应用是闭源的，PromptQuorum 没有检查网络流量。商店描述建议离线使用时关闭联网工具；向工具发送敏感内容之前，请先确认有哪些内容会离开设备。德国、西班牙、日本、韩国和巴西商店的描述称没有追踪、没有云端、没有第三方访问，没有提到美国页面和政策所说的联网工具例外。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁用",
        "items": [
          "**想要开箱即用的离线聊天应用的 iPhone 和 Mac 用户**，无需使用终端。",
          "**希望在一个应用里完成聊天、图像输入和图像生成的人。**",
          "**希望一次购买即覆盖 iPhone、iPad 和 Mac 的用户。**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们未能核实的内容",
        "items": [
          "**实际表现。** 未测量回答质量、速度、离线使用、电池和存储占用。",
          "**价格与订阅。** 商店页面与开发者说法不一（见“价格”）；Premium 解锁什么没有说明，PromptQuorum 也没有购买该应用。",
          "**模型列表。** 商店描述列出 Gemma 2B、Phi-3 Mini、Mistral 7B 和 Llama 3，而网站和指南列出的是其他模型；本评测以开发者的指南为准。",
          "**视频生成。** 仅在开发者的产品页中介绍，商店页面上未能确认。",
          "**源代码。** 该应用是闭源的；开发者的开源页面列出 Swift 包和 Mirage 等设备端组件，但没有 Haplo AI 本身的代码仓库。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)",
            "平台": "iOS、Android",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "开源的设备端聊天，自带模型库"
          },
          {
            "应用": "[Private Mind](/zh/power-local-llm/private-mind-review)",
            "平台": "iOS、Android",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "开源的离线聊天，支持设备端文档问答"
          },
          {
            "应用": "[LM Mini](/zh/power-local-llm/lm-mini-review)",
            "平台": "iOS、macOS",
            "价格 / 许可证": "免费 + 内购 / 闭源",
            "主要区别": "把设备端模型与你自己的 LM Studio 或 Ollama 服务器结合"
          },
          {
            "应用": "[Frankly AI](/zh/power-local-llm/frankly-ai-review)",
            "平台": "iOS、iPadOS",
            "价格 / 许可证": "免费 + Pro / 闭源",
            "主要区别": "带任务角色和每日免费额度的 iPhone 聊天"
          },
          {
            "应用": "[Ollama](/zh/power-local-llm/ollama-review)",
            "平台": "macOS、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "本地模型服务器，其他应用可调用；据其 Mac 指南，Haplo AI 不为其他应用提供服务"
          },
          {
            "应用": "[LM Studio](/zh/power-local-llm/lm-studio-review)",
            "平台": "macOS、Windows、Linux",
            "价格 / 许可证": "免费 / 专有",
            "主要区别": "带模型浏览器和本地服务器的桌面应用，可供其他工具调用"
          }
        ],
        "note": "竞品信息变化频繁；请在各应用自己的商店页面确认当前价格、许可证和平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Haplo AI 需要账号吗？",
            "a": "不需要。开发者的网站和政策都说没有账号；购买通过你的 Apple ID 完成。"
          },
          {
            "q": "Haplo AI 没有网络也能用吗？",
            "a": "模型下载完成后，聊天在设备上运行。网页搜索、地图和浏览器工具按设计需要联网。"
          },
          {
            "q": "Mac 版就是 iPhone 应用吗？",
            "a": "开发者的指南称它是原生 macOS 应用，而不是在 Mac 上运行的 iPhone 应用，要求 macOS 15.0 和 M1 或更新的芯片。"
          },
          {
            "q": "Haplo AI 能在旧款 iPhone 上运行吗？",
            "a": "开发者的指南只提供内存装得下的模型，4 GB 的 iPhone 上是 6 个小模型。[2025年9月19日的一条美国评价](https://apps.apple.com/us/app/haplo-ai-offline-private-ai/id6746702574?see-all=reviews)提到在 iPhone 13 上崩溃且回复很慢，开发者的回复建议调低“Processing Power”设置。"
          },
          {
            "q": "其他应用能调用 Haplo AI 的模型吗？",
            "a": "不能。开发者的 Mac 指南标明 Haplo AI 不为其他应用提供服务，这一点与 Ollama 和 LM Studio 不同。"
          },
          {
            "q": "有 Android 版本吗？",
            "a": "目前没有。开发者的帮助页称其应用目前仅提供 iOS 和 macOS 版本，并会根据用户需求考虑 Android。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Haplo AI 把开放模型、图像输入和图像生成整合到 iPhone 和 Mac 上，2026年10月22日至11月8日期间收到四次更新，最新为版本 2.9。它的局限是闭源、美国只有 78 个评分、商店页面与开发者对订阅问题的说法不同，以及会向外发送数据的工具。适合想要一款现成离线助手的读者；需要开源的读者应比较 [PocketPal AI](/zh/power-local-llm/pocketpal-ai-review) 或 [Private Mind](/zh/power-local-llm/private-mind-review)。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[App Store 上的 Haplo AI](https://apps.apple.com/us/app/id6746702574) — 描述、版本历史、内购、隐私标签、系统要求和评分，核查于2026年12月22日。",
          "各地区商店页面：[美国](https://apps.apple.com/us/app/id6746702574)、[德国](https://apps.apple.com/de/app/id6746702574)、[西班牙](https://apps.apple.com/es/app/id6746702574)、[日本](https://apps.apple.com/jp/app/id6746702574)、[韩国](https://apps.apple.com/kr/app/id6746702574)、[巴西](https://apps.apple.com/br/app/id6746702574) — 当地价格与评分，核查于2026年12月22日。",
          "[Haplo AI 产品页](https://www.haploapp.com/haplo_ai) — 开发者的功能列表、价格说明和模型示例。",
          "[Haplo 隐私政策](https://www.haploapp.com/PrivacyPolicy) — 各应用收集的内容；2026年11月15日生效。",
          "[Haplo 帮助页](https://www.haploapp.com/help)、[关于页面](https://www.haploapp.com/about)和[开源页面](https://www.haploapp.com/open-source) — 一次性购买、Android 答复、公司介绍和已发布的组件（英文）。",
          "[如何在 iPhone 上离线运行 AI](https://www.haploapp.com/blog/run-ai-offline-on-iphone) — 开发者关于模型目录和工具的指南，2026年10月31日更新（英文）。",
          "[如何在 Mac 上本地运行 LLM](https://www.haploapp.com/blog/run-llm-locally-on-mac) — 开发者的 Mac 指南，2026年10月31日更新，针对版本 2.5 编写（英文）。",
          "[苹果提供的 Haplo AI 查询数据](https://itunes.apple.com/lookup?id=6746702574&country=us) — 卖家、版本、发布日期、最低系统和价格，核查于2026年12月22日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[PocketPal AI 评测](/zh/power-local-llm/pocketpal-ai-review) — 适用于 iOS 和 Android 的免费开源设备端聊天客户端。",
          "[Private Mind 评测](/zh/power-local-llm/private-mind-review) — 采用 MIT 许可证的免费离线聊天应用。",
          "[LM Mini 评测](/zh/power-local-llm/lm-mini-review) — 也能连接你自己的模型服务器的 iPhone 聊天应用。",
          "[LLM Hub 评测](/zh/power-local-llm/llm-hub-review) — 适用于 Android 和 iOS 的设备端聊天应用。",
          "[2026年 iPhone 最佳本地 LLM 应用](/zh/power-local-llm/best-local-llm-apps-iphone-2026) — 范围更广的 iPhone 应用汇总。"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-24",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Mobile & Edge LLMs",
    "heroImage": "/images/haplo-ai-review-hero-ko.webp",
    "title": "Haplo AI 리뷰: iPhone·Mac용 오프라인 채팅·이미지 앱",
    "seoTitle": "Haplo AI 리뷰: iPhone·Mac 오프라인 AI 채팅",
    "intro": "Haplo AI는 스스로를 2021년에 설립된 독립 소프트웨어 회사라고 소개하는 Haplo, LLC가 만든 iPhone·iPad·Mac용 앱입니다. App Store 정보와 개발사에 따르면 오픈 언어 모델을 내려받아 채팅, 이미지 입력, 이미지 생성을 계정 없이 기기에서 실행합니다. 이 리뷰는 스토어 페이지, 개발사 웹사이트, 개인정보 처리방침, 블로그의 안내 글 두 편을 2026년 12월 22일에 확인한 내용을 바탕으로 합니다.",
    "metaDescription": "Haplo AI 리뷰: 오픈 모델을 내려받아 채팅과 이미지를 기기에서 실행하는 iPhone·iPad·Mac 앱. 가격, 개인정보, 확인하지 못한 점.",
    "twitterDescription": "Haplo AI 리뷰: 오픈 모델을 기기에서 실행하는 클로즈드 소스 iPhone·Mac 앱. 스토어 페이지, 개발사, 개인정보 처리방침의 설명과 출처 간 불일치를 정리합니다.",
    "audience": "Haplo AI가 정말 기기에서 실행되는지, 비용은 얼마인지, 어떤 개인정보 주장이 출처로 뒷받침되는지 알고 싶은 iPhone·Mac 사용자를 위한 글입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Haplo AI review",
    "targetKeywords": [
      "Haplo AI 리뷰",
      "Haplo AI iPhone",
      "iPhone 오프라인 AI",
      "Mac 프라이빗 AI 채팅",
      "온디바이스 LLM iOS",
      "iPhone LLM 오프라인 실행",
      "Haplo AI PocketPal 비교"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "iPhone",
      "iPad",
      "Mac"
    ],
    "leadAnswerBlock": "**Haplo AI는 클로즈드 소스 iPhone·iPad·Mac 앱으로, 개발사 설명에 따르면 오픈 모델로 채팅과 이미지를 계정 없이 기기에서 실행합니다.** **먼저 가격을 확인하세요. 스토어 페이지에는 Premium 앱 내 구입이 표시되지만, 개발사는 구독이 없다고 설명합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Haplo AI는 내 기기에서 실행되나요?",
        "answer": "개발사에 따르면 그렇습니다. Hugging Face에서 모델을 한 번 내려받은 뒤에는 채팅과 생성된 이미지가 iPhone이나 Mac에 남습니다. PromptQuorum은 앱을 테스트하지 않았으며, 웹 검색·지도·브라우저 도구는 실행될 때 데이터를 외부로 보냅니다.",
        "bullets": [
          "[App Store](https://apps.apple.com/kr/app/id6746702574)에서 받을 수 있으며 버전은 2026년 11월 8일에 나온 2.9, iOS·iPadOS 17.0 이상, Apple M1 이상 칩을 탑재한 macOS 15.0 이상이 필요합니다.",
          "Premium: 스토어 페이지에는 Premium 앱 내 구입이 두 가지 있지만 무엇이 열리는지는 적혀 있지 않습니다. '가격'을 참고하세요.",
          "개발사의 개인정보 처리방침에 따르면 어떤 Haplo 서버도 프롬프트를 받지 않습니다."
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
        "label": "Haplo AI란 무엇인가",
        "anchor": "what-is-haplo-ai"
      },
      {
        "label": "채팅은 어디에서 실행되나",
        "anchor": "where-it-runs"
      },
      {
        "label": "구하는 방법",
        "anchor": "get-it"
      },
      {
        "label": "가격",
        "anchor": "pricing"
      },
      {
        "label": "개발사가 밝힌 기능",
        "anchor": "key-features"
      },
      {
        "label": "기기와 모델",
        "anchor": "devices-models"
      },
      {
        "label": "개인정보 처리방침과 데이터 흐름",
        "anchor": "privacy"
      },
      {
        "label": "이런 분께 적합합니다",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 점",
        "anchor": "who-should-not-use"
      },
      {
        "label": "경쟁 앱과 대안",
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
            "text": "Haplo AI는 오픈 언어 모델을 내려받아 계정 없이 기기에서 실행하는 클로즈드 소스 iPhone·iPad·Mac 채팅 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "App Store에서 설치하고, 기기에 맞는 모델을 내려받아 채팅합니다. 개발사는 이미지 입력, 이미지 생성, 웹 검색 같은 선택 도구도 밝히는데, 이 도구는 실행될 때 데이터를 외부로 보냅니다."
          }
        ],
        "items": [
          "개발사: Haplo, LLC. 소개 페이지에 따르면 2021년에 설립된 독립 소프트웨어 회사입니다. Haplo AI는 2025년 6월 3일에 처음 출시되었고 25개 버전이 올라와 있으며, 마지막 업데이트는 2026년 11월 8일(버전 2.9)입니다.",
          "평점 수: 미국 App Store에는 평점 78개(평균 4.0)가 있고, 독일·스페인·일본·한국·브라질 스토어에는 각 1~7개뿐이라 판단하기에는 너무 적습니다.",
          "모델: 개발사 안내 글에는 Qwen, Phi, Ministral, SmolLM 같은 오픈 모델과 Stable Diffusion 이미지 모델, 작은 비전 모델이 나옵니다.",
          "플랫폼: 하나의 App Store 페이지가 iPhone, iPad, Mac, Apple Vision을 모두 다루며 Mac 버전에는 Apple silicon이 필요합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 App Store 페이지, Apple 조회 데이터, 개발사 웹사이트와 개인정보 처리방침, 블로그의 안내 글 두 편을 2026년 12월 22일에 확인한 내용을 바탕으로 합니다. 직접 사용, 네트워크 검사, 벤치마크는 하지 않았습니다."
          }
        ]
      },
      "overview": {
        "id": "what-is-haplo-ai",
        "title": "Haplo AI란 무엇인가",
        "content": [
          "**Haplo AI는 오픈 언어 모델을 내려받아 기기에서 실행하는 iPhone·iPad·Mac용 채팅 앱입니다.** 미국 App Store 제목은 'Haplo AI: Offline & Private AI', 독일 스토어에서는 'Haplo KI: Private & Offline KI'입니다. 개발사 Haplo, LLC는 2021년에 설립된 독립 소프트웨어 회사로, iPhone·iPad·Mac·Apple Watch용 네이티브 Swift 앱을 만든다고 설명합니다.",
          "Haplo AI는 개발사의 여러 앱 가운데 하나입니다. 같은 회사의 주식 분석 앱 Haplo AI Investing은 다른 제품입니다."
        ]
      },
      "whereItRuns": {
        "id": "where-it-runs",
        "title": "채팅은 어디에서 실행되나",
        "content": [
          "**개발사는 Haplo AI를 로컬 방식이라고 설명합니다. 모델은 기기에서 실행되고 채팅도 기기에 저장되며 중간에 Haplo 서버는 없습니다.**"
        ],
        "items": [
          "**모델.** Hugging Face에서 한 번 내려받습니다. 개발사 안내 글은 iPhone에서 약 100 MB부터 약 5.7 GB까지의 카탈로그를 기기 메모리에 맞춰 걸러 보여 주며, Qwen, Phi-4-mini, Ministral 3, SmolLM 같은 모델을 4비트 GGUF 파일로 llama.cpp에서 실행한다고 설명합니다.",
          "**Apple의 모델.** 개발사 iPhone 안내 글에 따르면 iOS 26 이상을 실행하는 Apple Intelligence iPhone에서는 모델 선택기에 Apple의 모델이 'Apple Intelligence'로 표시되며 Apple Intelligence를 켜면 바로 쓸 수 있습니다. Mac 안내 글에 따르면 macOS 26 이상에서 Apple Intelligence를 켠 Mac에서도 Apple이 만든 온디바이스 모델을 쓸 수 있습니다.",
          "**이미지.** 이미지 입력은 작은 비전 모델을 사용합니다. 이미지 생성은 Stable Diffusion 2.1 Base와 1.5 같은 모델을 쓰며, RAM 8 GB 이상 휴대폰에서는 Z-Image-Turbo 같은 더 큰 모델도 씁니다.",
          "**인터넷으로 나가는 것.** 모델 다운로드와 개인정보 항목에서 다루는 도구입니다."
        ],
        "note": "이 내용은 개발사 사이트와 앱의 코드를 설명하는 블로그 안내 글 두 편에서 가져왔으며, PromptQuorum은 앱을 열어 보지 않았습니다."
      },
      "getIt": {
        "id": "get-it",
        "title": "구하는 방법",
        "columns": [
          "플랫폼",
          "받는 곳"
        ],
        "rows": [
          {
            "플랫폼": "iPhone·iPad",
            "받는 곳": "[App Store](https://apps.apple.com/kr/app/id6746702574)"
          },
          {
            "플랫폼": "Mac",
            "받는 곳": "[Mac App Store](https://apps.apple.com/kr/app/id6746702574)"
          },
          {
            "플랫폼": "Android·Windows",
            "받는 곳": "빌드를 찾지 못했습니다"
          },
          {
            "플랫폼": "웹사이트",
            "받는 곳": "[haploapp.com/haplo_ai](https://www.haploapp.com/haplo_ai)"
          },
          {
            "플랫폼": "개인정보 처리방침",
            "받는 곳": "[Haplo 개인정보 처리방침](https://www.haploapp.com/PrivacyPolicy)"
          }
        ],
        "note": "iPhone·iPad: iOS·iPadOS 17.0 이상, 통합 페이지 하나. Mac: 같은 페이지, macOS 15.0 이상, Apple M1 이상 칩. 웹사이트: 개발사의 제품 페이지. 개인정보 처리방침: 2026년 11월 15일 시행. 확인한 버전: 2026년 11월 8일에 출시된 2.9입니다. 앱의 최신 업데이트이므로 유지 관리 중단 경고는 적용되지 않습니다. 현재 버전의 업데이트 내용에는 내려받은 모델이 첫 답변을 시작할 때의 충돌 수정, 큰 업데이트 뒤 새 기능을 보여 주는 화면, 더 이상 평점을 요청하지 않는 변경이 나와 있습니다. 버전 기록의 각 항목에는 버그 수정과 기능 개선이라는 일반 문구만 있습니다."
      },
      "pricing": {
        "id": "pricing",
        "title": "가격",
        "content": [
          "**스토어 페이지와 개발사가 구독 여부를 다르게 설명하므로 구매 전에 스토어 페이지를 확인해야 합니다.** 2026년 12월 22일 기준으로 한국 스토어에는 구매 가격 ₩9,900과 Haplo AI Premium이라는 앱 내 구입 ₩3,300, ₩22,000이 표시되며 Premium이 무엇을 여는지는 적혀 있지 않습니다(평점 1개, 5.0). 미국 페이지에는 $5.99와 월 $1.99, 연 $12.99의 Premium이 있습니다. 개발사 제품 페이지는 '$5.99 once, with no subscription'이라 하고, 도움말 페이지는 Haplo AI를 구독 없는 일회성 구매로 분류하며, Mac 안내 글(2026년 10월 31일 업데이트)도 같은 내용이고, 스토어 설명에는 'One-time purchase. No subscription.'이라고 적혀 있습니다.",
          "같은 날짜 기준으로 다른 국가 스토어에도 구매 가격이 있고(독일·스페인 6,99 €, 일본 ¥1,000, 브라질 R$ 39,90) Premium 금액도 스토어마다 다릅니다. 프랑스 스토어에는 앱이 올라 있지 않았습니다. 가격은 바뀔 수 있습니다. 개발사에 따르면 한 번의 구매로 iPhone, iPad, Mac을 모두 쓸 수 있습니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "개발사가 밝힌 기능",
        "content": [
          "**아래 내용은 모두 App Store 설명, 개발사 사이트와 안내 글에서 가져온 것이며 테스트한 것은 없습니다.**"
        ],
        "items": [
          "**채팅과 코드.** 스트리밍 답변, 대화별 모델 전환, 사용자 지정 시스템 프롬프트, 답변 길이와 창의성 설정, 오프라인 코드 도움.",
          "**이미지 입력.** 사진을 첨부해 질문할 수 있으며 개발사는 사진이 기기에서 읽힌다고 합니다.",
          "**이미지 생성과 편집.** 이미지를 기기에서 생성하며, 스토어 설명에는 직접 그린 마스크로 하는 인페인팅도 나옵니다.",
          "**도구.** 웹 검색, 지도, 브라우저, 캘린더, 건강, 차트. Mac, iPhone 16 Pro·Pro Max, 모든 iPhone 17에서는 'Automatic Tools'(기본 켜짐)가 도구를 대신 고를 수 있습니다.",
          "**언어.** 스토어 페이지에는 영어와 14개 언어가 표시됩니다."
        ],
        "note": "개발사 제품 페이지에는 기기에서 하는 동영상 생성도 소개되어 있고 12GB 메모리(iPhone 17 Pro 또는 16GB 이상의 Mac)가 필요하다고 합니다. App Store 설명에는 나오지 않으며 PromptQuorum은 확인하지 못했습니다."
      },
      "devicesAndModels": {
        "id": "devices-models",
        "title": "기기와 모델",
        "columns": [
          "기기 메모리",
          "기기 예시",
          "제공되는 텍스트 모델"
        ],
        "rows": [
          {
            "기기 메모리": "4GB (iPhone)",
            "기기 예시": "iPhone 13, 13 mini, SE(2022)",
            "제공되는 텍스트 모델": "6개, 약 1GB까지. Qwen3.5-0.8B 권장"
          },
          {
            "기기 메모리": "6GB (iPhone)",
            "기기 예시": "iPhone 14 시리즈, 15, 15 Plus",
            "제공되는 텍스트 모델": "Qwen3.5-2B, SmolLM3-3B, Ministral-3 3B 추가"
          },
          {
            "기기 메모리": "8GB (iPhone)",
            "기기 예시": "iPhone 15 Pro, 16 시리즈, 17",
            "제공되는 텍스트 모델": "Phi-4-mini와 Qwen3-4B(2.5GB) 추가"
          },
          {
            "기기 메모리": "12GB (iPhone)",
            "기기 예시": "iPhone 17 Pro, Pro Max, Air",
            "제공되는 텍스트 모델": "Qwen3.5-4B와 Qwen3.5-9B(5.3GB) 추가"
          },
          {
            "기기 메모리": "8GB (Mac)",
            "기기 예시": "Apple 실리콘 Mac",
            "제공되는 텍스트 모델": "16개 중 13개, 파일 최대 2.5GB"
          },
          {
            "기기 메모리": "16GB 또는 24GB (Mac)",
            "기기 예시": "Apple 실리콘 Mac",
            "제공되는 텍스트 모델": "16개 중 15개, Qwen3.5-9B(5.3GB)까지"
          },
          {
            "기기 메모리": "32GB 이상 (Mac)",
            "기기 예시": "Apple 실리콘 Mac",
            "제공되는 텍스트 모델": "Qwen3.6-27B(16.5GB) 포함 16개 전부"
          }
        ],
        "note": "개발사 안내 글에 따르면 iPhone 행은 iPhone 안내 글(2026년 10월 31일 업데이트, 메모리 용량은 개발사가 MacRumors에서 가져옴)에, Mac 행은 버전 2.5용으로 쓰인 Mac 안내 글에 근거하며, 후자는 모든 Mac에 Qwen3-4B를 권합니다. 기기에 맞지 않는 모델은 흐리게 표시되고 'Incompatible with device'라고 적힙니다. 이후 버전에서는 다른 모델이 나올 수 있습니다. PromptQuorum은 앱을 열어 보지 않았습니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보 처리방침과 데이터 흐름",
        "content": [
          "**App Store 개인정보 라벨은 '데이터 수집 안 함'이며 Apple은 이를 Apple이 확인하지 않은 정보로 표시합니다. 개발사 방침(2026년 11월 15일 시행)은 Haplo AI가 Haplo에 사용자 정보를 보내지 않으며 분석이나 광고 SDK도 포함하지 않는다고 밝힙니다.** 채팅과 생성된 이미지는 기기에 저장되고, 방침에 따르면 Haplo는 콘텐츠를 어떤 모델의 학습에도 쓰지 않으며, 예외로 웹 검색·지도·브라우저 도구가 다른 서비스로 보내는 내용을 듭니다.",
          "데이터는 다음 경로로 기기를 떠납니다. Hugging Face에서 모델을 내려받을 때(다운로드 요청과 IP 주소는 보이지만 프롬프트는 보이지 않음), haploapp.com으로 보내는 모델 목록 요청(기기 종류, 앱 버전 번호, 기기 메모리 포함), 그리고 도구입니다. 웹 검색은 DuckDuckGo(실패하면 Bing)로 가서 상위 결과 페이지를 불러오고, 지도는 검색어와 사용자의 위치 또는 지정한 장소를 Apple에 보내며, 브라우저 도구는 작업에 필요한 사이트를 방문해 그 양식을 채우고 제출할 수 있습니다. 답변이 웹 출처를 인용하면 Google의 아이콘 서비스가 사이트 로고를 불러오므로 사이트 이름이 보입니다. 도구는 실행될 때마다 내용을 외부로 보내며, Automatic Tools가 도구를 시작할 때도 마찬가지입니다. 건강 데이터는 질문을 위해 읽을 수 있으며, 방침에 따르면 기기에 남습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "라벨과 방침은 모두 개발사의 설명입니다. 앱은 클로즈드 소스이고 PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다. 스토어 설명은 오프라인 세션에서는 온라인 도구를 꺼 두라고 권합니다. 반면 한국 스토어 설명은 '추적, 클라우드, 제3자 접근이 없습니다'라고만 하고, 미국 페이지와 방침이 밝히는 온라인 도구의 예외는 언급하지 않습니다. 민감한 내용을 도구에 보내기 전에 기기에서 무엇이 나가는지 확인하세요."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**바로 쓸 수 있는 오프라인 채팅 앱을 원하는 iPhone·Mac 사용자**(터미널 불필요).",
          "**채팅, 이미지 입력, 이미지 생성을 한 앱에서 쓰고 싶은 사람.**",
          "**한 번의 구매로 iPhone, iPad, Mac을 모두 쓰고 싶은 사용자.**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 점",
        "items": [
          "**실제 동작.** 답변 품질, 속도, 오프라인 사용, 배터리, 저장 공간은 측정하지 않았습니다.",
          "**가격과 구독.** 스토어 페이지와 개발사의 설명이 서로 다릅니다('가격' 참고). Premium이 무엇을 여는지는 밝혀지지 않았고 PromptQuorum은 앱을 구매하지 않았습니다.",
          "**모델 목록.** 스토어 설명은 Gemma 2B, Phi-3 Mini, Mistral 7B, Llama 3을 들고, 사이트와 안내 글은 다른 모델을 듭니다. 이 리뷰는 개발사 안내 글을 따릅니다.",
          "**동영상 생성.** 개발사 제품 페이지에만 설명되어 있고 스토어 페이지에서는 확인되지 않았습니다.",
          "**소스 코드.** 앱은 클로즈드 소스입니다. 개발사의 오픈 소스 페이지에는 Swift 패키지와 Mirage 같은 온디바이스 구성 요소가 있지만 Haplo AI 자체의 저장소는 없습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 앱과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)",
            "플랫폼": "iOS, Android",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "자체 모델 라이브러리를 갖춘 오픈소스 온디바이스 채팅"
          },
          {
            "앱": "[Private Mind](/ko/power-local-llm/private-mind-review)",
            "플랫폼": "iOS, Android",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "기기 내 문서 질의응답을 갖춘 오픈소스 오프라인 채팅"
          },
          {
            "앱": "[LM Mini](/ko/power-local-llm/lm-mini-review)",
            "플랫폼": "iOS, macOS",
            "가격 / 라이선스": "무료 + 구매 / 클로즈드 소스",
            "핵심 차이": "기기 내 모델과 직접 운영하는 LM Studio·Ollama 서버를 함께 사용"
          },
          {
            "앱": "[Frankly AI](/ko/power-local-llm/frankly-ai-review)",
            "플랫폼": "iOS, iPadOS",
            "가격 / 라이선스": "무료 + Pro / 클로즈드 소스",
            "핵심 차이": "작업별 페르소나와 일일 무료 한도가 있는 iPhone 채팅"
          },
          {
            "앱": "[Ollama](/ko/power-local-llm/ollama-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "다른 앱이 쓸 수 있는 로컬 모델 서버. Mac 안내 글에 따르면 Haplo AI는 다른 앱에 제공하지 않음"
          },
          {
            "앱": "[LM Studio](/ko/power-local-llm/lm-studio-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / 독점",
            "핵심 차이": "모델 탐색 화면과 다른 도구용 로컬 서버를 갖춘 데스크톱 앱"
          }
        ],
        "note": "경쟁 앱 정보는 자주 바뀌므로 각 앱의 현재 가격, 라이선스, 플랫폼은 해당 스토어 페이지에서 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Haplo AI에 계정이 필요한가요?",
            "a": "아니요. 개발사 사이트와 방침은 계정이 없다고 밝힙니다. 구매는 Apple ID로 이루어집니다."
          },
          {
            "q": "Haplo AI는 인터넷 없이 작동하나요?",
            "a": "모델을 내려받은 뒤에는 채팅이 기기에서 실행됩니다. 웹 검색, 지도, 브라우저 도구는 구조상 연결이 필요합니다."
          },
          {
            "q": "Mac 버전은 iPhone 앱 그대로인가요?",
            "a": "개발사 안내 글에 따르면 Mac에서 iPhone 앱을 돌리는 것이 아니라 네이티브 macOS 앱이며, macOS 15.0과 M1 이상 칩이 필요합니다."
          },
          {
            "q": "오래된 iPhone에서도 Haplo AI가 실행되나요?",
            "a": "개발사 안내 글에 따르면 기기 메모리에 맞는 모델만 제공되며, 4GB iPhone에서는 작은 모델 6개입니다. [2025년 9월 19일자 미국 후기](https://apps.apple.com/us/app/haplo-ai-offline-private-ai/id6746702574?see-all=reviews)에는 iPhone 13에서의 충돌과 느린 응답이 적혀 있고, 개발자 답변은 'Processing Power' 설정을 낮추라고 안내합니다."
          },
          {
            "q": "다른 앱이 Haplo AI의 모델을 쓸 수 있나요?",
            "a": "아니요. 개발사의 Mac 안내 글은 Ollama, LM Studio와 달리 Haplo AI가 다른 앱에 제공하지 않는 것으로 표시합니다."
          },
          {
            "q": "Android 버전이 있나요?",
            "a": "아직 없습니다. 개발사 도움말 페이지에 따르면 앱은 현재 iOS와 macOS에서만 제공되며 Android는 사용자 수요에 따라 검토 중입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Haplo AI는 오픈 모델, 이미지 입력, 이미지 생성을 iPhone과 Mac용으로 묶었으며, 2026년 10월 22일부터 11월 8일까지 네 차례 업데이트를 받았고 최신은 버전 2.9입니다. 한계는 클로즈드 소스라는 점, 미국 평점이 78개뿐이라는 점, 구독에 대해 스토어 페이지와 개발사의 설명이 다르다는 점, 데이터를 외부로 보내는 도구가 있다는 점입니다. 바로 쓸 수 있는 오프라인 어시스턴트를 원하는 분께 맞습니다. 오픈 소스가 필요하다면 [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)나 [Private Mind](/ko/power-local-llm/private-mind-review)를 비교해 보세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[App Store의 Haplo AI](https://apps.apple.com/kr/app/id6746702574) — 설명, 버전 기록, 앱 내 구입, 개인정보 라벨, 요구 사항, 평점. 2026년 12월 22일 확인.",
          "국가별 스토어 페이지: [미국](https://apps.apple.com/us/app/id6746702574), [독일](https://apps.apple.com/de/app/id6746702574), [스페인](https://apps.apple.com/es/app/id6746702574), [일본](https://apps.apple.com/jp/app/id6746702574), [한국](https://apps.apple.com/kr/app/id6746702574), [브라질](https://apps.apple.com/br/app/id6746702574) — 현지 가격과 평점. 2026년 12월 22일 확인.",
          "[Haplo AI 제품 페이지](https://www.haploapp.com/haplo_ai) — 개발사의 기능 목록, 가격 설명, 모델 예시.",
          "[Haplo 개인정보 처리방침](https://www.haploapp.com/PrivacyPolicy) — 각 앱이 수집하는 정보. 2026년 11월 15일 시행.",
          "[Haplo 도움말 페이지](https://www.haploapp.com/help), [소개 페이지](https://www.haploapp.com/about), [오픈 소스 페이지](https://www.haploapp.com/open-source) — 일회성 구매 분류, Android 답변, 회사 설명, 공개된 구성 요소(영어).",
          "[iPhone에서 AI를 오프라인으로 실행하는 방법](https://www.haploapp.com/blog/run-ai-offline-on-iphone) — 개발사의 모델 목록과 도구 안내. 2026년 10월 31일 업데이트(영어).",
          "[Mac에서 LLM을 로컬로 실행하는 방법](https://www.haploapp.com/blog/run-llm-locally-on-mac) — 개발사의 Mac 안내. 2026년 10월 31일 업데이트, 버전 2.5용으로 작성(영어).",
          "[Haplo AI의 Apple 조회 데이터](https://itunes.apple.com/lookup?id=6746702574&country=kr) — 판매자, 버전, 출시일, 최소 OS, 가격. 2026년 12월 22일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — iOS와 Android용 무료 오픈소스 온디바이스 채팅 클라이언트.",
          "[Private Mind 리뷰](/ko/power-local-llm/private-mind-review) — MIT 라이선스의 무료 오프라인 채팅 앱.",
          "[LM Mini 리뷰](/ko/power-local-llm/lm-mini-review) — 직접 운영하는 모델 서버에도 연결되는 iPhone 채팅 앱.",
          "[LLM Hub 리뷰](/ko/power-local-llm/llm-hub-review) — Android와 iOS용 온디바이스 채팅 앱.",
          "[2026년 iPhone 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-iphone-2026) — iPhone용 앱을 폭넓게 비교한 글."
        ]
      }
    }
  },
}
