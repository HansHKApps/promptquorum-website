// TypingMind Review: chat front end for your own API keys, with documented connections to Ollama and LM Studio; one-time license
// Slug: typingmind-review
// Facts read 2026-12-24 from typingmind.com (home, buy page), docs.typingmind.com (Ollama, LM Studio, Local AI, HTTPS for the macOS app, static self-host FAQ and package pages, privacy policy updated 2026-09-19, terms of service updated 2026-09-17, pricing article) and feedback.typingmind.com/changelog. Not hands-on tested, no network capture.
// Stale-project warning is OFF (newest changelog entry 2026-12-22). HQ flag SG: the terms name Typing Technology Co. Ltd. and are governed by the laws of Singapore (tile hqCountrySource).
// Platform roundups (intake 4b): not applicable, the tile lists no ios/android (phones via PWA only, per the maker's docs).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/typingmind-review-hero-en.webp",
    title: "TypingMind Review: One Chat App for Your Own AI Keys",
    seoTitle: "TypingMind Review: One Chat App for Your Own AI Keys",
    intro: "TypingMind is a chat front end that works with your own AI provider keys, so you chat with several providers in one window and pay them directly. According to the maker's documentation it also connects to model servers such as Ollama and LM Studio. This review covers the one-time license, what is stored where and the limits of the setup.",
    metaDescription: "TypingMind review: one chat window for your own AI API keys, with documented Ollama and LM Studio setup, local browser storage and a one-time license.",
    twitterDescription: "One chat window for your own AI keys, with documented Ollama and LM Studio setup and a one-time license from $39.",
    audience: "People who use several AI providers, want one chat window for them and want to read the maker's storage and license statements before buying.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "TypingMind review",
    targetKeywords: [
      "typingmind review",
      "typingmind ollama",
      "typingmind lm studio",
      "typingmind license",
      "typingmind alternatives"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**TypingMind is a browser chat app that puts your own AI provider keys into one window, with a one-time license instead of a subscription.** According to the maker's documentation it can also connect to Ollama, LM Studio and other servers with an OpenAI-compatible endpoint.",
    quickAnswerTop: {
      en: {
        question: "Does TypingMind keep my chats on my own device?",
        answer: "According to the maker's privacy policy, by default yes: API keys, chat history, prompts and messages are stored in the browser (Local Storage and IndexedDB), and requests go directly from the browser to the AI provider. Cloud sync and the built-in proxy are opt-in.",
        bullets: [
          "One-time license from $39 (Standard) to $99 (Premium), according to the maker's buy page; the AI providers bill API usage separately.",
          "Web app, with a macOS app and a Setapp version described in the documentation; no model of its own.",
          "Last update read: changelog entry of 31 December 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get TypingMind",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is-typingmind"
      },
      {
        label: "How to Connect a Local Model to TypingMind",
        anchor: "setup-guide"
      },
      {
        label: "Hardware and System Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "AI and Limits",
        anchor: "ai-and-limits"
      },
      {
        label: "Local Model Support",
        anchor: "local-model-support"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Storage and Privacy",
        anchor: "privacy"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "TypingMind is a chat front end sold with a one-time license; the maker's FAQ says it is not open source, and according to the maker it stores data in the browser by default and can connect to Ollama, LM Studio and other model servers."
          },
          {
            type: "plain-terms",
            text: "You add API keys from providers such as OpenAI or Anthropic, or point TypingMind at a model server you run yourself, and chat from one window. The documentation states that the model must be served through an OpenAI-compatible endpoint."
          }
        ],
        items: [
          "License: one-time purchase, per the maker's buy page: Standard $39, Extended $79, Premium $99, Bulk $395 for up to 10 users (read on 24 December 2026).",
          "Models: provider APIs with your own keys, or an OpenAI-compatible endpoint; the documentation covers Ollama, LM Studio and LocalAI.",
          "Storage: per the privacy policy, chats and keys stay in the browser by default; cloud sync and the proxy are opt-in.",
          "macOS and Setapp versions: according to the documentation, plain http requests are blocked, so an HTTPS proxy is needed for a model server.",
          "Last update read: 31 December 2026 (changelog)."
        ],
        callouts: [
          {
            type: "note",
            text: "This review is based on the maker's own pages; PromptQuorum has not installed or tested TypingMind."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get TypingMind",
        content: [
          "**Use TypingMind in the browser at typingmind.com after buying a license.** The maker's documentation also describes a macOS app, a Setapp version and a static self-host package for license holders."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[typingmind.com](https://www.typingmind.com)"
          },
          {
            Item: "Plans and license",
            Link: "[Buy page](https://www.typingmind.com/buy)"
          },
          {
            Item: "Ollama guide",
            Link: "[Ollama setup](https://docs.typingmind.com/manage-and-connect-ai-models/ollama)"
          },
          {
            Item: "LM Studio guide",
            Link: "[LM Studio setup](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio)"
          },
          {
            Item: "HTTPS for the macOS app",
            Link: "[HTTPS setup guide](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap)"
          },
          {
            Item: "Self-host package",
            Link: "[TypingMind on GitHub](https://github.com/TypingMind/typingmind)"
          },
          {
            Item: "Privacy policy",
            Link: "[Privacy policy](https://docs.typingmind.com/security-and-compliance/privacy-policy)"
          },
          {
            Item: "Terms of service",
            Link: "[Terms of service](https://docs.typingmind.com/security-and-compliance/terms-of-service)"
          }
        ],
        note: "Plans and prices are as listed on the buy page on 24 December 2026. API costs and extra cloud storage are not included, according to that page."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "TypingMind"
        ],
        rows: [
          {
            Attribute: "Last update",
            TypingMind: "31 December 2026"
          },
          {
            Attribute: "Version",
            TypingMind: "Changelog uses dates"
          },
          {
            Attribute: "Type",
            TypingMind: "Chat front end, no model of its own"
          },
          {
            Attribute: "License",
            TypingMind: "Not open source (maker's FAQ)"
          },
          {
            Attribute: "Platform",
            TypingMind: "Web, macOS app, Setapp, PWA on phones"
          },
          {
            Attribute: "Price",
            TypingMind: "One-time, $39 to $99 (maker's buy page)"
          },
          {
            Attribute: "Devices",
            TypingMind: "5 per license key (buy page)"
          },
          {
            Attribute: "Company",
            TypingMind: "Typing Technology Co. Ltd. (terms: Singapore law)"
          }
        ]
      },
      whatIs: {
        id: "what-is-typingmind",
        title: "What TypingMind Does",
        content: [
          "**TypingMind is a chat interface that sits in front of other companies' AI models.** Its home page calls it \"The private frontend for AI\"; you bring API keys and the providers bill you directly.",
          "According to the buy page, the plans add features such as agents, plugins, voice input, web search, vision, image generation, text-to-speech, document upload, multi-model chats, projects and MCP, depending on the plan.",
          "A separate product, TypingMind Teams, offers cloud-hosted or self-hosted workspaces for organizations. This review covers the personal license only."
        ]
      },
      setup: {
        id: "setup-guide",
        title: "How to Connect a Local Model to TypingMind",
        content: [
          "**Use the web version and add your server as a custom model, following the maker's [Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) or [LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) guide.**"
        ],
        numberedItems: [
          "Open typingmind.com and add a provider API key or skip it if you only use your own server.",
          "Install Ollama or LM Studio and load a model.",
          "For Ollama, allow TypingMind's web origin in `OLLAMA_ORIGINS` (see the [Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)) and restart Ollama; for LM Studio, start its local server.",
          "In TypingMind, open Models and choose Add Custom Model.",
          "Enter the model ID and endpoint: `http://localhost:11434/v1/chat/completions` for Ollama or `http://localhost:1234/v1/chat/completions` for LM Studio.",
          "Use Test and Save, then pick the model in a new chat."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware and System Requirements",
        content: [
          "**TypingMind itself runs in a browser; a local model sets the hardware needs.**"
        ],
        items: [
          "**App:** a web browser; the documentation also describes a macOS app, a Setapp version and a PWA install on phones.",
          "**Cloud models:** no special hardware, because the provider runs the model.",
          "**Local models:** memory and graphics needs depend on the model and server you run; check what your model server requires."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AI and Limits",
        content: [
          "**TypingMind runs no model itself; the models come from the provider you connect or from a server you run.** The maker describes the following pieces."
        ],
        columns: [
          "Item",
          "What the maker says",
          "Limit"
        ],
        rows: [
          {
            Item: "Cloud models",
            "What the maker says": "Your own API keys, direct from the browser",
            Limit: "Providers bill you separately"
          },
          {
            Item: "Ollama, LM Studio",
            "What the maker says": "Add Custom Model with the server endpoint",
            Limit: "Docs call for technical skills"
          },
          {
            Item: "macOS and Setapp apps",
            "What the maker says": "Apple policy blocks plain http requests",
            Limit: "HTTPS proxy needed for servers"
          },
          {
            Item: "Model engine",
            "What the maker says": "Model served via OpenAI-compatible API",
            Limit: "You run and update the server"
          }
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Local Model Support",
        content: [
          "**The maker documents Ollama, LM Studio and LocalAI through an OpenAI-compatible endpoint.**"
        ],
        items: [
          "**No built-in engine:** you run the model server yourself.",
          "**macOS and Setapp apps:** plain http is blocked there, so the [HTTPS guide](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) sets up a local proxy.",
          "**Web version:** the guides use plain http addresses on your own computer."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        content: [
          "**These come from the maker's pages and are not a test result.**"
        ],
        items: [
          "**Compare providers:** Premium adds parallel chats with several models.",
          "**Work with documents:** the Extended plan and higher add document uploads.",
          "**Read long files:** the [changelog](https://feedback.typingmind.com/changelog) of 31 December 2026 says AI can open Knowledge Base files and read passages and pages.",
          "**Use your own server:** chat with a model from Ollama or LM Studio next to cloud models."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Storage and Privacy",
        content: [
          "**The privacy policy says data stays in the browser by default and lists three modes: static web app, self-hosted and opt-in cloud.**"
        ],
        items: [
          "The policy (last updated 19 September 2026) says API keys, chat history, prompts and messages are stored locally in the browser using Local Storage and IndexedDB, and that the maker has no backend server that reads them.",
          "It says requests to AI providers go directly from the browser to the provider; a built-in proxy is opt-in and passes requests through without reading or logging them.",
          "TypingMind Cloud (sync, backup, sharing) is opt-in; the policy says selected chats, prompts, messages, agents and bookmarks are then stored on the maker's servers, encrypted at rest on AWS.",
          "For self-hosted deployments the policy says no data is sent to or accessible by the maker.",
          "The policy lists email address, name, license key, IP address, anonymous crash logs and aggregated website analytics as data collected; data sent to AI providers falls under their policies.",
          "The terms of service name Typing Technology Co. Ltd. and are governed by the laws of Singapore."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Opening Ollama to everyone.** The TypingMind guide sets `OLLAMA_HOST` to 0.0.0.0 and `OLLAMA_ORIGINS` to `*`; that exposes the server to your network and to any web page. Keep the default address and list only the origin you need ([Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "**Using http in the macOS app.** It is blocked; set up the HTTPS proxy or use the web version.",
          "**Counting API costs as included.** The buy page says the license price does not include them.",
          "**Relying on the key encryption for everything.** The buy page says password encryption covers API keys only; chats and prompts use normal browser storage."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "TypingMind vs. Alternatives",
        content: [
          "These chat clients are also in the directory."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "License"
        ],
        rows: [
          {
            Tool: "TypingMind",
            "Pick it when": "You want a browser-based front end for many providers",
            License: "Not open source"
          },
          {
            Tool: "[BoltAI](/power-local-llm/boltai-review)",
            "Pick it when": "You want a native macOS chat client",
            License: "Closed source"
          },
          {
            Tool: "[Msty](/power-local-llm/msty-review)",
            "Pick it when": "You want a desktop app for Mac, Windows and Linux",
            License: "Closed source"
          },
          {
            Tool: "[Jan](/power-local-llm/jan-review)",
            "Pick it when": "You want an app that can run models itself",
            License: "Apache 2.0 variant"
          },
          {
            Tool: "[DeepChat](/power-local-llm/deepchat-review)",
            "Pick it when": "You want an open-license desktop client",
            License: "Apache 2.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does TypingMind run AI models itself?",
            a: "No. According to the maker's documentation, models come from provider APIs with your own keys, or from an endpoint compatible with the OpenAI API that you run yourself."
          },
          {
            q: "Can TypingMind connect to Ollama or LM Studio?",
            a: "Yes, according to the maker's documentation: you open Models, choose Add Custom Model and enter the server endpoint, for example http://localhost:11434/v1/chat/completions for Ollama or http://localhost:1234/v1/chat/completions for LM Studio. Ollama needs its allowed origins set first, and the page says you need some relevant technical skills."
          },
          {
            q: "Does the macOS app work with these servers?",
            a: "The documentation says the macOS and Setapp versions block plain http requests because of Apple's security policy, so a local HTTPS proxy is needed. The guide uses Node.js, Homebrew, mkcert and local-ssl-proxy. The web version uses http."
          },
          {
            q: "What does TypingMind cost?",
            a: "According to the maker's buy page on 24 December 2026: one-time Standard $39, Extended $79, Premium $99 and Bulk $395 for up to 10 users, with a 14-day money-back guarantee. Each license key works on 5 devices, and API costs and extra cloud storage are not included."
          },
          {
            q: "Is TypingMind open source?",
            a: "No. The maker's self-host FAQ says the app is not open-source; the license key only grants permission to deploy the compiled code on your own server."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "TypingMind suits people who already pay for several AI providers and want one chat window with a one-time license and, according to the maker, the option to connect a model server they run themselves.",
          "The reservations: the maker's FAQ says the app is not open source, and using a model server needs technical setup and, in the macOS app, an HTTPS proxy."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Home page and buy page](https://www.typingmind.com/buy) — plans, prices and license FAQ.",
          "[Ollama guide](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) — connecting Ollama.",
          "[LM Studio guide](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) — connecting LM Studio.",
          "[HTTPS setup guide](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) — macOS and Setapp versions.",
          "[Privacy policy](https://docs.typingmind.com/security-and-compliance/privacy-policy) — storage and data handling.",
          "[Terms of service](https://docs.typingmind.com/security-and-compliance/terms-of-service) — company name and governing law.",
          "[Changelog](https://feedback.typingmind.com/changelog) — last update date, read 1 January 2027.",
          "[Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) — network address and allowed origins."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Local LLM Chat & Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared) — chat apps and assistants side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    originalSource: "https://www.typingmind.com/buy",
    nugget: {
      angle: "one chat window for your own keys, one-time license",
      fact: "Per the buy page, TypingMind is sold as a one-time license without subscription, and you use your own API keys.",
      sourceUrl: "https://www.typingmind.com/buy",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/typingmind-review-hero-de.webp",
    title: "TypingMind Rezension: Ein Chatfenster für eigene KI-Keys",
    seoTitle: "TypingMind Rezension: Ein Chatfenster für eigene KI-Keys",
    intro: "TypingMind ist eine Chat-Oberfläche, die mit Ihren eigenen API-Schlüsseln arbeitet: Sie chatten mit mehreren Anbietern in einem Fenster und bezahlen diese direkt. Laut der Dokumentation des Herstellers verbindet sie sich auch mit Modellservern wie Ollama und LM Studio. Diese Rezension behandelt die Einmal-Lizenz, was wo gespeichert wird und die Grenzen des Aufbaus.",
    metaDescription: "TypingMind Rezension: ein Chatfenster für eigene KI-API-Schlüssel, mit Ollama- und LM-Studio-Anleitung, Speicherung im Browser und Einmal-Lizenz.",
    twitterDescription: "Ein Chatfenster für eigene KI-Schlüssel, mit dokumentierter Ollama- und LM-Studio-Anbindung und Einmal-Lizenz ab 39 $.",
    audience: "Menschen, die mehrere KI-Anbieter nutzen, dafür ein gemeinsames Chatfenster wollen und vor dem Kauf die Angaben des Herstellers zu Speicherung und Lizenz lesen möchten.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "TypingMind review",
    targetKeywords: [
      "typingmind test",
      "typingmind ollama",
      "typingmind lm studio",
      "typingmind lizenz",
      "typingmind alternativen"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**TypingMind ist eine Chat-App im Browser, die Ihre eigenen KI-Schlüssel in einem Fenster vereint, mit Einmal-Lizenz statt Abo.** Laut der Dokumentation des Herstellers kann sie sich auch mit Ollama, LM Studio und anderen Servern mit OpenAI-kompatiblem Endpunkt verbinden.",
    quickAnswerTop: {
      de: {
        question: "Bleiben meine Chats bei TypingMind auf meinem eigenen Gerät?",
        answer: "Laut Datenschutzerklärung des Herstellers standardmäßig ja: API-Schlüssel, Chatverlauf, Prompts und Nachrichten werden im Browser gespeichert (Local Storage und IndexedDB), und Anfragen gehen direkt vom Browser an den KI-Anbieter. Cloud-Sync und der eingebaute Proxy sind optional.",
        bullets: [
          "Einmal-Lizenz von 39 $ (Standard) bis 99 $ (Premium) laut Kaufseite des Herstellers; die KI-Anbieter berechnen die API-Nutzung gesondert.",
          "Web-App, laut Dokumentation mit macOS-App und Setapp-Version; kein eigenes Modell.",
          "Gelesenes letztes Update: Changelog-Eintrag vom 31. Dezember 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "TypingMind holen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was die App kann",
        anchor: "what-is-typingmind"
      },
      {
        label: "So verbinden Sie ein lokales Modell mit TypingMind",
        anchor: "setup-guide"
      },
      {
        label: "Hardware- und Systemanforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "KI und Grenzen",
        anchor: "ai-and-limits"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-model-support"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Speicherung und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        label: "Weiterlesen",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "TypingMind ist eine Chat-Oberfläche mit Einmal-Lizenz; laut FAQ des Herstellers ist sie nicht Open Source, und laut Hersteller speichert sie Daten standardmäßig im Browser und kann sich mit Ollama, LM Studio und anderen Modellservern verbinden."
          },
          {
            type: "plain-terms",
            text: "Sie tragen API-Schlüssel von Anbietern wie OpenAI oder Anthropic ein oder richten TypingMind auf einen Modellserver, den Sie selbst betreiben, und chatten in einem Fenster. Die Dokumentation nennt als Voraussetzung, dass das Modell über einen OpenAI-kompatiblen Endpunkt bereitgestellt wird."
          }
        ],
        items: [
          "Lizenz: Einmalkauf laut Kaufseite des Herstellers: Standard 39 $, Extended 79 $, Premium 99 $, Bulk 395 $ für bis zu 10 Nutzer (gelesen am 24. Dezember 2026).",
          "Modelle: Anbieter-APIs mit eigenen Schlüsseln oder ein OpenAI-kompatibler Endpunkt; die Dokumentation behandelt Ollama, LM Studio und LocalAI.",
          "Speicherung: laut Datenschutzerklärung bleiben Chats und Schlüssel standardmäßig im Browser; Cloud-Sync und Proxy sind optional.",
          "macOS- und Setapp-Version: laut Dokumentation werden reine http-Anfragen blockiert, daher braucht ein Modellserver einen HTTPS-Proxy.",
          "Gelesenes letztes Update: 31. Dezember 2026 (Changelog)."
        ],
        callouts: [
          {
            type: "note",
            text: "Diese Rezension beruht auf den eigenen Seiten des Herstellers; PromptQuorum hat TypingMind weder installiert noch getestet."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "TypingMind holen",
        content: [
          "**Nutzen Sie TypingMind nach dem Kauf einer Lizenz im Browser unter typingmind.com.** Die Dokumentation des Herstellers beschreibt außerdem eine macOS-App, eine Setapp-Version und ein statisches Self-Host-Paket für Lizenzinhaber."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[typingmind.com](https://www.typingmind.com)"
          },
          {
            Angebot: "Tarife und Lizenz",
            Link: "[Kaufseite](https://www.typingmind.com/buy)"
          },
          {
            Angebot: "Ollama-Anleitung",
            Link: "[Ollama-Einrichtung](https://docs.typingmind.com/manage-and-connect-ai-models/ollama)"
          },
          {
            Angebot: "LM-Studio-Anleitung",
            Link: "[LM-Studio-Einrichtung](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio)"
          },
          {
            Angebot: "HTTPS für die macOS-App",
            Link: "[HTTPS-Anleitung](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap)"
          },
          {
            Angebot: "Self-Host-Paket",
            Link: "[TypingMind auf GitHub](https://github.com/TypingMind/typingmind)"
          },
          {
            Angebot: "Datenschutzerklärung",
            Link: "[Datenschutzerklärung](https://docs.typingmind.com/security-and-compliance/privacy-policy)"
          },
          {
            Angebot: "Nutzungsbedingungen",
            Link: "[Nutzungsbedingungen](https://docs.typingmind.com/security-and-compliance/terms-of-service)"
          }
        ],
        note: "Tarife und Preise entsprechen der Kaufseite vom 24. Dezember 2026. API-Kosten und zusätzlicher Cloud-Speicher sind laut dieser Seite nicht enthalten."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "TypingMind"
        ],
        rows: [
          {
            Merkmal: "Letztes Update",
            TypingMind: "31. Dezember 2026"
          },
          {
            Merkmal: "Version",
            TypingMind: "Changelog nennt Daten"
          },
          {
            Merkmal: "Typ",
            TypingMind: "Chat-Oberfläche, kein eigenes Modell"
          },
          {
            Merkmal: "Lizenz",
            TypingMind: "Laut FAQ nicht Open Source"
          },
          {
            Merkmal: "Plattform",
            TypingMind: "Web, macOS-App, Setapp, PWA auf Handys"
          },
          {
            Merkmal: "Preis",
            TypingMind: "Einmalig, 39 bis 99 $ (Kaufseite)"
          },
          {
            Merkmal: "Geräte",
            TypingMind: "5 pro Lizenzschlüssel (Kaufseite)"
          },
          {
            Merkmal: "Unternehmen",
            TypingMind: "Typing Technology Co. Ltd. (AGB: Recht Singapurs)"
          }
        ]
      },
      whatIs: {
        id: "what-is-typingmind",
        title: "Was TypingMind kann",
        content: [
          "**TypingMind ist eine Chat-Oberfläche, die vor den KI-Modellen anderer Unternehmen sitzt.** Die Startseite nennt sie \"The private frontend for AI\"; Sie bringen API-Schlüssel mit, und die Anbieter rechnen direkt mit Ihnen ab.",
          "Laut Kaufseite kommen je nach Tarif Funktionen wie Agenten, Plugins, Spracheingabe, Websuche, Bilderkennung, Bilderzeugung, Sprachausgabe, Dokument-Upload, Multi-Modell-Chats, Projekte und MCP hinzu.",
          "Ein eigenes Produkt, TypingMind Teams, bietet Cloud- oder selbst gehostete Arbeitsbereiche für Organisationen. Diese Rezension behandelt nur die persönliche Lizenz."
        ]
      },
      setup: {
        id: "setup-guide",
        title: "So verbinden Sie ein lokales Modell mit TypingMind",
        content: [
          "**Nutzen Sie die Web-Version und fügen Sie Ihren Server als eigenes Modell hinzu, nach der [Ollama-](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) oder [LM-Studio-Anleitung](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) des Herstellers.**"
        ],
        numberedItems: [
          "Öffnen Sie typingmind.com und tragen Sie einen API-Schlüssel ein, oder lassen Sie ihn weg, wenn Sie nur den eigenen Server nutzen.",
          "Installieren Sie Ollama oder LM Studio und laden Sie ein Modell.",
          "Bei Ollama den Web-Ursprung von TypingMind in `OLLAMA_ORIGINS` erlauben (siehe [Ollama-FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)) und Ollama neu starten; bei LM Studio den lokalen Server starten.",
          "Öffnen Sie in TypingMind Models und wählen Sie Add Custom Model.",
          "Geben Sie Modell-ID und Endpunkt ein: `http://localhost:11434/v1/chat/completions` für Ollama oder `http://localhost:1234/v1/chat/completions` für LM Studio.",
          "Test and Save klicken, dann das Modell in einem neuen Chat wählen."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware- und Systemanforderungen",
        content: [
          "**TypingMind selbst läuft im Browser; die Hardware bestimmt ein lokales Modell.**"
        ],
        items: [
          "**App:** ein Webbrowser; die Dokumentation beschreibt außerdem eine macOS-App, eine Setapp-Version und eine PWA auf dem Handy.",
          "**Cloud-Modelle:** keine besondere Hardware, weil der Anbieter das Modell ausführt.",
          "**Lokale Modelle:** Speicher und Grafik hängen von Modell und Server ab; prüfen Sie die Anforderungen Ihres Modellservers."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "KI und Grenzen",
        content: [
          "**TypingMind führt selbst kein Modell aus; die Modelle kommen vom verbundenen Anbieter oder von einem Server, den Sie betreiben.** Der Hersteller beschreibt folgende Bausteine."
        ],
        columns: [
          "Baustein",
          "Angabe des Herstellers",
          "Grenze"
        ],
        rows: [
          {
            Baustein: "Cloud-Modelle",
            "Angabe des Herstellers": "Eigene API-Schlüssel, direkt aus dem Browser",
            Grenze: "Anbieter rechnen gesondert ab"
          },
          {
            Baustein: "Ollama, LM Studio",
            "Angabe des Herstellers": "Custom Model mit Server-Endpunkt hinzufügen",
            Grenze: "Doku nennt technische Kenntnisse"
          },
          {
            Baustein: "macOS- und Setapp-App",
            "Angabe des Herstellers": "Apple-Richtlinie blockiert reines http",
            Grenze: "Für Server HTTPS-Proxy nötig"
          },
          {
            Baustein: "Modell-Engine",
            "Angabe des Herstellers": "Modell über OpenAI-kompatible API",
            Grenze: "Server selbst betreiben und pflegen"
          }
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**Der Hersteller dokumentiert Ollama, LM Studio und LocalAI über einen OpenAI-kompatiblen Endpunkt.**"
        ],
        items: [
          "**Keine eingebaute Engine:** Den Modellserver betreiben Sie selbst.",
          "**macOS- und Setapp-App:** Dort ist http blockiert; die [HTTPS-Anleitung](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) richtet einen lokalen Proxy ein.",
          "**Web-Version:** Die Anleitungen nutzen http-Adressen auf dem eigenen Rechner."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        content: [
          "**Die Beispiele stammen von den Seiten des Herstellers und sind kein Testergebnis.**"
        ],
        items: [
          "**Anbieter vergleichen:** Premium bringt parallele Chats mit mehreren Modellen.",
          "**Mit Dokumenten arbeiten:** Ab dem Tarif Extended gibt es Dokument-Uploads.",
          "**Lange Dateien lesen:** Laut [Changelog](https://feedback.typingmind.com/changelog) vom 31. Dezember 2026 kann die KI Dateien der Knowledge Base öffnen und Passagen und Seiten lesen.",
          "**Eigenen Server nutzen:** mit einem Modell aus Ollama oder LM Studio neben Cloud-Modellen chatten."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Speicherung und Datenschutz",
        content: [
          "**Laut Datenschutzerklärung bleiben Daten standardmäßig im Browser; sie nennt drei Modi: statische Web-App, Self-Hosting und optionale Cloud.**"
        ],
        items: [
          "Die Erklärung (Stand 19. September 2026) sagt, API-Schlüssel, Chatverlauf, Prompts und Nachrichten würden lokal im Browser über Local Storage und IndexedDB gespeichert, und der Hersteller habe keinen Backend-Server, der sie liest.",
          "Anfragen an KI-Anbieter gehen laut Erklärung direkt vom Browser zum Anbieter; ein eingebauter Proxy ist optional und leitet Anfragen weiter, ohne sie zu lesen oder zu protokollieren.",
          "TypingMind Cloud (Sync, Backup, Teilen) ist optional; laut Erklärung liegen dann ausgewählte Chats, Prompts, Nachrichten, Agenten und Lesezeichen auf Servern des Herstellers, bei AWS im Ruhezustand verschlüsselt.",
          "Bei selbst gehosteten Installationen werden laut Erklärung keine Daten an den Hersteller übertragen oder für ihn zugänglich.",
          "Als erhobene Daten nennt die Erklärung E-Mail-Adresse, Name, Lizenzschlüssel, IP-Adresse, anonyme Absturzberichte und aggregierte Website-Statistiken; an KI-Anbieter gesendete Daten unterliegen deren Richtlinien.",
          "Die Nutzungsbedingungen nennen Typing Technology Co. Ltd. und unterliegen dem Recht Singapurs."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Ollama für alle öffnen.** Die TypingMind-Anleitung setzt `OLLAMA_HOST` auf 0.0.0.0 und `OLLAMA_ORIGINS` auf `*`; damit ist der Server im Netzwerk und für jede Webseite erreichbar. Lassen Sie die Standardadresse und erlauben Sie nur den nötigen Ursprung ([Ollama-FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "**http in der macOS-App nutzen.** Das ist blockiert; richten Sie den HTTPS-Proxy ein oder nutzen Sie die Web-Version.",
          "**API-Kosten für inbegriffen halten.** Laut Kaufseite enthält der Lizenzpreis sie nicht.",
          "**Von der Schlüsselverschlüsselung zu viel erwarten.** Laut Kaufseite schützt die Passwortverschlüsselung nur API-Schlüssel; Chats und Prompts liegen im normalen Browserspeicher."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "TypingMind im Vergleich",
        content: [
          "Diese Chat-Clients stehen ebenfalls im Verzeichnis."
        ],
        columns: [
          "Tool",
          "Wählen Sie es, wenn",
          "Lizenz"
        ],
        rows: [
          {
            Tool: "TypingMind",
            "Wählen Sie es, wenn": "Sie eine Browser-Oberfläche für viele Anbieter wollen",
            Lizenz: "Nicht Open Source"
          },
          {
            Tool: "[BoltAI](/de/power-local-llm/boltai-review)",
            "Wählen Sie es, wenn": "Sie einen nativen macOS-Chat-Client wollen",
            Lizenz: "Closed Source"
          },
          {
            Tool: "[Msty](/de/power-local-llm/msty-review)",
            "Wählen Sie es, wenn": "Sie eine Desktop-App für Mac, Windows und Linux wollen",
            Lizenz: "Closed Source"
          },
          {
            Tool: "[Jan](/de/power-local-llm/jan-review)",
            "Wählen Sie es, wenn": "Sie eine App wollen, die Modelle selbst ausführen kann",
            Lizenz: "Apache-2.0-Variante"
          },
          {
            Tool: "[DeepChat](/de/power-local-llm/deepchat-review)",
            "Wählen Sie es, wenn": "Sie einen Desktop-Client mit offener Lizenz wollen",
            Lizenz: "Apache 2.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Führt TypingMind KI-Modelle selbst aus?",
            a: "Nein. Laut Dokumentation des Herstellers kommen die Modelle über Anbieter-APIs mit eigenen Schlüsseln oder von einem Endpunkt, der mit der OpenAI-API kompatibel ist und den Sie selbst betreiben."
          },
          {
            q: "Kann sich TypingMind mit Ollama oder LM Studio verbinden?",
            a: "Ja, laut Dokumentation des Herstellers: Sie öffnen Models, wählen Add Custom Model und tragen den Server-Endpunkt ein, zum Beispiel http://localhost:11434/v1/chat/completions für Ollama oder http://localhost:1234/v1/chat/completions für LM Studio. Bei Ollama müssen zuerst die erlaubten Origins gesetzt werden, und die Seite verlangt einige technische Kenntnisse."
          },
          {
            q: "Funktioniert die macOS-App mit diesen Servern?",
            a: "Laut Dokumentation blockieren die macOS- und die Setapp-Version wegen der Sicherheitsrichtlinie von Apple reine http-Anfragen, daher ist ein HTTPS-Proxy auf Ihrem Rechner nötig. Die Anleitung nutzt Node.js, Homebrew, mkcert und local-ssl-proxy. Die Web-Version verwendet http."
          },
          {
            q: "Was kostet TypingMind?",
            a: "Laut Kaufseite des Herstellers vom 24. Dezember 2026: einmalig Standard 39 $, Extended 79 $, Premium 99 $ und Bulk 395 $ für bis zu 10 Nutzer, mit 14 Tagen Geld-zurück-Garantie. Jeder Lizenzschlüssel gilt für 5 Geräte; API-Kosten und zusätzlicher Cloud-Speicher sind nicht enthalten."
          },
          {
            q: "Ist TypingMind Open Source?",
            a: "Nein. Die Self-Host-FAQ des Herstellers sagt, die App sei nicht Open Source; der Lizenzschlüssel erlaubt nur, den kompilierten Code auf dem eigenen Server bereitzustellen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "TypingMind passt zu Menschen, die bereits mehrere KI-Anbieter bezahlen und ein gemeinsames Chatfenster mit Einmal-Lizenz wollen und, laut Hersteller, einen selbst betriebenen Modellserver anbinden können.",
          "Die Vorbehalte: Laut FAQ des Herstellers ist die App nicht Open Source, und ein Modellserver braucht technische Einrichtung und in der macOS-App einen HTTPS-Proxy."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Startseite und Kaufseite](https://www.typingmind.com/buy) — Tarife, Preise und Lizenz-FAQ.",
          "[Ollama-Anleitung](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) — Ollama anbinden.",
          "[LM-Studio-Anleitung](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) — LM Studio anbinden.",
          "[HTTPS-Anleitung](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) — macOS- und Setapp-Version.",
          "[Datenschutzerklärung](https://docs.typingmind.com/security-and-compliance/privacy-policy) — Speicherung und Datenverarbeitung.",
          "[Nutzungsbedingungen](https://docs.typingmind.com/security-and-compliance/terms-of-service) — Firmenname und anwendbares Recht.",
          "[Changelog](https://feedback.typingmind.com/changelog) — letztes Update, gelesen am 1. Januar 2027.",
          "[Ollama-FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) — Netzwerkadresse und erlaubte Ursprünge."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Lokale KI-Chats und Assistenten im Vergleich](/de/power-local-llm/local-llm-chat-assistants-compared) — Chat-Apps und Assistenten nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Tools für lokale KI."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/typingmind-review-hero-es.webp",
    title: "TypingMind Reseña: un solo chat para tus claves de IA",
    seoTitle: "TypingMind Reseña: un solo chat para tus claves de IA",
    intro: "TypingMind es una interfaz de chat que funciona con tus propias claves de API: conversas con varios proveedores en una sola ventana y les pagas directamente. Según la documentación del fabricante, también se conecta a servidores de modelos como Ollama y LM Studio. Esta reseña cubre la licencia única, qué se guarda y dónde, y los límites de la configuración.",
    metaDescription: "Reseña de TypingMind: una ventana de chat para tus claves de API de IA, con guías para Ollama y LM Studio, datos en el navegador y licencia única.",
    twitterDescription: "Un solo chat para tus claves de IA, con Ollama y LM Studio documentados y licencia única desde 39 $.",
    audience: "Personas que usan varios proveedores de IA, quieren una sola ventana de chat y desean leer las declaraciones del fabricante sobre almacenamiento y licencia antes de comprar.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "TypingMind review",
    targetKeywords: [
      "reseña typingmind",
      "typingmind ollama",
      "typingmind lm studio",
      "licencia typingmind",
      "alternativas typingmind"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**TypingMind es una app de chat en el navegador que reúne tus claves de IA en una sola ventana, con licencia única en lugar de suscripción.** Según la documentación del fabricante, también puede conectarse a Ollama, LM Studio y otros servidores con un punto de acceso compatible con OpenAI.",
    quickAnswerTop: {
      es: {
        question: "¿TypingMind guarda mis chats en mi propio dispositivo?",
        answer: "Según la política de privacidad del fabricante, por defecto sí: las claves de API, el historial, los prompts y los mensajes se guardan en el navegador (Local Storage e IndexedDB) y las solicitudes van directamente del navegador al proveedor de IA. La sincronización en la nube y el proxy integrado son opcionales.",
        bullets: [
          "Licencia única de 39 $ (Standard) a 99 $ (Premium) según la página de compra del fabricante; los proveedores de IA cobran la API aparte.",
          "Aplicación web, con una app para macOS y una versión de Setapp descritas en la documentación; sin modelo propio.",
          "Última actualización leída: entrada del registro de cambios del 31 de diciembre de 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Cómo conseguir TypingMind",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is-typingmind"
      },
      {
        label: "Cómo conectar un modelo local a TypingMind",
        anchor: "setup-guide"
      },
      {
        label: "Requisitos de hardware y sistema",
        anchor: "hardware-requirements"
      },
      {
        label: "IA y límites",
        anchor: "ai-and-limits"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-model-support"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Almacenamiento y privacidad",
        anchor: "privacy"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativas",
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
        id: "key-takeaways",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "TypingMind es una interfaz de chat que se vende con licencia única; las preguntas frecuentes del fabricante dicen que no es de código abierto y, según el fabricante, guarda los datos en el navegador por defecto y puede conectarse a Ollama, LM Studio y otros servidores de modelos."
          },
          {
            type: "plain-terms",
            text: "Añades claves de API de proveedores como OpenAI o Anthropic, o apuntas TypingMind a un servidor de modelos que ejecutas tú mismo, y chateas desde una sola ventana. La documentación indica que el modelo debe servirse mediante un endpoint compatible con OpenAI."
          }
        ],
        items: [
          "Licencia: compra única según la página de compra del fabricante: Standard 39 $, Extended 79 $, Premium 99 $, Bulk 395 $ para hasta 10 usuarios (leído el 24 de diciembre de 2026).",
          "Modelos: API de proveedores con tus claves, o un endpoint compatible con OpenAI; la documentación cubre Ollama, LM Studio y LocalAI.",
          "Almacenamiento: según la política de privacidad, los chats y las claves quedan en el navegador por defecto; la sincronización en la nube y el proxy son opcionales.",
          "Versiones de macOS y Setapp: según la documentación, se bloquean las solicitudes http simples, así que un servidor de modelos necesita un proxy HTTPS.",
          "Última actualización leída: 31 de diciembre de 2026 (registro de cambios)."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta reseña se basa en las páginas del fabricante; PromptQuorum no ha instalado ni probado TypingMind."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguir TypingMind",
        content: [
          "**Usa TypingMind en el navegador en typingmind.com tras comprar una licencia.** La documentación del fabricante también describe una app para macOS, una versión de Setapp y un paquete estático de autoalojamiento para quien tiene licencia."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[typingmind.com](https://www.typingmind.com)"
          },
          {
            Elemento: "Planes y licencia",
            Enlace: "[Página de compra](https://www.typingmind.com/buy)"
          },
          {
            Elemento: "Guía de Ollama",
            Enlace: "[Configuración de Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama)"
          },
          {
            Elemento: "Guía de LM Studio",
            Enlace: "[Configuración de LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio)"
          },
          {
            Elemento: "HTTPS para la app de macOS",
            Enlace: "[Guía de HTTPS](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap)"
          },
          {
            Elemento: "Paquete de autoalojamiento",
            Enlace: "[TypingMind en GitHub](https://github.com/TypingMind/typingmind)"
          },
          {
            Elemento: "Política de privacidad",
            Enlace: "[Política de privacidad](https://docs.typingmind.com/security-and-compliance/privacy-policy)"
          },
          {
            Elemento: "Términos del servicio",
            Enlace: "[Términos del servicio](https://docs.typingmind.com/security-and-compliance/terms-of-service)"
          }
        ],
        note: "Los planes y precios son los de la página de compra del 24 de diciembre de 2026. Según esa página, no incluyen los costes de API ni el almacenamiento adicional en la nube."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "TypingMind"
        ],
        rows: [
          {
            Atributo: "Última actualización",
            TypingMind: "31 de diciembre de 2026"
          },
          {
            Atributo: "Versión",
            TypingMind: "Registro por fechas"
          },
          {
            Atributo: "Tipo",
            TypingMind: "Interfaz de chat, sin modelo propio"
          },
          {
            Atributo: "Licencia",
            TypingMind: "No es código abierto (FAQ)"
          },
          {
            Atributo: "Plataforma",
            TypingMind: "Web, app macOS, Setapp, PWA en móvil"
          },
          {
            Atributo: "Precio",
            TypingMind: "Único, de 39 a 99 $ (página de compra)"
          },
          {
            Atributo: "Dispositivos",
            TypingMind: "5 por clave de licencia (compra)"
          },
          {
            Atributo: "Empresa",
            TypingMind: "Typing Technology Co. Ltd. (ley de Singapur)"
          }
        ]
      },
      whatIs: {
        id: "what-is-typingmind",
        title: "Qué hace TypingMind",
        content: [
          "**TypingMind es una interfaz de chat que se sitúa delante de los modelos de IA de otras empresas.** Su página de inicio la llama \"The private frontend for AI\"; tú aportas las claves de API y los proveedores te cobran directamente.",
          "Según la página de compra, los planes añaden, según el caso, agentes, plugins, entrada de voz, búsqueda web, visión, generación de imágenes, texto a voz, subida de documentos, chats multimodelo, proyectos y MCP.",
          "Un producto aparte, TypingMind Teams, ofrece espacios de trabajo alojados en la nube o autoalojados para organizaciones. Esta reseña cubre solo la licencia personal."
        ]
      },
      setup: {
        id: "setup-guide",
        title: "Cómo conectar un modelo local a TypingMind",
        content: [
          "**Usa la versión web y añade tu servidor como modelo propio, siguiendo la guía de [Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) o de [LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) del fabricante.**"
        ],
        numberedItems: [
          "Abre typingmind.com y añade una clave de API, o sáltalo si solo usarás tu servidor.",
          "Instala Ollama o LM Studio y carga un modelo.",
          "Con Ollama, permite el origen web de TypingMind en `OLLAMA_ORIGINS` (consulta las [preguntas de Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)) y reinícialo; con LM Studio, inicia el servidor local.",
          "En TypingMind, abre Models y elige Add Custom Model.",
          "Escribe el ID del modelo y el punto de acceso: `http://localhost:11434/v1/chat/completions` para Ollama o `http://localhost:1234/v1/chat/completions` para LM Studio.",
          "Pulsa Test and Save y elige el modelo en un chat nuevo."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware y sistema",
        content: [
          "**TypingMind funciona en el navegador; el modelo local es el que marca el hardware.**"
        ],
        items: [
          "**App:** un navegador; la documentación describe además una app de macOS, una versión Setapp y una instalación PWA en el móvil.",
          "**Modelos en la nube:** sin hardware especial, los ejecuta el proveedor.",
          "**Modelos locales:** memoria y gráfica dependen del modelo y del servidor; revisa los requisitos de tu servidor de modelos."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "IA y límites",
        content: [
          "**TypingMind no ejecuta ningún modelo por sí mismo; los modelos vienen del proveedor que conectas o de un servidor que ejecutas tú.** El fabricante describe las siguientes piezas."
        ],
        columns: [
          "Elemento",
          "Según el fabricante",
          "Límite"
        ],
        rows: [
          {
            Elemento: "Modelos en la nube",
            "Según el fabricante": "Tus claves de API, directo desde el navegador",
            "Límite": "Los proveedores cobran aparte"
          },
          {
            Elemento: "Ollama, LM Studio",
            "Según el fabricante": "Añadir modelo personalizado con el endpoint",
            "Límite": "La doc pide conocimientos técnicos"
          },
          {
            Elemento: "Apps macOS y Setapp",
            "Según el fabricante": "Política de Apple bloquea http simple",
            "Límite": "Servidores necesitan proxy HTTPS"
          },
          {
            Elemento: "Motor del modelo",
            "Según el fabricante": "Modelo servido por API compatible OpenAI",
            "Límite": "Tú ejecutas y actualizas el servidor"
          }
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Compatibilidad con modelos locales",
        content: [
          "**El fabricante documenta Ollama, LM Studio y LocalAI mediante un punto de acceso compatible con OpenAI.**"
        ],
        items: [
          "**Sin motor propio:** el servidor de modelos lo ejecutas tú.",
          "**Apps de macOS y Setapp:** ahí el http está bloqueado; la [guía HTTPS](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) monta un proxy local.",
          "**Versión web:** las guías usan direcciones http de tu propio equipo."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        content: [
          "**Proceden de las páginas del fabricante y no son resultados de una prueba.**"
        ],
        items: [
          "**Comparar proveedores:** Premium añade chats paralelos con varios modelos.",
          "**Trabajar con documentos:** desde el plan Extended se pueden subir documentos.",
          "**Leer archivos largos:** el [registro de cambios](https://feedback.typingmind.com/changelog) del 31 de diciembre de 2026 dice que la IA puede abrir archivos de la base de conocimiento y leer pasajes y páginas.",
          "**Usar tu servidor:** conversa con un modelo de Ollama o LM Studio junto a los de la nube."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Almacenamiento y privacidad",
        content: [
          "**La política de privacidad dice que los datos se quedan en el navegador por defecto y distingue tres modos: aplicación web estática, autoalojamiento y nube opcional.**"
        ],
        items: [
          "La política (última actualización: 19 de septiembre de 2026) dice que las claves de API, el historial, los prompts y los mensajes se guardan localmente en el navegador mediante Local Storage e IndexedDB, y que el fabricante no tiene un servidor backend que los lea.",
          "Según la política, las solicitudes a los proveedores de IA van directamente del navegador al proveedor; un proxy integrado es opcional y reenvía las solicitudes sin leerlas ni registrarlas.",
          "TypingMind Cloud (sincronización, copia de seguridad, compartir) es opcional; según la política, entonces se guardan en servidores del fabricante los chats, prompts, mensajes, agentes y marcadores seleccionados, cifrados en reposo en AWS.",
          "Para despliegues autoalojados, la política dice que no se envían datos al fabricante ni son accesibles para él.",
          "La política enumera correo electrónico, nombre, clave de licencia, dirección IP, registros anónimos de fallos y analítica agregada del sitio como datos recogidos; los datos enviados a los proveedores de IA se rigen por las políticas de estos.",
          "Los términos del servicio nombran a Typing Technology Co. Ltd. y se rigen por las leyes de Singapur."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Abrir Ollama a cualquiera.** La guía de TypingMind pone `OLLAMA_HOST` en 0.0.0.0 y `OLLAMA_ORIGINS` en `*`; así el servidor queda accesible en tu red y para cualquier web. Mantén la dirección por defecto y permite solo el origen necesario ([preguntas de Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "**Usar http en la app de macOS.** Está bloqueado; monta el proxy HTTPS o usa la versión web.",
          "**Dar por incluido el coste de la API.** La página de compra dice que el precio de la licencia no lo incluye.",
          "**Esperar demasiado del cifrado de claves.** Según la página de compra, el cifrado con contraseña solo cubre las claves de API; chats y prompts usan el almacenamiento normal del navegador."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "TypingMind frente a alternativas",
        content: [
          "Estos clientes de chat también están en el directorio."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Licencia"
        ],
        rows: [
          {
            Herramienta: "TypingMind",
            "Elígela si": "Quieres una interfaz web para muchos proveedores",
            Licencia: "No es código abierto"
          },
          {
            Herramienta: "[BoltAI](/es/power-local-llm/boltai-review)",
            "Elígela si": "Quieres un cliente de chat nativo para macOS",
            Licencia: "Código cerrado"
          },
          {
            Herramienta: "[Msty](/es/power-local-llm/msty-review)",
            "Elígela si": "Quieres una app para Mac, Windows y Linux",
            Licencia: "Código cerrado"
          },
          {
            Herramienta: "[Jan](/es/power-local-llm/jan-review)",
            "Elígela si": "Quieres una app que pueda ejecutar modelos",
            Licencia: "Variante de Apache 2.0"
          },
          {
            Herramienta: "[DeepChat](/es/power-local-llm/deepchat-review)",
            "Elígela si": "Quieres un cliente de escritorio con licencia abierta",
            Licencia: "Apache 2.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿TypingMind ejecuta modelos de IA por sí mismo?",
            a: "No. Según la documentación del fabricante, los modelos vienen de API de proveedores con tus claves, o de un endpoint compatible con la API de OpenAI que ejecutas tú."
          },
          {
            q: "¿Puede TypingMind conectarse a Ollama o LM Studio?",
            a: "Sí, según la documentación del fabricante: abres Models, eliges Add Custom Model e introduces el endpoint del servidor, por ejemplo http://localhost:11434/v1/chat/completions para Ollama o http://localhost:1234/v1/chat/completions para LM Studio. En Ollama primero hay que definir los orígenes permitidos, y la página pide algunos conocimientos técnicos."
          },
          {
            q: "¿Funciona la app de macOS con estos servidores?",
            a: "La documentación dice que las versiones de macOS y Setapp bloquean las solicitudes http simples por la política de seguridad de Apple, así que hace falta un proxy HTTPS en tu equipo. La guía usa Node.js, Homebrew, mkcert y local-ssl-proxy. La versión web usa http."
          },
          {
            q: "¿Cuánto cuesta TypingMind?",
            a: "Según la página de compra del fabricante del 24 de diciembre de 2026: pago único de Standard 39 $, Extended 79 $, Premium 99 $ y Bulk 395 $ para hasta 10 usuarios, con garantía de devolución de 14 días. Cada clave de licencia sirve para 5 dispositivos; los costes de API y el almacenamiento adicional en la nube no están incluidos."
          },
          {
            q: "¿TypingMind es de código abierto?",
            a: "No. Las preguntas frecuentes de autoalojamiento del fabricante dicen que la app no es de código abierto; la clave de licencia solo permite desplegar el código compilado en tu propio servidor."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "TypingMind encaja con quienes ya pagan varios proveedores de IA y quieren una sola ventana de chat con licencia única y, según el fabricante, la opción de conectar un servidor de modelos que ejecutan ellos mismos.",
          "Las reservas: las preguntas frecuentes del fabricante dicen que la app no es de código abierto, y usar un servidor de modelos requiere configuración técnica y, en la app de macOS, un proxy HTTPS."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Página de inicio y de compra](https://www.typingmind.com/buy) — planes, precios y preguntas sobre la licencia.",
          "[Guía de Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) — conectar Ollama.",
          "[Guía de LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) — conectar LM Studio.",
          "[Guía de HTTPS](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) — versiones de macOS y Setapp.",
          "[Política de privacidad](https://docs.typingmind.com/security-and-compliance/privacy-policy) — almacenamiento y tratamiento de datos.",
          "[Términos del servicio](https://docs.typingmind.com/security-and-compliance/terms-of-service) — nombre de la empresa y ley aplicable.",
          "[Registro de cambios](https://feedback.typingmind.com/changelog) — última actualización, leído el 1 de enero de 2027.",
          "[Preguntas de Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) — dirección de red y orígenes permitidos."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Chats y asistentes de IA local, comparados](/es/power-local-llm/local-llm-chat-assistants-compared) — apps de chat y asistentes lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/typingmind-review-hero-fr.webp",
    title: "TypingMind Avis : un seul chat pour vos clés d’IA",
    seoTitle: "TypingMind Avis : un seul chat pour vos clés d’IA",
    intro: "TypingMind est une interface de chat qui fonctionne avec vos propres clés d’API : vous discutez avec plusieurs fournisseurs dans une seule fenêtre et les payez directement. Selon la documentation de l’éditeur, elle se connecte aussi à des serveurs de modèles comme Ollama et LM Studio. Cet avis couvre la licence unique, ce qui est stocké où et les limites de la configuration.",
    metaDescription: "Avis TypingMind : une fenêtre de chat pour vos clés d’API d’IA, avec guides Ollama et LM Studio, stockage dans le navigateur et licence unique.",
    twitterDescription: "Une fenêtre de chat pour vos clés d’IA, avec Ollama et LM Studio documentés et une licence unique dès 39 $.",
    audience: "Les personnes qui utilisent plusieurs fournisseurs d’IA, veulent une seule fenêtre de chat et souhaitent lire les déclarations de l’éditeur sur le stockage et la licence avant d’acheter.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "TypingMind review",
    targetKeywords: [
      "test typingmind",
      "typingmind ollama",
      "typingmind lm studio",
      "licence typingmind",
      "alternatives typingmind"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**TypingMind est une application de chat dans le navigateur qui réunit vos clés d’IA dans une seule fenêtre, avec une licence unique au lieu d’un abonnement.** Selon la documentation de l’éditeur, elle peut aussi se connecter à Ollama, LM Studio et d’autres serveurs à interface compatible OpenAI.",
    quickAnswerTop: {
      fr: {
        question: "TypingMind garde-t-il mes conversations sur mon propre appareil ?",
        answer: "Selon la politique de confidentialité de l’éditeur, oui par défaut : les clés d’API, l’historique, les prompts et les messages sont stockés dans le navigateur (Local Storage et IndexedDB), et les requêtes vont directement du navigateur au fournisseur d’IA. La synchronisation cloud et le proxy intégré sont facultatifs.",
        bullets: [
          "Licence unique de 39 $ (Standard) à 99 $ (Premium) selon la page d’achat de l’éditeur ; les fournisseurs facturent l’usage de l’API séparément.",
          "Application web, avec une application macOS et une version Setapp décrites dans la documentation ; pas de modèle propre.",
          "Dernière mise à jour lue : entrée du journal des modifications du 31 décembre 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir TypingMind",
        anchor: "get-it"
      },
      {
        label: "En un coup d’œil",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait l’application",
        anchor: "what-is-typingmind"
      },
      {
        label: "Connecter un modèle local à TypingMind",
        anchor: "setup-guide"
      },
      {
        label: "Configuration requise",
        anchor: "hardware-requirements"
      },
      {
        label: "IA et limites",
        anchor: "ai-and-limits"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-model-support"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Stockage et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        label: "Pour aller plus loin",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "TypingMind est une interface de chat vendue avec une licence unique ; la FAQ de l’éditeur indique qu’elle n’est pas open source, et selon l’éditeur elle stocke les données dans le navigateur par défaut et peut se connecter à Ollama, LM Studio et à d’autres serveurs de modèles."
          },
          {
            type: "plain-terms",
            text: "Vous ajoutez des clés d’API de fournisseurs comme OpenAI ou Anthropic, ou vous pointez TypingMind vers un serveur de modèles que vous faites tourner vous-même, puis vous discutez dans une seule fenêtre. La documentation précise que le modèle doit être servi par un point d’accès compatible OpenAI."
          }
        ],
        items: [
          "Licence : achat unique selon la page d’achat de l’éditeur : Standard 39 $, Extended 79 $, Premium 99 $, Bulk 395 $ jusqu’à 10 utilisateurs (lu le 24 décembre 2026).",
          "Modèles : API de fournisseurs avec vos clés, ou point d’accès compatible OpenAI ; la documentation traite Ollama, LM Studio et LocalAI.",
          "Stockage : selon la politique de confidentialité, conversations et clés restent dans le navigateur par défaut ; synchronisation cloud et proxy sont facultatifs.",
          "Versions macOS et Setapp : selon la documentation, les requêtes http simples sont bloquées, un proxy HTTPS est donc nécessaire pour un serveur de modèles.",
          "Dernière mise à jour lue : 31 décembre 2026 (journal des modifications) ."
        ],
        callouts: [
          {
            type: "note",
            text: "Cet avis repose sur les pages de l’éditeur ; PromptQuorum n’a ni installé ni testé TypingMind."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir TypingMind",
        content: [
          "**Utilisez TypingMind dans le navigateur sur typingmind.com après l’achat d’une licence.** La documentation de l’éditeur décrit aussi une application macOS, une version Setapp et un paquet d’auto-hébergement statique pour les titulaires d’une licence."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[typingmind.com](https://www.typingmind.com)"
          },
          {
            "Élément": "Offres et licence",
            Lien: "[Page d’achat](https://www.typingmind.com/buy)"
          },
          {
            "Élément": "Guide Ollama",
            Lien: "[Configuration Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama)"
          },
          {
            "Élément": "Guide LM Studio",
            Lien: "[Configuration LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio)"
          },
          {
            "Élément": "HTTPS pour l’application macOS",
            Lien: "[Guide HTTPS](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap)"
          },
          {
            "Élément": "Paquet d’auto-hébergement",
            Lien: "[TypingMind sur GitHub](https://github.com/TypingMind/typingmind)"
          },
          {
            "Élément": "Politique de confidentialité",
            Lien: "[Politique de confidentialité](https://docs.typingmind.com/security-and-compliance/privacy-policy)"
          },
          {
            "Élément": "Conditions d’utilisation",
            Lien: "[Conditions d’utilisation](https://docs.typingmind.com/security-and-compliance/terms-of-service)"
          }
        ],
        note: "Les offres et prix sont ceux de la page d’achat du 24 décembre 2026. Les coûts d’API et le stockage cloud supplémentaire ne sont pas inclus, selon cette page."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En un coup d’œil",
        columns: [
          "Critère",
          "TypingMind"
        ],
        rows: [
          {
            "Critère": "Dernière mise à jour",
            TypingMind: "31 décembre 2026"
          },
          {
            "Critère": "Version",
            TypingMind: "Journal daté"
          },
          {
            "Critère": "Type",
            TypingMind: "Interface de chat, pas de modèle propre"
          },
          {
            "Critère": "Licence",
            TypingMind: "Pas open source (FAQ éditeur)"
          },
          {
            "Critère": "Plateforme",
            TypingMind: "Web, app macOS, Setapp, PWA mobile"
          },
          {
            "Critère": "Prix",
            TypingMind: "Unique, 39 à 99 $ (page d’achat)"
          },
          {
            "Critère": "Appareils",
            TypingMind: "5 par clé de licence (page d’achat)"
          },
          {
            "Critère": "Société",
            TypingMind: "Typing Technology Co. Ltd. (droit de Singapour)"
          }
        ]
      },
      whatIs: {
        id: "what-is-typingmind",
        title: "Ce que fait TypingMind",
        content: [
          "**TypingMind est une interface de chat placée devant les modèles d’IA d’autres entreprises.** Sa page d’accueil la décrit comme « The private frontend for AI » ; vous apportez vos clés d’API et les fournisseurs vous facturent directement.",
          "Selon la page d’achat, les offres ajoutent selon le cas des agents, des plugins, la saisie vocale, la recherche web, la vision, la génération d’images, la synthèse vocale, l’import de documents, les chats multi-modèles, les projets et MCP.",
          "Un produit distinct, TypingMind Teams, propose des espaces de travail hébergés dans le cloud ou auto-hébergés pour les organisations. Cet avis ne couvre que la licence personnelle."
        ]
      },
      setup: {
        id: "setup-guide",
        title: "Connecter un modèle local à TypingMind",
        content: [
          "**Utilisez la version web et ajoutez votre serveur comme modèle personnalisé, selon le guide [Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) ou [LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) de l’éditeur.**"
        ],
        numberedItems: [
          "Ouvrez typingmind.com et saisissez une clé d’API, ou ignorez cette étape si vous n’utilisez que votre serveur.",
          "Installez Ollama ou LM Studio et chargez un modèle.",
          "Avec Ollama, autorisez l’origine web de TypingMind dans `OLLAMA_ORIGINS` (voir la [FAQ d’Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)) puis redémarrez ; avec LM Studio, démarrez le serveur local.",
          "Dans TypingMind, ouvrez Models puis Add Custom Model.",
          "Saisissez l’identifiant et le point d’accès : `http://localhost:11434/v1/chat/completions` pour Ollama ou `http://localhost:1234/v1/chat/completions` pour LM Studio.",
          "Cliquez sur Test and Save, puis choisissez le modèle dans une nouvelle discussion."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration requise",
        content: [
          "**TypingMind tourne dans le navigateur ; c’est le modèle local qui fixe le matériel.**"
        ],
        items: [
          "**Application :** un navigateur web ; la documentation décrit aussi une application macOS, une version Setapp et une installation PWA sur téléphone.",
          "**Modèles cloud :** aucun matériel particulier, le fournisseur exécute le modèle.",
          "**Modèles locaux :** mémoire et carte graphique dépendent du modèle et du serveur ; vérifiez les exigences de votre serveur de modèles."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "IA et limites",
        content: [
          "**TypingMind n’exécute aucun modèle lui-même ; les modèles viennent du fournisseur connecté ou d’un serveur que vous faites tourner.** L’éditeur décrit les éléments suivants."
        ],
        columns: [
          "Élément",
          "Selon l’éditeur",
          "Limite"
        ],
        rows: [
          {
            "Élément": "Modèles cloud",
            "Selon l’éditeur": "Vos clés d’API, directement du navigateur",
            Limite: "Facturation séparée des fournisseurs"
          },
          {
            "Élément": "Ollama, LM Studio",
            "Selon l’éditeur": "Ajouter un modèle perso avec l’adresse du serveur",
            Limite: "Docs : compétences techniques requises"
          },
          {
            "Élément": "Apps macOS et Setapp",
            "Selon l’éditeur": "Règle Apple : http simple bloqué",
            Limite: "Proxy HTTPS requis pour un serveur"
          },
          {
            "Élément": "Moteur de modèle",
            "Selon l’éditeur": "Modèle servi via API compatible OpenAI",
            Limite: "Vous gérez et mettez à jour le serveur"
          }
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Prise en charge des modèles locaux",
        content: [
          "**L’éditeur documente Ollama, LM Studio et LocalAI via un point d’accès compatible OpenAI.**"
        ],
        items: [
          "**Pas de moteur intégré :** vous faites tourner le serveur de modèles.",
          "**Applications macOS et Setapp :** le http y est bloqué ; le [guide HTTPS](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) met en place un proxy local.",
          "**Version web :** les guides utilisent des adresses http sur votre ordinateur."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        content: [
          "**Ils viennent des pages de l’éditeur et ne sont pas des résultats de test.**"
        ],
        items: [
          "**Comparer des fournisseurs :** Premium ajoute les discussions parallèles avec plusieurs modèles.",
          "**Travailler sur des documents :** à partir de l’offre Extended, l’envoi de documents est inclus.",
          "**Lire de longs fichiers :** le [journal des modifications](https://feedback.typingmind.com/changelog) du 31 décembre 2026 indique que l’IA peut ouvrir les fichiers de la base de connaissances et en lire des passages et des pages.",
          "**Utiliser votre serveur :** discutez avec un modèle d’Ollama ou de LM Studio à côté des modèles cloud."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Stockage et confidentialité",
        content: [
          "**La politique de confidentialité indique que les données restent dans le navigateur par défaut et distingue trois modes : application web statique, auto-hébergement et cloud facultatif.**"
        ],
        items: [
          "La politique (dernière mise à jour le 19 septembre 2026) indique que les clés d’API, l’historique, les prompts et les messages sont stockés localement dans le navigateur via Local Storage et IndexedDB, et que l’éditeur n’a pas de serveur backend qui les lit.",
          "Elle indique que les requêtes vers les fournisseurs d’IA vont directement du navigateur au fournisseur ; un proxy intégré est facultatif et transmet les requêtes sans les lire ni les journaliser.",
          "TypingMind Cloud (synchronisation, sauvegarde, partage) est facultatif ; selon la politique, des conversations, prompts, messages, agents et favoris choisis sont alors stockés sur les serveurs de l’éditeur, chiffrés au repos sur AWS.",
          "Pour les déploiements auto-hébergés, la politique indique qu’aucune donnée n’est envoyée à l’éditeur ni accessible par lui.",
          "La politique cite adresse e-mail, nom, clé de licence, adresse IP, journaux de plantage anonymes et statistiques agrégées du site comme données collectées ; les données envoyées aux fournisseurs d’IA relèvent de leurs politiques.",
          "Les conditions d’utilisation nomment Typing Technology Co. Ltd. et sont régies par le droit de Singapour."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Ouvrir Ollama à tous.** Le guide TypingMind met `OLLAMA_HOST` à 0.0.0.0 et `OLLAMA_ORIGINS` à `*` ; le serveur devient accessible au réseau et à n’importe quelle page web. Gardez l’adresse par défaut et n’autorisez que l’origine nécessaire ([FAQ d’Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "**Utiliser http dans l’application macOS.** C’est bloqué ; configurez le proxy HTTPS ou prenez la version web.",
          "**Croire les coûts d’API inclus.** La page d’achat précise que le prix de la licence ne les comprend pas.",
          "**Attendre trop du chiffrement des clés.** Selon la page d’achat, le chiffrement par mot de passe ne couvre que les clés d’API ; les discussions et prompts restent dans le stockage normal du navigateur."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "TypingMind face aux alternatives",
        content: [
          "Ces clients de chat figurent aussi dans l’annuaire."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Licence"
        ],
        rows: [
          {
            Outil: "TypingMind",
            "À choisir si": "Vous voulez une interface web pour de nombreux fournisseurs",
            Licence: "Pas open source"
          },
          {
            Outil: "[BoltAI](/fr/power-local-llm/boltai-review)",
            "À choisir si": "Vous voulez un client de chat natif macOS",
            Licence: "Code fermé"
          },
          {
            Outil: "[Msty](/fr/power-local-llm/msty-review)",
            "À choisir si": "Vous voulez une appli pour Mac, Windows et Linux",
            Licence: "Code fermé"
          },
          {
            Outil: "[Jan](/fr/power-local-llm/jan-review)",
            "À choisir si": "Vous voulez une appli qui peut exécuter des modèles",
            Licence: "Variante Apache 2.0"
          },
          {
            Outil: "[DeepChat](/fr/power-local-llm/deepchat-review)",
            "À choisir si": "Vous voulez un client de bureau sous licence ouverte",
            Licence: "Apache 2.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "TypingMind exécute-t-il lui-même des modèles d’IA ?",
            a: "Non. Selon la documentation de l’éditeur, les modèles viennent d’API de fournisseurs avec vos clés, ou d’un point d’accès compatible avec l’API OpenAI que vous faites tourner vous-même."
          },
          {
            q: "TypingMind peut-il se connecter à Ollama ou LM Studio ?",
            a: "Oui, selon la documentation de l’éditeur : vous ouvrez Models, choisissez Add Custom Model et saisissez l’adresse du serveur, par exemple http://localhost:11434/v1/chat/completions pour Ollama ou http://localhost:1234/v1/chat/completions pour LM Studio. Ollama exige d’abord de définir les origines autorisées, et la page demande quelques compétences techniques."
          },
          {
            q: "L’application macOS fonctionne-t-elle avec ces serveurs ?",
            a: "La documentation indique que les versions macOS et Setapp bloquent les requêtes http simples à cause de la politique de sécurité d’Apple ; un proxy HTTPS sur votre ordinateur est donc nécessaire. Le guide utilise Node.js, Homebrew, mkcert et local-ssl-proxy. La version web utilise http."
          },
          {
            q: "Combien coûte TypingMind ?",
            a: "Selon la page d’achat de l’éditeur du 24 décembre 2026 : paiement unique Standard 39 $, Extended 79 $, Premium 99 $ et Bulk 395 $ jusqu’à 10 utilisateurs, avec garantie de remboursement de 14 jours. Chaque clé de licence fonctionne sur 5 appareils ; les coûts d’API et le stockage cloud supplémentaire ne sont pas inclus."
          },
          {
            q: "TypingMind est-il open source ?",
            a: "Non. La FAQ d’auto-hébergement de l’éditeur indique que l’application n’est pas open source ; la clé de licence autorise seulement à déployer le code compilé sur votre propre serveur."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "TypingMind convient aux personnes qui paient déjà plusieurs fournisseurs d’IA et veulent une seule fenêtre de chat avec une licence unique et, selon l’éditeur, la possibilité de connecter un serveur de modèles qu’elles font tourner elles-mêmes.",
          "Les réserves : la FAQ de l’éditeur indique que l’application n’est pas open source, et utiliser un serveur de modèles demande une configuration technique et, dans l’application macOS, un proxy HTTPS."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Page d’accueil et page d’achat](https://www.typingmind.com/buy) — offres, prix et FAQ de licence.",
          "[Guide Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) — connecter Ollama.",
          "[Guide LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) — connecter LM Studio.",
          "[Guide HTTPS](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) — versions macOS et Setapp.",
          "[Politique de confidentialité](https://docs.typingmind.com/security-and-compliance/privacy-policy) — stockage et traitement des données.",
          "[Conditions d’utilisation](https://docs.typingmind.com/security-and-compliance/terms-of-service) — nom de la société et droit applicable.",
          "[Journal des modifications](https://feedback.typingmind.com/changelog) — dernière mise à jour, lu le 1er janvier 2027.",
          "[FAQ d’Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) — adresse réseau et origines autorisées."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Pour aller plus loin",
        items: [
          "[Chats et assistants d’IA locale comparés](/fr/power-local-llm/local-llm-chat-assistants-compared) — applications de chat et assistants côte à côte.",
          "[Annuaire des applications d’IA locale](/fr/directory) — plus d’outils d’IA locale."
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/typingmind-review-hero-pt.webp",
    title: "TypingMind Análise: um só chat para suas chaves de IA",
    seoTitle: "TypingMind Análise: um só chat para suas chaves de IA",
    intro: "O TypingMind é uma interface de chat que funciona com suas próprias chaves de API: você conversa com vários provedores em uma janela e paga direto a eles. Segundo a documentação do fabricante, ele também se conecta a servidores de modelos como Ollama e LM Studio. Esta análise cobre a licença única, o que é armazenado e onde, e os limites da configuração.",
    metaDescription: "Análise do TypingMind: uma janela de chat para suas chaves de API de IA, com guias para Ollama e LM Studio, dados no navegador e licença única.",
    twitterDescription: "Um só chat para suas chaves de IA, com Ollama e LM Studio documentados e licença única a partir de US$ 39.",
    audience: "Pessoas que usam vários provedores de IA, querem uma única janela de chat e desejam ler as declarações do fabricante sobre armazenamento e licença antes de comprar.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "TypingMind review",
    targetKeywords: [
      "análise typingmind",
      "typingmind ollama",
      "typingmind lm studio",
      "licença typingmind",
      "alternativas typingmind"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O TypingMind é um app de chat no navegador que reúne suas chaves de IA em uma única janela, com licença única em vez de assinatura.** Segundo a documentação do fabricante, também pode se conectar ao Ollama, ao LM Studio e a outros servidores com endpoint compatível com OpenAI.",
    quickAnswerTop: {
      pt: {
        question: "O TypingMind guarda meus chats no meu próprio dispositivo?",
        answer: "Segundo a política de privacidade do fabricante, por padrão sim: chaves de API, histórico, prompts e mensagens ficam no navegador (Local Storage e IndexedDB), e as solicitações vão direto do navegador ao provedor de IA. A sincronização na nuvem e o proxy embutido são opcionais.",
        bullets: [
          "Licença única de US$ 39 (Standard) a US$ 99 (Premium), segundo a página de compra do fabricante; os provedores de IA cobram a API à parte.",
          "Aplicativo web, com app para macOS e versão Setapp descritos na documentação; sem modelo próprio.",
          "Última atualização lida: entrada do registro de alterações de 31 de dezembro de 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Como obter o TypingMind",
        anchor: "get-it"
      },
      {
        label: "Resumo rápido",
        anchor: "at-a-glance"
      },
      {
        label: "O que ele faz",
        anchor: "what-is-typingmind"
      },
      {
        label: "Como conectar um modelo local ao TypingMind",
        anchor: "setup-guide"
      },
      {
        label: "Requisitos de hardware e sistema",
        anchor: "hardware-requirements"
      },
      {
        label: "IA e limites",
        anchor: "ai-and-limits"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-model-support"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Armazenamento e privacidade",
        anchor: "privacy"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O TypingMind é uma interface de chat vendida com licença única; as perguntas frequentes do fabricante dizem que não é de código aberto e, segundo o fabricante, guarda os dados no navegador por padrão e pode se conectar a Ollama, LM Studio e outros servidores de modelos."
          },
          {
            type: "plain-terms",
            text: "Você adiciona chaves de API de provedores como OpenAI ou Anthropic, ou aponta o TypingMind para um servidor de modelos que você mesmo executa, e conversa em uma única janela. A documentação informa que o modelo precisa ser servido por um endpoint compatível com a OpenAI."
          }
        ],
        items: [
          "Licença: compra única segundo a página de compra do fabricante: Standard US$ 39, Extended US$ 79, Premium US$ 99, Bulk US$ 395 para até 10 usuários (lido em 24 de dezembro de 2026).",
          "Modelos: APIs de provedores com suas chaves, ou um endpoint compatível com a OpenAI; a documentação cobre Ollama, LM Studio e LocalAI.",
          "Armazenamento: segundo a política de privacidade, chats e chaves ficam no navegador por padrão; sincronização na nuvem e proxy são opcionais.",
          "Versões para macOS e Setapp: segundo a documentação, solicitações http simples são bloqueadas, então um servidor de modelos precisa de um proxy HTTPS.",
          "Última atualização lida: 31 de dezembro de 2026 (registro de alterações)."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta análise se baseia nas páginas do fabricante; a PromptQuorum não instalou nem testou o TypingMind."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter o TypingMind",
        content: [
          "**Use o TypingMind no navegador em typingmind.com depois de comprar uma licença.** A documentação do fabricante também descreve um app para macOS, uma versão Setapp e um pacote estático de hospedagem própria para quem tem licença."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[typingmind.com](https://www.typingmind.com)"
          },
          {
            Item: "Planos e licença",
            Link: "[Página de compra](https://www.typingmind.com/buy)"
          },
          {
            Item: "Guia do Ollama",
            Link: "[Configuração do Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama)"
          },
          {
            Item: "Guia do LM Studio",
            Link: "[Configuração do LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio)"
          },
          {
            Item: "HTTPS para o app macOS",
            Link: "[Guia de HTTPS](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap)"
          },
          {
            Item: "Pacote de hospedagem própria",
            Link: "[TypingMind no GitHub](https://github.com/TypingMind/typingmind)"
          },
          {
            Item: "Política de privacidade",
            Link: "[Política de privacidade](https://docs.typingmind.com/security-and-compliance/privacy-policy)"
          },
          {
            Item: "Termos de serviço",
            Link: "[Termos de serviço](https://docs.typingmind.com/security-and-compliance/terms-of-service)"
          }
        ],
        note: "Planos e preços são os da página de compra de 24 de dezembro de 2026. Segundo essa página, custos de API e armazenamento extra na nuvem não estão incluídos."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Resumo rápido",
        columns: [
          "Atributo",
          "TypingMind"
        ],
        rows: [
          {
            Atributo: "Última atualização",
            TypingMind: "31 de dezembro de 2026"
          },
          {
            Atributo: "Versão",
            TypingMind: "Registro por datas"
          },
          {
            Atributo: "Tipo",
            TypingMind: "Interface de chat, sem modelo próprio"
          },
          {
            Atributo: "Licença",
            TypingMind: "Não é código aberto (FAQ)"
          },
          {
            Atributo: "Plataforma",
            TypingMind: "Web, app macOS, Setapp, PWA no celular"
          },
          {
            Atributo: "Preço",
            TypingMind: "Único, US$ 39 a 99 (página de compra)"
          },
          {
            Atributo: "Dispositivos",
            TypingMind: "5 por chave de licença (compra)"
          },
          {
            Atributo: "Empresa",
            TypingMind: "Typing Technology Co. Ltd. (lei de Singapura)"
          }
        ]
      },
      whatIs: {
        id: "what-is-typingmind",
        title: "O que o TypingMind faz",
        content: [
          "**O TypingMind é uma interface de chat que fica na frente dos modelos de IA de outras empresas.** A página inicial o chama de \"The private frontend for AI\"; você traz as chaves de API e os provedores cobram diretamente de você.",
          "Segundo a página de compra, os planos acrescentam, conforme o caso, agentes, plugins, entrada de voz, busca na web, visão, geração de imagens, texto para fala, envio de documentos, chats com vários modelos, projetos e MCP.",
          "Um produto separado, o TypingMind Teams, oferece espaços de trabalho hospedados na nuvem ou em servidor próprio para organizações. Esta análise cobre apenas a licença pessoal."
        ]
      },
      setup: {
        id: "setup-guide",
        title: "Como conectar um modelo local ao TypingMind",
        content: [
          "**Use a versão web e adicione seu servidor como modelo personalizado, seguindo o guia do [Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) ou do [LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) do fabricante.**"
        ],
        numberedItems: [
          "Abra typingmind.com e adicione uma chave de API, ou pule se for usar só o seu servidor.",
          "Instale o Ollama ou o LM Studio e carregue um modelo.",
          "No Ollama, libere a origem web do TypingMind em `OLLAMA_ORIGINS` (veja o [FAQ do Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)) e reinicie; no LM Studio, inicie o servidor local.",
          "No TypingMind, abra Models e escolha Add Custom Model.",
          "Informe o ID do modelo e o endpoint: `http://localhost:11434/v1/chat/completions` para o Ollama ou `http://localhost:1234/v1/chat/completions` para o LM Studio.",
          "Clique em Test and Save e escolha o modelo em um novo chat."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware e sistema",
        content: [
          "**O TypingMind roda no navegador; quem define o hardware é o modelo local.**"
        ],
        items: [
          "**App:** um navegador; a documentação descreve também um app para macOS, uma versão Setapp e instalação PWA no celular.",
          "**Modelos em nuvem:** sem hardware especial, quem executa é o provedor.",
          "**Modelos locais:** memória e placa de vídeo dependem do modelo e do servidor; confira os requisitos do seu servidor de modelos."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "IA e limites",
        content: [
          "**O TypingMind não executa modelo algum; os modelos vêm do provedor conectado ou de um servidor que você executa.** O fabricante descreve as peças a seguir."
        ],
        columns: [
          "Item",
          "Segundo o fabricante",
          "Limite"
        ],
        rows: [
          {
            Item: "Modelos na nuvem",
            "Segundo o fabricante": "Suas chaves de API, direto do navegador",
            Limite: "Provedores cobram à parte"
          },
          {
            Item: "Ollama, LM Studio",
            "Segundo o fabricante": "Adicionar modelo personalizado com o endpoint",
            Limite: "Docs pedem conhecimento técnico"
          },
          {
            Item: "Apps macOS e Setapp",
            "Segundo o fabricante": "Política da Apple bloqueia http simples",
            Limite: "Servidores exigem proxy HTTPS"
          },
          {
            Item: "Motor do modelo",
            "Segundo o fabricante": "Modelo servido por API compatível com OpenAI",
            Limite: "Você executa e atualiza o servidor"
          }
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Suporte a modelos locais",
        content: [
          "**O fabricante documenta Ollama, LM Studio e LocalAI por endpoint compatível com OpenAI.**"
        ],
        items: [
          "**Sem motor próprio:** o servidor de modelos é seu.",
          "**Apps para macOS e Setapp:** o http é bloqueado; o [guia de HTTPS](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) cria um proxy local.",
          "**Versão web:** os guias usam endereços http no próprio computador."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        content: [
          "**Vêm das páginas do fabricante e não são resultado de teste.**"
        ],
        items: [
          "**Comparar provedores:** o Premium adiciona chats paralelos com vários modelos.",
          "**Trabalhar com documentos:** a partir do plano Extended há envio de documentos.",
          "**Ler arquivos longos:** o [registro de alterações](https://feedback.typingmind.com/changelog) de 31 de dezembro de 2026 diz que a IA pode abrir arquivos da base de conhecimento e ler trechos e páginas.",
          "**Usar seu servidor:** converse com um modelo do Ollama ou LM Studio junto dos modelos em nuvem."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Armazenamento e privacidade",
        content: [
          "**A política de privacidade diz que os dados ficam no navegador por padrão e descreve três modos: app web estático, hospedagem própria e nuvem opcional.**"
        ],
        items: [
          "A política (última atualização em 19 de setembro de 2026) diz que chaves de API, histórico, prompts e mensagens são armazenados localmente no navegador com Local Storage e IndexedDB, e que o fabricante não tem servidor backend que os leia.",
          "Segundo a política, as solicitações aos provedores de IA vão direto do navegador ao provedor; um proxy embutido é opcional e repassa as solicitações sem lê-las nem registrá-las.",
          "O TypingMind Cloud (sincronização, backup, compartilhamento) é opcional; segundo a política, chats, prompts, mensagens, agentes e favoritos selecionados passam então a ficar nos servidores do fabricante, criptografados em repouso na AWS.",
          "Em implantações com hospedagem própria, a política diz que nenhum dado é enviado ao fabricante nem fica acessível a ele.",
          "A política lista e-mail, nome, chave de licença, endereço IP, registros anônimos de falhas e estatísticas agregadas do site como dados coletados; os dados enviados aos provedores de IA seguem as políticas deles.",
          "Os termos de serviço citam a Typing Technology Co. Ltd. e são regidos pelas leis de Singapura."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Abrir o Ollama para todos.** O guia do TypingMind define `OLLAMA_HOST` como 0.0.0.0 e `OLLAMA_ORIGINS` como `*`; o servidor fica acessível na rede e a qualquer página web. Mantenha o endereço padrão e libere só a origem necessária ([FAQ do Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "**Usar http no app para macOS.** É bloqueado; configure o proxy HTTPS ou use a versão web.",
          "**Achar que o custo da API está incluso.** A página de compra diz que o preço da licença não o inclui.",
          "**Esperar demais da criptografia de chaves.** Segundo a página de compra, a criptografia com senha cobre só as chaves de API; chats e prompts ficam no armazenamento normal do navegador."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "TypingMind e alternativas",
        content: [
          "Estes clientes de chat também estão no diretório."
        ],
        columns: [
          "Ferramenta",
          "Escolha se",
          "Licença"
        ],
        rows: [
          {
            Ferramenta: "TypingMind",
            "Escolha se": "Você quer uma interface web para vários provedores",
            "Licença": "Não é código aberto"
          },
          {
            Ferramenta: "[BoltAI](/pt/power-local-llm/boltai-review)",
            "Escolha se": "Você quer um cliente de chat nativo para macOS",
            "Licença": "Código fechado"
          },
          {
            Ferramenta: "[Msty](/pt/power-local-llm/msty-review)",
            "Escolha se": "Você quer um app para Mac, Windows e Linux",
            "Licença": "Código fechado"
          },
          {
            Ferramenta: "[Jan](/pt/power-local-llm/jan-review)",
            "Escolha se": "Você quer um app que possa executar modelos",
            "Licença": "Variante da Apache 2.0"
          },
          {
            Ferramenta: "[DeepChat](/pt/power-local-llm/deepchat-review)",
            "Escolha se": "Você quer um cliente desktop com licença aberta",
            "Licença": "Apache 2.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O TypingMind executa modelos de IA por conta própria?",
            a: "Não. Segundo a documentação do fabricante, os modelos vêm de APIs de provedores com suas chaves, ou de um endpoint compatível com a API da OpenAI que você mesmo executa."
          },
          {
            q: "O TypingMind consegue se conectar ao Ollama ou ao LM Studio?",
            a: "Sim, segundo a documentação do fabricante: você abre Models, escolhe Add Custom Model e informa o endpoint do servidor, por exemplo http://localhost:11434/v1/chat/completions para o Ollama ou http://localhost:1234/v1/chat/completions para o LM Studio. No Ollama é preciso definir antes as origens permitidas, e a página pede algum conhecimento técnico."
          },
          {
            q: "O app para macOS funciona com esses servidores?",
            a: "A documentação diz que as versões macOS e Setapp bloqueiam solicitações http simples por causa da política de segurança da Apple, então é preciso um proxy HTTPS no seu computador. O guia usa Node.js, Homebrew, mkcert e local-ssl-proxy. A versão web usa http."
          },
          {
            q: "Quanto custa o TypingMind?",
            a: "Segundo a página de compra do fabricante em 24 de dezembro de 2026: pagamento único de Standard US$ 39, Extended US$ 79, Premium US$ 99 e Bulk US$ 395 para até 10 usuários, com garantia de reembolso de 14 dias. Cada chave de licença vale para 5 dispositivos; custos de API e armazenamento extra na nuvem não estão incluídos."
          },
          {
            q: "O TypingMind é de código aberto?",
            a: "Não. As perguntas frequentes sobre hospedagem própria do fabricante dizem que o app não é de código aberto; a chave de licença só permite implantar o código compilado no seu próprio servidor."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O TypingMind combina com quem já paga vários provedores de IA e quer uma única janela de chat com licença única e, segundo o fabricante, a opção de conectar um servidor de modelos que a própria pessoa executa.",
          "As ressalvas: as perguntas frequentes do fabricante dizem que o app não é de código aberto, e usar um servidor de modelos exige configuração técnica e, no app para macOS, um proxy HTTPS."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Página inicial e página de compra](https://www.typingmind.com/buy) — planos, preços e FAQ da licença.",
          "[Guia do Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) — conectar o Ollama.",
          "[Guia do LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) — conectar o LM Studio.",
          "[Guia de HTTPS](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) — versões macOS e Setapp.",
          "[Política de privacidade](https://docs.typingmind.com/security-and-compliance/privacy-policy) — armazenamento e tratamento de dados.",
          "[Termos de serviço](https://docs.typingmind.com/security-and-compliance/terms-of-service) — nome da empresa e lei aplicável.",
          "[Registro de alterações](https://feedback.typingmind.com/changelog) — última atualização, lido em 1º de janeiro de 2027.",
          "[FAQ do Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) — endereço de rede e origens permitidas."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Chats e assistentes de IA local comparados](/pt/power-local-llm/local-llm-chat-assistants-compared) — apps de chat e assistentes lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/typingmind-review-hero-ja.webp",
    title: "TypingMindレビュー：自分のAPIキーで使うチャット",
    seoTitle: "TypingMindレビュー：自分のAPIキーで使うチャット",
    intro: "TypingMindは自分で用意したAPIキーで使うチャット用フロントエンドで、複数のプロバイダーと1つの画面で会話し、料金は各社に直接支払います。開発元のドキュメントによれば、OllamaやLM Studioなどのモデルサーバーにも接続できます。このレビューでは、買い切りライセンス、データの保存先、構成上の制約を扱います。",
    metaDescription: "TypingMindレビュー。自分のAI APIキーを1つの画面で使うチャット。OllamaとLM Studioの手順が公開され、データはブラウザに保存、買い切りライセンスです。",
    twitterDescription: "自分のAIキーを1つのチャット画面で。OllamaとLM Studioに対応、39ドルからの買い切り。",
    audience: "複数のAIプロバイダーを使い、ひとつのチャット画面にまとめたい方。購入前に、開発元によるデータ保存とライセンスの説明を確認したい方。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "TypingMind review",
    targetKeywords: [
      "typingmind レビュー",
      "typingmind ollama",
      "typingmind lm studio",
      "typingmind ライセンス",
      "typingmind 代替"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**TypingMindは、自分のAIキーを1つの画面にまとめるブラウザのチャットアプリで、サブスクではなく買い切りライセンスです。** 開発元のドキュメントによれば、Ollama、LM Studio、OpenAI互換のエンドポイントを持つ他のサーバーにも接続できます。",
    quickAnswerTop: {
      ja: {
        question: "TypingMindはチャットを自分のデバイスに保存しますか？",
        answer: "開発元のプライバシーポリシーによれば、初期設定では保存します。APIキー、チャット履歴、プロンプト、メッセージはブラウザ（Local StorageとIndexedDB）に保存され、リクエストはブラウザからAIプロバイダーへ直接送られます。クラウド同期と内蔵プロキシは任意です。",
        bullets: [
          "買い切りライセンスはStandardの39ドルからPremiumの99ドルまで（開発元の購入ページによる）。API利用料はAIプロバイダーが別途請求します。",
          "Webアプリ。ドキュメントにはmacOSアプリとSetapp版の記載あり。独自のモデルは持ちません。",
          "確認した最終更新：2026年12月31日の変更履歴。"
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "クイック回答",
        anchor: "quick-answer"
      },
      {
        label: "TypingMindの入手",
        anchor: "get-it"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "できること",
        anchor: "what-is-typingmind"
      },
      {
        label: "ローカルモデルをTypingMindに接続する手順",
        anchor: "setup-guide"
      },
      {
        label: "ハードウェアとシステム要件",
        anchor: "hardware-requirements"
      },
      {
        label: "AIと制約",
        anchor: "ai-and-limits"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-model-support"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "保存とプライバシー",
        anchor: "privacy"
      },
      {
        label: "よくある間違い",
        anchor: "common-mistakes"
      },
      {
        label: "他の選択肢",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "総評",
        anchor: "verdict"
      },
      {
        label: "出典",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "TypingMindは買い切りライセンスで販売されるチャット用フロントエンドで、開発元のFAQによればオープンソースではなく、開発元によれば初期設定ではデータをブラウザに保存し、Ollama、LM Studio、そのほかのモデルサーバーに接続できます。"
          },
          {
            type: "plain-terms",
            text: "OpenAIやAnthropicなどのAPIキーを追加するか、自分で動かすモデルサーバーをTypingMindに指定すれば、ひとつの画面でチャットできます。ドキュメントは、モデルをOpenAI互換のエンドポイントで提供する必要があると述べています。"
          }
        ],
        items: [
          "ライセンス：開発元の購入ページによれば買い切りで、Standard 39ドル、Extended 79ドル、Premium 99ドル、最大10ユーザーのBulk 395ドル（2026年12月24日確認）。",
          "モデル：自分のキーによるプロバイダーAPI、またはOpenAI互換エンドポイント。ドキュメントはOllama、LM Studio、LocalAIを扱っています。",
          "保存：プライバシーポリシーによれば、チャットとキーは初期設定ではブラウザに残ります。クラウド同期とプロキシは任意です。",
          "macOS版とSetapp版：ドキュメントによれば通常のhttpリクエストはブロックされるため、モデルサーバーにはHTTPSプロキシが必要です。",
          "確認した最終更新：2026年12月31日（変更履歴）。"
        ],
        callouts: [
          {
            type: "note",
            text: "このレビューは開発元のページに基づきます。PromptQuorumはTypingMindをインストールもテストもしていません。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "TypingMindの入手",
        content: [
          "**ライセンスを購入したあと、typingmind.comでブラウザから使います。** 開発元のドキュメントには、macOSアプリ、Setapp版、ライセンス保有者向けの静的セルフホスト用パッケージの記載もあります。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "リンク": "[typingmind.com](https://www.typingmind.com)"
          },
          {
            "項目": "プランとライセンス",
            "リンク": "[購入ページ](https://www.typingmind.com/buy)"
          },
          {
            "項目": "Ollamaガイド",
            "リンク": "[Ollamaの設定](https://docs.typingmind.com/manage-and-connect-ai-models/ollama)"
          },
          {
            "項目": "LM Studioガイド",
            "リンク": "[LM Studioの設定](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio)"
          },
          {
            "項目": "macOSアプリ用HTTPS",
            "リンク": "[HTTPS設定ガイド](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap)"
          },
          {
            "項目": "セルフホスト用パッケージ",
            "リンク": "[GitHubのTypingMind](https://github.com/TypingMind/typingmind)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://docs.typingmind.com/security-and-compliance/privacy-policy)"
          },
          {
            "項目": "利用規約",
            "リンク": "[利用規約](https://docs.typingmind.com/security-and-compliance/terms-of-service)"
          }
        ],
        note: "プランと価格は2026年12月24日時点の購入ページの記載です。同ページによれば、API利用料と追加のクラウドストレージは含まれません。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "TypingMind"
        ],
        rows: [
          {
            "項目": "最終更新",
            TypingMind: "2026年12月31日"
          },
          {
            "項目": "バージョン",
            TypingMind: "変更履歴は日付表記"
          },
          {
            "項目": "種類",
            TypingMind: "チャット用フロントエンド、独自モデルなし"
          },
          {
            "項目": "ライセンス",
            TypingMind: "オープンソースではない（FAQ）"
          },
          {
            "項目": "対応環境",
            TypingMind: "Web、macOSアプリ、Setapp、スマホはPWA"
          },
          {
            "項目": "価格",
            TypingMind: "買い切り39〜99ドル（購入ページ）"
          },
          {
            "項目": "デバイス数",
            TypingMind: "ライセンスキーごとに5台（購入ページ）"
          },
          {
            "項目": "運営会社",
            TypingMind: "Typing Technology Co. Ltd.（規約はシンガポール法）"
          }
        ]
      },
      whatIs: {
        id: "what-is-typingmind",
        title: "TypingMindでできること",
        content: [
          "**TypingMindは、他社のAIモデルの前に置くチャット画面です。** トップページでは「The private frontend for AI」と紹介されています。APIキーは自分で用意し、プロバイダーから直接請求されます。",
          "購入ページによれば、プランに応じてエージェント、プラグイン、音声入力、Web検索、画像認識、画像生成、音声読み上げ、ドキュメントのアップロード、複数モデルのチャット、プロジェクト、MCPなどが加わります。",
          "別製品のTypingMind Teamsは、組織向けにクラウド運用またはセルフホストのワークスペースを提供します。このレビューは個人向けライセンスのみを扱います。"
        ]
      },
      setup: {
        id: "setup-guide",
        title: "ローカルモデルをTypingMindに接続する手順",
        content: [
          "**Web版を使い、開発元の[Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama)か[LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio)のガイドに沿ってサーバーをカスタムモデルとして追加します。**"
        ],
        numberedItems: [
          "typingmind.comを開き、APIキーを追加します。自分のサーバーだけを使うなら省略できます。",
          "OllamaかLM Studioを入れてモデルを読み込みます。",
          "Ollamaは`OLLAMA_ORIGINS`でTypingMindのオリジンを許可し（[OllamaのFAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)）再起動します。LM Studioはローカルサーバーを開始します。",
          "TypingMindでModelsを開き、Add Custom Modelを選びます。",
          "モデルIDとエンドポイントを入力します。Ollamaは`http://localhost:11434/v1/chat/completions`、LM Studioは`http://localhost:1234/v1/chat/completions`です。",
          "Test and Saveを押し、新しいチャットでモデルを選びます。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェアとシステム要件",
        content: [
          "**TypingMind自体はブラウザで動き、必要な性能はローカルモデル次第です。**"
        ],
        items: [
          "**アプリ：** Webブラウザ。ドキュメントはmacOSアプリ、Setapp版、スマートフォンへのPWA導入も説明しています。",
          "**クラウドモデル：** 特別なハードは不要で、提供元が実行します。",
          "**ローカルモデル：** メモリとGPUはモデルとサーバーによります。お使いのモデルサーバーの要件を確認してください。"
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AIと制約",
        content: [
          "**TypingMind自体はモデルを実行しません。モデルは接続したプロバイダー、または自分で動かすサーバーから来ます。** 開発元は次の要素を説明しています。"
        ],
        columns: [
          "項目",
          "開発元の説明",
          "制約"
        ],
        rows: [
          {
            "項目": "クラウドモデル",
            "開発元の説明": "自分のAPIキーでブラウザから直接",
            "制約": "料金はプロバイダーが別請求"
          },
          {
            "項目": "Ollama、LM Studio",
            "開発元の説明": "カスタムモデルにサーバーのURLを追加",
            "制約": "ドキュメントは技術知識を前提"
          },
          {
            "項目": "macOS版とSetapp版",
            "開発元の説明": "Appleの方針で通常のhttpはブロック",
            "制約": "サーバーにはHTTPSプロキシが必要"
          },
          {
            "項目": "モデルエンジン",
            "開発元の説明": "OpenAI互換APIで提供されたモデル",
            "制約": "サーバーの運用と更新は自分で"
          }
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "ローカルモデル対応",
        content: [
          "**開発元はOpenAI互換エンドポイント経由のOllama、LM Studio、LocalAIを説明しています。**"
        ],
        items: [
          "**内蔵エンジンはありません：** モデルサーバーは自分で動かします。",
          "**macOSとSetappのアプリ：** httpが遮断されるため、[HTTPSガイド](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap)でローカルプロキシを設定します。",
          "**Web版：** ガイドは自分のPC上のhttpアドレスを使います。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        content: [
          "**以下は開発元のページに基づく例で、テスト結果ではありません。**"
        ],
        items: [
          "**提供元を比較：** Premiumは複数モデルの並列チャットを追加します。",
          "**文書を扱う：** Extended以上で文書のアップロードができます。",
          "**長いファイルを読む：** 2026年12月31日の[変更履歴](https://feedback.typingmind.com/changelog)によると、AIがナレッジベースのファイルを開いて該当箇所やページを読めます。",
          "**自分のサーバーを使う：** クラウドのモデルと並べてOllamaやLM Studioのモデルと会話します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "保存とプライバシー",
        content: [
          "**プライバシーポリシーによれば、データは初期設定ではブラウザに残り、静的Webアプリ、セルフホスト、任意のクラウドの3つのモードがあります。** "
        ],
        items: [
          "ポリシー（2026年9月19日更新）は、APIキー、チャット履歴、プロンプト、メッセージがLocal StorageとIndexedDBでブラウザ内に保存され、開発元にはそれを読むバックエンドサーバーがないと述べています。",
          "ポリシーによれば、AIプロバイダーへのリクエストはブラウザからプロバイダーへ直接送られます。内蔵プロキシは任意で、リクエストを読み取らず記録せずに中継します。",
          "TypingMind Cloud（同期、バックアップ、共有）は任意です。ポリシーによれば、利用すると選択したチャット、プロンプト、メッセージ、エージェント、ブックマークが開発元のサーバーに保存され、AWS上で保存時に暗号化されます。",
          "セルフホスト環境では、ポリシーによれば開発元へデータは送られず、開発元もアクセスできません。",
          "収集データとして、メールアドレス、氏名、ライセンスキー、IPアドレス、匿名のクラッシュログ、集計されたサイトの利用統計が挙げられています。AIプロバイダーに送られたデータは各社のポリシーに従います。",
          "利用規約はTyping Technology Co. Ltd.を名乗り、準拠法はシンガポール法です。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**Ollamaを全員に公開する。** TypingMindのガイドは`OLLAMA_HOST`を0.0.0.0、`OLLAMA_ORIGINS`を`*`にします。ネットワーク内や任意のWebページから届くようになります。既定のアドレスのまま、必要なオリジンだけを許可してください（[OllamaのFAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)）。",
          "**macOSアプリでhttpを使う。** 遮断されます。HTTPSプロキシを設定するかWeb版を使ってください。",
          "**API料金が含まれると思う。** 購入ページは、ライセンス価格に含まれないとしています。",
          "**キーの暗号化に期待しすぎる。** 購入ページによると、パスワード暗号化の対象はAPIキーだけで、チャットやプロンプトは通常のブラウザ保存です。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "TypingMindと他の選択肢",
        content: [
          "ディレクトリにある次のチャットクライアントも候補です。"
        ],
        columns: [
          "ツール",
          "選ぶ場面",
          "ライセンス"
        ],
        rows: [
          {
            "ツール": "TypingMind",
            "選ぶ場面": "多数のプロバイダー向けのブラウザ型画面がほしい",
            "ライセンス": "オープンソースではない"
          },
          {
            "ツール": "[BoltAI](/ja/power-local-llm/boltai-review)",
            "選ぶ場面": "macOSネイティブのチャットクライアントがほしい",
            "ライセンス": "クローズドソース"
          },
          {
            "ツール": "[Msty](/ja/power-local-llm/msty-review)",
            "選ぶ場面": "Mac、Windows、Linux向けのデスクトップアプリがほしい",
            "ライセンス": "クローズドソース"
          },
          {
            "ツール": "[Jan](/ja/power-local-llm/jan-review)",
            "選ぶ場面": "モデルを自分で実行できるアプリがほしい",
            "ライセンス": "Apache 2.0の派生"
          },
          {
            "ツール": "[DeepChat](/ja/power-local-llm/deepchat-review)",
            "選ぶ場面": "オープンなライセンスのデスクトップクライアントがほしい",
            "ライセンス": "Apache 2.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "TypingMind自体がAIモデルを実行しますか？",
            a: "いいえ。開発元のドキュメントによれば、モデルは自分のキーによるプロバイダーAPI、または自分で動かすOpenAI API互換のエンドポイントから提供されます。"
          },
          {
            q: "TypingMindはOllamaやLM Studioに接続できますか？",
            a: "はい、開発元のドキュメントによれば可能です。Modelsを開き、Add Custom Modelを選んでサーバーのエンドポイントを入力します。例：Ollamaはhttp://localhost:11434/v1/chat/completions、LM Studioはhttp://localhost:1234/v1/chat/completions。Ollamaは先に許可するオリジンの設定が必要で、ページは一定の技術知識を求めています。"
          },
          {
            q: "macOSアプリはこれらのサーバーで使えますか？",
            a: "ドキュメントによれば、macOS版とSetapp版はAppleのセキュリティ方針により通常のhttpリクエストをブロックするため、お使いのパソコン上にHTTPSプロキシが必要です。ガイドはNode.js、Homebrew、mkcert、local-ssl-proxyを使います。Web版はhttpを使います。"
          },
          {
            q: "TypingMindの料金はいくらですか？",
            a: "開発元の購入ページ（2026年12月24日時点）によれば、買い切りでStandard 39ドル、Extended 79ドル、Premium 99ドル、最大10ユーザーのBulk 395ドルで、14日間の返金保証があります。ライセンスキーは1つにつき5台で使え、API利用料と追加のクラウドストレージは含まれません。"
          },
          {
            q: "TypingMindはオープンソースですか？",
            a: "いいえ。開発元のセルフホストFAQは、アプリはオープンソースではなく、ライセンスキーはコンパイル済みコードを自分のサーバーに配置する許可を与えるだけだと述べています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: [
          "TypingMindは、すでに複数のAIプロバイダーに支払っていて、買い切りライセンスのひとつのチャット画面にまとめたい人に向きます。開発元によれば、自分で動かすモデルサーバーにも接続できます。",
          "注意点：開発元のFAQによればオープンソースではないこと、モデルサーバーの利用には技術的な設定が必要でmacOSアプリではHTTPSプロキシも要ること。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[トップページと購入ページ](https://www.typingmind.com/buy) — プラン、価格、ライセンスFAQ。",
          "[Ollamaガイド](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) — Ollamaへの接続。",
          "[LM Studioガイド](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) — LM Studioへの接続。",
          "[HTTPS設定ガイド](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) — macOS版とSetapp版。",
          "[プライバシーポリシー](https://docs.typingmind.com/security-and-compliance/privacy-policy) — 保存とデータの扱い。",
          "[利用規約](https://docs.typingmind.com/security-and-compliance/terms-of-service) — 会社名と準拠法。",
          "[変更履歴](https://feedback.typingmind.com/changelog) — 最終更新日、2027年1月1日確認。",
          "[OllamaのFAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) — ネットワークアドレスと許可オリジン。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ローカルAIチャット・アシスタント比較](/ja/power-local-llm/local-llm-chat-assistants-compared) — チャットアプリとアシスタントを並べて比較。",
          "[ローカルAIアプリ ディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/typingmind-review-hero-zh.webp",
    title: "TypingMind评测：用自己的 API 密钥的聊天界面",
    seoTitle: "TypingMind评测：用自己的 API 密钥的聊天界面",
    intro: "TypingMind 是使用你自己 API 密钥的聊天前端：在一个窗口与多家服务商对话，费用直接付给服务商。据开发者文档，它还能连接 Ollama、LM Studio 等模型服务器。本评测涵盖一次性许可、数据存放位置和这套方案的局限。",
    metaDescription: "TypingMind评测：用自己的 AI API 密钥的单一聊天窗口，提供 Ollama 与 LM Studio 教程，数据存于浏览器，一次性许可。",
    twitterDescription: "一个聊天窗口使用你自己的 AI 密钥，支持 Ollama 与 LM Studio，一次性许可 $39 起。",
    audience: "同时使用多个 AI 服务商、想用一个聊天窗口统一管理，并希望购买前先读开发者关于存储和许可说明的人。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "TypingMind review",
    targetKeywords: [
      "typingmind 评测",
      "typingmind ollama",
      "typingmind lm studio",
      "typingmind 许可",
      "typingmind 替代品"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**TypingMind 是一款浏览器聊天应用，把你自己的 AI 密钥集中到一个窗口，一次性许可而非订阅。** 据开发者文档，它还可连接 Ollama、LM Studio 以及其他兼容 OpenAI 接口的服务器。",
    quickAnswerTop: {
      zh: {
        question: "TypingMind 会把我的聊天保存在自己的设备上吗？",
        answer: "据开发者的隐私政策，默认是这样：API 密钥、聊天记录、提示词和消息保存在浏览器中（Local Storage 和 IndexedDB），请求从浏览器直接发往 AI 服务商。云同步和内置代理均为可选。",
        bullets: [
          "据开发者购买页，一次性许可从 Standard 的 $39 到 Premium 的 $99；API 用量由 AI 服务商另行计费。",
          "网页应用；文档中还描述了 macOS 应用和 Setapp 版本；自身不带模型。",
          "已读的最近更新：2026年12月31日的更新日志条目。"
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 TypingMind",
        anchor: "get-it"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "功能",
        anchor: "what-is-typingmind"
      },
      {
        label: "如何把本地模型接入 TypingMind",
        anchor: "setup-guide"
      },
      {
        label: "硬件与系统要求",
        anchor: "hardware-requirements"
      },
      {
        label: "AI 与局限",
        anchor: "ai-and-limits"
      },
      {
        label: "本地模型支持",
        anchor: "local-model-support"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "存储与隐私",
        anchor: "privacy"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "替代方案",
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
        id: "key-takeaways",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "TypingMind 是以一次性许可销售的聊天前端；开发者的常见问题称其不是开源的，据开发者称默认把数据保存在浏览器中，并可连接 Ollama、LM Studio 等模型服务器。"
          },
          {
            type: "plain-terms",
            text: "你添加 OpenAI、Anthropic 等服务商的 API 密钥，或让 TypingMind 指向你自己运行的模型服务器，然后在一个窗口中聊天。文档说明，模型必须通过 OpenAI 兼容的端点提供。"
          }
        ],
        items: [
          "许可：据开发者购买页为一次性购买：Standard $39、Extended $79、Premium $99、最多 10 位用户的 Bulk $395（2026年12月24日查看）。",
          "模型：使用自有密钥的服务商 API，或 OpenAI 兼容端点；文档涵盖 Ollama、LM Studio 和 LocalAI。",
          "存储：据隐私政策，聊天和密钥默认留在浏览器；云同步和代理为可选。",
          "macOS 版和 Setapp 版：据文档，普通 http 请求会被拦截，因此模型服务器需要 HTTPS 代理。",
          "已读的最近更新：2026年12月31日（更新日志）。"
        ],
        callouts: [
          {
            type: "note",
            text: "本评测依据开发者自己的页面撰写，PromptQuorum 未安装也未测试过 TypingMind。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 TypingMind",
        content: [
          "**购买许可后，在 typingmind.com 通过浏览器使用 TypingMind。** 开发者文档还描述了 macOS 应用、Setapp 版本，以及面向许可持有者的静态自托管包。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
          {
            "项目": "官网",
            "链接": "[typingmind.com](https://www.typingmind.com)"
          },
          {
            "项目": "方案与许可",
            "链接": "[购买页](https://www.typingmind.com/buy)"
          },
          {
            "项目": "Ollama 指南",
            "链接": "[Ollama 设置](https://docs.typingmind.com/manage-and-connect-ai-models/ollama)"
          },
          {
            "项目": "LM Studio 指南",
            "链接": "[LM Studio 设置](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio)"
          },
          {
            "项目": "macOS 应用的 HTTPS",
            "链接": "[HTTPS 设置指南](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap)"
          },
          {
            "项目": "自托管包",
            "链接": "[GitHub 上的 TypingMind](https://github.com/TypingMind/typingmind)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://docs.typingmind.com/security-and-compliance/privacy-policy)"
          },
          {
            "项目": "服务条款",
            "链接": "[服务条款](https://docs.typingmind.com/security-and-compliance/terms-of-service)"
          }
        ],
        note: "方案和价格为 2026年12月24日购买页上的内容。据该页面，API 费用和额外的云存储不包含在内。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "属性",
          "TypingMind"
        ],
        rows: [
          {
            "属性": "最近更新",
            TypingMind: "2026年12月31日"
          },
          {
            "属性": "版本",
            TypingMind: "更新日志按日期记录"
          },
          {
            "属性": "类型",
            TypingMind: "聊天前端，自身不带模型"
          },
          {
            "属性": "许可",
            TypingMind: "非开源（开发者 FAQ）"
          },
          {
            "属性": "平台",
            TypingMind: "网页、macOS 应用、Setapp、手机 PWA"
          },
          {
            "属性": "价格",
            TypingMind: "一次性，$39 至 $99（购买页）"
          },
          {
            "属性": "设备数",
            TypingMind: "每个许可密钥 5 台（购买页）"
          },
          {
            "属性": "公司",
            TypingMind: "Typing Technology Co. Ltd.（条款适用新加坡法律）"
          }
        ]
      },
      whatIs: {
        id: "what-is-typingmind",
        title: "TypingMind 的功能",
        content: [
          "**TypingMind 是放在其他公司 AI 模型前面的聊天界面。** 其首页称之为 \"The private frontend for AI\"；API 密钥由你提供，服务商直接向你计费。",
          "据购买页，不同方案会增加智能体、插件、语音输入、网页搜索、视觉、图像生成、文字转语音、文档上传、多模型聊天、项目和 MCP 等功能。",
          "另一款产品 TypingMind Teams 为组织提供云托管或自托管的工作区。本评测只涵盖个人许可。"
        ]
      },
      setup: {
        id: "setup-guide",
        title: "如何把本地模型接入 TypingMind",
        content: [
          "**使用网页版，按开发者的 [Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) 或 [LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) 教程，把服务器添加为自定义模型。**"
        ],
        numberedItems: [
          "打开 typingmind.com 并添加 API 密钥；若只用自己的服务器可跳过。",
          "安装 Ollama 或 LM Studio 并加载模型。",
          "Ollama 需在 `OLLAMA_ORIGINS` 中允许 TypingMind 的网页来源（见 [Ollama 常见问题](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)）后重启；LM Studio 则启动本地服务器。",
          "在 TypingMind 中打开 Models，选择 Add Custom Model。",
          "填写模型 ID 和接口地址：Ollama 用 `http://localhost:11434/v1/chat/completions`，LM Studio 用 `http://localhost:1234/v1/chat/completions`。",
          "点击 Test and Save，然后在新对话中选择该模型。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件与系统要求",
        content: [
          "**TypingMind 本身运行在浏览器中，硬件要求取决于本地模型。**"
        ],
        items: [
          "**应用：** 网页浏览器；文档还介绍了 macOS 应用、Setapp 版本和手机上的 PWA 安装。",
          "**云端模型：** 无需特殊硬件，由服务商运行。",
          "**本地模型：** 内存和显卡需求取决于模型与服务器；请查看所用模型服务器的要求。"
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AI 与局限",
        content: [
          "**TypingMind 自己不运行模型；模型来自你连接的服务商，或你自己运行的服务器。** 开发者介绍了以下部分。"
        ],
        columns: [
          "项目",
          "开发者的说法",
          "局限"
        ],
        rows: [
          {
            "项目": "云端模型",
            "开发者的说法": "自有 API 密钥，从浏览器直连",
            "局限": "服务商另行向你计费"
          },
          {
            "项目": "Ollama、LM Studio",
            "开发者的说法": "用服务器端点添加自定义模型",
            "局限": "文档要求一定的技术能力"
          },
          {
            "项目": "macOS 与 Setapp 应用",
            "开发者的说法": "苹果政策拦截普通 http 请求",
            "局限": "服务器需要 HTTPS 代理"
          },
          {
            "项目": "模型引擎",
            "开发者的说法": "模型通过 OpenAI 兼容 API 提供",
            "局限": "服务器需你自己运行和更新"
          }
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "本地模型支持",
        content: [
          "**开发者文档说明通过兼容 OpenAI 的接口接入 Ollama、LM Studio 和 LocalAI。**"
        ],
        items: [
          "**没有内置引擎：** 模型服务器由你运行。",
          "**macOS 和 Setapp 应用：** 禁止 http，[HTTPS 教程](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap)介绍如何设置本地代理。",
          "**网页版：** 教程使用本机的 http 地址。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        content: [
          "**以下来自开发者页面，并非测试结果。**"
        ],
        items: [
          "**比较服务商：** Premium 增加多模型并行对话。",
          "**处理文档：** Extended 及以上可上传文档。",
          "**阅读长文件：** 2026年12月31日的[更新日志](https://feedback.typingmind.com/changelog)称 AI 可打开知识库文件并读取段落和页面。",
          "**使用自己的服务器：** 在云端模型旁与 Ollama 或 LM Studio 的模型对话。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "存储与隐私",
        content: [
          "**据隐私政策，数据默认留在浏览器，并列出三种模式：静态网页应用、自托管和可选云服务。** "
        ],
        items: [
          "政策（2026年9月19日更新）称，API 密钥、聊天记录、提示词和消息通过 Local Storage 和 IndexedDB 保存在浏览器中，开发者没有读取这些数据的后端服务器。",
          "据政策，向 AI 服务商的请求从浏览器直接发往服务商；内置代理为可选，转发请求时不读取也不记录。",
          "TypingMind Cloud（同步、备份、分享）为可选；据政策，启用后所选聊天、提示词、消息、智能体和书签会存放在开发者的服务器上，在 AWS 上静态加密。",
          "对于自托管部署，政策称没有数据发送给开发者，开发者也无法访问。",
          "政策列出的收集数据包括电子邮箱、姓名、许可密钥、IP 地址、匿名崩溃日志和汇总的网站统计；发送给 AI 服务商的数据适用其各自的政策。",
          "服务条款署名 Typing Technology Co. Ltd.，适用新加坡法律。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**把 Ollama 开放给所有人。** TypingMind 教程把 `OLLAMA_HOST` 设为 0.0.0.0、`OLLAMA_ORIGINS` 设为 `*`，局域网内和任何网页都能访问。请保留默认地址，只允许需要的来源（[Ollama 常见问题](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)）。",
          "**在 macOS 应用里用 http。** 会被拦截；请设置 HTTPS 代理或改用网页版。",
          "**以为包含 API 费用。** 购买页说明许可价格不含此项。",
          "**对密钥加密期望过高。** 据购买页，密码加密只涵盖 API 密钥，对话和提示词使用浏览器的普通存储。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "TypingMind 与替代方案",
        content: [
          "目录中还有以下聊天客户端。"
        ],
        columns: [
          "工具",
          "适合选择的情形",
          "许可"
        ],
        rows: [
          {
            "工具": "TypingMind",
            "适合选择的情形": "想要一个面向多家服务商的浏览器前端",
            "许可": "非开源"
          },
          {
            "工具": "[BoltAI](/zh/power-local-llm/boltai-review)",
            "适合选择的情形": "想要原生 macOS 聊天客户端",
            "许可": "闭源"
          },
          {
            "工具": "[Msty](/zh/power-local-llm/msty-review)",
            "适合选择的情形": "想要适用于 Mac、Windows 和 Linux 的桌面应用",
            "许可": "闭源"
          },
          {
            "工具": "[Jan](/zh/power-local-llm/jan-review)",
            "适合选择的情形": "想要能自己运行模型的应用",
            "许可": "Apache 2.0 变体"
          },
          {
            "工具": "[DeepChat](/zh/power-local-llm/deepchat-review)",
            "适合选择的情形": "想要开放许可的桌面客户端",
            "许可": "Apache 2.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "TypingMind 自己运行 AI 模型吗？",
            a: "不运行。据开发者文档，模型来自使用你自有密钥的服务商 API，或你自己运行的、兼容 OpenAI API 的端点。"
          },
          {
            q: "TypingMind 能连接 Ollama 或 LM Studio 吗？",
            a: "能，据开发者文档：打开 Models，选择 Add Custom Model，填入服务器端点，例如 Ollama 用 http://localhost:11434/v1/chat/completions，LM Studio 用 http://localhost:1234/v1/chat/completions。Ollama 需要先设置允许的来源，页面还要求具备一定技术能力。"
          },
          {
            q: "macOS 应用能用这些服务器吗？",
            a: "文档称，由于苹果的安全政策，macOS 版和 Setapp 版会拦截普通 http 请求，因此需要在你的电脑上搭建 HTTPS 代理。指南使用 Node.js、Homebrew、mkcert 和 local-ssl-proxy。网页版使用 http。"
          },
          {
            q: "TypingMind 多少钱？",
            a: "据开发者购买页（2026年12月24日）：一次性付费，Standard $39、Extended $79、Premium $99、最多 10 位用户的 Bulk $395，附 14 天退款保证。每个许可密钥可用于 5 台设备；API 费用和额外云存储不包含在内。"
          },
          {
            q: "TypingMind 是开源的吗？",
            a: "不是。开发者的自托管常见问题称该应用不是开源的；许可密钥只允许把编译后的代码部署到你自己的服务器上。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "TypingMind 适合已经为多个 AI 服务商付费、想用一次性许可的单一聊天窗口的人；据开发者称，还可以连接自己运行的模型服务器。",
          "保留意见：开发者的常见问题称该应用不是开源的，使用模型服务器需要技术设置，在 macOS 应用中还要 HTTPS 代理。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[首页和购买页](https://www.typingmind.com/buy) — 方案、价格和许可常见问题。",
          "[Ollama 指南](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) — 连接 Ollama。",
          "[LM Studio 指南](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) — 连接 LM Studio。",
          "[HTTPS 设置指南](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) — macOS 版和 Setapp 版。",
          "[隐私政策](https://docs.typingmind.com/security-and-compliance/privacy-policy) — 存储与数据处理。",
          "[服务条款](https://docs.typingmind.com/security-and-compliance/terms-of-service) — 公司名称和适用法律。",
          "[更新日志](https://feedback.typingmind.com/changelog)——最近更新日期，2027年1月1日查阅。",
          "[Ollama 常见问题](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)——网络地址与允许来源。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[本地 AI 聊天与助手对比](/zh/power-local-llm/local-llm-chat-assistants-compared) — 并排比较聊天应用和助手。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/typingmind-review-hero-ar.webp",
    title: "مراجعة TypingMind: محادثة واحدة لمفاتيح API الخاصة بك",
    seoTitle: "مراجعة TypingMind: محادثة واحدة لمفاتيح API الخاصة بك",
    intro: "TypingMind واجهة محادثة تعمل بمفاتيح API الخاصة بك، فتحادث عدة مزوّدين في نافذة واحدة وتدفع لهم مباشرة. وبحسب وثائق الشركة المطوّرة يمكنها أيضًا الاتصال بخوادم نماذج مثل Ollama وLM Studio. تغطي هذه المراجعة الترخيص لمرة واحدة، وأين تُخزَّن البيانات، وحدود الإعداد.",
    metaDescription: "مراجعة TypingMind: نافذة محادثة واحدة لمفاتيح API الخاصة بك، مع أدلة Ollama وLM Studio، وتخزين في المتصفح وترخيص لمرة واحدة.",
    twitterDescription: "نافذة محادثة واحدة لمفاتيحك، مع أدلة Ollama وLM Studio وترخيص لمرة واحدة بدءًا من 39 دولارًا.",
    audience: "من يستخدمون عدة مزوّدين للذكاء الاصطناعي ويريدون نافذة محادثة واحدة، ويرغبون في قراءة بيانات الشركة عن التخزين والترخيص قبل الشراء.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "TypingMind review",
    targetKeywords: [
      "مراجعة typingmind",
      "typingmind ollama",
      "typingmind lm studio",
      "ترخيص typingmind",
      "بدائل typingmind"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**TypingMind تطبيق محادثة في المتصفح يجمع مفاتيحك في نافذة واحدة، بترخيص لمرة واحدة بدل الاشتراك.** وبحسب وثائق الشركة المطوّرة يمكنه الاتصال بـ Ollama وLM Studio وخوادم أخرى بواجهة متوافقة مع OpenAI.",
    quickAnswerTop: {
      ar: {
        question: "هل يحتفظ TypingMind بمحادثاتي على جهازي؟",
        answer: "بحسب سياسة الخصوصية لدى الشركة، نعم افتراضيًا: تُخزَّن مفاتيح API وسجل المحادثات والأوامر والرسائل في المتصفح (Local Storage وIndexedDB)، وتذهب الطلبات مباشرة من المتصفح إلى مزوّد الذكاء الاصطناعي. المزامنة السحابية والوسيط المدمج اختياريان.",
        bullets: [
          "ترخيص لمرة واحدة من 39 دولارًا (Standard) إلى 99 دولارًا (Premium) بحسب صفحة الشراء لدى الشركة؛ ويحاسب مزوّدو الذكاء الاصطناعي استخدام API بشكل منفصل.",
          "تطبيق ويب، مع تطبيق macOS ونسخة Setapp موصوفين في الوثائق؛ بلا نموذج خاص به.",
          "آخر تحديث تمت قراءته: مدخل سجل التغييرات بتاريخ 31 ديسمبر 2026."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على TypingMind",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ماذا يفعل",
        anchor: "what-is-typingmind"
      },
      {
        label: "كيفية ربط نموذج محلي بـ TypingMind",
        anchor: "setup-guide"
      },
      {
        label: "متطلبات العتاد والنظام",
        anchor: "hardware-requirements"
      },
      {
        label: "الذكاء الاصطناعي والحدود",
        anchor: "ai-and-limits"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-model-support"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "التخزين والخصوصية",
        anchor: "privacy"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "البدائل",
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
        id: "key-takeaways",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "TypingMind واجهة محادثة تُباع بترخيص لمرة واحدة؛ تقول الأسئلة الشائعة لدى الشركة إنها ليست مفتوحة المصدر، وبحسب الشركة تحفظ البيانات في المتصفح افتراضيًا ويمكنها الاتصال بـ Ollama وLM Studio وخوادم نماذج أخرى."
          },
          {
            type: "plain-terms",
            text: "تضيف مفاتيح API من مزوّدين مثل OpenAI أو Anthropic، أو توجّه TypingMind إلى خادم نماذج تشغّله بنفسك، ثم تتحدث من نافذة واحدة. تذكر الوثائق أن النموذج يجب أن يُقدَّم عبر نقطة نهاية متوافقة مع OpenAI."
          }
        ],
        items: [
          "الترخيص: شراء لمرة واحدة بحسب صفحة الشراء لدى الشركة: Standard بـ 39 دولارًا وExtended بـ 79 دولارًا وPremium بـ 99 دولارًا وBulk بـ 395 دولارًا لعشرة مستخدمين (قُرئت في 24 ديسمبر 2026).",
          "النماذج: واجهات API لمزوّدين بمفاتيحك، أو نقطة نهاية متوافقة مع OpenAI؛ وتغطي الوثائق Ollama وLM Studio وLocalAI.",
          "التخزين: بحسب سياسة الخصوصية، تبقى المحادثات والمفاتيح في المتصفح افتراضيًا؛ والمزامنة السحابية والوسيط اختياريان.",
          "نسختا macOS وSetapp: بحسب الوثائق تُحظر طلبات http البسيطة، لذا يحتاج خادم النماذج إلى وسيط HTTPS.",
          "آخر تحديث تمت قراءته: 31 ديسمبر 2026 (سجل التغييرات)."
        ],
        callouts: [
          {
            type: "note",
            text: "تستند هذه المراجعة إلى صفحات الشركة المطوّرة؛ ولم تثبّت PromptQuorum تطبيق TypingMind ولم تختبره."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على TypingMind",
        content: [
          "**استخدم TypingMind في المتصفح على typingmind.com بعد شراء ترخيص.** وتصف وثائق الشركة أيضًا تطبيق macOS ونسخة Setapp وحزمة استضافة ذاتية ثابتة لحاملي الترخيص."
        ],
        columns: [
          "العنصر",
          "الرابط"
        ],
        rows: [
          {
            "العنصر": "الموقع",
            "الرابط": "[typingmind.com](https://www.typingmind.com)"
          },
          {
            "العنصر": "الخطط والترخيص",
            "الرابط": "[صفحة الشراء](https://www.typingmind.com/buy)"
          },
          {
            "العنصر": "دليل Ollama",
            "الرابط": "[إعداد Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama)"
          },
          {
            "العنصر": "دليل LM Studio",
            "الرابط": "[إعداد LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio)"
          },
          {
            "العنصر": "HTTPS لتطبيق macOS",
            "الرابط": "[دليل إعداد HTTPS](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap)"
          },
          {
            "العنصر": "حزمة الاستضافة الذاتية",
            "الرابط": "[TypingMind على GitHub](https://github.com/TypingMind/typingmind)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://docs.typingmind.com/security-and-compliance/privacy-policy)"
          },
          {
            "العنصر": "شروط الخدمة",
            "الرابط": "[شروط الخدمة](https://docs.typingmind.com/security-and-compliance/terms-of-service)"
          }
        ],
        note: "الخطط والأسعار كما وردت في صفحة الشراء بتاريخ 24 ديسمبر 2026. وبحسب تلك الصفحة، لا تشمل تكاليف API ولا التخزين السحابي الإضافي."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "السمة",
          "TypingMind"
        ],
        rows: [
          {
            "السمة": "آخر تحديث",
            TypingMind: "31 ديسمبر 2026"
          },
          {
            "السمة": "الإصدار",
            TypingMind: "سجل التغييرات بالتواريخ"
          },
          {
            "السمة": "النوع",
            TypingMind: "واجهة محادثة بلا نموذج خاص"
          },
          {
            "السمة": "الترخيص",
            TypingMind: "ليس مفتوح المصدر (الأسئلة الشائعة)"
          },
          {
            "السمة": "المنصة",
            TypingMind: "ويب وتطبيق macOS وSetapp وPWA للهاتف"
          },
          {
            "السمة": "السعر",
            TypingMind: "لمرة واحدة، من 39 إلى 99 دولارًا"
          },
          {
            "السمة": "الأجهزة",
            TypingMind: "5 لكل مفتاح ترخيص (صفحة الشراء)"
          },
          {
            "السمة": "الشركة",
            TypingMind: "Typing Technology Co. Ltd. (قانون سنغافورة)"
          }
        ]
      },
      whatIs: {
        id: "what-is-typingmind",
        title: "ماذا يفعل TypingMind",
        content: [
          "**TypingMind واجهة محادثة تقف أمام نماذج الذكاء الاصطناعي التابعة لشركات أخرى.** تصفه صفحته الرئيسية بأنه \"The private frontend for AI\"؛ تأتي بمفاتيح API الخاصة بك ويحاسبك المزوّدون مباشرة.",
          "بحسب صفحة الشراء، تضيف الخطط بحسب نوعها وكلاء وإضافات وإدخالًا صوتيًا وبحثًا على الويب ورؤية وتوليد صور وتحويل نص إلى كلام ورفع مستندات ومحادثات متعددة النماذج ومشاريع وMCP.",
          "منتج منفصل هو TypingMind Teams يقدّم مساحات عمل مستضافة سحابيًا أو ذاتيًا للمؤسسات. تغطي هذه المراجعة الترخيص الشخصي فقط."
        ]
      },
      setup: {
        id: "setup-guide",
        title: "كيفية ربط نموذج محلي بـ TypingMind",
        content: [
          "**استخدم نسخة الويب وأضف خادمك كنموذج مخصص وفق دليل [Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) أو [LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) من الشركة.**"
        ],
        numberedItems: [
          "افتح typingmind.com وأضف مفتاح API، أو تجاوز ذلك إن كنت ستستخدم خادمك فقط.",
          "ثبّت Ollama أو LM Studio وحمّل نموذجًا.",
          "مع Ollama اسمح بأصل موقع TypingMind في `OLLAMA_ORIGINS` (انظر [أسئلة Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)) ثم أعد التشغيل؛ ومع LM Studio شغّل الخادم المحلي.",
          "في TypingMind افتح Models واختر Add Custom Model.",
          "أدخل معرّف النموذج والعنوان: `http://localhost:11434/v1/chat/completions` لـ Ollama أو `http://localhost:1234/v1/chat/completions` لـ LM Studio.",
          "اضغط Test and Save ثم اختر النموذج في محادثة جديدة."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد والنظام",
        content: [
          "**يعمل TypingMind نفسه في المتصفح، والنموذج المحلي هو ما يحدد العتاد.**"
        ],
        items: [
          "**التطبيق:** متصفح ويب؛ وتصف الوثائق أيضًا تطبيق macOS ونسخة Setapp وتثبيت PWA على الهاتف.",
          "**النماذج السحابية:** لا تحتاج عتادًا خاصًا لأن المزوّد يشغّلها.",
          "**النماذج المحلية:** تعتمد الذاكرة وبطاقة الرسوميات على النموذج والخادم؛ فتحقق من متطلبات خادم النماذج لديك."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "الذكاء الاصطناعي والحدود",
        content: [
          "**لا يشغّل TypingMind أي نموذج بنفسه؛ فالنماذج تأتي من المزوّد الذي تتصل به أو من خادم تشغّله أنت.** وتصف الشركة العناصر التالية."
        ],
        columns: [
          "العنصر",
          "ما تقوله الشركة",
          "الحد"
        ],
        rows: [
          {
            "العنصر": "نماذج سحابية",
            "ما تقوله الشركة": "مفاتيح API الخاصة بك مباشرة من المتصفح",
            "الحد": "يحاسبك المزوّدون بشكل منفصل"
          },
          {
            "العنصر": "Ollama وLM Studio",
            "ما تقوله الشركة": "إضافة نموذج مخصص بنقطة نهاية الخادم",
            "الحد": "الوثائق تتطلب مهارات تقنية"
          },
          {
            "العنصر": "تطبيقا macOS وSetapp",
            "ما تقوله الشركة": "سياسة Apple تحظر http البسيط",
            "الحد": "الخوادم تحتاج وسيط HTTPS"
          },
          {
            "العنصر": "محرك النموذج",
            "ما تقوله الشركة": "نموذج مقدَّم عبر API متوافقة مع OpenAI",
            "الحد": "تشغّل الخادم وتحدّثه بنفسك"
          }
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "دعم النماذج المحلية",
        content: [
          "**توثّق الشركة استخدام Ollama وLM Studio وLocalAI عبر واجهة متوافقة مع OpenAI.**"
        ],
        items: [
          "**لا محرك مدمجًا:** تشغّل خادم النماذج بنفسك.",
          "**تطبيقا macOS وSetapp:** يحظران http، و[دليل HTTPS](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) يضبط وسيطًا محليًا.",
          "**نسخة الويب:** تستخدم الأدلة عناوين http على جهازك."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        content: [
          "**هذه من صفحات الشركة وليست نتيجة اختبار.**"
        ],
        items: [
          "**مقارنة المزوّدين:** تضيف Premium محادثات متوازية مع عدة نماذج.",
          "**العمل مع المستندات:** من خطة Extended فما فوق يمكن رفع المستندات.",
          "**قراءة الملفات الطويلة:** يقول [سجل التغييرات](https://feedback.typingmind.com/changelog) بتاريخ 31 ديسمبر 2026 إن الذكاء الاصطناعي يمكنه فتح ملفات قاعدة المعرفة وقراءة فقرات وصفحات.",
          "**استخدام خادمك:** حادث نموذجًا من Ollama أو LM Studio إلى جانب النماذج السحابية."
        ]
      },
      privacy: {
        id: "privacy",
        title: "التخزين والخصوصية",
        content: [
          "**تقول سياسة الخصوصية إن البيانات تبقى في المتصفح افتراضيًا، وتذكر ثلاثة أوضاع: تطبيق ويب ثابت واستضافة ذاتية وسحابة اختيارية.**"
        ],
        items: [
          "تقول السياسة (آخر تحديث 19 سبتمبر 2026) إن مفاتيح API وسجل المحادثات والأوامر والرسائل تُخزَّن في المتصفح عبر Local Storage وIndexedDB، وإن الشركة لا تملك خادمًا خلفيًا يقرؤها.",
          "بحسب السياسة، تذهب الطلبات إلى مزوّدي الذكاء الاصطناعي مباشرة من المتصفح إلى المزوّد؛ والوسيط المدمج اختياري ويمرّر الطلبات دون قراءتها أو تسجيلها.",
          "TypingMind Cloud (المزامنة والنسخ الاحتياطي والمشاركة) اختياري؛ وبحسب السياسة تُخزَّن عندئذٍ المحادثات والأوامر والرسائل والوكلاء والإشارات المرجعية المختارة على خوادم الشركة، مشفّرة أثناء التخزين على AWS.",
          "في عمليات النشر الذاتي تقول السياسة إنه لا تُرسَل أي بيانات إلى الشركة ولا تستطيع الوصول إليها.",
          "تذكر السياسة من البيانات المجموعة البريد الإلكتروني والاسم ومفتاح الترخيص وعنوان IP وسجلات أعطال مجهولة وإحصاءات مجمّعة للموقع؛ أما البيانات المرسلة إلى مزوّدي الذكاء الاصطناعي فتخضع لسياساتهم.",
          "تذكر شروط الخدمة Typing Technology Co. Ltd. وتخضع لقوانين سنغافورة."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**فتح Ollama للجميع.** يضبط دليل TypingMind القيمة `OLLAMA_HOST` على 0.0.0.0 و`OLLAMA_ORIGINS` على `*`، فيصبح الخادم متاحًا في شبكتك ولأي صفحة ويب. أبقِ العنوان الافتراضي واسمح بالأصل اللازم فقط ([أسئلة Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "**استخدام http في تطبيق macOS.** محظور؛ اضبط وسيط HTTPS أو استخدم نسخة الويب.",
          "**ظن أن تكلفة API مشمولة.** تقول صفحة الشراء إن سعر الترخيص لا يشملها.",
          "**توقع الكثير من تشفير المفاتيح.** وفق صفحة الشراء يشمل التشفير بكلمة مرور مفاتيح API فقط، أما المحادثات والأوامر فتُحفظ في تخزين المتصفح العادي."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "TypingMind مقابل البدائل",
        content: [
          "عملاء المحادثة التالية موجودون أيضًا في الدليل."
        ],
        columns: [
          "الأداة",
          "اخترها عندما",
          "الترخيص"
        ],
        rows: [
          {
            "الأداة": "TypingMind",
            "اخترها عندما": "تريد واجهة متصفح لمزوّدين كثيرين",
            "الترخيص": "ليس مفتوح المصدر"
          },
          {
            "الأداة": "[BoltAI](/ar/power-local-llm/boltai-review)",
            "اخترها عندما": "تريد عميل محادثة أصليًا لنظام macOS",
            "الترخيص": "مغلق المصدر"
          },
          {
            "الأداة": "[Msty](/ar/power-local-llm/msty-review)",
            "اخترها عندما": "تريد تطبيق سطح مكتب لـ Mac وWindows وLinux",
            "الترخيص": "مغلق المصدر"
          },
          {
            "الأداة": "[Jan](/ar/power-local-llm/jan-review)",
            "اخترها عندما": "تريد تطبيقًا يمكنه تشغيل النماذج بنفسه",
            "الترخيص": "صيغة من Apache 2.0"
          },
          {
            "الأداة": "[DeepChat](/ar/power-local-llm/deepchat-review)",
            "اخترها عندما": "تريد عميل سطح مكتب بترخيص مفتوح",
            "الترخيص": "Apache 2.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يشغّل TypingMind نماذج الذكاء الاصطناعي بنفسه؟",
            a: "لا. بحسب وثائق الشركة، تأتي النماذج من واجهات API لمزوّدين بمفاتيحك، أو من نقطة نهاية متوافقة مع واجهة OpenAI تشغّلها بنفسك."
          },
          {
            q: "هل يستطيع TypingMind الاتصال بـ Ollama أو LM Studio؟",
            a: "نعم بحسب وثائق الشركة: تفتح Models وتختار Add Custom Model وتدخل نقطة نهاية الخادم، مثل http://localhost:11434/v1/chat/completions لـ Ollama أو http://localhost:1234/v1/chat/completions لـ LM Studio. يحتاج Ollama إلى ضبط المصادر المسموح بها أولًا، وتطلب الصفحة بعض المهارات التقنية."
          },
          {
            q: "هل يعمل تطبيق macOS مع هذه الخوادم؟",
            a: "تقول الوثائق إن نسختي macOS وSetapp تحظران طلبات http البسيطة بسبب سياسة الأمان لدى Apple، لذا يلزم وسيط HTTPS على حاسوبك. يستخدم الدليل Node.js وHomebrew وmkcert وlocal-ssl-proxy. وتستخدم نسخة الويب http."
          },
          {
            q: "كم يكلّف TypingMind؟",
            a: "بحسب صفحة الشراء لدى الشركة في 24 ديسمبر 2026: دفعة واحدة Standard بـ 39 دولارًا وExtended بـ 79 دولارًا وPremium بـ 99 دولارًا وBulk بـ 395 دولارًا لعشرة مستخدمين، مع ضمان استرداد خلال 14 يومًا. يعمل كل مفتاح ترخيص على 5 أجهزة، ولا تشمل الأسعار تكاليف API ولا التخزين السحابي الإضافي."
          },
          {
            q: "هل TypingMind مفتوح المصدر؟",
            a: "لا. تقول الأسئلة الشائعة عن الاستضافة الذاتية لدى الشركة إن التطبيق ليس مفتوح المصدر؛ ومفتاح الترخيص يمنح فقط إذن نشر الشيفرة المترجمة على خادمك الخاص."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب TypingMind من يدفعون بالفعل لعدة مزوّدين للذكاء الاصطناعي ويريدون نافذة محادثة واحدة بترخيص لمرة واحدة، ومعها بحسب الشركة إمكانية ربط خادم نماذج يشغّلونه بأنفسهم.",
          "التحفظات: تقول الأسئلة الشائعة لدى الشركة إن التطبيق ليس مفتوح المصدر، واستخدام خادم نماذج يحتاج إعدادًا تقنيًا ووسيط HTTPS في تطبيق macOS."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[الصفحة الرئيسية وصفحة الشراء](https://www.typingmind.com/buy) — الخطط والأسعار وأسئلة الترخيص.",
          "[دليل Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) — ربط Ollama.",
          "[دليل LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) — ربط LM Studio.",
          "[دليل HTTPS](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) — نسختا macOS وSetapp.",
          "[سياسة الخصوصية](https://docs.typingmind.com/security-and-compliance/privacy-policy) — التخزين ومعالجة البيانات.",
          "[شروط الخدمة](https://docs.typingmind.com/security-and-compliance/terms-of-service) — اسم الشركة والقانون المطبّق.",
          "[سجل التغييرات](https://feedback.typingmind.com/changelog) — تاريخ آخر تحديث، قُرئ في 1 يناير 2027.",
          "[أسئلة Ollama الشائعة](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) — عنوان الشبكة والأصول المسموح بها."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مقارنة محادثات ومساعدي الذكاء الاصطناعي المحلي](/ar/power-local-llm/local-llm-chat-assistants-compared) — تطبيقات المحادثة والمساعدون جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-24",
    dateModified: "2026-12-24",
    next_refresh_due: "2027-06-24",
    theme: "Overview & Reference",
    heroImage: "/images/typingmind-review-hero-ko.webp",
    title: "TypingMind 리뷰: 내 API 키로 쓰는 채팅 창",
    seoTitle: "TypingMind 리뷰: 내 API 키로 쓰는 채팅 창",
    intro: "TypingMind은 직접 가진 API 키로 쓰는 채팅 프런트엔드로, 여러 제공업체와 한 창에서 대화하고 요금은 각 업체에 직접 냅니다. 제작사 문서에 따르면 Ollama, LM Studio 같은 모델 서버에도 연결할 수 있습니다. 이 리뷰는 일회성 라이선스, 데이터 저장 위치, 구성의 한계를 다룹니다.",
    metaDescription: "TypingMind 리뷰: 내 AI API 키를 한 창에서 쓰는 채팅 앱. Ollama와 LM Studio 안내가 있고 데이터는 브라우저에 저장되며 일회성 라이선스입니다.",
    twitterDescription: "내 AI 키를 채팅 창 하나에서. Ollama·LM Studio 안내, 39달러부터 일회성 라이선스.",
    audience: "여러 AI 제공업체를 쓰면서 채팅 창 하나로 모으고 싶고, 구매 전에 제작사의 저장 방식·라이선스 설명을 읽어 보고 싶은 분.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "TypingMind review",
    targetKeywords: [
      "typingmind 리뷰",
      "typingmind ollama",
      "typingmind lm studio",
      "typingmind 라이선스",
      "typingmind 대안"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**TypingMind은 내 AI 키를 한 창에 모으는 브라우저 채팅 앱으로, 구독 대신 일회성 라이선스입니다.** 제작사 문서에 따르면 Ollama, LM Studio와 OpenAI 호환 엔드포인트를 가진 다른 서버에도 연결할 수 있습니다.",
    quickAnswerTop: {
      ko: {
        question: "TypingMind은 채팅을 내 기기에 보관하나요?",
        answer: "제작사의 개인정보 처리방침에 따르면 기본값은 그렇습니다. API 키, 채팅 기록, 프롬프트, 메시지는 브라우저(Local Storage와 IndexedDB)에 저장되고, 요청은 브라우저에서 AI 제공업체로 직접 전달됩니다. 클라우드 동기화와 내장 프록시는 선택 사항입니다.",
        bullets: [
          "일회성 라이선스는 제작사 구매 페이지 기준 Standard 39달러부터 Premium 99달러까지이며, API 사용료는 AI 제공업체가 따로 청구합니다.",
          "웹 앱이며, 문서에는 macOS 앱과 Setapp 버전이 설명되어 있습니다. 자체 모델은 없습니다.",
          "확인한 최근 업데이트: 2026년 12월 31일 변경 내역 항목."
        ],
        updatedDate: "2026-12-24"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "TypingMind 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "기능",
        anchor: "what-is-typingmind"
      },
      {
        label: "TypingMind에 로컬 모델 연결하기",
        anchor: "setup-guide"
      },
      {
        label: "하드웨어와 시스템 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "AI와 한계",
        anchor: "ai-and-limits"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-model-support"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "저장과 개인정보",
        anchor: "privacy"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "대안",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "총평",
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
        id: "key-takeaways",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "TypingMind은 일회성 라이선스로 판매되는 채팅 프런트엔드로, 제작사 FAQ에 따르면 오픈 소스가 아니며 제작사에 따르면 기본적으로 데이터를 브라우저에 저장하고 Ollama, LM Studio 등 모델 서버에 연결할 수 있습니다."
          },
          {
            type: "plain-terms",
            text: "OpenAI, Anthropic 같은 제공업체의 API 키를 추가하거나 직접 운영하는 모델 서버를 TypingMind에 지정하면 한 창에서 채팅할 수 있습니다. 문서는 모델이 OpenAI 호환 엔드포인트로 제공되어야 한다고 설명합니다."
          }
        ],
        items: [
          "라이선스: 제작사 구매 페이지에 따르면 일회성 구매로 Standard 39달러, Extended 79달러, Premium 99달러, 최대 10명용 Bulk 395달러(2026년 12월 24일 확인).",
          "모델: 내 키로 쓰는 제공업체 API 또는 OpenAI 호환 엔드포인트. 문서는 Ollama, LM Studio, LocalAI를 다룹니다.",
          "저장: 개인정보 처리방침에 따르면 채팅과 키는 기본적으로 브라우저에 남고, 클라우드 동기화와 프록시는 선택 사항입니다.",
          "macOS·Setapp 버전: 문서에 따르면 일반 http 요청이 차단되므로 모델 서버에는 HTTPS 프록시가 필요합니다.",
          "확인한 최근 업데이트: 2026년 12월 31일(변경 내역)."
        ],
        callouts: [
          {
            type: "note",
            text: "이 리뷰는 제작사 페이지를 바탕으로 하며 PromptQuorum은 TypingMind을 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "TypingMind 받기",
        content: [
          "**라이선스를 구매한 뒤 typingmind.com에서 브라우저로 사용합니다.** 제작사 문서에는 macOS 앱, Setapp 버전, 라이선스 보유자용 정적 셀프 호스팅 패키지도 설명되어 있습니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "링크": "[typingmind.com](https://www.typingmind.com)"
          },
          {
            "항목": "요금제와 라이선스",
            "링크": "[구매 페이지](https://www.typingmind.com/buy)"
          },
          {
            "항목": "Ollama 가이드",
            "링크": "[Ollama 설정](https://docs.typingmind.com/manage-and-connect-ai-models/ollama)"
          },
          {
            "항목": "LM Studio 가이드",
            "링크": "[LM Studio 설정](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio)"
          },
          {
            "항목": "macOS 앱용 HTTPS",
            "링크": "[HTTPS 설정 가이드](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap)"
          },
          {
            "항목": "셀프 호스팅 패키지",
            "링크": "[GitHub의 TypingMind](https://github.com/TypingMind/typingmind)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://docs.typingmind.com/security-and-compliance/privacy-policy)"
          },
          {
            "항목": "이용 약관",
            "링크": "[이용 약관](https://docs.typingmind.com/security-and-compliance/terms-of-service)"
          }
        ],
        note: "요금제와 가격은 2026년 12월 24일 구매 페이지 기준입니다. 해당 페이지에 따르면 API 비용과 추가 클라우드 저장 공간은 포함되지 않습니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "TypingMind"
        ],
        rows: [
          {
            "항목": "최근 업데이트",
            TypingMind: "2026년 12월 31일"
          },
          {
            "항목": "버전",
            TypingMind: "변경 내역은 날짜 기준"
          },
          {
            "항목": "유형",
            TypingMind: "채팅 프런트엔드, 자체 모델 없음"
          },
          {
            "항목": "라이선스",
            TypingMind: "오픈 소스 아님(FAQ)"
          },
          {
            "항목": "플랫폼",
            TypingMind: "웹, macOS 앱, Setapp, 휴대폰 PWA"
          },
          {
            "항목": "가격",
            TypingMind: "일회성 39~99달러(구매 페이지)"
          },
          {
            "항목": "기기 수",
            TypingMind: "라이선스 키당 5대(구매 페이지)"
          },
          {
            "항목": "회사",
            TypingMind: "Typing Technology Co. Ltd.(약관: 싱가포르법)"
          }
        ]
      },
      whatIs: {
        id: "what-is-typingmind",
        title: "TypingMind의 기능",
        content: [
          "**TypingMind은 다른 회사의 AI 모델 앞에 놓이는 채팅 인터페이스입니다.** 홈페이지는 \"The private frontend for AI\"라고 소개합니다. API 키는 직접 준비하고, 제공업체가 사용자에게 직접 청구합니다.",
          "구매 페이지에 따르면 요금제에 따라 에이전트, 플러그인, 음성 입력, 웹 검색, 비전, 이미지 생성, 텍스트 음성 변환, 문서 업로드, 다중 모델 채팅, 프로젝트, MCP 등이 추가됩니다.",
          "별도 제품인 TypingMind Teams는 조직용 클라우드 호스팅 또는 셀프 호스팅 워크스페이스를 제공합니다. 이 리뷰는 개인용 라이선스만 다룹니다."
        ]
      },
      setup: {
        id: "setup-guide",
        title: "TypingMind에 로컬 모델 연결하기",
        content: [
          "**웹 버전을 사용해 제작사의 [Ollama](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) 또는 [LM Studio](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) 안내대로 서버를 사용자 지정 모델로 추가합니다.**"
        ],
        numberedItems: [
          "typingmind.com을 열고 API 키를 추가합니다. 내 서버만 쓴다면 건너뜁니다.",
          "Ollama나 LM Studio를 설치하고 모델을 불러옵니다.",
          "Ollama는 `OLLAMA_ORIGINS`에 TypingMind 웹 출처를 허용하고([Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)) 다시 시작합니다. LM Studio는 로컬 서버를 켭니다.",
          "TypingMind에서 Models를 열고 Add Custom Model을 고릅니다.",
          "모델 ID와 엔드포인트를 입력합니다. Ollama는 `http://localhost:11434/v1/chat/completions`, LM Studio는 `http://localhost:1234/v1/chat/completions`입니다.",
          "Test and Save를 누르고 새 채팅에서 모델을 선택합니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어와 시스템 요구 사항",
        content: [
          "**TypingMind 자체는 브라우저에서 돌아가고, 하드웨어는 로컬 모델이 정합니다.**"
        ],
        items: [
          "**앱:** 웹 브라우저. 문서는 macOS 앱, Setapp 버전, 휴대폰 PWA 설치도 설명합니다.",
          "**클라우드 모델:** 제공업체가 실행하므로 특별한 하드웨어가 필요 없습니다.",
          "**로컬 모델:** 메모리와 그래픽 요구는 모델과 서버에 따라 다르므로 사용하는 모델 서버의 요구 사항을 확인하세요."
        ]
      },
      details: {
        id: "ai-and-limits",
        title: "AI와 한계",
        content: [
          "**TypingMind은 모델을 직접 실행하지 않습니다. 모델은 연결한 제공업체 또는 직접 운영하는 서버에서 옵니다.** 제작사는 다음 요소를 설명합니다."
        ],
        columns: [
          "항목",
          "제작사 설명",
          "한계"
        ],
        rows: [
          {
            "항목": "클라우드 모델",
            "제작사 설명": "내 API 키로 브라우저에서 직접 연결",
            "한계": "제공업체가 따로 청구"
          },
          {
            "항목": "Ollama, LM Studio",
            "제작사 설명": "서버 엔드포인트로 커스텀 모델 추가",
            "한계": "문서는 기술 지식을 전제"
          },
          {
            "항목": "macOS·Setapp 앱",
            "제작사 설명": "Apple 정책으로 일반 http 차단",
            "한계": "서버에는 HTTPS 프록시 필요"
          },
          {
            "항목": "모델 엔진",
            "제작사 설명": "OpenAI 호환 API로 제공된 모델",
            "한계": "서버 운영·업데이트는 사용자 몫"
          }
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "로컬 모델 지원",
        content: [
          "**제작사는 OpenAI 호환 엔드포인트를 통한 Ollama, LM Studio, LocalAI를 안내합니다.**"
        ],
        items: [
          "**내장 엔진 없음:** 모델 서버는 직접 운영합니다.",
          "**macOS·Setapp 앱:** http가 차단되므로 [HTTPS 안내](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap)로 로컬 프록시를 설정합니다.",
          "**웹 버전:** 안내는 내 컴퓨터의 http 주소를 씁니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        content: [
          "**제작사 페이지의 내용이며 테스트 결과가 아닙니다.**"
        ],
        items: [
          "**제공업체 비교:** Premium은 여러 모델과의 병렬 채팅을 추가합니다.",
          "**문서 작업:** Extended 이상에서 문서를 올릴 수 있습니다.",
          "**긴 파일 읽기:** 2026년 12월 31일 [변경 내역](https://feedback.typingmind.com/changelog)에 따르면 AI가 지식 베이스 파일을 열어 구절과 페이지를 읽을 수 있습니다.",
          "**내 서버 사용:** 클라우드 모델 옆에서 Ollama나 LM Studio 모델과 대화합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "저장과 개인정보",
        content: [
          "**개인정보 처리방침에 따르면 데이터는 기본적으로 브라우저에 남으며, 정적 웹 앱, 셀프 호스팅, 선택형 클라우드의 세 가지 모드를 설명합니다.**"
        ],
        items: [
          "방침(2026년 9월 19일 업데이트)은 API 키, 채팅 기록, 프롬프트, 메시지가 Local Storage와 IndexedDB로 브라우저에 저장되며 제작사에는 이를 읽는 백엔드 서버가 없다고 밝힙니다.",
          "방침에 따르면 AI 제공업체로 가는 요청은 브라우저에서 제공업체로 직접 전달됩니다. 내장 프록시는 선택 사항이며 요청을 읽거나 기록하지 않고 전달합니다.",
          "TypingMind Cloud(동기화, 백업, 공유)는 선택 사항입니다. 방침에 따르면 사용 시 선택한 채팅, 프롬프트, 메시지, 에이전트, 북마크가 제작사 서버에 저장되며 AWS에서 저장 시 암호화됩니다.",
          "셀프 호스팅 배포의 경우, 방침은 어떤 데이터도 제작사로 전송되거나 제작사가 접근할 수 없다고 밝힙니다.",
          "방침은 수집 데이터로 이메일 주소, 이름, 라이선스 키, IP 주소, 익명 충돌 로그, 집계된 웹사이트 통계를 듭니다. AI 제공업체로 보낸 데이터는 해당 업체의 방침을 따릅니다.",
          "이용 약관은 Typing Technology Co. Ltd.를 명시하며 싱가포르법을 준거법으로 합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**Ollama를 모두에게 열기.** TypingMind 안내는 `OLLAMA_HOST`를 0.0.0.0, `OLLAMA_ORIGINS`를 `*`로 설정해 네트워크와 모든 웹페이지에서 접근할 수 있게 됩니다. 기본 주소를 두고 필요한 출처만 허용하세요([Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)).",
          "**macOS 앱에서 http 쓰기.** 차단됩니다. HTTPS 프록시를 설정하거나 웹 버전을 쓰세요.",
          "**API 비용이 포함됐다고 생각하기.** 구매 페이지는 라이선스 가격에 포함되지 않는다고 합니다.",
          "**키 암호화에 지나친 기대.** 구매 페이지에 따르면 비밀번호 암호화는 API 키에만 적용되고 채팅과 프롬프트는 일반 브라우저 저장소에 남습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "TypingMind과 대안 비교",
        content: [
          "디렉터리에는 다음 채팅 클라이언트도 있습니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "라이선스"
        ],
        rows: [
          {
            "도구": "TypingMind",
            "이럴 때 선택": "여러 제공업체용 브라우저 기반 프런트엔드를 원할 때",
            "라이선스": "오픈 소스 아님"
          },
          {
            "도구": "[BoltAI](/ko/power-local-llm/boltai-review)",
            "이럴 때 선택": "macOS 네이티브 채팅 클라이언트를 원할 때",
            "라이선스": "비공개 소스"
          },
          {
            "도구": "[Msty](/ko/power-local-llm/msty-review)",
            "이럴 때 선택": "Mac, Windows, Linux용 데스크톱 앱을 원할 때",
            "라이선스": "비공개 소스"
          },
          {
            "도구": "[Jan](/ko/power-local-llm/jan-review)",
            "이럴 때 선택": "모델을 직접 실행할 수 있는 앱을 원할 때",
            "라이선스": "Apache 2.0 변형"
          },
          {
            "도구": "[DeepChat](/ko/power-local-llm/deepchat-review)",
            "이럴 때 선택": "공개 라이선스 데스크톱 클라이언트를 원할 때",
            "라이선스": "Apache 2.0"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "TypingMind이 AI 모델을 직접 실행하나요?",
            a: "아니요. 제작사 문서에 따르면 모델은 내 키로 쓰는 제공업체 API 또는 직접 운영하는 OpenAI API 호환 엔드포인트에서 제공됩니다."
          },
          {
            q: "TypingMind이 Ollama나 LM Studio에 연결되나요?",
            a: "제작사 문서에 따르면 가능합니다. Models를 열고 Add Custom Model을 선택해 서버 엔드포인트를 입력합니다. 예를 들어 Ollama는 http://localhost:11434/v1/chat/completions, LM Studio는 http://localhost:1234/v1/chat/completions입니다. Ollama는 먼저 허용 출처를 설정해야 하며, 해당 페이지는 어느 정도의 기술 지식을 요구합니다."
          },
          {
            q: "macOS 앱도 이런 서버와 함께 쓸 수 있나요?",
            a: "문서에 따르면 macOS와 Setapp 버전은 Apple의 보안 정책 때문에 일반 http 요청을 차단하므로, 사용자 컴퓨터에 HTTPS 프록시가 필요합니다. 가이드는 Node.js, Homebrew, mkcert, local-ssl-proxy를 사용합니다. 웹 버전은 http를 사용합니다."
          },
          {
            q: "TypingMind 가격은 얼마인가요?",
            a: "제작사 구매 페이지(2026년 12월 24일) 기준 일회성으로 Standard 39달러, Extended 79달러, Premium 99달러, 최대 10명용 Bulk 395달러이며 14일 환불 보장이 있습니다. 라이선스 키 하나는 5대의 기기에서 쓸 수 있고, API 비용과 추가 클라우드 저장 공간은 포함되지 않습니다."
          },
          {
            q: "TypingMind은 오픈 소스인가요?",
            a: "아니요. 제작사의 셀프 호스팅 FAQ는 앱이 오픈 소스가 아니며, 라이선스 키는 컴파일된 코드를 자신의 서버에 배포할 권한만 준다고 밝힙니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: [
          "TypingMind은 이미 여러 AI 제공업체에 비용을 내고 있고, 일회성 라이선스로 채팅 창 하나에 모으고 싶은 사람에게 맞습니다. 제작사에 따르면 직접 운영하는 모델 서버도 연결할 수 있습니다.",
          "유의할 점: 제작사 FAQ에 따르면 오픈 소스가 아니고, 모델 서버를 쓰려면 기술적 설정이 필요하며 macOS 앱에서는 HTTPS 프록시도 필요합니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[홈페이지와 구매 페이지](https://www.typingmind.com/buy) — 요금제, 가격, 라이선스 FAQ.",
          "[Ollama 가이드](https://docs.typingmind.com/manage-and-connect-ai-models/ollama) — Ollama 연결.",
          "[LM Studio 가이드](https://docs.typingmind.com/manage-and-connect-ai-models/lmstudio) — LM Studio 연결.",
          "[HTTPS 설정 가이드](https://docs.typingmind.com/manage-and-connect-ai-models/set-up-https-for-custom-models-on-typingmind-macap) — macOS·Setapp 버전.",
          "[개인정보 처리방침](https://docs.typingmind.com/security-and-compliance/privacy-policy) — 저장과 데이터 처리.",
          "[이용 약관](https://docs.typingmind.com/security-and-compliance/terms-of-service) — 회사명과 준거법.",
          "[변경 내역](https://feedback.typingmind.com/changelog) — 최근 업데이트 날짜, 2027년 1월 1일 확인.",
          "[Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) — 네트워크 주소와 허용 출처."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[로컬 AI 채팅·어시스턴트 비교](/ko/power-local-llm/local-llm-chat-assistants-compared) — 채팅 앱과 어시스턴트를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
