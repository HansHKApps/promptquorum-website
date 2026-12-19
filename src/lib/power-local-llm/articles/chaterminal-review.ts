// Mobile LM Server (Chaterminal) Review: Android App for On-Device Models and a Phone-Hosted API
// Slug: chaterminal-review
// Companion to: ollitert-review, pocketpal-ai-review, google-ai-edge-gallery-review, private-mind-review,
// best-local-llm-apps-android-2026
// Sources (re-read 2026-12-19): Google Play listing com.chaterminal.mobilellm (v1.1.19, updated 2026-12-14, Android 8.0+, 1K+,
// 3.5 from 54 US reviews; per-item in-app price per store locale), its Data safety page, the linked privacy policy (effective
// April 2026), github.com/liz535868/mobile-LM-Server (README and images only, not linked from Play), lmstudio.ai/blog/locally-lm-link,
// github.com/NightMean/OlliteRT. chaterminal.com still returned HTTP 403. No source repository was found. No hands-on use, no
// benchmarks; the request came from the site owner, not from the developer: no maker comment.
// Last upstream update 2026-12-14 (< 90 days) => no stale warning.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chaterminal-review-hero-en.webp',
    title: 'Mobile LM Server Review: Android App for Local Models and a Phone-Hosted API',
    seoTitle: 'Mobile LM Server Review: Local Models and API on Android',
    intro:
      'Mobile LM Server (Google Play package com.chaterminal.mobilellm, developer account "chaterminal") is an Android app that, according to its listing, runs GGUF and LiteRT-LM models on the phone and exposes them through OpenAI-compatible and Ollama-compatible endpoints. It contains ads and in-app purchases. This review is based on the Google Play listing and the privacy policy it links, as checked on 19 December 2026; it involved no hands-on use.',
    metaDescription:
      'Mobile LM Server review: Android app that says it runs GGUF and LiteRT-LM models offline and serves an OpenAI-compatible API. Ads and unverified claims.',
    twitterDescription:
      'Mobile LM Server review: an Android app that says it runs GGUF and LiteRT-LM models on the phone and serves an OpenAI-compatible API. What the Google Play listing and privacy policy claim, and what is unverified.',
    audience:
      'Android users and developers who want to run models on a phone or use it as a local API endpoint, and who need to know what the listing and policy confirm, what they do not, and what the app collects.',
    readTime: '8 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mobile LM Server review',
    targetKeywords: [
      'mobile lm server review',
      'chaterminal mobile llm',
      'com.chaterminal.mobilellm',
      'android openai compatible api server phone',
      'run gguf models on android',
      'litert-lm llama.cpp android app',
      'mobile lm server vs ollitert',
    ],
    current_models_mentioned: ['Stable Diffusion', 'DeepSeek'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**Mobile LM Server is a closed-source Android app that says it runs GGUF and LiteRT-LM models offline and turns the phone into an OpenAI-compatible and Ollama-compatible API server.** It is free with ads and in-app purchases, and its privacy policy lists ad-related data collection.',
    quickAnswerTop: {
      en: {
        question: 'Does Mobile LM Server run models offline, and is it free?',
        answer:
          'According to its listing, yes for inference: models run on the phone with no account, and the install is free. The same listing labels the app as containing ads and in-app purchases, and neither the offline claim nor the API was tested here.',
        bullets: [
          'Free install on [Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm), for Android 8.0 or later.',
          'Two engines named in the listing: llama.cpp for GGUF files and LiteRT-LM.',
          'Also listed: on-device image generation, document search, and optional web search and cloud models.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is Mobile LM Server?', anchor: 'what-is-mobile-lm-server' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'Features Confirmed by the Sources', anchor: 'key-features' },
      { label: 'Privacy, Ads and Network Use', anchor: 'privacy' },
      { label: 'Who Should Use It', anchor: 'who-should-use' },
      { label: 'What We Could Not Verify', anchor: 'who-should-not-use' },
      { label: 'Competitors and Alternatives', anchor: 'vs-alternatives' },
      { label: 'Frequently Asked Questions', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Related Reading', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Mobile LM Server is a closed-source Android app that, according to its developer, runs open-weight models on the phone with llama.cpp or LiteRT-LM and offers OpenAI-style and Ollama-style API endpoints to other devices.',
          },
          {
            type: 'plain-terms',
            text: 'You install it from Google Play, load a model and either chat in the app or point a desktop tool at the phone. Hybrid cloud routing and online search are optional extras, and ads are part of the free version.',
          },
        ],
        items: [
          'Developer: a developer account named "chaterminal" with an address in China on the listing; the developer website returned an error when checked.',
          'Reach: the US Google Play page shows 1K+ downloads and a 3.5 average from 54 ratings, so the public track record is small.',
          'Activity: version 1.1.19 was updated on 14 December 2026, so the app is under active development.',
          'Platform: Android 8.0 or later through Google Play; no iPhone, desktop or web build was found.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the Google Play listing and the privacy policy it links, checked on 19 December 2026. PromptQuorum did not install the app, run a model, call the API or measure speed, battery use or network traffic.',
          },
        ],
      },
      overview: {
        id: 'what-is-mobile-lm-server',
        title: 'What Is Mobile LM Server?',
        content: [
          '**Mobile LM Server is an Android app that, according to its Google Play listing, runs open-weight language models on the phone and can act as a small AI server for other devices.** The listing names two engines, LiteRT-LM and llama.cpp (GGUF files), with model downloads from Hugging Face and ModelScope. It also lists offline chat, image generation with selected Stable Diffusion models, a document knowledge base called SiloLibrary, Wikipedia and Wikidata search, and optional cloud models.',
          'The Play title is "Mobile LM Server -LM Studio AI" and the developer account is "Chaterminal". The listing compares its model formats with LM Studio, but the developer shown is not LM Studio. The app is also unrelated to the open-source GitHub terminal chat tool named chaterminal, and it is a different app from [OlliteRT](/power-local-llm/ollitert-review), which also serves a phone-hosted API.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Mobile LM Server is installed from Google Play like any other Android app; no sideloading or terminal is involved.** The developer\'s website link on the listing returned an access-denied error on 19 December 2026, so the privacy policy page is linked separately below.',
        ],
        columns: ['Platform', 'Where to get it'],
        rows: [
          {
            'Platform': 'Android',
            'Where to get it': '[Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm) (free install with ads and in-app purchases, Android 8.0 or later)',
          },
          {
            'Platform': 'Website',
            'Where to get it': '[chaterminal.com](https://chaterminal.com/) (linked from the listing; returned an access-denied error on 19 December 2026)',
          },
          {
            'Platform': 'Privacy policy',
            'Where to get it': '[Privacy policy](https://ledger.chaterminal.com/mobilellm/index.html) (page effective April 2026)',
          },
          {
            'Platform': 'GitHub page',
            'Where to get it': '[liz535868/mobile-LM-Server](https://github.com/liz535868/mobile-LM-Server) (README and images only; no source code or license file; not linked from the Play listing)',
          },
        ],
        note: 'Version reviewed: 1.1.19, shown on Google Play as updated on 14 December 2026. The release note says it added support for some Qualcomm processor NPUs and a separate model search section.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the Google Play description or its release note; none was tested.**',
        ],
        items: [
          '**Local inference.** Models run on the phone through LiteRT-LM or llama.cpp, with CPU, GPU or NPU acceleration. The description limits NPU use to select Google Tensor devices, and the release note adds some Qualcomm processors.',
          '**API server.** Other devices on the local network can use OpenAI-compatible Chat Completions and Completions endpoints or Ollama endpoints, with streaming and API key authentication. The listing also names a browser chat page and server discovery.',
          '**Chat.** Image, voice and document input with compatible models, a Thinking mode, several chats with offline history and custom system prompts.',
          '**Image generation.** Text-to-image and editing of generated images with selected Stable Diffusion models, after the models are downloaded.',
          '**Document knowledge base.** SiloLibrary imports PDF, Office, Markdown, TXT, EPUB and other files, reads text in images by OCR, and offers keyword and semantic search.',
          '**Cloud options.** Cloud fallback or automatic routing to DeepSeek or a custom OpenAI-compatible endpoint, which needs your own API configuration and internet access.',
        ],
        note: 'The listing and the policy are the developer\'s own statements. The installed build is the final authority.',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy, Ads and Network Use',
        content: [
          '**According to the privacy policy, prompts, model output and conversations are never uploaded to any server, but the app does collect usage data for ads.** The policy (effective April 2026) lists app-launch, model-download and model-start events, crash logs and approximate, city-level location, used for ad serving, content optimization and service improvement. The current Play description adds that no chat content goes into anonymous analytics or crash reports and that network features are used only when enabled. The April 2026 policy page does not mention the optional cloud models or web search.',
          'The Google Play Data safety section reads differently: it says "No data collected", yet lists approximate location as data that may be shared for analytics and advertising or marketing. It also says data is encrypted in transit and cannot be deleted. The listing carries "Contains ads" and "In-app purchases" labels, with a US price of $3.99 per item (checked 19 December 2026), and says Wikipedia and Wikidata search are Pro features that free users get through a trial or rewarded ads. One reviewer wrote in September 2026 that hosting the API required watching an ad, and the developer replied that ads could not be removed completely at that time. In a June 2026 reply to another reviewer, the developer referred to a paid remove-ads feature. An October 2026 reviewer, by contrast, wrote that there were no intrusive ads. These are the parties\' own statements and were not tested here.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The app is closed source, so none of these claims can be checked in code, and PromptQuorum has not audited network traffic or permissions. Anyone handling confidential prompts should verify behavior on their own device first.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Android developers who want to try a phone as a local API endpoint.** The listing offers OpenAI-style and Ollama-style endpoints with two engines.',
          '**GGUF users who want a phone-side runner.** llama.cpp support is named in the listing; whether your model file loads is untested.',
          '**People who want chat, image generation and document questions in one Android app.** The listing names all three; output quality was not tested.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Hands-on performance.** Speed, battery use, heat and answer quality were not measured; nothing in this review comes from running the app.',
          '**The models.** The listing names model formats and download sources, but gives no model list or sizes.',
          '**The API.** Which endpoints work, how well the API key protects them and how ads affect a running server were not tested.',
          '**Cloud routing.** What is sent to a cloud endpoint, and when, is not described in detail.',
          '**Hardware needs.** No RAM or storage requirement is stated; the stated floor is Android 8.0.',
          '**License and source code.** No source code was found. The policy footer and a [GitHub page](https://github.com/liz535868/mobile-LM-Server) call the project open source, but that page holds only a README and images, so the app is treated as closed source.',
          '**Permissions.** The permission list was not inspected.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            'App': '[OlliteRT](/power-local-llm/ollitert-review)',
            'Platforms': 'Android',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'Open-source phone-hosted OpenAI-compatible server built on LiteRT-LM',
          },
          {
            'App': '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            'Platforms': 'iOS, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source on-device chat client with its own model library',
          },
          {
            'App': '[Google AI Edge Gallery](/power-local-llm/google-ai-edge-gallery-review)',
            'Platforms': 'iOS, Android',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'Open-source on-device app from Google\'s AI Edge team',
          },
          {
            'App': '[Private Mind](/power-local-llm/private-mind-review)',
            'Platforms': 'iOS, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source offline chat with on-device document Q&A',
          },
        ],
        note: 'Competitor details change often; confirm each app\'s current price, license and platforms on its own listing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is "Chaterminal" the app or the developer?',
            a: 'Chaterminal is the developer account name on Google Play; the app is titled Mobile LM Server -LM Studio AI and uses the package name com.chaterminal.mobilellm.',
          },
          {
            q: 'Is Mobile LM Server open source?',
            a: 'No source code was found. The privacy policy footer calls it an open-source project, and a [GitHub page](https://github.com/liz535868/mobile-LM-Server) under the app\'s name holds a README and images but no code or license file. This review treats the app as closed source.',
          },
          {
            q: 'Does it work on iPhone or desktop?',
            a: 'No such build was found; the listing is Android only.',
          },
          {
            q: 'Is Mobile LM Server made by LM Studio?',
            a: 'No. The Play listing shows the developer account "Chaterminal", although the title includes "LM Studio AI". LM Studio announced [Locally as its mobile app for iPhone and iPad](https://lmstudio.ai/blog/locally-lm-link); we found no LM Studio app for Android.',
          },
          {
            q: 'How does a computer connect to the phone?',
            a: 'According to the listing, both devices use the same local network. A client can call the OpenAI-compatible or Ollama endpoints with an API key, or you open the chat page in a web browser. The listing also names server discovery; none of this was tested.',
          },
          {
            q: 'What does Mobile LM Server cost?',
            a: 'The install is free and contains ads. Google Play shows in-app purchases at $3.99 per item in the US store (checked 19 December 2026). The listing marks Wikipedia and Wikidata search as Pro features.',
          },
          {
            q: 'How can you check that it works offline?',
            a: 'Download a model, switch the phone to airplane mode and send a prompt in the built-in chat. An answer shows that this chat runs without a connection; it does not show what the app sends once the phone is online again.',
          },
          {
            q: 'Mobile LM Server or OlliteRT?',
            a: 'Mobile LM Server lists GGUF and LiteRT-LM support and is closed source with ads. [OlliteRT](/power-local-llm/ollitert-review) is open source under Apache 2.0, and its [GitHub project](https://github.com/NightMean/OlliteRT) says it loads only .litertlm models, not GGUF.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Mobile LM Server is an actively updated Android app that lists two inference engines, chat, image generation, document search and an OpenAI-style API in one free install. The offline claim and the API are untested here, and the free version carries ads and a privacy policy that lists ad-related data collection. It suits developers and tinkerers who accept a closed-source build from a small developer whose website returned an error. Anyone who wants an open-source server should compare [OlliteRT](/power-local-llm/ollitert-review); for plain chat, see [PocketPal AI](/power-local-llm/pocketpal-ai-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Mobile LM Server on Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm) — description, version, update date, release note, labels, Data safety section and reviews, checked 19 December 2026.',
          '[Mobile LM Server privacy policy](https://ledger.chaterminal.com/mobilellm/index.html) — data processing, collected information and LAN communication; page effective April 2026.',
          '[chaterminal.com](https://chaterminal.com/) — the developer website linked from the listing; it returned an access-denied error on 19 December 2026.',
          '[mobile-LM-Server on GitHub](https://github.com/liz535868/mobile-LM-Server) — README page under the app\'s name, checked 19 December 2026.',
          '[LM Studio: LM Link on iPhone and iPad](https://lmstudio.ai/blog/locally-lm-link) — the official LM Studio mobile app announcement.',
          '[OlliteRT on GitHub](https://github.com/NightMean/OlliteRT) — license and supported model format.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[OlliteRT Review](/power-local-llm/ollitert-review) — an open-source Android app that serves an OpenAI-compatible API from the phone.',
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — a free, open-source on-device chat client for iOS and Android.',
          '[Google AI Edge Gallery Review](/power-local-llm/google-ai-edge-gallery-review) — Google\'s open-source on-device AI app.',
          '[Private Mind Review](/power-local-llm/private-mind-review) — a free, MIT-licensed offline chat app for iPhone and Android.',
          '[Best Local LLM Apps for Android in 2026](/power-local-llm/best-local-llm-apps-android-2026) — the broader Android roundup.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Mobile LM Server Review: Android App for Local Models and a Phone-Hosted API',
      description:
        'Mobile LM Server review: an Android app that says it runs GGUF and LiteRT-LM models on the phone and serves an OpenAI-compatible API. What the Google Play listing and privacy policy claim, and what is unverified.',
      url: 'https://www.promptquorum.com/power-local-llm/chaterminal-review',
      inLanguage: 'en',
      datePublished: '2026-10-26',
      dateModified: '2026-12-19',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Android users and developers evaluating an on-device model app with an API server' },
      about: [
        { '@type': 'Thing', name: 'Mobile LM Server' },
        { '@type': 'Thing', name: 'On-device AI' },
        { '@type': 'Thing', name: 'Android' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/chaterminal-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'Mobile LM Server Review', item: 'https://www.promptquorum.com/power-local-llm/chaterminal-review' },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chaterminal-review-hero-de.webp',
    title: 'Mobile-LM-Server-Rezension: Android-App für lokale Modelle und eine API auf dem Telefon',
    seoTitle: 'Mobile-LM-Server-Rezension: Lokale Modelle und API',
    intro:
      'Mobile LM Server (Google-Play-Paket com.chaterminal.mobilellm, Entwicklerkonto „chaterminal“) ist eine Android-App, die laut ihrem Eintrag GGUF- und LiteRT-LM-Modelle auf dem Telefon ausführt und über OpenAI-kompatible und Ollama-kompatible Endpunkte bereitstellt. Sie enthält Werbung und In-App-Käufe. Diese Rezension stützt sich auf den Google-Play-Eintrag und die dort verlinkte Datenschutzerklärung, geprüft am 19. Dezember 2026; die App wurde nicht praktisch ausprobiert.',
    metaDescription:
      'Mobile-LM-Server-Rezension: Android-App, die laut Entwickler GGUF- und LiteRT-LM-Modelle offline ausführt, mit OpenAI-kompatibler API. Werbung, ungeprüft.',
    twitterDescription:
      'Mobile-LM-Server-Rezension: eine Android-App, die laut Entwickler GGUF- und LiteRT-LM-Modelle auf dem Telefon ausführt und eine OpenAI-kompatible API bereitstellt. Was der Google-Play-Eintrag und die Datenschutzerklärung behaupten und was ungeprüft ist.',
    audience:
      'Android-Nutzer und Entwickler, die Modelle auf einem Telefon ausführen oder es als lokalen API-Endpunkt nutzen möchten und wissen müssen, was der Eintrag und die Datenschutzerklärung bestätigen, was nicht und was die App erhebt.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mobile LM Server Rezension',
    targetKeywords: [
      'mobile lm server rezension',
      'chaterminal mobile llm',
      'com.chaterminal.mobilellm',
      'android openai-kompatibler api-server auf dem handy',
      'gguf-modelle auf android ausführen',
      'litert-lm llama.cpp android app',
      'mobile lm server vs ollitert',
    ],
    current_models_mentioned: ['Stable Diffusion', 'DeepSeek'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**Mobile LM Server ist eine nicht quelloffene Android-App, die laut eigener Angabe GGUF- und LiteRT-LM-Modelle offline ausführt und das Telefon zu einem OpenAI- und Ollama-kompatiblen API-Server macht.** Sie ist kostenlos mit Werbung und In-App-Käufen; die Datenschutzerklärung nennt werbebezogene Datenerhebung.',
    quickAnswerTop: {
      de: {
        question: 'Führt Mobile LM Server Modelle offline aus, und ist die App kostenlos?',
        answer:
          'Laut Eintrag ja für die Inferenz: Die Modelle laufen auf dem Telefon ohne Konto, und die Installation ist kostenlos. Derselbe Eintrag kennzeichnet die App als werbefinanziert mit In-App-Käufen; weder die Offline-Angabe noch die API wurden hier getestet.',
        bullets: [
          'Kostenlose Installation bei [Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm), für Android 8.0 oder neuer.',
          'Zwei im Eintrag genannte Engines: llama.cpp für GGUF-Dateien und LiteRT-LM.',
          'Außerdem genannt: Bildgenerierung auf dem Gerät, Dokumentensuche sowie optionale Websuche und Cloud-Modelle.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was ist Mobile LM Server?', anchor: 'what-is-mobile-lm-server' },
      { label: 'Bezugsquelle', anchor: 'get-it' },
      { label: 'Von den Quellen bestätigte Funktionen', anchor: 'key-features' },
      { label: 'Datenschutz, Werbung und Netzwerknutzung', anchor: 'privacy' },
      { label: 'Für wen sich die App eignet', anchor: 'who-should-use' },
      { label: 'Was wir nicht überprüfen konnten', anchor: 'who-should-not-use' },
      { label: 'Wettbewerber und Alternativen', anchor: 'vs-alternatives' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Artikel', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Mobile LM Server ist eine nicht quelloffene Android-App, die laut ihrem Entwickler Open-Weight-Modelle mit llama.cpp oder LiteRT-LM auf dem Telefon ausführt und anderen Geräten Endpunkte im OpenAI- und Ollama-Stil anbietet.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App über Google Play, laden ein Modell und chatten entweder in der App oder richten ein Desktop-Tool auf das Telefon. Hybrides Cloud-Routing und Online-Suche sind optionale Extras, und Werbung gehört zur kostenlosen Version.',
          },
        ],
        items: [
          'Entwickler: ein Entwicklerkonto namens „chaterminal“ mit einer Adresse in China im Eintrag; die Website des Entwicklers lieferte bei der Prüfung einen Fehler.',
          'Reichweite: Die US-Seite von Google Play zeigt 1K+ Downloads und im Schnitt 3,5 bei 54 Bewertungen; die öffentliche Erfolgsbilanz ist also klein.',
          'Aktivität: Version 1.1.19 wurde am 14. Dezember 2026 aktualisiert, die App wird also aktiv weiterentwickelt.',
          'Plattform: Android 8.0 oder neuer über Google Play; ein Build für iPhone, Desktop oder Web wurde nicht gefunden.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension stützt sich auf den Google-Play-Eintrag und die dort verlinkte Datenschutzerklärung, geprüft am 19. Dezember 2026. PromptQuorum hat die App nicht installiert, kein Modell ausgeführt, die API nicht aufgerufen und weder Geschwindigkeit, Akkuverbrauch noch Netzwerkverkehr gemessen.',
          },
        ],
      },
      overview: {
        id: 'what-is-mobile-lm-server',
        title: 'Was ist Mobile LM Server?',
        content: [
          '**Mobile LM Server ist eine Android-App, die laut ihrem Google-Play-Eintrag Open-Weight-Sprachmodelle auf dem Telefon ausführt und als kleiner KI-Server für andere Geräte dienen kann.** Der Eintrag nennt zwei Engines, LiteRT-LM und llama.cpp (GGUF-Dateien), mit Modell-Downloads von Hugging Face und ModelScope. Dazu kommen Offline-Chat, Bildgenerierung mit ausgewählten Stable-Diffusion-Modellen, eine Dokumentensammlung namens SiloLibrary, Wikipedia- und Wikidata-Suche und optionale Cloud-Modelle.',
          'Der Play-Titel lautet „Mobile LM Server -LM Studio AI“, das Entwicklerkonto heißt „Chaterminal“. Der Eintrag vergleicht die Modellformate mit LM Studio, der genannte Entwickler ist aber nicht LM Studio. Die App hat auch nichts mit dem quelloffenen Terminal-Chat-Tool chaterminal auf GitHub zu tun und ist eine andere App als [OlliteRT](/de/power-local-llm/ollitert-review), die ebenfalls eine API auf dem Telefon bereitstellt.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Mobile LM Server wird wie jede andere Android-App über Google Play installiert; Sideloading oder Terminal sind nicht nötig.** Der Website-Link des Entwicklers im Eintrag lieferte am 19. Dezember 2026 einen Zugriff-verweigert-Fehler, daher ist die Datenschutzerklärung unten separat verlinkt.',
        ],
        columns: ['Plattform', 'Bezugsquelle'],
        rows: [
          {
            'Plattform': 'Android',
            'Bezugsquelle': '[Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm) (kostenlose Installation mit Werbung und In-App-Käufen, Android 8.0 oder neuer)',
          },
          {
            'Plattform': 'Website',
            'Bezugsquelle': '[chaterminal.com](https://chaterminal.com/) (im Eintrag verlinkt; lieferte am 19. Dezember 2026 einen Zugriff-verweigert-Fehler)',
          },
          {
            'Plattform': 'Datenschutzerklärung',
            'Bezugsquelle': '[Datenschutzerklärung](https://ledger.chaterminal.com/mobilellm/index.html) (Seite gültig ab April 2026)',
          },
          {
            'Plattform': 'GitHub-Seite',
            'Bezugsquelle': '[liz535868/mobile-LM-Server](https://github.com/liz535868/mobile-LM-Server) (nur README und Bilder; kein Quellcode, keine Lizenzdatei; nicht im Play-Eintrag verlinkt)',
          },
        ],
        note: 'Geprüfte Version: 1.1.19, bei Google Play als am 14. Dezember 2026 aktualisiert angezeigt. Laut Versionshinweis kamen Unterstützung für einige Qualcomm-NPUs und ein eigener Bereich zur Modellsuche hinzu.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt unten stammt aus der Google-Play-Beschreibung oder ihrem Versionshinweis; keiner wurde getestet.**',
        ],
        items: [
          '**Lokale Inferenz.** Die Modelle laufen über LiteRT-LM oder llama.cpp auf dem Telefon, mit CPU-, GPU- oder NPU-Beschleunigung. Die Beschreibung beschränkt die NPU-Nutzung auf ausgewählte Google-Tensor-Geräte, der Versionshinweis ergänzt einige Qualcomm-Prozessoren.',
          '**API-Server.** Andere Geräte im lokalen Netzwerk können OpenAI-kompatible Endpunkte für Chat Completions und Completions oder Ollama-Endpunkte nutzen, mit Streaming und Authentifizierung per API-Schlüssel. Genannt werden auch eine Chat-Seite im Browser und die Server-Erkennung im Netz.',
          '**Chat.** Bild-, Sprach- und Dokumenteneingabe mit kompatiblen Modellen, ein Thinking-Modus, mehrere Chats mit Offline-Verlauf und eigene System-Prompts.',
          '**Bildgenerierung.** Bilder aus Text erzeugen und erzeugte Bilder bearbeiten, mit ausgewählten Stable-Diffusion-Modellen nach dem Download.',
          '**Dokumentensammlung.** SiloLibrary importiert PDF, Office, Markdown, TXT, EPUB und weitere Dateien, liest Text in Bildern per OCR und bietet Stichwort- und semantische Suche.',
          '**Cloud-Optionen.** Cloud-Ausweichen oder automatisches Routing zu DeepSeek oder einem eigenen OpenAI-kompatiblen Endpunkt; dafür braucht es eine eigene API-Konfiguration und Internet.',
        ],
        note: 'Eintrag und Datenschutzerklärung sind Aussagen des Entwicklers selbst. Maßgeblich ist letztlich die installierte Version.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz, Werbung und Netzwerknutzung',
        content: [
          '**Laut Datenschutzerklärung werden Prompts, Modellausgaben und Unterhaltungen nie auf einen Server hochgeladen, die App erhebt aber Nutzungsdaten für Werbung.** Die Erklärung (gültig ab April 2026) nennt App-Start-, Modell-Download- und Modellstart-Ereignisse, Absturzprotokolle und einen ungefähren Standort auf Stadtebene, verwendet für die Auslieferung von Werbung, die Optimierung von Inhalten und die Verbesserung des Dienstes. Die aktuelle Play-Beschreibung ergänzt, dass keine Chat-Inhalte in anonyme Analysen oder Absturzberichte gelangen und Netzwerkfunktionen nur nach Aktivierung genutzt werden. Die Erklärung vom April 2026 erwähnt die optionalen Cloud-Modelle und die Websuche nicht.',
          'Der Abschnitt „Datensicherheit“ bei Google Play liest sich anders: Er sagt „Keine Daten erhoben“, führt aber den ungefähren Standort als Daten auf, die für Analyse sowie Werbung oder Marketing weitergegeben werden können. Außerdem heißt es, Daten würden verschlüsselt übertragen und könnten nicht gelöscht werden. Der Eintrag trägt die Kennzeichnungen „Enthält Werbung“ und „In-App-Käufe“, im deutschen Store mit 4,39 € je Artikel bei Abrechnung über Google Play (geprüft am 19. Dezember 2026), und nennt die Wikipedia- und Wikidata-Suche Pro-Funktionen, die kostenlose Nutzer per Testzugang oder Werbevideo erhalten. Ein Nutzer schrieb im September 2026, für das Hosten der API müsse man Werbung ansehen; der Entwickler antwortete, Werbung lasse sich derzeit nicht vollständig entfernen. In einer Antwort vom Juni 2026 an einen anderen Nutzer erwähnt der Entwickler eine bezahlte Funktion zum Entfernen der Werbung. Eine Rezension vom Oktober 2026 schrieb dagegen, es gebe keine aufdringliche Werbung. Das sind Aussagen der Beteiligten, die hier nicht getestet wurden.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Die App ist nicht quelloffen, daher lässt sich keine dieser Angaben im Code prüfen, und PromptQuorum hat Netzwerkverkehr und Berechtigungen nicht geprüft. Wer vertrauliche Prompts verarbeitet, sollte das Verhalten zuerst auf dem eigenen Gerät überprüfen.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Android-Entwickler, die ein Telefon als lokalen API-Endpunkt ausprobieren möchten.** Der Eintrag bietet Endpunkte im OpenAI- und Ollama-Stil mit zwei Engines.',
          '**GGUF-Nutzer, die einen Runner auf dem Telefon wünschen.** Der Eintrag nennt die Unterstützung für llama.cpp; ob Ihre Modelldatei geladen wird, ist ungetestet.',
          '**Wer Chat, Bildgenerierung und Fragen zu Dokumenten in einer Android-App möchte.** Der Eintrag nennt alle drei; die Ergebnisqualität wurde nicht getestet.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Praktische Leistung.** Geschwindigkeit, Akkuverbrauch, Wärmeentwicklung und Antwortqualität wurden nicht gemessen; nichts in dieser Rezension stammt aus der Ausführung der App.',
          '**Die Modelle.** Der Eintrag nennt Formate und Download-Quellen, aber keine Modellliste und keine Größen.',
          '**Die API.** Welche Endpunkte funktionieren, wie gut der API-Schlüssel sie schützt und wie sich Werbung auf den laufenden Server auswirkt, wurde nicht getestet.',
          '**Cloud-Routing.** Was wann an einen Cloud-Endpunkt gesendet wird, ist nicht näher beschrieben.',
          '**Hardware-Anforderungen.** Eine Anforderung an RAM oder Speicher wird nicht genannt; die angegebene Untergrenze ist Android 8.0.',
          '**Lizenz und Quellcode.** Es wurde kein Quellcode gefunden. Die Fußzeile der Datenschutzerklärung und eine [GitHub-Seite](https://github.com/liz535868/mobile-LM-Server) nennen das Projekt Open Source, doch dort liegen nur README und Bilder; die App gilt daher als nicht quelloffen.',
          '**Berechtigungen.** Die Liste der Berechtigungen wurde nicht geprüft.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wesentlicher Unterschied'],
        rows: [
          {
            'App': '[OlliteRT](/de/power-local-llm/ollitert-review)',
            'Plattformen': 'Android',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            'Wesentlicher Unterschied': 'Quelloffener, auf dem Telefon gehosteter OpenAI-kompatibler Server auf Basis von LiteRT-LM',
          },
          {
            'App': '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            'Plattformen': 'iOS, Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Quelloffener On-Device-Chat-Client mit eigener Modellbibliothek',
          },
          {
            'App': '[Google AI Edge Gallery](/de/power-local-llm/google-ai-edge-gallery-review)',
            'Plattformen': 'iOS, Android',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            'Wesentlicher Unterschied': 'Quelloffene On-Device-App vom AI-Edge-Team von Google',
          },
          {
            'App': '[Private Mind](/de/power-local-llm/private-mind-review)',
            'Plattformen': 'iOS, Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Quelloffener Offline-Chat mit Dokumenten-Q&A auf dem Gerät',
          },
        ],
        note: 'Details zu Wettbewerbern ändern sich häufig; prüfen Sie aktuellen Preis, Lizenz und Plattformen jeder App in ihrem eigenen Eintrag.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist „Chaterminal“ die App oder der Entwickler?',
            a: 'Chaterminal ist der Name des Entwicklerkontos bei Google Play; die App heißt Mobile LM Server -LM Studio AI und verwendet den Paketnamen com.chaterminal.mobilellm.',
          },
          {
            q: 'Ist Mobile LM Server quelloffen?',
            a: 'Es wurde kein Quellcode gefunden. Die Fußzeile der Datenschutzerklärung nennt die App ein Open-Source-Projekt, und eine [GitHub-Seite](https://github.com/liz535868/mobile-LM-Server) unter dem App-Namen enthält README und Bilder, aber weder Code noch Lizenzdatei. Diese Rezension behandelt die App als nicht quelloffen.',
          },
          {
            q: 'Läuft die App auf dem iPhone oder auf dem Desktop?',
            a: 'Ein solcher Build wurde nicht gefunden; der Eintrag gilt nur für Android.',
          },
          {
            q: 'Stammt Mobile LM Server von LM Studio?',
            a: 'Nein. Der Play-Eintrag nennt das Entwicklerkonto „Chaterminal“, auch wenn der Titel „LM Studio AI“ enthält. LM Studio hat [Locally als seine Mobil-App für iPhone und iPad](https://lmstudio.ai/blog/locally-lm-link) vorgestellt; eine LM-Studio-App für Android haben wir nicht gefunden.',
          },
          {
            q: 'Wie verbindet sich ein Computer mit dem Telefon?',
            a: 'Laut Eintrag befinden sich beide Geräte im selben lokalen Netzwerk. Ein Client kann die OpenAI-kompatiblen oder Ollama-Endpunkte mit einem API-Schlüssel aufrufen, oder Sie öffnen die Chat-Seite im Browser. Auch eine Server-Erkennung wird genannt; nichts davon wurde getestet.',
          },
          {
            q: 'Was kostet Mobile LM Server?',
            a: 'Die Installation ist kostenlos und enthält Werbung. Der deutsche Play Store zeigt In-App-Käufe zu 4,39 € je Artikel bei Abrechnung über Google Play (geprüft am 19. Dezember 2026). Die Wikipedia- und Wikidata-Suche ist laut Eintrag eine Pro-Funktion.',
          },
          {
            q: 'Wie prüfen Sie, ob die App offline arbeitet?',
            a: 'Laden Sie ein Modell herunter, schalten Sie das Telefon in den Flugmodus und senden Sie im integrierten Chat eine Anfrage. Eine Antwort zeigt, dass dieser Chat ohne Verbindung läuft; sie zeigt nicht, was die App später online sendet.',
          },
          {
            q: 'Mobile LM Server oder OlliteRT?',
            a: 'Mobile LM Server nennt GGUF und LiteRT-LM, ist nicht quelloffen und zeigt Werbung. [OlliteRT](/de/power-local-llm/ollitert-review) ist unter Apache 2.0 quelloffen, und laut seinem [GitHub-Projekt](https://github.com/NightMean/OlliteRT) lädt es nur .litertlm-Modelle, kein GGUF.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'Mobile LM Server ist eine aktiv aktualisierte Android-App, die laut Eintrag zwei Inferenz-Engines, Chat, Bildgenerierung, Dokumentensuche und eine API im OpenAI-Stil in einer kostenlosen Installation vereint. Die Offline-Angabe und die API sind hier ungetestet, und die kostenlose Version enthält Werbung sowie eine Datenschutzerklärung, die werbebezogene Datenerhebung nennt. Sie eignet sich für Entwickler und Bastler, die einen nicht quelloffenen Build eines kleinen Entwicklers akzeptieren, dessen Website einen Fehler lieferte. Wer einen quelloffenen Server möchte, sollte [OlliteRT](/de/power-local-llm/ollitert-review) vergleichen; für einfachen Chat siehe [PocketPal AI](/de/power-local-llm/pocketpal-ai-review).',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Mobile LM Server bei Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm) — Beschreibung, Version, Aktualisierungsdatum, Versionshinweis, Kennzeichnungen, Abschnitt „Datensicherheit“ und Bewertungen, geprüft am 19. Dezember 2026.',
          '[Datenschutzerklärung von Mobile LM Server](https://ledger.chaterminal.com/mobilellm/index.html) — Datenverarbeitung, erhobene Informationen und LAN-Kommunikation; Seite gültig ab April 2026.',
          '[chaterminal.com](https://chaterminal.com/) — die im Eintrag verlinkte Website des Entwicklers; sie lieferte am 19. Dezember 2026 einen Zugriff-verweigert-Fehler.',
          '[mobile-LM-Server auf GitHub](https://github.com/liz535868/mobile-LM-Server) — README-Seite unter dem App-Namen, geprüft am 19. Dezember 2026.',
          '[LM Studio: LM Link auf iPhone und iPad](https://lmstudio.ai/blog/locally-lm-link) — Ankündigung der offiziellen Mobil-App von LM Studio.',
          '[OlliteRT auf GitHub](https://github.com/NightMean/OlliteRT) — Lizenz und unterstütztes Modellformat.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[OlliteRT-Rezension](/de/power-local-llm/ollitert-review) — eine quelloffene Android-App, die vom Telefon aus eine OpenAI-kompatible API bereitstellt.',
          '[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — ein kostenloser, quelloffener On-Device-Chat-Client für iOS und Android.',
          '[Google-AI-Edge-Gallery-Rezension](/de/power-local-llm/google-ai-edge-gallery-review) — Googles quelloffene On-Device-KI-App.',
          '[Private-Mind-Rezension](/de/power-local-llm/private-mind-review) — eine kostenlose, MIT-lizenzierte Offline-Chat-App für iPhone und Android.',
          '[Die besten lokalen LLM-Apps für Android 2026](/de/power-local-llm/best-local-llm-apps-android-2026) — der breitere Android-Überblick.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chaterminal-review-hero-es.webp',
    title: 'Análisis de Mobile LM Server: app de Android para modelos locales y una API alojada en el teléfono',
    seoTitle: 'Análisis de Mobile LM Server: modelos y API en Android',
    intro:
      'Mobile LM Server (paquete de Google Play com.chaterminal.mobilellm, cuenta de desarrollador «chaterminal») es una app de Android que, según su ficha, ejecuta modelos GGUF y LiteRT-LM en el teléfono y los expone mediante endpoints compatibles con OpenAI y con Ollama. Contiene anuncios y compras dentro de la app. Este análisis se basa en la ficha de Google Play y en la política de privacidad que esta enlaza, consultadas el 19 de diciembre de 2026; no implicó ningún uso práctico.',
    metaDescription:
      'Análisis de Mobile LM Server: app de Android que dice ejecutar modelos GGUF y LiteRT-LM offline con API compatible con OpenAI. Con anuncios; sin verificar.',
    twitterDescription:
      'Análisis de Mobile LM Server: una app de Android que dice ejecutar modelos GGUF y LiteRT-LM en el teléfono y ofrecer una API compatible con OpenAI. Lo que afirman la ficha de Google Play y la política de privacidad, y lo que no está verificado.',
    audience:
      'Usuarios y desarrolladores de Android que quieren ejecutar modelos en un teléfono o usarlo como endpoint de API local, y que necesitan saber qué confirman la ficha y la política, qué no confirman y qué datos recopila la app.',
    readTime: '8 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de Mobile LM Server',
    targetKeywords: [
      'opiniones mobile lm server',
      'chaterminal mobile llm',
      'com.chaterminal.mobilellm',
      'servidor de api compatible con openai en el teléfono android',
      'ejecutar modelos gguf en android',
      'app android litert-lm llama.cpp',
      'mobile lm server vs ollitert',
    ],
    current_models_mentioned: ['Stable Diffusion', 'DeepSeek'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**Mobile LM Server es una app de Android de código cerrado que dice ejecutar modelos GGUF y LiteRT-LM sin conexión y convertir el teléfono en un servidor de API compatible con OpenAI y Ollama.** Es gratis con anuncios y compras, y su política de privacidad enumera datos para publicidad.',
    quickAnswerTop: {
      es: {
        question: '¿Mobile LM Server ejecuta modelos sin conexión y es gratuita?',
        answer:
          'Según su ficha, sí para la inferencia: los modelos se ejecutan en el teléfono sin cuenta y la instalación es gratuita. La misma ficha etiqueta la app como con anuncios y compras dentro de la app, y aquí no se probó ni la afirmación del uso sin conexión ni la API.',
        bullets: [
          'Instalación gratuita en [Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm), para Android 8.0 o posterior.',
          'Dos motores nombrados en la ficha: llama.cpp para archivos GGUF y LiteRT-LM.',
          'La ficha también anuncia generación de imágenes en el dispositivo, búsqueda en documentos y, de forma opcional, búsqueda web y modelos en la nube.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: '¿Qué es Mobile LM Server?', anchor: 'what-is-mobile-lm-server' },
      { label: 'Cómo obtenerla', anchor: 'get-it' },
      { label: 'Funciones confirmadas por las fuentes', anchor: 'key-features' },
      { label: 'Privacidad, anuncios y uso de la red', anchor: 'privacy' },
      { label: 'Para quién es', anchor: 'who-should-use' },
      { label: 'Lo que no pudimos verificar', anchor: 'who-should-not-use' },
      { label: 'Competidores y alternativas', anchor: 'vs-alternatives' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Mobile LM Server es una app de Android de código cerrado que, según su desarrollador, ejecuta modelos de pesos abiertos en el teléfono con llama.cpp o LiteRT-LM y ofrece a otros dispositivos endpoints de API al estilo de OpenAI y de Ollama.',
          },
          {
            type: 'plain-terms',
            text: 'La instalas desde Google Play, cargas un modelo y chateas en la app o apuntas una herramienta de escritorio al teléfono. El enrutamiento híbrido a la nube y la búsqueda en línea son extras opcionales, y los anuncios forman parte de la versión gratuita.',
          },
        ],
        items: [
          'Desarrollador: una cuenta de desarrollador llamada «chaterminal» con una dirección en China en la ficha; el sitio web del desarrollador devolvió un error al comprobarlo.',
          'Alcance: la página estadounidense de Google Play muestra más de 1K descargas y una media de 3,5 con 54 valoraciones, así que el historial público es modesto.',
          'Actividad: la versión 1.1.19 se actualizó el 14 de diciembre de 2026, así que la app está en desarrollo activo.',
          'Plataforma: Android 8.0 o posterior a través de Google Play; no se encontró versión para iPhone, escritorio ni web.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Este análisis se basa en la ficha de Google Play y en la política de privacidad que esta enlaza, consultadas el 19 de diciembre de 2026. PromptQuorum no instaló la app, no ejecutó ningún modelo, no llamó a la API ni midió la velocidad, el consumo de batería o el tráfico de red.',
          },
        ],
      },
      overview: {
        id: 'what-is-mobile-lm-server',
        title: '¿Qué es Mobile LM Server?',
        content: [
          '**Mobile LM Server es una app de Android que, según su ficha de Google Play, ejecuta modelos de lenguaje de pesos abiertos en el teléfono y puede actuar como un pequeño servidor de IA para otros dispositivos.** La ficha nombra dos motores, LiteRT-LM y llama.cpp (archivos GGUF), con descargas de modelos desde Hugging Face y ModelScope. También anuncia chat sin conexión, generación de imágenes con ciertos modelos de Stable Diffusion, una base de documentos llamada SiloLibrary, búsqueda en Wikipedia y Wikidata y modelos en la nube opcionales.',
          'El título en Play es «Mobile LM Server -LM Studio AI» y la cuenta de desarrollador es «Chaterminal». La ficha compara sus formatos de modelo con LM Studio, pero el desarrollador que figura no es LM Studio. La app tampoco tiene relación con la herramienta de chat para terminal de código abierto llamada chaterminal en GitHub, y es distinta de [OlliteRT](/es/power-local-llm/ollitert-review), que también ofrece una API alojada en el teléfono.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerla',
        content: [
          '**Mobile LM Server se instala desde Google Play como cualquier otra app de Android; no hay instalación manual ni terminal.** El enlace al sitio web del desarrollador en la ficha devolvió un error de acceso denegado el 19 de diciembre de 2026, así que la página de la política de privacidad se enlaza por separado más abajo.',
        ],
        columns: ['Plataforma', 'Dónde obtenerla'],
        rows: [
          {
            'Plataforma': 'Android',
            'Dónde obtenerla': '[Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm) (instalación gratuita con anuncios y compras dentro de la app, Android 8.0 o posterior)',
          },
          {
            'Plataforma': 'Sitio web',
            'Dónde obtenerla': '[chaterminal.com](https://chaterminal.com/) (enlazado desde la ficha; devolvió un error de acceso denegado el 19 de diciembre de 2026)',
          },
          {
            'Plataforma': 'Política de privacidad',
            'Dónde obtenerla': '[Política de privacidad](https://ledger.chaterminal.com/mobilellm/index.html) (página vigente desde abril de 2026)',
          },
          {
            'Plataforma': 'Página de GitHub',
            'Dónde obtenerla': '[liz535868/mobile-LM-Server](https://github.com/liz535868/mobile-LM-Server) (solo README e imágenes; sin código fuente ni archivo de licencia; la ficha de Play no la enlaza)',
          },
        ],
        note: 'Versión analizada: 1.1.19, que Google Play muestra como actualizada el 14 de diciembre de 2026. La nota de la versión indica que añade compatibilidad con algunas NPU de Qualcomm y una sección aparte para buscar modelos.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada elemento siguiente procede de la descripción de Google Play o de su nota de la versión; ninguno se probó.**',
        ],
        items: [
          '**Inferencia local.** Los modelos se ejecutan en el teléfono con LiteRT-LM o llama.cpp, con aceleración por CPU, GPU o NPU. La descripción limita la NPU a ciertos dispositivos Google Tensor, y la nota de la versión añade algunos procesadores Qualcomm.',
          '**Servidor de API.** Otros dispositivos de la red local pueden usar endpoints compatibles con OpenAI (Chat Completions y Completions) o de Ollama, con streaming y autenticación por clave de API. La ficha nombra además una página de chat en el navegador y el descubrimiento del servidor.',
          '**Chat.** Entrada de imagen, voz y documentos con modelos compatibles, modo Thinking, varios chats con historial sin conexión y prompts de sistema propios.',
          '**Generación de imágenes.** Imágenes a partir de texto y edición de las imágenes generadas con ciertos modelos de Stable Diffusion, una vez descargados.',
          '**Base de documentos.** SiloLibrary importa PDF, archivos de Office, Markdown, TXT, EPUB y otros, lee texto en imágenes mediante OCR y ofrece búsqueda por palabras clave y semántica.',
          '**Opciones en la nube.** Derivación a la nube o enrutamiento automático hacia DeepSeek o un endpoint propio compatible con OpenAI, con tu propia configuración de API y conexión a internet.',
        ],
        note: 'La ficha y la política son declaraciones del propio desarrollador. La compilación instalada es la que tiene la última palabra.',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad, anuncios y uso de la red',
        content: [
          '**Según la política de privacidad, los prompts, las respuestas del modelo y las conversaciones nunca se suben a ningún servidor, pero la app sí recopila datos de uso para los anuncios.** La política (vigente desde abril de 2026) enumera eventos de apertura de la app, de descarga de modelos y de inicio de modelos, registros de fallos y una ubicación aproximada a nivel de ciudad, usados para la publicidad, la optimización de contenido y la mejora del servicio. La descripción actual de Play añade que el contenido de los chats no entra en las analíticas anónimas ni en los informes de fallos, y que las funciones de red solo se usan si las activas. La política de abril de 2026 no menciona los modelos en la nube opcionales ni la búsqueda web.',
          'La sección Seguridad de los datos de Google Play dice algo distinto: afirma «No se recogen datos», pero incluye la ubicación aproximada entre los datos que pueden compartirse para analíticas y para publicidad o marketing. También indica que los datos se cifran en tránsito y que no se pueden eliminar. La ficha lleva las etiquetas de anuncios y compras dentro de la app, a 4,39 € por artículo en la tienda española si se factura a través de Google Play (consultado el 19 de diciembre de 2026), y presenta la búsqueda en Wikipedia y Wikidata como funciones Pro, que los usuarios gratuitos obtienen con una prueba o anuncios recompensados. Un usuario escribió en septiembre de 2026 que alojar la API exigía ver un anuncio, y el desarrollador respondió que de momento no podía quitar los anuncios por completo. En una respuesta de junio de 2026 a otro usuario, menciona una función de pago para quitar anuncios. En cambio, una reseña de octubre de 2026 decía que no había anuncios intrusivos. Son declaraciones de las partes que aquí no se probaron.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La app es de código cerrado, por lo que ninguna de estas afirmaciones se puede comprobar en el código, y PromptQuorum no ha auditado el tráfico de red ni los permisos. Quien maneje prompts confidenciales debería verificar el comportamiento en su propio dispositivo primero.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Desarrolladores de Android que quieren probar un teléfono como endpoint de API local.** La ficha ofrece endpoints al estilo de OpenAI y de Ollama con dos motores.',
          '**Usuarios de GGUF que quieren un ejecutor en el teléfono.** La ficha nombra la compatibilidad con llama.cpp; no se probó si tu archivo de modelo se carga.',
          '**Quien quiera chat, generación de imágenes y preguntas sobre documentos en una sola app de Android.** La ficha anuncia las tres cosas; no se probó la calidad de los resultados.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Rendimiento en uso real.** No se midieron la velocidad, el consumo de batería, el calor ni la calidad de las respuestas; nada de este análisis procede de ejecutar la app.',
          '**Los modelos.** La ficha nombra formatos y fuentes de descarga, pero no ofrece una lista de modelos ni tamaños.',
          '**La API.** No se probó qué endpoints funcionan, cuánto protege la clave de API ni cómo afectan los anuncios a un servidor en marcha.',
          '**El enrutamiento a la nube.** No se describe con detalle qué se envía a un endpoint en la nube ni cuándo.',
          '**Requisitos de hardware.** No se indica requisito de RAM ni de almacenamiento; el mínimo indicado es Android 8.0.',
          '**Licencia y código fuente.** No se encontró código fuente. El pie de la política y una [página de GitHub](https://github.com/liz535868/mobile-LM-Server) llaman al proyecto de código abierto, pero esa página solo contiene un README e imágenes, así que la app se trata como de código cerrado.',
          '**Permisos.** No se inspeccionó la lista de permisos.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          {
            'App': '[OlliteRT](/es/power-local-llm/ollitert-review)',
            'Plataformas': 'Android',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia clave': 'Servidor de código abierto compatible con OpenAI, alojado en el teléfono y basado en LiteRT-LM',
          },
          {
            'App': '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            'Plataformas': 'iOS, Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Cliente de chat de código abierto en el dispositivo con su propia biblioteca de modelos',
          },
          {
            'App': '[Google AI Edge Gallery](/es/power-local-llm/google-ai-edge-gallery-review)',
            'Plataformas': 'iOS, Android',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia clave': 'App de código abierto en el dispositivo del equipo de AI Edge de Google',
          },
          {
            'App': '[Private Mind](/es/power-local-llm/private-mind-review)',
            'Plataformas': 'iOS, Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Chat offline de código abierto con preguntas sobre documentos en el dispositivo',
          },
        ],
        note: 'Los detalles de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas actuales de cada app en su propia ficha.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿«Chaterminal» es la app o el desarrollador?',
            a: 'Chaterminal es el nombre de la cuenta de desarrollador en Google Play; la app se titula Mobile LM Server -LM Studio AI y usa el nombre de paquete com.chaterminal.mobilellm.',
          },
          {
            q: '¿Mobile LM Server es de código abierto?',
            a: 'No se encontró código fuente. El pie de la política de privacidad la llama proyecto de código abierto, y una [página de GitHub](https://github.com/liz535868/mobile-LM-Server) con el nombre de la app contiene un README e imágenes, pero ni código ni archivo de licencia. Este análisis la trata como de código cerrado.',
          },
          {
            q: '¿Funciona en iPhone o en escritorio?',
            a: 'No se encontró ninguna versión así; la ficha es solo para Android.',
          },
          {
            q: '¿Mobile LM Server es de LM Studio?',
            a: 'No. La ficha de Play muestra la cuenta de desarrollador «Chaterminal», aunque el título incluye «LM Studio AI». LM Studio presentó [Locally como su app móvil para iPhone y iPad](https://lmstudio.ai/blog/locally-lm-link); no encontramos ninguna app de LM Studio para Android.',
          },
          {
            q: '¿Cómo se conecta un ordenador al teléfono?',
            a: 'Según la ficha, ambos dispositivos están en la misma red local. Un cliente puede llamar a los endpoints compatibles con OpenAI o de Ollama con una clave de API, o abres la página de chat en un navegador. También se nombra el descubrimiento del servidor; nada de esto se probó.',
          },
          {
            q: '¿Cuánto cuesta Mobile LM Server?',
            a: 'La instalación es gratuita y lleva anuncios. La tienda Play española muestra compras dentro de la app a 4,39 € por artículo si se factura a través de Google Play (consultado el 19 de diciembre de 2026). La ficha marca la búsqueda en Wikipedia y Wikidata como función Pro.',
          },
          {
            q: '¿Cómo compruebas que funciona sin conexión?',
            a: 'Descarga un modelo, activa el modo avión y envía una pregunta en el chat integrado. Si responde, ese chat funciona sin conexión; eso no muestra qué envía la app cuando el teléfono vuelve a tener red.',
          },
          {
            q: '¿Mobile LM Server u OlliteRT?',
            a: 'Mobile LM Server anuncia GGUF y LiteRT-LM, es de código cerrado y tiene anuncios. [OlliteRT](/es/power-local-llm/ollitert-review) es de código abierto con licencia Apache 2.0, y su [proyecto en GitHub](https://github.com/NightMean/OlliteRT) indica que solo carga modelos .litertlm, no GGUF.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'Mobile LM Server es una app de Android con actualizaciones activas que anuncia en una sola instalación gratuita dos motores de inferencia, chat, generación de imágenes, búsqueda en documentos y una API al estilo de OpenAI. Aquí no se probaron el uso sin conexión ni la API, y la versión gratuita lleva anuncios y una política de privacidad que enumera la recopilación de datos relacionada con ellos. Encaja con desarrolladores y aficionados que aceptan una compilación de código cerrado de un desarrollador pequeño cuyo sitio web devolvió un error. Quien busque un servidor de código abierto debería comparar [OlliteRT](/es/power-local-llm/ollitert-review); para un chat sencillo, consulta [PocketPal AI](/es/power-local-llm/pocketpal-ai-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Mobile LM Server en Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm) — descripción, versión, fecha de actualización, nota de la versión, etiquetas, sección Seguridad de los datos y valoraciones, consultadas el 19 de diciembre de 2026.',
          '[Política de privacidad de Mobile LM Server](https://ledger.chaterminal.com/mobilellm/index.html) — tratamiento de datos, información recopilada y comunicación por LAN; página vigente desde abril de 2026.',
          '[chaterminal.com](https://chaterminal.com/) — el sitio web del desarrollador enlazado desde la ficha; devolvió un error de acceso denegado el 19 de diciembre de 2026.',
          '[mobile-LM-Server en GitHub](https://github.com/liz535868/mobile-LM-Server) — página README con el nombre de la app, consultada el 19 de diciembre de 2026.',
          '[LM Studio: LM Link en iPhone y iPad](https://lmstudio.ai/blog/locally-lm-link) — anuncio de la app móvil oficial de LM Studio.',
          '[OlliteRT en GitHub](https://github.com/NightMean/OlliteRT) — licencia y formato de modelo compatible.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de OlliteRT](/es/power-local-llm/ollitert-review) — una app de Android de código abierto que ofrece una API compatible con OpenAI desde el teléfono.',
          '[Análisis de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — un cliente de chat gratuito y de código abierto en el dispositivo para iOS y Android.',
          '[Análisis de Google AI Edge Gallery](/es/power-local-llm/google-ai-edge-gallery-review) — la app de IA de código abierto en el dispositivo de Google.',
          '[Análisis de Private Mind](/es/power-local-llm/private-mind-review) — una app de chat offline gratuita con licencia MIT para iPhone y Android.',
          '[Mejores apps de LLM locales para Android en 2026](/es/power-local-llm/best-local-llm-apps-android-2026) — el resumen más amplio para Android.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chaterminal-review-hero-fr.webp',
    title: 'Avis Mobile LM Server : appli Android pour modèles locaux et API hébergée sur le téléphone',
    seoTitle: 'Avis Mobile LM Server : modèles locaux et API Android',
    intro:
      'Mobile LM Server (paquet Google Play com.chaterminal.mobilellm, compte développeur « chaterminal ») est une application Android qui, selon sa fiche, exécute des modèles GGUF et LiteRT-LM sur le téléphone et les expose via des points de terminaison compatibles OpenAI et compatibles Ollama. Elle contient des publicités et des achats intégrés. Cet avis repose sur la fiche Google Play et la politique de confidentialité qu\'elle référence, consultées le 19 décembre 2026 ; il ne repose sur aucune utilisation pratique.',
    metaDescription:
      'Avis Mobile LM Server : appli Android qui dit exécuter des modèles GGUF et LiteRT-LM hors ligne et servir une API compatible OpenAI. Pubs et achats.',
    twitterDescription:
      'Avis Mobile LM Server : une appli Android qui dit exécuter des modèles GGUF et LiteRT-LM sur le téléphone et servir une API compatible OpenAI. Ce que revendiquent la fiche Google Play et la politique de confidentialité, et ce qui n\'est pas vérifié.',
    audience:
      'Utilisateurs et développeurs Android qui veulent exécuter des modèles sur un téléphone ou l\'utiliser comme point de terminaison d\'API local, et qui ont besoin de savoir ce que la fiche et la politique confirment, ce qu\'elles ne confirment pas et ce que l\'application collecte.',
    readTime: '8 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Mobile LM Server',
    targetKeywords: [
      'avis mobile lm server',
      'chaterminal mobile llm',
      'com.chaterminal.mobilellm',
      'serveur api compatible openai sur téléphone android',
      'exécuter des modèles gguf sur android',
      'appli android litert-lm llama.cpp',
      'mobile lm server vs ollitert',
    ],
    current_models_mentioned: ['Stable Diffusion', 'DeepSeek'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**Mobile LM Server, application Android à code source fermé, dit exécuter des modèles GGUF et LiteRT-LM hors ligne et transformer le téléphone en serveur d\'API compatible OpenAI et Ollama.** Elle est gratuite avec publicités et achats intégrés, et sa politique de confidentialité mentionne une collecte de données publicitaire.',
    quickAnswerTop: {
      fr: {
        question: 'Mobile LM Server exécute-t-elle les modèles hors ligne, et est-elle gratuite ?',
        answer:
          'Selon sa fiche, oui pour l\'inférence : les modèles s\'exécutent sur le téléphone sans compte, et l\'installation est gratuite. La même fiche indique que l\'application contient des publicités et des achats intégrés, et ni l\'affirmation du fonctionnement hors ligne ni l\'API n\'ont été testées ici.',
        bullets: [
          'Installation gratuite sur [Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm), pour Android 8.0 ou version ultérieure.',
          'Deux moteurs cités dans la fiche : llama.cpp pour les fichiers GGUF et LiteRT-LM.',
          'Également annoncés : génération d\'images sur l\'appareil, recherche dans des documents, recherche web et modèles cloud en option.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu\'est-ce que Mobile LM Server ?', anchor: 'what-is-mobile-lm-server' },
      { label: 'Où la télécharger', anchor: 'get-it' },
      { label: 'Fonctions confirmées par les sources', anchor: 'key-features' },
      { label: 'Confidentialité, publicités et usage du réseau', anchor: 'privacy' },
      { label: 'À qui elle convient', anchor: 'who-should-use' },
      { label: 'Ce que nous n\'avons pas pu vérifier', anchor: 'who-should-not-use' },
      { label: 'Concurrents et alternatives', anchor: 'vs-alternatives' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures complémentaires', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Mobile LM Server est une application Android à code source fermé qui, selon son développeur, exécute des modèles à poids ouverts sur le téléphone avec llama.cpp ou LiteRT-LM et propose à d\'autres appareils des points de terminaison d\'API de style OpenAI et de style Ollama.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l\'installez depuis Google Play, chargez un modèle, puis discutez dans l\'application ou pointez un outil de bureau vers le téléphone. Le routage cloud hybride et la recherche en ligne sont des options supplémentaires, et les publicités font partie de la version gratuite.',
          },
        ],
        items: [
          'Développeur : un compte développeur nommé « chaterminal », avec une adresse en Chine sur la fiche ; le site web du développeur a renvoyé une erreur lors de la vérification.',
          'Audience : la page américaine de Google Play affiche 1K+ téléchargements et une moyenne de 3,5 sur 54 évaluations ; l\'historique public reste modeste.',
          'Activité : la version 1.1.19 a été mise à jour le 14 décembre 2026 ; l\'application est donc en développement actif.',
          'Plateforme : Android 8.0 ou version ultérieure via Google Play ; aucune version pour iPhone, ordinateur ou web n\'a été trouvée.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis se fonde sur la fiche Google Play et la politique de confidentialité qu\'elle référence, consultées le 19 décembre 2026. PromptQuorum n\'a pas installé l\'application, n\'a pas exécuté de modèle, n\'a pas appelé l\'API et n\'a mesuré ni la vitesse, ni la consommation de batterie, ni le trafic réseau.',
          },
        ],
      },
      overview: {
        id: 'what-is-mobile-lm-server',
        title: 'Qu\'est-ce que Mobile LM Server ?',
        content: [
          '**Mobile LM Server est une application Android qui, selon sa fiche Google Play, exécute des modèles de langage à poids ouverts sur le téléphone et peut servir de petit serveur d\'IA pour d\'autres appareils.** La fiche cite deux moteurs, LiteRT-LM et llama.cpp (fichiers GGUF), avec des téléchargements depuis Hugging Face et ModelScope. Elle annonce aussi un chat hors ligne, la génération d\'images avec certains modèles Stable Diffusion, une base documentaire appelée SiloLibrary, la recherche Wikipedia et Wikidata et des modèles cloud en option.',
          'Le titre Play est « Mobile LM Server -LM Studio AI » et le compte développeur est « Chaterminal ». La fiche compare ses formats de modèles à LM Studio, mais le développeur affiché n\'est pas LM Studio. L\'application n\'a pas non plus de lien avec l\'outil de chat en terminal open source chaterminal sur GitHub, et elle diffère de [OlliteRT](/fr/power-local-llm/ollitert-review), qui sert lui aussi une API depuis le téléphone.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où la télécharger',
        content: [
          '**Mobile LM Server s\'installe depuis Google Play comme n\'importe quelle autre application Android ; ni installation manuelle ni terminal ne sont nécessaires.** Le lien vers le site web du développeur figurant sur la fiche a renvoyé une erreur d\'accès refusé le 19 décembre 2026 : la page de la politique de confidentialité est donc liée séparément ci-dessous.',
        ],
        columns: ['Plateforme', 'Où la trouver'],
        rows: [
          {
            'Plateforme': 'Android',
            'Où la trouver': '[Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm) (installation gratuite avec publicités et achats intégrés, Android 8.0 ou version ultérieure)',
          },
          {
            'Plateforme': 'Site web',
            'Où la trouver': '[chaterminal.com](https://chaterminal.com/) (référencé par la fiche ; a renvoyé une erreur d\'accès refusé le 19 décembre 2026)',
          },
          {
            'Plateforme': 'Politique de confidentialité',
            'Où la trouver': '[Politique de confidentialité](https://ledger.chaterminal.com/mobilellm/index.html) (page en vigueur depuis avril 2026)',
          },
          {
            'Plateforme': 'Page GitHub',
            'Où la trouver': '[liz535868/mobile-LM-Server](https://github.com/liz535868/mobile-LM-Server) (README et images seulement ; ni code source ni fichier de licence ; non liée par la fiche Play)',
          },
        ],
        note: 'Version examinée : 1.1.19, indiquée sur Google Play comme mise à jour le 14 décembre 2026. La note de version annonce la prise en charge de certains NPU Qualcomm et une section distincte de recherche de modèles.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque élément ci-dessous provient de la description Google Play ou de sa note de version ; aucun n\'a été testé.**',
        ],
        items: [
          '**Inférence locale.** Les modèles s\'exécutent sur le téléphone via LiteRT-LM ou llama.cpp, avec accélération CPU, GPU ou NPU. La description limite le NPU à certains appareils Google Tensor, et la note de version ajoute certains processeurs Qualcomm.',
          '**Serveur d\'API.** Les autres appareils du réseau local peuvent utiliser des points de terminaison compatibles OpenAI (Chat Completions et Completions) ou Ollama, avec streaming et authentification par clé d\'API. La fiche cite aussi une page de chat dans le navigateur et la découverte du serveur.',
          '**Chat.** Saisie par image, voix et document avec les modèles compatibles, un mode Thinking, plusieurs conversations avec historique hors ligne et des prompts système personnalisés.',
          '**Génération d\'images.** Création d\'images à partir de texte et retouche des images générées avec certains modèles Stable Diffusion, une fois téléchargés.',
          '**Base documentaire.** SiloLibrary importe PDF, fichiers Office, Markdown, TXT, EPUB et d\'autres formats, lit le texte des images par OCR et propose une recherche par mots-clés et sémantique.',
          '**Options cloud.** Repli vers le cloud ou routage automatique vers DeepSeek ou un point de terminaison compatible OpenAI de votre choix, avec votre propre configuration d\'API et un accès internet.',
        ],
        note: 'La fiche et la politique sont les déclarations du développeur lui-même. La build installée fait foi.',
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité, publicités et usage du réseau',
        content: [
          '**Selon la politique de confidentialité, les prompts, les réponses des modèles et les conversations ne sont jamais envoyés à un serveur, mais l\'application collecte bien des données d\'usage pour la publicité.** La politique (en vigueur depuis avril 2026) énumère les événements de lancement de l\'application, de téléchargement de modèle et de démarrage de modèle, les journaux de plantage et une localisation approximative au niveau de la ville, utilisés pour la diffusion de publicités, l\'optimisation du contenu et l\'amélioration du service. La description Play actuelle ajoute qu\'aucun contenu de chat ne figure dans les statistiques anonymes ou les rapports de plantage, et que les fonctions réseau ne servent que si vous les activez. La politique d\'avril 2026 ne mentionne ni les modèles cloud en option ni la recherche web.',
          'La section Sécurité des données de Google Play dit autre chose : elle indique « Aucune donnée collectée », mais cite la localisation approximative parmi les données pouvant être partagées à des fins d\'analyse et de publicité ou marketing. Elle précise aussi que les données sont chiffrées en transit et ne peuvent pas être supprimées. La fiche porte les mentions « Contient des annonces » et « Achats intégrés », à 4,39 € par article dans la boutique française si la facturation passe par Play (vérifié le 19 décembre 2026), et présente la recherche Wikipedia et Wikidata comme des fonctions Pro, accessibles gratuitement par essai ou publicité récompensée. Un utilisateur a écrit en septembre 2026 que l\'hébergement de l\'API imposait de regarder une publicité ; le développeur a répondu qu\'il ne pouvait pas, pour l\'heure, supprimer entièrement les publicités. Dans une réponse de juin 2026 à un autre utilisateur, il évoque une fonction payante de suppression des publicités. À l\'inverse, un avis d\'octobre 2026 indiquait qu\'il n\'y avait pas de publicités intrusives. Ces déclarations émanent des parties et n\'ont pas été testées ici.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'L\'application étant à code source fermé, aucune de ces affirmations ne peut être vérifiée dans le code, et PromptQuorum n\'a audité ni le trafic réseau ni les autorisations. Quiconque traite des prompts confidentiels devrait d\'abord vérifier le comportement sur son propre appareil.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui elle convient',
        items: [
          '**Les développeurs Android qui veulent essayer un téléphone comme point de terminaison d\'API local.** La fiche propose des points de terminaison de style OpenAI et de style Ollama avec deux moteurs.',
          '**Les utilisateurs de GGUF qui veulent un exécuteur côté téléphone.** La prise en charge de llama.cpp est citée dans la fiche ; le chargement effectif de votre fichier de modèle n\'a pas été testé.',
          '**Les personnes qui veulent chat, génération d\'images et questions sur documents dans une seule application Android.** La fiche annonce les trois ; la qualité des résultats n\'a pas été testée.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n\'avons pas pu vérifier',
        items: [
          '**Les performances en pratique.** La vitesse, la consommation de batterie, la chaleur et la qualité des réponses n\'ont pas été mesurées ; rien dans cet avis ne provient de l\'exécution de l\'application.',
          '**Les modèles.** La fiche cite des formats et des sources de téléchargement, mais ni liste de modèles ni tailles.',
          '**L\'API.** Les points de terminaison qui fonctionnent, la protection offerte par la clé d\'API et l\'effet des publicités sur un serveur en marche n\'ont pas été testés.',
          '**Le routage cloud.** Ce qui est envoyé à un point de terminaison cloud, et à quel moment, n\'est pas décrit en détail.',
          '**Les besoins matériels.** Aucune exigence de RAM ou de stockage n\'est indiquée ; le minimum indiqué est Android 8.0.',
          '**La licence et le code source.** Aucun code source n\'a été trouvé. Le pied de page de la politique et une [page GitHub](https://github.com/liz535868/mobile-LM-Server) qualifient le projet d\'open source, mais cette page ne contient qu\'un README et des images ; l\'application est donc considérée comme à code source fermé.',
          '**Les autorisations.** La liste des autorisations n\'a pas été examinée.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Appli', 'Plateformes', 'Prix / licence', 'Différence clé'],
        rows: [
          {
            'Appli': '[OlliteRT](/fr/power-local-llm/ollitert-review)',
            'Plateformes': 'Android',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence clé': 'Serveur open source compatible OpenAI hébergé sur le téléphone, basé sur LiteRT-LM',
          },
          {
            'Appli': '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            'Plateformes': 'iOS, Android',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Client de chat open source sur l\'appareil, avec sa propre bibliothèque de modèles',
          },
          {
            'Appli': '[Google AI Edge Gallery](/fr/power-local-llm/google-ai-edge-gallery-review)',
            'Plateformes': 'iOS, Android',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence clé': 'Application open source sur l\'appareil de l\'équipe Google AI Edge',
          },
          {
            'Appli': '[Private Mind](/fr/power-local-llm/private-mind-review)',
            'Plateformes': 'iOS, Android',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Chat hors ligne open source avec questions-réponses sur documents sur l\'appareil',
          },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez le prix, la licence et les plateformes actuels de chaque application sur sa propre fiche.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: '« Chaterminal » désigne-t-il l\'application ou le développeur ?',
            a: 'Chaterminal est le nom du compte développeur sur Google Play ; l\'application s\'intitule Mobile LM Server -LM Studio AI et utilise le nom de paquet com.chaterminal.mobilellm.',
          },
          {
            q: 'Mobile LM Server est-elle open source ?',
            a: 'Aucun code source n\'a été trouvé. Le pied de page de la politique de confidentialité parle d\'un projet open source, et une [page GitHub](https://github.com/liz535868/mobile-LM-Server) au nom de l\'application contient un README et des images, sans code ni fichier de licence. Cet avis la considère comme à code source fermé.',
          },
          {
            q: 'Fonctionne-t-elle sur iPhone ou sur ordinateur ?',
            a: 'Aucune version de ce type n\'a été trouvée ; la fiche concerne uniquement Android.',
          },
          {
            q: 'Mobile LM Server est-elle éditée par LM Studio ?',
            a: 'Non. La fiche Play indique le compte développeur « Chaterminal », même si le titre contient « LM Studio AI ». LM Studio a présenté [Locally comme son application mobile pour iPhone et iPad](https://lmstudio.ai/blog/locally-lm-link) ; nous n\'avons trouvé aucune application LM Studio pour Android.',
          },
          {
            q: 'Comment un ordinateur se connecte-t-il au téléphone ?',
            a: 'Selon la fiche, les deux appareils sont sur le même réseau local. Un client peut appeler les points de terminaison compatibles OpenAI ou Ollama avec une clé d\'API, ou vous ouvrez la page de chat dans un navigateur. La découverte du serveur est aussi citée ; rien de cela n\'a été testé.',
          },
          {
            q: 'Combien coûte Mobile LM Server ?',
            a: 'L\'installation est gratuite et comporte des publicités. La boutique Play française affiche des achats intégrés à 4,39 € par article si la facturation passe par Play (vérifié le 19 décembre 2026). La fiche classe la recherche Wikipedia et Wikidata parmi les fonctions Pro.',
          },
          {
            q: 'Comment vérifier qu\'elle fonctionne hors ligne ?',
            a: 'Téléchargez un modèle, passez le téléphone en mode avion et envoyez une requête dans le chat intégré. Une réponse montre que ce chat fonctionne sans connexion ; elle ne montre pas ce que l\'application envoie une fois en ligne.',
          },
          {
            q: 'Mobile LM Server ou OlliteRT ?',
            a: 'Mobile LM Server annonce GGUF et LiteRT-LM, est à code source fermé et affiche des publicités. [OlliteRT](/fr/power-local-llm/ollitert-review) est open source sous licence Apache 2.0, et son [projet GitHub](https://github.com/NightMean/OlliteRT) indique qu\'il ne charge que des modèles .litertlm, pas de GGUF.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'Mobile LM Server est une application Android mise à jour activement, qui annonce en une seule installation gratuite deux moteurs d\'inférence, un chat, la génération d\'images, la recherche dans des documents et une API de style OpenAI. Le fonctionnement hors ligne et l\'API n\'ont pas été testés ici, et la version gratuite comporte des publicités ainsi qu\'une politique de confidentialité qui mentionne une collecte de données liée à la publicité. Elle convient aux développeurs et bidouilleurs qui acceptent une build à code source fermé d\'un petit développeur dont le site a renvoyé une erreur. Pour un serveur open source, comparez avec [OlliteRT](/fr/power-local-llm/ollitert-review) ; pour un simple chat, voyez [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Mobile LM Server sur Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm) — description, version, date de mise à jour, note de version, mentions, section Sécurité des données et avis, consultés le 19 décembre 2026.',
          '[Politique de confidentialité de Mobile LM Server](https://ledger.chaterminal.com/mobilellm/index.html) — traitement des données, informations collectées et communication sur réseau local (LAN) ; page en vigueur depuis avril 2026.',
          '[chaterminal.com](https://chaterminal.com/) — le site web du développeur référencé par la fiche ; il a renvoyé une erreur d\'accès refusé le 19 décembre 2026.',
          '[mobile-LM-Server sur GitHub](https://github.com/liz535868/mobile-LM-Server) — page README au nom de l\'application, consultée le 19 décembre 2026.',
          '[LM Studio : LM Link sur iPhone et iPad](https://lmstudio.ai/blog/locally-lm-link) — annonce de l\'application mobile officielle de LM Studio.',
          '[OlliteRT sur GitHub](https://github.com/NightMean/OlliteRT) — licence et format de modèle pris en charge.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Avis OlliteRT](/fr/power-local-llm/ollitert-review) — une application Android open source qui sert une API compatible OpenAI depuis le téléphone.',
          '[Avis PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — un client de chat gratuit et open source sur l\'appareil, pour iOS et Android.',
          '[Avis Google AI Edge Gallery](/fr/power-local-llm/google-ai-edge-gallery-review) — l\'application d\'IA open source sur l\'appareil de Google.',
          '[Avis Private Mind](/fr/power-local-llm/private-mind-review) — une application de chat hors ligne gratuite, sous licence MIT, pour iPhone et Android.',
          '[Meilleures applications de LLM locaux pour Android en 2026](/fr/power-local-llm/best-local-llm-apps-android-2026) — le comparatif Android plus large.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chaterminal-review-hero-ja.webp',
    title: 'Mobile LM Serverレビュー:ローカルモデルとスマホ常駐APIを備えたAndroidアプリ',
    seoTitle: 'Mobile LM Serverレビュー:ローカルモデルとAPI',
    intro:
      'Mobile LM Server(Google Playのパッケージ名はcom.chaterminal.mobilellm、開発者アカウント名は「chaterminal」)は、掲載情報によれば、GGUFとLiteRT-LMのモデルをスマートフォン上で動かし、OpenAI互換とOllama互換のエンドポイントとして公開するAndroidアプリです。広告とアプリ内課金が含まれます。本レビューは、2026年12月19日に確認したGoogle Playの掲載情報と、そこからリンクされているプライバシーポリシーに基づいており、実機での使用は行っていません。',
    metaDescription:
      'Mobile LM Serverレビュー:GGUFとLiteRT-LMのモデルをオフラインで動かし、OpenAI互換APIを提供するとされるAndroidアプリ。広告、課金、未検証の主張を解説します。',
    twitterDescription:
      'Mobile LM Serverレビュー:GGUFとLiteRT-LMのモデルをスマートフォン上で動かし、OpenAI互換APIを提供するとされるAndroidアプリ。Google Playの掲載情報とプライバシーポリシーの主張、未検証の点を解説します。',
    audience:
      'スマートフォンでモデルを動かしたい、またはスマートフォンをローカルAPIのエンドポイントとして使いたいAndroidユーザーと開発者で、掲載情報とポリシーが何を確認していて何を確認していないのか、アプリが何を収集するのかを知りたい方向け。',
    readTime: '8分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mobile LM Server レビュー',
    targetKeywords: [
      'mobile lm server レビュー',
      'chaterminal mobile llm',
      'com.chaterminal.mobilellm',
      'android openai互換 apiサーバー スマホ',
      'android gguf モデル 実行',
      'litert-lm llama.cpp android アプリ',
      'mobile lm server ollitert 比較',
    ],
    current_models_mentioned: ['Stable Diffusion', 'DeepSeek'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**Mobile LM Serverは、GGUFとLiteRT-LMのモデルをオフラインで動かし、スマートフォンをOpenAI互換・Ollama互換のAPIサーバーにするとされる、ソース非公開のAndroidアプリです。** インストールは無料ですが、広告とアプリ内課金が含まれ、プライバシーポリシーには広告関連のデータ収集が記載されています。',
    quickAnswerTop: {
      ja: {
        question: 'Mobile LM Serverはモデルをオフラインで動かせますか?無料ですか?',
        answer:
          '掲載情報によれば、推論については、その通りです。モデルはアカウントなしでスマートフォン上で動作し、インストールは無料です。ただし、同じ掲載情報には広告とアプリ内課金が含まれると表示されており、オフライン動作の主張もAPIも、本レビューでは検証していません。',
        bullets: [
          '[Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm)で無料インストール。Android 8.0以降が対象。',
          '掲載情報に挙げられているエンジンは2つ。GGUFファイル向けのllama.cppとLiteRT-LM。',
          '端末内の画像生成、ドキュメント検索、任意で使うWeb検索とクラウドモデルも掲載されています。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'Mobile LM Serverとは?', anchor: 'what-is-mobile-lm-server' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '情報源で確認できる機能', anchor: 'key-features' },
      { label: 'プライバシー、広告、ネットワーク利用', anchor: 'privacy' },
      { label: '向いている人', anchor: 'who-should-use' },
      { label: '確認できなかった点', anchor: 'who-should-not-use' },
      { label: '競合と代替アプリ', anchor: 'vs-alternatives' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '結論', anchor: 'verdict' },
      { label: '出典', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Mobile LM Serverは、ソース非公開のAndroidアプリで、開発者によれば、オープンウェイトのモデルをllama.cppまたはLiteRT-LMでスマートフォン上で動かし、ほかの端末向けにOpenAI形式とOllama形式のAPIエンドポイントを提供する。',
          },
          {
            type: 'plain-terms',
            text: 'Google Playからインストールし、モデルを読み込んで、アプリ内でチャットするか、デスクトップのツールからスマートフォンに接続します。ハイブリッドのクラウドルーティングとオンライン検索はオプション機能で、無料版には広告が含まれます。',
          },
        ],
        items: [
          '開発元:「chaterminal」という開発者アカウントで、掲載情報には中国の住所が記載されている。確認した時点では、開発者のウェブサイトはエラーを返した。',
          '利用実績:米国版Google Playのページではダウンロード数1K+、54件の評価で平均3.5のため、公開されている実績は小さいです。',
          '更新状況:バージョン1.1.19は2026年12月14日に更新されており、アプリは活発に開発されています。',
          'プラットフォーム:Google Play経由のAndroid 8.0以降。iPhone版、デスクトップ版、ウェブ版は見つかりませんでした。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本レビューは、2026年12月19日に確認したGoogle Playの掲載情報と、そこからリンクされているプライバシーポリシーに基づいています。PromptQuorumは、アプリのインストール、モデルの実行、APIの呼び出し、速度・バッテリー消費・ネットワーク通信の計測を行っていません。',
          },
        ],
      },
      overview: {
        id: 'what-is-mobile-lm-server',
        title: 'Mobile LM Serverとは?',
        content: [
          '**Mobile LM Serverは、Google Playの掲載情報によれば、オープンウェイトの言語モデルをスマートフォン上で動かし、ほかの端末向けの小さなAIサーバーにもなるAndroidアプリです。** エンジンはLiteRT-LMとllama.cpp(GGUFファイル)の2つで、モデルはHugging FaceとModelScopeから取得できると記載されています。ほかにオフラインチャット、一部のStable Diffusionモデルによる画像生成、SiloLibraryという文書ナレッジベース、WikipediaとWikidataの検索、任意のクラウドモデルが挙げられています。',
          'Playのタイトルは「Mobile LM Server -LM Studio AI」、開発者アカウントは「Chaterminal」です。掲載情報はモデル形式をLM Studioと比較していますが、表示されている開発者はLM Studioではありません。GitHubのターミナル用チャットツールchaterminalとも無関係で、同じくスマホ上でAPIを提供する[OlliteRT](/ja/power-local-llm/ollitert-review)とは別のアプリです。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Mobile LM Serverは、ほかのAndroidアプリと同じようにGoogle Playからインストールします。サイドロードやターミナルは必要ありません。** 掲載情報にある開発者のウェブサイトへのリンクは、2026年12月19日にアクセス拒否のエラーを返したため、プライバシーポリシーのページは以下に別途リンクしています。',
        ],
        columns: ['プラットフォーム', '入手先'],
        rows: [
          {
            'プラットフォーム': 'Android',
            '入手先': '[Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm)(無料でインストール、広告とアプリ内課金あり、Android 8.0以降)',
          },
          {
            'プラットフォーム': 'ウェブサイト',
            '入手先': '[chaterminal.com](https://chaterminal.com/)(掲載情報からリンク。2026年12月19日にアクセス拒否のエラーを返した)',
          },
          {
            'プラットフォーム': 'プライバシーポリシー',
            '入手先': '[プライバシーポリシー](https://ledger.chaterminal.com/mobilellm/index.html)(ページの発効は2026年4月)',
          },
          {
            'プラットフォーム': 'GitHubページ',
            '入手先': '[liz535868/mobile-LM-Server](https://github.com/liz535868/mobile-LM-Server)(READMEと画像のみ。ソースコードとライセンスファイルはなく、Playの掲載情報からのリンクもない)',
          },
        ],
        note: '確認したバージョン:1.1.19。Google Playでは2026年12月14日に更新されたと表示されています。リリースノートには、一部のQualcomm製NPUへの対応と、モデル検索専用のセクションの追加が書かれています。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できる機能',
        content: [
          '**以下の項目はすべて、Google Playの説明文またはそのリリースノートに基づいており、いずれも検証していません。**',
        ],
        items: [
          '**ローカル推論。** モデルはLiteRT-LMまたはllama.cppでスマホ上で動き、CPU、GPU、NPUのアクセラレーションを選べます。説明文ではNPUは一部のGoogle Tensor端末に限られ、リリースノートで一部のQualcommプロセッサーが加わりました。',
          '**APIサーバー。** ローカルネットワーク内の端末から、OpenAI互換のChat CompletionsとCompletions、またはOllamaのエンドポイントを利用できます。ストリーミングとAPIキー認証に対応し、ブラウザ用のチャットページとサーバー検出も挙げられています。',
          '**チャット。** 対応モデルでは画像、音声、文書を入力できます。Thinkingモード、オフライン履歴付きの複数チャット、独自のシステムプロンプトもあります。',
          '**画像生成。** モデルをダウンロードすれば、一部のStable Diffusionモデルでテキストから画像を作り、生成した画像を編集できます。',
          '**文書ナレッジベース。** SiloLibraryはPDF、Office、Markdown、TXT、EPUBなどを取り込み、画像内の文字をOCRで読み取り、キーワード検索と意味検索を提供します。',
          '**クラウドの選択肢。** DeepSeekや任意のOpenAI互換エンドポイントへのフォールバックや自動振り分けが使えます。自分でAPIを設定し、インターネット接続が必要です。',
        ],
        note: '掲載情報とポリシーは、開発者自身の記述です。最終的な判断基準は、インストールしたビルドです。',
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシー、広告、ネットワーク利用',
        content: [
          '**プライバシーポリシーによれば、プロンプト、モデルの出力、会話はどのサーバーにもアップロードされませんが、アプリは広告向けに利用データを収集します。** ポリシー(2026年4月発効)には、アプリの起動、モデルのダウンロード、モデルの開始のイベント、クラッシュログ、市区町村レベルのおおよその位置情報が挙げられ、広告配信、コンテンツの最適化、サービスの改善に使われるとあります。現在のPlayの説明文には、匿名の分析やクラッシュレポートにチャット内容は含まれず、ネットワーク機能は有効にしたときだけ使われる、とも書かれています。2026年4月のポリシーは、任意のクラウドモデルやWeb検索に触れていません。',
          'Google Playのデータセーフティの内容は異なります。「データは収集されません」と表示しながら、分析と広告またはマーケティングの目的で共有される可能性のあるデータとして、おおよその位置情報を挙げています。データは転送中に暗号化され、削除できないとも書かれています。掲載情報には広告とアプリ内課金の表示があり、日本のストアでは1アイテム￥700です(2026年12月19日確認)。WikipediaとWikidataの検索はPro機能で、無料ユーザーは試用か広告視聴で使えるとされています。あるレビュー投稿者は2026年9月に、APIをホストするには広告を見る必要があったと書き、開発者は当面広告を完全には削除できないと返信しました。2026年6月の別の投稿者への返信では、有料の広告削除機能に触れています。一方、2026年10月のレビューには、煩わしい広告はなかったと書かれています。いずれも当事者の記述で、本レビューでは検証していません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'アプリはソース非公開のため、これらの主張をコードで確認することはできず、PromptQuorumは通信内容や権限の監査も行っていません。機密性の高いプロンプトを扱う方は、先にご自身の端末で動作を確認してください。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**スマートフォンをローカルAPIのエンドポイントとして試したいAndroid開発者。** 掲載情報には、2つのエンジンを備えたOpenAI形式とOllama形式のエンドポイントが記載されています。',
          '**スマートフォン側でGGUFを動かしたい方。** 掲載情報にはllama.cppへの対応が記載されていますが、お持ちのモデルファイルが読み込めるかは未検証です。',
          '**チャット、画像生成、文書への質問を1つのAndroidアプリで使いたい方。** 掲載情報には3つとも記載されていますが、出力の質は検証していません。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**実機での性能。** 速度、バッテリー消費、発熱、回答の質は計測しておらず、本レビューの内容にアプリを実行して得たものはありません。',
          '**モデル。** 掲載情報には形式と入手元はありますが、モデルの一覧やサイズはありません。',
          '**API。** どのエンドポイントが動くか、APIキーでどこまで保護されるか、広告が稼働中のサーバーにどう影響するかは検証していません。',
          '**クラウドへの振り分け。** クラウドのエンドポイントに何がいつ送られるのかは、詳しく説明されていません。',
          '**必要なハードウェア。** RAMやストレージの要件は示されておらず、記載されている最低条件はAndroid 8.0です。',
          '**ライセンスとソースコード。** ソースコードは見つかりませんでした。ポリシーのフッターと[GitHubのページ](https://github.com/liz535868/mobile-LM-Server)はオープンソースと称していますが、そのページはREADMEと画像だけのため、ソース非公開として扱います。',
          '**権限。** 権限の一覧は確認していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替アプリ',
        columns: ['アプリ', 'プラットフォーム', '価格 / ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[OlliteRT](/ja/power-local-llm/ollitert-review)',
            'プラットフォーム': 'Android',
            '価格 / ライセンス': '無料 / Apache 2.0',
            '主な違い': 'LiteRT-LMをベースにした、スマートフォン上で動くオープンソースのOpenAI互換サーバー',
          },
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            'プラットフォーム': 'iOS、Android',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': '独自のモデルライブラリを持つ、オープンソースの端末内チャットクライアント',
          },
          {
            'アプリ': '[Google AI Edge Gallery](/ja/power-local-llm/google-ai-edge-gallery-review)',
            'プラットフォーム': 'iOS、Android',
            '価格 / ライセンス': '無料 / Apache 2.0',
            '主な違い': 'GoogleのAI Edgeチームによる、オープンソースの端末内アプリ',
          },
          {
            'アプリ': '[Private Mind](/ja/power-local-llm/private-mind-review)',
            'プラットフォーム': 'iOS、Android',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': '端末内ドキュメントQ&Aを備えた、オープンソースのオフラインチャット',
          },
        ],
        note: '競合アプリの詳細は頻繁に変わります。現在の価格、ライセンス、対応プラットフォームは、各アプリの掲載ページで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '「Chaterminal」はアプリ名ですか、開発者名ですか?',
            a: 'ChaterminalはGoogle Playの開発者アカウント名です。アプリのタイトルはMobile LM Server -LM Studio AIで、パッケージ名はcom.chaterminal.mobilellmです。',
          },
          {
            q: 'Mobile LM Serverはオープンソースですか?',
            a: 'ソースコードは見つかりませんでした。プライバシーポリシーのフッターはオープンソースプロジェクトと称し、アプリ名の[GitHubページ](https://github.com/liz535868/mobile-LM-Server)にはREADMEと画像がありますが、コードもライセンスファイルもありません。本レビューはソース非公開として扱います。',
          },
          {
            q: 'iPhoneやデスクトップでも使えますか?',
            a: 'そのようなビルドは見つかりませんでした。掲載情報はAndroidのみです。',
          },
          {
            q: 'Mobile LM ServerはLM Studioのアプリですか?',
            a: 'いいえ。タイトルに「LM Studio AI」とありますが、Playの開発者アカウントは「Chaterminal」です。LM Studioは[iPhoneとiPad向けのモバイルアプリとしてLocally](https://lmstudio.ai/blog/locally-lm-link)を発表しています。Android向けのLM Studioアプリは見つかりませんでした。',
          },
          {
            q: 'パソコンからスマホにはどう接続しますか?',
            a: '掲載情報によれば、両方を同じローカルネットワークに置きます。クライアントからOpenAI互換またはOllamaのエンドポイントをAPIキーで呼び出すか、ブラウザでチャットページを開きます。サーバー検出も挙げられています。いずれも検証していません。',
          },
          {
            q: 'Mobile LM Serverの料金は?',
            a: 'インストールは無料で、広告があります。日本のGoogle Playではアプリ内課金が1アイテム￥700と表示されています(2026年12月19日確認)。掲載情報では、WikipediaとWikidataの検索はPro機能です。',
          },
          {
            q: 'オフラインで動くかはどう確かめますか?',
            a: 'モデルをダウンロードしてから機内モードにし、内蔵チャットで質問します。回答が出れば、そのチャットは通信なしで動いています。ただし、オンラインに戻ったときに何が送られるかは分かりません。',
          },
          {
            q: 'Mobile LM ServerとOlliteRTのどちらがよいですか?',
            a: 'Mobile LM ServerはGGUFとLiteRT-LMへの対応を掲げ、ソース非公開で広告があります。[OlliteRT](/ja/power-local-llm/ollitert-review)はApache 2.0のオープンソースで、[GitHubプロジェクト](https://github.com/NightMean/OlliteRT)によれば読み込めるのは.litertlmモデルだけで、GGUFには対応しません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content:
          'Mobile LM Serverは活発に更新されているAndroidアプリで、2つの推論エンジン、チャット、画像生成、文書検索、OpenAI形式のAPIを無料のインストール1つにまとめたと掲載されています。オフライン動作とAPIは本レビューでは未検証で、無料版には広告があり、プライバシーポリシーには広告関連のデータ収集が記載されています。ウェブサイトがエラーを返した小規模な開発者の、ソース非公開のビルドを受け入れられる開発者や試したい方に向いています。オープンソースのサーバーが必要なら[OlliteRT](/ja/power-local-llm/ollitert-review)を、通常のチャットなら[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)を比べてください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Google PlayのMobile LM Server](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm) — 説明文、バージョン、更新日、リリースノート、ラベル、Data safetyセクション、レビュー。2026年12月19日に確認。',
          '[Mobile LM Serverのプライバシーポリシー](https://ledger.chaterminal.com/mobilellm/index.html) — データの処理、収集される情報、LAN内の通信。ページの発効は2026年4月。',
          '[chaterminal.com](https://chaterminal.com/) — 掲載情報からリンクされている開発者のウェブサイト。2026年12月19日にアクセス拒否のエラーを返した。',
          '[GitHubのmobile-LM-Server](https://github.com/liz535868/mobile-LM-Server) — アプリ名のREADMEページ。2026年12月19日に確認。',
          '[LM Studio:iPhoneとiPadでのLM Link](https://lmstudio.ai/blog/locally-lm-link) — LM Studio公式モバイルアプリの発表。',
          '[GitHubのOlliteRT](https://github.com/NightMean/OlliteRT) — ライセンスと対応モデル形式。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[OlliteRTレビュー](/ja/power-local-llm/ollitert-review) — スマートフォンからOpenAI互換APIを提供する、オープンソースのAndroidアプリ。',
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — iOSとAndroid向けの、無料でオープンソースの端末内チャットクライアント。',
          '[Google AI Edge Galleryレビュー](/ja/power-local-llm/google-ai-edge-gallery-review) — Googleのオープンソースの端末内AIアプリ。',
          '[Private Mindレビュー](/ja/power-local-llm/private-mind-review) — iPhoneとAndroid向けの、無料でMITライセンスのオフラインチャットアプリ。',
          '[Android向けベストローカルLLMアプリ2026年版](/ja/power-local-llm/best-local-llm-apps-android-2026) — Android向けアプリを幅広く紹介するまとめ記事。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chaterminal-review-hero-pt.webp',
    title: 'Análise do Mobile LM Server: app Android para modelos locais e uma API hospedada no celular',
    seoTitle: 'Análise do Mobile LM Server: modelos e API no Android',
    intro:
      'O Mobile LM Server (pacote do Google Play com.chaterminal.mobilellm, conta de desenvolvedor "chaterminal") é um app Android que, segundo a ficha dele, roda modelos GGUF e LiteRT-LM no celular e os expõe por endpoints compatíveis com OpenAI e com Ollama. Ele contém anúncios e compras no app. Esta análise se baseia na ficha do Google Play e na política de privacidade que ela linka, consultadas em 19 de dezembro de 2026; não houve uso prático do app.',
    metaDescription:
      'Análise do Mobile LM Server: app Android que diz rodar modelos GGUF e LiteRT-LM offline e servir uma API compatível com OpenAI. Há anúncios e dúvidas.',
    twitterDescription:
      'Análise do Mobile LM Server: um app Android que diz rodar modelos GGUF e LiteRT-LM no celular e oferecer uma API compatível com OpenAI. O que a ficha do Google Play e a política de privacidade afirmam, e o que não foi verificado.',
    audience:
      'Usuários e desenvolvedores de Android que querem rodar modelos no celular ou usá-lo como endpoint de API local e que precisam saber o que a ficha e a política confirmam, o que não confirmam e o que o app coleta.',
    readTime: '8 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Mobile LM Server',
    targetKeywords: [
      'análise mobile lm server',
      'chaterminal mobile llm',
      'com.chaterminal.mobilellm',
      'servidor de api compatível com openai no celular android',
      'rodar modelos gguf no android',
      'app litert-lm llama.cpp android',
      'mobile lm server vs ollitert',
    ],
    current_models_mentioned: ['Stable Diffusion', 'DeepSeek'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**O Mobile LM Server é um app Android de código fechado que diz rodar modelos GGUF e LiteRT-LM offline e transformar o celular em servidor de API compatível com OpenAI e Ollama.** É grátis com anúncios e compras no app, e a política de privacidade lista dados para publicidade.',
    quickAnswerTop: {
      pt: {
        question: 'O Mobile LM Server roda modelos offline e é gratuito?',
        answer:
          'Segundo a ficha dele, sim para a inferência: os modelos rodam no celular, sem conta, e a instalação é gratuita. A mesma ficha indica que o app contém anúncios e compras no app, e nem a afirmação de uso offline nem a API foram testadas aqui.',
        bullets: [
          'Instalação gratuita no [Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm), para Android 8.0 ou posterior.',
          'Dois mecanismos citados na ficha: llama.cpp para arquivos GGUF e LiteRT-LM.',
          'A ficha também anuncia geração de imagens no aparelho, busca em documentos e, opcionalmente, busca na web e modelos na nuvem.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o Mobile LM Server?', anchor: 'what-is-mobile-lm-server' },
      { label: 'Como obter', anchor: 'get-it' },
      { label: 'Recursos confirmados pelas fontes', anchor: 'key-features' },
      { label: 'Privacidade, anúncios e uso da rede', anchor: 'privacy' },
      { label: 'Para quem é indicado', anchor: 'who-should-use' },
      { label: 'O que não conseguimos verificar', anchor: 'who-should-not-use' },
      { label: 'Concorrentes e alternativas', anchor: 'vs-alternatives' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Mobile LM Server é um app Android de código fechado que, segundo o desenvolvedor, roda modelos de pesos abertos no celular com llama.cpp ou LiteRT-LM e oferece a outros dispositivos endpoints de API no estilo OpenAI e no estilo Ollama.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala o app pelo Google Play, carrega um modelo e conversa no próprio app ou aponta uma ferramenta de desktop para o celular. O roteamento híbrido para a nuvem e a busca on-line são extras opcionais, e os anúncios fazem parte da versão gratuita.',
          },
        ],
        items: [
          'Desenvolvedor: uma conta de desenvolvedor chamada "chaterminal", com endereço na China na ficha; o site do desenvolvedor retornou um erro quando foi consultado.',
          'Alcance: a página dos EUA no Google Play mostra mais de 1K downloads e média 3,5 em 54 avaliações, então o histórico público é pequeno.',
          'Atividade: a versão 1.1.19 foi atualizada em 14 de dezembro de 2026, então o app está em desenvolvimento ativo.',
          'Plataforma: Android 8.0 ou posterior pelo Google Play; não encontramos versão para iPhone, desktop ou web.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia na ficha do Google Play e na política de privacidade que ela linka, consultadas em 19 de dezembro de 2026. O PromptQuorum não instalou o app, não rodou um modelo, não chamou a API nem mediu velocidade, uso de bateria ou tráfego de rede.',
          },
        ],
      },
      overview: {
        id: 'what-is-mobile-lm-server',
        title: 'O que é o Mobile LM Server?',
        content: [
          '**O Mobile LM Server é um app Android que, segundo a ficha no Google Play, roda modelos de linguagem de pesos abertos no celular e pode funcionar como um pequeno servidor de IA para outros dispositivos.** A ficha cita dois mecanismos, LiteRT-LM e llama.cpp (arquivos GGUF), com download de modelos do Hugging Face e do ModelScope. Ela também anuncia chat offline, geração de imagens com alguns modelos Stable Diffusion, uma base de documentos chamada SiloLibrary, busca na Wikipedia e no Wikidata e modelos na nuvem opcionais.',
          'O título no Google Play é "Mobile LM Server -LM Studio AI" e a conta do desenvolvedor é "Chaterminal". A ficha compara seus formatos de modelo com o LM Studio, mas o desenvolvedor informado não é o LM Studio. O app também não tem relação com a ferramenta de chat para terminal de código aberto chaterminal no GitHub e é diferente do [OlliteRT](/pt/power-local-llm/ollitert-review), que também serve uma API hospedada no celular.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Mobile LM Server é instalado pelo Google Play como qualquer outro app Android; não há instalação manual de arquivo nem terminal.** O link do site do desenvolvedor na ficha retornou um erro de acesso negado em 19 de dezembro de 2026, então a página da política de privacidade está linkada separadamente abaixo.',
        ],
        columns: ['Plataforma', 'Onde obter'],
        rows: [
          {
            'Plataforma': 'Android',
            'Onde obter': '[Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm) (instalação gratuita com anúncios e compras no app, Android 8.0 ou posterior)',
          },
          {
            'Plataforma': 'Site',
            'Onde obter': '[chaterminal.com](https://chaterminal.com/) (linkado na ficha; retornou um erro de acesso negado em 19 de dezembro de 2026)',
          },
          {
            'Plataforma': 'Política de privacidade',
            'Onde obter': '[Política de privacidade](https://ledger.chaterminal.com/mobilellm/index.html) (página com vigência de abril de 2026)',
          },
          {
            'Plataforma': 'Página no GitHub',
            'Onde obter': '[liz535868/mobile-LM-Server](https://github.com/liz535868/mobile-LM-Server) (apenas README e imagens; sem código-fonte nem arquivo de licença; a ficha do Play não aponta para ela)',
          },
        ],
        note: 'Versão analisada: 1.1.19, que o Google Play mostra como atualizada em 14 de dezembro de 2026. A nota da versão informa suporte a algumas NPUs da Qualcomm e uma seção separada de busca de modelos.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Todos os itens abaixo vêm da descrição do Google Play ou da nota da versão; nenhum foi testado.**',
        ],
        items: [
          '**Inferência local.** Os modelos rodam no celular via LiteRT-LM ou llama.cpp, com aceleração por CPU, GPU ou NPU. A descrição limita a NPU a alguns aparelhos Google Tensor, e a nota da versão acrescenta alguns processadores Qualcomm.',
          '**Servidor de API.** Outros dispositivos na rede local podem usar endpoints compatíveis com OpenAI (Chat Completions e Completions) ou do Ollama, com streaming e autenticação por chave de API. A ficha cita ainda uma página de chat no navegador e a descoberta do servidor.',
          '**Chat.** Entrada de imagem, voz e documentos com modelos compatíveis, modo Thinking, vários chats com histórico offline e prompts de sistema próprios.',
          '**Geração de imagens.** Imagens a partir de texto e edição das imagens geradas com alguns modelos Stable Diffusion, depois de baixados.',
          '**Base de documentos.** O SiloLibrary importa PDF, arquivos do Office, Markdown, TXT, EPUB e outros, lê texto em imagens por OCR e oferece busca por palavra-chave e semântica.',
          '**Opções na nuvem.** Envio para a nuvem como reserva ou roteamento automático para o DeepSeek ou um endpoint próprio compatível com OpenAI, com a sua configuração de API e internet.',
        ],
        note: 'A ficha e a política são declarações do próprio desenvolvedor. A versão instalada é a palavra final.',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade, anúncios e uso da rede',
        content: [
          '**Segundo a política de privacidade, prompts, respostas dos modelos e conversas nunca são enviados a nenhum servidor, mas o app coleta dados de uso para anúncios.** A política (com vigência de abril de 2026) lista eventos de abertura do app, de download de modelo e de início de modelo, logs de falhas e localização aproximada, em nível de cidade, usados para exibir anúncios, otimizar conteúdo e melhorar o serviço. A descrição atual no Play acrescenta que o conteúdo dos chats não entra em análises anônimas nem em relatórios de falha e que os recursos de rede só são usados quando ativados. A política de abril de 2026 não menciona os modelos na nuvem opcionais nem a busca na web.',
          'A seção Segurança dos dados do Google Play diz outra coisa: informa "Nenhum dado coletado", mas lista a localização aproximada entre os dados que podem ser compartilhados para análise e para publicidade ou marketing. Também afirma que os dados são criptografados em trânsito e não podem ser excluídos. A ficha traz os rótulos de anúncios e compras no app, a R$ 23,99 por item na loja brasileira (consultado em 19 de dezembro de 2026), e apresenta a busca na Wikipedia e no Wikidata como recursos Pro, que usuários gratuitos obtêm por teste ou anúncio premiado. Um usuário escreveu em setembro de 2026 que hospedar a API exigia assistir a um anúncio, e o desenvolvedor respondeu que por enquanto não podia remover totalmente os anúncios. Em uma resposta de junho de 2026 a outro usuário, ele menciona um recurso pago para remover anúncios. Já uma avaliação de outubro de 2026 dizia que não havia anúncios intrusivos. São afirmações das próprias partes, não testadas aqui.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O app é de código fechado, então nenhuma dessas afirmações pode ser conferida no código, e o PromptQuorum não auditou o tráfego de rede nem as permissões. Quem lida com prompts confidenciais deve verificar o comportamento no próprio dispositivo antes.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é indicado',
        items: [
          '**Desenvolvedores Android que querem testar um celular como endpoint de API local.** A ficha oferece endpoints no estilo OpenAI e no estilo Ollama, com dois mecanismos.',
          '**Usuários de GGUF que querem um executor no celular.** O suporte ao llama.cpp é citado na ficha; se o seu arquivo de modelo carrega, não foi testado.',
          '**Quem quer chat, geração de imagens e perguntas sobre documentos em um único app Android.** A ficha anuncia os três; a qualidade dos resultados não foi testada.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Desempenho na prática.** Velocidade, uso de bateria, aquecimento e qualidade das respostas não foram medidos; nada nesta análise vem de uso do app.',
          '**Os modelos.** A ficha cita formatos e fontes de download, mas não traz lista de modelos nem tamanhos.',
          '**A API.** Não testamos quais endpoints funcionam, quanto a chave de API os protege nem como os anúncios afetam um servidor em execução.',
          '**O roteamento para a nuvem.** Não há descrição detalhada do que é enviado a um endpoint na nuvem, nem quando.',
          '**Requisitos de hardware.** Não há requisito de RAM ou armazenamento; o mínimo informado é o Android 8.0.',
          '**Licença e código-fonte.** Nenhum código-fonte foi encontrado. O rodapé da política e uma [página no GitHub](https://github.com/liz535868/mobile-LM-Server) chamam o projeto de código aberto, mas a página só tem README e imagens, então o app é tratado como de código fechado.',
          '**Permissões.** A lista de permissões não foi inspecionada.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Diferença principal'],
        rows: [
          {
            'App': '[OlliteRT](/pt/power-local-llm/ollitert-review)',
            'Plataformas': 'Android',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Diferença principal': 'Servidor de código aberto compatível com OpenAI, hospedado no celular e baseado em LiteRT-LM',
          },
          {
            'App': '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            'Plataformas': 'iOS, Android',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Cliente de chat de código aberto no dispositivo, com biblioteca própria de modelos',
          },
          {
            'App': '[Google AI Edge Gallery](/pt/power-local-llm/google-ai-edge-gallery-review)',
            'Plataformas': 'iOS, Android',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Diferença principal': 'App de código aberto no dispositivo, da equipe de AI Edge do Google',
          },
          {
            'App': '[Private Mind](/pt/power-local-llm/private-mind-review)',
            'Plataformas': 'iOS, Android',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Chat offline de código aberto, com perguntas e respostas sobre documentos no dispositivo',
          },
        ],
        note: 'Os detalhes dos concorrentes mudam com frequência; confirme o preço, a licença e as plataformas atuais de cada app na ficha dele.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: '"Chaterminal" é o app ou o desenvolvedor?',
            a: 'Chaterminal é o nome da conta do desenvolvedor no Google Play; o app se chama Mobile LM Server -LM Studio AI e usa o nome de pacote com.chaterminal.mobilellm.',
          },
          {
            q: 'O Mobile LM Server é de código aberto?',
            a: 'Nenhum código-fonte foi encontrado. O rodapé da política de privacidade o chama de projeto de código aberto, e uma [página no GitHub](https://github.com/liz535868/mobile-LM-Server) com o nome do app tem README e imagens, mas nem código nem arquivo de licença. Esta análise o trata como de código fechado.',
          },
          {
            q: 'Ele funciona no iPhone ou no desktop?',
            a: 'Não encontramos nenhuma versão assim; a ficha é somente para Android.',
          },
          {
            q: 'O Mobile LM Server é do LM Studio?',
            a: 'Não. A ficha do Play mostra a conta de desenvolvedor "Chaterminal", embora o título inclua "LM Studio AI". O LM Studio apresentou o [Locally como seu app para iPhone e iPad](https://lmstudio.ai/blog/locally-lm-link); não encontramos app do LM Studio para Android.',
          },
          {
            q: 'Como um computador se conecta ao celular?',
            a: 'Segundo a ficha, os dois ficam na mesma rede local. Um cliente pode chamar os endpoints compatíveis com OpenAI ou do Ollama com uma chave de API, ou você abre a página de chat em um navegador. A descoberta do servidor também é citada; nada disso foi testado.',
          },
          {
            q: 'Quanto custa o Mobile LM Server?',
            a: 'A instalação é gratuita e tem anúncios. A loja brasileira do Google Play mostra compras no app a R$ 23,99 por item (consultado em 19 de dezembro de 2026). A ficha marca a busca na Wikipedia e no Wikidata como recurso Pro.',
          },
          {
            q: 'Como verificar se ele funciona offline?',
            a: 'Baixe um modelo, ative o modo avião e envie uma pergunta no chat integrado. Se responder, esse chat funciona sem conexão; isso não mostra o que o app envia quando o celular volta a ficar online.',
          },
          {
            q: 'Mobile LM Server ou OlliteRT?',
            a: 'O Mobile LM Server anuncia GGUF e LiteRT-LM, é de código fechado e tem anúncios. O [OlliteRT](/pt/power-local-llm/ollitert-review) é de código aberto sob Apache 2.0, e o [projeto dele no GitHub](https://github.com/NightMean/OlliteRT) informa que só carrega modelos .litertlm, não GGUF.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'O Mobile LM Server é um app Android com atualizações ativas que anuncia, em uma única instalação gratuita, dois mecanismos de inferência, chat, geração de imagens, busca em documentos e uma API no estilo OpenAI. O uso offline e a API não foram testados aqui, e a versão gratuita traz anúncios e uma política de privacidade que lista coleta de dados ligada a anúncios. Ele serve a desenvolvedores e curiosos que aceitam uma versão de código fechado de um desenvolvedor pequeno cujo site retornou um erro. Quem quer um servidor de código aberto deve comparar com o [OlliteRT](/pt/power-local-llm/ollitert-review); para um chat simples, veja o [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Mobile LM Server no Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm) — descrição, versão, data da atualização, nota da versão, rótulos, seção Segurança dos dados e avaliações, consultados em 19 de dezembro de 2026.',
          '[Política de privacidade do Mobile LM Server](https://ledger.chaterminal.com/mobilellm/index.html) — tratamento de dados, informações coletadas e comunicação na LAN; página com vigência de abril de 2026.',
          '[chaterminal.com](https://chaterminal.com/) — o site do desenvolvedor linkado na ficha; retornou um erro de acesso negado em 19 de dezembro de 2026.',
          '[mobile-LM-Server no GitHub](https://github.com/liz535868/mobile-LM-Server) — página README com o nome do app, consultada em 19 de dezembro de 2026.',
          '[LM Studio: LM Link no iPhone e iPad](https://lmstudio.ai/blog/locally-lm-link) — anúncio do app móvel oficial do LM Studio.',
          '[OlliteRT no GitHub](https://github.com/NightMean/OlliteRT) — licença e formato de modelo aceito.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do OlliteRT](/pt/power-local-llm/ollitert-review) — um app Android de código aberto que serve uma API compatível com OpenAI a partir do celular.',
          '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — um cliente de chat gratuito e de código aberto no dispositivo, para iOS e Android.',
          '[Análise do Google AI Edge Gallery](/pt/power-local-llm/google-ai-edge-gallery-review) — o app de IA no dispositivo, de código aberto, do Google.',
          '[Análise do Private Mind](/pt/power-local-llm/private-mind-review) — um app de chat offline gratuito, com licença MIT, para iPhone e Android.',
          '[Melhores apps de LLM local para Android em 2026](/pt/power-local-llm/best-local-llm-apps-android-2026) — o panorama mais amplo para Android.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chaterminal-review-hero-ar.webp',
    title: 'مراجعة Mobile LM Server: تطبيق Android للنماذج المحلية وواجهة API على الهاتف',
    seoTitle: 'مراجعة Mobile LM Server: نماذج محلية وAPI على Android',
    intro:
      'Mobile LM Server (حزمة Google Play هي com.chaterminal.mobilellm وحساب المطوّر «chaterminal») تطبيق Android يشغّل، بحسب صفحته، نماذج GGUF وLiteRT-LM على الهاتف ويتيحها عبر نقاط وصول متوافقة مع OpenAI وOllama. يحتوي التطبيق على إعلانات ومشتريات داخل التطبيق. تستند هذه المراجعة إلى صفحة Google Play وسياسة الخصوصية التي تربطها، كما جرى التحقق منهما في 19 ديسمبر 2026، ولم يتضمن إعدادها أي استخدام فعلي للتطبيق.',
    metaDescription:
      'مراجعة Mobile LM Server: تطبيق Android يقول مطوّره إنه يشغّل نماذج GGUF وLiteRT-LM دون اتصال ويوفّر API متوافقاً مع OpenAI. إعلانات وادعاءات غير مؤكدة',
    twitterDescription:
      'مراجعة Mobile LM Server: تطبيق Android يقول مطوّره إنه يشغّل نماذج GGUF وLiteRT-LM على الهاتف ويوفّر واجهة API متوافقة مع OpenAI. ما تدّعيه صفحة Google Play وسياسة الخصوصية، وما لم يُتحقق منه.',
    audience:
      'مستخدمو ومطوّرو Android الذين يريدون تشغيل النماذج على الهاتف أو استخدامه كنقطة وصول API محلية، ويحتاجون إلى معرفة ما تؤكده الصفحة والسياسة وما لا تؤكده، وما الذي يجمعه التطبيق.',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Mobile LM Server',
    targetKeywords: [
      'مراجعة mobile lm server',
      'chaterminal mobile llm',
      'com.chaterminal.mobilellm',
      'خادم API متوافق مع OpenAI على هاتف android',
      'تشغيل نماذج gguf على android',
      'تطبيق litert-lm وllama.cpp على android',
      'mobile lm server مقابل ollitert',
    ],
    current_models_mentioned: ['Stable Diffusion', 'DeepSeek'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**Mobile LM Server تطبيق Android مغلق المصدر يقول إنه يشغّل نماذج GGUF وLiteRT-LM دون اتصال ويحوّل الهاتف إلى خادم API متوافق مع OpenAI وOllama.** التثبيت مجاني مع إعلانات ومشتريات داخلية، وتسرد سياسة الخصوصية جمع بيانات للإعلانات.',
    quickAnswerTop: {
      ar: {
        question: 'هل يشغّل Mobile LM Server النماذج دون اتصال، وهل هو مجاني؟',
        answer:
          'بحسب صفحته، نعم بالنسبة إلى الاستدلال: تعمل النماذج على الهاتف دون حساب، والتثبيت مجاني. غير أن الصفحة نفسها تصنّف التطبيق بأنه يحتوي على إعلانات ومشتريات داخل التطبيق، ولم يُختبر هنا لا ادعاء العمل دون اتصال ولا واجهة API.',
        bullets: [
          'تثبيت مجاني على [Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm)، لنظام Android 8.0 أو أحدث.',
          'محرّكان تذكرهما الصفحة: llama.cpp لملفات GGUF وLiteRT-LM.',
          'وتذكر الصفحة أيضاً توليد الصور على الجهاز والبحث في المستندات، مع بحث ويب ونماذج سحابية اختيارية.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'ما هو Mobile LM Server؟', anchor: 'what-is-mobile-lm-server' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      { label: 'الميزات التي تؤكدها المصادر', anchor: 'key-features' },
      { label: 'الخصوصية والإعلانات واستخدام الشبكة', anchor: 'privacy' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما لم نتمكن من التحقق منه', anchor: 'who-should-not-use' },
      { label: 'المنافسون والبدائل', anchor: 'vs-alternatives' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الخلاصة', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Mobile LM Server تطبيق Android مغلق المصدر يشغّل، بحسب مطوّره، نماذج مفتوحة الأوزان على الهاتف باستخدام llama.cpp أو LiteRT-LM، ويوفّر نقاط وصول API بأسلوب OpenAI وOllama للأجهزة الأخرى.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّته من Google Play وتحمّل نموذجاً ثم تدردش في التطبيق أو توجّه أداة على الحاسوب إلى الهاتف. التوجيه السحابي الهجين والبحث عبر الإنترنت إضافتان اختياريتان، والإعلانات جزء من النسخة المجانية.',
          },
        ],
        items: [
          'المطوّر: حساب مطوّر باسم «chaterminal» وعنوان في الصين على الصفحة؛ وقد أعاد موقع المطوّر رسالة خطأ عند الفحص.',
          'الانتشار: تُظهر صفحة Google Play الأمريكية أكثر من 1K تنزيل ومتوسط تقييم 3.5 من 54 تقييماً، فالسجل العام ما زال متواضعاً.',
          'النشاط: حُدّث الإصدار 1.1.19 في 14 ديسمبر 2026، فالتطبيق قيد التطوير النشط.',
          'المنصة: Android 8.0 أو أحدث عبر Google Play؛ ولم نعثر على نسخة لـ iPhone أو سطح المكتب أو الويب.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى صفحة Google Play وسياسة الخصوصية التي تربطها، وقد جرى التحقق منهما في 19 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق، ولم تشغّل نموذجاً، ولم تستدعِ واجهة API، ولم تقِس السرعة أو استهلاك البطارية أو حركة الشبكة.',
          },
        ],
      },
      overview: {
        id: 'what-is-mobile-lm-server',
        title: 'ما هو Mobile LM Server؟',
        content: [
          '**Mobile LM Server تطبيق Android يشغّل، بحسب صفحته على Google Play، نماذج لغوية مفتوحة الأوزان على الهاتف، ويمكنه العمل كخادم ذكاء اصطناعي صغير للأجهزة الأخرى.** تذكر الصفحة محرّكين هما LiteRT-LM وllama.cpp (ملفات GGUF)، مع تنزيل النماذج من Hugging Face وModelScope. وتذكر كذلك دردشة دون اتصال، وتوليد صور ببعض نماذج Stable Diffusion، وقاعدة مستندات باسم SiloLibrary، وبحثاً في Wikipedia وWikidata، ونماذج سحابية اختيارية.',
          'عنوان الصفحة على Play هو «Mobile LM Server -LM Studio AI» وحساب المطوّر «Chaterminal». تقارن الصفحة صيغ نماذجها بـ LM Studio، لكن المطوّر المذكور ليس LM Studio. ولا علاقة للتطبيق بأداة الدردشة الطرفية مفتوحة المصدر chaterminal على GitHub، وهو يختلف عن [OlliteRT](/ar/power-local-llm/ollitert-review) الذي يقدّم أيضاً واجهة API من الهاتف.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت Mobile LM Server من Google Play مثل أي تطبيق Android آخر؛ دون تثبيت جانبي أو طرفية.** أعاد رابط موقع المطوّر على الصفحة رسالة رفض وصول في 19 ديسمبر 2026، لذا ترد صفحة سياسة الخصوصية بشكل منفصل أدناه.',
        ],
        columns: ['المنصة', 'مكان الحصول عليه'],
        rows: [
          {
            'المنصة': 'Android',
            'مكان الحصول عليه': '[Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm) (تثبيت مجاني مع إعلانات ومشتريات داخل التطبيق، Android 8.0 أو أحدث)',
          },
          {
            'المنصة': 'الموقع',
            'مكان الحصول عليه': '[chaterminal.com](https://chaterminal.com/) (مرتبط من الصفحة؛ أعاد رسالة رفض وصول في 19 ديسمبر 2026)',
          },
          {
            'المنصة': 'سياسة الخصوصية',
            'مكان الحصول عليه': '[سياسة الخصوصية](https://ledger.chaterminal.com/mobilellm/index.html) (الصفحة سارية من أبريل 2026)',
          },
          {
            'المنصة': 'صفحة GitHub',
            'مكان الحصول عليه': '[liz535868/mobile-LM-Server](https://github.com/liz535868/mobile-LM-Server) (ملف README وصور فقط؛ لا كود مصدري ولا ملف ترخيص؛ ولا تربطها صفحة Play)',
          },
        ],
        note: 'الإصدار الذي جرت مراجعته: 1.1.19، وتعرضه Google Play بآخر تحديث في 14 ديسمبر 2026. وتقول ملاحظة الإصدار إنه أضاف دعم بعض معالجات NPU من Qualcomm وقسماً مستقلاً للبحث عن النماذج.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي تؤكدها المصادر',
        content: [
          '**كل بند أدناه مأخوذ من وصف Google Play أو ملاحظة الإصدار؛ ولم يُختبر أي منها.**',
        ],
        items: [
          '**الاستدلال المحلي.** تعمل النماذج على الهاتف عبر LiteRT-LM أو llama.cpp مع تسريع CPU أو GPU أو NPU. يقصر الوصف استخدام NPU على بعض أجهزة Google Tensor، وتضيف ملاحظة الإصدار بعض معالجات Qualcomm.',
          '**خادم API.** يمكن للأجهزة الأخرى على الشبكة المحلية استخدام نقاط وصول متوافقة مع OpenAI (Chat Completions وCompletions) أو نقاط Ollama، مع البث المتدفق والمصادقة بمفتاح API. وتذكر الصفحة أيضاً صفحة دردشة في المتصفح واكتشاف الخادم.',
          '**الدردشة.** إدخال الصور والصوت والمستندات مع النماذج المتوافقة، ووضع Thinking، ومحادثات متعددة بسجل دون اتصال، ومطالبات نظام مخصصة.',
          '**توليد الصور.** إنشاء صور من النص وتعديل الصور المولّدة ببعض نماذج Stable Diffusion بعد تنزيلها.',
          '**قاعدة المستندات.** يستورد SiloLibrary ملفات PDF وOffice وMarkdown وTXT وEPUB وغيرها، ويقرأ النص داخل الصور عبر OCR، ويوفّر بحثاً بالكلمات ودلالياً.',
          '**خيارات سحابية.** تحويل احتياطي أو توجيه تلقائي إلى DeepSeek أو إلى نقطة وصول خاصة متوافقة مع OpenAI، ويتطلب ذلك إعداد API خاصاً بك واتصالاً بالإنترنت.',
        ],
        note: 'الصفحة والسياسة هما أقوال المطوّر نفسه. والنسخة المثبّتة هي المرجع الأخير.',
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية والإعلانات واستخدام الشبكة',
        content: [
          '**بحسب سياسة الخصوصية، لا تُرفع المطالبات ومخرجات النموذج والمحادثات إلى أي خادم، لكن التطبيق يجمع بيانات استخدام للإعلانات.** وتسرد السياسة (السارية من أبريل 2026) أحداث تشغيل التطبيق وتنزيل النموذج وبدء تشغيله، وسجلات الأعطال، وموقعاً تقريبياً على مستوى المدينة، تُستخدم لعرض الإعلانات وتحسين المحتوى وتحسين الخدمة. ويضيف وصف Play الحالي أن محتوى المحادثات لا يدخل في التحليلات المجهولة أو تقارير الأعطال، وأن ميزات الشبكة لا تُستخدم إلا عند تفعيلها. ولا تذكر سياسة أبريل 2026 النماذج السحابية الاختيارية ولا البحث في الويب.',
          'ويختلف قسم أمان البيانات في Google Play: فهو يقول إنه لا تُجمع بيانات، لكنه يدرج الموقع التقريبي ضمن ما قد يُشارَك لأغراض التحليلات والإعلان أو التسويق. ويذكر أيضاً أن البيانات مشفّرة أثناء النقل وأنه لا يمكن حذفها. وتحمل الصفحة تصنيفي الإعلانات والمشتريات داخل التطبيق، بسعر 3.99 دولاراً للعنصر في المتجر الأمريكي و16.99 ريالاً في المتجر السعودي (جرى التحقق في 19 ديسمبر 2026)، وتصف البحث في Wikipedia وWikidata بأنه من ميزات Pro التي يحصل عليها المستخدم المجاني بتجربة أو بمشاهدة إعلان مكافأة. وكتب أحد المراجعين في سبتمبر 2026 أن استضافة API تطلبت مشاهدة إعلان، ورد المطوّر بأنه لا يستطيع حالياً إزالة الإعلانات كلياً. وفي رد من يونيو 2026 على مراجع آخر، أشار المطوّر إلى ميزة مدفوعة لإزالة الإعلانات. وفي المقابل، كتب مراجع في أكتوبر 2026 أنه لا توجد إعلانات مزعجة. هذه أقوال أصحابها ولم تُختبر هنا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'التطبيق مغلق المصدر، لذا لا يمكن التحقق من أي من هذه الادعاءات في الكود، ولم تدقق PromptQuorum حركة الشبكة ولا الأذونات. وينبغي لمن يتعامل مع مطالبات سرية أن يتحقق من السلوك على جهازه أولاً.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مطوّرو Android الذين يريدون تجربة الهاتف كنقطة وصول API محلية.** تعرض الصفحة نقاط وصول بأسلوب OpenAI وOllama مع محرّكين.',
          '**مستخدمو GGUF الذين يريدون مشغّلاً على الهاتف.** تذكر الصفحة دعم llama.cpp؛ أما هل يُحمَّل ملف النموذج لديك فلم يُختبر.',
          '**من يريد الدردشة وتوليد الصور وطرح الأسئلة على المستندات في تطبيق Android واحد.** تذكر الصفحة الثلاثة؛ أما جودة النتائج فلم تُختبر.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الأداء العملي.** لم تُقَس السرعة واستهلاك البطارية والحرارة وجودة الإجابات؛ ولا يأتي أي شيء في هذه المراجعة من تشغيل التطبيق.',
          '**النماذج.** تذكر الصفحة الصيغ ومصادر التنزيل، دون قائمة نماذج أو أحجام.',
          '**واجهة API.** لم يُختبر أي نقاط الوصول تعمل، ولا مقدار الحماية التي يوفرها مفتاح API، ولا أثر الإعلانات في خادم قيد التشغيل.',
          '**التوجيه السحابي.** لا يوجد وصف مفصل لما يُرسل إلى نقطة الوصول السحابية ومتى.',
          '**متطلبات العتاد.** لا يُذكر متطلب للذاكرة أو التخزين؛ والحد الأدنى المذكور هو Android 8.0.',
          '**الترخيص والكود المصدري.** لم نعثر على كود مصدري. يصف تذييل السياسة و[صفحة على GitHub](https://github.com/liz535868/mobile-LM-Server) المشروع بأنه مفتوح المصدر، لكن تلك الصفحة لا تضم سوى README وصور، لذا يُعامل التطبيق بوصفه مغلق المصدر.',
          '**الأذونات.** لم تُفحص قائمة الأذونات.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الرئيسي'],
        rows: [
          {
            'التطبيق': '[OlliteRT](/ar/power-local-llm/ollitert-review)',
            'المنصات': 'Android',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الرئيسي': 'خادم مفتوح المصدر متوافق مع OpenAI يُستضاف على الهاتف ومبني على LiteRT-LM',
          },
          {
            'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
            'المنصات': 'iOS وAndroid',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'عميل دردشة مفتوح المصدر على الجهاز مع مكتبة نماذج خاصة به',
          },
          {
            'التطبيق': '[Google AI Edge Gallery](/ar/power-local-llm/google-ai-edge-gallery-review)',
            'المنصات': 'iOS وAndroid',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الرئيسي': 'تطبيق مفتوح المصدر على الجهاز من فريق AI Edge في Google',
          },
          {
            'التطبيق': '[Private Mind](/ar/power-local-llm/private-mind-review)',
            'المنصات': 'iOS وAndroid',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'دردشة مفتوحة المصدر دون اتصال مع أسئلة وأجوبة عن المستندات على الجهاز',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيراً؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل «Chaterminal» هو التطبيق أم المطوّر؟',
            a: 'Chaterminal هو اسم حساب المطوّر على Google Play؛ أما التطبيق فعنوانه Mobile LM Server -LM Studio AI ويستخدم اسم الحزمة com.chaterminal.mobilellm.',
          },
          {
            q: 'هل Mobile LM Server مفتوح المصدر؟',
            a: 'لم نعثر على كود مصدري. يصف تذييل سياسة الخصوصية التطبيق بأنه مشروع مفتوح المصدر، وتضم [صفحة GitHub](https://github.com/liz535868/mobile-LM-Server) باسم التطبيق ملف README وصوراً دون كود أو ملف ترخيص. وتعامله هذه المراجعة بوصفه مغلق المصدر.',
          },
          {
            q: 'هل يعمل على iPhone أو سطح المكتب؟',
            a: 'لم نعثر على نسخة كهذه؛ الصفحة مخصصة لنظام Android فقط.',
          },
          {
            q: 'هل Mobile LM Server من إنتاج LM Studio؟',
            a: 'لا. تعرض صفحة Play حساب المطوّر «Chaterminal» مع أن العنوان يتضمن «LM Studio AI». وقد أعلنت LM Studio عن [Locally تطبيقاً لها على iPhone وiPad](https://lmstudio.ai/blog/locally-lm-link)؛ ولم نعثر على تطبيق LM Studio لنظام Android.',
          },
          {
            q: 'كيف يتصل الحاسوب بالهاتف؟',
            a: 'بحسب الصفحة، يكون الجهازان على الشبكة المحلية نفسها. يستطيع العميل استدعاء نقاط الوصول المتوافقة مع OpenAI أو نقاط Ollama بمفتاح API، أو تفتح صفحة الدردشة في المتصفح. ويُذكر أيضاً اكتشاف الخادم؛ ولم يُختبر شيء من ذلك.',
          },
          {
            q: 'كم يكلّف Mobile LM Server؟',
            a: 'التثبيت مجاني ويحتوي على إعلانات. ويعرض متجر Google Play الأمريكي مشتريات داخل التطبيق بسعر 3.99 دولاراً للعنصر (جرى التحقق في 19 ديسمبر 2026). وتصنّف الصفحة البحث في Wikipedia وWikidata ضمن ميزات Pro.',
          },
          {
            q: 'كيف تتحقق من عمله دون اتصال؟',
            a: 'نزّل نموذجاً، ثم فعّل وضع الطيران وأرسل سؤالاً في الدردشة المدمجة. إن جاءت إجابة فهذه الدردشة تعمل دون اتصال؛ لكن ذلك لا يبيّن ما يرسله التطبيق عند عودة الاتصال.',
          },
          {
            q: 'Mobile LM Server أم OlliteRT؟',
            a: 'يعلن Mobile LM Server دعم GGUF وLiteRT-LM، وهو مغلق المصدر ويعرض إعلانات. أما [OlliteRT](/ar/power-local-llm/ollitert-review) فمفتوح المصدر بترخيص Apache 2.0، ويقول [مشروعه على GitHub](https://github.com/NightMean/OlliteRT) إنه يحمّل نماذج .litertlm فقط وليس GGUF.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'Mobile LM Server تطبيق Android يُحدَّث بنشاط، وتذكر صفحته أنه يجمع في تثبيت مجاني واحد محرّكَي استدلال ودردشة وتوليد صور وبحثاً في المستندات وواجهة API بأسلوب OpenAI. لم يُختبر هنا العمل دون اتصال ولا واجهة API، وتحمل النسخة المجانية إعلانات وسياسة خصوصية تسرد جمع بيانات متعلقاً بالإعلانات. يناسب المطوّرين وهواة التجربة الذين يقبلون نسخة مغلقة المصدر من مطوّر صغير أعاد موقعه رسالة خطأ. ومن يريد خادماً مفتوح المصدر فليقارن [OlliteRT](/ar/power-local-llm/ollitert-review)؛ وللدردشة البسيطة انظر [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review).',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Mobile LM Server على Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm) — الوصف والإصدار وتاريخ التحديث وملاحظة الإصدار والتصنيفات وقسم Data safety والمراجعات، جرى التحقق منها في 19 ديسمبر 2026.',
          '[سياسة خصوصية Mobile LM Server](https://ledger.chaterminal.com/mobilellm/index.html) — معالجة البيانات والمعلومات المجمّعة والاتصال عبر LAN؛ الصفحة سارية من أبريل 2026.',
          '[chaterminal.com](https://chaterminal.com/) — موقع المطوّر المرتبط من الصفحة؛ أعاد رسالة رفض وصول في 19 ديسمبر 2026.',
          '[mobile-LM-Server على GitHub](https://github.com/liz535868/mobile-LM-Server) — صفحة README باسم التطبيق، جرى التحقق منها في 19 ديسمبر 2026.',
          '[LM Studio: ‏LM Link على iPhone وiPad](https://lmstudio.ai/blog/locally-lm-link) — إعلان تطبيق LM Studio الرسمي للهاتف.',
          '[OlliteRT على GitHub](https://github.com/NightMean/OlliteRT) — الترخيص وصيغة النماذج المدعومة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة OlliteRT](/ar/power-local-llm/ollitert-review) — تطبيق Android مفتوح المصدر يقدّم واجهة API متوافقة مع OpenAI من الهاتف.',
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — عميل دردشة مجاني مفتوح المصدر على الجهاز لنظامي iOS وAndroid.',
          '[مراجعة Google AI Edge Gallery](/ar/power-local-llm/google-ai-edge-gallery-review) — تطبيق الذكاء الاصطناعي المفتوح المصدر على الجهاز من Google.',
          '[مراجعة Private Mind](/ar/power-local-llm/private-mind-review) — تطبيق دردشة مجاني دون اتصال بترخيص MIT لـ iPhone وAndroid.',
          '[أفضل تطبيقات النماذج اللغوية المحلية لنظام Android في 2026](/ar/power-local-llm/best-local-llm-apps-android-2026) — الملخص الأوسع لتطبيقات Android.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chaterminal-review-hero-zh.webp',
    title: 'Mobile LM Server 评测：支持本地模型与手机端 API 的 Android 应用',
    seoTitle: 'Mobile LM Server 评测：安卓本地模型与 API',
    intro:
      'Mobile LM Server（Google Play 包名 com.chaterminal.mobilellm，开发者账号为“chaterminal”）是一款 Android 应用，根据其页面介绍，它在手机上运行 GGUF 和 LiteRT-LM 模型，并通过兼容 OpenAI 和兼容 Ollama 的端点对外提供服务。应用含有广告和应用内购买。本评测基于 Google Play 页面及其所链接的隐私政策，核实日期为 2026 年 12 月 19 日，未经实际使用。',
    metaDescription:
      'Mobile LM Server 评测：Android 应用，称可离线运行 GGUF 和 LiteRT-LM 模型并提供兼容 OpenAI 的 API。含广告与内购，部分说法未经核实。',
    twitterDescription:
      'Mobile LM Server 评测：一款称可在手机上运行 GGUF 和 LiteRT-LM 模型并提供兼容 OpenAI 的 API 的 Android 应用。Google Play 页面和隐私政策的说法，以及未经核实的部分。',
    audience:
      '希望在手机上运行模型或把手机用作本地 API 端点的 Android 用户和开发者，并且需要了解页面和政策确认了什么、没有确认什么，以及该应用会收集哪些数据。',
    readTime: '阅读约8分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mobile LM Server 评测',
    targetKeywords: [
      'mobile lm server 评测',
      'chaterminal mobile llm',
      'com.chaterminal.mobilellm',
      '安卓 手机 兼容 openai 的 api 服务器',
      '在安卓上运行 gguf 模型',
      'litert-lm llama.cpp 安卓应用',
      'mobile lm server 与 ollitert 对比',
    ],
    current_models_mentioned: ['Stable Diffusion', 'DeepSeek'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**Mobile LM Server 是一款闭源的 Android 应用，称其可离线运行 GGUF 和 LiteRT-LM 模型，并把手机变成兼容 OpenAI 和兼容 Ollama 的 API 服务器。** 安装免费，但含有广告和应用内购买，其隐私政策列出了与广告相关的数据收集。',
    quickAnswerTop: {
      zh: {
        question: 'Mobile LM Server 能离线运行模型吗？它是免费的吗？',
        answer:
          '根据其页面，推理确实如此：模型在手机上运行，无需账号，安装免费。同一页面也标明该应用含有广告和应用内购买，而离线说法和 API 在此均未经测试。',
        bullets: [
          '可在 [Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm) 免费安装，需要 Android 8.0 或更高版本。',
          '页面列出两种引擎：用于 GGUF 文件的 llama.cpp 和 LiteRT-LM。',
          '页面还列出了设备端图像生成、文档搜索，以及可选的网页搜索和云端模型。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '快速解答', anchor: 'quick-answer' },
      { label: 'Mobile LM Server 是什么？', anchor: 'what-is-mobile-lm-server' },
      { label: '获取方式', anchor: 'get-it' },
      { label: '来源已确认的功能', anchor: 'key-features' },
      { label: '隐私、广告与网络使用', anchor: 'privacy' },
      { label: '适合哪些人使用', anchor: 'who-should-use' },
      { label: '我们无法核实的内容', anchor: 'who-should-not-use' },
      { label: '竞品与替代方案', anchor: 'vs-alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '来源', anchor: 'sources' },
      { label: '延伸阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Mobile LM Server 是一款闭源的 Android 应用，据其开发者称，它用 llama.cpp 或 LiteRT-LM 在手机上运行开源权重模型，并向其他设备提供 OpenAI 风格和 Ollama 风格的 API 端点。',
          },
          {
            type: 'plain-terms',
            text: '你从 Google Play 安装后加载模型，既可以在应用内聊天，也可以让桌面工具连接到这台手机。混合云端路由和在线搜索是可选的附加功能，免费版含有广告。',
          },
        ],
        items: [
          '开发者：开发者账号名为“chaterminal”，页面上的地址位于中国；检查时开发者网站返回了错误。',
          '影响范围：Google Play 美国页面显示下载量 1K+，54 个评分的平均分为 3.5，公开的口碑记录仍然有限。',
          '活跃度：版本 1.1.19 于 2026 年 12 月 14 日更新，应用仍在积极开发。',
          '平台：通过 Google Play 提供，需要 Android 8.0 或更高版本；未发现 iPhone、桌面或网页版本。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测基于 Google Play 页面及其所链接的隐私政策，核实日期为 2026 年 12 月 19 日。PromptQuorum 没有安装该应用、运行模型、调用 API，也没有测量速度、耗电或网络流量。',
          },
        ],
      },
      overview: {
        id: 'what-is-mobile-lm-server',
        title: 'Mobile LM Server 是什么？',
        content: [
          '**Mobile LM Server 是一款 Android 应用，根据其 Google Play 页面，它在手机上运行开源权重语言模型，并可充当供其他设备使用的小型 AI 服务器。** 页面列出 LiteRT-LM 和 llama.cpp（GGUF 文件）两种引擎，模型可从 Hugging Face 和 ModelScope 下载。此外还列出离线聊天、使用部分 Stable Diffusion 模型的图像生成、名为 SiloLibrary 的文档知识库、Wikipedia 和 Wikidata 搜索，以及可选的云端模型。',
          'Google Play 上的标题是“Mobile LM Server -LM Studio AI”，开发者账号为“Chaterminal”。页面将其模型格式与 LM Studio 相比，但所列开发者并不是 LM Studio。它与 GitHub 上的开源终端聊天工具 chaterminal 也无关，并且不同于同样在手机上提供 API 的 [OlliteRT](/zh/power-local-llm/ollitert-review)。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Mobile LM Server 与其他 Android 应用一样从 Google Play 安装，无需旁加载或终端。** 页面上的开发者网站链接在 2026 年 12 月 19 日返回了拒绝访问错误，因此隐私政策页面在下方单独给出链接。',
        ],
        columns: ['平台', '获取方式'],
        rows: [
          {
            '平台': 'Android',
            '获取方式': '[Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm)（免费安装，含广告和应用内购买，需要 Android 8.0 或更高版本）',
          },
          {
            '平台': '网站',
            '获取方式': '[chaterminal.com](https://chaterminal.com/)（页面所链接；2026 年 12 月 19 日返回拒绝访问错误）',
          },
          {
            '平台': '隐私政策',
            '获取方式': '[隐私政策](https://ledger.chaterminal.com/mobilellm/index.html)（页面生效日期为 2026 年 4 月）',
          },
          {
            '平台': 'GitHub 页面',
            '获取方式': '[liz535868/mobile-LM-Server](https://github.com/liz535868/mobile-LM-Server)（仅有 README 和图片；没有源代码和许可证文件；Play 页面未链接）',
          },
        ],
        note: '所评测版本：1.1.19，Google Play 显示其更新于 2026 年 12 月 14 日。更新说明称新增了对部分高通处理器 NPU 的支持，以及单独的模型搜索栏目。',
      },
      features: {
        id: 'key-features',
        title: '来源已确认的功能',
        content: [
          '**以下每一项均来自 Google Play 描述或其更新说明，均未经测试。**',
        ],
        items: [
          '**本地推理。** 模型通过 LiteRT-LM 或 llama.cpp 在手机上运行，可选 CPU、GPU 或 NPU 加速。描述称 NPU 仅限部分 Google Tensor 设备，更新说明又加入了部分高通处理器。',
          '**API 服务器。** 局域网内的其他设备可使用兼容 OpenAI 的 Chat Completions 和 Completions 端点或 Ollama 端点，支持流式输出和 API 密钥验证。页面还提到浏览器聊天页面和服务器发现功能。',
          '**聊天。** 兼容模型支持图片、语音和文档输入，并有 Thinking 模式、带离线历史的多会话和自定义系统提示词。',
          '**图像生成。** 下载模型后，可用部分 Stable Diffusion 模型根据文字生成图片，并编辑生成的图片。',
          '**文档知识库。** SiloLibrary 可导入 PDF、Office、Markdown、TXT、EPUB 等文件，用 OCR 读取图片中的文字，并提供关键词和语义搜索。',
          '**云端选项。** 可回退或自动路由到 DeepSeek 或自定义的兼容 OpenAI 端点，需要自行配置 API 并联网。',
        ],
        note: '页面和政策都是开发者自己的说法。最终以已安装的版本为准。',
      },
      privacy: {
        id: 'privacy',
        title: '隐私、广告与网络使用',
        content: [
          '**根据隐私政策，提示词、模型输出和对话绝不会上传到任何服务器，但该应用确实会为广告收集使用数据。** 政策（2026 年 4 月生效）列出了应用启动、模型下载和模型启动事件、崩溃日志以及城市级的大致位置，用于广告投放、内容优化和服务改进。当前的 Play 描述还称，匿名分析和崩溃报告中不含聊天内容，网络功能只在你启用时使用。2026 年 4 月的政策页面没有提及可选的云端模型和网页搜索。',
          'Google Play 的数据安全部分说法不同：它写明“未收集数据”，却又把大致位置列为可能出于分析以及广告或营销目的而共享的数据；同时注明数据在传输中加密、无法删除。页面带有“含广告”和“应用内购买”标签，美国商店价格为每件 US$3.99（核实于 2026 年 12 月 19 日），并称 Wikipedia 和 Wikidata 搜索是 Pro 功能，免费用户可通过试用或观看激励广告使用。一位用户在 2026 年 9 月写道，托管 API 需要先看广告，开发者回复称目前无法完全移除广告。开发者在 2026 年 6 月回复另一位用户时提到付费去广告功能。相反，2026 年 10 月的一条评论称没有烦人的广告。这些都是当事方的说法，本文未做测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: '该应用为闭源，因此这些说法均无法通过代码核查，PromptQuorum 也未审计网络流量或权限。处理机密提示词的人应先在自己的设备上核实其行为。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人使用',
        items: [
          '**想尝试把手机用作本地 API 端点的 Android 开发者。** 页面提供 OpenAI 风格和 Ollama 风格的端点，并配有两种引擎。',
          '**想在手机端运行 GGUF 的用户。** 页面提到支持 llama.cpp；你的模型文件能否加载则未经测试。',
          '**希望在一个 Android 应用里聊天、生成图片并向文档提问的用户。** 页面列出了这三项功能，输出质量未经测试。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**实际使用表现。** 速度、耗电、发热和回答质量均未测量；本评测中没有任何内容来自实际运行该应用。',
          '**模型。** 页面给出了格式和下载来源，但没有模型清单和大小。',
          '**API。** 哪些端点可用、API 密钥能提供多大保护、广告如何影响运行中的服务器，均未测试。',
          '**云端路由。** 哪些内容在何时发送到云端端点，没有详细说明。',
          '**硬件需求。** 未说明内存或存储要求；注明的最低版本是 Android 8.0。',
          '**许可证与源代码。** 未找到源代码。政策页脚和一个 [GitHub 页面](https://github.com/liz535868/mobile-LM-Server)称其为开源项目，但该页面只有 README 和图片，因此本应用按闭源处理。',
          '**权限。** 未检查权限列表。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
          {
            '应用': '[OlliteRT](/zh/power-local-llm/ollitert-review)',
            '平台': 'Android',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': '基于 LiteRT-LM 的开源手机端兼容 OpenAI 服务器',
          },
          {
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '平台': 'iOS、Android',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '开源的设备端聊天客户端，自带模型库',
          },
          {
            '应用': '[Google AI Edge Gallery](/zh/power-local-llm/google-ai-edge-gallery-review)',
            '平台': 'iOS、Android',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': '来自 Google AI Edge 团队的开源设备端应用',
          },
          {
            '应用': '[Private Mind](/zh/power-local-llm/private-mind-review)',
            '平台': 'iOS、Android',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '开源离线聊天，支持设备端文档问答',
          },
        ],
        note: '竞品信息变化频繁；请在各应用自己的页面上确认其当前价格、许可证和平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '“Chaterminal”是应用还是开发者？',
            a: 'Chaterminal 是 Google Play 上的开发者账号名；该应用名为 Mobile LM Server -LM Studio AI，包名为 com.chaterminal.mobilellm。',
          },
          {
            q: 'Mobile LM Server 是开源的吗？',
            a: '未找到源代码。隐私政策页脚称其为开源项目，以应用名命名的 [GitHub 页面](https://github.com/liz535868/mobile-LM-Server)只有 README 和图片，没有代码和许可证文件。本评测将其视为闭源。',
          },
          {
            q: '它能在 iPhone 或桌面上使用吗？',
            a: '未发现这样的版本；该页面仅限 Android。',
          },
          {
            q: 'Mobile LM Server 是 LM Studio 出品的吗？',
            a: '不是。标题中虽有“LM Studio AI”，但 Play 页面的开发者账号是“Chaterminal”。LM Studio 发布的移动应用是[面向 iPhone 和 iPad 的 Locally](https://lmstudio.ai/blog/locally-lm-link)；我们没有找到 Android 版 LM Studio 应用。',
          },
          {
            q: '电脑如何连接到手机？',
            a: '根据页面说明，两台设备处于同一局域网。客户端可使用 API 密钥调用兼容 OpenAI 的端点或 Ollama 端点，也可以在浏览器中打开聊天页面。页面还提到服务器发现功能；以上均未测试。',
          },
          {
            q: 'Mobile LM Server 要花多少钱？',
            a: '安装免费，含广告。Google Play 美国商店显示应用内购买为每件 US$3.99（核实于 2026 年 12 月 19 日）。页面将 Wikipedia 和 Wikidata 搜索列为 Pro 功能。',
          },
          {
            q: '怎样检查它能否离线使用？',
            a: '先下载一个模型，把手机切到飞行模式，再在内置聊天中提问。能得到回答说明这项聊天无需联网；但这无法说明手机重新联网后应用会发送什么。',
          },
          {
            q: '选 Mobile LM Server 还是 OlliteRT？',
            a: 'Mobile LM Server 标明支持 GGUF 和 LiteRT-LM，闭源且含广告。[OlliteRT](/zh/power-local-llm/ollitert-review) 以 Apache 2.0 开源，其 [GitHub 项目](https://github.com/NightMean/OlliteRT)说明只能加载 .litertlm 模型，不支持 GGUF。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'Mobile LM Server 是一款持续更新的 Android 应用，页面称在一次免费安装中提供两种推理引擎、聊天、图像生成、文档搜索和 OpenAI 风格的 API。离线说法和 API 本文均未测试，免费版含广告，其隐私政策还列出了与广告相关的数据收集。它适合能接受一家小型开发者（其网站返回错误）的闭源版本的开发者和尝鲜用户。想要开源服务器，请比较 [OlliteRT](/zh/power-local-llm/ollitert-review)；只需普通聊天，请看 [PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Google Play 上的 Mobile LM Server](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm) — 描述、版本、更新日期、更新说明、标签、数据安全部分和用户评价，核实于 2026 年 12 月 19 日。',
          '[Mobile LM Server 隐私政策](https://ledger.chaterminal.com/mobilellm/index.html) — 数据处理、所收集的信息和 LAN 通信；页面生效日期为 2026 年 4 月。',
          '[chaterminal.com](https://chaterminal.com/) — 页面所链接的开发者网站；2026 年 12 月 19 日返回拒绝访问错误。',
          '[GitHub 上的 mobile-LM-Server](https://github.com/liz535868/mobile-LM-Server) — 以应用名命名的 README 页面，核实于 2026 年 12 月 19 日。',
          '[LM Studio：iPhone 和 iPad 上的 LM Link](https://lmstudio.ai/blog/locally-lm-link) — LM Studio 官方移动应用的发布公告。',
          '[GitHub 上的 OlliteRT](https://github.com/NightMean/OlliteRT) — 许可证和支持的模型格式。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[OlliteRT 评测](/zh/power-local-llm/ollitert-review) — 一款在手机上提供兼容 OpenAI 的 API 的开源 Android 应用。',
          '[PocketPal AI 评测](/zh/power-local-llm/pocketpal-ai-review) — 一款适用于 iOS 和 Android 的免费、开源设备端聊天客户端。',
          '[Google AI Edge Gallery 评测](/zh/power-local-llm/google-ai-edge-gallery-review) — Google 的开源设备端 AI 应用。',
          '[Private Mind 评测](/zh/power-local-llm/private-mind-review) — 一款适用于 iPhone 和 Android 的免费、MIT 许可的离线聊天应用。',
          '[2026 年最佳 Android 本地 LLM 应用](/zh/power-local-llm/best-local-llm-apps-android-2026) — 更全面的 Android 应用汇总。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/chaterminal-review-hero-ko.webp',
    title: 'Mobile LM Server 리뷰: 로컬 모델과 휴대폰 호스팅 API를 제공하는 Android 앱',
    seoTitle: 'Mobile LM Server 리뷰: Android 로컬 AI·API',
    intro:
      'Mobile LM Server(Google Play 패키지 com.chaterminal.mobilellm, 개발자 계정 "chaterminal")는 게재 정보에 따르면 GGUF와 LiteRT-LM 모델을 휴대폰에서 실행하고 OpenAI 호환 및 Ollama 호환 엔드포인트로 제공하는 Android 앱입니다. 광고와 인앱 구매가 포함되어 있습니다. 이 리뷰는 2026년 12월 19일에 확인한 Google Play 게재 정보와 그곳에 링크된 개인정보 처리방침을 근거로 하며, 직접 사용한 내용은 없습니다.',
    metaDescription:
      'Mobile LM Server 리뷰: GGUF와 LiteRT-LM 모델을 오프라인으로 실행하고 OpenAI 호환 API를 제공한다는 Android 앱. 광고, 인앱 구매, 확인되지 않은 주장.',
    twitterDescription:
      'Mobile LM Server 리뷰: GGUF와 LiteRT-LM 모델을 휴대폰에서 실행하고 OpenAI 호환 API를 제공한다는 Android 앱. Google Play 게재 정보와 개인정보 처리방침의 주장, 그리고 확인되지 않은 사항을 다룹니다.',
    audience:
      '휴대폰에서 모델을 실행하거나 휴대폰을 로컬 API 엔드포인트로 쓰고 싶은 Android 이용자와 개발자로, 게재 정보와 처리방침이 무엇을 확인해 주고 무엇을 확인해 주지 않는지, 앱이 무엇을 수집하는지 알아야 하는 분들.',
    readTime: '8분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mobile LM Server 리뷰',
    targetKeywords: [
      'mobile lm server 리뷰',
      'chaterminal mobile llm',
      'com.chaterminal.mobilellm',
      '안드로이드 openai 호환 api 서버 휴대폰',
      '안드로이드에서 gguf 모델 실행',
      'litert-lm llama.cpp 안드로이드 앱',
      'mobile lm server ollitert 비교',
    ],
    current_models_mentioned: ['Stable Diffusion', 'DeepSeek'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**Mobile LM Server는 GGUF와 LiteRT-LM 모델을 오프라인으로 실행하고 휴대폰을 OpenAI 호환 및 Ollama 호환 API 서버로 바꿔 준다고 밝히는 비공개 소스 Android 앱입니다.** 설치는 무료이지만 광고와 인앱 구매가 포함되어 있으며, 개인정보 처리방침에는 광고 관련 데이터 수집이 나열되어 있습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Mobile LM Server는 모델을 오프라인으로 실행하며 무료입니까?',
        answer:
          '게재 정보에 따르면 추론에 관해서는 그렇습니다. 모델은 계정 없이 휴대폰에서 실행되고 설치는 무료입니다. 같은 게재 정보에는 광고 포함과 인앱 구매 표시가 있으며, 오프라인 주장과 API 모두 여기서는 테스트하지 않았습니다.',
        bullets: [
          '[Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm)에서 무료 설치, Android 8.0 이상.',
          '게재 정보에 명시된 두 엔진: GGUF 파일용 llama.cpp와 LiteRT-LM.',
          '게재 정보에는 기기 내 이미지 생성, 문서 검색, 선택형 웹 검색과 클라우드 모델도 나와 있습니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'Mobile LM Server란 무엇인가?', anchor: 'what-is-mobile-lm-server' },
      { label: '어디서 받나요?', anchor: 'get-it' },
      { label: '출처로 확인되는 기능', anchor: 'key-features' },
      { label: '개인정보, 광고, 네트워크 사용', anchor: 'privacy' },
      { label: '이런 분께 적합합니다', anchor: 'who-should-use' },
      { label: '확인하지 못한 사항', anchor: 'who-should-not-use' },
      { label: '경쟁 앱과 대안', anchor: 'vs-alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '결론', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 읽을거리', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Mobile LM Server는 개발자에 따르면 오픈 웨이트 모델을 llama.cpp 또는 LiteRT-LM으로 휴대폰에서 실행하고 다른 기기에 OpenAI 방식 및 Ollama 방식 API 엔드포인트를 제공하는 비공개 소스 Android 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: 'Google Play에서 설치하고 모델을 불러온 뒤 앱에서 채팅하거나 데스크톱 도구가 휴대폰을 가리키게 설정합니다. 하이브리드 클라우드 라우팅과 온라인 검색은 선택 기능이며, 무료 버전에는 광고가 포함됩니다.',
          },
        ],
        items: [
          '개발자: 게재 정보에 중국 주소가 적힌 "chaterminal"이라는 개발자 계정이며, 확인 시점에 개발자 웹사이트는 오류를 반환했습니다.',
          '도달 범위: 미국 Google Play 페이지에는 다운로드 1K+, 54개 평점의 평균 3.5가 표시되어 있어 공개된 이력이 많지 않습니다.',
          '활동: 버전 1.1.19가 2026년 12월 14일에 업데이트되어 앱이 활발히 개발되고 있습니다.',
          '플랫폼: Google Play를 통한 Android 8.0 이상이며, iPhone, 데스크톱, 웹 빌드는 찾지 못했습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 2026년 12월 19일에 확인한 Google Play 게재 정보와 그곳에 링크된 개인정보 처리방침을 근거로 합니다. PromptQuorum은 앱을 설치하거나, 모델을 실행하거나, API를 호출하거나, 속도, 배터리 사용량, 네트워크 트래픽을 측정하지 않았습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-mobile-lm-server',
        title: 'Mobile LM Server란 무엇인가?',
        content: [
          '**Mobile LM Server는 Google Play 게재 정보에 따르면 오픈 웨이트 언어 모델을 휴대폰에서 실행하고 다른 기기를 위한 작은 AI 서버 역할도 할 수 있는 Android 앱입니다.** 게재 정보는 LiteRT-LM과 llama.cpp(GGUF 파일) 두 엔진을 명시하며, 모델은 Hugging Face와 ModelScope에서 내려받습니다. 오프라인 채팅, 일부 Stable Diffusion 모델을 사용한 이미지 생성, SiloLibrary라는 문서 지식 베이스, Wikipedia·Wikidata 검색, 선택형 클라우드 모델도 나와 있습니다.',
          'Play 제목은 "Mobile LM Server -LM Studio AI"이고 개발자 계정은 "Chaterminal"입니다. 게재 정보는 모델 형식을 LM Studio와 견주지만, 표시된 개발자는 LM Studio가 아닙니다. GitHub의 오픈소스 터미널 채팅 도구 chaterminal과도 관련이 없으며, 마찬가지로 휴대폰에서 API를 제공하는 [OlliteRT](/ko/power-local-llm/ollitert-review)와는 다른 앱입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '어디서 받나요?',
        content: [
          '**Mobile LM Server는 다른 Android 앱처럼 Google Play에서 설치하며, 사이드로드나 터미널이 필요 없습니다.** 게재 정보에 있는 개발자 웹사이트 링크는 2026년 12월 19일에 접근 거부 오류를 반환했으므로, 개인정보 처리방침 페이지는 아래에 따로 링크합니다.',
        ],
        columns: ['플랫폼', '받는 곳'],
        rows: [
          {
            '플랫폼': 'Android',
            '받는 곳': '[Google Play](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm) (광고와 인앱 구매가 있는 무료 설치, Android 8.0 이상)',
          },
          {
            '플랫폼': '웹사이트',
            '받는 곳': '[chaterminal.com](https://chaterminal.com/) (게재 정보에서 링크됨, 2026년 12월 19일에 접근 거부 오류 반환)',
          },
          {
            '플랫폼': '개인정보 처리방침',
            '받는 곳': '[개인정보 처리방침](https://ledger.chaterminal.com/mobilellm/index.html) (페이지 시행일 2026년 4월)',
          },
          {
            '플랫폼': 'GitHub 페이지',
            '받는 곳': '[liz535868/mobile-LM-Server](https://github.com/liz535868/mobile-LM-Server) (README와 이미지만 있으며 소스 코드와 라이선스 파일이 없고, Play 게재 정보에서 링크되지 않음)',
          },
        ],
        note: '확인한 버전은 1.1.19이며 Google Play에는 2026년 12월 14일에 업데이트된 것으로 표시됩니다. 릴리스 노트에는 일부 Qualcomm NPU 지원과 별도의 모델 검색 영역이 추가되었다고 나와 있습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인되는 기능',
        content: [
          '**아래 항목은 모두 Google Play 설명 또는 릴리스 노트에서 가져온 것이며, 어느 것도 테스트하지 않았습니다.**',
        ],
        items: [
          '**로컬 추론.** 모델은 LiteRT-LM 또는 llama.cpp로 휴대폰에서 실행되며 CPU, GPU, NPU 가속을 고를 수 있습니다. 설명문은 NPU를 일부 Google Tensor 기기로 한정하고, 릴리스 노트는 일부 Qualcomm 프로세서를 추가했습니다.',
          '**API 서버.** 로컬 네트워크의 다른 기기가 OpenAI 호환 Chat Completions·Completions 엔드포인트나 Ollama 엔드포인트를 사용할 수 있으며, 스트리밍과 API 키 인증을 지원합니다. 브라우저 채팅 페이지와 서버 검색 기능도 나와 있습니다.',
          '**채팅.** 호환 모델에서 이미지, 음성, 문서 입력이 가능하며, Thinking 모드, 오프라인 기록이 있는 여러 채팅, 사용자 지정 시스템 프롬프트를 제공합니다.',
          '**이미지 생성.** 모델을 내려받은 뒤 일부 Stable Diffusion 모델로 텍스트에서 이미지를 만들고 생성한 이미지를 편집합니다.',
          '**문서 지식 베이스.** SiloLibrary는 PDF, Office, Markdown, TXT, EPUB 등을 가져오고, OCR로 이미지 속 글자를 읽으며, 키워드 검색과 의미 검색을 제공합니다.',
          '**클라우드 선택 기능.** DeepSeek나 직접 지정한 OpenAI 호환 엔드포인트로 대체하거나 자동 라우팅하며, 본인의 API 설정과 인터넷 연결이 필요합니다.',
        ],
        note: '게재 정보와 처리방침은 개발자 자신의 진술입니다. 최종 기준은 설치된 빌드입니다.',
      },
      privacy: {
        id: 'privacy',
        title: '개인정보, 광고, 네트워크 사용',
        content: [
          '**개인정보 처리방침에 따르면 프롬프트, 모델 출력, 대화는 어떤 서버에도 업로드되지 않지만, 앱은 광고를 위한 사용 데이터를 수집합니다.** 처리방침(시행일 2026년 4월)은 앱 실행, 모델 다운로드, 모델 시작 이벤트, 충돌 로그, 도시 단위의 대략적인 위치를 나열하며, 이는 광고 게재, 콘텐츠 최적화, 서비스 개선에 사용됩니다. 현재 Play 설명문은 익명 분석이나 충돌 보고에 채팅 내용이 들어가지 않으며 네트워크 기능은 켰을 때만 사용한다고도 밝힙니다. 2026년 4월 처리방침 페이지에는 선택형 클라우드 모델과 웹 검색에 대한 언급이 없습니다.',
          'Google Play 데이터 보안 항목은 다르게 표시됩니다. "수집된 데이터 없음"이라고 하면서도 분석과 광고 또는 마케팅 목적으로 공유될 수 있는 데이터로 대략적인 위치를 나열합니다. 데이터는 전송 중 암호화되며 삭제할 수 없다고도 명시합니다. 게재 정보에는 광고 포함과 인앱 구매 표시가 있고, 한국 스토어 가격은 항목당 ₩5,900입니다(2026년 12월 19일 확인). Wikipedia·Wikidata 검색은 Pro 기능이며 무료 사용자는 체험이나 보상형 광고로 이용한다고 나와 있습니다. 한 리뷰어는 2026년 9월에 API를 호스팅하려면 광고를 봐야 했다고 적었고, 개발자는 당장은 광고를 완전히 없앨 수 없다고 답했습니다. 2026년 6월 다른 리뷰어에게 보낸 답글에서는 유료 광고 제거 기능을 언급합니다. 반면 2026년 10월의 한 리뷰는 거슬리는 광고가 없었다고 적었습니다. 모두 당사자의 진술이며 여기서는 테스트하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 앱은 비공개 소스이므로 위 주장은 어느 것도 코드에서 확인할 수 없으며, PromptQuorum은 네트워크 트래픽이나 권한을 감사하지 않았습니다. 기밀 프롬프트를 다루는 분은 먼저 본인 기기에서 동작을 직접 확인해야 합니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**휴대폰을 로컬 API 엔드포인트로 시험해 보려는 Android 개발자.** 게재 정보는 두 엔진과 함께 OpenAI 방식 및 Ollama 방식 엔드포인트를 제공한다고 밝힙니다.',
          '**휴대폰에서 돌릴 실행기를 찾는 GGUF 사용자.** 게재 정보에 llama.cpp 지원이 명시되어 있으며, 내 모델 파일이 불러와지는지는 테스트하지 않았습니다.',
          '**채팅, 이미지 생성, 문서 질의응답을 Android 앱 하나에서 쓰고 싶은 분.** 게재 정보에 세 가지가 모두 나와 있으며, 결과 품질은 테스트하지 않았습니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**실제 사용 성능.** 속도, 배터리 사용량, 발열, 답변 품질은 측정하지 않았으며, 이 리뷰의 어떤 내용도 앱을 실행해서 얻은 것이 아닙니다.',
          '**모델.** 게재 정보에는 형식과 다운로드 출처는 있지만 모델 목록과 크기는 없습니다.',
          '**API.** 어떤 엔드포인트가 동작하는지, API 키가 얼마나 보호해 주는지, 광고가 실행 중인 서버에 어떤 영향을 주는지는 테스트하지 않았습니다.',
          '**클라우드 라우팅.** 클라우드 엔드포인트로 무엇이 언제 전송되는지는 자세히 설명되어 있지 않습니다.',
          '**하드웨어 요구 사항.** RAM이나 저장 공간 요구 사항은 없으며, 명시된 최소 조건은 Android 8.0입니다.',
          '**라이선스와 소스 코드.** 소스 코드를 찾지 못했습니다. 처리방침 하단과 [GitHub 페이지](https://github.com/liz535868/mobile-LM-Server)는 오픈소스라고 하지만 그 페이지에는 README와 이미지만 있으므로 비공개 소스로 취급합니다.',
          '**권한.** 권한 목록은 살펴보지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 앱과 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '핵심 차이'],
        rows: [
          {
            '앱': '[OlliteRT](/ko/power-local-llm/ollitert-review)',
            '플랫폼': 'Android',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '핵심 차이': 'LiteRT-LM 기반의 오픈소스 휴대폰 호스팅 OpenAI 호환 서버',
          },
          {
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '플랫폼': 'iOS, Android',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '자체 모델 라이브러리를 갖춘 오픈소스 온디바이스 채팅 클라이언트',
          },
          {
            '앱': '[Google AI Edge Gallery](/ko/power-local-llm/google-ai-edge-gallery-review)',
            '플랫폼': 'iOS, Android',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '핵심 차이': 'Google AI Edge 팀이 만든 오픈소스 온디바이스 앱',
          },
          {
            '앱': '[Private Mind](/ko/power-local-llm/private-mind-review)',
            '플랫폼': 'iOS, Android',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '온디바이스 문서 질의응답을 갖춘 오픈소스 오프라인 채팅',
          },
        ],
        note: '경쟁 앱의 세부 사항은 자주 바뀌므로, 각 앱의 현재 가격, 라이선스, 플랫폼은 해당 앱의 게재 정보에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '"Chaterminal"은 앱 이름입니까, 개발자 이름입니까?',
            a: 'Chaterminal은 Google Play의 개발자 계정 이름입니다. 앱 제목은 Mobile LM Server -LM Studio AI이며 패키지 이름은 com.chaterminal.mobilellm입니다.',
          },
          {
            q: 'Mobile LM Server는 오픈소스입니까?',
            a: '소스 코드를 찾지 못했습니다. 개인정보 처리방침 하단은 오픈소스 프로젝트라고 하고, 앱 이름의 [GitHub 페이지](https://github.com/liz535868/mobile-LM-Server)에는 README와 이미지가 있지만 코드와 라이선스 파일은 없습니다. 이 리뷰는 비공개 소스로 취급합니다.',
          },
          {
            q: 'iPhone이나 데스크톱에서도 작동합니까?',
            a: '그런 빌드는 찾지 못했으며, 게재 정보는 Android 전용입니다.',
          },
          {
            q: 'Mobile LM Server는 LM Studio에서 만든 앱입니까?',
            a: '아닙니다. 제목에 "LM Studio AI"가 들어 있지만 Play 개발자 계정은 "Chaterminal"입니다. LM Studio는 [iPhone·iPad용 모바일 앱 Locally](https://lmstudio.ai/blog/locally-lm-link)를 발표했으며, Android용 LM Studio 앱은 찾지 못했습니다.',
          },
          {
            q: '컴퓨터는 휴대폰에 어떻게 연결합니까?',
            a: '게재 정보에 따르면 두 기기를 같은 로컬 네트워크에 둡니다. 클라이언트에서 API 키로 OpenAI 호환 또는 Ollama 엔드포인트를 호출하거나 브라우저에서 채팅 페이지를 엽니다. 서버 검색 기능도 나와 있습니다. 모두 테스트하지 않았습니다.',
          },
          {
            q: 'Mobile LM Server의 가격은 얼마입니까?',
            a: '설치는 무료이며 광고가 있습니다. 한국 Google Play에는 인앱 구매가 항목당 ₩5,900으로 표시됩니다(2026년 12월 19일 확인). 게재 정보는 Wikipedia·Wikidata 검색을 Pro 기능으로 분류합니다.',
          },
          {
            q: '오프라인 작동은 어떻게 확인합니까?',
            a: '모델을 내려받은 뒤 비행기 모드를 켜고 내장 채팅에 질문을 보냅니다. 답변이 나오면 그 채팅은 연결 없이 동작하는 것입니다. 다만 다시 온라인일 때 앱이 무엇을 보내는지는 알 수 없습니다.',
          },
          {
            q: 'Mobile LM Server와 OlliteRT 중 무엇을 고릅니까?',
            a: 'Mobile LM Server는 GGUF와 LiteRT-LM 지원을 내세우며 비공개 소스이고 광고가 있습니다. [OlliteRT](/ko/power-local-llm/ollitert-review)는 Apache 2.0 오픈소스이며, [GitHub 프로젝트](https://github.com/NightMean/OlliteRT)에 따르면 .litertlm 모델만 불러오고 GGUF는 지원하지 않습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'Mobile LM Server는 활발히 업데이트되는 Android 앱으로, 두 추론 엔진, 채팅, 이미지 생성, 문서 검색, OpenAI 방식 API를 무료 설치 하나에 담았다고 게재 정보에 밝힙니다. 오프라인 주장과 API는 여기서 테스트하지 않았고, 무료 버전에는 광고와 광고 관련 데이터 수집을 나열한 개인정보 처리방침이 따릅니다. 웹사이트가 오류를 반환한 소규모 개발자의 비공개 소스 빌드를 감수할 수 있는 개발자와 실험을 즐기는 분께 적합합니다. 오픈소스 서버를 원하면 [OlliteRT](/ko/power-local-llm/ollitert-review)를, 단순한 채팅은 [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)를 비교해 보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Google Play의 Mobile LM Server](https://play.google.com/store/apps/details?id=com.chaterminal.mobilellm) — 설명, 버전, 업데이트 날짜, 릴리스 노트, 표시, 데이터 보안 항목, 리뷰. 2026년 12월 19일 확인.',
          '[Mobile LM Server 개인정보 처리방침](https://ledger.chaterminal.com/mobilellm/index.html) — 데이터 처리, 수집 정보, LAN 통신. 페이지 시행일 2026년 4월.',
          '[chaterminal.com](https://chaterminal.com/) — 게재 정보에서 링크된 개발자 웹사이트. 2026년 12월 19일에 접근 거부 오류를 반환했습니다.',
          '[GitHub의 mobile-LM-Server](https://github.com/liz535868/mobile-LM-Server) — 앱 이름의 README 페이지, 2026년 12월 19일 확인.',
          '[LM Studio: iPhone·iPad의 LM Link](https://lmstudio.ai/blog/locally-lm-link) — LM Studio 공식 모바일 앱 발표.',
          '[GitHub의 OlliteRT](https://github.com/NightMean/OlliteRT) — 라이선스와 지원 모델 형식.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[OlliteRT 리뷰](/ko/power-local-llm/ollitert-review) — 휴대폰에서 OpenAI 호환 API를 제공하는 오픈소스 Android 앱.',
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — iOS와 Android용 무료 오픈소스 온디바이스 채팅 클라이언트.',
          '[Google AI Edge Gallery 리뷰](/ko/power-local-llm/google-ai-edge-gallery-review) — Google의 오픈소스 온디바이스 AI 앱.',
          '[Private Mind 리뷰](/ko/power-local-llm/private-mind-review) — iPhone과 Android용 무료 MIT 라이선스 오프라인 채팅 앱.',
          '[2026년 Android 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-android-2026) — 더 넓은 Android 모음 글.',
        ],
      },
    },
  },
}
