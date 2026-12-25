// openGym Review: open-source gym tracker with an optional, bring-your-own-model AI coach (incl. Ollama)
// Sources read 2026-12-25; no hands-on testing. No pictures (owner rule 2026-12-25). No founder badge.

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
    "theme": "Mobile & Edge LLMs",
    "originalSource": "https://opengym.ch",
    "nugget": {
      "angle": "AI coach data and media licence",
      "fact": "The optional AI coach sends training history to the provider you choose, and the exercise animations are not covered by the AGPL licence.",
      "sourceUrl": "https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md",
      "readDate": "2026-12-25"
    },
    "title": "openGym Review: What the AI Coach Sends and Needs",
    "seoTitle": "openGym Review: What the AI Coach Sends and Needs",
    "intro": "openGym is a free, open-source gym and body-weight tracker by Duarte Santos, with apps for iPhone, Android and Apple Watch and a self-hosted web version. The latest release is 1.4.7, published on 13 December 2026. This review rests on the project's website, README, privacy policy and AI coach documentation; PromptQuorum has not installed or tested the app.",
    "metaDescription": "openGym review: free AGPL gym tracker for phone or your own server. What the optional AI coach sends, how to run it with Ollama, and licence limits.",
    "twitterDescription": "openGym review: a free, self-hostable gym tracker with an optional AI coach. What it sends and what the AGPL licence does not cover.",
    "audience": "Lifters who want their training log on their own phone or server and want to know what the optional AI coach does with it.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "openGym review",
    "targetKeywords": [
      "openGym review",
      "openGym AI coach",
      "openGym Ollama",
      "self-hosted gym tracker",
      "open source workout tracker",
      "openGym privacy"
    ],
    "current_models_mentioned": [
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Apple Watch",
      "Android"
    ],
    "leadAnswerBlock": "**openGym is a free gym tracker that keeps your log on your phone or on your own server.** **Its AI coach is optional and off by default; with a cloud provider key, your training data goes to that provider.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does openGym work without any cloud AI?",
        "answer": "Yes. The README says nothing in a default install calls an AI service. The coach is an extra that you set up yourself, with a hosted provider or a model on your own network such as Ollama.",
        "bullets": [
          "No account is needed for the phone apps.",
          "The project says there are no ads, analytics or tracking in the app.",
          "Imports from FitNotes, Strong, Hevy and Apple Health.",
          "You approve every change the coach proposes."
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
        "label": "Before You Install openGym",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is openGym?",
        "anchor": "what-is-opengym"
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
            "text": "openGym is an open-source workout tracker that runs on your phone alone or syncs with a server you host."
          },
          {
            "type": "plain-terms",
            "text": "You log sets and body weight, the app suggests the next weights by fixed rules, and an AI coach can be added if you want one."
          }
        ],
        "items": [
          "Current release: 1.4.7, dated 13 December 2026, so no stale-project warning applies.",
          "Price: free under AGPL-3.0; the project says nothing is held back for sponsors.",
          "AI: the coach accepts Anthropic, OpenAI, Gemini, MiniMax or any OpenAI-compatible endpoint, Ollama and LM Studio included.",
          "Media: the exercise animations are licensed separately, for use in openGym only.",
          "Maker: the privacy policy names Duarte Santos, Switzerland, as controller."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on project sources read on 25 December 2026. PromptQuorum has not installed or tested openGym."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install openGym",
        "content": "**Decide first where the data lives and whether you want the AI coach at all.**",
        "items": [
          "Not said up front: the exercise stills and animations are not under the AGPL; the README says they may be used in openGym only.",
          "Known limit: the phone app's own-key coach accepts plain http only for addresses on your home network, and in a browser the coach runs through your server.",
          "Be careful: with a cloud provider, the request includes training history, plan, weigh-ins and goals; records and body measurements are included unless you switch them off.",
          "Alternatives: [Pajdo](/power-local-llm/pajdo-review) reads Apple Health data on Apple devices; [OpenScribe](/power-local-llm/openscribe-review) is for clinical notes, not training.",
          "What this page adds: the data flow of the coach and the media licence in one place."
        ],
        "note": "This page is not medical or training advice."
      },
      "overview": {
        "id": "what-is-opengym",
        "title": "What Is openGym?",
        "content": [
          "**openGym is a tracker for weight training and body weight.** It plans routines, guides sessions with a rest timer and computes next targets with progression rules such as linear or double progression.",
          "The README lists an exercise library with animated demos, a muscle map and 27 interface languages. Source code is at [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The phone apps need no server; self-hosting takes Docker.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "iPhone, iPad, Apple Watch",
            "How to get it": "[App Store](https://apps.apple.com/app/id6822275400)"
          },
          {
            "Option": "Android",
            "How to get it": "[Signed APK from the latest release](https://github.com/DuarteSantos8/openGym/releases/latest); Google Play was in closed testing per the README"
          },
          {
            "Option": "Own server",
            "How to get it": "Docker Compose, see the [self-hosting guide](https://github.com/DuarteSantos8/openGym/blob/main/docs/SELF_HOSTING.md)"
          },
          {
            "Option": "Website",
            "How to get it": "[opengym.ch](https://opengym.ch)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/DuarteSantos8/openGym)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[opengym.ch/privacy](https://opengym.ch/privacy)"
          }
        ],
        "note": "The README lists three APK sizes, from about 315 MB to about 760 MB, which differ in animation resolution."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**The requirements depend on the route you take.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Phone app",
            "What the sources say": "An iPhone, iPad or Android phone; no account needed"
          },
          {
            "Item": "Self-hosting",
            "What the sources say": "Docker with Compose; HTTPS on a domain for passkeys from your phone"
          },
          {
            "Item": "AI coach",
            "What the sources say": "Your own API key, or a compatible endpoint such as Ollama"
          }
        ],
        "note": "The sources read do not state a minimum iOS or Android version."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These points come from the project's documentation and were not tested.**"
        ],
        "items": [
          "**Guided sessions.** Weights are filled in from last time and a rest timer runs between sets.",
          "**Progression rules.** Set per routine or exercise, with an explanation for each target.",
          "**Coach.** Drafts a week of routines, reviews logged training and answers questions.",
          "**Export.** The full data as JSON, workouts and body data as CSV.",
          "**MCP server.** An optional local server lets an assistant read your training history."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The privacy policy, last changed 31 October 2026, says the training log stays on the phone unless you switch something on.** Outgoing paths are a backup you export, a server you connect, the AI coach, Apple Health or Health Connect, the gym reminder's address search and YouTube videos you tap.",
          "The coach asks before its first request and shows the provider and data types. A model on your own network is not treated as a third party, so no prompt appears."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the developer's statements, not an audit result. The website opengym.ch counts page views with self-hosted, cookieless Umami."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Lifters who want their data at home** and can run a Docker service.",
          "**Phone users who want a free tracker** without an account.",
          "**People with a local model** who want training suggestions without a cloud provider."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Coach quality.** No plan or advice produced by the coach was checked.",
          "**Sync behaviour.** The merge logic described in the README was not tested.",
          "**Network traffic.** The no-telemetry statement was not verified with a traffic capture."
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
            "App": "[Pajdo](/power-local-llm/pajdo-review)",
            "Platforms": "iPhone, iPad, Apple Watch",
            "Price / license": "Free tier plus paid Pro / closed source",
            "Key difference": "Answers questions about sleep and heart data, per its developer"
          },
          {
            "App": "[OpenScribe](/power-local-llm/openscribe-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Medical scribe that drafts clinical notes"
          }
        ],
        "note": "These apps solve different health tasks; none of them was tested against openGym."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is openGym free for commercial forks?",
            "a": "The code is AGPL-3.0, so a modified network service must offer its source. The README says the exercise media may be kept unchanged only by a non-commercial fork."
          },
          {
            "q": "Can I use openGym without a server?",
            "a": "Yes. The phone apps work on their own and store the data on the device; you can connect a server later."
          },
          {
            "q": "Is openGym available in my language?",
            "a": "The README counts 27 languages, including right-to-left Arabic, Persian and Hebrew; exercise texts are translated for most of them."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "openGym suits people who want a free workout log they control, and it can run entirely without AI. The points to weigh are the separate media licence, the data a cloud coach receives, and that self-hosting needs Docker and HTTPS. PromptQuorum ran no tests."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[openGym website](https://opengym.ch) — read on 25 December 2026",
          "[openGym privacy policy](https://opengym.ch/privacy) — read on 25 December 2026",
          "[openGym README](https://github.com/DuarteSantos8/openGym) — read on 25 December 2026",
          "[AI Coach documentation](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md) — read on 25 December 2026",
          "[Release 1.4.7](https://github.com/DuarteSantos8/openGym/releases/tag/v1.4.7) — read on 25 December 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Pajdo Review](/power-local-llm/pajdo-review) — Answers questions about sleep and heart data, per its developer",
          "[OpenScribe Review](/power-local-llm/openscribe-review) — Medical scribe that drafts clinical notes",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "openGym Review: What the AI Coach Sends and Needs",
      "description": "openGym review: free AGPL gym tracker for phone or your own server. What the optional AI coach sends, how to run it with Ollama, and licence limits.",
      "url": "https://www.promptquorum.com/power-local-llm/opengym-review",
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
        "audienceType": "Lifters who want their training log on their own phone or server and want to know what the optional AI coach does with it."
      },
      "about": [
        {
          "@type": "Thing",
          "name": "openGym"
        },
        {
          "@type": "Thing",
          "name": "Gym tracker"
        },
        {
          "@type": "Thing",
          "name": "Self-hosted software"
        },
        {
          "@type": "Thing",
          "name": "AI coach"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/opengym-review"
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
          "name": "openGym Review",
          "item": "https://www.promptquorum.com/power-local-llm/opengym-review"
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
    "title": "openGym-Rezension: Was der KI-Coach sendet und braucht",
    "seoTitle": "openGym-Rezension: Was der KI-Coach sendet und braucht",
    "intro": "openGym ist ein kostenloser Open-Source-Tracker für Krafttraining und Körpergewicht von Duarte Santos, mit Apps für iPhone, Android und Apple Watch sowie einer selbst gehosteten Web-Version. Die neueste Version 1.4.7 erschien am 13. Dezember 2026. Grundlage sind Website, README, Datenschutzerklärung und Coach-Dokumentation des Projekts; PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "openGym-Rezension: kostenloser AGPL-Trainingstracker für Handy oder eigenen Server. Was der optionale KI-Coach sendet, Ollama-Betrieb und Lizenzgrenzen.",
    "twitterDescription": "openGym-Rezension: kostenloser, selbst hostbarer Trainingstracker mit optionalem KI-Coach. Was er sendet und was die AGPL nicht abdeckt.",
    "audience": "Kraftsportler, die ihr Trainingstagebuch auf dem eigenen Handy oder Server halten und wissen wollen, was der optionale KI-Coach damit macht.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "openGym Rezension",
    "targetKeywords": [
      "openGym Rezension",
      "openGym KI-Coach",
      "openGym Ollama",
      "Fitness-Tracker selbst hosten",
      "Open-Source-Trainingstagebuch",
      "openGym Datenschutz"
    ],
    "current_models_mentioned": [
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Apple Watch",
      "Android"
    ],
    "leadAnswerBlock": "**openGym ist ein kostenloser Trainingstracker, der Ihr Protokoll auf dem Handy oder auf Ihrem eigenen Server hält.** **Der KI-Coach ist optional und standardmäßig aus; mit dem Schlüssel eines Cloud-Anbieters gehen Ihre Trainingsdaten an diesen Anbieter.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert openGym ganz ohne Cloud-KI?",
        "answer": "Ja. Laut README ruft eine Standardinstallation keinen KI-Dienst auf. Den Coach richten Sie selbst ein, mit einem gehosteten Anbieter oder einem Modell in Ihrem Netzwerk wie Ollama.",
        "bullets": [
          "Für die Handy-Apps ist kein Konto nötig.",
          "Laut Projekt enthält die App keine Werbung, Analytik oder Tracking.",
          "Import aus FitNotes, Strong, Hevy und Apple Health.",
          "Jede Änderung des Coaches bestätigen Sie selbst."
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
        "label": "Bevor Sie openGym installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist openGym?",
        "anchor": "what-is-opengym"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "Von den Quellen belegte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Was wir nicht prüfen konnten",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Konkurrenten und Alternativen",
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
            "text": "openGym ist ein Open-Source-Trainingstagebuch, das allein auf dem Handy läuft oder mit Ihrem eigenen Server synchronisiert."
          },
          {
            "type": "plain-terms",
            "text": "Sie erfassen Sätze und Körpergewicht, die App schlägt nach festen Regeln die nächsten Gewichte vor, und auf Wunsch kommt ein KI-Coach dazu."
          }
        ],
        "items": [
          "Aktuelle Version: 1.4.7 vom 13. Dezember 2026, daher keine Warnung zu veralteten Projekten.",
          "Preis: kostenlos unter AGPL-3.0; laut Projekt wird nichts für Sponsoren zurückgehalten.",
          "KI: Der Coach unterstützt Anthropic, OpenAI, Gemini, MiniMax oder jeden OpenAI-kompatiblen Endpunkt, darunter Ollama und LM Studio.",
          "Medien: Die Übungsanimationen sind separat lizenziert, nur zur Nutzung in openGym.",
          "Entwickler: Die Datenschutzerklärung nennt Duarte Santos, Schweiz, als Verantwortlichen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension beruht auf Projektquellen, gelesen am 25. Dezember 2026. PromptQuorum hat openGym nicht installiert oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie openGym installieren",
        "content": "**Klären Sie zuerst, wo die Daten liegen sollen und ob Sie den KI-Coach überhaupt wollen.**",
        "items": [
          "Nicht vorab gesagt: Übungsbilder und Animationen stehen nicht unter der AGPL; laut README dürfen sie nur in openGym verwendet werden.",
          "Bekannte Grenze: Der Coach mit eigenem Schlüssel akzeptiert in der Handy-App unverschlüsseltes http nur für Adressen im Heimnetz; im Browser läuft der Coach über Ihren Server.",
          "Vorsicht: Bei einem Cloud-Anbieter enthält die Anfrage Trainingsverlauf, Plan, Wiegungen und Ziele; Rekorde und Körpermaße sind dabei, sofern Sie sie nicht abschalten.",
          "Alternativen: [Pajdo](/de/power-local-llm/pajdo-review) liest Apple-Health-Daten auf Apple-Geräten; [OpenScribe](/de/power-local-llm/openscribe-review) dient klinischen Notizen, nicht dem Training.",
          "Was diese Seite ergänzt: Datenfluss des Coaches und Medienlizenz an einer Stelle."
        ],
        "note": "Diese Seite ist keine medizinische oder Trainingsberatung."
      },
      "overview": {
        "id": "what-is-opengym",
        "title": "Was ist openGym?",
        "content": [
          "**openGym ist ein Tracker für Krafttraining und Körpergewicht.** Er plant Routinen, führt mit Pausentimer durch Einheiten und berechnet nächste Ziele nach Regeln wie linearer oder doppelter Progression.",
          "Das README nennt eine Übungsbibliothek mit animierten Demos, eine Muskelkarte und 27 Oberflächensprachen. Der Quellcode liegt bei [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "content": [
          "**Die Handy-Apps brauchen keinen Server; Selbsthosting erfordert Docker.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "iPhone, iPad, Apple Watch",
            "So erhalten Sie es": "[App Store](https://apps.apple.com/app/id6822275400)"
          },
          {
            "Option": "Android",
            "So erhalten Sie es": "[Signierte APK aus dem neuesten Release](https://github.com/DuarteSantos8/openGym/releases/latest); Google Play war laut README im geschlossenen Test"
          },
          {
            "Option": "Eigener Server",
            "So erhalten Sie es": "Docker Compose, siehe [Anleitung zum Selbsthosting](https://github.com/DuarteSantos8/openGym/blob/main/docs/SELF_HOSTING.md)"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[opengym.ch](https://opengym.ch)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[GitHub](https://github.com/DuarteSantos8/openGym)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "[opengym.ch/privacy](https://opengym.ch/privacy)"
          }
        ],
        "note": "Das README nennt drei APK-Größen von rund 315 MB bis rund 760 MB, die sich in der Auflösung der Animationen unterscheiden."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**Die Anforderungen hängen vom gewählten Weg ab.**"
        ],
        "columns": [
          "Punkt",
          "Was die Quellen sagen"
        ],
        "rows": [
          {
            "Punkt": "Handy-App",
            "Was die Quellen sagen": "Ein iPhone, iPad oder Android-Gerät; kein Konto nötig"
          },
          {
            "Punkt": "Selbsthosting",
            "Was die Quellen sagen": "Docker mit Compose; für Passkeys vom Handy HTTPS auf einer Domain"
          },
          {
            "Punkt": "KI-Coach",
            "Was die Quellen sagen": "Eigener API-Schlüssel oder kompatibler Endpunkt wie Ollama"
          }
        ],
        "note": "Die gelesenen Quellen nennen keine Mindestversion für iOS oder Android."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen belegte Funktionen",
        "content": [
          "**Diese Punkte stammen aus der Projektdokumentation und wurden nicht getestet.**"
        ],
        "items": [
          "**Geführte Einheiten.** Gewichte vom letzten Mal sind eingetragen, zwischen Sätzen läuft ein Pausentimer.",
          "**Progressionsregeln.** Je Routine oder Übung einstellbar, mit Begründung zu jedem Ziel.",
          "**Coach.** Entwirft eine Trainingswoche, prüft das protokollierte Training und beantwortet Fragen.",
          "**Export.** Alle Daten als JSON, Workouts und Körperdaten als CSV.",
          "**MCP-Server.** Ein optionaler lokaler Server lässt einen Assistenten Ihren Verlauf lesen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Datenschutzerklärung, zuletzt am 31. Oktober 2026 geändert, bleibt das Trainingsprotokoll auf dem Handy, solange Sie nichts einschalten.** Ausgehende Wege sind ein exportiertes Backup, ein verbundener Server, der KI-Coach, Apple Health oder Health Connect, die Adresssuche der Studio-Erinnerung und angetippte YouTube-Videos.",
          "Vor der ersten Anfrage fragt der Coach nach und zeigt Anbieter und Datenarten. Ein Modell im eigenen Netzwerk gilt nicht als Dritter, daher erscheint keine Abfrage."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Entwicklers, kein Prüfergebnis. Die Website opengym.ch zählt Seitenaufrufe mit selbst gehostetem, cookielosem Umami."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Sportler, die ihre Daten zu Hause behalten** und einen Docker-Dienst betreiben können.",
          "**Handy-Nutzer, die einen kostenlosen Tracker ohne Konto** suchen.",
          "**Menschen mit lokalem Modell,** die Trainingsvorschläge ohne Cloud-Anbieter möchten."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Qualität des Coaches.** Kein vom Coach erzeugter Plan oder Rat wurde geprüft.",
          "**Synchronisation.** Die im README beschriebene Zusammenführung wurde nicht getestet.",
          "**Netzwerkverkehr.** Die Aussage ohne Telemetrie wurde nicht per Mitschnitt verifiziert."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wesentlicher Unterschied"
        ],
        "rows": [
          {
            "App": "[Pajdo](/de/power-local-llm/pajdo-review)",
            "Plattformen": "iPhone, iPad, Apple Watch",
            "Preis / Lizenz": "Gratisstufe plus Pro / proprietär",
            "Wesentlicher Unterschied": "Beantwortet laut Entwickler Fragen zu Schlaf- und Herzdaten"
          },
          {
            "App": "[OpenScribe](/de/power-local-llm/openscribe-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Medizinischer Schreibassistent für klinische Notizen"
          }
        ],
        "note": "Diese Apps lösen andere Gesundheitsaufgaben; keine wurde gegen openGym getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Dürfen kommerzielle Forks openGym nutzen?",
            "a": "Der Code steht unter AGPL-3.0, ein geänderter Netzwerkdienst muss seinen Quellcode anbieten. Laut README darf nur ein nicht kommerzieller Fork die Übungsmedien unverändert behalten."
          },
          {
            "q": "Geht openGym ohne Server?",
            "a": "Ja. Die Handy-Apps arbeiten allein und speichern auf dem Gerät; ein Server lässt sich später verbinden."
          },
          {
            "q": "Gibt es openGym auf Deutsch?",
            "a": "Das README zählt 27 Sprachen, und im Repository liegt eine deutsche Sprachdatei; Übungstexte sind für die meisten Sprachen übersetzt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "openGym passt zu Menschen, die ein kostenloses Trainingsprotokoll unter eigener Kontrolle wollen, und läuft auch ganz ohne KI. Abzuwägen sind die separate Medienlizenz, die Daten an einen Cloud-Coach und der Aufwand für Docker und HTTPS. PromptQuorum hat nichts getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[openGym website](https://opengym.ch) — gelesen am 25. Dezember 2026",
          "[openGym privacy policy](https://opengym.ch/privacy) — gelesen am 25. Dezember 2026",
          "[openGym README](https://github.com/DuarteSantos8/openGym) — gelesen am 25. Dezember 2026",
          "[AI Coach documentation](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md) — gelesen am 25. Dezember 2026",
          "[Release 1.4.7](https://github.com/DuarteSantos8/openGym/releases/tag/v1.4.7) — gelesen am 25. Dezember 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Pajdo Rezension](/de/power-local-llm/pajdo-review) — Beantwortet laut Entwickler Fragen zu Schlaf- und Herzdaten",
          "[OpenScribe Rezension](/de/power-local-llm/openscribe-review) — Medizinischer Schreibassistent für klinische Notizen",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — alle lokalen KI-Werkzeuge im Überblick."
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
    "title": "Análisis de openGym: qué envía el entrenador de IA",
    "seoTitle": "openGym a fondo: qué envía el entrenador con IA y más",
    "intro": "openGym es un registro gratuito y de código abierto para pesas y peso corporal, creado por Duarte Santos, con apps para iPhone, Android y Apple Watch y una versión web autoalojada. La versión más reciente, la 1.4.7, se publicó el 13 de diciembre de 2026. El análisis se basa en la web, el README, la política de privacidad y la documentación del entrenador; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "Análisis de openGym: registro de gimnasio AGPL gratuito para móvil o servidor propio. Qué envía el entrenador de IA, uso con Ollama y licencias.",
    "twitterDescription": "Análisis de openGym: registro de entrenamiento gratuito y autoalojable con entrenador de IA opcional. Qué envía y qué no cubre la AGPL.",
    "audience": "Quien entrena con pesas, quiere su registro en el móvil o en su servidor y quiere saber qué hace el entrenador de IA opcional con él.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "openGym análisis",
    "targetKeywords": [
      "openGym análisis",
      "openGym entrenador IA",
      "openGym Ollama",
      "registro de gimnasio autoalojado",
      "app de entrenamiento open source",
      "openGym privacidad"
    ],
    "current_models_mentioned": [
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Apple Watch",
      "Android"
    ],
    "leadAnswerBlock": "**openGym es un registro de gimnasio gratuito que guarda tus datos en el móvil o en tu propio servidor.** **El entrenador de IA es opcional y viene desactivado; con la clave de un proveedor en la nube, tus datos de entrenamiento van a ese proveedor.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona openGym sin IA en la nube?",
        "answer": "Sí. Según el README, una instalación por defecto no llama a ningún servicio de IA. El entrenador lo configuras tú, con un proveedor alojado o un modelo de tu red como Ollama.",
        "bullets": [
          "Las apps móviles no requieren cuenta.",
          "El proyecto afirma que la app no tiene anuncios, analítica ni rastreo.",
          "Importa desde FitNotes, Strong, Hevy y Apple Health.",
          "Tú apruebas cada cambio que propone el entrenador."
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
        "label": "Antes de instalar openGym",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es openGym?",
        "anchor": "what-is-opengym"
      },
      {
        "label": "Cómo conseguirlo",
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
            "text": "openGym es un registro de entrenamiento de código abierto que funciona solo en el móvil o sincroniza con un servidor tuyo."
          },
          {
            "type": "plain-terms",
            "text": "Anotas series y peso corporal, la app propone los siguientes pesos con reglas fijas y puedes añadir un entrenador de IA si quieres."
          }
        ],
        "items": [
          "Versión actual: 1.4.7, del 13 de diciembre de 2026, así que no hay aviso de proyecto parado.",
          "Precio: gratis bajo AGPL-3.0; el proyecto dice que no reserva nada para patrocinadores.",
          "IA: el entrenador admite Anthropic, OpenAI, Gemini, MiniMax o cualquier endpoint compatible con OpenAI, incluidos Ollama y LM Studio.",
          "Medios: las animaciones de ejercicios tienen licencia aparte, solo para usarse en openGym.",
          "Autor: la política de privacidad señala a Duarte Santos, Suiza, como responsable."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se basa en fuentes del proyecto consultadas el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado openGym."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar openGym",
        "content": "**Decide primero dónde quieres los datos y si quieres el entrenador de IA.**",
        "items": [
          "No se dice de entrada: las imágenes y animaciones de ejercicios no están bajo la AGPL; según el README solo pueden usarse en openGym.",
          "Límite conocido: el entrenador con clave propia de la app móvil solo acepta http sin cifrar en direcciones de tu red doméstica; en el navegador va a través de tu servidor.",
          "Precaución: con un proveedor en la nube la petición incluye historial, plan, pesajes y objetivos; las marcas y medidas corporales van incluidas salvo que las desactives.",
          "Alternativas: [Pajdo](/es/power-local-llm/pajdo-review) lee datos de Apple Health en dispositivos Apple; [OpenScribe](/es/power-local-llm/openscribe-review) es para notas clínicas, no para entrenar.",
          "Lo que añade esta página: el flujo de datos del entrenador y la licencia de medios en un solo sitio."
        ],
        "note": "Esta página no es consejo médico ni de entrenamiento."
      },
      "overview": {
        "id": "what-is-opengym",
        "title": "¿Qué es openGym?",
        "content": [
          "**openGym es un registro de fuerza y peso corporal.** Planifica rutinas, guía las sesiones con temporizador de descanso y calcula objetivos con reglas como la progresión lineal o doble.",
          "El README indica una biblioteca de ejercicios con demostraciones animadas, un mapa muscular y 27 idiomas de interfaz. El código está en [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Las apps móviles no necesitan servidor; para autoalojar hace falta Docker.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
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
        "note": "El README enumera tres tamaños de APK, de unos 315 MB a unos 760 MB, que difieren en la resolución de las animaciones."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Los requisitos dependen de la vía elegida.**"
        ],
        "columns": [
          "Aspecto",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Aspecto": "App móvil",
            "Qué dicen las fuentes": "Un iPhone, iPad o Android; sin cuenta"
          },
          {
            "Aspecto": "Autoalojado",
            "Qué dicen las fuentes": "Docker con Compose; HTTPS en un dominio para usar passkeys desde el móvil"
          },
          {
            "Aspecto": "Entrenador de IA",
            "Qué dicen las fuentes": "Tu clave de API o un endpoint compatible como Ollama"
          }
        ],
        "note": "Las fuentes consultadas no indican versión mínima de iOS ni de Android."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Estos puntos salen de la documentación del proyecto y no se han probado.**"
        ],
        "items": [
          "**Sesiones guiadas.** Los pesos de la última vez aparecen rellenos y corre un descanso entre series.",
          "**Reglas de progresión.** Por rutina o ejercicio, con explicación de cada objetivo.",
          "**Entrenador.** Redacta una semana de rutinas, revisa lo registrado y responde preguntas.",
          "**Exportación.** Todos los datos en JSON; entrenos y datos corporales en CSV.",
          "**Servidor MCP.** Uno local y opcional permite a un asistente leer tu historial."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La política de privacidad, modificada por última vez el 31 de octubre de 2026, dice que el registro se queda en el móvil salvo que actives algo.** Las vías de salida son una copia que exportes, un servidor que conectes, el entrenador de IA, Apple Health o Health Connect, la búsqueda de direcciones del recordatorio de gimnasio y los vídeos de YouTube que pulses.",
          "El entrenador pregunta antes de la primera petición y muestra el proveedor y los datos. Un modelo en tu red no se considera un tercero, así que no aparece aviso."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del desarrollador, no una auditoría. La web opengym.ch cuenta visitas con Umami autoalojado y sin cookies."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Quien quiere los datos en casa** y puede mantener un servicio Docker.",
          "**Usuarios de móvil que buscan un registro gratis** sin cuenta.",
          "**Quien tiene un modelo local** y quiere sugerencias sin proveedor en la nube."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Calidad del entrenador.** No se revisó ningún plan ni consejo generado.",
          "**Sincronización.** La fusión descrita en el README no se probó.",
          "**Tráfico de red.** La afirmación de no telemetría no se verificó con una captura."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[Pajdo](/es/power-local-llm/pajdo-review)",
            "Plataformas": "iPhone, iPad, Apple Watch",
            "Precio / licencia": "Gratis con Pro de pago / código cerrado",
            "Diferencia principal": "Responde preguntas sobre sueño y corazón, según su desarrollador"
          },
          {
            "Aplicación": "[OpenScribe](/es/power-local-llm/openscribe-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Escribiente médico que redacta notas clínicas"
          }
        ],
        "note": "Estas apps resuelven otras tareas de salud; ninguna se comparó en pruebas con openGym."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puede usarlo un fork comercial?",
            "a": "El código es AGPL-3.0, por lo que un servicio de red modificado debe ofrecer su fuente. Según el README, solo un fork no comercial puede conservar sin cambios los medios de ejercicios."
          },
          {
            "q": "¿Puedo usar openGym sin servidor?",
            "a": "Sí. Las apps móviles funcionan solas y guardan en el dispositivo; el servidor se puede conectar después."
          },
          {
            "q": "¿Está en español?",
            "a": "El README cuenta 27 idiomas y el repositorio incluye un archivo de interfaz en español; los textos de ejercicios están traducidos en la mayoría."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "openGym encaja con quien quiere un registro gratuito bajo su control, y funciona también sin IA. Conviene sopesar la licencia aparte de los medios, los datos que recibe un entrenador en la nube y que autoalojar exige Docker y HTTPS. PromptQuorum no ha hecho pruebas."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[openGym website](https://opengym.ch) — consultado el 25 de diciembre de 2026",
          "[openGym privacy policy](https://opengym.ch/privacy) — consultado el 25 de diciembre de 2026",
          "[openGym README](https://github.com/DuarteSantos8/openGym) — consultado el 25 de diciembre de 2026",
          "[AI Coach documentation](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md) — consultado el 25 de diciembre de 2026",
          "[Release 1.4.7](https://github.com/DuarteSantos8/openGym/releases/tag/v1.4.7) — consultado el 25 de diciembre de 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Pajdo Análisis](/es/power-local-llm/pajdo-review) — Responde preguntas sobre sueño y corazón, según su desarrollador",
          "[OpenScribe Análisis](/es/power-local-llm/openscribe-review) — Escribiente médico que redacta notas clínicas",
          "[Directorio de software para LLM locales](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "openGym : ce que le coach IA envoie et demande à voir",
    "seoTitle": "openGym : ce que le coach IA envoie et demande à voir",
    "intro": "openGym est un carnet d’entraînement gratuit et open source pour la musculation et le poids, créé par Duarte Santos, avec des applications iPhone, Android et Apple Watch et une version web auto-hébergée. La dernière version, 1.4.7, date du 13 décembre 2026. Cette analyse s’appuie sur le site, le README, la politique de confidentialité et la documentation du coach ; PromptQuorum n’a ni installé ni testé l’application.",
    "metaDescription": "openGym : carnet de musculation AGPL gratuit, sur mobile ou votre serveur. Ce que le coach IA envoie, l’usage avec Ollama et les limites de licence.",
    "twitterDescription": "openGym : carnet d’entraînement gratuit et auto-hébergeable avec coach IA optionnel. Ce qu’il envoie et ce que l’AGPL ne couvre pas.",
    "audience": "Pratiquants qui veulent garder leur carnet sur leur téléphone ou leur serveur et savoir ce que le coach IA optionnel en fait.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "openGym avis",
    "targetKeywords": [
      "openGym avis",
      "openGym coach IA",
      "openGym Ollama",
      "carnet de musculation auto-hébergé",
      "suivi d’entraînement open source",
      "openGym confidentialité"
    ],
    "current_models_mentioned": [
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Apple Watch",
      "Android"
    ],
    "leadAnswerBlock": "**openGym est un carnet d’entraînement gratuit qui garde vos données sur votre téléphone ou votre serveur.** **Le coach IA est optionnel et désactivé par défaut ; avec la clé d’un fournisseur cloud, vos données d’entraînement partent chez lui.**",
    "quickAnswerTop": {
      "fr": {
        "question": "openGym fonctionne-t-il sans IA dans le cloud ?",
        "answer": "Oui. Selon le README, une installation par défaut n’appelle aucun service d’IA. Vous configurez le coach vous-même, avec un fournisseur hébergé ou un modèle de votre réseau comme Ollama.",
        "bullets": [
          "Aucun compte n’est requis pour les applications mobiles.",
          "Le projet déclare qu’il n’y a ni publicité, ni analyse, ni pistage dans l’application.",
          "Import depuis FitNotes, Strong, Hevy et Apple Health.",
          "Vous validez chaque changement proposé par le coach."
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
        "label": "Avant d’installer openGym",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que openGym ?",
        "anchor": "what-is-opengym"
      },
      {
        "label": "Se procurer le logiciel",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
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
            "text": "openGym est un carnet d’entraînement open source qui fonctionne seul sur le téléphone ou se synchronise avec votre serveur."
          },
          {
            "type": "plain-terms",
            "text": "Vous notez séries et poids, l’application propose les charges suivantes selon des règles fixes, et un coach IA peut être ajouté."
          }
        ],
        "items": [
          "Version actuelle : 1.4.7 du 13 décembre 2026, donc pas d’avertissement de projet à l’arrêt.",
          "Prix : gratuit sous AGPL-3.0 ; le projet dit ne rien réserver aux sponsors.",
          "IA : le coach accepte Anthropic, OpenAI, Gemini, MiniMax ou tout endpoint compatible OpenAI, dont Ollama et LM Studio.",
          "Médias : les animations d’exercices ont une licence à part, limitée à openGym.",
          "Auteur : la politique de confidentialité désigne Duarte Santos, Suisse, comme responsable."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Analyse fondée sur des sources du projet consultées le 25 décembre 2026. PromptQuorum n’a pas installé ni testé openGym."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer openGym",
        "content": "**Décidez d’abord où doivent rester les données et si vous voulez le coach IA.**",
        "items": [
          "Pas dit d’emblée : les images et animations d’exercices ne sont pas sous AGPL ; selon le README, elles ne peuvent servir que dans openGym.",
          "Limite connue : le coach à clé personnelle de l’application mobile n’accepte le http non chiffré que sur le réseau domestique ; dans le navigateur, il passe par votre serveur.",
          "Attention : avec un fournisseur cloud, la requête contient historique, programme, pesées et objectifs ; records et mensurations sont inclus sauf si vous les désactivez.",
          "Alternatives : [Pajdo](/fr/power-local-llm/pajdo-review) lit les données Apple Health sur les appareils Apple ; [OpenScribe](/fr/power-local-llm/openscribe-review) sert aux notes cliniques, pas à l’entraînement.",
          "Ce que cette page ajoute : le flux de données du coach et la licence des médias au même endroit."
        ],
        "note": "Cette page ne constitue ni un avis médical ni un conseil d’entraînement."
      },
      "overview": {
        "id": "what-is-opengym",
        "title": "Qu’est-ce que openGym ?",
        "content": [
          "**openGym suit la musculation et le poids du corps.** Il planifie des routines, guide les séances avec un chronomètre de repos et calcule les objectifs selon des règles de progression linéaire ou double.",
          "Le README annonce une bibliothèque d’exercices animés, une carte musculaire et 27 langues d’interface. Le code est sur [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se procurer le logiciel",
        "content": [
          "**Les applications mobiles se passent de serveur ; l’auto-hébergement demande Docker.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "iPhone, iPad, Apple Watch",
            "Comment l’obtenir": "[App Store](https://apps.apple.com/app/id6822275400)"
          },
          {
            "Option": "Android",
            "Comment l’obtenir": "[APK signé de la dernière version](https://github.com/DuarteSantos8/openGym/releases/latest) ; d’après le README, Google Play était en test fermé"
          },
          {
            "Option": "Serveur personnel",
            "Comment l’obtenir": "Docker Compose, voir le [guide d’auto-hébergement](https://github.com/DuarteSantos8/openGym/blob/main/docs/SELF_HOSTING.md)"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[opengym.ch](https://opengym.ch)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/DuarteSantos8/openGym)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[opengym.ch/privacy](https://opengym.ch/privacy)"
          }
        ],
        "note": "Le README cite trois tailles d’APK, d’environ 315 Mo à environ 760 Mo, selon la résolution des animations."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**Les prérequis dépendent de la voie choisie.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Application mobile",
            "Ce que disent les sources": "Un iPhone, iPad ou Android, sans compte"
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
        "note": "Les sources lues n’indiquent pas de version minimale d’iOS ou d’Android."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces points viennent de la documentation du projet et n’ont pas été testés.**"
        ],
        "items": [
          "**Séances guidées.** Les charges de la fois précédente sont préremplies et un repos se décompte entre les séries.",
          "**Règles de progression.** Par routine ou exercice, avec l’explication de chaque objectif.",
          "**Coach.** Prépare une semaine de routines, relit le carnet et répond aux questions.",
          "**Export.** Toutes les données en JSON, séances et mesures en CSV.",
          "**Serveur MCP.** Un serveur local optionnel laisse un assistant lire votre historique."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La politique de confidentialité, modifiée le 31 octobre 2026, indique que le carnet reste sur le téléphone tant que vous n’activez rien.** Les sorties possibles sont une sauvegarde exportée, un serveur connecté, le coach IA, Apple Health ou Health Connect, la recherche d’adresse du rappel de salle et les vidéos YouTube que vous lancez.",
          "Avant la première requête, le coach demande votre accord et montre le fournisseur et les données. Un modèle de votre réseau n’est pas considéré comme un tiers : aucune demande."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du développeur, pas un audit. Le site opengym.ch compte les visites avec Umami auto-hébergé, sans cookies."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui s’adresse-t-il",
        "items": [
          "**Ceux qui veulent leurs données chez eux** et savent maintenir un service Docker.",
          "**Les utilisateurs mobiles cherchant un suivi gratuit** sans compte.",
          "**Les possesseurs d’un modèle local** voulant des suggestions sans fournisseur cloud."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Qualité du coach.** Aucun programme ni conseil généré n’a été vérifié.",
          "**Synchronisation.** La fusion décrite dans le README n’a pas été testée.",
          "**Trafic réseau.** L’absence de télémétrie n’a pas été vérifiée par capture."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Pajdo](/fr/power-local-llm/pajdo-review)",
            "Plateformes": "iPhone, iPad, Apple Watch",
            "Prix / licence": "Offre gratuite et Pro payant / code fermé",
            "Différence principale": "Répond à des questions sur le sommeil et le cœur, selon son développeur"
          },
          {
            "Application": "[OpenScribe](/fr/power-local-llm/openscribe-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Scribe médical qui rédige des notes cliniques"
          }
        ],
        "note": "Ces applications répondent à d’autres besoins de santé ; aucune n’a été testée face à openGym."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Un fork commercial est-il possible ?",
            "a": "Le code est sous AGPL-3.0 : un service réseau modifié doit fournir ses sources. Selon le README, seul un fork non commercial peut conserver tels quels les médias d’exercices."
          },
          {
            "q": "Puis-je l’utiliser sans serveur ?",
            "a": "Oui. Les applications mobiles fonctionnent seules et stockent sur l’appareil ; un serveur peut être relié plus tard."
          },
          {
            "q": "openGym existe-t-il en français ?",
            "a": "Le README compte 27 langues et le dépôt contient un fichier d’interface français ; les textes d’exercices sont traduits pour la plupart."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "openGym convient à qui veut un carnet gratuit sous son contrôle et peut s’utiliser sans aucune IA. Il faut peser la licence distincte des médias, les données reçues par un coach cloud et les exigences de Docker et HTTPS. PromptQuorum n’a rien testé."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[openGym website](https://opengym.ch) — consulté le 25 décembre 2026",
          "[openGym privacy policy](https://opengym.ch/privacy) — consulté le 25 décembre 2026",
          "[openGym README](https://github.com/DuarteSantos8/openGym) — consulté le 25 décembre 2026",
          "[AI Coach documentation](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md) — consulté le 25 décembre 2026",
          "[Release 1.4.7](https://github.com/DuarteSantos8/openGym/releases/tag/v1.4.7) — consulté le 25 décembre 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Pajdo Test et analyse](/fr/power-local-llm/pajdo-review) — Répond à des questions sur le sommeil et le cœur, selon son développeur",
          "[OpenScribe Test et analyse](/fr/power-local-llm/openscribe-review) — Scribe médical qui rédige des notes cliniques",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "openGymレビュー：AIコーチの送信データと要件",
    "seoTitle": "openGymレビュー：AIコーチの送信データと要件",
    "intro": "openGymは、Duarte Santos氏による筋トレと体重の無料オープンソース記録アプリです。iPhone、Android、Apple Watch向けアプリと、自分で運用するWeb版があります。最新版1.4.7は2026年12月13日公開です。本レビューは公式サイト、README、プライバシーポリシー、コーチの文書に基づき、PromptQuorumはインストールも検証もしていません。",
    "metaDescription": "openGymレビュー：スマホか自前サーバーで使う無料のAGPL筋トレ記録。任意のAIコーチが送るデータ、Ollamaでの利用、ライセンスの制限を整理します。",
    "twitterDescription": "openGymレビュー：無料で自前運用できる筋トレ記録と任意のAIコーチ。送信されるデータとAGPLの対象外部分を確認。",
    "audience": "記録を自分の端末やサーバーに置きたい人で、任意のAIコーチがそのデータをどう扱うか知りたいトレーニーです。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "openGym レビュー",
    "targetKeywords": [
      "openGym レビュー",
      "openGym AIコーチ",
      "openGym Ollama",
      "筋トレ記録 セルフホスト",
      "オープンソース 筋トレアプリ",
      "openGym プライバシー"
    ],
    "current_models_mentioned": [
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Apple Watch",
      "Android"
    ],
    "leadAnswerBlock": "**openGymは記録を端末か自分のサーバーに保存する無料の筋トレアプリです。** **AIコーチは任意で初期状態はオフです。クラウド事業者のキーを使うと、トレーニングデータはその事業者に送られます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "クラウドAIなしでもopenGymは使えますか？",
        "answer": "使えます。READMEによると標準構成はAIサービスを呼びません。コーチは自分で設定し、外部事業者かOllamaのような手元ネットワークのモデルを選びます。",
        "bullets": [
          "スマホアプリにアカウントは不要です。",
          "開発元は広告、解析、追跡がないと説明しています。",
          "FitNotes、Strong、Hevy、Apple Healthから取り込めます。",
          "コーチの提案は本人が承認します。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイック回答",
        "anchor": "quick-answer"
      },
      {
        "label": "openGymをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "openGymとは",
        "anchor": "what-is-opengym"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "資料で確認できる機能",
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
        "label": "競合と代替候補",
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
            "text": "openGymは端末単体でも、自分のサーバーと同期しても使えるオープンソースの筋トレ記録アプリです。"
          },
          {
            "type": "plain-terms",
            "text": "セットと体重を記録すると、決まったルールで次の重量を提示し、希望すればAIコーチも追加できます。"
          }
        ],
        "items": [
          "最新版は2026年12月13日の1.4.7で、放置プロジェクト警告の対象外です。",
          "価格はAGPL-3.0の無料。スポンサー向けの限定機能はないと説明されています。",
          "コーチはAnthropic、OpenAI、Gemini、MiniMax、OllamaやLM Studioを含むOpenAI互換エンドポイントに対応します。",
          "エクササイズの動画像は別ライセンスで、openGym内でのみ使えます。",
          "プライバシーポリシーは管理者としてスイスのDuarte Santos氏を挙げています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に確認した公式資料に基づきます。PromptQuorumはopenGymを検証していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "openGymをインストールする前に",
        "content": "**まずデータの保存先と、AIコーチを使うかを決めましょう。**",
        "items": [
          "前面に出ない点：エクササイズの画像とアニメーションはAGPL対象外で、READMEではopenGym内でのみ利用可とされています。",
          "制限：スマホアプリの自前キー方式は、暗号化なしのhttpを家庭内ネットワークのアドレスに限り受け付けます。ブラウザ版はサーバー経由です。",
          "注意：クラウド事業者では履歴、プラン、体重記録、目標が送られ、自己記録と体の計測値もオフにしなければ含まれます。",
          "代替：[Pajdo](/ja/power-local-llm/pajdo-review)はApple端末のヘルスデータを読みます。[OpenScribe](/ja/power-local-llm/openscribe-review)は診療記録向けで、トレーニング用ではありません。",
          "本ページの追加点：コーチのデータの流れと素材ライセンスをまとめて示します。"
        ],
        "note": "本ページは医療やトレーニングの助言ではありません。"
      },
      "overview": {
        "id": "what-is-opengym",
        "title": "openGymとは",
        "content": [
          "**openGymは筋力トレーニングと体重の記録アプリです。** ルーティン作成、休憩タイマー付きの進行、線形やダブルプログレッションなどの目標計算を行います。",
          "READMEによると、アニメーション付きの種目集、筋肉マップ、日本語を含む27言語のUIがあります。ソースは[DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym)です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**スマホアプリはサーバー不要で、自前運用にはDockerが必要です。**"
        ],
        "columns": [
          "項目",
          "入手先・方法"
        ],
        "rows": [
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
        "note": "READMEには約315MBから約760MBまで3種類のAPKがあり、アニメーションの解像度が異なります。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**要件は使い方で変わります。**"
        ],
        "columns": [
          "要件",
          "資料の記載"
        ],
        "rows": [
          {
            "要件": "スマホアプリ",
            "資料の記載": "iPhone、iPad、Android端末。アカウント不要"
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
        "note": "確認した資料にiOSやAndroidの最低バージョンの記載はありません。"
      },
      "features": {
        "id": "key-features",
        "title": "資料で確認できる機能",
        "content": [
          "**以下は開発元の文書に基づき、動作は検証していません。**"
        ],
        "items": [
          "**ガイド付き実施。** 前回の重量が入力され、セット間に休憩タイマーが動きます。",
          "**漸進ルール。** ルーティンや種目ごとに設定でき、目標の理由が表示されます。",
          "**コーチ。** 1週間分の案を作り、記録を見直し、質問に答えます。",
          "**書き出し。** 全データはJSON、記録と体のデータはCSVです。",
          "**MCPサーバー。** 任意のローカルサーバーで、アシスタントが履歴を参照できます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**2026年10月31日更新のプライバシーポリシーは、機能をオンにしない限り記録は端末内に残るとしています。** 外に出る経路は、書き出したバックアップ、接続したサーバー、AIコーチ、Apple HealthやHealth Connect、ジム通知の住所検索、自分で再生するYouTube動画です。",
          "コーチは初回送信の前に事業者とデータ種類を示して確認します。手元ネットワークのモデルは第三者扱いではないため確認は出ません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "開発元の説明であり監査結果ではありません。opengym.chは自前運用のCookieなしUmamiで閲覧数を数えています。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**データを自宅に置きたい人**で、Dockerを運用できる人。",
          "**アカウントなしの無料記録アプリ**を探すスマホ利用者。",
          "**ローカルモデルを持つ人**で、クラウドなしの提案がほしい人。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**コーチの質。** 生成されたプランや助言は確認していません。",
          "**同期。** READMEの結合処理は検証していません。",
          "**通信。** テレメトリなしの説明は通信記録で確かめていません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "プラットフォーム",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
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
        "note": "用途の異なる健康系アプリで、openGymと比較検証したものではありません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "商用のフォークはできますか？",
            "a": "コードはAGPL-3.0で、改変してネット提供する場合はソース公開が必要です。READMEでは素材をそのまま使えるのは非商用フォークのみです。"
          },
          {
            "q": "サーバーなしで使えますか？",
            "a": "使えます。スマホアプリは単体で動き端末に保存します。後からサーバーに接続できます。"
          },
          {
            "q": "日本語の画面はありますか？",
            "a": "リポジトリに日本語の言語ファイルがあり、READMEは27言語としています。種目の文章は多くの言語で翻訳されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "openGymは自分で管理できる無料の記録を求める人に向き、AIなしでも使えます。素材の別ライセンス、クラウドコーチに渡るデータ、DockerとHTTPSの手間を考慮してください。PromptQuorumは検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[openGym website](https://opengym.ch) — 2026年12月25日に確認",
          "[openGym privacy policy](https://opengym.ch/privacy) — 2026年12月25日に確認",
          "[openGym README](https://github.com/DuarteSantos8/openGym) — 2026年12月25日に確認",
          "[AI Coach documentation](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md) — 2026年12月25日に確認",
          "[Release 1.4.7](https://github.com/DuarteSantos8/openGym/releases/tag/v1.4.7) — 2026年12月25日に確認"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Pajdo レビュー](/ja/power-local-llm/pajdo-review) — 開発元によると睡眠と心臓のデータの質問に答えます",
          "[OpenScribe レビュー](/ja/power-local-llm/openscribe-review) — 診療記録を下書きする医療向けスクライブ",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    "title": "openGym: o que o treinador de IA envia e o que exige",
    "seoTitle": "openGym: o que o treinador de IA envia e o que exige",
    "intro": "O openGym é um diário de musculação e peso corporal gratuito e de código aberto, criado por Duarte Santos, com apps para iPhone, Android e Apple Watch e uma versão web auto-hospedada. A versão mais recente, 1.4.7, é de 13 de dezembro de 2026. A análise se baseia no site, no README, na política de privacidade e na documentação do treinador; a PromptQuorum não instalou nem testou o app.",
    "metaDescription": "openGym: diário de treino AGPL gratuito no celular ou no seu servidor. O que o treinador de IA envia, uso com Ollama e limites das licenças.",
    "twitterDescription": "openGym: diário de treino gratuito e auto-hospedável com treinador de IA opcional. O que ele envia e o que a AGPL não cobre.",
    "audience": "Quem treina e quer o registro no próprio celular ou servidor e saber o que o treinador de IA opcional faz com ele.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "openGym análise",
    "targetKeywords": [
      "openGym análise",
      "openGym treinador IA",
      "openGym Ollama",
      "diário de treino auto-hospedado",
      "app de treino código aberto",
      "openGym privacidade"
    ],
    "current_models_mentioned": [
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Apple Watch",
      "Android"
    ],
    "leadAnswerBlock": "**O openGym é um diário de treino gratuito que guarda seus registros no celular ou no seu servidor.** **O treinador de IA é opcional e vem desligado; com a chave de um provedor na nuvem, seus dados de treino vão para ele.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O openGym funciona sem IA na nuvem?",
        "answer": "Sim. Segundo o README, uma instalação padrão não chama nenhum serviço de IA. Você configura o treinador, com um provedor hospedado ou um modelo da sua rede como o Ollama.",
        "bullets": [
          "Os apps de celular não exigem conta.",
          "O projeto afirma que o app não tem anúncios, análises nem rastreamento.",
          "Importa do FitNotes, Strong, Hevy e Apple Health.",
          "Você aprova cada mudança sugerida pelo treinador."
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
        "label": "Antes de instalar o openGym",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o openGym?",
        "anchor": "what-is-opengym"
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
        "label": "Leia também",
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
            "text": "O openGym é um diário de treino de código aberto que roda só no celular ou sincroniza com o seu servidor."
          },
          {
            "type": "plain-terms",
            "text": "Você registra séries e peso, o app sugere as próximas cargas por regras fixas e um treinador de IA pode ser adicionado."
          }
        ],
        "items": [
          "Versão atual: 1.4.7, de 13 de dezembro de 2026, sem aviso de projeto parado.",
          "Preço: gratuito sob AGPL-3.0; o projeto diz não reservar nada a patrocinadores.",
          "IA: o treinador aceita Anthropic, OpenAI, Gemini, MiniMax ou qualquer endpoint compatível com OpenAI, inclusive Ollama e LM Studio.",
          "Mídia: as animações de exercícios têm licença separada, para uso só no openGym.",
          "Autor: a política de privacidade cita Duarte Santos, Suíça, como responsável."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Análise baseada em fontes do projeto consultadas em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o openGym."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o openGym",
        "content": "**Decida primeiro onde os dados devem ficar e se você quer o treinador de IA.**",
        "items": [
          "Não é dito de cara: imagens e animações de exercícios não estão sob a AGPL; segundo o README, só podem ser usadas no openGym.",
          "Limite conhecido: o treinador com chave própria no app aceita http sem criptografia só em endereços da rede doméstica; no navegador ele passa pelo seu servidor.",
          "Cuidado: com um provedor na nuvem, o pedido leva histórico, plano, pesagens e metas; recordes e medidas corporais vão junto a menos que você desligue.",
          "Alternativas: o [Pajdo](/pt/power-local-llm/pajdo-review) lê dados do Apple Health em aparelhos Apple; o [OpenScribe](/pt/power-local-llm/openscribe-review) é para notas clínicas, não para treino.",
          "O que esta página acrescenta: o fluxo de dados do treinador e a licença das mídias em um só lugar."
        ],
        "note": "Esta página não é orientação médica nem de treino."
      },
      "overview": {
        "id": "what-is-opengym",
        "title": "O que é o openGym?",
        "content": [
          "**O openGym registra musculação e peso corporal.** Ele planeja rotinas, conduz as sessões com cronômetro de descanso e calcula metas por regras como progressão linear ou dupla.",
          "O README cita uma biblioteca de exercícios animados, um mapa muscular e 27 idiomas de interface. O código está em [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Os apps de celular dispensam servidor; para auto-hospedar é preciso Docker.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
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
        "note": "O README lista três tamanhos de APK, de cerca de 315 MB a cerca de 760 MB, que mudam na resolução das animações."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Os requisitos dependem do caminho escolhido.**"
        ],
        "columns": [
          "Item",
          "O que as fontes dizem"
        ],
        "rows": [
          {
            "Item": "App de celular",
            "O que as fontes dizem": "iPhone, iPad ou Android; sem conta"
          },
          {
            "Item": "Auto-hospedagem",
            "O que as fontes dizem": "Docker com Compose; HTTPS em um domínio para usar passkeys pelo celular"
          },
          {
            "Item": "Treinador de IA",
            "O que as fontes dizem": "Sua chave de API ou um endpoint compatível como o Ollama"
          }
        ],
        "note": "As fontes lidas não informam versão mínima de iOS ou Android."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Estes pontos vêm da documentação do projeto e não foram testados.**"
        ],
        "items": [
          "**Sessões guiadas.** As cargas anteriores vêm preenchidas e há descanso entre as séries.",
          "**Regras de progressão.** Por rotina ou exercício, com explicação de cada meta.",
          "**Treinador.** Monta uma semana de rotinas, revisa o registro e responde perguntas.",
          "**Exportação.** Todos os dados em JSON; treinos e medidas em CSV.",
          "**Servidor MCP.** Um servidor local opcional deixa um assistente ler seu histórico."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A política de privacidade, alterada em 31 de outubro de 2026, diz que o registro fica no celular enquanto você não ligar nada.** As saídas são um backup exportado, um servidor conectado, o treinador de IA, o Apple Health ou o Health Connect, a busca de endereço do lembrete de academia e vídeos do YouTube que você tocar.",
          "Antes do primeiro pedido o treinador pergunta e mostra o provedor e os dados. Um modelo na sua rede não conta como terceiro, então não aparece aviso."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor, não uma auditoria. O site opengym.ch conta visitas com Umami auto-hospedado, sem cookies."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Quem quer os dados em casa** e consegue manter um serviço Docker.",
          "**Usuários de celular que procuram um diário grátis** sem conta.",
          "**Quem tem um modelo local** e quer sugestões sem provedor na nuvem."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Qualidade do treinador.** Nenhum plano ou conselho gerado foi conferido.",
          "**Sincronização.** A mesclagem descrita no README não foi testada.",
          "**Tráfego de rede.** A ausência de telemetria não foi verificada por captura."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[Pajdo](/pt/power-local-llm/pajdo-review)",
            "Plataformas": "iPhone, iPad, Apple Watch",
            "Preço / licença": "Grátis com Pro pago / código fechado",
            "Principal diferença": "Responde perguntas sobre sono e coração, segundo o desenvolvedor"
          },
          {
            "Aplicativo": "[OpenScribe](/pt/power-local-llm/openscribe-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Escriba médico que redige notas clínicas"
          }
        ],
        "note": "São apps para outras tarefas de saúde; nenhum foi testado contra o openGym."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Um fork comercial pode usar?",
            "a": "O código é AGPL-3.0, então um serviço de rede modificado precisa oferecer a fonte. Segundo o README, só um fork não comercial pode manter as mídias de exercícios sem alteração."
          },
          {
            "q": "Dá para usar sem servidor?",
            "a": "Sim. Os apps funcionam sozinhos e salvam no aparelho; um servidor pode ser ligado depois."
          },
          {
            "q": "Há interface em português?",
            "a": "O README conta 27 idiomas e o repositório tem um arquivo em português do Brasil; os textos dos exercícios estão traduzidos na maioria deles."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O openGym serve a quem quer um diário gratuito sob seu controle e funciona também sem IA. Pese a licença separada das mídias, os dados recebidos por um treinador na nuvem e a exigência de Docker e HTTPS. A PromptQuorum não fez testes."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[openGym website](https://opengym.ch) — consultado em 25 de dezembro de 2026",
          "[openGym privacy policy](https://opengym.ch/privacy) — consultado em 25 de dezembro de 2026",
          "[openGym README](https://github.com/DuarteSantos8/openGym) — consultado em 25 de dezembro de 2026",
          "[AI Coach documentation](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md) — consultado em 25 de dezembro de 2026",
          "[Release 1.4.7](https://github.com/DuarteSantos8/openGym/releases/tag/v1.4.7) — consultado em 25 de dezembro de 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Pajdo Análise](/pt/power-local-llm/pajdo-review) — Responde perguntas sobre sono e coração, segundo o desenvolvedor",
          "[OpenScribe Análise](/pt/power-local-llm/openscribe-review) — Escriba médico que redige notas clínicas",
          "[Diretório de software para LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "مراجعة openGym: ما الذي يرسله مدرب الذكاء الاصطناعي",
    "seoTitle": "مراجعة openGym: ما يرسله مدرب الذكاء الاصطناعي ويتطلبه",
    "intro": "openGym تطبيق مجاني مفتوح المصدر لتسجيل تمارين المقاومة ووزن الجسم من تطوير Duarte Santos، مع تطبيقات لـ iPhone وAndroid وApple Watch ونسخة ويب تستضيفها بنفسك. صدر أحدث إصدار 1.4.7 في 13 ديسمبر 2026. تستند هذه المراجعة إلى الموقع وملف README وسياسة الخصوصية ووثائق المدرب؛ ولم تثبّت PromptQuorum التطبيق أو تختبره.",
    "metaDescription": "مراجعة openGym: سجل تمارين مجاني بترخيص AGPL على الهاتف أو خادمك. ما يرسله المدرب الاختياري، وتشغيله مع Ollama، وحدود الترخيص.",
    "twitterDescription": "مراجعة openGym: سجل تمارين مجاني تستضيفه بنفسك مع مدرب ذكاء اصطناعي اختياري. ما يرسله وما لا يشمله ترخيص AGPL.",
    "audience": "من يريد إبقاء سجل تمارينه على هاتفه أو خادمه ومعرفة ما يفعله مدرب الذكاء الاصطناعي الاختياري به.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة openGym",
    "targetKeywords": [
      "مراجعة openGym",
      "مدرب ذكاء اصطناعي openGym",
      "openGym مع Ollama",
      "تطبيق تمارين ذاتي الاستضافة",
      "سجل تمارين مفتوح المصدر",
      "خصوصية openGym"
    ],
    "current_models_mentioned": [
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Apple Watch",
      "Android"
    ],
    "leadAnswerBlock": "**openGym تطبيق تمارين مجاني يحفظ سجلك على هاتفك أو على خادمك.** **مدرب الذكاء الاصطناعي اختياري ومغلق افتراضيًا؛ ومع مفتاح مزود سحابي تُرسل بيانات تمارينك إليه.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل openGym دون ذكاء اصطناعي سحابي؟",
        "answer": "نعم. يذكر README أن التثبيت الافتراضي لا يستدعي أي خدمة ذكاء اصطناعي. تضبط المدرب بنفسك مع مزود مستضاف أو نموذج في شبكتك مثل Ollama.",
        "bullets": [
          "تطبيقات الهاتف لا تحتاج إلى حساب.",
          "يقول المشروع إن التطبيق خالٍ من الإعلانات والتحليلات والتتبع.",
          "يستورد من FitNotes وStrong وHevy وApple Health.",
          "توافق على كل تغيير يقترحه المدرب."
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
        "label": "قبل تثبيت openGym",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو openGym؟",
        "anchor": "what-is-opengym"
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
        "label": "الميزات المؤكدة من المصادر",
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
        "label": "مقالات ذات صلة",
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
            "text": "openGym سجل تمارين مفتوح المصدر يعمل على الهاتف وحده أو يتزامن مع خادم تستضيفه."
          },
          {
            "type": "plain-terms",
            "text": "تسجل المجموعات ووزن الجسم، ويقترح التطبيق الأوزان التالية بقواعد ثابتة، ويمكن إضافة مدرب ذكاء اصطناعي."
          }
        ],
        "items": [
          "الإصدار الحالي 1.4.7 بتاريخ 13 ديسمبر 2026، فلا ينطبق تنبيه المشروع المتوقف.",
          "السعر: مجاني بترخيص AGPL-3.0، ويقول المشروع إنه لا يحجب شيئًا لصالح الرعاة.",
          "المدرب يدعم Anthropic وOpenAI وGemini وMiniMax أو أي نقطة متوافقة مع OpenAI، ومنها Ollama وLM Studio.",
          "صور التمارين المتحركة مرخصة على حدة للاستخدام داخل openGym فقط.",
          "تسمي سياسة الخصوصية Duarte Santos من سويسرا مسؤولًا عن البيانات."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تعتمد المراجعة على مصادر المشروع المقروءة في 25 ديسمبر 2026. لم تثبّت PromptQuorum تطبيق openGym أو تختبره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت openGym",
        "content": "**قرر أولًا أين تبقى بياناتك وهل تريد المدرب أصلًا.**",
        "items": [
          "ما لا يُقال في البداية: صور التمارين ورسومها المتحركة لا تخضع لـ AGPL، ويقول README إنها للاستخدام في openGym فقط.",
          "قيد معروف: مدرب المفتاح الخاص في تطبيق الهاتف يقبل http غير المشفر لعناوين الشبكة المنزلية فقط، وفي المتصفح يعمل عبر خادمك.",
          "انتبه: مع مزود سحابي يشمل الطلب السجل والخطة وقياسات الوزن والأهداف، وتُضم الأرقام القياسية ومقاسات الجسم ما لم تعطلها.",
          "البدائل: يقرأ [Pajdo](/ar/power-local-llm/pajdo-review) بيانات Apple Health على أجهزة Apple، أما [OpenScribe](/ar/power-local-llm/openscribe-review) فللملاحظات السريرية لا للتمارين.",
          "ما تضيفه هذه الصفحة: مسار بيانات المدرب وترخيص الوسائط في مكان واحد."
        ],
        "note": "هذه الصفحة ليست نصيحة طبية ولا تدريبية."
      },
      "overview": {
        "id": "what-is-opengym",
        "title": "ما هو openGym؟",
        "content": [
          "**openGym سجل لتمارين المقاومة ووزن الجسم.** يخطط الجداول ويقود الحصص بمؤقت للراحة ويحسب الأهداف بقواعد تدرج خطي أو مزدوج.",
          "يذكر README مكتبة تمارين برسوم متحركة وخريطة عضلات و27 لغة للواجهة. الشيفرة في [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**تطبيقات الهاتف لا تحتاج إلى خادم، أما الاستضافة الذاتية فتحتاج إلى Docker.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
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
        "note": "يذكر README ثلاثة أحجام لملف APK من نحو 315 ميغابايت إلى نحو 760 ميغابايت تختلف في دقة الرسوم."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**تختلف المتطلبات حسب الطريقة التي تختارها.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "تطبيق الهاتف",
            "ما تقوله المصادر": "iPhone أو iPad أو Android دون حساب"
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
        "note": "لا تذكر المصادر المقروءة حدًا أدنى لإصدار iOS أو Android."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات المؤكدة من المصادر",
        "content": [
          "**هذه النقاط من وثائق المشروع ولم تُختبر.**"
        ],
        "items": [
          "**حصص موجهة.** تظهر أوزان المرة السابقة ويعمل مؤقت راحة بين المجموعات.",
          "**قواعد التدرج.** لكل جدول أو تمرين مع تفسير كل هدف.",
          "**المدرب.** يقترح جدولًا أسبوعيًا ويراجع السجل ويجيب عن الأسئلة.",
          "**التصدير.** كل البيانات بصيغة JSON، والتمارين والقياسات بصيغة CSV.",
          "**خادم MCP.** خادم محلي اختياري يتيح لمساعد قراءة سجلك."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول سياسة الخصوصية، المعدلة في 31 أكتوبر 2026، إن السجل يبقى على الهاتف ما لم تُشغّل شيئًا.** مسارات الخروج: نسخة احتياطية تصدّرها، وخادم تربطه، والمدرب، وApple Health أو Health Connect، والبحث عن عنوان تذكير النادي، وفيديوهات YouTube التي تضغطها.",
          "يطلب المدرب موافقتك قبل أول طلب ويعرض المزود ونوع البيانات. ولا يُعد النموذج في شبكتك طرفًا ثالثًا فلا يظهر الطلب."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر وليست نتيجة تدقيق. يحصي موقع opengym.ch الزيارات بأداة Umami مستضافة ذاتيًا دون ملفات تعريف ارتباط."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**من يريد بياناته في منزله** ويستطيع تشغيل خدمة Docker.",
          "**مستخدمو الهاتف الباحثون عن سجل مجاني** دون حساب.",
          "**من لديه نموذج محلي** ويريد اقتراحات دون مزود سحابي."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**جودة المدرب.** لم يُراجع أي جدول أو نصيحة ينتجها.",
          "**المزامنة.** لم تُختبر طريقة الدمج الموصوفة في README.",
          "**حركة الشبكة.** لم يُتحقق من غياب القياس عن بعد بالتقاط الحزم."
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
        "note": "هذه تطبيقات لمهام صحية أخرى، ولم يُقارن أي منها باختبار مع openGym."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يصلح لنسخة تجارية معدلة؟",
            "a": "الشيفرة بترخيص AGPL-3.0، فعلى الخدمة الشبكية المعدلة إتاحة مصدرها. ويقول README إن النسخ غير التجارية وحدها تُبقي وسائط التمارين دون تعديل."
          },
          {
            "q": "هل يعمل دون خادم؟",
            "a": "نعم. تعمل تطبيقات الهاتف وحدها وتحفظ على الجهاز، ويمكن ربط خادم لاحقًا."
          },
          {
            "q": "هل تتوفر واجهة عربية؟",
            "a": "يذكر README 27 لغة منها العربية من اليمين إلى اليسار، ونصوص التمارين مترجمة في معظمها."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب openGym من يريد سجلًا مجانيًا تحت سيطرته، ويعمل دون ذكاء اصطناعي. يجب وزن ترخيص الوسائط المنفصل والبيانات التي يتلقاها مدرب سحابي ومتطلبات Docker وHTTPS. لم تُجرِ PromptQuorum أي اختبار."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[openGym website](https://opengym.ch) — اطُّلع عليه في 25 ديسمبر 2026",
          "[openGym privacy policy](https://opengym.ch/privacy) — اطُّلع عليه في 25 ديسمبر 2026",
          "[openGym README](https://github.com/DuarteSantos8/openGym) — اطُّلع عليه في 25 ديسمبر 2026",
          "[AI Coach documentation](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md) — اطُّلع عليه في 25 ديسمبر 2026",
          "[Release 1.4.7](https://github.com/DuarteSantos8/openGym/releases/tag/v1.4.7) — اطُّلع عليه في 25 ديسمبر 2026"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[Pajdo مراجعة](/ar/power-local-llm/pajdo-review) — يجيب عن أسئلة النوم والقلب وفق مطوره",
          "[OpenScribe مراجعة](/ar/power-local-llm/openscribe-review) — كاتب طبي يصوغ الملاحظات السريرية",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "openGym 评测：AI 教练发送什么数据",
    "seoTitle": "openGym 评测：AI 教练会发送哪些训练数据",
    "intro": "openGym 是 Duarte Santos 开发的免费开源力量训练和体重记录工具，提供 iPhone、Android、Apple Watch 应用以及自行部署的网页版。最新版本 1.4.7 于 2026年12月13日发布。本文依据官网、README、隐私政策和 AI 教练文档撰写；PromptQuorum 没有安装或测试该应用。",
    "metaDescription": "openGym 评测：免费 AGPL 健身记录，可只用手机或自建服务器。可选 AI 教练会发送哪些数据、如何配合 Ollama 使用以及许可证限制。",
    "twitterDescription": "openGym 评测：免费、可自建的训练记录与可选 AI 教练。发送哪些数据，AGPL 又不涵盖什么。",
    "audience": "希望训练记录留在自己手机或服务器上，并想知道可选 AI 教练如何使用这些数据的训练者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "openGym 评测",
    "targetKeywords": [
      "openGym 评测",
      "openGym AI 教练",
      "openGym Ollama",
      "自建健身记录",
      "开源训练记录应用",
      "openGym 隐私"
    ],
    "current_models_mentioned": [
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Apple Watch",
      "Android"
    ],
    "leadAnswerBlock": "**openGym 是把记录保存在手机或自己服务器上的免费健身应用。** **AI 教练为可选功能，默认关闭；使用云端服务商密钥时，训练数据会发给该服务商。**",
    "quickAnswerTop": {
      "zh": {
        "question": "openGym 不用云端 AI 也能用吗？",
        "answer": "可以。README 称默认安装不会调用任何 AI 服务。教练需自行配置，可选托管服务商，也可选局域网内的模型，例如 Ollama。",
        "bullets": [
          "手机应用无需账号。",
          "开发者称应用内没有广告、统计或跟踪。",
          "可从 FitNotes、Strong、Hevy 和 Apple Health 导入。",
          "教练提出的每项改动都需你确认。"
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
        "label": "安装 openGym 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "openGym 是什么？",
        "anchor": "what-is-opengym"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "资料可确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁用",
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
        "label": "总结",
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
            "text": "openGym 是开源训练记录应用，可只在手机运行，也可与自建服务器同步。"
          },
          {
            "type": "plain-terms",
            "text": "你记录组数和体重，应用按固定规则给出下次重量，需要时再接入 AI 教练。"
          }
        ],
        "items": [
          "当前版本为 2026年12月13日的 1.4.7，不触发项目停滞警告。",
          "价格：AGPL-3.0 免费，项目称不为赞助者保留任何功能。",
          "教练支持 Anthropic、OpenAI、Gemini、MiniMax 或任何兼容 OpenAI 的端点，包括 Ollama 和 LM Studio。",
          "动作动画另行授权，仅限在 openGym 中使用。",
          "隐私政策写明控制者为瑞士的 Duarte Santos。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文依据 2026年12月25日查阅的项目资料。PromptQuorum 未安装或测试 openGym。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 openGym 之前",
        "content": "**先决定数据放在哪里，以及是否需要 AI 教练。**",
        "items": [
          "不易注意：动作图片和动画不适用 AGPL，README 称只能在 openGym 中使用。",
          "已知限制：手机端自带密钥模式仅对家庭网络地址接受未加密 http；浏览器版由服务器调用教练。",
          "注意：使用云端服务商时，请求包含训练历史、计划、称重和目标；个人纪录和身体围度若未关闭也会包含。",
          "替代选择：[Pajdo](/zh/power-local-llm/pajdo-review) 在苹果设备上读取健康数据；[OpenScribe](/zh/power-local-llm/openscribe-review) 用于临床记录而非训练。",
          "本页补充：把教练的数据流向和素材许可证放在一起说明。"
        ],
        "note": "本页不构成医疗或训练建议。"
      },
      "overview": {
        "id": "what-is-opengym",
        "title": "openGym 是什么？",
        "content": [
          "**openGym 记录力量训练和体重。** 它可制定计划、带休息计时引导训练，并按线性或双重递进等规则计算目标。",
          "README 列出带动画的动作库、肌肉图和含中文在内的 27 种界面语言。源码在 [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym)。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**手机应用无需服务器，自建则需要 Docker。**"
        ],
        "columns": [
          "选项",
          "获取途径"
        ],
        "rows": [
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
        "note": "README 列出约 315MB 到约 760MB 的三种 APK，区别在动画分辨率。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "系统要求",
        "content": [
          "**要求取决于使用方式。**"
        ],
        "columns": [
          "项目",
          "资料的说法"
        ],
        "rows": [
          {
            "项目": "手机应用",
            "资料的说法": "iPhone、iPad 或 Android，无需账号"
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
        "note": "所查资料未说明最低 iOS 或 Android 版本。"
      },
      "features": {
        "id": "key-features",
        "title": "资料可确认的功能",
        "content": [
          "**以下内容来自项目文档，未经测试。**"
        ],
        "items": [
          "**引导训练。** 自动填入上次重量，组间运行休息计时。",
          "**递进规则。** 按计划或动作设置，并解释每个目标。",
          "**教练。** 草拟一周计划、复盘记录并回答问题。",
          "**导出。** 全部数据为 JSON，训练与身体数据为 CSV。",
          "**MCP 服务器。** 可选的本地服务器让助手读取训练历史。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**2026年10月31日修订的隐私政策称，只要你不开启功能，记录就留在手机上。** 对外途径包括导出的备份、连接的服务器、AI 教练、Apple Health 或 Health Connect、健身房提醒的地址搜索，以及你点开的 YouTube 视频。",
          "首次请求前教练会征询同意并显示服务商和数据类型。局域网内的模型不算第三方，因此不弹出提示。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发者声明，并非审计结论。opengym.ch 网站用自建、无 Cookie 的 Umami 统计访问量。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁用",
        "items": [
          "**想把数据留在家里**、能维护 Docker 服务的人。",
          "**寻找无账号免费记录工具**的手机用户。",
          "**拥有本地模型**、希望不经云端获得建议的人。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**教练质量。** 未检查其生成的任何计划或建议。",
          "**同步。** README 描述的合并逻辑未经测试。",
          "**网络流量。** 无遥测的说法未通过抓包验证。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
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
        "note": "这些应用解决其他健康任务，均未与 openGym 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "可以做商业分支吗？",
            "a": "代码为 AGPL-3.0，修改后以网络服务提供须公开源码。README 称只有非商业分支可原样保留动作素材。"
          },
          {
            "q": "没有服务器能用吗？",
            "a": "能。手机应用可独立运行并保存在设备上，日后可再连接服务器。"
          },
          {
            "q": "有中文界面吗？",
            "a": "README 称支持 27 种语言，仓库含简体和繁体中文语言文件，多数语言的动作文字也已翻译。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "总结",
        "content": "openGym 适合想自己掌控免费训练记录的人，完全不用 AI 也能使用。需权衡素材的单独许可证、云端教练接收的数据以及 Docker 与 HTTPS 的要求。PromptQuorum 没有做任何测试。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[openGym website](https://opengym.ch) — 2026年12月25日查阅",
          "[openGym privacy policy](https://opengym.ch/privacy) — 2026年12月25日查阅",
          "[openGym README](https://github.com/DuarteSantos8/openGym) — 2026年12月25日查阅",
          "[AI Coach documentation](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md) — 2026年12月25日查阅",
          "[Release 1.4.7](https://github.com/DuarteSantos8/openGym/releases/tag/v1.4.7) — 2026年12月25日查阅"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Pajdo 评测](/zh/power-local-llm/pajdo-review) — 据开发者称可回答睡眠和心脏数据问题",
          "[OpenScribe 评测](/zh/power-local-llm/openscribe-review) — 起草临床记录的医疗书记工具",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    "title": "openGym 리뷰: AI 코치가 보내는 데이터",
    "seoTitle": "openGym 리뷰: AI 코치가 전송하는 데이터와 요건",
    "intro": "openGym은 Duarte Santos가 만든 무료 오픈소스 근력 운동 및 체중 기록 앱입니다. iPhone, Android, Apple Watch 앱과 직접 호스팅하는 웹 버전이 있습니다. 최신 버전 1.4.7은 2026년 12월 13일에 공개되었습니다. 이 글은 공식 사이트, README, 개인정보 처리방침, 코치 문서를 바탕으로 하며 PromptQuorum은 설치나 테스트를 하지 않았습니다.",
    "metaDescription": "openGym 리뷰: 휴대폰이나 내 서버에 저장하는 무료 AGPL 운동 기록 앱. 선택형 AI 코치의 전송 데이터, Ollama 사용법, 라이선스 한계를 정리합니다.",
    "twitterDescription": "openGym 리뷰: 직접 호스팅 가능한 무료 운동 기록과 선택형 AI 코치. 무엇이 전송되고 AGPL이 다루지 않는 것은 무엇인지 확인합니다.",
    "audience": "기록을 내 휴대폰이나 서버에 두고 싶고 선택형 AI 코치가 데이터를 어떻게 쓰는지 알고 싶은 운동인입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "openGym 리뷰",
    "targetKeywords": [
      "openGym 리뷰",
      "openGym AI 코치",
      "openGym Ollama",
      "셀프 호스팅 운동 기록",
      "오픈소스 운동 앱",
      "openGym 개인정보"
    ],
    "current_models_mentioned": [
      "Ollama"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Apple Watch",
      "Android"
    ],
    "leadAnswerBlock": "**openGym은 기록을 휴대폰이나 내 서버에 두는 무료 운동 앱입니다.** **AI 코치는 선택 사항이며 기본적으로 꺼져 있고, 클라우드 업체 키를 쓰면 훈련 데이터가 그 업체로 전송됩니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "클라우드 AI 없이도 openGym을 쓸 수 있습니까?",
        "answer": "가능합니다. README에 따르면 기본 설치는 AI 서비스를 호출하지 않습니다. 코치는 직접 설정하며 외부 업체나 Ollama 같은 내부망 모델을 고릅니다.",
        "bullets": [
          "휴대폰 앱은 계정이 필요 없습니다.",
          "개발자는 앱에 광고, 분석, 추적이 없다고 밝힙니다.",
          "FitNotes, Strong, Hevy, Apple Health에서 가져옵니다.",
          "코치가 제안한 변경은 직접 승인합니다."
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
        "label": "openGym 설치 전에 확인할 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "openGym란 무엇인가",
        "anchor": "what-is-opengym"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "자료로 확인되는 기능",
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
            "text": "openGym은 휴대폰 단독으로 또는 내 서버와 동기화해 쓰는 오픈소스 운동 기록 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "세트와 체중을 기록하면 정해진 규칙으로 다음 중량을 제안하고 원하면 AI 코치를 붙일 수 있습니다."
          }
        ],
        "items": [
          "최신 버전은 2026년 12월 13일의 1.4.7이어서 방치 프로젝트 경고 대상이 아닙니다.",
          "가격은 AGPL-3.0 무료이며 후원자 전용 기능은 없다고 설명합니다.",
          "코치는 Anthropic, OpenAI, Gemini, MiniMax와 Ollama, LM Studio를 포함한 OpenAI 호환 엔드포인트를 지원합니다.",
          "운동 애니메이션은 별도 라이선스이며 openGym 안에서만 쓸 수 있습니다.",
          "개인정보 처리방침은 관리자를 스위스의 Duarte Santos로 명시합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 확인한 프로젝트 자료 기준이며 PromptQuorum은 openGym을 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "openGym 설치 전에 확인할 사항",
        "content": "**데이터를 어디에 둘지와 AI 코치를 쓸지를 먼저 정하십시오.**",
        "items": [
          "눈에 띄지 않는 점: 운동 이미지와 애니메이션은 AGPL 적용 대상이 아니며 README는 openGym 내 사용만 허용합니다.",
          "알려진 제한: 휴대폰 앱의 개인 키 방식은 암호화 없는 http를 가정 내부망 주소에만 허용하고, 브라우저에서는 서버를 거칩니다.",
          "주의: 클라우드 업체를 쓰면 기록, 계획, 체중, 목표가 전송되며 끄지 않으면 개인 기록과 신체 치수도 포함됩니다.",
          "대안: [Pajdo](/ko/power-local-llm/pajdo-review)는 애플 기기의 건강 데이터를 읽고, [OpenScribe](/ko/power-local-llm/openscribe-review)는 훈련이 아닌 진료 기록용입니다.",
          "이 글이 더하는 것: 코치의 데이터 흐름과 미디어 라이선스를 한곳에 정리했습니다."
        ],
        "note": "이 글은 의학적 조언이나 훈련 지도가 아닙니다."
      },
      "overview": {
        "id": "what-is-opengym",
        "title": "openGym란 무엇인가",
        "content": [
          "**openGym은 근력 운동과 체중을 기록하는 앱입니다.** 루틴을 짜고 휴식 타이머로 세션을 안내하며 선형·이중 점진 같은 규칙으로 목표를 계산합니다.",
          "README에 따르면 애니메이션 운동 라이브러리, 근육 지도, 한국어를 포함한 27개 언어 화면이 있습니다. 소스는 [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym)에 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**휴대폰 앱은 서버가 필요 없고 직접 호스팅에는 Docker가 필요합니다.**"
        ],
        "columns": [
          "항목",
          "받는 곳"
        ],
        "rows": [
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
        "note": "README는 약 315MB에서 약 760MB까지 세 가지 APK를 안내하며 애니메이션 해상도가 다릅니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**요건은 사용 방식에 따라 다릅니다.**"
        ],
        "columns": [
          "구분",
          "자료의 설명"
        ],
        "rows": [
          {
            "구분": "휴대폰 앱",
            "자료의 설명": "iPhone, iPad 또는 Android, 계정 불필요"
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
        "note": "확인한 자료에는 최소 iOS·Android 버전이 없습니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료로 확인되는 기능",
        "content": [
          "**다음은 프로젝트 문서 내용이며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**안내 세션.** 지난번 중량이 채워지고 세트 사이에 휴식 타이머가 돕니다.",
          "**점진 규칙.** 루틴이나 운동별로 설정하며 목표 이유를 보여 줍니다.",
          "**코치.** 일주일 루틴을 짜고 기록을 검토하며 질문에 답합니다.",
          "**내보내기.** 전체 데이터는 JSON, 운동과 신체 데이터는 CSV입니다.",
          "**MCP 서버.** 선택형 로컬 서버로 어시스턴트가 기록을 읽을 수 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**2026년 10월 31일에 개정된 처리방침은 기능을 켜지 않는 한 기록이 휴대폰에 남는다고 밝힙니다.** 외부 경로는 내보낸 백업, 연결한 서버, AI 코치, Apple Health나 Health Connect, 헬스장 알림의 주소 검색, 직접 재생하는 YouTube 영상입니다.",
          "코치는 첫 요청 전에 업체와 데이터 종류를 보여 주고 동의를 구합니다. 내부망 모델은 제3자가 아니므로 묻지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발자의 설명이며 감사 결과가 아닙니다. opengym.ch는 직접 운영하는 쿠키 없는 Umami로 방문 수를 셉니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**데이터를 집에 두고 싶고** Docker를 운영할 수 있는 분.",
          "**계정 없는 무료 기록 앱**을 찾는 휴대폰 사용자.",
          "**로컬 모델이 있고** 클라우드 없이 제안을 받고 싶은 분."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**코치 품질.** 생성된 계획이나 조언은 확인하지 않았습니다.",
          "**동기화.** README의 병합 방식은 테스트하지 않았습니다.",
          "**네트워크 트래픽.** 원격 측정이 없다는 설명은 패킷으로 확인하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격／라이선스",
          "주요 차이"
        ],
        "rows": [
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
        "note": "다른 건강 과제를 다루는 앱이며 openGym과 비교 테스트한 적은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "상업용 포크가 가능합니까?",
            "a": "코드는 AGPL-3.0이므로 수정한 네트워크 서비스는 소스를 제공해야 합니다. README는 비상업 포크만 운동 미디어를 그대로 둘 수 있다고 합니다."
          },
          {
            "q": "서버 없이 쓸 수 있습니까?",
            "a": "가능합니다. 휴대폰 앱은 단독으로 동작해 기기에 저장하며 나중에 서버를 연결할 수 있습니다."
          },
          {
            "q": "한국어 화면이 있습니까?",
            "a": "저장소에 한국어 언어 파일이 있고 README는 27개 언어를 안내합니다. 운동 설명은 대부분의 언어로 번역되어 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "openGym은 스스로 관리하는 무료 운동 기록을 원하는 사람에게 맞고 AI 없이도 쓸 수 있습니다. 별도의 미디어 라이선스, 클라우드 코치에 전달되는 데이터, Docker와 HTTPS 요건을 따져 보십시오. PromptQuorum은 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[openGym website](https://opengym.ch) — 2026년 12월 25일 확인",
          "[openGym privacy policy](https://opengym.ch/privacy) — 2026년 12월 25일 확인",
          "[openGym README](https://github.com/DuarteSantos8/openGym) — 2026년 12월 25일 확인",
          "[AI Coach documentation](https://github.com/DuarteSantos8/openGym/blob/main/docs/AI_COACH.md) — 2026년 12월 25일 확인",
          "[Release 1.4.7](https://github.com/DuarteSantos8/openGym/releases/tag/v1.4.7) — 2026년 12월 25일 확인"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Pajdo 리뷰](/ko/power-local-llm/pajdo-review) — 개발자에 따르면 수면·심장 데이터 질문에 답합니다",
          "[OpenScribe 리뷰](/ko/power-local-llm/openscribe-review) — 진료 기록 초안을 만드는 의료용 도구",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
