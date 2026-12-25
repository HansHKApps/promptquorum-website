// HyperWhisper Review: Apache-2.0 dictation app with offline models; cloud credit fee and expiry, privacy paths and the license wording mismatch (FeatureAppPost)
// Slug: hyperwhisper-review
// Companion to: superwhisper-review, whispering-review, spokenly-review, macwhisper-review
// Sources (all read 2026-12-26, no hands-on testing): hyperwhisper.com (home /en, /en/open-source, /en/download, /en/credits, /en/legal/privacy-policy (last updated 2026-11-24),
// /en/legal/terms-of-service (last updated 2026-10-06), /en/legal/refund-policy, docs system-requirements, models, data-privacy, going-open-source; robots.txt allows all),
// GitHub ray-amjad/hyperwhisper-app (Apache-2.0; releases macos/v2.53.0 2026-12-14, windows/v1.16.0 2026-12-06, linux/v1.15.0 2026-10-22; commits to 2026-12-24).
// HQ: privacy policy, terms and refund policy name Ray Amjad LTD (Company Number 14506459), United Kingdom; no imprint page exists -> hqCountry GB.
// Prices: only vendor-billed US-dollar cloud credits -> de/fr/es/ja/pt/ko keep the canonical fallback note in the Get It note (geo-translation: APPLIED, 8 locales).
// ja/ko local example: none found. Site has all 9 locales: home, download, legal pages and open-source link to the page-locale version; docs are English only.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://www.hyperwhisper.com/en',
    nugget: {
      angle: 'cloud credit fee and expiry',
      fact: 'Cloud credits cost US$1 per 1,000 with a non-refundable 6% processing fee added, and the homepage says unused credits expire 12 months after purchase; local transcription and your own API key use no credits.',
      sourceUrl: 'https://www.hyperwhisper.com/en/legal/terms-of-service',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'HyperWhisper Review: Free Local Mode, Cloud Credits Cost Extra',
    seoTitle: 'HyperWhisper: Free Local Mode, Cloud Credits Cost Extra',
    intro: '[HyperWhisper](https://www.hyperwhisper.com/en) is a voice dictation app for macOS, Windows and Linux that, per its website, transcribes offline with local Whisper and Parakeet models and is free and open source under Apache-2.0. Its optional cloud route is paid with prepaid credits that carry a 6% processing fee. This review reflects the website, documentation, legal pages and GitHub releases read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'HyperWhisper is an Apache-2.0 dictation app for Mac, Windows and Linux with offline Whisper models. Optional cloud credits add a 6% fee and expire.',
    twitterDescription: 'HyperWhisper review: free open-source dictation for Mac, Windows and Linux with local models. What the optional cloud credits cost and what the docs leave open.',
    audience: 'People who want to know what HyperWhisper does offline, what its optional cloud credits cost, how the three platforms differ in version, and what the sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'HyperWhisper review',
    targetKeywords: [
      'hyperwhisper review',
      'hyperwhisper mac',
      'hyperwhisper windows',
      'hyperwhisper linux',
      'hyperwhisper cloud credits',
      'hyperwhisper open source',
      'hyperwhisper offline dictation',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**HyperWhisper (macOS version 2.53.0, released 14 December 2026) is a dictation app whose local mode, per its website, works completely offline, and its code has been open source under Apache-2.0 since 30 June 2026.** Local transcription is free; only the optional HyperWhisper Cloud is paid, and every behavior described here is the maker’s own statement.',
    quickAnswerTop: {
      en: {
        question: 'Does HyperWhisper work offline?',
        answer: 'Per its website and privacy docs, yes in local mode: audio stays on your device with local Whisper, Parakeet and other models, with no internet or API key needed. Cloud routes, whether your own API key or HyperWhisper Cloud, send audio to a speech provider.',
        bullets: [
          'Local models named in the docs include Whisper, Parakeet and, for optional cleanup, Gemma 4.',
          'Local transcription is free and unlimited, per the open-source page.',
          'HyperWhisper Cloud is prepaid credits, not a subscription.',
          'Per its privacy policy, the desktop apps send crash diagnostics to Sentry unless you switch that off.',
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
        label: 'Before You Install HyperWhisper',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is HyperWhisper?',
        anchor: 'what-is-hyperwhisper',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What You Need',
        anchor: 'requirements',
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
            text: 'HyperWhisper is a free, open-source dictation app for Mac, Windows and Linux that transcribes offline with local models and offers paid cloud credits as an option.',
          },
          {
            type: 'plain-terms',
            text: 'You press a shortcut, speak, and cleaned-up text is pasted at the cursor; the speech model runs on your own device in local mode, per the maker.',
          },
        ],
        items: [
          'Maintenance: macOS 2.53.0 was released on 14 December 2026, Windows 1.16.0 on 6 December 2026 and Linux 1.15.0 on 22 October 2026 per GitHub releases, and the repository had commits on 24 December 2026; no stale-project warning applies.',
          'Licence: the app is Apache-2.0, including the Cloud backend, per the open-source page; the Terms of Service page still describes a limited personal license.',
          'Cloud: credits cost US$1 per 1,000, top-ups start at $5, a 6% processing fee is added and credits expire after 12 months.',
          'Maker: the privacy policy names Ray Amjad LTD, incorporated in the United Kingdom, as provider and data controller.',
          'Basis: website, docs, legal pages and GitHub releases read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked HyperWhisper. Speed, accuracy and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install HyperWhisper',
        content: '**Local use is free, but HyperWhisper Cloud credits carry a non-refundable 6% fee and expire, desktop crash reports are on by default, and the license wording on the site is not consistent.**',
        items: [
          'What the home page does not lead with: per the [Terms of Service](https://www.hyperwhisper.com/en/legal/terms-of-service), credits cost US$1 per 1,000 with a non-refundable 6% processing fee added, and the homepage says unused credits expire 12 months after purchase.',
          'Known limit: the [system requirements](https://www.hyperwhisper.com/docs/system-requirements) say local Gemma cleanup needs an Apple silicon Mac, and the Linux app supports only Ubuntu 22.04 or later and Debian 12 or later on amd64, with automatic paste needing membership in the `hyperwhisper-input` group.',
          'Be careful: per the [privacy policy](https://www.hyperwhisper.com/en/legal/privacy-policy), crash and performance diagnostics go to Sentry by default, and with your own API key or HyperWhisper Cloud the audio goes to a speech provider.',
          'Unclear: the [open-source page](https://www.hyperwhisper.com/en/open-source) says Apache-2.0, yet the Terms of Service, last updated 6 October 2026, still grant a personal, limited, revocable license and forbid reverse engineering; the sources do not explain how the two fit.',
          'Alternatives: [Superwhisper](/power-local-llm/superwhisper-review) as a closed-source option, or [Whispering](/power-local-llm/whispering-review) under AGPL-3.0.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested HyperWhisper.',
      },
      overview: {
        id: 'what-is-hyperwhisper',
        title: 'What Is HyperWhisper?',
        content: [
          '**HyperWhisper is a voice dictation app that, per its website, types cleaned-up text wherever your cursor is, using local models offline or cloud models you choose.** Its tagline is “Polished text in any app.” and it runs on macOS, Windows and Linux, with writing modes such as Email, Note, Code and Meeting.',
          'The code is public on GitHub as ray-amjad/hyperwhisper-app under Apache-2.0, and the website says the project is made by indie maker Ray Amjad. The privacy policy names Ray Amjad LTD, incorporated in the United Kingdom, as the provider and data controller, and the Terms of Service apply the laws of England and Wales.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**HyperWhisper is downloaded from its website for macOS, Windows and Linux; macOS can also use Homebrew.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Mac (macOS 14.6 or later, Apple silicon or Intel)',
            'How to get it': '[hyperwhisper.com download page](https://www.hyperwhisper.com/en/download) or `brew install --cask hyperwhisper`',
          },
          {
            Option: 'Windows 10 or 11 (x64 or ARM64)',
            'How to get it': '[hyperwhisper.com download page](https://www.hyperwhisper.com/en/download)',
          },
          {
            Option: 'Linux (Ubuntu 22.04+ or Debian 12+, amd64)',
            'How to get it': '[Linux page](https://www.hyperwhisper.com/en/linux) and the [install guide](https://www.hyperwhisper.com/docs/linux-installation)',
          },
          {
            Option: 'Website',
            'How to get it': '[hyperwhisper.com](https://www.hyperwhisper.com/en)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[hyperwhisper.com/en/legal/privacy-policy](https://www.hyperwhisper.com/en/legal/privacy-policy)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/ray-amjad/hyperwhisper-app](https://github.com/ray-amjad/hyperwhisper-app)',
          },
        ],
        note: 'Versions per GitHub releases: macOS 2.53.0 (14 December 2026), Windows 1.16.0 (6 December 2026), Linux 1.15.0 (22 October 2026). Cloud credits are priced in US dollars: top-ups start at $5. PromptQuorum did not download or run the installers.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The docs list macOS 14.6 or later, Windows 10 or later and Ubuntu 22.04 or later; the system page names no RAM minimum, while the home page recommends 8 GB.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Mac',
            'What the sources say': 'macOS 14.6 (Sonoma) or later, Apple silicon or Intel; local Whisper and Parakeet use the GPU and Neural Engine on Apple silicon, Intel uses the CPU; about 200 MB for the app plus 78 MB to 3.1 GB per local model',
          },
          {
            Item: 'Windows',
            'What the sources say': 'Windows 10 or later (11 recommended), x64 or ARM64 with separate installers; .NET 10 Desktop Runtime included; about 300 MB plus models; a DirectX 11 GPU speeds up local models',
          },
          {
            Item: 'Linux',
            'What the sources say': 'Ubuntu 22.04 or later or Debian 12 or later, amd64 only, glibc 2.35 or later, GNOME or KDE Plasma; Vulkan GPU recommended for Whisper',
          },
          {
            Item: 'Local cleanup',
            'What the sources say': 'Gemma 4 models from about 3.1 GB (default E2B, about 4 GB of memory recommended); on Mac they need Apple silicon',
          },
          {
            Item: 'RAM',
            'What the sources say': 'Home page: 8 GB recommended; no minimum on the system requirements page',
          },
        ],
        note: 'No speed or accuracy figures were tested, so performance on your hardware is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the website or the docs; none has been tested.**',
        ],
        items: [
          '**Local transcription.** Whisper models (101 languages per the docs), Parakeet V2 (English) and V3 (25 European languages on macOS, 26 on Windows and Linux), and Apple Speech on macOS.',
          '**Optional local cleanup.** Gemma 4 models remove filler words, fix punctuation and format text offline through a bundled llama.cpp server.',
          '**Writing modes and vocabulary.** Modes such as Email, Note, Code and Meeting, plus a custom vocabulary.',
          '**Cloud routes.** Your own API keys for providers such as Groq, OpenAI, Deepgram, AssemblyAI, ElevenLabs, Mistral, Soniox and Google Gemini, custom OpenAI-compatible endpoints such as Ollama or LM Studio, or HyperWhisper Cloud credits.',
          '**Files and streaming.** File transcription with silence detection and real-time streaming.',
          '**Automation.** A local API and an MCP server for other tools.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per its privacy policy and docs, HyperWhisper has three paths: local models keep audio on your device, your own API key sends audio from your device straight to the provider, and HyperWhisper Cloud routes audio through the maker’s edge servers to a speech provider.** The maker states it does not store audio or transcripts, with one exception for a Google Chirp route, where audio sits briefly in a storage bucket.',
          'The desktop apps send crash and performance diagnostics to Sentry by default, including an installation identifier, and the policy says you can switch this off in Settings. Local models are downloaded from Hugging Face, which receives your IP address and file names but no audio, per the docs.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum has not read the source code in depth or inspected network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**People who want free offline dictation** on Mac, Windows or Linux and are willing to download local models.',
          '**Privacy-minded users** who want to keep audio on the device and use cloud routes only deliberately.',
          '**Developers** who want a local API, an MCP server and public Apache-2.0 code to read.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Accuracy and speed.** The home page claims “5x” faster than typing, “99%” accuracy and “sub-700ms” latency; none is independently verified and PromptQuorum ran no recordings.',
          '**Licence wording.** The Terms of Service and the Apache-2.0 statement differ, and the sources do not reconcile them.',
          '**Privacy statements.** The offline and no-storage claims were not checked against the code or network traffic.',
          '**Linux maturity.** Linux is labeled version 1 in the docs, and its latest release on GitHub is older than the macOS and Windows ones.',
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
            App: '[Superwhisper](/power-local-llm/superwhisper-review)',
            Platforms: 'Mac, Windows, Linux, iPhone, Android',
            'Price / license': 'Free plan / paid Pro, closed source',
            'Key difference': 'Dictation with on-device and cloud models, with mobile apps',
          },
          {
            App: '[Whispering](/power-local-llm/whispering-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Open-source dictation with local models or a cloud service you choose',
          },
          {
            App: '[Spokenly](/power-local-llm/spokenly-review)',
            Platforms: 'Mac, Windows, Linux, iPhone, Android',
            'Price / license': 'Freemium / closed source',
            'Key difference': 'Dictation with free on-device Whisper and Parakeet models',
          },
          {
            App: '[MacWhisper](/power-local-llm/macwhisper-review)',
            Platforms: 'Mac, iPhone, iPad',
            'Price / license': 'Freemium / proprietary',
            'Key difference': 'Local Whisper and Parakeet transcription for files and dictation on Apple devices',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against HyperWhisper.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is HyperWhisper free?',
            a: 'Local transcription with all local models is free and unlimited, according to the open-source page. HyperWhisper Cloud is optional and paid with prepaid credits.',
          },
          {
            q: 'How much do HyperWhisper Cloud credits cost?',
            a: 'The Terms of Service price credits at US$1 per 1,000 and add a non-refundable 6% processing fee; top-ups start at $5, and the homepage says credits expire after 12 months. Using your own API key does not use credits.',
          },
          {
            q: 'Is HyperWhisper open source?',
            a: 'The open-source page says the desktop apps and the Cloud backend are under Apache-2.0, and the GitHub repository carries that license. The Terms of Service wording differs; this is not legal advice.',
          },
          {
            q: 'Who makes HyperWhisper?',
            a: 'The privacy policy names Ray Amjad LTD, incorporated in the United Kingdom, as provider and data controller; the website says it is made by indie maker Ray Amjad.',
          },
          {
            q: 'What is the latest version of HyperWhisper?',
            a: 'GitHub releases list macOS 2.53.0 (14 December 2026), Windows 1.16.0 (6 December 2026) and Linux 1.15.0 (22 October 2026). Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'HyperWhisper is an actively released dictation app that, per its website, transcribes offline with local models on Mac, Windows and Linux and is free and open source under Apache-2.0. Against that, its cloud credits add a 6% fee and expire, desktop crash reports are on by default, the Terms of Service wording does not match the open-source statement, and none of its speed, accuracy or privacy claims was tested here. Try local mode first, review the Sentry setting, and use cloud routes only if you accept that audio leaves your device.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[HyperWhisper website](https://www.hyperwhisper.com/en) — product summary, platforms and cloud options, checked 26 December 2026.',
          '[Open-source page](https://www.hyperwhisper.com/en/open-source) — Apache-2.0 statement.',
          '[Docs: system requirements](https://www.hyperwhisper.com/docs/system-requirements) and [models](https://www.hyperwhisper.com/docs/models) — platform limits and local models.',
          '[Privacy policy](https://www.hyperwhisper.com/en/legal/privacy-policy) and [data privacy docs](https://www.hyperwhisper.com/docs/data-privacy) — data flow, policy last updated 24 November 2026.',
          '[Terms of Service](https://www.hyperwhisper.com/en/legal/terms-of-service) — credits, fee and license wording, last updated 6 October 2026.',
          '[GitHub releases](https://github.com/ray-amjad/hyperwhisper-app/releases) — macOS 2.53.0, Windows 1.16.0 and Linux 1.15.0.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Superwhisper Review](/power-local-llm/superwhisper-review) — dictation for five platforms with local and cloud models.',
          '[Whispering Review](/power-local-llm/whispering-review) — free AGPL-licensed dictation for desktop.',
          '[Spokenly Review](/power-local-llm/spokenly-review) — dictation with free on-device models.',
          '[MacWhisper Review](/power-local-llm/macwhisper-review) — local Whisper transcription for Apple devices.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'HyperWhisper Review: Free Local Mode, Cloud Credits Cost Extra',
      description: 'HyperWhisper review: Apache-2.0 dictation app for Mac, Windows and Linux with offline models. Cloud credit fees, data flow, platform versions and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/hyperwhisper-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'People evaluating a dictation app that runs speech models locally',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'HyperWhisper',
          url: 'https://www.hyperwhisper.com/en',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'macOS, Windows, Linux',
          softwareVersion: '2.53.0',
          license: 'https://www.apache.org/licenses/LICENSE-2.0',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/hyperwhisper-review',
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
          name: 'HyperWhisper Review',
          item: 'https://www.promptquorum.com/power-local-llm/hyperwhisper-review',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'HyperWhisper-Rezension: Lokaler Modus gratis, Cloud-Guthaben extra',
    seoTitle: 'HyperWhisper: Lokaler Modus gratis, Cloud kostet extra',
    intro: '[HyperWhisper](https://www.hyperwhisper.com/de) ist eine Diktier-App für macOS, Windows und Linux, die laut Website offline mit lokalen Whisper- und Parakeet-Modellen transkribiert und unter Apache-2.0 kostenlos und quelloffen ist. Die optionale Cloud-Route wird mit vorausbezahltem Guthaben bezahlt, auf das 6 % Bearbeitungsgebühr anfallen. Diese Rezension gibt Website, Dokumentation, Rechtsseiten und GitHub-Releases wieder, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'HyperWhisper ist eine Diktier-App unter Apache-2.0 für Mac, Windows und Linux mit Offline-Modellen. Cloud-Guthaben kostet 6 % Gebühr und verfällt.',
    twitterDescription: 'HyperWhisper-Rezension: kostenloses quelloffenes Diktat für Mac, Windows und Linux mit lokalen Modellen. Was das optionale Cloud-Guthaben kostet und was offenbleibt.',
    audience: 'Menschen, die wissen möchten, was HyperWhisper offline leistet, was das optionale Cloud-Guthaben kostet, wie sich die drei Plattformen in der Version unterscheiden und was die Quellen offenlassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'HyperWhisper Rezension',
    targetKeywords: [
      'hyperwhisper rezension',
      'hyperwhisper mac',
      'hyperwhisper windows',
      'hyperwhisper linux',
      'hyperwhisper cloud guthaben',
      'hyperwhisper open source',
      'hyperwhisper offline diktieren',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**HyperWhisper (macOS-Version 2.53.0, veröffentlicht am 14. Dezember 2026) ist eine Diktier-App, deren lokaler Modus laut Website vollständig offline arbeitet; der Code ist seit dem 30. Juni 2026 unter Apache-2.0 quelloffen.** Lokale Transkription ist kostenlos, nur die optionale HyperWhisper Cloud kostet Geld, und jedes hier beschriebene Verhalten ist eine Aussage des Herstellers.',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert HyperWhisper offline?',
        answer: 'Laut Website und Datenschutz-Doku ja, im lokalen Modus: Das Audio bleibt auf dem Gerät mit lokalen Whisper-, Parakeet- und weiteren Modellen, ohne Internet oder API-Schlüssel. Cloud-Routen, ob mit eigenem API-Schlüssel oder über HyperWhisper Cloud, senden Audio an einen Sprachanbieter.',
        bullets: [
          'Laut Doku nutzt der lokale Modus unter anderem Whisper, Parakeet und für die optionale Textbereinigung Gemma 4.',
          'Lokale Transkription ist laut Open-Source-Seite kostenlos und unbegrenzt.',
          'HyperWhisper Cloud arbeitet mit Guthaben, nicht mit einem Abo.',
          'Laut Datenschutzerklärung senden die Desktop-Apps Absturzdiagnosen an Sentry, sofern Sie das nicht abschalten.',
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
        label: 'Bevor Sie HyperWhisper installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist HyperWhisper?',
        anchor: 'what-is-hyperwhisper',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Das brauchen Sie',
        anchor: 'requirements',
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
            text: 'HyperWhisper ist eine kostenlose, quelloffene Diktier-App für Mac, Windows und Linux, die offline mit lokalen Modellen transkribiert und kostenpflichtiges Cloud-Guthaben als Option anbietet.',
          },
          {
            type: 'plain-terms',
            text: 'Sie drücken eine Tastenkombination, sprechen, und bereinigter Text wird am Cursor eingefügt; das Sprachmodell läuft im lokalen Modus laut Hersteller auf Ihrem Gerät.',
          },
        ],
        items: [
          'Pflege: macOS 2.53.0 erschien am 14. Dezember 2026, Windows 1.16.0 am 6. Dezember 2026 und Linux 1.15.0 am 22. Oktober 2026 laut GitHub-Releases, und das Repository hatte Commits am 24. Dezember 2026; eine Warnung vor einem veralteten Projekt gilt nicht.',
          'Lizenz: Die App steht laut Open-Source-Seite unter Apache-2.0, einschließlich des Cloud-Backends; die Nutzungsbedingungen beschreiben dagegen weiterhin eine eingeschränkte persönliche Lizenz.',
          'Cloud: Guthaben kostet 1 US-Dollar je 1.000, Aufladungen beginnen bei 5 Dollar, 6 % Bearbeitungsgebühr kommen hinzu, und Guthaben verfällt nach 12 Monaten.',
          'Hersteller: Die Datenschutzerklärung nennt Ray Amjad LTD, im Vereinigten Königreich eingetragen, als Anbieter und Verantwortlichen.',
          'Grundlage: Website, Doku, Rechtsseiten und GitHub-Releases, gelesen am 26. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat HyperWhisper weder installiert noch ausgeführt oder gemessen. Aussagen zu Geschwindigkeit, Genauigkeit und Datenschutz unten sind die des Herstellers.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie HyperWhisper installieren',
        content: '**Die lokale Nutzung ist kostenlos, aber HyperWhisper-Cloud-Guthaben trägt eine nicht erstattbare Gebühr von 6 % und verfällt, Absturzberichte der Desktop-App sind standardmäßig aktiv, und die Lizenzangaben der Seite sind nicht einheitlich.**',
        items: [
          'Was die Startseite nicht in den Vordergrund stellt: Laut [Nutzungsbedingungen](https://www.hyperwhisper.com/de/legal/terms-of-service) kostet Guthaben 1 US-Dollar je 1.000, zuzüglich einer nicht erstattbaren Bearbeitungsgebühr von 6 %, und die Startseite nennt einen Verfall nicht genutzten Guthabens nach 12 Monaten.',
          'Bekannte Einschränkung: Laut [Systemanforderungen](https://www.hyperwhisper.com/docs/system-requirements) braucht die lokale Gemma-Bereinigung einen Mac mit Apple Silicon, und die Linux-App unterstützt nur Ubuntu 22.04 oder neuer und Debian 12 oder neuer auf amd64; automatisches Einfügen setzt die Mitgliedschaft in der Gruppe `hyperwhisper-input` voraus.',
          'Vorsicht: Laut [Datenschutzerklärung](https://www.hyperwhisper.com/de/legal/privacy-policy) gehen Absturz- und Leistungsdiagnosen standardmäßig an Sentry, und mit eigenem API-Schlüssel oder HyperWhisper Cloud geht das Audio an einen Sprachanbieter.',
          'Unklar: Die [Open-Source-Seite](https://www.hyperwhisper.com/de/open-source) nennt Apache-2.0, doch die Nutzungsbedingungen, zuletzt aktualisiert am 6. Oktober 2026, gewähren weiterhin eine persönliche, eingeschränkte, widerrufliche Lizenz und untersagen Reverse Engineering; die Quellen erklären nicht, wie beides zusammenpasst.',
          'Alternativen: [Superwhisper](/de/power-local-llm/superwhisper-review) als Closed-Source-Option oder [Whispering](/de/power-local-llm/whispering-review) unter AGPL-3.0.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat HyperWhisper weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-hyperwhisper',
        title: 'Was ist HyperWhisper?',
        content: [
          '**HyperWhisper ist eine Diktier-App, die laut Website bereinigten Text dort einfügt, wo Ihr Cursor steht, entweder mit lokalen Modellen offline oder mit Cloud-Modellen Ihrer Wahl.** Der Slogan lautet „Polished text in any app.“, die App läuft unter macOS, Windows und Linux und bietet Schreibmodi wie E-Mail, Notiz, Code und Meeting.',
          'Der Code liegt öffentlich bei GitHub als ray-amjad/hyperwhisper-app unter Apache-2.0, und die Website nennt Indie-Entwickler Ray Amjad als Macher. Die Datenschutzerklärung nennt Ray Amjad LTD, im Vereinigten Königreich eingetragen, als Anbieter und Verantwortlichen, und die Nutzungsbedingungen unterliegen dem Recht von England und Wales.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**HyperWhisper wird von der Website für macOS, Windows und Linux geladen; unter macOS geht auch Homebrew.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie sie',
        ],
        rows: [
          {
            Option: 'Mac (macOS 14.6 oder neuer, Apple Silicon oder Intel)',
            'So erhalten Sie sie': '[Download-Seite von hyperwhisper.com](https://www.hyperwhisper.com/de/download) oder `brew install --cask hyperwhisper`',
          },
          {
            Option: 'Windows 10 oder 11 (x64 oder ARM64)',
            'So erhalten Sie sie': '[Download-Seite von hyperwhisper.com](https://www.hyperwhisper.com/de/download)',
          },
          {
            Option: 'Linux (Ubuntu 22.04+ oder Debian 12+, amd64)',
            'So erhalten Sie sie': '[Linux-Seite](https://www.hyperwhisper.com/de/linux) und [Installationsanleitung](https://www.hyperwhisper.com/docs/linux-installation)',
          },
          {
            Option: 'Website',
            'So erhalten Sie sie': '[hyperwhisper.com](https://www.hyperwhisper.com/de)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie sie': '[hyperwhisper.com/de/legal/privacy-policy](https://www.hyperwhisper.com/de/legal/privacy-policy)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie sie': '[github.com/ray-amjad/hyperwhisper-app](https://github.com/ray-amjad/hyperwhisper-app)',
          },
        ],
        note: 'Versionen laut GitHub-Releases: macOS 2.53.0 (14. Dezember 2026), Windows 1.16.0 (6. Dezember 2026), Linux 1.15.0 (22. Oktober 2026). Cloud-Guthaben wird in US-Dollar berechnet: Aufladungen beginnen bei 5 $. Preise in US-Dollar; die Preise in Deutschland können abweichen. PromptQuorum hat die Installer weder heruntergeladen noch ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Die Doku nennt macOS 14.6 oder neuer, Windows 10 oder neuer und Ubuntu 22.04 oder neuer; die Systemseite nennt kein RAM-Minimum, die Startseite empfiehlt 8 GB.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'Mac',
            'Was die Quellen sagen': 'macOS 14.6 (Sonoma) oder neuer, Apple Silicon oder Intel; lokales Whisper und Parakeet nutzen auf Apple Silicon GPU und Neural Engine, Intel nutzt die CPU; etwa 200 MB für die App plus 78 MB bis 3,1 GB je lokalem Modell',
          },
          {
            Punkt: 'Windows',
            'Was die Quellen sagen': 'Windows 10 oder neuer (11 empfohlen), x64 oder ARM64 mit getrennten Installern; .NET 10 Desktop Runtime enthalten; etwa 300 MB plus Modelle; eine DirectX-11-GPU beschleunigt lokale Modelle',
          },
          {
            Punkt: 'Linux',
            'Was die Quellen sagen': 'Ubuntu 22.04 oder neuer oder Debian 12 oder neuer, nur amd64, glibc 2.35 oder neuer, GNOME oder KDE Plasma; für Whisper wird eine Vulkan-GPU empfohlen',
          },
          {
            Punkt: 'Lokale Bereinigung',
            'Was die Quellen sagen': 'Gemma-4-Modelle ab etwa 3,1 GB (Standard E2B, etwa 4 GB Speicher empfohlen); auf dem Mac ist Apple Silicon nötig',
          },
          {
            Punkt: 'RAM',
            'Was die Quellen sagen': 'Startseite: 8 GB empfohlen; kein Minimum auf der Systemanforderungsseite',
          },
        ],
        note: 'Geschwindigkeit und Genauigkeit wurden nicht getestet, daher ist die Leistung auf Ihrer Hardware unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt unten stammt von der Website oder aus der Doku; keiner wurde getestet.**',
        ],
        items: [
          '**Lokale Transkription.** Whisper-Modelle (laut Doku 101 Sprachen), Parakeet V2 (Englisch) und V3 (25 europäische Sprachen unter macOS, 26 unter Windows und Linux) sowie Apple Speech unter macOS.',
          '**Optionale lokale Bereinigung.** Gemma-4-Modelle entfernen Füllwörter, korrigieren Zeichensetzung und formatieren Text offline über einen mitgelieferten llama.cpp-Server.',
          '**Schreibmodi und Vokabular.** Modi wie E-Mail, Notiz, Code und Meeting sowie ein eigenes Vokabular.',
          '**Cloud-Routen.** Eigene API-Schlüssel für Anbieter wie Groq, OpenAI, Deepgram, AssemblyAI, ElevenLabs, Mistral, Soniox und Google Gemini, eigene OpenAI-kompatible Endpunkte wie Ollama oder LM Studio oder HyperWhisper-Cloud-Guthaben.',
          '**Dateien und Streaming.** Dateitranskription mit Stilleerkennung und Echtzeit-Streaming.',
          '**Automatisierung.** Eine lokale API und ein MCP-Server für andere Werkzeuge.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung und Doku gibt es drei Wege: Lokale Modelle lassen das Audio auf dem Gerät, ein eigener API-Schlüssel sendet Audio direkt vom Gerät zum Anbieter, und HyperWhisper Cloud leitet Audio über die Edge-Server des Herstellers an einen Sprachanbieter.** Der Hersteller gibt an, Audio und Transkripte nicht zu speichern, mit einer Ausnahme für eine Google-Chirp-Route, bei der Audio kurz in einem Speicher-Bucket liegt.',
          'Die Desktop-Apps senden standardmäßig Absturz- und Leistungsdiagnosen an Sentry, einschließlich einer Installationskennung, und laut Erklärung lässt sich das in den Einstellungen abschalten. Lokale Modelle werden von Hugging Face geladen, das laut Doku Ihre IP-Adresse und Dateinamen erhält, aber kein Audio.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Quellcode nicht im Detail gelesen und keinen Netzwerkverkehr untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Menschen, die kostenloses Offline-Diktat** auf Mac, Windows oder Linux möchten und bereit sind, lokale Modelle zu laden.',
          '**Datenschutzbewusste Nutzer**, die das Audio auf dem Gerät halten und Cloud-Routen nur bewusst nutzen wollen.',
          '**Entwickler**, die eine lokale API, einen MCP-Server und öffentlichen Apache-2.0-Code zum Nachlesen wollen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Genauigkeit und Geschwindigkeit.** Die Startseite behauptet „5x“ schneller als Tippen, „99 %“ Genauigkeit und „unter 700 ms“ Latenz; nichts davon ist unabhängig belegt, und PromptQuorum hat keine Aufnahmen getestet.',
          '**Lizenzangaben.** Die Nutzungsbedingungen und die Apache-2.0-Aussage unterscheiden sich, und die Quellen bringen sie nicht zusammen.',
          '**Datenschutzaussagen.** Die Aussagen zu Offline-Betrieb und fehlender Speicherung wurden nicht am Code oder am Netzwerkverkehr geprüft.',
          '**Reife unter Linux.** Linux ist in der Doku als Version 1 bezeichnet, und das neueste GitHub-Release ist älter als die für macOS und Windows.',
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
            App: '[Superwhisper](/de/power-local-llm/superwhisper-review)',
            Plattformen: 'Mac, Windows, Linux, iPhone, Android',
            'Preis / Lizenz': 'Gratis-Tarif / kostenpflichtiges Pro, Closed Source',
            'Wichtigster Unterschied': 'Diktat mit Modellen auf dem Gerät und in der Cloud, mit Mobil-Apps',
          },
          {
            App: '[Whispering](/de/power-local-llm/whispering-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / AGPL-3.0',
            'Wichtigster Unterschied': 'Open-Source-Diktat mit lokalen Modellen oder einem Cloud-Dienst Ihrer Wahl',
          },
          {
            App: '[Spokenly](/de/power-local-llm/spokenly-review)',
            Plattformen: 'Mac, Windows, Linux, iPhone, Android',
            'Preis / Lizenz': 'Freemium / Closed Source',
            'Wichtigster Unterschied': 'Diktat mit kostenlosen Whisper- und Parakeet-Modellen auf dem Gerät',
          },
          {
            App: '[MacWhisper](/de/power-local-llm/macwhisper-review)',
            Plattformen: 'Mac, iPhone, iPad',
            'Preis / Lizenz': 'Freemium / proprietär',
            'Wichtigster Unterschied': 'Lokale Whisper- und Parakeet-Transkription für Dateien und Diktat auf Apple-Geräten',
          },
        ],
        note: 'Details der Wettbewerber ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen jeder App auf ihrer eigenen Seite. Keine wurde gegen HyperWhisper getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist HyperWhisper kostenlos?',
            a: 'Lokale Transkription mit allen lokalen Modellen ist laut Open-Source-Seite kostenlos und unbegrenzt. HyperWhisper Cloud ist optional und wird mit vorausbezahltem Guthaben bezahlt.',
          },
          {
            q: 'Was kostet das Cloud-Guthaben von HyperWhisper?',
            a: 'Die Nutzungsbedingungen setzen Guthaben bei 1 US-Dollar je 1.000 an und addieren eine nicht erstattbare Bearbeitungsgebühr von 6 %; Aufladungen beginnen bei 5 Dollar, und laut Startseite verfällt Guthaben nach 12 Monaten. Mit eigenem API-Schlüssel wird kein Guthaben verbraucht.',
          },
          {
            q: 'Ist HyperWhisper Open Source?',
            a: 'Die Open-Source-Seite nennt Apache-2.0 für die Desktop-Apps und das Cloud-Backend, und das GitHub-Repository trägt diese Lizenz. Die Nutzungsbedingungen weichen im Wortlaut ab; das ist keine Rechtsberatung.',
          },
          {
            q: 'Wer entwickelt HyperWhisper?',
            a: 'Die Datenschutzerklärung nennt Ray Amjad LTD, im Vereinigten Königreich eingetragen, als Anbieter und Verantwortlichen; die Website nennt Indie-Entwickler Ray Amjad als Macher.',
          },
          {
            q: 'Was ist die aktuelle Version von HyperWhisper?',
            a: 'Die GitHub-Releases führen macOS 2.53.0 (14. Dezember 2026), Windows 1.16.0 (6. Dezember 2026) und Linux 1.15.0 (22. Oktober 2026). Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'HyperWhisper ist eine aktiv veröffentlichte Diktier-App, die laut Website offline mit lokalen Modellen auf Mac, Windows und Linux transkribiert und unter Apache-2.0 kostenlos und quelloffen ist. Dagegen kostet das Cloud-Guthaben 6 % Gebühr und verfällt, Absturzberichte der Desktop-App sind standardmäßig aktiv, der Wortlaut der Nutzungsbedingungen passt nicht zur Open-Source-Aussage, und keine Aussage zu Geschwindigkeit, Genauigkeit oder Datenschutz wurde hier getestet. Probieren Sie zuerst den lokalen Modus, prüfen Sie die Sentry-Einstellung und nutzen Sie Cloud-Routen nur, wenn Sie akzeptieren, dass das Audio Ihr Gerät verlässt.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[HyperWhisper-Website](https://www.hyperwhisper.com/de) — Produktüberblick, Plattformen und Cloud-Optionen, geprüft am 26. Dezember 2026.',
          '[Open-Source-Seite](https://www.hyperwhisper.com/de/open-source) — Aussage zu Apache-2.0.',
          '[Doku: Systemanforderungen](https://www.hyperwhisper.com/docs/system-requirements) und [Modelle](https://www.hyperwhisper.com/docs/models) — Plattformgrenzen und lokale Modelle.',
          '[Datenschutzerklärung](https://www.hyperwhisper.com/de/legal/privacy-policy) und [Datenschutz-Doku](https://www.hyperwhisper.com/docs/data-privacy) — Datenfluss, Erklärung zuletzt aktualisiert am 24. November 2026.',
          '[Nutzungsbedingungen](https://www.hyperwhisper.com/de/legal/terms-of-service) — Guthaben, Gebühr und Lizenzwortlaut, zuletzt aktualisiert am 6. Oktober 2026.',
          '[GitHub-Releases](https://github.com/ray-amjad/hyperwhisper-app/releases) — macOS 2.53.0, Windows 1.16.0 und Linux 1.15.0.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Superwhisper Rezension](/de/power-local-llm/superwhisper-review) — Diktat für fünf Plattformen mit lokalen und Cloud-Modellen.',
          '[Whispering Rezension](/de/power-local-llm/whispering-review) — kostenloses Diktat unter AGPL für den Desktop.',
          '[Spokenly Rezension](/de/power-local-llm/spokenly-review) — Diktat mit kostenlosen Modellen auf dem Gerät.',
          '[MacWhisper Rezension](/de/power-local-llm/macwhisper-review) — lokale Whisper-Transkription für Apple-Geräte.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog für lokale KI.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Reseña de HyperWhisper: modo local gratis, créditos en la nube aparte',
    seoTitle: 'HyperWhisper: modo local gratis, la nube cuesta aparte',
    intro: '[HyperWhisper](https://www.hyperwhisper.com/es) es una app de dictado para macOS, Windows y Linux que, según su web, transcribe sin conexión con modelos locales Whisper y Parakeet y es gratuita y de código abierto bajo Apache-2.0. Su ruta opcional en la nube se paga con créditos prepagados que llevan una comisión de procesamiento del 6 %. Esta reseña recoge la web, la documentación, las páginas legales y las versiones de GitHub leídas el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'HyperWhisper es una app de dictado Apache-2.0 para Mac, Windows y Linux con modelos sin conexión. Los créditos en la nube suman un 6 % y caducan.',
    twitterDescription: 'Reseña de HyperWhisper: dictado gratuito y de código abierto para Mac, Windows y Linux con modelos locales. Qué cuestan los créditos opcionales y qué dudas dejan las fuentes.',
    audience: 'Personas que quieren saber qué hace HyperWhisper sin conexión, cuánto cuestan sus créditos opcionales en la nube, cómo difieren las tres plataformas en versión y qué dejan sin confirmar las fuentes.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de HyperWhisper',
    targetKeywords: [
      'reseña hyperwhisper',
      'hyperwhisper mac',
      'hyperwhisper windows',
      'hyperwhisper linux',
      'hyperwhisper créditos nube',
      'hyperwhisper código abierto',
      'hyperwhisper dictado sin conexión',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**HyperWhisper (versión 2.53.0 para macOS, publicada el 14 de diciembre de 2026) es una app de dictado cuyo modo local, según su web, funciona totalmente sin conexión, y su código es de código abierto bajo Apache-2.0 desde el 30 de junio de 2026.** La transcripción local es gratuita; solo la HyperWhisper Cloud opcional es de pago, y cada comportamiento descrito aquí es una afirmación del desarrollador.',
    quickAnswerTop: {
      es: {
        question: '¿HyperWhisper funciona sin conexión?',
        answer: 'Según su web y su documentación de privacidad, sí en modo local: el audio se queda en tu dispositivo con modelos locales Whisper, Parakeet y otros, sin internet ni clave de API. Las rutas en la nube, con tu propia clave o con HyperWhisper Cloud, envían audio a un proveedor de voz.',
        bullets: [
          'Los modelos locales que cita la documentación incluyen Whisper, Parakeet y, para la limpieza opcional, Gemma 4.',
          'La transcripción local es gratuita e ilimitada, según la página de código abierto.',
          'HyperWhisper Cloud funciona con créditos prepagados, no con suscripción.',
          'Según su política de privacidad, las apps de escritorio envían diagnósticos de fallos a Sentry salvo que lo desactives.',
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
        label: 'Antes de instalar HyperWhisper',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es HyperWhisper?',
        anchor: 'what-is-hyperwhisper',
      },
      {
        label: 'Dónde conseguirla',
        anchor: 'get-it',
      },
      {
        label: 'Qué necesitas',
        anchor: 'requirements',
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
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'HyperWhisper es una app de dictado gratuita y de código abierto para Mac, Windows y Linux que transcribe sin conexión con modelos locales y ofrece créditos de pago en la nube como opción.',
          },
          {
            type: 'plain-terms',
            text: 'Pulsas un atajo, hablas y el texto limpio se pega en el cursor; en modo local el modelo de voz se ejecuta en tu dispositivo, según el desarrollador.',
          },
        ],
        items: [
          'Mantenimiento: macOS 2.53.0 se publicó el 14 de diciembre de 2026, Windows 1.16.0 el 6 de diciembre de 2026 y Linux 1.15.0 el 22 de octubre de 2026 según las versiones de GitHub, y el repositorio tuvo commits el 24 de diciembre de 2026; no se aplica advertencia de proyecto abandonado.',
          'Licencia: la app es Apache-2.0, incluido el backend de la nube, según la página de código abierto; los Términos del servicio aún describen una licencia personal limitada.',
          'Nube: los créditos cuestan 1 US$ por 1.000, las recargas empiezan en 5 $, se añade una comisión del 6 % y los créditos caducan a los 12 meses.',
          'Desarrollador: la política de privacidad nombra a Ray Amjad LTD, constituida en el Reino Unido, como proveedor y responsable del tratamiento.',
          'Base: web, documentación, páginas legales y versiones de GitHub leídas el 26 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido HyperWhisper. Las afirmaciones sobre velocidad, precisión y privacidad de abajo son las del desarrollador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar HyperWhisper',
        content: '**El uso local es gratuito, pero los créditos de HyperWhisper Cloud llevan una comisión del 6 % no reembolsable y caducan, los informes de fallos de la app de escritorio están activados por defecto y el texto de licencia del sitio no es coherente.**',
        items: [
          'Lo que la portada no destaca: según los [Términos del servicio](https://www.hyperwhisper.com/es/legal/terms-of-service), los créditos cuestan 1 US$ por 1.000 con una comisión de procesamiento del 6 % no reembolsable añadida, y la portada indica que los créditos no usados caducan 12 meses después de la compra.',
          'Límite conocido: los [requisitos del sistema](https://www.hyperwhisper.com/docs/system-requirements) indican que la limpieza local con Gemma requiere un Mac con Apple silicon, y la app de Linux solo admite Ubuntu 22.04 o posterior y Debian 12 o posterior en amd64; el pegado automático exige pertenecer al grupo `hyperwhisper-input`.',
          'Cuidado: según la [política de privacidad](https://www.hyperwhisper.com/es/legal/privacy-policy), los diagnósticos de fallos y rendimiento van a Sentry por defecto, y con tu propia clave de API o con HyperWhisper Cloud el audio va a un proveedor de voz.',
          'Poco claro: la [página de código abierto](https://www.hyperwhisper.com/es/open-source) dice Apache-2.0, pero los Términos del servicio, actualizados el 6 de octubre de 2026, siguen concediendo una licencia personal, limitada y revocable y prohíben la ingeniería inversa; las fuentes no explican cómo encajan.',
          'Alternativas: [Superwhisper](/es/power-local-llm/superwhisper-review) como opción de código cerrado, o [Whispering](/es/power-local-llm/whispering-review) bajo AGPL-3.0.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado HyperWhisper.',
      },
      overview: {
        id: 'what-is-hyperwhisper',
        title: '¿Qué es HyperWhisper?',
        content: [
          '**HyperWhisper es una app de dictado que, según su web, escribe texto limpio donde está tu cursor, con modelos locales sin conexión o con modelos en la nube que elijas.** Su lema es “Polished text in any app.”, funciona en macOS, Windows y Linux y ofrece modos de escritura como correo, nota, código y reunión.',
          'El código es público en GitHub como ray-amjad/hyperwhisper-app bajo Apache-2.0, y la web dice que lo hace el desarrollador independiente Ray Amjad. La política de privacidad nombra a Ray Amjad LTD, constituida en el Reino Unido, como proveedor y responsable del tratamiento, y los Términos del servicio se rigen por las leyes de Inglaterra y Gales.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**HyperWhisper se descarga desde su web para macOS, Windows y Linux; en macOS también sirve Homebrew.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'Mac (macOS 14.6 o posterior, Apple silicon o Intel)',
            'Cómo conseguirla': '[página de descarga de hyperwhisper.com](https://www.hyperwhisper.com/es/download) o `brew install --cask hyperwhisper`',
          },
          {
            'Opción': 'Windows 10 u 11 (x64 o ARM64)',
            'Cómo conseguirla': '[página de descarga de hyperwhisper.com](https://www.hyperwhisper.com/es/download)',
          },
          {
            'Opción': 'Linux (Ubuntu 22.04+ o Debian 12+, amd64)',
            'Cómo conseguirla': '[página de Linux](https://www.hyperwhisper.com/es/linux) y [guía de instalación](https://www.hyperwhisper.com/docs/linux-installation)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[hyperwhisper.com](https://www.hyperwhisper.com/es)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[hyperwhisper.com/es/legal/privacy-policy](https://www.hyperwhisper.com/es/legal/privacy-policy)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirla': '[github.com/ray-amjad/hyperwhisper-app](https://github.com/ray-amjad/hyperwhisper-app)',
          },
        ],
        note: 'Versiones según las versiones de GitHub: macOS 2.53.0 (14 de diciembre de 2026), Windows 1.16.0 (6 de diciembre de 2026), Linux 1.15.0 (22 de octubre de 2026). Los créditos de la nube se cobran en dólares: las recargas empiezan en 5 $. Los precios en tu país pueden variar según impuestos locales. PromptQuorum no descargó ni ejecutó los instaladores.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**La documentación indica macOS 14.6 o posterior, Windows 10 o posterior y Ubuntu 22.04 o posterior; la página del sistema no da un mínimo de RAM y la portada recomienda 8 GB.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Mac',
            'Qué dicen las fuentes': 'macOS 14.6 (Sonoma) o posterior, Apple silicon o Intel; Whisper y Parakeet locales usan la GPU y el Neural Engine en Apple silicon, Intel usa la CPU; unos 200 MB para la app más 78 MB a 3,1 GB por modelo local',
          },
          {
            Elemento: 'Windows',
            'Qué dicen las fuentes': 'Windows 10 o posterior (se recomienda 11), x64 o ARM64 con instaladores distintos; incluye .NET 10 Desktop Runtime; unos 300 MB más modelos; una GPU DirectX 11 acelera los modelos locales',
          },
          {
            Elemento: 'Linux',
            'Qué dicen las fuentes': 'Ubuntu 22.04 o posterior o Debian 12 o posterior, solo amd64, glibc 2.35 o posterior, GNOME o KDE Plasma; se recomienda una GPU con Vulkan para Whisper',
          },
          {
            Elemento: 'Limpieza local',
            'Qué dicen las fuentes': 'Modelos Gemma 4 desde unos 3,1 GB (por defecto E2B, se recomiendan unos 4 GB de memoria); en Mac requieren Apple silicon',
          },
          {
            Elemento: 'RAM',
            'Qué dicen las fuentes': 'Portada: 8 GB recomendados; sin mínimo en la página de requisitos',
          },
        ],
        note: 'No se probaron velocidad ni precisión, así que el rendimiento en tu equipo es desconocido.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada elemento de abajo procede de la web o de la documentación; ninguno se ha probado.**',
        ],
        items: [
          '**Transcripción local.** Modelos Whisper (101 idiomas según la documentación), Parakeet V2 (inglés) y V3 (25 idiomas europeos en macOS, 26 en Windows y Linux) y Apple Speech en macOS.',
          '**Limpieza local opcional.** Los modelos Gemma 4 quitan muletillas, corrigen la puntuación y dan formato al texto sin conexión mediante un servidor llama.cpp incluido.',
          '**Modos de escritura y vocabulario.** Modos como correo, nota, código y reunión, más un vocabulario personalizado.',
          '**Rutas en la nube.** Tus propias claves de API para proveedores como Groq, OpenAI, Deepgram, AssemblyAI, ElevenLabs, Mistral, Soniox y Google Gemini, endpoints compatibles con OpenAI como Ollama o LM Studio, o créditos de HyperWhisper Cloud.',
          '**Archivos y streaming.** Transcripción de archivos con detección de silencios y streaming en tiempo real.',
          '**Automatización.** Una API local y un servidor MCP para otras herramientas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según su política de privacidad y su documentación, HyperWhisper tiene tres vías: los modelos locales dejan el audio en tu dispositivo, tu propia clave de API envía el audio directamente al proveedor y HyperWhisper Cloud lo enruta por los servidores perimetrales del desarrollador hasta un proveedor de voz.** El desarrollador afirma no almacenar audio ni transcripciones, con una excepción para una ruta de Google Chirp, en la que el audio permanece brevemente en un bucket de almacenamiento.',
          'Las apps de escritorio envían por defecto diagnósticos de fallos y rendimiento a Sentry, con un identificador de instalación, y la política dice que puedes desactivarlo en Ajustes. Los modelos locales se descargan de Hugging Face, que según la documentación recibe tu dirección IP y los nombres de archivo, pero no audio.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del desarrollador, no resultados de una auditoría. PromptQuorum no ha leído el código fuente en profundidad ni ha inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Personas que quieren dictado gratuito sin conexión** en Mac, Windows o Linux y no les importa descargar modelos locales.',
          '**Usuarios atentos a la privacidad** que quieren mantener el audio en el dispositivo y usar las rutas en la nube solo a propósito.',
          '**Desarrolladores** que quieren una API local, un servidor MCP y código Apache-2.0 público que leer.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión y velocidad.** La portada afirma “5x” más rápido que teclear, “99 %” de precisión y “menos de 700 ms” de latencia; nada de eso está verificado de forma independiente y PromptQuorum no probó grabaciones.',
          '**Texto de licencia.** Los Términos del servicio y la afirmación Apache-2.0 difieren, y las fuentes no los concilian.',
          '**Afirmaciones de privacidad.** Lo de funcionar sin conexión y no almacenar datos no se comprobó con el código ni con el tráfico de red.',
          '**Madurez en Linux.** La documentación llama a Linux versión 1, y su última versión en GitHub es anterior a las de macOS y Windows.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Precio / licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            App: '[Superwhisper](/es/power-local-llm/superwhisper-review)',
            Plataformas: 'Mac, Windows, Linux, iPhone, Android',
            'Precio / licencia': 'Plan gratuito / Pro de pago, código cerrado',
            'Diferencia clave': 'Dictado con modelos en el dispositivo y en la nube, con apps móviles',
          },
          {
            App: '[Whispering](/es/power-local-llm/whispering-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia clave': 'Dictado de código abierto con modelos locales o un servicio en la nube a tu elección',
          },
          {
            App: '[Spokenly](/es/power-local-llm/spokenly-review)',
            Plataformas: 'Mac, Windows, Linux, iPhone, Android',
            'Precio / licencia': 'Freemium / código cerrado',
            'Diferencia clave': 'Dictado con modelos Whisper y Parakeet gratuitos en el dispositivo',
          },
          {
            App: '[MacWhisper](/es/power-local-llm/macwhisper-review)',
            Plataformas: 'Mac, iPhone, iPad',
            'Precio / licencia': 'Freemium / propietario',
            'Diferencia clave': 'Transcripción local con Whisper y Parakeet para archivos y dictado en dispositivos Apple',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas de cada app en su propia ficha. Ninguna se probó frente a HyperWhisper.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿HyperWhisper es gratis?',
            a: 'La transcripción local con todos los modelos locales es gratuita e ilimitada, según la página de código abierto. HyperWhisper Cloud es opcional y se paga con créditos prepagados.',
          },
          {
            q: '¿Cuánto cuestan los créditos de HyperWhisper Cloud?',
            a: 'Los Términos del servicio fijan los créditos en 1 US$ por 1.000 y añaden una comisión de procesamiento del 6 % no reembolsable; las recargas empiezan en 5 $ y, según la portada, los créditos caducan a los 12 meses. Con tu propia clave de API no se gastan créditos.',
          },
          {
            q: '¿HyperWhisper es de código abierto?',
            a: 'La página de código abierto dice que las apps de escritorio y el backend de la nube están bajo Apache-2.0, y el repositorio de GitHub lleva esa licencia. El texto de los Términos del servicio difiere; esto no es asesoramiento legal.',
          },
          {
            q: '¿Quién desarrolla HyperWhisper?',
            a: 'La política de privacidad nombra a Ray Amjad LTD, constituida en el Reino Unido, como proveedor y responsable del tratamiento; la web dice que lo hace el desarrollador independiente Ray Amjad.',
          },
          {
            q: '¿Cuál es la última versión de HyperWhisper?',
            a: 'Las versiones de GitHub indican macOS 2.53.0 (14 de diciembre de 2026), Windows 1.16.0 (6 de diciembre de 2026) y Linux 1.15.0 (22 de octubre de 2026). Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'HyperWhisper es una app de dictado con lanzamientos activos que, según su web, transcribe sin conexión con modelos locales en Mac, Windows y Linux y es gratuita y de código abierto bajo Apache-2.0. En contra, sus créditos en la nube suman un 6 % y caducan, los informes de fallos de escritorio están activados por defecto, el texto de los Términos del servicio no coincide con la afirmación de código abierto y aquí no se probó ninguna afirmación de velocidad, precisión o privacidad. Prueba primero el modo local, revisa el ajuste de Sentry y usa las rutas en la nube solo si aceptas que el audio salga de tu dispositivo.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de HyperWhisper](https://www.hyperwhisper.com/es) — resumen del producto, plataformas y opciones en la nube, consultado el 26 de diciembre de 2026.',
          '[Página de código abierto](https://www.hyperwhisper.com/es/open-source) — afirmación Apache-2.0.',
          '[Documentación: requisitos del sistema](https://www.hyperwhisper.com/docs/system-requirements) y [modelos](https://www.hyperwhisper.com/docs/models) — límites por plataforma y modelos locales.',
          '[Política de privacidad](https://www.hyperwhisper.com/es/legal/privacy-policy) y [documentación de privacidad](https://www.hyperwhisper.com/docs/data-privacy) — flujo de datos, política actualizada el 24 de noviembre de 2026.',
          '[Términos del servicio](https://www.hyperwhisper.com/es/legal/terms-of-service) — créditos, comisión y texto de licencia, actualizados el 6 de octubre de 2026.',
          '[Versiones de GitHub](https://github.com/ray-amjad/hyperwhisper-app/releases) — macOS 2.53.0, Windows 1.16.0 y Linux 1.15.0.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Superwhisper](/es/power-local-llm/superwhisper-review) — dictado para cinco plataformas con modelos locales y en la nube.',
          '[Reseña de Whispering](/es/power-local-llm/whispering-review) — dictado gratuito con licencia AGPL para escritorio.',
          '[Reseña de Spokenly](/es/power-local-llm/spokenly-review) — dictado con modelos gratuitos en el dispositivo.',
          '[Reseña de MacWhisper](/es/power-local-llm/macwhisper-review) — transcripción local con Whisper para dispositivos Apple.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Avis sur HyperWhisper : mode local gratuit, crédits cloud en plus',
    seoTitle: 'HyperWhisper : mode local gratuit, cloud en supplément',
    intro: '[HyperWhisper](https://www.hyperwhisper.com/fr) est une appli de dictée pour macOS, Windows et Linux qui, selon son site, transcrit hors ligne avec des modèles locaux Whisper et Parakeet et est gratuite et open source sous Apache-2.0. Sa voie cloud facultative se paie avec des crédits prépayés assortis de 6 % de frais de traitement. Cet avis reprend le site, la documentation, les pages juridiques et les versions GitHub lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'HyperWhisper est une appli de dictée Apache-2.0 pour Mac, Windows et Linux avec modèles hors ligne. Crédits cloud : 6 % de frais, expiration.',
    twitterDescription: 'Avis HyperWhisper : dictée gratuite et open source pour Mac, Windows et Linux avec modèles locaux. Ce que coûtent les crédits cloud facultatifs et ce que les sources laissent ouvert.',
    audience: 'Les personnes qui veulent savoir ce que HyperWhisper fait hors ligne, ce que coûtent ses crédits cloud facultatifs, comment les trois plateformes diffèrent en version et ce que les sources laissent sans confirmation.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis HyperWhisper',
    targetKeywords: [
      'avis hyperwhisper',
      'hyperwhisper mac',
      'hyperwhisper windows',
      'hyperwhisper linux',
      'hyperwhisper crédits cloud',
      'hyperwhisper open source',
      'hyperwhisper dictée hors ligne',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**HyperWhisper (version 2.53.0 pour macOS, publiée le 14 décembre 2026) est une appli de dictée dont le mode local, selon son site, fonctionne entièrement hors ligne, et son code est open source sous Apache-2.0 depuis le 30 juin 2026.** La transcription locale est gratuite ; seul HyperWhisper Cloud, facultatif, est payant, et chaque comportement décrit ici est une déclaration de l’éditeur.',
    quickAnswerTop: {
      fr: {
        question: 'HyperWhisper fonctionne-t-il hors ligne ?',
        answer: 'Selon son site et sa documentation de confidentialité, oui en mode local : l’audio reste sur votre appareil avec des modèles locaux Whisper, Parakeet et d’autres, sans internet ni clé d’API. Les voies cloud, avec votre propre clé ou HyperWhisper Cloud, envoient l’audio à un fournisseur vocal.',
        bullets: [
          'Les modèles locaux cités par la documentation incluent Whisper, Parakeet et, pour le nettoyage facultatif, Gemma 4.',
          'La transcription locale est gratuite et illimitée, selon la page open source.',
          'HyperWhisper Cloud fonctionne avec des crédits prépayés, pas avec un abonnement.',
          'Selon sa politique de confidentialité, les applis de bureau envoient des diagnostics de plantage à Sentry sauf si vous le désactivez.',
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
        label: 'Avant d’installer HyperWhisper',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que HyperWhisper ?',
        anchor: 'what-is-hyperwhisper',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce qu’il vous faut',
        anchor: 'requirements',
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
        label: 'Lectures associées',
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
            text: 'HyperWhisper est une appli de dictée gratuite et open source pour Mac, Windows et Linux qui transcrit hors ligne avec des modèles locaux et propose des crédits cloud payants en option.',
          },
          {
            type: 'plain-terms',
            text: 'Vous appuyez sur un raccourci, vous parlez, et le texte nettoyé se colle au curseur ; en mode local, le modèle vocal tourne sur votre appareil, selon l’éditeur.',
          },
        ],
        items: [
          'Maintenance : macOS 2.53.0 est sorti le 14 décembre 2026, Windows 1.16.0 le 6 décembre 2026 et Linux 1.15.0 le 22 octobre 2026 d’après les versions GitHub, et le dépôt a reçu des commits le 24 décembre 2026 ; aucun avertissement de projet abandonné ne s’applique.',
          'Licence : l’appli est sous Apache-2.0, backend cloud compris, selon la page open source ; les conditions d’utilisation décrivent encore une licence personnelle limitée.',
          'Cloud : les crédits coûtent 1 US$ pour 1 000, les recharges commencent à 5 $, 6 % de frais de traitement s’ajoutent et les crédits expirent au bout de 12 mois.',
          'Éditeur : la politique de confidentialité nomme Ray Amjad LTD, constituée au Royaume-Uni, comme fournisseur et responsable du traitement.',
          'Base : site, documentation, pages juridiques et versions GitHub lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré HyperWhisper. Les affirmations sur la vitesse, la précision et la confidentialité ci-dessous sont celles de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer HyperWhisper',
        content: '**L’usage local est gratuit, mais les crédits HyperWhisper Cloud portent 6 % de frais non remboursables et expirent, les rapports de plantage de l’appli de bureau sont activés par défaut et le texte de licence du site n’est pas cohérent.**',
        items: [
          'Ce que la page d’accueil ne met pas en avant : selon les [conditions d’utilisation](https://www.hyperwhisper.com/fr/legal/terms-of-service), les crédits coûtent 1 US$ pour 1 000 avec 6 % de frais de traitement non remboursables en plus, et la page d’accueil indique que les crédits non utilisés expirent 12 mois après l’achat.',
          'Limite connue : la [configuration requise](https://www.hyperwhisper.com/docs/system-requirements) indique que le nettoyage local avec Gemma exige un Mac Apple silicon, et l’appli Linux ne prend en charge qu’Ubuntu 22.04 ou plus récent et Debian 12 ou plus récent en amd64 ; le collage automatique exige l’appartenance au groupe `hyperwhisper-input`.',
          'Attention : selon la [politique de confidentialité](https://www.hyperwhisper.com/fr/legal/privacy-policy), les diagnostics de plantage et de performance vont à Sentry par défaut, et avec votre propre clé d’API ou HyperWhisper Cloud l’audio va à un fournisseur vocal.',
          'Flou : la [page open source](https://www.hyperwhisper.com/fr/open-source) dit Apache-2.0, mais les conditions d’utilisation, mises à jour le 6 octobre 2026, accordent encore une licence personnelle, limitée et révocable et interdisent la rétro-ingénierie ; les sources n’expliquent pas comment les deux s’accordent.',
          'Alternatives : [Superwhisper](/fr/power-local-llm/superwhisper-review), option à code fermé, ou [Whispering](/fr/power-local-llm/whispering-review) sous AGPL-3.0.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé HyperWhisper.',
      },
      overview: {
        id: 'what-is-hyperwhisper',
        title: 'Qu’est-ce que HyperWhisper ?',
        content: [
          '**HyperWhisper est une appli de dictée qui, selon son site, saisit un texte nettoyé là où se trouve votre curseur, avec des modèles locaux hors ligne ou des modèles cloud de votre choix.** Sa devise est « Polished text in any app. », elle fonctionne sous macOS, Windows et Linux et propose des modes d’écriture comme e-mail, note, code et réunion.',
          'Le code est public sur GitHub sous le nom ray-amjad/hyperwhisper-app, sous Apache-2.0, et le site dit qu’il est conçu par le développeur indépendant Ray Amjad. La politique de confidentialité nomme Ray Amjad LTD, constituée au Royaume-Uni, comme fournisseur et responsable du traitement, et les conditions d’utilisation relèvent du droit d’Angleterre et du pays de Galles.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**HyperWhisper se télécharge depuis son site pour macOS, Windows et Linux ; sous macOS, Homebrew convient aussi.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Mac (macOS 14.6 ou plus récent, Apple silicon ou Intel)',
            'Comment l’obtenir': '[page de téléchargement de hyperwhisper.com](https://www.hyperwhisper.com/fr/download) ou `brew install --cask hyperwhisper`',
          },
          {
            Option: 'Windows 10 ou 11 (x64 ou ARM64)',
            'Comment l’obtenir': '[page de téléchargement de hyperwhisper.com](https://www.hyperwhisper.com/fr/download)',
          },
          {
            Option: 'Linux (Ubuntu 22.04+ ou Debian 12+, amd64)',
            'Comment l’obtenir': '[page Linux](https://www.hyperwhisper.com/fr/linux) et [guide d’installation](https://www.hyperwhisper.com/docs/linux-installation)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[hyperwhisper.com](https://www.hyperwhisper.com/fr)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[hyperwhisper.com/fr/legal/privacy-policy](https://www.hyperwhisper.com/fr/legal/privacy-policy)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/ray-amjad/hyperwhisper-app](https://github.com/ray-amjad/hyperwhisper-app)',
          },
        ],
        note: 'Versions d’après les versions GitHub : macOS 2.53.0 (14 décembre 2026), Windows 1.16.0 (6 décembre 2026), Linux 1.15.0 (22 octobre 2026). Les crédits cloud sont facturés en dollars : les recharges commencent à 5 $. Prix en dollars US ; les prix en France peuvent varier. PromptQuorum n’a ni téléchargé ni exécuté les installeurs.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**La documentation indique macOS 14.6 ou plus récent, Windows 10 ou plus récent et Ubuntu 22.04 ou plus récent ; la page système ne donne aucun minimum de RAM et la page d’accueil recommande 8 Go.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Mac',
            'Ce que disent les sources': 'macOS 14.6 (Sonoma) ou plus récent, Apple silicon ou Intel ; Whisper et Parakeet locaux utilisent le GPU et le Neural Engine sur Apple silicon, Intel utilise le CPU ; environ 200 Mo pour l’appli plus 78 Mo à 3,1 Go par modèle local',
          },
          {
            'Élément': 'Windows',
            'Ce que disent les sources': 'Windows 10 ou plus récent (11 recommandé), x64 ou ARM64 avec installeurs distincts ; .NET 10 Desktop Runtime inclus ; environ 300 Mo plus les modèles ; un GPU DirectX 11 accélère les modèles locaux',
          },
          {
            'Élément': 'Linux',
            'Ce que disent les sources': 'Ubuntu 22.04 ou plus récent ou Debian 12 ou plus récent, amd64 uniquement, glibc 2.35 ou plus récent, GNOME ou KDE Plasma ; un GPU Vulkan est recommandé pour Whisper',
          },
          {
            'Élément': 'Nettoyage local',
            'Ce que disent les sources': 'Modèles Gemma 4 à partir d’environ 3,1 Go (E2B par défaut, environ 4 Go de mémoire recommandés) ; sur Mac, Apple silicon requis',
          },
          {
            'Élément': 'RAM',
            'Ce que disent les sources': 'Page d’accueil : 8 Go recommandés ; aucun minimum sur la page de configuration requise',
          },
        ],
        note: 'La vitesse et la précision n’ont pas été testées, donc les performances sur votre matériel sont inconnues.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point ci-dessous vient du site ou de la documentation ; aucun n’a été testé.**',
        ],
        items: [
          '**Transcription locale.** Modèles Whisper (101 langues selon la documentation), Parakeet V2 (anglais) et V3 (25 langues européennes sous macOS, 26 sous Windows et Linux) et Apple Speech sous macOS.',
          '**Nettoyage local facultatif.** Les modèles Gemma 4 suppriment les mots parasites, corrigent la ponctuation et mettent en forme le texte hors ligne via un serveur llama.cpp intégré.',
          '**Modes d’écriture et vocabulaire.** Des modes comme e-mail, note, code et réunion, plus un vocabulaire personnalisé.',
          '**Voies cloud.** Vos propres clés d’API pour des fournisseurs comme Groq, OpenAI, Deepgram, AssemblyAI, ElevenLabs, Mistral, Soniox et Google Gemini, des points d’accès compatibles OpenAI comme Ollama ou LM Studio, ou des crédits HyperWhisper Cloud.',
          '**Fichiers et streaming.** Transcription de fichiers avec détection du silence et streaming en temps réel.',
          '**Automatisation.** Une API locale et un serveur MCP pour d’autres outils.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon sa politique de confidentialité et sa documentation, HyperWhisper offre trois voies : les modèles locaux laissent l’audio sur votre appareil, votre propre clé d’API envoie l’audio directement au fournisseur et HyperWhisper Cloud le fait passer par les serveurs périphériques de l’éditeur jusqu’à un fournisseur vocal.** L’éditeur affirme ne stocker ni audio ni transcriptions, avec une exception pour une voie Google Chirp où l’audio séjourne brièvement dans un bucket de stockage.',
          'Les applis de bureau envoient par défaut des diagnostics de plantage et de performance à Sentry, avec un identifiant d’installation, et la politique dit que vous pouvez le désactiver dans les réglages. Les modèles locaux sont téléchargés depuis Hugging Face, qui reçoit selon la documentation votre adresse IP et des noms de fichiers, mais aucun audio.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a pas lu le code source en profondeur ni inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les personnes qui veulent une dictée gratuite hors ligne** sur Mac, Windows ou Linux et acceptent de télécharger des modèles locaux.',
          '**Les utilisateurs attentifs à la confidentialité** qui veulent garder l’audio sur l’appareil et n’utiliser les voies cloud que volontairement.',
          '**Les développeurs** qui veulent une API locale, un serveur MCP et un code Apache-2.0 public à lire.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision et vitesse.** La page d’accueil revendique « 5x » plus rapide que la frappe, « 99 % » de précision et « moins de 700 ms » de latence ; rien n’est vérifié de façon indépendante et PromptQuorum n’a testé aucun enregistrement.',
          '**Texte de licence.** Les conditions d’utilisation et la mention Apache-2.0 diffèrent, et les sources ne les concilient pas.',
          '**Déclarations de confidentialité.** Le fonctionnement hors ligne et l’absence de stockage n’ont pas été vérifiés dans le code ni dans le trafic réseau.',
          '**Maturité sous Linux.** La documentation parle de Linux version 1, et sa dernière version GitHub est plus ancienne que celles de macOS et Windows.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Appli',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Appli: '[Superwhisper](/fr/power-local-llm/superwhisper-review)',
            Plateformes: 'Mac, Windows, Linux, iPhone, Android',
            'Prix / licence': 'Offre gratuite / Pro payant, code fermé',
            'Différence principale': 'Dictée avec modèles sur l’appareil et cloud, avec applis mobiles',
          },
          {
            Appli: '[Whispering](/fr/power-local-llm/whispering-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence principale': 'Dictée open source avec modèles locaux ou service cloud de votre choix',
          },
          {
            Appli: '[Spokenly](/fr/power-local-llm/spokenly-review)',
            Plateformes: 'Mac, Windows, Linux, iPhone, Android',
            'Prix / licence': 'Freemium / code fermé',
            'Différence principale': 'Dictée avec modèles Whisper et Parakeet gratuits sur l’appareil',
          },
          {
            Appli: '[MacWhisper](/fr/power-local-llm/macwhisper-review)',
            Plateformes: 'Mac, iPhone, iPad',
            'Prix / licence': 'Freemium / propriétaire',
            'Différence principale': 'Transcription locale Whisper et Parakeet pour fichiers et dictée sur appareils Apple',
          },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez le prix, la licence et les plateformes de chaque appli sur sa propre fiche. Aucune n’a été testée face à HyperWhisper.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'HyperWhisper est-il gratuit ?',
            a: 'La transcription locale avec tous les modèles locaux est gratuite et illimitée, selon la page open source. HyperWhisper Cloud est facultatif et se paie avec des crédits prépayés.',
          },
          {
            q: 'Combien coûtent les crédits HyperWhisper Cloud ?',
            a: 'Les conditions d’utilisation fixent les crédits à 1 US$ pour 1 000 et ajoutent 6 % de frais de traitement non remboursables ; les recharges commencent à 5 $ et, selon la page d’accueil, les crédits expirent au bout de 12 mois. Avec votre propre clé d’API, aucun crédit n’est consommé.',
          },
          {
            q: 'HyperWhisper est-il open source ?',
            a: 'La page open source indique Apache-2.0 pour les applis de bureau et le backend cloud, et le dépôt GitHub porte cette licence. Le texte des conditions d’utilisation diffère ; ceci ne constitue pas un conseil juridique.',
          },
          {
            q: 'Qui édite HyperWhisper ?',
            a: 'La politique de confidentialité nomme Ray Amjad LTD, constituée au Royaume-Uni, comme fournisseur et responsable du traitement ; le site dit qu’il est conçu par le développeur indépendant Ray Amjad.',
          },
          {
            q: 'Quelle est la dernière version de HyperWhisper ?',
            a: 'Les versions GitHub indiquent macOS 2.53.0 (14 décembre 2026), Windows 1.16.0 (6 décembre 2026) et Linux 1.15.0 (22 octobre 2026). Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'HyperWhisper est une appli de dictée aux publications actives qui, selon son site, transcrit hors ligne avec des modèles locaux sur Mac, Windows et Linux et est gratuite et open source sous Apache-2.0. En revanche, ses crédits cloud ajoutent 6 % de frais et expirent, les rapports de plantage de bureau sont activés par défaut, le texte des conditions d’utilisation ne correspond pas à la mention open source et aucune affirmation de vitesse, de précision ou de confidentialité n’a été testée ici. Essayez d’abord le mode local, vérifiez le réglage Sentry et n’utilisez les voies cloud que si vous acceptez que l’audio quitte votre appareil.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de HyperWhisper](https://www.hyperwhisper.com/fr) — présentation du produit, plateformes et options cloud, consulté le 26 décembre 2026.',
          '[Page open source](https://www.hyperwhisper.com/fr/open-source) — mention Apache-2.0.',
          '[Documentation : configuration requise](https://www.hyperwhisper.com/docs/system-requirements) et [modèles](https://www.hyperwhisper.com/docs/models) — limites par plateforme et modèles locaux.',
          '[Politique de confidentialité](https://www.hyperwhisper.com/fr/legal/privacy-policy) et [documentation de confidentialité](https://www.hyperwhisper.com/docs/data-privacy) — flux de données, politique mise à jour le 24 novembre 2026.',
          '[Conditions d’utilisation](https://www.hyperwhisper.com/fr/legal/terms-of-service) — crédits, frais et texte de licence, mis à jour le 6 octobre 2026.',
          '[Versions GitHub](https://github.com/ray-amjad/hyperwhisper-app/releases) — macOS 2.53.0, Windows 1.16.0 et Linux 1.15.0.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis Superwhisper](/fr/power-local-llm/superwhisper-review) — dictée pour cinq plateformes avec modèles locaux et cloud.',
          '[Avis Whispering](/fr/power-local-llm/whispering-review) — dictée gratuite sous AGPL pour ordinateur.',
          '[Avis Spokenly](/fr/power-local-llm/spokenly-review) — dictée avec modèles gratuits sur l’appareil.',
          '[Avis MacWhisper](/fr/power-local-llm/macwhisper-review) — transcription locale Whisper pour appareils Apple.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'HyperWhisperレビュー：ローカルは無料、クラウドは別料金',
    seoTitle: 'HyperWhisperレビュー：ローカルは無料、クラウドは別料金',
    intro: '[HyperWhisper](https://www.hyperwhisper.com/ja)はmacOS、Windows、Linux向けの音声入力アプリで、公式サイトによるとローカルのWhisperとParakeetモデルでオフライン文字起こしができ、Apache-2.0で無料のオープンソースです。任意のクラウド経路は、6%の手数料がかかるプリペイドのクレジットで支払います。本レビューは2026年12月26日に確認した公式サイト、ドキュメント、法的ページ、GitHubのリリースに基づいており、PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'HyperWhisperはオフラインモデルで動くApache-2.0の音声入力アプリ（Mac・Windows・Linux）。任意のクラウドクレジットは手数料6%で有効期限があります。',
    twitterDescription: 'HyperWhisperレビュー：ローカルモデルで動く無料のオープンソース音声入力（Mac・Windows・Linux）。任意のクラウドクレジットの費用と、情報源が曖昧にしている点を整理します。',
    audience: 'HyperWhisperがオフラインで何をするか、任意のクラウドクレジットにいくらかかるか、3つのプラットフォームでバージョンがどう違うか、情報源で確認できなかった点は何かを知りたい人。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'HyperWhisper レビュー',
    targetKeywords: [
      'hyperwhisper レビュー',
      'hyperwhisper mac',
      'hyperwhisper windows',
      'hyperwhisper linux',
      'hyperwhisper クラウドクレジット',
      'hyperwhisper オープンソース',
      'hyperwhisper オフライン 音声入力',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**HyperWhisper（macOS版2.53.0、2026年12月14日公開）は、公式サイトによるとローカルモードが完全にオフラインで動作する音声入力アプリで、コードは2026年6月30日からApache-2.0のオープンソースです。** ローカルの文字起こしは無料で、有料なのは任意のHyperWhisper Cloudだけです。ここで述べる動作はすべて開発元の主張です。',
    quickAnswerTop: {
      ja: {
        question: 'HyperWhisperはオフラインで動きますか？',
        answer: '公式サイトとプライバシー関連ドキュメントによると、ローカルモードではWhisperやParakeetなどのローカルモデルで音声は端末内にとどまり、インターネットもAPIキーも不要です。自分のAPIキーでもHyperWhisper Cloudでも、クラウド経路では音声が音声認識事業者に送られます。',
        bullets: [
          'ドキュメントが挙げるローカルモデルには、Whisper、Parakeet、任意のテキスト整形用のGemma 4があります。',
          'オープンソースのページによると、ローカルの文字起こしは無料で無制限です。',
          'HyperWhisper Cloudはサブスクリプションではなくプリペイドのクレジット制です。',
          'プライバシーポリシーによると、デスクトップアプリはオフにしない限りクラッシュ診断をSentryに送ります。',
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
        label: 'HyperWhisperをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'HyperWhisperとは？',
        anchor: 'what-is-hyperwhisper',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '必要な環境',
        anchor: 'requirements',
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
        label: '確認できなかった点',
        anchor: 'who-should-not-use',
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
        label: '総評',
        anchor: 'verdict',
      },
      {
        label: '情報源',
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
            text: 'HyperWhisperはMac、Windows、Linux向けの無料のオープンソース音声入力アプリで、ローカルモデルでオフライン文字起こしし、有料のクラウドクレジットは任意です。',
          },
          {
            type: 'plain-terms',
            text: 'ショートカットを押して話すと、整えられたテキストがカーソル位置に貼り付けられます。開発元によると、ローカルモードでは音声モデルが自分の端末で動きます。',
          },
        ],
        items: [
          'メンテナンス：GitHubのリリースによるとmacOS 2.53.0は2026年12月14日、Windows 1.16.0は2026年12月6日、Linux 1.15.0は2026年10月22日に公開され、リポジトリには2026年12月24日のコミットがありました。放置プロジェクトの警告は該当しません。',
          'ライセンス：オープンソースのページによると、アプリはクラウドのバックエンドを含めてApache-2.0です。一方、利用規約のページは今も限定的な個人ライセンスを説明しています。',
          'クラウド：クレジットは1,000クレジットあたり1米ドル、チャージは5ドルから、6%の手数料が加わり、クレジットは12か月で失効します。',
          '開発元：プライバシーポリシーは英国で設立されたRay Amjad LTDを提供者かつデータ管理者としています。',
          '根拠：2026年12月26日に確認した公式サイト、ドキュメント、法的ページ、GitHubのリリース。実機での検証はしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはHyperWhisperをインストール、実行、計測していません。以下の速度、精度、プライバシーに関する記述は開発元の主張です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'HyperWhisperをインストールする前に',
        content: '**ローカル利用は無料ですが、HyperWhisper Cloudのクレジットには返金不可の6%手数料があり失効します。デスクトップ版のクラッシュレポートは初期状態でオンで、サイトのライセンス表記も一貫していません。**',
        items: [
          'トップページが前面に出していないこと：[利用規約](https://www.hyperwhisper.com/ja/legal/terms-of-service)によると、クレジットは1,000クレジットあたり1米ドルに返金不可の6%の手数料が加わり、トップページは未使用のクレジットが購入から12か月で失効すると述べています。',
          '既知の制限：[システム要件](https://www.hyperwhisper.com/docs/system-requirements)によると、ローカルのGemmaによる整形にはApple siliconのMacが必要で、Linux版はamd64のUbuntu 22.04以降とDebian 12以降のみ対応です。自動貼り付けには`hyperwhisper-input`グループへの所属が必要です。',
          '注意：[プライバシーポリシー](https://www.hyperwhisper.com/ja/legal/privacy-policy)によると、クラッシュとパフォーマンスの診断は初期状態でSentryに送られ、自分のAPIキーまたはHyperWhisper Cloudを使うと音声は音声認識事業者に送られます。',
          '不明点：[オープンソースのページ](https://www.hyperwhisper.com/ja/open-source)はApache-2.0としていますが、2026年10月6日更新の利用規約は今も限定的で取り消し可能な個人ライセンスを付与し、リバースエンジニアリングを禁じています。両者がどう両立するかを情報源は説明していません。',
          '代替：クローズドソースの[Superwhisper](/ja/power-local-llm/superwhisper-review)、またはAGPL-3.0の[Whispering](/ja/power-local-llm/whispering-review)。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはHyperWhisperをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-hyperwhisper',
        title: 'HyperWhisperとは？',
        content: [
          '**HyperWhisperは、公式サイトによるとカーソル位置に整えたテキストを入力する音声入力アプリで、ローカルモデルによるオフライン動作も、選んだクラウドモデルの利用もできます。** キャッチコピーは「Polished text in any app.」で、macOS、Windows、Linuxで動作し、メール、メモ、コード、会議などの文章モードがあります。',
          'コードはGitHubのray-amjad/hyperwhisper-appとしてApache-2.0で公開されており、公式サイトは個人開発者のRay Amjadが作っていると述べています。プライバシーポリシーは英国で設立されたRay Amjad LTDを提供者かつデータ管理者とし、利用規約にはイングランド・ウェールズ法が適用されます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**HyperWhisperは公式サイトからmacOS、Windows、Linux向けにダウンロードします。macOSではHomebrewも使えます。**',
        ],
        columns: [
          '方法',
          '入手方法',
        ],
        rows: [
          {
            '方法': 'Mac（macOS 14.6以降、Apple siliconまたはIntel）',
            '入手方法': '[hyperwhisper.comのダウンロードページ](https://www.hyperwhisper.com/ja/download)または`brew install --cask hyperwhisper`',
          },
          {
            '方法': 'Windows 10/11（x64またはARM64）',
            '入手方法': '[hyperwhisper.comのダウンロードページ](https://www.hyperwhisper.com/ja/download)',
          },
          {
            '方法': 'Linux（Ubuntu 22.04以降／Debian 12以降、amd64）',
            '入手方法': '[Linuxのページ](https://www.hyperwhisper.com/ja/linux)と[インストールガイド](https://www.hyperwhisper.com/docs/linux-installation)',
          },
          {
            '方法': '公式サイト',
            '入手方法': '[hyperwhisper.com](https://www.hyperwhisper.com/ja)',
          },
          {
            '方法': 'プライバシーポリシー',
            '入手方法': '[hyperwhisper.com/ja/legal/privacy-policy](https://www.hyperwhisper.com/ja/legal/privacy-policy)',
          },
          {
            '方法': 'ソースコード',
            '入手方法': '[github.com/ray-amjad/hyperwhisper-app](https://github.com/ray-amjad/hyperwhisper-app)',
          },
        ],
        note: 'GitHubのリリースによるバージョン：macOS 2.53.0（2026年12月14日）、Windows 1.16.0（2026年12月6日）、Linux 1.15.0（2026年10月22日）。クラウドのクレジットは米ドル建てで、チャージは5ドルからです。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。PromptQuorumはインストーラーをダウンロードも実行もしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**ドキュメントはmacOS 14.6以降、Windows 10以降、Ubuntu 22.04以降を挙げています。システムのページにRAMの最低値はなく、トップページは8GBを推奨しています。**',
        ],
        columns: [
          '項目',
          '情報源の記述',
        ],
        rows: [
          {
            '項目': 'Mac',
            '情報源の記述': 'macOS 14.6（Sonoma）以降、Apple siliconまたはIntel。Apple siliconではローカルのWhisperとParakeetがGPUとNeural Engineを使い、IntelはCPUを使います。アプリ本体は約200MBで、ローカルモデルは1つあたり78MB〜3.1GB',
          },
          {
            '項目': 'Windows',
            '情報源の記述': 'Windows 10以降（11を推奨）、x64またはARM64（インストーラーは別）。.NET 10 Desktop Runtime同梱。約300MBとモデル。DirectX 11対応GPUでローカルモデルが高速化',
          },
          {
            '項目': 'Linux',
            '情報源の記述': 'Ubuntu 22.04以降またはDebian 12以降、amd64のみ、glibc 2.35以降、GNOMEまたはKDE Plasma。WhisperにはVulkan対応GPUを推奨',
          },
          {
            '項目': 'ローカル整形',
            '情報源の記述': 'Gemma 4モデルは約3.1GBから（既定はE2B、メモリ約4GB推奨）。MacではApple siliconが必要',
          },
          {
            '項目': 'RAM',
            '情報源の記述': 'トップページは8GBを推奨。システム要件のページには最低値の記載なし',
          },
        ],
        note: '速度と精度はテストしていないため、お使いの環境での性能は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下の項目はすべて公式サイトまたはドキュメントによるもので、いずれも検証していません。**',
        ],
        items: [
          '**ローカルの文字起こし。** Whisperモデル（ドキュメントでは101言語）、Parakeet V2（英語）とV3（macOSは欧州25言語、WindowsとLinuxは26言語）、macOSではApple Speechも利用可能。',
          '**任意のローカル整形。** Gemma 4モデルが、同梱のllama.cppサーバー経由でオフラインのままフィラーの除去、句読点の修正、整形を行います。',
          '**文章モードと語彙。** メール、メモ、コード、会議などのモードと、カスタム語彙。',
          '**クラウド経路。** Groq、OpenAI、Deepgram、AssemblyAI、ElevenLabs、Mistral、Soniox、Google Geminiなどに自分のAPIキーで接続、OllamaやLM StudioなどOpenAI互換の独自エンドポイント、またはHyperWhisper Cloudのクレジット。',
          '**ファイルとストリーミング。** 無音検出つきのファイル文字起こしとリアルタイムストリーミング。',
          '**自動化。** 他のツール向けのローカルAPIとMCPサーバー。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーとドキュメントによると、HyperWhisperには3つの経路があります。ローカルモデルは音声を端末内にとどめ、自分のAPIキーは音声を端末から直接事業者へ送り、HyperWhisper Cloudは開発元のエッジサーバー経由で音声認識事業者へ送ります。** 開発元は音声や文字起こしを保存しないと述べていますが、Google Chirp経路では例外として音声が一時的にストレージのバケットに置かれます。',
          'デスクトップアプリは初期状態でクラッシュとパフォーマンスの診断を、インストール識別子つきでSentryに送り、ポリシーによると設定でオフにできます。ローカルモデルはHugging Faceからダウンロードされ、ドキュメントによると同社にはIPアドレスとファイル名が渡りますが、音声は渡りません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の主張であり、監査結果ではありません。PromptQuorumはソースコードを詳しく読んでおらず、ネットワーク通信も調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**無料のオフライン音声入力を使いたい人**で、Mac、Windows、Linuxでローカルモデルをダウンロードしてもよい人。',
          '**プライバシーを重視する人**で、音声を端末内にとどめ、クラウド経路は意図したときだけ使いたい人。',
          '**開発者**で、ローカルAPI、MCPサーバー、読めるApache-2.0の公開コードがほしい人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**精度と速度。** トップページは「タイピングの5倍」「99%の精度」「700ミリ秒未満の遅延」を謳っていますが、独立した検証はなく、PromptQuorumも録音テストはしていません。',
          '**ライセンス表記。** 利用規約とApache-2.0の記述は食い違っており、情報源は両者を調整していません。',
          '**プライバシーの主張。** オフライン動作と非保存の主張は、コードやネットワーク通信で確認していません。',
          '**Linux版の成熟度。** ドキュメントはLinuxをバージョン1としており、GitHubの最新リリースはmacOSやWindowsより古いです。',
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
            'アプリ': '[Superwhisper](/ja/power-local-llm/superwhisper-review)',
            '対応環境': 'Mac、Windows、Linux、iPhone、Android',
            '価格／ライセンス': '無料プランあり／有料Pro、クローズドソース',
            '主な違い': '端末上モデルとクラウドモデルを使う音声入力、モバイルアプリあり',
          },
          {
            'アプリ': '[Whispering](/ja/power-local-llm/whispering-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／AGPL-3.0',
            '主な違い': 'ローカルモデルまたは好きなクラウドサービスを使うオープンソースの音声入力',
          },
          {
            'アプリ': '[Spokenly](/ja/power-local-llm/spokenly-review)',
            '対応環境': 'Mac、Windows、Linux、iPhone、Android',
            '価格／ライセンス': 'フリーミアム／クローズドソース',
            '主な違い': '端末上の無料WhisperモデルとParakeetモデルを使う音声入力',
          },
          {
            'アプリ': '[MacWhisper](/ja/power-local-llm/macwhisper-review)',
            '対応環境': 'Mac、iPhone、iPad',
            '価格／ライセンス': 'フリーミアム／プロプライエタリ',
            '主な違い': 'Apple端末でファイルと音声入力をローカルのWhisperとParakeetで文字起こし',
          },
        ],
        note: '競合の情報は変わりやすいため、価格、ライセンス、対応環境は各アプリの公式ページで確認してください。HyperWhisperとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'HyperWhisperは無料ですか？',
            a: 'オープンソースのページによると、すべてのローカルモデルを使うローカル文字起こしは無料で無制限です。HyperWhisper Cloudは任意で、プリペイドのクレジットで支払います。',
          },
          {
            q: 'HyperWhisper Cloudのクレジットはいくらですか？',
            a: '利用規約はクレジットを1,000クレジットあたり1米ドルとし、返金不可の6%手数料を加えます。チャージは5ドルからで、トップページによるとクレジットは12か月で失効します。自分のAPIキーを使う場合はクレジットを消費しません。',
          },
          {
            q: 'HyperWhisperはオープンソースですか？',
            a: 'オープンソースのページはデスクトップアプリとクラウドのバックエンドがApache-2.0だと述べており、GitHubのリポジトリにも同じライセンスがあります。利用規約の文言は異なります。これは法的助言ではありません。',
          },
          {
            q: 'HyperWhisperは誰が作っていますか？',
            a: 'プライバシーポリシーは英国で設立されたRay Amjad LTDを提供者かつデータ管理者としており、公式サイトは個人開発者のRay Amjadが作っていると述べています。',
          },
          {
            q: 'HyperWhisperの最新バージョンは？',
            a: 'GitHubのリリースにはmacOS 2.53.0（2026年12月14日）、Windows 1.16.0（2026年12月6日）、Linux 1.15.0（2026年10月22日）があります。2026年12月26日に確認。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'HyperWhisperは、公式サイトによるとMac、Windows、Linuxでローカルモデルによるオフライン文字起こしができ、Apache-2.0で無料のオープンソースという、更新が活発な音声入力アプリです。一方で、クラウドのクレジットには6%の手数料と有効期限があり、デスクトップ版のクラッシュレポートは初期状態でオン、利用規約の文言はオープンソースの記述と一致せず、速度、精度、プライバシーの主張はここでは検証していません。まずローカルモードを試し、Sentryの設定を確認し、音声が端末の外に出ることを了承できる場合にだけクラウド経路を使ってください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[HyperWhisper公式サイト](https://www.hyperwhisper.com/ja) — 製品概要、対応環境、クラウドの選択肢（2026年12月26日確認）。',
          '[オープンソースのページ](https://www.hyperwhisper.com/ja/open-source) — Apache-2.0の記述。',
          '[ドキュメント：システム要件](https://www.hyperwhisper.com/docs/system-requirements)と[モデル](https://www.hyperwhisper.com/docs/models) — プラットフォームごとの制限とローカルモデル。',
          '[プライバシーポリシー](https://www.hyperwhisper.com/ja/legal/privacy-policy)と[データプライバシーのドキュメント](https://www.hyperwhisper.com/docs/data-privacy) — データの流れ（ポリシーの最終更新は2026年11月24日）。',
          '[利用規約](https://www.hyperwhisper.com/ja/legal/terms-of-service) — クレジット、手数料、ライセンスの文言（最終更新は2026年10月6日）。',
          '[GitHubのリリース](https://github.com/ray-amjad/hyperwhisper-app/releases) — macOS 2.53.0、Windows 1.16.0、Linux 1.15.0。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Superwhisperレビュー](/ja/power-local-llm/superwhisper-review) — 端末上モデルとクラウドモデルを使う5プラットフォーム対応の音声入力。',
          '[Whisperingレビュー](/ja/power-local-llm/whispering-review) — AGPLライセンスの無料デスクトップ音声入力。',
          '[Spokenlyレビュー](/ja/power-local-llm/spokenly-review) — 端末上の無料モデルを使う音声入力。',
          '[MacWhisperレビュー](/ja/power-local-llm/macwhisper-review) — Apple端末向けのローカルWhisper文字起こし。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Análise do HyperWhisper: modo local grátis, créditos na nuvem à parte',
    seoTitle: 'HyperWhisper: modo local grátis, nuvem custa à parte',
    intro: '[HyperWhisper](https://www.hyperwhisper.com/pt) é um app de ditado para macOS, Windows e Linux que, segundo o site, transcreve offline com modelos locais Whisper e Parakeet e é gratuito e de código aberto sob a Apache-2.0. A rota opcional na nuvem é paga com créditos pré-pagos que levam uma taxa de processamento de 6%. Esta análise reflete o site, a documentação, as páginas legais e as versões do GitHub lidos em 26 de dezembro de 2026; a PromptQuorum não instalou nem executou o app.',
    metaDescription: 'O HyperWhisper é um app de ditado Apache-2.0 para Mac, Windows e Linux com modelos offline. Os créditos opcionais na nuvem somam 6% de taxa e expiram.',
    twitterDescription: 'Análise do HyperWhisper: ditado gratuito e de código aberto para Mac, Windows e Linux com modelos locais. Quanto custam os créditos opcionais e o que as fontes deixam em aberto.',
    audience: 'Pessoas que querem saber o que o HyperWhisper faz offline, quanto custam seus créditos opcionais na nuvem, como as três plataformas diferem em versão e o que as fontes deixam sem confirmação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise HyperWhisper',
    targetKeywords: [
      'análise hyperwhisper',
      'hyperwhisper mac',
      'hyperwhisper windows',
      'hyperwhisper linux',
      'hyperwhisper créditos nuvem',
      'hyperwhisper código aberto',
      'hyperwhisper ditado offline',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**O HyperWhisper (versão 2.53.0 para macOS, lançada em 14 de dezembro de 2026) é um app de ditado cujo modo local, segundo o site, funciona totalmente offline, e seu código é aberto sob a Apache-2.0 desde 30 de junho de 2026.** A transcrição local é gratuita; só a HyperWhisper Cloud opcional é paga, e cada comportamento descrito aqui é uma declaração do desenvolvedor.',
    quickAnswerTop: {
      pt: {
        question: 'O HyperWhisper funciona offline?',
        answer: 'Segundo o site e a documentação de privacidade, sim, no modo local: o áudio fica no seu dispositivo com modelos locais Whisper, Parakeet e outros, sem internet nem chave de API. As rotas na nuvem, com sua própria chave ou com a HyperWhisper Cloud, enviam áudio a um provedor de voz.',
        bullets: [
          'Os modelos locais citados na documentação incluem Whisper, Parakeet e, para a limpeza opcional, Gemma 4.',
          'A transcrição local é gratuita e ilimitada, segundo a página de código aberto.',
          'A HyperWhisper Cloud funciona com créditos pré-pagos, não com assinatura.',
          'Segundo a política de privacidade, os apps de desktop enviam diagnósticos de falhas ao Sentry, a menos que você desative.',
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
        label: 'Antes de instalar o HyperWhisper',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o HyperWhisper?',
        anchor: 'what-is-hyperwhisper',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'O que você precisa',
        anchor: 'requirements',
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
        label: 'Para quem serve',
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
        label: 'Veredicto',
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
            text: 'O HyperWhisper é um app de ditado gratuito e de código aberto para Mac, Windows e Linux que transcreve offline com modelos locais e oferece créditos pagos na nuvem como opção.',
          },
          {
            type: 'plain-terms',
            text: 'Você aperta um atalho, fala e o texto limpo é colado no cursor; no modo local o modelo de voz roda no seu dispositivo, segundo o desenvolvedor.',
          },
        ],
        items: [
          'Manutenção: o macOS 2.53.0 foi lançado em 14 de dezembro de 2026, o Windows 1.16.0 em 6 de dezembro de 2026 e o Linux 1.15.0 em 22 de outubro de 2026 segundo as versões do GitHub, e o repositório teve commits em 24 de dezembro de 2026; não se aplica aviso de projeto abandonado.',
          'Licença: o app é Apache-2.0, incluindo o backend da nuvem, segundo a página de código aberto; os Termos de Serviço ainda descrevem uma licença pessoal limitada.',
          'Nuvem: os créditos custam US$ 1 por 1.000, as recargas começam em US$ 5, soma-se uma taxa de 6% e os créditos expiram após 12 meses.',
          'Desenvolvedor: a política de privacidade nomeia a Ray Amjad LTD, constituída no Reino Unido, como provedora e controladora dos dados.',
          'Base: site, documentação, páginas legais e versões do GitHub lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o HyperWhisper. As afirmações sobre velocidade, precisão e privacidade abaixo são as do desenvolvedor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o HyperWhisper',
        content: '**O uso local é gratuito, mas os créditos da HyperWhisper Cloud levam uma taxa de 6% não reembolsável e expiram, os relatórios de falha do app de desktop vêm ativados por padrão e o texto de licença do site não é coerente.**',
        items: [
          'O que a página inicial não destaca: segundo os [Termos de Serviço](https://www.hyperwhisper.com/pt/legal/terms-of-service), os créditos custam US$ 1 por 1.000 com uma taxa de processamento de 6% não reembolsável somada, e a página inicial diz que créditos não usados expiram 12 meses após a compra.',
          'Limite conhecido: os [requisitos do sistema](https://www.hyperwhisper.com/docs/system-requirements) dizem que a limpeza local com Gemma exige um Mac com Apple silicon, e o app de Linux só aceita Ubuntu 22.04 ou posterior e Debian 12 ou posterior em amd64; a colagem automática exige participação no grupo `hyperwhisper-input`.',
          'Cuidado: segundo a [política de privacidade](https://www.hyperwhisper.com/pt/legal/privacy-policy), diagnósticos de falhas e desempenho vão ao Sentry por padrão, e com sua própria chave de API ou a HyperWhisper Cloud o áudio vai a um provedor de voz.',
          'Pouco claro: a [página de código aberto](https://www.hyperwhisper.com/pt/open-source) diz Apache-2.0, mas os Termos de Serviço, atualizados em 6 de outubro de 2026, ainda concedem uma licença pessoal, limitada e revogável e proíbem engenharia reversa; as fontes não explicam como as duas coisas se encaixam.',
          'Alternativas: o [Superwhisper](/pt/power-local-llm/superwhisper-review), opção de código fechado, ou o [Whispering](/pt/power-local-llm/whispering-review) sob AGPL-3.0.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o HyperWhisper.',
      },
      overview: {
        id: 'what-is-hyperwhisper',
        title: 'O que é o HyperWhisper?',
        content: [
          '**O HyperWhisper é um app de ditado que, segundo o site, digita texto limpo onde está o seu cursor, com modelos locais offline ou modelos na nuvem à sua escolha.** O lema é “Polished text in any app.”, ele roda em macOS, Windows e Linux e oferece modos de escrita como e-mail, nota, código e reunião.',
          'O código é público no GitHub como ray-amjad/hyperwhisper-app sob a Apache-2.0, e o site diz que o app é feito pelo desenvolvedor independente Ray Amjad. A política de privacidade nomeia a Ray Amjad LTD, constituída no Reino Unido, como provedora e controladora dos dados, e os Termos de Serviço seguem as leis da Inglaterra e do País de Gales.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O HyperWhisper é baixado no site para macOS, Windows e Linux; no macOS também dá para usar o Homebrew.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Mac (macOS 14.6 ou posterior, Apple silicon ou Intel)',
            'Como obter': '[página de download do hyperwhisper.com](https://www.hyperwhisper.com/pt/download) ou `brew install --cask hyperwhisper`',
          },
          {
            'Opção': 'Windows 10 ou 11 (x64 ou ARM64)',
            'Como obter': '[página de download do hyperwhisper.com](https://www.hyperwhisper.com/pt/download)',
          },
          {
            'Opção': 'Linux (Ubuntu 22.04+ ou Debian 12+, amd64)',
            'Como obter': '[página do Linux](https://www.hyperwhisper.com/pt/linux) e [guia de instalação](https://www.hyperwhisper.com/docs/linux-installation)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[hyperwhisper.com](https://www.hyperwhisper.com/pt)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[hyperwhisper.com/pt/legal/privacy-policy](https://www.hyperwhisper.com/pt/legal/privacy-policy)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/ray-amjad/hyperwhisper-app](https://github.com/ray-amjad/hyperwhisper-app)',
          },
        ],
        note: 'Versões segundo as versões do GitHub: macOS 2.53.0 (14 de dezembro de 2026), Windows 1.16.0 (6 de dezembro de 2026), Linux 1.15.0 (22 de outubro de 2026). Os créditos da nuvem são cobrados em dólares: as recargas começam em US$ 5. Os preços no Brasil podem variar bastante devido a impostos de importação. A PromptQuorum não baixou nem executou os instaladores.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**A documentação cita macOS 14.6 ou posterior, Windows 10 ou posterior e Ubuntu 22.04 ou posterior; a página do sistema não dá mínimo de RAM e a página inicial recomenda 8 GB.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Mac',
            'O que dizem as fontes': 'macOS 14.6 (Sonoma) ou posterior, Apple silicon ou Intel; Whisper e Parakeet locais usam a GPU e o Neural Engine no Apple silicon, o Intel usa a CPU; cerca de 200 MB para o app mais 78 MB a 3,1 GB por modelo local',
          },
          {
            Item: 'Windows',
            'O que dizem as fontes': 'Windows 10 ou posterior (11 recomendado), x64 ou ARM64 com instaladores separados; .NET 10 Desktop Runtime incluído; cerca de 300 MB mais modelos; uma GPU DirectX 11 acelera os modelos locais',
          },
          {
            Item: 'Linux',
            'O que dizem as fontes': 'Ubuntu 22.04 ou posterior ou Debian 12 ou posterior, só amd64, glibc 2.35 ou posterior, GNOME ou KDE Plasma; GPU com Vulkan recomendada para o Whisper',
          },
          {
            Item: 'Limpeza local',
            'O que dizem as fontes': 'Modelos Gemma 4 a partir de cerca de 3,1 GB (padrão E2B, cerca de 4 GB de memória recomendados); no Mac exigem Apple silicon',
          },
          {
            Item: 'RAM',
            'O que dizem as fontes': 'Página inicial: 8 GB recomendados; sem mínimo na página de requisitos',
          },
        ],
        note: 'Velocidade e precisão não foram testadas, então o desempenho no seu hardware é desconhecido.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do site ou da documentação; nenhum foi testado.**',
        ],
        items: [
          '**Transcrição local.** Modelos Whisper (101 idiomas segundo a documentação), Parakeet V2 (inglês) e V3 (25 idiomas europeus no macOS, 26 no Windows e Linux) e Apple Speech no macOS.',
          '**Limpeza local opcional.** Os modelos Gemma 4 removem hesitações, corrigem a pontuação e formatam o texto offline por meio de um servidor llama.cpp incluído.',
          '**Modos de escrita e vocabulário.** Modos como e-mail, nota, código e reunião, além de um vocabulário personalizado.',
          '**Rotas na nuvem.** Suas próprias chaves de API para provedores como Groq, OpenAI, Deepgram, AssemblyAI, ElevenLabs, Mistral, Soniox e Google Gemini, endpoints compatíveis com OpenAI como Ollama ou LM Studio, ou créditos da HyperWhisper Cloud.',
          '**Arquivos e streaming.** Transcrição de arquivos com detecção de silêncio e streaming em tempo real.',
          '**Automação.** Uma API local e um servidor MCP para outras ferramentas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade e a documentação, o HyperWhisper tem três caminhos: modelos locais deixam o áudio no seu dispositivo, sua própria chave de API envia o áudio direto ao provedor e a HyperWhisper Cloud o encaminha pelos servidores de borda do desenvolvedor até um provedor de voz.** O desenvolvedor afirma não armazenar áudio nem transcrições, com uma exceção para uma rota do Google Chirp, em que o áudio fica brevemente em um bucket de armazenamento.',
          'Os apps de desktop enviam por padrão diagnósticos de falhas e desempenho ao Sentry, com um identificador de instalação, e a política diz que você pode desativar isso em Configurações. Os modelos locais são baixados do Hugging Face, que segundo a documentação recebe seu endereço IP e nomes de arquivos, mas nenhum áudio.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do desenvolvedor, não resultados de auditoria. A PromptQuorum não leu o código-fonte a fundo nem inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Pessoas que querem ditado offline gratuito** em Mac, Windows ou Linux e topam baixar modelos locais.',
          '**Usuários atentos à privacidade** que querem manter o áudio no dispositivo e usar rotas na nuvem só de propósito.',
          '**Desenvolvedores** que querem uma API local, um servidor MCP e código Apache-2.0 público para ler.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão e velocidade.** A página inicial afirma “5x” mais rápido que digitar, “99%” de precisão e “menos de 700 ms” de latência; nada disso é verificado de forma independente e a PromptQuorum não testou gravações.',
          '**Texto de licença.** Os Termos de Serviço e a afirmação Apache-2.0 diferem, e as fontes não os conciliam.',
          '**Declarações de privacidade.** O funcionamento offline e a ausência de armazenamento não foram conferidos no código nem no tráfego de rede.',
          '**Maturidade no Linux.** A documentação chama o Linux de versão 1, e sua última versão no GitHub é mais antiga que as de macOS e Windows.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Preço / licença',
          'Diferença principal',
        ],
        rows: [
          {
            App: '[Superwhisper](/pt/power-local-llm/superwhisper-review)',
            Plataformas: 'Mac, Windows, Linux, iPhone, Android',
            'Preço / licença': 'Plano grátis / Pro pago, código fechado',
            'Diferença principal': 'Ditado com modelos no dispositivo e na nuvem, com apps móveis',
          },
          {
            App: '[Whispering](/pt/power-local-llm/whispering-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Diferença principal': 'Ditado de código aberto com modelos locais ou um serviço na nuvem à sua escolha',
          },
          {
            App: '[Spokenly](/pt/power-local-llm/spokenly-review)',
            Plataformas: 'Mac, Windows, Linux, iPhone, Android',
            'Preço / licença': 'Freemium / código fechado',
            'Diferença principal': 'Ditado com modelos Whisper e Parakeet gratuitos no dispositivo',
          },
          {
            App: '[MacWhisper](/pt/power-local-llm/macwhisper-review)',
            Plataformas: 'Mac, iPhone, iPad',
            'Preço / licença': 'Freemium / proprietário',
            'Diferença principal': 'Transcrição local com Whisper e Parakeet para arquivos e ditado em dispositivos Apple',
          },
        ],
        note: 'Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas de cada app na própria página. Nenhum foi testado contra o HyperWhisper.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O HyperWhisper é gratuito?',
            a: 'A transcrição local com todos os modelos locais é gratuita e ilimitada, segundo a página de código aberto. A HyperWhisper Cloud é opcional e paga com créditos pré-pagos.',
          },
          {
            q: 'Quanto custam os créditos da HyperWhisper Cloud?',
            a: 'Os Termos de Serviço fixam os créditos em US$ 1 por 1.000 e somam uma taxa de processamento de 6% não reembolsável; as recargas começam em US$ 5 e, segundo a página inicial, os créditos expiram após 12 meses. Com sua própria chave de API nenhum crédito é gasto.',
          },
          {
            q: 'O HyperWhisper é de código aberto?',
            a: 'A página de código aberto diz que os apps de desktop e o backend da nuvem estão sob a Apache-2.0, e o repositório do GitHub traz essa licença. O texto dos Termos de Serviço difere; isto não é aconselhamento jurídico.',
          },
          {
            q: 'Quem desenvolve o HyperWhisper?',
            a: 'A política de privacidade nomeia a Ray Amjad LTD, constituída no Reino Unido, como provedora e controladora dos dados; o site diz que o app é feito pelo desenvolvedor independente Ray Amjad.',
          },
          {
            q: 'Qual é a versão mais recente do HyperWhisper?',
            a: 'As versões do GitHub listam macOS 2.53.0 (14 de dezembro de 2026), Windows 1.16.0 (6 de dezembro de 2026) e Linux 1.15.0 (22 de outubro de 2026). Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O HyperWhisper é um app de ditado com lançamentos ativos que, segundo o site, transcreve offline com modelos locais em Mac, Windows e Linux e é gratuito e de código aberto sob a Apache-2.0. Em contrapartida, os créditos na nuvem somam 6% de taxa e expiram, os relatórios de falha do desktop vêm ativados por padrão, o texto dos Termos de Serviço não combina com a afirmação de código aberto e nenhuma afirmação de velocidade, precisão ou privacidade foi testada aqui. Experimente primeiro o modo local, revise a configuração do Sentry e use as rotas na nuvem só se aceitar que o áudio saia do seu dispositivo.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do HyperWhisper](https://www.hyperwhisper.com/pt) — resumo do produto, plataformas e opções na nuvem, consultado em 26 de dezembro de 2026.',
          '[Página de código aberto](https://www.hyperwhisper.com/pt/open-source) — afirmação Apache-2.0.',
          '[Documentação: requisitos do sistema](https://www.hyperwhisper.com/docs/system-requirements) e [modelos](https://www.hyperwhisper.com/docs/models) — limites por plataforma e modelos locais.',
          '[Política de privacidade](https://www.hyperwhisper.com/pt/legal/privacy-policy) e [documentação de privacidade](https://www.hyperwhisper.com/docs/data-privacy) — fluxo de dados, política atualizada em 24 de novembro de 2026.',
          '[Termos de Serviço](https://www.hyperwhisper.com/pt/legal/terms-of-service) — créditos, taxa e texto de licença, atualizados em 6 de outubro de 2026.',
          '[Versões do GitHub](https://github.com/ray-amjad/hyperwhisper-app/releases) — macOS 2.53.0, Windows 1.16.0 e Linux 1.15.0.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Superwhisper](/pt/power-local-llm/superwhisper-review) — ditado para cinco plataformas com modelos locais e na nuvem.',
          '[Análise do Whispering](/pt/power-local-llm/whispering-review) — ditado gratuito sob AGPL para desktop.',
          '[Análise do Spokenly](/pt/power-local-llm/spokenly-review) — ditado com modelos gratuitos no dispositivo.',
          '[Análise do MacWhisper](/pt/power-local-llm/macwhisper-review) — transcrição local com Whisper para dispositivos Apple.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'مراجعة HyperWhisper: الوضع المحلي مجاني وأرصدة السحابة بمقابل',
    seoTitle: 'مراجعة HyperWhisper: المحلي مجاني وأرصدة السحابة بمقابل',
    intro: 'تطبيق [HyperWhisper](https://www.hyperwhisper.com/ar) للإملاء الصوتي على macOS وWindows وLinux، ووفق موقعه ينسخ دون اتصال بنماذج Whisper وParakeet المحلية وهو مجاني ومفتوح المصدر بترخيص Apache-2.0. يُدفع مقابل المسار السحابي الاختياري برصيد مسبق الدفع تُضاف إليه رسوم معالجة بنسبة 6%. تعكس هذه المراجعة الموقع والتوثيق والصفحات القانونية وإصدارات GitHub التي قُرئت في 26 ديسمبر 2026، ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'HyperWhisper تطبيق إملاء بترخيص Apache-2.0 لأنظمة Mac وWindows وLinux بنماذج تعمل دون اتصال. أرصدة السحابة تضيف رسومًا بنسبة 6% وتنتهي.',
    twitterDescription: 'مراجعة HyperWhisper: إملاء مجاني ومفتوح المصدر لأنظمة Mac وWindows وLinux بنماذج محلية. كم تكلّف أرصدة السحابة الاختيارية وما الذي تتركه المصادر مفتوحًا.',
    audience: 'من يريد معرفة ما يفعله HyperWhisper دون اتصال، وكم تكلّف أرصدة السحابة الاختيارية، وكيف تختلف المنصات الثلاث في الإصدار، وما الذي تتركه المصادر دون تأكيد.',
    readTime: 'قراءة في 7 دقائق',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة HyperWhisper',
    targetKeywords: [
      'مراجعة hyperwhisper',
      'hyperwhisper mac',
      'hyperwhisper windows',
      'hyperwhisper linux',
      'أرصدة hyperwhisper السحابية',
      'hyperwhisper مفتوح المصدر',
      'hyperwhisper إملاء بدون إنترنت',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**HyperWhisper (إصدار macOS 2.53.0 الصادر في 14 ديسمبر 2026) تطبيق إملاء يعمل وضعه المحلي، وفق موقعه، دون اتصال بالكامل، وشيفرته مفتوحة المصدر بترخيص Apache-2.0 منذ 30 يونيو 2026.** النسخ المحلي مجاني، والمدفوع هو HyperWhisper Cloud الاختياري فقط، وكل سلوك موصوف هنا هو ما تقوله الجهة المطوّرة.',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل HyperWhisper دون اتصال بالإنترنت؟',
        answer: 'وفق موقعه ووثائق الخصوصية نعم في الوضع المحلي: يبقى الصوت على جهازك مع نماذج Whisper وParakeet وغيرها المحلية دون إنترنت أو مفتاح API. أما المسارات السحابية، سواء بمفتاح API خاص بك أو عبر HyperWhisper Cloud، فترسل الصوت إلى مزوّد كلام.',
        bullets: [
          'من النماذج المحلية التي تذكرها الوثائق Whisper وParakeet وGemma 4 للتنظيف الاختياري.',
          'وفق صفحة المصدر المفتوح النسخ المحلي مجاني وغير محدود.',
          'تعمل HyperWhisper Cloud برصيد مسبق الدفع لا باشتراك.',
          'وفق سياسة الخصوصية ترسل تطبيقات سطح المكتب تشخيصات الأعطال إلى Sentry ما لم تعطّل ذلك.',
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
        label: 'قبل تثبيت HyperWhisper',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو HyperWhisper؟',
        anchor: 'what-is-hyperwhisper',
      },
      {
        label: 'كيف تحصل عليه',
        anchor: 'get-it',
      },
      {
        label: 'ما تحتاجه',
        anchor: 'requirements',
      },
      {
        label: 'الميزات التي أكدتها المصادر',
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
            text: 'HyperWhisper تطبيق إملاء مجاني ومفتوح المصدر لأنظمة Mac وWindows وLinux ينسخ دون اتصال بنماذج محلية ويعرض أرصدة سحابية مدفوعة كخيار.',
          },
          {
            type: 'plain-terms',
            text: 'تضغط اختصارًا وتتكلم فيُلصق النص المنقّح عند المؤشر؛ ووفق المطوّر يعمل نموذج الصوت في الوضع المحلي على جهازك.',
          },
        ],
        items: [
          'الصيانة: صدر macOS 2.53.0 في 14 ديسمبر 2026 وWindows 1.16.0 في 6 ديسمبر 2026 وLinux 1.15.0 في 22 أكتوبر 2026 وفق إصدارات GitHub، وكان للمستودع التزامات في 24 ديسمبر 2026؛ ولا ينطبق تحذير المشروع المتوقف.',
          'الترخيص: التطبيق بترخيص Apache-2.0 ويشمل الخلفية السحابية وفق صفحة المصدر المفتوح؛ بينما لا تزال شروط الخدمة تصف ترخيصًا شخصيًا محدودًا.',
          'السحابة: يكلّف الرصيد دولارًا أمريكيًا واحدًا لكل 1,000 وحدة، وتبدأ عمليات الشحن من 5 دولارات، وتُضاف رسوم 6%، وتنتهي صلاحية الرصيد بعد 12 شهرًا.',
          'الجهة المطوّرة: تذكر سياسة الخصوصية شركة Ray Amjad LTD المسجلة في المملكة المتحدة مزوّدًا ومتحكمًا بالبيانات.',
          'الأساس: الموقع والتوثيق والصفحات القانونية وإصدارات GitHub التي قُرئت في 26 ديسمبر 2026، دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق HyperWhisper ولم تشغّله ولم تقِسه. ما يرد أدناه عن السرعة والدقة والخصوصية هو ما تقوله الجهة المطوّرة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت HyperWhisper',
        content: '**الاستخدام المحلي مجاني، لكن أرصدة HyperWhisper Cloud تحمل رسومًا بنسبة 6% غير قابلة للاسترداد وتنتهي صلاحيتها، وتقارير الأعطال في تطبيق سطح المكتب مفعّلة افتراضيًا، وصياغة الترخيص في الموقع غير متسقة.**',
        items: [
          'ما لا تبرزه الصفحة الرئيسية: وفق [شروط الخدمة](https://www.hyperwhisper.com/ar/legal/terms-of-service) يكلّف الرصيد دولارًا واحدًا لكل 1,000 وحدة مع رسوم معالجة غير قابلة للاسترداد بنسبة 6%، وتقول الصفحة الرئيسية إن الرصيد غير المستخدم تنتهي صلاحيته بعد 12 شهرًا من الشراء.',
          'قيد معروف: تقول [متطلبات النظام](https://www.hyperwhisper.com/docs/system-requirements) إن التنظيف المحلي بـ Gemma يحتاج إلى Mac بمعالج Apple silicon، وإن تطبيق Linux يدعم Ubuntu 22.04 أو أحدث وDebian 12 أو أحدث على amd64 فقط، ويتطلب اللصق التلقائي العضوية في المجموعة `hyperwhisper-input`.',
          'احذر: وفق [سياسة الخصوصية](https://www.hyperwhisper.com/ar/legal/privacy-policy) تذهب تشخيصات الأعطال والأداء إلى Sentry افتراضيًا، ومع مفتاح API خاص بك أو HyperWhisper Cloud يذهب الصوت إلى مزوّد كلام.',
          'غير واضح: تقول [صفحة المصدر المفتوح](https://www.hyperwhisper.com/ar/open-source) Apache-2.0، لكن شروط الخدمة المحدّثة في 6 أكتوبر 2026 لا تزال تمنح ترخيصًا شخصيًا محدودًا وقابلًا للإلغاء وتمنع الهندسة العكسية؛ ولا تشرح المصادر كيف يجتمع الأمران.',
          'البدائل: [Superwhisper](/ar/power-local-llm/superwhisper-review) خيار مغلق المصدر، أو [Whispering](/ar/power-local-llm/whispering-review) بترخيص AGPL-3.0.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ لم تثبّت PromptQuorum التطبيق ولم تختبره.',
      },
      overview: {
        id: 'what-is-hyperwhisper',
        title: 'ما هو HyperWhisper؟',
        content: [
          '**HyperWhisper تطبيق إملاء يكتب، وفق موقعه، نصًا منقّحًا حيث يوجد مؤشرك، بنماذج محلية دون اتصال أو بنماذج سحابية تختارها.** شعاره «Polished text in any app.» ويعمل على macOS وWindows وLinux ويوفّر أوضاع كتابة مثل البريد والملاحظة والشيفرة والاجتماع.',
          'الشيفرة منشورة على GitHub باسم ray-amjad/hyperwhisper-app بترخيص Apache-2.0، ويقول الموقع إن المطوّر المستقل Ray Amjad هو صانعه. تذكر سياسة الخصوصية شركة Ray Amjad LTD المسجلة في المملكة المتحدة مزوّدًا ومتحكمًا بالبيانات، وتخضع شروط الخدمة لقوانين إنجلترا وويلز.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُنزَّل HyperWhisper من موقعه لأنظمة macOS وWindows وLinux، ويمكن استخدام Homebrew على macOS.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'Mac (macOS 14.6 أو أحدث، Apple silicon أو Intel)',
            'كيف تحصل عليه': '[صفحة التنزيل في hyperwhisper.com](https://www.hyperwhisper.com/ar/download) أو `brew install --cask hyperwhisper`',
          },
          {
            'الخيار': 'Windows 10 أو 11 (x64 أو ARM64)',
            'كيف تحصل عليه': '[صفحة التنزيل في hyperwhisper.com](https://www.hyperwhisper.com/ar/download)',
          },
          {
            'الخيار': 'Linux (Ubuntu 22.04+ أو Debian 12+، amd64)',
            'كيف تحصل عليه': '[صفحة Linux](https://www.hyperwhisper.com/ar/linux) و[دليل التثبيت](https://www.hyperwhisper.com/docs/linux-installation)',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[hyperwhisper.com](https://www.hyperwhisper.com/ar)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيف تحصل عليه': '[hyperwhisper.com/ar/legal/privacy-policy](https://www.hyperwhisper.com/ar/legal/privacy-policy)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيف تحصل عليه': '[github.com/ray-amjad/hyperwhisper-app](https://github.com/ray-amjad/hyperwhisper-app)',
          },
        ],
        note: 'الإصدارات وفق إصدارات GitHub: macOS 2.53.0 (14 ديسمبر 2026) وWindows 1.16.0 (6 ديسمبر 2026) وLinux 1.15.0 (22 أكتوبر 2026). أرصدة السحابة مسعّرة بالدولار الأمريكي: تبدأ عمليات الشحن من 5 دولارات. لم تنزّل PromptQuorum المثبّتات ولم تشغّلها.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**تذكر الوثائق macOS 14.6 أو أحدث وWindows 10 أو أحدث وUbuntu 22.04 أو أحدث؛ ولا تحدد صفحة النظام حدًا أدنى للذاكرة بينما توصي الصفحة الرئيسية بـ 8 غيغابايت.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'Mac',
            'ما تقوله المصادر': 'macOS 14.6 (Sonoma) أو أحدث، Apple silicon أو Intel؛ يستخدم Whisper وParakeet المحليان المعالج الرسومي ومحرك Neural Engine على Apple silicon ويستخدم Intel المعالج المركزي؛ نحو 200 ميغابايت للتطبيق مع 78 ميغابايت إلى 3.1 غيغابايت لكل نموذج محلي',
          },
          {
            'البند': 'Windows',
            'ما تقوله المصادر': 'Windows 10 أو أحدث (يُنصح بـ 11)، x64 أو ARM64 بمثبّتين منفصلين؛ بيئة .NET 10 Desktop Runtime مضمّنة؛ نحو 300 ميغابايت مع النماذج؛ معالج رسومي يدعم DirectX 11 يسرّع النماذج المحلية',
          },
          {
            'البند': 'Linux',
            'ما تقوله المصادر': 'Ubuntu 22.04 أو أحدث أو Debian 12 أو أحدث، amd64 فقط، glibc 2.35 أو أحدث، GNOME أو KDE Plasma؛ يُنصح بمعالج رسومي يدعم Vulkan لـ Whisper',
          },
          {
            'البند': 'التنظيف المحلي',
            'ما تقوله المصادر': 'نماذج Gemma 4 من نحو 3.1 غيغابايت (الافتراضي E2B ويُنصح بنحو 4 غيغابايت ذاكرة)؛ وعلى Mac تتطلب Apple silicon',
          },
          {
            'البند': 'الذاكرة',
            'ما تقوله المصادر': 'الصفحة الرئيسية: يُنصح بـ 8 غيغابايت؛ ولا حد أدنى في صفحة متطلبات النظام',
          },
        ],
        note: 'لم تُختبر السرعة ولا الدقة، لذلك فالأداء على جهازك غير معروف.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مصدره الموقع أو التوثيق، ولم يُختبر أي منها.**',
        ],
        items: [
          '**النسخ المحلي.** نماذج Whisper (101 لغة وفق الوثائق) وParakeet V2 (الإنجليزية) وV3 (25 لغة أوروبية على macOS و26 على Windows وLinux) وApple Speech على macOS.',
          '**تنظيف محلي اختياري.** تحذف نماذج Gemma 4 كلمات الحشو وتصحح علامات الترقيم وتنسّق النص دون اتصال عبر خادم llama.cpp مضمّن.',
          '**أوضاع الكتابة والمفردات.** أوضاع مثل البريد والملاحظة والشيفرة والاجتماع، إضافة إلى مفردات مخصصة.',
          '**المسارات السحابية.** مفاتيح API الخاصة بك لمزوّدين مثل Groq وOpenAI وDeepgram وAssemblyAI وElevenLabs وMistral وSoniox وGoogle Gemini، أو نقاط نهاية متوافقة مع OpenAI مثل Ollama أو LM Studio، أو أرصدة HyperWhisper Cloud.',
          '**الملفات والبث.** نسخ الملفات مع كشف الصمت والنسخ المباشر.',
          '**الأتمتة.** واجهة برمجية محلية وخادم MCP لأدوات أخرى.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**وفق سياسة الخصوصية والوثائق لدى HyperWhisper ثلاثة مسارات: النماذج المحلية تُبقي الصوت على جهازك، ومفتاح API الخاص بك يرسل الصوت مباشرة من جهازك إلى المزوّد، وHyperWhisper Cloud يمرّره عبر خوادم الحافة لدى المطوّر إلى مزوّد كلام.** تقول الجهة المطوّرة إنها لا تخزّن الصوت ولا النصوص، باستثناء مسار Google Chirp حيث يبقى الصوت لوقت قصير في حاوية تخزين.',
          'ترسل تطبيقات سطح المكتب افتراضيًا تشخيصات الأعطال والأداء إلى Sentry مع معرّف للتثبيت، وتقول السياسة إنه يمكن تعطيل ذلك من الإعدادات. وتُنزَّل النماذج المحلية من Hugging Face التي تتلقى، وفق الوثائق، عنوان IP وأسماء الملفات دون أي صوت.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال الجهة المطوّرة وليست نتائج تدقيق. لم تقرأ PromptQuorum الشيفرة المصدرية بعمق ولم تفحص حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**من يريدون إملاءً مجانيًا دون اتصال** على Mac أو Windows أو Linux ولا يمانعون تنزيل نماذج محلية.',
          '**المهتمون بالخصوصية** الذين يريدون إبقاء الصوت على الجهاز واستخدام المسارات السحابية عن قصد فقط.',
          '**المطورون** الذين يريدون واجهة برمجية محلية وخادم MCP وشيفرة Apache-2.0 عامة للاطلاع.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الدقة والسرعة.** تدّعي الصفحة الرئيسية أنه أسرع "5 أضعاف" من الكتابة وبدقة "99%" وزمن استجابة "أقل من 700 مللي ثانية"؛ ولم يتحقق منها طرف مستقل ولم تجرِ PromptQuorum أي تسجيلات.',
          '**صياغة الترخيص.** تختلف شروط الخدمة عن بيان Apache-2.0 ولا تقرّب المصادر بينهما.',
          '**ادعاءات الخصوصية.** لم يُتحقق من العمل دون اتصال وعدم التخزين عبر الشيفرة أو حركة الشبكة.',
          '**نضج Linux.** تصف الوثائق Linux بأنه الإصدار 1، وأحدث إصدار له على GitHub أقدم من إصداري macOS وWindows.',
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
          'الفرق الأهم',
        ],
        rows: [
          {
            'التطبيق': '[Superwhisper](/ar/power-local-llm/superwhisper-review)',
            'المنصات': 'Mac وWindows وLinux وiPhone وAndroid',
            'السعر / الترخيص': 'خطة مجانية / Pro مدفوع، مغلق المصدر',
            'الفرق الأهم': 'إملاء بنماذج على الجهاز وسحابية مع تطبيقات للهاتف',
          },
          {
            'التطبيق': '[Whispering](/ar/power-local-llm/whispering-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / AGPL-3.0',
            'الفرق الأهم': 'إملاء مفتوح المصدر بنماذج محلية أو بخدمة سحابية تختارها',
          },
          {
            'التطبيق': '[Spokenly](/ar/power-local-llm/spokenly-review)',
            'المنصات': 'Mac وWindows وLinux وiPhone وAndroid',
            'السعر / الترخيص': 'مجاني بخطة مدفوعة / مغلق المصدر',
            'الفرق الأهم': 'إملاء بنماذج Whisper وParakeet المجانية على الجهاز',
          },
          {
            'التطبيق': '[MacWhisper](/ar/power-local-llm/macwhisper-review)',
            'المنصات': 'Mac وiPhone وiPad',
            'السعر / الترخيص': 'مجاني بخطة مدفوعة / ملكية خاصة',
            'الفرق الأهم': 'تفريغ محلي بنماذج Whisper وParakeet للملفات والإملاء على أجهزة Apple',
          },
        ],
        note: 'تفاصيل المنافسين تتغير كثيرًا؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل HyperWhisper.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل HyperWhisper مجاني؟',
            a: 'وفق صفحة المصدر المفتوح النسخ المحلي بكل النماذج المحلية مجاني وغير محدود. أما HyperWhisper Cloud فاختياري ويُدفع برصيد مسبق الدفع.',
          },
          {
            q: 'كم تكلّف أرصدة HyperWhisper Cloud؟',
            a: 'تسعّر شروط الخدمة الرصيد بدولار أمريكي واحد لكل 1,000 وحدة وتضيف رسوم معالجة غير قابلة للاسترداد بنسبة 6%؛ وتبدأ عمليات الشحن من 5 دولارات، وتقول الصفحة الرئيسية إن الرصيد تنتهي صلاحيته بعد 12 شهرًا. ولا يُستهلك الرصيد عند استخدام مفتاح API الخاص بك.',
          },
          {
            q: 'هل HyperWhisper مفتوح المصدر؟',
            a: 'تقول صفحة المصدر المفتوح إن تطبيقات سطح المكتب والخلفية السحابية بترخيص Apache-2.0، ويحمل مستودع GitHub هذا الترخيص. وتختلف صياغة شروط الخدمة؛ وهذا لا يُعد استشارة قانونية.',
          },
          {
            q: 'من يطوّر HyperWhisper؟',
            a: 'تذكر سياسة الخصوصية شركة Ray Amjad LTD المسجلة في المملكة المتحدة مزوّدًا ومتحكمًا بالبيانات، ويقول الموقع إن المطوّر المستقل Ray Amjad هو صانعه.',
          },
          {
            q: 'ما أحدث إصدار من HyperWhisper؟',
            a: 'تذكر إصدارات GitHub macOS 2.53.0 (14 ديسمبر 2026) وWindows 1.16.0 (6 ديسمبر 2026) وLinux 1.15.0 (22 أكتوبر 2026). جرى التحقق في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'HyperWhisper تطبيق إملاء بإصدارات نشطة ينسخ، وفق موقعه، دون اتصال بنماذج محلية على Mac وWindows وLinux وهو مجاني ومفتوح المصدر بترخيص Apache-2.0. في المقابل تضيف أرصدة السحابة رسومًا بنسبة 6% وتنتهي صلاحيتها، وتقارير أعطال سطح المكتب مفعّلة افتراضيًا، وصياغة شروط الخدمة لا تطابق بيان المصدر المفتوح، ولم يُختبر هنا أي ادعاء عن السرعة أو الدقة أو الخصوصية. جرّب الوضع المحلي أولًا وراجع إعداد Sentry، ولا تستخدم المسارات السحابية إلا إذا قبلت أن يغادر الصوت جهازك.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع HyperWhisper](https://www.hyperwhisper.com/ar) — ملخص المنتج والمنصات وخيارات السحابة، جرى التحقق في 26 ديسمبر 2026.',
          '[صفحة المصدر المفتوح](https://www.hyperwhisper.com/ar/open-source) — بيان Apache-2.0.',
          '[الوثائق: متطلبات النظام](https://www.hyperwhisper.com/docs/system-requirements) و[النماذج](https://www.hyperwhisper.com/docs/models) — حدود المنصات والنماذج المحلية.',
          '[سياسة الخصوصية](https://www.hyperwhisper.com/ar/legal/privacy-policy) و[وثائق خصوصية البيانات](https://www.hyperwhisper.com/docs/data-privacy) — تدفق البيانات، السياسة محدّثة في 24 نوفمبر 2026.',
          '[شروط الخدمة](https://www.hyperwhisper.com/ar/legal/terms-of-service) — الأرصدة والرسوم وصياغة الترخيص، محدّثة في 6 أكتوبر 2026.',
          '[إصدارات GitHub](https://github.com/ray-amjad/hyperwhisper-app/releases) — macOS 2.53.0 وWindows 1.16.0 وLinux 1.15.0.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Superwhisper](/ar/power-local-llm/superwhisper-review) — إملاء لخمس منصات بنماذج محلية وسحابية.',
          '[مراجعة Whispering](/ar/power-local-llm/whispering-review) — إملاء مجاني بترخيص AGPL لسطح المكتب.',
          '[مراجعة Spokenly](/ar/power-local-llm/spokenly-review) — إملاء بنماذج مجانية على الجهاز.',
          '[مراجعة MacWhisper](/ar/power-local-llm/macwhisper-review) — تفريغ محلي بنماذج Whisper لأجهزة Apple.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'HyperWhisper 评测：本地模式免费，云端积分另付',
    seoTitle: 'HyperWhisper 评测：本地免费，云端积分另付',
    intro: '[HyperWhisper](https://www.hyperwhisper.com/zh) 是一款面向 macOS、Windows 和 Linux 的语音听写应用，据其官网介绍，可用本地 Whisper 和 Parakeet 模型离线转写，并以 Apache-2.0 免费开源。可选的云端路线用预付积分支付，并收取 6% 的处理费。本评测基于 2026 年 12 月 26 日阅读的官网、文档、法律页面和 GitHub 发布版本；PromptQuorum 没有安装或运行过该应用。',
    metaDescription: 'HyperWhisper 是 Apache-2.0 的听写应用，支持 Mac、Windows 和 Linux，带离线模型。可选的云端积分另收 6% 手续费，且会过期。',
    twitterDescription: 'HyperWhisper 评测：Mac、Windows、Linux 上带本地模型的免费开源听写。可选云端积分要花多少钱，以及资料中留白的地方。',
    audience: '想了解 HyperWhisper 离线时做什么、可选云端积分花费多少、三个平台版本有何差异，以及资料中哪些内容无法确认的读者。',
    readTime: '阅读约 7 分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'HyperWhisper 评测',
    targetKeywords: [
      'hyperwhisper 评测',
      'hyperwhisper mac',
      'hyperwhisper windows',
      'hyperwhisper linux',
      'hyperwhisper 云端积分',
      'hyperwhisper 开源',
      'hyperwhisper 离线听写',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**HyperWhisper（macOS 版本 2.53.0，2026 年 12 月 14 日发布）是一款听写应用，据官网介绍，其本地模式可完全离线工作，代码自 2026 年 6 月 30 日起以 Apache-2.0 开源。** 本地转写免费，只有可选的 HyperWhisper Cloud 需要付费，这里描述的每项行为都是开发者自己的说法。',
    quickAnswerTop: {
      zh: {
        question: 'HyperWhisper 能离线使用吗？',
        answer: '据官网和隐私文档，本地模式下可以：音频留在你的设备上，使用本地 Whisper、Parakeet 等模型，无需联网或 API 密钥。云端路线，无论用自己的 API 密钥还是 HyperWhisper Cloud，都会把音频发送给语音服务商。',
        bullets: [
          '文档列出的本地模型包括 Whisper、Parakeet，以及用于可选文本整理的 Gemma 4。',
          '据开源页面，本地转写免费且不限量。',
          'HyperWhisper Cloud 采用预付积分，不是订阅。',
          '据隐私政策，桌面应用默认把崩溃诊断发送给 Sentry，除非你关闭。',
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
        label: '安装 HyperWhisper 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'HyperWhisper 是什么？',
        anchor: 'what-is-hyperwhisper',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '配置要求',
        anchor: 'requirements',
      },
      {
        label: '来源已证实的功能',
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
        label: '来源',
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
            text: 'HyperWhisper 是面向 Mac、Windows 和 Linux 的免费开源听写应用，用本地模型离线转写，付费云端积分是可选项。',
          },
          {
            type: 'plain-terms',
            text: '按下快捷键说话，整理好的文字就会粘贴到光标处；据开发者介绍，本地模式下语音模型在你自己的设备上运行。',
          },
        ],
        items: [
          '维护情况：据 GitHub 发布，macOS 2.53.0 于 2026 年 12 月 14 日发布，Windows 1.16.0 于 2026 年 12 月 6 日发布，Linux 1.15.0 于 2026 年 10 月 22 日发布，仓库在 2026 年 12 月 24 日仍有提交；不适用项目停更警告。',
          '许可：据开源页面，应用（含云端后端）为 Apache-2.0；服务条款页面却仍描述一项有限的个人许可。',
          '云端：积分每 1,000 点 1 美元，充值 5 美元起，另加 6% 处理费，积分 12 个月后过期。',
          '开发者：隐私政策将在英国注册成立的 Ray Amjad LTD 列为提供方和数据控制者。',
          '依据：2026 年 12 月 26 日阅读的官网、文档、法律页面和 GitHub 发布，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测试 HyperWhisper。下文关于速度、准确度和隐私的说法均为开发者自己的陈述。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 HyperWhisper 之前',
        content: '**本地使用免费，但 HyperWhisper Cloud 积分带有不可退款的 6% 手续费并会过期，桌面应用的崩溃报告默认开启，网站上的许可表述也不一致。**',
        items: [
          '首页没有突出的内容：据[服务条款](https://www.hyperwhisper.com/zh/legal/terms-of-service)，积分每 1,000 点 1 美元，另加不可退款的 6% 处理费；首页称未使用的积分在购买 12 个月后过期。',
          '已知限制：据[系统要求](https://www.hyperwhisper.com/docs/system-requirements)，本地 Gemma 整理需要 Apple 芯片的 Mac，Linux 应用仅支持 amd64 上的 Ubuntu 22.04 及以上和 Debian 12 及以上，自动粘贴需要加入 `hyperwhisper-input` 用户组。',
          '注意：据[隐私政策](https://www.hyperwhisper.com/zh/legal/privacy-policy)，崩溃和性能诊断默认发送给 Sentry；使用自己的 API 密钥或 HyperWhisper Cloud 时，音频会发送给语音服务商。',
          '不明确：[开源页面](https://www.hyperwhisper.com/zh/open-source)写的是 Apache-2.0，但 2026 年 10 月 6 日更新的服务条款仍授予有限、可撤销的个人许可并禁止逆向工程；资料没有解释两者如何并存。',
          '替代方案：闭源的 [Superwhisper](/zh/power-local-llm/superwhisper-review)，或采用 AGPL-3.0 的 [Whispering](/zh/power-local-llm/whispering-review)。',
        ],
        note: '阅读于 2026 年 12 月 26 日；PromptQuorum 没有安装或测试 HyperWhisper。',
      },
      overview: {
        id: 'what-is-hyperwhisper',
        title: 'HyperWhisper 是什么？',
        content: [
          '**HyperWhisper 是一款听写应用，据官网介绍，会在光标所在处输入整理好的文字，可使用本地模型离线运行，也可使用你选择的云端模型。** 它的口号是“Polished text in any app.”，可在 macOS、Windows 和 Linux 上运行，提供邮件、笔记、代码、会议等写作模式。',
          '代码以 ray-amjad/hyperwhisper-app 之名公开在 GitHub 上，采用 Apache-2.0，官网称它由独立开发者 Ray Amjad 制作。隐私政策将在英国注册成立的 Ray Amjad LTD 列为提供方和数据控制者，服务条款适用英格兰和威尔士法律。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**HyperWhisper 从官网下载，提供 macOS、Windows 和 Linux 版本；macOS 也可用 Homebrew。**',
        ],
        columns: [
          '方式',
          '获取方法',
        ],
        rows: [
          {
            '方式': 'Mac（macOS 14.6 或更高，Apple 芯片或 Intel）',
            '获取方法': '[hyperwhisper.com 下载页](https://www.hyperwhisper.com/zh/download) 或 `brew install --cask hyperwhisper`',
          },
          {
            '方式': 'Windows 10 或 11（x64 或 ARM64）',
            '获取方法': '[hyperwhisper.com 下载页](https://www.hyperwhisper.com/zh/download)',
          },
          {
            '方式': 'Linux（Ubuntu 22.04+ 或 Debian 12+，amd64）',
            '获取方法': '[Linux 页面](https://www.hyperwhisper.com/zh/linux)和[安装指南](https://www.hyperwhisper.com/docs/linux-installation)',
          },
          {
            '方式': '官网',
            '获取方法': '[hyperwhisper.com](https://www.hyperwhisper.com/zh)',
          },
          {
            '方式': '隐私政策',
            '获取方法': '[hyperwhisper.com/zh/legal/privacy-policy](https://www.hyperwhisper.com/zh/legal/privacy-policy)',
          },
          {
            '方式': '源代码',
            '获取方法': '[github.com/ray-amjad/hyperwhisper-app](https://github.com/ray-amjad/hyperwhisper-app)',
          },
        ],
        note: '版本依据 GitHub 发布：macOS 2.53.0（2026 年 12 月 14 日）、Windows 1.16.0（2026 年 12 月 6 日）、Linux 1.15.0（2026 年 10 月 22 日）。云端积分以美元计价，充值 5 美元起。PromptQuorum 没有下载或运行这些安装包。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**文档要求 macOS 14.6 及以上、Windows 10 及以上、Ubuntu 22.04 及以上；系统页面没有内存下限，首页推荐 8 GB。**',
        ],
        columns: [
          '项目',
          '资料说明',
        ],
        rows: [
          {
            '项目': 'Mac',
            '资料说明': 'macOS 14.6（Sonoma）或更高，Apple 芯片或 Intel；在 Apple 芯片上本地 Whisper 和 Parakeet 使用 GPU 与神经网络引擎，Intel 使用 CPU；应用约 200 MB，另加每个本地模型 78 MB 至 3.1 GB',
          },
          {
            '项目': 'Windows',
            '资料说明': 'Windows 10 或更高（推荐 11），x64 或 ARM64（安装包不同）；内含 .NET 10 Desktop Runtime；约 300 MB 加模型；支持 DirectX 11 的 GPU 可加速本地模型',
          },
          {
            '项目': 'Linux',
            '资料说明': 'Ubuntu 22.04 或更高，或 Debian 12 或更高，仅 amd64，glibc 2.35 或更高，GNOME 或 KDE Plasma；Whisper 推荐支持 Vulkan 的 GPU',
          },
          {
            '项目': '本地整理',
            '资料说明': 'Gemma 4 模型约 3.1 GB 起（默认 E2B，推荐约 4 GB 内存）；Mac 上需要 Apple 芯片',
          },
          {
            '项目': '内存',
            '资料说明': '首页推荐 8 GB；系统要求页面未给出下限',
          },
        ],
        note: '速度和准确度均未测试，因此在你的硬件上的表现未知。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下每一项都来自官网或文档，均未测试。**',
        ],
        items: [
          '**本地转写。** Whisper 模型（文档称 101 种语言）、Parakeet V2（英语）和 V3（macOS 上 25 种欧洲语言，Windows 和 Linux 上 26 种），macOS 上另有 Apple Speech。',
          '**可选的本地整理。** Gemma 4 模型通过内置的 llama.cpp 服务器离线去除口头禅、修正标点并整理格式。',
          '**写作模式与词汇。** 邮件、笔记、代码、会议等模式，以及自定义词汇。',
          '**云端路线。** 用自己的 API 密钥连接 Groq、OpenAI、Deepgram、AssemblyAI、ElevenLabs、Mistral、Soniox 和 Google Gemini 等服务商，使用 Ollama 或 LM Studio 等兼容 OpenAI 的自定义端点，或使用 HyperWhisper Cloud 积分。',
          '**文件与流式。** 带静音检测的文件转写和实时流式转写。',
          '**自动化。** 面向其他工具的本地 API 和 MCP 服务器。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策和文档，HyperWhisper 有三条路径：本地模型让音频留在设备上，自己的 API 密钥让音频从设备直接发给服务商，HyperWhisper Cloud 则经开发者的边缘服务器转发给语音服务商。** 开发者称不存储音频和转写内容，但 Google Chirp 路线是例外，音频会在存储桶中短暂停留。',
          '桌面应用默认把崩溃和性能诊断连同安装标识符发送给 Sentry，政策称可在设置中关闭。本地模型从 Hugging Face 下载，据文档，对方会收到你的 IP 地址和文件名，但不会收到音频。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发者的陈述，不是审计结果。PromptQuorum 没有深入阅读源代码，也没有检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**想要免费离线听写的人**，在 Mac、Windows 或 Linux 上愿意下载本地模型。',
          '**注重隐私的用户**，希望把音频留在设备上，仅在有意时才使用云端路线。',
          '**开发者**，需要本地 API、MCP 服务器和可阅读的 Apache-2.0 公开代码。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**准确度与速度。** 首页宣称比打字快“5 倍”、“99%”准确率和“低于 700 毫秒”延迟；均无独立验证，PromptQuorum 也没有测试录音。',
          '**许可表述。** 服务条款和 Apache-2.0 的说法不一致，资料没有加以调和。',
          '**隐私说法。** 离线运行和不存储的说法没有对照代码或网络流量验证。',
          '**Linux 成熟度。** 文档称 Linux 为第 1 版，其在 GitHub 上的最新发布早于 macOS 和 Windows。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Superwhisper](/zh/power-local-llm/superwhisper-review)',
            '平台': 'Mac、Windows、Linux、iPhone、Android',
            '价格 / 许可': '有免费方案 / 付费 Pro，闭源',
            '主要区别': '使用设备端和云端模型的听写，带移动应用',
          },
          {
            '应用': '[Whispering](/zh/power-local-llm/whispering-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费 / AGPL-3.0',
            '主要区别': '开源听写，使用本地模型或你选择的云服务',
          },
          {
            '应用': '[Spokenly](/zh/power-local-llm/spokenly-review)',
            '平台': 'Mac、Windows、Linux、iPhone、Android',
            '价格 / 许可': '免费增值 / 闭源',
            '主要区别': '使用免费的设备端 Whisper 和 Parakeet 模型的听写',
          },
          {
            '应用': '[MacWhisper](/zh/power-local-llm/macwhisper-review)',
            '平台': 'Mac、iPhone、iPad',
            '价格 / 许可': '免费增值 / 专有',
            '主要区别': '在苹果设备上用本地 Whisper 和 Parakeet 转写文件并听写',
          },
        ],
        note: '竞品信息经常变化，请在各应用自己的页面上确认当前价格、许可和平台。没有一款与 HyperWhisper 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'HyperWhisper 免费吗？',
            a: '据开源页面，使用所有本地模型的本地转写免费且不限量。HyperWhisper Cloud 是可选的，用预付积分支付。',
          },
          {
            q: 'HyperWhisper Cloud 积分要花多少钱？',
            a: '服务条款把积分定为每 1,000 点 1 美元，另加不可退款的 6% 处理费；充值 5 美元起，首页称积分 12 个月后过期。使用自己的 API 密钥不消耗积分。',
          },
          {
            q: 'HyperWhisper 是开源的吗？',
            a: '开源页面称桌面应用和云端后端采用 Apache-2.0，GitHub 仓库也带有该许可。服务条款的措辞不同；这不构成法律建议。',
          },
          {
            q: '谁开发 HyperWhisper？',
            a: '隐私政策将在英国注册成立的 Ray Amjad LTD 列为提供方和数据控制者；官网称它由独立开发者 Ray Amjad 制作。',
          },
          {
            q: 'HyperWhisper 的最新版本是什么？',
            a: 'GitHub 发布列出 macOS 2.53.0（2026 年 12 月 14 日）、Windows 1.16.0（2026 年 12 月 6 日）和 Linux 1.15.0（2026 年 10 月 22 日）。核对于 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'HyperWhisper 是一款更新活跃的听写应用，据官网介绍，可在 Mac、Windows 和 Linux 上用本地模型离线转写，并以 Apache-2.0 免费开源。另一方面，云端积分另收 6% 手续费且会过期，桌面崩溃报告默认开启，服务条款的措辞与开源说法不符，这里也没有测试任何速度、准确度或隐私说法。建议先试本地模式，检查 Sentry 设置，只有在接受音频离开设备时才使用云端路线。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[HyperWhisper 官网](https://www.hyperwhisper.com/zh) — 产品概述、平台与云端选项，核对于 2026 年 12 月 26 日。',
          '[开源页面](https://www.hyperwhisper.com/zh/open-source) — Apache-2.0 说明。',
          '[文档：系统要求](https://www.hyperwhisper.com/docs/system-requirements)和[模型](https://www.hyperwhisper.com/docs/models) — 各平台限制与本地模型。',
          '[隐私政策](https://www.hyperwhisper.com/zh/legal/privacy-policy)和[数据隐私文档](https://www.hyperwhisper.com/docs/data-privacy) — 数据流向，政策更新于 2026 年 11 月 24 日。',
          '[服务条款](https://www.hyperwhisper.com/zh/legal/terms-of-service) — 积分、手续费与许可措辞，更新于 2026 年 10 月 6 日。',
          '[GitHub 发布](https://github.com/ray-amjad/hyperwhisper-app/releases) — macOS 2.53.0、Windows 1.16.0 和 Linux 1.15.0。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Superwhisper 评测](/zh/power-local-llm/superwhisper-review) — 覆盖五个平台、使用本地和云端模型的听写。',
          '[Whispering 评测](/zh/power-local-llm/whispering-review) — 采用 AGPL 的免费桌面听写。',
          '[Spokenly 评测](/zh/power-local-llm/spokenly-review) — 使用免费设备端模型的听写。',
          '[MacWhisper 评测](/zh/power-local-llm/macwhisper-review) — 面向苹果设备的本地 Whisper 转写。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'HyperWhisper 리뷰: 로컬은 무료, 클라우드 크레딧은 별도',
    seoTitle: 'HyperWhisper 리뷰: 로컬은 무료, 클라우드는 별도',
    intro: '[HyperWhisper](https://www.hyperwhisper.com/ko)는 macOS, Windows, Linux용 음성 받아쓰기 앱으로, 공식 사이트에 따르면 로컬 Whisper와 Parakeet 모델로 오프라인 전사가 가능하며 Apache-2.0 무료 오픈소스입니다. 선택 사항인 클라우드 경로는 6% 처리 수수료가 붙는 선불 크레딧으로 결제합니다. 이 리뷰는 2026년 12월 26일에 확인한 공식 사이트, 문서, 법적 페이지, GitHub 릴리스를 바탕으로 하며 PromptQuorum은 설치하거나 실행하지 않았습니다.',
    metaDescription: 'HyperWhisper는 오프라인 모델로 작동하는 Apache-2.0 받아쓰기 앱(Mac, Windows, Linux)입니다. 선택형 클라우드 크레딧은 수수료 6%가 붙고 만료됩니다.',
    twitterDescription: 'HyperWhisper 리뷰: 로컬 모델을 쓰는 무료 오픈소스 받아쓰기(Mac, Windows, Linux). 선택형 클라우드 크레딧의 비용과 출처가 열어 둔 부분을 정리했습니다.',
    audience: 'HyperWhisper가 오프라인에서 무엇을 하는지, 선택형 클라우드 크레딧에 얼마가 드는지, 세 플랫폼의 버전이 어떻게 다른지, 출처로 확인하지 못한 내용이 무엇인지 알고 싶은 사람.',
    readTime: '7분 소요',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'HyperWhisper 리뷰',
    targetKeywords: [
      'hyperwhisper 리뷰',
      'hyperwhisper mac',
      'hyperwhisper windows',
      'hyperwhisper linux',
      'hyperwhisper 클라우드 크레딧',
      'hyperwhisper 오픈소스',
      'hyperwhisper 오프라인 받아쓰기',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**HyperWhisper(macOS 버전 2.53.0, 2026년 12월 14일 공개)는 공식 사이트에 따르면 로컬 모드가 완전히 오프라인으로 작동하는 받아쓰기 앱이며, 코드는 2026년 6월 30일부터 Apache-2.0 오픈소스입니다.** 로컬 전사는 무료이고 선택형 HyperWhisper Cloud만 유료이며, 여기에 설명한 모든 동작은 개발사의 주장입니다.',
    quickAnswerTop: {
      ko: {
        question: 'HyperWhisper는 오프라인에서 작동하나요?',
        answer: '공식 사이트와 개인정보 문서에 따르면 로컬 모드에서는 가능합니다. 음성은 Whisper, Parakeet 등 로컬 모델과 함께 기기에 머물며 인터넷이나 API 키가 필요 없습니다. 자신의 API 키든 HyperWhisper Cloud든 클라우드 경로에서는 음성이 음성 인식 사업자에게 전송됩니다.',
        bullets: [
          '문서가 든 로컬 모델에는 Whisper, Parakeet, 선택형 텍스트 정리용 Gemma 4가 있습니다.',
          '오픈소스 페이지에 따르면 로컬 전사는 무료이며 무제한입니다.',
          'HyperWhisper Cloud는 구독이 아니라 선불 크레딧 방식입니다.',
          '개인정보 처리방침에 따르면 데스크톱 앱은 끄지 않는 한 충돌 진단을 Sentry로 보냅니다.',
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
        label: 'HyperWhisper를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'HyperWhisper란?',
        anchor: 'what-is-hyperwhisper',
      },
      {
        label: '입수 방법',
        anchor: 'get-it',
      },
      {
        label: '필요한 사양',
        anchor: 'requirements',
      },
      {
        label: '출처로 확인된 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보 보호',
        anchor: 'privacy',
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
        label: '경쟁 제품과 대안',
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
        label: '관련 글',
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
            text: 'HyperWhisper는 Mac, Windows, Linux용 무료 오픈소스 받아쓰기 앱으로, 로컬 모델로 오프라인 전사하며 유료 클라우드 크레딧은 선택 사항입니다.',
          },
          {
            type: 'plain-terms',
            text: '단축키를 누르고 말하면 다듬어진 텍스트가 커서 위치에 붙습니다. 개발사에 따르면 로컬 모드에서는 음성 모델이 사용자의 기기에서 실행됩니다.',
          },
        ],
        items: [
          '유지보수: GitHub 릴리스에 따르면 macOS 2.53.0은 2026년 12월 14일, Windows 1.16.0은 2026년 12월 6일, Linux 1.15.0은 2026년 10월 22일에 나왔고, 저장소에는 2026년 12월 24일 커밋이 있었습니다. 방치된 프로젝트 경고는 해당하지 않습니다.',
          '라이선스: 오픈소스 페이지에 따르면 앱은 클라우드 백엔드를 포함해 Apache-2.0이지만, 이용 약관 페이지는 여전히 제한적인 개인 라이선스를 설명합니다.',
          '클라우드: 크레딧은 1,000개당 1달러, 충전은 5달러부터이고 6% 처리 수수료가 붙으며 크레딧은 12개월 뒤 만료됩니다.',
          '개발사: 개인정보 처리방침은 영국에 설립된 Ray Amjad LTD를 제공자이자 데이터 관리자로 밝힙니다.',
          '근거: 2026년 12월 26일에 확인한 공식 사이트, 문서, 법적 페이지, GitHub 릴리스. 직접 사용해 검증하지는 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 HyperWhisper를 설치하거나 실행하거나 측정하지 않았습니다. 아래의 속도, 정확도, 개인정보 관련 설명은 개발사의 주장입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'HyperWhisper를 설치하기 전에',
        content: '**로컬 사용은 무료이지만 HyperWhisper Cloud 크레딧에는 환불되지 않는 6% 수수료가 붙고 만료되며, 데스크톱 앱의 충돌 보고는 기본으로 켜져 있고, 사이트의 라이선스 표기도 일관되지 않습니다.**',
        items: [
          '첫 화면이 앞세우지 않는 점: [이용 약관](https://www.hyperwhisper.com/ko/legal/terms-of-service)에 따르면 크레딧은 1,000개당 1달러에 환불되지 않는 6% 처리 수수료가 더해지며, 첫 화면은 쓰지 않은 크레딧이 구매 후 12개월에 만료된다고 밝힙니다.',
          '알려진 제한: [시스템 요구 사항](https://www.hyperwhisper.com/docs/system-requirements)에 따르면 로컬 Gemma 정리에는 Apple silicon Mac이 필요하고, Linux 앱은 amd64의 Ubuntu 22.04 이상과 Debian 12 이상만 지원하며, 자동 붙여넣기에는 `hyperwhisper-input` 그룹 소속이 필요합니다.',
          '주의: [개인정보 처리방침](https://www.hyperwhisper.com/ko/legal/privacy-policy)에 따르면 충돌 및 성능 진단은 기본적으로 Sentry로 전송되며, 자신의 API 키나 HyperWhisper Cloud를 쓰면 음성이 음성 인식 사업자에게 전송됩니다.',
          '불분명한 점: [오픈소스 페이지](https://www.hyperwhisper.com/ko/open-source)는 Apache-2.0이라고 하지만 2026년 10월 6일에 갱신된 이용 약관은 여전히 제한적이고 철회 가능한 개인 라이선스를 부여하며 리버스 엔지니어링을 금지합니다. 두 내용이 어떻게 양립하는지 출처는 설명하지 않습니다.',
          '대안: 비공개 소스의 [Superwhisper](/ko/power-local-llm/superwhisper-review), 또는 AGPL-3.0의 [Whispering](/ko/power-local-llm/whispering-review).',
        ],
        note: '2026년 12월 26일에 확인. PromptQuorum은 HyperWhisper를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-hyperwhisper',
        title: 'HyperWhisper란?',
        content: [
          '**HyperWhisper는 공식 사이트에 따르면 커서 위치에 다듬은 텍스트를 입력하는 받아쓰기 앱으로, 로컬 모델로 오프라인 사용하거나 선택한 클라우드 모델을 쓸 수 있습니다.** 슬로건은 “Polished text in any app.”이며 macOS, Windows, Linux에서 실행되고 이메일, 메모, 코드, 회의 같은 작성 모드를 제공합니다.',
          '코드는 GitHub의 ray-amjad/hyperwhisper-app로 Apache-2.0 아래 공개되어 있고, 사이트는 독립 개발자 Ray Amjad가 만들었다고 밝힙니다. 개인정보 처리방침은 영국에 설립된 Ray Amjad LTD를 제공자이자 데이터 관리자로 밝히며, 이용 약관에는 잉글랜드·웨일스 법이 적용됩니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**HyperWhisper는 공식 사이트에서 macOS, Windows, Linux용으로 내려받으며, macOS에서는 Homebrew도 쓸 수 있습니다.**',
        ],
        columns: [
          '방법',
          '입수 방법',
        ],
        rows: [
          {
            '방법': 'Mac(macOS 14.6 이상, Apple silicon 또는 Intel)',
            '입수 방법': '[hyperwhisper.com 다운로드 페이지](https://www.hyperwhisper.com/ko/download) 또는 `brew install --cask hyperwhisper`',
          },
          {
            '방법': 'Windows 10 또는 11(x64 또는 ARM64)',
            '입수 방법': '[hyperwhisper.com 다운로드 페이지](https://www.hyperwhisper.com/ko/download)',
          },
          {
            '방법': 'Linux(Ubuntu 22.04+ 또는 Debian 12+, amd64)',
            '입수 방법': '[Linux 페이지](https://www.hyperwhisper.com/ko/linux)와 [설치 가이드](https://www.hyperwhisper.com/docs/linux-installation)',
          },
          {
            '방법': '공식 사이트',
            '입수 방법': '[hyperwhisper.com](https://www.hyperwhisper.com/ko)',
          },
          {
            '방법': '개인정보 처리방침',
            '입수 방법': '[hyperwhisper.com/ko/legal/privacy-policy](https://www.hyperwhisper.com/ko/legal/privacy-policy)',
          },
          {
            '방법': '소스 코드',
            '입수 방법': '[github.com/ray-amjad/hyperwhisper-app](https://github.com/ray-amjad/hyperwhisper-app)',
          },
        ],
        note: 'GitHub 릴리스에 따른 버전: macOS 2.53.0(2026년 12월 14일), Windows 1.16.0(2026년 12월 6일), Linux 1.15.0(2026년 10월 22일). 클라우드 크레딧은 미국 달러로 책정되며 충전은 5달러부터입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. PromptQuorum은 설치 파일을 내려받거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**문서는 macOS 14.6 이상, Windows 10 이상, Ubuntu 22.04 이상을 요구합니다. 시스템 페이지에는 RAM 최소치가 없고 첫 화면은 8GB를 권장합니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'Mac',
            '출처의 설명': 'macOS 14.6(Sonoma) 이상, Apple silicon 또는 Intel. Apple silicon에서는 로컬 Whisper와 Parakeet이 GPU와 Neural Engine을 쓰고 Intel은 CPU를 씁니다. 앱 약 200MB에 로컬 모델당 78MB~3.1GB',
          },
          {
            '항목': 'Windows',
            '출처의 설명': 'Windows 10 이상(11 권장), x64 또는 ARM64(설치 파일 별도). .NET 10 Desktop Runtime 포함. 약 300MB와 모델. DirectX 11 GPU가 로컬 모델을 가속',
          },
          {
            '항목': 'Linux',
            '출처의 설명': 'Ubuntu 22.04 이상 또는 Debian 12 이상, amd64만, glibc 2.35 이상, GNOME 또는 KDE Plasma. Whisper에는 Vulkan 지원 GPU 권장',
          },
          {
            '항목': '로컬 정리',
            '출처의 설명': 'Gemma 4 모델은 약 3.1GB부터(기본 E2B, 메모리 약 4GB 권장). Mac에서는 Apple silicon 필요',
          },
          {
            '항목': 'RAM',
            '출처의 설명': '첫 화면은 8GB 권장. 시스템 요구 사항 페이지에는 최소치 없음',
          },
        ],
        note: '속도와 정확도는 테스트하지 않았으므로 사용자의 하드웨어에서의 성능은 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 공식 사이트나 문서에서 나온 것이며 검증하지 않았습니다.**',
        ],
        items: [
          '**로컬 전사.** Whisper 모델(문서상 101개 언어), Parakeet V2(영어)와 V3(macOS 유럽 25개 언어, Windows·Linux 26개 언어), macOS에서는 Apple Speech도 사용.',
          '**선택형 로컬 정리.** Gemma 4 모델이 내장 llama.cpp 서버로 오프라인에서 군말 제거, 문장부호 교정, 서식 정리를 합니다.',
          '**작성 모드와 어휘.** 이메일, 메모, 코드, 회의 같은 모드와 사용자 지정 어휘.',
          '**클라우드 경로.** Groq, OpenAI, Deepgram, AssemblyAI, ElevenLabs, Mistral, Soniox, Google Gemini 등에 자신의 API 키로 연결, Ollama나 LM Studio 같은 OpenAI 호환 엔드포인트, 또는 HyperWhisper Cloud 크레딧.',
          '**파일과 스트리밍.** 무음 감지를 갖춘 파일 전사와 실시간 스트리밍.',
          '**자동화.** 다른 도구용 로컬 API와 MCP 서버.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침과 문서에 따르면 HyperWhisper에는 세 경로가 있습니다. 로컬 모델은 음성을 기기에 두고, 자신의 API 키는 음성을 기기에서 사업자로 직접 보내며, HyperWhisper Cloud는 개발사의 엣지 서버를 거쳐 음성 인식 사업자로 보냅니다.** 개발사는 음성과 전사를 저장하지 않는다고 밝히지만, Google Chirp 경로는 예외로 음성이 잠시 저장소 버킷에 놓입니다.',
          '데스크톱 앱은 기본적으로 충돌과 성능 진단을 설치 식별자와 함께 Sentry로 보내며, 정책에 따르면 설정에서 끌 수 있습니다. 로컬 모델은 Hugging Face에서 내려받으며, 문서에 따르면 그쪽은 IP 주소와 파일 이름을 받지만 음성은 받지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 주장이며 감사 결과가 아닙니다. PromptQuorum은 소스 코드를 깊이 읽거나 네트워크 트래픽을 조사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**무료 오프라인 받아쓰기를 원하는 사람**으로, Mac, Windows, Linux에서 로컬 모델을 내려받아도 괜찮은 사람.',
          '**개인정보를 중시하는 사용자**로, 음성을 기기에 두고 클라우드 경로는 의도적으로만 쓰고 싶은 사람.',
          '**개발자**로, 로컬 API, MCP 서버, 읽을 수 있는 Apache-2.0 공개 코드가 필요한 사람.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**정확도와 속도.** 첫 화면은 타이핑보다 “5배” 빠름, “99%” 정확도, “700ms 미만” 지연을 내세우지만 독립 검증은 없고 PromptQuorum도 녹음을 테스트하지 않았습니다.',
          '**라이선스 표기.** 이용 약관과 Apache-2.0 설명이 다르며 출처는 이를 조정하지 않습니다.',
          '**개인정보 관련 주장.** 오프라인 작동과 비저장 주장은 코드나 네트워크 트래픽으로 확인하지 않았습니다.',
          '**Linux 성숙도.** 문서는 Linux를 버전 1이라 부르며, GitHub의 최신 릴리스는 macOS와 Windows보다 오래되었습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '핵심 차이',
        ],
        rows: [
          {
            '앱': '[Superwhisper](/ko/power-local-llm/superwhisper-review)',
            '플랫폼': 'Mac, Windows, Linux, iPhone, Android',
            '가격 / 라이선스': '무료 플랜 / 유료 Pro, 비공개 소스',
            '핵심 차이': '기기 내 모델과 클라우드 모델을 쓰는 받아쓰기, 모바일 앱 제공',
          },
          {
            '앱': '[Whispering](/ko/power-local-llm/whispering-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '핵심 차이': '로컬 모델 또는 원하는 클라우드 서비스를 쓰는 오픈소스 받아쓰기',
          },
          {
            '앱': '[Spokenly](/ko/power-local-llm/spokenly-review)',
            '플랫폼': 'Mac, Windows, Linux, iPhone, Android',
            '가격 / 라이선스': '프리미엄 모델 / 비공개 소스',
            '핵심 차이': '기기 내 무료 Whisper와 Parakeet 모델을 쓰는 받아쓰기',
          },
          {
            '앱': '[MacWhisper](/ko/power-local-llm/macwhisper-review)',
            '플랫폼': 'Mac, iPhone, iPad',
            '가격 / 라이선스': '프리미엄 모델 / 독점',
            '핵심 차이': 'Apple 기기에서 파일과 받아쓰기를 로컬 Whisper와 Parakeet으로 전사',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하세요. HyperWhisper와 비교 테스트한 앱은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'HyperWhisper는 무료인가요?',
            a: '오픈소스 페이지에 따르면 모든 로컬 모델을 쓰는 로컬 전사는 무료이며 무제한입니다. HyperWhisper Cloud는 선택 사항이며 선불 크레딧으로 결제합니다.',
          },
          {
            q: 'HyperWhisper Cloud 크레딧은 얼마인가요?',
            a: '이용 약관은 크레딧을 1,000개당 1달러로 정하고 환불되지 않는 6% 처리 수수료를 더합니다. 충전은 5달러부터이며 첫 화면에 따르면 크레딧은 12개월 뒤 만료됩니다. 자신의 API 키를 쓰면 크레딧이 소모되지 않습니다.',
          },
          {
            q: 'HyperWhisper는 오픈소스인가요?',
            a: '오픈소스 페이지는 데스크톱 앱과 클라우드 백엔드가 Apache-2.0이라고 밝히며 GitHub 저장소에도 같은 라이선스가 있습니다. 이용 약관의 표현은 다르며, 법률 자문이 아닙니다.',
          },
          {
            q: 'HyperWhisper는 누가 만드나요?',
            a: '개인정보 처리방침은 영국에 설립된 Ray Amjad LTD를 제공자이자 데이터 관리자로 밝히며, 사이트는 독립 개발자 Ray Amjad가 만들었다고 말합니다.',
          },
          {
            q: 'HyperWhisper의 최신 버전은 무엇인가요?',
            a: 'GitHub 릴리스에는 macOS 2.53.0(2026년 12월 14일), Windows 1.16.0(2026년 12월 6일), Linux 1.15.0(2026년 10월 22일)이 있습니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'HyperWhisper는 공식 사이트에 따르면 Mac, Windows, Linux에서 로컬 모델로 오프라인 전사하며 Apache-2.0 무료 오픈소스인, 릴리스가 활발한 받아쓰기 앱입니다. 반면 클라우드 크레딧에는 6% 수수료와 만료가 있고, 데스크톱 충돌 보고는 기본으로 켜져 있으며, 이용 약관의 표현은 오픈소스 설명과 맞지 않고, 속도·정확도·개인정보 관련 주장은 여기서 검증하지 않았습니다. 먼저 로컬 모드를 써 보고 Sentry 설정을 확인하며, 음성이 기기 밖으로 나가도 괜찮을 때만 클라우드 경로를 쓰세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[HyperWhisper 공식 사이트](https://www.hyperwhisper.com/ko) — 제품 개요, 플랫폼, 클라우드 옵션(2026년 12월 26일 확인).',
          '[오픈소스 페이지](https://www.hyperwhisper.com/ko/open-source) — Apache-2.0 설명.',
          '[문서: 시스템 요구 사항](https://www.hyperwhisper.com/docs/system-requirements)과 [모델](https://www.hyperwhisper.com/docs/models) — 플랫폼별 제한과 로컬 모델.',
          '[개인정보 처리방침](https://www.hyperwhisper.com/ko/legal/privacy-policy)과 [데이터 개인정보 문서](https://www.hyperwhisper.com/docs/data-privacy) — 데이터 흐름(방침 갱신 2026년 11월 24일).',
          '[이용 약관](https://www.hyperwhisper.com/ko/legal/terms-of-service) — 크레딧, 수수료, 라이선스 표현(갱신 2026년 10월 6일).',
          '[GitHub 릴리스](https://github.com/ray-amjad/hyperwhisper-app/releases) — macOS 2.53.0, Windows 1.16.0, Linux 1.15.0.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Superwhisper 리뷰](/ko/power-local-llm/superwhisper-review) — 로컬 모델과 클라우드 모델을 쓰는 다섯 플랫폼용 받아쓰기.',
          '[Whispering 리뷰](/ko/power-local-llm/whispering-review) — AGPL 라이선스의 무료 데스크톱 받아쓰기.',
          '[Spokenly 리뷰](/ko/power-local-llm/spokenly-review) — 기기 내 무료 모델을 쓰는 받아쓰기.',
          '[MacWhisper 리뷰](/ko/power-local-llm/macwhisper-review) — Apple 기기용 로컬 Whisper 전사.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구의 전체 카탈로그.',
        ],
      },
    },
  },
}
