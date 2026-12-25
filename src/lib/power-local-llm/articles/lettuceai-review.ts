// LettuceAI Review: free open-source AI roleplay app for Android, Windows, macOS and Linux (LettuceAI)
// Slug: lettuceai-review
// Sources read 2026-12-25 (no hands-on testing): lettuceai.app (robots.txt allows all), www.lettuceai.app/privacy, /terms, /docs and /docs/discovery,
// github.com/LettuceAI/app (README, CONTRIBUTING, releases: desktop and android 2.2.7 stable, dev-34 pre-release 2026-12-25, commits on main 2026-12-25).
// Content rules checked: Terms require 18+, user solely responsible for sexual/explicit content, Pure Mode filters (default Standard). Nothing in the app's own
// rules or features involves minors in sexual contexts; third-party Discovery cards (Character Tavern) were not reviewed (stated in the review).
// Privacy policy and terms name no country (contact is a Gmail address) -> no HQ flag. No pictures (owner rule 2026-12-25). No price figures, no currency localisation.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Creative & Roleplay",
    "originalSource": "https://lettuceai.app",
    "nugget": {
      "angle": "the site says no filters, yet the docs set Pure Mode to Standard by default",
      "fact": "The site describes the app as \"No filters, no accounts, no data collection\"; the Discovery docs say Pure Mode defaults to Standard, which blocks NSFW and graphic violence, and the privacy policy says builds may include optional Aptabase analytics.",
      "sourceUrl": "https://www.lettuceai.app/docs/discovery",
      "readDate": "2026-12-25"
    },
    "title": "LettuceAI: No Filters Claimed, Pure Mode On by Default",
    "seoTitle": "LettuceAI: No Filters Claimed, Pure Mode On by Default",
    "intro": "LettuceAI is a free, AGPL-3.0 roleplay and character-chat app for Android, Windows, macOS and Linux with memory, lorebooks, group chats and companions. The [LettuceAI site](https://lettuceai.app) describes it in its page data as \"No filters, no accounts, no data collection\". The [Discovery docs](https://www.lettuceai.app/docs/discovery) say something slightly different: Pure Mode defaults to Standard, which blocks NSFW and graphic violence, and the [privacy policy](https://www.lettuceai.app/privacy) says builds may include optional analytics. This review is based on the site, README, terms, privacy policy and release 2.2.7, read on 25 December 2026; PromptQuorum has not installed or tested LettuceAI.",
    "metaDescription": "LettuceAI review: free AGPL-3.0 AI roleplay app. The site says no filters, yet Pure Mode is on by default. Local models or your own API key.",
    "twitterDescription": "LettuceAI review: free open-source roleplay app with memory and group chats. Pure Mode, content rules, privacy, hardware and open points.",
    "audience": "Roleplay users who want to know what LettuceAI runs on, what stays on the device, how its content filter and 18+ terms work and which claims the sources leave unconfirmed.",
    "readTime": "4 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LettuceAI review",
    "targetKeywords": [
      "lettuceai review",
      "lettuceai roleplay app",
      "lettuceai pure mode",
      "lettuceai local llm",
      "lettuceai android apk",
      "sillytavern alternative lettuceai"
    ],
    "current_models_mentioned": [
      "llama.cpp",
      "GGUF",
      "Eidos 2",
      "Thymos"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Android phone",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LettuceAI (stable version 2.2.7, 13 November 2026; development builds to 25 December 2026) is a free open-source AI roleplay app that stores chats on your device and talks to your own API key or a local model.** **The site calls it filter-free, but the docs set Pure Mode to Standard by default, and the terms limit use to adults aged 18 and over.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is LettuceAI really filter-free?",
        "answer": "The site's page data says \"No filters\", but the Discovery docs describe Pure Mode with four levels: Off, Low, Standard (the default) and Strict. Standard blocks NSFW and graphic violence in what characters say and in Discovery cards. Setting Pure Mode to Off allows all content. The terms require users to be 18 or older.",
        "bullets": [
          "Free under AGPL-3.0; no account, no first-party server; model providers bill you directly.",
          "Desktop builds run GGUF models with a built-in llama.cpp; Android connects to Ollama or another server on your network.",
          "Terms require users to be 18 or older and make you responsible for sexual, explicit or violent content you create."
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
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is LettuceAI?",
        "anchor": "what-is-lettuceai"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features",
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
            "text": "LettuceAI is a free open-source app for roleplay and character chat with long-term memory, group chats, lorebooks and companions."
          },
          {
            "type": "plain-terms",
            "text": "It keeps chats on your device and sends messages straight to the model provider you choose, or runs a local model on desktop."
          }
        ],
        "items": [
          "Version: stable 2.2.7 (desktop 13 November 2026, Android 12 November 2026); pre-release dev builds were published through 25 December 2026.",
          "Licence and price: AGPL-3.0, free; provider and cloud usage is billed by the providers.",
          "Platforms: Android (APK, not on the Play Store), Windows, macOS and Linux; GPU variants for Vulkan, Metal and CUDA.",
          "Content: terms require 18+; Pure Mode defaults to Standard; Discovery imports third-party cards from Character Tavern.",
          "Maker: LettuceAI; the privacy policy gives a Gmail contact and no country."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the site, README, terms, privacy policy, Discovery docs and release 2.2.7. PromptQuorum has not installed, run or benchmarked LettuceAI, so memory quality and reply quality are not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install LettuceAI",
        "content": "**Read the content rules and privacy statements before you install, because the filter level and the analytics option are settings you control.**",
        "items": [
          "Not led with on the site: the [Discovery docs](https://www.lettuceai.app/docs/discovery) say Pure Mode defaults to Standard, which blocks NSFW and graphic violence, and the [privacy policy](https://www.lettuceai.app/privacy) says builds may include optional analytics through Aptabase that can be switched off in the settings.",
          "Known limit: the [README](https://github.com/LettuceAI/app#readme) says Android builds are APK files on GitHub and the app is not on the Play Store; a universal APK of about 380 MB is listed on the 2.2.7 release.",
          "Be careful: per the [terms](https://www.lettuceai.app/terms), users must be 18 or older, are solely responsible for sexual, explicit or violent content they create or import, and the maker does not monitor local content; Discovery cards come from third parties and were not reviewed.",
          "Alternatives: [Agnai](/power-local-llm/agnai-review), [RisuAI](/power-local-llm/risuai-review) and [SillyTavern](/local-llms/sillytavern-review) are other roleplay front ends.",
          "What this page adds: the filter, privacy and platform details from the docs, terms and policy in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested LettuceAI."
      },
      "overview": {
        "id": "what-is-lettuceai",
        "title": "What Is LettuceAI?",
        "content": [
          "**LettuceAI is an app for AI roleplay and character chat: you make or import characters, chat one on one or in groups, and keep long stories going with memory and lorebooks.** Per the [README](https://github.com/LettuceAI/app#readme), it imports SillyTavern character cards, works with OpenAI, Anthropic, Gemini, OpenRouter, DeepSeek and any OpenAI-compatible API, and runs GGUF models with llama.cpp on desktop or connects to Ollama and LM Studio.",
          "It is published under AGPL-3.0 at [LettuceAI/app](https://github.com/LettuceAI/app) by the LettuceAI project; the repository was created in August 2025. The site says its memory search uses Eidos 2, an on-device model, and its companion mood uses an on-device emotion model; these are the maker's descriptions."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**LettuceAI is a free download for Android, Windows, macOS and Linux from the [site](https://lettuceai.app) or the [GitHub releases](https://github.com/LettuceAI/app/releases/tag/desktop-release-2.2.7).**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows",
            "How to get it": "lettuceai-windows-x64-cpu-setup.exe (about 30 MB); Vulkan and CUDA variants (about 34 MB and 131 MB) and MSI files"
          },
          {
            "Option": "macOS",
            "How to get it": ".dmg for Apple silicon or Intel (about 52 to 56 MB), with a Metal variant"
          },
          {
            "Option": "Linux",
            "How to get it": ".deb and .tar.gz for CPU, Vulkan or CUDA"
          },
          {
            "Option": "Android",
            "How to get it": "lettuceai-universal APK (about 380 MB) from GitHub; not on the Play Store"
          },
          {
            "Option": "Website",
            "How to get it": "[lettuceai.app](https://lettuceai.app)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/LettuceAI/app) (AGPL-3.0)"
          },
          {
            "Option": "Terms and privacy",
            "How to get it": "[Terms](https://www.lettuceai.app/terms) and [privacy policy](https://www.lettuceai.app/privacy)"
          }
        ],
        "note": "Version reviewed: 2.2.7 (desktop published 13 November 2026, Android 12 November 2026). Newer pre-release dev builds appeared on GitHub through 25 December 2026, and the default branch was updated that day, which is the latest upstream update at the time of checking. The README says the app is built with Tauri 3 (alpha)."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": [
          "**Every item below comes from the [README](https://github.com/LettuceAI/app#readme) or the [docs](https://www.lettuceai.app/docs/discovery); none has been tested.**"
        ],
        "items": [
          "**Characters and groups.** Personas, one-on-one chats and group chats with several characters.",
          "**Memory and lorebooks.** Long-term memory, chapter summaries and lorebooks so long stories hold together.",
          "**Companions.** Mood and relationship change over time, per the README.",
          "**Models.** Your own API key for many providers, built-in llama.cpp on desktop, or Ollama and LM Studio.",
          "**Images and voice.** Image generation, speech recognition and text to speech.",
          "**Backups and sync.** Backups to a file and encrypted sync between your own devices."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Per the privacy policy, chats, characters and keys stay on your device, and messages go straight from your device to the provider you chose.** The policy says an optional, non-identifying analytics service (Aptabase) may be included and can be disabled in the settings; Character Tavern is used for Discovery, Hugging Face for model downloads and GitHub for update checks. Cloud providers receive your prompts under their own terms; with a local model nothing needs to leave the device for generation."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's statements, not audit results. PromptQuorum has not inspected network traffic. The privacy policy and terms name no country and give a Gmail address as the contact."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Adults who want a free roleplay app** with long-term memory and group chats.",
          "**Users with their own API key or a local model** who want no account and no middleman server.",
          "**Android users** who are comfortable installing an APK outside the Play Store."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Memory and reply quality.** The testimonials on the site are user quotes and were not checked.",
          "**Maker claims.** The Eidos 2 size and language count and the emotion-model figures are the maker's.",
          "**Third-party cards.** Discovery lists cards from Character Tavern; they were not reviewed, and content with Pure Mode Off was not examined.",
          "**Network behaviour.** The privacy statements were not tested.",
          "**Age checks.** The terms state an 18+ rule; the sources do not describe any age verification in the app."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / licence",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Agnai](/power-local-llm/agnai-review)",
            "Platforms": "Web",
            "Price / licence": "Free / AGPL-3.0",
            "Key difference": "Roleplay front end with character cards"
          },
          {
            "App": "[RisuAI](/power-local-llm/risuai-review)",
            "Platforms": "Web, Windows, macOS, Linux",
            "Price / licence": "Free / GPL-3.0",
            "Key difference": "Mobile-friendly roleplay front end"
          },
          {
            "App": "[SillyTavern](/local-llms/sillytavern-review)",
            "Platforms": "Windows, macOS, Linux, web",
            "Price / licence": "Free / AGPL-3.0",
            "Key difference": "Roleplay and character chat with lorebooks"
          }
        ],
        "note": "Check current platforms, price and licence on each project's own page. None was tested against LettuceAI."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is LettuceAI free?",
            "a": "Yes, the app is open source under AGPL-3.0 and has no paid tier. Model providers you connect bill you at their own prices, and local models cost nothing beyond your hardware."
          },
          {
            "q": "Can I use it without an account or internet?",
            "a": "There is no account. On desktop the built-in llama.cpp runs GGUF models without a key or internet, per the README; Android connects to Ollama or another server on your network."
          },
          {
            "q": "Does it filter content?",
            "a": "Per the docs, Pure Mode has four levels (Off, Low, Standard, Strict) with Standard as the default, which blocks NSFW and graphic violence. The site's page data also says \"No filters\", so check the setting yourself."
          },
          {
            "q": "Who may use it?",
            "a": "The terms say users must be at least 18 and legally able to enter the terms, and the privacy policy says the app is not directed to children under 18."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "LettuceAI is a young, free and open-source roleplay app with memory, groups and local or bring-your-own-key models. The decisive points are the gap between the site's \"no filters\" wording and the Standard Pure Mode default, the 18+ terms that leave responsibility for content with you, optional analytics, and an Android build that exists only as an APK. Reply and memory quality were not tested here. Check the Pure Mode setting and the analytics option first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[LettuceAI site](https://lettuceai.app)",
          "[README](https://github.com/LettuceAI/app#readme)",
          "[Privacy policy](https://www.lettuceai.app/privacy)",
          "[Terms of service](https://www.lettuceai.app/terms)",
          "[Discovery docs](https://www.lettuceai.app/docs/discovery)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Agnai](/power-local-llm/agnai-review) — an open-source roleplay front end.",
          "[RisuAI](/power-local-llm/risuai-review) — a mobile-friendly roleplay front end.",
          "[SillyTavern](/local-llms/sillytavern-review) — roleplay and character chat with lorebooks.",
          "[Local AI Software Directory](/directory) — the catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "LettuceAI: No Filters Claimed, Pure Mode On by Default",
      "description": "LettuceAI review: free AGPL-3.0 AI roleplay app. The site says no filters, yet Pure Mode is on by default. Local models or your own API key.",
      "url": "https://www.promptquorum.com/power-local-llm/lettuceai-review",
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
      "about": [
        {
          "@type": "Thing",
          "name": "LettuceAI"
        },
        {
          "@type": "Thing",
          "name": "AI roleplay"
        },
        {
          "@type": "Thing",
          "name": "Character chat"
        },
        {
          "@type": "Thing",
          "name": "Local LLM"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/lettuceai-review"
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
          "name": "LettuceAI Review",
          "item": "https://www.promptquorum.com/power-local-llm/lettuceai-review"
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
    "theme": "Creative & Roleplay",
    "title": "LettuceAI: Keine Filter? Pure Mode ist standardmäßig an",
    "seoTitle": "LettuceAI: Keine Filter? Pure Mode ist standardmäßig an",
    "intro": "LettuceAI ist eine kostenlose Rollenspiel- und Charakter-Chat-App unter AGPL-3.0 für Android, Windows, macOS und Linux mit Gedächtnis, Lorebooks, Gruppenchats und Begleitern. Die [LettuceAI-Seite](https://lettuceai.app) beschreibt sie in ihren Seitendaten als „No filters, no accounts, no data collection“. Die [Discovery-Dokumentation](https://www.lettuceai.app/docs/discovery) sagt etwas anderes: Pure Mode steht standardmäßig auf Standard und blockiert NSFW und drastische Gewalt, und die [Datenschutzerklärung](https://www.lettuceai.app/privacy) nennt optionale Analysefunktionen in manchen Builds. Grundlage sind Website, README, Nutzungsbedingungen, Datenschutzerklärung und Release 2.2.7, gelesen am 25. Dezember 2026; PromptQuorum hat LettuceAI weder installiert noch getestet.",
    "metaDescription": "LettuceAI im Überblick: kostenlose Rollenspiel-App (AGPL-3.0). Die Seite sagt „keine Filter“, Pure Mode ist aber standardmäßig an. Lokale Modelle möglich.",
    "twitterDescription": "LettuceAI im Überblick: kostenlose Open-Source-Rollenspiel-App mit Gedächtnis und Gruppenchats. Pure Mode, Inhaltsregeln, Datenschutz, Hardware und offene Punkte.",
    "audience": "Rollenspiel-Nutzer, die wissen wollen, worauf LettuceAI läuft, was auf dem Gerät bleibt, wie Inhaltsfilter und 18+-Bedingungen funktionieren und was die Quellen offenlassen.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LettuceAI Überblick",
    "targetKeywords": [
      "lettuceai review",
      "lettuceai rollenspiel app",
      "lettuceai pure mode",
      "lettuceai lokales llm",
      "lettuceai android apk",
      "sillytavern alternative lettuceai"
    ],
    "current_models_mentioned": [
      "llama.cpp",
      "GGUF",
      "Eidos 2",
      "Thymos"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Android phone",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LettuceAI (stabile Version 2.2.7 vom 13. November 2026, Entwicklungs-Builds bis 25. Dezember 2026) ist eine kostenlose Open-Source-Rollenspiel-App, die Chats auf Ihrem Gerät speichert und mit Ihrem eigenen API-Schlüssel oder einem lokalen Modell arbeitet.** **Die Seite nennt sie filterfrei, doch laut Dokumentation steht Pure Mode standardmäßig auf Standard, und die Bedingungen erlauben die Nutzung nur Erwachsenen ab 18.**",
    "quickAnswerTop": {
      "de": {
        "question": "Ist LettuceAI wirklich filterfrei?",
        "answer": "Die Seitendaten der Website sagen „No filters“, doch die Discovery-Dokumentation beschreibt Pure Mode mit vier Stufen: Aus, Niedrig, Standard (Voreinstellung) und Streng. Standard blockiert NSFW und drastische Gewalt bei dem, was Figuren sagen, und bei Discovery-Karten. Steht Pure Mode auf Aus, ist alles erlaubt. Die Bedingungen verlangen ein Alter von mindestens 18 Jahren.",
        "bullets": [
          "Kostenlos unter AGPL-3.0; kein Konto, kein Server des Herstellers; Modellanbieter rechnen direkt mit Ihnen ab.",
          "Desktop-Builds führen GGUF-Modelle mit eingebautem llama.cpp aus; Android verbindet sich mit Ollama oder einem Server im Netzwerk.",
          "Die Bedingungen verlangen ein Alter ab 18 und machen Sie für sexuelle, explizite oder gewalthaltige Inhalte verantwortlich, die Sie erstellen."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist LettuceAI?",
        "anchor": "what-is-lettuceai"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen es passt",
        "anchor": "who-should-use"
      },
      {
        "label": "Was wir nicht prüfen konnten",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternativen im Vergleich",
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
        "label": "Weiterlesen",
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
            "text": "LettuceAI ist eine kostenlose Open-Source-App für Rollenspiel und Charakter-Chat mit Langzeitgedächtnis, Gruppenchats, Lorebooks und Begleitern."
          },
          {
            "type": "plain-terms",
            "text": "Sie speichert Chats auf Ihrem Gerät und sendet Nachrichten direkt an den gewählten Modellanbieter oder führt auf dem Desktop ein lokales Modell aus."
          }
        ],
        "items": [
          "Version: stabil 2.2.7 (Desktop 13. November 2026, Android 12. November 2026); Vorab-Entwicklungs-Builds erschienen bis 25. Dezember 2026.",
          "Lizenz und Preis: AGPL-3.0, kostenlos; Anbieter und Cloud-Nutzung rechnen die Anbieter ab.",
          "Plattformen: Android (APK, nicht im Play Store), Windows, macOS und Linux; GPU-Varianten für Vulkan, Metal und CUDA.",
          "Inhalte: Bedingungen ab 18; Pure Mode steht standardmäßig auf Standard; Discovery importiert Karten Dritter von Character Tavern.",
          "Hersteller: LettuceAI; die Datenschutzerklärung nennt eine Gmail-Adresse und kein Land."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, README, Nutzungsbedingungen, Datenschutzerklärung, Discovery-Dokumentation und Release 2.2.7. PromptQuorum hat LettuceAI weder installiert noch ausgeführt oder gemessen; Gedächtnis- und Antwortqualität sind nicht beurteilt."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie LettuceAI installieren",
        "content": "**Lesen Sie vor der Installation Inhaltsregeln und Datenschutzangaben, denn Filterstufe und Analyseoption stellen Sie selbst ein.**",
        "items": [
          "Auf der Website nicht vorangestellt: Die [Discovery-Dokumentation](https://www.lettuceai.app/docs/discovery) sagt, Pure Mode steht standardmäßig auf Standard und blockiert NSFW und drastische Gewalt, und die [Datenschutzerklärung](https://www.lettuceai.app/privacy) nennt optionale Analysen über Aptabase, die sich in den Einstellungen abschalten lassen.",
          "Bekannte Grenze: Laut [README](https://github.com/LettuceAI/app#readme) sind Android-Builds APK-Dateien auf GitHub, und die App ist nicht im Play Store; im Release 2.2.7 ist eine universelle APK von rund 380 MB aufgeführt.",
          "Vorsicht: Laut [Bedingungen](https://www.lettuceai.app/terms) müssen Nutzer mindestens 18 sein, sind allein für sexuelle, explizite oder gewalthaltige Inhalte verantwortlich, die sie erstellen oder importieren, und der Hersteller überwacht lokale Inhalte nicht; Discovery-Karten stammen von Dritten und wurden nicht geprüft.",
          "Alternativen: [Agnai](/de/power-local-llm/agnai-review), [RisuAI](/de/power-local-llm/risuai-review) und [SillyTavern](/de/local-llms/sillytavern-review) sind weitere Rollenspiel-Oberflächen.",
          "Was diese Seite ergänzt: Filter-, Datenschutz- und Plattformangaben aus Dokumentation, Bedingungen und Erklärung an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat LettuceAI nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-lettuceai",
        "title": "Was ist LettuceAI?",
        "content": [
          "**LettuceAI ist eine App für KI-Rollenspiel und Charakter-Chat: Sie erstellen oder importieren Figuren, chatten einzeln oder in Gruppen und halten lange Geschichten mit Gedächtnis und Lorebooks am Laufen.** Laut [README](https://github.com/LettuceAI/app#readme) importiert sie SillyTavern-Charakterkarten, arbeitet mit OpenAI, Anthropic, Gemini, OpenRouter, DeepSeek und jeder OpenAI-kompatiblen API und führt auf dem Desktop GGUF-Modelle mit llama.cpp aus oder verbindet sich mit Ollama und LM Studio.",
          "Sie steht unter AGPL-3.0 auf [LettuceAI/app](https://github.com/LettuceAI/app) und stammt vom Projekt LettuceAI; das Repository entstand im August 2025. Laut Website nutzt die Gedächtnissuche Eidos 2, ein Modell auf dem Gerät, und die Stimmung der Begleiter ein Emotionsmodell auf dem Gerät; das sind Beschreibungen des Herstellers."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**LettuceAI ist ein kostenloser Download für Android, Windows, macOS und Linux auf der [Website](https://lettuceai.app) oder in den [GitHub-Releases](https://github.com/LettuceAI/app/releases/tag/desktop-release-2.2.7).**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Windows",
            "So bekommen Sie es": "lettuceai-windows-x64-cpu-setup.exe (rund 30 MB); Vulkan- und CUDA-Varianten (rund 34 und 131 MB) sowie MSI-Dateien"
          },
          {
            "Option": "macOS",
            "So bekommen Sie es": ".dmg für Apple Silicon oder Intel (rund 52 bis 56 MB), mit Metal-Variante"
          },
          {
            "Option": "Linux",
            "So bekommen Sie es": ".deb und .tar.gz für CPU, Vulkan oder CUDA"
          },
          {
            "Option": "Android",
            "So bekommen Sie es": "lettuceai-universal-APK (rund 380 MB) von GitHub; nicht im Play Store"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[lettuceai.app](https://lettuceai.app)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[GitHub](https://github.com/LettuceAI/app) (AGPL-3.0)"
          },
          {
            "Option": "Bedingungen und Datenschutz",
            "So bekommen Sie es": "[Bedingungen](https://www.lettuceai.app/terms) und [Datenschutzerklärung](https://www.lettuceai.app/privacy)"
          }
        ],
        "note": "Geprüfte Version: 2.2.7 (Desktop am 13. November 2026, Android am 12. November 2026 veröffentlicht). Neuere Vorab-Entwicklungs-Builds erschienen bis 25. Dezember 2026 auf GitHub, und der Standard-Branch wurde an diesem Tag aktualisiert, das ist das jüngste Upstream-Update zum Prüfzeitpunkt. Laut README entsteht die App mit Tauri 3 (Alpha)."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": [
          "**Alle Punkte stammen aus dem [README](https://github.com/LettuceAI/app#readme) oder der [Dokumentation](https://www.lettuceai.app/docs/discovery); keiner wurde getestet.**"
        ],
        "items": [
          "**Figuren und Gruppen.** Personas, Einzelchats und Gruppenchats mit mehreren Figuren.",
          "**Gedächtnis und Lorebooks.** Langzeitgedächtnis, Kapitelzusammenfassungen und Lorebooks, damit lange Geschichten zusammenhalten.",
          "**Begleiter.** Stimmung und Beziehung ändern sich laut README im Lauf der Zeit.",
          "**Modelle.** Eigener API-Schlüssel für viele Anbieter, eingebautes llama.cpp auf dem Desktop oder Ollama und LM Studio.",
          "**Bilder und Stimme.** Bilderzeugung, Spracherkennung und Text-to-Speech.",
          "**Backups und Sync.** Backups in eine Datei und verschlüsselter Sync zwischen Ihren eigenen Geräten."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Datenschutzerklärung bleiben Chats, Figuren und Schlüssel auf Ihrem Gerät, und Nachrichten gehen direkt von Ihrem Gerät an den gewählten Anbieter.** Die Erklärung sagt, ein optionaler, nicht identifizierender Analysedienst (Aptabase) könne enthalten sein und sich in den Einstellungen abschalten lassen; Character Tavern dient für Discovery, Hugging Face für Modell-Downloads und GitHub für Update-Prüfungen. Cloud-Anbieter erhalten Ihre Prompts nach ihren eigenen Bedingungen; mit einem lokalen Modell muss für die Generierung nichts das Gerät verlassen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr nicht untersucht. Datenschutzerklärung und Bedingungen nennen kein Land und geben eine Gmail-Adresse als Kontakt an."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt",
        "items": [
          "**Erwachsene, die eine kostenlose Rollenspiel-App** mit Langzeitgedächtnis und Gruppenchats suchen.",
          "**Nutzer mit eigenem API-Schlüssel oder lokalem Modell**, die kein Konto und keinen Zwischenserver wollen.",
          "**Android-Nutzer**, die eine APK außerhalb des Play Stores installieren möchten."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Gedächtnis- und Antwortqualität.** Die Zitate auf der Website sind Nutzerstimmen und wurden nicht geprüft.",
          "**Herstellerangaben.** Größe und Sprachzahl von Eidos 2 und die Zahlen des Emotionsmodells stammen vom Hersteller.",
          "**Karten Dritter.** Discovery listet Karten von Character Tavern; sie wurden nicht geprüft, und Inhalte bei ausgeschaltetem Pure Mode wurden nicht untersucht.",
          "**Netzwerkverhalten.** Die Datenschutzangaben wurden nicht getestet.",
          "**Alterskontrolle.** Die Bedingungen nennen eine 18+-Regel; die Quellen beschreiben keine Altersprüfung in der App."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen im Vergleich",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Agnai](/de/power-local-llm/agnai-review)",
            "Plattformen": "Web",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Rollenspiel-Oberfläche mit Charakterkarten"
          },
          {
            "App": "[RisuAI](/de/power-local-llm/risuai-review)",
            "Plattformen": "Web, Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wichtigster Unterschied": "Mobilfreundliche Rollenspiel-Oberfläche"
          },
          {
            "App": "[SillyTavern](/de/local-llms/sillytavern-review)",
            "Plattformen": "Windows, macOS, Linux, Web",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Rollenspiel und Charakter-Chat mit Lorebooks"
          }
        ],
        "note": "Aktuelle Plattformen, Preis und Lizenz prüfen Sie auf der Seite des jeweiligen Projekts. Keines wurde gegen LettuceAI getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist LettuceAI kostenlos?",
            "a": "Ja, die App ist Open Source unter AGPL-3.0 und hat keinen Bezahltarif. Modellanbieter, die Sie anbinden, rechnen zu eigenen Preisen ab; lokale Modelle kosten nur Ihre Hardware."
          },
          {
            "q": "Geht es ohne Konto und ohne Internet?",
            "a": "Es gibt kein Konto. Auf dem Desktop führt das eingebaute llama.cpp laut README GGUF-Modelle ohne Schlüssel und ohne Internet aus; Android verbindet sich mit Ollama oder einem Server im Netzwerk."
          },
          {
            "q": "Filtert die App Inhalte?",
            "a": "Laut Dokumentation hat Pure Mode vier Stufen (Aus, Niedrig, Standard, Streng) mit Standard als Voreinstellung, die NSFW und drastische Gewalt blockiert. Die Seitendaten der Website sagen zugleich „No filters“; prüfen Sie die Einstellung selbst."
          },
          {
            "q": "Wer darf die App nutzen?",
            "a": "Laut Bedingungen müssen Nutzer mindestens 18 und geschäftsfähig sein, und laut Datenschutzerklärung richtet sich die App nicht an Kinder unter 18."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "LettuceAI ist eine junge, kostenlose Open-Source-Rollenspiel-App mit Gedächtnis, Gruppen und lokalen oder eigenen Schlüsseln. Entscheidend sind der Widerspruch zwischen „No filters“ auf der Seite und dem Standard-Pure-Mode, die 18+-Bedingungen, die die Verantwortung für Inhalte bei Ihnen lassen, optionale Analysen und ein Android-Build, den es nur als APK gibt. Antwort- und Gedächtnisqualität wurden hier nicht getestet. Prüfen Sie zuerst Pure Mode und die Analyseoption."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[LettuceAI-Seite](https://lettuceai.app)",
          "[README](https://github.com/LettuceAI/app#readme)",
          "[Datenschutzerklärung](https://www.lettuceai.app/privacy)",
          "[Nutzungsbedingungen](https://www.lettuceai.app/terms)",
          "[Discovery-Dokumentation](https://www.lettuceai.app/docs/discovery)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Agnai](/de/power-local-llm/agnai-review) — eine quelloffene Rollenspiel-Oberfläche.",
          "[RisuAI](/de/power-local-llm/risuai-review) — eine mobilfreundliche Rollenspiel-Oberfläche.",
          "[SillyTavern](/de/local-llms/sillytavern-review) — Rollenspiel und Charakter-Chat mit Lorebooks.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der Katalog lokaler KI-Werkzeuge."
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
    "theme": "Creative & Roleplay",
    "title": "LettuceAI : « sans filtre » annoncé, Pure Mode actif",
    "seoTitle": "LettuceAI : « sans filtre » annoncé, Pure Mode actif",
    "intro": "LettuceAI est une application gratuite sous AGPL-3.0 de jeu de rôle et de chat avec personnages pour Android, Windows, macOS et Linux, avec mémoire, lorebooks, chats de groupe et compagnons. Le [site de LettuceAI](https://lettuceai.app) la décrit dans ses données de page comme « No filters, no accounts, no data collection ». La [documentation Discovery](https://www.lettuceai.app/docs/discovery) dit autre chose : le Pure Mode est par défaut sur Standard, qui bloque le NSFW et la violence graphique, et la [politique de confidentialité](https://www.lettuceai.app/privacy) mentionne des statistiques facultatives dans certaines versions. Cet avis s’appuie sur le site, le README, les conditions, la politique de confidentialité et la version 2.2.7, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé LettuceAI.",
    "metaDescription": "Avis LettuceAI : application gratuite de jeu de rôle IA (AGPL-3.0). Le site dit « sans filtre », mais le Pure Mode est actif par défaut. Modèles locaux.",
    "twitterDescription": "Avis LettuceAI : application open source gratuite de jeu de rôle avec mémoire et chats de groupe. Pure Mode, règles de contenu, confidentialité, matériel et points ouverts.",
    "audience": "Utilisateurs de jeu de rôle qui veulent savoir sur quoi tourne LettuceAI, ce qui reste sur l’appareil, comment fonctionnent le filtre de contenu et les conditions réservées aux 18 ans et plus, et ce que les sources laissent ouvert.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis LettuceAI",
    "targetKeywords": [
      "avis lettuceai",
      "lettuceai jeu de rôle",
      "lettuceai pure mode",
      "lettuceai llm local",
      "lettuceai android apk",
      "alternative sillytavern lettuceai"
    ],
    "current_models_mentioned": [
      "llama.cpp",
      "GGUF",
      "Eidos 2",
      "Thymos"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Android phone",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LettuceAI (version stable 2.2.7 du 13 novembre 2026, versions de développement jusqu’au 25 décembre 2026) est une application de jeu de rôle IA gratuite et open source qui garde les discussions sur votre appareil et utilise votre propre clé API ou un modèle local.** **Le site la dit sans filtre, mais la documentation règle le Pure Mode sur Standard par défaut, et les conditions réservent l’usage aux adultes de 18 ans et plus.**",
    "quickAnswerTop": {
      "fr": {
        "question": "LettuceAI est-il vraiment sans filtre ?",
        "answer": "Les données de page du site disent « No filters », mais la documentation Discovery décrit un Pure Mode à quatre niveaux : Désactivé, Faible, Standard (par défaut) et Strict. Standard bloque le NSFW et la violence graphique dans ce que disent les personnages et dans les cartes Discovery. Avec le Pure Mode désactivé, tout est permis. Les conditions exigent d’avoir au moins 18 ans.",
        "bullets": [
          "Gratuit sous AGPL-3.0 ; sans compte ni serveur de l’éditeur ; les fournisseurs de modèles vous facturent directement.",
          "Les versions de bureau exécutent des modèles GGUF avec llama.cpp intégré ; Android se connecte à Ollama ou à un serveur de votre réseau.",
          "Les conditions exigent 18 ans et plus et vous rendent seul responsable des contenus sexuels, explicites ou violents que vous créez."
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
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que LettuceAI ?",
        "anchor": "what-is-lettuceai"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui il convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "who-should-not-use"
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
        "label": "À lire aussi",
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
            "text": "LettuceAI est une application open source gratuite de jeu de rôle et de chat avec personnages, avec mémoire à long terme, chats de groupe, lorebooks et compagnons."
          },
          {
            "type": "plain-terms",
            "text": "Elle garde les discussions sur votre appareil et envoie les messages directement au fournisseur de modèle choisi, ou exécute un modèle local sur ordinateur."
          }
        ],
        "items": [
          "Version : stable 2.2.7 (ordinateur 13 novembre 2026, Android 12 novembre 2026) ; des versions de développement préliminaires ont été publiées jusqu’au 25 décembre 2026.",
          "Licence et prix : AGPL-3.0, gratuit ; l’usage des fournisseurs et du cloud est facturé par eux.",
          "Plateformes : Android (APK, absent du Play Store), Windows, macOS et Linux ; variantes GPU Vulkan, Metal et CUDA.",
          "Contenu : conditions 18 ans et plus ; Pure Mode par défaut sur Standard ; Discovery importe des cartes tierces de Character Tavern.",
          "Éditeur : LettuceAI ; la politique de confidentialité donne une adresse Gmail et aucun pays."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis s’appuie sur le site, le README, les conditions, la politique de confidentialité, la documentation Discovery et la version 2.2.7. PromptQuorum n’a ni installé, ni exécuté, ni mesuré LettuceAI ; qualité de la mémoire et des réponses non évaluée."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer LettuceAI",
        "content": "**Lisez les règles de contenu et les déclarations de confidentialité avant d’installer, car le niveau de filtre et l’option d’analyse sont des réglages que vous contrôlez.**",
        "items": [
          "Ce que le site ne met pas en avant : la [documentation Discovery](https://www.lettuceai.app/docs/discovery) indique que le Pure Mode est par défaut sur Standard, qui bloque le NSFW et la violence graphique, et la [politique de confidentialité](https://www.lettuceai.app/privacy) mentionne des statistiques facultatives via Aptabase, désactivables dans les réglages.",
          "Limite connue : le [README](https://github.com/LettuceAI/app#readme) indique que les versions Android sont des fichiers APK sur GitHub et que l’application n’est pas sur le Play Store ; un APK universel d’environ 380 Mo figure dans la version 2.2.7.",
          "Prudence : selon les [conditions](https://www.lettuceai.app/terms), il faut avoir 18 ans, on est seul responsable des contenus sexuels, explicites ou violents que l’on crée ou importe, et l’éditeur ne surveille pas le contenu local ; les cartes Discovery viennent de tiers et n’ont pas été examinées.",
          "Alternatives : [Agnai](/fr/power-local-llm/agnai-review), [RisuAI](/fr/power-local-llm/risuai-review) et [SillyTavern](/fr/local-llms/sillytavern-review) sont d’autres interfaces de jeu de rôle.",
          "Ce que cette page apporte : les détails de filtre, de confidentialité et de plateforme de la documentation, des conditions et de la politique au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé LettuceAI."
      },
      "overview": {
        "id": "what-is-lettuceai",
        "title": "Qu’est-ce que LettuceAI ?",
        "content": [
          "**LettuceAI est une application de jeu de rôle IA et de chat avec personnages : vous créez ou importez des personnages, discutez en tête à tête ou en groupe et faites durer de longues histoires grâce à la mémoire et aux lorebooks.** Selon le [README](https://github.com/LettuceAI/app#readme), elle importe les cartes de personnages SillyTavern, fonctionne avec OpenAI, Anthropic, Gemini, OpenRouter, DeepSeek et toute API compatible OpenAI, et exécute des modèles GGUF avec llama.cpp sur ordinateur ou se connecte à Ollama et LM Studio.",
          "Elle est publiée sous AGPL-3.0 sur [LettuceAI/app](https://github.com/LettuceAI/app) par le projet LettuceAI ; le dépôt a été créé en août 2025. Selon le site, la recherche en mémoire utilise Eidos 2, un modèle sur l’appareil, et l’humeur des compagnons un modèle d’émotions sur l’appareil ; ce sont des descriptions de l’éditeur."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**LettuceAI se télécharge gratuitement pour Android, Windows, macOS et Linux sur le [site](https://lettuceai.app) ou dans les [versions GitHub](https://github.com/LettuceAI/app/releases/tag/desktop-release-2.2.7).**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Comment l’obtenir": "lettuceai-windows-x64-cpu-setup.exe (environ 30 Mo) ; variantes Vulkan et CUDA (environ 34 et 131 Mo) et fichiers MSI"
          },
          {
            "Option": "macOS",
            "Comment l’obtenir": ".dmg pour Apple silicon ou Intel (environ 52 à 56 Mo), avec variante Metal"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": ".deb et .tar.gz pour CPU, Vulkan ou CUDA"
          },
          {
            "Option": "Android",
            "Comment l’obtenir": "APK universel lettuceai (environ 380 Mo) depuis GitHub ; absent du Play Store"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[lettuceai.app](https://lettuceai.app)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/LettuceAI/app) (AGPL-3.0)"
          },
          {
            "Option": "Conditions et confidentialité",
            "Comment l’obtenir": "[Conditions](https://www.lettuceai.app/terms) et [politique de confidentialité](https://www.lettuceai.app/privacy)"
          }
        ],
        "note": "Version examinée : 2.2.7 (ordinateur publié le 13 novembre 2026, Android le 12 novembre 2026). Des versions de développement préliminaires plus récentes sont apparues sur GitHub jusqu’au 25 décembre 2026, et la branche par défaut a été mise à jour ce jour-là, soit la dernière mise à jour amont au moment de la vérification. Selon le README, l’application est construite avec Tauri 3 (alpha)."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": [
          "**Chaque point vient du [README](https://github.com/LettuceAI/app#readme) ou de la [documentation](https://www.lettuceai.app/docs/discovery) ; aucun n’a été testé.**"
        ],
        "items": [
          "**Personnages et groupes.** Personas, chats en tête à tête et chats de groupe avec plusieurs personnages.",
          "**Mémoire et lorebooks.** Mémoire à long terme, résumés de chapitres et lorebooks pour que les longues histoires tiennent.",
          "**Compagnons.** L’humeur et la relation évoluent avec le temps, selon le README.",
          "**Modèles.** Votre propre clé API pour de nombreux fournisseurs, llama.cpp intégré sur ordinateur, ou Ollama et LM Studio.",
          "**Images et voix.** Génération d’images, reconnaissance vocale et synthèse vocale.",
          "**Sauvegardes et synchronisation.** Sauvegardes dans un fichier et synchronisation chiffrée entre vos propres appareils."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon la politique de confidentialité, discussions, personnages et clés restent sur votre appareil, et les messages vont directement de votre appareil au fournisseur choisi.** La politique indique qu’un service d’analyse facultatif et non identifiant (Aptabase) peut être inclus et désactivé dans les réglages ; Character Tavern sert à Discovery, Hugging Face aux téléchargements de modèles et GitHub aux vérifications de mise à jour. Les fournisseurs cloud reçoivent vos prompts selon leurs propres conditions ; avec un modèle local, rien ne doit quitter l’appareil pour générer."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau. La politique de confidentialité et les conditions ne citent aucun pays et donnent une adresse Gmail comme contact."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il convient",
        "items": [
          "**Adultes qui veulent une application de jeu de rôle gratuite** avec mémoire à long terme et chats de groupe.",
          "**Utilisateurs avec leur propre clé API ou un modèle local** qui ne veulent ni compte ni serveur intermédiaire.",
          "**Utilisateurs Android** à l’aise pour installer un APK hors du Play Store."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Qualité de la mémoire et des réponses.** Les témoignages du site sont des citations d’utilisateurs et n’ont pas été vérifiés.",
          "**Affirmations de l’éditeur.** La taille et le nombre de langues d’Eidos 2 et les chiffres du modèle d’émotions viennent de l’éditeur.",
          "**Cartes tierces.** Discovery liste des cartes de Character Tavern ; elles n’ont pas été examinées, et le contenu avec Pure Mode désactivé n’a pas été étudié.",
          "**Comportement réseau.** Les déclarations de confidentialité n’ont pas été testées.",
          "**Contrôle de l’âge.** Les conditions posent une règle 18 ans et plus ; les sources ne décrivent aucune vérification d’âge dans l’application."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Agnai](/fr/power-local-llm/agnai-review)",
            "Plateformes": "Web",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Interface de jeu de rôle avec cartes de personnages"
          },
          {
            "Application": "[RisuAI](/fr/power-local-llm/risuai-review)",
            "Plateformes": "Web, Windows, macOS, Linux",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Interface de jeu de rôle adaptée au mobile"
          },
          {
            "Application": "[SillyTavern](/fr/local-llms/sillytavern-review)",
            "Plateformes": "Windows, macOS, Linux, web",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Jeu de rôle et chat avec personnages avec lorebooks"
          }
        ],
        "note": "Vérifiez plateformes, prix et licence actuels sur la page de chaque projet. Aucun n’a été testé face à LettuceAI."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "LettuceAI est-il gratuit ?",
            "a": "Oui, l’application est open source sous AGPL-3.0 et n’a pas d’offre payante. Les fournisseurs de modèles que vous connectez vous facturent à leurs tarifs ; les modèles locaux ne coûtent que votre matériel."
          },
          {
            "q": "Peut-on l’utiliser sans compte ni internet ?",
            "a": "Il n’y a pas de compte. Sur ordinateur, llama.cpp intégré exécute des modèles GGUF sans clé ni internet, selon le README ; Android se connecte à Ollama ou à un serveur de votre réseau."
          },
          {
            "q": "Filtre-t-il le contenu ?",
            "a": "Selon la documentation, le Pure Mode a quatre niveaux (Désactivé, Faible, Standard, Strict), Standard étant le défaut et bloquant le NSFW et la violence graphique. Les données de page du site disent aussi « No filters » ; vérifiez le réglage vous-même."
          },
          {
            "q": "Qui peut l’utiliser ?",
            "a": "Selon les conditions, il faut avoir au moins 18 ans et la capacité juridique, et selon la politique de confidentialité, l’application ne s’adresse pas aux enfants de moins de 18 ans."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "LettuceAI est une application de jeu de rôle jeune, gratuite et open source, avec mémoire, groupes et modèles locaux ou votre propre clé. Les points décisifs sont l’écart entre « No filters » sur le site et le Pure Mode Standard par défaut, les conditions 18 ans et plus qui laissent la responsabilité du contenu à l’utilisateur, les statistiques facultatives et une version Android qui n’existe qu’en APK. La qualité des réponses et de la mémoire n’a pas été testée ici. Vérifiez d’abord le Pure Mode et l’option d’analyse."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site LettuceAI](https://lettuceai.app)",
          "[README](https://github.com/LettuceAI/app#readme)",
          "[Politique de confidentialité](https://www.lettuceai.app/privacy)",
          "[Conditions d’utilisation](https://www.lettuceai.app/terms)",
          "[Documentation Discovery](https://www.lettuceai.app/docs/discovery)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Agnai](/fr/power-local-llm/agnai-review) — une interface de jeu de rôle open source.",
          "[RisuAI](/fr/power-local-llm/risuai-review) — une interface de jeu de rôle adaptée au mobile.",
          "[SillyTavern](/fr/local-llms/sillytavern-review) — jeu de rôle et chat avec personnages avec lorebooks.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue des outils d’IA locale."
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
    "theme": "Creative & Roleplay",
    "title": "LettuceAI: «sin filtros» en la web, Pure Mode activo",
    "seoTitle": "LettuceAI: «sin filtros» en la web, Pure Mode activo",
    "intro": "LettuceAI es una app gratuita con licencia AGPL-3.0 de rol y chat con personajes para Android, Windows, macOS y Linux, con memoria, lorebooks, chats de grupo y compañeros. La [web de LettuceAI](https://lettuceai.app) la describe en sus datos de página como «No filters, no accounts, no data collection». La [documentación de Discovery](https://www.lettuceai.app/docs/discovery) dice algo distinto: el Pure Mode viene por defecto en Estándar, que bloquea el NSFW y la violencia gráfica, y la [política de privacidad](https://www.lettuceai.app/privacy) menciona analíticas opcionales en algunas compilaciones. Esta reseña se basa en la web, el README, las condiciones, la política de privacidad y la versión 2.2.7, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado LettuceAI.",
    "metaDescription": "Reseña de LettuceAI: app de rol con IA gratis (AGPL-3.0). La web dice «sin filtros», pero el Pure Mode está activo por defecto. Modelos locales o tu clave.",
    "twitterDescription": "Reseña de LettuceAI: app de rol de código abierto y gratuita con memoria y chats de grupo. Pure Mode, reglas de contenido, privacidad, hardware y puntos abiertos.",
    "audience": "Usuarios de rol que quieren saber dónde funciona LettuceAI, qué queda en el dispositivo, cómo funcionan el filtro de contenido y las condiciones para mayores de 18 y qué dejan abierto las fuentes.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de LettuceAI",
    "targetKeywords": [
      "reseña lettuceai",
      "lettuceai app de rol",
      "lettuceai pure mode",
      "lettuceai llm local",
      "lettuceai android apk",
      "alternativa sillytavern lettuceai"
    ],
    "current_models_mentioned": [
      "llama.cpp",
      "GGUF",
      "Eidos 2",
      "Thymos"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Android phone",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LettuceAI (versión estable 2.2.7 del 13 de noviembre de 2026, compilaciones de desarrollo hasta el 25 de diciembre de 2026) es una app de rol con IA gratuita y de código abierto que guarda los chats en tu dispositivo y usa tu propia clave de API o un modelo local.** **La web la presenta sin filtros, pero la documentación fija el Pure Mode en Estándar por defecto, y las condiciones limitan el uso a adultos de 18 años o más.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿LettuceAI está de verdad sin filtros?",
        "answer": "Los datos de página de la web dicen «No filters», pero la documentación de Discovery describe un Pure Mode con cuatro niveles: Desactivado, Bajo, Estándar (por defecto) y Estricto. Estándar bloquea el NSFW y la violencia gráfica en lo que dicen los personajes y en las tarjetas de Discovery. Con el Pure Mode desactivado se permite todo. Las condiciones exigen tener al menos 18 años.",
        "bullets": [
          "Gratis con licencia AGPL-3.0; sin cuenta ni servidor del autor; los proveedores de modelos te facturan directamente.",
          "Las compilaciones de escritorio ejecutan modelos GGUF con llama.cpp integrado; Android se conecta a Ollama o a un servidor de tu red.",
          "Las condiciones exigen 18 años o más y te hacen único responsable del contenido sexual, explícito o violento que crees."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es LettuceAI?",
        "anchor": "what-is-lettuceai"
      },
      {
        "label": "Dónde conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones",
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
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LettuceAI es una app de código abierto y gratuita de rol y chat con personajes, con memoria a largo plazo, chats de grupo, lorebooks y compañeros."
          },
          {
            "type": "plain-terms",
            "text": "Guarda los chats en tu dispositivo y envía los mensajes directamente al proveedor de modelos que elijas, o ejecuta un modelo local en el escritorio."
          }
        ],
        "items": [
          "Versión: estable 2.2.7 (escritorio 13 de noviembre de 2026, Android 12 de noviembre de 2026); se publicaron compilaciones de desarrollo preliminares hasta el 25 de diciembre de 2026.",
          "Licencia y precio: AGPL-3.0, gratis; el uso de proveedores y de la nube lo facturan ellos.",
          "Plataformas: Android (APK, no está en Play Store), Windows, macOS y Linux; variantes de GPU Vulkan, Metal y CUDA.",
          "Contenido: condiciones para 18 años o más; el Pure Mode viene en Estándar; Discovery importa tarjetas de terceros de Character Tavern.",
          "Autor: LettuceAI; la política de privacidad da una dirección de Gmail y ningún país."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la web, el README, las condiciones, la política de privacidad, la documentación de Discovery y la versión 2.2.7. PromptQuorum no ha instalado, ejecutado ni medido LettuceAI, por lo que no se evalúan la calidad de la memoria ni de las respuestas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar LettuceAI",
        "content": "**Lee las reglas de contenido y las declaraciones de privacidad antes de instalar, porque el nivel de filtro y la opción de analíticas son ajustes que controlas.**",
        "items": [
          "Lo que la web no destaca: la [documentación de Discovery](https://www.lettuceai.app/docs/discovery) dice que el Pure Mode viene en Estándar, que bloquea el NSFW y la violencia gráfica, y la [política de privacidad](https://www.lettuceai.app/privacy) menciona analíticas opcionales con Aptabase que se pueden desactivar en los ajustes.",
          "Límite conocido: el [README](https://github.com/LettuceAI/app#readme) dice que las compilaciones de Android son archivos APK en GitHub y que la app no está en Play Store; la versión 2.2.7 lista un APK universal de unos 380 MB.",
          "Cuidado: según las [condiciones](https://www.lettuceai.app/terms), hay que tener 18 años, uno es único responsable del contenido sexual, explícito o violento que crea o importa, y el autor no vigila el contenido local; las tarjetas de Discovery son de terceros y no se revisaron.",
          "Alternativas: [Agnai](/es/power-local-llm/agnai-review), [RisuAI](/es/power-local-llm/risuai-review) y [SillyTavern](/es/local-llms/sillytavern-review) son otras interfaces de rol.",
          "Lo que añade esta página: los detalles de filtro, privacidad y plataformas de la documentación, las condiciones y la política en un solo lugar."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado LettuceAI."
      },
      "overview": {
        "id": "what-is-lettuceai",
        "title": "¿Qué es LettuceAI?",
        "content": [
          "**LettuceAI es una app de rol con IA y chat con personajes: creas o importas personajes, chateas a solas o en grupo y mantienes historias largas con memoria y lorebooks.** Según el [README](https://github.com/LettuceAI/app#readme), importa tarjetas de personajes de SillyTavern, funciona con OpenAI, Anthropic, Gemini, OpenRouter, DeepSeek y cualquier API compatible con OpenAI, y ejecuta modelos GGUF con llama.cpp en el escritorio o se conecta a Ollama y LM Studio.",
          "Se publica con licencia AGPL-3.0 en [LettuceAI/app](https://github.com/LettuceAI/app) por el proyecto LettuceAI; el repositorio se creó en agosto de 2025. Según la web, la búsqueda de memoria usa Eidos 2, un modelo en el dispositivo, y el ánimo de los compañeros un modelo de emociones en el dispositivo; son descripciones del autor."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirlo",
        "content": [
          "**LettuceAI se descarga gratis para Android, Windows, macOS y Linux desde la [web](https://lettuceai.app) o las [versiones de GitHub](https://github.com/LettuceAI/app/releases/tag/desktop-release-2.2.7).**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "lettuceai-windows-x64-cpu-setup.exe (unos 30 MB); variantes Vulkan y CUDA (unos 34 y 131 MB) y archivos MSI"
          },
          {
            "Opción": "macOS",
            "Cómo conseguirlo": ".dmg para Apple silicon o Intel (unos 52 a 56 MB), con variante Metal"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirlo": ".deb y .tar.gz para CPU, Vulkan o CUDA"
          },
          {
            "Opción": "Android",
            "Cómo conseguirlo": "APK universal de lettuceai (unos 380 MB) desde GitHub; no está en Play Store"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[lettuceai.app](https://lettuceai.app)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/LettuceAI/app) (AGPL-3.0)"
          },
          {
            "Opción": "Condiciones y privacidad",
            "Cómo conseguirlo": "[Condiciones](https://www.lettuceai.app/terms) y [política de privacidad](https://www.lettuceai.app/privacy)"
          }
        ],
        "note": "Versión revisada: 2.2.7 (escritorio publicado el 13 de noviembre de 2026, Android el 12 de noviembre de 2026). Aparecieron compilaciones de desarrollo preliminares más recientes en GitHub hasta el 25 de diciembre de 2026, y la rama por defecto se actualizó ese día, que es la última actualización del proyecto en el momento de la comprobación. Según el README, la app usa Tauri 3 (alfa)."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": [
          "**Todo lo que sigue procede del [README](https://github.com/LettuceAI/app#readme) o de la [documentación](https://www.lettuceai.app/docs/discovery); nada se ha probado.**"
        ],
        "items": [
          "**Personajes y grupos.** Personas, chats individuales y chats de grupo con varios personajes.",
          "**Memoria y lorebooks.** Memoria a largo plazo, resúmenes de capítulos y lorebooks para que las historias largas se sostengan.",
          "**Compañeros.** El ánimo y la relación cambian con el tiempo, según el README.",
          "**Modelos.** Tu propia clave de API para muchos proveedores, llama.cpp integrado en el escritorio, u Ollama y LM Studio.",
          "**Imágenes y voz.** Generación de imágenes, reconocimiento de voz y síntesis de voz.",
          "**Copias y sincronización.** Copias en un archivo y sincronización cifrada entre tus propios dispositivos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según la política de privacidad, los chats, personajes y claves se quedan en tu dispositivo, y los mensajes van directamente de tu dispositivo al proveedor que elegiste.** La política dice que puede incluirse un servicio de analíticas opcional y no identificativo (Aptabase) que se puede desactivar en los ajustes; Character Tavern se usa para Discovery, Hugging Face para descargar modelos y GitHub para comprobar actualizaciones. Los proveedores en la nube reciben tus prompts según sus propias condiciones; con un modelo local nada tiene que salir del dispositivo para generar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del autor, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red. La política de privacidad y las condiciones no citan ningún país y dan una dirección de Gmail como contacto."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Adultos que quieren una app de rol gratuita** con memoria a largo plazo y chats de grupo.",
          "**Usuarios con su propia clave de API o un modelo local** que no quieren cuenta ni servidor intermedio.",
          "**Usuarios de Android** que se sienten cómodos instalando un APK fuera de Play Store."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Calidad de la memoria y las respuestas.** Los testimonios de la web son citas de usuarios y no se comprobaron.",
          "**Afirmaciones del autor.** El tamaño y el número de idiomas de Eidos 2 y las cifras del modelo de emociones son del autor.",
          "**Tarjetas de terceros.** Discovery lista tarjetas de Character Tavern; no se revisaron, y el contenido con el Pure Mode desactivado no se examinó.",
          "**Comportamiento de red.** No se probaron las declaraciones de privacidad.",
          "**Control de edad.** Las condiciones fijan una regla de 18 años o más; las fuentes no describen ninguna verificación de edad en la app."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Agnai](/es/power-local-llm/agnai-review)",
            "Plataformas": "Web",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Interfaz de rol con tarjetas de personajes"
          },
          {
            "App": "[RisuAI](/es/power-local-llm/risuai-review)",
            "Plataformas": "Web, Windows, macOS, Linux",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia principal": "Interfaz de rol pensada para móvil"
          },
          {
            "App": "[SillyTavern](/es/local-llms/sillytavern-review)",
            "Plataformas": "Windows, macOS, Linux, web",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Rol y chat con personajes con lorebooks"
          }
        ],
        "note": "Consulta plataformas, precio y licencia actuales en la página de cada proyecto. Ninguno se probó frente a LettuceAI."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿LettuceAI es gratis?",
            "a": "Sí, la app es de código abierto con licencia AGPL-3.0 y no tiene plan de pago. Los proveedores de modelos que conectes te facturan a sus precios; los modelos locales solo cuestan tu hardware."
          },
          {
            "q": "¿Se puede usar sin cuenta ni internet?",
            "a": "No hay cuenta. En el escritorio, llama.cpp integrado ejecuta modelos GGUF sin clave ni internet, según el README; Android se conecta a Ollama o a un servidor de tu red."
          },
          {
            "q": "¿Filtra el contenido?",
            "a": "Según la documentación, el Pure Mode tiene cuatro niveles (Desactivado, Bajo, Estándar, Estricto) con Estándar por defecto, que bloquea el NSFW y la violencia gráfica. Los datos de página de la web también dicen «No filters»; comprueba tú el ajuste."
          },
          {
            "q": "¿Quién puede usarla?",
            "a": "Según las condiciones, hay que tener al menos 18 años y capacidad legal, y según la política de privacidad la app no está dirigida a menores de 18."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "LettuceAI es una app de rol joven, gratuita y de código abierto con memoria, grupos y modelos locales o con tu propia clave. Lo decisivo es la distancia entre «No filters» en la web y el Pure Mode Estándar por defecto, las condiciones de 18 años o más que dejan la responsabilidad del contenido en ti, las analíticas opcionales y una versión de Android que solo existe como APK. La calidad de respuestas y memoria no se probó aquí. Comprueba primero el Pure Mode y la opción de analíticas."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de LettuceAI](https://lettuceai.app)",
          "[README](https://github.com/LettuceAI/app#readme)",
          "[Política de privacidad](https://www.lettuceai.app/privacy)",
          "[Condiciones de uso](https://www.lettuceai.app/terms)",
          "[Documentación de Discovery](https://www.lettuceai.app/docs/discovery)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Agnai](/es/power-local-llm/agnai-review) — una interfaz de rol de código abierto.",
          "[RisuAI](/es/power-local-llm/risuai-review) — una interfaz de rol pensada para móvil.",
          "[SillyTavern](/es/local-llms/sillytavern-review) — rol y chat con personajes con lorebooks.",
          "[Directorio de software de IA local](/es/directory) — el catálogo de herramientas de IA local."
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
    "theme": "Creative & Roleplay",
    "title": "LettuceAI: site diz «sem filtros», Pure Mode ligado",
    "seoTitle": "LettuceAI: site diz «sem filtros», Pure Mode ligado",
    "intro": "O LettuceAI é um app gratuito, com licença AGPL-3.0, de roleplay e chat com personagens para Android, Windows, macOS e Linux, com memória, lorebooks, chats em grupo e companheiros. O [site do LettuceAI](https://lettuceai.app) o descreve nos dados da página como «No filters, no accounts, no data collection». A [documentação do Discovery](https://www.lettuceai.app/docs/discovery) diz algo diferente: o Pure Mode vem por padrão em Padrão, que bloqueia NSFW e violência gráfica, e a [política de privacidade](https://www.lettuceai.app/privacy) menciona análises opcionais em algumas versões. Esta análise se baseia no site, no README, nos termos, na política de privacidade e na versão 2.2.7, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o LettuceAI.",
    "metaDescription": "Análise do LettuceAI: app de roleplay com IA grátis (AGPL-3.0). O site diz «sem filtros», mas o Pure Mode vem ligado por padrão. Modelos locais.",
    "twitterDescription": "Análise do LettuceAI: app de roleplay gratuito e de código aberto com memória e chats em grupo. Pure Mode, regras de conteúdo, privacidade, hardware e pontos em aberto.",
    "audience": "Usuários de roleplay que querem saber onde o LettuceAI roda, o que fica no dispositivo, como funcionam o filtro de conteúdo e os termos para maiores de 18 e o que as fontes deixam em aberto.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do LettuceAI",
    "targetKeywords": [
      "análise lettuceai",
      "lettuceai app de roleplay",
      "lettuceai pure mode",
      "lettuceai llm local",
      "lettuceai android apk",
      "alternativa sillytavern lettuceai"
    ],
    "current_models_mentioned": [
      "llama.cpp",
      "GGUF",
      "Eidos 2",
      "Thymos"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Android phone",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**O LettuceAI (versão estável 2.2.7 de 13 de novembro de 2026, versões de desenvolvimento até 25 de dezembro de 2026) é um app de roleplay com IA gratuito e de código aberto que guarda os chats no seu dispositivo e usa sua própria chave de API ou um modelo local.** **O site o apresenta sem filtros, mas a documentação define o Pure Mode como Padrão por padrão, e os termos limitam o uso a adultos de 18 anos ou mais.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O LettuceAI é mesmo sem filtros?",
        "answer": "Os dados de página do site dizem «No filters», mas a documentação do Discovery descreve um Pure Mode com quatro níveis: Desligado, Baixo, Padrão (o padrão) e Estrito. O Padrão bloqueia NSFW e violência gráfica no que os personagens dizem e nos cartões do Discovery. Com o Pure Mode desligado, tudo é permitido. Os termos exigem ter pelo menos 18 anos.",
        "bullets": [
          "Gratuito sob a licença AGPL-3.0; sem conta e sem servidor do autor; os provedores de modelos cobram você diretamente.",
          "As versões para desktop executam modelos GGUF com llama.cpp integrado; o Android se conecta ao Ollama ou a um servidor da sua rede.",
          "Os termos exigem 18 anos ou mais e tornam você único responsável pelo conteúdo sexual, explícito ou violento que criar."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o LettuceAI?",
        "anchor": "what-is-lettuceai"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos",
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
        "label": "Leitura relacionada",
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
            "text": "O LettuceAI é um app de código aberto e gratuito de roleplay e chat com personagens, com memória de longo prazo, chats em grupo, lorebooks e companheiros."
          },
          {
            "type": "plain-terms",
            "text": "Ele guarda os chats no seu dispositivo e envia as mensagens direto ao provedor de modelos escolhido, ou executa um modelo local no desktop."
          }
        ],
        "items": [
          "Versão: estável 2.2.7 (desktop 13 de novembro de 2026, Android 12 de novembro de 2026); versões de desenvolvimento preliminares foram publicadas até 25 de dezembro de 2026.",
          "Licença e preço: AGPL-3.0, gratuito; o uso de provedores e da nuvem é cobrado por eles.",
          "Plataformas: Android (APK, fora da Play Store), Windows, macOS e Linux; variantes de GPU Vulkan, Metal e CUDA.",
          "Conteúdo: termos para 18 anos ou mais; o Pure Mode vem em Padrão; o Discovery importa cartões de terceiros do Character Tavern.",
          "Autor: LettuceAI; a política de privacidade traz um endereço Gmail e nenhum país."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site, no README, nos termos, na política de privacidade, na documentação do Discovery e na versão 2.2.7. A PromptQuorum não instalou, executou nem mediu o LettuceAI, então a qualidade da memória e das respostas não é avaliada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o LettuceAI",
        "content": "**Leia as regras de conteúdo e as declarações de privacidade antes de instalar, porque o nível de filtro e a opção de análises são ajustes que você controla.**",
        "items": [
          "O que o site não coloca em primeiro plano: a [documentação do Discovery](https://www.lettuceai.app/docs/discovery) diz que o Pure Mode vem em Padrão, que bloqueia NSFW e violência gráfica, e a [política de privacidade](https://www.lettuceai.app/privacy) menciona análises opcionais via Aptabase que podem ser desligadas nos ajustes.",
          "Limite conhecido: o [README](https://github.com/LettuceAI/app#readme) diz que as versões Android são arquivos APK no GitHub e que o app não está na Play Store; a versão 2.2.7 lista um APK universal de cerca de 380 MB.",
          "Cuidado: segundo os [termos](https://www.lettuceai.app/terms), é preciso ter 18 anos, o usuário é único responsável pelo conteúdo sexual, explícito ou violento que cria ou importa, e o autor não monitora o conteúdo local; os cartões do Discovery são de terceiros e não foram revisados.",
          "Alternativas: [Agnai](/pt/power-local-llm/agnai-review), [RisuAI](/pt/power-local-llm/risuai-review) e [SillyTavern](/pt/local-llms/sillytavern-review) são outras interfaces de roleplay.",
          "O que esta página acrescenta: os detalhes de filtro, privacidade e plataformas da documentação, dos termos e da política em um só lugar."
        ],
        "note": "Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o LettuceAI."
      },
      "overview": {
        "id": "what-is-lettuceai",
        "title": "O que é o LettuceAI?",
        "content": [
          "**O LettuceAI é um app de roleplay com IA e chat com personagens: você cria ou importa personagens, conversa a sós ou em grupo e mantém histórias longas com memória e lorebooks.** Segundo o [README](https://github.com/LettuceAI/app#readme), ele importa cartões de personagem do SillyTavern, funciona com OpenAI, Anthropic, Gemini, OpenRouter, DeepSeek e qualquer API compatível com OpenAI, e executa modelos GGUF com llama.cpp no desktop ou se conecta ao Ollama e ao LM Studio.",
          "Ele é publicado sob a licença AGPL-3.0 em [LettuceAI/app](https://github.com/LettuceAI/app) pelo projeto LettuceAI; o repositório foi criado em agosto de 2025. Segundo o site, a busca de memória usa o Eidos 2, um modelo no dispositivo, e o humor dos companheiros um modelo de emoções no dispositivo; são descrições do autor."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O LettuceAI é um download gratuito para Android, Windows, macOS e Linux no [site](https://lettuceai.app) ou nas [versões do GitHub](https://github.com/LettuceAI/app/releases/tag/desktop-release-2.2.7).**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Windows",
            "Como obter": "lettuceai-windows-x64-cpu-setup.exe (cerca de 30 MB); variantes Vulkan e CUDA (cerca de 34 e 131 MB) e arquivos MSI"
          },
          {
            "Opção": "macOS",
            "Como obter": ".dmg para Apple silicon ou Intel (cerca de 52 a 56 MB), com variante Metal"
          },
          {
            "Opção": "Linux",
            "Como obter": ".deb e .tar.gz para CPU, Vulkan ou CUDA"
          },
          {
            "Opção": "Android",
            "Como obter": "APK universal do lettuceai (cerca de 380 MB) no GitHub; fora da Play Store"
          },
          {
            "Opção": "Site",
            "Como obter": "[lettuceai.app](https://lettuceai.app)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/LettuceAI/app) (AGPL-3.0)"
          },
          {
            "Opção": "Termos e privacidade",
            "Como obter": "[Termos](https://www.lettuceai.app/terms) e [política de privacidade](https://www.lettuceai.app/privacy)"
          }
        ],
        "note": "Versão analisada: 2.2.7 (desktop publicado em 13 de novembro de 2026, Android em 12 de novembro de 2026). Versões de desenvolvimento preliminares mais novas apareceram no GitHub até 25 de dezembro de 2026, e a branch padrão foi atualizada nesse dia, a atualização mais recente do projeto na data da verificação. Segundo o README, o app usa Tauri 3 (alfa)."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": [
          "**Tudo abaixo vem do [README](https://github.com/LettuceAI/app#readme) ou da [documentação](https://www.lettuceai.app/docs/discovery); nada foi testado.**"
        ],
        "items": [
          "**Personagens e grupos.** Personas, chats individuais e chats em grupo com vários personagens.",
          "**Memória e lorebooks.** Memória de longo prazo, resumos de capítulos e lorebooks para que histórias longas se sustentem.",
          "**Companheiros.** O humor e a relação mudam com o tempo, segundo o README.",
          "**Modelos.** Sua própria chave de API para muitos provedores, llama.cpp integrado no desktop, ou Ollama e LM Studio.",
          "**Imagens e voz.** Geração de imagens, reconhecimento de fala e texto para fala.",
          "**Backups e sincronização.** Backups em arquivo e sincronização criptografada entre seus próprios dispositivos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a política de privacidade, chats, personagens e chaves ficam no seu dispositivo, e as mensagens vão direto do seu dispositivo ao provedor escolhido.** A política diz que pode estar incluído um serviço de análises opcional e não identificável (Aptabase), que pode ser desligado nos ajustes; o Character Tavern é usado no Discovery, o Hugging Face para baixar modelos e o GitHub para verificar atualizações. Provedores de nuvem recebem seus prompts sob seus próprios termos; com um modelo local nada precisa sair do dispositivo para gerar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do autor, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede. A política de privacidade e os termos não citam nenhum país e dão um endereço Gmail como contato."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Adultos que querem um app de roleplay gratuito** com memória de longo prazo e chats em grupo.",
          "**Usuários com sua própria chave de API ou um modelo local** que não querem conta nem servidor intermediário.",
          "**Usuários de Android** que se sentem à vontade para instalar um APK fora da Play Store."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Qualidade da memória e das respostas.** Os depoimentos do site são citações de usuários e não foram verificados.",
          "**Afirmações do autor.** O tamanho e o número de idiomas do Eidos 2 e os números do modelo de emoções são do autor.",
          "**Cartões de terceiros.** O Discovery lista cartões do Character Tavern; não foram revisados, e o conteúdo com o Pure Mode desligado não foi examinado.",
          "**Comportamento de rede.** As declarações de privacidade não foram testadas.",
          "**Verificação de idade.** Os termos fixam uma regra de 18 anos ou mais; as fontes não descrevem verificação de idade no app."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Agnai](/pt/power-local-llm/agnai-review)",
            "Plataformas": "Web",
            "Preço / licença": "Gratuito / AGPL-3.0",
            "Principal diferença": "Interface de roleplay com cartões de personagem"
          },
          {
            "App": "[RisuAI](/pt/power-local-llm/risuai-review)",
            "Plataformas": "Web, Windows, macOS, Linux",
            "Preço / licença": "Gratuito / GPL-3.0",
            "Principal diferença": "Interface de roleplay pensada para celular"
          },
          {
            "App": "[SillyTavern](/pt/local-llms/sillytavern-review)",
            "Plataformas": "Windows, macOS, Linux, web",
            "Preço / licença": "Gratuito / AGPL-3.0",
            "Principal diferença": "Roleplay e chat com personagens com lorebooks"
          }
        ],
        "note": "Confira plataformas, preço e licença atuais na página de cada projeto. Nenhum foi testado contra o LettuceAI."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O LettuceAI é gratuito?",
            "a": "Sim, o app é de código aberto sob a AGPL-3.0 e não tem plano pago. Os provedores de modelos que você conectar cobram a você pelos preços deles; modelos locais custam apenas o seu hardware."
          },
          {
            "q": "Dá para usar sem conta e sem internet?",
            "a": "Não há conta. No desktop, o llama.cpp integrado executa modelos GGUF sem chave e sem internet, segundo o README; o Android se conecta ao Ollama ou a um servidor da sua rede."
          },
          {
            "q": "Ele filtra conteúdo?",
            "a": "Segundo a documentação, o Pure Mode tem quatro níveis (Desligado, Baixo, Padrão, Estrito), com Padrão como o padrão, que bloqueia NSFW e violência gráfica. Os dados de página do site também dizem «No filters»; confira o ajuste você mesmo."
          },
          {
            "q": "Quem pode usar?",
            "a": "Segundo os termos, é preciso ter pelo menos 18 anos e capacidade legal, e segundo a política de privacidade o app não é voltado a menores de 18."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O LettuceAI é um app de roleplay jovem, gratuito e de código aberto, com memória, grupos e modelos locais ou com sua própria chave. O decisivo é a distância entre «No filters» no site e o Pure Mode Padrão por padrão, os termos de 18 anos ou mais que deixam a responsabilidade do conteúdo com você, as análises opcionais e uma versão Android que só existe como APK. A qualidade das respostas e da memória não foi testada aqui. Confira primeiro o Pure Mode e a opção de análises."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do LettuceAI](https://lettuceai.app)",
          "[README](https://github.com/LettuceAI/app#readme)",
          "[Política de privacidade](https://www.lettuceai.app/privacy)",
          "[Termos de uso](https://www.lettuceai.app/terms)",
          "[Documentação do Discovery](https://www.lettuceai.app/docs/discovery)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Agnai](/pt/power-local-llm/agnai-review) — uma interface de roleplay de código aberto.",
          "[RisuAI](/pt/power-local-llm/risuai-review) — uma interface de roleplay pensada para celular.",
          "[SillyTavern](/pt/local-llms/sillytavern-review) — roleplay e chat com personagens com lorebooks.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo de ferramentas de IA local."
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
    "theme": "Creative & Roleplay",
    "title": "LettuceAI：サイトは「フィルターなし」、実際はPure Mode標準",
    "seoTitle": "LettuceAI：サイトは「フィルターなし」、実際はPure Mode標準",
    "intro": "LettuceAIは、Android、Windows、macOS、Linux向けの、AGPL-3.0で無料のロールプレイ・キャラクターチャットアプリで、記憶、ロアブック、グループチャット、コンパニオンを備えています。[LettuceAIのサイト](https://lettuceai.app)はページデータで「No filters, no accounts, no data collection」と説明しています。[Discoveryのドキュメント](https://www.lettuceai.app/docs/discovery)は少し違い、Pure Modeの既定はStandardでNSFWと過激な暴力をブロックすると述べ、[プライバシーポリシー](https://www.lettuceai.app/privacy)は一部のビルドに任意の分析機能が含まれる場合があると述べています。このレビューは、サイト、README、利用規約、プライバシーポリシー、バージョン2.2.7を2026年12月25日に確認した内容に基づきます。PromptQuorumはLettuceAIをインストールしても試用してもいません。",
    "metaDescription": "LettuceAIレビュー：デスクトップとAndroid向けの無料AGPL-3.0ロールプレイアプリ。サイトは「フィルターなし」だがPure Modeは既定でオン。ローカルモデルか自分のAPIキー。",
    "twitterDescription": "LettuceAIレビュー：記憶とグループチャットを備えた無料のオープンソースのロールプレイアプリ。Pure Mode、コンテンツ規則、プライバシー、未確認点。",
    "audience": "LettuceAIが何で動くか、何が端末に残るか、コンテンツフィルターと18歳以上の規約がどう働くか、情報源で確認できない点を知りたいロールプレイ利用者。",
    "readTime": "4分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LettuceAI レビュー",
    "targetKeywords": [
      "lettuceai レビュー",
      "lettuceai ロールプレイ アプリ",
      "lettuceai pure mode",
      "lettuceai ローカル llm",
      "lettuceai android apk",
      "sillytavern 代替 lettuceai"
    ],
    "current_models_mentioned": [
      "llama.cpp",
      "GGUF",
      "Eidos 2",
      "Thymos"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Android phone",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LettuceAI（安定版2.2.7は2026年11月13日、開発ビルドは2026年12月25日まで）は、チャットを端末に保存し、自分のAPIキーまたはローカルモデルを使う、無料のオープンソースのAIロールプレイアプリです。** **サイトはフィルターなしとしていますが、ドキュメントではPure Modeの既定がStandardで、規約は18歳以上の成人に利用を限っています。**",
    "quickAnswerTop": {
      "ja": {
        "question": "LettuceAIは本当にフィルターなしですか？",
        "answer": "サイトのページデータには「No filters」とありますが、Discoveryのドキュメントでは、Pure Modeはオフ、低、標準（既定）、厳格の4段階です。標準では、キャラクターの発言とDiscoveryのカードでNSFWと過激な暴力をブロックします。Pure Modeをオフにするとすべてが許可されます。規約は18歳以上であることを求めています。",
        "bullets": [
          "AGPL-3.0で無料。アカウントも提供元のサーバーもなく、モデル提供元が直接課金します。",
          "デスクトップ版は内蔵のllama.cppでGGUFモデルを実行し、AndroidはOllamaなどネットワーク上のサーバーに接続します。",
          "規約は18歳以上を求め、作成する性的・露骨・暴力的な内容の責任は利用者にあるとしています。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "LettuceAIとは",
        "anchor": "what-is-lettuceai"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "確認できなかったこと",
        "anchor": "who-should-not-use"
      },
      {
        "label": "代替アプリ",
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
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LettuceAIは、長期記憶、グループチャット、ロアブック、コンパニオンを備えた、ロールプレイとキャラクターチャット向けの無料のオープンソースアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "チャットを端末に保存し、選んだモデル提供元へメッセージを直接送るか、デスクトップではローカルモデルを実行します。"
          }
        ],
        "items": [
          "バージョン：安定版2.2.7（デスクトップは2026年11月13日、Androidは2026年11月12日）。プレリリースの開発ビルドは2026年12月25日まで公開されました。",
          "ライセンスと価格：AGPL-3.0で無料。提供元やクラウドの利用料は各提供元が課金します。",
          "対応OS：Android（APK、Playストア外）、Windows、macOS、Linux。Vulkan、Metal、CUDAのGPU版があります。",
          "コンテンツ：規約は18歳以上。Pure Modeの既定はStandard。DiscoveryはCharacter Tavernの第三者カードを取り込みます。",
          "提供元：LettuceAI。プライバシーポリシーにはGmailの連絡先があり、国の記載はありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "サイト、README、利用規約、プライバシーポリシー、Discoveryのドキュメント、リリース2.2.7に基づきます。PromptQuorumはLettuceAIをインストール・実行・計測していないため、記憶や返信の品質は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "LettuceAIをインストールする前に",
        "content": "**フィルターの段階と分析の選択肢は自分で設定できるため、インストール前にコンテンツ規則とプライバシーの記載を読んでください。**",
        "items": [
          "サイトが前面に出していない点：[Discoveryのドキュメント](https://www.lettuceai.app/docs/discovery)によるとPure Modeの既定はStandardでNSFWと過激な暴力をブロックし、[プライバシーポリシー](https://www.lettuceai.app/privacy)は設定で無効にできるAptabaseによる任意の分析があり得ると述べています。",
          "既知の制限：[README](https://github.com/LettuceAI/app#readme)によると、AndroidビルドはGitHubのAPKファイルで、アプリはPlayストアにありません。2.2.7のリリースには約380 MBのユニバーサルAPKが載っています。",
          "注意点：[規約](https://www.lettuceai.app/terms)によると、利用者は18歳以上で、作成・取り込みする性的・露骨・暴力的な内容の責任は利用者のみにあり、提供元は端末内のコンテンツを監視しません。Discoveryのカードは第三者のもので確認していません。",
          "代替候補：[Agnai](/ja/power-local-llm/agnai-review)、[RisuAI](/ja/power-local-llm/risuai-review)、[SillyTavern](/ja/local-llms/sillytavern-review)も同じくロールプレイ向けのフロントエンドです。",
          "このページで分かること：ドキュメント、規約、ポリシーにあるフィルター、プライバシー、対応OSの情報を一か所にまとめています。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはLettuceAIをインストール・テストしていません。"
      },
      "overview": {
        "id": "what-is-lettuceai",
        "title": "LettuceAIとは",
        "content": [
          "**LettuceAIは、AIロールプレイとキャラクターチャットのアプリです。キャラクターを作成または取り込み、1対1やグループで会話し、記憶とロアブックで長い物語を続けられます。** [README](https://github.com/LettuceAI/app#readme)によると、SillyTavernのキャラクターカードを取り込み、OpenAI、Anthropic、Gemini、OpenRouter、DeepSeek、OpenAI互換APIと連携し、デスクトップではllama.cppでGGUFモデルを実行するか、OllamaやLM Studioに接続します。",
          "AGPL-3.0で[LettuceAI/app](https://github.com/LettuceAI/app)に公開されており、提供元はLettuceAIプロジェクトです。リポジトリは2025年8月に作成されました。サイトによると、記憶の検索には端末上のモデルEidos 2を、コンパニオンの気分には端末上の感情モデルを使います。これらは提供元の説明です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**LettuceAIはAndroid、Windows、macOS、Linux向けに[サイト](https://lettuceai.app)または[GitHubのリリース](https://github.com/LettuceAI/app/releases/tag/desktop-release-2.2.7)から無料でダウンロードできます。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Windows",
            "入手方法": "lettuceai-windows-x64-cpu-setup.exe（約30 MB）。VulkanとCUDA版（約34 MBと131 MB）、MSIファイルもあります"
          },
          {
            "項目": "macOS",
            "入手方法": "Apple silicon／Intel向け.dmg（約52〜56 MB）。Metal版もあります"
          },
          {
            "項目": "Linux",
            "入手方法": "CPU、Vulkan、CUDA向けの.debと.tar.gz"
          },
          {
            "項目": "Android",
            "入手方法": "GitHubのユニバーサルAPK（約380 MB）。Playストアにはありません"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[lettuceai.app](https://lettuceai.app)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/LettuceAI/app)（AGPL-3.0）"
          },
          {
            "項目": "規約とプライバシー",
            "入手方法": "[利用規約](https://www.lettuceai.app/terms)と[プライバシーポリシー](https://www.lettuceai.app/privacy)"
          }
        ],
        "note": "確認したバージョン：2.2.7（デスクトップは2026年11月13日、Androidは2026年11月12日に公開）。より新しいプレリリースの開発ビルドが2026年12月25日までGitHubに現れ、その日にデフォルトブランチも更新されており、これが確認時点で最新のアップストリーム更新です。READMEによると、アプリはTauri 3（アルファ）で作られています。"
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": [
          "**以下はすべて[README](https://github.com/LettuceAI/app#readme)または[ドキュメント](https://www.lettuceai.app/docs/discovery)の記載で、いずれも試していません。**"
        ],
        "items": [
          "**キャラクターとグループ。** ペルソナ、1対1のチャット、複数キャラクターのグループチャット。",
          "**記憶とロアブック。** 長期記憶、章ごとの要約、ロアブックで長い物語が破綻しにくくなります。",
          "**コンパニオン。** READMEによると、気分や関係が時間とともに変化します。",
          "**モデル。** 多くの提供元に自分のAPIキーを使うか、デスクトップの内蔵llama.cpp、またはOllamaとLM Studio。",
          "**画像と音声。** 画像生成、音声認識、音声読み上げ。",
          "**バックアップと同期。** ファイルへのバックアップと、自分の端末間の暗号化同期。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**プライバシーポリシーによると、チャット、キャラクター、キーは端末に残り、メッセージは端末から選んだ提供元へ直接送られます。** ポリシーは、個人を特定しない任意の分析サービス（Aptabase）が含まれる場合があり、設定で無効にできると述べています。DiscoveryにはCharacter Tavern、モデルのダウンロードにはHugging Face、更新確認にはGitHubを使います。クラウド提供元はプロンプトを各社の規約のもとで受け取り、ローカルモデルなら生成のために端末の外へ出る必要はありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは提供元の説明であり、監査の結果ではありません。PromptQuorumはネットワーク通信を調べていません。プライバシーポリシーと規約には国の記載がなく、連絡先はGmailのアドレスです。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**無料のロールプレイアプリを探す成人**で、長期記憶とグループチャットを使いたい方。",
          "**自分のAPIキーやローカルモデルを使う人**で、アカウントも中間サーバーも不要な方。",
          "**AndroidユーザーでPlayストア外のAPKを入れられる方。**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**記憶と返信の品質。** サイトの利用者の声は引用であり、確認していません。",
          "**提供元の主張。** Eidos 2のサイズや対応言語数、感情モデルの数値は提供元のものです。",
          "**第三者のカード。** DiscoveryはCharacter Tavernのカードを一覧にします。確認しておらず、Pure Modeをオフにした場合の内容も調べていません。",
          "**ネットワークの挙動。** プライバシーに関する説明は検証していません。",
          "**年齢確認。** 規約は18歳以上と定めていますが、情報源はアプリ内の年齢確認を説明していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "代替アプリ",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Agnai](/ja/power-local-llm/agnai-review)",
            "対応OS": "Web",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "キャラクターカード対応のロールプレイ用フロントエンド"
          },
          {
            "アプリ": "[RisuAI](/ja/power-local-llm/risuai-review)",
            "対応OS": "Web、Windows、macOS、Linux",
            "価格／ライセンス": "無料／GPL-3.0",
            "主な違い": "モバイル向けのロールプレイ用フロントエンド"
          },
          {
            "アプリ": "[SillyTavern](/ja/local-llms/sillytavern-review)",
            "対応OS": "Windows、macOS、Linux、Web",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "ロアブック付きのロールプレイとキャラクターチャット"
          }
        ],
        "note": "最新の対応OS、価格、ライセンスは各プロジェクトの公式ページで確認してください。いずれもLettuceAIとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "LettuceAIは無料ですか？",
            "a": "はい。アプリはAGPL-3.0のオープンソースで、有料プランはありません。接続するモデル提供元は各社の料金で課金し、ローカルモデルは自分のハードウェア以外の費用がかかりません。"
          },
          {
            "q": "アカウントやインターネットなしで使えますか？",
            "a": "アカウントはありません。READMEによると、デスクトップでは内蔵のllama.cppがキーもインターネットもなしでGGUFモデルを実行し、AndroidはOllamaなどネットワーク上のサーバーに接続します。"
          },
          {
            "q": "コンテンツをフィルターしますか？",
            "a": "ドキュメントによると、Pure Modeはオフ、低、標準、厳格の4段階で、既定の標準はNSFWと過激な暴力をブロックします。サイトのページデータには「No filters」ともあるため、設定は自分で確認してください。"
          },
          {
            "q": "誰が使えますか？",
            "a": "規約によると、利用者は18歳以上で契約能力が必要で、プライバシーポリシーによるとアプリは18歳未満の子どもを対象としていません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "LettuceAIは、記憶、グループ、ローカルまたは自分のキーのモデルを備えた、新しい無料のオープンソースのロールプレイアプリです。判断の要点は、サイトの「No filters」とPure Mode標準の既定とのずれ、コンテンツの責任を利用者に委ねる18歳以上の規約、任意の分析、APKでしか提供されないAndroid版です。返信や記憶の品質はここでは検証していません。まずPure Modeと分析の設定を確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[LettuceAIのサイト](https://lettuceai.app)",
          "[README](https://github.com/LettuceAI/app#readme)",
          "[プライバシーポリシー](https://www.lettuceai.app/privacy)",
          "[利用規約](https://www.lettuceai.app/terms)",
          "[Discoveryのドキュメント](https://www.lettuceai.app/docs/discovery)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Agnai](/ja/power-local-llm/agnai-review) — オープンソースのロールプレイ用フロントエンド。",
          "[RisuAI](/ja/power-local-llm/risuai-review) — モバイル向けのロールプレイ用フロントエンド。",
          "[SillyTavern](/ja/local-llms/sillytavern-review) — ロアブック付きのロールプレイとキャラクターチャット。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールのカタログです。"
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
    "theme": "Creative & Roleplay",
    "title": "LettuceAI：网站称无过滤，纯净模式默认开启",
    "seoTitle": "LettuceAI：网站称无过滤，纯净模式默认开启",
    "intro": "LettuceAI 是一款免费、AGPL-3.0 许可的角色扮演和角色聊天应用，支持 Android、Windows、macOS 和 Linux，带记忆、设定集、群聊和陪伴角色。[LettuceAI 网站](https://lettuceai.app)在页面数据中称其“No filters, no accounts, no data collection”。[Discovery 文档](https://www.lettuceai.app/docs/discovery)的说法略有不同：纯净模式（Pure Mode）默认是“标准”，会屏蔽 NSFW 和血腥暴力，[隐私政策](https://www.lettuceai.app/privacy)则称部分版本可能包含可选的统计分析。本评测依据网站、README、使用条款、隐私政策和 2.2.7 版本，查阅日期为 2026年12月25日；PromptQuorum 未安装或测试过 LettuceAI。",
    "metaDescription": "LettuceAI 评测：免费 AGPL-3.0 的桌面与 Android AI 角色扮演应用。网站称无过滤，但纯净模式默认开启。可用本地模型或自备 API 密钥。",
    "twitterDescription": "LettuceAI 评测：带记忆和群聊的免费开源角色扮演应用。纯净模式、内容规则、隐私、硬件和未证实之处。",
    "audience": "想了解 LettuceAI 在什么上运行、哪些数据留在设备上、内容过滤和 18 岁以上条款如何运作，以及哪些说法尚无法证实的角色扮演用户。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LettuceAI 评测",
    "targetKeywords": [
      "lettuceai 评测",
      "lettuceai 角色扮演 应用",
      "lettuceai pure mode",
      "lettuceai 本地 llm",
      "lettuceai android apk",
      "sillytavern 替代 lettuceai"
    ],
    "current_models_mentioned": [
      "llama.cpp",
      "GGUF",
      "Eidos 2",
      "Thymos"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Android phone",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LettuceAI（稳定版 2.2.7，2026年11月13日发布，开发版构建到 2026年12月25日）是一款免费开源的 AI 角色扮演应用，聊天保存在你的设备上，使用你自己的 API 密钥或本地模型。** **网站称其无过滤，但文档中纯净模式默认是“标准”，条款也把使用限定为 18 岁及以上的成年人。**",
    "quickAnswerTop": {
      "zh": {
        "question": "LettuceAI 真的没有过滤吗？",
        "answer": "网站的页面数据写着“No filters”，但 Discovery 文档描述的纯净模式有四档：关闭、低、标准（默认）和严格。标准档会在角色发言和 Discovery 卡片中屏蔽 NSFW 与血腥暴力。纯净模式设为关闭则允许一切内容。条款要求用户年满 18 岁。",
        "bullets": [
          "AGPL-3.0 许可，免费；无账户、无开发方服务器，模型提供方直接向你收费。",
          "桌面版用内置 llama.cpp 运行 GGUF 模型；Android 连接 Ollama 或网络中的其他服务器。",
          "条款要求年满 18 岁，并由你自行负责所创建的性、露骨或暴力内容。"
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
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 LettuceAI？",
        "anchor": "what-is-lettuceai"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "我们无法核实的内容",
        "anchor": "who-should-not-use"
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LettuceAI 是一款免费开源的角色扮演和角色聊天应用，带长期记忆、群聊、设定集和陪伴角色。"
          },
          {
            "type": "plain-terms",
            "text": "它把聊天保存在你的设备上，把消息直接发给你选择的模型提供方，或在桌面上运行本地模型。"
          }
        ],
        "items": [
          "版本：稳定版 2.2.7（桌面版 2026年11月13日，Android 版 2026年11月12日）；预发布的开发版构建发布到 2026年12月25日。",
          "许可与价格：AGPL-3.0，免费；提供方和云端用量由各提供方收费。",
          "平台：Android（APK，不在 Play 商店）、Windows、macOS 和 Linux；有 Vulkan、Metal、CUDA 的 GPU 版本。",
          "内容：条款要求 18 岁及以上；纯净模式默认“标准”；Discovery 从 Character Tavern 导入第三方卡片。",
          "开发方：LettuceAI；隐私政策给出 Gmail 联系方式，未写明国家。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据网站、README、使用条款、隐私政策、Discovery 文档和 2.2.7 版本。PromptQuorum 未安装、运行或测量过 LettuceAI，因此未评估记忆和回复质量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 LettuceAI 之前",
        "content": "**安装前请先阅读内容规则和隐私说明，因为过滤级别和统计分析选项都由你自己设置。**",
        "items": [
          "网站没有突出的一点：据 [Discovery 文档](https://www.lettuceai.app/docs/discovery)，纯净模式默认是“标准”，会屏蔽 NSFW 和血腥暴力；[隐私政策](https://www.lettuceai.app/privacy)称可能包含通过 Aptabase 的可选统计分析，可在设置中关闭。",
          "已知限制：据 [README](https://github.com/LettuceAI/app#readme)，Android 版是 GitHub 上的 APK 文件，应用不在 Play 商店；2.2.7 发布页列出约 380 MB 的通用 APK。",
          "注意：据[条款](https://www.lettuceai.app/terms)，用户须年满 18 岁，对自己创建或导入的性、露骨或暴力内容负全责，开发方不监控本地内容；Discovery 的卡片来自第三方，未经审查。",
          "替代方案：[Agnai](/zh/power-local-llm/agnai-review)、[RisuAI](/zh/power-local-llm/risuai-review) 和 [SillyTavern](/zh/local-llms/sillytavern-review) 是其他角色扮演前端。",
          "本页补充：把文档、条款和政策中的过滤、隐私和平台信息汇总在一处。"
        ],
        "note": "查阅日期：2026年12月25日；PromptQuorum 未安装或测试 LettuceAI。"
      },
      "overview": {
        "id": "what-is-lettuceai",
        "title": "什么是 LettuceAI？",
        "content": [
          "**LettuceAI 是用于 AI 角色扮演和角色聊天的应用：创建或导入角色，单聊或群聊，并借助记忆和设定集把长故事讲下去。** 据 [README](https://github.com/LettuceAI/app#readme)，它能导入 SillyTavern 角色卡，可配合 OpenAI、Anthropic、Gemini、OpenRouter、DeepSeek 及任何兼容 OpenAI 的 API，在桌面上用 llama.cpp 运行 GGUF 模型，或连接 Ollama 和 LM Studio。",
          "它以 AGPL-3.0 发布在 [LettuceAI/app](https://github.com/LettuceAI/app)，开发方是 LettuceAI 项目；仓库创建于 2025年8月。据网站，记忆检索使用设备端模型 Eidos 2，陪伴角色的情绪使用设备端情绪模型；这些是开发方的描述。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**LettuceAI 可从[网站](https://lettuceai.app)或 [GitHub 发布页](https://github.com/LettuceAI/app/releases/tag/desktop-release-2.2.7)免费下载 Android、Windows、macOS 和 Linux 版。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Windows",
            "获取方式": "lettuceai-windows-x64-cpu-setup.exe（约 30 MB）；另有 Vulkan 和 CUDA 版（约 34 MB 和 131 MB）及 MSI 文件"
          },
          {
            "项目": "macOS",
            "获取方式": "Apple 芯片或 Intel 的 .dmg（约 52 至 56 MB），另有 Metal 版"
          },
          {
            "项目": "Linux",
            "获取方式": "CPU、Vulkan 或 CUDA 的 .deb 和 .tar.gz"
          },
          {
            "项目": "Android",
            "获取方式": "GitHub 上的通用 APK（约 380 MB）；不在 Play 商店"
          },
          {
            "项目": "网站",
            "获取方式": "[lettuceai.app](https://lettuceai.app)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/LettuceAI/app)（AGPL-3.0）"
          },
          {
            "项目": "条款与隐私",
            "获取方式": "[使用条款](https://www.lettuceai.app/terms)和[隐私政策](https://www.lettuceai.app/privacy)"
          }
        ],
        "note": "评测版本：2.2.7（桌面版 2026年11月13日、Android 版 2026年11月12日发布）。更新的预发布开发版构建到 2026年12月25日仍出现在 GitHub 上，且默认分支当天也有更新，这是检查时的最新上游更新。据 README，应用基于 Tauri 3（alpha）构建。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": [
          "**以下内容均来自 [README](https://github.com/LettuceAI/app#readme) 或[文档](https://www.lettuceai.app/docs/discovery)，均未经测试。**"
        ],
        "items": [
          "**角色与群聊。** 人设、单聊，以及多个角色的群聊。",
          "**记忆与设定集。** 长期记忆、章节摘要和设定集，让长故事前后连贯。",
          "**陪伴角色。** 据 README，情绪和关系会随时间变化。",
          "**模型。** 多家提供方使用你自己的 API 密钥，桌面内置 llama.cpp，或使用 Ollama 和 LM Studio。",
          "**图像与语音。** 图像生成、语音识别和文字转语音。",
          "**备份与同步。** 备份到文件，并在你自己的设备间加密同步。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据隐私政策，聊天、角色和密钥保存在你的设备上，消息直接从你的设备发给你选择的提供方。** 政策称可能包含可选且不识别个人的统计分析服务（Aptabase），可在设置中关闭；Discovery 使用 Character Tavern，下载模型使用 Hugging Face，检查更新使用 GitHub。云端提供方按其自己的条款接收你的提示词；使用本地模型时，生成内容无需离开设备。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "这些是开发方的说明，不是审计结果。PromptQuorum 未检查网络流量。隐私政策和条款未写明国家，联系方式是 Gmail 地址。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**想要免费角色扮演应用的成年人**，需要长期记忆和群聊。",
          "**使用自己的 API 密钥或本地模型的用户**，不想要账户和中间服务器。",
          "**能在 Play 商店之外安装 APK 的 Android 用户。**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**记忆和回复质量。** 网站上的用户评价是引述，未经核实。",
          "**开发方的说法。** Eidos 2 的大小和语言数量以及情绪模型的数字均来自开发方。",
          "**第三方卡片。** Discovery 列出 Character Tavern 的卡片；未经审查，纯净模式关闭时的内容也未检查。",
          "**网络行为。** 隐私方面的说明未经测试。",
          "**年龄核验。** 条款规定 18 岁及以上；来源没有描述应用内的年龄核验。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Agnai](/zh/power-local-llm/agnai-review)",
            "平台": "Web",
            "价格／许可证": "免费／AGPL-3.0",
            "主要区别": "支持角色卡的角色扮演前端"
          },
          {
            "应用": "[RisuAI](/zh/power-local-llm/risuai-review)",
            "平台": "Web、Windows、macOS、Linux",
            "价格／许可证": "免费／GPL-3.0",
            "主要区别": "适合移动端的角色扮演前端"
          },
          {
            "应用": "[SillyTavern](/zh/local-llms/sillytavern-review)",
            "平台": "Windows、macOS、Linux、Web",
            "价格／许可证": "免费／AGPL-3.0",
            "主要区别": "带设定集的角色扮演和角色聊天"
          }
        ],
        "note": "请在各项目官网核对最新的平台、价格和许可证。以上均未与 LettuceAI 对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "LettuceAI 免费吗？",
            "a": "是的，应用是 AGPL-3.0 的开源软件，没有付费档。你连接的模型提供方按其价格向你收费；本地模型只占用你的硬件。"
          },
          {
            "q": "能在没有账户和网络时使用吗？",
            "a": "没有账户。据 README，桌面版内置的 llama.cpp 无需密钥和网络即可运行 GGUF 模型；Android 连接 Ollama 或网络中的其他服务器。"
          },
          {
            "q": "它会过滤内容吗？",
            "a": "据文档，纯净模式有四档（关闭、低、标准、严格），默认的标准档会屏蔽 NSFW 和血腥暴力。网站的页面数据同时写着“No filters”，请自行核对设置。"
          },
          {
            "q": "谁可以使用？",
            "a": "据条款，用户须至少年满 18 岁并具备订立条款的法律能力；据隐私政策，应用不面向 18 岁以下儿童。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "LettuceAI 是一款年轻、免费、开源的角色扮演应用，带记忆、群聊以及本地模型或自备密钥。关键点在于：网站的“No filters”与默认的标准纯净模式之间的差异、把内容责任留给用户的 18 岁及以上条款、可选的统计分析，以及只以 APK 提供的 Android 版本。本文未测试回复和记忆质量。请先检查纯净模式和统计分析选项。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[LettuceAI 网站](https://lettuceai.app)",
          "[README](https://github.com/LettuceAI/app#readme)",
          "[隐私政策](https://www.lettuceai.app/privacy)",
          "[使用条款](https://www.lettuceai.app/terms)",
          "[Discovery 文档](https://www.lettuceai.app/docs/discovery)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Agnai](/zh/power-local-llm/agnai-review) — 开源的角色扮演前端。",
          "[RisuAI](/zh/power-local-llm/risuai-review) — 适合移动端的角色扮演前端。",
          "[SillyTavern](/zh/local-llms/sillytavern-review) — 带设定集的角色扮演和角色聊天。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具汇总。"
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
    "theme": "Creative & Roleplay",
    "title": "LettuceAI: الموقع يقول بلا فلاتر والوضع النقي مفعّل",
    "seoTitle": "LettuceAI: الموقع يقول بلا فلاتر والوضع النقي مفعّل",
    "intro": "LettuceAI تطبيق مجاني بترخيص AGPL-3.0 للعب الأدوار والدردشة مع الشخصيات على Android وWindows وmacOS وLinux، مع ذاكرة وكتب معرفة (lorebooks) ومحادثات جماعية ورفقاء. يصفه [موقع LettuceAI](https://lettuceai.app) في بيانات صفحته بعبارة «No filters, no accounts, no data collection». أما [وثائق Discovery](https://www.lettuceai.app/docs/discovery) فتقول أمرًا مختلفًا قليلًا: الوضع النقي (Pure Mode) افتراضيًا على «قياسي» الذي يحجب المحتوى الجنسي والعنف الصريح، وتذكر [سياسة الخصوصية](https://www.lettuceai.app/privacy) أن بعض النسخ قد تتضمن تحليلات اختيارية. تستند هذه المراجعة إلى الموقع وREADME والشروط وسياسة الخصوصية والإصدار 2.2.7 كما اطُّلع عليها في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت LettuceAI أو اختباره.",
    "metaDescription": "مراجعة LettuceAI: تطبيق لعب أدوار مجاني بترخيص AGPL-3.0. الموقع يقول بلا فلاتر لكن الوضع النقي مفعّل افتراضيًا. نماذج محلية أو مفتاح API الخاص بك.",
    "twitterDescription": "مراجعة LettuceAI: تطبيق لعب أدوار مجاني ومفتوح المصدر بذاكرة ومحادثات جماعية. الوضع النقي وقواعد المحتوى والخصوصية والعتاد والنقاط المفتوحة.",
    "audience": "مستخدمو لعب الأدوار الذين يريدون معرفة ما يعمل عليه LettuceAI، وما الذي يبقى على الجهاز، وكيف يعمل مرشّح المحتوى وشروط 18 سنة فأكثر، وما تتركه المصادر دون تأكيد.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة LettuceAI",
    "targetKeywords": [
      "مراجعة lettuceai",
      "lettuceai تطبيق لعب أدوار",
      "lettuceai pure mode",
      "lettuceai نموذج محلي",
      "lettuceai android apk",
      "بديل sillytavern lettuceai"
    ],
    "current_models_mentioned": [
      "llama.cpp",
      "GGUF",
      "Eidos 2",
      "Thymos"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Android phone",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LettuceAI (الإصدار المستقر 2.2.7 في 13 نوفمبر 2026، ونسخ التطوير حتى 25 ديسمبر 2026) تطبيق مجاني ومفتوح المصدر للعب الأدوار بالذكاء الاصطناعي يحفظ المحادثات على جهازك ويستخدم مفتاح API الخاص بك أو نموذجًا محليًا.** **يصفه الموقع بأنه بلا فلاتر، لكن الوثائق تضبط الوضع النقي على «قياسي» افتراضيًا، وتقصر الشروط الاستخدام على البالغين من 18 سنة فأكثر.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل LettuceAI بلا فلاتر فعلًا؟",
        "answer": "تقول بيانات صفحة الموقع «No filters»، لكن وثائق Discovery تصف وضعًا نقيًا بأربعة مستويات: إيقاف ومنخفض وقياسي (الافتراضي) وصارم. يحجب القياسي المحتوى الجنسي والعنف الصريح فيما تقوله الشخصيات وفي بطاقات Discovery. وإيقاف الوضع النقي يسمح بكل المحتوى. وتشترط الشروط أن يكون عمر المستخدم 18 سنة على الأقل.",
        "bullets": [
          "مجاني بترخيص AGPL-3.0؛ بلا حساب وبلا خادم لدى المطوّر، وتحاسبك مزوّدات النماذج مباشرة.",
          "نسخ سطح المكتب تشغّل نماذج GGUF عبر llama.cpp المدمج؛ ويتصل أندرويد بـ Ollama أو بخادم على شبكتك.",
          "تشترط الشروط 18 سنة فأكثر وتجعلك المسؤول وحدك عن المحتوى الجنسي أو الصريح أو العنيف الذي تنشئه."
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
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو LettuceAI؟",
        "anchor": "what-is-lettuceai"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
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
        "label": "قراءة ذات صلة",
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
            "text": "LettuceAI تطبيق مجاني ومفتوح المصدر للعب الأدوار والدردشة مع الشخصيات، بذاكرة طويلة المدى ومحادثات جماعية وكتب معرفة ورفقاء."
          },
          {
            "type": "plain-terms",
            "text": "يحفظ المحادثات على جهازك ويرسل الرسائل مباشرة إلى مزوّد النموذج الذي تختاره، أو يشغّل نموذجًا محليًا على سطح المكتب."
          }
        ],
        "items": [
          "الإصدار: مستقر 2.2.7 (سطح المكتب 13 نوفمبر 2026، أندرويد 12 نوفمبر 2026)؛ ونُشرت نسخ تطوير تجريبية حتى 25 ديسمبر 2026.",
          "الترخيص والسعر: AGPL-3.0 ومجاني؛ وتحاسب المزوّدات على استخدام المزوّدات والسحابة.",
          "المنصات: أندرويد (ملف APK خارج متجر Play) وويندوز وماك ولينكس؛ مع نسخ GPU لـ Vulkan وMetal وCUDA.",
          "المحتوى: الشروط 18 سنة فأكثر؛ الوضع النقي افتراضيًا قياسي؛ ويستورد Discovery بطاقات طرف ثالث من Character Tavern.",
          "المطوّر: LettuceAI؛ وتذكر سياسة الخصوصية عنوان Gmail ولا تذكر بلدًا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى الموقع وREADME والشروط وسياسة الخصوصية ووثائق Discovery والإصدار 2.2.7. لم تثبّت PromptQuorum تطبيق LettuceAI ولم تشغّله ولم تقِسه، لذا لم تُقيَّم جودة الذاكرة ولا الردود."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت LettuceAI",
        "content": "**اقرأ قواعد المحتوى وتصريحات الخصوصية قبل التثبيت، فمستوى الفلتر وخيار التحليلات إعدادان تتحكم بهما.**",
        "items": [
          "ما لا يبرزه الموقع: تقول [وثائق Discovery](https://www.lettuceai.app/docs/discovery) إن الوضع النقي افتراضيًا قياسي ويحجب المحتوى الجنسي والعنف الصريح، وتذكر [سياسة الخصوصية](https://www.lettuceai.app/privacy) تحليلات اختيارية عبر Aptabase يمكن إيقافها من الإعدادات.",
          "قيد معروف: يقول [README](https://github.com/LettuceAI/app#readme) إن نسخ أندرويد ملفات APK على GitHub وإن التطبيق ليس في متجر Play؛ ويسرد الإصدار 2.2.7 ملف APK شاملًا بنحو 380 ميغابايت.",
          "احذر: بحسب [الشروط](https://www.lettuceai.app/terms) يجب أن يكون المستخدم في الثامنة عشرة على الأقل، وهو المسؤول وحده عن المحتوى الجنسي أو الصريح أو العنيف الذي ينشئه أو يستورده، ولا يراقب المطوّر المحتوى المحلي؛ وبطاقات Discovery من أطراف ثالثة ولم تُراجَع.",
          "البدائل: [Agnai](/ar/power-local-llm/agnai-review) و[RisuAI](/ar/power-local-llm/risuai-review) و[SillyTavern](/ar/local-llms/sillytavern-review) واجهات أخرى للعب الأدوار.",
          "ما تضيفه هذه الصفحة: تفاصيل الفلتر والخصوصية والمنصات من الوثائق والشروط والسياسة في مكان واحد."
        ],
        "note": "اطّلعنا عليها في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت LettuceAI أو اختباره."
      },
      "overview": {
        "id": "what-is-lettuceai",
        "title": "ما هو LettuceAI؟",
        "content": [
          "**LettuceAI تطبيق للعب الأدوار والدردشة مع الشخصيات بالذكاء الاصطناعي: تنشئ شخصيات أو تستوردها، وتدردش فرديًا أو جماعيًا، وتواصل قصصًا طويلة بالذاكرة وكتب المعرفة.** بحسب [README](https://github.com/LettuceAI/app#readme) يستورد بطاقات شخصيات SillyTavern، ويعمل مع OpenAI وAnthropic وGemini وOpenRouter وDeepSeek وأي واجهة متوافقة مع OpenAI، ويشغّل نماذج GGUF عبر llama.cpp على سطح المكتب أو يتصل بـ Ollama وLM Studio.",
          "يُنشر بترخيص AGPL-3.0 في [LettuceAI/app](https://github.com/LettuceAI/app) من مشروع LettuceAI؛ وأُنشئ المستودع في أغسطس 2025. بحسب الموقع يستخدم بحث الذاكرة نموذج Eidos 2 على الجهاز، ويستخدم مزاج الرفقاء نموذج مشاعر على الجهاز؛ وهذه أوصاف من المطوّر."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يمكن تنزيل LettuceAI مجانًا لأندرويد وويندوز وماك ولينكس من [الموقع](https://lettuceai.app) أو [إصدارات GitHub](https://github.com/LettuceAI/app/releases/tag/desktop-release-2.2.7).**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "ويندوز",
            "طريقة الحصول عليه": "lettuceai-windows-x64-cpu-setup.exe (نحو 30 ميغابايت)؛ ونسخ Vulkan وCUDA (نحو 34 و131 ميغابايت) وملفات MSI"
          },
          {
            "الخيار": "ماك",
            "طريقة الحصول عليه": "ملف dmg لـ Apple silicon أو Intel (نحو 52 إلى 56 ميغابايت) مع نسخة Metal"
          },
          {
            "الخيار": "لينكس",
            "طريقة الحصول عليه": "ملفا deb وtar.gz للمعالج أو Vulkan أو CUDA"
          },
          {
            "الخيار": "أندرويد",
            "طريقة الحصول عليه": "ملف APK شامل (نحو 380 ميغابايت) من GitHub؛ وليس في متجر Play"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[lettuceai.app](https://lettuceai.app)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub](https://github.com/LettuceAI/app) (AGPL-3.0)"
          },
          {
            "الخيار": "الشروط والخصوصية",
            "طريقة الحصول عليه": "[الشروط](https://www.lettuceai.app/terms) و[سياسة الخصوصية](https://www.lettuceai.app/privacy)"
          }
        ],
        "note": "الإصدار المراجَع: 2.2.7 (نُشر سطح المكتب في 13 نوفمبر 2026 وأندرويد في 12 نوفمبر 2026). ظهرت نسخ تطوير تجريبية أحدث على GitHub حتى 25 ديسمبر 2026، وحُدّث الفرع الافتراضي في ذلك اليوم، وهو آخر تحديث للمشروع وقت الفحص. بحسب README يُبنى التطبيق على Tauri 3 (ألفا)."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": [
          "**كل ما يلي مأخوذ من [README](https://github.com/LettuceAI/app#readme) أو [الوثائق](https://www.lettuceai.app/docs/discovery) ولم يُختبر منه شيء.**"
        ],
        "items": [
          "**الشخصيات والمجموعات.** شخصيات المستخدم، ومحادثات فردية، ومحادثات جماعية بعدة شخصيات.",
          "**الذاكرة وكتب المعرفة.** ذاكرة طويلة المدى وملخصات فصول وكتب معرفة لتتماسك القصص الطويلة.",
          "**الرفقاء.** يتغير المزاج والعلاقة مع الوقت بحسب README.",
          "**النماذج.** مفتاح API الخاص بك لعدة مزوّدات، وllama.cpp مدمج على سطح المكتب، أو Ollama وLM Studio.",
          "**الصور والصوت.** توليد الصور والتعرف على الكلام وتحويل النص إلى كلام.",
          "**النسخ الاحتياطي والمزامنة.** نسخ احتياطي إلى ملف ومزامنة مشفّرة بين أجهزتك."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب سياسة الخصوصية تبقى المحادثات والشخصيات والمفاتيح على جهازك، وتنتقل الرسائل مباشرة من جهازك إلى المزوّد الذي اخترته.** تقول السياسة إنه قد تُدرَج خدمة تحليلات اختيارية لا تحدّد الهوية (Aptabase) ويمكن إيقافها من الإعدادات؛ ويُستخدم Character Tavern لـ Discovery وHugging Face لتنزيل النماذج وGitHub للتحقق من التحديثات. وتتلقى المزوّدات السحابية مطالباتك وفق شروطها الخاصة؛ ومع نموذج محلي لا يلزم أن يغادر شيء الجهاز للتوليد."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات من المطوّر وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة. لا تذكر سياسة الخصوصية ولا الشروط أي بلد وتعطيان عنوان Gmail للتواصل."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**البالغون الذين يريدون تطبيق لعب أدوار مجانيًا** بذاكرة طويلة المدى ومحادثات جماعية.",
          "**من يملكون مفتاح API أو نموذجًا محليًا** ولا يريدون حسابًا ولا خادمًا وسيطًا.",
          "**مستخدمو أندرويد** المرتاحون لتثبيت ملف APK من خارج متجر Play."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**جودة الذاكرة والردود.** شهادات المستخدمين على الموقع اقتباسات ولم تُراجع.",
          "**ادعاءات المطوّر.** حجم Eidos 2 وعدد لغاته وأرقام نموذج المشاعر من المطوّر.",
          "**بطاقات الأطراف الثالثة.** يسرد Discovery بطاقات Character Tavern؛ ولم تُراجَع، ولم يُفحص المحتوى عند إيقاف الوضع النقي.",
          "**سلوك الشبكة.** لم تُختبر تصريحات الخصوصية.",
          "**التحقق من العمر.** تنص الشروط على 18 سنة فأكثر؛ ولا تصف المصادر أي تحقق من العمر داخل التطبيق."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "البدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "أبرز فرق"
        ],
        "rows": [
          {
            "التطبيق": "[Agnai](/ar/power-local-llm/agnai-review)",
            "المنصات": "ويب",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "أبرز فرق": "واجهة لعب أدوار مع بطاقات شخصيات"
          },
          {
            "التطبيق": "[RisuAI](/ar/power-local-llm/risuai-review)",
            "المنصات": "ويب، ويندوز، ماك، لينكس",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "أبرز فرق": "واجهة لعب أدوار ملائمة للجوال"
          },
          {
            "التطبيق": "[SillyTavern](/ar/local-llms/sillytavern-review)",
            "المنصات": "ويندوز، ماك، لينكس، ويب",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "أبرز فرق": "لعب أدوار ودردشة مع شخصيات وكتب معرفة"
          }
        ],
        "note": "راجع المنصات والسعر والترخيص الحالية في صفحة كل مشروع. لم يُختبر أي منها مقابل LettuceAI."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل LettuceAI مجاني؟",
            "a": "نعم، التطبيق مفتوح المصدر بترخيص AGPL-3.0 وليس له خطة مدفوعة. وتحاسبك مزوّدات النماذج التي تربطها بأسعارها؛ أما النماذج المحلية فلا تكلّف سوى عتادك."
          },
          {
            "q": "هل يعمل دون حساب ودون إنترنت؟",
            "a": "لا يوجد حساب. بحسب README يشغّل llama.cpp المدمج على سطح المكتب نماذج GGUF دون مفتاح ودون إنترنت؛ ويتصل أندرويد بـ Ollama أو بخادم على شبكتك."
          },
          {
            "q": "هل يفلتر المحتوى؟",
            "a": "بحسب الوثائق للوضع النقي أربعة مستويات (إيقاف، منخفض، قياسي، صارم) والقياسي هو الافتراضي ويحجب المحتوى الجنسي والعنف الصريح. وتقول بيانات صفحة الموقع أيضًا «No filters»؛ فتحقق من الإعداد بنفسك."
          },
          {
            "q": "من يحق له استخدامه؟",
            "a": "بحسب الشروط يجب أن يكون المستخدم في الثامنة عشرة على الأقل وذا أهلية قانونية، وبحسب سياسة الخصوصية لا يستهدف التطبيق من هم دون 18 سنة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "LettuceAI تطبيق لعب أدوار حديث ومجاني ومفتوح المصدر بذاكرة ومجموعات ونماذج محلية أو بمفتاحك. والنقاط الحاسمة هي الفجوة بين «No filters» على الموقع والوضع النقي القياسي الافتراضي، وشروط 18 سنة فأكثر التي تترك مسؤولية المحتوى عليك، والتحليلات الاختيارية، ونسخة أندرويد التي تتوفر كملف APK فقط. لم تُختبر هنا جودة الردود والذاكرة. تحقق أولًا من الوضع النقي وخيار التحليلات."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع LettuceAI](https://lettuceai.app)",
          "[README](https://github.com/LettuceAI/app#readme)",
          "[سياسة الخصوصية](https://www.lettuceai.app/privacy)",
          "[شروط الاستخدام](https://www.lettuceai.app/terms)",
          "[وثائق Discovery](https://www.lettuceai.app/docs/discovery)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءة ذات صلة",
        "items": [
          "[Agnai](/ar/power-local-llm/agnai-review) — واجهة لعب أدوار مفتوحة المصدر.",
          "[RisuAI](/ar/power-local-llm/risuai-review) — واجهة لعب أدوار ملائمة للجوال.",
          "[SillyTavern](/ar/local-llms/sillytavern-review) — لعب أدوار ودردشة مع شخصيات وكتب معرفة.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Creative & Roleplay",
    "title": "LettuceAI: 필터 없음이라지만 Pure Mode 기본 켜짐",
    "seoTitle": "LettuceAI: 필터 없음이라지만 Pure Mode 기본 켜짐",
    "intro": "LettuceAI는 Android, Windows, macOS, Linux용 AGPL-3.0 무료 롤플레이·캐릭터 채팅 앱으로 기억, 로어북, 그룹 채팅, 컴패니언을 갖췄습니다. [LettuceAI 사이트](https://lettuceai.app)는 페이지 데이터에서 \"No filters, no accounts, no data collection\"이라고 설명합니다. [Discovery 문서](https://www.lettuceai.app/docs/discovery)는 조금 다르게, Pure Mode의 기본값이 Standard이며 NSFW와 잔혹한 폭력을 차단한다고 하고, [개인정보 처리방침](https://www.lettuceai.app/privacy)은 일부 빌드에 선택적 분석이 포함될 수 있다고 합니다. 이 리뷰는 사이트, README, 이용 약관, 개인정보 처리방침, 2.2.7 릴리스를 2026년 12월 25일에 확인한 내용에 근거하며, PromptQuorum은 LettuceAI를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "LettuceAI 리뷰: 데스크톱·Android용 무료 AGPL-3.0 AI 롤플레이 앱. 사이트는 필터 없음이라지만 Pure Mode가 기본으로 켜져 있음. 로컬 모델 또는 내 API 키.",
    "twitterDescription": "LettuceAI 리뷰: 기억과 그룹 채팅을 갖춘 무료 오픈소스 롤플레이 앱. Pure Mode, 콘텐츠 규칙, 개인정보, 필요 사양, 미확인 사항.",
    "audience": "LettuceAI가 무엇으로 동작하는지, 무엇이 기기에 남는지, 콘텐츠 필터와 만 18세 이상 약관이 어떻게 작동하는지, 자료로 확인되지 않은 점이 무엇인지 알고 싶은 롤플레이 사용자.",
    "readTime": "4분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LettuceAI 리뷰",
    "targetKeywords": [
      "lettuceai 리뷰",
      "lettuceai 롤플레이 앱",
      "lettuceai pure mode",
      "lettuceai 로컬 llm",
      "lettuceai android apk",
      "sillytavern 대안 lettuceai"
    ],
    "current_models_mentioned": [
      "llama.cpp",
      "GGUF",
      "Eidos 2",
      "Thymos"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Android phone",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**LettuceAI(안정 버전 2.2.7은 2026년 11월 13일, 개발 빌드는 2026년 12월 25일까지)는 채팅을 기기에 저장하고 내 API 키나 로컬 모델을 쓰는 무료 오픈소스 AI 롤플레이 앱입니다.** **사이트는 필터가 없다고 하지만 문서상 Pure Mode의 기본값은 Standard이고, 약관은 만 18세 이상 성인으로 사용을 제한합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "LettuceAI는 정말 필터가 없나요?",
        "answer": "사이트의 페이지 데이터에는 \"No filters\"라고 되어 있지만 Discovery 문서는 Pure Mode를 끔, 낮음, 표준(기본값), 엄격의 네 단계로 설명합니다. 표준은 캐릭터의 발언과 Discovery 카드에서 NSFW와 잔혹한 폭력을 차단합니다. Pure Mode를 끄면 모든 콘텐츠가 허용됩니다. 약관은 만 18세 이상일 것을 요구합니다.",
        "bullets": [
          "AGPL-3.0 무료이며 계정도, 제작사 서버도 없고 모델 제공업체가 직접 청구합니다.",
          "데스크톱 빌드는 내장 llama.cpp로 GGUF 모델을 실행하고 Android는 Ollama나 네트워크의 서버에 연결합니다.",
          "약관은 만 18세 이상을 요구하며 만든 성적·노골적·폭력적 콘텐츠의 책임은 사용자에게 있다고 합니다."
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
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "LettuceAI란?",
        "anchor": "what-is-lettuceai"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 사항",
        "anchor": "who-should-not-use"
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
            "text": "LettuceAI는 장기 기억, 그룹 채팅, 로어북, 컴패니언을 갖춘 롤플레이·캐릭터 채팅용 무료 오픈소스 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "채팅을 기기에 저장하고 선택한 모델 제공업체로 메시지를 직접 보내거나 데스크톱에서 로컬 모델을 실행합니다."
          }
        ],
        "items": [
          "버전: 안정 2.2.7(데스크톱 2026년 11월 13일, Android 2026년 11월 12일). 사전 출시 개발 빌드는 2026년 12월 25일까지 공개되었습니다.",
          "라이선스와 가격: AGPL-3.0 무료. 제공업체와 클라우드 사용료는 각 제공업체가 청구합니다.",
          "플랫폼: Android(APK, Play 스토어 아님), Windows, macOS, Linux. Vulkan, Metal, CUDA GPU 빌드가 있습니다.",
          "콘텐츠: 약관은 만 18세 이상, Pure Mode 기본값은 Standard, Discovery는 Character Tavern의 제3자 카드를 가져옵니다.",
          "제작사: LettuceAI. 개인정보 처리방침에는 Gmail 연락처가 있고 국가는 없습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "사이트, README, 이용 약관, 개인정보 처리방침, Discovery 문서, 2.2.7 릴리스에 근거합니다. PromptQuorum은 LettuceAI를 설치·실행·측정하지 않았으므로 기억과 답변 품질은 평가하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "LettuceAI 설치 전에 확인할 것",
        "content": "**필터 단계와 분석 옵션은 직접 설정하는 것이므로 설치 전에 콘텐츠 규칙과 개인정보 설명을 읽으십시오.**",
        "items": [
          "사이트가 앞세우지 않는 점: [Discovery 문서](https://www.lettuceai.app/docs/discovery)에 따르면 Pure Mode 기본값은 Standard이며 NSFW와 잔혹한 폭력을 차단하고, [개인정보 처리방침](https://www.lettuceai.app/privacy)은 설정에서 끌 수 있는 Aptabase 기반 선택적 분석이 있을 수 있다고 합니다.",
          "알려진 제한: [README](https://github.com/LettuceAI/app#readme)에 따르면 Android 빌드는 GitHub의 APK 파일이며 앱은 Play 스토어에 없습니다. 2.2.7 릴리스에는 약 380 MB의 유니버설 APK가 있습니다.",
          "주의: [약관](https://www.lettuceai.app/terms)에 따르면 사용자는 만 18세 이상이어야 하고 만들거나 가져온 성적·노골적·폭력적 콘텐츠의 책임은 전적으로 사용자에게 있으며 제작사는 로컬 콘텐츠를 감시하지 않습니다. Discovery 카드는 제3자의 것이며 검토하지 않았습니다.",
          "대안: [Agnai](/ko/power-local-llm/agnai-review), [RisuAI](/ko/power-local-llm/risuai-review), [SillyTavern](/ko/local-llms/sillytavern-review)도 다른 롤플레이 프런트엔드입니다.",
          "이 페이지가 더하는 것: 문서, 약관, 정책에 흩어진 필터, 개인정보, 플랫폼 정보를 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 LettuceAI를 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-lettuceai",
        "title": "LettuceAI란?",
        "content": [
          "**LettuceAI는 AI 롤플레이와 캐릭터 채팅 앱입니다. 캐릭터를 만들거나 가져와 1대1 또는 그룹으로 대화하고 기억과 로어북으로 긴 이야기를 이어 갑니다.** [README](https://github.com/LettuceAI/app#readme)에 따르면 SillyTavern 캐릭터 카드를 가져오고 OpenAI, Anthropic, Gemini, OpenRouter, DeepSeek 및 OpenAI 호환 API와 쓰며 데스크톱에서는 llama.cpp로 GGUF 모델을 실행하거나 Ollama와 LM Studio에 연결합니다.",
          "AGPL-3.0으로 [LettuceAI/app](https://github.com/LettuceAI/app)에 공개되며 제작사는 LettuceAI 프로젝트입니다. 저장소는 2025년 8월에 만들어졌습니다. 사이트에 따르면 기억 검색은 기기 내 모델 Eidos 2를, 컴패니언의 기분은 기기 내 감정 모델을 씁니다. 이는 제작사의 설명입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**LettuceAI는 [사이트](https://lettuceai.app) 또는 [GitHub 릴리스](https://github.com/LettuceAI/app/releases/tag/desktop-release-2.2.7)에서 Android, Windows, macOS, Linux용을 무료로 받을 수 있습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Windows",
            "받는 방법": "lettuceai-windows-x64-cpu-setup.exe(약 30 MB), Vulkan·CUDA 빌드(약 34 MB, 131 MB)와 MSI 파일"
          },
          {
            "항목": "macOS",
            "받는 방법": "Apple 실리콘·Intel용 .dmg(약 52~56 MB), Metal 빌드 포함"
          },
          {
            "항목": "Linux",
            "받는 방법": "CPU, Vulkan, CUDA용 .deb와 .tar.gz"
          },
          {
            "항목": "Android",
            "받는 방법": "GitHub의 유니버설 APK(약 380 MB), Play 스토어에는 없음"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[lettuceai.app](https://lettuceai.app)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/LettuceAI/app) (AGPL-3.0)"
          },
          {
            "항목": "약관과 개인정보",
            "받는 방법": "[이용 약관](https://www.lettuceai.app/terms)과 [개인정보 처리방침](https://www.lettuceai.app/privacy)"
          }
        ],
        "note": "확인한 버전: 2.2.7(데스크톱 2026년 11월 13일, Android 2026년 11월 12일 공개). 더 새로운 사전 출시 개발 빌드가 2026년 12월 25일까지 GitHub에 올라왔고 기본 브랜치도 그날 갱신되었으며 확인 시점의 최신 업스트림 업데이트입니다. README에 따르면 앱은 Tauri 3(알파)로 만들어졌습니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": [
          "**아래 내용은 모두 [README](https://github.com/LettuceAI/app#readme)나 [문서](https://www.lettuceai.app/docs/discovery)에서 가져왔으며 직접 테스트한 것은 없습니다.**"
        ],
        "items": [
          "**캐릭터와 그룹.** 페르소나, 1대1 채팅, 여러 캐릭터가 있는 그룹 채팅.",
          "**기억과 로어북.** 장기 기억, 챕터 요약, 로어북으로 긴 이야기가 흐트러지지 않게 합니다.",
          "**컴패니언.** README에 따르면 기분과 관계가 시간에 따라 변합니다.",
          "**모델.** 여러 제공업체에 내 API 키, 데스크톱의 내장 llama.cpp, 또는 Ollama와 LM Studio.",
          "**이미지와 음성.** 이미지 생성, 음성 인식, 텍스트 음성 변환.",
          "**백업과 동기화.** 파일로 백업하고 내 기기끼리 암호화 동기화."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**개인정보 처리방침에 따르면 채팅, 캐릭터, 키는 내 기기에 남고 메시지는 내 기기에서 선택한 제공업체로 직접 갑니다.** 방침은 개인을 식별하지 않는 선택적 분석 서비스(Aptabase)가 포함될 수 있고 설정에서 끌 수 있다고 합니다. Discovery에는 Character Tavern, 모델 다운로드에는 Hugging Face, 업데이트 확인에는 GitHub를 씁니다. 클라우드 제공업체는 자체 약관에 따라 프롬프트를 받으며 로컬 모델이면 생성을 위해 기기 밖으로 나갈 필요가 없습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 제작사의 설명이지 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 확인하지 않았습니다. 개인정보 처리방침과 약관에는 국가가 없고 연락처는 Gmail 주소입니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**무료 롤플레이 앱을 찾는 성인**으로 장기 기억과 그룹 채팅을 원하는 분.",
          "**자기 API 키나 로컬 모델을 쓰는 사용자**로 계정이나 중간 서버가 필요 없는 분.",
          "**Play 스토어 밖에서 APK를 설치할 수 있는 Android 사용자.**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**기억과 답변 품질.** 사이트의 사용자 후기는 인용이며 확인하지 않았습니다.",
          "**제작사의 주장.** Eidos 2의 크기와 언어 수, 감정 모델의 수치는 제작사의 것입니다.",
          "**제3자 카드.** Discovery는 Character Tavern의 카드를 보여 주며 검토하지 않았고 Pure Mode를 껐을 때의 콘텐츠도 살피지 않았습니다.",
          "**네트워크 동작.** 개인정보 관련 설명은 테스트하지 않았습니다.",
          "**연령 확인.** 약관은 만 18세 이상을 규정하지만 자료는 앱 내 연령 확인을 설명하지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Agnai](/ko/power-local-llm/agnai-review)",
            "플랫폼": "웹",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "캐릭터 카드를 지원하는 롤플레이 프런트엔드"
          },
          {
            "앱": "[RisuAI](/ko/power-local-llm/risuai-review)",
            "플랫폼": "웹, Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이": "모바일 친화적인 롤플레이 프런트엔드"
          },
          {
            "앱": "[SillyTavern](/ko/local-llms/sillytavern-review)",
            "플랫폼": "Windows, macOS, Linux, 웹",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "로어북이 있는 롤플레이·캐릭터 채팅"
          }
        ],
        "note": "최신 플랫폼, 가격, 라이선스는 각 프로젝트 페이지에서 확인하십시오. 어느 것도 LettuceAI와 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "LettuceAI는 무료인가요?",
            "a": "네, 앱은 AGPL-3.0 오픈소스이며 유료 플랜이 없습니다. 연결하는 모델 제공업체는 자체 가격으로 청구하고 로컬 모델은 하드웨어 외에 비용이 없습니다."
          },
          {
            "q": "계정이나 인터넷 없이 쓸 수 있나요?",
            "a": "계정은 없습니다. README에 따르면 데스크톱에서는 내장 llama.cpp가 키나 인터넷 없이 GGUF 모델을 실행하고 Android는 Ollama나 네트워크의 서버에 연결합니다."
          },
          {
            "q": "콘텐츠를 필터링하나요?",
            "a": "문서에 따르면 Pure Mode는 끔, 낮음, 표준, 엄격의 네 단계이며 기본값인 표준은 NSFW와 잔혹한 폭력을 차단합니다. 사이트의 페이지 데이터에는 \"No filters\"도 있으므로 설정을 직접 확인하십시오."
          },
          {
            "q": "누가 쓸 수 있나요?",
            "a": "약관에 따르면 사용자는 만 18세 이상이고 약관을 체결할 법적 능력이 있어야 하며, 개인정보 처리방침에 따르면 앱은 만 18세 미만 아동을 대상으로 하지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "LettuceAI는 기억, 그룹, 로컬 모델 또는 내 키를 쓰는 신생 무료 오픈소스 롤플레이 앱입니다. 판단 요점은 사이트의 \"No filters\"와 기본 Standard Pure Mode의 차이, 콘텐츠 책임을 사용자에게 두는 만 18세 이상 약관, 선택적 분석, APK로만 제공되는 Android 빌드입니다. 답변과 기억 품질은 여기서 테스트하지 않았습니다. 먼저 Pure Mode와 분석 옵션을 확인하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[LettuceAI 사이트](https://lettuceai.app)",
          "[README](https://github.com/LettuceAI/app#readme)",
          "[개인정보 처리방침](https://www.lettuceai.app/privacy)",
          "[이용 약관](https://www.lettuceai.app/terms)",
          "[Discovery 문서](https://www.lettuceai.app/docs/discovery)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Agnai](/ko/power-local-llm/agnai-review) — 오픈소스 롤플레이 프런트엔드.",
          "[RisuAI](/ko/power-local-llm/risuai-review) — 모바일 친화적인 롤플레이 프런트엔드.",
          "[SillyTavern](/ko/local-llms/sillytavern-review) — 로어북이 있는 롤플레이·캐릭터 채팅.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록입니다."
        ]
      }
    }
  },
}
