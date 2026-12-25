// Kun Review: noncommercial license, local-model support and data flow (FeatureAppPost)
// Slug: kun-review
// Companion to: opencode-review, goose-review, atomic-bot-review, hermes-desktop-review
// Sources (all read 2026-12-25, no hands-on testing): kun-agent.com (home, privacy policy /privacy/en updated 2026-10-17), the
// KunAgent/Kun GitHub repository (README, LICENSE = PolyForm Noncommercial 1.0.0, release v0.4.11 published 2026-12-19 with notes and
// asset list, docs/local-model-gateway.md, docs/local-speech-models.md, open issues). No price page or paid plan found. The privacy policy
// names only "Kun project maintainers" as operator: no HQ country, no flag. Free app, no currency figures, so no currency localisation.
// geo-translation: APPLIED (8 locales). ja/ko local example: none found.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://www.kun-agent.com',
    nugget: {
      angle: 'noncommercial license',
      fact: 'The license is PolyForm Noncommercial 1.0.0: commercial use, hosted services and integration into commercial products need separate written permission from the author.',
      sourceUrl: 'https://github.com/KunAgent/Kun/blob/master/LICENSE',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Kun Review: What a Noncommercial License Means at Work',
    seoTitle: 'Kun Review: Noncommercial License Limits Work Use',
    intro: 'Kun is a desktop AI workbench for macOS, Windows and Linux that, per its maker, puts coding, document work and agent chats on one local runtime. This review reflects its GitHub README, license, release notes and privacy policy read on 25 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'Kun, a desktop AI workbench that works with Ollama and LM Studio, has a noncommercial license: work use needs written permission. Platforms and privacy.',
    twitterDescription: 'Kun, a desktop AI workbench that works with Ollama and LM Studio, has a noncommercial license: work use needs written permission. Platforms and privacy.',
    audience: 'People who want to know whether Kun can run local models, what its noncommercial license allows, what leaves the machine, and which claims the sources leave unconfirmed.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kun review',
    targetKeywords: [
      'kun review',
      'kun agent',
      'kun ai workbench',
      'kun-agent.com',
      'kun noncommercial license',
      'kun ollama lm studio',
      'kun desktop ai agent',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**Kun (version 0.4.11, released 19 December 2026) is a desktop AI workbench with a public download and no listed price, and it can use local models through Ollama or LM Studio.** Its PolyForm Noncommercial license is the main limit, and every behavior described here is the project’s own statement.',
    quickAnswerTop: {
      en: {
        question: 'Can I use Kun at work?',
        answer: 'Not by default. The license allows noncommercial use only, so work use needs written permission from the copyright holder. Companies that want to use it internally can ask for a free written authorization by email.',
        bullets: [
          'Installers exist for macOS, Windows and Linux on GitHub Releases.',
          'It connects to local servers such as Ollama and LM Studio, or to cloud providers with your own keys.',
          'Per the README, threads and notes are kept as local files.',
          'Voice, remote control and phone features are optional extras.',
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
        label: 'Before You Install Kun',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Kun?',
        anchor: 'what-is-kun',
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
            text: 'Kun is a desktop app that runs coding, document and agent work on one local runtime and can use local or cloud models.',
          },
          {
            type: 'plain-terms',
            text: 'You install one app, connect a model such as Ollama or a cloud API key, and work in projects with agents that ask permission before acting, according to the project.',
          },
        ],
        items: [
          'Maintenance: version 0.4.11 was published on 19 December 2026, the latest of six releases since 23 November, and the repository dates from 21 May 2026; no stale-project warning applies.',
          'Runtime: the desktop app and the terminal TUI attach to one local runtime started with `kun serve`.',
          'Models: local servers (Ollama, LM Studio) or cloud providers and subscriptions you connect yourself.',
          'Maker: the privacy policy names the operator only as “Kun project maintainers”, with no company address or country.',
          'Basis: README, release notes and privacy policy, read on 25 December 2026, with no hands-on testing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or benchmarked Kun. Speed, quality and privacy statements below are the project’s own.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Kun',
        content: '**Kun’s license is noncommercial, and a cloud model sends your prompts to the provider you pick, so check both before using it for work.**',
        items: [
          'What the website does not lead with: the [license](https://github.com/KunAgent/Kun/blob/master/LICENSE) is PolyForm Noncommercial 1.0.0, so commercial use, hosted services and integration into commercial products need separate written permission, and companies may ask by email for a free internal-use authorization.',
          'Known limit: the KunDive voice screen assistant is available on macOS and Windows only, and the [0.4.11 release notes](https://github.com/KunAgent/Kun/releases/tag/v0.4.11) say standard builds open only its read-only guide and walkthrough modes.',
          'Be careful: per the README, a cloud model receives the context of each request, and Kun’s [privacy policy](https://www.kun-agent.com/privacy/en) names the official DeepSeek API as an example of a provider that processes data in China.',
          'Alternatives: [OpenCode](/power-local-llm/opencode-review) under MIT, [Goose](/power-local-llm/goose-review) under Apache-2.0 or [Hermes Desktop](/power-local-llm/hermes-desktop-review).',
          'What this page adds: license, local-model and data-flow facts in one place.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Kun.',
      },
      overview: {
        id: 'what-is-kun',
        title: 'What Is Kun?',
        content: [
          '**Kun is a cross-platform desktop app backed by one local runtime that shares threads, approvals, memory and model setup between its desktop views and a terminal TUI.** Per the README, Code holds projects with a terminal, Git worktrees and diffs; Work holds Markdown, Office files, papers and LaTeX; and Notebook opens Jupyter files on Google Colab or local servers.',
          'The project is published on GitHub as [KunAgent/Kun](https://github.com/KunAgent/Kun) and on [kun-agent.com](https://www.kun-agent.com), whose home page shows Chinese text first with an English summary. The README and release notes also exist in English. The license notice names “xingyu” as copyright holder, while the privacy policy lists “Kun project maintainers” as operator.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Kun is downloaded from GitHub Releases, with one installer per operating system.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Mac, Apple Silicon',
            'How to get it': '[Kun-0.4.11-mac-arm64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-mac-arm64.dmg)',
          },
          {
            Option: 'Mac, Intel',
            'How to get it': '[Kun-0.4.11-mac-x64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-mac-x64.dmg)',
          },
          {
            Option: 'Windows (x64)',
            'How to get it': '[Kun-0.4.11-win-x64.exe](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-win-x64.exe)',
          },
          {
            Option: 'Linux (x86-64)',
            'How to get it': '[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-x86_64.AppImage) or [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-amd64.deb)',
          },
          {
            Option: 'Linux (ARM64)',
            'How to get it': '[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-arm64.AppImage) or [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-arm64.deb)',
          },
          {
            Option: 'Website',
            'How to get it': '[kun-agent.com](https://www.kun-agent.com)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[kun-agent.com/privacy/en](https://www.kun-agent.com/privacy/en)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/KunAgent/Kun](https://github.com/KunAgent/Kun)',
          },
        ],
        note: 'Version reviewed: 0.4.11, published on 19 December 2026 per the GitHub release page, which is the latest upstream update at the time of checking. The installers are about 257 to 330 MB per the release asset sizes; models are downloaded separately. No price page or paid plan was found; PromptQuorum did not download or run the installers.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        content: [
          '**The sources publish no minimum RAM or disk figure; what you need depends mostly on the model you connect.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'macOS (Apple Silicon and Intel), Windows x64, Linux x86-64 and ARM64',
          },
          {
            Item: 'Local models',
            'What the sources say': 'Ollama, LM Studio or another local server',
          },
          {
            Item: 'Cloud models',
            'What the sources say': 'Your own API keys, subscriptions or installed agents',
          },
          {
            Item: 'Node.js',
            'What the sources say': 'Only to run from source (22.19 or newer)',
          },
          {
            Item: 'Voice assistant',
            'What the sources say': 'KunDive: macOS and Windows only',
          },
          {
            Item: 'Read-aloud',
            'What the sources say': 'Local voice files download on first use',
          },
        ],
        note: 'No hardware minimum is published, so speed on your computer is unknown.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the README or the project’s docs; none has been tested.**',
        ],
        items: [
          '**Code and Design.** Projects with a terminal, Git worktrees, diffs and a Design canvas for UI prototypes.',
          '**Work and papers.** Markdown and Office files, a PDF paper library and LaTeX projects with local latexmk or an on-demand TinyTeX toolchain.',
          '**Agents.** Personal agents and external ones such as Claude Code, Codex and OpenCode in the same chat; Autopilot merges changes locally only after checks and review, and never pushes them.',
          '**Models.** Presets for DeepSeek, OpenAI, Anthropic, Gemini, Ollama, LM Studio and others, plus a [local model gateway](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md) that gives other tools a stable endpoint.',
          '**Extensions.** MCP servers, Skills, scheduled tasks and runtime hooks.',
          '**Voice and remote.** Local Whisper dictation, local read-aloud, and paired phones or computer-to-computer remote desktop.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the README, Kun keeps threads, approvals, usage and daily notes on your machine as local logs and Markdown files, and with cloud models only the context of the active request leaves for the provider you chose.** Tool calls, workspace roots and remote desktop grants ask for permission first.',
          'Kun’s [privacy policy](https://www.kun-agent.com/privacy/en), last updated 17 October 2026, covers the website, account service and phone app. Sign-in uses Supabase and Cloudflare, Google sign-in requests only basic identity, email and profile, and the site runs Cloudflare Web Analytics. The remote-control relay is hosted by Cloudflare and uses TLS but not yet end-to-end encryption.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maintainers’ statements, not audit results. PromptQuorum has not read the source code in depth or inspected network traffic.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Individuals and students** who want one desktop workbench for code, documents and agent chats and can use it noncommercially.',
          '**People who run Ollama or LM Studio** and want an agent app on top of a local model.',
          '**Users of several coding agents** who want them in one chat with shared approvals.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Quality and speed.** The project publishes no benchmark and PromptQuorum ran no tasks.',
          '**Privacy statements.** The local-first and permission claims were not checked against the code or network traffic.',
          '**Hardware needs.** No minimum RAM, disk or GPU is published.',
          '**Maturity.** The repository is seven months old with fast releases; one user-reported issue was open at the time of reading.',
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
            App: '[OpenCode](/power-local-llm/opencode-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free core / MIT',
            'Key difference': 'Terminal-first coding agent with many providers, including local models',
          },
          {
            App: '[Goose](/power-local-llm/goose-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Local-first agent for coding and automation, governed by the Linux Foundation',
          },
          {
            App: '[Atomic Bot](/power-local-llm/atomic-bot-review)',
            Platforms: 'Mac, Windows',
            'Price / license': 'Free local use (PolyForm Noncommercial) / paid hosted plans',
            'Key difference': 'Desktop and cloud coworker on the OpenClaw stack',
          },
          {
            App: '[Hermes Desktop](/power-local-llm/hermes-desktop-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Community desktop app for Hermes Agent with local servers or cloud providers',
          },
        ],
        note: 'Competitor details change often; confirm each app’s current price, license and platforms on its own listing. None was tested against Kun.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can my company use Kun?',
            a: 'The license text offers companies a free written internal-use authorization on request by email; it does not cover hosted services or resale. This is not legal advice.',
          },
          {
            q: 'Does Kun work without internet?',
            a: 'The README says you can point Kun at a local server such as Ollama, and the docs say read-aloud voices are fetched on first use. PromptQuorum has not tested Kun with the network off.',
          },
          {
            q: 'Is Kun open source?',
            a: 'The code is public, but the PolyForm Noncommercial license limits commercial use, which open-source licenses do not, so it is better described as source-available.',
          },
          {
            q: 'Who makes Kun?',
            a: 'The privacy policy names “Kun project maintainers” and the license notice names “xingyu”; no company address, imprint or country is given, so the directory shows no headquarters flag.',
          },
          {
            q: 'What is the latest version of Kun?',
            a: 'The latest release on GitHub is [v0.4.11](https://github.com/KunAgent/Kun/releases/tag/v0.4.11), published on 19 December 2026. Checked on 25 December 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Kun is a fast-moving desktop workbench that, per its README, combines code, documents and agent chats on one local runtime and supports local servers. Against that, its noncommercial license needs written permission for work use, no hardware requirements are published, the site leads in Chinese, and none of its privacy, permission or speed claims was tested here. Read the license first; then try it on a non-sensitive project with a local model.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Kun website](https://www.kun-agent.com) — product summary, checked 25 December 2026.',
          '[Kun on GitHub](https://github.com/KunAgent/Kun) — README, release v0.4.11 and installer list.',
          '[Kun license](https://github.com/KunAgent/Kun/blob/master/LICENSE) — PolyForm Noncommercial 1.0.0 with the maker’s notice.',
          '[Kun privacy policy](https://www.kun-agent.com/privacy/en) — last updated 17 October 2026.',
          '[Local model gateway guide](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md) — what the gateway exports.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[OpenCode Review](/power-local-llm/opencode-review) — an open-source terminal coding agent with many providers.',
          '[Goose Review](/power-local-llm/goose-review) — a local-first agent for coding and automation.',
          '[Atomic Bot Review](/power-local-llm/atomic-bot-review) — a desktop and cloud AI coworker with the same PolyForm Noncommercial license for its desktop app.',
          '[Hermes Desktop Review](/power-local-llm/hermes-desktop-review) — a community desktop app for Hermes Agent.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Kun Review: What a Noncommercial License Means at Work',
      description: 'Kun review: desktop AI workbench for code, documents and agent chats with local-model support. License terms, platforms, data flow and unverified claims.',
      url: 'https://www.promptquorum.com/power-local-llm/kun-review',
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
        audienceType: 'People evaluating a desktop AI workbench that can use local models',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Kun',
          url: 'https://www.kun-agent.com',
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'macOS, Windows, Linux',
          softwareVersion: '0.4.11',
          license: 'https://polyformproject.org/licenses/noncommercial/1.0.0',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/kun-review',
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
          name: 'Kun Review',
          item: 'https://www.promptquorum.com/power-local-llm/kun-review',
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
    title: 'Kun-Rezension: Nichtkommerzielle Lizenz begrenzt die Nutzung im Beruf',
    seoTitle: 'Kun-Rezension: Nur nichtkommerzielle Nutzung erlaubt',
    intro: 'Kun ist ein KI-Arbeitsplatz für macOS, Windows und Linux, der laut Hersteller Programmieren, Dokumentenarbeit und Agenten-Chats in einer lokalen Laufzeit bündelt. Diese Rezension gibt README, Lizenz, Release-Notizen und Datenschutzerklärung wieder, gelesen am 25. Dezember 2026; PromptQuorum hat Kun weder installiert noch ausgeführt.',
    metaDescription: 'Kun, ein Desktop-KI-Arbeitsplatz mit Ollama und LM Studio, hat eine nichtkommerzielle Lizenz: Beruflich nur mit Erlaubnis. Plattformen, Datenschutz.',
    twitterDescription: 'Kun, ein Desktop-KI-Arbeitsplatz mit Ollama und LM Studio, hat eine nichtkommerzielle Lizenz: Beruflich nur mit Erlaubnis. Plattformen, Datenschutz.',
    audience: 'Menschen, die wissen möchten, ob Kun lokale Modelle nutzen kann, was die nichtkommerzielle Lizenz erlaubt, was den Rechner verlässt und welche Angaben die Quellen unbestätigt lassen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kun Rezension',
    targetKeywords: [
      'kun rezension',
      'kun agent',
      'kun ki arbeitsplatz',
      'kun-agent.com',
      'kun nichtkommerzielle lizenz',
      'kun ollama lm studio',
      'kun desktop ki agent',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**Kun (Version 0.4.11, veröffentlicht am 19. Dezember 2026) ist ein Desktop-KI-Arbeitsplatz mit öffentlichem Download und ohne genannten Preis, der lokale Modelle über Ollama oder LM Studio nutzen kann.** Die Lizenz PolyForm Noncommercial ist die wichtigste Grenze, und alle hier beschriebenen Verhaltensweisen sind Aussagen des Projekts selbst.',
    quickAnswerTop: {
      de: {
        question: 'Darf ich Kun beruflich nutzen?',
        answer: 'Standardmäßig nicht. Die Lizenz erlaubt nur nichtkommerzielle Nutzung, daher braucht der berufliche Einsatz eine schriftliche Genehmigung des Rechteinhabers. Unternehmen, die Kun intern einsetzen möchten, können per E-Mail eine kostenlose schriftliche Genehmigung erbitten.',
        bullets: [
          'Installer für macOS, Windows und Linux liegen bei GitHub Releases.',
          'Kun verbindet sich mit lokalen Servern wie Ollama und LM Studio oder mit Cloud-Anbietern über eigene Schlüssel.',
          'Laut README liegen Threads und Notizen als lokale Dateien vor.',
          'Sprache, Fernsteuerung und Smartphone-Funktionen sind optionale Extras.',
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
        label: 'Bevor Sie Kun installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Kun?',
        anchor: 'what-is-kun',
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
            text: 'Kun ist eine Desktop-App, die Programmier-, Dokumenten- und Agentenarbeit in einer lokalen Laufzeit ausführt und lokale oder Cloud-Modelle nutzen kann.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren eine App, verbinden ein Modell wie Ollama oder einen Cloud-API-Schlüssel und arbeiten in Projekten mit Agenten, die laut Projekt vor Aktionen um Erlaubnis fragen.',
          },
        ],
        items: [
          'Pflege: Version 0.4.11 erschien am 19. Dezember 2026 als jüngste von sechs Veröffentlichungen seit dem 23. November, und das Repository stammt vom 21. Mai 2026; eine Warnung vor einem veralteten Projekt gilt nicht.',
          'Laufzeit: Desktop-App und Terminal-TUI nutzen dieselbe lokale Laufzeit, die mit `kun serve` startet.',
          'Modelle: lokale Server (Ollama, LM Studio) oder Cloud-Anbieter und Abos, die Sie selbst verbinden.',
          'Hersteller: Die Datenschutzerklärung nennt als Betreiber nur „Kun project maintainers“, ohne Firmenadresse oder Land.',
          'Grundlage: README, Release-Notizen und Datenschutzerklärung, gelesen am 25. Dezember 2026, ohne eigenen Praxistest.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Kun weder installiert noch ausgeführt oder gemessen. Aussagen zu Geschwindigkeit, Qualität und Datenschutz unten sind die des Projekts.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Kun installieren',
        content: '**Die Lizenz von Kun ist nichtkommerziell, und ein Cloud-Modell erhält Ihre Eingaben beim gewählten Anbieter. Prüfen Sie beides, bevor Sie Kun beruflich einsetzen.**',
        items: [
          'Was die Website nicht in den Vordergrund stellt: Die [Lizenz](https://github.com/KunAgent/Kun/blob/master/LICENSE) ist PolyForm Noncommercial 1.0.0; kommerzielle Nutzung, gehostete Dienste und die Einbindung in kommerzielle Produkte brauchen daher eine gesonderte schriftliche Genehmigung, und Unternehmen können per E-Mail eine kostenlose Genehmigung für den internen Gebrauch erbitten.',
          'Bekannte Grenze: Der Sprach-Bildschirmassistent KunDive gibt es nur für macOS und Windows, und laut den [Release-Notizen zu 0.4.11](https://github.com/KunAgent/Kun/releases/tag/v0.4.11) öffnen Standard-Builds nur seine schreibgeschützten Anleitungs- und Walkthrough-Modi.',
          'Vorsicht: Laut README erhält ein Cloud-Modell den Kontext jeder Anfrage, und die [Datenschutzerklärung](https://www.kun-agent.com/privacy/en) von Kun nennt die offizielle DeepSeek-API als Beispiel für einen Anbieter, der Daten in China verarbeitet.',
          'Alternativen: [OpenCode](/de/power-local-llm/opencode-review) unter MIT, [Goose](/de/power-local-llm/goose-review) unter Apache-2.0 oder [Hermes Desktop](/de/power-local-llm/hermes-desktop-review).',
          'Was diese Seite ergänzt: Lizenz-, Lokalmodell- und Datenfluss-Fakten an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Kun nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-kun',
        title: 'Was ist Kun?',
        content: [
          '**Kun ist eine plattformübergreifende Desktop-App mit einer lokalen Laufzeit, die Threads, Freigaben, Gedächtnis und Modelleinrichtung zwischen den Desktop-Ansichten und einer Terminal-TUI teilt.** Laut README enthält Code Projekte mit Terminal, Git-Worktrees und Diffs, Work Markdown, Office-Dateien, Fachartikel und LaTeX, und Notebook öffnet Jupyter-Dateien auf Google Colab oder lokalen Servern.',
          'Das Projekt liegt bei GitHub als [KunAgent/Kun](https://github.com/KunAgent/Kun) und auf [kun-agent.com](https://www.kun-agent.com), dessen Startseite zuerst chinesischen Text mit einer englischen Zusammenfassung zeigt. README und Release-Notizen gibt es auch auf Englisch. Der Lizenzvermerk nennt „xingyu“ als Rechteinhaber, die Datenschutzerklärung „Kun project maintainers“ als Betreiber.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Kun wird über GitHub Releases geladen, mit einem Installer pro Betriebssystem.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Mac, Apple Silicon',
            'So erhalten Sie es': '[Kun-0.4.11-mac-arm64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-mac-arm64.dmg)',
          },
          {
            Option: 'Mac, Intel',
            'So erhalten Sie es': '[Kun-0.4.11-mac-x64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-mac-x64.dmg)',
          },
          {
            Option: 'Windows (x64)',
            'So erhalten Sie es': '[Kun-0.4.11-win-x64.exe](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-win-x64.exe)',
          },
          {
            Option: 'Linux (x86-64)',
            'So erhalten Sie es': '[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-x86_64.AppImage) oder [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-amd64.deb)',
          },
          {
            Option: 'Linux (ARM64)',
            'So erhalten Sie es': '[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-arm64.AppImage) oder [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-arm64.deb)',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[kun-agent.com](https://www.kun-agent.com)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[kun-agent.com/privacy/en](https://www.kun-agent.com/privacy/en)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[github.com/KunAgent/Kun](https://github.com/KunAgent/Kun)',
          },
        ],
        note: 'Geprüfte Version: 0.4.11, laut GitHub-Release-Seite am 19. Dezember 2026 veröffentlicht und damit das neueste Upstream-Update zum Prüfzeitpunkt. Die Installer sind laut den Größen der Release-Dateien etwa 257 bis 330 MB groß; Modelle werden separat geladen. Eine Preisseite oder ein kostenpflichtiger Tarif wurde nicht gefunden; PromptQuorum hat die Installer weder heruntergeladen noch ausgeführt.',
      },
      requirements: {
        id: 'requirements',
        title: 'Das brauchen Sie',
        content: [
          '**Die Quellen nennen weder Mindest-RAM noch Speicherplatz; der Bedarf hängt vor allem vom angebundenen Modell ab.**',
        ],
        columns: [
          'Punkt',
          'Das sagen die Quellen',
        ],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Das sagen die Quellen': 'macOS (Apple Silicon und Intel), Windows x64, Linux x86-64 und ARM64',
          },
          {
            Punkt: 'Lokale Modelle',
            'Das sagen die Quellen': 'Ollama, LM Studio oder ein anderer lokaler Server',
          },
          {
            Punkt: 'Cloud-Modelle',
            'Das sagen die Quellen': 'Eigene API-Schlüssel, Abos oder installierte Agenten',
          },
          {
            Punkt: 'Node.js',
            'Das sagen die Quellen': 'Nur zum Start aus dem Quellcode (22.19 oder neuer)',
          },
          {
            Punkt: 'Sprachassistent',
            'Das sagen die Quellen': 'KunDive: nur macOS und Windows',
          },
          {
            Punkt: 'Vorlesen',
            'Das sagen die Quellen': 'Lokale Sprachdateien werden bei der ersten Nutzung geladen',
          },
        ],
        note: 'Es gibt keine veröffentlichte Hardware-Untergrenze, daher ist die Geschwindigkeit auf Ihrem Rechner unbekannt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle folgenden Punkte stammen aus der README oder den Projektdokumenten; keiner wurde getestet.**',
        ],
        items: [
          '**Code und Design.** Projekte mit Terminal, Git-Worktrees, Diffs und einer Design-Leinwand für UI-Prototypen.',
          '**Work und Fachartikel.** Markdown- und Office-Dateien, eine PDF-Bibliothek für Fachartikel und LaTeX-Projekte mit lokalem latexmk oder einer bei Bedarf geladenen TinyTeX-Umgebung.',
          '**Agenten.** Persönliche Agenten und externe wie Claude Code, Codex und OpenCode im selben Chat; Autopilot führt Änderungen erst nach Prüfungen und Review lokal zusammen und pusht nie.',
          '**Modelle.** Vorlagen für DeepSeek, OpenAI, Anthropic, Gemini, Ollama, LM Studio und weitere sowie ein [lokales Modell-Gateway](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md), das anderen Werkzeugen einen festen Endpunkt bietet.',
          '**Erweiterungen.** MCP-Server, Skills, geplante Aufgaben und Laufzeit-Hooks.',
          '**Sprache und Fernzugriff.** Lokale Whisper-Diktierfunktion, lokales Vorlesen sowie gekoppelte Smartphones oder Fernzugriff von Computer zu Computer.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut README hält Kun Threads, Freigaben, Nutzungsdaten und Tagesnotizen als lokale Protokolle und Markdown-Dateien auf Ihrem Rechner, und bei Cloud-Modellen verlässt nur der Kontext der aktiven Anfrage den Rechner in Richtung des gewählten Anbieters.** Werkzeugaufrufe, Arbeitsordner und Fernzugriffs-Freigaben fragen zuerst um Erlaubnis.',
          'Die [Datenschutzerklärung](https://www.kun-agent.com/privacy/en) von Kun, zuletzt aktualisiert am 17. Oktober 2026, gilt für Website, Kontodienst und Smartphone-App. Die Anmeldung nutzt Supabase und Cloudflare, die Google-Anmeldung fragt nur Basisidentität, E-Mail und Profil ab, und die Website setzt Cloudflare Web Analytics ein. Das Fernsteuerungs-Relay wird von Cloudflare gehostet und nutzt TLS, aber noch keine Ende-zu-Ende-Verschlüsselung.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen der Betreiber, keine Auditergebnisse. PromptQuorum hat den Quellcode nicht eingehend geprüft und keinen Netzwerkverkehr untersucht.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Privatpersonen und Studierende,** die einen Desktop-Arbeitsplatz für Code, Dokumente und Agenten-Chats suchen und ihn nichtkommerziell nutzen können.',
          '**Nutzer von Ollama oder LM Studio,** die eine Agenten-App auf einem lokalen Modell wünschen.',
          '**Anwender mehrerer Coding-Agenten,** die sie in einem Chat mit gemeinsamen Freigaben bündeln möchten.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Qualität und Geschwindigkeit.** Das Projekt veröffentlicht keinen Benchmark, und PromptQuorum hat keine Aufgaben ausgeführt.',
          '**Datenschutzaussagen.** Die Angaben zu lokaler Verarbeitung und Freigaben wurden nicht mit dem Code oder dem Netzwerkverkehr abgeglichen.',
          '**Hardware-Bedarf.** Mindest-RAM, Speicherplatz oder GPU werden nicht genannt.',
          '**Reife.** Das Repository ist sieben Monate alt und wird schnell veröffentlicht; zum Lesezeitpunkt war ein von Nutzern gemeldetes Problem offen.',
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
            App: '[OpenCode](/de/power-local-llm/opencode-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kern kostenlos / MIT',
            'Wichtigster Unterschied': 'Terminal-Coding-Agent mit vielen Anbietern, auch lokalen Modellen',
          },
          {
            App: '[Goose](/de/power-local-llm/goose-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'Lokaler Agent für Programmierung und Automatisierung, unter dem Dach der Linux Foundation',
          },
          {
            App: '[Atomic Bot](/de/power-local-llm/atomic-bot-review)',
            Plattformen: 'Mac, Windows',
            'Preis / Lizenz': 'Lokal kostenlos (PolyForm Noncommercial) / gehostete Tarife kostenpflichtig',
            'Wichtigster Unterschied': 'Desktop- und Cloud-Kollege auf Basis von OpenClaw',
          },
          {
            App: '[Hermes Desktop](/de/power-local-llm/hermes-desktop-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Community-Desktop-App für Hermes Agent mit lokalen Servern oder Cloud-Anbietern',
          },
        ],
        note: 'Angaben zu Wettbewerbern ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen auf der jeweiligen Seite. Keine der Apps wurde im Vergleich mit Kun getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Darf mein Unternehmen Kun nutzen?',
            a: 'Der Lizenztext bietet Unternehmen auf Anfrage per E-Mail eine kostenlose schriftliche Genehmigung für den internen Gebrauch an; gehostete Dienste und Weiterverkauf sind nicht abgedeckt. Das ist keine Rechtsberatung.',
          },
          {
            q: 'Funktioniert Kun ohne Internet?',
            a: 'Laut README können Sie Kun an einen lokalen Server wie Ollama anbinden, und laut Dokumentation werden Vorlese-Stimmen bei der ersten Nutzung geladen. PromptQuorum hat Kun nicht ohne Netzwerk getestet.',
          },
          {
            q: 'Ist Kun Open Source?',
            a: 'Der Code ist öffentlich, aber die Lizenz PolyForm Noncommercial schränkt die kommerzielle Nutzung ein, was Open-Source-Lizenzen nicht tun; „quelloffen mit Nutzungsbeschränkung“ trifft es besser.',
          },
          {
            q: 'Wer steht hinter Kun?',
            a: 'Die Datenschutzerklärung nennt „Kun project maintainers“, der Lizenzvermerk „xingyu“; Firmenadresse, Impressum oder Land werden nicht genannt, daher zeigt das Verzeichnis keine Länderflagge.',
          },
          {
            q: 'Welche Version von Kun ist aktuell?',
            a: 'Das neueste Release auf GitHub ist [v0.4.11](https://github.com/KunAgent/Kun/releases/tag/v0.4.11), veröffentlicht am 19. Dezember 2026. Geprüft am 25. Dezember 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Kun ist ein schnell weiterentwickelter Desktop-Arbeitsplatz, der laut README Code, Dokumente und Agenten-Chats in einer lokalen Laufzeit verbindet und mit Ollama und LM Studio arbeitet. Dagegen verlangt die nichtkommerzielle Lizenz für die berufliche Nutzung eine schriftliche Genehmigung, es gibt keine veröffentlichten Hardware-Anforderungen, die Website beginnt auf Chinesisch, und keine der Angaben zu Datenschutz, Freigaben oder Geschwindigkeit wurde hier getestet. Lesen Sie zuerst die Lizenz und probieren Sie Kun dann an einem unkritischen Projekt mit einem lokalen Modell aus.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Kun-Website](https://www.kun-agent.com) — Produktübersicht, geprüft am 25. Dezember 2026.',
          '[Kun auf GitHub](https://github.com/KunAgent/Kun) — README, Release v0.4.11 und Installer-Liste.',
          '[Kun-Lizenz](https://github.com/KunAgent/Kun/blob/master/LICENSE) — PolyForm Noncommercial 1.0.0 mit dem Vermerk des Herstellers.',
          '[Kun-Datenschutzerklärung](https://www.kun-agent.com/privacy/en) — zuletzt aktualisiert am 17. Oktober 2026.',
          '[Anleitung zum lokalen Modell-Gateway](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md) — was das Gateway bereitstellt.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[OpenCode-Rezension](/de/power-local-llm/opencode-review) — ein quelloffener Terminal-Coding-Agent mit vielen Anbietern.',
          '[Goose-Rezension](/de/power-local-llm/goose-review) — ein lokaler Agent für Programmierung und Automatisierung.',
          '[Atomic-Bot-Rezension](/de/power-local-llm/atomic-bot-review) — ein Desktop- und Cloud-KI-Kollege mit derselben PolyForm-Noncommercial-Lizenz für die Desktop-App.',
          '[Hermes-Desktop-Rezension](/de/power-local-llm/hermes-desktop-review) — eine Community-Desktop-App für Hermes Agent.',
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
    title: 'Reseña de Kun: su licencia no comercial limita el uso laboral',
    seoTitle: 'Reseña de Kun: la licencia limita el uso laboral',
    intro: 'Kun es un espacio de trabajo de IA para macOS, Windows y Linux que, según su creador, reúne programación, trabajo con documentos y chats con agentes en un solo entorno local. Esta reseña recoge su README, licencia, notas de versión y política de privacidad, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni ejecutado.',
    metaDescription: 'Kun, un espacio de trabajo de IA con Ollama y LM Studio, tiene licencia no comercial: el uso laboral exige permiso escrito. Plataformas y privacidad.',
    twitterDescription: 'Kun, un espacio de trabajo de IA con Ollama y LM Studio, tiene licencia no comercial: el uso laboral exige permiso escrito. Plataformas y privacidad.',
    audience: 'Personas que quieren saber si Kun puede usar modelos locales, qué permite su licencia no comercial, qué datos salen del equipo y qué afirmaciones las fuentes no confirman.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Kun',
    targetKeywords: [
      'reseña de kun',
      'kun agent',
      'kun espacio de trabajo ia',
      'kun-agent.com',
      'kun licencia no comercial',
      'kun ollama lm studio',
      'kun agente ia de escritorio',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**Kun (versión 0.4.11, publicada el 19 de diciembre de 2026) es un espacio de trabajo de IA de escritorio con descarga pública y sin precio indicado, que puede usar modelos locales con Ollama o LM Studio.** Su licencia PolyForm Noncommercial es el límite principal, y todo lo descrito aquí son afirmaciones del propio proyecto.',
    quickAnswerTop: {
      es: {
        question: '¿Puedo usar Kun en el trabajo?',
        answer: 'No por defecto. La licencia solo permite el uso no comercial, así que el uso laboral requiere permiso escrito del titular de los derechos. Las empresas que quieran usarlo internamente pueden pedir por correo una autorización escrita gratuita.',
        bullets: [
          'Hay instaladores para macOS, Windows y Linux en GitHub Releases.',
          'Se conecta a servidores locales como Ollama y LM Studio, o a proveedores en la nube con tus propias claves.',
          'Según el README, los hilos y las notas se guardan como archivos locales.',
          'La voz, el control remoto y las funciones para el móvil son extras opcionales.',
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
        label: 'Antes de instalar Kun',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Kun?',
        anchor: 'what-is-kun',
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
            text: 'Kun es una aplicación de escritorio que ejecuta el trabajo de código, documentos y agentes en un solo entorno local y puede usar modelos locales o en la nube.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas una aplicación, conectas un modelo como Ollama o una clave de API en la nube y trabajas en proyectos con agentes que, según el proyecto, piden permiso antes de actuar.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.4.11 se publicó el 19 de diciembre de 2026 como la última de seis publicaciones desde el 23 de noviembre, y el repositorio data del 21 de mayo de 2026; no se aplica ninguna advertencia de proyecto obsoleto.',
          'Entorno: la aplicación de escritorio y la TUI de terminal usan el mismo entorno local, que se inicia con `kun serve`.',
          'Modelos: servidores locales (Ollama, LM Studio) o proveedores y suscripciones en la nube que conectas tú mismo.',
          'Creador: la política de privacidad nombra al operador solo como «Kun project maintainers», sin dirección de empresa ni país.',
          'Base: README, notas de versión y política de privacidad, leídos el 25 de diciembre de 2026, sin pruebas propias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni medido Kun. Las afirmaciones sobre velocidad, calidad y privacidad que siguen son del proyecto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Kun',
        content: '**La licencia de Kun es no comercial, y un modelo en la nube envía tus peticiones al proveedor que elijas; revisa ambas cosas antes de usarlo en el trabajo.**',
        items: [
          'Lo que el sitio web no destaca: la [licencia](https://github.com/KunAgent/Kun/blob/master/LICENSE) es PolyForm Noncommercial 1.0.0, así que el uso comercial, los servicios alojados y la integración en productos comerciales requieren un permiso escrito aparte, y las empresas pueden pedir por correo una autorización gratuita de uso interno.',
          'Límite conocido: el asistente de voz para la pantalla KunDive solo está disponible en macOS y Windows, y las [notas de la versión 0.4.11](https://github.com/KunAgent/Kun/releases/tag/v0.4.11) indican que las compilaciones estándar solo abren sus modos de solo lectura de guía y demostración.',
          'Cuidado: según el README, un modelo en la nube recibe el contexto de cada petición, y la [política de privacidad](https://www.kun-agent.com/privacy/en) de Kun cita la API oficial de DeepSeek como ejemplo de proveedor que procesa datos en China.',
          'Alternativas: [OpenCode](/es/power-local-llm/opencode-review) con licencia MIT, [Goose](/es/power-local-llm/goose-review) con Apache-2.0 o [Hermes Desktop](/es/power-local-llm/hermes-desktop-review).',
          'Lo que añade esta página: los datos de licencia, modelos locales y flujo de datos en un solo lugar.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Kun.',
      },
      overview: {
        id: 'what-is-kun',
        title: '¿Qué es Kun?',
        content: [
          '**Kun es una aplicación de escritorio multiplataforma con un único entorno local que comparte hilos, aprobaciones, memoria y configuración de modelos entre sus vistas de escritorio y una TUI de terminal.** Según el README, Code reúne proyectos con terminal, worktrees de Git y diffs; Work, archivos Markdown y Office, artículos científicos y LaTeX; y Notebook abre archivos Jupyter en Google Colab o en servidores locales.',
          'El proyecto está en GitHub como [KunAgent/Kun](https://github.com/KunAgent/Kun) y en [kun-agent.com](https://www.kun-agent.com), cuya página de inicio muestra primero texto en chino con un resumen en inglés. El README y las notas de versión también existen en inglés. El aviso de la licencia nombra a «xingyu» como titular de los derechos, y la política de privacidad, a «Kun project maintainers» como operador.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirla',
        content: [
          '**Kun se descarga desde GitHub Releases, con un instalador por sistema operativo.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Mac, Apple Silicon',
            'Cómo conseguirlo': '[Kun-0.4.11-mac-arm64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-mac-arm64.dmg)',
          },
          {
            'Opción': 'Mac, Intel',
            'Cómo conseguirlo': '[Kun-0.4.11-mac-x64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-mac-x64.dmg)',
          },
          {
            'Opción': 'Windows (x64)',
            'Cómo conseguirlo': '[Kun-0.4.11-win-x64.exe](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-win-x64.exe)',
          },
          {
            'Opción': 'Linux (x86-64)',
            'Cómo conseguirlo': '[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-x86_64.AppImage) o [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-amd64.deb)',
          },
          {
            'Opción': 'Linux (ARM64)',
            'Cómo conseguirlo': '[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-arm64.AppImage) o [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-arm64.deb)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[kun-agent.com](https://www.kun-agent.com)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirlo': '[kun-agent.com/privacy/en](https://www.kun-agent.com/privacy/en)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[github.com/KunAgent/Kun](https://github.com/KunAgent/Kun)',
          },
        ],
        note: 'Versión revisada: 0.4.11, publicada el 19 de diciembre de 2026 según la página de releases de GitHub, la última actualización del proyecto en el momento de la comprobación. Los instaladores pesan entre 257 y 330 MB aproximadamente, según el tamaño de los archivos de la versión; los modelos se descargan aparte. No se encontró ninguna página de precios ni plan de pago; PromptQuorum no descargó ni ejecutó los instaladores.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        content: [
          '**Las fuentes no publican un mínimo de RAM ni de disco; lo que necesitas depende sobre todo del modelo que conectes.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Lo que dicen las fuentes': 'macOS (Apple Silicon e Intel), Windows x64, Linux x86-64 y ARM64',
          },
          {
            Elemento: 'Modelos locales',
            'Lo que dicen las fuentes': 'Ollama, LM Studio u otro servidor local',
          },
          {
            Elemento: 'Modelos en la nube',
            'Lo que dicen las fuentes': 'Tus propias claves de API, suscripciones o agentes instalados',
          },
          {
            Elemento: 'Node.js',
            'Lo que dicen las fuentes': 'Solo para ejecutarlo desde el código fuente (22.19 o superior)',
          },
          {
            Elemento: 'Asistente de voz',
            'Lo que dicen las fuentes': 'KunDive: solo macOS y Windows',
          },
          {
            Elemento: 'Lectura en voz alta',
            'Lo que dicen las fuentes': 'Los archivos de voz locales se descargan en el primer uso',
          },
        ],
        note: 'No se publica ningún mínimo de hardware, así que la velocidad en tu equipo es desconocida.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Todo lo siguiente procede del README o de los documentos del proyecto; nada se ha probado.**',
        ],
        items: [
          '**Code y Design.** Proyectos con terminal, worktrees de Git, diffs y un lienzo de diseño para prototipos de interfaz.',
          '**Work y artículos.** Archivos Markdown y Office, una biblioteca de PDF para artículos científicos y proyectos LaTeX con latexmk local o un TinyTeX descargado bajo demanda.',
          '**Agentes.** Agentes personales y externos como Claude Code, Codex y OpenCode en el mismo chat; Autopilot fusiona los cambios en local solo tras comprobaciones y revisión, y nunca los sube.',
          '**Modelos.** Ajustes predefinidos para DeepSeek, OpenAI, Anthropic, Gemini, Ollama, LM Studio y otros, además de una [pasarela de modelos local](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md) que da a otras herramientas un punto de acceso estable.',
          '**Extensiones.** Servidores MCP, Skills, tareas programadas y hooks de ejecución.',
          '**Voz y acceso remoto.** Dictado local con Whisper, lectura en voz alta local, y móviles emparejados o escritorio remoto entre ordenadores.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según el README, Kun guarda hilos, aprobaciones, uso y notas diarias en tu equipo como registros locales y archivos Markdown, y con modelos en la nube solo sale el contexto de la petición activa hacia el proveedor que elegiste.** Las llamadas a herramientas, las carpetas de trabajo y los permisos de escritorio remoto piden permiso antes.',
          'La [política de privacidad](https://www.kun-agent.com/privacy/en) de Kun, actualizada por última vez el 17 de octubre de 2026, cubre el sitio web, el servicio de cuentas y la aplicación móvil. El inicio de sesión usa Supabase y Cloudflare, el acceso con Google solo pide identidad básica, correo y perfil, y el sitio usa Cloudflare Web Analytics. El relé de control remoto lo aloja Cloudflare y usa TLS, pero todavía no cifrado de extremo a extremo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones de los responsables, no resultados de una auditoría. PromptQuorum no ha estudiado el código fuente a fondo ni ha inspeccionado el tráfico de red.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Particulares y estudiantes** que quieren un solo espacio de trabajo de escritorio para código, documentos y chats con agentes y pueden usarlo sin fines comerciales.',
          '**Personas que ya usan Ollama o LM Studio** y quieren una aplicación de agentes sobre un modelo local.',
          '**Usuarios de varios agentes de programación** que quieren reunirlos en un chat con aprobaciones compartidas.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad y velocidad.** El proyecto no publica ningún benchmark y PromptQuorum no ejecutó tareas.',
          '**Afirmaciones de privacidad.** Las declaraciones sobre proceso local y permisos no se contrastaron con el código ni con el tráfico de red.',
          '**Requisitos de hardware.** No se publica ningún mínimo de RAM, disco ni GPU.',
          '**Madurez.** El repositorio tiene siete meses y publica versiones con rapidez; en el momento de la lectura había una incidencia abierta notificada por un usuario.',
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
            App: '[OpenCode](/es/power-local-llm/opencode-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Núcleo gratuito / MIT',
            'Diferencia clave': 'Agente de programación para terminal con muchos proveedores, incluidos modelos locales',
          },
          {
            App: '[Goose](/es/power-local-llm/goose-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia clave': 'Agente local para programación y automatización, bajo la Linux Foundation',
          },
          {
            App: '[Atomic Bot](/es/power-local-llm/atomic-bot-review)',
            Plataformas: 'Mac, Windows',
            'Precio / licencia': 'Gratis en local (PolyForm Noncommercial) / planes alojados de pago',
            'Diferencia clave': 'Compañero de trabajo de escritorio y nube sobre OpenClaw',
          },
          {
            App: '[Hermes Desktop](/es/power-local-llm/hermes-desktop-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'App de escritorio comunitaria para Hermes Agent con servidores locales o proveedores en la nube',
          },
        ],
        note: 'Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas en la ficha de cada app. Ninguna se probó frente a Kun.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puede mi empresa usar Kun?',
            a: 'El texto de la licencia ofrece a las empresas, previa petición por correo, una autorización escrita gratuita de uso interno; no cubre servicios alojados ni reventa. No es asesoramiento jurídico.',
          },
          {
            q: '¿Funciona Kun sin internet?',
            a: 'Según el README, puedes apuntar Kun a un servidor local como Ollama, y según la documentación las voces de lectura se descargan en el primer uso. PromptQuorum no ha probado Kun sin red.',
          },
          {
            q: '¿Es Kun de código abierto?',
            a: 'El código es público, pero la licencia PolyForm Noncommercial limita el uso comercial, algo que las licencias de código abierto no hacen; «código disponible» lo describe mejor.',
          },
          {
            q: '¿Quién hace Kun?',
            a: 'La política de privacidad nombra a «Kun project maintainers» y el aviso de licencia a «xingyu»; no se indica dirección de empresa, aviso legal ni país, por lo que el directorio no muestra bandera de sede.',
          },
          {
            q: '¿Cuál es la última versión de Kun?',
            a: 'La última versión en GitHub es [v0.4.11](https://github.com/KunAgent/Kun/releases/tag/v0.4.11), publicada el 19 de diciembre de 2026. Comprobado el 25 de diciembre de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Kun es un espacio de trabajo de escritorio de evolución rápida que, según su README, une código, documentos y chats con agentes en un solo entorno local y funciona con Ollama y LM Studio. En contra, su licencia no comercial exige permiso escrito para el uso laboral, no se publican requisitos de hardware, el sitio empieza en chino y ninguna de sus afirmaciones de privacidad, permisos o velocidad se probó aquí. Lee primero la licencia y prueba Kun después en un proyecto no sensible con un modelo local.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Kun](https://www.kun-agent.com) — resumen del producto, consultado el 25 de diciembre de 2026.',
          '[Kun en GitHub](https://github.com/KunAgent/Kun) — README, versión v0.4.11 y lista de instaladores.',
          '[Licencia de Kun](https://github.com/KunAgent/Kun/blob/master/LICENSE) — PolyForm Noncommercial 1.0.0 con el aviso del creador.',
          '[Política de privacidad de Kun](https://www.kun-agent.com/privacy/en) — actualizada por última vez el 17 de octubre de 2026.',
          '[Guía de la pasarela de modelos local](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md) — qué expone la pasarela.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de OpenCode](/es/power-local-llm/opencode-review) — un agente de programación de código abierto para terminal con muchos proveedores.',
          '[Reseña de Goose](/es/power-local-llm/goose-review) — un agente local para programación y automatización.',
          '[Reseña de Atomic Bot](/es/power-local-llm/atomic-bot-review) — un compañero de trabajo de IA de escritorio y nube con la misma licencia PolyForm Noncommercial para su app de escritorio.',
          '[Reseña de Hermes Desktop](/es/power-local-llm/hermes-desktop-review) — una app de escritorio comunitaria para Hermes Agent.',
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
    title: 'Avis sur Kun : sa licence non commerciale limite l’usage professionnel',
    seoTitle: 'Avis sur Kun : licence non commerciale à vérifier',
    intro: 'Kun est un espace de travail IA pour macOS, Windows et Linux qui, selon son éditeur, réunit programmation, travail sur documents et discussions avec des agents dans un seul environnement local. Cet avis reprend son README, sa licence, ses notes de version et sa politique de confidentialité, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni exécuté.',
    metaDescription: 'Kun, un espace de travail IA avec Ollama et LM Studio, a une licence non commerciale : l’usage pro exige une autorisation. Plateformes et confidentialité.',
    twitterDescription: 'Kun, un espace de travail IA avec Ollama et LM Studio, a une licence non commerciale : l’usage pro exige une autorisation. Plateformes et confidentialité.',
    audience: 'Les personnes qui veulent savoir si Kun peut utiliser des modèles locaux, ce que permet sa licence non commerciale, ce qui quitte la machine et quelles affirmations les sources ne confirment pas.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Kun',
    targetKeywords: [
      'avis kun',
      'kun agent',
      'kun espace de travail ia',
      'kun-agent.com',
      'kun licence non commerciale',
      'kun ollama lm studio',
      'kun agent ia de bureau',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**Kun (version 0.4.11, publiée le 19 décembre 2026) est un espace de travail IA de bureau avec téléchargement public et sans prix indiqué, qui peut utiliser des modèles locaux via Ollama ou LM Studio.** Sa licence PolyForm Noncommercial est la principale limite, et tout ce qui est décrit ici relève des déclarations du projet lui-même.',
    quickAnswerTop: {
      fr: {
        question: 'Puis-je utiliser Kun au travail ?',
        answer: 'Pas par défaut. La licence n’autorise que l’usage non commercial ; un usage professionnel exige donc l’autorisation écrite du titulaire des droits. Les entreprises qui veulent l’utiliser en interne peuvent demander par e-mail une autorisation écrite gratuite.',
        bullets: [
          'Des installateurs pour macOS, Windows et Linux sont disponibles sur GitHub Releases.',
          'Il se connecte à des serveurs locaux comme Ollama et LM Studio, ou à des fournisseurs cloud avec vos propres clés.',
          'Selon le README, les fils de discussion et les notes sont conservés dans des fichiers locaux.',
          'La voix, le contrôle à distance et les fonctions pour téléphone sont des options.',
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
        label: 'Avant d’installer Kun',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Kun ?',
        anchor: 'what-is-kun',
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
            text: 'Kun est une application de bureau qui exécute le travail de code, de documents et d’agents dans un seul environnement local et peut utiliser des modèles locaux ou cloud.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez une application, vous connectez un modèle comme Ollama ou une clé d’API cloud, et vous travaillez sur des projets avec des agents qui, selon le projet, demandent la permission avant d’agir.',
          },
        ],
        items: [
          'Maintenance : la version 0.4.11 a été publiée le 19 décembre 2026, dernière de six versions depuis le 23 novembre, et le dépôt date du 21 mai 2026 ; aucun avertissement de projet abandonné ne s’applique.',
          'Environnement : l’application de bureau et la TUI en terminal se connectent au même environnement local, lancé avec `kun serve`.',
          'Modèles : serveurs locaux (Ollama, LM Studio) ou fournisseurs et abonnements cloud que vous connectez vous-même.',
          'Éditeur : la politique de confidentialité ne nomme l’exploitant que comme « Kun project maintainers », sans adresse d’entreprise ni pays.',
          'Base : README, notes de version et politique de confidentialité, lus le 25 décembre 2026, sans test pratique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni mesuré Kun. Les affirmations de vitesse, de qualité et de confidentialité ci-dessous sont celles du projet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Kun',
        content: '**La licence de Kun est non commerciale, et un modèle cloud envoie vos requêtes au fournisseur que vous choisissez ; vérifiez les deux avant de l’utiliser au travail.**',
        items: [
          'Ce que le site ne met pas en avant : la [licence](https://github.com/KunAgent/Kun/blob/master/LICENSE) est PolyForm Noncommercial 1.0.0, donc l’usage commercial, les services hébergés et l’intégration dans des produits commerciaux exigent une autorisation écrite distincte, et les entreprises peuvent demander par e-mail une autorisation gratuite d’usage interne.',
          'Limite connue : l’assistant vocal d’écran KunDive n’existe que sur macOS et Windows, et selon les [notes de la version 0.4.11](https://github.com/KunAgent/Kun/releases/tag/v0.4.11), les versions standard n’ouvrent que ses modes lecture seule de guidage et de démonstration.',
          'Prudence : selon le README, un modèle cloud reçoit le contexte de chaque requête, et la [politique de confidentialité](https://www.kun-agent.com/privacy/en) de Kun cite l’API officielle de DeepSeek comme exemple de fournisseur qui traite des données en Chine.',
          'Alternatives : [OpenCode](/fr/power-local-llm/opencode-review) sous licence MIT, [Goose](/fr/power-local-llm/goose-review) sous Apache-2.0 ou [Hermes Desktop](/fr/power-local-llm/hermes-desktop-review).',
          'Ce que cette page apporte : les faits de licence, de modèles locaux et de flux de données au même endroit.',
        ],
        note: 'Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Kun.',
      },
      overview: {
        id: 'what-is-kun',
        title: 'Qu’est-ce que Kun ?',
        content: [
          '**Kun est une application de bureau multiplateforme reposant sur un seul environnement local qui partage fils de discussion, validations, mémoire et configuration des modèles entre ses vues de bureau et une TUI en terminal.** Selon le README, Code regroupe des projets avec terminal, worktrees Git et diffs ; Work, des fichiers Markdown et Office, des articles scientifiques et du LaTeX ; et Notebook ouvre des fichiers Jupyter sur Google Colab ou des serveurs locaux.',
          'Le projet est publié sur GitHub sous le nom [KunAgent/Kun](https://github.com/KunAgent/Kun) et sur [kun-agent.com](https://www.kun-agent.com), dont la page d’accueil affiche d’abord du texte en chinois avec un résumé en anglais. Le README et les notes de version existent aussi en anglais. La mention de licence désigne « xingyu » comme titulaire des droits, et la politique de confidentialité « Kun project maintainers » comme exploitant.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Kun se télécharge depuis GitHub Releases, avec un installateur par système d’exploitation.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Mac, Apple Silicon',
            'Comment l’obtenir': '[Kun-0.4.11-mac-arm64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-mac-arm64.dmg)',
          },
          {
            Option: 'Mac, Intel',
            'Comment l’obtenir': '[Kun-0.4.11-mac-x64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-mac-x64.dmg)',
          },
          {
            Option: 'Windows (x64)',
            'Comment l’obtenir': '[Kun-0.4.11-win-x64.exe](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-win-x64.exe)',
          },
          {
            Option: 'Linux (x86-64)',
            'Comment l’obtenir': '[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-x86_64.AppImage) ou [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-amd64.deb)',
          },
          {
            Option: 'Linux (ARM64)',
            'Comment l’obtenir': '[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-arm64.AppImage) ou [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-arm64.deb)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[kun-agent.com](https://www.kun-agent.com)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[kun-agent.com/privacy/en](https://www.kun-agent.com/privacy/en)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/KunAgent/Kun](https://github.com/KunAgent/Kun)',
          },
        ],
        note: 'Version examinée : 0.4.11, publiée le 19 décembre 2026 selon la page de versions GitHub, soit la dernière mise à jour du projet au moment de la vérification. Les installateurs pèsent environ 257 à 330 Mo d’après la taille des fichiers de la version ; les modèles se téléchargent séparément. Aucune page de tarifs ni formule payante n’a été trouvée ; PromptQuorum n’a ni téléchargé ni exécuté les installateurs.',
      },
      requirements: {
        id: 'requirements',
        title: 'Ce qu’il vous faut',
        content: [
          '**Les sources ne publient aucun minimum de RAM ni d’espace disque ; ce qu’il vous faut dépend surtout du modèle que vous connectez.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système',
            'Ce que disent les sources': 'macOS (Apple Silicon et Intel), Windows x64, Linux x86-64 et ARM64',
          },
          {
            'Élément': 'Modèles locaux',
            'Ce que disent les sources': 'Ollama, LM Studio ou un autre serveur local',
          },
          {
            'Élément': 'Modèles cloud',
            'Ce que disent les sources': 'Vos propres clés d’API, abonnements ou agents installés',
          },
          {
            'Élément': 'Node.js',
            'Ce que disent les sources': 'Uniquement pour l’exécuter depuis les sources (22.19 ou plus récent)',
          },
          {
            'Élément': 'Assistant vocal',
            'Ce que disent les sources': 'KunDive : macOS et Windows uniquement',
          },
          {
            'Élément': 'Lecture à voix haute',
            'Ce que disent les sources': 'Les fichiers de voix locaux se téléchargent à la première utilisation',
          },
        ],
        note: 'Aucun minimum matériel n’est publié ; la vitesse sur votre ordinateur est donc inconnue.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tout ce qui suit provient du README ou des documents du projet ; rien n’a été testé.**',
        ],
        items: [
          '**Code et Design.** Projets avec terminal, worktrees Git, diffs et un canevas de design pour des prototypes d’interface.',
          '**Work et articles.** Fichiers Markdown et Office, une bibliothèque de PDF pour articles scientifiques et des projets LaTeX avec latexmk local ou un TinyTeX téléchargé à la demande.',
          '**Agents.** Agents personnels et agents externes comme Claude Code, Codex et OpenCode dans la même discussion ; Autopilot ne fusionne les changements en local qu’après vérifications et revue, et ne les pousse jamais.',
          '**Modèles.** Préréglages pour DeepSeek, OpenAI, Anthropic, Gemini, Ollama, LM Studio et d’autres, plus une [passerelle de modèles locale](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md) qui offre aux autres outils un point d’accès stable.',
          '**Extensions.** Serveurs MCP, Skills, tâches planifiées et hooks d’exécution.',
          '**Voix et accès à distance.** Dictée locale avec Whisper, lecture à voix haute locale, et téléphones associés ou bureau à distance d’un ordinateur à l’autre.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon le README, Kun conserve fils de discussion, validations, usage et notes quotidiennes sur votre machine sous forme de journaux locaux et de fichiers Markdown, et avec des modèles cloud seul le contexte de la requête active part vers le fournisseur que vous avez choisi.** Les appels d’outils, les dossiers de travail et les accès au bureau à distance demandent d’abord la permission.',
          'La [politique de confidentialité](https://www.kun-agent.com/privacy/en) de Kun, mise à jour le 17 octobre 2026, couvre le site, le service de comptes et l’application mobile. La connexion utilise Supabase et Cloudflare, la connexion Google ne demande que l’identité de base, l’e-mail et le profil, et le site utilise Cloudflare Web Analytics. Le relais de contrôle à distance est hébergé par Cloudflare et utilise TLS, mais pas encore le chiffrement de bout en bout.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations des responsables, pas des résultats d’audit. PromptQuorum n’a pas étudié le code source en profondeur ni inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Particuliers et étudiants** qui veulent un seul espace de travail de bureau pour le code, les documents et les discussions avec des agents, et qui peuvent l’utiliser sans but commercial.',
          '**Utilisateurs d’Ollama ou de LM Studio** qui veulent une application d’agents au-dessus d’un modèle local.',
          '**Utilisateurs de plusieurs agents de programmation** qui veulent les réunir dans une discussion avec des validations communes.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité et vitesse.** Le projet ne publie aucun benchmark et PromptQuorum n’a exécuté aucune tâche.',
          '**Déclarations de confidentialité.** Les affirmations sur le traitement local et les permissions n’ont pas été confrontées au code ni au trafic réseau.',
          '**Besoins matériels.** Aucun minimum de RAM, de disque ou de GPU n’est publié.',
          '**Maturité.** Le dépôt a sept mois et publie très vite ; au moment de la lecture, un problème signalé par un utilisateur était ouvert.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'App',
          'Plateformes',
          'Prix / licence',
          'Différence clé',
        ],
        rows: [
          {
            App: '[OpenCode](/fr/power-local-llm/opencode-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Cœur gratuit / MIT',
            'Différence clé': 'Agent de programmation en terminal avec de nombreux fournisseurs, y compris des modèles locaux',
          },
          {
            App: '[Goose](/fr/power-local-llm/goose-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence clé': 'Agent local pour la programmation et l’automatisation, sous l’égide de la Linux Foundation',
          },
          {
            App: '[Atomic Bot](/fr/power-local-llm/atomic-bot-review)',
            Plateformes: 'Mac, Windows',
            'Prix / licence': 'Gratuit en local (PolyForm Noncommercial) / formules hébergées payantes',
            'Différence clé': 'Collègue IA de bureau et cloud fondé sur OpenClaw',
          },
          {
            App: '[Hermes Desktop](/fr/power-local-llm/hermes-desktop-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Application de bureau communautaire pour Hermes Agent avec serveurs locaux ou fournisseurs cloud',
          },
        ],
        note: 'Les informations sur les concurrents changent souvent ; vérifiez le prix, la licence et les plateformes sur la fiche de chaque application. Aucune n’a été testée face à Kun.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Mon entreprise peut-elle utiliser Kun ?',
            a: 'Le texte de la licence propose aux entreprises, sur demande par e-mail, une autorisation écrite gratuite d’usage interne ; les services hébergés et la revente ne sont pas couverts. Ceci n’est pas un conseil juridique.',
          },
          {
            q: 'Kun fonctionne-t-il sans internet ?',
            a: 'Selon le README, vous pouvez pointer Kun vers un serveur local comme Ollama, et selon la documentation les voix de lecture sont téléchargées à la première utilisation. PromptQuorum n’a pas testé Kun sans réseau.',
          },
          {
            q: 'Kun est-il open source ?',
            a: 'Le code est public, mais la licence PolyForm Noncommercial limite l’usage commercial, ce que ne font pas les licences open source ; « code source disponible » le décrit mieux.',
          },
          {
            q: 'Qui est derrière Kun ?',
            a: 'La politique de confidentialité cite « Kun project maintainers » et la mention de licence « xingyu » ; aucune adresse d’entreprise, mention légale ni pays n’est donné, donc l’annuaire n’affiche pas de drapeau de siège.',
          },
          {
            q: 'Quelle est la dernière version de Kun ?',
            a: 'La dernière version sur GitHub est [v0.4.11](https://github.com/KunAgent/Kun/releases/tag/v0.4.11), publiée le 19 décembre 2026. Vérifié le 25 décembre 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Kun est un espace de travail de bureau qui évolue vite et qui, selon son README, réunit code, documents et discussions avec des agents dans un seul environnement local et fonctionne avec Ollama et LM Studio. En revanche, sa licence non commerciale exige une autorisation écrite pour un usage professionnel, aucun besoin matériel n’est publié, le site commence en chinois, et aucune de ses affirmations de confidentialité, de permissions ou de vitesse n’a été testée ici. Lisez d’abord la licence, puis essayez Kun sur un projet non sensible avec un modèle local.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site web de Kun](https://www.kun-agent.com) — présentation du produit, consultée le 25 décembre 2026.',
          '[Kun sur GitHub](https://github.com/KunAgent/Kun) — README, version v0.4.11 et liste des installateurs.',
          '[Licence de Kun](https://github.com/KunAgent/Kun/blob/master/LICENSE) — PolyForm Noncommercial 1.0.0 avec la mention de l’éditeur.',
          '[Politique de confidentialité de Kun](https://www.kun-agent.com/privacy/en) — mise à jour le 17 octobre 2026.',
          '[Guide de la passerelle de modèles locale](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md) — ce que la passerelle expose.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis sur OpenCode](/fr/power-local-llm/opencode-review) — un agent de programmation open source en terminal avec de nombreux fournisseurs.',
          '[Avis sur Goose](/fr/power-local-llm/goose-review) — un agent local pour la programmation et l’automatisation.',
          '[Avis sur Atomic Bot](/fr/power-local-llm/atomic-bot-review) — un collègue IA de bureau et cloud avec la même licence PolyForm Noncommercial pour son application de bureau.',
          '[Avis sur Hermes Desktop](/fr/power-local-llm/hermes-desktop-review) — une application de bureau communautaire pour Hermes Agent.',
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
    title: 'Kunレビュー：非商用ライセンスで仕事での利用に制限',
    seoTitle: 'Kunレビュー：非商用ライセンスで仕事での利用に制限',
    intro: 'KunはmacOS・Windows・Linux向けのAIワークベンチで、開発元によるとコーディング、文書作業、エージェントとの会話を1つのローカルランタイムにまとめています。本レビューは2026年12月25日に確認したREADME、ライセンス、リリースノート、プライバシーポリシーに基づいており、PromptQuorumはKunをインストールも実行もしていません。',
    metaDescription: 'OllamaとLM Studioに対応するデスクトップAIワークベンチKunは、非商用ライセンスのため仕事で使うには書面の許可が必要です。対応OSとプライバシーを解説します。',
    twitterDescription: 'OllamaとLM Studioに対応するデスクトップAIワークベンチKunは、非商用ライセンスのため仕事で使うには書面の許可が必要です。対応OSとプライバシーを解説します。',
    audience: 'Kunがローカルモデルを使えるか、非商用ライセンスで何が許されるか、何が端末の外へ出るか、情報源で確認できなかった主張は何かを知りたい人。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kun レビュー',
    targetKeywords: [
      'kun レビュー',
      'kun agent',
      'kun aiワークベンチ',
      'kun-agent.com',
      'kun 非商用ライセンス',
      'kun ollama lm studio',
      'kun デスクトップ aiエージェント',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**Kun（バージョン0.4.11、2026年12月19日公開）は、公開ダウンロードがあり価格の記載がないデスクトップAIワークベンチで、OllamaやLM Studio経由でローカルモデルを使えます。** 最大の制約はPolyForm Noncommercialライセンスで、ここに書いた動作はすべてプロジェクト自身の説明です。',
    quickAnswerTop: {
      ja: {
        question: 'Kunは仕事で使えますか？',
        answer: '初期状態では使えません。ライセンスは非商用利用のみを認めているため、仕事での利用には著作権者の書面による許可が必要です。社内で使いたい企業は、メールで無償の書面による許可を求められます。',
        bullets: [
          'インストーラーはGitHub ReleasesにmacOS・Windows・Linux向けが公開されています。',
          'OllamaやLM Studioなどのローカルサーバー、または自分のキーを使うクラウド事業者に接続できます。',
          'READMEによると、スレッドやメモはローカルのファイルとして保存されます。',
          '音声、リモート操作、スマートフォン向け機能は任意の追加機能です。',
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
        label: 'Kunをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Kunとは',
        anchor: 'what-is-kun',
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
            text: 'Kunは、コード・文書・エージェントの作業を1つのローカルランタイムで実行し、ローカルまたはクラウドのモデルを使えるデスクトップアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'アプリを1つインストールし、OllamaなどのモデルやクラウドのAPIキーを接続すれば、プロジェクトで作業できます。プロジェクトによると、エージェントは操作の前に許可を求めます。',
          },
        ],
        items: [
          '保守状況：バージョン0.4.11は2026年12月19日に公開され、11月23日以降6回目のリリースです。リポジトリは2026年5月21日に作成されており、更新停止の警告は該当しません。',
          'ランタイム：デスクトップアプリとターミナルTUIは、`kun serve`で起動する同じローカルランタイムに接続します。',
          'モデル：ローカルサーバー（Ollama、LM Studio）、または自分で接続するクラウド事業者やサブスクリプション。',
          '開発元：プライバシーポリシーは運営者を「Kun project maintainers」とだけ記し、会社の住所や国は書かれていません。',
          '根拠：2026年12月25日に確認したREADME、リリースノート、プライバシーポリシー。実機での検証はしていません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはKunをインストール・実行・計測していません。以下の速度・品質・プライバシーに関する記述はプロジェクト自身のものです。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Kunをインストールする前に',
        content: '**Kunのライセンスは非商用で、クラウドモデルでは入力内容が選んだ事業者に送られます。仕事で使う前に両方を確認してください。**',
        items: [
          '公式サイトが前面に出していない点：[ライセンス](https://github.com/KunAgent/Kun/blob/master/LICENSE)はPolyForm Noncommercial 1.0.0であり、商用利用、ホスト型サービス、商用製品への組み込みには別途書面の許可が必要です。企業はメールで社内利用の無償許可を求められます。',
          '既知の制限：音声画面アシスタントKunDiveはmacOSとWindowsのみで、[0.4.11のリリースノート](https://github.com/KunAgent/Kun/releases/tag/v0.4.11)によると、標準ビルドで開けるのは読み取り専用のガイドとウォークスルーのモードだけです。',
          '注意点：READMEによると、クラウドモデルには各リクエストの文脈が送られます。Kunの[プライバシーポリシー](https://www.kun-agent.com/privacy/en)は、公式DeepSeek APIを中国でデータを処理する事業者の例として挙げています。',
          '代替候補：MITの[OpenCode](/ja/power-local-llm/opencode-review)、Apache-2.0の[Goose](/ja/power-local-llm/goose-review)、[Hermes Desktop](/ja/power-local-llm/hermes-desktop-review)。',
          'このページで分かること：ライセンス、ローカルモデル、データの流れに関する事実を1か所にまとめています。',
        ],
        note: '2026年12月25日に確認しました。PromptQuorumはKunをインストール・テストしていません。',
      },
      overview: {
        id: 'what-is-kun',
        title: 'Kunとは',
        content: [
          '**Kunは、デスクトップの各画面とターミナルTUIの間でスレッド、承認、メモリ、モデル設定を共有する単一のローカルランタイムを備えた、クロスプラットフォームのデスクトップアプリです。** READMEによると、Codeはターミナル、Gitワークツリー、差分を備えたプロジェクト、WorkはMarkdown、Officeファイル、論文、LaTeX、NotebookはGoogle Colabまたはローカルサーバー上のJupyterファイルを扱います。',
          'プロジェクトはGitHubの[KunAgent/Kun](https://github.com/KunAgent/Kun)と[kun-agent.com](https://www.kun-agent.com)で公開されています。トップページは中国語が先で、英語の要約が添えられています。READMEとリリースノートには英語版もあります。ライセンスの表記は著作権者を「xingyu」、プライバシーポリシーは運営者を「Kun project maintainers」としています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**KunはGitHub Releasesからダウンロードし、OSごとに1つのインストーラーがあります。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Mac（Apple Silicon）',
            '入手方法': '[Kun-0.4.11-mac-arm64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-mac-arm64.dmg)',
          },
          {
            '項目': 'Mac（Intel）',
            '入手方法': '[Kun-0.4.11-mac-x64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-mac-x64.dmg)',
          },
          {
            '項目': 'Windows（x64）',
            '入手方法': '[Kun-0.4.11-win-x64.exe](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-win-x64.exe)',
          },
          {
            '項目': 'Linux（x86-64）',
            '入手方法': '[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-x86_64.AppImage)または[.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-amd64.deb)',
          },
          {
            '項目': 'Linux（ARM64）',
            '入手方法': '[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-arm64.AppImage)または[.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-arm64.deb)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[kun-agent.com](https://www.kun-agent.com)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[kun-agent.com/privacy/en](https://www.kun-agent.com/privacy/en)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/KunAgent/Kun](https://github.com/KunAgent/Kun)',
          },
        ],
        note: '確認したバージョン：0.4.11。GitHubのリリースページによると2026年12月19日に公開されており、確認時点での最新のアップストリーム更新です。インストーラーはリリースファイルのサイズから約257〜330MBです。モデルは別途ダウンロードします。料金ページや有料プランは見つかりませんでした。PromptQuorumはインストーラーをダウンロードも実行もしていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        content: [
          '**情報源には最小RAMやディスク容量の記載がなく、必要な環境は主に接続するモデルで決まります。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'OS',
            '情報源の記載': 'macOS（Apple SiliconとIntel）、Windows x64、Linux x86-64とARM64',
          },
          {
            '項目': 'ローカルモデル',
            '情報源の記載': 'Ollama、LM Studio、その他のローカルサーバー',
          },
          {
            '項目': 'クラウドモデル',
            '情報源の記載': '自分のAPIキー、サブスクリプション、インストール済みのエージェント',
          },
          {
            '項目': 'Node.js',
            '情報源の記載': 'ソースから実行する場合のみ（22.19以降）',
          },
          {
            '項目': '音声アシスタント',
            '情報源の記載': 'KunDive：macOSとWindowsのみ',
          },
          {
            '項目': '読み上げ',
            '情報源の記載': 'ローカルの音声ファイルは初回利用時にダウンロード',
          },
        ],
        note: '最小ハードウェア要件は公開されていないため、お使いのPCでの速度は不明です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべてREADMEまたはプロジェクトのドキュメントに基づく内容で、動作確認はしていません。**',
        ],
        items: [
          '**CodeとDesign。** ターミナル、Gitワークツリー、差分を備えたプロジェクトと、UIプロトタイプ用のデザインキャンバス。',
          '**Workと論文。** MarkdownとOfficeファイル、PDFの論文ライブラリ、ローカルのlatexmkまたは必要時に取得するTinyTeXによるLaTeXプロジェクト。',
          '**エージェント。** 個人用エージェントと、Claude Code、Codex、OpenCodeなどの外部エージェントを同じ会話で利用できます。Autopilotは、チェックとレビューを通過した後にのみ変更をローカルで統合し、プッシュはしません。',
          '**モデル。** DeepSeek、OpenAI、Anthropic、Gemini、Ollama、LM Studioなどのプリセットと、他のツールに安定したエンドポイントを提供する[ローカルモデルゲートウェイ](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md)。',
          '**拡張。** MCPサーバー、Skills、スケジュールタスク、ランタイムフック。',
          '**音声とリモート。** ローカルのWhisperによる音声入力、ローカルの読み上げ、ペアリングしたスマートフォンやパソコン間のリモートデスクトップ。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**READMEによると、Kunはスレッド、承認、利用状況、日々のメモをローカルのログとMarkdownファイルとしてお使いのPCに保存し、クラウドモデルでは現在のリクエストの文脈だけが選んだ事業者に送られます。** ツールの呼び出し、作業フォルダー、リモートデスクトップの許可は、事前に確認を求めます。',
          'Kunの[プライバシーポリシー](https://www.kun-agent.com/privacy/en)（最終更新2026年10月17日）は、ウェブサイト、アカウントサービス、スマートフォンアプリを対象としています。サインインにはSupabaseとCloudflareを使い、Googleサインインで求めるのは基本的なID、メール、プロフィールのみで、サイトではCloudflare Web Analyticsを使っています。リモート操作のリレーはCloudflareがホストし、TLSを使いますが、エンドツーエンド暗号化はまだ提供していません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは運営者の説明であり、監査結果ではありません。PromptQuorumはソースコードを詳しく調べておらず、ネットワーク通信も確認していません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**個人や学生**で、コード・文書・エージェントとの会話を1つのデスクトップワークベンチにまとめたく、非商用で使える人。',
          '**OllamaやLM Studioを使っている人**で、ローカルモデルの上でエージェントアプリを使いたい人。',
          '**複数のコーディングエージェントを使う人**で、共通の承認のもと1つの会話にまとめたい人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**品質と速度。** プロジェクトはベンチマークを公開しておらず、PromptQuorumもタスクを実行していません。',
          '**プライバシーの主張。** ローカル処理や許可に関する説明は、コードやネットワーク通信と照合していません。',
          '**必要なハードウェア。** 最小RAM、ディスク、GPUは公開されていません。',
          '**成熟度。** リポジトリは7か月で、リリースは頻繁です。確認時点でユーザーが報告した問題が1件オープンでした。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応OS',
          '料金／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[OpenCode](/ja/power-local-llm/opencode-review)',
            '対応OS': 'Mac、Windows、Linux',
            '料金／ライセンス': 'コアは無料／MIT',
            '主な違い': 'ローカルモデルを含む多数の事業者に対応するターミナル型コーディングエージェント',
          },
          {
            'アプリ': '[Goose](/ja/power-local-llm/goose-review)',
            '対応OS': 'Mac、Windows、Linux',
            '料金／ライセンス': '無料／Apache-2.0',
            '主な違い': 'Linux Foundation傘下の、コーディングと自動化向けローカルファーストのエージェント',
          },
          {
            'アプリ': '[Atomic Bot](/ja/power-local-llm/atomic-bot-review)',
            '対応OS': 'Mac、Windows',
            '料金／ライセンス': 'ローカル利用は無料（PolyForm Noncommercial）／ホスト型は有料',
            '主な違い': 'OpenClawを土台にしたデスクトップとクラウドのAI同僚',
          },
          {
            'アプリ': '[Hermes Desktop](/ja/power-local-llm/hermes-desktop-review)',
            '対応OS': 'Mac、Windows、Linux',
            '料金／ライセンス': '無料／MIT',
            '主な違い': 'ローカルサーバーまたはクラウドで使える、Hermes Agent用のコミュニティ製デスクトップアプリ',
          },
        ],
        note: '競合の情報は変わりやすいため、料金・ライセンス・対応OSは各アプリのページで確認してください。いずれもKunと比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '会社でKunを使えますか？',
            a: 'ライセンス本文は、企業にメールでの依頼により社内利用の無償の書面許可を提示しています。ホスト型サービスや再販売は対象外です。法的助言ではありません。',
          },
          {
            q: 'Kunはインターネットなしで動きますか？',
            a: 'READMEによると、Ollamaなどのローカルサーバーを指定できます。ドキュメントによると、読み上げの音声は初回利用時に取得されます。PromptQuorumはネットワークを切った状態でのKunを検証していません。',
          },
          {
            q: 'Kunはオープンソースですか？',
            a: 'コードは公開されていますが、PolyForm Noncommercialライセンスは商用利用を制限しており、オープンソースのライセンスとは異なります。「ソース公開型」と呼ぶほうが適切です。',
          },
          {
            q: 'Kunを作っているのは誰ですか？',
            a: 'プライバシーポリシーは「Kun project maintainers」、ライセンス表記は「xingyu」を挙げています。会社の住所、運営者情報、国は書かれていないため、ディレクトリには所在国の旗を表示していません。',
          },
          {
            q: 'Kunの最新バージョンは？',
            a: 'GitHubの最新リリースは[v0.4.11](https://github.com/KunAgent/Kun/releases/tag/v0.4.11)で、2026年12月19日に公開されました。2026年12月25日に確認しました。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Kunは更新の速いデスクトップワークベンチで、READMEによるとコード、文書、エージェントとの会話を1つのローカルランタイムにまとめ、OllamaとLM Studioに対応しています。一方で、非商用ライセンスのため仕事での利用には書面の許可が必要で、ハードウェア要件は公開されておらず、サイトは中国語が先で、プライバシー・許可・速度に関する主張はここでは検証していません。まずライセンスを読み、機密性のないプロジェクトでローカルモデルを使って試してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Kun公式サイト](https://www.kun-agent.com) — 製品の概要。2026年12月25日に確認。',
          '[GitHubのKun](https://github.com/KunAgent/Kun) — README、リリースv0.4.11、インストーラー一覧。',
          '[Kunのライセンス](https://github.com/KunAgent/Kun/blob/master/LICENSE) — 開発元の表記付きPolyForm Noncommercial 1.0.0。',
          '[Kunのプライバシーポリシー](https://www.kun-agent.com/privacy/en) — 最終更新2026年10月17日。',
          '[ローカルモデルゲートウェイのガイド](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md) — ゲートウェイが公開する内容。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[OpenCodeレビュー](/ja/power-local-llm/opencode-review) — 多数の事業者に対応するオープンソースのターミナル型コーディングエージェント。',
          '[Gooseレビュー](/ja/power-local-llm/goose-review) — コーディングと自動化向けのローカルファーストのエージェント。',
          '[Atomic Botレビュー](/ja/power-local-llm/atomic-bot-review) — デスクトップアプリに同じPolyForm Noncommercialライセンスを採用する、デスクトップとクラウドのAI同僚。',
          '[Hermes Desktopレビュー](/ja/power-local-llm/hermes-desktop-review) — Hermes Agent用のコミュニティ製デスクトップアプリ。',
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
    title: 'Análise do Kun: a licença não comercial limita o uso profissional',
    seoTitle: 'Análise do Kun: licença limita o uso profissional',
    intro: 'O Kun é um espaço de trabalho de IA para macOS, Windows e Linux que, segundo o criador, reúne programação, trabalho com documentos e conversas com agentes em um único ambiente local. Esta análise reflete o README, a licença, as notas de versão e a política de privacidade, lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem o executou.',
    metaDescription: 'O Kun, espaço de trabalho de IA com Ollama e LM Studio, tem licença não comercial: o uso profissional exige permissão escrita. Plataformas e privacidade.',
    twitterDescription: 'O Kun, espaço de trabalho de IA com Ollama e LM Studio, tem licença não comercial: o uso profissional exige permissão escrita. Plataformas e privacidade.',
    audience: 'Pessoas que querem saber se o Kun usa modelos locais, o que a licença não comercial permite, o que sai do computador e quais afirmações as fontes não confirmam.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Kun',
    targetKeywords: [
      'análise do kun',
      'kun agent',
      'kun espaço de trabalho de ia',
      'kun-agent.com',
      'kun licença não comercial',
      'kun ollama lm studio',
      'kun agente de ia para desktop',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**O Kun (versão 0.4.11, publicada em 19 de dezembro de 2026) é um espaço de trabalho de IA para desktop com download público e sem preço informado, que pode usar modelos locais pelo Ollama ou LM Studio.** A licença PolyForm Noncommercial é o principal limite, e tudo o que se descreve aqui são afirmações do próprio projeto.',
    quickAnswerTop: {
      pt: {
        question: 'Posso usar o Kun no trabalho?',
        answer: 'Não por padrão. A licença só permite uso não comercial, então o uso profissional exige permissão por escrito do titular dos direitos. Empresas que queiram usá-lo internamente podem pedir por e-mail uma autorização escrita gratuita.',
        bullets: [
          'Há instaladores para macOS, Windows e Linux no GitHub Releases.',
          'Ele se conecta a servidores locais como Ollama e LM Studio, ou a provedores na nuvem com suas próprias chaves.',
          'Segundo o README, conversas e anotações ficam em arquivos locais.',
          'Voz, controle remoto e recursos para celular são extras opcionais.',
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
        label: 'Antes de instalar o Kun',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Kun?',
        anchor: 'what-is-kun',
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
            text: 'O Kun é um aplicativo para desktop que executa o trabalho com código, documentos e agentes em um único ambiente local e pode usar modelos locais ou na nuvem.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala um aplicativo, conecta um modelo como o Ollama ou uma chave de API na nuvem e trabalha em projetos com agentes que, segundo o projeto, pedem permissão antes de agir.',
          },
        ],
        items: [
          'Manutenção: a versão 0.4.11 foi publicada em 19 de dezembro de 2026, a mais recente de seis publicações desde 23 de novembro, e o repositório é de 21 de maio de 2026; nenhum aviso de projeto abandonado se aplica.',
          'Ambiente: o aplicativo de desktop e a TUI de terminal se conectam ao mesmo ambiente local, iniciado com `kun serve`.',
          'Modelos: servidores locais (Ollama, LM Studio) ou provedores e assinaturas na nuvem que você mesmo conecta.',
          'Criador: a política de privacidade cita o operador apenas como “Kun project maintainers”, sem endereço de empresa nem país.',
          'Base: README, notas de versão e política de privacidade, lidos em 25 de dezembro de 2026, sem teste prático.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem mediu o Kun. As afirmações sobre velocidade, qualidade e privacidade abaixo são do projeto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Kun',
        content: '**A licença do Kun é não comercial, e um modelo na nuvem envia seus pedidos ao provedor escolhido; confira os dois pontos antes de usá-lo no trabalho.**',
        items: [
          'O que o site não destaca: a [licença](https://github.com/KunAgent/Kun/blob/master/LICENSE) é a PolyForm Noncommercial 1.0.0, então uso comercial, serviços hospedados e integração em produtos comerciais exigem permissão escrita separada, e empresas podem pedir por e-mail uma autorização gratuita de uso interno.',
          'Limite conhecido: o assistente de voz de tela KunDive só existe para macOS e Windows, e, segundo as [notas da versão 0.4.11](https://github.com/KunAgent/Kun/releases/tag/v0.4.11), as compilações padrão abrem apenas seus modos somente leitura de orientação e demonstração.',
          'Cuidado: segundo o README, um modelo na nuvem recebe o contexto de cada pedido, e a [política de privacidade](https://www.kun-agent.com/privacy/en) do Kun cita a API oficial da DeepSeek como exemplo de provedor que processa dados na China.',
          'Alternativas: [OpenCode](/pt/power-local-llm/opencode-review) sob MIT, [Goose](/pt/power-local-llm/goose-review) sob Apache-2.0 ou [Hermes Desktop](/pt/power-local-llm/hermes-desktop-review).',
          'O que esta página acrescenta: licença, modelos locais e fluxo de dados reunidos em um só lugar.',
        ],
        note: 'Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Kun.',
      },
      overview: {
        id: 'what-is-kun',
        title: 'O que é o Kun?',
        content: [
          '**O Kun é um aplicativo de desktop multiplataforma com um único ambiente local que compartilha conversas, aprovações, memória e configuração de modelos entre suas telas de desktop e uma TUI de terminal.** Segundo o README, o Code reúne projetos com terminal, worktrees do Git e diffs; o Work, arquivos Markdown e Office, artigos científicos e LaTeX; e o Notebook abre arquivos Jupyter no Google Colab ou em servidores locais.',
          'O projeto está no GitHub como [KunAgent/Kun](https://github.com/KunAgent/Kun) e em [kun-agent.com](https://www.kun-agent.com), cuja página inicial mostra primeiro texto em chinês com um resumo em inglês. O README e as notas de versão também existem em inglês. O aviso da licença cita “xingyu” como titular dos direitos, e a política de privacidade cita “Kun project maintainers” como operador.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Kun é baixado pelo GitHub Releases, com um instalador por sistema operacional.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Mac, Apple Silicon',
            'Como obter': '[Kun-0.4.11-mac-arm64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-mac-arm64.dmg)',
          },
          {
            'Opção': 'Mac, Intel',
            'Como obter': '[Kun-0.4.11-mac-x64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-mac-x64.dmg)',
          },
          {
            'Opção': 'Windows (x64)',
            'Como obter': '[Kun-0.4.11-win-x64.exe](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-win-x64.exe)',
          },
          {
            'Opção': 'Linux (x86-64)',
            'Como obter': '[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-x86_64.AppImage) ou [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-amd64.deb)',
          },
          {
            'Opção': 'Linux (ARM64)',
            'Como obter': '[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-arm64.AppImage) ou [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-arm64.deb)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[kun-agent.com](https://www.kun-agent.com)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[kun-agent.com/privacy/en](https://www.kun-agent.com/privacy/en)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/KunAgent/Kun](https://github.com/KunAgent/Kun)',
          },
        ],
        note: 'Versão analisada: 0.4.11, publicada em 19 de dezembro de 2026 segundo a página de releases do GitHub, a atualização mais recente do projeto no momento da conferência. Os instaladores têm cerca de 257 a 330 MB, pelo tamanho dos arquivos da versão; os modelos são baixados à parte. Não foi encontrada página de preços nem plano pago; a PromptQuorum não baixou nem executou os instaladores.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        content: [
          '**As fontes não publicam mínimo de RAM nem de disco; o que você precisa depende principalmente do modelo que conectar.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que dizem as fontes': 'macOS (Apple Silicon e Intel), Windows x64, Linux x86-64 e ARM64',
          },
          {
            Item: 'Modelos locais',
            'O que dizem as fontes': 'Ollama, LM Studio ou outro servidor local',
          },
          {
            Item: 'Modelos na nuvem',
            'O que dizem as fontes': 'Suas próprias chaves de API, assinaturas ou agentes instalados',
          },
          {
            Item: 'Node.js',
            'O que dizem as fontes': 'Só para executar a partir do código-fonte (22.19 ou superior)',
          },
          {
            Item: 'Assistente de voz',
            'O que dizem as fontes': 'KunDive: somente macOS e Windows',
          },
          {
            Item: 'Leitura em voz alta',
            'O que dizem as fontes': 'Os arquivos de voz locais são baixados no primeiro uso',
          },
        ],
        note: 'Nenhum mínimo de hardware é publicado, então a velocidade no seu computador é desconhecida.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Tudo abaixo vem do README ou dos documentos do projeto; nada foi testado.**',
        ],
        items: [
          '**Code e Design.** Projetos com terminal, worktrees do Git, diffs e uma tela de design para protótipos de interface.',
          '**Work e artigos.** Arquivos Markdown e Office, uma biblioteca de PDFs para artigos científicos e projetos LaTeX com latexmk local ou um TinyTeX baixado sob demanda.',
          '**Agentes.** Agentes pessoais e externos, como Claude Code, Codex e OpenCode, na mesma conversa; o Autopilot só integra as mudanças localmente depois de verificações e revisão, e nunca as envia.',
          '**Modelos.** Predefinições para DeepSeek, OpenAI, Anthropic, Gemini, Ollama, LM Studio e outros, além de um [gateway de modelos local](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md) que dá a outras ferramentas um endereço estável.',
          '**Extensões.** Servidores MCP, Skills, tarefas agendadas e hooks de execução.',
          '**Voz e acesso remoto.** Ditado local com Whisper, leitura em voz alta local, e celulares pareados ou área de trabalho remota entre computadores.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o README, o Kun guarda conversas, aprovações, uso e anotações diárias no seu computador como registros locais e arquivos Markdown, e com modelos na nuvem só o contexto do pedido ativo sai para o provedor escolhido.** Chamadas de ferramentas, pastas de trabalho e permissões de área de trabalho remota pedem autorização antes.',
          'A [política de privacidade](https://www.kun-agent.com/privacy/en) do Kun, atualizada em 17 de outubro de 2026, abrange o site, o serviço de contas e o aplicativo para celular. O login usa Supabase e Cloudflare, o acesso com Google pede apenas identidade básica, e-mail e perfil, e o site usa o Cloudflare Web Analytics. O relé de controle remoto é hospedado pela Cloudflare e usa TLS, mas ainda não criptografia de ponta a ponta.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações dos responsáveis, não resultados de auditoria. A PromptQuorum não examinou o código-fonte a fundo nem inspecionou o tráfego de rede.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Pessoas físicas e estudantes** que querem um único espaço de trabalho de desktop para código, documentos e conversas com agentes e podem usá-lo sem fins comerciais.',
          '**Quem já usa Ollama ou LM Studio** e quer um aplicativo de agentes sobre um modelo local.',
          '**Usuários de vários agentes de programação** que querem reuni-los em uma conversa com aprovações compartilhadas.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade e velocidade.** O projeto não publica benchmark e a PromptQuorum não executou tarefas.',
          '**Afirmações de privacidade.** As declarações sobre processamento local e permissões não foram confrontadas com o código nem com o tráfego de rede.',
          '**Requisitos de hardware.** Nenhum mínimo de RAM, disco ou GPU é publicado.',
          '**Maturidade.** O repositório tem sete meses e lança versões rapidamente; no momento da leitura havia um problema aberto, relatado por usuário.',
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
            App: '[OpenCode](/pt/power-local-llm/opencode-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Núcleo gratuito / MIT',
            'Diferença principal': 'Agente de programação em terminal com muitos provedores, inclusive modelos locais',
          },
          {
            App: '[Goose](/pt/power-local-llm/goose-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Diferença principal': 'Agente local para programação e automação, sob a Linux Foundation',
          },
          {
            App: '[Atomic Bot](/pt/power-local-llm/atomic-bot-review)',
            Plataformas: 'Mac, Windows',
            'Preço / licença': 'Grátis localmente (PolyForm Noncommercial) / planos hospedados pagos',
            'Diferença principal': 'Colega de IA de desktop e nuvem baseado no OpenClaw',
          },
          {
            App: '[Hermes Desktop](/pt/power-local-llm/hermes-desktop-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'App de desktop da comunidade para o Hermes Agent com servidores locais ou provedores na nuvem',
          },
        ],
        note: 'Os dados dos concorrentes mudam com frequência; confirme preço, licença e plataformas na página de cada app. Nenhum foi testado contra o Kun.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Minha empresa pode usar o Kun?',
            a: 'O texto da licença oferece às empresas, mediante pedido por e-mail, uma autorização escrita gratuita de uso interno; serviços hospedados e revenda não estão cobertos. Isso não é aconselhamento jurídico.',
          },
          {
            q: 'O Kun funciona sem internet?',
            a: 'Segundo o README, você pode apontar o Kun para um servidor local como o Ollama, e segundo a documentação as vozes de leitura são baixadas no primeiro uso. A PromptQuorum não testou o Kun sem rede.',
          },
          {
            q: 'O Kun é de código aberto?',
            a: 'O código é público, mas a licença PolyForm Noncommercial limita o uso comercial, o que licenças de código aberto não fazem; “código disponível” descreve melhor.',
          },
          {
            q: 'Quem faz o Kun?',
            a: 'A política de privacidade cita “Kun project maintainers” e o aviso de licença cita “xingyu”; não há endereço de empresa, aviso legal nem país, por isso o diretório não mostra bandeira de sede.',
          },
          {
            q: 'Qual é a versão mais recente do Kun?',
            a: 'A versão mais recente no GitHub é a [v0.4.11](https://github.com/KunAgent/Kun/releases/tag/v0.4.11), publicada em 19 de dezembro de 2026. Conferido em 25 de dezembro de 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Kun é um espaço de trabalho de desktop de evolução rápida que, segundo o README, une código, documentos e conversas com agentes em um único ambiente local e funciona com Ollama e LM Studio. Em contrapartida, a licença não comercial exige permissão escrita para o uso profissional, não há requisitos de hardware publicados, o site começa em chinês e nenhuma das afirmações de privacidade, permissões ou velocidade foi testada aqui. Leia primeiro a licença e depois experimente o Kun em um projeto não sensível com um modelo local.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Kun](https://www.kun-agent.com) — resumo do produto, consultado em 25 de dezembro de 2026.',
          '[Kun no GitHub](https://github.com/KunAgent/Kun) — README, versão v0.4.11 e lista de instaladores.',
          '[Licença do Kun](https://github.com/KunAgent/Kun/blob/master/LICENSE) — PolyForm Noncommercial 1.0.0 com o aviso do criador.',
          '[Política de privacidade do Kun](https://www.kun-agent.com/privacy/en) — atualizada em 17 de outubro de 2026.',
          '[Guia do gateway de modelos local](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md) — o que o gateway expõe.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do OpenCode](/pt/power-local-llm/opencode-review) — um agente de programação de código aberto para terminal com muitos provedores.',
          '[Análise do Goose](/pt/power-local-llm/goose-review) — um agente local para programação e automação.',
          '[Análise do Atomic Bot](/pt/power-local-llm/atomic-bot-review) — um colega de IA de desktop e nuvem com a mesma licença PolyForm Noncommercial no app de desktop.',
          '[Análise do Hermes Desktop](/pt/power-local-llm/hermes-desktop-review) — um app de desktop da comunidade para o Hermes Agent.',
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
    title: 'مراجعة Kun: الترخيص غير التجاري يقيّد الاستخدام المهني',
    seoTitle: 'مراجعة Kun: الترخيص غير التجاري يقيّد الاستخدام المهني',
    intro: 'Kun مساحة عمل بالذكاء الاصطناعي لأنظمة macOS وWindows وLinux، تجمع بحسب مطوّريها البرمجة والعمل على المستندات ومحادثات الوكلاء في بيئة تشغيل محلية واحدة. تعتمد هذه المراجعة على ملف README والترخيص وملاحظات الإصدار وسياسة الخصوصية التي قُرئت في 25 ديسمبر 2026، ولم تثبّت PromptQuorum التطبيق ولم تشغّله.',
    metaDescription: 'Kun مساحة عمل بالذكاء الاصطناعي لسطح المكتب تدعم Ollama وLM Studio، وترخيصها غير تجاري: الاستخدام المهني يتطلب إذنًا مكتوبًا. المنصات والخصوصية.',
    twitterDescription: 'Kun مساحة عمل بالذكاء الاصطناعي لسطح المكتب تدعم Ollama وLM Studio، وترخيصها غير تجاري: الاستخدام المهني يتطلب إذنًا مكتوبًا. المنصات والخصوصية.',
    audience: 'من يريد معرفة ما إذا كان Kun يستخدم نماذج محلية، وما يسمح به ترخيصه غير التجاري، وما يغادر الجهاز، وما لم تؤكده المصادر.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Kun',
    targetKeywords: [
      'مراجعة kun',
      'kun agent',
      'مساحة عمل kun بالذكاء الاصطناعي',
      'kun-agent.com',
      'ترخيص kun غير تجاري',
      'kun ollama lm studio',
      'وكيل kun لسطح المكتب',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**Kun (الإصدار 0.4.11، المنشور في 19 ديسمبر 2026) مساحة عمل بالذكاء الاصطناعي لسطح المكتب، تنزيلها متاح للعموم ولا يُذكر لها سعر، ويمكنها استخدام نماذج محلية عبر Ollama أو LM Studio.** أبرز قيودها ترخيص PolyForm Noncommercial، وكل ما يرد هنا هو أقوال المشروع نفسه.',
    quickAnswerTop: {
      ar: {
        question: 'هل أستطيع استخدام Kun في العمل؟',
        answer: 'ليس افتراضيًا. يسمح الترخيص بالاستخدام غير التجاري فقط، لذا يتطلب الاستخدام في العمل إذنًا مكتوبًا من صاحب الحقوق. وتستطيع الشركات التي تريد استخدامه داخليًا طلب تصريح مكتوب مجاني عبر البريد الإلكتروني.',
        bullets: [
          'تتوفر مثبّتات لأنظمة macOS وWindows وLinux في GitHub Releases.',
          'يتصل بخوادم محلية مثل Ollama وLM Studio، أو بمزوّدين سحابيين بمفاتيحك الخاصة.',
          'بحسب README، تُحفظ المحادثات والملاحظات في ملفات محلية.',
          'الصوت والتحكم عن بُعد وميزات الهاتف إضافات اختيارية.',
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
        label: 'قبل تثبيت Kun',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Kun؟',
        anchor: 'what-is-kun',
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
            text: 'Kun تطبيق لسطح المكتب ينفّذ أعمال البرمجة والمستندات والوكلاء في بيئة تشغيل محلية واحدة ويستطيع استخدام نماذج محلية أو سحابية.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت تطبيقًا واحدًا، وتوصل نموذجًا مثل Ollama أو مفتاح API سحابيًا، وتعمل في مشاريع مع وكلاء يطلبون الإذن قبل التنفيذ بحسب المشروع.',
          },
        ],
        items: [
          'الصيانة: نُشر الإصدار 0.4.11 في 19 ديسمبر 2026 وهو أحدث ستة إصدارات منذ 23 نوفمبر، وأُنشئ المستودع في 21 مايو 2026؛ ولا ينطبق تحذير المشروع المتوقف.',
          'بيئة التشغيل: يتصل تطبيق سطح المكتب وواجهة الطرفية TUI ببيئة تشغيل محلية واحدة تبدأ بالأمر `kun serve`.',
          'النماذج: خوادم محلية (Ollama وLM Studio) أو مزوّدون واشتراكات سحابية توصلها بنفسك.',
          'الجهة المطوِّرة: تذكر سياسة الخصوصية المشغِّل باسم «Kun project maintainers» فقط، دون عنوان شركة أو بلد.',
          'الأساس: README وملاحظات الإصدار وسياسة الخصوصية، قُرئت في 25 ديسمبر 2026، دون تجربة عملية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Kun ولم تشغّله ولم تقِس أداءه. العبارات المتعلقة بالسرعة والجودة والخصوصية أدناه هي أقوال المشروع.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Kun',
        content: '**ترخيص Kun غير تجاري، والنموذج السحابي يرسل طلباتك إلى المزوّد الذي تختاره، فتحقق من الأمرين قبل استخدامه في العمل.**',
        items: [
          'ما لا يبرزه الموقع: [الترخيص](https://github.com/KunAgent/Kun/blob/master/LICENSE) هو PolyForm Noncommercial 1.0.0، فالاستخدام التجاري والخدمات المستضافة والدمج في منتجات تجارية تتطلب إذنًا مكتوبًا منفصلًا، ويمكن للشركات طلب تصريح مجاني للاستخدام الداخلي عبر البريد الإلكتروني.',
          'قيد معروف: مساعد الشاشة الصوتي KunDive متاح على macOS وWindows فقط، وتذكر [ملاحظات الإصدار 0.4.11](https://github.com/KunAgent/Kun/releases/tag/v0.4.11) أن النسخ القياسية تفتح فيه وضعي الإرشاد والجولة للقراءة فقط.',
          'احذر: بحسب README يتلقى النموذج السحابي سياق كل طلب، وتذكر [سياسة الخصوصية](https://www.kun-agent.com/privacy/en) في Kun واجهة DeepSeek الرسمية مثالًا على مزوّد يعالج البيانات في الصين.',
          'البدائل: [OpenCode](/ar/power-local-llm/opencode-review) بترخيص MIT، أو [Goose](/ar/power-local-llm/goose-review) بترخيص Apache-2.0، أو [Hermes Desktop](/ar/power-local-llm/hermes-desktop-review).',
          'ما تضيفه هذه الصفحة: حقائق الترخيص والنماذج المحلية وتدفق البيانات في مكان واحد.',
        ],
        note: 'قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Kun ولم تختبره.',
      },
      overview: {
        id: 'what-is-kun',
        title: 'ما هو Kun؟',
        content: [
          '**Kun تطبيق سطح مكتب متعدد المنصات تدعمه بيئة تشغيل محلية واحدة تتشارك فيها واجهات سطح المكتب وواجهة الطرفية TUI المحادثات والموافقات والذاكرة وإعداد النماذج.** بحسب README، يضم قسم Code مشاريع مع طرفية وworktrees في Git وفروقات الشيفرة، ويضم Work ملفات Markdown وOffice والأوراق العلمية وLaTeX، ويفتح Notebook ملفات Jupyter على Google Colab أو على خوادم محلية.',
          'ينشر المشروع على GitHub باسم [KunAgent/Kun](https://github.com/KunAgent/Kun) وعلى [kun-agent.com](https://www.kun-agent.com)، وتعرض صفحته الرئيسية نصًا صينيًا أولًا مع ملخص بالإنجليزية. ويتوفر README وملاحظات الإصدار بالإنجليزية أيضًا. يذكر إشعار الترخيص «xingyu» صاحبًا للحقوق، وتذكر سياسة الخصوصية «Kun project maintainers» مشغِّلًا.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُنزَّل Kun من GitHub Releases، بمثبّت واحد لكل نظام تشغيل.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'Mac، شريحة Apple',
            'طريقة الحصول عليه': '[Kun-0.4.11-mac-arm64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-mac-arm64.dmg)',
          },
          {
            'الخيار': 'Mac، معالج Intel',
            'طريقة الحصول عليه': '[Kun-0.4.11-mac-x64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-mac-x64.dmg)',
          },
          {
            'الخيار': 'Windows (x64)',
            'طريقة الحصول عليه': '[Kun-0.4.11-win-x64.exe](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-win-x64.exe)',
          },
          {
            'الخيار': 'Linux (x86-64)',
            'طريقة الحصول عليه': '[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-x86_64.AppImage) أو [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-amd64.deb)',
          },
          {
            'الخيار': 'Linux (ARM64)',
            'طريقة الحصول عليه': '[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-arm64.AppImage) أو [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-arm64.deb)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[kun-agent.com](https://www.kun-agent.com)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': '[kun-agent.com/privacy/en](https://www.kun-agent.com/privacy/en)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[github.com/KunAgent/Kun](https://github.com/KunAgent/Kun)',
          },
        ],
        note: 'الإصدار المراجَع: 0.4.11، نُشر في 19 ديسمبر 2026 بحسب صفحة الإصدارات على GitHub، وهو أحدث تحديث للمشروع وقت التحقق. تتراوح أحجام المثبّتات بين 257 و330 ميغابايت تقريبًا بحسب أحجام ملفات الإصدار؛ وتُنزَّل النماذج منفصلة. لم نجد صفحة أسعار ولا خطة مدفوعة؛ ولم تنزّل PromptQuorum المثبّتات ولم تشغّلها.',
      },
      requirements: {
        id: 'requirements',
        title: 'ما تحتاجه',
        content: [
          '**لا تنشر المصادر حدًّا أدنى للذاكرة العشوائية أو للقرص؛ وما تحتاجه يتوقف أساسًا على النموذج الذي توصله.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'macOS (Apple Silicon وIntel) وWindows x64 وLinux x86-64 وARM64',
          },
          {
            'البند': 'النماذج المحلية',
            'ما تقوله المصادر': 'Ollama أو LM Studio أو خادم محلي آخر',
          },
          {
            'البند': 'النماذج السحابية',
            'ما تقوله المصادر': 'مفاتيح API الخاصة بك أو اشتراكات أو وكلاء مثبّتون',
          },
          {
            'البند': 'Node.js',
            'ما تقوله المصادر': 'للتشغيل من الشيفرة المصدرية فقط (22.19 أو أحدث)',
          },
          {
            'البند': 'المساعد الصوتي',
            'ما تقوله المصادر': 'KunDive: على macOS وWindows فقط',
          },
          {
            'البند': 'القراءة بصوت عالٍ',
            'ما تقوله المصادر': 'تُنزَّل ملفات الصوت المحلية عند أول استخدام',
          },
        ],
        note: 'لا يُنشر حدّ أدنى للعتاد، لذا فالسرعة على جهازك مجهولة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل ما يلي مصدره README أو وثائق المشروع؛ ولم يُختبر منه شيء.**',
        ],
        items: [
          '**Code وDesign.** مشاريع مع طرفية وworktrees في Git وفروقات الشيفرة ولوحة تصميم لنماذج الواجهات الأولية.',
          '**Work والأوراق العلمية.** ملفات Markdown وOffice ومكتبة PDF للأوراق العلمية ومشاريع LaTeX مع latexmk محلي أو TinyTeX يُنزَّل عند الحاجة.',
          '**الوكلاء.** وكلاء شخصيون وخارجيون مثل Claude Code وCodex وOpenCode في المحادثة نفسها؛ ولا يدمج Autopilot التغييرات محليًا إلا بعد الفحوص والمراجعة، ولا يدفعها أبدًا.',
          '**النماذج.** إعدادات جاهزة لـ DeepSeek وOpenAI وAnthropic وGemini وOllama وLM Studio وغيرها، إضافة إلى [بوابة نماذج محلية](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md) تمنح الأدوات الأخرى نقطة اتصال ثابتة.',
          '**الإضافات.** خوادم MCP وSkills ومهام مجدولة وخطافات تشغيل.',
          '**الصوت والتحكم عن بُعد.** إملاء محلي عبر Whisper وقراءة محلية بصوت عالٍ، وهواتف مقترنة أو سطح مكتب بعيد بين حاسوبين.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب README يحتفظ Kun بالمحادثات والموافقات وبيانات الاستخدام والملاحظات اليومية على جهازك في سجلات محلية وملفات Markdown، ومع النماذج السحابية لا يغادر الجهازَ إلا سياق الطلب الجاري إلى المزوّد الذي اخترته.** وتطلب استدعاءات الأدوات ومجلدات العمل وأذونات سطح المكتب البعيد الإذن أولًا.',
          'تغطي [سياسة الخصوصية](https://www.kun-agent.com/privacy/en) في Kun، المحدّثة في 17 أكتوبر 2026، الموقع وخدمة الحسابات وتطبيق الهاتف. يستخدم تسجيل الدخول Supabase وCloudflare، ولا يطلب تسجيل الدخول عبر Google سوى الهوية الأساسية والبريد الإلكتروني والملف الشخصي، ويستخدم الموقع Cloudflare Web Analytics. وتستضيف Cloudflare مُرحِّل التحكم عن بُعد، وهو يستخدم TLS لكن ليس تشفيرًا من طرف إلى طرف بعد.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال الجهة المشغِّلة وليست نتائج تدقيق. لم تفحص PromptQuorum الشيفرة المصدرية بعمق ولم تراقب حركة الشبكة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**الأفراد والطلاب** الذين يريدون مساحة عمل واحدة على سطح المكتب للشيفرة والمستندات ومحادثات الوكلاء ويمكنهم استخدامها استخدامًا غير تجاري.',
          '**مستخدمو Ollama أو LM Studio** الذين يريدون تطبيق وكلاء فوق نموذج محلي.',
          '**مستخدمو عدة وكلاء برمجة** الذين يريدون جمعهم في محادثة واحدة بموافقات مشتركة.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الجودة والسرعة.** لا ينشر المشروع أي اختبار قياسي، ولم تنفّذ PromptQuorum مهامّ.',
          '**عبارات الخصوصية.** لم تُقارَن التصريحات عن المعالجة المحلية والأذونات بالشيفرة أو بحركة الشبكة.',
          '**متطلبات العتاد.** لا يُنشر حدّ أدنى للذاكرة أو القرص أو وحدة الرسوميات.',
          '**النضج.** عمر المستودع سبعة أشهر وإصداراته سريعة؛ وكانت هناك مشكلة واحدة أبلغ عنها مستخدم مفتوحة وقت القراءة.',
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
            'التطبيق': '[OpenCode](/ar/power-local-llm/opencode-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'النواة مجانية / MIT',
            'الفرق الرئيسي': 'وكيل برمجة يعمل في الطرفية مع مزوّدين كثر منهم النماذج المحلية',
          },
          {
            'التطبيق': '[Goose](/ar/power-local-llm/goose-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الرئيسي': 'وكيل محلي للبرمجة والأتمتة تحت مظلة Linux Foundation',
          },
          {
            'التطبيق': '[Atomic Bot](/ar/power-local-llm/atomic-bot-review)',
            'المنصات': 'Mac وWindows',
            'السعر / الترخيص': 'مجاني محليًا (PolyForm Noncommercial) / خطط مستضافة مدفوعة',
            'الفرق الرئيسي': 'زميل ذكاء اصطناعي لسطح المكتب والسحابة مبني على OpenClaw',
          },
          {
            'التطبيق': '[Hermes Desktop](/ar/power-local-llm/hermes-desktop-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'تطبيق مجتمعي لسطح المكتب لـ Hermes Agent مع خوادم محلية أو مزوّدين سحابيين',
          },
        ],
        note: 'تتغير بيانات المنافسين كثيرًا؛ تأكد من السعر والترخيص والمنصات في صفحة كل تطبيق. لم يُختبر أي منها مقابل Kun.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل تستطيع شركتي استخدام Kun؟',
            a: 'يعرض نص الترخيص على الشركات عند الطلب عبر البريد الإلكتروني تصريحًا مكتوبًا مجانيًا للاستخدام الداخلي؛ ولا يشمل الخدمات المستضافة ولا إعادة البيع. وهذا ليس استشارة قانونية.',
          },
          {
            q: 'هل يعمل Kun بدون إنترنت؟',
            a: 'بحسب README يمكنك توجيه Kun إلى خادم محلي مثل Ollama، وبحسب الوثائق تُنزَّل أصوات القراءة عند أول استخدام. ولم تختبر PromptQuorum تشغيل Kun دون شبكة.',
          },
          {
            q: 'هل Kun مفتوح المصدر؟',
            a: 'الشيفرة عامة، لكن ترخيص PolyForm Noncommercial يقيّد الاستخدام التجاري وهذا ما لا تفعله تراخيص المصادر المفتوحة؛ فوصف «المصدر متاح» أدق.',
          },
          {
            q: 'من يصنع Kun؟',
            a: 'تذكر سياسة الخصوصية «Kun project maintainers» ويذكر إشعار الترخيص «xingyu»؛ ولا يُذكر عنوان شركة ولا بيانات قانونية ولا بلد، لذا لا يعرض الدليل علم مقرّ.',
          },
          {
            q: 'ما أحدث إصدار من Kun؟',
            a: 'أحدث إصدار على GitHub هو [v0.4.11](https://github.com/KunAgent/Kun/releases/tag/v0.4.11)، نُشر في 19 ديسمبر 2026. جرى التحقق في 25 ديسمبر 2026.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Kun مساحة عمل سطح مكتب سريعة التطور تجمع بحسب README الشيفرة والمستندات ومحادثات الوكلاء في بيئة تشغيل محلية واحدة وتعمل مع Ollama وLM Studio. في المقابل يتطلب ترخيصه غير التجاري إذنًا مكتوبًا للاستخدام المهني، ولا تُنشر متطلبات العتاد، ويبدأ الموقع بالصينية، ولم يُختبر هنا أي من ادعاءات الخصوصية أو الأذونات أو السرعة. اقرأ الترخيص أولًا ثم جرّب Kun على مشروع غير حساس مع نموذج محلي.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Kun](https://www.kun-agent.com) — ملخص المنتج، جرى الاطلاع في 25 ديسمبر 2026.',
          '[Kun على GitHub](https://github.com/KunAgent/Kun) — README والإصدار v0.4.11 وقائمة المثبّتات.',
          '[ترخيص Kun](https://github.com/KunAgent/Kun/blob/master/LICENSE) — PolyForm Noncommercial 1.0.0 مع إشعار الجهة المطوِّرة.',
          '[سياسة الخصوصية في Kun](https://www.kun-agent.com/privacy/en) — محدّثة في 17 أكتوبر 2026.',
          '[دليل بوابة النماذج المحلية](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md) — ما تتيحه البوابة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة OpenCode](/ar/power-local-llm/opencode-review) — وكيل برمجة مفتوح المصدر للطرفية مع مزوّدين كثر.',
          '[مراجعة Goose](/ar/power-local-llm/goose-review) — وكيل محلي للبرمجة والأتمتة.',
          '[مراجعة Atomic Bot](/ar/power-local-llm/atomic-bot-review) — زميل ذكاء اصطناعي لسطح المكتب والسحابة بترخيص PolyForm Noncommercial نفسه لتطبيق سطح المكتب.',
          '[مراجعة Hermes Desktop](/ar/power-local-llm/hermes-desktop-review) — تطبيق مجتمعي لسطح المكتب لـ Hermes Agent.',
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
    title: 'Kun 点评：非商业许可限制工作场景使用',
    seoTitle: 'Kun 点评：非商业许可限制工作场景使用，含平台与隐私',
    intro: 'Kun 是适用于 macOS、Windows 和 Linux 的桌面 AI 工作台，据其开发方介绍，它把编程、文档处理和智能体对话放进同一个本地运行时。本文依据 2026 年 12 月 25 日阅读的 README、许可证、发布说明和隐私政策，PromptQuorum 未安装也未运行 Kun。',
    metaDescription: 'Kun 是支持 Ollama 和 LM Studio 的桌面 AI 工作台，其非商业许可证要求工作场景使用须获得书面许可。了解平台、本地模型与隐私。',
    twitterDescription: 'Kun 是支持 Ollama 和 LM Studio 的桌面 AI 工作台，其非商业许可证要求工作场景使用须获得书面许可。了解平台、本地模型与隐私。',
    audience: '想了解 Kun 能否使用本地模型、非商业许可证允许什么、哪些数据会离开本机，以及哪些说法来源未能证实的读者。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kun 点评',
    targetKeywords: [
      'kun 点评',
      'kun agent',
      'kun ai 工作台',
      'kun-agent.com',
      'kun 非商业许可证',
      'kun ollama lm studio',
      'kun 桌面 ai 智能体',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**Kun（0.4.11 版，2026 年 12 月 19 日发布）是一款提供公开下载、未标注价格的桌面 AI 工作台，可通过 Ollama 或 LM Studio 使用本地模型。** 它的 PolyForm Noncommercial 许可证是主要限制，文中所述行为均为项目自己的说法。',
    quickAnswerTop: {
      zh: {
        question: '可以在工作中使用 Kun 吗？',
        answer: '默认不可以。许可证只允许非商业使用，因此工作场景使用需要版权持有人的书面许可。想在公司内部使用的企业，可以通过电子邮件申请免费的书面授权。',
        bullets: [
          'GitHub Releases 上提供 macOS、Windows 和 Linux 安装包。',
          '可连接 Ollama、LM Studio 等本地服务器，或使用你自己密钥的云端服务商。',
          '据 README，对话线程和笔记保存为本地文件。',
          '语音、远程控制和手机功能均为可选扩展。',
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
        label: '安装 Kun 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Kun 是什么？',
        anchor: 'what-is-kun',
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
            text: 'Kun 是一款桌面应用，在同一个本地运行时中完成代码、文档和智能体工作，并可使用本地或云端模型。',
          },
          {
            type: 'plain-terms',
            text: '安装一个应用，连接 Ollama 之类的模型或云端 API 密钥，就能在项目中与智能体协作；据项目介绍，智能体在行动前会征求许可。',
          },
        ],
        items: [
          '维护情况：0.4.11 版于 2026 年 12 月 19 日发布，是 11 月 23 日以来的第六次发布，仓库创建于 2026 年 5 月 21 日；不适用项目停更警告。',
          '运行时：桌面应用与终端 TUI 连接同一个由 `kun serve` 启动的本地运行时。',
          '模型：本地服务器（Ollama、LM Studio），或由你自己连接的云端服务商与订阅。',
          '开发方：隐私政策只把运营者写作“Kun project maintainers”，没有公司地址或国家。',
          '依据：2026 年 12 月 25 日阅读的 README、发布说明和隐私政策，未做实际测试。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、运行或测量 Kun。下文关于速度、质量和隐私的说法均来自项目方。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Kun 之前',
        content: '**Kun 的许可证为非商业，云端模型会把你的提问发给你所选的服务商；用于工作之前请先核对这两点。**',
        items: [
          '官网没有突出的内容：[许可证](https://github.com/KunAgent/Kun/blob/master/LICENSE)为 PolyForm Noncommercial 1.0.0，因此商业使用、托管服务和集成到商业产品都需要另行取得书面许可，企业可通过电子邮件申请免费的内部使用授权。',
          '已知限制：语音屏幕助手 KunDive 仅支持 macOS 和 Windows，[0.4.11 发布说明](https://github.com/KunAgent/Kun/releases/tag/v0.4.11)称标准版本只开放其只读的“指引”和“演练”模式。',
          '需要注意：据 README，云端模型会收到每次请求的上下文；Kun 的[隐私政策](https://www.kun-agent.com/privacy)把官方 DeepSeek API 列为在中国处理数据的服务商示例。',
          '替代方案：采用 MIT 许可的 [OpenCode](/zh/power-local-llm/opencode-review)、采用 Apache-2.0 的 [Goose](/zh/power-local-llm/goose-review)，或 [Hermes Desktop](/zh/power-local-llm/hermes-desktop-review)。',
          '本页的补充：把许可证、本地模型和数据流向的事实汇总在一处。',
        ],
        note: '阅读日期：2026 年 12 月 25 日；PromptQuorum 未安装或测试 Kun。',
      },
      overview: {
        id: 'what-is-kun',
        title: 'Kun 是什么？',
        content: [
          '**Kun 是跨平台桌面应用，背后是单一的本地运行时，在桌面界面和终端 TUI 之间共享对话线程、审批、记忆和模型配置。** 据 README，Code 包含带终端、Git 工作树和差异对比的项目；Work 处理 Markdown、Office 文件、论文和 LaTeX；Notebook 可在 Google Colab 或本地服务器上打开 Jupyter 文件。',
          '项目在 GitHub 上为 [KunAgent/Kun](https://github.com/KunAgent/Kun)，官网为 [kun-agent.com](https://www.kun-agent.com)，首页先显示中文，附有英文摘要。README 和发布说明也有英文版。许可证声明把“xingyu”列为版权持有人，隐私政策则把“Kun project maintainers”列为运营者。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Kun 通过 GitHub Releases 下载，每个操作系统一个安装包。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Mac（Apple Silicon）',
            '获取方式': '[Kun-0.4.11-mac-arm64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-mac-arm64.dmg)',
          },
          {
            '选项': 'Mac（Intel）',
            '获取方式': '[Kun-0.4.11-mac-x64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-mac-x64.dmg)',
          },
          {
            '选项': 'Windows（x64）',
            '获取方式': '[Kun-0.4.11-win-x64.exe](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-win-x64.exe)',
          },
          {
            '选项': 'Linux（x86-64）',
            '获取方式': '[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-x86_64.AppImage) 或 [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-amd64.deb)',
          },
          {
            '选项': 'Linux（ARM64）',
            '获取方式': '[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-arm64.AppImage) 或 [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-arm64.deb)',
          },
          {
            '选项': '官网',
            '获取方式': '[kun-agent.com](https://www.kun-agent.com)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[kun-agent.com/privacy](https://www.kun-agent.com/privacy)',
          },
          {
            '选项': '源代码',
            '获取方式': '[github.com/KunAgent/Kun](https://github.com/KunAgent/Kun)',
          },
        ],
        note: '核对的版本：0.4.11，据 GitHub 发布页于 2026 年 12 月 19 日发布，是核对时项目的最新更新。按发布文件大小，安装包约 257 至 330 MB；模型另行下载。未找到价格页或付费方案；PromptQuorum 未下载也未运行这些安装包。',
      },
      requirements: {
        id: 'requirements',
        title: '配置要求',
        content: [
          '**来源没有公布最低内存或磁盘要求；所需配置主要取决于你连接的模型。**',
        ],
        columns: [
          '项目',
          '来源所述',
        ],
        rows: [
          {
            '项目': '操作系统',
            '来源所述': 'macOS（Apple Silicon 和 Intel）、Windows x64、Linux x86-64 和 ARM64',
          },
          {
            '项目': '本地模型',
            '来源所述': 'Ollama、LM Studio 或其他本地服务器',
          },
          {
            '项目': '云端模型',
            '来源所述': '你自己的 API 密钥、订阅或已安装的智能体',
          },
          {
            '项目': 'Node.js',
            '来源所述': '仅从源码运行时需要（22.19 或更高）',
          },
          {
            '项目': '语音助手',
            '来源所述': 'KunDive：仅 macOS 和 Windows',
          },
          {
            '项目': '朗读',
            '来源所述': '本地语音文件在首次使用时下载',
          },
        ],
        note: '没有公布最低硬件要求，因此在你的电脑上速度如何不得而知。',
      },
      features: {
        id: 'key-features',
        title: '来源已证实的功能',
        content: [
          '**以下内容均来自 README 或项目文档，均未经测试。**',
        ],
        items: [
          '**Code 与 Design。** 带终端、Git 工作树、差异对比的项目，以及用于界面原型的设计画布。',
          '**Work 与论文。** Markdown 和 Office 文件、PDF 论文库，以及使用本地 latexmk 或按需下载 TinyTeX 的 LaTeX 项目。',
          '**智能体。** 个人智能体和 Claude Code、Codex、OpenCode 等外部智能体可在同一对话中使用；Autopilot 只有在检查和审阅通过后才在本地合并更改，且从不自动推送。',
          '**模型。** 内置 DeepSeek、OpenAI、Anthropic、Gemini、Ollama、LM Studio 等预设，另有[本地模型网关](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md)，为其他工具提供稳定的接入点。',
          '**扩展。** MCP 服务器、Skills、定时任务和运行时钩子。',
          '**语音与远程。** 本地 Whisper 听写、本地朗读，以及配对手机或电脑到电脑的远程桌面。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据 README，Kun 把对话线程、审批、用量和每日笔记以本地日志和 Markdown 文件形式保存在你的电脑上；使用云端模型时，只有当前请求的上下文会发送给你所选的服务商。** 工具调用、工作目录和远程桌面授权都会先征求许可。',
          'Kun 的[隐私政策](https://www.kun-agent.com/privacy)最近更新于 2026 年 10 月 17 日，涵盖网站、账号服务和手机应用。登录使用 Supabase 和 Cloudflare，谷歌登录只请求基本身份、邮箱和个人资料，网站使用 Cloudflare Web Analytics。远程控制中继由 Cloudflare 托管，使用 TLS，但尚未提供端到端加密。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是运营方的说法，而非审计结果。PromptQuorum 未深入审查源代码，也未检查网络流量。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**个人用户和学生**：想用一个桌面工作台处理代码、文档和智能体对话，并且可以非商业使用。',
          '**已在用 Ollama 或 LM Studio 的人**：想在本地模型之上使用智能体应用。',
          '**同时使用多个编程智能体的人**：希望把它们放进同一个对话并共用审批。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**质量与速度。** 项目没有公布基准测试，PromptQuorum 也没有运行任务。',
          '**隐私说法。** 本地处理和授权方面的说明，没有与代码或网络流量核对。',
          '**硬件需求。** 没有公布最低内存、磁盘或 GPU 要求。',
          '**成熟度。** 仓库已有七个月，发布频繁；阅读时有一个用户反馈的问题仍未关闭。',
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
            '应用': '[OpenCode](/zh/power-local-llm/opencode-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '核心免费 / MIT',
            '主要区别': '终端优先的编程智能体，支持多家服务商，包括本地模型',
          },
          {
            '应用': '[Goose](/zh/power-local-llm/goose-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费 / Apache-2.0',
            '主要区别': '隶属 Linux 基金会、面向编程与自动化的本地优先智能体',
          },
          {
            '应用': '[Atomic Bot](/zh/power-local-llm/atomic-bot-review)',
            '平台': 'Mac、Windows',
            '价格 / 许可': '本地免费（PolyForm Noncommercial）/ 托管方案付费',
            '主要区别': '基于 OpenClaw 的桌面与云端 AI 同事',
          },
          {
            '应用': '[Hermes Desktop](/zh/power-local-llm/hermes-desktop-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费 / MIT',
            '主要区别': 'Hermes Agent 的社区桌面应用，可用本地服务器或云端服务商',
          },
        ],
        note: '竞品信息变化较快，请在各应用自己的页面确认当前价格、许可和平台。以上均未与 Kun 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '我的公司可以使用 Kun 吗？',
            a: '许可证文本向企业提供：经电子邮件申请，可获得免费的内部使用书面授权；托管服务和转售不在范围内。这不构成法律意见。',
          },
          {
            q: 'Kun 能离线使用吗？',
            a: '据 README，可以让 Kun 连接 Ollama 之类的本地服务器；据文档，朗读语音在首次使用时下载。PromptQuorum 未在断网状态下测试过 Kun。',
          },
          {
            q: 'Kun 是开源软件吗？',
            a: '代码是公开的，但 PolyForm Noncommercial 许可证限制商业使用，开源许可证则没有这类限制，所以称“源码可见”更准确。',
          },
          {
            q: 'Kun 是谁做的？',
            a: '隐私政策写的是“Kun project maintainers”，许可证声明写的是“xingyu”；没有给出公司地址、法律声明或国家，因此目录里不显示总部旗帜。',
          },
          {
            q: 'Kun 的最新版本是多少？',
            a: 'GitHub 上的最新发布是 [v0.4.11](https://github.com/KunAgent/Kun/releases/tag/v0.4.11)，发布于 2026 年 12 月 19 日。核对日期：2026 年 12 月 25 日。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Kun 是更新很快的桌面工作台，据其 README，它把代码、文档和智能体对话整合到一个本地运行时，并支持 Ollama 和 LM Studio。不足之处在于：非商业许可证要求工作场景使用须有书面许可，没有公布硬件要求，官网以中文为先，而隐私、授权和速度方面的说法在此都未经测试。请先阅读许可证，再用本地模型在不含敏感信息的项目上试用。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Kun 官网](https://www.kun-agent.com) — 产品概述，核对于 2026 年 12 月 25 日。',
          '[GitHub 上的 Kun](https://github.com/KunAgent/Kun/blob/master/README.zh-CN.md) — 中文 README、v0.4.11 发布和安装包列表。',
          '[Kun 许可证](https://github.com/KunAgent/Kun/blob/master/LICENSE) — PolyForm Noncommercial 1.0.0 及开发方声明。',
          '[Kun 隐私政策](https://www.kun-agent.com/privacy) — 最近更新于 2026 年 10 月 17 日。',
          '[本地模型网关指南](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md) — 网关对外提供的内容。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[OpenCode 点评](/zh/power-local-llm/opencode-review) — 支持多家服务商的开源终端编程智能体。',
          '[Goose 点评](/zh/power-local-llm/goose-review) — 面向编程与自动化的本地优先智能体。',
          '[Atomic Bot 点评](/zh/power-local-llm/atomic-bot-review) — 桌面端同样采用 PolyForm Noncommercial 许可的桌面与云端 AI 同事。',
          '[Hermes Desktop 点评](/zh/power-local-llm/hermes-desktop-review) — Hermes Agent 的社区桌面应用。',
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
    title: 'Kun 리뷰: 비상업 라이선스라 업무 사용에 제약',
    seoTitle: 'Kun 리뷰: 비상업 라이선스로 업무 사용 제한',
    intro: 'Kun은 macOS, Windows, Linux용 AI 워크벤치로, 개발 측 설명에 따르면 코딩, 문서 작업, 에이전트 대화를 하나의 로컬 런타임에 모읍니다. 이 리뷰는 2026년 12월 25일에 읽은 README, 라이선스, 릴리스 노트, 개인정보 처리방침을 바탕으로 하며, PromptQuorum은 Kun을 설치하거나 실행하지 않았습니다.',
    metaDescription: 'Ollama와 LM Studio를 지원하는 데스크톱 AI 워크벤치 Kun은 비상업 라이선스라 업무에 쓰려면 서면 허가가 필요합니다. 지원 플랫폼과 개인정보를 정리했습니다.',
    twitterDescription: 'Ollama와 LM Studio를 지원하는 데스크톱 AI 워크벤치 Kun은 비상업 라이선스라 업무에 쓰려면 서면 허가가 필요합니다. 지원 플랫폼과 개인정보를 정리했습니다.',
    audience: 'Kun이 로컬 모델을 쓸 수 있는지, 비상업 라이선스가 무엇을 허용하는지, 무엇이 기기 밖으로 나가는지, 출처로 확인하지 못한 주장이 무엇인지 알고 싶은 사람.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kun 리뷰',
    targetKeywords: [
      'kun 리뷰',
      'kun agent',
      'kun ai 워크벤치',
      'kun-agent.com',
      'kun 비상업 라이선스',
      'kun ollama lm studio',
      'kun 데스크톱 ai 에이전트',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**Kun(버전 0.4.11, 2026년 12월 19일 공개)은 공개 다운로드가 있고 가격이 표시되지 않은 데스크톱 AI 워크벤치로, Ollama나 LM Studio를 통해 로컬 모델을 쓸 수 있습니다.** 가장 큰 제약은 PolyForm Noncommercial 라이선스이며, 여기에 적은 동작은 모두 프로젝트 자체의 설명입니다.',
    quickAnswerTop: {
      ko: {
        question: 'Kun을 업무에 쓸 수 있나요?',
        answer: '기본적으로는 안 됩니다. 라이선스가 비상업적 이용만 허용하므로 업무에 쓰려면 저작권자의 서면 허가가 필요합니다. 사내에서 쓰려는 기업은 이메일로 무료 서면 허가를 요청할 수 있습니다.',
        bullets: [
          'GitHub Releases에 macOS, Windows, Linux용 설치 파일이 있습니다.',
          'Ollama, LM Studio 같은 로컬 서버나 본인 키를 쓰는 클라우드 제공업체에 연결합니다.',
          'README에 따르면 스레드와 메모는 로컬 파일로 저장됩니다.',
          '음성, 원격 제어, 휴대폰 기능은 선택 사항입니다.',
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
        label: 'Kun을 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Kun이란?',
        anchor: 'what-is-kun',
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
            text: 'Kun은 코드, 문서, 에이전트 작업을 하나의 로컬 런타임에서 실행하고 로컬 또는 클라우드 모델을 쓸 수 있는 데스크톱 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '앱 하나를 설치하고 Ollama 같은 모델이나 클라우드 API 키를 연결하면, 프로젝트 설명에 따라 행동 전에 허락을 구하는 에이전트와 프로젝트를 작업할 수 있습니다.',
          },
        ],
        items: [
          '유지 관리: 버전 0.4.11은 2026년 12월 19일에 공개된 11월 23일 이후 여섯 번째 릴리스이며 저장소는 2026년 5월 21일에 만들어졌습니다. 방치된 프로젝트 경고는 해당되지 않습니다.',
          '런타임: 데스크톱 앱과 터미널 TUI는 `kun serve`로 시작하는 같은 로컬 런타임에 연결됩니다.',
          '모델: 로컬 서버(Ollama, LM Studio) 또는 직접 연결하는 클라우드 제공업체와 구독.',
          '개발 측: 개인정보 처리방침은 운영자를 “Kun project maintainers”로만 적었으며 회사 주소나 국가는 없습니다.',
          '근거: 2026년 12월 25일에 읽은 README, 릴리스 노트, 개인정보 처리방침이며 직접 테스트는 하지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Kun을 설치, 실행, 측정하지 않았습니다. 아래의 속도, 품질, 개인정보 관련 진술은 프로젝트 측의 것입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Kun을 설치하기 전에',
        content: '**Kun의 라이선스는 비상업용이며, 클라우드 모델은 입력을 선택한 제공업체로 보냅니다. 업무에 쓰기 전에 두 가지를 확인하십시오.**',
        items: [
          '웹사이트가 앞세우지 않는 점: [라이선스](https://github.com/KunAgent/Kun/blob/master/LICENSE)는 PolyForm Noncommercial 1.0.0이므로 상업적 이용, 호스팅 서비스, 상용 제품 통합에는 별도의 서면 허가가 필요하며, 기업은 이메일로 사내 이용에 대한 무료 허가를 요청할 수 있습니다.',
          '알려진 제한: 음성 화면 어시스턴트 KunDive는 macOS와 Windows에서만 제공되며, [0.4.11 릴리스 노트](https://github.com/KunAgent/Kun/releases/tag/v0.4.11)에 따르면 표준 빌드는 읽기 전용 안내와 따라 하기 모드만 엽니다.',
          '주의: README에 따르면 클라우드 모델은 매 요청의 문맥을 받으며, Kun의 [개인정보 처리방침](https://www.kun-agent.com/privacy/en)은 공식 DeepSeek API를 중국에서 데이터를 처리하는 제공업체의 예로 듭니다.',
          '대안: MIT인 [OpenCode](/ko/power-local-llm/opencode-review), Apache-2.0인 [Goose](/ko/power-local-llm/goose-review), [Hermes Desktop](/ko/power-local-llm/hermes-desktop-review).',
          '이 페이지가 더하는 것: 라이선스, 로컬 모델, 데이터 흐름에 관한 사실을 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일에 확인했습니다. PromptQuorum은 Kun을 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-kun',
        title: 'Kun이란?',
        content: [
          '**Kun은 데스크톱 화면과 터미널 TUI가 스레드, 승인, 메모리, 모델 설정을 공유하는 단일 로컬 런타임 기반의 크로스 플랫폼 데스크톱 앱입니다.** README에 따르면 Code는 터미널, Git 워크트리, diff가 있는 프로젝트를, Work는 Markdown, Office 파일, 논문, LaTeX를 다루고, Notebook은 Google Colab이나 로컬 서버에서 Jupyter 파일을 엽니다.',
          '프로젝트는 GitHub의 [KunAgent/Kun](https://github.com/KunAgent/Kun)과 [kun-agent.com](https://www.kun-agent.com)에 공개되어 있으며, 홈페이지는 중국어가 먼저 나오고 영어 요약이 붙어 있습니다. README와 릴리스 노트에는 영어판도 있습니다. 라이선스 고지는 저작권자를 “xingyu”로, 개인정보 처리방침은 운영자를 “Kun project maintainers”로 적고 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '입수 방법',
        content: [
          '**Kun은 GitHub Releases에서 내려받으며 운영체제마다 설치 파일이 하나씩 있습니다.**',
        ],
        columns: [
          '항목',
          '입수 방법',
        ],
        rows: [
          {
            '항목': 'Mac, Apple Silicon',
            '입수 방법': '[Kun-0.4.11-mac-arm64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-mac-arm64.dmg)',
          },
          {
            '항목': 'Mac, Intel',
            '입수 방법': '[Kun-0.4.11-mac-x64.dmg](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-mac-x64.dmg)',
          },
          {
            '항목': 'Windows(x64)',
            '입수 방법': '[Kun-0.4.11-win-x64.exe](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-win-x64.exe)',
          },
          {
            '항목': 'Linux(x86-64)',
            '입수 방법': '[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-x86_64.AppImage) 또는 [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-amd64.deb)',
          },
          {
            '항목': 'Linux(ARM64)',
            '입수 방법': '[AppImage](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-arm64.AppImage) 또는 [.deb](https://github.com/KunAgent/Kun/releases/download/v0.4.11/Kun-0.4.11-linux-arm64.deb)',
          },
          {
            '항목': '웹사이트',
            '입수 방법': '[kun-agent.com](https://www.kun-agent.com)',
          },
          {
            '항목': '개인정보 처리방침',
            '입수 방법': '[kun-agent.com/privacy/en](https://www.kun-agent.com/privacy/en)',
          },
          {
            '항목': '소스 코드',
            '입수 방법': '[github.com/KunAgent/Kun](https://github.com/KunAgent/Kun)',
          },
        ],
        note: '확인한 버전: 0.4.11. GitHub 릴리스 페이지에 따르면 2026년 12월 19일에 공개되었으며, 확인 시점의 최신 업스트림 업데이트입니다. 설치 파일은 릴리스 파일 크기 기준으로 약 257~330MB이며 모델은 따로 내려받습니다. 가격 페이지나 유료 요금제는 찾지 못했습니다. PromptQuorum은 설치 파일을 내려받거나 실행하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 사양',
        content: [
          '**출처에는 최소 RAM이나 디스크 용량이 공개되어 있지 않으며, 필요한 사양은 주로 연결하는 모델에 따라 달라집니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': 'macOS(Apple Silicon, Intel), Windows x64, Linux x86-64 및 ARM64',
          },
          {
            '항목': '로컬 모델',
            '출처의 설명': 'Ollama, LM Studio 또는 다른 로컬 서버',
          },
          {
            '항목': '클라우드 모델',
            '출처의 설명': '본인의 API 키, 구독 또는 설치된 에이전트',
          },
          {
            '항목': 'Node.js',
            '출처의 설명': '소스에서 실행할 때만 필요(22.19 이상)',
          },
          {
            '항목': '음성 어시스턴트',
            '출처의 설명': 'KunDive: macOS와 Windows만 지원',
          },
          {
            '항목': '읽어 주기',
            '출처의 설명': '로컬 음성 파일은 처음 사용할 때 내려받음',
          },
        ],
        note: '최소 하드웨어 사양이 공개되어 있지 않아 사용 중인 컴퓨터에서의 속도는 알 수 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 내용은 모두 README 또는 프로젝트 문서에서 가져왔으며 직접 테스트하지 않았습니다.**',
        ],
        items: [
          '**Code와 Design.** 터미널, Git 워크트리, diff가 있는 프로젝트와 UI 프로토타입용 디자인 캔버스.',
          '**Work와 논문.** Markdown과 Office 파일, PDF 논문 라이브러리, 로컬 latexmk 또는 필요할 때 받는 TinyTeX를 쓰는 LaTeX 프로젝트.',
          '**에이전트.** 개인 에이전트와 Claude Code, Codex, OpenCode 같은 외부 에이전트를 한 대화에서 쓸 수 있습니다. Autopilot은 점검과 검토를 통과한 뒤에만 변경을 로컬에서 병합하며 푸시하지 않습니다.',
          '**모델.** DeepSeek, OpenAI, Anthropic, Gemini, Ollama, LM Studio 등의 프리셋과, 다른 도구에 안정적인 엔드포인트를 제공하는 [로컬 모델 게이트웨이](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md).',
          '**확장.** MCP 서버, Skills, 예약 작업, 런타임 훅.',
          '**음성과 원격.** 로컬 Whisper 음성 입력, 로컬 읽어 주기, 페어링한 휴대폰 또는 컴퓨터 간 원격 데스크톱.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**README에 따르면 Kun은 스레드, 승인, 사용량, 일일 메모를 로컬 로그와 Markdown 파일로 사용자 컴퓨터에 보관하며, 클라우드 모델을 쓸 때는 현재 요청의 문맥만 선택한 제공업체로 나갑니다.** 도구 호출, 작업 폴더, 원격 데스크톱 권한은 먼저 허락을 구합니다.',
          'Kun의 [개인정보 처리방침](https://www.kun-agent.com/privacy/en)(최종 갱신 2026년 10월 17일)은 웹사이트, 계정 서비스, 휴대폰 앱을 다룹니다. 로그인에는 Supabase와 Cloudflare를 쓰고, 구글 로그인은 기본 신원, 이메일, 프로필만 요청하며, 사이트는 Cloudflare Web Analytics를 씁니다. 원격 제어 중계는 Cloudflare가 호스팅하고 TLS를 쓰지만 종단 간 암호화는 아직 제공하지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 운영자의 진술이지 감사 결과가 아닙니다. PromptQuorum은 소스 코드를 깊이 검토하거나 네트워크 트래픽을 확인하지 않았습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**개인과 학생** 중 코드, 문서, 에이전트 대화를 하나의 데스크톱 워크벤치로 처리하고 싶으며 비상업적으로 쓸 수 있는 사람.',
          '**Ollama나 LM Studio를 이미 쓰는 사람** 중 로컬 모델 위에서 에이전트 앱을 쓰고 싶은 사람.',
          '**여러 코딩 에이전트를 쓰는 사람** 중 공통 승인으로 한 대화에 모으고 싶은 사람.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**품질과 속도.** 프로젝트는 벤치마크를 공개하지 않았고 PromptQuorum도 작업을 실행하지 않았습니다.',
          '**개인정보 진술.** 로컬 처리와 권한에 관한 설명을 코드나 네트워크 트래픽과 대조하지 않았습니다.',
          '**하드웨어 요구 사항.** 최소 RAM, 디스크, GPU가 공개되어 있지 않습니다.',
          '**성숙도.** 저장소는 7개월 되었고 릴리스가 빠릅니다. 확인 시점에 사용자가 보고한 문제 1건이 열려 있었습니다.',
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
            '앱': '[OpenCode](/ko/power-local-llm/opencode-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '핵심 무료 / MIT',
            '핵심 차이': '로컬 모델을 포함해 여러 제공업체를 지원하는 터미널 중심 코딩 에이전트',
          },
          {
            '앱': '[Goose](/ko/power-local-llm/goose-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '핵심 차이': 'Linux Foundation 산하의 코딩·자동화용 로컬 우선 에이전트',
          },
          {
            '앱': '[Atomic Bot](/ko/power-local-llm/atomic-bot-review)',
            '플랫폼': 'Mac, Windows',
            '가격 / 라이선스': '로컬 무료(PolyForm Noncommercial) / 호스팅 요금제 유료',
            '핵심 차이': 'OpenClaw 기반의 데스크톱·클라우드 AI 동료',
          },
          {
            '앱': '[Hermes Desktop](/ko/power-local-llm/hermes-desktop-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '로컬 서버 또는 클라우드 제공업체를 쓰는 Hermes Agent용 커뮤니티 데스크톱 앱',
          },
        ],
        note: '경쟁 제품 정보는 자주 바뀌므로 각 앱 페이지에서 가격, 라이선스, 플랫폼을 확인하십시오. 어느 것도 Kun과 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '회사에서 Kun을 쓸 수 있나요?',
            a: '라이선스 본문은 기업에 이메일 요청 시 사내 이용에 대한 무료 서면 허가를 제안합니다. 호스팅 서비스와 재판매는 대상이 아닙니다. 법률 자문이 아닙니다.',
          },
          {
            q: 'Kun은 인터넷 없이 작동하나요?',
            a: 'README에 따르면 Ollama 같은 로컬 서버를 지정할 수 있고, 문서에 따르면 읽어 주기 음성은 처음 사용할 때 받아옵니다. PromptQuorum은 네트워크를 끈 상태의 Kun을 테스트하지 않았습니다.',
          },
          {
            q: 'Kun은 오픈 소스인가요?',
            a: '코드는 공개되어 있지만 PolyForm Noncommercial 라이선스는 상업적 이용을 제한하며, 오픈 소스 라이선스에는 그런 제한이 없습니다. “소스 공개형”이라고 부르는 편이 정확합니다.',
          },
          {
            q: 'Kun은 누가 만드나요?',
            a: '개인정보 처리방침은 “Kun project maintainers”를, 라이선스 고지는 “xingyu”를 적었습니다. 회사 주소, 사업자 정보, 국가는 나와 있지 않아 디렉터리에 본사 국기를 표시하지 않습니다.',
          },
          {
            q: 'Kun의 최신 버전은 무엇인가요?',
            a: 'GitHub의 최신 릴리스는 [v0.4.11](https://github.com/KunAgent/Kun/releases/tag/v0.4.11)이며 2026년 12월 19일에 공개되었습니다. 2026년 12월 25일에 확인했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Kun은 업데이트가 빠른 데스크톱 워크벤치로, README에 따르면 코드, 문서, 에이전트 대화를 하나의 로컬 런타임에 모으고 Ollama와 LM Studio를 지원합니다. 반면 비상업 라이선스라 업무에 쓰려면 서면 허가가 필요하고, 하드웨어 요구 사항이 공개되지 않았으며, 사이트는 중국어가 먼저이고, 개인정보, 권한, 속도에 관한 주장은 여기서 테스트하지 않았습니다. 먼저 라이선스를 읽고, 민감하지 않은 프로젝트에서 로컬 모델로 시험해 보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Kun 웹사이트](https://www.kun-agent.com) — 제품 개요, 2026년 12월 25일 확인.',
          '[GitHub의 Kun](https://github.com/KunAgent/Kun) — README, 릴리스 v0.4.11, 설치 파일 목록.',
          '[Kun 라이선스](https://github.com/KunAgent/Kun/blob/master/LICENSE) — 개발 측 고지가 붙은 PolyForm Noncommercial 1.0.0.',
          '[Kun 개인정보 처리방침](https://www.kun-agent.com/privacy/en) — 최종 갱신 2026년 10월 17일.',
          '[로컬 모델 게이트웨이 안내](https://github.com/KunAgent/Kun/blob/master/docs/local-model-gateway.md) — 게이트웨이가 제공하는 내용.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[OpenCode 리뷰](/ko/power-local-llm/opencode-review) — 여러 제공업체를 지원하는 오픈 소스 터미널 코딩 에이전트.',
          '[Goose 리뷰](/ko/power-local-llm/goose-review) — 코딩과 자동화를 위한 로컬 우선 에이전트.',
          '[Atomic Bot 리뷰](/ko/power-local-llm/atomic-bot-review) — 데스크톱 앱에 같은 PolyForm Noncommercial 라이선스를 쓰는 데스크톱·클라우드 AI 동료.',
          '[Hermes Desktop 리뷰](/ko/power-local-llm/hermes-desktop-review) — Hermes Agent용 커뮤니티 데스크톱 앱.',
        ],
      },
    },
  },
}
