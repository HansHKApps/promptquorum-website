// Chatty-mini Review: Private, Local-First GGUF Chat on Android
// Slug: chatty-mini-review
// Companion to: loci-ai-review-offline-local-ai, best-local-llm-apps-android-2026, mobile-llm-models-phi4-gemma-smollm

import type { Language } from '@/lib/blog/blogContent'
import { authorPerson } from '@/lib/author'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chatty-mini-review-hero-en.webp',
    title: 'Chatty-mini Review: Private, Local-First GGUF Chat on Android',
    seoTitle: 'Chatty-mini Review: Local GGUF Chat on Android',
    intro: 'Chatty-mini is a free Android app from Fractal Media Infrastructure that runs GGUF models on the phone. Its [Google Play listing](https://play.google.com/store/apps/details?id=io.instance001.chatmini), updated on 15 September 2026, says a local model is included, no account is needed, there are no ads or in-app purchases, and cloud AI is optional with your own API key. The source code is on [GitHub](https://github.com/instance001/chatty-mini) under AGPLv3 (last commit 14 October 2026). PromptQuorum has not tested the app; this review is based on the listing, the repository and the privacy policy.',
    metaDescription: 'Chatty-mini review: a portrait-first Android app that runs GGUF models locally for private, offline chat. What the Google Play listing confirms, what it does not, and who it fits.',
    twitterDescription: 'Chatty-mini review: a free, AGPLv3 Android app for on-device GGUF chat, with optional cloud AI using your own API key. Based on public sources.',
    audience: 'Android users evaluating a small, independently developed local-AI chat app against better-documented alternatives like Loci, Private LLM, or PocketPal AI.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Chatty-mini review',
    targetKeywords: [
      'chatty-mini review',
      'chatty-mini android',
      'chatty-mini gguf',
      'chatty-mini local ai',
      'chatty-mini private ai',
      'chatty-mini offline chat',
      'gguf chat app android',
      'local ai workspace android',
      'chatty-mini github',
      'gguf android',
      'run gguf on android',
    ],
    current_models_mentioned: [
      'SmolLM2-360M',
    ],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**Chatty-mini is a free, open-source Android app by Fractal Media Infrastructure that runs GGUF models on your phone.** The [Google Play listing](https://play.google.com/store/apps/details?id=io.instance001.chatmini) says a built-in model works without internet, you can import your own GGUF files, and cloud providers are used only if you configure them with your own API key.',
    quickAnswerTop: {
      en: {
        question: 'Is Chatty-mini worth installing for private, offline AI chat on Android?',
        answer: 'Worth a try if you want a free, open-source (AGPLv3) Android chat app that runs GGUF models on the phone. The Play listing says a small model is included. Cloud AI is optional and needs your own API key. PromptQuorum has not tested it.',
        bullets: [
          'Android only; no iOS or desktop version is listed.',
          'Free, no ads or in-app purchases, per the Play listing.',
          'Source code under AGPLv3 on [GitHub](https://github.com/instance001/chatty-mini).',
          'Local by default; optional cloud providers with your own API key.',
          'PromptQuorum has not tested speed, answer quality or privacy behavior.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'What Chatty-mini Is',
        anchor: 'what-is-chatty-mini',
      },
      {
        label: 'Features',
        anchor: 'what-it-does',
      },
      {
        label: 'How to Run a GGUF Model',
        anchor: 'run-gguf-on-android',
      },
      {
        label: 'Device Requirements',
        anchor: 'platform',
      },
      {
        label: 'Privacy and Cloud Use',
        anchor: 'unverified',
      },
      {
        label: 'Chatty-mini vs. Other Android Apps',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Who Should Consider It',
        anchor: 'who-should-use',
      },
      {
        label: 'Who Should Not Use It',
        anchor: 'who-should-not-use',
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
            text: 'Chatty-mini is a free, AGPLv3 Android app by Fractal Media Infrastructure that runs GGUF models on the phone and can optionally use cloud AI with your own API key.',
          },
          {
            type: 'plain-terms',
            text: 'It is a chat app where the AI model can run on your own phone instead of a server. The developer publishes the source code and a privacy policy. You can also connect a cloud service, but only if you set it up yourself.',
          },
        ],
        items: [
          'Android app, package ID io.instance001.chatmini, published by Fractal Media Infrastructure.',
          'Built-in local model (SmolLM2-360M, per the Play listing change notes) plus import of your own GGUF files.',
          'Free, no ads, no in-app purchases, no account, per the Play listing.',
          'Source code on GitHub under AGPLv3.',
          'Optional cloud: OpenAI, Anthropic, Gemini, xAI, DeepSeek or a custom OpenAI-compatible endpoint.',
          'Updated on Google Play on 15 September 2026; last repository commit 14 October 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Facts here come from the [Google Play listing](https://play.google.com/store/apps/details?id=io.instance001.chatmini), the [GitHub repository](https://github.com/instance001/chatty-mini) and the [privacy policy](https://instance001.github.io/privacy/chatty-mini.html). PromptQuorum has not tested the app.',
          },
        ],
      },
      overview: {
        id: 'what-is-chatty-mini',
        title: 'What Chatty-mini Is',
        content: [
          'Chatty-mini is published on Google Play as "Chatty-mini: Your Personal, Private AI Workspace" by Fractal Media Infrastructure, which also runs a [developer website](https://instance001.github.io).',
          'The [GitHub README](https://github.com/instance001/chatty-mini) describes a portrait-first Flutter app for GGUF chat on small phones: local inference by default, cloud optional. It names phones like the Samsung A21s as the target size.',
        ],
        note: 'GGUF is a file format for open-weight language models that run locally, for example through llama.cpp. The repository includes llama.cpp source code.',
      },
      whatItDoes: {
        id: 'what-it-does',
        title: 'Features',
        items: [
          '**Built-in local model.** The Play listing says a small model is included and works without internet once installed.',
          '**Your own GGUF files.** Import them with the Android file picker and assign them to two roles, Main AI and Bookkeeper (recap and memory tasks).',
          '**Sandbox files.** A private workspace for .md, .txt and .json files, which you can export.',
          '**Character profiles.** Saved system prompts that you can switch between.',
          '**Model health labels.** The app rates a model as Reasonable, Caution or High Risk for your phone.',
          '**Optional cloud.** You add an API key; the developer states there is no automatic cloud fallback.',
        ],
      },
      setup: {
        id: 'run-gguf-on-android',
        title: 'How to Run a GGUF Model',
        content: 'The steps below follow the [user manual](https://github.com/instance001/chatty-mini/blob/main/docs/USER_MANUAL.md) in the repository. The manual and the direct APK (v1.0.0-b3, 15 August 2026) predate the Play update that added a built-in model, so with the current Play version you can likely skip the import and start chatting.',
        numberedItems: [
          'Install Chatty-mini from [Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini), or the APK from [GitHub releases](https://github.com/instance001/chatty-mini/releases).',
          'Open the app and check that storage and runtime show as ready.',
          'Open the model inventory in the top bar and tap Import GGUF.',
          'Choose a .gguf file; the app copies it into private app storage.',
          'Assign it to Main AI, and optionally another model to Bookkeeper.',
          'Check the model health label. If it says High Risk, use a smaller model.',
        ],
      },
      platform: {
        id: 'platform',
        title: 'Device Requirements',
        itemHeadings: true,
        columns: [
          'Point',
          'What the sources say',
          'Not published',
        ],
        rows: [
          {
            Point: 'Processor',
            'What the sources say': 'The build targets 64-bit ARM (arm64-v8a) only',
            'Not published': 'Supported chipsets or GPU use',
          },
          {
            Point: 'Android version',
            'What the sources say': 'Not stated in the sources we checked',
            'Not published': 'Minimum version',
          },
          {
            Point: 'RAM',
            'What the sources say': 'The app labels each model by fit for your phone',
            'Not published': 'A minimum RAM figure',
          },
          {
            Point: 'Storage',
            'What the sources say': 'Imported models are copied into app storage',
            'Not published': 'Installed app size with model',
          },
          {
            Point: 'Speed',
            'What the sources say': 'The manual advises smaller GGUF files on small phones',
            'Not published': 'Tokens per second',
          },
        ],
      },
      unverified: {
        id: 'unverified',
        title: 'Privacy and Cloud Use',
        content: [
          'According to the [privacy policy](https://instance001.github.io/privacy/chatty-mini.html) (effective 17 July 2026), local GGUF chats and app files stay on the device, there is no analytics SDK and no account.',
          'If you pick a cloud model, your prompt and the related context (such as summaries or sandbox content) go directly to that provider. API keys are stored encrypted with Android Keystore.',
          'The app can send an AI content report to the developer, but only when you choose a response, review the preview and press Send report.',
          'Google Play shows the developer declaring no data collected and no data shared. These are developer statements; PromptQuorum has not inspected network traffic or audited the code.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Chatty-mini vs. Other Android Apps',
        itemHeadings: true,
        columns: [
          'App',
          'Source and license',
          'Platforms',
          'Models',
        ],
        rows: [
          {
            App: 'Chatty-mini',
            'Source and license': 'Open source, AGPLv3',
            Platforms: 'Android',
            Models: 'Built-in model, own GGUF files, optional cloud',
          },
          {
            App: '[SmolChat](https://github.com/shubham0204/SmolChat-Android)',
            'Source and license': 'Open source, Apache 2.0',
            Platforms: 'Android',
            Models: 'GGUF files via llama.cpp',
          },
          {
            App: '[OfflineLLM](https://github.com/jegly/OfflineLLM)',
            'Source and license': 'Open source, Apache 2.0 per README',
            Platforms: 'Android 13+',
            Models: 'Own GGUF; README says no internet permission',
          },
          {
            App: '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            'Source and license': 'Open source, MIT',
            Platforms: 'iPhone, iPad, Android',
            Models: 'GGUF files, for example from Hugging Face',
          },
          {
            App: '[Loci](/power-local-llm/loci-ai-review-offline-local-ai)',
            'Source and license': 'No public source code found',
            Platforms: 'iPhone, iPad, Android, Mac, Windows',
            Models: 'Curated library; no own GGUF import',
          },
          {
            App: '[Private LLM](/power-local-llm/private-llm-review)',
            'Source and license': 'No public source code found',
            Platforms: 'iPhone, iPad, Mac',
            Models: '140+ models, per the developer',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Consider It',
        items: [
          '**You want a free, open-source Android chat app.** You can read the code and the privacy policy.',
          '**You want to start without picking a model.** The Play listing says one is included.',
          '**You have your own GGUF files** and want separate main and memory roles.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Who Should Not Use It',
        items: [
          '**You need iPhone, Mac or Windows.** Only Android is listed.',
          '**You need a proven track record.** The app is small and young; the repository was created in July 2026.',
          '**You need an app that cannot reach the internet at all.** Chatty-mini requests internet access for optional cloud use.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What is Chatty-mini?',
            a: 'A free Android app by Fractal Media Infrastructure that runs GGUF models on the phone, with optional cloud providers. Package ID io.instance001.chatmini.',
          },
          {
            q: 'Is Chatty-mini free?',
            a: 'Yes. The Google Play listing says it is completely free, with no ads and no in-app purchases. If you use a cloud provider, that provider may charge you for API use.',
          },
          {
            q: 'Is Chatty-mini open source?',
            a: 'Yes. The code is on [GitHub](https://github.com/instance001/chatty-mini) under the GNU Affero General Public License v3.0 (AGPLv3).',
          },
          {
            q: 'Does Chatty-mini work offline?',
            a: 'The developer says local models work without internet after installation. Cloud models need a connection. PromptQuorum has not tested it in airplane mode.',
          },
          {
            q: 'Which models does Chatty-mini run?',
            a: 'GGUF files. The Play listing change notes mention a bundled SmolLM2-360M. Compatibility of a specific model depends on the file and your phone.',
          },
          {
            q: 'How do I run a GGUF model on Android with Chatty-mini?',
            a: 'Open the model inventory, tap Import GGUF, pick the file and assign it to Main AI. Prefer small models on phones with little memory.',
          },
          {
            q: 'Is Chatty-mini available on iPhone or iPad?',
            a: 'No iOS or iPadOS version is listed. It is an Android app.',
          },
          {
            q: 'Is Chatty-mini private?',
            a: 'The privacy policy says local chats stay on the device and cloud use happens only when you choose a cloud model. PromptQuorum has not verified this with its own tests.',
          },
          {
            q: 'When was Chatty-mini last updated?',
            a: 'Google Play shows 15 September 2026. The last commit in the repository is from 14 October 2026.',
          },
          {
            q: 'Where can I download Chatty-mini?',
            a: 'From [Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini) or as an APK from [GitHub releases](https://github.com/instance001/chatty-mini/releases). The APK release v1.0.0-b3 dates from 15 August 2026 and can be older than the Play version.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Chatty-mini is a small, free and open-source Android app for chatting with GGUF models on the phone, with a published privacy policy and optional cloud use under your control. Its limits are a short history, Android only, and no published minimum RAM or speed figures. PromptQuorum has not tested it. Try it with a small model and check the Data safety section before using it for sensitive content.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Chatty-mini on Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini): description, price, update date, data safety.',
          '[Chatty-mini on GitHub](https://github.com/instance001/chatty-mini): README, user manual, license, releases.',
          '[Chatty-mini privacy policy](https://instance001.github.io/privacy/chatty-mini.html): data handling and cloud use.',
          '[SmolChat](https://github.com/shubham0204/SmolChat-Android) and [OfflineLLM](https://github.com/jegly/OfflineLLM): READMEs, used for the comparison.',
          '[Loci on the App Store](https://apps.apple.com/us/app/loci-private-local-ai/id6762100748) and [Private LLM](https://privatellm.app/en): comparison.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Loci AI Review](/power-local-llm/loci-ai-review-offline-local-ai): a cross-platform alternative.',
          '[Best Local LLM Apps for Android](/power-local-llm/best-local-llm-apps-android-2026): the Android roundup.',
          '[Best Mobile LLM Models](/power-local-llm/mobile-llm-models-phi4-gemma-smollm): which models fit on a phone.',
          '[Run a Local LLM on Your Tablet](/power-local-llm/run-ai-on-tablet-ipad-android): tablet guide.',
          '[Local LLM Software Directory](/directory): more local LLM tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Chatty-mini Review (2026): Private, Local-First GGUF Chat on Android',
      description:
        'Chatty-mini review: a portrait-first Android app that runs GGUF models locally for private, offline chat. What the Google Play listing confirms, what it does not, and who it fits.',
      url: 'https://www.promptquorum.com/power-local-llm/chatty-mini-review',
      inLanguage: 'en',
      datePublished: '2026-09-04',
      dateModified: '2026-12-13',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Android users evaluating local, GGUF-based AI chat apps' },
      about: [
        { '@type': 'Thing', name: 'Chatty-mini' },
        { '@type': 'Thing', name: 'GGUF' },
        { '@type': 'Thing', name: 'Android' },
        { '@type': 'Thing', name: 'Local LLM' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/chatty-mini-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Chatty-mini Review (2026)', item: 'https://www.promptquorum.com/power-local-llm/chatty-mini-review' },
      ],
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chatty-mini-review-hero-de.webp',
    title: 'Chatty-mini-Rezension: Privater, lokaler GGUF-Chat für Android',
    seoTitle: 'Chatty-mini-Rezension: Lokaler GGUF-Chat für Android',
    intro: 'Chatty-mini ist eine kostenlose Android-App von Fractal Media Infrastructure, die GGUF-Modelle auf dem Telefon ausführt. Laut [Google-Play-Eintrag](https://play.google.com/store/apps/details?id=io.instance001.chatmini), aktualisiert am 15. September 2026, ist ein lokales Modell enthalten, es braucht kein Konto, es gibt keine Werbung und keine In-App-Käufe, und Cloud-KI ist optional mit eigenem API-Schlüssel. Der Quellcode liegt unter AGPLv3 auf [GitHub](https://github.com/instance001/chatty-mini) (letzter Commit am 14. Oktober 2026). PromptQuorum hat die App nicht getestet; diese Rezension stützt sich auf Store-Eintrag, Repository und Datenschutzerklärung.',
    metaDescription: 'Chatty-mini-Rezension: eine App im Hochformat, die GGUF-Modelle lokal auf Android ausführt. Was der Google-Play-Eintrag bestätigt, was nicht, und für wen sich die App eignet.',
    twitterDescription: 'Chatty-mini im Überblick: kostenlose AGPLv3-App für lokalen GGUF-Chat auf Android, optional mit Cloud-KI per eigenem API-Schlüssel. Auf Basis öffentlicher Quellen.',
    audience: 'Android-Nutzer, die eine kleine, unabhängig entwickelte lokale KI-Chat-App mit besser dokumentierten Alternativen wie Loci, Private LLM oder PocketPal AI vergleichen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Chatty-mini Rezension',
    targetKeywords: [
      'chatty-mini test',
      'chatty-mini android',
      'chatty-mini gguf',
      'chatty-mini lokale ki',
      'chatty-mini privat',
      'chatty-mini offline chat',
      'gguf chat app android',
      'lokaler ki workspace android',
    ],
    current_models_mentioned: [
      'SmolLM2-360M',
    ],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**Chatty-mini ist eine kostenlose Open-Source-App für Android von Fractal Media Infrastructure, die GGUF-Modelle auf Ihrem Telefon ausführt.** Laut [Google-Play-Eintrag](https://play.google.com/store/apps/details?id=io.instance001.chatmini) läuft ein integriertes Modell ohne Internet, eigene GGUF-Dateien lassen sich importieren, und Cloud-Anbieter werden nur genutzt, wenn Sie sie mit eigenem API-Schlüssel einrichten.',
    quickAnswerTop: {
      de: {
        question: 'Lohnt sich Chatty-mini für privaten Offline-KI-Chat auf Android?',
        answer: 'Einen Versuch wert, wenn Sie eine kostenlose Open-Source-App (AGPLv3) für Android suchen, die GGUF-Modelle auf dem Telefon ausführt. Laut Play-Eintrag ist ein kleines Modell enthalten. Cloud-KI ist optional und braucht Ihren API-Schlüssel. PromptQuorum hat die App nicht getestet.',
        bullets: [
          'Nur Android; keine iOS- oder Desktop-Version gelistet.',
          'Kostenlos, ohne Werbung und In-App-Käufe, laut Play-Eintrag.',
          'Quellcode unter AGPLv3 auf [GitHub](https://github.com/instance001/chatty-mini).',
          'Standardmäßig lokal; Cloud-Anbieter optional mit eigenem API-Schlüssel.',
          'PromptQuorum hat Tempo, Antwortqualität und Datenschutzverhalten nicht getestet.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: 'Kurzantwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Was Chatty-mini ist',
        anchor: 'what-is-chatty-mini',
      },
      {
        label: 'Funktionen',
        anchor: 'what-it-does',
      },
      {
        label: 'Ein GGUF-Modell ausführen',
        anchor: 'run-gguf-on-android',
      },
      {
        label: 'Geräteanforderungen',
        anchor: 'platform',
      },
      {
        label: 'Datenschutz und Cloud-Nutzung',
        anchor: 'unverified',
      },
      {
        label: 'Chatty-mini und andere Android-Apps',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Für wen geeignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Für wen nicht geeignet',
        anchor: 'who-should-not-use',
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
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Chatty-mini ist eine kostenlose AGPLv3-App für Android von Fractal Media Infrastructure, die GGUF-Modelle auf dem Telefon ausführt und optional Cloud-KI mit eigenem API-Schlüssel nutzt.',
          },
          {
            type: 'plain-terms',
            text: 'Es ist eine Chat-App, bei der das KI-Modell auf Ihrem Telefon statt auf einem Server laufen kann. Der Entwickler veröffentlicht Quellcode und Datenschutzerklärung. Einen Cloud-Dienst können Sie zusätzlich anbinden, aber nur, wenn Sie ihn selbst einrichten.',
          },
        ],
        items: [
          'Android-App mit der Paket-ID io.instance001.chatmini, veröffentlicht von Fractal Media Infrastructure.',
          'Integriertes lokales Modell (SmolLM2-360M laut Änderungshinweisen im Play Store) und Import eigener GGUF-Dateien.',
          'Kostenlos, keine Werbung, keine In-App-Käufe, kein Konto, laut Play-Eintrag.',
          'Quellcode auf GitHub unter AGPLv3.',
          'Optionale Cloud: OpenAI, Anthropic, Gemini, xAI, DeepSeek oder ein eigener OpenAI-kompatibler Endpunkt.',
          'Bei Google Play am 15. September 2026 aktualisiert; letzter Commit im Repository am 14. Oktober 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Die Angaben stammen aus dem [Google-Play-Eintrag](https://play.google.com/store/apps/details?id=io.instance001.chatmini), dem [GitHub-Repository](https://github.com/instance001/chatty-mini) und der [Datenschutzerklärung](https://instance001.github.io/privacy/chatty-mini.html). PromptQuorum hat die App nicht getestet.',
          },
        ],
      },
      overview: {
        id: 'what-is-chatty-mini',
        title: 'Was Chatty-mini ist',
        content: [
          'Chatty-mini wird bei Google Play als „Chatty-mini: Your Personal, Private AI Workspace" von Fractal Media Infrastructure angeboten, das auch eine [Entwickler-Website](https://instance001.github.io) betreibt.',
          'Das [README auf GitHub](https://github.com/instance001/chatty-mini) beschreibt eine im Hochformat ausgelegte Flutter-App für GGUF-Chat auf kleinen Telefonen: standardmäßig lokal, Cloud optional. Als Zielgröße nennt es Geräte wie das Samsung A21s.',
        ],
        note: 'GGUF ist ein Dateiformat für Sprachmodelle mit offenen Gewichten, die lokal laufen, etwa über llama.cpp. Das Repository enthält Quellcode von llama.cpp.',
      },
      whatItDoes: {
        id: 'what-it-does',
        title: 'Funktionen',
        items: [
          '**Integriertes lokales Modell.** Laut Play-Eintrag ist ein kleines Modell enthalten, das nach der Installation ohne Internet arbeitet.',
          '**Eigene GGUF-Dateien.** Import über die Android-Dateiauswahl und Zuweisung zu zwei Rollen, Main AI und Bookkeeper (Zusammenfassen und Gedächtnis).',
          '**Sandbox-Dateien.** Privater Arbeitsbereich für .md-, .txt- und .json-Dateien, die Sie exportieren können.',
          '**Charakterprofile.** Gespeicherte Systemprompts zum Umschalten.',
          '**Modellbewertung.** Die App stuft ein Modell für Ihr Telefon als Reasonable, Caution oder High Risk ein.',
          '**Optionale Cloud.** Sie hinterlegen einen API-Schlüssel; laut Entwickler gibt es keinen automatischen Cloud-Fallback.',
        ],
      },
      setup: {
        id: 'run-gguf-on-android',
        title: 'Ein GGUF-Modell ausführen',
        content: 'Die Schritte folgen dem [Benutzerhandbuch](https://github.com/instance001/chatty-mini/blob/main/docs/USER_MANUAL.md) im Repository. Handbuch und direkte APK (v1.0.0-b3, 15. August 2026) sind älter als das Play-Update mit integriertem Modell; mit der aktuellen Play-Version können Sie den Import daher voraussichtlich überspringen und direkt chatten.',
        numberedItems: [
          'Installieren Sie Chatty-mini über [Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini) oder die APK aus den [GitHub-Releases](https://github.com/instance001/chatty-mini/releases).',
          'Öffnen Sie die App und prüfen Sie, ob Speicher und Laufzeit als bereit angezeigt werden.',
          'Öffnen Sie die Modellverwaltung in der oberen Leiste und tippen Sie auf Import GGUF.',
          'Wählen Sie eine .gguf-Datei; die App kopiert sie in den privaten App-Speicher.',
          'Weisen Sie das Modell Main AI zu, optional ein weiteres dem Bookkeeper.',
          'Prüfen Sie die Modellbewertung. Bei High Risk nehmen Sie ein kleineres Modell.',
        ],
      },
      platform: {
        id: 'platform',
        title: 'Geräteanforderungen',
        itemHeadings: true,
        columns: [
          'Punkt',
          'Laut Quellen',
          'Nicht veröffentlicht',
        ],
        rows: [
          {
            Punkt: 'Prozessor',
            'Laut Quellen': 'Der Build zielt nur auf 64-Bit-ARM (arm64-v8a)',
            'Nicht veröffentlicht': 'Unterstützte Chips oder GPU-Nutzung',
          },
          {
            Punkt: 'Android-Version',
            'Laut Quellen': 'In den geprüften Quellen nicht genannt',
            'Nicht veröffentlicht': 'Mindestversion',
          },
          {
            Punkt: 'RAM',
            'Laut Quellen': 'Die App bewertet jedes Modell für Ihr Telefon',
            'Nicht veröffentlicht': 'Ein Mindestwert für RAM',
          },
          {
            Punkt: 'Speicherplatz',
            'Laut Quellen': 'Importierte Modelle landen im App-Speicher',
            'Nicht veröffentlicht': 'Größe der App samt Modell',
          },
          {
            Punkt: 'Tempo',
            'Laut Quellen': 'Das Handbuch rät auf kleinen Telefonen zu kleinen GGUF-Dateien',
            'Nicht veröffentlicht': 'Tokens pro Sekunde',
          },
        ],
      },
      unverified: {
        id: 'unverified',
        title: 'Datenschutz und Cloud-Nutzung',
        content: [
          'Laut [Datenschutzerklärung](https://instance001.github.io/privacy/chatty-mini.html) (gültig ab 17. Juli 2026) bleiben lokale GGUF-Chats und App-Dateien auf dem Gerät; es gibt kein Analyse-SDK und kein Konto.',
          'Wählen Sie ein Cloud-Modell, gehen Ihr Prompt und der zugehörige Kontext (etwa Zusammenfassungen oder Sandbox-Inhalte) direkt an diesen Anbieter. API-Schlüssel werden mit dem Android Keystore verschlüsselt gespeichert.',
          'Die App kann eine Meldung zu KI-Inhalten an den Entwickler senden, aber nur, wenn Sie eine Antwort auswählen, die Vorschau prüfen und auf Senden tippen.',
          'Bei Google Play erklärt der Entwickler, keine Daten zu erheben und keine zu teilen. Das sind Entwicklerangaben; PromptQuorum hat weder den Netzwerkverkehr geprüft noch den Code auditiert.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Chatty-mini und andere Android-Apps',
        itemHeadings: true,
        columns: [
          'App',
          'Quellcode und Lizenz',
          'Plattformen',
          'Modelle',
        ],
        rows: [
          {
            App: 'Chatty-mini',
            'Quellcode und Lizenz': 'Open Source, AGPLv3',
            Plattformen: 'Android',
            Modelle: 'Integriertes Modell, eigene GGUF-Dateien, optional Cloud',
          },
          {
            App: '[SmolChat](https://github.com/shubham0204/SmolChat-Android)',
            'Quellcode und Lizenz': 'Open Source, Apache 2.0',
            Plattformen: 'Android',
            Modelle: 'GGUF-Dateien über llama.cpp',
          },
          {
            App: '[OfflineLLM](https://github.com/jegly/OfflineLLM)',
            'Quellcode und Lizenz': 'Open Source, Apache 2.0 laut README',
            Plattformen: 'Android 13+',
            Modelle: 'Eigene GGUF; laut README ohne Internet-Berechtigung',
          },
          {
            App: '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            'Quellcode und Lizenz': 'Open Source, MIT',
            Plattformen: 'iPhone, iPad, Android',
            Modelle: 'GGUF-Dateien, etwa von Hugging Face',
          },
          {
            App: '[Loci](/de/power-local-llm/loci-ai-review-offline-local-ai)',
            'Quellcode und Lizenz': 'Kein öffentlicher Quellcode gefunden',
            Plattformen: 'iPhone, iPad, Android, Mac, Windows',
            Modelle: 'Kuratierte Auswahl; kein eigener GGUF-Import',
          },
          {
            App: '[Private LLM](/de/power-local-llm/private-llm-review)',
            'Quellcode und Lizenz': 'Kein öffentlicher Quellcode gefunden',
            Plattformen: 'iPhone, iPad, Mac',
            Modelle: 'Über 140 Modelle laut Entwickler',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Sie suchen eine kostenlose Open-Source-Chat-App für Android.** Code und Datenschutzerklärung sind einsehbar.',
          '**Sie möchten ohne Modellauswahl starten.** Laut Play-Eintrag ist eines enthalten.',
          '**Sie haben eigene GGUF-Dateien** und möchten getrennte Rollen für Chat und Gedächtnis.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Für wen nicht geeignet',
        items: [
          '**Sie brauchen iPhone, Mac oder Windows.** Gelistet ist nur Android.',
          '**Sie brauchen eine lange Erfolgsbilanz.** Die App ist klein und jung; das Repository entstand im Juli 2026.',
          '**Sie brauchen eine App ganz ohne Internetzugriff.** Chatty-mini fordert Internetzugriff für die optionale Cloud-Nutzung an.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Was ist Chatty-mini?',
            a: 'Eine kostenlose Android-App von Fractal Media Infrastructure, die GGUF-Modelle auf dem Telefon ausführt und optional Cloud-Anbieter nutzt. Paket-ID io.instance001.chatmini.',
          },
          {
            q: 'Ist Chatty-mini kostenlos?',
            a: 'Ja. Laut Google-Play-Eintrag ist die App vollständig kostenlos, ohne Werbung und In-App-Käufe. Ein Cloud-Anbieter kann die API-Nutzung berechnen.',
          },
          {
            q: 'Ist Chatty-mini Open Source?',
            a: 'Ja. Der Code liegt auf [GitHub](https://github.com/instance001/chatty-mini) unter der GNU Affero General Public License v3.0 (AGPLv3).',
          },
          {
            q: 'Funktioniert Chatty-mini offline?',
            a: 'Laut Entwickler arbeiten lokale Modelle nach der Installation ohne Internet. Cloud-Modelle brauchen eine Verbindung. PromptQuorum hat den Flugmodus nicht getestet.',
          },
          {
            q: 'Welche Modelle führt Chatty-mini aus?',
            a: 'GGUF-Dateien. Die Änderungshinweise im Play Store nennen ein mitgeliefertes SmolLM2-360M. Ob ein bestimmtes Modell läuft, hängt von Datei und Telefon ab.',
          },
          {
            q: 'Wie führe ich mit Chatty-mini ein GGUF-Modell auf Android aus?',
            a: 'Modellverwaltung öffnen, Import GGUF antippen, Datei wählen und Main AI zuweisen. Auf Telefonen mit wenig Speicher eignen sich kleine Modelle.',
          },
          {
            q: 'Gibt es Chatty-mini für iPhone oder iPad?',
            a: 'Es ist keine iOS- oder iPadOS-Version gelistet. Es handelt sich um eine Android-App.',
          },
          {
            q: 'Ist Chatty-mini privat?',
            a: 'Laut Datenschutzerklärung bleiben lokale Chats auf dem Gerät, und die Cloud wird nur bei Wahl eines Cloud-Modells genutzt. PromptQuorum hat das nicht selbst geprüft.',
          },
          {
            q: 'Wann wurde Chatty-mini zuletzt aktualisiert?',
            a: 'Google Play nennt den 15. September 2026. Der letzte Commit im Repository stammt vom 14. Oktober 2026.',
          },
          {
            q: 'Wo kann ich Chatty-mini herunterladen?',
            a: 'Bei [Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini) oder als APK aus den [GitHub-Releases](https://github.com/instance001/chatty-mini/releases). Das APK-Release v1.0.0-b3 ist vom 15. August 2026 und kann älter als die Play-Version sein.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Chatty-mini ist eine kleine, kostenlose Open-Source-App für GGUF-Chat auf dem Android-Telefon, mit veröffentlichter Datenschutzerklärung und optionaler Cloud unter Ihrer Kontrolle. Grenzen: kurze Geschichte, nur Android, keine veröffentlichten Angaben zu Mindest-RAM oder Tempo. PromptQuorum hat die App nicht getestet. Probieren Sie sie mit einem kleinen Modell aus und prüfen Sie vor sensiblen Inhalten den Abschnitt zur Datensicherheit.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Chatty-mini bei Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini): Beschreibung, Preis, Aktualisierungsdatum, Datensicherheit.',
          '[Chatty-mini auf GitHub](https://github.com/instance001/chatty-mini): README, Handbuch, Lizenz, Releases.',
          '[Datenschutzerklärung von Chatty-mini](https://instance001.github.io/privacy/chatty-mini.html): Datenverarbeitung und Cloud-Nutzung.',
          '[SmolChat](https://github.com/shubham0204/SmolChat-Android) und [OfflineLLM](https://github.com/jegly/OfflineLLM): READMEs für den Vergleich.',
          '[Loci im App Store](https://apps.apple.com/us/app/loci-private-local-ai/id6762100748) und [Private LLM](https://privatellm.app/en): Vergleich.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Loci-AI-Rezension](/de/power-local-llm/loci-ai-review-offline-local-ai): eine plattformübergreifende Alternative.',
          '[Die besten Apps für lokale LLMs auf Android](/de/power-local-llm/best-local-llm-apps-android-2026): der Android-Überblick.',
          '[Die besten mobilen LLM-Modelle](/de/power-local-llm/mobile-llm-models-phi4-gemma-smollm): welche Modelle aufs Telefon passen.',
          '[Lokale LLMs auf dem Tablet](/de/power-local-llm/run-ai-on-tablet-ipad-android): Tablet-Anleitung.',
          '[Verzeichnis für lokale LLM-Software](/de/directory): weitere Werkzeuge.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Chatty-mini-Rezension (2026): Privater, lokaler GGUF-Chat für Android',
      description:
        'Chatty-mini-Rezension: eine App im Hochformat, die GGUF-Modelle lokal auf Android ausführt. Was der Google-Play-Eintrag bestätigt, was nicht, und für wen sich die App eignet.',
      url: 'https://www.promptquorum.com/de/power-local-llm/chatty-mini-review',
      inLanguage: 'de',
      datePublished: '2026-09-04',
      dateModified: '2026-12-13',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Android-Nutzer, die lokale, GGUF-basierte KI-Chat-Apps bewerten' },
      about: [
        { '@type': 'Thing', name: 'Chatty-mini' },
        { '@type': 'Thing', name: 'GGUF' },
        { '@type': 'Thing', name: 'Android' },
        { '@type': 'Thing', name: 'Local LLM' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/de/power-local-llm/chatty-mini-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Start', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/de/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Chatty-mini-Rezension (2026)', item: 'https://www.promptquorum.com/de/power-local-llm/chatty-mini-review' },
      ],
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chatty-mini-review-hero-fr.webp',
    title: 'Chatty-mini: test — chat GGUF privé et local sur Android',
    seoTitle: 'Chatty-mini: test du chat GGUF local sur Android',
    intro: 'Chatty-mini est une application Android gratuite de Fractal Media Infrastructure qui exécute des modèles GGUF sur le téléphone. Sa [fiche Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini), mise à jour le 15 septembre 2026, indique qu\'un modèle local est inclus, qu\'aucun compte n\'est requis, qu\'il n\'y a ni publicité ni achat intégré, et que l\'IA dans le cloud est facultative avec votre propre clé API. Le code source est sur [GitHub](https://github.com/instance001/chatty-mini) sous AGPLv3 (dernier commit le 14 octobre 2026). PromptQuorum n\'a pas testé l\'application ; ce test s\'appuie sur la fiche, le dépôt et la politique de confidentialité.',
    metaDescription: 'Test de Chatty-mini : une application Android en mode portrait qui exécute des modèles GGUF localement pour un chat privé et hors ligne. Ce que la fiche Google Play confirme, ce qu\'elle ne confirme pas, et pour qui elle convient.',
    twitterDescription: 'Chatty-mini : application Android gratuite sous AGPLv3 pour le chat GGUF sur l\'appareil, cloud facultatif avec votre clé API. D\'après des sources publiques.',
    audience: 'Utilisateurs Android évaluant une petite application de chat IA locale, développée de façon indépendante, face à des alternatives mieux documentées comme Loci, Private LLM ou PocketPal AI.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Test de Chatty-mini',
    targetKeywords: [
      'chatty-mini test',
      'chatty-mini android',
      'chatty-mini gguf',
      'chatty-mini ia locale',
      'chatty-mini ia privée',
      'chatty-mini chat hors ligne',
      'application chat gguf android',
      'espace de travail ia local android',
    ],
    current_models_mentioned: [
      'SmolLM2-360M',
    ],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**Chatty-mini est une application Android gratuite et open source de Fractal Media Infrastructure qui exécute des modèles GGUF sur votre téléphone.** Selon la [fiche Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini), un modèle intégré fonctionne sans internet, vous pouvez importer vos propres fichiers GGUF, et les fournisseurs cloud ne servent que si vous les configurez avec votre clé API.',
    quickAnswerTop: {
      fr: {
        question: 'Chatty-mini vaut-elle le coup pour un chat IA hors ligne sur Android ?',
        answer: 'À essayer si vous voulez une application Android gratuite et open source (AGPLv3) qui exécute des modèles GGUF sur le téléphone. La fiche Play indique qu\'un petit modèle est inclus. Le cloud est facultatif, avec votre clé API. PromptQuorum ne l\'a pas testée.',
        bullets: [
          'Android uniquement ; aucune version iOS ou de bureau n\'est listée.',
          'Gratuite, sans publicité ni achat intégré, selon la fiche Play.',
          'Code source sous AGPLv3 sur [GitHub](https://github.com/instance001/chatty-mini).',
          'Locale par défaut ; cloud facultatif avec votre propre clé API.',
          'PromptQuorum n\'a pas testé la vitesse, la qualité des réponses ni le comportement en matière de vie privée.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Ce qu\'est Chatty-mini',
        anchor: 'what-is-chatty-mini',
      },
      {
        label: 'Fonctionnalités',
        anchor: 'what-it-does',
      },
      {
        label: 'Exécuter un modèle GGUF',
        anchor: 'run-gguf-on-android',
      },
      {
        label: 'Configuration de l\'appareil',
        anchor: 'platform',
      },
      {
        label: 'Vie privée et usage du cloud',
        anchor: 'unverified',
      },
      {
        label: 'Chatty-mini face à d\'autres applications',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Pour qui',
        anchor: 'who-should-use',
      },
      {
        label: 'Pour qui ce n\'est pas adapté',
        anchor: 'who-should-not-use',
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
        label: 'Lectures complémentaires',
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
            text: 'Chatty-mini est une application Android gratuite sous AGPLv3, de Fractal Media Infrastructure, qui exécute des modèles GGUF sur le téléphone et peut utiliser le cloud avec votre clé API.',
          },
          {
            type: 'plain-terms',
            text: 'C\'est une application de chat dont le modèle d\'IA peut tourner sur votre téléphone plutôt que sur un serveur. Le développeur publie le code et une politique de confidentialité. Vous pouvez aussi brancher un service cloud, mais seulement en le configurant vous-même.',
          },
        ],
        items: [
          'Application Android, identifiant io.instance001.chatmini, publiée par Fractal Media Infrastructure.',
          'Modèle local intégré (SmolLM2-360M, selon les notes de version Play) et import de vos fichiers GGUF.',
          'Gratuite, sans publicité, sans achat intégré, sans compte, selon la fiche Play.',
          'Code source sur GitHub sous AGPLv3.',
          'Cloud facultatif : OpenAI, Anthropic, Gemini, xAI, DeepSeek ou un point d\'accès compatible OpenAI.',
          'Mise à jour sur Google Play le 15 septembre 2026 ; dernier commit du dépôt le 14 octobre 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Les faits proviennent de la [fiche Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini), du [dépôt GitHub](https://github.com/instance001/chatty-mini) et de la [politique de confidentialité](https://instance001.github.io/privacy/chatty-mini.html). PromptQuorum n\'a pas testé l\'application.',
          },
        ],
      },
      overview: {
        id: 'what-is-chatty-mini',
        title: 'Ce qu\'est Chatty-mini',
        content: [
          'Chatty-mini figure sur Google Play sous le nom « Chatty-mini: Your Personal, Private AI Workspace », publiée par Fractal Media Infrastructure, qui tient aussi un [site développeur](https://instance001.github.io).',
          'Le [README GitHub](https://github.com/instance001/chatty-mini) décrit une application Flutter en mode portrait pour le chat GGUF sur de petits téléphones : locale par défaut, cloud facultatif. Il cite des appareils comme le Samsung A21s comme cible.',
        ],
        note: 'GGUF est un format de fichier pour des modèles de langage à poids ouverts exécutés en local, par exemple via llama.cpp. Le dépôt contient le code source de llama.cpp.',
      },
      whatItDoes: {
        id: 'what-it-does',
        title: 'Fonctionnalités',
        items: [
          '**Modèle local intégré.** La fiche Play indique qu\'un petit modèle est inclus et fonctionne sans internet après installation.',
          '**Vos fichiers GGUF.** Import par le sélecteur de fichiers Android et affectation à deux rôles, Main AI et Bookkeeper (résumés et mémoire).',
          '**Fichiers sandbox.** Espace privé pour des fichiers .md, .txt et .json, exportables.',
          '**Profils de personnage.** Prompts système enregistrés, interchangeables.',
          '**Évaluation du modèle.** L\'application classe un modèle Reasonable, Caution ou High Risk pour votre téléphone.',
          '**Cloud facultatif.** Vous ajoutez une clé API ; selon le développeur, aucun basculement automatique vers le cloud.',
        ],
      },
      setup: {
        id: 'run-gguf-on-android',
        title: 'Exécuter un modèle GGUF',
        content: 'Les étapes suivent le [manuel utilisateur](https://github.com/instance001/chatty-mini/blob/main/docs/USER_MANUAL.md) du dépôt. Le manuel et l\'APK directe (v1.0.0-b3, 15 août 2026) précèdent la mise à jour Play qui a ajouté un modèle intégré : avec la version Play actuelle, vous pouvez probablement sauter l\'import et discuter directement.',
        numberedItems: [
          'Installez Chatty-mini depuis [Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini), ou l\'APK depuis les [releases GitHub](https://github.com/instance001/chatty-mini/releases).',
          'Ouvrez l\'application et vérifiez que le stockage et le moteur sont prêts.',
          'Ouvrez l\'inventaire des modèles dans la barre du haut et touchez Import GGUF.',
          'Choisissez un fichier .gguf ; l\'application le copie dans son stockage privé.',
          'Affectez-le à Main AI, et éventuellement un autre modèle à Bookkeeper.',
          'Regardez l\'évaluation du modèle. Si elle indique High Risk, prenez un modèle plus petit.',
        ],
      },
      platform: {
        id: 'platform',
        title: 'Configuration de l\'appareil',
        itemHeadings: true,
        columns: [
          'Point',
          'Ce que disent les sources',
          'Non publié',
        ],
        rows: [
          {
            Point: 'Processeur',
            'Ce que disent les sources': 'La compilation vise uniquement l\'ARM 64 bits (arm64-v8a)',
            'Non publié': 'Puces prises en charge ou usage du GPU',
          },
          {
            Point: 'Version d\'Android',
            'Ce que disent les sources': 'Non indiquée dans les sources consultées',
            'Non publié': 'Version minimale',
          },
          {
            Point: 'RAM',
            'Ce que disent les sources': 'L\'application évalue chaque modèle pour votre téléphone',
            'Non publié': 'Un minimum de RAM',
          },
          {
            Point: 'Stockage',
            'Ce que disent les sources': 'Les modèles importés sont copiés dans l\'application',
            'Non publié': 'Taille de l\'application avec modèle',
          },
          {
            Point: 'Vitesse',
            'Ce que disent les sources': 'Le manuel conseille de petits GGUF sur les petits téléphones',
            'Non publié': 'Tokens par seconde',
          },
        ],
      },
      unverified: {
        id: 'unverified',
        title: 'Vie privée et usage du cloud',
        content: [
          'Selon la [politique de confidentialité](https://instance001.github.io/privacy/chatty-mini.html) (en vigueur le 17 juillet 2026), les chats GGUF locaux et les fichiers restent sur l\'appareil, sans SDK d\'analyse ni compte.',
          'Si vous choisissez un modèle cloud, votre prompt et le contexte associé (résumés, contenu sandbox) partent directement chez ce fournisseur. Les clés API sont chiffrées avec Android Keystore.',
          'L\'application peut envoyer au développeur un signalement de contenu IA, mais seulement si vous choisissez une réponse, relisez l\'aperçu et appuyez sur Envoyer.',
          'Sur Google Play, le développeur déclare ne collecter ni partager aucune donnée. Ce sont ses déclarations ; PromptQuorum n\'a ni inspecté le trafic réseau ni audité le code.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Chatty-mini face à d\'autres applications',
        itemHeadings: true,
        columns: [
          'Application',
          'Code et licence',
          'Plateformes',
          'Modèles',
        ],
        rows: [
          {
            Application: 'Chatty-mini',
            'Code et licence': 'Open source, AGPLv3',
            Plateformes: 'Android',
            Modèles: 'Modèle intégré, vos GGUF, cloud facultatif',
          },
          {
            Application: '[SmolChat](https://github.com/shubham0204/SmolChat-Android)',
            'Code et licence': 'Open source, Apache 2.0',
            Plateformes: 'Android',
            Modèles: 'Fichiers GGUF via llama.cpp',
          },
          {
            Application: '[OfflineLLM](https://github.com/jegly/OfflineLLM)',
            'Code et licence': 'Open source, Apache 2.0 selon le README',
            Plateformes: 'Android 13+',
            Modèles: 'Vos GGUF ; aucune permission internet selon le README',
          },
          {
            Application: '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            'Code et licence': 'Open source, MIT',
            Plateformes: 'iPhone, iPad, Android',
            Modèles: 'Fichiers GGUF, par exemple de Hugging Face',
          },
          {
            Application: '[Loci](/fr/power-local-llm/loci-ai-review-offline-local-ai)',
            'Code et licence': 'Aucun code public trouvé',
            Plateformes: 'iPhone, iPad, Android, Mac, Windows',
            Modèles: 'Bibliothèque choisie ; pas d\'import GGUF',
          },
          {
            Application: '[Private LLM](/fr/power-local-llm/private-llm-review)',
            'Code et licence': 'Aucun code public trouvé',
            Plateformes: 'iPhone, iPad, Mac',
            Modèles: 'Plus de 140 modèles selon le développeur',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Vous voulez une application de chat Android gratuite et open source.** Code et politique de confidentialité sont consultables.',
          '**Vous voulez commencer sans choisir de modèle.** La fiche Play indique qu\'un modèle est inclus.',
          '**Vous avez vos fichiers GGUF** et voulez des rôles séparés pour le chat et la mémoire.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Pour qui ce n\'est pas adapté',
        items: [
          '**Il vous faut iPhone, Mac ou Windows.** Seul Android est listé.',
          '**Il vous faut un historique éprouvé.** L\'application est petite et récente ; le dépôt date de juillet 2026.',
          '**Il vous faut une application sans aucun accès internet.** Chatty-mini demande l\'accès internet pour le cloud facultatif.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Qu\'est-ce que Chatty-mini ?',
            a: 'Une application Android gratuite de Fractal Media Infrastructure qui exécute des modèles GGUF sur le téléphone, avec des fournisseurs cloud facultatifs. Identifiant io.instance001.chatmini.',
          },
          {
            q: 'Chatty-mini est-elle gratuite ?',
            a: 'Oui. La fiche Google Play la présente comme entièrement gratuite, sans publicité ni achat intégré. Un fournisseur cloud peut facturer l\'usage de son API.',
          },
          {
            q: 'Chatty-mini est-elle open source ?',
            a: 'Oui. Le code est sur [GitHub](https://github.com/instance001/chatty-mini) sous licence GNU Affero General Public License v3.0 (AGPLv3).',
          },
          {
            q: 'Chatty-mini fonctionne-t-elle hors ligne ?',
            a: 'Selon le développeur, les modèles locaux fonctionnent sans internet après installation. Le cloud exige une connexion. PromptQuorum n\'a pas testé le mode avion.',
          },
          {
            q: 'Quels modèles Chatty-mini exécute-t-elle ?',
            a: 'Des fichiers GGUF. Les notes de version Play citent un SmolLM2-360M intégré. La compatibilité d\'un modèle dépend du fichier et de votre téléphone.',
          },
          {
            q: 'Comment exécuter un modèle GGUF sur Android avec Chatty-mini ?',
            a: 'Ouvrez l\'inventaire des modèles, touchez Import GGUF, choisissez le fichier et affectez-le à Main AI. Préférez de petits modèles si la mémoire est limitée.',
          },
          {
            q: 'Chatty-mini existe-t-elle sur iPhone ou iPad ?',
            a: 'Aucune version iOS ou iPadOS n\'est listée. C\'est une application Android.',
          },
          {
            q: 'Chatty-mini respecte-t-elle la vie privée ?',
            a: 'La politique indique que les chats locaux restent sur l\'appareil et que le cloud ne sert que si vous choisissez un modèle cloud. PromptQuorum ne l\'a pas vérifié lui-même.',
          },
          {
            q: 'Quand Chatty-mini a-t-elle été mise à jour ?',
            a: 'Google Play affiche le 15 septembre 2026. Le dernier commit du dépôt date du 14 octobre 2026.',
          },
          {
            q: 'Où télécharger Chatty-mini ?',
            a: 'Sur [Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini) ou en APK depuis les [releases GitHub](https://github.com/instance001/chatty-mini/releases). La release APK v1.0.0-b3 date du 15 août 2026 et peut être antérieure à la version Play.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Chatty-mini est une petite application Android gratuite et open source pour discuter avec des modèles GGUF sur le téléphone, avec une politique de confidentialité publiée et un cloud facultatif sous votre contrôle. Limites : histoire courte, Android seulement, aucun chiffre publié sur la RAM minimale ni la vitesse. PromptQuorum ne l\'a pas testée. Essayez-la avec un petit modèle et consultez la section Sécurité des données avant tout contenu sensible.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Chatty-mini sur Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini) : description, prix, date de mise à jour, sécurité des données.',
          '[Chatty-mini sur GitHub](https://github.com/instance001/chatty-mini) : README, manuel, licence, releases.',
          '[Politique de confidentialité de Chatty-mini](https://instance001.github.io/privacy/chatty-mini.html) : données et usage du cloud.',
          '[SmolChat](https://github.com/shubham0204/SmolChat-Android) et [OfflineLLM](https://github.com/jegly/OfflineLLM) : README utilisés pour la comparaison.',
          '[Loci sur l\'App Store](https://apps.apple.com/us/app/loci-private-local-ai/id6762100748) et [Private LLM](https://privatellm.app/en) : comparaison.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Test de Loci AI](/fr/power-local-llm/loci-ai-review-offline-local-ai) : une alternative multiplateforme.',
          '[Les meilleures applications de LLM locaux sur Android](/fr/power-local-llm/best-local-llm-apps-android-2026) : le tour d\'horizon Android.',
          '[Les meilleurs modèles LLM mobiles](/fr/power-local-llm/mobile-llm-models-phi4-gemma-smollm) : quels modèles tiennent sur un téléphone.',
          '[LLM local sur tablette](/fr/power-local-llm/run-ai-on-tablet-ipad-android) : guide tablette.',
          '[Annuaire des logiciels de LLM locaux](/fr/directory) : d\'autres outils.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Chatty-mini : test (2026) — chat GGUF privé et local sur Android',
      description:
        'Test de Chatty-mini : une application Android en mode portrait qui exécute des modèles GGUF localement pour un chat privé et hors ligne. Ce que la fiche Google Play confirme, ce qu\'elle ne confirme pas, et pour qui elle convient.',
      url: 'https://www.promptquorum.com/fr/power-local-llm/chatty-mini-review',
      inLanguage: 'fr',
      datePublished: '2026-09-04',
      dateModified: '2026-12-13',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Utilisateurs Android évaluant des applications de chat IA locales basées sur GGUF' },
      about: [
        { '@type': 'Thing', name: 'Chatty-mini' },
        { '@type': 'Thing', name: 'GGUF' },
        { '@type': 'Thing', name: 'Android' },
        { '@type': 'Thing', name: 'Local LLM' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/fr/power-local-llm/chatty-mini-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/fr/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Chatty-mini : test (2026)', item: 'https://www.promptquorum.com/fr/power-local-llm/chatty-mini-review' },
      ],
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chatty-mini-review-hero-ja.webp',
    title: 'Chatty-mini レビュー:Android向けプライベート・ローカルGGUFチャット',
    seoTitle: 'Chatty-mini レビュー:AndroidのローカルGGUFチャット',
    intro: 'Chatty-miniは、Fractal Media Infrastructureが提供する無料のAndroidアプリで、GGUFモデルをスマートフォン上で実行します。2026年9月15日更新の[Google Play掲載情報](https://play.google.com/store/apps/details?id=io.instance001.chatmini)によると、ローカルモデルを同梱し、アカウントは不要で、広告もアプリ内課金もなく、クラウドAIは自分のAPIキーを使う任意機能です。ソースコードはAGPLv3で[GitHub](https://github.com/instance001/chatty-mini)に公開されています(最終コミットは2026年10月14日)。PromptQuorumはこのアプリを検証していません。本レビューは掲載情報、リポジトリ、プライバシーポリシーに基づきます。',
    metaDescription: 'Chatty-miniレビュー:GGUFモデルを端末上でローカル実行し、プライベートでオフラインのチャットを可能にする縦向き対応Androidアプリ。Google Playの掲載情報が確認していること、していないこと、向いているユーザーを解説。',
    twitterDescription: 'Chatty-mini:端末上でGGUFチャットができる無料のAGPLv3 Androidアプリ。自分のAPIキーでクラウドも任意で利用可能。公開情報に基づく解説。',
    audience: 'Loci、Private LLM、PocketPal AIといったドキュメントの充実した代替アプリと比較しながら、小規模で独立開発されたローカルAIチャットアプリを検討しているAndroidユーザー。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Chatty-mini レビュー',
    targetKeywords: [
      'chatty-mini レビュー',
      'chatty-mini android',
      'chatty-mini gguf',
      'chatty-mini ローカルai',
      'chatty-mini プライベートai',
      'chatty-mini オフラインチャット',
      'gguf チャットアプリ android',
      'ローカルai ワークスペース android',
    ],
    current_models_mentioned: [
      'SmolLM2-360M',
    ],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**Chatty-miniは、Fractal Media Infrastructureによる無料のオープンソースAndroidアプリで、GGUFモデルをスマートフォン上で実行します。**[Google Play掲載情報](https://play.google.com/store/apps/details?id=io.instance001.chatmini)によると、同梱モデルはインターネットなしで動作し、自分のGGUFファイルも取り込めます。クラウド事業者は、自分のAPIキーで設定した場合にのみ使われます。',
    quickAnswerTop: {
      ja: {
        question: 'AndroidのオフラインAIチャットにChatty-miniは導入する価値がありますか?',
        answer: 'GGUFモデルをスマートフォン上で動かす、無料のオープンソース(AGPLv3)Androidアプリを探しているなら試す価値があります。Playの掲載情報では小型モデルが同梱されています。クラウドは任意で、自分のAPIキーが必要です。PromptQuorumは未検証です。',
        bullets: [
          'Androidのみ。iOS版やデスクトップ版の掲載はありません。',
          '掲載情報によれば無料で、広告もアプリ内課金もありません。',
          'ソースコードはAGPLv3で[GitHub](https://github.com/instance001/chatty-mini)に公開。',
          '標準はローカル動作。クラウドは自分のAPIキーを使う任意機能。',
          'PromptQuorumは速度、回答品質、プライバシー挙動を検証していません。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: 'クイックアンサー',
        anchor: 'quick-answer',
      },
      {
        label: 'Chatty-miniとは',
        anchor: 'what-is-chatty-mini',
      },
      {
        label: '主な機能',
        anchor: 'what-it-does',
      },
      {
        label: 'GGUFモデルの実行方法',
        anchor: 'run-gguf-on-android',
      },
      {
        label: '必要な端末環境',
        anchor: 'platform',
      },
      {
        label: 'プライバシーとクラウド利用',
        anchor: 'unverified',
      },
      {
        label: '他のAndroidアプリとの比較',
        anchor: 'vs-alternatives',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '向いていない人',
        anchor: 'who-should-not-use',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: '総評',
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
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Chatty-miniは、Fractal Media Infrastructureによる無料のAGPLv3 Androidアプリで、GGUFモデルを端末上で動かし、任意で自分のAPIキーによるクラウドAIも使えます。',
          },
          {
            type: 'plain-terms',
            text: 'AIモデルをサーバーではなく自分のスマートフォンで動かせるチャットアプリです。開発元はソースコードとプライバシーポリシーを公開しています。クラウドサービスも接続できますが、自分で設定した場合に限られます。',
          },
        ],
        items: [
          'パッケージIDはio.instance001.chatmini。発行元はFractal Media Infrastructure。',
          'ローカルモデルを同梱(Playの更新内容ではSmolLM2-360M)。自分のGGUFファイルも取り込み可能。',
          '掲載情報によれば無料で、広告、アプリ内課金、アカウントなし。',
          'ソースコードはGitHubでAGPLv3公開。',
          '任意のクラウド:OpenAI、Anthropic、Gemini、xAI、DeepSeek、またはOpenAI互換の独自エンドポイント。',
          'Google Playの更新は2026年9月15日、リポジトリの最終コミットは2026年10月14日。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本記事の情報は[Google Play掲載情報](https://play.google.com/store/apps/details?id=io.instance001.chatmini)、[GitHubリポジトリ](https://github.com/instance001/chatty-mini)、[プライバシーポリシー](https://instance001.github.io/privacy/chatty-mini.html)に基づきます。PromptQuorumはこのアプリを検証していません。',
          },
        ],
      },
      overview: {
        id: 'what-is-chatty-mini',
        title: 'Chatty-miniとは',
        content: [
          'Chatty-miniはGoogle Playで「Chatty-mini: Your Personal, Private AI Workspace」としてFractal Media Infrastructureから公開されています。同社は[開発元サイト](https://instance001.github.io)も運営しています。',
          '[GitHubのREADME](https://github.com/instance001/chatty-mini)では、小型スマートフォン向けの縦向きFlutterアプリと説明されています。標準はローカル推論で、クラウドは任意です。想定端末としてSamsung A21sなどが挙げられています。',
        ],
        note: 'GGUFは、llama.cppなどでローカル実行するオープンウェイト言語モデル向けのファイル形式です。リポジトリにはllama.cppのソースコードが含まれています。',
      },
      whatItDoes: {
        id: 'what-it-does',
        title: '主な機能',
        items: [
          '**同梱のローカルモデル。** 掲載情報によれば小型モデルが付属し、インストール後はインターネットなしで動作します。',
          '**自分のGGUFファイル。** Androidのファイル選択で取り込み、Main AIとBookkeeper(要約・記憶用)の2つの役割に割り当てます。',
          '**サンドボックス。** .md、.txt、.jsonファイルを扱う非公開の作業領域で、書き出しもできます。',
          '**キャラクタープロファイル。** 保存したシステムプロンプトを切り替えられます。',
          '**モデルの適合表示。** 端末に対してReasonable、Caution、High Riskの判定が表示されます。',
          '**任意のクラウド。** APIキーを登録して使います。開発元によれば自動でクラウドに切り替わることはありません。',
        ],
      },
      setup: {
        id: 'run-gguf-on-android',
        title: 'GGUFモデルの実行方法',
        content: '以下の手順はリポジトリの[ユーザーマニュアル](https://github.com/instance001/chatty-mini/blob/main/docs/USER_MANUAL.md)に沿っています。マニュアルと直接配布のAPK(v1.0.0-b3、2026年8月15日)は、モデル同梱を追加したPlay版の更新より前のものです。現行のPlay版では、取り込みを省いてすぐ会話を始められる可能性があります。',
        numberedItems: [
          '[Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini)からインストールするか、[GitHubのリリース](https://github.com/instance001/chatty-mini/releases)のAPKを使います。',
          'アプリを開き、ストレージとランタイムが準備完了と表示されることを確認します。',
          '上部バーのモデル一覧を開き、Import GGUFをタップします。',
          '.ggufファイルを選ぶと、アプリの非公開ストレージにコピーされます。',
          'Main AIに割り当てます。必要に応じてBookkeeperに別のモデルを割り当てます。',
          '適合表示を確認します。High Riskなら、より小さいモデルを使います。',
        ],
      },
      platform: {
        id: 'platform',
        title: '必要な端末環境',
        itemHeadings: true,
        columns: [
          '項目',
          '情報源の記載',
          '未公表',
        ],
        rows: [
          {
            '項目': 'プロセッサ',
            '情報源の記載': 'ビルド対象は64ビットARM(arm64-v8a)のみ',
            '未公表': '対応チップやGPU利用',
          },
          {
            '項目': 'Androidバージョン',
            '情報源の記載': '確認した情報源には記載なし',
            '未公表': '最低バージョン',
          },
          {
            '項目': 'RAM',
            '情報源の記載': 'モデルごとに端末との適合を表示',
            '未公表': '最低RAM容量',
          },
          {
            '項目': 'ストレージ',
            '情報源の記載': '取り込んだモデルはアプリ内にコピー',
            '未公表': 'モデル込みのアプリ容量',
          },
          {
            '項目': '速度',
            '情報源の記載': 'マニュアルは小型端末では小さいGGUFを推奨',
            '未公表': '毎秒のトークン数',
          },
        ],
      },
      unverified: {
        id: 'unverified',
        title: 'プライバシーとクラウド利用',
        content: [
          '[プライバシーポリシー](https://instance001.github.io/privacy/chatty-mini.html)(2026年7月17日発効)によると、ローカルGGUFの会話とアプリのファイルは端末に残り、解析SDKもアカウントもありません。',
          'クラウドモデルを選ぶと、プロンプトと関連する文脈(要約やサンドボックスの内容など)がその事業者に直接送られます。APIキーはAndroid Keystoreで暗号化して保存されます。',
          'AIの回答を開発元へ報告できますが、回答を選び、プレビューを確認して送信ボタンを押した場合に限られます。',
          'Google Playで開発元は、データの収集も共有もしないと申告しています。これは開発元の申告であり、PromptQuorumは通信内容の調査もコード監査もしていません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '他のAndroidアプリとの比較',
        itemHeadings: true,
        columns: [
          'アプリ',
          'ソースとライセンス',
          '対応OS',
          'モデル',
        ],
        rows: [
          {
            'アプリ': 'Chatty-mini',
            'ソースとライセンス': 'オープンソース、AGPLv3',
            '対応OS': 'Android',
            'モデル': '同梱モデル、自分のGGUF、任意のクラウド',
          },
          {
            'アプリ': '[SmolChat](https://github.com/shubham0204/SmolChat-Android)',
            'ソースとライセンス': 'オープンソース、Apache 2.0',
            '対応OS': 'Android',
            'モデル': 'llama.cppでGGUFを実行',
          },
          {
            'アプリ': '[OfflineLLM](https://github.com/jegly/OfflineLLM)',
            'ソースとライセンス': 'オープンソース、READMEではApache 2.0',
            '対応OS': 'Android 13以降',
            'モデル': '自分のGGUF。READMEではネット権限なし',
          },
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            'ソースとライセンス': 'オープンソース、MIT',
            '対応OS': 'iPhone、iPad、Android',
            'モデル': 'Hugging FaceなどのGGUF',
          },
          {
            'アプリ': '[Loci](/ja/power-local-llm/loci-ai-review-offline-local-ai)',
            'ソースとライセンス': '公開ソースは未確認',
            '対応OS': 'iPhone、iPad、Android、Mac、Windows',
            'モデル': '厳選ライブラリ。GGUF取り込み不可',
          },
          {
            'アプリ': '[Private LLM](/ja/power-local-llm/private-llm-review)',
            'ソースとライセンス': '公開ソースは未確認',
            '対応OS': 'iPhone、iPad、Mac',
            'モデル': '開発元によれば140種類以上',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**無料のオープンソースAndroidチャットアプリを探している人。** コードとプライバシーポリシーを確認できます。',
          '**モデル選びをせずに始めたい人。** 掲載情報によればモデルが同梱されています。',
          '**自分のGGUFファイルがあり**、会話用と記憶用の役割を分けたい人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '向いていない人',
        items: [
          '**iPhone、Mac、Windowsが必要な人。** 掲載はAndroidのみです。',
          '**長い実績を重視する人。** 小規模で新しいアプリで、リポジトリは2026年7月に作成されました。',
          '**インターネット接続が一切できないアプリを求める人。** 任意のクラウド利用のためにインターネット権限を要求します。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Chatty-miniとは何ですか?',
            a: 'Fractal Media Infrastructureの無料Androidアプリで、GGUFモデルを端末上で実行し、クラウド事業者も任意で使えます。パッケージIDはio.instance001.chatminiです。',
          },
          {
            q: 'Chatty-miniは無料ですか?',
            a: 'はい。Google Playの掲載情報では完全無料で、広告もアプリ内課金もありません。クラウドを使う場合は事業者のAPI料金がかかることがあります。',
          },
          {
            q: 'Chatty-miniはオープンソースですか?',
            a: 'はい。[GitHub](https://github.com/instance001/chatty-mini)でGNU Affero General Public License v3.0(AGPLv3)として公開されています。',
          },
          {
            q: 'Chatty-miniはオフラインで使えますか?',
            a: '開発元によれば、ローカルモデルはインストール後インターネットなしで動作します。クラウドには接続が必要です。PromptQuorumは機内モードでの検証をしていません。',
          },
          {
            q: 'どのモデルが動きますか?',
            a: 'GGUFファイルです。Playの更新内容には同梱のSmolLM2-360Mが記載されています。特定のモデルが動くかはファイルと端末次第です。',
          },
          {
            q: 'AndroidでGGUFモデルを実行するには?',
            a: 'モデル一覧を開き、Import GGUFでファイルを選んでMain AIに割り当てます。メモリが少ない端末では小さいモデルが適しています。',
          },
          {
            q: 'iPhoneやiPadで使えますか?',
            a: 'iOS版やiPadOS版の掲載はありません。Androidアプリです。',
          },
          {
            q: 'プライバシーは守られますか?',
            a: 'ポリシーによれば、ローカルの会話は端末に残り、クラウドはクラウドモデルを選んだ場合にのみ使われます。PromptQuorum自身は検証していません。',
          },
          {
            q: '最終更新はいつですか?',
            a: 'Google Playの表示は2026年9月15日です。リポジトリの最終コミットは2026年10月14日です。',
          },
          {
            q: 'どこからダウンロードできますか?',
            a: '[Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini)、または[GitHubのリリース](https://github.com/instance001/chatty-mini/releases)のAPKです。APK版v1.0.0-b3は2026年8月15日のもので、Play版より古い可能性があります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Chatty-miniは、スマートフォン上でGGUFモデルと会話できる小規模な無料オープンソースのAndroidアプリです。プライバシーポリシーを公開し、クラウドは自分で選んだ場合のみ使います。一方で実績は短く、Androidのみで、最低RAMや速度の数値は公表されていません。PromptQuorumは検証していません。小さいモデルで試し、機密情報を扱う前にデータセーフティ欄を確認してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Google PlayのChatty-mini](https://play.google.com/store/apps/details?id=io.instance001.chatmini):説明、価格、更新日、データセーフティ。',
          '[GitHubのChatty-mini](https://github.com/instance001/chatty-mini):README、マニュアル、ライセンス、リリース。',
          '[Chatty-miniのプライバシーポリシー](https://instance001.github.io/privacy/chatty-mini.html):データの扱いとクラウド利用。',
          '[SmolChat](https://github.com/shubham0204/SmolChat-Android)と[OfflineLLM](https://github.com/jegly/OfflineLLM):比較に使ったREADME。',
          '[App StoreのLoci](https://apps.apple.com/us/app/loci-private-local-ai/id6762100748)と[Private LLM](https://privatellm.app/en):比較。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Loci AIレビュー](/ja/power-local-llm/loci-ai-review-offline-local-ai):複数OS対応の代替アプリ。',
          '[Android向けローカルLLMアプリ](/ja/power-local-llm/best-local-llm-apps-android-2026):Androidアプリのまとめ。',
          '[モバイル向けLLMモデル](/ja/power-local-llm/mobile-llm-models-phi4-gemma-smollm):スマートフォンで動くモデル。',
          '[タブレットでローカルLLM](/ja/power-local-llm/run-ai-on-tablet-ipad-android):タブレット向けガイド。',
          '[ローカルLLMソフトウェア一覧](/ja/directory):その他のツール。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Chatty-mini レビュー(2026年):Android向けプライベート・ローカルGGUFチャット',
      description:
        'Chatty-miniレビュー:GGUFモデルを端末上でローカル実行し、プライベートでオフラインのチャットを可能にする縦向き対応Androidアプリ。Google Playの掲載情報が確認していること、していないこと、向いているユーザーを解説。',
      url: 'https://www.promptquorum.com/ja/power-local-llm/chatty-mini-review',
      inLanguage: 'ja',
      datePublished: '2026-09-04',
      dateModified: '2026-12-13',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'ローカルでGGUFベースのAIチャットアプリを評価しているAndroidユーザー' },
      about: [
        { '@type': 'Thing', name: 'Chatty-mini' },
        { '@type': 'Thing', name: 'GGUF' },
        { '@type': 'Thing', name: 'Android' },
        { '@type': 'Thing', name: 'Local LLM' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/ja/power-local-llm/chatty-mini-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ホーム', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/ja/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Chatty-mini レビュー(2026年)', item: 'https://www.promptquorum.com/ja/power-local-llm/chatty-mini-review' },
      ],
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chatty-mini-review-hero-zh.webp',
    title: 'Chatty-mini 评测:Android 上的私密本地 GGUF 聊天应用',
    seoTitle: 'Chatty-mini 评测:Android 本地 GGUF 聊天应用',
    intro: 'Chatty-mini 是 Fractal Media Infrastructure 推出的免费 Android 应用,在手机上运行 GGUF 模型。据 2026年9月15日更新的 [Google Play 页面](https://play.google.com/store/apps/details?id=io.instance001.chatmini),它内置一个本地模型,无需账号,没有广告和应用内购买,云端 AI 为可选功能,需使用你自己的 API 密钥。源代码以 AGPLv3 发布在 [GitHub](https://github.com/instance001/chatty-mini)(最后一次提交为 2026年10月14日)。PromptQuorum 未测试过该应用,本评测基于商店页面、代码仓库和隐私政策。',
    metaDescription: 'Chatty-mini 评测:一款以竖屏为主的 Android 应用,可在本地运行 GGUF 模型实现私密离线聊天。Google Play 页面确认了什么、未确认什么,以及适合哪些用户。',
    twitterDescription: 'Chatty-mini:免费的 AGPLv3 Android 应用,在设备上进行 GGUF 聊天,可选用自己的 API 密钥连接云端。基于公开来源。',
    audience: '正在将一款规模较小、独立开发的本地 AI 聊天应用,与 Loci、Private LLM、PocketPal AI 等文档更完善的替代方案进行比较的 Android 用户。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Chatty-mini 评测',
    targetKeywords: [
      'chatty-mini 评测',
      'chatty-mini android',
      'chatty-mini gguf',
      'chatty-mini 本地ai',
      'chatty-mini 私密ai',
      'chatty-mini 离线聊天',
      'gguf 聊天应用 android',
      '本地ai工作台 android',
    ],
    current_models_mentioned: [
      'SmolLM2-360M',
    ],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**Chatty-mini 是 Fractal Media Infrastructure 推出的免费开源 Android 应用,可在手机上运行 GGUF 模型。**据 [Google Play 页面](https://play.google.com/store/apps/details?id=io.instance001.chatmini),内置模型无需联网即可使用,你可以导入自己的 GGUF 文件;只有当你用自己的 API 密钥完成配置后,才会使用云端服务商。',
    quickAnswerTop: {
      zh: {
        question: '想在 Android 上离线使用 AI 聊天,Chatty-mini 值得安装吗?',
        answer: '如果你想要一款免费开源(AGPLv3)、在手机上运行 GGUF 模型的 Android 应用,值得一试。Google Play 页面称内置一个小模型。云端 AI 为可选功能,需要你自己的 API 密钥。PromptQuorum 未测试过该应用。',
        bullets: [
          '仅支持 Android,未见 iOS 或桌面版。',
          '据商店页面,完全免费,无广告、无应用内购买。',
          '源代码以 AGPLv3 发布在 [GitHub](https://github.com/instance001/chatty-mini)。',
          '默认本地运行;云端为可选,需自备 API 密钥。',
          'PromptQuorum 未测试速度、回答质量和隐私行为。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: '快速解答',
        anchor: 'quick-answer',
      },
      {
        label: 'Chatty-mini 是什么',
        anchor: 'what-is-chatty-mini',
      },
      {
        label: '主要功能',
        anchor: 'what-it-does',
      },
      {
        label: '如何运行 GGUF 模型',
        anchor: 'run-gguf-on-android',
      },
      {
        label: '设备要求',
        anchor: 'platform',
      },
      {
        label: '隐私与云端使用',
        anchor: 'unverified',
      },
      {
        label: '与其他 Android 应用对比',
        anchor: 'vs-alternatives',
      },
      {
        label: '适合谁',
        anchor: 'who-should-use',
      },
      {
        label: '不适合谁',
        anchor: 'who-should-not-use',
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
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Chatty-mini 是 Fractal Media Infrastructure 推出的免费 AGPLv3 Android 应用,在手机上运行 GGUF 模型,并可选用你自己的 API 密钥调用云端 AI。',
          },
          {
            type: 'plain-terms',
            text: '这是一款聊天应用,AI 模型可以在你自己的手机上运行,而不是在服务器上。开发者公开了源代码和隐私政策。你也可以接入云服务,但只有自己配置后才会启用。',
          },
        ],
        items: [
          'Android 应用,包名 io.instance001.chatmini,发布方为 Fractal Media Infrastructure。',
          '内置本地模型(Play 更新说明为 SmolLM2-360M),也可导入自己的 GGUF 文件。',
          '据商店页面,免费,无广告、无应用内购买、无需账号。',
          '源代码在 GitHub 上以 AGPLv3 发布。',
          '可选云端:OpenAI、Anthropic、Gemini、xAI、DeepSeek 或自定义的 OpenAI 兼容接口。',
          'Google Play 更新于 2026年9月15日;仓库最后提交为 2026年10月14日。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文事实来自 [Google Play 页面](https://play.google.com/store/apps/details?id=io.instance001.chatmini)、[GitHub 仓库](https://github.com/instance001/chatty-mini)和[隐私政策](https://instance001.github.io/privacy/chatty-mini.html)。PromptQuorum 未测试过该应用。',
          },
        ],
      },
      overview: {
        id: 'what-is-chatty-mini',
        title: 'Chatty-mini 是什么',
        content: [
          'Chatty-mini 在 Google Play 上以“Chatty-mini: Your Personal, Private AI Workspace”为名,由 Fractal Media Infrastructure 发布,该团队还运营一个[开发者网站](https://instance001.github.io)。',
          '[GitHub README](https://github.com/instance001/chatty-mini) 将它描述为面向小屏手机的竖屏 Flutter GGUF 聊天应用:默认本地推理,云端可选,并以 Samsung A21s 等机型为目标设备。',
        ],
        note: 'GGUF 是一种用于本地运行开放权重语言模型的文件格式,例如通过 llama.cpp 运行。该仓库包含 llama.cpp 源代码。',
      },
      whatItDoes: {
        id: 'what-it-does',
        title: '主要功能',
        items: [
          '**内置本地模型。**商店页面称附带一个小模型,安装后无需联网即可使用。',
          '**自带 GGUF 文件。**通过 Android 文件选择器导入,并分配给两个角色:Main AI 和 Bookkeeper(负责摘要与记忆)。',
          '**沙盒文件。**用于 .md、.txt、.json 的私有工作区,支持导出。',
          '**角色配置。**保存多个系统提示词并随时切换。',
          '**模型适配标签。**应用按你的手机把模型标为 Reasonable、Caution 或 High Risk。',
          '**可选云端。**填入 API 密钥后使用;开发者称不会自动切换到云端。',
        ],
      },
      setup: {
        id: 'run-gguf-on-android',
        title: '如何运行 GGUF 模型',
        content: '以下步骤依据仓库中的[用户手册](https://github.com/instance001/chatty-mini/blob/main/docs/USER_MANUAL.md)。手册和直接下载的 APK(v1.0.0-b3,2026年8月15日)早于加入内置模型的 Play 更新,因此使用当前 Play 版本时,很可能可以跳过导入直接聊天。',
        numberedItems: [
          '从 [Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini) 安装,或从 [GitHub 发布页](https://github.com/instance001/chatty-mini/releases)下载 APK。',
          '打开应用,确认存储和运行时显示为就绪。',
          '在顶部栏打开模型清单,点击 Import GGUF。',
          '选择 .gguf 文件,应用会将其复制到私有存储。',
          '分配给 Main AI,也可另给 Bookkeeper 分配一个模型。',
          '查看适配标签;若显示 High Risk,请换更小的模型。',
        ],
      },
      platform: {
        id: 'platform',
        title: '设备要求',
        itemHeadings: true,
        columns: [
          '项目',
          '来源说明',
          '未公开',
        ],
        rows: [
          {
            '项目': '处理器',
            '来源说明': '构建仅面向 64 位 ARM(arm64-v8a)',
            '未公开': '支持的芯片或 GPU 使用情况',
          },
          {
            '项目': 'Android 版本',
            '来源说明': '所查来源中未说明',
            '未公开': '最低版本',
          },
          {
            '项目': '内存',
            '来源说明': '应用按手机情况为每个模型打标签',
            '未公开': '最低内存数值',
          },
          {
            '项目': '存储',
            '来源说明': '导入的模型会复制到应用内',
            '未公开': '含模型的应用体积',
          },
          {
            '项目': '速度',
            '来源说明': '手册建议小屏手机使用较小的 GGUF',
            '未公开': '每秒 token 数',
          },
        ],
      },
      unverified: {
        id: 'unverified',
        title: '隐私与云端使用',
        content: [
          '据[隐私政策](https://instance001.github.io/privacy/chatty-mini.html)(2026年7月17日生效),本地 GGUF 对话和应用文件保留在设备上,没有分析 SDK,也没有账号。',
          '如果选择云端模型,你的提示词和相关上下文(如摘要或沙盒内容)会直接发送给该服务商。API 密钥由 Android Keystore 加密保存。',
          '应用可以向开发者发送 AI 内容举报,但仅当你选中某条回复、查看预览并点击发送时。',
          '开发者在 Google Play 上声明不收集也不共享数据。这是开发者的声明;PromptQuorum 未检查网络流量,也未审计代码。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '与其他 Android 应用对比',
        itemHeadings: true,
        columns: [
          '应用',
          '源码与许可证',
          '平台',
          '模型',
        ],
        rows: [
          {
            '应用': 'Chatty-mini',
            '源码与许可证': '开源,AGPLv3',
            '平台': 'Android',
            '模型': '内置模型、自带 GGUF、可选云端',
          },
          {
            '应用': '[SmolChat](https://github.com/shubham0204/SmolChat-Android)',
            '源码与许可证': '开源,Apache 2.0',
            '平台': 'Android',
            '模型': '通过 llama.cpp 运行 GGUF',
          },
          {
            '应用': '[OfflineLLM](https://github.com/jegly/OfflineLLM)',
            '源码与许可证': '开源,README 标明 Apache 2.0',
            '平台': 'Android 13+',
            '模型': '自带 GGUF;README 称无网络权限',
          },
          {
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '源码与许可证': '开源,MIT',
            '平台': 'iPhone、iPad、Android',
            '模型': 'GGUF 文件,如来自 Hugging Face',
          },
          {
            '应用': '[Loci](/zh/power-local-llm/loci-ai-review-offline-local-ai)',
            '源码与许可证': '未找到公开源码',
            '平台': 'iPhone、iPad、Android、Mac、Windows',
            '模型': '精选模型库;不能导入 GGUF',
          },
          {
            '应用': '[Private LLM](/zh/power-local-llm/private-llm-review)',
            '源码与许可证': '未找到公开源码',
            '平台': 'iPhone、iPad、Mac',
            '模型': '开发者称 140 多个模型',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**想要免费开源的 Android 聊天应用。**代码和隐私政策都可查阅。',
          '**不想先挑模型就开始使用。**商店页面称内置一个模型。',
          '**手头有自己的 GGUF 文件**,并希望聊天与记忆角色分开。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '不适合谁',
        items: [
          '**需要 iPhone、Mac 或 Windows。**目前只列出 Android。',
          '**需要长期口碑。**应用规模小、时间短,仓库创建于 2026年7月。',
          '**需要完全无法联网的应用。**Chatty-mini 为可选云端功能申请了网络权限。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Chatty-mini 是什么?',
            a: 'Fractal Media Infrastructure 推出的免费 Android 应用,在手机上运行 GGUF 模型,并可选用云端服务商。包名 io.instance001.chatmini。',
          },
          {
            q: 'Chatty-mini 免费吗?',
            a: '免费。Google Play 页面称完全免费,无广告、无应用内购买。使用云端服务商时,对方可能收取 API 费用。',
          },
          {
            q: 'Chatty-mini 开源吗?',
            a: '开源。代码在 [GitHub](https://github.com/instance001/chatty-mini) 上以 GNU Affero General Public License v3.0(AGPLv3)发布。',
          },
          {
            q: 'Chatty-mini 能离线使用吗?',
            a: '开发者称本地模型安装后无需联网即可使用,云端模型需要联网。PromptQuorum 未在飞行模式下测试。',
          },
          {
            q: 'Chatty-mini 能运行哪些模型?',
            a: 'GGUF 文件。Play 更新说明提到内置 SmolLM2-360M。某个具体模型能否运行取决于文件和你的手机。',
          },
          {
            q: '怎样用 Chatty-mini 在 Android 上运行 GGUF 模型?',
            a: '打开模型清单,点击 Import GGUF,选择文件并分配给 Main AI。内存较小的手机建议用小模型。',
          },
          {
            q: 'Chatty-mini 有 iPhone 或 iPad 版吗?',
            a: '未见 iOS 或 iPadOS 版本。它是 Android 应用。',
          },
          {
            q: 'Chatty-mini 注重隐私吗?',
            a: '隐私政策称本地对话留在设备上,只有选择云端模型时才使用云端。PromptQuorum 未自行验证。',
          },
          {
            q: 'Chatty-mini 最近何时更新?',
            a: 'Google Play 显示为 2026年9月15日,仓库最后提交为 2026年10月14日。',
          },
          {
            q: '在哪里下载 Chatty-mini?',
            a: '从 [Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini) 下载,或从 [GitHub 发布页](https://github.com/instance001/chatty-mini/releases)下载 APK。APK 版本 v1.0.0-b3 发布于 2026年8月15日,可能比 Play 版本旧。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Chatty-mini 是一款规模较小、免费开源的 Android 应用,用于在手机上与 GGUF 模型聊天,公开了隐私政策,云端由你自行决定是否启用。局限在于历史较短、仅支持 Android,且未公布最低内存和速度数据。PromptQuorum 未测试过它。建议先用小模型试用,处理敏感内容前查看数据安全部分。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Google Play 上的 Chatty-mini](https://play.google.com/store/apps/details?id=io.instance001.chatmini):说明、价格、更新日期、数据安全。',
          '[GitHub 上的 Chatty-mini](https://github.com/instance001/chatty-mini):README、手册、许可证、发布版本。',
          '[Chatty-mini 隐私政策](https://instance001.github.io/privacy/chatty-mini.html):数据处理与云端使用。',
          '[SmolChat](https://github.com/shubham0204/SmolChat-Android) 与 [OfflineLLM](https://github.com/jegly/OfflineLLM):对比所用 README。',
          '[App Store 上的 Loci](https://apps.apple.com/us/app/loci-private-local-ai/id6762100748) 与 [Private LLM](https://privatellm.app/en):对比。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Loci AI 评测](/zh/power-local-llm/loci-ai-review-offline-local-ai):跨平台替代方案。',
          '[Android 本地 LLM 应用](/zh/power-local-llm/best-local-llm-apps-android-2026):Android 应用汇总。',
          '[移动端 LLM 模型](/zh/power-local-llm/mobile-llm-models-phi4-gemma-smollm):哪些模型能装进手机。',
          '[在平板上运行本地 LLM](/zh/power-local-llm/run-ai-on-tablet-ipad-android):平板指南。',
          '[本地 LLM 软件目录](/zh/directory):更多工具。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Chatty-mini 评测(2026):Android 上的私密本地 GGUF 聊天应用',
      description:
        'Chatty-mini 评测:一款以竖屏为主的 Android 应用,可在本地运行 GGUF 模型实现私密离线聊天。Google Play 页面确认了什么、未确认什么,以及适合哪些用户。',
      url: 'https://www.promptquorum.com/zh/power-local-llm/chatty-mini-review',
      inLanguage: 'zh',
      datePublished: '2026-09-04',
      dateModified: '2026-12-13',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: '正在评估本地、基于 GGUF 的 AI 聊天应用的 Android 用户' },
      about: [
        { '@type': 'Thing', name: 'Chatty-mini' },
        { '@type': 'Thing', name: 'GGUF' },
        { '@type': 'Thing', name: 'Android' },
        { '@type': 'Thing', name: 'Local LLM' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/zh/power-local-llm/chatty-mini-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首页', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/zh/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Chatty-mini 评测(2026)', item: 'https://www.promptquorum.com/zh/power-local-llm/chatty-mini-review' },
      ],
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chatty-mini-review-hero-es.webp',
    title: 'Chatty-mini: reseña — chat GGUF privado y local en Android',
    seoTitle: 'Chatty-mini: reseña del chat GGUF local en Android',
    intro: 'Chatty-mini es una app Android gratuita de Fractal Media Infrastructure que ejecuta modelos GGUF en el teléfono. Su [ficha de Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini), actualizada el 15 de septiembre de 2026, indica que incluye un modelo local, no pide cuenta, no tiene anuncios ni compras integradas y que la IA en la nube es opcional con tu propia clave API. El código está en [GitHub](https://github.com/instance001/chatty-mini) bajo AGPLv3 (último commit el 14 de octubre de 2026). PromptQuorum no ha probado la app; esta reseña se basa en la ficha, el repositorio y la política de privacidad.',
    metaDescription: 'Reseña de Chatty-mini: una app de Android en modo vertical que ejecuta modelos GGUF de forma local para chat privado y sin conexión. Qué confirma la ficha de Google Play, qué no, y para quién es adecuada.',
    twitterDescription: 'Chatty-mini: app Android gratuita con AGPLv3 para chat GGUF en el dispositivo, con nube opcional usando tu clave API. Basada en fuentes públicas.',
    audience: 'Usuarios de Android que evalúan una app pequeña y desarrollada de forma independiente de chat con IA local frente a alternativas mejor documentadas como Loci, Private LLM o PocketPal AI.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Reseña de Chatty-mini',
    targetKeywords: [
      'chatty-mini reseña',
      'chatty-mini android',
      'chatty-mini gguf',
      'chatty-mini ia local',
      'chatty-mini ia privada',
      'chatty-mini chat sin conexión',
      'app de chat gguf android',
      'espacio de trabajo ia local android',
    ],
    current_models_mentioned: [
      'SmolLM2-360M',
    ],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**Chatty-mini es una app Android gratuita y de código abierto de Fractal Media Infrastructure que ejecuta modelos GGUF en tu teléfono.** Según la [ficha de Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini), un modelo integrado funciona sin internet, puedes importar tus propios archivos GGUF y los proveedores en la nube solo se usan si los configuras con tu clave API.',
    quickAnswerTop: {
      es: {
        question: '¿Vale la pena Chatty-mini para chatear con IA sin conexión en Android?',
        answer: 'Merece una prueba si buscas una app Android gratuita y de código abierto (AGPLv3) que ejecute modelos GGUF en el teléfono. Según Google Play, incluye un modelo pequeño. La nube es opcional y requiere tu clave API. PromptQuorum no la ha probado.',
        bullets: [
          'Solo Android; no figura versión para iOS ni de escritorio.',
          'Gratuita, sin anuncios ni compras integradas, según la ficha.',
          'Código bajo AGPLv3 en [GitHub](https://github.com/instance001/chatty-mini).',
          'Local por defecto; nube opcional con tu propia clave API.',
          'PromptQuorum no ha probado la velocidad, la calidad de las respuestas ni la privacidad.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Qué es Chatty-mini',
        anchor: 'what-is-chatty-mini',
      },
      {
        label: 'Funciones',
        anchor: 'what-it-does',
      },
      {
        label: 'Cómo ejecutar un modelo GGUF',
        anchor: 'run-gguf-on-android',
      },
      {
        label: 'Requisitos del dispositivo',
        anchor: 'platform',
      },
      {
        label: 'Privacidad y uso de la nube',
        anchor: 'unverified',
      },
      {
        label: 'Chatty-mini frente a otras apps',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Para quién es',
        anchor: 'who-should-use',
      },
      {
        label: 'Para quién no es',
        anchor: 'who-should-not-use',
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
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Chatty-mini es una app Android gratuita con licencia AGPLv3, de Fractal Media Infrastructure, que ejecuta modelos GGUF en el teléfono y puede usar la nube con tu clave API.',
          },
          {
            type: 'plain-terms',
            text: 'Es una app de chat en la que el modelo de IA puede ejecutarse en tu propio teléfono y no en un servidor. El desarrollador publica el código y una política de privacidad. También puedes conectar un servicio en la nube, pero solo si lo configuras tú.',
          },
        ],
        items: [
          'App Android con ID io.instance001.chatmini, publicada por Fractal Media Infrastructure.',
          'Modelo local integrado (SmolLM2-360M, según las novedades de Play) e importación de tus archivos GGUF.',
          'Gratuita, sin anuncios, sin compras integradas y sin cuenta, según la ficha.',
          'Código en GitHub bajo AGPLv3.',
          'Nube opcional: OpenAI, Anthropic, Gemini, xAI, DeepSeek o un endpoint compatible con OpenAI.',
          'Actualizada en Google Play el 15 de septiembre de 2026; último commit del repositorio el 14 de octubre de 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Los datos proceden de la [ficha de Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini), el [repositorio de GitHub](https://github.com/instance001/chatty-mini) y la [política de privacidad](https://instance001.github.io/privacy/chatty-mini.html). PromptQuorum no ha probado la app.',
          },
        ],
      },
      overview: {
        id: 'what-is-chatty-mini',
        title: 'Qué es Chatty-mini',
        content: [
          'Chatty-mini aparece en Google Play como «Chatty-mini: Your Personal, Private AI Workspace», de Fractal Media Infrastructure, que además mantiene una [web de desarrollador](https://instance001.github.io).',
          'El [README de GitHub](https://github.com/instance001/chatty-mini) describe una app Flutter en vertical para chat GGUF en teléfonos pequeños: local por defecto y nube opcional. Cita equipos como el Samsung A21s como objetivo.',
        ],
        note: 'GGUF es un formato de archivo para modelos de lenguaje de pesos abiertos que se ejecutan en local, por ejemplo con llama.cpp. El repositorio incluye el código de llama.cpp.',
      },
      whatItDoes: {
        id: 'what-it-does',
        title: 'Funciones',
        items: [
          '**Modelo local integrado.** La ficha indica que incluye un modelo pequeño que funciona sin internet tras la instalación.',
          '**Tus archivos GGUF.** Se importan con el selector de Android y se asignan a dos roles, Main AI y Bookkeeper (resúmenes y memoria).',
          '**Archivos sandbox.** Espacio privado para archivos .md, .txt y .json, que puedes exportar.',
          '**Perfiles de personaje.** Prompts de sistema guardados entre los que puedes alternar.',
          '**Etiquetas de salud del modelo.** La app marca un modelo como Reasonable, Caution o High Risk para tu teléfono.',
          '**Nube opcional.** Añades una clave API; según el desarrollador, no hay paso automático a la nube.',
        ],
      },
      setup: {
        id: 'run-gguf-on-android',
        title: 'Cómo ejecutar un modelo GGUF',
        content: 'Los pasos siguen el [manual de usuario](https://github.com/instance001/chatty-mini/blob/main/docs/USER_MANUAL.md) del repositorio. El manual y la APK directa (v1.0.0-b3, 15 de agosto de 2026) son anteriores a la actualización de Play que añadió un modelo integrado, así que con la versión actual de Play probablemente puedas omitir la importación y empezar a chatear.',
        numberedItems: [
          'Instala Chatty-mini desde [Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini) o la APK desde las [versiones de GitHub](https://github.com/instance001/chatty-mini/releases).',
          'Abre la app y comprueba que el almacenamiento y el motor aparecen listos.',
          'Abre el inventario de modelos en la barra superior y toca Import GGUF.',
          'Elige un archivo .gguf; la app lo copia a su almacenamiento privado.',
          'Asígnalo a Main AI y, si quieres, otro modelo a Bookkeeper.',
          'Revisa la etiqueta de salud. Si indica High Risk, usa un modelo más pequeño.',
        ],
      },
      platform: {
        id: 'platform',
        title: 'Requisitos del dispositivo',
        itemHeadings: true,
        columns: [
          'Punto',
          'Lo que dicen las fuentes',
          'No publicado',
        ],
        rows: [
          {
            Punto: 'Procesador',
            'Lo que dicen las fuentes': 'La compilación apunta solo a ARM de 64 bits (arm64-v8a)',
            'No publicado': 'Chips compatibles o uso de GPU',
          },
          {
            Punto: 'Versión de Android',
            'Lo que dicen las fuentes': 'No consta en las fuentes revisadas',
            'No publicado': 'Versión mínima',
          },
          {
            Punto: 'RAM',
            'Lo que dicen las fuentes': 'La app valora cada modelo para tu teléfono',
            'No publicado': 'Una cifra mínima de RAM',
          },
          {
            Punto: 'Almacenamiento',
            'Lo que dicen las fuentes': 'Los modelos importados se copian a la app',
            'No publicado': 'Tamaño de la app con el modelo',
          },
          {
            Punto: 'Velocidad',
            'Lo que dicen las fuentes': 'El manual aconseja GGUF pequeños en teléfonos pequeños',
            'No publicado': 'Tokens por segundo',
          },
        ],
      },
      unverified: {
        id: 'unverified',
        title: 'Privacidad y uso de la nube',
        content: [
          'Según la [política de privacidad](https://instance001.github.io/privacy/chatty-mini.html) (vigente desde el 17 de julio de 2026), los chats GGUF locales y los archivos se quedan en el dispositivo, sin SDK de analítica ni cuenta.',
          'Si eliges un modelo en la nube, tu prompt y el contexto relacionado (resúmenes, contenido sandbox) van directamente a ese proveedor. Las claves API se guardan cifradas con Android Keystore.',
          'La app puede enviar al desarrollador un informe de contenido de IA, pero solo si eliges una respuesta, revisas la vista previa y pulsas enviar.',
          'En Google Play el desarrollador declara no recopilar ni compartir datos. Son declaraciones suyas; PromptQuorum no ha inspeccionado el tráfico de red ni auditado el código.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Chatty-mini frente a otras apps',
        itemHeadings: true,
        columns: [
          'App',
          'Código y licencia',
          'Plataformas',
          'Modelos',
        ],
        rows: [
          {
            App: 'Chatty-mini',
            'Código y licencia': 'Código abierto, AGPLv3',
            Plataformas: 'Android',
            Modelos: 'Modelo integrado, tus GGUF, nube opcional',
          },
          {
            App: '[SmolChat](https://github.com/shubham0204/SmolChat-Android)',
            'Código y licencia': 'Código abierto, Apache 2.0',
            Plataformas: 'Android',
            Modelos: 'Archivos GGUF con llama.cpp',
          },
          {
            App: '[OfflineLLM](https://github.com/jegly/OfflineLLM)',
            'Código y licencia': 'Código abierto, Apache 2.0 según el README',
            Plataformas: 'Android 13+',
            Modelos: 'Tus GGUF; sin permiso de internet según el README',
          },
          {
            App: '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            'Código y licencia': 'Código abierto, MIT',
            Plataformas: 'iPhone, iPad, Android',
            Modelos: 'Archivos GGUF, p. ej. de Hugging Face',
          },
          {
            App: '[Loci](/es/power-local-llm/loci-ai-review-offline-local-ai)',
            'Código y licencia': 'Sin código público hallado',
            Plataformas: 'iPhone, iPad, Android, Mac, Windows',
            Modelos: 'Biblioteca seleccionada; sin importar GGUF',
          },
          {
            App: '[Private LLM](/es/power-local-llm/private-llm-review)',
            'Código y licencia': 'Sin código público hallado',
            Plataformas: 'iPhone, iPad, Mac',
            Modelos: 'Más de 140 modelos según el desarrollador',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Buscas una app de chat Android gratuita y de código abierto.** Puedes leer el código y la política de privacidad.',
          '**Quieres empezar sin elegir modelo.** La ficha indica que incluye uno.',
          '**Tienes tus propios archivos GGUF** y quieres roles separados de chat y memoria.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Para quién no es',
        items: [
          '**Necesitas iPhone, Mac o Windows.** Solo figura Android.',
          '**Necesitas una trayectoria probada.** La app es pequeña y reciente; el repositorio se creó en julio de 2026.',
          '**Necesitas una app sin ningún acceso a internet.** Chatty-mini pide acceso a internet para la nube opcional.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué es Chatty-mini?',
            a: 'Una app Android gratuita de Fractal Media Infrastructure que ejecuta modelos GGUF en el teléfono, con proveedores en la nube opcionales. ID io.instance001.chatmini.',
          },
          {
            q: '¿Chatty-mini es gratis?',
            a: 'Sí. Según Google Play es totalmente gratuita, sin anuncios ni compras integradas. Un proveedor en la nube puede cobrarte por su API.',
          },
          {
            q: '¿Chatty-mini es de código abierto?',
            a: 'Sí. El código está en [GitHub](https://github.com/instance001/chatty-mini) con la licencia GNU Affero General Public License v3.0 (AGPLv3).',
          },
          {
            q: '¿Chatty-mini funciona sin conexión?',
            a: 'Según el desarrollador, los modelos locales funcionan sin internet tras la instalación. La nube necesita conexión. PromptQuorum no ha probado el modo avión.',
          },
          {
            q: '¿Qué modelos ejecuta Chatty-mini?',
            a: 'Archivos GGUF. Las novedades de Play mencionan un SmolLM2-360M incluido. Que un modelo concreto funcione depende del archivo y de tu teléfono.',
          },
          {
            q: '¿Cómo ejecuto un modelo GGUF en Android con Chatty-mini?',
            a: 'Abre el inventario de modelos, toca Import GGUF, elige el archivo y asígnalo a Main AI. Con poca memoria, mejor modelos pequeños.',
          },
          {
            q: '¿Chatty-mini está en iPhone o iPad?',
            a: 'No figura ninguna versión para iOS o iPadOS. Es una app Android.',
          },
          {
            q: '¿Chatty-mini es privada?',
            a: 'La política dice que los chats locales se quedan en el dispositivo y que la nube solo se usa si eliges un modelo en la nube. PromptQuorum no lo ha verificado por sí mismo.',
          },
          {
            q: '¿Cuándo se actualizó Chatty-mini?',
            a: 'Google Play muestra el 15 de septiembre de 2026. El último commit del repositorio es del 14 de octubre de 2026.',
          },
          {
            q: '¿Dónde descargo Chatty-mini?',
            a: 'En [Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini) o como APK en las [versiones de GitHub](https://github.com/instance001/chatty-mini/releases). La versión APK v1.0.0-b3 es del 15 de agosto de 2026 y puede ser anterior a la de Play.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Chatty-mini es una app Android pequeña, gratuita y de código abierto para chatear con modelos GGUF en el teléfono, con política de privacidad publicada y nube opcional bajo tu control. Límites: poca trayectoria, solo Android y sin cifras publicadas de RAM mínima ni velocidad. PromptQuorum no la ha probado. Pruébala con un modelo pequeño y revisa la sección de seguridad de los datos antes de usarla con contenido sensible.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Chatty-mini en Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini): descripción, precio, fecha de actualización, seguridad de los datos.',
          '[Chatty-mini en GitHub](https://github.com/instance001/chatty-mini): README, manual, licencia, versiones.',
          '[Política de privacidad de Chatty-mini](https://instance001.github.io/privacy/chatty-mini.html): datos y uso de la nube.',
          '[SmolChat](https://github.com/shubham0204/SmolChat-Android) y [OfflineLLM](https://github.com/jegly/OfflineLLM): README usados en la comparación.',
          '[Loci en el App Store](https://apps.apple.com/us/app/loci-private-local-ai/id6762100748) y [Private LLM](https://privatellm.app/en): comparación.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Loci AI](/es/power-local-llm/loci-ai-review-offline-local-ai): alternativa multiplataforma.',
          '[Las mejores apps de LLM locales para Android](/es/power-local-llm/best-local-llm-apps-android-2026): el panorama Android.',
          '[Los mejores modelos LLM móviles](/es/power-local-llm/mobile-llm-models-phi4-gemma-smollm): qué modelos caben en un teléfono.',
          '[LLM local en tablet](/es/power-local-llm/run-ai-on-tablet-ipad-android): guía para tablets.',
          '[Directorio de software LLM local](/es/directory): más herramientas.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Chatty-mini: reseña (2026) — chat GGUF privado y local en Android',
      description:
        'Reseña de Chatty-mini: una app de Android en modo vertical que ejecuta modelos GGUF de forma local para chat privado y sin conexión. Qué confirma la ficha de Google Play, qué no, y para quién es adecuada.',
      url: 'https://www.promptquorum.com/es/power-local-llm/chatty-mini-review',
      inLanguage: 'es',
      datePublished: '2026-09-04',
      dateModified: '2026-12-13',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Usuarios de Android que evalúan apps de chat con IA local basadas en GGUF' },
      about: [
        { '@type': 'Thing', name: 'Chatty-mini' },
        { '@type': 'Thing', name: 'GGUF' },
        { '@type': 'Thing', name: 'Android' },
        { '@type': 'Thing', name: 'Local LLM' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/es/power-local-llm/chatty-mini-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/es/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Chatty-mini: reseña (2026)', item: 'https://www.promptquorum.com/es/power-local-llm/chatty-mini-review' },
      ],
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chatty-mini-review-hero-pt.webp',
    title: 'Chatty-mini: análise — chat GGUF privado e local no Android',
    seoTitle: 'Chatty-mini: análise do chat GGUF local no Android',
    intro: 'O Chatty-mini é um app Android gratuito da Fractal Media Infrastructure que roda modelos GGUF no celular. A [ficha no Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini), atualizada em 15 de setembro de 2026, informa que há um modelo local incluído, não exige conta, não tem anúncios nem compras no app, e a IA em nuvem é opcional com a sua própria chave de API. O código está no [GitHub](https://github.com/instance001/chatty-mini) sob AGPLv3 (último commit em 14 de outubro de 2026). A PromptQuorum não testou o app; esta análise se baseia na ficha, no repositório e na política de privacidade.',
    metaDescription: 'Análise do Chatty-mini: um app Android voltado para o modo retrato que executa modelos GGUF localmente para chat privado e offline. O que a ficha da Google Play confirma, o que não confirma, e para quem ele é indicado.',
    twitterDescription: 'Chatty-mini: app Android gratuito sob AGPLv3 para chat GGUF no aparelho, com nuvem opcional usando sua chave de API. Baseado em fontes públicas.',
    audience: 'Usuários de Android avaliando um app pequeno e desenvolvido de forma independente de chat com IA local frente a alternativas mais bem documentadas como Loci, Private LLM ou PocketPal AI.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Análise do Chatty-mini',
    targetKeywords: [
      'chatty-mini análise',
      'chatty-mini android',
      'chatty-mini gguf',
      'chatty-mini ia local',
      'chatty-mini ia privada',
      'chatty-mini chat offline',
      'app de chat gguf android',
      'espaço de trabalho ia local android',
    ],
    current_models_mentioned: [
      'SmolLM2-360M',
    ],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**O Chatty-mini é um app Android gratuito e de código aberto da Fractal Media Infrastructure que roda modelos GGUF no seu celular.** Segundo a [ficha no Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini), um modelo embutido funciona sem internet, você pode importar seus arquivos GGUF, e os provedores em nuvem só são usados se você os configurar com sua chave de API.',
    quickAnswerTop: {
      pt: {
        question: 'Vale a pena o Chatty-mini para conversar com IA offline no Android?',
        answer: 'Vale testar se você quer um app Android gratuito e de código aberto (AGPLv3) que roda modelos GGUF no celular. Segundo o Google Play, há um modelo pequeno incluído. A nuvem é opcional e exige sua chave de API. A PromptQuorum não testou o app.',
        bullets: [
          'Somente Android; não há versão para iOS nem para computador.',
          'Gratuito, sem anúncios nem compras no app, segundo a ficha.',
          'Código sob AGPLv3 no [GitHub](https://github.com/instance001/chatty-mini).',
          'Local por padrão; nuvem opcional com sua própria chave de API.',
          'A PromptQuorum não testou velocidade, qualidade das respostas nem privacidade.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'O que é o Chatty-mini',
        anchor: 'what-is-chatty-mini',
      },
      {
        label: 'Recursos',
        anchor: 'what-it-does',
      },
      {
        label: 'Como rodar um modelo GGUF',
        anchor: 'run-gguf-on-android',
      },
      {
        label: 'Requisitos do aparelho',
        anchor: 'platform',
      },
      {
        label: 'Privacidade e uso da nuvem',
        anchor: 'unverified',
      },
      {
        label: 'Chatty-mini e outros apps Android',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Para quem serve',
        anchor: 'who-should-use',
      },
      {
        label: 'Para quem não serve',
        anchor: 'who-should-not-use',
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
        label: 'Leituras relacionadas',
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
            text: 'O Chatty-mini é um app Android gratuito sob AGPLv3, da Fractal Media Infrastructure, que roda modelos GGUF no celular e pode usar a nuvem com a sua chave de API.',
          },
          {
            type: 'plain-terms',
            text: 'É um app de chat em que o modelo de IA pode rodar no próprio celular em vez de em um servidor. O desenvolvedor publica o código e uma política de privacidade. Você também pode conectar um serviço em nuvem, mas só se configurar por conta própria.',
          },
        ],
        items: [
          'App Android com ID io.instance001.chatmini, publicado pela Fractal Media Infrastructure.',
          'Modelo local embutido (SmolLM2-360M, segundo as novidades no Play) e importação dos seus arquivos GGUF.',
          'Gratuito, sem anúncios, sem compras no app e sem conta, segundo a ficha.',
          'Código no GitHub sob AGPLv3.',
          'Nuvem opcional: OpenAI, Anthropic, Gemini, xAI, DeepSeek ou um endpoint compatível com OpenAI.',
          'Atualizado no Google Play em 15 de setembro de 2026; último commit no repositório em 14 de outubro de 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Os fatos vêm da [ficha no Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini), do [repositório no GitHub](https://github.com/instance001/chatty-mini) e da [política de privacidade](https://instance001.github.io/privacy/chatty-mini.html). A PromptQuorum não testou o app.',
          },
        ],
      },
      overview: {
        id: 'what-is-chatty-mini',
        title: 'O que é o Chatty-mini',
        content: [
          'O Chatty-mini aparece no Google Play como "Chatty-mini: Your Personal, Private AI Workspace", da Fractal Media Infrastructure, que também mantém um [site de desenvolvedor](https://instance001.github.io).',
          'O [README no GitHub](https://github.com/instance001/chatty-mini) descreve um app Flutter em modo retrato para chat GGUF em celulares pequenos: local por padrão, nuvem opcional. Cita aparelhos como o Samsung A21s como alvo.',
        ],
        note: 'GGUF é um formato de arquivo para modelos de linguagem de pesos abertos que rodam localmente, por exemplo com llama.cpp. O repositório inclui o código do llama.cpp.',
      },
      whatItDoes: {
        id: 'what-it-does',
        title: 'Recursos',
        items: [
          '**Modelo local embutido.** A ficha informa que há um modelo pequeno incluído, que funciona sem internet após a instalação.',
          '**Seus arquivos GGUF.** Importe pelo seletor de arquivos do Android e atribua a dois papéis, Main AI e Bookkeeper (resumos e memória).',
          '**Arquivos sandbox.** Espaço privado para arquivos .md, .txt e .json, que podem ser exportados.',
          '**Perfis de personagem.** Prompts de sistema salvos para alternar.',
          '**Avaliação do modelo.** O app classifica um modelo como Reasonable, Caution ou High Risk para o seu celular.',
          '**Nuvem opcional.** Você adiciona uma chave de API; segundo o desenvolvedor, não há troca automática para a nuvem.',
        ],
      },
      setup: {
        id: 'run-gguf-on-android',
        title: 'Como rodar um modelo GGUF',
        content: 'Os passos seguem o [manual do usuário](https://github.com/instance001/chatty-mini/blob/main/docs/USER_MANUAL.md) do repositório. O manual e o APK direto (v1.0.0-b3, 15 de agosto de 2026) são anteriores à atualização do Play que adicionou um modelo embutido; com a versão atual do Play, provavelmente dá para pular a importação e já conversar.',
        numberedItems: [
          'Instale o Chatty-mini pelo [Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini) ou o APK pelas [versões no GitHub](https://github.com/instance001/chatty-mini/releases).',
          'Abra o app e confira se o armazenamento e o motor aparecem prontos.',
          'Abra o inventário de modelos na barra superior e toque em Import GGUF.',
          'Escolha um arquivo .gguf; o app o copia para o armazenamento privado.',
          'Atribua a Main AI e, se quiser, outro modelo ao Bookkeeper.',
          'Confira a avaliação do modelo. Se indicar High Risk, use um modelo menor.',
        ],
      },
      platform: {
        id: 'platform',
        title: 'Requisitos do aparelho',
        itemHeadings: true,
        columns: [
          'Ponto',
          'O que dizem as fontes',
          'Não publicado',
        ],
        rows: [
          {
            Ponto: 'Processador',
            'O que dizem as fontes': 'A compilação mira apenas ARM de 64 bits (arm64-v8a)',
            'Não publicado': 'Chips compatíveis ou uso de GPU',
          },
          {
            Ponto: 'Versão do Android',
            'O que dizem as fontes': 'Não informada nas fontes consultadas',
            'Não publicado': 'Versão mínima',
          },
          {
            Ponto: 'RAM',
            'O que dizem as fontes': 'O app avalia cada modelo para o seu celular',
            'Não publicado': 'Um valor mínimo de RAM',
          },
          {
            Ponto: 'Armazenamento',
            'O que dizem as fontes': 'Modelos importados são copiados para o app',
            'Não publicado': 'Tamanho do app com o modelo',
          },
          {
            Ponto: 'Velocidade',
            'O que dizem as fontes': 'O manual recomenda GGUF pequenos em celulares pequenos',
            'Não publicado': 'Tokens por segundo',
          },
        ],
      },
      unverified: {
        id: 'unverified',
        title: 'Privacidade e uso da nuvem',
        content: [
          'Segundo a [política de privacidade](https://instance001.github.io/privacy/chatty-mini.html) (vigente desde 17 de julho de 2026), chats GGUF locais e arquivos ficam no aparelho, sem SDK de análise nem conta.',
          'Se você escolher um modelo em nuvem, seu prompt e o contexto relacionado (resumos, conteúdo do sandbox) vão direto para esse provedor. As chaves de API são guardadas criptografadas com o Android Keystore.',
          'O app pode enviar ao desenvolvedor uma denúncia de conteúdo de IA, mas só se você escolher uma resposta, revisar a prévia e tocar em enviar.',
          'No Google Play, o desenvolvedor declara não coletar nem compartilhar dados. São declarações dele; a PromptQuorum não inspecionou o tráfego de rede nem auditou o código.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Chatty-mini e outros apps Android',
        itemHeadings: true,
        columns: [
          'App',
          'Código e licença',
          'Plataformas',
          'Modelos',
        ],
        rows: [
          {
            App: 'Chatty-mini',
            'Código e licença': 'Código aberto, AGPLv3',
            Plataformas: 'Android',
            Modelos: 'Modelo embutido, seus GGUF, nuvem opcional',
          },
          {
            App: '[SmolChat](https://github.com/shubham0204/SmolChat-Android)',
            'Código e licença': 'Código aberto, Apache 2.0',
            Plataformas: 'Android',
            Modelos: 'Arquivos GGUF via llama.cpp',
          },
          {
            App: '[OfflineLLM](https://github.com/jegly/OfflineLLM)',
            'Código e licença': 'Código aberto, Apache 2.0 segundo o README',
            Plataformas: 'Android 13+',
            Modelos: 'Seus GGUF; sem permissão de internet segundo o README',
          },
          {
            App: '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            'Código e licença': 'Código aberto, MIT',
            Plataformas: 'iPhone, iPad, Android',
            Modelos: 'Arquivos GGUF, ex.: do Hugging Face',
          },
          {
            App: '[Loci](/pt/power-local-llm/loci-ai-review-offline-local-ai)',
            'Código e licença': 'Código público não encontrado',
            Plataformas: 'iPhone, iPad, Android, Mac, Windows',
            Modelos: 'Biblioteca selecionada; sem importar GGUF',
          },
          {
            App: '[Private LLM](/pt/power-local-llm/private-llm-review)',
            'Código e licença': 'Código público não encontrado',
            Plataformas: 'iPhone, iPad, Mac',
            Modelos: 'Mais de 140 modelos, segundo o desenvolvedor',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Você quer um app de chat Android gratuito e de código aberto.** Dá para ler o código e a política de privacidade.',
          '**Você quer começar sem escolher modelo.** A ficha informa que há um incluído.',
          '**Você tem seus próprios arquivos GGUF** e quer papéis separados de chat e memória.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Para quem não serve',
        items: [
          '**Você precisa de iPhone, Mac ou Windows.** Só o Android está listado.',
          '**Você precisa de um histórico comprovado.** O app é pequeno e recente; o repositório foi criado em julho de 2026.',
          '**Você precisa de um app sem nenhum acesso à internet.** O Chatty-mini pede acesso à internet para a nuvem opcional.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O que é o Chatty-mini?',
            a: 'Um app Android gratuito da Fractal Media Infrastructure que roda modelos GGUF no celular, com provedores em nuvem opcionais. ID io.instance001.chatmini.',
          },
          {
            q: 'O Chatty-mini é gratuito?',
            a: 'Sim. Segundo o Google Play, é totalmente gratuito, sem anúncios nem compras no app. Um provedor em nuvem pode cobrar pelo uso da API.',
          },
          {
            q: 'O Chatty-mini é de código aberto?',
            a: 'Sim. O código está no [GitHub](https://github.com/instance001/chatty-mini) sob a GNU Affero General Public License v3.0 (AGPLv3).',
          },
          {
            q: 'O Chatty-mini funciona offline?',
            a: 'Segundo o desenvolvedor, os modelos locais funcionam sem internet após a instalação. A nuvem precisa de conexão. A PromptQuorum não testou o modo avião.',
          },
          {
            q: 'Quais modelos o Chatty-mini roda?',
            a: 'Arquivos GGUF. As novidades no Play citam um SmolLM2-360M incluído. Se um modelo específico funciona depende do arquivo e do seu celular.',
          },
          {
            q: 'Como rodar um modelo GGUF no Android com o Chatty-mini?',
            a: 'Abra o inventário de modelos, toque em Import GGUF, escolha o arquivo e atribua a Main AI. Com pouca memória, prefira modelos pequenos.',
          },
          {
            q: 'O Chatty-mini existe para iPhone ou iPad?',
            a: 'Não há versão para iOS ou iPadOS listada. É um app Android.',
          },
          {
            q: 'O Chatty-mini é privado?',
            a: 'A política diz que os chats locais ficam no aparelho e que a nuvem só é usada se você escolher um modelo em nuvem. A PromptQuorum não verificou isso por conta própria.',
          },
          {
            q: 'Quando o Chatty-mini foi atualizado?',
            a: 'O Google Play mostra 15 de setembro de 2026. O último commit do repositório é de 14 de outubro de 2026.',
          },
          {
            q: 'Onde baixar o Chatty-mini?',
            a: 'No [Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini) ou como APK nas [versões do GitHub](https://github.com/instance001/chatty-mini/releases). A versão APK v1.0.0-b3 é de 15 de agosto de 2026 e pode ser anterior à do Play.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Chatty-mini é um app Android pequeno, gratuito e de código aberto para conversar com modelos GGUF no celular, com política de privacidade publicada e nuvem opcional sob seu controle. Limites: histórico curto, apenas Android e sem números publicados de RAM mínima ou velocidade. A PromptQuorum não testou. Experimente com um modelo pequeno e confira a seção de segurança dos dados antes de usar conteúdo sensível.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Chatty-mini no Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini): descrição, preço, data de atualização, segurança dos dados.',
          '[Chatty-mini no GitHub](https://github.com/instance001/chatty-mini): README, manual, licença, versões.',
          '[Política de privacidade do Chatty-mini](https://instance001.github.io/privacy/chatty-mini.html): dados e uso da nuvem.',
          '[SmolChat](https://github.com/shubham0204/SmolChat-Android) e [OfflineLLM](https://github.com/jegly/OfflineLLM): READMEs usados na comparação.',
          '[Loci na App Store](https://apps.apple.com/us/app/loci-private-local-ai/id6762100748) e [Private LLM](https://privatellm.app/en): comparação.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Loci AI](/pt/power-local-llm/loci-ai-review-offline-local-ai): alternativa multiplataforma.',
          '[Melhores apps de LLM local para Android](/pt/power-local-llm/best-local-llm-apps-android-2026): o panorama Android.',
          '[Melhores modelos LLM para celular](/pt/power-local-llm/mobile-llm-models-phi4-gemma-smollm): quais modelos cabem no celular.',
          '[LLM local no tablet](/pt/power-local-llm/run-ai-on-tablet-ipad-android): guia para tablets.',
          '[Diretório de software de LLM local](/pt/directory): mais ferramentas.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Chatty-mini: análise (2026) — chat GGUF privado e local no Android',
      description:
        'Análise do Chatty-mini: um app Android voltado para o modo retrato que executa modelos GGUF localmente para chat privado e offline. O que a ficha da Google Play confirma, o que não confirma, e para quem ele é indicado.',
      url: 'https://www.promptquorum.com/pt/power-local-llm/chatty-mini-review',
      inLanguage: 'pt-BR',
      datePublished: '2026-09-04',
      dateModified: '2026-12-13',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Usuários de Android avaliando apps de chat com IA local baseados em GGUF' },
      about: [
        { '@type': 'Thing', name: 'Chatty-mini' },
        { '@type': 'Thing', name: 'GGUF' },
        { '@type': 'Thing', name: 'Android' },
        { '@type': 'Thing', name: 'Local LLM' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/pt/power-local-llm/chatty-mini-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/pt/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Chatty-mini: análise (2026)', item: 'https://www.promptquorum.com/pt/power-local-llm/chatty-mini-review' },
      ],
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chatty-mini-review-hero-ar.webp',
    title: 'مراجعة Chatty-mini: محادثة GGUF خاصة ومحلية على Android',
    seoTitle: 'مراجعة Chatty-mini: محادثة GGUF محلية على Android',
    intro: 'Chatty-mini تطبيق Android مجاني من Fractal Media Infrastructure يشغّل نماذج GGUF على الهاتف. تفيد [صفحته على Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini)، المحدّثة في 15 سبتمبر 2026، بأن نموذجًا محليًا مرفق، ولا حاجة إلى حساب، ولا إعلانات ولا مشتريات داخل التطبيق، وأن الذكاء الاصطناعي السحابي اختياري بمفتاح API خاص بك. الشيفرة المصدرية على [GitHub](https://github.com/instance001/chatty-mini) برخصة AGPLv3 (آخر إيداع في 14 أكتوبر 2026). لم تختبر PromptQuorum التطبيق؛ تستند هذه المراجعة إلى صفحة المتجر والمستودع وسياسة الخصوصية.',
    metaDescription: 'مراجعة Chatty-mini: تطبيق Android مصمم للعرض العمودي يشغّل نماذج GGUF محليًا لمحادثة خاصة دون اتصال بالإنترنت. ما تؤكده صفحة Google Play، وما لا تؤكده، ولمن يناسب هذا التطبيق.',
    twitterDescription: 'Chatty-mini: تطبيق Android مجاني برخصة AGPLv3 لمحادثة GGUF على الجهاز، مع سحابة اختيارية بمفتاح API خاص بك. استنادًا إلى مصادر عامة.',
    audience: 'مستخدمو Android الذين يقيّمون تطبيق محادثة ذكاء اصطناعي محلي صغير وطُوِّر بشكل مستقل، مقارنةً ببدائل موثقة بشكل أفضل مثل Loci وPrivate LLM وPocketPal AI.',
    readTime: '٧ دقائق للقراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'مراجعة Chatty-mini',
    targetKeywords: [
      'مراجعة chatty-mini',
      'chatty-mini android',
      'chatty-mini gguf',
      'chatty-mini ذكاء اصطناعي محلي',
      'chatty-mini خصوصية',
      'chatty-mini محادثة دون اتصال',
      'تطبيق محادثة gguf android',
      'مساحة عمل ذكاء اصطناعي محلي android',
    ],
    current_models_mentioned: [
      'SmolLM2-360M',
    ],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**Chatty-mini تطبيق Android مجاني ومفتوح المصدر من Fractal Media Infrastructure يشغّل نماذج GGUF على هاتفك.** وفق [صفحة Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini)، يعمل النموذج المرفق دون إنترنت، ويمكنك استيراد ملفات GGUF الخاصة بك، ولا يُستخدم مزوّدو السحابة إلا إذا أعددتهم بمفتاح API خاص بك.',
    quickAnswerTop: {
      ar: {
        question: 'هل يستحق Chatty-mini التثبيت لمحادثة ذكاء اصطناعي دون اتصال على Android؟',
        answer: 'يستحق التجربة إن أردت تطبيق Android مجانيًا ومفتوح المصدر (AGPLv3) يشغّل نماذج GGUF على الهاتف. تقول صفحة Google Play إن نموذجًا صغيرًا مرفق. السحابة اختيارية وتحتاج مفتاح API خاصًا بك. لم تختبره PromptQuorum.',
        bullets: [
          'لنظام Android فقط؛ لا توجد نسخة مدرجة لـ iOS أو للحاسوب.',
          'مجاني، بلا إعلانات ولا مشتريات داخلية، حسب صفحة المتجر.',
          'الشيفرة المصدرية برخصة AGPLv3 على [GitHub](https://github.com/instance001/chatty-mini).',
          'محلي افتراضيًا؛ السحابة اختيارية بمفتاح API خاص بك.',
          'لم تختبر PromptQuorum السرعة ولا جودة الإجابات ولا سلوك الخصوصية.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'ما هو Chatty-mini',
        anchor: 'what-is-chatty-mini',
      },
      {
        label: 'الميزات',
        anchor: 'what-it-does',
      },
      {
        label: 'كيف تشغّل نموذج GGUF',
        anchor: 'run-gguf-on-android',
      },
      {
        label: 'متطلبات الجهاز',
        anchor: 'platform',
      },
      {
        label: 'الخصوصية واستخدام السحابة',
        anchor: 'unverified',
      },
      {
        label: 'Chatty-mini وتطبيقات Android أخرى',
        anchor: 'vs-alternatives',
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use',
      },
      {
        label: 'لمن لا يناسب',
        anchor: 'who-should-not-use',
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
        label: 'قراءات ذات صلة',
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
            text: 'Chatty-mini تطبيق Android مجاني برخصة AGPLv3 من Fractal Media Infrastructure يشغّل نماذج GGUF على الهاتف، ويمكنه استخدام السحابة بمفتاح API خاص بك.',
          },
          {
            type: 'plain-terms',
            text: 'هو تطبيق محادثة يمكن أن يعمل فيه نموذج الذكاء الاصطناعي على هاتفك بدلًا من خادم. ينشر المطوّر الشيفرة المصدرية وسياسة خصوصية. ويمكنك ربط خدمة سحابية، لكن فقط إذا أعددتها بنفسك.',
          },
        ],
        items: [
          'تطبيق Android بمعرّف io.instance001.chatmini، تنشره Fractal Media Infrastructure.',
          'نموذج محلي مرفق (SmolLM2-360M حسب ملاحظات التحديث في Play) مع استيراد ملفات GGUF الخاصة بك.',
          'مجاني، بلا إعلانات ولا مشتريات داخلية ولا حساب، حسب صفحة المتجر.',
          'الشيفرة المصدرية على GitHub برخصة AGPLv3.',
          'سحابة اختيارية: OpenAI أو Anthropic أو Gemini أو xAI أو DeepSeek أو نقطة وصول متوافقة مع OpenAI.',
          'حُدّث على Google Play في 15 سبتمبر 2026؛ آخر إيداع في المستودع في 14 أكتوبر 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'المعلومات من [صفحة Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini) و[مستودع GitHub](https://github.com/instance001/chatty-mini) و[سياسة الخصوصية](https://instance001.github.io/privacy/chatty-mini.html). لم تختبر PromptQuorum التطبيق.',
          },
        ],
      },
      overview: {
        id: 'what-is-chatty-mini',
        title: 'ما هو Chatty-mini',
        content: [
          'يُنشر Chatty-mini على Google Play باسم "Chatty-mini: Your Personal, Private AI Workspace" من Fractal Media Infrastructure، التي تدير أيضًا [موقعًا للمطوّر](https://instance001.github.io).',
          'يصف [ملف README على GitHub](https://github.com/instance001/chatty-mini) تطبيق Flutter بتصميم طولي لمحادثة GGUF على الهواتف الصغيرة: محلي افتراضيًا والسحابة اختيارية، ويذكر أجهزة مثل Samsung A21s هدفًا له.',
        ],
        note: 'GGUF صيغة ملفات لنماذج لغوية مفتوحة الأوزان تعمل محليًا، مثلًا عبر llama.cpp. يتضمن المستودع الشيفرة المصدرية لـ llama.cpp.',
      },
      whatItDoes: {
        id: 'what-it-does',
        title: 'الميزات',
        items: [
          '**نموذج محلي مرفق.** تقول صفحة المتجر إن نموذجًا صغيرًا مضمّن ويعمل دون إنترنت بعد التثبيت.',
          '**ملفات GGUF الخاصة بك.** تستوردها عبر منتقي الملفات في Android وتسندها إلى دورين: Main AI وBookkeeper (للتلخيص والذاكرة).',
          '**ملفات الصندوق الرملي.** مساحة خاصة لملفات .md و.txt و.json يمكن تصديرها.',
          '**ملفات الشخصيات.** مطالبات نظام محفوظة تتنقل بينها.',
          '**تقييم ملاءمة النموذج.** يصنّف التطبيق النموذج لهاتفك: Reasonable أو Caution أو High Risk.',
          '**سحابة اختيارية.** تضيف مفتاح API؛ ويقول المطوّر إنه لا يوجد انتقال تلقائي إلى السحابة.',
        ],
      },
      setup: {
        id: 'run-gguf-on-android',
        title: 'كيف تشغّل نموذج GGUF',
        content: 'تتبع الخطوات [دليل المستخدم](https://github.com/instance001/chatty-mini/blob/main/docs/USER_MANUAL.md) في المستودع. الدليل وملف APK المباشر (v1.0.0-b3، 15 أغسطس 2026) أقدم من تحديث Play الذي أضاف نموذجًا مرفقًا، لذا يُرجّح أنك تستطيع مع نسخة Play الحالية تخطي الاستيراد وبدء المحادثة مباشرة.',
        numberedItems: [
          'ثبّت Chatty-mini من [Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini) أو ملف APK من [إصدارات GitHub](https://github.com/instance001/chatty-mini/releases).',
          'افتح التطبيق وتأكد من أن التخزين ومحرك التشغيل جاهزان.',
          'افتح قائمة النماذج في الشريط العلوي واضغط Import GGUF.',
          'اختر ملف .gguf؛ ينسخه التطبيق إلى تخزينه الخاص.',
          'أسنده إلى Main AI، ويمكنك إسناد نموذج آخر إلى Bookkeeper.',
          'راجع تقييم النموذج. إذا ظهر High Risk فاستخدم نموذجًا أصغر.',
        ],
      },
      platform: {
        id: 'platform',
        title: 'متطلبات الجهاز',
        itemHeadings: true,
        columns: [
          'البند',
          'ما تقوله المصادر',
          'غير منشور',
        ],
        rows: [
          {
            'البند': 'المعالج',
            'ما تقوله المصادر': 'البناء يستهدف ARM بمعمارية 64 بت فقط (arm64-v8a)',
            'غير منشور': 'الرقاقات المدعومة أو استخدام GPU',
          },
          {
            'البند': 'إصدار Android',
            'ما تقوله المصادر': 'غير مذكور في المصادر التي راجعناها',
            'غير منشور': 'الحد الأدنى للإصدار',
          },
          {
            'البند': 'الذاكرة RAM',
            'ما تقوله المصادر': 'يقيّم التطبيق كل نموذج حسب هاتفك',
            'غير منشور': 'حد أدنى للذاكرة',
          },
          {
            'البند': 'التخزين',
            'ما تقوله المصادر': 'تُنسخ النماذج المستوردة داخل التطبيق',
            'غير منشور': 'حجم التطبيق مع النموذج',
          },
          {
            'البند': 'السرعة',
            'ما تقوله المصادر': 'ينصح الدليل بملفات GGUF صغيرة للهواتف الصغيرة',
            'غير منشور': 'الرموز في الثانية',
          },
        ],
      },
      unverified: {
        id: 'unverified',
        title: 'الخصوصية واستخدام السحابة',
        content: [
          'وفق [سياسة الخصوصية](https://instance001.github.io/privacy/chatty-mini.html) (السارية من 17 يوليو 2026)، تبقى محادثات GGUF المحلية وملفات التطبيق على الجهاز، بلا أدوات تحليلات ولا حساب.',
          'إذا اخترت نموذجًا سحابيًا، يُرسل طلبك والسياق المرتبط به (كالملخصات أو محتوى الصندوق الرملي) مباشرة إلى المزوّد. تُحفظ مفاتيح API مشفّرة عبر Android Keystore.',
          'يمكن للتطبيق إرسال بلاغ عن محتوى الذكاء الاصطناعي إلى المطوّر، لكن فقط إذا اخترت ردًا وراجعت المعاينة وضغطت إرسال.',
          'يصرّح المطوّر على Google Play بأنه لا يجمع بيانات ولا يشاركها. هذه تصريحات المطوّر؛ لم تفحص PromptQuorum حركة الشبكة ولم تدقق الشيفرة.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Chatty-mini وتطبيقات Android أخرى',
        itemHeadings: true,
        columns: [
          'التطبيق',
          'المصدر والرخصة',
          'المنصات',
          'النماذج',
        ],
        rows: [
          {
            'التطبيق': 'Chatty-mini',
            'المصدر والرخصة': 'مفتوح المصدر، AGPLv3',
            'المنصات': 'Android',
            'النماذج': 'نموذج مرفق، ملفات GGUF، سحابة اختيارية',
          },
          {
            'التطبيق': '[SmolChat](https://github.com/shubham0204/SmolChat-Android)',
            'المصدر والرخصة': 'مفتوح المصدر، Apache 2.0',
            'المنصات': 'Android',
            'النماذج': 'ملفات GGUF عبر llama.cpp',
          },
          {
            'التطبيق': '[OfflineLLM](https://github.com/jegly/OfflineLLM)',
            'المصدر والرخصة': 'مفتوح المصدر، Apache 2.0 حسب README',
            'المنصات': 'Android 13+',
            'النماذج': 'ملفاتك؛ بلا إذن إنترنت حسب README',
          },
          {
            'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
            'المصدر والرخصة': 'مفتوح المصدر، MIT',
            'المنصات': 'iPhone وiPad وAndroid',
            'النماذج': 'ملفات GGUF مثلًا من Hugging Face',
          },
          {
            'التطبيق': '[Loci](/ar/power-local-llm/loci-ai-review-offline-local-ai)',
            'المصدر والرخصة': 'لم نجد شيفرة عامة',
            'المنصات': 'iPhone وiPad وAndroid وMac وWindows',
            'النماذج': 'مكتبة منتقاة؛ دون استيراد GGUF',
          },
          {
            'التطبيق': '[Private LLM](/ar/power-local-llm/private-llm-review)',
            'المصدر والرخصة': 'لم نجد شيفرة عامة',
            'المنصات': 'iPhone وiPad وMac',
            'النماذج': 'أكثر من 140 نموذجًا حسب المطوّر',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**تريد تطبيق محادثة مجانيًا ومفتوح المصدر على Android.** يمكنك قراءة الشيفرة وسياسة الخصوصية.',
          '**تريد البدء دون اختيار نموذج.** تقول صفحة المتجر إن نموذجًا مرفقًا.',
          '**لديك ملفات GGUF خاصة** وتريد دورين منفصلين للمحادثة والذاكرة.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'لمن لا يناسب',
        items: [
          '**تحتاج إلى iPhone أو Mac أو Windows.** المدرج هو Android فقط.',
          '**تحتاج إلى سجل طويل مثبت.** التطبيق صغير وحديث؛ أُنشئ المستودع في يوليو 2026.',
          '**تحتاج إلى تطبيق لا يصل إلى الإنترنت إطلاقًا.** يطلب Chatty-mini إذن الإنترنت للسحابة الاختيارية.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما هو Chatty-mini؟',
            a: 'تطبيق Android مجاني من Fractal Media Infrastructure يشغّل نماذج GGUF على الهاتف مع مزوّدي سحابة اختياريين. المعرّف io.instance001.chatmini.',
          },
          {
            q: 'هل Chatty-mini مجاني؟',
            a: 'نعم. تقول صفحة Google Play إنه مجاني تمامًا بلا إعلانات ولا مشتريات داخلية. قد يتقاضى مزوّد السحابة رسومًا على استخدام API.',
          },
          {
            q: 'هل Chatty-mini مفتوح المصدر؟',
            a: 'نعم. الشيفرة على [GitHub](https://github.com/instance001/chatty-mini) برخصة GNU Affero General Public License v3.0 (AGPLv3).',
          },
          {
            q: 'هل يعمل Chatty-mini دون اتصال؟',
            a: 'يقول المطوّر إن النماذج المحلية تعمل دون إنترنت بعد التثبيت، أما السحابة فتحتاج اتصالًا. لم تختبر PromptQuorum وضع الطيران.',
          },
          {
            q: 'ما النماذج التي يشغّلها Chatty-mini؟',
            a: 'ملفات GGUF. تذكر ملاحظات التحديث في Play نموذج SmolLM2-360M مرفقًا. يعتمد تشغيل نموذج معيّن على الملف وهاتفك.',
          },
          {
            q: 'كيف أشغّل نموذج GGUF على Android باستخدام Chatty-mini؟',
            a: 'افتح قائمة النماذج واضغط Import GGUF واختر الملف وأسنده إلى Main AI. في الهواتف قليلة الذاكرة تناسبك النماذج الصغيرة.',
          },
          {
            q: 'هل يتوفر Chatty-mini على iPhone أو iPad؟',
            a: 'لا توجد نسخة مدرجة لـ iOS أو iPadOS. إنه تطبيق Android.',
          },
          {
            q: 'هل يحترم Chatty-mini الخصوصية؟',
            a: 'تقول السياسة إن المحادثات المحلية تبقى على الجهاز وإن السحابة تُستخدم فقط عند اختيار نموذج سحابي. لم تتحقق PromptQuorum من ذلك بنفسها.',
          },
          {
            q: 'متى حُدّث Chatty-mini آخر مرة؟',
            a: 'يعرض Google Play تاريخ 15 سبتمبر 2026، وآخر إيداع في المستودع بتاريخ 14 أكتوبر 2026.',
          },
          {
            q: 'من أين أنزّل Chatty-mini؟',
            a: 'من [Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini) أو ملف APK من [إصدارات GitHub](https://github.com/instance001/chatty-mini/releases). إصدار APK رقم v1.0.0-b3 بتاريخ 15 أغسطس 2026 وقد يكون أقدم من نسخة Play.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Chatty-mini تطبيق Android صغير ومجاني ومفتوح المصدر للمحادثة مع نماذج GGUF على الهاتف، مع سياسة خصوصية منشورة وسحابة اختيارية تحت تحكمك. حدوده: تاريخ قصير، وAndroid فقط، ولا أرقام منشورة للحد الأدنى من الذاكرة أو السرعة. لم تختبره PromptQuorum. جرّبه بنموذج صغير وراجع قسم أمان البيانات قبل استخدامه لمحتوى حساس.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Chatty-mini على Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini): الوصف والسعر وتاريخ التحديث وأمان البيانات.',
          '[Chatty-mini على GitHub](https://github.com/instance001/chatty-mini): README والدليل والرخصة والإصدارات.',
          '[سياسة خصوصية Chatty-mini](https://instance001.github.io/privacy/chatty-mini.html): معالجة البيانات واستخدام السحابة.',
          '[SmolChat](https://github.com/shubham0204/SmolChat-Android) و[OfflineLLM](https://github.com/jegly/OfflineLLM): ملفات README المستخدمة في المقارنة.',
          '[Loci على App Store](https://apps.apple.com/us/app/loci-private-local-ai/id6762100748) و[Private LLM](https://privatellm.app/en): للمقارنة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Loci AI](/ar/power-local-llm/loci-ai-review-offline-local-ai): بديل متعدد المنصات.',
          '[أفضل تطبيقات النماذج اللغوية المحلية على Android](/ar/power-local-llm/best-local-llm-apps-android-2026): جولة على تطبيقات Android.',
          '[أفضل نماذج LLM للهواتف](/ar/power-local-llm/mobile-llm-models-phi4-gemma-smollm): أي النماذج تناسب الهاتف.',
          '[نماذج محلية على الجهاز اللوحي](/ar/power-local-llm/run-ai-on-tablet-ipad-android): دليل الأجهزة اللوحية.',
          '[دليل برمجيات النماذج المحلية](/ar/directory): أدوات أخرى.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'مراجعة Chatty-mini (2026): محادثة GGUF خاصة ومحلية على Android',
      description:
        'مراجعة Chatty-mini: تطبيق Android مصمم للعرض العمودي يشغّل نماذج GGUF محليًا لمحادثة خاصة دون اتصال بالإنترنت. ما تؤكده صفحة Google Play، وما لا تؤكده، ولمن يناسب هذا التطبيق.',
      url: 'https://www.promptquorum.com/ar/power-local-llm/chatty-mini-review',
      inLanguage: 'ar',
      datePublished: '2026-09-04',
      dateModified: '2026-12-13',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'مستخدمو Android الذين يقيّمون تطبيقات محادثة ذكاء اصطناعي محلية قائمة على GGUF' },
      about: [
        { '@type': 'Thing', name: 'Chatty-mini' },
        { '@type': 'Thing', name: 'GGUF' },
        { '@type': 'Thing', name: 'Android' },
        { '@type': 'Thing', name: 'Local LLM' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/ar/power-local-llm/chatty-mini-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/ar/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'مراجعة Chatty-mini (2026)', item: 'https://www.promptquorum.com/ar/power-local-llm/chatty-mini-review' },
      ],
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-04',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chatty-mini-review-hero-ko.webp',
    title: 'Chatty-mini 리뷰: Android용 프라이빗 로컬 GGUF 채팅',
    seoTitle: 'Chatty-mini 리뷰: Android 로컬 GGUF 채팅 앱',
    intro: 'Chatty-mini는 Fractal Media Infrastructure의 무료 Android 앱으로, 휴대전화에서 GGUF 모델을 실행합니다. 2026년 9월 15일에 업데이트된 [Google Play 등록 정보](https://play.google.com/store/apps/details?id=io.instance001.chatmini)에 따르면 로컬 모델이 포함되어 있고, 계정이 필요 없으며, 광고와 인앱 구매가 없고, 클라우드 AI는 본인의 API 키를 쓰는 선택 기능입니다. 소스 코드는 AGPLv3로 [GitHub](https://github.com/instance001/chatty-mini)에 공개되어 있습니다(마지막 커밋 2026년 10월 14일). PromptQuorum은 이 앱을 테스트하지 않았으며, 본 리뷰는 등록 정보, 저장소, 개인정보 처리방침을 바탕으로 합니다.',
    metaDescription: 'Chatty-mini 리뷰: GGUF 모델을 기기에서 로컬로 실행해 프라이빗하고 오프라인 채팅을 제공하는 세로 화면 중심 Android 앱. Google Play 등록 정보가 확인해 주는 것, 확인해 주지 않는 것, 그리고 어떤 사용자에게 적합한지 살펴봅니다.',
    twitterDescription: 'Chatty-mini: 기기에서 GGUF 채팅을 하는 무료 AGPLv3 Android 앱이며, 본인 API 키로 클라우드를 선택해 쓸 수 있습니다. 공개 자료 기반입니다.',
    audience: 'Loci, Private LLM, PocketPal AI처럼 문서화가 잘 되어 있는 대안과 비교하며, 소규모 독립 개발 로컬 AI 채팅 앱을 검토 중인 Android 사용자.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Chatty-mini 리뷰',
    targetKeywords: [
      'chatty-mini 리뷰',
      'chatty-mini android',
      'chatty-mini gguf',
      'chatty-mini 로컬 ai',
      'chatty-mini 프라이빗 ai',
      'chatty-mini 오프라인 채팅',
      'gguf 채팅 앱 android',
      '로컬 ai 워크스페이스 android',
    ],
    current_models_mentioned: [
      'SmolLM2-360M',
    ],
    current_hardware_mentioned: [
      'Android',
    ],
    leadAnswerBlock: '**Chatty-mini는 Fractal Media Infrastructure가 만든 무료 오픈 소스 Android 앱으로, 휴대전화에서 GGUF 모델을 실행합니다.** [Google Play 등록 정보](https://play.google.com/store/apps/details?id=io.instance001.chatmini)에 따르면 내장 모델은 인터넷 없이 동작하고, 본인의 GGUF 파일을 가져올 수 있으며, 클라우드 제공업체는 본인의 API 키로 설정한 경우에만 사용됩니다.',
    quickAnswerTop: {
      ko: {
        question: 'Android에서 오프라인 AI 채팅용으로 Chatty-mini를 설치할 만합니까?',
        answer: '휴대전화에서 GGUF 모델을 실행하는 무료 오픈 소스(AGPLv3) Android 앱을 원한다면 써 볼 만합니다. Play 등록 정보에 따르면 작은 모델이 포함되어 있습니다. 클라우드는 선택 사항이며 본인의 API 키가 필요합니다. PromptQuorum은 테스트하지 않았습니다.',
        bullets: [
          'Android 전용이며 iOS나 데스크톱 버전은 등록되어 있지 않습니다.',
          '등록 정보에 따르면 무료이며 광고와 인앱 구매가 없습니다.',
          '소스 코드는 AGPLv3로 [GitHub](https://github.com/instance001/chatty-mini)에 공개되어 있습니다.',
          '기본은 로컬 실행이며, 클라우드는 본인 API 키를 쓰는 선택 기능입니다.',
          'PromptQuorum은 속도, 답변 품질, 개인정보 동작을 테스트하지 않았습니다.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: 'Chatty-mini란 무엇인가',
        anchor: 'what-is-chatty-mini',
      },
      {
        label: '주요 기능',
        anchor: 'what-it-does',
      },
      {
        label: 'GGUF 모델 실행 방법',
        anchor: 'run-gguf-on-android',
      },
      {
        label: '기기 요구 사항',
        anchor: 'platform',
      },
      {
        label: '개인정보와 클라우드 사용',
        anchor: 'unverified',
      },
      {
        label: '다른 Android 앱과의 비교',
        anchor: 'vs-alternatives',
      },
      {
        label: '적합한 사용자',
        anchor: 'who-should-use',
      },
      {
        label: '적합하지 않은 사용자',
        anchor: 'who-should-not-use',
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
        label: '관련 읽을거리',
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
            text: 'Chatty-mini는 Fractal Media Infrastructure의 무료 AGPLv3 Android 앱으로, 휴대전화에서 GGUF 모델을 실행하며 본인 API 키로 클라우드 AI를 선택해 쓸 수 있습니다.',
          },
          {
            type: 'plain-terms',
            text: 'AI 모델이 서버가 아닌 본인 휴대전화에서 실행될 수 있는 채팅 앱입니다. 개발자는 소스 코드와 개인정보 처리방침을 공개합니다. 클라우드 서비스도 연결할 수 있지만 직접 설정한 경우에만 사용됩니다.',
          },
        ],
        items: [
          '패키지 ID io.instance001.chatmini, 게시자는 Fractal Media Infrastructure입니다.',
          '내장 로컬 모델(Play 업데이트 내용상 SmolLM2-360M)과 본인 GGUF 파일 가져오기를 지원합니다.',
          '등록 정보에 따르면 무료이며 광고, 인앱 구매, 계정이 없습니다.',
          '소스 코드는 GitHub에서 AGPLv3로 공개됩니다.',
          '선택형 클라우드: OpenAI, Anthropic, Gemini, xAI, DeepSeek 또는 OpenAI 호환 사용자 지정 엔드포인트.',
          'Google Play 업데이트는 2026년 9월 15일, 저장소의 마지막 커밋은 2026년 10월 14일입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '본문의 사실은 [Google Play 등록 정보](https://play.google.com/store/apps/details?id=io.instance001.chatmini), [GitHub 저장소](https://github.com/instance001/chatty-mini), [개인정보 처리방침](https://instance001.github.io/privacy/chatty-mini.html)에 근거합니다. PromptQuorum은 이 앱을 테스트하지 않았습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-chatty-mini',
        title: 'Chatty-mini란 무엇인가',
        content: [
          'Chatty-mini는 Google Play에 "Chatty-mini: Your Personal, Private AI Workspace"라는 이름으로 Fractal Media Infrastructure가 게시했으며, 이 팀은 [개발자 웹사이트](https://instance001.github.io)도 운영합니다.',
          '[GitHub README](https://github.com/instance001/chatty-mini)는 소형 휴대전화에서 GGUF 채팅을 하는 세로 화면 중심 Flutter 앱이라고 설명합니다. 기본은 로컬 추론이고 클라우드는 선택이며, Samsung A21s 같은 기기를 대상으로 한다고 밝힙니다.',
        ],
        note: 'GGUF는 llama.cpp 등으로 로컬 실행하는 공개 가중치 언어 모델용 파일 형식입니다. 저장소에는 llama.cpp 소스 코드가 포함되어 있습니다.',
      },
      whatItDoes: {
        id: 'what-it-does',
        title: '주요 기능',
        items: [
          '**내장 로컬 모델.** 등록 정보에 따르면 작은 모델이 포함되어 설치 후 인터넷 없이 동작합니다.',
          '**본인의 GGUF 파일.** Android 파일 선택기로 가져와 Main AI와 Bookkeeper(요약·기억용) 두 역할에 지정합니다.',
          '**샌드박스 파일.** .md, .txt, .json 파일용 비공개 작업 공간이며 내보낼 수 있습니다.',
          '**캐릭터 프로필.** 저장한 시스템 프롬프트를 바꿔 가며 쓸 수 있습니다.',
          '**모델 적합도 표시.** 앱이 휴대전화 기준으로 Reasonable, Caution, High Risk를 표시합니다.',
          '**선택형 클라우드.** API 키를 등록해 사용하며, 개발자는 자동 클라우드 전환이 없다고 밝힙니다.',
        ],
      },
      setup: {
        id: 'run-gguf-on-android',
        title: 'GGUF 모델 실행 방법',
        content: '아래 단계는 저장소의 [사용자 설명서](https://github.com/instance001/chatty-mini/blob/main/docs/USER_MANUAL.md)를 따릅니다. 설명서와 직접 배포 APK(v1.0.0-b3, 2026년 8월 15일)는 내장 모델을 추가한 Play 업데이트보다 이전 것이므로, 현재 Play 버전에서는 가져오기를 건너뛰고 바로 대화할 수 있을 가능성이 높습니다.',
        numberedItems: [
          '[Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini)에서 설치하거나 [GitHub 릴리스](https://github.com/instance001/chatty-mini/releases)의 APK를 받습니다.',
          '앱을 열고 저장 공간과 런타임이 준비 상태인지 확인합니다.',
          '상단 바에서 모델 목록을 열고 Import GGUF를 누릅니다.',
          '.gguf 파일을 선택하면 앱의 비공개 저장 공간에 복사됩니다.',
          'Main AI에 지정하고, 필요하면 Bookkeeper에 다른 모델을 지정합니다.',
          '적합도 표시를 확인합니다. High Risk라면 더 작은 모델을 사용합니다.',
        ],
      },
      platform: {
        id: 'platform',
        title: '기기 요구 사항',
        itemHeadings: true,
        columns: [
          '항목',
          '자료의 내용',
          '공개되지 않음',
        ],
        rows: [
          {
            '항목': '프로세서',
            '자료의 내용': '빌드 대상은 64비트 ARM(arm64-v8a)뿐입니다',
            '공개되지 않음': '지원 칩셋이나 GPU 사용',
          },
          {
            '항목': 'Android 버전',
            '자료의 내용': '확인한 자료에는 없습니다',
            '공개되지 않음': '최소 버전',
          },
          {
            '항목': 'RAM',
            '자료의 내용': '앱이 모델별로 휴대전화 적합도를 표시합니다',
            '공개되지 않음': '최소 RAM 수치',
          },
          {
            '항목': '저장 공간',
            '자료의 내용': '가져온 모델은 앱 안에 복사됩니다',
            '공개되지 않음': '모델 포함 앱 용량',
          },
          {
            '항목': '속도',
            '자료의 내용': '설명서는 소형 휴대전화에 작은 GGUF를 권합니다',
            '공개되지 않음': '초당 토큰 수',
          },
        ],
      },
      unverified: {
        id: 'unverified',
        title: '개인정보와 클라우드 사용',
        content: [
          '[개인정보 처리방침](https://instance001.github.io/privacy/chatty-mini.html)(2026년 7월 17일 시행)에 따르면 로컬 GGUF 대화와 앱 파일은 기기에 남으며 분석 SDK와 계정이 없습니다.',
          '클라우드 모델을 선택하면 프롬프트와 관련 맥락(요약, 샌드박스 내용 등)이 해당 제공업체로 직접 전송됩니다. API 키는 Android Keystore로 암호화해 저장합니다.',
          '앱에서 AI 콘텐츠 신고를 개발자에게 보낼 수 있지만, 답변을 선택하고 미리보기를 확인한 뒤 전송을 눌러야만 전송됩니다.',
          '개발자는 Google Play에서 데이터를 수집하거나 공유하지 않는다고 신고했습니다. 이는 개발자의 진술이며, PromptQuorum은 네트워크 트래픽을 검사하거나 코드를 감사하지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '다른 Android 앱과의 비교',
        itemHeadings: true,
        columns: [
          '앱',
          '소스와 라이선스',
          '플랫폼',
          '모델',
        ],
        rows: [
          {
            '앱': 'Chatty-mini',
            '소스와 라이선스': '오픈 소스, AGPLv3',
            '플랫폼': 'Android',
            '모델': '내장 모델, 본인 GGUF, 선택형 클라우드',
          },
          {
            '앱': '[SmolChat](https://github.com/shubham0204/SmolChat-Android)',
            '소스와 라이선스': '오픈 소스, Apache 2.0',
            '플랫폼': 'Android',
            '모델': 'llama.cpp로 GGUF 실행',
          },
          {
            '앱': '[OfflineLLM](https://github.com/jegly/OfflineLLM)',
            '소스와 라이선스': '오픈 소스, README 기준 Apache 2.0',
            '플랫폼': 'Android 13+',
            '모델': '본인 GGUF, README상 인터넷 권한 없음',
          },
          {
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '소스와 라이선스': '오픈 소스, MIT',
            '플랫폼': 'iPhone, iPad, Android',
            '모델': 'Hugging Face 등의 GGUF',
          },
          {
            '앱': '[Loci](/ko/power-local-llm/loci-ai-review-offline-local-ai)',
            '소스와 라이선스': '공개 소스 확인 안 됨',
            '플랫폼': 'iPhone, iPad, Android, Mac, Windows',
            '모델': '선별 라이브러리, GGUF 가져오기 불가',
          },
          {
            '앱': '[Private LLM](/ko/power-local-llm/private-llm-review)',
            '소스와 라이선스': '공개 소스 확인 안 됨',
            '플랫폼': 'iPhone, iPad, Mac',
            '모델': '개발자 기준 140개 이상',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '**무료 오픈 소스 Android 채팅 앱을 원하는 사용자.** 코드와 개인정보 처리방침을 읽을 수 있습니다.',
          '**모델을 고르지 않고 시작하려는 사용자.** 등록 정보에 따르면 모델이 포함되어 있습니다.',
          '**본인의 GGUF 파일이 있고** 대화와 기억 역할을 나누려는 사용자.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '적합하지 않은 사용자',
        items: [
          '**iPhone, Mac, Windows가 필요한 사용자.** 등록된 것은 Android뿐입니다.',
          '**검증된 이력이 필요한 사용자.** 작고 새로운 앱이며 저장소는 2026년 7월에 만들어졌습니다.',
          '**인터넷 접근이 전혀 없는 앱이 필요한 사용자.** Chatty-mini는 선택형 클라우드를 위해 인터넷 권한을 요청합니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Chatty-mini란 무엇입니까?',
            a: 'Fractal Media Infrastructure의 무료 Android 앱으로, 휴대전화에서 GGUF 모델을 실행하고 클라우드 제공업체를 선택해 쓸 수 있습니다. 패키지 ID는 io.instance001.chatmini입니다.',
          },
          {
            q: 'Chatty-mini는 무료입니까?',
            a: '그렇습니다. Google Play 등록 정보는 광고와 인앱 구매 없이 완전 무료라고 밝힙니다. 클라우드 제공업체는 API 사용료를 청구할 수 있습니다.',
          },
          {
            q: 'Chatty-mini는 오픈 소스입니까?',
            a: '그렇습니다. 코드는 [GitHub](https://github.com/instance001/chatty-mini)에 GNU Affero General Public License v3.0(AGPLv3)으로 공개되어 있습니다.',
          },
          {
            q: 'Chatty-mini는 오프라인에서 동작합니까?',
            a: '개발자에 따르면 로컬 모델은 설치 후 인터넷 없이 동작합니다. 클라우드 모델은 연결이 필요합니다. PromptQuorum은 비행기 모드 테스트를 하지 않았습니다.',
          },
          {
            q: 'Chatty-mini는 어떤 모델을 실행합니까?',
            a: 'GGUF 파일입니다. Play 업데이트 내용에는 내장 SmolLM2-360M이 언급됩니다. 특정 모델의 동작 여부는 파일과 휴대전화에 따라 다릅니다.',
          },
          {
            q: 'Chatty-mini로 Android에서 GGUF 모델을 실행하려면 어떻게 합니까?',
            a: '모델 목록을 열고 Import GGUF를 누른 뒤 파일을 골라 Main AI에 지정합니다. 메모리가 적은 휴대전화에는 작은 모델이 적합합니다.',
          },
          {
            q: 'iPhone이나 iPad에서 쓸 수 있습니까?',
            a: 'iOS나 iPadOS 버전은 등록되어 있지 않습니다. Android 앱입니다.',
          },
          {
            q: 'Chatty-mini는 개인정보를 보호합니까?',
            a: '처리방침에 따르면 로컬 대화는 기기에 남고 클라우드는 클라우드 모델을 선택할 때만 사용됩니다. PromptQuorum이 직접 검증한 것은 아닙니다.',
          },
          {
            q: 'Chatty-mini는 언제 마지막으로 업데이트되었습니까?',
            a: 'Google Play에는 2026년 9월 15일로 표시됩니다. 저장소의 마지막 커밋은 2026년 10월 14일입니다.',
          },
          {
            q: 'Chatty-mini는 어디에서 받습니까?',
            a: '[Google Play](https://play.google.com/store/apps/details?id=io.instance001.chatmini) 또는 [GitHub 릴리스](https://github.com/instance001/chatty-mini/releases)의 APK에서 받습니다. APK 릴리스 v1.0.0-b3은 2026년 8월 15일 것으로 Play 버전보다 오래되었을 수 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'Chatty-mini는 휴대전화에서 GGUF 모델과 대화하는 작고 무료인 오픈 소스 Android 앱으로, 개인정보 처리방침을 공개하고 클라우드는 사용자가 선택할 때만 씁니다. 한계는 짧은 이력, Android 전용, 최소 RAM과 속도 수치가 공개되지 않았다는 점입니다. PromptQuorum은 테스트하지 않았습니다. 작은 모델로 먼저 써 보고, 민감한 내용을 다루기 전에 데이터 보안 항목을 확인하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Google Play의 Chatty-mini](https://play.google.com/store/apps/details?id=io.instance001.chatmini): 설명, 가격, 업데이트 날짜, 데이터 보안.',
          '[GitHub의 Chatty-mini](https://github.com/instance001/chatty-mini): README, 설명서, 라이선스, 릴리스.',
          '[Chatty-mini 개인정보 처리방침](https://instance001.github.io/privacy/chatty-mini.html): 데이터 처리와 클라우드 사용.',
          '[SmolChat](https://github.com/shubham0204/SmolChat-Android)과 [OfflineLLM](https://github.com/jegly/OfflineLLM): 비교에 사용한 README.',
          '[App Store의 Loci](https://apps.apple.com/us/app/loci-private-local-ai/id6762100748)와 [Private LLM](https://privatellm.app/en): 비교.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[Loci AI 리뷰](/ko/power-local-llm/loci-ai-review-offline-local-ai): 여러 플랫폼을 지원하는 대안.',
          '[Android용 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-android-2026): Android 앱 모음.',
          '[모바일 LLM 모델](/ko/power-local-llm/mobile-llm-models-phi4-gemma-smollm): 휴대전화에 들어가는 모델.',
          '[태블릿에서 로컬 LLM 실행](/ko/power-local-llm/run-ai-on-tablet-ipad-android): 태블릿 안내.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 다른 도구.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Chatty-mini 리뷰(2026): Android용 프라이빗 로컬 GGUF 채팅',
      description:
        'Chatty-mini 리뷰: GGUF 모델을 기기에서 로컬로 실행해 프라이빗하고 오프라인 채팅을 제공하는 세로 화면 중심 Android 앱. Google Play 등록 정보가 확인해 주는 것, 확인해 주지 않는 것, 그리고 어떤 사용자에게 적합한지 살펴봅니다.',
      url: 'https://www.promptquorum.com/ko/power-local-llm/chatty-mini-review',
      inLanguage: 'ko',
      datePublished: '2026-09-04',
      dateModified: '2026-12-13',
      author: authorPerson(),
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: '로컬 GGUF 기반 AI 채팅 앱을 평가 중인 Android 사용자' },
      about: [
        { '@type': 'Thing', name: 'Chatty-mini' },
        { '@type': 'Thing', name: 'GGUF' },
        { '@type': 'Thing', name: 'Android' },
        { '@type': 'Thing', name: 'Local LLM' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/ko/power-local-llm/chatty-mini-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/ko/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Chatty-mini 리뷰(2026)', item: 'https://www.promptquorum.com/ko/power-local-llm/chatty-mini-review' },
      ],
    },
  },
}
