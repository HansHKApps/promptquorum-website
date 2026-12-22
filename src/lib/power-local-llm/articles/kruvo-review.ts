// Kruvo Review: A Desktop AI Coworker That Asks Before It Acts
// Slug: kruvo-review
// Companion to: coil-review, open-interpreter-review, agent-zero-review, openwork-review, rowboat-review
// Sources: kruvo.ai (home, download, changelog, pricing, privacy, terms, docs, security, extension, evolution, use cases) and the
// official release repository github.com/pvaz/kruvo-releases (releases, tags, README, latest.json), all read 2026-12-22 — no
// hands-on testing. Version note: the download page, changelog, home page and GitHub "Latest" show 0.3.16 (2026-11-13; Linux
// packages 2026-11-14), which is the latest upstream update. Prices are the site's euro prices (no storefront); geo-translation applied.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/kruvo-review-hero-en.webp',
    title: 'Kruvo Review: A Desktop AI Coworker That Asks Before It Acts',
    seoTitle: 'Kruvo Review: Desktop AI Coworker for Windows, Mac, Linux',
    intro: 'Kruvo is a Windows, macOS and Linux desktop app from BexoCORP that, per its own pages, works in a folder you choose with your own model provider key or Ollama, connects to tools such as GitHub, Slack and Gmail, and asks for approval before sensitive actions. This review reads the maker\'s website, release notes and GitHub release repository (read on 22 December 2026), covers version 0.3.16 with its Linux packages and teams of coworkers, and lists what the sources leave unconfirmed. PromptQuorum has not installed or tested the app.',
    metaDescription: 'Kruvo review: Windows, macOS and Linux AI coworker that works in your folder with your own API key or Ollama and asks first. Price, needs, open questions.',
    twitterDescription: 'Kruvo review: a local-first desktop AI coworker for Windows, macOS and Linux with approval rules. Requirements, plans, version 0.3.16 and what is unconfirmed.',
    audience: 'Windows, Mac and Linux users who want to know what Kruvo needs, what it costs, where their data goes, how its approval rules work and which statements the sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kruvo review',
    targetKeywords: [
      'kruvo review',
      'local-first ai coworker',
      'desktop ai agent windows macos linux',
      'ai agent with approval rules',
      'kruvo ollama api key',
      'bexocorp kruvo'
    ],
    current_hardware_mentioned: [
      'Windows PC, Mac (macOS 13.5+) or Linux x86_64 PC'
    ],
    leadAnswerBlock: '**Kruvo (0.3.16, 13 November 2026) is a free-to-start, closed-source Windows, macOS and Linux desktop app that, per its maker, works in a chosen folder with your own provider key or Ollama and asks before sensitive actions.** All behavior and privacy statements are the maker\'s; PromptQuorum has not tested it.',
    quickAnswerTop: {
      en: {
        question: 'What do I need to run Kruvo?',
        answer: 'A 64-bit Windows 10 22H2 or Windows 11 PC, a Mac on macOS 13.5 or newer, or an x86_64 Linux PC (glibc 2.35+ and WebKitGTK 4.1), plus a model: a supported provider API key or Ollama on suitable hardware. Model costs are separate.',
        bullets: [
          'Per the maker, approval cards show the tool, target and reason, and hard-floor actions need a human decision.',
          'Computer use (supervised Chrome or Edge, authorised Windows apps) is off by default and needs consent per site or app.',
          'Work mode runs in a folder with tools; Chat mode answers without them.',
          'Scheduled local automations and Telegram or Slack requests work only while Kruvo is running.'
        ],
        updatedDate: '2026-12'
      }
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer'
      },
      {
        label: 'What Is Kruvo?',
        anchor: 'what-is-kruvo'
      },
      {
        label: 'Get It',
        anchor: 'get-it'
      },
      {
        label: 'What You Need',
        anchor: 'requirements'
      },
      {
        label: 'Pricing',
        anchor: 'pricing'
      },
      {
        label: 'Features Confirmed by the Sources',
        anchor: 'key-features'
      },
      {
        label: 'Privacy and Data Flow',
        anchor: 'privacy'
      },
      {
        label: 'Who Should Use It',
        anchor: 'who-should-use'
      },
      {
        label: 'What the Sources Leave Open',
        anchor: 'who-should-not-use'
      },
      {
        label: 'Competitors and Alternatives',
        anchor: 'vs-alternatives'
      },
      {
        label: 'Frequently Asked Questions',
        anchor: 'faq'
      },
      {
        label: 'Verdict',
        anchor: 'verdict'
      },
      {
        label: 'Sources',
        anchor: 'sources'
      },
      {
        label: 'Related Reading',
        anchor: 'related-reading'
      }
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Kruvo is a Windows, macOS and Linux desktop app that lets a model you choose work in a folder and in connected tools, with approval rules and a local audit trail.'
          },
          {
            type: 'plain-terms',
            text: 'You give Kruvo a task and a folder, it uses your API key or an Ollama model to do the work, and it stops to ask you before anything sensitive.'
          }
        ],
        items: [
          'Maintenance: GitHub shows releases from 0.3.0 on 18 September to 0.3.16 on 13 November 2026 (Linux packages added 14 November), 38 days before PromptQuorum read the pages on 22 December 2026, so no stale-project warning applies.',
          'License: closed source; the release repository says the product source is kept in a private repository.',
          'Versions: the download page, changelog, home page and GitHub "Latest" release all list 0.3.16; the site\'s screenshots and computer-use guide refer to a 0.3.4 app.',
          'Signing: Windows installers are not code-signed, Mac builds are not notarised and Linux packages are not GPG-signed; SHA-256 checksums are published.',
          'Basis: the maker\'s site, release notes and GitHub, read on 22 December 2026, with no hands-on testing.'
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, tested or benchmarked Kruvo. Behavior, security and privacy statements below are the maker\'s own.'
          }
        ]
      },
      overview: {
        id: 'what-is-kruvo',
        title: 'What Is Kruvo?',
        content: [
          '**Kruvo is a desktop "AI coworker": an app that uses the model you choose to work with a selected folder and connected tools, and shows its proposed actions for your approval.** The site describes it as local-first AI work governed by you and states that it is part of BexoCORP. The changelog lists version 0.3.0 (18 September 2026) as the release where the product became Kruvo.',
          'Work mode runs in a folder with files, terminal and connectors; Chat mode answers without tools. The app also offers projects with their own folders, a personal task list, local memory, built-in local coworkers (specialist personas) and an interface in eight languages. Local work does not require a Kruvo account. Version 0.3.16 (13 November 2026) adds several coworkers per computer, teams with managers up to four levels deep and, for computers signed in to the same Kruvo account, plans that spread steps across those computers after you approve them.'
        ]
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Kruvo is a direct download from its own website for Windows, macOS and Linux; the same files are on GitHub Releases.**'
        ],
        columns: [
          'Channel',
          'Link'
        ],
        rows: [
          {
            Channel: 'Windows 10 22H2 / 11 (.exe, .msi)',
            Link: '[Download page](https://kruvo.ai/download)'
          },
          {
            Channel: 'macOS 13.5+ (Apple Silicon, Intel)',
            Link: '[Download page](https://kruvo.ai/download)'
          },
          {
            Channel: 'Linux x86_64 (.AppImage, .deb, .rpm)',
            Link: '[Download page](https://kruvo.ai/download)'
          },
          {
            Channel: 'Website',
            Link: '[kruvo.ai](https://kruvo.ai)'
          },
          {
            Channel: 'Privacy policy',
            Link: '[kruvo.ai/privacy](https://kruvo.ai/privacy)'
          },
          {
            Channel: 'Release files and notes',
            Link: '[GitHub Releases](https://github.com/pvaz/kruvo-releases/releases)'
          }
        ],
        note: 'Version read: 0.3.16, listed by the download page, the changelog, the home page and GitHub\'s "Latest" release. The download page dates the Windows and Mac files 13 November 2026 and the Linux files 14 November 2026 (read on 22 December 2026). The site\'s "0.3.4" refers to the app version its screenshots and computer-use guide were made with. The Windows installers are not code-signed, the Mac builds are not notarised and the Linux packages are not GPG-signed, so Windows SmartScreen and macOS Gatekeeper will warn; the maker publishes SHA-256 checksums and tells you to verify the file first and never disable system protection. The GitHub README still describes Windows and macOS only, with macOS 12 or newer; this review follows the download page (macOS 13.5+ for full functionality).'
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**Kruvo needs Windows 10 22H2 or Windows 11 (64-bit), macOS 13.5 or newer, or x86_64 Linux with glibc 2.35+ and WebKitGTK 4.1, and a model: a supported provider API key or Ollama.**'
        ],
        columns: [
          'Item',
          'Per the sources'
        ],
        rows: [
          {
            Item: 'Operating system',
            'Per the sources': 'Windows 10 22H2 / 11, or macOS 13.5+ (older macOS not validated)'
          },
          {
            Item: 'Linux',
            'Per the sources': 'x86_64, glibc 2.35+, WebKitGTK 4.1 (Ubuntu 22.04+)'
          },
          {
            Item: 'Model',
            'Per the sources': 'Provider API key (OpenAI, Anthropic, Gemini, Mistral, DeepSeek, Kimi, Qwen, xAI) or Ollama'
          },
          {
            Item: 'Optional',
            'Per the sources': 'Chrome or Edge for browser work; Telegram or Slack credentials'
          },
          {
            Item: 'Windows download',
            'Per the sources': '.exe 96.5 MB; .msi 124.3 MB'
          },
          {
            Item: 'Mac download',
            'Per the sources': '.dmg 157.6 MB (Apple Silicon) or 161.6 MB (Intel)'
          },
          {
            Item: 'Linux download',
            'Per the sources': 'AppImage 224.4 MB; .deb 160.3 MB; .rpm 160.5 MB'
          }
        ],
        note: 'The sources give no RAM or disk figures; an Ollama model needs "suitable hardware" for its own size. On Linux the download page says voice input, keep-awake and control of desktop apps are not available. Model usage is billed by the provider and is separate from any Kruvo plan.'
      },
      pricing: {
        id: 'pricing',
        title: 'Pricing',
        content: [
          '**The Free plan costs €0 and includes the full local app; Pro, Team and Enterprise are service tiers arranged by contact.**'
        ],
        columns: [
          'Plan',
          'Price'
        ],
        rows: [
          {
            Plan: 'Free',
            Price: '€0, no Kruvo account needed'
          },
          {
            Plan: 'Pro',
            Price: '€15 per month or €144 yearly'
          },
          {
            Plan: 'Team',
            Price: '€29 per user per month, minimum 3'
          },
          {
            Plan: 'Enterprise',
            Price: 'Custom, annual agreement'
          }
        ],
        note: 'Read from the pricing page on 22 December 2026. The page says the local app has the same capabilities in all four plans, that paid tiers cover managed connections and team licences, and that there is no self-service checkout or promised trial. Kruvo does not include provider credits.'
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the maker\'s pages or release notes.**'
        ],
        items: [
          '**Approval rules and audit.** A permission policy, standing rules, hard floors no mode can lower and a local audit record with secret redaction.',
          '**Models.** OpenAI, Anthropic, Gemini, Mistral, DeepSeek, Kimi, Qwen, xAI or Ollama.',
          '**Connectors.** GitHub, Slack, Gmail, Outlook, Calendar, Notion, Jira, Linear, HubSpot and MCP, set up manually; PaxHelm and Talqivo connect through MCP.',
          '**Computer use.** Supervised work in Chrome or Edge, in Kruvo\'s own profile or through an extension, and in authorised Windows apps, with Pause, Take over and Stop controls.',
          '**Remote requests and automations.** Telegram or Slack requests and eligible approvals, plus scheduled local automations that cannot approve themselves or use browser tools.',
          '**Teams and several computers.** Since 0.3.16: several coworkers per computer, teams with managers up to four levels deep, and plans that assign steps to computers signed in to the same account. Each plan, and each item for another computer, runs only after you approve it.',
          '**Work organisation.** Projects, a task list, local memory and built-in local coworkers.',
          '**Updates.** Signed update packages verified by the desktop updater.'
        ]
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy and Data Flow',
        content: [
          '**The privacy policy (dated 3 October 2026) says conversations, audit records, connector tokens and model keys stay on your computer and deliverables stay in the workspace you selected.** It lists three things sent to Kruvo services: standard HTTP data for update checks, licence id, plan and app version for paid-plan validation, and content-free product events only when telemetry is enabled.',
          'Hosted models and connected services receive the data needed for their requests, and screenshots taken during browser work go to your model provider. With optional Slack and GitHub relays, Kruvo Cloud processes message content in transit and stores account, plan and billing state and brokered OAuth tokens. Local conversations, files and model keys are not automatically uploaded. PromptQuorum read the policy on 22 December 2026. It predates version 0.3.16; the home page says that for work across computers the steps and results pass through the Kruvo Cloud relay, and the extension page says screenshots are not masked.'
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker\'s statements. PromptQuorum has not audited the app or its network traffic.'
          }
        ]
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Windows, Mac and Linux users with their own API key or Ollama** who want an agent that works in files and connected tools.',
          '**People who want approval before actions,** with a local audit record.',
          '**Buyers who want a free local start** with no Kruvo account.'
        ]
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What the Sources Leave Open',
        items: [
          '**Hands-on quality and speed.** PromptQuorum did not run Kruvo, and the sources give no benchmarks.',
          '**Code and license.** The source is private and the release repository shows no license, so the code cannot be inspected; the terms say the software is "owned or licensed by Kruvo unless an included component states otherwise in its accompanying license".',
          '**Privacy claims.** The local-storage and telemetry statements were not compared with network traffic.',
          '**Teams across computers.** The 0.3.16 notes say a live run across two computers through the production relay has not yet been qualified; PromptQuorum did not test teams or the relay.',
          '**Company details.** The Kruvo privacy policy and terms name no legal entity, address or country. The Kruvo footer says "Part of BexoCORP"; bexocorp.com says its team is in Porto, Portugal and names no legal entity.',
          '**iPhone and iPad.** The 0.3.13 notes mention compatibility with an iPhone/iPad app in TestFlight; the website pages read say nothing about a mobile app, and PromptQuorum did not test it.'
        ]
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'Price / license',
          'Key difference'
        ],
        rows: [
          {
            App: '[Coil](/power-local-llm/coil-review)',
            Platforms: 'Mac',
            'Price / license': '$14.99 / Closed source',
            'Key difference': 'On-device router and worker models with approval-gated folder tools'
          },
          {
            App: '[Open Interpreter](/power-local-llm/open-interpreter-review)',
            Platforms: 'macOS, Windows, Linux',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'Open-source agent that lets a local LLM control your computer and run code'
          },
          {
            App: '[Agent Zero](/power-local-llm/agent-zero-review)',
            Platforms: 'macOS, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Minimal open-source autonomous agent with coding ability'
          },
          {
            App: '[OpenWork](/power-local-llm/openwork-review)',
            Platforms: 'macOS, Windows, Linux',
            'Price / license': 'Free / MIT (desktop app)',
            'Key difference': 'Open-source desktop app in which AI agents work on your own files'
          },
          {
            App: '[Rowboat](/power-local-llm/rowboat-review)',
            Platforms: 'macOS, Windows, Linux',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Open-source AI coworker that keeps a local Markdown knowledge graph'
          }
        ],
        note: 'Competitor details change often; confirm each app\'s current price, license and platforms on its own listing.'
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Kruvo work offline?',
            a: 'Not by default: it needs a model, and a provider API key sends requests to that provider. With Ollama running a local model, model requests stay on your computer, while connectors and update checks still use the network.'
          },
          {
            q: 'Can Kruvo act without asking me?',
            a: 'Per the maker, hard-floor actions require human approval, and computer actions classed as sensitive need approval in the desktop app in every mode. Other tools follow the permission policy and standing rules you set.'
          },
          {
            q: 'Which version is current?',
            a: 'The download page, changelog, home page and GitHub "Latest" release all list 0.3.16 (13 November 2026; Linux files added 14 November). The site\'s screenshots and computer-use guide refer to a 0.3.4 app; check the release notes for the build you install.'
          },
          {
            q: 'Does Kruvo run on Linux?',
            a: 'Per the download page, version 0.3.16 has x86_64 AppImage, .deb and .rpm packages that need glibc 2.35+ and WebKitGTK 4.1; voice input, keep-awake and control of desktop apps are not available there. The packages are not GPG-signed, so the page tells you to verify the SHA-256 checksum. PromptQuorum did not install them.'
          },
          {
            q: 'Can several computers work together?',
            a: 'Per the maker, from 0.3.16 computers signed in to the same Kruvo account can share a plan that assigns steps to coworkers on different computers, and steps and results pass through the Kruvo Cloud relay. Each plan runs only after you approve it. The release notes say a live run across two computers through the production relay has not yet been qualified.'
          },
          {
            q: 'Is Kruvo free?',
            a: 'Per the pricing page, the local app is free in the Free plan and has the same capabilities in all four plans; Pro, Team and Enterprise are service tiers arranged by enquiry (see the pricing section for the listed euro prices). Model usage is billed separately by your provider or run through Ollama.'
          },
          {
            q: 'Is there an iPhone app?',
            a: 'The 0.3.13 release notes say the build is compatible with the iPhone/iPad app available in TestFlight, while the website pages read on 22 December 2026 do not mention a mobile app (a screenshot caption says "not a mobile app"). PromptQuorum did not test the TestFlight app.'
          }
        ]
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Kruvo is a free-to-start desktop agent that, per its maker, keeps conversations, keys and audit records on your computer, works in a folder you choose and asks before sensitive actions, using your own API key or Ollama. Its latest upstream update is 14 November 2026 (version 0.3.16, which adds Linux packages and teams of coworkers), and the maker publishes SHA-256 checksums and a privacy policy dated 3 October 2026. Against that, it is closed source, its installers are not code-signed, notarised or GPG-signed, its release history starts on 18 September 2026, the privacy policy predates the cross-computer relay, the Kruvo pages name no legal entity or country and every behavior and privacy claim comes from the maker. It suits Windows, Mac and Linux users who want approval rules around an agent; readers who want open code can compare [Open Interpreter](/power-local-llm/open-interpreter-review), [Agent Zero](/power-local-llm/agent-zero-review) or [OpenWork](/power-local-llm/openwork-review).'
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Kruvo website](https://kruvo.ai) — home, download, pricing, documentation, security, extension, evolution and use-case pages, read on 22 December 2026.',
          '[Kruvo changelog](https://kruvo.ai/changelog), [privacy policy](https://kruvo.ai/privacy) and [terms](https://kruvo.ai/terms) — release notes through 0.3.16, data handling, cloud relays and licence wording, read on 22 December 2026.',
          '[Kruvo releases on GitHub](https://github.com/pvaz/kruvo-releases/releases) — release dates, assets and notes for 0.3.0 to 0.3.16, and the statement that the source is private, read on 22 December 2026.',
          '[BexoCORP](https://bexocorp.com) — the parent named in the Kruvo footer; it says its team is in Porto, Portugal (read on 22 December 2026).'
        ]
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Coil Review](/power-local-llm/coil-review) — a Mac agent harness with on-device models and routing receipts.',
          '[Open Interpreter Review](/power-local-llm/open-interpreter-review) — an open-source agent that runs code on your computer.',
          '[Agent Zero Review](/power-local-llm/agent-zero-review) — a minimal autonomous agent with coding ability.',
          '[Local LLM Code & Development Compared](/power-local-llm/local-llm-code-development-compared) — the category comparison for coding and agent tools.',
          '[OpenWork Review](/power-local-llm/openwork-review) — an open-source desktop app in which AI agents work on your own files.',
          '[Rowboat Review](/power-local-llm/rowboat-review) — an open-source AI coworker that keeps a local knowledge graph.'
        ]
      }
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Kruvo Review: A Desktop AI Coworker That Asks Before It Acts',
      description: 'Kruvo review: a local-first Windows, macOS and Linux desktop AI coworker with approval rules. Version 0.3.16, requirements, plans and what the sources leave unconfirmed.',
      url: 'https://promptquorum.com/power-local-llm/kruvo-review',
      inLanguage: 'en',
      datePublished: '2026-10-24',
      dateModified: '2026-12-22',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/'
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com'
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'Windows and Mac users evaluating a desktop AI agent app'
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Kruvo'
        },
        {
          '@type': 'Thing',
          name: 'Desktop AI agent with approval rules'
        },
        {
          '@type': 'Thing',
          name: 'Local-first AI coworker'
        }
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://promptquorum.com/power-local-llm/kruvo-review'
      }
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://promptquorum.com'
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://promptquorum.com/power-local-llm'
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Kruvo Review',
          item: 'https://promptquorum.com/power-local-llm/kruvo-review'
        }
      ]
    }
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/kruvo-review-hero-de.webp',
    title: 'Kruvo-Rezension: Ein Desktop-KI-Kollege, der vor dem Handeln nachfragt',
    seoTitle: 'Kruvo-Rezension: KI-Kollege für Windows, Mac, Linux',
    intro: 'Kruvo ist eine Desktop-App für Windows, macOS und Linux von BexoCORP, die laut eigenen Angaben in einem gewählten Ordner mit Ihrem eigenen API-Schlüssel eines Modellanbieters oder mit Ollama arbeitet, sich mit Werkzeugen wie GitHub, Slack und Gmail verbindet und vor sensiblen Aktionen um Freigabe bittet. Diese Rezension wertet Website, Versionshinweise und das GitHub-Release-Repository des Herstellers aus (gelesen am 22. Dezember 2026), behandelt Version 0.3.16 mit den Linux-Paketen und den Teams von Kollegen und listet auf, was die Quellen unbestätigt lassen. PromptQuorum hat die App weder installiert noch getestet.',
    metaDescription: 'Kruvo-Rezension: KI-Kollege für Windows, macOS und Linux, arbeitet im Ordner mit eigenem API-Schlüssel oder Ollama, fragt vorher. Preis, offene Punkte.',
    twitterDescription: 'Kruvo-Rezension: Local-first-Desktop-KI-Kollege für Windows, macOS und Linux mit Freigaberegeln. Bedarf, Tarife, Version 0.3.16 und Unbestätigtes.',
    audience: 'Windows-, Mac- und Linux-Nutzer, die wissen möchten, was Kruvo benötigt, was es kostet, wohin ihre Daten gehen, wie die Freigaberegeln funktionieren und welche Aussagen die Quellen unbestätigt lassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kruvo Rezension',
    targetKeywords: [
      'kruvo rezension',
      'local-first ki kollege',
      'desktop ki agent windows macos linux',
      'ki agent mit freigaberegeln',
      'kruvo ollama api schlüssel',
      'bexocorp kruvo'
    ],
    current_hardware_mentioned: [
      'Windows PC, Mac (macOS 13.5+) or Linux x86_64 PC'
    ],
    leadAnswerBlock: '**Kruvo (0.3.16, 13. November 2026) ist eine gratis startende Closed-Source-Desktop-App für Windows, macOS und Linux, die laut Hersteller in einem gewählten Ordner mit Ihrem eigenen Anbieter-Schlüssel oder Ollama arbeitet und vor sensiblen Aktionen nachfragt.** Alle Angaben stammen vom Hersteller; PromptQuorum hat die App nicht getestet.',
    quickAnswerTop: {
      de: {
        question: 'Was brauche ich, um Kruvo auszuführen?',
        answer: 'Einen 64-Bit-PC mit Windows 10 22H2 oder Windows 11, einen Mac mit macOS 13.5 oder neuer oder einen x86_64-Linux-PC (glibc 2.35+ und WebKitGTK 4.1) sowie ein Modell: einen unterstützten API-Schlüssel eines Anbieters oder Ollama auf geeigneter Hardware. Modellkosten fallen separat an.',
        bullets: [
          'Laut Hersteller zeigen Freigabekarten Werkzeug, Ziel und Grund, und Aktionen an der „Hard Floor“ erfordern eine menschliche Entscheidung.',
          'Computernutzung (beaufsichtigtes Chrome oder Edge, autorisierte Windows-Apps) ist standardmäßig aus und braucht eine Zustimmung je Website oder App.',
          'Der Work-Modus arbeitet in einem Ordner mit Werkzeugen; der Chat-Modus antwortet ohne sie.',
          'Geplante lokale Automatisierungen und Anfragen über Telegram oder Slack funktionieren nur, solange Kruvo läuft.'
        ],
        updatedDate: '2026-12'
      }
    },
    toc: [
      {
        label: 'Kurzantwort',
        anchor: 'quick-answer'
      },
      {
        label: 'Was ist Kruvo?',
        anchor: 'what-is-kruvo'
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it'
      },
      {
        label: 'Was Sie benötigen',
        anchor: 'requirements'
      },
      {
        label: 'Preis',
        anchor: 'pricing'
      },
      {
        label: 'Von den Quellen bestätigte Funktionen',
        anchor: 'key-features'
      },
      {
        label: 'Datenschutz und Datenfluss',
        anchor: 'privacy'
      },
      {
        label: 'Für wen geeignet',
        anchor: 'who-should-use'
      },
      {
        label: 'Was die Quellen offenlassen',
        anchor: 'who-should-not-use'
      },
      {
        label: 'Konkurrenten und Alternativen',
        anchor: 'vs-alternatives'
      },
      {
        label: 'Häufig gestellte Fragen',
        anchor: 'faq'
      },
      {
        label: 'Fazit',
        anchor: 'verdict'
      },
      {
        label: 'Quellen',
        anchor: 'sources'
      },
      {
        label: 'Weiterführende Artikel',
        anchor: 'related-reading'
      }
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Kruvo ist eine Desktop-App für Windows, macOS und Linux, in der ein von Ihnen gewähltes Modell in einem Ordner und in verbundenen Werkzeugen arbeitet, mit Freigaberegeln und lokalem Prüfprotokoll.'
          },
          {
            type: 'plain-terms',
            text: 'Sie geben Kruvo eine Aufgabe und einen Ordner, es erledigt die Arbeit mit Ihrem API-Schlüssel oder einem Ollama-Modell und hält bei allem Sensiblen an, um Sie zu fragen.'
          }
        ],
        items: [
          'Pflege: GitHub zeigt Releases von 0.3.0 (18. September) bis 0.3.16 (13. November 2026, Linux-Pakete 14. November), 38 Tage vor dem Lesen am 22. Dezember 2026; eine Warnung vor veralteten Projekten entfällt.',
          'Lizenz: Closed Source; laut Release-Repository liegt der Produktquellcode in einem privaten Repository.',
          'Versionen: Download-Seite, Changelog, Startseite und das „Latest“-Release auf GitHub nennen alle 0.3.16; die Screenshots und die Anleitung zur Computernutzung auf der Website beziehen sich auf eine App 0.3.4.',
          'Signierung: Windows-Installer sind nicht codesigniert, Mac-Builds nicht notarisiert und Linux-Pakete nicht GPG-signiert; SHA-256-Prüfsummen werden veröffentlicht.',
          'Grundlage: Website, Versionshinweise und GitHub des Herstellers, gelesen am 22. Dezember 2026, ohne eigenen Test.'
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Kruvo weder installiert, getestet noch bewertet. Aussagen zu Verhalten, Sicherheit und Datenschutz stammen vom Hersteller.'
          }
        ]
      },
      overview: {
        id: 'what-is-kruvo',
        title: 'Was ist Kruvo?',
        content: [
          '**Kruvo ist ein Desktop-„KI-Kollege“: eine App, die das von Ihnen gewählte Modell mit einem ausgewählten Ordner und verbundenen Werkzeugen arbeiten lässt und vorgeschlagene Aktionen zur Freigabe zeigt.** Die Website beschreibt es als Local-first-KI-Arbeit unter Ihrer Kontrolle und nennt es Teil von BexoCORP. Das Changelog führt Version 0.3.0 (18. September 2026) als das Release, in dem das Produkt zu Kruvo wurde.',
          'Der Work-Modus läuft in einem Ordner mit Dateien, Terminal und Konnektoren; der Chat-Modus antwortet ohne Werkzeuge. Hinzu kommen Projekte mit eigenen Ordnern, eine persönliche Aufgabenliste, lokaler Speicher, eingebaute lokale Kollegen (Spezialisten-Personas) und eine Oberfläche in acht Sprachen. Für lokale Arbeit ist kein Kruvo-Konto nötig. Version 0.3.16 (13. November 2026) ergänzt mehrere Kollegen pro Computer, Teams mit bis zu vier Führungsebenen und, für Computer mit demselben Kruvo-Konto, Pläne, die Schritte auf diese Computer verteilen, nachdem Sie sie freigegeben haben.'
        ]
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Kruvo wird für Windows, macOS und Linux direkt von der eigenen Website geladen; dieselben Dateien liegen auf GitHub Releases.**'
        ],
        columns: [
          'Kanal',
          'Link'
        ],
        rows: [
          {
            Kanal: 'Windows 10 22H2 / 11 (.exe, .msi)',
            Link: '[Download-Seite](https://kruvo.ai/download)'
          },
          {
            Kanal: 'macOS 13.5+ (Apple Silicon, Intel)',
            Link: '[Download-Seite](https://kruvo.ai/download)'
          },
          {
            Kanal: 'Linux x86_64 (.AppImage, .deb, .rpm)',
            Link: '[Download-Seite](https://kruvo.ai/download)'
          },
          {
            Kanal: 'Website',
            Link: '[kruvo.ai](https://kruvo.ai)'
          },
          {
            Kanal: 'Datenschutzerklärung',
            Link: '[kruvo.ai/privacy](https://kruvo.ai/privacy)'
          },
          {
            Kanal: 'Release-Dateien und Hinweise',
            Link: '[GitHub Releases](https://github.com/pvaz/kruvo-releases/releases)'
          }
        ],
        note: 'Gelesene Version: 0.3.16, genannt von Download-Seite, Changelog, Startseite und dem „Latest“-Release auf GitHub. Die Download-Seite datiert die Windows- und Mac-Dateien auf den 13. November 2026 und die Linux-Dateien auf den 14. November 2026 (gelesen am 22. Dezember 2026). Die „0.3.4“ der Website bezieht sich auf die App-Version, mit der Screenshots und Anleitung zur Computernutzung erstellt wurden. Die Windows-Installer sind nicht codesigniert, die Mac-Builds nicht notarisiert und die Linux-Pakete nicht GPG-signiert, daher warnen Windows SmartScreen und macOS Gatekeeper; der Hersteller veröffentlicht SHA-256-Prüfsummen und rät, die Datei zuerst zu prüfen und den Systemschutz nie zu deaktivieren. Das GitHub-README beschreibt weiterhin nur Windows und macOS, mit macOS 12 oder neuer; diese Rezension folgt der Download-Seite (macOS 13.5+ für den vollen Funktionsumfang).'
      },
      requirements: {
        id: 'requirements',
        title: 'Was Sie benötigen',
        content: [
          '**Kruvo benötigt Windows 10 22H2 oder Windows 11 (64 Bit), macOS 13.5 oder neuer oder x86_64-Linux mit glibc 2.35+ und WebKitGTK 4.1 sowie ein Modell: einen unterstützten API-Schlüssel eines Anbieters oder Ollama.**'
        ],
        columns: [
          'Punkt',
          'Laut Quellen'
        ],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Laut Quellen': 'Windows 10 22H2 / 11 oder macOS 13.5+ (ältere macOS-Versionen nicht validiert)'
          },
          {
            Punkt: 'Linux',
            'Laut Quellen': 'x86_64, glibc 2.35+, WebKitGTK 4.1 (Ubuntu 22.04+)'
          },
          {
            Punkt: 'Modell',
            'Laut Quellen': 'API-Schlüssel (OpenAI, Anthropic, Gemini, Mistral, DeepSeek, Kimi, Qwen, xAI) oder Ollama'
          },
          {
            Punkt: 'Optional',
            'Laut Quellen': 'Chrome oder Edge für Browser-Arbeit; Telegram- oder Slack-Zugangsdaten'
          },
          {
            Punkt: 'Windows-Download',
            'Laut Quellen': '.exe 96,5 MB; .msi 124,3 MB'
          },
          {
            Punkt: 'Mac-Download',
            'Laut Quellen': '.dmg 157,6 MB (Apple Silicon) oder 161,6 MB (Intel)'
          },
          {
            Punkt: 'Linux-Download',
            'Laut Quellen': 'AppImage 224,4 MB; .deb 160,3 MB; .rpm 160,5 MB'
          }
        ],
        note: 'Die Quellen nennen keine RAM- oder Speicherwerte; ein Ollama-Modell braucht „geeignete Hardware“ für seine eigene Größe. Unter Linux sind laut Download-Seite Spracheingabe, Wachhalten und die Steuerung von Desktop-Apps nicht verfügbar. Die Modellnutzung rechnet der Anbieter ab und ist von jedem Kruvo-Tarif getrennt.'
      },
      pricing: {
        id: 'pricing',
        title: 'Preis',
        content: [
          '**Der Tarif Free kostet 0 € und enthält die vollständige lokale App; Pro, Team und Enterprise sind Servicestufen, die per Kontakt vereinbart werden.**'
        ],
        columns: [
          'Tarif',
          'Preis'
        ],
        rows: [
          {
            Tarif: 'Free',
            Preis: '0 €, kein Kruvo-Konto nötig'
          },
          {
            Tarif: 'Pro',
            Preis: '15 € pro Monat oder 144 € jährlich'
          },
          {
            Tarif: 'Team',
            Preis: '29 € pro Nutzer und Monat, mindestens 3'
          },
          {
            Tarif: 'Enterprise',
            Preis: 'Individuell, Jahresvertrag'
          }
        ],
        note: 'Von der Preisseite am 22. Dezember 2026 gelesen, Preise in Euro laut Website. Die Seite sagt, die lokale App habe in allen vier Tarifen denselben Funktionsumfang, die bezahlten Stufen betreffen verwaltete Verbindungen und Team-Lizenzen, und es gebe keinen Self-Service-Checkout und keine zugesagte Testphase. Kruvo enthält keine Anbieter-Guthaben.'
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt unten stammt von den Seiten oder Versionshinweisen des Herstellers.**'
        ],
        items: [
          '**Freigaberegeln und Prüfprotokoll.** Eine Berechtigungsrichtlinie, Standardregeln, „Hard Floors“, die kein Modus senken kann, und ein lokales Prüfprotokoll mit Schwärzung von Geheimnissen.',
          '**Modelle.** OpenAI, Anthropic, Gemini, Mistral, DeepSeek, Kimi, Qwen, xAI oder Ollama.',
          '**Konnektoren.** GitHub, Slack, Gmail, Outlook, Kalender, Notion, Jira, Linear, HubSpot und MCP, manuell eingerichtet; PaxHelm und Talqivo verbinden sich über MCP.',
          '**Computernutzung.** Beaufsichtigte Arbeit in Chrome oder Edge, im eigenen Profil von Kruvo oder über eine Erweiterung, sowie in autorisierten Windows-Apps, mit den Steuerungen Pause, Übernehmen und Stopp.',
          '**Fernanfragen und Automatisierungen.** Anfragen und zulässige Freigaben über Telegram oder Slack sowie geplante lokale Automatisierungen, die sich nicht selbst freigeben und keine Browser-Werkzeuge nutzen können.',
          '**Teams und mehrere Computer.** Seit 0.3.16: mehrere Kollegen pro Computer, Teams mit bis zu vier Führungsebenen und Pläne, die Schritte auf Computer mit demselben Konto verteilen. Jeder Plan und jeder Punkt für einen anderen Computer läuft erst nach Ihrer Freigabe.',
          '**Arbeitsorganisation.** Projekte, eine Aufgabenliste, lokaler Speicher und eingebaute lokale Kollegen.',
          '**Updates.** Signierte Update-Pakete, die der Desktop-Updater prüft.'
        ]
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz und Datenfluss',
        content: [
          '**Laut Datenschutzerklärung (zuletzt aktualisiert am 3. Oktober 2026) bleiben Unterhaltungen, Prüfprotokolle, Konnektor-Tokens und Modellschlüssel auf Ihrem Computer, und Arbeitsergebnisse bleiben im gewählten Arbeitsbereich.** Sie nennt drei Dinge, die an Kruvo-Dienste gehen: übliche HTTP-Daten für Update-Prüfungen, Lizenz-ID, Tarif und App-Version zur Validierung bezahlter Tarife sowie inhaltsfreie Produktereignisse nur bei aktivierter Telemetrie.',
          'Gehostete Modelle und verbundene Dienste erhalten die für ihre Anfragen nötigen Daten, und Screenshots bei Browser-Arbeit gehen an Ihren Modellanbieter. Bei den optionalen Slack- und GitHub-Relays verarbeitet Kruvo Cloud Nachrichteninhalte im Transit und speichert Konto-, Tarif- und Abrechnungsstatus sowie vermittelte OAuth-Tokens. Lokale Unterhaltungen, Dateien und Modellschlüssel werden nicht automatisch hochgeladen. PromptQuorum hat die Erklärung am 22. Dezember 2026 gelesen. Sie ist älter als Version 0.3.16; laut Startseite laufen bei der Arbeit über mehrere Computer die Schritte und Ergebnisse über das Kruvo-Cloud-Relay, und laut Erweiterungsseite sind Screenshots nicht maskiert.'
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Aussagen des Herstellers. PromptQuorum hat weder die App noch ihren Netzwerkverkehr geprüft.'
          }
        ]
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Windows-, Mac- und Linux-Nutzer mit eigenem API-Schlüssel oder Ollama,** die einen Agenten für Dateien und verbundene Werkzeuge wollen.',
          '**Menschen, die vor Aktionen eine Freigabe wünschen,** samt lokalem Prüfprotokoll.',
          '**Käufer, die kostenlos lokal starten wollen,** ohne Kruvo-Konto.'
        ]
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was die Quellen offenlassen',
        items: [
          '**Qualität und Tempo im Praxistest.** PromptQuorum hat Kruvo nicht ausgeführt, und die Quellen nennen keine Benchmarks.',
          '**Code und Lizenz.** Der Quellcode ist privat und das Release-Repository zeigt keine Lizenz; der Code lässt sich daher nicht einsehen. Die Nutzungsbedingungen sagen, die Software sei „owned or licensed by Kruvo unless an included component states otherwise in its accompanying license“.',
          '**Datenschutzangaben.** Die Aussagen zu lokaler Speicherung und Telemetrie wurden nicht mit dem Netzwerkverkehr abgeglichen.',
          '**Teams über mehrere Computer.** Laut den Hinweisen zu 0.3.16 ist ein Live-Lauf über zwei Computer durch das Produktiv-Relay noch nicht qualifiziert; PromptQuorum hat weder Teams noch das Relay getestet.',
          '**Unternehmensangaben.** Datenschutzerklärung und Nutzungsbedingungen von Kruvo nennen weder Rechtsträger noch Adresse noch Land. Die Fußzeile von Kruvo sagt „Part of BexoCORP“; bexocorp.com gibt an, das Team sitze in Porto, Portugal, und nennt keinen Rechtsträger.',
          '**iPhone und iPad.** Die Hinweise zu 0.3.13 erwähnen die Kompatibilität mit einer iPhone-/iPad-App in TestFlight; die gelesenen Website-Seiten sagen nichts zu einer mobilen App, und PromptQuorum hat sie nicht getestet.'
        ]
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Konkurrenten und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Wichtigster Unterschied'
        ],
        rows: [
          {
            App: '[Coil](/de/power-local-llm/coil-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': '17,99 € / Closed Source',
            'Wichtigster Unterschied': 'Router- und Worker-Modelle auf dem Gerät mit freigabepflichtigen Ordner-Werkzeugen'
          },
          {
            App: '[Open Interpreter](/de/power-local-llm/open-interpreter-review)',
            Plattformen: 'macOS, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            'Wichtigster Unterschied': 'Open-Source-Agent, mit dem ein lokales LLM Ihren Computer steuert und Code ausführt'
          },
          {
            App: '[Agent Zero](/de/power-local-llm/agent-zero-review)',
            Plattformen: 'macOS, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Minimalistischer Open-Source-Agent mit Coding-Fähigkeiten'
          },
          {
            App: '[OpenWork](/de/power-local-llm/openwork-review)',
            Plattformen: 'macOS, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT (Desktop-App)',
            'Wichtigster Unterschied': 'Open-Source-Desktop-App, in der KI-Agenten mit Ihren eigenen Dateien arbeiten'
          },
          {
            App: '[Rowboat](/de/power-local-llm/rowboat-review)',
            Plattformen: 'macOS, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'Open-Source-KI-Kollege mit lokalem Markdown-Wissensgraphen'
          }
        ],
        note: 'Details der Konkurrenten ändern sich häufig; prüfen Sie Preis, Lizenz und Plattformen jeder App im jeweiligen Eintrag.'
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert Kruvo offline?',
            a: 'Nicht standardmäßig: Es braucht ein Modell, und ein API-Schlüssel sendet Anfragen an den Anbieter. Mit Ollama und einem lokalen Modell bleiben Modellanfragen auf Ihrem Computer, während Konnektoren und Update-Prüfungen weiterhin das Netzwerk nutzen.'
          },
          {
            q: 'Kann Kruvo handeln, ohne zu fragen?',
            a: 'Laut Hersteller erfordern Aktionen an der „Hard Floor“ eine menschliche Freigabe, und als sensibel eingestufte Computeraktionen brauchen in jedem Modus eine Freigabe in der Desktop-App. Andere Werkzeuge folgen der von Ihnen gesetzten Berechtigungsrichtlinie und den Standardregeln.'
          },
          {
            q: 'Welche Version ist aktuell?',
            a: 'Download-Seite, Changelog, Startseite und das „Latest“-Release auf GitHub nennen alle 0.3.16 (13. November 2026; Linux-Dateien am 14. November ergänzt). Die Screenshots und die Anleitung zur Computernutzung auf der Website beziehen sich auf eine App 0.3.4; lesen Sie die Versionshinweise des Builds, den Sie installieren.'
          },
          {
            q: 'Läuft Kruvo unter Linux?',
            a: 'Laut Download-Seite hat Version 0.3.16 x86_64-Pakete als AppImage, .deb und .rpm, die glibc 2.35+ und WebKitGTK 4.1 brauchen; Spracheingabe, Wachhalten und die Steuerung von Desktop-Apps sind dort nicht verfügbar. Die Pakete sind nicht GPG-signiert, daher verweist die Seite auf die SHA-256-Prüfsumme. PromptQuorum hat sie nicht installiert.'
          },
          {
            q: 'Können mehrere Computer zusammenarbeiten?',
            a: 'Laut Hersteller können ab 0.3.16 Computer mit demselben Kruvo-Konto einen Plan teilen, der Schritte an Kollegen auf verschiedenen Computern vergibt; Schritte und Ergebnisse laufen über das Kruvo-Cloud-Relay. Jeder Plan läuft erst nach Ihrer Freigabe. Laut Versionshinweisen ist ein Live-Lauf über zwei Computer durch das Produktiv-Relay noch nicht qualifiziert.'
          },
          {
            q: 'Ist Kruvo kostenlos?',
            a: 'Laut Preisseite ist die lokale App im Tarif Free kostenlos und hat in allen vier Tarifen denselben Funktionsumfang; Pro, Team und Enterprise sind Servicestufen auf Anfrage (die genannten Euro-Preise stehen im Abschnitt Preis). Die Modellnutzung rechnet Ihr Anbieter separat ab oder sie läuft über Ollama.'
          },
          {
            q: 'Gibt es eine iPhone-App?',
            a: 'Die Hinweise zu 0.3.13 nennen die Kompatibilität mit der iPhone-/iPad-App in TestFlight, während die am 22. Dezember 2026 gelesenen Website-Seiten keine mobile App erwähnen (eine Screenshot-Beschriftung sagt „not a mobile app“). PromptQuorum hat die TestFlight-App nicht getestet.'
          }
        ]
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Kruvo ist ein im Einstieg kostenloser Desktop-Agent, der laut Hersteller Unterhaltungen, Schlüssel und Prüfprotokolle auf Ihrem Computer hält, in einem gewählten Ordner arbeitet und vor sensiblen Aktionen nachfragt, mit Ihrem eigenen API-Schlüssel oder Ollama. Das jüngste Update des Herstellers stammt vom 14. November 2026 (Version 0.3.16 mit Linux-Paketen und Teams von Kollegen); der Hersteller veröffentlicht SHA-256-Prüfsummen und eine Datenschutzerklärung vom 3. Oktober 2026. Dagegen steht: Es ist Closed Source, die Installer sind weder codesigniert noch notarisiert noch GPG-signiert, die Release-Historie beginnt am 18. September 2026, die Datenschutzerklärung ist älter als das Relay zwischen Computern, die Kruvo-Seiten nennen weder Rechtsträger noch Land, und alle Angaben zu Verhalten und Datenschutz stammen vom Hersteller. Es eignet sich für Windows-, Mac- und Linux-Nutzer, die Freigaberegeln um einen Agenten wünschen; wer offenen Code möchte, kann [Open Interpreter](/de/power-local-llm/open-interpreter-review), [Agent Zero](/de/power-local-llm/agent-zero-review) oder [OpenWork](/de/power-local-llm/openwork-review) vergleichen.'
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Kruvo-Website](https://kruvo.ai) — Startseite sowie Download-, Preis-, Dokumentations-, Sicherheits-, Erweiterungs-, Evolution- und Anwendungsfall-Seiten, gelesen am 22. Dezember 2026.',
          '[Kruvo-Changelog](https://kruvo.ai/changelog), [Datenschutzerklärung](https://kruvo.ai/privacy) und [Nutzungsbedingungen](https://kruvo.ai/terms) — Versionshinweise bis 0.3.16, Datenverarbeitung, Cloud-Relays und Lizenzformulierung, gelesen am 22. Dezember 2026.',
          '[Kruvo-Releases auf GitHub](https://github.com/pvaz/kruvo-releases/releases) — Veröffentlichungsdaten, Dateien und Hinweise zu 0.3.0 bis 0.3.16 sowie die Angabe, dass der Quellcode privat ist, gelesen am 22. Dezember 2026.',
          '[BexoCORP](https://bexocorp.com) — die in der Kruvo-Fußzeile genannte Muttergesellschaft; sie gibt an, ihr Team sitze in Porto, Portugal (gelesen am 22. Dezember 2026).'
        ]
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Coil-Rezension](/de/power-local-llm/coil-review) — ein Mac-Agent-Harness mit Modellen auf dem Gerät und Routing-Belegen.',
          '[Open-Interpreter-Rezension](/de/power-local-llm/open-interpreter-review) — ein Open-Source-Agent, der Code auf Ihrem Computer ausführt.',
          '[Agent-Zero-Rezension](/de/power-local-llm/agent-zero-review) — ein minimalistischer autonomer Agent mit Coding-Fähigkeiten.',
          '[Lokale LLMs für Code und Entwicklung im Vergleich](/de/power-local-llm/local-llm-code-development-compared) — der Kategorievergleich für Coding- und Agenten-Werkzeuge.',
          '[OpenWork-Rezension](/de/power-local-llm/openwork-review) — eine Open-Source-Desktop-App, in der KI-Agenten mit Ihren eigenen Dateien arbeiten.',
          '[Rowboat-Rezension](/de/power-local-llm/rowboat-review) — ein Open-Source-KI-Kollege mit lokalem Wissensgraphen.'
        ]
      }
    }
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/kruvo-review-hero-es.webp',
    title: 'Reseña de Kruvo: un compañero de IA de escritorio que pregunta antes de actuar',
    seoTitle: 'Reseña de Kruvo: compañero de IA para Windows, Mac, Linux',
    intro: 'Kruvo es una aplicación de escritorio para Windows, macOS y Linux de BexoCORP que, según sus propias páginas, trabaja en una carpeta que eliges con tu propia clave de un proveedor de modelos o con Ollama, se conecta a herramientas como GitHub, Slack y Gmail, y pide aprobación antes de las acciones sensibles. Esta reseña lee el sitio web, las notas de versión y el repositorio de versiones en GitHub del fabricante (leídos el 22 de diciembre de 2026), trata la versión 0.3.16 con sus paquetes para Linux y los equipos de compañeros, y enumera lo que las fuentes dejan sin confirmar. PromptQuorum no ha instalado ni probado la aplicación.',
    metaDescription: 'Reseña de Kruvo: compañero de IA para Windows, macOS y Linux que trabaja en tu carpeta con tu clave API u Ollama y pregunta antes. Precio, requisitos.',
    twitterDescription: 'Reseña de Kruvo: compañero de IA de escritorio local-first para Windows, macOS y Linux con reglas de aprobación. Requisitos, planes, versión 0.3.16 y lo no confirmado.',
    audience: 'Usuarios de Windows, Mac y Linux que quieren saber qué necesita Kruvo, cuánto cuesta, adónde van sus datos, cómo funcionan sus reglas de aprobación y qué afirmaciones dejan sin confirmar las fuentes.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Kruvo',
    targetKeywords: [
      'reseña kruvo',
      'compañero de ia local-first',
      'agente de ia de escritorio windows macos linux',
      'agente de ia con reglas de aprobación',
      'kruvo ollama clave api',
      'bexocorp kruvo'
    ],
    current_hardware_mentioned: [
      'Windows PC, Mac (macOS 13.5+) or Linux x86_64 PC'
    ],
    leadAnswerBlock: '**Kruvo (0.3.16, 13 de noviembre de 2026) es una app de escritorio de código cerrado, gratuita para empezar, para Windows, macOS y Linux; según su desarrollador, trabaja en una carpeta elegida con tu clave de API u Ollama y pregunta antes de acciones sensibles.** PromptQuorum no la probó.',
    quickAnswerTop: {
      es: {
        question: '¿Qué necesito para usar Kruvo?',
        answer: 'Un PC de 64 bits con Windows 10 22H2 o Windows 11, un Mac con macOS 13.5 o posterior, o un PC Linux x86_64 (glibc 2.35+ y WebKitGTK 4.1), además de un modelo: una clave API de un proveedor compatible u Ollama en un equipo adecuado. Los costes del modelo van aparte.',
        bullets: [
          'Según el fabricante, las tarjetas de aprobación muestran la herramienta, el destino y el motivo, y las acciones de «hard floor» requieren una decisión humana.',
          'El uso del ordenador (Chrome o Edge supervisado, aplicaciones de Windows autorizadas) está desactivado por defecto y pide consentimiento por sitio o aplicación.',
          'El modo Work se ejecuta en una carpeta con herramientas; el modo Chat responde sin ellas.',
          'Las automatizaciones locales programadas y las peticiones por Telegram o Slack solo funcionan mientras Kruvo está en ejecución.'
        ],
        updatedDate: '2026-12'
      }
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer'
      },
      {
        label: '¿Qué es Kruvo?',
        anchor: 'what-is-kruvo'
      },
      {
        label: 'Dónde conseguirlo',
        anchor: 'get-it'
      },
      {
        label: 'Qué necesitas',
        anchor: 'requirements'
      },
      {
        label: 'Precio',
        anchor: 'pricing'
      },
      {
        label: 'Funciones confirmadas por las fuentes',
        anchor: 'key-features'
      },
      {
        label: 'Privacidad y flujo de datos',
        anchor: 'privacy'
      },
      {
        label: 'Para quién es',
        anchor: 'who-should-use'
      },
      {
        label: 'Lo que las fuentes dejan abierto',
        anchor: 'who-should-not-use'
      },
      {
        label: 'Competidores y alternativas',
        anchor: 'vs-alternatives'
      },
      {
        label: 'Preguntas frecuentes',
        anchor: 'faq'
      },
      {
        label: 'Veredicto',
        anchor: 'verdict'
      },
      {
        label: 'Fuentes',
        anchor: 'sources'
      },
      {
        label: 'Lecturas relacionadas',
        anchor: 'related-reading'
      }
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Kruvo es una aplicación de escritorio para Windows, macOS y Linux en la que un modelo que tú eliges trabaja en una carpeta y en herramientas conectadas, con reglas de aprobación y un registro de auditoría local.'
          },
          {
            type: 'plain-terms',
            text: 'Le das a Kruvo una tarea y una carpeta, hace el trabajo con tu clave API o un modelo de Ollama y se detiene a preguntarte antes de cualquier cosa sensible.'
          }
        ],
        items: [
          'Mantenimiento: GitHub muestra versiones de la 0.3.0 (18 de septiembre) a la 0.3.16 (13 de noviembre de 2026; Linux, 14 de noviembre), 38 días antes de la lectura del 22 de diciembre de 2026; no se aplica aviso de proyecto abandonado.',
          'Licencia: código cerrado; el repositorio de versiones indica que el código fuente del producto está en un repositorio privado.',
          'Versiones: la página de descarga, el registro de cambios, la página de inicio y la versión «Latest» de GitHub indican la 0.3.16; las capturas y la guía de uso del ordenador del sitio se refieren a una aplicación 0.3.4.',
          'Firma: los instaladores de Windows no están firmados, las compilaciones de Mac no están notarizadas y los paquetes de Linux no están firmados con GPG; se publican sumas SHA-256.',
          'Base: el sitio, las notas de versión y GitHub del fabricante, leídos el 22 de diciembre de 2026, sin prueba práctica.'
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, probado ni evaluado Kruvo. Las afirmaciones sobre comportamiento, seguridad y privacidad que siguen son del fabricante.'
          }
        ]
      },
      overview: {
        id: 'what-is-kruvo',
        title: '¿Qué es Kruvo?',
        content: [
          '**Kruvo es un «compañero de IA» de escritorio: una aplicación que usa el modelo que eliges para trabajar con una carpeta seleccionada y herramientas conectadas, y muestra sus acciones propuestas para tu aprobación.** El sitio lo describe como trabajo de IA local-first bajo tu control y dice que forma parte de BexoCORP. El registro de cambios sitúa la versión 0.3.0 (18 de septiembre de 2026) como aquella en la que el producto pasó a llamarse Kruvo.',
          'El modo Work se ejecuta en una carpeta con archivos, terminal y conectores; el modo Chat responde sin herramientas. La aplicación también ofrece proyectos con sus propias carpetas, una lista de tareas personal, memoria local, compañeros locales integrados (personas especializadas) y una interfaz en ocho idiomas. El trabajo local no requiere una cuenta de Kruvo. La versión 0.3.16 (13 de noviembre de 2026) añade varios compañeros por ordenador, equipos con responsables de hasta cuatro niveles y, para los ordenadores con la misma cuenta de Kruvo, planes que reparten pasos entre ellos una vez que los apruebas.'
        ]
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: [
          '**Kruvo se descarga directamente de su propio sitio web para Windows, macOS y Linux; los mismos archivos están en GitHub Releases.**'
        ],
        columns: [
          'Canal',
          'Enlace'
        ],
        rows: [
          {
            Canal: 'Windows 10 22H2 / 11 (.exe, .msi)',
            Enlace: '[Página de descarga](https://kruvo.ai/download)'
          },
          {
            Canal: 'macOS 13.5+ (Apple Silicon, Intel)',
            Enlace: '[Página de descarga](https://kruvo.ai/download)'
          },
          {
            Canal: 'Linux x86_64 (.AppImage, .deb, .rpm)',
            Enlace: '[Página de descarga](https://kruvo.ai/download)'
          },
          {
            Canal: 'Sitio web',
            Enlace: '[kruvo.ai](https://kruvo.ai)'
          },
          {
            Canal: 'Política de privacidad',
            Enlace: '[kruvo.ai/privacy](https://kruvo.ai/privacy)'
          },
          {
            Canal: 'Archivos y notas de versión',
            Enlace: '[GitHub Releases](https://github.com/pvaz/kruvo-releases/releases)'
          }
        ],
        note: 'Versión leída: 0.3.16, indicada por la página de descarga, el registro de cambios, la página de inicio y la versión «Latest» de GitHub. La página de descarga fecha los archivos de Windows y Mac el 13 de noviembre de 2026 y los de Linux el 14 de noviembre de 2026 (leída el 22 de diciembre de 2026). El «0.3.4» del sitio se refiere a la versión de la aplicación con la que se hicieron sus capturas y su guía de uso del ordenador. Los instaladores de Windows no están firmados, las compilaciones de Mac no están notarizadas y los paquetes de Linux no están firmados con GPG, por lo que Windows SmartScreen y macOS Gatekeeper avisarán; el fabricante publica sumas SHA-256 y pide verificar primero el archivo y no desactivar nunca la protección del sistema. El README de GitHub sigue describiendo solo Windows y macOS, con macOS 12 o posterior; esta reseña sigue la página de descarga (macOS 13.5+ para todas las funciones).'
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Kruvo necesita Windows 10 22H2 o Windows 11 (64 bits), macOS 13.5 o posterior, o Linux x86_64 con glibc 2.35+ y WebKitGTK 4.1, y un modelo: una clave API de proveedor compatible u Ollama.**'
        ],
        columns: [
          'Elemento',
          'Según las fuentes'
        ],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Según las fuentes': 'Windows 10 22H2 / 11 o macOS 13.5+ (macOS anterior no validado)'
          },
          {
            Elemento: 'Linux',
            'Según las fuentes': 'x86_64, glibc 2.35+, WebKitGTK 4.1 (Ubuntu 22.04+)'
          },
          {
            Elemento: 'Modelo',
            'Según las fuentes': 'Clave API (OpenAI, Anthropic, Gemini, Mistral, DeepSeek, Kimi, Qwen, xAI) u Ollama'
          },
          {
            Elemento: 'Opcional',
            'Según las fuentes': 'Chrome o Edge para el trabajo en el navegador; credenciales de Telegram o Slack'
          },
          {
            Elemento: 'Descarga Windows',
            'Según las fuentes': '.exe 96,5 MB; .msi 124,3 MB'
          },
          {
            Elemento: 'Descarga Mac',
            'Según las fuentes': '.dmg 157,6 MB (Apple Silicon) o 161,6 MB (Intel)'
          },
          {
            Elemento: 'Descarga Linux',
            'Según las fuentes': 'AppImage 224,4 MB; .deb 160,3 MB; .rpm 160,5 MB'
          }
        ],
        note: 'Las fuentes no dan cifras de RAM ni de disco; un modelo de Ollama necesita un «equipo adecuado» para su propio tamaño. En Linux, según la página de descarga, no están disponibles la entrada de voz, el mantener activo el equipo ni el control de aplicaciones de escritorio. El uso del modelo lo factura el proveedor y es independiente de cualquier plan de Kruvo.'
      },
      pricing: {
        id: 'pricing',
        title: 'Precio',
        content: [
          '**El plan Free cuesta €0 e incluye la aplicación local completa; Pro, Team y Enterprise son niveles de servicio que se acuerdan por contacto.**'
        ],
        columns: [
          'Plan',
          'Precio'
        ],
        rows: [
          {
            Plan: 'Free',
            Precio: '€0, sin cuenta de Kruvo'
          },
          {
            Plan: 'Pro',
            Precio: '€15 al mes o €144 al año'
          },
          {
            Plan: 'Team',
            Precio: '€29 por usuario al mes, mínimo 3'
          },
          {
            Plan: 'Enterprise',
            Precio: 'A medida, contrato anual'
          }
        ],
        note: 'Leído en la página de precios el 22 de diciembre de 2026, con precios en euros según el sitio. La página dice que la aplicación local tiene las mismas capacidades en los cuatro planes, que los niveles de pago cubren conexiones gestionadas y licencias de equipo, y que no hay compra de autoservicio ni prueba prometida. Kruvo no incluye créditos de proveedores.'
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada elemento siguiente procede de las páginas o notas de versión del fabricante.**'
        ],
        items: [
          '**Reglas de aprobación y auditoría.** Una política de permisos, reglas permanentes, «hard floors» que ningún modo puede rebajar y un registro de auditoría local con redacción de secretos.',
          '**Modelos.** OpenAI, Anthropic, Gemini, Mistral, DeepSeek, Kimi, Qwen, xAI u Ollama.',
          '**Conectores.** GitHub, Slack, Gmail, Outlook, Calendario, Notion, Jira, Linear, HubSpot y MCP, configurados manualmente; PaxHelm y Talqivo se conectan mediante MCP.',
          '**Uso del ordenador.** Trabajo supervisado en Chrome o Edge, en el perfil propio de Kruvo o mediante una extensión, y en aplicaciones de Windows autorizadas, con los controles Pausa, Tomar el control y Detener.',
          '**Peticiones remotas y automatizaciones.** Peticiones y aprobaciones elegibles por Telegram o Slack, más automatizaciones locales programadas que no pueden aprobarse a sí mismas ni usar herramientas del navegador.',
          '**Equipos y varios ordenadores.** Desde la 0.3.16: varios compañeros por ordenador, equipos con responsables de hasta cuatro niveles y planes que asignan pasos a ordenadores con la misma cuenta. Cada plan, y cada elemento para otro ordenador, se ejecuta solo tras tu aprobación.',
          '**Organización del trabajo.** Proyectos, lista de tareas, memoria local y compañeros locales integrados.',
          '**Actualizaciones.** Paquetes de actualización firmados que verifica el actualizador de escritorio.'
        ]
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad y flujo de datos',
        content: [
          '**La política de privacidad (actualizada por última vez el 3 de octubre de 2026) dice que las conversaciones, los registros de auditoría, los tokens de conectores y las claves de modelos permanecen en tu ordenador y que los entregables quedan en el espacio de trabajo elegido.** Enumera tres cosas que se envían a los servicios de Kruvo: datos HTTP estándar para comprobar actualizaciones, el identificador de licencia, el plan y la versión de la aplicación para validar los planes de pago, y eventos de producto sin contenido solo si la telemetría está activada.',
          'Los modelos alojados y los servicios conectados reciben los datos necesarios para sus peticiones, y las capturas de pantalla del trabajo en el navegador van a tu proveedor de modelos. Con los relés opcionales de Slack y GitHub, Kruvo Cloud procesa el contenido de los mensajes en tránsito y guarda el estado de cuenta, plan y facturación y tokens OAuth intermediados. Las conversaciones, archivos y claves de modelos locales no se suben automáticamente. PromptQuorum leyó la política el 22 de diciembre de 2026. Es anterior a la versión 0.3.16; según la página de inicio, en el trabajo entre ordenadores los pasos y los resultados pasan por el relé de Kruvo Cloud, y según la página de la extensión las capturas de pantalla no se enmascaran.'
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del fabricante. PromptQuorum no ha auditado la aplicación ni su tráfico de red.'
          }
        ]
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Windows, Mac y Linux con su propia clave API u Ollama** que quieren un agente que trabaje en archivos y herramientas conectadas.',
          '**Personas que quieren aprobar antes de las acciones,** con un registro de auditoría local.',
          '**Compradores que quieren empezar gratis en local,** sin cuenta de Kruvo.'
        ]
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que las fuentes dejan abierto',
        items: [
          '**Calidad y velocidad en la práctica.** PromptQuorum no ejecutó Kruvo y las fuentes no dan pruebas de rendimiento.',
          '**Código y licencia.** El código fuente es privado y el repositorio de versiones no muestra licencia, por lo que no se puede inspeccionar el código; los términos dicen que el software es «owned or licensed by Kruvo unless an included component states otherwise in its accompanying license».',
          '**Afirmaciones de privacidad.** Las declaraciones sobre almacenamiento local y telemetría no se contrastaron con el tráfico de red.',
          '**Equipos entre ordenadores.** Las notas de la 0.3.16 dicen que una ejecución real entre dos ordenadores a través del relé de producción aún no está cualificada; PromptQuorum no probó los equipos ni el relé.',
          '**Datos de la empresa.** La política de privacidad y los términos de Kruvo no nombran entidad jurídica, dirección ni país. El pie de página de Kruvo dice «Part of BexoCORP»; bexocorp.com indica que su equipo está en Oporto, Portugal, y no nombra ninguna entidad jurídica.',
          '**iPhone e iPad.** Las notas de la 0.3.13 mencionan compatibilidad con una aplicación para iPhone/iPad en TestFlight; las páginas del sitio leídas no dicen nada de una aplicación móvil, y PromptQuorum no la probó.'
        ]
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Precio / licencia',
          'Diferencia clave'
        ],
        rows: [
          {
            App: '[Coil](/es/power-local-llm/coil-review)',
            Plataformas: 'Mac',
            'Precio / licencia': '17,99 € / Código cerrado',
            'Diferencia clave': 'Modelos enrutador y worker en el dispositivo con herramientas de carpeta que requieren aprobación'
          },
          {
            App: '[Open Interpreter](/es/power-local-llm/open-interpreter-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia clave': 'Agente de código abierto que deja que un LLM local controle tu ordenador y ejecute código'
          },
          {
            App: '[Agent Zero](/es/power-local-llm/agent-zero-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Agente autónomo de código abierto minimalista con capacidad de programación'
          },
          {
            App: '[OpenWork](/es/power-local-llm/openwork-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT (app de escritorio)',
            'Diferencia clave': 'App de escritorio de código abierto en la que agentes de IA trabajan con tus propios archivos'
          },
          {
            App: '[Rowboat](/es/power-local-llm/rowboat-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia clave': 'Compañero de IA de código abierto con un grafo de conocimiento local en Markdown'
          }
        ],
        note: 'Los detalles de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas de cada app en su propia ficha.'
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Kruvo sin conexión?',
            a: 'No por defecto: necesita un modelo, y una clave API envía las peticiones al proveedor. Con Ollama y un modelo local, las peticiones al modelo se quedan en tu ordenador, mientras que los conectores y las comprobaciones de actualizaciones siguen usando la red.'
          },
          {
            q: '¿Puede Kruvo actuar sin preguntarme?',
            a: 'Según el fabricante, las acciones de «hard floor» requieren aprobación humana, y las acciones de ordenador clasificadas como sensibles necesitan aprobación en la aplicación de escritorio en cualquier modo. Las demás herramientas siguen la política de permisos y las reglas permanentes que definas.'
          },
          {
            q: '¿Cuál es la versión actual?',
            a: 'La página de descarga, el registro de cambios, la página de inicio y la versión «Latest» de GitHub indican la 0.3.16 (13 de noviembre de 2026; archivos de Linux añadidos el 14 de noviembre). Las capturas y la guía de uso del ordenador del sitio se refieren a una aplicación 0.3.4; consulta las notas de versión de la compilación que instales.'
          },
          {
            q: '¿Funciona Kruvo en Linux?',
            a: 'Según la página de descarga, la versión 0.3.16 tiene paquetes x86_64 AppImage, .deb y .rpm que necesitan glibc 2.35+ y WebKitGTK 4.1; la entrada de voz, el mantener activo el equipo y el control de aplicaciones de escritorio no están disponibles allí. Los paquetes no están firmados con GPG, así que la página indica verificar la suma SHA-256. PromptQuorum no los instaló.'
          },
          {
            q: '¿Pueden trabajar juntos varios ordenadores?',
            a: 'Según el fabricante, desde la 0.3.16 los ordenadores con la misma cuenta de Kruvo pueden compartir un plan que asigna pasos a compañeros en distintos ordenadores, y los pasos y resultados pasan por el relé de Kruvo Cloud. Cada plan se ejecuta solo tras tu aprobación. Las notas de versión dicen que una ejecución real entre dos ordenadores a través del relé de producción aún no está cualificada.'
          },
          {
            q: '¿Es gratis Kruvo?',
            a: 'Según la página de precios, la aplicación local es gratuita en el plan Free y tiene las mismas capacidades en los cuatro planes; Pro, Team y Enterprise son niveles de servicio que se acuerdan por contacto (los precios en euros indicados están en la sección Precio). El uso del modelo lo factura aparte tu proveedor o se ejecuta con Ollama.'
          },
          {
            q: '¿Hay una aplicación para iPhone?',
            a: 'Las notas de la 0.3.13 dicen que la compilación es compatible con la aplicación para iPhone/iPad disponible en TestFlight, mientras que las páginas del sitio leídas el 22 de diciembre de 2026 no mencionan una aplicación móvil (un pie de captura dice «not a mobile app»). PromptQuorum no probó la aplicación de TestFlight.'
          }
        ]
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Kruvo es un agente de escritorio gratuito para empezar que, según el fabricante, mantiene conversaciones, claves y registros de auditoría en tu ordenador, trabaja en una carpeta que eliges y pregunta antes de las acciones sensibles, con tu propia clave API u Ollama. Su última actualización es del 14 de noviembre de 2026 (versión 0.3.16, con paquetes de Linux y equipos de compañeros), y el fabricante publica sumas SHA-256 y una política de privacidad del 3 de octubre de 2026. En contra, es de código cerrado, sus instaladores no están firmados con código, notarizados ni con GPG, su historial de versiones empieza el 18 de septiembre de 2026, la política de privacidad es anterior al relé entre ordenadores, las páginas de Kruvo no nombran entidad jurídica ni país y todas las afirmaciones de comportamiento y privacidad vienen del fabricante. Encaja con usuarios de Windows, Mac y Linux que quieren reglas de aprobación alrededor de un agente; quien prefiera código abierto puede comparar [Open Interpreter](/es/power-local-llm/open-interpreter-review), [Agent Zero](/es/power-local-llm/agent-zero-review) u [OpenWork](/es/power-local-llm/openwork-review).'
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Kruvo](https://kruvo.ai) — páginas de inicio, descarga, precios, documentación, seguridad, extensión, evolución y casos de uso, leídas el 22 de diciembre de 2026.',
          '[Registro de cambios de Kruvo](https://kruvo.ai/changelog), [política de privacidad](https://kruvo.ai/privacy) y [términos](https://kruvo.ai/terms) — notas de versión hasta la 0.3.16, tratamiento de datos, relés en la nube y texto de licencia, leídos el 22 de diciembre de 2026.',
          '[Versiones de Kruvo en GitHub](https://github.com/pvaz/kruvo-releases/releases) — fechas de publicación, archivos y notas de las versiones 0.3.0 a 0.3.16, y la indicación de que el código fuente es privado, leídos el 22 de diciembre de 2026.',
          '[BexoCORP](https://bexocorp.com) — la empresa matriz que nombra el pie de página de Kruvo; indica que su equipo está en Oporto, Portugal (leído el 22 de diciembre de 2026).'
        ]
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Coil](/es/power-local-llm/coil-review) — un arnés de agentes para Mac con modelos en el dispositivo y recibos de enrutamiento.',
          '[Reseña de Open Interpreter](/es/power-local-llm/open-interpreter-review) — un agente de código abierto que ejecuta código en tu ordenador.',
          '[Reseña de Agent Zero](/es/power-local-llm/agent-zero-review) — un agente autónomo minimalista con capacidad de programación.',
          '[LLM locales para código y desarrollo: comparativa](/es/power-local-llm/local-llm-code-development-compared) — la comparativa de categoría para herramientas de programación y agentes.',
          '[Reseña de OpenWork](/es/power-local-llm/openwork-review) — una aplicación de escritorio de código abierto en la que agentes de IA trabajan con tus propios archivos.',
          '[Reseña de Rowboat](/es/power-local-llm/rowboat-review) — un compañero de IA de código abierto con un grafo de conocimiento local.'
        ]
      }
    }
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/kruvo-review-hero-fr.webp',
    title: 'Avis sur Kruvo : un collègue IA de bureau qui demande avant d’agir',
    seoTitle: 'Avis sur Kruvo : collègue IA de bureau Windows, Mac, Linux',
    intro: 'Kruvo est une application de bureau pour Windows, macOS et Linux, éditée par BexoCORP, qui, selon ses propres pages, travaille dans un dossier de votre choix avec votre propre clé d’un fournisseur de modèles ou avec Ollama, se connecte à des outils comme GitHub, Slack et Gmail, et demande une approbation avant les actions sensibles. Cet avis s’appuie sur le site, les notes de version et le dépôt GitHub des versions de l’éditeur (lus le 22 décembre 2026), traite la version 0.3.16 avec ses paquets Linux et les équipes de collègues, et liste ce que les sources ne confirment pas. PromptQuorum n’a ni installé ni testé l’application.',
    metaDescription: 'Avis sur Kruvo : collègue IA pour Windows, macOS et Linux qui travaille dans votre dossier avec votre clé API ou Ollama et demande avant d’agir.',
    twitterDescription: 'Avis sur Kruvo : collègue IA de bureau local-first pour Windows, macOS et Linux avec règles d’approbation. Prérequis, offres, version 0.3.16 et points non confirmés.',
    audience: 'Utilisateurs de Windows, de Mac et de Linux qui veulent savoir ce dont Kruvo a besoin, ce qu’il coûte, où vont leurs données, comment fonctionnent ses règles d’approbation et quelles affirmations les sources laissent non confirmées.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Kruvo',
    targetKeywords: [
      'avis kruvo',
      'collègue ia local-first',
      'agent ia de bureau windows macos linux',
      'agent ia avec règles d’approbation',
      'kruvo ollama clé api',
      'bexocorp kruvo'
    ],
    current_hardware_mentioned: [
      'Windows PC, Mac (macOS 13.5+) or Linux x86_64 PC'
    ],
    leadAnswerBlock: '**Kruvo (0.3.16, 13 novembre 2026) est une application de bureau à code fermé, gratuite au départ, pour Windows, macOS et Linux ; selon l’éditeur, elle travaille dans un dossier choisi avec votre clé API ou Ollama et demande avant les actions sensibles.** PromptQuorum ne l\’a pas testée.',
    quickAnswerTop: {
      fr: {
        question: 'Que faut-il pour utiliser Kruvo ?',
        answer: 'Un PC 64 bits sous Windows 10 22H2 ou Windows 11, un Mac sous macOS 13.5 ou plus récent, ou un PC Linux x86_64 (glibc 2.35+ et WebKitGTK 4.1), plus un modèle : une clé API de fournisseur prise en charge ou Ollama sur un matériel adapté. Les coûts du modèle sont à part.',
        bullets: [
          'Selon l’éditeur, les cartes d’approbation indiquent l’outil, la cible et la raison, et les actions « hard floor » exigent une décision humaine.',
          'L’usage de l’ordinateur (Chrome ou Edge supervisé, applications Windows autorisées) est désactivé par défaut et demande un accord par site ou application.',
          'Le mode Work s’exécute dans un dossier avec des outils ; le mode Chat répond sans eux.',
          'Les automatisations locales planifiées et les demandes par Telegram ou Slack ne fonctionnent que si Kruvo est lancé.'
        ],
        updatedDate: '2026-12'
      }
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer'
      },
      {
        label: 'Qu’est-ce que Kruvo ?',
        anchor: 'what-is-kruvo'
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it'
      },
      {
        label: 'Ce qu’il vous faut',
        anchor: 'requirements'
      },
      {
        label: 'Tarif',
        anchor: 'pricing'
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features'
      },
      {
        label: 'Confidentialité et flux de données',
        anchor: 'privacy'
      },
      {
        label: 'À qui il s’adresse',
        anchor: 'who-should-use'
      },
      {
        label: 'Ce que les sources laissent ouvert',
        anchor: 'who-should-not-use'
      },
      {
        label: 'Concurrents et alternatives',
        anchor: 'vs-alternatives'
      },
      {
        label: 'Questions fréquentes',
        anchor: 'faq'
      },
      {
        label: 'Verdict',
        anchor: 'verdict'
      },
      {
        label: 'Sources',
        anchor: 'sources'
      },
      {
        label: 'Lectures associées',
        anchor: 'related-reading'
      }
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Kruvo est une application de bureau pour Windows, macOS et Linux où un modèle de votre choix travaille dans un dossier et des outils connectés, avec des règles d’approbation et un journal d’audit local.'
          },
          {
            type: 'plain-terms',
            text: 'Vous donnez une tâche et un dossier à Kruvo, il fait le travail avec votre clé API ou un modèle Ollama et s’arrête pour vous demander avant tout ce qui est sensible.'
          }
        ],
        items: [
          'Maintenance : GitHub affiche des versions de la 0.3.0 le 18 septembre à la 0.3.16 le 13 novembre 2026 (paquets Linux ajoutés le 14 novembre), soit 38 jours avant la lecture des pages par PromptQuorum le 22 décembre 2026 ; aucun avertissement de projet abandonné ne s’applique donc.',
          'Licence : code fermé ; le dépôt des versions indique que le code source du produit est conservé dans un dépôt privé.',
          'Versions : la page de téléchargement, le journal des modifications, la page d’accueil et la version « Latest » de GitHub indiquent toutes la 0.3.16 ; les captures et le guide d’usage de l’ordinateur du site renvoient à une application 0.3.4.',
          'Signature : les installateurs Windows ne sont pas signés, les builds Mac ne sont pas notariés et les paquets Linux ne sont pas signés GPG ; des sommes SHA-256 sont publiées.',
          'Base : le site, les notes de version et GitHub de l’éditeur, lus le 22 décembre 2026, sans test pratique.'
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni testé, ni évalué Kruvo. Les affirmations sur le comportement, la sécurité et la confidentialité ci-dessous viennent de l’éditeur.'
          }
        ]
      },
      overview: {
        id: 'what-is-kruvo',
        title: 'Qu’est-ce que Kruvo ?',
        content: [
          '**Kruvo est un « collègue IA » de bureau : une application qui utilise le modèle de votre choix pour travailler avec un dossier sélectionné et des outils connectés, et soumet ses actions proposées à votre approbation.** Le site le présente comme un travail IA local-first sous votre contrôle et indique qu’il fait partie de BexoCORP. Le journal des modifications cite la version 0.3.0 (18 septembre 2026) comme celle où le produit est devenu Kruvo.',
          'Le mode Work s’exécute dans un dossier avec fichiers, terminal et connecteurs ; le mode Chat répond sans outils. L’application propose aussi des projets avec leurs propres dossiers, une liste de tâches personnelle, une mémoire locale, des collègues locaux intégrés (personas spécialisés) et une interface en huit langues. Le travail local ne demande pas de compte Kruvo. La version 0.3.16 (13 novembre 2026) ajoute plusieurs collègues par ordinateur, des équipes avec des responsables sur quatre niveaux au plus et, pour les ordinateurs connectés au même compte Kruvo, des plans qui répartissent les étapes entre eux une fois que vous les avez approuvés.'
        ]
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Kruvo se télécharge directement depuis son propre site pour Windows, macOS et Linux ; les mêmes fichiers sont sur GitHub Releases.**'
        ],
        columns: [
          'Canal',
          'Lien'
        ],
        rows: [
          {
            Canal: 'Windows 10 22H2 / 11 (.exe, .msi)',
            Lien: '[Page de téléchargement](https://kruvo.ai/download)'
          },
          {
            Canal: 'macOS 13.5+ (Apple Silicon, Intel)',
            Lien: '[Page de téléchargement](https://kruvo.ai/download)'
          },
          {
            Canal: 'Linux x86_64 (.AppImage, .deb, .rpm)',
            Lien: '[Page de téléchargement](https://kruvo.ai/download)'
          },
          {
            Canal: 'Site web',
            Lien: '[kruvo.ai](https://kruvo.ai)'
          },
          {
            Canal: 'Politique de confidentialité',
            Lien: '[kruvo.ai/privacy](https://kruvo.ai/privacy)'
          },
          {
            Canal: 'Fichiers et notes de version',
            Lien: '[GitHub Releases](https://github.com/pvaz/kruvo-releases/releases)'
          }
        ],
        note: 'Version lue : 0.3.16, indiquée par la page de téléchargement, le journal des modifications, la page d’accueil et la version « Latest » de GitHub. La page de téléchargement date les fichiers Windows et Mac du 13 novembre 2026 et les fichiers Linux du 14 novembre 2026 (lue le 22 décembre 2026). Le « 0.3.4 » du site désigne la version de l’application avec laquelle ses captures et son guide d’usage de l’ordinateur ont été réalisés. Les installateurs Windows ne sont pas signés, les builds Mac ne sont pas notariés et les paquets Linux ne sont pas signés GPG, si bien que Windows SmartScreen et macOS Gatekeeper avertissent ; l’éditeur publie des sommes SHA-256 et demande de vérifier le fichier d’abord et de ne jamais désactiver la protection du système. Le README GitHub décrit toujours uniquement Windows et macOS, avec macOS 12 ou plus récent ; cet avis suit la page de téléchargement (macOS 13.5+ pour toutes les fonctions).'
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Kruvo exige Windows 10 22H2 ou Windows 11 (64 bits), macOS 13.5 ou plus récent, ou Linux x86_64 avec glibc 2.35+ et WebKitGTK 4.1, et un modèle : une clé API de fournisseur prise en charge ou Ollama.**'
        ],
        columns: [
          'Élément',
          'Selon les sources'
        ],
        rows: [
          {
            'Élément': 'Système d’exploitation',
            'Selon les sources': 'Windows 10 22H2 / 11 ou macOS 13.5+ (macOS plus ancien non validé)'
          },
          {
            'Élément': 'Linux',
            'Selon les sources': 'x86_64, glibc 2.35+, WebKitGTK 4.1 (Ubuntu 22.04+)'
          },
          {
            'Élément': 'Modèle',
            'Selon les sources': 'Clé API (OpenAI, Anthropic, Gemini, Mistral, DeepSeek, Kimi, Qwen, xAI) ou Ollama'
          },
          {
            'Élément': 'Facultatif',
            'Selon les sources': 'Chrome ou Edge pour le travail dans le navigateur ; identifiants Telegram ou Slack'
          },
          {
            'Élément': 'Téléchargement Windows',
            'Selon les sources': '.exe 96,5 MB ; .msi 124,3 MB'
          },
          {
            'Élément': 'Téléchargement Mac',
            'Selon les sources': '.dmg 157,6 MB (Apple Silicon) ou 161,6 MB (Intel)'
          },
          {
            'Élément': 'Téléchargement Linux',
            'Selon les sources': 'AppImage 224,4 MB ; .deb 160,3 MB ; .rpm 160,5 MB'
          }
        ],
        note: 'Les sources ne donnent aucun chiffre de RAM ni de disque ; un modèle Ollama demande un « matériel adapté » à sa propre taille. Sous Linux, la page de téléchargement indique que la saisie vocale, le maintien en éveil et le contrôle des applications de bureau ne sont pas disponibles. L’usage du modèle est facturé par le fournisseur et reste distinct de toute offre Kruvo.'
      },
      pricing: {
        id: 'pricing',
        title: 'Tarif',
        content: [
          '**L’offre Free coûte 0 € et comprend l’application locale complète ; Pro, Team et Enterprise sont des niveaux de service convenus par contact.**'
        ],
        columns: [
          'Offre',
          'Prix'
        ],
        rows: [
          {
            Offre: 'Free',
            Prix: '0 €, sans compte Kruvo'
          },
          {
            Offre: 'Pro',
            Prix: '15 € par mois ou 144 € par an'
          },
          {
            Offre: 'Team',
            Prix: '29 € par utilisateur et par mois, minimum 3'
          },
          {
            Offre: 'Enterprise',
            Prix: 'Sur mesure, contrat annuel'
          }
        ],
        note: 'Relevé sur la page des tarifs le 22 décembre 2026, prix en euros selon le site. La page indique que l’application locale offre les mêmes capacités dans les quatre offres, que les niveaux payants couvrent des connexions gérées et des licences d’équipe, et qu’il n’y a ni paiement en libre-service ni essai promis. Kruvo n’inclut pas de crédits des fournisseurs.'
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque élément ci-dessous provient des pages ou des notes de version de l’éditeur.**'
        ],
        items: [
          '**Règles d’approbation et audit.** Une politique d’autorisations, des règles permanentes, des « hard floors » qu’aucun mode ne peut abaisser et un journal d’audit local avec masquage des secrets.',
          '**Modèles.** OpenAI, Anthropic, Gemini, Mistral, DeepSeek, Kimi, Qwen, xAI ou Ollama.',
          '**Connecteurs.** GitHub, Slack, Gmail, Outlook, Calendrier, Notion, Jira, Linear, HubSpot et MCP, configurés manuellement ; PaxHelm et Talqivo se connectent via MCP.',
          '**Usage de l’ordinateur.** Travail supervisé dans Chrome ou Edge, dans le profil propre de Kruvo ou via une extension, et dans des applications Windows autorisées, avec les commandes Pause, Prendre la main et Arrêt.',
          '**Demandes à distance et automatisations.** Demandes et approbations éligibles par Telegram ou Slack, plus des automatisations locales planifiées qui ne peuvent ni s’approuver elles-mêmes ni utiliser les outils du navigateur.',
          '**Équipes et plusieurs ordinateurs.** Depuis la 0.3.16 : plusieurs collègues par ordinateur, des équipes avec des responsables sur quatre niveaux au plus et des plans qui attribuent des étapes à des ordinateurs connectés au même compte. Chaque plan, et chaque élément destiné à un autre ordinateur, ne s’exécute qu’après votre approbation.',
          '**Organisation du travail.** Projets, liste de tâches, mémoire locale et collègues locaux intégrés.',
          '**Mises à jour.** Paquets de mise à jour signés, vérifiés par le programme de mise à jour du bureau.'
        ]
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité et flux de données',
        content: [
          '**La politique de confidentialité (dernière mise à jour le 3 octobre 2026) indique que les conversations, les journaux d’audit, les jetons de connecteurs et les clés de modèles restent sur votre ordinateur, et que les livrables restent dans l’espace de travail choisi.** Elle cite trois éléments envoyés aux services Kruvo : des données HTTP standard pour les vérifications de mise à jour, l’identifiant de licence, l’offre et la version de l’application pour valider les offres payantes, et des événements produit sans contenu uniquement si la télémétrie est activée.',
          'Les modèles hébergés et les services connectés reçoivent les données nécessaires à leurs requêtes, et les captures d’écran prises pendant le travail dans le navigateur vont à votre fournisseur de modèles. Avec les relais Slack et GitHub facultatifs, Kruvo Cloud traite le contenu des messages en transit et conserve l’état du compte, de l’offre et de la facturation ainsi que des jetons OAuth intermédiés. Les conversations, fichiers et clés de modèles locaux ne sont pas envoyés automatiquement. PromptQuorum a lu la politique le 22 décembre 2026. Elle est antérieure à la version 0.3.16 ; selon la page d’accueil, pour le travail entre ordinateurs, les étapes et les résultats transitent par le relais Kruvo Cloud, et selon la page de l’extension, les captures d’écran ne sont pas masquées.'
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations de l’éditeur. PromptQuorum n’a audité ni l’application ni son trafic réseau.'
          }
        ]
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Utilisateurs de Windows, de Mac et de Linux ayant leur propre clé API ou Ollama** qui veulent un agent travaillant dans des fichiers et des outils connectés.',
          '**Personnes qui veulent une approbation avant les actions,** avec un journal d’audit local.',
          '**Acheteurs qui veulent démarrer gratuitement en local,** sans compte Kruvo.'
        ]
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que les sources laissent ouvert',
        items: [
          '**Qualité et vitesse à l’usage.** PromptQuorum n’a pas exécuté Kruvo et les sources ne donnent aucun benchmark.',
          '**Code et licence.** Le code source est privé et le dépôt des versions n’affiche aucune licence ; le code ne peut donc pas être inspecté. Les conditions disent que le logiciel est « owned or licensed by Kruvo unless an included component states otherwise in its accompanying license ».',
          '**Affirmations de confidentialité.** Les déclarations sur le stockage local et la télémétrie n’ont pas été comparées au trafic réseau.',
          '**Équipes entre ordinateurs.** Les notes de la 0.3.16 disent qu’une exécution réelle entre deux ordinateurs via le relais de production n’est pas encore qualifiée ; PromptQuorum n’a testé ni les équipes ni le relais.',
          '**Informations sur l’entreprise.** La politique de confidentialité et les conditions de Kruvo ne nomment ni entité juridique, ni adresse, ni pays. Le pied de page de Kruvo indique « Part of BexoCORP » ; bexocorp.com indique que son équipe est à Porto, au Portugal, et ne nomme aucune entité juridique.',
          '**iPhone et iPad.** Les notes de la 0.3.13 mentionnent la compatibilité avec une application iPhone/iPad sur TestFlight ; les pages du site lues ne disent rien d’une application mobile, et PromptQuorum ne l’a pas testée.'
        ]
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Plateformes',
          'Prix / licence',
          'Différence clé'
        ],
        rows: [
          {
            Application: '[Coil](/fr/power-local-llm/coil-review)',
            Plateformes: 'Mac',
            'Prix / licence': '17,99 € / Code fermé',
            'Différence clé': 'Modèles routeur et worker sur l’appareil avec outils de dossier soumis à approbation'
          },
          {
            Application: '[Open Interpreter](/fr/power-local-llm/open-interpreter-review)',
            Plateformes: 'macOS, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence clé': 'Agent open source qui laisse un LLM local piloter votre ordinateur et exécuter du code'
          },
          {
            Application: '[Agent Zero](/fr/power-local-llm/agent-zero-review)',
            Plateformes: 'macOS, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Agent autonome open source minimaliste avec capacité de codage'
          },
          {
            Application: '[OpenWork](/fr/power-local-llm/openwork-review)',
            Plateformes: 'macOS, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT (application de bureau)',
            'Différence clé': 'Application de bureau open source où des agents IA travaillent sur vos propres fichiers'
          },
          {
            Application: '[Rowboat](/fr/power-local-llm/rowboat-review)',
            Plateformes: 'macOS, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence clé': 'Collègue IA open source avec un graphe de connaissances local en Markdown'
          }
        ],
        note: 'Les détails des concurrents changent souvent ; vérifiez le prix, la licence et les plateformes de chaque application sur sa propre fiche.'
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Kruvo fonctionne-t-il hors ligne ?',
            a: 'Pas par défaut : il faut un modèle, et une clé API envoie les requêtes au fournisseur. Avec Ollama et un modèle local, les requêtes au modèle restent sur votre ordinateur, tandis que les connecteurs et les vérifications de mise à jour utilisent toujours le réseau.'
          },
          {
            q: 'Kruvo peut-il agir sans me demander ?',
            a: 'Selon l’éditeur, les actions « hard floor » exigent une approbation humaine, et les actions informatiques classées sensibles demandent une approbation dans l’application de bureau, quel que soit le mode. Les autres outils suivent la politique d’autorisations et les règles permanentes que vous définissez.'
          },
          {
            q: 'Quelle est la version actuelle ?',
            a: 'La page de téléchargement, le journal des modifications, la page d’accueil et la version « Latest » de GitHub indiquent toutes la 0.3.16 (13 novembre 2026 ; fichiers Linux ajoutés le 14 novembre). Les captures et le guide d’usage de l’ordinateur du site renvoient à une application 0.3.4 ; consultez les notes de version du build que vous installez.'
          },
          {
            q: 'Kruvo fonctionne-t-il sous Linux ?',
            a: 'Selon la page de téléchargement, la version 0.3.16 propose des paquets x86_64 AppImage, .deb et .rpm qui demandent glibc 2.35+ et WebKitGTK 4.1 ; la saisie vocale, le maintien en éveil et le contrôle des applications de bureau n’y sont pas disponibles. Les paquets ne sont pas signés GPG, donc la page recommande de vérifier la somme SHA-256. PromptQuorum ne les a pas installés.'
          },
          {
            q: 'Plusieurs ordinateurs peuvent-ils travailler ensemble ?',
            a: 'Selon l’éditeur, depuis la 0.3.16, les ordinateurs connectés au même compte Kruvo peuvent partager un plan qui attribue des étapes à des collègues sur différents ordinateurs, et les étapes et résultats transitent par le relais Kruvo Cloud. Chaque plan ne s’exécute qu’après votre approbation. Les notes de version disent qu’une exécution réelle entre deux ordinateurs via le relais de production n’est pas encore qualifiée.'
          },
          {
            q: 'Kruvo est-il gratuit ?',
            a: 'Selon la page des tarifs, l’application locale est gratuite dans l’offre Free et offre les mêmes capacités dans les quatre offres ; Pro, Team et Enterprise sont des niveaux de service convenus sur demande (les prix en euros indiqués figurent dans la section Tarif). L’usage du modèle est facturé à part par votre fournisseur ou passe par Ollama.'
          },
          {
            q: 'Existe-t-il une application iPhone ?',
            a: 'Les notes de la 0.3.13 indiquent que le build est compatible avec l’application iPhone/iPad disponible sur TestFlight, alors que les pages du site lues le 22 décembre 2026 ne mentionnent aucune application mobile (une légende de capture dit « not a mobile app »). PromptQuorum n’a pas testé l’application TestFlight.'
          }
        ]
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Kruvo est un agent de bureau gratuit au départ qui, selon l’éditeur, garde conversations, clés et journaux d’audit sur votre ordinateur, travaille dans un dossier de votre choix et demande avant les actions sensibles, avec votre propre clé API ou Ollama. Sa dernière mise à jour date du 14 novembre 2026 (version 0.3.16, avec paquets Linux et équipes de collègues), et l’éditeur publie des sommes SHA-256 et une politique de confidentialité datée du 3 octobre 2026. En revanche, son code est fermé, ses installateurs ne sont ni signés, ni notariés, ni signés GPG, son historique de versions commence le 18 septembre 2026, la politique de confidentialité est antérieure au relais entre ordinateurs, les pages de Kruvo ne nomment ni entité juridique ni pays et toutes les affirmations sur le comportement et la confidentialité viennent de l’éditeur. Il convient aux utilisateurs de Windows, de Mac et de Linux qui veulent des règles d’approbation autour d’un agent ; ceux qui préfèrent un code ouvert peuvent comparer [Open Interpreter](/fr/power-local-llm/open-interpreter-review), [Agent Zero](/fr/power-local-llm/agent-zero-review) ou [OpenWork](/fr/power-local-llm/openwork-review).'
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Kruvo](https://kruvo.ai) — pages d’accueil, téléchargement, tarifs, documentation, sécurité, extension, évolution et cas d’usage, lues le 22 décembre 2026.',
          '[Journal des modifications de Kruvo](https://kruvo.ai/changelog), [politique de confidentialité](https://kruvo.ai/privacy) et [conditions](https://kruvo.ai/terms) — notes de version jusqu’à la 0.3.16, traitement des données, relais cloud et formulation de la licence, lus le 22 décembre 2026.',
          '[Versions de Kruvo sur GitHub](https://github.com/pvaz/kruvo-releases/releases) — dates de publication, fichiers et notes des versions 0.3.0 à 0.3.16, et mention que le code source est privé, lues le 22 décembre 2026.',
          '[BexoCORP](https://bexocorp.com) — la maison mère nommée dans le pied de page de Kruvo ; elle indique que son équipe est à Porto, au Portugal (lu le 22 décembre 2026).'
        ]
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur Coil](/fr/power-local-llm/coil-review) — un harnais d’agent pour Mac avec modèles sur l’appareil et reçus de routage.',
          '[Avis sur Open Interpreter](/fr/power-local-llm/open-interpreter-review) — un agent open source qui exécute du code sur votre ordinateur.',
          '[Avis sur Agent Zero](/fr/power-local-llm/agent-zero-review) — un agent autonome minimaliste avec capacité de codage.',
          '[LLM locaux pour le code et le développement : comparatif](/fr/power-local-llm/local-llm-code-development-compared) — le comparatif de catégorie pour les outils de codage et d’agents.',
          '[Avis sur OpenWork](/fr/power-local-llm/openwork-review) — une application de bureau open source où des agents IA travaillent sur vos propres fichiers.',
          '[Avis sur Rowboat](/fr/power-local-llm/rowboat-review) — un collègue IA open source avec un graphe de connaissances local.'
        ]
      }
    }
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/kruvo-review-hero-ja.webp',
    title: 'Kruvoレビュー：実行前に確認を求めるデスクトップAIコワーカー',
    seoTitle: 'Kruvoレビュー：3OS対応のデスクトップAIコワーカー',
    intro: 'Kruvoは、BexoCORPが提供するWindows・macOS・Linux向けのデスクトップアプリです。公式ページによると、選んだフォルダで自分のモデル提供元のAPIキーまたはOllamaを使って作業し、GitHub・Slack・Gmailなどのツールと連携し、機微な操作の前に承認を求めます。このレビューは、提供元のWebサイト、リリースノート、GitHubのリリース用リポジトリ（2026年12月22日に読み取り）を読み、Linuxパッケージとコワーカーのチームを加えたバージョン0.3.16を扱い、情報源で確認できなかった点を挙げます。PromptQuorumはこのアプリをインストールも検証もしていません。',
    metaDescription: 'Kruvoレビュー：自分のAPIキーまたはOllamaでフォルダ内を作業し、実行前に確認するWindows・macOS・Linux向けAIコワーカー。料金・必要環境・未確認点を整理。',
    twitterDescription: 'Kruvoレビュー：承認ルールを備えたWindows・macOS・Linux向けローカルファーストAIコワーカー。必要環境、プラン、バージョン0.3.16、未確認点。',
    audience: 'Kruvoに何が必要か、いくらかかるか、データがどこへ行くか、承認ルールがどう働くか、情報源が確認していない点は何かを知りたいWindows・Mac・Linuxユーザー。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kruvo レビュー',
    targetKeywords: [
      'kruvo レビュー',
      'ローカルファースト aiコワーカー',
      'デスクトップ aiエージェント windows macos linux',
      '承認ルール付き aiエージェント',
      'kruvo ollama apiキー',
      'bexocorp kruvo'
    ],
    current_hardware_mentioned: [
      'Windows PC, Mac (macOS 13.5+) or Linux x86_64 PC'
    ],
    leadAnswerBlock: '**Kruvo（バージョン0.3.16、2026年11月13日公開）は、無料で始められるクローズドソースのWindows・macOS・Linux向けデスクトップアプリで、提供元によると、選んだフォルダで自分のモデル提供元のキーまたはOllamaを使って作業し、機微な操作の前に確認します。** このレビューの動作とプライバシーに関する記述はすべて提供元のページとリリースノートに基づいており、PromptQuorumはインストールも検証もしていません。',
    quickAnswerTop: {
      ja: {
        question: 'Kruvoを動かすには何が必要ですか？',
        answer: '64ビット版のWindows 10 22H2またはWindows 11、macOS 13.5以降のMac、またはx86_64のLinux PC（glibc 2.35以降とWebKitGTK 4.1）に加えて、モデルが必要です。対応するモデル提供元のAPIキー、または適切なハードウェア上のOllamaを使います。モデルの利用料は別です。',
        bullets: [
          '提供元によると、承認カードにツール・対象・理由が表示され、ハードフロア操作には人間の判断が必要です。',
          'コンピューター操作（監督下のChromeまたはEdge、許可されたWindowsアプリ）は初期設定でオフで、サイトやアプリごとの同意が必要です。',
          'Workモードはツール付きでフォルダ内を作業し、Chatモードはツールなしで回答します。',
          '予定されたローカル自動化と、TelegramやSlackからの依頼は、Kruvoの起動中のみ動作します。'
        ],
        updatedDate: '2026-12'
      }
    },
    toc: [
      {
        label: 'クイックアンサー',
        anchor: 'quick-answer'
      },
      {
        label: 'Kruvoとは',
        anchor: 'what-is-kruvo'
      },
      {
        label: '入手方法',
        anchor: 'get-it'
      },
      {
        label: '必要な環境',
        anchor: 'requirements'
      },
      {
        label: '料金',
        anchor: 'pricing'
      },
      {
        label: '情報源で確認できた機能',
        anchor: 'key-features'
      },
      {
        label: 'プライバシーとデータの流れ',
        anchor: 'privacy'
      },
      {
        label: '向いている人',
        anchor: 'who-should-use'
      },
      {
        label: '情報源が明らかにしていない点',
        anchor: 'who-should-not-use'
      },
      {
        label: '競合と代替ツール',
        anchor: 'vs-alternatives'
      },
      {
        label: 'よくある質問',
        anchor: 'faq'
      },
      {
        label: '総評',
        anchor: 'verdict'
      },
      {
        label: '情報源',
        anchor: 'sources'
      },
      {
        label: '関連記事',
        anchor: 'related-reading'
      }
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Kruvoは、自分で選んだモデルがフォルダと連携ツールで作業するWindows・macOS・Linux向けデスクトップアプリで、承認ルールとローカルの監査記録を備えています。'
          },
          {
            type: 'plain-terms',
            text: 'タスクとフォルダを渡すと、自分のAPIキーまたはOllamaのモデルで作業を進め、機微な操作の前に止まって確認を求めます。'
          }
        ],
        items: [
          'メンテナンス：GitHubには9月18日の0.3.0から2026年11月13日の0.3.16までのリリースがあり（Linuxパッケージは11月14日に追加）、PromptQuorumがページを読み取った2026年12月22日の38日前なので、プロジェクト停止の警告は該当しません。',
          'ライセンス：クローズドソース。リリース用リポジトリは、製品のソースがプライベートリポジトリにあると説明しています。',
          'バージョン：ダウンロードページ、変更履歴、トップページ、GitHubの「Latest」リリースはいずれも0.3.16と記載。サイトのスクリーンショットとコンピューター操作ガイドは0.3.4のアプリを指します。',
          '署名：Windowsのインストーラーはコード署名なし、Macのビルドは公証なし、LinuxパッケージはGPG署名なしです。SHA-256チェックサムは公開されています。',
          '根拠：提供元のサイト、リリースノート、GitHub（2026年12月22日に読み取り）。実機での検証はしていません。'
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはKruvoをインストールも検証もベンチマークもしていません。以下の動作・セキュリティ・プライバシーに関する記述は提供元のものです。'
          }
        ]
      },
      overview: {
        id: 'what-is-kruvo',
        title: 'Kruvoとは',
        content: [
          '**Kruvoはデスクトップ向けの「AIコワーカー」です。選んだモデルで指定フォルダと連携ツールを使って作業し、提案した操作を承認のために表示するアプリです。** サイトでは、自分の管理下で行うローカルファーストのAI作業と説明され、BexoCORPの一部とされています。変更履歴では、バージョン0.3.0（2026年9月18日）が製品がKruvoになったリリースとして記載されています。',
          'Workモードはファイル・ターミナル・コネクターを使ってフォルダ内で動き、Chatモードはツールなしで回答します。独自のフォルダを持つプロジェクト、個人用タスクリスト、ローカルメモリ、組み込みのローカルコワーカー（専門ペルソナ）、8言語のインターフェースもあります。ローカルでの作業にKruvoアカウントは不要です。 バージョン0.3.16（2026年11月13日）では、1台のコンピューターに複数のコワーカー、最大4階層のマネージャー付きチーム、同じKruvoアカウントでサインインしたコンピューター間で、承認後に手順を分担するプランが加わりました。'
        ]
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**KruvoはWindows・macOS・Linux向けに公式サイトから直接ダウンロードでき、同じファイルがGitHub Releasesにもあります。**'
        ],
        columns: [
          '入手先',
          'リンク'
        ],
        rows: [
          {
            '入手先': 'Windows 10 22H2／11（.exe、.msi）',
            'リンク': '[ダウンロードページ](https://kruvo.ai/download)'
          },
          {
            '入手先': 'macOS 13.5以降（Apple Silicon、Intel）',
            'リンク': '[ダウンロードページ](https://kruvo.ai/download)'
          },
          {
            '入手先': 'Linux x86_64（.AppImage、.deb、.rpm）',
            'リンク': '[ダウンロードページ](https://kruvo.ai/download)'
          },
          {
            '入手先': '公式サイト',
            'リンク': '[kruvo.ai](https://kruvo.ai)'
          },
          {
            '入手先': 'プライバシーポリシー',
            'リンク': '[kruvo.ai/privacy](https://kruvo.ai/privacy)'
          },
          {
            '入手先': 'リリースファイルとノート',
            'リンク': '[GitHub Releases](https://github.com/pvaz/kruvo-releases/releases)'
          }
        ],
        note: '読み取ったバージョン：0.3.16。ダウンロードページ、変更履歴、トップページ、GitHubの「Latest」リリースがいずれも示しています。ダウンロードページはWindowsとMacのファイルを2026年11月13日、Linuxのファイルを2026年11月14日としています（2026年12月22日に読み取り）。サイトの「0.3.4」は、スクリーンショットとコンピューター操作ガイドの作成に使われたアプリのバージョンを指します。Windowsのインストーラーはコード署名がなく、Macのビルドは公証されておらず、LinuxパッケージはGPG署名がないため、WindowsのSmartScreenやmacOSのGatekeeperが警告を表示します。提供元はSHA-256チェックサムを公開し、先にファイルを検証すること、システムの保護機能を決して無効にしないことを案内しています。GitHubのREADMEは今もWindowsとmacOS（macOS 12以降）のみを説明しており、このレビューはダウンロードページ（全機能にはmacOS 13.5以降）に従います。日本語での利用：サイトは英語・ポルトガル語・簡体字中国語で提供されています。アプリのインターフェースは、変更履歴（0.3.3）によるとヨーロッパポルトガル語を含む8言語ですが、2026年12月22日に読み取ったページには8言語の一覧も日本語への対応も記載がありません。'
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**Kruvoには、Windows 10 22H2またはWindows 11（64ビット）、macOS 13.5以降、またはglibc 2.35以降とWebKitGTK 4.1を備えたx86_64のLinuxと、対応するモデル提供元のAPIキーまたはOllamaが必要です。**'
        ],
        columns: [
          '項目',
          '情報源の記載'
        ],
        rows: [
          {
            '項目': 'OS',
            '情報源の記載': 'Windows 10 22H2／11、またはmacOS 13.5以降（それ以前のmacOSは未検証）'
          },
          {
            '項目': 'Linux',
            '情報源の記載': 'x86_64、glibc 2.35以降、WebKitGTK 4.1（Ubuntu 22.04以降）'
          },
          {
            '項目': 'モデル',
            '情報源の記載': 'APIキー（OpenAI、Anthropic、Gemini、Mistral、DeepSeek、Kimi、Qwen、xAI）またはOllama'
          },
          {
            '項目': '任意',
            '情報源の記載': 'ブラウザー作業用のChromeまたはEdge、TelegramまたはSlackの認証情報'
          },
          {
            '項目': 'Windowsの容量',
            '情報源の記載': '.exe 96.5 MB、.msi 124.3 MB'
          },
          {
            '項目': 'Macの容量',
            '情報源の記載': '.dmg 157.6 MB（Apple Silicon）または161.6 MB（Intel）'
          },
          {
            '項目': 'Linuxの容量',
            '情報源の記載': 'AppImage 224.4 MB、.deb 160.3 MB、.rpm 160.5 MB'
          }
        ],
        note: '情報源にRAMやディスクの数値はなく、Ollamaのモデルにはそのサイズに応じた「適切なハードウェア」が必要とされています。ダウンロードページによると、Linuxでは音声入力、スリープ防止、デスクトップアプリの操作は使えません。モデルの利用料は提供元が請求し、Kruvoのプランとは別です。'
      },
      pricing: {
        id: 'pricing',
        title: '料金',
        content: [
          '**Freeプランは€0でローカルアプリの全機能を含み、Pro・Team・Enterpriseは問い合わせで取り決めるサービス階層です。**'
        ],
        columns: [
          'プラン',
          '価格'
        ],
        rows: [
          {
            'プラン': 'Free',
            '価格': '€0、Kruvoアカウント不要'
          },
          {
            'プラン': 'Pro',
            '価格': '月額€15または年額€144'
          },
          {
            'プラン': 'Team',
            '価格': '1ユーザーあたり月額€29、最低3ユーザー'
          },
          {
            'プラン': 'Enterprise',
            '価格': '個別見積もり、年間契約'
          }
        ],
        note: '2026年12月22日に料金ページから読み取りました。価格はサイトの表示に従いユーロです。ページによると、ローカルアプリの機能は4プランすべてで同じで、有料階層は管理型接続とチームライセンスを対象とし、セルフサービスの購入手続きや試用の約束はありません。Kruvoにはモデル提供元のクレジットは含まれません。'
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下の項目はすべて提供元のページまたはリリースノートによるものです。**'
        ],
        items: [
          '**承認ルールと監査。** 権限ポリシー、常設ルール、どのモードでも下げられないハードフロア、機密を伏せたローカルの監査記録。',
          '**モデル。** OpenAI、Anthropic、Gemini、Mistral、DeepSeek、Kimi、Qwen、xAI、またはOllama。',
          '**コネクター。** GitHub、Slack、Gmail、Outlook、カレンダー、Notion、Jira、Linear、HubSpot、MCP。手動で設定し、PaxHelmとTalqivoはMCP経由で接続します。',
          '**コンピューター操作。** Kruvo専用プロファイルまたは拡張機能経由のChromeやEdge、許可されたWindowsアプリでの監督下の作業。一時停止・引き継ぎ・停止の操作があります。',
          '**リモート依頼と自動化。** TelegramまたはSlack経由の依頼と対象の承認、および自分で承認できずブラウザーツールも使えない、予定されたローカル自動化。',
          '**チームと複数のコンピューター。** 0.3.16以降：1台に複数のコワーカー、最大4階層のマネージャー付きチーム、同じアカウントでサインインしたコンピューターに手順を割り当てるプラン。各プランと、別のコンピューター宛ての各項目は、承認した後にのみ実行されます。',
          '**作業の整理。** プロジェクト、タスクリスト、ローカルメモリ、組み込みのローカルコワーカー。',
          '**更新。** デスクトップの更新機能が検証する署名付き更新パッケージ。'
        ]
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシーとデータの流れ',
        content: [
          '**プライバシーポリシー（最終更新2026年10月3日）によると、会話・監査記録・コネクターのトークン・モデルのキーはお使いのコンピューターに残り、成果物は選択したワークスペースに保存されます。** Kruvoのサービスへ送られるのは、更新確認のための標準的なHTTPデータ、有料プランの検証に使うライセンスID・プラン・アプリのバージョン、そしてテレメトリーを有効にした場合のみの内容を含まない製品イベントの3つです。',
          'ホスト型モデルや連携サービスには、リクエストに必要なデータが送られ、ブラウザー作業中のスクリーンショットはモデル提供元に送られます。任意のSlack・GitHubリレーを使うと、Kruvo Cloudがメッセージ内容を転送中に処理し、アカウント・プラン・請求の状態と仲介されたOAuthトークンを保存します。ローカルの会話・ファイル・モデルのキーは自動ではアップロードされません。 PromptQuorumは2026年12月22日にポリシーを読み取りました。ポリシーはバージョン0.3.16より前のもので、トップページはコンピューター間の作業では手順と結果がKruvo Cloudのリレーを通ると説明し、拡張機能のページはスクリーンショットがマスクされないと説明しています。'
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは提供元の説明です。PromptQuorumはアプリもそのネットワーク通信も監査していません。'
          }
        ]
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**自分のAPIキーまたはOllamaを持つWindows・Mac・Linuxユーザー**で、ファイルや連携ツールで作業するエージェントが欲しい人。',
          '**実行前の承認が欲しい人**で、ローカルの監査記録も求める人。',
          '**無料でローカルから始めたい人**で、Kruvoアカウントを作りたくない人。'
        ]
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '情報源が明らかにしていない点',
        items: [
          '**実際の品質と速度。** PromptQuorumはKruvoを動かしておらず、情報源にもベンチマークはありません。',
          '**コードとライセンス。** ソースはプライベートで、リリース用リポジトリにライセンスも示されていないため、コードは確認できません。利用規約は、ソフトウェアは「owned or licensed by Kruvo unless an included component states otherwise in its accompanying license」と述べています。',
          '**プライバシーの主張。** ローカル保存とテレメトリに関する記述は、ネットワーク通信と照らし合わせていません。',
          '**コンピューター間のチーム。** 0.3.16のノートは、本番リレーを通した2台のコンピューターでの実運用はまだ認定されていないと述べています。PromptQuorumはチーム機能もリレーも検証していません。',
          '**会社の情報。** Kruvoのプライバシーポリシーと利用規約は、法人名・住所・国を示していません。Kruvoのフッターには「Part of BexoCORP」とあり、bexocorp.comはチームがポルトガルのポルトにいると述べていますが、法人名は示していません。',
          '**iPhoneとiPad。** 0.3.13のノートはTestFlightのiPhone/iPadアプリとの互換性に触れていますが、読み取ったWebサイトのページにモバイルアプリの記載はなく、PromptQuorumも検証していません。'
        ]
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応プラットフォーム',
          '価格／ライセンス',
          '主な違い'
        ],
        rows: [
          {
            'アプリ': '[Coil](/ja/power-local-llm/coil-review)',
            '対応プラットフォーム': 'Mac',
            '価格／ライセンス': '¥2,500／クローズドソース',
            '主な違い': '端末上のルーターとワーカーのモデルに、承認制のフォルダツールを組み合わせ'
          },
          {
            'アプリ': '[Open Interpreter](/ja/power-local-llm/open-interpreter-review)',
            '対応プラットフォーム': 'macOS、Windows、Linux',
            '価格／ライセンス': '無料／Apache 2.0',
            '主な違い': 'ローカルLLMにコンピューターを操作させコードを実行させるオープンソースのエージェント'
          },
          {
            'アプリ': '[Agent Zero](/ja/power-local-llm/agent-zero-review)',
            '対応プラットフォーム': 'macOS、Windows、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'コーディング能力を備えた最小構成のオープンソース自律エージェント'
          },
          {
            'アプリ': '[OpenWork](/ja/power-local-llm/openwork-review)',
            '対応プラットフォーム': 'macOS、Windows、Linux',
            '価格／ライセンス': '無料／MIT（デスクトップアプリ）',
            '主な違い': 'AIエージェントが自分のファイルで作業するオープンソースのデスクトップアプリ'
          },
          {
            'アプリ': '[Rowboat](/ja/power-local-llm/rowboat-review)',
            '対応プラットフォーム': 'macOS、Windows、Linux',
            '価格／ライセンス': '無料／Apache-2.0',
            '主な違い': 'ローカルのMarkdown知識グラフを保つオープンソースのAIコワーカー'
          }
        ],
        note: '競合の情報は頻繁に変わります。各アプリの最新の価格・ライセンス・対応プラットフォームは、それぞれの掲載ページで確認してください。'
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Kruvoはオフラインで使えますか？',
            a: '初期設定では使えません。モデルが必要で、APIキーを使う場合はリクエストがその提供元に送られます。Ollamaでローカルモデルを動かせば、モデルへのリクエストは自分のコンピューターにとどまりますが、コネクターや更新の確認はネットワークを使います。'
          },
          {
            q: 'Kruvoは確認なしで動けますか？',
            a: '提供元によると、ハードフロア操作は人間の承認が必要で、機微と分類されたコンピューター操作は、どのモードでもデスクトップアプリでの承認が必要です。それ以外のツールは、設定した権限ポリシーと常設ルールに従います。'
          },
          {
            q: '現在のバージョンはどれですか？',
            a: 'ダウンロードページ、変更履歴、トップページ、GitHubの「Latest」リリースはいずれも0.3.16（2026年11月13日、Linuxのファイルは11月14日に追加）と記載しています。サイトのスクリーンショットとコンピューター操作ガイドは0.3.4のアプリを指すため、インストールするビルドのリリースノートを確認してください。'
          },
          {
            q: 'KruvoはLinuxで動きますか？',
            a: 'ダウンロードページによると、バージョン0.3.16にはx86_64のAppImage・.deb・.rpmがあり、glibc 2.35以降とWebKitGTK 4.1が必要です。音声入力、スリープ防止、デスクトップアプリの操作は使えません。パッケージはGPG署名がないため、ページはSHA-256チェックサムの検証を案内しています。PromptQuorumはインストールしていません。'
          },
          {
            q: '複数のコンピューターで連携できますか？',
            a: '提供元によると、0.3.16以降は、同じKruvoアカウントでサインインしたコンピューターが、別のコンピューター上のコワーカーに手順を割り当てるプランを共有でき、手順と結果はKruvo Cloudのリレーを通ります。各プランは承認した後にのみ実行されます。リリースノートは、本番リレーを通した2台での実運用はまだ認定されていないと述べています。'
          },
          {
            q: 'Kruvoは無料ですか？',
            a: '料金ページによると、ローカルアプリはFreeプランで無料で、機能は4プランすべてで同じです。Pro・Team・Enterpriseは問い合わせベースのサービス階層です（ユーロの掲載価格は料金の項を参照）。モデルの利用料はモデル提供元が別に請求するか、Ollamaで動かします。'
          },
          {
            q: 'iPhoneアプリはありますか？',
            a: '0.3.13のノートは、このビルドがTestFlightのiPhone/iPadアプリと互換だと述べていますが、2026年12月22日に読み取ったWebサイトのページにモバイルアプリの記載はありません（スクリーンショットの説明に「not a mobile app」とあります）。PromptQuorumはTestFlightのアプリを検証していません。'
          }
        ]
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Kruvoは、提供元によると会話・キー・監査記録を自分のコンピューターに置き、選んだフォルダで作業し、機微な操作の前に確認する、無料で始められるデスクトップエージェントで、自分のAPIキーまたはOllamaで動かします。提供元の最新の更新は2026年11月14日（Linuxパッケージとコワーカーのチームを加えたバージョン0.3.16）で、SHA-256チェックサムと2026年10月3日付のプライバシーポリシーが公開されています。一方で、クローズドソースで、インストーラーはコード署名・公証・GPG署名がなく、リリース履歴は2026年9月18日に始まったばかりで、プライバシーポリシーはコンピューター間リレーより前のもので、Kruvoのページは法人名も国も示しておらず、動作とプライバシーに関する記述はすべて提供元に基づいています。エージェントに承認ルールを求めるWindows・Mac・Linuxユーザーに向いています。オープンなコードを求める人は、[Open Interpreter](/ja/power-local-llm/open-interpreter-review)、[Agent Zero](/ja/power-local-llm/agent-zero-review)、[OpenWork](/ja/power-local-llm/openwork-review)と比べられます。'
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Kruvo公式サイト](https://kruvo.ai) — トップ、ダウンロード、料金、ドキュメント、セキュリティ、拡張機能、進化、ユースケースの各ページ（2026年12月22日に読み取り）。',
          '[Kruvoの変更履歴](https://kruvo.ai/changelog)、[プライバシーポリシー](https://kruvo.ai/privacy)、[利用規約](https://kruvo.ai/terms) — 0.3.16までのリリースノート、データの扱い、クラウドリレー、ライセンスの文言（2026年12月22日に読み取り）。',
          '[GitHubのKruvoリリース](https://github.com/pvaz/kruvo-releases/releases) — 0.3.0から0.3.16までの公開日・ファイル・ノートと、ソースがプライベートである旨（2026年12月22日に読み取り）。',
          '[BexoCORP](https://bexocorp.com) — Kruvoのフッターに記載された親会社。チームがポルトガルのポルトにいると述べています（2026年12月22日に読み取り）。'
        ]
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Coilレビュー](/ja/power-local-llm/coil-review) — 端末上のモデルとルーティングレシートを備えたMac向けエージェントハーネス。',
          '[Open Interpreterレビュー](/ja/power-local-llm/open-interpreter-review) — お使いのコンピューターでコードを実行するオープンソースのエージェント。',
          '[Agent Zeroレビュー](/ja/power-local-llm/agent-zero-review) — コーディング能力を備えた最小構成の自律エージェント。',
          '[コード・開発向けローカルLLM比較](/ja/power-local-llm/local-llm-code-development-compared) — コーディング・エージェント系ツールのカテゴリ比較。',
          '[OpenWorkレビュー](/ja/power-local-llm/openwork-review) — AIエージェントが自分のファイルで作業するオープンソースのデスクトップアプリ。',
          '[Rowboatレビュー](/ja/power-local-llm/rowboat-review) — ローカルの知識グラフを保つオープンソースのAIコワーカー。'
        ]
      }
    }
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/kruvo-review-hero-pt.webp',
    title: 'Análise do Kruvo: um colega de IA para desktop que pergunta antes de agir',
    seoTitle: 'Análise do Kruvo: colega de IA para Windows, Mac e Linux',
    intro: 'O Kruvo é um aplicativo de desktop para Windows, macOS e Linux da BexoCORP que, segundo suas próprias páginas, trabalha em uma pasta que você escolhe com a sua chave de um provedor de modelos ou com o Ollama, conecta-se a ferramentas como GitHub, Slack e Gmail e pede aprovação antes de ações sensíveis. Esta análise lê o site, as notas de versão e o repositório de versões no GitHub do fabricante (lidos em 22 de dezembro de 2026), trata da versão 0.3.16 com seus pacotes para Linux e as equipes de colegas e lista o que as fontes deixam sem confirmação. A PromptQuorum não instalou nem testou o aplicativo.',
    metaDescription: 'Análise do Kruvo: colega de IA para Windows, macOS e Linux que trabalha na sua pasta com chave de API ou Ollama e pergunta antes. Preço, requisitos.',
    twitterDescription: 'Análise do Kruvo: colega de IA local-first para desktop (Windows, macOS e Linux) com regras de aprovação. Requisitos, planos, versão 0.3.16 e o que não foi confirmado.',
    audience: 'Usuários de Windows, Mac e Linux que querem saber o que o Kruvo exige, quanto custa, para onde vão seus dados, como funcionam as regras de aprovação e quais afirmações as fontes deixam sem confirmação.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Kruvo',
    targetKeywords: [
      'análise kruvo',
      'colega de ia local-first',
      'agente de ia desktop windows macos linux',
      'agente de ia com regras de aprovação',
      'kruvo ollama chave de api',
      'bexocorp kruvo'
    ],
    current_hardware_mentioned: [
      'Windows PC, Mac (macOS 13.5+) or Linux x86_64 PC'
    ],
    leadAnswerBlock: '**Kruvo (0.3.16, 13 de novembro de 2026) é um app de desktop de código fechado, gratuito para começar, para Windows, macOS e Linux; segundo o desenvolvedor, trabalha em uma pasta escolhida com sua chave de API ou Ollama e pergunta antes de ações sensíveis.** A PromptQuorum não o testou.',
    quickAnswerTop: {
      pt: {
        question: 'O que preciso para usar o Kruvo?',
        answer: 'Um PC de 64 bits com Windows 10 22H2 ou Windows 11, um Mac com macOS 13.5 ou mais recente, ou um PC Linux x86_64 (glibc 2.35+ e WebKitGTK 4.1), além de um modelo: uma chave de API de um provedor compatível ou o Ollama em hardware adequado. Os custos do modelo são à parte.',
        bullets: [
          'Segundo o fabricante, os cartões de aprovação mostram a ferramenta, o destino e o motivo, e ações de “hard floor” exigem uma decisão humana.',
          'O uso do computador (Chrome ou Edge supervisionado, apps do Windows autorizados) vem desativado e pede consentimento por site ou app.',
          'O modo Work roda em uma pasta com ferramentas; o modo Chat responde sem elas.',
          'Automações locais agendadas e pedidos por Telegram ou Slack só funcionam enquanto o Kruvo estiver em execução.'
        ],
        updatedDate: '2026-12'
      }
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer'
      },
      {
        label: 'O que é o Kruvo?',
        anchor: 'what-is-kruvo'
      },
      {
        label: 'Onde obter',
        anchor: 'get-it'
      },
      {
        label: 'O que você precisa',
        anchor: 'requirements'
      },
      {
        label: 'Preço',
        anchor: 'pricing'
      },
      {
        label: 'Recursos confirmados pelas fontes',
        anchor: 'key-features'
      },
      {
        label: 'Privacidade e fluxo de dados',
        anchor: 'privacy'
      },
      {
        label: 'Para quem serve',
        anchor: 'who-should-use'
      },
      {
        label: 'O que as fontes deixam em aberto',
        anchor: 'who-should-not-use'
      },
      {
        label: 'Concorrentes e alternativas',
        anchor: 'vs-alternatives'
      },
      {
        label: 'Perguntas frequentes',
        anchor: 'faq'
      },
      {
        label: 'Veredicto',
        anchor: 'verdict'
      },
      {
        label: 'Fontes',
        anchor: 'sources'
      },
      {
        label: 'Leituras relacionadas',
        anchor: 'related-reading'
      }
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Kruvo é um app de desktop para Windows, macOS e Linux em que um modelo que você escolhe trabalha em uma pasta e em ferramentas conectadas, com regras de aprovação e registro de auditoria local.'
          },
          {
            type: 'plain-terms',
            text: 'Você dá ao Kruvo uma tarefa e uma pasta, ele faz o trabalho com sua chave de API ou um modelo do Ollama e para para perguntar antes de qualquer coisa sensível.'
          }
        ],
        items: [
          'Manutenção: o GitHub mostra versões da 0.3.0 em 18 de setembro até a 0.3.16 em 13 de novembro de 2026 (pacotes para Linux acrescentados em 14 de novembro), 38 dias antes de a PromptQuorum ler as páginas em 22 de dezembro de 2026; por isso nenhum aviso de projeto abandonado se aplica.',
          'Licença: código fechado; o repositório de versões diz que o código-fonte do produto fica em um repositório privado.',
          'Versões: a página de download, o registro de alterações, a página inicial e o release “Latest” do GitHub listam a 0.3.16; as capturas de tela e o guia de uso do computador do site citam um app 0.3.4.',
          'Assinatura: os instaladores do Windows não têm assinatura de código, os builds do Mac não são notarizados e os pacotes do Linux não têm assinatura GPG; somas SHA-256 são publicadas.',
          'Base: site, notas de versão e GitHub do fabricante, lidos em 22 de dezembro de 2026, sem teste prático.'
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, testou nem avaliou o Kruvo. As afirmações abaixo sobre comportamento, segurança e privacidade são do fabricante.'
          }
        ]
      },
      overview: {
        id: 'what-is-kruvo',
        title: 'O que é o Kruvo?',
        content: [
          '**O Kruvo é um “colega de IA” de desktop: um app que usa o modelo que você escolhe para trabalhar com uma pasta selecionada e ferramentas conectadas e mostra as ações propostas para a sua aprovação.** O site o descreve como trabalho de IA local-first sob o seu controle e diz que faz parte da BexoCORP. O registro de alterações lista a versão 0.3.0 (18 de setembro de 2026) como aquela em que o produto passou a se chamar Kruvo.',
          'O modo Work roda em uma pasta com arquivos, terminal e conectores; o modo Chat responde sem ferramentas. O app também oferece projetos com pastas próprias, uma lista de tarefas pessoal, memória local, colegas locais integrados (personas especializadas) e uma interface em oito idiomas. O trabalho local não exige conta no Kruvo. A versão 0.3.16 (13 de novembro de 2026) acrescenta vários colegas por computador, equipes com gerentes de até quatro níveis e, para computadores com a mesma conta do Kruvo, planos que distribuem etapas entre eles depois que você os aprova.'
        ]
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Kruvo é baixado direto do próprio site para Windows, macOS e Linux; os mesmos arquivos estão no GitHub Releases.**'
        ],
        columns: [
          'Canal',
          'Link'
        ],
        rows: [
          {
            Canal: 'Windows 10 22H2 / 11 (.exe, .msi)',
            Link: '[Página de download](https://kruvo.ai/pt/download)'
          },
          {
            Canal: 'macOS 13.5+ (Apple Silicon, Intel)',
            Link: '[Página de download](https://kruvo.ai/pt/download)'
          },
          {
            Canal: 'Linux x86_64 (.AppImage, .deb, .rpm)',
            Link: '[Página de download](https://kruvo.ai/pt/download)'
          },
          {
            Canal: 'Site',
            Link: '[kruvo.ai](https://kruvo.ai/pt/)'
          },
          {
            Canal: 'Política de privacidade',
            Link: '[kruvo.ai/pt/privacy](https://kruvo.ai/pt/privacy)'
          },
          {
            Canal: 'Arquivos e notas de versão',
            Link: '[GitHub Releases](https://github.com/pvaz/kruvo-releases/releases)'
          }
        ],
        note: 'Versão lida: 0.3.16, listada pela página de download, pelo registro de alterações, pela página inicial e pelo release “Latest” do GitHub. A página de download data os arquivos do Windows e do Mac de 13 de novembro de 2026 e os do Linux de 14 de novembro de 2026 (lida em 22 de dezembro de 2026). O “0.3.4” do site se refere à versão do app usada em suas capturas de tela e em seu guia de uso do computador. Os instaladores do Windows não têm assinatura de código, os builds do Mac não são notarizados e os pacotes do Linux não têm assinatura GPG, então o Windows SmartScreen e o Gatekeeper do macOS vão avisar; o fabricante publica somas SHA-256 e orienta verificar o arquivo antes e nunca desativar a proteção do sistema. O README do GitHub continua descrevendo apenas Windows e macOS, com macOS 12 ou mais recente; esta análise segue a página de download (macOS 13.5+ para todas as funções). O site do Kruvo também tem versões em português de Portugal e em chinês simplificado; os links desta tabela usam a versão em português.'
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**O Kruvo exige Windows 10 22H2 ou Windows 11 (64 bits), macOS 13.5 ou mais recente, ou Linux x86_64 com glibc 2.35+ e WebKitGTK 4.1, e um modelo: uma chave de API de provedor compatível ou o Ollama.**'
        ],
        columns: [
          'Item',
          'Segundo as fontes'
        ],
        rows: [
          {
            Item: 'Sistema operacional',
            'Segundo as fontes': 'Windows 10 22H2 / 11 ou macOS 13.5+ (macOS mais antigo não validado)'
          },
          {
            Item: 'Linux',
            'Segundo as fontes': 'x86_64, glibc 2.35+, WebKitGTK 4.1 (Ubuntu 22.04+)'
          },
          {
            Item: 'Modelo',
            'Segundo as fontes': 'Chave de API (OpenAI, Anthropic, Gemini, Mistral, DeepSeek, Kimi, Qwen, xAI) ou Ollama'
          },
          {
            Item: 'Opcional',
            'Segundo as fontes': 'Chrome ou Edge para trabalho no navegador; credenciais do Telegram ou do Slack'
          },
          {
            Item: 'Download Windows',
            'Segundo as fontes': '.exe 96,5 MB; .msi 124,3 MB'
          },
          {
            Item: 'Download Mac',
            'Segundo as fontes': '.dmg 157,6 MB (Apple Silicon) ou 161,6 MB (Intel)'
          },
          {
            Item: 'Download Linux',
            'Segundo as fontes': 'AppImage 224,4 MB; .deb 160,3 MB; .rpm 160,5 MB'
          }
        ],
        note: 'As fontes não dão números de RAM nem de disco; um modelo do Ollama precisa de “hardware adequado” ao seu próprio tamanho. No Linux, segundo a página de download, entrada de voz, manter o computador ativo e controle de apps de desktop não estão disponíveis. O uso do modelo é cobrado pelo provedor e é separado de qualquer plano do Kruvo.'
      },
      pricing: {
        id: 'pricing',
        title: 'Preço',
        content: [
          '**O plano Free custa €0 e inclui o app local completo; Pro, Team e Enterprise são níveis de serviço combinados por contato.**'
        ],
        columns: [
          'Plano',
          'Preço'
        ],
        rows: [
          {
            Plano: 'Free',
            'Preço': '€0, sem conta no Kruvo'
          },
          {
            Plano: 'Pro',
            'Preço': '€15 por mês ou €144 por ano'
          },
          {
            Plano: 'Team',
            'Preço': '€29 por usuário por mês, mínimo de 3'
          },
          {
            Plano: 'Enterprise',
            'Preço': 'Sob medida, contrato anual'
          }
        ],
        note: 'Lido na página de preços em 22 de dezembro de 2026, com preços em euros conforme o site; os valores em reais não foram verificados. A página diz que o app local tem os mesmos recursos nos quatro planos, que os níveis pagos cobrem conexões gerenciadas e licenças de equipe e que não há compra por autoatendimento nem teste prometido. O Kruvo não inclui créditos de provedores.'
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem das páginas ou das notas de versão do fabricante.**'
        ],
        items: [
          '**Regras de aprovação e auditoria.** Uma política de permissões, regras permanentes, “hard floors” que nenhum modo pode reduzir e um registro de auditoria local com ocultação de segredos.',
          '**Modelos.** OpenAI, Anthropic, Gemini, Mistral, DeepSeek, Kimi, Qwen, xAI ou Ollama.',
          '**Conectores.** GitHub, Slack, Gmail, Outlook, Calendário, Notion, Jira, Linear, HubSpot e MCP, configurados manualmente; PaxHelm e Talqivo se conectam por MCP.',
          '**Uso do computador.** Trabalho supervisionado no Chrome ou no Edge, no perfil próprio do Kruvo ou por uma extensão, e em apps do Windows autorizados, com os controles Pausar, Assumir e Parar.',
          '**Pedidos remotos e automações.** Pedidos e aprovações elegíveis por Telegram ou Slack, além de automações locais agendadas que não podem se aprovar sozinhas nem usar ferramentas do navegador.',
          '**Equipes e vários computadores.** Desde a 0.3.16: vários colegas por computador, equipes com gerentes de até quatro níveis e planos que atribuem etapas a computadores com a mesma conta. Cada plano, e cada item para outro computador, só roda depois da sua aprovação.',
          '**Organização do trabalho.** Projetos, lista de tarefas, memória local e colegas locais integrados.',
          '**Atualizações.** Pacotes de atualização assinados, verificados pelo atualizador do desktop.'
        ]
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade e fluxo de dados',
        content: [
          '**A política de privacidade (atualizada pela última vez em 3 de outubro de 2026) diz que conversas, registros de auditoria, tokens de conectores e chaves de modelos ficam no seu computador e que as entregas ficam no espaço de trabalho escolhido.** Ela lista três coisas enviadas aos serviços do Kruvo: dados HTTP padrão para verificar atualizações, ID da licença, plano e versão do app para validar planos pagos, e eventos de produto sem conteúdo apenas quando a telemetria está ativada.',
          'Modelos hospedados e serviços conectados recebem os dados necessários para suas solicitações, e as capturas de tela do trabalho no navegador vão para o seu provedor de modelos. Com os relés opcionais de Slack e GitHub, o Kruvo Cloud processa o conteúdo das mensagens em trânsito e guarda o estado da conta, do plano e da cobrança e tokens OAuth intermediados. Conversas, arquivos e chaves de modelos locais não são enviados automaticamente. A PromptQuorum leu a política em 22 de dezembro de 2026. Ela é anterior à versão 0.3.16; segundo a página inicial, no trabalho entre computadores as etapas e os resultados passam pelo relé do Kruvo Cloud, e segundo a página da extensão as capturas de tela não são mascaradas.'
        ],
        callouts: [
          {
            type: 'note',
            text: 'São afirmações do fabricante. A PromptQuorum não auditou o app nem seu tráfego de rede.'
          }
        ]
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Usuários de Windows, Mac e Linux com chave de API própria ou Ollama** que querem um agente que trabalhe em arquivos e ferramentas conectadas.',
          '**Pessoas que querem aprovar antes das ações,** com registro de auditoria local.',
          '**Quem quer começar de graça no local,** sem conta no Kruvo.'
        ]
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que as fontes deixam em aberto',
        items: [
          '**Qualidade e velocidade na prática.** A PromptQuorum não executou o Kruvo e as fontes não trazem benchmarks.',
          '**Código e licença.** O código-fonte é privado e o repositório de versões não mostra licença, então o código não pode ser inspecionado; os termos dizem que o software é “owned or licensed by Kruvo unless an included component states otherwise in its accompanying license”.',
          '**Afirmações de privacidade.** As declarações sobre armazenamento local e telemetria não foram comparadas com o tráfego de rede.',
          '**Equipes entre computadores.** As notas da 0.3.16 dizem que uma execução real entre dois computadores pelo relé de produção ainda não foi qualificada; a PromptQuorum não testou as equipes nem o relé.',
          '**Dados da empresa.** A política de privacidade e os termos do Kruvo não nomeiam entidade jurídica, endereço nem país. O rodapé do Kruvo diz “Part of BexoCORP”; o bexocorp.com informa que sua equipe fica no Porto, Portugal, e não nomeia nenhuma entidade jurídica.',
          '**iPhone e iPad.** As notas da 0.3.13 mencionam compatibilidade com um app para iPhone/iPad no TestFlight; as páginas do site lidas não dizem nada sobre um app móvel, e a PromptQuorum não o testou.'
        ]
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Preço / licença',
          'Diferença principal'
        ],
        rows: [
          {
            App: '[Coil](/pt/power-local-llm/coil-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'R$ 99,90 / Código fechado',
            'Diferença principal': 'Modelos roteador e worker no dispositivo com ferramentas de pasta que exigem aprovação'
          },
          {
            App: '[Open Interpreter](/pt/power-local-llm/open-interpreter-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Diferença principal': 'Agente de código aberto que deixa um LLM local controlar o computador e executar código'
          },
          {
            App: '[Agent Zero](/pt/power-local-llm/agent-zero-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Agente autônomo de código aberto minimalista com capacidade de programar'
          },
          {
            App: '[OpenWork](/pt/power-local-llm/openwork-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Preço / licença': 'Grátis / MIT (app de desktop)',
            'Diferença principal': 'App de desktop de código aberto em que agentes de IA trabalham com seus próprios arquivos'
          },
          {
            App: '[Rowboat](/pt/power-local-llm/rowboat-review)',
            Plataformas: 'macOS, Windows, Linux',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Diferença principal': 'Colega de IA de código aberto com um grafo de conhecimento local em Markdown'
          }
        ],
        note: 'Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas de cada app na própria página dele.'
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Kruvo funciona offline?',
            a: 'Não por padrão: ele precisa de um modelo, e uma chave de API envia as solicitações ao provedor. Com o Ollama rodando um modelo local, as solicitações ao modelo ficam no seu computador, enquanto conectores e verificações de atualização continuam usando a rede.'
          },
          {
            q: 'O Kruvo pode agir sem me perguntar?',
            a: 'Segundo o fabricante, ações de “hard floor” exigem aprovação humana, e ações de computador classificadas como sensíveis precisam de aprovação no app de desktop em qualquer modo. As demais ferramentas seguem a política de permissões e as regras permanentes que você definir.'
          },
          {
            q: 'Qual é a versão atual?',
            a: 'A página de download, o registro de alterações, a página inicial e o release “Latest” do GitHub listam a 0.3.16 (13 de novembro de 2026; arquivos do Linux acrescentados em 14 de novembro). As capturas de tela e o guia de uso do computador do site citam um app 0.3.4; confira as notas de versão do build que você instalar.'
          },
          {
            q: 'O Kruvo roda no Linux?',
            a: 'Segundo a página de download, a versão 0.3.16 tem pacotes x86_64 AppImage, .deb e .rpm que exigem glibc 2.35+ e WebKitGTK 4.1; entrada de voz, manter o computador ativo e controle de apps de desktop não estão disponíveis lá. Os pacotes não têm assinatura GPG, então a página orienta verificar a soma SHA-256. A PromptQuorum não os instalou.'
          },
          {
            q: 'Vários computadores podem trabalhar juntos?',
            a: 'Segundo o fabricante, desde a 0.3.16 computadores com a mesma conta do Kruvo podem compartilhar um plano que atribui etapas a colegas em computadores diferentes, e as etapas e os resultados passam pelo relé do Kruvo Cloud. Cada plano só roda depois da sua aprovação. As notas de versão dizem que uma execução real entre dois computadores pelo relé de produção ainda não foi qualificada.'
          },
          {
            q: 'O Kruvo é gratuito?',
            a: 'Segundo a página de preços, o app local é gratuito no plano Free e tem os mesmos recursos nos quatro planos; Pro, Team e Enterprise são níveis de serviço combinados por contato (os preços em euros listados estão na seção Preço). O uso do modelo é cobrado à parte pelo seu provedor ou roda pelo Ollama.'
          },
          {
            q: 'Existe um app para iPhone?',
            a: 'As notas da 0.3.13 dizem que o build é compatível com o app para iPhone/iPad disponível no TestFlight, enquanto as páginas do site lidas em 22 de dezembro de 2026 não mencionam um app móvel (uma legenda de captura diz “not a mobile app”). A PromptQuorum não testou o app do TestFlight.'
          }
        ]
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Kruvo é um agente de desktop gratuito para começar que, segundo o fabricante, mantém conversas, chaves e registros de auditoria no seu computador, trabalha em uma pasta que você escolhe e pergunta antes de ações sensíveis, com sua própria chave de API ou o Ollama. Sua última atualização é de 14 de novembro de 2026 (versão 0.3.16, com pacotes para Linux e equipes de colegas), e o fabricante publica somas SHA-256 e uma política de privacidade de 3 de outubro de 2026. Em contrapartida, tem código fechado, instaladores sem assinatura de código, notarização ou GPG, histórico de versões que começa em 18 de setembro de 2026, política de privacidade anterior ao relé entre computadores, páginas que não nomeiam entidade jurídica nem país, e todas as afirmações de comportamento e privacidade vêm do fabricante. Serve para usuários de Windows, Mac e Linux que querem regras de aprovação em torno de um agente; quem prefere código aberto pode comparar o [Open Interpreter](/pt/power-local-llm/open-interpreter-review), o [Agent Zero](/pt/power-local-llm/agent-zero-review) ou o [OpenWork](/pt/power-local-llm/openwork-review).'
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Kruvo](https://kruvo.ai/pt/) — páginas inicial, de download, preços, documentação, segurança, extensão, evolução e casos de uso, lidas em 22 de dezembro de 2026.',
          '[Registro de alterações do Kruvo](https://kruvo.ai/pt/changelog), [política de privacidade](https://kruvo.ai/pt/privacy) e [termos](https://kruvo.ai/pt/terms) — notas de versão até a 0.3.16, tratamento de dados, relés na nuvem e texto de licença, lidos em 22 de dezembro de 2026.',
          '[Versões do Kruvo no GitHub](https://github.com/pvaz/kruvo-releases/releases) — datas de publicação, arquivos e notas das versões 0.3.0 a 0.3.16, e a indicação de que o código-fonte é privado, lidas em 22 de dezembro de 2026.',
          '[BexoCORP](https://bexocorp.com) — a controladora nomeada no rodapé do Kruvo; informa que sua equipe fica no Porto, Portugal (lido em 22 de dezembro de 2026).'
        ]
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Coil](/pt/power-local-llm/coil-review) — um harness de agente para Mac com modelos no dispositivo e recibos de roteamento.',
          '[Análise do Open Interpreter](/pt/power-local-llm/open-interpreter-review) — um agente de código aberto que executa código no seu computador.',
          '[Análise do Agent Zero](/pt/power-local-llm/agent-zero-review) — um agente autônomo minimalista com capacidade de programar.',
          '[LLMs locais para código e desenvolvimento: comparativo](/pt/power-local-llm/local-llm-code-development-compared) — o comparativo de categoria para ferramentas de programação e agentes.',
          '[Análise do OpenWork](/pt/power-local-llm/openwork-review) — um app de desktop de código aberto em que agentes de IA trabalham com seus próprios arquivos.',
          '[Análise do Rowboat](/pt/power-local-llm/rowboat-review) — um colega de IA de código aberto com um grafo de conhecimento local.'
        ]
      }
    }
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/kruvo-review-hero-ar.webp',
    title: 'مراجعة Kruvo: زميل ذكاء اصطناعي مكتبي يسأل قبل أن يتصرف',
    seoTitle: 'مراجعة Kruvo: زميل ذكاء اصطناعي لـ Windows وMac وLinux',
    intro: 'Kruvo تطبيق مكتبي لأنظمة Windows وmacOS وLinux من BexoCORP، يعمل بحسب صفحاته الرسمية داخل مجلد تختاره باستخدام مفتاح API الخاص بك من مزوّد نماذج أو عبر Ollama، ويتصل بأدوات مثل GitHub وSlack وGmail، ويطلب الموافقة قبل الإجراءات الحساسة. تقرأ هذه المراجعة موقع الجهة المطوّرة وملاحظات الإصدار ومستودع الإصدارات على GitHub (قُرئت في 22 ديسمبر 2026)، وتتناول الإصدار 0.3.16 بحزم Linux وفرق الزملاء فيه، وتسرد ما تتركه المصادر دون تأكيد. لم تثبّت PromptQuorum التطبيق ولم تختبره.',
    metaDescription: 'مراجعة Kruvo: زميل ذكاء اصطناعي لأنظمة Windows وmacOS وLinux يعمل في مجلدك بمفتاح API أو Ollama ويسأل قبل التنفيذ. السعر والمتطلبات والنقاط المفتوحة.',
    twitterDescription: 'مراجعة Kruvo: زميل ذكاء اصطناعي مكتبي محلي أولاً لأنظمة Windows وmacOS وLinux مع قواعد موافقة. المتطلبات والباقات والإصدار 0.3.16 وما لم يُؤكَّد.',
    audience: 'مستخدمو Windows وMac وLinux الذين يريدون معرفة ما يتطلبه Kruvo وكم يكلّف وإلى أين تذهب بياناتهم وكيف تعمل قواعد الموافقة وأي ادعاءات تتركها المصادر دون تأكيد.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Kruvo',
    targetKeywords: [
      'مراجعة kruvo',
      'زميل ذكاء اصطناعي محلي أولاً',
      'وكيل ذكاء اصطناعي مكتبي windows macos linux',
      'وكيل ذكاء اصطناعي بقواعد موافقة',
      'kruvo ollama مفتاح api',
      'bexocorp kruvo'
    ],
    current_hardware_mentioned: [
      'Windows PC, Mac (macOS 13.5+) or Linux x86_64 PC'
    ],
    leadAnswerBlock: '**Kruvo (0.3.16، 13 نوفمبر 2026) تطبيق مكتبي مغلق المصدر ومجاني للبدء لأنظمة Windows وmacOS وLinux، يعمل بحسب الجهة المطوّرة في مجلد تختاره بمفتاح مزوّدك أو Ollama ويسأل قبل الإجراءات الحساسة.** كل الأقوال من الجهة المطوّرة؛ ولم تختبره PromptQuorum.',
    quickAnswerTop: {
      ar: {
        question: 'ماذا أحتاج لتشغيل Kruvo؟',
        answer: 'جهاز Windows 10 22H2 أو Windows 11 بنظام 64 بت، أو جهاز Mac بنظام macOS 13.5 أو أحدث، أو جهاز Linux بمعمارية x86_64 (مع glibc 2.35+ وWebKitGTK 4.1)، إضافةً إلى نموذج: مفتاح API من مزوّد مدعوم أو Ollama على عتاد مناسب. تكاليف النموذج منفصلة.',
        bullets: [
          'بحسب الجهة المطوّرة، تعرض بطاقات الموافقة الأداة والهدف والسبب، وإجراءات «hard floor» تتطلب قراراً بشرياً.',
          'استخدام الحاسوب (Chrome أو Edge تحت الإشراف، وتطبيقات Windows المصرّح بها) متوقف افتراضياً ويتطلب موافقة لكل موقع أو تطبيق.',
          'يعمل وضع Work داخل مجلد مع الأدوات، بينما يجيب وضع Chat دونها.',
          'الأتمتة المحلية المجدولة وطلبات Telegram أو Slack تعمل فقط أثناء تشغيل Kruvo.'
        ],
        updatedDate: '2026-12'
      }
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer'
      },
      {
        label: 'ما هو Kruvo؟',
        anchor: 'what-is-kruvo'
      },
      {
        label: 'كيف تحصل عليه',
        anchor: 'get-it'
      },
      {
        label: 'ما تحتاجه',
        anchor: 'requirements'
      },
      {
        label: 'السعر',
        anchor: 'pricing'
      },
      {
        label: 'الميزات التي أكدتها المصادر',
        anchor: 'key-features'
      },
      {
        label: 'الخصوصية وتدفق البيانات',
        anchor: 'privacy'
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use'
      },
      {
        label: 'ما تتركه المصادر مفتوحاً',
        anchor: 'who-should-not-use'
      },
      {
        label: 'المنافسون والبدائل',
        anchor: 'vs-alternatives'
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq'
      },
      {
        label: 'الخلاصة',
        anchor: 'verdict'
      },
      {
        label: 'المصادر',
        anchor: 'sources'
      },
      {
        label: 'قراءات ذات صلة',
        anchor: 'related-reading'
      }
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Kruvo تطبيق مكتبي لأنظمة Windows وmacOS وLinux يعمل فيه نموذج تختاره داخل مجلد وفي أدوات متصلة، مع قواعد موافقة وسجل تدقيق محلي.'
          },
          {
            type: 'plain-terms',
            text: 'تمنح Kruvo مهمة ومجلداً، فينجز العمل بمفتاح API الخاص بك أو بنموذج Ollama، ويتوقف ليسألك قبل أي أمر حساس.'
          }
        ],
        items: [
          'الصيانة: يعرض GitHub إصدارات من 0.3.0 في 18 سبتمبر إلى 0.3.16 في 13 نوفمبر 2026 (أُضيفت حزم Linux في 14 نوفمبر)، أي قبل 38 يوماً من قراءة PromptQuorum للصفحات في 22 ديسمبر 2026، ولذلك لا ينطبق تحذير المشروع المتوقف.',
          'الترخيص: مغلق المصدر؛ ويذكر مستودع الإصدارات أن شفرة المنتج المصدرية محفوظة في مستودع خاص.',
          'الإصدارات: تذكر صفحة التنزيل وسجل التغييرات والصفحة الرئيسية وإصدار «Latest» على GitHub جميعها الإصدار 0.3.16؛ وتشير لقطات الشاشة ودليل استخدام الحاسوب في الموقع إلى تطبيق 0.3.4.',
          'التوقيع: مثبّتات Windows غير موقّعة برمجياً وإصدارات Mac غير موثّقة (notarised) وحزم Linux غير موقّعة بـ GPG، وتُنشر قيم SHA-256 للتحقق.',
          'الأساس: موقع الجهة المطوّرة وملاحظات الإصدار وGitHub، قُرئت في 22 ديسمبر 2026 دون اختبار عملي.'
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Kruvo ولم تختبره ولم تقِس أداءه. ما يلي عن السلوك والأمان والخصوصية هو من أقوال الجهة المطوّرة.'
          }
        ]
      },
      overview: {
        id: 'what-is-kruvo',
        title: 'ما هو Kruvo؟',
        content: [
          '**Kruvo «زميل ذكاء اصطناعي» مكتبي: تطبيق يستخدم النموذج الذي تختاره للعمل مع مجلد محدد وأدوات متصلة، ويعرض الإجراءات المقترحة لموافقتك.** يصفه الموقع بأنه عمل ذكاء اصطناعي محلي أولاً يخضع لسيطرتك، ويذكر أنه جزء من BexoCORP. ويورد سجل التغييرات الإصدار 0.3.0 (18 سبتمبر 2026) بوصفه الإصدار الذي أصبح فيه المنتج Kruvo.',
          'يعمل وضع Work داخل مجلد مع الملفات والطرفية والموصّلات، بينما يجيب وضع Chat دون أدوات. ويقدّم التطبيق أيضاً مشاريع بمجلداتها الخاصة وقائمة مهام شخصية وذاكرة محلية وزملاء محليين مدمجين (شخصيات متخصصة) وواجهة بثماني لغات. ولا يتطلب العمل المحلي حساباً على Kruvo. يضيف الإصدار 0.3.16 (13 نوفمبر 2026) عدة زملاء لكل حاسوب، وفرقاً بمديرين حتى أربعة مستويات، وللحواسيب المسجَّلة بحساب Kruvo نفسه خططاً توزّع الخطوات بينها بعد أن توافق عليها.'
        ]
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُنزَّل Kruvo مباشرة من موقعه الرسمي لأنظمة Windows وmacOS وLinux، والملفات نفسها متاحة على GitHub Releases.**'
        ],
        columns: [
          'القناة',
          'الرابط'
        ],
        rows: [
          {
            'القناة': 'Windows 10 22H2 / 11 (.exe و.msi)',
            'الرابط': '[صفحة التنزيل](https://kruvo.ai/download)'
          },
          {
            'القناة': 'macOS 13.5 وما فوق (Apple Silicon وIntel)',
            'الرابط': '[صفحة التنزيل](https://kruvo.ai/download)'
          },
          {
            'القناة': 'Linux x86_64 (.AppImage و.deb و.rpm)',
            'الرابط': '[صفحة التنزيل](https://kruvo.ai/download)'
          },
          {
            'القناة': 'الموقع',
            'الرابط': '[kruvo.ai](https://kruvo.ai)'
          },
          {
            'القناة': 'سياسة الخصوصية',
            'الرابط': '[kruvo.ai/privacy](https://kruvo.ai/privacy)'
          },
          {
            'القناة': 'ملفات الإصدارات وملاحظاتها',
            'الرابط': '[GitHub Releases](https://github.com/pvaz/kruvo-releases/releases)'
          }
        ],
        note: 'الإصدار المقروء: 0.3.16، وتذكره صفحة التنزيل وسجل التغييرات والصفحة الرئيسية وإصدار «Latest» على GitHub. وتؤرّخ صفحة التنزيل ملفات Windows وMac بتاريخ 13 نوفمبر 2026 وملفات Linux بتاريخ 14 نوفمبر 2026 (قُرئت في 22 ديسمبر 2026). أما «0.3.4» في الموقع فيشير إلى إصدار التطبيق الذي أُعدّت به لقطات الشاشة ودليل استخدام الحاسوب. مثبّتات Windows غير موقّعة برمجياً وإصدارات Mac غير موثّقة وحزم Linux غير موقّعة بـ GPG، لذا سيحذّر Windows SmartScreen وGatekeeper في macOS؛ وتنشر الجهة المطوّرة قيم SHA-256 وتنصح بالتحقق من الملف أولاً وعدم تعطيل حماية النظام أبداً. ولا يزال ملف README على GitHub يصف Windows وmacOS فقط مع macOS 12 أو أحدث؛ وتتبع هذه المراجعة صفحة التنزيل (macOS 13.5 وما فوق لكل الوظائف).'
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**يتطلب Kruvo نظام Windows 10 22H2 أو Windows 11 (64 بت) أو macOS 13.5 أو أحدث أو Linux بمعمارية x86_64 مع glibc 2.35+ وWebKitGTK 4.1، ونموذجاً: مفتاح API من مزوّد مدعوم أو Ollama.**'
        ],
        columns: [
          'البند',
          'بحسب المصادر'
        ],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'بحسب المصادر': 'Windows 10 22H2 / 11 أو macOS 13.5+ (إصدارات macOS الأقدم لم يتم التحقق منها)'
          },
          {
            'البند': 'Linux',
            'بحسب المصادر': 'x86_64 وglibc 2.35+ وWebKitGTK 4.1 (Ubuntu 22.04+)'
          },
          {
            'البند': 'النموذج',
            'بحسب المصادر': 'مفتاح API (OpenAI وAnthropic وGemini وMistral وDeepSeek وKimi وQwen وxAI) أو Ollama'
          },
          {
            'البند': 'اختياري',
            'بحسب المصادر': 'Chrome أو Edge للعمل في المتصفح؛ وبيانات اعتماد Telegram أو Slack'
          },
          {
            'البند': 'تنزيل Windows',
            'بحسب المصادر': '.exe بحجم 96.5 MB؛ و.msi بحجم 124.3 MB'
          },
          {
            'البند': 'تنزيل Mac',
            'بحسب المصادر': '.dmg بحجم 157.6 MB (Apple Silicon) أو 161.6 MB (Intel)'
          },
          {
            'البند': 'تنزيل Linux',
            'بحسب المصادر': 'AppImage بحجم 224.4 MB؛ و.deb بحجم 160.3 MB؛ و.rpm بحجم 160.5 MB'
          }
        ],
        note: 'لا تذكر المصادر أرقاماً للذاكرة أو القرص؛ ويحتاج نموذج Ollama إلى «عتاد مناسب» لحجمه. وبحسب صفحة التنزيل لا تتوفر على Linux ميزات الإدخال الصوتي ومنع السكون والتحكم في تطبيقات سطح المكتب. ويحاسب المزوّد على استخدام النموذج وهو منفصل عن أي باقة من Kruvo.'
      },
      pricing: {
        id: 'pricing',
        title: 'السعر',
        content: [
          '**باقة Free بسعر €0 وتشمل التطبيق المحلي كاملاً؛ أما Pro وTeam وEnterprise فهي مستويات خدمة يُتفق عليها بالتواصل.**'
        ],
        columns: [
          'الباقة',
          'السعر'
        ],
        rows: [
          {
            'الباقة': 'Free',
            'السعر': '€0، دون حساب على Kruvo'
          },
          {
            'الباقة': 'Pro',
            'السعر': '€15 شهرياً أو €144 سنوياً'
          },
          {
            'الباقة': 'Team',
            'السعر': '€29 لكل مستخدم شهرياً، بحد أدنى 3'
          },
          {
            'الباقة': 'Enterprise',
            'السعر': 'مخصص، اتفاق سنوي'
          }
        ],
        note: 'قُرئت من صفحة الأسعار في 22 ديسمبر 2026، والأسعار باليورو كما يعرضها الموقع. تقول الصفحة إن للتطبيق المحلي القدرات نفسها في الباقات الأربع، وإن المستويات المدفوعة تغطي الاتصالات المُدارة وتراخيص الفرق، وإنه لا يوجد شراء ذاتي ولا تجربة موعودة. ولا يتضمن Kruvo أرصدة من مزوّدي النماذج.'
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مأخوذ من صفحات الجهة المطوّرة أو ملاحظات الإصدار.**'
        ],
        items: [
          '**قواعد الموافقة والتدقيق.** سياسة صلاحيات وقواعد دائمة و«hard floors» لا يستطيع أي وضع خفضها وسجل تدقيق محلي مع إخفاء الأسرار.',
          '**النماذج.** OpenAI أو Anthropic أو Gemini أو Mistral أو DeepSeek أو Kimi أو Qwen أو xAI أو Ollama.',
          '**الموصّلات.** GitHub وSlack وGmail وOutlook والتقويم وNotion وJira وLinear وHubSpot وMCP، وتُضبط يدوياً؛ ويتصل PaxHelm وTalqivo عبر MCP.',
          '**استخدام الحاسوب.** عمل تحت الإشراف في Chrome أو Edge، ضمن ملف Kruvo الخاص أو عبر إضافة، وفي تطبيقات Windows المصرّح بها، مع أزرار الإيقاف المؤقت والتولّي والإيقاف.',
          '**الطلبات عن بُعد والأتمتة.** طلبات وموافقات مؤهلة عبر Telegram أو Slack، إضافة إلى أتمتة محلية مجدولة لا تستطيع الموافقة على نفسها ولا استخدام أدوات المتصفح.',
          '**الفرق وعدة حواسيب.** منذ 0.3.16: عدة زملاء لكل حاسوب، وفرق بمديرين حتى أربعة مستويات، وخطط تسند الخطوات إلى حواسيب مسجَّلة بالحساب نفسه. وكل خطة، وكل بند موجَّه إلى حاسوب آخر، لا يُنفَّذ إلا بعد موافقتك.',
          '**تنظيم العمل.** مشاريع وقائمة مهام وذاكرة محلية وزملاء محليون مدمجون.',
          '**التحديثات.** حزم تحديث موقّعة يتحقق منها محدِّث سطح المكتب.'
        ]
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية وتدفق البيانات',
        content: [
          '**تقول سياسة الخصوصية (آخر تحديث في 3 أكتوبر 2026) إن المحادثات وسجلات التدقيق ورموز الموصّلات ومفاتيح النماذج تبقى على حاسوبك، وإن المخرجات تبقى في مساحة العمل التي اخترتها.** وتذكر ثلاثة أشياء تُرسل إلى خدمات Kruvo: بيانات HTTP القياسية لفحص التحديثات، ومعرّف الترخيص والباقة وإصدار التطبيق للتحقق من الباقات المدفوعة، وأحداث منتج بلا محتوى فقط عند تفعيل القياس عن بُعد.',
          'تتلقى النماذج المستضافة والخدمات المتصلة البيانات اللازمة لطلباتها، وتذهب لقطات الشاشة المأخوذة أثناء العمل في المتصفح إلى مزوّد النموذج الذي تختاره. وعند استخدام مرحّلَي Slack وGitHub الاختياريين تعالج Kruvo Cloud محتوى الرسائل أثناء النقل وتخزّن حالة الحساب والباقة والفوترة ورموز OAuth الوسيطة. أما المحادثات والملفات ومفاتيح النماذج المحلية فلا تُرفع تلقائياً. قرأت PromptQuorum السياسة في 22 ديسمبر 2026. وهي أقدم من الإصدار 0.3.16؛ وتقول الصفحة الرئيسية إن الخطوات والنتائج في العمل بين الحواسيب تمر عبر مرحّل Kruvo Cloud، وتقول صفحة الإضافة إن لقطات الشاشة غير مقنّعة.'
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال الجهة المطوّرة. لم تدقّق PromptQuorum التطبيق ولا حركة الشبكة الخاصة به.'
          }
        ]
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو Windows وMac وLinux الذين لديهم مفتاح API خاص بهم أو Ollama** ويريدون وكيلاً يعمل في الملفات والأدوات المتصلة.',
          '**من يريدون الموافقة قبل الإجراءات** مع سجل تدقيق محلي.',
          '**من يريدون بدءاً مجانياً محلياً** دون حساب على Kruvo.'
        ]
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما تتركه المصادر مفتوحاً',
        items: [
          '**الجودة والسرعة عملياً.** لم تشغّل PromptQuorum تطبيق Kruvo، ولا تقدّم المصادر اختبارات أداء.',
          '**الشفرة والترخيص.** الشفرة المصدرية خاصة ولا يعرض مستودع الإصدارات ترخيصاً، فلا يمكن فحص الشفرة؛ وتقول الشروط إن البرنامج «owned or licensed by Kruvo unless an included component states otherwise in its accompanying license».',
          '**ادعاءات الخصوصية.** لم تُقارن أقوال التخزين المحلي والقياس عن بُعد بحركة الشبكة.',
          '**الفرق بين الحواسيب.** تقول ملاحظات 0.3.16 إن تشغيلاً فعلياً عبر حاسوبين من خلال مرحّل الإنتاج لم يُعتمد بعد؛ ولم تختبر PromptQuorum الفرق ولا المرحّل.',
          '**بيانات الشركة.** لا تسمّي سياسة الخصوصية وشروط Kruvo كياناً قانونياً ولا عنواناً ولا بلداً. ويقول تذييل Kruvo «Part of BexoCORP»؛ ويذكر bexocorp.com أن فريقها في بورتو بالبرتغال ولا يسمّي كياناً قانونياً.',
          '**iPhone وiPad.** تذكر ملاحظات 0.3.13 التوافق مع تطبيق iPhone/iPad على TestFlight؛ ولا تقول صفحات الموقع المقروءة شيئاً عن تطبيق للجوال، ولم تختبره PromptQuorum.'
        ]
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'السعر / الرخصة',
          'الفرق الأبرز'
        ],
        rows: [
          {
            'التطبيق': '[Coil](/ar/power-local-llm/coil-review)',
            'المنصات': 'Mac',
            'السعر / الرخصة': '$14.99 / مغلق المصدر',
            'الفرق الأبرز': 'نموذجا موجّه وعامل على الجهاز مع أدوات مجلد تتطلب الموافقة'
          },
          {
            'التطبيق': '[Open Interpreter](/ar/power-local-llm/open-interpreter-review)',
            'المنصات': 'macOS وWindows وLinux',
            'السعر / الرخصة': 'مجاني / Apache 2.0',
            'الفرق الأبرز': 'وكيل مفتوح المصدر يتيح لنموذج LLM محلي التحكم بحاسوبك وتنفيذ الشفرة'
          },
          {
            'التطبيق': '[Agent Zero](/ar/power-local-llm/agent-zero-review)',
            'المنصات': 'macOS وWindows وLinux',
            'السعر / الرخصة': 'مجاني / MIT',
            'الفرق الأبرز': 'وكيل مستقل مفتوح المصدر بسيط بقدرة على البرمجة'
          },
          {
            'التطبيق': '[OpenWork](/ar/power-local-llm/openwork-review)',
            'المنصات': 'macOS وWindows وLinux',
            'السعر / الرخصة': 'مجاني / MIT (تطبيق سطح المكتب)',
            'الفرق الأبرز': 'تطبيق مكتبي مفتوح المصدر تعمل فيه وكلاء الذكاء الاصطناعي على ملفاتك'
          },
          {
            'التطبيق': '[Rowboat](/ar/power-local-llm/rowboat-review)',
            'المنصات': 'macOS وWindows وLinux',
            'السعر / الرخصة': 'مجاني / Apache-2.0',
            'الفرق الأبرز': 'زميل ذكاء اصطناعي مفتوح المصدر برسم معرفي محلي بصيغة Markdown'
          }
        ],
        note: 'تتغير تفاصيل المنافسين كثيراً؛ تأكد من السعر والرخصة والمنصات الحالية لكل تطبيق في صفحته.'
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Kruvo دون اتصال بالإنترنت؟',
            a: 'ليس افتراضياً: فهو يحتاج إلى نموذج، ومفتاح API يرسل الطلبات إلى المزوّد. أما مع Ollama ونموذج محلي فتبقى طلبات النموذج على حاسوبك، بينما تواصل الموصّلات وفحوص التحديث استخدام الشبكة.'
          },
          {
            q: 'هل يستطيع Kruvo التصرف دون أن يسألني؟',
            a: 'بحسب الجهة المطوّرة، إجراءات «hard floor» تتطلب موافقة بشرية، والإجراءات الحاسوبية المصنّفة حساسة تحتاج موافقة في تطبيق سطح المكتب في كل وضع. أما الأدوات الأخرى فتتبع سياسة الصلاحيات والقواعد الدائمة التي تضعها.'
          },
          {
            q: 'ما الإصدار الحالي؟',
            a: 'تذكر صفحة التنزيل وسجل التغييرات والصفحة الرئيسية وإصدار «Latest» على GitHub جميعها الإصدار 0.3.16 (13 نوفمبر 2026؛ وأُضيفت ملفات Linux في 14 نوفمبر). وتشير لقطات الشاشة ودليل استخدام الحاسوب في الموقع إلى تطبيق 0.3.4؛ راجع ملاحظات الإصدار الخاصة بالنسخة التي تثبّتها.'
          },
          {
            q: 'هل يعمل Kruvo على Linux؟',
            a: 'بحسب صفحة التنزيل، للإصدار 0.3.16 حزم x86_64 بصيغ AppImage و.deb و.rpm تتطلب glibc 2.35+ وWebKitGTK 4.1؛ ولا تتوفر هناك ميزات الإدخال الصوتي ومنع السكون والتحكم في تطبيقات سطح المكتب. والحزم غير موقّعة بـ GPG، لذا تنصح الصفحة بالتحقق من قيمة SHA-256. ولم تثبّتها PromptQuorum.'
          },
          {
            q: 'هل تستطيع عدة حواسيب العمل معاً؟',
            a: 'بحسب الجهة المطوّرة، يمكن منذ 0.3.16 للحواسيب المسجَّلة بحساب Kruvo نفسه أن تتشارك خطة تسند الخطوات إلى زملاء على حواسيب مختلفة، وتمر الخطوات والنتائج عبر مرحّل Kruvo Cloud. وكل خطة لا تعمل إلا بعد موافقتك. وتقول ملاحظات الإصدار إن تشغيلاً فعلياً عبر حاسوبين من خلال مرحّل الإنتاج لم يُعتمد بعد.'
          },
          {
            q: 'هل Kruvo مجاني؟',
            a: 'بحسب صفحة الأسعار، التطبيق المحلي مجاني في باقة Free وله القدرات نفسها في الباقات الأربع؛ أما Pro وTeam وEnterprise فهي مستويات خدمة يُتفق عليها عند الطلب (الأسعار باليورو المدرجة في قسم السعر). ويحاسب مزوّدك على استخدام النموذج بشكل منفصل أو يعمل عبر Ollama.'
          },
          {
            q: 'هل يوجد تطبيق iPhone؟',
            a: 'تقول ملاحظات 0.3.13 إن الإصدار متوافق مع تطبيق iPhone/iPad المتاح على TestFlight، بينما لا تذكر صفحات الموقع المقروءة في 22 ديسمبر 2026 تطبيقاً للجوال (وتقول عبارة تحت لقطة شاشة «not a mobile app»). ولم تختبر PromptQuorum تطبيق TestFlight.'
          }
        ]
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Kruvo وكيل مكتبي مجاني للبدء، يُبقي بحسب الجهة المطوّرة المحادثات والمفاتيح وسجلات التدقيق على حاسوبك، ويعمل في مجلد تختاره ويسأل قبل الإجراءات الحساسة، بمفتاح API الخاص بك أو Ollama. وآخر تحديث له في 14 نوفمبر 2026 (الإصدار 0.3.16 بحزم Linux وفرق الزملاء)، وتنشر الجهة المطوّرة قيم SHA-256 وسياسة خصوصية بتاريخ 3 أكتوبر 2026. في المقابل هو مغلق المصدر، ومثبّتاته غير موقّعة برمجياً أو موثّقة أو موقّعة بـ GPG، وتاريخ إصداراته يبدأ في 18 سبتمبر 2026، وسياسة الخصوصية أقدم من المرحّل بين الحواسيب، ولا تسمّي صفحات Kruvo كياناً قانونياً ولا بلداً، وكل ادعاءات السلوك والخصوصية صادرة عن الجهة المطوّرة. يناسب مستخدمي Windows وMac وLinux الراغبين في قواعد موافقة حول وكيل؛ ومن يريد شفرة مفتوحة يمكنه مقارنة [Open Interpreter](/ar/power-local-llm/open-interpreter-review) أو [Agent Zero](/ar/power-local-llm/agent-zero-review) أو [OpenWork](/ar/power-local-llm/openwork-review).'
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Kruvo](https://kruvo.ai) — صفحات الرئيسية والتنزيل والأسعار والتوثيق والأمان والإضافة والتطور وحالات الاستخدام، قُرئت في 22 ديسمبر 2026.',
          '[سجل تغييرات Kruvo](https://kruvo.ai/changelog) و[سياسة الخصوصية](https://kruvo.ai/privacy) و[الشروط](https://kruvo.ai/terms) — ملاحظات الإصدار حتى 0.3.16 ومعالجة البيانات ومرحّلات السحابة وصياغة الترخيص، قُرئت في 22 ديسمبر 2026.',
          '[إصدارات Kruvo على GitHub](https://github.com/pvaz/kruvo-releases/releases) — تواريخ النشر والملفات وملاحظات الإصدارات من 0.3.0 إلى 0.3.16، والإشارة إلى أن الشفرة المصدرية خاصة، قُرئت في 22 ديسمبر 2026.',
          '[BexoCORP](https://bexocorp.com) — الشركة الأم المذكورة في تذييل Kruvo؛ وتذكر أن فريقها في بورتو بالبرتغال (قُرئت في 22 ديسمبر 2026).'
        ]
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Coil](/ar/power-local-llm/coil-review) — إطار وكيل لنظام Mac بنماذج على الجهاز وإيصالات توجيه.',
          '[مراجعة Open Interpreter](/ar/power-local-llm/open-interpreter-review) — وكيل مفتوح المصدر ينفّذ الشفرة على حاسوبك.',
          '[مراجعة Agent Zero](/ar/power-local-llm/agent-zero-review) — وكيل مستقل بسيط بقدرة على البرمجة.',
          '[نماذج LLM المحلية للبرمجة والتطوير: مقارنة](/ar/power-local-llm/local-llm-code-development-compared) — مقارنة الفئة لأدوات البرمجة والوكلاء.',
          '[مراجعة OpenWork](/ar/power-local-llm/openwork-review) — تطبيق مكتبي مفتوح المصدر تعمل فيه وكلاء الذكاء الاصطناعي على ملفاتك.',
          '[مراجعة Rowboat](/ar/power-local-llm/rowboat-review) — زميل ذكاء اصطناعي مفتوح المصدر برسم معرفي محلي.'
        ]
      }
    }
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/kruvo-review-hero-zh.webp',
    title: 'Kruvo 评测：行动前先询问的桌面 AI 同事',
    seoTitle: 'Kruvo 评测：Windows、Mac、Linux AI 同事',
    intro: 'Kruvo 是 BexoCORP 推出的 Windows、macOS 和 Linux 桌面应用，据其官方页面介绍，它使用你自己的模型服务商 API 密钥或 Ollama，在你选定的文件夹中工作，可连接 GitHub、Slack、Gmail 等工具，并在执行敏感操作前请求批准。本评测阅读了厂商的网站、发行说明和 GitHub 发布仓库（阅读于 2026 年 12 月 22 日），涵盖带 Linux 安装包和同事团队的 0.3.16 版，并列出来源未能确认的内容。PromptQuorum 没有安装或测试过该应用。',
    metaDescription: 'Kruvo 评测：适用于 Windows、macOS 和 Linux 的 AI 同事，用自己的 API 密钥或 Ollama 在你的文件夹中工作，行动前先询问。价格、要求与未解决问题。',
    twitterDescription: 'Kruvo 评测：带审批规则的 Windows、macOS 和 Linux 本地优先桌面 AI 同事。配置要求、套餐、0.3.16 版与未确认内容。',
    audience: '想了解 Kruvo 需要什么、价格多少、数据流向何处、审批规则如何运作，以及来源未能确认哪些说法的 Windows、Mac 和 Linux 用户。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kruvo 评测',
    targetKeywords: [
      'kruvo 评测',
      '本地优先 ai 同事',
      '桌面 ai 智能体 windows macos linux',
      '带审批规则的 ai 智能体',
      'kruvo ollama api 密钥',
      'bexocorp kruvo'
    ],
    current_hardware_mentioned: [
      'Windows PC, Mac (macOS 13.5+) or Linux x86_64 PC'
    ],
    leadAnswerBlock: '**Kruvo（0.3.16 版，发布于 2026 年 11 月 13 日）是一款可免费起步的闭源 Windows、macOS 和 Linux 桌面应用，据厂商介绍，它使用你自己的服务商密钥或 Ollama，在你选定的文件夹中工作，并在敏感操作前先询问。** 本评测中关于行为和隐私的说法全部来自厂商自己的页面和发行说明；PromptQuorum 没有安装或测试过它。',
    quickAnswerTop: {
      zh: {
        question: '运行 Kruvo 需要什么？',
        answer: '一台 64 位 Windows 10 22H2 或 Windows 11 电脑、一台运行 macOS 13.5 及以上版本的 Mac，或一台 x86_64 Linux 电脑（glibc 2.35+ 与 WebKitGTK 4.1），再加上一个模型：受支持的服务商 API 密钥，或在合适硬件上运行的 Ollama。模型费用另计。',
        bullets: [
          '据厂商介绍，审批卡片会显示工具、目标和原因，“硬底线”操作需要人工决定。',
          '电脑操作（受监督的 Chrome 或 Edge、已授权的 Windows 应用）默认关闭，需按网站或应用逐一同意。',
          'Work 模式在文件夹中配合工具运行；Chat 模式不使用工具直接回答。',
          '定时本地自动化以及通过 Telegram 或 Slack 发来的请求，仅在 Kruvo 运行期间有效。'
        ],
        updatedDate: '2026-12'
      }
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer'
      },
      {
        label: 'Kruvo 是什么？',
        anchor: 'what-is-kruvo'
      },
      {
        label: '获取方式',
        anchor: 'get-it'
      },
      {
        label: '配置要求',
        anchor: 'requirements'
      },
      {
        label: '定价',
        anchor: 'pricing'
      },
      {
        label: '来源已证实的功能',
        anchor: 'key-features'
      },
      {
        label: '隐私与数据流向',
        anchor: 'privacy'
      },
      {
        label: '适合哪些人',
        anchor: 'who-should-use'
      },
      {
        label: '来源尚未说明的内容',
        anchor: 'who-should-not-use'
      },
      {
        label: '竞品与替代方案',
        anchor: 'vs-alternatives'
      },
      {
        label: '常见问题',
        anchor: 'faq'
      },
      {
        label: '结论',
        anchor: 'verdict'
      },
      {
        label: '来源',
        anchor: 'sources'
      },
      {
        label: '相关阅读',
        anchor: 'related-reading'
      }
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Kruvo 是一款 Windows、macOS 和 Linux 桌面应用，由你选择的模型在文件夹和已连接的工具中工作，配有审批规则和本地审计记录。'
          },
          {
            type: 'plain-terms',
            text: '你给 Kruvo 一个任务和一个文件夹，它用你的 API 密钥或 Ollama 模型完成工作，遇到敏感操作会先停下来询问你。'
          }
        ],
        items: [
          '维护情况：GitHub 显示从 9 月 18 日的 0.3.0 到 2026 年 11 月 13 日的 0.3.16 均有发布（Linux 安装包于 11 月 14 日加入），距 PromptQuorum 于 2026 年 12 月 22 日阅读页面时为 38 天，因此不适用“项目停更”警告。',
          '许可证：闭源；发布仓库说明产品源代码保存在私有仓库中。',
          '版本：下载页、更新日志、首页和 GitHub 的 “Latest” 发布均列出 0.3.16；网站的截图和电脑操作指南则提到 0.3.4 版应用。',
          '签名：Windows 安装包未做代码签名，Mac 构建未经公证，Linux 安装包未做 GPG 签名；厂商公布了 SHA-256 校验值。',
          '依据：厂商网站、发行说明和 GitHub，阅读于 2026 年 12 月 22 日，未做实际测试。'
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装、测试或评测 Kruvo。以下关于行为、安全和隐私的说法均来自厂商。'
          }
        ]
      },
      overview: {
        id: 'what-is-kruvo',
        title: 'Kruvo 是什么？',
        content: [
          '**Kruvo 是一款桌面“AI 同事”应用：它用你选择的模型处理选定文件夹和已连接的工具，并把拟执行的操作交给你批准。** 网站将其描述为由你掌控的本地优先 AI 工作方式，并称它属于 BexoCORP。更新日志把 0.3.0 版（2026 年 9 月 18 日）列为产品更名为 Kruvo 的版本。',
          'Work 模式在文件夹中使用文件、终端和连接器；Chat 模式不使用工具直接回答。应用还提供各自带文件夹的项目、个人任务列表、本地记忆、内置本地同事（专业角色），以及八种语言的界面。本地使用不需要 Kruvo 账户。 0.3.16 版（2026 年 11 月 13 日）新增：每台电脑可有多位同事、最多四层管理关系的团队，以及登录同一 Kruvo 账户的多台电脑在你批准后可按计划分担步骤。'
        ]
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Kruvo 可直接从自家网站下载 Windows、macOS 和 Linux 版本，相同文件也在 GitHub Releases 上。**'
        ],
        columns: [
          '渠道',
          '链接'
        ],
        rows: [
          {
            '渠道': 'Windows 10 22H2 / 11（.exe、.msi）',
            '链接': '[下载页面](https://kruvo.ai/zh/download)'
          },
          {
            '渠道': 'macOS 13.5+（Apple Silicon、Intel）',
            '链接': '[下载页面](https://kruvo.ai/zh/download)'
          },
          {
            '渠道': 'Linux x86_64（.AppImage、.deb、.rpm）',
            '链接': '[下载页面](https://kruvo.ai/zh/download)'
          },
          {
            '渠道': '官方网站',
            '链接': '[kruvo.ai](https://kruvo.ai/zh)'
          },
          {
            '渠道': '隐私政策',
            '链接': '[kruvo.ai/zh/privacy](https://kruvo.ai/zh/privacy)'
          },
          {
            '渠道': '发布文件与说明',
            '链接': '[GitHub Releases](https://github.com/pvaz/kruvo-releases/releases)'
          }
        ],
        note: '评测版本：0.3.16，下载页、更新日志、首页和 GitHub 的 “Latest” 发布均列出该版本。下载页将 Windows 和 Mac 文件标注为 2026 年 11 月 13 日，Linux 文件标注为 2026 年 11 月 14 日（阅读于 2026 年 12 月 22 日）。网站上的 “0.3.4” 指制作其截图和电脑操作指南所用的应用版本。Windows 安装包未做代码签名，Mac 构建未经公证，Linux 安装包未做 GPG 签名，因此 Windows SmartScreen 和 macOS Gatekeeper 会发出警告；厂商公布 SHA-256 校验值，并提示先校验文件，且切勿关闭系统防护。GitHub 的 README 仍只描述 Windows 和 macOS（要求 macOS 12 或更高）；本评测以下载页为准（完整功能需要 macOS 13.5+）。网站有英文、葡萄牙文和简体中文版本，本页链接指向简体中文页面；应用界面据更新日志（0.3.3）提供八种语言，包括欧洲葡萄牙语。'
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**Kruvo 需要 Windows 10 22H2 或 Windows 11（64 位）、macOS 13.5 及以上版本，或带 glibc 2.35+ 与 WebKitGTK 4.1 的 x86_64 Linux，并需要一个模型：受支持的服务商 API 密钥或 Ollama。**'
        ],
        columns: [
          '项目',
          '来源所述'
        ],
        rows: [
          {
            '项目': '操作系统',
            '来源所述': 'Windows 10 22H2 / 11，或 macOS 13.5+（更早的 macOS 未经验证）'
          },
          {
            '项目': 'Linux',
            '来源所述': 'x86_64、glibc 2.35+、WebKitGTK 4.1（Ubuntu 22.04+）'
          },
          {
            '项目': '模型',
            '来源所述': 'API 密钥（OpenAI、Anthropic、Gemini、Mistral、DeepSeek、Kimi、Qwen、xAI）或 Ollama'
          },
          {
            '项目': '可选',
            '来源所述': '浏览器操作需要 Chrome 或 Edge；Telegram 或 Slack 凭据'
          },
          {
            '项目': 'Windows 下载',
            '来源所述': '.exe 96.5 MB；.msi 124.3 MB'
          },
          {
            '项目': 'Mac 下载',
            '来源所述': '.dmg 157.6 MB（Apple Silicon）或 161.6 MB（Intel）'
          },
          {
            '项目': 'Linux 下载',
            '来源所述': 'AppImage 224.4 MB；.deb 160.3 MB；.rpm 160.5 MB'
          }
        ],
        note: '来源未给出内存或磁盘数字；Ollama 模型需要与其自身大小相匹配的“合适硬件”。据下载页，Linux 版不提供语音输入、保持唤醒和桌面应用控制。模型用量由服务商计费，与任何 Kruvo 套餐无关。'
      },
      pricing: {
        id: 'pricing',
        title: '定价',
        content: [
          '**Free 套餐价格为 €0，包含完整的本地应用；Pro、Team 和 Enterprise 是需联系洽谈的服务档位。**'
        ],
        columns: [
          '套餐',
          '价格'
        ],
        rows: [
          {
            '套餐': 'Free',
            '价格': '€0，无需 Kruvo 账户'
          },
          {
            '套餐': 'Pro',
            '价格': '每月 €15 或每年 €144'
          },
          {
            '套餐': 'Team',
            '价格': '每用户每月 €29，至少 3 人'
          },
          {
            '套餐': 'Enterprise',
            '价格': '定制，年度协议'
          }
        ],
        note: '读取自定价页面，时间为 2026 年 12 月 22 日，价格按网站所示为欧元。页面称本地应用的功能在四个套餐中相同，付费档位涵盖托管连接和团队许可，且没有自助结账，也不承诺试用。Kruvo 不包含服务商额度。'
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下每一项都来自厂商的页面或发行说明。**'
        ],
        items: [
          '**审批规则与审计。** 权限策略、常设规则、任何模式都无法降低的硬底线，以及对机密信息做脱敏处理的本地审计记录。',
          '**模型。** OpenAI、Anthropic、Gemini、Mistral、DeepSeek、Kimi、Qwen、xAI 或 Ollama。',
          '**连接器。** GitHub、Slack、Gmail、Outlook、日历、Notion、Jira、Linear、HubSpot 和 MCP，需手动配置；PaxHelm 和 Talqivo 通过 MCP 连接。',
          '**电脑操作。** 在 Kruvo 自有配置文件或通过扩展使用的 Chrome 或 Edge 中，以及在已授权的 Windows 应用中进行受监督的操作，并提供暂停、接管和停止控制。',
          '**远程请求与自动化。** 通过 Telegram 或 Slack 发送请求并处理符合条件的审批，另有无法自行批准、也不能使用浏览器工具的定时本地自动化。',
          '**团队与多台电脑。** 自 0.3.16 起：每台电脑可有多位同事，团队最多四层管理关系，计划可把步骤分配给登录同一账户的电脑。每项计划以及分配给另一台电脑的每个事项，都只在你批准后才运行。',
          '**工作组织。** 项目、任务列表、本地记忆和内置本地同事。',
          '**更新。** 经桌面更新程序验证的已签名更新包。'
        ]
      },
      privacy: {
        id: 'privacy',
        title: '隐私与数据流向',
        content: [
          '**隐私政策（最后更新于 2026 年 10 月 3 日）称，对话、审计记录、连接器令牌和模型密钥保存在你的电脑上，交付成果保存在你选定的工作区。** 政策列出发送到 Kruvo 服务的三类内容：用于检查更新的标准 HTTP 数据；用于验证付费套餐的许可证 ID、套餐和应用版本；以及仅在启用遥测时发送的不含内容的产品事件。',
          '托管模型和已连接的服务会收到其请求所需的数据，浏览器操作期间的截图会发送给你的模型服务商。使用可选的 Slack 和 GitHub 中继时，Kruvo Cloud 会在传输途中处理消息内容，并保存账户、套餐和账单状态以及代理的 OAuth 令牌。本地对话、文件和模型密钥不会自动上传。 PromptQuorum 于 2026 年 12 月 22 日阅读了该政策。它早于 0.3.16 版；首页称跨电脑工作时，步骤和结果会经过 Kruvo Cloud 中继，扩展页面则称截图不会被遮盖。'
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是厂商的说法。PromptQuorum 没有审计该应用或其网络流量。'
          }
        ]
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**拥有自己的 API 密钥或 Ollama 的 Windows、Mac 和 Linux 用户**，想要一个能在文件和已连接工具中工作的智能体。',
          '**希望操作前先获得批准的人**，并希望有本地审计记录。',
          '**想免费在本地起步的用户**，不想注册 Kruvo 账户。'
        ]
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '来源尚未说明的内容',
        items: [
          '**实际质量与速度。** PromptQuorum 没有运行过 Kruvo，来源也没有给出基准测试。',
          '**代码与许可证。** 源代码为私有，发布仓库也未显示许可证，因此无法检查代码；条款称软件“owned or licensed by Kruvo unless an included component states otherwise in its accompanying license”。',
          '**隐私说法。** 关于本地存储和遥测的说法未与网络流量进行比对。',
          '**跨电脑团队。** 0.3.16 的说明称，经生产中继的两台电脑实机运行尚未通过验证；PromptQuorum 没有测试团队功能或中继。',
          '**公司信息。** Kruvo 的隐私政策和条款未写明法律实体、地址或国家。Kruvo 页脚写有 “Part of BexoCORP”；bexocorp.com 称其团队位于葡萄牙波尔图，但未写明法律实体。',
          '**iPhone 和 iPad。** 0.3.13 的说明提到与 TestFlight 上的 iPhone/iPad 应用兼容；已阅读的网站页面没有提到移动应用，PromptQuorum 也没有测试。'
        ]
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可证',
          '主要区别'
        ],
        rows: [
          {
            '应用': '[Coil](/zh/power-local-llm/coil-review)',
            '平台': 'Mac',
            '价格 / 许可证': '$14.99 / 闭源',
            '主要区别': '设备端路由与工作模型，配合需审批的文件夹工具'
          },
          {
            '应用': '[Open Interpreter](/zh/power-local-llm/open-interpreter-review)',
            '平台': 'macOS、Windows、Linux',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': '开源智能体，让本地 LLM 控制你的电脑并执行代码'
          },
          {
            '应用': '[Agent Zero](/zh/power-local-llm/agent-zero-review)',
            '平台': 'macOS、Windows、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '具备编程能力的极简开源自主智能体'
          },
          {
            '应用': '[OpenWork](/zh/power-local-llm/openwork-review)',
            '平台': 'macOS、Windows、Linux',
            '价格 / 许可证': '免费 / MIT（桌面应用）',
            '主要区别': '开源桌面应用，AI 智能体处理你自己的文件'
          },
          {
            '应用': '[Rowboat](/zh/power-local-llm/rowboat-review)',
            '平台': 'macOS、Windows、Linux',
            '价格 / 许可证': '免费 / Apache-2.0',
            '主要区别': '开源 AI 同事，维护本地 Markdown 知识图谱'
          }
        ],
        note: '竞品信息变化频繁；请在各应用自己的页面上确认其当前价格、许可证和平台。'
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Kruvo 可以离线使用吗？',
            a: '默认不能：它需要模型，使用 API 密钥时请求会发送给该服务商。若用 Ollama 运行本地模型，模型请求会留在你的电脑上，但连接器和更新检查仍会使用网络。'
          },
          {
            q: 'Kruvo 会不经询问就行动吗？',
            a: '据厂商介绍，硬底线操作需要人工批准，被归类为敏感的电脑操作在任何模式下都需要在桌面应用中批准。其他工具遵循你设置的权限策略和常设规则。'
          },
          {
            q: '当前版本是哪个？',
            a: '下载页、更新日志、首页和 GitHub 的 “Latest” 发布均列出 0.3.16（2026 年 11 月 13 日；Linux 文件于 11 月 14 日加入）。网站的截图和电脑操作指南提到 0.3.4 版应用；请查看你所安装构建的发行说明。'
          },
          {
            q: 'Kruvo 能在 Linux 上运行吗？',
            a: '据下载页，0.3.16 提供 x86_64 的 AppImage、.deb 和 .rpm 安装包，需要 glibc 2.35+ 和 WebKitGTK 4.1；语音输入、保持唤醒和桌面应用控制在 Linux 上不可用。安装包未做 GPG 签名，因此页面提示先校验 SHA-256 值。PromptQuorum 没有安装过这些安装包。'
          },
          {
            q: '多台电脑可以协同工作吗？',
            a: '据厂商介绍，自 0.3.16 起，登录同一 Kruvo 账户的电脑可以共用一项计划，把步骤分配给不同电脑上的同事，步骤和结果会经过 Kruvo Cloud 中继。每项计划只在你批准后才运行。发行说明称，经生产中继的两台电脑实机运行尚未通过验证。'
          },
          {
            q: 'Kruvo 免费吗？',
            a: '据定价页面，本地应用在 Free 套餐中免费，且四个套餐中的功能相同；Pro、Team 和 Enterprise 是需咨询的服务档位（欧元标价见定价部分）。模型用量由你的服务商另行计费，或改用 Ollama 运行。'
          },
          {
            q: '有 iPhone 应用吗？',
            a: '0.3.13 的说明称该构建与 TestFlight 上的 iPhone/iPad 应用兼容，而 2026 年 12 月 22 日阅读的网站页面没有提到移动应用（一处截图说明写有 “not a mobile app”）。PromptQuorum 没有测试 TestFlight 应用。'
          }
        ]
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Kruvo 是一款可免费起步的桌面智能体，据厂商介绍，它把对话、密钥和审计记录保留在你的电脑上，在你选定的文件夹中工作，并在敏感操作前先询问，使用你自己的 API 密钥或 Ollama。它最近一次上游更新是 2026 年 11 月 14 日（0.3.16 版，新增 Linux 安装包和同事团队），厂商公布了 SHA-256 校验值，隐私政策的日期为 2026 年 10 月 3 日。不足之处是：闭源、安装包未做代码签名、公证或 GPG 签名、发布历史从 2026 年 9 月 18 日才开始、隐私政策早于跨电脑中继、Kruvo 页面未写明法律实体或国家，且所有关于行为和隐私的说法都来自厂商。它适合希望给智能体加上审批规则的 Windows、Mac 和 Linux 用户；想要开放代码的读者可对比 [Open Interpreter](/zh/power-local-llm/open-interpreter-review)、[Agent Zero](/zh/power-local-llm/agent-zero-review) 或 [OpenWork](/zh/power-local-llm/openwork-review)。'
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Kruvo 官方网站](https://kruvo.ai/zh) — 首页、下载、定价、文档、安全、扩展、演进和用例页面，阅读于 2026 年 12 月 22 日。',
          '[Kruvo 更新日志](https://kruvo.ai/zh/changelog)、[隐私政策](https://kruvo.ai/zh/privacy)和[条款](https://kruvo.ai/zh/terms) — 截至 0.3.16 的发行说明、数据处理、云中继和许可措辞，阅读于 2026 年 12 月 22 日。',
          '[GitHub 上的 Kruvo 发布](https://github.com/pvaz/kruvo-releases/releases) — 0.3.0 至 0.3.16 的发布日期、文件和说明，以及源代码为私有的声明，阅读于 2026 年 12 月 22 日。',
          '[BexoCORP](https://bexocorp.com) — Kruvo 页脚所列的母公司；称其团队位于葡萄牙波尔图（阅读于 2026 年 12 月 22 日）。'
        ]
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Coil 评测](/zh/power-local-llm/coil-review) — 带设备端模型和路由回执的 Mac 智能体框架。',
          '[Open Interpreter 评测](/zh/power-local-llm/open-interpreter-review) — 在你的电脑上执行代码的开源智能体。',
          '[Agent Zero 评测](/zh/power-local-llm/agent-zero-review) — 具备编程能力的极简自主智能体。',
          '[本地 LLM 代码与开发对比](/zh/power-local-llm/local-llm-code-development-compared) — 编程与智能体工具的类别对比。',
          '[OpenWork 评测](/zh/power-local-llm/openwork-review) — 开源桌面应用，AI 智能体处理你自己的文件。',
          '[Rowboat 评测](/zh/power-local-llm/rowboat-review) — 维护本地知识图谱的开源 AI 同事。'
        ]
      }
    }
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-24',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'Overview & Reference',
    heroImage: '/images/kruvo-review-hero-ko.webp',
    title: 'Kruvo 리뷰: 실행 전에 먼저 묻는 데스크톱 AI 동료',
    seoTitle: 'Kruvo 리뷰: Windows·Mac·Linux용 AI 동료',
    intro: 'Kruvo는 BexoCORP가 만든 Windows·macOS·Linux용 데스크톱 앱입니다. 공식 페이지에 따르면 직접 마련한 모델 제공업체의 API 키 또는 Ollama로 선택한 폴더에서 작업하고, GitHub·Slack·Gmail 같은 도구와 연결되며, 민감한 작업 전에 승인을 요청합니다. 이 리뷰는 제작사의 웹사이트, 릴리스 노트, GitHub 릴리스 저장소(2026년 12월 22일에 읽음)를 바탕으로 Linux 패키지와 동료 팀이 추가된 0.3.16 버전을 다루고, 출처가 확인하지 못한 내용을 정리합니다. PromptQuorum은 이 앱을 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Kruvo 리뷰: 직접 마련한 API 키 또는 Ollama로 폴더에서 작업하고 실행 전에 묻는 Windows·macOS·Linux AI 동료. 가격, 요구 사양, 미확인 사항을 정리합니다.',
    twitterDescription: 'Kruvo 리뷰: 승인 규칙을 갖춘 Windows·macOS·Linux용 로컬 우선 데스크톱 AI 동료. 요구 사양, 요금제, 0.3.16 버전, 미확인 사항.',
    audience: 'Kruvo에 무엇이 필요한지, 비용은 얼마인지, 데이터가 어디로 가는지, 승인 규칙이 어떻게 작동하는지, 출처가 확인하지 못한 내용이 무엇인지 알고 싶은 Windows·Mac·Linux 사용자.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kruvo 리뷰',
    targetKeywords: [
      'kruvo 리뷰',
      '로컬 우선 ai 동료',
      '데스크톱 ai 에이전트 windows macos linux',
      '승인 규칙 ai 에이전트',
      'kruvo ollama api 키',
      'bexocorp kruvo'
    ],
    current_hardware_mentioned: [
      'Windows PC, Mac (macOS 13.5+) or Linux x86_64 PC'
    ],
    leadAnswerBlock: '**Kruvo(0.3.16 버전, 2026년 11월 13일 공개)는 무료로 시작할 수 있는 비공개 소스 Windows·macOS·Linux 데스크톱 앱으로, 제작사에 따르면 직접 마련한 제공업체 키 또는 Ollama로 선택한 폴더에서 작업하고 민감한 작업 전에 먼저 묻습니다.** 이 리뷰의 동작 및 개인정보 관련 설명은 모두 제작사의 페이지와 릴리스 노트에서 가져온 것이며, PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Kruvo를 실행하려면 무엇이 필요합니까?',
        answer: '64비트 Windows 10 22H2 또는 Windows 11 PC, macOS 13.5 이상의 Mac, 또는 x86_64 Linux PC(glibc 2.35 이상과 WebKitGTK 4.1)에 더해 모델이 필요합니다. 지원되는 제공업체 API 키, 또는 적합한 하드웨어에서 실행하는 Ollama를 씁니다. 모델 비용은 별도입니다.',
        bullets: [
          '제작사에 따르면 승인 카드에 도구·대상·이유가 표시되며, 하드 플로어 작업에는 사람의 결정이 필요합니다.',
          '컴퓨터 사용(감독 하의 Chrome 또는 Edge, 허용한 Windows 앱)은 기본적으로 꺼져 있고 사이트나 앱마다 동의가 필요합니다.',
          'Work 모드는 도구와 함께 폴더에서 실행되고, Chat 모드는 도구 없이 답합니다.',
          '예약된 로컬 자동화와 Telegram 또는 Slack 요청은 Kruvo가 실행 중일 때만 동작합니다.'
        ],
        updatedDate: '2026-12'
      }
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer'
      },
      {
        label: 'Kruvo란?',
        anchor: 'what-is-kruvo'
      },
      {
        label: '입수 방법',
        anchor: 'get-it'
      },
      {
        label: '필요한 사양',
        anchor: 'requirements'
      },
      {
        label: '요금',
        anchor: 'pricing'
      },
      {
        label: '출처로 확인된 기능',
        anchor: 'key-features'
      },
      {
        label: '개인정보 보호와 데이터 흐름',
        anchor: 'privacy'
      },
      {
        label: '이런 분께 적합합니다',
        anchor: 'who-should-use'
      },
      {
        label: '출처가 밝히지 않은 사항',
        anchor: 'who-should-not-use'
      },
      {
        label: '경쟁 제품과 대안',
        anchor: 'vs-alternatives'
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq'
      },
      {
        label: '결론',
        anchor: 'verdict'
      },
      {
        label: '출처',
        anchor: 'sources'
      },
      {
        label: '관련 글',
        anchor: 'related-reading'
      }
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Kruvo는 직접 고른 모델이 폴더와 연결된 도구에서 작업하는 Windows·macOS·Linux 데스크톱 앱으로, 승인 규칙과 로컬 감사 기록을 갖추고 있습니다.'
          },
          {
            type: 'plain-terms',
            text: 'Kruvo에 작업과 폴더를 맡기면 사용자의 API 키 또는 Ollama 모델로 일을 진행하고, 민감한 작업 전에는 멈추고 먼저 묻습니다.'
          }
        ],
        items: [
          '유지보수: GitHub에는 9월 18일의 0.3.0부터 2026년 11월 13일의 0.3.16까지 릴리스가 있으며(Linux 패키지는 11월 14일 추가), PromptQuorum이 페이지를 읽은 2026년 12월 22일보다 38일 전이므로 프로젝트 중단 경고는 해당하지 않습니다.',
          '라이선스: 비공개 소스이며, 릴리스 저장소는 제품 소스가 비공개 저장소에 있다고 밝힙니다.',
          '버전: 다운로드 페이지, 변경 내역, 홈페이지, GitHub의 "Latest" 릴리스가 모두 0.3.16으로 표기합니다. 사이트의 스크린샷과 컴퓨터 사용 가이드는 0.3.4 앱을 가리킵니다.',
          '서명: Windows 설치 파일은 코드 서명이 없고, Mac 빌드는 공증되지 않았으며, Linux 패키지는 GPG 서명이 없습니다. SHA-256 체크섬은 공개되어 있습니다.',
          '근거: 제작사의 사이트, 릴리스 노트, GitHub를 2026년 12월 22일에 읽은 것이며 직접 테스트는 하지 않았습니다.'
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Kruvo를 설치하거나 테스트하거나 벤치마크하지 않았습니다. 아래의 동작·보안·개인정보 관련 설명은 제작사의 주장입니다.'
          }
        ]
      },
      overview: {
        id: 'what-is-kruvo',
        title: 'Kruvo란?',
        content: [
          '**Kruvo는 데스크톱용 "AI 동료"입니다. 사용자가 고른 모델로 선택한 폴더와 연결된 도구에서 작업하고, 제안하는 작업을 승인용으로 보여 주는 앱입니다.** 사이트는 사용자가 통제하는 로컬 우선 AI 작업이라고 소개하며 BexoCORP의 일부라고 밝힙니다. 변경 기록은 버전 0.3.0(2026년 9월 18일)을 제품이 Kruvo가 된 릴리스로 적고 있습니다.',
          'Work 모드는 파일·터미널·커넥터와 함께 폴더에서 실행되고, Chat 모드는 도구 없이 답합니다. 자체 폴더를 가진 프로젝트, 개인 작업 목록, 로컬 메모리, 내장 로컬 동료(전문 페르소나), 8개 언어 인터페이스도 제공합니다. 로컬 작업에는 Kruvo 계정이 필요 없습니다. 0.3.16 버전(2026년 11월 13일)에서는 컴퓨터 한 대에 여러 동료, 최대 4단계 관리자가 있는 팀, 같은 Kruvo 계정으로 로그인한 컴퓨터 사이에서 승인 후 단계를 나누는 계획이 추가되었습니다.'
        ]
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Kruvo는 Windows·macOS·Linux용을 공식 웹사이트에서 직접 내려받으며, 같은 파일이 GitHub Releases에도 있습니다.**'
        ],
        columns: [
          '경로',
          '링크'
        ],
        rows: [
          {
            '경로': 'Windows 10 22H2 / 11 (.exe, .msi)',
            '링크': '[다운로드 페이지](https://kruvo.ai/download)'
          },
          {
            '경로': 'macOS 13.5 이상 (Apple Silicon, Intel)',
            '링크': '[다운로드 페이지](https://kruvo.ai/download)'
          },
          {
            '경로': 'Linux x86_64 (.AppImage, .deb, .rpm)',
            '링크': '[다운로드 페이지](https://kruvo.ai/download)'
          },
          {
            '경로': '공식 웹사이트',
            '링크': '[kruvo.ai](https://kruvo.ai)'
          },
          {
            '경로': '개인정보 처리방침',
            '링크': '[kruvo.ai/privacy](https://kruvo.ai/privacy)'
          },
          {
            '경로': '릴리스 파일과 노트',
            '링크': '[GitHub Releases](https://github.com/pvaz/kruvo-releases/releases)'
          }
        ],
        note: '읽은 버전: 0.3.16. 다운로드 페이지, 변경 내역, 홈페이지, GitHub의 "Latest" 릴리스가 모두 이 버전을 표기합니다. 다운로드 페이지는 Windows와 Mac 파일을 2026년 11월 13일, Linux 파일을 2026년 11월 14일로 표기합니다(2026년 12월 22일에 읽음). 사이트의 "0.3.4"는 스크린샷과 컴퓨터 사용 가이드를 만든 앱 버전을 가리킵니다. Windows 설치 파일은 코드 서명이 없고, Mac 빌드는 공증되지 않았으며, Linux 패키지는 GPG 서명이 없어 Windows SmartScreen과 macOS Gatekeeper가 경고를 표시합니다. 제작사는 SHA-256 체크섬을 공개하며 먼저 파일을 검증하고 시스템 보호 기능을 절대 끄지 말라고 안내합니다. GitHub README는 여전히 Windows와 macOS(macOS 12 이상)만 설명하며, 이 리뷰는 다운로드 페이지(전체 기능은 macOS 13.5 이상)를 따릅니다. 한국어 지원: 사이트는 영어, 포르투갈어, 중국어 간체로 제공됩니다. 앱 인터페이스는 변경 내역(0.3.3)에 따르면 유럽 포르투갈어를 포함한 8개 언어이지만, 2026년 12월 22일에 읽은 페이지에는 8개 언어의 목록도 한국어 지원 여부도 나와 있지 않습니다.'
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**Kruvo에는 Windows 10 22H2 또는 Windows 11(64비트), macOS 13.5 이상, 또는 glibc 2.35 이상과 WebKitGTK 4.1을 갖춘 x86_64 Linux, 그리고 지원되는 제공업체 API 키 또는 Ollama 같은 모델이 필요합니다.**'
        ],
        columns: [
          '항목',
          '출처 기준'
        ],
        rows: [
          {
            '항목': '운영 체제',
            '출처 기준': 'Windows 10 22H2 / 11 또는 macOS 13.5 이상 (이전 macOS는 검증되지 않음)'
          },
          {
            '항목': 'Linux',
            '출처 기준': 'x86_64, glibc 2.35 이상, WebKitGTK 4.1 (Ubuntu 22.04 이상)'
          },
          {
            '항목': '모델',
            '출처 기준': 'API 키(OpenAI, Anthropic, Gemini, Mistral, DeepSeek, Kimi, Qwen, xAI) 또는 Ollama'
          },
          {
            '항목': '선택 사항',
            '출처 기준': '브라우저 작업용 Chrome 또는 Edge, Telegram 또는 Slack 자격 증명'
          },
          {
            '항목': 'Windows 용량',
            '출처 기준': '.exe 96.5 MB, .msi 124.3 MB'
          },
          {
            '항목': 'Mac 용량',
            '출처 기준': '.dmg 157.6 MB (Apple Silicon) 또는 161.6 MB (Intel)'
          },
          {
            '항목': 'Linux 용량',
            '출처 기준': 'AppImage 224.4 MB, .deb 160.3 MB, .rpm 160.5 MB'
          }
        ],
        note: '출처에는 RAM이나 디스크 수치가 없으며, Ollama 모델에는 그 크기에 맞는 "적합한 하드웨어"가 필요하다고 되어 있습니다. 다운로드 페이지에 따르면 Linux에서는 음성 입력, 절전 방지, 데스크톱 앱 제어를 쓸 수 없습니다. 모델 사용료는 제공업체가 청구하며 Kruvo 요금제와는 별도입니다.'
      },
      pricing: {
        id: 'pricing',
        title: '요금',
        content: [
          '**Free 요금제는 €0이며 로컬 앱 전체 기능을 포함합니다. Pro·Team·Enterprise는 문의로 협의하는 서비스 등급입니다.**'
        ],
        columns: [
          '요금제',
          '가격'
        ],
        rows: [
          {
            '요금제': 'Free',
            '가격': '€0, Kruvo 계정 불필요'
          },
          {
            '요금제': 'Pro',
            '가격': '월 €15 또는 연 €144'
          },
          {
            '요금제': 'Team',
            '가격': '사용자당 월 €29, 최소 3명'
          },
          {
            '요금제': 'Enterprise',
            '가격': '맞춤, 연간 계약'
          }
        ],
        note: '2026년 12월 22일에 요금 페이지에서 읽었으며, 가격은 사이트 표시대로 유로입니다. 페이지에 따르면 로컬 앱 기능은 네 요금제 모두 같고, 유료 등급은 관리형 연결과 팀 라이선스를 다루며, 셀프서비스 결제나 체험 약속은 없습니다. Kruvo에는 제공업체 크레딧이 포함되어 있지 않습니다.'
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 항목은 모두 제작사의 페이지 또는 릴리스 노트에서 가져왔습니다.**'
        ],
        items: [
          '**승인 규칙과 감사.** 권한 정책, 상시 규칙, 어떤 모드에서도 낮출 수 없는 하드 플로어, 비밀 정보를 가리는 로컬 감사 기록.',
          '**모델.** OpenAI, Anthropic, Gemini, Mistral, DeepSeek, Kimi, Qwen, xAI 또는 Ollama.',
          '**커넥터.** GitHub, Slack, Gmail, Outlook, 캘린더, Notion, Jira, Linear, HubSpot, MCP를 수동으로 설정하며, PaxHelm과 Talqivo는 MCP로 연결합니다.',
          '**컴퓨터 사용.** Kruvo 전용 프로필 또는 확장 프로그램을 통한 Chrome·Edge, 그리고 허용한 Windows 앱에서의 감독 하 작업이며, 일시정지·직접 제어·중지 컨트롤이 있습니다.',
          '**원격 요청과 자동화.** Telegram 또는 Slack을 통한 요청과 해당되는 승인, 그리고 스스로 승인하거나 브라우저 도구를 쓸 수 없는 예약 로컬 자동화.',
          '**팀과 여러 컴퓨터.** 0.3.16부터 컴퓨터 한 대에 여러 동료, 최대 4단계 관리자가 있는 팀, 같은 계정으로 로그인한 컴퓨터에 단계를 배정하는 계획이 있습니다. 각 계획과 다른 컴퓨터로 보내는 각 항목은 승인한 뒤에만 실행됩니다.',
          '**작업 정리.** 프로젝트, 작업 목록, 로컬 메모리, 내장 로컬 동료.',
          '**업데이트.** 데스크톱 업데이터가 검증하는 서명된 업데이트 패키지.'
        ]
      },
      privacy: {
        id: 'privacy',
        title: '개인정보 보호와 데이터 흐름',
        content: [
          '**개인정보 처리방침(최종 갱신 2026년 10월 3일)에 따르면 대화, 감사 기록, 커넥터 토큰, 모델 키는 사용자의 컴퓨터에 남고 결과물은 선택한 작업 공간에 저장됩니다.** Kruvo 서비스로 전송되는 것은 세 가지입니다. 업데이트 확인을 위한 표준 HTTP 데이터, 유료 요금제 검증을 위한 라이선스 ID·요금제·앱 버전, 그리고 텔레메트리를 켠 경우에만 보내는 내용 없는 제품 이벤트입니다.',
          '호스팅 모델과 연결된 서비스는 요청에 필요한 데이터를 받으며, 브라우저 작업 중 찍은 스크린샷은 모델 제공업체로 전송됩니다. 선택 사항인 Slack·GitHub 릴레이를 쓰면 Kruvo Cloud가 전송 중인 메시지 내용을 처리하고 계정·요금제·청구 상태와 중개된 OAuth 토큰을 저장합니다. 로컬 대화, 파일, 모델 키는 자동으로 업로드되지 않습니다. PromptQuorum은 2026년 12월 22일에 이 방침을 읽었습니다. 방침은 0.3.16 버전보다 앞선 것이며, 홈페이지는 컴퓨터 사이의 작업에서 단계와 결과가 Kruvo Cloud 릴레이를 거친다고 설명하고, 확장 프로그램 페이지는 스크린샷이 가려지지 않는다고 설명합니다.'
        ],
        callouts: [
          {
            type: 'note',
            text: '제작사의 주장입니다. PromptQuorum은 앱과 네트워크 트래픽을 감사하지 않았습니다.'
          }
        ]
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**직접 API 키나 Ollama를 가진 Windows·Mac·Linux 사용자**로, 파일과 연결된 도구에서 일하는 에이전트를 원하는 분.',
          '**작업 전에 승인하고 싶은 분**으로, 로컬 감사 기록도 원하는 분.',
          '**무료로 로컬에서 시작하고 싶은 분**으로, Kruvo 계정을 만들고 싶지 않은 분.'
        ]
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '출처가 밝히지 않은 사항',
        items: [
          '**실제 품질과 속도.** PromptQuorum은 Kruvo를 실행하지 않았고, 출처에도 벤치마크가 없습니다.',
          '**코드와 라이선스.** 소스가 비공개이고 릴리스 저장소에 라이선스도 표시되어 있지 않아 코드를 확인할 수 없습니다. 이용 약관은 소프트웨어가 "owned or licensed by Kruvo unless an included component states otherwise in its accompanying license"라고 밝힙니다.',
          '**개인정보 주장.** 로컬 저장과 텔레메트리에 대한 설명은 네트워크 트래픽과 대조하지 않았습니다.',
          '**컴퓨터 간 팀.** 0.3.16 노트는 운영 릴레이를 거친 두 컴퓨터의 실제 실행이 아직 인증되지 않았다고 밝힙니다. PromptQuorum은 팀 기능도 릴레이도 테스트하지 않았습니다.',
          '**회사 정보.** Kruvo의 개인정보 처리방침과 이용 약관은 법인명, 주소, 국가를 밝히지 않습니다. Kruvo 푸터에는 "Part of BexoCORP"라고 되어 있고, bexocorp.com은 팀이 포르투갈 포르투에 있다고 밝히지만 법인명은 밝히지 않습니다.',
          '**iPhone과 iPad.** 0.3.13 노트는 TestFlight의 iPhone/iPad 앱과의 호환성을 언급하지만, 읽은 웹사이트 페이지에는 모바일 앱에 대한 언급이 없고 PromptQuorum도 테스트하지 않았습니다.'
        ]
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '핵심 차이'
        ],
        rows: [
          {
            '앱': '[Coil](/ko/power-local-llm/coil-review)',
            '플랫폼': 'Mac',
            '가격 / 라이선스': '₩25,000 / 비공개 소스',
            '핵심 차이': '기기 안의 라우터·워커 모델에 승인 방식의 폴더 도구를 결합'
          },
          {
            '앱': '[Open Interpreter](/ko/power-local-llm/open-interpreter-review)',
            '플랫폼': 'macOS, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '핵심 차이': '로컬 LLM이 컴퓨터를 제어하고 코드를 실행하게 하는 오픈 소스 에이전트'
          },
          {
            '앱': '[Agent Zero](/ko/power-local-llm/agent-zero-review)',
            '플랫폼': 'macOS, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '코딩 능력을 갖춘 최소 구성의 오픈 소스 자율 에이전트'
          },
          {
            '앱': '[OpenWork](/ko/power-local-llm/openwork-review)',
            '플랫폼': 'macOS, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT (데스크톱 앱)',
            '핵심 차이': 'AI 에이전트가 내 파일에서 작업하는 오픈 소스 데스크톱 앱'
          },
          {
            '앱': '[Rowboat](/ko/power-local-llm/rowboat-review)',
            '플랫폼': 'macOS, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '핵심 차이': '로컬 Markdown 지식 그래프를 유지하는 오픈 소스 AI 동료'
          }
        ],
        note: '경쟁 제품 정보는 자주 바뀝니다. 각 앱의 최신 가격·라이선스·플랫폼은 해당 앱의 목록에서 확인하십시오.'
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Kruvo는 오프라인에서 쓸 수 있나요?',
            a: '기본적으로는 쓸 수 없습니다. 모델이 필요하고, API 키를 쓰면 요청이 해당 제공업체로 전송됩니다. Ollama로 로컬 모델을 실행하면 모델 요청은 내 컴퓨터에 머물지만, 커넥터와 업데이트 확인은 여전히 네트워크를 사용합니다.'
          },
          {
            q: 'Kruvo가 묻지 않고 행동할 수 있나요?',
            a: '제작사에 따르면 하드 플로어 작업에는 사람의 승인이 필요하며, 민감하다고 분류된 컴퓨터 작업은 어떤 모드에서든 데스크톱 앱에서 승인해야 합니다. 그 밖의 도구는 사용자가 정한 권한 정책과 상시 규칙을 따릅니다.'
          },
          {
            q: '현재 버전은 무엇인가요?',
            a: '다운로드 페이지, 변경 내역, 홈페이지, GitHub의 "Latest" 릴리스가 모두 0.3.16(2026년 11월 13일, Linux 파일은 11월 14일 추가)으로 표기합니다. 사이트의 스크린샷과 컴퓨터 사용 가이드는 0.3.4 앱을 가리키므로, 설치하는 빌드의 릴리스 노트를 확인하십시오.'
          },
          {
            q: 'Kruvo는 Linux에서 실행되나요?',
            a: '다운로드 페이지에 따르면 0.3.16에는 x86_64용 AppImage, .deb, .rpm 패키지가 있으며 glibc 2.35 이상과 WebKitGTK 4.1이 필요합니다. 음성 입력, 절전 방지, 데스크톱 앱 제어는 쓸 수 없습니다. 패키지에는 GPG 서명이 없어 페이지는 SHA-256 체크섬을 검증하라고 안내합니다. PromptQuorum은 설치하지 않았습니다.'
          },
          {
            q: '여러 컴퓨터가 함께 작업할 수 있나요?',
            a: '제작사에 따르면 0.3.16부터 같은 Kruvo 계정으로 로그인한 컴퓨터가 다른 컴퓨터의 동료에게 단계를 배정하는 계획을 공유할 수 있으며, 단계와 결과는 Kruvo Cloud 릴레이를 거칩니다. 각 계획은 승인한 뒤에만 실행됩니다. 릴리스 노트는 운영 릴레이를 거친 두 컴퓨터의 실제 실행이 아직 인증되지 않았다고 밝힙니다.'
          },
          {
            q: 'Kruvo는 무료인가요?',
            a: '요금 페이지에 따르면 로컬 앱은 Free 요금제에서 무료이며 기능은 네 요금제 모두 같습니다. Pro, Team, Enterprise는 문의로 협의하는 서비스 등급입니다(유로 표시 가격은 요금 항목 참조). 모델 사용료는 제공업체가 별도로 청구하거나 Ollama로 실행합니다.'
          },
          {
            q: 'iPhone 앱이 있나요?',
            a: '0.3.13 노트는 이 빌드가 TestFlight의 iPhone/iPad 앱과 호환된다고 밝히지만, 2026년 12월 22일에 읽은 웹사이트 페이지에는 모바일 앱이 언급되어 있지 않습니다(스크린샷 설명에는 "not a mobile app"이라고 되어 있습니다). PromptQuorum은 TestFlight 앱을 테스트하지 않았습니다.'
          }
        ]
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Kruvo는 제작사에 따르면 대화, 키, 감사 기록을 내 컴퓨터에 두고, 선택한 폴더에서 작업하며, 민감한 작업 전에 묻는 무료로 시작할 수 있는 데스크톱 에이전트로, 직접 마련한 API 키 또는 Ollama로 작동합니다. 제작사의 최근 업데이트는 2026년 11월 14일(Linux 패키지와 동료 팀이 추가된 0.3.16 버전)이며, SHA-256 체크섬과 2026년 10월 3일자 개인정보 처리방침이 공개되어 있습니다. 반면 비공개 소스이고, 설치 파일에는 코드 서명·공증·GPG 서명이 없으며, 릴리스 이력은 2026년 9월 18일에야 시작되었고, 개인정보 처리방침은 컴퓨터 간 릴레이보다 앞선 것이며, Kruvo 페이지는 법인명도 국가도 밝히지 않고, 동작과 개인정보에 관한 모든 설명은 제작사의 것입니다. 에이전트에 승인 규칙을 두고 싶은 Windows·Mac·Linux 사용자에게 맞으며, 공개된 코드를 원하는 독자는 [Open Interpreter](/ko/power-local-llm/open-interpreter-review), [Agent Zero](/ko/power-local-llm/agent-zero-review), [OpenWork](/ko/power-local-llm/openwork-review)와 비교할 수 있습니다.'
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Kruvo 공식 웹사이트](https://kruvo.ai) — 홈, 다운로드, 요금, 문서, 보안, 확장 프로그램, 발전 과정, 활용 사례 페이지(2026년 12월 22일에 읽음).',
          '[Kruvo 변경 내역](https://kruvo.ai/changelog), [개인정보 처리방침](https://kruvo.ai/privacy), [이용 약관](https://kruvo.ai/terms) — 0.3.16까지의 릴리스 노트, 데이터 처리, 클라우드 릴레이, 라이선스 문구(2026년 12월 22일에 읽음).',
          '[GitHub의 Kruvo 릴리스](https://github.com/pvaz/kruvo-releases/releases) — 0.3.0부터 0.3.16까지의 공개일, 파일, 노트와 소스가 비공개라는 설명(2026년 12월 22일에 읽음).',
          '[BexoCORP](https://bexocorp.com) — Kruvo 푸터에 표시된 모회사로, 팀이 포르투갈 포르투에 있다고 밝힙니다(2026년 12월 22일에 읽음).'
        ]
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Coil 리뷰](/ko/power-local-llm/coil-review) — 기기 안 모델과 라우팅 영수증을 갖춘 Mac용 에이전트 하니스.',
          '[Open Interpreter 리뷰](/ko/power-local-llm/open-interpreter-review) — 컴퓨터에서 코드를 실행하는 오픈 소스 에이전트.',
          '[Agent Zero 리뷰](/ko/power-local-llm/agent-zero-review) — 코딩 능력을 갖춘 최소 구성의 자율 에이전트.',
          '[코드·개발용 로컬 LLM 비교](/ko/power-local-llm/local-llm-code-development-compared) — 코딩·에이전트 도구 카테고리 비교.',
          '[OpenWork 리뷰](/ko/power-local-llm/openwork-review) — AI 에이전트가 내 파일에서 작업하는 오픈 소스 데스크톱 앱.',
          '[Rowboat 리뷰](/ko/power-local-llm/rowboat-review) — 로컬 지식 그래프를 유지하는 오픈 소스 AI 동료.'
        ]
      }
    }
  },
}
