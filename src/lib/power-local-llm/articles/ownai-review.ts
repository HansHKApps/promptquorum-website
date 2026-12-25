// ownAI Review: which setup keeps prompts off the maker's servers (FeatureAppPost)
// Slug: ownai-review
// Companion to: openclaw-review, goose-review, hermes-desktop-review, atomic-bot-review
// Sources (all read 2026-12-26, no hands-on testing): ownai.com (home, /en/download, /en/privacy, /en/legal), code.ownai.com/ownAI/ownAI
// (README = Mozilla Public License 2.0, releases page, release v0.14.0 published 2026-12-11 with notes and asset list, issues page: 0 open).
// robots.txt of ownai.com and code.ownai.com read first; code.ownai.com /api/ is disallowed and was not requested.
// HQ: privacy policy and legal notice both name Jan Pawellek, Karlsruhe, Germany. Only price figure is vendor-billed USD (bonus credits of $5.00):
// de/fr/es/ja/pt/ko carry the canonical fallback note in the Get It note. geo-translation: APPLIED (8 locales). ja/ko local example: none found.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://ownai.com',
    nugget: {
      angle: 'data flow by setup',
      fact: 'With ownAI Credits prompts and responses pass through the maker’s LiteLLM proxy to the AI provider; with your own API key or a local model they are not routed through its infrastructure, per the privacy policy.',
      sourceUrl: 'https://ownai.com/en/privacy',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'ownAI Review: Which Setup Keeps Your Prompts Off Its Servers',
    seoTitle: 'ownAI Review: Which Setup Keeps Prompts Off Its Servers',
    intro: 'ownAI is a personal AI agent app for Mac, Windows, Linux and Android that, per its maker, can run a local model on your device or use cloud models with credits or your own key. This review reflects its website, privacy policy, legal notice, README and release page read on 26 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'ownAI, a personal AI agent app under MPL 2.0, sends prompts through its proxy only with credits; own keys and local models skip it. Platforms and privacy.',
    twitterDescription: 'ownAI, a personal AI agent app under MPL 2.0, sends prompts through its proxy only with credits; own keys and local models skip it. Platforms and privacy.',
    audience: 'People who want to know whether ownAI can run a local model, which setup sends prompts through the maker’s servers, what the license is and which claims the sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ownAI review',
    targetKeywords: [
      'ownai review',
      'ownai',
      'ownai.com',
      'ownai personal ai agent',
      'ownai local model',
      'ownai credits',
      'ownai mpl 2.0',
      'ownai download',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
      'Android phone',
    ],
    leadAnswerBlock: '**ownAI (version 0.14.0, released 11 December 2026) is a personal AI agent app with public installers for desktop and Android, and it can run a local model on your device.** Whether your prompts pass through the maker’s servers depends on the setup you choose, and every behavior described here is the project’s own statement.',
    quickAnswerTop: {
      en: {
        question: 'Does ownAI send my prompts to its servers?',
        answer: 'Only with ownAI Credits, per its privacy policy: prompts and responses then pass through the maker’s proxy to the AI provider. With your own API key or a local model, the policy says they are not routed through the maker’s infrastructure.',
        bullets: [
          'Installers exist for Windows, macOS, Linux and Android on the release page.',
          'Three setups are offered: credits, your own keys (Anthropic, OpenAI, Ollama) or a model on your device.',
          'Per the README, the code is under the Mozilla Public License 2.0 and there is no telemetry.',
          'Image understanding with a local model needs a one-time extra download.',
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
        label: 'Before You Install ownAI',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is ownAI?',
        anchor: 'what-is-ownai',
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
            text: 'ownAI is a personal AI agent app that remembers your conversations and can write its own small programs, with cloud or on-device models.',
          },
          {
            type: 'plain-terms',
            text: 'You install one app, pick credits, your own API key or a model that runs on your device, and talk to an agent that, according to the project, keeps one continuous conversation and learns skills.',
          },
        ],
        items: [
          'Maintenance: version 0.14.0 was published on 11 December 2026 and the release page shows 18 releases; no stale-project warning applies.',
          'Setups: ownAI Credits, your own keys for Anthropic, OpenAI or Ollama, or a downloaded model on your device.',
          'License: the README states the Mozilla Public License 2.0; the website says only “open source”.',
          'Maker: the legal notice names Jan Pawellek in Karlsruhe, Germany.',
          'Basis: website, privacy policy, README and release notes, read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked ownAI. Speed, quality and privacy statements below are the project’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install ownAI',
        content: '**What leaves your device depends on the setup: ownAI Credits route prompts through the maker’s proxy, while your own key or a local model does not.**',
        items: [
          'What the website does not lead with: the home page calls ownAI “open source” without naming a license; the [README](https://code.ownai.com/ownAI/ownAI) states the Mozilla Public License 2.0, and we found no price list for its credits on the website.',
          'Known limit: local models that understand images need “a one-time additional download” whose size the [0.14.0 release notes](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) do not give, and the sources publish no minimum RAM or disk figure.',
          'Be careful: per the [privacy policy](https://ownai.com/en/privacy), account, usage and cost records are stored on the maker’s servers when you use credits, and optional sync keeps unencrypted metadata such as timestamps and device names.',
          'Alternatives: [OpenClaw](/power-local-llm/openclaw-review), [Goose](/power-local-llm/goose-review) or [Hermes Desktop](/power-local-llm/hermes-desktop-review).',
          'What this page adds: the data-flow differences between the three setups, with the maker’s own statements attributed.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested ownAI.',
      },
      overview: {
        id: 'what-is-ownai',
        title: 'What Is ownAI?',
        content: [
          '**ownAI is a personal AI agent that, per its website, keeps one continuous conversation, remembers what matters, and can write its own JavaScript programs and skills in the SKILL.md format.** The README adds hierarchical memory with local embeddings, projects with granted folders, scheduled tasks, browser use and several independent AIs that can be shared as kits.',
          'The app is built with Tauri 2.0 and published at [ownai.com](https://ownai.com), with its source on the maker’s own server at [code.ownai.com](https://code.ownai.com/ownAI/ownAI). The interface is available in English and German. The legal notice names Jan Pawellek as the responsible person, with an address in Karlsruhe, Germany.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**ownAI is downloaded from its website or from the release page, with one installer per platform.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Windows',
            'How to get it': '[ownAI_0.14.0_x64-setup.exe](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) or an .msi package',
          },
          {
            Option: 'Mac',
            'How to get it': '[ownAI_0.14.0_universal.dmg](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)',
          },
          {
            Option: 'Linux',
            'How to get it': 'AppImage, .deb or .rpm for x86-64 and ARM64, listed on the [release page](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)',
          },
          {
            Option: 'Android',
            'How to get it': '[ownAI_0.14.0_arm64.apk](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) (direct APK)',
          },
          {
            Option: 'iPhone and iPad',
            'How to get it': 'Per the README, through the App Store; PromptQuorum did not open the store listing',
          },
          {
            Option: 'Website',
            'How to get it': '[ownai.com](https://ownai.com)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[ownai.com/en/privacy](https://ownai.com/en/privacy)',
          },
          {
            Option: 'Source code',
            'How to get it': '[code.ownai.com/ownAI/ownAI](https://code.ownai.com/ownAI/ownAI)',
          },
        ],
        note: 'Version reviewed: 0.14.0, published on 11 December 2026 per the release page, which is the latest upstream update at the time of checking. The desktop installers range from about 22 to 132 MiB; models are downloaded separately. Per the download page, new users get $5.00 in free bonus credits when starting with credits, and small local models are described as free without an account; no price list was found. PromptQuorum did not download or run the installers.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The sources publish no minimum RAM, disk or GPU figure; what you need depends mostly on the model you run.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'Windows, macOS, Linux (x86-64 and ARM64), Android; iPhone and iPad per the README',
          },
          {
            Item: 'Local model',
            'What the sources say': '“Suggests a model that fits your hardware and downloads it once”; any GGUF file works, per the README',
          },
          {
            Item: 'Local vision',
            'What the sources say': 'Image support with local models needs a one-time additional download of unstated size',
          },
          {
            Item: 'Cloud models',
            'What the sources say': 'ownAI Credits, or your own Anthropic or OpenAI key, or Ollama credentials',
          },
          {
            Item: 'Account',
            'What the sources say': 'Not needed for small local models, per the download page',
          },
        ],
        note: 'No hardware minimum is published, so speed on your device is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the website, README or release notes; none has been tested.**',
        ],
        items: [
          '**Continuous conversation.** One ongoing chat with hierarchical memory and semantic search over local embeddings.',
          '**Self-written programs and skills.** The agent can write JavaScript programs, run in a sandboxed interpreter, and skills in the SKILL.md format.',
          '**Projects and tasks.** Projects with granted folders and sandboxed commands, scheduled tasks and browser use.',
          '**Several AIs and kits.** Independent AIs with their own charters, shareable as `.ownaikit` kits.',
          '**Models.** Credits, your own keys (Anthropic, OpenAI, Ollama) or an on-device model; version 0.14.0 adds images in chat.',
          '**Sync.** Optional encrypted sync between devices, with content encrypted on the device before upload, per the privacy policy.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the privacy policy, with a local model or your own API key your prompts and responses are not routed through the maker’s infrastructure; with ownAI Credits they pass through a LiteLLM proxy to the AI provider.** The README adds that there is no telemetry and that the only data leaving the machine is the AI traffic you configure.',
          'The policy, whose controller is named as Jan Pawellek in Karlsruhe, also says account details, session cookies, server logs, credit usage and cost records, and feedback answers go to the maker’s servers, and checkout data goes to Stripe, though credits can also be activated manually by invoice. For sync, the policy says the servers hold ciphertext plus unencrypted metadata (counts, sizes, timestamps, device names) and that a lost passphrase cannot be recovered.',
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
          '**People who want a personal agent with memory** and are willing to try a young project that changes quickly.',
          '**Users who prefer to choose where prompts go:** a local model, their own key or hosted credits.',
          '**Users in Germany or the EU** who want a maker with a named operator and address in Germany.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Quality and speed.** The project publishes no benchmark and PromptQuorum ran no tasks.',
          '**Privacy statements.** The no-telemetry and local-model claims were not checked against the code or network traffic.',
          '**Hardware needs.** No minimum RAM, disk or GPU is published, and the local vision download size is not stated.',
          '**Mobile local models.** The sources do not say whether on-device models run on phones.',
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
            App: '[OpenClaw](/power-local-llm/openclaw-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source agent framework where models and agent harnesses are plugins',
          },
          {
            App: '[Goose](/power-local-llm/goose-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Local-first agent for coding and automation, governed by the Linux Foundation',
          },
          {
            App: '[Hermes Desktop](/power-local-llm/hermes-desktop-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Community desktop app for Hermes Agent with local servers or cloud providers',
          },
          {
            App: '[Atomic Bot](/power-local-llm/atomic-bot-review)',
            Platforms: 'Mac, Windows',
            'Price / license': 'Free local use (PolyForm Noncommercial) / paid hosted plans',
            'Key difference': 'Desktop and cloud coworker on the OpenClaw stack',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against ownAI.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does ownAI run without internet?',
            a: 'The privacy policy says a local model keeps data on your device, and the download page says small models run on your device without an account. PromptQuorum has not tested ownAI with the network off.',
          },
          {
            q: 'What license does ownAI use?',
            a: 'The README states the Mozilla Public License 2.0; the website calls it open source without naming a license. This is not legal advice.',
          },
          {
            q: 'Is ownAI free?',
            a: 'Per the download page, small local models are free and new users get $5.00 in bonus credits; we found no price list for further credits. A price list may exist that we did not find.',
          },
          {
            q: 'Who makes ownAI?',
            a: 'The legal notice and privacy policy name Jan Pawellek, Liebigstrasse 12, 76135 Karlsruhe, Germany.',
          },
          {
            q: 'What is the latest version of ownAI?',
            a: 'The latest release is [v0.14.0](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0), published on 11 December 2026. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'ownAI is a fast-moving personal agent app that, per its maker, lets you choose between credits, your own key and a local model, and states clearly in its privacy policy which setup routes prompts through its proxy. Against that, no hardware requirements are published, we found no credit price list, the website leaves out the license, and none of its privacy or speed claims was tested here. Try it first with a local model on non-sensitive content and read the privacy policy before buying credits.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[ownAI website](https://ownai.com) — product summary and setup options, read 26 December 2026.',
          '[ownAI privacy policy](https://ownai.com/en/privacy) — data flow for credits, own keys, local models and sync.',
          '[ownAI legal notice](https://ownai.com/en/legal) — responsible person and address.',
          '[ownAI source repository](https://code.ownai.com/ownAI/ownAI) — README with license and setup options.',
          '[ownAI release v0.14.0](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) — release notes and installer list.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[OpenClaw Review](/power-local-llm/openclaw-review) — an open-source agent framework with installers.',
          '[Goose Review](/power-local-llm/goose-review) — a local-first agent for coding and automation.',
          '[Hermes Desktop Review](/power-local-llm/hermes-desktop-review) — a community desktop app for Hermes Agent.',
          '[Atomic Bot Review](/power-local-llm/atomic-bot-review) — a desktop and cloud AI coworker.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'ownAI Review: Which Setup Keeps Your Prompts Off Its Servers',
      description: 'ownAI review: personal AI agent app for desktop and Android with optional local model. Which setups send prompts through the maker’s proxy, license, platforms and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/ownai-review',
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
        audienceType: 'People evaluating a personal AI agent app that can use local models',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'ownAI',
          url: 'https://ownai.com',
          applicationCategory: 'ProductivityApplication',
          operatingSystem: 'Windows, macOS, Linux, Android',
          softwareVersion: '0.14.0',
          license: 'https://www.mozilla.org/MPL/2.0/',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/ownai-review',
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
          name: 'ownAI Review',
          item: 'https://www.promptquorum.com/power-local-llm/ownai-review',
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
    title: 'ownAI-Rezension: Welche Einrichtung hält Ihre Eingaben von den Servern fern',
    seoTitle: 'ownAI-Rezension: Welche Einrichtung bleibt serverfrei',
    intro: 'ownAI ist eine KI-Agenten-App für Mac, Windows, Linux und Android, die laut Hersteller ein lokales Modell auf Ihrem Gerät ausführen oder Cloud-Modelle per Guthaben oder eigenem Schlüssel nutzen kann. Diese Rezension gibt Website, Datenschutzerklärung, Impressum, README und Release-Seite wieder, gelesen am 26. Dezember 2026; PromptQuorum hat die App weder installiert noch ausgeführt.',
    metaDescription: 'ownAI, eine persönliche KI-Agenten-App unter MPL 2.0, leitet Eingaben nur mit Guthaben über den Proxy; eigener Schlüssel und lokale Modelle nicht.',
    twitterDescription: 'ownAI, eine persönliche KI-Agenten-App unter MPL 2.0, leitet Eingaben nur mit Guthaben über den Proxy; eigener Schlüssel und lokale Modelle nicht.',
    audience: 'Menschen, die wissen möchten, ob ownAI ein lokales Modell ausführen kann, welche Einrichtung Eingaben über die Server des Herstellers leitet, welche Lizenz gilt und welche Angaben die Quellen unbestätigt lassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ownAI Rezension',
    targetKeywords: [
      'ownai rezension',
      'ownai',
      'ownai.com',
      'ownai ki agent',
      'ownai lokales modell',
      'ownai guthaben',
      'ownai mpl 2.0',
      'ownai download',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
      'Android phone',
    ],
    leadAnswerBlock: '**ownAI (Version 0.14.0, veröffentlicht am 11. Dezember 2026) ist eine persönliche KI-Agenten-App mit öffentlichen Installern für Desktop und Android, die ein lokales Modell auf Ihrem Gerät ausführen kann.** Ob Ihre Eingaben über die Server des Herstellers laufen, hängt von der gewählten Einrichtung ab; jedes hier beschriebene Verhalten ist die Aussage des Projekts selbst.',
    quickAnswerTop: {
      de: {
        question: 'Sendet ownAI meine Eingaben an seine Server?',
        answer: 'Nur mit ownAI-Guthaben, laut Datenschutzerklärung: Eingaben und Antworten laufen dann über den Proxy des Herstellers zum KI-Anbieter. Mit eigenem API-Schlüssel oder lokalem Modell werden sie laut Erklärung nicht über die Infrastruktur des Herstellers geleitet.',
        bullets: [
          'Installer für Windows, macOS, Linux und Android stehen auf der Release-Seite.',
          'Drei Einrichtungen sind möglich: Guthaben, eigene Schlüssel (Anthropic, OpenAI, Ollama) oder ein Modell auf dem Gerät.',
          'Laut README steht der Code unter der Mozilla Public License 2.0, und es gibt keine Telemetrie.',
          'Bildverständnis mit einem lokalen Modell erfordert einen einmaligen Zusatzdownload.',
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
        label: 'Vor der Installation von ownAI',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist ownAI?',
        anchor: 'what-is-ownai',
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
            text: 'ownAI ist eine persönliche KI-Agenten-App, die sich an Ihre Gespräche erinnert und eigene kleine Programme schreiben kann, mit Cloud- oder Modellen auf dem Gerät.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren eine App, wählen Guthaben, einen eigenen API-Schlüssel oder ein Modell auf dem Gerät und sprechen mit einem Agenten, der laut Projekt ein durchgehendes Gespräch führt und Fähigkeiten lernt.',
          },
        ],
        items: [
          'Pflege: Version 0.14.0 erschien am 11. Dezember 2026, die Release-Seite zeigt 18 Releases; keine Warnung vor einem veralteten Projekt.',
          'Einrichtungen: ownAI-Guthaben, eigene Schlüssel für Anthropic, OpenAI oder Ollama oder ein heruntergeladenes Modell auf dem Gerät.',
          'Lizenz: Laut README die Mozilla Public License 2.0; die Website sagt nur „Open Source“.',
          'Hersteller: Das Impressum nennt Jan Pawellek in Karlsruhe, Deutschland.',
          'Grundlage: Website, Datenschutzerklärung, README und Release-Notizen, gelesen am 26. Dezember 2026, ohne eigenen Test.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat ownAI weder installiert, ausgeführt noch gemessen. Aussagen zu Tempo, Qualität und Datenschutz sind die des Projekts.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von ownAI',
        content: '**Was Ihr Gerät verlässt, hängt von der Einrichtung ab: ownAI-Guthaben leitet Eingaben über den Proxy des Herstellers, eigener Schlüssel oder lokales Modell nicht.**',
        items: [
          'Was die Website nicht vorne nennt: Die Startseite nennt ownAI „Open Source“, ohne Lizenz; die [README](https://code.ownai.com/ownAI/ownAI) nennt die Mozilla Public License 2.0, und auf der Website fanden wir keine Preisliste für Guthaben.',
          'Bekannte Grenze: Lokale Modelle mit Bildverständnis brauchen „einen einmaligen zusätzlichen Download“, dessen Größe die [Release-Notizen zu 0.14.0](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) nicht nennen; Mindestwerte für RAM oder Speicher werden nicht veröffentlicht.',
          'Vorsicht: Laut [Datenschutzerklärung](https://ownai.com/en/privacy) speichern die Server des Herstellers bei Guthaben Konto-, Nutzungs- und Kostendaten, und die optionale Synchronisierung hinterlässt unverschlüsselte Metadaten wie Zeitstempel und Gerätenamen.',
          'Alternativen: [OpenClaw](/de/power-local-llm/openclaw-review), [Goose](/de/power-local-llm/goose-review) oder [Hermes Desktop](/de/power-local-llm/hermes-desktop-review).',
          'Was diese Seite ergänzt: die Datenfluss-Unterschiede der drei Einrichtungen, mit den Aussagen des Herstellers als solche gekennzeichnet.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat ownAI weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-ownai',
        title: 'Was ist ownAI?',
        content: [
          '**ownAI ist laut Website ein persönlicher KI-Agent, der ein durchgehendes Gespräch führt, sich Wichtiges merkt und eigene JavaScript-Programme sowie Fähigkeiten im SKILL.md-Format schreiben kann.** Die README ergänzt ein hierarchisches Gedächtnis mit lokalen Embeddings, Projekte mit freigegebenen Ordnern, geplante Aufgaben, Browser-Nutzung und mehrere unabhängige KIs, die als Kits geteilt werden können.',
          'Die App basiert auf Tauri 2.0 und wird auf [ownai.com](https://ownai.com) angeboten; der Quellcode liegt auf dem eigenen Server des Herstellers unter [code.ownai.com](https://code.ownai.com/ownAI/ownAI). Die Oberfläche gibt es auf Englisch und Deutsch. Das Impressum nennt Jan Pawellek als Verantwortlichen, mit Anschrift in Karlsruhe, Deutschland.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**ownAI wird von der Website oder der Release-Seite geladen, mit einem Installer je Plattform.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie sie',
        ],
        rows: [
          {
            Option: 'Windows',
            'So erhalten Sie sie': '[ownAI_0.14.0_x64-setup.exe](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) oder ein .msi-Paket',
          },
          {
            Option: 'Mac',
            'So erhalten Sie sie': '[ownAI_0.14.0_universal.dmg](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)',
          },
          {
            Option: 'Linux',
            'So erhalten Sie sie': 'AppImage, .deb oder .rpm für x86-64 und ARM64, auf der [Release-Seite](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)',
          },
          {
            Option: 'Android',
            'So erhalten Sie sie': '[ownAI_0.14.0_arm64.apk](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) (direktes APK)',
          },
          {
            Option: 'iPhone und iPad',
            'So erhalten Sie sie': 'Laut README über den App Store; PromptQuorum hat den Store-Eintrag nicht geöffnet',
          },
          {
            Option: 'Website',
            'So erhalten Sie sie': '[ownai.com](https://ownai.com)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie sie': '[ownai.com/en/privacy](https://ownai.com/en/privacy)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie sie': '[code.ownai.com/ownAI/ownAI](https://code.ownai.com/ownAI/ownAI)',
          },
        ],
        note: 'Geprüfte Version: 0.14.0, laut Release-Seite am 11. Dezember 2026 veröffentlicht; das ist die jüngste Aktualisierung zum Prüfzeitpunkt. Die Desktop-Installer sind etwa 22 bis 132 MiB groß; Modelle werden separat geladen. Laut Download-Seite erhalten neue Nutzer 5,00 $ Bonusguthaben, und kleine lokale Modelle gelten als kostenlos ohne Konto; eine Preisliste fanden wir nicht. Preise in US-Dollar; die Preise in Deutschland können abweichen. PromptQuorum hat die Installer weder geladen noch ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Die Quellen nennen keinen Mindestwert für RAM, Speicher oder GPU; der Bedarf hängt vor allem vom Modell ab.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Was die Quellen sagen': 'Windows, macOS, Linux (x86-64 und ARM64), Android; iPhone und iPad laut README',
          },
          {
            Punkt: 'Lokales Modell',
            'Was die Quellen sagen': 'Laut README schlägt die App ein zur Hardware passendes Modell vor und lädt es einmal herunter; jede GGUF-Datei funktioniert',
          },
          {
            Punkt: 'Lokales Bildverständnis',
            'Was die Quellen sagen': 'Bildunterstützung mit lokalen Modellen braucht einen einmaligen Zusatzdownload unbekannter Größe',
          },
          {
            Punkt: 'Cloud-Modelle',
            'Was die Quellen sagen': 'ownAI-Guthaben oder eigener Anthropic- oder OpenAI-Schlüssel oder Ollama-Zugangsdaten',
          },
          {
            Punkt: 'Konto',
            'Was die Quellen sagen': 'Laut Download-Seite für kleine lokale Modelle nicht nötig',
          },
        ],
        note: 'Es wird keine Hardware-Untergrenze veröffentlicht, daher ist das Tempo auf Ihrem Gerät unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alles Folgende stammt aus Website, README oder Release-Notizen; nichts davon wurde getestet.**',
        ],
        items: [
          '**Durchgehendes Gespräch.** Ein fortlaufender Chat mit hierarchischem Gedächtnis und semantischer Suche über lokale Embeddings.',
          '**Selbst geschriebene Programme und Fähigkeiten.** Der Agent kann JavaScript-Programme in einem abgeschotteten Interpreter und Fähigkeiten im SKILL.md-Format schreiben.',
          '**Projekte und Aufgaben.** Projekte mit freigegebenen Ordnern und abgeschotteten Befehlen, geplante Aufgaben und Browser-Nutzung.',
          '**Mehrere KIs und Kits.** Unabhängige KIs mit eigener Charta, teilbar als `.ownaikit`-Kits.',
          '**Modelle.** Guthaben, eigene Schlüssel (Anthropic, OpenAI, Ollama) oder ein Modell auf dem Gerät; Version 0.14.0 fügt Bilder im Chat hinzu.',
          '**Synchronisierung.** Optionale verschlüsselte Synchronisierung zwischen Geräten; laut Datenschutzerklärung wird der Inhalt vor dem Hochladen auf dem Gerät verschlüsselt.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung werden Eingaben und Antworten mit lokalem Modell oder eigenem API-Schlüssel nicht über die Infrastruktur des Herstellers geleitet; mit ownAI-Guthaben laufen sie über einen LiteLLM-Proxy zum KI-Anbieter.** Die README fügt hinzu, es gebe keine Telemetrie, und nur der von Ihnen konfigurierte KI-Verkehr verlasse den Rechner.',
          'Die Erklärung, deren Verantwortlicher als Jan Pawellek in Karlsruhe genannt wird, nennt außerdem Kontodaten, Sitzungs-Cookies, Server-Protokolle, Guthaben-Nutzungs- und Kostendaten sowie Feedback-Antworten als Daten auf den Servern des Herstellers; Zahlungsdaten gehen an Stripe, Guthaben lässt sich aber auch manuell per Rechnung freischalten. Bei der Synchronisierung halten die Server laut Erklärung Chiffretext plus unverschlüsselte Metadaten (Anzahl, Größe, Zeitstempel, Gerätenamen), und eine verlorene Passphrase lässt sich nicht wiederherstellen.',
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
          '**Menschen, die einen persönlichen Agenten mit Gedächtnis wollen** und ein junges, schnell wachsendes Projekt ausprobieren möchten.',
          '**Nutzer, die selbst wählen, wohin Eingaben gehen:** lokales Modell, eigener Schlüssel oder gehostetes Guthaben.',
          '**Nutzer in Deutschland oder der EU**, die einen Hersteller mit benanntem Betreiber und Anschrift in Deutschland bevorzugen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Qualität und Tempo.** Das Projekt veröffentlicht keinen Benchmark, und PromptQuorum hat keine Aufgaben ausgeführt.',
          '**Datenschutzaussagen.** Die Angaben zu fehlender Telemetrie und lokalen Modellen wurden nicht an Code oder Netzwerkverkehr geprüft.',
          '**Hardwarebedarf.** Kein Mindestwert für RAM, Speicher oder GPU wird veröffentlicht, und die Größe des lokalen Bild-Downloads ist nicht angegeben.',
          '**Lokale Modelle auf dem Handy.** Die Quellen sagen nicht, ob Modelle auf dem Gerät auch auf Smartphones laufen.',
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
            App: '[OpenClaw](/de/power-local-llm/openclaw-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Quelloffenes Agenten-Framework, bei dem Modelle und Agenten-Harnesses Plugins sind',
          },
          {
            App: '[Goose](/de/power-local-llm/goose-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'Lokal ausgerichteter Agent für Programmieren und Automatisierung, von der Linux Foundation getragen',
          },
          {
            App: '[Hermes Desktop](/de/power-local-llm/hermes-desktop-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Community-Desktop-App für Hermes Agent mit lokalen Servern oder Cloud-Anbietern',
          },
          {
            App: '[Atomic Bot](/de/power-local-llm/atomic-bot-review)',
            Plattformen: 'Mac, Windows',
            'Preis / Lizenz': 'Lokale Nutzung kostenlos (PolyForm Noncommercial) / bezahlte gehostete Tarife',
            'Wichtigster Unterschied': 'Desktop- und Cloud-Kollege auf dem OpenClaw-Stack',
          },
        ],
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen auf der jeweiligen Seite. Keine der Apps wurde gegen ownAI getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Läuft ownAI ohne Internet?',
            a: 'Laut Datenschutzerklärung bleiben die Daten mit einem lokalen Modell auf Ihrem Gerät, und die Download-Seite sagt, kleine Modelle liefen ohne Konto auf dem Gerät. PromptQuorum hat ownAI nicht ohne Netzwerk getestet.',
          },
          {
            q: 'Welche Lizenz hat ownAI?',
            a: 'Die README nennt die Mozilla Public License 2.0; die Website nennt es Open Source, ohne Lizenz. Das ist keine Rechtsberatung.',
          },
          {
            q: 'Ist ownAI kostenlos?',
            a: 'Laut Download-Seite sind kleine lokale Modelle kostenlos, und neue Nutzer erhalten 5,00 $ Bonusguthaben; eine Preisliste für weiteres Guthaben fanden wir nicht. Möglicherweise gibt es eine, die wir nicht gefunden haben.',
          },
          {
            q: 'Wer macht ownAI?',
            a: 'Impressum und Datenschutzerklärung nennen Jan Pawellek, Liebigstrasse 12, 76135 Karlsruhe, Deutschland.',
          },
          {
            q: 'Was ist die neueste Version von ownAI?',
            a: 'Das neueste Release ist [v0.14.0](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0), veröffentlicht am 11. Dezember 2026. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'ownAI ist eine schnell wachsende persönliche Agenten-App, die laut Hersteller die Wahl zwischen Guthaben, eigenem Schlüssel und lokalem Modell lässt und in der Datenschutzerklärung klar sagt, welche Einrichtung Eingaben über den Proxy leitet. Dagegen stehen fehlende Hardware-Angaben, eine nicht gefundene Preisliste für Guthaben, eine Website ohne Lizenzangabe und Datenschutz- und Tempoaussagen, die hier nicht getestet wurden. Probieren Sie es zuerst mit einem lokalen Modell und unkritischen Inhalten und lesen Sie die Datenschutzerklärung, bevor Sie Guthaben kaufen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[ownAI-Website](https://ownai.com) — Produktübersicht und Einrichtungsoptionen, gelesen am 26. Dezember 2026.',
          '[ownAI-Datenschutzerklärung](https://ownai.com/en/privacy) — Datenfluss bei Guthaben, eigenen Schlüsseln, lokalen Modellen und Synchronisierung.',
          '[ownAI-Impressum](https://ownai.com/en/legal) — Verantwortlicher und Anschrift.',
          '[ownAI-Quellcode-Repository](https://code.ownai.com/ownAI/ownAI) — README mit Lizenz und Einrichtungsoptionen.',
          '[ownAI-Release v0.14.0](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) — Release-Notizen und Installerliste.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[OpenClaw-Rezension](/de/power-local-llm/openclaw-review) — ein quelloffenes Agenten-Framework mit Installern.',
          '[Goose-Rezension](/de/power-local-llm/goose-review) — ein lokal ausgerichteter Agent für Programmieren und Automatisierung.',
          '[Hermes-Desktop-Rezension](/de/power-local-llm/hermes-desktop-review) — eine Community-Desktop-App für Hermes Agent.',
          '[Atomic-Bot-Rezension](/de/power-local-llm/atomic-bot-review) — ein Desktop- und Cloud-KI-Kollege.',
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
    title: 'Análisis de ownAI: qué configuración mantiene tus mensajes fuera de sus servidores',
    seoTitle: 'ownAI: qué configuración no envía tus mensajes al servidor',
    intro: 'ownAI es una app de agente de IA personal para Mac, Windows, Linux y Android que, según su creador, puede ejecutar un modelo local en tu dispositivo o usar modelos en la nube con créditos o con tu propia clave. Este análisis recoge su web, política de privacidad, aviso legal, README y página de versiones, leídos el 26 de diciembre de 2026; PromptQuorum no la ha instalado ni ejecutado.',
    metaDescription: 'ownAI, un agente de IA personal con licencia MPL 2.0, solo envía tus mensajes por su proxy con créditos; con clave propia o modelo local, no.',
    twitterDescription: 'ownAI, un agente de IA personal con licencia MPL 2.0, solo envía tus mensajes por su proxy con créditos; con clave propia o modelo local, no.',
    audience: 'Personas que quieren saber si ownAI puede ejecutar un modelo local, qué configuración envía los mensajes por los servidores del creador, qué licencia tiene y qué afirmaciones dejan sin confirmar las fuentes.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de ownAI',
    targetKeywords: [
      'análisis ownai',
      'ownai',
      'ownai.com',
      'ownai agente ia personal',
      'ownai modelo local',
      'ownai créditos',
      'ownai mpl 2.0',
      'ownai descargar',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
      'Android phone',
    ],
    leadAnswerBlock: '**ownAI (versión 0.14.0, publicada el 11 de diciembre de 2026) es una app de agente de IA personal con instaladores públicos para escritorio y Android, y puede ejecutar un modelo local en tu dispositivo.** Que tus mensajes pasen o no por los servidores del creador depende de la configuración que elijas; todo lo descrito aquí es una declaración del propio proyecto.',
    quickAnswerTop: {
      es: {
        question: '¿Envía ownAI mis mensajes a sus servidores?',
        answer: 'Solo con créditos de ownAI, según su política de privacidad: mensajes y respuestas pasan entonces por el proxy del creador hacia el proveedor de IA. Con tu propia clave de API o un modelo local, la política dice que no se enrutan por la infraestructura del creador.',
        bullets: [
          'La página de versiones ofrece instaladores para Windows, macOS, Linux y Android.',
          'Hay tres configuraciones: créditos, tus propias claves (Anthropic, OpenAI, Ollama) o un modelo en el dispositivo.',
          'Según el README, el código usa la Mozilla Public License 2.0 y no hay telemetría.',
          'Entender imágenes con un modelo local requiere una descarga adicional única.',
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
        label: 'Antes de instalar ownAI',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es ownAI?',
        anchor: 'what-is-ownai',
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
            text: 'ownAI es una app de agente de IA personal que recuerda tus conversaciones y puede escribir sus propios programas pequeños, con modelos en la nube o en el dispositivo.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas una app, eliges créditos, tu propia clave de API o un modelo en el dispositivo, y hablas con un agente que, según el proyecto, mantiene una conversación continua y aprende habilidades.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.14.0 se publicó el 11 de diciembre de 2026 y la página de versiones muestra 18; no se aplica ninguna advertencia de proyecto abandonado.',
          'Configuraciones: créditos de ownAI, tus claves de Anthropic, OpenAI u Ollama, o un modelo descargado en el dispositivo.',
          'Licencia: el README indica la Mozilla Public License 2.0; la web solo dice «código abierto».',
          'Creador: el aviso legal nombra a Jan Pawellek en Karlsruhe, Alemania.',
          'Base: web, política de privacidad, README y notas de versión, leídos el 26 de diciembre de 2026, sin pruebas prácticas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido ownAI. Las afirmaciones sobre velocidad, calidad y privacidad son las del proyecto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar ownAI',
        content: '**Lo que sale de tu dispositivo depende de la configuración: los créditos de ownAI envían los mensajes por el proxy del creador; tu propia clave o un modelo local, no.**',
        items: [
          'Lo que la web no destaca: la página de inicio dice «código abierto» sin nombrar licencia; el [README](https://code.ownai.com/ownAI/ownAI) indica la Mozilla Public License 2.0, y en la web no encontramos lista de precios de los créditos.',
          'Límite conocido: los modelos locales que entienden imágenes necesitan «una descarga adicional única» cuyo tamaño no indican las [notas de la 0.14.0](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0); no se publica un mínimo de RAM ni de disco.',
          'Ten cuidado: según la [política de privacidad](https://ownai.com/en/privacy), con créditos los servidores del creador guardan datos de cuenta, uso y coste, y la sincronización opcional deja metadatos sin cifrar como marcas de tiempo y nombres de dispositivo.',
          'Alternativas: [OpenClaw](/es/power-local-llm/openclaw-review), [Goose](/es/power-local-llm/goose-review) o [Hermes Desktop](/es/power-local-llm/hermes-desktop-review).',
          'Lo que añade esta página: las diferencias de flujo de datos entre las tres configuraciones, con las declaraciones del creador atribuidas.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado ownAI.',
      },
      overview: {
        id: 'what-is-ownai',
        title: '¿Qué es ownAI?',
        content: [
          '**Según su web, ownAI es un agente de IA personal que mantiene una conversación continua, recuerda lo importante y puede escribir sus propios programas en JavaScript y habilidades en formato SKILL.md.** El README añade memoria jerárquica con embeddings locales, proyectos con carpetas autorizadas, tareas programadas, uso del navegador y varias IA independientes que se pueden compartir como kits.',
          'La app está hecha con Tauri 2.0 y se publica en [ownai.com](https://ownai.com), con el código fuente en el propio servidor del creador, [code.ownai.com](https://code.ownai.com/ownAI/ownAI). La interfaz está en inglés y alemán. El aviso legal nombra a Jan Pawellek como responsable, con dirección en Karlsruhe, Alemania.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**ownAI se descarga desde su web o desde la página de versiones, con un instalador por plataforma.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Opción': 'Windows',
            'Cómo conseguirla': '[ownAI_0.14.0_x64-setup.exe](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) o un paquete .msi',
          },
          {
            'Opción': 'Mac',
            'Cómo conseguirla': '[ownAI_0.14.0_universal.dmg](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)',
          },
          {
            'Opción': 'Linux',
            'Cómo conseguirla': 'AppImage, .deb o .rpm para x86-64 y ARM64, en la [página de versiones](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)',
          },
          {
            'Opción': 'Android',
            'Cómo conseguirla': '[ownAI_0.14.0_arm64.apk](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) (APK directo)',
          },
          {
            'Opción': 'iPhone y iPad',
            'Cómo conseguirla': 'Según el README, desde la App Store; PromptQuorum no abrió la ficha de la tienda',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirla': '[ownai.com](https://ownai.com)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirla': '[ownai.com/en/privacy](https://ownai.com/en/privacy)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirla': '[code.ownai.com/ownAI/ownAI](https://code.ownai.com/ownAI/ownAI)',
          },
        ],
        note: 'Versión analizada: 0.14.0, publicada el 11 de diciembre de 2026 según la página de versiones, la última actualización del proyecto en el momento de la comprobación. Los instaladores de escritorio pesan de 22 a 132 MiB aproximadamente; los modelos se descargan aparte. Según la página de descarga, los nuevos usuarios reciben 5,00 US$ de créditos de regalo, y los modelos locales pequeños se describen como gratuitos y sin cuenta; no encontramos lista de precios. Los precios en tu país pueden variar según impuestos locales. PromptQuorum no descargó ni ejecutó los instaladores.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Las fuentes no publican un mínimo de RAM, disco ni GPU; lo que necesitas depende sobre todo del modelo que ejecutes.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Lo que dicen las fuentes': 'Windows, macOS, Linux (x86-64 y ARM64), Android; iPhone y iPad según el README',
          },
          {
            Elemento: 'Modelo local',
            'Lo que dicen las fuentes': 'Según el README, la app sugiere un modelo adecuado a tu hardware y lo descarga una vez; vale cualquier archivo GGUF',
          },
          {
            Elemento: 'Visión local',
            'Lo que dicen las fuentes': 'El soporte de imágenes con modelos locales requiere una descarga adicional única de tamaño no indicado',
          },
          {
            Elemento: 'Modelos en la nube',
            'Lo que dicen las fuentes': 'Créditos de ownAI, o tu propia clave de Anthropic u OpenAI, o credenciales de Ollama',
          },
          {
            Elemento: 'Cuenta',
            'Lo que dicen las fuentes': 'No hace falta para modelos locales pequeños, según la página de descarga',
          },
        ],
        note: 'No se publica ningún mínimo de hardware, así que se desconoce la velocidad en tu dispositivo.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede de la web, el README o las notas de versión; nada se ha probado.**',
        ],
        items: [
          '**Conversación continua.** Un único chat permanente con memoria jerárquica y búsqueda semántica sobre embeddings locales.',
          '**Programas y habilidades escritos por el agente.** El agente puede escribir programas en JavaScript, ejecutados en un intérprete aislado, y habilidades en formato SKILL.md.',
          '**Proyectos y tareas.** Proyectos con carpetas autorizadas y comandos aislados, tareas programadas y uso del navegador.',
          '**Varias IA y kits.** IA independientes con su propia carta, que se pueden compartir como kits `.ownaikit`.',
          '**Modelos.** Créditos, tus propias claves (Anthropic, OpenAI, Ollama) o un modelo en el dispositivo; la versión 0.14.0 añade imágenes en el chat.',
          '**Sincronización.** Sincronización cifrada opcional entre dispositivos; según la política de privacidad, el contenido se cifra en el dispositivo antes de subirse.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la política de privacidad, con un modelo local o tu propia clave de API tus mensajes y respuestas no se enrutan por la infraestructura del creador; con créditos de ownAI pasan por un proxy LiteLLM hacia el proveedor de IA.** El README añade que no hay telemetría y que solo sale del equipo el tráfico de IA que configures.',
          'La política, cuyo responsable figura como Jan Pawellek en Karlsruhe, indica además que los datos de cuenta, las cookies de sesión, los registros del servidor, los datos de uso y coste de créditos y las respuestas de opinión van a los servidores del creador, y los datos de pago a Stripe, aunque los créditos también pueden activarse manualmente con factura. En la sincronización, los servidores guardan según la política texto cifrado más metadatos sin cifrar (recuentos, tamaños, marcas de tiempo, nombres de dispositivo), y una frase de acceso perdida no se puede recuperar.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del creador, no resultados de una auditoría. PromptQuorum no ha leído el código fuente en profundidad ni inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Personas que quieren un agente personal con memoria** y están dispuestas a probar un proyecto joven que cambia deprisa.',
          '**Usuarios que prefieren elegir adónde van sus mensajes:** modelo local, clave propia o créditos alojados.',
          '**Usuarios en Alemania o la UE** que prefieren un creador con operador nombrado y dirección en Alemania.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad.** El proyecto no publica ninguna prueba comparativa y PromptQuorum no ejecutó tareas.',
          '**Declaraciones de privacidad.** La ausencia de telemetría y lo dicho sobre modelos locales no se comprobó en el código ni en el tráfico de red.',
          '**Necesidades de hardware.** No se publica mínimo de RAM, disco ni GPU, y no se indica el tamaño de la descarga de visión local.',
          '**Modelos locales en el móvil.** Las fuentes no dicen si los modelos en el dispositivo funcionan en teléfonos.',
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
          'Diferencia principal',
        ],
        rows: [
          {
            App: '[OpenClaw](/es/power-local-llm/openclaw-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Framework de agentes de código abierto donde los modelos y los arneses de agentes son plugins',
          },
          {
            App: '[Goose](/es/power-local-llm/goose-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia principal': 'Agente de prioridad local para programar y automatizar, gestionado por la Linux Foundation',
          },
          {
            App: '[Hermes Desktop](/es/power-local-llm/hermes-desktop-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'App de escritorio comunitaria para Hermes Agent con servidores locales o proveedores en la nube',
          },
          {
            App: '[Atomic Bot](/es/power-local-llm/atomic-bot-review)',
            Plataformas: 'Mac, Windows',
            'Precio / licencia': 'Uso local gratis (PolyForm Noncommercial) / planes alojados de pago',
            'Diferencia principal': 'Compañero de IA de escritorio y nube sobre la pila OpenClaw',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma precio, licencia y plataformas en la ficha de cada app. Ninguna se probó frente a ownAI.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona ownAI sin internet?',
            a: 'La política de privacidad dice que con un modelo local los datos permanecen en tu dispositivo, y la página de descarga dice que los modelos pequeños se ejecutan en el dispositivo sin cuenta. PromptQuorum no ha probado ownAI sin red.',
          },
          {
            q: '¿Qué licencia tiene ownAI?',
            a: 'El README indica la Mozilla Public License 2.0; la web habla de código abierto sin nombrar licencia. Esto no es asesoramiento jurídico.',
          },
          {
            q: '¿Es gratis ownAI?',
            a: 'Según la página de descarga, los modelos locales pequeños son gratuitos y los nuevos usuarios reciben 5,00 US$ de créditos de regalo; no encontramos lista de precios para más créditos. Puede existir una que no encontramos.',
          },
          {
            q: '¿Quién crea ownAI?',
            a: 'El aviso legal y la política de privacidad nombran a Jan Pawellek, Liebigstrasse 12, 76135 Karlsruhe, Alemania.',
          },
          {
            q: '¿Cuál es la última versión de ownAI?',
            a: 'La última versión es la [v0.14.0](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0), publicada el 11 de diciembre de 2026. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'ownAI es una app de agente personal que evoluciona rápido y que, según su creador, deja elegir entre créditos, clave propia y modelo local, y dice con claridad en su política de privacidad qué configuración envía los mensajes por su proxy. En contra: no se publican requisitos de hardware, no encontramos lista de precios de los créditos, la web omite la licencia y ninguna afirmación de privacidad o velocidad se probó aquí. Pruébala primero con un modelo local y contenido no sensible, y lee la política de privacidad antes de comprar créditos.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de ownAI](https://ownai.com) — resumen del producto y opciones de configuración, leídos el 26 de diciembre de 2026.',
          '[Política de privacidad de ownAI](https://ownai.com/en/privacy) — flujo de datos con créditos, claves propias, modelos locales y sincronización.',
          '[Aviso legal de ownAI](https://ownai.com/en/legal) — responsable y dirección.',
          '[Repositorio de código de ownAI](https://code.ownai.com/ownAI/ownAI) — README con licencia y opciones de configuración.',
          '[Versión v0.14.0 de ownAI](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) — notas de versión y lista de instaladores.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de OpenClaw](/es/power-local-llm/openclaw-review) — un framework de agentes de código abierto con instaladores.',
          '[Análisis de Goose](/es/power-local-llm/goose-review) — un agente de prioridad local para programar y automatizar.',
          '[Análisis de Hermes Desktop](/es/power-local-llm/hermes-desktop-review) — una app de escritorio comunitaria para Hermes Agent.',
          '[Análisis de Atomic Bot](/es/power-local-llm/atomic-bot-review) — un compañero de IA de escritorio y nube.',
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
    title: 'Test d’ownAI : quelle configuration garde vos requêtes hors de ses serveurs',
    seoTitle: 'ownAI : quelle config garde vos requêtes hors serveur',
    intro: 'ownAI est une appli d’agent IA personnel pour Mac, Windows, Linux et Android qui, selon son éditeur, peut exécuter un modèle local sur votre appareil ou utiliser des modèles cloud avec des crédits ou votre propre clé. Cet article reprend le site, la politique de confidentialité, les mentions légales, le README et la page des versions, lus le 26 décembre 2026 ; PromptQuorum ne l’a ni installée ni exécutée.',
    metaDescription: 'ownAI, appli d’agent IA personnel sous MPL 2.0, ne fait passer vos requêtes par son proxy qu’avec des crédits ; clé perso et modèles locaux, non.',
    twitterDescription: 'ownAI, appli d’agent IA personnel sous MPL 2.0, ne fait passer vos requêtes par son proxy qu’avec des crédits ; clé perso et modèles locaux, non.',
    audience: 'Les personnes qui veulent savoir si ownAI peut exécuter un modèle local, quelle configuration fait passer les requêtes par les serveurs de l’éditeur, quelle est la licence et quelles affirmations les sources laissent non confirmées.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'test ownAI',
    targetKeywords: [
      'test ownai',
      'ownai',
      'ownai.com',
      'ownai agent ia personnel',
      'ownai modèle local',
      'ownai crédits',
      'ownai mpl 2.0',
      'ownai téléchargement',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
      'Android phone',
    ],
    leadAnswerBlock: '**ownAI (version 0.14.0, publiée le 11 décembre 2026) est une appli d’agent IA personnel avec des installateurs publics pour ordinateur et Android, et elle peut exécuter un modèle local sur votre appareil.** Que vos requêtes passent ou non par les serveurs de l’éditeur dépend de la configuration choisie ; chaque comportement décrit ici est une déclaration du projet lui-même.',
    quickAnswerTop: {
      fr: {
        question: 'ownAI envoie-t-elle mes requêtes à ses serveurs ?',
        answer: 'Seulement avec les crédits ownAI, selon sa politique de confidentialité : requêtes et réponses passent alors par le proxy de l’éditeur vers le fournisseur d’IA. Avec votre propre clé d’API ou un modèle local, la politique indique qu’elles ne transitent pas par l’infrastructure de l’éditeur.',
        bullets: [
          'Des installateurs pour Windows, macOS, Linux et Android figurent sur la page des versions.',
          'Trois configurations existent : crédits, vos propres clés (Anthropic, OpenAI, Ollama) ou un modèle sur l’appareil.',
          'Selon le README, le code est sous Mozilla Public License 2.0 et il n’y a pas de télémétrie.',
          'La compréhension d’images avec un modèle local demande un téléchargement supplémentaire unique.',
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
        label: 'Avant d’installer ownAI',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce qu’ownAI ?',
        anchor: 'what-is-ownai',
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
            text: 'ownAI est une appli d’agent IA personnel qui se souvient de vos conversations et peut écrire ses propres petits programmes, avec des modèles cloud ou sur l’appareil.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez une appli, choisissez des crédits, votre propre clé d’API ou un modèle sur l’appareil, et parlez à un agent qui, selon le projet, mène une conversation continue et apprend des compétences.',
          },
        ],
        items: [
          'Maintenance : la version 0.14.0 a été publiée le 11 décembre 2026 et la page des versions en montre 18 ; aucun avertissement de projet abandonné ne s’applique.',
          'Configurations : crédits ownAI, vos propres clés pour Anthropic, OpenAI ou Ollama, ou un modèle téléchargé sur l’appareil.',
          'Licence : le README indique la Mozilla Public License 2.0 ; le site dit seulement « open source ».',
          'Éditeur : les mentions légales nomment Jan Pawellek à Karlsruhe, en Allemagne.',
          'Base : site, politique de confidentialité, README et notes de version, lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré ownAI. Les affirmations de vitesse, de qualité et de confidentialité ci-dessous sont celles du projet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer ownAI',
        content: '**Ce qui quitte votre appareil dépend de la configuration : les crédits ownAI font passer les requêtes par le proxy de l’éditeur, votre propre clé ou un modèle local non.**',
        items: [
          'Ce que le site ne met pas en avant : la page d’accueil dit « open source » sans nommer de licence ; le [README](https://code.ownai.com/ownAI/ownAI) indique la Mozilla Public License 2.0, et nous n’avons trouvé aucune grille de prix pour ses crédits sur le site.',
          'Limite connue : les modèles locaux qui comprennent les images demandent « un téléchargement supplémentaire unique » dont les [notes de la 0.14.0](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) ne donnent pas la taille ; aucune valeur minimale de RAM ou de disque n’est publiée.',
          'À surveiller : selon la [politique de confidentialité](https://ownai.com/en/privacy), les serveurs de l’éditeur conservent des données de compte, d’usage et de coût avec les crédits, et la synchronisation facultative laisse des métadonnées non chiffrées comme les horodatages et noms d’appareils.',
          'Alternatives : [OpenClaw](/fr/power-local-llm/openclaw-review), [Goose](/fr/power-local-llm/goose-review) ou [Hermes Desktop](/fr/power-local-llm/hermes-desktop-review).',
          'Ce que cette page apporte : les différences de flux de données entre les trois configurations, avec les déclarations de l’éditeur attribuées.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a ni installé ni testé ownAI.',
      },
      overview: {
        id: 'what-is-ownai',
        title: 'Qu’est-ce qu’ownAI ?',
        content: [
          '**Selon son site, ownAI est un agent IA personnel qui mène une conversation continue, retient l’essentiel et peut écrire ses propres programmes JavaScript et des compétences au format SKILL.md.** Le README ajoute une mémoire hiérarchique avec embeddings locaux, des projets avec dossiers autorisés, des tâches planifiées, l’usage du navigateur et plusieurs IA indépendantes partageables sous forme de kits.',
          'L’appli est construite avec Tauri 2.0 et publiée sur [ownai.com](https://ownai.com), avec son code source sur le serveur de l’éditeur à l’adresse [code.ownai.com](https://code.ownai.com/ownAI/ownAI). L’interface existe en anglais et en allemand. Les mentions légales nomment Jan Pawellek comme responsable, avec une adresse à Karlsruhe, en Allemagne.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**ownAI se télécharge depuis son site ou la page des versions, avec un installateur par plateforme.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Windows',
            'Comment l’obtenir': '[ownAI_0.14.0_x64-setup.exe](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) ou un paquet .msi',
          },
          {
            Option: 'Mac',
            'Comment l’obtenir': '[ownAI_0.14.0_universal.dmg](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)',
          },
          {
            Option: 'Linux',
            'Comment l’obtenir': 'AppImage, .deb ou .rpm pour x86-64 et ARM64, sur la [page des versions](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)',
          },
          {
            Option: 'Android',
            'Comment l’obtenir': '[ownAI_0.14.0_arm64.apk](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) (APK direct)',
          },
          {
            Option: 'iPhone et iPad',
            'Comment l’obtenir': 'Selon le README, via l’App Store ; PromptQuorum n’a pas ouvert la fiche de la boutique',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[ownai.com](https://ownai.com)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[ownai.com/en/privacy](https://ownai.com/en/privacy)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[code.ownai.com/ownAI/ownAI](https://code.ownai.com/ownAI/ownAI)',
          },
        ],
        note: 'Version examinée : 0.14.0, publiée le 11 décembre 2026 selon la page des versions, dernière mise à jour amont au moment de la vérification. Les installateurs de bureau font environ 22 à 132 Mio ; les modèles se téléchargent séparément. Selon la page de téléchargement, les nouveaux utilisateurs reçoivent 5,00 $ de crédits offerts, et les petits modèles locaux sont présentés comme gratuits sans compte ; aucune grille de prix trouvée. Prix en dollars US ; les prix en France peuvent varier. PromptQuorum n’a ni téléchargé ni exécuté les installateurs.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Les sources ne publient aucune valeur minimale de RAM, de disque ou de GPU ; le besoin dépend surtout du modèle utilisé.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système',
            'Ce que disent les sources': 'Windows, macOS, Linux (x86-64 et ARM64), Android ; iPhone et iPad selon le README',
          },
          {
            'Élément': 'Modèle local',
            'Ce que disent les sources': 'Selon le README, l’appli propose un modèle adapté à votre matériel et le télécharge une fois ; tout fichier GGUF fonctionne',
          },
          {
            'Élément': 'Vision locale',
            'Ce que disent les sources': 'La prise en charge des images avec des modèles locaux demande un téléchargement supplémentaire unique, de taille non indiquée',
          },
          {
            'Élément': 'Modèles cloud',
            'Ce que disent les sources': 'Crédits ownAI, ou votre propre clé Anthropic ou OpenAI, ou des identifiants Ollama',
          },
          {
            'Élément': 'Compte',
            'Ce que disent les sources': 'Non requis pour les petits modèles locaux, selon la page de téléchargement',
          },
        ],
        note: 'Aucun minimum matériel n’est publié ; la vitesse sur votre appareil est donc inconnue.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit provient du site, du README ou des notes de version ; rien n’a été testé.**',
        ],
        items: [
          '**Conversation continue.** Un seul fil de discussion avec mémoire hiérarchique et recherche sémantique sur des embeddings locaux.',
          '**Programmes et compétences écrits par l’agent.** L’agent peut écrire des programmes JavaScript exécutés dans un interpréteur isolé et des compétences au format SKILL.md.',
          '**Projets et tâches.** Projets avec dossiers autorisés et commandes isolées, tâches planifiées et usage du navigateur.',
          '**Plusieurs IA et kits.** Des IA indépendantes avec leur propre charte, partageables en kits `.ownaikit`.',
          '**Modèles.** Crédits, vos propres clés (Anthropic, OpenAI, Ollama) ou un modèle sur l’appareil ; la version 0.14.0 ajoute les images dans le chat.',
          '**Synchronisation.** Synchronisation chiffrée facultative entre appareils ; selon la politique de confidentialité, le contenu est chiffré sur l’appareil avant l’envoi.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la politique de confidentialité, avec un modèle local ou votre propre clé d’API, vos requêtes et réponses ne passent pas par l’infrastructure de l’éditeur ; avec les crédits ownAI, elles transitent par un proxy LiteLLM vers le fournisseur d’IA.** Le README ajoute qu’il n’y a pas de télémétrie et que seul le trafic IA que vous configurez quitte la machine.',
          'La politique, dont le responsable est nommé comme Jan Pawellek à Karlsruhe, indique aussi que les données de compte, cookies de session, journaux serveur, données d’usage et de coût des crédits et réponses de retour d’expérience vont sur les serveurs de l’éditeur, et les données de paiement chez Stripe, mais les crédits peuvent aussi être activés manuellement sur facture. Pour la synchronisation, les serveurs conservent selon la politique un texte chiffré et des métadonnées non chiffrées (nombres, tailles, horodatages, noms d’appareils), et une phrase secrète perdue ne peut pas être récupérée.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a pas lu le code source en détail ni inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les personnes qui veulent un agent personnel avec mémoire** et acceptent d’essayer un projet jeune qui évolue vite.',
          '**Les utilisateurs qui préfèrent choisir où vont leurs requêtes :** modèle local, clé personnelle ou crédits hébergés.',
          '**Les utilisateurs en Allemagne ou dans l’UE** qui préfèrent un éditeur avec un exploitant nommé et une adresse en Allemagne.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse.** Le projet ne publie aucun benchmark et PromptQuorum n’a exécuté aucune tâche.',
          '**Déclarations de confidentialité.** L’absence de télémétrie et les affirmations sur les modèles locaux n’ont pas été vérifiées dans le code ni dans le trafic réseau.',
          '**Besoins matériels.** Aucun minimum de RAM, de disque ou de GPU n’est publié, et la taille du téléchargement de vision locale n’est pas indiquée.',
          '**Modèles locaux sur mobile.** Les sources ne disent pas si les modèles sur l’appareil fonctionnent sur les téléphones.',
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
            Appli: '[OpenClaw](/fr/power-local-llm/openclaw-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Framework d’agents open source où modèles et harnais d’agents sont des plugins',
          },
          {
            Appli: '[Goose](/fr/power-local-llm/goose-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'Agent local d’abord pour le code et l’automatisation, géré par la Linux Foundation',
          },
          {
            Appli: '[Hermes Desktop](/fr/power-local-llm/hermes-desktop-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Appli de bureau communautaire pour Hermes Agent avec serveurs locaux ou fournisseurs cloud',
          },
          {
            Appli: '[Atomic Bot](/fr/power-local-llm/atomic-bot-review)',
            Plateformes: 'Mac, Windows',
            'Prix / licence': 'Usage local gratuit (PolyForm Noncommercial) / forfaits hébergés payants',
            'Différence principale': 'Collègue IA de bureau et cloud sur la pile OpenClaw',
          },
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez prix, licence et plateformes sur chaque fiche. Aucune appli n’a été testée face à ownAI.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'ownAI fonctionne-t-elle sans internet ?',
            a: 'La politique de confidentialité indique qu’avec un modèle local les données restent sur votre appareil, et la page de téléchargement dit que les petits modèles tournent sur l’appareil sans compte. PromptQuorum n’a pas testé ownAI sans réseau.',
          },
          {
            q: 'Quelle licence utilise ownAI ?',
            a: 'Le README indique la Mozilla Public License 2.0 ; le site parle d’open source sans nommer de licence. Ceci n’est pas un avis juridique.',
          },
          {
            q: 'ownAI est-elle gratuite ?',
            a: 'Selon la page de téléchargement, les petits modèles locaux sont gratuits et les nouveaux utilisateurs reçoivent 5,00 $ de crédits offerts ; nous n’avons pas trouvé de grille de prix pour d’autres crédits. Il peut en exister une que nous n’avons pas trouvée.',
          },
          {
            q: 'Qui édite ownAI ?',
            a: 'Les mentions légales et la politique de confidentialité nomment Jan Pawellek, Liebigstrasse 12, 76135 Karlsruhe, Allemagne.',
          },
          {
            q: 'Quelle est la dernière version d’ownAI ?',
            a: 'La dernière version est la [v0.14.0](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0), publiée le 11 décembre 2026. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'ownAI est une appli d’agent personnel qui évolue vite et qui, selon son éditeur, laisse le choix entre crédits, clé personnelle et modèle local, et dit clairement dans sa politique de confidentialité quelle configuration fait passer les requêtes par son proxy. En face : aucune exigence matérielle publiée, aucune grille de prix des crédits trouvée, un site qui omet la licence, et des affirmations de confidentialité et de vitesse non testées ici. Essayez d’abord avec un modèle local sur des contenus peu sensibles et lisez la politique de confidentialité avant d’acheter des crédits.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site d’ownAI](https://ownai.com) — présentation et options de configuration, lus le 26 décembre 2026.',
          '[Politique de confidentialité d’ownAI](https://ownai.com/en/privacy) — flux de données pour crédits, clés personnelles, modèles locaux et synchronisation.',
          '[Mentions légales d’ownAI](https://ownai.com/en/legal) — responsable et adresse.',
          '[Dépôt du code source d’ownAI](https://code.ownai.com/ownAI/ownAI) — README avec licence et options de configuration.',
          '[Version v0.14.0 d’ownAI](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) — notes de version et liste des installateurs.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Test d’OpenClaw](/fr/power-local-llm/openclaw-review) — un framework d’agents open source avec installateurs.',
          '[Test de Goose](/fr/power-local-llm/goose-review) — un agent local d’abord pour le code et l’automatisation.',
          '[Test de Hermes Desktop](/fr/power-local-llm/hermes-desktop-review) — une appli de bureau communautaire pour Hermes Agent.',
          '[Test d’Atomic Bot](/fr/power-local-llm/atomic-bot-review) — un collègue IA de bureau et cloud.',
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
    title: 'ownAIレビュー：プロンプトをサーバーに送らない設定はどれか',
    seoTitle: 'ownAIレビュー：プロンプトをサーバーに送らない設定',
    intro: 'ownAIは、Mac・Windows・Linux・Android向けのパーソナルAIエージェントアプリです。開発元によると、端末上でローカルモデルを動かすことも、クレジットや自分のキーでクラウドモデルを使うこともできます。このレビューは2026年12月26日に確認した公式サイト、プライバシーポリシー、法的表示、README、リリースページに基づいており、PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'MPL 2.0のパーソナルAIエージェントownAIは、クレジット利用時のみ開発元のプロキシ経由。自分のキーやローカルモデルは経由しません。対応OSと注意点。',
    twitterDescription: 'MPL 2.0のパーソナルAIエージェントownAIは、クレジット利用時のみ開発元のプロキシ経由。自分のキーやローカルモデルは経由しません。対応OSと注意点。',
    audience: 'ownAIがローカルモデルを動かせるか、どの設定でプロンプトが開発元のサーバーを通るか、ライセンスは何か、情報源が確認できていない点は何かを知りたい方。',
    readTime: '7分で読めます',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ownAI レビュー',
    targetKeywords: [
      'ownai レビュー',
      'ownai',
      'ownai.com',
      'ownai パーソナルAIエージェント',
      'ownai ローカルモデル',
      'ownai クレジット',
      'ownai mpl 2.0',
      'ownai ダウンロード',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
      'Android phone',
    ],
    leadAnswerBlock: '**ownAI（バージョン0.14.0、2026年12月11日公開）は、デスクトップとAndroid向けの公開インストーラーを備えたパーソナルAIエージェントアプリで、端末上でローカルモデルを動かせます。** プロンプトが開発元のサーバーを通るかどうかは選ぶ設定しだいで、ここに書いた動作はいずれもプロジェクト自身の説明です。',
    quickAnswerTop: {
      ja: {
        question: 'ownAIはプロンプトを自社サーバーに送りますか？',
        answer: 'プライバシーポリシーによると、送られるのはownAIクレジットを使う場合のみです。その場合、プロンプトと応答は開発元のプロキシを経由してAIプロバイダーに届きます。自分のAPIキーやローカルモデルを使う場合は、開発元のインフラを経由しないと記載されています。',
        bullets: [
          'リリースページにWindows、macOS、Linux、Android用のインストーラーがあります。',
          '設定は3通り：クレジット、自分のキー（Anthropic、OpenAI、Ollama）、端末上のモデル。',
          'READMEによると、コードはMozilla Public License 2.0で、テレメトリはありません。',
          'ローカルモデルで画像を理解させるには、1回限りの追加ダウンロードが必要です。',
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
        label: 'ownAIを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'ownAIとは',
        anchor: 'what-is-ownai',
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
            text: 'ownAIは、会話を覚えて小さなプログラムを自分で書けるパーソナルAIエージェントアプリで、クラウドモデルも端末上のモデルも使えます。',
          },
          {
            type: 'plain-terms',
            text: 'アプリを1つ入れ、クレジット、自分のAPIキー、端末上のモデルのいずれかを選んで、プロジェクトの説明では会話を途切れず続けてスキルを学ぶエージェントと話します。',
          },
        ],
        items: [
          'メンテナンス：バージョン0.14.0は2026年12月11日に公開され、リリースページには18件のリリースがあります。放置プロジェクトの警告は該当しません。',
          '設定：ownAIクレジット、Anthropic・OpenAI・Ollama用の自分のキー、または端末にダウンロードしたモデル。',
          'ライセンス：READMEにMozilla Public License 2.0と記載。公式サイトは「オープンソース」とのみ書いています。',
          '開発元：法的表示にドイツ・カールスルーエのJan Pawellek氏が記載されています。',
          '根拠：公式サイト、プライバシーポリシー、README、リリースノート（2026年12月26日確認）。実機での検証はしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはownAIをインストール、実行、計測していません。以下の速度・品質・プライバシーの記述はプロジェクト自身の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'ownAIを入れる前に',
        content: '**端末の外に出る情報は設定で変わります。ownAIクレジットは開発元のプロキシを通り、自分のキーやローカルモデルは通りません。**',
        items: [
          '公式サイトが前面に出していない点：トップページは「オープンソース」とだけ書きライセンス名はなく、[README](https://code.ownai.com/ownAI/ownAI)にMozilla Public License 2.0とあります。クレジットの価格表も公式サイトでは見つかりませんでした。',
          '既知の制限：画像を理解するローカルモデルには「1回限りの追加ダウンロード」が必要ですが、[0.14.0のリリースノート](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)にサイズの記載はありません。RAMやディスクの最小要件も公開されていません。',
          '注意点：[プライバシーポリシー](https://ownai.com/en/privacy)によると、クレジット利用時はアカウント・利用量・費用の記録が開発元のサーバーに保存され、任意の同期ではタイムスタンプや端末名などの暗号化されないメタデータが残ります。',
          '代替：[OpenClaw](/ja/power-local-llm/openclaw-review)、[Goose](/ja/power-local-llm/goose-review)、[Hermes Desktop](/ja/power-local-llm/hermes-desktop-review)。',
          'このページの付加価値：3つの設定ごとのデータの流れの違いを、開発元の説明として明記して整理しました。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはownAIをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-ownai',
        title: 'ownAIとは',
        content: [
          '**公式サイトによると、ownAIは途切れない1つの会話を続け、大事なことを覚え、自分でJavaScriptプログラムやSKILL.md形式のスキルを書けるパーソナルAIエージェントです。** READMEには、ローカル埋め込みによる階層型メモリ、許可したフォルダを持つプロジェクト、スケジュール実行、ブラウザ操作、キットとして共有できる複数の独立したAIも挙げられています。',
          'アプリはTauri 2.0で作られ、[ownai.com](https://ownai.com)で公開されています。ソースコードは開発元自身のサーバー[code.ownai.com](https://code.ownai.com/ownAI/ownAI)にあります。画面は英語とドイツ語に対応。法的表示では、責任者としてJan Pawellek氏がドイツ・カールスルーエの住所とともに記載されています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**ownAIは公式サイトまたはリリースページから入手でき、プラットフォームごとにインストーラーがあります。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Windows',
            '入手方法': '[ownAI_0.14.0_x64-setup.exe](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)または.msiパッケージ',
          },
          {
            '項目': 'Mac',
            '入手方法': '[ownAI_0.14.0_universal.dmg](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)',
          },
          {
            '項目': 'Linux',
            '入手方法': 'x86-64とARM64用のAppImage、.deb、.rpm（[リリースページ](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)）',
          },
          {
            '項目': 'Android',
            '入手方法': '[ownAI_0.14.0_arm64.apk](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)（直接APK）',
          },
          {
            '項目': 'iPhone・iPad',
            '入手方法': 'READMEによるとApp Store経由。ストアのページはPromptQuorumでは開いていません',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[ownai.com](https://ownai.com)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[ownai.com/en/privacy](https://ownai.com/en/privacy)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[code.ownai.com/ownAI/ownAI](https://code.ownai.com/ownAI/ownAI)',
          },
        ],
        note: '確認したバージョン：0.14.0。リリースページによると2026年12月11日公開で、確認時点での最新の更新です。デスクトップ用インストーラーは約22〜132 MiBで、モデルは別にダウンロードします。ダウンロードページによると、新規ユーザーには5.00ドル分のボーナスクレジットがあり、小型のローカルモデルはアカウント不要で無料とされています。価格表は見つかりませんでした。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。PromptQuorumはインストーラーをダウンロードも実行もしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**RAM・ディスク・GPUの最小要件は情報源に載っておらず、必要な性能は主に動かすモデルしだいです。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'OS',
            '情報源の記載': 'Windows、macOS、Linux（x86-64とARM64）、Android。iPhone・iPadはREADMEによる',
          },
          {
            '項目': 'ローカルモデル',
            '情報源の記載': 'READMEによると、ハードウェアに合うモデルを提案して1回ダウンロード。GGUFファイルならどれでも使えます',
          },
          {
            '項目': 'ローカルの画像認識',
            '情報源の記載': 'ローカルモデルでの画像対応には、サイズ不明の1回限りの追加ダウンロードが必要',
          },
          {
            '項目': 'クラウドモデル',
            '情報源の記載': 'ownAIクレジット、自分のAnthropicまたはOpenAIのキー、またはOllamaの認証情報',
          },
          {
            '項目': 'アカウント',
            '情報源の記載': 'ダウンロードページによると、小型ローカルモデルでは不要',
          },
        ],
        note: 'ハードウェアの最小要件は公開されておらず、お使いの端末での速度は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべて公式サイト、README、リリースノートの記載で、いずれも検証していません。**',
        ],
        items: [
          '**途切れない会話。** 階層型メモリとローカル埋め込みによる意味検索を備えた1本の継続チャット。',
          '**自分で書くプログラムとスキル。** エージェントは、隔離されたインタープリターで動くJavaScriptプログラムとSKILL.md形式のスキルを書けます。',
          '**プロジェクトとタスク。** 許可フォルダと隔離コマンドを持つプロジェクト、スケジュール実行、ブラウザ操作。',
          '**複数のAIとキット。** それぞれ憲章を持つ独立したAIを、`.ownaikit`キットとして共有できます。',
          '**モデル。** クレジット、自分のキー（Anthropic、OpenAI、Ollama）、端末上のモデル。バージョン0.14.0でチャットの画像対応が加わりました。',
          '**同期。** 端末間の任意の暗号化同期。プライバシーポリシーによると、内容はアップロード前に端末上で暗号化されます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによると、ローカルモデルや自分のAPIキーを使う場合、プロンプトと応答は開発元のインフラを経由しません。ownAIクレジットの場合はLiteLLMプロキシを経由してAIプロバイダーに届きます。** READMEには、テレメトリはなく、端末の外に出るのは設定したAIの通信だけだとあります。',
          '責任者がカールスルーエのJan Pawellek氏とされるこのポリシーには、アカウント情報、セッションCookie、サーバーログ、クレジットの利用・費用記録、フィードバックの回答が開発元のサーバーに、決済情報がStripeに渡るとも書かれていますが、クレジットは請求書による手動有効化もできます。同期では、サーバーが保持するのは暗号文と暗号化されないメタデータ（件数、サイズ、タイムスタンプ、端末名）で、パスフレーズを失うと復元できないとされています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の説明であり、監査結果ではありません。PromptQuorumはソースコードを詳しく読んでおらず、ネットワーク通信も調べていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**記憶を持つパーソナルエージェントがほしい人**で、変化の速い若いプロジェクトを試せる方。',
          '**プロンプトの送り先を自分で選びたい人**：ローカルモデル、自分のキー、ホスト型クレジット。',
          '**ドイツやEUのユーザー**で、運営者と住所がドイツに明記された開発元を好む方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**品質と速度。** ベンチマークは公開されておらず、PromptQuorumもタスクを実行していません。',
          '**プライバシーの記述。** テレメトリなしやローカルモデルに関する説明は、コードやネットワーク通信と照合していません。',
          '**必要なハードウェア。** RAM・ディスク・GPUの最小要件がなく、ローカル画像認識のダウンロードサイズも不明です。',
          '**スマホでのローカルモデル。** 端末上のモデルがスマートフォンで動くかどうかは、情報源に記載がありません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応OS',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[OpenClaw](/ja/power-local-llm/openclaw-review)',
            '対応OS': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'モデルとエージェントのハーネスがプラグインのオープンソース・エージェントフレームワーク',
          },
          {
            'アプリ': '[Goose](/ja/power-local-llm/goose-review)',
            '対応OS': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／Apache-2.0',
            '主な違い': 'コーディングと自動化向けのローカル優先エージェント。Linux Foundationが運営',
          },
          {
            'アプリ': '[Hermes Desktop](/ja/power-local-llm/hermes-desktop-review)',
            '対応OS': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'Hermes Agent用のコミュニティ製デスクトップアプリ。ローカルサーバーもクラウドも利用可',
          },
          {
            'アプリ': '[Atomic Bot](/ja/power-local-llm/atomic-bot-review)',
            '対応OS': 'Mac、Windows',
            '価格／ライセンス': 'ローカル利用は無料（PolyForm Noncommercial）／ホスト型は有料',
            '主な違い': 'OpenClaw基盤のデスクトップ兼クラウドAI同僚',
          },
        ],
        note: '競合の情報は変わりやすいため、価格・ライセンス・対応OSは各アプリの公式ページで確認してください。ownAIとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ownAIはインターネットなしで動きますか？',
            a: 'プライバシーポリシーはローカルモデル使用時のデータは端末上にとどまると述べ、ダウンロードページは小型モデルがアカウント不要で端末上で動くと述べています。PromptQuorumはネットワークを切った状態では試していません。',
          },
          {
            q: 'ownAIのライセンスは？',
            a: 'READMEにMozilla Public License 2.0とあります。公式サイトは「オープンソース」とだけ書いています。法的助言ではありません。',
          },
          {
            q: 'ownAIは無料ですか？',
            a: 'ダウンロードページによると、小型のローカルモデルは無料で、新規ユーザーには5.00ドル分のボーナスクレジットがあります。追加クレジットの価格表は見つかりませんでしたが、見つけられていないだけの可能性もあります。',
          },
          {
            q: 'ownAIを作っているのは誰ですか？',
            a: '法的表示とプライバシーポリシーに、Jan Pawellek氏、Liebigstrasse 12、76135 Karlsruhe、ドイツと記載されています。',
          },
          {
            q: 'ownAIの最新バージョンは？',
            a: '最新リリースは[v0.14.0](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)で、2026年12月11日に公開されました。2026年12月26日に確認。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'ownAIは変化の速いパーソナルエージェントアプリで、開発元によればクレジット、自分のキー、ローカルモデルから選べ、どの設定でプロンプトがプロキシを通るかをプライバシーポリシーで明確に述べています。一方、ハードウェア要件は公開されておらず、クレジットの価格表も見つからず、公式サイトはライセンスに触れず、プライバシーや速度の説明はここでは検証していません。まずローカルモデルで機密でない内容を試し、クレジットを買う前にプライバシーポリシーを読んでください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[ownAI公式サイト](https://ownai.com) — 製品概要と設定オプション。2026年12月26日確認。',
          '[ownAIプライバシーポリシー](https://ownai.com/en/privacy) — クレジット、自分のキー、ローカルモデル、同期のデータの流れ。',
          '[ownAI法的表示](https://ownai.com/en/legal) — 責任者と住所。',
          '[ownAIソースリポジトリ](https://code.ownai.com/ownAI/ownAI) — ライセンスと設定オプションを記したREADME。',
          '[ownAI v0.14.0リリース](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) — リリースノートとインストーラー一覧。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[OpenClawレビュー](/ja/power-local-llm/openclaw-review) — インストーラー付きのオープンソース・エージェントフレームワーク。',
          '[Gooseレビュー](/ja/power-local-llm/goose-review) — コーディングと自動化向けのローカル優先エージェント。',
          '[Hermes Desktopレビュー](/ja/power-local-llm/hermes-desktop-review) — Hermes Agent用のコミュニティ製デスクトップアプリ。',
          '[Atomic Botレビュー](/ja/power-local-llm/atomic-bot-review) — デスクトップ兼クラウドのAI同僚。',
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
    title: 'Análise do ownAI: qual configuração mantém seus prompts fora dos servidores',
    seoTitle: 'ownAI: qual configuração não envia prompts ao servidor',
    intro: 'O ownAI é um app de agente de IA pessoal para Mac, Windows, Linux e Android que, segundo o criador, pode rodar um modelo local no seu dispositivo ou usar modelos na nuvem com créditos ou com sua própria chave. Esta análise reflete o site, a política de privacidade, o aviso legal, o README e a página de versões, lidos em 26 de dezembro de 2026; a PromptQuorum não o instalou nem o executou.',
    metaDescription: 'O ownAI, agente de IA pessoal sob MPL 2.0, só envia seus prompts pelo proxy do criador com créditos; chave própria e modelo local não passam por ele.',
    twitterDescription: 'O ownAI, agente de IA pessoal sob MPL 2.0, só envia seus prompts pelo proxy do criador com créditos; chave própria e modelo local não passam por ele.',
    audience: 'Pessoas que querem saber se o ownAI roda um modelo local, qual configuração envia prompts pelos servidores do criador, qual é a licença e quais afirmações as fontes deixam sem confirmação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do ownAI',
    targetKeywords: [
      'análise ownai',
      'ownai',
      'ownai.com',
      'ownai agente de ia pessoal',
      'ownai modelo local',
      'ownai créditos',
      'ownai mpl 2.0',
      'ownai download',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
      'Android phone',
    ],
    leadAnswerBlock: '**O ownAI (versão 0.14.0, lançada em 11 de dezembro de 2026) é um app de agente de IA pessoal com instaladores públicos para desktop e Android, e pode rodar um modelo local no seu dispositivo.** Se seus prompts passam ou não pelos servidores do criador depende da configuração escolhida; tudo o que está descrito aqui é declaração do próprio projeto.',
    quickAnswerTop: {
      pt: {
        question: 'O ownAI envia meus prompts aos servidores dele?',
        answer: 'Só com os créditos do ownAI, segundo a política de privacidade: prompts e respostas passam então pelo proxy do criador até o provedor de IA. Com sua própria chave de API ou um modelo local, a política diz que não passam pela infraestrutura do criador.',
        bullets: [
          'A página de versões traz instaladores para Windows, macOS, Linux e Android.',
          'Há três configurações: créditos, suas próprias chaves (Anthropic, OpenAI, Ollama) ou um modelo no dispositivo.',
          'Segundo o README, o código usa a Mozilla Public License 2.0 e não há telemetria.',
          'Entender imagens com um modelo local exige um download adicional único.',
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
        label: 'Antes de instalar o ownAI',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o ownAI?',
        anchor: 'what-is-ownai',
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
            text: 'O ownAI é um app de agente de IA pessoal que lembra das suas conversas e pode escrever seus próprios programas pequenos, com modelos na nuvem ou no dispositivo.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala um app, escolhe créditos, sua própria chave de API ou um modelo no dispositivo, e conversa com um agente que, segundo o projeto, mantém uma conversa contínua e aprende habilidades.',
          },
        ],
        items: [
          'Manutenção: a versão 0.14.0 foi publicada em 11 de dezembro de 2026 e a página de versões mostra 18; nenhum aviso de projeto abandonado se aplica.',
          'Configurações: créditos do ownAI, suas chaves da Anthropic, OpenAI ou Ollama, ou um modelo baixado no dispositivo.',
          'Licença: o README indica a Mozilla Public License 2.0; o site diz apenas «código aberto».',
          'Criador: o aviso legal cita Jan Pawellek em Karlsruhe, Alemanha.',
          'Base: site, política de privacidade, README e notas de versão, lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o ownAI. As afirmações sobre velocidade, qualidade e privacidade abaixo são do próprio projeto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o ownAI',
        content: '**O que sai do seu dispositivo depende da configuração: os créditos do ownAI enviam prompts pelo proxy do criador; sua própria chave ou um modelo local, não.**',
        items: [
          'O que o site não destaca: a página inicial diz «código aberto» sem citar licença; o [README](https://code.ownai.com/ownAI/ownAI) indica a Mozilla Public License 2.0, e no site não encontramos tabela de preços dos créditos.',
          'Limite conhecido: modelos locais que entendem imagens exigem «um download adicional único» cujo tamanho as [notas da 0.14.0](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) não informam; não há mínimo publicado de RAM ou disco.',
          'Cuidado: segundo a [política de privacidade](https://ownai.com/en/privacy), com créditos os servidores do criador guardam dados de conta, uso e custo, e a sincronização opcional deixa metadados sem criptografia, como horários e nomes de dispositivos.',
          'Alternativas: [OpenClaw](/pt/power-local-llm/openclaw-review), [Goose](/pt/power-local-llm/goose-review) ou [Hermes Desktop](/pt/power-local-llm/hermes-desktop-review).',
          'O que esta página acrescenta: as diferenças de fluxo de dados entre as três configurações, com as declarações do criador atribuídas.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou o ownAI.',
      },
      overview: {
        id: 'what-is-ownai',
        title: 'O que é o ownAI?',
        content: [
          '**Segundo o site, o ownAI é um agente de IA pessoal que mantém uma conversa contínua, lembra do que importa e pode escrever seus próprios programas em JavaScript e habilidades no formato SKILL.md.** O README acrescenta memória hierárquica com embeddings locais, projetos com pastas autorizadas, tarefas agendadas, uso do navegador e várias IAs independentes que podem ser compartilhadas como kits.',
          'O app é feito com Tauri 2.0 e publicado em [ownai.com](https://ownai.com), com o código-fonte no servidor do próprio criador, em [code.ownai.com](https://code.ownai.com/ownAI/ownAI). A interface existe em inglês e alemão. O aviso legal cita Jan Pawellek como responsável, com endereço em Karlsruhe, Alemanha.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O ownAI é baixado no site ou na página de versões, com um instalador por plataforma.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Windows',
            'Como obter': '[ownAI_0.14.0_x64-setup.exe](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) ou um pacote .msi',
          },
          {
            'Opção': 'Mac',
            'Como obter': '[ownAI_0.14.0_universal.dmg](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)',
          },
          {
            'Opção': 'Linux',
            'Como obter': 'AppImage, .deb ou .rpm para x86-64 e ARM64, na [página de versões](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)',
          },
          {
            'Opção': 'Android',
            'Como obter': '[ownAI_0.14.0_arm64.apk](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) (APK direto)',
          },
          {
            'Opção': 'iPhone e iPad',
            'Como obter': 'Segundo o README, pela App Store; a PromptQuorum não abriu a página da loja',
          },
          {
            'Opção': 'Site',
            'Como obter': '[ownai.com](https://ownai.com)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[ownai.com/en/privacy](https://ownai.com/en/privacy)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[code.ownai.com/ownAI/ownAI](https://code.ownai.com/ownAI/ownAI)',
          },
        ],
        note: 'Versão analisada: 0.14.0, publicada em 11 de dezembro de 2026 segundo a página de versões, a atualização mais recente do projeto na data da verificação. Os instaladores de desktop têm cerca de 22 a 132 MiB; os modelos são baixados à parte. Segundo a página de download, novos usuários recebem US$ 5,00 em créditos de bônus, e modelos locais pequenos são descritos como gratuitos e sem conta; não encontramos tabela de preços. Os preços no Brasil podem variar bastante devido a impostos de importação. A PromptQuorum não baixou nem executou os instaladores.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**As fontes não publicam mínimo de RAM, disco ou GPU; o que você precisa depende sobretudo do modelo que rodar.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que as fontes dizem': 'Windows, macOS, Linux (x86-64 e ARM64), Android; iPhone e iPad segundo o README',
          },
          {
            Item: 'Modelo local',
            'O que as fontes dizem': 'Segundo o README, o app sugere um modelo adequado ao seu hardware e o baixa uma vez; qualquer arquivo GGUF funciona',
          },
          {
            Item: 'Visão local',
            'O que as fontes dizem': 'O suporte a imagens com modelos locais exige um download adicional único, de tamanho não informado',
          },
          {
            Item: 'Modelos na nuvem',
            'O que as fontes dizem': 'Créditos do ownAI, ou sua própria chave da Anthropic ou OpenAI, ou credenciais do Ollama',
          },
          {
            Item: 'Conta',
            'O que as fontes dizem': 'Desnecessária para modelos locais pequenos, segundo a página de download',
          },
        ],
        note: 'Nenhum mínimo de hardware é publicado, então a velocidade no seu dispositivo é desconhecida.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo abaixo vem do site, do README ou das notas de versão; nada foi testado.**',
        ],
        items: [
          '**Conversa contínua.** Um único chat permanente com memória hierárquica e busca semântica sobre embeddings locais.',
          '**Programas e habilidades escritos pelo agente.** O agente pode escrever programas em JavaScript, executados em um interpretador isolado, e habilidades no formato SKILL.md.',
          '**Projetos e tarefas.** Projetos com pastas autorizadas e comandos isolados, tarefas agendadas e uso do navegador.',
          '**Várias IAs e kits.** IAs independentes com sua própria carta, compartilháveis como kits `.ownaikit`.',
          '**Modelos.** Créditos, suas próprias chaves (Anthropic, OpenAI, Ollama) ou um modelo no dispositivo; a versão 0.14.0 adiciona imagens no chat.',
          '**Sincronização.** Sincronização criptografada opcional entre dispositivos; segundo a política de privacidade, o conteúdo é criptografado no dispositivo antes do envio.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, com um modelo local ou sua própria chave de API seus prompts e respostas não passam pela infraestrutura do criador; com os créditos do ownAI eles passam por um proxy LiteLLM até o provedor de IA.** O README acrescenta que não há telemetria e que só sai do computador o tráfego de IA que você configurar.',
          'A política, cujo responsável consta como Jan Pawellek em Karlsruhe, diz ainda que dados de conta, cookies de sessão, logs de servidor, registros de uso e custo dos créditos e respostas de feedback vão para os servidores do criador, e dados de pagamento para a Stripe, embora os créditos também possam ser ativados manualmente por fatura. Na sincronização, os servidores guardam, segundo a política, texto cifrado mais metadados sem criptografia (contagens, tamanhos, horários, nomes de dispositivos), e uma senha perdida não pode ser recuperada.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do criador, não resultados de auditoria. A PromptQuorum não leu o código-fonte em profundidade nem inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Pessoas que querem um agente pessoal com memória** e aceitam testar um projeto jovem que muda rápido.',
          '**Usuários que preferem escolher para onde vão os prompts:** modelo local, chave própria ou créditos hospedados.',
          '**Usuários na Alemanha ou na UE** que preferem um criador com operador nomeado e endereço na Alemanha.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade.** O projeto não publica benchmark e a PromptQuorum não executou tarefas.',
          '**Declarações de privacidade.** A ausência de telemetria e o que se diz sobre modelos locais não foram conferidos no código nem no tráfego de rede.',
          '**Necessidades de hardware.** Não há mínimo publicado de RAM, disco ou GPU, e o tamanho do download de visão local não é informado.',
          '**Modelos locais no celular.** As fontes não dizem se modelos no dispositivo rodam em smartphones.',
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
          'Principal diferença',
        ],
        rows: [
          {
            App: '[OpenClaw](/pt/power-local-llm/openclaw-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Framework de agentes de código aberto em que modelos e arneses de agentes são plugins',
          },
          {
            App: '[Goose](/pt/power-local-llm/goose-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Principal diferença': 'Agente com prioridade local para programar e automatizar, mantido pela Linux Foundation',
          },
          {
            App: '[Hermes Desktop](/pt/power-local-llm/hermes-desktop-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'App de desktop da comunidade para o Hermes Agent com servidores locais ou provedores na nuvem',
          },
          {
            App: '[Atomic Bot](/pt/power-local-llm/atomic-bot-review)',
            Plataformas: 'Mac, Windows',
            'Preço / licença': 'Uso local grátis (PolyForm Noncommercial) / planos hospedados pagos',
            'Principal diferença': 'Colega de IA de desktop e nuvem na pilha OpenClaw',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas na página de cada app. Nenhum foi testado contra o ownAI.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O ownAI funciona sem internet?',
            a: 'A política de privacidade diz que, com um modelo local, os dados ficam no seu dispositivo, e a página de download diz que modelos pequenos rodam no dispositivo sem conta. A PromptQuorum não testou o ownAI sem rede.',
          },
          {
            q: 'Qual licença o ownAI usa?',
            a: 'O README indica a Mozilla Public License 2.0; o site fala em código aberto sem citar licença. Isto não é aconselhamento jurídico.',
          },
          {
            q: 'O ownAI é grátis?',
            a: 'Segundo a página de download, modelos locais pequenos são gratuitos e novos usuários recebem US$ 5,00 em créditos de bônus; não encontramos tabela de preços para mais créditos. Pode existir uma que não encontramos.',
          },
          {
            q: 'Quem faz o ownAI?',
            a: 'O aviso legal e a política de privacidade citam Jan Pawellek, Liebigstrasse 12, 76135 Karlsruhe, Alemanha.',
          },
          {
            q: 'Qual é a versão mais recente do ownAI?',
            a: 'A versão mais recente é a [v0.14.0](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0), publicada em 11 de dezembro de 2026. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O ownAI é um app de agente pessoal que evolui rápido e que, segundo o criador, deixa escolher entre créditos, chave própria e modelo local, e diz com clareza na política de privacidade qual configuração envia prompts pelo proxy. Em contrapartida, não há requisitos de hardware publicados, não encontramos tabela de preços dos créditos, o site omite a licença e nenhuma afirmação de privacidade ou velocidade foi testada aqui. Experimente primeiro com um modelo local e conteúdo não sensível, e leia a política de privacidade antes de comprar créditos.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do ownAI](https://ownai.com) — resumo do produto e opções de configuração, lidos em 26 de dezembro de 2026.',
          '[Política de privacidade do ownAI](https://ownai.com/en/privacy) — fluxo de dados com créditos, chaves próprias, modelos locais e sincronização.',
          '[Aviso legal do ownAI](https://ownai.com/en/legal) — responsável e endereço.',
          '[Repositório de código do ownAI](https://code.ownai.com/ownAI/ownAI) — README com licença e opções de configuração.',
          '[Versão v0.14.0 do ownAI](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) — notas de versão e lista de instaladores.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do OpenClaw](/pt/power-local-llm/openclaw-review) — um framework de agentes de código aberto com instaladores.',
          '[Análise do Goose](/pt/power-local-llm/goose-review) — um agente com prioridade local para programar e automatizar.',
          '[Análise do Hermes Desktop](/pt/power-local-llm/hermes-desktop-review) — um app de desktop da comunidade para o Hermes Agent.',
          '[Análise do Atomic Bot](/pt/power-local-llm/atomic-bot-review) — um colega de IA de desktop e nuvem.',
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
    title: 'مراجعة ownAI: أي إعداد يُبقي مطالباتك بعيدة عن خوادمه',
    seoTitle: 'مراجعة ownAI: أي إعداد يُبقي مطالباتك بعيدة عن الخوادم',
    intro: 'ownAI تطبيق وكيل ذكاء اصطناعي شخصي لأنظمة Mac وWindows وLinux وAndroid، ويمكنه بحسب مطوّره تشغيل نموذج محلي على جهازك أو استخدام نماذج سحابية بالرصيد أو بمفتاحك الخاص. تعكس هذه المراجعة موقعه وسياسة الخصوصية والإشعار القانوني وملف README وصفحة الإصدارات التي قُرئت في 26 ديسمبر 2026؛ ولم تثبّته PromptQuorum ولم تشغّله.',
    metaDescription: 'ownAI وكيل ذكاء اصطناعي شخصي بترخيص MPL 2.0، لا يمرّر مطالباتك عبر وكيل المطوّر إلا مع الرصيد؛ المفتاح الخاص والنماذج المحلية لا تمر عبره.',
    twitterDescription: 'ownAI وكيل ذكاء اصطناعي شخصي بترخيص MPL 2.0، لا يمرّر مطالباتك عبر وكيل المطوّر إلا مع الرصيد؛ المفتاح الخاص والنماذج المحلية لا تمر عبره.',
    audience: 'من يريد معرفة هل يستطيع ownAI تشغيل نموذج محلي، وأي إعداد يمرّر المطالبات عبر خوادم المطوّر، وما الترخيص، وأي الادعاءات تركتها المصادر دون تأكيد.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة ownAI',
    targetKeywords: [
      'مراجعة ownai',
      'ownai',
      'ownai.com',
      'ownai وكيل ذكاء اصطناعي شخصي',
      'ownai نموذج محلي',
      'ownai رصيد',
      'ownai mpl 2.0',
      'تنزيل ownai',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
      'Android phone',
    ],
    leadAnswerBlock: '**ownAI (الإصدار 0.14.0، صدر في 11 ديسمبر 2026) تطبيق وكيل ذكاء اصطناعي شخصي بمثبّتات عامة لسطح المكتب وAndroid، ويمكنه تشغيل نموذج محلي على جهازك.** يعتمد مرور مطالباتك عبر خوادم المطوّر على الإعداد الذي تختاره، وكل سلوك موصوف هنا هو تصريح من المشروع نفسه.',
    quickAnswerTop: {
      ar: {
        question: 'هل يرسل ownAI مطالباتي إلى خوادمه؟',
        answer: 'مع رصيد ownAI فقط، بحسب سياسة الخصوصية: تمر المطالبات والردود حينئذ عبر وكيل المطوّر إلى مزوّد الذكاء الاصطناعي. ومع مفتاح API الخاص بك أو نموذج محلي تقول السياسة إنها لا تمر عبر بنية المطوّر.',
        bullets: [
          'تتوفر مثبّتات لأنظمة Windows وmacOS وLinux وAndroid في صفحة الإصدارات.',
          'هناك ثلاثة إعدادات: الرصيد، أو مفاتيحك الخاصة (Anthropic وOpenAI وOllama)، أو نموذج على الجهاز.',
          'بحسب README، الشيفرة بترخيص Mozilla Public License 2.0 ولا توجد قياسات عن بُعد.',
          'فهم الصور بنموذج محلي يتطلب تنزيلًا إضافيًا لمرة واحدة.',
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
        label: 'قبل تثبيت ownAI',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو ownAI؟',
        anchor: 'what-is-ownai',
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
            text: 'ownAI تطبيق وكيل ذكاء اصطناعي شخصي يتذكر محادثاتك ويستطيع كتابة برامج صغيرة بنفسه، بنماذج سحابية أو على الجهاز.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت تطبيقًا واحدًا وتختار الرصيد أو مفتاح API الخاص بك أو نموذجًا على الجهاز، ثم تتحدث مع وكيل يحافظ بحسب المشروع على محادثة متصلة ويتعلم المهارات.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 0.14.0 في 11 ديسمبر 2026 وتعرض صفحة الإصدارات 18 إصدارًا؛ ولا ينطبق تحذير المشروع المهجور.',
          'الإعدادات: رصيد ownAI، أو مفاتيحك لدى Anthropic أو OpenAI أو Ollama، أو نموذج منزَّل على الجهاز.',
          'الترخيص: يذكر README ترخيص Mozilla Public License 2.0؛ ويكتفي الموقع بعبارة «مفتوح المصدر».',
          'المطوّر: يذكر الإشعار القانوني Jan Pawellek في كارلسروه بألمانيا.',
          'الأساس: الموقع وسياسة الخصوصية وREADME وملاحظات الإصدار، قُرئت في 26 ديسمبر 2026، دون تجربة عملية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق ownAI ولم تشغّله ولم تقِس أداءه. ما يرد أدناه عن السرعة والجودة والخصوصية هو تصريحات المشروع نفسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت ownAI',
        content: '**ما يغادر جهازك يعتمد على الإعداد: رصيد ownAI يمرّر المطالبات عبر وكيل المطوّر، أما مفتاحك الخاص أو النموذج المحلي فلا.**',
        items: [
          'ما لا يبرزه الموقع: تصف الصفحة الرئيسية ownAI بأنه «مفتوح المصدر» دون ذكر الترخيص؛ ويذكر [README](https://code.ownai.com/ownAI/ownAI) ترخيص Mozilla Public License 2.0، ولم نجد على الموقع قائمة أسعار للرصيد.',
          'حد معروف: النماذج المحلية التي تفهم الصور تحتاج إلى «تنزيل إضافي لمرة واحدة» لا تذكر [ملاحظات الإصدار 0.14.0](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) حجمه، ولا يُنشر حد أدنى للذاكرة أو القرص.',
          'احذر: بحسب [سياسة الخصوصية](https://ownai.com/en/privacy) تُحفظ على خوادم المطوّر سجلات الحساب والاستخدام والتكلفة عند استخدام الرصيد، وتترك المزامنة الاختيارية بيانات وصفية غير مشفّرة مثل الطوابع الزمنية وأسماء الأجهزة.',
          'بدائل: [OpenClaw](/ar/power-local-llm/openclaw-review) أو [Goose](/ar/power-local-llm/goose-review) أو [Hermes Desktop](/ar/power-local-llm/hermes-desktop-review).',
          'ما تضيفه هذه الصفحة: فروق تدفق البيانات بين الإعدادات الثلاثة، مع نسبة تصريحات المطوّر إلى أصحابها.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق ownAI ولم تختبره.',
      },
      overview: {
        id: 'what-is-ownai',
        title: 'ما هو ownAI؟',
        content: [
          '**بحسب موقعه، ownAI وكيل ذكاء اصطناعي شخصي يحافظ على محادثة متصلة ويتذكر ما يهم ويستطيع كتابة برامج JavaScript خاصة به ومهارات بصيغة SKILL.md.** ويضيف README ذاكرة هرمية بتضمينات محلية، ومشاريع بمجلدات مصرّح بها، ومهام مجدولة، واستخدام المتصفح، وعدة ذكاءات اصطناعية مستقلة يمكن مشاركتها كحزم.',
          'بُني التطبيق بـ Tauri 2.0 ويُنشر على [ownai.com](https://ownai.com)، وشيفرته المصدرية على خادم المطوّر نفسه [code.ownai.com](https://code.ownai.com/ownAI/ownAI). الواجهة متاحة بالإنجليزية والألمانية. يذكر الإشعار القانوني Jan Pawellek مسؤولًا، بعنوان في كارلسروه بألمانيا.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُنزَّل ownAI من موقعه أو من صفحة الإصدارات، بمثبّت واحد لكل منصة.**',
        ],
        columns: [
          'الخيار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الخيار': 'Windows',
            'كيف تحصل عليه': '[ownAI_0.14.0_x64-setup.exe](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) أو حزمة .msi',
          },
          {
            'الخيار': 'Mac',
            'كيف تحصل عليه': '[ownAI_0.14.0_universal.dmg](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)',
          },
          {
            'الخيار': 'Linux',
            'كيف تحصل عليه': 'AppImage أو .deb أو .rpm لمعماريتي x86-64 وARM64، في [صفحة الإصدارات](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)',
          },
          {
            'الخيار': 'Android',
            'كيف تحصل عليه': '[ownAI_0.14.0_arm64.apk](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) (ملف APK مباشر)',
          },
          {
            'الخيار': 'iPhone وiPad',
            'كيف تحصل عليه': 'بحسب README عبر App Store؛ ولم تفتح PromptQuorum صفحة المتجر',
          },
          {
            'الخيار': 'الموقع',
            'كيف تحصل عليه': '[ownai.com](https://ownai.com)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيف تحصل عليه': '[ownai.com/en/privacy](https://ownai.com/en/privacy)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيف تحصل عليه': '[code.ownai.com/ownAI/ownAI](https://code.ownai.com/ownAI/ownAI)',
          },
        ],
        note: 'الإصدار المراجَع: 0.14.0، صدر في 11 ديسمبر 2026 بحسب صفحة الإصدارات، وهو آخر تحديث للمشروع وقت الفحص. تتراوح مثبّتات سطح المكتب بين نحو 22 و132 ميبيبايت؛ وتُنزَّل النماذج منفصلة. بحسب صفحة التنزيل يحصل المستخدمون الجدد على رصيد هدية قدره $5.00، وتوصف النماذج المحلية الصغيرة بأنها مجانية ودون حساب؛ ولم نجد قائمة أسعار. لم تنزّل PromptQuorum المثبّتات ولم تشغّلها.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**لا تنشر المصادر حدًّا أدنى للذاكرة أو القرص أو وحدة المعالجة الرسومية؛ وما تحتاجه يعتمد أساسًا على النموذج الذي تشغّله.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'Windows وmacOS وLinux (x86-64 وARM64) وAndroid؛ وiPhone وiPad بحسب README',
          },
          {
            'البند': 'نموذج محلي',
            'ما تقوله المصادر': 'بحسب README يقترح التطبيق نموذجًا يناسب عتادك وينزّله مرة واحدة؛ وأي ملف GGUF يعمل',
          },
          {
            'البند': 'الرؤية المحلية',
            'ما تقوله المصادر': 'دعم الصور مع النماذج المحلية يتطلب تنزيلًا إضافيًا لمرة واحدة بحجم غير معلن',
          },
          {
            'البند': 'نماذج سحابية',
            'ما تقوله المصادر': 'رصيد ownAI، أو مفتاحك لدى Anthropic أو OpenAI، أو بيانات اعتماد Ollama',
          },
          {
            'البند': 'الحساب',
            'ما تقوله المصادر': 'غير لازم للنماذج المحلية الصغيرة بحسب صفحة التنزيل',
          },
        ],
        note: 'لا يُنشر حد أدنى للعتاد، لذا فالسرعة على جهازك غير معروفة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مصدره الموقع أو README أو ملاحظات الإصدار؛ ولم يُختبر أي منه.**',
        ],
        items: [
          '**محادثة متصلة.** دردشة واحدة مستمرة بذاكرة هرمية وبحث دلالي على تضمينات محلية.',
          '**برامج ومهارات يكتبها الوكيل.** يستطيع الوكيل كتابة برامج JavaScript تعمل في مفسّر معزول، ومهارات بصيغة SKILL.md.',
          '**مشاريع ومهام.** مشاريع بمجلدات مصرّح بها وأوامر معزولة، ومهام مجدولة، واستخدام المتصفح.',
          '**عدة ذكاءات وحزم.** ذكاءات اصطناعية مستقلة لكل منها ميثاقه، قابلة للمشاركة كحزم `.ownaikit`.',
          '**النماذج.** الرصيد، أو مفاتيحك (Anthropic وOpenAI وOllama)، أو نموذج على الجهاز؛ ويضيف الإصدار 0.14.0 الصور في المحادثة.',
          '**المزامنة.** مزامنة مشفّرة اختيارية بين الأجهزة؛ وبحسب سياسة الخصوصية يُشفَّر المحتوى على الجهاز قبل الرفع.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية، مع نموذج محلي أو مفتاح API خاص بك لا تمر مطالباتك وردودك عبر بنية المطوّر؛ ومع رصيد ownAI تمر عبر وكيل LiteLLM إلى مزوّد الذكاء الاصطناعي.** ويضيف README أنه لا توجد قياسات عن بُعد وأن حركة الذكاء الاصطناعي التي تضبطها وحدها تغادر الجهاز.',
          'وتذكر السياسة، التي يُسمّى مسؤولها Jan Pawellek في كارلسروه، أن بيانات الحساب وملفات تعريف الجلسة وسجلات الخادم وسجلات استخدام الرصيد وتكلفته وإجابات التقييم تذهب إلى خوادم المطوّر، وبيانات الدفع إلى Stripe، مع إمكان تفعيل الرصيد يدويًا بفاتورة. وفي المزامنة تحتفظ الخوادم بحسب السياسة بنص مشفّر مع بيانات وصفية غير مشفّرة (أعداد وأحجام وطوابع زمنية وأسماء أجهزة)، ولا يمكن استرجاع عبارة المرور إن فُقدت.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المطوّر وليست نتائج تدقيق. لم تقرأ PromptQuorum الشيفرة المصدرية بعمق ولم تفحص حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**من يريد وكيلًا شخصيًا بذاكرة** ولا مانع لديه من تجربة مشروع شاب يتغير بسرعة.',
          '**المستخدمون الذين يفضّلون اختيار وجهة مطالباتهم:** نموذج محلي أو مفتاح خاص أو رصيد مستضاف.',
          '**المستخدمون في ألمانيا أو الاتحاد الأوروبي** الذين يفضّلون مطوّرًا باسم مشغّل معلن وعنوان في ألمانيا.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الجودة والسرعة.** لا ينشر المشروع أي اختبار أداء ولم تنفّذ PromptQuorum أي مهمة.',
          '**تصريحات الخصوصية.** لم يُتحقق من غياب القياسات عن بُعد ولا من الادعاءات عن النماذج المحلية بالرجوع إلى الشيفرة أو حركة الشبكة.',
          '**احتياجات العتاد.** لا يُنشر حد أدنى للذاكرة أو القرص أو المعالج الرسومي، ولا يُذكر حجم تنزيل الرؤية المحلية.',
          '**النماذج المحلية على الهاتف.** لا تذكر المصادر هل تعمل النماذج على الجهاز في الهواتف.',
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
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': '[OpenClaw](/ar/power-local-llm/openclaw-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'إطار وكلاء مفتوح المصدر تكون فيه النماذج وأغلفة الوكلاء إضافات',
          },
          {
            'التطبيق': '[Goose](/ar/power-local-llm/goose-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الرئيسي': 'وكيل يعطي الأولوية للمحلي للبرمجة والأتمتة، تديره Linux Foundation',
          },
          {
            'التطبيق': '[Hermes Desktop](/ar/power-local-llm/hermes-desktop-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'تطبيق سطح مكتب مجتمعي لـ Hermes Agent بخوادم محلية أو مزوّدين سحابيين',
          },
          {
            'التطبيق': '[Atomic Bot](/ar/power-local-llm/atomic-bot-review)',
            'المنصات': 'Mac وWindows',
            'السعر / الترخيص': 'الاستخدام المحلي مجاني (PolyForm Noncommercial) / خطط مستضافة مدفوعة',
            'الفرق الرئيسي': 'زميل ذكاء اصطناعي لسطح المكتب والسحابة على حزمة OpenClaw',
          },
        ],
        note: 'تتغير تفاصيل المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات في صفحة كل تطبيق. لم يُختبر أي منها مقابل ownAI.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل ownAI دون إنترنت؟',
            a: 'تقول سياسة الخصوصية إن البيانات تبقى على جهازك مع النموذج المحلي، وتقول صفحة التنزيل إن النماذج الصغيرة تعمل على الجهاز دون حساب. لم تختبر PromptQuorum التطبيق دون شبكة.',
          },
          {
            q: 'ما ترخيص ownAI؟',
            a: 'يذكر README ترخيص Mozilla Public License 2.0؛ ويصفه الموقع بأنه مفتوح المصدر دون ذكر الترخيص. هذه ليست استشارة قانونية.',
          },
          {
            q: 'هل ownAI مجاني؟',
            a: 'بحسب صفحة التنزيل النماذج المحلية الصغيرة مجانية ويحصل المستخدمون الجدد على رصيد هدية قدره $5.00؛ ولم نجد قائمة أسعار لمزيد من الرصيد، وقد تكون موجودة دون أن نعثر عليها.',
          },
          {
            q: 'من يصنع ownAI؟',
            a: 'يذكر الإشعار القانوني وسياسة الخصوصية Jan Pawellek، Liebigstrasse 12، 76135 Karlsruhe، ألمانيا.',
          },
          {
            q: 'ما أحدث إصدار من ownAI؟',
            a: 'أحدث إصدار هو [v0.14.0](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)، صدر في 11 ديسمبر 2026. جرى الفحص في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'ownAI تطبيق وكيل شخصي سريع التطور، يتيح بحسب مطوّره الاختيار بين الرصيد والمفتاح الخاص والنموذج المحلي، ويوضح في سياسة الخصوصية أي إعداد يمرّر المطالبات عبر وكيله. في المقابل لا تُنشر متطلبات العتاد ولم نجد قائمة أسعار للرصيد، ويُغفل الموقع الترخيص، ولم تُختبر هنا ادعاءات الخصوصية والسرعة. جرّبه أولًا بنموذج محلي ومحتوى غير حساس، واقرأ سياسة الخصوصية قبل شراء الرصيد.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع ownAI](https://ownai.com) — ملخص المنتج وخيارات الإعداد، قُرئ في 26 ديسمبر 2026.',
          '[سياسة خصوصية ownAI](https://ownai.com/en/privacy) — تدفق البيانات مع الرصيد والمفاتيح الخاصة والنماذج المحلية والمزامنة.',
          '[الإشعار القانوني لـ ownAI](https://ownai.com/en/legal) — المسؤول والعنوان.',
          '[مستودع شيفرة ownAI](https://code.ownai.com/ownAI/ownAI) — README مع الترخيص وخيارات الإعداد.',
          '[إصدار ownAI v0.14.0](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) — ملاحظات الإصدار وقائمة المثبّتات.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review) — إطار وكلاء مفتوح المصدر بمثبّتات.',
          '[مراجعة Goose](/ar/power-local-llm/goose-review) — وكيل يعطي الأولوية للمحلي للبرمجة والأتمتة.',
          '[مراجعة Hermes Desktop](/ar/power-local-llm/hermes-desktop-review) — تطبيق سطح مكتب مجتمعي لـ Hermes Agent.',
          '[مراجعة Atomic Bot](/ar/power-local-llm/atomic-bot-review) — زميل ذكاء اصطناعي لسطح المكتب والسحابة.',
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
    title: 'ownAI 评测：哪种设置不会让你的提示词经过它的服务器',
    seoTitle: 'ownAI 评测：哪种设置不让提示词经过其服务器',
    intro: 'ownAI 是一款面向 Mac、Windows、Linux 和 Android 的个人 AI 智能体应用，据其开发方介绍，可在你的设备上运行本地模型，也可通过点数或自己的密钥使用云端模型。本评测依据 2026 年 12 月 26 日阅读的官网、隐私政策、法律声明、README 和发布页；PromptQuorum 没有安装或运行过它。',
    metaDescription: '采用 MPL 2.0 的个人 AI 智能体 ownAI，只有使用点数时提示词才经开发方代理；自带密钥和本地模型不经过。平台、隐私与局限，以及哪些说法来源未证实。',
    twitterDescription: '采用 MPL 2.0 的个人 AI 智能体 ownAI，只有使用点数时提示词才经开发方代理；自带密钥和本地模型不经过。平台、隐私与局限，以及哪些说法来源未证实。',
    audience: '想了解 ownAI 能否运行本地模型、哪种设置会让提示词经过开发方服务器、许可证是什么，以及哪些说法来源尚未证实的读者。',
    readTime: '7 分钟阅读',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ownAI 评测',
    targetKeywords: [
      'ownai 评测',
      'ownai',
      'ownai.com',
      'ownai 个人ai智能体',
      'ownai 本地模型',
      'ownai 点数',
      'ownai mpl 2.0',
      'ownai 下载',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
      'Android phone',
    ],
    leadAnswerBlock: '**ownAI（版本 0.14.0，2026 年 12 月 11 日发布）是一款提供桌面和 Android 公开安装包的个人 AI 智能体应用，可在你的设备上运行本地模型。** 你的提示词是否经过开发方服务器取决于所选设置，这里描述的每一项行为都是项目自己的说法。',
    quickAnswerTop: {
      zh: {
        question: 'ownAI 会把我的提示词发到它的服务器吗？',
        answer: '据其隐私政策，只有使用 ownAI 点数时才会：提示词和回复经开发方的代理发往 AI 提供商。使用自己的 API 密钥或本地模型时，政策称它们不经过开发方的基础设施。',
        bullets: [
          '发布页提供 Windows、macOS、Linux 和 Android 的安装包。',
          '有三种设置：点数、自己的密钥（Anthropic、OpenAI、Ollama）或设备上的模型。',
          '据 README，代码采用 Mozilla Public License 2.0，且没有遥测。',
          '让本地模型理解图片需要一次额外下载。',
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
        label: '安装 ownAI 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'ownAI 是什么？',
        anchor: 'what-is-ownai',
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
            text: 'ownAI 是一款会记住你的对话、能自己编写小程序的个人 AI 智能体应用，可用云端或设备上的模型。',
          },
          {
            type: 'plain-terms',
            text: '你安装一个应用，选择点数、自己的 API 密钥或设备上的模型，然后与一个据项目称能持续对话并学习技能的智能体交流。',
          },
        ],
        items: [
          '维护：0.14.0 版于 2026 年 12 月 11 日发布，发布页显示共 18 个版本；不适用停更警告。',
          '设置：ownAI 点数、你自己的 Anthropic、OpenAI 或 Ollama 密钥，或下载到设备上的模型。',
          '许可证：README 写明 Mozilla Public License 2.0；官网只说“开源”。',
          '开发方：法律声明列出了位于德国卡尔斯鲁厄的 Jan Pawellek。',
          '依据：官网、隐私政策、README 和发布说明，2026 年 12 月 26 日阅读，未做实测。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测量过 ownAI。以下关于速度、质量和隐私的说法均为项目自己的陈述。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 ownAI 之前',
        content: '**离开你设备的内容取决于设置：ownAI 点数会让提示词经开发方代理，自带密钥或本地模型则不会。**',
        items: [
          '官网没有突出的信息：首页称 ownAI “开源”但未写许可证；[README](https://code.ownai.com/ownAI/ownAI) 写明 Mozilla Public License 2.0，我们在官网也没有找到点数价格表。',
          '已知限制：能理解图片的本地模型需要“一次额外下载”，[0.14.0 发布说明](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)没有给出大小；也没有公布最低内存或磁盘要求。',
          '需要留意：据[隐私政策](https://ownai.com/en/privacy)，使用点数时账户、用量和费用记录保存在开发方服务器上，可选同步会留下时间戳、设备名等未加密的元数据。',
          '替代方案：[OpenClaw](/zh/power-local-llm/openclaw-review)、[Goose](/zh/power-local-llm/goose-review) 或 [Hermes Desktop](/zh/power-local-llm/hermes-desktop-review)。',
          '本页补充的内容：三种设置在数据流向上的差异，并注明为开发方自己的说法。',
        ],
        note: '2026 年 12 月 26 日阅读；PromptQuorum 没有安装或测试 ownAI。',
      },
      overview: {
        id: 'what-is-ownai',
        title: 'ownAI 是什么？',
        content: [
          '**据官网介绍，ownAI 是一个个人 AI 智能体，保持一段连续对话、记住重要内容，并能自己编写 JavaScript 程序和 SKILL.md 格式的技能。** README 还提到带本地嵌入的分层记忆、可授权文件夹的项目、定时任务、浏览器操作，以及可作为套件分享的多个独立 AI。',
          '应用基于 Tauri 2.0 构建，在 [ownai.com](https://ownai.com) 发布，源代码托管在开发方自己的服务器 [code.ownai.com](https://code.ownai.com/ownAI/ownAI)。界面提供英语和德语。法律声明将 Jan Pawellek 列为负责人，地址在德国卡尔斯鲁厄。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**ownAI 可从官网或发布页下载，每个平台一个安装包。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Windows',
            '获取方式': '[ownAI_0.14.0_x64-setup.exe](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) 或 .msi 安装包',
          },
          {
            '选项': 'Mac',
            '获取方式': '[ownAI_0.14.0_universal.dmg](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)',
          },
          {
            '选项': 'Linux',
            '获取方式': '适用于 x86-64 和 ARM64 的 AppImage、.deb 或 .rpm，见[发布页](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)',
          },
          {
            '选项': 'Android',
            '获取方式': '[ownAI_0.14.0_arm64.apk](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)（直接安装 APK）',
          },
          {
            '选项': 'iPhone 和 iPad',
            '获取方式': '据 README 通过 App Store；PromptQuorum 没有打开商店页面',
          },
          {
            '选项': '官网',
            '获取方式': '[ownai.com](https://ownai.com)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[ownai.com/en/privacy](https://ownai.com/en/privacy)',
          },
          {
            '选项': '源代码',
            '获取方式': '[code.ownai.com/ownAI/ownAI](https://code.ownai.com/ownAI/ownAI)',
          },
        ],
        note: '评测版本：0.14.0，据发布页于 2026 年 12 月 11 日发布，是检查时的最新上游更新。桌面安装包约 22 至 132 MiB；模型另行下载。据下载页，新用户可获得 $5.00 赠送点数，小型本地模型被描述为免费且无需账户；我们没有找到价格表。PromptQuorum 没有下载或运行安装包。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**来源没有公布最低内存、磁盘或 GPU 要求；所需配置主要取决于你运行的模型。**',
        ],
        columns: [
          '项目',
          '来源所述',
        ],
        rows: [
          {
            '项目': '操作系统',
            '来源所述': 'Windows、macOS、Linux（x86-64 和 ARM64）、Android；iPhone 和 iPad 据 README',
          },
          {
            '项目': '本地模型',
            '来源所述': '据 README，应用会推荐适合你硬件的模型并下载一次；任何 GGUF 文件都可用',
          },
          {
            '项目': '本地图像理解',
            '来源所述': '本地模型支持图片需要一次额外下载，大小未说明',
          },
          {
            '项目': '云端模型',
            '来源所述': 'ownAI 点数，或你自己的 Anthropic 或 OpenAI 密钥，或 Ollama 凭据',
          },
          {
            '项目': '账户',
            '来源所述': '据下载页，小型本地模型无需账户',
          },
        ],
        note: '没有公布最低硬件要求，因此在你设备上的速度未知。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下各项均来自官网、README 或发布说明，均未经测试。**',
        ],
        items: [
          '**连续对话。** 一段持续的聊天，带分层记忆和基于本地嵌入的语义搜索。',
          '**自己编写的程序和技能。** 智能体可编写在隔离解释器中运行的 JavaScript 程序，以及 SKILL.md 格式的技能。',
          '**项目与任务。** 带授权文件夹和隔离命令的项目、定时任务和浏览器操作。',
          '**多个 AI 与套件。** 各有自己章程的独立 AI，可作为 `.ownaikit` 套件分享。',
          '**模型。** 点数、你自己的密钥（Anthropic、OpenAI、Ollama）或设备上的模型；0.14.0 版新增聊天中的图片。',
          '**同步。** 可选的设备间加密同步；据隐私政策，内容在上传前先在设备上加密。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策，使用本地模型或自己的 API 密钥时，你的提示词和回复不经过开发方的基础设施；使用 ownAI 点数时则经 LiteLLM 代理发往 AI 提供商。** README 补充说没有遥测，离开本机的只有你配置的 AI 流量。',
          '该政策将负责人列为卡尔斯鲁厄的 Jan Pawellek，并称账户信息、会话 Cookie、服务器日志、点数用量与费用记录以及反馈回答会发到开发方服务器，支付数据发往 Stripe，不过点数也可通过发票手动开通。对于同步，政策称服务器保存密文和未加密的元数据（数量、大小、时间戳、设备名），遗失口令无法恢复。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发方的陈述，不是审计结果。PromptQuorum 没有深入阅读源代码，也没有检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**想要带记忆的个人智能体的人**，并愿意尝试一个变化很快的年轻项目。',
          '**希望自己决定提示词去向的用户**：本地模型、自己的密钥或托管点数。',
          '**德国或欧盟的用户**，偏好运营者和地址都在德国且有明确名称的开发方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**质量与速度。** 项目没有公布基准测试，PromptQuorum 也没有运行任务。',
          '**隐私说法。** 无遥测和本地模型的说法没有对照代码或网络流量核实。',
          '**硬件需求。** 没有公布最低内存、磁盘或 GPU 要求，本地图像下载的大小也未说明。',
          '**手机上的本地模型。** 来源没有说明设备上的模型能否在手机上运行。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[OpenClaw](/zh/power-local-llm/openclaw-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费／MIT',
            '主要区别': '开源智能体框架，模型和智能体外壳都是插件',
          },
          {
            '应用': '[Goose](/zh/power-local-llm/goose-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费／Apache-2.0',
            '主要区别': '面向编程和自动化的本地优先智能体，由 Linux 基金会管理',
          },
          {
            '应用': '[Hermes Desktop](/zh/power-local-llm/hermes-desktop-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费／MIT',
            '主要区别': 'Hermes Agent 的社区桌面应用，可用本地服务器或云端提供商',
          },
          {
            '应用': '[Atomic Bot](/zh/power-local-llm/atomic-bot-review)',
            '平台': 'Mac、Windows',
            '价格／许可证': '本地使用免费（PolyForm Noncommercial）／托管套餐付费',
            '主要区别': '基于 OpenClaw 技术栈的桌面与云端 AI 同事',
          },
        ],
        note: '竞品信息变化频繁；请在各应用自己的页面确认当前价格、许可证和平台。以上均未与 ownAI 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'ownAI 可以离线使用吗？',
            a: '隐私政策称使用本地模型时数据留在你的设备上，下载页称小型模型无需账户即可在设备上运行。PromptQuorum 没有在断网状态下测试过 ownAI。',
          },
          {
            q: 'ownAI 使用什么许可证？',
            a: 'README 写明 Mozilla Public License 2.0；官网只说开源，未写明许可证。这不是法律建议。',
          },
          {
            q: 'ownAI 免费吗？',
            a: '据下载页，小型本地模型免费，新用户可获得 $5.00 赠送点数；我们没有找到更多点数的价格表，也可能存在但我们没找到。',
          },
          {
            q: 'ownAI 是谁做的？',
            a: '法律声明和隐私政策列出 Jan Pawellek，Liebigstrasse 12，76135 Karlsruhe，德国。',
          },
          {
            q: 'ownAI 的最新版本是什么？',
            a: '最新版本是 [v0.14.0](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)，2026 年 12 月 11 日发布。2026 年 12 月 26 日核对。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'ownAI 是一款更新很快的个人智能体应用，据开发方称可在点数、自带密钥和本地模型之间选择，并在隐私政策中清楚说明哪种设置会让提示词经过其代理。不利之处是没有公布硬件要求，也没找到点数价格表，官网没有写许可证，其隐私和速度说法在此也未经测试。建议先用本地模型处理非敏感内容，购买点数前先读隐私政策。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[ownAI 官网](https://ownai.com) — 产品概述与设置选项，2026 年 12 月 26 日阅读。',
          '[ownAI 隐私政策](https://ownai.com/en/privacy) — 点数、自带密钥、本地模型和同步的数据流向。',
          '[ownAI 法律声明](https://ownai.com/en/legal) — 负责人和地址。',
          '[ownAI 源码仓库](https://code.ownai.com/ownAI/ownAI) — 含许可证和设置选项的 README。',
          '[ownAI v0.14.0 发布页](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) — 发布说明和安装包列表。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[OpenClaw 评测](/zh/power-local-llm/openclaw-review) — 带安装包的开源智能体框架。',
          '[Goose 评测](/zh/power-local-llm/goose-review) — 面向编程和自动化的本地优先智能体。',
          '[Hermes Desktop 评测](/zh/power-local-llm/hermes-desktop-review) — Hermes Agent 的社区桌面应用。',
          '[Atomic Bot 评测](/zh/power-local-llm/atomic-bot-review) — 桌面与云端 AI 同事。',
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
    title: 'ownAI 리뷰: 어떤 설정이어야 프롬프트가 서버로 가지 않을까',
    seoTitle: 'ownAI 리뷰: 프롬프트가 서버로 가지 않는 설정',
    intro: 'ownAI는 Mac, Windows, Linux, Android용 개인 AI 에이전트 앱으로, 개발사 설명에 따르면 기기에서 로컬 모델을 돌리거나 크레딧 또는 본인 키로 클라우드 모델을 쓸 수 있습니다. 이 리뷰는 2026년 12월 26일에 읽은 공식 사이트, 개인정보 처리방침, 법적 고지, README, 릴리스 페이지를 바탕으로 하며, PromptQuorum은 설치하거나 실행하지 않았습니다.',
    metaDescription: 'MPL 2.0 개인 AI 에이전트 ownAI는 크레딧을 쓸 때만 개발사 프록시를 거칩니다. 본인 키와 로컬 모델은 거치지 않습니다. 플랫폼, 개인정보, 한계.',
    twitterDescription: 'MPL 2.0 개인 AI 에이전트 ownAI는 크레딧을 쓸 때만 개발사 프록시를 거칩니다. 본인 키와 로컬 모델은 거치지 않습니다. 플랫폼, 개인정보, 한계.',
    audience: 'ownAI가 로컬 모델을 돌릴 수 있는지, 어떤 설정에서 프롬프트가 개발사 서버를 거치는지, 라이선스가 무엇인지, 출처가 확인하지 못한 내용이 무엇인지 알고 싶은 분.',
    readTime: '읽는 데 7분',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'ownAI 리뷰',
    targetKeywords: [
      'ownai 리뷰',
      'ownai',
      'ownai.com',
      'ownai 개인 ai 에이전트',
      'ownai 로컬 모델',
      'ownai 크레딧',
      'ownai mpl 2.0',
      'ownai 다운로드',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
      'Linux PC',
      'Android phone',
    ],
    leadAnswerBlock: '**ownAI(버전 0.14.0, 2026년 12월 11일 공개)는 데스크톱과 Android용 공개 설치 파일을 갖춘 개인 AI 에이전트 앱이며, 기기에서 로컬 모델을 돌릴 수 있습니다.** 프롬프트가 개발사 서버를 거치는지는 고르는 설정에 달려 있으며, 여기에 적은 동작은 모두 프로젝트 자체의 설명입니다.',
    quickAnswerTop: {
      ko: {
        question: 'ownAI는 내 프롬프트를 자사 서버로 보내나요?',
        answer: '개인정보 처리방침에 따르면 ownAI 크레딧을 쓸 때만 그렇습니다. 이때 프롬프트와 응답은 개발사의 프록시를 거쳐 AI 제공업체로 갑니다. 본인 API 키나 로컬 모델을 쓰면 개발사 인프라를 거치지 않는다고 방침에 적혀 있습니다.',
        bullets: [
          '릴리스 페이지에 Windows, macOS, Linux, Android용 설치 파일이 있습니다.',
          '설정은 세 가지입니다: 크레딧, 본인 키(Anthropic, OpenAI, Ollama), 기기 내 모델.',
          'README에 따르면 코드는 Mozilla Public License 2.0이며 원격 측정은 없습니다.',
          '로컬 모델로 이미지를 이해시키려면 한 번의 추가 다운로드가 필요합니다.',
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
        label: 'ownAI를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'ownAI란?',
        anchor: 'what-is-ownai',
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
            text: 'ownAI는 대화를 기억하고 스스로 작은 프로그램을 작성할 수 있는 개인 AI 에이전트 앱으로, 클라우드 모델과 기기 내 모델을 모두 쓸 수 있습니다.',
          },
          {
            type: 'plain-terms',
            text: '앱 하나를 설치하고 크레딧, 본인 API 키, 기기 내 모델 중 하나를 골라, 프로젝트 설명에 따르면 대화를 끊김 없이 이어 가며 스킬을 익히는 에이전트와 이야기합니다.',
          },
        ],
        items: [
          '유지보수: 버전 0.14.0이 2026년 12월 11일에 공개되었고 릴리스 페이지에는 18개 릴리스가 있습니다. 방치 프로젝트 경고는 해당하지 않습니다.',
          '설정: ownAI 크레딧, Anthropic·OpenAI·Ollama용 본인 키, 또는 기기에 내려받은 모델.',
          '라이선스: README에는 Mozilla Public License 2.0으로 적혀 있고, 사이트는 “오픈 소스”라고만 합니다.',
          '개발사: 법적 고지에 독일 카를스루에의 Jan Pawellek이 기재되어 있습니다.',
          '근거: 공식 사이트, 개인정보 처리방침, README, 릴리스 노트(2026년 12월 26일 확인). 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 ownAI를 설치, 실행, 측정하지 않았습니다. 아래의 속도·품질·개인정보 관련 서술은 프로젝트 자체의 설명입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'ownAI를 설치하기 전에',
        content: '**기기 밖으로 나가는 정보는 설정에 따라 다릅니다. ownAI 크레딧은 개발사 프록시를 거치고, 본인 키나 로컬 모델은 거치지 않습니다.**',
        items: [
          '사이트가 앞세우지 않는 점: 첫 화면은 “오픈 소스”라고만 하고 라이선스 이름은 없으며, [README](https://code.ownai.com/ownAI/ownAI)에 Mozilla Public License 2.0이 적혀 있습니다. 사이트에서 크레딧 가격표도 찾지 못했습니다.',
          '알려진 한계: 이미지를 이해하는 로컬 모델에는 “한 번의 추가 다운로드”가 필요하지만 [0.14.0 릴리스 노트](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)에 크기는 없습니다. RAM이나 디스크 최소 사양도 공개되지 않았습니다.',
          '주의: [개인정보 처리방침](https://ownai.com/en/privacy)에 따르면 크레딧 사용 시 계정, 사용량, 비용 기록이 개발사 서버에 저장되고, 선택 사항인 동기화는 타임스탬프와 기기 이름 같은 암호화되지 않은 메타데이터를 남깁니다.',
          '대안: [OpenClaw](/ko/power-local-llm/openclaw-review), [Goose](/ko/power-local-llm/goose-review), [Hermes Desktop](/ko/power-local-llm/hermes-desktop-review).',
          '이 페이지가 더하는 것: 세 가지 설정의 데이터 흐름 차이를, 개발사 설명임을 밝혀 정리했습니다.',
        ],
        note: '2026년 12월 26일 확인. PromptQuorum은 ownAI를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-ownai',
        title: 'ownAI란?',
        content: [
          '**공식 사이트에 따르면 ownAI는 끊김 없는 하나의 대화를 이어 가며 중요한 내용을 기억하고, 스스로 JavaScript 프로그램과 SKILL.md 형식의 스킬을 작성할 수 있는 개인 AI 에이전트입니다.** README에는 로컬 임베딩 기반의 계층형 메모리, 허용된 폴더가 있는 프로젝트, 예약 작업, 브라우저 사용, 키트로 공유할 수 있는 여러 독립 AI도 언급됩니다.',
          '앱은 Tauri 2.0으로 만들어졌고 [ownai.com](https://ownai.com)에서 배포되며, 소스 코드는 개발사 자체 서버인 [code.ownai.com](https://code.ownai.com/ownAI/ownAI)에 있습니다. 화면은 영어와 독일어로 제공됩니다. 법적 고지에는 책임자로 Jan Pawellek이, 주소는 독일 카를스루에로 나와 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**ownAI는 공식 사이트나 릴리스 페이지에서 내려받으며, 플랫폼마다 설치 파일이 하나씩 있습니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'Windows',
            '입수 방법': '[ownAI_0.14.0_x64-setup.exe](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) 또는 .msi 패키지',
          },
          {
            '항목': 'Mac',
            '입수 방법': '[ownAI_0.14.0_universal.dmg](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)',
          },
          {
            '항목': 'Linux',
            '입수 방법': 'x86-64와 ARM64용 AppImage, .deb, .rpm([릴리스 페이지](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0))',
          },
          {
            '항목': 'Android',
            '입수 방법': '[ownAI_0.14.0_arm64.apk](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) (직접 APK)',
          },
          {
            '항목': 'iPhone·iPad',
            '입수 방법': 'README에 따르면 App Store 경유. PromptQuorum은 스토어 페이지를 열어 보지 않았습니다',
          },
          {
            '항목': '공식 사이트',
            '입수 방법': '[ownai.com](https://ownai.com)',
          },
          {
            '항목': '개인정보 처리방침',
            '입수 방법': '[ownai.com/en/privacy](https://ownai.com/en/privacy)',
          },
          {
            '항목': '소스 코드',
            '입수 방법': '[code.ownai.com/ownAI/ownAI](https://code.ownai.com/ownAI/ownAI)',
          },
        ],
        note: '확인한 버전: 0.14.0. 릴리스 페이지에 따르면 2026년 12월 11일에 공개되었으며, 확인 시점의 최신 업스트림 업데이트입니다. 데스크톱 설치 파일은 약 22~132 MiB이고 모델은 따로 내려받습니다. 다운로드 페이지에 따르면 신규 사용자에게 5.00달러 상당의 보너스 크레딧이 주어지고, 소형 로컬 모델은 계정 없이 무료로 설명됩니다. 가격표는 찾지 못했습니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. PromptQuorum은 설치 파일을 내려받거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**출처에는 RAM, 디스크, GPU 최소 사양이 없으며, 필요한 사양은 주로 돌리는 모델에 달려 있습니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': 'Windows, macOS, Linux(x86-64와 ARM64), Android. iPhone·iPad는 README 기준',
          },
          {
            '항목': '로컬 모델',
            '출처의 설명': 'README에 따르면 하드웨어에 맞는 모델을 제안하고 한 번 내려받으며, GGUF 파일이면 무엇이든 동작',
          },
          {
            '항목': '로컬 이미지 인식',
            '출처의 설명': '로컬 모델의 이미지 지원에는 크기가 밝혀지지 않은 한 번의 추가 다운로드가 필요',
          },
          {
            '항목': '클라우드 모델',
            '출처의 설명': 'ownAI 크레딧, 본인의 Anthropic 또는 OpenAI 키, 또는 Ollama 자격 증명',
          },
          {
            '항목': '계정',
            '출처의 설명': '다운로드 페이지에 따르면 소형 로컬 모델에는 불필요',
          },
        ],
        note: '하드웨어 최소 사양이 공개되지 않아 사용하는 기기에서의 속도는 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 내용은 모두 공식 사이트, README, 릴리스 노트에서 가져왔으며 직접 테스트하지 않았습니다.**',
        ],
        items: [
          '**끊김 없는 대화.** 계층형 메모리와 로컬 임베딩 기반 의미 검색을 갖춘 하나의 지속 채팅.',
          '**스스로 만드는 프로그램과 스킬.** 에이전트가 격리된 인터프리터에서 실행되는 JavaScript 프로그램과 SKILL.md 형식의 스킬을 작성할 수 있습니다.',
          '**프로젝트와 작업.** 허용 폴더와 격리된 명령을 갖춘 프로젝트, 예약 작업, 브라우저 사용.',
          '**여러 AI와 키트.** 각자 헌장을 가진 독립 AI를 `.ownaikit` 키트로 공유할 수 있습니다.',
          '**모델.** 크레딧, 본인 키(Anthropic, OpenAI, Ollama), 기기 내 모델. 버전 0.14.0에서 채팅 이미지 지원이 추가되었습니다.',
          '**동기화.** 기기 간 선택적 암호화 동기화. 개인정보 처리방침에 따르면 내용은 업로드 전에 기기에서 암호화됩니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침에 따르면 로컬 모델이나 본인 API 키를 쓸 때 프롬프트와 응답은 개발사 인프라를 거치지 않고, ownAI 크레딧을 쓸 때는 LiteLLM 프록시를 거쳐 AI 제공업체로 갑니다.** README는 원격 측정이 없고 기기를 떠나는 것은 사용자가 설정한 AI 통신뿐이라고 덧붙입니다.',
          '책임자가 카를스루에의 Jan Pawellek으로 기재된 이 방침은 계정 정보, 세션 쿠키, 서버 로그, 크레딧 사용·비용 기록, 피드백 응답이 개발사 서버로, 결제 정보가 Stripe로 간다고도 밝히지만, 크레딧은 청구서로 수동 활성화할 수도 있습니다. 동기화의 경우 서버가 보관하는 것은 암호문과 암호화되지 않은 메타데이터(개수, 크기, 타임스탬프, 기기 이름)이며, 암호 문구를 잃으면 복구할 수 없다고 합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 설명이며 감사 결과가 아닙니다. PromptQuorum은 소스 코드를 깊이 읽지 않았고 네트워크 트래픽도 점검하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**기억을 갖춘 개인 에이전트를 원하는 분**으로, 빠르게 바뀌는 젊은 프로젝트를 시험해 볼 수 있는 분.',
          '**프롬프트가 어디로 가는지 직접 고르고 싶은 사용자**: 로컬 모델, 본인 키, 호스팅 크레딧.',
          '**독일이나 EU의 사용자**로, 운영자와 주소가 독일에 명시된 개발사를 선호하는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**품질과 속도.** 프로젝트는 벤치마크를 공개하지 않았고 PromptQuorum도 작업을 실행하지 않았습니다.',
          '**개인정보 관련 설명.** 원격 측정 없음과 로컬 모델에 관한 설명은 코드나 네트워크 트래픽과 대조하지 않았습니다.',
          '**하드웨어 요구 사양.** RAM, 디스크, GPU 최소 사양이 없고 로컬 이미지 인식 다운로드 크기도 밝혀지지 않았습니다.',
          '**휴대폰의 로컬 모델.** 기기 내 모델이 스마트폰에서 동작하는지는 출처에 나와 있지 않습니다.',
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
            '앱': '[OpenClaw](/ko/power-local-llm/openclaw-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '모델과 에이전트 하니스가 플러그인인 오픈 소스 에이전트 프레임워크',
          },
          {
            '앱': '[Goose](/ko/power-local-llm/goose-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '핵심 차이': '코딩과 자동화를 위한 로컬 우선 에이전트로 Linux Foundation이 운영',
          },
          {
            '앱': '[Hermes Desktop](/ko/power-local-llm/hermes-desktop-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': 'Hermes Agent용 커뮤니티 데스크톱 앱으로 로컬 서버나 클라우드 제공업체 사용 가능',
          },
          {
            '앱': '[Atomic Bot](/ko/power-local-llm/atomic-bot-review)',
            '플랫폼': 'Mac, Windows',
            '가격 / 라이선스': '로컬 사용 무료(PolyForm Noncommercial) / 호스팅 요금제는 유료',
            '핵심 차이': 'OpenClaw 스택 기반의 데스크톱·클라우드 AI 동료',
          },
        ],
        note: '경쟁 앱의 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하세요. ownAI와 비교 테스트한 앱은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'ownAI는 인터넷 없이 동작하나요?',
            a: '개인정보 처리방침은 로컬 모델을 쓰면 데이터가 기기에 남는다고 하고, 다운로드 페이지는 소형 모델이 계정 없이 기기에서 돌아간다고 합니다. PromptQuorum은 네트워크를 끈 상태로는 시험하지 않았습니다.',
          },
          {
            q: 'ownAI의 라이선스는 무엇인가요?',
            a: 'README에는 Mozilla Public License 2.0으로 적혀 있고, 사이트는 라이선스 이름 없이 오픈 소스라고만 합니다. 법률 자문이 아닙니다.',
          },
          {
            q: 'ownAI는 무료인가요?',
            a: '다운로드 페이지에 따르면 소형 로컬 모델은 무료이고 신규 사용자에게 5.00달러 상당의 보너스 크레딧이 주어집니다. 추가 크레딧 가격표는 찾지 못했지만, 우리가 못 찾았을 뿐 있을 수도 있습니다.',
          },
          {
            q: 'ownAI는 누가 만드나요?',
            a: '법적 고지와 개인정보 처리방침에 Jan Pawellek, Liebigstrasse 12, 76135 Karlsruhe, 독일이 기재되어 있습니다.',
          },
          {
            q: 'ownAI의 최신 버전은 무엇인가요?',
            a: '최신 릴리스는 [v0.14.0](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0)이며 2026년 12월 11일에 공개되었습니다. 2026년 12월 26일 확인.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'ownAI는 빠르게 바뀌는 개인 에이전트 앱으로, 개발사에 따르면 크레딧, 본인 키, 로컬 모델 중에서 고를 수 있고 어떤 설정에서 프롬프트가 프록시를 거치는지 개인정보 처리방침에 분명히 적어 두었습니다. 반면 하드웨어 요구 사양은 공개되지 않았고 크레딧 가격표도 찾지 못했으며, 사이트는 라이선스를 언급하지 않으며, 개인정보와 속도에 관한 설명은 여기서 검증하지 않았습니다. 먼저 로컬 모델로 민감하지 않은 내용을 시험해 보고, 크레딧을 사기 전에 개인정보 처리방침을 읽으세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[ownAI 공식 사이트](https://ownai.com) — 제품 개요와 설정 옵션, 2026년 12월 26일 확인.',
          '[ownAI 개인정보 처리방침](https://ownai.com/en/privacy) — 크레딧, 본인 키, 로컬 모델, 동기화의 데이터 흐름.',
          '[ownAI 법적 고지](https://ownai.com/en/legal) — 책임자와 주소.',
          '[ownAI 소스 저장소](https://code.ownai.com/ownAI/ownAI) — 라이선스와 설정 옵션이 적힌 README.',
          '[ownAI v0.14.0 릴리스](https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0) — 릴리스 노트와 설치 파일 목록.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review) — 설치 파일이 있는 오픈 소스 에이전트 프레임워크.',
          '[Goose 리뷰](/ko/power-local-llm/goose-review) — 코딩과 자동화를 위한 로컬 우선 에이전트.',
          '[Hermes Desktop 리뷰](/ko/power-local-llm/hermes-desktop-review) — Hermes Agent용 커뮤니티 데스크톱 앱.',
          '[Atomic Bot 리뷰](/ko/power-local-llm/atomic-bot-review) — 데스크톱·클라우드 AI 동료.',
        ],
      },
    },
  },
}
