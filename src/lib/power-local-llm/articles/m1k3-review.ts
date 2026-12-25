// M1K3 Review: Free On-Device AI With Web Search On by Default
// Slug: m1k3-review
// Companion to: locally-ai-review, enclave-ai-review, enchanted-review
// Sources (all read 2026-12-25, no hands-on testing): m1k3.app (robots.txt welcomes crawlers), its privacy page (updated 2026-11-22; policy effective 2026-10-18; names Ireland),
// and the App Store listing id6780230835 (version 1.6.2 on 2026-12-12 per iTunes lookup and "NEW IN 1.6.2" text; first release 2026-10-11). Free, no in-app purchase.
// Storefronts: listing available us/de/fr/es/br/jp/kr/sa, not cn. pt->br, ja->jp, ko->kr, zh/ar->us.
// HQ: IE (privacy policy: company registered in Ireland; Irish DPC) -> flag.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://m1k3.app/privacy",
    "nugget": {
      "angle": "the maker's own privacy page lists bugs fixed in version 1.5: text from an attached file could reach web search, and Content Controls on iPhone and iPad did not turn web search off",
      "fact": "The privacy page, updated 2026-11-22, says that before version 1.5 text from an attached file could reach web search or Apple's Private Cloud Compute, that Content Controls on iPhone and iPad did not turn off web search, and that web search is on by default with one switch to turn it off.",
      "sourceUrl": "https://m1k3.app/privacy",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Mobile & Edge LLMs",
    "title": "M1K3 Review: Free On-Device AI With Web Search On by Default",
    "seoTitle": "M1K3: Free On-Device AI, Web Search On by Default",
    "intro": "M1K3 is a free, source-available AI assistant for Mac, iPhone and iPad from Round Tower Software Ltd, an Irish company, that runs its language models on the device. This review reflects the [maker's site](https://m1k3.app), its privacy page (updated 22 November 2026) and the App Store listing with version 1.6.2 (12 December 2026), checked on 25 December 2026; PromptQuorum has not installed or tested M1K3.",
    "metaDescription": "M1K3 review: free on-device AI assistant for Mac and iPhone from an Irish maker. Web search is on by default; requirements, privacy, alternatives.",
    "twitterDescription": "M1K3 review: free on-device AI for Mac, iPhone and iPad. Web search is on by default, and older versions had bugs the maker lists on its privacy page.",
    "audience": "Mac, iPhone and iPad owners who want a free assistant that runs on the device and need to know what still goes online, what it requires and how it is licensed.",
    "readTime": "7 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "M1K3 review",
    "targetKeywords": [
      "m1k3 review",
      "m1k3 app",
      "m1k3 mac",
      "m1k3 privacy",
      "m1k3 web search",
      "on-device ai mac iphone",
      "m1k3 vs ollama"
    ],
    "leadAnswerBlock": "**M1K3 (version 1.6.2) is a free, source-available AI assistant for Apple silicon Macs, iPhones and iPads that runs its models on the device.** **Per its privacy page, web search is the one network feature that is on by default, and a single switch in Settings turns it off.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does M1K3 send anything off the device by default?",
        "answer": "Per the maker's privacy page, chat, voice, document search and storage run on the device, and the network is used in four documented cases: model downloads you ask for, web search, updates through the channel you installed from, and Apple's Private Cloud Compute only if you switch it on. Web search is on by default, and one switch in Settings turns it off.",
        "bullets": [
          "The maker lists no account, telemetry or analytics; this was not verified by PromptQuorum.",
          "Version 1.5 fixed bugs the maker discloses: text from an attached file could reach web search, and Content Controls on iPhone and iPad did not turn it off.",
          "Requires macOS, iOS or iPadOS 26 or later on Apple silicon (M1 or newer).",
          "Free of charge per the App Store listing; the code is source-available under the Functional Source License."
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
        "label": "Before You Install M1K3",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is M1K3?",
        "anchor": "what-is-m1k3"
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
            "text": "M1K3 is a free Apple-device app that runs open and Apple language models on the device, with voice, document search and an optional local server for other apps."
          },
          {
            "type": "plain-terms",
            "text": "You install it from the Mac App Store, get a small model first and add bigger ones later; the maker says nothing goes online except downloads, updates, web search and, if you opt in, Apple's Private Cloud Compute."
          }
        ],
        "items": [
          "Maintenance: version 1.6.2 was released on 12 December 2026 per the App Store listing, so no stale-project warning applies.",
          "Cost: free per the listing, with no in-app purchase; the maker lists a separate Teams licence.",
          "Platforms: Mac, iPhone and iPad, all on version 26 or later and Apple silicon; no Windows, Linux or Android version.",
          "Privacy: the maker says no account, telemetry or analytics, but web search is on by default.",
          "Licence: source-available under the Functional Source License (FSL-1.1-ALv2), not an OSI open-source licence."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the maker's site and the App Store listing, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked M1K3."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install M1K3",
        "content": [
          "**M1K3 calls itself an offline agent, but web search is on by default and the maker's own privacy page lists bugs in versions before 1.5, so check Settings and your version before you rely on it.**"
        ],
        "items": [
          "What the headline does not lead with: the [App Store title](https://apps.apple.com/us/app/m1k3-local-offline-ai-agent/id6780230835) says \"Local, Offline AI Agent\", while the [privacy page](https://m1k3.app/privacy) says web search is on by default so answers can be current, with one switch in Settings to turn it off.",
          "Known problems: the maker says that before version 1.5 text from an attached file could reach web search or Apple's Private Cloud Compute, and Content Controls on iPhone and iPad did not turn off web search or adjust the tone for younger users; update to 1.5 or later.",
          "Be careful: the privacy page says the knowledge and memory stores are not separately encrypted and rely on the app sandbox and the device's disk encryption; saved call records are encrypted per the maker.",
          "Limit: it needs macOS, iOS or iPadOS 26 or later on Apple silicon, so older Macs and iPhones are out, and the larger Gemma model is meant for Macs with 16 GB or more.",
          "Alternatives: [Locally AI](/power-local-llm/locally-ai-review), [Enclave AI](/power-local-llm/enclave-ai-review) or [Enchanted](/power-local-llm/enchanted-review). What this page adds: the default-on web search, the pre-1.5 disclosure and the requirements in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested M1K3."
      },
      "overview": {
        "id": "what-is-m1k3",
        "title": "What Is M1K3?",
        "content": [
          "**M1K3 is an on-device AI assistant for Apple devices that bundles chat, voice, document search, call notes and a local server, according to its site.** It runs models such as Apple Foundation Models, Qwen and Gemma on the Mac or iPhone, and the maker says it has no servers of its own.",
          "The App Store seller is Round Tower Software Studios Limited and the site names Round Tower Software Ltd; the privacy policy says it is registered in Ireland and names the Irish Data Protection Commission, so PromptQuorum shows an Ireland flag."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**M1K3 installs from the Mac App Store and as a signed DMG from GitHub Releases, and the maker lists Homebrew and TestFlight as well.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Mac, iPhone, iPad",
            "How to get it": "[App Store](https://apps.apple.com/us/app/m1k3-local-offline-ai-agent/id6780230835): free"
          },
          {
            "Option": "Mac (direct)",
            "How to get it": "Signed, notarized DMG on GitHub Releases"
          },
          {
            "Option": "Mac (Homebrew)",
            "How to get it": "Cask listed by the maker"
          },
          {
            "Option": "Developer site",
            "How to get it": "[m1k3.app](https://m1k3.app)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/Round-Tower/M1K3)"
          }
        ],
        "note": "Version reviewed: 1.6.2, released on 12 December 2026 per the [App Store](https://apps.apple.com/us/app/m1k3-local-offline-ai-agent/id6780230835) listing (first release 11 October 2026). PromptQuorum did not install it."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**M1K3 needs macOS, iOS or iPadOS 26 or later on an Apple silicon device, plus space for each model you download.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "System",
            "What the sources say": "macOS, iOS or iPadOS 26 or later"
          },
          {
            "Item": "Chip",
            "What the sources say": "Apple silicon (M1 or newer)"
          },
          {
            "Item": "Mini model",
            "What the sources say": "Apple's built-in model, or a small download"
          },
          {
            "Item": "Lil model",
            "What the sources say": "Qwen3.5 4B, about 3 GB; reads images"
          },
          {
            "Item": "Big model",
            "What the sources say": "Gemma 4 12B, about 6.7 GB; Mac with 16 GB or more"
          },
          {
            "Item": "Internet",
            "What the sources say": "For downloads, updates and web search"
          }
        ],
        "note": "Per the maker, Lil runs offline on an iPhone or iPad with 8 GB of memory; the Mini model on a Mac without Apple Intelligence downloads a small fallback on first run."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Every item below is the maker's statement from its site, privacy page or App Store text; none has been tested.**"
        ],
        "items": [
          "**Voice.** Speech-to-text with Apple speech recognition or the optional WhisperKit, and Kokoro text-to-speech.",
          "**Knowledge and memory.** A personal knowledge graph and document search that the maker says are indexed and searched on the device.",
          "**Call notes.** Consent-gated recording and summaries, with the saved call record encrypted under a key in the Keychain, per the maker.",
          "**Web tools.** An agent with web search and page reading, behind one privacy switch; on by default.",
          "**Local server.** An MCP server on 127.0.0.1 and an OpenAI-compatible Local API on the Mac, both off by default and, for the API, behind its own key.",
          "**Brain at Home.** Lets an iPhone use the brain of a Mac on the same network, paired by QR code.",
          "**Look.** On iPhone and iPad, the camera lets a model describe what you point it at.",
          "**Languages.** German, French, Spanish and Brazilian Portuguese were added in version 1.5, per the App Store text.",
          "**Private Cloud Compute.** An optional Apple cloud brain, off by default, with a consent sheet the first time."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The maker says M1K3 has no account, telemetry or analytics, and that conversations, documents and memories stay in the app sandbox on the device.** The network is used for model downloads from Hugging Face and GitHub, web search through DuckDuckGo and Wikipedia, updates, and Apple's Private Cloud Compute only if you turn it on.",
          "Web search is on by default, and one switch in Settings turns it off. The privacy page says a chat with an attached file keeps the web off from version 1.5, and lists the earlier bugs under \"What did we get wrong?\". The site is hosted on Netlify, and the policy says it sets no cookies."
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
          "**Mac and iPhone owners on version 26 or later** who want a free assistant that runs on the device and are happy to switch web search off.",
          "**Tinkerers** who want a local OpenAI-compatible API or MCP server on a Mac without a command line.",
          "**People who read source:** the code is public, so the privacy claims can be checked by someone with the skills."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Speed and quality.** The sources publish no benchmark, and PromptQuorum ran none.",
          "**Privacy and offline claims.** The maker's statements were not tested and no traffic was inspected.",
          "**Encryption.** The call-record encryption claim was not checked, and the privacy page says other stores are not separately encrypted.",
          "**Model licences.** Models come from third-party repositories; PromptQuorum did not review their licences.",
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
            "App": "[Locally AI](/power-local-llm/locally-ai-review)",
            "Platforms": "iPhone, Mac",
            "Price / license": "Free / closed source",
            "Key difference": "Runs models on Apple devices with MLX; no public source"
          },
          {
            "App": "[Enclave AI](/power-local-llm/enclave-ai-review)",
            "Platforms": "iPhone, Mac",
            "Price / license": "Freemium / closed source",
            "Key difference": "Hybrid app with a paid Pro plan"
          },
          {
            "App": "[Enchanted](/power-local-llm/enchanted-review)",
            "Platforms": "Mac, iPhone",
            "Price / license": "Free / Apache 2.0",
            "Key difference": "Open-source client for models served by Ollama"
          }
        ],
        "note": "Compare current price, license and platforms on each app's own page before choosing; none of these was tested against M1K3."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is M1K3 really offline?",
            "a": "Per the maker, chat, voice and document search work without a connection once the models you want are downloaded; web search, downloads and updates need the network. PromptQuorum did not test offline use."
          },
          {
            "q": "How do I turn web search off in M1K3?",
            "a": "The privacy page says one toggle in Settings, under Privacy, turns the web tools off, and with it off the agent has no web tools at all. PromptQuorum did not check the setting in the app."
          },
          {
            "q": "Does M1K3 cost anything?",
            "a": "The App Store listing shows it as free with no in-app purchase, and the site says it is \"free for humans\"; a separate Teams licence is listed on the site."
          },
          {
            "q": "Which M1K3 version fixed the attached-file bug?",
            "a": "The privacy page says the problems found on 22 November 2026 were fixed in version 1.5; the version reviewed here is 1.6.2."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "M1K3 is a recently updated, free, source-available assistant for recent Apple devices that bundles voice, document search, call notes and a local server, and its maker publishes an unusually detailed privacy page, including the bugs of earlier versions. Against that, web search is on by default despite the \"offline\" label, it needs version 26 and Apple silicon, the knowledge stores are not separately encrypted, and none of its speed, offline or privacy statements was tested here. It suits owners of recent Apple devices who check Settings first; anyone on older hardware should look at the alternatives above."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Maker's site (m1k3.app)](https://m1k3.app) — features, install options and licence, read 25 December 2026.",
          "[M1K3 privacy page](https://m1k3.app/privacy) — updated 22 November 2026; architecture, network use, disclosed bugs and policy, read 25 December 2026.",
          "[M1K3 on the App Store](https://apps.apple.com/us/app/m1k3-local-offline-ai-agent/id6780230835) — description, requirements and version history, read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Locally AI Review](/power-local-llm/locally-ai-review) — a free Apple-device app that runs models with MLX.",
          "[Enclave AI Review](/power-local-llm/enclave-ai-review) — a hybrid iPhone and Mac assistant.",
          "[Enchanted Review](/power-local-llm/enchanted-review) — an open-source client for Ollama.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "M1K3 Review: Free On-Device AI With Web Search On by Default",
      "description": "M1K3 review: free on-device AI assistant for Mac and iPhone from an Irish maker. Web search is on by default; requirements, privacy, alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/m1k3-review",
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
        "audienceType": "Mac, iPhone and iPad users evaluating a free on-device AI assistant"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "M1K3"
        },
        {
          "@type": "Thing",
          "name": "On-device AI"
        },
        {
          "@type": "Thing",
          "name": "Apple silicon"
        },
        {
          "@type": "Thing",
          "name": "Round Tower Software"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/m1k3-review"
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
          "name": "M1K3 Review",
          "item": "https://www.promptquorum.com/power-local-llm/m1k3-review"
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
    "title": "M1K3-Rezension: Kostenlose KI auf dem Gerät, Websuche standardmäßig an",
    "seoTitle": "M1K3: Gratis-KI auf dem Gerät, Websuche standardmäßig an",
    "intro": "M1K3 ist ein kostenloser, quelloffen einsehbarer KI-Assistent für Mac, iPhone und iPad von Round Tower Software Ltd, einem irischen Unternehmen, der seine Sprachmodelle auf dem Gerät ausführt. Diese Rezension stützt sich auf die [Website des Herstellers](https://m1k3.app), seine Datenschutzseite (Stand 22. November 2026) und den App-Store-Eintrag mit Version 1.6.2 (12. Dezember 2026), geprüft am 25. Dezember 2026; PromptQuorum hat M1K3 weder installiert noch getestet.",
    "metaDescription": "M1K3-Rezension: kostenloser KI-Assistent auf dem Gerät für Mac und iPhone eines irischen Herstellers. Websuche ist standardmäßig an; Datenschutz.",
    "twitterDescription": "M1K3-Rezension: kostenlose KI auf dem Gerät für Mac, iPhone und iPad. Die Websuche ist standardmäßig an, und ältere Versionen hatten Fehler, die der Hersteller nennt.",
    "audience": "Besitzer von Mac, iPhone und iPad, die einen kostenlosen Assistenten auf dem Gerät suchen und wissen müssen, was trotzdem online geht, was er voraussetzt und wie er lizenziert ist.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "M1K3 Rezension",
    "targetKeywords": [
      "m1k3 rezension",
      "m1k3 app",
      "m1k3 mac",
      "m1k3 datenschutz",
      "m1k3 websuche",
      "ki auf dem gerät mac iphone",
      "m1k3 vs ollama"
    ],
    "leadAnswerBlock": "**M1K3 (Version 1.6.2) ist ein kostenloser, quelloffen einsehbarer KI-Assistent für Apple-Silicon-Macs, iPhones und iPads, der seine Modelle auf dem Gerät ausführt.** **Laut Datenschutzseite ist die Websuche die einzige Netzfunktion, die standardmäßig an ist; ein Schalter in den Einstellungen deaktiviert sie.**",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet M1K3 standardmäßig etwas vom Gerät weg?",
        "answer": "Laut Datenschutzseite des Herstellers laufen Chat, Sprache, Dokumentensuche und Speicherung auf dem Gerät; das Netz wird in vier dokumentierten Fällen genutzt: von Ihnen angeforderte Modell-Downloads, Websuche, Updates über den Installationskanal und Apples Private Cloud Compute nur, wenn Sie es einschalten. Die Websuche ist standardmäßig an, ein Schalter in den Einstellungen schaltet sie ab.",
        "bullets": [
          "Der Hersteller nennt kein Konto, keine Telemetrie und keine Analysen; PromptQuorum hat das nicht überprüft.",
          "Version 1.5 behob vom Hersteller genannte Fehler: Text aus einer angehängten Datei konnte in die Websuche gelangen, und die Inhaltssteuerung auf iPhone und iPad schaltete sie nicht ab.",
          "Voraussetzung: macOS, iOS oder iPadOS 26 oder neuer auf Apple Silicon (M1 oder neuer).",
          "Laut App-Store-Eintrag kostenlos; der Code ist unter der Functional Source License einsehbar."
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
        "label": "Vor der Installation von M1K3",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist M1K3?",
        "anchor": "what-is-m1k3"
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
            "text": "M1K3 ist eine kostenlose App für Apple-Geräte, die offene und Apple-Sprachmodelle auf dem Gerät ausführt, mit Sprache, Dokumentensuche und einem optionalen lokalen Server für andere Apps."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren sie aus dem Mac App Store, nutzen zuerst ein kleines Modell und laden später größere nach; laut Hersteller geht nur online, was für Downloads, Updates, Websuche und, wenn Sie es wählen, Apples Private Cloud Compute nötig ist."
          }
        ],
        "items": [
          "Pflege: Version 1.6.2 erschien laut App-Store-Eintrag am 12. Dezember 2026, daher gilt keine Warnung vor einem veralteten Projekt.",
          "Kosten: laut Eintrag kostenlos, ohne In-App-Kauf; der Hersteller nennt eine getrennte Teams-Lizenz.",
          "Plattformen: Mac, iPhone und iPad, jeweils ab Version 26 und Apple Silicon; keine Version für Windows, Linux oder Android.",
          "Datenschutz: laut Hersteller kein Konto, keine Telemetrie, keine Analysen, aber die Websuche ist standardmäßig an.",
          "Lizenz: einsehbarer Quellcode unter der Functional Source License (FSL-1.1-ALv2), keine OSI-Open-Source-Lizenz."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension beruht auf der Website des Herstellers und dem App-Store-Eintrag, gelesen am 25. Dezember 2026. PromptQuorum hat M1K3 weder installiert noch ausgeführt noch gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von M1K3",
        "content": [
          "**M1K3 nennt sich Offline-Agent, doch die Websuche ist standardmäßig an, und die Datenschutzseite des Herstellers nennt Fehler in Versionen vor 1.5; prüfen Sie daher Einstellungen und Version, bevor Sie sich darauf verlassen.**"
        ],
        "items": [
          "Was die Überschrift nicht sagt: Der [App-Store-Titel](https://apps.apple.com/de/app/m1k3-local-offline-ai-agent/id6780230835) lautet „Local, Offline AI Agent“, die [Datenschutzseite](https://m1k3.app/privacy) sagt aber, die Websuche sei standardmäßig an, damit Antworten aktuell sind, und ein Schalter in den Einstellungen schalte sie ab.",
          "Bekannte Probleme: Laut Hersteller konnte vor Version 1.5 Text aus einer angehängten Datei in die Websuche oder zu Apples Private Cloud Compute gelangen, und die Inhaltssteuerung auf iPhone und iPad schaltete die Websuche nicht ab und passte den Ton für Jüngere nicht an; aktualisieren Sie auf 1.5 oder neuer.",
          "Vorsicht: Die Datenschutzseite sagt, Wissens- und Gedächtnisspeicher seien nicht gesondert verschlüsselt und stützten sich auf die App-Sandbox und die Festplattenverschlüsselung des Geräts; gespeicherte Anrufprotokolle sind laut Hersteller verschlüsselt.",
          "Grenze: Nötig sind macOS, iOS oder iPadOS 26 oder neuer auf Apple Silicon; ältere Macs und iPhones scheiden aus, und das größere Gemma-Modell ist für Macs mit 16 GB oder mehr gedacht.",
          "Alternativen: [Locally AI](/de/power-local-llm/locally-ai-review), [Enclave AI](/de/power-local-llm/enclave-ai-review) oder [Enchanted](/de/power-local-llm/enchanted-review). Was diese Seite ergänzt: die standardmäßig aktive Websuche, die Offenlegung zu Versionen vor 1.5 und die Anforderungen an einem Ort."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat M1K3 weder installiert noch getestet."
      },
      "overview": {
        "id": "what-is-m1k3",
        "title": "Was ist M1K3?",
        "content": [
          "**M1K3 ist ein KI-Assistent auf dem Gerät für Apple-Geräte, der laut Website Chat, Sprache, Dokumentensuche, Anrufnotizen und einen lokalen Server bündelt.** Er führt Modelle wie Apple Foundation Models, Qwen und Gemma auf dem Mac oder iPhone aus, und der Hersteller sagt, er habe keine eigenen Server.",
          "Verkäufer im App Store ist Round Tower Software Studios Limited, die Website nennt Round Tower Software Ltd; die Datenschutzerklärung nennt eine Eintragung in Irland und die irische Datenschutzbehörde, daher zeigt PromptQuorum eine Irland-Flagge."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**M1K3 gibt es im Mac App Store und als signiertes DMG auf GitHub Releases; der Hersteller nennt zusätzlich Homebrew und TestFlight.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Mac, iPhone, iPad",
            "So erhalten Sie es": "[App Store](https://apps.apple.com/de/app/m1k3-local-offline-ai-agent/id6780230835): kostenlos"
          },
          {
            "Option": "Mac (direkt)",
            "So erhalten Sie es": "Signiertes, notarisiertes DMG auf GitHub Releases"
          },
          {
            "Option": "Mac (Homebrew)",
            "So erhalten Sie es": "Cask vom Hersteller genannt"
          },
          {
            "Option": "Website des Herstellers",
            "So erhalten Sie es": "[m1k3.app](https://m1k3.app)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[GitHub](https://github.com/Round-Tower/M1K3)"
          }
        ],
        "note": "Geprüfte Version: 1.6.2, laut [App-Store](https://apps.apple.com/de/app/m1k3-local-offline-ai-agent/id6780230835)-Eintrag am 12. Dezember 2026 erschienen (erste Veröffentlichung 11. Oktober 2026). PromptQuorum hat sie nicht installiert."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**M1K3 braucht macOS, iOS oder iPadOS 26 oder neuer auf einem Apple-Silicon-Gerät und Speicherplatz für jedes geladene Modell.**"
        ],
        "columns": [
          "Punkt",
          "Was die Quellen sagen"
        ],
        "rows": [
          {
            "Punkt": "System",
            "Was die Quellen sagen": "macOS, iOS oder iPadOS 26 oder neuer"
          },
          {
            "Punkt": "Chip",
            "Was die Quellen sagen": "Apple Silicon (M1 oder neuer)"
          },
          {
            "Punkt": "Modell Mini",
            "Was die Quellen sagen": "Apples eingebautes Modell oder kleiner Download"
          },
          {
            "Punkt": "Modell Lil",
            "Was die Quellen sagen": "Qwen3.5 4B, etwa 3 GB; liest Bilder"
          },
          {
            "Punkt": "Modell Big",
            "Was die Quellen sagen": "Gemma 4 12B, etwa 6,7 GB; Mac ab 16 GB"
          },
          {
            "Punkt": "Internet",
            "Was die Quellen sagen": "Für Downloads, Updates und Websuche"
          }
        ],
        "note": "Laut Hersteller läuft Lil auf iPhone oder iPad mit 8 GB Speicher offline; das Modell Mini lädt auf einem Mac ohne Apple Intelligence beim ersten Start eine kleine Ersatzversion."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Jeder Punkt unten ist die Aussage des Herstellers auf Website, Datenschutzseite oder App-Store-Text; keiner wurde getestet.**"
        ],
        "items": [
          "**Sprache.** Spracherkennung mit Apple oder dem optionalen WhisperKit und Sprachausgabe mit Kokoro.",
          "**Wissen und Gedächtnis.** Ein persönlicher Wissensgraph und eine Dokumentensuche, die laut Hersteller auf dem Gerät indiziert und durchsucht werden.",
          "**Anrufnotizen.** Aufnahme und Zusammenfassung nur nach Einwilligung; das gespeicherte Anrufprotokoll ist laut Hersteller mit einem Schlüssel im Schlüsselbund verschlüsselt.",
          "**Web-Werkzeuge.** Ein Agent mit Websuche und Seitenlesen hinter einem Datenschutzschalter; standardmäßig an.",
          "**Lokaler Server.** Ein MCP-Server auf 127.0.0.1 und eine OpenAI-kompatible lokale API auf dem Mac, beide standardmäßig aus, die API zusätzlich mit eigenem Schlüssel.",
          "**Brain at Home.** Lässt ein iPhone das Modell eines Macs im selben Netz nutzen, gekoppelt per QR-Code.",
          "**Look.** Auf iPhone und iPad beschreibt ein Modell über die Kamera, worauf Sie sie richten.",
          "**Sprachen.** Deutsch, Französisch, Spanisch und brasilianisches Portugiesisch kamen laut App-Store-Text mit Version 1.5 hinzu.",
          "**Private Cloud Compute.** Ein optionales Apple-Cloud-Modell, standardmäßig aus, mit einer Einwilligungsabfrage beim ersten Mal."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Der Hersteller sagt, M1K3 habe kein Konto, keine Telemetrie und keine Analysen, und Gespräche, Dokumente und Erinnerungen blieben in der App-Sandbox auf dem Gerät.** Das Netz dient Modell-Downloads von Hugging Face und GitHub, der Websuche über DuckDuckGo und Wikipedia, Updates und Apples Private Cloud Compute nur, wenn Sie es einschalten.",
          "Die Websuche ist standardmäßig an, ein Schalter in den Einstellungen schaltet sie ab. Laut Datenschutzseite hält ein Chat mit angehängter Datei das Web ab Version 1.5 aus, und die früheren Fehler stehen unter „What did we get wrong?“. Die Website läuft bei Netlify, und laut Erklärung setzt sie keine Cookies."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat weder den Netzverkehr noch das Datenschutzlabel im App Store untersucht."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Mac- und iPhone-Besitzer mit Version 26 oder neuer**, die einen kostenlosen Assistenten auf dem Gerät wollen und die Websuche gern ausschalten.",
          "**Tüftler**, die auf dem Mac ohne Kommandozeile eine lokale OpenAI-kompatible API oder einen MCP-Server wollen.",
          "**Leute, die Quellcode lesen:** Der Code ist öffentlich, die Datenschutzaussagen lassen sich also von Kundigen prüfen."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Tempo und Qualität.** Die Quellen nennen keinen Benchmark, und PromptQuorum hat keinen gemessen.",
          "**Datenschutz- und Offline-Aussagen.** Die Aussagen des Herstellers wurden nicht getestet, der Netzverkehr nicht untersucht.",
          "**Verschlüsselung.** Die Verschlüsselung der Anrufprotokolle wurde nicht geprüft, und die Datenschutzseite sagt, andere Speicher seien nicht gesondert verschlüsselt.",
          "**Modelllizenzen.** Die Modelle stammen aus fremden Repositories; PromptQuorum hat ihre Lizenzen nicht geprüft.",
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
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Locally AI](/de/power-local-llm/locally-ai-review)",
            "Plattformen": "iPhone, Mac",
            "Preis / Lizenz": "Gratis / Closed Source",
            "Wichtigster Unterschied": "Führt Modelle auf Apple-Geräten mit MLX aus; kein öffentlicher Quellcode"
          },
          {
            "App": "[Enclave AI](/de/power-local-llm/enclave-ai-review)",
            "Plattformen": "iPhone, Mac",
            "Preis / Lizenz": "Freemium / Closed Source",
            "Wichtigster Unterschied": "Hybrid-App mit bezahltem Pro-Tarif"
          },
          {
            "App": "[Enchanted](/de/power-local-llm/enchanted-review)",
            "Plattformen": "Mac, iPhone",
            "Preis / Lizenz": "Gratis / Apache 2.0",
            "Wichtigster Unterschied": "Open-Source-Client für Modelle, die Ollama bereitstellt"
          }
        ],
        "note": "Vergleichen Sie aktuellen Preis, Lizenz und Plattformen auf der Seite der jeweiligen App; keine davon wurde gegen M1K3 getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist M1K3 wirklich offline?",
            "a": "Laut Hersteller funktionieren Chat, Sprache und Dokumentensuche ohne Verbindung, sobald die gewünschten Modelle geladen sind; Websuche, Downloads und Updates brauchen das Netz. PromptQuorum hat die Offline-Nutzung nicht getestet."
          },
          {
            "q": "Wie schalte ich die Websuche in M1K3 aus?",
            "a": "Laut Datenschutzseite schaltet ein Schalter in den Einstellungen unter Datenschutz die Web-Werkzeuge ab; dann hat der Agent gar keine Web-Werkzeuge. PromptQuorum hat die Einstellung nicht in der App geprüft."
          },
          {
            "q": "Kostet M1K3 etwas?",
            "a": "Der App-Store-Eintrag zeigt die App als kostenlos ohne In-App-Kauf, und die Website nennt sie „free for humans“; eine getrennte Teams-Lizenz ist auf der Website aufgeführt."
          },
          {
            "q": "Welche Version von M1K3 behob den Fehler mit angehängten Dateien?",
            "a": "Laut Datenschutzseite wurden die am 22. November 2026 gefundenen Probleme in Version 1.5 behoben; die hier geprüfte Version ist 1.6.2."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "M1K3 ist ein aktuell gepflegter, kostenloser, einsehbarer Assistent für neuere Apple-Geräte, der Sprache, Dokumentensuche, Anrufnotizen und einen lokalen Server bündelt, und sein Hersteller veröffentlicht eine ungewöhnlich ausführliche Datenschutzseite samt den Fehlern früherer Versionen. Dagegen ist die Websuche trotz des Offline-Labels standardmäßig an, die App braucht Version 26 und Apple Silicon, die Wissensspeicher sind nicht gesondert verschlüsselt, und keine Aussage zu Tempo, Offline-Betrieb oder Datenschutz wurde hier getestet. Sie passt zu Besitzern neuerer Apple-Geräte, die zuerst die Einstellungen prüfen; wer ältere Hardware nutzt, sollte die Alternativen oben ansehen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website des Herstellers (m1k3.app)](https://m1k3.app) — Funktionen, Installationswege und Lizenz, gelesen am 25. Dezember 2026.",
          "[Datenschutzseite von M1K3](https://m1k3.app/privacy) — Stand 22. November 2026; Architektur, Netznutzung, genannte Fehler und Erklärung, gelesen am 25. Dezember 2026.",
          "[M1K3 im App Store](https://apps.apple.com/de/app/m1k3-local-offline-ai-agent/id6780230835) — Beschreibung, Anforderungen und Versionsverlauf, gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Locally AI Rezension](/de/power-local-llm/locally-ai-review) — eine kostenlose App für Apple-Geräte, die Modelle mit MLX ausführt.",
          "[Enclave AI Rezension](/de/power-local-llm/enclave-ai-review) — ein Hybrid-Assistent für iPhone und Mac.",
          "[Enchanted Rezension](/de/power-local-llm/enchanted-review) — ein Open-Source-Client für Ollama.",
          "[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "Avis sur M1K3 : IA gratuite sur l’appareil, recherche web activée par défaut",
    "seoTitle": "M1K3 : IA gratuite sur l’appareil, web activé par défaut",
    "intro": "M1K3 est un assistant d’IA gratuit, au code consultable, pour Mac, iPhone et iPad, publié par Round Tower Software Ltd, une société irlandaise, qui exécute ses modèles de langage sur l’appareil. Cet avis s’appuie sur le [site du créateur](https://m1k3.app), sa page de confidentialité (mise à jour le 22 novembre 2026) et la fiche App Store avec la version 1.6.2 (12 décembre 2026), consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé M1K3.",
    "metaDescription": "Avis sur M1K3 : assistant d’IA gratuit sur l’appareil pour Mac et iPhone, créé en Irlande. La recherche web est activée par défaut ; confidentialité.",
    "twitterDescription": "Avis sur M1K3 : IA gratuite sur l’appareil pour Mac, iPhone et iPad. La recherche web est activée par défaut, et d’anciennes versions avaient des bugs que le créateur signale.",
    "audience": "Propriétaires de Mac, iPhone et iPad qui veulent un assistant gratuit exécuté sur l’appareil et doivent savoir ce qui passe quand même par Internet, ce qu’il exige et sous quelle licence il est publié.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis M1K3",
    "targetKeywords": [
      "avis m1k3",
      "m1k3 app",
      "m1k3 mac",
      "m1k3 confidentialité",
      "m1k3 recherche web",
      "ia sur l’appareil mac iphone",
      "m1k3 vs ollama"
    ],
    "leadAnswerBlock": "**M1K3 (version 1.6.2) est un assistant d’IA gratuit, au code consultable, pour Mac Apple silicon, iPhone et iPad, qui exécute ses modèles sur l’appareil.** **Selon sa page de confidentialité, la recherche web est la seule fonction réseau activée par défaut, et un réglage unique permet de la désactiver.**",
    "quickAnswerTop": {
      "fr": {
        "question": "M1K3 envoie-t-il quelque chose hors de l’appareil par défaut ?",
        "answer": "Selon la page de confidentialité du créateur, le chat, la voix, la recherche dans les documents et le stockage restent sur l’appareil ; le réseau sert dans quatre cas documentés : les téléchargements de modèles que vous demandez, la recherche web, les mises à jour via le canal d’installation et le Private Cloud Compute d’Apple seulement si vous l’activez. La recherche web est activée par défaut, et un réglage la désactive.",
        "bullets": [
          "Le créateur ne mentionne ni compte, ni télémétrie, ni analyses ; PromptQuorum ne l’a pas vérifié.",
          "La version 1.5 a corrigé des bugs que le créateur signale : le texte d’un fichier joint pouvait atteindre la recherche web, et les contrôles de contenu sur iPhone et iPad ne la désactivaient pas.",
          "Prérequis : macOS, iOS ou iPadOS 26 ou plus récent sur Apple silicon (M1 ou plus récent).",
          "Gratuit selon la fiche App Store ; le code est consultable sous la Functional Source License."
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
        "label": "Avant d’installer M1K3",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que M1K3 ?",
        "anchor": "what-is-m1k3"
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
            "text": "M1K3 est une app gratuite pour appareils Apple qui exécute des modèles de langage ouverts et Apple sur l’appareil, avec voix, recherche dans les documents et un serveur local facultatif pour d’autres apps."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’installez depuis le Mac App Store, commencez avec un petit modèle et en ajoutez de plus grands ensuite ; selon le créateur, seuls passent par Internet les téléchargements, les mises à jour, la recherche web et, si vous le choisissez, le Private Cloud Compute d’Apple."
          }
        ],
        "items": [
          "Maintenance : la version 1.6.2 est sortie le 12 décembre 2026 selon la fiche App Store, donc aucun avertissement de projet abandonné ne s’applique.",
          "Coût : gratuit selon la fiche, sans achat intégré ; le créateur mentionne une licence Teams distincte.",
          "Plateformes : Mac, iPhone et iPad, tous en version 26 ou plus récente et Apple silicon ; pas de version Windows, Linux ou Android.",
          "Confidentialité : selon le créateur, ni compte, ni télémétrie, ni analyses, mais la recherche web est activée par défaut.",
          "Licence : code consultable sous la Functional Source License (FSL-1.1-ALv2), pas une licence open source OSI."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur le site du créateur et la fiche App Store, consultés le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré M1K3."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer M1K3",
        "content": [
          "**M1K3 se présente comme un agent hors ligne, mais la recherche web est activée par défaut et la page de confidentialité du créateur signale des bugs avant la version 1.5 ; vérifiez les réglages et votre version avant de vous y fier.**"
        ],
        "items": [
          "Ce que le titre ne dit pas : le [titre App Store](https://apps.apple.com/fr/app/m1k3-local-offline-ai-agent/id6780230835) indique « Local, Offline AI Agent », alors que la [page de confidentialité](https://m1k3.app/privacy) précise que la recherche web est activée par défaut pour des réponses à jour, avec un réglage pour la désactiver.",
          "Problèmes connus : selon le créateur, avant la version 1.5, le texte d’un fichier joint pouvait atteindre la recherche web ou le Private Cloud Compute d’Apple, et les contrôles de contenu sur iPhone et iPad ne désactivaient pas la recherche web ni n’adaptaient le ton pour les plus jeunes ; passez à la version 1.5 ou plus récente.",
          "À surveiller : la page de confidentialité indique que les stockages de connaissances et de mémoire ne sont pas chiffrés séparément et reposent sur le bac à sable de l’app et le chiffrement du disque de l’appareil ; les enregistrements d’appels sont chiffrés selon le créateur.",
          "Limite : il faut macOS, iOS ou iPadOS 26 ou plus récent sur Apple silicon, donc les Mac et iPhone plus anciens sont exclus, et le grand modèle Gemma est prévu pour les Mac avec 16 Go ou plus.",
          "Alternatives : [Locally AI](/fr/power-local-llm/locally-ai-review), [Enclave AI](/fr/power-local-llm/enclave-ai-review) ou [Enchanted](/fr/power-local-llm/enchanted-review). Ce que cette page apporte : la recherche web active par défaut, la divulgation avant 1.5 et les prérequis au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé M1K3."
      },
      "overview": {
        "id": "what-is-m1k3",
        "title": "Qu’est-ce que M1K3 ?",
        "content": [
          "**M1K3 est un assistant d’IA sur l’appareil pour les appareils Apple qui réunit, selon son site, chat, voix, recherche dans les documents, notes d’appels et serveur local.** Il exécute des modèles comme Apple Foundation Models, Qwen et Gemma sur le Mac ou l’iPhone, et le créateur affirme n’avoir aucun serveur propre.",
          "Le vendeur sur l’App Store est Round Tower Software Studios Limited et le site cite Round Tower Software Ltd ; la politique de confidentialité indique une société immatriculée en Irlande et cite l’autorité irlandaise de protection des données, donc PromptQuorum affiche un drapeau irlandais."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**M1K3 s’installe depuis le Mac App Store et sous forme de DMG signé sur GitHub Releases ; le créateur cite aussi Homebrew et TestFlight.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Mac, iPhone, iPad",
            "Comment l’obtenir": "[App Store](https://apps.apple.com/fr/app/m1k3-local-offline-ai-agent/id6780230835) : gratuit"
          },
          {
            "Option": "Mac (direct)",
            "Comment l’obtenir": "DMG signé et notarisé sur GitHub Releases"
          },
          {
            "Option": "Mac (Homebrew)",
            "Comment l’obtenir": "Cask indiqué par le créateur"
          },
          {
            "Option": "Site du créateur",
            "Comment l’obtenir": "[m1k3.app](https://m1k3.app)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/Round-Tower/M1K3)"
          }
        ],
        "note": "Version examinée : 1.6.2, sortie le 12 décembre 2026 selon la fiche [App Store](https://apps.apple.com/fr/app/m1k3-local-offline-ai-agent/id6780230835) (première version le 11 octobre 2026). PromptQuorum ne l’a pas installée."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Prérequis",
        "content": [
          "**M1K3 exige macOS, iOS ou iPadOS 26 ou plus récent sur un appareil Apple silicon, plus de l’espace pour chaque modèle téléchargé.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Système",
            "Ce que disent les sources": "macOS, iOS ou iPadOS 26 ou plus récent"
          },
          {
            "Élément": "Puce",
            "Ce que disent les sources": "Apple silicon (M1 ou plus récent)"
          },
          {
            "Élément": "Modèle Mini",
            "Ce que disent les sources": "Modèle intégré d’Apple, ou petit téléchargement"
          },
          {
            "Élément": "Modèle Lil",
            "Ce que disent les sources": "Qwen3.5 4B, environ 3 Go ; lit les images"
          },
          {
            "Élément": "Modèle Big",
            "Ce que disent les sources": "Gemma 4 12B, environ 6,7 Go ; Mac avec 16 Go ou plus"
          },
          {
            "Élément": "Internet",
            "Ce que disent les sources": "Pour téléchargements, mises à jour et recherche web"
          }
        ],
        "note": "Selon le créateur, Lil fonctionne hors ligne sur un iPhone ou iPad avec 8 Go de mémoire ; sur un Mac sans Apple Intelligence, le modèle Mini télécharge une petite version de remplacement au premier lancement."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Chaque point ci-dessous est une déclaration du créateur sur son site, sa page de confidentialité ou le texte App Store ; aucun n’a été testé.**"
        ],
        "items": [
          "**Voix.** Reconnaissance vocale Apple ou WhisperKit en option, et synthèse vocale Kokoro.",
          "**Connaissances et mémoire.** Un graphe de connaissances personnel et une recherche dans les documents que le créateur dit indexés et interrogés sur l’appareil.",
          "**Notes d’appels.** Enregistrement et résumés avec consentement ; l’enregistrement d’appel sauvegardé est chiffré avec une clé du trousseau, selon le créateur.",
          "**Outils web.** Un agent avec recherche web et lecture de pages, derrière un réglage de confidentialité ; activé par défaut.",
          "**Serveur local.** Un serveur MCP sur 127.0.0.1 et une API locale compatible OpenAI sur le Mac, tous deux désactivés par défaut, l’API avec sa propre clé.",
          "**Brain at Home.** Permet à un iPhone d’utiliser le modèle d’un Mac du même réseau, associé par code QR.",
          "**Look.** Sur iPhone et iPad, la caméra permet à un modèle de décrire ce que vous lui montrez.",
          "**Langues.** L’allemand, le français, l’espagnol et le portugais brésilien sont arrivés avec la version 1.5, selon le texte App Store.",
          "**Private Cloud Compute.** Un modèle cloud d’Apple facultatif, désactivé par défaut, avec une demande de consentement la première fois."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Le créateur affirme que M1K3 n’a ni compte, ni télémétrie, ni analyses, et que conversations, documents et souvenirs restent dans le bac à sable de l’app sur l’appareil.** Le réseau sert aux téléchargements de modèles depuis Hugging Face et GitHub, à la recherche web via DuckDuckGo et Wikipédia, aux mises à jour et au Private Cloud Compute d’Apple seulement si vous l’activez.",
          "La recherche web est activée par défaut, et un réglage la désactive. Selon la page de confidentialité, un chat avec fichier joint garde le web désactivé depuis la version 1.5, et les bugs antérieurs figurent sous « What did we get wrong? ». Le site est hébergé chez Netlify, et la politique indique qu’il ne dépose aucun cookie."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations du créateur, pas des résultats d’audit. PromptQuorum n’a inspecté ni le trafic réseau ni l’étiquette de confidentialité de l’App Store."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui s’adresse-t-il",
        "items": [
          "**Propriétaires de Mac et d’iPhone en version 26 ou plus récente** qui veulent un assistant gratuit sur l’appareil et désactivent volontiers la recherche web.",
          "**Bricoleurs** qui veulent une API locale compatible OpenAI ou un serveur MCP sur Mac sans ligne de commande.",
          "**Lecteurs de code source :** le code est public, donc les déclarations de confidentialité peuvent être vérifiées par quelqu’un qui en a les compétences."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Vitesse et qualité.** Les sources ne publient aucun benchmark, et PromptQuorum n’en a mené aucun.",
          "**Affirmations de confidentialité et de mode hors ligne.** Les déclarations du créateur n’ont pas été testées et aucun trafic n’a été inspecté.",
          "**Chiffrement.** Le chiffrement des enregistrements d’appels n’a pas été vérifié, et la page de confidentialité indique que les autres stockages ne sont pas chiffrés séparément.",
          "**Licences des modèles.** Les modèles viennent de dépôts tiers ; PromptQuorum n’a pas examiné leurs licences.",
          "**Notes.** Le store affiche trop peu de notes pour un aperçu, donc aucun avis d’utilisateurs n’est résumé ici."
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
            "App": "[Locally AI](/fr/power-local-llm/locally-ai-review)",
            "Plateformes": "iPhone, Mac",
            "Prix / licence": "Gratuit / code fermé",
            "Différence principale": "Exécute des modèles sur appareils Apple avec MLX ; pas de source publique"
          },
          {
            "App": "[Enclave AI](/fr/power-local-llm/enclave-ai-review)",
            "Plateformes": "iPhone, Mac",
            "Prix / licence": "Freemium / code fermé",
            "Différence principale": "App hybride avec offre Pro payante"
          },
          {
            "App": "[Enchanted](/fr/power-local-llm/enchanted-review)",
            "Plateformes": "Mac, iPhone",
            "Prix / licence": "Gratuit / Apache 2.0",
            "Différence principale": "Client open source pour les modèles servis par Ollama"
          }
        ],
        "note": "Comparez prix, licence et plateformes actuels sur la page de chaque app avant de choisir ; aucune n’a été testée face à M1K3."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "M1K3 fonctionne-t-il vraiment hors ligne ?",
            "a": "Selon le créateur, chat, voix et recherche dans les documents fonctionnent sans connexion une fois les modèles voulus téléchargés ; la recherche web, les téléchargements et les mises à jour exigent le réseau. PromptQuorum n’a pas testé l’usage hors ligne."
          },
          {
            "q": "Comment désactiver la recherche web dans M1K3 ?",
            "a": "Selon la page de confidentialité, un réglage dans Réglages, sous Confidentialité, désactive les outils web ; l’agent n’a alors plus aucun outil web. PromptQuorum n’a pas vérifié ce réglage dans l’app."
          },
          {
            "q": "M1K3 est-il payant ?",
            "a": "La fiche App Store l’affiche comme gratuit, sans achat intégré, et le site le dit « free for humans » ; une licence Teams distincte est mentionnée sur le site."
          },
          {
            "q": "Quelle version de M1K3 a corrigé le bug des fichiers joints ?",
            "a": "Selon la page de confidentialité, les problèmes trouvés le 22 novembre 2026 ont été corrigés dans la version 1.5 ; la version examinée ici est la 1.6.2."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "M1K3 est un assistant gratuit, au code consultable et récemment mis à jour, pour appareils Apple récents, qui réunit voix, recherche dans les documents, notes d’appels et serveur local, et son créateur publie une page de confidentialité d’un détail inhabituel, bugs des versions précédentes compris. En face, la recherche web est activée par défaut malgré l’étiquette « hors ligne », il faut la version 26 et Apple silicon, les stockages de connaissances ne sont pas chiffrés séparément, et aucune déclaration de vitesse, de mode hors ligne ou de confidentialité n’a été testée ici. Il convient aux propriétaires d’appareils Apple récents qui vérifient d’abord les réglages ; avec du matériel plus ancien, regardez les alternatives ci-dessus."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site du créateur (m1k3.app)](https://m1k3.app) — fonctions, modes d’installation et licence, consultés le 25 décembre 2026.",
          "[Page de confidentialité de M1K3](https://m1k3.app/privacy) — mise à jour le 22 novembre 2026 ; architecture, usage du réseau, bugs signalés et politique, consultée le 25 décembre 2026.",
          "[M1K3 sur l’App Store](https://apps.apple.com/fr/app/m1k3-local-offline-ai-agent/id6780230835) — description, prérequis et historique des versions, consultés le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur Locally AI](/fr/power-local-llm/locally-ai-review) — une app gratuite pour appareils Apple qui exécute des modèles avec MLX.",
          "[Avis sur Enclave AI](/fr/power-local-llm/enclave-ai-review) — un assistant hybride pour iPhone et Mac.",
          "[Avis sur Enchanted](/fr/power-local-llm/enchanted-review) — un client open source pour Ollama.",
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
    "title": "Reseña de M1K3: IA gratuita en el dispositivo con búsqueda web activada por defecto",
    "seoTitle": "M1K3: IA gratis en tu dispositivo, web activa por defecto",
    "intro": "M1K3 es un asistente de IA gratuito, de código consultable, para Mac, iPhone y iPad de Round Tower Software Ltd, una empresa irlandesa, que ejecuta sus modelos de lenguaje en el dispositivo. Esta reseña se basa en el [sitio del creador](https://m1k3.app), su página de privacidad (actualizada el 22 de noviembre de 2026) y la ficha de la App Store con la versión 1.6.2 (12 de diciembre de 2026), consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado M1K3.",
    "metaDescription": "Reseña de M1K3: asistente de IA gratuito en el dispositivo para Mac y iPhone, de un creador irlandés. La búsqueda web viene activada; privacidad.",
    "twitterDescription": "Reseña de M1K3: IA gratuita en el dispositivo para Mac, iPhone y iPad. La búsqueda web viene activada por defecto y versiones antiguas tenían errores que el creador indica.",
    "audience": "Dueños de Mac, iPhone y iPad que quieren un asistente gratuito que se ejecute en el dispositivo y necesitan saber qué sigue saliendo a Internet, qué exige y con qué licencia se publica.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña M1K3",
    "targetKeywords": [
      "reseña m1k3",
      "m1k3 app",
      "m1k3 mac",
      "m1k3 privacidad",
      "m1k3 búsqueda web",
      "ia en el dispositivo mac iphone",
      "m1k3 vs ollama"
    ],
    "leadAnswerBlock": "**M1K3 (versión 1.6.2) es un asistente de IA gratuito, de código consultable, para Mac con Apple silicon, iPhone y iPad que ejecuta sus modelos en el dispositivo.** **Según su página de privacidad, la búsqueda web es la única función de red activada por defecto, y un solo ajuste la desactiva.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿M1K3 envía algo fuera del dispositivo por defecto?",
        "answer": "Según la página de privacidad del creador, el chat, la voz, la búsqueda en documentos y el almacenamiento se ejecutan en el dispositivo; la red se usa en cuatro casos documentados: las descargas de modelos que pides, la búsqueda web, las actualizaciones por el canal de instalación y el Private Cloud Compute de Apple solo si lo activas. La búsqueda web viene activada por defecto y un ajuste la desactiva.",
        "bullets": [
          "El creador no menciona cuenta, telemetría ni analítica; PromptQuorum no lo ha verificado.",
          "La versión 1.5 corrigió errores que el creador revela: el texto de un archivo adjunto podía llegar a la búsqueda web, y los controles de contenido en iPhone y iPad no la desactivaban.",
          "Requisitos: macOS, iOS o iPadOS 26 o posterior con Apple silicon (M1 o posterior).",
          "Gratuito según la ficha de la App Store; el código es consultable bajo la Functional Source License."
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
        "label": "Antes de instalar M1K3",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es M1K3?",
        "anchor": "what-is-m1k3"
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
            "text": "M1K3 es una app gratuita para dispositivos Apple que ejecuta modelos de lenguaje abiertos y de Apple en el dispositivo, con voz, búsqueda en documentos y un servidor local opcional para otras apps."
          },
          {
            "type": "plain-terms",
            "text": "La instalas desde la Mac App Store, empiezas con un modelo pequeño y añades otros mayores después; según el creador, solo sale a Internet lo necesario para descargas, actualizaciones, búsqueda web y, si lo eliges, el Private Cloud Compute de Apple."
          }
        ],
        "items": [
          "Mantenimiento: la versión 1.6.2 salió el 12 de diciembre de 2026 según la ficha de la App Store, así que no se aplica ninguna advertencia de proyecto abandonado.",
          "Coste: gratuita según la ficha, sin compras dentro de la app; el creador menciona una licencia Teams aparte.",
          "Plataformas: Mac, iPhone y iPad, todos con versión 26 o posterior y Apple silicon; sin versión para Windows, Linux o Android.",
          "Privacidad: según el creador, sin cuenta, telemetría ni analítica, pero la búsqueda web viene activada por defecto.",
          "Licencia: código consultable bajo la Functional Source License (FSL-1.1-ALv2), no una licencia de código abierto OSI."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en el sitio del creador y la ficha de la App Store, consultados el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido M1K3."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar M1K3",
        "content": [
          "**M1K3 se presenta como agente sin conexión, pero la búsqueda web viene activada por defecto y la página de privacidad del creador menciona errores en versiones anteriores a la 1.5; revisa los ajustes y tu versión antes de confiar en ella.**"
        ],
        "items": [
          "Lo que el titular no dice: el [título en la App Store](https://apps.apple.com/es/app/m1k3-local-offline-ai-agent/id6780230835) dice «Local, Offline AI Agent», mientras que la [página de privacidad](https://m1k3.app/privacy) indica que la búsqueda web está activada por defecto para respuestas actuales, con un ajuste para desactivarla.",
          "Problemas conocidos: según el creador, antes de la versión 1.5 el texto de un archivo adjunto podía llegar a la búsqueda web o al Private Cloud Compute de Apple, y los controles de contenido en iPhone y iPad no desactivaban la búsqueda web ni ajustaban el tono para menores; actualiza a la 1.5 o posterior.",
          "Cuidado: la página de privacidad dice que los almacenes de conocimiento y memoria no se cifran por separado y se apoyan en el entorno aislado de la app y el cifrado de disco del dispositivo; los registros de llamadas guardados están cifrados según el creador.",
          "Límite: exige macOS, iOS o iPadOS 26 o posterior con Apple silicon, así que los Mac y iPhone más antiguos quedan fuera, y el modelo Gemma grande está pensado para Mac con 16 GB o más.",
          "Alternativas: [Locally AI](/es/power-local-llm/locally-ai-review), [Enclave AI](/es/power-local-llm/enclave-ai-review) o [Enchanted](/es/power-local-llm/enchanted-review). Lo que añade esta página: la búsqueda web activada por defecto, la revelación sobre versiones anteriores a 1.5 y los requisitos en un solo lugar."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado M1K3."
      },
      "overview": {
        "id": "what-is-m1k3",
        "title": "¿Qué es M1K3?",
        "content": [
          "**M1K3 es un asistente de IA en el dispositivo para equipos Apple que reúne, según su sitio, chat, voz, búsqueda en documentos, notas de llamadas y un servidor local.** Ejecuta modelos como Apple Foundation Models, Qwen y Gemma en el Mac o el iPhone, y el creador dice que no tiene servidores propios.",
          "El vendedor en la App Store es Round Tower Software Studios Limited y el sitio nombra a Round Tower Software Ltd; la política de privacidad indica una sociedad registrada en Irlanda y cita a la autoridad irlandesa de protección de datos, por eso PromptQuorum muestra una bandera de Irlanda."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**M1K3 se instala desde la Mac App Store y como DMG firmado en GitHub Releases; el creador menciona también Homebrew y TestFlight.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Mac, iPhone, iPad",
            "Cómo conseguirlo": "[App Store](https://apps.apple.com/es/app/m1k3-local-offline-ai-agent/id6780230835): gratis"
          },
          {
            "Opción": "Mac (directo)",
            "Cómo conseguirlo": "DMG firmado y notarizado en GitHub Releases"
          },
          {
            "Opción": "Mac (Homebrew)",
            "Cómo conseguirlo": "Cask indicado por el creador"
          },
          {
            "Opción": "Sitio del creador",
            "Cómo conseguirlo": "[m1k3.app](https://m1k3.app)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/Round-Tower/M1K3)"
          }
        ],
        "note": "Versión analizada: 1.6.2, publicada el 12 de diciembre de 2026 según la ficha de la [App Store](https://apps.apple.com/es/app/m1k3-local-offline-ai-agent/id6780230835) (primera versión el 11 de octubre de 2026). PromptQuorum no la instaló."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**M1K3 necesita macOS, iOS o iPadOS 26 o posterior en un dispositivo con Apple silicon, más espacio para cada modelo que descargues.**"
        ],
        "columns": [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Sistema",
            "Qué dicen las fuentes": "macOS, iOS o iPadOS 26 o posterior"
          },
          {
            "Elemento": "Chip",
            "Qué dicen las fuentes": "Apple silicon (M1 o posterior)"
          },
          {
            "Elemento": "Modelo Mini",
            "Qué dicen las fuentes": "Modelo integrado de Apple o descarga pequeña"
          },
          {
            "Elemento": "Modelo Lil",
            "Qué dicen las fuentes": "Qwen3.5 4B, unos 3 GB; lee imágenes"
          },
          {
            "Elemento": "Modelo Big",
            "Qué dicen las fuentes": "Gemma 4 12B, unos 6,7 GB; Mac con 16 GB o más"
          },
          {
            "Elemento": "Internet",
            "Qué dicen las fuentes": "Para descargas, actualizaciones y búsqueda web"
          }
        ],
        "note": "Según el creador, Lil funciona sin conexión en un iPhone o iPad con 8 GB de memoria; en un Mac sin Apple Intelligence, el modelo Mini descarga una pequeña versión de reserva al primer inicio."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Cada punto de abajo es una declaración del creador en su sitio, su página de privacidad o el texto de la App Store; ninguno se ha probado.**"
        ],
        "items": [
          "**Voz.** Reconocimiento de voz de Apple o WhisperKit opcional, y síntesis de voz con Kokoro.",
          "**Conocimiento y memoria.** Un grafo de conocimiento personal y una búsqueda en documentos que, según el creador, se indexan y consultan en el dispositivo.",
          "**Notas de llamadas.** Grabación y resúmenes solo con consentimiento; el registro guardado se cifra con una clave del llavero, según el creador.",
          "**Herramientas web.** Un agente con búsqueda web y lectura de páginas tras un ajuste de privacidad; activado por defecto.",
          "**Servidor local.** Un servidor MCP en 127.0.0.1 y una API local compatible con OpenAI en el Mac, ambos desactivados por defecto, la API con su propia clave.",
          "**Brain at Home.** Permite que un iPhone use el modelo de un Mac de la misma red, emparejado con un código QR.",
          "**Look.** En iPhone y iPad, la cámara permite que un modelo describa lo que le muestras.",
          "**Idiomas.** El alemán, el francés, el español y el portugués de Brasil llegaron con la versión 1.5, según el texto de la App Store.",
          "**Private Cloud Compute.** Un modelo en la nube de Apple opcional, desactivado por defecto, con una hoja de consentimiento la primera vez."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El creador dice que M1K3 no tiene cuenta, telemetría ni analítica, y que las conversaciones, los documentos y los recuerdos permanecen en el entorno aislado de la app en el dispositivo.** La red se usa para descargar modelos de Hugging Face y GitHub, para la búsqueda web mediante DuckDuckGo y Wikipedia, para las actualizaciones y para el Private Cloud Compute de Apple solo si lo activas.",
          "La búsqueda web viene activada por defecto y un ajuste la desactiva. Según la página de privacidad, un chat con archivo adjunto mantiene la web desactivada desde la versión 1.5, y los errores anteriores figuran en «What did we get wrong?». El sitio está alojado en Netlify y la política dice que no usa cookies."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del creador, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red ni la etiqueta de privacidad de la App Store."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Dueños de Mac e iPhone con versión 26 o posterior** que quieren un asistente gratuito en el dispositivo y desactivan sin problema la búsqueda web.",
          "**Aficionados** que quieren una API local compatible con OpenAI o un servidor MCP en el Mac sin línea de comandos.",
          "**Quienes leen código:** el código es público, así que las declaraciones de privacidad pueden revisarlas quienes tengan los conocimientos."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Velocidad y calidad.** Las fuentes no publican ningún benchmark y PromptQuorum no ejecutó ninguno.",
          "**Afirmaciones de privacidad y de uso sin conexión.** Las declaraciones del creador no se probaron y no se inspeccionó ningún tráfico.",
          "**Cifrado.** No se comprobó el cifrado de los registros de llamadas, y la página de privacidad dice que los demás almacenes no se cifran por separado.",
          "**Licencias de los modelos.** Los modelos vienen de repositorios de terceros; PromptQuorum no revisó sus licencias.",
          "**Valoraciones.** La tienda muestra pocas valoraciones para un resumen, así que aquí no se resume la opinión de usuarios."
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
            "App": "[Locally AI](/es/power-local-llm/locally-ai-review)",
            "Plataformas": "iPhone, Mac",
            "Precio / licencia": "Gratis / código cerrado",
            "Diferencia principal": "Ejecuta modelos en dispositivos Apple con MLX; sin código público"
          },
          {
            "App": "[Enclave AI](/es/power-local-llm/enclave-ai-review)",
            "Plataformas": "iPhone, Mac",
            "Precio / licencia": "Freemium / código cerrado",
            "Diferencia principal": "App híbrida con plan Pro de pago"
          },
          {
            "App": "[Enchanted](/es/power-local-llm/enchanted-review)",
            "Plataformas": "Mac, iPhone",
            "Precio / licencia": "Gratis / Apache 2.0",
            "Diferencia principal": "Cliente de código abierto para modelos servidos por Ollama"
          }
        ],
        "note": "Compara el precio, la licencia y las plataformas actuales en la página de cada app antes de elegir; ninguna se probó frente a M1K3."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿M1K3 funciona de verdad sin conexión?",
            "a": "Según el creador, el chat, la voz y la búsqueda en documentos funcionan sin conexión una vez descargados los modelos que quieras; la búsqueda web, las descargas y las actualizaciones necesitan red. PromptQuorum no probó el uso sin conexión."
          },
          {
            "q": "¿Cómo desactivo la búsqueda web en M1K3?",
            "a": "Según la página de privacidad, un ajuste en Ajustes, dentro de Privacidad, desactiva las herramientas web; entonces el agente no tiene ninguna herramienta web. PromptQuorum no comprobó el ajuste en la app."
          },
          {
            "q": "¿M1K3 cuesta algo?",
            "a": "La ficha de la App Store la muestra como gratuita, sin compras dentro de la app, y el sitio la llama «free for humans»; el sitio menciona una licencia Teams aparte."
          },
          {
            "q": "¿Qué versión de M1K3 corrigió el error de los archivos adjuntos?",
            "a": "Según la página de privacidad, los problemas hallados el 22 de noviembre de 2026 se corrigieron en la versión 1.5; la versión analizada aquí es la 1.6.2."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "M1K3 es un asistente gratuito, de código consultable y actualizado hace poco, para dispositivos Apple recientes, que reúne voz, búsqueda en documentos, notas de llamadas y un servidor local, y su creador publica una página de privacidad inusualmente detallada, con los errores de versiones anteriores incluidos. En contra, la búsqueda web viene activada por defecto pese a la etiqueta «sin conexión», exige la versión 26 y Apple silicon, los almacenes de conocimiento no se cifran por separado y ninguna declaración sobre velocidad, uso sin conexión o privacidad se probó aquí. Encaja con dueños de dispositivos Apple recientes que revisan primero los ajustes; quien tenga equipos más antiguos debería mirar las alternativas de arriba."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio del creador (m1k3.app)](https://m1k3.app) — funciones, vías de instalación y licencia, consultados el 25 de diciembre de 2026.",
          "[Página de privacidad de M1K3](https://m1k3.app/privacy) — actualizada el 22 de noviembre de 2026; arquitectura, uso de la red, errores revelados y política, consultada el 25 de diciembre de 2026.",
          "[M1K3 en la App Store](https://apps.apple.com/es/app/m1k3-local-offline-ai-agent/id6780230835) — descripción, requisitos e historial de versiones, consultados el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Locally AI](/es/power-local-llm/locally-ai-review) — una app gratuita para dispositivos Apple que ejecuta modelos con MLX.",
          "[Reseña de Enclave AI](/es/power-local-llm/enclave-ai-review) — un asistente híbrido para iPhone y Mac.",
          "[Reseña de Enchanted](/es/power-local-llm/enchanted-review) — un cliente de código abierto para Ollama.",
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
    "title": "Análise do M1K3: IA gratuita no aparelho com busca na web ativada por padrão",
    "seoTitle": "M1K3: IA grátis no aparelho, busca web ativada por padrão",
    "intro": "O M1K3 é um assistente de IA gratuito, com código consultável, para Mac, iPhone e iPad da Round Tower Software Ltd, uma empresa irlandesa, que executa seus modelos de linguagem no aparelho. Esta análise se baseia no [site do criador](https://m1k3.app), na página de privacidade (atualizada em 22 de novembro de 2026) e na ficha da App Store com a versão 1.6.2 (12 de dezembro de 2026), consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o M1K3.",
    "metaDescription": "Análise do M1K3: assistente de IA gratuito no aparelho para Mac e iPhone, de um criador irlandês. A busca na web vem ativada por padrão; privacidade.",
    "twitterDescription": "Análise do M1K3: IA gratuita no aparelho para Mac, iPhone e iPad. A busca na web vem ativada por padrão, e versões antigas tinham erros que o criador informa.",
    "audience": "Donos de Mac, iPhone e iPad que querem um assistente gratuito que rode no aparelho e precisam saber o que ainda vai para a internet, o que ele exige e sob qual licença é publicado.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise M1K3",
    "targetKeywords": [
      "análise m1k3",
      "m1k3 app",
      "m1k3 mac",
      "m1k3 privacidade",
      "m1k3 busca na web",
      "ia no aparelho mac iphone",
      "m1k3 vs ollama"
    ],
    "leadAnswerBlock": "**O M1K3 (versão 1.6.2) é um assistente de IA gratuito, com código consultável, para Macs com Apple silicon, iPhones e iPads que executa seus modelos no aparelho.** **Segundo sua página de privacidade, a busca na web é o único recurso de rede ativado por padrão, e um único ajuste a desativa.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O M1K3 envia algo para fora do aparelho por padrão?",
        "answer": "Segundo a página de privacidade do criador, o chat, a voz, a busca em documentos e o armazenamento rodam no aparelho; a rede é usada em quatro casos documentados: downloads de modelos que você pede, busca na web, atualizações pelo canal de instalação e o Private Cloud Compute da Apple somente se você o ativar. A busca na web vem ativada por padrão, e um ajuste a desativa.",
        "bullets": [
          "O criador não cita conta, telemetria nem análises; a PromptQuorum não verificou isso.",
          "A versão 1.5 corrigiu erros que o criador divulga: o texto de um arquivo anexado podia chegar à busca na web, e os controles de conteúdo no iPhone e no iPad não a desativavam.",
          "Requisitos: macOS, iOS ou iPadOS 26 ou posterior com Apple silicon (M1 ou posterior).",
          "Gratuito segundo a ficha da App Store; o código é consultável sob a Functional Source License."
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
        "label": "Antes de instalar o M1K3",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o M1K3?",
        "anchor": "what-is-m1k3"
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
            "text": "O M1K3 é um app gratuito para aparelhos Apple que executa modelos de linguagem abertos e da Apple no aparelho, com voz, busca em documentos e um servidor local opcional para outros apps."
          },
          {
            "type": "plain-terms",
            "text": "Você o instala pela Mac App Store, começa com um modelo pequeno e adiciona maiores depois; segundo o criador, só vai para a internet o que é preciso para downloads, atualizações, busca na web e, se você escolher, o Private Cloud Compute da Apple."
          }
        ],
        "items": [
          "Manutenção: a versão 1.6.2 saiu em 12 de dezembro de 2026 segundo a ficha da App Store, então nenhum aviso de projeto abandonado se aplica.",
          "Custo: gratuito segundo a ficha, sem compras no app; o criador menciona uma licença Teams separada.",
          "Plataformas: Mac, iPhone e iPad, todos na versão 26 ou posterior e Apple silicon; sem versão para Windows, Linux ou Android.",
          "Privacidade: segundo o criador, sem conta, telemetria nem análises, mas a busca na web vem ativada por padrão.",
          "Licença: código consultável sob a Functional Source License (FSL-1.1-ALv2), não uma licença de código aberto da OSI."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no site do criador e na ficha da App Store, consultados em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o M1K3."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o M1K3",
        "content": [
          "**O M1K3 se apresenta como agente offline, mas a busca na web vem ativada por padrão e a página de privacidade do criador cita erros em versões anteriores à 1.5; confira os ajustes e a sua versão antes de depender dele.**"
        ],
        "items": [
          "O que o título não diz: o [título na App Store](https://apps.apple.com/br/app/m1k3-local-offline-ai-agent/id6780230835) é \"Local, Offline AI Agent\", enquanto a [página de privacidade](https://m1k3.app/privacy) diz que a busca na web vem ativada por padrão para respostas atuais, com um ajuste para desativá-la.",
          "Problemas conhecidos: segundo o criador, antes da versão 1.5 o texto de um arquivo anexado podia chegar à busca na web ou ao Private Cloud Compute da Apple, e os controles de conteúdo no iPhone e no iPad não desativavam a busca na web nem ajustavam o tom para os mais jovens; atualize para a 1.5 ou posterior.",
          "Cuidado: a página de privacidade diz que os armazenamentos de conhecimento e memória não são criptografados separadamente e dependem do sandbox do app e da criptografia de disco do aparelho; os registros de chamadas salvos são criptografados, segundo o criador.",
          "Limite: exige macOS, iOS ou iPadOS 26 ou posterior com Apple silicon, então Macs e iPhones mais antigos ficam de fora, e o modelo Gemma maior é pensado para Macs com 16 GB ou mais.",
          "Alternativas: [Locally AI](/pt/power-local-llm/locally-ai-review), [Enclave AI](/pt/power-local-llm/enclave-ai-review) ou [Enchanted](/pt/power-local-llm/enchanted-review). O que esta página acrescenta: a busca na web ativada por padrão, a divulgação sobre versões anteriores à 1.5 e os requisitos num só lugar."
        ],
        "note": "Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o M1K3."
      },
      "overview": {
        "id": "what-is-m1k3",
        "title": "O que é o M1K3?",
        "content": [
          "**O M1K3 é um assistente de IA no aparelho para dispositivos Apple que reúne, segundo seu site, chat, voz, busca em documentos, notas de chamadas e um servidor local.** Ele executa modelos como Apple Foundation Models, Qwen e Gemma no Mac ou no iPhone, e o criador diz não ter servidores próprios.",
          "O vendedor na App Store é a Round Tower Software Studios Limited e o site cita a Round Tower Software Ltd; a política de privacidade diz que a empresa é registrada na Irlanda e cita a autoridade irlandesa de proteção de dados, por isso a PromptQuorum mostra uma bandeira da Irlanda."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O M1K3 se instala pela Mac App Store e como DMG assinado no GitHub Releases; o criador cita também Homebrew e TestFlight.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Mac, iPhone, iPad",
            "Como obter": "[App Store](https://apps.apple.com/br/app/m1k3-local-offline-ai-agent/id6780230835): grátis"
          },
          {
            "Opção": "Mac (direto)",
            "Como obter": "DMG assinado e notarizado no GitHub Releases"
          },
          {
            "Opção": "Mac (Homebrew)",
            "Como obter": "Cask indicado pelo criador"
          },
          {
            "Opção": "Site do criador",
            "Como obter": "[m1k3.app](https://m1k3.app)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/Round-Tower/M1K3)"
          }
        ],
        "note": "Versão analisada: 1.6.2, lançada em 12 de dezembro de 2026 segundo a ficha da [App Store](https://apps.apple.com/br/app/m1k3-local-offline-ai-agent/id6780230835) (primeira versão em 11 de outubro de 2026). A PromptQuorum não a instalou."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**O M1K3 precisa de macOS, iOS ou iPadOS 26 ou posterior em um aparelho com Apple silicon, mais espaço para cada modelo baixado.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Sistema",
            "O que dizem as fontes": "macOS, iOS ou iPadOS 26 ou posterior"
          },
          {
            "Item": "Chip",
            "O que dizem as fontes": "Apple silicon (M1 ou posterior)"
          },
          {
            "Item": "Modelo Mini",
            "O que dizem as fontes": "Modelo embutido da Apple ou download pequeno"
          },
          {
            "Item": "Modelo Lil",
            "O que dizem as fontes": "Qwen3.5 4B, cerca de 3 GB; lê imagens"
          },
          {
            "Item": "Modelo Big",
            "O que dizem as fontes": "Gemma 4 12B, cerca de 6,7 GB; Mac com 16 GB ou mais"
          },
          {
            "Item": "Internet",
            "O que dizem as fontes": "Para downloads, atualizações e busca na web"
          }
        ],
        "note": "Segundo o criador, o Lil roda offline em um iPhone ou iPad com 8 GB de memória; em um Mac sem Apple Intelligence, o modelo Mini baixa uma pequena versão substituta na primeira execução."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Cada item abaixo é uma declaração do criador em seu site, na página de privacidade ou no texto da App Store; nenhum foi testado.**"
        ],
        "items": [
          "**Voz.** Reconhecimento de fala da Apple ou WhisperKit opcional, e síntese de voz com Kokoro.",
          "**Conhecimento e memória.** Um grafo de conhecimento pessoal e uma busca em documentos que, segundo o criador, são indexados e consultados no aparelho.",
          "**Notas de chamadas.** Gravação e resumos só com consentimento; o registro salvo é criptografado com uma chave do Keychain, segundo o criador.",
          "**Ferramentas web.** Um agente com busca na web e leitura de páginas atrás de um ajuste de privacidade; ativado por padrão.",
          "**Servidor local.** Um servidor MCP em 127.0.0.1 e uma API local compatível com a OpenAI no Mac, ambos desativados por padrão, a API com chave própria.",
          "**Brain at Home.** Permite que um iPhone use o modelo de um Mac na mesma rede, pareado por QR code.",
          "**Look.** No iPhone e no iPad, a câmera permite que um modelo descreva o que você mostra.",
          "**Idiomas.** Alemão, francês, espanhol e português do Brasil chegaram com a versão 1.5, segundo o texto da App Store.",
          "**Private Cloud Compute.** Um modelo em nuvem da Apple opcional, desativado por padrão, com uma tela de consentimento na primeira vez."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O criador diz que o M1K3 não tem conta, telemetria nem análises, e que conversas, documentos e memórias ficam no sandbox do app no aparelho.** A rede é usada para baixar modelos do Hugging Face e do GitHub, para a busca na web via DuckDuckGo e Wikipédia, para atualizações e para o Private Cloud Compute da Apple somente se você o ativar.",
          "A busca na web vem ativada por padrão, e um ajuste a desativa. Segundo a página de privacidade, um chat com arquivo anexado mantém a web desligada desde a versão 1.5, e os erros anteriores estão em \"What did we get wrong?\". O site fica na Netlify, e a política diz que ele não define cookies."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do criador, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede nem o rótulo de privacidade da App Store."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Donos de Mac e iPhone com a versão 26 ou posterior** que querem um assistente gratuito no aparelho e desativam a busca na web sem problema.",
          "**Entusiastas** que querem uma API local compatível com a OpenAI ou um servidor MCP no Mac sem linha de comando.",
          "**Quem lê código-fonte:** o código é público, então as declarações de privacidade podem ser conferidas por quem tem o conhecimento."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Velocidade e qualidade.** As fontes não publicam nenhum benchmark e a PromptQuorum não executou nenhum.",
          "**Afirmações de privacidade e de uso offline.** As declarações do criador não foram testadas e nenhum tráfego foi inspecionado.",
          "**Criptografia.** A criptografia dos registros de chamadas não foi verificada, e a página de privacidade diz que os demais armazenamentos não são criptografados separadamente.",
          "**Licenças dos modelos.** Os modelos vêm de repositórios de terceiros; a PromptQuorum não revisou suas licenças.",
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
            "App": "[Locally AI](/pt/power-local-llm/locally-ai-review)",
            "Plataformas": "iPhone, Mac",
            "Preço / licença": "Grátis / código fechado",
            "Diferença principal": "Executa modelos em aparelhos Apple com MLX; sem fonte pública"
          },
          {
            "App": "[Enclave AI](/pt/power-local-llm/enclave-ai-review)",
            "Plataformas": "iPhone, Mac",
            "Preço / licença": "Freemium / código fechado",
            "Diferença principal": "App híbrido com plano Pro pago"
          },
          {
            "App": "[Enchanted](/pt/power-local-llm/enchanted-review)",
            "Plataformas": "Mac, iPhone",
            "Preço / licença": "Grátis / Apache 2.0",
            "Diferença principal": "Cliente de código aberto para modelos servidos pelo Ollama"
          }
        ],
        "note": "Compare preço, licença e plataformas atuais na página de cada app antes de escolher; nenhum deles foi testado contra o M1K3."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O M1K3 funciona mesmo offline?",
            "a": "Segundo o criador, chat, voz e busca em documentos funcionam sem conexão depois que os modelos desejados são baixados; busca na web, downloads e atualizações precisam de rede. A PromptQuorum não testou o uso offline."
          },
          {
            "q": "Como desativo a busca na web no M1K3?",
            "a": "Segundo a página de privacidade, um ajuste em Ajustes, em Privacidade, desativa as ferramentas web; com ele desligado o agente não tem nenhuma ferramenta web. A PromptQuorum não verificou o ajuste no app."
          },
          {
            "q": "O M1K3 custa alguma coisa?",
            "a": "A ficha da App Store o mostra como gratuito, sem compras no app, e o site diz \"free for humans\"; o site menciona uma licença Teams separada."
          },
          {
            "q": "Qual versão do M1K3 corrigiu o erro dos arquivos anexados?",
            "a": "Segundo a página de privacidade, os problemas encontrados em 22 de novembro de 2026 foram corrigidos na versão 1.5; a versão analisada aqui é a 1.6.2."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O M1K3 é um assistente gratuito, com código consultável e atualizado há pouco, para aparelhos Apple recentes, que reúne voz, busca em documentos, notas de chamadas e um servidor local, e seu criador publica uma página de privacidade incomumente detalhada, com os erros de versões anteriores incluídos. Em contrapartida, a busca na web vem ativada por padrão apesar do rótulo \"offline\", ele exige a versão 26 e Apple silicon, os armazenamentos de conhecimento não são criptografados separadamente e nenhuma declaração sobre velocidade, uso offline ou privacidade foi testada aqui. Serve a donos de aparelhos Apple recentes que conferem os ajustes primeiro; quem tem equipamentos mais antigos deve olhar as alternativas acima."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do criador (m1k3.app)](https://m1k3.app) — recursos, formas de instalação e licença, consultados em 25 de dezembro de 2026.",
          "[Página de privacidade do M1K3](https://m1k3.app/privacy) — atualizada em 22 de novembro de 2026; arquitetura, uso da rede, erros divulgados e política, consultada em 25 de dezembro de 2026.",
          "[M1K3 na App Store](https://apps.apple.com/br/app/m1k3-local-offline-ai-agent/id6780230835) — descrição, requisitos e histórico de versões, consultados em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Locally AI](/pt/power-local-llm/locally-ai-review) — um app gratuito para aparelhos Apple que executa modelos com MLX.",
          "[Análise do Enclave AI](/pt/power-local-llm/enclave-ai-review) — um assistente híbrido para iPhone e Mac.",
          "[Análise do Enchanted](/pt/power-local-llm/enchanted-review) — um cliente de código aberto para o Ollama.",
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
    "title": "M1K3レビュー：端末内で動く無料AI、Web検索は初期設定でオン",
    "seoTitle": "M1K3：端末内で動く無料AI、Web検索は初期オン",
    "intro": "M1K3は、アイルランドの会社Round Tower Software Ltdが公開する、Mac・iPhone・iPad向けの無料でソースが閲覧できるAIアシスタントで、言語モデルを端末内で実行します。このレビューは[開発元サイト](https://m1k3.app)、プライバシーページ（2026年11月22日更新）、バージョン1.6.2（2026年12月12日）のApp Store掲載情報に基づき、2026年12月25日に確認したものです。PromptQuorumはM1K3をインストールも試用もしていません。",
    "metaDescription": "M1K3のレビュー。アイルランドの開発元が出すMac・iPhone向けの無料の端末内AIアシスタント。Web検索は初期設定でオン。必要環境とプライバシーを整理します。",
    "twitterDescription": "M1K3のレビュー。Mac・iPhone・iPad向けの無料の端末内AI。Web検索は初期設定でオンで、旧バージョンの不具合は開発元が公表しています。",
    "audience": "端末内で動く無料のアシスタントを探すMac・iPhone・iPadの利用者で、それでも通信に出るもの、必要な環境、ライセンスを知りたい方。",
    "readTime": "7分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "M1K3レビュー",
    "targetKeywords": [
      "m1k3 レビュー",
      "m1k3 アプリ",
      "m1k3 mac",
      "m1k3 プライバシー",
      "m1k3 web検索",
      "端末内AI mac iphone",
      "m1k3 vs ollama"
    ],
    "leadAnswerBlock": "**M1K3（バージョン1.6.2）は、Apple siliconのMac、iPhone、iPad向けの無料でソースが閲覧できるAIアシスタントで、モデルを端末内で実行します。** **プライバシーページによると、初期設定でオンのネットワーク機能はWeb検索だけで、設定のスイッチ1つでオフにできます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "M1K3は初期設定で端末の外に何かを送りますか？",
        "answer": "開発元のプライバシーページによると、チャット、音声、書類検索、保存は端末内で行われ、ネットワークを使うのは4つの記載された場合だけです。依頼したモデルのダウンロード、Web検索、インストール元経由の更新、そしてオンにした場合に限りAppleのPrivate Cloud Computeです。Web検索は初期設定でオンで、設定のスイッチ1つでオフにできます。",
        "bullets": [
          "開発元はアカウント、テレメトリ、分析を挙げていません。PromptQuorumは確認していません。",
          "バージョン1.5で、開発元が公表した不具合が修正されました。添付ファイルのテキストがWeb検索に届くことがあり、iPhoneとiPadのコンテンツ制限ではWeb検索がオフになりませんでした。",
          "必要環境：Apple silicon（M1以降）でmacOS、iOS、iPadOSの26以降。",
          "App Storeの掲載では無料で、コードはFunctional Source Licenseで閲覧できます。"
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
        "label": "M1K3をインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "M1K3とは",
        "anchor": "what-is-m1k3"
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
            "text": "M1K3は、オープンなモデルとAppleのモデルを端末内で実行するAppleデバイス向けの無料アプリで、音声、書類検索、他のアプリ向けの任意のローカルサーバを備えます。"
          },
          {
            "type": "plain-terms",
            "text": "Mac App Storeから入れ、まず小さなモデルで始めて後から大きなモデルを追加します。開発元によると、通信に出るのはダウンロード、更新、Web検索、そして選んだ場合のAppleのPrivate Cloud Computeだけです。"
          }
        ],
        "items": [
          "更新状況：App Storeの掲載ではバージョン1.6.2が2026年12月12日に公開されており、放置プロジェクトの警告は出ません。",
          "費用：掲載では無料でアプリ内課金なし。開発元は別途Teams向けライセンスを挙げています。",
          "対応：Mac、iPhone、iPadで、いずれもバージョン26以降とApple silicon。Windows、Linux、Android版はありません。",
          "プライバシー：開発元によるとアカウント、テレメトリ、分析はありませんが、Web検索は初期設定でオンです。",
          "ライセンス：Functional Source License（FSL-1.1-ALv2）のソース閲覧可能で、OSIのオープンソースではありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "このレビューは開発元サイトとApp Store掲載に基づき、2026年12月25日に確認しました。PromptQuorumはM1K3をインストール、実行、計測していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "M1K3をインストールする前に",
        "content": [
          "**M1K3はオフラインのエージェントを名乗りますが、Web検索は初期設定でオンで、開発元自身のプライバシーページが1.5より前の不具合を挙げています。頼る前に設定とバージョンを確認してください。**"
        ],
        "items": [
          "見出しが触れていないこと：[App Storeの名称](https://apps.apple.com/jp/app/m1k3-local-offline-ai-agent/id6780230835)は「Local, Offline AI Agent」ですが、[プライバシーページ](https://m1k3.app/privacy)は、答えを最新にするためWeb検索が初期設定でオンで、設定のスイッチでオフにできると述べています。",
          "既知の問題：開発元によると、バージョン1.5より前は添付ファイルのテキストがWeb検索やAppleのPrivate Cloud Computeに届くことがあり、iPhoneとiPadのコンテンツ制限はWeb検索をオフにせず、若年向けの口調調整も行いませんでした。1.5以降に更新してください。",
          "注意：プライバシーページによると、知識と記憶の保存領域は個別に暗号化されず、アプリのサンドボックスと端末のディスク暗号化に頼っています。保存された通話記録は開発元によると暗号化されます。",
          "制約：Apple siliconでmacOS、iOS、iPadOSの26以降が必要なので、古いMacやiPhoneは対象外です。大きなGemmaモデルは16GB以上のMac向けです。",
          "代替候補：[Locally AI](/ja/power-local-llm/locally-ai-review)、[Enclave AI](/ja/power-local-llm/enclave-ai-review)、[Enchanted](/ja/power-local-llm/enchanted-review)。このページが補うもの：初期オンのWeb検索、1.5より前の公表内容、必要環境を一か所にまとめた点。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはM1K3をインストールも試用もしていません。"
      },
      "overview": {
        "id": "what-is-m1k3",
        "title": "M1K3とは",
        "content": [
          "**M1K3は、サイトによるとチャット、音声、書類検索、通話メモ、ローカルサーバをまとめたAppleデバイス向けの端末内AIアシスタントです。** Apple Foundation Models、Qwen、GemmaといったモデルをMacやiPhoneで実行し、開発元は自前のサーバを持たないと述べています。",
          "App Storeの販売元はRound Tower Software Studios Limitedで、サイトはRound Tower Software Ltdと記しています。プライバシーポリシーはアイルランドで登記された会社であり、アイルランドのデータ保護委員会を挙げているため、PromptQuorumはアイルランドの旗を表示します。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**M1K3はMac App Storeと、GitHub Releasesの署名済みDMGから入手でき、開発元はHomebrewとTestFlightも挙げています。**"
        ],
        "columns": [
          "方法",
          "入手先"
        ],
        "rows": [
          {
            "方法": "Mac、iPhone、iPad",
            "入手先": "[App Store](https://apps.apple.com/jp/app/m1k3-local-offline-ai-agent/id6780230835)：無料"
          },
          {
            "方法": "Mac（直接）",
            "入手先": "GitHub Releasesの署名・公証済みDMG"
          },
          {
            "方法": "Mac（Homebrew）",
            "入手先": "開発元が挙げるCask"
          },
          {
            "方法": "開発元サイト",
            "入手先": "[m1k3.app](https://m1k3.app)"
          },
          {
            "方法": "ソースコード",
            "入手先": "[GitHub](https://github.com/Round-Tower/M1K3)"
          }
        ],
        "note": "確認したバージョン：1.6.2。[App Store](https://apps.apple.com/jp/app/m1k3-local-offline-ai-agent/id6780230835)の掲載では2026年12月12日に公開（初回公開は2026年10月11日）。PromptQuorumはインストールしていません。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "必要環境",
        "content": [
          "**M1K3にはApple silicon搭載の端末でmacOS、iOS、iPadOSの26以降と、ダウンロードするモデルごとの空き容量が必要です。**"
        ],
        "columns": [
          "項目",
          "情報源の内容"
        ],
        "rows": [
          {
            "項目": "システム",
            "情報源の内容": "macOS、iOS、iPadOSの26以降"
          },
          {
            "項目": "チップ",
            "情報源の内容": "Apple silicon（M1以降）"
          },
          {
            "項目": "Miniモデル",
            "情報源の内容": "Apple内蔵モデル、または小さなダウンロード"
          },
          {
            "項目": "Lilモデル",
            "情報源の内容": "Qwen3.5 4B、約3GB。画像を読める"
          },
          {
            "項目": "Bigモデル",
            "情報源の内容": "Gemma 4 12B、約6.7GB。16GB以上のMac"
          },
          {
            "項目": "インターネット",
            "情報源の内容": "ダウンロード、更新、Web検索に必要"
          }
        ],
        "note": "開発元によると、Lilは8GBメモリのiPhoneまたはiPadでオフライン動作します。Apple IntelligenceのないMacでは、Miniモデルとして初回起動時に小さな代替モデルをダウンロードします。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はいずれも開発元のサイト、プライバシーページ、App Store本文の記述で、試用はしていません。**"
        ],
        "items": [
          "**音声。** Appleの音声認識または任意のWhisperKitによる文字起こしと、Kokoroによる読み上げ。",
          "**知識と記憶。** 個人の知識グラフと書類検索で、開発元によると端末内でインデックスと検索を行います。",
          "**通話メモ。** 同意を前提とした録音と要約。保存された通話記録は、開発元によるとキーチェーンの鍵で暗号化されます。",
          "**Webツール。** Web検索とページ閲覧を行うエージェントで、プライバシーのスイッチの背後にあり、初期設定でオンです。",
          "**ローカルサーバ。** 127.0.0.1のMCPサーバと、MacのOpenAI互換ローカルAPI。どちらも初期設定でオフで、APIは専用キーが必要です。",
          "**Brain at Home。** 同じネットワーク上のMacのモデルをiPhoneが使えるようにし、QRコードでペアリングします。",
          "**Look。** iPhoneとiPadで、カメラを向けたものをモデルが説明します。",
          "**言語。** ドイツ語、フランス語、スペイン語、ブラジルポルトガル語は、App Store本文によるとバージョン1.5で追加されました。",
          "**Private Cloud Compute。** 任意のAppleクラウドモデルで、初期設定はオフ。初回に同意画面が出ます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**開発元によると、M1K3にはアカウント、テレメトリ、分析がなく、会話、書類、記憶は端末内のアプリのサンドボックスに残ります。** ネットワークは、Hugging FaceとGitHubからのモデルダウンロード、DuckDuckGoとWikipediaを通じたWeb検索、更新、そしてオンにした場合に限りAppleのPrivate Cloud Computeに使われます。",
          "Web検索は初期設定でオンで、設定のスイッチでオフにできます。プライバシーページによると、添付ファイル付きのチャットはバージョン1.5以降Webをオフに保ち、以前の不具合は「What did we get wrong?」に載っています。サイトはNetlifyで運営され、ポリシーではクッキーを設定しないとされています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発元の主張であり、監査結果ではありません。PromptQuorumはネットワーク通信もApp Storeのプライバシー表示も調べていません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "こんな人向け",
        "items": [
          "**バージョン26以降のMacやiPhoneを持つ人**で、端末内で動く無料のアシスタントが欲しく、Web検索のオフに抵抗がない人。",
          "**試行錯誤が好きな人**で、コマンドラインなしでMac上のOpenAI互換ローカルAPIやMCPサーバを使いたい人。",
          "**ソースを読める人。** コードが公開されているので、技術のある人がプライバシーの主張を確かめられます。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**速度と品質。** 情報源はベンチマークを公開しておらず、PromptQuorumも計測していません。",
          "**プライバシーとオフラインの主張。** 開発元の記述は試しておらず、通信も調べていません。",
          "**暗号化。** 通話記録の暗号化は確認しておらず、プライバシーページは他の保存領域は個別に暗号化されないとしています。",
          "**モデルのライセンス。** モデルは第三者のリポジトリ由来で、PromptQuorumはライセンスを確認していません。",
          "**評価。** ストアの評価数が少なく概要が出ないため、ユーザーの声はここでは要約していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "アプリ",
          "対応",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Locally AI](/ja/power-local-llm/locally-ai-review)",
            "対応": "iPhone、Mac",
            "価格／ライセンス": "無料／クローズドソース",
            "主な違い": "MLXでAppleデバイス上でモデルを実行。ソースは非公開"
          },
          {
            "アプリ": "[Enclave AI](/ja/power-local-llm/enclave-ai-review)",
            "対応": "iPhone、Mac",
            "価格／ライセンス": "基本無料／クローズドソース",
            "主な違い": "有料のProプランがあるハイブリッド型アプリ"
          },
          {
            "アプリ": "[Enchanted](/ja/power-local-llm/enchanted-review)",
            "対応": "Mac、iPhone",
            "価格／ライセンス": "無料／Apache 2.0",
            "主な違い": "Ollamaが提供するモデル向けのオープンソースクライアント"
          }
        ],
        "note": "選ぶ前に、各アプリのページで最新の価格、ライセンス、対応環境を比べてください。いずれもM1K3と比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "M1K3は本当にオフラインで動きますか？",
            "a": "開発元によると、必要なモデルをダウンロードしたあとは、チャット、音声、書類検索は接続なしで動きます。Web検索、ダウンロード、更新にはネットワークが必要です。PromptQuorumはオフライン利用を試していません。"
          },
          {
            "q": "M1K3でWeb検索をオフにするには？",
            "a": "プライバシーページによると、設定のプライバシーにあるスイッチ1つでWebツールがオフになり、オフならエージェントはWebツールを一切持ちません。PromptQuorumはアプリ内の設定を確認していません。"
          },
          {
            "q": "M1K3は有料ですか？",
            "a": "App Storeの掲載では無料でアプリ内課金なしと表示され、サイトは「free for humans」としています。サイトには別途Teams向けライセンスの記載があります。"
          },
          {
            "q": "添付ファイルの不具合を直したのはどのバージョンですか？",
            "a": "プライバシーページによると、2026年11月22日に見つかった問題はバージョン1.5で修正されました。ここで確認したのは1.6.2です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "M1K3は、最近更新された無料でソース閲覧可能のアシスタントで、新しいAppleデバイス向けに音声、書類検索、通話メモ、ローカルサーバをまとめ、開発元は旧バージョンの不具合まで載せた異例に詳しいプライバシーページを公開しています。一方で、「オフライン」と名乗りながらWeb検索は初期設定でオンで、バージョン26とApple siliconが必要、知識の保存領域は個別に暗号化されず、速度、オフライン、プライバシーの主張はここでは試していません。新しいAppleデバイスを持ち、先に設定を確認する人に向きます。古い機器の人は上の代替を見てください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[開発元サイト（m1k3.app）](https://m1k3.app) — 機能、インストール方法、ライセンス。2026年12月25日に確認。",
          "[M1K3のプライバシーページ](https://m1k3.app/privacy) — 2026年11月22日更新。設計、ネットワークの利用、公表された不具合、ポリシー。2026年12月25日に確認。",
          "[App StoreのM1K3](https://apps.apple.com/jp/app/m1k3-local-offline-ai-agent/id6780230835) — 説明、必要環境、バージョン履歴。2026年12月25日に確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Locally AIレビュー](/ja/power-local-llm/locally-ai-review) — MLXでモデルを動かす、Appleデバイス向けの無料アプリ。",
          "[Enclave AIレビュー](/ja/power-local-llm/enclave-ai-review) — iPhoneとMac向けのハイブリッド型アシスタント。",
          "[Enchantedレビュー](/ja/power-local-llm/enchanted-review) — Ollama向けのオープンソースクライアント。",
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
    "title": "M1K3 评测：设备端免费 AI，联网搜索默认开启",
    "seoTitle": "M1K3 评测：设备端免费 AI，联网搜索默认开启",
    "intro": "M1K3 是爱尔兰公司 Round Tower Software Ltd 推出的面向 Mac、iPhone 和 iPad 的免费、源码可查看的 AI 助手，语言模型在设备上运行。本评测依据[开发者网站](https://m1k3.app)、其隐私页面（2026 年 11 月 22 日更新）以及版本 1.6.2（2026 年 12 月 12 日）的 App Store 页面，核对于 2026 年 12 月 25 日；PromptQuorum 没有安装或测试过 M1K3。",
    "metaDescription": "M1K3 评测：爱尔兰开发者推出的 Mac 和 iPhone 免费设备端 AI 助手。联网搜索默认开启，并列出运行要求、隐私情况和替代方案。",
    "twitterDescription": "M1K3 评测：面向 Mac、iPhone 和 iPad 的免费设备端 AI。联网搜索默认开启，旧版本的问题开发者已公开说明。",
    "audience": "想要在设备上运行的免费助手的 Mac、iPhone 和 iPad 用户，需要了解哪些内容仍会联网、有什么要求以及采用什么许可。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "M1K3 评测",
    "targetKeywords": [
      "m1k3 评测",
      "m1k3 应用",
      "m1k3 mac",
      "m1k3 隐私",
      "m1k3 联网搜索",
      "设备端 AI mac iphone",
      "m1k3 vs ollama"
    ],
    "leadAnswerBlock": "**M1K3（版本 1.6.2）是面向 Apple 芯片 Mac、iPhone 和 iPad 的免费、源码可查看的 AI 助手，模型在设备上运行。** **据其隐私页面，默认开启的网络功能只有联网搜索，在设置中用一个开关即可关闭。**",
    "quickAnswerTop": {
      "zh": {
        "question": "M1K3 默认会把东西发送到设备之外吗？",
        "answer": "据开发者的隐私页面，聊天、语音、文档搜索和存储都在设备上进行，网络只在四种已记载的情况下使用：你要求的模型下载、联网搜索、通过安装渠道的更新，以及仅在你开启时使用的 Apple Private Cloud Compute。联网搜索默认开启，设置中的一个开关即可关闭。",
        "bullets": [
          "开发者未提及账号、遥测或分析；PromptQuorum 未核实。",
          "版本 1.5 修复了开发者公开的问题：附件中的文字可能进入联网搜索，iPhone 和 iPad 上的内容控制也不会关闭联网搜索。",
          "运行要求：Apple 芯片（M1 或更新），macOS、iOS 或 iPadOS 26 及以上。",
          "据 App Store 页面免费；代码可在 Functional Source License 下查看。"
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
        "label": "安装 M1K3 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "M1K3 是什么？",
        "anchor": "what-is-m1k3"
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
            "text": "M1K3 是面向 Apple 设备的免费应用，在设备上运行开放模型和 Apple 模型，带有语音、文档搜索和供其他应用使用的可选本地服务器。"
          },
          {
            "type": "plain-terms",
            "text": "从 Mac App Store 安装，先用小模型，之后再添加更大的模型；据开发者称，只有下载、更新、联网搜索以及你选择时的 Apple Private Cloud Compute 才会联网。"
          }
        ],
        "items": [
          "维护情况：据 App Store 页面，版本 1.6.2 发布于 2026 年 12 月 12 日，因此不适用停止维护警告。",
          "费用：据页面免费，无应用内购买；开发者另列有 Teams 许可。",
          "平台：Mac、iPhone 和 iPad，均需 26 及以上版本和 Apple 芯片；没有 Windows、Linux 或 Android 版本。",
          "隐私：据开发者称没有账号、遥测和分析，但联网搜索默认开启。",
          "许可：Functional Source License（FSL-1.1-ALv2）下的源码可查看，不是 OSI 认证的开源许可。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据开发者网站和 App Store 页面，阅读于 2026 年 12 月 25 日。PromptQuorum 没有安装、运行或测量过 M1K3。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 M1K3 之前",
        "content": [
          "**M1K3 自称离线智能体，但联网搜索默认开启，开发者自己的隐私页面还列出了 1.5 之前版本的问题；依赖它之前请先检查设置和版本。**"
        ],
        "items": [
          "标题没有说的内容：[App Store 名称](https://apps.apple.com/us/app/m1k3-local-offline-ai-agent/id6780230835)是“Local, Offline AI Agent”，而[隐私页面](https://m1k3.app/privacy)说，为让回答保持最新，联网搜索默认开启，可在设置中用一个开关关闭。",
          "已知问题：据开发者称，版本 1.5 之前，附件中的文字可能进入联网搜索或 Apple 的 Private Cloud Compute，iPhone 和 iPad 上的内容控制不会关闭联网搜索，也不会为年轻用户调整语气；请更新到 1.5 或更新版本。",
          "注意：隐私页面说，知识和记忆存储没有单独加密，依赖应用沙盒和设备的磁盘加密；据开发者称，保存的通话记录已加密。",
          "限制：需要 Apple 芯片上的 macOS、iOS 或 iPadOS 26 及以上，旧款 Mac 和 iPhone 无法使用，较大的 Gemma 模型面向 16 GB 及以上的 Mac。",
          "替代方案：[Locally AI](/zh/power-local-llm/locally-ai-review)、[Enclave AI](/zh/power-local-llm/enclave-ai-review)、[Enchanted](/zh/power-local-llm/enchanted-review)。本页补充的内容：默认开启的联网搜索、1.5 之前的公开说明和运行要求集中在一处。"
        ],
        "note": "阅读于 2026 年 12 月 25 日；PromptQuorum 没有安装或测试过 M1K3。"
      },
      "overview": {
        "id": "what-is-m1k3",
        "title": "M1K3 是什么？",
        "content": [
          "**据其网站，M1K3 是面向 Apple 设备的设备端 AI 助手，集成聊天、语音、文档搜索、通话笔记和本地服务器。** 它在 Mac 或 iPhone 上运行 Apple Foundation Models、Qwen 和 Gemma 等模型，开发者称自己没有服务器。",
          "App Store 上的卖家是 Round Tower Software Studios Limited，网站写的是 Round Tower Software Ltd；隐私政策称公司在爱尔兰注册，并提到爱尔兰数据保护委员会，因此 PromptQuorum 显示爱尔兰旗帜。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**M1K3 可通过 Mac App Store 安装，也可从 GitHub Releases 下载已签名的 DMG，开发者还列出了 Homebrew 和 TestFlight。**"
        ],
        "columns": [
          "方式",
          "获取途径"
        ],
        "rows": [
          {
            "方式": "Mac、iPhone、iPad",
            "获取途径": "[App Store](https://apps.apple.com/us/app/m1k3-local-offline-ai-agent/id6780230835)：免费"
          },
          {
            "方式": "Mac（直接下载）",
            "获取途径": "GitHub Releases 上已签名并公证的 DMG"
          },
          {
            "方式": "Mac（Homebrew）",
            "获取途径": "开发者列出的 Cask"
          },
          {
            "方式": "开发者网站",
            "获取途径": "[m1k3.app](https://m1k3.app)"
          },
          {
            "方式": "源代码",
            "获取途径": "[GitHub](https://github.com/Round-Tower/M1K3)"
          }
        ],
        "note": "评测版本：1.6.2，据 [App Store](https://apps.apple.com/us/app/m1k3-local-offline-ai-agent/id6780230835) 页面发布于 2026 年 12 月 12 日（首次发布为 2026 年 10 月 11 日）。PromptQuorum 没有安装它。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "运行要求",
        "content": [
          "**M1K3 需要 Apple 芯片设备上的 macOS、iOS 或 iPadOS 26 及以上，并为每个下载的模型留出空间。**"
        ],
        "columns": [
          "项目",
          "资料所述"
        ],
        "rows": [
          {
            "项目": "系统",
            "资料所述": "macOS、iOS 或 iPadOS 26 及以上"
          },
          {
            "项目": "芯片",
            "资料所述": "Apple 芯片（M1 或更新）"
          },
          {
            "项目": "Mini 模型",
            "资料所述": "Apple 内置模型，或小型下载"
          },
          {
            "项目": "Lil 模型",
            "资料所述": "Qwen3.5 4B，约 3 GB；可读图片"
          },
          {
            "项目": "Big 模型",
            "资料所述": "Gemma 4 12B，约 6.7 GB；16 GB 及以上的 Mac"
          },
          {
            "项目": "互联网",
            "资料所述": "用于下载、更新和联网搜索"
          }
        ],
        "note": "据开发者称，Lil 可在 8 GB 内存的 iPhone 或 iPad 上离线运行；在没有 Apple Intelligence 的 Mac 上，Mini 模型会在首次运行时下载一个小型替代模型。"
      },
      "features": {
        "id": "key-features",
        "title": "资料确认的功能",
        "content": [
          "**下列各项均为开发者在网站、隐私页面或 App Store 文字中的说法，没有一项经过测试。**"
        ],
        "items": [
          "**语音。** 使用 Apple 语音识别或可选的 WhisperKit 做语音转文字，用 Kokoro 做语音朗读。",
          "**知识与记忆。** 个人知识图谱和文档搜索，开发者称在设备上建立索引并检索。",
          "**通话笔记。** 经同意才录音并生成摘要；据开发者称，保存的通话记录用钥匙串中的密钥加密。",
          "**网络工具。** 带联网搜索和读取网页的智能体，受一个隐私开关控制；默认开启。",
          "**本地服务器。** 127.0.0.1 上的 MCP 服务器和 Mac 上兼容 OpenAI 的本地 API，默认均关闭，API 另需专用密钥。",
          "**Brain at Home。** 让 iPhone 使用同一网络中 Mac 上的模型，通过二维码配对。",
          "**Look。** 在 iPhone 和 iPad 上，用摄像头让模型描述你所指的内容。",
          "**语言。** 据 App Store 文字，德语、法语、西班牙语和巴西葡萄牙语在版本 1.5 加入。",
          "**Private Cloud Compute。** 可选的 Apple 云端模型，默认关闭，首次使用会出现同意页面。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**开发者称 M1K3 没有账号、遥测和分析，对话、文档和记忆都保留在设备上的应用沙盒中。** 网络用于从 Hugging Face 和 GitHub 下载模型，通过 DuckDuckGo 和维基百科联网搜索，以及更新；仅在你开启时才用到 Apple 的 Private Cloud Compute。",
          "联网搜索默认开启，设置中的一个开关即可关闭。据隐私页面，自版本 1.5 起带附件的聊天会保持联网关闭，此前的问题列在“What did we get wrong?”下。网站托管在 Netlify，政策称不设置 Cookie。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "这些是开发者的说法，不是审计结果。PromptQuorum 没有检查网络流量或 App Store 的隐私标签。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁使用",
        "items": [
          "**使用 26 及以上版本的 Mac 和 iPhone 用户**，想要在设备上运行的免费助手，并乐意关闭联网搜索。",
          "**爱折腾的用户**，想在 Mac 上不用命令行就拥有兼容 OpenAI 的本地 API 或 MCP 服务器。",
          "**会读源码的人：** 代码是公开的，有能力的人可以自行核对隐私说法。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**速度与质量。** 资料没有公布基准测试，PromptQuorum 也没有测量。",
          "**隐私和离线说法。** 开发者的说法未经测试，也没有检查网络流量。",
          "**加密。** 没有核实通话记录的加密，隐私页面说其他存储没有单独加密。",
          "**模型许可。** 模型来自第三方仓库，PromptQuorum 没有审查它们的许可。",
          "**评分。** 商店的评分太少，无法给出概览，因此这里不总结用户反馈。"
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
            "应用": "[Locally AI](/zh/power-local-llm/locally-ai-review)",
            "平台": "iPhone、Mac",
            "价格 / 许可": "免费 / 闭源",
            "主要区别": "用 MLX 在苹果设备上运行模型；源码不公开"
          },
          {
            "应用": "[Enclave AI](/zh/power-local-llm/enclave-ai-review)",
            "平台": "iPhone、Mac",
            "价格 / 许可": "免费增值 / 闭源",
            "主要区别": "带付费 Pro 套餐的混合型应用"
          },
          {
            "应用": "[Enchanted](/zh/power-local-llm/enchanted-review)",
            "平台": "Mac、iPhone",
            "价格 / 许可": "免费 / Apache 2.0",
            "主要区别": "面向 Ollama 提供模型的开源客户端"
          }
        ],
        "note": "选择前请在各应用自己的页面比较当前价格、许可和平台；这些应用都没有与 M1K3 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "M1K3 真的可以离线使用吗？",
            "a": "据开发者称，下载好所需模型后，聊天、语音和文档搜索无需联网即可运行；联网搜索、下载和更新需要网络。PromptQuorum 没有测试离线使用。"
          },
          {
            "q": "如何在 M1K3 中关闭联网搜索？",
            "a": "据隐私页面，在设置的隐私中用一个开关即可关闭网络工具，关闭后智能体完全没有网络工具。PromptQuorum 没有在应用中核对这个设置。"
          },
          {
            "q": "M1K3 要花钱吗？",
            "a": "App Store 页面显示免费且无应用内购买，网站称其“free for humans”；网站另列有 Teams 许可。"
          },
          {
            "q": "哪个版本修复了附件问题？",
            "a": "据隐私页面，2026 年 11 月 22 日发现的问题已在版本 1.5 中修复；本文评测的版本是 1.6.2。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "M1K3 是一款近期有更新、免费且源码可查看的助手，面向较新的 Apple 设备，集成语音、文档搜索、通话笔记和本地服务器，开发者还公布了一份异常详细的隐私页面，连旧版本的问题都列了出来。另一方面，尽管标注“离线”，联网搜索仍默认开启，需要 26 版本和 Apple 芯片，知识存储没有单独加密，速度、离线和隐私的说法在这里都没有测试。它适合使用较新 Apple 设备、会先检查设置的用户；使用旧设备的用户请看上面的替代方案。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[开发者网站（m1k3.app）](https://m1k3.app) — 功能、安装方式和许可，阅读于 2026 年 12 月 25 日。",
          "[M1K3 隐私页面](https://m1k3.app/privacy) — 2026 年 11 月 22 日更新；架构、网络使用、公开的问题和政策，阅读于 2026 年 12 月 25 日。",
          "[App Store 上的 M1K3](https://apps.apple.com/us/app/m1k3-local-offline-ai-agent/id6780230835) — 描述、运行要求和版本历史，阅读于 2026 年 12 月 25 日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Locally AI 评测](/zh/power-local-llm/locally-ai-review) — 用 MLX 运行模型的免费苹果设备应用。",
          "[Enclave AI 评测](/zh/power-local-llm/enclave-ai-review) — 面向 iPhone 和 Mac 的混合型助手。",
          "[Enchanted 评测](/zh/power-local-llm/enchanted-review) — 面向 Ollama 的开源客户端。",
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
    "title": "مراجعة M1K3: ذكاء اصطناعي مجاني على الجهاز مع بحث الويب مفعّل افتراضيًا",
    "seoTitle": "M1K3: ذكاء مجاني على الجهاز وبحث الويب مفعّل افتراضيًا",
    "intro": "M1K3 مساعد ذكاء اصطناعي مجاني ومتاح الاطلاع على شيفرته لأجهزة Mac وiPhone وiPad من شركة Round Tower Software Ltd الأيرلندية، ويشغّل نماذجه اللغوية على الجهاز. تستند هذه المراجعة إلى [موقع المطوّر](https://m1k3.app) وصفحة الخصوصية (حُدّثت في 22 نوفمبر 2026) وصفحة App Store بالإصدار 1.6.2 (12 ديسمبر 2026)، وقد روجعت في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق M1K3 ولم تختبره.",
    "metaDescription": "مراجعة M1K3: مساعد ذكاء اصطناعي مجاني على الجهاز لأجهزة Mac وiPhone من مطوّر أيرلندي. بحث الويب مفعّل افتراضيًا؛ نوضّح المتطلبات والخصوصية والبدائل.",
    "twitterDescription": "مراجعة M1K3: ذكاء اصطناعي مجاني على الجهاز لأجهزة Mac وiPhone وiPad. بحث الويب مفعّل افتراضيًا، وفي الإصدارات القديمة أخطاء أعلن عنها المطوّر.",
    "audience": "أصحاب أجهزة Mac وiPhone وiPad الذين يريدون مساعدًا مجانيًا يعمل على الجهاز ويحتاجون إلى معرفة ما يخرج مع ذلك إلى الإنترنت وما يتطلبه ونوع ترخيصه.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة M1K3",
    "targetKeywords": [
      "مراجعة m1k3",
      "تطبيق m1k3",
      "m1k3 mac",
      "خصوصية m1k3",
      "بحث الويب m1k3",
      "ذكاء اصطناعي على الجهاز mac iphone",
      "m1k3 vs ollama"
    ],
    "leadAnswerBlock": "**M1K3 (الإصدار 1.6.2) مساعد ذكاء اصطناعي مجاني ومتاح الاطلاع على شيفرته لأجهزة Mac بمعالج Apple وiPhone وiPad، ويشغّل نماذجه على الجهاز.** **بحسب صفحة الخصوصية، بحث الويب هو ميزة الشبكة الوحيدة المفعّلة افتراضيًا، ويُطفئه مفتاح واحد في الإعدادات.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل M1K3 شيئًا خارج الجهاز افتراضيًا؟",
        "answer": "بحسب صفحة الخصوصية لدى المطوّر، تعمل المحادثة والصوت والبحث في المستندات والتخزين على الجهاز، وتُستخدم الشبكة في أربع حالات موثّقة: تنزيلات النماذج التي تطلبها، وبحث الويب، والتحديثات عبر قناة التثبيت، وPrivate Cloud Compute من Apple فقط إن فعّلته. بحث الويب مفعّل افتراضيًا، ويُطفئه مفتاح واحد في الإعدادات.",
        "bullets": [
          "لا يذكر المطوّر حسابًا ولا قياسًا عن بُعد ولا تحليلات؛ ولم تتحقق PromptQuorum من ذلك.",
          "أصلح الإصدار 1.5 أخطاء أعلن عنها المطوّر: كان نص الملف المرفق قد يصل إلى بحث الويب، ولم تكن ضوابط المحتوى على iPhone وiPad تُطفئه.",
          "المتطلبات: macOS أو iOS أو iPadOS بالإصدار 26 أو أحدث على معالج Apple (M1 أو أحدث).",
          "مجاني بحسب صفحة App Store؛ والشيفرة متاحة للاطلاع بموجب Functional Source License."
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
        "label": "قبل تثبيت M1K3",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو M1K3؟",
        "anchor": "what-is-m1k3"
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
            "text": "M1K3 تطبيق مجاني لأجهزة Apple يشغّل نماذج لغوية مفتوحة ونماذج Apple على الجهاز، مع الصوت والبحث في المستندات وخادم محلي اختياري لتطبيقات أخرى."
          },
          {
            "type": "plain-terms",
            "text": "تثبّته من Mac App Store وتبدأ بنموذج صغير ثم تضيف نماذج أكبر لاحقًا؛ وبحسب المطوّر لا يخرج إلى الإنترنت إلا التنزيلات والتحديثات وبحث الويب، وPrivate Cloud Compute من Apple إن اخترته."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 1.6.2 في 12 ديسمبر 2026 بحسب صفحة App Store، فلا ينطبق تحذير المشروع المتوقف.",
          "التكلفة: مجاني بحسب الصفحة دون مشتريات داخل التطبيق؛ ويذكر المطوّر ترخيص Teams منفصلًا.",
          "المنصات: Mac وiPhone وiPad، جميعها بالإصدار 26 أو أحدث ومعالج Apple؛ لا إصدار لـ Windows أو Linux أو Android.",
          "الخصوصية: بحسب المطوّر لا حساب ولا قياس عن بُعد ولا تحليلات، لكن بحث الويب مفعّل افتراضيًا.",
          "الترخيص: شيفرة متاحة للاطلاع بموجب Functional Source License (FSL-1.1-ALv2)، وليست ترخيصًا مفتوح المصدر معتمدًا من OSI."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى موقع المطوّر وصفحة App Store، وقد قُرئتا في 25 ديسمبر 2026. لم تثبّت PromptQuorum تطبيق M1K3 ولم تشغّله ولم تقِس أداءه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت M1K3",
        "content": [
          "**يصف M1K3 نفسه بأنه وكيل يعمل دون اتصال، لكن بحث الويب مفعّل افتراضيًا وتذكر صفحة الخصوصية لدى المطوّر أخطاء في إصدارات ما قبل 1.5؛ فتحقق من الإعدادات ومن إصدارك قبل الاعتماد عليه.**"
        ],
        "items": [
          "ما لا يذكره العنوان: عنوان [App Store](https://apps.apple.com/us/app/m1k3-local-offline-ai-agent/id6780230835) هو «Local, Offline AI Agent»، بينما تقول [صفحة الخصوصية](https://m1k3.app/privacy) إن بحث الويب مفعّل افتراضيًا لتكون الإجابات حديثة، مع مفتاح في الإعدادات لإطفائه.",
          "مشكلات معروفة: بحسب المطوّر، قبل الإصدار 1.5 كان نص الملف المرفق قد يصل إلى بحث الويب أو إلى Private Cloud Compute من Apple، ولم تكن ضوابط المحتوى على iPhone وiPad تُطفئ بحث الويب ولا تعدّل النبرة للأصغر سنًا؛ حدّث إلى 1.5 أو أحدث.",
          "احذر: تقول صفحة الخصوصية إن مخزني المعرفة والذاكرة غير مشفّرين على حدة ويعتمدان على صندوق حماية التطبيق وتشفير قرص الجهاز؛ أما سجلات المكالمات المحفوظة فهي مشفّرة بحسب المطوّر.",
          "حد: يتطلب macOS أو iOS أو iPadOS بالإصدار 26 أو أحدث على معالج Apple، فتُستبعد أجهزة Mac وiPhone الأقدم، ونموذج Gemma الأكبر مخصص لأجهزة Mac بذاكرة 16 جيجابايت أو أكثر.",
          "البدائل: [Locally AI](/ar/power-local-llm/locally-ai-review) أو [Enclave AI](/ar/power-local-llm/enclave-ai-review) أو [Enchanted](/ar/power-local-llm/enchanted-review). ما تضيفه هذه الصفحة: بحث الويب المفعّل افتراضيًا والإفصاح عن إصدارات ما قبل 1.5 والمتطلبات في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق M1K3 ولم تختبره."
      },
      "overview": {
        "id": "what-is-m1k3",
        "title": "ما هو M1K3؟",
        "content": [
          "**M1K3 مساعد ذكاء اصطناعي على الجهاز لأجهزة Apple يجمع بحسب موقعه المحادثة والصوت والبحث في المستندات وملاحظات المكالمات وخادمًا محليًا.** يشغّل نماذج مثل Apple Foundation Models وQwen وGemma على Mac أو iPhone، ويقول المطوّر إنه لا يملك خوادم خاصة به.",
          "البائع في App Store هو Round Tower Software Studios Limited، ويذكر الموقع Round Tower Software Ltd؛ وتذكر سياسة الخصوصية أن الشركة مسجّلة في أيرلندا وتشير إلى هيئة حماية البيانات الأيرلندية، لذا تعرض PromptQuorum علم أيرلندا."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**يُثبَّت M1K3 من Mac App Store وكملف DMG موقّع من GitHub Releases، ويذكر المطوّر أيضًا Homebrew وTestFlight.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Mac وiPhone وiPad",
            "كيفية الحصول عليه": "[App Store](https://apps.apple.com/us/app/m1k3-local-offline-ai-agent/id6780230835): مجاني"
          },
          {
            "الخيار": "Mac (مباشرة)",
            "كيفية الحصول عليه": "DMG موقّع وموثّق على GitHub Releases"
          },
          {
            "الخيار": "Mac (Homebrew)",
            "كيفية الحصول عليه": "Cask يذكره المطوّر"
          },
          {
            "الخيار": "موقع المطوّر",
            "كيفية الحصول عليه": "[m1k3.app](https://m1k3.app)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[GitHub](https://github.com/Round-Tower/M1K3)"
          }
        ],
        "note": "الإصدار المراجَع: 1.6.2، صدر في 12 ديسمبر 2026 بحسب صفحة [App Store](https://apps.apple.com/us/app/m1k3-local-offline-ai-agent/id6780230835) (أول إصدار في 11 أكتوبر 2026). لم تثبّته PromptQuorum."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**يحتاج M1K3 إلى macOS أو iOS أو iPadOS بالإصدار 26 أو أحدث على جهاز بمعالج Apple، مع مساحة لكل نموذج تنزّله.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "النظام",
            "ما تقوله المصادر": "macOS أو iOS أو iPadOS 26 أو أحدث"
          },
          {
            "البند": "المعالج",
            "ما تقوله المصادر": "معالج Apple (M1 أو أحدث)"
          },
          {
            "البند": "نموذج Mini",
            "ما تقوله المصادر": "نموذج Apple المدمج أو تنزيل صغير"
          },
          {
            "البند": "نموذج Lil",
            "ما تقوله المصادر": "Qwen3.5 4B، نحو 3 جيجابايت؛ يقرأ الصور"
          },
          {
            "البند": "نموذج Big",
            "ما تقوله المصادر": "Gemma 4 12B، نحو 6.7 جيجابايت؛ Mac بذاكرة 16 جيجابايت+"
          },
          {
            "البند": "الإنترنت",
            "ما تقوله المصادر": "للتنزيلات والتحديثات وبحث الويب"
          }
        ],
        "note": "بحسب المطوّر، يعمل Lil دون اتصال على iPhone أو iPad بذاكرة 8 جيجابايت؛ وعلى Mac دون Apple Intelligence ينزّل نموذج Mini نسخة بديلة صغيرة عند أول تشغيل."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**كل بند أدناه هو قول المطوّر في موقعه أو صفحة الخصوصية أو نص App Store، ولم يُختبر أي منها.**"
        ],
        "items": [
          "**الصوت.** تحويل الكلام إلى نص عبر تعرّف الكلام من Apple أو WhisperKit الاختياري، ونطق النصوص عبر Kokoro.",
          "**المعرفة والذاكرة.** رسم معرفي شخصي وبحث في المستندات يقول المطوّر إنهما يُفهرسان ويُبحث فيهما على الجهاز.",
          "**ملاحظات المكالمات.** تسجيل وتلخيص بموافقة فقط؛ وسجل المكالمة المحفوظ مشفّر بمفتاح في سلسلة المفاتيح بحسب المطوّر.",
          "**أدوات الويب.** وكيل مع بحث الويب وقراءة الصفحات خلف مفتاح خصوصية واحد؛ مفعّل افتراضيًا.",
          "**الخادم المحلي.** خادم MCP على 127.0.0.1 وواجهة برمجية محلية متوافقة مع OpenAI على Mac، كلاهما متوقف افتراضيًا، والواجهة بمفتاحها الخاص.",
          "**Brain at Home.** يتيح لجهاز iPhone استخدام نموذج جهاز Mac على الشبكة نفسها، ويُقرن برمز QR.",
          "**Look.** على iPhone وiPad تتيح الكاميرا للنموذج وصف ما توجّهها إليه.",
          "**اللغات.** أُضيفت الألمانية والفرنسية والإسبانية والبرتغالية البرازيلية مع الإصدار 1.5 بحسب نص App Store.",
          "**Private Cloud Compute.** نموذج سحابي اختياري من Apple، متوقف افتراضيًا، مع شاشة موافقة في أول مرة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يقول المطوّر إن M1K3 بلا حساب ولا قياس عن بُعد ولا تحليلات، وإن المحادثات والمستندات والذكريات تبقى في صندوق حماية التطبيق على الجهاز.** تُستخدم الشبكة لتنزيل النماذج من Hugging Face وGitHub، ولبحث الويب عبر DuckDuckGo وويكيبيديا، وللتحديثات، ولـ Private Cloud Compute من Apple فقط إن فعّلته.",
          "بحث الويب مفعّل افتراضيًا، ويُطفئه مفتاح في الإعدادات. بحسب صفحة الخصوصية، تُبقي المحادثة ذات الملف المرفق الويب مطفأً منذ الإصدار 1.5، وتُدرج الأخطاء السابقة تحت «What did we get wrong?». يُستضاف الموقع لدى Netlify، وتقول السياسة إنه لا يضع ملفات تعريف الارتباط."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه أقوال المطوّر وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة ولا ملصق الخصوصية في App Store."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**أصحاب Mac وiPhone بالإصدار 26 أو أحدث** الذين يريدون مساعدًا مجانيًا على الجهاز ولا يمانعون إطفاء بحث الويب.",
          "**المهتمون بالتجربة** الذين يريدون واجهة برمجية محلية متوافقة مع OpenAI أو خادم MCP على Mac دون سطر أوامر.",
          "**من يقرؤون الشيفرة:** الشيفرة عامة، فيستطيع أصحاب المعرفة التحقق من ادعاءات الخصوصية."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**السرعة والجودة.** لا تنشر المصادر أي اختبار أداء، ولم تجرِ PromptQuorum أيًا منها.",
          "**ادعاءات الخصوصية والعمل دون اتصال.** لم تُختبر أقوال المطوّر ولم تُفحص حركة الشبكة.",
          "**التشفير.** لم يُتحقق من تشفير سجلات المكالمات، وتقول صفحة الخصوصية إن المخازن الأخرى غير مشفّرة على حدة.",
          "**تراخيص النماذج.** النماذج من مستودعات طرف ثالث، ولم تراجع PromptQuorum تراخيصها.",
          "**التقييمات.** يعرض المتجر تقييمات قليلة لا تكفي لملخص، فلا تُلخَّص هنا آراء المستخدمين."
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
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Locally AI](/ar/power-local-llm/locally-ai-review)",
            "المنصات": "iPhone وMac",
            "السعر / الترخيص": "مجاني / مغلق المصدر",
            "الفرق الأساسي": "يشغّل النماذج على أجهزة Apple بتقنية MLX؛ دون مصدر عام"
          },
          {
            "التطبيق": "[Enclave AI](/ar/power-local-llm/enclave-ai-review)",
            "المنصات": "iPhone وMac",
            "السعر / الترخيص": "مجاني جزئيًا / مغلق المصدر",
            "الفرق الأساسي": "تطبيق هجين مع خطة Pro مدفوعة"
          },
          {
            "التطبيق": "[Enchanted](/ar/power-local-llm/enchanted-review)",
            "المنصات": "Mac وiPhone",
            "السعر / الترخيص": "مجاني / Apache 2.0",
            "الفرق الأساسي": "عميل مفتوح المصدر للنماذج التي يقدّمها Ollama"
          }
        ],
        "note": "قارن السعر والترخيص والمنصات الحالية في صفحة كل تطبيق قبل الاختيار؛ ولم يُختبر أي منها مقابل M1K3."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل M1K3 فعلًا دون اتصال؟",
            "a": "بحسب المطوّر، تعمل المحادثة والصوت والبحث في المستندات دون اتصال بعد تنزيل النماذج التي تريدها؛ أما بحث الويب والتنزيلات والتحديثات فتحتاج إلى الشبكة. لم تختبر PromptQuorum الاستخدام دون اتصال."
          },
          {
            "q": "كيف أطفئ بحث الويب في M1K3؟",
            "a": "بحسب صفحة الخصوصية، يطفئ مفتاح واحد في الإعدادات تحت الخصوصية أدوات الويب، وعند إطفائه لا يملك الوكيل أي أداة ويب. لم تتحقق PromptQuorum من الإعداد داخل التطبيق."
          },
          {
            "q": "هل يكلّف M1K3 شيئًا؟",
            "a": "تعرضه صفحة App Store مجانيًا دون مشتريات داخل التطبيق، ويصفه الموقع بأنه «free for humans»؛ ويذكر الموقع ترخيص Teams منفصلًا."
          },
          {
            "q": "أي إصدار من M1K3 أصلح خطأ الملفات المرفقة؟",
            "a": "بحسب صفحة الخصوصية، أُصلحت المشكلات التي اكتُشفت في 22 نوفمبر 2026 في الإصدار 1.5؛ والإصدار المراجَع هنا هو 1.6.2."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "M1K3 مساعد مجاني ومتاح الاطلاع على شيفرته ومحدَّث حديثًا لأجهزة Apple الحديثة، يجمع الصوت والبحث في المستندات وملاحظات المكالمات وخادمًا محليًا، وينشر مطوّره صفحة خصوصية مفصّلة على غير المعتاد تتضمن أخطاء الإصدارات السابقة. في المقابل، بحث الويب مفعّل افتراضيًا رغم وصف «دون اتصال»، ويتطلب الإصدار 26 ومعالج Apple، ومخازن المعرفة غير مشفّرة على حدة، ولم يُختبر هنا أي قول عن السرعة أو العمل دون اتصال أو الخصوصية. يناسب أصحاب أجهزة Apple الحديثة الذين يتحققون من الإعدادات أولًا؛ ومن يملك أجهزة أقدم عليه النظر في البدائل أعلاه."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع المطوّر (m1k3.app)](https://m1k3.app) — الميزات وطرق التثبيت والترخيص، قُرئ في 25 ديسمبر 2026.",
          "[صفحة خصوصية M1K3](https://m1k3.app/privacy) — حُدّثت في 22 نوفمبر 2026؛ البنية واستخدام الشبكة والأخطاء المعلنة والسياسة، قُرئت في 25 ديسمبر 2026.",
          "[M1K3 في App Store](https://apps.apple.com/us/app/m1k3-local-offline-ai-agent/id6780230835) — الوصف والمتطلبات وسجل الإصدارات، قُرئت في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Locally AI](/ar/power-local-llm/locally-ai-review) — تطبيق مجاني لأجهزة Apple يشغّل النماذج بتقنية MLX.",
          "[مراجعة Enclave AI](/ar/power-local-llm/enclave-ai-review) — مساعد هجين لأجهزة iPhone وMac.",
          "[مراجعة Enchanted](/ar/power-local-llm/enchanted-review) — عميل مفتوح المصدر لـ Ollama.",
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
    "title": "M1K3 리뷰: 기기에서 돌아가는 무료 AI, 웹 검색은 기본으로 켜짐",
    "seoTitle": "M1K3: 기기 내 무료 AI, 웹 검색 기본 켜짐",
    "intro": "M1K3는 아일랜드 회사 Round Tower Software Ltd가 내놓은 Mac, iPhone, iPad용 무료 소스 공개형 AI 어시스턴트로, 언어 모델을 기기에서 실행합니다. 이 리뷰는 [제작사 사이트](https://m1k3.app), 개인정보 페이지(2026년 11월 22일 갱신), 버전 1.6.2(2026년 12월 12일)의 App Store 목록을 바탕으로 2026년 12월 25일에 확인한 것이며, PromptQuorum은 M1K3를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "M1K3 리뷰: 아일랜드 제작사의 Mac·iPhone용 무료 기기 내 AI 어시스턴트. 웹 검색은 기본으로 켜져 있으며 요구 사항, 개인정보, 대안을 정리했습니다.",
    "twitterDescription": "M1K3 리뷰: Mac, iPhone, iPad용 무료 기기 내 AI. 웹 검색은 기본으로 켜져 있고, 이전 버전의 오류는 제작사가 공개했습니다.",
    "audience": "기기에서 실행되는 무료 어시스턴트를 찾는 Mac, iPhone, iPad 사용자 중, 그래도 인터넷으로 나가는 것과 요구 사항, 라이선스를 알아야 하는 분.",
    "readTime": "7분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "M1K3 리뷰",
    "targetKeywords": [
      "m1k3 리뷰",
      "m1k3 앱",
      "m1k3 mac",
      "m1k3 개인정보",
      "m1k3 웹 검색",
      "기기 내 ai mac iphone",
      "m1k3 vs ollama"
    ],
    "leadAnswerBlock": "**M1K3(버전 1.6.2)는 Apple 실리콘 Mac, iPhone, iPad용 무료 소스 공개형 AI 어시스턴트로, 모델을 기기에서 실행합니다.** **개인정보 페이지에 따르면 기본으로 켜진 네트워크 기능은 웹 검색뿐이며, 설정의 스위치 하나로 끌 수 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "M1K3는 기본 설정에서 기기 밖으로 무언가를 보내나요?",
        "answer": "제작사의 개인정보 페이지에 따르면 채팅, 음성, 문서 검색, 저장은 기기에서 이루어지고, 네트워크는 문서화된 네 가지 경우에만 쓰입니다. 요청한 모델 다운로드, 웹 검색, 설치 경로를 통한 업데이트, 그리고 켠 경우에 한해 Apple의 Private Cloud Compute입니다. 웹 검색은 기본으로 켜져 있고 설정의 스위치 하나로 끌 수 있습니다.",
        "bullets": [
          "제작사는 계정, 원격 측정, 분석을 언급하지 않으며, PromptQuorum은 이를 확인하지 않았습니다.",
          "버전 1.5에서 제작사가 공개한 오류가 고쳐졌습니다. 첨부 파일의 텍스트가 웹 검색에 닿을 수 있었고, iPhone과 iPad의 콘텐츠 제한은 웹 검색을 끄지 않았습니다.",
          "요구 사항: Apple 실리콘(M1 이상)에서 macOS, iOS, iPadOS 26 이상.",
          "App Store 목록 기준 무료이며, 코드는 Functional Source License로 열람할 수 있습니다."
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
        "label": "M1K3를 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "M1K3란 무엇인가",
        "anchor": "what-is-m1k3"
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
            "text": "M1K3는 오픈 모델과 Apple 모델을 기기에서 실행하는 Apple 기기용 무료 앱으로, 음성, 문서 검색, 다른 앱을 위한 선택형 로컬 서버를 갖추고 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "Mac App Store에서 설치해 작은 모델로 시작하고 나중에 더 큰 모델을 추가합니다. 제작사에 따르면 다운로드, 업데이트, 웹 검색, 그리고 선택한 경우의 Apple Private Cloud Compute만 인터넷으로 나갑니다."
          }
        ],
        "items": [
          "유지보수: App Store 목록 기준 버전 1.6.2가 2026년 12월 12일에 나왔으므로 방치 프로젝트 경고는 적용되지 않습니다.",
          "비용: 목록 기준 무료이며 앱 내 구매가 없습니다. 제작사는 별도의 Teams 라이선스를 안내합니다.",
          "플랫폼: Mac, iPhone, iPad 모두 버전 26 이상과 Apple 실리콘이 필요하며 Windows, Linux, Android 버전은 없습니다.",
          "개인정보: 제작사에 따르면 계정, 원격 측정, 분석이 없지만 웹 검색은 기본으로 켜져 있습니다.",
          "라이선스: Functional Source License(FSL-1.1-ALv2)의 소스 공개형이며 OSI 오픈소스 라이선스는 아닙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 제작사 사이트와 App Store 목록을 바탕으로 2026년 12월 25일에 읽은 내용입니다. PromptQuorum은 M1K3를 설치, 실행, 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "M1K3를 설치하기 전에",
        "content": [
          "**M1K3는 오프라인 에이전트를 내세우지만 웹 검색은 기본으로 켜져 있고 제작사의 개인정보 페이지가 1.5 이전 버전의 오류를 밝히고 있으니, 의존하기 전에 설정과 버전을 확인하세요.**"
        ],
        "items": [
          "제목이 말하지 않는 것: [App Store 이름](https://apps.apple.com/kr/app/m1k3-local-offline-ai-agent/id6780230835)은 \"Local, Offline AI Agent\"이지만 [개인정보 페이지](https://m1k3.app/privacy)는 답변을 최신으로 유지하기 위해 웹 검색이 기본으로 켜져 있고 설정의 스위치로 끌 수 있다고 설명합니다.",
          "알려진 문제: 제작사에 따르면 버전 1.5 이전에는 첨부 파일의 텍스트가 웹 검색이나 Apple Private Cloud Compute에 닿을 수 있었고, iPhone과 iPad의 콘텐츠 제한은 웹 검색을 끄지도 어린 사용자용 말투를 조정하지도 않았습니다. 1.5 이상으로 업데이트하세요.",
          "주의: 개인정보 페이지에 따르면 지식과 기억 저장소는 따로 암호화되지 않고 앱 샌드박스와 기기의 디스크 암호화에 의존합니다. 저장된 통화 기록은 제작사에 따르면 암호화됩니다.",
          "제약: Apple 실리콘에서 macOS, iOS, iPadOS 26 이상이 필요해 오래된 Mac과 iPhone은 제외되며, 큰 Gemma 모델은 16GB 이상의 Mac용입니다.",
          "대안: [Locally AI](/ko/power-local-llm/locally-ai-review), [Enclave AI](/ko/power-local-llm/enclave-ai-review), [Enchanted](/ko/power-local-llm/enchanted-review). 이 페이지가 더하는 것: 기본으로 켜진 웹 검색, 1.5 이전 버전에 대한 공개 내용, 요구 사항을 한곳에 모은 점."
        ],
        "note": "2026년 12월 25일에 확인했으며, PromptQuorum은 M1K3를 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-m1k3",
        "title": "M1K3란 무엇인가",
        "content": [
          "**M1K3는 사이트에 따르면 채팅, 음성, 문서 검색, 통화 메모, 로컬 서버를 묶은 Apple 기기용 기기 내 AI 어시스턴트입니다.** Apple Foundation Models, Qwen, Gemma 같은 모델을 Mac이나 iPhone에서 실행하며, 제작사는 자체 서버가 없다고 말합니다.",
          "App Store 판매자는 Round Tower Software Studios Limited이고 사이트는 Round Tower Software Ltd를 표기합니다. 개인정보 정책은 아일랜드에 등록된 회사라고 밝히고 아일랜드 데이터 보호 위원회를 언급하므로 PromptQuorum은 아일랜드 국기를 표시합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**M1K3는 Mac App Store와 GitHub Releases의 서명된 DMG로 설치할 수 있으며, 제작사는 Homebrew와 TestFlight도 안내합니다.**"
        ],
        "columns": [
          "방법",
          "입수처"
        ],
        "rows": [
          {
            "방법": "Mac, iPhone, iPad",
            "입수처": "[App Store](https://apps.apple.com/kr/app/m1k3-local-offline-ai-agent/id6780230835): 무료"
          },
          {
            "방법": "Mac(직접)",
            "입수처": "GitHub Releases의 서명·공증된 DMG"
          },
          {
            "방법": "Mac(Homebrew)",
            "입수처": "제작사가 안내하는 Cask"
          },
          {
            "방법": "제작사 사이트",
            "입수처": "[m1k3.app](https://m1k3.app)"
          },
          {
            "방법": "소스 코드",
            "입수처": "[GitHub](https://github.com/Round-Tower/M1K3)"
          }
        ],
        "note": "확인한 버전: 1.6.2, [App Store](https://apps.apple.com/kr/app/m1k3-local-offline-ai-agent/id6780230835) 목록 기준 2026년 12월 12일 출시(첫 출시는 2026년 10월 11일). PromptQuorum은 설치하지 않았습니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**M1K3에는 Apple 실리콘 기기에서 macOS, iOS, iPadOS 26 이상과, 내려받는 모델마다 저장 공간이 필요합니다.**"
        ],
        "columns": [
          "항목",
          "자료의 내용"
        ],
        "rows": [
          {
            "항목": "시스템",
            "자료의 내용": "macOS, iOS, iPadOS 26 이상"
          },
          {
            "항목": "칩",
            "자료의 내용": "Apple 실리콘(M1 이상)"
          },
          {
            "항목": "Mini 모델",
            "자료의 내용": "Apple 내장 모델 또는 작은 다운로드"
          },
          {
            "항목": "Lil 모델",
            "자료의 내용": "Qwen3.5 4B, 약 3GB, 이미지 읽기"
          },
          {
            "항목": "Big 모델",
            "자료의 내용": "Gemma 4 12B, 약 6.7GB, 16GB 이상 Mac"
          },
          {
            "항목": "인터넷",
            "자료의 내용": "다운로드, 업데이트, 웹 검색에 필요"
          }
        ],
        "note": "제작사에 따르면 Lil은 메모리 8GB의 iPhone이나 iPad에서 오프라인으로 실행됩니다. Apple Intelligence가 없는 Mac에서는 Mini 모델이 첫 실행 때 작은 대체 모델을 내려받습니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료로 확인된 기능",
        "content": [
          "**아래 항목은 모두 제작사가 사이트, 개인정보 페이지, App Store 본문에서 밝힌 내용이며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**음성.** Apple 음성 인식 또는 선택형 WhisperKit으로 음성을 텍스트로 바꾸고 Kokoro로 읽어 줍니다.",
          "**지식과 기억.** 개인 지식 그래프와 문서 검색으로, 제작사에 따르면 기기에서 색인하고 검색합니다.",
          "**통화 메모.** 동의를 전제로 한 녹음과 요약이며, 저장된 통화 기록은 제작사에 따르면 키체인의 키로 암호화됩니다.",
          "**웹 도구.** 웹 검색과 페이지 읽기를 하는 에이전트로, 개인정보 스위치 하나 뒤에 있으며 기본으로 켜져 있습니다.",
          "**로컬 서버.** 127.0.0.1의 MCP 서버와 Mac의 OpenAI 호환 로컬 API로, 둘 다 기본은 꺼짐이며 API는 별도 키가 필요합니다.",
          "**Brain at Home.** 같은 네트워크의 Mac 모델을 iPhone이 쓰게 하며 QR 코드로 페어링합니다.",
          "**Look.** iPhone과 iPad에서 카메라로 비춘 것을 모델이 설명합니다.",
          "**언어.** App Store 본문에 따르면 독일어, 프랑스어, 스페인어, 브라질 포르투갈어가 버전 1.5에서 추가되었습니다.",
          "**Private Cloud Compute.** 선택형 Apple 클라우드 모델로 기본은 꺼짐이며 처음 쓸 때 동의 화면이 나옵니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**제작사는 M1K3에 계정, 원격 측정, 분석이 없고 대화, 문서, 기억이 기기의 앱 샌드박스에 남는다고 말합니다.** 네트워크는 Hugging Face와 GitHub에서의 모델 다운로드, DuckDuckGo와 위키백과를 통한 웹 검색, 업데이트에 쓰이고, 켠 경우에 한해 Apple Private Cloud Compute에 쓰입니다.",
          "웹 검색은 기본으로 켜져 있고 설정의 스위치로 끌 수 있습니다. 개인정보 페이지에 따르면 첨부 파일이 있는 채팅은 버전 1.5부터 웹을 꺼 두며, 이전 오류는 \"What did we get wrong?\" 아래에 있습니다. 사이트는 Netlify에서 운영되며 정책상 쿠키를 설정하지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 제작사의 주장이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽이나 App Store 개인정보 라벨을 조사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합",
        "items": [
          "**버전 26 이상의 Mac과 iPhone 사용자**로, 기기에서 실행되는 무료 어시스턴트를 원하고 웹 검색을 끄는 데 거부감이 없는 분.",
          "**직접 만져 보는 분**으로, 명령줄 없이 Mac에서 OpenAI 호환 로컬 API나 MCP 서버를 쓰고 싶은 분.",
          "**소스를 읽는 분.** 코드가 공개되어 있어 기술이 있는 사람이 개인정보 주장을 확인할 수 있습니다."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 내용",
        "items": [
          "**속도와 품질.** 자료에는 벤치마크가 없고 PromptQuorum도 측정하지 않았습니다.",
          "**개인정보와 오프라인 주장.** 제작사의 설명을 테스트하지 않았고 트래픽도 조사하지 않았습니다.",
          "**암호화.** 통화 기록 암호화는 확인하지 않았으며, 개인정보 페이지는 다른 저장소가 따로 암호화되지 않는다고 밝힙니다.",
          "**모델 라이선스.** 모델은 제3자 저장소에서 오며 PromptQuorum은 라이선스를 검토하지 않았습니다.",
          "**평점.** 스토어의 평점이 적어 개요가 나오지 않으므로 사용자 의견은 요약하지 않습니다."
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
            "앱": "[Locally AI](/ko/power-local-llm/locally-ai-review)",
            "플랫폼": "iPhone, Mac",
            "가격 / 라이선스": "무료 / 비공개 소스",
            "핵심 차이": "MLX로 Apple 기기에서 모델 실행, 소스는 비공개"
          },
          {
            "앱": "[Enclave AI](/ko/power-local-llm/enclave-ai-review)",
            "플랫폼": "iPhone, Mac",
            "가격 / 라이선스": "부분 무료 / 비공개 소스",
            "핵심 차이": "유료 Pro 플랜이 있는 하이브리드 앱"
          },
          {
            "앱": "[Enchanted](/ko/power-local-llm/enchanted-review)",
            "플랫폼": "Mac, iPhone",
            "가격 / 라이선스": "무료 / Apache 2.0",
            "핵심 차이": "Ollama가 제공하는 모델용 오픈소스 클라이언트"
          }
        ],
        "note": "선택하기 전에 각 앱 페이지에서 최신 가격, 라이선스, 플랫폼을 비교하세요. 이 중 어느 것도 M1K3와 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "M1K3는 정말 오프라인에서 동작하나요?",
            "a": "제작사에 따르면 필요한 모델을 내려받은 뒤에는 채팅, 음성, 문서 검색이 연결 없이 동작합니다. 웹 검색, 다운로드, 업데이트에는 네트워크가 필요합니다. PromptQuorum은 오프라인 사용을 테스트하지 않았습니다."
          },
          {
            "q": "M1K3에서 웹 검색을 끄려면 어떻게 하나요?",
            "a": "개인정보 페이지에 따르면 설정의 개인정보에 있는 스위치 하나로 웹 도구가 꺼지며, 꺼지면 에이전트에는 웹 도구가 전혀 없습니다. PromptQuorum은 앱에서 이 설정을 확인하지 않았습니다."
          },
          {
            "q": "M1K3는 돈이 드나요?",
            "a": "App Store 목록은 무료이며 앱 내 구매가 없다고 표시하고, 사이트는 \"free for humans\"라고 합니다. 사이트에는 별도의 Teams 라이선스가 안내되어 있습니다."
          },
          {
            "q": "첨부 파일 오류는 어느 버전에서 고쳐졌나요?",
            "a": "개인정보 페이지에 따르면 2026년 11월 22일에 발견된 문제는 버전 1.5에서 고쳐졌으며, 여기서 확인한 버전은 1.6.2입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "M1K3는 최근 업데이트된 무료 소스 공개형 어시스턴트로, 최신 Apple 기기를 대상으로 음성, 문서 검색, 통화 메모, 로컬 서버를 묶었으며 제작사는 이전 버전의 오류까지 담은 이례적으로 자세한 개인정보 페이지를 공개합니다. 반면 \"오프라인\"을 내세우면서도 웹 검색이 기본으로 켜져 있고, 버전 26과 Apple 실리콘이 필요하며, 지식 저장소는 따로 암호화되지 않고, 속도, 오프라인, 개인정보 관련 주장은 여기서 테스트하지 않았습니다. 최신 Apple 기기를 쓰며 설정부터 확인하는 분께 맞고, 오래된 기기를 쓴다면 위의 대안을 보세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[제작사 사이트(m1k3.app)](https://m1k3.app) — 기능, 설치 방법, 라이선스. 2026년 12월 25일 확인.",
          "[M1K3 개인정보 페이지](https://m1k3.app/privacy) — 2026년 11월 22일 갱신. 구조, 네트워크 사용, 공개된 오류, 정책. 2026년 12월 25일 확인.",
          "[App Store의 M1K3](https://apps.apple.com/kr/app/m1k3-local-offline-ai-agent/id6780230835) — 설명, 요구 사항, 버전 기록. 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Locally AI 리뷰](/ko/power-local-llm/locally-ai-review) — MLX로 모델을 돌리는 Apple 기기용 무료 앱.",
          "[Enclave AI 리뷰](/ko/power-local-llm/enclave-ai-review) — iPhone과 Mac용 하이브리드 어시스턴트.",
          "[Enchanted 리뷰](/ko/power-local-llm/enchanted-review) — Ollama용 오픈소스 클라이언트.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구의 전체 카탈로그."
        ]
      }
    }
  },
}
