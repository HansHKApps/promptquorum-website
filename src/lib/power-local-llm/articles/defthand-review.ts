// DeftHand Review
// Slug: defthand-review
// Companion to: phoneclaw-review, phone-harness-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/Joker-x-dev/DeftHand (README, release v1.0.0-beta.3, UmengAnalytics.kt, PlatformBootstrapper.kt, MainActivity.kt, manifests), hand.jokerxdev.com (home page, permissions and privacy sections, market section).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    originalSource: 'https://hand.jokerxdev.com',
    nugget: {
      angle: 'analytics in the app',
      fact: 'The source code of DeftHand initialises the Umeng analytics and crash-reporting SDK at app start; neither the README nor the website privacy section mentions it.',
      sourceUrl: 'https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt',
      readDate: '2026-12-25',
    },
    title: 'DeftHand Review: A Local Phone Agent With Umeng Analytics Inside',
    seoTitle: 'DeftHand Review: Android AI Agent With Umeng Analytics',
    intro: 'DeftHand (妙手) is an open-source Android app by the developer Joker-x-dev that lets an AI model operate your phone. This review covers version 1.0.0-beta.3, a pre-release published on 24 December 2026. It rests on the [GitHub repository](https://github.com/Joker-x-dev/DeftHand), its source code and the [official website](https://hand.jokerxdev.com), read on 25 December 2026. PromptQuorum has not installed or tested it.',
    metaDescription: 'DeftHand review: open-source Android AI agent with on-device models. Its code starts Umeng analytics at launch. Permissions, rules and limits.',
    twitterDescription: 'DeftHand review: an open-source Android phone agent with local models, and an analytics SDK its website does not mention.',
    audience: 'Android users who want an AI agent to work their apps and want to know what it can access and report.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DeftHand review',
    targetKeywords: [
      'defthand',
      'defthand review',
      'defthand android',
      'android ai agent local model',
      '妙手 app',
      'phone agent accessibility',
      'defthand privacy',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**DeftHand is a free Android agent that taps, swipes and types for you, with models that can run on the phone itself.** **Its source code also starts the Umeng analytics and crash-reporting SDK when the app launches, which the README and the website\'s privacy section do not mention.**',
    quickAnswerTop: {
      en: {
        question: 'Does DeftHand work offline?',
        answer: 'According to the website, yes for the AI part: with an on-device model, inference happens on the phone without a network. Cloud models, the rule market and the analytics SDK are network features.',
        bullets: [
          'Needs Android 8.0 or later.',
          'Free and open source under GPL-3.0.',
          'Still a beta: the latest build is marked as a pre-release.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'Before You Install',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is DeftHand?',
        anchor: 'what-is-defthand',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features Confirmed by the Sources',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Who Should Use It',
        anchor: 'who-should-use',
      },
      {
        label: 'What We Could Not Verify',
        anchor: 'not-verified',
      },
      {
        label: 'Competitors and Alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Frequently Asked Questions',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'Related Reading',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'DeftHand turns a written goal into steps on your Android screen and can save those steps as rules or recorded macros.',
          },
          {
            type: 'plain-terms',
            text: 'You tell your phone what you want done and the app presses the buttons, after you give it the accessibility permission to see and control the screen.',
          },
        ],
        items: [
          'On-device models are downloaded inside the app or imported; OpenAI-compatible, Anthropic and Gemini providers work with your own key.',
          'The project says chats, tasks, screenshots and run logs stay on the phone by default.',
          'Latest version checked: 1.0.0-beta.3 of 24 December 2026, so no stale-project warning applies.',
          'The release package on GitHub is built for 64-bit ARM phones.',
          'Very young project: the repository was created on 12 December 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not run DeftHand. How well it completes tasks is unverified.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**Analytics.** [PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) calls the Umeng initialisation at app start, and we found no consent check around that call. Umeng is a third-party analytics service; what exactly it sends was not inspected. The app also has its own privacy policy, loaded from the developer\'s server, which we did not read; it may cover this.',
          '**Accessibility means the screen.** With this permission the app can read what is shown and tap, swipe and type. Deeper control is optional through wireless debugging, ADB or root.',
          '**Cloud models receive task context.** The website says screen content may be sent to the provider you choose, depending on the task and the vision setting.',
          '**Third-party app rules.** The website\'s market section shows rules that skip ads and macros for daily sign-ins in other apps. Such automation can breach those apps\' terms and put your account at risk.',
          '**Beta software.** Do not let it act unattended on banking, payment or work accounts.',
        ],
      },
      overview: {
        id: 'what-is-defthand',
        title: 'What Is DeftHand?',
        content: [
          '**DeftHand combines three things: an AI agent, a rule engine and a macro recorder.** Actions the agent performs can be saved as rules or macros, and existing ones can be edited by the AI.',
          'The app being operated appears in a small window while the agent works, and a task can be paused and resumed. A market lets users share rules and macros. The local models run on Google\'s LiteRT-LM runtime.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**You install an APK; the README lists the website, GitHub Releases and Gitee Releases.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Website',
            'How to get it': '[hand.jokerxdev.com](https://hand.jokerxdev.com)',
          },
          {
            Option: 'GitHub Releases',
            'How to get it': '[APK downloads](https://github.com/Joker-x-dev/DeftHand/releases)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub repository](https://github.com/Joker-x-dev/DeftHand)',
          },
          {
            Option: 'Privacy information',
            'How to get it': 'section on the [website](https://hand.jokerxdev.com/#privacy); the app also loads a policy from the developer\'s server (not read)',
          },
        ],
        note: 'Android asks you to allow installs from the browser or file manager you use. No Google Play listing is named in the sources.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**From the README and release notes; none was tested here.**',
        ],
        items: [
          '**Agent mode.** Breaks a goal into steps, calls tools and reads the screen to confirm the result.',
          '**Rules.** Conditions and actions grouped per app, which can run in the background.',
          '**Recording.** Records taps, swipes and text input, then replays them with adjustable speed and repeat count.',
          '**MCP and scheduled tasks.** The release notes and website mention MCP servers as tool sources and scheduled tasks.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The website states that conversations, tasks, screenshots and execution records are saved on the phone and not uploaded on the app\'s own initiative.** Its file tools are said to work only inside the app\'s private workspace.',
          'The same site says the decision to use a cloud model is yours. The source also sets up a QQ sign-in client at start-up.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are declarations and code reading, not a traffic audit. PromptQuorum did not inspect network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Android tinkerers** who want to try a local phone agent on a spare device.',
          '**Users who automate repetitive taps** and will review each rule before enabling it.',
          '**Developers** interested in a GPL-licensed agent, rule engine and recorder in one code base.',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'What We Could Not Verify',
        items: [
          '**Task success.** How reliably a phone-sized model completes real tasks is not documented in numbers.',
          '**Hardware needs** for on-device models; the sources give no minimum RAM.',
          '**What Umeng collects** in this app, and whether it can be turned off.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'Price / license',
          'Key difference',
        ],
        rows: [
          {
            App: '[PhoneClaw](/power-local-llm/phoneclaw-review)',
            Platforms: 'iPhone',
            'Price / license': 'Free (Apache-2.0)',
            'Key difference': 'Better on iOS; runs on-device models with native skills',
          },
          {
            App: '[Phone Harness](/power-local-llm/phone-harness-review)',
            Platforms: 'Mac, Windows, Linux (controls phones)',
            'Price / license': 'Free CLI (MIT) / paid cloud',
            'Key difference': 'A coding agent on your computer drives the phone',
          },
        ],
        note: 'Check each project page before choosing; none was tested side by side.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does it need root?',
            a: 'No. The website lists root as one of several optional ways to grant advanced permissions, next to wireless debugging and ADB.',
          },
          {
            q: 'Is there an English version?',
            a: 'The repository has an English README; the website we read is in Chinese.',
          },
          {
            q: 'Can I delete my data in it?',
            a: 'The website says conversations, screenshots and run records can be deleted.',
          },
          {
            q: 'Does it cost anything?',
            a: 'The app is free; the README offers donations, and cloud model providers bill you separately.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'DeftHand is an ambitious and very new open-source phone agent that can keep the AI on the device. Weigh two things before installing: it asks for control of your screen, and the code starts a third-party analytics SDK that neither the README nor the website mentions. Try it on a spare phone with nothing sensitive on it.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README](https://github.com/Joker-x-dev/DeftHand) — features, installation, licence; read 25 December 2026',
          '[hand.jokerxdev.com](https://hand.jokerxdev.com) — permissions, privacy and market sections',
          '[v1.0.0-beta.3](https://github.com/Joker-x-dev/DeftHand/releases/tag/v1.0.0-beta.3) — pre-release of 24 December 2026',
          '[UmengAnalytics.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/core/sdk/src/main/java/com/joker/defthand/core/sdk/analytics/UmengAnalytics.kt) — Umeng wrapper',
          '[PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) — start-up initialisation',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[PhoneClaw Review](/power-local-llm/phoneclaw-review) — an on-device agent for iPhone.',
          '[Phone Harness Review](/power-local-llm/phone-harness-review) — phone control from your computer.',
          '[Local LLM Software Directory](/directory) — more local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'DeftHand Review: A Local Phone Agent With Umeng Analytics Inside',
      description: 'DeftHand review: open-source Android AI agent with on-device models. Its code starts Umeng analytics at launch. Permissions, rules and limits.',
      url: 'https://www.promptquorum.com/power-local-llm/defthand-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'Android users considering a phone agent with on-device models',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'DeftHand',
        },
        {
          '@type': 'Thing',
          name: 'Android automation',
        },
        {
          '@type': 'Thing',
          name: 'AI phone agent',
        },
        {
          '@type': 'Thing',
          name: 'LiteRT-LM',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/defthand-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.promptquorum.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'DeftHand Review',
          item: 'https://www.promptquorum.com/power-local-llm/defthand-review',
        },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'DeftHand-Rezension: Lokaler Handy-Agent mit Umeng-Analyse',
    seoTitle: 'DeftHand-Rezension: Android-Agent mit Umeng-Analyse',
    intro: 'DeftHand (妙手) ist eine quelloffene Android-App des Entwicklers Joker-x-dev, mit der ein KI-Modell Ihr Telefon bedient. Diese Rezension betrifft Version 1.0.0-beta.3, eine Vorabversion vom 24. Dezember 2026. Sie stützt sich auf das [GitHub-Repository](https://github.com/Joker-x-dev/DeftHand), den Quellcode und die [offizielle Website](https://hand.jokerxdev.com), gelesen am 25. Dezember 2026. PromptQuorum hat die App weder installiert noch getestet.',
    metaDescription: 'DeftHand-Rezension: quelloffener Android-KI-Agent mit Modellen auf dem Gerät. Der Code startet Umeng-Analyse beim Öffnen. Rechte, Regeln, Grenzen.',
    twitterDescription: 'DeftHand-Rezension: quelloffener Android-Agent mit lokalen Modellen und ein Analyse-SDK, das die Website nicht erwähnt.',
    audience: 'Android-Nutzer, die einen KI-Agenten ihre Apps bedienen lassen möchten und wissen wollen, worauf er zugreift und was er meldet.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DeftHand Rezension',
    targetKeywords: [
      'defthand',
      'defthand review',
      'defthand android',
      'android ki agent lokales modell',
      '妙手 app',
      'handy agent bedienungshilfen',
      'defthand datenschutz',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**DeftHand ist ein kostenloser Android-Agent, der für Sie tippt, wischt und schreibt; die Modelle können auf dem Telefon laufen.** **Der Quellcode startet beim Öffnen der App außerdem das Analyse- und Absturz-SDK Umeng, das weder die README noch der Datenschutzabschnitt der Website erwähnt.**',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert DeftHand offline?',
        answer: 'Laut Website ja, was die KI angeht: Mit einem Modell auf dem Gerät läuft die Berechnung ohne Netz. Cloud-Modelle, Regelmarkt und Analyse-SDK sind Netzfunktionen.',
        bullets: [
          'Benötigt Android 8.0 oder neuer.',
          'Kostenlos und quelloffen unter GPL-3.0.',
          'Noch eine Beta: Der neueste Build ist als Vorabversion markiert.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Kurzantwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Vor der Installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist DeftHand?',
        anchor: 'what-is-defthand',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Von den Quellen bestätigte Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen es sich eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht überprüfen konnten',
        anchor: 'not-verified',
      },
      {
        label: 'Wettbewerber und Alternativen',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Häufig gestellte Fragen',
        anchor: 'faq',
      },
      {
        label: 'Fazit',
        anchor: 'verdict',
      },
      {
        label: 'Quellen',
        anchor: 'sources',
      },
      {
        label: 'Weiterführende Artikel',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'DeftHand zerlegt ein beschriebenes Ziel in Schritte auf Ihrem Android-Bildschirm und kann diese als Regeln oder Makros speichern.',
          },
          {
            type: 'plain-terms',
            text: 'Sie sagen, was erledigt werden soll, und die App drückt die Knöpfe, nachdem Sie ihr die Bedienungshilfe zum Sehen und Steuern des Bildschirms erlaubt haben.',
          },
        ],
        items: [
          'Modelle für das Gerät werden in der App geladen oder importiert; OpenAI-kompatible Anbieter, Anthropic und Gemini gehen mit eigenem Schlüssel.',
          'Laut Projekt bleiben Chats, Aufgaben, Screenshots und Protokolle standardmäßig auf dem Telefon.',
          'Geprüfter Stand: 1.0.0-beta.3 vom 24. Dezember 2026, ein Warnhinweis für veraltete Projekte entfällt daher.',
          'Das Paket auf GitHub ist für 64-Bit-ARM-Telefone gebaut.',
          'Sehr junges Projekt: Das Repository wurde am 12. Dezember 2026 angelegt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat DeftHand nicht ausgeführt. Wie gut Aufgaben gelingen, ist nicht geprüft.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Analyse.** [PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) ruft beim App-Start die Umeng-Initialisierung auf; eine Einwilligungsabfrage um diesen Aufruf haben wir nicht gefunden. Umeng ist ein Analysedienst eines Dritten; was genau gesendet wird, wurde nicht untersucht. Die App hat außerdem eine eigene Datenschutzerklärung, die vom Server des Entwicklers geladen wird; wir haben sie nicht gelesen, sie kann dies abdecken.',
          '**Bedienungshilfe heißt Bildschirm.** Mit diesem Recht kann die App Angezeigtes lesen sowie tippen, wischen und schreiben. Tiefere Kontrolle gibt es optional per drahtlosem Debugging, ADB oder Root.',
          '**Cloud-Modelle erhalten Aufgabenkontext.** Laut Website kann Bildschirminhalt an den gewählten Anbieter gehen, je nach Aufgabe und Sehfunktion.',
          '**Regeln für fremde Apps.** Der Marktabschnitt der Website zeigt Regeln zum Überspringen von Werbung und Makros für tägliche Check-ins in anderen Apps. Solche Automatisierung kann gegen deren Bedingungen verstoßen und Ihr Konto gefährden.',
          '**Beta-Software.** Lassen Sie sie nicht unbeaufsichtigt auf Bank-, Bezahl- oder Arbeitskonten handeln.',
        ],
      },
      overview: {
        id: 'what-is-defthand',
        title: 'Was ist DeftHand?',
        content: [
          '**DeftHand vereint drei Dinge: KI-Agent, Regel-Engine und Makrorekorder.** Aktionen des Agenten lassen sich als Regeln oder Makros speichern, und bestehende kann die KI bearbeiten.',
          'Die bediente App erscheint während der Arbeit in einem kleinen Fenster, Aufgaben lassen sich anhalten und fortsetzen. Über einen Markt teilen Nutzer Regeln und Makros. Die lokalen Modelle laufen auf Googles LiteRT-LM.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Installiert wird eine APK; die README nennt Website, GitHub-Releases und Gitee-Releases.**',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'Website',
            Bezug: '[hand.jokerxdev.com](https://hand.jokerxdev.com)',
          },
          {
            Option: 'GitHub-Releases',
            Bezug: '[APK-Downloads](https://github.com/Joker-x-dev/DeftHand/releases)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[GitHub-Repository](https://github.com/Joker-x-dev/DeftHand)',
          },
          {
            Option: 'Datenschutzinfo',
            Bezug: 'Abschnitt auf der [Website](https://hand.jokerxdev.com/#privacy); die App lädt zudem eine Erklärung vom Entwicklerserver (nicht gelesen)',
          },
        ],
        note: 'Android verlangt, Installationen aus Browser oder Dateimanager zu erlauben. Ein Eintrag bei Google Play wird in den Quellen nicht genannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Aus README und Versionshinweisen; nichts wurde hier getestet.**',
        ],
        items: [
          '**Agentenmodus.** Zerlegt ein Ziel in Schritte, ruft Werkzeuge auf und liest den Bildschirm zur Kontrolle.',
          '**Regeln.** Bedingungen und Aktionen je App, auch im Hintergrund ausführbar.',
          '**Aufzeichnung.** Zeichnet Tippen, Wischen und Texteingaben auf und spielt sie mit wählbarem Tempo und Wiederholungen ab.',
          '**MCP und geplante Aufgaben.** Versionshinweise und Website nennen MCP-Server als Werkzeugquellen und zeitgesteuerte Aufgaben.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Website werden Gespräche, Aufgaben, Screenshots und Protokolle auf dem Telefon gespeichert und nicht von sich aus hochgeladen.** Die Dateiwerkzeuge arbeiten demnach nur im privaten Arbeitsbereich der App.',
          'Ob ein Cloud-Modell genutzt wird, entscheiden laut Website Sie. Der Quellcode richtet beim Start außerdem einen QQ-Anmeldeclient ein.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Projekts und eine Codelektüre, keine Verkehrsanalyse. PromptQuorum hat keinen Netzwerkverkehr untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es sich eignet',
        items: [
          '**Android-Bastler**, die einen lokalen Handy-Agenten auf einem Zweitgerät ausprobieren wollen.',
          '**Nutzer mit immer gleichen Tippfolgen**, die jede Regel vor dem Aktivieren prüfen.',
          '**Entwickler**, die Agent, Regel-Engine und Rekorder unter GPL in einer Codebasis interessieren.',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Erfolgsquote.** Zahlen dazu, wie zuverlässig ein kleines Modell echte Aufgaben schafft, gibt es nicht.',
          '**Hardwarebedarf** für Modelle auf dem Gerät; ein Mindest-RAM wird nicht genannt.',
          '**Was Umeng erfasst** und ob es sich abschalten lässt.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[PhoneClaw](/de/power-local-llm/phoneclaw-review)',
            Plattformen: 'iPhone',
            'Preis / Lizenz': 'Kostenlos (Apache-2.0)',
            'Wichtigster Unterschied': 'Besser unter iOS; Modelle auf dem Gerät mit nativen Skills',
          },
          {
            App: '[Phone Harness](/de/power-local-llm/phone-harness-review)',
            Plattformen: 'Mac, Windows, Linux (steuert Handys)',
            'Preis / Lizenz': 'CLI frei (MIT) / Cloud kostet',
            'Wichtigster Unterschied': 'Ein Coding-Agent am Rechner steuert das Telefon',
          },
        ],
        note: 'Prüfen Sie vor der Wahl die jeweilige Projektseite; ein Vergleichstest fand nicht statt.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Braucht es Root?',
            a: 'Nein. Die Website nennt Root als eine von mehreren freiwilligen Möglichkeiten für erweiterte Rechte, neben drahtlosem Debugging und ADB.',
          },
          {
            q: 'Gibt es eine englische Fassung?',
            a: 'Das Repository hat eine englische README; die gelesene Website ist chinesisch.',
          },
          {
            q: 'Kann ich meine Daten darin löschen?',
            a: 'Laut Website lassen sich Gespräche, Screenshots und Protokolle löschen.',
          },
          {
            q: 'Kostet es etwas?',
            a: 'Die App ist kostenlos; die README bittet um Spenden, Cloud-Anbieter rechnen separat ab.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'DeftHand ist ein ehrgeiziger, sehr junger quelloffener Handy-Agent, der die KI auf dem Gerät halten kann. Wägen Sie vorher zweierlei ab: Er verlangt die Kontrolle über Ihren Bildschirm, und der Code startet ein fremdes Analyse-SDK, das weder README noch Website erwähnen. Probieren Sie ihn auf einem Zweithandy ohne sensible Daten.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[README](https://github.com/Joker-x-dev/DeftHand) — Funktionen, Installation, Lizenz; gelesen am 25. Dezember 2026',
          '[hand.jokerxdev.com](https://hand.jokerxdev.com) — Abschnitte zu Rechten, Datenschutz und Markt',
          '[v1.0.0-beta.3](https://github.com/Joker-x-dev/DeftHand/releases/tag/v1.0.0-beta.3) — Vorabversion vom 24. Dezember 2026',
          '[UmengAnalytics.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/core/sdk/src/main/java/com/joker/defthand/core/sdk/analytics/UmengAnalytics.kt) — Umeng-Anbindung',
          '[PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) — Initialisierung beim Start',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[PhoneClaw Review](/de/power-local-llm/phoneclaw-review) — Agent mit Modellen auf dem iPhone.',
          '[Phone Harness Review](/de/power-local-llm/phone-harness-review) — Handysteuerung vom Rechner aus.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — weitere Werkzeuge für lokale KI.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Avis DeftHand : agent mobile local avec l’analytique Umeng',
    seoTitle: 'Avis DeftHand : agent Android avec analytique Umeng',
    intro: 'DeftHand (妙手) est une application Android open source du développeur Joker-x-dev qui laisse un modèle d’IA manipuler votre téléphone. Cet avis porte sur la version 1.0.0-beta.3, une préversion du 24 décembre 2026. Il s’appuie sur le [dépôt GitHub](https://github.com/Joker-x-dev/DeftHand), le code source et le [site officiel](https://hand.jokerxdev.com), lus le 25 décembre 2026. PromptQuorum ne l’a ni installée ni testée.',
    metaDescription: 'Avis DeftHand : agent IA Android open source avec modèles sur l’appareil. Son code lance Umeng à l’ouverture. Autorisations, règles et limites.',
    twitterDescription: 'Avis DeftHand : un agent Android open source à modèles locaux, et un SDK analytique que son site ne mentionne pas.',
    audience: 'Utilisateurs Android qui veulent confier leurs applications à un agent IA et savoir à quoi il accède et ce qu’il remonte.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis DeftHand',
    targetKeywords: [
      'defthand',
      'defthand review',
      'defthand android',
      'agent ia android modèle local',
      '妙手 application',
      'agent téléphone accessibilité',
      'defthand confidentialité',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**DeftHand est un agent Android gratuit qui touche, balaie et saisit à votre place, avec des modèles pouvant tourner sur le téléphone.** **Son code lance aussi au démarrage le SDK d’analyse et de plantage Umeng, que ni le README ni la section confidentialité du site ne mentionnent.**',
    quickAnswerTop: {
      fr: {
        question: 'DeftHand fonctionne-t-il hors ligne ?',
        answer: 'Selon le site, oui pour l’IA : avec un modèle sur l’appareil, le calcul se fait sans réseau. Les modèles cloud, le marché de règles et le SDK d’analyse utilisent le réseau.',
        bullets: [
          'Nécessite Android 8.0 ou plus récent.',
          'Gratuit et open source sous GPL-3.0.',
          'Encore en bêta : la dernière version est marquée comme préversion.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Avant l’installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que DeftHand ?',
        anchor: 'what-is-defthand',
      },
      {
        label: 'Téléchargement et installation',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'À qui il s’adresse',
        anchor: 'who-should-use',
      },
      {
        label: 'Ce que nous n’avons pas pu vérifier',
        anchor: 'not-verified',
      },
      {
        label: 'Concurrents et alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Questions fréquentes',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'À lire aussi',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'DeftHand découpe un objectif écrit en étapes sur votre écran Android et peut les enregistrer en règles ou macros.',
          },
          {
            type: 'plain-terms',
            text: 'Vous dites ce qu’il faut faire et l’application appuie sur les boutons, après que vous lui avez accordé le service d’accessibilité pour voir et contrôler l’écran.',
          },
        ],
        items: [
          'Les modèles locaux se téléchargent dans l’application ou s’importent ; les fournisseurs compatibles OpenAI, Anthropic et Gemini fonctionnent avec votre clé.',
          'Le projet indique que conversations, tâches, captures et journaux restent par défaut sur le téléphone.',
          'Version vérifiée : 1.0.0-beta.3 du 24 décembre 2026, aucun avertissement de projet délaissé.',
          'Le paquet publié sur GitHub vise les téléphones ARM 64 bits.',
          'Projet très récent : le dépôt a été créé le 12 décembre 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a pas exécuté DeftHand. Sa capacité à accomplir les tâches n’est pas vérifiée.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant l’installation',
        items: [
          '**Analytique.** [PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) appelle l’initialisation d’Umeng au démarrage et nous n’avons trouvé aucune demande de consentement autour de cet appel. Umeng est un service d’analyse tiers ; le contenu envoyé n’a pas été examiné. L’application a aussi sa propre politique de confidentialité, chargée depuis le serveur du développeur, que nous n’avons pas lue ; elle peut couvrir ce point.',
          '**Accessibilité signifie écran.** Avec cette autorisation, l’application lit l’affichage, touche, balaie et saisit. Un contrôle plus poussé est facultatif via débogage sans fil, ADB ou root.',
          '**Les modèles cloud reçoivent le contexte.** Selon le site, le contenu de l’écran peut partir chez le fournisseur choisi, selon la tâche et l’option de vision.',
          '**Règles visant d’autres applications.** La section marché du site montre des règles qui sautent les publicités et des macros de pointage quotidien. Cette automatisation peut enfreindre les conditions de ces applications et exposer votre compte.',
          '**Logiciel bêta.** Ne le laissez pas agir sans surveillance sur des comptes bancaires, de paiement ou professionnels.',
        ],
      },
      overview: {
        id: 'what-is-defthand',
        title: 'Qu’est-ce que DeftHand ?',
        content: [
          '**DeftHand réunit un agent IA, un moteur de règles et un enregistreur de macros.** Les actions de l’agent peuvent être enregistrées en règles ou macros, et l’IA peut modifier les existantes.',
          'L’application manipulée s’affiche dans une petite fenêtre et la tâche peut être mise en pause puis reprise. Un marché permet de partager règles et macros. Les modèles locaux tournent sur LiteRT-LM de Google.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Téléchargement et installation',
        content: [
          '**On installe un APK ; le README cite le site, les versions GitHub et Gitee.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Site officiel',
            'Comment l’obtenir': '[hand.jokerxdev.com](https://hand.jokerxdev.com)',
          },
          {
            Option: 'Versions GitHub',
            'Comment l’obtenir': '[téléchargements APK](https://github.com/Joker-x-dev/DeftHand/releases)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[dépôt GitHub](https://github.com/Joker-x-dev/DeftHand)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': 'section du [site](https://hand.jokerxdev.com/#privacy) ; l’application charge aussi une politique depuis le serveur du développeur (non lue)',
          },
        ],
        note: 'Android demande d’autoriser l’installation depuis le navigateur ou le gestionnaire de fichiers. Aucune fiche Google Play n’est citée dans les sources.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**D’après le README et les notes de version ; rien n’a été testé ici.**',
        ],
        items: [
          '**Mode agent.** Découpe l’objectif, appelle des outils et lit l’écran pour vérifier.',
          '**Règles.** Conditions et actions classées par application, exécutables en arrière-plan.',
          '**Enregistrement.** Capture touches, balayages et saisies puis les rejoue avec vitesse et répétitions réglables.',
          '**MCP et tâches planifiées.** Les notes et le site citent des serveurs MCP comme sources d’outils et des tâches programmées.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Le site indique que conversations, tâches, captures et journaux sont enregistrés sur le téléphone et ne sont pas envoyés spontanément.** Les outils de fichiers seraient limités à l’espace privé de l’application.',
          'Le recours à un modèle cloud reste, selon le site, votre choix. Le code prépare aussi un client de connexion QQ au démarrage.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Il s’agit de déclarations et d’une lecture du code, pas d’un audit du trafic. PromptQuorum n’a pas inspecté le réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les bidouilleurs Android** qui veulent essayer un agent local sur un appareil secondaire.',
          '**Les utilisateurs qui répètent les mêmes gestes** et vérifient chaque règle avant de l’activer.',
          '**Les développeurs** intéressés par un agent, un moteur de règles et un enregistreur sous GPL.',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Taux de réussite.** Aucun chiffre sur la fiabilité d’un petit modèle face à de vraies tâches.',
          '**Matériel requis** pour les modèles sur l’appareil ; aucune RAM minimale indiquée.',
          '**Ce qu’Umeng collecte** et s’il peut être désactivé.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: '[PhoneClaw](/fr/power-local-llm/phoneclaw-review)',
            Plateformes: 'iPhone',
            'Prix / licence': 'Gratuit (Apache-2.0)',
            'Différence principale': 'Mieux sur iOS ; modèles sur l’appareil et fonctions natives',
          },
          {
            Application: '[Phone Harness](/fr/power-local-llm/phone-harness-review)',
            Plateformes: 'Mac, Windows, Linux (pilote des téléphones)',
            'Prix / licence': 'CLI libre (MIT) / cloud payant',
            'Différence principale': 'Un agent de code sur l’ordinateur pilote le téléphone',
          },
        ],
        note: 'Consultez chaque page de projet avant de choisir ; aucun test comparatif n’a été mené.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Le root est-il nécessaire ?',
            a: 'Non. Le site cite le root parmi plusieurs moyens facultatifs d’accorder des droits avancés, avec le débogage sans fil et ADB.',
          },
          {
            q: 'Existe-t-il une version anglaise ?',
            a: 'Le dépôt a un README en anglais ; le site lu est en chinois.',
          },
          {
            q: 'Peut-on supprimer ses données ?',
            a: 'Le site indique que conversations, captures et journaux sont supprimables.',
          },
          {
            q: 'Est-ce payant ?',
            a: 'L’application est gratuite ; le README propose des dons et les fournisseurs cloud facturent à part.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'DeftHand est un agent mobile open source ambitieux et très récent, capable de garder l’IA sur l’appareil. Pesez deux points avant de l’installer : il demande le contrôle de l’écran et son code lance un SDK d’analyse tiers que ni le README ni le site ne mentionnent. Essayez-le sur un téléphone secondaire sans données sensibles.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README](https://github.com/Joker-x-dev/DeftHand) — fonctions, installation, licence ; lu le 25 décembre 2026',
          '[hand.jokerxdev.com](https://hand.jokerxdev.com) — sections autorisations, confidentialité et marché',
          '[v1.0.0-beta.3](https://github.com/Joker-x-dev/DeftHand/releases/tag/v1.0.0-beta.3) — préversion du 24 décembre 2026',
          '[UmengAnalytics.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/core/sdk/src/main/java/com/joker/defthand/core/sdk/analytics/UmengAnalytics.kt) — intégration d’Umeng',
          '[PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) — initialisation au démarrage',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[PhoneClaw Review](/fr/power-local-llm/phoneclaw-review) — agent à modèles locaux pour iPhone.',
          '[Phone Harness Review](/fr/power-local-llm/phone-harness-review) — contrôle du téléphone depuis l’ordinateur.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — d’autres outils d’IA locale.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Reseña de DeftHand: agente móvil local con analítica Umeng',
    seoTitle: 'Reseña DeftHand: agente Android con analítica Umeng',
    intro: 'DeftHand (妙手) es una aplicación Android de código abierto del desarrollador Joker-x-dev que deja que un modelo de IA maneje tu teléfono. Esta reseña se refiere a la versión 1.0.0-beta.3, una versión preliminar del 24 de diciembre de 2026. Se basa en el [repositorio de GitHub](https://github.com/Joker-x-dev/DeftHand), el código fuente y el [sitio oficial](https://hand.jokerxdev.com), leídos el 25 de diciembre de 2026. PromptQuorum no la ha instalado ni probado.',
    metaDescription: 'Reseña de DeftHand: agente de IA para Android, abierto y con modelos en el móvil. Su código inicia Umeng al abrir. Permisos, reglas y límites.',
    twitterDescription: 'Reseña de DeftHand: un agente Android abierto con modelos locales y un SDK de analítica que su web no menciona.',
    audience: 'Usuarios de Android que quieren que un agente de IA maneje sus apps y saber a qué accede y qué envía.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña DeftHand',
    targetKeywords: [
      'defthand',
      'defthand review',
      'defthand android',
      'agente ia android modelo local',
      '妙手 app',
      'agente móvil accesibilidad',
      'defthand privacidad',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**DeftHand es un agente gratuito para Android que toca, desliza y escribe por ti, con modelos que pueden ejecutarse en el propio teléfono.** **Su código además inicia al abrir la app el SDK de analítica y fallos Umeng, que ni el README ni el apartado de privacidad de la web mencionan.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona DeftHand sin conexión?',
        answer: 'Según la web, sí en lo que toca a la IA: con un modelo en el dispositivo, la inferencia ocurre sin red. Los modelos en la nube, el mercado de reglas y el SDK de analítica usan la red.',
        bullets: [
          'Requiere Android 8.0 o posterior.',
          'Gratuito y de código abierto bajo GPL-3.0.',
          'Sigue en beta: la última compilación está marcada como preliminar.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Antes de instalar',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es DeftHand?',
        anchor: 'what-is-defthand',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones confirmadas por las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Para quién es',
        anchor: 'who-should-use',
      },
      {
        label: 'Lo que no pudimos verificar',
        anchor: 'not-verified',
      },
      {
        label: 'Competidores y alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: 'faq',
      },
      {
        label: 'Veredicto',
        anchor: 'verdict',
      },
      {
        label: 'Fuentes',
        anchor: 'sources',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'DeftHand convierte un objetivo escrito en pasos sobre tu pantalla Android y puede guardarlos como reglas o macros.',
          },
          {
            type: 'plain-terms',
            text: 'Dices qué quieres hacer y la app pulsa los botones, una vez que le das el permiso de accesibilidad para ver y controlar la pantalla.',
          },
        ],
        items: [
          'Los modelos locales se descargan en la app o se importan; los proveedores compatibles con OpenAI, Anthropic y Gemini funcionan con tu clave.',
          'El proyecto dice que chats, tareas, capturas y registros se quedan en el teléfono por defecto.',
          'Versión revisada: 1.0.0-beta.3 del 24 de diciembre de 2026, sin aviso de proyecto abandonado.',
          'El paquete publicado en GitHub es para teléfonos ARM de 64 bits.',
          'Proyecto muy nuevo: el repositorio se creó el 12 de diciembre de 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha ejecutado DeftHand. No está comprobado lo bien que completa tareas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Analítica.** [PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) llama a la inicialización de Umeng al arrancar y no encontramos ninguna petición de consentimiento en torno a esa llamada. Umeng es un servicio de analítica de terceros; no se examinó qué envía. La app tiene además su propia política de privacidad, que carga desde el servidor del desarrollador y que no hemos leído; puede cubrir este punto.',
          '**Accesibilidad significa pantalla.** Con este permiso la app lee lo que se muestra, toca, desliza y escribe. El control más profundo es opcional mediante depuración inalámbrica, ADB o root.',
          '**Los modelos en la nube reciben contexto.** Según la web, el contenido de la pantalla puede enviarse al proveedor elegido, según la tarea y la opción de visión.',
          '**Reglas sobre otras apps.** El apartado del mercado muestra reglas que saltan anuncios y macros de registro diario. Esa automatización puede incumplir las condiciones de esas apps y poner en riesgo tu cuenta.',
          '**Software en beta.** No dejes que actúe sin supervisión en cuentas bancarias, de pago o de trabajo.',
        ],
      },
      overview: {
        id: 'what-is-defthand',
        title: '¿Qué es DeftHand?',
        content: [
          '**DeftHand une tres cosas: agente de IA, motor de reglas y grabador de macros.** Las acciones del agente se guardan como reglas o macros, y la IA puede editar las existentes.',
          'La app manejada aparece en una ventana pequeña y la tarea se puede pausar y reanudar. Un mercado permite compartir reglas y macros. Los modelos locales usan LiteRT-LM de Google.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Se instala un APK; el README cita la web, GitHub Releases y Gitee Releases.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[hand.jokerxdev.com](https://hand.jokerxdev.com)',
          },
          {
            'Opción': 'GitHub Releases',
            'Cómo obtenerlo': '[descargas APK](https://github.com/Joker-x-dev/DeftHand/releases)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[repositorio en GitHub](https://github.com/Joker-x-dev/DeftHand)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': 'apartado de la [web](https://hand.jokerxdev.com/#privacy); la app carga además una política desde el servidor del desarrollador (no leída)',
          },
        ],
        note: 'Android pide permitir la instalación desde el navegador o gestor de archivos. Las fuentes no citan ficha en Google Play.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Según el README y las notas de versión; nada se ha probado aquí.**',
        ],
        items: [
          '**Modo agente.** Divide el objetivo en pasos, llama a herramientas y lee la pantalla para confirmar.',
          '**Reglas.** Condiciones y acciones por app, que pueden ejecutarse en segundo plano.',
          '**Grabación.** Registra toques, deslizamientos y texto y los repite con velocidad y repeticiones ajustables.',
          '**MCP y tareas programadas.** Las notas y la web mencionan servidores MCP como fuente de herramientas y tareas programadas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La web afirma que conversaciones, tareas, capturas y registros se guardan en el teléfono y no se suben por iniciativa propia.** Las herramientas de archivos trabajarían solo en el espacio privado de la app.',
          'Usar un modelo en la nube es, según la web, decisión tuya. El código prepara además al arrancar un cliente de inicio de sesión de QQ.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones y lectura de código, no una auditoría de tráfico. PromptQuorum no inspeccionó la red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Aficionados a Android** que quieran probar un agente local en un móvil secundario.',
          '**Usuarios que repiten los mismos toques** y revisan cada regla antes de activarla.',
          '**Desarrolladores** interesados en agente, motor de reglas y grabador bajo GPL.',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Tasa de acierto.** No hay cifras de la fiabilidad de un modelo pequeño con tareas reales.',
          '**Hardware necesario** para los modelos locales; no se indica RAM mínima.',
          '**Qué recopila Umeng** y si puede desactivarse.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Aplicación',
          'Plataformas',
          'Precio / licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            'Aplicación': '[PhoneClaw](/es/power-local-llm/phoneclaw-review)',
            Plataformas: 'iPhone',
            'Precio / licencia': 'Gratis (Apache-2.0)',
            'Diferencia principal': 'Mejor en iOS; modelos locales con funciones nativas',
          },
          {
            'Aplicación': '[Phone Harness](/es/power-local-llm/phone-harness-review)',
            Plataformas: 'Mac, Windows, Linux (controla móviles)',
            'Precio / licencia': 'CLI libre (MIT) / nube de pago',
            'Diferencia principal': 'Un agente de código en el ordenador maneja el móvil',
          },
        ],
        note: 'Consulta la página de cada proyecto antes de elegir; no se hizo prueba comparativa.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Necesita root?',
            a: 'No. La web cita el root como una de varias vías opcionales para permisos avanzados, junto a la depuración inalámbrica y ADB.',
          },
          {
            q: '¿Hay versión en inglés?',
            a: 'El repositorio tiene README en inglés; la web leída está en chino.',
          },
          {
            q: '¿Puedo borrar mis datos?',
            a: 'La web dice que conversaciones, capturas y registros se pueden borrar.',
          },
          {
            q: '¿Cuesta algo?',
            a: 'La app es gratuita; el README pide donaciones y los proveedores en la nube cobran aparte.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'DeftHand es un agente móvil de código abierto, ambicioso y muy nuevo, capaz de mantener la IA en el dispositivo. Antes de instalarlo valora dos cosas: pide controlar la pantalla y su código inicia una analítica de terceros que ni el README ni la web mencionan. Pruébalo en un móvil secundario sin datos sensibles.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[README](https://github.com/Joker-x-dev/DeftHand) — funciones, instalación, licencia; leído el 25 de diciembre de 2026',
          '[hand.jokerxdev.com](https://hand.jokerxdev.com) — apartados de permisos, privacidad y mercado',
          '[v1.0.0-beta.3](https://github.com/Joker-x-dev/DeftHand/releases/tag/v1.0.0-beta.3) — versión preliminar del 24 de diciembre de 2026',
          '[UmengAnalytics.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/core/sdk/src/main/java/com/joker/defthand/core/sdk/analytics/UmengAnalytics.kt) — integración de Umeng',
          '[PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) — inicialización al arrancar',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[PhoneClaw Review](/es/power-local-llm/phoneclaw-review) — agente con modelos locales para iPhone.',
          '[Phone Harness Review](/es/power-local-llm/phone-harness-review) — control del móvil desde el ordenador.',
          '[Directorio de software LLM local](/es/directory) — más herramientas de IA local.',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Análise do DeftHand: agente local no celular com Umeng',
    seoTitle: 'Análise do DeftHand: agente Android com Umeng dentro',
    intro: 'O DeftHand (妙手) é um aplicativo Android de código aberto do desenvolvedor Joker-x-dev que deixa um modelo de IA operar o seu celular. Esta análise trata da versão 1.0.0-beta.3, uma pré-versão de 24 de dezembro de 2026. Baseia-se no [repositório no GitHub](https://github.com/Joker-x-dev/DeftHand), no código-fonte e no [site oficial](https://hand.jokerxdev.com), lidos em 25 de dezembro de 2026. A PromptQuorum não o instalou nem testou.',
    metaDescription: 'Análise do DeftHand: agente de IA para Android, aberto e com modelos no aparelho. O código inicia o Umeng ao abrir. Permissões, regras, limites.',
    twitterDescription: 'Análise do DeftHand: um agente Android aberto com modelos locais e um SDK de análise que o site não menciona.',
    audience: 'Usuários de Android que querem um agente de IA operando seus apps e saber o que ele acessa e envia.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise DeftHand',
    targetKeywords: [
      'defthand',
      'defthand review',
      'defthand android',
      'agente ia android modelo local',
      '妙手 app',
      'agente de celular acessibilidade',
      'defthand privacidade',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**O DeftHand é um agente gratuito para Android que toca, desliza e digita por você, com modelos que podem rodar no próprio celular.** **O código também inicia, na abertura do app, o SDK de análise e falhas Umeng, que nem o README nem a seção de privacidade do site mencionam.**',
    quickAnswerTop: {
      pt: {
        question: 'O DeftHand funciona offline?',
        answer: 'Segundo o site, sim quanto à IA: com um modelo no aparelho, a inferência acontece sem rede. Modelos na nuvem, o mercado de regras e o SDK de análise usam a rede.',
        bullets: [
          'Exige Android 8.0 ou superior.',
          'Gratuito e de código aberto sob GPL-3.0.',
          'Ainda em beta: a versão mais recente é marcada como pré-lançamento.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Antes de instalar',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o DeftHand?',
        anchor: 'what-is-defthand',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos confirmados pelas fontes',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem é',
        anchor: 'who-should-use',
      },
      {
        label: 'O que não conseguimos verificar',
        anchor: 'not-verified',
      },
      {
        label: 'Concorrentes e alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Perguntas frequentes',
        anchor: 'faq',
      },
      {
        label: 'Veredito',
        anchor: 'verdict',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
      {
        label: 'Leitura relacionada',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O DeftHand transforma um objetivo escrito em passos na tela do Android e pode salvá-los como regras ou macros.',
          },
          {
            type: 'plain-terms',
            text: 'Você diz o que quer e o app aperta os botões, depois que você concede a permissão de acessibilidade para ver e controlar a tela.',
          },
        ],
        items: [
          'Modelos locais são baixados no app ou importados; provedores compatíveis com OpenAI, Anthropic e Gemini funcionam com a sua chave.',
          'O projeto diz que conversas, tarefas, capturas e registros ficam no celular por padrão.',
          'Versão conferida: 1.0.0-beta.3 de 24 de dezembro de 2026, sem aviso de projeto parado.',
          'O pacote publicado no GitHub é para celulares ARM de 64 bits.',
          'Projeto muito novo: o repositório foi criado em 12 de dezembro de 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não executou o DeftHand. Não foi verificado quão bem ele conclui tarefas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Análise de uso.** O [PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) chama a inicialização do Umeng na abertura, e não encontramos pedido de consentimento em torno dessa chamada. O Umeng é um serviço de análise de terceiros; não examinamos o que ele envia. O app também tem política de privacidade própria, carregada do servidor do desenvolvedor, que não lemos; ela pode tratar disso.',
          '**Acessibilidade significa tela.** Com essa permissão o app lê o que aparece, toca, desliza e digita. Controle mais profundo é opcional via depuração sem fio, ADB ou root.',
          '**Modelos na nuvem recebem contexto.** Segundo o site, o conteúdo da tela pode ir ao provedor escolhido, conforme a tarefa e a opção de visão.',
          '**Regras sobre outros apps.** A seção do mercado mostra regras que pulam anúncios e macros de check-in diário. Essa automação pode violar os termos desses apps e pôr sua conta em risco.',
          '**Software em beta.** Não o deixe agir sem supervisão em contas bancárias, de pagamento ou de trabalho.',
        ],
      },
      overview: {
        id: 'what-is-defthand',
        title: 'O que é o DeftHand?',
        content: [
          '**O DeftHand junta três coisas: agente de IA, motor de regras e gravador de macros.** Ações do agente podem virar regras ou macros, e a IA pode editar as existentes.',
          'O app operado aparece em uma janela pequena e a tarefa pode ser pausada e retomada. Um mercado permite compartilhar regras e macros. Os modelos locais rodam no LiteRT-LM do Google.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Instala-se um APK; o README cita o site, o GitHub Releases e o Gitee Releases.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Site',
            'Como obter': '[hand.jokerxdev.com](https://hand.jokerxdev.com)',
          },
          {
            'Opção': 'GitHub Releases',
            'Como obter': '[downloads APK](https://github.com/Joker-x-dev/DeftHand/releases)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[repositório no GitHub](https://github.com/Joker-x-dev/DeftHand)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': 'seção do [site](https://hand.jokerxdev.com/#privacy); o app também carrega uma política do servidor do desenvolvedor (não lida)',
          },
        ],
        note: 'O Android pede para permitir a instalação a partir do navegador ou gerenciador de arquivos. As fontes não citam página no Google Play.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Conforme o README e as notas de versão; nada foi testado aqui.**',
        ],
        items: [
          '**Modo agente.** Divide o objetivo em passos, chama ferramentas e lê a tela para confirmar.',
          '**Regras.** Condições e ações por app, que podem rodar em segundo plano.',
          '**Gravação.** Registra toques, deslizes e texto e os repete com velocidade e repetições ajustáveis.',
          '**MCP e tarefas agendadas.** As notas e o site citam servidores MCP como fonte de ferramentas e tarefas programadas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**O site afirma que conversas, tarefas, capturas e registros são salvos no celular e não são enviados por conta própria.** As ferramentas de arquivo atuariam só no espaço privado do app.',
          'Usar um modelo na nuvem é, segundo o site, decisão sua. O código também prepara um cliente de login QQ na abertura.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações e leitura de código, não auditoria de tráfego. A PromptQuorum não inspecionou a rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Entusiastas de Android** que queiram testar um agente local num aparelho reserva.',
          '**Quem repete os mesmos toques** e revisa cada regra antes de ativar.',
          '**Desenvolvedores** interessados em agente, motor de regras e gravador sob GPL.',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'O que não conseguimos verificar',
        items: [
          '**Taxa de sucesso.** Não há números sobre a confiabilidade de um modelo pequeno em tarefas reais.',
          '**Hardware necessário** para os modelos locais; não se informa RAM mínima.',
          '**O que o Umeng coleta** e se pode ser desligado.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Aplicativo',
          'Plataformas',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            Aplicativo: '[PhoneClaw](/pt/power-local-llm/phoneclaw-review)',
            Plataformas: 'iPhone',
            'Preço / licença': 'Gratuito (Apache-2.0)',
            'Principal diferença': 'Melhor no iOS; modelos locais com funções nativas',
          },
          {
            Aplicativo: '[Phone Harness](/pt/power-local-llm/phone-harness-review)',
            Plataformas: 'Mac, Windows, Linux (controla celulares)',
            'Preço / licença': 'CLI livre (MIT) / nuvem paga',
            'Principal diferença': 'Um agente de código no computador opera o celular',
          },
        ],
        note: 'Consulte a página de cada projeto antes de escolher; não houve teste comparativo.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Precisa de root?',
            a: 'Não. O site cita o root como uma de várias formas opcionais de dar permissões avançadas, além da depuração sem fio e do ADB.',
          },
          {
            q: 'Há versão em inglês?',
            a: 'O repositório tem README em inglês; o site lido está em chinês.',
          },
          {
            q: 'Posso apagar meus dados?',
            a: 'O site diz que conversas, capturas e registros podem ser apagados.',
          },
          {
            q: 'Tem custo?',
            a: 'O app é gratuito; o README pede doações e os provedores de nuvem cobram à parte.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O DeftHand é um agente de celular de código aberto, ambicioso e muito novo, capaz de manter a IA no aparelho. Antes de instalar, pese duas coisas: ele pede o controle da tela e o código inicia uma análise de terceiros que nem o README nem o site mencionam. Teste em um celular reserva sem dados sensíveis.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[README](https://github.com/Joker-x-dev/DeftHand) — recursos, instalação, licença; lido em 25 de dezembro de 2026',
          '[hand.jokerxdev.com](https://hand.jokerxdev.com) — seções de permissões, privacidade e mercado',
          '[v1.0.0-beta.3](https://github.com/Joker-x-dev/DeftHand/releases/tag/v1.0.0-beta.3) — pré-versão de 24 de dezembro de 2026',
          '[UmengAnalytics.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/core/sdk/src/main/java/com/joker/defthand/core/sdk/analytics/UmengAnalytics.kt) — integração do Umeng',
          '[PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) — inicialização na abertura',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[PhoneClaw Review](/pt/power-local-llm/phoneclaw-review) — agente com modelos locais para iPhone.',
          '[Phone Harness Review](/pt/power-local-llm/phone-harness-review) — controle do celular pelo computador.',
          '[Diretório de software LLM local](/pt/directory) — mais ferramentas de IA local.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'DeftHandレビュー：端末AIのスマホ操作エージェントにUmeng',
    seoTitle: 'DeftHandレビュー：Android操作AIとUmeng解析',
    intro: 'DeftHand（妙手）は、AIモデルにスマートフォンを操作させる、開発者Joker-x-dev氏のオープンソースAndroidアプリです。本レビューは2026年12月24日公開のプレリリース版1.0.0-beta.3が対象です。[GitHubリポジトリ](https://github.com/Joker-x-dev/DeftHand)、ソースコード、[公式サイト](https://hand.jokerxdev.com)を2026年12月25日に確認してまとめました。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'DeftHandレビュー。端末内モデルで動くオープンソースのAndroid操作AI。コードは起動時にUmeng解析を開始します。権限、ルール、制限を整理。',
    twitterDescription: 'DeftHandレビュー。端末内モデル対応のAndroid操作エージェントと、サイトに記載のない解析SDK。',
    audience: 'AIエージェントにアプリ操作を任せたく、何にアクセスし何を送るかを知りたいAndroid利用者。',
    readTime: '読了目安5分',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DeftHand レビュー',
    targetKeywords: [
      'defthand',
      'defthand review',
      'defthand android',
      'Android AIエージェント ローカルモデル',
      '妙手 アプリ',
      'ユーザー補助 自動操作',
      'defthand プライバシー',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**DeftHandは、あなたの代わりにタップやスワイプ、文字入力を行う無料のAndroidエージェントで、モデルは端末上でも動かせます。** **ソースコードは起動時に解析・クラッシュ報告SDKのUmengも開始しますが、READMEにもサイトのプライバシー欄にも記載がありません。**',
    quickAnswerTop: {
      ja: {
        question: 'DeftHandはオフラインで使えますか？',
        answer: '公式サイトによれば、AIの部分は可能です。端末内モデルなら通信なしで推論します。クラウドモデル、ルール市場、解析SDKは通信を伴います。',
        bullets: [
          'Android 8.0以降が必要です。',
          'GPL-3.0の無料オープンソースです。',
          'まだベータ版で、最新版はプレリリース扱いです。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'すぐわかる回答',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前に確認すること',
        anchor: 'before-you-install',
      },
      {
        label: 'DeftHandとは',
        anchor: 'what-is-defthand',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '情報源で確認できた機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '確認できなかったこと',
        anchor: 'not-verified',
      },
      {
        label: '競合と代替ツール',
        anchor: 'vs-alternatives',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: '総合評価',
        anchor: 'verdict',
      },
      {
        label: '出典',
        anchor: 'sources',
      },
      {
        label: '関連記事',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'DeftHandは文章で指示した目標を画面操作の手順に分け、ルールやマクロとして保存できます。',
          },
          {
            type: 'plain-terms',
            text: 'やりたいことを伝えると、画面を見て操作する権限（ユーザー補助）を与えたアプリがボタンを押してくれます。',
          },
        ],
        items: [
          '端末内モデルはアプリ内で取得するか読み込みます。OpenAI互換、Anthropic、Geminiは自分のAPIキーで利用できます。',
          '会話、タスク、スクリーンショット、実行記録は標準で端末に残るとしています。',
          '確認した版は2026年12月24日の1.0.0-beta.3で、更新停滞の警告は該当しません。',
          'GitHubの配布パッケージは64ビットARM端末向けです。',
          'リポジトリ作成は2026年12月12日で、非常に新しいプロジェクトです。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはDeftHandを実行していません。タスクをどこまでこなせるかは未確認です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前に確認すること',
        items: [
          '**解析SDK。** [PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt)は起動時にUmengの初期化を呼び出し、その前後に同意確認は見当たりませんでした。Umengは第三者の解析サービスで、送信内容は調べていません。アプリには開発者のサーバーから読み込む独自のプライバシーポリシーもあります。当サイトは未確認で、そこに記載がある可能性があります。',
          '**ユーザー補助は画面そのものです。** この権限でアプリは表示内容を読み、タップ、スワイプ、入力ができます。より深い操作はワイヤレスデバッグ、ADB、rootで任意に許可します。',
          '**クラウドモデルには文脈が渡ります。** サイトによれば、タスクや画像認識の設定次第で画面内容が選んだ事業者に送られます。',
          '**他社アプリ向けのルール。** サイトの市場欄には広告を飛ばすルールや毎日の受け取りを自動化するマクロが載っています。こうした自動操作は相手アプリの規約に反し、アカウントに影響する恐れがあります。',
          '**ベータ版です。** 銀行、決済、仕事用のアカウントを無人で操作させないでください。',
        ],
      },
      overview: {
        id: 'what-is-defthand',
        title: 'DeftHandとは',
        content: [
          '**DeftHandはAIエージェント、ルールエンジン、マクロ記録の3つをまとめたアプリです。** エージェントの操作はルールやマクロに保存でき、既存のものはAIが編集できます。',
          '操作中のアプリは小さな窓に表示され、タスクは一時停止と再開ができます。市場でルールやマクロを共有できます。端末内モデルはGoogleのLiteRT-LMで動きます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**APKを導入します。READMEは公式サイト、GitHub Releases、Gitee Releasesを挙げています。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '入手方法': '[hand.jokerxdev.com](https://hand.jokerxdev.com)',
          },
          {
            '項目': 'GitHub Releases',
            '入手方法': '[APKのダウンロード](https://github.com/Joker-x-dev/DeftHand/releases)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[GitHubリポジトリ](https://github.com/Joker-x-dev/DeftHand)',
          },
          {
            '項目': 'プライバシー',
            '入手方法': '[公式サイト](https://hand.jokerxdev.com/#privacy)の該当欄。アプリは開発者サーバーからも方針を読み込む（未確認）',
          },
        ],
        note: 'Androidではブラウザやファイル管理アプリからのインストール許可が必要です。Google Playの掲載は情報源にありません。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**READMEとリリースノートの内容で、ここでは検証していません。**',
        ],
        items: [
          '**エージェントモード。** 目標を手順に分け、ツールを呼び出し、画面を読んで結果を確かめます。',
          '**ルール。** アプリごとの条件と動作で、バックグラウンド実行も可能です。',
          '**記録と再生。** タップ、スワイプ、入力を記録し、速度や回数を変えて再生します。',
          '**MCPと定期タスク。** リリースノートとサイトはMCPサーバー連携と予約実行に触れています。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**公式サイトは、会話、タスク、スクリーンショット、実行記録を端末に保存し、自動では送信しないとしています。** ファイル操作はアプリ専用の作業領域内に限るとのことです。',
          'クラウドモデルを使うかは利用者次第と説明されています。コードは起動時にQQログイン用クライアントも準備します。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これは開発者の説明とコードの読解で、通信の監査ではありません。PromptQuorumは通信を調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**予備の端末でローカル操作エージェントを試したいAndroid愛好者。**',
          '**同じ操作を繰り返す人**で、ルールを有効化前に確認できる人。',
          '**GPLのエージェント、ルールエンジン、記録機能に関心がある開発者。**',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: '確認できなかったこと',
        items: [
          '**成功率。** 小型モデルが実際の作業をどれだけ確実にこなすかの数値はありません。',
          '**端末内モデルの必要性能。** 最低RAMの記載はありません。',
          '**Umengが収集する内容**と、無効化できるかどうか。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[PhoneClaw](/ja/power-local-llm/phoneclaw-review)',
            '対応環境': 'iPhone',
            '価格／ライセンス': '無料（Apache-2.0）',
            '主な違い': 'iOS向き。端末内モデルと標準機能の操作',
          },
          {
            'アプリ': '[Phone Harness](/ja/power-local-llm/phone-harness-review)',
            '対応環境': 'Mac、Windows、Linux（スマホを操作）',
            '価格／ライセンス': 'CLI無料（MIT）／クラウド有料',
            '主な違い': 'PC上のコーディングエージェントが端末を操作',
          },
        ],
        note: '選ぶ前に各公式ページを確認してください。比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'rootは必要ですか？',
            a: '不要です。サイトはrootを、ワイヤレスデバッグやADBと並ぶ任意の権限付与方法の一つとしています。',
          },
          {
            q: '英語版はありますか？',
            a: 'リポジトリに英語のREADMEがあります。確認したサイトは中国語です。',
          },
          {
            q: 'データは削除できますか？',
            a: 'サイトは会話、画像、実行記録を削除できるとしています。',
          },
          {
            q: '費用はかかりますか？',
            a: 'アプリは無料です。READMEは寄付を受け付けており、クラウドの利用料は各社に支払います。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総合評価',
        content: 'DeftHandはAIを端末内にとどめることもできる、意欲的でごく新しいオープンソースの操作エージェントです。導入前に2点を考えてください。画面の操作権限を求めること、そしてREADMEにもサイトにも記載のない第三者の解析SDKをコードが起動することです。重要な情報のない予備端末で試すのが無難です。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[README](https://github.com/Joker-x-dev/DeftHand) — 機能、導入、ライセンス。2026年12月25日確認',
          '[hand.jokerxdev.com](https://hand.jokerxdev.com) — 権限、プライバシー、市場の各欄',
          '[v1.0.0-beta.3](https://github.com/Joker-x-dev/DeftHand/releases/tag/v1.0.0-beta.3) — 2026年12月24日のプレリリース',
          '[UmengAnalytics.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/core/sdk/src/main/java/com/joker/defthand/core/sdk/analytics/UmengAnalytics.kt) — Umengの組み込み',
          '[PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) — 起動時の初期化',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[PhoneClaw Review](/ja/power-local-llm/phoneclaw-review) — iPhoneの端末内エージェント。',
          '[Phone Harness Review](/ja/power-local-llm/phone-harness-review) — パソコンからのスマホ操作。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ほかのローカルAIツール。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'DeftHand评测：端侧手机智能体，内置友盟统计',
    seoTitle: 'DeftHand评测：安卓手机智能体内置友盟统计',
    intro: 'DeftHand（妙手）是开发者 Joker-x-dev 的开源安卓应用，让 AI 模型替你操作手机。本文针对 2026年12月24日发布的预发布版 1.0.0-beta.3，依据 [GitHub 仓库](https://github.com/Joker-x-dev/DeftHand)、源代码和[官方网站](https://hand.jokerxdev.com)写成，阅读日期为 2026年12月25日。PromptQuorum 没有安装或测试过它。',
    metaDescription: 'DeftHand评测：支持端侧模型的开源安卓AI手机智能体。源代码显示应用启动时会初始化友盟统计与崩溃上报SDK。本文梳理权限、规则市场、使用限制与风险。',
    twitterDescription: 'DeftHand评测：支持本地模型的开源安卓智能体，以及官网未提及的统计SDK。',
    audience: '想让 AI 智能体代为操作应用、并想知道它能访问和上报什么的安卓用户。',
    readTime: '阅读时间约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DeftHand 评测',
    targetKeywords: [
      'defthand',
      'defthand review',
      'defthand 安卓',
      '安卓 AI 智能体 本地模型',
      '妙手 应用',
      '无障碍 手机自动化',
      'defthand 隐私',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**DeftHand 是一款免费的安卓智能体，替你点击、滑动和输入，模型可以直接在手机上运行。** **其源代码还会在应用启动时初始化友盟统计与崩溃上报 SDK，而 README 和官网隐私部分都没有提及。**',
    quickAnswerTop: {
      zh: {
        question: 'DeftHand 能离线使用吗？',
        answer: '官网称 AI 部分可以：使用端侧模型时推理在手机上完成，无需联网。云端模型、规则市场和统计 SDK 需要网络。',
        bullets: [
          '需要 Android 8.0 或更高版本。',
          '以 GPL-3.0 开源，免费。',
          '仍是测试版：最新构建标记为预发布。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '安装前须知',
        anchor: 'before-you-install',
      },
      {
        label: 'DeftHand是什么',
        anchor: 'what-is-defthand',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '来源中确认的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合哪些人',
        anchor: 'who-should-use',
      },
      {
        label: '我们未能核实的内容',
        anchor: 'not-verified',
      },
      {
        label: '同类工具与替代方案',
        anchor: 'vs-alternatives',
      },
      {
        label: '常见问题',
        anchor: 'faq',
      },
      {
        label: '结论',
        anchor: 'verdict',
      },
      {
        label: '资料来源',
        anchor: 'sources',
      },
      {
        label: '延伸阅读',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'DeftHand 把文字描述的目标拆成安卓屏幕上的操作步骤，并可保存为规则或录制宏。',
          },
          {
            type: 'plain-terms',
            text: '你说要做什么，在授予无障碍权限让它看屏幕、控屏幕之后，应用替你按按钮。',
          },
        ],
        items: [
          '端侧模型可在应用内下载或导入；OpenAI 兼容接口、Anthropic 和 Gemini 使用你自己的密钥。',
          '项目称对话、任务、截图和执行记录默认保存在手机上。',
          '核对版本为 2026年12月24日的 1.0.0-beta.3，不适用停更警告。',
          'GitHub 上的安装包面向 64 位 ARM 手机。',
          '项目非常新：仓库创建于 2026年12月12日。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未运行过 DeftHand。任务完成效果未经核实。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**统计 SDK。** [PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) 在启动时调用友盟初始化，我们在该调用前后没有发现征求同意的判断。友盟是第三方统计服务；具体发送内容未做检查。应用还有一份从开发者服务器加载的隐私政策，本文未阅读，其中可能对此有说明。',
          '**无障碍权限意味着整个屏幕。** 授权后应用能读取界面并点击、滑动、输入。更深层控制可选择通过无线调试、ADB 或 Root 开启。',
          '**云端模型会收到任务上下文。** 官网称，视任务和视觉开关而定，屏幕内容可能发给所选服务商。',
          '**针对第三方应用的规则。** 官网市场部分展示了跳过广告的规则和每日签到宏。此类自动化可能违反相关应用的条款，危及账号。',
          '**测试版软件。** 不要让它在无人看管时操作银行、支付或工作账号。',
        ],
      },
      overview: {
        id: 'what-is-defthand',
        title: 'DeftHand是什么',
        content: [
          '**DeftHand 集 AI 智能体、规则引擎和宏录制于一身。** 智能体执行过的操作可存为规则或宏，已有的也能交给 AI 修改。',
          '执行时被操作的应用显示在小窗中，任务可暂停和继续。市场支持分享规则与宏。端侧模型运行在 Google 的 LiteRT-LM 上。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**安装 APK 即可；README 列出官网、GitHub Releases 和 Gitee Releases。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': '官网',
            '获取方式': '[hand.jokerxdev.com](https://hand.jokerxdev.com)',
          },
          {
            '项目': 'GitHub Releases',
            '获取方式': '[APK 下载](https://github.com/Joker-x-dev/DeftHand/releases)',
          },
          {
            '项目': '源代码',
            '获取方式': '[GitHub 仓库](https://github.com/Joker-x-dev/DeftHand)',
          },
          {
            '项目': '隐私说明',
            '获取方式': '见[官网](https://hand.jokerxdev.com/#privacy)相应部分；应用另从开发者服务器加载一份政策（未阅读）',
          },
        ],
        note: '安卓会要求允许浏览器或文件管理器安装应用。资料中未提到 Google Play 页面。',
      },
      features: {
        id: 'key-features',
        title: '来源中确认的功能',
        content: [
          '**出自 README 和版本说明，本文未做测试。**',
        ],
        items: [
          '**智能体模式。** 拆解目标、调用工具，并读取屏幕确认结果。',
          '**规则。** 按应用分组的条件与动作，可后台运行。',
          '**录制回放。** 记录点击、滑动和输入，按可调速度与次数回放。',
          '**MCP 与定时任务。** 版本说明和官网提到用 MCP 服务器提供工具，以及定时任务。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**官网称对话、任务、截图与执行记录保存在手机上，不主动上传。** 文件工具只在应用私有工作区内读写。',
          '官网说明是否使用云端模型由你决定。源代码在启动时还会初始化 QQ 登录组件。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上来自项目声明和代码阅读，并非流量审计。PromptQuorum 未检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**想在备用机上尝试本地手机智能体的安卓玩家。**',
          '**重复性点击很多的用户**，且会在启用前逐条检查规则。',
          '**对 GPL 许可的智能体、规则引擎和录制器感兴趣的开发者。**',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: '我们未能核实的内容',
        items: [
          '**成功率。** 没有小模型完成真实任务可靠度的数据。',
          '**端侧模型的硬件要求**，资料未给出最低内存。',
          '**友盟采集哪些内容**，以及能否关闭。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类工具与替代方案',
        columns: [
          '应用',
          '平台',
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[PhoneClaw](/zh/power-local-llm/phoneclaw-review)',
            '平台': 'iPhone',
            '价格／许可证': '免费（Apache-2.0）',
            '主要区别': '更适合 iOS；端侧模型配原生技能',
          },
          {
            '应用': '[Phone Harness](/zh/power-local-llm/phone-harness-review)',
            '平台': 'Mac、Windows、Linux（控制手机）',
            '价格／许可证': '命令行免费（MIT）／云端收费',
            '主要区别': '由电脑上的编程智能体操控手机',
          },
        ],
        note: '选择前请查看各项目页面；本文未做横向测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '需要 Root 吗？',
            a: '不需要。官网把 Root 列为开启高级权限的几种可选方式之一，另有无线调试和 ADB。',
          },
          {
            q: '有英文版吗？',
            a: '仓库提供英文 README；本文阅读的官网为中文。',
          },
          {
            q: '能删除数据吗？',
            a: '官网称对话、截图和执行记录都可删除。',
          },
          {
            q: '要花钱吗？',
            a: '应用免费；README 接受打赏，云端模型费用由服务商另行收取。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'DeftHand 是一款野心不小、刚起步的开源手机智能体，可以把 AI 留在设备上。安装前请权衡两点：它需要控制你的屏幕，而且代码会启动 README 和官网都未提及的第三方统计 SDK。建议先在不含敏感信息的备用手机上试用。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[README](https://github.com/Joker-x-dev/DeftHand) — 功能、安装、许可证；2026年12月25日阅读',
          '[hand.jokerxdev.com](https://hand.jokerxdev.com) — 权限、隐私与市场部分',
          '[v1.0.0-beta.3](https://github.com/Joker-x-dev/DeftHand/releases/tag/v1.0.0-beta.3) — 2026年12月24日预发布版',
          '[UmengAnalytics.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/core/sdk/src/main/java/com/joker/defthand/core/sdk/analytics/UmengAnalytics.kt) — 友盟封装代码',
          '[PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) — 启动初始化代码',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[PhoneClaw Review](/zh/power-local-llm/phoneclaw-review) — iPhone 上的端侧智能体。',
          '[Phone Harness Review](/zh/power-local-llm/phone-harness-review) — 从电脑控制手机。',
          '[本地 LLM 软件目录](/zh/directory)——更多本地 AI 工具。',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'مراجعة DeftHand: وكيل هاتف محلي يتضمن تحليلات Umeng',
    seoTitle: 'مراجعة DeftHand: وكيل أندرويد يتضمن تحليلات Umeng',
    intro: 'DeftHand (妙手) تطبيق أندرويد مفتوح المصدر للمطور Joker-x-dev يتيح لنموذج ذكاء اصطناعي تشغيل هاتفك. تتناول هذه المراجعة الإصدار 1.0.0-beta.3، وهو إصدار تمهيدي بتاريخ 24 ديسمبر 2026، وتستند إلى [مستودع GitHub](https://github.com/Joker-x-dev/DeftHand) والشيفرة المصدرية و[الموقع الرسمي](https://hand.jokerxdev.com)، وقد قُرئت في 25 ديسمبر 2026. لم يثبّت PromptQuorum التطبيق ولم يختبره.',
    metaDescription: 'مراجعة DeftHand: وكيل ذكاء اصطناعي مفتوح المصدر لأندرويد بنماذج على الجهاز. شيفرته تشغّل تحليلات Umeng عند الفتح. الأذونات والقواعد والحدود.',
    twitterDescription: 'مراجعة DeftHand: وكيل أندرويد بنماذج محلية، وحزمة تحليلات لا يذكرها موقعه.',
    audience: 'مستخدمو أندرويد الذين يريدون وكيلاً يشغّل تطبيقاتهم ويريدون معرفة ما يصل إليه وما يرسله.',
    readTime: '5 دقائق قراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة DeftHand',
    targetKeywords: [
      'defthand',
      'defthand review',
      'defthand أندرويد',
      'وكيل ذكاء اصطناعي أندرويد نموذج محلي',
      'تطبيق 妙手',
      'وكيل هاتف إمكانية الوصول',
      'خصوصية defthand',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**DeftHand وكيل مجاني لأندرويد ينقر ويمرّر ويكتب بدلاً منك، ويمكن تشغيل نماذجه على الهاتف نفسه.** **كما تشغّل شيفرته المصدرية عند فتح التطبيق حزمة Umeng للتحليلات والإبلاغ عن الأعطال، ولا يذكرها README ولا قسم الخصوصية في الموقع.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل DeftHand دون اتصال؟',
        answer: 'بحسب الموقع نعم فيما يخص الذكاء الاصطناعي: مع نموذج على الجهاز يجري الاستدلال دون شبكة. أما النماذج السحابية وسوق القواعد وحزمة التحليلات فتحتاج إلى الشبكة.',
        bullets: [
          'يتطلب أندرويد 8.0 أو أحدث.',
          'مجاني ومفتوح المصدر برخصة GPL-3.0.',
          'لا يزال تجريبياً: أحدث بناء موسوم بأنه إصدار تمهيدي.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'قبل التثبيت',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو DeftHand؟',
        anchor: 'what-is-defthand',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ميزات تؤكدها المصادر',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use',
      },
      {
        label: 'ما لم نتمكن من التحقق منه',
        anchor: 'not-verified',
      },
      {
        label: 'المنافسون والبدائل',
        anchor: 'vs-alternatives',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq',
      },
      {
        label: 'الخلاصة',
        anchor: 'verdict',
      },
      {
        label: 'المصادر',
        anchor: 'sources',
      },
      {
        label: 'مقالات ذات صلة',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يقسّم DeftHand هدفاً مكتوباً إلى خطوات على شاشة أندرويد ويمكنه حفظها كقواعد أو ماكرو.',
          },
          {
            type: 'plain-terms',
            text: 'تقول ما تريد فيضغط التطبيق على الأزرار بعد أن تمنحه إذن إمكانية الوصول ليرى الشاشة ويتحكم فيها.',
          },
        ],
        items: [
          'تُنزَّل النماذج المحلية داخل التطبيق أو تُستورد، وتعمل المزودات المتوافقة مع OpenAI وAnthropic وGemini بمفتاحك.',
          'يقول المشروع إن المحادثات والمهام ولقطات الشاشة والسجلات تبقى على الهاتف افتراضياً.',
          'الإصدار المفحوص 1.0.0-beta.3 بتاريخ 24 ديسمبر 2026، فلا ينطبق تحذير المشاريع المتوقفة.',
          'الحزمة المنشورة على GitHub مخصصة لهواتف ARM بمعمارية 64 بت.',
          'المشروع حديث جداً: أُنشئ المستودع في 12 ديسمبر 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم يشغّل PromptQuorum التطبيق، ولم يُتحقق من مدى نجاحه في إنجاز المهام.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**التحليلات.** يستدعي [PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) تهيئة Umeng عند التشغيل، ولم نجد طلب موافقة حول هذا الاستدعاء. Umeng خدمة تحليلات من طرف ثالث، ولم نفحص ما ترسله. وللتطبيق أيضاً سياسة خصوصية خاصة به تُحمَّل من خادم المطور، ولم نقرأها، وقد تتناول ذلك.',
          '**إمكانية الوصول تعني الشاشة.** بهذا الإذن يقرأ التطبيق المعروض وينقر ويمرّر ويكتب. والتحكم الأعمق اختياري عبر التصحيح اللاسلكي أو ADB أو صلاحيات الجذر.',
          '**النماذج السحابية تتلقى السياق.** يقول الموقع إن محتوى الشاشة قد يُرسل إلى المزود المختار بحسب المهمة وخيار الرؤية.',
          '**قواعد تخص تطبيقات أخرى.** يعرض قسم السوق في الموقع قواعد لتخطي الإعلانات وماكرو لتسجيل الحضور اليومي. قد تخالف هذه الأتمتة شروط تلك التطبيقات وتعرّض حسابك للخطر.',
          '**برنامج تجريبي.** لا تدعه يتصرف دون رقابة في حسابات المصارف أو الدفع أو العمل.',
        ],
      },
      overview: {
        id: 'what-is-defthand',
        title: 'ما هو DeftHand؟',
        content: [
          '**يجمع DeftHand بين وكيل ذكاء اصطناعي ومحرك قواعد ومسجّل ماكرو.** يمكن حفظ أفعال الوكيل كقواعد أو ماكرو، ويستطيع الذكاء الاصطناعي تعديل الموجود منها.',
          'يظهر التطبيق الجاري تشغيله في نافذة صغيرة، ويمكن إيقاف المهمة واستئنافها. وتتيح السوق مشاركة القواعد والماكرو. تعمل النماذج المحلية على LiteRT-LM من Google.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**تثبّت ملف APK؛ ويذكر README الموقع وإصدارات GitHub وGitee.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[hand.jokerxdev.com](https://hand.jokerxdev.com)',
          },
          {
            'الخيار': 'إصدارات GitHub',
            'طريقة الحصول': '[تنزيل APK](https://github.com/Joker-x-dev/DeftHand/releases)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[مستودع GitHub](https://github.com/Joker-x-dev/DeftHand)',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول': 'قسم في [الموقع](https://hand.jokerxdev.com/#privacy)؛ ويحمّل التطبيق أيضاً سياسة من خادم المطور (لم نقرأها)',
          },
        ],
        note: 'يطلب أندرويد السماح بالتثبيت من المتصفح أو مدير الملفات. ولا تذكر المصادر صفحة على Google Play.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: [
          '**من README وملاحظات الإصدار، ولم يُختبر شيء منها هنا.**',
        ],
        items: [
          '**وضع الوكيل.** يقسّم الهدف إلى خطوات ويستدعي الأدوات ويقرأ الشاشة للتأكد.',
          '**القواعد.** شروط وأفعال مجمّعة لكل تطبيق، ويمكن تشغيلها في الخلفية.',
          '**التسجيل.** يسجّل النقرات والتمرير وإدخال النص ثم يعيد تشغيلها بسرعة وتكرار قابلين للضبط.',
          '**MCP والمهام المجدولة.** تذكر ملاحظات الإصدار والموقع خوادم MCP مصدراً للأدوات ومهاماً مجدولة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**يقول الموقع إن المحادثات والمهام ولقطات الشاشة وسجلات التنفيذ تُحفظ على الهاتف ولا تُرفع تلقائياً.** وتعمل أدوات الملفات داخل مساحة التطبيق الخاصة فقط.',
          'ويقول إن استخدام نموذج سحابي قرارك أنت. كما تهيّئ الشيفرة عند التشغيل عميل تسجيل دخول QQ.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المشروع وقراءة للشيفرة وليست تدقيقاً لحركة الشبكة. لم يفحص PromptQuorum الاتصالات.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**هواة أندرويد** الراغبون في تجربة وكيل محلي على هاتف احتياطي.',
          '**من يكررون النقرات نفسها** ويراجعون كل قاعدة قبل تفعيلها.',
          '**المطورون** المهتمون بوكيل ومحرك قواعد ومسجّل برخصة GPL.',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**نسبة النجاح.** لا توجد أرقام عن موثوقية نموذج صغير في مهام حقيقية.',
          '**متطلبات العتاد** للنماذج المحلية؛ لا يُذكر حد أدنى للذاكرة.',
          '**ما تجمعه Umeng** وإمكان إيقافها.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'السعر / الترخيص',
          'الفرق الأساسي',
        ],
        rows: [
          {
            'التطبيق': '[PhoneClaw](/ar/power-local-llm/phoneclaw-review)',
            'المنصات': 'iPhone',
            'السعر / الترخيص': 'مجاني (Apache-2.0)',
            'الفرق الأساسي': 'أنسب لنظام iOS بنماذج على الجهاز ومهارات أصلية',
          },
          {
            'التطبيق': '[Phone Harness](/ar/power-local-llm/phone-harness-review)',
            'المنصات': 'Mac وWindows وLinux (يتحكم بالهواتف)',
            'السعر / الترخيص': 'أداة مجانية (MIT) / سحابة مدفوعة',
            'الفرق الأساسي': 'وكيل برمجة على الحاسوب يقود الهاتف',
          },
        ],
        note: 'راجع صفحة كل مشروع قبل الاختيار؛ لم يُجرَ اختبار مقارن.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يحتاج إلى صلاحيات الجذر؟',
            a: 'لا. يذكر الموقع الجذر ضمن طرق اختيارية عدة لمنح الأذونات المتقدمة إلى جانب التصحيح اللاسلكي وADB.',
          },
          {
            q: 'هل توجد نسخة بالإنجليزية؟',
            a: 'في المستودع ملف README بالإنجليزية، أما الموقع المقروء فبالصينية.',
          },
          {
            q: 'هل يمكنني حذف بياناتي؟',
            a: 'يقول الموقع إن المحادثات واللقطات والسجلات قابلة للحذف.',
          },
          {
            q: 'هل له تكلفة؟',
            a: 'التطبيق مجاني، ويقبل README التبرعات، ويحاسبك مزودو السحابة على حدة.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'DeftHand وكيل هاتف مفتوح المصدر طموح وحديث جداً، ويمكنه إبقاء الذكاء الاصطناعي على الجهاز. وازن أمرين قبل تثبيته: يطلب التحكم بالشاشة، وتشغّل شيفرته تحليلات من طرف ثالث لا يذكرها README ولا الموقع. جرّبه على هاتف احتياطي لا يحوي بيانات حساسة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[README](https://github.com/Joker-x-dev/DeftHand) — الميزات والتثبيت والرخصة؛ قُرئ في 25 ديسمبر 2026',
          '[hand.jokerxdev.com](https://hand.jokerxdev.com) — أقسام الأذونات والخصوصية والسوق',
          '[v1.0.0-beta.3](https://github.com/Joker-x-dev/DeftHand/releases/tag/v1.0.0-beta.3) — إصدار تمهيدي بتاريخ 24 ديسمبر 2026',
          '[UmengAnalytics.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/core/sdk/src/main/java/com/joker/defthand/core/sdk/analytics/UmengAnalytics.kt) — دمج Umeng',
          '[PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) — التهيئة عند التشغيل',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'مقالات ذات صلة',
        items: [
          '[PhoneClaw Review](/ar/power-local-llm/phoneclaw-review) — وكيل بنماذج على iPhone.',
          '[Phone Harness Review](/ar/power-local-llm/phone-harness-review) — التحكم بالهاتف من الحاسوب.',
          '[دليل برامج LLM المحلية](/ar/directory) — أدوات أخرى للذكاء الاصطناعي المحلي.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'DeftHand 리뷰: Umeng 분석이 든 온디바이스 폰 에이전트',
    seoTitle: 'DeftHand 리뷰: Umeng 분석이 든 안드로이드 에이전트',
    intro: 'DeftHand(妙手)는 AI 모델이 휴대전화를 조작하게 해 주는 개발자 Joker-x-dev의 오픈소스 안드로이드 앱입니다. 이 리뷰는 2026년 12월 24일에 나온 사전 출시 버전 1.0.0-beta.3을 다룹니다. [GitHub 저장소](https://github.com/Joker-x-dev/DeftHand), 소스 코드, [공식 사이트](https://hand.jokerxdev.com)를 2026년 12월 25일에 읽고 작성했습니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'DeftHand 리뷰: 기기 내 모델을 쓰는 오픈소스 안드로이드 AI 에이전트. 코드는 앱 시작 시 Umeng 분석을 실행합니다. 권한, 규칙, 한계 정리.',
    twitterDescription: 'DeftHand 리뷰: 로컬 모델을 쓰는 안드로이드 에이전트와 사이트에 언급되지 않은 분석 SDK.',
    audience: 'AI 에이전트에게 앱 조작을 맡기고 싶고, 무엇에 접근하고 무엇을 보내는지 알고 싶은 안드로이드 사용자.',
    readTime: '읽는 시간 5분',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DeftHand 리뷰',
    targetKeywords: [
      'defthand',
      'defthand review',
      'defthand 안드로이드',
      '안드로이드 AI 에이전트 로컬 모델',
      '妙手 앱',
      '접근성 자동화',
      'defthand 개인정보',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**DeftHand는 대신 누르고 밀고 입력해 주는 무료 안드로이드 에이전트이며, 모델을 휴대전화에서 직접 실행할 수 있습니다.** **소스 코드는 앱을 열 때 분석·오류 보고 SDK인 Umeng도 시작하는데, README와 사이트의 개인정보 항목에는 언급이 없습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'DeftHand는 오프라인에서 작동하나요?',
        answer: '사이트에 따르면 AI 부분은 그렇습니다. 기기 내 모델을 쓰면 네트워크 없이 추론합니다. 클라우드 모델, 규칙 마켓, 분석 SDK는 네트워크를 씁니다.',
        bullets: [
          'Android 8.0 이상이 필요합니다.',
          'GPL-3.0 무료 오픈소스입니다.',
          '아직 베타이며 최신 빌드는 사전 출시로 표시됩니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: '설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'DeftHand란?',
        anchor: 'what-is-defthand',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '출처에서 확인한 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '추천 대상',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 사항',
        anchor: 'not-verified',
      },
      {
        label: '경쟁 도구와 대안',
        anchor: 'vs-alternatives',
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq',
      },
      {
        label: '총평',
        anchor: 'verdict',
      },
      {
        label: '출처',
        anchor: 'sources',
      },
      {
        label: '함께 읽기',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'DeftHand는 글로 적은 목표를 안드로이드 화면의 단계로 나누고 규칙이나 매크로로 저장합니다.',
          },
          {
            type: 'plain-terms',
            text: '하고 싶은 일을 말하면, 화면을 보고 조작하도록 접근성 권한을 준 앱이 버튼을 눌러 줍니다.',
          },
        ],
        items: [
          '기기 내 모델은 앱에서 내려받거나 가져옵니다. OpenAI 호환, Anthropic, Gemini는 본인 키로 씁니다.',
          '프로젝트는 대화, 작업, 스크린샷, 실행 기록이 기본적으로 휴대전화에 남는다고 합니다.',
          '확인한 버전은 2026년 12월 24일의 1.0.0-beta.3이며 업데이트 중단 경고 대상이 아닙니다.',
          'GitHub의 설치 파일은 64비트 ARM 휴대전화용입니다.',
          '아주 새로운 프로젝트로, 저장소는 2026년 12월 12일에 만들어졌습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 DeftHand를 실행하지 않았습니다. 작업을 얼마나 잘 해내는지는 확인하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전에 확인할 점',
        items: [
          '**분석 SDK.** [PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt)는 시작 시 Umeng 초기화를 호출하며, 이 호출 앞뒤에서 동의 확인은 찾지 못했습니다. Umeng은 제3자 분석 서비스이며 전송 내용은 살펴보지 않았습니다. 앱에는 개발자 서버에서 불러오는 자체 개인정보 처리방침도 있습니다. 저희는 읽지 않았으며 거기에 설명되어 있을 수 있습니다.',
          '**접근성 권한은 화면 전체를 뜻합니다.** 이 권한으로 앱은 화면을 읽고 누르고 밀고 입력합니다. 더 깊은 제어는 무선 디버깅, ADB, 루트로 선택해 켭니다.',
          '**클라우드 모델에는 맥락이 전달됩니다.** 사이트는 작업과 비전 설정에 따라 화면 내용이 선택한 업체로 갈 수 있다고 합니다.',
          '**다른 앱을 대상으로 한 규칙.** 사이트의 마켓 항목에는 광고를 건너뛰는 규칙과 매일 출석 체크 매크로가 있습니다. 이런 자동화는 해당 앱 약관을 어겨 계정에 문제가 될 수 있습니다.',
          '**베타 소프트웨어입니다.** 은행, 결제, 업무 계정에서 감시 없이 동작하게 두지 마세요.',
        ],
      },
      overview: {
        id: 'what-is-defthand',
        title: 'DeftHand란?',
        content: [
          '**DeftHand는 AI 에이전트, 규칙 엔진, 매크로 녹화기를 합친 앱입니다.** 에이전트가 한 동작을 규칙이나 매크로로 저장하고, 기존 것은 AI가 수정할 수 있습니다.',
          '작업 중인 앱은 작은 창에 보이고 작업은 일시정지와 재개가 됩니다. 마켓에서 규칙과 매크로를 공유합니다. 기기 내 모델은 Google의 LiteRT-LM에서 실행됩니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**APK를 설치합니다. README는 공식 사이트, GitHub Releases, Gitee Releases를 안내합니다.**',
        ],
        columns: [
          '항목',
          '설치 방법',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '설치 방법': '[hand.jokerxdev.com](https://hand.jokerxdev.com)',
          },
          {
            '항목': 'GitHub Releases',
            '설치 방법': '[APK 다운로드](https://github.com/Joker-x-dev/DeftHand/releases)',
          },
          {
            '항목': '소스 코드',
            '설치 방법': '[GitHub 저장소](https://github.com/Joker-x-dev/DeftHand)',
          },
          {
            '항목': '개인정보 안내',
            '설치 방법': '[웹사이트](https://hand.jokerxdev.com/#privacy)의 해당 항목. 앱은 개발자 서버의 방침도 불러옴(미확인)',
          },
        ],
        note: '안드로이드에서는 브라우저나 파일 관리자의 설치 허용이 필요합니다. 출처에 Google Play 등록 정보는 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처에서 확인한 기능',
        content: [
          '**README와 릴리스 노트의 내용이며 여기서는 테스트하지 않았습니다.**',
        ],
        items: [
          '**에이전트 모드.** 목표를 단계로 나누고 도구를 호출하며 화면을 읽어 결과를 확인합니다.',
          '**규칙.** 앱별 조건과 동작으로, 백그라운드에서도 실행됩니다.',
          '**녹화.** 터치, 스와이프, 입력을 기록해 속도와 횟수를 바꿔 재생합니다.',
          '**MCP와 예약 작업.** 릴리스 노트와 사이트는 도구 공급원인 MCP 서버와 예약 작업을 언급합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**사이트는 대화, 작업, 스크린샷, 실행 기록을 휴대전화에 저장하며 스스로 업로드하지 않는다고 밝힙니다.** 파일 도구는 앱 전용 작업 공간 안에서만 동작한다고 합니다.',
          '클라우드 모델 사용 여부는 사용자가 정한다고 설명합니다. 코드는 시작할 때 QQ 로그인 클라이언트도 준비합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '프로젝트의 설명과 코드 확인이며 트래픽 감사가 아닙니다. PromptQuorum은 네트워크를 확인하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**예비 기기에서 로컬 폰 에이전트를 시험해 보려는 안드로이드 애호가.**',
          '**같은 터치를 반복하는 사용자** 중 규칙을 켜기 전에 검토할 사람.',
          '**GPL 에이전트, 규칙 엔진, 녹화기에 관심 있는 개발자.**',
        ],
      },
      whoShouldNotUse: {
        id: 'not-verified',
        title: '확인하지 못한 사항',
        items: [
          '**성공률.** 작은 모델이 실제 작업을 얼마나 안정적으로 해내는지 수치가 없습니다.',
          '**기기 내 모델의 사양.** 최소 RAM이 제시되지 않았습니다.',
          '**Umeng 수집 항목**과 끌 수 있는지 여부.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '앱',
          '지원 환경',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[PhoneClaw](/ko/power-local-llm/phoneclaw-review)',
            '지원 환경': 'iPhone',
            '가격 / 라이선스': '무료(Apache-2.0)',
            '주요 차이': 'iOS에 적합. 기기 내 모델과 기본 기능',
          },
          {
            '앱': '[Phone Harness](/ko/power-local-llm/phone-harness-review)',
            '지원 환경': 'Mac, Windows, Linux(휴대전화 제어)',
            '가격 / 라이선스': 'CLI 무료(MIT) / 클라우드 유료',
            '주요 차이': '컴퓨터의 코딩 에이전트가 휴대전화를 조작',
          },
        ],
        note: '선택 전에 각 프로젝트 페이지를 확인하세요. 비교 테스트는 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '루트가 필요한가요?',
            a: '아니요. 사이트는 루트를 무선 디버깅, ADB와 함께 고급 권한을 켜는 선택지 중 하나로 안내합니다.',
          },
          {
            q: '영어판이 있나요?',
            a: '저장소에 영어 README가 있습니다. 확인한 사이트는 중국어입니다.',
          },
          {
            q: '데이터를 지울 수 있나요?',
            a: '사이트는 대화, 스크린샷, 실행 기록을 삭제할 수 있다고 합니다.',
          },
          {
            q: '비용이 드나요?',
            a: '앱은 무료입니다. README는 후원을 받으며 클라우드 요금은 업체에 따로 냅니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'DeftHand는 AI를 기기 안에 둘 수 있는, 야심 차지만 아주 새로운 오픈소스 폰 에이전트입니다. 설치 전에 두 가지를 따져 보세요. 화면 제어 권한을 요구하고, README와 사이트에 언급되지 않은 제3자 분석 SDK를 코드가 실행합니다. 민감한 정보가 없는 예비 휴대전화에서 써 보세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[README](https://github.com/Joker-x-dev/DeftHand) — 기능, 설치, 라이선스. 2026년 12월 25일 확인',
          '[hand.jokerxdev.com](https://hand.jokerxdev.com) — 권한, 개인정보, 마켓 항목',
          '[v1.0.0-beta.3](https://github.com/Joker-x-dev/DeftHand/releases/tag/v1.0.0-beta.3) — 2026년 12월 24일 사전 출시',
          '[UmengAnalytics.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/core/sdk/src/main/java/com/joker/defthand/core/sdk/analytics/UmengAnalytics.kt) — Umeng 연동 코드',
          '[PlatformBootstrapper.kt](https://github.com/Joker-x-dev/DeftHand/blob/main/app/src/main/java/com/joker/defthand/bootstrap/PlatformBootstrapper.kt) — 시작 시 초기화 코드',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[PhoneClaw Review](/ko/power-local-llm/phoneclaw-review) — iPhone용 기기 내 에이전트.',
          '[Phone Harness Review](/ko/power-local-llm/phone-harness-review) — 컴퓨터에서 휴대전화 제어.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구.',
        ],
      },
    },
  },
}
