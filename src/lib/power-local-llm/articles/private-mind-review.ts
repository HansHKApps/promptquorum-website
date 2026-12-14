// Private Mind Review: Open-Source Offline AI Chat for iPhone and Android
// Slug: private-mind-review
// Companion to: pocketpal-ai-review, google-ai-edge-gallery-review, mlc-chat-review, maid-review,
// best-local-llm-apps-android-2026, best-local-llm-apps-iphone-2026
// Sources: App Store + Google Play listings, the public GitHub repository (README, LICENSE, releases,
// model catalog, in-repo release notes and known-issues doc), website and privacy policy, all checked 2026-12-14 — no hands-on testing.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { starsFor } from '@/lib/power-local-llm/app-facts'
import { authorPerson } from '@/lib/author'

const st = {
  en: starsFor('en'), de: starsFor('de'), es: starsFor('es'), fr: starsFor('fr'), ja: starsFor('ja'), pt: starsFor('pt'), ar: starsFor('ar'), zh: starsFor('zh'), ko: starsFor('ko'),
}

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-03',
    dateModified: '2026-12-14',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/private-mind-review-hero-en.webp',
    title: 'Private Mind Review: Open-Source Offline AI Chat for iPhone and Android',
    seoTitle: 'Private Mind Review: Offline Open-Source AI Chat App',
    intro: 'Private Mind is a free, open-source chat app from [Software Mansion](https://swmansion.com), a Polish software company, that runs open-weight language models on an iPhone, iPad, or Android phone through the React Native ExecuTorch library. Beyond chat it offers document Q&A with source citations, Whisper dictation, vision-capable models, built-in benchmarks, answers read aloud, and an optional Web toggle that goes online. The source code is MIT-licensed on [GitHub](https://github.com/software-mansion-labs/private-mind). The latest release is 1.4.3 of 8 December 2026, and the repository was last updated on 14 December 2026. This review is based on the store listings, the project website, and the public repository, checked on 14 December 2026; PromptQuorum has not tested the app hands-on.',
    metaDescription: 'Private Mind AI review: a free, MIT-licensed local AI chat app for iPhone and Android with document Q&A, read aloud, optional web search, and limits.',
    twitterDescription: 'Private Mind review: Software Mansion\'s free, open-source (MIT) local AI chat app for iPhone and Android: document Q&A, vision models, read aloud, and an optional web search that goes online.',
    audience: 'iPhone, iPad, and Android users who want a free, open-source chat app that runs language models on the device, and who need to know exactly what stays offline, which models it offers, and what the sources do not confirm.',
    readTime: '9 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Private Mind review',
    targetKeywords: [
      'private mind app review',
      'private mind local ai',
      'software mansion private mind',
      'offline ai chat app iphone android',
      'react native executorch app',
      'open source local llm app mobile',
      'private mind vs pocketpal ai',
    ],
    current_models_mentioned: ['LFM 3', 'Qwen 3', 'LLaMA 3.2', 'Qwen 2.5', 'LFM 2.5', 'Gemma 4', 'Bielik'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Android', 'Apple M1'],
    leadAnswerBlock: '**Private Mind (version 1.4.3, released 8 December 2026) is a free, MIT-licensed chat app by Software Mansion that runs open-weight language models on iPhone, iPad, and Android with no account, and answers questions about your own PDF and text files with source citations.** Models are downloaded once from Hugging Face and then run offline through React Native ExecuTorch. The optional Web toggle fetches web pages, so the app is offline by default but not offline while that feature is in use.',
    quickAnswerTop: {
      en: {
        question: 'Does Private Mind really run fully offline and cost nothing?',
        answer: 'Per its listings and repository, yes for the core features: once a model is downloaded, chat, document Q&A, and dictation run on the phone, and the app is free with no account. The exception is the optional Web toggle, which goes online; model and voice downloads also need a connection.',
        bullets: [
          'Free on [Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=en) and the [App Store](https://apps.apple.com/us/app/id6746713439); source on [GitHub](https://github.com/software-mansion-labs/private-mind) under the MIT license.',
          'Models of about 0.4 to 4 GB each (per the repository\'s catalog) download from Hugging Face, then run on the phone.',
          'New since version 1.4.2: answers read aloud on the phone in seven languages.',
          `Checked on 14 December 2026: version 1.4.3, ${st.en('private-mind')} GitHub stars.`,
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
        label: 'What Is Private Mind?',
        anchor: 'what-is-private-mind',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'How to Get Started',
        anchor: 'getting-started',
      },
      {
        label: 'Which Models Does It Offer?',
        anchor: 'models-supported',
      },
      {
        label: 'Features Confirmed by the Sources',
        anchor: 'key-features',
      },
      {
        label: 'Privacy and Web Search',
        anchor: 'privacy',
      },
      {
        label: 'Trade-Offs: Benefits vs. Limitations',
        anchor: 'tradeoffs',
      },
      {
        label: 'Who Should Use It',
        anchor: 'who-should-use',
      },
      {
        label: 'What We Could Not Verify',
        anchor: 'who-should-not-use',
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
            text: 'Private Mind is a free, MIT-licensed iPhone, iPad, and Android app by Software Mansion that runs open-weight language models on the device, answers questions about your own documents, and offers an optional web search added in version 1.3.0.',
          },
          {
            type: 'plain-terms',
            text: 'You install it, download a model once, and then chat with it without an account or an internet connection; you can also give it PDFs and text files to question, and only the optional Web toggle sends requests to the internet.',
          },
        ],
        items: [
          'Developer: [Software Mansion](https://swmansion.com) (Software Mansion S.A. on Google Play), which describes itself as a software agency since 2012 and core React Native contributors; the app lives in its [software-mansion-labs](https://github.com/software-mansion-labs) GitHub organization.',
          'Price and license: free with no account; source code under the MIT license, with a bundled notice for the BSD-3-Clause-licensed ExecuTorch components.',
          'Models: 15 entries in the repository\'s catalog across LFM 3, Qwen 3, LLaMA 3.2, Qwen 2.5, LFM 2.5, Gemma 4, and a Polish-language model, four of them able to read images.',
          'Platforms: iPhone and iPad (iOS and iPadOS 17.0 or later), Macs with Apple M1 or later via the App Store, and 64-bit Android 13 or later through Google Play (since version 1.4.1).',
          'Activity: ten releases between 12 October and 8 December 2026, so the project is under active development.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the App Store and Google Play listings, the project website, and the public GitHub repository, checked on 14 December 2026. PromptQuorum has not tested or benchmarked the app.',
          },
        ],
      },
      overview: {
        id: 'what-is-private-mind',
        title: 'What Is Private Mind?',
        content: [
          '**Private Mind is a mobile chat app that runs open-weight language models locally instead of calling a cloud service.** According to its [README](https://github.com/software-mansion-labs/private-mind), all conversations happen on the device, there are no sign-ups or subscriptions, and models are not bundled: they are downloaded from Hugging Face on first use, so the first run needs a network connection.',
          'Under the hood it uses React Native ExecuTorch, a separate open-source library from the same company that wraps the ExecuTorch inference runtime for React Native apps. The app, the library, and the runtime are three different projects: Private Mind is the finished app reviewed here, React Native ExecuTorch is the library it is built on, and ExecuTorch is the runtime maintained in the PyTorch ecosystem.',
          'A name note: PrivateMind at [privatemind.com](https://www.privatemind.com/) is a different product, a private AI cloud for financial services run with Options Technology, and has no connection to this app that the sources state.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Private Mind is distributed through both mobile stores and as source code; all three links below are the ones the project\'s README lists.**',
        ],
        columns: ['Platform', 'Where to get it'],
        rows: [
          {
            Platform: 'iPhone / iPad',
            'Where to get it': '[App Store](https://apps.apple.com/us/app/id6746713439) (iOS and iPadOS 17.0 or later)',
          },
          {
            Platform: 'Mac (Apple M1+)',
            'Where to get it': 'Same App Store listing (shown as Mac availability)',
          },
          {
            Platform: 'Android',
            'Where to get it': '[Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=en) (64-bit, Android 13 or later; older phones stay on version 1.4.0)',
          },
          {
            Platform: 'Source code',
            'Where to get it': '[GitHub](https://github.com/software-mansion-labs/private-mind) (MIT)',
          },
          {
            Platform: 'Website',
            'Where to get it': '[privatemind.swmansion.com](https://privatemind.swmansion.com/)',
          },
          {
            Platform: 'Privacy policy',
            'Where to get it': '[App privacy policy](https://software-mansion-labs.github.io/private-mind)',
          },
        ],
        note: 'Current version: 1.4.3, published on the project\'s [releases page](https://github.com/software-mansion-labs/private-mind/releases) on 8 December 2026. The project states that devices with ARMv8.0 processors cannot run its models.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'How to Get Started',
        content: [
          '**Setup follows the order described in the README and store listings; PromptQuorum has not run these steps.**',
        ],
        numberedItems: [
          {
            title: 'Install the app',
            whyItMatters: 'Download Private Mind from the App Store or Google Play; no account or sign-up is required according to the listings.',
          },
          {
            title: 'Download a model on Wi-Fi',
            whyItMatters: 'Models are fetched from Hugging Face on first use and are about 1 to 3 GB each per the Play listing, so use Wi-Fi. The in-app list marks which models fit your device, per the README.',
          },
          {
            title: 'Run the built-in benchmark',
            whyItMatters: 'The Play listing suggests the benchmark if you are unsure which model your phone can handle; it measures speed and memory on your own hardware.',
          },
          {
            title: 'Chat, or attach a document',
            whyItMatters: 'Start a chat, or attach a PDF, TXT, Markdown, HTML, or CSV file and ask about it; answers link back to the passages they used.',
          },
          {
            title: 'Optionally turn on Web',
            whyItMatters: 'The Web toggle brings current information into a chat. Leave it off to keep a chat fully offline.',
          },
        ],
      },
      modelsSupported: {
        id: 'models-supported',
        title: 'Which Models Does It Offer?',
        itemHeadings: true,
        columns: ['Model family', 'Entries and sizes', 'Notes'],
        rows: [
          {
            'Model family': 'LFM 3',
            'Entries and sizes': '1.7B text (about 1.3 GB) and 2B vision (about 2 GB)',
            Notes: 'Text model reasons before answering; added in 1.3.5',
          },
          {
            'Model family': 'Qwen 3',
            'Entries and sizes': '0.6B and 1.7B (about 0.5 to 1.3 GB)',
            Notes: 'Labeled with reasoning in the catalog',
          },
          {
            'Model family': 'LLaMA 3.2',
            'Entries and sizes': '1B and 3B SpinQuant (about 1.1 to 2.4 GB)',
            Notes: 'Labeled as good at coding',
          },
          {
            'Model family': 'Qwen 2.5',
            'Entries and sizes': '0.5B, 1.5B, and 3B (about 0.4 to 2.1 GB)',
            Notes: 'Small to powerful options',
          },
          {
            'Model family': 'LFM 2.5',
            'Entries and sizes': '1.2B text, plus 1.6B and 450M vision models',
            Notes: 'The two VL entries accept images',
          },
          {
            'Model family': 'Gemma 4',
            'Entries and sizes': '2B text and 2B vision, sizes differ by platform',
            Notes: 'Text about 2.6 to 3 GB, vision about 2.8 to 4 GB',
          },
          {
            'Model family': 'Bielik v3.0',
            'Entries and sizes': 'About 0.9 GB',
            Notes: 'Polish-language model',
          },
        ],
        note: 'Entries and sizes come from the repository\'s catalog file for current app versions, read on 14 December 2026. Each model has its own license, separate from the app\'s MIT license, per the README. You can also import your own models.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the project\'s README, its in-repo release notes, or the store listings; none has been independently tested.**',
        ],
        items: [
          '**Document Q&A.** Attach a PDF, TXT, Markdown, HTML, or CSV file; retrieval and embeddings run on-device and answers link to the source passages (the Play listing names PDF and TXT).',
          '**Images and voice.** Send a photo to a vision-capable model, or dictate with Whisper speech-to-text transcribed on the device.',
          '**Built-in benchmarks.** Compare models on speed and memory on your own hardware before committing to one.',
          '**Conversation tools.** Fork a chat from any message, save system prompts as reusable presets, search chats, and export conversations.',
          '**Model Hub.** Curated open models grouped by family, plus import of your own models.',
          '**Web toggle (version 1.3.0).** Brings current information into a chat, shows the pages an answer used, and, according to the release notes, fetches and reads those pages on the device.',
          '**Read aloud (1.4.2).** A speaker button reads answers on the phone with Reverb TTS in German, English, Spanish, French, Italian, Polish, and Portuguese; you can also make a custom voice from a few seconds of audio you have the right to use.',
          '**Context size (1.4.1).** Choose Low, Medium, High, or Auto for how much a chat keeps in view; Auto starts at 4,096 tokens only on phones with 8 GB of RAM or more.',
        ],
        note: 'Feature lists differ slightly between the README, the website, and the two store descriptions (the Play text read does not mention web search or read aloud); the app\'s current build is the final authority.',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Web Search',
        content: [
          '**Core use runs on the device: the README says conversations, documents, and their embeddings stay on the phone and nothing is collected, and the App Store description says there is no telemetry and no server of the developer\'s.** The App Store privacy label reads Data Not Collected, and the app\'s privacy policy, dated 1 July 2025, says it collects no personal information and integrates no third-party analytics.',
          'The Google Play Data safety section says "No data collected" and encryption in transit, but also that app activity (app interactions and other actions) may be shared with third parties for analytics. The sources do not explain how that fits with the no-telemetry statement. With Web on, the repository\'s code sends the search query to DuckDuckGo, Brave, or Mojeek, the phone loads the pages itself, and site icons come from DuckDuckGo\'s icon service, so those services and sites see requests from your device. The privacy policy predates the web search added in September 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The source code is public, so these claims can be checked by anyone who builds the app, but PromptQuorum has not audited the code or the network traffic. Anyone handling confidential data should verify behavior with Web turned off and on.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Trade-Offs: Benefits vs. Limitations',
        columns: ['Benefit', 'What it means in real use', 'Limitation / caveat'],
        rows: [
          {
            Benefit: 'Free and open source',
            'What it means in real use': 'No account, no subscription, and the MIT-licensed code can be read and built.',
            'Limitation / caveat': 'Published in the company\'s labs GitHub organization; the sources state no support commitments.',
          },
          {
            Benefit: 'Documents on-device',
            'What it means in real use': 'Ask questions about your own files with clickable source passages.',
            'Limitation / caveat': 'Quality depends on the small model you load.',
          },
          {
            Benefit: 'Built-in benchmarks',
            'What it means in real use': 'You can see speed and memory on your phone before settling on a model.',
            'Limitation / caveat': 'Results are specific to one device; the project\'s own figures in [BENCHMARKS.md](https://github.com/software-mansion-labs/private-mind/blob/main/docs/BENCHMARKS.md) are developer-reported.',
          },
          {
            Benefit: 'Both mobile platforms',
            'What it means in real use': 'The same app is on iPhone, iPad, Android, and Apple-silicon Macs.',
            'Limitation / caveat': 'Models are limited to what its catalog and its import feature support.',
          },
          {
            Benefit: 'Optional web search',
            'What it means in real use': 'Answers can use current pages, with the pages shown.',
            'Limitation / caveat': 'Goes online, and the project\'s known-issues document reports empty results on JavaScript-heavy pages and 30 to 40 seconds to the first token with web search on.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**People who want a free, auditable offline chat app on a phone.** The MIT license and public repository make it checkable in a way closed apps are not.',
          '**People who want to question their own PDFs and notes privately.** On-device retrieval with citations is a headline feature.',
          '**Users deciding which model their phone can run.** The built-in benchmark and the in-app fit markers are designed for that.',
          '**Developers curious about React Native ExecuTorch.** The app is a working example built by the library\'s maintainers.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Hands-on performance.** PromptQuorum did not run the app, so speed, battery use, and answer quality are not assessed.',
          '**The Play data-sharing entry.** The listing declares app activity shared for analytics alongside a no-telemetry description; the sources do not reconcile the two.',
          '**Read-aloud voice terms.** The license and download size of the Reverb voice models were not checked.',
          '**Interface languages.** The App Store lists only English; how well a model answers in other languages depends on the model you load.',
          '**Not for users who need very large models.** The catalog tops out at models of roughly 4 GB, so heavier work belongs on a computer.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            App: '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            Platforms: 'iOS, Android',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source on-device chat client with its own model library',
          },
          {
            App: '[Google AI Edge Gallery](/power-local-llm/google-ai-edge-gallery-review)',
            Platforms: 'iOS, Android',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'Open-source on-device app from Google\'s AI Edge team',
          },
          {
            App: '[MLC Chat](/power-local-llm/mlc-chat-review)',
            Platforms: 'iOS, Android',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'Open-source on-device chat built on the MLC LLM engine',
          },
          {
            App: '[Maid](/power-local-llm/maid-review)',
            Platforms: 'Android, iOS',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source chat app for local GGUF models or remote providers',
          },
        ],
        note: 'Competitor details change often; confirm each app\'s current price, license, and platforms on its own listing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Private Mind free?',
            a: 'Yes. The store listings and the README describe it as free with no account or subscription, and the source code is under the MIT license. Check the stores for any change after 14 December 2026.',
          },
          {
            q: 'Can Private Mind read answers aloud?',
            a: 'Yes, since version 1.4.2, on the phone itself, in German, English, Spanish, French, Italian, Polish, and Portuguese. Japanese, Chinese, Arabic, and Korean voices are not listed.',
          },
          {
            q: 'Does it work offline?',
            a: 'Core chat, document Q&A, and dictation run on the device once a model is downloaded. The first model download and the optional Web toggle need an internet connection.',
          },
          {
            q: 'Which models can it run?',
            a: 'The repository\'s catalog lists 15 entries from seven families, between about 0.4 and 4 GB. Your own models can be imported, but the accepted formats were not stated.',
          },
          {
            q: 'Which iPhone or Android version does it need?',
            a: 'iOS or iPadOS 17.0 or later, or a 64-bit Android phone with Android 13 or later for current updates. Android 12 and older phones stay on version 1.4.0.',
          },
          {
            q: 'What does the Web toggle do?',
            a: 'It brings current web information into a chat and shows the pages used. It goes online, unlike the core features, and pages that load their content with JavaScript can come back empty, according to the project.',
          },
          {
            q: 'Does it run on a Mac or only on phones?',
            a: 'The App Store lists iPhone, iPad, and Macs with Apple M1 or later. The sources show no separate native desktop build.',
          },
          {
            q: 'How much RAM do I need?',
            a: 'The project website says 0.5B to 1B models run on most recent phones, a 3B model wants 6 GB or more, and aiming for 8 GB covers everything, including Gemma 4 and vision models. The Play listing recommends 4 GB or more for larger models.',
          },
          {
            q: 'Is it the same as PrivateMind at privatemind.com?',
            a: 'No. Private Mind is the phone app from Software Mansion S.A. in Kraków; PrivateMind at privatemind.com is a separate private AI cloud service for financial firms.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Private Mind is an open-source option among offline mobile chat apps: free, MIT-licensed, on iPhone, iPad, Android, and Apple-silicon Macs, built by a company that maintains the library it runs on, and updated often. Document Q&A with citations, Whisper dictation, vision models, benchmarks, and read aloud go beyond plain chat, and the public repository means its privacy claims can in principle be checked. Against that, the catalog stops at models of about 4 GB, the optional Web toggle goes online, current Android updates need Android 13, and the Play data-sharing entry is unexplained. It suits readers who want an auditable, free, offline-first phone app; readers who prefer a different open-source option can compare [PocketPal AI](/power-local-llm/pocketpal-ai-review) or [Google AI Edge Gallery](/power-local-llm/google-ai-edge-gallery-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Private Mind on the App Store](https://apps.apple.com/us/app/id6746713439): price, version, platform requirements, privacy label, and description, checked 14 December 2026.',
          '[Private Mind on Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=en): description, developer, download count, Data safety section, and update date, checked 14 December 2026.',
          '[private-mind on GitHub](https://github.com/software-mansion-labs/private-mind): README, MIT license file, releases, model catalog, benchmarks, search code, and known-issues document.',
          '[Private Mind website](https://privatemind.swmansion.com/): features, latest releases, and RAM guidance.',
          '[Private Mind privacy policy](https://software-mansion-labs.github.io/private-mind): dated 1 July 2025.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — a free, open-source on-device chat client for iOS and Android.',
          '[Google AI Edge Gallery Review](/power-local-llm/google-ai-edge-gallery-review) — Google\'s open-source on-device AI app.',
          '[MLC Chat Review](/power-local-llm/mlc-chat-review) — an open-source on-device chat app built on MLC LLM.',
          '[Maid Review](/power-local-llm/maid-review) — an open-source app for local GGUF models or remote providers.',
          '[Best Local LLM Apps for Android in 2026](/power-local-llm/best-local-llm-apps-android-2026) — the broader Android roundup.',
          '[Best Local LLM Apps for iPhone in 2026](/power-local-llm/best-local-llm-apps-iphone-2026) — the broader iPhone roundup.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Private Mind Review: Open-Source Offline AI Chat for iPhone and Android',
      description: 'Private Mind AI review: a free, MIT-licensed local AI chat app for iPhone and Android with document Q&A, read aloud, optional web search, and limits.',
      url: 'https://www.promptquorum.com/power-local-llm/private-mind-review',
      inLanguage: 'en',
      datePublished: '2026-10-03',
      dateModified: '2026-12-14',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: {
        '@type': 'Audience',
        audienceType: 'iPhone and Android users evaluating a free, open-source offline AI chat app',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Private Mind',
        },
        {
          '@type': 'Thing',
          name: 'React Native ExecuTorch',
        },
        {
          '@type': 'Thing',
          name: 'On-device AI',
        },
        {
          '@type': 'Thing',
          name: 'Local LLM',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/private-mind-review',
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
          name: 'Private Mind Review',
          item: 'https://www.promptquorum.com/power-local-llm/private-mind-review',
        },
      ],
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-03',
    dateModified: '2026-12-14',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/private-mind-review-hero-de.webp',
    title: 'Private-Mind-Rezension: Quelloffene Offline-KI-Chat-App für iPhone und Android',
    seoTitle: 'Private-Mind-Rezension: Quelloffene Offline-KI-Chat-App',
    intro: 'Private Mind ist eine kostenlose, quelloffene Chat-App des polnischen Softwareunternehmens [Software Mansion](https://swmansion.com), die Open-Weight-Sprachmodelle über die Bibliothek React Native ExecuTorch auf iPhone, iPad oder Android-Smartphone ausführt. Über den Chat hinaus bietet sie Dokumenten-Q&A mit Quellenangaben, Whisper-Diktat, Modelle mit Bildverständnis, integrierte Benchmarks, das Vorlesen von Antworten und einen optionalen Web-Schalter, der online geht. Der Quellcode steht unter MIT-Lizenz auf [GitHub](https://github.com/software-mansion-labs/private-mind). Die neueste Version ist 1.4.3 vom 8. Dezember 2026, das Repository wurde zuletzt am 14. Dezember 2026 aktualisiert. Diese Rezension stützt sich auf die Store-Einträge, die Projektwebsite und das öffentliche Repository, geprüft am 14. Dezember 2026; PromptQuorum hat die App nicht praktisch getestet.',
    metaDescription: 'Private Mind AI im Test: kostenlose, MIT-lizenzierte lokale KI-Chat-App für iPhone und Android mit Dokumentenfragen, Vorlesen, Websuche und Grenzen.',
    twitterDescription: 'Private-Mind-Rezension: die kostenlose, quelloffene (MIT) lokale KI-Chat-App von Software Mansion für iPhone und Android: Dokumenten-Q&A, Vision-Modelle, Vorlesen und eine optionale Websuche, die online geht.',
    audience: 'iPhone-, iPad- und Android-Nutzer, die eine kostenlose, quelloffene Chat-App wünschen, die Sprachmodelle auf dem Gerät ausführt, und die genau wissen müssen, was offline bleibt, welche Modelle sie anbietet und was die Quellen nicht bestätigen.',
    readTime: '9 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Private Mind Rezension',
    targetKeywords: [
      'private mind app test',
      'private mind lokale ki',
      'software mansion private mind',
      'offline ki chat app iphone android',
      'react native executorch app',
      'open source lokale llm app smartphone',
      'private mind vs pocketpal ai',
    ],
    current_models_mentioned: ['LFM 3', 'Qwen 3', 'LLaMA 3.2', 'Qwen 2.5', 'LFM 2.5', 'Gemma 4', 'Bielik'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Android', 'Apple M1'],
    leadAnswerBlock: '**Private Mind (Version 1.4.3, veröffentlicht am 8. Dezember 2026) ist eine kostenlose, MIT-lizenzierte Chat-App von Software Mansion, die Open-Weight-Sprachmodelle ohne Konto auf iPhone, iPad und Android ausführt und Fragen zu Ihren eigenen PDF- und Textdateien mit Quellenangaben beantwortet.** Modelle werden einmal von Hugging Face geladen und laufen dann über React Native ExecuTorch offline. Der optionale Web-Schalter ruft Webseiten ab: Die App ist also standardmäßig offline, aber nicht, während diese Funktion genutzt wird.',
    quickAnswerTop: {
      de: {
        question: 'Läuft Private Mind wirklich vollständig offline und kostet nichts?',
        answer: 'Laut Store-Einträgen und Repository ja, für die Kernfunktionen: Ist ein Modell geladen, laufen Chat, Dokumenten-Q&A und Diktat auf dem Smartphone, und die App ist kostenlos und ohne Konto nutzbar. Ausnahme ist der optionale Web-Schalter, der online geht; auch Modell- und Stimmen-Downloads brauchen eine Verbindung.',
        bullets: [
          'Kostenlos bei [Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=de) und im [App Store](https://apps.apple.com/de/app/id6746713439); Quellcode auf [GitHub](https://github.com/software-mansion-labs/private-mind) unter der MIT-Lizenz.',
          'Modelle von etwa 0,4 bis 4 GB (laut Katalog des Repositorys) werden von Hugging Face geladen und laufen dann auf dem Smartphone.',
          'Neu seit Version 1.4.2: Antworten werden auf dem Gerät in sieben Sprachen vorgelesen.',
          `Geprüft am 14. Dezember 2026: Version 1.4.3, ${st.de('private-mind')} GitHub-Sterne.`,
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
        label: 'Was ist Private Mind?',
        anchor: 'what-is-private-mind',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'So gelingt der Einstieg',
        anchor: 'getting-started',
      },
      {
        label: 'Welche Modelle bietet die App?',
        anchor: 'models-supported',
      },
      {
        label: 'Von den Quellen bestätigte Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenschutz und Websuche',
        anchor: 'privacy',
      },
      {
        label: 'Abwägungen: Vorteile vs. Einschränkungen',
        anchor: 'tradeoffs',
      },
      {
        label: 'Für wen sich die App eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht überprüfen konnten',
        anchor: 'who-should-not-use',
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
            text: 'Private Mind ist eine kostenlose, MIT-lizenzierte iPhone-, iPad- und Android-App von Software Mansion, die Open-Weight-Sprachmodelle auf dem Gerät ausführt, Fragen zu Ihren eigenen Dokumenten beantwortet und eine mit Version 1.3.0 ergänzte, optionale Websuche bietet.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App, laden einmal ein Modell herunter und chatten dann ohne Konto und ohne Internetverbindung damit; außerdem können Sie ihr PDFs und Textdateien zum Befragen geben, und nur der optionale Web-Schalter sendet Anfragen ins Internet.',
          },
        ],
        items: [
          'Entwickler: [Software Mansion](https://swmansion.com) (bei Google Play als Software Mansion S.A. geführt), das sich selbst als Softwareagentur seit 2012 und als zentralen React-Native-Mitwirkenden beschreibt; die App liegt in der GitHub-Organisation [software-mansion-labs](https://github.com/software-mansion-labs).',
          'Preis und Lizenz: kostenlos und ohne Konto; Quellcode unter der MIT-Lizenz, mit einem beigefügten Hinweis auf die BSD-3-Clause-lizenzierten ExecuTorch-Komponenten.',
          'Modelle: 15 Einträge im Katalog des Repositorys aus LFM 3, Qwen 3, LLaMA 3.2, Qwen 2.5, LFM 2.5, Gemma 4 und einem polnischsprachigen Modell, vier davon können Bilder lesen.',
          'Plattformen: iPhone und iPad (iOS und iPadOS 17.0 oder neuer), Macs mit Apple M1 oder neuer über den App Store sowie 64-Bit-Android ab Version 13 über Google Play (seit Version 1.4.1).',
          'Aktivität: zehn Veröffentlichungen zwischen dem 12. Oktober und dem 8. Dezember 2026, das Projekt wird also aktiv weiterentwickelt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension stützt sich auf die Einträge im App Store und bei Google Play, die Projektwebsite und das öffentliche GitHub-Repository, geprüft am 14. Dezember 2026. PromptQuorum hat die App weder getestet noch gebenchmarkt.',
          },
        ],
      },
      overview: {
        id: 'what-is-private-mind',
        title: 'Was ist Private Mind?',
        content: [
          '**Private Mind ist eine mobile Chat-App, die Open-Weight-Sprachmodelle lokal ausführt, statt einen Cloud-Dienst aufzurufen.** Laut [README](https://github.com/software-mansion-labs/private-mind) finden alle Unterhaltungen auf dem Gerät statt, es gibt weder Registrierung noch Abonnements, und Modelle sind nicht mitgeliefert: Sie werden bei der ersten Nutzung von Hugging Face geladen, sodass der erste Start eine Netzwerkverbindung braucht.',
          'Intern nutzt sie React Native ExecuTorch, eine eigenständige Open-Source-Bibliothek desselben Unternehmens, die die Inferenz-Laufzeitumgebung ExecuTorch für React-Native-Apps einbindet. App, Bibliothek und Laufzeitumgebung sind drei verschiedene Projekte: Private Mind ist die hier getestete fertige App, React Native ExecuTorch ist die Bibliothek, auf der sie aufbaut, und ExecuTorch ist die im PyTorch-Ökosystem gepflegte Laufzeitumgebung.',
          'Zum Namen: PrivateMind unter [privatemind.com](https://www.privatemind.com/) ist ein anderes Produkt, eine private KI-Cloud für Finanzdienstleister, betrieben mit Options Technology; eine Verbindung zu dieser App nennen die Quellen nicht.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Private Mind wird über beide mobilen Stores und als Quellcode verbreitet; die drei Links unten sind die, die das README des Projekts nennt.**',
        ],
        columns: ['Plattform', 'Bezugsquelle'],
        rows: [
          {
            Plattform: 'iPhone / iPad',
            Bezugsquelle: '[App Store](https://apps.apple.com/de/app/id6746713439) (iOS und iPadOS 17.0 oder neuer)',
          },
          {
            Plattform: 'Mac (Apple M1+)',
            Bezugsquelle: 'Derselbe App-Store-Eintrag (als Mac-Verfügbarkeit angezeigt)',
          },
          {
            Plattform: 'Android',
            Bezugsquelle: '[Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=de) (64 Bit, Android 13 oder neuer; ältere Geräte bleiben bei Version 1.4.0)',
          },
          {
            Plattform: 'Quellcode',
            Bezugsquelle: '[GitHub](https://github.com/software-mansion-labs/private-mind) (MIT)',
          },
          {
            Plattform: 'Website',
            Bezugsquelle: '[privatemind.swmansion.com](https://privatemind.swmansion.com/)',
          },
          {
            Plattform: 'Datenschutzerklärung',
            Bezugsquelle: '[Datenschutzerklärung der App](https://software-mansion-labs.github.io/private-mind)',
          },
        ],
        note: 'Aktuelle Version: 1.4.3, veröffentlicht am 8. Dezember 2026 auf der [Release-Seite](https://github.com/software-mansion-labs/private-mind/releases) des Projekts. Laut Projekt können Geräte mit ARMv8.0-Prozessoren die Modelle nicht ausführen.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'So gelingt der Einstieg',
        content: [
          '**Die Einrichtung folgt der Reihenfolge aus dem README und den Store-Einträgen; PromptQuorum hat diese Schritte nicht ausgeführt.**',
        ],
        numberedItems: [
          {
            title: 'App installieren',
            whyItMatters: 'Laden Sie Private Mind aus dem App Store oder von Google Play; laut den Einträgen ist weder ein Konto noch eine Registrierung nötig.',
          },
          {
            title: 'Modell per WLAN herunterladen',
            whyItMatters: 'Modelle werden bei der ersten Nutzung von Hugging Face geladen und sind laut Play-Eintrag je etwa 1 bis 3 GB groß, nutzen Sie daher WLAN. Laut README kennzeichnet die Liste in der App, welche Modelle zu Ihrem Gerät passen.',
          },
          {
            title: 'Integrierten Benchmark ausführen',
            whyItMatters: 'Der Play-Eintrag empfiehlt den Benchmark, wenn Sie unsicher sind, welches Modell Ihr Smartphone bewältigt; er misst Geschwindigkeit und Speicherbedarf auf Ihrer eigenen Hardware.',
          },
          {
            title: 'Chatten oder ein Dokument anhängen',
            whyItMatters: 'Starten Sie einen Chat oder hängen Sie eine PDF-, TXT-, Markdown-, HTML- oder CSV-Datei an und stellen Sie Fragen dazu; die Antworten verweisen auf die verwendeten Passagen.',
          },
          {
            title: 'Optional Web einschalten',
            whyItMatters: 'Der Web-Schalter holt aktuelle Informationen in einen Chat. Lassen Sie ihn aus, damit der Chat vollständig offline bleibt.',
          },
        ],
      },
      modelsSupported: {
        id: 'models-supported',
        title: 'Welche Modelle bietet die App?',
        itemHeadings: true,
        columns: ['Modellfamilie', 'Einträge und Größen', 'Hinweise'],
        rows: [
          {
            Modellfamilie: 'LFM 3',
            'Einträge und Größen': '1.7B Text (etwa 1,3 GB) und 2B Vision (etwa 2 GB)',
            Hinweise: 'Textmodell denkt vor der Antwort nach; seit 1.3.5',
          },
          {
            Modellfamilie: 'Qwen 3',
            'Einträge und Größen': '0.6B und 1.7B (etwa 0,5 bis 1,3 GB)',
            Hinweise: 'Im Katalog mit Reasoning gekennzeichnet',
          },
          {
            Modellfamilie: 'LLaMA 3.2',
            'Einträge und Größen': '1B und 3B SpinQuant (etwa 1,1 bis 2,4 GB)',
            Hinweise: 'Als gut zum Programmieren markiert',
          },
          {
            Modellfamilie: 'Qwen 2.5',
            'Einträge und Größen': '0.5B, 1.5B und 3B (etwa 0,4 bis 2,1 GB)',
            Hinweise: 'Von klein bis leistungsstark',
          },
          {
            Modellfamilie: 'LFM 2.5',
            'Einträge und Größen': '1.2B Text sowie 1.6B- und 450M-Vision-Modelle',
            Hinweise: 'Die beiden VL-Einträge nehmen Bilder an',
          },
          {
            Modellfamilie: 'Gemma 4',
            'Einträge und Größen': '2B Text und 2B Vision, Größe je nach Plattform',
            Hinweise: 'Text etwa 2,6 bis 3 GB, Vision etwa 2,8 bis 4 GB',
          },
          {
            Modellfamilie: 'Bielik v3.0',
            'Einträge und Größen': 'Etwa 0,9 GB',
            Hinweise: 'Polnischsprachiges Modell',
          },
        ],
        note: 'Einträge und Größen stammen aus der Katalogdatei des Repositorys für aktuelle App-Versionen, gelesen am 14. Dezember 2026. Laut README hat jedes Modell eine eigene Lizenz, unabhängig von der MIT-Lizenz der App. Eigene Modelle lassen sich importieren.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder der folgenden Punkte stammt aus dem README des Projekts, seinen Release Notes im Repository oder den Store-Einträgen; keiner wurde unabhängig getestet.**',
        ],
        items: [
          '**Dokumenten-Q&A.** Hängen Sie eine PDF-, TXT-, Markdown-, HTML- oder CSV-Datei an; Retrieval und Embeddings laufen auf dem Gerät, und Antworten verweisen auf die Quellpassagen (der Play-Eintrag nennt PDF und TXT).',
          '**Bilder und Sprache.** Senden Sie ein Foto an ein Modell mit Bildverständnis oder diktieren Sie mit Whisper-Spracherkennung, die auf dem Gerät transkribiert.',
          '**Integrierte Benchmarks.** Vergleichen Sie Modelle bei Geschwindigkeit und Speicherbedarf auf Ihrer eigenen Hardware, bevor Sie sich für eines entscheiden.',
          '**Unterhaltungswerkzeuge.** Einen Chat ab jeder Nachricht verzweigen, System-Prompts als wiederverwendbare Vorlagen speichern, Chats durchsuchen und Unterhaltungen exportieren.',
          '**Model Hub.** Kuratierte offene Modelle nach Familien gruppiert, dazu der Import eigener Modelle.',
          '**Web-Schalter (Version 1.3.0).** Holt aktuelle Informationen in einen Chat, zeigt die für eine Antwort genutzten Seiten und ruft diese Seiten laut den Release Notes auf dem Gerät ab und liest sie.',
          '**Vorlesen (1.4.2).** Eine Lautsprechertaste liest Antworten auf dem Smartphone mit Reverb TTS auf Deutsch, Englisch, Spanisch, Französisch, Italienisch, Polnisch und Portugiesisch vor; aus wenigen Sekunden Audio, an dem Sie die Rechte haben, lässt sich eine eigene Stimme erstellen.',
          '**Kontextgröße (1.4.1).** Wählen Sie Niedrig, Mittel, Hoch oder Auto, wie viel ein Chat im Blick behält; Auto beginnt nur auf Smartphones mit mindestens 8 GB RAM bei 4.096 Tokens.',
        ],
        note: 'Die Funktionslisten von README, Website und den beiden Store-Beschreibungen weichen leicht voneinander ab (der gelesene Play-Text erwähnt weder Websuche noch Vorlesen); maßgeblich ist der aktuelle Build der App.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Websuche',
        content: [
          '**Die Kernnutzung läuft auf dem Gerät: Laut README bleiben Unterhaltungen, Dokumente und ihre Embeddings auf dem Smartphone und es wird nichts erhoben; laut App-Store-Beschreibung gibt es keine Telemetrie und keinen Server des Entwicklers.** Das Datenschutzlabel im App Store lautet „Keine Daten erfasst“, und die auf den 1. Juli 2025 datierte Datenschutzerklärung der App gibt an, keine personenbezogenen Daten zu erheben und keine Analysedienste Dritter einzubinden.',
          'Der Abschnitt „Datensicherheit“ bei Google Play nennt „Keine Daten erhoben“ und Verschlüsselung bei der Übertragung, aber auch, dass App-Aktivitäten (App-Interaktionen und andere Aktionen) zu Analysezwecken an Dritte weitergegeben werden können. Wie das zur Aussage ohne Telemetrie passt, erklären die Quellen nicht. Ist Web eingeschaltet, sendet der Code im Repository die Suchanfrage an DuckDuckGo, Brave oder Mojeek, das Smartphone lädt die Seiten selbst, und Website-Symbole kommen vom Symboldienst von DuckDuckGo; diese Dienste und Seiten sehen also Anfragen Ihres Geräts. Die Datenschutzerklärung ist älter als die im September 2026 ergänzte Websuche.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Der Quellcode ist öffentlich, sodass jeder, der die App baut, diese Angaben prüfen kann, doch PromptQuorum hat weder den Code noch den Netzwerkverkehr geprüft. Wer vertrauliche Daten verarbeitet, sollte das Verhalten sowohl mit ausgeschaltetem als auch mit eingeschaltetem Web verifizieren.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Abwägungen: Vorteile vs. Einschränkungen',
        columns: ['Vorteil', 'Bedeutung in der Praxis', 'Einschränkung / Hinweis'],
        rows: [
          {
            Vorteil: 'Kostenlos und quelloffen',
            'Bedeutung in der Praxis': 'Kein Konto, kein Abonnement, und der MIT-lizenzierte Code lässt sich lesen und bauen.',
            'Einschränkung / Hinweis': 'Veröffentlicht in der Labs-GitHub-Organisation des Unternehmens; die Quellen nennen keine Support-Zusagen.',
          },
          {
            Vorteil: 'Dokumente auf dem Gerät',
            'Bedeutung in der Praxis': 'Fragen zu eigenen Dateien stellen, mit anklickbaren Quellpassagen.',
            'Einschränkung / Hinweis': 'Die Qualität hängt vom kleinen Modell ab, das Sie laden.',
          },
          {
            Vorteil: 'Integrierte Benchmarks',
            'Bedeutung in der Praxis': 'Sie sehen Geschwindigkeit und Speicherbedarf auf Ihrem Smartphone, bevor Sie sich für ein Modell entscheiden.',
            'Einschränkung / Hinweis': 'Ergebnisse gelten nur für ein Gerät; die eigenen Werte des Projekts in [BENCHMARKS.md](https://github.com/software-mansion-labs/private-mind/blob/main/docs/BENCHMARKS.md) sind Entwicklerangaben.',
          },
          {
            Vorteil: 'Beide mobilen Plattformen',
            'Bedeutung in der Praxis': 'Dieselbe App gibt es für iPhone, iPad, Android und Macs mit Apple Silicon.',
            'Einschränkung / Hinweis': 'Die Modelle beschränken sich auf das, was Katalog und Importfunktion unterstützen.',
          },
          {
            Vorteil: 'Optionale Websuche',
            'Bedeutung in der Praxis': 'Antworten können aktuelle Seiten nutzen, wobei die Seiten angezeigt werden.',
            'Einschränkung / Hinweis': 'Geht online; das Dokument des Projekts zu bekannten Problemen nennt leere Ergebnisse bei JavaScript-lastigen Seiten und 30 bis 40 Sekunden bis zum ersten Token bei aktiver Websuche.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Menschen, die eine kostenlose, prüfbare Offline-Chat-App auf dem Smartphone wollen.** Die MIT-Lizenz und das öffentliche Repository machen sie überprüfbar, anders als geschlossene Apps.',
          '**Menschen, die eigene PDFs und Notizen privat befragen möchten.** Retrieval auf dem Gerät mit Quellenangaben ist eine Kernfunktion.',
          '**Nutzer, die entscheiden wollen, welches Modell ihr Smartphone bewältigt.** Der integrierte Benchmark und die Eignungskennzeichnungen in der App sind genau dafür gedacht.',
          '**Entwickler, die sich für React Native ExecuTorch interessieren.** Die App ist ein funktionierendes Beispiel der Maintainer der Bibliothek.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Praktische Leistung.** PromptQuorum hat die App nicht ausgeführt; Tempo, Akkuverbrauch und Antwortqualität sind nicht bewertet.',
          '**Der Play-Eintrag zur Datenweitergabe.** Er nennt zu Analysezwecken geteilte App-Aktivitäten neben einer Beschreibung ohne Telemetrie; die Quellen lösen das nicht auf.',
          '**Bedingungen der Vorlesestimmen.** Lizenz und Downloadgröße der Reverb-Stimmmodelle wurden nicht geprüft.',
          '**Sprache der Oberfläche.** Der App Store führt nur Englisch; wie gut ein Modell auf Deutsch antwortet, hängt vom geladenen Modell ab.',
          '**Nichts für Nutzer sehr großer Modelle.** Der Katalog endet bei Modellen von rund 4 GB; schwerere Aufgaben gehören auf einen Computer.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wesentlicher Unterschied'],
        rows: [
          {
            App: '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            Plattformen: 'iOS, Android',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Quelloffener Chat-Client auf dem Gerät mit eigener Modellbibliothek',
          },
          {
            App: '[Google AI Edge Gallery](/de/power-local-llm/google-ai-edge-gallery-review)',
            Plattformen: 'iOS, Android',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            'Wesentlicher Unterschied': 'Quelloffene On-Device-App des AI-Edge-Teams von Google',
          },
          {
            App: '[MLC Chat](/de/power-local-llm/mlc-chat-review)',
            Plattformen: 'iOS, Android',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            'Wesentlicher Unterschied': 'Quelloffener Chat auf dem Gerät, aufgebaut auf der MLC-LLM-Engine',
          },
          {
            App: '[Maid](/de/power-local-llm/maid-review)',
            Plattformen: 'Android, iOS',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Quelloffene Chat-App für lokale GGUF-Modelle oder Remote-Anbieter',
          },
        ],
        note: 'Details zu Wettbewerbern ändern sich häufig; prüfen Sie aktuellen Preis, Lizenz und Plattformen jeder App in ihrem eigenen Eintrag.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Private Mind kostenlos?',
            a: 'Ja. Die Store-Einträge und das README beschreiben die App als kostenlos, ohne Konto und Abonnement, und der Quellcode steht unter der MIT-Lizenz. Prüfen Sie die Stores auf Änderungen nach dem 14. Dezember 2026.',
          },
          {
            q: 'Kann Private Mind Antworten vorlesen?',
            a: 'Ja, seit Version 1.4.2, direkt auf dem Smartphone, auf Deutsch, Englisch, Spanisch, Französisch, Italienisch, Polnisch und Portugiesisch. Japanische, chinesische, arabische und koreanische Stimmen sind nicht aufgeführt.',
          },
          {
            q: 'Funktioniert sie offline?',
            a: 'Chat, Dokumenten-Q&A und Diktat laufen auf dem Gerät, sobald ein Modell heruntergeladen ist. Der erste Modell-Download und der optionale Web-Schalter brauchen eine Internetverbindung.',
          },
          {
            q: 'Welche Modelle kann sie ausführen?',
            a: 'Der Katalog des Repositorys führt 15 Einträge aus sieben Familien mit etwa 0,4 bis 4 GB. Eigene Modelle lassen sich importieren, die akzeptierten Formate wurden aber nicht angegeben.',
          },
          {
            q: 'Welche iPhone- oder Android-Version ist nötig?',
            a: 'iOS oder iPadOS 17.0 oder neuer, oder für aktuelle Updates ein 64-Bit-Smartphone mit Android 13 oder neuer. Geräte mit Android 12 und älter bleiben bei Version 1.4.0.',
          },
          {
            q: 'Was macht der Web-Schalter?',
            a: 'Er holt aktuelle Webinformationen in einen Chat und zeigt die genutzten Seiten. Anders als die Kernfunktionen geht er online, und Seiten, die ihre Inhalte per JavaScript laden, können laut Projekt leer zurückkommen.',
          },
          {
            q: 'Läuft sie auf einem Mac oder nur auf Smartphones?',
            a: 'Der App Store führt iPhone, iPad und Macs mit Apple M1 oder neuer auf. Einen separaten nativen Desktop-Build zeigen die Quellen nicht.',
          },
          {
            q: 'Wie viel Arbeitsspeicher brauche ich?',
            a: 'Laut Projektwebsite laufen 0.5B- bis 1B-Modelle auf den meisten neueren Smartphones, ein 3B-Modell braucht 6 GB oder mehr, und mit 8 GB ist alles abgedeckt, auch Gemma 4 und Vision-Modelle. Der Play-Eintrag empfiehlt 4 GB oder mehr für größere Modelle.',
          },
          {
            q: 'Ist das dasselbe wie PrivateMind unter privatemind.com?',
            a: 'Nein. Private Mind ist die Smartphone-App der Software Mansion S.A. aus Krakau; PrivateMind unter privatemind.com ist ein eigener privater KI-Cloud-Dienst für Finanzunternehmen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Private Mind ist eine quelloffene Option unter den mobilen Offline-Chat-Apps: kostenlos, MIT-lizenziert, für iPhone, iPad, Android und Macs mit Apple Silicon, von einem Unternehmen, das die zugrunde liegende Bibliothek pflegt, und häufig aktualisiert. Dokumentenfragen mit Quellenangaben, Whisper-Diktat, Vision-Modelle, Benchmarks und Vorlesen gehen über reinen Chat hinaus, und das öffentliche Repository macht die Datenschutzangaben grundsätzlich prüfbar. Dagegen steht: Der Katalog endet bei Modellen von etwa 4 GB, der optionale Web-Schalter geht online, aktuelle Android-Updates brauchen Android 13, und der Play-Eintrag zur Datenweitergabe bleibt unerklärt. Sie eignet sich für alle, die eine prüfbare, kostenlose Offline-first-App fürs Smartphone wollen; wer eine andere Open-Source-Option bevorzugt, kann [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) oder [Google AI Edge Gallery](/de/power-local-llm/google-ai-edge-gallery-review) vergleichen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Private Mind im App Store](https://apps.apple.com/de/app/id6746713439): Preis, Version, Plattformanforderungen, Datenschutzlabel und Beschreibung, geprüft am 14. Dezember 2026.',
          '[Private Mind bei Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=de): Beschreibung, Entwickler, Downloadzahl, Datensicherheit und Aktualisierungsdatum, geprüft am 14. Dezember 2026.',
          '[private-mind auf GitHub](https://github.com/software-mansion-labs/private-mind): README, MIT-Lizenzdatei, Releases, Modellkatalog, Benchmarks, Suchcode und bekannte Probleme.',
          '[Website von Private Mind](https://privatemind.swmansion.com/): Funktionen, neueste Versionen und RAM-Empfehlungen.',
          '[Datenschutzerklärung von Private Mind](https://software-mansion-labs.github.io/private-mind): vom 1. Juli 2025.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — ein kostenloser, quelloffener Chat-Client auf dem Gerät für iOS und Android.',
          '[Google-AI-Edge-Gallery-Rezension](/de/power-local-llm/google-ai-edge-gallery-review) — Googles quelloffene KI-App für das Gerät.',
          '[MLC-Chat-Rezension](/de/power-local-llm/mlc-chat-review) — eine quelloffene Chat-App auf dem Gerät, aufgebaut auf MLC LLM.',
          '[Maid-Rezension](/de/power-local-llm/maid-review) — eine quelloffene App für lokale GGUF-Modelle oder Remote-Anbieter.',
          '[Beste lokale LLM-Apps für Android 2026](/de/power-local-llm/best-local-llm-apps-android-2026) — der breitere Android-Überblick.',
          '[Beste lokale LLM-Apps für das iPhone 2026](/de/power-local-llm/best-local-llm-apps-iphone-2026) — der breitere iPhone-Überblick.',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-03',
    dateModified: '2026-12-14',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/private-mind-review-hero-es.webp',
    title: 'Análisis de Private Mind: chat de IA offline y de código abierto para iPhone y Android',
    seoTitle: 'Análisis de Private Mind: chat de IA offline open source',
    intro: 'Private Mind es una app de chat gratuita y de código abierto de [Software Mansion](https://swmansion.com), una empresa de software polaca, que ejecuta modelos de lenguaje de pesos abiertos en un iPhone, iPad o móvil Android mediante la biblioteca React Native ExecuTorch. Además del chat, ofrece preguntas sobre documentos con citas, dictado con Whisper, modelos con visión, pruebas de rendimiento integradas, lectura en voz alta de las respuestas y un interruptor Web opcional que se conecta a internet. El código fuente está bajo licencia MIT en [GitHub](https://github.com/software-mansion-labs/private-mind). La última versión es la 1.4.3, del 8 de diciembre de 2026, y el repositorio se actualizó por última vez el 14 de diciembre de 2026. Esta reseña se basa en las fichas de las tiendas, la web del proyecto y el repositorio público, consultados el 14 de diciembre de 2026; PromptQuorum no ha probado la app.',
    metaDescription: 'Reseña de Private Mind AI: app de IA local gratuita con licencia MIT para iPhone y Android, con preguntas sobre documentos, voz, web y límites.',
    twitterDescription: 'Reseña de Private Mind: la app de chat de IA local gratuita y de código abierto (MIT) de Software Mansion para iPhone y Android: documentos, visión, lectura en voz alta y una búsqueda web opcional que se conecta a internet.',
    audience: 'Usuarios de iPhone, iPad y Android que quieren una app de chat gratuita y de código abierto que ejecute modelos de lenguaje en el dispositivo, y que necesitan saber con exactitud qué se queda offline, qué modelos ofrece y qué no confirman las fuentes.',
    readTime: '9 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de Private Mind',
    targetKeywords: [
      'opiniones app private mind',
      'private mind ia local',
      'software mansion private mind',
      'app de chat de ia offline iphone android',
      'app react native executorch',
      'app de llm local de código abierto para móvil',
      'private mind vs pocketpal ai',
    ],
    current_models_mentioned: ['LFM 3', 'Qwen 3', 'LLaMA 3.2', 'Qwen 2.5', 'LFM 2.5', 'Gemma 4', 'Bielik'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Android', 'Apple M1'],
    leadAnswerBlock: '**Private Mind (versión 1.4.3, publicada el 8 de diciembre de 2026) es una app de chat gratuita con licencia MIT de Software Mansion que ejecuta modelos de pesos abiertos en iPhone, iPad y Android sin cuenta, y responde preguntas sobre tus propios PDF y archivos de texto con citas.** Los modelos se descargan una vez de Hugging Face y luego funcionan sin conexión con React Native ExecuTorch. El interruptor Web opcional descarga páginas, así que la app es offline por defecto, pero no mientras se usa esa función.',
    quickAnswerTop: {
      es: {
        question: '¿Private Mind funciona realmente de forma totalmente offline y no cuesta nada?',
        answer: 'Según las fichas y el repositorio, sí en las funciones principales: con un modelo descargado, el chat, las preguntas sobre documentos y el dictado se ejecutan en el móvil, y la app es gratis y sin cuenta. La excepción es el interruptor Web opcional, que se conecta a internet; descargar modelos y voces también requiere conexión.',
        bullets: [
          'Gratis en [Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=es) y en la [App Store](https://apps.apple.com/es/app/id6746713439); código en [GitHub](https://github.com/software-mansion-labs/private-mind) bajo licencia MIT.',
          'Los modelos, de entre 0,4 y 4 GB según el catálogo del repositorio, se descargan de Hugging Face y después se ejecutan en el móvil.',
          'Novedad desde la versión 1.4.2: lectura en voz alta en el dispositivo en siete idiomas.',
          `Consultado el 14 de diciembre de 2026: versión 1.4.3, ${st.es('private-mind')} estrellas en GitHub.`,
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
        label: '¿Qué es Private Mind?',
        anchor: 'what-is-private-mind',
      },
      {
        label: 'Cómo obtenerla',
        anchor: 'get-it',
      },
      {
        label: 'Cómo empezar',
        anchor: 'getting-started',
      },
      {
        label: '¿Qué modelos ofrece?',
        anchor: 'models-supported',
      },
      {
        label: 'Funciones confirmadas por las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Privacidad y búsqueda web',
        anchor: 'privacy',
      },
      {
        label: 'Ventajas y limitaciones',
        anchor: 'tradeoffs',
      },
      {
        label: 'Para quién es',
        anchor: 'who-should-use',
      },
      {
        label: 'Lo que no pudimos verificar',
        anchor: 'who-should-not-use',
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
        title: 'Resumen',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Private Mind es una app gratuita y con licencia MIT para iPhone, iPad y Android de Software Mansion que ejecuta modelos de lenguaje de pesos abiertos en el dispositivo, responde preguntas sobre tus propios documentos y ofrece una búsqueda web opcional añadida en la versión 1.3.0.',
          },
          {
            type: 'plain-terms',
            text: 'La instalas, descargas un modelo una sola vez y después chateas con él sin cuenta ni conexión a internet; también puedes darle archivos PDF y de texto para hacerles preguntas, y solo el interruptor Web opcional envía solicitudes a internet.',
          },
        ],
        items: [
          'Desarrollador: [Software Mansion](https://swmansion.com) (Software Mansion S.A. en Google Play), que se describe como una agencia de software desde 2012 y colaboradora principal de React Native; la app está en su organización de GitHub [software-mansion-labs](https://github.com/software-mansion-labs).',
          'Precio y licencia: gratuita y sin cuenta; código fuente bajo la licencia MIT, con un aviso incluido para los componentes de ExecuTorch bajo licencia BSD-3-Clause.',
          'Modelos: 15 entradas en el catálogo del repositorio de LFM 3, Qwen 3, LLaMA 3.2, Qwen 2.5, LFM 2.5, Gemma 4 y un modelo en polaco; cuatro de ellos leen imágenes.',
          'Plataformas: iPhone y iPad (iOS y iPadOS 17.0 o posterior), Mac con Apple M1 o posterior desde la App Store y Android 13 o posterior de 64 bits en Google Play (desde la versión 1.4.1).',
          'Actividad: diez versiones entre el 12 de octubre y el 8 de diciembre de 2026, así que el proyecto se desarrolla activamente.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en las fichas de la App Store y Google Play, la web del proyecto y el repositorio público de GitHub, consultados el 14 de diciembre de 2026. PromptQuorum no ha probado ni medido la app.',
          },
        ],
      },
      overview: {
        id: 'what-is-private-mind',
        title: '¿Qué es Private Mind?',
        content: [
          '**Private Mind es una app de chat para móvil que ejecuta modelos de lenguaje de pesos abiertos en local en lugar de llamar a un servicio en la nube.** Según su [README](https://github.com/software-mansion-labs/private-mind), todas las conversaciones ocurren en el dispositivo, no hay registros ni suscripciones, y los modelos no vienen incluidos: se descargan desde Hugging Face en el primer uso, por lo que la primera ejecución necesita conexión de red.',
          'Por debajo usa React Native ExecuTorch, una biblioteca de código abierto independiente de la misma empresa que envuelve el entorno de ejecución de inferencia ExecuTorch para apps de React Native. La app, la biblioteca y el entorno de ejecución son tres proyectos distintos: Private Mind es la app terminada que se analiza aquí, React Native ExecuTorch es la biblioteca sobre la que está construida y ExecuTorch es el entorno de ejecución que se mantiene en el ecosistema de PyTorch.',
          'Sobre el nombre: PrivateMind en [privatemind.com](https://www.privatemind.com/) es otro producto, una nube privada de IA para servicios financieros operada con Options Technology; las fuentes no indican ninguna relación con esta app.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerla',
        content: [
          '**Private Mind se distribuye a través de las dos tiendas móviles y como código fuente; los tres enlaces siguientes son los que indica el README del proyecto.**',
        ],
        columns: ['Plataforma', 'Dónde obtenerla'],
        rows: [
          {
            Plataforma: 'iPhone / iPad',
            'Dónde obtenerla': '[App Store](https://apps.apple.com/es/app/id6746713439) (iOS y iPadOS 17.0 o posterior)',
          },
          {
            Plataforma: 'Mac (Apple M1+)',
            'Dónde obtenerla': 'La misma ficha de la App Store (aparece como disponibilidad para Mac)',
          },
          {
            Plataforma: 'Android',
            'Dónde obtenerla': '[Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=es) (64 bits, Android 13 o posterior; los móviles más antiguos se quedan en la versión 1.4.0)',
          },
          {
            Plataforma: 'Código fuente',
            'Dónde obtenerla': '[GitHub](https://github.com/software-mansion-labs/private-mind) (MIT)',
          },
          {
            Plataforma: 'Sitio web',
            'Dónde obtenerla': '[privatemind.swmansion.com](https://privatemind.swmansion.com/)',
          },
          {
            Plataforma: 'Política de privacidad',
            'Dónde obtenerla': '[Política de privacidad de la app](https://software-mansion-labs.github.io/private-mind)',
          },
        ],
        note: 'Versión actual: 1.4.3, publicada el 8 de diciembre de 2026 en la [página de versiones](https://github.com/software-mansion-labs/private-mind/releases) del proyecto. Según el proyecto, los dispositivos con procesadores ARMv8.0 no pueden ejecutar sus modelos.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Cómo empezar',
        content: [
          '**La configuración sigue el orden descrito en el README y en las fichas de las tiendas; PromptQuorum no ha ejecutado estos pasos.**',
        ],
        numberedItems: [
          {
            title: 'Instala la app',
            whyItMatters: 'Descarga Private Mind desde la App Store o Google Play; según las fichas, no se requiere cuenta ni registro.',
          },
          {
            title: 'Descarga un modelo con Wi-Fi',
            whyItMatters: 'Los modelos se descargan de Hugging Face en el primer uso y ocupan entre 1 y 3 GB cada uno según la ficha de Play, así que usa Wi-Fi. Según el README, la lista de la app marca cuáles caben en tu dispositivo.',
          },
          {
            title: 'Ejecuta la prueba de rendimiento integrada',
            whyItMatters: 'La ficha de Play sugiere usar la prueba de rendimiento si no estás seguro de qué modelo puede manejar tu teléfono; mide la velocidad y la memoria en tu propio hardware.',
          },
          {
            title: 'Chatea o adjunta un documento',
            whyItMatters: 'Inicia un chat, o adjunta un archivo PDF, TXT, Markdown, HTML o CSV y pregunta sobre él; las respuestas enlazan con los pasajes que usaron.',
          },
          {
            title: 'Activa Web si quieres',
            whyItMatters: 'El interruptor Web añade información actual a un chat. Déjalo apagado para que el chat siga sin conexión.',
          },
        ],
      },
      modelsSupported: {
        id: 'models-supported',
        title: '¿Qué modelos ofrece?',
        itemHeadings: true,
        columns: ['Familia de modelos', 'Entradas y tamaños', 'Notas'],
        rows: [
          {
            'Familia de modelos': 'LFM 3',
            'Entradas y tamaños': '1.7B de texto (unos 1,3 GB) y 2B con visión (unos 2 GB)',
            Notas: 'El de texto razona antes de responder; desde 1.3.5',
          },
          {
            'Familia de modelos': 'Qwen 3',
            'Entradas y tamaños': '0.6B y 1.7B (entre 0,5 y 1,3 GB)',
            Notas: 'El catálogo los marca con razonamiento',
          },
          {
            'Familia de modelos': 'LLaMA 3.2',
            'Entradas y tamaños': '1B y 3B SpinQuant (entre 1,1 y 2,4 GB)',
            Notas: 'Marcados como buenos para programar',
          },
          {
            'Familia de modelos': 'Qwen 2.5',
            'Entradas y tamaños': '0.5B, 1.5B y 3B (entre 0,4 y 2,1 GB)',
            Notas: 'De opciones pequeñas a potentes',
          },
          {
            'Familia de modelos': 'LFM 2.5',
            'Entradas y tamaños': '1.2B de texto y modelos de visión de 1.6B y 450M',
            Notas: 'Las dos entradas VL aceptan imágenes',
          },
          {
            'Familia de modelos': 'Gemma 4',
            'Entradas y tamaños': '2B de texto y 2B con visión, el tamaño varía según la plataforma',
            Notas: 'Texto entre 2,6 y 3 GB, visión entre 2,8 y 4 GB',
          },
          {
            'Familia de modelos': 'Bielik v3.0',
            'Entradas y tamaños': 'Unos 0,9 GB',
            Notas: 'Modelo en polaco',
          },
        ],
        note: 'Las entradas y tamaños vienen del archivo de catálogo del repositorio para las versiones actuales, leído el 14 de diciembre de 2026. Según el README, cada modelo tiene su propia licencia, aparte de la licencia MIT de la app. También puedes importar tus modelos.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada elemento siguiente procede del README del proyecto, de sus notas de versión en el repositorio o de las fichas de las tiendas; ninguno ha sido probado de forma independiente.**',
        ],
        items: [
          '**Preguntas sobre documentos.** Adjunta un archivo PDF, TXT, Markdown, HTML o CSV; la recuperación y los embeddings se ejecutan en el dispositivo y las respuestas enlazan con los pasajes de origen (la ficha de Play menciona PDF y TXT).',
          '**Imágenes y voz.** Envía una foto a un modelo con capacidad de visión, o dicta con Whisper, con la voz transcrita en el dispositivo.',
          '**Pruebas de rendimiento integradas.** Compara modelos en velocidad y memoria en tu propio hardware antes de decidirte por uno.',
          '**Herramientas de conversación.** Bifurca un chat desde cualquier mensaje, guarda indicaciones de sistema como preajustes reutilizables, busca en los chats y exporta las conversaciones.',
          '**Model Hub.** Modelos abiertos seleccionados y agrupados por familia, además de la importación de tus propios modelos.',
          '**Interruptor Web (versión 1.3.0).** Incorpora información actual a un chat, muestra las páginas que usó una respuesta y, según las notas de versión, obtiene y lee esas páginas en el dispositivo.',
          '**Lectura en voz alta (1.4.2).** Un botón lee las respuestas en el móvil con Reverb TTS en alemán, inglés, español, francés, italiano, polaco y portugués; también puedes crear una voz propia con unos segundos de audio sobre el que tengas derechos.',
          '**Tamaño de contexto (1.4.1).** Elige Bajo, Medio, Alto o Auto para definir cuánto recuerda un chat; Auto empieza en 4.096 tokens solo en móviles con 8 GB de RAM o más.',
        ],
        note: 'Las listas de funciones difieren un poco entre el README, la web y las dos descripciones de tienda (el texto de Play consultado no menciona la búsqueda web ni la lectura en voz alta); manda la versión actual de la app.',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y búsqueda web',
        content: [
          '**El uso principal ocurre en el dispositivo: el README dice que las conversaciones, los documentos y sus embeddings se quedan en el móvil y que no se recoge nada, y la descripción de la App Store dice que no hay telemetría ni servidor del desarrollador.** La etiqueta de privacidad de la App Store indica que no se recogen datos, y la política de privacidad de la app, fechada el 1 de julio de 2025, dice que no recoge información personal ni integra analíticas de terceros.',
          'La sección de seguridad de datos de Google Play indica que no se recogen datos y que hay cifrado en tránsito, pero también que la actividad en la app (interacciones y otras acciones) puede compartirse con terceros con fines analíticos. Las fuentes no explican cómo encaja eso con la ausencia de telemetría. Con Web activada, el código del repositorio envía la consulta a DuckDuckGo, Brave o Mojeek, el móvil carga las páginas y los iconos de los sitios vienen del servicio de iconos de DuckDuckGo, así que esos servicios y sitios ven peticiones de tu dispositivo. La política de privacidad es anterior a la búsqueda web añadida en septiembre de 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'El código fuente es público, por lo que cualquiera que compile la app puede comprobar estas afirmaciones, pero PromptQuorum no ha auditado el código ni el tráfico de red. Quien maneje datos confidenciales debería verificar el comportamiento con Web desactivado y activado.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Ventajas y limitaciones',
        columns: ['Ventaja', 'En el uso real', 'Limitación / salvedad'],
        rows: [
          {
            Ventaja: 'Gratis y de código abierto',
            'En el uso real': 'Sin cuenta ni suscripción, y el código con licencia MIT se puede leer y compilar.',
            'Limitación / salvedad': 'Publicada en la organización de GitHub de laboratorios de la empresa; las fuentes no indican ningún compromiso de soporte.',
          },
          {
            Ventaja: 'Documentos en el dispositivo',
            'En el uso real': 'Haz preguntas sobre tus propios archivos con pasajes de origen en los que se puede hacer clic.',
            'Limitación / salvedad': 'La calidad depende del modelo pequeño que cargues.',
          },
          {
            Ventaja: 'Pruebas de rendimiento integradas',
            'En el uso real': 'Puedes ver la velocidad y la memoria en tu teléfono antes de decidirte por un modelo.',
            'Limitación / salvedad': 'Los resultados valen solo para un dispositivo; las cifras propias del proyecto en [BENCHMARKS.md](https://github.com/software-mansion-labs/private-mind/blob/main/docs/BENCHMARKS.md) son datos del desarrollador.',
          },
          {
            Ventaja: 'Las dos plataformas móviles',
            'En el uso real': 'La misma app está en iPhone, iPad, Android y Mac con Apple Silicon.',
            'Limitación / salvedad': 'Los modelos se limitan a lo que admiten su catálogo y su función de importación.',
          },
          {
            Ventaja: 'Búsqueda web opcional',
            'En el uso real': 'Las respuestas pueden usar páginas actuales, mostrando las páginas.',
            'Limitación / salvedad': 'Se conecta a internet, y el documento de problemas conocidos del proyecto señala resultados vacíos en páginas con mucho JavaScript y de 30 a 40 segundos hasta el primer token con la búsqueda activa.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Personas que quieren una app de chat offline gratuita y auditable en el teléfono.** La licencia MIT y el repositorio público la hacen verificable de una forma que las apps cerradas no permiten.',
          '**Personas que quieren hacer preguntas sobre sus propios PDF y notas de forma privada.** La recuperación en el dispositivo con citas es una función destacada.',
          '**Usuarios que están decidiendo qué modelo puede ejecutar su teléfono.** La prueba de rendimiento integrada y los marcadores de compatibilidad de la app están pensados para eso.',
          '**Desarrolladores curiosos por React Native ExecuTorch.** La app es un ejemplo funcional creado por los responsables de la biblioteca.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Rendimiento real.** PromptQuorum no ejecutó la app, así que no se evalúan velocidad, batería ni calidad de las respuestas.',
          '**La declaración de datos compartidos en Play.** Indica actividad compartida con fines analíticos junto a una descripción sin telemetría; las fuentes no concilian ambas cosas.',
          '**Condiciones de las voces.** No se comprobaron la licencia ni el tamaño de descarga de los modelos de voz Reverb.',
          '**Idioma de la interfaz.** La App Store solo indica inglés; lo bien que responda un modelo en español depende del modelo cargado.',
          '**No es para quien necesita modelos muy grandes.** El catálogo llega a modelos de unos 4 GB; el trabajo pesado corresponde a un ordenador.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          {
            App: '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iOS, Android',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Cliente de chat de código abierto en el dispositivo con su propia biblioteca de modelos',
          },
          {
            App: '[Google AI Edge Gallery](/es/power-local-llm/google-ai-edge-gallery-review)',
            Plataformas: 'iOS, Android',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia clave': 'App de código abierto en el dispositivo del equipo de AI Edge de Google',
          },
          {
            App: '[MLC Chat](/es/power-local-llm/mlc-chat-review)',
            Plataformas: 'iOS, Android',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia clave': 'Chat de código abierto en el dispositivo basado en el motor MLC LLM',
          },
          {
            App: '[Maid](/es/power-local-llm/maid-review)',
            Plataformas: 'Android, iOS',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'App de chat de código abierto para modelos GGUF locales o proveedores remotos',
          },
        ],
        note: 'Los detalles de los competidores cambian con frecuencia; confirma el precio, la licencia y las plataformas actuales de cada app en su propia ficha.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Private Mind es gratis?',
            a: 'Sí. Las fichas y el README la describen como gratuita, sin cuenta ni suscripción, y el código está bajo licencia MIT. Comprueba en las tiendas si algo cambió después del 14 de diciembre de 2026.',
          },
          {
            q: '¿Private Mind puede leer las respuestas en voz alta?',
            a: 'Sí, desde la versión 1.4.2 y en el propio móvil, en alemán, inglés, español, francés, italiano, polaco y portugués. No figuran voces en japonés, chino, árabe ni coreano.',
          },
          {
            q: '¿Funciona sin conexión?',
            a: 'El chat principal, las preguntas sobre documentos y el dictado se ejecutan en el dispositivo una vez descargado un modelo. La primera descarga de un modelo y el interruptor Web opcional necesitan conexión a internet.',
          },
          {
            q: '¿Qué modelos puede ejecutar?',
            a: 'El catálogo del repositorio recoge 15 entradas de siete familias, de unos 0,4 a 4 GB. Se pueden importar modelos propios, aunque no se indican los formatos aceptados.',
          },
          {
            q: '¿Qué versión de iPhone o Android necesita?',
            a: 'iOS o iPadOS 17.0 o posterior, o un Android de 64 bits con Android 13 o posterior para recibir actualizaciones. Los móviles con Android 12 o anterior se quedan en la versión 1.4.0.',
          },
          {
            q: '¿Qué hace el interruptor Web?',
            a: 'Añade información actual de la web a un chat y muestra las páginas usadas. Se conecta a internet, a diferencia de las funciones principales, y según el proyecto las páginas que cargan con JavaScript pueden llegar vacías.',
          },
          {
            q: '¿Funciona en Mac o solo en móviles?',
            a: 'La App Store indica iPhone, iPad y Mac con Apple M1 o posterior. Las fuentes no muestran una versión de escritorio nativa aparte.',
          },
          {
            q: '¿Cuánta RAM necesito?',
            a: 'Según la web del proyecto, los modelos de 0.5B a 1B funcionan en la mayoría de móviles recientes, uno de 3B pide 6 GB o más y con 8 GB se cubre todo, incluidos Gemma 4 y los modelos de visión. La ficha de Play recomienda 4 GB o más para los modelos grandes.',
          },
          {
            q: '¿Es lo mismo que PrivateMind de privatemind.com?',
            a: 'No. Private Mind es la app móvil de Software Mansion S.A., de Cracovia; PrivateMind de privatemind.com es un servicio distinto de nube privada de IA para empresas financieras.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Private Mind es una opción de código abierto entre las apps de chat móvil sin conexión: gratuita, con licencia MIT, para iPhone, iPad, Android y Mac con Apple Silicon, creada por la empresa que mantiene la biblioteca en la que se basa y actualizada con frecuencia. Las preguntas sobre documentos con citas, el dictado con Whisper, los modelos de visión, las pruebas de rendimiento y la lectura en voz alta van más allá del chat, y el repositorio público permite en principio comprobar sus afirmaciones de privacidad. En contra: el catálogo llega a modelos de unos 4 GB, el interruptor Web se conecta a internet, las actualizaciones en Android exigen Android 13 y la declaración de datos compartidos en Play queda sin explicar. Encaja con quien quiera una app de móvil gratuita, auditable y pensada para funcionar sin conexión; quien prefiera otra opción de código abierto puede comparar [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) o [Google AI Edge Gallery](/es/power-local-llm/google-ai-edge-gallery-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Private Mind en la App Store](https://apps.apple.com/es/app/id6746713439): precio, versión, requisitos, etiqueta de privacidad y descripción, consultado el 14 de diciembre de 2026.',
          '[Private Mind en Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=es): descripción, desarrollador, descargas, seguridad de datos y fecha de actualización, consultado el 14 de diciembre de 2026.',
          '[private-mind en GitHub](https://github.com/software-mansion-labs/private-mind): README, licencia MIT, versiones, catálogo de modelos, pruebas, código de búsqueda y problemas conocidos.',
          '[Web de Private Mind](https://privatemind.swmansion.com/): funciones, últimas versiones y orientación sobre RAM.',
          '[Política de privacidad de Private Mind](https://software-mansion-labs.github.io/private-mind): del 1 de julio de 2025.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — un cliente de chat gratuito y de código abierto en el dispositivo para iOS y Android.',
          '[Análisis de Google AI Edge Gallery](/es/power-local-llm/google-ai-edge-gallery-review) — la app de IA de código abierto en el dispositivo de Google.',
          '[Análisis de MLC Chat](/es/power-local-llm/mlc-chat-review) — una app de chat de código abierto en el dispositivo basada en MLC LLM.',
          '[Análisis de Maid](/es/power-local-llm/maid-review) — una app de código abierto para modelos GGUF locales o proveedores remotos.',
          '[Las mejores apps de LLM locales para Android en 2026](/es/power-local-llm/best-local-llm-apps-android-2026) — el repaso más amplio para Android.',
          '[Las mejores apps de LLM locales para iPhone en 2026](/es/power-local-llm/best-local-llm-apps-iphone-2026) — el repaso más amplio para iPhone.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-03',
    dateModified: '2026-12-14',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/private-mind-review-hero-fr.webp',
    title: 'Avis Private Mind : chat IA open source hors ligne pour iPhone et Android',
    seoTitle: 'Avis Private Mind : chat IA open source hors ligne',
    intro: 'Private Mind est une application de chat gratuite et open source de [Software Mansion](https://swmansion.com), un éditeur polonais, qui exécute des modèles de langage à poids ouverts sur un iPhone, un iPad ou un téléphone Android grâce à la bibliothèque React Native ExecuTorch. Au-delà du chat, elle propose des questions sur vos documents avec citations, la dictée Whisper, des modèles de vision, des benchmarks intégrés, la lecture à voix haute des réponses et un bouton Web facultatif qui se connecte à Internet. Le code source est sous licence MIT sur [GitHub](https://github.com/software-mansion-labs/private-mind). La dernière version est la 1.4.3 du 8 décembre 2026, et le dépôt a été mis à jour pour la dernière fois le 14 décembre 2026. Ce test s\'appuie sur les fiches des boutiques, le site du projet et le dépôt public, consultés le 14 décembre 2026 ; PromptQuorum n\'a pas essayé l\'application.',
    metaDescription: 'Avis Private Mind AI : appli d\'IA locale gratuite sous licence MIT pour iPhone et Android, questions sur documents, lecture vocale, web et limites.',
    twitterDescription: 'Avis Private Mind : l\'application de chat d\'IA locale gratuite et open source (MIT) de Software Mansion pour iPhone et Android : documents, vision, lecture à voix haute et recherche web facultative qui se connecte à Internet.',
    audience: 'Utilisateurs d\'iPhone, d\'iPad et d\'Android qui veulent une application de chat gratuite et open source exécutant des modèles de langage sur l\'appareil, et qui ont besoin de savoir précisément ce qui reste hors ligne, quels modèles elle propose et ce que les sources ne confirment pas.',
    readTime: '9 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis Private Mind',
    targetKeywords: [
      'avis application private mind',
      'private mind ia locale',
      'software mansion private mind',
      'application chat ia hors ligne iphone android',
      'application react native executorch',
      'application llm local open source mobile',
      'private mind vs pocketpal ai',
    ],
    current_models_mentioned: ['LFM 3', 'Qwen 3', 'LLaMA 3.2', 'Qwen 2.5', 'LFM 2.5', 'Gemma 4', 'Bielik'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Android', 'Apple M1'],
    leadAnswerBlock: '**Private Mind (version 1.4.3, publiée le 8 décembre 2026) est une application de chat gratuite sous licence MIT de Software Mansion qui exécute des modèles à poids ouverts sur iPhone, iPad et Android sans compte, et répond aux questions sur vos propres PDF et fichiers texte en citant les sources.** Les modèles sont téléchargés une fois depuis Hugging Face, puis fonctionnent hors ligne avec React Native ExecuTorch. Le bouton Web facultatif charge des pages : l\'application est hors ligne par défaut, mais pas pendant l\'utilisation de cette fonction.',
    quickAnswerTop: {
      fr: {
        question: 'Private Mind fonctionne-t-elle vraiment entièrement hors ligne et gratuitement ?',
        answer: 'D\'après les fiches et le dépôt, oui pour les fonctions principales : une fois un modèle téléchargé, le chat, les questions sur documents et la dictée s\'exécutent sur le téléphone, et l\'application est gratuite et sans compte. L\'exception est le bouton Web facultatif, qui se connecte ; le téléchargement des modèles et des voix demande aussi une connexion.',
        bullets: [
          'Gratuite sur [Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=fr) et l\'[App Store](https://apps.apple.com/fr/app/id6746713439) ; code sur [GitHub](https://github.com/software-mansion-labs/private-mind) sous licence MIT.',
          'Les modèles, d\'environ 0,4 à 4 Go selon le catalogue du dépôt, sont téléchargés depuis Hugging Face puis exécutés sur le téléphone.',
          'Nouveauté depuis la version 1.4.2 : lecture à voix haute sur l\'appareil en sept langues.',
          `Vérifié le 14 décembre 2026 : version 1.4.3, ${st.fr('private-mind')} étoiles sur GitHub.`,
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
        label: 'Qu\'est-ce que Private Mind ?',
        anchor: 'what-is-private-mind',
      },
      {
        label: 'Où la télécharger',
        anchor: 'get-it',
      },
      {
        label: 'Pour bien démarrer',
        anchor: 'getting-started',
      },
      {
        label: 'Quels modèles propose-t-elle ?',
        anchor: 'models-supported',
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Confidentialité et recherche web',
        anchor: 'privacy',
      },
      {
        label: 'Compromis : avantages et limites',
        anchor: 'tradeoffs',
      },
      {
        label: 'À qui elle convient',
        anchor: 'who-should-use',
      },
      {
        label: 'Ce que nous n\'avons pas pu vérifier',
        anchor: 'who-should-not-use',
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
        label: 'Lectures complémentaires',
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
            text: 'Private Mind est une application gratuite pour iPhone, iPad et Android, sous licence MIT, de Software Mansion : elle exécute des modèles de langage à poids ouverts sur l\'appareil, répond à des questions sur vos propres documents et propose une recherche web facultative ajoutée dans la version 1.3.0.',
          },
          {
            type: 'plain-terms',
            text: 'On l\'installe, on télécharge un modèle une seule fois, puis on discute avec lui sans compte ni connexion internet ; on peut aussi lui donner des PDF et des fichiers texte à interroger, et seule l\'option Web facultative envoie des requêtes sur internet.',
          },
        ],
        items: [
          'Développeur : [Software Mansion](https://swmansion.com) (Software Mansion S.A. sur Google Play), qui se décrit comme une agence logicielle active depuis 2012 et un contributeur majeur de React Native ; l\'application se trouve dans son organisation GitHub [software-mansion-labs](https://github.com/software-mansion-labs).',
          'Prix et licence : gratuite, sans compte ; code source sous licence MIT, avec un avis joint pour les composants ExecuTorch sous licence BSD-3-Clause.',
          'Modèles : 15 entrées dans le catalogue du dépôt (LFM 3, Qwen 3, LLaMA 3.2, Qwen 2.5, LFM 2.5, Gemma 4 et un modèle en polonais), dont quatre lisent les images.',
          'Plateformes : iPhone et iPad (iOS et iPadOS 17.0 ou version ultérieure), Mac à puce Apple M1 ou ultérieure via l\'App Store, et Android 13 ou ultérieur en 64 bits via Google Play (depuis la version 1.4.1).',
          'Activité : dix versions entre le 12 octobre et le 8 décembre 2026, le projet est donc activement développé.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce test s\'appuie sur les fiches App Store et Google Play, le site du projet et le dépôt GitHub public, consultés le 14 décembre 2026. PromptQuorum n\'a ni testé ni mesuré l\'application.',
          },
        ],
      },
      overview: {
        id: 'what-is-private-mind',
        title: 'Qu\'est-ce que Private Mind ?',
        content: [
          '**Private Mind est une application mobile de chat qui exécute des modèles de langage à poids ouverts en local au lieu d\'appeler un service cloud.** D\'après son [README](https://github.com/software-mansion-labs/private-mind), toutes les conversations se déroulent sur l\'appareil, il n\'y a ni inscription ni abonnement, et les modèles ne sont pas fournis avec l\'application : ils sont téléchargés depuis Hugging Face à la première utilisation, si bien que le premier lancement nécessite une connexion réseau.',
          'En interne, elle s\'appuie sur React Native ExecuTorch, une bibliothèque open source distincte de la même entreprise, qui encapsule le runtime d\'inférence ExecuTorch pour les applications React Native. L\'application, la bibliothèque et le runtime sont trois projets différents : Private Mind est l\'application finie présentée ici, React Native ExecuTorch est la bibliothèque sur laquelle elle repose, et ExecuTorch est le runtime maintenu dans l\'écosystème PyTorch.',
          'À propos du nom : PrivateMind sur [privatemind.com](https://www.privatemind.com/) est un autre produit, un cloud d\'IA privé pour les services financiers exploité avec Options Technology ; les sources n\'indiquent aucun lien avec cette application.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où la télécharger',
        content: [
          '**Private Mind est distribuée via les deux boutiques mobiles et sous forme de code source ; les trois liens ci-dessous sont ceux que le README du projet indique.**',
        ],
        columns: ['Plateforme', 'Où la trouver'],
        rows: [
          {
            Plateforme: 'iPhone / iPad',
            'Où la trouver': '[App Store](https://apps.apple.com/fr/app/id6746713439) (iOS et iPadOS 17.0 ou version ultérieure)',
          },
          {
            Plateforme: 'Mac (Apple M1+)',
            'Où la trouver': 'Même fiche App Store (indiquée comme disponibilité Mac)',
          },
          {
            Plateforme: 'Android',
            'Où la trouver': '[Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=fr) (64 bits, Android 13 ou ultérieur ; les téléphones plus anciens restent en version 1.4.0)',
          },
          {
            Plateforme: 'Code source',
            'Où la trouver': '[GitHub](https://github.com/software-mansion-labs/private-mind) (MIT)',
          },
          {
            Plateforme: 'Site web',
            'Où la trouver': '[privatemind.swmansion.com](https://privatemind.swmansion.com/)',
          },
          {
            Plateforme: 'Politique de confidentialité',
            'Où la trouver': '[Politique de confidentialité de l\'application](https://software-mansion-labs.github.io/private-mind)',
          },
        ],
        note: 'Version actuelle : 1.4.3, publiée le 8 décembre 2026 sur la [page des versions](https://github.com/software-mansion-labs/private-mind/releases) du projet. Selon le projet, les appareils à processeur ARMv8.0 ne peuvent pas exécuter ses modèles.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Pour bien démarrer',
        content: [
          '**La mise en route suit l\'ordre décrit dans le README et les fiches des boutiques ; PromptQuorum n\'a pas exécuté ces étapes.**',
        ],
        numberedItems: [
          {
            title: 'Installer l\'application',
            whyItMatters: 'Téléchargez Private Mind depuis l\'App Store ou Google Play ; selon les fiches, aucun compte ni inscription n\'est requis.',
          },
          {
            title: 'Télécharger un modèle en Wi-Fi',
            whyItMatters: 'Les modèles sont téléchargés depuis Hugging Face à la première utilisation et pèsent environ 1 à 3 Go chacun selon la fiche Play : utilisez le Wi-Fi. Selon le README, la liste dans l\'application indique ceux qui conviennent à votre appareil.',
          },
          {
            title: 'Lancer le benchmark intégré',
            whyItMatters: 'La fiche Play suggère le benchmark si vous ne savez pas quel modèle votre téléphone peut gérer ; il mesure la vitesse et la mémoire sur votre propre matériel.',
          },
          {
            title: 'Discuter ou joindre un document',
            whyItMatters: 'Lancez une conversation, ou joignez un fichier PDF, TXT, Markdown, HTML ou CSV et posez-lui des questions ; les réponses renvoient aux passages utilisés.',
          },
          {
            title: 'Activer Web, si souhaité',
            whyItMatters: 'Le bouton Web ajoute des informations actuelles à une conversation. Laissez-le désactivé pour rester totalement hors ligne.',
          },
        ],
      },
      modelsSupported: {
        id: 'models-supported',
        title: 'Quels modèles propose-t-elle ?',
        itemHeadings: true,
        columns: ['Famille de modèles', 'Entrées et tailles', 'Remarques'],
        rows: [
          {
            'Famille de modèles': 'LFM 3',
            'Entrées et tailles': '1.7B texte (environ 1,3 Go) et 2B vision (environ 2 Go)',
            Remarques: 'Le modèle texte raisonne avant de répondre ; depuis 1.3.5',
          },
          {
            'Famille de modèles': 'Qwen 3',
            'Entrées et tailles': '0.6B et 1.7B (environ 0,5 à 1,3 Go)',
            Remarques: 'Signalés avec raisonnement dans le catalogue',
          },
          {
            'Famille de modèles': 'LLaMA 3.2',
            'Entrées et tailles': '1B et 3B SpinQuant (environ 1,1 à 2,4 Go)',
            Remarques: 'Signalés comme bons pour le code',
          },
          {
            'Famille de modèles': 'Qwen 2.5',
            'Entrées et tailles': '0.5B, 1.5B et 3B (environ 0,4 à 2,1 Go)',
            Remarques: 'Du petit modèle au plus puissant',
          },
          {
            'Famille de modèles': 'LFM 2.5',
            'Entrées et tailles': '1.2B texte, plus des modèles de vision 1.6B et 450M',
            Remarques: 'Les deux entrées VL acceptent les images',
          },
          {
            'Famille de modèles': 'Gemma 4',
            'Entrées et tailles': '2B texte et 2B vision, taille selon la plateforme',
            Remarques: 'Texte environ 2,6 à 3 Go, vision environ 2,8 à 4 Go',
          },
          {
            'Famille de modèles': 'Bielik v3.0',
            'Entrées et tailles': 'Environ 0,9 Go',
            Remarques: 'Modèle en polonais',
          },
        ],
        note: 'Entrées et tailles proviennent du fichier catalogue du dépôt pour les versions actuelles, lu le 14 décembre 2026. Selon le README, chaque modèle a sa propre licence, distincte de la licence MIT de l\'application. Vous pouvez aussi importer vos modèles.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque élément ci-dessous provient du README du projet, de ses notes de version dans le dépôt ou des fiches des boutiques ; aucun n\'a été testé de façon indépendante.**',
        ],
        items: [
          '**Questions-réponses sur documents.** Joignez un fichier PDF, TXT, Markdown, HTML ou CSV ; la recherche documentaire et les embeddings s\'exécutent sur l\'appareil et les réponses renvoient aux passages sources (la fiche Play cite PDF et TXT).',
          '**Images et voix.** Envoyez une photo à un modèle compatible avec la vision, ou dictez avec Whisper, la reconnaissance vocale étant transcrite sur l\'appareil.',
          '**Benchmarks intégrés.** Comparez les modèles en vitesse et en mémoire sur votre propre matériel avant d\'en choisir un.',
          '**Outils de conversation.** Créez une nouvelle branche de conversation à partir de n\'importe quel message, enregistrez des prompts système comme préréglages réutilisables, recherchez dans vos conversations et exportez-les.',
          '**Model Hub.** Modèles ouverts sélectionnés et regroupés par famille, avec en plus l\'import de vos propres modèles.',
          '**Option Web (version 1.3.0).** Apporte des informations récentes dans une conversation, affiche les pages utilisées pour une réponse et, selon les notes de version, récupère et lit ces pages sur l\'appareil.',
          '**Lecture à voix haute (1.4.2).** Un bouton lit les réponses sur le téléphone avec Reverb TTS en allemand, anglais, espagnol, français, italien, polonais et portugais ; une voix personnalisée peut être créée à partir de quelques secondes d\'audio dont vous détenez les droits.',
          '**Taille du contexte (1.4.1).** Choisissez Bas, Moyen, Élevé ou Auto pour régler ce qu\'une conversation garde en mémoire ; Auto ne démarre à 4 096 tokens que sur les téléphones d\'au moins 8 Go de RAM.',
        ],
        note: 'Les listes de fonctions diffèrent un peu entre le README, le site et les deux descriptions des boutiques (le texte Play consulté ne mentionne ni recherche web ni lecture vocale) ; la version actuelle de l\'application fait foi.',
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et recherche web',
        content: [
          '**L\'usage principal se déroule sur l\'appareil : selon le README, les conversations, les documents et leurs embeddings restent sur le téléphone et rien n\'est collecté ; la description App Store indique qu\'il n\'y a ni télémétrie ni serveur du développeur.** L\'étiquette de confidentialité de l\'App Store indique qu\'aucune donnée n\'est collectée, et la politique de confidentialité de l\'application, datée du 1er juillet 2025, dit ne collecter aucune information personnelle et n\'intégrer aucun outil d\'analyse tiers.',
          'La section Sécurité des données de Google Play indique qu\'aucune donnée n\'est collectée et que les échanges sont chiffrés, mais aussi que l\'activité dans l\'application (interactions et autres actions) peut être partagée avec des tiers à des fins d\'analyse. Les sources n\'expliquent pas comment cela s\'accorde avec l\'absence de télémétrie. Avec Web activé, le code du dépôt envoie la requête à DuckDuckGo, Brave ou Mojeek, le téléphone charge lui-même les pages et les icônes des sites viennent du service d\'icônes de DuckDuckGo : ces services et sites voient donc des requêtes de votre appareil. La politique de confidentialité est antérieure à la recherche web ajoutée en septembre 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Le code source est public : ces affirmations peuvent donc être vérifiées par quiconque compile l\'application, mais PromptQuorum n\'a audité ni le code ni le trafic réseau. Quiconque traite des données confidentielles devrait vérifier le comportement avec Web désactivé puis activé.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Compromis : avantages et limites',
        columns: ['Avantage', 'En pratique', 'Limite / réserve'],
        rows: [
          {
            Avantage: 'Gratuite et open source',
            'En pratique': 'Ni compte ni abonnement, et le code sous licence MIT peut être lu et compilé.',
            'Limite / réserve': 'Publiée dans l\'organisation GitHub « labs » de l\'entreprise ; les sources n\'indiquent aucun engagement de support.',
          },
          {
            Avantage: 'Documents sur l\'appareil',
            'En pratique': 'Posez des questions sur vos propres fichiers, avec des passages sources cliquables.',
            'Limite / réserve': 'La qualité dépend du petit modèle que vous chargez.',
          },
          {
            Avantage: 'Benchmarks intégrés',
            'En pratique': 'Vous voyez la vitesse et la mémoire sur votre téléphone avant de choisir un modèle.',
            'Limite / réserve': 'Les résultats ne valent que pour un appareil ; les chiffres du projet dans [BENCHMARKS.md](https://github.com/software-mansion-labs/private-mind/blob/main/docs/BENCHMARKS.md) sont ceux du développeur.',
          },
          {
            Avantage: 'Deux plateformes mobiles',
            'En pratique': 'La même application existe sur iPhone, iPad, Android et Mac à puce Apple.',
            'Limite / réserve': 'Les modèles se limitent à ce que son catalogue et sa fonction d\'import prennent en charge.',
          },
          {
            Avantage: 'Recherche web facultative',
            'En pratique': 'Les réponses peuvent s\'appuyer sur des pages récentes, les pages étant affichées.',
            'Limite / réserve': 'Se connecte à Internet, et le document des problèmes connus du projet signale des résultats vides sur les pages chargées en JavaScript et 30 à 40 secondes avant le premier token avec la recherche active.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui elle convient',
        items: [
          '**Ceux qui veulent une application de chat hors ligne gratuite et auditable sur un téléphone.** La licence MIT et le dépôt public la rendent vérifiable, ce que les applications fermées ne permettent pas.',
          '**Ceux qui veulent interroger leurs propres PDF et notes en toute confidentialité.** La recherche documentaire sur l\'appareil avec citations est une fonction phare.',
          '**Ceux qui cherchent quel modèle leur téléphone peut exécuter.** Le benchmark intégré et les indicateurs d\'adéquation dans l\'application sont conçus pour cela.',
          '**Les développeurs curieux de React Native ExecuTorch.** L\'application est un exemple concret réalisé par les mainteneurs de la bibliothèque.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n\'avons pas pu vérifier',
        items: [
          '**Performances réelles.** PromptQuorum n\'a pas exécuté l\'application ; vitesse, batterie et qualité des réponses ne sont pas évaluées.',
          '**La déclaration de partage sur Play.** Elle mentionne une activité partagée à des fins d\'analyse à côté d\'une description sans télémétrie ; les sources ne concilient pas les deux.',
          '**Conditions des voix.** La licence et la taille de téléchargement des modèles vocaux Reverb n\'ont pas été vérifiées.',
          '**Langue de l\'interface.** L\'App Store n\'indique que l\'anglais ; la qualité des réponses en français dépend du modèle chargé.',
          '**Pas pour les très grands modèles.** Le catalogue s\'arrête à des modèles d\'environ 4 Go ; les tâches lourdes relèvent d\'un ordinateur.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence clé'],
        rows: [
          {
            Application: '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            Plateformes: 'iOS, Android',
            'Prix / licence': 'Gratuite / MIT',
            'Différence clé': 'Client de chat open source sur l\'appareil, avec sa propre bibliothèque de modèles',
          },
          {
            Application: '[Google AI Edge Gallery](/fr/power-local-llm/google-ai-edge-gallery-review)',
            Plateformes: 'iOS, Android',
            'Prix / licence': 'Gratuite / Apache 2.0',
            'Différence clé': 'Application open source sur l\'appareil de l\'équipe AI Edge de Google',
          },
          {
            Application: '[MLC Chat](/fr/power-local-llm/mlc-chat-review)',
            Plateformes: 'iOS, Android',
            'Prix / licence': 'Gratuite / Apache 2.0',
            'Différence clé': 'Chat open source sur l\'appareil, basé sur le moteur MLC LLM',
          },
          {
            Application: '[Maid](/fr/power-local-llm/maid-review)',
            Plateformes: 'Android, iOS',
            'Prix / licence': 'Gratuite / MIT',
            'Différence clé': 'Application de chat open source pour GGUF local ou fournisseurs distants',
          },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez le prix, la licence et les plateformes actuels de chaque application sur sa propre fiche.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Private Mind est-elle gratuite ?',
            a: 'Oui. Les fiches et le README la décrivent comme gratuite, sans compte ni abonnement, et le code est sous licence MIT. Vérifiez dans les boutiques tout changement après le 14 décembre 2026.',
          },
          {
            q: 'Private Mind peut-elle lire les réponses à voix haute ?',
            a: 'Oui, depuis la version 1.4.2 et sur le téléphone, en allemand, anglais, espagnol, français, italien, polonais et portugais. Aucune voix japonaise, chinoise, arabe ou coréenne n\'est listée.',
          },
          {
            q: 'Fonctionne-t-elle hors ligne ?',
            a: 'Le chat de base, les questions-réponses sur documents et la dictée s\'exécutent sur l\'appareil une fois un modèle téléchargé. Le premier téléchargement d\'un modèle et l\'option Web facultative nécessitent une connexion internet.',
          },
          {
            q: 'Quels modèles peut-elle exécuter ?',
            a: 'Le catalogue du dépôt compte 15 entrées issues de sept familles, d\'environ 0,4 à 4 Go. Vos modèles peuvent être importés, mais les formats acceptés ne sont pas précisés.',
          },
          {
            q: 'Quelle version d\'iPhone ou d\'Android faut-il ?',
            a: 'iOS ou iPadOS 17.0 ou ultérieur, ou un Android 64 bits en version 13 ou ultérieure pour les mises à jour actuelles. Les téléphones sous Android 12 ou antérieur restent en version 1.4.0.',
          },
          {
            q: 'Que fait le bouton Web ?',
            a: 'Il ajoute des informations du web à une conversation et affiche les pages utilisées. Contrairement aux fonctions principales, il se connecte, et selon le projet les pages chargées en JavaScript peuvent revenir vides.',
          },
          {
            q: 'Fonctionne-t-elle sur Mac ou seulement sur téléphone ?',
            a: 'L\'App Store mentionne iPhone, iPad et les Mac à puce Apple M1 ou ultérieure. Les sources ne montrent pas de version de bureau native distincte.',
          },
          {
            q: 'De combien de RAM ai-je besoin ?',
            a: 'Selon le site du projet, les modèles 0.5B à 1B tournent sur la plupart des téléphones récents, un 3B demande 6 Go ou plus et 8 Go couvrent tout, y compris Gemma 4 et la vision. La fiche Play recommande 4 Go ou plus pour les grands modèles.',
          },
          {
            q: 'Est-ce la même chose que PrivateMind sur privatemind.com ?',
            a: 'Non. Private Mind est l\'application mobile de Software Mansion S.A., à Cracovie ; PrivateMind sur privatemind.com est un service distinct de cloud d\'IA privé pour les entreprises financières.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Private Mind est une option open source parmi les applications de chat mobile hors ligne : gratuite, sous licence MIT, sur iPhone, iPad, Android et Mac Apple Silicon, développée par l\'entreprise qui maintient la bibliothèque sous-jacente et souvent mise à jour. Les questions sur documents avec citations, la dictée Whisper, la vision, les benchmarks et la lecture vocale dépassent le simple chat, et le dépôt public permet en principe de vérifier ses affirmations de confidentialité. En face : le catalogue s\'arrête à environ 4 Go par modèle, le bouton Web se connecte à Internet, les mises à jour Android exigent Android 13 et la déclaration de partage sur Play reste inexpliquée. Elle convient à qui veut une application mobile gratuite, auditable et pensée pour le hors ligne ; pour une autre option open source, comparez [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) ou [Google AI Edge Gallery](/fr/power-local-llm/google-ai-edge-gallery-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Private Mind sur l\'App Store](https://apps.apple.com/fr/app/id6746713439) : prix, version, configuration requise, étiquette de confidentialité et description, consulté le 14 décembre 2026.',
          '[Private Mind sur Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=fr) : description, développeur, téléchargements, sécurité des données et date de mise à jour, consulté le 14 décembre 2026.',
          '[private-mind sur GitHub](https://github.com/software-mansion-labs/private-mind) : README, licence MIT, versions, catalogue, benchmarks, code de recherche et problèmes connus.',
          '[Site de Private Mind](https://privatemind.swmansion.com/) : fonctions, dernières versions et conseils sur la RAM.',
          '[Politique de confidentialité de Private Mind](https://software-mansion-labs.github.io/private-mind) : datée du 1er juillet 2025.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Avis PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — un client de chat gratuit et open source sur l\'appareil pour iOS et Android.',
          '[Avis Google AI Edge Gallery](/fr/power-local-llm/google-ai-edge-gallery-review) — l\'application d\'IA open source sur l\'appareil de Google.',
          '[Avis MLC Chat](/fr/power-local-llm/mlc-chat-review) — une application de chat open source sur l\'appareil, basée sur MLC LLM.',
          '[Avis Maid](/fr/power-local-llm/maid-review) — une application open source pour GGUF local ou fournisseurs distants.',
          '[Meilleures applications LLM locales pour Android en 2026](/fr/power-local-llm/best-local-llm-apps-android-2026) — le panorama Android plus large.',
          '[Meilleures applications LLM locales pour iPhone en 2026](/fr/power-local-llm/best-local-llm-apps-iphone-2026) — le panorama iPhone plus large.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-03',
    dateModified: '2026-12-14',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/private-mind-review-hero-ja.webp',
    title: 'Private Mindレビュー:iPhone・Android向けオープンソースのオフラインAIチャット',
    seoTitle: 'Private Mindレビュー:オフラインのオープンソースAIチャット',
    intro: 'Private Mindは、ポーランドのソフトウェア企業[Software Mansion](https://swmansion.com)による無料のオープンソースチャットアプリで、React Native ExecuTorchを使い、iPhone、iPad、Androidスマートフォン上でオープンウェイトの言語モデルを動かします。チャットに加え、出典付きの文書Q&A、Whisperによる音声入力、画像対応モデル、内蔵ベンチマーク、回答の読み上げ、オンラインに接続する任意のWebトグルを備えます。ソースコードはMITライセンスで[GitHub](https://github.com/software-mansion-labs/private-mind)に公開されています。最新版は2026年12月8日公開の1.4.3で、リポジトリの最終更新は2026年12月14日です。本レビューは2026年12月14日に確認したストア掲載情報、公式サイト、公開リポジトリに基づくもので、PromptQuorumは実機テストをしていません。',
    metaDescription: 'Private Mind AIレビュー。iPhoneとAndroid向けの無料・MITライセンスのローカルAIチャット。文書Q&A、読み上げ、Web検索と注意点を解説。',
    twitterDescription: 'Private Mindレビュー:Software MansionのiPhone・Android向け無料オープンソース(MIT)ローカルAIチャット。文書Q&A、画像対応モデル、読み上げ、オンラインに接続する任意のWeb検索。',
    audience: '言語モデルを端末上で動かす無料のオープンソースチャットアプリを求めるiPhone、iPad、Androidユーザーで、何がオフラインのままなのか、どのモデルが提供されているのか、情報源が何を確認していないのかを正確に知りたい方向け。',
    readTime: '9分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Private Mind レビュー',
    targetKeywords: [
      'private mind アプリ レビュー',
      'private mind ローカルai',
      'software mansion private mind',
      'オフライン aiチャット アプリ iphone android',
      'react native executorch アプリ',
      'オープンソース ローカルllm モバイルアプリ',
      'private mind pocketpal ai 比較',
    ],
    current_models_mentioned: ['LFM 3', 'Qwen 3', 'LLaMA 3.2', 'Qwen 2.5', 'LFM 2.5', 'Gemma 4', 'Bielik'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Android', 'Apple M1'],
    leadAnswerBlock: '**Private Mind(バージョン1.4.3、2026年12月8日公開)は、Software MansionによるMITライセンスの無料チャットアプリです。アカウント不要でiPhone、iPad、Android上のオープンウェイトモデルを動かし、自分のPDFやテキストファイルに出典付きで回答します。** モデルはHugging Faceから一度ダウンロードすれば、React Native ExecuTorchによりオフラインで動作します。任意のWebトグルはWebページを取得するため、初期状態はオフラインですが、この機能の使用中はオフラインではありません。',
    quickAnswerTop: {
      ja: {
        question: 'Private Mindは本当に完全オフラインで動き、無料で使えますか?',
        answer: 'ストア掲載情報とリポジトリによれば、主要機能は「はい」です。モデルをダウンロードすれば、チャット、文書Q&A、音声入力はスマートフォン上で動き、アカウント不要で無料です。例外はオンラインに接続する任意のWebトグルで、モデルや音声のダウンロードにも通信が必要です。',
        bullets: [
          '[Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=ja)と[App Store](https://apps.apple.com/jp/app/id6746713439)で無料。ソースコードは[GitHub](https://github.com/software-mansion-labs/private-mind)でMITライセンス公開。',
          'モデル(リポジトリのカタログでは約0.4〜4 GB)はHugging Faceからダウンロードし、端末上で実行します。',
          'バージョン1.4.2の新機能:端末上で7言語の読み上げ。',
          `2026年12月14日確認:バージョン1.4.3、GitHubスター${st.ja('private-mind')}。`,
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'クイックアンサー',
        anchor: 'quick-answer',
      },
      {
        label: 'Private Mindとは?',
        anchor: 'what-is-private-mind',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '始め方',
        anchor: 'getting-started',
      },
      {
        label: '提供されているモデル',
        anchor: 'models-supported',
      },
      {
        label: '情報源で確認できる機能',
        anchor: 'key-features',
      },
      {
        label: 'プライバシーとWeb検索',
        anchor: 'privacy',
      },
      {
        label: 'トレードオフ:利点と制約',
        anchor: 'tradeoffs',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '確認できなかった点',
        anchor: 'who-should-not-use',
      },
      {
        label: '競合と代替アプリ',
        anchor: 'vs-alternatives',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: '結論',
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
            text: 'Private Mindは、Software Mansionが提供する無料のMITライセンスのiPhone・iPad・Androidアプリで、オープンウェイトの言語モデルを端末上で動かし、ご自身のドキュメントについての質問に答え、バージョン1.3.0で追加されたオプションのWeb検索も備えている。',
          },
          {
            type: 'plain-terms',
            text: 'アプリをインストールし、モデルを一度ダウンロードすれば、アカウントもインターネット接続もなしにチャットできます。PDFやテキストファイルを渡して質問することもでき、インターネットにリクエストを送るのはオプションのWebトグルだけです。',
          },
        ],
        items: [
          '開発元:[Software Mansion](https://swmansion.com)(Google PlayではSoftware Mansion S.A.と表記)。同社は自らを2012年から続くソフトウェア開発会社であり、React Nativeの主要コントリビューターであると説明している。アプリは同社の[software-mansion-labs](https://github.com/software-mansion-labs) GitHub組織にある。',
          '料金とライセンス:アカウント不要で無料。ソースコードはMITライセンスで、BSD-3-Clauseライセンスが適用されるExecuTorchコンポーネント向けの通知が同梱されている。',
          'モデル:リポジトリのカタログに15項目(LFM 3、Qwen 3、LLaMA 3.2、Qwen 2.5、LFM 2.5、Gemma 4、ポーランド語モデル)。うち4つは画像を読めます。',
          '対応環境:iPhoneとiPad(iOS・iPadOS 17.0以降)、App Store経由でApple M1以降のMac、Google PlayでAndroid 13以降の64ビット端末(バージョン1.4.1から)。',
          '開発状況:2026年10月12日から12月8日までに10回リリースされており、活発に開発されています。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本レビューは2026年12月14日に確認したApp StoreとGoogle Playの掲載情報、公式サイト、公開GitHubリポジトリに基づきます。PromptQuorumはアプリのテストもベンチマークもしていません。',
          },
        ],
      },
      overview: {
        id: 'what-is-private-mind',
        title: 'Private Mindとは?',
        content: [
          '**Private Mindは、クラウドサービスを呼び出す代わりに、オープンウェイトの言語モデルをローカルで動かすモバイル向けチャットアプリです。** [README](https://github.com/software-mansion-labs/private-mind)によれば、会話はすべて端末上で行われ、サインアップもサブスクリプションもありません。モデルは同梱されておらず、初回利用時にHugging Faceからダウンロードされるため、初回の実行にはネットワーク接続が必要です。',
          '内部では、同じ会社が提供する別個のオープンソースライブラリであるReact Native ExecuTorchを使っています。これは、ExecuTorch推論ランタイムをReact Nativeアプリ向けにラップするものです。アプリ、ライブラリ、ランタイムは3つの別々のプロジェクトです。Private Mindは本レビューで取り上げる完成したアプリ、React Native ExecuTorchはその土台となるライブラリ、ExecuTorchはPyTorchエコシステムで保守されているランタイムです。',
          '名称の注意:[privatemind.com](https://www.privatemind.com/)のPrivateMindは別の製品で、Options Technologyと運営する金融業向けのプライベートAIクラウドです。情報源には本アプリとの関係は示されていません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**Private Mindは両方のモバイルストアとソースコードとして配布されており、以下の3つのリンクはいずれもプロジェクトのREADMEに記載されているものです。**'],
        columns: ['プラットフォーム', '入手先'],
        rows: [
          {
            'プラットフォーム': 'iPhone / iPad',
            '入手先': '[App Store](https://apps.apple.com/jp/app/id6746713439)(iOS・iPadOS 17.0以降)',
          },
          {
            'プラットフォーム': 'Mac(Apple M1以降)',
            '入手先': '同じApp Store掲載(Mac対応として表示)',
          },
          {
            'プラットフォーム': 'Android',
            '入手先': '[Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=ja)(64ビット、Android 13以降。それより古い端末はバージョン1.4.0のまま)',
          },
          {
            'プラットフォーム': 'ソースコード',
            '入手先': '[GitHub](https://github.com/software-mansion-labs/private-mind)(MIT)',
          },
          {
            'プラットフォーム': '公式サイト',
            '入手先': '[privatemind.swmansion.com](https://privatemind.swmansion.com/)',
          },
          {
            'プラットフォーム': 'プライバシーポリシー',
            '入手先': '[アプリのプライバシーポリシー](https://software-mansion-labs.github.io/private-mind)',
          },
        ],
        note: '現行バージョン:1.4.3。2026年12月8日にプロジェクトの[リリースページ](https://github.com/software-mansion-labs/private-mind/releases)で公開されました。プロジェクトによると、ARMv8.0プロセッサの端末ではモデルを実行できません。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '始め方',
        content: ['**セットアップは、READMEとストア掲載情報に記載された順序に従います。PromptQuorumはこれらの手順を実行していません。**'],
        numberedItems: [
          {
            title: 'アプリをインストールする',
            whyItMatters: 'App StoreまたはGoogle PlayからPrivate Mindをダウンロードします。掲載情報によれば、アカウントやサインアップは不要です。',
          },
          {
            title: 'Wi-Fiでモデルをダウンロードする',
            whyItMatters: 'モデルは初回利用時にHugging Faceから取得され、Playの掲載情報では1つ約1〜3 GBなので、Wi-Fiを使ってください。READMEによると、アプリ内の一覧で端末に合うモデルが分かります。',
          },
          {
            title: '組み込みのベンチマークを実行する',
            whyItMatters: 'Playの掲載情報は、スマートフォンでどのモデルを扱えるか分からない場合にベンチマークを勧めています。ご自身のハードウェアでの速度とメモリを測定します。',
          },
          {
            title: 'チャットするか、ドキュメントを添付する',
            whyItMatters: 'チャットを始めるか、PDF、TXT、Markdown、HTML、CSVのファイルを添付して質問します。回答は、使われた箇所へのリンクが付きます。',
          },
          {
            title: '必要に応じてWebをオンにする',
            whyItMatters: 'Webトグルは最新情報をチャットに取り込みます。完全にオフラインで使うにはオフのままにします。',
          },
        ],
      },
      modelsSupported: {
        id: 'models-supported',
        title: '提供されているモデル',
        itemHeadings: true,
        columns: ['モデルファミリー', '項目とサイズ', '備考'],
        rows: [
          {
            'モデルファミリー': 'LFM 3',
            '項目とサイズ': '1.7Bテキスト(約1.3 GB)と2B画像対応(約2 GB)',
            '備考': 'テキスト版は回答前に推論。1.3.5から',
          },
          {
            'モデルファミリー': 'Qwen 3',
            '項目とサイズ': '0.6Bと1.7B(約0.5〜1.3 GB)',
            '備考': 'カタログで推論対応と表示',
          },
          {
            'モデルファミリー': 'LLaMA 3.2',
            '項目とサイズ': '1Bと3BのSpinQuant(約1.1〜2.4 GB)',
            '備考': 'コーディング向きと表示',
          },
          {
            'モデルファミリー': 'Qwen 2.5',
            '項目とサイズ': '0.5B、1.5B、3B(約0.4〜2.1 GB)',
            '備考': '小型から高性能まで',
          },
          {
            'モデルファミリー': 'LFM 2.5',
            '項目とサイズ': '1.2Bテキストと、1.6B・450Mの画像対応モデル',
            '備考': 'VLの2項目は画像を入力可能',
          },
          {
            'モデルファミリー': 'Gemma 4',
            '項目とサイズ': '2Bテキストと2B画像対応、サイズはOSで異なる',
            '備考': 'テキスト約2.6〜3 GB、画像対応約2.8〜4 GB',
          },
          {
            'モデルファミリー': 'Bielik v3.0',
            '項目とサイズ': '約0.9 GB',
            '備考': 'ポーランド語モデル',
          },
        ],
        note: '項目とサイズは、現行版向けのリポジトリのカタログファイル(2026年12月14日確認)に基づきます。READMEによると、各モデルにはアプリのMITライセンスとは別のライセンスがあります。自分のモデルも取り込めます。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できる機能',
        content: ['**以下の項目はすべて、プロジェクトのREADME、リポジトリ内のリリースノート、またはストア掲載情報に基づくもので、独自に検証したものはありません。**'],
        items: [
          '**ドキュメントQ&A。** PDF、TXT、Markdown、HTML、CSVのファイルを添付すると、検索と埋め込みが端末上で実行され、回答は出典の箇所にリンクする(Playの掲載情報ではPDFとTXTが挙げられている)。',
          '**画像と音声。** 画像対応モデルに写真を送ったり、端末上で文字起こしされるWhisperの音声入力で話しかけたりできる。',
          '**組み込みのベンチマーク。** 一つに決める前に、ご自身のハードウェアでモデルの速度とメモリを比較できる。',
          '**会話ツール。** 任意のメッセージからチャットを分岐でき、システムプロンプトを再利用可能なプリセットとして保存でき、チャットの検索や会話のエクスポートもできる。',
          '**Model Hub。** ファミリー別に整理された厳選のオープンモデルと、独自モデルのインポート。',
          '**Webトグル(バージョン1.3.0)。** 最新情報をチャットに取り込み、回答に使われたページを表示する。リリースノートによれば、それらのページは端末上で取得して読み取られる。',
          '**読み上げ(1.4.2)。** スピーカーボタンで、Reverb TTSがドイツ語、英語、スペイン語、フランス語、イタリア語、ポーランド語、ポルトガル語の回答を端末上で読み上げます。権利を持つ数秒の音声から独自の声も作れます。日本語の音声は一覧にありません。',
          '**コンテキストサイズ(1.4.1)。** チャットが保持する量を低・中・高・自動から選べます。自動が4,096トークンで始まるのはRAM 8 GB以上の端末だけです。',
        ],
        note: 'README、公式サイト、2つのストア説明では機能一覧が少し異なります(確認したPlayの説明文にはWeb検索と読み上げの記載がありません)。最終的には現行版のアプリが基準です。',
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとWeb検索',
        content: [
          '**主な利用は端末内で完結します。READMEは会話、文書、埋め込みが端末に残り何も収集しないとし、App Storeの説明文はテレメトリも開発者のサーバーもないとしています。** App Storeのプライバシー表示は「データの収集なし」で、2025年7月1日付のアプリのプライバシーポリシーは、個人情報を収集せず第三者の解析ツールも組み込まないと述べています。',
          'Google Playのデータセーフティ欄は「収集されるデータはありません」と通信の暗号化を示す一方、アプリのアクティビティ(アプリの操作とその他の操作)が分析目的で第三者と共有される可能性があるとしています。テレメトリなしという説明との整合は情報源で説明されていません。Webをオンにすると、リポジトリのコードは検索語をDuckDuckGo、Brave、Mojeekのいずれかに送り、端末がページを直接読み込み、サイトのアイコンはDuckDuckGoのアイコンサービスから取得します。そのため各サービスやサイトには端末からのアクセスが見えます。プライバシーポリシーは2026年9月に追加されたWeb検索より前のものです。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'ソースコードは公開されているため、アプリをビルドすれば誰でもこれらの主張を確認できますが、PromptQuorumはコードもネットワーク通信も監査していません。機密データを扱う方は、Webをオフにした場合とオンにした場合の動作をご自身で確認してください。',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'トレードオフ:利点と制約',
        columns: ['利点', '実際の使用での意味', '制約・注意点'],
        rows: [
          {
            '利点': '無料でオープンソース',
            '実際の使用での意味': 'アカウントもサブスクリプションも不要で、MITライセンスのコードを読んでビルドできる。',
            '制約・注意点': '同社のlabsのGitHub組織で公開されており、サポートの約束は情報源に記載されていない。',
          },
          {
            '利点': '端末内でドキュメントを扱える',
            '実際の使用での意味': 'クリックできる出典の箇所付きで、ご自身のファイルについて質問できる。',
            '制約・注意点': '品質は、読み込む小型モデルに左右される。',
          },
          {
            '利点': '組み込みのベンチマーク',
            '実際の使用での意味': 'モデルを決める前に、スマートフォンでの速度とメモリを確認できる。',
            '制約・注意点': '結果はその端末限りのものです。プロジェクトが[BENCHMARKS.md](https://github.com/software-mansion-labs/private-mind/blob/main/docs/BENCHMARKS.md)で公開する数値は開発元の報告です。',
          },
          {
            '利点': '両方のモバイルプラットフォーム',
            '実際の使用での意味': '同じアプリがiPhone、iPad、Android、Apple siliconのMacで使える。',
            '制約・注意点': 'モデルは、カタログとインポート機能が対応するものに限られる。',
          },
          {
            '利点': 'オプションのWeb検索',
            '実際の使用での意味': '回答に最新のページを使え、使われたページが表示される。',
            '制約・注意点': 'オンラインに接続します。プロジェクトの既知の問題には、JavaScript中心のページで結果が空になることや、Web検索時に最初のトークンまで30〜40秒かかることが記載されています。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**スマートフォンで、無料で監査可能なオフラインチャットアプリを使いたい人。** MITライセンスと公開リポジトリにより、クローズドなアプリにはない形で確認できる。',
          '**ご自身のPDFやメモについて、プライベートに質問したい人。** 出典付きの端末内検索が目玉機能である。',
          '**スマートフォンでどのモデルを動かせるか見極めたいユーザー。** 組み込みのベンチマークとアプリ内の適合マーカーは、そのために設計されている。',
          '**React Native ExecuTorchに関心のある開発者。** このアプリは、ライブラリのメンテナーが作った実際に動く例である。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**実機での性能。** PromptQuorumはアプリを実行していないため、速度、電池消費、回答品質は評価していません。',
          '**Playのデータ共有の記載。** テレメトリなしという説明の一方で、分析目的のアクティビティ共有が申告されており、情報源では整合が取れません。',
          '**読み上げ音声の条件。** Reverb音声モデルのライセンスとダウンロードサイズは確認していません。',
          '**画面の言語。** App Storeの表示は英語のみです。日本語の回答品質は読み込むモデル次第です。',
          '**非常に大きなモデルが必要な人には不向き。** カタログは約4 GBまでのため、重い作業はパソコン向きです。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替アプリ',
        columns: ['アプリ', 'プラットフォーム', '料金/ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            'プラットフォーム': 'iOS、Android',
            '料金/ライセンス': '無料 / MIT',
            '主な違い': '独自のモデルライブラリを持つ、オープンソースの端末内チャットクライアント',
          },
          {
            'アプリ': '[Google AI Edge Gallery](/ja/power-local-llm/google-ai-edge-gallery-review)',
            'プラットフォーム': 'iOS、Android',
            '料金/ライセンス': '無料 / Apache 2.0',
            '主な違い': 'GoogleのAI Edgeチームによるオープンソースの端末内アプリ',
          },
          {
            'アプリ': '[MLC Chat](/ja/power-local-llm/mlc-chat-review)',
            'プラットフォーム': 'iOS、Android',
            '料金/ライセンス': '無料 / Apache 2.0',
            '主な違い': 'MLC LLMエンジン上に構築された、オープンソースの端末内チャット',
          },
          {
            'アプリ': '[Maid](/ja/power-local-llm/maid-review)',
            'プラットフォーム': 'Android、iOS',
            '料金/ライセンス': '無料 / MIT',
            '主な違い': 'ローカルのGGUFモデルまたはリモートプロバイダー向けのオープンソースチャットアプリ',
          },
        ],
        note: '競合の詳細は頻繁に変わります。各アプリの現在の料金、ライセンス、対応プラットフォームは、それぞれの掲載情報で確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Private Mindは無料ですか?',
            a: 'はい。ストア掲載情報とREADMEはアカウントもサブスクリプションも不要の無料アプリとしており、ソースコードはMITライセンスです。2026年12月14日以降の変更はストアで確認してください。',
          },
          {
            q: 'Private Mindは回答を読み上げられますか?',
            a: 'はい。バージョン1.4.2から端末上で、ドイツ語、英語、スペイン語、フランス語、イタリア語、ポーランド語、ポルトガル語に対応します。日本語の音声は一覧にありません。',
          },
          {
            q: 'オフラインで動きますか?',
            a: 'モデルをダウンロードしたあとは、中核となるチャット、ドキュメントQ&A、音声入力が端末上で動作します。最初のモデルのダウンロードとオプションのWebトグルには、インターネット接続が必要です。',
          },
          {
            q: 'どのモデルを実行できますか?',
            a: 'リポジトリのカタログには7系統15項目があり、約0.4〜4 GBです。独自モデルも取り込めますが、対応形式は記載されていません。',
          },
          {
            q: '必要なiPhoneやAndroidのバージョンは?',
            a: 'iOSまたはiPadOS 17.0以降、または最新の更新にはAndroid 13以降の64ビット端末が必要です。Android 12以前の端末はバージョン1.4.0のままです。',
          },
          {
            q: 'Webトグルは何をしますか?',
            a: 'Webの最新情報をチャットに取り込み、参照したページを表示します。主要機能と違ってオンラインに接続します。プロジェクトによると、JavaScriptで表示するページは結果が空になることがあります。',
          },
          {
            q: 'Macでも使えますか?',
            a: 'App StoreにはiPhone、iPad、Apple M1以降のMacが記載されています。別のネイティブなデスクトップ版は情報源にありません。',
          },
          {
            q: 'RAMはどれくらい必要ですか?',
            a: '公式サイトによると、0.5B〜1Bは近年の多くの端末で動き、3Bは6 GB以上が望ましく、Gemma 4や画像対応モデルを含むすべてには8 GBが目安です。Playの掲載情報は大きめのモデルに4 GB以上を推奨しています。',
          },
          {
            q: 'privatemind.comのPrivateMindと同じですか?',
            a: 'いいえ。Private MindはクラクフのSoftware Mansion S.A.によるスマートフォンアプリで、privatemind.comのPrivateMindは金融企業向けの別のプライベートAIクラウドサービスです。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Private Mindは、オフラインで使えるモバイルチャットアプリのうちオープンソースの選択肢の一つです。無料でMITライセンス、iPhone、iPad、Android、Apple Silicon搭載Macに対応し、基盤ライブラリを保守する企業が開発し、更新も頻繁です。出典付き文書Q&A、Whisper入力、画像対応モデル、ベンチマーク、読み上げは単なるチャット以上の機能で、公開リポジトリによりプライバシーの説明は原理上検証できます。一方、モデルは約4 GBまで、任意のWebトグルはオンラインに接続し、Androidの最新更新にはAndroid 13が必要で、Playのデータ共有の記載は説明されていません。無料で検証可能な、オフラインを基本とするスマートフォンアプリを求める人に向きます。別のオープンソースを検討するなら[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)や[Google AI Edge Gallery](/ja/power-local-llm/google-ai-edge-gallery-review)も比較してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[App StoreのPrivate Mind](https://apps.apple.com/jp/app/id6746713439):価格、バージョン、動作要件、プライバシー表示、説明。2026年12月14日確認。',
          '[Google PlayのPrivate Mind](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=ja):説明、開発者、ダウンロード数、データセーフティ、更新日。2026年12月14日確認。',
          '[GitHubのprivate-mind](https://github.com/software-mansion-labs/private-mind):README、MITライセンス、リリース、モデルカタログ、ベンチマーク、検索コード、既知の問題。',
          '[Private Mind公式サイト](https://privatemind.swmansion.com/):機能、最新リリース、RAMの目安。',
          '[Private Mindのプライバシーポリシー](https://software-mansion-labs.github.io/private-mind):2025年7月1日付。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — iOSとAndroid向けの、無料のオープンソース端末内チャットクライアント。',
          '[Google AI Edge Galleryレビュー](/ja/power-local-llm/google-ai-edge-gallery-review) — Googleのオープンソースの端末内AIアプリ。',
          '[MLC Chatレビュー](/ja/power-local-llm/mlc-chat-review) — MLC LLM上に構築された、オープンソースの端末内チャットアプリ。',
          '[Maidレビュー](/ja/power-local-llm/maid-review) — ローカルのGGUFモデルまたはリモートプロバイダー向けのオープンソースアプリ。',
          '[2026年版 Android向けおすすめローカルLLMアプリ](/ja/power-local-llm/best-local-llm-apps-android-2026) — Android向けのより広い比較記事。',
          '[2026年版 iPhone向けおすすめローカルLLMアプリ](/ja/power-local-llm/best-local-llm-apps-iphone-2026) — iPhone向けのより広い比較記事。',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-03',
    dateModified: '2026-12-14',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/private-mind-review-hero-pt.webp',
    title: 'Private Mind: Análise do App de Chat de IA Offline e Open Source para iPhone e Android',
    seoTitle: 'Private Mind Análise: App de Chat de IA Offline',
    intro: 'Private Mind é um app de chat gratuito e de código aberto da [Software Mansion](https://swmansion.com), uma empresa de software polonesa, que executa modelos de linguagem de pesos abertos em iPhone, iPad ou celular Android por meio da biblioteca React Native ExecuTorch. Além do chat, oferece perguntas sobre documentos com citações, ditado com Whisper, modelos com visão, benchmarks integrados, leitura das respostas em voz alta e um botão Web opcional que acessa a internet. O código-fonte está sob licença MIT no [GitHub](https://github.com/software-mansion-labs/private-mind). A versão mais recente é a 1.4.3, de 8 de dezembro de 2026, e o repositório foi atualizado pela última vez em 14 de dezembro de 2026. Esta análise se baseia nas páginas das lojas, no site do projeto e no repositório público, consultados em 14 de dezembro de 2026; a PromptQuorum não testou o app.',
    metaDescription: 'Análise do Private Mind AI: app de IA local grátis com licença MIT para iPhone e Android, com perguntas sobre documentos, voz, web e limites.',
    twitterDescription: 'Análise do Private Mind: o app de chat de IA local grátis e de código aberto (MIT) da Software Mansion para iPhone e Android: documentos, visão, leitura em voz alta e busca web opcional que acessa a internet.',
    audience: 'Usuários de iPhone, iPad e Android que querem um app de chat gratuito e de código aberto que rode modelos de linguagem no dispositivo e que precisam saber exatamente o que fica offline, quais modelos ele oferece e o que as fontes não confirmam.',
    readTime: '9 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Private Mind',
    targetKeywords: [
      'private mind app análise',
      'private mind ia local',
      'software mansion private mind',
      'app de chat de ia offline iphone android',
      'app react native executorch',
      'app de llm local open source para celular',
      'private mind vs pocketpal ai',
    ],
    current_models_mentioned: ['LFM 3', 'Qwen 3', 'LLaMA 3.2', 'Qwen 2.5', 'LFM 2.5', 'Gemma 4', 'Bielik'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Android', 'Apple M1'],
    leadAnswerBlock: '**O Private Mind (versão 1.4.3, lançada em 8 de dezembro de 2026) é um app de chat gratuito com licença MIT da Software Mansion que executa modelos de pesos abertos em iPhone, iPad e Android sem conta e responde a perguntas sobre seus próprios PDFs e arquivos de texto com citações.** Os modelos são baixados uma vez do Hugging Face e depois funcionam offline com React Native ExecuTorch. O botão Web opcional carrega páginas, portanto o app é offline por padrão, mas não enquanto esse recurso é usado.',
    quickAnswerTop: {
      pt: {
        question: 'O Private Mind roda mesmo totalmente offline e não custa nada?',
        answer: 'Segundo as lojas e o repositório, sim nos recursos principais: com um modelo baixado, o chat, as perguntas sobre documentos e o ditado rodam no celular, e o app é gratuito e sem conta. A exceção é o botão Web opcional, que acessa a internet; baixar modelos e vozes também exige conexão.',
        bullets: [
          'Grátis no [Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=pt-BR) e na [App Store](https://apps.apple.com/br/app/id6746713439); código no [GitHub](https://github.com/software-mansion-labs/private-mind) sob licença MIT.',
          'Modelos de cerca de 0,4 a 4 GB (segundo o catálogo do repositório) são baixados do Hugging Face e depois rodam no celular.',
          'Novidade desde a versão 1.4.2: leitura em voz alta no próprio aparelho em sete idiomas.',
          `Consultado em 14 de dezembro de 2026: versão 1.4.3, ${st.pt('private-mind')} estrelas no GitHub.`,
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
        label: 'O que é o Private Mind?',
        anchor: 'what-is-private-mind',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Como começar',
        anchor: 'getting-started',
      },
      {
        label: 'Quais modelos ele oferece?',
        anchor: 'models-supported',
      },
      {
        label: 'Recursos confirmados pelas fontes',
        anchor: 'key-features',
      },
      {
        label: 'Privacidade e busca na web',
        anchor: 'privacy',
      },
      {
        label: 'Prós e contras: benefícios vs. limitações',
        anchor: 'tradeoffs',
      },
      {
        label: 'Para quem é indicado',
        anchor: 'who-should-use',
      },
      {
        label: 'O que não conseguimos verificar',
        anchor: 'who-should-not-use',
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
        label: 'Leituras relacionadas',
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
            text: 'O Private Mind é um app gratuito, com licença MIT, da Software Mansion para iPhone, iPad e Android que roda modelos de linguagem de peso aberto no dispositivo, responde perguntas sobre seus próprios documentos e oferece uma busca na web opcional, adicionada na versão 1.3.0.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala o app, baixa um modelo uma vez e depois conversa com ele sem conta nem conexão com a internet; também pode dar PDFs e arquivos de texto para questionar, e somente o botão Web opcional envia solicitações à internet.',
          },
        ],
        items: [
          'Desenvolvedora: [Software Mansion](https://swmansion.com) (Software Mansion S.A. no Google Play), que se descreve como uma agência de software desde 2012 e contribuidora central do React Native; o app fica na organização [software-mansion-labs](https://github.com/software-mansion-labs) no GitHub.',
          'Preço e licença: gratuito e sem conta; código-fonte sob a licença MIT, com um aviso incluído para os componentes do ExecuTorch licenciados sob BSD-3-Clause.',
          'Modelos: 15 entradas no catálogo do repositório, de LFM 3, Qwen 3, LLaMA 3.2, Qwen 2.5, LFM 2.5, Gemma 4 e um modelo em polonês; quatro deles leem imagens.',
          'Plataformas: iPhone e iPad (iOS e iPadOS 17.0 ou mais recente), Macs com Apple M1 ou mais recente pela App Store e Android 13 ou mais recente de 64 bits pelo Google Play (desde a versão 1.4.1).',
          'Atividade: dez lançamentos entre 12 de outubro e 8 de dezembro de 2026, ou seja, o projeto está em desenvolvimento ativo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia nas páginas da App Store e do Google Play, no site do projeto e no repositório público no GitHub, consultados em 14 de dezembro de 2026. A PromptQuorum não testou nem mediu o app.',
          },
        ],
      },
      overview: {
        id: 'what-is-private-mind',
        title: 'O que é o Private Mind?',
        content: [
          '**O Private Mind é um app de chat para celular que roda modelos de linguagem de peso aberto localmente, em vez de chamar um serviço na nuvem.** Segundo o [README](https://github.com/software-mansion-labs/private-mind), todas as conversas acontecem no dispositivo, não há cadastro nem assinatura, e os modelos não vêm incluídos: eles são baixados do Hugging Face no primeiro uso, então a primeira execução precisa de conexão com a rede.',
          'Por baixo dos panos, ele usa o React Native ExecuTorch, uma biblioteca de código aberto separada, da mesma empresa, que envolve o runtime de inferência ExecuTorch para apps React Native. O app, a biblioteca e o runtime são três projetos diferentes: o Private Mind é o app pronto analisado aqui, o React Native ExecuTorch é a biblioteca sobre a qual ele é construído, e o ExecuTorch é o runtime mantido no ecossistema do PyTorch.',
          'Sobre o nome: o PrivateMind em [privatemind.com](https://www.privatemind.com/) é outro produto, uma nuvem de IA privada para serviços financeiros operada com a Options Technology; as fontes não indicam nenhuma ligação com este app.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Private Mind é distribuído pelas duas lojas de apps e como código-fonte; os três links abaixo são os que o README do projeto lista.**',
        ],
        columns: ['Plataforma', 'Onde obter'],
        rows: [
          {
            Plataforma: 'iPhone / iPad',
            'Onde obter': '[App Store](https://apps.apple.com/br/app/id6746713439) (iOS e iPadOS 17.0 ou posterior)',
          },
          {
            Plataforma: 'Mac (Apple M1+)',
            'Onde obter': 'Mesma ficha da App Store (exibida como disponibilidade para Mac)',
          },
          {
            Plataforma: 'Android',
            'Onde obter': '[Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=pt-BR) (64 bits, Android 13 ou mais recente; aparelhos antigos permanecem na versão 1.4.0)',
          },
          {
            Plataforma: 'Código-fonte',
            'Onde obter': '[GitHub](https://github.com/software-mansion-labs/private-mind) (MIT)',
          },
          {
            Plataforma: 'Site',
            'Onde obter': '[privatemind.swmansion.com](https://privatemind.swmansion.com/)',
          },
          {
            Plataforma: 'Política de privacidade',
            'Onde obter': '[Política de privacidade do app](https://software-mansion-labs.github.io/private-mind)',
          },
        ],
        note: 'Versão atual: 1.4.3, publicada em 8 de dezembro de 2026 na [página de lançamentos](https://github.com/software-mansion-labs/private-mind/releases) do projeto. Segundo o projeto, aparelhos com processadores ARMv8.0 não conseguem executar os modelos.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'Como começar',
        content: [
          '**A configuração segue a ordem descrita no README e nas fichas das lojas; a PromptQuorum não executou esses passos.**',
        ],
        numberedItems: [
          {
            title: 'Instalar o app',
            whyItMatters: 'Baixe o Private Mind na App Store ou no Google Play; segundo as fichas, não é necessário conta nem cadastro.',
          },
          {
            title: 'Baixar um modelo no Wi-Fi',
            whyItMatters: 'Os modelos são baixados do Hugging Face no primeiro uso e têm cerca de 1 a 3 GB cada, segundo a página do Play, então use Wi-Fi. Conforme o README, a lista no app marca quais cabem no seu aparelho.',
          },
          {
            title: 'Executar o benchmark integrado',
            whyItMatters: 'A ficha do Play sugere o benchmark caso você não saiba qual modelo o seu celular aguenta; ele mede velocidade e memória no seu próprio hardware.',
          },
          {
            title: 'Conversar ou anexar um documento',
            whyItMatters: 'Inicie uma conversa ou anexe um arquivo PDF, TXT, Markdown, HTML ou CSV e pergunte sobre ele; as respostas apontam de volta para os trechos usados.',
          },
          {
            title: 'Ativar o Web, se quiser',
            whyItMatters: 'O botão Web traz informações atuais para a conversa. Deixe-o desligado para o chat continuar totalmente offline.',
          },
        ],
      },
      modelsSupported: {
        id: 'models-supported',
        title: 'Quais modelos ele oferece?',
        itemHeadings: true,
        columns: ['Família do modelo', 'Entradas e tamanhos', 'Observações'],
        rows: [
          {
            'Família do modelo': 'LFM 3',
            'Entradas e tamanhos': '1.7B de texto (cerca de 1,3 GB) e 2B com visão (cerca de 2 GB)',
            'Observações': 'O de texto raciocina antes de responder; desde a 1.3.5',
          },
          {
            'Família do modelo': 'Qwen 3',
            'Entradas e tamanhos': '0.6B e 1.7B (cerca de 0,5 a 1,3 GB)',
            'Observações': 'Marcados com raciocínio no catálogo',
          },
          {
            'Família do modelo': 'LLaMA 3.2',
            'Entradas e tamanhos': '1B e 3B SpinQuant (cerca de 1,1 a 2,4 GB)',
            'Observações': 'Indicados como bons para programação',
          },
          {
            'Família do modelo': 'Qwen 2.5',
            'Entradas e tamanhos': '0.5B, 1.5B e 3B (cerca de 0,4 a 2,1 GB)',
            'Observações': 'Do pequeno ao mais potente',
          },
          {
            'Família do modelo': 'LFM 2.5',
            'Entradas e tamanhos': '1.2B de texto e modelos de visão de 1.6B e 450M',
            'Observações': 'As duas entradas VL aceitam imagens',
          },
          {
            'Família do modelo': 'Gemma 4',
            'Entradas e tamanhos': '2B de texto e 2B com visão, tamanho varia por plataforma',
            'Observações': 'Texto cerca de 2,6 a 3 GB, visão cerca de 2,8 a 4 GB',
          },
          {
            'Família do modelo': 'Bielik v3.0',
            'Entradas e tamanhos': 'Cerca de 0,9 GB',
            'Observações': 'Modelo em polonês',
          },
        ],
        note: 'Entradas e tamanhos vêm do arquivo de catálogo do repositório para as versões atuais, lido em 14 de dezembro de 2026. Segundo o README, cada modelo tem sua própria licença, separada da licença MIT do app. Também é possível importar seus modelos.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Todos os itens abaixo vêm do README do projeto, das notas de versão dentro do repositório ou das fichas das lojas; nenhum foi testado de forma independente.**',
        ],
        items: [
          '**Perguntas e respostas sobre documentos.** Anexe um arquivo PDF, TXT, Markdown, HTML ou CSV; a recuperação e os embeddings rodam no dispositivo e as respostas apontam para os trechos de origem (a ficha do Play cita PDF e TXT).',
          '**Imagens e voz.** Envie uma foto a um modelo com suporte a visão ou dite com a transcrição de fala para texto do Whisper feita no dispositivo.',
          '**Benchmarks integrados.** Compare modelos em velocidade e memória no seu próprio hardware antes de se decidir por um.',
          '**Ferramentas de conversa.** Crie uma ramificação da conversa a partir de qualquer mensagem, salve prompts de sistema como predefinições reutilizáveis, pesquise conversas e exporte-as.',
          '**Model Hub.** Modelos abertos selecionados e agrupados por família, além da importação dos seus próprios modelos.',
          '**Botão Web (versão 1.3.0).** Traz informações atuais para a conversa, mostra as páginas usadas em uma resposta e, segundo as notas de versão, busca e lê essas páginas no dispositivo.',
          '**Leitura em voz alta (1.4.2).** Um botão lê as respostas no celular com Reverb TTS em alemão, inglês, espanhol, francês, italiano, polonês e português; dá para criar uma voz própria com alguns segundos de áudio sobre o qual você tenha direitos.',
          '**Tamanho do contexto (1.4.1).** Escolha Baixo, Médio, Alto ou Auto para definir quanto a conversa mantém; o Auto só começa em 4.096 tokens em celulares com 8 GB de RAM ou mais.',
        ],
        note: 'As listas de recursos diferem um pouco entre o README, o site e as duas descrições de loja (o texto do Play consultado não cita busca web nem leitura em voz alta); vale a versão atual do app.',
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e busca na web',
        content: [
          '**O uso principal acontece no aparelho: o README diz que conversas, documentos e embeddings ficam no celular e nada é coletado, e a descrição da App Store diz que não há telemetria nem servidor do desenvolvedor.** O rótulo de privacidade da App Store informa que nenhum dado é coletado, e a política de privacidade do app, datada de 1º de julho de 2025, afirma não coletar informações pessoais nem integrar análises de terceiros.',
          'A seção de segurança de dados do Google Play informa que nenhum dado é coletado e que há criptografia em trânsito, mas também que a atividade no app (interações e outras ações) pode ser compartilhada com terceiros para análise. As fontes não explicam como isso combina com a ausência de telemetria. Com Web ligado, o código do repositório envia a consulta ao DuckDuckGo, Brave ou Mojeek, o celular carrega as páginas e os ícones dos sites vêm do serviço de ícones do DuckDuckGo; esses serviços e sites veem, portanto, requisições do seu aparelho. A política de privacidade é anterior à busca web adicionada em setembro de 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O código-fonte é público, então essas afirmações podem ser conferidas por quem compilar o app, mas a PromptQuorum não auditou o código nem o tráfego de rede. Quem lida com dados confidenciais deve verificar o comportamento com o Web desligado e ligado.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Prós e contras: benefícios vs. limitações',
        columns: ['Benefício', 'Na prática', 'Limitação / ressalva'],
        rows: [
          {
            'Benefício': 'Gratuito e open source',
            'Na prática': 'Sem conta nem assinatura, e o código com licença MIT pode ser lido e compilado.',
            'Limitação / ressalva': 'Publicado na organização de laboratório da empresa no GitHub; as fontes não indicam compromissos de suporte.',
          },
          {
            'Benefício': 'Documentos no dispositivo',
            'Na prática': 'Faça perguntas sobre seus próprios arquivos, com trechos de origem clicáveis.',
            'Limitação / ressalva': 'A qualidade depende do modelo pequeno que você carregar.',
          },
          {
            'Benefício': 'Benchmarks integrados',
            'Na prática': 'Você vê velocidade e memória no seu celular antes de escolher um modelo.',
            'Limitação / ressalva': 'Os resultados valem só para um aparelho; os números do projeto em [BENCHMARKS.md](https://github.com/software-mansion-labs/private-mind/blob/main/docs/BENCHMARKS.md) são informados pelo desenvolvedor.',
          },
          {
            'Benefício': 'Ambas as plataformas móveis',
            'Na prática': 'O mesmo app está no iPhone, no iPad, no Android e em Macs com chip Apple.',
            'Limitação / ressalva': 'Os modelos se limitam ao que o catálogo e o recurso de importação suportam.',
          },
          {
            'Benefício': 'Busca na web opcional',
            'Na prática': 'As respostas podem usar páginas atuais, com as páginas exibidas.',
            'Limitação / ressalva': 'Acessa a internet, e o documento de problemas conhecidos do projeto relata resultados vazios em páginas com muito JavaScript e 30 a 40 segundos até o primeiro token com a busca ligada.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é indicado',
        items: [
          '**Quem quer um app de chat offline gratuito e auditável no celular.** A licença MIT e o repositório público o tornam verificável de um modo que apps fechados não são.',
          '**Quem quer questionar seus próprios PDFs e anotações com privacidade.** A recuperação no dispositivo com citações é um dos recursos principais.',
          '**Usuários que estão decidindo qual modelo o celular consegue rodar.** O benchmark integrado e os marcadores de compatibilidade dentro do app foram feitos para isso.',
          '**Desenvolvedores curiosos sobre o React Native ExecuTorch.** O app é um exemplo funcional criado pelos mantenedores da biblioteca.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Desempenho na prática.** A PromptQuorum não executou o app; velocidade, bateria e qualidade das respostas não foram avaliadas.',
          '**A declaração de compartilhamento no Play.** Ela cita atividade compartilhada para análise ao lado de uma descrição sem telemetria; as fontes não conciliam as duas.',
          '**Termos das vozes.** A licença e o tamanho de download dos modelos de voz Reverb não foram verificados.',
          '**Idioma da interface.** A App Store lista apenas inglês; a qualidade das respostas em português depende do modelo carregado.',
          '**Não serve para quem precisa de modelos muito grandes.** O catálogo vai até modelos de cerca de 4 GB; trabalho pesado é para o computador.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Principal diferença'],
        rows: [
          {
            App: '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            Plataformas: 'iOS, Android',
            'Preço / licença': 'Gratuito / MIT',
            'Principal diferença': 'Cliente de chat open source no dispositivo, com biblioteca de modelos própria',
          },
          {
            App: '[Google AI Edge Gallery](/pt/power-local-llm/google-ai-edge-gallery-review)',
            Plataformas: 'iOS, Android',
            'Preço / licença': 'Gratuito / Apache 2.0',
            'Principal diferença': 'App open source no dispositivo da equipe de AI Edge do Google',
          },
          {
            App: '[MLC Chat](/pt/power-local-llm/mlc-chat-review)',
            Plataformas: 'iOS, Android',
            'Preço / licença': 'Gratuito / Apache 2.0',
            'Principal diferença': 'Chat open source no dispositivo, construído sobre o motor MLC LLM',
          },
          {
            App: '[Maid](/pt/power-local-llm/maid-review)',
            Plataformas: 'Android, iOS',
            'Preço / licença': 'Gratuito / MIT',
            'Principal diferença': 'App de chat open source para modelos GGUF locais ou provedores remotos',
          },
        ],
        note: 'Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas atuais de cada app na própria ficha.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Private Mind é gratuito?',
            a: 'Sim. As lojas e o README o descrevem como grátis, sem conta nem assinatura, e o código está sob licença MIT. Confira nas lojas se algo mudou depois de 14 de dezembro de 2026.',
          },
          {
            q: 'O Private Mind lê as respostas em voz alta?',
            a: 'Sim, desde a versão 1.4.2 e no próprio celular, em alemão, inglês, espanhol, francês, italiano, polonês e português. Não há vozes listadas em japonês, chinês, árabe ou coreano.',
          },
          {
            q: 'Ele funciona offline?',
            a: 'O chat principal, as perguntas sobre documentos e o ditado rodam no dispositivo depois que um modelo é baixado. O primeiro download de um modelo e o botão Web opcional precisam de conexão com a internet.',
          },
          {
            q: 'Quais modelos ele executa?',
            a: 'O catálogo do repositório lista 15 entradas de sete famílias, de cerca de 0,4 a 4 GB. É possível importar modelos próprios, mas os formatos aceitos não foram informados.',
          },
          {
            q: 'Qual versão de iPhone ou Android é necessária?',
            a: 'iOS ou iPadOS 17.0 ou mais recente, ou um Android de 64 bits na versão 13 ou mais recente para receber atualizações. Aparelhos com Android 12 ou anterior ficam na versão 1.4.0.',
          },
          {
            q: 'O que faz o botão Web?',
            a: 'Ele traz informações atuais da web para a conversa e mostra as páginas usadas. Ao contrário dos recursos principais, acessa a internet, e segundo o projeto páginas carregadas com JavaScript podem voltar vazias.',
          },
          {
            q: 'Funciona no Mac ou só no celular?',
            a: 'A App Store lista iPhone, iPad e Macs com Apple M1 ou mais recente. As fontes não mostram uma versão de desktop nativa separada.',
          },
          {
            q: 'De quanta RAM eu preciso?',
            a: 'Segundo o site do projeto, modelos de 0.5B a 1B rodam na maioria dos celulares recentes, um de 3B pede 6 GB ou mais e 8 GB cobrem tudo, incluindo Gemma 4 e visão. A página do Play recomenda 4 GB ou mais para modelos maiores.',
          },
          {
            q: 'É o mesmo que o PrivateMind de privatemind.com?',
            a: 'Não. O Private Mind é o app de celular da Software Mansion S.A., de Cracóvia; o PrivateMind de privatemind.com é um serviço separado de nuvem de IA privada para empresas financeiras.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Private Mind é uma opção de código aberto entre os apps móveis de chat offline: gratuito, com licença MIT, para iPhone, iPad, Android e Macs com Apple Silicon, feito pela empresa que mantém a biblioteca em que se baseia e atualizado com frequência. Perguntas sobre documentos com citações, ditado Whisper, modelos de visão, benchmarks e leitura em voz alta vão além do chat simples, e o repositório público permite em princípio verificar as afirmações de privacidade. Do outro lado: o catálogo vai até modelos de cerca de 4 GB, o botão Web acessa a internet, as atualizações no Android exigem Android 13 e a declaração de compartilhamento no Play segue sem explicação. Serve a quem quer um app de celular gratuito, auditável e pensado para funcionar offline; para outra opção de código aberto, compare [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) ou [Google AI Edge Gallery](/pt/power-local-llm/google-ai-edge-gallery-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Private Mind na App Store](https://apps.apple.com/br/app/id6746713439): preço, versão, requisitos, rótulo de privacidade e descrição, consultado em 14 de dezembro de 2026.',
          '[Private Mind no Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=pt-BR): descrição, desenvolvedor, downloads, segurança de dados e data de atualização, consultado em 14 de dezembro de 2026.',
          '[private-mind no GitHub](https://github.com/software-mansion-labs/private-mind): README, licença MIT, lançamentos, catálogo de modelos, benchmarks, código de busca e problemas conhecidos.',
          '[Site do Private Mind](https://privatemind.swmansion.com/): recursos, versões recentes e orientação sobre RAM.',
          '[Política de privacidade do Private Mind](https://software-mansion-labs.github.io/private-mind): de 1º de julho de 2025.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — um cliente de chat open source gratuito no dispositivo para iOS e Android.',
          '[Análise do Google AI Edge Gallery](/pt/power-local-llm/google-ai-edge-gallery-review) — o app de IA open source no dispositivo do Google.',
          '[Análise do MLC Chat](/pt/power-local-llm/mlc-chat-review) — um app de chat open source no dispositivo construído sobre o MLC LLM.',
          '[Análise do Maid](/pt/power-local-llm/maid-review) — um app open source para modelos GGUF locais ou provedores remotos.',
          '[Melhores apps de LLM local para Android em 2026](/pt/power-local-llm/best-local-llm-apps-android-2026) — o panorama mais amplo para Android.',
          '[Melhores apps de LLM local para iPhone em 2026](/pt/power-local-llm/best-local-llm-apps-iphone-2026) — o panorama mais amplo para iPhone.',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-03',
    dateModified: '2026-12-14',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/private-mind-review-hero-ar.webp',
    title: 'مراجعة Private Mind: تطبيق دردشة ذكاء اصطناعي مفتوح المصدر يعمل دون اتصال لـ iPhone وأندرويد',
    seoTitle: 'مراجعة Private Mind: دردشة ذكاء اصطناعي مفتوحة المصدر',
    intro: 'Private Mind تطبيق محادثة مجاني ومفتوح المصدر من شركة البرمجيات البولندية [Software Mansion](https://swmansion.com)، يشغّل نماذج لغوية مفتوحة الأوزان على iPhone أو iPad أو هاتف Android عبر مكتبة React Native ExecuTorch. إضافة إلى المحادثة يقدّم أسئلة حول المستندات مع ذكر المصادر، وإملاءً بنموذج Whisper، ونماذج تفهم الصور، واختبارات أداء مدمجة، وقراءة الإجابات بصوت مسموع، ومفتاح Web اختياريًا يتصل بالإنترنت. الشيفرة المصدرية منشورة برخصة MIT على [GitHub](https://github.com/software-mansion-labs/private-mind). أحدث إصدار هو 1.4.3 بتاريخ 8 ديسمبر 2026، وآخر تحديث للمستودع كان في 14 ديسمبر 2026. تستند هذه المراجعة إلى صفحات المتجرين وموقع المشروع والمستودع العام، وقد فُحصت في 14 ديسمبر 2026؛ ولم تختبر PromptQuorum التطبيق عمليًا.',
    metaDescription: 'مراجعة Private Mind AI: تطبيق ذكاء اصطناعي محلي مجاني برخصة MIT على iPhone وAndroid، مع أسئلة المستندات والقراءة الصوتية والبحث والقيود.',
    twitterDescription: 'مراجعة Private Mind: تطبيق الذكاء الاصطناعي المحلي المجاني ومفتوح المصدر (MIT) من Software Mansion لأجهزة iPhone وAndroid: أسئلة المستندات ونماذج الصور والقراءة الصوتية وبحث ويب اختياري يتصل بالإنترنت.',
    audience: 'مستخدمو iPhone و iPad وأندرويد الذين يريدون تطبيق دردشة مجانياً ومفتوح المصدر يشغّل النماذج اللغوية على الجهاز، ويحتاجون إلى معرفة بدقة ما يبقى دون اتصال، وما النماذج التي يقدّمها، وما الذي لا تؤكده المصادر.',
    readTime: '9 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Private Mind',
    targetKeywords: [
      'مراجعة تطبيق private mind',
      'private mind ذكاء اصطناعي محلي',
      'software mansion private mind',
      'تطبيق دردشة ذكاء اصطناعي دون اتصال iphone أندرويد',
      'تطبيق react native executorch',
      'تطبيق نموذج لغوي محلي مفتوح المصدر للهاتف',
      'private mind مقابل pocketpal ai',
    ],
    current_models_mentioned: ['LFM 3', 'Qwen 3', 'LLaMA 3.2', 'Qwen 2.5', 'LFM 2.5', 'Gemma 4', 'Bielik'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Android', 'Apple M1'],
    leadAnswerBlock: '**Private Mind (الإصدار 1.4.3، صدر في 8 ديسمبر 2026) تطبيق محادثة مجاني برخصة MIT من Software Mansion، يشغّل نماذج مفتوحة الأوزان على iPhone وiPad وAndroid دون حساب، ويجيب عن أسئلة حول ملفات PDF والملفات النصية الخاصة بك مع ذكر المصادر.** تُنزَّل النماذج مرة واحدة من Hugging Face ثم تعمل دون اتصال عبر React Native ExecuTorch. مفتاح Web الاختياري يجلب صفحات من الإنترنت، لذا فالتطبيق يعمل دون اتصال افتراضيًا لكنه ليس كذلك أثناء استخدام هذه الميزة.',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Private Mind فعلاً دون اتصال بالكامل وبلا أي تكلفة؟',
        answer: 'بحسب صفحات المتجرين والمستودع، نعم بالنسبة للوظائف الأساسية: بعد تنزيل نموذج تعمل المحادثة وأسئلة المستندات والإملاء على الهاتف، والتطبيق مجاني دون حساب. الاستثناء هو مفتاح Web الاختياري الذي يتصل بالإنترنت، كما يتطلب تنزيل النماذج والأصوات اتصالًا.',
        bullets: [
          'مجاني على [Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=ar) و[App Store](https://apps.apple.com/ae/app/id6746713439)، والشيفرة على [GitHub](https://github.com/software-mansion-labs/private-mind) برخصة MIT.',
          'تُنزَّل النماذج (من نحو 0.4 إلى 4 جيجابايت بحسب كتالوج المستودع) من Hugging Face ثم تعمل على الهاتف.',
          'جديد منذ الإصدار 1.4.2: قراءة الإجابات صوتيًا على الجهاز بسبع لغات.',
          `فُحص في 14 ديسمبر 2026: الإصدار 1.4.3، و${st.ar('private-mind')} نجمة على GitHub.`,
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
        label: 'ما هو Private Mind؟',
        anchor: 'what-is-private-mind',
      },
      {
        label: 'كيف تحصل عليه',
        anchor: 'get-it',
      },
      {
        label: 'كيف تبدأ',
        anchor: 'getting-started',
      },
      {
        label: 'ما النماذج التي يقدّمها؟',
        anchor: 'models-supported',
      },
      {
        label: 'الميزات التي تؤكدها المصادر',
        anchor: 'key-features',
      },
      {
        label: 'الخصوصية والبحث على الويب',
        anchor: 'privacy',
      },
      {
        label: 'المقايضات: المزايا مقابل القيود',
        anchor: 'tradeoffs',
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use',
      },
      {
        label: 'ما لم نتمكن من التحقق منه',
        anchor: 'who-should-not-use',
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
        label: 'قراءات ذات صلة',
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
            text: 'Private Mind تطبيق مجاني بترخيص MIT لأجهزة iPhone و iPad وأندرويد من Software Mansion، يشغّل نماذج لغوية مفتوحة الأوزان على الجهاز ويجيب عن أسئلة حول مستنداتك الخاصة، ويقدّم بحثاً اختيارياً على الويب أُضيف في الإصدار 1.3.0.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّته وتنزّل نموذجاً مرة واحدة ثم تدردش معه دون حساب ودون اتصال بالإنترنت؛ ويمكنك أيضاً تزويده بملفات PDF وملفات نصية لتسأل عنها، ولا يرسل طلبات إلى الإنترنت سوى مفتاح Web الاختياري.',
          },
        ],
        items: [
          'المطوّر: [Software Mansion](https://swmansion.com) (باسم Software Mansion S.A. على Google Play)، وتصف نفسها بأنها وكالة برمجيات منذ 2012 ومساهم أساسي في React Native؛ والتطبيق ضمن منظمتها [software-mansion-labs](https://github.com/software-mansion-labs) على GitHub.',
          'السعر والترخيص: مجاني دون حساب؛ والكود المصدري بترخيص MIT، مع إشعار مرفق لمكوّنات ExecuTorch المرخّصة بترخيص BSD-3-Clause.',
          'النماذج: 15 مدخلًا في كتالوج المستودع من LFM 3 وQwen 3 وLLaMA 3.2 وQwen 2.5 وLFM 2.5 وGemma 4 ونموذج بالبولندية، أربعة منها تقرأ الصور.',
          'المنصات: iPhone وiPad (iOS وiPadOS 17.0 أو أحدث)، وأجهزة Mac بمعالج Apple M1 أو أحدث عبر App Store، وAndroid 13 أو أحدث بمعمارية 64 بت عبر Google Play (منذ الإصدار 1.4.1).',
          'النشاط: عشرة إصدارات بين 12 أكتوبر و8 ديسمبر 2026، أي أن المشروع قيد التطوير النشط.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى صفحتي App Store وGoogle Play وموقع المشروع ومستودع GitHub العام، وقد فُحصت في 14 ديسمبر 2026. لم تختبر PromptQuorum التطبيق ولم تقِس أداءه.',
          },
        ],
      },
      overview: {
        id: 'what-is-private-mind',
        title: 'ما هو Private Mind؟',
        content: [
          '**Private Mind تطبيق دردشة للهاتف يشغّل نماذج لغوية مفتوحة الأوزان محلياً بدلاً من الاتصال بخدمة سحابية.** وبحسب [README](https://github.com/software-mansion-labs/private-mind) الخاص به، تجري جميع المحادثات على الجهاز، ولا توجد عمليات تسجيل أو اشتراكات، والنماذج غير مضمَّنة في التطبيق: بل تُنزَّل من Hugging Face عند أول استخدام، لذا يحتاج التشغيل الأول إلى اتصال بالشبكة.',
          'يعتمد التطبيق في الخلفية على React Native ExecuTorch، وهي مكتبة مفتوحة المصدر منفصلة من الشركة نفسها تغلّف بيئة الاستدلال ExecuTorch لتطبيقات React Native. والتطبيق والمكتبة وبيئة التشغيل ثلاثة مشاريع مختلفة: Private Mind هو التطبيق الجاهز موضوع هذه المراجعة، وReact Native ExecuTorch هي المكتبة المبني عليها، وExecuTorch هي بيئة التشغيل التي تُصان ضمن منظومة PyTorch.',
          'تنبيه حول الاسم: PrivateMind على [privatemind.com](https://www.privatemind.com/) منتج مختلف، وهو سحابة ذكاء اصطناعي خاصة للخدمات المالية تُدار مع Options Technology، ولا تذكر المصادر أي صلة له بهذا التطبيق.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُوزَّع Private Mind عبر متجري الهواتف وكذلك ككود مصدري؛ والروابط الثلاثة أدناه هي التي يدرجها README الخاص بالمشروع.**',
        ],
        columns: ['المنصة', 'مكان الحصول عليه'],
        rows: [
          {
            'المنصة': 'iPhone / iPad',
            'مكان الحصول عليه': '[App Store](https://apps.apple.com/ae/app/id6746713439) (iOS و iPadOS 17.0 أو أحدث)',
          },
          {
            'المنصة': 'Mac (Apple M1+)',
            'مكان الحصول عليه': 'صفحة App Store نفسها (تظهر كتوفّر على Mac)',
          },
          {
            'المنصة': 'أندرويد',
            'مكان الحصول عليه': '[Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=ar) (64 بت، Android 13 أو أحدث؛ الهواتف الأقدم تبقى على الإصدار 1.4.0)',
          },
          {
            'المنصة': 'الكود المصدري',
            'مكان الحصول عليه': '[GitHub](https://github.com/software-mansion-labs/private-mind) (MIT)',
          },
          {
            'المنصة': 'الموقع الرسمي',
            'مكان الحصول عليه': '[privatemind.swmansion.com](https://privatemind.swmansion.com/)',
          },
          {
            'المنصة': 'سياسة الخصوصية',
            'مكان الحصول عليه': '[سياسة خصوصية التطبيق](https://software-mansion-labs.github.io/private-mind)',
          },
        ],
        note: 'الإصدار الحالي: 1.4.3، نُشر في 8 ديسمبر 2026 على [صفحة الإصدارات](https://github.com/software-mansion-labs/private-mind/releases) الخاصة بالمشروع. ويذكر المشروع أن الأجهزة ذات معالجات ARMv8.0 لا تستطيع تشغيل نماذجه.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: 'كيف تبدأ',
        content: [
          '**يتبع الإعداد الترتيب الوارد في README وصفحتي المتجر؛ ولم تنفّذ PromptQuorum هذه الخطوات.**',
        ],
        numberedItems: [
          {
            title: 'ثبّت التطبيق',
            whyItMatters: 'نزّل Private Mind من App Store أو Google Play؛ ولا يلزم حساب أو تسجيل بحسب صفحتي المتجر.',
          },
          {
            title: 'نزّل نموذجاً عبر Wi-Fi',
            whyItMatters: 'تُنزَّل النماذج من Hugging Face عند أول استخدام، وحجم كل منها نحو 1 إلى 3 جيجابايت بحسب صفحة Play، لذا استخدم Wi-Fi. ووفق ملف README تُظهر القائمة داخل التطبيق ما يناسب جهازك.',
          },
          {
            title: 'شغّل اختبار السرعة المدمج',
            whyItMatters: 'تقترح صفحة Play تشغيل الاختبار إذا لم تكن متأكداً من النموذج الذي يستطيع هاتفك تشغيله؛ فهو يقيس السرعة والذاكرة على عتادك أنت.',
          },
          {
            title: 'دردش، أو أرفق مستنداً',
            whyItMatters: 'ابدأ محادثة، أو أرفق ملف PDF أو TXT أو Markdown أو HTML أو CSV واسأل عنه؛ وترتبط الإجابات بالمقاطع التي استندت إليها.',
          },
          {
            title: 'فعّل Web عند الرغبة',
            whyItMatters: 'يجلب مفتاح Web معلومات حديثة إلى المحادثة. اتركه مغلقًا لتبقى المحادثة دون اتصال تمامًا.',
          },
        ],
      },
      modelsSupported: {
        id: 'models-supported',
        title: 'ما النماذج التي يقدّمها؟',
        itemHeadings: true,
        columns: ['عائلة النموذج', 'الإدخالات والأحجام', 'ملاحظات'],
        rows: [
          {
            'عائلة النموذج': 'LFM 3',
            'الإدخالات والأحجام': 'نص 1.7B (نحو 1.3 جيجابايت) وصور 2B (نحو 2 جيجابايت)',
            'ملاحظات': 'نموذج النص يستدل قبل الإجابة؛ منذ 1.3.5',
          },
          {
            'عائلة النموذج': 'Qwen 3',
            'الإدخالات والأحجام': '0.6B و1.7B (نحو 0.5 إلى 1.3 جيجابايت)',
            'ملاحظات': 'موسومان بالاستدلال في الكتالوج',
          },
          {
            'عائلة النموذج': 'LLaMA 3.2',
            'الإدخالات والأحجام': '1B و3B بصيغة SpinQuant (نحو 1.1 إلى 2.4 جيجابايت)',
            'ملاحظات': 'موسومان بأنهما جيدان للبرمجة',
          },
          {
            'عائلة النموذج': 'Qwen 2.5',
            'الإدخالات والأحجام': '0.5B و1.5B و3B (نحو 0.4 إلى 2.1 جيجابايت)',
            'ملاحظات': 'من الصغير إلى القوي',
          },
          {
            'عائلة النموذج': 'LFM 2.5',
            'الإدخالات والأحجام': 'نص 1.2B ونموذجا صور 1.6B و450M',
            'ملاحظات': 'مدخلا VL يقبلان الصور',
          },
          {
            'عائلة النموذج': 'Gemma 4',
            'الإدخالات والأحجام': 'نص 2B وصور 2B، والحجم يختلف حسب المنصة',
            'ملاحظات': 'النص نحو 2.6 إلى 3 جيجابايت، والصور 2.8 إلى 4',
          },
          {
            'عائلة النموذج': 'Bielik v3.0',
            'الإدخالات والأحجام': 'نحو 0.9 جيجابايت',
            'ملاحظات': 'نموذج باللغة البولندية',
          },
        ],
        note: 'المدخلات والأحجام مأخوذة من ملف الكتالوج في المستودع الخاص بالإصدارات الحالية، وقد قُرئ في 14 ديسمبر 2026. ووفق README لكل نموذج رخصته الخاصة المستقلة عن رخصة MIT للتطبيق. ويمكنك أيضًا استيراد نماذجك.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي تؤكدها المصادر',
        content: [
          '**كل عنصر أدناه مأخوذ من README المشروع أو ملاحظات الإصدار داخل المستودع أو صفحتي المتجر؛ ولم يُختبر أي منها بشكل مستقل.**',
        ],
        items: [
          '**أسئلة وأجوبة على المستندات.** أرفق ملف PDF أو TXT أو Markdown أو HTML أو CSV؛ ويعمل الاسترجاع والتضمينات (embeddings) على الجهاز وترتبط الإجابات بالمقاطع المصدرية (تذكر صفحة Play صيغتي PDF و TXT).',
          '**الصور والصوت.** أرسل صورة إلى نموذج يدعم الرؤية، أو أملِ بصوتك باستخدام تحويل الكلام إلى نص Whisper الذي يُنفَّذ على الجهاز.',
          '**اختبارات سرعة مدمجة.** قارن النماذج من حيث السرعة والذاكرة على عتادك قبل أن تستقر على أحدها.',
          '**أدوات المحادثة.** تفريع محادثة من أي رسالة، وحفظ موجّهات النظام كإعدادات جاهزة قابلة لإعادة الاستخدام، والبحث في المحادثات، وتصدير المحادثات.',
          '**Model Hub.** نماذج مفتوحة منتقاة مجمّعة بحسب العائلة، مع استيراد نماذجك الخاصة.',
          '**مفتاح Web (الإصدار 1.3.0).** يجلب معلومات حديثة إلى المحادثة، ويعرض الصفحات التي استندت إليها الإجابة، ويجلب تلك الصفحات ويقرؤها على الجهاز بحسب ملاحظات الإصدار.',
          '**القراءة الصوتية (1.4.2).** زر السماعة يقرأ الإجابات على الهاتف باستخدام Reverb TTS بالألمانية والإنجليزية والإسبانية والفرنسية والإيطالية والبولندية والبرتغالية، ويمكن إنشاء صوت خاص من بضع ثوانٍ من تسجيل تملك حق استخدامه. العربية غير مدرجة.',
          '**حجم السياق (1.4.1).** اختر منخفضًا أو متوسطًا أو عاليًا أو تلقائيًا لتحديد ما تحتفظ به المحادثة؛ ولا يبدأ الوضع التلقائي بـ4,096 رمزًا إلا على هواتف بذاكرة 8 جيجابايت أو أكثر.',
        ],
        note: 'تختلف قوائم الميزات قليلًا بين README والموقع ووصفي المتجرين (نص Play المفحوص لا يذكر بحث الويب ولا القراءة الصوتية)؛ والمرجع هو الإصدار الحالي من التطبيق.',
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية والبحث على الويب',
        content: [
          '**الاستخدام الأساسي يجري على الجهاز: يذكر README أن المحادثات والمستندات وتضميناتها تبقى على الهاتف ولا يُجمع شيء، ويقول وصف App Store إنه لا توجد بيانات قياس عن بعد ولا خادم للمطوّر.** ملصق الخصوصية في App Store يفيد بعدم جمع بيانات، وسياسة خصوصية التطبيق المؤرخة في 1 يوليو 2025 تقول إنه لا يجمع معلومات شخصية ولا يدمج أدوات تحليل من جهات خارجية.',
          'يذكر قسم أمان البيانات في Google Play أنه لا تُجمع بيانات وأن النقل مشفّر، لكنه يذكر أيضًا أن نشاط التطبيق (التفاعلات وإجراءات أخرى) قد يُشارَك مع جهات خارجية لأغراض التحليل. ولا تشرح المصادر كيف يتفق ذلك مع غياب القياس عن بعد. عند تشغيل Web ترسل شيفرة المستودع عبارة البحث إلى DuckDuckGo أو Brave أو Mojeek، ويحمّل الهاتف الصفحات بنفسه، وتأتي أيقونات المواقع من خدمة أيقونات DuckDuckGo، لذا ترى هذه الخدمات والمواقع طلبات من جهازك. وسياسة الخصوصية أقدم من بحث الويب المضاف في سبتمبر 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'الكود المصدري عام، لذا يمكن لأي شخص يبني التطبيق التحقق من هذه الادعاءات، لكن PromptQuorum لم تدقق الكود ولا حركة الشبكة. وعلى من يتعامل مع بيانات سرية أن يتحقق من السلوك مع تعطيل Web وتفعيله.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'المقايضات: المزايا مقابل القيود',
        columns: ['الميزة', 'المعنى في الاستخدام', 'القيد / التحفّظ'],
        rows: [
          {
            'الميزة': 'مجاني ومفتوح المصدر',
            'المعنى في الاستخدام': 'دون حساب أو اشتراك، ويمكن قراءة الكود المرخّص بترخيص MIT وبناؤه.',
            'القيد / التحفّظ': 'منشور في منظمة labs التابعة للشركة على GitHub؛ ولا تذكر المصادر أي التزامات دعم.',
          },
          {
            'الميزة': 'المستندات على الجهاز',
            'المعنى في الاستخدام': 'اسأل عن ملفاتك الخاصة مع مقاطع مصدرية قابلة للنقر.',
            'القيد / التحفّظ': 'تعتمد الجودة على النموذج الصغير الذي تحمّله.',
          },
          {
            'الميزة': 'اختبارات سرعة مدمجة',
            'المعنى في الاستخدام': 'ترى السرعة والذاكرة على هاتفك قبل أن تستقر على نموذج.',
            'القيد / التحفّظ': 'النتائج خاصة بجهاز واحد؛ وأرقام المشروع في [BENCHMARKS.md](https://github.com/software-mansion-labs/private-mind/blob/main/docs/BENCHMARKS.md) صادرة عن المطوّر.',
          },
          {
            'الميزة': 'منصتان للهواتف',
            'المعنى في الاستخدام': 'التطبيق نفسه على iPhone و iPad وأندرويد وأجهزة Mac بمعالج Apple.',
            'القيد / التحفّظ': 'النماذج محصورة فيما يدعمه كتالوجه وميزة الاستيراد.',
          },
          {
            'الميزة': 'بحث اختياري على الويب',
            'المعنى في الاستخدام': 'يمكن للإجابات استخدام صفحات حديثة مع عرض الصفحات.',
            'القيد / التحفّظ': 'يتصل بالإنترنت، ويذكر مستند المشكلات المعروفة نتائج فارغة في الصفحات المعتمدة على JavaScript و30 إلى 40 ثانية حتى أول رمز عند تشغيل البحث.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**من يريدون تطبيق دردشة مجانياً وقابلاً للتدقيق يعمل دون اتصال على الهاتف.** ترخيص MIT والمستودع العام يجعلانه قابلاً للفحص بطريقة لا تتيحها التطبيقات المغلقة.',
          '**من يريدون طرح أسئلة على ملفات PDF وملاحظاتهم الخاصة بسرية.** الاسترجاع على الجهاز مع الاستشهادات ميزة رئيسية.',
          '**من يقررون أي نموذج يستطيع هاتفهم تشغيله.** صُمّم اختبار السرعة المدمج وعلامات الملاءمة داخل التطبيق لهذا الغرض.',
          '**المطوّرون المهتمون بـ React Native ExecuTorch.** التطبيق مثال عملي بناه القائمون على صيانة المكتبة.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الأداء العملي.** لم تشغّل PromptQuorum التطبيق، لذا لم تُقيَّم السرعة واستهلاك البطارية وجودة الإجابات.',
          '**إفصاح مشاركة البيانات في Play.** يذكر مشاركة نشاط التطبيق للتحليل إلى جانب وصف يقول إنه لا قياس عن بعد، ولا توفّق المصادر بينهما.',
          '**شروط أصوات القراءة.** لم تُفحص رخصة نماذج أصوات Reverb ولا حجم تنزيلها.',
          '**لغة الواجهة.** يذكر App Store الإنجليزية فقط؛ وجودة الإجابات بالعربية تتوقف على النموذج المحمّل.',
          '**لا يناسب من يحتاج نماذج ضخمة.** يتوقف الكتالوج عند نماذج بحجم 4 جيجابايت تقريبًا، والأعمال الأثقل مكانها الحاسوب.',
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
            'المنصات': 'iOS، أندرويد',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'عميل دردشة مفتوح المصدر على الجهاز بمكتبة نماذج خاصة به',
          },
          {
            'التطبيق': '[Google AI Edge Gallery](/ar/power-local-llm/google-ai-edge-gallery-review)',
            'المنصات': 'iOS، أندرويد',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الرئيسي': 'تطبيق مفتوح المصدر على الجهاز من فريق AI Edge في Google',
          },
          {
            'التطبيق': '[MLC Chat](/ar/power-local-llm/mlc-chat-review)',
            'المنصات': 'iOS، أندرويد',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الرئيسي': 'دردشة مفتوحة المصدر على الجهاز مبنية على محرك MLC LLM',
          },
          {
            'التطبيق': '[Maid](/ar/power-local-llm/maid-review)',
            'المنصات': 'أندرويد، iOS',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'تطبيق دردشة مفتوح المصدر لنماذج GGUF المحلية أو المزوّدين البعيدين',
          },
        ],
        note: 'تفاصيل المنافسين تتغير كثيراً؛ تأكد من السعر والترخيص والمنصات الحالية لكل تطبيق من صفحته الخاصة.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Private Mind مجاني؟',
            a: 'نعم. تصفه صفحات المتجرين وملف README بأنه مجاني دون حساب أو اشتراك، والشيفرة برخصة MIT. تحقّق من المتجرين من أي تغيير بعد 14 ديسمبر 2026.',
          },
          {
            q: 'هل يستطيع Private Mind قراءة الإجابات صوتيًا؟',
            a: 'نعم، منذ الإصدار 1.4.2 وعلى الهاتف نفسه، بالألمانية والإنجليزية والإسبانية والفرنسية والإيطالية والبولندية والبرتغالية. لا توجد أصوات مدرجة بالعربية.',
          },
          {
            q: 'هل يعمل دون اتصال؟',
            a: 'تعمل الدردشة الأساسية والأسئلة والأجوبة على المستندات والإملاء على الجهاز بعد تنزيل نموذج. أما تنزيل النموذج الأول ومفتاح Web الاختياري فيحتاجان إلى اتصال بالإنترنت.',
          },
          {
            q: 'ما النماذج التي يشغّلها؟',
            a: 'يعرض كتالوج المستودع 15 مدخلًا من سبع عائلات بين نحو 0.4 و4 جيجابايت. ويمكن استيراد نماذجك، لكن الصيغ المقبولة غير مذكورة.',
          },
          {
            q: 'ما إصدار iPhone أو Android المطلوب؟',
            a: 'iOS أو iPadOS 17.0 أو أحدث، أو هاتف Android 13 أو أحدث بمعمارية 64 بت للحصول على التحديثات الحالية. تبقى هواتف Android 12 وما قبله على الإصدار 1.4.0.',
          },
          {
            q: 'ماذا يفعل مفتاح Web؟',
            a: 'يجلب معلومات حديثة من الويب إلى المحادثة ويعرض الصفحات المستخدمة. وهو يتصل بالإنترنت خلافًا للوظائف الأساسية، ويذكر المشروع أن الصفحات التي تحمّل محتواها بـJavaScript قد تعود فارغة.',
          },
          {
            q: 'هل يعمل على Mac أم على الهواتف فقط؟',
            a: 'يذكر App Store أجهزة iPhone وiPad وMac بمعالج Apple M1 أو أحدث. ولا تُظهر المصادر إصدار سطح مكتب أصليًا منفصلًا.',
          },
          {
            q: 'كم أحتاج من الذاكرة؟',
            a: 'بحسب موقع المشروع تعمل نماذج 0.5B إلى 1B على معظم الهواتف الحديثة، ويحتاج نموذج 3B إلى 6 جيجابايت أو أكثر، و8 جيجابايت تغطي كل شيء بما في ذلك Gemma 4 ونماذج الصور. وتوصي صفحة Play بـ4 جيجابايت أو أكثر للنماذج الأكبر.',
          },
          {
            q: 'هل هو نفسه PrivateMind على privatemind.com؟',
            a: 'لا. Private Mind تطبيق الهاتف من Software Mansion S.A. في كراكوف، أما PrivateMind على privatemind.com فخدمة سحابية منفصلة للذكاء الاصطناعي الخاص موجهة للشركات المالية.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Private Mind خيار مفتوح المصدر بين تطبيقات المحادثة المحمولة التي تعمل دون اتصال: مجاني برخصة MIT، على iPhone وiPad وAndroid وأجهزة Mac بمعالجات Apple، من شركة تتولى صيانة المكتبة التي يقوم عليها، ويُحدَّث كثيرًا. أسئلة المستندات مع المصادر وإملاء Whisper ونماذج الصور واختبارات الأداء والقراءة الصوتية تتجاوز المحادثة البسيطة، والمستودع العام يتيح مبدئيًا التحقق من أقواله عن الخصوصية. في المقابل يتوقف الكتالوج عند نحو 4 جيجابايت للنموذج، ومفتاح Web الاختياري يتصل بالإنترنت، وتتطلب تحديثات Android الحالية الإصدار 13، ويبقى إفصاح المشاركة في Play دون تفسير. يناسب من يريد تطبيق هاتف مجانيًا قابلًا للتدقيق يعمل أساسًا دون اتصال؛ ومن يفضّل خيارًا آخر مفتوح المصدر يمكنه مقارنة [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) أو [Google AI Edge Gallery](/ar/power-local-llm/google-ai-edge-gallery-review).',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Private Mind على App Store](https://apps.apple.com/ae/app/id6746713439): السعر والإصدار والمتطلبات وملصق الخصوصية والوصف، فُحص في 14 ديسمبر 2026.',
          '[Private Mind على Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=ar): الوصف والمطوّر والتنزيلات وأمان البيانات وتاريخ التحديث، فُحص في 14 ديسمبر 2026.',
          '[private-mind على GitHub](https://github.com/software-mansion-labs/private-mind): ملف README ورخصة MIT والإصدارات وكتالوج النماذج واختبارات الأداء وشيفرة البحث والمشكلات المعروفة.',
          '[موقع Private Mind](https://privatemind.swmansion.com/): الميزات وأحدث الإصدارات وإرشادات الذاكرة.',
          '[سياسة خصوصية Private Mind](https://software-mansion-labs.github.io/private-mind): بتاريخ 1 يوليو 2025.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — عميل دردشة مجاني ومفتوح المصدر على الجهاز لـ iOS وأندرويد.',
          '[مراجعة Google AI Edge Gallery](/ar/power-local-llm/google-ai-edge-gallery-review) — تطبيق Google مفتوح المصدر للذكاء الاصطناعي على الجهاز.',
          '[مراجعة MLC Chat](/ar/power-local-llm/mlc-chat-review) — تطبيق دردشة مفتوح المصدر على الجهاز مبني على MLC LLM.',
          '[مراجعة Maid](/ar/power-local-llm/maid-review) — تطبيق مفتوح المصدر لنماذج GGUF المحلية أو المزوّدين البعيدين.',
          '[أفضل تطبيقات LLM المحلية لأندرويد في 2026](/ar/power-local-llm/best-local-llm-apps-android-2026) — نظرة أوسع على تطبيقات أندرويد.',
          '[أفضل تطبيقات LLM المحلية لـ iPhone في 2026](/ar/power-local-llm/best-local-llm-apps-iphone-2026) — نظرة أوسع على تطبيقات iPhone.',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-03',
    dateModified: '2026-12-14',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/private-mind-review-hero-zh.webp',
    title: 'Private Mind 评测:适用于 iPhone 和 Android 的开源离线 AI 聊天应用',
    seoTitle: 'Private Mind 评测:开源离线 AI 聊天应用',
    intro: 'Private Mind 是波兰软件公司 [Software Mansion](https://swmansion.com) 推出的免费开源聊天应用,借助 React Native ExecuTorch 在 iPhone、iPad 或 Android 手机上运行开放权重语言模型。除聊天外,它还提供带引文的文档问答、Whisper 听写、视觉模型、内置基准测试、回答朗读,以及会联网的可选“Web”开关。源代码以 MIT 许可证发布在 [GitHub](https://github.com/software-mansion-labs/private-mind)。最新版本为 2026 年 12 月 8 日发布的 1.4.3,代码仓库最后一次更新是 2026 年 12 月 14 日。本评测基于 2026 年 12 月 14 日查阅的应用商店页面、项目网站和公开仓库;PromptQuorum 未进行实机测试。',
    metaDescription: 'Private Mind AI 评测:适用于 iPhone 和 Android 的免费本地 AI 聊天应用,MIT 许可证,支持文档问答、朗读和可选联网搜索,并说明局限。',
    twitterDescription: 'Private Mind 评测:Software Mansion 面向 iPhone 和 Android 的免费开源(MIT)本地 AI 聊天应用:文档问答、视觉模型、朗读,以及会联网的可选网页搜索。',
    audience: '希望使用免费开源聊天应用在设备上运行语言模型的 iPhone、iPad 和 Android 用户,并且需要准确了解哪些功能保持离线、应用提供哪些模型,以及哪些内容来源并未确认。',
    readTime: '阅读约9分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Private Mind 评测',
    targetKeywords: [
      'private mind 应用评测',
      'private mind 本地 ai',
      'software mansion private mind',
      '离线 ai 聊天应用 iphone android',
      'react native executorch 应用',
      '开源本地大模型手机应用',
      'private mind 与 pocketpal ai 对比',
    ],
    current_models_mentioned: ['LFM 3', 'Qwen 3', 'LLaMA 3.2', 'Qwen 2.5', 'LFM 2.5', 'Gemma 4', 'Bielik'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Android', 'Apple M1'],
    leadAnswerBlock: '**Private Mind(1.4.3 版,2026 年 12 月 8 日发布)是 Software Mansion 推出的 MIT 许可免费聊天应用,无需账号即可在 iPhone、iPad 和 Android 上运行开放权重模型,并带引文回答关于你自己 PDF 和文本文件的问题。** 模型从 Hugging Face 下载一次后,即可通过 React Native ExecuTorch 离线运行。可选的 Web 开关会抓取网页,因此应用默认离线,但使用该功能时并非离线。',
    quickAnswerTop: {
      zh: {
        question: 'Private Mind 真的能完全离线运行并且免费吗?',
        answer: '根据商店页面和仓库,核心功能是的:模型下载后,聊天、文档问答和听写都在手机上运行,应用免费且无需账号。例外是会联网的可选 Web 开关;下载模型和语音也需要网络。',
        bullets: [
          '在 [Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=zh-CN) 和 [App Store](https://apps.apple.com/us/app/id6746713439) 免费;源代码以 MIT 许可证发布在 [GitHub](https://github.com/software-mansion-labs/private-mind)。',
          '模型(仓库目录中约 0.4 至 4 GB)从 Hugging Face 下载后在手机上运行。',
          '1.4.2 版起新增:在设备上用七种语言朗读回答。',
          `2026 年 12 月 14 日查阅:版本 1.4.3,GitHub 星标 ${st.zh('private-mind')}。`,
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速解答',
        anchor: 'quick-answer',
      },
      {
        label: 'Private Mind 是什么?',
        anchor: 'what-is-private-mind',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '如何开始使用',
        anchor: 'getting-started',
      },
      {
        label: '它提供哪些模型?',
        anchor: 'models-supported',
      },
      {
        label: '来源已确认的功能',
        anchor: 'key-features',
      },
      {
        label: '隐私与网页搜索',
        anchor: 'privacy',
      },
      {
        label: '权衡:优点与局限',
        anchor: 'tradeoffs',
      },
      {
        label: '适合谁使用',
        anchor: 'who-should-use',
      },
      {
        label: '我们无法验证的内容',
        anchor: 'who-should-not-use',
      },
      {
        label: '竞品与替代方案',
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
        label: '相关阅读',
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
            text: 'Private Mind 是 Software Mansion 推出的一款免费、MIT 许可的 iPhone、iPad 和 Android 应用,可在设备上运行开放权重语言模型、回答关于你自己文档的问题,并提供 1.3.0 版本新增的可选网页搜索。',
          },
          {
            type: 'plain-terms',
            text: '你安装应用、下载一次模型,之后无需账号或网络连接即可与之聊天;你也可以把 PDF 和文本文件交给它提问,只有可选的 Web 开关会向互联网发送请求。',
          },
        ],
        items: [
          '开发者:[Software Mansion](https://swmansion.com)(在 Google Play 上为 Software Mansion S.A.),该公司自称是自 2012 年起的软件开发公司,也是 React Native 的核心贡献者;该应用位于其 [software-mansion-labs](https://github.com/software-mansion-labs) GitHub 组织下。',
          '价格与许可证:免费且无需账号;源代码采用 MIT 许可证,并附带针对 BSD-3-Clause 许可的 ExecuTorch 组件的声明。',
          '模型:仓库目录共 15 个条目,涵盖 LFM 3、Qwen 3、LLaMA 3.2、Qwen 2.5、LFM 2.5、Gemma 4 和一个波兰语模型,其中 4 个可以读图。',
          '平台:iPhone 和 iPad(iOS、iPadOS 17.0 或更高),通过 App Store 支持 Apple M1 或更新芯片的 Mac,以及通过 Google Play 支持 64 位 Android 13 或更高版本(自 1.4.1 版起)。',
          '活跃度:2026 年 10 月 12 日至 12 月 8 日共发布 10 个版本,项目仍在积极开发。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测基于 2026 年 12 月 14 日查阅的 App Store 与 Google Play 页面、项目网站和公开 GitHub 仓库。PromptQuorum 未测试该应用,也未做基准测试。',
          },
        ],
      },
      overview: {
        id: 'what-is-private-mind',
        title: 'Private Mind 是什么?',
        content: [
          '**Private Mind 是一款在本地运行开放权重语言模型、而非调用云服务的手机聊天应用。** 根据其 [README](https://github.com/software-mansion-labs/private-mind),所有对话都在设备上进行,无需注册或订阅,模型也不随应用打包:它们在首次使用时从 Hugging Face 下载,因此首次运行需要网络连接。',
          '在底层,它使用 React Native ExecuTorch,这是同一家公司推出的另一个独立开源库,用于为 React Native 应用封装 ExecuTorch 推理运行时。应用、库和运行时是三个不同的项目:Private Mind 是本文评测的成品应用,React Native ExecuTorch 是它所基于的库,而 ExecuTorch 是在 PyTorch 生态系统中维护的运行时。',
          '关于名称:[privatemind.com](https://www.privatemind.com/) 的 PrivateMind 是另一款产品,是与 Options Technology 共同运营、面向金融服务业的私有 AI 云;资料中未说明它与本应用有任何关系。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**Private Mind 通过两大手机应用商店和源代码发布;下面三条链接都是项目 README 中列出的。**'],
        columns: ['平台', '获取途径'],
        rows: [
          {
            '平台': 'iPhone / iPad',
            '获取途径': '[App Store](https://apps.apple.com/us/app/id6746713439)(iOS 和 iPadOS 17.0 或更高版本)',
          },
          {
            '平台': 'Mac(Apple M1+)',
            '获取途径': '同一 App Store 页面(显示为 Mac 可用)',
          },
          {
            '平台': 'Android',
            '获取途径': '[Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=zh-CN)(64 位,Android 13 或更高;更旧的手机停留在 1.4.0 版)',
          },
          {
            '平台': '源代码',
            '获取途径': '[GitHub](https://github.com/software-mansion-labs/private-mind)(MIT)',
          },
          {
            '平台': '官网',
            '获取途径': '[privatemind.swmansion.com](https://privatemind.swmansion.com/)',
          },
          {
            '平台': '隐私政策',
            '获取途径': '[应用隐私政策](https://software-mansion-labs.github.io/private-mind)',
          },
        ],
        note: '当前版本:1.4.3,2026 年 12 月 8 日发布于项目的[版本页面](https://github.com/software-mansion-labs/private-mind/releases)。项目说明,采用 ARMv8.0 处理器的设备无法运行其模型。',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '如何开始使用',
        content: ['**设置顺序遵循 README 和应用商店页面中的描述;PromptQuorum 没有执行过这些步骤。**'],
        numberedItems: [
          {
            title: '安装应用',
            whyItMatters: '从 App Store 或 Google Play 下载 Private Mind;根据商店页面,无需账号或注册。',
          },
          {
            title: '在 Wi-Fi 下下载模型',
            whyItMatters: '模型在首次使用时从 Hugging Face 下载,Play 页面称每个约 1 至 3 GB,建议使用 Wi-Fi。README 称应用内列表会标出适合你设备的模型。',
          },
          {
            title: '运行内置基准测试',
            whyItMatters: 'Play 页面建议,如果你不确定手机能运行哪个模型,可以先运行基准测试;它会在你自己的硬件上测量速度和内存。',
          },
          {
            title: '聊天,或附加文档',
            whyItMatters: '开始聊天,或附加 PDF、TXT、Markdown、HTML 或 CSV 文件并就其提问;回答会链接回所引用的段落。',
          },
          {
            title: '可选:开启 Web',
            whyItMatters: 'Web 开关可把最新信息带入聊天。如需完全离线,请保持关闭。',
          },
        ],
      },
      modelsSupported: {
        id: 'models-supported',
        title: '它提供哪些模型?',
        itemHeadings: true,
        columns: ['模型系列', '条目与大小', '说明'],
        rows: [
          {
            '模型系列': 'LFM 3',
            '条目与大小': '1.7B 文本(约 1.3 GB)和 2B 视觉(约 2 GB)',
            '说明': '文本模型先推理再回答;1.3.5 版加入',
          },
          {
            '模型系列': 'Qwen 3',
            '条目与大小': '0.6B 和 1.7B(约 0.5 至 1.3 GB)',
            '说明': '目录中标注支持推理',
          },
          {
            '模型系列': 'LLaMA 3.2',
            '条目与大小': '1B 和 3B SpinQuant(约 1.1 至 2.4 GB)',
            '说明': '标注为擅长编程',
          },
          {
            '模型系列': 'Qwen 2.5',
            '条目与大小': '0.5B、1.5B 和 3B(约 0.4 至 2.1 GB)',
            '说明': '从小型到高性能',
          },
          {
            '模型系列': 'LFM 2.5',
            '条目与大小': '1.2B 文本,另有 1.6B 和 450M 视觉模型',
            '说明': '两个 VL 条目可接收图片',
          },
          {
            '模型系列': 'Gemma 4',
            '条目与大小': '2B 文本和 2B 视觉,大小因平台而异',
            '说明': '文本约 2.6 至 3 GB,视觉约 2.8 至 4 GB',
          },
          {
            '模型系列': 'Bielik v3.0',
            '条目与大小': '约 0.9 GB',
            '说明': '波兰语模型',
          },
        ],
        note: '条目和大小来自仓库中供当前版本使用的模型目录文件(2026 年 12 月 14 日查阅)。README 称每个模型有各自的许可证,与应用的 MIT 许可证无关。也可以导入自己的模型。',
      },
      features: {
        id: 'key-features',
        title: '来源已确认的功能',
        content: ['**下面每一项都来自项目的 README、仓库内的发布说明或应用商店页面;均未经独立测试。**'],
        items: [
          '**文档问答。** 附加 PDF、TXT、Markdown、HTML 或 CSV 文件;检索和向量嵌入在设备上运行,回答会链接到来源段落(Play 页面提到的是 PDF 和 TXT)。',
          '**图像与语音。** 向支持视觉的模型发送照片,或使用 Whisper 语音转文字在设备上进行听写。',
          '**内置基准测试。** 在选定某个模型之前,先在你自己的硬件上比较各模型的速度和内存。',
          '**对话工具。** 从任意消息处分叉出新聊天、将系统提示词保存为可复用的预设、搜索聊天记录并导出对话。',
          '**模型库(Model Hub)。** 按系列分组的精选开放模型,并可导入你自己的模型。',
          '**Web 开关(1.3.0 版本)。** 将最新信息带入聊天,显示回答所用的网页,并且据发布说明,会在设备上获取并读取这些网页。',
          '**朗读(1.4.2)。** 扬声器按钮使用 Reverb TTS 在手机上朗读回答,支持德语、英语、西班牙语、法语、意大利语、波兰语和葡萄牙语;还可以用几秒钟你拥有使用权的音频创建自定义声音。列表中没有中文语音。',
          '**上下文大小(1.4.1)。** 可选低、中、高或自动,决定一段聊天保留多少内容;只有 8 GB 及以上内存的手机,自动档才从 4,096 个 token 起步。',
        ],
        note: 'README、官网与两家商店的功能列表略有差异(查阅到的 Play 文字未提网页搜索和朗读);以应用当前版本为准。',
      },
      privacy: {
        id: 'privacy',
        title: '隐私与网页搜索',
        content: [
          '**核心使用在设备上完成:README 称对话、文档及其嵌入向量都留在手机上,不收集任何内容;App Store 描述称没有遥测,也没有开发者的服务器。** App Store 隐私标签为“未收集数据”,日期为 2025 年 7 月 1 日的应用隐私政策称不收集个人信息,也未集成第三方分析工具。',
          'Google Play 的数据安全部分标明“未收集任何数据”且传输加密,但同时称应用活动(应用互动和其他操作)可能为分析目的与第三方共享。资料未解释这与“没有遥测”的说法如何一致。开启 Web 后,仓库代码把搜索词发送给 DuckDuckGo、Brave 或 Mojeek,手机自行加载网页,网站图标来自 DuckDuckGo 的图标服务,因此这些服务和网站会看到来自你设备的请求。该隐私政策早于 2026 年 9 月加入的网页搜索。',
        ],
        callouts: [
          {
            type: 'note',
            text: '源代码是公开的,因此任何构建该应用的人都可以核查这些说法,但 PromptQuorum 没有审计代码或网络流量。处理机密数据的人应分别在 Web 关闭和开启的情况下核实其行为。',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '权衡:优点与局限',
        columns: ['优点', '实际使用中的含义', '局限 / 注意事项'],
        rows: [
          {
            '优点': '免费且开源',
            '实际使用中的含义': '无需账号、无需订阅,MIT 许可的代码可供阅读和构建。',
            '局限 / 注意事项': '发布在公司的 labs GitHub 组织下;来源并未说明任何支持承诺。',
          },
          {
            '优点': '文档在设备上处理',
            '实际使用中的含义': '就你自己的文件提问,并附可点击的来源段落。',
            '局限 / 注意事项': '质量取决于你加载的小型模型。',
          },
          {
            '优点': '内置基准测试',
            '实际使用中的含义': '在选定模型之前,可以查看手机上的速度和内存。',
            '局限 / 注意事项': '结果只代表单台设备;项目在 [BENCHMARKS.md](https://github.com/software-mansion-labs/private-mind/blob/main/docs/BENCHMARKS.md) 中公布的数字为开发方自述。',
          },
          {
            '优点': '覆盖两大手机平台',
            '实际使用中的含义': '同一款应用可用于 iPhone、iPad、Android 和搭载 Apple 芯片的 Mac。',
            '局限 / 注意事项': '模型仅限于其目录和导入功能所支持的范围。',
          },
          {
            '优点': '可选的网页搜索',
            '实际使用中的含义': '回答可以使用最新网页,并显示所用网页。',
            '局限 / 注意事项': '会联网;项目的已知问题文档称,依赖 JavaScript 的页面可能返回空结果,开启网页搜索时首个 token 需 30 至 40 秒。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁使用',
        items: [
          '**希望在手机上使用免费、可审计的离线聊天应用的人。** MIT 许可证和公开的代码仓库使它具备闭源应用所不具备的可核查性。',
          '**希望私密地就自己的 PDF 和笔记提问的人。** 带引用的设备端检索是其主打功能。',
          '**想弄清手机能运行哪个模型的用户。** 内置基准测试和应用内的适配标记正是为此设计的。',
          '**对 React Native ExecuTorch 感兴趣的开发者。** 该应用是由该库的维护者构建的可运行示例。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法验证的内容',
        items: [
          '**实际性能。** PromptQuorum 未运行该应用,因此未评估速度、耗电和回答质量。',
          '**Play 的数据共享申报。** 在声称没有遥测的同时申报了为分析目的共享应用活动,资料未能说明两者关系。',
          '**朗读语音的条款。** 未核实 Reverb 语音模型的许可证和下载大小。',
          '**界面语言。** App Store 只列出英语;中文回答质量取决于所加载的模型。',
          '**不适合需要超大模型的用户。** 目录中最大的模型约 4 GB,更重的任务应交给电脑。',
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
            '主要区别': '开源设备端聊天客户端,自带模型库',
          },
          {
            '应用': '[Google AI Edge Gallery](/zh/power-local-llm/google-ai-edge-gallery-review)',
            '平台': 'iOS、Android',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': '来自 Google AI Edge 团队的开源设备端应用',
          },
          {
            '应用': '[MLC Chat](/zh/power-local-llm/mlc-chat-review)',
            '平台': 'iOS、Android',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': '基于 MLC LLM 引擎构建的开源设备端聊天',
          },
          {
            '应用': '[Maid](/zh/power-local-llm/maid-review)',
            '平台': 'Android、iOS',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '面向本地 GGUF 模型或远程服务商的开源聊天应用',
          },
        ],
        note: '竞品信息经常变化;请在各应用自己的页面上确认其当前价格、许可证和平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Private Mind 免费吗?',
            a: '是的。商店页面和 README 称其免费、无需账号或订阅,源代码采用 MIT 许可证。2026 年 12 月 14 日之后的变化请在商店中确认。',
          },
          {
            q: 'Private Mind 能朗读回答吗?',
            a: '能,自 1.4.2 版起在手机上朗读,支持德语、英语、西班牙语、法语、意大利语、波兰语和葡萄牙语。列表中没有中文语音。',
          },
          {
            q: '它能离线使用吗?',
            a: '模型下载完成后,核心聊天、文档问答和语音听写均在设备上运行。首次下载模型和可选的 Web 开关需要互联网连接。',
          },
          {
            q: '它能运行哪些模型?',
            a: '仓库目录列出七个系列共 15 个条目,约 0.4 至 4 GB。可以导入自己的模型,但未说明支持的格式。',
          },
          {
            q: '需要什么版本的 iPhone 或 Android?',
            a: 'iOS 或 iPadOS 17.0 或更高;要获得最新更新,需要 64 位、Android 13 或更高版本的手机。Android 12 及更早的手机停留在 1.4.0 版。',
          },
          {
            q: 'Web 开关有什么作用?',
            a: '它把网页上的最新信息带入聊天并显示所用页面。与核心功能不同,它会联网;项目称依赖 JavaScript 加载的页面可能返回空内容。',
          },
          {
            q: '能在 Mac 上运行吗?',
            a: 'App Store 列出了 iPhone、iPad 以及 Apple M1 或更新芯片的 Mac。资料中没有单独的原生桌面版。',
          },
          {
            q: '需要多少内存?',
            a: '官网称 0.5B 至 1B 模型可在大多数近年手机上运行,3B 模型需要 6 GB 以上,8 GB 可覆盖包括 Gemma 4 和视觉模型在内的全部模型。Play 页面建议较大模型使用 4 GB 以上。',
          },
          {
            q: '它和 privatemind.com 的 PrivateMind 是同一个产品吗?',
            a: '不是。Private Mind 是克拉科夫 Software Mansion S.A. 的手机应用;privatemind.com 的 PrivateMind 是面向金融企业的另一项私有 AI 云服务。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Private Mind 是离线手机聊天应用中的一个开源选择:免费、MIT 许可,支持 iPhone、iPad、Android 和 Apple 芯片 Mac,由维护其底层库的公司开发,且更新频繁。带引文的文档问答、Whisper 听写、视觉模型、基准测试和朗读超出了单纯聊天,公开仓库使其隐私说法原则上可以核查。不足之处:模型目录最大约 4 GB,可选 Web 开关会联网,Android 最新更新需要 Android 13,Play 的数据共享申报也未得到解释。它适合想要免费、可审查、以离线为主的手机应用的用户;如偏好其他开源方案,可比较 [PocketPal AI](/zh/power-local-llm/pocketpal-ai-review) 或 [Google AI Edge Gallery](/zh/power-local-llm/google-ai-edge-gallery-review)。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[App Store 上的 Private Mind](https://apps.apple.com/us/app/id6746713439):价格、版本、系统要求、隐私标签和描述,查阅于 2026 年 12 月 14 日。',
          '[Google Play 上的 Private Mind](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=zh-CN):描述、开发者、下载量、数据安全和更新日期,查阅于 2026 年 12 月 14 日。',
          '[GitHub 上的 private-mind](https://github.com/software-mansion-labs/private-mind):README、MIT 许可证、版本、模型目录、基准测试、搜索代码和已知问题。',
          '[Private Mind 官网](https://privatemind.swmansion.com/):功能、最新版本和内存建议。',
          '[Private Mind 隐私政策](https://software-mansion-labs.github.io/private-mind):日期为 2025 年 7 月 1 日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[PocketPal AI 评测](/zh/power-local-llm/pocketpal-ai-review) — 面向 iOS 和 Android 的免费开源设备端聊天客户端。',
          '[Google AI Edge Gallery 评测](/zh/power-local-llm/google-ai-edge-gallery-review) — Google 的开源设备端 AI 应用。',
          '[MLC Chat 评测](/zh/power-local-llm/mlc-chat-review) — 基于 MLC LLM 构建的开源设备端聊天应用。',
          '[Maid 评测](/zh/power-local-llm/maid-review) — 面向本地 GGUF 模型或远程服务商的开源应用。',
          '[2026 年 Android 最佳本地 LLM 应用](/zh/power-local-llm/best-local-llm-apps-android-2026) — 更全面的 Android 应用汇总。',
          '[2026 年 iPhone 最佳本地 LLM 应用](/zh/power-local-llm/best-local-llm-apps-iphone-2026) — 更全面的 iPhone 应用汇总。',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-03',
    dateModified: '2026-12-14',
    next_refresh_due: '2027-06-14',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/private-mind-review-hero-ko.webp',
    title: 'Private Mind 리뷰: iPhone·Android용 오픈 소스 오프라인 AI 채팅 앱',
    seoTitle: 'Private Mind 리뷰: 오픈 소스 오프라인 AI 채팅 앱',
    intro: 'Private Mind는 폴란드 소프트웨어 기업 [Software Mansion](https://swmansion.com)이 만든 무료 오픈소스 채팅 앱으로, React Native ExecuTorch를 통해 iPhone, iPad, Android 휴대전화에서 오픈 웨이트 언어 모델을 실행합니다. 채팅 외에도 출처를 표시하는 문서 질의응답, Whisper 받아쓰기, 이미지 인식 모델, 내장 벤치마크, 답변 읽어주기, 인터넷에 연결되는 선택형 Web 토글을 제공합니다. 소스 코드는 MIT 라이선스로 [GitHub](https://github.com/software-mansion-labs/private-mind)에 공개되어 있습니다. 최신 버전은 2026년 12월 8일에 출시된 1.4.3이며, 저장소는 2026년 12월 14일에 마지막으로 업데이트되었습니다. 이 리뷰는 2026년 12월 14일에 확인한 스토어 정보, 프로젝트 웹사이트, 공개 저장소를 바탕으로 하며, PromptQuorum은 앱을 직접 테스트하지 않았습니다.',
    metaDescription: 'Private Mind AI 리뷰: iPhone과 Android용 무료 MIT 라이선스 로컬 AI 채팅 앱. 문서 질의응답, 읽어주기, 선택형 웹 검색과 한계를 정리합니다.',
    twitterDescription: 'Private Mind 리뷰: Software Mansion의 iPhone·Android용 무료 오픈소스(MIT) 로컬 AI 채팅 앱. 문서 질의응답, 이미지 모델, 읽어주기, 인터넷에 연결되는 선택형 웹 검색.',
    audience: '기기에서 언어 모델을 실행하는 무료 오픈 소스 채팅 앱을 찾는 iPhone, iPad, Android 이용자로, 무엇이 오프라인에 머무는지, 어떤 모델을 제공하는지, 출처가 무엇을 확인해 주지 않는지 정확히 알아야 하는 분들.',
    readTime: '9분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Private Mind 리뷰',
    targetKeywords: [
      'private mind 앱 리뷰',
      'private mind 로컬 ai',
      'software mansion private mind',
      '오프라인 ai 채팅 앱 아이폰 안드로이드',
      'react native executorch 앱',
      '모바일 오픈소스 로컬 llm 앱',
      'private mind pocketpal ai 비교',
    ],
    current_models_mentioned: ['LFM 3', 'Qwen 3', 'LLaMA 3.2', 'Qwen 2.5', 'LFM 2.5', 'Gemma 4', 'Bielik'],
    current_hardware_mentioned: ['iPhone', 'iPad', 'Android', 'Apple M1'],
    leadAnswerBlock: '**Private Mind(버전 1.4.3, 2026년 12월 8일 출시)는 Software Mansion의 MIT 라이선스 무료 채팅 앱으로, 계정 없이 iPhone, iPad, Android에서 오픈 웨이트 모델을 실행하고 내 PDF와 텍스트 파일에 대한 질문에 출처와 함께 답합니다.** 모델은 Hugging Face에서 한 번 내려받으면 React Native ExecuTorch로 오프라인에서 실행됩니다. 선택형 Web 토글은 웹페이지를 가져오므로, 앱은 기본적으로 오프라인이지만 이 기능을 쓰는 동안에는 오프라인이 아닙니다.',
    quickAnswerTop: {
      ko: {
        question: 'Private Mind는 정말 완전히 오프라인으로 실행되며 무료입니까?',
        answer: '스토어 정보와 저장소에 따르면 핵심 기능은 그렇습니다. 모델을 내려받으면 채팅, 문서 질의응답, 받아쓰기가 휴대전화에서 실행되고, 앱은 계정 없이 무료입니다. 예외는 인터넷에 연결되는 선택형 Web 토글이며, 모델과 음성 다운로드에도 연결이 필요합니다.',
        bullets: [
          '[Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=ko)와 [App Store](https://apps.apple.com/kr/app/id6746713439)에서 무료이며, 소스 코드는 [GitHub](https://github.com/software-mansion-labs/private-mind)에 MIT 라이선스로 공개되어 있습니다.',
          '모델(저장소 카탈로그 기준 약 0.4~4 GB)은 Hugging Face에서 내려받아 휴대전화에서 실행합니다.',
          '버전 1.4.2부터: 기기에서 7개 언어로 답변을 읽어줍니다.',
          `2026년 12월 14일 확인: 버전 1.4.3, GitHub 스타 ${st.ko('private-mind')}개.`,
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
        label: 'Private Mind란 무엇인가?',
        anchor: 'what-is-private-mind',
      },
      {
        label: '어디서 받나요?',
        anchor: 'get-it',
      },
      {
        label: '시작하는 방법',
        anchor: 'getting-started',
      },
      {
        label: '어떤 모델을 제공하나요?',
        anchor: 'models-supported',
      },
      {
        label: '출처로 확인되는 기능',
        anchor: 'key-features',
      },
      {
        label: '개인정보와 웹 검색',
        anchor: 'privacy',
      },
      {
        label: '장단점: 이점과 한계',
        anchor: 'tradeoffs',
      },
      {
        label: '이런 분께 적합합니다',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 사항',
        anchor: 'who-should-not-use',
      },
      {
        label: '경쟁 앱과 대안',
        anchor: 'vs-alternatives',
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq',
      },
      {
        label: '결론',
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
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Private Mind는 Software Mansion이 만든 무료 MIT 라이선스 iPhone, iPad, Android 앱으로, 오픈 웨이트 언어 모델을 기기에서 실행하고, 이용자의 문서에 대한 질문에 답하며, 버전 1.3.0에서 추가된 선택형 웹 검색을 제공합니다.',
          },
          {
            type: 'plain-terms',
            text: '앱을 설치하고 모델을 한 번 내려받으면 계정이나 인터넷 연결 없이 채팅할 수 있습니다. PDF와 텍스트 파일을 넘겨 질문할 수도 있으며, 인터넷으로 요청을 보내는 것은 선택형 Web 토글뿐입니다.',
          },
        ],
        items: [
          '개발자: [Software Mansion](https://swmansion.com)(Google Play 표기는 Software Mansion S.A.)은 2012년부터 활동한 소프트웨어 에이전시이자 React Native 핵심 기여자라고 스스로를 소개하며, 이 앱은 해당 회사의 [software-mansion-labs](https://github.com/software-mansion-labs) GitHub 조직에 있음.',
          '가격과 라이선스: 계정 없이 무료이며, 소스 코드는 MIT 라이선스이고 BSD-3-Clause 라이선스인 ExecuTorch 구성 요소에 대한 고지문이 함께 포함되어 있음.',
          '모델: 저장소 카탈로그에 15개 항목(LFM 3, Qwen 3, LLaMA 3.2, Qwen 2.5, LFM 2.5, Gemma 4, 폴란드어 모델)이 있으며 4개는 이미지를 읽습니다.',
          '플랫폼: iPhone·iPad(iOS·iPadOS 17.0 이상), App Store를 통한 Apple M1 이상 Mac, Google Play를 통한 64비트 Android 13 이상(버전 1.4.1부터).',
          '개발 활동: 2026년 10월 12일부터 12월 8일까지 10개 버전이 출시되어 활발히 개발 중입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 2026년 12월 14일에 확인한 App Store와 Google Play 정보, 프로젝트 웹사이트, 공개 GitHub 저장소를 바탕으로 합니다. PromptQuorum은 앱을 테스트하거나 벤치마크하지 않았습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-private-mind',
        title: 'Private Mind란 무엇인가?',
        content: [
          '**Private Mind는 클라우드 서비스를 호출하는 대신 오픈 웨이트 언어 모델을 로컬에서 실행하는 모바일 채팅 앱입니다.** [README](https://github.com/software-mansion-labs/private-mind)에 따르면 모든 대화는 기기에서 이루어지고, 가입이나 구독이 없으며, 모델은 앱에 포함되어 있지 않고 처음 사용할 때 Hugging Face에서 내려받으므로 첫 실행에는 네트워크 연결이 필요합니다.',
          '내부적으로는 같은 회사가 만든 별도의 오픈 소스 라이브러리인 React Native ExecuTorch를 사용하며, 이 라이브러리는 ExecuTorch 추론 런타임을 React Native 앱에서 쓸 수 있게 감싼 것입니다. 앱, 라이브러리, 런타임은 서로 다른 세 프로젝트입니다. Private Mind는 이 리뷰에서 다루는 완성된 앱이고, React Native ExecuTorch는 그 바탕이 되는 라이브러리이며, ExecuTorch는 PyTorch 생태계에서 관리되는 런타임입니다.',
          '이름 주의: [privatemind.com](https://www.privatemind.com/)의 PrivateMind는 Options Technology와 함께 운영되는 금융 서비스용 프라이빗 AI 클라우드로, 별개의 제품입니다. 자료에는 이 앱과의 관계가 나와 있지 않습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '어디서 받나요?',
        content: ['**Private Mind는 두 모바일 스토어와 소스 코드로 배포되며, 아래 세 링크는 프로젝트 README에 실려 있는 것입니다.**'],
        columns: ['플랫폼', '받는 곳'],
        rows: [
          {
            '플랫폼': 'iPhone / iPad',
            '받는 곳': '[App Store](https://apps.apple.com/kr/app/id6746713439) (iOS·iPadOS 17.0 이상)',
          },
          {
            '플랫폼': 'Mac (Apple M1+)',
            '받는 곳': '같은 App Store 게재 정보(Mac 지원으로 표시)',
          },
          {
            '플랫폼': 'Android',
            '받는 곳': '[Google Play](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=ko) (64비트, Android 13 이상. 이전 기기는 버전 1.4.0에 머무름)',
          },
          {
            '플랫폼': '소스 코드',
            '받는 곳': '[GitHub](https://github.com/software-mansion-labs/private-mind) (MIT)',
          },
          {
            '플랫폼': '웹사이트',
            '받는 곳': '[privatemind.swmansion.com](https://privatemind.swmansion.com/)',
          },
          {
            '플랫폼': '개인정보 처리방침',
            '받는 곳': '[앱 개인정보 처리방침](https://software-mansion-labs.github.io/private-mind)',
          },
        ],
        note: '현재 버전: 1.4.3. 2026년 12월 8일 프로젝트의 [릴리스 페이지](https://github.com/software-mansion-labs/private-mind/releases)에 게시되었습니다. 프로젝트에 따르면 ARMv8.0 프로세서 기기에서는 모델을 실행할 수 없습니다.',
      },
      gettingStarted: {
        id: 'getting-started',
        title: '시작하는 방법',
        content: ['**설정은 README와 스토어 게재 정보에 설명된 순서를 따르며, PromptQuorum은 이 단계를 직접 실행해 보지 않았습니다.**'],
        numberedItems: [
          {
            title: '앱 설치',
            whyItMatters: 'App Store 또는 Google Play에서 Private Mind를 내려받습니다. 게재 정보에 따르면 계정이나 가입은 필요하지 않습니다.',
          },
          {
            title: 'Wi-Fi에서 모델 내려받기',
            whyItMatters: '모델은 처음 사용할 때 Hugging Face에서 내려받으며 Play 정보에 따르면 각각 약 1~3 GB이므로 Wi-Fi를 사용하세요. README에 따르면 앱 목록에 기기에 맞는 모델이 표시됩니다.',
          },
          {
            title: '내장 벤치마크 실행',
            whyItMatters: 'Play 게재 정보는 휴대폰이 어떤 모델을 감당할 수 있을지 확신이 없을 때 벤치마크를 권합니다. 이 벤치마크는 내 하드웨어에서 속도와 메모리를 측정합니다.',
          },
          {
            title: '채팅하거나 문서 첨부',
            whyItMatters: '채팅을 시작하거나 PDF, TXT, Markdown, HTML, CSV 파일을 첨부해 질문하면, 답변이 사용한 구절로 연결되는 링크가 달립니다.',
          },
          {
            title: '필요하면 Web 켜기',
            whyItMatters: 'Web 토글은 최신 정보를 채팅에 가져옵니다. 완전히 오프라인으로 쓰려면 꺼 두세요.',
          },
        ],
      },
      modelsSupported: {
        id: 'models-supported',
        title: '어떤 모델을 제공하나요?',
        itemHeadings: true,
        columns: ['모델 계열', '항목과 크기', '비고'],
        rows: [
          {
            '모델 계열': 'LFM 3',
            '항목과 크기': '1.7B 텍스트(약 1.3 GB)와 2B 이미지(약 2 GB)',
            '비고': '텍스트 모델은 답하기 전에 추론; 1.3.5부터',
          },
          {
            '모델 계열': 'Qwen 3',
            '항목과 크기': '0.6B와 1.7B(약 0.5~1.3 GB)',
            '비고': '카탈로그에 추론 지원으로 표시',
          },
          {
            '모델 계열': 'LLaMA 3.2',
            '항목과 크기': '1B와 3B SpinQuant(약 1.1~2.4 GB)',
            '비고': '코딩에 강하다고 표시',
          },
          {
            '모델 계열': 'Qwen 2.5',
            '항목과 크기': '0.5B, 1.5B, 3B(약 0.4~2.1 GB)',
            '비고': '소형부터 고성능까지',
          },
          {
            '모델 계열': 'LFM 2.5',
            '항목과 크기': '1.2B 텍스트와 1.6B·450M 이미지 모델',
            '비고': 'VL 항목 2개는 이미지 입력 가능',
          },
          {
            '모델 계열': 'Gemma 4',
            '항목과 크기': '2B 텍스트와 2B 이미지, 플랫폼별 크기 다름',
            '비고': '텍스트 약 2.6~3 GB, 이미지 약 2.8~4 GB',
          },
          {
            '모델 계열': 'Bielik v3.0',
            '항목과 크기': '약 0.9 GB',
            '비고': '폴란드어 모델',
          },
        ],
        note: '항목과 크기는 현재 버전용 저장소 카탈로그 파일(2026년 12월 14일 확인) 기준입니다. README에 따르면 각 모델에는 앱의 MIT 라이선스와 별개의 라이선스가 있습니다. 직접 모델을 가져올 수도 있습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인되는 기능',
        content: [
          '**아래 항목은 모두 프로젝트 README, 저장소의 릴리스 노트 또는 스토어 게재 정보에서 가져온 것이며, 어느 것도 독립적으로 테스트되지 않았습니다.**',
        ],
        items: [
          '**문서 Q&A.** PDF, TXT, Markdown, HTML, CSV 파일을 첨부하면 검색과 임베딩이 기기에서 실행되고 답변이 출처 구절로 연결됩니다(Play 게재 정보에는 PDF와 TXT가 명시되어 있음).',
          '**이미지와 음성.** 비전 지원 모델에 사진을 보내거나, 기기에서 변환되는 Whisper 음성 인식으로 받아쓰기를 할 수 있습니다.',
          '**내장 벤치마크.** 모델을 정하기 전에 내 하드웨어에서 속도와 메모리를 비교해 볼 수 있습니다.',
          '**대화 도구.** 어느 메시지에서든 채팅을 분기하고, 시스템 프롬프트를 재사용 가능한 프리셋으로 저장하고, 채팅을 검색하고, 대화를 내보낼 수 있습니다.',
          '**Model Hub.** 계열별로 묶인 엄선된 오픈 모델과, 직접 가져온 모델 사용 기능.',
          '**Web 토글(버전 1.3.0).** 채팅에 최신 정보를 가져오고, 답변에 사용된 페이지를 보여 주며, 릴리스 노트에 따르면 그 페이지를 기기에서 가져와 읽습니다.',
          '**읽어주기(1.4.2).** 스피커 버튼을 누르면 Reverb TTS가 휴대전화에서 독일어, 영어, 스페인어, 프랑스어, 이탈리아어, 폴란드어, 포르투갈어로 답변을 읽습니다. 사용 권리가 있는 몇 초 분량의 음성으로 나만의 목소리도 만들 수 있습니다. 한국어 음성은 목록에 없습니다.',
          '**컨텍스트 크기(1.4.1).** 채팅이 기억하는 양을 낮음, 중간, 높음, 자동 중에서 고를 수 있습니다. 자동이 4,096 토큰으로 시작하는 것은 RAM 8 GB 이상 기기뿐입니다.',
        ],
        note: 'README, 웹사이트, 두 스토어 설명의 기능 목록은 조금 다릅니다(확인한 Play 설명에는 웹 검색과 읽어주기가 없음). 현재 앱 버전이 최종 기준입니다.',
      },
      privacy: {
        id: 'privacy',
        title: '개인정보와 웹 검색',
        content: [
          '**핵심 사용은 기기에서 이루어집니다. README는 대화, 문서, 임베딩이 휴대전화에 남고 아무것도 수집하지 않는다고 하며, App Store 설명은 원격 측정도 개발자 서버도 없다고 합니다.** App Store 개인정보 라벨은 \'수집된 데이터 없음\'이고, 2025년 7월 1일자 앱 개인정보 처리방침은 개인정보를 수집하지 않고 제3자 분석 도구를 넣지 않았다고 밝힙니다.',
          'Google Play 데이터 보안 항목은 \'수집된 데이터 없음\'과 전송 중 암호화를 표시하면서도, 앱 활동(앱 상호작용 및 기타 작업)이 분석 목적으로 제3자와 공유될 수 있다고 합니다. 이것이 원격 측정이 없다는 설명과 어떻게 맞는지는 자료에 설명이 없습니다. Web을 켜면 저장소 코드가 검색어를 DuckDuckGo, Brave 또는 Mojeek에 보내고, 휴대전화가 페이지를 직접 불러오며, 사이트 아이콘은 DuckDuckGo 아이콘 서비스에서 가져오므로 해당 서비스와 사이트는 기기의 요청을 보게 됩니다. 개인정보 처리방침은 2026년 9월에 추가된 웹 검색보다 먼저 작성된 것입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '소스 코드가 공개되어 있으므로 앱을 직접 빌드하는 사람은 이 주장들을 확인할 수 있지만, PromptQuorum은 코드나 네트워크 트래픽을 감사하지 않았습니다. 기밀 데이터를 다루는 경우에는 Web을 끈 상태와 켠 상태 모두에서 동작을 직접 확인해야 합니다.',
          },
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '장단점: 이점과 한계',
        columns: ['이점', '실제 사용에서의 의미', '한계 / 유의사항'],
        rows: [
          {
            '이점': '무료 오픈 소스',
            '실제 사용에서의 의미': '계정도 구독도 없고, MIT 라이선스 코드를 읽고 빌드할 수 있음.',
            '한계 / 유의사항': '회사의 labs GitHub 조직에 게시되어 있으며, 출처에는 지원 약속이 명시되어 있지 않음.',
          },
          {
            '이점': '기기 내 문서 처리',
            '실제 사용에서의 의미': '내 파일에 대해 클릭 가능한 출처 구절과 함께 질문할 수 있음.',
            '한계 / 유의사항': '품질은 불러온 소형 모델에 좌우됨.',
          },
          {
            '이점': '내장 벤치마크',
            '실제 사용에서의 의미': '모델을 정하기 전에 내 휴대폰의 속도와 메모리를 확인할 수 있음.',
            '한계 / 유의사항': '결과는 해당 기기에만 적용됩니다. 프로젝트가 [BENCHMARKS.md](https://github.com/software-mansion-labs/private-mind/blob/main/docs/BENCHMARKS.md)에 공개한 수치는 개발사 발표입니다.',
          },
          {
            '이점': '두 모바일 플랫폼 지원',
            '실제 사용에서의 의미': '같은 앱이 iPhone, iPad, Android, Apple 실리콘 Mac에서 제공됨.',
            '한계 / 유의사항': '모델은 카탈로그와 가져오기 기능이 지원하는 범위로 제한됨.',
          },
          {
            '이점': '선택형 웹 검색',
            '실제 사용에서의 의미': '답변이 최신 페이지를 활용할 수 있고, 사용한 페이지가 표시됨.',
            '한계 / 유의사항': '인터넷에 연결됩니다. 프로젝트의 알려진 문제 문서에는 JavaScript 위주 페이지에서 빈 결과가 나오고, 웹 검색 시 첫 토큰까지 30~40초가 걸린다고 적혀 있습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**휴대폰에서 무료이며 검증 가능한 오프라인 채팅 앱을 원하는 분.** MIT 라이선스와 공개 저장소 덕분에 폐쇄형 앱과 달리 직접 확인해 볼 수 있습니다.',
          '**내 PDF와 메모에 대해 비공개로 질문하고 싶은 분.** 인용이 달리는 온디바이스 검색이 핵심 기능입니다.',
          '**내 휴대폰이 어떤 모델을 실행할 수 있을지 정하려는 분.** 내장 벤치마크와 앱 내 적합 표시가 바로 이를 위해 설계되었습니다.',
          '**React Native ExecuTorch에 관심 있는 개발자.** 이 앱은 라이브러리 관리자들이 만든 실제 작동 예시입니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**실제 성능.** PromptQuorum은 앱을 실행하지 않았으므로 속도, 배터리 사용, 답변 품질을 평가하지 않았습니다.',
          '**Play의 데이터 공유 신고.** 원격 측정이 없다는 설명과 함께 분석 목적의 앱 활동 공유가 신고되어 있으며, 자료만으로는 둘을 맞출 수 없습니다.',
          '**읽어주기 음성 조건.** Reverb 음성 모델의 라이선스와 다운로드 크기는 확인하지 않았습니다.',
          '**인터페이스 언어.** App Store에는 영어만 표시됩니다. 한국어 답변 품질은 불러온 모델에 달려 있습니다.',
          '**매우 큰 모델이 필요하면 맞지 않습니다.** 카탈로그는 약 4 GB 모델까지이므로 무거운 작업은 컴퓨터가 낫습니다.',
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
            '앱': '[Google AI Edge Gallery](/ko/power-local-llm/google-ai-edge-gallery-review)',
            '플랫폼': 'iOS, Android',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '핵심 차이': 'Google AI Edge 팀이 만든 오픈 소스 온디바이스 앱',
          },
          {
            '앱': '[MLC Chat](/ko/power-local-llm/mlc-chat-review)',
            '플랫폼': 'iOS, Android',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '핵심 차이': 'MLC LLM 엔진 기반의 오픈 소스 온디바이스 채팅',
          },
          {
            '앱': '[Maid](/ko/power-local-llm/maid-review)',
            '플랫폼': 'Android, iOS',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '로컬 GGUF 모델 또는 원격 제공업체용 오픈 소스 채팅 앱',
          },
        ],
        note: '경쟁 앱의 세부 사항은 자주 바뀌므로 각 앱의 현재 가격, 라이선스, 플랫폼은 해당 앱의 게재 정보에서 확인하세요.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Private Mind는 무료인가요?',
            a: '네. 스토어 정보와 README는 계정이나 구독 없이 무료라고 설명하며 소스 코드는 MIT 라이선스입니다. 2026년 12월 14일 이후의 변경은 스토어에서 확인하세요.',
          },
          {
            q: 'Private Mind가 답변을 읽어줄 수 있나요?',
            a: '네, 버전 1.4.2부터 휴대전화에서 독일어, 영어, 스페인어, 프랑스어, 이탈리아어, 폴란드어, 포르투갈어로 읽어줍니다. 한국어 음성은 목록에 없습니다.',
          },
          {
            q: '오프라인에서도 작동하나요?',
            a: '모델을 내려받은 뒤에는 핵심 채팅, 문서 Q&A, 받아쓰기가 기기에서 실행됩니다. 처음 모델을 내려받을 때와 선택형 Web 토글에는 인터넷 연결이 필요합니다.',
          },
          {
            q: '어떤 모델을 실행할 수 있나요?',
            a: '저장소 카탈로그에는 7개 계열 15개 항목이 있으며 약 0.4~4 GB입니다. 직접 모델을 가져올 수 있지만 지원 형식은 명시되어 있지 않습니다.',
          },
          {
            q: '어떤 iPhone·Android 버전이 필요한가요?',
            a: 'iOS 또는 iPadOS 17.0 이상이 필요하며, 최신 업데이트를 받으려면 Android 13 이상의 64비트 휴대전화여야 합니다. Android 12 이하는 버전 1.4.0에 머뭅니다.',
          },
          {
            q: 'Web 토글은 무엇을 하나요?',
            a: '웹의 최신 정보를 채팅에 가져오고 사용한 페이지를 보여줍니다. 핵심 기능과 달리 인터넷에 연결되며, 프로젝트에 따르면 JavaScript로 내용을 불러오는 페이지는 비어 돌아올 수 있습니다.',
          },
          {
            q: 'Mac에서도 실행되나요, 휴대전화 전용인가요?',
            a: 'App Store에는 iPhone, iPad, Apple M1 이상 Mac이 표시됩니다. 자료에 별도의 네이티브 데스크톱 버전은 없습니다.',
          },
          {
            q: 'RAM이 얼마나 필요한가요?',
            a: '프로젝트 웹사이트에 따르면 0.5B~1B 모델은 최근 대부분의 휴대전화에서 실행되고, 3B 모델은 6 GB 이상이 필요하며, 8 GB면 Gemma 4와 이미지 모델까지 모두 가능합니다. Play 정보는 큰 모델에 4 GB 이상을 권장합니다.',
          },
          {
            q: 'privatemind.com의 PrivateMind와 같은 것인가요?',
            a: '아닙니다. Private Mind는 크라쿠프의 Software Mansion S.A.가 만든 휴대전화 앱이고, privatemind.com의 PrivateMind는 금융 기업용 별도의 프라이빗 AI 클라우드 서비스입니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Private Mind는 오프라인 모바일 채팅 앱 가운데 오픈소스 선택지 중 하나입니다. 무료이고 MIT 라이선스이며 iPhone, iPad, Android, Apple 실리콘 Mac을 지원하고, 기반 라이브러리를 관리하는 회사가 개발하며 업데이트가 잦습니다. 출처를 표시하는 문서 질의응답, Whisper 받아쓰기, 이미지 모델, 벤치마크, 읽어주기는 단순 채팅을 넘어서며, 공개 저장소가 있어 개인정보 관련 설명을 원칙적으로 확인할 수 있습니다. 반면 모델은 약 4 GB까지이고, 선택형 Web 토글은 인터넷에 연결되며, Android 최신 업데이트에는 Android 13이 필요하고, Play의 데이터 공유 신고는 설명되어 있지 않습니다. 무료이면서 코드를 확인할 수 있는 오프라인 중심 휴대전화 앱을 원하는 사람에게 맞습니다. 다른 오픈소스를 원하면 [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)나 [Google AI Edge Gallery](/ko/power-local-llm/google-ai-edge-gallery-review)와 비교해 보세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[App Store의 Private Mind](https://apps.apple.com/kr/app/id6746713439): 가격, 버전, 요구 사항, 개인정보 라벨, 설명. 2026년 12월 14일 확인.',
          '[Google Play의 Private Mind](https://play.google.com/store/apps/details?id=com.swmansion.privatemind&hl=ko): 설명, 개발사, 다운로드 수, 데이터 보안, 업데이트 날짜. 2026년 12월 14일 확인.',
          '[GitHub의 private-mind](https://github.com/software-mansion-labs/private-mind): README, MIT 라이선스, 릴리스, 모델 카탈로그, 벤치마크, 검색 코드, 알려진 문제.',
          '[Private Mind 웹사이트](https://privatemind.swmansion.com/): 기능, 최신 버전, RAM 안내.',
          '[Private Mind 개인정보 처리방침](https://software-mansion-labs.github.io/private-mind): 2025년 7월 1일자.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — iOS·Android용 무료 오픈 소스 온디바이스 채팅 클라이언트.',
          '[Google AI Edge Gallery 리뷰](/ko/power-local-llm/google-ai-edge-gallery-review) — Google의 오픈 소스 온디바이스 AI 앱.',
          '[MLC Chat 리뷰](/ko/power-local-llm/mlc-chat-review) — MLC LLM 기반의 오픈 소스 온디바이스 채팅 앱.',
          '[Maid 리뷰](/ko/power-local-llm/maid-review) — 로컬 GGUF 모델 또는 원격 제공업체용 오픈 소스 앱.',
          '[2026년 Android용 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-android-2026) — 더 폭넓은 Android 종합 정리.',
          '[2026년 iPhone용 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-iphone-2026) — 더 폭넓은 iPhone 종합 정리.',
        ],
      },
    },
  },
}
