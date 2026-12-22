// On Device LLM Review: Free Offline Android Chat App
// Slug: on-device-llm-review
// Companion to: pocketpal-ai-review, private-mind-review, toolneuron-review, google-ai-edge-gallery-review,
// best-local-llm-apps-android-2026
// Sources: Google Play listing com.ondevicellm (read 2026-10-26), the developer's website on-device-llm-ff80d.web.app and its
// privacy policy (last updated 2026-08-24). No hands-on use, benchmarking or network inspection; the request came from the
// site owner, not the developer, so no maker comment exists. Last upstream update 2026-09-11. Re-verified 2026-12-22 from the
// Google Play page (still 'Updated on Sep 11, 2026', 1K+ downloads), the privacy policy and the terms page
// (on-device-llm-ff80d.web.app/terms.html, last updated 2026-08-24): 102 days old => stale warning on (all 9 locales + tile).
// Not the same product as on-device-ai-review / ai-on-device-review (iPhone/Mac apps from other developers).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/on-device-llm-review-hero-en.webp',
    title: 'On Device LLM Review: Free Offline Android Chat App',
    seoTitle: 'On Device LLM Review: Free Offline Android Chat App',
    intro:
      'On Device LLM is a free Android chat app that, according to its Google Play listing and privacy policy, runs open-weight language models on the phone without an account. Google Play titles it "Local LLM"; it is a different app from the iPhone and Mac apps On Device AI and AI on Device. This review reflects the store listing and the developer\'s website and privacy policy, as checked on 22 December 2026.',
    metaDescription:
      'On Device LLM review: free Android app (com.ondevicellm), no public source code found, says it runs models offline. Licences, languages, how to check it.',
    twitterDescription:
      'On Device LLM review: a free Android app that says its AI runs offline. What the Google Play listing and privacy policy claim, how they differ on analytics, and what is unverified.',
    audience:
      'Android users who want a free offline chat app with their own choice of models, and who need to know what the sources confirm, what they do not, and how new the project is.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'On Device LLM review',
    targetKeywords: [
      'on device llm app review',
      'local llm android app',
      'offline llm android gguf',
      'run llama 3.2 on android phone',
      'android local openai compatible api',
      'com.ondevicellm',
      'on device llm apk',
      'ondevicellm',
      'on device llm vs pocketpal',
    ],
    current_models_mentioned: ['SmolLM2 360M', 'Qwen2.5 0.5B', 'TinyLlama 1.1B', 'Llama 3.2 1B', 'Qwen2.5 1.5B', 'Gemma 2 2B', 'Llama 3.2 3B'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**Warning: no update since 11 September 2026 (version 1.0), so it may be unmaintained — check it before relying on it.** **On Device LLM is a free Android app, with no public source code found, that says it runs open-weight models such as Llama 3.2 offline, with no account.**',
    quickAnswerTop: {
      en: {
        question: 'Does On Device LLM really run offline?',
        answer:
          'According to its listing and privacy policy, yes: after a model is downloaded, chat runs on the phone with no internet, and message text is never sent anywhere. This was not tested here, and the app still contacts the network for model downloads, a startup configuration read and analytics.',
        bullets: [
          'Free on [Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm), for 64-bit Android 7.0 or later.',
          'Seven built-in models, or a pasted link to any GGUF file.',
          'An optional OpenAI-compatible API for other devices on your network.',
          'No update since 11 September 2026, so a stale warning applies.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is On Device LLM?', anchor: 'what-is-on-device-llm' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'Features Confirmed by the Sources', anchor: 'key-features' },
      { label: 'Built-in Models: Licences and Languages', anchor: 'models-languages' },
      { label: 'Privacy and Network Use', anchor: 'privacy' },
      { label: 'How to Check the Offline Claim', anchor: 'check-offline' },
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
            text: 'On Device LLM is an Android app with no public source code found that, according to its developer, runs open-weight language models on the phone with no account and no ads, and no server for the chat itself.',
          },
          {
            type: 'plain-terms',
            text: 'You install it from Google Play, download one of seven models (or paste a link to your own GGUF file) and chat with it; the developer does not name the software that runs the models.',
          },
        ],
        items: [
          'Developer: Raushan kumar Pandey, India, as listed on Google Play; the store page also shows the byline "Feather AI".',
          'Age and reach: the first release is version 1.0, last updated on 11 September 2026, and Google Play now shows 1K+ downloads, so there is little track record yet.',
          'Platform: Android 7.0 or later on 64-bit devices, through Google Play only; no iPhone, desktop or web build was found.',
          'Maintenance: the last update is 102 days old as of 22 December 2026, past the 3-month mark, so a stale warning applies.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the Google Play listing and the developer\'s website and privacy policy, checked on 22 December 2026. No hands-on use, benchmarking or network inspection was done.',
          },
        ],
      },
      overview: {
        id: 'what-is-on-device-llm',
        title: 'What Is On Device LLM?',
        content: [
          '**On Device LLM is an Android chat app that, according to its Google Play listing, answers prompts with open-weight models running on the phone instead of a cloud service.** The listing is titled "Local LLM", while the developer\'s website and privacy policy call it "local LLM" and describe on-device AI chat for Android; this review uses "On Device LLM" to tell it apart from the iPhone and Mac apps [On Device AI](/power-local-llm/on-device-ai-review) and [AI on Device](/power-local-llm/ai-on-device-review), which have a different developer, platform and package name.',
          'The listing names its developer as Raushan kumar Pandey in India; the Android package is com.ondevicellm. The app is published only on Google Play.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**On Device LLM is installed from Google Play like any other Android app; no terminal or account is involved.** The first model download is 369 MB or more, so the first run needs a connection and free storage.',
        ],
        columns: ['Platform', 'Where to get it'],
        rows: [
          {
            'Platform': 'Android',
            'Where to get it': '[Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm) (free install, 64-bit Android 7.0 or later)',
          },
          {
            'Platform': 'Website',
            'Where to get it': '[on-device-llm-ff80d.web.app](https://on-device-llm-ff80d.web.app/) (developer site with legal pages only)',
          },
          {
            'Platform': 'Privacy policy',
            'Where to get it': '[Privacy policy](https://on-device-llm-ff80d.web.app/privacy) (last updated 24 August 2026)',
          },
        ],
        note: 'Version reviewed: 1.0, shown on Google Play as last updated on 11 September 2026 (no newer update was listed on 22 December 2026); the release notes call it the first release. The listing names no source repository.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the Google Play description or the privacy policy.**',
        ],
        items: [
          '**Seven built-in models.** SmolLM2 360M, Qwen2.5 0.5B, TinyLlama 1.1B, Llama 3.2 1B, Qwen2.5 1.5B, Gemma 2 2B and Llama 3.2 3B, each showing its download size before you commit; models can be switched without leaving the chat.',
          '**Your own models.** You can paste a direct link to any GGUF file.',
          '**Saved chats.** Conversations are stored in a database on the device, titles are written by the model, markdown and code blocks render with one-tap copy, and all chats can be cleared at once.',
          '**Optional local API.** An OpenAI-compatible HTTP endpoint on port 11434 lets curl, the Python SDK or your own scripts use the phone\'s model over Wi-Fi or USB, with streaming. It is off by default and shows a notification while active.',
          '**Requirements.** The listing states roughly 1 to 3 GB of free RAM depending on the model, and says larger models are noticeably slower on older phones.',
          '**Offline claim.** The description says the app still works with the phone in airplane mode; the smallest model, SmolLM2 360M, is a 369 MB download.',
        ],
        note: 'The store description and the privacy policy agree on these points. The installed build is the final authority.',
      },
      models: {
        id: 'models-languages',
        title: 'Built-in Models: Licences and Languages',
        content: [
          '**Of the seven built-in models, only Qwen2.5 lists Chinese, Japanese and Korean as supported languages; Llama 3.2 lists German, French, Spanish and Portuguese but not Japanese or Korean.** The table combines the licence names from the developer\'s terms of service with the language statements on each publisher\'s model card, read on 22 December 2026.',
        ],
        columns: ['Model', 'Licence (terms page)', 'Languages (model card)'],
        rows: [
          {
            'Model': 'SmolLM2 360M',
            'Licence (terms page)': 'Apache 2.0',
            'Languages (model card)': 'Mainly English',
          },
          {
            'Model': 'Qwen2.5 0.5B, 1.5B',
            'Licence (terms page)': 'Apache 2.0',
            'Languages (model card)': '29+, incl. Chinese, Japanese, Korean, German',
          },
          {
            'Model': 'TinyLlama 1.1B',
            'Licence (terms page)': 'Apache 2.0',
            'Languages (model card)': 'English (model card language tag)',
          },
          {
            'Model': 'Llama 3.2 1B, 3B',
            'Licence (terms page)': 'Llama 3.2 Community License',
            'Languages (model card)': 'English, German, French, Spanish and 4 more',
          },
          {
            'Model': 'Gemma 2 2B',
            'Licence (terms page)': 'Gemma Terms of Use',
            'Languages (model card)': 'English',
          },
        ],
        note: 'Llama 3.2 officially supports English, German, French, Italian, Portuguese, Hindi, Spanish and Thai. A model can still reply in other languages, but the publisher does not list them. The listing does not say which build or quantisation of each model the app ships; how they behave in this app and in your language was not tested.',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Network Use',
        content: [
          '**According to the privacy policy, messages and replies stay in a private database on the device, and no prompt is ever sent to a server.** There is no account, and the listing says there are no ads. The Google Play Data safety section says "No data collected" and "No data shared with third parties".',
          'The policy is more detailed than that card. It says the app uses Google Firebase Analytics to record anonymous events: event names, the model name, message length in characters (not the text), durations, an anonymous app instance ID and standard device information. It also lists model downloads from the host you select (by default huggingface.co) and a read-only Google Cloud Firestore request at startup for the model catalogue and update checks. The Play description itself says "Anonymous usage analytics only, never message content", so on analytics only the Data safety card differs from the policy, and the policy is the fuller source.',
          'The optional local API has no authentication: the policy says anything on your network that can reach the phone can send prompts and read replies, and advises enabling it only on networks you trust.',
          'The [terms of service](https://on-device-llm-ff80d.web.app/terms.html), last updated on 24 August 2026, add that the app is provided as is and may change or be discontinued at any time, and that each downloaded model carries its publisher\'s own licence. They say the developer cannot monitor or filter output generated on your device, and they ask you not to expose the local API to a network you do not trust. They are governed by the laws of India.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'No public source code was found, so none of these claims can be checked in code, and PromptQuorum has not audited network traffic. Anyone handling confidential material should verify behavior on their own device first.',
          },
        ],
      },
      checkOffline: {
        id: 'check-offline',
        title: 'How to Check the Offline Claim on Your Own Phone',
        content: [
          '**The offline claim can be tried on your own phone in a few minutes, without extra tools.** These steps are a suggestion based on the listing and the policy, not a test PromptQuorum ran.',
        ],
        items: [
          '**Download one model on Wi-Fi.** SmolLM2 360M is the smallest, at 369 MB.',
          '**Switch on airplane mode.** Open a new chat and send a prompt; a reply with no connection shows that this model runs without the network, as the listing says.',
          '**Check data use.** Chat for a while, then open the per-app data usage screen in your phone\'s Settings (it differs by Android version). It shows how much data the app moved, not what was in it.',
          '**Leave the local API off unless you need it.** It has no authentication, so enable it only on a network you trust; the app shows a notification while it runs.',
          '**Clear your data after testing.** The policy says uninstalling the app or clearing its storage deletes chats, models and settings.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Android users who want a free offline chat app with their own choice of models.** The GGUF link import is the main reason to try it.',
          '**Developers who want a phone-hosted endpoint on a trusted network.** The local API is the other.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Hands-on performance.** Speed, battery use and answer quality were not tested, and nobody here confirmed that chat works in airplane mode.',
          '**The runtime.** The listing says models are GGUF files but does not name the inference engine.',
          '**License and source code.** No public repository was found, so the app is treated as closed source; each model also carries its own license from its publisher.',
          '**In-app purchases.** The install is free and the description names no purchases or ads, but the Data safety card does not state a business model.',
          '**The developer contact.** The privacy policy and the terms of service both show a placeholder contact address (SUPPORT@EXAMPLE.COM); the support email is on the Google Play listing.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            'App': '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            'Platforms': 'iOS, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source on-device chat client with its own model library',
          },
          {
            'App': '[Private Mind](/power-local-llm/private-mind-review)',
            'Platforms': 'iOS, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source offline chat with on-device document Q&A and benchmarks',
          },
          {
            'App': '[ToolNeuron](/power-local-llm/toolneuron-review)',
            'Platforms': 'Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source encrypted on-device AI app for Android',
          },
          {
            'App': '[Google AI Edge Gallery](/power-local-llm/google-ai-edge-gallery-review)',
            'Platforms': 'iOS, Android',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'Open-source on-device app from Google\'s AI Edge team',
          },
          {
            'App': '[Off Grid AI](/power-local-llm/off-grid-ai-review)',
            'Platforms': 'iOS, Android, desktop',
            'Price / license': 'Freemium / MIT (mobile)',
            'Key difference': 'Open-source chat plus vision, image and speech models',
          },
        ],
        note: 'Competitor details change often; confirm each app\'s current price, license and platforms on its own listing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is On Device LLM the same as On Device AI or AI on Device?',
            a: 'No. Those are separate iPhone and Mac apps from other developers; this one is an Android app with the package name com.ondevicellm.',
          },
          {
            q: 'Can I use a model that is not in the list?',
            a: 'The listing says you can paste a direct link to any GGUF model. Whether a given model runs well depends on your phone\'s RAM, and its license is set by its publisher.',
          },
          {
            q: 'Does it work on iPhone or desktop?',
            a: 'No such build was found; the developer\'s website describes it as on-device AI chat for Android.',
          },
          {
            q: 'Is there an On Device LLM APK, and should I sideload it?',
            a: 'The developer\'s website has no download link, and Google Play is the only official source this review found, so install from Google Play. An APK from a third-party mirror cannot be tied to the developer, and nothing in this review covers it.',
          },
          {
            q: 'What does ondevicellm mean?',
            a: 'ondevicellm is the end of the Android package name com.ondevicellm, which identifies the app on Google Play. The store lists the app under the title "Local LLM".',
          },
          {
            q: 'How does On Device LLM differ from PocketPal AI?',
            a: 'Both run GGUF models on the phone. On Device LLM has no public source repository that was found, is Android-only and lists an optional OpenAI-compatible local API; [PocketPal AI](/power-local-llm/pocketpal-ai-review) is MIT-licensed and available for iOS and Android.',
          },
          {
            q: 'Does On Device LLM answer in German, Japanese or Korean?',
            a: 'It depends on the model. Qwen2.5 lists German, Japanese and Korean among its supported languages; Llama 3.2 lists German but not Japanese or Korean; SmolLM2, TinyLlama and Gemma 2 are listed as English-language models. Answer quality in each language was not tested here.',
          },
          {
            q: 'How much free RAM does On Device LLM need?',
            a: 'The listing says roughly 1 to 3 GB of free RAM depending on the model, on a 64-bit device with Android 7.0 or later, and notes that larger models are noticeably slower on older phones. The 369 MB SmolLM2 is the smallest of the seven.',
          },
          {
            q: 'Is On Device LLM still being updated?',
            a: 'Google Play lists the last update as 11 September 2026 (version 1.0). That is 102 days before 22 December 2026, so this page carries a stale warning until a newer update is verified.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'On Device LLM is a free Android chat app with a clear offline pitch, a GGUF link import and a local API, but it has had no update since 11 September 2026, has no public source repository that was found, shows 1K+ downloads, and its offline and privacy claims are untested. It suits readers who want to try a small, account-less assistant and accept those risks; anyone who wants an open-source, actively maintained client should compare [PocketPal AI](/power-local-llm/pocketpal-ai-review) or [Private Mind](/power-local-llm/private-mind-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[On Device LLM on Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm) — description, release notes, update date, download count and Data safety section, checked 22 December 2026.',
          '[On Device LLM website](https://on-device-llm-ff80d.web.app/) — the developer\'s site, checked 22 December 2026.',
          '[On Device LLM privacy policy](https://on-device-llm-ff80d.web.app/privacy) — data handling, analytics, network requests and the local API; last updated 24 August 2026.',
          '[On Device LLM terms of service](https://on-device-llm-ff80d.web.app/terms.html) — licence, third-party model licences, local API, governing law; last updated 24 August 2026.',
          '[Qwen2.5](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct), [Llama 3.2](https://huggingface.co/meta-llama/Llama-3.2-1B-Instruct), [SmolLM2](https://huggingface.co/HuggingFaceTB/SmolLM2-360M-Instruct), [Gemma 2](https://huggingface.co/google/gemma-2-2b-it), [TinyLlama](https://huggingface.co/TinyLlama/TinyLlama-1.1B-Chat-v1.0) — Hugging Face model cards: language and licence statements, read 22 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — a free, open-source on-device chat client for iOS and Android.',
          '[Private Mind Review](/power-local-llm/private-mind-review) — a free, MIT-licensed offline chat app for iPhone and Android.',
          '[ToolNeuron Review](/power-local-llm/toolneuron-review) — an open-source, encrypted on-device AI app for Android.',
          '[Google AI Edge Gallery Review](/power-local-llm/google-ai-edge-gallery-review) — Google\'s open-source on-device AI app.',
          '[Best Local LLM Apps for Android in 2026](/power-local-llm/best-local-llm-apps-android-2026) — the broader Android roundup.',
          '[Local AI on Android in 2026](/power-local-llm/local-ai-on-android-guide) — what is possible on a phone and the apps we cover.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'On Device LLM Review: Free Offline Android Chat App',
      description:
        'On Device LLM review: a free Android chat app, with no public source code found, that says it runs open-weight models offline. What the Google Play listing and privacy policy claim, how they differ on analytics, and what is unverified.',
      url: 'https://www.promptquorum.com/power-local-llm/on-device-llm-review',
      inLanguage: 'en',
      datePublished: '2026-10-26',
      dateModified: '2026-12-22',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: { '@type': 'Audience', audienceType: 'Android users evaluating a free offline AI chat app' },
      about: [
        { '@type': 'Thing', name: 'On Device LLM' },
        { '@type': 'Thing', name: 'On-device AI' },
        { '@type': 'Thing', name: 'Android' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/on-device-llm-review' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'On Device LLM Review', item: 'https://www.promptquorum.com/power-local-llm/on-device-llm-review' },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/on-device-llm-review-hero-de.webp',
    title: 'On-Device-LLM-Rezension: Kostenlose Offline-KI-Chat-App für Android',
    seoTitle: 'On Device LLM Rezension: Kostenlose Offline-Chat-App',
    intro:
      'On Device LLM ist eine kostenlose Android-Chat-App, die laut Google-Play-Eintrag und Datenschutzerklärung Open-Weight-Sprachmodelle ohne Konto auf dem Telefon ausführt. Bei Google Play heißt sie „Local LLM“; sie ist eine andere App als die iPhone- und Mac-Apps On Device AI und AI on Device. Diese Rezension gibt den Store-Eintrag sowie die Website und die Datenschutzerklärung des Entwicklers wieder, wie am 22. Dezember 2026 geprüft.',
    metaDescription:
      'On-Device-LLM-Rezension: kostenlose Android-App ohne auffindbaren Quellcode, die Open-Weight-Modelle laut Entwickler offline ausführt, mit GGUF-Import.',
    twitterDescription:
      'On-Device-LLM-Rezension: eine kostenlose Android-App, deren KI laut Entwickler offline läuft. Was der Google-Play-Eintrag und die Datenschutzerklärung behaupten, wo sie sich bei der Analyse unterscheiden und was ungeprüft ist.',
    audience:
      'Android-Nutzer, die eine kostenlose Offline-Chat-App mit eigener Modellwahl suchen und wissen müssen, was die Quellen bestätigen, was nicht und wie neu das Projekt ist.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'On Device LLM Rezension',
    targetKeywords: [
      'on device llm app test',
      'lokale llm android app',
      'offline llm android gguf',
      'llama 3.2 auf android handy ausführen',
      'android lokale openai-kompatible api',
      'com.ondevicellm',
      'on device llm apk',
      'ondevicellm',
      'on device llm vs pocketpal',
    ],
    current_models_mentioned: ['SmolLM2 360M', 'Qwen2.5 0.5B', 'TinyLlama 1.1B', 'Llama 3.2 1B', 'Qwen2.5 1.5B', 'Gemma 2 2B', 'Llama 3.2 3B'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**Warnung: seit dem 11. September 2026 (Version 1.0) kein Update, möglicherweise nicht mehr gepflegt — prüfen Sie die App, bevor Sie sich darauf verlassen.** **On Device LLM ist eine kostenlose Android-App ohne auffindbaren Quellcode, die Open-Weight-Modelle wie Llama 3.2 laut eigener Angabe ohne Konto auf dem Telefon ausführt.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft On Device LLM wirklich offline?',
        answer:
          'Laut Eintrag und Datenschutzerklärung ja: Nach dem Download eines Modells läuft der Chat ohne Internet auf dem Telefon, und der Nachrichtentext wird nirgendwohin gesendet. Das wurde hier nicht getestet, und die App greift weiterhin für Modell-Downloads, das Lesen einer Startkonfiguration und die Analyse auf das Netzwerk zu.',
        bullets: [
          'Kostenlos bei [Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm), für 64-Bit-Android 7.0 oder neuer.',
          'Sieben integrierte Modelle oder ein eingefügter Link zu einer beliebigen GGUF-Datei.',
          'Eine optionale OpenAI-kompatible API für andere Geräte in Ihrem Netzwerk.',
          'Seit dem 11. September 2026 kein Update, daher gilt eine Warnung wegen fehlender Pflege.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was ist On Device LLM?', anchor: 'what-is-on-device-llm' },
      { label: 'Bezugsquelle', anchor: 'get-it' },
      { label: 'Von den Quellen bestätigte Funktionen', anchor: 'key-features' },
      { label: 'Eingebaute Modelle: Lizenzen und Sprachen', anchor: 'models-languages' },
      { label: 'Datenschutz und Netzwerknutzung', anchor: 'privacy' },
      { label: 'Offline-Angabe selbst prüfen', anchor: 'check-offline' },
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
            text: 'On Device LLM ist eine Android-App ohne auffindbaren Quellcode, die laut Entwickler Open-Weight-Sprachmodelle ohne Konto und ohne Werbung auf dem Telefon ausführt, und ohne Server für den Chat selbst.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App über Google Play, laden eines von sieben Modellen herunter (oder fügen den Link zu Ihrer eigenen GGUF-Datei ein) und chatten damit; die Software, die die Modelle ausführt, nennt der Entwickler nicht.',
          },
        ],
        items: [
          'Entwickler: Raushan kumar Pandey, Indien, wie bei Google Play angegeben; die Store-Seite zeigt zudem die Zeile „Feather AI“.',
          'Alter und Reichweite: Die erste Veröffentlichung ist Version 1.0, zuletzt aktualisiert am 11. September 2026, und Google Play zeigt inzwischen 1K+ Downloads; es gibt also noch kaum eine Erfolgsbilanz.',
          'Plattform: Android 7.0 oder neuer auf 64-Bit-Geräten, nur über Google Play; ein Build für iPhone, Desktop oder Web wurde nicht gefunden.',
          'Pflege: Das letzte Update liegt zum 22. Dezember 2026 102 Tage zurück und damit über der Grenze von drei Monaten, daher gilt eine Warnung wegen fehlender Pflege.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension stützt sich auf den Google-Play-Eintrag sowie die Website und die Datenschutzerklärung des Entwicklers, geprüft am 22. Dezember 2026. Es wurde weder die App praktisch genutzt noch ein Benchmark oder eine Netzwerkanalyse durchgeführt.',
          },
        ],
      },
      overview: {
        id: 'what-is-on-device-llm',
        title: 'Was ist On Device LLM?',
        content: [
          '**On Device LLM ist eine Chat-App für Android, die laut Google-Play-Eintrag Eingaben mit Open-Weight-Modellen beantwortet, die auf dem Telefon laufen statt in einem Cloud-Dienst.** Der Eintrag heißt „Local LLM“, während die Website und die Datenschutzerklärung des Entwicklers von „local LLM“ sprechen und KI-Chat auf dem Gerät für Android beschreiben; diese Rezension verwendet „On Device LLM“, um die App von den iPhone- und Mac-Apps [On Device AI](/de/power-local-llm/on-device-ai-review) und [AI on Device](/de/power-local-llm/ai-on-device-review) abzugrenzen, die einen anderen Entwickler, eine andere Plattform und einen anderen Paketnamen haben.',
          'Als Entwickler nennt der Eintrag Raushan kumar Pandey in Indien; das Android-Paket heißt com.ondevicellm. Die App wird ausschließlich über Google Play veröffentlicht.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**On Device LLM wird wie jede andere Android-App über Google Play installiert; ein Terminal oder ein Konto sind nicht nötig.** Der erste Modell-Download umfasst 369 MB oder mehr, daher braucht der erste Start eine Verbindung und freien Speicherplatz.',
        ],
        columns: ['Plattform', 'Bezugsquelle'],
        rows: [
          {
            'Plattform': 'Android',
            'Bezugsquelle': '[Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm) (kostenlose Installation, 64-Bit-Android 7.0 oder neuer)',
          },
          {
            'Plattform': 'Website',
            'Bezugsquelle': '[on-device-llm-ff80d.web.app](https://on-device-llm-ff80d.web.app/) (Entwicklerseite nur mit Rechtstexten)',
          },
          {
            'Plattform': 'Datenschutzerklärung',
            'Bezugsquelle': '[Datenschutzerklärung](https://on-device-llm-ff80d.web.app/privacy) (zuletzt aktualisiert am 24. August 2026)',
          },
        ],
        note: 'Geprüfte Version: 1.0, bei Google Play zuletzt aktualisiert am 11. September 2026 (am 22. Dezember 2026 war kein neueres Update aufgeführt); die Versionshinweise nennen sie die erste Veröffentlichung. Der Eintrag nennt kein Quellcode-Repository.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt unten stammt aus der Beschreibung bei Google Play oder der Datenschutzerklärung.**',
        ],
        items: [
          '**Sieben integrierte Modelle.** SmolLM2 360M, Qwen2.5 0.5B, TinyLlama 1.1B, Llama 3.2 1B, Qwen2.5 1.5B, Gemma 2 2B und Llama 3.2 3B, jeweils mit Angabe der Downloadgröße, bevor Sie sich entscheiden; Modelle lassen sich wechseln, ohne den Chat zu verlassen.',
          '**Eigene Modelle.** Sie können den direkten Link zu einer beliebigen GGUF-Datei einfügen.',
          '**Gespeicherte Chats.** Unterhaltungen werden in einer Datenbank auf dem Gerät gespeichert, Titel schreibt das Modell, Markdown und Codeblöcke werden dargestellt und lassen sich mit einem Tipp kopieren, und alle Chats können auf einmal gelöscht werden.',
          '**Optionale lokale API.** Ein OpenAI-kompatibler HTTP-Endpunkt auf Port 11434 erlaubt es curl, dem Python-SDK oder eigenen Skripten, das Modell des Telefons per WLAN oder USB zu nutzen, mit Streaming. Er ist standardmäßig aus und zeigt bei Aktivität eine Benachrichtigung.',
          '**Anforderungen.** Der Eintrag nennt je nach Modell etwa 1 bis 3 GB freien Arbeitsspeicher (RAM) und sagt, größere Modelle seien auf älteren Telefonen spürbar langsamer.',
          '**Offline-Angabe.** Laut Beschreibung funktioniert die App auch im Flugmodus; das kleinste Modell, SmolLM2 360M, umfasst 369 MB.',
        ],
        note: 'Store-Beschreibung und Datenschutzerklärung stimmen in diesen Punkten überein. Maßgeblich ist letztlich die installierte Version.',
      },
      models: {
        id: 'models-languages',
        title: 'Eingebaute Modelle: Lizenzen und Sprachen',
        content: [
          '**Von den sieben eingebauten Modellen führt nur Qwen2.5 Chinesisch, Japanisch und Koreanisch als unterstützte Sprachen auf; Llama 3.2 nennt Deutsch, Französisch, Spanisch und Portugiesisch, aber nicht Japanisch oder Koreanisch.** Die Tabelle verbindet die Lizenznamen aus den Nutzungsbedingungen des Entwicklers mit den Sprachangaben auf der Modellkarte des jeweiligen Herausgebers, gelesen am 22. Dezember 2026.',
        ],
        columns: ['Modell', 'Lizenz (Nutzungsbedingungen)', 'Sprachen (Modellkarte)'],
        rows: [
          {
            'Modell': 'SmolLM2 360M',
            'Lizenz (Nutzungsbedingungen)': 'Apache 2.0',
            'Sprachen (Modellkarte)': 'Überwiegend Englisch',
          },
          {
            'Modell': 'Qwen2.5 0.5B, 1.5B',
            'Lizenz (Nutzungsbedingungen)': 'Apache 2.0',
            'Sprachen (Modellkarte)': '29+, u. a. Chinesisch, Japanisch, Koreanisch, Deutsch',
          },
          {
            'Modell': 'TinyLlama 1.1B',
            'Lizenz (Nutzungsbedingungen)': 'Apache 2.0',
            'Sprachen (Modellkarte)': 'Englisch (Sprach-Tag der Modellkarte)',
          },
          {
            'Modell': 'Llama 3.2 1B, 3B',
            'Lizenz (Nutzungsbedingungen)': 'Llama 3.2 Community License',
            'Sprachen (Modellkarte)': 'Englisch, Deutsch, Französisch, Spanisch + 4 weitere',
          },
          {
            'Modell': 'Gemma 2 2B',
            'Lizenz (Nutzungsbedingungen)': 'Gemma Terms of Use',
            'Sprachen (Modellkarte)': 'Englisch',
          },
        ],
        note: 'Llama 3.2 unterstützt offiziell Englisch, Deutsch, Französisch, Italienisch, Portugiesisch, Hindi, Spanisch und Thai. Ein Modell kann auch in anderen Sprachen antworten, der Herausgeber führt sie aber nicht auf. Der Eintrag sagt nicht, welche Variante oder Quantisierung der Modelle die App enthält; wie sie sich in dieser App und in Ihrer Sprache verhalten, wurde nicht getestet.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Netzwerknutzung',
        content: [
          '**Laut Datenschutzerklärung bleiben Nachrichten und Antworten in einer privaten Datenbank auf dem Gerät, und kein Prompt wird je an einen Server gesendet.** Es gibt kein Konto, und laut Eintrag gibt es keine Werbung. Der Abschnitt „Datensicherheit“ (Data safety) bei Google Play sagt „Keine Daten erhoben“ und „Keine Daten an Dritte weitergegeben“.',
          'Die Erklärung ist detaillierter als diese Karte. Sie sagt, die App nutze Google Firebase Analytics, um anonyme Ereignisse aufzuzeichnen: Ereignisnamen, den Modellnamen, die Nachrichtenlänge in Zeichen (nicht den Text), Dauern, eine anonyme App-Instanz-ID und übliche Geräteinformationen. Außerdem nennt sie Modell-Downloads vom ausgewählten Host (standardmäßig huggingface.co) und beim Start eine schreibgeschützte Google-Cloud-Firestore-Anfrage für den Modellkatalog und Update-Prüfungen. Die Play-Beschreibung selbst nennt „Anonymous usage analytics only, never message content“ (nur anonyme Nutzungsanalysen, nie Nachrichteninhalte); bei der Analyse weicht also nur die Datensicherheitskarte von der Erklärung ab, und die Erklärung ist die ausführlichere Quelle.',
          'Die optionale lokale API hat keine Authentifizierung: Laut Erklärung kann jedes Gerät in Ihrem Netzwerk, das das Telefon erreicht, Prompts senden und Antworten lesen; sie rät, die API nur in Netzwerken zu aktivieren, denen Sie vertrauen.',
          'Die [Nutzungsbedingungen](https://on-device-llm-ff80d.web.app/terms.html), zuletzt aktualisiert am 24. August 2026, ergänzen, dass die App „wie besehen“ bereitgestellt wird und jederzeit geändert oder eingestellt werden kann und dass jedes heruntergeladene Modell der Lizenz seines Herausgebers unterliegt. Der Entwickler könne die auf Ihrem Gerät erzeugten Ausgaben weder überwachen noch filtern, und die lokale API solle nicht in einem Netzwerk bereitgestellt werden, dem Sie nicht vertrauen. Es gilt indisches Recht.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Es wurde kein öffentlicher Quellcode gefunden, daher lässt sich keine dieser Angaben im Code prüfen, und PromptQuorum hat den Netzwerkverkehr nicht geprüft. Wer vertrauliche Inhalte verarbeitet, sollte das Verhalten zuerst auf dem eigenen Gerät überprüfen.',
          },
        ],
      },
      checkOffline: {
        id: 'check-offline',
        title: 'Offline-Angabe auf dem eigenen Telefon prüfen',
        content: [
          '**Die Offline-Angabe lässt sich in wenigen Minuten und ohne Zusatzwerkzeuge auf dem eigenen Telefon ausprobieren.** Die Schritte sind ein Vorschlag auf Grundlage von Eintrag und Datenschutzerklärung, kein Test, den PromptQuorum durchgeführt hat.',
        ],
        items: [
          '**Ein Modell per WLAN laden.** SmolLM2 360M ist mit 369 MB das kleinste.',
          '**Flugmodus einschalten.** Öffnen Sie einen neuen Chat und senden Sie einen Prompt; eine Antwort ohne Verbindung zeigt, dass dieses Modell ohne Netzwerk läuft, wie es der Eintrag sagt.',
          '**Datenverbrauch ansehen.** Chatten Sie eine Weile und öffnen Sie dann in den Einstellungen Ihres Telefons die Ansicht zum Datenverbrauch pro App (sie unterscheidet sich je nach Android-Version). Sie zeigt, wie viele Daten die App bewegt hat, nicht deren Inhalt.',
          '**Die lokale API ausgeschaltet lassen, wenn Sie sie nicht brauchen.** Sie hat keine Authentifizierung; aktivieren Sie sie nur in einem vertrauenswürdigen Netzwerk. Die App zeigt während des Betriebs eine Benachrichtigung.',
          '**Nach dem Test Daten löschen.** Laut Datenschutzerklärung löschen das Deinstallieren der App oder das Leeren ihres Speichers Chats, Modelle und Einstellungen.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Android-Nutzer, die eine kostenlose Offline-Chat-App mit eigener Modellwahl wünschen.** Der Import per GGUF-Link ist der wichtigste Grund, sie auszuprobieren.',
          '**Entwickler, die in einem vertrauenswürdigen Netzwerk einen Endpunkt auf dem Telefon betreiben wollen.** Die lokale API ist der andere.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Praktische Leistung.** Geschwindigkeit, Akkuverbrauch und Antwortqualität wurden nicht getestet, und niemand hat hier bestätigt, dass der Chat im Flugmodus funktioniert.',
          '**Die Laufzeitumgebung.** Der Eintrag sagt, die Modelle seien GGUF-Dateien, nennt aber die Inferenz-Engine nicht.',
          '**Lizenz und Quellcode.** Es wurde kein öffentliches Repository gefunden, daher gilt die App als nicht quelloffen; außerdem trägt jedes Modell die eigene Lizenz seines Herausgebers.',
          '**In-App-Käufe.** Die Installation ist kostenlos, und die Beschreibung nennt weder Käufe noch Werbung, doch die Karte „Datensicherheit“ nennt kein Geschäftsmodell.',
          '**Der Entwicklerkontakt.** Die Datenschutzerklärung und die Nutzungsbedingungen zeigen beide eine Platzhalter-Kontaktadresse (SUPPORT@EXAMPLE.COM); die Support-E-Mail-Adresse steht im Google-Play-Eintrag.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wesentlicher Unterschied'],
        rows: [
          {
            'App': '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            'Plattformen': 'iOS, Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Quelloffener On-Device-Chat-Client mit eigener Modellbibliothek',
          },
          {
            'App': '[Private Mind](/de/power-local-llm/private-mind-review)',
            'Plattformen': 'iOS, Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Quelloffener Offline-Chat mit Dokumenten-Q&A auf dem Gerät und Benchmarks',
          },
          {
            'App': '[ToolNeuron](/de/power-local-llm/toolneuron-review)',
            'Plattformen': 'Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Quelloffene, verschlüsselte On-Device-KI-App für Android',
          },
          {
            'App': '[Google AI Edge Gallery](/de/power-local-llm/google-ai-edge-gallery-review)',
            'Plattformen': 'iOS, Android',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            'Wesentlicher Unterschied': 'Quelloffene On-Device-App vom AI-Edge-Team von Google',
          },
          {
            'App': '[Off Grid AI](/de/power-local-llm/off-grid-ai-review)',
            'Plattformen': 'iOS, Android, Desktop',
            'Preis / Lizenz': 'Freemium / MIT (mobil)',
            'Wesentlicher Unterschied': 'Quelloffener Chat plus Bild-, Sprach- und Visionsmodelle',
          },
        ],
        note: 'Details zu Wettbewerbern ändern sich häufig; prüfen Sie aktuellen Preis, Lizenz und Plattformen jeder App in ihrem eigenen Eintrag.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist On Device LLM dasselbe wie On Device AI oder AI on Device?',
            a: 'Nein. Das sind getrennte iPhone- und Mac-Apps anderer Entwickler; diese hier ist eine Android-App mit dem Paketnamen com.ondevicellm.',
          },
          {
            q: 'Kann ich ein Modell verwenden, das nicht in der Liste steht?',
            a: 'Laut Eintrag können Sie einen direkten Link zu einem beliebigen GGUF-Modell einfügen. Ob ein bestimmtes Modell gut läuft, hängt vom Arbeitsspeicher Ihres Telefons ab, und seine Lizenz legt sein Herausgeber fest.',
          },
          {
            q: 'Läuft die App auf dem iPhone oder auf dem Desktop?',
            a: 'Ein solcher Build wurde nicht gefunden; die Website des Entwicklers beschreibt die App als KI-Chat auf dem Gerät für Android.',
          },
          {
            q: 'Gibt es eine APK von On Device LLM, und sollte ich sie manuell installieren?',
            a: 'Die Website des Entwicklers enthält keinen Download-Link, und Google Play ist die einzige offizielle Quelle, die diese Rezension gefunden hat; installieren Sie die App daher über Google Play. Eine APK von einem Drittanbieter-Spiegel lässt sich nicht dem Entwickler zuordnen, und diese Rezension deckt sie nicht ab.',
          },
          {
            q: 'Was bedeutet „ondevicellm“?',
            a: '„ondevicellm“ ist der Schluss des Android-Paketnamens com.ondevicellm, der die App bei Google Play kennzeichnet. Der Store führt die App unter dem Titel „Local LLM“.',
          },
          {
            q: 'Worin unterscheidet sich On Device LLM von PocketPal AI?',
            a: 'Beide führen GGUF-Modelle auf dem Telefon aus. Für On Device LLM wurde kein öffentliches Quellcode-Repository gefunden; die App ist nur für Android verfügbar und nennt eine optionale OpenAI-kompatible lokale API; [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) steht unter der MIT-Lizenz und läuft auf iOS und Android.',
          },
          {
            q: 'Antwortet On Device LLM auf Deutsch, Japanisch oder Koreanisch?',
            a: 'Das hängt vom Modell ab. Qwen2.5 nennt Deutsch, Japanisch und Koreanisch unter seinen unterstützten Sprachen; Llama 3.2 nennt Deutsch, aber nicht Japanisch oder Koreanisch; SmolLM2, TinyLlama und Gemma 2 sind als englischsprachige Modelle aufgeführt. Die Antwortqualität in den einzelnen Sprachen wurde hier nicht getestet.',
          },
          {
            q: 'Wie viel freien Arbeitsspeicher braucht On Device LLM?',
            a: 'Laut Eintrag je nach Modell etwa 1 bis 3 GB freien Arbeitsspeicher auf einem 64-Bit-Gerät mit Android 7.0 oder neuer; größere Modelle seien auf älteren Telefonen spürbar langsamer. SmolLM2 mit 369 MB ist das kleinste der sieben Modelle.',
          },
          {
            q: 'Wird On Device LLM noch aktualisiert?',
            a: 'Google Play nennt als letztes Update den 11. September 2026 (Version 1.0). Das liegt 102 Tage vor dem 22. Dezember 2026, daher trägt diese Seite eine Warnung wegen fehlender Pflege, bis ein neueres Update bestätigt ist.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'On Device LLM ist eine kostenlose Android-Chat-App mit klarem Offline-Versprechen, GGUF-Link-Import und lokaler API, aber sie wurde seit dem 11. September 2026 nicht aktualisiert, hat kein auffindbares öffentliches Quellcode-Repository, zeigt 1K+ Downloads, und ihre Angaben zu Offline-Betrieb und Datenschutz sind ungetestet. Sie eignet sich für Leser, die einen kleinen Assistenten ohne Konto ausprobieren und diese Risiken akzeptieren; wer einen quelloffenen, aktiv gepflegten Client möchte, sollte [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) oder [Private Mind](/de/power-local-llm/private-mind-review) vergleichen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[On Device LLM bei Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm) — Beschreibung, Versionshinweise, Aktualisierungsdatum, Download-Anzahl und Abschnitt „Datensicherheit“, geprüft am 22. Dezember 2026.',
          '[On-Device-LLM-Website](https://on-device-llm-ff80d.web.app/) — die Seite des Entwicklers, geprüft am 22. Dezember 2026.',
          '[On-Device-LLM-Datenschutzerklärung](https://on-device-llm-ff80d.web.app/privacy) — Datenverarbeitung, Analyse, Netzwerkanfragen und die lokale API; zuletzt aktualisiert am 24. August 2026.',
          '[On-Device-LLM-Nutzungsbedingungen](https://on-device-llm-ff80d.web.app/terms.html) — Lizenz, Lizenzen der Drittmodelle, lokale API, anwendbares Recht; zuletzt aktualisiert am 24. August 2026.',
          '[Qwen2.5](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct), [Llama 3.2](https://huggingface.co/meta-llama/Llama-3.2-1B-Instruct), [SmolLM2](https://huggingface.co/HuggingFaceTB/SmolLM2-360M-Instruct), [Gemma 2](https://huggingface.co/google/gemma-2-2b-it), [TinyLlama](https://huggingface.co/TinyLlama/TinyLlama-1.1B-Chat-v1.0) — Modellkarten bei Hugging Face: Sprach- und Lizenzangaben, gelesen am 22. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — ein kostenloser, quelloffener On-Device-Chat-Client für iOS und Android.',
          '[Private-Mind-Rezension](/de/power-local-llm/private-mind-review) — eine kostenlose, MIT-lizenzierte Offline-Chat-App für iPhone und Android.',
          '[ToolNeuron-Rezension](/de/power-local-llm/toolneuron-review) — eine quelloffene, verschlüsselte On-Device-KI-App für Android.',
          '[Google-AI-Edge-Gallery-Rezension](/de/power-local-llm/google-ai-edge-gallery-review) — Googles quelloffene On-Device-KI-App.',
          '[Die besten lokalen LLM-Apps für Android 2026](/de/power-local-llm/best-local-llm-apps-android-2026) — der breitere Android-Überblick.',
          '[Lokale KI auf Android 2026](/de/power-local-llm/local-ai-on-android-guide) — was auf dem Telefon möglich ist und welche Apps wir behandeln.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/on-device-llm-review-hero-es.webp',
    title: 'Análisis de On Device LLM: app de chat offline gratis para Android',
    seoTitle: 'Análisis de On Device LLM: chat de IA offline gratis',
    intro:
      'On Device LLM es una app de chat gratuita para Android que, según su ficha de Google Play y su política de privacidad, ejecuta modelos de lenguaje de pesos abiertos en el teléfono sin necesidad de cuenta. Google Play la titula «Local LLM»; es una app distinta de las apps para iPhone y Mac On Device AI y AI on Device. Este análisis refleja la ficha de la tienda y el sitio web y la política de privacidad del desarrollador, consultados el 22 de diciembre de 2026.',
    metaDescription:
      'Análisis de On Device LLM: app gratuita para Android sin código público localizado que dice ejecutar modelos abiertos offline, con GGUF y API local.',
    twitterDescription:
      'Análisis de On Device LLM: una app gratuita para Android que dice ejecutar su IA sin conexión. Lo que afirman la ficha de Google Play y la política de privacidad, en qué difieren sobre las analíticas y lo que no está verificado.',
    audience:
      'Usuarios de Android que quieren una app de chat gratuita y offline con los modelos que elijan, y que necesitan saber qué confirman las fuentes, qué no confirman y lo reciente que es el proyecto.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de On Device LLM',
    targetKeywords: [
      'opiniones app on device llm',
      'app de llm local para android',
      'llm offline android gguf',
      'ejecutar llama 3.2 en un teléfono android',
      'api local compatible con openai en android',
      'com.ondevicellm',
      'on device llm apk',
      'ondevicellm',
      'on device llm vs pocketpal',
    ],
    current_models_mentioned: ['SmolLM2 360M', 'Qwen2.5 0.5B', 'TinyLlama 1.1B', 'Llama 3.2 1B', 'Qwen2.5 1.5B', 'Gemma 2 2B', 'Llama 3.2 3B'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**Advertencia: sin actualizaciones desde el 11 de septiembre de 2026, podría estar sin mantenimiento; pruébala antes de depender de ella.** **On Device LLM es una app gratuita para Android, sin código público localizado, que dice ejecutar modelos abiertos como Llama 3.2 en el teléfono, sin cuenta.**',
    quickAnswerTop: {
      es: {
        question: '¿On Device LLM funciona de verdad sin conexión?',
        answer:
          'Según su ficha y su política de privacidad, sí: una vez descargado un modelo, el chat se ejecuta en el teléfono sin internet y el texto de los mensajes nunca se envía a ningún sitio. Esto no se probó aquí, y la app sigue conectándose a la red para descargar modelos, leer una configuración al iniciarse y enviar analíticas.',
        bullets: [
          'Gratis en [Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm), para Android 7.0 o posterior de 64 bits.',
          'Siete modelos integrados, o un enlace pegado a cualquier archivo GGUF.',
          'Una API opcional compatible con OpenAI para otros dispositivos de tu red.',
          'Sin actualizaciones desde el 11 de septiembre de 2026, por lo que se aplica una advertencia de falta de mantenimiento.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: '¿Qué es On Device LLM?', anchor: 'what-is-on-device-llm' },
      { label: 'Cómo obtenerla', anchor: 'get-it' },
      { label: 'Funciones confirmadas por las fuentes', anchor: 'key-features' },
      { label: 'Modelos integrados: licencias e idiomas', anchor: 'models-languages' },
      { label: 'Privacidad y uso de la red', anchor: 'privacy' },
      { label: 'Cómo comprobar el modo sin conexión', anchor: 'check-offline' },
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
            text: 'On Device LLM es una app para Android sin código público localizado que, según su desarrollador, ejecuta modelos de lenguaje de pesos abiertos en el teléfono sin cuenta y sin anuncios, y sin servidor para el chat en sí.',
          },
          {
            type: 'plain-terms',
            text: 'La instalas desde Google Play, descargas uno de los siete modelos (o pegas un enlace a tu propio archivo GGUF) y chateas con él; el desarrollador no nombra el software que ejecuta los modelos.',
          },
        ],
        items: [
          'Desarrollador: Raushan kumar Pandey, India, según figura en Google Play; la página de la tienda muestra además la firma «Feather AI».',
          'Antigüedad y alcance: la primera versión es la 1.0, actualizada por última vez el 11 de septiembre de 2026, y Google Play muestra ahora más de 1000 descargas, así que todavía hay poco historial.',
          'Plataforma: Android 7.0 o posterior en dispositivos de 64 bits, solo a través de Google Play; no se encontró ninguna versión para iPhone, escritorio ni web.',
          'Mantenimiento: la última actualización tiene 102 días a 22 de diciembre de 2026, más allá del umbral de tres meses, por lo que se aplica una advertencia de falta de mantenimiento.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Este análisis se basa en la ficha de Google Play y en el sitio web y la política de privacidad del desarrollador, consultados el 22 de diciembre de 2026. No se hizo ningún uso práctico, prueba comparativa ni inspección de la red.',
          },
        ],
      },
      overview: {
        id: 'what-is-on-device-llm',
        title: '¿Qué es On Device LLM?',
        content: [
          '**On Device LLM es una app de chat para Android que, según su ficha de Google Play, responde a los prompts con modelos de pesos abiertos que se ejecutan en el teléfono en lugar de en un servicio en la nube.** La ficha se titula «Local LLM», mientras que el sitio web y la política de privacidad del desarrollador la llaman «local LLM» y la describen como un chat de IA en el dispositivo para Android; este análisis usa «On Device LLM» para distinguirla de las apps para iPhone y Mac [On Device AI](/es/power-local-llm/on-device-ai-review) y [AI on Device](/es/power-local-llm/ai-on-device-review), que tienen otro desarrollador, otra plataforma y otro nombre de paquete.',
          'La ficha nombra como desarrollador a Raushan kumar Pandey, en la India; el paquete de Android es com.ondevicellm. La app se publica solo en Google Play.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerla',
        content: [
          '**On Device LLM se instala desde Google Play como cualquier otra app de Android; no hace falta terminal ni cuenta.** La primera descarga de un modelo ocupa 369 MB o más, así que el primer uso necesita conexión y espacio libre.',
        ],
        columns: ['Plataforma', 'Dónde obtenerla'],
        rows: [
          {
            'Plataforma': 'Android',
            'Dónde obtenerla': '[Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm) (instalación gratuita, Android 7.0 o posterior de 64 bits)',
          },
          {
            'Plataforma': 'Sitio web',
            'Dónde obtenerla': '[on-device-llm-ff80d.web.app](https://on-device-llm-ff80d.web.app/) (sitio del desarrollador solo con páginas legales)',
          },
          {
            'Plataforma': 'Política de privacidad',
            'Dónde obtenerla': '[Política de privacidad](https://on-device-llm-ff80d.web.app/privacy) (última actualización: 24 de agosto de 2026)',
          },
        ],
        note: 'Versión revisada: 1.0, que Google Play muestra con última actualización el 11 de septiembre de 2026 (el 22 de diciembre de 2026 no figuraba ninguna más reciente); las notas de la versión la llaman la primera versión. La ficha no nombra ningún repositorio de código fuente.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada elemento siguiente procede de la descripción de Google Play o de la política de privacidad.**',
        ],
        items: [
          '**Siete modelos integrados.** SmolLM2 360M, Qwen2.5 0.5B, TinyLlama 1.1B, Llama 3.2 1B, Qwen2.5 1.5B, Gemma 2 2B y Llama 3.2 3B, cada uno con su tamaño de descarga visible antes de decidirte; se puede cambiar de modelo sin salir del chat.',
          '**Tus propios modelos.** Puedes pegar un enlace directo a cualquier archivo GGUF.',
          '**Chats guardados.** Las conversaciones se guardan en una base de datos del dispositivo, los títulos los escribe el modelo, el markdown y los bloques de código se muestran con copia en un toque, y se pueden borrar todos los chats a la vez.',
          '**API local opcional.** Un endpoint HTTP compatible con OpenAI en el puerto 11434 permite que curl, el SDK de Python o tus propios scripts usen el modelo del teléfono por Wi-Fi o USB, con streaming. Viene desactivado por defecto y muestra una notificación mientras está activo.',
          '**Requisitos.** La ficha indica aproximadamente de 1 a 3 GB de RAM libre según el modelo, y dice que los modelos más grandes son notablemente más lentos en teléfonos antiguos.',
          '**Funcionamiento sin conexión.** La descripción dice que la app sigue funcionando con el teléfono en modo avión; el modelo más pequeño, SmolLM2 360M, es una descarga de 369 MB.',
        ],
        note: 'La descripción de la tienda y la política de privacidad coinciden en estos puntos. La compilación instalada es la que tiene la última palabra.',
      },
      models: {
        id: 'models-languages',
        title: 'Modelos integrados: licencias e idiomas',
        content: [
          '**De los siete modelos integrados, solo Qwen2.5 incluye chino, japonés y coreano entre sus idiomas compatibles; Llama 3.2 incluye alemán, francés, español y portugués, pero no japonés ni coreano.** La tabla combina los nombres de licencia de los términos del servicio del desarrollador con las menciones de idiomas de la ficha de cada editor, leídas el 22 de diciembre de 2026.',
        ],
        columns: ['Modelo', 'Licencia (términos)', 'Idiomas (ficha del modelo)'],
        rows: [
          {
            'Modelo': 'SmolLM2 360M',
            'Licencia (términos)': 'Apache 2.0',
            'Idiomas (ficha del modelo)': 'Sobre todo inglés',
          },
          {
            'Modelo': 'Qwen2.5 0.5B, 1.5B',
            'Licencia (términos)': 'Apache 2.0',
            'Idiomas (ficha del modelo)': '29+, incl. chino, japonés, coreano, alemán',
          },
          {
            'Modelo': 'TinyLlama 1.1B',
            'Licencia (términos)': 'Apache 2.0',
            'Idiomas (ficha del modelo)': 'Inglés (etiqueta de idioma de la ficha)',
          },
          {
            'Modelo': 'Llama 3.2 1B, 3B',
            'Licencia (términos)': 'Llama 3.2 Community License',
            'Idiomas (ficha del modelo)': 'Inglés, alemán, francés, español + 4 más',
          },
          {
            'Modelo': 'Gemma 2 2B',
            'Licencia (términos)': 'Gemma Terms of Use',
            'Idiomas (ficha del modelo)': 'Inglés',
          },
        ],
        note: 'Llama 3.2 admite oficialmente inglés, alemán, francés, italiano, portugués, hindi, español y tailandés. Un modelo puede responder en otros idiomas, pero el editor no los lista. La ficha no dice qué versión o cuantización de cada modelo incluye la app; cómo se comportan en esta app y en tu idioma no se probó.',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y uso de la red',
        content: [
          '**Según la política de privacidad, los mensajes y las respuestas se quedan en una base de datos privada del dispositivo y ningún prompt se envía nunca a un servidor.** No hay cuenta, y la ficha dice que no hay anuncios. La sección Seguridad de los datos de Google Play dice «No data collected» y «No data shared with third parties».',
          'La política es más detallada que esa tarjeta. Dice que la app usa Google Firebase Analytics para registrar eventos anónimos: nombres de eventos, el nombre del modelo, la longitud del mensaje en caracteres (no el texto), duraciones, un identificador anónimo de la instancia de la app e información estándar del dispositivo. También enumera las descargas de modelos desde el host que elijas (por defecto huggingface.co) y una consulta de solo lectura a Google Cloud Firestore al iniciar la app para obtener el catálogo de modelos y comprobar actualizaciones. La propia descripción de Play dice «Anonymous usage analytics only, never message content» (solo analíticas de uso anónimas, nunca el contenido de los mensajes), así que en analíticas solo la tarjeta de seguridad de los datos difiere de la política, y la política es la fuente más completa.',
          'La API local opcional no tiene autenticación: la política dice que cualquier dispositivo de tu red que pueda llegar al teléfono puede enviar prompts y leer las respuestas, y recomienda activarla solo en redes de confianza.',
          'Los [términos del servicio](https://on-device-llm-ff80d.web.app/terms.html), actualizados por última vez el 24 de agosto de 2026, añaden que la app se ofrece «tal cual» y puede cambiar o dejar de ofrecerse en cualquier momento, y que cada modelo descargado lleva la licencia de su editor. Dicen que el desarrollador no puede supervisar ni filtrar lo que se genera en tu dispositivo y piden no exponer la API local en una red en la que no confíes. Se rigen por la ley de la India.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'No se encontró código fuente público, por lo que ninguna de estas afirmaciones se puede comprobar en el código, y PromptQuorum no ha auditado el tráfico de red. Quien maneje material confidencial debería verificar el comportamiento en su propio dispositivo primero.',
          },
        ],
      },
      checkOffline: {
        id: 'check-offline',
        title: 'Cómo comprobar el modo sin conexión en tu teléfono',
        content: [
          '**El funcionamiento sin conexión se puede probar en tu propio teléfono en pocos minutos, sin herramientas adicionales.** Estos pasos son una sugerencia basada en la ficha y la política, no una prueba realizada por PromptQuorum.',
        ],
        items: [
          '**Descarga un modelo con Wi-Fi.** SmolLM2 360M es el más pequeño, con 369 MB.',
          '**Activa el modo avión.** Abre un chat nuevo y envía un mensaje; una respuesta sin conexión demuestra que este modelo funciona sin red, como dice la ficha.',
          '**Revisa el uso de datos.** Conversa un rato y abre después la pantalla de uso de datos por app en los Ajustes del teléfono (varía según la versión de Android). Muestra cuántos datos movió la app, no su contenido.',
          '**Deja la API local desactivada si no la necesitas.** No tiene autenticación, así que actívala solo en una red de confianza; la app muestra una notificación mientras funciona.',
          '**Borra tus datos tras la prueba.** Según la política, desinstalar la app o borrar su almacenamiento elimina los chats, los modelos y los ajustes.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Android que quieren una app de chat gratuita y offline con los modelos que elijan.** La importación de enlaces GGUF es el principal motivo para probarla.',
          '**Desarrolladores que quieren un endpoint alojado en el teléfono dentro de una red de confianza.** La API local es el otro.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Rendimiento en la práctica.** No se probaron la velocidad, el consumo de batería ni la calidad de las respuestas, y nadie aquí confirmó que el chat funcione en modo avión.',
          '**El motor de ejecución.** La ficha dice que los modelos son archivos GGUF, pero no nombra el motor de inferencia.',
          '**Licencia y código fuente.** No se encontró ningún repositorio público, por lo que la app se trata como de código cerrado; además, cada modelo lleva la licencia de su propio editor.',
          '**Compras dentro de la app.** La instalación es gratuita y la descripción no menciona compras ni anuncios, pero la tarjeta de Seguridad de los datos no indica un modelo de negocio.',
          '**El contacto del desarrollador.** La política de privacidad y los términos del servicio muestran una dirección de contacto de relleno (SUPPORT@EXAMPLE.COM); el correo de soporte está en la ficha de Google Play.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          {
            'App': '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            'Plataformas': 'iOS, Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Cliente de chat en el dispositivo de código abierto con su propia biblioteca de modelos',
          },
          {
            'App': '[Private Mind](/es/power-local-llm/private-mind-review)',
            'Plataformas': 'iOS, Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Chat offline de código abierto con preguntas sobre documentos en el dispositivo y pruebas comparativas',
          },
          {
            'App': '[ToolNeuron](/es/power-local-llm/toolneuron-review)',
            'Plataformas': 'Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'App de IA en el dispositivo, de código abierto y cifrada, para Android',
          },
          {
            'App': '[Google AI Edge Gallery](/es/power-local-llm/google-ai-edge-gallery-review)',
            'Plataformas': 'iOS, Android',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia clave': 'App de código abierto en el dispositivo del equipo de AI Edge de Google',
          },
          {
            'App': '[Off Grid AI](/es/power-local-llm/off-grid-ai-review)',
            'Plataformas': 'iOS, Android, escritorio',
            'Precio / licencia': 'Freemium / MIT (móvil)',
            'Diferencia clave': 'Chat de código abierto con modelos de visión, imagen y voz',
          },
        ],
        note: 'Los detalles de los competidores cambian con frecuencia; confirma el precio, la licencia y las plataformas actuales de cada app en su propia ficha.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿On Device LLM es lo mismo que On Device AI o AI on Device?',
            a: 'No. Esas son apps distintas para iPhone y Mac de otros desarrolladores; esta es una app para Android con el nombre de paquete com.ondevicellm.',
          },
          {
            q: '¿Puedo usar un modelo que no está en la lista?',
            a: 'La ficha dice que puedes pegar un enlace directo a cualquier modelo GGUF. Que un modelo concreto funcione bien depende de la RAM de tu teléfono, y su licencia la fija su editor.',
          },
          {
            q: '¿Funciona en iPhone o en el escritorio?',
            a: 'No se encontró ninguna versión así; el sitio web del desarrollador la describe como un chat de IA en el dispositivo para Android.',
          },
          {
            q: '¿Existe un APK de On Device LLM y conviene instalarlo manualmente?',
            a: 'El sitio web del desarrollador no tiene enlace de descarga y Google Play es la única fuente oficial que encontró este análisis, así que instala la app desde Google Play. Un APK de un espejo de terceros no se puede vincular con el desarrollador y nada de este análisis lo cubre.',
          },
          {
            q: '¿Qué significa «ondevicellm»?',
            a: '«ondevicellm» es el final del nombre de paquete de Android com.ondevicellm, que identifica la app en Google Play. La tienda la muestra con el título «Local LLM».',
          },
          {
            q: '¿En qué se diferencia On Device LLM de PocketPal AI?',
            a: 'Ambas ejecutan modelos GGUF en el teléfono. De On Device LLM no se encontró un repositorio de código público; es solo para Android y anuncia una API local compatible con OpenAI opcional; [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) tiene licencia MIT y está disponible para iOS y Android.',
          },
          {
            q: '¿On Device LLM responde en alemán, japonés o coreano?',
            a: 'Depende del modelo. Qwen2.5 incluye alemán, japonés y coreano entre sus idiomas compatibles; Llama 3.2 incluye alemán pero no japonés ni coreano; SmolLM2, TinyLlama y Gemma 2 figuran como modelos en inglés. La calidad de las respuestas en cada idioma no se probó aquí.',
          },
          {
            q: '¿Cuánta RAM libre necesita On Device LLM?',
            a: 'La ficha indica aproximadamente de 1 a 3 GB de RAM libre según el modelo, en un dispositivo de 64 bits con Android 7.0 o posterior, y señala que los modelos grandes son notablemente más lentos en teléfonos antiguos. SmolLM2, de 369 MB, es el más pequeño de los siete.',
          },
          {
            q: '¿Se sigue actualizando On Device LLM?',
            a: 'Google Play indica como última actualización el 11 de septiembre de 2026 (versión 1.0), 102 días antes del 22 de diciembre de 2026; por eso esta página lleva una advertencia de falta de mantenimiento hasta que se verifique una actualización más reciente.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'On Device LLM es una app de chat gratuita para Android con un planteamiento claro sin conexión, importación de enlaces GGUF y una API local, pero no recibe actualizaciones desde el 11 de septiembre de 2026, no tiene un repositorio de código público localizado, muestra más de 1000 descargas, y sus afirmaciones sobre el funcionamiento sin conexión y la privacidad no se han probado. Encaja con quien quiera probar un asistente pequeño y sin cuenta y acepte esos riesgos; quien busque un cliente de código abierto y mantenido activamente debería comparar [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) o [Private Mind](/es/power-local-llm/private-mind-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[On Device LLM en Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm) — descripción, notas de la versión, fecha de actualización, número de descargas y sección Seguridad de los datos, consultado el 22 de diciembre de 2026.',
          '[Sitio web de On Device LLM](https://on-device-llm-ff80d.web.app/) — el sitio del desarrollador, consultado el 22 de diciembre de 2026.',
          '[Política de privacidad de On Device LLM](https://on-device-llm-ff80d.web.app/privacy) — tratamiento de datos, analíticas, solicitudes de red y la API local; última actualización: 24 de agosto de 2026.',
          '[Términos del servicio de On Device LLM](https://on-device-llm-ff80d.web.app/terms.html) — licencia, licencias de los modelos de terceros, API local, ley aplicable; actualizados por última vez el 24 de agosto de 2026.',
          '[Qwen2.5](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct), [Llama 3.2](https://huggingface.co/meta-llama/Llama-3.2-1B-Instruct), [SmolLM2](https://huggingface.co/HuggingFaceTB/SmolLM2-360M-Instruct), [Gemma 2](https://huggingface.co/google/gemma-2-2b-it), [TinyLlama](https://huggingface.co/TinyLlama/TinyLlama-1.1B-Chat-v1.0) — fichas de modelo de Hugging Face: menciones de idiomas y licencias, leídas el 22 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — un cliente de chat en el dispositivo gratuito y de código abierto para iOS y Android.',
          '[Análisis de Private Mind](/es/power-local-llm/private-mind-review) — una app de chat offline gratuita y con licencia MIT para iPhone y Android.',
          '[Análisis de ToolNeuron](/es/power-local-llm/toolneuron-review) — una app de IA en el dispositivo, de código abierto y cifrada, para Android.',
          '[Análisis de Google AI Edge Gallery](/es/power-local-llm/google-ai-edge-gallery-review) — la app de IA en el dispositivo de código abierto de Google.',
          '[Las mejores apps de LLM locales para Android en 2026](/es/power-local-llm/best-local-llm-apps-android-2026) — el resumen más amplio para Android.',
          '[IA local en Android en 2026](/es/power-local-llm/local-ai-on-android-guide) — qué es posible en un teléfono y las apps que cubrimos.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/on-device-llm-review-hero-fr.webp',
    title: 'Avis On Device LLM : appli de chat IA gratuite hors ligne pour Android',
    seoTitle: 'Avis On Device LLM : chat IA gratuit hors ligne Android',
    intro:
      'On Device LLM est une application de chat gratuite pour Android qui, selon sa fiche Google Play et sa politique de confidentialité, exécute des modèles de langage à poids ouverts sur le téléphone, sans compte. Google Play l\'intitule « Local LLM » ; c\'est une autre application que les applications iPhone et Mac On Device AI et AI on Device. Cet avis reflète la fiche de la boutique ainsi que le site web et la politique de confidentialité du développeur, consultés le 22 décembre 2026.',
    metaDescription:
      'Avis On Device LLM : appli Android gratuite, sans code public trouvé, qui dit exécuter des modèles ouverts hors ligne, avec import GGUF et API locale.',
    twitterDescription:
      'Avis On Device LLM : une appli Android gratuite dont l\'IA fonctionnerait hors ligne. Ce que disent la fiche Google Play et la politique de confidentialité, leurs écarts sur l\'analytique et ce qui n\'est pas vérifié.',
    audience:
      'Utilisateurs d\'Android qui veulent une application de chat gratuite et hors ligne avec le choix de leurs propres modèles, et qui ont besoin de savoir ce que les sources confirment, ce qu\'elles ne confirment pas et à quel point le projet est récent.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis On Device LLM',
    targetKeywords: [
      'avis application on device llm',
      'application llm local android',
      'llm hors ligne android gguf',
      'exécuter llama 3.2 sur téléphone android',
      'api locale compatible openai android',
      'com.ondevicellm',
      'on device llm apk',
      'ondevicellm',
      'on device llm vs pocketpal',
    ],
    current_models_mentioned: ['SmolLM2 360M', 'Qwen2.5 0.5B', 'TinyLlama 1.1B', 'Llama 3.2 1B', 'Qwen2.5 1.5B', 'Gemma 2 2B', 'Llama 3.2 3B'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**Avertissement : aucune mise à jour depuis le 11 septembre 2026, peut-être plus maintenue ; testez-la avant de vous y fier.** **On Device LLM est une application Android gratuite, sans code public trouvé, qui affirme exécuter des modèles ouverts comme Llama 3.2 sur le téléphone, sans compte.**',
    quickAnswerTop: {
      fr: {
        question: 'On Device LLM fonctionne-t-elle vraiment hors ligne ?',
        answer:
          'Selon sa fiche et sa politique de confidentialité, oui : une fois un modèle téléchargé, le chat s\'exécute sur le téléphone sans internet, et le texte des messages n\'est envoyé nulle part. Cela n\'a pas été testé ici, et l\'application contacte tout de même le réseau pour télécharger les modèles, lire une configuration au démarrage et envoyer des données d\'analytique.',
        bullets: [
          'Gratuite sur [Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm), pour Android 7.0 ou version ultérieure en 64 bits.',
          'Sept modèles intégrés, ou un lien collé vers n\'importe quel fichier GGUF.',
          'Une API facultative compatible OpenAI pour d\'autres appareils de votre réseau.',
          'Aucune mise à jour depuis le 11 septembre 2026 : un avertissement de non-maintenance s\'applique.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu\'est-ce que On Device LLM ?', anchor: 'what-is-on-device-llm' },
      { label: 'Où la télécharger', anchor: 'get-it' },
      { label: 'Fonctions confirmées par les sources', anchor: 'key-features' },
      { label: 'Modèles intégrés : licences et langues', anchor: 'models-languages' },
      { label: 'Confidentialité et usage du réseau', anchor: 'privacy' },
      { label: 'Vérifier soi-même le mode hors ligne', anchor: 'check-offline' },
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
            text: 'On Device LLM est une application Android dont aucun code source public n\'a été trouvé et qui, selon son développeur, exécute des modèles de langage à poids ouverts sur le téléphone, sans compte ni publicité, et sans serveur pour le chat lui-même.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l\'installez depuis Google Play, téléchargez l\'un des sept modèles (ou collez un lien vers votre propre fichier GGUF) et discutez avec lui ; le développeur ne nomme pas le logiciel qui exécute les modèles.',
          },
        ],
        items: [
          'Développeur : Raushan kumar Pandey, Inde, tel qu\'indiqué sur Google Play ; la page de la boutique affiche aussi la mention « Feather AI ».',
          'Ancienneté et audience : la première version est la 1.0, mise à jour pour la dernière fois le 11 septembre 2026, et Google Play affiche désormais plus de 1 000 téléchargements ; l\'historique reste donc très mince.',
          'Plateforme : Android 7.0 ou version ultérieure sur appareils 64 bits, uniquement via Google Play ; aucune version pour iPhone, ordinateur ou web n\'a été trouvée.',
          'Maintenance : la dernière mise à jour date de 102 jours au 22 décembre 2026, au-delà du seuil de trois mois ; un avertissement de non-maintenance s\'applique donc.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis se fonde sur la fiche Google Play ainsi que sur le site web et la politique de confidentialité du développeur, consultés le 22 décembre 2026. Aucune utilisation pratique, aucun benchmark ni aucune inspection du réseau n\'ont été réalisés.',
          },
        ],
      },
      overview: {
        id: 'what-is-on-device-llm',
        title: 'Qu\'est-ce que On Device LLM ?',
        content: [
          '**On Device LLM est une application de chat pour Android qui, selon sa fiche Google Play, répond aux requêtes avec des modèles à poids ouverts exécutés sur le téléphone plutôt que par un service cloud.** La fiche s\'intitule « Local LLM », tandis que le site web et la politique de confidentialité du développeur parlent de « local LLM » et décrivent un chat IA sur l\'appareil pour Android ; cet avis emploie « On Device LLM » pour la distinguer des applications iPhone et Mac [On Device AI](/fr/power-local-llm/on-device-ai-review) et [AI on Device](/fr/power-local-llm/ai-on-device-review), dont le développeur, la plateforme et le nom de paquet sont différents.',
          'La fiche désigne comme développeur Raushan kumar Pandey, en Inde ; le paquet Android est com.ondevicellm. L\'application n\'est publiée que sur Google Play.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où la télécharger',
        content: [
          '**On Device LLM s\'installe depuis Google Play comme n\'importe quelle autre application Android ; ni terminal ni compte ne sont nécessaires.** Le premier téléchargement de modèle pèse 369 Mo ou plus : le premier lancement exige donc une connexion et de l\'espace de stockage libre.',
        ],
        columns: ['Plateforme', 'Où la trouver'],
        rows: [
          {
            'Plateforme': 'Android',
            'Où la trouver': '[Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm) (installation gratuite, Android 7.0 ou version ultérieure en 64 bits)',
          },
          {
            'Plateforme': 'Site web',
            'Où la trouver': '[on-device-llm-ff80d.web.app](https://on-device-llm-ff80d.web.app/) (site du développeur, pages juridiques uniquement)',
          },
          {
            'Plateforme': 'Politique de confidentialité',
            'Où la trouver': '[Politique de confidentialité](https://on-device-llm-ff80d.web.app/privacy) (dernière mise à jour le 24 août 2026)',
          },
        ],
        note: 'Version examinée : 1.0, affichée sur Google Play avec une dernière mise à jour le 11 septembre 2026 (aucune mise à jour plus récente n\'était listée le 22 décembre 2026) ; les notes de version parlent d\'une première version. La fiche ne cite aucun dépôt de code source.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque élément ci-dessous provient de la description Google Play ou de la politique de confidentialité.**',
        ],
        items: [
          '**Sept modèles intégrés.** SmolLM2 360M, Qwen2.5 0.5B, TinyLlama 1.1B, Llama 3.2 1B, Qwen2.5 1.5B, Gemma 2 2B et Llama 3.2 3B, chacun affichant sa taille de téléchargement avant que vous vous engagiez ; on peut changer de modèle sans quitter la conversation.',
          '**Vos propres modèles.** Vous pouvez coller un lien direct vers n\'importe quel fichier GGUF.',
          '**Conversations enregistrées.** Les conversations sont stockées dans une base de données sur l\'appareil, les titres sont rédigés par le modèle, le markdown et les blocs de code s\'affichent avec copie en un geste, et toutes les conversations peuvent être effacées d\'un coup.',
          '**API locale facultative.** Un point d\'accès HTTP compatible OpenAI sur le port 11434 permet à curl, au SDK Python ou à vos propres scripts d\'utiliser le modèle du téléphone via le Wi-Fi ou l\'USB, avec streaming. Il est désactivé par défaut et affiche une notification lorsqu\'il est actif.',
          '**Configuration requise.** La fiche indique environ 1 à 3 Go de RAM libre selon le modèle, et précise que les grands modèles sont nettement plus lents sur les téléphones anciens.',
          '**Fonctionnement hors ligne.** La description indique que l\'appli continue de fonctionner en mode avion ; le plus petit modèle, SmolLM2 360M, représente un téléchargement de 369 Mo.',
        ],
        note: 'La description de la boutique et la politique de confidentialité concordent sur ces points. La build installée fait foi.',
      },
      models: {
        id: 'models-languages',
        title: 'Modèles intégrés : licences et langues',
        content: [
          '**Sur les sept modèles intégrés, seul Qwen2.5 cite le chinois, le japonais et le coréen parmi ses langues prises en charge ; Llama 3.2 cite l\'allemand, le français, l\'espagnol et le portugais, mais ni le japonais ni le coréen.** Le tableau associe les noms de licence des conditions d\'utilisation du développeur aux mentions de langues de la fiche de modèle de chaque éditeur, lues le 22 décembre 2026.',
        ],
        columns: ['Modèle', 'Licence (conditions)', 'Langues (fiche de modèle)'],
        rows: [
          {
            'Modèle': 'SmolLM2 360M',
            'Licence (conditions)': 'Apache 2.0',
            'Langues (fiche de modèle)': 'Surtout l\'anglais',
          },
          {
            'Modèle': 'Qwen2.5 0.5B, 1.5B',
            'Licence (conditions)': 'Apache 2.0',
            'Langues (fiche de modèle)': '29+, dont chinois, japonais, coréen, allemand',
          },
          {
            'Modèle': 'TinyLlama 1.1B',
            'Licence (conditions)': 'Apache 2.0',
            'Langues (fiche de modèle)': 'Anglais (étiquette de langue de la fiche)',
          },
          {
            'Modèle': 'Llama 3.2 1B, 3B',
            'Licence (conditions)': 'Llama 3.2 Community License',
            'Langues (fiche de modèle)': 'Anglais, allemand, français, espagnol + 4 autres',
          },
          {
            'Modèle': 'Gemma 2 2B',
            'Licence (conditions)': 'Gemma Terms of Use',
            'Langues (fiche de modèle)': 'Anglais',
          },
        ],
        note: 'Llama 3.2 prend officiellement en charge l\'anglais, l\'allemand, le français, l\'italien, le portugais, l\'hindi, l\'espagnol et le thaï. Un modèle peut répondre dans d\'autres langues, mais l\'éditeur ne les liste pas. La fiche ne précise pas quelle version ou quantification de chaque modèle l\'appli embarque ; leur comportement dans cette appli et dans votre langue n\'a pas été testé.',
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et usage du réseau',
        content: [
          '**Selon la politique de confidentialité, les messages et les réponses restent dans une base de données privée sur l\'appareil, et aucune requête n\'est jamais envoyée à un serveur.** Il n\'y a pas de compte, et la fiche indique l\'absence de publicité. La section Sécurité des données de Google Play affiche « Aucune donnée collectée » et « Aucune donnée partagée avec des tiers ».',
          'La politique est plus détaillée que cette fiche. Elle indique que l\'application utilise Google Firebase Analytics pour enregistrer des événements anonymes : noms d\'événements, nom du modèle, longueur des messages en caractères (et non le texte), durées, identifiant anonyme d\'instance de l\'application et informations standard sur l\'appareil. Elle mentionne aussi les téléchargements de modèles depuis l\'hôte que vous sélectionnez (par défaut huggingface.co) et une requête Google Cloud Firestore en lecture seule au démarrage, pour le catalogue de modèles et la recherche de mises à jour. La description Play elle-même indique « Anonymous usage analytics only, never message content » (analytique d\'usage anonyme uniquement, jamais le contenu des messages) : sur l\'analytique, seule la fiche Sécurité des données diffère de la politique, qui reste la source la plus complète.',
          'L\'API locale facultative n\'a aucune authentification : selon la politique, tout appareil de votre réseau qui peut joindre le téléphone peut envoyer des requêtes et lire les réponses, et elle recommande de ne l\'activer que sur des réseaux de confiance.',
          'Les [conditions d\'utilisation](https://on-device-llm-ff80d.web.app/terms.html), mises à jour pour la dernière fois le 24 août 2026, ajoutent que l\'appli est fournie « en l\'état » et peut être modifiée ou arrêtée à tout moment, et que chaque modèle téléchargé relève de la licence de son éditeur. Le développeur indique ne pouvoir ni surveiller ni filtrer les contenus générés sur votre appareil, et demande de ne pas exposer l\'API locale sur un réseau auquel vous ne faites pas confiance. Elles sont régies par le droit indien.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Aucun code source public n\'ayant été trouvé, aucune de ces affirmations ne peut être vérifiée dans le code, et PromptQuorum n\'a pas audité le trafic réseau. Quiconque traite des documents confidentiels devrait d\'abord vérifier le comportement sur son propre appareil.',
          },
        ],
      },
      checkOffline: {
        id: 'check-offline',
        title: 'Comment vérifier le mode hors ligne sur votre téléphone',
        content: [
          '**Le fonctionnement hors ligne peut s\'essayer sur votre propre téléphone en quelques minutes, sans outil supplémentaire.** Ces étapes sont une suggestion fondée sur la fiche et la politique de confidentialité, pas un test réalisé par PromptQuorum.',
        ],
        items: [
          '**Téléchargez un modèle en Wi-Fi.** SmolLM2 360M est le plus petit, avec 369 Mo.',
          '**Activez le mode avion.** Ouvrez une nouvelle conversation et envoyez une requête ; une réponse sans connexion montre que ce modèle fonctionne sans réseau, comme l\'indique la fiche.',
          '**Contrôlez la consommation de données.** Discutez un moment, puis ouvrez l\'écran de consommation de données par appli dans les réglages de votre téléphone (il varie selon la version d\'Android). Il montre le volume de données échangé par l\'appli, pas leur contenu.',
          '**Laissez l\'API locale désactivée si vous n\'en avez pas besoin.** Elle n\'a pas d\'authentification ; n\'activez-la que sur un réseau de confiance. L\'appli affiche une notification pendant son fonctionnement.',
          '**Effacez vos données après le test.** Selon la politique de confidentialité, désinstaller l\'appli ou vider son stockage supprime les conversations, les modèles et les réglages.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui elle convient',
        items: [
          '**Les utilisateurs d\'Android qui veulent une application de chat gratuite et hors ligne avec le choix de leurs propres modèles.** L\'import par lien GGUF est la principale raison de l\'essayer.',
          '**Les développeurs qui veulent un point d\'accès hébergé sur un téléphone, dans un réseau de confiance.** L\'API locale en est l\'autre.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n\'avons pas pu vérifier',
        items: [
          '**Performances en pratique.** La vitesse, la consommation de batterie et la qualité des réponses n\'ont pas été testées, et personne ici n\'a confirmé que le chat fonctionne en mode avion.',
          '**Le moteur d\'exécution.** La fiche indique que les modèles sont des fichiers GGUF mais ne nomme pas le moteur d\'inférence.',
          '**Licence et code source.** Aucun dépôt public n\'a été trouvé ; l\'application est donc considérée comme à code source fermé, et chaque modèle porte aussi sa propre licence, définie par son éditeur.',
          '**Achats intégrés.** L\'installation est gratuite et la description ne mentionne ni achats ni publicité, mais la fiche Sécurité des données n\'indique aucun modèle économique.',
          '**Le contact du développeur.** La politique de confidentialité et les conditions d\'utilisation affichent toutes deux une adresse de contact fictive (SUPPORT@EXAMPLE.COM) ; l\'e-mail d\'assistance figure sur la fiche Google Play.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence clé'],
        rows: [
          {
            'Application': '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            'Plateformes': 'iOS, Android',
            'Prix / licence': 'Gratuite / MIT',
            'Différence clé': 'Client de chat open source sur l\'appareil, avec sa propre bibliothèque de modèles',
          },
          {
            'Application': '[Private Mind](/fr/power-local-llm/private-mind-review)',
            'Plateformes': 'iOS, Android',
            'Prix / licence': 'Gratuite / MIT',
            'Différence clé': 'Chat hors ligne open source avec Q&R sur documents sur l\'appareil et benchmarks',
          },
          {
            'Application': '[ToolNeuron](/fr/power-local-llm/toolneuron-review)',
            'Plateformes': 'Android',
            'Prix / licence': 'Gratuite / MIT',
            'Différence clé': 'Application d\'IA open source et chiffrée sur l\'appareil pour Android',
          },
          {
            'Application': '[Google AI Edge Gallery](/fr/power-local-llm/google-ai-edge-gallery-review)',
            'Plateformes': 'iOS, Android',
            'Prix / licence': 'Gratuite / Apache 2.0',
            'Différence clé': 'Application open source sur l\'appareil de l\'équipe Google AI Edge',
          },
          {
            'Application': '[Off Grid AI](/fr/power-local-llm/off-grid-ai-review)',
            'Plateformes': 'iOS, Android, ordinateur',
            'Prix / licence': 'Freemium / MIT (mobile)',
            'Différence clé': 'Chat open source avec modèles de vision, d\'image et de voix',
          },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez le prix, la licence et les plateformes actuels de chaque application sur sa propre fiche.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'On Device LLM est-elle la même chose que On Device AI ou AI on Device ?',
            a: 'Non. Ce sont des applications distinctes pour iPhone et Mac, éditées par d\'autres développeurs ; celle-ci est une application Android dont le nom de paquet est com.ondevicellm.',
          },
          {
            q: 'Puis-je utiliser un modèle qui ne figure pas dans la liste ?',
            a: 'La fiche indique que vous pouvez coller un lien direct vers n\'importe quel modèle GGUF. Le bon fonctionnement d\'un modèle donné dépend de la RAM de votre téléphone, et sa licence est fixée par son éditeur.',
          },
          {
            q: 'Fonctionne-t-elle sur iPhone ou sur ordinateur ?',
            a: 'Aucune version de ce type n\'a été trouvée ; le site du développeur la présente comme un chat IA sur l\'appareil pour Android.',
          },
          {
            q: 'Existe-t-il un APK d\'On Device LLM, et faut-il l\'installer manuellement ?',
            a: 'Le site du développeur ne propose aucun lien de téléchargement, et Google Play est la seule source officielle trouvée par cet avis ; installez donc l\'appli depuis Google Play. Un APK issu d\'un miroir tiers ne peut pas être rattaché au développeur, et rien dans cet article ne le couvre.',
          },
          {
            q: 'Que signifie « ondevicellm » ?',
            a: '« ondevicellm » est la fin du nom de paquet Android com.ondevicellm, qui identifie l\'appli sur Google Play. La boutique la présente sous le titre « Local LLM ».',
          },
          {
            q: 'En quoi On Device LLM diffère-t-elle de PocketPal AI ?',
            a: 'Les deux exécutent des modèles GGUF sur le téléphone. Aucun dépôt de code public n\'a été trouvé pour On Device LLM, application réservée à Android qui annonce une API locale compatible OpenAI en option ; [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) est sous licence MIT et disponible sur iOS et Android.',
          },
          {
            q: 'On Device LLM répond-elle en allemand, en japonais ou en coréen ?',
            a: 'Cela dépend du modèle. Qwen2.5 cite l\'allemand, le japonais et le coréen parmi ses langues prises en charge ; Llama 3.2 cite l\'allemand mais ni le japonais ni le coréen ; SmolLM2, TinyLlama et Gemma 2 sont présentés comme des modèles anglophones. La qualité des réponses dans chaque langue n\'a pas été testée ici.',
          },
          {
            q: 'De combien de mémoire vive libre On Device LLM a-t-elle besoin ?',
            a: 'La fiche indique environ 1 à 3 Go de RAM libre selon le modèle, sur un appareil 64 bits sous Android 7.0 ou plus récent, et précise que les modèles plus grands sont nettement plus lents sur les téléphones anciens. SmolLM2 (369 Mo) est le plus petit des sept.',
          },
          {
            q: 'On Device LLM est-elle encore mise à jour ?',
            a: 'Google Play indique la dernière mise à jour au 11 septembre 2026 (version 1.0), soit 102 jours avant le 22 décembre 2026 ; cette page porte donc un avertissement de non-maintenance jusqu\'à la vérification d\'une mise à jour plus récente.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'On Device LLM est une appli de chat gratuite pour Android avec un argument hors ligne clair, l\'import de liens GGUF et une API locale, mais elle n\'a reçu aucune mise à jour depuis le 11 septembre 2026, aucun dépôt de code public n\'a été trouvé, elle affiche plus de 1 000 téléchargements et ses affirmations sur le fonctionnement hors ligne et la confidentialité n\'ont pas été testées. Elle convient à ceux qui veulent essayer un petit assistant sans compte et acceptent ces risques ; qui souhaite un client open source et activement maintenu devrait comparer [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) ou [Private Mind](/fr/power-local-llm/private-mind-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[On Device LLM sur Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm) — description, notes de version, date de mise à jour, nombre de téléchargements et section Sécurité des données, consultés le 22 décembre 2026.',
          '[Site web d\'On Device LLM](https://on-device-llm-ff80d.web.app/) — le site du développeur, consulté le 22 décembre 2026.',
          '[Politique de confidentialité d\'On Device LLM](https://on-device-llm-ff80d.web.app/privacy) — traitement des données, analytique, requêtes réseau et API locale ; dernière mise à jour le 24 août 2026.',
          '[Conditions d\'utilisation d\'On Device LLM](https://on-device-llm-ff80d.web.app/terms.html) — licence, licences des modèles tiers, API locale, droit applicable ; mises à jour pour la dernière fois le 24 août 2026.',
          '[Qwen2.5](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct), [Llama 3.2](https://huggingface.co/meta-llama/Llama-3.2-1B-Instruct), [SmolLM2](https://huggingface.co/HuggingFaceTB/SmolLM2-360M-Instruct), [Gemma 2](https://huggingface.co/google/gemma-2-2b-it), [TinyLlama](https://huggingface.co/TinyLlama/TinyLlama-1.1B-Chat-v1.0) — fiches de modèle Hugging Face : mentions de langues et de licences, lues le 22 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Avis PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — un client de chat open source gratuit sur l\'appareil pour iOS et Android.',
          '[Avis Private Mind](/fr/power-local-llm/private-mind-review) — une application de chat hors ligne gratuite, sous licence MIT, pour iPhone et Android.',
          '[Avis ToolNeuron](/fr/power-local-llm/toolneuron-review) — une application d\'IA open source et chiffrée sur l\'appareil pour Android.',
          '[Avis Google AI Edge Gallery](/fr/power-local-llm/google-ai-edge-gallery-review) — l\'application d\'IA open source sur l\'appareil de Google.',
          '[Les meilleures applications de LLM local pour Android en 2026](/fr/power-local-llm/best-local-llm-apps-android-2026) — le comparatif Android plus large.',
          '[L\'IA locale sur Android en 2026](/fr/power-local-llm/local-ai-on-android-guide) — ce qui est possible sur un téléphone et les applis que nous couvrons.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/on-device-llm-review-hero-ja.webp',
    title: 'On Device LLMレビュー:Android向けの無料オフラインチャットアプリ',
    seoTitle: 'On Device LLMレビュー:Androidオフライン',
    intro:
      'On Device LLMは、Google Playの掲載情報とプライバシーポリシーによれば、アカウントなしでオープンウェイトの言語モデルを端末上で動かす、Android向けの無料チャットアプリです。Google Playでの掲載タイトルは「Local LLM」で、iPhone・Mac向けのアプリOn Device AIやAI on Deviceとは別のアプリです。本レビューは、2026年12月22日に確認したストアの掲載情報と、開発者のウェブサイトおよびプライバシーポリシーに基づいています。',
    metaDescription:
      'On Device LLMレビュー:オフラインで動くとされる無料のAndroidチャットアプリ。公開ソースは見当たりません。GGUFの読み込みとローカルAPIを備えます。',
    twitterDescription:
      'On Device LLMレビュー:AIがオフラインで動くとされる、無料のAndroidアプリ。Google Playの掲載情報とプライバシーポリシーの主張、分析機能に関する両者の違い、未検証の点を解説します。',
    audience:
      '好きなモデルを選べる無料のオフラインチャットアプリを探しているAndroidユーザーで、情報源が何を確認していて何を確認していないのか、プロジェクトがどれほど新しいのかを知りたい方向け。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'On Device LLM レビュー',
    targetKeywords: [
      'on device llm アプリ レビュー',
      'ローカル llm android アプリ',
      'オフライン llm android gguf',
      'android スマホ llama 3.2 動かす',
      'android ローカル openai互換 api',
      'com.ondevicellm',
      'on device llm apk',
      'ondevicellm',
      'on device llm pocketpal 比較',
    ],
    current_models_mentioned: ['SmolLM2 360M', 'Qwen2.5 0.5B', 'TinyLlama 1.1B', 'Llama 3.2 1B', 'Qwen2.5 1.5B', 'Gemma 2 2B', 'Llama 3.2 3B'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**警告：On Device LLMは2026年9月11日(バージョン1.0)以降更新されておらず、メンテナンスが終了している可能性があります。利用前にお使いの端末で動作するか確認してください。** **On Device LLMは、Llama 3.2などのオープンウェイトモデルをアカウントなしで端末上で動かすとされる、無料で、公開ソースが見当たらないAndroidアプリです。**',
    quickAnswerTop: {
      ja: {
        question: 'On Device LLMは本当にオフラインで動きますか?',
        answer:
          '掲載情報とプライバシーポリシーによれば、その通りです。モデルをダウンロードしたあとは、インターネットなしで端末上でチャットが動作し、メッセージの本文はどこにも送信されません。ただし、ここでは検証していません。また、アプリはモデルのダウンロード、起動時の設定の読み取り、分析のために引き続きネットワークに接続します。',
        bullets: [
          '[Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm)で無料。64ビットのAndroid 7.0以降が対象。',
          '内蔵モデルは7種類。任意のGGUFファイルのリンクを貼り付けることもできる。',
          'ネットワーク上のほかの端末から使える、オプションのOpenAI互換API。',
          '2026年9月11日以降更新がないため、更新停止の警告が該当します。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'On Device LLMとは?', anchor: 'what-is-on-device-llm' },
      { label: '入手方法', anchor: 'get-it' },
      { label: '情報源で確認できる機能', anchor: 'key-features' },
      { label: '内蔵モデルのライセンスと対応言語', anchor: 'models-languages' },
      { label: 'プライバシーとネットワーク利用', anchor: 'privacy' },
      { label: 'オフライン動作の確かめ方', anchor: 'check-offline' },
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
            text: 'On Device LLMは、公開ソースが見当たらないAndroidアプリで、開発者によれば、アカウントも広告も使わず、オープンウェイトの言語モデルを端末上で動かし、チャット自体にサーバーは使わない。',
          },
          {
            type: 'plain-terms',
            text: 'Google Playからインストールし、7種類のモデルのいずれか(または自分のGGUFファイルへのリンク)をダウンロードしてチャットします。モデルを動かすソフトウェアの名前は、開発者から明かされていません。',
          },
        ],
        items: [
          '開発元:インドのRaushan kumar Pandey(Google Playの表記)。ストアのページには「Feather AI」という表記も見られる。',
          '公開時期と利用実績:最初のリリースであるバージョン1.0の最終更新は2026年9月11日で、Google Playのダウンロード数は現在1K+のため、実績はまだ乏しい。',
          'プラットフォーム:64ビット端末のAndroid 7.0以降で、Google Play経由のみ。iPhone版、デスクトップ版、ウェブ版は見つからなかった。',
          'メンテナンス:最終更新は2026年12月22日時点で102日前で、3か月の目安を超えているため、更新停止の警告が該当する。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本レビューは、2026年12月22日に確認したGoogle Playの掲載情報と、開発者のウェブサイトおよびプライバシーポリシーに基づいています。実機での使用、ベンチマーク、ネットワーク通信の調査は行っていません。',
          },
        ],
      },
      overview: {
        id: 'what-is-on-device-llm',
        title: 'On Device LLMとは?',
        content: [
          '**On Device LLMは、Google Playの掲載情報によれば、クラウドサービスではなく端末上で動くオープンウェイトモデルでプロンプトに答える、Android向けのチャットアプリです。** 掲載タイトルは「Local LLM」で、開発者のウェブサイトとプライバシーポリシーでは「local LLM」と呼ばれ、Android向けの端末内AIチャットと説明されています。本レビューでは、開発者、プラットフォーム、パッケージ名が異なるiPhone・Mac向けのアプリ[On Device AI](/ja/power-local-llm/on-device-ai-review)や[AI on Device](/ja/power-local-llm/ai-on-device-review)と区別するため、「On Device LLM」と表記します。',
          '掲載情報は開発者をインドのRaushan kumar Pandeyとしており、Androidのパッケージ名はcom.ondevicellmです。アプリはGoogle Playでのみ公開されています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**On Device LLMは、ほかのAndroidアプリと同じようにGoogle Playからインストールします。ターミナルもアカウントも必要ありません。** 最初のモデルのダウンロードは369 MB以上のため、初回の起動には接続環境と空きストレージが必要です。',
        ],
        columns: ['プラットフォーム', '入手先'],
        rows: [
          {
            'プラットフォーム': 'Android',
            '入手先': '[Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm)(無料でインストール、64ビットのAndroid 7.0以降)',
          },
          {
            'プラットフォーム': 'ウェブサイト',
            '入手先': '[on-device-llm-ff80d.web.app](https://on-device-llm-ff80d.web.app/)(法的ページのみの開発者サイト)',
          },
          {
            'プラットフォーム': 'プライバシーポリシー',
            '入手先': '[プライバシーポリシー](https://on-device-llm-ff80d.web.app/privacy)(最終更新は2026年8月24日)',
          },
        ],
        note: '確認したバージョン:1.0。Google Playでは最終更新日が2026年9月11日と表示されており(2026年12月22日時点でそれより新しい更新は掲載されていません)、リリースノートでは最初のリリースとされています。掲載情報にはソースリポジトリの記載がありません。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できる機能',
        content: [
          '**以下の項目はすべて、Google Playの説明文またはプライバシーポリシーに基づいています。**',
        ],
        items: [
          '**内蔵モデルは7種類。** SmolLM2 360M、Qwen2.5 0.5B、TinyLlama 1.1B、Llama 3.2 1B、Qwen2.5 1.5B、Gemma 2 2B、Llama 3.2 3B。選ぶ前にそれぞれのダウンロードサイズが表示され、チャットから離れずにモデルを切り替えられます。',
          '**自分のモデル。** 任意のGGUFファイルへの直接リンクを貼り付けられます。',
          '**チャットの保存。** 会話は端末上のデータベースに保存され、タイトルはモデルが付けます。Markdownとコードブロックが表示され、ワンタップでコピーでき、すべてのチャットを一括で消去できます。',
          '**オプションのローカルAPI。** ポート11434のOpenAI互換HTTPエンドポイントにより、curl、PythonのSDK、自作のスクリプトから、Wi-FiまたはUSB経由で端末のモデルを利用でき、ストリーミングにも対応します。初期状態ではオフで、有効な間は通知が表示されます。',
          '**要件。** 掲載情報には、モデルに応じて空きRAMがおよそ1〜3 GB必要と記載されており、古い端末では大きなモデルほど動作がかなり遅くなるとされています。',
          '**オフライン動作。** 説明文には、機内モードでもアプリが動作すると書かれています。最小のモデルであるSmolLM2 360Mのダウンロードサイズは369 MBです。',
        ],
        note: 'ストアの説明文とプライバシーポリシーは、これらの点で一致しています。最終的な判断基準は、インストールしたビルドです。',
      },
      models: {
        id: 'models-languages',
        title: '内蔵モデルのライセンスと対応言語',
        content: [
          '**内蔵の7モデルのうち、中国語・日本語・韓国語を対応言語に挙げているのはQwen2.5だけです。Llama 3.2はドイツ語・フランス語・スペイン語・ポルトガル語を挙げていますが、日本語と韓国語は挙げていません。** 表は、開発者の利用規約に記載されたライセンス名と、各提供元のモデルカードにある言語の記述を組み合わせたもので、2026年12月22日に確認しました。',
        ],
        columns: ['モデル', 'ライセンス(利用規約)', '対応言語(モデルカード)'],
        rows: [
          {
            'モデル': 'SmolLM2 360M',
            'ライセンス(利用規約)': 'Apache 2.0',
            '対応言語(モデルカード)': '主に英語',
          },
          {
            'モデル': 'Qwen2.5 0.5B、1.5B',
            'ライセンス(利用規約)': 'Apache 2.0',
            '対応言語(モデルカード)': '29言語以上(中国語、日本語、韓国語、ドイツ語など)',
          },
          {
            'モデル': 'TinyLlama 1.1B',
            'ライセンス(利用規約)': 'Apache 2.0',
            '対応言語(モデルカード)': '英語(モデルカードの言語タグ)',
          },
          {
            'モデル': 'Llama 3.2 1B、3B',
            'ライセンス(利用規約)': 'Llama 3.2 Community License',
            '対応言語(モデルカード)': '英語、ドイツ語、フランス語、スペイン語ほか4言語',
          },
          {
            'モデル': 'Gemma 2 2B',
            'ライセンス(利用規約)': 'Gemma Terms of Use',
            '対応言語(モデルカード)': '英語',
          },
        ],
        note: 'Llama 3.2が公式に対応するのは、英語、ドイツ語、フランス語、イタリア語、ポルトガル語、ヒンディー語、スペイン語、タイ語です。モデルがそれ以外の言語で返答することもありますが、提供元は対応言語として挙げていません。アプリが各モデルのどのビルドや量子化を搭載しているかは掲載情報に書かれておらず、このアプリや日本語での挙動は検証していません。',
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとネットワーク利用',
        content: [
          '**プライバシーポリシーによれば、メッセージと返信は端末上の非公開データベースにとどまり、プロンプトがサーバーに送信されることはありません。** アカウントはなく、掲載情報には広告もないと書かれています。Google PlayのData safetyセクションには「No data collected」(収集されるデータなし)と「No data shared with third parties」(第三者とのデータ共有なし)とあります。',
          'ポリシーは、このカードより詳しい内容です。アプリはGoogle Firebase Analyticsを使って匿名のイベントを記録するとあり、記録されるのはイベント名、モデル名、メッセージの文字数(本文ではない)、所要時間、匿名のアプリインスタンスID、標準的な端末情報です。また、選択したホスト(デフォルトはhuggingface.co)からのモデルのダウンロードと、モデルカタログと更新確認のための、起動時の読み取り専用のGoogle Cloud Firestoreへのリクエストも挙げられています。Playの説明文自体に「Anonymous usage analytics only, never message content」(匿名の利用分析のみで、メッセージの内容は対象外)とあるため、分析に関して食い違うのはData safetyカードとポリシーだけで、ポリシーのほうが詳しい情報源です。',
          'オプションのローカルAPIには認証がありません。ポリシーによれば、端末に到達できるネットワーク上のあらゆる機器がプロンプトを送信して返信を読み取れるため、信頼できるネットワークでのみ有効にするよう勧められています。',
          '[利用規約](https://on-device-llm-ff80d.web.app/terms.html)(最終更新は2026年8月24日)には、アプリが現状有姿で提供され、いつでも変更または終了される可能性があること、ダウンロードした各モデルには提供元のライセンスが適用されることが加えて記されています。開発者は端末上で生成された出力を監視もフィルタリングもできないとされ、信頼できないネットワークにローカルAPIを公開しないよう求められています。準拠法はインドの法律です。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公開ソースが見つからなかったため、これらの主張をコードで確認することはできず、PromptQuorumはネットワーク通信の監査も行っていません。機密性の高い内容を扱う方は、先にご自身の端末で動作を確認してください。',
          },
        ],
      },
      checkOffline: {
        id: 'check-offline',
        title: 'オフライン動作を自分のスマートフォンで確かめる方法',
        content: [
          '**オフライン動作は、特別なツールなしで、自分のスマートフォンで数分あれば試せます。** 以下の手順は掲載情報とポリシーに基づく提案であり、PromptQuorumが実施した検証ではありません。',
        ],
        items: [
          '**Wi-Fiでモデルを1つダウンロードします。** 最小のSmolLM2 360Mは369 MBです。',
          '**機内モードをオンにします。** 新しいチャットを開いてプロンプトを送り、通信なしで返信が来れば、掲載情報のとおりこのモデルがネットワークなしで動くことを確認できます。',
          '**データ使用量を確認します。** しばらくチャットしてから、端末の設定にあるアプリ別のデータ使用量の画面を開きます(Androidのバージョンにより異なります)。アプリがやり取りしたデータ量はわかりますが、中身はわかりません。',
          '**ローカルAPIは必要なとき以外オフのままにします。** 認証がないため、信頼できるネットワークでのみ有効にしてください。動作中はアプリが通知を表示します。',
          '**検証後はデータを消去します。** ポリシーによれば、アプリのアンインストールまたはストレージの消去で、チャット、モデル、設定が削除されます。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**好きなモデルを選べる、無料のオフラインチャットアプリを求めるAndroidユーザー。** GGUFのリンク読み込みが、試す最大の理由です。',
          '**信頼できるネットワーク上で、スマートフォンをホストにしたエンドポイントを使いたい開発者。** ローカルAPIが、もう一つの理由です。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**実機での性能。** 速度、バッテリー消費、回答の質は検証しておらず、機内モードでチャットが動くことも、ここでは誰も確認していません。',
          '**ランタイム。** 掲載情報にはモデルがGGUFファイルだと書かれていますが、推論エンジンの名前は記載されていません。',
          '**ライセンスとソースコード。** 公開リポジトリは見つからなかったため、アプリはソース非公開として扱っています。各モデルにも、提供元が定めた独自のライセンスがあります。',
          '**アプリ内課金。** インストールは無料で、説明文に課金や広告の記載はありませんが、Data safetyカードにはビジネスモデルが記載されていません。',
          '**開発者への連絡先。** プライバシーポリシーと利用規約のどちらにも仮の連絡先(SUPPORT@EXAMPLE.COM)が表示されており、サポート用のメールアドレスはGoogle Playの掲載情報にあります。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替アプリ',
        columns: ['アプリ', 'プラットフォーム', '価格 / ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            'プラットフォーム': 'iOS、Android',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': '独自のモデルライブラリを持つ、オープンソースの端末内チャットクライアント',
          },
          {
            'アプリ': '[Private Mind](/ja/power-local-llm/private-mind-review)',
            'プラットフォーム': 'iOS、Android',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': '端末内ドキュメントQ&Aとベンチマークを備えた、オープンソースのオフラインチャット',
          },
          {
            'アプリ': '[ToolNeuron](/ja/power-local-llm/toolneuron-review)',
            'プラットフォーム': 'Android',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'Android向けの、暗号化されたオープンソースの端末内AIアプリ',
          },
          {
            'アプリ': '[Google AI Edge Gallery](/ja/power-local-llm/google-ai-edge-gallery-review)',
            'プラットフォーム': 'iOS、Android',
            '価格 / ライセンス': '無料 / Apache 2.0',
            '主な違い': 'GoogleのAI Edgeチームによる、オープンソースの端末内アプリ',
          },
          {
            'アプリ': '[Off Grid AI](/ja/power-local-llm/off-grid-ai-review)',
            'プラットフォーム': 'iOS、Android、デスクトップ',
            '価格 / ライセンス': '一部無料 / MIT(モバイル)',
            '主な違い': 'ビジョン・画像・音声モデルも扱うオープンソースのチャット',
          },
        ],
        note: '競合アプリの詳細は頻繁に変わります。現在の価格、ライセンス、対応プラットフォームは、各アプリの掲載ページで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'On Device LLMは、On Device AIやAI on Deviceと同じものですか?',
            a: 'いいえ。それらは別の開発者によるiPhone・Mac向けの別のアプリで、本アプリはパッケージ名がcom.ondevicellmのAndroidアプリです。',
          },
          {
            q: 'リストにないモデルも使えますか?',
            a: '掲載情報によれば、任意のGGUFモデルへの直接リンクを貼り付けられます。個々のモデルがうまく動くかどうかはスマートフォンのRAMしだいで、ライセンスは提供元が定めています。',
          },
          {
            q: 'iPhoneやデスクトップでも使えますか?',
            a: 'そのようなビルドは見つかりませんでした。開発者のウェブサイトは、Android向けの端末内AIチャットとして紹介しています。',
          },
          {
            q: 'On Device LLMのAPKはありますか。手動でインストールしてよいですか?',
            a: '開発者のウェブサイトにはダウンロードリンクがなく、本レビューで見つかった公式の入手先はGoogle Playだけです。Google Playからインストールしてください。第三者のミラーサイトのAPKは開発者との関係を確認できず、本レビューの対象外です。',
          },
          {
            q: '「ondevicellm」とは何ですか?',
            a: '「ondevicellm」は、Google Play上でアプリを識別するAndroidのパッケージ名com.ondevicellmの末尾部分です。ストアでの掲載タイトルは「Local LLM」です。',
          },
          {
            q: 'On Device LLMとPocketPal AIの違いは何ですか?',
            a: 'どちらもGGUFモデルを端末上で動かします。On Device LLMは公開ソースのリポジトリが見つからず、Android専用で、オプションのOpenAI互換ローカルAPIを備えるとされています。[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)はMITライセンスで、iOSとAndroidに対応しています。',
          },
          {
            q: 'On Device LLMは日本語やドイツ語、韓国語で答えられますか?',
            a: 'モデルしだいです。Qwen2.5は日本語、ドイツ語、韓国語を対応言語に挙げています。Llama 3.2はドイツ語を挙げていますが、日本語と韓国語は挙げていません。SmolLM2、TinyLlama、Gemma 2は英語のモデルとされています。各言語での回答の質は、ここでは検証していません。',
          },
          {
            q: 'On Device LLMにはどれくらいの空きRAMが必要ですか?',
            a: '掲載情報によれば、モデルに応じておよそ1〜3 GBの空きRAMが必要で、64ビット端末のAndroid 7.0以降が対象です。古い端末では大きなモデルほど動作がかなり遅くなるとも記載されています。369 MBのSmolLM2が7モデルのうち最小です。',
          },
          {
            q: 'On Device LLMは今も更新されていますか?',
            a: 'Google Playでの最終更新は2026年9月11日(バージョン1.0)で、2026年12月22日の102日前です。そのため、より新しい更新が確認されるまで、このページには更新停止の警告を表示します。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content:
          'On Device LLMは、オフラインを明確に打ち出し、GGUFのリンク読み込みとローカルAPIを備えた、無料のAndroid向けチャットアプリです。ただし、2026年9月11日以降更新されておらず、公開ソースのリポジトリは見つからず、ダウンロード数は1K+と表示されており、オフラインとプライバシーに関する主張は未検証です。アカウント不要の小さなアシスタントを試してみたく、これらのリスクを受け入れられる方に向いています。オープンソースで継続的にメンテナンスされているクライアントを求める方は、[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)や[Private Mind](/ja/power-local-llm/private-mind-review)と比較してみてください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Google PlayのOn Device LLM](https://play.google.com/store/apps/details?id=com.ondevicellm) — 説明文、リリースノート、更新日、ダウンロード数、Data safetyセクション。2026年12月22日に確認。',
          '[On Device LLMのウェブサイト](https://on-device-llm-ff80d.web.app/) — 開発者のサイト。2026年12月22日に確認。',
          '[On Device LLMのプライバシーポリシー](https://on-device-llm-ff80d.web.app/privacy) — データの扱い、分析、ネットワークリクエスト、ローカルAPI。最終更新は2026年8月24日。',
          '[On Device LLMの利用規約](https://on-device-llm-ff80d.web.app/terms.html) — ライセンス、第三者モデルのライセンス、ローカルAPI、準拠法。最終更新は2026年8月24日。',
          '[Qwen2.5](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct), [Llama 3.2](https://huggingface.co/meta-llama/Llama-3.2-1B-Instruct), [SmolLM2](https://huggingface.co/HuggingFaceTB/SmolLM2-360M-Instruct), [Gemma 2](https://huggingface.co/google/gemma-2-2b-it), [TinyLlama](https://huggingface.co/TinyLlama/TinyLlama-1.1B-Chat-v1.0) — Hugging Faceのモデルカード:言語とライセンスの記述。2026年12月22日に確認。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — iOSとAndroid向けの、無料でオープンソースの端末内チャットクライアント。',
          '[Private Mindレビュー](/ja/power-local-llm/private-mind-review) — iPhoneとAndroid向けの、無料でMITライセンスのオフラインチャットアプリ。',
          '[ToolNeuronレビュー](/ja/power-local-llm/toolneuron-review) — Android向けの、暗号化されたオープンソースの端末内AIアプリ。',
          '[Google AI Edge Galleryレビュー](/ja/power-local-llm/google-ai-edge-gallery-review) — Googleのオープンソースの端末内AIアプリ。',
          '[Android向けベストローカルLLMアプリ2026年版](/ja/power-local-llm/best-local-llm-apps-android-2026) — Android向けアプリを幅広く紹介するまとめ記事。',
          '[2026年のAndroidでのローカルAI](/ja/power-local-llm/local-ai-on-android-guide) — スマートフォンで何ができるかと、取り上げているアプリ。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/on-device-llm-review-hero-pt.webp',
    title: 'Análise do On Device LLM: app Android de chat offline grátis',
    seoTitle: 'Análise do On Device LLM: chat offline grátis para Android',
    intro:
      'O On Device LLM é um app de chat gratuito para Android que, segundo a ficha dele no Google Play e a política de privacidade, roda modelos de linguagem de pesos abertos no celular, sem conta. O Google Play o intitula “Local LLM”; ele é um app diferente dos apps para iPhone e Mac On Device AI e AI on Device. Esta análise reflete a ficha da loja, o site do desenvolvedor e a política de privacidade, consultados em 22 de dezembro de 2026.',
    metaDescription:
      'Análise do On Device LLM: app Android grátis, sem código público encontrado, que diz rodar modelos abertos offline, com importação de GGUF e API local.',
    twitterDescription:
      'Análise do On Device LLM: um app Android gratuito que diz rodar a IA offline. O que a ficha do Google Play e a política de privacidade afirmam, como divergem sobre analytics e o que não foi verificado.',
    audience:
      'Usuários de Android que querem um app de chat offline gratuito, com escolha própria de modelos, e que precisam saber o que as fontes confirmam, o que não confirmam e quão novo é o projeto.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do On Device LLM',
    targetKeywords: [
      'on device llm app análise',
      'llm local android app',
      'llm offline android gguf',
      'rodar llama 3.2 no celular android',
      'api local compatível com openai android',
      'com.ondevicellm',
      'on device llm apk',
      'ondevicellm',
      'on device llm vs pocketpal',
    ],
    current_models_mentioned: ['SmolLM2 360M', 'Qwen2.5 0.5B', 'TinyLlama 1.1B', 'Llama 3.2 1B', 'Qwen2.5 1.5B', 'Gemma 2 2B', 'Llama 3.2 3B'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**Aviso: sem atualização desde 11 de setembro de 2026, pode estar sem manutenção — teste antes de depender dele.** **O On Device LLM é um app Android gratuito, sem código público encontrado, que diz rodar modelos abertos como o Llama 3.2 no celular, sem conta.**',
    quickAnswerTop: {
      pt: {
        question: 'O On Device LLM roda mesmo offline?',
        answer:
          'Segundo a ficha e a política de privacidade, sim: depois que um modelo é baixado, o chat roda no celular sem internet, e o texto das mensagens nunca é enviado a lugar nenhum. Isso não foi testado aqui, e o app ainda acessa a rede para baixar modelos, ler uma configuração na inicialização e enviar analytics.',
        bullets: [
          'Gratuito no [Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm), para Android 7.0 ou posterior de 64 bits.',
          'Sete modelos integrados, ou um link colado para qualquer arquivo GGUF.',
          'Uma API opcional compatível com a da OpenAI para outros dispositivos da sua rede.',
          'Sem atualização desde 11 de setembro de 2026, por isso vale um aviso de falta de manutenção.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o On Device LLM?', anchor: 'what-is-on-device-llm' },
      { label: 'Como obter', anchor: 'get-it' },
      { label: 'Recursos confirmados pelas fontes', anchor: 'key-features' },
      { label: 'Modelos integrados: licenças e idiomas', anchor: 'models-languages' },
      { label: 'Privacidade e uso da rede', anchor: 'privacy' },
      { label: 'Como verificar o modo offline', anchor: 'check-offline' },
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
            text: 'O On Device LLM é um app Android sem código público encontrado que, segundo o desenvolvedor, roda modelos de linguagem de pesos abertos no celular, sem conta e sem anúncios, e sem servidor para o próprio chat.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala o app pelo Google Play, baixa um dos sete modelos (ou cola um link para o seu próprio arquivo GGUF) e conversa com ele; o desenvolvedor não informa qual software executa os modelos.',
          },
        ],
        items: [
          'Desenvolvedor: Raushan kumar Pandey, Índia, conforme listado no Google Play; a página da loja também mostra a assinatura “Feather AI”.',
          'Idade e alcance: a primeira versão é a 1.0, atualizada pela última vez em 11 de setembro de 2026, e o Google Play agora mostra mais de 1.000 downloads, então ainda há pouco histórico.',
          'Plataforma: Android 7.0 ou posterior em dispositivos de 64 bits, somente pelo Google Play; não encontramos versão para iPhone, desktop ou web.',
          'Manutenção: a última atualização tem 102 dias em 22 de dezembro de 2026, acima do limite de três meses, por isso vale um aviso de falta de manutenção.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia na ficha do Google Play, no site do desenvolvedor e na política de privacidade, consultados em 22 de dezembro de 2026. Não foram feitos uso prático, benchmarks nem inspeção de rede.',
          },
        ],
      },
      overview: {
        id: 'what-is-on-device-llm',
        title: 'O que é o On Device LLM?',
        content: [
          '**O On Device LLM é um app de chat para Android que, segundo a ficha dele no Google Play, responde aos prompts com modelos de pesos abertos que rodam no celular, em vez de um serviço na nuvem.** A ficha tem o título “Local LLM”, enquanto o site do desenvolvedor e a política de privacidade o chamam de “local LLM” e descrevem um chat de IA no dispositivo para Android; esta análise usa “On Device LLM” para diferenciá-lo dos apps para iPhone e Mac [On Device AI](/pt/power-local-llm/on-device-ai-review) e [AI on Device](/pt/power-local-llm/ai-on-device-review), que têm outro desenvolvedor, outra plataforma e outro nome de pacote.',
          'A ficha indica como desenvolvedor Raushan kumar Pandey, na Índia; o pacote Android é com.ondevicellm. O app é publicado somente no Google Play.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O On Device LLM é instalado pelo Google Play como qualquer outro app Android; não há terminal nem conta.** O primeiro download de modelo tem 369 MB ou mais, então a primeira execução exige conexão e espaço livre.',
        ],
        columns: ['Plataforma', 'Onde obter'],
        rows: [
          {
            'Plataforma': 'Android',
            'Onde obter': '[Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm) (instalação gratuita, Android 7.0 ou posterior de 64 bits)',
          },
          {
            'Plataforma': 'Site',
            'Onde obter': '[on-device-llm-ff80d.web.app](https://on-device-llm-ff80d.web.app/) (site do desenvolvedor, apenas com páginas legais)',
          },
          {
            'Plataforma': 'Política de privacidade',
            'Onde obter': '[Política de privacidade](https://on-device-llm-ff80d.web.app/privacy) (atualizada pela última vez em 24 de agosto de 2026)',
          },
        ],
        note: 'Versão analisada: 1.0, exibida no Google Play com última atualização em 11 de setembro de 2026 (nenhuma mais recente constava em 22 de dezembro de 2026); as notas de versão a chamam de primeira versão. A página não cita nenhum repositório de código-fonte.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Todos os itens abaixo vêm da descrição do Google Play ou da política de privacidade.**',
        ],
        items: [
          '**Sete modelos integrados.** SmolLM2 360M, Qwen2.5 0.5B, TinyLlama 1.1B, Llama 3.2 1B, Qwen2.5 1.5B, Gemma 2 2B e Llama 3.2 3B, cada um mostrando o tamanho do download antes de você se comprometer; é possível trocar de modelo sem sair do chat.',
          '**Seus próprios modelos.** Você pode colar um link direto para qualquer arquivo GGUF.',
          '**Conversas salvas.** As conversas ficam em um banco de dados no dispositivo, os títulos são escritos pelo modelo, markdown e blocos de código são renderizados com cópia em um toque, e todas as conversas podem ser apagadas de uma vez.',
          '**API local opcional.** Um endpoint HTTP compatível com o da OpenAI na porta 11434 permite que curl, o SDK de Python ou os seus próprios scripts usem o modelo do celular por Wi-Fi ou USB, com streaming. Ele vem desativado por padrão e mostra uma notificação enquanto está ativo.',
          '**Requisitos.** A ficha indica cerca de 1 a 3 GB de RAM livre, conforme o modelo, e diz que modelos maiores ficam visivelmente mais lentos em celulares mais antigos.',
          '**Funcionamento offline.** A descrição diz que o app continua funcionando com o celular em modo avião; o menor modelo, o SmolLM2 360M, é um download de 369 MB.',
        ],
        note: 'A descrição da loja e a política de privacidade concordam nesses pontos. A versão instalada é a palavra final.',
      },
      models: {
        id: 'models-languages',
        title: 'Modelos integrados: licenças e idiomas',
        content: [
          '**Dos sete modelos integrados, só o Qwen2.5 inclui chinês, japonês e coreano entre os idiomas compatíveis; o Llama 3.2 inclui alemão, francês, espanhol e português, mas não japonês nem coreano.** A tabela combina os nomes de licença dos termos de serviço do desenvolvedor com as menções de idiomas na ficha de modelo de cada editor, lidas em 22 de dezembro de 2026.',
        ],
        columns: ['Modelo', 'Licença (termos)', 'Idiomas (ficha do modelo)'],
        rows: [
          {
            'Modelo': 'SmolLM2 360M',
            'Licença (termos)': 'Apache 2.0',
            'Idiomas (ficha do modelo)': 'Principalmente inglês',
          },
          {
            'Modelo': 'Qwen2.5 0.5B, 1.5B',
            'Licença (termos)': 'Apache 2.0',
            'Idiomas (ficha do modelo)': '29+, incl. chinês, japonês, coreano, alemão',
          },
          {
            'Modelo': 'TinyLlama 1.1B',
            'Licença (termos)': 'Apache 2.0',
            'Idiomas (ficha do modelo)': 'Inglês (etiqueta de idioma da ficha)',
          },
          {
            'Modelo': 'Llama 3.2 1B, 3B',
            'Licença (termos)': 'Llama 3.2 Community License',
            'Idiomas (ficha do modelo)': 'Inglês, alemão, francês, espanhol + 4 outros',
          },
          {
            'Modelo': 'Gemma 2 2B',
            'Licença (termos)': 'Gemma Terms of Use',
            'Idiomas (ficha do modelo)': 'Inglês',
          },
        ],
        note: 'O Llama 3.2 oferece suporte oficial a inglês, alemão, francês, italiano, português, hindi, espanhol e tailandês. Um modelo pode responder em outros idiomas, mas o editor não os lista. A página não diz qual versão ou quantização de cada modelo o app inclui; como eles se comportam neste app e no seu idioma não foi testado.',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e uso da rede',
        content: [
          '**Segundo a política de privacidade, as mensagens e as respostas ficam em um banco de dados privado no dispositivo, e nenhum prompt é enviado a um servidor.** Não há conta, e a ficha diz que não há anúncios. A seção Segurança dos dados do Google Play diz “Nenhum dado coletado” e “Nenhum dado compartilhado com terceiros”.',
          'A política é mais detalhada que esse cartão. Ela diz que o app usa o Google Firebase Analytics para registrar eventos anônimos: nomes de eventos, o nome do modelo, o tamanho da mensagem em caracteres (não o texto), durações, um ID anônimo da instância do app e informações padrão do dispositivo. Ela também lista os downloads de modelos a partir do host que você selecionar (por padrão, huggingface.co) e uma requisição somente de leitura ao Google Cloud Firestore na inicialização, para o catálogo de modelos e a verificação de atualizações. A própria descrição do Play diz “Anonymous usage analytics only, never message content” (apenas analytics de uso anônimos, nunca o conteúdo das mensagens); portanto, sobre analytics, só o cartão Segurança dos dados diverge da política, que é a fonte mais completa.',
          'A API local opcional não tem autenticação: a política diz que qualquer dispositivo da sua rede que consiga alcançar o celular pode enviar prompts e ler as respostas, e recomenda ativá-la apenas em redes confiáveis.',
          'Os [termos de serviço](https://on-device-llm-ff80d.web.app/terms.html), atualizados pela última vez em 24 de agosto de 2026, acrescentam que o app é fornecido «no estado em que se encontra» e pode mudar ou ser descontinuado a qualquer momento, e que cada modelo baixado tem a licença do seu editor. Eles afirmam que o desenvolvedor não pode monitorar nem filtrar o que é gerado no seu dispositivo e pedem que você não exponha a API local em uma rede em que não confia. Aplica-se a lei da Índia.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Não foi encontrado código-fonte público, então nenhuma dessas afirmações pode ser conferida no código, e a PromptQuorum não auditou o tráfego de rede. Quem lida com material confidencial deve verificar o comportamento no próprio aparelho antes.',
          },
        ],
      },
      checkOffline: {
        id: 'check-offline',
        title: 'Como verificar o modo offline no seu celular',
        content: [
          '**O funcionamento offline pode ser experimentado no seu próprio celular em poucos minutos, sem ferramentas extras.** Estes passos são uma sugestão baseada na página da loja e na política, não um teste feito pelo PromptQuorum.',
        ],
        items: [
          '**Baixe um modelo no Wi-Fi.** O SmolLM2 360M é o menor, com 369 MB.',
          '**Ative o modo avião.** Abra um chat novo e envie uma mensagem; uma resposta sem conexão mostra que este modelo roda sem rede, como diz a página da loja.',
          '**Confira o uso de dados.** Converse por um tempo e abra a tela de uso de dados por app nas Configurações do celular (varia conforme a versão do Android). Ela mostra quantos dados o app movimentou, não o conteúdo.',
          '**Deixe a API local desativada se não precisar dela.** Ela não tem autenticação, então ative-a só em uma rede de confiança; o app exibe uma notificação enquanto ela roda.',
          '**Apague seus dados depois do teste.** Segundo a política, desinstalar o app ou limpar seu armazenamento apaga chats, modelos e configurações.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é indicado',
        items: [
          '**Usuários de Android que querem um app de chat offline gratuito, com escolha própria de modelos.** A importação por link de GGUF é o principal motivo para experimentá-lo.',
          '**Desenvolvedores que querem um endpoint hospedado no celular em uma rede confiável.** A API local é o outro.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Desempenho na prática.** Velocidade, consumo de bateria e qualidade das respostas não foram testados, e ninguém aqui confirmou que o chat funciona no modo avião.',
          '**O runtime.** A ficha diz que os modelos são arquivos GGUF, mas não informa qual é o mecanismo de inferência.',
          '**Licença e código-fonte.** Nenhum repositório público foi encontrado, então o app é tratado como de código fechado; cada modelo também tem a própria licença, definida por quem o publica.',
          '**Compras no app.** A instalação é gratuita e a descrição não cita compras nem anúncios, mas o cartão Segurança dos dados não informa um modelo de negócio.',
          '**O contato do desenvolvedor.** A política de privacidade e os termos de serviço mostram um endereço de contato de exemplo (SUPPORT@EXAMPLE.COM); o e-mail de suporte está na página do Google Play.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Diferença principal'],
        rows: [
          {
            'App': '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            'Plataformas': 'iOS, Android',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Cliente de chat de código aberto no dispositivo, com biblioteca própria de modelos',
          },
          {
            'App': '[Private Mind](/pt/power-local-llm/private-mind-review)',
            'Plataformas': 'iOS, Android',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Chat offline de código aberto, com perguntas e respostas sobre documentos no dispositivo e benchmarks',
          },
          {
            'App': '[ToolNeuron](/pt/power-local-llm/toolneuron-review)',
            'Plataformas': 'Android',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'App de IA no dispositivo, de código aberto e criptografado, para Android',
          },
          {
            'App': '[Google AI Edge Gallery](/pt/power-local-llm/google-ai-edge-gallery-review)',
            'Plataformas': 'iOS, Android',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Diferença principal': 'App de código aberto no dispositivo, da equipe de AI Edge do Google',
          },
          {
            'App': '[Off Grid AI](/pt/power-local-llm/off-grid-ai-review)',
            'Plataformas': 'iOS, Android, desktop',
            'Preço / licença': 'Freemium / MIT (móvel)',
            'Diferença principal': 'Chat de código aberto com modelos de visão, imagem e voz',
          },
        ],
        note: 'Os detalhes dos concorrentes mudam com frequência; confirme o preço, a licença e as plataformas atuais de cada app na ficha dele.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O On Device LLM é o mesmo que On Device AI ou AI on Device?',
            a: 'Não. Esses são apps separados para iPhone e Mac, de outros desenvolvedores; este é um app Android com o nome de pacote com.ondevicellm.',
          },
          {
            q: 'Posso usar um modelo que não está na lista?',
            a: 'A ficha diz que você pode colar um link direto para qualquer modelo GGUF. Se um determinado modelo roda bem depende da RAM do seu celular, e a licença dele é definida por quem o publica.',
          },
          {
            q: 'Funciona no iPhone ou no desktop?',
            a: 'Não encontramos nenhuma versão assim; o site do desenvolvedor o descreve como um chat de IA no dispositivo para Android.',
          },
          {
            q: 'Existe um APK do On Device LLM, e devo instalá-lo manualmente?',
            a: 'O site do desenvolvedor não tem link de download e o Google Play é a única fonte oficial que esta análise encontrou; por isso, instale o app pelo Google Play. Um APK de um espelho de terceiros não pode ser ligado ao desenvolvedor, e nada nesta análise o cobre.',
          },
          {
            q: 'O que significa «ondevicellm»?',
            a: '«ondevicellm» é o final do nome de pacote Android com.ondevicellm, que identifica o app no Google Play. A loja o mostra com o título «Local LLM».',
          },
          {
            q: 'Em que o On Device LLM difere do PocketPal AI?',
            a: 'Os dois executam modelos GGUF no celular. Não foi encontrado repositório de código público do On Device LLM, que é só para Android e anuncia uma API local compatível com OpenAI opcional; o [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) tem licença MIT e está disponível para iOS e Android.',
          },
          {
            q: 'O On Device LLM responde em alemão, japonês ou coreano?',
            a: 'Depende do modelo. O Qwen2.5 inclui alemão, japonês e coreano entre os idiomas compatíveis; o Llama 3.2 inclui alemão, mas não japonês nem coreano; SmolLM2, TinyLlama e Gemma 2 constam como modelos em inglês. A qualidade das respostas em cada idioma não foi testada aqui.',
          },
          {
            q: 'De quanta RAM livre o On Device LLM precisa?',
            a: 'A página indica de 1 a 3 GB de RAM livre, conforme o modelo, em um dispositivo de 64 bits com Android 7.0 ou superior, e avisa que modelos maiores ficam bem mais lentos em celulares antigos. O SmolLM2, de 369 MB, é o menor dos sete.',
          },
          {
            q: 'O On Device LLM ainda é atualizado?',
            a: 'O Google Play informa a última atualização em 11 de setembro de 2026 (versão 1.0), 102 dias antes de 22 de dezembro de 2026; por isso esta página traz um aviso de falta de manutenção até que uma atualização mais recente seja confirmada.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'O On Device LLM é um app de chat gratuito para Android com uma proposta offline clara, importação de links GGUF e uma API local, mas não recebe atualização desde 11 de setembro de 2026, não tem repositório de código público encontrado, mostra mais de 1.000 downloads, e suas afirmações sobre funcionamento offline e privacidade não foram testadas. Serve para quem quer experimentar um assistente pequeno e sem conta e aceita esses riscos; quem quer um cliente de código aberto e mantido ativamente deve comparar o [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) ou o [Private Mind](/pt/power-local-llm/private-mind-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[On Device LLM no Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm) — descrição, notas da versão, data de atualização, número de downloads e seção Segurança dos dados, consultados em 22 de dezembro de 2026.',
          '[Site do On Device LLM](https://on-device-llm-ff80d.web.app/) — o site do desenvolvedor, consultado em 22 de dezembro de 2026.',
          '[Política de privacidade do On Device LLM](https://on-device-llm-ff80d.web.app/privacy) — tratamento de dados, analytics, requisições de rede e a API local; atualizada pela última vez em 24 de agosto de 2026.',
          '[Termos de serviço do On Device LLM](https://on-device-llm-ff80d.web.app/terms.html) — licença, licenças dos modelos de terceiros, API local, lei aplicável; atualizados pela última vez em 24 de agosto de 2026.',
          '[Qwen2.5](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct), [Llama 3.2](https://huggingface.co/meta-llama/Llama-3.2-1B-Instruct), [SmolLM2](https://huggingface.co/HuggingFaceTB/SmolLM2-360M-Instruct), [Gemma 2](https://huggingface.co/google/gemma-2-2b-it), [TinyLlama](https://huggingface.co/TinyLlama/TinyLlama-1.1B-Chat-v1.0) — fichas de modelo do Hugging Face: menções de idiomas e licenças, lidas em 22 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — um cliente de chat gratuito e de código aberto no dispositivo, para iOS e Android.',
          '[Análise do Private Mind](/pt/power-local-llm/private-mind-review) — um app de chat offline gratuito, com licença MIT, para iPhone e Android.',
          '[Análise do ToolNeuron](/pt/power-local-llm/toolneuron-review) — um app de IA no dispositivo, de código aberto e criptografado, para Android.',
          '[Análise do Google AI Edge Gallery](/pt/power-local-llm/google-ai-edge-gallery-review) — o app de IA no dispositivo, de código aberto, do Google.',
          '[Melhores apps de LLM local para Android em 2026](/pt/power-local-llm/best-local-llm-apps-android-2026) — o panorama mais amplo para Android.',
          '[IA local no Android em 2026](/pt/power-local-llm/local-ai-on-android-guide) — o que é possível em um celular e os apps que cobrimos.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/on-device-llm-review-hero-ar.webp',
    title: 'مراجعة On Device LLM: تطبيق دردشة مجاني دون اتصال لـ Android',
    seoTitle: 'مراجعة On Device LLM: دردشة Android مجانية دون اتصال',
    intro:
      'On Device LLM تطبيق دردشة مجاني لنظام Android يشغّل، بحسب صفحته على Google Play وسياسة الخصوصية، نماذج لغوية مفتوحة الأوزان على الهاتف دون حساب. تعنونه Google Play بـ «Local LLM»، وهو تطبيق مختلف عن تطبيقَي iPhone وMac المسميين On Device AI وAI on Device. تعكس هذه المراجعة صفحة المتجر وموقع المطوّر وسياسة الخصوصية، كما جرى التحقق منها في 22 ديسمبر 2026.',
    metaDescription:
      'مراجعة On Device LLM: تطبيق دردشة مجاني على Android لم يُعثر له على شيفرة عامة، يقول إنه يشغّل نماذج مفتوحة دون اتصال، مع استيراد GGUF وAPI محلي.',
    twitterDescription:
      'مراجعة On Device LLM: تطبيق Android مجاني يقول إن ذكاءه الاصطناعي يعمل دون اتصال. ما تدّعيه صفحة Google Play وسياسة الخصوصية، وكيف تختلفان في التحليلات، وما لم يُتحقق منه.',
    audience:
      'مستخدمو Android الذين يريدون تطبيق دردشة مجانياً يعمل دون اتصال مع اختيار نماذجهم بأنفسهم، ويحتاجون إلى معرفة ما تؤكده المصادر وما لا تؤكده، ومدى حداثة المشروع.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة On Device LLM',
    targetKeywords: [
      'مراجعة تطبيق on device llm',
      'تطبيق llm محلي android',
      'نموذج لغوي دون اتصال android gguf',
      'تشغيل llama 3.2 على هاتف android',
      'واجهة api محلية متوافقة مع openai على android',
      'com.ondevicellm',
      'on device llm apk',
      'ondevicellm',
      'on device llm مقابل pocketpal',
    ],
    current_models_mentioned: ['SmolLM2 360M', 'Qwen2.5 0.5B', 'TinyLlama 1.1B', 'Llama 3.2 1B', 'Qwen2.5 1.5B', 'Gemma 2 2B', 'Llama 3.2 3B'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**تحذير: لا تحديث منذ 11 سبتمبر 2026 (الإصدار 1.0)، وقد يكون غير مدعوم — جرّبه على جهازك قبل الاعتماد عليه.** **On Device LLM تطبيق مجاني لنظام Android لم يُعثر له على شيفرة عامة، يقول إنه يشغّل نماذج مفتوحة الأوزان مثل Llama 3.2 على الهاتف دون حساب.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل On Device LLM فعلاً دون اتصال؟',
        answer:
          'بحسب صفحته وسياسة الخصوصية، نعم: بعد تنزيل النموذج تعمل الدردشة على الهاتف دون إنترنت، ولا يُرسل نص الرسائل إلى أي جهة. لم يُختبر هذا هنا، ولا يزال التطبيق يتصل بالشبكة لتنزيل النماذج وقراءة إعدادات عند بدء التشغيل وإرسال التحليلات.',
        bullets: [
          'مجاني على [Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm)، لنظام Android 7.0 أو أحدث بمعمارية 64 بت.',
          'سبعة نماذج مدمجة، أو رابط تلصقه لأي ملف GGUF.',
          'واجهة API اختيارية متوافقة مع OpenAI لأجهزة أخرى على شبكتك.',
          'لا تحديث منذ 11 سبتمبر 2026، لذلك ينطبق تحذير انقطاع الصيانة.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'ما هو On Device LLM؟', anchor: 'what-is-on-device-llm' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      { label: 'الميزات التي تؤكدها المصادر', anchor: 'key-features' },
      { label: 'النماذج المدمجة: التراخيص واللغات', anchor: 'models-languages' },
      { label: 'الخصوصية واستخدام الشبكة', anchor: 'privacy' },
      { label: 'كيف تتحقق من العمل دون اتصال', anchor: 'check-offline' },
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
            text: 'On Device LLM تطبيق لنظام Android لم يُعثر له على شيفرة عامة، يشغّل، بحسب مطوّره، نماذج لغوية مفتوحة الأوزان على الهاتف دون حساب ودون إعلانات، ودون خادم للدردشة نفسها.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّته من Google Play وتنزّل أحد سبعة نماذج (أو تلصق رابطاً لملف GGUF خاص بك) وتدردش معه؛ ولا يذكر المطوّر اسم البرنامج الذي يشغّل النماذج.',
          },
        ],
        items: [
          'المطوّر: Raushan kumar Pandey في الهند، كما هو مدرج على Google Play؛ وتعرض صفحة المتجر أيضاً العبارة «Feather AI».',
          'العمر والانتشار: الإصدار الأول هو 1.0 وآخر تحديث له في 11 سبتمبر 2026، ويعرض Google Play الآن أكثر من 1000 عملية تنزيل، لذا لا يزال سجله قصيراً.',
          'المنصة: Android 7.0 أو أحدث على أجهزة 64 بت عبر Google Play فقط؛ ولم نعثر على نسخة لـ iPhone أو سطح المكتب أو الويب.',
          'الصيانة: مضى على آخر تحديث 102 يوماً حتى 22 ديسمبر 2026، أي أكثر من حد الأشهر الثلاثة، لذلك ينطبق تحذير انقطاع الصيانة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى صفحة Google Play وموقع المطوّر وسياسة الخصوصية، وقد جرى التحقق منها في 22 ديسمبر 2026. لم يُجرَ أي استخدام فعلي أو اختبار أداء أو فحص لحركة الشبكة.',
          },
        ],
      },
      overview: {
        id: 'what-is-on-device-llm',
        title: 'ما هو On Device LLM؟',
        content: [
          '**On Device LLM تطبيق دردشة لنظام Android يجيب عن الأسئلة، بحسب صفحته على Google Play، بنماذج مفتوحة الأوزان تعمل على الهاتف بدلاً من خدمة سحابية.** عنوان الصفحة «Local LLM»، بينما يسمّيه موقع المطوّر وسياسة الخصوصية «local LLM» ويصفانه بأنه دردشة ذكاء اصطناعي على الجهاز لنظام Android؛ وتستخدم هذه المراجعة الاسم «On Device LLM» للتمييز بينه وبين تطبيقَي iPhone وMac [On Device AI](/ar/power-local-llm/on-device-ai-review) و[AI on Device](/ar/power-local-llm/ai-on-device-review)، وهما بمطوّر ومنصة واسم حزمة مختلفة.',
          'تذكر الصفحة أن المطوّر هو Raushan kumar Pandey في الهند؛ واسم حزمة Android هو com.ondevicellm. والتطبيق منشور على Google Play فقط.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت On Device LLM من Google Play مثل أي تطبيق Android آخر؛ دون طرفية أو حساب.** يبلغ أول تنزيل للنموذج 369 MB أو أكثر، لذا يتطلب أول تشغيل اتصالاً بالإنترنت ومساحة تخزين فارغة.',
        ],
        columns: ['المنصة', 'مكان الحصول عليه'],
        rows: [
          {
            'المنصة': 'Android',
            'مكان الحصول عليه': '[Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm) (تثبيت مجاني، Android 7.0 أو أحدث بمعمارية 64 بت)',
          },
          {
            'المنصة': 'الموقع',
            'مكان الحصول عليه': '[on-device-llm-ff80d.web.app](https://on-device-llm-ff80d.web.app/) (موقع المطوّر، صفحات قانونية فقط)',
          },
          {
            'المنصة': 'سياسة الخصوصية',
            'مكان الحصول عليه': '[سياسة الخصوصية](https://on-device-llm-ff80d.web.app/privacy) (آخر تحديث في 24 أغسطس 2026)',
          },
        ],
        note: 'الإصدار الذي جرت مراجعته: 1.0، ويعرضه Google Play بتاريخ آخر تحديث 11 سبتمبر 2026 (ولم يكن هناك تحديث أحدث مدرجاً في 22 ديسمبر 2026)؛ وتصفه ملاحظات الإصدار بأنه الإصدار الأول. ولا تذكر الصفحة أي مستودع للشيفرة المصدرية.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي تؤكدها المصادر',
        content: [
          '**كل بند أدناه مأخوذ من وصف Google Play أو سياسة الخصوصية.**',
        ],
        items: [
          '**سبعة نماذج مدمجة.** SmolLM2 360M وQwen2.5 0.5B وTinyLlama 1.1B وLlama 3.2 1B وQwen2.5 1.5B وGemma 2 2B وLlama 3.2 3B، ويعرض كل منها حجم تنزيله قبل أن تلتزم به؛ ويمكن التبديل بين النماذج دون مغادرة الدردشة.',
          '**نماذجك الخاصة.** يمكنك لصق رابط مباشر لأي ملف GGUF.',
          '**محادثات محفوظة.** تُخزَّن المحادثات في قاعدة بيانات على الجهاز، ويكتب النموذج العناوين، وتُعرض صيغة markdown وكتل الكود مع نسخ بنقرة واحدة، ويمكن مسح كل المحادثات دفعة واحدة.',
          '**واجهة API محلية اختيارية.** نقطة نهاية HTTP متوافقة مع OpenAI على المنفذ 11434 تتيح لـ curl أو Python SDK أو سكربتاتك استخدام نموذج الهاتف عبر Wi-Fi أو USB مع البث. وهي معطّلة افتراضياً وتعرض إشعاراً أثناء تفعيلها.',
          '**المتطلبات.** تذكر الصفحة نحو 1 إلى 3 GB من ذاكرة RAM الفارغة بحسب النموذج، وتقول إن النماذج الأكبر أبطأ بوضوح على الهواتف الأقدم.',
          '**العمل دون اتصال.** يذكر الوصف أن التطبيق يواصل العمل والهاتف في وضع الطيران؛ وأصغر نموذج، SmolLM2 360M، حجم تنزيله 369 MB.',
        ],
        note: 'يتفق وصف المتجر وسياسة الخصوصية على هذه النقاط. والنسخة المثبّتة هي المرجع الأخير.',
      },
      models: {
        id: 'models-languages',
        title: 'النماذج المدمجة: التراخيص واللغات',
        content: [
          '**من بين النماذج المدمجة السبعة، يذكر Qwen2.5 وحده الصينية واليابانية والكورية ضمن اللغات المدعومة؛ أما Llama 3.2 فيذكر الألمانية والفرنسية والإسبانية والبرتغالية دون اليابانية أو الكورية.** يجمع الجدول أسماء التراخيص من شروط خدمة المطوّر مع بيانات اللغات في بطاقة النموذج لدى كل ناشر، وقد قُرئت في 22 ديسمبر 2026.',
        ],
        columns: ['النموذج', 'الترخيص (الشروط)', 'اللغات (بطاقة النموذج)'],
        rows: [
          {
            'النموذج': 'SmolLM2 360M',
            'الترخيص (الشروط)': 'Apache 2.0',
            'اللغات (بطاقة النموذج)': 'الإنجليزية أساساً',
          },
          {
            'النموذج': 'Qwen2.5 0.5B, 1.5B',
            'الترخيص (الشروط)': 'Apache 2.0',
            'اللغات (بطاقة النموذج)': '29+ منها الصينية واليابانية والكورية والألمانية',
          },
          {
            'النموذج': 'TinyLlama 1.1B',
            'الترخيص (الشروط)': 'Apache 2.0',
            'اللغات (بطاقة النموذج)': 'الإنجليزية (وسم اللغة في البطاقة)',
          },
          {
            'النموذج': 'Llama 3.2 1B, 3B',
            'الترخيص (الشروط)': 'Llama 3.2 Community License',
            'اللغات (بطاقة النموذج)': 'الإنجليزية والألمانية والفرنسية والإسبانية + 4',
          },
          {
            'النموذج': 'Gemma 2 2B',
            'الترخيص (الشروط)': 'Gemma Terms of Use',
            'اللغات (بطاقة النموذج)': 'الإنجليزية',
          },
        ],
        note: 'يدعم Llama 3.2 رسمياً الإنجليزية والألمانية والفرنسية والإيطالية والبرتغالية والهندية والإسبانية والتايلاندية. وقد يرد النموذج بلغات أخرى لكن الناشر لا يدرجها. ولا تذكر الصفحة أي إصدار أو تكميم لكل نموذج يضمّه التطبيق؛ ولم يُختبر سلوكها في هذا التطبيق ولا بلغتك.',
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية واستخدام الشبكة',
        content: [
          '**بحسب سياسة الخصوصية، تبقى الرسائل والردود في قاعدة بيانات خاصة على الجهاز، ولا يُرسل أي موجّه إلى خادم.** لا يوجد حساب، وتقول الصفحة إنه لا توجد إعلانات. ويذكر قسم Data safety في Google Play عبارتَي «No data collected» و«No data shared with third parties».',
          'السياسة أكثر تفصيلاً من هذه البطاقة. فهي تقول إن التطبيق يستخدم Google Firebase Analytics لتسجيل أحداث مجهولة: أسماء الأحداث واسم النموذج وطول الرسالة بالأحرف (لا نصها) والمدد ومعرّف مجهول لنسخة التطبيق ومعلومات الجهاز القياسية. وتذكر أيضاً تنزيل النماذج من المضيف الذي تختاره (huggingface.co افتراضياً) وطلب قراءة فقط إلى Google Cloud Firestore عند بدء التشغيل لكتالوج النماذج والتحقق من التحديثات. ويذكر وصف Google Play نفسه عبارة «Anonymous usage analytics only, never message content» (تحليلات استخدام مجهولة فقط، وليس محتوى الرسائل)؛ لذا فالبطاقة وحدها هي ما يختلف عن السياسة في شأن التحليلات، وتبقى السياسة المصدر الأشمل.',
          'لا تتطلب واجهة API المحلية الاختيارية أي مصادقة: تقول السياسة إن أي جهاز على شبكتك يستطيع الوصول إلى الهاتف يمكنه إرسال موجّهات وقراءة الردود، وتنصح بتفعيلها فقط على شبكات تثق بها.',
          'تضيف [شروط الخدمة](https://on-device-llm-ff80d.web.app/terms.html)، التي جرى تحديثها آخر مرة في 24 أغسطس 2026، أن التطبيق يُقدَّم «كما هو» وقد يتغير أو يتوقف في أي وقت، وأن لكل نموذج يُنزَّل ترخيص ناشره الخاص. وتذكر أن المطوّر لا يستطيع مراقبة ما يُولَّد على جهازك ولا ترشيحه، وتطلب ألا تعرّض الواجهة المحلية (API) على شبكة لا تثق بها. وتخضع الشروط لقوانين الهند.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم يُعثر على شيفرة مصدرية عامة للتطبيق، لذا لا يمكن التحقق من أي من هذه الادعاءات في الكود، ولم تدقق PromptQuorum حركة الشبكة. وينبغي لمن يتعامل مع مواد سرية أن يتحقق من السلوك على جهازه أولاً.',
          },
        ],
      },
      checkOffline: {
        id: 'check-offline',
        title: 'كيف تتحقق من العمل دون اتصال على هاتفك',
        content: [
          '**يمكن تجربة العمل دون اتصال على هاتفك في دقائق قليلة ودون أدوات إضافية.** هذه الخطوات اقتراح مبني على صفحة المتجر والسياسة، وليست اختباراً أجرته PromptQuorum.',
        ],
        items: [
          '**نزّل نموذجاً واحداً عبر Wi-Fi.** أصغر نموذج هو SmolLM2 360M بحجم 369 MB.',
          '**فعّل وضع الطيران.** افتح محادثة جديدة وأرسل رسالة؛ ورد النموذج دون اتصال يبيّن أنه يعمل دون شبكة، كما تذكر الصفحة.',
          '**راجع استخدام البيانات.** دردش قليلاً ثم افتح شاشة استخدام البيانات لكل تطبيق في إعدادات هاتفك (تختلف بحسب إصدار Android). تُظهر حجم البيانات التي نقلها التطبيق وليس محتواها.',
          '**أبقِ واجهة API المحلية معطّلة ما لم تحتجها.** فهي بلا مصادقة، لذا فعّلها فقط على شبكة تثق بها؛ ويعرض التطبيق إشعاراً أثناء عملها.',
          '**امسح بياناتك بعد الاختبار.** تقول السياسة إن إلغاء تثبيت التطبيق أو مسح مساحة تخزينه يحذف المحادثات والنماذج والإعدادات.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو Android الذين يريدون تطبيق دردشة مجانياً يعمل دون اتصال مع اختيار نماذجهم بأنفسهم.** استيراد GGUF عبر رابط هو السبب الرئيسي لتجربته.',
          '**المطوّرون الذين يريدون نقطة نهاية يستضيفها الهاتف على شبكة موثوقة.** وواجهة API المحلية هي السبب الآخر.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الأداء العملي.** لم تُختبر السرعة واستهلاك البطارية وجودة الإجابات، ولم يؤكد أحد هنا أن الدردشة تعمل في وضع الطيران.',
          '**بيئة التشغيل.** تقول الصفحة إن النماذج ملفات GGUF لكنها لا تسمّي محرك الاستدلال.',
          '**الترخيص والكود المصدري.** لم نعثر على مستودع عام، لذا يُعامل التطبيق بوصفه مغلق المصدر؛ ويحمل كل نموذج أيضاً ترخيصه الخاص من ناشره.',
          '**المشتريات داخل التطبيق.** التثبيت مجاني ولا يذكر الوصف أي مشتريات أو إعلانات، لكن بطاقة Data safety لا تذكر نموذجاً تجارياً.',
          '**جهة اتصال المطوّر.** تعرض سياسة الخصوصية وشروط الخدمة عنوان اتصال نموذجياً (SUPPORT@EXAMPLE.COM)؛ أما بريد الدعم فموجود في صفحة Google Play.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الرئيسي'],
        rows: [
          {
            'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
            'المنصات': 'iOS وAndroid',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'عميل دردشة مفتوح المصدر على الجهاز مع مكتبة نماذج خاصة به',
          },
          {
            'التطبيق': '[Private Mind](/ar/power-local-llm/private-mind-review)',
            'المنصات': 'iOS وAndroid',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'دردشة مفتوحة المصدر دون اتصال مع أسئلة وأجوبة عن المستندات على الجهاز واختبارات أداء',
          },
          {
            'التطبيق': '[ToolNeuron](/ar/power-local-llm/toolneuron-review)',
            'المنصات': 'Android',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'تطبيق ذكاء اصطناعي مفتوح المصدر ومشفّر على الجهاز لنظام Android',
          },
          {
            'التطبيق': '[Google AI Edge Gallery](/ar/power-local-llm/google-ai-edge-gallery-review)',
            'المنصات': 'iOS وAndroid',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الرئيسي': 'تطبيق مفتوح المصدر على الجهاز من فريق AI Edge في Google',
          },
          {
            'التطبيق': '[Off Grid AI](/ar/power-local-llm/off-grid-ai-review)',
            'المنصات': 'iOS وAndroid وسطح المكتب',
            'السعر / الترخيص': 'مجاني جزئياً / MIT (الجوال)',
            'الفرق الرئيسي': 'دردشة مفتوحة المصدر مع نماذج الرؤية والصور والصوت',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيراً؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل On Device LLM هو نفسه On Device AI أو AI on Device؟',
            a: 'لا. هذان تطبيقان منفصلان لـ iPhone وMac من مطوّرين آخرين؛ أما هذا التطبيق فهو تطبيق Android باسم الحزمة com.ondevicellm.',
          },
          {
            q: 'هل يمكنني استخدام نموذج غير موجود في القائمة؟',
            a: 'تقول الصفحة إنه يمكنك لصق رابط مباشر لأي نموذج GGUF. ويعتمد حسن تشغيل نموذج معيّن على ذاكرة RAM في هاتفك، ويحدد ناشره ترخيصه.',
          },
          {
            q: 'هل يعمل على iPhone أو سطح المكتب؟',
            a: 'لم نعثر على نسخة كهذه؛ ويصفه موقع المطوّر بأنه دردشة ذكاء اصطناعي على الجهاز لنظام Android.',
          },
          {
            q: 'هل يوجد ملف APK لتطبيق On Device LLM، وهل أثبّته يدوياً؟',
            a: 'لا يحتوي موقع المطوّر على رابط تنزيل، وGoogle Play هو المصدر الرسمي الوحيد الذي وجدته هذه المراجعة، لذا ثبّت التطبيق من Google Play. لا يمكن ربط ملف APK من موقع طرف ثالث بالمطوّر، ولا تغطيه هذه المراجعة.',
          },
          {
            q: 'ماذا تعني ondevicellm؟',
            a: 'ondevicellm هو الجزء الأخير من اسم حزمة Android وهو com.ondevicellm، الذي يحدّد التطبيق في Google Play. ويعرض المتجر التطبيق بعنوان «Local LLM».',
          },
          {
            q: 'بماذا يختلف On Device LLM عن PocketPal AI؟',
            a: 'كلاهما يشغّل نماذج GGUF على الهاتف. أما On Device LLM فلم يُعثر له على مستودع شيفرة عام وهو لنظام Android فقط ويذكر واجهة API محلية اختيارية متوافقة مع OpenAI؛ بينما [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) بترخيص MIT ومتاح لنظامي iOS وAndroid.',
          },
          {
            q: 'هل يجيب On Device LLM بالألمانية أو اليابانية أو الكورية؟',
            a: 'يتوقف ذلك على النموذج. يذكر Qwen2.5 الألمانية واليابانية والكورية ضمن لغاته المدعومة؛ ويذكر Llama 3.2 الألمانية دون اليابانية أو الكورية؛ ويُدرج SmolLM2 وTinyLlama وGemma 2 كنماذج إنجليزية. ولم تُختبر جودة الإجابات بكل لغة هنا.',
          },
          {
            q: 'كم من الذاكرة (RAM) الحرة يحتاج On Device LLM؟',
            a: 'تذكر الصفحة نحو 1 إلى 3 GB من الذاكرة الحرة بحسب النموذج، على جهاز 64 بت بنظام Android 7.0 أو أحدث، وتشير إلى أن النماذج الأكبر أبطأ بوضوح على الهواتف الأقدم. وSmolLM2 بحجم 369 MB هو الأصغر بين النماذج السبعة.',
          },
          {
            q: 'هل ما زال On Device LLM يتلقى تحديثات؟',
            a: 'يذكر Google Play أن آخر تحديث كان في 11 سبتمبر 2026 (الإصدار 1.0)، أي قبل 102 يوماً من 22 ديسمبر 2026؛ لذا تحمل هذه الصفحة تحذير انقطاع الصيانة إلى أن يُتحقق من تحديث أحدث.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'On Device LLM تطبيق دردشة مجاني لنظام Android بطرح واضح للعمل دون اتصال واستيراد روابط GGUF وواجهة API محلية، لكنه لم يتلقَّ أي تحديث منذ 11 سبتمبر 2026، ولم يُعثر له على مستودع شيفرة عام، ويعرض أكثر من 1000 عملية تنزيل، ولم تُختبر ادعاءاته بشأن العمل دون اتصال والخصوصية. يناسب من يريد تجربة مساعد صغير بلا حساب ويقبل هذه المخاطر؛ ومن يريد عميلاً مفتوح المصدر وصيانته نشطة فعليه مقارنته بـ [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) أو [Private Mind](/ar/power-local-llm/private-mind-review).',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[On Device LLM على Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm) — الوصف وملاحظات الإصدار وتاريخ التحديث وعدد التنزيلات وقسم Data safety، جرى التحقق منها في 22 ديسمبر 2026.',
          '[موقع On Device LLM](https://on-device-llm-ff80d.web.app/) — موقع المطوّر، جرى التحقق منه في 22 ديسمبر 2026.',
          '[سياسة خصوصية On Device LLM](https://on-device-llm-ff80d.web.app/privacy) — التعامل مع البيانات والتحليلات وطلبات الشبكة وواجهة API المحلية؛ آخر تحديث في 24 أغسطس 2026.',
          '[شروط خدمة On Device LLM](https://on-device-llm-ff80d.web.app/terms.html) — الترخيص، وتراخيص نماذج الأطراف الثالثة، وواجهة API المحلية، والقانون الواجب التطبيق؛ آخر تحديث في 24 أغسطس 2026.',
          '[Qwen2.5](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct), [Llama 3.2](https://huggingface.co/meta-llama/Llama-3.2-1B-Instruct), [SmolLM2](https://huggingface.co/HuggingFaceTB/SmolLM2-360M-Instruct), [Gemma 2](https://huggingface.co/google/gemma-2-2b-it), [TinyLlama](https://huggingface.co/TinyLlama/TinyLlama-1.1B-Chat-v1.0) — بطاقات النماذج في Hugging Face: بيانات اللغات والتراخيص، قُرئت في 22 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — عميل دردشة مجاني مفتوح المصدر على الجهاز لنظامي iOS وAndroid.',
          '[مراجعة Private Mind](/ar/power-local-llm/private-mind-review) — تطبيق دردشة مجاني دون اتصال بترخيص MIT لـ iPhone وAndroid.',
          '[مراجعة ToolNeuron](/ar/power-local-llm/toolneuron-review) — تطبيق ذكاء اصطناعي مفتوح المصدر ومشفّر على الجهاز لنظام Android.',
          '[مراجعة Google AI Edge Gallery](/ar/power-local-llm/google-ai-edge-gallery-review) — تطبيق الذكاء الاصطناعي المفتوح المصدر على الجهاز من Google.',
          '[أفضل تطبيقات النماذج اللغوية المحلية لنظام Android في 2026](/ar/power-local-llm/best-local-llm-apps-android-2026) — الملخص الأوسع لتطبيقات Android.',
          '[الذكاء الاصطناعي المحلي على Android في 2026](/ar/power-local-llm/local-ai-on-android-guide) — ما الممكن على الهاتف والتطبيقات التي نغطيها.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/on-device-llm-review-hero-zh.webp',
    title: 'On Device LLM 评测：适用于 Android 的免费离线聊天应用',
    seoTitle: 'On Device LLM 评测：免费离线 Android 聊天',
    intro:
      'On Device LLM 是一款适用于 Android 的免费聊天应用。根据其 Google Play 页面和隐私政策，它在手机上运行开放权重语言模型，无需账号。Google Play 上的标题是“Local LLM”；它与 iPhone 和 Mac 应用 On Device AI 及 AI on Device 是不同的应用。本评测反映其应用商店页面以及开发者网站和隐私政策在 2026 年 12 月 22 日的情况。',
    metaDescription:
      'On Device LLM 评测：免费 Android 聊天应用，未找到公开源代码，称可离线运行开放权重模型，支持导入 GGUF 和本地 API。内容基于商店页面和隐私政策，未经实测。',
    twitterDescription:
      'On Device LLM 评测：一款称其 AI 离线运行的免费 Android 应用。Google Play 页面和隐私政策的说法、两者在数据分析上的差异，以及未经核实的部分。',
    audience:
      '希望使用可自选模型的免费离线聊天应用的 Android 用户，并且需要了解哪些内容已被来源确认、哪些没有，以及该项目有多新。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'On Device LLM 评测',
    targetKeywords: [
      'on device llm 应用评测',
      '安卓 本地 llm 应用',
      '安卓 离线 llm gguf',
      '在安卓手机上运行 llama 3.2',
      '安卓 本地 openai 兼容 api',
      'com.ondevicellm',
      'on device llm apk',
      'ondevicellm',
      'on device llm 与 pocketpal 对比',
    ],
    current_models_mentioned: ['SmolLM2 360M', 'Qwen2.5 0.5B', 'TinyLlama 1.1B', 'Llama 3.2 1B', 'Qwen2.5 1.5B', 'Gemma 2 2B', 'Llama 3.2 3B'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**警告：On Device LLM 自 2026 年 9 月 11 日（版本 1.0）以来未再更新，可能已无人维护——使用前请先确认它能在你的设备上正常运行。** **On Device LLM 是一款免费的 Android 应用（未找到公开源代码），称其在手机上运行 Llama 3.2 等开放权重模型，无需账号。**',
    quickAnswerTop: {
      zh: {
        question: 'On Device LLM 真的能离线运行吗？',
        answer:
          '根据其页面和隐私政策，确实如此：模型下载完成后，聊天在手机上运行，无需联网，消息文本不会发送到任何地方。这一点未经本评测测试，而且应用仍会为下载模型、读取启动配置和数据分析而访问网络。',
        bullets: [
          '可在 [Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm) 免费获取，需要 64 位 Android 7.0 或更高版本。',
          '内置七个模型，也可粘贴任意 GGUF 文件的链接。',
          '可选的 OpenAI 兼容 API，供你网络中的其他设备使用。',
          '自 2026 年 9 月 11 日以来未更新，因此适用停止维护警告。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '快速解答', anchor: 'quick-answer' },
      { label: 'On Device LLM 是什么？', anchor: 'what-is-on-device-llm' },
      { label: '获取方式', anchor: 'get-it' },
      { label: '来源已确认的功能', anchor: 'key-features' },
      { label: '内置模型：许可证与语言', anchor: 'models-languages' },
      { label: '隐私与网络使用', anchor: 'privacy' },
      { label: '如何自行验证离线说法', anchor: 'check-offline' },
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
            text: 'On Device LLM 是一款未找到公开源代码的 Android 应用，据其开发者称，它在手机上运行开放权重语言模型，无需账号、没有广告，聊天本身也不使用服务器。',
          },
          {
            type: 'plain-terms',
            text: '你从 Google Play 安装后，下载七个模型之一（或粘贴指向你自己的 GGUF 文件的链接）即可与它聊天；开发者没有说明运行这些模型的是哪款软件。',
          },
        ],
        items: [
          '开发者：印度的 Raushan kumar Pandey（以 Google Play 所列为准）；应用商店页面还显示署名“Feather AI”。',
          '发布时间与覆盖面：首个版本为 1.0，最后更新于 2026 年 9 月 11 日，Google Play 目前显示下载量 1K+，因此尚无足够的使用记录可供参考。',
          '平台：仅通过 Google Play 提供，需要 64 位设备上的 Android 7.0 或更高版本；未发现 iPhone、桌面或网页版本。',
          '维护情况：截至 2026 年 12 月 22 日，最后一次更新已过去 102 天，超过 3 个月的界限，因此适用停止维护警告。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测基于 Google Play 页面以及开发者网站和隐私政策，核实日期为 2026 年 12 月 22 日。未进行实际使用、基准测试或网络流量检查。',
          },
        ],
      },
      overview: {
        id: 'what-is-on-device-llm',
        title: 'On Device LLM 是什么？',
        content: [
          '**On Device LLM 是一款 Android 聊天应用，根据其 Google Play 页面，它用在手机上运行的开放权重模型回答提示，而不是调用云服务。** 该页面的标题是“Local LLM”，而开发者网站和隐私政策称之为“local LLM”，并将其描述为适用于 Android 的设备端 AI 聊天；本评测使用“On Device LLM”这一名称，以区别于 iPhone 和 Mac 应用 [On Device AI](/zh/power-local-llm/on-device-ai-review) 和 [AI on Device](/zh/power-local-llm/ai-on-device-review)，后两者的开发者、平台和包名都不同。',
          '页面注明开发者为印度的 Raushan kumar Pandey；Android 包名为 com.ondevicellm。该应用仅在 Google Play 上架。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**On Device LLM 与其他 Android 应用一样从 Google Play 安装，无需终端或账号。** 首次模型下载为 369 MB 或更大，因此首次运行需要网络连接和可用存储空间。',
        ],
        columns: ['平台', '获取方式'],
        rows: [
          {
            '平台': 'Android',
            '获取方式': '[Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm)（免费安装，需要 64 位 Android 7.0 或更高版本）',
          },
          {
            '平台': '网站',
            '获取方式': '[on-device-llm-ff80d.web.app](https://on-device-llm-ff80d.web.app/)（仅含法律页面的开发者网站）',
          },
          {
            '平台': '隐私政策',
            '获取方式': '[隐私政策](https://on-device-llm-ff80d.web.app/privacy)（最后更新于 2026 年 8 月 24 日）',
          },
        ],
        note: '所审版本：1.0，Google Play 显示最后更新于 2026 年 9 月 11 日（截至 2026 年 12 月 22 日未列出更新的版本）；发布说明称其为首个版本。该页面未列出任何源代码仓库。',
      },
      features: {
        id: 'key-features',
        title: '来源已确认的功能',
        content: [
          '**以下每一项均来自 Google Play 描述或隐私政策。**',
        ],
        items: [
          '**七个内置模型。** SmolLM2 360M、Qwen2.5 0.5B、TinyLlama 1.1B、Llama 3.2 1B、Qwen2.5 1.5B、Gemma 2 2B 和 Llama 3.2 3B，下载前会显示各自的下载大小；无需离开聊天界面即可切换模型。',
          '**你自己的模型。** 你可以粘贴任意 GGUF 文件的直接链接。',
          '**保存的聊天。** 对话存储在设备上的数据库中，标题由模型生成，Markdown 和代码块可渲染并支持一键复制，也可一次性清除所有聊天。',
          '**可选的本地 API。** 端口 11434 上的 OpenAI 兼容 HTTP 端点，让 curl、Python SDK 或你自己的脚本可以通过 Wi-Fi 或 USB 使用手机上的模型，并支持流式输出。它默认关闭，启用时会显示通知。',
          '**运行要求。** 页面称根据模型不同，大约需要 1 至 3 GB 的可用内存，并称在较旧的手机上，较大的模型明显更慢。',
          '**离线说明。** 商店描述称，手机开启飞行模式后应用仍可使用；最小的模型 SmolLM2 360M 下载大小为 369 MB。',
        ],
        note: '应用商店描述与隐私政策在这些方面一致。最终以已安装的版本为准。',
      },
      models: {
        id: 'models-languages',
        title: '内置模型：许可证与语言',
        content: [
          '**在七个内置模型中，只有 Qwen2.5 把中文、日语和韩语列为支持语言；Llama 3.2 列出了德语、法语、西班牙语和葡萄牙语，但没有日语和韩语。** 下表把开发者服务条款中的许可证名称与各发布者模型卡上的语言说明放在一起，读取于 2026 年 12 月 22 日。',
        ],
        columns: ['模型', '许可证（服务条款）', '语言（模型卡）'],
        rows: [
          {
            '模型': 'SmolLM2 360M',
            '许可证（服务条款）': 'Apache 2.0',
            '语言（模型卡）': '主要为英语',
          },
          {
            '模型': 'Qwen2.5 0.5B、1.5B',
            '许可证（服务条款）': 'Apache 2.0',
            '语言（模型卡）': '29+ 种，含中文、日语、韩语、德语',
          },
          {
            '模型': 'TinyLlama 1.1B',
            '许可证（服务条款）': 'Apache 2.0',
            '语言（模型卡）': '英语（模型卡语言标签）',
          },
          {
            '模型': 'Llama 3.2 1B、3B',
            '许可证（服务条款）': 'Llama 3.2 Community License',
            '语言（模型卡）': '英语、德语、法语、西班牙语等 8 种',
          },
          {
            '模型': 'Gemma 2 2B',
            '许可证（服务条款）': 'Gemma Terms of Use',
            '语言（模型卡）': '英语',
          },
        ],
        note: 'Llama 3.2 官方支持英语、德语、法语、意大利语、葡萄牙语、印地语、西班牙语和泰语。模型也可能用其他语言回答，但发布者并未列出。商店页面没有说明应用搭载的是每个模型的哪个版本或量化方式；它们在本应用中以及用你的语言表现如何，未经测试。',
      },
      privacy: {
        id: 'privacy',
        title: '隐私与网络使用',
        content: [
          '**根据隐私政策，消息和回复保存在设备上的私有数据库中，任何提示都不会发送到服务器。** 无需账号，页面称没有广告。Google Play 的数据安全（Data safety）部分写明“未收集数据”和“未与第三方共享数据”。',
          '政策比该说明卡更详细。它称应用使用 Google Firebase Analytics 记录匿名事件：事件名称、模型名称、消息长度（以字符数计，而非文本本身）、时长、匿名的应用实例 ID 和标准设备信息。政策还列出了从你所选主机（默认为 huggingface.co）下载模型，以及启动时一次只读的 Google Cloud Firestore 请求，用于获取模型目录和检查更新。Google Play 的描述本身写有“Anonymous usage analytics only, never message content”（仅匿名使用分析，绝不包含消息内容），因此在数据分析上只有数据安全卡片与政策不一致，政策是更完整的来源。',
          '可选的本地 API 没有身份验证：政策称，网络中任何能访问该手机的设备都可以发送提示并读取回复，并建议只在你信任的网络上启用它。',
          '[服务条款](https://on-device-llm-ff80d.web.app/terms.html)（最后更新于 2026 年 8 月 24 日）补充说明：应用按“现状”提供，可能随时变更或停止提供，每个下载的模型适用其发布者自己的许可证。条款称开发者无法监控或过滤在你的设备上生成的内容，并要求你不要把本地 API 暴露在不信任的网络上。条款适用印度法律。',
        ],
        callouts: [
          {
            type: 'note',
            text: '未找到该应用的公开源代码，因此这些说法均无法通过代码核查，PromptQuorum 也未审计其网络流量。处理机密材料的人应先在自己的设备上核实其行为。',
          },
        ],
      },
      checkOffline: {
        id: 'check-offline',
        title: '如何在自己的手机上验证离线说法',
        content: [
          '**离线说法可以在自己的手机上用几分钟验证，无需额外工具。** 以下步骤是基于商店页面和政策给出的建议，并非 PromptQuorum 做过的测试。',
        ],
        items: [
          '**用 Wi-Fi 下载一个模型。** 最小的是 SmolLM2 360M，大小为 369 MB。',
          '**开启飞行模式。** 新建一个对话并发送提示词；在没有网络的情况下收到回复，就说明这个模型确实可以不联网运行，与商店页面所述一致。',
          '**查看流量使用。** 聊一会儿后，在手机“设置”里打开按应用统计的流量页面（不同 Android 版本略有差异）。它能显示应用传输了多少数据，但看不到数据内容。',
          '**不需要时让本地 API 保持关闭。** 它没有身份验证，只应在你信任的网络上开启；运行期间应用会显示通知。',
          '**测试后清除数据。** 按政策所述，卸载应用或清除其存储，会删除聊天记录、模型和设置。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人使用',
        items: [
          '**想要一款可自选模型的免费离线聊天应用的 Android 用户。** 通过链接导入 GGUF 是尝试它的主要理由。',
          '**希望在可信网络上使用手机作为端点的开发者。** 本地 API 是另一个理由。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**实际使用表现。** 速度、耗电和回答质量均未测试，这里也没有人确认过聊天能否在飞行模式下工作。',
          '**运行时。** 页面称模型是 GGUF 文件，但没有说明所用的推理引擎。',
          '**许可证与源代码。** 未发现公开的代码仓库，因此该应用按闭源对待；每个模型还带有其发布者各自的许可证。',
          '**应用内购买。** 安装免费，描述中也没有提到任何购买项目或广告，但数据安全说明卡没有说明商业模式。',
          '**开发者联系方式。** 隐私政策和服务条款都显示了占位的联系地址（SUPPORT@EXAMPLE.COM）；支持邮箱位于 Google Play 页面上。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
          {
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '平台': 'iOS、Android',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '开源的设备端聊天客户端，自带模型库',
          },
          {
            '应用': '[Private Mind](/zh/power-local-llm/private-mind-review)',
            '平台': 'iOS、Android',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '开源离线聊天，支持设备端文档问答和基准测试',
          },
          {
            '应用': '[ToolNeuron](/zh/power-local-llm/toolneuron-review)',
            '平台': 'Android',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '适用于 Android 的开源加密设备端 AI 应用',
          },
          {
            '应用': '[Google AI Edge Gallery](/zh/power-local-llm/google-ai-edge-gallery-review)',
            '平台': 'iOS、Android',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': '来自 Google AI Edge 团队的开源设备端应用',
          },
          {
            '应用': '[Off Grid AI](/zh/power-local-llm/off-grid-ai-review)',
            '平台': 'iOS、Android、桌面',
            '价格 / 许可证': '免费增值 / MIT（移动端）',
            '主要区别': '开源聊天，另含视觉、图像和语音模型',
          },
        ],
        note: '竞品信息变化频繁；请在各应用自己的页面上确认其当前价格、许可证和平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'On Device LLM 与 On Device AI 或 AI on Device 是同一个应用吗？',
            a: '不是。那两款是其他开发者的独立 iPhone 和 Mac 应用；这一款是包名为 com.ondevicellm 的 Android 应用。',
          },
          {
            q: '我可以使用列表之外的模型吗？',
            a: '页面称你可以粘贴任意 GGUF 模型的直接链接。某个模型能否流畅运行取决于你手机的内存，其许可证则由发布者决定。',
          },
          {
            q: '它能在 iPhone 或桌面上使用吗？',
            a: '未发现这样的版本；开发者网站将其描述为适用于 Android 的设备端 AI 聊天。',
          },
          {
            q: 'On Device LLM 有 APK 吗？应该手动安装吗？',
            a: '开发者网站没有下载链接，本评测找到的唯一官方来源是 Google Play，所以请通过 Google Play 安装。第三方镜像站的 APK 无法确认出自开发者，本评测也不涵盖这类文件。',
          },
          {
            q: '“ondevicellm”是什么意思？',
            a: '“ondevicellm”是 Android 包名 com.ondevicellm 的后半部分，用于在 Google Play 上标识这款应用。商店中该应用的标题是“Local LLM”。',
          },
          {
            q: 'On Device LLM 与 PocketPal AI 有何不同？',
            a: '两者都在手机上运行 GGUF 模型。On Device LLM 未找到公开源代码仓库、仅支持 Android，并提供可选的兼容 OpenAI 的本地 API；[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review) 采用 MIT 许可证，支持 iOS 和 Android。',
          },
          {
            q: 'On Device LLM 能用中文、德语、日语或韩语回答吗？',
            a: '取决于所选模型。Qwen2.5 把中文、德语、日语和韩语列为支持语言；Llama 3.2 列出德语，但没有中文、日语和韩语；SmolLM2、TinyLlama 和 Gemma 2 被列为英语模型。各语言的回答质量在此未经测试。',
          },
          {
            q: 'On Device LLM 需要多少空闲内存？',
            a: '商店页面称，按模型不同大约需要 1 到 3 GB 空闲内存，设备需为 64 位、Android 7.0 或更高版本，并提到较大的模型在旧手机上明显更慢。369 MB 的 SmolLM2 是七个模型中最小的。',
          },
          {
            q: 'On Device LLM 还在更新吗？',
            a: 'Google Play 显示最后一次更新是 2026 年 9 月 11 日（版本 1.0），比 2026 年 12 月 22 日早 102 天；因此在核实到更新的版本之前，本页保留停止维护警告。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'On Device LLM 是一款免费的 Android 聊天应用，主打离线，支持导入 GGUF 链接并提供本地 API，但自 2026 年 9 月 11 日以来未再更新，未找到公开源代码仓库，下载量显示为 1K+，其离线和隐私说法均未经测试。它适合想试用无需账号的小型助手并接受这些风险的读者；想要开源且持续维护的客户端，可对比 [PocketPal AI](/zh/power-local-llm/pocketpal-ai-review) 或 [Private Mind](/zh/power-local-llm/private-mind-review)。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Google Play 上的 On Device LLM](https://play.google.com/store/apps/details?id=com.ondevicellm) — 描述、更新说明、更新日期、下载量和数据安全部分，核实于 2026 年 12 月 22 日。',
          '[On Device LLM 网站](https://on-device-llm-ff80d.web.app/) — 开发者网站，核实于 2026 年 12 月 22 日。',
          '[On Device LLM 隐私政策](https://on-device-llm-ff80d.web.app/privacy) — 数据处理、数据分析、网络请求和本地 API；最后更新于 2026 年 8 月 24 日。',
          '[On Device LLM 服务条款](https://on-device-llm-ff80d.web.app/terms.html) — 许可、第三方模型许可证、本地 API、适用法律；最后更新于 2026 年 8 月 24 日。',
          '[Qwen2.5](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct), [Llama 3.2](https://huggingface.co/meta-llama/Llama-3.2-1B-Instruct), [SmolLM2](https://huggingface.co/HuggingFaceTB/SmolLM2-360M-Instruct), [Gemma 2](https://huggingface.co/google/gemma-2-2b-it), [TinyLlama](https://huggingface.co/TinyLlama/TinyLlama-1.1B-Chat-v1.0) — Hugging Face 模型卡：语言和许可证说明，读取于 2026 年 12 月 22 日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[PocketPal AI 评测](/zh/power-local-llm/pocketpal-ai-review) — 一款适用于 iOS 和 Android 的免费、开源设备端聊天客户端。',
          '[Private Mind 评测](/zh/power-local-llm/private-mind-review) — 一款适用于 iPhone 和 Android 的免费、MIT 许可的离线聊天应用。',
          '[ToolNeuron 评测](/zh/power-local-llm/toolneuron-review) — 一款适用于 Android 的开源、加密设备端 AI 应用。',
          '[Google AI Edge Gallery 评测](/zh/power-local-llm/google-ai-edge-gallery-review) — Google 的开源设备端 AI 应用。',
          '[2026 年最佳 Android 本地 LLM 应用](/zh/power-local-llm/best-local-llm-apps-android-2026) — 更全面的 Android 应用汇总。',
          '[2026 年 Android 上的本地 AI](/zh/power-local-llm/local-ai-on-android-guide) — 手机上能做什么，以及我们介绍的应用。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-26',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/on-device-llm-review-hero-ko.webp',
    title: 'On Device LLM 리뷰: Android용 무료 오프라인 채팅 앱',
    seoTitle: 'On Device LLM 리뷰: Android 무료 오프라인 앱',
    intro:
      'On Device LLM은 Google Play 게재 정보와 개인정보 처리방침에 따르면 계정 없이 오픈 웨이트 언어 모델을 휴대폰에서 실행하는 Android용 무료 채팅 앱입니다. Google Play에서는 "Local LLM"이라는 제목으로 등록되어 있으며, iPhone·Mac 앱인 On Device AI, AI on Device와는 다른 앱입니다. 이 리뷰는 2026년 12월 22일에 확인한 스토어 게재 정보와 개발자 웹사이트 및 개인정보 처리방침을 반영합니다.',
    metaDescription:
      'On Device LLM 리뷰: 오프라인 실행을 내세우는 무료 Android 채팅 앱으로 공개 소스는 확인되지 않았습니다. GGUF 가져오기와 로컬 API를 다룹니다.',
    twitterDescription:
      'On Device LLM 리뷰: AI가 오프라인으로 실행된다는 무료 Android 앱. Google Play 게재 정보와 개인정보 처리방침의 주장, 분석 항목에서 둘의 차이, 확인되지 않은 사항을 다룹니다.',
    audience:
      '원하는 모델을 직접 고를 수 있는 무료 오프라인 채팅 앱을 찾는 Android 이용자로, 출처가 무엇을 확인해 주고 무엇을 확인해 주지 않는지, 프로젝트가 얼마나 새로운지 알아야 하는 분들.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'On Device LLM 리뷰',
    targetKeywords: [
      'on device llm 앱 리뷰',
      '로컬 llm 안드로이드 앱',
      '오프라인 llm 안드로이드 gguf',
      '안드로이드 폰에서 llama 3.2 실행',
      '안드로이드 로컬 openai 호환 api',
      'com.ondevicellm',
      'on device llm apk',
      'ondevicellm',
      'on device llm pocketpal 비교',
    ],
    current_models_mentioned: ['SmolLM2 360M', 'Qwen2.5 0.5B', 'TinyLlama 1.1B', 'Llama 3.2 1B', 'Qwen2.5 1.5B', 'Gemma 2 2B', 'Llama 3.2 3B'],
    current_hardware_mentioned: ['Android'],
    leadAnswerBlock:
      '**경고: On Device LLM은 2026년 9월 11일(버전 1.0) 이후 업데이트가 없어 유지보수가 중단되었을 수 있습니다. 사용 전에 기기에서 정상 작동하는지 확인하십시오.** **On Device LLM은 Llama 3.2 같은 오픈 웨이트 모델을 계정 없이 휴대폰에서 실행한다고 밝히는, 공개 소스가 확인되지 않는 무료 Android 앱입니다.**',
    quickAnswerTop: {
      ko: {
        question: 'On Device LLM은 정말 오프라인으로 실행됩니까?',
        answer:
          '게재 정보와 개인정보 처리방침에 따르면 그렇습니다. 모델을 내려받은 뒤에는 인터넷 없이 휴대폰에서 채팅이 실행되며 메시지 텍스트는 어디로도 전송되지 않습니다. 이 리뷰에서는 테스트하지 않았으며, 앱은 모델 다운로드, 시작 시 설정 읽기, 분석을 위해 여전히 네트워크에 접속합니다.',
        bullets: [
          '[Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm)에서 무료, 64비트 Android 7.0 이상.',
          '기본 제공 모델 7개, 또는 GGUF 파일 링크를 붙여 넣어 사용.',
          '같은 네트워크의 다른 기기를 위한 선택형 OpenAI 호환 API.',
          '2026년 9월 11일 이후 업데이트가 없어 유지보수 중단 경고가 적용됩니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'On Device LLM이란 무엇인가?', anchor: 'what-is-on-device-llm' },
      { label: '어디서 받나요?', anchor: 'get-it' },
      { label: '출처로 확인되는 기능', anchor: 'key-features' },
      { label: '기본 제공 모델: 라이선스와 지원 언어', anchor: 'models-languages' },
      { label: '개인정보와 네트워크 사용', anchor: 'privacy' },
      { label: '오프라인 작동 직접 확인하기', anchor: 'check-offline' },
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
            text: 'On Device LLM은 공개 소스가 확인되지 않는 Android 앱으로, 개발자에 따르면 계정과 광고 없이 오픈 웨이트 언어 모델을 휴대폰에서 실행하며 채팅 자체에는 서버를 쓰지 않습니다.',
          },
          {
            type: 'plain-terms',
            text: 'Google Play에서 설치해 모델 7개 중 하나를 내려받거나(또는 직접 만든 GGUF 파일 링크를 붙여 넣어) 채팅합니다. 개발자는 모델을 실행하는 소프트웨어의 이름을 밝히지 않습니다.',
          },
        ],
        items: [
          '개발자: 인도의 Raushan kumar Pandey(Google Play 표기 기준)이며, 스토어 페이지에는 "Feather AI"라는 표기도 보입니다.',
          '연식과 도달 범위: 첫 릴리스는 버전 1.0이며 2026년 9월 11일에 마지막으로 업데이트되었고, Google Play에는 이제 다운로드 1K+가 표시되어 있으나 아직 검증된 이력이 부족합니다.',
          '플랫폼: Google Play를 통한 64비트 기기의 Android 7.0 이상만 지원하며, iPhone, 데스크톱, 웹 빌드는 찾지 못했습니다.',
          '유지보수: 마지막 업데이트는 2026년 12월 22일 기준 102일 전으로 3개월 기준을 넘었으므로 유지보수 중단 경고가 적용됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 Google Play 게재 정보와 개발자의 웹사이트 및 개인정보 처리방침을 2026년 12월 22일에 확인한 내용을 근거로 합니다. 직접 사용, 벤치마크, 네트워크 점검은 하지 않았습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-on-device-llm',
        title: 'On Device LLM이란 무엇인가?',
        content: [
          '**On Device LLM은 Google Play 게재 정보에 따르면 클라우드 서비스 대신 휴대폰에서 실행되는 오픈 웨이트 모델로 프롬프트에 답하는 Android 채팅 앱입니다.** 게재 제목은 "Local LLM"이고 개발자의 웹사이트와 개인정보 처리방침은 "local LLM"이라 부르며 Android용 온디바이스 AI 채팅이라고 설명합니다. 이 리뷰에서는 개발자, 플랫폼, 패키지 이름이 다른 iPhone·Mac 앱 [On Device AI](/ko/power-local-llm/on-device-ai-review), [AI on Device](/ko/power-local-llm/ai-on-device-review)와 구별하기 위해 "On Device LLM"이라고 부릅니다.',
          '게재 정보는 개발자를 인도의 Raushan kumar Pandey로 명시하며, Android 패키지 이름은 com.ondevicellm입니다. 앱은 Google Play에서만 배포됩니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '어디서 받나요?',
        content: [
          '**On Device LLM은 다른 Android 앱처럼 Google Play에서 설치하며, 터미널이나 계정이 필요 없습니다.** 첫 모델 다운로드는 369 MB 이상이므로 처음 실행할 때는 인터넷 연결과 여유 저장 공간이 필요합니다.',
        ],
        columns: ['플랫폼', '받는 곳'],
        rows: [
          {
            '플랫폼': 'Android',
            '받는 곳': '[Google Play](https://play.google.com/store/apps/details?id=com.ondevicellm) (무료 설치, 64비트 Android 7.0 이상)',
          },
          {
            '플랫폼': '웹사이트',
            '받는 곳': '[on-device-llm-ff80d.web.app](https://on-device-llm-ff80d.web.app/) (법적 고지 페이지만 있는 개발자 사이트)',
          },
          {
            '플랫폼': '개인정보 처리방침',
            '받는 곳': '[개인정보 처리방침](https://on-device-llm-ff80d.web.app/privacy) (2026년 8월 24일 마지막 업데이트)',
          },
        ],
        note: '확인한 버전은 1.0이며 Google Play에는 마지막 업데이트가 2026년 9월 11일로 표시되어 있고(2026년 12월 22일 기준으로 더 최신 업데이트는 없었습니다), 릴리스 노트는 이를 첫 릴리스라고 부릅니다. 게재 정보에는 소스 저장소가 나와 있지 않습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인되는 기능',
        content: [
          '**아래 항목은 모두 Google Play 설명 또는 개인정보 처리방침에서 가져온 것입니다.**',
        ],
        items: [
          '**기본 제공 모델 7개.** SmolLM2 360M, Qwen2.5 0.5B, TinyLlama 1.1B, Llama 3.2 1B, Qwen2.5 1.5B, Gemma 2 2B, Llama 3.2 3B이며, 선택 전에 각 다운로드 크기가 표시되고 채팅을 벗어나지 않고 모델을 바꿀 수 있습니다.',
          '**직접 구한 모델.** 어떤 GGUF 파일이든 직접 링크를 붙여 넣을 수 있습니다.',
          '**저장된 채팅.** 대화는 기기의 데이터베이스에 저장되고, 제목은 모델이 작성하며, 마크다운과 코드 블록은 원터치 복사와 함께 표시되고, 모든 채팅을 한 번에 지울 수 있습니다.',
          '**선택형 로컬 API.** 포트 11434의 OpenAI 호환 HTTP 엔드포인트로, curl, Python SDK 또는 직접 만든 스크립트가 Wi-Fi나 USB를 통해 휴대폰의 모델을 스트리밍으로 사용할 수 있습니다. 기본값은 꺼짐이며 활성화되어 있는 동안 알림을 표시합니다.',
          '**요구 사항.** 게재 정보에는 모델에 따라 대략 1~3 GB의 여유 RAM이 필요하다고 되어 있고, 더 큰 모델은 오래된 휴대폰에서 눈에 띄게 느리다고 적혀 있습니다.',
          '**오프라인 작동.** 설명에는 휴대폰을 비행기 모드로 두어도 앱이 작동한다고 되어 있으며, 가장 작은 모델인 SmolLM2 360M의 다운로드 크기는 369 MB입니다.',
        ],
        note: '스토어 설명과 개인정보 처리방침은 이 점들에서 일치합니다. 최종 기준은 설치된 빌드입니다.',
      },
      models: {
        id: 'models-languages',
        title: '기본 제공 모델: 라이선스와 지원 언어',
        content: [
          '**기본 제공 모델 7개 중 중국어, 일본어, 한국어를 지원 언어로 명시한 모델은 Qwen2.5뿐입니다. Llama 3.2는 독일어, 프랑스어, 스페인어, 포르투갈어를 명시하지만 일본어와 한국어는 명시하지 않습니다.** 이 표는 개발자 이용약관에 적힌 라이선스 이름과 각 게시자의 모델 카드에 있는 언어 설명을 함께 정리한 것이며, 2026년 12월 22일에 확인했습니다.',
        ],
        columns: ['모델', '라이선스(이용약관)', '지원 언어(모델 카드)'],
        rows: [
          {
            '모델': 'SmolLM2 360M',
            '라이선스(이용약관)': 'Apache 2.0',
            '지원 언어(모델 카드)': '주로 영어',
          },
          {
            '모델': 'Qwen2.5 0.5B, 1.5B',
            '라이선스(이용약관)': 'Apache 2.0',
            '지원 언어(모델 카드)': '29개 이상(중국어, 일본어, 한국어, 독일어 등)',
          },
          {
            '모델': 'TinyLlama 1.1B',
            '라이선스(이용약관)': 'Apache 2.0',
            '지원 언어(모델 카드)': '영어(모델 카드 언어 태그)',
          },
          {
            '모델': 'Llama 3.2 1B, 3B',
            '라이선스(이용약관)': 'Llama 3.2 Community License',
            '지원 언어(모델 카드)': '영어, 독일어, 프랑스어, 스페인어 외 4개',
          },
          {
            '모델': 'Gemma 2 2B',
            '라이선스(이용약관)': 'Gemma Terms of Use',
            '지원 언어(모델 카드)': '영어',
          },
        ],
        note: 'Llama 3.2가 공식 지원하는 언어는 영어, 독일어, 프랑스어, 이탈리아어, 포르투갈어, 힌디어, 스페인어, 태국어입니다. 모델이 다른 언어로 답할 수도 있지만 게시자는 이를 지원 언어로 올리지 않았습니다. 게재 정보에는 앱이 각 모델의 어떤 빌드나 양자화 버전을 탑재하는지 나와 있지 않으며, 이 앱과 한국어에서의 동작은 테스트하지 않았습니다.',
      },
      privacy: {
        id: 'privacy',
        title: '개인정보와 네트워크 사용',
        content: [
          '**개인정보 처리방침에 따르면 메시지와 답변은 기기의 비공개 데이터베이스에 머물며, 어떤 프롬프트도 서버로 전송되지 않습니다.** 계정이 없고 게재 정보에는 광고가 없다고 되어 있습니다. Google Play 데이터 보안 항목에는 "수집된 데이터 없음"과 "제3자와 공유되는 데이터 없음"이라고 표시되어 있습니다.',
          '처리방침은 이 카드보다 더 자세합니다. 앱은 Google Firebase Analytics를 사용해 익명 이벤트를 기록한다고 합니다. 이벤트 이름, 모델 이름, 메시지 길이(텍스트가 아닌 글자 수), 소요 시간, 익명 앱 인스턴스 ID, 표준 기기 정보입니다. 또한 선택한 호스트(기본값 huggingface.co)에서의 모델 다운로드와, 시작 시 모델 카탈로그와 업데이트 확인을 위한 Google Cloud Firestore 읽기 전용 요청도 명시합니다. Google Play 설명 자체에도 "Anonymous usage analytics only, never message content"(익명 사용 분석만, 메시지 내용은 제외)라고 되어 있으므로, 분석 항목에서 처리방침과 다른 것은 데이터 보안 카드뿐이며 처리방침이 더 상세한 출처입니다.',
          '선택형 로컬 API에는 인증이 없습니다. 처리방침에 따르면 휴대폰에 접근할 수 있는 네트워크상의 누구나 프롬프트를 보내고 답변을 읽을 수 있으며, 신뢰할 수 있는 네트워크에서만 사용하도록 권고합니다.',
          '[이용약관](https://on-device-llm-ff80d.web.app/terms.html)(2026년 8월 24일 마지막 업데이트)은 앱이 "있는 그대로" 제공되며 언제든 변경되거나 중단될 수 있고, 내려받은 각 모델에는 게시자의 라이선스가 적용된다고 덧붙입니다. 개발자는 기기에서 생성된 출력을 모니터링하거나 필터링할 수 없다고 하며, 신뢰할 수 없는 네트워크에는 로컬 API를 노출하지 말 것을 요청합니다. 준거법은 인도 법입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 앱은 소스 코드가 공개되어 있지 않아 위 주장은 어느 것도 코드에서 확인할 수 없으며, PromptQuorum은 네트워크 트래픽을 감사하지 않았습니다. 기밀 자료를 다루는 분은 먼저 본인 기기에서 동작을 직접 확인해야 합니다.',
          },
        ],
      },
      checkOffline: {
        id: 'check-offline',
        title: '내 휴대폰에서 오프라인 작동을 확인하는 방법',
        content: [
          '**오프라인 작동은 별도의 도구 없이 내 휴대폰에서 몇 분이면 시험해 볼 수 있습니다.** 아래 단계는 게재 정보와 처리방침에 근거한 제안이며, PromptQuorum이 수행한 테스트가 아닙니다.',
        ],
        items: [
          '**Wi-Fi로 모델 하나를 내려받습니다.** 가장 작은 모델은 SmolLM2 360M으로 369 MB입니다.',
          '**비행기 모드를 켭니다.** 새 채팅을 열어 프롬프트를 보내고, 연결 없이 답변이 오면 게재 정보에 적힌 대로 이 모델이 네트워크 없이 실행됨을 확인할 수 있습니다.',
          '**데이터 사용량을 확인합니다.** 잠시 채팅한 뒤 휴대폰 설정에서 앱별 데이터 사용량 화면을 엽니다(Android 버전에 따라 다릅니다). 앱이 주고받은 데이터의 양은 알 수 있지만 내용은 알 수 없습니다.',
          '**로컬 API는 필요하지 않으면 꺼 둡니다.** 인증이 없으므로 신뢰할 수 있는 네트워크에서만 켜십시오. 실행되는 동안 앱이 알림을 표시합니다.',
          '**테스트 후에는 데이터를 지웁니다.** 처리방침에 따르면 앱을 삭제하거나 저장 공간을 비우면 채팅, 모델, 설정이 삭제됩니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**원하는 모델을 직접 고를 수 있는 무료 오프라인 채팅 앱을 원하는 Android 이용자.** GGUF 링크 가져오기가 써 볼 만한 가장 큰 이유입니다.',
          '**신뢰할 수 있는 네트워크에서 휴대폰이 호스팅하는 엔드포인트를 원하는 개발자.** 로컬 API가 또 다른 이유입니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**실제 사용 성능.** 속도, 배터리 사용량, 답변 품질은 테스트하지 않았으며, 비행기 모드에서 채팅이 작동하는지도 이 리뷰에서 확인하지 않았습니다.',
          '**런타임.** 게재 정보는 모델이 GGUF 파일이라고 밝히지만 추론 엔진의 이름은 나와 있지 않습니다.',
          '**라이선스와 소스 코드.** 공개 저장소를 찾지 못해 앱을 비공개 소스로 간주하며, 각 모델에는 게시자가 정한 별도의 라이선스가 있습니다.',
          '**앱 내 구입.** 설치는 무료이고 설명에는 구입 항목이나 광고가 나와 있지 않지만, 데이터 보안 카드에는 수익 모델이 명시되어 있지 않습니다.',
          '**개발자 연락처.** 개인정보 처리방침과 이용약관 모두 자리 표시자 연락 주소(SUPPORT@EXAMPLE.COM)를 보여 주며, 지원 이메일은 Google Play 게재 정보에 있습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 앱과 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '핵심 차이'],
        rows: [
          {
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '플랫폼': 'iOS, Android',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '자체 모델 라이브러리를 갖춘 오픈 소스 온디바이스 채팅 클라이언트',
          },
          {
            '앱': '[Private Mind](/ko/power-local-llm/private-mind-review)',
            '플랫폼': 'iOS, Android',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '온디바이스 문서 Q&A와 벤치마크를 갖춘 오픈 소스 오프라인 채팅',
          },
          {
            '앱': '[ToolNeuron](/ko/power-local-llm/toolneuron-review)',
            '플랫폼': 'Android',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': 'Android용 오픈 소스 암호화 온디바이스 AI 앱',
          },
          {
            '앱': '[Google AI Edge Gallery](/ko/power-local-llm/google-ai-edge-gallery-review)',
            '플랫폼': 'iOS, Android',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '핵심 차이': 'Google AI Edge 팀이 만든 오픈 소스 온디바이스 앱',
          },
          {
            '앱': '[Off Grid AI](/ko/power-local-llm/off-grid-ai-review)',
            '플랫폼': 'iOS, Android, 데스크톱',
            '가격 / 라이선스': '부분 유료 / MIT(모바일)',
            '핵심 차이': '비전·이미지·음성 모델까지 다루는 오픈 소스 채팅',
          },
        ],
        note: '경쟁 앱의 세부 정보는 자주 바뀌므로 각 앱의 현재 가격, 라이선스, 플랫폼은 해당 앱의 게재 정보에서 확인하시기 바랍니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'On Device LLM은 On Device AI나 AI on Device와 같은 앱인가요?',
            a: '아니요. 그 앱들은 다른 개발자가 만든 별개의 iPhone·Mac 앱이며, 이 앱은 패키지 이름이 com.ondevicellm인 Android 앱입니다.',
          },
          {
            q: '목록에 없는 모델도 사용할 수 있나요?',
            a: '게재 정보에는 어떤 GGUF 모델이든 직접 링크를 붙여 넣을 수 있다고 되어 있습니다. 특정 모델이 잘 실행되는지는 휴대폰의 RAM에 달려 있으며, 라이선스는 게시자가 정합니다.',
          },
          {
            q: 'iPhone이나 데스크톱에서도 작동하나요?',
            a: '그런 빌드는 찾지 못했습니다. 개발자의 웹사이트는 이 앱을 Android용 온디바이스 AI 채팅이라고 설명합니다.',
          },
          {
            q: 'On Device LLM의 APK가 있나요? 직접 설치해도 되나요?',
            a: '개발자 웹사이트에는 다운로드 링크가 없으며, 이 리뷰에서 찾은 공식 배포처는 Google Play뿐이므로 Google Play에서 설치하십시오. 제3자 미러의 APK는 개발자와 연결할 수 없으며 이 리뷰의 범위에 포함되지 않습니다.',
          },
          {
            q: '"ondevicellm"은 무슨 뜻인가요?',
            a: '"ondevicellm"은 Google Play에서 앱을 식별하는 Android 패키지 이름 com.ondevicellm의 뒷부분입니다. 스토어에는 "Local LLM"이라는 제목으로 등록되어 있습니다.',
          },
          {
            q: 'On Device LLM과 PocketPal AI는 무엇이 다른가요?',
            a: '둘 다 휴대폰에서 GGUF 모델을 실행합니다. On Device LLM은 공개 소스 저장소가 확인되지 않고 Android 전용이며 선택형 OpenAI 호환 로컬 API를 제공한다고 되어 있고, [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)는 MIT 라이선스이며 iOS와 Android를 지원합니다.',
          },
          {
            q: 'On Device LLM은 한국어, 일본어, 독일어로 답하나요?',
            a: '모델에 따라 다릅니다. Qwen2.5는 한국어, 일본어, 독일어를 지원 언어로 명시합니다. Llama 3.2는 독일어는 명시하지만 한국어와 일본어는 명시하지 않습니다. SmolLM2, TinyLlama, Gemma 2는 영어 모델로 분류되어 있습니다. 언어별 답변 품질은 여기서 테스트하지 않았습니다.',
          },
          {
            q: 'On Device LLM에는 여유 RAM이 얼마나 필요한가요?',
            a: '게재 정보에는 모델에 따라 대략 1~3 GB의 여유 RAM이 필요하다고 되어 있으며, 64비트 기기의 Android 7.0 이상이 대상이고 큰 모델은 오래된 휴대폰에서 눈에 띄게 느리다고 적혀 있습니다. 369 MB의 SmolLM2가 7개 중 가장 작습니다.',
          },
          {
            q: 'On Device LLM은 지금도 업데이트되나요?',
            a: 'Google Play에 표시된 마지막 업데이트는 2026년 9월 11일(버전 1.0)로, 2026년 12월 22일보다 102일 전입니다. 따라서 더 최신 업데이트가 확인될 때까지 이 페이지에는 유지보수 중단 경고가 표시됩니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'On Device LLM은 오프라인이라는 분명한 장점, GGUF 링크 가져오기, 로컬 API를 갖춘 무료 Android 채팅 앱이지만, 2026년 9월 11일 이후 업데이트가 없고 공개 소스 저장소가 확인되지 않고 다운로드는 1K+로 표시되며, 오프라인 및 개인정보 주장은 테스트되지 않았습니다. 계정 없는 작은 어시스턴트를 써 보고 이런 위험을 감수할 수 있는 분께 맞으며, 오픈 소스이면서 활발히 유지보수되는 클라이언트를 원하는 분은 [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)나 [Private Mind](/ko/power-local-llm/private-mind-review)를 비교해 보시기 바랍니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Google Play의 On Device LLM](https://play.google.com/store/apps/details?id=com.ondevicellm) — 설명, 릴리스 노트, 업데이트 날짜, 다운로드 수, 데이터 보안 항목. 2026년 12월 22일 확인.',
          '[On Device LLM 웹사이트](https://on-device-llm-ff80d.web.app/) — 개발자 사이트. 2026년 12월 22일 확인.',
          '[On Device LLM 개인정보 처리방침](https://on-device-llm-ff80d.web.app/privacy) — 데이터 처리, 분석, 네트워크 요청, 로컬 API. 2026년 8월 24일 마지막 업데이트.',
          '[On Device LLM 이용약관](https://on-device-llm-ff80d.web.app/terms.html) — 라이선스, 제3자 모델 라이선스, 로컬 API, 준거법. 2026년 8월 24일 마지막 업데이트.',
          '[Qwen2.5](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct), [Llama 3.2](https://huggingface.co/meta-llama/Llama-3.2-1B-Instruct), [SmolLM2](https://huggingface.co/HuggingFaceTB/SmolLM2-360M-Instruct), [Gemma 2](https://huggingface.co/google/gemma-2-2b-it), [TinyLlama](https://huggingface.co/TinyLlama/TinyLlama-1.1B-Chat-v1.0) — Hugging Face 모델 카드: 언어 및 라이선스 설명. 2026년 12월 22일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — iOS·Android용 무료 오픈 소스 온디바이스 채팅 클라이언트.',
          '[Private Mind 리뷰](/ko/power-local-llm/private-mind-review) — iPhone·Android용 무료 MIT 라이선스 오프라인 채팅 앱.',
          '[ToolNeuron 리뷰](/ko/power-local-llm/toolneuron-review) — Android용 오픈 소스 암호화 온디바이스 AI 앱.',
          '[Google AI Edge Gallery 리뷰](/ko/power-local-llm/google-ai-edge-gallery-review) — Google의 오픈 소스 온디바이스 AI 앱.',
          '[2026년 Android용 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-android-2026) — Android 앱 전반을 다룬 종합 정리.',
          '[2026년 Android의 로컬 AI](/ko/power-local-llm/local-ai-on-android-guide) — 휴대폰에서 가능한 일과 이 사이트가 다루는 앱.',
        ],
      },
    },
  },
}
