// RadostLLM Review: what the free Lite edition leaves out and what Pro costs (FeatureAppPost; one review for both editions)
// Slug: radostllm-review
// Companion to: boltai-review, msty-review, enchanted-review
// Sources (all read 2026-12-26, no hands-on testing): radostllm.radostit.com (home, /pro, /support, /privacy updated 2026-10-30; robots.txt allows all), radostit.com/privacy
// (RADOST IT j.d.o.o., Ulica Nikole Tesle 17, 23000 Zadar, Croatia named as controller -> HQ HR), App Store listings id6739212429 (Lite 1.2.0, free) and id6828805924
// (Pro 1.1.0, US $19.99), Apple lookup API (Lite currentVersionReleaseDate 2026-11-13, first release 2025-01-04; Pro 2026-12-03, first release 2026-11-30), Microsoft Store pages
// 9NTMPK4RJGC7 / 9NFMP1HB8WNG (last updated 2026-12-04). Local Pro prices (Apple storefronts, lookup read 2026-12-26): DE/ES 22,99 EUR, JP 3,000 yen, BR R$ 129,90, KR 33,000 won;
// not listed in the French storefront (store page 404) -> fr keeps USD with the canonical fallback note. zh and ar keep USD.
// geo-translation: APPLIED (8 locales). ja/ko local example: store-localized Pro price.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://radostllm.radostit.com',
    nugget: {
      angle: 'free Lite keeps one chat',
      fact: 'The free Lite edition keeps only one chat; saved chats, a prompt library, attachments, a model manager and LM Studio, llama.cpp or vLLM servers belong to the separate Pro app, which costs $19.99 once in the US App Store.',
      sourceUrl: 'https://radostllm.radostit.com/#compare',
      readDate: '2026-12-26',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Easiest Desktop Apps',
    title: 'RadostLLM Review: What Free Lite Leaves Out and Pro Costs',
    seoTitle: 'RadostLLM Review: Free Lite, Paid Pro, What Differs',
    intro: 'RadostLLM is a chat window for Ollama on Mac and Windows that, per its maker, comes as two separate apps: a free Lite edition and a paid Pro edition. This review reflects both App Store listings, the maker’s website and its privacy policies read on 26 December 2026; PromptQuorum has not installed or run either app.',
    metaDescription: 'RadostLLM is a Mac and Windows chat app for Ollama. Lite is free but keeps one chat; Pro adds saved chats, agent mode and MCP for $19.99 once.',
    twitterDescription: 'RadostLLM is a Mac and Windows chat app for Ollama. Lite is free but keeps one chat; Pro adds saved chats, agent mode and MCP for $19.99 once.',
    audience: 'People who want to know what RadostLLM Lite leaves out, what Pro costs and adds, which models and servers each edition can use, and which claims the sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'RadostLLM review',
    targetKeywords: [
      'radostllm review',
      'radostllm lite',
      'radostllm pro',
      'radostllm ollama',
      'radostllm mac',
      'radostllm.radostit.com',
      'ollama chat app mac',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**RadostLLM is two separate local AI chat apps for Ollama: Lite (version 1.2.0, updated 13 November 2026) is free and keeps one conversation, while Pro (version 1.1.0, updated 3 December 2026) costs $19.99 once in the US App Store and adds saved chats, a prompt library, attachments, agent mode and MCP.** Both need a model server such as Ollama running on your own computer, and every behavior described here is the maker’s own statement.',
    quickAnswerTop: {
      en: {
        question: 'What is the difference between RadostLLM Lite and Pro?',
        answer: 'Per the maker’s comparison table, Lite is free and holds a single chat with basic tuning, while Pro is a separate app at $19.99 once that saves unlimited chats and adds a prompt library, a model manager, attachments, LM Studio, llama.cpp and vLLM servers, agent mode, MCP and Quick Ask. Lite backups can be restored in Pro.',
        bullets: [
          'Lite is free with no in-app purchases; Pro has no subscription, per the maker.',
          'Both need Ollama (or, for Pro, an OpenAI-compatible server) running separately.',
          'Pro agent mode works with Ollama only, and file changes and commands wait for your approval by default.',
          'The maker is RADOST IT j.d.o.o. in Zadar, Croatia, per its privacy policy.',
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
        label: 'Before You Install RadostLLM',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is RadostLLM?',
        anchor: 'what-is-radostllm',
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
            text: 'RadostLLM is a Mac and Windows chat window for locally running models, sold as a free Lite app and a $19.99 Pro app.',
          },
          {
            type: 'plain-terms',
            text: 'You install Ollama, pull a model, and chat in RadostLLM; Lite keeps one conversation, and Pro adds everything for daily work, according to the maker.',
          },
        ],
        items: [
          'Maintenance: Lite 1.2.0 was updated on 13 November 2026 and Pro 1.1.0 on 3 December 2026 per Apple’s lookup data, and the Microsoft Store pages list 4 December 2026; no stale-project warning applies.',
          'Price: Lite is free; Pro is $19.99 once in the US App Store with no subscription per the maker; other stores set their own local prices.',
          'Requirements: macOS 12 or later (App Store) or Windows 10 or 11 (site), at least 8 GB of memory per the site, and Ollama running separately.',
          'Maker: RADOST IT j.d.o.o., Ulica Nikole Tesle 17, Zadar, Croatia, named as data controller in its privacy policy, which gives the Croatia flag.',
          'Basis: both App Store listings, the maker’s site and policies read on 26 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked either app. Speed, quality and privacy statements below are the maker’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install RadostLLM',
        content: '**Lite is a one-conversation app, so most of what people expect from a chat client costs $19.99 in the separate Pro app, and neither app runs models by itself.**',
        items: [
          'What the store listing does not lead with: per the maker’s [comparison table](https://radostllm.radostit.com/#compare), Lite keeps one chat only, and saved chats, a prompt library, attachments, a model manager and LM Studio, llama.cpp or vLLM servers are Pro features.',
          'Known limit: both apps need a model server running separately, and the site gives 8 GB of memory as the minimum and 16 GB as better; moving chats from Lite to Pro goes through a backup file, which the [privacy policy](https://radostllm.radostit.com/privacy) says is not encrypted.',
          'Be careful: Pro’s agent mode can read, search and edit files in a folder you choose and run commands, and per the maker you approve each file change and command unless you let a chat apply changes on its own; pointing the app at another server sends your messages there.',
          'Alternatives: [BoltAI](/power-local-llm/boltai-review) on the Mac, [Msty](/power-local-llm/msty-review) on Mac, Windows and Linux, or [Enchanted](/power-local-llm/enchanted-review) for Mac and iPhone.',
          'What this page adds: both editions, their prices and limits in one review.',
        ],
        note: 'Read on 26 December 2026; PromptQuorum has not installed or tested either app.',
      },
      overview: {
        id: 'what-is-radostllm',
        title: 'What Is RadostLLM?',
        content: [
          '**RadostLLM is a desktop chat app that, per its maker, talks to the models you run with Ollama and keeps chats on your computer.** It is sold as two separate apps from the same developer: RadostLLM Lite (version 1.2.0, free) and RadostLLM Pro (version 1.1.0, $19.99 once). Lite 1.2.0 was released on 13 November 2026 as a rebuild of the 2025 app, with a new design and chats encrypted on disk with the macOS Keychain, per its release notes.',
          'Both are published on the Mac App Store and the Microsoft Store, with the product site at [radostllm.radostit.com](https://radostllm.radostit.com) hosted under the developer’s [radostit.com](https://radostit.com). The site states that RadostLLM is not made by or affiliated with Ollama.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Each edition is a separate listing; Mac versions come from the Mac App Store and Windows versions from the Microsoft Store.**',
        ],
        columns: [
          'Edition',
          'How to get it',
        ],
        rows: [
          {
            Edition: 'Lite, Mac',
            'How to get it': '[Mac App Store listing](https://apps.apple.com/us/app/radostllm-lite/id6739212429) (version 1.2.0, free, macOS 12 or later)',
          },
          {
            Edition: 'Pro, Mac',
            'How to get it': '[Mac App Store listing](https://apps.apple.com/us/app/radostllm-pro/id6828805924) (version 1.1.0, $19.99, macOS 12 or later)',
          },
          {
            Edition: 'Lite, Windows',
            'How to get it': '[Microsoft Store](https://apps.microsoft.com/detail/9NTMPK4RJGC7), Windows 10 or 11 per the site',
          },
          {
            Edition: 'Pro, Windows',
            'How to get it': '[Microsoft Store](https://apps.microsoft.com/detail/9NFMP1HB8WNG), Windows 10 or 11 per the site',
          },
          {
            Edition: 'Website',
            'How to get it': '[radostllm.radostit.com](https://radostllm.radostit.com) and [Pro page](https://radostllm.radostit.com/pro)',
          },
          {
            Edition: 'Privacy policy',
            'How to get it': '[RadostLLM privacy policy](https://radostllm.radostit.com/privacy), last updated 30 October 2026',
          },
        ],
        note: 'Versions reviewed: Lite 1.2.0 (updated 13 November 2026) and Pro 1.1.0 (updated 3 December 2026) per Apple’s lookup data, which is the latest upstream update at the time of checking; the Microsoft Store pages list 4 December 2026 for both and no Windows version number was recorded. Apple’s lookup data gives first release dates of 4 January 2025 for Lite and 30 November 2026 for Pro. The stores set local prices, so yours may differ. PromptQuorum did not install either app.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The sources name operating systems, 8 GB of memory and a separate model server, but no chip or storage figure.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Mac',
            'What the sources say': 'macOS 12 or later per both App Store listings',
          },
          {
            Item: 'Windows',
            'What the sources say': 'Windows 10 or 11 per the site',
          },
          {
            Item: 'Memory',
            'What the sources say': 'At least 8 GB, 16 GB better, per the site FAQ',
          },
          {
            Item: 'Model server',
            'What the sources say': 'Ollama (free, from ollama.com); Pro also LM Studio, llama.cpp and vLLM',
          },
          {
            Item: 'Models',
            'What the sources say': 'Any model Ollama can run; image attachments in Pro need a vision model',
          },
          {
            Item: 'Price',
            'What the sources say': 'Lite free; Pro $19.99 once, no subscription, per the maker',
          },
        ],
        note: 'No storage or chip minimum is published, and speed depends on the model and your computer.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the store listings or the maker’s site; none has been tested, and most belong to Pro.**',
        ],
        items: [
          '**Lite.** Streaming chat with any Ollama model and a stop button, Markdown answers with code highlighting, model picker and server status, temperature, top K and top P settings, a Get Started guide and chat backup.',
          '**Pro chats.** Unlimited saved chats with search, folders and tags, a model and system prompt per chat, a prompt library with variables, every Ollama option saved as presets per model, and export to Markdown, PDF or JSON.',
          '**Pro models.** Ollama on this computer or your network, plus LM Studio, llama.cpp and vLLM servers; a model manager with download, delete, copy and unload; side-by-side comparison of two models.',
          '**Pro documents.** Text, code and PDF attachments, images for vision models, and a Knowledge folder indexed on your computer by an Ollama embedding model, with sources shown under answers.',
          '**Pro agent mode and MCP.** With Ollama, a model can read, search and edit files in a chosen folder, check git status and run commands; MCP servers can be started from a command or reached over HTTP, and every tool call waits for your click.',
          '**Pro extras.** Quick Ask on a global shortcut, and a Touch ID lock on macOS.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the privacy policy, both apps collect no data, have no account, analytics, ad networks or crash reporting, and send messages only to the model server set in Settings, by default Ollama at localhost:11434 on your own computer.** If you enter another server, such as Ollama elsewhere in your network or, in Pro, an LM Studio, llama.cpp or vLLM server, your messages and attachments go to that server.',
          'Per the privacy policy, chats and settings are stored in the app’s folder and encrypted with the macOS Keychain or Windows data protection, while backups and exports are files you save yourself and are not encrypted. The website uses the maker’s own cookie-free statistics, and Google Analytics only if you accept cookies. The developer’s [general privacy policy](https://radostit.com/privacy) names RADOST IT j.d.o.o., Ulica Nikole Tesle 17, 23000 Zadar, Croatia, as data controller.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum has not inspected network traffic or the source code.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Mac and Windows users who already run Ollama** and want a simple chat window; Lite is enough if one conversation at a time suffices.',
          '**People who want saved chats, prompts and attachments** and prefer a one-time price to a subscription; Pro is the edition for that.',
          '**Developers who want a local model on a folder or git repository** with approval for each change, using Pro’s agent mode with Ollama.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Quality and speed.** The maker publishes no benchmark, and PromptQuorum ran no tasks.',
          '**Privacy and approval claims.** That nothing leaves the computer, that chats are encrypted, and that every change and tool call waits for approval were not checked against code or traffic.',
          '**Windows editions.** Only the Microsoft Store pages and the site were read; the Windows apps were not examined further.',
          '**Source code and licence.** No repository or open-source licence was found; the apps appear to be closed source.',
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
            App: '[BoltAI](/power-local-llm/boltai-review)',
            Platforms: 'Mac',
            'Price / license': 'Freemium, closed source',
            'Key difference': 'Native macOS AI client with Ollama support',
          },
          {
            App: '[Msty](/power-local-llm/msty-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium, closed source',
            'Key difference': 'Multi-provider desktop client with local and cloud models',
          },
          {
            App: '[Enchanted](/power-local-llm/enchanted-review)',
            Platforms: 'Mac, iPhone',
            'Price / license': 'Free, Apache 2.0',
            'Key difference': 'Minimal native Ollama client for Apple devices',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price and platforms on its own listing. None was tested against RadostLLM.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is RadostLLM free?',
            a: 'RadostLLM Lite is free with no in-app purchases per its listing. RadostLLM Pro is a separate paid app at $19.99 once in the US App Store, with no subscription according to the maker.',
          },
          {
            q: 'Does RadostLLM work without internet?',
            a: 'Per the site, once a model is downloaded, Ollama and the model run on your computer and chats need no connection. PromptQuorum has not tested either app offline.',
          },
          {
            q: 'Can I move my chats from Lite to Pro?',
            a: 'Yes, per the maker: back up in Lite under Settings, then restore the file in Pro. The privacy policy notes that backup files are not encrypted.',
          },
          {
            q: 'Do I need Ollama?',
            a: 'Yes. Both apps are chat windows for a model server; Lite uses Ollama, and Pro can also use LM Studio, llama.cpp and vLLM servers.',
          },
          {
            q: 'Who makes RadostLLM?',
            a: 'RADOST IT j.d.o.o., Ulica Nikole Tesle 17, 23000 Zadar, Croatia, per the developer’s privacy policy. The site says RadostLLM is not affiliated with Ollama.',
          },
          {
            q: 'What are the latest versions?',
            a: 'Lite 1.2.0, updated on 13 November 2026, and Pro 1.1.0, updated on 3 December 2026, per Apple’s lookup data. Checked on 26 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'RadostLLM is a recently updated pair of apps that, per the maker, put a chat window that keeps chats on your computer on top of Ollama, with a free Lite and a $19.99 Pro. Against that, Lite keeps only one chat, both need a separately installed model server, no source code or benchmark is published, and none of the privacy, approval or speed claims was tested here. If you only need a basic chat, try Lite; buy Pro only after the missing features matter to you.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[RadostLLM Lite listing](https://apps.apple.com/us/app/radostllm-lite/id6739212429) — version 1.2.0, price and requirements, checked 26 December 2026.',
          '[RadostLLM Pro listing](https://apps.apple.com/us/app/radostllm-pro/id6828805924) — version 1.1.0, price and requirements, checked 26 December 2026.',
          '[Apple lookup data for Lite](https://itunes.apple.com/lookup?id=6739212429) and [for Pro](https://itunes.apple.com/lookup?id=6828805924) — release dates and notes.',
          '[RadostLLM website](https://radostllm.radostit.com) — comparison table, FAQ and Pro page.',
          '[RadostLLM privacy policy](https://radostllm.radostit.com/privacy) and [developer privacy policy](https://radostit.com/privacy) — data flow and controller.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[BoltAI Review](/power-local-llm/boltai-review) — a native macOS AI client with Ollama support.',
          '[Msty Review](/power-local-llm/msty-review) — a multi-provider desktop client for local and cloud models.',
          '[Enchanted Review](/power-local-llm/enchanted-review) — a minimal native Ollama client for Mac and iPhone.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'RadostLLM Review: What Free Lite Leaves Out and Pro Costs',
      description: 'RadostLLM review: free Lite and paid Pro chat apps for Ollama on Mac and Windows. What Lite leaves out, what Pro costs, requirements, data flow and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/radostllm-review',
      inLanguage: 'en',
      datePublished: '2026-12-26',
      dateModified: '2026-12-26',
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
        audienceType: 'People evaluating a desktop chat app for local models served by Ollama',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'RadostLLM Lite',
          url: 'https://radostllm.radostit.com',
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'macOS, Windows',
          softwareVersion: '1.2.0',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
        {
          '@type': 'SoftwareApplication',
          name: 'RadostLLM Pro',
          url: 'https://radostllm.radostit.com/pro',
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'macOS, Windows',
          softwareVersion: '1.1.0',
          offers: {
            '@type': 'Offer',
            price: 19.99,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/radostllm-review',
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
          name: 'RadostLLM Review',
          item: 'https://www.promptquorum.com/power-local-llm/radostllm-review',
        },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Easiest Desktop Apps',
    title: 'RadostLLM Rezension: Was Lite weglässt und was Pro kostet',
    seoTitle: 'RadostLLM Rezension: Lite gratis, Pro kostenpflichtig',
    intro: 'RadostLLM ist ein Chatfenster für Ollama auf Mac und Windows, das laut Hersteller als zwei getrennte Apps erscheint: als kostenlose Lite- und als kostenpflichtige Pro-Ausgabe. Diese Rezension gibt beide App-Store-Einträge, die Website des Herstellers und seine Datenschutzerklärungen wieder, gelesen am 26. Dezember 2026; PromptQuorum hat keine der beiden Apps installiert oder ausgeführt.',
    metaDescription: 'RadostLLM: Chat-App für Ollama auf Mac und Windows. Lite ist gratis, nur ein Chat; Pro hat gespeicherte Chats, Agentenmodus, MCP für 22,99 € einmalig.',
    twitterDescription: 'RadostLLM: Chat-App für Ollama auf Mac und Windows. Lite ist gratis, nur ein Chat; Pro hat gespeicherte Chats, Agentenmodus, MCP für 22,99 € einmalig.',
    audience: 'Menschen, die wissen möchten, was RadostLLM Lite weglässt, was Pro kostet und ergänzt, welche Modelle und Server jede Ausgabe nutzen kann und welche Angaben die Quellen unbestätigt lassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'RadostLLM Rezension',
    targetKeywords: [
      'radostllm rezension',
      'radostllm lite',
      'radostllm pro',
      'radostllm ollama',
      'radostllm mac',
      'radostllm.radostit.com',
      'ollama chat app mac',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**RadostLLM besteht aus zwei getrennten Chat-Apps mit lokaler KI für Ollama: Lite (Version 1.2.0, aktualisiert am 13. November 2026) ist kostenlos und hält eine Unterhaltung, Pro (Version 1.1.0, aktualisiert am 3. Dezember 2026) kostet im deutschen App Store 22,99 € einmalig und ergänzt gespeicherte Chats, eine Prompt-Bibliothek, Anhänge, Agentenmodus und MCP.** Beide brauchen einen Modellserver wie Ollama auf Ihrem eigenen Rechner, und alle hier beschriebenen Verhaltensweisen sind Aussagen des Herstellers selbst.',
    quickAnswerTop: {
      de: {
        question: 'Was unterscheidet RadostLLM Lite von Pro?',
        answer: 'Laut Vergleichstabelle des Herstellers ist Lite gratis und hält nur einen Chat mit einfachen Einstellungen, während Pro eine eigene App für 22,99 € einmalig ist, die unbegrenzt Chats speichert und eine Prompt-Bibliothek, einen Modellmanager, Anhänge, LM-Studio-, llama.cpp- und vLLM-Server, Agentenmodus, MCP und Quick Ask ergänzt. Lite-Backups lassen sich in Pro wiederherstellen.',
        bullets: [
          'Lite ist kostenlos ohne In-App-Käufe; Pro hat laut Hersteller kein Abonnement.',
          'Beide brauchen einen separat laufenden Ollama (bei Pro auch einen OpenAI-kompatiblen Server).',
          'Der Agentenmodus von Pro funktioniert nur mit Ollama, und Dateiänderungen und Befehle warten standardmäßig auf Ihre Freigabe.',
          'Hersteller ist laut Datenschutzerklärung RADOST IT j.d.o.o. in Zadar, Kroatien.',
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
        label: 'Bevor Sie RadostLLM installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist RadostLLM?',
        anchor: 'what-is-radostllm',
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
            text: 'RadostLLM ist ein Chatfenster für lokal laufende Modelle auf Mac und Windows, verkauft als kostenlose Lite-App und als Pro-App für 22,99 €.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren Ollama, laden ein Modell und chatten in RadostLLM; Lite hält eine Unterhaltung, Pro ergänzt laut Hersteller alles für den Alltag.',
          },
        ],
        items: [
          'Pflege: Lite 1.2.0 wurde laut Apples Abfragedaten am 13. November 2026 und Pro 1.1.0 am 3. Dezember 2026 aktualisiert, und die Microsoft-Store-Seiten nennen den 4. Dezember 2026; es gilt keine Warnung vor einem veralteten Projekt.',
          'Preis: Lite ist kostenlos; Pro kostet im deutschen App Store 22,99 € einmalig, laut Hersteller ohne Abonnement; andere Stores setzen eigene Preise.',
          'Voraussetzungen: macOS 12 oder neuer (App Store) oder Windows 10 oder 11 (Website), laut Website mindestens 8 GB Arbeitsspeicher und ein separat laufender Ollama.',
          'Hersteller: RADOST IT j.d.o.o., Ulica Nikole Tesle 17, Zadar, Kroatien, in der Datenschutzerklärung als Verantwortlicher genannt; daraus folgt die Flagge Kroatiens.',
          'Grundlage: beide App-Store-Einträge, Website und Erklärungen des Herstellers, gelesen am 26. Dezember 2026, ohne eigenen Test.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat keine der beiden Apps installiert, ausgeführt oder gemessen. Aussagen zu Tempo, Qualität und Datenschutz unten stammen vom Hersteller.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie RadostLLM installieren',
        content: '**Lite ist eine App für eine einzige Unterhaltung, das meiste, was man von einem Chat-Client erwartet, kostet also 22,99 € in der getrennten Pro-App, und keine der beiden Apps führt Modelle selbst aus.**',
        items: [
          'Was der Store-Eintrag nicht vorn nennt: Laut [Vergleichstabelle](https://radostllm.radostit.com/#compare) des Herstellers hält Lite nur einen Chat; gespeicherte Chats, Prompt-Bibliothek, Anhänge, Modellmanager und LM-Studio-, llama.cpp- oder vLLM-Server sind Pro-Funktionen.',
          'Bekannte Grenze: Beide Apps brauchen einen separat laufenden Modellserver, die Website nennt 8 GB Arbeitsspeicher als Minimum und 16 GB als besser; Chats wandern über eine Backup-Datei von Lite zu Pro, die laut [Datenschutzerklärung](https://radostllm.radostit.com/privacy) nicht verschlüsselt ist.',
          'Vorsicht: Der Agentenmodus von Pro kann Dateien in einem gewählten Ordner lesen, durchsuchen und bearbeiten sowie Befehle ausführen; laut Hersteller geben Sie jede Dateiänderung und jeden Befehl frei, außer Sie lassen einen Chat Änderungen selbst anwenden; zeigt die App auf einen anderen Server, gehen Ihre Nachrichten dorthin.',
          'Alternativen: [BoltAI](/de/power-local-llm/boltai-review) auf dem Mac, [Msty](/de/power-local-llm/msty-review) auf Mac, Windows und Linux oder [Enchanted](/de/power-local-llm/enchanted-review) für Mac und iPhone.',
          'Was diese Seite ergänzt: beide Ausgaben, ihre Preise und Grenzen in einer Rezension.',
        ],
        note: 'Gelesen am 26. Dezember 2026; PromptQuorum hat keine der beiden Apps installiert oder getestet.',
      },
      overview: {
        id: 'what-is-radostllm',
        title: 'Was ist RadostLLM?',
        content: [
          '**RadostLLM ist laut Hersteller eine Desktop-Chat-App, die mit den Modellen spricht, die Sie mit Ollama betreiben, und Chats auf Ihrem Rechner behält.** Sie wird als zwei getrennte Apps desselben Entwicklers verkauft: RadostLLM Lite (Version 1.2.0, kostenlos) und RadostLLM Pro (Version 1.1.0, 22,99 € einmalig im deutschen App Store). Lite 1.2.0 erschien laut Versionsnotizen am 13. November 2026 als Neuaufbau der App von 2025, mit neuem Design und mit dem macOS-Schlüsselbund verschlüsselten Chats auf der Festplatte.',
          'Beide erscheinen im Mac App Store und im Microsoft Store; die Produktseite [radostllm.radostit.com](https://radostllm.radostit.com) liegt unter der Entwicklerseite [radostit.com](https://radostit.com). Die Website erklärt, dass RadostLLM nicht von Ollama stammt und nicht mit Ollama verbunden ist.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Jede Ausgabe ist ein eigener Eintrag; Mac-Versionen kommen aus dem Mac App Store, Windows-Versionen aus dem Microsoft Store.**',
        ],
        columns: [
          'Ausgabe',
          'So erhalten Sie sie',
        ],
        rows: [
          {
            Ausgabe: 'Lite, Mac',
            'So erhalten Sie sie': '[Eintrag im Mac App Store](https://apps.apple.com/de/app/radostllm-lite/id6739212429) (Version 1.2.0, kostenlos, macOS 12 oder neuer)',
          },
          {
            Ausgabe: 'Pro, Mac',
            'So erhalten Sie sie': '[Eintrag im Mac App Store](https://apps.apple.com/de/app/radostllm-pro/id6828805924) (Version 1.1.0, 22,99 €, macOS 12 oder neuer)',
          },
          {
            Ausgabe: 'Lite, Windows',
            'So erhalten Sie sie': '[Microsoft Store](https://apps.microsoft.com/detail/9NTMPK4RJGC7), laut Website Windows 10 oder 11',
          },
          {
            Ausgabe: 'Pro, Windows',
            'So erhalten Sie sie': '[Microsoft Store](https://apps.microsoft.com/detail/9NFMP1HB8WNG), laut Website Windows 10 oder 11',
          },
          {
            Ausgabe: 'Website',
            'So erhalten Sie sie': '[radostllm.radostit.com](https://radostllm.radostit.com) und [Pro-Seite](https://radostllm.radostit.com/pro)',
          },
          {
            Ausgabe: 'Datenschutzerklärung',
            'So erhalten Sie sie': '[Datenschutzerklärung von RadostLLM](https://radostllm.radostit.com/privacy), zuletzt aktualisiert am 30. Oktober 2026',
          },
        ],
        note: 'Geprüfte Versionen: Lite 1.2.0 (aktualisiert am 13. November 2026) und Pro 1.1.0 (aktualisiert am 3. Dezember 2026) laut Apples Abfragedaten, das ist die jüngste Aktualisierung des Herstellers zum Prüfzeitpunkt; die Microsoft-Store-Seiten nennen für beide den 4. Dezember 2026, eine Windows-Versionsnummer wurde nicht erfasst. Apples Abfragedaten nennen als Erstveröffentlichung den 4. Januar 2025 für Lite und den 30. November 2026 für Pro. Die Stores setzen lokale Preise, Ihr Preis kann abweichen. PromptQuorum hat keine der beiden Apps installiert.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Die Quellen nennen Betriebssysteme, 8 GB Arbeitsspeicher und einen separaten Modellserver, aber keine Chip- oder Speicherangabe.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'Mac',
            'Was die Quellen sagen': 'macOS 12 oder neuer laut beiden App-Store-Einträgen',
          },
          {
            Punkt: 'Windows',
            'Was die Quellen sagen': 'Windows 10 oder 11 laut Website',
          },
          {
            Punkt: 'Arbeitsspeicher',
            'Was die Quellen sagen': 'Mindestens 8 GB, 16 GB besser, laut FAQ der Website',
          },
          {
            Punkt: 'Modellserver',
            'Was die Quellen sagen': 'Ollama (kostenlos, von ollama.com); Pro auch LM Studio, llama.cpp und vLLM',
          },
          {
            Punkt: 'Modelle',
            'Was die Quellen sagen': 'Jedes Modell, das Ollama ausführen kann; Bildanhänge in Pro brauchen ein Vision-Modell',
          },
          {
            Punkt: 'Preis',
            'Was die Quellen sagen': 'Lite kostenlos; Pro 22,99 € einmalig, ohne Abonnement, laut Hersteller',
          },
        ],
        note: 'Ein Mindestwert für Speicherplatz oder Chip ist nicht veröffentlicht, und das Tempo hängt vom Modell und Ihrem Rechner ab.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alles Folgende stammt aus den Store-Einträgen oder der Website des Herstellers; nichts davon wurde getestet, und das meiste gehört zu Pro.**',
        ],
        items: [
          '**Lite.** Streaming-Chat mit jedem Ollama-Modell und Stopp-Taste, Markdown-Antworten mit Code-Hervorhebung, Modellauswahl und Serverstatus, Einstellungen für Temperatur, Top K und Top P, eine Einstiegsanleitung und Chat-Backup.',
          '**Pro-Chats.** Unbegrenzt gespeicherte Chats mit Suche, Ordnern und Tags, Modell und Systemprompt pro Chat, eine Prompt-Bibliothek mit Variablen, alle Ollama-Optionen als Voreinstellungen pro Modell und Export als Markdown, PDF oder JSON.',
          '**Pro-Modelle.** Ollama auf diesem Rechner oder im Netzwerk sowie LM-Studio-, llama.cpp- und vLLM-Server; ein Modellmanager zum Laden, Löschen, Kopieren und Entladen; Vergleich zweier Modelle nebeneinander.',
          '**Pro-Dokumente.** Text-, Code- und PDF-Anhänge, Bilder für Vision-Modelle und ein Wissensordner, den ein Ollama-Embedding-Modell auf Ihrem Rechner indiziert, mit Quellen unter den Antworten.',
          '**Pro-Agentenmodus und MCP.** Mit Ollama kann ein Modell Dateien in einem gewählten Ordner lesen, durchsuchen und bearbeiten, den Git-Status prüfen und Befehle ausführen; MCP-Server lassen sich per Befehl starten oder über HTTP erreichen, und jeder Werkzeugaufruf wartet auf Ihren Klick.',
          '**Pro-Extras.** Quick Ask per globalem Kurzbefehl und eine Touch-ID-Sperre unter macOS.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung sammeln beide Apps keine Daten, haben kein Konto, keine Analyse, keine Werbenetzwerke und keine Absturzberichte und senden Nachrichten nur an den in den Einstellungen gesetzten Modellserver, standardmäßig Ollama unter localhost:11434 auf Ihrem eigenen Rechner.** Tragen Sie einen anderen Server ein, etwa Ollama an anderer Stelle im Netzwerk oder in Pro einen LM-Studio-, llama.cpp- oder vLLM-Server, gehen Ihre Nachrichten und Anhänge dorthin.',
          'Laut Datenschutzerklärung liegen Chats und Einstellungen im Ordner der App und sind mit dem macOS-Schlüsselbund oder dem Windows-Datenschutz verschlüsselt, während Backups und Exporte von Ihnen gespeicherte, unverschlüsselte Dateien sind. Die Website nutzt die eigene cookiefreie Statistik des Herstellers und Google Analytics nur, wenn Sie Cookies akzeptieren. Die [allgemeine Datenschutzerklärung](https://radostit.com/privacy) des Entwicklers nennt RADOST IT j.d.o.o., Ulica Nikole Tesle 17, 23000 Zadar, Kroatien, als Verantwortlichen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat weder den Netzwerkverkehr noch den Quellcode geprüft.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Mac- und Windows-Nutzer, die schon Ollama betreiben** und ein einfaches Chatfenster wollen; Lite genügt, wenn eine Unterhaltung zur Zeit reicht.',
          '**Menschen, die gespeicherte Chats, Prompts und Anhänge wollen** und einen Einmalpreis einem Abonnement vorziehen; dafür ist Pro gedacht.',
          '**Entwickler, die ein lokales Modell auf einem Ordner oder Git-Repository nutzen wollen** und jede Änderung freigeben möchten, mit dem Agentenmodus von Pro und Ollama.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Qualität und Tempo.** Der Hersteller veröffentlicht keinen Benchmark, und PromptQuorum hat keine Aufgaben ausgeführt.',
          '**Aussagen zu Datenschutz und Freigabe.** Dass nichts den Rechner verlässt, dass Chats verschlüsselt sind und dass jede Änderung und jeder Werkzeugaufruf auf Freigabe wartet, wurde nicht gegen Code oder Datenverkehr geprüft.',
          '**Windows-Ausgaben.** Gelesen wurden nur die Microsoft-Store-Seiten und die Website; die Windows-Apps wurden nicht weiter untersucht.',
          '**Quellcode und Lizenz.** Es wurde weder ein Repository noch eine Open-Source-Lizenz gefunden; die Apps scheinen Closed Source zu sein.',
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
            App: '[BoltAI](/de/power-local-llm/boltai-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Freemium, Closed Source',
            'Wichtigster Unterschied': 'Native macOS-KI-App mit Ollama-Unterstützung',
          },
          {
            App: '[Msty](/de/power-local-llm/msty-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium, Closed Source',
            'Wichtigster Unterschied': 'Desktop-Client für mehrere Anbieter mit lokalen und Cloud-Modellen',
          },
          {
            App: '[Enchanted](/de/power-local-llm/enchanted-review)',
            Plattformen: 'Mac, iPhone',
            'Preis / Lizenz': 'Kostenlos, Apache 2.0',
            'Wichtigster Unterschied': 'Schlanker nativer Ollama-Client für Apple-Geräte',
          },
        ],
        note: 'Wettbewerberdaten ändern sich oft; prüfen Sie Preis und Plattformen im jeweiligen Eintrag. Keine der Apps wurde mit RadostLLM verglichen getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist RadostLLM kostenlos?',
            a: 'RadostLLM Lite ist laut Eintrag kostenlos und ohne In-App-Käufe. RadostLLM Pro ist eine eigene, kostenpflichtige App für 22,99 € einmalig im deutschen App Store, laut Hersteller ohne Abonnement.',
          },
          {
            q: 'Funktioniert RadostLLM ohne Internet?',
            a: 'Laut Website laufen Ollama und das Modell nach dem Download auf Ihrem Rechner, und Chats brauchen keine Verbindung. PromptQuorum hat keine der Apps offline getestet.',
          },
          {
            q: 'Kann ich Chats von Lite zu Pro mitnehmen?',
            a: 'Ja, laut Hersteller: In Lite unter Einstellungen sichern, dann die Datei in Pro wiederherstellen. Die Datenschutzerklärung merkt an, dass Backup-Dateien nicht verschlüsselt sind.',
          },
          {
            q: 'Brauche ich Ollama?',
            a: 'Ja. Beide Apps sind Chatfenster für einen Modellserver; Lite nutzt Ollama, Pro kann auch LM-Studio-, llama.cpp- und vLLM-Server nutzen.',
          },
          {
            q: 'Wer steckt hinter RadostLLM?',
            a: 'RADOST IT j.d.o.o., Ulica Nikole Tesle 17, 23000 Zadar, Kroatien, laut Datenschutzerklärung des Entwicklers. Die Website erklärt, dass RadostLLM nicht mit Ollama verbunden ist.',
          },
          {
            q: 'Welche Versionen sind aktuell?',
            a: 'Lite 1.2.0, aktualisiert am 13. November 2026, und Pro 1.1.0, aktualisiert am 3. Dezember 2026, laut Apples Abfragedaten. Geprüft am 26. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'RadostLLM ist ein kürzlich aktualisiertes App-Paar, das laut Hersteller ein Chatfenster, das Chats auf Ihrem Rechner behält, auf Ollama setzt, mit einem kostenlosen Lite und einem Pro für 22,99 €. Dagegen hält Lite nur einen Chat, beide brauchen einen separat installierten Modellserver, es sind weder Quellcode noch Benchmark veröffentlicht, und keine Aussage zu Datenschutz, Freigabe oder Tempo wurde hier getestet. Wer nur einen einfachen Chat braucht, probiert Lite; Pro lohnt erst, wenn die fehlenden Funktionen wirklich zählen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Eintrag RadostLLM Lite](https://apps.apple.com/de/app/radostllm-lite/id6739212429) — Version 1.2.0, Preis und Voraussetzungen, geprüft am 26. Dezember 2026.',
          '[Eintrag RadostLLM Pro](https://apps.apple.com/de/app/radostllm-pro/id6828805924) — Version 1.1.0, Preis und Voraussetzungen, geprüft am 26. Dezember 2026.',
          '[Apple-Abfragedaten zu Lite](https://itunes.apple.com/lookup?id=6739212429) und [zu Pro](https://itunes.apple.com/lookup?id=6828805924) — Veröffentlichungsdaten und Notizen.',
          '[Website von RadostLLM](https://radostllm.radostit.com) — Vergleichstabelle, FAQ und Pro-Seite.',
          '[Datenschutzerklärung von RadostLLM](https://radostllm.radostit.com/privacy) und [Datenschutzerklärung des Entwicklers](https://radostit.com/privacy) — Datenfluss und Verantwortlicher.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[BoltAI-Rezension](/de/power-local-llm/boltai-review) — ein natives macOS-KI-Programm mit Ollama-Unterstützung.',
          '[Msty-Rezension](/de/power-local-llm/msty-review) — ein Desktop-Client für mehrere Anbieter, lokale und Cloud-Modelle.',
          '[Enchanted-Rezension](/de/power-local-llm/enchanted-review) — ein schlanker nativer Ollama-Client für Mac und iPhone.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Easiest Desktop Apps',
    title: 'Reseña de RadostLLM: qué deja fuera Lite y cuánto cuesta Pro',
    seoTitle: 'Reseña de RadostLLM: Lite gratis, Pro de pago y cambios',
    intro: 'RadostLLM es una ventana de chat para Ollama en Mac y Windows que, según su desarrollador, se ofrece como dos apps separadas: una edición Lite gratuita y una edición Pro de pago. Esta reseña recoge las dos fichas de la App Store, la web del desarrollador y sus políticas de privacidad, leídas el 26 de diciembre de 2026; PromptQuorum no ha instalado ni ejecutado ninguna de las dos apps.',
    metaDescription: 'RadostLLM, chat para Ollama en Mac y Windows. Lite es gratis pero guarda un solo chat; Pro añade chats guardados, modo agente y MCP por 22,99 € una vez.',
    twitterDescription: 'RadostLLM, chat para Ollama en Mac y Windows. Lite es gratis pero guarda un solo chat; Pro añade chats guardados, modo agente y MCP por 22,99 € una vez.',
    audience: 'Personas que quieren saber qué deja fuera RadostLLM Lite, cuánto cuesta y qué añade Pro, qué modelos y servidores puede usar cada edición y qué afirmaciones las fuentes dejan sin confirmar.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña RadostLLM',
    targetKeywords: [
      'reseña radostllm',
      'radostllm lite',
      'radostllm pro',
      'radostllm ollama',
      'radostllm mac',
      'radostllm.radostit.com',
      'app de chat ollama mac',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**RadostLLM son dos apps de chat con IA local separadas para Ollama: Lite (versión 1.2.0, actualizada el 13 de noviembre de 2026) es gratuita y guarda una sola conversación, mientras que Pro (versión 1.1.0, actualizada el 3 de diciembre de 2026) cuesta 22,99 € una vez en la App Store de España y añade chats guardados, biblioteca de prompts, adjuntos, modo agente y MCP.** Ambas necesitan un servidor de modelos como Ollama en tu propio equipo, y todo lo descrito aquí son afirmaciones del propio desarrollador.',
    quickAnswerTop: {
      es: {
        question: '¿Qué diferencia hay entre RadostLLM Lite y Pro?',
        answer: 'Según la tabla comparativa del desarrollador, Lite es gratis y guarda un solo chat con ajustes básicos, mientras que Pro es una app aparte de 22,99 € una vez que guarda chats ilimitados y añade biblioteca de prompts, gestor de modelos, adjuntos, servidores LM Studio, llama.cpp y vLLM, modo agente, MCP y Quick Ask. Las copias de Lite se pueden restaurar en Pro.',
        bullets: [
          'Lite es gratis y sin compras dentro de la app; Pro no tiene suscripción, según el desarrollador.',
          'Ambas necesitan Ollama (o, en Pro, un servidor compatible con OpenAI) en marcha por separado.',
          'El modo agente de Pro funciona solo con Ollama, y los cambios de archivos y comandos esperan tu aprobación por defecto.',
          'El desarrollador es RADOST IT j.d.o.o., en Zadar (Croacia), según su política de privacidad.',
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
        label: 'Antes de instalar RadostLLM',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es RadostLLM?',
        anchor: 'what-is-radostllm',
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
            text: 'RadostLLM es una ventana de chat para modelos que se ejecutan en local en Mac y Windows, que se vende como app Lite gratuita y app Pro de 22,99 €.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas Ollama, descargas un modelo y chateas en RadostLLM; Lite guarda una conversación y Pro añade todo para el trabajo diario, según el desarrollador.',
          },
        ],
        items: [
          'Mantenimiento: Lite 1.2.0 se actualizó el 13 de noviembre de 2026 y Pro 1.1.0 el 3 de diciembre de 2026 según los datos de consulta de Apple, y las páginas de Microsoft Store indican el 4 de diciembre de 2026; no se aplica ninguna advertencia de proyecto abandonado.',
          'Precio: Lite es gratis; Pro cuesta 22,99 € una vez en la App Store de España, sin suscripción según el desarrollador; otras tiendas fijan sus propios precios.',
          'Requisitos: macOS 12 o posterior (App Store) o Windows 10 u 11 (web), al menos 8 GB de memoria según la web y Ollama en marcha por separado.',
          'Desarrollador: RADOST IT j.d.o.o., Ulica Nikole Tesle 17, Zadar, Croacia, nombrada responsable del tratamiento en su política de privacidad, de ahí la bandera de Croacia.',
          'Base: las dos fichas de la App Store, la web y las políticas del desarrollador leídas el 26 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido ninguna de las dos apps. Las afirmaciones sobre velocidad, calidad y privacidad de abajo son del desarrollador.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar RadostLLM',
        content: '**Lite es una app de una sola conversación, así que gran parte de lo que se espera de un cliente de chat cuesta 22,99 € en la app Pro aparte, y ninguna de las dos ejecuta modelos por sí sola.**',
        items: [
          'Lo que la ficha de la tienda no destaca: según la [tabla comparativa](https://radostllm.radostit.com/es-ES/#compare) del desarrollador, Lite guarda un solo chat; los chats guardados, la biblioteca de prompts, los adjuntos, el gestor de modelos y los servidores LM Studio, llama.cpp o vLLM son funciones de Pro.',
          'Límite conocido: ambas apps necesitan un servidor de modelos en marcha por separado, y la web da 8 GB de memoria como mínimo y 16 GB como mejor; los chats pasan de Lite a Pro mediante un archivo de copia que, según la [política de privacidad](https://radostllm.radostit.com/es-ES/privacy), no está cifrado.',
          'Precaución: el modo agente de Pro puede leer, buscar y editar archivos de una carpeta que eliges y ejecutar comandos; según el desarrollador apruebas cada cambio de archivo y cada comando salvo que dejes que un chat aplique cambios por sí solo; si apuntas la app a otro servidor, tus mensajes van allí.',
          'Alternativas: [BoltAI](/es/power-local-llm/boltai-review) en Mac, [Msty](/es/power-local-llm/msty-review) en Mac, Windows y Linux o [Enchanted](/es/power-local-llm/enchanted-review) para Mac e iPhone.',
          'Qué aporta esta página: las dos ediciones, sus precios y límites en una sola reseña.',
        ],
        note: 'Leído el 26 de diciembre de 2026; PromptQuorum no ha instalado ni probado ninguna de las dos apps.',
      },
      overview: {
        id: 'what-is-radostllm',
        title: '¿Qué es RadostLLM?',
        content: [
          '**RadostLLM es, según su desarrollador, una app de chat de escritorio que habla con los modelos que ejecutas con Ollama y guarda los chats en tu equipo.** Se vende como dos apps separadas del mismo desarrollador: RadostLLM Lite (versión 1.2.0, gratuita) y RadostLLM Pro (versión 1.1.0, 22,99 € una vez en la App Store de España). Lite 1.2.0 salió el 13 de noviembre de 2026 como reconstrucción de la app de 2025, con diseño nuevo y chats cifrados en disco con el llavero de macOS, según sus notas de versión.',
          'Ambas se publican en la Mac App Store y en Microsoft Store, con la página del producto en [radostllm.radostit.com](https://radostllm.radostit.com/es-ES) bajo la web del desarrollador [radostit.com](https://radostit.com). La web afirma que RadostLLM no está hecha por Ollama ni afiliada a Ollama.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Cada edición es una ficha aparte; las versiones para Mac vienen de la Mac App Store y las de Windows de Microsoft Store.**',
        ],
        columns: [
          'Edición',
          'Cómo conseguirla',
        ],
        rows: [
          {
            'Edición': 'Lite, Mac',
            'Cómo conseguirla': '[Ficha de la Mac App Store](https://apps.apple.com/es/app/radostllm-lite/id6739212429) (versión 1.2.0, gratis, macOS 12 o posterior)',
          },
          {
            'Edición': 'Pro, Mac',
            'Cómo conseguirla': '[Ficha de la Mac App Store](https://apps.apple.com/es/app/radostllm-pro/id6828805924) (versión 1.1.0, 22,99 €, macOS 12 o posterior)',
          },
          {
            'Edición': 'Lite, Windows',
            'Cómo conseguirla': '[Microsoft Store](https://apps.microsoft.com/detail/9NTMPK4RJGC7), Windows 10 u 11 según la web',
          },
          {
            'Edición': 'Pro, Windows',
            'Cómo conseguirla': '[Microsoft Store](https://apps.microsoft.com/detail/9NFMP1HB8WNG), Windows 10 u 11 según la web',
          },
          {
            'Edición': 'Sitio web',
            'Cómo conseguirla': '[radostllm.radostit.com](https://radostllm.radostit.com/es-ES) y [página de Pro](https://radostllm.radostit.com/es-ES/pro)',
          },
          {
            'Edición': 'Política de privacidad',
            'Cómo conseguirla': '[Política de privacidad de RadostLLM](https://radostllm.radostit.com/es-ES/privacy), actualizada por última vez el 30 de octubre de 2026',
          },
        ],
        note: 'Versiones revisadas: Lite 1.2.0 (actualizada el 13 de noviembre de 2026) y Pro 1.1.0 (actualizada el 3 de diciembre de 2026) según los datos de consulta de Apple, la última actualización del desarrollador en el momento de la comprobación; las páginas de Microsoft Store indican el 4 de diciembre de 2026 para ambas y no se anotó ningún número de versión de Windows. Los datos de Apple dan como primera publicación el 4 de enero de 2025 para Lite y el 30 de noviembre de 2026 para Pro. Las tiendas fijan precios locales, así que el tuyo puede variar. PromptQuorum no instaló ninguna de las apps.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Las fuentes citan sistemas operativos, 8 GB de memoria y un servidor de modelos aparte, pero ninguna cifra de chip ni de almacenamiento.**',
        ],
        columns: [
          'Elemento',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Mac',
            'Qué dicen las fuentes': 'macOS 12 o posterior según las dos fichas de la App Store',
          },
          {
            Elemento: 'Windows',
            'Qué dicen las fuentes': 'Windows 10 u 11 según la web',
          },
          {
            Elemento: 'Memoria',
            'Qué dicen las fuentes': 'Al menos 8 GB, mejor 16 GB, según las preguntas frecuentes de la web',
          },
          {
            Elemento: 'Servidor de modelos',
            'Qué dicen las fuentes': 'Ollama (gratis, de ollama.com); Pro también LM Studio, llama.cpp y vLLM',
          },
          {
            Elemento: 'Modelos',
            'Qué dicen las fuentes': 'Cualquier modelo que Ollama pueda ejecutar; los adjuntos de imagen en Pro necesitan un modelo de visión',
          },
          {
            Elemento: 'Precio',
            'Qué dicen las fuentes': 'Lite gratis; Pro 22,99 € una vez, sin suscripción, según el desarrollador',
          },
        ],
        note: 'No se publica mínimo de almacenamiento ni de chip, y la velocidad depende del modelo y de tu equipo.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede de las fichas de la tienda o de la web del desarrollador; nada se ha probado y la mayor parte es de Pro.**',
        ],
        items: [
          '**Lite.** Chat con respuesta en directo con cualquier modelo de Ollama y botón de parada, respuestas en Markdown con resaltado de código, selector de modelo y estado del servidor, ajustes de temperatura, top K y top P, una guía de inicio y copia de los chats.',
          '**Chats de Pro.** Chats guardados ilimitados con búsqueda, carpetas y etiquetas, un modelo y un prompt de sistema por chat, una biblioteca de prompts con variables, todas las opciones de Ollama como preajustes por modelo y exportación a Markdown, PDF o JSON.',
          '**Modelos de Pro.** Ollama en este equipo o en tu red, además de servidores LM Studio, llama.cpp y vLLM; un gestor de modelos para descargar, borrar, copiar y descargar de memoria; comparación de dos modelos en paralelo.',
          '**Documentos de Pro.** Adjuntos de texto, código y PDF, imágenes para modelos de visión y una carpeta de conocimiento que un modelo de embeddings de Ollama indexa en tu equipo, con fuentes bajo las respuestas.',
          '**Modo agente y MCP de Pro.** Con Ollama, un modelo puede leer, buscar y editar archivos de una carpeta elegida, comprobar el estado de git y ejecutar comandos; los servidores MCP se pueden lanzar con un comando o alcanzar por HTTP, y cada llamada a una herramienta espera tu clic.',
          '**Extras de Pro.** Quick Ask con un atajo global y bloqueo con Touch ID en macOS.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la política de privacidad, ambas apps no recopilan datos, no tienen cuenta, analítica, redes publicitarias ni informes de fallos, y envían los mensajes solo al servidor de modelos indicado en Ajustes, por defecto Ollama en localhost:11434 en tu propio equipo.** Si introduces otro servidor, como Ollama en otro equipo de tu red o, en Pro, un servidor LM Studio, llama.cpp o vLLM, tus mensajes y adjuntos van a ese servidor.',
          'Según la política de privacidad, los chats y ajustes se guardan en la carpeta de la app y se cifran con el llavero de macOS o la protección de datos de Windows, mientras que las copias y exportaciones son archivos que guardas tú y no están cifrados. La web usa las estadísticas propias del desarrollador sin cookies, y Google Analytics solo si aceptas las cookies. La [política de privacidad general](https://radostit.com/privacy) del desarrollador nombra a RADOST IT j.d.o.o., Ulica Nikole Tesle 17, 23000 Zadar, Croacia, como responsable del tratamiento.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del desarrollador, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red ni el código fuente.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Mac y Windows que ya usan Ollama** y quieren una ventana de chat sencilla; Lite basta si te sirve una conversación cada vez.',
          '**Personas que quieren chats guardados, prompts y adjuntos** y prefieren un precio único a una suscripción; Pro es la edición para eso.',
          '**Desarrolladores que quieren un modelo local sobre una carpeta o un repositorio git** con aprobación de cada cambio, usando el modo agente de Pro con Ollama.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad.** El desarrollador no publica ningún benchmark y PromptQuorum no ejecutó tareas.',
          '**Afirmaciones de privacidad y aprobación.** Que nada sale del equipo, que los chats están cifrados y que cada cambio y llamada a una herramienta espera aprobación no se comprobó contra el código ni el tráfico.',
          '**Ediciones de Windows.** Solo se leyeron las páginas de Microsoft Store y la web; las apps de Windows no se examinaron más.',
          '**Código fuente y licencia.** No se encontró ningún repositorio ni licencia de código abierto; las apps parecen de código cerrado.',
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
            App: '[BoltAI](/es/power-local-llm/boltai-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'Freemium, código cerrado',
            'Diferencia clave': 'Cliente de IA nativo de macOS con compatibilidad con Ollama',
          },
          {
            App: '[Msty](/es/power-local-llm/msty-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium, código cerrado',
            'Diferencia clave': 'Cliente de escritorio multiproveedor con modelos locales y en la nube',
          },
          {
            App: '[Enchanted](/es/power-local-llm/enchanted-review)',
            Plataformas: 'Mac, iPhone',
            'Precio / licencia': 'Gratis, Apache 2.0',
            'Diferencia clave': 'Cliente nativo y mínimo de Ollama para dispositivos Apple',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio y las plataformas actuales en la ficha de cada app. Ninguna se probó frente a RadostLLM.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis RadostLLM?',
            a: 'RadostLLM Lite es gratis y sin compras dentro de la app según su ficha. RadostLLM Pro es una app de pago aparte, de 22,99 € una vez en la App Store de España, sin suscripción según el desarrollador.',
          },
          {
            q: '¿Funciona RadostLLM sin internet?',
            a: 'Según la web, una vez descargado un modelo, Ollama y el modelo se ejecutan en tu equipo y los chats no necesitan conexión. PromptQuorum no ha probado ninguna de las apps sin conexión.',
          },
          {
            q: '¿Puedo pasar mis chats de Lite a Pro?',
            a: 'Sí, según el desarrollador: haz una copia en Lite desde Ajustes y restaura el archivo en Pro. La política de privacidad señala que los archivos de copia no están cifrados.',
          },
          {
            q: '¿Necesito Ollama?',
            a: 'Sí. Ambas apps son ventanas de chat para un servidor de modelos; Lite usa Ollama y Pro también puede usar servidores LM Studio, llama.cpp y vLLM.',
          },
          {
            q: '¿Quién hace RadostLLM?',
            a: 'RADOST IT j.d.o.o., Ulica Nikole Tesle 17, 23000 Zadar, Croacia, según la política de privacidad del desarrollador. La web dice que RadostLLM no está afiliada a Ollama.',
          },
          {
            q: '¿Cuáles son las últimas versiones?',
            a: 'Lite 1.2.0, actualizada el 13 de noviembre de 2026, y Pro 1.1.0, actualizada el 3 de diciembre de 2026, según los datos de consulta de Apple. Comprobado el 26 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'RadostLLM es un par de apps actualizado hace poco que, según el desarrollador, pone sobre Ollama una ventana de chat que guarda los chats en tu equipo, con un Lite gratuito y un Pro de 22,99 €. En contra, Lite guarda un solo chat, ambas necesitan un servidor de modelos instalado aparte, no se publican código fuente ni benchmark y ninguna afirmación de privacidad, aprobación o velocidad se probó aquí. Si solo necesitas un chat básico, prueba Lite; compra Pro solo cuando te importen las funciones que faltan.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Ficha de RadostLLM Lite](https://apps.apple.com/es/app/radostllm-lite/id6739212429) — versión 1.2.0, precio y requisitos, comprobados el 26 de diciembre de 2026.',
          '[Ficha de RadostLLM Pro](https://apps.apple.com/es/app/radostllm-pro/id6828805924) — versión 1.1.0, precio y requisitos, comprobados el 26 de diciembre de 2026.',
          '[Datos de consulta de Apple sobre Lite](https://itunes.apple.com/lookup?id=6739212429) y [sobre Pro](https://itunes.apple.com/lookup?id=6828805924) — fechas de publicación y notas.',
          '[Web de RadostLLM](https://radostllm.radostit.com/es-ES) — tabla comparativa, preguntas frecuentes y página de Pro.',
          '[Política de privacidad de RadostLLM](https://radostllm.radostit.com/es-ES/privacy) y [política de privacidad del desarrollador](https://radostit.com/privacy) — flujo de datos y responsable.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de BoltAI](/es/power-local-llm/boltai-review) — un cliente de IA nativo de macOS con compatibilidad con Ollama.',
          '[Reseña de Msty](/es/power-local-llm/msty-review) — un cliente de escritorio multiproveedor para modelos locales y en la nube.',
          '[Reseña de Enchanted](/es/power-local-llm/enchanted-review) — un cliente nativo y mínimo de Ollama para Mac e iPhone.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Easiest Desktop Apps',
    title: 'Avis sur RadostLLM : ce que Lite laisse de côté et le prix de Pro',
    seoTitle: 'Avis RadostLLM : Lite gratuit, Pro payant, les écarts',
    intro: 'RadostLLM est une fenêtre de chat pour Ollama sur Mac et Windows qui, selon son éditeur, existe en deux applis séparées : une édition Lite gratuite et une édition Pro payante. Cet avis reprend les deux fiches App Store, le site de l’éditeur et ses politiques de confidentialité, lus le 26 décembre 2026 ; PromptQuorum n’a installé ni exécuté aucune des deux applis.',
    metaDescription: 'RadostLLM, chat pour Ollama sur Mac et Windows. Lite est gratuite, un seul chat ; Pro ajoute chats enregistrés, mode agent et MCP pour 19,99 $ une fois.',
    twitterDescription: 'RadostLLM, chat pour Ollama sur Mac et Windows. Lite est gratuite, un seul chat ; Pro ajoute chats enregistrés, mode agent et MCP pour 19,99 $ une fois.',
    audience: 'Personnes qui veulent savoir ce que RadostLLM Lite laisse de côté, ce que Pro coûte et ajoute, quels modèles et serveurs chaque édition peut utiliser et quelles affirmations les sources laissent non confirmées.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis RadostLLM',
    targetKeywords: [
      'avis radostllm',
      'radostllm lite',
      'radostllm pro',
      'radostllm ollama',
      'radostllm mac',
      'radostllm.radostit.com',
      'appli de chat ollama mac',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**RadostLLM, ce sont deux applis de chat à IA locale séparées pour Ollama : Lite (version 1.2.0, mise à jour le 13 novembre 2026) est gratuite et garde une seule conversation, tandis que Pro (version 1.1.0, mise à jour le 3 décembre 2026) coûte 19,99 $ une fois sur l’App Store américain et ajoute chats enregistrés, bibliothèque de prompts, pièces jointes, mode agent et MCP.** Les deux exigent un serveur de modèles comme Ollama sur votre propre ordinateur, et tout ce qui est décrit ici relève des déclarations de l’éditeur lui-même.',
    quickAnswerTop: {
      fr: {
        question: 'Quelle différence entre RadostLLM Lite et Pro ?',
        answer: 'Selon le tableau comparatif de l’éditeur, Lite est gratuite et garde un seul chat avec des réglages de base, alors que Pro est une appli distincte à 19,99 $ une fois qui enregistre un nombre illimité de chats et ajoute bibliothèque de prompts, gestionnaire de modèles, pièces jointes, serveurs LM Studio, llama.cpp et vLLM, mode agent, MCP et Quick Ask. Les sauvegardes de Lite se restaurent dans Pro.',
        bullets: [
          'Lite est gratuite sans achat intégré ; Pro n’a pas d’abonnement, selon l’éditeur.',
          'Les deux exigent Ollama (ou, pour Pro, un serveur compatible OpenAI) lancé séparément.',
          'Le mode agent de Pro ne marche qu’avec Ollama, et les modifications de fichiers et commandes attendent votre accord par défaut.',
          'L’éditeur est RADOST IT j.d.o.o. à Zadar (Croatie), selon sa politique de confidentialité.',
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
        label: 'Avant d’installer RadostLLM',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que RadostLLM ?',
        anchor: 'what-is-radostllm',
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
            text: 'RadostLLM est une fenêtre de chat pour des modèles exécutés en local sur Mac et Windows, vendue comme appli Lite gratuite et appli Pro à 19,99 $.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez Ollama, téléchargez un modèle et chattez dans RadostLLM ; Lite garde une conversation, et Pro ajoute tout pour le travail quotidien, selon l’éditeur.',
          },
        ],
        items: [
          'Maintenance : Lite 1.2.0 a été mise à jour le 13 novembre 2026 et Pro 1.1.0 le 3 décembre 2026 d’après les données de consultation d’Apple, et les pages du Microsoft Store indiquent le 4 décembre 2026 ; aucun avertissement de projet abandonné ne s’applique.',
          'Prix : Lite est gratuite ; Pro coûte 19,99 $ une fois sur l’App Store américain, sans abonnement selon l’éditeur ; d’autres stores fixent leurs prix. Prix en dollars US ; les prix en France peuvent varier.',
          'Prérequis : macOS 12 ou plus récent (App Store) ou Windows 10 ou 11 (site), au moins 8 Go de mémoire selon le site, et Ollama lancé séparément.',
          'Éditeur : RADOST IT j.d.o.o., Ulica Nikole Tesle 17, Zadar, Croatie, nommée responsable du traitement dans sa politique de confidentialité, d’où le drapeau de la Croatie.',
          'Base : les deux fiches App Store, le site et les politiques de l’éditeur lus le 26 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré aucune des deux applis. Les affirmations sur la vitesse, la qualité et la confidentialité ci-dessous viennent de l’éditeur.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer RadostLLM',
        content: '**Lite est une appli à une seule conversation : l’essentiel de ce qu’on attend d’un client de chat coûte donc 19,99 $ dans l’appli Pro distincte, et aucune des deux n’exécute de modèles seule.**',
        items: [
          'Ce que la fiche du store ne met pas en avant : selon le [tableau comparatif](https://radostllm.radostit.com/fr/#compare) de l’éditeur, Lite garde un seul chat ; chats enregistrés, bibliothèque de prompts, pièces jointes, gestionnaire de modèles et serveurs LM Studio, llama.cpp ou vLLM sont des fonctions de Pro.',
          'Limite connue : les deux applis exigent un serveur de modèles lancé séparément, et le site donne 8 Go de mémoire comme minimum et 16 Go comme mieux ; les chats passent de Lite à Pro par un fichier de sauvegarde qui, selon la [politique de confidentialité](https://radostllm.radostit.com/fr/privacy), n’est pas chiffré.',
          'Prudence : le mode agent de Pro peut lire, chercher et modifier des fichiers d’un dossier choisi et exécuter des commandes ; selon l’éditeur, vous validez chaque modification de fichier et chaque commande, sauf si vous laissez un chat appliquer les changements seul ; si vous pointez l’appli vers un autre serveur, vos messages y partent.',
          'Alternatives : [BoltAI](/fr/power-local-llm/boltai-review) sur Mac, [Msty](/fr/power-local-llm/msty-review) sur Mac, Windows et Linux ou [Enchanted](/fr/power-local-llm/enchanted-review) pour Mac et iPhone.',
          'Ce que cette page apporte : les deux éditions, leurs prix et limites dans un seul avis.',
        ],
        note: 'Lu le 26 décembre 2026 ; PromptQuorum n’a installé ni testé aucune des deux applis.',
      },
      overview: {
        id: 'what-is-radostllm',
        title: 'Qu’est-ce que RadostLLM ?',
        content: [
          '**RadostLLM est, selon son éditeur, une appli de chat de bureau qui dialogue avec les modèles que vous exécutez avec Ollama et garde les chats sur votre ordinateur.** Elle est vendue en deux applis séparées du même développeur : RadostLLM Lite (version 1.2.0, gratuite) et RadostLLM Pro (version 1.1.0, 19,99 $ une fois). Lite 1.2.0 est sortie le 13 novembre 2026 comme refonte de l’appli de 2025, avec un nouveau design et des chats chiffrés sur le disque avec le trousseau macOS, selon ses notes de version.',
          'Les deux sont publiées sur le Mac App Store et le Microsoft Store, avec la page produit [radostllm.radostit.com](https://radostllm.radostit.com/fr) hébergée sous le site du développeur [radostit.com](https://radostit.com). Le site précise que RadostLLM n’est ni fabriquée par Ollama ni affiliée à Ollama.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Chaque édition est une fiche distincte ; les versions Mac viennent du Mac App Store et les versions Windows du Microsoft Store.**',
        ],
        columns: [
          'Édition',
          'Comment l’obtenir',
        ],
        rows: [
          {
            'Édition': 'Lite, Mac',
            'Comment l’obtenir': '[Fiche du Mac App Store](https://apps.apple.com/us/app/radostllm-lite/id6739212429) (version 1.2.0, gratuite, macOS 12 ou plus récent)',
          },
          {
            'Édition': 'Pro, Mac',
            'Comment l’obtenir': '[Fiche du Mac App Store](https://apps.apple.com/us/app/radostllm-pro/id6828805924) (version 1.1.0, 19,99 $, macOS 12 ou plus récent)',
          },
          {
            'Édition': 'Lite, Windows',
            'Comment l’obtenir': '[Microsoft Store](https://apps.microsoft.com/detail/9NTMPK4RJGC7), Windows 10 ou 11 selon le site',
          },
          {
            'Édition': 'Pro, Windows',
            'Comment l’obtenir': '[Microsoft Store](https://apps.microsoft.com/detail/9NFMP1HB8WNG), Windows 10 ou 11 selon le site',
          },
          {
            'Édition': 'Site web',
            'Comment l’obtenir': '[radostllm.radostit.com](https://radostllm.radostit.com/fr) et [page Pro](https://radostllm.radostit.com/fr/pro)',
          },
          {
            'Édition': 'Politique de confidentialité',
            'Comment l’obtenir': '[Politique de confidentialité de RadostLLM](https://radostllm.radostit.com/fr/privacy), dernière mise à jour le 30 octobre 2026',
          },
        ],
        note: 'Versions examinées : Lite 1.2.0 (mise à jour le 13 novembre 2026) et Pro 1.1.0 (mise à jour le 3 décembre 2026) d’après les données de consultation d’Apple, soit la dernière mise à jour de l’éditeur au moment de la vérification ; les pages du Microsoft Store indiquent le 4 décembre 2026 pour les deux et aucun numéro de version Windows n’a été relevé. Les données d’Apple donnent comme première sortie le 4 janvier 2025 pour Lite et le 30 novembre 2026 pour Pro. Les stores fixent des prix locaux, le vôtre peut donc varier. PromptQuorum n’a installé aucune des deux applis. Prix en dollars US ; les prix en France peuvent varier.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Les sources citent des systèmes, 8 Go de mémoire et un serveur de modèles séparé, mais aucun chiffre de puce ou de stockage.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Mac',
            'Ce que disent les sources': 'macOS 12 ou plus récent d’après les deux fiches App Store',
          },
          {
            'Élément': 'Windows',
            'Ce que disent les sources': 'Windows 10 ou 11 d’après le site',
          },
          {
            'Élément': 'Mémoire',
            'Ce que disent les sources': 'Au moins 8 Go, 16 Go mieux, d’après la FAQ du site',
          },
          {
            'Élément': 'Serveur de modèles',
            'Ce que disent les sources': 'Ollama (gratuit, sur ollama.com) ; Pro aussi LM Studio, llama.cpp et vLLM',
          },
          {
            'Élément': 'Modèles',
            'Ce que disent les sources': 'Tout modèle qu’Ollama peut exécuter ; les images jointes dans Pro demandent un modèle de vision',
          },
          {
            'Élément': 'Prix',
            'Ce que disent les sources': 'Lite gratuite ; Pro 19,99 $ une fois, sans abonnement, selon l’éditeur',
          },
        ],
        note: 'Aucun minimum de stockage ou de puce n’est publié, et la vitesse dépend du modèle et de votre ordinateur.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit provient des fiches des stores ou du site de l’éditeur ; rien n’a été testé, et l’essentiel relève de Pro.**',
        ],
        items: [
          '**Lite.** Chat en continu avec tout modèle Ollama et bouton d’arrêt, réponses en Markdown avec coloration du code, choix du modèle et état du serveur, réglages de température, top K et top P, un guide de démarrage et la sauvegarde des chats.',
          '**Chats de Pro.** Chats enregistrés illimités avec recherche, dossiers et étiquettes, un modèle et un prompt système par chat, une bibliothèque de prompts avec variables, toutes les options d’Ollama en préréglages par modèle et export en Markdown, PDF ou JSON.',
          '**Modèles de Pro.** Ollama sur cet ordinateur ou sur votre réseau, plus des serveurs LM Studio, llama.cpp et vLLM ; un gestionnaire de modèles pour télécharger, supprimer, copier et décharger ; comparaison de deux modèles côte à côte.',
          '**Documents de Pro.** Pièces jointes texte, code et PDF, images pour modèles de vision et un dossier de connaissances indexé sur votre ordinateur par un modèle d’embeddings Ollama, avec les sources sous les réponses.',
          '**Mode agent et MCP de Pro.** Avec Ollama, un modèle peut lire, chercher et modifier des fichiers d’un dossier choisi, vérifier l’état de git et exécuter des commandes ; les serveurs MCP se lancent par une commande ou s’atteignent en HTTP, et chaque appel d’outil attend votre clic.',
          '**Extras de Pro.** Quick Ask avec un raccourci global et verrouillage Touch ID sur macOS.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la politique de confidentialité, les deux applis ne collectent aucune donnée, n’ont ni compte, ni analyse, ni réseau publicitaire, ni rapport de plantage, et n’envoient les messages qu’au serveur de modèles défini dans les réglages, par défaut Ollama sur localhost:11434 sur votre propre ordinateur.** Si vous saisissez un autre serveur, comme Ollama ailleurs sur votre réseau ou, dans Pro, un serveur LM Studio, llama.cpp ou vLLM, vos messages et pièces jointes y partent.',
          'Selon la politique de confidentialité, les chats et réglages sont stockés dans le dossier de l’appli et chiffrés avec le trousseau macOS ou la protection des données de Windows, tandis que les sauvegardes et exports sont des fichiers que vous enregistrez vous-même et ne sont pas chiffrés. Le site utilise les statistiques propres de l’éditeur sans cookies, et Google Analytics seulement si vous acceptez les cookies. La [politique de confidentialité générale](https://radostit.com/privacy) du développeur nomme RADOST IT j.d.o.o., Ulica Nikole Tesle 17, 23000 Zadar, Croatie, comme responsable du traitement.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a inspecté ni le trafic réseau ni le code source.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les utilisateurs de Mac et Windows qui font déjà tourner Ollama** et veulent une fenêtre de chat simple ; Lite suffit si une conversation à la fois vous convient.',
          '**Les personnes qui veulent des chats enregistrés, des prompts et des pièces jointes** et préfèrent un prix unique à un abonnement ; Pro est l’édition pour cela.',
          '**Les développeurs qui veulent un modèle local sur un dossier ou un dépôt git** avec validation de chaque changement, via le mode agent de Pro avec Ollama.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse.** L’éditeur ne publie aucun benchmark et PromptQuorum n’a exécuté aucune tâche.',
          '**Affirmations de confidentialité et de validation.** Que rien ne quitte l’ordinateur, que les chats sont chiffrés et que chaque changement et appel d’outil attend une validation n’a pas été vérifié face au code ou au trafic.',
          '**Éditions Windows.** Seules les pages du Microsoft Store et le site ont été lus ; les applis Windows n’ont pas été examinées davantage.',
          '**Code source et licence.** Aucun dépôt ni licence open source n’a été trouvé ; les applis semblent à code fermé.',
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
          'Différence clé',
        ],
        rows: [
          {
            Appli: '[BoltAI](/fr/power-local-llm/boltai-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Freemium, code fermé',
            'Différence clé': 'Client d’IA natif macOS avec prise en charge d’Ollama',
          },
          {
            Appli: '[Msty](/fr/power-local-llm/msty-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium, code fermé',
            'Différence clé': 'Client de bureau multifournisseur avec modèles locaux et cloud',
          },
          {
            Appli: '[Enchanted](/fr/power-local-llm/enchanted-review)',
            Plateformes: 'Mac, iPhone',
            'Prix / licence': 'Gratuit, Apache 2.0',
            'Différence clé': 'Client Ollama natif et minimal pour les appareils Apple',
          },
        ],
        note: 'Les données des concurrents changent souvent ; vérifiez le prix et les plateformes actuels sur la fiche de chaque appli. Aucune n’a été testée face à RadostLLM.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'RadostLLM est-elle gratuite ?',
            a: 'RadostLLM Lite est gratuite et sans achat intégré selon sa fiche. RadostLLM Pro est une appli payante distincte à 19,99 $ une fois sur l’App Store américain, sans abonnement selon l’éditeur.',
          },
          {
            q: 'RadostLLM fonctionne-t-elle sans internet ?',
            a: 'Selon le site, une fois un modèle téléchargé, Ollama et le modèle tournent sur votre ordinateur et les chats n’ont pas besoin de connexion. PromptQuorum n’a testé aucune des applis hors ligne.',
          },
          {
            q: 'Puis-je déplacer mes chats de Lite vers Pro ?',
            a: 'Oui, selon l’éditeur : sauvegardez dans Lite via les réglages, puis restaurez le fichier dans Pro. La politique de confidentialité note que les fichiers de sauvegarde ne sont pas chiffrés.',
          },
          {
            q: 'Ai-je besoin d’Ollama ?',
            a: 'Oui. Les deux applis sont des fenêtres de chat pour un serveur de modèles ; Lite utilise Ollama, et Pro peut aussi utiliser des serveurs LM Studio, llama.cpp et vLLM.',
          },
          {
            q: 'Qui fabrique RadostLLM ?',
            a: 'RADOST IT j.d.o.o., Ulica Nikole Tesle 17, 23000 Zadar, Croatie, selon la politique de confidentialité du développeur. Le site indique que RadostLLM n’est pas affiliée à Ollama.',
          },
          {
            q: 'Quelles sont les dernières versions ?',
            a: 'Lite 1.2.0, mise à jour le 13 novembre 2026, et Pro 1.1.0, mise à jour le 3 décembre 2026, d’après les données de consultation d’Apple. Vérifié le 26 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'RadostLLM est un duo d’applis récemment mis à jour qui, selon l’éditeur, pose sur Ollama une fenêtre de chat gardant les chats sur votre ordinateur, avec une Lite gratuite et une Pro à 19,99 $. En revanche, Lite ne garde qu’un chat, les deux exigent un serveur de modèles installé séparément, ni code source ni benchmark ne sont publiés, et aucune affirmation de confidentialité, de validation ou de vitesse n’a été testée ici. Si vous n’avez besoin que d’un chat de base, essayez Lite ; n’achetez Pro que si les fonctions manquantes comptent vraiment.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Fiche de RadostLLM Lite](https://apps.apple.com/us/app/radostllm-lite/id6739212429) — version 1.2.0, prix et prérequis, vérifiés le 26 décembre 2026.',
          '[Fiche de RadostLLM Pro](https://apps.apple.com/us/app/radostllm-pro/id6828805924) — version 1.1.0, prix et prérequis, vérifiés le 26 décembre 2026.',
          '[Données de consultation d’Apple sur Lite](https://itunes.apple.com/lookup?id=6739212429) et [sur Pro](https://itunes.apple.com/lookup?id=6828805924) — dates de sortie et notes.',
          '[Site de RadostLLM](https://radostllm.radostit.com/fr) — tableau comparatif, FAQ et page Pro.',
          '[Politique de confidentialité de RadostLLM](https://radostllm.radostit.com/fr/privacy) et [politique de confidentialité du développeur](https://radostit.com/privacy) — flux de données et responsable.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur BoltAI](/fr/power-local-llm/boltai-review) — un client d’IA natif macOS avec prise en charge d’Ollama.',
          '[Avis sur Msty](/fr/power-local-llm/msty-review) — un client de bureau multifournisseur pour modèles locaux et cloud.',
          '[Avis sur Enchanted](/fr/power-local-llm/enchanted-review) — un client Ollama natif et minimal pour Mac et iPhone.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Easiest Desktop Apps',
    title: 'RadostLLMレビュー:Liteにない機能とProの価格',
    seoTitle: 'RadostLLMレビュー:Lite無料・Pro有料の違い',
    intro: 'RadostLLMは、メーカーによると、MacとWindowsでOllamaを使うためのチャット画面で、無料のLiteと有料のProという別々の2本のアプリとして提供されます。本レビューは2026年12月26日に確認した2つのApp Store掲載、メーカーの公式サイト、プライバシーポリシーに基づくもので、PromptQuorumはどちらのアプリもインストールも実行もしていません。',
    metaDescription: 'RadostLLMはOllama用のMac・Windowsチャットアプリ。Liteは無料だが会話は1つだけ。Proは保存チャットやエージェント、MCPを買い切り¥3,000で追加します。',
    twitterDescription: 'RadostLLMはOllama用のMac・Windowsチャットアプリ。Liteは無料だが会話は1つだけ。Proは保存チャットやエージェント、MCPを買い切り¥3,000で追加します。',
    audience: 'RadostLLM Liteにない機能、Proの価格と追加点、各エディションが使えるモデルとサーバー、情報源で確認できない点を知りたい方。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'RadostLLM レビュー',
    targetKeywords: [
      'radostllm レビュー',
      'radostllm lite',
      'radostllm pro',
      'radostllm ollama',
      'radostllm mac',
      'radostllm.radostit.com',
      'ollama チャットアプリ mac',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**RadostLLMはOllama向けの2本の独立したローカルAIチャットアプリです。Lite(バージョン1.2.0、2026年11月13日更新)は無料で会話は1つだけ、Pro(バージョン1.1.0、2026年12月3日更新)は日本のApp Storeで買い切り¥3,000で、保存チャット、プロンプトライブラリ、添付、エージェントモード、MCPが加わります。** どちらも自分のコンピューターでOllamaなどのモデルサーバーを動かす必要があり、ここで説明する挙動はすべてメーカー自身の説明です。',
    quickAnswerTop: {
      ja: {
        question: 'RadostLLM LiteとProの違いは何ですか?',
        answer: 'メーカーの比較表によれば、Liteは無料で基本設定のチャットを1つだけ保持し、Proは買い切り¥3,000の別アプリで、無制限の保存チャットに加え、プロンプトライブラリ、モデル管理、添付、LM Studio・llama.cpp・vLLMサーバー、エージェントモード、MCP、Quick Askが使えます。LiteのバックアップはProで復元できます。',
        bullets: [
          'Liteは無料でアプリ内課金なし。Proはメーカーによればサブスクリプションなしです。',
          'どちらも別途起動したOllama(ProではOpenAI互換サーバーも可)が必要です。',
          'ProのエージェントモードはOllamaのみ対応で、ファイル変更とコマンドは既定で承認を待ちます。',
          'プライバシーポリシーによれば、メーカーはクロアチアのザダルにあるRADOST IT j.d.o.o.です。',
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
        label: 'RadostLLMを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'RadostLLMとは',
        anchor: 'what-is-radostllm',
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
            text: 'RadostLLMはMacとWindowsでローカル実行のモデルとチャットする画面で、無料のLiteアプリと買い切り¥3,000のProアプリで提供されます。',
          },
          {
            type: 'plain-terms',
            text: 'Ollamaをインストールしてモデルを取得し、RadostLLMでチャットします。メーカーによれば、Liteは会話が1つ、Proは日常業務向けの機能をすべて備えます。',
          },
        ],
        items: [
          '保守状況:Appleの照会データでは、Lite 1.2.0は2026年11月13日に、Pro 1.1.0は2026年12月3日に更新され、Microsoft Storeのページは2026年12月4日を示します。更新停止の警告は該当しません。',
          '価格:Liteは無料、Proは日本のApp Storeで買い切り¥3,000で、メーカーによればサブスクリプションはありません。他のストアは独自の価格を設定します。',
          '必要環境:macOS 12以降(App Store)またはWindows 10・11(公式サイト)、サイトによれば8 GB以上のメモリ、別途起動したOllama。',
          'メーカー:プライバシーポリシーがデータ管理者として挙げるRADOST IT j.d.o.o.(Ulica Nikole Tesle 17、ザダル、クロアチア)。これに基づきクロアチアの国旗を表示します。',
          '根拠:2026年12月26日に確認した2つのApp Store掲載、メーカーのサイトとポリシー。実機テストはしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはどちらのアプリもインストール・実行・計測していません。以下の速度、品質、プライバシーに関する記述はメーカー自身の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'RadostLLMを入れる前に',
        content: '**Liteは会話が1つだけのアプリなので、チャットクライアントに期待される機能の多くは別アプリのProで¥3,000かかり、どちらもモデルを単独では実行しません。**',
        items: [
          'ストアの掲載が前面に出さない点:メーカーの[比較表](https://radostllm.radostit.com/#compare)によれば、Liteは1つのチャットしか保持せず、保存チャット、プロンプトライブラリ、添付、モデル管理、LM Studio・llama.cpp・vLLMサーバーはPro限定です。',
          '既知の制約:どちらも別途起動するモデルサーバーが必要で、サイトは最小8 GB、推奨16 GBのメモリとしています。LiteからProへはバックアップファイルで移しますが、[プライバシーポリシー](https://radostllm.radostit.com/privacy)によればそのファイルは暗号化されません。',
          '注意点:Proのエージェントモードは、選んだフォルダー内のファイルを読み、検索し、編集し、コマンドを実行できます。メーカーによれば、チャットに変更の自動適用を許可しない限り、ファイル変更とコマンドは毎回承認します。別のサーバーを指定すると、メッセージはそのサーバーへ送られます。',
          '代替:Macの[BoltAI](/ja/power-local-llm/boltai-review)、Mac・Windows・Linuxの[Msty](/ja/power-local-llm/msty-review)、MacとiPhone向けの[Enchanted](/ja/power-local-llm/enchanted-review)。',
          'このページの付加価値:2つのエディションの価格と制約を1本のレビューにまとめています。',
        ],
        note: '2026年12月26日に確認。PromptQuorumはどちらのアプリもインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-radostllm',
        title: 'RadostLLMとは',
        content: [
          '**RadostLLMは、メーカーによると、Ollamaで動かすモデルと対話し、チャットを自分のコンピューターに保存するデスクトップ向けチャットアプリです。** 同じ開発元の別々の2本のアプリとして販売されており、RadostLLM Lite(バージョン1.2.0、無料)とRadostLLM Pro(バージョン1.1.0、日本のApp Storeで買い切り¥3,000)があります。リリースノートによれば、Lite 1.2.0は2025年のアプリを作り直したもので、2026年11月13日に公開され、新デザインとmacOSキーチェーンによるディスク上のチャット暗号化が加わりました。',
          'どちらもMac App StoreとMicrosoft Storeで公開され、製品サイト[radostllm.radostit.com](https://radostllm.radostit.com)は開発元の[radostit.com](https://radostit.com)の下にあります。サイトは、RadostLLMがOllamaの製品でも提携先でもないと明記しています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**エディションごとに掲載が別です。Mac版はMac App Store、Windows版はMicrosoft Storeから入手します。**',
        ],
        columns: [
          'エディション',
          '入手方法',
        ],
        rows: [
          {
            'エディション': 'Lite(Mac)',
            '入手方法': '[Mac App Storeの掲載](https://apps.apple.com/jp/app/radostllm-lite/id6739212429)(バージョン1.2.0、無料、macOS 12以降)',
          },
          {
            'エディション': 'Pro(Mac)',
            '入手方法': '[Mac App Storeの掲載](https://apps.apple.com/jp/app/radostllm-pro/id6828805924)(バージョン1.1.0、¥3,000、macOS 12以降)',
          },
          {
            'エディション': 'Lite(Windows)',
            '入手方法': '[Microsoft Store](https://apps.microsoft.com/detail/9NTMPK4RJGC7)、サイトによればWindows 10・11',
          },
          {
            'エディション': 'Pro(Windows)',
            '入手方法': '[Microsoft Store](https://apps.microsoft.com/detail/9NFMP1HB8WNG)、サイトによればWindows 10・11',
          },
          {
            'エディション': '公式サイト',
            '入手方法': '[radostllm.radostit.com](https://radostllm.radostit.com)と[Proのページ](https://radostllm.radostit.com/pro)',
          },
          {
            'エディション': 'プライバシーポリシー',
            '入手方法': '[RadostLLMのプライバシーポリシー](https://radostllm.radostit.com/privacy)(2026年10月30日更新)',
          },
        ],
        note: '確認したバージョン:Lite 1.2.0(2026年11月13日更新)とPro 1.1.0(2026年12月3日更新)。Appleの照会データに基づき、確認時点での最新の更新です。Microsoft Storeのページはどちらも2026年12月4日を示しますが、Windows版のバージョン番号は記録していません。Appleの照会データでは初公開はLiteが2025年1月4日、Proが2026年11月30日です。価格はストアごとに設定されるため、お住まいの地域では異なる場合があります。PromptQuorumはどちらのアプリもインストールしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**情報源にはOS、8 GBのメモリ、別途のモデルサーバーが示されていますが、チップやストレージの数値はありません。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'Mac',
            '情報源の記載': '2つのApp Store掲載ではmacOS 12以降',
          },
          {
            '項目': 'Windows',
            '情報源の記載': 'サイトによればWindows 10または11',
          },
          {
            '項目': 'メモリ',
            '情報源の記載': 'サイトのFAQでは最低8 GB、16 GBが望ましい',
          },
          {
            '項目': 'モデルサーバー',
            '情報源の記載': 'Ollama(無料、ollama.com)。ProはLM Studio、llama.cpp、vLLMにも対応',
          },
          {
            '項目': 'モデル',
            '情報源の記載': 'Ollamaで実行できるモデル。Proの画像添付にはビジョンモデルが必要',
          },
          {
            '項目': '価格',
            '情報源の記載': 'Liteは無料。Proは買い切り¥3,000で、メーカーによればサブスクリプションなし',
          },
        ],
        note: 'ストレージやチップの最小要件は公開されておらず、速度はモデルとお使いのコンピューターによります。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべてストアの掲載またはメーカーのサイトに基づく内容で、テストはしておらず、大半はProの機能です。**',
        ],
        items: [
          '**Lite。** 任意のOllamaモデルとのストリーミングチャットと停止ボタン、コードハイライト付きMarkdown回答、モデル選択とサーバー状態、temperature・top K・top Pの設定、スタートガイド、チャットのバックアップ。',
          '**Proのチャット。** 検索・フォルダー・タグ付きの無制限の保存チャット、チャットごとのモデルとシステムプロンプト、変数付きプロンプトライブラリ、モデルごとのプリセットとして保存できるOllamaの全オプション、Markdown・PDF・JSONへの書き出し。',
          '**Proのモデル。** このコンピューターまたはネットワーク上のOllamaに加え、LM Studio・llama.cpp・vLLMサーバー。ダウンロード・削除・コピー・アンロードができるモデル管理、2つのモデルの並べて比較。',
          '**Proの文書。** テキスト・コード・PDFの添付、ビジョンモデル向けの画像、Ollamaの埋め込みモデルがコンピューター上で索引化するナレッジフォルダーと、回答の下に表示される出典。',
          '**ProのエージェントモードとMCP。** Ollamaと組み合わせると、モデルは選んだフォルダー内のファイルを読み、検索し、編集し、gitの状態を確認し、コマンドを実行できます。MCPサーバーはコマンドで起動するかHTTPで接続でき、ツール呼び出しはそのたびにクリックを待ちます。',
          '**Proの追加機能。** グローバルショートカットのQuick Askと、macOSのTouch IDロック。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プライバシーポリシーによれば、どちらのアプリもデータを収集せず、アカウント、分析、広告ネットワーク、クラッシュレポートがなく、メッセージは設定したモデルサーバー(既定は自分のコンピューター上のlocalhost:11434のOllama)にのみ送ります。** ネットワーク内の別のOllamaや、Proでは LM Studio・llama.cpp・vLLMサーバーなど別のサーバーを入力すると、メッセージと添付はそのサーバーへ送られます。',
          'プライバシーポリシーによると、チャットと設定はアプリのフォルダーに保存され、macOSキーチェーンまたはWindowsのデータ保護で暗号化されます。一方、バックアップと書き出しは自分で保存するファイルで、暗号化されません。サイトはメーカー自前のCookieなし統計を使い、Cookieを承諾した場合のみGoogle Analyticsを使います。開発元の[一般プライバシーポリシー](https://radostit.com/privacy)は、RADOST IT j.d.o.o.(Ulica Nikole Tesle 17、23000 ザダル、クロアチア)をデータ管理者としています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはメーカーの説明であり、監査結果ではありません。PromptQuorumはネットワーク通信もソースコードも検証していません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**すでにOllamaを使っているMac・Windowsユーザー**で、シンプルなチャット画面が欲しい人。一度に1つの会話で足りるならLiteで十分です。',
          '**保存チャット、プロンプト、添付が欲しい人**で、サブスクリプションより買い切りを好む人。そのためのエディションがProです。',
          '**フォルダーやgitリポジトリにローカルモデルを使いたい開発者**で、変更を毎回承認したい人。ProのエージェントモードとOllamaを使います。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**品質と速度。** メーカーはベンチマークを公開しておらず、PromptQuorumもタスクを実行していません。',
          '**プライバシーと承認の主張。** 何も外部に出ないこと、チャットが暗号化されること、すべての変更とツール呼び出しが承認を待つことは、コードや通信と照合していません。',
          '**Windows版。** 確認したのはMicrosoft Storeのページとサイトだけで、Windowsアプリ自体は調べていません。',
          '**ソースコードとライセンス。** リポジトリもオープンソースライセンスも見つからず、アプリはクローズドソースと思われます。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応OS',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[BoltAI](/ja/power-local-llm/boltai-review)',
            '対応OS': 'Mac',
            '価格・ライセンス': 'フリーミアム、クローズドソース',
            '主な違い': 'Ollama対応のネイティブmacOS用AIクライアント',
          },
          {
            'アプリ': '[Msty](/ja/power-local-llm/msty-review)',
            '対応OS': 'Mac、Windows、Linux',
            '価格・ライセンス': 'フリーミアム、クローズドソース',
            '主な違い': 'ローカルとクラウドのモデルを使える複数プロバイダー対応のデスクトップクライアント',
          },
          {
            'アプリ': '[Enchanted](/ja/power-local-llm/enchanted-review)',
            '対応OS': 'Mac、iPhone',
            '価格・ライセンス': '無料、Apache 2.0',
            '主な違い': 'Apple端末向けのミニマルなネイティブOllamaクライアント',
          },
        ],
        note: '競合の情報は変わりやすいため、価格と対応OSは各アプリの掲載で確認してください。いずれもRadostLLMとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'RadostLLMは無料ですか?',
            a: 'RadostLLM Liteは掲載によれば無料でアプリ内課金もありません。RadostLLM Proは別の有料アプリで、日本のApp Storeでは買い切り¥3,000、メーカーによればサブスクリプションはありません。',
          },
          {
            q: 'インターネットなしで動きますか?',
            a: 'サイトによれば、モデルをダウンロードした後はOllamaとモデルがコンピューター上で動き、チャットに接続は不要です。PromptQuorumはどちらもオフラインでは試していません。',
          },
          {
            q: 'LiteのチャットをProへ移せますか?',
            a: 'メーカーによれば移せます。Liteの設定でバックアップし、そのファイルをProで復元します。プライバシーポリシーは、バックアップファイルが暗号化されないと述べています。',
          },
          {
            q: 'Ollamaは必要ですか?',
            a: 'はい。どちらもモデルサーバー用のチャット画面です。LiteはOllamaを使い、ProはLM Studio・llama.cpp・vLLMサーバーにも対応します。',
          },
          {
            q: '誰が作っていますか?',
            a: '開発元のプライバシーポリシーによれば、RADOST IT j.d.o.o.(Ulica Nikole Tesle 17、23000 ザダル、クロアチア)です。サイトはRadostLLMがOllamaとは無関係だと述べています。',
          },
          {
            q: '最新バージョンは?',
            a: 'Appleの照会データでは、2026年11月13日更新のLite 1.2.0と、2026年12月3日更新のPro 1.1.0です。2026年12月26日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'RadostLLMは、メーカーによればチャットを自分のコンピューターに保存するチャット画面をOllamaの上に載せる、最近更新された2本のアプリで、無料のLiteと¥3,000のProがあります。一方で、Liteは1つのチャットしか保持せず、どちらも別途モデルサーバーが必要で、ソースコードもベンチマークも公開されておらず、プライバシー・承認・速度の主張はここでは検証していません。基本的なチャットだけならLiteを試し、足りない機能が本当に必要になってからProを買ってください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[RadostLLM Liteの掲載](https://apps.apple.com/jp/app/radostllm-lite/id6739212429) — バージョン1.2.0、価格、必要環境。2026年12月26日に確認。',
          '[RadostLLM Proの掲載](https://apps.apple.com/jp/app/radostllm-pro/id6828805924) — バージョン1.1.0、価格、必要環境。2026年12月26日に確認。',
          '[Liteに関するAppleの照会データ](https://itunes.apple.com/lookup?id=6739212429)と[Proに関するデータ](https://itunes.apple.com/lookup?id=6828805924) — 公開日とノート。',
          '[RadostLLMの公式サイト](https://radostllm.radostit.com) — 比較表、FAQ、Proのページ。',
          '[RadostLLMのプライバシーポリシー](https://radostllm.radostit.com/privacy)と[開発元のプライバシーポリシー](https://radostit.com/privacy) — データの流れと管理者。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[BoltAIレビュー](/ja/power-local-llm/boltai-review) — Ollamaに対応するネイティブのmacOS用AIクライアント。',
          '[Mstyレビュー](/ja/power-local-llm/msty-review) — ローカルとクラウドのモデルを使える複数プロバイダー対応のデスクトップクライアント。',
          '[Enchantedレビュー](/ja/power-local-llm/enchanted-review) — MacとiPhone向けのミニマルなネイティブOllamaクライアント。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Easiest Desktop Apps',
    title: 'Análise do RadostLLM: o que o Lite deixa de fora e quanto custa o Pro',
    seoTitle: 'Análise do RadostLLM: Lite grátis, Pro pago e diferenças',
    intro: 'O RadostLLM é uma janela de chat para o Ollama no Mac e no Windows que, segundo o desenvolvedor, vem em dois apps separados: uma edição Lite gratuita e uma edição Pro paga. Esta análise reflete as duas páginas da App Store, o site do desenvolvedor e suas políticas de privacidade, lidos em 26 de dezembro de 2026; a PromptQuorum não instalou nem executou nenhum dos dois apps.',
    metaDescription: 'RadostLLM, chat para o Ollama no Mac e Windows. O Lite é grátis, com um só chat; o Pro traz chats salvos, modo agente e MCP por R$ 129,90 uma vez.',
    twitterDescription: 'RadostLLM, chat para o Ollama no Mac e Windows. O Lite é grátis, com um só chat; o Pro traz chats salvos, modo agente e MCP por R$ 129,90 uma vez.',
    audience: 'Pessoas que querem saber o que o RadostLLM Lite deixa de fora, quanto o Pro custa e acrescenta, quais modelos e servidores cada edição pode usar e quais afirmações as fontes deixam sem confirmação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise RadostLLM',
    targetKeywords: [
      'análise radostllm',
      'radostllm lite',
      'radostllm pro',
      'radostllm ollama',
      'radostllm mac',
      'radostllm.radostit.com',
      'app de chat ollama mac',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**O RadostLLM são dois apps de chat com IA local separados para o Ollama: o Lite (versão 1.2.0, atualizada em 13 de novembro de 2026) é gratuito e guarda uma única conversa, enquanto o Pro (versão 1.1.0, atualizada em 3 de dezembro de 2026) custa R$ 129,90 uma vez na App Store do Brasil e acrescenta chats salvos, biblioteca de prompts, anexos, modo agente e MCP.** Ambos precisam de um servidor de modelos como o Ollama no seu próprio computador, e tudo o que é descrito aqui são afirmações do próprio desenvolvedor.',
    quickAnswerTop: {
      pt: {
        question: 'Qual é a diferença entre o RadostLLM Lite e o Pro?',
        answer: 'Segundo a tabela comparativa do desenvolvedor, o Lite é grátis e guarda um só chat com ajustes básicos, enquanto o Pro é um app à parte por R$ 129,90 uma vez que salva chats ilimitados e acrescenta biblioteca de prompts, gerenciador de modelos, anexos, servidores LM Studio, llama.cpp e vLLM, modo agente, MCP e Quick Ask. Os backups do Lite podem ser restaurados no Pro.',
        bullets: [
          'O Lite é grátis e sem compras dentro do app; o Pro não tem assinatura, segundo o desenvolvedor.',
          'Ambos precisam do Ollama (ou, no Pro, de um servidor compatível com OpenAI) rodando separadamente.',
          'O modo agente do Pro funciona só com o Ollama, e alterações de arquivos e comandos esperam sua aprovação por padrão.',
          'O desenvolvedor é a RADOST IT j.d.o.o., em Zadar (Croácia), segundo sua política de privacidade.',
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
        label: 'Antes de instalar o RadostLLM',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o RadostLLM?',
        anchor: 'what-is-radostllm',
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
            text: 'O RadostLLM é uma janela de chat para modelos rodando localmente no Mac e no Windows, vendida como app Lite gratuito e app Pro por R$ 129,90.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala o Ollama, baixa um modelo e conversa no RadostLLM; o Lite guarda uma conversa, e o Pro acrescenta tudo para o dia a dia, segundo o desenvolvedor.',
          },
        ],
        items: [
          'Manutenção: o Lite 1.2.0 foi atualizado em 13 de novembro de 2026 e o Pro 1.1.0 em 3 de dezembro de 2026 segundo os dados de consulta da Apple, e as páginas da Microsoft Store indicam 4 de dezembro de 2026; nenhum aviso de projeto abandonado se aplica.',
          'Preço: o Lite é grátis; o Pro custa R$ 129,90 uma vez na App Store do Brasil, sem assinatura segundo o desenvolvedor; outras lojas definem seus próprios preços.',
          'Requisitos: macOS 12 ou posterior (App Store) ou Windows 10 ou 11 (site), pelo menos 8 GB de memória segundo o site e o Ollama rodando separadamente.',
          'Desenvolvedor: RADOST IT j.d.o.o., Ulica Nikole Tesle 17, Zadar, Croácia, citada como controladora de dados em sua política de privacidade, daí a bandeira da Croácia.',
          'Base: as duas páginas da App Store, o site e as políticas do desenvolvedor lidos em 26 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu nenhum dos dois apps. As afirmações sobre velocidade, qualidade e privacidade abaixo são do desenvolvedor.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o RadostLLM',
        content: '**O Lite é um app de uma só conversa, então grande parte do que se espera de um cliente de chat custa R$ 129,90 no app Pro à parte, e nenhum dos dois executa modelos sozinho.**',
        items: [
          'O que a página da loja não destaca: segundo a [tabela comparativa](https://radostllm.radostit.com/pt-BR/#compare) do desenvolvedor, o Lite guarda um só chat; chats salvos, biblioteca de prompts, anexos, gerenciador de modelos e servidores LM Studio, llama.cpp ou vLLM são recursos do Pro.',
          'Limite conhecido: os dois apps precisam de um servidor de modelos rodando separadamente, e o site dá 8 GB de memória como mínimo e 16 GB como melhor; os chats passam do Lite para o Pro por um arquivo de backup que, segundo a [política de privacidade](https://radostllm.radostit.com/pt-BR/privacy), não é criptografado.',
          'Cuidado: o modo agente do Pro pode ler, buscar e editar arquivos de uma pasta que você escolhe e executar comandos; segundo o desenvolvedor, você aprova cada alteração de arquivo e cada comando, a menos que deixe um chat aplicar mudanças sozinho; se você apontar o app para outro servidor, suas mensagens vão para lá.',
          'Alternativas: [BoltAI](/pt/power-local-llm/boltai-review) no Mac, [Msty](/pt/power-local-llm/msty-review) no Mac, Windows e Linux ou [Enchanted](/pt/power-local-llm/enchanted-review) para Mac e iPhone.',
          'O que esta página acrescenta: as duas edições, seus preços e limites em uma só análise.',
        ],
        note: 'Lido em 26 de dezembro de 2026; a PromptQuorum não instalou nem testou nenhum dos dois apps.',
      },
      overview: {
        id: 'what-is-radostllm',
        title: 'O que é o RadostLLM?',
        content: [
          '**O RadostLLM é, segundo o desenvolvedor, um app de chat para desktop que conversa com os modelos que você roda com o Ollama e guarda os chats no seu computador.** Ele é vendido como dois apps separados do mesmo desenvolvedor: RadostLLM Lite (versão 1.2.0, gratuito) e RadostLLM Pro (versão 1.1.0, R$ 129,90 uma vez na App Store do Brasil). O Lite 1.2.0 saiu em 13 de novembro de 2026 como uma reconstrução do app de 2025, com novo design e chats criptografados no disco com o Keychain do macOS, segundo as notas de versão.',
          'Ambos são publicados na Mac App Store e na Microsoft Store, com a página do produto em [radostllm.radostit.com](https://radostllm.radostit.com/pt-BR) sob o site do desenvolvedor [radostit.com](https://radostit.com). O site afirma que o RadostLLM não é feito pela Ollama nem afiliado a ela.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**Cada edição é uma página separada; as versões para Mac vêm da Mac App Store e as de Windows da Microsoft Store.**',
        ],
        columns: [
          'Edição',
          'Como obter',
        ],
        rows: [
          {
            'Edição': 'Lite, Mac',
            'Como obter': '[Página da Mac App Store](https://apps.apple.com/br/app/radostllm-lite/id6739212429) (versão 1.2.0, grátis, macOS 12 ou posterior)',
          },
          {
            'Edição': 'Pro, Mac',
            'Como obter': '[Página da Mac App Store](https://apps.apple.com/br/app/radostllm-pro/id6828805924) (versão 1.1.0, R$ 129,90, macOS 12 ou posterior)',
          },
          {
            'Edição': 'Lite, Windows',
            'Como obter': '[Microsoft Store](https://apps.microsoft.com/detail/9NTMPK4RJGC7), Windows 10 ou 11 segundo o site',
          },
          {
            'Edição': 'Pro, Windows',
            'Como obter': '[Microsoft Store](https://apps.microsoft.com/detail/9NFMP1HB8WNG), Windows 10 ou 11 segundo o site',
          },
          {
            'Edição': 'Site',
            'Como obter': '[radostllm.radostit.com](https://radostllm.radostit.com/pt-BR) e [página do Pro](https://radostllm.radostit.com/pt-BR/pro)',
          },
          {
            'Edição': 'Política de privacidade',
            'Como obter': '[Política de privacidade do RadostLLM](https://radostllm.radostit.com/pt-BR/privacy), atualizada pela última vez em 30 de outubro de 2026',
          },
        ],
        note: 'Versões analisadas: Lite 1.2.0 (atualizada em 13 de novembro de 2026) e Pro 1.1.0 (atualizada em 3 de dezembro de 2026) segundo os dados de consulta da Apple, a atualização mais recente do desenvolvedor no momento da verificação; as páginas da Microsoft Store indicam 4 de dezembro de 2026 para ambos e nenhum número de versão do Windows foi registrado. Os dados da Apple dão como primeiro lançamento 4 de janeiro de 2025 para o Lite e 30 de novembro de 2026 para o Pro. As lojas definem preços locais, então o seu pode variar. A PromptQuorum não instalou nenhum dos apps.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**As fontes citam sistemas operacionais, 8 GB de memória e um servidor de modelos separado, mas nenhum número de chip ou de armazenamento.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Mac',
            'O que dizem as fontes': 'macOS 12 ou posterior segundo as duas páginas da App Store',
          },
          {
            Item: 'Windows',
            'O que dizem as fontes': 'Windows 10 ou 11 segundo o site',
          },
          {
            Item: 'Memória',
            'O que dizem as fontes': 'Pelo menos 8 GB, 16 GB melhor, segundo as perguntas frequentes do site',
          },
          {
            Item: 'Servidor de modelos',
            'O que dizem as fontes': 'Ollama (grátis, em ollama.com); o Pro também LM Studio, llama.cpp e vLLM',
          },
          {
            Item: 'Modelos',
            'O que dizem as fontes': 'Qualquer modelo que o Ollama consiga executar; anexos de imagem no Pro exigem um modelo de visão',
          },
          {
            Item: 'Preço',
            'O que dizem as fontes': 'Lite grátis; Pro R$ 129,90 uma vez, sem assinatura, segundo o desenvolvedor',
          },
        ],
        note: 'Nenhum mínimo de armazenamento ou de chip é publicado, e a velocidade depende do modelo e do seu computador.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo a seguir vem das páginas das lojas ou do site do desenvolvedor; nada foi testado, e a maior parte é do Pro.**',
        ],
        items: [
          '**Lite.** Chat com resposta em tempo real com qualquer modelo do Ollama e botão de parar, respostas em Markdown com destaque de código, seletor de modelo e status do servidor, ajustes de temperatura, top K e top P, um guia de início e backup dos chats.',
          '**Chats do Pro.** Chats salvos ilimitados com busca, pastas e tags, um modelo e um prompt de sistema por chat, uma biblioteca de prompts com variáveis, todas as opções do Ollama como predefinições por modelo e exportação para Markdown, PDF ou JSON.',
          '**Modelos do Pro.** Ollama neste computador ou na sua rede, além de servidores LM Studio, llama.cpp e vLLM; um gerenciador de modelos para baixar, apagar, copiar e descarregar da memória; comparação de dois modelos lado a lado.',
          '**Documentos do Pro.** Anexos de texto, código e PDF, imagens para modelos de visão e uma pasta de conhecimento indexada no seu computador por um modelo de embeddings do Ollama, com as fontes sob as respostas.',
          '**Modo agente e MCP do Pro.** Com o Ollama, um modelo pode ler, buscar e editar arquivos de uma pasta escolhida, verificar o status do git e executar comandos; servidores MCP podem ser iniciados por comando ou acessados por HTTP, e cada chamada de ferramenta espera seu clique.',
          '**Extras do Pro.** Quick Ask com atalho global e bloqueio com Touch ID no macOS.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a política de privacidade, os dois apps não coletam dados, não têm conta, análise, redes de anúncios nem relatórios de falhas, e enviam as mensagens apenas ao servidor de modelos definido em Ajustes, por padrão o Ollama em localhost:11434 no seu próprio computador.** Se você informar outro servidor, como o Ollama em outro computador da rede ou, no Pro, um servidor LM Studio, llama.cpp ou vLLM, suas mensagens e anexos vão para esse servidor.',
          'Segundo a política de privacidade, chats e ajustes ficam na pasta do app e são criptografados com o Keychain do macOS ou a proteção de dados do Windows, enquanto backups e exportações são arquivos que você mesmo salva e não são criptografados. O site usa as estatísticas próprias do desenvolvedor sem cookies, e o Google Analytics apenas se você aceitar cookies. A [política de privacidade geral](https://radostit.com/privacy) do desenvolvedor cita a RADOST IT j.d.o.o., Ulica Nikole Tesle 17, 23000 Zadar, Croácia, como controladora dos dados.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São afirmações do desenvolvedor, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede nem o código-fonte.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Usuários de Mac e Windows que já rodam o Ollama** e querem uma janela de chat simples; o Lite basta se uma conversa por vez for suficiente.',
          '**Pessoas que querem chats salvos, prompts e anexos** e preferem um preço único a uma assinatura; o Pro é a edição para isso.',
          '**Desenvolvedores que querem um modelo local sobre uma pasta ou repositório git** com aprovação de cada alteração, usando o modo agente do Pro com o Ollama.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade.** O desenvolvedor não publica benchmark e a PromptQuorum não executou tarefas.',
          '**Afirmações de privacidade e aprovação.** Que nada sai do computador, que os chats são criptografados e que cada alteração e chamada de ferramenta espera aprovação não foi conferido contra o código ou o tráfego.',
          '**Edições para Windows.** Apenas as páginas da Microsoft Store e o site foram lidos; os apps de Windows não foram examinados além disso.',
          '**Código-fonte e licença.** Nenhum repositório nem licença de código aberto foi encontrado; os apps parecem de código fechado.',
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
            App: '[BoltAI](/pt/power-local-llm/boltai-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Freemium, código fechado',
            'Principal diferença': 'Cliente de IA nativo do macOS com suporte ao Ollama',
          },
          {
            App: '[Msty](/pt/power-local-llm/msty-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium, código fechado',
            'Principal diferença': 'Cliente de desktop multifornecedor com modelos locais e na nuvem',
          },
          {
            App: '[Enchanted](/pt/power-local-llm/enchanted-review)',
            Plataformas: 'Mac, iPhone',
            'Preço / licença': 'Grátis, Apache 2.0',
            'Principal diferença': 'Cliente Ollama nativo e mínimo para dispositivos Apple',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço e plataformas atuais na página de cada app. Nenhum foi testado frente ao RadostLLM.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O RadostLLM é gratuito?',
            a: 'O RadostLLM Lite é gratuito e sem compras dentro do app segundo sua página. O RadostLLM Pro é um app pago à parte, por R$ 129,90 uma vez na App Store do Brasil, sem assinatura segundo o desenvolvedor.',
          },
          {
            q: 'O RadostLLM funciona sem internet?',
            a: 'Segundo o site, depois de baixado um modelo, o Ollama e o modelo rodam no seu computador e os chats não precisam de conexão. A PromptQuorum não testou nenhum dos apps offline.',
          },
          {
            q: 'Posso levar meus chats do Lite para o Pro?',
            a: 'Sim, segundo o desenvolvedor: faça o backup no Lite em Ajustes e restaure o arquivo no Pro. A política de privacidade observa que os arquivos de backup não são criptografados.',
          },
          {
            q: 'Preciso do Ollama?',
            a: 'Sim. Os dois apps são janelas de chat para um servidor de modelos; o Lite usa o Ollama, e o Pro também pode usar servidores LM Studio, llama.cpp e vLLM.',
          },
          {
            q: 'Quem faz o RadostLLM?',
            a: 'A RADOST IT j.d.o.o., Ulica Nikole Tesle 17, 23000 Zadar, Croácia, segundo a política de privacidade do desenvolvedor. O site diz que o RadostLLM não é afiliado ao Ollama.',
          },
          {
            q: 'Quais são as versões mais recentes?',
            a: 'Lite 1.2.0, atualizada em 13 de novembro de 2026, e Pro 1.1.0, atualizada em 3 de dezembro de 2026, segundo os dados de consulta da Apple. Verificado em 26 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O RadostLLM é um par de apps atualizado recentemente que, segundo o desenvolvedor, coloca sobre o Ollama uma janela de chat que guarda os chats no seu computador, com um Lite gratuito e um Pro por R$ 129,90. Em contrapartida, o Lite guarda só um chat, ambos precisam de um servidor de modelos instalado à parte, não há código-fonte nem benchmark publicados, e nenhuma afirmação de privacidade, aprovação ou velocidade foi testada aqui. Se você só precisa de um chat básico, experimente o Lite; compre o Pro só quando os recursos que faltam realmente importarem.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Página do RadostLLM Lite](https://apps.apple.com/br/app/radostllm-lite/id6739212429) — versão 1.2.0, preço e requisitos, verificados em 26 de dezembro de 2026.',
          '[Página do RadostLLM Pro](https://apps.apple.com/br/app/radostllm-pro/id6828805924) — versão 1.1.0, preço e requisitos, verificados em 26 de dezembro de 2026.',
          '[Dados de consulta da Apple sobre o Lite](https://itunes.apple.com/lookup?id=6739212429) e [sobre o Pro](https://itunes.apple.com/lookup?id=6828805924) — datas de lançamento e notas.',
          '[Site do RadostLLM](https://radostllm.radostit.com/pt-BR) — tabela comparativa, perguntas frequentes e página do Pro.',
          '[Política de privacidade do RadostLLM](https://radostllm.radostit.com/pt-BR/privacy) e [política de privacidade do desenvolvedor](https://radostit.com/privacy) — fluxo de dados e controlador.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do BoltAI](/pt/power-local-llm/boltai-review) — um cliente de IA nativo do macOS com suporte ao Ollama.',
          '[Análise do Msty](/pt/power-local-llm/msty-review) — um cliente de desktop multifornecedor para modelos locais e na nuvem.',
          '[Análise do Enchanted](/pt/power-local-llm/enchanted-review) — um cliente Ollama nativo e mínimo para Mac e iPhone.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Easiest Desktop Apps',
    title: 'مراجعة RadostLLM: ما ينقص Lite المجاني وكم يكلّف Pro',
    seoTitle: 'مراجعة RadostLLM: Lite مجاني وPro مدفوع، والفروق',
    intro: 'RadostLLM نافذة دردشة لـ Ollama على Mac وWindows، تأتي بحسب مطوّرها في تطبيقين منفصلين: إصدار Lite مجاني وإصدار Pro مدفوع. تعكس هذه المراجعة صفحتي App Store وموقع المطوّر وسياسات الخصوصية التي قُرئت في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum أيًّا من التطبيقين ولم تشغّله.',
    metaDescription: 'RadostLLM دردشة لـ Ollama على Mac وWindows. Lite مجاني بمحادثة واحدة؛ ويضيف Pro المحادثات المحفوظة ووضع الوكيل وMCP مقابل 19.99 دولارًا مرة.',
    twitterDescription: 'RadostLLM دردشة لـ Ollama على Mac وWindows. Lite مجاني بمحادثة واحدة؛ ويضيف Pro المحادثات المحفوظة ووضع الوكيل وMCP مقابل 19.99 دولارًا مرة.',
    audience: 'من يريد معرفة ما ينقص RadostLLM Lite، وكم يكلّف Pro وما الذي يضيفه، وأي النماذج والخوادم يستخدمها كل إصدار، وما الادعاءات التي تتركها المصادر دون تأكيد.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة RadostLLM',
    targetKeywords: [
      'مراجعة radostllm',
      'radostllm lite',
      'radostllm pro',
      'radostllm ollama',
      'radostllm mac',
      'radostllm.radostit.com',
      'تطبيق دردشة ollama على mac',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**RadostLLM تطبيقان منفصلان للدردشة بالذكاء الاصطناعي المحلي مع Ollama: Lite (الإصدار 1.2.0، حُدّث في 13 نوفمبر 2026) مجاني ويحتفظ بمحادثة واحدة، أما Pro (الإصدار 1.1.0، حُدّث في 3 ديسمبر 2026) فيكلّف 19.99 دولارًا مرة واحدة في App Store الأمريكي ويضيف المحادثات المحفوظة ومكتبة الأوامر والمرفقات ووضع الوكيل وMCP.** يحتاج كلاهما إلى خادم نماذج مثل Ollama على حاسوبك، وكل ما يُوصف هنا هو أقوال المطوّر نفسه.',
    quickAnswerTop: {
      ar: {
        question: 'ما الفرق بين RadostLLM Lite وPro؟',
        answer: 'بحسب جدول المقارنة لدى المطوّر، Lite مجاني ويحتفظ بمحادثة واحدة بإعدادات أساسية، أما Pro فتطبيق منفصل بـ 19.99 دولارًا مرة واحدة يحفظ محادثات غير محدودة ويضيف مكتبة أوامر ومدير نماذج ومرفقات وخوادم LM Studio وllama.cpp وvLLM ووضع الوكيل وMCP وQuick Ask. ويمكن استعادة نسخ Lite الاحتياطية في Pro.',
        bullets: [
          'Lite مجاني دون مشتريات داخل التطبيق؛ وPro بلا اشتراك بحسب المطوّر.',
          'كلاهما يحتاج إلى Ollama (أو خادم متوافق مع OpenAI في Pro) يعمل منفصلًا.',
          'وضع الوكيل في Pro يعمل مع Ollama فقط، وتنتظر تغييرات الملفات والأوامر موافقتك افتراضيًا.',
          'المطوّر هو RADOST IT j.d.o.o. في زادار بكرواتيا بحسب سياسة الخصوصية.',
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
        label: 'قبل تثبيت RadostLLM',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو RadostLLM؟',
        anchor: 'what-is-radostllm',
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
            text: 'RadostLLM نافذة دردشة للنماذج التي تعمل محليًا على Mac وWindows، تُباع تطبيق Lite مجانيًا وتطبيق Pro بـ 19.99 دولارًا.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت Ollama وتنزّل نموذجًا ثم تدردش في RadostLLM؛ وبحسب المطوّر يحتفظ Lite بمحادثة واحدة ويضيف Pro كل ما يلزم للعمل اليومي.',
          },
        ],
        items: [
          'الصيانة: حُدّث Lite 1.2.0 في 13 نوفمبر 2026 وPro 1.1.0 في 3 ديسمبر 2026 بحسب بيانات استعلام Apple، وتذكر صفحتا Microsoft Store تاريخ 4 ديسمبر 2026؛ ولا ينطبق تحذير المشروع المهجور.',
          'السعر: Lite مجاني؛ وPro بـ 19.99 دولارًا مرة واحدة في App Store الأمريكي دون اشتراك بحسب المطوّر؛ وتحدد المتاجر الأخرى أسعارها.',
          'المتطلبات: macOS 12 أو أحدث (App Store) أو Windows 10 أو 11 (الموقع)، وذاكرة لا تقل عن 8 غيغابايت بحسب الموقع، وOllama يعمل منفصلًا.',
          'المطوّر: تذكر سياسة الخصوصية شركة RADOST IT j.d.o.o. (Ulica Nikole Tesle 17، زادار، كرواتيا) مسؤولةً عن البيانات، ومن ثم يظهر علم كرواتيا.',
          'الأساس: صفحتا App Store وموقع المطوّر وسياساته، قُرئت في 26 ديسمبر 2026 دون اختبار عملي.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum أيًّا من التطبيقين ولم تشغّله ولم تقِس أداءه. ما يرد أدناه عن السرعة والجودة والخصوصية هو من أقوال المطوّر.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت RadostLLM',
        content: '**Lite تطبيق بمحادثة واحدة، لذا فمعظم ما يُنتظر من عميل دردشة يكلّف 19.99 دولارًا في تطبيق Pro المنفصل، ولا يشغّل أيٌّ منهما النماذج بنفسه.**',
        items: [
          'ما لا تبرزه صفحة المتجر: بحسب [جدول المقارنة](https://radostllm.radostit.com/#compare) لدى المطوّر يحتفظ Lite بمحادثة واحدة فقط، أما المحادثات المحفوظة ومكتبة الأوامر والمرفقات ومدير النماذج وخوادم LM Studio أو llama.cpp أو vLLM فهي ميزات Pro.',
          'حد معروف: يحتاج التطبيقان إلى خادم نماذج يعمل منفصلًا، ويذكر الموقع 8 غيغابايت حدًّا أدنى و16 غيغابايت أفضل؛ وتنتقل المحادثات من Lite إلى Pro عبر ملف نسخ احتياطي لا يكون مشفّرًا بحسب [سياسة الخصوصية](https://radostllm.radostit.com/privacy).',
          'احذر: يستطيع وضع الوكيل في Pro قراءة ملفات مجلد تختاره والبحث فيها وتعديلها وتشغيل أوامر؛ وبحسب المطوّر توافق على كل تغيير ملف وكل أمر ما لم تسمح لمحادثة بتطبيق التغييرات بنفسها؛ وإذا وجّهت التطبيق إلى خادم آخر فستذهب رسائلك إليه.',
          'البدائل: [BoltAI](/ar/power-local-llm/boltai-review) على Mac، و[Msty](/ar/power-local-llm/msty-review) على Mac وWindows وLinux، أو [Enchanted](/ar/power-local-llm/enchanted-review) لـ Mac وiPhone.',
          'ما تضيفه هذه الصفحة: الإصداران وأسعارهما وحدودهما في مراجعة واحدة.',
        ],
        note: 'قُرئ في 26 ديسمبر 2026؛ ولم تثبّت PromptQuorum أيًّا من التطبيقين ولم تختبره.',
      },
      overview: {
        id: 'what-is-radostllm',
        title: 'ما هو RadostLLM؟',
        content: [
          '**RadostLLM تطبيق دردشة مكتبي يتحدث، بحسب مطوّره، مع النماذج التي تشغّلها عبر Ollama ويحتفظ بالمحادثات على حاسوبك.** يُباع في تطبيقين منفصلين من المطوّر نفسه: RadostLLM Lite (الإصدار 1.2.0، مجاني) وRadostLLM Pro (الإصدار 1.1.0، 19.99 دولارًا مرة واحدة). وبحسب ملاحظات الإصدار صدر Lite 1.2.0 في 13 نوفمبر 2026 إعادةَ بناء لتطبيق 2025، بتصميم جديد ومحادثات مشفّرة على القرص بسلسلة مفاتيح macOS.',
          'يُنشر التطبيقان على Mac App Store وMicrosoft Store، وصفحة المنتج [radostllm.radostit.com](https://radostllm.radostit.com) تابعة لموقع المطوّر [radostit.com](https://radostit.com). ويذكر الموقع أن RadostLLM ليس من صنع Ollama وليس تابعًا لها.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**لكل إصدار صفحة منفصلة؛ نسخ Mac من Mac App Store ونسخ Windows من Microsoft Store.**',
        ],
        columns: [
          'الإصدار',
          'كيف تحصل عليه',
        ],
        rows: [
          {
            'الإصدار': 'Lite على Mac',
            'كيف تحصل عليه': '[صفحة Mac App Store](https://apps.apple.com/us/app/radostllm-lite/id6739212429) (الإصدار 1.2.0، مجاني، macOS 12 أو أحدث)',
          },
          {
            'الإصدار': 'Pro على Mac',
            'كيف تحصل عليه': '[صفحة Mac App Store](https://apps.apple.com/us/app/radostllm-pro/id6828805924) (الإصدار 1.1.0، 19.99 دولارًا، macOS 12 أو أحدث)',
          },
          {
            'الإصدار': 'Lite على Windows',
            'كيف تحصل عليه': '[Microsoft Store](https://apps.microsoft.com/detail/9NTMPK4RJGC7)، وWindows 10 أو 11 بحسب الموقع',
          },
          {
            'الإصدار': 'Pro على Windows',
            'كيف تحصل عليه': '[Microsoft Store](https://apps.microsoft.com/detail/9NFMP1HB8WNG)، وWindows 10 أو 11 بحسب الموقع',
          },
          {
            'الإصدار': 'الموقع',
            'كيف تحصل عليه': '[radostllm.radostit.com](https://radostllm.radostit.com) و[صفحة Pro](https://radostllm.radostit.com/pro)',
          },
          {
            'الإصدار': 'سياسة الخصوصية',
            'كيف تحصل عليه': '[سياسة خصوصية RadostLLM](https://radostllm.radostit.com/privacy)، آخر تحديث 30 أكتوبر 2026',
          },
        ],
        note: 'الإصداران المراجَعان: Lite 1.2.0 (حُدّث في 13 نوفمبر 2026) وPro 1.1.0 (حُدّث في 3 ديسمبر 2026) بحسب بيانات استعلام Apple، وهما آخر تحديث للمطوّر وقت التحقق؛ وتذكر صفحتا Microsoft Store تاريخ 4 ديسمبر 2026 لكليهما ولم يُسجَّل رقم إصدار Windows. وتعطي بيانات Apple تاريخ أول إصدار 4 يناير 2025 لـ Lite و30 نوفمبر 2026 لـ Pro. تحدد المتاجر الأسعار محليًا فقد يختلف سعرك. لم تثبّت PromptQuorum أيًّا من التطبيقين.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**تذكر المصادر أنظمة التشغيل و8 غيغابايت من الذاكرة وخادم نماذج منفصلًا، لكن دون أرقام للشريحة أو التخزين.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'Mac',
            'ما تقوله المصادر': 'macOS 12 أو أحدث بحسب صفحتي App Store',
          },
          {
            'البند': 'Windows',
            'ما تقوله المصادر': 'Windows 10 أو 11 بحسب الموقع',
          },
          {
            'البند': 'الذاكرة',
            'ما تقوله المصادر': '8 غيغابايت على الأقل، و16 أفضل، بحسب الأسئلة الشائعة في الموقع',
          },
          {
            'البند': 'خادم النماذج',
            'ما تقوله المصادر': 'Ollama (مجاني من ollama.com)؛ وPro يدعم أيضًا LM Studio وllama.cpp وvLLM',
          },
          {
            'البند': 'النماذج',
            'ما تقوله المصادر': 'أي نموذج يستطيع Ollama تشغيله؛ وتتطلب مرفقات الصور في Pro نموذج رؤية',
          },
          {
            'البند': 'السعر',
            'ما تقوله المصادر': 'Lite مجاني؛ وPro بـ 19.99 دولارًا مرة واحدة دون اشتراك بحسب المطوّر',
          },
        ],
        note: 'لم يُنشر حد أدنى للتخزين أو الشريحة، وتعتمد السرعة على النموذج وحاسوبك.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مصدره صفحات المتاجر أو موقع المطوّر؛ ولم يُختبر شيء منه، ومعظمه من ميزات Pro.**',
        ],
        items: [
          '**Lite.** دردشة متدفقة مع أي نموذج Ollama وزر إيقاف، وإجابات Markdown مع إبراز الشيفرة، واختيار النموذج وحالة الخادم، وإعدادات temperature وtop K وtop P، ودليل بدء، ونسخ احتياطي للمحادثات.',
          '**محادثات Pro.** محادثات محفوظة غير محدودة مع بحث ومجلدات ووسوم، ونموذج وأمر نظام لكل محادثة، ومكتبة أوامر بمتغيرات، وكل خيارات Ollama كإعدادات مسبقة لكل نموذج، وتصدير إلى Markdown أو PDF أو JSON.',
          '**نماذج Pro.** Ollama على هذا الحاسوب أو شبكتك، إضافة إلى خوادم LM Studio وllama.cpp وvLLM؛ ومدير نماذج للتنزيل والحذف والنسخ والإفراغ من الذاكرة؛ ومقارنة نموذجين جنبًا إلى جنب.',
          '**مستندات Pro.** مرفقات نصية وشيفرة وPDF، وصور لنماذج الرؤية، ومجلد معرفة يفهرسه نموذج تضمين من Ollama على حاسوبك، مع إظهار المصادر تحت الإجابات.',
          '**وضع الوكيل وMCP في Pro.** مع Ollama يستطيع النموذج قراءة ملفات مجلد مختار والبحث فيها وتعديلها وفحص حالة git وتشغيل أوامر؛ ويمكن تشغيل خوادم MCP بأمر أو الوصول إليها عبر HTTP، وينتظر كل استدعاء أداة نقرتك.',
          '**إضافات Pro.** Quick Ask باختصار عام، وقفل Touch ID على macOS.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب سياسة الخصوصية لا يجمع التطبيقان أي بيانات، ولا حساب ولا تحليلات ولا شبكات إعلانية ولا تقارير أعطال، ويرسلان الرسائل فقط إلى خادم النماذج المحدد في الإعدادات، وافتراضيًا Ollama على localhost:11434 في حاسوبك.** وإذا أدخلت خادمًا آخر، مثل Ollama في مكان آخر من شبكتك أو، في Pro، خادم LM Studio أو llama.cpp أو vLLM، فستذهب رسائلك ومرفقاتك إلى ذلك الخادم.',
          'بحسب سياسة الخصوصية، تُخزَّن المحادثات والإعدادات في مجلد التطبيق وتُشفَّر بسلسلة مفاتيح macOS أو بحماية البيانات في Windows، بينما النسخ الاحتياطية والتصديرات ملفات تحفظها بنفسك وهي غير مشفّرة. يستخدم الموقع إحصاءات المطوّر الخاصة دون ملفات تعريف ارتباط، وGoogle Analytics فقط إذا قبلت ملفات تعريف الارتباط. وتذكر [سياسة الخصوصية العامة](https://radostit.com/privacy) للمطوّر شركة RADOST IT j.d.o.o. (Ulica Nikole Tesle 17، 23000 زادار، كرواتيا) مسؤولةً عن البيانات.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة ولا الشيفرة المصدرية.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو Mac وWindows الذين يشغّلون Ollama بالفعل** ويريدون نافذة دردشة بسيطة؛ ويكفيهم Lite إن كانت محادثة واحدة في كل مرة تكفي.',
          '**من يريدون محادثات محفوظة وأوامر ومرفقات** ويفضلون سعرًا لمرة واحدة على الاشتراك؛ وPro هو الإصدار لذلك.',
          '**المطوّرون الذين يريدون نموذجًا محليًا على مجلد أو مستودع git** مع الموافقة على كل تغيير، باستخدام وضع الوكيل في Pro مع Ollama.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الجودة والسرعة.** لا ينشر المطوّر اختبار أداء، ولم تشغّل PromptQuorum أي مهام.',
          '**ادعاءات الخصوصية والموافقة.** أن شيئًا لا يغادر الحاسوب، وأن المحادثات مشفّرة، وأن كل تغيير واستدعاء أداة ينتظر الموافقة، لم يُتحقق منه بمقارنة الشيفرة أو حركة الشبكة.',
          '**إصدارات Windows.** قُرئت صفحتا Microsoft Store والموقع فقط، ولم يُفحص تطبيقا Windows أكثر من ذلك.',
          '**الشيفرة المصدرية والترخيص.** لم يُعثر على مستودع ولا ترخيص مفتوح المصدر؛ ويبدو أن التطبيقين مغلقا المصدر.',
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
            'التطبيق': '[BoltAI](/ar/power-local-llm/boltai-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'مجاني جزئيًا، مغلق المصدر',
            'الفرق الرئيسي': 'عميل ذكاء اصطناعي أصلي لـ macOS يدعم Ollama',
          },
          {
            'التطبيق': '[Msty](/ar/power-local-llm/msty-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني جزئيًا، مغلق المصدر',
            'الفرق الرئيسي': 'عميل مكتبي متعدد المزوّدين بنماذج محلية وسحابية',
          },
          {
            'التطبيق': '[Enchanted](/ar/power-local-llm/enchanted-review)',
            'المنصات': 'Mac وiPhone',
            'السعر / الترخيص': 'مجاني، Apache 2.0',
            'الفرق الرئيسي': 'عميل Ollama أصلي بسيط لأجهزة Apple',
          },
        ],
        note: 'تتغير بيانات المنافسين كثيرًا؛ تأكد من السعر والمنصات الحالية في صفحة كل تطبيق. لم يُختبر أي منها مقابل RadostLLM.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل RadostLLM مجاني؟',
            a: 'RadostLLM Lite مجاني دون مشتريات داخل التطبيق بحسب صفحته. أما RadostLLM Pro فتطبيق مدفوع منفصل بـ 19.99 دولارًا مرة واحدة في App Store الأمريكي دون اشتراك بحسب المطوّر.',
          },
          {
            q: 'هل يعمل دون إنترنت؟',
            a: 'بحسب الموقع، بعد تنزيل النموذج يعمل Ollama والنموذج على حاسوبك ولا تحتاج المحادثات إلى اتصال. لم تختبر PromptQuorum أيًّا من التطبيقين دون اتصال.',
          },
          {
            q: 'هل أنقل محادثاتي من Lite إلى Pro؟',
            a: 'نعم بحسب المطوّر: أنشئ نسخة احتياطية في Lite من الإعدادات ثم استعد الملف في Pro. وتشير سياسة الخصوصية إلى أن ملفات النسخ الاحتياطي غير مشفّرة.',
          },
          {
            q: 'هل أحتاج إلى Ollama؟',
            a: 'نعم. كلا التطبيقين نافذتا دردشة لخادم نماذج؛ يستخدم Lite خادم Ollama، ويستطيع Pro استخدام خوادم LM Studio وllama.cpp وvLLM أيضًا.',
          },
          {
            q: 'من يصنع RadostLLM؟',
            a: 'شركة RADOST IT j.d.o.o.، Ulica Nikole Tesle 17، 23000 زادار، كرواتيا، بحسب سياسة خصوصية المطوّر. ويذكر الموقع أن RadostLLM غير تابع لـ Ollama.',
          },
          {
            q: 'ما أحدث الإصدارات؟',
            a: 'Lite 1.2.0 حُدّث في 13 نوفمبر 2026، وPro 1.1.0 حُدّث في 3 ديسمبر 2026، بحسب بيانات استعلام Apple. جرى التحقق في 26 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'RadostLLM تطبيقان حُدّثا حديثًا يضعان، بحسب المطوّر، نافذة دردشة تحتفظ بالمحادثات على حاسوبك فوق Ollama، مع Lite مجاني وPro بـ 19.99 دولارًا. في المقابل يحتفظ Lite بمحادثة واحدة فقط، ويحتاج كلاهما إلى خادم نماذج يُثبَّت منفصلًا، ولم تُنشر شيفرة مصدرية ولا اختبار أداء، ولم يُختبر هنا أي ادعاء عن الخصوصية أو الموافقة أو السرعة. إن كنت تحتاج دردشة أساسية فجرّب Lite، ولا تشترِ Pro إلا حين تصبح الميزات الناقصة مهمة فعلًا.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[صفحة RadostLLM Lite](https://apps.apple.com/us/app/radostllm-lite/id6739212429) — الإصدار 1.2.0 والسعر والمتطلبات، جرى التحقق منها في 26 ديسمبر 2026.',
          '[صفحة RadostLLM Pro](https://apps.apple.com/us/app/radostllm-pro/id6828805924) — الإصدار 1.1.0 والسعر والمتطلبات، جرى التحقق منها في 26 ديسمبر 2026.',
          '[بيانات استعلام Apple عن Lite](https://itunes.apple.com/lookup?id=6739212429) و[عن Pro](https://itunes.apple.com/lookup?id=6828805924) — تواريخ الإصدار والملاحظات.',
          '[موقع RadostLLM](https://radostllm.radostit.com) — جدول المقارنة والأسئلة الشائعة وصفحة Pro.',
          '[سياسة خصوصية RadostLLM](https://radostllm.radostit.com/privacy) و[سياسة خصوصية المطوّر](https://radostit.com/privacy) — تدفق البيانات والمسؤول عنها.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة BoltAI](/ar/power-local-llm/boltai-review) — عميل ذكاء اصطناعي أصلي لـ macOS يدعم Ollama.',
          '[مراجعة Msty](/ar/power-local-llm/msty-review) — عميل مكتبي متعدد المزوّدين للنماذج المحلية والسحابية.',
          '[مراجعة Enchanted](/ar/power-local-llm/enchanted-review) — عميل Ollama أصلي بسيط لأجهزة Mac وiPhone.',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Easiest Desktop Apps',
    title: 'RadostLLM 评测:Lite 缺什么,Pro 要多少钱',
    seoTitle: 'RadostLLM 评测:Lite 免费,Pro 付费',
    intro: 'RadostLLM 是 Mac 和 Windows 上用于 Ollama 的聊天窗口,据开发者称分为两个独立应用:免费的 Lite 版和付费的 Pro 版。本评测依据 2026 年 12 月 26 日读取的两个 App Store 页面、开发者官网及其隐私政策;PromptQuorum 没有安装或运行这两个应用。',
    metaDescription: 'RadostLLM 是适用于 Mac 和 Windows 的 Ollama 聊天应用。Lite 免费但只保存一个对话;Pro 一次性 19.99 美元,增加保存对话、智能体模式和 MCP。',
    twitterDescription: 'RadostLLM 是适用于 Mac 和 Windows 的 Ollama 聊天应用。Lite 免费但只保存一个对话;Pro 一次性 19.99 美元,增加保存对话、智能体模式和 MCP。',
    audience: '想知道 RadostLLM Lite 缺少什么、Pro 要多少钱又增加了什么、两个版本能用哪些模型和服务器,以及哪些说法来源无法证实的读者。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'RadostLLM 评测',
    targetKeywords: [
      'radostllm 评测',
      'radostllm lite',
      'radostllm pro',
      'radostllm ollama',
      'radostllm mac',
      'radostllm.radostit.com',
      'ollama 聊天应用 mac',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**RadostLLM 是面向 Ollama 的两个独立本地 AI 聊天应用:Lite(版本 1.2.0,2026 年 11 月 13 日更新)免费,只保存一个对话;Pro(版本 1.1.0,2026 年 12 月 3 日更新)在美国 App Store 一次性收费 19.99 美元,增加保存对话、提示词库、附件、智能体模式和 MCP。** 两者都需要在你自己的电脑上运行 Ollama 之类的模型服务器,这里描述的所有行为都是开发者自己的说法。',
    quickAnswerTop: {
      zh: {
        question: 'RadostLLM Lite 和 Pro 有什么区别?',
        answer: '据开发者的对比表,Lite 免费,只保存一个带基础设置的对话;Pro 是一次性 19.99 美元的独立应用,可保存无限对话,并增加提示词库、模型管理器、附件、LM Studio、llama.cpp 和 vLLM 服务器、智能体模式、MCP 和 Quick Ask。Lite 的备份可以在 Pro 中恢复。',
        bullets: [
          'Lite 免费且无应用内购买;据开发者称,Pro 没有订阅。',
          '两者都需要单独运行 Ollama(Pro 也可用兼容 OpenAI 的服务器)。',
          'Pro 的智能体模式只能配合 Ollama,文件改动和命令默认等待你的批准。',
          '据其隐私政策,开发者是位于克罗地亚扎达尔的 RADOST IT j.d.o.o.。',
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
        label: '安装 RadostLLM 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'RadostLLM 是什么?',
        anchor: 'what-is-radostllm',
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
            text: 'RadostLLM 是 Mac 和 Windows 上与本地运行的模型聊天的窗口,以免费的 Lite 应用和 19.99 美元的 Pro 应用出售。',
          },
          {
            type: 'plain-terms',
            text: '你安装 Ollama、拉取一个模型,然后在 RadostLLM 中聊天;据开发者称,Lite 保存一个对话,Pro 补齐日常工作所需的一切。',
          },
        ],
        items: [
          '维护情况:据 Apple 的查询数据,Lite 1.2.0 于 2026 年 11 月 13 日更新,Pro 1.1.0 于 2026 年 12 月 3 日更新,Microsoft Store 页面显示 2026 年 12 月 4 日;不适用停止维护警告。',
          '价格:Lite 免费;Pro 在美国 App Store 一次性 19.99 美元,据开发者称无订阅;其他商店自行定价。',
          '要求:macOS 12 或更高(App Store)或 Windows 10 或 11(官网),据官网至少 8 GB 内存,并需单独运行 Ollama。',
          '开发者:隐私政策将 RADOST IT j.d.o.o.(Ulica Nikole Tesle 17,扎达尔,克罗地亚)列为数据控制者,因此显示克罗地亚国旗。',
          '依据:2026 年 12 月 26 日读取的两个 App Store 页面、开发者官网和政策,未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、运行或测评这两个应用。下文关于速度、质量和隐私的说法均为开发者自己的说法。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 RadostLLM 之前',
        content: '**Lite 只有一个对话,所以人们对聊天客户端的大部分期待都要在单独的 Pro 应用中花 19.99 美元,而且两者都不能自行运行模型。**',
        items: [
          '商店页面没有突出的一点:据开发者的[对比表](https://radostllm.radostit.com/#compare),Lite 只保存一个对话;保存对话、提示词库、附件、模型管理器以及 LM Studio、llama.cpp 或 vLLM 服务器都是 Pro 功能。',
          '已知限制:两个应用都需要单独运行的模型服务器,官网给出最低 8 GB、更好 16 GB 的内存;对话通过备份文件从 Lite 转到 Pro,据[隐私政策](https://radostllm.radostit.com/privacy),该文件不加密。',
          '需要留意:Pro 的智能体模式可以读取、搜索和编辑你选定文件夹中的文件并运行命令;据开发者称,除非你让某个对话自行应用更改,否则每次文件改动和命令都需你批准;若把应用指向其他服务器,你的消息会发到那里。',
          '替代方案:Mac 上的 [BoltAI](/zh/power-local-llm/boltai-review),Mac、Windows 和 Linux 上的 [Msty](/zh/power-local-llm/msty-review),或适用于 Mac 和 iPhone 的 [Enchanted](/zh/power-local-llm/enchanted-review)。',
          '本页的价值:把两个版本的价格和限制放在一篇评测里。',
        ],
        note: '读取于 2026 年 12 月 26 日;PromptQuorum 没有安装或测试这两个应用。',
      },
      overview: {
        id: 'what-is-radostllm',
        title: 'RadostLLM 是什么?',
        content: [
          '**据开发者称,RadostLLM 是一款桌面聊天应用,与你用 Ollama 运行的模型对话,并把聊天保存在你的电脑上。** 它以同一开发者的两个独立应用出售:RadostLLM Lite(版本 1.2.0,免费)和 RadostLLM Pro(版本 1.1.0,一次性 19.99 美元)。据更新说明,Lite 1.2.0 于 2026 年 11 月 13 日发布,是对 2025 年应用的重建,带来新设计和用 macOS 钥匙串加密的磁盘聊天记录。',
          '两者都发布在 Mac App Store 和 Microsoft Store 上,产品页 [radostllm.radostit.com](https://radostllm.radostit.com) 位于开发者网站 [radostit.com](https://radostit.com) 之下。官网声明 RadostLLM 并非 Ollama 出品,也与 Ollama 无关联。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**每个版本是单独的页面;Mac 版来自 Mac App Store,Windows 版来自 Microsoft Store。**',
        ],
        columns: [
          '版本',
          '获取方式',
        ],
        rows: [
          {
            '版本': 'Lite,Mac',
            '获取方式': '[Mac App Store 页面](https://apps.apple.com/us/app/radostllm-lite/id6739212429)(版本 1.2.0,免费,macOS 12 或更高)',
          },
          {
            '版本': 'Pro,Mac',
            '获取方式': '[Mac App Store 页面](https://apps.apple.com/us/app/radostllm-pro/id6828805924)(版本 1.1.0,19.99 美元,macOS 12 或更高)',
          },
          {
            '版本': 'Lite,Windows',
            '获取方式': '[Microsoft Store](https://apps.microsoft.com/detail/9NTMPK4RJGC7),据官网为 Windows 10 或 11',
          },
          {
            '版本': 'Pro,Windows',
            '获取方式': '[Microsoft Store](https://apps.microsoft.com/detail/9NFMP1HB8WNG),据官网为 Windows 10 或 11',
          },
          {
            '版本': '官网',
            '获取方式': '[radostllm.radostit.com](https://radostllm.radostit.com) 和 [Pro 页面](https://radostllm.radostit.com/pro)',
          },
          {
            '版本': '隐私政策',
            '获取方式': '[RadostLLM 隐私政策](https://radostllm.radostit.com/privacy),2026 年 10 月 30 日最后更新',
          },
        ],
        note: '评测版本:Lite 1.2.0(2026 年 11 月 13 日更新)和 Pro 1.1.0(2026 年 12 月 3 日更新),依据 Apple 的查询数据,是核查时开发者的最新更新;Microsoft Store 页面对两者都显示 2026 年 12 月 4 日,未记录 Windows 版本号。Apple 的数据给出的首次发布日期是 Lite 为 2025 年 1 月 4 日,Pro 为 2026 年 11 月 30 日。各商店自行定价,你所在地区的价格可能不同。PromptQuorum 没有安装这两个应用。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**来源给出了操作系统、8 GB 内存和单独的模型服务器,但没有芯片或存储数字。**',
        ],
        columns: [
          '项目',
          '来源所述',
        ],
        rows: [
          {
            '项目': 'Mac',
            '来源所述': '据两个 App Store 页面,macOS 12 或更高',
          },
          {
            '项目': 'Windows',
            '来源所述': '据官网,Windows 10 或 11',
          },
          {
            '项目': '内存',
            '来源所述': '据官网常见问题,至少 8 GB,16 GB 更好',
          },
          {
            '项目': '模型服务器',
            '来源所述': 'Ollama(免费,来自 ollama.com);Pro 还支持 LM Studio、llama.cpp 和 vLLM',
          },
          {
            '项目': '模型',
            '来源所述': 'Ollama 能运行的任何模型;Pro 中的图片附件需要视觉模型',
          },
          {
            '项目': '价格',
            '来源所述': 'Lite 免费;Pro 一次性 19.99 美元,据开发者称无订阅',
          },
        ],
        note: '未公布存储或芯片的最低要求,速度取决于模型和你的电脑。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下内容均来自商店页面或开发者官网;均未经测试,且大多属于 Pro。**',
        ],
        items: [
          '**Lite。** 与任意 Ollama 模型的流式聊天和停止按钮,带代码高亮的 Markdown 回答,模型选择和服务器状态,temperature、top K 和 top P 设置,入门指南和聊天备份。',
          '**Pro 的聊天。** 带搜索、文件夹和标签的无限保存对话,每个对话独立的模型和系统提示词,带变量的提示词库,可按模型保存为预设的全部 Ollama 选项,以及导出为 Markdown、PDF 或 JSON。',
          '**Pro 的模型。** 本机或局域网上的 Ollama,另有 LM Studio、llama.cpp 和 vLLM 服务器;可下载、删除、复制和卸载的模型管理器;两个模型并排对比。',
          '**Pro 的文档。** 文本、代码和 PDF 附件,供视觉模型使用的图片,以及由 Ollama 嵌入模型在你电脑上建立索引的知识文件夹,回答下方显示来源。',
          '**Pro 的智能体模式和 MCP。** 配合 Ollama,模型可读取、搜索和编辑选定文件夹中的文件、查看 git 状态并运行命令;MCP 服务器可由命令启动或通过 HTTP 访问,每次工具调用都等待你的点击。',
          '**Pro 的附加功能。** 全局快捷键的 Quick Ask,以及 macOS 上的 Touch ID 锁。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据隐私政策,两个应用都不收集数据,没有账户、分析、广告网络和崩溃报告,只把消息发到设置中指定的模型服务器,默认是你自己电脑上 localhost:11434 的 Ollama。** 如果你填入其他服务器,例如网络中别处的 Ollama,或 Pro 中的 LM Studio、llama.cpp 或 vLLM 服务器,你的消息和附件就会发往该服务器。',
          '据隐私政策,对话和设置保存在应用文件夹中,用 macOS 钥匙串或 Windows 数据保护加密,而备份和导出是你自己保存的文件,不加密。官网使用开发者自己的无 Cookie 统计,仅在你接受 Cookie 时才使用 Google Analytics。开发者的[通用隐私政策](https://radostit.com/privacy)将 RADOST IT j.d.o.o.(Ulica Nikole Tesle 17,23000 扎达尔,克罗地亚)列为数据控制者。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是开发者的说法,不是审计结果。PromptQuorum 没有检查网络流量或源代码。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**已在运行 Ollama 的 Mac 和 Windows 用户**,想要一个简单的聊天窗口;如果一次一个对话就够,Lite 足矣。',
          '**想要保存对话、提示词和附件的人**,并且更喜欢一次性付费而不是订阅;Pro 就是为此准备的。',
          '**想在某个文件夹或 git 仓库上使用本地模型的开发者**,希望每项改动都经过批准,使用 Pro 的智能体模式配合 Ollama。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**质量和速度。** 开发者没有公布基准测试,PromptQuorum 也没有运行任务。',
          '**隐私和批准方面的说法。** 没有任何内容离开电脑、聊天已加密、每项改动和工具调用都等待批准,这些都没有对照代码或流量核实。',
          '**Windows 版。** 只读取了 Microsoft Store 页面和官网,没有进一步检查 Windows 应用。',
          '**源代码和许可。** 没有找到仓库或开源许可;这些应用看起来是闭源的。',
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
            '应用': '[BoltAI](/zh/power-local-llm/boltai-review)',
            '平台': 'Mac',
            '价格 / 许可': '免费增值,闭源',
            '主要区别': '支持 Ollama 的原生 macOS AI 客户端',
          },
          {
            '应用': '[Msty](/zh/power-local-llm/msty-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费增值,闭源',
            '主要区别': '支持本地和云端模型的多提供商桌面客户端',
          },
          {
            '应用': '[Enchanted](/zh/power-local-llm/enchanted-review)',
            '平台': 'Mac、iPhone',
            '价格 / 许可': '免费,Apache 2.0',
            '主要区别': '面向 Apple 设备的极简原生 Ollama 客户端',
          },
        ],
        note: '竞品信息经常变化;请在各应用页面上确认当前价格和平台。以上应用均未与 RadostLLM 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'RadostLLM 免费吗?',
            a: '据其页面,RadostLLM Lite 免费且无应用内购买。RadostLLM Pro 是单独的付费应用,在美国 App Store 一次性 19.99 美元,据开发者称无订阅。',
          },
          {
            q: '没有网络能用吗?',
            a: '据官网,下载模型后,Ollama 和模型在你的电脑上运行,聊天不需要联网。PromptQuorum 没有离线测试过这两个应用。',
          },
          {
            q: '可以把 Lite 的对话转到 Pro 吗?',
            a: '可以,据开发者称:在 Lite 的设置中备份,再在 Pro 中恢复该文件。隐私政策指出备份文件不加密。',
          },
          {
            q: '需要 Ollama 吗?',
            a: '需要。两个应用都是模型服务器的聊天窗口;Lite 使用 Ollama,Pro 还可使用 LM Studio、llama.cpp 和 vLLM 服务器。',
          },
          {
            q: '谁开发的?',
            a: '据开发者的隐私政策,是 RADOST IT j.d.o.o.,Ulica Nikole Tesle 17,23000 扎达尔,克罗地亚。官网称 RadostLLM 与 Ollama 无关联。',
          },
          {
            q: '最新版本是哪个?',
            a: '据 Apple 的查询数据,Lite 为 2026 年 11 月 13 日更新的 1.2.0,Pro 为 2026 年 12 月 3 日更新的 1.1.0。核查日期为 2026 年 12 月 26 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'RadostLLM 是一对近期更新过的应用,据开发者称,它在 Ollama 之上提供一个把聊天保存在你电脑上的聊天窗口,有免费的 Lite 和 19.99 美元的 Pro。但 Lite 只保存一个对话,两者都需要另外安装模型服务器,没有公布源代码或基准测试,隐私、批准和速度方面的说法在此都未经测试。如果只需要基础聊天,先试 Lite;等缺少的功能真正有用时再买 Pro。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[RadostLLM Lite 页面](https://apps.apple.com/us/app/radostllm-lite/id6739212429) — 版本 1.2.0、价格和要求,核查于 2026 年 12 月 26 日。',
          '[RadostLLM Pro 页面](https://apps.apple.com/us/app/radostllm-pro/id6828805924) — 版本 1.1.0、价格和要求,核查于 2026 年 12 月 26 日。',
          '[Apple 关于 Lite 的查询数据](https://itunes.apple.com/lookup?id=6739212429)和[关于 Pro 的数据](https://itunes.apple.com/lookup?id=6828805924) — 发布日期和说明。',
          '[RadostLLM 官网](https://radostllm.radostit.com) — 对比表、常见问题和 Pro 页面。',
          '[RadostLLM 隐私政策](https://radostllm.radostit.com/privacy)和[开发者隐私政策](https://radostit.com/privacy) — 数据流向和控制者。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[BoltAI 评测](/zh/power-local-llm/boltai-review) — 支持 Ollama 的原生 macOS AI 客户端。',
          '[Msty 评测](/zh/power-local-llm/msty-review) — 支持本地和云端模型的多提供商桌面客户端。',
          '[Enchanted 评测](/zh/power-local-llm/enchanted-review) — 适用于 Mac 和 iPhone 的极简原生 Ollama 客户端。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-26',
    dateModified: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Easiest Desktop Apps',
    title: 'RadostLLM 리뷰: Lite에 없는 기능과 Pro 가격',
    seoTitle: 'RadostLLM 리뷰: Lite 무료, Pro 유료 차이',
    intro: 'RadostLLM은 제작사에 따르면 Mac과 Windows에서 Ollama를 쓰기 위한 채팅 창으로, 무료 Lite와 유료 Pro라는 별개의 두 앱으로 나옵니다. 이 리뷰는 2026년 12월 26일에 확인한 두 앱스토어 소개, 제작사 공식 사이트, 개인정보 처리방침을 바탕으로 하며, PromptQuorum은 두 앱 모두 설치하거나 실행하지 않았습니다.',
    metaDescription: 'RadostLLM은 Mac·Windows용 Ollama 채팅 앱입니다. Lite는 무료지만 대화 1개만 유지하고, Pro는 ₩33,000 한 번으로 저장 채팅, 에이전트, MCP를 더합니다.',
    twitterDescription: 'RadostLLM은 Mac·Windows용 Ollama 채팅 앱입니다. Lite는 무료지만 대화 1개만 유지하고, Pro는 ₩33,000 한 번으로 저장 채팅, 에이전트, MCP를 더합니다.',
    audience: 'RadostLLM Lite에 없는 기능, Pro의 가격과 추가 기능, 각 에디션이 쓸 수 있는 모델과 서버, 출처로 확인되지 않는 내용을 알고 싶은 분.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'RadostLLM 리뷰',
    targetKeywords: [
      'radostllm 리뷰',
      'radostllm lite',
      'radostllm pro',
      'radostllm ollama',
      'radostllm mac',
      'radostllm.radostit.com',
      'ollama 채팅 앱 mac',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows PC',
    ],
    leadAnswerBlock: '**RadostLLM은 Ollama용 별개의 로컬 AI 채팅 앱 두 개입니다. Lite(버전 1.2.0, 2026년 11월 13일 업데이트)는 무료이고 대화 하나만 유지하며, Pro(버전 1.1.0, 2026년 12월 3일 업데이트)는 한국 앱스토어에서 한 번 ₩33,000으로 저장 채팅, 프롬프트 라이브러리, 첨부, 에이전트 모드, MCP를 더합니다.** 둘 다 내 컴퓨터에서 Ollama 같은 모델 서버를 따로 실행해야 하며, 여기에 적은 동작은 모두 제작사 자신의 설명입니다.',
    quickAnswerTop: {
      ko: {
        question: 'RadostLLM Lite와 Pro는 무엇이 다른가요?',
        answer: '제작사의 비교표에 따르면 Lite는 무료이고 기본 설정으로 채팅 하나만 유지하며, Pro는 한 번 ₩33,000인 별도 앱으로 채팅을 무제한 저장하고 프롬프트 라이브러리, 모델 관리자, 첨부, LM Studio·llama.cpp·vLLM 서버, 에이전트 모드, MCP, Quick Ask를 더합니다. Lite의 백업은 Pro에서 복원할 수 있습니다.',
        bullets: [
          'Lite는 무료이며 인앱 구매가 없고, Pro는 제작사에 따르면 구독이 없습니다.',
          '둘 다 따로 실행하는 Ollama(Pro는 OpenAI 호환 서버도 가능)가 필요합니다.',
          'Pro의 에이전트 모드는 Ollama에서만 동작하며, 파일 변경과 명령은 기본적으로 승인을 기다립니다.',
          '개인정보 처리방침에 따르면 제작사는 크로아티아 자다르의 RADOST IT j.d.o.o.입니다.',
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
        label: 'RadostLLM을 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'RadostLLM이란?',
        anchor: 'what-is-radostllm',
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
            text: 'RadostLLM은 Mac과 Windows에서 로컬로 실행하는 모델과 채팅하는 창으로, 무료 Lite 앱과 ₩33,000인 Pro 앱으로 판매됩니다.',
          },
          {
            type: 'plain-terms',
            text: 'Ollama를 설치하고 모델을 받아 RadostLLM에서 채팅합니다. 제작사에 따르면 Lite는 대화 하나, Pro는 일상 업무에 필요한 기능을 모두 갖춥니다.',
          },
        ],
        items: [
          '유지보수: Apple 조회 데이터에 따르면 Lite 1.2.0은 2026년 11월 13일, Pro 1.1.0은 2026년 12월 3일에 업데이트되었고, Microsoft Store 페이지는 2026년 12월 4일을 표시합니다. 방치 경고는 해당되지 않습니다.',
          '가격: Lite는 무료이고 Pro는 한국 앱스토어에서 한 번 ₩33,000이며, 제작사에 따르면 구독은 없습니다. 다른 스토어는 자체 가격을 정합니다.',
          '요구 사항: macOS 12 이상(앱스토어) 또는 Windows 10·11(공식 사이트), 사이트 기준 8 GB 이상의 메모리, 따로 실행하는 Ollama.',
          '제작사: 개인정보 처리방침이 데이터 관리자로 밝힌 RADOST IT j.d.o.o.(Ulica Nikole Tesle 17, 자다르, 크로아티아)이며, 이에 따라 크로아티아 국기를 표시합니다.',
          '근거: 2026년 12월 26일에 확인한 두 앱스토어 소개, 제작사 사이트와 방침이며 직접 시험은 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 두 앱 모두 설치, 실행, 측정하지 않았습니다. 아래의 속도, 품질, 개인정보에 관한 내용은 제작사 자신의 설명입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'RadostLLM을 설치하기 전에',
        content: '**Lite는 대화 하나만 유지하는 앱이라 채팅 클라이언트에 기대하는 기능 대부분은 별도 Pro 앱에서 ₩33,000이 들며, 둘 다 모델을 스스로 실행하지 않습니다.**',
        items: [
          '스토어 소개가 앞세우지 않는 점: 제작사의 [비교표](https://radostllm.radostit.com/#compare)에 따르면 Lite는 채팅 하나만 유지하며, 저장 채팅, 프롬프트 라이브러리, 첨부, 모델 관리자, LM Studio·llama.cpp·vLLM 서버는 Pro 기능입니다.',
          '알려진 한계: 두 앱 모두 따로 실행하는 모델 서버가 필요하고, 사이트는 최소 8 GB, 권장 16 GB의 메모리를 안내합니다. 채팅은 백업 파일로 Lite에서 Pro로 옮기는데, [개인정보 처리방침](https://radostllm.radostit.com/privacy)에 따르면 이 파일은 암호화되지 않습니다.',
          '주의할 점: Pro의 에이전트 모드는 선택한 폴더의 파일을 읽고 검색하고 편집하며 명령을 실행할 수 있습니다. 제작사에 따르면 채팅이 변경을 스스로 적용하도록 허용하지 않는 한 모든 파일 변경과 명령을 승인해야 하며, 다른 서버를 지정하면 메시지가 그 서버로 갑니다.',
          '대안: Mac의 [BoltAI](/ko/power-local-llm/boltai-review), Mac·Windows·Linux의 [Msty](/ko/power-local-llm/msty-review), Mac과 iPhone용 [Enchanted](/ko/power-local-llm/enchanted-review).',
          '이 페이지가 더하는 것: 두 에디션의 가격과 한계를 하나의 리뷰에 담았습니다.',
        ],
        note: '2026년 12월 26일에 확인했으며, PromptQuorum은 두 앱 모두 설치하거나 시험하지 않았습니다.',
      },
      overview: {
        id: 'what-is-radostllm',
        title: 'RadostLLM이란?',
        content: [
          '**RadostLLM은 제작사에 따르면 Ollama로 실행하는 모델과 대화하고 채팅을 내 컴퓨터에 보관하는 데스크톱 채팅 앱입니다.** 같은 개발사의 별개 앱 두 개로 판매되며, RadostLLM Lite(버전 1.2.0, 무료)와 RadostLLM Pro(버전 1.1.0, 한국 앱스토어에서 한 번 ₩33,000)가 있습니다. 릴리스 노트에 따르면 Lite 1.2.0은 2025년 앱을 새로 만든 것으로 2026년 11월 13일에 나왔고, 새 디자인과 macOS 키체인으로 암호화되는 디스크 채팅이 포함됩니다.',
          '둘 다 Mac App Store와 Microsoft Store에 공개되며, 제품 사이트 [radostllm.radostit.com](https://radostllm.radostit.com)은 개발사 사이트 [radostit.com](https://radostit.com) 아래에 있습니다. 사이트는 RadostLLM이 Ollama가 만든 것도, Ollama와 제휴한 것도 아니라고 밝힙니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**에디션마다 소개 페이지가 따로 있으며, Mac 버전은 Mac App Store, Windows 버전은 Microsoft Store에서 받습니다.**',
        ],
        columns: [
          '에디션',
          '입수 방법',
        ],
        rows: [
          {
            '에디션': 'Lite, Mac',
            '입수 방법': '[Mac App Store 소개](https://apps.apple.com/kr/app/radostllm-lite/id6739212429)(버전 1.2.0, 무료, macOS 12 이상)',
          },
          {
            '에디션': 'Pro, Mac',
            '입수 방법': '[Mac App Store 소개](https://apps.apple.com/kr/app/radostllm-pro/id6828805924)(버전 1.1.0, ₩33,000, macOS 12 이상)',
          },
          {
            '에디션': 'Lite, Windows',
            '입수 방법': '[Microsoft Store](https://apps.microsoft.com/detail/9NTMPK4RJGC7), 사이트 기준 Windows 10·11',
          },
          {
            '에디션': 'Pro, Windows',
            '입수 방법': '[Microsoft Store](https://apps.microsoft.com/detail/9NFMP1HB8WNG), 사이트 기준 Windows 10·11',
          },
          {
            '에디션': '공식 사이트',
            '입수 방법': '[radostllm.radostit.com](https://radostllm.radostit.com)과 [Pro 페이지](https://radostllm.radostit.com/pro)',
          },
          {
            '에디션': '개인정보 처리방침',
            '입수 방법': '[RadostLLM 개인정보 처리방침](https://radostllm.radostit.com/privacy), 2026년 10월 30일 최종 갱신',
          },
        ],
        note: '확인한 버전: Lite 1.2.0(2026년 11월 13일 업데이트)과 Pro 1.1.0(2026년 12월 3일 업데이트). Apple 조회 데이터에 따른 것으로 확인 시점의 최신 업데이트입니다. Microsoft Store 페이지는 둘 다 2026년 12월 4일을 표시하며 Windows 버전 번호는 기록하지 않았습니다. Apple 데이터상 최초 출시일은 Lite가 2025년 1월 4일, Pro가 2026년 11월 30일입니다. 가격은 스토어마다 정해지므로 지역에 따라 다를 수 있습니다. PromptQuorum은 두 앱 모두 설치하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**출처에는 운영체제, 8 GB 메모리, 별도 모델 서버가 나오지만 칩이나 저장 공간 수치는 없습니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'Mac',
            '출처의 설명': '두 앱스토어 소개 기준 macOS 12 이상',
          },
          {
            '항목': 'Windows',
            '출처의 설명': '사이트 기준 Windows 10 또는 11',
          },
          {
            '항목': '메모리',
            '출처의 설명': '사이트 FAQ 기준 최소 8 GB, 16 GB 권장',
          },
          {
            '항목': '모델 서버',
            '출처의 설명': 'Ollama(무료, ollama.com). Pro는 LM Studio, llama.cpp, vLLM도 지원',
          },
          {
            '항목': '모델',
            '출처의 설명': 'Ollama가 실행할 수 있는 모든 모델. Pro의 이미지 첨부에는 비전 모델 필요',
          },
          {
            '항목': '가격',
            '출처의 설명': 'Lite 무료. Pro는 한 번 ₩33,000이며 제작사에 따르면 구독 없음',
          },
        ],
        note: '저장 공간이나 칩의 최소 사양은 공개되어 있지 않으며, 속도는 모델과 컴퓨터에 따라 달라집니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래는 모두 스토어 소개나 제작사 사이트에 근거한 내용이며 시험하지 않았고, 대부분 Pro 기능입니다.**',
        ],
        items: [
          '**Lite.** 모든 Ollama 모델과의 스트리밍 채팅과 중지 버튼, 코드 강조가 있는 Markdown 답변, 모델 선택과 서버 상태, temperature·top K·top P 설정, 시작 가이드, 채팅 백업.',
          '**Pro 채팅.** 검색, 폴더, 태그가 있는 무제한 저장 채팅, 채팅별 모델과 시스템 프롬프트, 변수가 있는 프롬프트 라이브러리, 모델별 프리셋으로 저장되는 모든 Ollama 옵션, Markdown·PDF·JSON 내보내기.',
          '**Pro 모델.** 이 컴퓨터나 네트워크의 Ollama와 LM Studio·llama.cpp·vLLM 서버, 다운로드·삭제·복사·언로드가 가능한 모델 관리자, 두 모델을 나란히 비교.',
          '**Pro 문서.** 텍스트·코드·PDF 첨부, 비전 모델용 이미지, Ollama 임베딩 모델이 내 컴퓨터에서 색인하는 지식 폴더와 답변 아래의 출처 표시.',
          '**Pro 에이전트 모드와 MCP.** Ollama와 함께 쓰면 모델이 선택한 폴더의 파일을 읽고 검색하고 편집하며 git 상태를 확인하고 명령을 실행할 수 있습니다. MCP 서버는 명령으로 시작하거나 HTTP로 연결하며, 도구를 호출할 때마다 클릭을 기다립니다.',
          '**Pro 추가 기능.** 전역 단축키 Quick Ask와 macOS의 Touch ID 잠금.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**개인정보 처리방침에 따르면 두 앱 모두 데이터를 수집하지 않고, 계정, 분석, 광고 네트워크, 충돌 보고가 없으며, 메시지는 설정에서 지정한 모델 서버(기본값은 내 컴퓨터의 localhost:11434에 있는 Ollama)로만 보냅니다.** 네트워크의 다른 Ollama나 Pro의 LM Studio·llama.cpp·vLLM 서버처럼 다른 서버를 입력하면 메시지와 첨부가 그 서버로 갑니다.',
          '개인정보 처리방침에 따르면 채팅과 설정은 앱 폴더에 저장되며 macOS 키체인이나 Windows 데이터 보호로 암호화됩니다. 반면 백업과 내보내기는 직접 저장하는 파일이라 암호화되지 않습니다. 사이트는 제작사 자체의 쿠키 없는 통계를 쓰고, 쿠키를 수락한 경우에만 Google Analytics를 씁니다. 개발사의 [일반 개인정보 처리방침](https://radostit.com/privacy)은 RADOST IT j.d.o.o.(Ulica Nikole Tesle 17, 23000 자다르, 크로아티아)를 데이터 관리자로 밝힙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 제작사의 설명이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽이나 소스 코드를 검사하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**이미 Ollama를 쓰는 Mac·Windows 사용자**로 단순한 채팅 창을 원하는 분. 한 번에 대화 하나면 충분하다면 Lite로 족합니다.',
          '**저장 채팅, 프롬프트, 첨부를 원하는 분**으로 구독보다 한 번 결제를 선호하는 분. 그런 분을 위한 에디션이 Pro입니다.',
          '**폴더나 git 저장소에 로컬 모델을 쓰고 싶은 개발자**로 모든 변경을 승인하고 싶은 분. Pro의 에이전트 모드와 Ollama를 씁니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**품질과 속도.** 제작사는 벤치마크를 공개하지 않았고 PromptQuorum도 작업을 실행하지 않았습니다.',
          '**개인정보와 승인 주장.** 아무것도 컴퓨터 밖으로 나가지 않는다는 점, 채팅이 암호화된다는 점, 모든 변경과 도구 호출이 승인을 기다린다는 점은 코드나 트래픽과 대조하지 않았습니다.',
          '**Windows 에디션.** Microsoft Store 페이지와 사이트만 읽었으며 Windows 앱은 더 살펴보지 않았습니다.',
          '**소스 코드와 라이선스.** 저장소나 오픈소스 라이선스를 찾지 못했으며 앱은 비공개 소스로 보입니다.',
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
            '앱': '[BoltAI](/ko/power-local-llm/boltai-review)',
            '플랫폼': 'Mac',
            '가격 / 라이선스': '프리미엄, 비공개 소스',
            '핵심 차이': 'Ollama를 지원하는 네이티브 macOS AI 클라이언트',
          },
          {
            '앱': '[Msty](/ko/power-local-llm/msty-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '프리미엄, 비공개 소스',
            '핵심 차이': '로컬과 클라우드 모델을 쓰는 다중 제공자 데스크톱 클라이언트',
          },
          {
            '앱': '[Enchanted](/ko/power-local-llm/enchanted-review)',
            '플랫폼': 'Mac, iPhone',
            '가격 / 라이선스': '무료, Apache 2.0',
            '핵심 차이': 'Apple 기기용 미니멀한 네이티브 Ollama 클라이언트',
          },
        ],
        note: '경쟁 앱 정보는 자주 바뀌므로 가격과 플랫폼은 각 앱의 소개에서 확인하세요. 어느 것도 RadostLLM과 비교 시험하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'RadostLLM은 무료인가요?',
            a: 'RadostLLM Lite는 소개 기준으로 무료이며 인앱 구매가 없습니다. RadostLLM Pro는 별도의 유료 앱으로 한국 앱스토어에서 한 번 ₩33,000이며, 제작사에 따르면 구독은 없습니다.',
          },
          {
            q: '인터넷 없이 작동하나요?',
            a: '사이트에 따르면 모델을 내려받은 뒤에는 Ollama와 모델이 내 컴퓨터에서 실행되어 채팅에 연결이 필요 없습니다. PromptQuorum은 두 앱 모두 오프라인에서 시험하지 않았습니다.',
          },
          {
            q: 'Lite의 채팅을 Pro로 옮길 수 있나요?',
            a: '제작사에 따르면 가능합니다. Lite 설정에서 백업하고 그 파일을 Pro에서 복원하세요. 개인정보 처리방침은 백업 파일이 암호화되지 않는다고 밝힙니다.',
          },
          {
            q: 'Ollama가 필요한가요?',
            a: '네. 두 앱 모두 모델 서버용 채팅 창입니다. Lite는 Ollama를 쓰고, Pro는 LM Studio·llama.cpp·vLLM 서버도 쓸 수 있습니다.',
          },
          {
            q: '누가 만들었나요?',
            a: '개발사의 개인정보 처리방침에 따르면 RADOST IT j.d.o.o.(Ulica Nikole Tesle 17, 23000 자다르, 크로아티아)입니다. 사이트는 RadostLLM이 Ollama와 무관하다고 밝힙니다.',
          },
          {
            q: '최신 버전은 무엇인가요?',
            a: 'Apple 조회 데이터상 2026년 11월 13일에 업데이트된 Lite 1.2.0과 2026년 12월 3일에 업데이트된 Pro 1.1.0입니다. 2026년 12월 26일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'RadostLLM은 제작사에 따르면 채팅을 내 컴퓨터에 보관하는 채팅 창을 Ollama 위에 올린, 최근 업데이트된 앱 두 개이며 무료 Lite와 ₩33,000인 Pro로 나뉩니다. 반면 Lite는 채팅 하나만 유지하고, 둘 다 모델 서버를 따로 설치해야 하며, 소스 코드와 벤치마크가 공개되지 않았고, 개인정보·승인·속도 주장은 여기서 시험하지 않았습니다. 기본 채팅만 필요하면 Lite를 써 보고, 빠진 기능이 정말 필요해졌을 때 Pro를 구매하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[RadostLLM Lite 소개](https://apps.apple.com/kr/app/radostllm-lite/id6739212429) — 버전 1.2.0, 가격, 요구 사항. 2026년 12월 26일 확인.',
          '[RadostLLM Pro 소개](https://apps.apple.com/kr/app/radostllm-pro/id6828805924) — 버전 1.1.0, 가격, 요구 사항. 2026년 12월 26일 확인.',
          '[Lite에 대한 Apple 조회 데이터](https://itunes.apple.com/lookup?id=6739212429)와 [Pro에 대한 데이터](https://itunes.apple.com/lookup?id=6828805924) — 출시일과 노트.',
          '[RadostLLM 공식 사이트](https://radostllm.radostit.com) — 비교표, FAQ, Pro 페이지.',
          '[RadostLLM 개인정보 처리방침](https://radostllm.radostit.com/privacy)과 [개발사 개인정보 처리방침](https://radostit.com/privacy) — 데이터 흐름과 관리자.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[BoltAI 리뷰](/ko/power-local-llm/boltai-review) — Ollama를 지원하는 네이티브 macOS AI 클라이언트.',
          '[Msty 리뷰](/ko/power-local-llm/msty-review) — 로컬과 클라우드 모델을 쓰는 다중 제공자 데스크톱 클라이언트.',
          '[Enchanted 리뷰](/ko/power-local-llm/enchanted-review) — Mac과 iPhone용 미니멀한 네이티브 Ollama 클라이언트.',
        ],
      },
    },
  },
}
