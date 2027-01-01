// DeftHand Review
// Slug: defthand-review
// Companion to: phoneclaw-review, phone-harness-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/Joker-x-dev/DeftHand (README, release v1.0.0-beta.3, UmengAnalytics.kt, PlatformBootstrapper.kt, MainActivity.kt, manifests), hand.jokerxdev.com (home page, permissions and privacy sections, market section).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    originalSource: "https://hand.jokerxdev.com",
    nugget: {
      angle: "AI actions saved as rules or macros",
      fact: "Actions performed by DeftHand’s AI agent can be saved as rules or macros, and existing ones can be edited by the AI, per the README.",
      sourceUrl: "https://github.com/Joker-x-dev/DeftHand",
      readDate: "2027-01-01"
    },
    title: "DeftHand Review: Android Agent That Saves Tasks as Macros",
    seoTitle: "DeftHand Review: Android Agent That Saves Tasks as Macros",
    intro: "DeftHand (妙手) is an open-source Android app by the developer Joker-x-dev that lets an AI model operate your phone. This review covers version 1.0.0-beta.4, a pre-release published on 29 December 2026. It rests on the [GitHub repository](https://github.com/Joker-x-dev/DeftHand), its source code and the [official website](https://hand.jokerxdev.com), read on 25 December 2026. The release details were checked on 1 January 2027.",
    metaDescription: "DeftHand is a free, open-source Android agent: describe a goal, then save what the AI did as rules or macros. On-device models, setup and permissions.",
    twitterDescription: "DeftHand review: an open-source Android phone agent that turns AI actions into reusable rules and macros, with on-device or cloud models.",
    audience: "Android users who want an AI agent to work their apps and want to know what it can access and report.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "DeftHand review",
    targetKeywords: [
      "defthand",
      "defthand review",
      "defthand android",
      "android ai agent local model",
      "妙手 app",
      "phone agent accessibility",
      "defthand privacy"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Android"
    ],
    leadAnswerBlock: "**DeftHand can save what its AI agent does on your phone as a rule or a macro, so you can run the task again, according to its README.** It is free and can use on-device models. Its source code also starts the Umeng analytics and crash-reporting SDK at app launch, which the README does not mention.",
    quickAnswerTop: {
      en: {
        question: "Does DeftHand work offline?",
        answer: "According to the website, yes for the AI part: with an on-device model, inference happens on the phone without a network. Cloud models, the rule market and the analytics SDK are network features. What sets it apart is that AI actions can be saved as rules or macros, per the README.",
        bullets: [
          "Needs Android 8.0 or later.",
          "Free and open source under GPL-3.0.",
          "Still a beta: the latest build is marked as a pre-release."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install",
        anchor: "before-you-install"
      },
      {
        label: "What Is DeftHand?",
        anchor: "what-is-defthand"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Set Up DeftHand",
        anchor: "setup"
      },
      {
        label: "Features",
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
        label: "Limits to Know",
        anchor: "not-verified"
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
            text: "DeftHand turns a written goal into steps on your Android screen and can save those steps as rules or recorded macros."
          },
          {
            type: "plain-terms",
            text: "You tell your phone what you want done and the app presses the buttons, after you give it the accessibility permission to see and control the screen."
          }
        ],
        items: [
          "On-device models are downloaded inside the app or imported; OpenAI-compatible, Anthropic and Gemini providers work with your own key.",
          "The project says chats, tasks, screenshots and run logs stay on the phone by default.",
          "Latest version checked: 1.0.0-beta.4 of 29 December 2026.",
          "The release package on GitHub is built for 64-bit ARM phones.",
          "Very young project: the repository was created on 12 December 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not run DeftHand. How well it completes tasks is unverified."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install",
        items: [
          "**Analytics.** [PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) calls the Umeng initialisation at app start, and we found no consent check around that call. Umeng is a third-party analytics service; what exactly it sends was not inspected. The app also has its own privacy policy, loaded from the developer's server, which we did not read; it may cover this.",
          "**Accessibility means the screen.** With this permission the app can read what is shown and tap, swipe and type. Deeper control is optional through wireless debugging, ADB or root.",
          "**Cloud models receive task context.** The website says screen content may be sent to the provider you choose, depending on the task and the vision setting.",
          "**Third-party app rules.** The website's market section shows rules that skip ads and macros for daily sign-ins in other apps. Such automation can breach those apps' terms and put your account at risk.",
          "**Beta software.** Do not let it act unattended on banking, payment or work accounts."
        ]
      },
      overview: {
        id: "what-is-defthand",
        title: "What Is DeftHand?",
        content: [
          "**DeftHand combines three things: an AI agent, a rule engine and a macro recorder.** Actions the agent performs can be saved as rules or macros, and existing ones can be edited by the AI.",
          "The app being operated appears in a small window while the agent works, and a task can be paused and resumed. A market lets users share rules and macros. The local models run on Google's LiteRT-LM runtime."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**You install an APK; the README lists the website, GitHub Releases and Gitee Releases.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Website",
            "How to get it": "[hand.jokerxdev.com](https://hand.jokerxdev.com)"
          },
          {
            Option: "GitHub Releases",
            "How to get it": "[APK downloads](https://github.com/Joker-x-dev/DeftHand/releases)"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub repository](https://github.com/Joker-x-dev/DeftHand)"
          },
          {
            Option: "Privacy information",
            "How to get it": "section on the [website](https://hand.jokerxdev.com/#privacy); the app also loads a policy from the developer's server (not read)"
          }
        ],
        note: "Android asks you to allow installs from the browser or file manager you use. No Google Play listing is named in the sources."
      },
      setup: {
        id: "setup",
        title: "Set Up DeftHand",
        numberedItems: [
          "Download the APK from the [website](https://hand.jokerxdev.com) or [GitHub Releases](https://github.com/Joker-x-dev/DeftHand/releases); the release file is for 64-bit ARM phones with Android 8.0 or later.",
          "Allow installs from the browser or file manager you used, then open the file.",
          "Grant the permissions the onboarding asks for; read what accessibility access allows before you agree.",
          "Download an on-device model in the app, or add your own OpenAI-compatible, Anthropic or Gemini provider key.",
          "Start with a small, harmless task and watch it in the floating window."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        items: [
          "**Agent mode.** Breaks a goal into steps, calls tools and reads the screen to confirm the result.",
          "**Rules.** Conditions and actions grouped per app, which can run in the background.",
          "**Recording.** Records taps, swipes and text input, then replays them with adjustable speed and repeat count.",
          "**MCP and scheduled tasks.** The release notes and website mention MCP servers as tool sources and scheduled tasks."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "**Ask for a goal:** the agent splits it into steps and reads the screen to confirm each result; you can pause and resume.",
          "**Keep a routine:** save the agent’s actions as a rule or macro and edit it later.",
          "**Record by hand:** record taps, swipes and text, then replay them with your own speed and repeat count.",
          "**Reuse others’ work:** browse the market and import a rule or macro after reading it."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Installing on an unsupported phone.** The GitHub file is arm64 only and needs Android 8.0 or later.",
          "**Taking a market rule without reading it.** A rule can act in other apps, which may break their terms.",
          "**Assuming an on-device model means no network traffic.** Cloud providers, the market and the analytics SDK still use the network."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The website states that conversations, tasks, screenshots and execution records are saved on the phone and not uploaded on the app's own initiative.** Its file tools are said to work only inside the app's private workspace.",
          "The same site says the decision to use a cloud model is yours."
        ],
        callouts: [
          {
            type: "note",
            text: "These are declarations and code reading, not a traffic audit."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Android tinkerers** who want to try a local phone agent on a spare device.",
          "**Users who automate repetitive taps** and will review each rule before enabling it.",
          "**Developers** interested in a GPL-licensed agent, rule engine and recorder in one code base."
        ]
      },
      whoShouldNotUse: {
        id: "not-verified",
        title: "Limits to Know",
        items: [
          "**Task success.** How reliably a phone-sized model completes real tasks is not documented in numbers.",
          "**Hardware needs** for on-device models; the sources give no minimum RAM.",
          "**What Umeng collects** in this app, and whether it can be turned off."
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
            App: "[PhoneClaw](/power-local-llm/phoneclaw-review)",
            Platforms: "iPhone",
            "Price / license": "Free (Apache-2.0)",
            "Key difference": "Better on iOS; runs on-device models with native skills"
          },
          {
            App: "[Phone Harness](/power-local-llm/phone-harness-review)",
            Platforms: "Mac, Windows, Linux (controls phones)",
            "Price / license": "Free CLI (MIT) / paid cloud",
            "Key difference": "A coding agent on your computer drives the phone"
          }
        ],
        note: "Check each project page before choosing."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does it need root?",
            a: "No. The website lists root as one of several optional ways to grant advanced permissions, next to wireless debugging and ADB."
          },
          {
            q: "Is there an English version?",
            a: "The repository has an English README; the website we read is in Chinese."
          },
          {
            q: "Can I delete my data in it?",
            a: "The website says conversations, screenshots and run records can be deleted."
          },
          {
            q: "Does it cost anything?",
            a: "The app is free; the README offers donations, and cloud model providers bill you separately."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "DeftHand is an ambitious and very new open-source phone agent that can keep the AI on the device. Weigh two things before installing: it asks for control of your screen, and the code starts a third-party analytics SDK that neither the README nor the website mentions. Try it on a spare phone with nothing sensitive on it."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/Joker-x-dev/DeftHand) — features, installation, licence; read 25 December 2026",
          "[hand.jokerxdev.com](https://hand.jokerxdev.com) — permissions, privacy and market sections",
          "[v1.0.0-beta.4](https://github.com/Joker-x-dev/DeftHand/releases/tag/v1.0.0-beta.4) — pre-release of 29 December 2026",
          "[UmengAnalytics.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/core/sdk/src/main/java/com/joker/defthand/core/sdk/analytics/UmengAnalytics.kt) — Umeng wrapper",
          "[PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) — start-up initialisation"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[PhoneClaw Review](/power-local-llm/phoneclaw-review) — an on-device agent for iPhone.",
          "[Phone Harness Review](/power-local-llm/phone-harness-review) — phone control from your computer.",
          "[Local LLM Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "DeftHand Review: Android Agent That Saves Tasks as Macros",
      description: "DeftHand is a free, open-source Android agent: describe a goal, then save what the AI did as rules or macros. On-device models, setup and permissions.",
      url: "https://www.promptquorum.com/power-local-llm/defthand-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        name: "Hans Kuepper",
        alternateName: "Hans Küpper",
        url: "https://www.promptquorum.com/author/hans-kuepper",
        jobTitle: "Founder & Developer",
        description: "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        image: "https://www.promptquorum.com/images/hans-kuepper.jpg",
        worksFor: {
          "@id": "https://www.promptquorum.com/#organization"
        },
        homeLocation: {
          "@type": "Place",
          name: "Baden-Württemberg, Germany"
        },
        sameAs: [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "Android users considering a phone agent with on-device models"
      },
      about: [
        {
          "@type": "Thing",
          name: "DeftHand"
        },
        {
          "@type": "Thing",
          name: "Android automation"
        },
        {
          "@type": "Thing",
          name: "AI phone agent"
        },
        {
          "@type": "Thing",
          name: "LiteRT-LM"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/defthand-review"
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
          name: "DeftHand Review",
          item: "https://www.promptquorum.com/power-local-llm/defthand-review"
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
    theme: "Local AI Agents & Tool Use",
    title: "DeftHand Rezension: KI-Aktionen auf Android als Makro",
    seoTitle: "DeftHand Rezension: KI-Aktionen auf Android als Makro",
    intro: "DeftHand (妙手) ist eine quelloffene Android-App des Entwicklers Joker-x-dev, mit der ein KI-Modell Ihr Telefon bedient. Diese Rezension betrifft Version 1.0.0-beta.4, eine Vorabversion vom 29. Dezember 2026. Sie stützt sich auf das [GitHub-Repository](https://github.com/Joker-x-dev/DeftHand), den Quellcode und die [offizielle Website](https://hand.jokerxdev.com), gelesen am 25. Dezember 2026. Die Angaben zur Version wurden am 1. Januar 2027 geprüft.",
    metaDescription: "DeftHand ist ein kostenloser Open-Source-Agent für Android: Ziel beschreiben, KI-Schritte als Regel oder Makro speichern. Modelle, Einrichtung, Rechte.",
    twitterDescription: "DeftHand Rezension: Open-Source-Agent für Android, der KI-Aktionen zu Regeln und Makros macht, mit lokalen oder Cloud-Modellen.",
    audience: "Android-Nutzer, die einen KI-Agenten ihre Apps bedienen lassen möchten und wissen wollen, worauf er zugreift und was er meldet.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "DeftHand Rezension",
    targetKeywords: [
      "defthand",
      "defthand review",
      "defthand android",
      "android ki agent lokales modell",
      "妙手 app",
      "handy agent bedienungshilfen",
      "defthand datenschutz"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Android"
    ],
    leadAnswerBlock: "**DeftHand kann laut README das, was der KI-Agent auf Ihrem Telefon tut, als Regel oder Makro speichern, sodass Sie die Aufgabe erneut ausführen können.** Die App ist kostenlos und kann Modelle auf dem Gerät nutzen. Ihr Quellcode startet außerdem beim App-Start das Analyse- und Absturz-SDK Umeng, was das README nicht erwähnt.",
    quickAnswerTop: {
      de: {
        question: "Funktioniert DeftHand offline?",
        answer: "Laut Website ja, was die KI angeht: Mit einem Modell auf dem Gerät läuft die Berechnung ohne Netz. Cloud-Modelle, Regelmarkt und Analyse-SDK sind Netzfunktionen. Besonders ist laut README, dass sich KI-Aktionen als Regeln oder Makros speichern lassen.",
        bullets: [
          "Benötigt Android 8.0 oder neuer.",
          "Kostenlos und quelloffen unter GPL-3.0.",
          "Noch eine Beta: Der neueste Build ist als Vorabversion markiert."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist DeftHand?",
        anchor: "what-is-defthand"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "DeftHand einrichten",
        anchor: "setup"
      },
      {
        label: "Funktionen",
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
        label: "Für wen es sich eignet",
        anchor: "who-should-use"
      },
      {
        label: "Grenzen, die Sie kennen sollten",
        anchor: "not-verified"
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
            text: "DeftHand zerlegt ein beschriebenes Ziel in Schritte auf Ihrem Android-Bildschirm und kann diese als Regeln oder Makros speichern."
          },
          {
            type: "plain-terms",
            text: "Sie sagen, was erledigt werden soll, und die App drückt die Knöpfe, nachdem Sie ihr die Bedienungshilfe zum Sehen und Steuern des Bildschirms erlaubt haben."
          }
        ],
        items: [
          "Modelle für das Gerät werden in der App geladen oder importiert; OpenAI-kompatible Anbieter, Anthropic und Gemini gehen mit eigenem Schlüssel.",
          "Laut Projekt bleiben Chats, Aufgaben, Screenshots und Protokolle standardmäßig auf dem Telefon.",
          "Geprüfter Stand: 1.0.0-beta.4 vom 29. Dezember 2026.",
          "Das Paket auf GitHub ist für 64-Bit-ARM-Telefone gebaut.",
          "Sehr junges Projekt: Das Repository wurde am 12. Dezember 2026 angelegt."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat DeftHand nicht ausgeführt. Wie gut Aufgaben gelingen, ist nicht geprüft."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation",
        items: [
          "**Analyse.** [PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) ruft beim App-Start die Umeng-Initialisierung auf; eine Einwilligungsabfrage um diesen Aufruf haben wir nicht gefunden. Umeng ist ein Analysedienst eines Dritten; was genau gesendet wird, wurde nicht untersucht. Die App hat außerdem eine eigene Datenschutzerklärung, die vom Server des Entwicklers geladen wird; wir haben sie nicht gelesen, sie kann dies abdecken.",
          "**Bedienungshilfe heißt Bildschirm.** Mit diesem Recht kann die App Angezeigtes lesen sowie tippen, wischen und schreiben. Tiefere Kontrolle gibt es optional per drahtlosem Debugging, ADB oder Root.",
          "**Cloud-Modelle erhalten Aufgabenkontext.** Laut Website kann Bildschirminhalt an den gewählten Anbieter gehen, je nach Aufgabe und Sehfunktion.",
          "**Regeln für fremde Apps.** Der Marktabschnitt der Website zeigt Regeln zum Überspringen von Werbung und Makros für tägliche Check-ins in anderen Apps. Solche Automatisierung kann gegen deren Bedingungen verstoßen und Ihr Konto gefährden.",
          "**Beta-Software.** Lassen Sie sie nicht unbeaufsichtigt auf Bank-, Bezahl- oder Arbeitskonten handeln."
        ]
      },
      overview: {
        id: "what-is-defthand",
        title: "Was ist DeftHand?",
        content: [
          "**DeftHand vereint drei Dinge: KI-Agent, Regel-Engine und Makrorekorder.** Aktionen des Agenten lassen sich als Regeln oder Makros speichern, und bestehende kann die KI bearbeiten.",
          "Die bediente App erscheint während der Arbeit in einem kleinen Fenster, Aufgaben lassen sich anhalten und fortsetzen. Über einen Markt teilen Nutzer Regeln und Makros. Die lokalen Modelle laufen auf Googles LiteRT-LM."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Installiert wird eine APK; die README nennt Website, GitHub-Releases und Gitee-Releases.**"
        ],
        columns: [
          "Option",
          "Bezug"
        ],
        rows: [
          {
            Option: "Website",
            Bezug: "[hand.jokerxdev.com](https://hand.jokerxdev.com)"
          },
          {
            Option: "GitHub-Releases",
            Bezug: "[APK-Downloads](https://github.com/Joker-x-dev/DeftHand/releases)"
          },
          {
            Option: "Quellcode",
            Bezug: "[GitHub-Repository](https://github.com/Joker-x-dev/DeftHand)"
          },
          {
            Option: "Datenschutzinfo",
            Bezug: "Abschnitt auf der [Website](https://hand.jokerxdev.com/#privacy); die App lädt zudem eine Erklärung vom Entwicklerserver (nicht gelesen)"
          }
        ],
        note: "Android verlangt, Installationen aus Browser oder Dateimanager zu erlauben. Ein Eintrag bei Google Play wird in den Quellen nicht genannt."
      },
      setup: {
        id: "setup",
        title: "DeftHand einrichten",
        numberedItems: [
          "Die APK von der [Website](https://hand.jokerxdev.com) oder von [GitHub Releases](https://github.com/Joker-x-dev/DeftHand/releases) laden; die Datei ist für 64-Bit-ARM-Telefone mit Android 8.0 oder neuer.",
          "Installationen aus dem genutzten Browser oder Dateimanager erlauben und die Datei öffnen.",
          "Die beim Onboarding verlangten Berechtigungen erteilen; lesen Sie vorher, was der Zugriff auf die Bedienungshilfen erlaubt.",
          "In der App ein lokales Modell laden oder einen eigenen Schlüssel für einen OpenAI-kompatiblen, Anthropic- oder Gemini-Anbieter eintragen.",
          "Mit einer kleinen, harmlosen Aufgabe beginnen und im schwebenden Fenster zusehen."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        items: [
          "**Agentenmodus.** Zerlegt ein Ziel in Schritte, ruft Werkzeuge auf und liest den Bildschirm zur Kontrolle.",
          "**Regeln.** Bedingungen und Aktionen je App, auch im Hintergrund ausführbar.",
          "**Aufzeichnung.** Zeichnet Tippen, Wischen und Texteingaben auf und spielt sie mit wählbarem Tempo und Wiederholungen ab.",
          "**MCP und geplante Aufgaben.** Versionshinweise und Website nennen MCP-Server als Werkzeugquellen und zeitgesteuerte Aufgaben."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**Ein Ziel vorgeben:** Der Agent zerlegt es in Schritte und liest den Bildschirm zur Kontrolle; Sie können pausieren und fortsetzen.",
          "**Routinen behalten:** die Aktionen des Agenten als Regel oder Makro speichern und später bearbeiten.",
          "**Selbst aufzeichnen:** Tippen, Wischen und Texte aufnehmen und mit eigenem Tempo und Wiederholungen abspielen.",
          "**Fremde Vorlagen nutzen:** im Markt stöbern und eine Regel oder ein Makro nach dem Lesen importieren."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Auf einem nicht unterstützten Telefon installieren.** Die GitHub-Datei ist nur für arm64 und braucht Android 8.0 oder neuer.",
          "**Eine Marktregel ungelesen übernehmen.** Eine Regel kann in anderen Apps handeln und deren Bedingungen verletzen.",
          "**Annehmen, ein lokales Modell bedeute keinen Netzverkehr.** Cloud-Anbieter, Markt und Analyse-SDK nutzen weiterhin das Netz."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Website werden Gespräche, Aufgaben, Screenshots und Protokolle auf dem Telefon gespeichert und nicht von sich aus hochgeladen.** Die Dateiwerkzeuge arbeiten demnach nur im privaten Arbeitsbereich der App.",
          "Ob ein Cloud-Modell genutzt wird, entscheiden laut Website Sie."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Projekts und eine Codelektüre, keine Verkehrsanalyse."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es sich eignet",
        items: [
          "**Android-Bastler**, die einen lokalen Handy-Agenten auf einem Zweitgerät ausprobieren wollen.",
          "**Nutzer mit immer gleichen Tippfolgen**, die jede Regel vor dem Aktivieren prüfen.",
          "**Entwickler**, die Agent, Regel-Engine und Rekorder unter GPL in einer Codebasis interessieren."
        ]
      },
      whoShouldNotUse: {
        id: "not-verified",
        title: "Grenzen, die Sie kennen sollten",
        items: [
          "**Erfolgsquote.** Zahlen dazu, wie zuverlässig ein kleines Modell echte Aufgaben schafft, gibt es nicht.",
          "**Hardwarebedarf** für Modelle auf dem Gerät; ein Mindest-RAM wird nicht genannt.",
          "**Was Umeng erfasst** und ob es sich abschalten lässt."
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
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[PhoneClaw](/de/power-local-llm/phoneclaw-review)",
            Plattformen: "iPhone",
            "Preis / Lizenz": "Kostenlos (Apache-2.0)",
            "Wichtigster Unterschied": "Besser unter iOS; Modelle auf dem Gerät mit nativen Skills"
          },
          {
            App: "[Phone Harness](/de/power-local-llm/phone-harness-review)",
            Plattformen: "Mac, Windows, Linux (steuert Handys)",
            "Preis / Lizenz": "CLI frei (MIT) / Cloud kostet",
            "Wichtigster Unterschied": "Ein Coding-Agent am Rechner steuert das Telefon"
          }
        ],
        note: "Prüfen Sie vor der Wahl die Seite jedes Projekts."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Braucht es Root?",
            a: "Nein. Die Website nennt Root als eine von mehreren freiwilligen Möglichkeiten für erweiterte Rechte, neben drahtlosem Debugging und ADB."
          },
          {
            q: "Gibt es eine englische Fassung?",
            a: "Das Repository hat eine englische README; die gelesene Website ist chinesisch."
          },
          {
            q: "Kann ich meine Daten darin löschen?",
            a: "Laut Website lassen sich Gespräche, Screenshots und Protokolle löschen."
          },
          {
            q: "Kostet es etwas?",
            a: "Die App ist kostenlos; die README bittet um Spenden, Cloud-Anbieter rechnen separat ab."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "DeftHand ist ein ehrgeiziger, sehr junger quelloffener Handy-Agent, der die KI auf dem Gerät halten kann. Wägen Sie vorher zweierlei ab: Er verlangt die Kontrolle über Ihren Bildschirm, und der Code startet ein fremdes Analyse-SDK, das weder README noch Website erwähnen. Probieren Sie ihn auf einem Zweithandy ohne sensible Daten."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[README](https://github.com/Joker-x-dev/DeftHand) — Funktionen, Installation, Lizenz; gelesen am 25. Dezember 2026",
          "[hand.jokerxdev.com](https://hand.jokerxdev.com) — Abschnitte zu Rechten, Datenschutz und Markt",
          "[v1.0.0-beta.4](https://github.com/Joker-x-dev/DeftHand/releases/tag/v1.0.0-beta.4) — Vorabversion vom 29. Dezember 2026",
          "[UmengAnalytics.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/core/sdk/src/main/java/com/joker/defthand/core/sdk/analytics/UmengAnalytics.kt) — Umeng-Anbindung",
          "[PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) — Initialisierung beim Start"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[PhoneClaw Review](/de/power-local-llm/phoneclaw-review) — Agent mit Modellen auf dem iPhone.",
          "[Phone Harness Review](/de/power-local-llm/phone-harness-review) — Handysteuerung vom Rechner aus.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — weitere Werkzeuge für lokale KI."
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
    theme: "Local AI Agents & Tool Use",
    title: "Avis DeftHand : les actions de l’IA enregistrées en macros",
    seoTitle: "Avis DeftHand : les actions de l’IA enregistrées en macros",
    intro: "DeftHand (妙手) est une application Android open source du développeur Joker-x-dev qui laisse un modèle d’IA manipuler votre téléphone. Cet avis porte sur la version 1.0.0-beta.4, une préversion du 29 décembre 2026. Il s’appuie sur le [dépôt GitHub](https://github.com/Joker-x-dev/DeftHand), le code source et le [site officiel](https://hand.jokerxdev.com), lus le 25 décembre 2026. Les informations sur la version ont été vérifiées le 1er janvier 2027.",
    metaDescription: "DeftHand est un agent Android gratuit et open source : décrivez un objectif, puis gardez les actions de l’IA en règles ou macros. Configuration et droits.",
    twitterDescription: "Avis DeftHand : un agent Android open source qui transforme les actions de l’IA en règles et macros, avec modèles locaux ou cloud.",
    audience: "Utilisateurs Android qui veulent confier leurs applications à un agent IA et savoir à quoi il accède et ce qu’il remonte.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis DeftHand",
    targetKeywords: [
      "defthand",
      "defthand review",
      "defthand android",
      "agent ia android modèle local",
      "妙手 application",
      "agent téléphone accessibilité",
      "defthand confidentialité"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Android"
    ],
    leadAnswerBlock: "**Selon son README, DeftHand peut enregistrer ce que son agent IA fait sur le téléphone sous forme de règle ou de macro, pour relancer la tâche.** L’application est gratuite et peut utiliser des modèles sur l’appareil. Son code source lance aussi au démarrage le SDK d’analyse et de rapports de plantage Umeng, que le README ne mentionne pas.",
    quickAnswerTop: {
      fr: {
        question: "DeftHand fonctionne-t-il hors ligne ?",
        answer: "Selon le site, oui pour l’IA : avec un modèle sur l’appareil, le calcul se fait sans réseau. Les modèles cloud, le marché de règles et le SDK d’analyse utilisent le réseau. Sa particularité, selon le README : enregistrer les actions de l’IA en règles ou macros.",
        bullets: [
          "Nécessite Android 8.0 ou plus récent.",
          "Gratuit et open source sous GPL-3.0.",
          "Encore en bêta : la dernière version est marquée comme préversion."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant l’installation",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que DeftHand ?",
        anchor: "what-is-defthand"
      },
      {
        label: "Téléchargement et installation",
        anchor: "get-it"
      },
      {
        label: "Configurer DeftHand",
        anchor: "setup"
      },
      {
        label: "Fonctions",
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
        label: "Limites à connaître",
        anchor: "not-verified"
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
            text: "DeftHand découpe un objectif écrit en étapes sur votre écran Android et peut les enregistrer en règles ou macros."
          },
          {
            type: "plain-terms",
            text: "Vous dites ce qu’il faut faire et l’application appuie sur les boutons, après que vous lui avez accordé le service d’accessibilité pour voir et contrôler l’écran."
          }
        ],
        items: [
          "Les modèles locaux se téléchargent dans l’application ou s’importent ; les fournisseurs compatibles OpenAI, Anthropic et Gemini fonctionnent avec votre clé.",
          "Le projet indique que conversations, tâches, captures et journaux restent par défaut sur le téléphone.",
          "Version vérifiée : 1.0.0-beta.4 du 29 décembre 2026.",
          "Le paquet publié sur GitHub vise les téléphones ARM 64 bits.",
          "Projet très récent : le dépôt a été créé le 12 décembre 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas exécuté DeftHand. Sa capacité à accomplir les tâches n’est pas vérifiée."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant l’installation",
        items: [
          "**Analytique.** [PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) appelle l’initialisation d’Umeng au démarrage et nous n’avons trouvé aucune demande de consentement autour de cet appel. Umeng est un service d’analyse tiers ; le contenu envoyé n’a pas été examiné. L’application a aussi sa propre politique de confidentialité, chargée depuis le serveur du développeur, que nous n’avons pas lue ; elle peut couvrir ce point.",
          "**Accessibilité signifie écran.** Avec cette autorisation, l’application lit l’affichage, touche, balaie et saisit. Un contrôle plus poussé est facultatif via débogage sans fil, ADB ou root.",
          "**Les modèles cloud reçoivent le contexte.** Selon le site, le contenu de l’écran peut partir chez le fournisseur choisi, selon la tâche et l’option de vision.",
          "**Règles visant d’autres applications.** La section marché du site montre des règles qui sautent les publicités et des macros de pointage quotidien. Cette automatisation peut enfreindre les conditions de ces applications et exposer votre compte.",
          "**Logiciel bêta.** Ne le laissez pas agir sans surveillance sur des comptes bancaires, de paiement ou professionnels."
        ]
      },
      overview: {
        id: "what-is-defthand",
        title: "Qu’est-ce que DeftHand ?",
        content: [
          "**DeftHand réunit un agent IA, un moteur de règles et un enregistreur de macros.** Les actions de l’agent peuvent être enregistrées en règles ou macros, et l’IA peut modifier les existantes.",
          "L’application manipulée s’affiche dans une petite fenêtre et la tâche peut être mise en pause puis reprise. Un marché permet de partager règles et macros. Les modèles locaux tournent sur LiteRT-LM de Google."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Téléchargement et installation",
        content: [
          "**On installe un APK ; le README cite le site, les versions GitHub et Gitee.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Site officiel",
            "Comment l’obtenir": "[hand.jokerxdev.com](https://hand.jokerxdev.com)"
          },
          {
            Option: "Versions GitHub",
            "Comment l’obtenir": "[téléchargements APK](https://github.com/Joker-x-dev/DeftHand/releases)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[dépôt GitHub](https://github.com/Joker-x-dev/DeftHand)"
          },
          {
            Option: "Confidentialité",
            "Comment l’obtenir": "section du [site](https://hand.jokerxdev.com/#privacy) ; l’application charge aussi une politique depuis le serveur du développeur (non lue)"
          }
        ],
        note: "Android demande d’autoriser l’installation depuis le navigateur ou le gestionnaire de fichiers. Aucune fiche Google Play n’est citée dans les sources."
      },
      setup: {
        id: "setup",
        title: "Configurer DeftHand",
        numberedItems: [
          "Téléchargez l’APK sur le [site](https://hand.jokerxdev.com) ou sur [GitHub Releases](https://github.com/Joker-x-dev/DeftHand/releases) ; le fichier vise les téléphones ARM 64 bits sous Android 8.0 ou plus récent.",
          "Autorisez l’installation depuis le navigateur ou le gestionnaire de fichiers utilisé, puis ouvrez le fichier.",
          "Accordez les autorisations demandées au premier lancement ; lisez d’abord ce que permet l’accès d’accessibilité.",
          "Téléchargez un modèle local dans l’application, ou ajoutez votre clé d’un fournisseur compatible OpenAI, Anthropic ou Gemini.",
          "Commencez par une petite tâche sans risque et suivez-la dans la fenêtre flottante."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        items: [
          "**Mode agent.** Découpe l’objectif, appelle des outils et lit l’écran pour vérifier.",
          "**Règles.** Conditions et actions classées par application, exécutables en arrière-plan.",
          "**Enregistrement.** Capture touches, balayages et saisies puis les rejoue avec vitesse et répétitions réglables.",
          "**MCP et tâches planifiées.** Les notes et le site citent des serveurs MCP comme sources d’outils et des tâches programmées."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Donner un objectif :** l’agent le découpe en étapes et lit l’écran pour vérifier ; vous pouvez mettre en pause et reprendre.",
          "**Garder une routine :** enregistrez les actions de l’agent en règle ou macro et modifiez-la plus tard.",
          "**Enregistrer soi-même :** touchers, balayages et texte, rejoués à la vitesse et au nombre de répétitions voulus.",
          "**Réutiliser le travail d’autrui :** parcourez le marché et importez une règle ou une macro après l’avoir lue."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Installer sur un téléphone non pris en charge.** Le fichier GitHub est arm64 uniquement et demande Android 8.0 ou plus récent.",
          "**Reprendre une règle du marché sans la lire.** Elle peut agir dans d’autres applications et enfreindre leurs conditions.",
          "**Croire qu’un modèle local signifie aucun trafic.** Les fournisseurs cloud, le marché et le SDK d’analyse utilisent toujours le réseau."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Le site indique que conversations, tâches, captures et journaux sont enregistrés sur le téléphone et ne sont pas envoyés spontanément.** Les outils de fichiers seraient limités à l’espace privé de l’application.",
          "Le recours à un modèle cloud reste, selon le site, votre choix."
        ],
        callouts: [
          {
            type: "note",
            text: "Il s’agit de déclarations et d’une lecture du code, pas d’un audit du trafic."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il s’adresse",
        items: [
          "**Les bidouilleurs Android** qui veulent essayer un agent local sur un appareil secondaire.",
          "**Les utilisateurs qui répètent les mêmes gestes** et vérifient chaque règle avant de l’activer.",
          "**Les développeurs** intéressés par un agent, un moteur de règles et un enregistreur sous GPL."
        ]
      },
      whoShouldNotUse: {
        id: "not-verified",
        title: "Limites à connaître",
        items: [
          "**Taux de réussite.** Aucun chiffre sur la fiabilité d’un petit modèle face à de vraies tâches.",
          "**Matériel requis** pour les modèles sur l’appareil ; aucune RAM minimale indiquée.",
          "**Ce qu’Umeng collecte** et s’il peut être désactivé."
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
            Application: "[PhoneClaw](/fr/power-local-llm/phoneclaw-review)",
            Plateformes: "iPhone",
            "Prix / licence": "Gratuit (Apache-2.0)",
            "Différence principale": "Mieux sur iOS ; modèles sur l’appareil et fonctions natives"
          },
          {
            Application: "[Phone Harness](/fr/power-local-llm/phone-harness-review)",
            Plateformes: "Mac, Windows, Linux (pilote des téléphones)",
            "Prix / licence": "CLI libre (MIT) / cloud payant",
            "Différence principale": "Un agent de code sur l’ordinateur pilote le téléphone"
          }
        ],
        note: "Consultez la page de chaque projet avant de choisir."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Le root est-il nécessaire ?",
            a: "Non. Le site cite le root parmi plusieurs moyens facultatifs d’accorder des droits avancés, avec le débogage sans fil et ADB."
          },
          {
            q: "Existe-t-il une version anglaise ?",
            a: "Le dépôt a un README en anglais ; le site lu est en chinois."
          },
          {
            q: "Peut-on supprimer ses données ?",
            a: "Le site indique que conversations, captures et journaux sont supprimables."
          },
          {
            q: "Est-ce payant ?",
            a: "L’application est gratuite ; le README propose des dons et les fournisseurs cloud facturent à part."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "DeftHand est un agent mobile open source ambitieux et très récent, capable de garder l’IA sur l’appareil. Pesez deux points avant de l’installer : il demande le contrôle de l’écran et son code lance un SDK d’analyse tiers que ni le README ni le site ne mentionnent. Essayez-le sur un téléphone secondaire sans données sensibles."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/Joker-x-dev/DeftHand) — fonctions, installation, licence ; lu le 25 décembre 2026",
          "[hand.jokerxdev.com](https://hand.jokerxdev.com) — sections autorisations, confidentialité et marché",
          "[v1.0.0-beta.4](https://github.com/Joker-x-dev/DeftHand/releases/tag/v1.0.0-beta.4) — préversion du 29 décembre 2026",
          "[UmengAnalytics.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/core/sdk/src/main/java/com/joker/defthand/core/sdk/analytics/UmengAnalytics.kt) — intégration d’Umeng",
          "[PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) — initialisation au démarrage"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[PhoneClaw Review](/fr/power-local-llm/phoneclaw-review) — agent à modèles locaux pour iPhone.",
          "[Phone Harness Review](/fr/power-local-llm/phone-harness-review) — contrôle du téléphone depuis l’ordinateur.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — d’autres outils d’IA locale."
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
    theme: "Local AI Agents & Tool Use",
    title: "Reseña de DeftHand: acciones de IA guardadas como macros",
    seoTitle: "Reseña de DeftHand: acciones de IA guardadas como macros",
    intro: "DeftHand (妙手) es una aplicación Android de código abierto del desarrollador Joker-x-dev que deja que un modelo de IA maneje tu teléfono. Esta reseña se refiere a la versión 1.0.0-beta.4, una versión preliminar del 29 de diciembre de 2026. Se basa en el [repositorio de GitHub](https://github.com/Joker-x-dev/DeftHand), el código fuente y el [sitio oficial](https://hand.jokerxdev.com), leídos el 25 de diciembre de 2026. Los datos de la versión se comprobaron el 1 de enero de 2027.",
    metaDescription: "DeftHand es un agente Android gratuito y de código abierto: describe un objetivo y guarda lo que hace la IA como reglas o macros. Configuración y permisos.",
    twitterDescription: "Reseña de DeftHand: agente Android de código abierto que convierte acciones de la IA en reglas y macros, con modelos locales o en la nube.",
    audience: "Usuarios de Android que quieren que un agente de IA maneje sus apps y saber a qué accede y qué envía.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña DeftHand",
    targetKeywords: [
      "defthand",
      "defthand review",
      "defthand android",
      "agente ia android modelo local",
      "妙手 app",
      "agente móvil accesibilidad",
      "defthand privacidad"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Android"
    ],
    leadAnswerBlock: "**Según su README, DeftHand puede guardar lo que su agente de IA hace en el móvil como regla o macro, para repetir la tarea.** Es gratuito y puede usar modelos en el propio teléfono. Su código también inicia al arrancar el SDK de analítica y fallos Umeng, que el README no menciona.",
    quickAnswerTop: {
      es: {
        question: "¿Funciona DeftHand sin conexión?",
        answer: "Según la web, sí en lo que toca a la IA: con un modelo en el dispositivo, la inferencia ocurre sin red. Los modelos en la nube, el mercado de reglas y el SDK de analítica usan la red. Lo distintivo, según el README, es guardar las acciones de la IA como reglas o macros.",
        bullets: [
          "Requiere Android 8.0 o posterior.",
          "Gratuito y de código abierto bajo GPL-3.0.",
          "Sigue en beta: la última compilación está marcada como preliminar."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es DeftHand?",
        anchor: "what-is-defthand"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Configurar DeftHand",
        anchor: "setup"
      },
      {
        label: "Funciones",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores habituales",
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
        label: "Límites que conviene conocer",
        anchor: "not-verified"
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
            text: "DeftHand convierte un objetivo escrito en pasos sobre tu pantalla Android y puede guardarlos como reglas o macros."
          },
          {
            type: "plain-terms",
            text: "Dices qué quieres hacer y la app pulsa los botones, una vez que le das el permiso de accesibilidad para ver y controlar la pantalla."
          }
        ],
        items: [
          "Los modelos locales se descargan en la app o se importan; los proveedores compatibles con OpenAI, Anthropic y Gemini funcionan con tu clave.",
          "El proyecto dice que chats, tareas, capturas y registros se quedan en el teléfono por defecto.",
          "Versión revisada: 1.0.0-beta.4 del 29 de diciembre de 2026.",
          "El paquete publicado en GitHub es para teléfonos ARM de 64 bits.",
          "Proyecto muy nuevo: el repositorio se creó el 12 de diciembre de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha ejecutado DeftHand. No está comprobado lo bien que completa tareas."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Analítica.** [PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) llama a la inicialización de Umeng al arrancar y no encontramos ninguna petición de consentimiento en torno a esa llamada. Umeng es un servicio de analítica de terceros; no se examinó qué envía. La app tiene además su propia política de privacidad, que carga desde el servidor del desarrollador y que no hemos leído; puede cubrir este punto.",
          "**Accesibilidad significa pantalla.** Con este permiso la app lee lo que se muestra, toca, desliza y escribe. El control más profundo es opcional mediante depuración inalámbrica, ADB o root.",
          "**Los modelos en la nube reciben contexto.** Según la web, el contenido de la pantalla puede enviarse al proveedor elegido, según la tarea y la opción de visión.",
          "**Reglas sobre otras apps.** El apartado del mercado muestra reglas que saltan anuncios y macros de registro diario. Esa automatización puede incumplir las condiciones de esas apps y poner en riesgo tu cuenta.",
          "**Software en beta.** No dejes que actúe sin supervisión en cuentas bancarias, de pago o de trabajo."
        ]
      },
      overview: {
        id: "what-is-defthand",
        title: "¿Qué es DeftHand?",
        content: [
          "**DeftHand une tres cosas: agente de IA, motor de reglas y grabador de macros.** Las acciones del agente se guardan como reglas o macros, y la IA puede editar las existentes.",
          "La app manejada aparece en una ventana pequeña y la tarea se puede pausar y reanudar. Un mercado permite compartir reglas y macros. Los modelos locales usan LiteRT-LM de Google."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Se instala un APK; el README cita la web, GitHub Releases y Gitee Releases.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[hand.jokerxdev.com](https://hand.jokerxdev.com)"
          },
          {
            "Opción": "GitHub Releases",
            "Cómo obtenerlo": "[descargas APK](https://github.com/Joker-x-dev/DeftHand/releases)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[repositorio en GitHub](https://github.com/Joker-x-dev/DeftHand)"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "apartado de la [web](https://hand.jokerxdev.com/#privacy); la app carga además una política desde el servidor del desarrollador (no leída)"
          }
        ],
        note: "Android pide permitir la instalación desde el navegador o gestor de archivos. Las fuentes no citan ficha en Google Play."
      },
      setup: {
        id: "setup",
        title: "Configurar DeftHand",
        numberedItems: [
          "Descarga el APK de la [web](https://hand.jokerxdev.com) o de [GitHub Releases](https://github.com/Joker-x-dev/DeftHand/releases); el archivo es para móviles ARM de 64 bits con Android 8.0 o posterior.",
          "Permite instalar desde el navegador o gestor de archivos que usaste y abre el archivo.",
          "Concede los permisos del asistente inicial; lee antes qué permite el acceso de accesibilidad.",
          "Descarga un modelo local en la app o añade tu clave de un proveedor compatible con OpenAI, Anthropic o Gemini.",
          "Empieza con una tarea pequeña e inofensiva y obsérvala en la ventana flotante."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        items: [
          "**Modo agente.** Divide el objetivo en pasos, llama a herramientas y lee la pantalla para confirmar.",
          "**Reglas.** Condiciones y acciones por app, que pueden ejecutarse en segundo plano.",
          "**Grabación.** Registra toques, deslizamientos y texto y los repite con velocidad y repeticiones ajustables.",
          "**MCP y tareas programadas.** Las notas y la web mencionan servidores MCP como fuente de herramientas y tareas programadas."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Pedir un objetivo:** el agente lo divide en pasos y lee la pantalla para comprobar; puedes pausar y reanudar.",
          "**Conservar una rutina:** guarda las acciones como regla o macro y edítala después.",
          "**Grabar a mano:** toques, deslizamientos y texto, reproducidos con la velocidad y repeticiones que elijas.",
          "**Reutilizar trabajo ajeno:** explora el mercado e importa una regla o macro tras leerla."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores habituales",
        items: [
          "**Instalar en un móvil no compatible.** El archivo de GitHub es solo arm64 y requiere Android 8.0 o posterior.",
          "**Usar una regla del mercado sin leerla.** Puede actuar en otras apps e incumplir sus condiciones.",
          "**Suponer que un modelo local implica cero tráfico.** Los proveedores en la nube, el mercado y el SDK de analítica siguen usando la red."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**La web afirma que conversaciones, tareas, capturas y registros se guardan en el teléfono y no se suben por iniciativa propia.** Las herramientas de archivos trabajarían solo en el espacio privado de la app.",
          "Usar un modelo en la nube es, según la web, decisión tuya."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones y lectura de código, no una auditoría de tráfico."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Aficionados a Android** que quieran probar un agente local en un móvil secundario.",
          "**Usuarios que repiten los mismos toques** y revisan cada regla antes de activarla.",
          "**Desarrolladores** interesados en agente, motor de reglas y grabador bajo GPL."
        ]
      },
      whoShouldNotUse: {
        id: "not-verified",
        title: "Límites que conviene conocer",
        items: [
          "**Tasa de acierto.** No hay cifras de la fiabilidad de un modelo pequeño con tareas reales.",
          "**Hardware necesario** para los modelos locales; no se indica RAM mínima.",
          "**Qué recopila Umeng** y si puede desactivarse."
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
            "Aplicación": "[PhoneClaw](/es/power-local-llm/phoneclaw-review)",
            Plataformas: "iPhone",
            "Precio / licencia": "Gratis (Apache-2.0)",
            "Diferencia principal": "Mejor en iOS; modelos locales con funciones nativas"
          },
          {
            "Aplicación": "[Phone Harness](/es/power-local-llm/phone-harness-review)",
            Plataformas: "Mac, Windows, Linux (controla móviles)",
            "Precio / licencia": "CLI libre (MIT) / nube de pago",
            "Diferencia principal": "Un agente de código en el ordenador maneja el móvil"
          }
        ],
        note: "Revisa la página de cada proyecto antes de elegir."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Necesita root?",
            a: "No. La web cita el root como una de varias vías opcionales para permisos avanzados, junto a la depuración inalámbrica y ADB."
          },
          {
            q: "¿Hay versión en inglés?",
            a: "El repositorio tiene README en inglés; la web leída está en chino."
          },
          {
            q: "¿Puedo borrar mis datos?",
            a: "La web dice que conversaciones, capturas y registros se pueden borrar."
          },
          {
            q: "¿Cuesta algo?",
            a: "La app es gratuita; el README pide donaciones y los proveedores en la nube cobran aparte."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "DeftHand es un agente móvil de código abierto, ambicioso y muy nuevo, capaz de mantener la IA en el dispositivo. Antes de instalarlo valora dos cosas: pide controlar la pantalla y su código inicia una analítica de terceros que ni el README ni la web mencionan. Pruébalo en un móvil secundario sin datos sensibles."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[README](https://github.com/Joker-x-dev/DeftHand) — funciones, instalación, licencia; leído el 25 de diciembre de 2026",
          "[hand.jokerxdev.com](https://hand.jokerxdev.com) — apartados de permisos, privacidad y mercado",
          "[v1.0.0-beta.4](https://github.com/Joker-x-dev/DeftHand/releases/tag/v1.0.0-beta.4) — versión preliminar del 29 de diciembre de 2026",
          "[UmengAnalytics.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/core/sdk/src/main/java/com/joker/defthand/core/sdk/analytics/UmengAnalytics.kt) — integración de Umeng",
          "[PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) — inicialización al arrancar"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[PhoneClaw Review](/es/power-local-llm/phoneclaw-review) — agente con modelos locales para iPhone.",
          "[Phone Harness Review](/es/power-local-llm/phone-harness-review) — control del móvil desde el ordenador.",
          "[Directorio de software LLM local](/es/directory) — más herramientas de IA local."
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
    theme: "Local AI Agents & Tool Use",
    title: "Análise do DeftHand: ações da IA salvas como macros",
    seoTitle: "Análise do DeftHand: ações da IA salvas como macros",
    intro: "O DeftHand (妙手) é um aplicativo Android de código aberto do desenvolvedor Joker-x-dev que deixa um modelo de IA operar o seu celular. Esta análise trata da versão 1.0.0-beta.4, uma pré-versão de 29 de dezembro de 2026. Baseia-se no [repositório no GitHub](https://github.com/Joker-x-dev/DeftHand), no código-fonte e no [site oficial](https://hand.jokerxdev.com), lidos em 25 de dezembro de 2026. Os dados da versão foram verificados em 1º de janeiro de 2027.",
    metaDescription: "O DeftHand é um agente Android gratuito e open source: descreva um objetivo e salve o que a IA fez como regras ou macros. Configuração e permissões.",
    twitterDescription: "Análise do DeftHand: agente Android open source que transforma ações da IA em regras e macros, com modelos locais ou na nuvem.",
    audience: "Usuários de Android que querem um agente de IA operando seus apps e saber o que ele acessa e envia.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise DeftHand",
    targetKeywords: [
      "defthand",
      "defthand review",
      "defthand android",
      "agente ia android modelo local",
      "妙手 app",
      "agente de celular acessibilidade",
      "defthand privacidade"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Android"
    ],
    leadAnswerBlock: "**Segundo o README, o DeftHand pode salvar o que seu agente de IA faz no celular como regra ou macro, para repetir a tarefa.** É gratuito e pode usar modelos no próprio aparelho. O código também inicia, ao abrir o app, o SDK de análise e falhas Umeng, que o README não menciona.",
    quickAnswerTop: {
      pt: {
        question: "O DeftHand funciona offline?",
        answer: "Segundo o site, sim quanto à IA: com um modelo no aparelho, a inferência acontece sem rede. Modelos na nuvem, o mercado de regras e o SDK de análise usam a rede. O diferencial, segundo o README, é salvar ações da IA como regras ou macros.",
        bullets: [
          "Exige Android 8.0 ou superior.",
          "Gratuito e de código aberto sob GPL-3.0.",
          "Ainda em beta: a versão mais recente é marcada como pré-lançamento."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "O que é o DeftHand?",
        anchor: "what-is-defthand"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Configurar o DeftHand",
        anchor: "setup"
      },
      {
        label: "Recursos",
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
        label: "Para quem é",
        anchor: "who-should-use"
      },
      {
        label: "Limites que vale conhecer",
        anchor: "not-verified"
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
        label: "Leitura relacionada",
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
            text: "O DeftHand transforma um objetivo escrito em passos na tela do Android e pode salvá-los como regras ou macros."
          },
          {
            type: "plain-terms",
            text: "Você diz o que quer e o app aperta os botões, depois que você concede a permissão de acessibilidade para ver e controlar a tela."
          }
        ],
        items: [
          "Modelos locais são baixados no app ou importados; provedores compatíveis com OpenAI, Anthropic e Gemini funcionam com a sua chave.",
          "O projeto diz que conversas, tarefas, capturas e registros ficam no celular por padrão.",
          "Versão conferida: 1.0.0-beta.4 de 29 de dezembro de 2026.",
          "O pacote publicado no GitHub é para celulares ARM de 64 bits.",
          "Projeto muito novo: o repositório foi criado em 12 de dezembro de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não executou o DeftHand. Não foi verificado quão bem ele conclui tarefas."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Análise de uso.** O [PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) chama a inicialização do Umeng na abertura, e não encontramos pedido de consentimento em torno dessa chamada. O Umeng é um serviço de análise de terceiros; não examinamos o que ele envia. O app também tem política de privacidade própria, carregada do servidor do desenvolvedor, que não lemos; ela pode tratar disso.",
          "**Acessibilidade significa tela.** Com essa permissão o app lê o que aparece, toca, desliza e digita. Controle mais profundo é opcional via depuração sem fio, ADB ou root.",
          "**Modelos na nuvem recebem contexto.** Segundo o site, o conteúdo da tela pode ir ao provedor escolhido, conforme a tarefa e a opção de visão.",
          "**Regras sobre outros apps.** A seção do mercado mostra regras que pulam anúncios e macros de check-in diário. Essa automação pode violar os termos desses apps e pôr sua conta em risco.",
          "**Software em beta.** Não o deixe agir sem supervisão em contas bancárias, de pagamento ou de trabalho."
        ]
      },
      overview: {
        id: "what-is-defthand",
        title: "O que é o DeftHand?",
        content: [
          "**O DeftHand junta três coisas: agente de IA, motor de regras e gravador de macros.** Ações do agente podem virar regras ou macros, e a IA pode editar as existentes.",
          "O app operado aparece em uma janela pequena e a tarefa pode ser pausada e retomada. Um mercado permite compartilhar regras e macros. Os modelos locais rodam no LiteRT-LM do Google."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Instala-se um APK; o README cita o site, o GitHub Releases e o Gitee Releases.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Site",
            "Como obter": "[hand.jokerxdev.com](https://hand.jokerxdev.com)"
          },
          {
            "Opção": "GitHub Releases",
            "Como obter": "[downloads APK](https://github.com/Joker-x-dev/DeftHand/releases)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[repositório no GitHub](https://github.com/Joker-x-dev/DeftHand)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "seção do [site](https://hand.jokerxdev.com/#privacy); o app também carrega uma política do servidor do desenvolvedor (não lida)"
          }
        ],
        note: "O Android pede para permitir a instalação a partir do navegador ou gerenciador de arquivos. As fontes não citam página no Google Play."
      },
      setup: {
        id: "setup",
        title: "Configurar o DeftHand",
        numberedItems: [
          "Baixe o APK no [site](https://hand.jokerxdev.com) ou em [GitHub Releases](https://github.com/Joker-x-dev/DeftHand/releases); o arquivo é para celulares ARM de 64 bits com Android 8.0 ou mais recente.",
          "Permita a instalação a partir do navegador ou gerenciador de arquivos usado e abra o arquivo.",
          "Conceda as permissões pedidas na configuração inicial; leia antes o que o acesso de acessibilidade permite.",
          "Baixe um modelo local no app ou adicione sua chave de um provedor compatível com OpenAI, Anthropic ou Gemini.",
          "Comece com uma tarefa pequena e inofensiva e acompanhe na janela flutuante."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        items: [
          "**Modo agente.** Divide o objetivo em passos, chama ferramentas e lê a tela para confirmar.",
          "**Regras.** Condições e ações por app, que podem rodar em segundo plano.",
          "**Gravação.** Registra toques, deslizes e texto e os repete com velocidade e repetições ajustáveis.",
          "**MCP e tarefas agendadas.** As notas e o site citam servidores MCP como fonte de ferramentas e tarefas programadas."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Passar um objetivo:** o agente divide em etapas e lê a tela para conferir; dá para pausar e retomar.",
          "**Guardar uma rotina:** salve as ações como regra ou macro e edite depois.",
          "**Gravar manualmente:** toques, deslizes e texto, reproduzidos com a velocidade e repetições que quiser.",
          "**Reaproveitar o trabalho alheio:** navegue no mercado e importe uma regra ou macro depois de ler."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Instalar em um celular não compatível.** O arquivo do GitHub é só arm64 e exige Android 8.0 ou mais recente.",
          "**Usar uma regra do mercado sem ler.** Ela pode agir em outros apps e violar os termos deles.",
          "**Achar que modelo local significa zero tráfego.** Provedores na nuvem, o mercado e o SDK de análise continuam usando a rede."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O site afirma que conversas, tarefas, capturas e registros são salvos no celular e não são enviados por conta própria.** As ferramentas de arquivo atuariam só no espaço privado do app.",
          "Usar um modelo na nuvem é, segundo o site, decisão sua."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações e leitura de código, não auditoria de tráfego."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é",
        items: [
          "**Entusiastas de Android** que queiram testar um agente local num aparelho reserva.",
          "**Quem repete os mesmos toques** e revisa cada regra antes de ativar.",
          "**Desenvolvedores** interessados em agente, motor de regras e gravador sob GPL."
        ]
      },
      whoShouldNotUse: {
        id: "not-verified",
        title: "Limites que vale conhecer",
        items: [
          "**Taxa de sucesso.** Não há números sobre a confiabilidade de um modelo pequeno em tarefas reais.",
          "**Hardware necessário** para os modelos locais; não se informa RAM mínima.",
          "**O que o Umeng coleta** e se pode ser desligado."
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
            Aplicativo: "[PhoneClaw](/pt/power-local-llm/phoneclaw-review)",
            Plataformas: "iPhone",
            "Preço / licença": "Gratuito (Apache-2.0)",
            "Principal diferença": "Melhor no iOS; modelos locais com funções nativas"
          },
          {
            Aplicativo: "[Phone Harness](/pt/power-local-llm/phone-harness-review)",
            Plataformas: "Mac, Windows, Linux (controla celulares)",
            "Preço / licença": "CLI livre (MIT) / nuvem paga",
            "Principal diferença": "Um agente de código no computador opera o celular"
          }
        ],
        note: "Confira a página de cada projeto antes de escolher."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Precisa de root?",
            a: "Não. O site cita o root como uma de várias formas opcionais de dar permissões avançadas, além da depuração sem fio e do ADB."
          },
          {
            q: "Há versão em inglês?",
            a: "O repositório tem README em inglês; o site lido está em chinês."
          },
          {
            q: "Posso apagar meus dados?",
            a: "O site diz que conversas, capturas e registros podem ser apagados."
          },
          {
            q: "Tem custo?",
            a: "O app é gratuito; o README pede doações e os provedores de nuvem cobram à parte."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O DeftHand é um agente de celular de código aberto, ambicioso e muito novo, capaz de manter a IA no aparelho. Antes de instalar, pese duas coisas: ele pede o controle da tela e o código inicia uma análise de terceiros que nem o README nem o site mencionam. Teste em um celular reserva sem dados sensíveis."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[README](https://github.com/Joker-x-dev/DeftHand) — recursos, instalação, licença; lido em 25 de dezembro de 2026",
          "[hand.jokerxdev.com](https://hand.jokerxdev.com) — seções de permissões, privacidade e mercado",
          "[v1.0.0-beta.4](https://github.com/Joker-x-dev/DeftHand/releases/tag/v1.0.0-beta.4) — pré-versão de 29 de dezembro de 2026",
          "[UmengAnalytics.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/core/sdk/src/main/java/com/joker/defthand/core/sdk/analytics/UmengAnalytics.kt) — integração do Umeng",
          "[PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) — inicialização na abertura"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[PhoneClaw Review](/pt/power-local-llm/phoneclaw-review) — agente com modelos locais para iPhone.",
          "[Phone Harness Review](/pt/power-local-llm/phone-harness-review) — controle do celular pelo computador.",
          "[Diretório de software LLM local](/pt/directory) — mais ferramentas de IA local."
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
    theme: "Local AI Agents & Tool Use",
    title: "DeftHandレビュー：AI操作をマクロに保存",
    seoTitle: "DeftHandレビュー：AI操作をマクロに保存",
    intro: "DeftHand（妙手）は、AIモデルにスマートフォンを操作させる、開発者Joker-x-dev氏のオープンソースAndroidアプリです。本レビューは2026年12月29日公開のプレリリース版1.0.0-beta.4が対象です。[GitHubリポジトリ](https://github.com/Joker-x-dev/DeftHand)、ソースコード、[公式サイト](https://hand.jokerxdev.com)を2026年12月25日に確認してまとめました。バージョン情報は2027年1月1日に確認しました。",
    metaDescription: "DeftHandは無料でオープンソースのAndroidエージェント。目的を伝え、AIの操作をルールやマクロとして保存できます。端末内モデル、設定手順、権限。",
    twitterDescription: "DeftHandレビュー：AIの操作を再利用できるルールやマクロにするオープンソースのAndroidエージェント。端末内・クラウドのモデルに対応。",
    audience: "AIエージェントにアプリ操作を任せたく、何にアクセスし何を送るかを知りたいAndroid利用者。",
    readTime: "読了目安5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "DeftHand レビュー",
    targetKeywords: [
      "defthand",
      "defthand review",
      "defthand android",
      "Android AIエージェント ローカルモデル",
      "妙手 アプリ",
      "ユーザー補助 自動操作",
      "defthand プライバシー"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Android"
    ],
    leadAnswerBlock: "**READMEによれば、DeftHandはAIエージェントがスマートフォンで行った操作をルールやマクロとして保存し、同じ作業を再実行できます。** 無料で、端末内モデルも使えます。なお、ソースコードはアプリ起動時に解析・クラッシュ報告SDKのUmengを起動しますが、READMEには記載がありません。",
    quickAnswerTop: {
      ja: {
        question: "DeftHandはオフラインで使えますか？",
        answer: "公式サイトによれば、AIの部分は可能です。端末内モデルなら通信なしで推論します。クラウドモデル、ルール市場、解析SDKは通信を伴います。READMEによると、AIの操作をルールやマクロとして保存できるのが特長です。",
        bullets: [
          "Android 8.0以降が必要です。",
          "GPL-3.0の無料オープンソースです。",
          "まだベータ版で、最新版はプレリリース扱いです。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "すぐわかる回答",
        anchor: "quick-answer"
      },
      {
        label: "インストール前に確認すること",
        anchor: "before-you-install"
      },
      {
        label: "DeftHandとは",
        anchor: "what-is-defthand"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "DeftHandの設定手順",
        anchor: "setup"
      },
      {
        label: "機能",
        anchor: "key-features"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "よくある間違い",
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
        label: "知っておきたい制限",
        anchor: "not-verified"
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
        label: "総合評価",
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
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "DeftHandは文章で指示した目標を画面操作の手順に分け、ルールやマクロとして保存できます。"
          },
          {
            type: "plain-terms",
            text: "やりたいことを伝えると、画面を見て操作する権限（ユーザー補助）を与えたアプリがボタンを押してくれます。"
          }
        ],
        items: [
          "端末内モデルはアプリ内で取得するか読み込みます。OpenAI互換、Anthropic、Geminiは自分のAPIキーで利用できます。",
          "会話、タスク、スクリーンショット、実行記録は標準で端末に残るとしています。",
          "確認した版は2026年12月29日の1.0.0-beta.4です。",
          "GitHubの配布パッケージは64ビットARM端末向けです。",
          "リポジトリ作成は2026年12月12日で、非常に新しいプロジェクトです。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはDeftHandを実行していません。タスクをどこまでこなせるかは未確認です。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "インストール前に確認すること",
        items: [
          "**解析SDK。** [PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt)は起動時にUmengの初期化を呼び出し、その前後に同意確認は見当たりませんでした。Umengは第三者の解析サービスで、送信内容は調べていません。アプリには開発者のサーバーから読み込む独自のプライバシーポリシーもあります。当サイトは未確認で、そこに記載がある可能性があります。",
          "**ユーザー補助は画面そのものです。** この権限でアプリは表示内容を読み、タップ、スワイプ、入力ができます。より深い操作はワイヤレスデバッグ、ADB、rootで任意に許可します。",
          "**クラウドモデルには文脈が渡ります。** サイトによれば、タスクや画像認識の設定次第で画面内容が選んだ事業者に送られます。",
          "**他社アプリ向けのルール。** サイトの市場欄には広告を飛ばすルールや毎日の受け取りを自動化するマクロが載っています。こうした自動操作は相手アプリの規約に反し、アカウントに影響する恐れがあります。",
          "**ベータ版です。** 銀行、決済、仕事用のアカウントを無人で操作させないでください。"
        ]
      },
      overview: {
        id: "what-is-defthand",
        title: "DeftHandとは",
        content: [
          "**DeftHandはAIエージェント、ルールエンジン、マクロ記録の3つをまとめたアプリです。** エージェントの操作はルールやマクロに保存でき、既存のものはAIが編集できます。",
          "操作中のアプリは小さな窓に表示され、タスクは一時停止と再開ができます。市場でルールやマクロを共有できます。端末内モデルはGoogleのLiteRT-LMで動きます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**APKを導入します。READMEは公式サイト、GitHub Releases、Gitee Releasesを挙げています。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "入手方法": "[hand.jokerxdev.com](https://hand.jokerxdev.com)"
          },
          {
            "項目": "GitHub Releases",
            "入手方法": "[APKのダウンロード](https://github.com/Joker-x-dev/DeftHand/releases)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHubリポジトリ](https://github.com/Joker-x-dev/DeftHand)"
          },
          {
            "項目": "プライバシー",
            "入手方法": "[公式サイト](https://hand.jokerxdev.com/#privacy)の該当欄。アプリは開発者サーバーからも方針を読み込む（未確認）"
          }
        ],
        note: "Androidではブラウザやファイル管理アプリからのインストール許可が必要です。Google Playの掲載は情報源にありません。"
      },
      setup: {
        id: "setup",
        title: "DeftHandの設定手順",
        numberedItems: [
          "[公式サイト](https://hand.jokerxdev.com)か[GitHub Releases](https://github.com/Joker-x-dev/DeftHand/releases)からAPKを入手します。配布ファイルはAndroid 8.0以降の64ビットARM端末向けです。",
          "使ったブラウザやファイル管理アプリからのインストールを許可して、ファイルを開きます。",
          "初回設定で求められる権限を許可します。ユーザー補助の権限で何ができるかを先に確認してください。",
          "アプリ内で端末内モデルを入手するか、OpenAI互換、Anthropic、Geminiのキーを登録します。",
          "影響の小さい作業から始め、フローティング画面で動きを見守ります。"
        ]
      },
      features: {
        id: "key-features",
        title: "機能",
        items: [
          "**エージェントモード。** 目標を手順に分け、ツールを呼び出し、画面を読んで結果を確かめます。",
          "**ルール。** アプリごとの条件と動作で、バックグラウンド実行も可能です。",
          "**記録と再生。** タップ、スワイプ、入力を記録し、速度や回数を変えて再生します。",
          "**MCPと定期タスク。** リリースノートとサイトはMCPサーバー連携と予約実行に触れています。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        items: [
          "**目的を伝える：** エージェントが手順に分け、画面を読んで結果を確かめます。一時停止と再開ができます。",
          "**定型作業を残す：** AIの操作をルールやマクロとして保存し、後で編集します。",
          "**手動で記録する：** タップ、スワイプ、文字入力を記録し、速度と回数を指定して再生します。",
          "**共有されたものを使う：** マーケットのルールやマクロは内容を読んでから取り込みます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**対応していない端末に入れる。** GitHubのファイルはarm64専用で、Android 8.0以降が必要です。",
          "**マーケットのルールを読まずに使う。** 他のアプリを操作するため、その規約に反する場合があります。",
          "**端末内モデルなら通信がないと思い込む。** クラウドの提供元、マーケット、解析SDKは通信を行います。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**公式サイトは、会話、タスク、スクリーンショット、実行記録を端末に保存し、自動では送信しないとしています。** ファイル操作はアプリ専用の作業領域内に限るとのことです。",
          "クラウドモデルを使うかは利用者次第と説明されています。"
        ],
        callouts: [
          {
            type: "note",
            text: "これは開発者の説明とコードの読解で、通信の監査ではありません。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**予備の端末でローカル操作エージェントを試したいAndroid愛好者。**",
          "**同じ操作を繰り返す人**で、ルールを有効化前に確認できる人。",
          "**GPLのエージェント、ルールエンジン、記録機能に関心がある開発者。**"
        ]
      },
      whoShouldNotUse: {
        id: "not-verified",
        title: "知っておきたい制限",
        items: [
          "**成功率。** 小型モデルが実際の作業をどれだけ確実にこなすかの数値はありません。",
          "**端末内モデルの必要性能。** 最低RAMの記載はありません。",
          "**Umengが収集する内容**と、無効化できるかどうか。"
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
            "アプリ": "[PhoneClaw](/ja/power-local-llm/phoneclaw-review)",
            "対応環境": "iPhone",
            "価格／ライセンス": "無料（Apache-2.0）",
            "主な違い": "iOS向き。端末内モデルと標準機能の操作"
          },
          {
            "アプリ": "[Phone Harness](/ja/power-local-llm/phone-harness-review)",
            "対応環境": "Mac、Windows、Linux（スマホを操作）",
            "価格／ライセンス": "CLI無料（MIT）／クラウド有料",
            "主な違い": "PC上のコーディングエージェントが端末を操作"
          }
        ],
        note: "選ぶ前に各プロジェクトのページを確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "rootは必要ですか？",
            a: "不要です。サイトはrootを、ワイヤレスデバッグやADBと並ぶ任意の権限付与方法の一つとしています。"
          },
          {
            q: "英語版はありますか？",
            a: "リポジトリに英語のREADMEがあります。確認したサイトは中国語です。"
          },
          {
            q: "データは削除できますか？",
            a: "サイトは会話、画像、実行記録を削除できるとしています。"
          },
          {
            q: "費用はかかりますか？",
            a: "アプリは無料です。READMEは寄付を受け付けており、クラウドの利用料は各社に支払います。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総合評価",
        content: "DeftHandはAIを端末内にとどめることもできる、意欲的でごく新しいオープンソースの操作エージェントです。導入前に2点を考えてください。画面の操作権限を求めること、そしてREADMEにもサイトにも記載のない第三者の解析SDKをコードが起動することです。重要な情報のない予備端末で試すのが無難です。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[README](https://github.com/Joker-x-dev/DeftHand) — 機能、導入、ライセンス。2026年12月25日確認",
          "[hand.jokerxdev.com](https://hand.jokerxdev.com) — 権限、プライバシー、市場の各欄",
          "[v1.0.0-beta.4](https://github.com/Joker-x-dev/DeftHand/releases/tag/v1.0.0-beta.4) — 2026年12月29日のプレリリース",
          "[UmengAnalytics.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/core/sdk/src/main/java/com/joker/defthand/core/sdk/analytics/UmengAnalytics.kt) — Umengの組み込み",
          "[PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) — 起動時の初期化"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[PhoneClaw Review](/ja/power-local-llm/phoneclaw-review) — iPhoneの端末内エージェント。",
          "[Phone Harness Review](/ja/power-local-llm/phone-harness-review) — パソコンからのスマホ操作。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ほかのローカルAIツール。"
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
    theme: "Local AI Agents & Tool Use",
    title: "DeftHand 评测：能把 AI 操作存为宏的安卓智能体",
    seoTitle: "DeftHand 评测：能把 AI 操作存为宏的安卓智能体",
    intro: "DeftHand（妙手）是开发者 Joker-x-dev 的开源安卓应用，让 AI 模型替你操作手机。本文针对 2026年12月29日发布的预发布版 1.0.0-beta.4，依据 [GitHub 仓库](https://github.com/Joker-x-dev/DeftHand)、源代码和[官方网站](https://hand.jokerxdev.com)写成，阅读日期为 2026年12月25日。版本信息核对于 2027年1月1日。",
    metaDescription: "DeftHand 是免费开源的安卓智能体：用自然语言说出目标，再把 AI 在手机上执行的操作保存为规则或宏，方便反复运行。本页介绍本机模型、设置步骤、权限与统计 SDK 情况。",
    twitterDescription: "DeftHand 评测：开源安卓手机智能体，把 AI 操作变成可复用的规则和宏，支持本机或云端模型。",
    audience: "想让 AI 智能体代为操作应用、并想知道它能访问和上报什么的安卓用户。",
    readTime: "阅读时间约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "DeftHand 评测",
    targetKeywords: [
      "defthand",
      "defthand review",
      "defthand 安卓",
      "安卓 AI 智能体 本地模型",
      "妙手 应用",
      "无障碍 手机自动化",
      "defthand 隐私"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Android"
    ],
    leadAnswerBlock: "**据其 README，DeftHand 能把 AI 智能体在手机上执行的操作保存为规则或宏，方便再次运行。** 它免费，可使用设备端模型。另外，源代码会在应用启动时运行统计与崩溃上报 SDK 友盟（Umeng），README 未提及。",
    quickAnswerTop: {
      zh: {
        question: "DeftHand 能离线使用吗？",
        answer: "官网称 AI 部分可以：使用端侧模型时推理在手机上完成，无需联网。云端模型、规则市场和统计 SDK 需要网络。据 README，其特色是能把 AI 操作保存为规则或宏。",
        bullets: [
          "需要 Android 8.0 或更高版本。",
          "以 GPL-3.0 开源，免费。",
          "仍是测试版：最新构建标记为预发布。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装前须知",
        anchor: "before-you-install"
      },
      {
        label: "DeftHand是什么",
        anchor: "what-is-defthand"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "设置 DeftHand",
        anchor: "setup"
      },
      {
        label: "功能",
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
        label: "需要了解的限制",
        anchor: "not-verified"
      },
      {
        label: "同类工具与替代方案",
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
        label: "资料来源",
        anchor: "sources"
      },
      {
        label: "延伸阅读",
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
            text: "DeftHand 把文字描述的目标拆成安卓屏幕上的操作步骤，并可保存为规则或录制宏。"
          },
          {
            type: "plain-terms",
            text: "你说要做什么，在授予无障碍权限让它看屏幕、控屏幕之后，应用替你按按钮。"
          }
        ],
        items: [
          "端侧模型可在应用内下载或导入；OpenAI 兼容接口、Anthropic 和 Gemini 使用你自己的密钥。",
          "项目称对话、任务、截图和执行记录默认保存在手机上。",
          "核对版本为 2026年12月29日的 1.0.0-beta.4。",
          "GitHub 上的安装包面向 64 位 ARM 手机。",
          "项目非常新：仓库创建于 2026年12月12日。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未运行过 DeftHand。任务完成效果未经核实。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装前须知",
        items: [
          "**统计 SDK。** [PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) 在启动时调用友盟初始化，我们在该调用前后没有发现征求同意的判断。友盟是第三方统计服务；具体发送内容未做检查。应用还有一份从开发者服务器加载的隐私政策，本文未阅读，其中可能对此有说明。",
          "**无障碍权限意味着整个屏幕。** 授权后应用能读取界面并点击、滑动、输入。更深层控制可选择通过无线调试、ADB 或 Root 开启。",
          "**云端模型会收到任务上下文。** 官网称，视任务和视觉开关而定，屏幕内容可能发给所选服务商。",
          "**针对第三方应用的规则。** 官网市场部分展示了跳过广告的规则和每日签到宏。此类自动化可能违反相关应用的条款，危及账号。",
          "**测试版软件。** 不要让它在无人看管时操作银行、支付或工作账号。"
        ]
      },
      overview: {
        id: "what-is-defthand",
        title: "DeftHand是什么",
        content: [
          "**DeftHand 集 AI 智能体、规则引擎和宏录制于一身。** 智能体执行过的操作可存为规则或宏，已有的也能交给 AI 修改。",
          "执行时被操作的应用显示在小窗中，任务可暂停和继续。市场支持分享规则与宏。端侧模型运行在 Google 的 LiteRT-LM 上。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**安装 APK 即可；README 列出官网、GitHub Releases 和 Gitee Releases。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "官网",
            "获取方式": "[hand.jokerxdev.com](https://hand.jokerxdev.com)"
          },
          {
            "项目": "GitHub Releases",
            "获取方式": "[APK 下载](https://github.com/Joker-x-dev/DeftHand/releases)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub 仓库](https://github.com/Joker-x-dev/DeftHand)"
          },
          {
            "项目": "隐私说明",
            "获取方式": "见[官网](https://hand.jokerxdev.com/#privacy)相应部分；应用另从开发者服务器加载一份政策（未阅读）"
          }
        ],
        note: "安卓会要求允许浏览器或文件管理器安装应用。资料中未提到 Google Play 页面。"
      },
      setup: {
        id: "setup",
        title: "设置 DeftHand",
        numberedItems: [
          "从[官网](https://hand.jokerxdev.com)或 [GitHub Releases](https://github.com/Joker-x-dev/DeftHand/releases) 下载 APK；发布包适用于 Android 8.0 及以上的 64 位 ARM 手机。",
          "允许所用浏览器或文件管理器安装应用，然后打开文件。",
          "授予引导流程请求的权限；同意前先了解无障碍权限能做什么。",
          "在应用内下载本机模型，或添加自己的 OpenAI 兼容、Anthropic 或 Gemini 密钥。",
          "从一个小而无害的任务开始，在悬浮窗中观察执行过程。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        items: [
          "**智能体模式。** 拆解目标、调用工具，并读取屏幕确认结果。",
          "**规则。** 按应用分组的条件与动作，可后台运行。",
          "**录制回放。** 记录点击、滑动和输入，按可调速度与次数回放。",
          "**MCP 与定时任务。** 版本说明和官网提到用 MCP 服务器提供工具，以及定时任务。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**给出目标：** 智能体拆分步骤并读取屏幕核对结果，可暂停和继续。",
          "**保留常用流程：** 把智能体的操作保存为规则或宏，之后再编辑。",
          "**手动录制：** 录下点击、滑动和输入，按自定速度和次数回放。",
          "**使用他人成果：** 在市场中浏览，读懂内容后再导入规则或宏。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**装在不支持的手机上。** GitHub 安装包仅支持 arm64，需要 Android 8.0 及以上。",
          "**不看内容就用市场规则。** 规则会在其他应用中操作，可能违反其条款。",
          "**以为用本机模型就没有网络通信。** 云端服务商、市场和统计 SDK 仍会联网。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**官网称对话、任务、截图与执行记录保存在手机上，不主动上传。** 文件工具只在应用私有工作区内读写。",
          "官网说明是否使用云端模型由你决定。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上来自项目声明和代码阅读，并非流量审计。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合哪些人",
        items: [
          "**想在备用机上尝试本地手机智能体的安卓玩家。**",
          "**重复性点击很多的用户**，且会在启用前逐条检查规则。",
          "**对 GPL 许可的智能体、规则引擎和录制器感兴趣的开发者。**"
        ]
      },
      whoShouldNotUse: {
        id: "not-verified",
        title: "需要了解的限制",
        items: [
          "**成功率。** 没有小模型完成真实任务可靠度的数据。",
          "**端侧模型的硬件要求**，资料未给出最低内存。",
          "**友盟采集哪些内容**，以及能否关闭。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类工具与替代方案",
        columns: [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[PhoneClaw](/zh/power-local-llm/phoneclaw-review)",
            "平台": "iPhone",
            "价格／许可证": "免费（Apache-2.0）",
            "主要区别": "更适合 iOS；端侧模型配原生技能"
          },
          {
            "应用": "[Phone Harness](/zh/power-local-llm/phone-harness-review)",
            "平台": "Mac、Windows、Linux（控制手机）",
            "价格／许可证": "命令行免费（MIT）／云端收费",
            "主要区别": "由电脑上的编程智能体操控手机"
          }
        ],
        note: "选择前请查看各项目页面。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "需要 Root 吗？",
            a: "不需要。官网把 Root 列为开启高级权限的几种可选方式之一，另有无线调试和 ADB。"
          },
          {
            q: "有英文版吗？",
            a: "仓库提供英文 README；本文阅读的官网为中文。"
          },
          {
            q: "能删除数据吗？",
            a: "官网称对话、截图和执行记录都可删除。"
          },
          {
            q: "要花钱吗？",
            a: "应用免费；README 接受打赏，云端模型费用由服务商另行收取。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "DeftHand 是一款野心不小、刚起步的开源手机智能体，可以把 AI 留在设备上。安装前请权衡两点：它需要控制你的屏幕，而且代码会启动 README 和官网都未提及的第三方统计 SDK。建议先在不含敏感信息的备用手机上试用。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[README](https://github.com/Joker-x-dev/DeftHand) — 功能、安装、许可证；2026年12月25日阅读",
          "[hand.jokerxdev.com](https://hand.jokerxdev.com) — 权限、隐私与市场部分",
          "[v1.0.0-beta.4](https://github.com/Joker-x-dev/DeftHand/releases/tag/v1.0.0-beta.4) — 2026年12月29日预发布版",
          "[UmengAnalytics.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/core/sdk/src/main/java/com/joker/defthand/core/sdk/analytics/UmengAnalytics.kt) — 友盟封装代码",
          "[PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) — 启动初始化代码"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[PhoneClaw Review](/zh/power-local-llm/phoneclaw-review) — iPhone 上的端侧智能体。",
          "[Phone Harness Review](/zh/power-local-llm/phone-harness-review) — 从电脑控制手机。",
          "[本地 LLM 软件目录](/zh/directory)——更多本地 AI 工具。"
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
    theme: "Local AI Agents & Tool Use",
    title: "مراجعة DeftHand: أفعال الذكاء الاصطناعي تُحفظ كماكرو",
    seoTitle: "مراجعة DeftHand: أفعال الذكاء الاصطناعي تُحفظ كماكرو",
    intro: "DeftHand (妙手) تطبيق أندرويد مفتوح المصدر للمطور Joker-x-dev يتيح لنموذج ذكاء اصطناعي تشغيل هاتفك. تتناول هذه المراجعة الإصدار 1.0.0-beta.4، وهو إصدار تمهيدي بتاريخ 29 ديسمبر 2026، وتستند إلى [مستودع GitHub](https://github.com/Joker-x-dev/DeftHand) والشيفرة المصدرية و[الموقع الرسمي](https://hand.jokerxdev.com)، وقد قُرئت في 25 ديسمبر 2026. وقد جرى التحقق من بيانات الإصدار في 1 يناير 2027.",
    metaDescription: "DeftHand وكيل أندرويد مجاني مفتوح المصدر: صف هدفًا ثم احفظ ما فعله الذكاء الاصطناعي كقواعد أو ماكرو. النماذج المحلية والإعداد والأذونات.",
    twitterDescription: "مراجعة DeftHand: وكيل أندرويد مفتوح المصدر يحوّل أفعال الذكاء الاصطناعي إلى قواعد وماكرو، بنماذج محلية أو سحابية.",
    audience: "مستخدمو أندرويد الذين يريدون وكيلاً يشغّل تطبيقاتهم ويريدون معرفة ما يصل إليه وما يرسله.",
    readTime: "5 دقائق قراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة DeftHand",
    targetKeywords: [
      "defthand",
      "defthand review",
      "defthand أندرويد",
      "وكيل ذكاء اصطناعي أندرويد نموذج محلي",
      "تطبيق 妙手",
      "وكيل هاتف إمكانية الوصول",
      "خصوصية defthand"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Android"
    ],
    leadAnswerBlock: "**بحسب ملف README، يستطيع DeftHand حفظ ما يفعله وكيل الذكاء الاصطناعي في هاتفك كقاعدة أو ماكرو لتشغيل المهمة مرة أخرى.** وهو مجاني ويمكنه استخدام نماذج على الجهاز. وتشغّل شيفرته أيضًا عند فتح التطبيق حزمة Umeng للتحليلات وتقارير الأعطال، ولا يذكرها README.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل DeftHand دون اتصال؟",
        answer: "بحسب الموقع نعم فيما يخص الذكاء الاصطناعي: مع نموذج على الجهاز يجري الاستدلال دون شبكة. أما النماذج السحابية وسوق القواعد وحزمة التحليلات فتحتاج إلى الشبكة. وما يميزه بحسب README أن أفعال الذكاء الاصطناعي يمكن حفظها كقواعد أو ماكرو.",
        bullets: [
          "يتطلب أندرويد 8.0 أو أحدث.",
          "مجاني ومفتوح المصدر برخصة GPL-3.0.",
          "لا يزال تجريبياً: أحدث بناء موسوم بأنه إصدار تمهيدي."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "ما هو DeftHand؟",
        anchor: "what-is-defthand"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "إعداد DeftHand",
        anchor: "setup"
      },
      {
        label: "الميزات",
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
        label: "قيود تستحق المعرفة",
        anchor: "not-verified"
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
            text: "يقسّم DeftHand هدفاً مكتوباً إلى خطوات على شاشة أندرويد ويمكنه حفظها كقواعد أو ماكرو."
          },
          {
            type: "plain-terms",
            text: "تقول ما تريد فيضغط التطبيق على الأزرار بعد أن تمنحه إذن إمكانية الوصول ليرى الشاشة ويتحكم فيها."
          }
        ],
        items: [
          "تُنزَّل النماذج المحلية داخل التطبيق أو تُستورد، وتعمل المزودات المتوافقة مع OpenAI وAnthropic وGemini بمفتاحك.",
          "يقول المشروع إن المحادثات والمهام ولقطات الشاشة والسجلات تبقى على الهاتف افتراضياً.",
          "الإصدار المفحوص 1.0.0-beta.4 بتاريخ 29 ديسمبر 2026.",
          "الحزمة المنشورة على GitHub مخصصة لهواتف ARM بمعمارية 64 بت.",
          "المشروع حديث جداً: أُنشئ المستودع في 12 ديسمبر 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يشغّل PromptQuorum التطبيق، ولم يُتحقق من مدى نجاحه في إنجاز المهام."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل التثبيت",
        items: [
          "**التحليلات.** يستدعي [PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) تهيئة Umeng عند التشغيل، ولم نجد طلب موافقة حول هذا الاستدعاء. Umeng خدمة تحليلات من طرف ثالث، ولم نفحص ما ترسله. وللتطبيق أيضاً سياسة خصوصية خاصة به تُحمَّل من خادم المطور، ولم نقرأها، وقد تتناول ذلك.",
          "**إمكانية الوصول تعني الشاشة.** بهذا الإذن يقرأ التطبيق المعروض وينقر ويمرّر ويكتب. والتحكم الأعمق اختياري عبر التصحيح اللاسلكي أو ADB أو صلاحيات الجذر.",
          "**النماذج السحابية تتلقى السياق.** يقول الموقع إن محتوى الشاشة قد يُرسل إلى المزود المختار بحسب المهمة وخيار الرؤية.",
          "**قواعد تخص تطبيقات أخرى.** يعرض قسم السوق في الموقع قواعد لتخطي الإعلانات وماكرو لتسجيل الحضور اليومي. قد تخالف هذه الأتمتة شروط تلك التطبيقات وتعرّض حسابك للخطر.",
          "**برنامج تجريبي.** لا تدعه يتصرف دون رقابة في حسابات المصارف أو الدفع أو العمل."
        ]
      },
      overview: {
        id: "what-is-defthand",
        title: "ما هو DeftHand؟",
        content: [
          "**يجمع DeftHand بين وكيل ذكاء اصطناعي ومحرك قواعد ومسجّل ماكرو.** يمكن حفظ أفعال الوكيل كقواعد أو ماكرو، ويستطيع الذكاء الاصطناعي تعديل الموجود منها.",
          "يظهر التطبيق الجاري تشغيله في نافذة صغيرة، ويمكن إيقاف المهمة واستئنافها. وتتيح السوق مشاركة القواعد والماكرو. تعمل النماذج المحلية على LiteRT-LM من Google."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**تثبّت ملف APK؛ ويذكر README الموقع وإصدارات GitHub وGitee.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[hand.jokerxdev.com](https://hand.jokerxdev.com)"
          },
          {
            "الخيار": "إصدارات GitHub",
            "طريقة الحصول": "[تنزيل APK](https://github.com/Joker-x-dev/DeftHand/releases)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[مستودع GitHub](https://github.com/Joker-x-dev/DeftHand)"
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول": "قسم في [الموقع](https://hand.jokerxdev.com/#privacy)؛ ويحمّل التطبيق أيضاً سياسة من خادم المطور (لم نقرأها)"
          }
        ],
        note: "يطلب أندرويد السماح بالتثبيت من المتصفح أو مدير الملفات. ولا تذكر المصادر صفحة على Google Play."
      },
      setup: {
        id: "setup",
        title: "إعداد DeftHand",
        numberedItems: [
          "نزّل ملف APK من [الموقع](https://hand.jokerxdev.com) أو من [GitHub Releases](https://github.com/Joker-x-dev/DeftHand/releases)، والملف لهواتف ARM بمعمارية 64 بت بنظام Android 8.0 أو أحدث.",
          "اسمح بالتثبيت من المتصفح أو مدير الملفات الذي استخدمته ثم افتح الملف.",
          "امنح الأذونات التي يطلبها الإعداد الأول، واعرف قبل الموافقة ما يتيحه إذن تسهيلات الاستخدام.",
          "نزّل نموذجًا محليًا داخل التطبيق، أو أضف مفتاحك لمزوّد متوافق مع OpenAI أو Anthropic أو Gemini.",
          "ابدأ بمهمة صغيرة غير ضارة وراقبها في النافذة العائمة."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        items: [
          "**وضع الوكيل.** يقسّم الهدف إلى خطوات ويستدعي الأدوات ويقرأ الشاشة للتأكد.",
          "**القواعد.** شروط وأفعال مجمّعة لكل تطبيق، ويمكن تشغيلها في الخلفية.",
          "**التسجيل.** يسجّل النقرات والتمرير وإدخال النص ثم يعيد تشغيلها بسرعة وتكرار قابلين للضبط.",
          "**MCP والمهام المجدولة.** تذكر ملاحظات الإصدار والموقع خوادم MCP مصدراً للأدوات ومهاماً مجدولة."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**حدّد هدفًا:** يقسّمه الوكيل إلى خطوات ويقرأ الشاشة للتحقق، ويمكنك الإيقاف المؤقت والمتابعة.",
          "**احتفظ بروتينك:** احفظ أفعال الوكيل كقاعدة أو ماكرو وعدّلها لاحقًا.",
          "**سجّل بيدك:** النقرات والسحب والنص، ثم أعد تشغيلها بالسرعة وعدد التكرار اللذين تريدهما.",
          "**أعد استخدام عمل الآخرين:** تصفح السوق واستورد قاعدة أو ماكرو بعد قراءته."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**التثبيت على هاتف غير مدعوم.** ملف GitHub لمعمارية arm64 فقط ويتطلب Android 8.0 أو أحدث.",
          "**استخدام قاعدة من السوق دون قراءتها.** قد تعمل داخل تطبيقات أخرى وتخالف شروطها.",
          "**الظن بأن النموذج المحلي يعني عدم الاتصال.** يظل المزوّدون السحابيون والسوق وحزمة التحليلات يستخدمون الشبكة."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**يقول الموقع إن المحادثات والمهام ولقطات الشاشة وسجلات التنفيذ تُحفظ على الهاتف ولا تُرفع تلقائياً.** وتعمل أدوات الملفات داخل مساحة التطبيق الخاصة فقط.",
          "ويقول إن استخدام نموذج سحابي قرارك أنت."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه تصريحات المشروع وقراءة للشيفرة وليست تدقيقاً لحركة الشبكة."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**هواة أندرويد** الراغبون في تجربة وكيل محلي على هاتف احتياطي.",
          "**من يكررون النقرات نفسها** ويراجعون كل قاعدة قبل تفعيلها.",
          "**المطورون** المهتمون بوكيل ومحرك قواعد ومسجّل برخصة GPL."
        ]
      },
      whoShouldNotUse: {
        id: "not-verified",
        title: "قيود تستحق المعرفة",
        items: [
          "**نسبة النجاح.** لا توجد أرقام عن موثوقية نموذج صغير في مهام حقيقية.",
          "**متطلبات العتاد** للنماذج المحلية؛ لا يُذكر حد أدنى للذاكرة.",
          "**ما تجمعه Umeng** وإمكان إيقافها."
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
            "التطبيق": "[PhoneClaw](/ar/power-local-llm/phoneclaw-review)",
            "المنصات": "iPhone",
            "السعر / الترخيص": "مجاني (Apache-2.0)",
            "الفرق الأساسي": "أنسب لنظام iOS بنماذج على الجهاز ومهارات أصلية"
          },
          {
            "التطبيق": "[Phone Harness](/ar/power-local-llm/phone-harness-review)",
            "المنصات": "Mac وWindows وLinux (يتحكم بالهواتف)",
            "السعر / الترخيص": "أداة مجانية (MIT) / سحابة مدفوعة",
            "الفرق الأساسي": "وكيل برمجة على الحاسوب يقود الهاتف"
          }
        ],
        note: "راجع صفحة كل مشروع قبل الاختيار."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يحتاج إلى صلاحيات الجذر؟",
            a: "لا. يذكر الموقع الجذر ضمن طرق اختيارية عدة لمنح الأذونات المتقدمة إلى جانب التصحيح اللاسلكي وADB."
          },
          {
            q: "هل توجد نسخة بالإنجليزية؟",
            a: "في المستودع ملف README بالإنجليزية، أما الموقع المقروء فبالصينية."
          },
          {
            q: "هل يمكنني حذف بياناتي؟",
            a: "يقول الموقع إن المحادثات واللقطات والسجلات قابلة للحذف."
          },
          {
            q: "هل له تكلفة؟",
            a: "التطبيق مجاني، ويقبل README التبرعات، ويحاسبك مزودو السحابة على حدة."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "DeftHand وكيل هاتف مفتوح المصدر طموح وحديث جداً، ويمكنه إبقاء الذكاء الاصطناعي على الجهاز. وازن أمرين قبل تثبيته: يطلب التحكم بالشاشة، وتشغّل شيفرته تحليلات من طرف ثالث لا يذكرها README ولا الموقع. جرّبه على هاتف احتياطي لا يحوي بيانات حساسة."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[README](https://github.com/Joker-x-dev/DeftHand) — الميزات والتثبيت والرخصة؛ قُرئ في 25 ديسمبر 2026",
          "[hand.jokerxdev.com](https://hand.jokerxdev.com) — أقسام الأذونات والخصوصية والسوق",
          "[v1.0.0-beta.4](https://github.com/Joker-x-dev/DeftHand/releases/tag/v1.0.0-beta.4) — إصدار تمهيدي بتاريخ 29 ديسمبر 2026",
          "[UmengAnalytics.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/core/sdk/src/main/java/com/joker/defthand/core/sdk/analytics/UmengAnalytics.kt) — دمج Umeng",
          "[PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) — التهيئة عند التشغيل"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "مقالات ذات صلة",
        items: [
          "[PhoneClaw Review](/ar/power-local-llm/phoneclaw-review) — وكيل بنماذج على iPhone.",
          "[Phone Harness Review](/ar/power-local-llm/phone-harness-review) — التحكم بالهاتف من الحاسوب.",
          "[دليل برامج LLM المحلية](/ar/directory) — أدوات أخرى للذكاء الاصطناعي المحلي."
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
    theme: "Local AI Agents & Tool Use",
    title: "DeftHand 리뷰: AI 동작을 매크로로 저장하는 에이전트",
    seoTitle: "DeftHand 리뷰: AI 동작을 매크로로 저장하는 에이전트",
    intro: "DeftHand(妙手)는 AI 모델이 휴대전화를 조작하게 해 주는 개발자 Joker-x-dev의 오픈소스 안드로이드 앱입니다. 이 리뷰는 2026년 12월 29일에 나온 사전 출시 버전 1.0.0-beta.4을 다룹니다. [GitHub 저장소](https://github.com/Joker-x-dev/DeftHand), 소스 코드, [공식 사이트](https://hand.jokerxdev.com)를 2026년 12월 25일에 읽고 작성했습니다. 버전 정보는 2027년 1월 1일에 확인했습니다.",
    metaDescription: "DeftHand는 무료 오픈소스 안드로이드 에이전트입니다. 목표를 말하고 AI의 동작을 규칙이나 매크로로 저장합니다. 기기 내 모델, 설정, 권한.",
    twitterDescription: "DeftHand 리뷰: AI 동작을 재사용 가능한 규칙과 매크로로 바꾸는 오픈소스 안드로이드 에이전트. 로컬·클라우드 모델 지원.",
    audience: "AI 에이전트에게 앱 조작을 맡기고 싶고, 무엇에 접근하고 무엇을 보내는지 알고 싶은 안드로이드 사용자.",
    readTime: "읽는 시간 5분",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "DeftHand 리뷰",
    targetKeywords: [
      "defthand",
      "defthand review",
      "defthand 안드로이드",
      "안드로이드 AI 에이전트 로컬 모델",
      "妙手 앱",
      "접근성 자동화",
      "defthand 개인정보"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Android"
    ],
    leadAnswerBlock: "**README에 따르면 DeftHand는 AI 에이전트가 휴대전화에서 수행한 동작을 규칙이나 매크로로 저장해 같은 작업을 다시 실행할 수 있습니다.** 무료이며 기기 내 모델을 쓸 수 있습니다. 한편 소스 코드는 앱이 시작될 때 분석·오류 보고 SDK인 Umeng을 실행하며, README에는 언급이 없습니다.",
    quickAnswerTop: {
      ko: {
        question: "DeftHand는 오프라인에서 작동하나요?",
        answer: "사이트에 따르면 AI 부분은 그렇습니다. 기기 내 모델을 쓰면 네트워크 없이 추론합니다. 클라우드 모델, 규칙 마켓, 분석 SDK는 네트워크를 씁니다. README에 따르면 AI 동작을 규칙이나 매크로로 저장할 수 있는 점이 특징입니다.",
        bullets: [
          "Android 8.0 이상이 필요합니다.",
          "GPL-3.0 무료 오픈소스입니다.",
          "아직 베타이며 최신 빌드는 사전 출시로 표시됩니다."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "설치 전에 확인할 점",
        anchor: "before-you-install"
      },
      {
        label: "DeftHand란?",
        anchor: "what-is-defthand"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "DeftHand 설정 방법",
        anchor: "setup"
      },
      {
        label: "기능",
        anchor: "key-features"
      },
      {
        label: "활용 예",
        anchor: "usage"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "추천 대상",
        anchor: "who-should-use"
      },
      {
        label: "알아 둘 제한 사항",
        anchor: "not-verified"
      },
      {
        label: "경쟁 도구와 대안",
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
        label: "함께 읽기",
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
            text: "DeftHand는 글로 적은 목표를 안드로이드 화면의 단계로 나누고 규칙이나 매크로로 저장합니다."
          },
          {
            type: "plain-terms",
            text: "하고 싶은 일을 말하면, 화면을 보고 조작하도록 접근성 권한을 준 앱이 버튼을 눌러 줍니다."
          }
        ],
        items: [
          "기기 내 모델은 앱에서 내려받거나 가져옵니다. OpenAI 호환, Anthropic, Gemini는 본인 키로 씁니다.",
          "프로젝트는 대화, 작업, 스크린샷, 실행 기록이 기본적으로 휴대전화에 남는다고 합니다.",
          "확인한 버전은 2026년 12월 29일의 1.0.0-beta.4입니다.",
          "GitHub의 설치 파일은 64비트 ARM 휴대전화용입니다.",
          "아주 새로운 프로젝트로, 저장소는 2026년 12월 12일에 만들어졌습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 DeftHand를 실행하지 않았습니다. 작업을 얼마나 잘 해내는지는 확인하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "설치 전에 확인할 점",
        items: [
          "**분석 SDK.** [PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt)는 시작 시 Umeng 초기화를 호출하며, 이 호출 앞뒤에서 동의 확인은 찾지 못했습니다. Umeng은 제3자 분석 서비스이며 전송 내용은 살펴보지 않았습니다. 앱에는 개발자 서버에서 불러오는 자체 개인정보 처리방침도 있습니다. 저희는 읽지 않았으며 거기에 설명되어 있을 수 있습니다.",
          "**접근성 권한은 화면 전체를 뜻합니다.** 이 권한으로 앱은 화면을 읽고 누르고 밀고 입력합니다. 더 깊은 제어는 무선 디버깅, ADB, 루트로 선택해 켭니다.",
          "**클라우드 모델에는 맥락이 전달됩니다.** 사이트는 작업과 비전 설정에 따라 화면 내용이 선택한 업체로 갈 수 있다고 합니다.",
          "**다른 앱을 대상으로 한 규칙.** 사이트의 마켓 항목에는 광고를 건너뛰는 규칙과 매일 출석 체크 매크로가 있습니다. 이런 자동화는 해당 앱 약관을 어겨 계정에 문제가 될 수 있습니다.",
          "**베타 소프트웨어입니다.** 은행, 결제, 업무 계정에서 감시 없이 동작하게 두지 마세요."
        ]
      },
      overview: {
        id: "what-is-defthand",
        title: "DeftHand란?",
        content: [
          "**DeftHand는 AI 에이전트, 규칙 엔진, 매크로 녹화기를 합친 앱입니다.** 에이전트가 한 동작을 규칙이나 매크로로 저장하고, 기존 것은 AI가 수정할 수 있습니다.",
          "작업 중인 앱은 작은 창에 보이고 작업은 일시정지와 재개가 됩니다. 마켓에서 규칙과 매크로를 공유합니다. 기기 내 모델은 Google의 LiteRT-LM에서 실행됩니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**APK를 설치합니다. README는 공식 사이트, GitHub Releases, Gitee Releases를 안내합니다.**"
        ],
        columns: [
          "항목",
          "설치 방법"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "설치 방법": "[hand.jokerxdev.com](https://hand.jokerxdev.com)"
          },
          {
            "항목": "GitHub Releases",
            "설치 방법": "[APK 다운로드](https://github.com/Joker-x-dev/DeftHand/releases)"
          },
          {
            "항목": "소스 코드",
            "설치 방법": "[GitHub 저장소](https://github.com/Joker-x-dev/DeftHand)"
          },
          {
            "항목": "개인정보 안내",
            "설치 방법": "[웹사이트](https://hand.jokerxdev.com/#privacy)의 해당 항목. 앱은 개발자 서버의 방침도 불러옴(미확인)"
          }
        ],
        note: "안드로이드에서는 브라우저나 파일 관리자의 설치 허용이 필요합니다. 출처에 Google Play 등록 정보는 없습니다."
      },
      setup: {
        id: "setup",
        title: "DeftHand 설정 방법",
        numberedItems: [
          "[웹사이트](https://hand.jokerxdev.com)나 [GitHub Releases](https://github.com/Joker-x-dev/DeftHand/releases)에서 APK를 받습니다. 배포 파일은 Android 8.0 이상의 64비트 ARM 휴대전화용입니다.",
          "사용한 브라우저나 파일 관리자의 설치를 허용하고 파일을 엽니다.",
          "초기 설정이 요청하는 권한을 허용합니다. 접근성 권한으로 가능한 일을 먼저 확인하십시오.",
          "앱에서 기기 내 모델을 내려받거나 OpenAI 호환, Anthropic, Gemini 키를 추가합니다.",
          "작고 위험이 없는 작업부터 시작해 플로팅 창에서 지켜봅니다."
        ]
      },
      features: {
        id: "key-features",
        title: "기능",
        items: [
          "**에이전트 모드.** 목표를 단계로 나누고 도구를 호출하며 화면을 읽어 결과를 확인합니다.",
          "**규칙.** 앱별 조건과 동작으로, 백그라운드에서도 실행됩니다.",
          "**녹화.** 터치, 스와이프, 입력을 기록해 속도와 횟수를 바꿔 재생합니다.",
          "**MCP와 예약 작업.** 릴리스 노트와 사이트는 도구 공급원인 MCP 서버와 예약 작업을 언급합니다."
        ]
      },
      usage: {
        id: "usage",
        title: "활용 예",
        items: [
          "**목표 주기:** 에이전트가 단계를 나누고 화면을 읽어 결과를 확인하며, 일시정지와 재개가 가능합니다.",
          "**반복 작업 남기기:** 에이전트의 동작을 규칙이나 매크로로 저장하고 나중에 편집합니다.",
          "**직접 녹화하기:** 탭, 스와이프, 입력을 녹화해 속도와 반복 횟수를 정해 재생합니다.",
          "**공유 항목 활용:** 마켓의 규칙과 매크로는 내용을 읽은 뒤 가져옵니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**지원되지 않는 휴대전화에 설치.** GitHub 파일은 arm64 전용이며 Android 8.0 이상이 필요합니다.",
          "**마켓 규칙을 읽지 않고 사용.** 다른 앱 안에서 동작하므로 해당 앱의 약관을 어길 수 있습니다.",
          "**로컬 모델이면 통신이 없다고 여기기.** 클라우드 제공업체, 마켓, 분석 SDK는 여전히 네트워크를 씁니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**사이트는 대화, 작업, 스크린샷, 실행 기록을 휴대전화에 저장하며 스스로 업로드하지 않는다고 밝힙니다.** 파일 도구는 앱 전용 작업 공간 안에서만 동작한다고 합니다.",
          "클라우드 모델 사용 여부는 사용자가 정한다고 설명합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "프로젝트의 설명과 코드 확인이며 트래픽 감사가 아닙니다."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "추천 대상",
        items: [
          "**예비 기기에서 로컬 폰 에이전트를 시험해 보려는 안드로이드 애호가.**",
          "**같은 터치를 반복하는 사용자** 중 규칙을 켜기 전에 검토할 사람.",
          "**GPL 에이전트, 규칙 엔진, 녹화기에 관심 있는 개발자.**"
        ]
      },
      whoShouldNotUse: {
        id: "not-verified",
        title: "알아 둘 제한 사항",
        items: [
          "**성공률.** 작은 모델이 실제 작업을 얼마나 안정적으로 해내는지 수치가 없습니다.",
          "**기기 내 모델의 사양.** 최소 RAM이 제시되지 않았습니다.",
          "**Umeng 수집 항목**과 끌 수 있는지 여부."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "앱",
          "지원 환경",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[PhoneClaw](/ko/power-local-llm/phoneclaw-review)",
            "지원 환경": "iPhone",
            "가격 / 라이선스": "무료(Apache-2.0)",
            "주요 차이": "iOS에 적합. 기기 내 모델과 기본 기능"
          },
          {
            "앱": "[Phone Harness](/ko/power-local-llm/phone-harness-review)",
            "지원 환경": "Mac, Windows, Linux(휴대전화 제어)",
            "가격 / 라이선스": "CLI 무료(MIT) / 클라우드 유료",
            "주요 차이": "컴퓨터의 코딩 에이전트가 휴대전화를 조작"
          }
        ],
        note: "선택하기 전에 각 프로젝트 페이지를 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "루트가 필요한가요?",
            a: "아니요. 사이트는 루트를 무선 디버깅, ADB와 함께 고급 권한을 켜는 선택지 중 하나로 안내합니다."
          },
          {
            q: "영어판이 있나요?",
            a: "저장소에 영어 README가 있습니다. 확인한 사이트는 중국어입니다."
          },
          {
            q: "데이터를 지울 수 있나요?",
            a: "사이트는 대화, 스크린샷, 실행 기록을 삭제할 수 있다고 합니다."
          },
          {
            q: "비용이 드나요?",
            a: "앱은 무료입니다. README는 후원을 받으며 클라우드 요금은 업체에 따로 냅니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "DeftHand는 AI를 기기 안에 둘 수 있는, 야심 차지만 아주 새로운 오픈소스 폰 에이전트입니다. 설치 전에 두 가지를 따져 보세요. 화면 제어 권한을 요구하고, README와 사이트에 언급되지 않은 제3자 분석 SDK를 코드가 실행합니다. 민감한 정보가 없는 예비 휴대전화에서 써 보세요."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[README](https://github.com/Joker-x-dev/DeftHand) — 기능, 설치, 라이선스. 2026년 12월 25일 확인",
          "[hand.jokerxdev.com](https://hand.jokerxdev.com) — 권한, 개인정보, 마켓 항목",
          "[v1.0.0-beta.4](https://github.com/Joker-x-dev/DeftHand/releases/tag/v1.0.0-beta.4) — 2026년 12월 29일 사전 출시",
          "[UmengAnalytics.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/core/sdk/src/main/java/com/joker/defthand/core/sdk/analytics/UmengAnalytics.kt) — Umeng 연동 코드",
          "[PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) — 시작 시 초기화 코드"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[PhoneClaw Review](/ko/power-local-llm/phoneclaw-review) — iPhone용 기기 내 에이전트.",
          "[Phone Harness Review](/ko/power-local-llm/phone-harness-review) — 컴퓨터에서 휴대전화 제어.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
