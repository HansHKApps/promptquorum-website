// openGym Review: open-source gym tracker with an optional, bring-your-own-model AI coach (incl. Ollama)
// Sources read 2026-12-25; no hands-on testing. No pictures (owner rule 2026-12-25). No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Mobile & Edge LLMs",
    originalSource: "https://opengym.ch",
    nugget: {
      angle: "an open-source gym log whose optional AI coach can run on a model you host",
      fact: "The AI coach documentation says a model on your own network (Ollama, LM Studio, vLLM) is reached through the OpenAI-compatible endpoint with no key.",
      sourceUrl: "https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md",
      readDate: "2027-01-01"
    },
    title: "openGym Review: Free Gym Log With an Ollama AI Coach",
    seoTitle: "openGym Review: Free Gym Log With an Ollama AI Coach",
    intro: "openGym is a free, open-source gym and body-weight tracker by Duarte Santos, with apps for iPhone, Android and Apple Watch and a self-hosted web version. The latest release is 1.4.7, published on 13 December 2026.",
    metaDescription: "openGym review: a free open-source gym tracker for your phone or own server, with an optional AI coach that can use Ollama. Setup and requirements.",
    twitterDescription: "openGym review: a free open-source gym tracker for your phone or own server, with an optional AI coach that can use Ollama. Setup and requirements.",
    audience: "Lifters who want their training log on their own phone or server and want to know what the optional AI coach does with it.",
    readTime: "6 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "openGym review",
    targetKeywords: [
      "openGym review",
      "openGym AI coach",
      "openGym Ollama",
      "self-hosted gym tracker",
      "open source workout tracker",
      "openGym privacy"
    ],
    current_models_mentioned: [
      "Ollama"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "Apple Watch",
      "Android"
    ],
    leadAnswerBlock: "**openGym is an open-source gym tracker whose optional AI coach can run on a model you host, such as Ollama or LM Studio, according to its [documentation](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md).** It is free and keeps your log on your phone or your own server; with a cloud provider key, your training data goes to that provider.",
    quickAnswerTop: {
      en: {
        question: "What makes openGym worth trying?",
        answer: "You get a free gym log with an optional AI coach that can use a model on your own network, such as Ollama. The README says nothing in a default install calls an AI service.",
        bullets: [
          "No account is needed for the phone apps.",
          "The project says there are no ads, analytics or tracking in the app.",
          "Imports from FitNotes, Strong, Hevy and Apple Health.",
          "You approve every change the coach proposes."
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
        label: "Before You Install openGym",
        anchor: "before-you-install"
      },
      {
        label: "What Is openGym?",
        anchor: "what-is-opengym"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up openGym",
        anchor: "setup"
      },
      {
        label: "Requirements",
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
        anchor: "usage-examples"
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
            text: "openGym is an open-source workout tracker that runs on your phone alone or syncs with a server you host."
          },
          {
            type: "plain-terms",
            text: "You log sets and body weight, the app suggests the next weights by fixed rules, and an AI coach can be added if you want one."
          }
        ],
        items: [
          "Current release: 1.4.7, dated 13 December 2026.",
          "Price: free under AGPL-3.0; the project says nothing is held back for sponsors.",
          "AI: the coach accepts Anthropic, OpenAI, Gemini, MiniMax or any OpenAI-compatible endpoint, Ollama and LM Studio included.",
          "Media: the exercise animations are licensed separately, for use in openGym only.",
          "Maker: the privacy policy names Duarte Santos, Switzerland, as controller."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested openGym. This review rests on the README, privacy policy, documentation and App Store listing."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install openGym",
        content: "**Decide first where the data lives and whether you want the AI coach at all.**",
        items: [
          "Media licence: the exercise stills and animations are not under the AGPL; the README says they may be used in openGym only.",
          "Known limit: the phone app's own-key coach accepts plain http only for addresses on your home network, and in a browser the coach runs through your server.",
          "Be careful: with a cloud provider, the request includes training history, plan, weigh-ins and goals; records and body measurements are included unless you switch them off.",
          "Alternatives: [Pajdo](/power-local-llm/pajdo-review) reads Apple Health data on Apple devices; [OpenScribe](/power-local-llm/openscribe-review) is for clinical notes, not training."
        ],
        note: "This page is not medical or training advice."
      },
      overview: {
        id: "what-is-opengym",
        title: "What Is openGym?",
        content: [
          "**openGym is a tracker for weight training and body weight.** It plans routines, guides sessions with a rest timer and computes next targets with progression rules such as linear or double progression.",
          "The README lists an exercise library with animated demos, a muscle map and 27 interface languages. Source code is at [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**The phone apps need no server; self-hosting takes Docker.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "iPhone, iPad, Apple Watch",
            "How to get it": "[App Store](https://apps.apple.com/app/id6822275400)"
          },
          {
            Option: "Android",
            "How to get it": "[Signed APK from the latest release](https://github.com/DuarteSantos8/openGym/releases/latest); Google Play was in closed testing per the README"
          },
          {
            Option: "Own server",
            "How to get it": "Docker Compose, see the [self-hosting guide](https://github.com/DuarteSantos8/openGym/blob/main/docs/SELF_HOSTING.md)"
          },
          {
            Option: "Website",
            "How to get it": "[opengym.ch](https://opengym.ch)"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub](https://github.com/DuarteSantos8/openGym)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[opengym.ch/privacy](https://opengym.ch/privacy)"
          }
        ],
        note: "The README lists three APK sizes, from about 315 MB to about 760 MB, which differ in animation resolution."
      },
      setup: {
        id: "setup",
        title: "How to Set Up openGym",
        content: [
          "**Phone use needs only the app; the server steps follow the README and coach documentation.**"
        ],
        numberedItems: [
          "Install the app from the [App Store](https://apps.apple.com/app/id6822275400) or download the signed APK from the [latest release](https://github.com/DuarteSantos8/openGym/releases/latest).",
          "For your own server, run `git clone https://github.com/DuarteSantos8/openGym` → `cd openGym` → `cp .env.example .env` → `docker compose up -d` (requires Docker with Compose).",
          "Open `http://localhost:8080` and create a profile. For passkeys from a phone, set up HTTPS on a domain with `RP_ID` and `ORIGIN` matching it.",
          "For the server coach, make yourself admin (`FIRST_USER_ADMIN=1` before the first profile, or add your account ID to `ADMIN_UIDS`).",
          "In the admin dashboard open the AI Coach card, choose the OpenAI-compatible endpoint, enter your Ollama or LM Studio address, list the models and test."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**The requirements depend on the route you take.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Phone app",
            "What the sources say": "iOS 15.5+ (watchOS 10.0); Android APK; no account"
          },
          {
            Item: "Self-hosting",
            "What the sources say": "Docker with Compose; HTTPS on a domain for passkeys from your phone"
          },
          {
            Item: "AI coach",
            "What the sources say": "Your own API key, or a compatible endpoint such as Ollama"
          }
        ],
        note: "No minimum Android version was found in the project documentation."
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**The coach reaches local models through an OpenAI-compatible endpoint, with no key needed for a model on your network.**"
        ],
        items: [
          "**Endpoints named:** Ollama, LM Studio and vLLM.",
          "**Speed on a small machine:** the documentation reports about a minute per review, once warm, with `qwen2.5:3b` on a 4-core virtual machine without a GPU.",
          "**Memory:** it says a model of about 3B at Q4 fits in 4 GB, while a 4B model squeezed into that limit slows to a crawl.",
          "**Keep it loaded:** it recommends `OLLAMA_KEEP_ALIVE=-1` and `OLLAMA_NUM_PARALLEL=1`.",
          "**Phone-only coach:** plain `http://` works only for addresses on your home network."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**These points come from the project’s documentation.**"
        ],
        items: [
          "**Guided sessions.** Weights are filled in from last time and a rest timer runs between sets.",
          "**Progression rules.** Set per routine or exercise, with an explanation for each target.",
          "**Coach.** Drafts a week of routines, reviews logged training and answers questions.",
          "**Export.** The full data as JSON, workouts and body data as CSV.",
          "**MCP server.** An optional local server lets an assistant read your training history."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "Run a guided session with weights filled in from last time and a rest timer.",
          "Import your history from FitNotes, Strong, Hevy or Apple Health weight exports.",
          "Ask the coach to draft a week of routines, then approve or reject each change.",
          "Export everything as JSON, or workouts and body data as CSV."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Opening the server by IP over plain http from a phone:** passkeys need HTTPS or `localhost`.",
          "**`RP_ID` or `ORIGIN` not matching the address:** sign-in then fails, and changing `RP_ID` later invalidates existing passkeys.",
          "**No AI Coach card:** nobody is admin yet.",
          "**Using `docker compose restart` after editing `.env`:** use `docker compose up -d`.",
          "**Plans cut off mid-answer:** raise the maximum output tokens in the coach’s advanced settings."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The privacy policy, last changed 31 October 2026, says the training log stays on the phone unless you switch something on.** Outgoing paths are a backup you export, a server you connect, the AI coach, Apple Health or Health Connect, the gym reminder's address search and YouTube videos you tap.",
          "The coach asks before its first request and shows the provider and data types. A model on your own network is not treated as a third party, so no prompt appears."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the developer's statements, not an audit result. The website opengym.ch counts page views with self-hosted, cookieless Umami."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Lifters who want their data at home** and can run a Docker service.",
          "**Phone users who want a free tracker** without an account.",
          "**People with a local model** who want training suggestions without a cloud provider."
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
            App: "[Pajdo](/power-local-llm/pajdo-review)",
            Platforms: "iPhone, iPad, Apple Watch",
            "Price / license": "Free tier plus paid Pro / closed source",
            "Key difference": "Answers questions about sleep and heart data, per its developer"
          },
          {
            App: "[OpenScribe](/power-local-llm/openscribe-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Medical scribe that drafts clinical notes"
          }
        ],
        note: "These apps solve different health tasks. Check current price and platforms on each app’s page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is openGym free for commercial forks?",
            a: "The code is AGPL-3.0, so a modified network service must offer its source. The README says the exercise media may be kept unchanged only by a non-commercial fork."
          },
          {
            q: "Can I use openGym without a server?",
            a: "Yes. The phone apps work on their own and store the data on the device; you can connect a server later."
          },
          {
            q: "Is openGym available in my language?",
            a: "The README counts 27 languages, including right-to-left Arabic, Persian and Hebrew; exercise texts are translated for most of them."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "openGym suits people who want a free workout log they control, and it runs entirely without AI if you prefer. The points to weigh are the separate media licence, the data a cloud coach receives, and that self-hosting needs Docker, plus HTTPS for phone passkeys."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[openGym website](https://opengym.ch) — read on 25 December 2026",
          "[openGym privacy policy](https://opengym.ch/privacy) — read on 1 January 2027",
          "[openGym README](https://github.com/DuarteSantos8/openGym) — read on 1 January 2027",
          "[AI Coach documentation](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md) — read on 1 January 2027",
          "[Release 1.4.7](https://github.com/DuarteSantos8/openGym/releases/tag/v1.4.7) — read on 1 January 2027",
          "[Self-hosting guide](https://github.com/DuarteSantos8/openGym/blob/main/docs/SELF_HOSTING.md) — read on 1 January 2027",
          "[App Store](https://apps.apple.com/app/id6822275400) — read on 1 January 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Pajdo Review](/power-local-llm/pajdo-review) — Answers questions about sleep and heart data, per its developer",
          "[OpenScribe Review](/power-local-llm/openscribe-review) — Medical scribe that drafts clinical notes",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "openGym Review: Free Gym Log With an Ollama AI Coach",
      description: "openGym review: a free open-source gym tracker for your phone or own server, with an optional AI coach that can use Ollama. Setup and requirements.",
      url: "https://www.promptquorum.com/power-local-llm/opengym-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "Lifters who want their training log on their own phone or server and want to know what the optional AI coach does with it."
      },
      about: [
        {
          "@type": "Thing",
          name: "openGym"
        },
        {
          "@type": "Thing",
          name: "Gym tracker"
        },
        {
          "@type": "Thing",
          name: "Self-hosted software"
        },
        {
          "@type": "Thing",
          name: "AI coach"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/opengym-review"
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
          name: "openGym Review",
          item: "https://www.promptquorum.com/power-local-llm/opengym-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Mobile & Edge LLMs",
    title: "openGym Review: Trainingslog mit Ollama-KI-Coach",
    seoTitle: "openGym Review: Trainingslog mit Ollama-KI-Coach",
    intro: "openGym ist ein kostenloser Open-Source-Tracker für Krafttraining und Körpergewicht von Duarte Santos, mit Apps für iPhone, Android und Apple Watch und einer selbst gehosteten Webversion. Die neueste Version 1.4.7 erschien am 13. Dezember 2026.",
    metaDescription: "openGym Review: kostenloser Open-Source-Trainingstracker für Handy oder eigenen Server, mit optionalem KI-Coach, der Ollama nutzen kann. Einrichtung.",
    twitterDescription: "openGym Review: kostenloser Open-Source-Trainingstracker für Handy oder eigenen Server, mit optionalem KI-Coach, der Ollama nutzen kann. Einrichtung.",
    audience: "Kraftsportler, die ihr Trainingstagebuch auf dem eigenen Handy oder Server halten und wissen wollen, was der optionale KI-Coach damit macht.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "openGym Rezension",
    targetKeywords: [
      "openGym Rezension",
      "openGym KI-Coach",
      "openGym Ollama",
      "Fitness-Tracker selbst hosten",
      "Open-Source-Trainingstagebuch",
      "openGym Datenschutz"
    ],
    current_models_mentioned: [
      "Ollama"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "Apple Watch",
      "Android"
    ],
    leadAnswerBlock: "**openGym ist ein Open-Source-Trainingstracker, dessen optionaler KI-Coach laut [Dokumentation](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md) auf einem selbst betriebenen Modell laufen kann, etwa mit Ollama oder LM Studio.** Er ist kostenlos und speichert Ihr Log auf dem Handy oder eigenen Server; mit einem Cloud-Schlüssel gehen Ihre Trainingsdaten an diesen Anbieter.",
    quickAnswerTop: {
      de: {
        question: "Warum lohnt sich openGym?",
        answer: "Sie bekommen ein kostenloses Trainingslog mit optionalem KI-Coach, der ein Modell in Ihrem Netz nutzen kann, etwa Ollama. Laut README ruft eine Standardinstallation keinen KI-Dienst auf.",
        bullets: [
          "Für die Handy-Apps ist kein Konto nötig.",
          "Laut Projekt enthält die App keine Werbung, Analytik oder Tracking.",
          "Import aus FitNotes, Strong, Hevy und Apple Health.",
          "Jede Änderung des Coaches bestätigen Sie selbst."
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
        label: "Bevor Sie openGym installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist openGym?",
        anchor: "what-is-opengym"
      },
      {
        label: "Bezugsquellen",
        anchor: "get-it"
      },
      {
        label: "openGym einrichten",
        anchor: "setup"
      },
      {
        label: "Anforderungen",
        anchor: "requirements"
      },
      {
        label: "Lokale Modelle",
        anchor: "local-models"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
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
        label: "Für wen geeignet",
        anchor: "who-should-use"
      },
      {
        label: "Konkurrenten und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufige Fragen",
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
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "openGym ist ein Open-Source-Trainingstagebuch, das allein auf dem Handy läuft oder mit Ihrem eigenen Server synchronisiert."
          },
          {
            type: "plain-terms",
            text: "Sie erfassen Sätze und Körpergewicht, die App schlägt nach festen Regeln die nächsten Gewichte vor, und auf Wunsch kommt ein KI-Coach dazu."
          }
        ],
        items: [
          "Aktuelle Version: 1.4.7 vom 13. Dezember 2026.",
          "Preis: kostenlos unter AGPL-3.0; laut Projekt wird nichts für Sponsoren zurückgehalten.",
          "KI: Der Coach unterstützt Anthropic, OpenAI, Gemini, MiniMax oder jeden OpenAI-kompatiblen Endpunkt, darunter Ollama und LM Studio.",
          "Medien: Die Übungsanimationen sind separat lizenziert, nur zur Nutzung in openGym.",
          "Entwickler: Die Datenschutzerklärung nennt Duarte Santos, Schweiz, als Verantwortlichen."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat openGym nicht selbst getestet. Diese Rezension stützt sich auf README, Datenschutzerklärung, Dokumentation und App-Store-Eintrag."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie openGym installieren",
        content: "**Klären Sie zuerst, wo die Daten liegen sollen und ob Sie den KI-Coach überhaupt wollen.**",
        items: [
          "Medienlizenz: Übungsbilder und Animationen stehen nicht unter der AGPL; laut README dürfen sie nur in openGym verwendet werden.",
          "Bekannte Grenze: Der Coach mit eigenem Schlüssel akzeptiert in der Handy-App unverschlüsseltes http nur für Adressen im Heimnetz; im Browser läuft der Coach über Ihren Server.",
          "Vorsicht: Bei einem Cloud-Anbieter enthält die Anfrage Trainingsverlauf, Plan, Wiegungen und Ziele; Rekorde und Körpermaße sind dabei, sofern Sie sie nicht abschalten.",
          "Alternativen: [Pajdo](/de/power-local-llm/pajdo-review) liest Apple-Health-Daten auf Apple-Geräten; [OpenScribe](/de/power-local-llm/openscribe-review) dient klinischen Notizen, nicht dem Training."
        ],
        note: "Diese Seite ist keine medizinische oder Trainingsberatung."
      },
      overview: {
        id: "what-is-opengym",
        title: "Was ist openGym?",
        content: [
          "**openGym ist ein Tracker für Krafttraining und Körpergewicht.** Er plant Routinen, führt mit Pausentimer durch Einheiten und berechnet nächste Ziele nach Regeln wie linearer oder doppelter Progression.",
          "Das README nennt eine Übungsbibliothek mit animierten Demos, eine Muskelkarte und 27 Oberflächensprachen. Der Quellcode liegt bei [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquellen",
        content: [
          "**Die Handy-Apps brauchen keinen Server; Selbsthosting erfordert Docker.**"
        ],
        columns: [
          "Option",
          "So erhalten Sie es"
        ],
        rows: [
          {
            Option: "iPhone, iPad, Apple Watch",
            "So erhalten Sie es": "[App Store](https://apps.apple.com/app/id6822275400)"
          },
          {
            Option: "Android",
            "So erhalten Sie es": "[Signierte APK aus dem neuesten Release](https://github.com/DuarteSantos8/openGym/releases/latest); Google Play war laut README im geschlossenen Test"
          },
          {
            Option: "Eigener Server",
            "So erhalten Sie es": "Docker Compose, siehe [Anleitung zum Selbsthosting](https://github.com/DuarteSantos8/openGym/blob/main/docs/SELF_HOSTING.md)"
          },
          {
            Option: "Website",
            "So erhalten Sie es": "[opengym.ch](https://opengym.ch)"
          },
          {
            Option: "Quellcode",
            "So erhalten Sie es": "[GitHub](https://github.com/DuarteSantos8/openGym)"
          },
          {
            Option: "Datenschutzerklärung",
            "So erhalten Sie es": "[opengym.ch/privacy](https://opengym.ch/privacy)"
          }
        ],
        note: "Das README nennt drei APK-Größen von rund 315 MB bis rund 760 MB, die sich in der Auflösung der Animationen unterscheiden."
      },
      setup: {
        id: "setup",
        title: "openGym einrichten",
        content: [
          "**Am Handy genügt die App; die Server-Schritte folgen README und Coach-Dokumentation.**"
        ],
        numberedItems: [
          "Installieren Sie die App aus dem [App Store](https://apps.apple.com/app/id6822275400) oder laden Sie die signierte APK aus dem [neuesten Release](https://github.com/DuarteSantos8/openGym/releases/latest).",
          "Für den eigenen Server `git clone https://github.com/DuarteSantos8/openGym` → `cd openGym` → `cp .env.example .env` → `docker compose up -d` ausführen (Docker mit Compose nötig).",
          "`http://localhost:8080` öffnen und ein Profil anlegen. Für Passkeys vom Handy HTTPS auf einer Domain einrichten, mit passendem `RP_ID` und `ORIGIN`.",
          "Für den Server-Coach Administrator werden (`FIRST_USER_ADMIN=1` vor dem ersten Profil oder die Konto-ID in `ADMIN_UIDS` eintragen).",
          "Im Admin-Dashboard die Karte AI Coach öffnen, den OpenAI-kompatiblen Endpunkt wählen, die Adresse von Ollama oder LM Studio eingeben, Modelle auflisten und testen."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen",
        content: [
          "**Die Anforderungen hängen vom gewählten Weg ab.**"
        ],
        columns: [
          "Punkt",
          "Was die Quellen sagen"
        ],
        rows: [
          {
            Punkt: "Handy-App",
            "Was die Quellen sagen": "iOS 15.5+ (watchOS 10.0); Android-APK; kein Konto"
          },
          {
            Punkt: "Selbsthosting",
            "Was die Quellen sagen": "Docker mit Compose; für Passkeys vom Handy HTTPS auf einer Domain"
          },
          {
            Punkt: "KI-Coach",
            "Was die Quellen sagen": "Eigener API-Schlüssel oder kompatibler Endpunkt wie Ollama"
          }
        ],
        note: "Eine Mindestversion für Android war in der Projektdokumentation nicht zu finden."
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle",
        content: [
          "**Der Coach erreicht lokale Modelle über einen OpenAI-kompatiblen Endpunkt; für ein Modell im eigenen Netz ist kein Schlüssel nötig.**"
        ],
        items: [
          "**Genannte Endpunkte:** Ollama, LM Studio und vLLM.",
          "**Tempo auf kleiner Hardware:** Die Dokumentation nennt rund eine Minute pro Auswertung im warmen Zustand mit `qwen2.5:3b` auf einer VM mit 4 Kernen ohne GPU.",
          "**Speicher:** Ein Modell mit etwa 3B in Q4 passt demnach in 4 GB; ein 4B-Modell in diesem Limit wird extrem langsam.",
          "**Geladen halten:** Empfohlen werden `OLLAMA_KEEP_ALIVE=-1` und `OLLAMA_NUM_PARALLEL=1`.",
          "**Coach nur auf dem Handy:** Reines `http://` geht nur für Adressen im Heimnetz."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Die Angaben stammen aus der Projektdokumentation.**"
        ],
        items: [
          "**Geführte Einheiten.** Gewichte vom letzten Mal sind eingetragen, zwischen Sätzen läuft ein Pausentimer.",
          "**Progressionsregeln.** Je Routine oder Übung einstellbar, mit Begründung zu jedem Ziel.",
          "**Coach.** Entwirft eine Trainingswoche, prüft das protokollierte Training und beantwortet Fragen.",
          "**Export.** Alle Daten als JSON, Workouts und Körperdaten als CSV.",
          "**MCP-Server.** Ein optionaler lokaler Server lässt einen Assistenten Ihren Verlauf lesen."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "Ein geführtes Training mit vorausgefüllten Gewichten und Pausentimer absolvieren.",
          "Verlauf aus FitNotes, Strong, Hevy oder Gewichtsexporten aus Apple Health importieren.",
          "Den Coach eine Trainingswoche entwerfen lassen und jede Änderung annehmen oder ablehnen.",
          "Alles als JSON oder Trainings- und Körperdaten als CSV exportieren."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Den Server vom Handy per IP und http öffnen:** Passkeys brauchen HTTPS oder `localhost`.",
          "**`RP_ID` oder `ORIGIN` passen nicht zur Adresse:** Die Anmeldung scheitert; ein späterer Wechsel von `RP_ID` macht vorhandene Passkeys ungültig.",
          "**Keine Karte AI Coach:** Es gibt noch keinen Administrator.",
          "**Nach Änderungen an `.env` `docker compose restart` nutzen:** Verwenden Sie `docker compose up -d`.",
          "**Pläne brechen mitten in der Antwort ab:** Die maximalen Ausgabe-Tokens in den erweiterten Coach-Einstellungen erhöhen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Datenschutzerklärung, zuletzt am 31. Oktober 2026 geändert, bleibt das Trainingsprotokoll auf dem Handy, solange Sie nichts einschalten.** Ausgehende Wege sind ein exportiertes Backup, ein verbundener Server, der KI-Coach, Apple Health oder Health Connect, die Adresssuche der Studio-Erinnerung und angetippte YouTube-Videos.",
          "Vor der ersten Anfrage fragt der Coach nach und zeigt Anbieter und Datenarten. Ein Modell im eigenen Netzwerk gilt nicht als Dritter, daher erscheint keine Abfrage."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Entwicklers, kein Prüfergebnis. Die Website opengym.ch zählt Seitenaufrufe mit selbst gehostetem, cookielosem Umami."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen geeignet",
        items: [
          "**Sportler, die ihre Daten zu Hause behalten** und einen Docker-Dienst betreiben können.",
          "**Handy-Nutzer, die einen kostenlosen Tracker ohne Konto** suchen.",
          "**Menschen mit lokalem Modell,** die Trainingsvorschläge ohne Cloud-Anbieter möchten."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Konkurrenten und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wesentlicher Unterschied"
        ],
        rows: [
          {
            App: "[Pajdo](/de/power-local-llm/pajdo-review)",
            Plattformen: "iPhone, iPad, Apple Watch",
            "Preis / Lizenz": "Gratisstufe plus Pro / proprietär",
            "Wesentlicher Unterschied": "Beantwortet laut Entwickler Fragen zu Schlaf- und Herzdaten"
          },
          {
            App: "[OpenScribe](/de/power-local-llm/openscribe-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Medizinischer Schreibassistent für klinische Notizen"
          }
        ],
        note: "Diese Apps lösen unterschiedliche Gesundheitsaufgaben. Prüfen Sie Preis und Plattformen auf der jeweiligen Seite."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Dürfen kommerzielle Forks openGym nutzen?",
            a: "Der Code steht unter AGPL-3.0, ein geänderter Netzwerkdienst muss seinen Quellcode anbieten. Laut README darf nur ein nicht kommerzieller Fork die Übungsmedien unverändert behalten."
          },
          {
            q: "Geht openGym ohne Server?",
            a: "Ja. Die Handy-Apps arbeiten allein und speichern auf dem Gerät; ein Server lässt sich später verbinden."
          },
          {
            q: "Gibt es openGym auf Deutsch?",
            a: "Das README zählt 27 Sprachen, und im Repository liegt eine deutsche Sprachdatei; Übungstexte sind für die meisten Sprachen übersetzt."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "openGym passt zu Menschen, die ein kostenloses Trainingslog unter eigener Kontrolle wollen, auf Wunsch ganz ohne KI. Abzuwägen sind die separate Medienlizenz, die Daten, die ein Cloud-Coach erhält, und dass Selbsthosting Docker sowie für Passkeys vom Handy HTTPS braucht."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[openGym-Website](https://opengym.ch) — gelesen am 25. Dezember 2026",
          "[openGym-Datenschutzerklärung](https://opengym.ch/privacy) — gelesen am 1. Januar 2027",
          "[openGym-README](https://github.com/DuarteSantos8/openGym) — gelesen am 1. Januar 2027",
          "[Dokumentation zum KI-Coach](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md) — gelesen am 1. Januar 2027",
          "[Release 1.4.7](https://github.com/DuarteSantos8/openGym/releases/tag/v1.4.7) — gelesen am 1. Januar 2027",
          "[Anleitung zum Selbsthosting](https://github.com/DuarteSantos8/openGym/blob/main/docs/SELF_HOSTING.md) — gelesen am 1. Januar 2027",
          "[App Store](https://apps.apple.com/app/id6822275400) — gelesen am 1. Januar 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Pajdo Rezension](/de/power-local-llm/pajdo-review) — Beantwortet laut Entwickler Fragen zu Schlaf- und Herzdaten",
          "[OpenScribe Rezension](/de/power-local-llm/openscribe-review) — Medizinischer Schreibassistent für klinische Notizen",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — alle lokalen KI-Werkzeuge im Überblick."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Mobile & Edge LLMs",
    title: "Reseña de openGym: diario gratis con coach IA Ollama",
    seoTitle: "Reseña de openGym: diario gratis con coach IA Ollama",
    intro: "openGym es un registro gratuito y de código abierto de entrenamiento y peso corporal creado por Duarte Santos, con apps para iPhone, Android y Apple Watch y una versión web autoalojada. La última versión, 1.4.7, es del 13 de diciembre de 2026.",
    metaDescription: "Reseña de openGym: registro de gimnasio gratuito y de código abierto para móvil o servidor propio, con coach de IA opcional que puede usar Ollama.",
    twitterDescription: "Reseña de openGym: registro de gimnasio gratuito y de código abierto para móvil o servidor propio, con coach de IA opcional que puede usar Ollama.",
    audience: "Quien entrena con pesas, quiere su registro en el móvil o en su servidor y quiere saber qué hace el entrenador de IA opcional con él.",
    readTime: "6 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "openGym análisis",
    targetKeywords: [
      "openGym análisis",
      "openGym entrenador IA",
      "openGym Ollama",
      "registro de gimnasio autoalojado",
      "app de entrenamiento open source",
      "openGym privacidad"
    ],
    current_models_mentioned: [
      "Ollama"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "Apple Watch",
      "Android"
    ],
    leadAnswerBlock: "**openGym es un registro de gimnasio de código abierto cuyo coach de IA opcional puede funcionar con un modelo que alojes tú, por ejemplo con Ollama o LM Studio, según su [documentación](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md).** Es gratis y guarda tu diario en el móvil o en tu servidor; con una clave de un proveedor en la nube, tus datos de entrenamiento van a ese proveedor.",
    quickAnswerTop: {
      es: {
        question: "¿Por qué probar openGym?",
        answer: "Tienes un diario de gimnasio gratuito con un coach de IA opcional que puede usar un modelo de tu red, como Ollama. Según el README, una instalación por defecto no llama a ningún servicio de IA.",
        bullets: [
          "Las apps móviles no requieren cuenta.",
          "El proyecto afirma que la app no tiene anuncios, analítica ni rastreo.",
          "Importa desde FitNotes, Strong, Hevy y Apple Health.",
          "Tú apruebas cada cambio que propone el entrenador."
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
        label: "Antes de instalar openGym",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es openGym?",
        anchor: "what-is-opengym"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar openGym",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Modelos locales",
        anchor: "local-models"
      },
      {
        label: "Funciones",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores comunes",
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
            text: "openGym es un registro de entrenamiento de código abierto que funciona solo en el móvil o sincroniza con un servidor tuyo."
          },
          {
            type: "plain-terms",
            text: "Anotas series y peso corporal, la app propone los siguientes pesos con reglas fijas y puedes añadir un entrenador de IA si quieres."
          }
        ],
        items: [
          "Versión actual: 1.4.7, del 13 de diciembre de 2026.",
          "Precio: gratis bajo AGPL-3.0; el proyecto dice que no reserva nada para patrocinadores.",
          "IA: el entrenador admite Anthropic, OpenAI, Gemini, MiniMax o cualquier endpoint compatible con OpenAI, incluidos Ollama y LM Studio.",
          "Medios: las animaciones de ejercicios tienen licencia aparte, solo para usarse en openGym.",
          "Autor: la política de privacidad señala a Duarte Santos, Suiza, como responsable."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado openGym por sí mismo. Esta reseña se basa en el README, la política de privacidad, la documentación y la ficha de la App Store."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar openGym",
        content: "**Decide primero dónde quieres los datos y si quieres el entrenador de IA.**",
        items: [
          "Licencia de los medios: las imágenes y animaciones de ejercicios no están bajo la AGPL; según el README solo pueden usarse en openGym.",
          "Límite conocido: el entrenador con clave propia de la app móvil solo acepta http sin cifrar en direcciones de tu red doméstica; en el navegador va a través de tu servidor.",
          "Precaución: con un proveedor en la nube la petición incluye historial, plan, pesajes y objetivos; las marcas y medidas corporales van incluidas salvo que las desactives.",
          "Alternativas: [Pajdo](/es/power-local-llm/pajdo-review) lee datos de Apple Health en dispositivos Apple; [OpenScribe](/es/power-local-llm/openscribe-review) es para notas clínicas, no para entrenar."
        ],
        note: "Esta página no es consejo médico ni de entrenamiento."
      },
      overview: {
        id: "what-is-opengym",
        title: "¿Qué es openGym?",
        content: [
          "**openGym es un registro de fuerza y peso corporal.** Planifica rutinas, guía las sesiones con temporizador de descanso y calcula objetivos con reglas como la progresión lineal o doble.",
          "El README indica una biblioteca de ejercicios con demostraciones animadas, un mapa muscular y 27 idiomas de interfaz. El código está en [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Las apps móviles no necesitan servidor; para autoalojar hace falta Docker.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "iPhone, iPad, Apple Watch",
            "Cómo obtenerlo": "[App Store](https://apps.apple.com/app/id6822275400)"
          },
          {
            "Opción": "Android",
            "Cómo obtenerlo": "[APK firmado de la última versión](https://github.com/DuarteSantos8/openGym/releases/latest); según el README, Google Play estaba en prueba cerrada"
          },
          {
            "Opción": "Servidor propio",
            "Cómo obtenerlo": "Docker Compose, ver la [guía de autoalojamiento](https://github.com/DuarteSantos8/openGym/blob/main/docs/SELF_HOSTING.md)"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[opengym.ch](https://opengym.ch)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/DuarteSantos8/openGym)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[opengym.ch/privacy](https://opengym.ch/privacy)"
          }
        ],
        note: "El README enumera tres tamaños de APK, de unos 315 MB a unos 760 MB, que difieren en la resolución de las animaciones."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar openGym",
        content: [
          "**En el móvil basta la app; los pasos del servidor siguen el README y la documentación del coach.**"
        ],
        numberedItems: [
          "Instala la app desde la [App Store](https://apps.apple.com/app/id6822275400) o descarga el APK firmado de la [última versión](https://github.com/DuarteSantos8/openGym/releases/latest).",
          "Para tu propio servidor ejecuta `git clone https://github.com/DuarteSantos8/openGym` → `cd openGym` → `cp .env.example .env` → `docker compose up -d` (hace falta Docker con Compose).",
          "Abre `http://localhost:8080` y crea un perfil. Para usar passkeys desde el móvil, configura HTTPS en un dominio, con `RP_ID` y `ORIGIN` que coincidan.",
          "Para el coach del servidor, hazte administrador (`FIRST_USER_ADMIN=1` antes del primer perfil, o añade tu identificador a `ADMIN_UIDS`).",
          "En el panel de administración abre la tarjeta AI Coach, elige el punto de acceso compatible con OpenAI, escribe la dirección de Ollama o LM Studio, lista los modelos y prueba."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Los requisitos dependen de la vía elegida.**"
        ],
        columns: [
          "Aspecto",
          "Qué dicen las fuentes"
        ],
        rows: [
          {
            Aspecto: "App móvil",
            "Qué dicen las fuentes": "iOS 15.5+ (watchOS 10.0); APK Android; sin cuenta"
          },
          {
            Aspecto: "Autoalojado",
            "Qué dicen las fuentes": "Docker con Compose; HTTPS en un dominio para usar passkeys desde el móvil"
          },
          {
            Aspecto: "Entrenador de IA",
            "Qué dicen las fuentes": "Tu clave de API o un endpoint compatible como Ollama"
          }
        ],
        note: "No se encontró una versión mínima de Android en la documentación del proyecto."
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales",
        content: [
          "**El coach llega a los modelos locales mediante un punto de acceso compatible con OpenAI, sin clave para un modelo de tu red.**"
        ],
        items: [
          "**Puntos de acceso citados:** Ollama, LM Studio y vLLM.",
          "**Velocidad en un equipo pequeño:** la documentación indica cerca de un minuto por revisión, en caliente, con `qwen2.5:3b` en una VM de 4 núcleos sin GPU.",
          "**Memoria:** dice que un modelo de unos 3B en Q4 cabe en 4 GB, mientras que uno de 4B en ese límite se vuelve muy lento.",
          "**Mantenerlo cargado:** recomienda `OLLAMA_KEEP_ALIVE=-1` y `OLLAMA_NUM_PARALLEL=1`.",
          "**Coach solo en el móvil:** `http://` sin cifrar solo sirve para la red doméstica."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**Estos datos proceden de la documentación del proyecto.**"
        ],
        items: [
          "**Sesiones guiadas.** Los pesos de la última vez aparecen rellenos y corre un descanso entre series.",
          "**Reglas de progresión.** Por rutina o ejercicio, con explicación de cada objetivo.",
          "**Entrenador.** Redacta una semana de rutinas, revisa lo registrado y responde preguntas.",
          "**Exportación.** Todos los datos en JSON; entrenos y datos corporales en CSV.",
          "**Servidor MCP.** Uno local y opcional permite a un asistente leer tu historial."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "Hacer una sesión guiada con pesos ya rellenados y temporizador de descanso.",
          "Importar el historial de FitNotes, Strong, Hevy o los pesos exportados de Apple Health.",
          "Pedir al coach una semana de rutinas y aprobar o rechazar cada cambio.",
          "Exportar todo en JSON, o entrenos y medidas en CSV."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Abrir el servidor desde el móvil por IP con http:** las passkeys necesitan HTTPS o `localhost`.",
          "**`RP_ID` u `ORIGIN` no coinciden con la dirección:** el inicio de sesión falla, y cambiar `RP_ID` después invalida las passkeys existentes.",
          "**No aparece la tarjeta AI Coach:** todavía no hay administrador.",
          "**Usar `docker compose restart` tras editar `.env`:** usa `docker compose up -d`.",
          "**Planes cortados a mitad de respuesta:** sube el máximo de tokens de salida en los ajustes avanzados."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**La política de privacidad, modificada por última vez el 31 de octubre de 2026, dice que el registro se queda en el móvil salvo que actives algo.** Las vías de salida son una copia que exportes, un servidor que conectes, el entrenador de IA, Apple Health o Health Connect, la búsqueda de direcciones del recordatorio de gimnasio y los vídeos de YouTube que pulses.",
          "El entrenador pregunta antes de la primera petición y muestra el proveedor y los datos. Un modelo en tu red no se considera un tercero, así que no aparece aviso."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del desarrollador, no una auditoría. La web opengym.ch cuenta visitas con Umami autoalojado y sin cookies."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Quien quiere los datos en casa** y puede mantener un servicio Docker.",
          "**Usuarios de móvil que buscan un registro gratis** sin cuenta.",
          "**Quien tiene un modelo local** y quiere sugerencias sin proveedor en la nube."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            "Aplicación": "[Pajdo](/es/power-local-llm/pajdo-review)",
            Plataformas: "iPhone, iPad, Apple Watch",
            "Precio / licencia": "Gratis con Pro de pago / código cerrado",
            "Diferencia principal": "Responde preguntas sobre sueño y corazón, según su desarrollador"
          },
          {
            "Aplicación": "[OpenScribe](/es/power-local-llm/openscribe-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Escribiente médico que redacta notas clínicas"
          }
        ],
        note: "Estas apps resuelven tareas de salud distintas. Consulta precio y plataformas en la página de cada una."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Puede usarlo un fork comercial?",
            a: "El código es AGPL-3.0, por lo que un servicio de red modificado debe ofrecer su fuente. Según el README, solo un fork no comercial puede conservar sin cambios los medios de ejercicios."
          },
          {
            q: "¿Puedo usar openGym sin servidor?",
            a: "Sí. Las apps móviles funcionan solas y guardan en el dispositivo; el servidor se puede conectar después."
          },
          {
            q: "¿Está en español?",
            a: "El README cuenta 27 idiomas y el repositorio incluye un archivo de interfaz en español; los textos de ejercicios están traducidos en la mayoría."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "openGym encaja con quien quiere un diario de entrenamiento gratuito bajo su control, sin IA si lo prefiere. Hay que valorar la licencia aparte de los medios, los datos que recibe un coach en la nube y que autoalojarlo requiere Docker, además de HTTPS para las passkeys del móvil."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[web de openGym](https://opengym.ch) — consultado el 25 de diciembre de 2026",
          "[política de privacidad de openGym](https://opengym.ch/privacy) — consultado el 1 de enero de 2027",
          "[README de openGym](https://github.com/DuarteSantos8/openGym) — consultado el 1 de enero de 2027",
          "[documentación del coach de IA](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md) — consultado el 1 de enero de 2027",
          "[Release 1.4.7](https://github.com/DuarteSantos8/openGym/releases/tag/v1.4.7) — consultado el 1 de enero de 2027",
          "[guía de autoalojamiento](https://github.com/DuarteSantos8/openGym/blob/main/docs/SELF_HOSTING.md) — consultado el 1 de enero de 2027",
          "[App Store](https://apps.apple.com/app/id6822275400) — consultado el 1 de enero de 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Pajdo Análisis](/es/power-local-llm/pajdo-review) — Responde preguntas sobre sueño y corazón, según su desarrollador",
          "[OpenScribe Análisis](/es/power-local-llm/openscribe-review) — Escribiente médico que redacta notas clínicas",
          "[Directorio de software para LLM locales](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Mobile & Edge LLMs",
    title: "openGym, avis : carnet gratuit avec coach IA Ollama",
    seoTitle: "openGym, avis : carnet gratuit avec coach IA Ollama",
    intro: "openGym est un suivi gratuit et open source de musculation et de poids corporel créé par Duarte Santos, avec des applications iPhone, Android et Apple Watch et une version web auto-hébergée. La dernière version, 1.4.7, date du 13 décembre 2026.",
    metaDescription: "Avis openGym : suivi de musculation libre et gratuit sur mobile ou votre serveur, avec un coach IA optionnel qui peut utiliser Ollama. Installation.",
    twitterDescription: "Avis openGym : suivi de musculation libre et gratuit sur mobile ou votre serveur, avec un coach IA optionnel qui peut utiliser Ollama. Installation.",
    audience: "Pratiquants qui veulent garder leur carnet sur leur téléphone ou leur serveur et savoir ce que le coach IA optionnel en fait.",
    readTime: "6 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "openGym avis",
    targetKeywords: [
      "openGym avis",
      "openGym coach IA",
      "openGym Ollama",
      "carnet de musculation auto-hébergé",
      "suivi d’entraînement open source",
      "openGym confidentialité"
    ],
    current_models_mentioned: [
      "Ollama"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "Apple Watch",
      "Android"
    ],
    leadAnswerBlock: "**openGym est un suivi de musculation open source dont le coach IA optionnel peut tourner sur un modèle que vous hébergez, par exemple avec Ollama ou LM Studio, selon sa [documentation](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md).** Il est gratuit et garde votre carnet sur votre téléphone ou votre serveur ; avec une clé cloud, vos données d’entraînement partent chez ce fournisseur.",
    quickAnswerTop: {
      fr: {
        question: "Pourquoi essayer openGym ?",
        answer: "Vous obtenez un carnet de musculation gratuit avec un coach IA optionnel capable d’utiliser un modèle de votre réseau, comme Ollama. Selon le README, une installation par défaut n’appelle aucun service d’IA.",
        bullets: [
          "Aucun compte n’est requis pour les applications mobiles.",
          "Le projet déclare qu’il n’y a ni publicité, ni analyse, ni pistage dans l’application.",
          "Import depuis FitNotes, Strong, Hevy et Apple Health.",
          "Vous validez chaque changement proposé par le coach."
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
        label: "Avant d’installer openGym",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que openGym ?",
        anchor: "what-is-opengym"
      },
      {
        label: "Se procurer le logiciel",
        anchor: "get-it"
      },
      {
        label: "Installer openGym",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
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
        label: "À qui s’adresse-t-il",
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
        label: "À lire aussi",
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
            text: "openGym est un carnet d’entraînement open source qui fonctionne seul sur le téléphone ou se synchronise avec votre serveur."
          },
          {
            type: "plain-terms",
            text: "Vous notez séries et poids, l’application propose les charges suivantes selon des règles fixes, et un coach IA peut être ajouté."
          }
        ],
        items: [
          "Version actuelle : 1.4.7, du 13 décembre 2026.",
          "Prix : gratuit sous AGPL-3.0 ; le projet dit ne rien réserver aux sponsors.",
          "IA : le coach accepte Anthropic, OpenAI, Gemini, MiniMax ou tout endpoint compatible OpenAI, dont Ollama et LM Studio.",
          "Médias : les animations d’exercices ont une licence à part, limitée à openGym.",
          "Auteur : la politique de confidentialité désigne Duarte Santos, Suisse, comme responsable."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas essayé openGym lui-même. Cet avis s’appuie sur le README, la politique de confidentialité, la documentation et la fiche App Store."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer openGym",
        content: "**Décidez d’abord où doivent rester les données et si vous voulez le coach IA.**",
        items: [
          "Licence des médias : les images et animations d’exercices ne sont pas sous AGPL ; selon le README, elles ne peuvent servir que dans openGym.",
          "Limite connue : le coach à clé personnelle de l’application mobile n’accepte le http non chiffré que sur le réseau domestique ; dans le navigateur, il passe par votre serveur.",
          "Attention : avec un fournisseur cloud, la requête contient historique, programme, pesées et objectifs ; records et mensurations sont inclus sauf si vous les désactivez.",
          "Alternatives : [Pajdo](/fr/power-local-llm/pajdo-review) lit les données Apple Health sur les appareils Apple ; [OpenScribe](/fr/power-local-llm/openscribe-review) sert aux notes cliniques, pas à l’entraînement."
        ],
        note: "Cette page ne constitue ni un avis médical ni un conseil d’entraînement."
      },
      overview: {
        id: "what-is-opengym",
        title: "Qu’est-ce que openGym ?",
        content: [
          "**openGym suit la musculation et le poids du corps.** Il planifie des routines, guide les séances avec un chronomètre de repos et calcule les objectifs selon des règles de progression linéaire ou double.",
          "Le README annonce une bibliothèque d’exercices animés, une carte musculaire et 27 langues d’interface. Le code est sur [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Se procurer le logiciel",
        content: [
          "**Les applications mobiles se passent de serveur ; l’auto-hébergement demande Docker.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "iPhone, iPad, Apple Watch",
            "Comment l’obtenir": "[App Store](https://apps.apple.com/app/id6822275400)"
          },
          {
            Option: "Android",
            "Comment l’obtenir": "[APK signé de la dernière version](https://github.com/DuarteSantos8/openGym/releases/latest) ; d’après le README, Google Play était en test fermé"
          },
          {
            Option: "Serveur personnel",
            "Comment l’obtenir": "Docker Compose, voir le [guide d’auto-hébergement](https://github.com/DuarteSantos8/openGym/blob/main/docs/SELF_HOSTING.md)"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[opengym.ch](https://opengym.ch)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/DuarteSantos8/openGym)"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "[opengym.ch/privacy](https://opengym.ch/privacy)"
          }
        ],
        note: "Le README cite trois tailles d’APK, d’environ 315 Mo à environ 760 Mo, selon la résolution des animations."
      },
      setup: {
        id: "setup",
        title: "Installer openGym",
        content: [
          "**Sur téléphone, l’application suffit ; les étapes serveur suivent le README et la documentation du coach.**"
        ],
        numberedItems: [
          "Installez l’application depuis l’[App Store](https://apps.apple.com/app/id6822275400) ou téléchargez l’APK signé de la [dernière version](https://github.com/DuarteSantos8/openGym/releases/latest).",
          "Pour votre propre serveur, exécutez `git clone https://github.com/DuarteSantos8/openGym` → `cd openGym` → `cp .env.example .env` → `docker compose up -d` (Docker avec Compose requis).",
          "Ouvrez `http://localhost:8080` et créez un profil. Pour les passkeys depuis un téléphone, mettez en place HTTPS sur un domaine, avec `RP_ID` et `ORIGIN` correspondants.",
          "Pour le coach côté serveur, devenez administrateur (`FIRST_USER_ADMIN=1` avant le premier profil, ou ajoutez votre identifiant à `ADMIN_UIDS`).",
          "Dans le tableau d’administration, ouvrez la carte AI Coach, choisissez le point d’accès compatible OpenAI, saisissez l’adresse d’Ollama ou de LM Studio, listez les modèles et testez."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Configuration requise",
        content: [
          "**Les prérequis dépendent de la voie choisie.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "Application mobile",
            "Ce que disent les sources": "iOS 15.5+ (watchOS 10.0) ; APK Android ; sans compte"
          },
          {
            "Élément": "Auto-hébergement",
            "Ce que disent les sources": "Docker avec Compose ; HTTPS sur un domaine pour les passkeys depuis le téléphone"
          },
          {
            "Élément": "Coach IA",
            "Ce que disent les sources": "Votre clé API ou un endpoint compatible comme Ollama"
          }
        ],
        note: "Aucune version minimale d’Android n’a été trouvée dans la documentation du projet."
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux",
        content: [
          "**Le coach atteint les modèles locaux par un point d’accès compatible OpenAI, sans clé pour un modèle de votre réseau.**"
        ],
        items: [
          "**Points d’accès cités :** Ollama, LM Studio et vLLM.",
          "**Vitesse sur petite machine :** la documentation indique environ une minute par bilan, à chaud, avec `qwen2.5:3b` sur une VM à 4 cœurs sans GPU.",
          "**Mémoire :** un modèle d’environ 3B en Q4 tient dans 4 Go selon elle, alors qu’un 4B coincé dans cette limite devient très lent.",
          "**Le garder chargé :** elle recommande `OLLAMA_KEEP_ALIVE=-1` et `OLLAMA_NUM_PARALLEL=1`.",
          "**Coach sur le seul téléphone :** le `http://` simple n’est accepté que pour le réseau domestique."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Ces points viennent de la documentation du projet.**"
        ],
        items: [
          "**Séances guidées.** Les charges de la fois précédente sont préremplies et un repos se décompte entre les séries.",
          "**Règles de progression.** Par routine ou exercice, avec l’explication de chaque objectif.",
          "**Coach.** Prépare une semaine de routines, relit le carnet et répond aux questions.",
          "**Export.** Toutes les données en JSON, séances et mesures en CSV.",
          "**Serveur MCP.** Un serveur local optionnel laisse un assistant lire votre historique."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "Suivre une séance guidée avec charges préremplies et minuteur de repos.",
          "Importer l’historique de FitNotes, Strong, Hevy ou les pesées d’Apple Health.",
          "Faire rédiger une semaine de séances par le coach et valider chaque changement.",
          "Exporter tout en JSON, ou les séances et mesures en CSV."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Ouvrir le serveur depuis le téléphone par IP en http :** les passkeys exigent HTTPS ou `localhost`.",
          "**`RP_ID` ou `ORIGIN` différents de l’adresse :** la connexion échoue, et changer `RP_ID` ensuite invalide les passkeys existants.",
          "**Pas de carte AI Coach :** personne n’est encore administrateur.",
          "**Utiliser `docker compose restart` après avoir modifié `.env` :** faites `docker compose up -d`.",
          "**Programmes coupés en cours de réponse :** augmentez le nombre maximal de jetons de sortie dans les réglages avancés."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**La politique de confidentialité, modifiée le 31 octobre 2026, indique que le carnet reste sur le téléphone tant que vous n’activez rien.** Les sorties possibles sont une sauvegarde exportée, un serveur connecté, le coach IA, Apple Health ou Health Connect, la recherche d’adresse du rappel de salle et les vidéos YouTube que vous lancez.",
          "Avant la première requête, le coach demande votre accord et montre le fournisseur et les données. Un modèle de votre réseau n’est pas considéré comme un tiers : aucune demande."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont les déclarations du développeur, pas un audit. Le site opengym.ch compte les visites avec Umami auto-hébergé, sans cookies."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui s’adresse-t-il",
        items: [
          "**Ceux qui veulent leurs données chez eux** et savent maintenir un service Docker.",
          "**Les utilisateurs mobiles cherchant un suivi gratuit** sans compte.",
          "**Les possesseurs d’un modèle local** voulant des suggestions sans fournisseur cloud."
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
            Application: "[Pajdo](/fr/power-local-llm/pajdo-review)",
            Plateformes: "iPhone, iPad, Apple Watch",
            "Prix / licence": "Offre gratuite et Pro payant / code fermé",
            "Différence principale": "Répond à des questions sur le sommeil et le cœur, selon son développeur"
          },
          {
            Application: "[OpenScribe](/fr/power-local-llm/openscribe-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Scribe médical qui rédige des notes cliniques"
          }
        ],
        note: "Ces applications répondent à des besoins de santé différents. Vérifiez prix et plateformes sur la page de chacune."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Un fork commercial est-il possible ?",
            a: "Le code est sous AGPL-3.0 : un service réseau modifié doit fournir ses sources. Selon le README, seul un fork non commercial peut conserver tels quels les médias d’exercices."
          },
          {
            q: "Puis-je l’utiliser sans serveur ?",
            a: "Oui. Les applications mobiles fonctionnent seules et stockent sur l’appareil ; un serveur peut être relié plus tard."
          },
          {
            q: "openGym existe-t-il en français ?",
            a: "Le README compte 27 langues et le dépôt contient un fichier d’interface français ; les textes d’exercices sont traduits pour la plupart."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "openGym convient à qui veut un carnet d’entraînement gratuit et sous son contrôle, y compris sans aucune IA. Restent à peser la licence séparée des médias, les données reçues par un coach cloud et le fait que l’auto-hébergement demande Docker, plus HTTPS pour les passkeys du téléphone."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[site d’openGym](https://opengym.ch) — consulté le 25 décembre 2026",
          "[politique de confidentialité d’openGym](https://opengym.ch/privacy) — consulté le 1 janvier 2027",
          "[README d’openGym](https://github.com/DuarteSantos8/openGym) — consulté le 1 janvier 2027",
          "[documentation du coach IA](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md) — consulté le 1 janvier 2027",
          "[Release 1.4.7](https://github.com/DuarteSantos8/openGym/releases/tag/v1.4.7) — consulté le 1 janvier 2027",
          "[guide d’auto-hébergement](https://github.com/DuarteSantos8/openGym/blob/main/docs/SELF_HOSTING.md) — consulté le 1 janvier 2027",
          "[App Store](https://apps.apple.com/app/id6822275400) — consulté le 1 janvier 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Pajdo Test et analyse](/fr/power-local-llm/pajdo-review) — Répond à des questions sur le sommeil et le cœur, selon son développeur",
          "[OpenScribe Test et analyse](/fr/power-local-llm/openscribe-review) — Scribe médical qui rédige des notes cliniques",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Mobile & Edge LLMs",
    title: "openGymレビュー：Ollama対応AIコーチ",
    seoTitle: "openGymレビュー：Ollama対応AIコーチ",
    intro: "openGymは、Duarte Santos氏による筋トレと体重を記録する無料のオープンソースアプリです。iPhone、Android、Apple Watch向けアプリと、自前で運用するWeb版があります。最新版1.4.7は2026年12月13日に公開されました。",
    metaDescription: "openGymレビュー：スマホや自前サーバーで使える無料のオープンソース筋トレ記録アプリ。任意のAIコーチはOllamaにも接続できます。導入手順と動作要件を解説。",
    twitterDescription: "openGymレビュー：スマホや自前サーバーで使える無料のオープンソース筋トレ記録アプリ。任意のAIコーチはOllamaにも接続できます。導入手順と動作要件を解説。",
    audience: "記録を自分の端末やサーバーに置きたい人で、任意のAIコーチがそのデータをどう扱うか知りたいトレーニーです。",
    readTime: "6分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "openGym レビュー",
    targetKeywords: [
      "openGym レビュー",
      "openGym AIコーチ",
      "openGym Ollama",
      "筋トレ記録 セルフホスト",
      "オープンソース 筋トレアプリ",
      "openGym プライバシー"
    ],
    current_models_mentioned: [
      "Ollama"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "Apple Watch",
      "Android"
    ],
    leadAnswerBlock: "**[ドキュメント](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md)によれば、openGymの任意のAIコーチはOllamaやLM Studioなど自分で運用するモデルで動かせます。** 無料で、記録はスマホか自前サーバーに残ります。クラウド事業者のキーを使う場合、トレーニングデータはその事業者に送られます。",
    quickAnswerTop: {
      ja: {
        question: "openGymを試す理由は何ですか？",
        answer: "無料の筋トレ記録に、Ollamaなど自分のネットワーク内のモデルを使える任意のAIコーチが付きます。READMEによれば、初期状態ではAIサービスを一切呼び出しません。",
        bullets: [
          "スマホアプリにアカウントは不要です。",
          "開発元は広告、解析、追跡がないと説明しています。",
          "FitNotes、Strong、Hevy、Apple Healthから取り込めます。",
          "コーチの提案は本人が承認します。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "クイック回答",
        anchor: "quick-answer"
      },
      {
        label: "openGymをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "openGymとは",
        anchor: "what-is-opengym"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "openGymの導入手順",
        anchor: "setup"
      },
      {
        label: "動作要件",
        anchor: "requirements"
      },
      {
        label: "ローカルモデル",
        anchor: "local-models"
      },
      {
        label: "機能",
        anchor: "key-features"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくある失敗",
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
        label: "競合と代替候補",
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
            text: "openGymは端末単体でも、自分のサーバーと同期しても使えるオープンソースの筋トレ記録アプリです。"
          },
          {
            type: "plain-terms",
            text: "セットと体重を記録すると、決まったルールで次の重量を提示し、希望すればAIコーチも追加できます。"
          }
        ],
        items: [
          "現行版：2026年12月13日の1.4.7。",
          "価格はAGPL-3.0の無料。スポンサー向けの限定機能はないと説明されています。",
          "コーチはAnthropic、OpenAI、Gemini、MiniMax、OllamaやLM Studioを含むOpenAI互換エンドポイントに対応します。",
          "エクササイズの動画像は別ライセンスで、openGym内でのみ使えます。",
          "プライバシーポリシーは管理者としてスイスのDuarte Santos氏を挙げています。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはopenGymを実機で試していません。本レビューはREADME、プライバシーポリシー、ドキュメント、App Storeの掲載情報に基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "openGymをインストールする前に",
        content: "**まずデータの保存先と、AIコーチを使うかを決めましょう。**",
        items: [
          "素材のライセンス：エクササイズの画像とアニメーションはAGPL対象外で、READMEではopenGym内でのみ利用可とされています。",
          "制限：スマホアプリの自前キー方式は、暗号化なしのhttpを家庭内ネットワークのアドレスに限り受け付けます。ブラウザ版はサーバー経由です。",
          "注意：クラウド事業者では履歴、プラン、体重記録、目標が送られ、自己記録と体の計測値もオフにしなければ含まれます。",
          "代替：[Pajdo](/ja/power-local-llm/pajdo-review)はApple端末のヘルスデータを読みます。[OpenScribe](/ja/power-local-llm/openscribe-review)は診療記録向けで、トレーニング用ではありません。"
        ],
        note: "本ページは医療やトレーニングの助言ではありません。"
      },
      overview: {
        id: "what-is-opengym",
        title: "openGymとは",
        content: [
          "**openGymは筋力トレーニングと体重の記録アプリです。** ルーティン作成、休憩タイマー付きの進行、線形やダブルプログレッションなどの目標計算を行います。",
          "READMEによると、アニメーション付きの種目集、筋肉マップ、日本語を含む27言語のUIがあります。ソースは[DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym)です。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**スマホアプリはサーバー不要で、自前運用にはDockerが必要です。**"
        ],
        columns: [
          "項目",
          "入手先・方法"
        ],
        rows: [
          {
            "項目": "iPhone、iPad、Apple Watch",
            "入手先・方法": "[App Store](https://apps.apple.com/app/id6822275400)"
          },
          {
            "項目": "Android",
            "入手先・方法": "[最新リリースの署名済みAPK](https://github.com/DuarteSantos8/openGym/releases/latest)。READMEではGoogle Playはクローズドテスト中でした"
          },
          {
            "項目": "自前サーバー",
            "入手先・方法": "Docker Compose。[セルフホスト手順](https://github.com/DuarteSantos8/openGym/blob/main/docs/SELF_HOSTING.md)を参照"
          },
          {
            "項目": "公式サイト",
            "入手先・方法": "[opengym.ch](https://opengym.ch)"
          },
          {
            "項目": "ソースコード",
            "入手先・方法": "[GitHub](https://github.com/DuarteSantos8/openGym)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先・方法": "[opengym.ch/privacy](https://opengym.ch/privacy)"
          }
        ],
        note: "READMEには約315MBから約760MBまで3種類のAPKがあり、アニメーションの解像度が異なります。"
      },
      setup: {
        id: "setup",
        title: "openGymの導入手順",
        content: [
          "**スマホだけならアプリで足ります。サーバー手順はREADMEとコーチの文書に沿っています。**"
        ],
        numberedItems: [
          "[App Store](https://apps.apple.com/app/id6822275400)からインストールするか、[最新リリース](https://github.com/DuarteSantos8/openGym/releases/latest)の署名済みAPKを入手します。",
          "自前サーバーは`git clone https://github.com/DuarteSantos8/openGym` → `cd openGym` → `cp .env.example .env` → `docker compose up -d`を実行します（Docker Composeが必要）。",
          "`http://localhost:8080`を開いてプロフィールを作成します。スマホでパスキーを使うにはドメインでHTTPSを設定し、`RP_ID`と`ORIGIN`を合わせます。",
          "サーバー側のコーチを使うには管理者になります（最初のプロフィール作成前に`FIRST_USER_ADMIN=1`、またはアカウントIDを`ADMIN_UIDS`に追加）。",
          "管理画面のAI Coachカードで OpenAI互換エンドポイントを選び、OllamaかLM Studioのアドレスを入力してモデル一覧を取得し、テストします。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動作要件",
        content: [
          "**要件は使い方で変わります。**"
        ],
        columns: [
          "要件",
          "資料の記載"
        ],
        rows: [
          {
            "要件": "スマホアプリ",
            "資料の記載": "iOS 15.5以降（watchOS 10.0）、AndroidはAPK、登録不要"
          },
          {
            "要件": "セルフホスト",
            "資料の記載": "DockerとCompose。スマホでパスキーを使うにはドメインのHTTPS"
          },
          {
            "要件": "AIコーチ",
            "資料の記載": "自分のAPIキー、またはOllamaなどの互換エンドポイント"
          }
        ],
        note: "Androidの最低バージョンはプロジェクトの文書で確認できませんでした。"
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル",
        content: [
          "**コーチはOpenAI互換エンドポイントでローカルモデルに接続し、ネットワーク内のモデルならキーは不要です。**"
        ],
        items: [
          "**記載のある接続先：**Ollama、LM Studio、vLLM。",
          "**小型機での速度：**文書では、GPUなし4コアのVMで`qwen2.5:3b`を使うと、ウォーム状態でレビュー1回が約1分とされています。",
          "**メモリ：**3B程度のQ4モデルは4 GBに収まり、4Bを無理に入れると極端に遅くなるとされています。",
          "**常駐させる：**`OLLAMA_KEEP_ALIVE=-1`と`OLLAMA_NUM_PARALLEL=1`が推奨されています。",
          "**スマホ単体のコーチ：**平文の`http://`は家庭内ネットワークのアドレスに限られます。"
        ]
      },
      features: {
        id: "key-features",
        title: "機能",
        content: [
          "**以下はプロジェクトのドキュメントに基づきます。**"
        ],
        items: [
          "**ガイド付き実施。** 前回の重量が入力され、セット間に休憩タイマーが動きます。",
          "**漸進ルール。** ルーティンや種目ごとに設定でき、目標の理由が表示されます。",
          "**コーチ。** 1週間分の案を作り、記録を見直し、質問に答えます。",
          "**書き出し。** 全データはJSON、記録と体のデータはCSVです。",
          "**MCPサーバー。** 任意のローカルサーバーで、アシスタントが履歴を参照できます。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "前回の重量が入力済みのガイド付きセッションを休憩タイマーとともに行う。",
          "FitNotes、Strong、Hevy、Apple Healthの体重データを取り込む。",
          "コーチに1週間のメニューを作らせ、変更を一つずつ承認または却下する。",
          "全データをJSONで、トレーニングと体データをCSVで書き出す。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**スマホからIPアドレスとhttpで開く：**パスキーにはHTTPSか`localhost`が必要です。",
          "**`RP_ID`や`ORIGIN`がアドレスと違う：**サインインに失敗します。後から`RP_ID`を変えると既存のパスキーは無効になります。",
          "**AI Coachカードがない：**まだ管理者がいません。",
          "**`.env`編集後に`docker compose restart`を使う：**`docker compose up -d`を使ってください。",
          "**回答が途中で切れる：**詳細設定の最大出力トークンを増やします。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**2026年10月31日更新のプライバシーポリシーは、機能をオンにしない限り記録は端末内に残るとしています。** 外に出る経路は、書き出したバックアップ、接続したサーバー、AIコーチ、Apple HealthやHealth Connect、ジム通知の住所検索、自分で再生するYouTube動画です。",
          "コーチは初回送信の前に事業者とデータ種類を示して確認します。手元ネットワークのモデルは第三者扱いではないため確認は出ません。"
        ],
        callouts: [
          {
            type: "note",
            text: "開発元の説明であり監査結果ではありません。opengym.chは自前運用のCookieなしUmamiで閲覧数を数えています。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**データを自宅に置きたい人**で、Dockerを運用できる人。",
          "**アカウントなしの無料記録アプリ**を探すスマホ利用者。",
          "**ローカルモデルを持つ人**で、クラウドなしの提案がほしい人。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替候補",
        columns: [
          "アプリ",
          "プラットフォーム",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Pajdo](/ja/power-local-llm/pajdo-review)",
            "プラットフォーム": "iPhone, iPad, Apple Watch",
            "価格／ライセンス": "無料版と有料Pro／非公開",
            "主な違い": "開発元によると睡眠と心臓のデータの質問に答えます"
          },
          {
            "アプリ": "[OpenScribe](/ja/power-local-llm/openscribe-review)",
            "プラットフォーム": "Mac, Windows, Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "診療記録を下書きする医療向けスクライブ"
          }
        ],
        note: "これらは異なる健康分野のアプリです。価格と対応環境は各ページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "商用のフォークはできますか？",
            a: "コードはAGPL-3.0で、改変してネット提供する場合はソース公開が必要です。READMEでは素材をそのまま使えるのは非商用フォークのみです。"
          },
          {
            q: "サーバーなしで使えますか？",
            a: "使えます。スマホアプリは単体で動き端末に保存します。後からサーバーに接続できます。"
          },
          {
            q: "日本語の画面はありますか？",
            a: "リポジトリに日本語の言語ファイルがあり、READMEは27言語としています。種目の文章は多くの言語で翻訳されています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "openGymは、自分で管理できる無料の記録帳が欲しい人に向き、AIなしでも使えます。素材が別ライセンスであること、クラウドのコーチが受け取るデータ、自前運用にはDockerと、スマホのパスキーにはHTTPSが必要なことを考慮してください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[openGym公式サイト](https://opengym.ch) — 2026年12月25日に確認",
          "[openGymプライバシーポリシー](https://opengym.ch/privacy) — 2027年1月1日に確認",
          "[openGym README](https://github.com/DuarteSantos8/openGym) — 2027年1月1日に確認",
          "[AIコーチのドキュメント](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md) — 2027年1月1日に確認",
          "[Release 1.4.7](https://github.com/DuarteSantos8/openGym/releases/tag/v1.4.7) — 2027年1月1日に確認",
          "[セルフホストガイド](https://github.com/DuarteSantos8/openGym/blob/main/docs/SELF_HOSTING.md) — 2027年1月1日に確認",
          "[App Store](https://apps.apple.com/app/id6822275400) — 2027年1月1日に確認"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Pajdo レビュー](/ja/power-local-llm/pajdo-review) — 開発元によると睡眠と心臓のデータの質問に答えます",
          "[OpenScribe レビュー](/ja/power-local-llm/openscribe-review) — 診療記録を下書きする医療向けスクライブ",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Mobile & Edge LLMs",
    title: "Análise do openGym: diário grátis com IA via Ollama",
    seoTitle: "Análise do openGym: diário grátis com IA via Ollama",
    intro: "O openGym é um diário gratuito e de código aberto de treino e peso corporal criado por Duarte Santos, com apps para iPhone, Android e Apple Watch e uma versão web auto-hospedada. A versão mais recente, 1.4.7, é de 13 de dezembro de 2026.",
    metaDescription: "Análise do openGym: diário de treino gratuito e de código aberto no celular ou no seu servidor, com treinador de IA opcional que pode usar Ollama.",
    twitterDescription: "Análise do openGym: diário de treino gratuito e de código aberto no celular ou no seu servidor, com treinador de IA opcional que pode usar Ollama.",
    audience: "Quem treina e quer o registro no próprio celular ou servidor e saber o que o treinador de IA opcional faz com ele.",
    readTime: "6 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "openGym análise",
    targetKeywords: [
      "openGym análise",
      "openGym treinador IA",
      "openGym Ollama",
      "diário de treino auto-hospedado",
      "app de treino código aberto",
      "openGym privacidade"
    ],
    current_models_mentioned: [
      "Ollama"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "Apple Watch",
      "Android"
    ],
    leadAnswerBlock: "**O openGym é um diário de treino de código aberto cujo treinador de IA opcional pode rodar em um modelo hospedado por você, por exemplo com Ollama ou LM Studio, segundo a [documentação](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md).** Ele é gratuito e guarda seu diário no celular ou no seu servidor; com uma chave de provedor de nuvem, seus dados de treino vão para esse provedor.",
    quickAnswerTop: {
      pt: {
        question: "Por que experimentar o openGym?",
        answer: "Você tem um diário de treino gratuito com treinador de IA opcional que pode usar um modelo da sua rede, como o Ollama. Segundo o README, uma instalação padrão não chama nenhum serviço de IA.",
        bullets: [
          "Os apps de celular não exigem conta.",
          "O projeto afirma que o app não tem anúncios, análises nem rastreamento.",
          "Importa do FitNotes, Strong, Hevy e Apple Health.",
          "Você aprova cada mudança sugerida pelo treinador."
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
        label: "Antes de instalar o openGym",
        anchor: "before-you-install"
      },
      {
        label: "O que é o openGym?",
        anchor: "what-is-opengym"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o openGym",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Modelos locais",
        anchor: "local-models"
      },
      {
        label: "Recursos",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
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
        label: "Para quem é",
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
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leia também",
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
            text: "O openGym é um diário de treino de código aberto que roda só no celular ou sincroniza com o seu servidor."
          },
          {
            type: "plain-terms",
            text: "Você registra séries e peso, o app sugere as próximas cargas por regras fixas e um treinador de IA pode ser adicionado."
          }
        ],
        items: [
          "Versão atual: 1.4.7, de 13 de dezembro de 2026.",
          "Preço: gratuito sob AGPL-3.0; o projeto diz não reservar nada a patrocinadores.",
          "IA: o treinador aceita Anthropic, OpenAI, Gemini, MiniMax ou qualquer endpoint compatível com OpenAI, inclusive Ollama e LM Studio.",
          "Mídia: as animações de exercícios têm licença separada, para uso só no openGym.",
          "Autor: a política de privacidade cita Duarte Santos, Suíça, como responsável."
        ],
        callouts: [
          {
            type: "note",
            text: "O PromptQuorum não testou o openGym na prática. Esta análise se baseia no README, na política de privacidade, na documentação e na página da App Store."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o openGym",
        content: "**Decida primeiro onde os dados devem ficar e se você quer o treinador de IA.**",
        items: [
          "Licença das mídias: imagens e animações de exercícios não estão sob a AGPL; segundo o README, só podem ser usadas no openGym.",
          "Limite conhecido: o treinador com chave própria no app aceita http sem criptografia só em endereços da rede doméstica; no navegador ele passa pelo seu servidor.",
          "Cuidado: com um provedor na nuvem, o pedido leva histórico, plano, pesagens e metas; recordes e medidas corporais vão junto a menos que você desligue.",
          "Alternativas: o [Pajdo](/pt/power-local-llm/pajdo-review) lê dados do Apple Health em aparelhos Apple; o [OpenScribe](/pt/power-local-llm/openscribe-review) é para notas clínicas, não para treino."
        ],
        note: "Esta página não é orientação médica nem de treino."
      },
      overview: {
        id: "what-is-opengym",
        title: "O que é o openGym?",
        content: [
          "**O openGym registra musculação e peso corporal.** Ele planeja rotinas, conduz as sessões com cronômetro de descanso e calcula metas por regras como progressão linear ou dupla.",
          "O README cita uma biblioteca de exercícios animados, um mapa muscular e 27 idiomas de interface. O código está em [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Os apps de celular dispensam servidor; para auto-hospedar é preciso Docker.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "iPhone, iPad, Apple Watch",
            "Como obter": "[App Store](https://apps.apple.com/app/id6822275400)"
          },
          {
            "Opção": "Android",
            "Como obter": "[APK assinado da última versão](https://github.com/DuarteSantos8/openGym/releases/latest); segundo o README, o Google Play estava em teste fechado"
          },
          {
            "Opção": "Servidor próprio",
            "Como obter": "Docker Compose, veja o [guia de auto-hospedagem](https://github.com/DuarteSantos8/openGym/blob/main/docs/SELF_HOSTING.md)"
          },
          {
            "Opção": "Site",
            "Como obter": "[opengym.ch](https://opengym.ch)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/DuarteSantos8/openGym)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[opengym.ch/privacy](https://opengym.ch/privacy)"
          }
        ],
        note: "O README lista três tamanhos de APK, de cerca de 315 MB a cerca de 760 MB, que mudam na resolução das animações."
      },
      setup: {
        id: "setup",
        title: "Como instalar o openGym",
        content: [
          "**No celular basta o app; os passos do servidor seguem o README e a documentação do treinador.**"
        ],
        numberedItems: [
          "Instale o app pela [App Store](https://apps.apple.com/app/id6822275400) ou baixe o APK assinado da [versão mais recente](https://github.com/DuarteSantos8/openGym/releases/latest).",
          "Para o seu servidor, rode `git clone https://github.com/DuarteSantos8/openGym` → `cd openGym` → `cp .env.example .env` → `docker compose up -d` (é preciso Docker com Compose).",
          "Abra `http://localhost:8080` e crie um perfil. Para passkeys no celular, configure HTTPS em um domínio, com `RP_ID` e `ORIGIN` correspondentes.",
          "Para o treinador no servidor, torne-se administrador (`FIRST_USER_ADMIN=1` antes do primeiro perfil, ou adicione seu ID a `ADMIN_UIDS`).",
          "No painel de administração abra o cartão AI Coach, escolha o endpoint compatível com OpenAI, informe o endereço do Ollama ou LM Studio, liste os modelos e teste."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Os requisitos dependem do caminho escolhido.**"
        ],
        columns: [
          "Item",
          "O que as fontes dizem"
        ],
        rows: [
          {
            Item: "App de celular",
            "O que as fontes dizem": "iOS 15.5+ (watchOS 10.0); APK Android; sem conta"
          },
          {
            Item: "Auto-hospedagem",
            "O que as fontes dizem": "Docker com Compose; HTTPS em um domínio para usar passkeys pelo celular"
          },
          {
            Item: "Treinador de IA",
            "O que as fontes dizem": "Sua chave de API ou um endpoint compatível como o Ollama"
          }
        ],
        note: "Não foi encontrada uma versão mínima de Android na documentação do projeto."
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais",
        content: [
          "**O treinador acessa modelos locais por um endpoint compatível com OpenAI, sem chave para um modelo da sua rede.**"
        ],
        items: [
          "**Endpoints citados:** Ollama, LM Studio e vLLM.",
          "**Velocidade em máquina pequena:** a documentação informa cerca de um minuto por análise, já aquecido, com `qwen2.5:3b` em uma VM de 4 núcleos sem GPU.",
          "**Memória:** segundo ela, um modelo de cerca de 3B em Q4 cabe em 4 GB, enquanto um de 4B nesse limite fica muito lento.",
          "**Manter carregado:** recomenda `OLLAMA_KEEP_ALIVE=-1` e `OLLAMA_NUM_PARALLEL=1`.",
          "**Treinador só no celular:** `http://` simples vale apenas para a rede doméstica."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**Estas informações vêm da documentação do projeto.**"
        ],
        items: [
          "**Sessões guiadas.** As cargas anteriores vêm preenchidas e há descanso entre as séries.",
          "**Regras de progressão.** Por rotina ou exercício, com explicação de cada meta.",
          "**Treinador.** Monta uma semana de rotinas, revisa o registro e responde perguntas.",
          "**Exportação.** Todos os dados em JSON; treinos e medidas em CSV.",
          "**Servidor MCP.** Um servidor local opcional deixa um assistente ler seu histórico."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "Fazer um treino guiado com cargas preenchidas e cronômetro de descanso.",
          "Importar o histórico do FitNotes, Strong, Hevy ou os pesos exportados do Apple Health.",
          "Pedir ao treinador uma semana de treinos e aprovar ou recusar cada mudança.",
          "Exportar tudo em JSON, ou treinos e medidas em CSV."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Abrir o servidor pelo celular via IP em http:** passkeys exigem HTTPS ou `localhost`.",
          "**`RP_ID` ou `ORIGIN` diferentes do endereço:** o login falha, e mudar `RP_ID` depois invalida as passkeys existentes.",
          "**Sem o cartão AI Coach:** ainda não há administrador.",
          "**Usar `docker compose restart` após editar o `.env`:** use `docker compose up -d`.",
          "**Planos cortados no meio da resposta:** aumente o máximo de tokens de saída nas configurações avançadas."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**A política de privacidade, alterada em 31 de outubro de 2026, diz que o registro fica no celular enquanto você não ligar nada.** As saídas são um backup exportado, um servidor conectado, o treinador de IA, o Apple Health ou o Health Connect, a busca de endereço do lembrete de academia e vídeos do YouTube que você tocar.",
          "Antes do primeiro pedido o treinador pergunta e mostra o provedor e os dados. Um modelo na sua rede não conta como terceiro, então não aparece aviso."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do desenvolvedor, não uma auditoria. O site opengym.ch conta visitas com Umami auto-hospedado, sem cookies."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é",
        items: [
          "**Quem quer os dados em casa** e consegue manter um serviço Docker.",
          "**Usuários de celular que procuram um diário grátis** sem conta.",
          "**Quem tem um modelo local** e quer sugestões sem provedor na nuvem."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            Aplicativo: "[Pajdo](/pt/power-local-llm/pajdo-review)",
            Plataformas: "iPhone, iPad, Apple Watch",
            "Preço / licença": "Grátis com Pro pago / código fechado",
            "Principal diferença": "Responde perguntas sobre sono e coração, segundo o desenvolvedor"
          },
          {
            Aplicativo: "[OpenScribe](/pt/power-local-llm/openscribe-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Escriba médico que redige notas clínicas"
          }
        ],
        note: "Esses apps resolvem tarefas de saúde diferentes. Confira preço e plataformas na página de cada um."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Um fork comercial pode usar?",
            a: "O código é AGPL-3.0, então um serviço de rede modificado precisa oferecer a fonte. Segundo o README, só um fork não comercial pode manter as mídias de exercícios sem alteração."
          },
          {
            q: "Dá para usar sem servidor?",
            a: "Sim. Os apps funcionam sozinhos e salvam no aparelho; um servidor pode ser ligado depois."
          },
          {
            q: "Há interface em português?",
            a: "O README conta 27 idiomas e o repositório tem um arquivo em português do Brasil; os textos dos exercícios estão traduzidos na maioria deles."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O openGym serve a quem quer um diário de treino gratuito sob seu controle, sem IA se preferir. Vale pesar a licença separada das mídias, os dados que um treinador na nuvem recebe e o fato de a auto-hospedagem exigir Docker, além de HTTPS para passkeys no celular."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[site do openGym](https://opengym.ch) — consultado em 25 de dezembro de 2026",
          "[política de privacidade do openGym](https://opengym.ch/privacy) — consultado em 1 de janeiro de 2027",
          "[README do openGym](https://github.com/DuarteSantos8/openGym) — consultado em 1 de janeiro de 2027",
          "[documentação do treinador de IA](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md) — consultado em 1 de janeiro de 2027",
          "[Release 1.4.7](https://github.com/DuarteSantos8/openGym/releases/tag/v1.4.7) — consultado em 1 de janeiro de 2027",
          "[guia de auto-hospedagem](https://github.com/DuarteSantos8/openGym/blob/main/docs/SELF_HOSTING.md) — consultado em 1 de janeiro de 2027",
          "[App Store](https://apps.apple.com/app/id6822275400) — consultado em 1 de janeiro de 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Pajdo Análise](/pt/power-local-llm/pajdo-review) — Responde perguntas sobre sono e coração, segundo o desenvolvedor",
          "[OpenScribe Análise](/pt/power-local-llm/openscribe-review) — Escriba médico que redige notas clínicas",
          "[Diretório de software para LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Mobile & Edge LLMs",
    title: "مراجعة openGym: سجل تمارين مع مدرب Ollama",
    seoTitle: "مراجعة openGym: سجل تمارين مع مدرب Ollama",
    intro: "openGym سجل مجاني مفتوح المصدر لتمارين القوة ووزن الجسم من تطوير Duarte Santos، مع تطبيقات لـ iPhone وAndroid وApple Watch ونسخة ويب تستضيفها بنفسك. صدر أحدث إصدار 1.4.7 في 13 ديسمبر 2026.",
    metaDescription: "مراجعة openGym: سجل تمارين مجاني مفتوح المصدر على الهاتف أو خادمك، مع مدرب ذكاء اصطناعي اختياري يمكنه استخدام Ollama. خطوات التثبيت والمتطلبات.",
    twitterDescription: "مراجعة openGym: سجل تمارين مجاني مفتوح المصدر على الهاتف أو خادمك، مع مدرب ذكاء اصطناعي اختياري يمكنه استخدام Ollama. خطوات التثبيت والمتطلبات.",
    audience: "من يريد إبقاء سجل تمارينه على هاتفه أو خادمه ومعرفة ما يفعله مدرب الذكاء الاصطناعي الاختياري به.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة openGym",
    targetKeywords: [
      "مراجعة openGym",
      "مدرب ذكاء اصطناعي openGym",
      "openGym مع Ollama",
      "تطبيق تمارين ذاتي الاستضافة",
      "سجل تمارين مفتوح المصدر",
      "خصوصية openGym"
    ],
    current_models_mentioned: [
      "Ollama"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "Apple Watch",
      "Android"
    ],
    leadAnswerBlock: "**بحسب [التوثيق](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md)، يمكن لمدرب الذكاء الاصطناعي الاختياري في openGym العمل على نموذج تستضيفه بنفسك، مثلًا عبر Ollama أو LM Studio.** التطبيق مجاني ويحفظ سجلك على هاتفك أو خادمك؛ أما مع مفتاح مزود سحابي فتذهب بيانات تمارينك إلى ذلك المزود.",
    quickAnswerTop: {
      ar: {
        question: "لماذا تجرّب openGym؟",
        answer: "تحصل على سجل تمارين مجاني مع مدرب اختياري يمكنه استخدام نموذج داخل شبكتك مثل Ollama. ويقول README إن التثبيت الافتراضي لا يستدعي أي خدمة ذكاء اصطناعي.",
        bullets: [
          "تطبيقات الهاتف لا تحتاج إلى حساب.",
          "يقول المشروع إن التطبيق خالٍ من الإعلانات والتحليلات والتتبع.",
          "يستورد من FitNotes وStrong وHevy وApple Health.",
          "توافق على كل تغيير يقترحه المدرب."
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
        label: "قبل تثبيت openGym",
        anchor: "before-you-install"
      },
      {
        label: "ما هو openGym؟",
        anchor: "what-is-opengym"
      },
      {
        label: "كيفية الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "طريقة تثبيت openGym",
        anchor: "setup"
      },
      {
        label: "المتطلبات",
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
        anchor: "usage-examples"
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
        label: "مقالات ذات صلة",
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
            text: "openGym سجل تمارين مفتوح المصدر يعمل على الهاتف وحده أو يتزامن مع خادم تستضيفه."
          },
          {
            type: "plain-terms",
            text: "تسجل المجموعات ووزن الجسم، ويقترح التطبيق الأوزان التالية بقواعد ثابتة، ويمكن إضافة مدرب ذكاء اصطناعي."
          }
        ],
        items: [
          "الإصدار الحالي: 1.4.7 بتاريخ 13 ديسمبر 2026.",
          "السعر: مجاني بترخيص AGPL-3.0، ويقول المشروع إنه لا يحجب شيئًا لصالح الرعاة.",
          "المدرب يدعم Anthropic وOpenAI وGemini وMiniMax أو أي نقطة متوافقة مع OpenAI، ومنها Ollama وLM Studio.",
          "صور التمارين المتحركة مرخصة على حدة للاستخدام داخل openGym فقط.",
          "تسمي سياسة الخصوصية Duarte Santos من سويسرا مسؤولًا عن البيانات."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يختبر PromptQuorum تطبيق openGym عمليًا. تستند هذه المراجعة إلى README وسياسة الخصوصية والتوثيق وصفحة App Store."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت openGym",
        content: "**قرر أولًا أين تبقى بياناتك وهل تريد المدرب أصلًا.**",
        items: [
          "رخصة الوسائط: صور التمارين ورسومها المتحركة لا تخضع لـ AGPL، ويقول README إنها للاستخدام في openGym فقط.",
          "قيد معروف: مدرب المفتاح الخاص في تطبيق الهاتف يقبل http غير المشفر لعناوين الشبكة المنزلية فقط، وفي المتصفح يعمل عبر خادمك.",
          "انتبه: مع مزود سحابي يشمل الطلب السجل والخطة وقياسات الوزن والأهداف، وتُضم الأرقام القياسية ومقاسات الجسم ما لم تعطلها.",
          "البدائل: يقرأ [Pajdo](/ar/power-local-llm/pajdo-review) بيانات Apple Health على أجهزة Apple، أما [OpenScribe](/ar/power-local-llm/openscribe-review) فللملاحظات السريرية لا للتمارين."
        ],
        note: "هذه الصفحة ليست نصيحة طبية ولا تدريبية."
      },
      overview: {
        id: "what-is-opengym",
        title: "ما هو openGym؟",
        content: [
          "**openGym سجل لتمارين المقاومة ووزن الجسم.** يخطط الجداول ويقود الحصص بمؤقت للراحة ويحسب الأهداف بقواعد تدرج خطي أو مزدوج.",
          "يذكر README مكتبة تمارين برسوم متحركة وخريطة عضلات و27 لغة للواجهة. الشيفرة في [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: [
          "**تطبيقات الهاتف لا تحتاج إلى خادم، أما الاستضافة الذاتية فتحتاج إلى Docker.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "iPhone وiPad وApple Watch",
            "طريقة الحصول": "[App Store](https://apps.apple.com/app/id6822275400)"
          },
          {
            "الخيار": "Android",
            "طريقة الحصول": "[ملف APK موقّع من أحدث إصدار](https://github.com/DuarteSantos8/openGym/releases/latest)، وكان Google Play في اختبار مغلق حسب README"
          },
          {
            "الخيار": "خادمك",
            "طريقة الحصول": "Docker Compose، راجع [دليل الاستضافة الذاتية](https://github.com/DuarteSantos8/openGym/blob/main/docs/SELF_HOSTING.md)"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[opengym.ch](https://opengym.ch)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub](https://github.com/DuarteSantos8/openGym)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[opengym.ch/privacy](https://opengym.ch/privacy)"
          }
        ],
        note: "يذكر README ثلاثة أحجام لملف APK من نحو 315 ميغابايت إلى نحو 760 ميغابايت تختلف في دقة الرسوم."
      },
      setup: {
        id: "setup",
        title: "طريقة تثبيت openGym",
        content: [
          "**على الهاتف يكفي التطبيق، وخطوات الخادم تتبع README وتوثيق المدرب.**"
        ],
        numberedItems: [
          "ثبّت التطبيق من [App Store](https://apps.apple.com/app/id6822275400) أو نزّل ملف APK الموقّع من [أحدث إصدار](https://github.com/DuarteSantos8/openGym/releases/latest).",
          "لخادمك الخاص نفّذ `git clone https://github.com/DuarteSantos8/openGym` → `cd openGym` → `cp .env.example .env` → `docker compose up -d` (يلزم Docker مع Compose).",
          "افتح `http://localhost:8080` وأنشئ ملفًا شخصيًا. لاستخدام مفاتيح المرور من الهاتف أعدّ HTTPS على نطاق مع تطابق `RP_ID` و`ORIGIN`.",
          "لمدرب الخادم اجعل نفسك مشرفًا (`FIRST_USER_ADMIN=1` قبل أول ملف، أو أضف معرّف حسابك إلى `ADMIN_UIDS`).",
          "في لوحة الإدارة افتح بطاقة AI Coach واختر نقطة الوصول المتوافقة مع OpenAI وأدخل عنوان Ollama أو LM Studio ثم اعرض النماذج واختبر."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**تختلف المتطلبات حسب الطريقة التي تختارها.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "تطبيق الهاتف",
            "ما تقوله المصادر": "iOS 15.5+ (watchOS 10.0) وAPK لنظام Android دون حساب"
          },
          {
            "البند": "الاستضافة الذاتية",
            "ما تقوله المصادر": "Docker مع Compose، وHTTPS على نطاق لاستخدام passkeys من الهاتف"
          },
          {
            "البند": "المدرب",
            "ما تقوله المصادر": "مفتاح API خاص بك أو نقطة متوافقة مثل Ollama"
          }
        ],
        note: "لم يُعثر في توثيق المشروع على حد أدنى لإصدار Android."
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**يصل المدرب إلى النماذج المحلية عبر نقطة وصول متوافقة مع OpenAI دون مفتاح للنموذج داخل شبكتك.**"
        ],
        items: [
          "**نقاط الوصول المذكورة:** Ollama وLM Studio وvLLM.",
          "**السرعة على جهاز صغير:** يذكر التوثيق نحو دقيقة لكل مراجعة بعد التهيئة مع `qwen2.5:3b` على آلة افتراضية بأربع أنوية دون GPU.",
          "**الذاكرة:** يقول إن نموذجًا بحجم 3B تقريبًا بصيغة Q4 يتسع في 4 GB، بينما يبطؤ نموذج 4B المحشور في الحد نفسه بشدة.",
          "**إبقاؤه محمّلًا:** يوصي بضبط `OLLAMA_KEEP_ALIVE=-1` و`OLLAMA_NUM_PARALLEL=1`.",
          "**المدرب على الهاتف وحده:** يقبل `http://` غير المشفر لعناوين الشبكة المنزلية فقط."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**هذه المعلومات من توثيق المشروع.**"
        ],
        items: [
          "**حصص موجهة.** تظهر أوزان المرة السابقة ويعمل مؤقت راحة بين المجموعات.",
          "**قواعد التدرج.** لكل جدول أو تمرين مع تفسير كل هدف.",
          "**المدرب.** يقترح جدولًا أسبوعيًا ويراجع السجل ويجيب عن الأسئلة.",
          "**التصدير.** كل البيانات بصيغة JSON، والتمارين والقياسات بصيغة CSV.",
          "**خادم MCP.** خادم محلي اختياري يتيح لمساعد قراءة سجلك."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "نفّذ جلسة موجّهة بأوزان معبّأة من المرة السابقة مع مؤقت للراحة.",
          "استورد سجلك من FitNotes أو Strong أو Hevy أو أوزان Apple Health.",
          "اطلب من المدرب أسبوعًا من البرامج ووافق على كل تغيير أو ارفضه.",
          "صدّر كل البيانات بصيغة JSON أو التمارين وبيانات الجسم بصيغة CSV."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**فتح الخادم من الهاتف بعنوان IP عبر http:** تتطلب مفاتيح المرور HTTPS أو `localhost`.",
          "**عدم تطابق `RP_ID` أو `ORIGIN` مع العنوان:** يفشل تسجيل الدخول، وتغيير `RP_ID` لاحقًا يُبطل المفاتيح الحالية.",
          "**غياب بطاقة AI Coach:** لا يوجد مشرف بعد.",
          "**استخدام `docker compose restart` بعد تعديل `.env`:** استخدم `docker compose up -d`.",
          "**انقطاع الخطة في منتصف الرد:** ارفع الحد الأقصى لرموز الإخراج في الإعدادات المتقدمة."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تقول سياسة الخصوصية، المعدلة في 31 أكتوبر 2026، إن السجل يبقى على الهاتف ما لم تُشغّل شيئًا.** مسارات الخروج: نسخة احتياطية تصدّرها، وخادم تربطه، والمدرب، وApple Health أو Health Connect، والبحث عن عنوان تذكير النادي، وفيديوهات YouTube التي تضغطها.",
          "يطلب المدرب موافقتك قبل أول طلب ويعرض المزود ونوع البيانات. ولا يُعد النموذج في شبكتك طرفًا ثالثًا فلا يظهر الطلب."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه تصريحات المطوّر وليست نتيجة تدقيق. يحصي موقع opengym.ch الزيارات بأداة Umami مستضافة ذاتيًا دون ملفات تعريف ارتباط."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**من يريد بياناته في منزله** ويستطيع تشغيل خدمة Docker.",
          "**مستخدمو الهاتف الباحثون عن سجل مجاني** دون حساب.",
          "**من لديه نموذج محلي** ويريد اقتراحات دون مزود سحابي."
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
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[Pajdo](/ar/power-local-llm/pajdo-review)",
            "المنصات": "iPhone, iPad, Apple Watch",
            "السعر / الترخيص": "خطة مجانية وأخرى مدفوعة / مغلق المصدر",
            "الفرق الأساسي": "يجيب عن أسئلة النوم والقلب وفق مطوره"
          },
          {
            "التطبيق": "[OpenScribe](/ar/power-local-llm/openscribe-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "كاتب طبي يصوغ الملاحظات السريرية"
          }
        ],
        note: "تخدم هذه التطبيقات أغراضًا صحية مختلفة. تحقق من السعر والمنصات في صفحة كل منها."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يصلح لنسخة تجارية معدلة؟",
            a: "الشيفرة بترخيص AGPL-3.0، فعلى الخدمة الشبكية المعدلة إتاحة مصدرها. ويقول README إن النسخ غير التجارية وحدها تُبقي وسائط التمارين دون تعديل."
          },
          {
            q: "هل يعمل دون خادم؟",
            a: "نعم. تعمل تطبيقات الهاتف وحدها وتحفظ على الجهاز، ويمكن ربط خادم لاحقًا."
          },
          {
            q: "هل تتوفر واجهة عربية؟",
            a: "يذكر README 27 لغة منها العربية من اليمين إلى اليسار، ونصوص التمارين مترجمة في معظمها."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب openGym من يريد سجل تمارين مجانيًا تحت سيطرته، ويمكنه العمل دون ذكاء اصطناعي إطلاقًا. وازن بين رخصة الوسائط المنفصلة، والبيانات التي يتلقاها المدرب السحابي، وكون الاستضافة الذاتية تتطلب Docker، إضافة إلى HTTPS لمفاتيح المرور من الهاتف."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع openGym](https://opengym.ch) — اطُّلع عليه في 25 ديسمبر 2026",
          "[سياسة خصوصية openGym](https://opengym.ch/privacy) — اطُّلع عليه في 1 يناير 2027",
          "[ملف README](https://github.com/DuarteSantos8/openGym) — اطُّلع عليه في 1 يناير 2027",
          "[توثيق مدرب الذكاء الاصطناعي](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md) — اطُّلع عليه في 1 يناير 2027",
          "[Release 1.4.7](https://github.com/DuarteSantos8/openGym/releases/tag/v1.4.7) — اطُّلع عليه في 1 يناير 2027",
          "[دليل الاستضافة الذاتية](https://github.com/DuarteSantos8/openGym/blob/main/docs/SELF_HOSTING.md) — اطُّلع عليه في 1 يناير 2027",
          "[App Store](https://apps.apple.com/app/id6822275400) — اطُّلع عليه في 1 يناير 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "مقالات ذات صلة",
        items: [
          "[Pajdo مراجعة](/ar/power-local-llm/pajdo-review) — يجيب عن أسئلة النوم والقلب وفق مطوره",
          "[OpenScribe مراجعة](/ar/power-local-llm/openscribe-review) — كاتب طبي يصوغ الملاحظات السريرية",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Mobile & Edge LLMs",
    title: "openGym 评测：支持 Ollama 的健身记录",
    seoTitle: "openGym 评测：支持 Ollama 的健身记录",
    intro: "openGym 是 Duarte Santos 开发的免费开源力量训练与体重记录应用，提供 iPhone、Android 和 Apple Watch 应用，以及可自托管的网页版。最新版本 1.4.7 发布于 2026 年 12 月 13 日。",
    metaDescription: "openGym 评测：免费开源的力量训练记录应用，可用手机或自建服务器，可选的 AI 教练支持接入 Ollama 本地模型。本文介绍安装步骤、本地模型与系统要求。",
    twitterDescription: "openGym 评测：免费开源的力量训练记录应用，可用手机或自建服务器，可选的 AI 教练支持接入 Ollama 本地模型。本文介绍安装步骤、本地模型与系统要求。",
    audience: "希望训练记录留在自己手机或服务器上，并想知道可选 AI 教练如何使用这些数据的训练者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "openGym 评测",
    targetKeywords: [
      "openGym 评测",
      "openGym AI 教练",
      "openGym Ollama",
      "自建健身记录",
      "开源训练记录应用",
      "openGym 隐私"
    ],
    current_models_mentioned: [
      "Ollama"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "Apple Watch",
      "Android"
    ],
    leadAnswerBlock: "**据其[文档](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md)，openGym 可选的 AI 教练能运行在你自己托管的模型上，例如 Ollama 或 LM Studio。** 它免费使用，记录保存在手机或自己的服务器上；若使用云服务商密钥，训练数据会发送给该服务商。",
    quickAnswerTop: {
      zh: {
        question: "openGym 值得一试的理由是什么？",
        answer: "你得到一个免费的训练日志，外加一个可选的 AI 教练，可使用自己网络内的模型（如 Ollama）。README 称默认安装不会调用任何 AI 服务。",
        bullets: [
          "手机应用无需账号。",
          "开发者称应用内没有广告、统计或跟踪。",
          "可从 FitNotes、Strong、Hevy 和 Apple Health 导入。",
          "教练提出的每项改动都需你确认。"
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
        label: "安装 openGym 之前",
        anchor: "before-you-install"
      },
      {
        label: "openGym 是什么？",
        anchor: "what-is-opengym"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何安装 openGym",
        anchor: "setup"
      },
      {
        label: "系统要求",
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
        anchor: "usage-examples"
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
        label: "适合谁用",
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
        label: "总结",
        anchor: "verdict"
      },
      {
        label: "资料来源",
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
            text: "openGym 是开源训练记录应用，可只在手机运行，也可与自建服务器同步。"
          },
          {
            type: "plain-terms",
            text: "你记录组数和体重，应用按固定规则给出下次重量，需要时再接入 AI 教练。"
          }
        ],
        items: [
          "当前版本：1.4.7（2026 年 12 月 13 日）。",
          "价格：AGPL-3.0 免费，项目称不为赞助者保留任何功能。",
          "教练支持 Anthropic、OpenAI、Gemini、MiniMax 或任何兼容 OpenAI 的端点，包括 Ollama 和 LM Studio。",
          "动作动画另行授权，仅限在 openGym 中使用。",
          "隐私政策写明控制者为瑞士的 Duarte Santos。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 openGym 进行实机体验。本评测依据 README、隐私政策、文档和 App Store 页面。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 openGym 之前",
        content: "**先决定数据放在哪里，以及是否需要 AI 教练。**",
        items: [
          "素材许可：动作图片和动画不适用 AGPL，README 称只能在 openGym 中使用。",
          "已知限制：手机端自带密钥模式仅对家庭网络地址接受未加密 http；浏览器版由服务器调用教练。",
          "注意：使用云端服务商时，请求包含训练历史、计划、称重和目标；个人纪录和身体围度若未关闭也会包含。",
          "替代选择：[Pajdo](/zh/power-local-llm/pajdo-review) 在苹果设备上读取健康数据；[OpenScribe](/zh/power-local-llm/openscribe-review) 用于临床记录而非训练。"
        ],
        note: "本页不构成医疗或训练建议。"
      },
      overview: {
        id: "what-is-opengym",
        title: "openGym 是什么？",
        content: [
          "**openGym 记录力量训练和体重。** 它可制定计划、带休息计时引导训练，并按线性或双重递进等规则计算目标。",
          "README 列出带动画的动作库、肌肉图和含中文在内的 27 种界面语言。源码在 [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym)。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**手机应用无需服务器，自建则需要 Docker。**"
        ],
        columns: [
          "选项",
          "获取途径"
        ],
        rows: [
          {
            "选项": "iPhone、iPad、Apple Watch",
            "获取途径": "[App Store](https://apps.apple.com/app/id6822275400)"
          },
          {
            "选项": "Android",
            "获取途径": "[最新版本的签名 APK](https://github.com/DuarteSantos8/openGym/releases/latest)；README 称 Google Play 处于封闭测试"
          },
          {
            "选项": "自建服务器",
            "获取途径": "Docker Compose，见[自建指南](https://github.com/DuarteSantos8/openGym/blob/main/docs/SELF_HOSTING.md)"
          },
          {
            "选项": "官方网站",
            "获取途径": "[opengym.ch](https://opengym.ch)"
          },
          {
            "选项": "源代码",
            "获取途径": "[GitHub](https://github.com/DuarteSantos8/openGym)"
          },
          {
            "选项": "隐私政策",
            "获取途径": "[opengym.ch/privacy](https://opengym.ch/privacy)"
          }
        ],
        note: "README 列出约 315MB 到约 760MB 的三种 APK，区别在动画分辨率。"
      },
      setup: {
        id: "setup",
        title: "如何安装 openGym",
        content: [
          "**只用手机装应用即可；服务器步骤依据 README 和教练文档。**"
        ],
        numberedItems: [
          "从 [App Store](https://apps.apple.com/app/id6822275400) 安装，或从[最新版本](https://github.com/DuarteSantos8/openGym/releases/latest)下载签名 APK。",
          "自建服务器执行 `git clone https://github.com/DuarteSantos8/openGym` → `cd openGym` → `cp .env.example .env` → `docker compose up -d`（需要 Docker Compose）。",
          "打开 `http://localhost:8080` 创建个人档案。手机使用通行密钥需在域名上配置 HTTPS，并让 `RP_ID` 与 `ORIGIN` 一致。",
          "使用服务器端教练需先成为管理员（在创建首个档案前设 `FIRST_USER_ADMIN=1`，或把账号 ID 加入 `ADMIN_UIDS`）。",
          "在管理面板打开 AI Coach 卡片，选择 OpenAI 兼容端点，填入 Ollama 或 LM Studio 地址，列出模型并测试。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "系统要求",
        content: [
          "**要求取决于使用方式。**"
        ],
        columns: [
          "项目",
          "资料的说法"
        ],
        rows: [
          {
            "项目": "手机应用",
            "资料的说法": "iOS 15.5+（watchOS 10.0）；Android APK；无需账号"
          },
          {
            "项目": "自建部署",
            "资料的说法": "Docker 与 Compose；手机使用通行密钥需域名 HTTPS"
          },
          {
            "项目": "AI 教练",
            "资料的说法": "自己的 API 密钥，或 Ollama 等兼容端点"
          }
        ],
        note: "项目文档中未找到最低 Android 版本。"
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**教练通过 OpenAI 兼容端点连接本地模型，局域网内的模型无需密钥。**"
        ],
        items: [
          "**文档列出的端点：**Ollama、LM Studio 和 vLLM。",
          "**小型设备速度：**文档称在无 GPU 的 4 核虚拟机上用 `qwen2.5:3b`，预热后一次复盘约一分钟。",
          "**内存：**约 3B 的 Q4 模型可放进 4 GB，而硬塞 4B 模型会慢得几乎无法使用。",
          "**保持常驻：**建议设置 `OLLAMA_KEEP_ALIVE=-1` 和 `OLLAMA_NUM_PARALLEL=1`。",
          "**仅手机端教练：**明文 `http://` 只支持家庭网络内的地址。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**以下内容来自项目文档。**"
        ],
        items: [
          "**引导训练。** 自动填入上次重量，组间运行休息计时。",
          "**递进规则。** 按计划或动作设置，并解释每个目标。",
          "**教练。** 草拟一周计划、复盘记录并回答问题。",
          "**导出。** 全部数据为 JSON，训练与身体数据为 CSV。",
          "**MCP 服务器。** 可选的本地服务器让助手读取训练历史。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "进行引导式训练，重量按上次自动填入，并有组间计时。",
          "从 FitNotes、Strong、Hevy 或 Apple Health 体重导出导入历史。",
          "让教练起草一周训练计划，逐条批准或拒绝修改。",
          "把全部数据导出为 JSON，或把训练和身体数据导出为 CSV。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**手机用 IP 和 http 访问服务器：**通行密钥需要 HTTPS 或 `localhost`。",
          "**`RP_ID` 或 `ORIGIN` 与地址不符：**登录会失败；以后更改 `RP_ID` 会使现有通行密钥失效。",
          "**没有 AI Coach 卡片：**尚无管理员。",
          "**修改 `.env` 后用 `docker compose restart`：**应使用 `docker compose up -d`。",
          "**回答中途被截断：**在教练高级设置中调高最大输出令牌数。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**2026年10月31日修订的隐私政策称，只要你不开启功能，记录就留在手机上。** 对外途径包括导出的备份、连接的服务器、AI 教练、Apple Health 或 Health Connect、健身房提醒的地址搜索，以及你点开的 YouTube 视频。",
          "首次请求前教练会征询同意并显示服务商和数据类型。局域网内的模型不算第三方，因此不弹出提示。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上为开发者声明，并非审计结论。opengym.ch 网站用自建、无 Cookie 的 Umami 统计访问量。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁用",
        items: [
          "**想把数据留在家里**、能维护 Docker 服务的人。",
          "**寻找无账号免费记录工具**的手机用户。",
          "**拥有本地模型**、希望不经云端获得建议的人。"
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
            "应用": "[Pajdo](/zh/power-local-llm/pajdo-review)",
            "平台": "iPhone, iPad, Apple Watch",
            "价格／许可证": "免费版加付费 Pro／闭源",
            "主要区别": "据开发者称可回答睡眠和心脏数据问题"
          },
          {
            "应用": "[OpenScribe](/zh/power-local-llm/openscribe-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费／MIT",
            "主要区别": "起草临床记录的医疗书记工具"
          }
        ],
        note: "这些应用面向不同的健康场景，价格和平台请在各自页面核对。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "可以做商业分支吗？",
            a: "代码为 AGPL-3.0，修改后以网络服务提供须公开源码。README 称只有非商业分支可原样保留动作素材。"
          },
          {
            q: "没有服务器能用吗？",
            a: "能。手机应用可独立运行并保存在设备上，日后可再连接服务器。"
          },
          {
            q: "有中文界面吗？",
            a: "README 称支持 27 种语言，仓库含简体和繁体中文语言文件，多数语言的动作文字也已翻译。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "总结",
        content: "openGym 适合想要免费且自己掌控训练日志的人，也可以完全不用 AI。需要考虑：素材另行授权、云端教练会收到哪些数据，以及自托管需要 Docker，手机通行密钥还需要 HTTPS。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[openGym 官网](https://opengym.ch) — 2026年12月25日查阅",
          "[openGym 隐私政策](https://opengym.ch/privacy) — 2027 年 1 月 1 日查阅",
          "[openGym README](https://github.com/DuarteSantos8/openGym) — 2027 年 1 月 1 日查阅",
          "[AI 教练文档](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md) — 2027 年 1 月 1 日查阅",
          "[Release 1.4.7](https://github.com/DuarteSantos8/openGym/releases/tag/v1.4.7) — 2027 年 1 月 1 日查阅",
          "[自托管指南](https://github.com/DuarteSantos8/openGym/blob/main/docs/SELF_HOSTING.md) — 2027 年 1 月 1 日查阅",
          "[App Store](https://apps.apple.com/app/id6822275400) — 2027 年 1 月 1 日查阅"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Pajdo 评测](/zh/power-local-llm/pajdo-review) — 据开发者称可回答睡眠和心脏数据问题",
          "[OpenScribe 评测](/zh/power-local-llm/openscribe-review) — 起草临床记录的医疗书记工具",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Mobile & Edge LLMs",
    title: "openGym 리뷰: Ollama AI 코치를 붙이는 운동 기록",
    seoTitle: "openGym 리뷰: Ollama AI 코치를 붙이는 운동 기록",
    intro: "openGym은 Duarte Santos가 만든 무료 오픈 소스 근력 운동·체중 기록 앱입니다. iPhone, Android, Apple Watch 앱과 직접 호스팅하는 웹 버전이 있습니다. 최신 버전 1.4.7은 2026년 12월 13일에 나왔습니다.",
    metaDescription: "openGym 리뷰: 휴대폰이나 내 서버에서 쓰는 무료 오픈 소스 운동 기록 앱입니다. 선택형 AI 코치는 Ollama도 연결됩니다. 설치 방법과 요구 사항을 정리했습니다.",
    twitterDescription: "openGym 리뷰: 휴대폰이나 내 서버에서 쓰는 무료 오픈 소스 운동 기록 앱입니다. 선택형 AI 코치는 Ollama도 연결됩니다. 설치 방법과 요구 사항을 정리했습니다.",
    audience: "기록을 내 휴대폰이나 서버에 두고 싶고 선택형 AI 코치가 데이터를 어떻게 쓰는지 알고 싶은 운동인입니다.",
    readTime: "6분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "openGym 리뷰",
    targetKeywords: [
      "openGym 리뷰",
      "openGym AI 코치",
      "openGym Ollama",
      "셀프 호스팅 운동 기록",
      "오픈소스 운동 앱",
      "openGym 개인정보"
    ],
    current_models_mentioned: [
      "Ollama"
    ],
    current_hardware_mentioned: [
      "iPhone",
      "Apple Watch",
      "Android"
    ],
    leadAnswerBlock: "**[문서](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md)에 따르면 openGym의 선택형 AI 코치는 Ollama나 LM Studio처럼 직접 운영하는 모델로 실행할 수 있습니다.** 무료이며 기록은 휴대폰이나 내 서버에 남습니다. 클라우드 업체 키를 쓰면 운동 데이터가 그 업체로 전송됩니다.",
    quickAnswerTop: {
      ko: {
        question: "openGym을 써 볼 만한 이유는 무엇입니까?",
        answer: "무료 운동 기록에 Ollama 같은 내 네트워크의 모델을 쓸 수 있는 선택형 AI 코치가 더해집니다. README에 따르면 기본 설치는 어떤 AI 서비스도 호출하지 않습니다.",
        bullets: [
          "휴대폰 앱은 계정이 필요 없습니다.",
          "개발자는 앱에 광고, 분석, 추적이 없다고 밝힙니다.",
          "FitNotes, Strong, Hevy, Apple Health에서 가져옵니다.",
          "코치가 제안한 변경은 직접 승인합니다."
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
        label: "openGym 설치 전에 확인할 사항",
        anchor: "before-you-install"
      },
      {
        label: "openGym란 무엇인가",
        anchor: "what-is-opengym"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "openGym 설치 방법",
        anchor: "setup"
      },
      {
        label: "요구 사항",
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
        anchor: "usage-examples"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "적합한 사용자",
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
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "openGym은 휴대폰 단독으로 또는 내 서버와 동기화해 쓰는 오픈소스 운동 기록 앱입니다."
          },
          {
            type: "plain-terms",
            text: "세트와 체중을 기록하면 정해진 규칙으로 다음 중량을 제안하고 원하면 AI 코치를 붙일 수 있습니다."
          }
        ],
        items: [
          "현재 버전: 2026년 12월 13일의 1.4.7.",
          "가격은 AGPL-3.0 무료이며 후원자 전용 기능은 없다고 설명합니다.",
          "코치는 Anthropic, OpenAI, Gemini, MiniMax와 Ollama, LM Studio를 포함한 OpenAI 호환 엔드포인트를 지원합니다.",
          "운동 애니메이션은 별도 라이선스이며 openGym 안에서만 쓸 수 있습니다.",
          "개인정보 처리방침은 관리자를 스위스의 Duarte Santos로 명시합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 openGym을 직접 사용해 시험하지 않았습니다. 이 리뷰는 README, 개인정보 처리방침, 문서, App Store 정보를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "openGym 설치 전에 확인할 사항",
        content: "**데이터를 어디에 둘지와 AI 코치를 쓸지를 먼저 정하십시오.**",
        items: [
          "미디어 라이선스: 운동 이미지와 애니메이션은 AGPL 적용 대상이 아니며 README는 openGym 내 사용만 허용합니다.",
          "알려진 제한: 휴대폰 앱의 개인 키 방식은 암호화 없는 http를 가정 내부망 주소에만 허용하고, 브라우저에서는 서버를 거칩니다.",
          "주의: 클라우드 업체를 쓰면 기록, 계획, 체중, 목표가 전송되며 끄지 않으면 개인 기록과 신체 치수도 포함됩니다.",
          "대안: [Pajdo](/ko/power-local-llm/pajdo-review)는 애플 기기의 건강 데이터를 읽고, [OpenScribe](/ko/power-local-llm/openscribe-review)는 훈련이 아닌 진료 기록용입니다."
        ],
        note: "이 글은 의학적 조언이나 훈련 지도가 아닙니다."
      },
      overview: {
        id: "what-is-opengym",
        title: "openGym란 무엇인가",
        content: [
          "**openGym은 근력 운동과 체중을 기록하는 앱입니다.** 루틴을 짜고 휴식 타이머로 세션을 안내하며 선형·이중 점진 같은 규칙으로 목표를 계산합니다.",
          "README에 따르면 애니메이션 운동 라이브러리, 근육 지도, 한국어를 포함한 27개 언어 화면이 있습니다. 소스는 [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym)에 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**휴대폰 앱은 서버가 필요 없고 직접 호스팅에는 Docker가 필요합니다.**"
        ],
        columns: [
          "항목",
          "받는 곳"
        ],
        rows: [
          {
            "항목": "iPhone, iPad, Apple Watch",
            "받는 곳": "[App Store](https://apps.apple.com/app/id6822275400)"
          },
          {
            "항목": "Android",
            "받는 곳": "[최신 릴리스의 서명 APK](https://github.com/DuarteSantos8/openGym/releases/latest). README에 따르면 Google Play는 비공개 테스트 중이었습니다"
          },
          {
            "항목": "직접 서버",
            "받는 곳": "Docker Compose, [셀프 호스팅 안내](https://github.com/DuarteSantos8/openGym/blob/main/docs/SELF_HOSTING.md) 참고"
          },
          {
            "항목": "공식 웹사이트",
            "받는 곳": "[opengym.ch](https://opengym.ch)"
          },
          {
            "항목": "소스 코드",
            "받는 곳": "[GitHub](https://github.com/DuarteSantos8/openGym)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 곳": "[opengym.ch/privacy](https://opengym.ch/privacy)"
          }
        ],
        note: "README는 약 315MB에서 약 760MB까지 세 가지 APK를 안내하며 애니메이션 해상도가 다릅니다."
      },
      setup: {
        id: "setup",
        title: "openGym 설치 방법",
        content: [
          "**휴대폰은 앱만 있으면 됩니다. 서버 절차는 README와 코치 문서를 따릅니다.**"
        ],
        numberedItems: [
          "[App Store](https://apps.apple.com/app/id6822275400)에서 설치하거나 [최신 릴리스](https://github.com/DuarteSantos8/openGym/releases/latest)의 서명 APK를 받습니다.",
          "내 서버에서는 `git clone https://github.com/DuarteSantos8/openGym` → `cd openGym` → `cp .env.example .env` → `docker compose up -d`를 실행합니다(Docker Compose 필요).",
          "`http://localhost:8080`을 열어 프로필을 만듭니다. 휴대폰에서 패스키를 쓰려면 도메인에 HTTPS를 설정하고 `RP_ID`와 `ORIGIN`을 맞춥니다.",
          "서버 코치를 쓰려면 관리자가 되어야 합니다(첫 프로필 전에 `FIRST_USER_ADMIN=1`, 또는 계정 ID를 `ADMIN_UIDS`에 추가).",
          "관리자 화면의 AI Coach 카드에서 OpenAI 호환 엔드포인트를 선택하고 Ollama나 LM Studio 주소를 입력한 뒤 모델 목록을 불러와 시험합니다."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사항",
        content: [
          "**요건은 사용 방식에 따라 다릅니다.**"
        ],
        columns: [
          "구분",
          "자료의 설명"
        ],
        rows: [
          {
            "구분": "휴대폰 앱",
            "자료의 설명": "iOS 15.5 이상(watchOS 10.0), Android APK, 계정 불필요"
          },
          {
            "구분": "셀프 호스팅",
            "자료의 설명": "Docker와 Compose, 휴대폰 패스키에는 도메인 HTTPS"
          },
          {
            "구분": "AI 코치",
            "자료의 설명": "본인의 API 키 또는 Ollama 같은 호환 엔드포인트"
          }
        ],
        note: "프로젝트 문서에서 Android 최소 버전은 확인되지 않았습니다."
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**코치는 OpenAI 호환 엔드포인트로 로컬 모델에 접속하며, 내 네트워크의 모델에는 키가 필요 없습니다.**"
        ],
        items: [
          "**문서에 나온 엔드포인트:** Ollama, LM Studio, vLLM.",
          "**소형 장비 속도:** 문서는 GPU 없는 4코어 VM에서 `qwen2.5:3b`를 쓰면 준비된 상태에서 검토 한 번에 약 1분이라고 합니다.",
          "**메모리:** 약 3B Q4 모델은 4 GB에 들어가지만, 4B 모델을 억지로 넣으면 매우 느려진다고 합니다.",
          "**상시 로드:** `OLLAMA_KEEP_ALIVE=-1`과 `OLLAMA_NUM_PARALLEL=1`을 권장합니다.",
          "**휴대폰 단독 코치:** 평문 `http://`는 가정 내 네트워크 주소에만 허용됩니다."
        ]
      },
      features: {
        id: "key-features",
        title: "기능",
        content: [
          "**아래 내용은 프로젝트 문서에 근거합니다.**"
        ],
        items: [
          "**안내 세션.** 지난번 중량이 채워지고 세트 사이에 휴식 타이머가 돕니다.",
          "**점진 규칙.** 루틴이나 운동별로 설정하며 목표 이유를 보여 줍니다.",
          "**코치.** 일주일 루틴을 짜고 기록을 검토하며 질문에 답합니다.",
          "**내보내기.** 전체 데이터는 JSON, 운동과 신체 데이터는 CSV입니다.",
          "**MCP 서버.** 선택형 로컬 서버로 어시스턴트가 기록을 읽을 수 있습니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "이전 무게가 채워진 가이드 세션을 휴식 타이머와 함께 진행합니다.",
          "FitNotes, Strong, Hevy, Apple Health 체중 내보내기를 가져옵니다.",
          "코치에게 한 주 루틴을 만들게 하고 변경을 하나씩 승인하거나 거절합니다.",
          "전체 데이터를 JSON으로, 운동과 신체 데이터를 CSV로 내보냅니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**휴대폰에서 IP와 http로 접속:** 패스키에는 HTTPS나 `localhost`가 필요합니다.",
          "**`RP_ID`나 `ORIGIN`이 주소와 다름:** 로그인이 실패하며, 나중에 `RP_ID`를 바꾸면 기존 패스키가 무효가 됩니다.",
          "**AI Coach 카드가 없음:** 아직 관리자가 없습니다.",
          "**`.env` 수정 후 `docker compose restart` 사용:** `docker compose up -d`를 쓰십시오.",
          "**답변이 중간에 잘림:** 코치 고급 설정에서 최대 출력 토큰을 늘립니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**2026년 10월 31일에 개정된 처리방침은 기능을 켜지 않는 한 기록이 휴대폰에 남는다고 밝힙니다.** 외부 경로는 내보낸 백업, 연결한 서버, AI 코치, Apple Health나 Health Connect, 헬스장 알림의 주소 검색, 직접 재생하는 YouTube 영상입니다.",
          "코치는 첫 요청 전에 업체와 데이터 종류를 보여 주고 동의를 구합니다. 내부망 모델은 제3자가 아니므로 묻지 않습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "개발자의 설명이며 감사 결과가 아닙니다. opengym.ch는 직접 운영하는 쿠키 없는 Umami로 방문 수를 셉니다."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "적합한 사용자",
        items: [
          "**데이터를 집에 두고 싶고** Docker를 운영할 수 있는 분.",
          "**계정 없는 무료 기록 앱**을 찾는 휴대폰 사용자.",
          "**로컬 모델이 있고** 클라우드 없이 제안을 받고 싶은 분."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격／라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Pajdo](/ko/power-local-llm/pajdo-review)",
            "플랫폼": "iPhone, iPad, Apple Watch",
            "가격／라이선스": "무료 등급과 유료 Pro／비공개",
            "주요 차이": "개발자에 따르면 수면·심장 데이터 질문에 답합니다"
          },
          {
            "앱": "[OpenScribe](/ko/power-local-llm/openscribe-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격／라이선스": "무료／MIT",
            "주요 차이": "진료 기록 초안을 만드는 의료용 도구"
          }
        ],
        note: "서로 다른 건강 용도의 앱입니다. 가격과 지원 플랫폼은 각 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "상업용 포크가 가능합니까?",
            a: "코드는 AGPL-3.0이므로 수정한 네트워크 서비스는 소스를 제공해야 합니다. README는 비상업 포크만 운동 미디어를 그대로 둘 수 있다고 합니다."
          },
          {
            q: "서버 없이 쓸 수 있습니까?",
            a: "가능합니다. 휴대폰 앱은 단독으로 동작해 기기에 저장하며 나중에 서버를 연결할 수 있습니다."
          },
          {
            q: "한국어 화면이 있습니까?",
            a: "저장소에 한국어 언어 파일이 있고 README는 27개 언어를 안내합니다. 운동 설명은 대부분의 언어로 번역되어 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "openGym은 직접 통제하는 무료 운동 기록을 원하는 사람에게 맞으며 AI 없이도 쓸 수 있습니다. 별도의 미디어 라이선스, 클라우드 코치가 받는 데이터, 직접 호스팅에는 Docker가 필요하고 휴대폰 패스키에는 HTTPS가 필요하다는 점을 따져 보십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[openGym 웹사이트](https://opengym.ch) — 2026년 12월 25일 확인",
          "[openGym 개인정보 처리방침](https://opengym.ch/privacy) — 2027년 1월 1일 확인",
          "[openGym README](https://github.com/DuarteSantos8/openGym) — 2027년 1월 1일 확인",
          "[AI 코치 문서](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md) — 2027년 1월 1일 확인",
          "[Release 1.4.7](https://github.com/DuarteSantos8/openGym/releases/tag/v1.4.7) — 2027년 1월 1일 확인",
          "[직접 호스팅 안내서](https://github.com/DuarteSantos8/openGym/blob/main/docs/SELF_HOSTING.md) — 2027년 1월 1일 확인",
          "[App Store](https://apps.apple.com/app/id6822275400) — 2027년 1월 1일 확인"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Pajdo 리뷰](/ko/power-local-llm/pajdo-review) — 개발자에 따르면 수면·심장 데이터 질문에 답합니다",
          "[OpenScribe 리뷰](/ko/power-local-llm/openscribe-review) — 진료 기록 초안을 만드는 의료용 도구",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
