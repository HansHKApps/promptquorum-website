// Immersive Translate Review: a translation extension and app family whose text goes to the engine the user selects (cloud services such as ChatGPT, DeepL, DeepSeek, Gemini); the maker documents an Ollama setup on the user's own machine and a Local Translation option for Pro and Max members (hybrid)
// Slug: immersive-translate-review
// Companion to: ollama-review, argos-translate-review, libretranslate-review, on-device-ai-translator-review, translate-books-with-llms-review
// Sources: the maker's own pages, all read 2026-12-24: immersivetranslate.com (home, /en/pricing, /en/security, /en/docs/services/ai, /en/docs/CHANGELOG, /en/docs/PRIVACY (Last Updated 2026-09-24), /docs/TERMS (Last updated August 31, 2026), /en/docs/installation, /download),
// GitHub API and README of immersive-translate/immersive-translate (releases only; the README says the repository holds no source code), iTunes lookup and App Store listing id6447957425 (version 2.6.19). NOT hands-on tested: PromptQuorum did not install or run the product.
// Official website: immersivetranslate.com (English pages linked). Stale-project warning is OFF (GitHub release v1.36.8 dated 2026-12-31, read 2027-01-01).
// Prices: USD as printed in the US App Store listing, read 2026-12-24 (Pro $9.99/month or $79.99/year, Max $34.99/$289.99; Free plan per the maker's pricing page). The website pricing page showed euro prices and a New Year Sale on the day read, so it is not used for amounts. Every maker statement is attributed in all 9 locales.
// Scope: the translation features and which parts can use the user's own device (Ollama via the OpenAI service option, Local Translation, image translation the pricing page calls offline); account, sync and subscription features are outside the review.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/immersive-translate-review-hero-en.webp",
    "title": "Immersive Translate Review: Bilingual Pages With Ollama",
    "seoTitle": "Immersive Translate Review: Bilingual Pages With Ollama",
    "intro": "Immersive Translate is a translation extension and app family that shows bilingual pages, PDFs, subtitles and images. According to its maker, it sends text to the translation engine you choose, such as ChatGPT, DeepL, DeepSeek or Gemini, while its docs describe connecting an Ollama server on your own machine and a Local Translation option for paying members.",
    "metaDescription": "Immersive Translate shows pages, PDFs and subtitles in two languages. Pick a cloud engine, or connect Ollama on your own machine.",
    "twitterDescription": "Immersive Translate: bilingual pages, PDFs and subtitles with the engine you choose, including Ollama.",
    "audience": "People who read foreign-language pages, PDFs or subtitles and want to know before installing which parts of Immersive Translate, according to its maker, use a cloud engine and which parts can use a model on their own device, and what the plans cost.",
    "readTime": "9 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Immersive Translate review",
    "targetKeywords": [
      "immersive translate review",
      "immersive translate ollama",
      "immersive translate local translation",
      "immersive translate privacy",
      "immersive translate pricing",
      "immersive translate custom ai service"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Immersive Translate shows the original and the translation side by side on web pages, PDFs and subtitles, with an engine you pick, including Ollama on your own machine.** According to the maker, cloud choices include ChatGPT, DeepL, DeepSeek and Gemini; it is a closed-source extension, GitHub release 1.36.8 of 31 December 2026.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Immersive Translate translate without sending text to a cloud service?",
        "answer": "According to the maker, it can in two documented ways: the docs show how to point the extension at an Ollama server on your own machine, and the release notes say Local Translation lets Pro and Max members use browser-based local translation in supported browsers. By default, the maker says, text goes to the translation engine you select.",
        "bullets": [
          "The maker's docs describe the Ollama setup with the OpenAI service option, the key \"ollama\" and the address http://localhost:11434/v1/chat/completions.",
          "The release note for version 1.35.2 (13 November 2026) names no browsers, models or languages for Local Translation; check before relying on it.",
          "The maker says uploaded PDF files are encrypted and sent to Mathpix, a third-party provider, for processing.",
          "What an engine does with text you send is for you to check; this is not legal advice."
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
        "label": "Get Immersive Translate",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Immersive Translate Does",
        "anchor": "what-is-immersive-translate"
      },
      {
        "label": "What You Need",
        "anchor": "requirements"
      },
      {
        "label": "What Can Use Your Own Device",
        "anchor": "local-options"
      },
      {
        "label": "How to Use Immersive Translate With Ollama",
        "anchor": "setup"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Where Your Data Goes",
        "anchor": "privacy"
      },
      {
        "label": "Plans and Prices",
        "anchor": "pricing"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternatives",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Immersive Translate is a bilingual translation extension and app family that, according to its maker, sends text to the engine you choose, with a documented Ollama setup and a Local Translation option for Pro and Max members."
          },
          {
            "type": "plain-terms",
            "text": "The maker lists engines such as ChatGPT, DeepL, DeepSeek and Gemini and says text goes to the one you select; its docs also show an Ollama server on your own machine, and its release notes mention browser-based local translation for paying members."
          }
        ],
        "items": [
          "Hybrid, per the maker: cloud engines, an Ollama connection, and a Local Translation option for Pro and Max members.",
          "Maintenance: version 1.36.8 was released on GitHub on 31 December 2026, so no stale-project warning applies.",
          "Licence: closed source; the maker's GitHub repository holds releases and issues and says it does not contain the source code.",
          "Cost: the maker lists a Free plan, and the App Store listing shows Pro at $9.99 a month or $79.99 a year and Max at $34.99 a month or $289.99 a year.",
          "Cloud parts: the maker's privacy policy says PDF files go to the third-party provider Mathpix and text goes to the engine you select."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Not hands-on tested: this review rests on the maker’s pages and store listing."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Immersive Translate",
        "content": [
          "**Immersive Translate is installed as a browser extension for Edge, Chrome, Firefox and Safari, or through an iPhone, iPad and Mac app and an Android browser app; the product is closed source.** For the Ollama option you also install Ollama, according to the maker's docs."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[immersivetranslate.com](https://immersivetranslate.com)"
          },
          {
            "Item": "Download page",
            "Link": "[immersivetranslate.com/download](https://immersivetranslate.com/download/)"
          },
          {
            "Item": "Release notes",
            "Link": "[Change Log](https://immersivetranslate.com/en/docs/CHANGELOG/)"
          },
          {
            "Item": "GitHub releases",
            "Link": "[github.com/immersive-translate](https://github.com/immersive-translate/immersive-translate/releases)"
          },
          {
            "Item": "iPhone, iPad, Mac (App Store)",
            "Link": "[App Store](https://apps.apple.com/app/immersive-translate/id6447957425)"
          },
          {
            "Item": "Plans and prices",
            "Link": "[immersivetranslate.com/pricing](https://immersivetranslate.com/en/pricing/)"
          },
          {
            "Item": "Translation service docs (Ollama)",
            "Link": "[docs](https://immersivetranslate.com/en/docs/services/ai/)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[privacy policy](https://immersivetranslate.com/en/docs/PRIVACY/)"
          }
        ],
        "note": "Version reviewed: 1.36.8, released on GitHub on 31 December 2026 (read on 1 January 2027). The newest entry read in the maker’s change log was 1.36.7 (24 December 2026)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Immersive Translate"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Immersive Translate": "1.36.8 (extension)"
          },
          {
            "Attribute": "Last updated",
            "Immersive Translate": "GitHub release of 31 December 2026"
          },
          {
            "Attribute": "Licence",
            "Immersive Translate": "Closed source (maker's repository)"
          },
          {
            "Attribute": "Platforms",
            "Immersive Translate": "Edge, Chrome, Firefox, Safari; iOS and Mac app; Android (maker's pages)"
          },
          {
            "Attribute": "Processing",
            "Immersive Translate": "Hybrid, per the maker (see Where Your Data Goes)"
          },
          {
            "Attribute": "On your own device",
            "Immersive Translate": "Ollama setup and Local Translation (maker's docs and notes)"
          },
          {
            "Attribute": "Price",
            "Immersive Translate": "Free plan; Pro from $9.99/month (App Store listing)"
          },
          {
            "Attribute": "Maker",
            "Immersive Translate": "Funstory.ai Limited (Hong Kong, per terms)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-immersive-translate",
        "title": "What Immersive Translate Does",
        "content": [
          "**According to its maker, Immersive Translate shows the original text and a translation side by side on web pages, and also handles PDFs, e-books, video subtitles, images and manga.** The maker's home page says it integrates over 20 translation engines, including ChatGPT, DeepL, DeepSeek and Gemini.",
          "The maker's docs list many services, among them Claude, Gemini, Grok, Groq, OpenRouter, Ollama and a custom interface option. A release note of 11 December 2026 says text selection translation and AI Write support custom AI services compatible with Chat Completions SSE.",
          "This review covers the translation features and which parts can use a model on your own device. Account, sync and subscription features are outside its scope."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "What You Need",
        "content": [
          "**The Ollama option needs the Ollama app and a model you have installed, according to the maker's docs; Local Translation is described for Pro and Max members in supported browsers.** The pages read name no hardware requirements."
        ],
        "columns": [
          "Item",
          "Per the maker"
        ],
        "rows": [
          {
            "Item": "Desktop browsers",
            "Per the maker": "Edge, Chrome, Firefox, Safari (download page)"
          },
          {
            "Item": "iPhone, iPad, Mac",
            "Per the maker": "App Store app, iOS 15.5 or later, macOS 12.0 or later"
          },
          {
            "Item": "Android",
            "Per the maker": "Android browser app (APK or Google Play) with the extension built in"
          },
          {
            "Item": "Ollama option",
            "Per the maker": "Ollama app plus a model; set up in the extension's settings"
          },
          {
            "Item": "Hardware for models",
            "Per the maker": "Not stated on the pages read"
          }
        ],
        "note": "The docs example uses the model name llama2 and sits under the heading \"Temporary Integration of Other AI Models\". The pages name no minimum memory or processor, so model size and your hardware decide what is practical."
      },
      "localOptions": {
        "id": "local-options",
        "title": "What Can Use Your Own Device",
        "content": [
          "**According to the maker, three things can involve your own device: an Ollama server you connect through the OpenAI service option, a Local Translation option for Pro and Max members, and image translation that its pricing page lists as offline.** Everything else described in its docs sends text to the engine you pick."
        ],
        "columns": [
          "Option",
          "What the maker says"
        ],
        "rows": [
          {
            "Option": "Ollama server",
            "What the maker says": "Maker’s [Ollama page](https://immersivetranslate.com/en/docs/services/ollama/) (since plugin 1.15.1); the docs also show the OpenAI service option with key \"ollama\" and http://localhost:11434/v1/chat/completions"
          },
          {
            "Option": "Local Translation",
            "What the maker says": "Release note 1.35.2 (13 November 2026): lets Pro and Max members use browser-based local translation in supported browsers"
          },
          {
            "Option": "Image translation",
            "What the maker says": "Pricing page lists \"Offline image translation\" as unlimited; home page says it supports local image translation"
          },
          {
            "Option": "Own API key",
            "What the maker says": "Security page: Pro users can configure their own API key; requests go directly to the provider you choose"
          }
        ],
        "items": [
          "**Ollama setup.** The maker says to install Ollama, allow cross-origin access (on Mac run OLLAMA_ORIGINS=\"*\" ollama serve; on Windows set the OLLAMA_HOST and OLLAMA_ORIGINS environment variables), then enter the key, model name and address in the plugin settings.",
          "**Plan.** The Ollama docs page names no plan requirement; the security page says Pro users can configure their own API key. Whether the Ollama option needs a paid plan is unconfirmed.",
          "**Local Translation.** The release note names no browsers, models, languages or offline behaviour, so what it runs on and what it needs is unconfirmed.",
          "The pages read do not say which features work without a connection."
        ],
        "note": "The maker does not say which models translate well through Ollama. Whether Ollama itself counts as local AI is covered in the [Ollama review](/power-local-llm/ollama-review)."
      },
      "setup": {
        "id": "setup",
        "title": "How to Use Immersive Translate With Ollama",
        "content": [
          "**Steps from the maker’s [Ollama page](https://immersivetranslate.com/en/docs/services/ollama/).**"
        ],
        "numberedItems": [
          "Install the extension from your browser’s store.",
          "Install Ollama and download a model; the page uses `ollama pull llama3.3` as its example.",
          "Allow the extension to reach Ollama; the page gives OLLAMA_ORIGINS settings for macOS, Windows and Linux.",
          "Start the model and select Ollama as the translation service; the default API key is enough."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Read a foreign web page.** Click translate (default shortcut Alt+A) and see both languages.",
          "**Watch YouTube with two subtitle lines.** Turn on bilingual subtitles in the extension panel.",
          "**Save a page for later.** Release 1.36.7 adds saving bilingual web pages for offline reading."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Ollama blocks the request.** The maker’s page says to set OLLAMA_ORIGINS and restart Ollama.",
          "**Opening Ollama to everything.** A \"*\" origin allows any site; [Ollama’s FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) shows how to allow only browser extensions.",
          "**Assuming PDFs stay local.** The privacy policy says uploaded PDFs go to Mathpix."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Where Your Data Goes",
        "content": [
          "**According to the maker's privacy policy, your translation content is only sent to the translation engine you select, and uploaded PDF files are encrypted and sent to a third-party provider, Mathpix, for processing.**"
        ],
        "items": [
          "The maker's security page says only the original text that needs translation is sent to the translation API, and that it does not store any user translation logs.",
          "The same page says translated content is destroyed from memory immediately after it is returned.",
          "With your own API key, the maker says requests go directly to the service provider you choose, with no intermediate storage.",
          "The maker's privacy policy (last updated 24 September 2026) names Funstory.ai Limited (Hong Kong) as controller and gives no street address; its terms (last updated 31 August 2026) say Hong Kong law governs.",
          "The maker says layout logic and structural analysis are completed locally; it does not say the translation itself runs on your device."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Your responsibility: pages, documents and subtitles can contain personal data of other people, and engines such as ChatGPT, DeepL or Gemini process what you send under their own terms. Check each engine you choose before sending confidential material. This is not legal advice."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Plans and Prices",
        "content": [
          "**According to the maker's pricing page, a Free plan exists, and the US App Store listing shows in-app purchases for Pro at $9.99 a month or $79.99 a year and Max at $34.99 a month or $289.99 a year.** Prices were read on 24 December 2026; the website pricing page shows prices in the visitor's currency and a time-limited sale, so confirm the current figures there."
        ],
        "columns": [
          "Plan",
          "Price (USD, App Store listing)",
          "Includes, per the maker"
        ],
        "rows": [
          {
            "Plan": "Free plan",
            "Price (USD, App Store listing)": "$0",
            "Includes, per the maker": "General translation model without token limit; web page, PDF, input box and e-book translation listed as unlimited under fair use"
          },
          {
            "Plan": "Pro",
            "Price (USD, App Store listing)": "$9.99/month or $79.99/year",
            "Includes, per the maker": "20 million advanced-model tokens a month, PDF Pro, comic translation, AI video subtitles"
          },
          {
            "Plan": "Max",
            "Price (USD, App Store listing)": "$34.99/month or $289.99/year",
            "Includes, per the maker": "2 million top-tier-model and 50 million advanced-model tokens a month, same add-ons"
          },
          {
            "Plan": "Ollama option",
            "Price (USD, App Store listing)": "Not priced separately",
            "Includes, per the maker": "Plan requirement not stated on the docs page"
          }
        ],
        "note": "The pricing page also mentions a 3-day trial on annual plans and refund windows of 24 hours (monthly) and 72 hours (annual) under conditions; read those terms before buying. The maker also lists team plans, which are not covered here."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Readers of foreign-language web pages, PDFs and subtitles** who want the original and the translation together, according to the maker.",
          "**People who already run Ollama** and want to try it as the translation engine through the documented setup.",
          "**People who accept cloud engines for most content** and want to pick the engine themselves, including their own API key."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Immersive Translate vs. Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "Immersive Translate",
            "Platforms": "Browsers, iOS, Mac, Android",
            "Price / license": "Free plan; Pro from $9.99/month / closed",
            "Key difference": "Bilingual pages, PDFs and subtitles; cloud engines, Ollama option documented"
          },
          {
            "App": "[Argos Translate](/power-local-llm/argos-translate-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Python library and command line with language packages you download"
          },
          {
            "App": "[LibreTranslate](/power-local-llm/libretranslate-review)",
            "Platforms": "Self-hosted, web",
            "Price / license": "Free software / AGPL-3.0",
            "Key difference": "Translation API and web interface you host yourself"
          },
          {
            "App": "[On-Device AI Translator](/power-local-llm/on-device-ai-translator-review)",
            "Platforms": "iPhone",
            "Price / license": "Freemium / closed",
            "Key difference": "iPhone app that, per its listing, translates with models on the device"
          },
          {
            "App": "[TranslateBooksWithLLMs](/power-local-llm/translate-books-with-llms-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Book and document translation with an Ollama model or cloud LLMs"
          }
        ],
        "note": "These tools do different jobs, so they are neighbours rather than drop-in replacements. Confirm each one's current price, licence and platforms on its own page."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does Immersive Translate run translation on my device?",
            "a": "According to the maker, mostly not by default: text goes to the translation engine you select. Its docs describe an Ollama server on your own machine, and its release notes mention Local Translation for Pro and Max members."
          },
          {
            "q": "How do I use Ollama with Immersive Translate?",
            "a": "The maker's docs say to install Ollama, allow cross-origin access, choose the OpenAI service in the plugin settings, enter the key \"ollama\", a model name and the address http://localhost:11434/v1/chat/completions. The example model is llama2; results with other models are untested here."
          },
          {
            "q": "What is Local Translation?",
            "a": "The maker's release note for version 1.35.2 (13 November 2026) says Local Translation lets Pro and Max members use browser-based local translation in supported browsers. The line names no browsers, models or languages."
          },
          {
            "q": "Where do my PDFs go?",
            "a": "The maker's privacy policy says uploaded PDF files are encrypted and sent to its third-party provider Mathpix for processing. Check that policy before uploading confidential documents; this is not legal advice."
          },
          {
            "q": "Does Immersive Translate keep my translations?",
            "a": "The maker's security page says it does not store any user translation logs and that translated content is destroyed from memory after being returned. The engine you pick has its own terms."
          },
          {
            "q": "What does it cost?",
            "a": "The maker lists a Free plan. The US App Store listing shows Pro at $9.99 a month or $79.99 a year and Max at $34.99 a month or $289.99 a year, read on 24 December 2026; the website shows prices in your currency, so confirm there."
          },
          {
            "q": "Is Immersive Translate local AI?",
            "a": "It is not an AI model. According to the maker, it sends text to engines you choose, with a documented Ollama setup and a Local Translation option for paying members. That makes it hybrid."
          },
          {
            "q": "Is Immersive Translate open source?",
            "a": "No. The maker's GitHub repository holds releases and issues and says it does not contain the source code; an older open-source project was archived on 17 January 2023."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Immersive Translate suits readers of foreign-language pages, PDFs and subtitles who want a bilingual view and are happy to pick their own cloud engine, with a documented Ollama connection for those who already run it.",
          "Keep in mind: text goes to the engine you pick, including cloud services such as ChatGPT, DeepL or Gemini, PDFs go to a third-party provider, Local Translation is described in one release-note line, the plan needed for Ollama is unclear, and the product is closed source."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Immersive Translate home page](https://immersivetranslate.com) — features, engines, image translation.",
          "[Translation service docs](https://immersivetranslate.com/en/docs/services/ai/) — the Ollama setup.",
          "[Change Log](https://immersivetranslate.com/en/docs/CHANGELOG/) — versions 1.35.2, 1.36.4, 1.36.5 and 1.36.7.",
          "[Privacy policy](https://immersivetranslate.com/en/docs/PRIVACY/) and [terms](https://immersivetranslate.com/docs/TERMS/) — controller, PDF processing, governing law.",
          "[Security and compliance](https://immersivetranslate.com/en/security/) — logs, own API keys, local layout analysis.",
          "[Pricing](https://immersivetranslate.com/en/pricing/) — plans, offline image translation, trial and refunds.",
          "[App Store listing](https://apps.apple.com/app/immersive-translate/id6447957425) — in-app purchase prices and system requirements.",
          "[GitHub releases](https://github.com/immersive-translate/immersive-translate/releases) — version 1.36.8 of 31 December 2026 and the statement that the repository holds no source code."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Ollama Review](/power-local-llm/ollama-review) — the runtime the maker's docs connect to.",
          "[Argos Translate Review](/power-local-llm/argos-translate-review) — an open-source translation library.",
          "[LibreTranslate Review](/power-local-llm/libretranslate-review) — a translation API you host yourself.",
          "[On-Device AI Translator Review](/power-local-llm/on-device-ai-translator-review) — an iPhone translator with on-device models.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Immersive Translate Review: Bilingual Pages With Ollama",
      "description": "Immersive Translate shows pages, PDFs and subtitles in two languages. Pick a cloud engine, or connect Ollama on your own machine.",
      "url": "https://www.promptquorum.com/power-local-llm/immersive-translate-review",
      "inLanguage": "en",
      "datePublished": "2026-12-24",
      "dateModified": "2026-12-24",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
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
        "audienceType": "People who translate web pages, PDFs and subtitles and want to know what runs on their own device"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Immersive Translate"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "Machine translation"
        },
        {
          "@type": "Thing",
          "name": "Browser extension"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/immersive-translate-review"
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
          "name": "Immersive Translate Review",
          "item": "https://www.promptquorum.com/power-local-llm/immersive-translate-review"
        }
      ]
    },
    "nugget": {
      "angle": "bilingual pages, PDFs and subtitles with your own choice of engine, including local Ollama",
      "fact": "Immersive Translate shows original and translation side by side and lets the user pick the engine, including an Ollama server on their own machine, per the maker.",
      "sourceUrl": "https://immersivetranslate.com/en/docs/services/ollama/",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/immersive-translate-review-hero-de.webp",
    "title": "Immersive Translate Review: Übersetzer mit Ollama",
    "seoTitle": "Immersive Translate Review: Übersetzer mit Ollama",
    "intro": "Immersive Translate ist eine Übersetzungserweiterung samt Apps, die Webseiten, PDFs, Untertitel und Bilder zweisprachig anzeigt. Laut Hersteller sendet sie Text an die von Ihnen gewählte Übersetzungs-Engine, etwa ChatGPT, DeepL, DeepSeek oder Gemini, während die Doku eine Anbindung an einen Ollama-Server auf dem eigenen Rechner und eine Option namens Local Translation für zahlende Mitglieder beschreibt.",
    "metaDescription": "Immersive Translate zeigt Webseiten, PDFs und Untertitel zweisprachig. Cloud-Engine wählen oder Ollama auf dem eigenen Rechner anbinden.",
    "twitterDescription": "Immersive Translate: Seiten, PDFs und Untertitel zweisprachig, mit frei gewählter Engine, auch Ollama.",
    "audience": "Menschen, die fremdsprachige Seiten, PDFs oder Untertitel lesen und vor der Installation wissen möchten, welche Teile von Immersive Translate laut Hersteller eine Cloud-Engine nutzen, welche ein Modell auf dem eigenen Gerät nutzen können und was die Tarife kosten.",
    "readTime": "9 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Immersive Translate Rezension",
    "targetKeywords": [
      "immersive translate rezension",
      "immersive translate ollama",
      "immersive translate local translation",
      "immersive translate datenschutz",
      "immersive translate preis",
      "immersive translate eigener ki-dienst"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Immersive Translate zeigt Original und Übersetzung nebeneinander auf Webseiten, in PDFs und Untertiteln, mit einer Engine Ihrer Wahl, auch Ollama auf dem eigenen Rechner.** Laut Hersteller stehen in der Cloud unter anderem ChatGPT, DeepL, DeepSeek und Gemini zur Wahl; die Erweiterung hat geschlossenen Quellcode, GitHub-Release 1.36.8 vom 31. Dezember 2026.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Immersive Translate übersetzen, ohne Text an einen Cloud-Dienst zu senden?",
        "answer": "Laut Hersteller auf zwei dokumentierten Wegen: Die Doku zeigt, wie man die Erweiterung auf einen Ollama-Server auf dem eigenen Rechner richtet, und die Release Notes sagen, Local Translation lasse Pro- und Max-Mitglieder browserbasierte lokale Übersetzung in unterstützten Browsern nutzen. Standardmäßig geht der Text laut Hersteller an die gewählte Übersetzungs-Engine.",
        "bullets": [
          "Die Doku des Herstellers beschreibt das Ollama-Setup mit der OpenAI-Dienstoption, dem Schlüssel „ollama“ und der Adresse http://localhost:11434/v1/chat/completions.",
          "Die Release Note zu Version 1.35.2 (13. November 2026) nennt für Local Translation weder Browser noch Modelle oder Sprachen; prüfen Sie das, bevor Sie sich darauf verlassen.",
          "Laut Hersteller werden hochgeladene PDF-Dateien verschlüsselt an Mathpix, einen Drittanbieter, zur Verarbeitung gesendet.",
          "Was eine Engine mit gesendetem Text macht, müssen Sie selbst prüfen; das ist keine Rechtsberatung."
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
        "label": "Immersive Translate beziehen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Immersive Translate leistet",
        "anchor": "what-is-immersive-translate"
      },
      {
        "label": "Was Sie brauchen",
        "anchor": "requirements"
      },
      {
        "label": "Was das eigene Gerät nutzen kann",
        "anchor": "local-options"
      },
      {
        "label": "Immersive Translate mit Ollama nutzen",
        "anchor": "setup"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Wohin Ihre Daten gehen",
        "anchor": "privacy"
      },
      {
        "label": "Tarife und Preise",
        "anchor": "pricing"
      },
      {
        "label": "Für wen es sich eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufige Fragen",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Immersive Translate ist eine zweisprachige Übersetzungserweiterung samt Apps, die laut Hersteller Text an die gewählte Engine sendet, mit dokumentiertem Ollama-Setup und einer Local-Translation-Option für Pro- und Max-Mitglieder."
          },
          {
            "type": "plain-terms",
            "text": "Der Hersteller nennt Engines wie ChatGPT, DeepL, DeepSeek und Gemini und sagt, der Text gehe an die gewählte; die Doku zeigt außerdem einen Ollama-Server auf dem eigenen Rechner, und die Release Notes erwähnen browserbasierte lokale Übersetzung für zahlende Mitglieder."
          }
        ],
        "items": [
          "Hybrid laut Hersteller: Cloud-Engines, eine Ollama-Anbindung und eine Local-Translation-Option für Pro- und Max-Mitglieder.",
          "Pflege: Version 1.36.8 erschien am 31. Dezember 2026 auf GitHub, daher gilt keine Warnung für ein veraltetes Projekt.",
          "Lizenz: geschlossener Quellcode; das GitHub-Repository des Herstellers enthält Releases und Issues und sagt, es enthalte nicht den Quellcode.",
          "Kosten: Der Hersteller nennt einen Free-Tarif, und die App-Store-Seite zeigt Pro für 9,99 $ im Monat oder 79,99 $ im Jahr und Max für 34,99 $ im Monat oder 289,99 $ im Jahr.",
          "Cloud-Teile: Laut Datenschutzerklärung des Herstellers gehen PDF-Dateien an den Drittanbieter Mathpix und Text an die gewählte Engine."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nicht selbst getestet: Diese Rezension stützt sich auf die Seiten und den Store-Eintrag des Herstellers."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Immersive Translate beziehen",
        "content": [
          "**Immersive Translate wird als Browser-Erweiterung für Edge, Chrome, Firefox und Safari installiert oder über eine App für iPhone, iPad und Mac sowie eine Android-Browser-App; das Produkt hat geschlossenen Quellcode.** Für die Ollama-Option installieren Sie laut Doku des Herstellers zusätzlich Ollama."
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "Website",
            "Link": "[immersivetranslate.com](https://immersivetranslate.com)"
          },
          {
            "Eintrag": "Download-Seite",
            "Link": "[immersivetranslate.com/download](https://immersivetranslate.com/download/)"
          },
          {
            "Eintrag": "Release Notes",
            "Link": "[Change Log](https://immersivetranslate.com/en/docs/CHANGELOG/)"
          },
          {
            "Eintrag": "GitHub-Releases",
            "Link": "[github.com/immersive-translate](https://github.com/immersive-translate/immersive-translate/releases)"
          },
          {
            "Eintrag": "iPhone, iPad, Mac (App Store)",
            "Link": "[App Store](https://apps.apple.com/app/immersive-translate/id6447957425)"
          },
          {
            "Eintrag": "Tarife und Preise",
            "Link": "[immersivetranslate.com/pricing](https://immersivetranslate.com/en/pricing/)"
          },
          {
            "Eintrag": "Doku zu Übersetzungsdiensten (Ollama)",
            "Link": "[Doku](https://immersivetranslate.com/en/docs/services/ai/)"
          },
          {
            "Eintrag": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://immersivetranslate.com/en/docs/PRIVACY/)"
          }
        ],
        "note": "Geprüfte Version: 1.36.8, am 31. Dezember 2026 auf GitHub veröffentlicht (gelesen am 1. Januar 2027). Der neueste gelesene Eintrag im Change Log des Herstellers war 1.36.7 (24. Dezember 2026)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Immersive Translate"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Immersive Translate": "1.36.8 (Erweiterung)"
          },
          {
            "Merkmal": "Letzte Aktualisierung",
            "Immersive Translate": "GitHub-Release vom 31. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Immersive Translate": "Geschlossener Quellcode (Repository des Herstellers)"
          },
          {
            "Merkmal": "Plattformen",
            "Immersive Translate": "Edge, Chrome, Firefox, Safari; iOS- und Mac-App; Android (Seiten des Herstellers)"
          },
          {
            "Merkmal": "Verarbeitung",
            "Immersive Translate": "Hybrid laut Hersteller (siehe Wohin Ihre Daten gehen)"
          },
          {
            "Merkmal": "Auf dem eigenen Gerät",
            "Immersive Translate": "Ollama-Setup und Local Translation (Doku und Notes des Herstellers)"
          },
          {
            "Merkmal": "Preis",
            "Immersive Translate": "Free-Tarif; Pro ab 9,99 $/Monat (App-Store-Eintrag)"
          },
          {
            "Merkmal": "Hersteller",
            "Immersive Translate": "Funstory.ai Limited (Hongkong, laut Nutzungsbedingungen)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-immersive-translate",
        "title": "Was Immersive Translate leistet",
        "content": [
          "**Laut Hersteller zeigt Immersive Translate auf Webseiten Original und Übersetzung nebeneinander und verarbeitet außerdem PDFs, E-Books, Video-Untertitel, Bilder und Manga.** Die Startseite des Herstellers sagt, es binde über 20 Übersetzungs-Engines ein, darunter ChatGPT, DeepL, DeepSeek und Gemini.",
          "Die Doku des Herstellers listet viele Dienste, darunter Claude, Gemini, Grok, Groq, OpenRouter, Ollama und eine Option für eine eigene Schnittstelle. Eine Release Note vom 11. Dezember 2026 sagt, Textauswahl-Übersetzung und AI Write unterstützten eigene KI-Dienste, die mit Chat Completions SSE kompatibel sind.",
          "Diese Rezension behandelt die Übersetzungsfunktionen und welche Teile ein Modell auf dem eigenen Gerät nutzen können. Konto-, Sync- und Abofunktionen liegen außerhalb des Umfangs."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Was Sie brauchen",
        "content": [
          "**Die Ollama-Option braucht laut Doku des Herstellers die Ollama-App und ein installiertes Modell; Local Translation wird für Pro- und Max-Mitglieder in unterstützten Browsern beschrieben.** Die gelesenen Seiten nennen keine Hardwareanforderungen."
        ],
        "columns": [
          "Eintrag",
          "Laut Hersteller"
        ],
        "rows": [
          {
            "Eintrag": "Desktop-Browser",
            "Laut Hersteller": "Edge, Chrome, Firefox, Safari (Download-Seite)"
          },
          {
            "Eintrag": "iPhone, iPad, Mac",
            "Laut Hersteller": "App-Store-App, iOS 15.5 oder neuer, macOS 12.0 oder neuer"
          },
          {
            "Eintrag": "Android",
            "Laut Hersteller": "Android-Browser-App (APK oder Google Play) mit eingebauter Erweiterung"
          },
          {
            "Eintrag": "Ollama-Option",
            "Laut Hersteller": "Ollama-App plus ein Modell; Einrichtung in den Einstellungen der Erweiterung"
          },
          {
            "Eintrag": "Hardware für Modelle",
            "Laut Hersteller": "Auf den gelesenen Seiten nicht angegeben"
          }
        ],
        "note": "Das Beispiel in der Doku nutzt den Modellnamen llama2 und steht unter der Überschrift „Temporary Integration of Other AI Models“. Die Seiten nennen weder Mindestspeicher noch Prozessor, daher bestimmen Modellgröße und Ihre Hardware, was praktikabel ist."
      },
      "localOptions": {
        "id": "local-options",
        "title": "Was das eigene Gerät nutzen kann",
        "content": [
          "**Laut Hersteller kann das eigene Gerät auf drei Wegen beteiligt sein: ein Ollama-Server, den Sie über die OpenAI-Dienstoption anbinden, eine Local-Translation-Option für Pro- und Max-Mitglieder und eine Bildübersetzung, die die Preisseite als Offline-Funktion aufführt.** Alles Übrige in der Doku sendet Text an die von Ihnen gewählte Engine."
        ],
        "columns": [
          "Option",
          "Was der Hersteller sagt"
        ],
        "rows": [
          {
            "Option": "Ollama-Server",
            "Was der Hersteller sagt": "[Ollama-Seite](https://immersivetranslate.com/en/docs/services/ollama/) des Herstellers (seit Plugin 1.15.1); die Doku zeigt auch den Dienst OpenAI mit Schlüssel „ollama“ und http://localhost:11434/v1/chat/completions"
          },
          {
            "Option": "Local Translation",
            "Was der Hersteller sagt": "Release Note 1.35.2 (13. November 2026): lässt Pro- und Max-Mitglieder browserbasierte lokale Übersetzung in unterstützten Browsern nutzen"
          },
          {
            "Option": "Bildübersetzung",
            "Was der Hersteller sagt": "Preisseite führt „Offline image translation“ als unbegrenzt auf; die Startseite sagt, sie unterstütze lokale Bildübersetzung"
          },
          {
            "Option": "Eigener API-Schlüssel",
            "Was der Hersteller sagt": "Sicherheitsseite: Pro-Nutzer können einen eigenen API-Schlüssel konfigurieren; Anfragen gehen direkt an den gewählten Anbieter"
          }
        ],
        "items": [
          "**Ollama-Setup.** Der Hersteller sagt, man installiere Ollama, erlaube Cross-Origin-Zugriff (am Mac OLLAMA_ORIGINS=\"*\" ollama serve ausführen; unter Windows die Umgebungsvariablen OLLAMA_HOST und OLLAMA_ORIGINS setzen) und trage dann Schlüssel, Modellname und Adresse in den Plugin-Einstellungen ein.",
          "**Tarif.** Die Ollama-Doku-Seite nennt keine Tarifvoraussetzung; die Sicherheitsseite sagt, Pro-Nutzer könnten einen eigenen API-Schlüssel konfigurieren. Ob die Ollama-Option einen kostenpflichtigen Tarif braucht, ist unbestätigt.",
          "**Local Translation.** Die Release Note nennt keine Browser, Modelle, Sprachen oder Offline-Verhalten, daher ist unbestätigt, worauf es läuft und was es braucht.",
          "Die gelesenen Seiten sagen nicht, welche Funktionen ohne Verbindung funktionieren."
        ],
        "note": "Der Hersteller sagt nicht, welche Modelle über Ollama gut übersetzen. Ob Ollama selbst als lokale KI gilt, behandelt die [Ollama-Rezension](/de/power-local-llm/ollama-review)."
      },
      "setup": {
        "id": "setup",
        "title": "Immersive Translate mit Ollama nutzen",
        "content": [
          "**Schritte nach der [Ollama-Seite](https://immersivetranslate.com/en/docs/services/ollama/) des Herstellers.**"
        ],
        "numberedItems": [
          "Die Erweiterung aus dem Store Ihres Browsers installieren.",
          "Ollama installieren und ein Modell laden; die Seite nennt als Beispiel `ollama pull llama3.3`.",
          "Der Erweiterung den Zugriff auf Ollama erlauben; die Seite nennt OLLAMA_ORIGINS-Einstellungen für macOS, Windows und Linux.",
          "Das Modell starten und Ollama als Übersetzungsdienst wählen; der Standard-API-Schlüssel genügt."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Fremdsprachige Webseite lesen.** Übersetzen anklicken (Standardkürzel Alt+A) und beide Sprachen sehen.",
          "**YouTube mit zwei Untertitelzeilen.** Zweisprachige Untertitel im Panel der Erweiterung einschalten.",
          "**Seite aufheben.** Release 1.36.7 ergänzt das Speichern zweisprachiger Webseiten zum Offline-Lesen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Ollama blockt die Anfrage.** Laut Herstellerseite OLLAMA_ORIGINS setzen und Ollama neu starten.",
          "**Ollama für alles öffnen.** Ein „*“ erlaubt jede Website; die [Ollama-FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) zeigt, wie man nur Browser-Erweiterungen zulässt.",
          "**Annehmen, PDFs blieben lokal.** Laut Datenschutzerklärung gehen hochgeladene PDFs an Mathpix."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Wohin Ihre Daten gehen",
        "content": [
          "**Laut Datenschutzerklärung des Herstellers wird Ihr Übersetzungsinhalt nur an die gewählte Übersetzungs-Engine gesendet, und hochgeladene PDF-Dateien werden verschlüsselt zur Verarbeitung an einen Drittanbieter, Mathpix, übertragen.**"
        ],
        "items": [
          "Die Sicherheitsseite des Herstellers sagt, nur der Originaltext, der übersetzt werden soll, werde an die Übersetzungs-API gesendet, und es würden keine Übersetzungsprotokolle der Nutzer gespeichert.",
          "Dieselbe Seite sagt, übersetzte Inhalte würden unmittelbar nach der Rückgabe aus dem Speicher gelöscht.",
          "Mit eigenem API-Schlüssel gehen Anfragen laut Hersteller direkt an den gewählten Dienstanbieter, ohne Zwischenspeicherung.",
          "Die Datenschutzerklärung des Herstellers (zuletzt aktualisiert am 24. September 2026) nennt Funstory.ai Limited (Hongkong) als Verantwortlichen und gibt keine Straßenadresse an; laut Nutzungsbedingungen (zuletzt aktualisiert am 31. August 2026) gilt das Recht von Hongkong.",
          "Der Hersteller sagt, Layoutlogik und Strukturanalyse würden lokal ausgeführt; dass die Übersetzung selbst auf Ihrem Gerät läuft, sagt er nicht."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ihre Verantwortung: Seiten, Dokumente und Untertitel können personenbezogene Daten anderer enthalten, und Engines wie ChatGPT, DeepL oder Gemini verarbeiten das Gesendete nach eigenen Bedingungen. Prüfen Sie jede gewählte Engine, bevor Sie vertrauliches Material senden. Das ist keine Rechtsberatung."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Tarife und Preise",
        "content": [
          "**Laut Preisseite des Herstellers gibt es einen Free-Tarif, und der US-App-Store-Eintrag zeigt In-App-Käufe für Pro mit 9,99 $ im Monat oder 79,99 $ im Jahr und für Max mit 34,99 $ im Monat oder 289,99 $ im Jahr.** Die Preise wurden am 24. Dezember 2026 gelesen; die Preisseite der Website zeigt Preise in der Währung des Besuchers und eine zeitlich begrenzte Aktion, daher prüfen Sie die aktuellen Zahlen dort."
        ],
        "columns": [
          "Tarif",
          "Preis (USD, App-Store-Eintrag)",
          "Enthält laut Hersteller"
        ],
        "rows": [
          {
            "Tarif": "Free-Tarif",
            "Preis (USD, App-Store-Eintrag)": "0 $",
            "Enthält laut Hersteller": "Allgemeines Übersetzungsmodell ohne Token-Limit; Übersetzung von Webseiten, PDFs, Eingabefeldern und E-Books als unbegrenzt aufgeführt, mit Fair-Use-Regeln"
          },
          {
            "Tarif": "Pro",
            "Preis (USD, App-Store-Eintrag)": "9,99 $/Monat oder 79,99 $/Jahr",
            "Enthält laut Hersteller": "20 Millionen Token fortgeschrittener Modelle im Monat, PDF Pro, Comic-Übersetzung, KI-Videountertitel"
          },
          {
            "Tarif": "Max",
            "Preis (USD, App-Store-Eintrag)": "34,99 $/Monat oder 289,99 $/Jahr",
            "Enthält laut Hersteller": "2 Millionen Token von Spitzenmodellen und 50 Millionen Token fortgeschrittener Modelle im Monat, dieselben Zusatzfunktionen"
          },
          {
            "Tarif": "Ollama-Option",
            "Preis (USD, App-Store-Eintrag)": "Nicht gesondert bepreist",
            "Enthält laut Hersteller": "Tarifvoraussetzung auf der Doku-Seite nicht genannt"
          }
        ],
        "note": "Die Preisseite erwähnt außerdem eine 3-tägige Testphase bei Jahrestarifen und Erstattungsfristen von 24 Stunden (monatlich) und 72 Stunden (jährlich) unter Bedingungen; lesen Sie diese Bedingungen vor dem Kauf. Der Hersteller nennt zudem Team-Tarife, die hier nicht behandelt werden."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es sich eignet",
        "items": [
          "**Leserinnen und Leser fremdsprachiger Webseiten, PDFs und Untertitel**, die laut Hersteller Original und Übersetzung zusammen sehen möchten.",
          "**Menschen, die Ollama bereits betreiben** und es über das dokumentierte Setup als Übersetzungs-Engine ausprobieren möchten.",
          "**Menschen, die für die meisten Inhalte Cloud-Engines akzeptieren** und die Engine selbst wählen möchten, auch mit eigenem API-Schlüssel."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Immersive Translate im Vergleich zu Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "Immersive Translate",
            "Plattformen": "Browser, iOS, Mac, Android",
            "Preis / Lizenz": "Free-Tarif; Pro ab 9,99 $/Monat / geschlossen",
            "Hauptunterschied": "Zweisprachige Seiten, PDFs und Untertitel; Cloud-Engines, Ollama-Option dokumentiert"
          },
          {
            "App": "[Argos Translate](/de/power-local-llm/argos-translate-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Python-Bibliothek und Kommandozeile mit Sprachpaketen zum Herunterladen"
          },
          {
            "App": "[LibreTranslate](/de/power-local-llm/libretranslate-review)",
            "Plattformen": "Selbst gehostet, Web",
            "Preis / Lizenz": "Kostenlose Software / AGPL-3.0",
            "Hauptunterschied": "Übersetzungs-API und Weboberfläche zum Selbsthosten"
          },
          {
            "App": "[On-Device AI Translator](/de/power-local-llm/on-device-ai-translator-review)",
            "Plattformen": "iPhone",
            "Preis / Lizenz": "Freemium / geschlossen",
            "Hauptunterschied": "iPhone-App, die laut Store-Eintrag mit Modellen auf dem Gerät übersetzt"
          },
          {
            "App": "[TranslateBooksWithLLMs](/de/power-local-llm/translate-books-with-llms-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Hauptunterschied": "Buch- und Dokumentübersetzung mit einem Ollama-Modell oder Cloud-LLMs"
          }
        ],
        "note": "Diese Werkzeuge erfüllen verschiedene Aufgaben und sind daher Nachbarn, keine direkten Ersatzlösungen. Prüfen Sie Preis, Lizenz und Plattformen jeder App auf deren eigener Seite."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Übersetzt Immersive Translate auf meinem Gerät?",
            "a": "Laut Hersteller standardmäßig meist nicht: Der Text geht an die gewählte Übersetzungs-Engine. Die Doku beschreibt einen Ollama-Server auf dem eigenen Rechner, und die Release Notes erwähnen Local Translation für Pro- und Max-Mitglieder."
          },
          {
            "q": "Wie nutze ich Ollama mit Immersive Translate?",
            "a": "Die Doku des Herstellers sagt: Ollama installieren, Cross-Origin-Zugriff erlauben, in den Plugin-Einstellungen den OpenAI-Dienst wählen, den Schlüssel „ollama“, einen Modellnamen und die Adresse http://localhost:11434/v1/chat/completions eintragen. Das Beispielmodell ist llama2; Ergebnisse mit anderen Modellen sind hier ungetestet."
          },
          {
            "q": "Was ist Local Translation?",
            "a": "Die Release Note des Herstellers zu Version 1.35.2 (13. November 2026) sagt, Local Translation lasse Pro- und Max-Mitglieder browserbasierte lokale Übersetzung in unterstützten Browsern nutzen. Die Zeile nennt keine Browser, Modelle oder Sprachen."
          },
          {
            "q": "Wohin gehen meine PDFs?",
            "a": "Laut Datenschutzerklärung des Herstellers werden hochgeladene PDF-Dateien verschlüsselt zur Verarbeitung an seinen Drittanbieter Mathpix gesendet. Lesen Sie diese Erklärung, bevor Sie vertrauliche Dokumente hochladen; das ist keine Rechtsberatung."
          },
          {
            "q": "Speichert Immersive Translate meine Übersetzungen?",
            "a": "Die Sicherheitsseite des Herstellers sagt, es würden keine Übersetzungsprotokolle der Nutzer gespeichert und übersetzte Inhalte nach der Rückgabe aus dem Speicher gelöscht. Die gewählte Engine hat eigene Bedingungen."
          },
          {
            "q": "Was kostet es?",
            "a": "Der Hersteller nennt einen Free-Tarif. Der US-App-Store-Eintrag zeigt Pro für 9,99 $ im Monat oder 79,99 $ im Jahr und Max für 34,99 $ im Monat oder 289,99 $ im Jahr, gelesen am 24. Dezember 2026; die Website zeigt Preise in Ihrer Währung, prüfen Sie daher dort."
          },
          {
            "q": "Ist Immersive Translate lokale KI?",
            "a": "Es ist kein KI-Modell. Laut Hersteller sendet es Text an von Ihnen gewählte Engines, mit dokumentiertem Ollama-Setup und einer Local-Translation-Option für zahlende Mitglieder. Damit ist es hybrid."
          },
          {
            "q": "Ist Immersive Translate Open Source?",
            "a": "Nein. Das GitHub-Repository des Herstellers enthält Releases und Issues und sagt, es enthalte nicht den Quellcode; ein älteres Open-Source-Projekt wurde am 17. Januar 2023 archiviert."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Immersive Translate eignet sich für Leserinnen und Leser fremdsprachiger Seiten, PDFs und Untertitel, die eine zweisprachige Ansicht möchten und ihre Cloud-Engine selbst wählen, mit dokumentierter Ollama-Anbindung für alle, die Ollama bereits betreiben.",
          "Zu bedenken: Der Text geht an die gewählte Engine, darunter Cloud-Dienste wie ChatGPT, DeepL oder Gemini, PDFs gehen an einen Drittanbieter, Local Translation steht nur in einer Zeile der Release Notes, der nötige Tarif für Ollama ist unklar, und das Produkt hat geschlossenen Quellcode."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Startseite von Immersive Translate](https://immersivetranslate.com) — Funktionen, Engines, Bildübersetzung.",
          "[Doku zu Übersetzungsdiensten](https://immersivetranslate.com/en/docs/services/ai/) — das Ollama-Setup.",
          "[Change Log](https://immersivetranslate.com/en/docs/CHANGELOG/) — Versionen 1.35.2, 1.36.4, 1.36.5 und 1.36.7.",
          "[Datenschutzerklärung](https://immersivetranslate.com/en/docs/PRIVACY/) und [Nutzungsbedingungen](https://immersivetranslate.com/docs/TERMS/) — Verantwortlicher, PDF-Verarbeitung, anwendbares Recht.",
          "[Sicherheit und Compliance](https://immersivetranslate.com/en/security/) — Protokolle, eigene API-Schlüssel, lokale Layoutanalyse.",
          "[Preise](https://immersivetranslate.com/en/pricing/) — Tarife, Offline-Bildübersetzung, Testphase und Erstattung.",
          "[App-Store-Eintrag](https://apps.apple.com/app/immersive-translate/id6447957425) — Preise der In-App-Käufe und Systemanforderungen.",
          "[GitHub-Releases](https://github.com/immersive-translate/immersive-translate/releases) — Version 1.36.8 vom 31. Dezember 2026 und die Aussage, das Repository enthalte keinen Quellcode."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Ollama-Rezension](/de/power-local-llm/ollama-review) — die Laufzeitumgebung, mit der die Doku des Herstellers verbindet.",
          "[Argos-Translate-Rezension](/de/power-local-llm/argos-translate-review) — eine quelloffene Übersetzungsbibliothek.",
          "[LibreTranslate-Rezension](/de/power-local-llm/libretranslate-review) — eine Übersetzungs-API zum Selbsthosten.",
          "[On-Device-AI-Translator-Rezension](/de/power-local-llm/on-device-ai-translator-review) — ein iPhone-Übersetzer mit Modellen auf dem Gerät.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/immersive-translate-review-hero-es.webp",
    "title": "Reseña de Immersive Translate: traducir con Ollama",
    "seoTitle": "Reseña de Immersive Translate: traducir con Ollama",
    "intro": "Immersive Translate es una extensión de traducción con apps que muestra páginas web, PDF, subtítulos e imágenes en versión bilingüe. Según su fabricante, envía el texto al motor de traducción que elijas, como ChatGPT, DeepL, DeepSeek o Gemini, mientras que su documentación describe cómo conectar un servidor Ollama en tu propio equipo y una opción llamada Local Translation para miembros de pago.",
    "metaDescription": "Immersive Translate muestra webs, PDF y subtítulos en dos idiomas. Elige un motor en la nube o conecta Ollama en tu equipo.",
    "twitterDescription": "Immersive Translate: webs, PDF y subtítulos bilingües con el motor que elijas, incluido Ollama.",
    "audience": "Personas que leen páginas, PDF o subtítulos en otros idiomas y quieren saber, antes de instalar, qué partes de Immersive Translate usan según su fabricante un motor en la nube, cuáles pueden usar un modelo en su propio dispositivo y cuánto cuestan los planes.",
    "readTime": "9 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Immersive Translate",
    "targetKeywords": [
      "reseña immersive translate",
      "immersive translate ollama",
      "immersive translate local translation",
      "immersive translate privacidad",
      "immersive translate precio",
      "immersive translate servicio de ia propio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Immersive Translate muestra el original y la traducción en paralelo en webs, PDF y subtítulos, con el motor que elijas, incluido Ollama en tu propio equipo.** Según el fabricante, en la nube hay opciones como ChatGPT, DeepL, DeepSeek y Gemini; es una extensión de código cerrado, versión 1.36.8 de GitHub del 31 de diciembre de 2026.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Immersive Translate traducir sin enviar el texto a un servicio en la nube?",
        "answer": "Según el fabricante, de dos formas documentadas: la documentación muestra cómo apuntar la extensión a un servidor Ollama en tu propio equipo, y las notas de versión dicen que Local Translation permite a los miembros Pro y Max usar traducción local basada en el navegador en navegadores compatibles. Por defecto, dice el fabricante, el texto va al motor de traducción que selecciones.",
        "bullets": [
          "La documentación del fabricante describe la configuración de Ollama con la opción de servicio OpenAI, la clave «ollama» y la dirección http://localhost:11434/v1/chat/completions.",
          "La nota de la versión 1.35.2 (13 de noviembre de 2026) no menciona navegadores, modelos ni idiomas para Local Translation; compruébalo antes de depender de ello.",
          "El fabricante dice que los archivos PDF subidos se cifran y se envían a Mathpix, un proveedor externo, para su procesamiento.",
          "Lo que un motor hace con el texto que le envías debes comprobarlo tú; esto no es asesoramiento jurídico."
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
        "label": "Conseguir Immersive Translate",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace Immersive Translate",
        "anchor": "what-is-immersive-translate"
      },
      {
        "label": "Qué necesitas",
        "anchor": "requirements"
      },
      {
        "label": "Qué puede usar tu propio dispositivo",
        "anchor": "local-options"
      },
      {
        "label": "Cómo usar Immersive Translate con Ollama",
        "anchor": "setup"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Adónde van tus datos",
        "anchor": "privacy"
      },
      {
        "label": "Planes y precios",
        "anchor": "pricing"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativas",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Immersive Translate es una extensión de traducción bilingüe con apps que, según su fabricante, envía el texto al motor que elijas, con una configuración de Ollama documentada y una opción Local Translation para miembros Pro y Max."
          },
          {
            "type": "plain-terms",
            "text": "El fabricante menciona motores como ChatGPT, DeepL, DeepSeek y Gemini y dice que el texto va al que selecciones; su documentación también muestra un servidor Ollama en tu propio equipo, y sus notas de versión mencionan traducción local basada en el navegador para miembros de pago."
          }
        ],
        "items": [
          "Híbrido, según el fabricante: motores en la nube, conexión con Ollama y opción Local Translation para miembros Pro y Max.",
          "Mantenimiento: la versión 1.36.8 se publicó en GitHub el 31 de diciembre de 2026, así que no se aplica ninguna advertencia de proyecto abandonado.",
          "Licencia: código cerrado; el repositorio de GitHub del fabricante contiene versiones e incidencias y dice que no incluye el código fuente.",
          "Coste: el fabricante indica un plan Free, y la ficha de la App Store muestra Pro a 9,99 $ al mes o 79,99 $ al año y Max a 34,99 $ al mes o 289,99 $ al año.",
          "Partes en la nube: la política de privacidad del fabricante dice que los PDF van al proveedor externo Mathpix y el texto al motor que selecciones."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No probado en la práctica: esta reseña se basa en las páginas y la ficha de tienda del fabricante."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Immersive Translate",
        "content": [
          "**Immersive Translate se instala como extensión de navegador para Edge, Chrome, Firefox y Safari, o mediante una app para iPhone, iPad y Mac y una app de navegador para Android; el producto es de código cerrado.** Para la opción de Ollama instalas además Ollama, según la documentación del fabricante."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[immersivetranslate.com](https://immersivetranslate.com)"
          },
          {
            "Elemento": "Página de descarga",
            "Enlace": "[immersivetranslate.com/download](https://immersivetranslate.com/download/)"
          },
          {
            "Elemento": "Notas de versión",
            "Enlace": "[Change Log](https://immersivetranslate.com/en/docs/CHANGELOG/)"
          },
          {
            "Elemento": "Versiones en GitHub",
            "Enlace": "[github.com/immersive-translate](https://github.com/immersive-translate/immersive-translate/releases)"
          },
          {
            "Elemento": "iPhone, iPad, Mac (App Store)",
            "Enlace": "[App Store](https://apps.apple.com/app/immersive-translate/id6447957425)"
          },
          {
            "Elemento": "Planes y precios",
            "Enlace": "[immersivetranslate.com/pricing](https://immersivetranslate.com/en/pricing/)"
          },
          {
            "Elemento": "Documentación de servicios de traducción (Ollama)",
            "Enlace": "[documentación](https://immersivetranslate.com/en/docs/services/ai/)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[política de privacidad](https://immersivetranslate.com/en/docs/PRIVACY/)"
          }
        ],
        "note": "Versión revisada: 1.36.8, publicada en GitHub el 31 de diciembre de 2026 (leída el 1 de enero de 2027). La entrada más reciente leída en el Change Log del fabricante fue 1.36.7 (24 de diciembre de 2026)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Immersive Translate"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Immersive Translate": "1.36.8 (extensión)"
          },
          {
            "Atributo": "Última actualización",
            "Immersive Translate": "Versión de GitHub del 31 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Immersive Translate": "Código cerrado (repositorio del fabricante)"
          },
          {
            "Atributo": "Plataformas",
            "Immersive Translate": "Edge, Chrome, Firefox, Safari; app para iOS y Mac; Android (páginas del fabricante)"
          },
          {
            "Atributo": "Procesamiento",
            "Immersive Translate": "Híbrido, según el fabricante (véase Adónde van tus datos)"
          },
          {
            "Atributo": "En tu propio dispositivo",
            "Immersive Translate": "Configuración de Ollama y Local Translation (documentación y notas del fabricante)"
          },
          {
            "Atributo": "Precio",
            "Immersive Translate": "Plan Free; Pro desde 9,99 $/mes (ficha de la App Store)"
          },
          {
            "Atributo": "Fabricante",
            "Immersive Translate": "Funstory.ai Limited (Hong Kong, según las condiciones)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-immersive-translate",
        "title": "Qué hace Immersive Translate",
        "content": [
          "**Según su fabricante, Immersive Translate muestra el texto original y la traducción lado a lado en las páginas web, y también trata PDF, libros electrónicos, subtítulos de vídeo, imágenes y manga.** La página de inicio del fabricante dice que integra más de 20 motores de traducción, entre ellos ChatGPT, DeepL, DeepSeek y Gemini.",
          "La documentación del fabricante enumera muchos servicios, entre ellos Claude, Gemini, Grok, Groq, OpenRouter, Ollama y una opción de interfaz personalizada. Una nota de versión del 11 de diciembre de 2026 dice que la traducción de texto seleccionado y AI Write admiten servicios de IA propios compatibles con Chat Completions SSE.",
          "Esta reseña cubre las funciones de traducción y qué partes pueden usar un modelo en tu propio dispositivo. Las funciones de cuenta, sincronización y suscripción quedan fuera de su alcance."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Qué necesitas",
        "content": [
          "**La opción de Ollama necesita la app Ollama y un modelo instalado, según la documentación del fabricante; Local Translation se describe para miembros Pro y Max en navegadores compatibles.** Las páginas leídas no indican requisitos de hardware."
        ],
        "columns": [
          "Elemento",
          "Según el fabricante"
        ],
        "rows": [
          {
            "Elemento": "Navegadores de escritorio",
            "Según el fabricante": "Edge, Chrome, Firefox, Safari (página de descarga)"
          },
          {
            "Elemento": "iPhone, iPad, Mac",
            "Según el fabricante": "App de la App Store, iOS 15.5 o posterior, macOS 12.0 o posterior"
          },
          {
            "Elemento": "Android",
            "Según el fabricante": "App de navegador para Android (APK o Google Play) con la extensión integrada"
          },
          {
            "Elemento": "Opción de Ollama",
            "Según el fabricante": "App Ollama más un modelo; se configura en los ajustes de la extensión"
          },
          {
            "Elemento": "Hardware para modelos",
            "Según el fabricante": "No se indica en las páginas leídas"
          }
        ],
        "note": "El ejemplo de la documentación usa el nombre de modelo llama2 y aparece bajo el encabezado «Temporary Integration of Other AI Models». Las páginas no indican memoria ni procesador mínimos, así que el tamaño del modelo y tu hardware determinan lo que es práctico."
      },
      "localOptions": {
        "id": "local-options",
        "title": "Qué puede usar tu propio dispositivo",
        "content": [
          "**Según el fabricante, tu propio dispositivo puede intervenir de tres formas: un servidor Ollama que conectas con la opción de servicio OpenAI, una opción Local Translation para miembros Pro y Max, y una traducción de imágenes que su página de precios lista como sin conexión.** Todo lo demás descrito en su documentación envía el texto al motor que elijas."
        ],
        "columns": [
          "Opción",
          "Qué dice el fabricante"
        ],
        "rows": [
          {
            "Opción": "Servidor Ollama",
            "Qué dice el fabricante": "[Página de Ollama](https://immersivetranslate.com/en/docs/services/ollama/) del fabricante (desde el plugin 1.15.1); la documentación muestra también el servicio OpenAI con clave «ollama» y http://localhost:11434/v1/chat/completions"
          },
          {
            "Opción": "Local Translation",
            "Qué dice el fabricante": "Nota de versión 1.35.2 (13 de noviembre de 2026): permite a los miembros Pro y Max usar traducción local basada en el navegador en navegadores compatibles"
          },
          {
            "Opción": "Traducción de imágenes",
            "Qué dice el fabricante": "La página de precios lista «Offline image translation» como ilimitada; la página de inicio dice que admite traducción local de imágenes"
          },
          {
            "Opción": "Clave de API propia",
            "Qué dice el fabricante": "Página de seguridad: los usuarios Pro pueden configurar su propia clave de API; las solicitudes van directamente al proveedor que elijas"
          }
        ],
        "items": [
          "**Configuración de Ollama.** El fabricante dice que se instala Ollama, se permite el acceso entre orígenes (en Mac se ejecuta OLLAMA_ORIGINS=\"*\" ollama serve; en Windows se definen las variables de entorno OLLAMA_HOST y OLLAMA_ORIGINS) y luego se introducen la clave, el nombre del modelo y la dirección en los ajustes del plugin.",
          "**Plan.** La página de documentación de Ollama no indica ningún requisito de plan; la página de seguridad dice que los usuarios Pro pueden configurar su propia clave de API. Si la opción de Ollama necesita un plan de pago no está confirmado.",
          "**Local Translation.** La nota de versión no menciona navegadores, modelos, idiomas ni funcionamiento sin conexión, así que no está confirmado en qué se ejecuta ni qué necesita.",
          "Las páginas leídas no dicen qué funciones trabajan sin conexión."
        ],
        "note": "El fabricante no dice qué modelos traducen bien a través de Ollama. Si el propio Ollama cuenta como IA local se trata en la [reseña de Ollama](/es/power-local-llm/ollama-review)."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo usar Immersive Translate con Ollama",
        "content": [
          "**Pasos según la [página de Ollama](https://immersivetranslate.com/en/docs/services/ollama/) del fabricante.**"
        ],
        "numberedItems": [
          "Instala la extensión desde la tienda de tu navegador.",
          "Instala Ollama y descarga un modelo; la página usa `ollama pull llama3.3` como ejemplo.",
          "Permite que la extensión llegue a Ollama; la página da ajustes OLLAMA_ORIGINS para macOS, Windows y Linux.",
          "Arranca el modelo y elige Ollama como servicio de traducción; basta la clave de API por defecto."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Leer una web extranjera.** Pulsa traducir (atajo Alt+A por defecto) y verás los dos idiomas.",
          "**YouTube con dos líneas de subtítulos.** Activa los subtítulos bilingües en el panel.",
          "**Guardar una página.** La versión 1.36.7 añade guardar páginas bilingües para leer sin conexión."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Ollama bloquea la petición.** La página del fabricante pide definir OLLAMA_ORIGINS y reiniciar Ollama.",
          "**Abrir Ollama a todo.** Un origen «*» permite cualquier web; las [FAQ de Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) muestran cómo permitir solo extensiones.",
          "**Creer que los PDF se quedan en local.** La política de privacidad dice que van a Mathpix."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Adónde van tus datos",
        "content": [
          "**Según la política de privacidad del fabricante, tu contenido de traducción solo se envía al motor de traducción que selecciones, y los archivos PDF subidos se cifran y se envían a un proveedor externo, Mathpix, para su procesamiento.**"
        ],
        "items": [
          "La página de seguridad del fabricante dice que solo se envía a la API de traducción el texto original que debe traducirse y que no almacena registros de traducción de los usuarios.",
          "La misma página dice que el contenido traducido se destruye de la memoria inmediatamente después de devolverse.",
          "Con tu propia clave de API, el fabricante dice que las solicitudes van directamente al proveedor del servicio que elijas, sin almacenamiento intermedio.",
          "La política de privacidad del fabricante (actualizada por última vez el 24 de septiembre de 2026) nombra a Funstory.ai Limited (Hong Kong) como responsable y no da dirección postal; sus condiciones (actualizadas el 31 de agosto de 2026) dicen que rige la ley de Hong Kong.",
          "El fabricante dice que la lógica de diseño y el análisis de estructura se completan en local; no dice que la traducción en sí se ejecute en tu dispositivo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Tu responsabilidad: las páginas, los documentos y los subtítulos pueden contener datos personales de otras personas, y motores como ChatGPT, DeepL o Gemini procesan lo que envías según sus propias condiciones. Comprueba cada motor que elijas antes de enviar material confidencial. Esto no es asesoramiento jurídico."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Planes y precios",
        "content": [
          "**Según la página de precios del fabricante existe un plan Free, y la ficha de la App Store de EE. UU. muestra compras dentro de la app para Pro a 9,99 $ al mes o 79,99 $ al año y para Max a 34,99 $ al mes o 289,99 $ al año.** Los precios se leyeron el 24 de diciembre de 2026; la página de precios del sitio web muestra precios en la moneda del visitante y una oferta por tiempo limitado, así que confirma allí las cifras actuales."
        ],
        "columns": [
          "Plan",
          "Precio (USD, ficha de la App Store)",
          "Incluye, según el fabricante"
        ],
        "rows": [
          {
            "Plan": "Plan Free",
            "Precio (USD, ficha de la App Store)": "0 $",
            "Incluye, según el fabricante": "Modelo de traducción general sin límite de tokens; traducción de páginas web, PDF, cuadros de entrada y libros electrónicos listada como ilimitada con reglas de uso justo"
          },
          {
            "Plan": "Pro",
            "Precio (USD, ficha de la App Store)": "9,99 $/mes o 79,99 $/año",
            "Incluye, según el fabricante": "20 millones de tokens de modelos avanzados al mes, PDF Pro, traducción de cómics, subtítulos de vídeo con IA"
          },
          {
            "Plan": "Max",
            "Precio (USD, ficha de la App Store)": "34,99 $/mes o 289,99 $/año",
            "Incluye, según el fabricante": "2 millones de tokens de modelos de gama alta y 50 millones de tokens de modelos avanzados al mes, mismos complementos"
          },
          {
            "Plan": "Opción de Ollama",
            "Precio (USD, ficha de la App Store)": "Sin precio aparte",
            "Incluye, según el fabricante": "Requisito de plan no indicado en la página de documentación"
          }
        ],
        "note": "La página de precios menciona además una prueba de 3 días en los planes anuales y plazos de reembolso de 24 horas (mensual) y 72 horas (anual) bajo condiciones; lee esas condiciones antes de comprar. El fabricante también lista planes para equipos, que no se tratan aquí."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Quienes leen páginas web, PDF y subtítulos en otros idiomas** y quieren ver el original y la traducción juntos, según el fabricante.",
          "**Quienes ya usan Ollama** y quieren probarlo como motor de traducción con la configuración documentada.",
          "**Quienes aceptan motores en la nube para la mayor parte del contenido** y quieren elegir el motor ellos mismos, incluso con su propia clave de API."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Immersive Translate frente a alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "Immersive Translate",
            "Plataformas": "Navegadores, iOS, Mac, Android",
            "Precio / licencia": "Plan Free; Pro desde 9,99 $/mes / cerrada",
            "Diferencia clave": "Páginas, PDF y subtítulos bilingües; motores en la nube, opción de Ollama documentada"
          },
          {
            "App": "[Argos Translate](/es/power-local-llm/argos-translate-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Biblioteca de Python y línea de comandos con paquetes de idioma descargables"
          },
          {
            "App": "[LibreTranslate](/es/power-local-llm/libretranslate-review)",
            "Plataformas": "Autoalojado, web",
            "Precio / licencia": "Software gratuito / AGPL-3.0",
            "Diferencia clave": "API de traducción e interfaz web que alojas tú mismo"
          },
          {
            "App": "[On-Device AI Translator](/es/power-local-llm/on-device-ai-translator-review)",
            "Plataformas": "iPhone",
            "Precio / licencia": "Freemium / cerrada",
            "Diferencia clave": "App para iPhone que, según su ficha, traduce con modelos en el dispositivo"
          },
          {
            "App": "[TranslateBooksWithLLMs](/es/power-local-llm/translate-books-with-llms-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Traducción de libros y documentos con un modelo de Ollama o LLM en la nube"
          }
        ],
        "note": "Estas herramientas hacen trabajos distintos, así que son vecinas, no sustitutos directos. Confirma el precio, la licencia y las plataformas actuales de cada una en su propia página."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Immersive Translate traduce en mi dispositivo?",
            "a": "Según el fabricante, por defecto casi nunca: el texto va al motor de traducción que selecciones. Su documentación describe un servidor Ollama en tu propio equipo, y sus notas de versión mencionan Local Translation para miembros Pro y Max."
          },
          {
            "q": "¿Cómo uso Ollama con Immersive Translate?",
            "a": "La documentación del fabricante dice que hay que instalar Ollama, permitir el acceso entre orígenes, elegir el servicio OpenAI en los ajustes del plugin e introducir la clave «ollama», un nombre de modelo y la dirección http://localhost:11434/v1/chat/completions. El modelo de ejemplo es llama2; los resultados con otros modelos no se probaron aquí."
          },
          {
            "q": "¿Qué es Local Translation?",
            "a": "La nota de versión 1.35.2 (13 de noviembre de 2026) del fabricante dice que Local Translation permite a los miembros Pro y Max usar traducción local basada en el navegador en navegadores compatibles. La línea no menciona navegadores, modelos ni idiomas."
          },
          {
            "q": "¿Adónde van mis PDF?",
            "a": "La política de privacidad del fabricante dice que los archivos PDF subidos se cifran y se envían a su proveedor externo Mathpix para su procesamiento. Lee esa política antes de subir documentos confidenciales; esto no es asesoramiento jurídico."
          },
          {
            "q": "¿Immersive Translate guarda mis traducciones?",
            "a": "La página de seguridad del fabricante dice que no almacena registros de traducción de los usuarios y que el contenido traducido se destruye de la memoria tras devolverse. El motor que elijas tiene sus propias condiciones."
          },
          {
            "q": "¿Cuánto cuesta?",
            "a": "El fabricante indica un plan Free. La ficha de la App Store de EE. UU. muestra Pro a 9,99 $ al mes o 79,99 $ al año y Max a 34,99 $ al mes o 289,99 $ al año, leídos el 24 de diciembre de 2026; el sitio web muestra precios en tu moneda, así que confírmalo allí."
          },
          {
            "q": "¿Es Immersive Translate IA local?",
            "a": "No es un modelo de IA. Según el fabricante, envía el texto a los motores que elijas, con una configuración de Ollama documentada y una opción Local Translation para miembros de pago. Por eso es híbrido."
          },
          {
            "q": "¿Es Immersive Translate de código abierto?",
            "a": "No. El repositorio de GitHub del fabricante contiene versiones e incidencias y dice que no incluye el código fuente; un proyecto de código abierto anterior se archivó el 17 de enero de 2023."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Immersive Translate encaja con quienes leen páginas, PDF y subtítulos en otros idiomas, quieren una vista bilingüe y están dispuestos a elegir su propio motor en la nube, con una conexión documentada con Ollama para quienes ya lo usan.",
          "A tener en cuenta: el texto va al motor que elijas, incluidos servicios en la nube como ChatGPT, DeepL o Gemini, los PDF van a un proveedor externo, Local Translation se describe en una sola línea de las notas de versión, el plan necesario para Ollama no está claro y el producto es de código cerrado."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de inicio de Immersive Translate](https://immersivetranslate.com) — funciones, motores, traducción de imágenes.",
          "[Documentación de servicios de traducción](https://immersivetranslate.com/en/docs/services/ai/) — la configuración de Ollama.",
          "[Change Log](https://immersivetranslate.com/en/docs/CHANGELOG/) — versiones 1.35.2, 1.36.4, 1.36.5 y 1.36.7.",
          "[Política de privacidad](https://immersivetranslate.com/en/docs/PRIVACY/) y [condiciones](https://immersivetranslate.com/docs/TERMS/) — responsable, procesamiento de PDF, ley aplicable.",
          "[Seguridad y cumplimiento](https://immersivetranslate.com/en/security/) — registros, claves de API propias, análisis de diseño en local.",
          "[Precios](https://immersivetranslate.com/en/pricing/) — planes, traducción de imágenes sin conexión, prueba y reembolsos.",
          "[Ficha de la App Store](https://apps.apple.com/app/immersive-translate/id6447957425) — precios de las compras dentro de la app y requisitos del sistema.",
          "[Versiones en GitHub](https://github.com/immersive-translate/immersive-translate/releases) — versión 1.36.8 del 31 de diciembre de 2026 y la afirmación de que el repositorio no contiene código fuente."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — el entorno de ejecución al que se conecta la documentación del fabricante.",
          "[Reseña de Argos Translate](/es/power-local-llm/argos-translate-review) — una biblioteca de traducción de código abierto.",
          "[Reseña de LibreTranslate](/es/power-local-llm/libretranslate-review) — una API de traducción que alojas tú mismo.",
          "[Reseña de On-Device AI Translator](/es/power-local-llm/on-device-ai-translator-review) — un traductor para iPhone con modelos en el dispositivo.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/immersive-translate-review-hero-fr.webp",
    "title": "Avis Immersive Translate : pages bilingues avec Ollama",
    "seoTitle": "Avis Immersive Translate : pages bilingues avec Ollama",
    "intro": "Immersive Translate est une extension de traduction, avec des applications, qui affiche en version bilingue les pages web, les PDF, les sous-titres et les images. Selon son éditeur, elle envoie le texte au moteur de traduction que vous choisissez, comme ChatGPT, DeepL, DeepSeek ou Gemini, tandis que sa documentation décrit le raccordement d’un serveur Ollama sur votre propre machine et une option nommée Local Translation pour les membres payants.",
    "metaDescription": "Immersive Translate affiche pages, PDF et sous-titres en deux langues. Choisissez un moteur cloud ou reliez Ollama sur votre machine.",
    "twitterDescription": "Immersive Translate : pages, PDF et sous-titres bilingues avec le moteur de votre choix, dont Ollama.",
    "audience": "Les personnes qui lisent des pages, des PDF ou des sous-titres en langue étrangère et veulent savoir avant d’installer quelles parties d’Immersive Translate utilisent, selon l’éditeur, un moteur cloud, lesquelles peuvent utiliser un modèle sur leur propre appareil, et ce que coûtent les offres.",
    "readTime": "9 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Immersive Translate",
    "targetKeywords": [
      "test immersive translate",
      "immersive translate ollama",
      "immersive translate local translation",
      "immersive translate confidentialité",
      "immersive translate prix",
      "immersive translate service ia personnalisé"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Immersive Translate affiche l’original et la traduction côte à côte sur les pages web, les PDF et les sous-titres, avec le moteur de votre choix, dont Ollama sur votre propre machine.** Selon l’éditeur, les choix cloud incluent ChatGPT, DeepL, DeepSeek et Gemini ; l’extension est à code fermé, version GitHub 1.36.8 du 31 décembre 2026.",
    "quickAnswerTop": {
      "fr": {
        "question": "Immersive Translate peut-il traduire sans envoyer le texte à un service cloud ?",
        "answer": "Selon l’éditeur, de deux façons documentées : la documentation montre comment pointer l’extension vers un serveur Ollama sur votre propre machine, et les notes de version disent que Local Translation permet aux membres Pro et Max d’utiliser une traduction locale dans le navigateur, dans les navigateurs pris en charge. Par défaut, dit l’éditeur, le texte va au moteur de traduction que vous sélectionnez.",
        "bullets": [
          "La documentation de l’éditeur décrit la configuration Ollama avec l’option de service OpenAI, la clé « ollama » et l’adresse http://localhost:11434/v1/chat/completions.",
          "La note de la version 1.35.2 (13 novembre 2026) ne cite ni navigateurs, ni modèles, ni langues pour Local Translation ; vérifiez avant de vous y fier.",
          "L’éditeur dit que les fichiers PDF envoyés sont chiffrés et transmis à Mathpix, un prestataire tiers, pour traitement.",
          "Ce qu’un moteur fait du texte que vous lui envoyez, c’est à vous de le vérifier ; ce n’est pas un conseil juridique."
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
        "label": "Obtenir Immersive Translate",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait Immersive Translate",
        "anchor": "what-is-immersive-translate"
      },
      {
        "label": "Ce dont vous avez besoin",
        "anchor": "requirements"
      },
      {
        "label": "Ce qui peut utiliser votre appareil",
        "anchor": "local-options"
      },
      {
        "label": "Utiliser Immersive Translate avec Ollama",
        "anchor": "setup"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Où vont vos données",
        "anchor": "privacy"
      },
      {
        "label": "Offres et prix",
        "anchor": "pricing"
      },
      {
        "label": "Pour qui",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternatives",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Immersive Translate est une extension de traduction bilingue, avec des applications, qui envoie selon son éditeur le texte au moteur que vous choisissez, avec une configuration Ollama documentée et une option Local Translation pour les membres Pro et Max."
          },
          {
            "type": "plain-terms",
            "text": "L’éditeur cite des moteurs comme ChatGPT, DeepL, DeepSeek et Gemini et dit que le texte va à celui que vous sélectionnez ; sa documentation montre aussi un serveur Ollama sur votre propre machine, et ses notes de version mentionnent une traduction locale dans le navigateur pour les membres payants."
          }
        ],
        "items": [
          "Hybride, selon l’éditeur : moteurs cloud, une connexion Ollama et une option Local Translation pour les membres Pro et Max.",
          "Maintenance : la version 1.36.8 est sortie sur GitHub le 31 décembre 2026, donc aucun avertissement de projet abandonné ne s’applique.",
          "Licence : code fermé ; le dépôt GitHub de l’éditeur contient les versions et les tickets et dit ne pas contenir le code source.",
          "Coût : l’éditeur indique une offre Free, et la fiche App Store affiche Pro à 9,99 $ par mois ou 79,99 $ par an et Max à 34,99 $ par mois ou 289,99 $ par an.",
          "Parties cloud : la politique de confidentialité de l’éditeur indique que les PDF vont chez le prestataire tiers Mathpix et le texte au moteur que vous sélectionnez."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Non testé en conditions réelles : cet avis s’appuie sur les pages et la fiche de boutique de l’éditeur."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Immersive Translate",
        "content": [
          "**Immersive Translate s’installe comme extension de navigateur pour Edge, Chrome, Firefox et Safari, ou via une application pour iPhone, iPad et Mac et une application de navigateur pour Android ; le produit est à code fermé.** Pour l’option Ollama, vous installez en plus Ollama, d’après la documentation de l’éditeur."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[immersivetranslate.com](https://immersivetranslate.com)"
          },
          {
            "Élément": "Page de téléchargement",
            "Lien": "[immersivetranslate.com/download](https://immersivetranslate.com/download/)"
          },
          {
            "Élément": "Notes de version",
            "Lien": "[Change Log](https://immersivetranslate.com/en/docs/CHANGELOG/)"
          },
          {
            "Élément": "Versions GitHub",
            "Lien": "[github.com/immersive-translate](https://github.com/immersive-translate/immersive-translate/releases)"
          },
          {
            "Élément": "iPhone, iPad, Mac (App Store)",
            "Lien": "[App Store](https://apps.apple.com/app/immersive-translate/id6447957425)"
          },
          {
            "Élément": "Offres et prix",
            "Lien": "[immersivetranslate.com/pricing](https://immersivetranslate.com/en/pricing/)"
          },
          {
            "Élément": "Doc des services de traduction (Ollama)",
            "Lien": "[documentation](https://immersivetranslate.com/en/docs/services/ai/)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[politique de confidentialité](https://immersivetranslate.com/en/docs/PRIVACY/)"
          }
        ],
        "note": "Version examinée : 1.36.8, publiée sur GitHub le 31 décembre 2026 (lue le 1er janvier 2027). La dernière entrée lue dans le Change Log de l’éditeur était 1.36.7 (24 décembre 2026)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "Immersive Translate"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "Immersive Translate": "1.36.8 (extension)"
          },
          {
            "Attribut": "Dernière mise à jour",
            "Immersive Translate": "Version GitHub du 31 décembre 2026"
          },
          {
            "Attribut": "Licence",
            "Immersive Translate": "Code fermé (dépôt de l’éditeur)"
          },
          {
            "Attribut": "Plateformes",
            "Immersive Translate": "Edge, Chrome, Firefox, Safari ; application iOS et Mac ; Android (pages de l’éditeur)"
          },
          {
            "Attribut": "Traitement",
            "Immersive Translate": "Hybride, selon l’éditeur (voir Où vont vos données)"
          },
          {
            "Attribut": "Sur votre propre appareil",
            "Immersive Translate": "Configuration Ollama et Local Translation (doc et notes de l’éditeur)"
          },
          {
            "Attribut": "Prix",
            "Immersive Translate": "Offre Free ; Pro dès 9,99 $/mois (fiche App Store)"
          },
          {
            "Attribut": "Éditeur",
            "Immersive Translate": "Funstory.ai Limited (Hong Kong, selon les conditions)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-immersive-translate",
        "title": "Ce que fait Immersive Translate",
        "content": [
          "**Selon son éditeur, Immersive Translate affiche le texte d’origine et sa traduction côte à côte sur les pages web, et traite aussi les PDF, les livres numériques, les sous-titres vidéo, les images et les mangas.** La page d’accueil de l’éditeur dit qu’il intègre plus de 20 moteurs de traduction, dont ChatGPT, DeepL, DeepSeek et Gemini.",
          "La documentation de l’éditeur liste de nombreux services, dont Claude, Gemini, Grok, Groq, OpenRouter, Ollama et une option d’interface personnalisée. Une note de version du 11 décembre 2026 dit que la traduction du texte sélectionné et AI Write prennent en charge des services d’IA personnalisés compatibles avec Chat Completions SSE.",
          "Cet article couvre les fonctions de traduction et les parties qui peuvent utiliser un modèle sur votre propre appareil. Les fonctions de compte, de synchronisation et d’abonnement sont hors de son périmètre."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Ce dont vous avez besoin",
        "content": [
          "**L’option Ollama demande l’application Ollama et un modèle installé, d’après la documentation de l’éditeur ; Local Translation est décrite pour les membres Pro et Max dans les navigateurs pris en charge.** Les pages lues n’indiquent aucune exigence matérielle."
        ],
        "columns": [
          "Élément",
          "Selon l’éditeur"
        ],
        "rows": [
          {
            "Élément": "Navigateurs de bureau",
            "Selon l’éditeur": "Edge, Chrome, Firefox, Safari (page de téléchargement)"
          },
          {
            "Élément": "iPhone, iPad, Mac",
            "Selon l’éditeur": "Application App Store, iOS 15.5 ou ultérieur, macOS 12.0 ou ultérieur"
          },
          {
            "Élément": "Android",
            "Selon l’éditeur": "Application de navigateur Android (APK ou Google Play) avec l’extension intégrée"
          },
          {
            "Élément": "Option Ollama",
            "Selon l’éditeur": "Application Ollama plus un modèle ; réglage dans les paramètres de l’extension"
          },
          {
            "Élément": "Matériel pour les modèles",
            "Selon l’éditeur": "Non précisé dans les pages lues"
          }
        ],
        "note": "L’exemple de la documentation utilise le nom de modèle llama2 et figure sous le titre « Temporary Integration of Other AI Models ». Les pages n’indiquent ni mémoire ni processeur minimum, donc la taille du modèle et votre matériel déterminent ce qui est praticable."
      },
      "localOptions": {
        "id": "local-options",
        "title": "Ce qui peut utiliser votre appareil",
        "content": [
          "**Selon l’éditeur, votre propre appareil peut intervenir de trois façons : un serveur Ollama que vous raccordez via l’option de service OpenAI, une option Local Translation pour les membres Pro et Max, et une traduction d’images que sa page de tarifs présente comme hors ligne.** Tout le reste décrit dans sa documentation envoie le texte au moteur que vous choisissez."
        ],
        "columns": [
          "Option",
          "Ce que dit l’éditeur"
        ],
        "rows": [
          {
            "Option": "Serveur Ollama",
            "Ce que dit l’éditeur": "[Page Ollama](https://immersivetranslate.com/en/docs/services/ollama/) de l’éditeur (depuis le plugin 1.15.1) ; la documentation montre aussi le service OpenAI avec la clé « ollama » et http://localhost:11434/v1/chat/completions"
          },
          {
            "Option": "Local Translation",
            "Ce que dit l’éditeur": "Note de version 1.35.2 (13 novembre 2026) : permet aux membres Pro et Max d’utiliser une traduction locale dans le navigateur, dans les navigateurs pris en charge"
          },
          {
            "Option": "Traduction d’images",
            "Ce que dit l’éditeur": "La page de tarifs liste « Offline image translation » comme illimitée ; la page d’accueil dit qu’il prend en charge la traduction locale d’images"
          },
          {
            "Option": "Clé d’API personnelle",
            "Ce que dit l’éditeur": "Page de sécurité : les utilisateurs Pro peuvent configurer leur propre clé d’API ; les requêtes vont directement au fournisseur choisi"
          }
        ],
        "items": [
          "**Configuration d’Ollama.** L’éditeur dit d’installer Ollama, d’autoriser l’accès inter-origines (sur Mac, lancer OLLAMA_ORIGINS=\"*\" ollama serve ; sous Windows, définir les variables d’environnement OLLAMA_HOST et OLLAMA_ORIGINS), puis de saisir la clé, le nom du modèle et l’adresse dans les paramètres du plugin.",
          "**Offre.** La page de documentation d’Ollama n’indique aucune exigence d’offre ; la page de sécurité dit que les utilisateurs Pro peuvent configurer leur propre clé d’API. Reste non confirmé si l’option Ollama demande une offre payante.",
          "**Local Translation.** La note de version ne cite ni navigateurs, ni modèles, ni langues, ni fonctionnement hors ligne ; ce sur quoi elle s’exécute et ce qu’elle demande reste donc non confirmé.",
          "Les pages lues ne disent pas quelles fonctions marchent sans connexion."
        ],
        "note": "L’éditeur ne dit pas quels modèles traduisent bien via Ollama. La question de savoir si Ollama lui-même est une IA locale est traitée dans le [avis sur Ollama](/fr/power-local-llm/ollama-review)."
      },
      "setup": {
        "id": "setup",
        "title": "Utiliser Immersive Translate avec Ollama",
        "content": [
          "**Étapes d’après la [page Ollama](https://immersivetranslate.com/en/docs/services/ollama/) de l’éditeur.**"
        ],
        "numberedItems": [
          "Installez l’extension depuis la boutique de votre navigateur.",
          "Installez Ollama et téléchargez un modèle ; la page prend `ollama pull llama3.3` en exemple.",
          "Autorisez l’extension à joindre Ollama ; la page donne les réglages OLLAMA_ORIGINS pour macOS, Windows et Linux.",
          "Lancez le modèle et choisissez Ollama comme service de traduction ; la clé d’API par défaut suffit."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Lire une page étrangère.** Cliquez sur traduire (raccourci Alt+A par défaut) et voyez les deux langues.",
          "**YouTube avec deux lignes de sous-titres.** Activez les sous-titres bilingues dans le panneau.",
          "**Garder une page.** La version 1.36.7 ajoute l’enregistrement de pages bilingues pour lecture hors ligne."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Ollama bloque la requête.** La page de l’éditeur demande de définir OLLAMA_ORIGINS puis de relancer Ollama.",
          "**Ouvrir Ollama à tout le monde.** Une origine « * » autorise tout site ; la [FAQ Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) montre comment n’autoriser que les extensions.",
          "**Croire que les PDF restent en local.** La politique de confidentialité indique qu’ils vont chez Mathpix."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Où vont vos données",
        "content": [
          "**Selon la politique de confidentialité de l’éditeur, votre contenu à traduire n’est envoyé qu’au moteur de traduction que vous sélectionnez, et les fichiers PDF téléversés sont chiffrés et transmis à un prestataire tiers, Mathpix, pour traitement.**"
        ],
        "items": [
          "La page de sécurité de l’éditeur dit que seul le texte d’origine à traduire est envoyé à l’API de traduction et qu’il ne conserve aucun journal de traduction des utilisateurs.",
          "La même page dit que le contenu traduit est détruit de la mémoire immédiatement après son renvoi.",
          "Avec votre propre clé d’API, l’éditeur dit que les requêtes vont directement au fournisseur de service que vous choisissez, sans stockage intermédiaire.",
          "La politique de confidentialité de l’éditeur (dernière mise à jour le 24 septembre 2026) désigne Funstory.ai Limited (Hong Kong) comme responsable et ne donne pas d’adresse postale ; ses conditions (dernière mise à jour le 31 août 2026) disent que le droit de Hong Kong s’applique.",
          "L’éditeur dit que la logique de mise en page et l’analyse de structure s’effectuent en local ; il ne dit pas que la traduction elle-même s’exécute sur votre appareil."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Votre responsabilité : les pages, documents et sous-titres peuvent contenir des données personnelles d’autres personnes, et des moteurs comme ChatGPT, DeepL ou Gemini traitent ce que vous envoyez selon leurs propres conditions. Vérifiez chaque moteur choisi avant d’envoyer du contenu confidentiel. Ce n’est pas un conseil juridique."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Offres et prix",
        "content": [
          "**Selon la page de tarifs de l’éditeur, une offre Free existe, et la fiche App Store américaine affiche des achats intégrés pour Pro à 9,99 $ par mois ou 79,99 $ par an et pour Max à 34,99 $ par mois ou 289,99 $ par an.** Les prix ont été lus le 24 décembre 2026 ; la page de tarifs du site affiche les prix dans la devise du visiteur et une promotion limitée dans le temps, donc confirmez-y les chiffres actuels."
        ],
        "columns": [
          "Offre",
          "Prix (USD, fiche App Store)",
          "Inclus, selon l’éditeur"
        ],
        "rows": [
          {
            "Offre": "Offre Free",
            "Prix (USD, fiche App Store)": "0 $",
            "Inclus, selon l’éditeur": "Modèle de traduction général sans limite de jetons ; traduction de pages web, PDF, champs de saisie et livres numériques listée comme illimitée, sous règles d’usage équitable"
          },
          {
            "Offre": "Pro",
            "Prix (USD, fiche App Store)": "9,99 $/mois ou 79,99 $/an",
            "Inclus, selon l’éditeur": "20 millions de jetons de modèles avancés par mois, PDF Pro, traduction de bandes dessinées, sous-titres vidéo par IA"
          },
          {
            "Offre": "Max",
            "Prix (USD, fiche App Store)": "34,99 $/mois ou 289,99 $/an",
            "Inclus, selon l’éditeur": "2 millions de jetons de modèles haut de gamme et 50 millions de jetons de modèles avancés par mois, mêmes compléments"
          },
          {
            "Offre": "Option Ollama",
            "Prix (USD, fiche App Store)": "Pas de prix distinct",
            "Inclus, selon l’éditeur": "Exigence d’offre non indiquée sur la page de documentation"
          }
        ],
        "note": "La page de tarifs mentionne aussi un essai de 3 jours sur les offres annuelles et des délais de remboursement de 24 heures (mensuel) et 72 heures (annuel) sous conditions ; lisez ces conditions avant d’acheter. L’éditeur liste aussi des offres pour équipes, non traitées ici."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Les lecteurs de pages web, PDF et sous-titres en langue étrangère** qui veulent voir l’original et la traduction ensemble, selon l’éditeur.",
          "**Les personnes qui utilisent déjà Ollama** et veulent l’essayer comme moteur de traduction via la configuration documentée.",
          "**Les personnes qui acceptent des moteurs cloud pour la plupart des contenus** et veulent choisir elles-mêmes le moteur, y compris avec leur propre clé d’API."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Immersive Translate face aux alternatives",
        "columns": [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "App": "Immersive Translate",
            "Plateformes": "Navigateurs, iOS, Mac, Android",
            "Prix / licence": "Offre Free ; Pro dès 9,99 $/mois / fermée",
            "Différence clé": "Pages, PDF et sous-titres bilingues ; moteurs cloud, option Ollama documentée"
          },
          {
            "App": "[Argos Translate](/fr/power-local-llm/argos-translate-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Bibliothèque Python et ligne de commande avec des paquets de langues à télécharger"
          },
          {
            "App": "[LibreTranslate](/fr/power-local-llm/libretranslate-review)",
            "Plateformes": "Auto-hébergé, web",
            "Prix / licence": "Logiciel gratuit / AGPL-3.0",
            "Différence clé": "API de traduction et interface web que vous hébergez vous-même"
          },
          {
            "App": "[On-Device AI Translator](/fr/power-local-llm/on-device-ai-translator-review)",
            "Plateformes": "iPhone",
            "Prix / licence": "Freemium / fermée",
            "Différence clé": "Application iPhone qui, selon sa fiche, traduit avec des modèles sur l’appareil"
          },
          {
            "App": "[TranslateBooksWithLLMs](/fr/power-local-llm/translate-books-with-llms-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence clé": "Traduction de livres et de documents avec un modèle Ollama ou des LLM cloud"
          }
        ],
        "note": "Ces outils font des métiers différents ; ce sont des voisins plutôt que des remplaçants directs. Vérifiez le prix, la licence et les plateformes actuels de chacun sur sa propre page."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Immersive Translate traduit-il sur mon appareil ?",
            "a": "Selon l’éditeur, par défaut plutôt non : le texte va au moteur de traduction que vous sélectionnez. Sa documentation décrit un serveur Ollama sur votre propre machine, et ses notes de version mentionnent Local Translation pour les membres Pro et Max."
          },
          {
            "q": "Comment utiliser Ollama avec Immersive Translate ?",
            "a": "La documentation de l’éditeur dit d’installer Ollama, d’autoriser l’accès inter-origines, de choisir le service OpenAI dans les paramètres du plugin, puis de saisir la clé « ollama », un nom de modèle et l’adresse http://localhost:11434/v1/chat/completions. Le modèle d’exemple est llama2 ; les résultats avec d’autres modèles n’ont pas été testés ici."
          },
          {
            "q": "Qu’est-ce que Local Translation ?",
            "a": "La note de version 1.35.2 (13 novembre 2026) de l’éditeur dit que Local Translation permet aux membres Pro et Max d’utiliser une traduction locale dans le navigateur, dans les navigateurs pris en charge. La ligne ne cite ni navigateurs, ni modèles, ni langues."
          },
          {
            "q": "Où vont mes PDF ?",
            "a": "La politique de confidentialité de l’éditeur dit que les fichiers PDF téléversés sont chiffrés et envoyés à son prestataire tiers Mathpix pour traitement. Lisez cette politique avant de téléverser des documents confidentiels ; ce n’est pas un conseil juridique."
          },
          {
            "q": "Immersive Translate conserve-t-il mes traductions ?",
            "a": "La page de sécurité de l’éditeur dit qu’il ne conserve aucun journal de traduction des utilisateurs et que le contenu traduit est détruit de la mémoire après son renvoi. Le moteur que vous choisissez a ses propres conditions."
          },
          {
            "q": "Combien ça coûte ?",
            "a": "L’éditeur indique une offre Free. La fiche App Store américaine affiche Pro à 9,99 $ par mois ou 79,99 $ par an et Max à 34,99 $ par mois ou 289,99 $ par an, lus le 24 décembre 2026 ; le site affiche les prix dans votre devise, confirmez-les donc là-bas."
          },
          {
            "q": "Immersive Translate est-il une IA locale ?",
            "a": "Ce n’est pas un modèle d’IA. Selon l’éditeur, il envoie le texte aux moteurs que vous choisissez, avec une configuration Ollama documentée et une option Local Translation pour les membres payants. Il est donc hybride."
          },
          {
            "q": "Immersive Translate est-il open source ?",
            "a": "Non. Le dépôt GitHub de l’éditeur contient les versions et les tickets et dit ne pas contenir le code source ; un ancien projet open source a été archivé le 17 janvier 2023."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Immersive Translate convient aux lecteurs de pages, PDF et sous-titres en langue étrangère qui veulent une vue bilingue et acceptent de choisir leur propre moteur cloud, avec une connexion Ollama documentée pour ceux qui l’utilisent déjà.",
          "À savoir : le texte va au moteur que vous choisissez, y compris des services cloud comme ChatGPT, DeepL ou Gemini, les PDF vont chez un prestataire tiers, Local Translation tient en une seule ligne de notes de version, l’offre requise pour Ollama n’est pas claire et le produit est à code fermé."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page d’accueil d’Immersive Translate](https://immersivetranslate.com) — fonctions, moteurs, traduction d’images.",
          "[Doc des services de traduction](https://immersivetranslate.com/en/docs/services/ai/) — la configuration Ollama.",
          "[Change Log](https://immersivetranslate.com/en/docs/CHANGELOG/) — versions 1.35.2, 1.36.4, 1.36.5 et 1.36.7.",
          "[Politique de confidentialité](https://immersivetranslate.com/en/docs/PRIVACY/) et [conditions](https://immersivetranslate.com/docs/TERMS/) — responsable, traitement des PDF, droit applicable.",
          "[Sécurité et conformité](https://immersivetranslate.com/en/security/) — journaux, clés d’API personnelles, analyse de mise en page en local.",
          "[Tarifs](https://immersivetranslate.com/en/pricing/) — offres, traduction d’images hors ligne, essai et remboursements.",
          "[Fiche App Store](https://apps.apple.com/app/immersive-translate/id6447957425) — prix des achats intégrés et configuration requise.",
          "[Versions GitHub](https://github.com/immersive-translate/immersive-translate/releases) — version 1.36.8 du 31 décembre 2026 et la mention que le dépôt ne contient pas de code source."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur Ollama](/fr/power-local-llm/ollama-review) — l’environnement d’exécution auquel la documentation de l’éditeur se connecte.",
          "[Avis sur Argos Translate](/fr/power-local-llm/argos-translate-review) — une bibliothèque de traduction open source.",
          "[Avis sur LibreTranslate](/fr/power-local-llm/libretranslate-review) — une API de traduction que vous hébergez vous-même.",
          "[Avis sur On-Device AI Translator](/fr/power-local-llm/on-device-ai-translator-review) — un traducteur iPhone avec des modèles sur l’appareil.",
          "[Répertoire d’applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/immersive-translate-review-hero-ja.webp",
    "title": "Immersive Translateレビュー：Ollama翻訳",
    "seoTitle": "Immersive Translateレビュー：Ollama翻訳",
    "intro": "Immersive Translateは、Webページ、PDF、字幕、画像を対訳で表示する翻訳拡張機能とアプリです。提供元によると、テキストは利用者が選んだ翻訳エンジン（ChatGPT、DeepL、DeepSeek、Geminiなど）に送られ、ドキュメントには自分のマシン上のOllamaサーバーへの接続方法と、有料会員向けのLocal Translationという選択肢が記載されています。",
    "metaDescription": "Immersive TranslateはWebページ、PDF、字幕を対訳表示。クラウドエンジンを選ぶか、自分のPCのOllamaに接続できます。",
    "twitterDescription": "Immersive Translate：Ollamaなど好きなエンジンでWeb・PDF・字幕を対訳表示。",
    "audience": "外国語のページ、PDF、字幕を読んでいて、インストール前に、Immersive Translateのどの部分が提供元によるとクラウドエンジンを使い、どの部分が自分のデバイス上のモデルを使えるのか、そしてプランの料金を知りたい人。",
    "readTime": "9分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Immersive Translate レビュー",
    "targetKeywords": [
      "immersive translate レビュー",
      "immersive translate ollama",
      "immersive translate local translation",
      "immersive translate プライバシー",
      "immersive translate 料金",
      "immersive translate カスタム ai サービス"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Immersive TranslateはWebページ、PDF、字幕の原文と訳文を並べて表示し、翻訳エンジンは自分で選べます。自分のPCのOllamaも使えます。** 提供元によるとクラウドではChatGPT、DeepL、DeepSeek、Geminiなどを選べます。クローズドソースの拡張機能で、GitHubリリース1.36.8は2026年12月31日公開です。",
    "quickAnswerTop": {
      "ja": {
        "question": "Immersive Translateはクラウドサービスにテキストを送らずに翻訳できますか？",
        "answer": "提供元によると、文書化された方法が2つあります。ドキュメントには拡張機能を自分のマシン上のOllamaサーバーに向ける方法が示され、リリースノートにはLocal TranslationによりProとMax会員が対応ブラウザーでブラウザーベースのローカル翻訳を使えるとあります。提供元によると、既定ではテキストは選んだ翻訳エンジンに送られます。",
        "bullets": [
          "提供元のドキュメントは、OpenAIサービスのオプション、キー「ollama」、アドレスhttp://localhost:11434/v1/chat/completionsによるOllama設定を説明しています。",
          "バージョン1.35.2（2026年11月13日）のリリースノートには、Local Translationの対応ブラウザー、モデル、言語が書かれていません。利用前に確認してください。",
          "提供元によると、アップロードしたPDFファイルは暗号化され、第三者のプロバイダーであるMathpixに処理のため送られます。",
          "送信したテキストをエンジンがどう扱うかはご自身で確認してください。これは法的助言ではありません。"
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
        "label": "Immersive Translateの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "Immersive Translateでできること",
        "anchor": "what-is-immersive-translate"
      },
      {
        "label": "必要なもの",
        "anchor": "requirements"
      },
      {
        "label": "自分のデバイスを使えるもの",
        "anchor": "local-options"
      },
      {
        "label": "Immersive TranslateをOllamaで使う手順",
        "anchor": "setup"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの行き先",
        "anchor": "privacy"
      },
      {
        "label": "プランと料金",
        "anchor": "pricing"
      },
      {
        "label": "こんな人に向いています",
        "anchor": "who-should-use"
      },
      {
        "label": "他の選択肢",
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
        "label": "出典",
        "anchor": "sources"
      },
      {
        "label": "関連記事",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Immersive Translateは対訳表示の翻訳拡張機能とアプリで、提供元によると、テキストは選んだエンジンに送られ、Ollama設定が文書化され、ProとMax会員向けにLocal Translationの選択肢があります。"
          },
          {
            "type": "plain-terms",
            "text": "提供元はChatGPT、DeepL、DeepSeek、Geminiなどのエンジンを挙げ、テキストは選んだものに送られるとしています。ドキュメントには自分のマシン上のOllamaサーバーも示され、リリースノートには有料会員向けのブラウザーベースのローカル翻訳が記載されています。"
          }
        ],
        "items": [
          "提供元によるとハイブリッドです：クラウドエンジン、Ollama接続、ProとMax会員向けのLocal Translation。",
          "保守状況：バージョン1.36.8は2026年12月31日にGitHubでリリースされたため、放置プロジェクトの警告は付きません。",
          "ライセンス：クローズドソースです。提供元のGitHubリポジトリにはリリースとIssueがあり、ソースコードは含まれないとしています。",
          "費用：提供元はFreeプランを挙げており、App Storeの掲載ではProが月額9.99ドルまたは年額79.99ドル、Maxが月額34.99ドルまたは年額289.99ドルです。",
          "クラウド部分：提供元のプライバシーポリシーによると、PDFは第三者のMathpixに、テキストは選択したエンジンに送られます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "実機では試していません。本レビューは提供元のページとストア掲載に基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Immersive Translateの入手",
        "content": [
          "**Immersive Translateは、Edge、Chrome、Firefox、Safari用のブラウザー拡張機能、またはiPhone・iPad・Mac用アプリとAndroid用ブラウザーアプリとして入手します。製品はクローズドソースです。** Ollamaの選択肢を使うには、提供元のドキュメントによると別途Ollamaをインストールします。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "Webサイト",
            "リンク": "[immersivetranslate.com](https://immersivetranslate.com)"
          },
          {
            "項目": "ダウンロードページ",
            "リンク": "[immersivetranslate.com/download](https://immersivetranslate.com/download/)"
          },
          {
            "項目": "リリースノート",
            "リンク": "[Change Log](https://immersivetranslate.com/en/docs/CHANGELOG/)"
          },
          {
            "項目": "GitHubリリース",
            "リンク": "[github.com/immersive-translate](https://github.com/immersive-translate/immersive-translate/releases)"
          },
          {
            "項目": "iPhone・iPad・Mac（App Store）",
            "リンク": "[App Store](https://apps.apple.com/app/immersive-translate/id6447957425)"
          },
          {
            "項目": "プランと料金",
            "リンク": "[immersivetranslate.com/pricing](https://immersivetranslate.com/en/pricing/)"
          },
          {
            "項目": "翻訳サービスのドキュメント（Ollama）",
            "リンク": "[ドキュメント](https://immersivetranslate.com/en/docs/services/ai/)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://immersivetranslate.com/en/docs/PRIVACY/)"
          }
        ],
        "note": "確認したバージョン：1.36.8。2026年12月31日にGitHubで公開（2027年1月1日確認）。提供元のChange Logで確認できた最新の項目は1.36.7（2026年12月24日）です。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Immersive Translate"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Immersive Translate": "1.36.8（拡張機能）"
          },
          {
            "項目": "最終更新",
            "Immersive Translate": "2026年12月31日のGitHubリリース"
          },
          {
            "項目": "ライセンス",
            "Immersive Translate": "クローズドソース（提供元のリポジトリ）"
          },
          {
            "項目": "プラットフォーム",
            "Immersive Translate": "Edge、Chrome、Firefox、Safari、iOS・Macアプリ、Android（提供元のページ）"
          },
          {
            "項目": "処理",
            "Immersive Translate": "提供元によるとハイブリッド（「データの行き先」参照）"
          },
          {
            "項目": "自分のデバイス上",
            "Immersive Translate": "Ollama設定とLocal Translation（提供元のドキュメントとノート）"
          },
          {
            "項目": "価格",
            "Immersive Translate": "Freeプランあり、Proは月額9.99ドルから（App Storeの掲載）"
          },
          {
            "項目": "提供元",
            "Immersive Translate": "Funstory.ai Limited（利用規約では香港）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-immersive-translate",
        "title": "Immersive Translateでできること",
        "content": [
          "**提供元によると、Immersive TranslateはWebページで原文と翻訳を並べて表示し、PDF、電子書籍、動画字幕、画像、マンガにも対応します。** 提供元のトップページには、ChatGPT、DeepL、DeepSeek、Geminiを含む20以上の翻訳エンジンを統合しているとあります。",
          "提供元のドキュメントには、Claude、Gemini、Grok、Groq、OpenRouter、Ollama、カスタムインターフェースの選択肢など多くのサービスが挙げられています。2026年12月11日のリリースノートによると、テキスト選択翻訳とAI Writeは、Chat Completions SSEに対応したカスタムAIサービスをサポートします。",
          "このレビューでは翻訳機能と、自分のデバイス上のモデルを使える部分を扱います。アカウント、同期、サブスクリプションの機能は対象外です。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "必要なもの",
        "content": [
          "**Ollamaの選択肢には、提供元のドキュメントによるとOllamaアプリとインストール済みのモデルが必要です。Local Translationは、対応ブラウザーでProとMax会員向けと説明されています。** 読んだページにハードウェア要件の記載はありません。"
        ],
        "columns": [
          "項目",
          "提供元による記載"
        ],
        "rows": [
          {
            "項目": "デスクトップブラウザー",
            "提供元による記載": "Edge、Chrome、Firefox、Safari（ダウンロードページ）"
          },
          {
            "項目": "iPhone・iPad・Mac",
            "提供元による記載": "App Storeアプリ、iOS 15.5以降、macOS 12.0以降"
          },
          {
            "項目": "Android",
            "提供元による記載": "拡張機能内蔵のAndroidブラウザーアプリ（APKまたはGoogle Play）"
          },
          {
            "項目": "Ollamaの選択肢",
            "提供元による記載": "Ollamaアプリとモデル。拡張機能の設定で構成"
          },
          {
            "項目": "モデル用ハードウェア",
            "提供元による記載": "読んだページには記載なし"
          }
        ],
        "note": "ドキュメントの例ではモデル名にllama2が使われ、「Temporary Integration of Other AI Models」という見出しの下にあります。ページには最小メモリやプロセッサーの記載がなく、現実的に使えるかはモデルの大きさとお使いのハードウェア次第です。"
      },
      "localOptions": {
        "id": "local-options",
        "title": "自分のデバイスを使えるもの",
        "content": [
          "**提供元によると、自分のデバイスが関わる方法は3つあります：OpenAIサービスのオプションで接続するOllamaサーバー、ProとMax会員向けのLocal Translation、そして料金ページがオフラインと記載する画像翻訳です。** ドキュメントに書かれたそれ以外はすべて、選んだエンジンにテキストを送ります。"
        ],
        "columns": [
          "選択肢",
          "提供元の説明"
        ],
        "rows": [
          {
            "選択肢": "Ollamaサーバー",
            "提供元の説明": "提供元の[Ollamaページ](https://immersivetranslate.com/en/docs/services/ollama/)（プラグイン1.15.1以降）。ドキュメントにはOpenAIサービスでキー「ollama」、http://localhost:11434/v1/chat/completionsを使う方法もあります"
          },
          {
            "選択肢": "Local Translation",
            "提供元の説明": "リリースノート1.35.2（2026年11月13日）：ProとMax会員が対応ブラウザーでブラウザーベースのローカル翻訳を使える"
          },
          {
            "選択肢": "画像翻訳",
            "提供元の説明": "料金ページは「Offline image translation」を無制限と記載。トップページはローカルの画像翻訳に対応するとしている"
          },
          {
            "選択肢": "自分のAPIキー",
            "提供元の説明": "セキュリティのページ：Proユーザーは自分のAPIキーを設定でき、リクエストは選んだプロバイダーに直接送られる"
          }
        ],
        "items": [
          "**Ollamaの設定。** 提供元によると、Ollamaをインストールし、クロスオリジンアクセスを許可し（MacではOLLAMA_ORIGINS=\"*\" ollama serveを実行、WindowsではOLLAMA_HOSTとOLLAMA_ORIGINSの環境変数を設定）、プラグインの設定にキー、モデル名、アドレスを入力します。",
          "**プラン。** Ollamaのドキュメントのページには必要なプランの記載がなく、セキュリティのページにはProユーザーが自分のAPIキーを設定できるとあります。Ollamaの選択肢に有料プランが必要かどうかは未確認です。",
          "**Local Translation。** リリースノートには対応ブラウザー、モデル、言語、オフライン時の動作が書かれていないため、何の上で動き何を必要とするかは未確認です。",
          "**インターネットなしの場合。**"
        ],
        "note": "Ollama自体がローカルAIにあたるかどうかは[Ollamaレビュー](/ja/power-local-llm/ollama-review)で扱っています。"
      },
      "setup": {
        "id": "setup",
        "title": "Immersive TranslateをOllamaで使う手順",
        "content": [
          "**提供元の[Ollamaページ](https://immersivetranslate.com/en/docs/services/ollama/)に基づく手順です。**"
        ],
        "numberedItems": [
          "ブラウザーのストアから拡張機能を入れます。",
          "Ollamaを入れてモデルを取得します。例は`ollama pull llama3.3`です。",
          "拡張機能からOllamaへの接続を許可します。ページにmacOS、Windows、LinuxのOLLAMA_ORIGINS設定があります。",
          "モデルを起動し、翻訳サービスにOllamaを選びます。APIキーは既定のままで構いません。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**外国語のページを読む。** 翻訳ボタン（既定はAlt+A）で対訳表示します。",
          "**YouTubeを二重字幕で見る。** パネルで対訳字幕をオンにします。",
          "**ページを保存する。** 1.36.7で対訳ページのオフライン保存が追加されました。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**Ollamaがリクエストを拒否する。** 提供元はOLLAMA_ORIGINSを設定して再起動するよう案内しています。",
          "**Ollamaを全開放する。** 「*」はどのサイトも許可します。[OllamaのFAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)には拡張機能だけを許可する方法があります。",
          "**PDFは端末内と思い込む。** プライバシーポリシーではPDFはMathpixに送られます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの行き先",
        "content": [
          "**提供元のプライバシーポリシーによると、翻訳内容は選択した翻訳エンジンにのみ送られ、アップロードしたPDFファイルは暗号化されて、第三者のプロバイダーであるMathpixに処理のため送信されます。**"
        ],
        "items": [
          "提供元のセキュリティのページによると、翻訳が必要な原文のみが翻訳APIに送られ、ユーザーの翻訳ログは保存されません。",
          "同ページによると、翻訳内容は返却直後にメモリから破棄されます。",
          "自分のAPIキーを使う場合、提供元によるとリクエストは選んだサービスプロバイダーに直接送られ、中間での保存はありません。",
          "提供元のプライバシーポリシー（最終更新2026年9月24日）は、管理者としてFunstory.ai Limited（香港）を挙げ、番地は記載していません。利用規約（最終更新2026年8月31日）は香港の法律が適用されるとしています。",
          "提供元によると、レイアウトのロジックと構造の解析はローカルで完了します。翻訳そのものがお使いのデバイス上で動くとは述べていません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "ご自身の責任：ページ、文書、字幕には他人の個人データが含まれることがあり、ChatGPT、DeepL、Geminiなどのエンジンは、送信した内容を各社の規約で処理します。機密性のある内容を送る前に、選んだエンジンごとに確認してください。法的助言ではありません。"
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "プランと料金",
        "content": [
          "**提供元の料金ページによるとFreeプランがあり、米国App Storeの掲載にはアプリ内課金として、Proが月額9.99ドルまたは年額79.99ドル、Maxが月額34.99ドルまたは年額289.99ドルと表示されています。** 価格は2026年12月24日に確認しました。Webサイトの料金ページは訪問者の通貨での価格と期間限定セールを表示するため、最新の金額はそちらで確認してください。"
        ],
        "columns": [
          "プラン",
          "価格（USD、App Storeの掲載）",
          "提供元による内容"
        ],
        "rows": [
          {
            "プラン": "Freeプラン",
            "価格（USD、App Storeの掲載）": "0ドル",
            "提供元による内容": "トークン制限のない一般翻訳モデル。Webページ、PDF、入力ボックス、電子書籍の翻訳は、フェアユースの規則付きで無制限と記載"
          },
          {
            "プラン": "Pro",
            "価格（USD、App Storeの掲載）": "月額9.99ドルまたは年額79.99ドル",
            "提供元による内容": "高度なモデルのトークン月2,000万、PDF Pro、コミック翻訳、AI動画字幕"
          },
          {
            "プラン": "Max",
            "価格（USD、App Storeの掲載）": "月額34.99ドルまたは年額289.99ドル",
            "提供元による内容": "最上位モデルのトークン月200万と高度なモデルのトークン月5,000万、追加機能はProと同じ"
          },
          {
            "プラン": "Ollamaの選択肢",
            "価格（USD、App Storeの掲載）": "個別の価格なし",
            "提供元による内容": "必要なプランはドキュメントのページに記載なし"
          }
        ],
        "note": "料金ページには、年額プランの3日間トライアルと、条件付きの返金期間（月額は24時間、年額は72時間）も記載されています。購入前にその条件をお読みください。提供元はチーム向けプランも挙げていますが、ここでは扱いません。"
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "こんな人に向いています",
        "items": [
          "**外国語のWebページ、PDF、字幕を読む人。** 提供元によると、原文と翻訳を一緒に見たい場合に向きます。",
          "**すでにOllamaを動かしている人。** 文書化された設定で翻訳エンジンとして試したい場合です。",
          "**ほとんどの内容でクラウドエンジンを受け入れる人。** エンジンを自分で選びたい、自分のAPIキーを使いたい場合です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Immersive Translateと他の選択肢",
        "columns": [
          "アプリ",
          "プラットフォーム",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "Immersive Translate",
            "プラットフォーム": "ブラウザー、iOS、Mac、Android",
            "価格／ライセンス": "Freeプランあり、Proは月額9.99ドルから／クローズド",
            "主な違い": "対訳のページ、PDF、字幕。クラウドエンジン、Ollamaの選択肢が文書化"
          },
          {
            "アプリ": "[Argos Translate](/ja/power-local-llm/argos-translate-review)",
            "プラットフォーム": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "ダウンロードする言語パッケージを使うPythonライブラリとコマンドライン"
          },
          {
            "アプリ": "[LibreTranslate](/ja/power-local-llm/libretranslate-review)",
            "プラットフォーム": "セルフホスト、Web",
            "価格／ライセンス": "無料ソフトウェア／AGPL-3.0",
            "主な違い": "自分でホストする翻訳APIとWebインターフェース"
          },
          {
            "アプリ": "[On-Device AI Translator](/ja/power-local-llm/on-device-ai-translator-review)",
            "プラットフォーム": "iPhone",
            "価格／ライセンス": "フリーミアム／クローズド",
            "主な違い": "掲載によるとデバイス上のモデルで翻訳するiPhoneアプリ"
          },
          {
            "アプリ": "[TranslateBooksWithLLMs](/ja/power-local-llm/translate-books-with-llms-review)",
            "プラットフォーム": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "OllamaモデルまたはクラウドLLMによる書籍・文書の翻訳"
          }
        ],
        "note": "これらは役割が異なるため、置き換えというより隣り合う選択肢です。各アプリの現在の価格、ライセンス、対応プラットフォームは、それぞれのページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Immersive Translateは自分のデバイス上で翻訳しますか？",
            "a": "提供元によると、既定ではほとんどそうではなく、テキストは選んだ翻訳エンジンに送られます。ドキュメントには自分のマシン上のOllamaサーバーが、リリースノートにはProとMax会員向けのLocal Translationが記載されています。"
          },
          {
            "q": "Immersive TranslateでOllamaを使うには？",
            "a": "提供元のドキュメントでは、Ollamaをインストールし、クロスオリジンアクセスを許可し、プラグインの設定でOpenAIサービスを選び、キー「ollama」、モデル名、アドレスhttp://localhost:11434/v1/chat/completionsを入力します。例のモデルはllama2で、他のモデルでの結果はここでは検証していません。"
          },
          {
            "q": "Local Translationとは何ですか？",
            "a": "提供元のバージョン1.35.2（2026年11月13日）のリリースノートによると、Local TranslationによりProとMax会員は対応ブラウザーでブラウザーベースのローカル翻訳を使えます。"
          },
          {
            "q": "PDFはどこに送られますか？",
            "a": "提供元のプライバシーポリシーによると、アップロードしたPDFファイルは暗号化され、処理のため第三者のプロバイダーであるMathpixに送られます。機密文書をアップロードする前にそのポリシーをお読みください。法的助言ではありません。"
          },
          {
            "q": "Immersive Translateは翻訳内容を保存しますか？",
            "a": "提供元のセキュリティのページによると、ユーザーの翻訳ログは保存されず、翻訳内容は返却後にメモリから破棄されます。選んだエンジンには独自の規約があります。"
          },
          {
            "q": "料金はいくらですか？",
            "a": "提供元はFreeプランを挙げています。米国App Storeの掲載では、Proが月額9.99ドルまたは年額79.99ドル、Maxが月額34.99ドルまたは年額289.99ドルで、2026年12月24日に確認しました。Webサイトはお使いの通貨で価格を表示するため、そちらで確認してください。"
          },
          {
            "q": "Immersive TranslateはローカルAIですか？",
            "a": "AIモデルではありません。提供元によると、選んだエンジンにテキストを送り、Ollama設定が文書化され、有料会員向けにLocal Translationの選択肢があります。そのためハイブリッドです。"
          },
          {
            "q": "Immersive Translateはオープンソースですか？",
            "a": "いいえ。提供元のGitHubリポジトリにはリリースとIssueがあり、ソースコードは含まれないとしています。以前のオープンソースプロジェクトは2023年1月17日にアーカイブされました。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "Immersive Translateは、外国語のページ、PDF、字幕を読み、対訳表示を求め、クラウドエンジンを自分で選ぶことに抵抗がない人に向いています。すでにOllamaを動かしている人には、文書化された接続方法もあります。",
          "留意点：テキストは選んだエンジン（ChatGPT、DeepL、Geminiなどのクラウドサービスを含む）に送られ、PDFは第三者のプロバイダーに送られます。Local Translationはリリースノートの一行で説明されているだけで、Ollamaに必要なプランも不明です。製品はクローズドソースです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Immersive Translateのトップページ](https://immersivetranslate.com) — 機能、エンジン、画像翻訳。",
          "[翻訳サービスのドキュメント](https://immersivetranslate.com/en/docs/services/ai/) — Ollamaの設定。",
          "[Change Log](https://immersivetranslate.com/en/docs/CHANGELOG/) — バージョン1.35.2、1.36.4、1.36.5、1.36.7。",
          "[プライバシーポリシー](https://immersivetranslate.com/en/docs/PRIVACY/)と[利用規約](https://immersivetranslate.com/docs/TERMS/) — 管理者、PDFの処理、準拠法。",
          "[セキュリティとコンプライアンス](https://immersivetranslate.com/en/security/) — ログ、自分のAPIキー、ローカルのレイアウト解析。",
          "[料金](https://immersivetranslate.com/en/pricing/) — プラン、オフライン画像翻訳、トライアルと返金。",
          "[App Storeの掲載](https://apps.apple.com/app/immersive-translate/id6447957425) — アプリ内課金の価格とシステム要件。",
          "[GitHubリリース](https://github.com/immersive-translate/immersive-translate/releases) — 2026年12月31日のバージョン1.36.8と、リポジトリにソースコードが含まれないという記載。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — 提供元のドキュメントが接続するランタイム。",
          "[Argos Translateレビュー](/ja/power-local-llm/argos-translate-review) — オープンソースの翻訳ライブラリ。",
          "[LibreTranslateレビュー](/ja/power-local-llm/libretranslate-review) — 自分でホストする翻訳API。",
          "[On-Device AI Translatorレビュー](/ja/power-local-llm/on-device-ai-translator-review) — デバイス上のモデルを使うiPhone用翻訳アプリ。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/immersive-translate-review-hero-pt.webp",
    "title": "Análise do Immersive Translate: traduzir com Ollama",
    "seoTitle": "Análise do Immersive Translate: traduzir com Ollama",
    "intro": "O Immersive Translate é uma extensão de tradução, com aplicativos, que mostra páginas da web, PDFs, legendas e imagens em versão bilíngue. Segundo o fabricante, ele envia o texto ao mecanismo de tradução que você escolher, como ChatGPT, DeepL, DeepSeek ou Gemini, enquanto a documentação descreve a conexão com um servidor Ollama na sua própria máquina e uma opção chamada Local Translation para membros pagantes.",
    "metaDescription": "O Immersive Translate mostra páginas, PDFs e legendas em dois idiomas. Escolha um motor na nuvem ou conecte o Ollama no seu PC.",
    "twitterDescription": "Immersive Translate: páginas, PDFs e legendas bilíngues com o motor que você escolher, inclusive Ollama.",
    "audience": "Pessoas que leem páginas, PDFs ou legendas em outros idiomas e querem saber, antes de instalar, quais partes do Immersive Translate usam, segundo o fabricante, um motor na nuvem, quais podem usar um modelo no próprio dispositivo e quanto custam os planos.",
    "readTime": "9 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Immersive Translate",
    "targetKeywords": [
      "análise immersive translate",
      "immersive translate ollama",
      "immersive translate local translation",
      "immersive translate privacidade",
      "immersive translate preço",
      "immersive translate serviço de ia próprio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Immersive Translate mostra o original e a tradução lado a lado em páginas, PDFs e legendas, com o motor que você escolher, inclusive o Ollama na sua máquina.** Segundo o fabricante, na nuvem há opções como ChatGPT, DeepL, DeepSeek e Gemini; é uma extensão de código fechado, versão 1.36.8 do GitHub de 31 de dezembro de 2026.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Immersive Translate consegue traduzir sem enviar o texto a um serviço na nuvem?",
        "answer": "Segundo o fabricante, de duas formas documentadas: a documentação mostra como apontar a extensão para um servidor Ollama na sua própria máquina, e as notas de versão dizem que o Local Translation permite que membros Pro e Max usem tradução local baseada no navegador, em navegadores compatíveis. Por padrão, diz o fabricante, o texto vai ao mecanismo de tradução que você selecionar.",
        "bullets": [
          "A documentação do fabricante descreve a configuração do Ollama com a opção de serviço OpenAI, a chave \"ollama\" e o endereço http://localhost:11434/v1/chat/completions.",
          "A nota da versão 1.35.2 (13 de novembro de 2026) não cita navegadores, modelos nem idiomas para o Local Translation; confira antes de depender dele.",
          "O fabricante diz que arquivos PDF enviados são criptografados e transmitidos à Mathpix, um provedor terceirizado, para processamento.",
          "O que um mecanismo faz com o texto que você envia é você quem deve verificar; isto não é aconselhamento jurídico."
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
        "label": "Obter o Immersive Translate",
        "anchor": "get-it"
      },
      {
        "label": "Resumo rápido",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o Immersive Translate faz",
        "anchor": "what-is-immersive-translate"
      },
      {
        "label": "O que você precisa",
        "anchor": "requirements"
      },
      {
        "label": "O que pode usar o seu dispositivo",
        "anchor": "local-options"
      },
      {
        "label": "Como usar o Immersive Translate com Ollama",
        "anchor": "setup"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Para onde vão os seus dados",
        "anchor": "privacy"
      },
      {
        "label": "Planos e preços",
        "anchor": "pricing"
      },
      {
        "label": "Para quem serve",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativas",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Immersive Translate é uma extensão de tradução bilíngue, com aplicativos, que segundo o fabricante envia o texto ao mecanismo que você escolher, com uma configuração do Ollama documentada e uma opção Local Translation para membros Pro e Max."
          },
          {
            "type": "plain-terms",
            "text": "O fabricante cita mecanismos como ChatGPT, DeepL, DeepSeek e Gemini e diz que o texto vai ao que você selecionar; a documentação também mostra um servidor Ollama na sua própria máquina, e as notas de versão mencionam tradução local baseada no navegador para membros pagantes."
          }
        ],
        "items": [
          "Híbrido, segundo o fabricante: mecanismos na nuvem, conexão com o Ollama e opção Local Translation para membros Pro e Max.",
          "Manutenção: a versão 1.36.8 foi lançada no GitHub em 31 de dezembro de 2026, portanto não vale o aviso de projeto parado.",
          "Licença: código fechado; o repositório do fabricante no GitHub contém versões e issues e diz que não contém o código-fonte.",
          "Custo: o fabricante lista um plano Free, e a página da App Store mostra o Pro a US$ 9,99 por mês ou US$ 79,99 por ano e o Max a US$ 34,99 por mês ou US$ 289,99 por ano.",
          "Partes na nuvem: a política de privacidade do fabricante diz que os PDFs vão para o provedor terceirizado Mathpix e o texto para o mecanismo que você selecionar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Não testado na prática: esta análise se baseia nas páginas e na página de loja do fabricante."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Immersive Translate",
        "content": [
          "**O Immersive Translate é instalado como extensão de navegador para Edge, Chrome, Firefox e Safari, ou por meio de um aplicativo para iPhone, iPad e Mac e de um aplicativo de navegador para Android; o produto é de código fechado.** Para a opção do Ollama, você instala também o Ollama, segundo a documentação do fabricante."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[immersivetranslate.com](https://immersivetranslate.com)"
          },
          {
            "Item": "Página de download",
            "Link": "[immersivetranslate.com/download](https://immersivetranslate.com/download/)"
          },
          {
            "Item": "Notas de versão",
            "Link": "[Change Log](https://immersivetranslate.com/en/docs/CHANGELOG/)"
          },
          {
            "Item": "Versões no GitHub",
            "Link": "[github.com/immersive-translate](https://github.com/immersive-translate/immersive-translate/releases)"
          },
          {
            "Item": "iPhone, iPad, Mac (App Store)",
            "Link": "[App Store](https://apps.apple.com/app/immersive-translate/id6447957425)"
          },
          {
            "Item": "Planos e preços",
            "Link": "[immersivetranslate.com/pricing](https://immersivetranslate.com/en/pricing/)"
          },
          {
            "Item": "Documentação dos serviços de tradução (Ollama)",
            "Link": "[documentação](https://immersivetranslate.com/en/docs/services/ai/)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[política de privacidade](https://immersivetranslate.com/en/docs/PRIVACY/)"
          }
        ],
        "note": "Versão analisada: 1.36.8, lançada no GitHub em 31 de dezembro de 2026 (lida em 1º de janeiro de 2027). A entrada mais recente lida no Change Log do fabricante era a 1.36.7 (24 de dezembro de 2026)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Resumo rápido",
        "columns": [
          "Atributo",
          "Immersive Translate"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Immersive Translate": "1.36.8 (extensão)"
          },
          {
            "Atributo": "Última atualização",
            "Immersive Translate": "Versão do GitHub de 31 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Immersive Translate": "Código fechado (repositório do fabricante)"
          },
          {
            "Atributo": "Plataformas",
            "Immersive Translate": "Edge, Chrome, Firefox, Safari; app para iOS e Mac; Android (páginas do fabricante)"
          },
          {
            "Atributo": "Processamento",
            "Immersive Translate": "Híbrido, segundo o fabricante (veja Para onde vão os seus dados)"
          },
          {
            "Atributo": "No seu próprio dispositivo",
            "Immersive Translate": "Configuração do Ollama e Local Translation (documentação e notas do fabricante)"
          },
          {
            "Atributo": "Preço",
            "Immersive Translate": "Plano Free; Pro a partir de US$ 9,99/mês (página da App Store)"
          },
          {
            "Atributo": "Fabricante",
            "Immersive Translate": "Funstory.ai Limited (Hong Kong, segundo os termos)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-immersive-translate",
        "title": "O que o Immersive Translate faz",
        "content": [
          "**Segundo o fabricante, o Immersive Translate mostra o texto original e a tradução lado a lado em páginas da web, e também trata PDFs, e-books, legendas de vídeo, imagens e mangá.** A página inicial do fabricante diz que ele integra mais de 20 mecanismos de tradução, entre eles ChatGPT, DeepL, DeepSeek e Gemini.",
          "A documentação do fabricante lista muitos serviços, entre eles Claude, Gemini, Grok, Groq, OpenRouter, Ollama e uma opção de interface personalizada. Uma nota de versão de 11 de dezembro de 2026 diz que a tradução de texto selecionado e o AI Write aceitam serviços de IA personalizados compatíveis com Chat Completions SSE.",
          "Esta análise cobre as funções de tradução e quais partes podem usar um modelo no seu próprio dispositivo. Funções de conta, sincronização e assinatura ficam fora do escopo."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "O que você precisa",
        "content": [
          "**A opção do Ollama exige o aplicativo Ollama e um modelo instalado, segundo a documentação do fabricante; o Local Translation é descrito para membros Pro e Max em navegadores compatíveis.** As páginas lidas não indicam requisitos de hardware."
        ],
        "columns": [
          "Item",
          "Segundo o fabricante"
        ],
        "rows": [
          {
            "Item": "Navegadores de desktop",
            "Segundo o fabricante": "Edge, Chrome, Firefox, Safari (página de download)"
          },
          {
            "Item": "iPhone, iPad, Mac",
            "Segundo o fabricante": "App da App Store, iOS 15.5 ou posterior, macOS 12.0 ou posterior"
          },
          {
            "Item": "Android",
            "Segundo o fabricante": "App de navegador para Android (APK ou Google Play) com a extensão já incluída"
          },
          {
            "Item": "Opção do Ollama",
            "Segundo o fabricante": "Aplicativo Ollama mais um modelo; configurada nas definições da extensão"
          },
          {
            "Item": "Hardware para modelos",
            "Segundo o fabricante": "Não informado nas páginas lidas"
          }
        ],
        "note": "O exemplo da documentação usa o nome de modelo llama2 e aparece sob o título \"Temporary Integration of Other AI Models\". As páginas não informam memória nem processador mínimos, então o tamanho do modelo e o seu hardware definem o que é viável."
      },
      "localOptions": {
        "id": "local-options",
        "title": "O que pode usar o seu dispositivo",
        "content": [
          "**Segundo o fabricante, o seu próprio dispositivo pode entrar de três formas: um servidor Ollama conectado pela opção de serviço OpenAI, uma opção Local Translation para membros Pro e Max e uma tradução de imagens que a página de preços lista como offline.** Todo o resto descrito na documentação envia o texto ao mecanismo que você escolher."
        ],
        "columns": [
          "Opção",
          "O que o fabricante diz"
        ],
        "rows": [
          {
            "Opção": "Servidor Ollama",
            "O que o fabricante diz": "[Página do Ollama](https://immersivetranslate.com/en/docs/services/ollama/) do fabricante (desde o plugin 1.15.1); a documentação mostra também o serviço OpenAI com a chave \"ollama\" e http://localhost:11434/v1/chat/completions"
          },
          {
            "Opção": "Local Translation",
            "O que o fabricante diz": "Nota de versão 1.35.2 (13 de novembro de 2026): permite que membros Pro e Max usem tradução local baseada no navegador em navegadores compatíveis"
          },
          {
            "Opção": "Tradução de imagens",
            "O que o fabricante diz": "A página de preços lista \"Offline image translation\" como ilimitada; a página inicial diz que ele aceita tradução local de imagens"
          },
          {
            "Opção": "Chave de API própria",
            "O que o fabricante diz": "Página de segurança: usuários Pro podem configurar a própria chave de API; as solicitações vão direto ao provedor escolhido"
          }
        ],
        "items": [
          "**Configuração do Ollama.** O fabricante diz para instalar o Ollama, permitir acesso entre origens (no Mac, executar OLLAMA_ORIGINS=\"*\" ollama serve; no Windows, definir as variáveis de ambiente OLLAMA_HOST e OLLAMA_ORIGINS) e então informar chave, nome do modelo e endereço nas configurações do plugin.",
          "**Plano.** A página de documentação do Ollama não indica nenhum plano exigido; a página de segurança diz que usuários Pro podem configurar a própria chave de API. Se a opção do Ollama exige um plano pago, não está confirmado.",
          "**Local Translation.** A nota de versão não cita navegadores, modelos, idiomas nem comportamento offline, então o que ela usa e o que exige não está confirmado.",
          "As páginas lidas não dizem quais funções funcionam sem conexão."
        ],
        "note": "O fabricante não diz quais modelos traduzem bem pelo Ollama. Se o próprio Ollama conta como IA local é tratado na [análise do Ollama](/pt/power-local-llm/ollama-review)."
      },
      "setup": {
        "id": "setup",
        "title": "Como usar o Immersive Translate com Ollama",
        "content": [
          "**Passos conforme a [página do Ollama](https://immersivetranslate.com/en/docs/services/ollama/) do fabricante.**"
        ],
        "numberedItems": [
          "Instale a extensão pela loja do seu navegador.",
          "Instale o Ollama e baixe um modelo; a página usa `ollama pull llama3.3` como exemplo.",
          "Permita que a extensão alcance o Ollama; a página traz ajustes OLLAMA_ORIGINS para macOS, Windows e Linux.",
          "Inicie o modelo e escolha o Ollama como serviço de tradução; a chave de API padrão basta."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Ler uma página estrangeira.** Clique em traduzir (atalho padrão Alt+A) e veja os dois idiomas.",
          "**YouTube com duas linhas de legenda.** Ative as legendas bilíngues no painel.",
          "**Guardar uma página.** A versão 1.36.7 acrescenta salvar páginas bilíngues para ler offline."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**O Ollama bloqueia a requisição.** A página do fabricante pede para definir OLLAMA_ORIGINS e reiniciar o Ollama.",
          "**Abrir o Ollama para tudo.** Uma origem \"*\" libera qualquer site; o [FAQ do Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) mostra como liberar só extensões.",
          "**Achar que os PDFs ficam no PC.** A política de privacidade diz que eles vão para a Mathpix."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Para onde vão os seus dados",
        "content": [
          "**Segundo a política de privacidade do fabricante, o seu conteúdo de tradução é enviado apenas ao mecanismo de tradução que você selecionar, e os arquivos PDF enviados são criptografados e transmitidos a um provedor terceirizado, a Mathpix, para processamento.**"
        ],
        "items": [
          "A página de segurança do fabricante diz que apenas o texto original a ser traduzido é enviado à API de tradução e que ele não armazena registros de tradução dos usuários.",
          "A mesma página diz que o conteúdo traduzido é destruído da memória imediatamente após ser devolvido.",
          "Com a sua própria chave de API, o fabricante diz que as solicitações vão direto ao provedor de serviço escolhido, sem armazenamento intermediário.",
          "A política de privacidade do fabricante (atualizada pela última vez em 24 de setembro de 2026) nomeia a Funstory.ai Limited (Hong Kong) como controladora e não informa endereço postal; os termos (atualizados em 31 de agosto de 2026) dizem que vale a lei de Hong Kong.",
          "O fabricante diz que a lógica de layout e a análise de estrutura são concluídas localmente; ele não diz que a tradução em si roda no seu dispositivo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sua responsabilidade: páginas, documentos e legendas podem conter dados pessoais de outras pessoas, e mecanismos como ChatGPT, DeepL ou Gemini processam o que você envia segundo termos próprios. Verifique cada mecanismo escolhido antes de enviar material confidencial. Isto não é aconselhamento jurídico."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Planos e preços",
        "content": [
          "**Segundo a página de preços do fabricante, existe um plano Free, e a página da App Store dos EUA mostra compras dentro do app para o Pro a US$ 9,99 por mês ou US$ 79,99 por ano e para o Max a US$ 34,99 por mês ou US$ 289,99 por ano.** Os preços foram lidos em 24 de dezembro de 2026; a página de preços do site mostra valores na moeda do visitante e uma promoção por tempo limitado, então confirme lá os números atuais."
        ],
        "columns": [
          "Plano",
          "Preço (USD, página da App Store)",
          "Inclui, segundo o fabricante"
        ],
        "rows": [
          {
            "Plano": "Plano Free",
            "Preço (USD, página da App Store)": "US$ 0",
            "Inclui, segundo o fabricante": "Modelo de tradução geral sem limite de tokens; tradução de páginas da web, PDFs, caixas de entrada e e-books listada como ilimitada, com regras de uso justo"
          },
          {
            "Plano": "Pro",
            "Preço (USD, página da App Store)": "US$ 9,99/mês ou US$ 79,99/ano",
            "Inclui, segundo o fabricante": "20 milhões de tokens de modelos avançados por mês, PDF Pro, tradução de quadrinhos, legendas de vídeo com IA"
          },
          {
            "Plano": "Max",
            "Preço (USD, página da App Store)": "US$ 34,99/mês ou US$ 289,99/ano",
            "Inclui, segundo o fabricante": "2 milhões de tokens de modelos de ponta e 50 milhões de tokens de modelos avançados por mês, mesmos complementos"
          },
          {
            "Plano": "Opção do Ollama",
            "Preço (USD, página da App Store)": "Sem preço separado",
            "Inclui, segundo o fabricante": "Plano exigido não informado na página de documentação"
          }
        ],
        "note": "A página de preços menciona ainda um teste de 3 dias nos planos anuais e prazos de reembolso de 24 horas (mensal) e 72 horas (anual) sob condições; leia essas condições antes de comprar. O fabricante também lista planos para equipes, que não são tratados aqui."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Quem lê páginas da web, PDFs e legendas em outros idiomas** e quer ver o original e a tradução juntos, segundo o fabricante.",
          "**Quem já usa o Ollama** e quer experimentá-lo como mecanismo de tradução pela configuração documentada.",
          "**Quem aceita mecanismos na nuvem para a maior parte do conteúdo** e quer escolher o mecanismo, inclusive com a própria chave de API."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Immersive Translate versus alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "Immersive Translate",
            "Plataformas": "Navegadores, iOS, Mac, Android",
            "Preço / licença": "Plano Free; Pro a partir de US$ 9,99/mês / fechada",
            "Diferença principal": "Páginas, PDFs e legendas bilíngues; mecanismos na nuvem, opção do Ollama documentada"
          },
          {
            "App": "[Argos Translate](/pt/power-local-llm/argos-translate-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Biblioteca Python e linha de comando com pacotes de idioma para baixar"
          },
          {
            "App": "[LibreTranslate](/pt/power-local-llm/libretranslate-review)",
            "Plataformas": "Auto-hospedado, web",
            "Preço / licença": "Software gratuito / AGPL-3.0",
            "Diferença principal": "API de tradução e interface web que você hospeda"
          },
          {
            "App": "[On-Device AI Translator](/pt/power-local-llm/on-device-ai-translator-review)",
            "Plataformas": "iPhone",
            "Preço / licença": "Freemium / fechada",
            "Diferença principal": "App para iPhone que, segundo a página, traduz com modelos no dispositivo"
          },
          {
            "App": "[TranslateBooksWithLLMs](/pt/power-local-llm/translate-books-with-llms-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Diferença principal": "Tradução de livros e documentos com um modelo do Ollama ou LLMs na nuvem"
          }
        ],
        "note": "Essas ferramentas fazem trabalhos diferentes, então são vizinhas, não substitutas diretas. Confirme preço, licença e plataformas atuais de cada uma na própria página."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Immersive Translate traduz no meu dispositivo?",
            "a": "Segundo o fabricante, por padrão em geral não: o texto vai ao mecanismo de tradução que você selecionar. A documentação descreve um servidor Ollama na sua própria máquina, e as notas de versão mencionam o Local Translation para membros Pro e Max."
          },
          {
            "q": "Como uso o Ollama com o Immersive Translate?",
            "a": "A documentação do fabricante diz para instalar o Ollama, permitir acesso entre origens, escolher o serviço OpenAI nas configurações do plugin e informar a chave \"ollama\", um nome de modelo e o endereço http://localhost:11434/v1/chat/completions. O modelo do exemplo é llama2; resultados com outros modelos não foram testados aqui."
          },
          {
            "q": "O que é o Local Translation?",
            "a": "A nota da versão 1.35.2 (13 de novembro de 2026) do fabricante diz que o Local Translation permite que membros Pro e Max usem tradução local baseada no navegador em navegadores compatíveis. A linha não cita navegadores, modelos nem idiomas."
          },
          {
            "q": "Para onde vão os meus PDFs?",
            "a": "A política de privacidade do fabricante diz que os arquivos PDF enviados são criptografados e transmitidos ao provedor terceirizado Mathpix para processamento. Leia essa política antes de enviar documentos confidenciais; isto não é aconselhamento jurídico."
          },
          {
            "q": "O Immersive Translate guarda as minhas traduções?",
            "a": "A página de segurança do fabricante diz que ele não armazena registros de tradução dos usuários e que o conteúdo traduzido é destruído da memória após ser devolvido. O mecanismo escolhido tem termos próprios."
          },
          {
            "q": "Quanto custa?",
            "a": "O fabricante lista um plano Free. A página da App Store dos EUA mostra o Pro a US$ 9,99 por mês ou US$ 79,99 por ano e o Max a US$ 34,99 por mês ou US$ 289,99 por ano, lidos em 24 de dezembro de 2026; o site mostra preços na sua moeda, então confirme lá."
          },
          {
            "q": "O Immersive Translate é IA local?",
            "a": "Não é um modelo de IA. Segundo o fabricante, ele envia o texto aos mecanismos que você escolher, com uma configuração do Ollama documentada e uma opção Local Translation para membros pagantes. Por isso ele é híbrido."
          },
          {
            "q": "O Immersive Translate é de código aberto?",
            "a": "Não. O repositório do fabricante no GitHub contém versões e issues e diz que não contém o código-fonte; um projeto de código aberto mais antigo foi arquivado em 17 de janeiro de 2023."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Immersive Translate serve a quem lê páginas, PDFs e legendas em outros idiomas, quer uma visão bilíngue e aceita escolher o próprio mecanismo na nuvem, com uma conexão documentada com o Ollama para quem já o usa.",
          "Vale saber: o texto vai ao mecanismo que você escolher, inclusive serviços na nuvem como ChatGPT, DeepL ou Gemini, os PDFs vão a um provedor terceirizado, o Local Translation aparece numa única linha das notas de versão, o plano exigido para o Ollama não está claro e o produto é de código fechado."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página inicial do Immersive Translate](https://immersivetranslate.com) — funções, mecanismos, tradução de imagens.",
          "[Documentação dos serviços de tradução](https://immersivetranslate.com/en/docs/services/ai/) — a configuração do Ollama.",
          "[Change Log](https://immersivetranslate.com/en/docs/CHANGELOG/) — versões 1.35.2, 1.36.4, 1.36.5 e 1.36.7.",
          "[Política de privacidade](https://immersivetranslate.com/en/docs/PRIVACY/) e [termos](https://immersivetranslate.com/docs/TERMS/) — controlador, processamento de PDFs, lei aplicável.",
          "[Segurança e conformidade](https://immersivetranslate.com/en/security/) — registros, chaves de API próprias, análise de layout local.",
          "[Preços](https://immersivetranslate.com/en/pricing/) — planos, tradução de imagens offline, teste e reembolsos.",
          "[Página da App Store](https://apps.apple.com/app/immersive-translate/id6447957425) — preços das compras dentro do app e requisitos do sistema.",
          "[Versões no GitHub](https://github.com/immersive-translate/immersive-translate/releases) — versão 1.36.8 de 31 de dezembro de 2026 e a afirmação de que o repositório não contém código-fonte."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — o ambiente de execução ao qual a documentação do fabricante se conecta.",
          "[Análise do Argos Translate](/pt/power-local-llm/argos-translate-review) — uma biblioteca de tradução de código aberto.",
          "[Análise do LibreTranslate](/pt/power-local-llm/libretranslate-review) — uma API de tradução que você hospeda.",
          "[Análise do On-Device AI Translator](/pt/power-local-llm/on-device-ai-translator-review) — um tradutor para iPhone com modelos no dispositivo.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/immersive-translate-review-hero-ar.webp",
    "title": "مراجعة Immersive Translate: ترجمة مع Ollama",
    "seoTitle": "مراجعة Immersive Translate: ترجمة مع Ollama",
    "intro": "Immersive Translate إضافة ترجمة مع تطبيقات تعرض صفحات الويب وملفات PDF والترجمات النصية للفيديو والصور بنسخة ثنائية اللغة. بحسب الشركة المطوّرة، يرسل النص إلى محرك الترجمة الذي تختاره، مثل ChatGPT أو DeepL أو DeepSeek أو Gemini، بينما تصف وثائقه ربط خادم Ollama على جهازك وخيارًا اسمه Local Translation للأعضاء المدفوعين.",
    "metaDescription": "يعرض Immersive Translate صفحات الويب وPDF والترجمات بلغتين. اختر محركًا سحابيًا أو اربط Ollama على جهازك.",
    "twitterDescription": "Immersive Translate: ترجمة ثنائية اللغة بالمحرك الذي تختاره، ومنه Ollama.",
    "audience": "من يقرؤون صفحات أو ملفات PDF أو ترجمات نصية بلغات أجنبية ويريدون أن يعرفوا قبل التثبيت أي أجزاء من Immersive Translate تستخدم بحسب الشركة محركًا سحابيًا، وأيها يمكن أن يستخدم نموذجًا على جهازهم، وكم تكلّف الخطط.",
    "readTime": "9 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Immersive Translate",
    "targetKeywords": [
      "مراجعة immersive translate",
      "immersive translate ollama",
      "immersive translate local translation",
      "immersive translate الخصوصية",
      "immersive translate السعر",
      "immersive translate خدمة ذكاء اصطناعي مخصصة"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**‏يعرض Immersive Translate النص الأصلي وترجمته جنبًا إلى جنب في صفحات الويب وملفات PDF والترجمات، بمحرك تختاره، ومنه Ollama على جهازك.** وبحسب الشركة تشمل الخيارات السحابية ChatGPT وDeepL وDeepSeek وGemini؛ والإضافة مغلقة المصدر، وإصدار GitHub رقم 1.36.8 بتاريخ 31 ديسمبر 2026.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع Immersive Translate الترجمة دون إرسال النص إلى خدمة سحابية؟",
        "answer": "بحسب الشركة، بطريقتين موثّقتين: تُظهر الوثائق كيف توجّه الإضافة إلى خادم Ollama على جهازك، وتقول ملاحظات الإصدار إن Local Translation تتيح لأعضاء Pro وMax استخدام ترجمة محلية قائمة على المتصفح في المتصفحات المدعومة. وبحسب الشركة، يذهب النص افتراضيًا إلى محرك الترجمة الذي تحدده.",
        "bullets": [
          "تصف وثائق الشركة إعداد Ollama بخيار خدمة OpenAI والمفتاح \"ollama\" والعنوان http://localhost:11434/v1/chat/completions.",
          "لا تذكر ملاحظة الإصدار 1.35.2 (13 نوفمبر 2026) متصفحات أو نماذج أو لغات لـ Local Translation؛ تحقّق قبل الاعتماد عليها.",
          "تقول الشركة إن ملفات PDF المرفوعة تُشفَّر وتُرسل إلى Mathpix، وهو مزوّد خارجي، للمعالجة.",
          "ما يفعله المحرك بالنص الذي ترسله عليك أنت التحقق منه؛ وهذا ليس استشارة قانونية."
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
        "label": "الحصول على Immersive Translate",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل Immersive Translate",
        "anchor": "what-is-immersive-translate"
      },
      {
        "label": "ما الذي تحتاجه",
        "anchor": "requirements"
      },
      {
        "label": "ما الذي يمكنه استخدام جهازك",
        "anchor": "local-options"
      },
      {
        "label": "خطوات استخدام Immersive Translate مع Ollama",
        "anchor": "setup"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "أين تذهب بياناتك",
        "anchor": "privacy"
      },
      {
        "label": "الخطط والأسعار",
        "anchor": "pricing"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "البدائل",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Immersive Translate إضافة ترجمة ثنائية اللغة مع تطبيقات، ترسل بحسب الشركة المطوّرة النص إلى المحرك الذي تختاره، مع إعداد Ollama موثّق وخيار Local Translation لأعضاء Pro وMax."
          },
          {
            "type": "plain-terms",
            "text": "تذكر الشركة محركات مثل ChatGPT وDeepL وDeepSeek وGemini وتقول إن النص يذهب إلى المحرك الذي تحدده؛ كما تُظهر وثائقها خادم Ollama على جهازك، وتذكر ملاحظات الإصدار ترجمة محلية قائمة على المتصفح للأعضاء المدفوعين."
          }
        ],
        "items": [
          "هجين بحسب الشركة: محركات سحابية، واتصال Ollama، وخيار Local Translation لأعضاء Pro وMax.",
          "الصيانة: صدر الإصدار 1.36.8 على GitHub في 31 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.",
          "الترخيص: مغلق المصدر؛ يضم مستودع GitHub الخاص بالشركة الإصدارات والمشكلات، وتقول إنه لا يحتوي الشيفرة المصدرية.",
          "التكلفة: تذكر الشركة خطة Free، وتعرض صفحة App Store خطة Pro بسعر 9.99 دولارًا شهريًا أو 79.99 دولارًا سنويًا وخطة Max بسعر 34.99 دولارًا شهريًا أو 289.99 دولارًا سنويًا.",
          "الأجزاء السحابية: تقول سياسة الخصوصية لدى الشركة إن ملفات PDF تذهب إلى المزوّد الخارجي Mathpix وإن النص يذهب إلى المحرك الذي تحدده."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم نختبره عمليًا: تستند هذه المراجعة إلى صفحات الشركة وصفحتها في المتجر."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Immersive Translate",
        "content": [
          "**يُثبَّت Immersive Translate إضافةً لمتصفحات Edge وChrome وFirefox وSafari، أو عبر تطبيق لأجهزة iPhone وiPad وMac وتطبيق متصفح لنظام Android؛ والمنتج مغلق المصدر.** وللخيار المتعلق بـ Ollama تثبّت Ollama أيضًا، بحسب وثائق الشركة."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[immersivetranslate.com](https://immersivetranslate.com)"
          },
          {
            "العنصر": "صفحة التنزيل",
            "الرابط": "[immersivetranslate.com/download](https://immersivetranslate.com/download/)"
          },
          {
            "العنصر": "ملاحظات الإصدار",
            "الرابط": "[Change Log](https://immersivetranslate.com/en/docs/CHANGELOG/)"
          },
          {
            "العنصر": "إصدارات GitHub",
            "الرابط": "[github.com/immersive-translate](https://github.com/immersive-translate/immersive-translate/releases)"
          },
          {
            "العنصر": "iPhone وiPad وMac (App Store)",
            "الرابط": "[App Store](https://apps.apple.com/app/immersive-translate/id6447957425)"
          },
          {
            "العنصر": "الخطط والأسعار",
            "الرابط": "[immersivetranslate.com/pricing](https://immersivetranslate.com/en/pricing/)"
          },
          {
            "العنصر": "وثائق خدمات الترجمة (Ollama)",
            "الرابط": "[الوثائق](https://immersivetranslate.com/en/docs/services/ai/)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://immersivetranslate.com/en/docs/PRIVACY/)"
          }
        ],
        "note": "الإصدار الذي روجع: 1.36.8، صدر على GitHub في 31 ديسمبر 2026 (قُرئ في 1 يناير 2027). وأحدث بند قُرئ في سجل التغييرات لدى الشركة هو 1.36.7 (24 ديسمبر 2026)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "السمة",
          "Immersive Translate"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "Immersive Translate": "1.36.8 (الإضافة)"
          },
          {
            "السمة": "آخر تحديث",
            "Immersive Translate": "إصدار GitHub بتاريخ 31 ديسمبر 2026"
          },
          {
            "السمة": "الترخيص",
            "Immersive Translate": "مغلق المصدر (مستودع الشركة)"
          },
          {
            "السمة": "المنصات",
            "Immersive Translate": "Edge وChrome وFirefox وSafari؛ تطبيق iOS وMac؛ Android (صفحات الشركة)"
          },
          {
            "السمة": "المعالجة",
            "Immersive Translate": "هجين بحسب الشركة (انظر أين تذهب بياناتك)"
          },
          {
            "السمة": "على جهازك",
            "Immersive Translate": "إعداد Ollama وLocal Translation (وثائق الشركة وملاحظاتها)"
          },
          {
            "السمة": "السعر",
            "Immersive Translate": "خطة Free؛ وPro بدءًا من 9.99 دولارًا شهريًا (صفحة App Store)"
          },
          {
            "السمة": "الشركة",
            "Immersive Translate": "Funstory.ai Limited (هونغ كونغ بحسب الشروط)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-immersive-translate",
        "title": "ماذا يفعل Immersive Translate",
        "content": [
          "**بحسب الشركة المطوّرة، يعرض Immersive Translate النص الأصلي والترجمة جنبًا إلى جنب على صفحات الويب، ويتعامل أيضًا مع ملفات PDF والكتب الإلكترونية وترجمات الفيديو النصية والصور والمانغا.** وتقول صفحة الشركة الرئيسية إنه يدمج أكثر من 20 محرك ترجمة، منها ChatGPT وDeepL وDeepSeek وGemini.",
          "تسرد وثائق الشركة خدمات كثيرة، منها Claude وGemini وGrok وGroq وOpenRouter وOllama وخيار واجهة مخصصة. وتقول ملاحظة إصدار بتاريخ 11 ديسمبر 2026 إن ترجمة النص المحدد وAI Write تدعمان خدمات ذكاء اصطناعي مخصصة متوافقة مع Chat Completions SSE.",
          "تغطي هذه المراجعة وظائف الترجمة وأي الأجزاء يمكنه استخدام نموذج على جهازك. أما ميزات الحساب والمزامنة والاشتراك فخارج نطاقها."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "ما الذي تحتاجه",
        "content": [
          "**يحتاج خيار Ollama إلى تطبيق Ollama ونموذج مثبّت، بحسب وثائق الشركة؛ وتوصف Local Translation لأعضاء Pro وMax في المتصفحات المدعومة.** ولا تذكر الصفحات التي قُرئت أي متطلبات للعتاد."
        ],
        "columns": [
          "العنصر",
          "بحسب الشركة"
        ],
        "rows": [
          {
            "العنصر": "متصفحات سطح المكتب",
            "بحسب الشركة": "Edge وChrome وFirefox وSafari (صفحة التنزيل)"
          },
          {
            "العنصر": "iPhone وiPad وMac",
            "بحسب الشركة": "تطبيق App Store، نظام iOS 15.5 أو أحدث، وmacOS 12.0 أو أحدث"
          },
          {
            "العنصر": "Android",
            "بحسب الشركة": "تطبيق متصفح لنظام Android (APK أو Google Play) مع الإضافة مدمجة"
          },
          {
            "العنصر": "خيار Ollama",
            "بحسب الشركة": "تطبيق Ollama مع نموذج؛ يُضبط من إعدادات الإضافة"
          },
          {
            "العنصر": "العتاد للنماذج",
            "بحسب الشركة": "غير مذكور في الصفحات التي قُرئت"
          }
        ],
        "note": "يستخدم مثال الوثائق اسم النموذج llama2 ويرد تحت عنوان \"Temporary Integration of Other AI Models\". ولا تذكر الصفحات حدًّا أدنى للذاكرة أو المعالج، لذا يحدد حجم النموذج وعتادك ما هو عملي."
      },
      "localOptions": {
        "id": "local-options",
        "title": "ما الذي يمكنه استخدام جهازك",
        "content": [
          "**بحسب الشركة، يمكن أن يشارك جهازك بثلاث طرق: خادم Ollama تربطه عبر خيار خدمة OpenAI، وخيار Local Translation لأعضاء Pro وMax، وترجمة الصور التي تدرجها صفحة الأسعار على أنها تعمل دون اتصال.** وكل ما عدا ذلك في وثائقها يرسل النص إلى المحرك الذي تختاره."
        ],
        "columns": [
          "الخيار",
          "ما تقوله الشركة"
        ],
        "rows": [
          {
            "الخيار": "خادم Ollama",
            "ما تقوله الشركة": "[صفحة Ollama](https://immersivetranslate.com/en/docs/services/ollama/) لدى الشركة (منذ الإضافة 1.15.1)؛ وتعرض الوثائق أيضًا خدمة OpenAI بالمفتاح \"ollama\" والعنوان http://localhost:11434/v1/chat/completions"
          },
          {
            "الخيار": "Local Translation",
            "ما تقوله الشركة": "ملاحظة الإصدار 1.35.2 (13 نوفمبر 2026): تتيح لأعضاء Pro وMax استخدام ترجمة محلية قائمة على المتصفح في المتصفحات المدعومة"
          },
          {
            "الخيار": "ترجمة الصور",
            "ما تقوله الشركة": "تدرج صفحة الأسعار \"Offline image translation\" على أنها غير محدودة؛ وتقول الصفحة الرئيسية إنه يدعم ترجمة الصور محليًا"
          },
          {
            "الخيار": "مفتاح API الخاص بك",
            "ما تقوله الشركة": "صفحة الأمان: يستطيع مستخدمو Pro ضبط مفتاح API خاص بهم؛ وتذهب الطلبات مباشرة إلى المزوّد الذي تختاره"
          }
        ],
        "items": [
          "**إعداد Ollama.** تقول الشركة إنك تثبّت Ollama وتسمح بالوصول عبر الأصول المختلفة (على Mac شغّل OLLAMA_ORIGINS=\"*\" ollama serve؛ وعلى Windows اضبط متغيرَي البيئة OLLAMA_HOST وOLLAMA_ORIGINS)، ثم تُدخل المفتاح واسم النموذج والعنوان في إعدادات الإضافة.",
          "**الخطة.** لا تذكر صفحة وثائق Ollama أي شرط للخطة؛ وتقول صفحة الأمان إن مستخدمي Pro يستطيعون ضبط مفتاح API خاص بهم. وما إذا كان خيار Ollama يحتاج خطة مدفوعة غير مؤكد.",
          "**Local Translation.** لا تذكر ملاحظة الإصدار متصفحات أو نماذج أو لغات أو سلوكًا دون اتصال، لذا فما تعمل عليه وما تحتاجه غير مؤكد.",
          "لا تقول الصفحات التي قُرئت أي الوظائف تعمل دون اتصال."
        ],
        "note": "لا تذكر الشركة أي النماذج تترجم جيدًا عبر Ollama. أما هل يُعدّ Ollama نفسه ذكاءً اصطناعيًا محليًا فتتناوله [مراجعة Ollama](/ar/power-local-llm/ollama-review)."
      },
      "setup": {
        "id": "setup",
        "title": "خطوات استخدام Immersive Translate مع Ollama",
        "content": [
          "**الخطوات من [صفحة Ollama](https://immersivetranslate.com/en/docs/services/ollama/) لدى الشركة.**"
        ],
        "numberedItems": [
          "ثبّت الإضافة من متجر متصفحك.",
          "ثبّت Ollama ونزّل نموذجًا؛ وتستخدم الصفحة `ollama pull llama3.3` مثالًا.",
          "اسمح للإضافة بالوصول إلى Ollama؛ وتقدم الصفحة إعدادات OLLAMA_ORIGINS لأنظمة macOS وWindows وLinux.",
          "شغّل النموذج واختر Ollama خدمة ترجمة؛ ويكفي مفتاح API الافتراضي."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**قراءة صفحة أجنبية.** انقر «ترجمة» (الاختصار الافتراضي Alt+A) لترى اللغتين.",
          "**YouTube بسطرَي ترجمة.** فعّل الترجمة الثنائية من لوحة الإضافة.",
          "**حفظ صفحة.** يضيف الإصدار 1.36.7 حفظ الصفحات ثنائية اللغة للقراءة دون اتصال."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**Ollama يرفض الطلب.** تطلب صفحة الشركة ضبط OLLAMA_ORIGINS ثم إعادة تشغيل Ollama.",
          "**فتح Ollama للجميع.** القيمة «*» تسمح لأي موقع؛ وتبيّن [الأسئلة الشائعة في Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) كيفية السماح لإضافات المتصفح فقط.",
          "**الظن أن ملفات PDF تبقى محليًا.** تقول سياسة الخصوصية إنها تُرسل إلى Mathpix."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "أين تذهب بياناتك",
        "content": [
          "**بحسب سياسة الخصوصية لدى الشركة، لا يُرسل محتوى الترجمة إلا إلى محرك الترجمة الذي تحدده، وتُشفَّر ملفات PDF المرفوعة وتُرسل إلى مزوّد خارجي هو Mathpix للمعالجة.**"
        ],
        "items": [
          "تقول صفحة الأمان لدى الشركة إن النص الأصلي المطلوب ترجمته فقط يُرسل إلى واجهة الترجمة، وإنها لا تخزّن أي سجلات ترجمة للمستخدمين.",
          "وتقول الصفحة نفسها إن المحتوى المترجَم يُمحى من الذاكرة فور إعادته.",
          "عند استخدام مفتاح API الخاص بك، تقول الشركة إن الطلبات تذهب مباشرة إلى مزوّد الخدمة الذي تختاره دون تخزين وسيط.",
          "تسمّي سياسة الخصوصية لدى الشركة (آخر تحديث 24 سبتمبر 2026) شركة Funstory.ai Limited (هونغ كونغ) جهةً مسؤولة ولا تذكر عنوانًا بريديًا؛ وتقول شروطها (آخر تحديث 31 أغسطس 2026) إن قانون هونغ كونغ هو المطبَّق.",
          "تقول الشركة إن منطق التخطيط وتحليل البنية يكتملان محليًا؛ ولا تقول إن الترجمة نفسها تعمل على جهازك."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "مسؤوليتك: قد تحتوي الصفحات والمستندات والترجمات النصية على بيانات شخصية لأشخاص آخرين، وتعالج محركات مثل ChatGPT أو DeepL أو Gemini ما ترسله وفق شروطها الخاصة. تحقّق من كل محرك تختاره قبل إرسال مواد سرية. وهذا ليس استشارة قانونية."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "الخطط والأسعار",
        "content": [
          "**بحسب صفحة الأسعار لدى الشركة توجد خطة Free، وتعرض صفحة App Store الأمريكية مشتريات داخل التطبيق لخطة Pro بسعر 9.99 دولارًا شهريًا أو 79.99 دولارًا سنويًا ولخطة Max بسعر 34.99 دولارًا شهريًا أو 289.99 دولارًا سنويًا.** قُرئت الأسعار في 24 ديسمبر 2026؛ وتعرض صفحة أسعار الموقع الأسعار بعملة الزائر مع عرض محدود المدة، فتأكد من الأرقام الحالية هناك."
        ],
        "columns": [
          "الخطة",
          "السعر (دولار أمريكي، صفحة App Store)",
          "تشمل بحسب الشركة"
        ],
        "rows": [
          {
            "الخطة": "خطة Free",
            "السعر (دولار أمريكي، صفحة App Store)": "0 دولار",
            "تشمل بحسب الشركة": "نموذج ترجمة عام دون حد للرموز؛ وترجمة صفحات الويب وPDF ومربعات الإدخال والكتب الإلكترونية مدرجة على أنها غير محدودة مع قواعد الاستخدام العادل"
          },
          {
            "الخطة": "Pro",
            "السعر (دولار أمريكي، صفحة App Store)": "9.99 دولارًا شهريًا أو 79.99 دولارًا سنويًا",
            "تشمل بحسب الشركة": "20 مليون رمز من النماذج المتقدمة شهريًا، وPDF Pro، وترجمة القصص المصورة، وترجمات فيديو بالذكاء الاصطناعي"
          },
          {
            "الخطة": "Max",
            "السعر (دولار أمريكي، صفحة App Store)": "34.99 دولارًا شهريًا أو 289.99 دولارًا سنويًا",
            "تشمل بحسب الشركة": "مليونا رمز من النماذج العليا و50 مليون رمز من النماذج المتقدمة شهريًا، مع الإضافات نفسها"
          },
          {
            "الخطة": "خيار Ollama",
            "السعر (دولار أمريكي، صفحة App Store)": "دون سعر منفصل",
            "تشمل بحسب الشركة": "شرط الخطة غير مذكور في صفحة الوثائق"
          }
        ],
        "note": "تذكر صفحة الأسعار أيضًا تجربة لمدة 3 أيام في الخطط السنوية ومهل استرداد 24 ساعة (شهريًا) و72 ساعة (سنويًا) بشروط؛ اقرأ هذه الشروط قبل الشراء. وتدرج الشركة أيضًا خطط الفرق، ولا نتناولها هنا."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**قراء صفحات الويب وملفات PDF والترجمات النصية بلغات أجنبية** الذين يريدون رؤية الأصل والترجمة معًا، بحسب الشركة.",
          "**من يشغّلون Ollama بالفعل** ويريدون تجربته محركَ ترجمة عبر الإعداد الموثّق.",
          "**من يقبلون المحركات السحابية لمعظم المحتوى** ويريدون اختيار المحرك بأنفسهم، بما في ذلك بمفتاح API خاص بهم."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Immersive Translate مقابل البدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "Immersive Translate",
            "المنصات": "المتصفحات وiOS وMac وAndroid",
            "السعر / الترخيص": "خطة Free؛ وPro بدءًا من 9.99 دولارًا شهريًا / مغلق",
            "الفرق الرئيسي": "صفحات وPDF وترجمات نصية ثنائية اللغة؛ محركات سحابية، وخيار Ollama موثّق"
          },
          {
            "التطبيق": "[Argos Translate](/ar/power-local-llm/argos-translate-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "مكتبة Python وسطر أوامر مع حزم لغات تنزّلها"
          },
          {
            "التطبيق": "[LibreTranslate](/ar/power-local-llm/libretranslate-review)",
            "المنصات": "استضافة ذاتية، ويب",
            "السعر / الترخيص": "برنامج مجاني / AGPL-3.0",
            "الفرق الرئيسي": "واجهة ترجمة برمجية وواجهة ويب تستضيفها بنفسك"
          },
          {
            "التطبيق": "[On-Device AI Translator](/ar/power-local-llm/on-device-ai-translator-review)",
            "المنصات": "iPhone",
            "السعر / الترخيص": "مجاني مع شراء داخلي / مغلق",
            "الفرق الرئيسي": "تطبيق iPhone يترجم بحسب صفحته بنماذج على الجهاز"
          },
          {
            "التطبيق": "[TranslateBooksWithLLMs](/ar/power-local-llm/translate-books-with-llms-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "ترجمة الكتب والمستندات بنموذج Ollama أو نماذج لغوية سحابية"
          }
        ],
        "note": "تؤدي هذه الأدوات مهام مختلفة، لذا هي جيران لا بدائل مباشرة. تأكد من السعر والترخيص والمنصات الحالية لكل منها في صفحته."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يترجم Immersive Translate على جهازي؟",
            "a": "بحسب الشركة، ليس غالبًا افتراضيًا: يذهب النص إلى محرك الترجمة الذي تحدده. وتصف وثائقها خادم Ollama على جهازك، وتذكر ملاحظات الإصدار Local Translation لأعضاء Pro وMax."
          },
          {
            "q": "كيف أستخدم Ollama مع Immersive Translate؟",
            "a": "تقول وثائق الشركة: ثبّت Ollama، واسمح بالوصول عبر الأصول المختلفة، واختر خدمة OpenAI في إعدادات الإضافة، وأدخل المفتاح \"ollama\" واسم نموذج والعنوان http://localhost:11434/v1/chat/completions. النموذج في المثال هو llama2؛ ونتائج النماذج الأخرى لم تُختبر هنا."
          },
          {
            "q": "ما هي Local Translation؟",
            "a": "تقول ملاحظة الإصدار 1.35.2 (13 نوفمبر 2026) لدى الشركة إن Local Translation تتيح لأعضاء Pro وMax استخدام ترجمة محلية قائمة على المتصفح في المتصفحات المدعومة. ولا يذكر السطر متصفحات أو نماذج أو لغات."
          },
          {
            "q": "أين تذهب ملفات PDF الخاصة بي؟",
            "a": "تقول سياسة الخصوصية لدى الشركة إن ملفات PDF المرفوعة تُشفَّر وتُرسل إلى مزوّدها الخارجي Mathpix للمعالجة. اقرأ تلك السياسة قبل رفع مستندات سرية؛ وهذا ليس استشارة قانونية."
          },
          {
            "q": "هل يحتفظ Immersive Translate بترجماتي؟",
            "a": "تقول صفحة الأمان لدى الشركة إنها لا تخزّن أي سجلات ترجمة للمستخدمين وإن المحتوى المترجَم يُمحى من الذاكرة بعد إعادته. وللمحرك الذي تختاره شروطه الخاصة."
          },
          {
            "q": "كم يكلّف؟",
            "a": "تذكر الشركة خطة Free. وتعرض صفحة App Store الأمريكية خطة Pro بسعر 9.99 دولارًا شهريًا أو 79.99 دولارًا سنويًا وخطة Max بسعر 34.99 دولارًا شهريًا أو 289.99 دولارًا سنويًا، قُرئت في 24 ديسمبر 2026؛ ويعرض الموقع الأسعار بعملتك، فتأكد منها هناك."
          },
          {
            "q": "هل Immersive Translate ذكاء اصطناعي محلي؟",
            "a": "ليس نموذج ذكاء اصطناعي. بحسب الشركة، يرسل النص إلى المحركات التي تختارها، مع إعداد Ollama موثّق وخيار Local Translation للأعضاء المدفوعين. ولهذا فهو هجين."
          },
          {
            "q": "هل Immersive Translate مفتوح المصدر؟",
            "a": "لا. يضم مستودع GitHub الخاص بالشركة الإصدارات والمشكلات وتقول إنه لا يحتوي الشيفرة المصدرية؛ وقد أُرشف مشروع مفتوح المصدر أقدم في 17 يناير 2023."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Immersive Translate قراء الصفحات وملفات PDF والترجمات النصية بلغات أجنبية الذين يريدون عرضًا ثنائي اللغة ولا يمانعون في اختيار محركهم السحابي بأنفسهم، مع اتصال Ollama موثّق لمن يشغّله بالفعل.",
          "ما ينبغي مراعاته: يذهب النص إلى المحرك الذي تختاره، بما في ذلك خدمات سحابية مثل ChatGPT أو DeepL أو Gemini، وتذهب ملفات PDF إلى مزوّد خارجي، وتُوصف Local Translation في سطر واحد من ملاحظات الإصدار، والخطة اللازمة لـ Ollama غير واضحة، والمنتج مغلق المصدر."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الصفحة الرئيسية لـ Immersive Translate](https://immersivetranslate.com) — الميزات والمحركات وترجمة الصور.",
          "[وثائق خدمات الترجمة](https://immersivetranslate.com/en/docs/services/ai/) — إعداد Ollama.",
          "[Change Log](https://immersivetranslate.com/en/docs/CHANGELOG/) — الإصدارات 1.35.2 و1.36.4 و1.36.5 و1.36.7.",
          "[سياسة الخصوصية](https://immersivetranslate.com/en/docs/PRIVACY/) و[الشروط](https://immersivetranslate.com/docs/TERMS/) — الجهة المسؤولة ومعالجة PDF والقانون المطبَّق.",
          "[الأمان والامتثال](https://immersivetranslate.com/en/security/) — السجلات ومفاتيح API الخاصة وتحليل التخطيط المحلي.",
          "[الأسعار](https://immersivetranslate.com/en/pricing/) — الخطط وترجمة الصور دون اتصال والتجربة والاسترداد.",
          "[صفحة App Store](https://apps.apple.com/app/immersive-translate/id6447957425) — أسعار المشتريات داخل التطبيق ومتطلبات النظام.",
          "[إصدارات GitHub](https://github.com/immersive-translate/immersive-translate/releases) — الإصدار 1.36.8 بتاريخ 31 ديسمبر 2026 والعبارة التي تفيد بأن المستودع لا يحتوي الشيفرة المصدرية."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة التشغيل التي تتصل بها وثائق الشركة.",
          "[مراجعة Argos Translate](/ar/power-local-llm/argos-translate-review) — مكتبة ترجمة مفتوحة المصدر.",
          "[مراجعة LibreTranslate](/ar/power-local-llm/libretranslate-review) — واجهة ترجمة برمجية تستضيفها بنفسك.",
          "[مراجعة On-Device AI Translator](/ar/power-local-llm/on-device-ai-translator-review) — مترجم iPhone بنماذج على الجهاز.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/immersive-translate-review-hero-zh.webp",
    "title": "Immersive Translate 评测：Ollama 翻译",
    "seoTitle": "Immersive Translate 评测：Ollama 翻译",
    "intro": "Immersive Translate（沉浸式翻译）是一款翻译扩展及配套应用，可双语显示网页、PDF、字幕和图片。据开发者介绍，它会把文本发送到你选择的翻译引擎，例如 ChatGPT、DeepL、DeepSeek 或 Gemini；其文档还介绍了如何连接你自己电脑上的 Ollama 服务器，以及面向付费会员的 Local Translation 选项。",
    "metaDescription": "Immersive Translate 以双语显示网页、PDF 和字幕。可选择云端引擎，也可连接自己电脑上的 Ollama。",
    "twitterDescription": "Immersive Translate：用 Ollama 等自选引擎对照翻译网页、PDF 和字幕。",
    "audience": "阅读外语网页、PDF 或字幕，并想在安装前了解 Immersive Translate 的哪些部分据开发者介绍使用云端引擎、哪些部分可使用自己设备上的模型，以及各套餐价格的人。",
    "readTime": "阅读约9分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Immersive Translate 评测",
    "targetKeywords": [
      "immersive translate 评测",
      "immersive translate ollama",
      "immersive translate local translation",
      "immersive translate 隐私",
      "immersive translate 价格",
      "immersive translate 自定义 ai 服务"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Immersive Translate 在网页、PDF 和字幕上并排显示原文与译文，翻译引擎由你选择，也包括自己电脑上的 Ollama。** 据开发者介绍，云端可选 ChatGPT、DeepL、DeepSeek、Gemini 等；它是闭源扩展，GitHub 发布版本 1.36.8 于 2026 年 12 月 31 日发布。",
    "quickAnswerTop": {
      "zh": {
        "question": "Immersive Translate 能在不把文本发送到云端服务的情况下翻译吗？",
        "answer": "据开发者介绍，有两种已有文档的方式：文档说明了如何把扩展指向你自己电脑上的 Ollama 服务器；更新日志称 Local Translation 让 Pro 和 Max 会员可在受支持的浏览器中使用基于浏览器的本地翻译。开发者称，默认情况下文本会发送到你所选的翻译引擎。",
        "bullets": [
          "开发者的文档介绍的 Ollama 设置使用 OpenAI 服务选项、密钥“ollama”和地址 http://localhost:11434/v1/chat/completions。",
          "1.35.2 版本（2026 年 11 月 13 日）的更新说明没有写明 Local Translation 支持的浏览器、模型或语言；依赖前请先确认。",
          "开发者称，上传的 PDF 文件会加密后发送给第三方服务商 Mathpix 处理。",
          "引擎如何处理你发送的文本，需要你自己核实；这不是法律意见。"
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
        "label": "获取 Immersive Translate",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Immersive Translate 能做什么",
        "anchor": "what-is-immersive-translate"
      },
      {
        "label": "你需要什么",
        "anchor": "requirements"
      },
      {
        "label": "哪些可以用你自己的设备",
        "anchor": "local-options"
      },
      {
        "label": "如何用 Ollama 使用 Immersive Translate",
        "anchor": "setup"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "你的数据去向",
        "anchor": "privacy"
      },
      {
        "label": "套餐与价格",
        "anchor": "pricing"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "替代方案",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Immersive Translate 是一款双语翻译扩展及配套应用，据开发者介绍，它把文本发送到你选择的引擎，文档介绍了 Ollama 设置，并为 Pro 和 Max 会员提供 Local Translation 选项。"
          },
          {
            "type": "plain-terms",
            "text": "开发者列出了 ChatGPT、DeepL、DeepSeek 和 Gemini 等引擎，并称文本会发送到你选的那一个；其文档还介绍了你自己电脑上的 Ollama 服务器，更新日志则提到面向付费会员的基于浏览器的本地翻译。"
          }
        ],
        "items": [
          "据开发者介绍为混合模式：云端引擎、Ollama 连接，以及面向 Pro 和 Max 会员的 Local Translation。",
          "维护情况：1.36.8 版本于 2026 年 12 月 31 日在 GitHub 发布，因此没有“项目已停更”的警告。",
          "许可证：闭源；开发者的 GitHub 仓库存放发布版本和问题反馈，并称其中不含源代码。",
          "费用：开发者列有 Free 方案，App Store 页面显示 Pro 每月 $9.99 或每年 $79.99，Max 每月 $34.99 或每年 $289.99。",
          "云端部分：开发者的隐私政策称，PDF 文件发送给第三方服务商 Mathpix，文本发送到你选择的引擎。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "未经实测：本评测依据开发者页面和商店页面。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Immersive Translate",
        "content": [
          "**Immersive Translate 以 Edge、Chrome、Firefox 和 Safari 的浏览器扩展形式安装，也可通过 iPhone、iPad 和 Mac 应用以及 Android 浏览器应用使用；产品为闭源。** 据开发者的文档，使用 Ollama 选项还需另外安装 Ollama。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[immersivetranslate.com](https://immersivetranslate.com)"
          },
          {
            "项目": "下载页面",
            "链接": "[immersivetranslate.com/download](https://immersivetranslate.com/download/)"
          },
          {
            "项目": "更新日志",
            "链接": "[Change Log](https://immersivetranslate.com/en/docs/CHANGELOG/)"
          },
          {
            "项目": "GitHub 发布页",
            "链接": "[github.com/immersive-translate](https://github.com/immersive-translate/immersive-translate/releases)"
          },
          {
            "项目": "iPhone、iPad、Mac（App Store）",
            "链接": "[App Store](https://apps.apple.com/app/immersive-translate/id6447957425)"
          },
          {
            "项目": "套餐与价格",
            "链接": "[immersivetranslate.com/pricing](https://immersivetranslate.com/en/pricing/)"
          },
          {
            "项目": "翻译服务文档（Ollama）",
            "链接": "[文档](https://immersivetranslate.com/en/docs/services/ai/)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://immersivetranslate.com/en/docs/PRIVACY/)"
          }
        ],
        "note": "评测版本：1.36.8，2026 年 12 月 31 日在 GitHub 发布（2027 年 1 月 1 日查阅）。在开发者更新日志中读到的最新条目是 1.36.7（2026 年 12 月 24 日）。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Immersive Translate"
        ],
        "rows": [
          {
            "属性": "版本",
            "Immersive Translate": "1.36.8（扩展）"
          },
          {
            "属性": "最近更新",
            "Immersive Translate": "2026 年 12 月 31 日的 GitHub 发布"
          },
          {
            "属性": "许可证",
            "Immersive Translate": "闭源（开发者的仓库）"
          },
          {
            "属性": "平台",
            "Immersive Translate": "Edge、Chrome、Firefox、Safari；iOS 和 Mac 应用；Android（开发者页面）"
          },
          {
            "属性": "处理方式",
            "Immersive Translate": "据开发者介绍为混合（见“你的数据去向”）"
          },
          {
            "属性": "在你自己的设备上",
            "Immersive Translate": "Ollama 设置和 Local Translation（开发者的文档与更新说明）"
          },
          {
            "属性": "价格",
            "Immersive Translate": "Free 方案；Pro 每月 $9.99 起（App Store 页面）"
          },
          {
            "属性": "开发者",
            "Immersive Translate": "Funstory.ai Limited（服务条款中为香港）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-immersive-translate",
        "title": "Immersive Translate 能做什么",
        "content": [
          "**据开发者介绍，Immersive Translate 在网页上并排显示原文与译文，也能处理 PDF、电子书、视频字幕、图片和漫画。** 开发者的首页称它集成了 20 多个翻译引擎，包括 ChatGPT、DeepL、DeepSeek 和 Gemini。",
          "开发者的文档列出了许多服务，其中有 Claude、Gemini、Grok、Groq、OpenRouter、Ollama 和自定义接口选项。2026 年 12 月 11 日的更新说明称，划词翻译和 AI Write 支持兼容 Chat Completions SSE 的自定义 AI 服务。",
          "本评测涵盖翻译功能，以及哪些部分可以使用你自己设备上的模型。账号、同步和订阅功能不在范围内。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "你需要什么",
        "content": [
          "**据开发者的文档，Ollama 选项需要 Ollama 应用和一个已安装的模型；Local Translation 被描述为面向 Pro 和 Max 会员、在受支持的浏览器中使用。** 所读页面没有写明硬件要求。"
        ],
        "columns": [
          "项目",
          "开发者说明"
        ],
        "rows": [
          {
            "项目": "桌面浏览器",
            "开发者说明": "Edge、Chrome、Firefox、Safari（下载页面）"
          },
          {
            "项目": "iPhone、iPad、Mac",
            "开发者说明": "App Store 应用，iOS 15.5 或更高，macOS 12.0 或更高"
          },
          {
            "项目": "Android",
            "开发者说明": "内置扩展的 Android 浏览器应用（APK 或 Google Play）"
          },
          {
            "项目": "Ollama 选项",
            "开发者说明": "Ollama 应用加一个模型；在扩展设置中配置"
          },
          {
            "项目": "模型所需硬件",
            "开发者说明": "所读页面未说明"
          }
        ],
        "note": "文档示例使用模型名 llama2，位于标题“Temporary Integration of Other AI Models”之下。页面没有写明最低内存或处理器，因此实际是否可行取决于模型大小和你的硬件。"
      },
      "localOptions": {
        "id": "local-options",
        "title": "哪些可以用你自己的设备",
        "content": [
          "**据开发者介绍，有三种情况会用到你自己的设备：通过 OpenAI 服务选项连接的 Ollama 服务器、面向 Pro 和 Max 会员的 Local Translation，以及价格页面标注为离线的图片翻译。** 其文档中描述的其他功能都会把文本发送到你选的引擎。"
        ],
        "columns": [
          "选项",
          "开发者的说法"
        ],
        "rows": [
          {
            "选项": "Ollama 服务器",
            "开发者的说法": "开发者的 [Ollama 页面](https://immersivetranslate.com/en/docs/services/ollama/)（插件 1.15.1 起支持）；文档另有用 OpenAI 服务、密钥“ollama”和 http://localhost:11434/v1/chat/completions 的方式"
          },
          {
            "选项": "Local Translation",
            "开发者的说法": "更新说明 1.35.2（2026 年 11 月 13 日）：让 Pro 和 Max 会员可在受支持的浏览器中使用基于浏览器的本地翻译"
          },
          {
            "选项": "图片翻译",
            "开发者的说法": "价格页面把“Offline image translation”列为不限量；首页称支持本地图片翻译"
          },
          {
            "选项": "自己的 API 密钥",
            "开发者的说法": "安全页面：Pro 用户可配置自己的 API 密钥；请求直接发送到你选择的服务商"
          }
        ],
        "items": [
          "**Ollama 设置。** 开发者称，需安装 Ollama、允许跨域访问（Mac 上运行 OLLAMA_ORIGINS=\"*\" ollama serve；Windows 上设置 OLLAMA_HOST 和 OLLAMA_ORIGINS 环境变量），然后在插件设置中填入密钥、模型名和地址。",
          "**套餐。** Ollama 文档页面没有写明套餐要求；安全页面称 Pro 用户可配置自己的 API 密钥。Ollama 选项是否需要付费套餐尚未确认。",
          "**Local Translation。** 更新说明没有写明支持的浏览器、模型、语言或离线行为，因此它依托什么运行、需要什么均未确认。",
          "**不联网时。** 所读页面没有说明哪些功能在断网时可用。"
        ],
        "note": "开发者没有说明哪些模型通过 Ollama 翻译效果好。Ollama 本身是否算本地 AI，见 [Ollama 评测](/zh/power-local-llm/ollama-review)。"
      },
      "setup": {
        "id": "setup",
        "title": "如何用 Ollama 使用 Immersive Translate",
        "content": [
          "**步骤依据开发者的 [Ollama 页面](https://immersivetranslate.com/en/docs/services/ollama/)。**"
        ],
        "numberedItems": [
          "从浏览器应用商店安装扩展。",
          "安装 Ollama 并下载模型；页面示例为 `ollama pull llama3.3`。",
          "允许扩展访问 Ollama；页面给出了 macOS、Windows、Linux 的 OLLAMA_ORIGINS 设置。",
          "启动模型并把翻译服务选为 Ollama；使用默认 API Key 即可。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**阅读外文网页。** 点击翻译（默认快捷键 Alt+A）即可双语对照。",
          "**看 YouTube 双语字幕。** 在扩展面板中开启双语字幕。",
          "**保存网页。** 1.36.7 版新增保存双语网页供离线阅读。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**Ollama 拒绝请求。** 开发者页面要求设置 OLLAMA_ORIGINS 后重启 Ollama。",
          "**向所有来源开放 Ollama。** “*”会放行任何网站；[Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) 说明了如何只放行浏览器扩展。",
          "**以为 PDF 只在本地处理。** 隐私政策称上传的 PDF 会发给 Mathpix。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "你的数据去向",
        "content": [
          "**据开发者的隐私政策，你的翻译内容只会发送到你选择的翻译引擎，上传的 PDF 文件会加密后发送给第三方服务商 Mathpix 处理。**"
        ],
        "items": [
          "开发者的安全页面称，只有需要翻译的原文会发送到翻译 API，并且不保存任何用户翻译日志。",
          "同一页面称，翻译内容在返回后立即从内存中销毁。",
          "使用你自己的 API 密钥时，开发者称请求直接发送到你选择的服务商，没有中间存储。",
          "开发者的隐私政策（最近更新于 2026 年 9 月 24 日）把 Funstory.ai Limited（香港）列为数据控制方，没有给出街道地址；服务条款（最近更新于 2026 年 8 月 31 日）称适用香港法律。",
          "开发者称，布局逻辑和结构分析在本地完成；并未说翻译本身在你的设备上运行。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "你的责任：网页、文档和字幕可能含有他人的个人数据，ChatGPT、DeepL 或 Gemini 等引擎会按各自条款处理你发送的内容。发送机密材料前，请逐一核查你选择的引擎。这不是法律意见。"
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "套餐与价格",
        "content": [
          "**据开发者的价格页面，有 Free 方案；美国 App Store 页面显示的内购为：Pro 每月 $9.99 或每年 $79.99，Max 每月 $34.99 或每年 $289.99。** 价格读取于 2026 年 12 月 24 日；网站价格页面按访问者的货币显示价格并有限时促销，当前金额请以该页面为准。"
        ],
        "columns": [
          "套餐",
          "价格（美元，App Store 页面）",
          "开发者所称内容"
        ],
        "rows": [
          {
            "套餐": "Free 方案",
            "价格（美元，App Store 页面）": "$0",
            "开发者所称内容": "通用翻译模型不限 token；网页、PDF、输入框和电子书翻译列为不限量，受合理使用规则约束"
          },
          {
            "套餐": "Pro",
            "价格（美元，App Store 页面）": "每月 $9.99 或每年 $79.99",
            "开发者所称内容": "每月 2000 万高级模型 token、PDF Pro、漫画翻译、AI 视频字幕"
          },
          {
            "套餐": "Max",
            "价格（美元，App Store 页面）": "每月 $34.99 或每年 $289.99",
            "开发者所称内容": "每月 200 万顶级模型 token 和 5000 万高级模型 token，附加功能相同"
          },
          {
            "套餐": "Ollama 选项",
            "价格（美元，App Store 页面）": "不单独定价",
            "开发者所称内容": "文档页面未写明套餐要求"
          }
        ],
        "note": "价格页面还提到年度套餐有 3 天试用，以及在一定条件下的退款期限（月付 24 小时、年付 72 小时）；购买前请阅读这些条款。开发者还列有团队套餐，此处不涉及。"
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**阅读外语网页、PDF 和字幕的人**，据开发者介绍，适合想同时看到原文和译文的读者。",
          "**已经在运行 Ollama 的人**，想按文档说明的设置把它当作翻译引擎试用。",
          "**大部分内容可以接受云端引擎的人**，想自己选择引擎，包括使用自己的 API 密钥。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Immersive Translate 与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "Immersive Translate",
            "平台": "浏览器、iOS、Mac、Android",
            "价格 / 许可证": "Free 方案；Pro 每月 $9.99 起 / 闭源",
            "主要区别": "双语网页、PDF 和字幕；云端引擎，Ollama 选项有文档"
          },
          {
            "应用": "[Argos Translate](/zh/power-local-llm/argos-translate-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "使用可下载语言包的 Python 库和命令行"
          },
          {
            "应用": "[LibreTranslate](/zh/power-local-llm/libretranslate-review)",
            "平台": "自托管、网页",
            "价格 / 许可证": "免费软件 / AGPL-3.0",
            "主要区别": "自己托管的翻译 API 和网页界面"
          },
          {
            "应用": "[On-Device AI Translator](/zh/power-local-llm/on-device-ai-translator-review)",
            "平台": "iPhone",
            "价格 / 许可证": "免费增值 / 闭源",
            "主要区别": "据其页面介绍，用设备上的模型翻译的 iPhone 应用"
          },
          {
            "应用": "[TranslateBooksWithLLMs](/zh/power-local-llm/translate-books-with-llms-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / AGPL-3.0",
            "主要区别": "用 Ollama 模型或云端大模型翻译书籍和文档"
          }
        ],
        "note": "这些工具的用途不同，是相邻的选择，而不是直接替代品。请在各应用自己的页面上确认当前价格、许可证和平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Immersive Translate 会在我的设备上翻译吗？",
            "a": "据开发者介绍，默认大多不会：文本会发送到你所选的翻译引擎。其文档介绍了你自己电脑上的 Ollama 服务器，更新说明则提到面向 Pro 和 Max 会员的 Local Translation。"
          },
          {
            "q": "怎样在 Immersive Translate 中使用 Ollama？",
            "a": "开发者的文档称：安装 Ollama，允许跨域访问，在插件设置中选择 OpenAI 服务，填入密钥“ollama”、模型名和地址 http://localhost:11434/v1/chat/completions。示例模型是 llama2；其他模型的效果此处未测试。"
          },
          {
            "q": "Local Translation 是什么？",
            "a": "开发者在 1.35.2 版本（2026 年 11 月 13 日）的更新说明中称，Local Translation 让 Pro 和 Max 会员可在受支持的浏览器中使用基于浏览器的本地翻译。这一行没有写明浏览器、模型或语言。"
          },
          {
            "q": "我的 PDF 会发送到哪里？",
            "a": "开发者的隐私政策称，上传的 PDF 文件会加密后发送给其第三方服务商 Mathpix 处理。上传机密文档前请阅读该政策；这不是法律意见。"
          },
          {
            "q": "Immersive Translate 会保存我的翻译吗？",
            "a": "开发者的安全页面称，不保存任何用户翻译日志，翻译内容在返回后会从内存中销毁。你选择的引擎有它自己的条款。"
          },
          {
            "q": "价格是多少？",
            "a": "开发者列有 Free 方案。美国 App Store 页面显示 Pro 每月 $9.99 或每年 $79.99，Max 每月 $34.99 或每年 $289.99，读取于 2026 年 12 月 24 日；网站按你的货币显示价格，请在那里确认。"
          },
          {
            "q": "Immersive Translate 是本地 AI 吗？",
            "a": "它不是 AI 模型。据开发者介绍，它把文本发送到你选择的引擎，文档介绍了 Ollama 设置，并为付费会员提供 Local Translation 选项。因此它属于混合模式。"
          },
          {
            "q": "Immersive Translate 开源吗？",
            "a": "不开源。开发者的 GitHub 仓库存放发布版本和问题反馈，并称其中不含源代码；更早的开源项目已于 2023 年 1 月 17 日归档。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Immersive Translate 适合阅读外语网页、PDF 和字幕、想要双语对照、并愿意自己选择云端引擎的读者；对已经在运行 Ollama 的人，文档中也有连接说明。",
          "需要注意：文本会发送到你所选的引擎，包括 ChatGPT、DeepL 或 Gemini 等云端服务，PDF 会发送给第三方服务商，Local Translation 只在更新说明的一行中提到，Ollama 所需套餐不明确，产品为闭源。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Immersive Translate 首页](https://immersivetranslate.com) — 功能、引擎、图片翻译。",
          "[翻译服务文档](https://immersivetranslate.com/en/docs/services/ai/) — Ollama 设置。",
          "[Change Log](https://immersivetranslate.com/en/docs/CHANGELOG/) — 1.35.2、1.36.4、1.36.5 版本及 1.36.7。",
          "[隐私政策](https://immersivetranslate.com/en/docs/PRIVACY/)和[服务条款](https://immersivetranslate.com/docs/TERMS/) — 数据控制方、PDF 处理、适用法律。",
          "[安全与合规](https://immersivetranslate.com/en/security/) — 日志、自己的 API 密钥、本地布局分析。",
          "[价格](https://immersivetranslate.com/en/pricing/) — 套餐、离线图片翻译、试用与退款。",
          "[App Store 页面](https://apps.apple.com/app/immersive-translate/id6447957425) — 内购价格和系统要求。",
          "[GitHub 发布页](https://github.com/immersive-translate/immersive-translate/releases) — 2026 年 12 月 31 日的 1.36.8 版本，以及仓库不含源代码的说明。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — 开发者文档所连接的运行环境。",
          "[Argos Translate 评测](/zh/power-local-llm/argos-translate-review) — 一个开源翻译库。",
          "[LibreTranslate 评测](/zh/power-local-llm/libretranslate-review) — 可自托管的翻译 API。",
          "[On-Device AI Translator 评测](/zh/power-local-llm/on-device-ai-translator-review) — 使用设备端模型的 iPhone 翻译应用。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/immersive-translate-review-hero-ko.webp",
    "title": "Immersive Translate 리뷰: Ollama 번역",
    "seoTitle": "Immersive Translate 리뷰: Ollama 번역",
    "intro": "Immersive Translate는 웹페이지, PDF, 자막, 이미지를 이중 언어로 보여 주는 번역 확장 프로그램과 앱입니다. 개발사에 따르면 텍스트는 사용자가 고른 번역 엔진(ChatGPT, DeepL, DeepSeek, Gemini 등)으로 전송되며, 문서에는 내 컴퓨터의 Ollama 서버를 연결하는 방법과 유료 회원용 Local Translation 옵션이 설명되어 있습니다.",
    "metaDescription": "Immersive Translate는 웹페이지, PDF, 자막을 이중 언어로 보여 줍니다. 클라우드 엔진을 고르거나 내 PC의 Ollama를 연결하세요.",
    "twitterDescription": "Immersive Translate: Ollama 등 원하는 엔진으로 웹, PDF, 자막을 이중 언어 번역.",
    "audience": "외국어 웹페이지, PDF, 자막을 읽으면서 설치 전에 Immersive Translate의 어느 부분이 개발사 설명상 클라우드 엔진을 쓰고, 어느 부분이 내 기기의 모델을 쓸 수 있으며, 요금제가 얼마인지 알고 싶은 사람.",
    "readTime": "9분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Immersive Translate 리뷰",
    "targetKeywords": [
      "immersive translate 리뷰",
      "immersive translate ollama",
      "immersive translate local translation",
      "immersive translate 개인정보",
      "immersive translate 가격",
      "immersive translate 사용자 지정 ai 서비스"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Immersive Translate는 웹페이지, PDF, 자막에서 원문과 번역문을 나란히 보여 주며, 번역 엔진은 직접 고릅니다. 내 PC의 Ollama도 쓸 수 있습니다.** 개발사에 따르면 클라우드에서는 ChatGPT, DeepL, DeepSeek, Gemini 등을 고를 수 있습니다. 소스 비공개 확장 프로그램이며 GitHub 릴리스 1.36.8은 2026년 12월 31일에 공개되었습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Immersive Translate는 클라우드 서비스에 텍스트를 보내지 않고 번역할 수 있나요?",
        "answer": "개발사에 따르면 문서화된 방법이 두 가지 있습니다. 문서는 확장 프로그램이 내 컴퓨터의 Ollama 서버를 사용하도록 설정하는 방법을 보여 주고, 릴리스 노트는 Local Translation으로 Pro·Max 회원이 지원 브라우저에서 브라우저 기반 로컬 번역을 쓸 수 있다고 말합니다. 개발사에 따르면 기본값에서는 텍스트가 선택한 번역 엔진으로 전송됩니다.",
        "bullets": [
          "개발사 문서는 OpenAI 서비스 옵션, 키 \"ollama\", 주소 http://localhost:11434/v1/chat/completions로 Ollama를 설정하는 방법을 설명합니다.",
          "버전 1.35.2(2026년 11월 13일) 릴리스 노트에는 Local Translation이 지원하는 브라우저, 모델, 언어가 적혀 있지 않으므로 의존하기 전에 확인하세요.",
          "개발사에 따르면 업로드한 PDF 파일은 암호화되어 처리를 위해 외부 제공업체 Mathpix로 전송됩니다.",
          "엔진이 보낸 텍스트로 무엇을 하는지는 직접 확인해야 하며, 이것은 법률 자문이 아닙니다."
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
        "label": "Immersive Translate 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Immersive Translate가 하는 일",
        "anchor": "what-is-immersive-translate"
      },
      {
        "label": "필요한 것",
        "anchor": "requirements"
      },
      {
        "label": "내 기기를 쓸 수 있는 부분",
        "anchor": "local-options"
      },
      {
        "label": "Ollama로 Immersive Translate 쓰는 방법",
        "anchor": "setup"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터가 가는 곳",
        "anchor": "privacy"
      },
      {
        "label": "요금제와 가격",
        "anchor": "pricing"
      },
      {
        "label": "이런 분께 적합합니다",
        "anchor": "who-should-use"
      },
      {
        "label": "대안",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Immersive Translate는 이중 언어 번역 확장 프로그램과 앱으로, 개발사에 따르면 텍스트를 사용자가 고른 엔진으로 보내며 Ollama 설정이 문서화되어 있고 Pro·Max 회원용 Local Translation 옵션이 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "개발사는 ChatGPT, DeepL, DeepSeek, Gemini 같은 엔진을 들며 텍스트가 선택한 엔진으로 간다고 말합니다. 문서에는 내 컴퓨터의 Ollama 서버도 나오고, 릴리스 노트에는 유료 회원용 브라우저 기반 로컬 번역이 언급됩니다."
          }
        ],
        "items": [
          "개발사에 따르면 하이브리드입니다: 클라우드 엔진, Ollama 연결, Pro·Max 회원용 Local Translation.",
          "유지보수: 버전 1.36.8이 2026년 12월 31일 GitHub에 릴리스되었으므로 방치된 프로젝트 경고는 해당하지 않습니다.",
          "라이선스: 소스 비공개입니다. 개발사의 GitHub 저장소에는 릴리스와 이슈가 있으며 소스 코드는 들어 있지 않다고 합니다.",
          "비용: 개발사는 Free 요금제를 제시하며, App Store 페이지에는 Pro가 월 $9.99 또는 연 $79.99, Max가 월 $34.99 또는 연 $289.99로 나옵니다.",
          "클라우드 부분: 개발사의 개인정보 처리방침에 따르면 PDF는 외부 제공업체 Mathpix로, 텍스트는 선택한 엔진으로 전송됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "직접 테스트하지 않았습니다. 이 리뷰는 개발사 페이지와 스토어 페이지를 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Immersive Translate 받기",
        "content": [
          "**Immersive Translate는 Edge, Chrome, Firefox, Safari용 브라우저 확장 프로그램으로 설치하거나, iPhone·iPad·Mac 앱과 Android 브라우저 앱으로 사용합니다. 제품은 소스가 공개되지 않았습니다.** Ollama 옵션을 쓰려면 개발사 문서에 따라 Ollama를 별도로 설치합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[immersivetranslate.com](https://immersivetranslate.com)"
          },
          {
            "항목": "다운로드 페이지",
            "링크": "[immersivetranslate.com/download](https://immersivetranslate.com/download/)"
          },
          {
            "항목": "릴리스 노트",
            "링크": "[Change Log](https://immersivetranslate.com/en/docs/CHANGELOG/)"
          },
          {
            "항목": "GitHub 릴리스",
            "링크": "[github.com/immersive-translate](https://github.com/immersive-translate/immersive-translate/releases)"
          },
          {
            "항목": "iPhone·iPad·Mac (App Store)",
            "링크": "[App Store](https://apps.apple.com/app/immersive-translate/id6447957425)"
          },
          {
            "항목": "요금제와 가격",
            "링크": "[immersivetranslate.com/pricing](https://immersivetranslate.com/en/pricing/)"
          },
          {
            "항목": "번역 서비스 문서(Ollama)",
            "링크": "[문서](https://immersivetranslate.com/en/docs/services/ai/)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://immersivetranslate.com/en/docs/PRIVACY/)"
          }
        ],
        "note": "확인한 버전: 1.36.8, 2026년 12월 31일 GitHub 릴리스(2027년 1월 1일 확인). 개발사 Change Log에서 읽은 가장 최신 항목은 1.36.7(2026년 12월 24일)입니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "Immersive Translate"
        ],
        "rows": [
          {
            "속성": "버전",
            "Immersive Translate": "1.36.8 (확장 프로그램)"
          },
          {
            "속성": "마지막 업데이트",
            "Immersive Translate": "2026년 12월 31일 GitHub 릴리스"
          },
          {
            "속성": "라이선스",
            "Immersive Translate": "소스 비공개(개발사 저장소)"
          },
          {
            "속성": "플랫폼",
            "Immersive Translate": "Edge, Chrome, Firefox, Safari, iOS·Mac 앱, Android (개발사 페이지)"
          },
          {
            "속성": "처리 방식",
            "Immersive Translate": "개발사 설명상 하이브리드(\"데이터가 가는 곳\" 참조)"
          },
          {
            "속성": "내 기기에서",
            "Immersive Translate": "Ollama 설정과 Local Translation (개발사 문서와 노트)"
          },
          {
            "속성": "가격",
            "Immersive Translate": "Free 요금제, Pro는 월 $9.99부터 (App Store 페이지)"
          },
          {
            "속성": "개발사",
            "Immersive Translate": "Funstory.ai Limited (이용약관상 홍콩)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-immersive-translate",
        "title": "Immersive Translate가 하는 일",
        "content": [
          "**개발사에 따르면 Immersive Translate는 웹페이지에서 원문과 번역문을 나란히 보여 주고, PDF, 전자책, 동영상 자막, 이미지, 만화도 처리합니다.** 개발사 홈페이지는 ChatGPT, DeepL, DeepSeek, Gemini를 포함해 20개 이상의 번역 엔진을 통합했다고 말합니다.",
          "개발사 문서에는 Claude, Gemini, Grok, Groq, OpenRouter, Ollama, 사용자 지정 인터페이스 옵션 등 많은 서비스가 나열되어 있습니다. 2026년 12월 11일 릴리스 노트는 선택 텍스트 번역과 AI Write가 Chat Completions SSE와 호환되는 사용자 지정 AI 서비스를 지원한다고 말합니다.",
          "이 리뷰는 번역 기능과 내 기기의 모델을 쓸 수 있는 부분을 다룹니다. 계정, 동기화, 구독 기능은 범위 밖입니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "필요한 것",
        "content": [
          "**Ollama 옵션에는 개발사 문서에 따라 Ollama 앱과 설치된 모델이 필요하며, Local Translation은 지원 브라우저에서 Pro·Max 회원용으로 설명됩니다.** 읽은 페이지에는 하드웨어 요구 사항이 나와 있지 않습니다."
        ],
        "columns": [
          "항목",
          "개발사 설명"
        ],
        "rows": [
          {
            "항목": "데스크톱 브라우저",
            "개발사 설명": "Edge, Chrome, Firefox, Safari (다운로드 페이지)"
          },
          {
            "항목": "iPhone·iPad·Mac",
            "개발사 설명": "App Store 앱, iOS 15.5 이상, macOS 12.0 이상"
          },
          {
            "항목": "Android",
            "개발사 설명": "확장 프로그램이 내장된 Android 브라우저 앱(APK 또는 Google Play)"
          },
          {
            "항목": "Ollama 옵션",
            "개발사 설명": "Ollama 앱과 모델, 확장 프로그램 설정에서 구성"
          },
          {
            "항목": "모델용 하드웨어",
            "개발사 설명": "읽은 페이지에는 명시되어 있지 않음"
          }
        ],
        "note": "문서의 예시는 모델 이름 llama2를 쓰며 \"Temporary Integration of Other AI Models\"라는 제목 아래에 있습니다. 페이지에는 최소 메모리나 프로세서가 없으므로 실제로 쓸 만한지는 모델 크기와 내 하드웨어에 달려 있습니다."
      },
      "localOptions": {
        "id": "local-options",
        "title": "내 기기를 쓸 수 있는 부분",
        "content": [
          "**개발사에 따르면 내 기기가 관여하는 방법은 세 가지입니다. OpenAI 서비스 옵션으로 연결하는 Ollama 서버, Pro·Max 회원용 Local Translation, 그리고 요금 페이지가 오프라인으로 표기한 이미지 번역입니다.** 문서에 설명된 나머지는 모두 고른 엔진으로 텍스트를 보냅니다."
        ],
        "columns": [
          "옵션",
          "개발사 설명"
        ],
        "rows": [
          {
            "옵션": "Ollama 서버",
            "개발사 설명": "개발사의 [Ollama 페이지](https://immersivetranslate.com/en/docs/services/ollama/)(플러그인 1.15.1부터). 문서에는 OpenAI 서비스에 키 \"ollama\"와 http://localhost:11434/v1/chat/completions를 쓰는 방법도 있습니다"
          },
          {
            "옵션": "Local Translation",
            "개발사 설명": "릴리스 노트 1.35.2(2026년 11월 13일): Pro·Max 회원이 지원 브라우저에서 브라우저 기반 로컬 번역 사용 가능"
          },
          {
            "옵션": "이미지 번역",
            "개발사 설명": "요금 페이지는 \"Offline image translation\"을 무제한으로 표기하고, 홈페이지는 로컬 이미지 번역을 지원한다고 말함"
          },
          {
            "옵션": "내 API 키",
            "개발사 설명": "보안 페이지: Pro 사용자는 자신의 API 키를 설정할 수 있고, 요청은 선택한 제공업체로 직접 전송됨"
          }
        ],
        "items": [
          "**Ollama 설정.** 개발사에 따르면 Ollama를 설치하고, 교차 출처 접근을 허용한 뒤(Mac에서는 OLLAMA_ORIGINS=\"*\" ollama serve 실행, Windows에서는 OLLAMA_HOST와 OLLAMA_ORIGINS 환경 변수 설정) 플러그인 설정에 키, 모델 이름, 주소를 입력합니다.",
          "**요금제.** Ollama 문서 페이지에는 필요한 요금제가 적혀 있지 않고, 보안 페이지는 Pro 사용자가 자신의 API 키를 설정할 수 있다고 말합니다. Ollama 옵션에 유료 요금제가 필요한지는 확인되지 않았습니다.",
          "**Local Translation.** 릴리스 노트에는 브라우저, 모델, 언어, 오프라인 동작이 적혀 있지 않아 무엇 위에서 돌아가고 무엇이 필요한지 확인되지 않았습니다.",
          "읽은 페이지는 연결 없이 어떤 기능이 동작하는지 말하지 않습니다."
        ],
        "note": "개발사는 Ollama를 통해 어떤 모델이 번역을 잘하는지 말하지 않습니다. Ollama 자체가 로컬 AI인지는 [Ollama 리뷰](/ko/power-local-llm/ollama-review)에서 다룹니다."
      },
      "setup": {
        "id": "setup",
        "title": "Ollama로 Immersive Translate 쓰는 방법",
        "content": [
          "**개발사의 [Ollama 페이지](https://immersivetranslate.com/en/docs/services/ollama/) 기준 단계입니다.**"
        ],
        "numberedItems": [
          "브라우저 스토어에서 확장 프로그램을 설치합니다.",
          "Ollama를 설치하고 모델을 받습니다. 예시는 `ollama pull llama3.3`입니다.",
          "확장 프로그램이 Ollama에 접근하도록 허용합니다. 페이지에 macOS, Windows, Linux용 OLLAMA_ORIGINS 설정이 있습니다.",
          "모델을 실행하고 번역 서비스로 Ollama를 고릅니다. 기본 API 키면 됩니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**외국어 웹페이지 읽기.** 번역을 누르면(기본 단축키 Alt+A) 두 언어가 함께 보입니다.",
          "**YouTube 이중 자막.** 확장 프로그램 패널에서 이중 자막을 켭니다.",
          "**페이지 저장.** 1.36.7부터 이중 언어 페이지를 저장해 오프라인으로 읽습니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**Ollama가 요청을 거부.** 개발사 페이지는 OLLAMA_ORIGINS를 설정하고 다시 시작하라고 안내합니다.",
          "**Ollama를 모두에게 개방.** \"*\"는 모든 사이트를 허용합니다. [Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)에 확장 프로그램만 허용하는 방법이 있습니다.",
          "**PDF가 로컬에만 남는다고 생각.** 개인정보 처리방침에 따르면 PDF는 Mathpix로 전송됩니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터가 가는 곳",
        "content": [
          "**개발사의 개인정보 처리방침에 따르면 번역 콘텐츠는 선택한 번역 엔진으로만 전송되며, 업로드한 PDF 파일은 암호화되어 처리를 위해 외부 제공업체 Mathpix로 전송됩니다.**"
        ],
        "items": [
          "개발사의 보안 페이지는 번역이 필요한 원문만 번역 API로 전송되며 사용자 번역 로그를 저장하지 않는다고 말합니다.",
          "같은 페이지는 번역된 콘텐츠가 반환 직후 메모리에서 삭제된다고 말합니다.",
          "자신의 API 키를 쓰면 개발사 설명상 요청은 선택한 서비스 제공업체로 직접 전송되며 중간 저장은 없습니다.",
          "개발사의 개인정보 처리방침(최종 업데이트 2026년 9월 24일)은 Funstory.ai Limited(홍콩)를 관리자로 명시하며 번지 주소는 적지 않았습니다. 이용약관(최종 업데이트 2026년 8월 31일)은 홍콩 법률이 적용된다고 말합니다.",
          "개발사는 레이아웃 로직과 구조 분석이 로컬에서 완료된다고 말하지만, 번역 자체가 내 기기에서 실행된다고는 말하지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "사용자의 책임: 페이지, 문서, 자막에는 타인의 개인 데이터가 들어 있을 수 있고, ChatGPT, DeepL, Gemini 같은 엔진은 보낸 내용을 각자의 약관에 따라 처리합니다. 기밀 자료를 보내기 전에 선택한 엔진을 각각 확인하세요. 법률 자문이 아닙니다."
          }
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "요금제와 가격",
        "content": [
          "**개발사의 요금 페이지에 따르면 Free 요금제가 있으며, 미국 App Store 페이지에는 인앱 구매로 Pro가 월 $9.99 또는 연 $79.99, Max가 월 $34.99 또는 연 $289.99로 표시됩니다.** 가격은 2026년 12월 24일에 확인했으며, 웹사이트 요금 페이지는 방문자의 통화로 가격을 보여 주고 기간 한정 세일도 표시하므로 최신 금액은 거기서 확인하세요."
        ],
        "columns": [
          "요금제",
          "가격(USD, App Store 페이지)",
          "개발사 설명상 포함 내용"
        ],
        "rows": [
          {
            "요금제": "Free 요금제",
            "가격(USD, App Store 페이지)": "$0",
            "개발사 설명상 포함 내용": "토큰 제한 없는 일반 번역 모델, 웹페이지·PDF·입력창·전자책 번역은 공정 사용 규칙 아래 무제한으로 표기"
          },
          {
            "요금제": "Pro",
            "가격(USD, App Store 페이지)": "월 $9.99 또는 연 $79.99",
            "개발사 설명상 포함 내용": "월 2천만 토큰의 고급 모델, PDF Pro, 만화 번역, AI 동영상 자막"
          },
          {
            "요금제": "Max",
            "가격(USD, App Store 페이지)": "월 $34.99 또는 연 $289.99",
            "개발사 설명상 포함 내용": "월 200만 토큰의 최상위 모델과 5천만 토큰의 고급 모델, 추가 기능은 동일"
          },
          {
            "요금제": "Ollama 옵션",
            "가격(USD, App Store 페이지)": "별도 가격 없음",
            "개발사 설명상 포함 내용": "필요한 요금제는 문서 페이지에 명시되지 않음"
          }
        ],
        "note": "요금 페이지에는 연간 요금제의 3일 체험과 조건부 환불 기간(월간 24시간, 연간 72시간)도 언급되어 있으니 구매 전에 그 조건을 읽어 보세요. 개발사는 팀 요금제도 나열하지만 여기서는 다루지 않습니다."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**외국어 웹페이지, PDF, 자막을 읽는 사람** 중 개발사 설명대로 원문과 번역을 함께 보고 싶은 경우.",
          "**이미 Ollama를 쓰는 사람** 중 문서화된 설정으로 번역 엔진으로 써 보고 싶은 경우.",
          "**대부분의 콘텐츠에 클라우드 엔진을 받아들이는 사람** 중 엔진을 직접 고르고, 자신의 API 키도 쓰고 싶은 경우."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Immersive Translate와 대안 비교",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "Immersive Translate",
            "플랫폼": "브라우저, iOS, Mac, Android",
            "가격 / 라이선스": "Free 요금제, Pro는 월 $9.99부터 / 비공개",
            "핵심 차이": "이중 언어 페이지, PDF, 자막, 클라우드 엔진, 문서화된 Ollama 옵션"
          },
          {
            "앱": "[Argos Translate](/ko/power-local-llm/argos-translate-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "내려받는 언어 패키지를 쓰는 Python 라이브러리와 명령줄"
          },
          {
            "앱": "[LibreTranslate](/ko/power-local-llm/libretranslate-review)",
            "플랫폼": "자체 호스팅, 웹",
            "가격 / 라이선스": "무료 소프트웨어 / AGPL-3.0",
            "핵심 차이": "직접 호스팅하는 번역 API와 웹 인터페이스"
          },
          {
            "앱": "[On-Device AI Translator](/ko/power-local-llm/on-device-ai-translator-review)",
            "플랫폼": "iPhone",
            "가격 / 라이선스": "프리미엄 / 비공개",
            "핵심 차이": "스토어 설명상 기기 내 모델로 번역하는 iPhone 앱"
          },
          {
            "앱": "[TranslateBooksWithLLMs](/ko/power-local-llm/translate-books-with-llms-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "핵심 차이": "Ollama 모델 또는 클라우드 LLM으로 책과 문서 번역"
          }
        ],
        "note": "이 도구들은 하는 일이 서로 달라서 직접 대체재라기보다 이웃 관계입니다. 각 앱의 현재 가격, 라이선스, 플랫폼은 해당 앱 페이지에서 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Immersive Translate는 내 기기에서 번역하나요?",
            "a": "개발사에 따르면 기본값에서는 대체로 그렇지 않으며 텍스트가 선택한 번역 엔진으로 전송됩니다. 문서에는 내 컴퓨터의 Ollama 서버가, 릴리스 노트에는 Pro·Max 회원용 Local Translation이 설명되어 있습니다."
          },
          {
            "q": "Immersive Translate에서 Ollama는 어떻게 쓰나요?",
            "a": "개발사 문서는 Ollama를 설치하고, 교차 출처 접근을 허용하고, 플러그인 설정에서 OpenAI 서비스를 고른 뒤 키 \"ollama\", 모델 이름, 주소 http://localhost:11434/v1/chat/completions를 입력하라고 안내합니다. 예시 모델은 llama2이며, 다른 모델의 결과는 여기서 테스트하지 않았습니다."
          },
          {
            "q": "Local Translation이 무엇인가요?",
            "a": "개발사의 버전 1.35.2(2026년 11월 13일) 릴리스 노트는 Local Translation으로 Pro·Max 회원이 지원 브라우저에서 브라우저 기반 로컬 번역을 쓸 수 있다고 말합니다."
          },
          {
            "q": "제 PDF는 어디로 가나요?",
            "a": "개발사의 개인정보 처리방침에 따르면 업로드한 PDF 파일은 암호화되어 처리를 위해 외부 제공업체 Mathpix로 전송됩니다. 기밀 문서를 올리기 전에 그 방침을 읽어 보세요. 법률 자문이 아닙니다."
          },
          {
            "q": "Immersive Translate는 번역 내용을 보관하나요?",
            "a": "개발사의 보안 페이지는 사용자 번역 로그를 저장하지 않으며 번역된 콘텐츠는 반환 후 메모리에서 삭제된다고 말합니다. 선택한 엔진에는 자체 약관이 있습니다."
          },
          {
            "q": "가격은 얼마인가요?",
            "a": "개발사는 Free 요금제를 제시합니다. 미국 App Store 페이지에는 Pro가 월 $9.99 또는 연 $79.99, Max가 월 $34.99 또는 연 $289.99로 표시되며 2026년 12월 24일에 확인했습니다. 웹사이트는 내 통화로 가격을 보여 주므로 거기서 확인하세요."
          },
          {
            "q": "Immersive Translate는 로컬 AI인가요?",
            "a": "AI 모델이 아닙니다. 개발사에 따르면 고른 엔진으로 텍스트를 보내며, 문서화된 Ollama 설정과 유료 회원용 Local Translation 옵션이 있습니다. 그래서 하이브리드입니다."
          },
          {
            "q": "Immersive Translate는 오픈소스인가요?",
            "a": "아니요. 개발사의 GitHub 저장소에는 릴리스와 이슈가 있으며 소스 코드는 들어 있지 않다고 합니다. 이전의 오픈소스 프로젝트는 2023년 1월 17일 보관 처리되었습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Immersive Translate는 외국어 페이지, PDF, 자막을 읽으며 이중 언어 화면을 원하고 클라우드 엔진을 직접 고르는 데 거부감이 없는 사람에게 맞습니다. 이미 Ollama를 쓰는 사람에게는 문서화된 연결 방법도 있습니다.",
          "유의할 점: 텍스트는 선택한 엔진(ChatGPT, DeepL, Gemini 같은 클라우드 서비스 포함)으로 전송되고, PDF는 외부 제공업체로 가며, Local Translation은 릴리스 노트의 한 줄로만 설명되고, Ollama에 필요한 요금제는 불분명하며, 제품은 소스가 공개되지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Immersive Translate 홈페이지](https://immersivetranslate.com) — 기능, 엔진, 이미지 번역.",
          "[번역 서비스 문서](https://immersivetranslate.com/en/docs/services/ai/) — Ollama 설정.",
          "[Change Log](https://immersivetranslate.com/en/docs/CHANGELOG/) — 버전 1.35.2, 1.36.4, 1.36.5 및 1.36.7.",
          "[개인정보 처리방침](https://immersivetranslate.com/en/docs/PRIVACY/)과 [이용약관](https://immersivetranslate.com/docs/TERMS/) — 관리자, PDF 처리, 준거법.",
          "[보안 및 규정 준수](https://immersivetranslate.com/en/security/) — 로그, 자신의 API 키, 로컬 레이아웃 분석.",
          "[가격](https://immersivetranslate.com/en/pricing/) — 요금제, 오프라인 이미지 번역, 체험과 환불.",
          "[App Store 페이지](https://apps.apple.com/app/immersive-translate/id6447957425) — 인앱 구매 가격과 시스템 요구 사항.",
          "[GitHub 릴리스](https://github.com/immersive-translate/immersive-translate/releases) — 2026년 12월 31일의 버전 1.36.8과 저장소에 소스 코드가 없다는 설명."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 개발사 문서가 연결하는 실행 환경.",
          "[Argos Translate 리뷰](/ko/power-local-llm/argos-translate-review) — 오픈소스 번역 라이브러리.",
          "[LibreTranslate 리뷰](/ko/power-local-llm/libretranslate-review) — 직접 호스팅하는 번역 API.",
          "[On-Device AI Translator 리뷰](/ko/power-local-llm/on-device-ai-translator-review) — 기기 내 모델을 쓰는 iPhone 번역 앱.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
