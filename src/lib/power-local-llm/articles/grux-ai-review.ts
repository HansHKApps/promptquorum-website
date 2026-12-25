// Grux AI Review
// Slug: grux-ai-review
// Sources read 2026-12-25, no hands-on testing: gruxai.com (home, /download, /privacy, /terms, /answers/local-ai-assistant-for-mac, /answers/grux-local-model),
// github.com/dotcomjack/grux (README, release v3.4.0 of 2026-12-16, issue 29). Free software: no storefront prices, so no currency localisation needed.
// HQ: privacy page names DotcomJack, Detroit, Michigan, United States -> US flag.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://gruxai.com/',
    nugget: {
      angle: 'Focus log asks Claude even on Ollama',
      fact: 'The maker’s local-assistant page says that with Ollama the model turn is local, but the Focus log, while on, sends a frame of your screen to Claude; Research needs a Brave Search key and Mailbox needs IMAP details.',
      sourceUrl: 'https://gruxai.com/answers/local-ai-assistant-for-mac/',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Grux AI Review: Runs on Ollama, but Focus Log Asks Claude',
    seoTitle: 'Grux AI Review: Local Chat, but Focus Log Asks Claude',
    intro: '[Grux AI](https://gruxai.com/) is a free, MIT-licensed AI agent for macOS 14 or later on Apple silicon. Per its website, it can run entirely on your Mac through Ollama and a model the maker trained for it, with an undo for its shell commands and a plain text log. This review covers version 3.4.0, released on 16 December 2026, and rests on the project website, its documentation pages and the GitHub repository, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'Grux AI review: free MIT Mac agent that runs on Ollama. Per its site, the Focus log sends a screen frame to Claude and some features need cloud keys.',
    twitterDescription: 'Grux AI review: free, MIT-licensed Mac agent. Chat can run on Ollama, but per its site the Focus log, Research and Mailbox need Claude or other outside services.',
    audience: 'Mac users who want an AI agent that can work on local models and need to know which features still call cloud services.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'grux ai review',
    targetKeywords: [
      'grux ai review',
      'grux ai',
      'grux ai mac',
      'local ai agent for mac',
      'open source ai agent macos',
      'grux local ollama',
    ],
    current_models_mentioned: [
      'Grux Local 2B',
      'Grux Local 4B',
      'Grux Local 9B',
      'Qwen 3.5',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
    ],
    leadAnswerBlock: '**Grux AI is a free, open source Mac agent that can run on your own Mac through Ollama, with an undo for its shell commands and a plain text log of what it ran.** **The thing to weigh: per its own site, chat can be fully local, but the Focus log sends a frame of your screen to Claude while it is on, and several features need outside accounts or keys.**',
    quickAnswerTop: {
      en: {
        question: 'Does Grux AI run fully on my own Mac?',
        answer: 'The model turn can. Per the maker, pointing Grux at Ollama, with its own Grux Local model or another one, keeps chat on your Mac with no key. Some features still use outside services: the Focus log sends a frame of your screen to Claude while it is on, Research needs a Brave Search key, and Mailbox needs your IMAP details.',
        bullets: [
          'MIT licence and free; you pay a model provider directly if you use one.',
          'macOS 14 or later on Apple silicon only; no Intel build.',
          'Signed with a Developer ID and notarized by Apple, per the maker.',
          'Latest release: 3.4.0, dated 16 December 2026.',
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
        label: 'Before You Install Grux AI',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Grux AI?',
        anchor: 'what-is-grux-ai',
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
            text: 'Grux AI is a free, MIT-licensed AI agent for Mac that can use a local model through Ollama and logs every command it runs.',
          },
          {
            type: 'plain-terms',
            text: 'You install it from a disk image, pick a model (Ollama on your Mac, an Anthropic key or an OpenAI-compatible endpoint) and it works with your mail, calendar, files and shell inside folders you choose.',
          },
        ],
        items: [
          'Price: free under the MIT licence; hosted model providers bill you directly.',
          'Platform: macOS 14 or later on Apple silicon; an Intel Mac cannot launch it.',
          'Local or cloud: per the maker, chat can run on Ollama with no key; Focus log, Research, Mailbox and Compare use outside services.',
          'Safety design: per the site, shell commands snapshot your project before anything destructive, and every command goes in a plain text log.',
          'Maintenance: release 3.4.0 is dated 16 December 2026, so no stale-project warning applies.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on public sources read on 25 December 2026. PromptQuorum has not run Grux AI, so how well it works is not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Grux AI',
        content: '**Check four things before you install Grux AI: which features use outside services, that it runs shell commands, that it needs Apple silicon, and what a first run asks for.**',
        items: [
          'Worth knowing first: with Ollama, the model turn is local, but the maker’s [local-assistant page](https://gruxai.com/answers/local-ai-assistant-for-mac/) says the Focus log, while on, sends a frame of your screen to Claude.',
          'Known limit: on the local Grux Local model, the home page says the undo and log suggestions are replaced by setup steps, because a small local model does not use those tools reliably yet. Research needs a Brave Search key and Mailbox needs your IMAP details, per the maker.',
          'Be careful: Grux can run shell commands. Per the site, commands run inside folders you choose, and a push, deploy, publish or sudo waits for your approval in the guarded mode; the [terms](https://gruxai.com/terms) say the software is provided as is with no warranty.',
          'Requirements: macOS 14 or later on Apple silicon, and Ollama is not installed by Grux; you install it yourself, per the [download page](https://gruxai.com/download/). Once a day the app asks GitHub for a newer version, which can be turned off in the settings, per the home page.',
          'Alternatives: [Zeno](/power-local-llm/zeno-review) is a free Mac workspace that bundles its own model, [Enconvo](/power-local-llm/enconvo-review) is a closed-source desktop assistant, and [Kerlig](/power-local-llm/kerlig-review) is a Mac writing and chat app; none was tested here.',
          'What this page adds: which parts of Grux stay on your Mac, which call outside services, and what to check before you let an agent run commands, in one place.',
        ],
        note: 'Read on 25 December 2026; these are the maker’s statements, not test results.',
      },
      overview: {
        id: 'what-is-grux-ai',
        title: 'What Is Grux AI?',
        content: [
          '**Grux AI is a native Mac app that works as an AI agent: it reads the window you are in, runs commands in folders you chose and connects to your mail, calendar and files.** Per its website, it has no account and no Grux server; chat goes straight from your Mac to the model you pick.',
          'The project is published on GitHub by DotcomJack under the MIT licence, with the website at [gruxai.com](https://gruxai.com/). Per its [privacy page](https://gruxai.com/privacy), it is built and maintained by DotcomJack in Detroit, Michigan, United States.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        itemHeadings: true,
        content: [
          '**Grux AI installs from a disk image or Homebrew; no terminal is needed for the disk image.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Disk image',
            'How to get it': 'Grux.dmg from the [download page](https://gruxai.com/download/) or the [Releases page](https://github.com/dotcomjack/grux/releases/latest); about 26.8 MB per the site',
          },
          {
            Option: 'Homebrew',
            'How to get it': 'brew install --cask dotcomjack/tap/grux, per the site and the repository',
          },
          {
            Option: 'Website',
            'How to get it': '[gruxai.com](https://gruxai.com/)',
          },
          {
            Option: 'Documentation',
            'How to get it': '[gruxai.com/docs](https://gruxai.com/docs/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/dotcomjack/grux](https://github.com/dotcomjack/grux)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[gruxai.com/privacy](https://gruxai.com/privacy)',
          },
        ],
        note: 'Version reviewed: 3.4.0, released on 16 December 2026 per GitHub, the latest release at the time of checking. Per the site, the app and disk image are signed with a Developer ID and notarized by Apple; PromptQuorum did not verify the signature.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        itemHeadings: true,
        content: [
          '**You need a Mac with Apple silicon and macOS 14 or later, plus one model for chat.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Mac',
            'What the sources say': 'Apple silicon and macOS 14 or later; the release ships one arm64 build, so an Intel Mac cannot launch it',
          },
          {
            Item: 'Model for chat',
            'What the sources say': 'Ollama on this Mac with no key, an Anthropic API key, or an OpenAI-compatible endpoint you add',
          },
          {
            Item: 'Grux Local sizes',
            'What the sources say': 'Per the maker: 2B for 8 GB Macs (text only), 4B for 16 GB, 9B for 24 GB and up, pulled through Ollama',
          },
          {
            Item: 'Ollama',
            'What the sources say': 'Not installed by Grux; you install it from ollama.com or with Homebrew',
          },
          {
            Item: 'Optional features',
            'What the sources say': 'Research wants a Brave Search key, Mailbox wants IMAP details, Compare wants a hosted and a local model',
          },
          {
            Item: 'Price',
            'What the sources say': 'Free; a hosted model provider bills you directly',
          },
        ],
        note: 'The model sizes and the task scores the maker publishes for Grux Local (for example 454 of 464 held-out tasks for the 4B) are the maker’s own measurements on its own tasks; PromptQuorum did not repeat them.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Each item comes from the website, its answer pages or the README; none was tested.**',
        ],
        items: [
          '**Shell with undo.** Per the site, the shell snapshots your project into a separate shadow repository before a command that looks destructive, and undo restores your files.',
          '**Plain text log.** Every command the shell runs and every file its file tool reads, refusals included, goes in a log on your Mac.',
          '**Approvals.** From chat, every shell command waits for your approval, and in guarded mode a push, deploy, publish or sudo does not run until you approve it.',
          '**Grux Local.** A model fine-tuned from Qwen 3.5 by the maker, in 2B, 4B and 9B sizes, which runs through Ollama.',
          '**Mail, calendar and files.** Reads them from the accounts already on your Mac, per the site, and offers a Command Panel with many tools.',
          '**Meetings.** Per the maker, meeting audio is transcribed on the device with WhisperKit.',
          '**Tool servers.** Version 3.4.0 adds MCP tool servers by web address, with sign-in through your browser or a pasted token.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the maker, there is no Grux account and no Grux server, and chat goes straight from your Mac to the model you chose.** The [local-assistant page](https://gruxai.com/answers/local-ai-assistant-for-mac/) says that with Ollama no token leaves the machine for the model turn, while with a hosted model that provider sees what you send. The README says the code has no analytics SDK, no crash reporter and no usage beacon.',
          '**Several things still go out.** The same page says the Focus log, while on, sends a frame of your screen to Claude even with Ollama. Once a day the app asks GitHub’s public release page for a newer version, which names your Grux and macOS versions and can be turned off in the settings, per the home page. Asking about the weather sends the place to Open-Meteo, per the README. One switch, off by default, can send some background jobs to a proxy you run yourself.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements, not audit results. PromptQuorum did not inspect Grux’s network traffic. An agent that runs shell commands and reads your mail and files needs the same care as any tool with that access; the terms say the software comes with no warranty.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Mac users who want an agent that can run on a local model** and are willing to install Ollama themselves.',
          '**People who want a record of every command an agent ran** and an undo for risky shell commands, as the maker describes them.',
          '**Users with 16 GB or more of memory,** who can run the 4B or 9B Grux Local sizes the maker recommends.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Agent quality.** PromptQuorum ran no tasks, so how well Grux and Grux Local do real work was not assessed; the maker’s task scores come from its own tests.',
          '**Safety of the shell and undo.** The snapshot and approval design is the maker’s description; PromptQuorum did not test it, so test it on your own cases first, as the terms advise.',
          '**Speed and fit.** The maker’s speed and memory figures come from its own Macs; none was measured here.',
          '**Open issue.** A user report, [issue 29](https://github.com/dotcomjack/grux/issues/29), says the watched-folder setup points to a missing Settings control; it was opened in November 2026.',
          '**Platforms.** There is no Intel, Windows or Linux build.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: [
          'Tool',
          'License',
          'Key difference',
        ],
        rows: [
          {
            Tool: '[Zeno](/power-local-llm/zeno-review)',
            License: 'Closed source',
            'Key difference': 'Free Mac workspace that bundles its own model and, per its maker, works on files offline',
          },
          {
            Tool: '[Enconvo](/power-local-llm/enconvo-review)',
            License: 'Proprietary (closed source)',
            'Key difference': 'Desktop assistant for Mac, Windows and Linux with local and cloud models, per its maker',
          },
          {
            Tool: '[Kerlig](/power-local-llm/kerlig-review)',
            License: 'Proprietary (closed source)',
            'Key difference': 'Mac writing and chat app with own API keys or local models, per its maker',
          },
        ],
        note: 'Licences and descriptions as listed in the directory entries; none was tested against Grux AI. Grux AI is MIT-licensed.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Grux AI free?',
            a: 'The code is MIT licensed and the site says there is no account and no subscription. A hosted model provider you connect bills you directly; with a local model through Ollama there is no running cost, per the maker.',
          },
          {
            q: 'Can Grux AI work offline?',
            a: 'Per the maker, the model turn can run offline through Ollama. Features about the network, such as Research and Mailbox, still need the network, and the Focus log sends a frame of your screen to Claude while it is on.',
          },
          {
            q: 'What does Grux AI need to run a local model?',
            a: 'Ollama, which you install yourself, and a model. The maker’s Grux Local comes in 2B, 4B and 9B sizes for 8 GB, 16 GB and 24 GB or more of memory, per its pages.',
          },
          {
            q: 'Does Grux AI run on Intel Macs or Windows?',
            a: 'No. The release ships one build for Apple silicon on macOS 14 or later, per the download page.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Grux AI suits Mac users who want an open source agent that can run on a local model and keeps a readable log and an undo for shell commands, and who will install Ollama and set up permissions themselves. Treat the local claim as applying to the model turn: leave the Focus log off if frames of your screen may not go to Claude, check which features want keys, and test the approval and undo behaviour on your own cases before trusting an agent with your shell. Anyone on an Intel Mac, Windows or Linux should look elsewhere.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Grux AI website](https://gruxai.com/) — official site, features and answers.',
          '[Download page](https://gruxai.com/download/) — requirements, first run and Homebrew.',
          '[Local AI assistant for Mac](https://gruxai.com/answers/local-ai-assistant-for-mac/) — what runs locally and what does not.',
          '[Grux Local](https://gruxai.com/answers/grux-local-model/) — the maker’s local model and its scores.',
          '[Privacy page](https://gruxai.com/privacy) — site privacy and operator address.',
          '[Terms](https://gruxai.com/terms) — licence and no-warranty terms.',
          '[Repository and README](https://github.com/dotcomjack/grux#readme) — features, privacy posture and MIT licence.',
          '[Release v3.4.0](https://github.com/dotcomjack/grux/releases/tag/v3.4.0) — release notes dated 16 December 2026.',
          '[Issue 29](https://github.com/dotcomjack/grux/issues/29) — user report on watched-folder setup.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Zeno](/power-local-llm/zeno-review) — free Mac workspace with a bundled model',
          '[Enconvo](/power-local-llm/enconvo-review) — desktop assistant with local and cloud models',
          '[Kerlig](/power-local-llm/kerlig-review) — Mac writing and chat app',
          '[Local AI software directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Grux AI Review: Runs on Ollama, but Focus Log Asks Claude',
      description: 'Grux AI review: free MIT Mac agent that runs on Ollama. Per its site, the Focus log sends a screen frame to Claude and some features need cloud keys.',
      url: 'https://www.promptquorum.com/power-local-llm/grux-ai-review',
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
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Grux AI',
          url: 'https://gruxai.com/',
          operatingSystem: 'macOS 14 or later (Apple silicon)',
          license: 'MIT',
          softwareVersion: '3.4.0',
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'USD',
          },
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/grux-ai-review',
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
          name: 'Grux AI Review',
          item: 'https://www.promptquorum.com/power-local-llm/grux-ai-review',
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
    title: 'Grux AI: läuft mit Ollama, doch das Focus log fragt Claude',
    seoTitle: 'Grux-AI-Rezension: Lokaler Chat, Focus log fragt Claude',
    intro: '[Grux AI](https://gruxai.com/) ist ein kostenloser KI-Agent unter MIT-Lizenz für macOS 14 oder neuer auf Apple Silicon. Laut Website kann er vollständig auf Ihrem Mac laufen, über Ollama und ein vom Hersteller dafür trainiertes Modell, mit einem Rückgängig für seine Shell-Befehle und einem Klartext-Protokoll. Diese Rezension behandelt Version 3.4.0 vom 16. Dezember 2026 und beruht auf der Projekt-Website, ihren Dokumentationsseiten und dem GitHub-Repository, gelesen am 25. Dezember 2026; PromptQuorum hat die Software weder installiert noch getestet.',
    metaDescription: 'Grux-AI-Rezension: kostenloser MIT-Mac-Agent mit Ollama. Laut Website sendet Focus log ein Bildschirmbild an Claude; manche Funktionen brauchen Schlüssel.',
    twitterDescription: 'Grux-AI-Rezension: kostenloser MIT-Mac-Agent. Der Chat kann mit Ollama laufen, doch laut Website brauchen Focus log, Research und Mailbox Claude oder andere externe Dienste.',
    audience: 'Mac-Nutzer, die einen KI-Agenten mit lokalen Modellen wollen und wissen müssen, welche Funktionen weiter Cloud-Dienste nutzen.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'grux ai rezension',
    targetKeywords: [
      'grux ai rezension',
      'grux ai',
      'grux ai mac',
      'lokaler ki agent mac',
      'open source ki agent macos',
      'grux local ollama',
    ],
    current_models_mentioned: [
      'Grux Local 2B',
      'Grux Local 4B',
      'Grux Local 9B',
      'Qwen 3.5',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
    ],
    leadAnswerBlock: '**Grux AI ist ein kostenloser Open-Source-Agent für den Mac, der über Ollama auf Ihrem eigenen Mac laufen kann, mit einem Rückgängig für Shell-Befehle und einem Klartext-Protokoll der ausgeführten Befehle.** **Abzuwägen ist: Laut eigener Website kann der Chat vollständig lokal laufen, doch das Focus log sendet bei Aktivierung einen Bildschirmausschnitt an Claude, und mehrere Funktionen brauchen externe Konten oder Schlüssel.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Grux AI vollständig auf meinem eigenen Mac?',
        answer: 'Der Modellschritt kann es. Laut Hersteller bleibt der Chat auf Ihrem Mac ohne Schlüssel, wenn Grux auf Ollama zeigt, mit dem eigenen Modell Grux Local oder einem anderen. Manche Funktionen nutzen weiter externe Dienste: Das Focus log sendet bei Aktivierung einen Bildschirmausschnitt an Claude, Research braucht einen Brave-Search-Schlüssel, Mailbox Ihre IMAP-Daten.',
        bullets: [
          'MIT-Lizenz und kostenlos; ein Modellanbieter wird direkt von Ihnen bezahlt.',
          'Nur macOS 14 oder neuer auf Apple Silicon; kein Intel-Build.',
          'Laut Hersteller mit Developer ID signiert und von Apple notarisiert.',
          'Neueste Version: 3.4.0 vom 16. Dezember 2026.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Kurze Antwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Vor der Installation von Grux AI',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Grux AI?',
        anchor: 'what-is-grux-ai',
      },
      {
        label: 'Bezug und Download',
        anchor: 'get-it',
      },
      {
        label: 'Voraussetzungen',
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
        label: 'Für wen es sich eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Konkurrenten und Alternativen',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Häufige Fragen',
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
        label: 'Weiterlesen',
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
            text: 'Grux AI ist ein kostenloser KI-Agent unter MIT-Lizenz für den Mac, der über Ollama ein lokales Modell nutzen kann und jeden ausgeführten Befehl protokolliert.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren ihn aus einem Disk-Image, wählen ein Modell (Ollama auf Ihrem Mac, einen Anthropic-Schlüssel oder einen OpenAI-kompatiblen Endpunkt) und er arbeitet mit Ihren E-Mails, Ihrem Kalender, Dateien und der Shell in Ordnern Ihrer Wahl.',
          },
        ],
        items: [
          'Preis: kostenlos unter der MIT-Lizenz; gehostete Modellanbieter rechnen direkt mit Ihnen ab.',
          'Plattform: macOS 14 oder neuer auf Apple Silicon; ein Intel-Mac kann ihn nicht starten.',
          'Lokal oder Cloud: Laut Hersteller kann der Chat ohne Schlüssel mit Ollama laufen; Focus log, Research, Mailbox und Compare nutzen externe Dienste.',
          'Sicherheitskonzept: Laut Website legt die Shell vor jedem zerstörerisch wirkenden Befehl einen Schnappschuss Ihres Projekts an, und jeder Befehl landet in einem Klartext-Protokoll.',
          'Pflege: Die Version 3.4.0 trägt das Datum 16. Dezember 2026, daher gilt keine Warnung vor einem veralteten Projekt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind öffentliche Quellen vom 25. Dezember 2026. PromptQuorum hat Grux AI nicht ausgeführt; wie gut es funktioniert, ist nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Grux AI',
        content: '**Prüfen Sie vor der Installation von Grux AI vier Dinge: welche Funktionen externe Dienste nutzen, dass es Shell-Befehle ausführt, dass es Apple Silicon braucht und was der erste Start verlangt.**',
        items: [
          'Zuerst wissenswert: Mit Ollama läuft der Modellschritt lokal, doch laut der [Seite des Herstellers zum lokalen Assistenten](https://gruxai.com/answers/local-ai-assistant-for-mac/) sendet das Focus log bei Aktivierung einen Bildschirmausschnitt an Claude.',
          'Bekannte Grenze: Beim lokalen Modell Grux Local werden laut Startseite die Vorschläge zu Rückgängig und Protokoll durch Einrichtungsschritte ersetzt, weil ein kleines lokales Modell diese Werkzeuge noch nicht zuverlässig nutzt. Research braucht laut Hersteller einen Brave-Search-Schlüssel, Mailbox Ihre IMAP-Daten.',
          'Vorsicht: Grux kann Shell-Befehle ausführen. Laut Website laufen Befehle in von Ihnen gewählten Ordnern, und im geschützten Modus warten Push, Deploy, Publish oder sudo auf Ihre Freigabe; die [Nutzungsbedingungen](https://gruxai.com/terms) nennen die Software „wie besehen“ und ohne Gewährleistung.',
          'Voraussetzungen: macOS 14 oder neuer auf Apple Silicon; Ollama installiert Grux nicht, das tun Sie selbst, laut der [Download-Seite](https://gruxai.com/download/). Einmal täglich fragt die App bei GitHub nach einer neuen Version; das lässt sich laut Startseite in den Einstellungen abschalten.',
          'Alternativen: [Zeno](/de/power-local-llm/zeno-review) ist ein kostenloser Mac-Arbeitsbereich mit eigenem Modell, [Enconvo](/de/power-local-llm/enconvo-review) ein Desktop-Assistent mit geschlossenem Quellcode und [Kerlig](/de/power-local-llm/kerlig-review) eine Mac-App zum Schreiben und Chatten; keines wurde hier getestet.',
          'Was diese Seite ergänzt: welche Teile von Grux auf Ihrem Mac bleiben, welche externe Dienste aufrufen und was Sie prüfen sollten, bevor ein Agent Befehle ausführt, an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026; es handelt sich um Aussagen des Herstellers, nicht um Testergebnisse.',
      },
      overview: {
        id: 'what-is-grux-ai',
        title: 'Was ist Grux AI?',
        content: [
          '**Grux AI ist eine native Mac-App, die als KI-Agent arbeitet: Sie liest das Fenster, in dem Sie sind, führt Befehle in von Ihnen gewählten Ordnern aus und verbindet sich mit Ihren E-Mails, Ihrem Kalender und Ihren Dateien.** Laut Website gibt es kein Konto und keinen Grux-Server; der Chat geht direkt von Ihrem Mac zum gewählten Modell.',
          'Das Projekt wird auf GitHub von DotcomJack unter der MIT-Lizenz veröffentlicht, die Website ist [gruxai.com](https://gruxai.com/). Laut [Datenschutzseite](https://gruxai.com/privacy) wird es von DotcomJack in Detroit, Michigan, USA, gebaut und gepflegt.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug und Download',
        itemHeadings: true,
        content: [
          '**Grux AI wird über ein Disk-Image oder Homebrew installiert; für das Disk-Image ist kein Terminal nötig.**',
        ],
        columns: [
          'Weg',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Weg: 'Disk-Image',
            'So erhalten Sie es': 'Grux.dmg von der [Download-Seite](https://gruxai.com/download/) oder der [Releases-Seite](https://github.com/dotcomjack/grux/releases/latest); laut Website etwa 26,8 MB',
          },
          {
            Weg: 'Homebrew',
            'So erhalten Sie es': 'brew install --cask dotcomjack/tap/grux, laut Website und Repository',
          },
          {
            Weg: 'Website',
            'So erhalten Sie es': '[gruxai.com](https://gruxai.com/)',
          },
          {
            Weg: 'Dokumentation',
            'So erhalten Sie es': '[gruxai.com/docs](https://gruxai.com/docs/)',
          },
          {
            Weg: 'Quellcode',
            'So erhalten Sie es': '[github.com/dotcomjack/grux](https://github.com/dotcomjack/grux)',
          },
          {
            Weg: 'Datenschutzerklärung',
            'So erhalten Sie es': '[gruxai.com/privacy](https://gruxai.com/privacy)',
          },
        ],
        note: 'Geprüfte Version: 3.4.0, laut GitHub am 16. Dezember 2026 veröffentlicht und zum Zeitpunkt der Prüfung die neueste. Laut Website sind App und Disk-Image mit einer Developer ID signiert und von Apple notarisiert; PromptQuorum hat die Signatur nicht geprüft.',
      },
      requirements: {
        id: 'requirements',
        title: 'Voraussetzungen',
        itemHeadings: true,
        content: [
          '**Sie brauchen einen Mac mit Apple Silicon und macOS 14 oder neuer sowie ein Modell für den Chat.**',
        ],
        columns: [
          'Punkt',
          'Laut Quellen',
        ],
        rows: [
          {
            Punkt: 'Mac',
            'Laut Quellen': 'Apple Silicon und macOS 14 oder neuer; das Release enthält nur einen arm64-Build, ein Intel-Mac kann es nicht starten',
          },
          {
            Punkt: 'Modell für den Chat',
            'Laut Quellen': 'Ollama auf diesem Mac ohne Schlüssel, ein Anthropic-API-Schlüssel oder ein OpenAI-kompatibler Endpunkt, den Sie hinzufügen',
          },
          {
            Punkt: 'Grux-Local-Größen',
            'Laut Quellen': 'Laut Hersteller: 2B für Macs mit 8 GB (nur Text), 4B für 16 GB, 9B für 24 GB und mehr, über Ollama geladen',
          },
          {
            Punkt: 'Ollama',
            'Laut Quellen': 'Wird nicht von Grux installiert; Sie installieren es von ollama.com oder mit Homebrew',
          },
          {
            Punkt: 'Optionale Funktionen',
            'Laut Quellen': 'Research will einen Brave-Search-Schlüssel, Mailbox IMAP-Daten, Compare ein gehostetes und ein lokales Modell',
          },
          {
            Punkt: 'Preis',
            'Laut Quellen': 'Kostenlos; ein gehosteter Modellanbieter rechnet direkt mit Ihnen ab',
          },
        ],
        note: 'Die vom Hersteller veröffentlichten Modellgrößen und Aufgabenwerte für Grux Local (etwa 454 von 464 zurückgehaltenen Aufgaben beim 4B) sind eigene Messungen des Herstellers auf eigenen Aufgaben; PromptQuorum hat sie nicht wiederholt.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt stammt von der Website, ihren Antwortseiten oder der README; nichts wurde getestet.**',
        ],
        items: [
          '**Shell mit Rückgängig.** Laut Website legt die Shell vor einem Befehl, der zerstörerisch aussieht, einen Schnappschuss Ihres Projekts in einem separaten Schattenrepository an, und Rückgängig stellt Ihre Dateien wieder her.',
          '**Klartext-Protokoll.** Jeder Befehl der Shell und jede Datei, die das Datei-Werkzeug liest, einschließlich Ablehnungen, landet in einem Protokoll auf Ihrem Mac.',
          '**Freigaben.** Im Chat wartet jeder Shell-Befehl auf Ihre Freigabe, und im geschützten Modus läuft ein Push, Deploy, Publish oder sudo erst nach Ihrer Freigabe.',
          '**Grux Local.** Ein vom Hersteller aus Qwen 3.5 feinabgestimmtes Modell in den Größen 2B, 4B und 9B, das über Ollama läuft.',
          '**E-Mail, Kalender und Dateien.** Laut Website liest es sie aus den bereits auf Ihrem Mac vorhandenen Konten und bietet ein Command Panel mit vielen Werkzeugen.',
          '**Meetings.** Laut Hersteller wird Meeting-Audio auf dem Gerät mit WhisperKit transkribiert.',
          '**Tool-Server.** Version 3.4.0 fügt MCP-Tool-Server per Webadresse hinzu, mit Anmeldung über den Browser oder einem eingefügten Token.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Hersteller gibt es kein Grux-Konto und keinen Grux-Server, und der Chat geht direkt von Ihrem Mac zum gewählten Modell.** Die [Seite zum lokalen Assistenten](https://gruxai.com/answers/local-ai-assistant-for-mac/) sagt, dass mit Ollama für den Modellschritt kein Token den Rechner verlässt, während bei einem gehosteten Modell dieser Anbieter sieht, was Sie senden. Die README sagt, der Code enthalte kein Analyse-SDK, keinen Absturzmelder und keinen Nutzungs-Beacon.',
          '**Einiges geht dennoch nach außen.** Dieselbe Seite sagt, dass das Focus log bei Aktivierung auch mit Ollama einen Bildschirmausschnitt an Claude sendet. Einmal täglich fragt die App die öffentliche Release-Seite von GitHub nach einer neuen Version, was Ihre Grux- und macOS-Version nennt und laut Startseite in den Einstellungen abschaltbar ist. Eine Wetterfrage sendet den Ort an Open-Meteo, laut README. Ein standardmäßig ausgeschalteter Schalter kann einige Hintergrundaufgaben an einen Proxy senden, den Sie selbst betreiben.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr von Grux nicht untersucht. Ein Agent, der Shell-Befehle ausführt und Ihre E-Mails und Dateien liest, verlangt dieselbe Sorgfalt wie jedes Werkzeug mit diesem Zugriff; laut Nutzungsbedingungen gibt es keine Gewährleistung.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es sich eignet',
        items: [
          '**Mac-Nutzer, die einen Agenten mit lokalem Modell wollen** und Ollama selbst installieren.',
          '**Menschen, die ein Protokoll jedes ausgeführten Befehls** und ein Rückgängig für riskante Shell-Befehle wünschen, wie der Hersteller sie beschreibt.',
          '**Nutzer mit 16 GB Speicher oder mehr,** die die vom Hersteller empfohlenen Größen 4B oder 9B von Grux Local nutzen können.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Qualität des Agenten.** PromptQuorum hat keine Aufgaben ausgeführt, daher ist nicht bewertet, wie gut Grux und Grux Local echte Arbeit erledigen; die Aufgabenwerte des Herstellers stammen aus seinen eigenen Tests.',
          '**Sicherheit von Shell und Rückgängig.** Schnappschuss- und Freigabekonzept sind die Beschreibung des Herstellers; PromptQuorum hat sie nicht getestet, prüfen Sie sie daher zuerst an Ihren eigenen Fällen, wie die Nutzungsbedingungen raten.',
          '**Tempo und Passung.** Die Geschwindigkeits- und Speicherwerte des Herstellers stammen von seinen eigenen Macs; keiner wurde hier gemessen.',
          '**Offenes Issue.** Ein Nutzerbericht, [Issue 29](https://github.com/dotcomjack/grux/issues/29), sagt, die Einrichtung überwachter Ordner verweise auf eine fehlende Einstellung; er wurde im November 2026 eröffnet.',
          '**Plattformen.** Es gibt keinen Build für Intel, Windows oder Linux.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Konkurrenten und Alternativen',
        itemHeadings: true,
        columns: [
          'Tool',
          'Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            Tool: '[Zeno](/de/power-local-llm/zeno-review)',
            Lizenz: 'Geschlossener Quellcode',
            'Wichtigster Unterschied': 'Kostenloser Mac-Arbeitsbereich mit eigenem Modell, der laut Hersteller Dateien offline bearbeitet',
          },
          {
            Tool: '[Enconvo](/de/power-local-llm/enconvo-review)',
            Lizenz: 'Proprietär (geschlossener Quellcode)',
            'Wichtigster Unterschied': 'Desktop-Assistent für Mac, Windows und Linux mit lokalen und Cloud-Modellen, laut Hersteller',
          },
          {
            Tool: '[Kerlig](/de/power-local-llm/kerlig-review)',
            Lizenz: 'Proprietär (geschlossener Quellcode)',
            'Wichtigster Unterschied': 'Mac-App zum Schreiben und Chatten mit eigenen API-Schlüsseln oder lokalen Modellen, laut Hersteller',
          },
        ],
        note: 'Lizenzen und Beschreibungen wie in den Verzeichniseinträgen; keines wurde gegen Grux AI getestet. Grux AI steht unter der MIT-Lizenz.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Grux AI kostenlos?',
            a: 'Der Code steht unter der MIT-Lizenz, und laut Website gibt es kein Konto und kein Abo. Ein angebundener gehosteter Modellanbieter rechnet direkt mit Ihnen ab; mit einem lokalen Modell über Ollama betragen die laufenden Kosten laut Hersteller 0 $.',
          },
          {
            q: 'Kann Grux AI offline arbeiten?',
            a: 'Laut Hersteller kann der Modellschritt über Ollama offline laufen. Funktionen rund ums Netz, etwa Research und Mailbox, brauchen weiter das Netz, und das Focus log sendet bei Aktivierung einen Bildschirmausschnitt an Claude.',
          },
          {
            q: 'Was braucht Grux AI für ein lokales Modell?',
            a: 'Ollama, das Sie selbst installieren, und ein Modell. Das Grux Local des Herstellers gibt es laut seinen Seiten in den Größen 2B, 4B und 9B für 8 GB, 16 GB und 24 GB oder mehr Speicher.',
          },
          {
            q: 'Läuft Grux AI auf Intel-Macs oder Windows?',
            a: 'Nein. Das Release enthält laut Download-Seite nur einen Build für Apple Silicon unter macOS 14 oder neuer.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Grux AI eignet sich für Mac-Nutzer, die einen Open-Source-Agenten mit lokalem Modell, lesbarem Protokoll und Rückgängig für Shell-Befehle wollen und Ollama sowie die Berechtigungen selbst einrichten. Beziehen Sie die Aussage „lokal“ auf den Modellschritt: Lassen Sie das Focus log aus, wenn Bildschirmausschnitte nicht an Claude gehen dürfen, prüfen Sie, welche Funktionen Schlüssel wollen, und testen Sie Freigabe und Rückgängig an eigenen Fällen, bevor Sie einem Agenten Ihre Shell anvertrauen. Wer einen Intel-Mac, Windows oder Linux nutzt, sollte anderswo suchen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Grux-AI-Website](https://gruxai.com/) — offizielle Seite, Funktionen und Antworten.',
          '[Download-Seite](https://gruxai.com/download/) — Voraussetzungen, erster Start und Homebrew.',
          '[Lokaler KI-Assistent für den Mac](https://gruxai.com/answers/local-ai-assistant-for-mac/) — was lokal läuft und was nicht.',
          '[Grux Local](https://gruxai.com/answers/grux-local-model/) — das lokale Modell des Herstellers und seine Werte.',
          '[Datenschutzseite](https://gruxai.com/privacy) — Datenschutz der Website und Anschrift des Betreibers.',
          '[Nutzungsbedingungen](https://gruxai.com/terms) — Lizenz und Haftungsausschluss.',
          '[Repository und README](https://github.com/dotcomjack/grux#readme) — Funktionen, Datenschutzhaltung und MIT-Lizenz.',
          '[Release v3.4.0](https://github.com/dotcomjack/grux/releases/tag/v3.4.0) — Versionshinweise vom 16. Dezember 2026.',
          '[Issue 29](https://github.com/dotcomjack/grux/issues/29) — Nutzerbericht zur Einrichtung überwachter Ordner.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Zeno](/de/power-local-llm/zeno-review) — kostenloser Mac-Arbeitsbereich mit mitgeliefertem Modell',
          '[Enconvo](/de/power-local-llm/enconvo-review) — Desktop-Assistent mit lokalen und Cloud-Modellen',
          '[Kerlig](/de/power-local-llm/kerlig-review) — Mac-App zum Schreiben und Chatten',
          '[Verzeichnis für Software für lokale KI](/de/directory) — der vollständige Katalog der Werkzeuge für lokale KI.',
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
    title: 'Grux AI : tourne avec Ollama, mais Focus log interroge Claude',
    seoTitle: 'Avis Grux AI : chat local, mais Focus log interroge Claude',
    intro: '[Grux AI](https://gruxai.com/) est un agent d’IA gratuit sous licence MIT pour macOS 14 ou plus récent sur puce Apple. Selon son site, il peut fonctionner entièrement sur votre Mac via Ollama et un modèle entraîné par l’éditeur à cet effet, avec une annulation pour ses commandes shell et un journal en texte brut. Cet avis porte sur la version 3.4.0, publiée le 16 décembre 2026, et repose sur le site du projet, ses pages de documentation et le dépôt GitHub, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installée ni testée.',
    metaDescription: 'Avis Grux AI : agent Mac gratuit MIT avec Ollama. Selon son site, Focus log envoie une image de l’écran à Claude ; certaines fonctions exigent des clés.',
    twitterDescription: 'Avis Grux AI : agent Mac gratuit sous licence MIT. Le chat peut tourner avec Ollama, mais selon son site Focus log, Research et Mailbox exigent Claude ou d’autres services externes.',
    audience: 'Les utilisateurs de Mac qui veulent un agent d’IA avec des modèles locaux et doivent savoir quelles fonctions utilisent encore des services cloud.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis grux ai',
    targetKeywords: [
      'avis grux ai',
      'grux ai',
      'grux ai mac',
      'agent ia local mac',
      'agent ia open source macos',
      'grux local ollama',
    ],
    current_models_mentioned: [
      'Grux Local 2B',
      'Grux Local 4B',
      'Grux Local 9B',
      'Qwen 3.5',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
    ],
    leadAnswerBlock: '**Grux AI est un agent Mac gratuit et open source qui peut tourner sur votre propre Mac via Ollama, avec une annulation pour les commandes shell et un journal en texte brut des commandes exécutées.** **À peser : selon son propre site, le chat peut être entièrement local, mais Focus log envoie une image de votre écran à Claude lorsqu’il est activé, et plusieurs fonctions exigent des comptes ou des clés externes.**',
    quickAnswerTop: {
      fr: {
        question: 'Grux AI fonctionne-t-il entièrement sur mon propre Mac ?',
        answer: 'L’étape du modèle, oui. Selon l’éditeur, pointer Grux vers Ollama, avec son propre modèle Grux Local ou un autre, garde le chat sur votre Mac sans clé. Certaines fonctions utilisent encore des services externes : Focus log envoie une image de l’écran à Claude lorsqu’il est activé, Research exige une clé Brave Search et Mailbox vos identifiants IMAP.',
        bullets: [
          'Licence MIT et gratuit ; vous payez directement un fournisseur de modèle, le cas échéant.',
          'macOS 14 ou plus récent sur puce Apple uniquement ; pas de version Intel.',
          'Signé avec un Developer ID et notarisé par Apple, selon l’éditeur.',
          'Dernière version : 3.4.0, datée du 16 décembre 2026.',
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
        label: 'Avant d’installer Grux AI',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Grux AI ?',
        anchor: 'what-is-grux-ai',
      },
      {
        label: 'Obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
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
        label: 'À qui il convient',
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
            text: 'Grux AI est un agent d’IA gratuit sous licence MIT pour Mac, qui peut utiliser un modèle local via Ollama et journalise chaque commande exécutée.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’installez depuis une image disque, choisissez un modèle (Ollama sur votre Mac, une clé Anthropic ou un point d’accès compatible OpenAI) et il travaille avec votre messagerie, votre calendrier, vos fichiers et le shell dans les dossiers que vous choisissez.',
          },
        ],
        items: [
          'Prix : gratuit sous licence MIT ; les fournisseurs de modèles hébergés vous facturent directement.',
          'Plateforme : macOS 14 ou plus récent sur puce Apple ; un Mac Intel ne peut pas le lancer.',
          'Local ou cloud : selon l’éditeur, le chat peut tourner avec Ollama sans clé ; Focus log, Research, Mailbox et Compare utilisent des services externes.',
          'Conception de sécurité : selon le site, le shell fait un instantané de votre projet avant toute commande destructrice, et chaque commande va dans un journal en texte brut.',
          'Maintenance : la version 3.4.0 est datée du 16 décembre 2026, donc aucun avertissement de projet abandonné ne s’applique.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur des sources publiques lues le 25 décembre 2026. PromptQuorum n’a pas exécuté Grux AI ; son bon fonctionnement n’est pas évalué.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Grux AI',
        content: '**Vérifiez quatre points avant d’installer Grux AI : quelles fonctions utilisent des services externes, qu’il exécute des commandes shell, qu’il exige une puce Apple et ce que demande le premier lancement.**',
        items: [
          'À savoir d’abord : avec Ollama, l’étape du modèle est locale, mais d’après la [page de l’éditeur sur l’assistant local](https://gruxai.com/answers/local-ai-assistant-for-mac/), Focus log envoie une image de l’écran à Claude lorsqu’il est activé.',
          'Limite connue : avec le modèle local Grux Local, la page d’accueil indique que les suggestions d’annulation et de journal sont remplacées par des étapes de configuration, car un petit modèle local n’utilise pas encore ces outils de façon fiable. Research exige une clé Brave Search et Mailbox vos identifiants IMAP, selon l’éditeur.',
          'Prudence : Grux peut exécuter des commandes shell. Selon le site, elles s’exécutent dans les dossiers que vous choisissez, et en mode protégé un push, un déploiement, une publication ou sudo attend votre accord ; les [conditions](https://gruxai.com/terms) décrivent le logiciel « en l’état », sans garantie.',
          'Prérequis : macOS 14 ou plus récent sur puce Apple ; Grux n’installe pas Ollama, vous l’installez vous-même, d’après la [page de téléchargement](https://gruxai.com/download/). Une fois par jour, l’application demande à GitHub si une nouvelle version existe ; cela se désactive dans les réglages, selon la page d’accueil.',
          'Alternatives : [Zeno](/fr/power-local-llm/zeno-review) est un espace de travail Mac gratuit avec son propre modèle, [Enconvo](/fr/power-local-llm/enconvo-review) un assistant de bureau à code source fermé et [Kerlig](/fr/power-local-llm/kerlig-review) une application Mac d’écriture et de chat ; aucun n’a été testé ici.',
          'Ce que cette page apporte : quelles parties de Grux restent sur votre Mac, lesquelles appellent des services externes et que vérifier avant de laisser un agent exécuter des commandes, au même endroit.',
        ],
        note: 'Lu le 25 décembre 2026 ; ce sont des déclarations de l’éditeur, pas des résultats de test.',
      },
      overview: {
        id: 'what-is-grux-ai',
        title: 'Qu’est-ce que Grux AI ?',
        content: [
          '**Grux AI est une application Mac native qui fonctionne comme un agent d’IA : elle lit la fenêtre où vous êtes, exécute des commandes dans les dossiers que vous choisissez et se connecte à votre messagerie, votre calendrier et vos fichiers.** Selon son site, il n’y a ni compte ni serveur Grux ; le chat va directement de votre Mac au modèle choisi.',
          'Le projet est publié sur GitHub par DotcomJack sous licence MIT, avec le site [gruxai.com](https://gruxai.com/). D’après sa [page de confidentialité](https://gruxai.com/privacy), il est conçu et maintenu par DotcomJack à Detroit, dans le Michigan, aux États-Unis.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir',
        itemHeadings: true,
        content: [
          '**Grux AI s’installe depuis une image disque ou Homebrew ; aucun terminal n’est nécessaire pour l’image disque.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Image disque',
            'Comment l’obtenir': 'Grux.dmg depuis la [page de téléchargement](https://gruxai.com/download/) ou la [page des versions](https://github.com/dotcomjack/grux/releases/latest) ; environ 26,8 Mo selon le site',
          },
          {
            Option: 'Homebrew',
            'Comment l’obtenir': 'brew install --cask dotcomjack/tap/grux, selon le site et le dépôt',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[gruxai.com](https://gruxai.com/)',
          },
          {
            Option: 'Documentation',
            'Comment l’obtenir': '[gruxai.com/docs](https://gruxai.com/docs/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/dotcomjack/grux](https://github.com/dotcomjack/grux)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[gruxai.com/privacy](https://gruxai.com/privacy)',
          },
        ],
        note: 'Version examinée : 3.4.0, publiée le 16 décembre 2026 d’après GitHub, la plus récente au moment de la vérification. Selon le site, l’application et l’image disque sont signées avec un Developer ID et notarisées par Apple ; PromptQuorum n’a pas vérifié la signature.',
      },
      requirements: {
        id: 'requirements',
        title: 'Configuration requise',
        itemHeadings: true,
        content: [
          '**Il faut un Mac à puce Apple avec macOS 14 ou plus récent, plus un modèle pour le chat.**',
        ],
        columns: [
          'Élément',
          'Selon les sources',
        ],
        rows: [
          {
            'Élément': 'Mac',
            'Selon les sources': 'Puce Apple et macOS 14 ou plus récent ; la version ne contient qu’un build arm64, un Mac Intel ne peut pas la lancer',
          },
          {
            'Élément': 'Modèle pour le chat',
            'Selon les sources': 'Ollama sur ce Mac sans clé, une clé d’API Anthropic ou un point d’accès compatible OpenAI que vous ajoutez',
          },
          {
            'Élément': 'Tailles de Grux Local',
            'Selon les sources': 'Selon l’éditeur : 2B pour les Mac de 8 Go (texte seul), 4B pour 16 Go, 9B pour 24 Go et plus, récupérés via Ollama',
          },
          {
            'Élément': 'Ollama',
            'Selon les sources': 'Non installé par Grux ; vous l’installez depuis ollama.com ou avec Homebrew',
          },
          {
            'Élément': 'Fonctions optionnelles',
            'Selon les sources': 'Research veut une clé Brave Search, Mailbox des identifiants IMAP, Compare un modèle hébergé et un modèle local',
          },
          {
            'Élément': 'Prix',
            'Selon les sources': 'Gratuit ; un fournisseur de modèle hébergé vous facture directement',
          },
        ],
        note: 'Les tailles de modèles et les scores de tâches publiés par l’éditeur pour Grux Local (par exemple 454 tâches sur 464 pour le 4B) sont ses propres mesures sur ses propres tâches ; PromptQuorum ne les a pas refaites.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point vient du site, de ses pages de réponses ou du README ; rien n’a été testé.**',
        ],
        items: [
          '**Shell avec annulation.** Selon le site, le shell fait un instantané de votre projet dans un dépôt fantôme séparé avant une commande qui semble destructrice, et l’annulation restaure vos fichiers.',
          '**Journal en texte brut.** Chaque commande du shell et chaque fichier lu par l’outil de fichiers, refus compris, va dans un journal sur votre Mac.',
          '**Approbations.** Depuis le chat, chaque commande shell attend votre accord, et en mode protégé un push, un déploiement, une publication ou sudo ne s’exécute qu’après votre accord.',
          '**Grux Local.** Un modèle affiné par l’éditeur à partir de Qwen 3.5, en tailles 2B, 4B et 9B, qui tourne via Ollama.',
          '**Messagerie, calendrier et fichiers.** Selon le site, il les lit depuis les comptes déjà présents sur votre Mac et propose un Command Panel avec de nombreux outils.',
          '**Réunions.** Selon l’éditeur, l’audio des réunions est transcrit sur l’appareil avec WhisperKit.',
          '**Serveurs d’outils.** La version 3.4.0 ajoute des serveurs d’outils MCP par adresse web, avec connexion par le navigateur ou jeton collé.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon l’éditeur, il n’y a ni compte Grux ni serveur Grux, et le chat va directement de votre Mac au modèle choisi.** La [page sur l’assistant local](https://gruxai.com/answers/local-ai-assistant-for-mac/) indique qu’avec Ollama aucun jeton ne quitte la machine pour l’étape du modèle, alors qu’avec un modèle hébergé ce fournisseur voit ce que vous envoyez. Le README dit que le code ne contient ni SDK d’analyse, ni rapport de plantage, ni balise d’usage.',
          '**Certaines choses sortent tout de même.** La même page indique que Focus log, lorsqu’il est activé, envoie une image de l’écran à Claude même avec Ollama. Une fois par jour, l’application interroge la page publique des versions de GitHub, ce qui indique vos versions de Grux et de macOS et se désactive dans les réglages, selon la page d’accueil. Une question sur la météo envoie le lieu à Open-Meteo, selon le README. Un interrupteur, désactivé par défaut, peut envoyer certaines tâches de fond à un proxy que vous exploitez vous-même.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau de Grux. Un agent qui exécute des commandes shell et lit votre messagerie et vos fichiers demande la même prudence que tout outil ayant cet accès ; selon les conditions, le logiciel est fourni sans garantie.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Les utilisateurs de Mac qui veulent un agent avec un modèle local** et installeront Ollama eux-mêmes.',
          '**Les personnes qui veulent un journal de chaque commande exécutée** et une annulation pour les commandes shell risquées, telles que l’éditeur les décrit.',
          '**Les utilisateurs avec 16 Go de mémoire ou plus,** qui peuvent utiliser les tailles 4B ou 9B de Grux Local recommandées par l’éditeur.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité de l’agent.** PromptQuorum n’a exécuté aucune tâche, donc la qualité du travail réel de Grux et de Grux Local n’a pas été évaluée ; les scores de tâches de l’éditeur viennent de ses propres tests.',
          '**Sûreté du shell et de l’annulation.** Le principe d’instantané et d’approbation est la description de l’éditeur ; PromptQuorum ne l’a pas testé, testez-le donc d’abord sur vos propres cas, comme le conseillent les conditions.',
          '**Vitesse et adéquation.** Les chiffres de vitesse et de mémoire de l’éditeur viennent de ses propres Mac ; aucun n’a été mesuré ici.',
          '**Issue ouverte.** Un signalement d’utilisateur, l’[issue 29](https://github.com/dotcomjack/grux/issues/29), indique que la configuration des dossiers surveillés renvoie à un réglage absent ; elle a été ouverte en novembre 2026.',
          '**Plateformes.** Il n’existe pas de version pour Intel, Windows ou Linux.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        columns: [
          'Outil',
          'Licence',
          'Différence principale',
        ],
        rows: [
          {
            Outil: '[Zeno](/fr/power-local-llm/zeno-review)',
            Licence: 'Code source fermé',
            'Différence principale': 'Espace de travail Mac gratuit avec son propre modèle qui, selon l’éditeur, traite les fichiers hors ligne',
          },
          {
            Outil: '[Enconvo](/fr/power-local-llm/enconvo-review)',
            Licence: 'Propriétaire (code source fermé)',
            'Différence principale': 'Assistant de bureau pour Mac, Windows et Linux avec modèles locaux et cloud, selon l’éditeur',
          },
          {
            Outil: '[Kerlig](/fr/power-local-llm/kerlig-review)',
            Licence: 'Propriétaire (code source fermé)',
            'Différence principale': 'Application Mac d’écriture et de chat avec vos clés d’API ou des modèles locaux, selon l’éditeur',
          },
        ],
        note: 'Licences et descriptions comme dans les fiches du répertoire ; aucun n’a été testé face à Grux AI. Grux AI est sous licence MIT.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Grux AI est-il gratuit ?',
            a: 'Le code est sous licence MIT et, selon le site, il n’y a ni compte ni abonnement. Un fournisseur de modèle hébergé que vous connectez vous facture directement ; avec un modèle local via Ollama, le coût d’exécution est de 0 $, selon l’éditeur.',
          },
          {
            q: 'Grux AI peut-il fonctionner hors ligne ?',
            a: 'Selon l’éditeur, l’étape du modèle peut tourner hors ligne via Ollama. Les fonctions liées au réseau, comme Research et Mailbox, ont toujours besoin du réseau, et Focus log envoie une image de l’écran à Claude lorsqu’il est activé.',
          },
          {
            q: 'Que faut-il à Grux AI pour un modèle local ?',
            a: 'Ollama, que vous installez vous-même, et un modèle. Le Grux Local de l’éditeur existe en tailles 2B, 4B et 9B pour 8 Go, 16 Go et 24 Go ou plus de mémoire, selon ses pages.',
          },
          {
            q: 'Grux AI fonctionne-t-il sur Mac Intel ou Windows ?',
            a: 'Non. La version ne contient qu’un build pour puce Apple sous macOS 14 ou plus récent, selon la page de téléchargement.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Grux AI convient aux utilisateurs de Mac qui veulent un agent open source pouvant tourner avec un modèle local, un journal lisible et une annulation pour les commandes shell, et qui installeront Ollama et régleront les autorisations eux-mêmes. Appliquez « local » à l’étape du modèle : laissez Focus log désactivé si des images de l’écran ne doivent pas aller chez Claude, vérifiez quelles fonctions exigent des clés et testez l’approbation et l’annulation sur vos propres cas avant de confier votre shell à un agent. Qui utilise un Mac Intel, Windows ou Linux doit chercher ailleurs.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Grux AI](https://gruxai.com/) — site officiel, fonctions et réponses.',
          '[Page de téléchargement](https://gruxai.com/download/) — prérequis, premier lancement et Homebrew.',
          '[Assistant d’IA local pour Mac](https://gruxai.com/answers/local-ai-assistant-for-mac/) — ce qui tourne en local et ce qui ne le fait pas.',
          '[Grux Local](https://gruxai.com/answers/grux-local-model/) — le modèle local de l’éditeur et ses scores.',
          '[Page de confidentialité](https://gruxai.com/privacy) — confidentialité du site et adresse de l’exploitant.',
          '[Conditions](https://gruxai.com/terms) — licence et exclusion de garantie.',
          '[Dépôt et README](https://github.com/dotcomjack/grux#readme) — fonctions, posture de confidentialité et licence MIT.',
          '[Version v3.4.0](https://github.com/dotcomjack/grux/releases/tag/v3.4.0) — notes de version du 16 décembre 2026.',
          '[Issue 29](https://github.com/dotcomjack/grux/issues/29) — signalement d’utilisateur sur la configuration des dossiers surveillés.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Zeno](/fr/power-local-llm/zeno-review) — espace de travail Mac gratuit avec modèle intégré',
          '[Enconvo](/fr/power-local-llm/enconvo-review) — assistant de bureau avec modèles locaux et cloud',
          '[Kerlig](/fr/power-local-llm/kerlig-review) — application Mac d’écriture et de chat',
          '[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'Grux AI: funciona con Ollama, pero Focus log consulta a Claude',
    seoTitle: 'Reseña de Grux AI: chat local, pero Focus log usa Claude',
    intro: '[Grux AI](https://gruxai.com/) es un agente de IA gratuito con licencia MIT para macOS 14 o posterior en Apple silicon. Según su sitio web, puede ejecutarse por completo en tu Mac mediante Ollama y un modelo que el fabricante entrenó para él, con un deshacer para sus comandos de shell y un registro en texto plano. Esta reseña cubre la versión 3.4.0, publicada el 16 de diciembre de 2026, y se basa en el sitio del proyecto, sus páginas de documentación y el repositorio de GitHub, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'Reseña de Grux AI: agente gratuito MIT para Mac con Ollama. Según su sitio, Focus log envía una captura a Claude y algunas funciones piden claves.',
    twitterDescription: 'Reseña de Grux AI: agente gratuito MIT para Mac. El chat puede funcionar con Ollama, pero según su sitio Focus log, Research y Mailbox usan Claude u otros servicios externos.',
    audience: 'Usuarios de Mac que quieren un agente de IA con modelos locales y necesitan saber qué funciones siguen usando servicios en la nube.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña grux ai',
    targetKeywords: [
      'reseña grux ai',
      'grux ai',
      'grux ai mac',
      'agente ia local mac',
      'agente ia código abierto macos',
      'grux local ollama',
    ],
    current_models_mentioned: [
      'Grux Local 2B',
      'Grux Local 4B',
      'Grux Local 9B',
      'Qwen 3.5',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
    ],
    leadAnswerBlock: '**Grux AI es un agente gratuito y de código abierto para Mac que puede ejecutarse en tu propio Mac mediante Ollama, con un deshacer para los comandos de shell y un registro en texto plano de lo que ejecutó.** **Lo que hay que valorar: según su propio sitio, el chat puede ser totalmente local, pero Focus log envía una captura de tu pantalla a Claude mientras está activo, y varias funciones necesitan cuentas o claves externas.**',
    quickAnswerTop: {
      es: {
        question: '¿Grux AI funciona por completo en mi propio Mac?',
        answer: 'El paso del modelo puede hacerlo. Según el fabricante, apuntar Grux a Ollama, con su propio modelo Grux Local u otro, mantiene el chat en tu Mac sin clave. Algunas funciones siguen usando servicios externos: Focus log envía una captura de tu pantalla a Claude mientras está activo, Research necesita una clave de Brave Search y Mailbox tus datos IMAP.',
        bullets: [
          'Licencia MIT y gratuito; pagas directamente a un proveedor de modelos si usas uno.',
          'Solo macOS 14 o posterior en Apple silicon; no hay versión para Intel.',
          'Firmado con un Developer ID y notarizado por Apple, según el fabricante.',
          'Última versión: 3.4.0, fechada el 16 de diciembre de 2026.',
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
        label: 'Antes de instalar Grux AI',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Grux AI?',
        anchor: 'what-is-grux-ai',
      },
      {
        label: 'Cómo conseguirlo',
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
            text: 'Grux AI es un agente de IA gratuito con licencia MIT para Mac que puede usar un modelo local mediante Ollama y registra cada comando que ejecuta.',
          },
          {
            type: 'plain-terms',
            text: 'Lo instalas desde una imagen de disco, eliges un modelo (Ollama en tu Mac, una clave de Anthropic o un endpoint compatible con OpenAI) y trabaja con tu correo, tu calendario, tus archivos y el shell dentro de las carpetas que elijas.',
          },
        ],
        items: [
          'Precio: gratis con licencia MIT; los proveedores de modelos alojados te facturan directamente.',
          'Plataforma: macOS 14 o posterior en Apple silicon; un Mac con Intel no puede iniciarlo.',
          'Local o nube: según el fabricante, el chat puede funcionar con Ollama sin clave; Focus log, Research, Mailbox y Compare usan servicios externos.',
          'Diseño de seguridad: según el sitio, el shell hace una instantánea de tu proyecto antes de cualquier comando destructivo, y cada comando va a un registro en texto plano.',
          'Mantenimiento: la versión 3.4.0 tiene fecha del 16 de diciembre de 2026, así que no se aplica ninguna advertencia de proyecto abandonado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en fuentes públicas leídas el 25 de diciembre de 2026. PromptQuorum no ha ejecutado Grux AI, así que no se evalúa qué tan bien funciona.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Grux AI',
        content: '**Comprueba cuatro cosas antes de instalar Grux AI: qué funciones usan servicios externos, que ejecuta comandos de shell, que necesita Apple silicon y qué pide el primer arranque.**',
        items: [
          'Lo primero que conviene saber: con Ollama el paso del modelo es local, pero según la [página del fabricante sobre el asistente local](https://gruxai.com/answers/local-ai-assistant-for-mac/), Focus log envía una captura de tu pantalla a Claude mientras está activo.',
          'Límite conocido: con el modelo local Grux Local, la página de inicio dice que las sugerencias de deshacer y de registro se sustituyen por pasos de configuración, porque un modelo local pequeño aún no usa esas herramientas de forma fiable. Research necesita una clave de Brave Search y Mailbox tus datos IMAP, según el fabricante.',
          'Cuidado: Grux puede ejecutar comandos de shell. Según el sitio, se ejecutan dentro de carpetas que eliges, y en modo protegido un push, un despliegue, una publicación o sudo espera tu aprobación; los [términos](https://gruxai.com/terms) describen el software «tal cual», sin garantía.',
          'Requisitos: macOS 14 o posterior en Apple silicon; Grux no instala Ollama, lo instalas tú, según la [página de descarga](https://gruxai.com/download/). Una vez al día la app pregunta a GitHub por una versión nueva, algo que se puede desactivar en los ajustes, según la página de inicio.',
          'Alternativas: [Zeno](/es/power-local-llm/zeno-review) es un espacio de trabajo gratuito para Mac con su propio modelo, [Enconvo](/es/power-local-llm/enconvo-review) un asistente de escritorio de código cerrado y [Kerlig](/es/power-local-llm/kerlig-review) una app de Mac para escribir y chatear; ninguno se probó aquí.',
          'Qué aporta esta página: qué partes de Grux se quedan en tu Mac, cuáles llaman a servicios externos y qué revisar antes de dejar que un agente ejecute comandos, todo en un solo lugar.',
        ],
        note: 'Leído el 25 de diciembre de 2026; son declaraciones del fabricante, no resultados de pruebas.',
      },
      overview: {
        id: 'what-is-grux-ai',
        title: '¿Qué es Grux AI?',
        content: [
          '**Grux AI es una app nativa de Mac que funciona como agente de IA: lee la ventana en la que estás, ejecuta comandos en carpetas que elijas y se conecta a tu correo, tu calendario y tus archivos.** Según su sitio web, no hay cuenta ni servidor de Grux; el chat va directamente de tu Mac al modelo que elijas.',
          'El proyecto se publica en GitHub por DotcomJack con licencia MIT, con el sitio [gruxai.com](https://gruxai.com/). Según su [página de privacidad](https://gruxai.com/privacy), lo desarrolla y mantiene DotcomJack en Detroit, Michigan, Estados Unidos.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        itemHeadings: true,
        content: [
          '**Grux AI se instala desde una imagen de disco o con Homebrew; para la imagen de disco no hace falta terminal.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Imagen de disco',
            'Cómo conseguirlo': 'Grux.dmg desde la [página de descarga](https://gruxai.com/download/) o la [página de versiones](https://github.com/dotcomjack/grux/releases/latest); unos 26.8 MB según el sitio',
          },
          {
            'Opción': 'Homebrew',
            'Cómo conseguirlo': 'brew install --cask dotcomjack/tap/grux, según el sitio y el repositorio',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[gruxai.com](https://gruxai.com/)',
          },
          {
            'Opción': 'Documentación',
            'Cómo conseguirlo': '[gruxai.com/docs](https://gruxai.com/docs/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[github.com/dotcomjack/grux](https://github.com/dotcomjack/grux)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirlo': '[gruxai.com/privacy](https://gruxai.com/privacy)',
          },
        ],
        note: 'Versión revisada: 3.4.0, publicada el 16 de diciembre de 2026 según GitHub, la más reciente en el momento de la comprobación. Según el sitio, la app y la imagen de disco están firmadas con un Developer ID y notarizadas por Apple; PromptQuorum no verificó la firma.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        itemHeadings: true,
        content: [
          '**Necesitas un Mac con Apple silicon y macOS 14 o posterior, más un modelo para el chat.**',
        ],
        columns: [
          'Elemento',
          'Según las fuentes',
        ],
        rows: [
          {
            Elemento: 'Mac',
            'Según las fuentes': 'Apple silicon y macOS 14 o posterior; la versión incluye una sola compilación arm64, así que un Mac con Intel no puede iniciarla',
          },
          {
            Elemento: 'Modelo para el chat',
            'Según las fuentes': 'Ollama en este Mac sin clave, una clave de API de Anthropic o un endpoint compatible con OpenAI que añadas',
          },
          {
            Elemento: 'Tamaños de Grux Local',
            'Según las fuentes': 'Según el fabricante: 2B para Macs de 8 GB (solo texto), 4B para 16 GB, 9B para 24 GB o más, descargados con Ollama',
          },
          {
            Elemento: 'Ollama',
            'Según las fuentes': 'No lo instala Grux; lo instalas desde ollama.com o con Homebrew',
          },
          {
            Elemento: 'Funciones opcionales',
            'Según las fuentes': 'Research pide una clave de Brave Search, Mailbox datos IMAP y Compare un modelo alojado y uno local',
          },
          {
            Elemento: 'Precio',
            'Según las fuentes': 'Gratis; un proveedor de modelos alojado te factura directamente',
          },
        ],
        note: 'Los tamaños de modelo y las puntuaciones de tareas que publica el fabricante para Grux Local (por ejemplo 454 de 464 tareas reservadas para el 4B) son mediciones propias del fabricante sobre sus propias tareas; PromptQuorum no las repitió.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto procede del sitio, de sus páginas de respuestas o del README; nada se probó.**',
        ],
        items: [
          '**Shell con deshacer.** Según el sitio, el shell hace una instantánea de tu proyecto en un repositorio sombra separado antes de un comando que parece destructivo, y deshacer restaura tus archivos.',
          '**Registro en texto plano.** Cada comando que ejecuta el shell y cada archivo que lee su herramienta de archivos, incluidos los rechazos, queda en un registro en tu Mac.',
          '**Aprobaciones.** Desde el chat, cada comando de shell espera tu aprobación, y en modo protegido un push, un despliegue, una publicación o sudo no se ejecuta hasta que lo apruebes.',
          '**Grux Local.** Un modelo que el fabricante afinó a partir de Qwen 3.5, en tamaños 2B, 4B y 9B, que se ejecuta con Ollama.',
          '**Correo, calendario y archivos.** Según el sitio, los lee desde las cuentas que ya hay en tu Mac y ofrece un Command Panel con muchas herramientas.',
          '**Reuniones.** Según el fabricante, el audio de las reuniones se transcribe en el dispositivo con WhisperKit.',
          '**Servidores de herramientas.** La versión 3.4.0 añade servidores de herramientas MCP por dirección web, con inicio de sesión en el navegador o un token pegado.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según el fabricante, no hay cuenta de Grux ni servidor de Grux, y el chat va directamente de tu Mac al modelo que elegiste.** La [página del asistente local](https://gruxai.com/answers/local-ai-assistant-for-mac/) dice que con Ollama ningún token sale del equipo en el paso del modelo, mientras que con un modelo alojado ese proveedor ve lo que envías. El README dice que el código no tiene SDK de analítica, ni notificador de fallos, ni baliza de uso.',
          '**Aun así, algunas cosas salen.** La misma página dice que Focus log, mientras está activo, envía una captura de tu pantalla a Claude incluso con Ollama. Una vez al día la app consulta la página pública de versiones de GitHub, lo que indica tus versiones de Grux y macOS y se puede desactivar en los ajustes, según la página de inicio. Preguntar por el tiempo envía el lugar a Open-Meteo, según el README. Un interruptor, desactivado por defecto, puede enviar algunas tareas de fondo a un proxy que tú mismo ejecutas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del fabricante, no resultados de una auditoría. PromptQuorum no inspeccionó el tráfico de red de Grux. Un agente que ejecuta comandos de shell y lee tu correo y tus archivos exige el mismo cuidado que cualquier herramienta con ese acceso; según los términos, el software se ofrece sin garantía.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Usuarios de Mac que quieren un agente con modelo local** y instalarán Ollama por su cuenta.',
          '**Personas que quieren un registro de cada comando ejecutado** y un deshacer para comandos de shell arriesgados, tal como los describe el fabricante.',
          '**Usuarios con 16 GB de memoria o más,** que pueden usar los tamaños 4B o 9B de Grux Local que recomienda el fabricante.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad del agente.** PromptQuorum no ejecutó ninguna tarea, así que no se evaluó qué tan bien hacen trabajo real Grux y Grux Local; las puntuaciones del fabricante proceden de sus propias pruebas.',
          '**Seguridad del shell y del deshacer.** El diseño de instantáneas y aprobaciones es la descripción del fabricante; PromptQuorum no lo probó, así que pruébalo primero con tus propios casos, como aconsejan los términos.',
          '**Velocidad y ajuste.** Las cifras de velocidad y memoria del fabricante proceden de sus propios Mac; ninguna se midió aquí.',
          '**Issue abierta.** Un informe de usuario, la [issue 29](https://github.com/dotcomjack/grux/issues/29), dice que la configuración de carpetas vigiladas apunta a un ajuste que falta; se abrió en noviembre de 2026.',
          '**Plataformas.** No hay versión para Intel, Windows ni Linux.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        columns: [
          'Herramienta',
          'Licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            Herramienta: '[Zeno](/es/power-local-llm/zeno-review)',
            Licencia: 'Código cerrado',
            'Diferencia principal': 'Espacio de trabajo gratuito para Mac con su propio modelo que, según su fabricante, trabaja con archivos sin conexión',
          },
          {
            Herramienta: '[Enconvo](/es/power-local-llm/enconvo-review)',
            Licencia: 'Propietaria (código cerrado)',
            'Diferencia principal': 'Asistente de escritorio para Mac, Windows y Linux con modelos locales y en la nube, según su fabricante',
          },
          {
            Herramienta: '[Kerlig](/es/power-local-llm/kerlig-review)',
            Licencia: 'Propietaria (código cerrado)',
            'Diferencia principal': 'App de Mac para escribir y chatear con tus claves de API o modelos locales, según su fabricante',
          },
        ],
        note: 'Licencias y descripciones según las fichas del directorio; ninguno se probó frente a Grux AI. Grux AI tiene licencia MIT.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Grux AI es gratis?',
            a: 'El código tiene licencia MIT y, según el sitio, no hay cuenta ni suscripción. Un proveedor de modelos alojado que conectes te factura directamente; con un modelo local mediante Ollama no hay coste de ejecución, según el fabricante.',
          },
          {
            q: '¿Puede Grux AI funcionar sin conexión?',
            a: 'Según el fabricante, el paso del modelo puede ejecutarse sin conexión con Ollama. Las funciones que dependen de la red, como Research y Mailbox, siguen necesitándola, y Focus log envía una captura de tu pantalla a Claude mientras está activo.',
          },
          {
            q: '¿Qué necesita Grux AI para usar un modelo local?',
            a: 'Ollama, que instalas tú, y un modelo. El Grux Local del fabricante existe en tamaños 2B, 4B y 9B para 8 GB, 16 GB y 24 GB o más de memoria, según sus páginas.',
          },
          {
            q: '¿Funciona Grux AI en Mac con Intel o en Windows?',
            a: 'No. La versión incluye solo una compilación para Apple silicon con macOS 14 o posterior, según la página de descarga.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Grux AI encaja con usuarios de Mac que quieren un agente de código abierto capaz de usar un modelo local, con registro legible y deshacer para comandos de shell, y que instalarán Ollama y configurarán los permisos por su cuenta. Aplica lo de «local» al paso del modelo: deja Focus log desactivado si las capturas de pantalla no pueden ir a Claude, comprueba qué funciones piden claves y prueba la aprobación y el deshacer con tus propios casos antes de confiarle tu shell a un agente. Quien use un Mac con Intel, Windows o Linux debería buscar en otra parte.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de Grux AI](https://gruxai.com/) — sitio oficial, funciones y respuestas.',
          '[Página de descarga](https://gruxai.com/download/) — requisitos, primer arranque y Homebrew.',
          '[Asistente de IA local para Mac](https://gruxai.com/answers/local-ai-assistant-for-mac/) — qué se ejecuta en local y qué no.',
          '[Grux Local](https://gruxai.com/answers/grux-local-model/) — el modelo local del fabricante y sus puntuaciones.',
          '[Página de privacidad](https://gruxai.com/privacy) — privacidad del sitio y dirección del operador.',
          '[Términos](https://gruxai.com/terms) — licencia y exclusión de garantía.',
          '[Repositorio y README](https://github.com/dotcomjack/grux#readme) — funciones, postura de privacidad y licencia MIT.',
          '[Versión v3.4.0](https://github.com/dotcomjack/grux/releases/tag/v3.4.0) — notas de la versión del 16 de diciembre de 2026.',
          '[Issue 29](https://github.com/dotcomjack/grux/issues/29) — informe de usuario sobre la configuración de carpetas vigiladas.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Zeno](/es/power-local-llm/zeno-review) — espacio de trabajo gratuito para Mac con modelo incluido',
          '[Enconvo](/es/power-local-llm/enconvo-review) — asistente de escritorio con modelos locales y en la nube',
          '[Kerlig](/es/power-local-llm/kerlig-review) — app de Mac para escribir y chatear',
          '[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'Grux AI: roda com Ollama, mas o Focus log consulta o Claude',
    seoTitle: 'Análise do Grux AI: chat local, mas Focus log usa Claude',
    intro: 'O [Grux AI](https://gruxai.com/) é um agente de IA gratuito, sob a licença MIT, para macOS 14 ou mais recente em Apple silicon. Segundo o site, ele pode rodar inteiramente no seu Mac por meio do Ollama e de um modelo que o fabricante treinou para ele, com um desfazer para os comandos de shell e um registro em texto simples. Esta análise cobre a versão 3.4.0, lançada em 16 de dezembro de 2026, e se baseia no site do projeto, nas páginas de documentação e no repositório do GitHub, lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem o testou.',
    metaDescription: 'Análise do Grux AI: agente gratuito MIT para Mac com Ollama. Segundo o site, Focus log envia uma captura ao Claude e algumas funções pedem chaves.',
    twitterDescription: 'Análise do Grux AI: agente gratuito MIT para Mac. O chat pode rodar com Ollama, mas segundo o site Focus log, Research e Mailbox usam o Claude ou outros serviços externos.',
    audience: 'Usuários de Mac que querem um agente de IA com modelos locais e precisam saber quais funções ainda usam serviços na nuvem.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise grux ai',
    targetKeywords: [
      'análise grux ai',
      'grux ai',
      'grux ai mac',
      'agente ia local mac',
      'agente ia código aberto macos',
      'grux local ollama',
    ],
    current_models_mentioned: [
      'Grux Local 2B',
      'Grux Local 4B',
      'Grux Local 9B',
      'Qwen 3.5',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
    ],
    leadAnswerBlock: '**O Grux AI é um agente gratuito e de código aberto para Mac que pode rodar no seu próprio Mac por meio do Ollama, com um desfazer para os comandos de shell e um registro em texto simples do que executou.** **O ponto a pesar: segundo o próprio site, o chat pode ser totalmente local, mas o Focus log envia uma captura da sua tela ao Claude enquanto está ativo, e várias funções exigem contas ou chaves externas.**',
    quickAnswerTop: {
      pt: {
        question: 'O Grux AI roda totalmente no meu próprio Mac?',
        answer: 'A etapa do modelo pode. Segundo o fabricante, apontar o Grux para o Ollama, com o modelo próprio Grux Local ou outro, mantém o chat no seu Mac sem chave. Algumas funções ainda usam serviços externos: o Focus log envia uma captura da sua tela ao Claude enquanto está ativo, o Research exige uma chave do Brave Search e o Mailbox os seus dados IMAP.',
        bullets: [
          'Licença MIT e gratuito; você paga diretamente a um provedor de modelos, se usar um.',
          'Somente macOS 14 ou mais recente em Apple silicon; não há versão para Intel.',
          'Assinado com Developer ID e notarizado pela Apple, segundo o fabricante.',
          'Versão mais recente: 3.4.0, de 16 de dezembro de 2026.',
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
        label: 'Antes de instalar o Grux AI',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Grux AI?',
        anchor: 'what-is-grux-ai',
      },
      {
        label: 'Como obter',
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
            text: 'O Grux AI é um agente de IA gratuito, sob a licença MIT, para Mac, que pode usar um modelo local pelo Ollama e registra cada comando que executa.',
          },
          {
            type: 'plain-terms',
            text: 'Você o instala por uma imagem de disco, escolhe um modelo (Ollama no seu Mac, uma chave da Anthropic ou um endpoint compatível com OpenAI) e ele trabalha com o seu e-mail, calendário, arquivos e o shell dentro das pastas que você escolher.',
          },
        ],
        items: [
          'Preço: gratuito sob a licença MIT; provedores de modelos hospedados cobram diretamente de você.',
          'Plataforma: macOS 14 ou mais recente em Apple silicon; um Mac com Intel não consegue abri-lo.',
          'Local ou nuvem: segundo o fabricante, o chat pode rodar com Ollama sem chave; Focus log, Research, Mailbox e Compare usam serviços externos.',
          'Projeto de segurança: segundo o site, o shell tira um instantâneo do projeto antes de qualquer comando destrutivo, e todo comando vai para um registro em texto simples.',
          'Manutenção: a versão 3.4.0 é de 16 de dezembro de 2026, então nenhum aviso de projeto parado se aplica.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base em fontes públicas lidas em 25 de dezembro de 2026. A PromptQuorum não executou o Grux AI, então o quanto ele funciona bem não foi avaliado.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Grux AI',
        content: '**Verifique quatro coisas antes de instalar o Grux AI: quais funções usam serviços externos, que ele executa comandos de shell, que exige Apple silicon e o que o primeiro uso pede.**',
        items: [
          'Primeiro, vale saber: com o Ollama, a etapa do modelo é local, mas segundo a [página do fabricante sobre o assistente local](https://gruxai.com/answers/local-ai-assistant-for-mac/), o Focus log envia uma captura da sua tela ao Claude enquanto está ativo.',
          'Limite conhecido: com o modelo local Grux Local, a página inicial diz que as sugestões de desfazer e de registro são trocadas por passos de configuração, porque um modelo local pequeno ainda não usa essas ferramentas de forma confiável. O Research exige uma chave do Brave Search e o Mailbox os seus dados IMAP, segundo o fabricante.',
          'Cuidado: o Grux pode executar comandos de shell. Segundo o site, eles rodam dentro de pastas que você escolhe, e no modo protegido um push, um deploy, uma publicação ou sudo espera a sua aprovação; os [termos](https://gruxai.com/terms) descrevem o software «como está», sem garantia.',
          'Requisitos: macOS 14 ou mais recente em Apple silicon; o Grux não instala o Ollama, você mesmo o instala, segundo a [página de download](https://gruxai.com/download/). Uma vez por dia o app pergunta ao GitHub por uma versão nova, o que pode ser desligado nas configurações, segundo a página inicial.',
          'Alternativas: [Zeno](/pt/power-local-llm/zeno-review) é um espaço de trabalho gratuito para Mac com modelo próprio, [Enconvo](/pt/power-local-llm/enconvo-review) um assistente de desktop de código fechado e [Kerlig](/pt/power-local-llm/kerlig-review) um app de Mac para escrever e conversar; nenhum foi testado aqui.',
          'O que esta página acrescenta: quais partes do Grux ficam no seu Mac, quais chamam serviços externos e o que verificar antes de deixar um agente executar comandos, tudo em um só lugar.',
        ],
        note: 'Lido em 25 de dezembro de 2026; são declarações do fabricante, não resultados de teste.',
      },
      overview: {
        id: 'what-is-grux-ai',
        title: 'O que é o Grux AI?',
        content: [
          '**O Grux AI é um app nativo de Mac que funciona como agente de IA: lê a janela em que você está, executa comandos em pastas que você escolheu e se conecta ao seu e-mail, calendário e arquivos.** Segundo o site, não há conta nem servidor do Grux; o chat vai direto do seu Mac para o modelo escolhido.',
          'O projeto é publicado no GitHub por DotcomJack sob a licença MIT, com o site [gruxai.com](https://gruxai.com/). Segundo a [página de privacidade](https://gruxai.com/privacy), é desenvolvido e mantido por DotcomJack em Detroit, Michigan, Estados Unidos.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        itemHeadings: true,
        content: [
          '**O Grux AI se instala por uma imagem de disco ou pelo Homebrew; para a imagem de disco não é preciso terminal.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Imagem de disco',
            'Como obter': 'Grux.dmg da [página de download](https://gruxai.com/download/) ou da [página de versões](https://github.com/dotcomjack/grux/releases/latest); cerca de 26,8 MB segundo o site',
          },
          {
            'Opção': 'Homebrew',
            'Como obter': 'brew install --cask dotcomjack/tap/grux, segundo o site e o repositório',
          },
          {
            'Opção': 'Site',
            'Como obter': '[gruxai.com](https://gruxai.com/)',
          },
          {
            'Opção': 'Documentação',
            'Como obter': '[gruxai.com/docs](https://gruxai.com/docs/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/dotcomjack/grux](https://github.com/dotcomjack/grux)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[gruxai.com/privacy](https://gruxai.com/privacy)',
          },
        ],
        note: 'Versão analisada: 3.4.0, lançada em 16 de dezembro de 2026 segundo o GitHub, a mais recente no momento da verificação. Segundo o site, o app e a imagem de disco são assinados com Developer ID e notarizados pela Apple; a PromptQuorum não verificou a assinatura.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        itemHeadings: true,
        content: [
          '**Você precisa de um Mac com Apple silicon e macOS 14 ou mais recente, além de um modelo para o chat.**',
        ],
        columns: [
          'Item',
          'Segundo as fontes',
        ],
        rows: [
          {
            Item: 'Mac',
            'Segundo as fontes': 'Apple silicon e macOS 14 ou mais recente; a versão traz uma só compilação arm64, então um Mac com Intel não consegue abri-la',
          },
          {
            Item: 'Modelo para o chat',
            'Segundo as fontes': 'Ollama neste Mac sem chave, uma chave de API da Anthropic ou um endpoint compatível com OpenAI que você adicionar',
          },
          {
            Item: 'Tamanhos do Grux Local',
            'Segundo as fontes': 'Segundo o fabricante: 2B para Macs de 8 GB (só texto), 4B para 16 GB, 9B para 24 GB ou mais, baixados pelo Ollama',
          },
          {
            Item: 'Ollama',
            'Segundo as fontes': 'Não é instalado pelo Grux; você o instala em ollama.com ou com o Homebrew',
          },
          {
            Item: 'Funções opcionais',
            'Segundo as fontes': 'O Research quer uma chave do Brave Search, o Mailbox dados IMAP e o Compare um modelo hospedado e um local',
          },
          {
            Item: 'Preço',
            'Segundo as fontes': 'Gratuito; um provedor de modelos hospedado cobra diretamente de você',
          },
        ],
        note: 'Os tamanhos de modelo e as pontuações de tarefas que o fabricante publica para o Grux Local (por exemplo 454 de 464 tarefas reservadas para o 4B) são medições do próprio fabricante em tarefas próprias; a PromptQuorum não as repetiu.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item vem do site, das suas páginas de respostas ou do README; nada foi testado.**',
        ],
        items: [
          '**Shell com desfazer.** Segundo o site, o shell tira um instantâneo do projeto em um repositório sombra separado antes de um comando que pareça destrutivo, e o desfazer restaura os arquivos.',
          '**Registro em texto simples.** Cada comando que o shell executa e cada arquivo que a ferramenta de arquivos lê, incluindo as recusas, vai para um registro no seu Mac.',
          '**Aprovações.** No chat, cada comando de shell espera a sua aprovação, e no modo protegido um push, um deploy, uma publicação ou sudo só roda depois que você aprova.',
          '**Grux Local.** Um modelo que o fabricante ajustou a partir do Qwen 3.5, nos tamanhos 2B, 4B e 9B, que roda pelo Ollama.',
          '**E-mail, calendário e arquivos.** Segundo o site, ele os lê das contas que já estão no seu Mac e oferece um Command Panel com muitas ferramentas.',
          '**Reuniões.** Segundo o fabricante, o áudio das reuniões é transcrito no dispositivo com o WhisperKit.',
          '**Servidores de ferramentas.** A versão 3.4.0 adiciona servidores de ferramentas MCP por endereço web, com login pelo navegador ou token colado.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o fabricante, não há conta do Grux nem servidor do Grux, e o chat vai direto do seu Mac para o modelo escolhido.** A [página do assistente local](https://gruxai.com/answers/local-ai-assistant-for-mac/) diz que, com o Ollama, nenhum token sai da máquina na etapa do modelo, enquanto com um modelo hospedado esse provedor vê o que você envia. O README diz que o código não tem SDK de análise, relator de falhas nem sinalizador de uso.',
          '**Ainda assim, algumas coisas saem.** A mesma página diz que o Focus log, enquanto ativo, envia uma captura da sua tela ao Claude mesmo com o Ollama. Uma vez por dia o app consulta a página pública de versões do GitHub, o que informa as suas versões do Grux e do macOS e pode ser desligado nas configurações, segundo a página inicial. Perguntar sobre o clima envia o local ao Open-Meteo, segundo o README. Uma chave, desligada por padrão, pode enviar algumas tarefas de segundo plano a um proxy que você mesmo opera.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do fabricante, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede do Grux. Um agente que executa comandos de shell e lê seu e-mail e seus arquivos exige o mesmo cuidado que qualquer ferramenta com esse acesso; segundo os termos, o software vem sem garantia.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Usuários de Mac que querem um agente com modelo local** e vão instalar o Ollama por conta própria.',
          '**Pessoas que querem um registro de cada comando executado** e um desfazer para comandos de shell arriscados, como o fabricante os descreve.',
          '**Usuários com 16 GB de memória ou mais,** que podem usar os tamanhos 4B ou 9B do Grux Local recomendados pelo fabricante.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade do agente.** A PromptQuorum não executou tarefas, então não avaliou o quão bem o Grux e o Grux Local fazem trabalho real; as pontuações do fabricante vêm de testes próprios.',
          '**Segurança do shell e do desfazer.** O desenho de instantâneos e aprovações é a descrição do fabricante; a PromptQuorum não o testou, então teste-o antes com os seus casos, como os termos aconselham.',
          '**Velocidade e adequação.** Os números de velocidade e memória do fabricante vêm dos próprios Macs dele; nenhum foi medido aqui.',
          '**Issue aberta.** Um relato de usuário, a [issue 29](https://github.com/dotcomjack/grux/issues/29), diz que a configuração de pastas monitoradas aponta para uma opção que não existe; foi aberta em novembro de 2026.',
          '**Plataformas.** Não há versão para Intel, Windows ou Linux.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        columns: [
          'Ferramenta',
          'Licença',
          'Principal diferença',
        ],
        rows: [
          {
            Ferramenta: '[Zeno](/pt/power-local-llm/zeno-review)',
            'Licença': 'Código fechado',
            'Principal diferença': 'Espaço de trabalho gratuito para Mac com modelo próprio que, segundo o fabricante, trabalha com arquivos offline',
          },
          {
            Ferramenta: '[Enconvo](/pt/power-local-llm/enconvo-review)',
            'Licença': 'Proprietária (código fechado)',
            'Principal diferença': 'Assistente de desktop para Mac, Windows e Linux com modelos locais e na nuvem, segundo o fabricante',
          },
          {
            Ferramenta: '[Kerlig](/pt/power-local-llm/kerlig-review)',
            'Licença': 'Proprietária (código fechado)',
            'Principal diferença': 'App de Mac para escrever e conversar com suas chaves de API ou modelos locais, segundo o fabricante',
          },
        ],
        note: 'Licenças e descrições conforme as fichas do diretório; nenhum foi testado frente ao Grux AI. O Grux AI tem licença MIT.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Grux AI é gratuito?',
            a: 'O código tem licença MIT e, segundo o site, não há conta nem assinatura. Um provedor de modelos hospedado que você conectar cobra diretamente de você; com um modelo local pelo Ollama não há custo de execução, segundo o fabricante.',
          },
          {
            q: 'O Grux AI funciona offline?',
            a: 'Segundo o fabricante, a etapa do modelo pode rodar offline pelo Ollama. Funções ligadas à rede, como Research e Mailbox, continuam precisando dela, e o Focus log envia uma captura da sua tela ao Claude enquanto está ativo.',
          },
          {
            q: 'O que o Grux AI precisa para usar um modelo local?',
            a: 'O Ollama, que você mesmo instala, e um modelo. O Grux Local do fabricante existe nos tamanhos 2B, 4B e 9B para 8 GB, 16 GB e 24 GB ou mais de memória, segundo as páginas dele.',
          },
          {
            q: 'O Grux AI roda em Mac com Intel ou no Windows?',
            a: 'Não. A versão traz só uma compilação para Apple silicon com macOS 14 ou mais recente, segundo a página de download.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Grux AI serve a usuários de Mac que querem um agente de código aberto capaz de usar um modelo local, com registro legível e desfazer para comandos de shell, e que vão instalar o Ollama e configurar as permissões por conta própria. Aplique o «local» à etapa do modelo: deixe o Focus log desligado se capturas da tela não podem ir ao Claude, verifique quais funções pedem chaves e teste a aprovação e o desfazer com os seus casos antes de confiar o seu shell a um agente. Quem usa um Mac com Intel, Windows ou Linux deve procurar em outro lugar.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Grux AI](https://gruxai.com/) — site oficial, funções e respostas.',
          '[Página de download](https://gruxai.com/download/) — requisitos, primeiro uso e Homebrew.',
          '[Assistente de IA local para Mac](https://gruxai.com/answers/local-ai-assistant-for-mac/) — o que roda localmente e o que não roda.',
          '[Grux Local](https://gruxai.com/answers/grux-local-model/) — o modelo local do fabricante e suas pontuações.',
          '[Página de privacidade](https://gruxai.com/privacy) — privacidade do site e endereço do operador.',
          '[Termos](https://gruxai.com/terms) — licença e isenção de garantia.',
          '[Repositório e README](https://github.com/dotcomjack/grux#readme) — funções, postura de privacidade e licença MIT.',
          '[Versão v3.4.0](https://github.com/dotcomjack/grux/releases/tag/v3.4.0) — notas da versão de 16 de dezembro de 2026.',
          '[Issue 29](https://github.com/dotcomjack/grux/issues/29) — relato de usuário sobre a configuração de pastas monitoradas.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Zeno](/pt/power-local-llm/zeno-review) — espaço de trabalho gratuito para Mac com modelo incluído',
          '[Enconvo](/pt/power-local-llm/enconvo-review) — assistente de desktop com modelos locais e na nuvem',
          '[Kerlig](/pt/power-local-llm/kerlig-review) — app de Mac para escrever e conversar',
          '[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'Grux AIレビュー：Ollamaで動くが、Focus logはClaudeを使う',
    seoTitle: 'Grux AIレビュー：ローカル動作だがFocus logはClaude',
    intro: '[Grux AI](https://gruxai.com/)は、Appleシリコン搭載のmacOS 14以降向けの、MITライセンスの無料AIエージェントです。公式サイトによると、Ollamaと開発元が調整したモデルを使ってMac上だけで動かせ、シェルコマンドの取り消しとプレーンテキストのログを備えています。本レビューは2026年12月16日公開のバージョン3.4.0が対象で、2026年12月25日に確認したプロジェクトサイト、ドキュメント、GitHubリポジトリに基づいています。PromptQuorumはインストールも動作確認も行っていません。',
    metaDescription: 'Grux AIのレビュー。Ollamaで動くMIT無料のMacエージェント。公式サイトによるとFocus logは画面のフレームをClaudeへ送り、一部機能はクラウドのキーが必要です。',
    twitterDescription: 'Grux AIのレビュー。MITライセンスの無料Macエージェント。チャットはOllamaで動かせますが、公式サイトによるとFocus log、Research、MailboxはClaudeなど外部サービスを使います。',
    audience: 'ローカルモデルで動くAIエージェントを探していて、どの機能が引き続きクラウドを使うか知りたいMacユーザー。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'grux ai レビュー',
    targetKeywords: [
      'grux ai レビュー',
      'grux ai',
      'grux ai mac',
      'ローカル AI エージェント mac',
      'オープンソース AI エージェント macos',
      'grux local ollama',
    ],
    current_models_mentioned: [
      'Grux Local 2B',
      'Grux Local 4B',
      'Grux Local 9B',
      'Qwen 3.5',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
    ],
    leadAnswerBlock: '**Grux AIは、Ollama経由で自分のMac上で動かせる無料のオープンソースMacエージェントで、シェルコマンドの取り消しと実行内容のプレーンテキストログを備えています。**　**見極めるべき点：公式サイトによると、チャットは完全にローカルにできますが、Focus logはオンの間、画面のフレームをClaudeへ送り、複数の機能は外部のアカウントやキーを必要とします。**',
    quickAnswerTop: {
      ja: {
        question: 'Grux AIはすべて自分のMac上で動きますか。',
        answer: 'モデルの処理部分は動かせます。開発元によると、GruxをOllama（独自のGrux Localモデルまたは他のモデル）に向ければ、キーなしでチャットをMac内にとどめられます。一部の機能は外部サービスを使い続けます。Focus logはオンの間、画面のフレームをClaudeへ送り、ResearchはBrave Searchのキー、MailboxはIMAPの情報が必要です。',
        bullets: [
          'MITライセンスで無料です。ホスト型モデルを使う場合は、その提供元へ直接支払います。',
          'macOS 14以降のAppleシリコン専用で、Intel向けのビルドはありません。',
          '開発元によると、Developer IDで署名されAppleの公証を受けています。',
          '最新バージョンは2026年12月16日公開の3.4.0です。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡単な答え',
        anchor: 'quick-answer',
      },
      {
        label: 'Grux AIをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Grux AIとは',
        anchor: 'what-is-grux-ai',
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
        label: '確認できなかったこと',
        anchor: 'who-should-not-use',
      },
      {
        label: '競合と代替',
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
            text: 'Grux AIは、Ollama経由でローカルモデルを使え、実行したコマンドをすべて記録する、MITライセンスの無料Mac向けAIエージェントです。',
          },
          {
            type: 'plain-terms',
            text: 'ディスクイメージからインストールし、モデル（Mac上のOllama、Anthropicのキー、OpenAI互換のエンドポイント）を選ぶと、メール、カレンダー、ファイル、選んだフォルダ内のシェルを扱います。',
          },
        ],
        items: [
          '価格：MITライセンスで無料。ホスト型モデルの提供元からは直接請求されます。',
          '対応環境：macOS 14以降のAppleシリコン。IntelのMacでは起動できません。',
          'ローカルかクラウドか：開発元によると、チャットはキーなしのOllamaで動かせます。Focus log、Research、Mailbox、Compareは外部サービスを使います。',
          '安全設計：サイトによると、シェルは破壊的に見えるコマンドの前にプロジェクトのスナップショットを取り、すべてのコマンドをプレーンテキストのログに残します。',
          '保守状況：バージョン3.4.0は2026年12月16日付で、放置プロジェクトの警告は付きません。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に確認した公開情報に基づいています。PromptQuorumはGrux AIを実行していないため、性能は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Grux AIをインストールする前に',
        content: '**Grux AIをインストールする前に、どの機能が外部サービスを使うか、シェルコマンドを実行すること、Appleシリコンが必要なこと、初回起動で求められることの4点を確認してください。**',
        items: [
          '最初に知っておくこと：Ollamaを使えばモデルの処理はローカルですが、[開発元のローカルアシスタントのページ](https://gruxai.com/answers/local-ai-assistant-for-mac/)によると、Focus logはオンの間、画面のフレームをClaudeへ送ります。',
          '既知の制限：ローカルのGrux Localモデルでは、小型ローカルモデルがまだそれらのツールを確実に使えないため、取り消しやログの提案は設定手順の案内に置き換わるとホームページに書かれています。ResearchはBrave Searchのキー、MailboxはIMAPの情報が必要だと開発元は述べています。',
          '注意：Gruxはシェルコマンドを実行できます。サイトによると、選んだフォルダ内で実行され、保護モードではpush、デプロイ、公開、sudoは承認を待ちます。[利用規約](https://gruxai.com/terms)はソフトウェアを「現状のまま」、無保証で提供するとしています。',
          '要件：macOS 14以降のAppleシリコン。[ダウンロードページ](https://gruxai.com/download/)によると、GruxはOllamaをインストールしないので自分で入れます。ホームページによると、アプリは1日1回GitHubで新バージョンを確認し、設定でオフにできます。',
          '代替案：[Zeno](/ja/power-local-llm/zeno-review)は独自モデルを持つ無料のMac向けワークスペース、[Enconvo](/ja/power-local-llm/enconvo-review)はクローズドソースのデスクトップアシスタント、[Kerlig](/ja/power-local-llm/kerlig-review)は文章作成とチャット向けのMacアプリです。いずれもここでは検証していません。',
          'このページが加えるもの：Gruxのどの部分がMacにとどまり、どの部分が外部サービスを呼び出し、エージェントにコマンドを実行させる前に何を確認すべきかを一か所にまとめています。',
        ],
        note: '2026年12月25日に確認。開発元の記述であり、テスト結果ではありません。',
      },
      overview: {
        id: 'what-is-grux-ai',
        title: 'Grux AIとは',
        content: [
          '**Grux AIは、AIエージェントとして動くネイティブのMacアプリです。今開いているウィンドウを読み、選んだフォルダでコマンドを実行し、メール、カレンダー、ファイルに接続します。**公式サイトによると、Gruxのアカウントもサーバーもなく、チャットはMacから選んだモデルへ直接送られます。',
          'プロジェクトはDotcomJackがMITライセンスでGitHubに公開しており、サイトは[gruxai.com](https://gruxai.com/)です。[プライバシーページ](https://gruxai.com/privacy)によると、開発・保守はアメリカ合衆国ミシガン州デトロイトのDotcomJackが行っています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        itemHeadings: true,
        content: [
          '**Grux AIはディスクイメージまたはHomebrewでインストールします。ディスクイメージならターミナルは不要です。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'ディスクイメージ',
            '入手方法': '[ダウンロードページ](https://gruxai.com/download/)または[リリースページ](https://github.com/dotcomjack/grux/releases/latest)のGrux.dmg。サイトによると約26.8 MB',
          },
          {
            '項目': 'Homebrew',
            '入手方法': 'brew install --cask dotcomjack/tap/grux（サイトとリポジトリによる）',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[gruxai.com](https://gruxai.com/)',
          },
          {
            '項目': 'ドキュメント',
            '入手方法': '[gruxai.com/docs](https://gruxai.com/docs/)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/dotcomjack/grux](https://github.com/dotcomjack/grux)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[gruxai.com/privacy](https://gruxai.com/privacy)',
          },
        ],
        note: '確認したバージョン：3.4.0。GitHubによると2026年12月16日公開で、確認時点の最新です。サイトによると、アプリとディスクイメージはDeveloper IDで署名されAppleの公証を受けていますが、PromptQuorumは署名を検証していません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        itemHeadings: true,
        content: [
          '**AppleシリコンでmacOS 14以降のMacと、チャット用のモデルが必要です。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'Mac',
            '情報源の記載': 'AppleシリコンとmacOS 14以降。リリースにはarm64ビルドのみが含まれるため、IntelのMacでは起動できません',
          },
          {
            '項目': 'チャット用モデル',
            '情報源の記載': 'このMac上のOllama（キー不要）、Anthropic APIキー、または追加するOpenAI互換のエンドポイント',
          },
          {
            '項目': 'Grux Localのサイズ',
            '情報源の記載': '開発元によると、8 GBのMacには2B（テキストのみ）、16 GBには4B、24 GB以上には9B。Ollama経由でダウンロード',
          },
          {
            '項目': 'Ollama',
            '情報源の記載': 'Gruxはインストールしません。ollama.comまたはHomebrewから自分で入れます',
          },
          {
            '項目': '任意の機能',
            '情報源の記載': 'ResearchはBrave Searchのキー、MailboxはIMAPの情報、Compareはホスト型モデルとローカルモデルの両方が必要',
          },
          {
            '項目': '価格',
            '情報源の記載': '無料。ホスト型モデルの提供元からは直接請求されます',
          },
        ],
        note: '開発元が公表しているGrux Localのモデルサイズやタスクスコア（例：4Bは取り置きの464タスク中454）は、開発元が自社のタスクで測った値であり、PromptQuorumは再現していません。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**各項目は公式サイト、回答ページ、READMEに基づいており、動作確認はしていません。**',
        ],
        items: [
          '**取り消し付きシェル。**サイトによると、破壊的に見えるコマンドの前にプロジェクトを別のシャドウリポジトリにスナップショットし、取り消しでファイルを復元します。',
          '**プレーンテキストのログ。**シェルが実行したすべてのコマンドと、ファイルツールが読んだすべてのファイル（拒否を含む）が、Mac上のログに残ります。',
          '**承認。**チャットでは各シェルコマンドが承認を待ち、保護モードではpush、デプロイ、公開、sudoは承認するまで実行されません。',
          '**Grux Local。**開発元がQwen 3.5をもとに調整したモデルで、2B、4B、9Bのサイズがあり、Ollamaで動きます。',
          '**メール、カレンダー、ファイル。**サイトによると、Macに設定済みのアカウントから読み取り、多数のツールを備えたCommand Panelを提供します。',
          '**会議。**開発元によると、会議の音声はWhisperKitでデバイス上で文字起こしされます。',
          '**ツールサーバー。**バージョン3.4.0でWebアドレスによるMCPツールサーバーが加わり、ブラウザでのサインインまたはトークンの貼り付けで使えます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**開発元によると、Gruxのアカウントもサーバーもなく、チャットはMacから選んだモデルへ直接送られます。**[ローカルアシスタントのページ](https://gruxai.com/answers/local-ai-assistant-for-mac/)には、Ollamaならモデルの処理でトークンがマシンの外へ出ず、ホスト型モデルではその提供元が送信内容を見ると書かれています。READMEによると、コードには分析SDK、クラッシュレポーター、利用状況のビーコンがありません。',
          '**それでも外へ出るものがあります。**同じページによると、Focus logはオンの間、Ollama使用時でも画面のフレームをClaudeへ送ります。アプリは1日1回GitHubの公開リリースページを確認し、その際にGruxとmacOSのバージョンが伝わりますが、ホームページによると設定でオフにできます。READMEによると、天気を尋ねると場所がOpen-Meteoへ送られます。既定でオフのスイッチをオンにすると、一部のバックグラウンド処理が自分で運用するプロキシへ送られます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の記述であり、監査の結果ではありません。PromptQuorumはGruxのネットワーク通信を検査していません。シェルコマンドを実行し、メールやファイルを読むエージェントには、そうした権限を持つあらゆるツールと同じ注意が必要です。利用規約によると、ソフトウェアは無保証で提供されます。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**ローカルモデルで動くエージェントを求め**、Ollamaを自分でインストールできるMacユーザー。',
          '**実行したすべてのコマンドの記録と、リスクのあるシェルコマンドの取り消し**を、開発元の説明どおりに求める人。',
          '**16 GB以上のメモリ**があり、開発元が勧めるGrux Localの4Bまたは9Bを使える人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**エージェントの品質。**PromptQuorumはタスクを実行していないため、GruxとGrux Localが実際の作業をどれだけこなせるかは評価していません。開発元のスコアは自社のテストによるものです。',
          '**シェルと取り消しの安全性。**スナップショットと承認の設計は開発元の説明であり、PromptQuorumは試していません。利用規約が勧めるとおり、まず自分のケースで試してください。',
          '**速度と適合性。**開発元の速度とメモリの数値は自社のMacでのものです。ここでは何も測っていません。',
          '**未解決のIssue。**ユーザー報告の[Issue 29](https://github.com/dotcomjack/grux/issues/29)によると、監視フォルダの設定が存在しない設定項目を指しています。2026年11月に作成されたものです。',
          '**プラットフォーム。**Intel、Windows、Linux向けのビルドはありません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合と代替',
        itemHeadings: true,
        columns: [
          'ツール',
          'ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'ツール': '[Zeno](/ja/power-local-llm/zeno-review)',
            'ライセンス': 'クローズドソース',
            '主な違い': '開発元によるとオフラインでファイルを扱える、独自モデル付きの無料Mac向けワークスペース',
          },
          {
            'ツール': '[Enconvo](/ja/power-local-llm/enconvo-review)',
            'ライセンス': '独自（クローズドソース）',
            '主な違い': '開発元によるとMac、Windows、Linux向けで、ローカルモデルとクラウドモデルに対応するデスクトップアシスタント',
          },
          {
            'ツール': '[Kerlig](/ja/power-local-llm/kerlig-review)',
            'ライセンス': '独自（クローズドソース）',
            '主な違い': '開発元によると、自分のAPIキーまたはローカルモデルで文章作成とチャットができるMacアプリ',
          },
        ],
        note: 'ライセンスと説明はディレクトリの掲載情報に基づきます。Grux AIとの比較検証は行っていません。Grux AIのライセンスはMITです。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Grux AIは無料ですか。',
            a: 'コードはMITライセンスで、サイトによるとアカウントもサブスクリプションもありません。接続するホスト型モデルの提供元からは直接請求されます。開発元によると、Ollamaのローカルモデルなら実行コストはかかりません。',
          },
          {
            q: 'Grux AIはオフラインで使えますか。',
            a: '開発元によると、モデルの処理はOllamaでオフライン実行できます。ResearchやMailboxなどネットワークが前提の機能は引き続きネットワークが必要で、Focus logはオンの間、画面のフレームをClaudeへ送ります。',
          },
          {
            q: 'Grux AIでローカルモデルを使うには何が必要ですか。',
            a: '自分でインストールするOllamaとモデルです。開発元のページによると、Grux Localは8 GB、16 GB、24 GB以上のメモリ向けに2B、4B、9Bのサイズがあります。',
          },
          {
            q: 'Grux AIはIntel MacやWindowsで動きますか。',
            a: 'いいえ。ダウンロードページによると、macOS 14以降のAppleシリコン向けビルドのみです。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Grux AIは、ローカルモデルを使えるオープンソースのエージェントを求め、読みやすいログとシェルコマンドの取り消しがほしく、Ollamaのインストールと権限設定を自分で行えるMacユーザーに向いています。「ローカル」はモデルの処理部分に限った話と理解してください。画面のフレームをClaudeへ送りたくないならFocus logをオフにし、どの機能がキーを必要とするか確認し、シェルを任せる前に承認と取り消しを自分のケースで試してください。Intel Mac、Windows、Linuxの方は他を探すのが良いでしょう。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Grux AI公式サイト](https://gruxai.com/) — 公式サイト、機能、回答。',
          '[ダウンロードページ](https://gruxai.com/download/) — 要件、初回起動、Homebrew。',
          '[Mac向けローカルAIアシスタント](https://gruxai.com/answers/local-ai-assistant-for-mac/) — ローカルで動く部分と動かない部分。',
          '[Grux Local](https://gruxai.com/answers/grux-local-model/) — 開発元のローカルモデルとそのスコア。',
          '[プライバシーページ](https://gruxai.com/privacy) — サイトのプライバシーと運営者の住所。',
          '[利用規約](https://gruxai.com/terms) — ライセンスと免責。',
          '[リポジトリとREADME](https://github.com/dotcomjack/grux#readme) — 機能、プライバシー方針、MITライセンス。',
          '[リリースv3.4.0](https://github.com/dotcomjack/grux/releases/tag/v3.4.0) — 2026年12月16日付のリリースノート。',
          '[Issue 29](https://github.com/dotcomjack/grux/issues/29) — 監視フォルダ設定に関するユーザー報告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Zeno](/ja/power-local-llm/zeno-review) — モデル内蔵の無料Mac向けワークスペース',
          '[Enconvo](/ja/power-local-llm/enconvo-review) — ローカルとクラウドのモデルに対応するデスクトップアシスタント',
          '[Kerlig](/ja/power-local-llm/kerlig-review) — 文章作成とチャット向けのMacアプリ',
          '[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    title: 'Grux AI评测：可用Ollama运行，但Focus log会调用Claude',
    seoTitle: 'Grux AI评测：本地聊天，但Focus log用Claude',
    intro: '[Grux AI](https://gruxai.com/)是面向Apple芯片、macOS 14及以上系统的免费AI智能体，采用MIT许可证。据其官网介绍，它可借助Ollama和开发者调校的模型完全在你的Mac上运行，并为shell命令提供撤销功能和纯文本日志。本评测针对2026年12月16日发布的3.4.0版，依据是2026年12月25日查阅的项目官网、文档和GitHub仓库；PromptQuorum没有安装或测试过它。',
    metaDescription: 'Grux AI评测：基于Ollama的免费MIT许可Mac智能体。据官网，Focus log会把屏幕画面发给Claude，部分功能还需要云端密钥。',
    twitterDescription: 'Grux AI评测：免费、MIT许可的Mac智能体。聊天可用Ollama运行，但据官网，Focus log、Research和Mailbox会使用Claude等外部服务。',
    audience: '想用本地模型运行AI智能体、并想知道哪些功能仍依赖云端的Mac用户。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'grux ai 评测',
    targetKeywords: [
      'grux ai 评测',
      'grux ai',
      'grux ai mac',
      '本地 ai 智能体 mac',
      '开源 ai 智能体 macos',
      'grux local ollama',
    ],
    current_models_mentioned: [
      'Grux Local 2B',
      'Grux Local 4B',
      'Grux Local 9B',
      'Qwen 3.5',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
    ],
    leadAnswerBlock: '**Grux AI是一款免费开源的Mac智能体，可通过Ollama在你自己的Mac上运行，为shell命令提供撤销功能，并以纯文本记录它执行过的内容。**　**需要权衡的是：据其官网，聊天可以完全本地运行，但Focus log开启期间会把屏幕画面发送给Claude，另有多项功能需要外部账号或密钥。**',
    quickAnswerTop: {
      zh: {
        question: 'Grux AI能完全在我自己的Mac上运行吗？',
        answer: '模型环节可以。据开发者介绍，把Grux指向Ollama（用它自己的Grux Local模型或其他模型），聊天无需密钥即可留在你的Mac上。部分功能仍会使用外部服务：Focus log开启期间会把屏幕画面发给Claude，Research需要Brave Search密钥，Mailbox需要IMAP信息。',
        bullets: [
          '采用MIT许可证，免费；若使用托管模型，则直接向模型提供方付费。',
          '仅支持macOS 14及以上的Apple芯片，没有Intel版本。',
          '据开发者称，已使用Developer ID签名并通过Apple公证。',
          '最新版本为2026年12月16日发布的3.4.0。',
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
        label: '安装 Grux AI 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Grux AI 是什么？',
        anchor: 'what-is-grux-ai',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '使用条件',
        anchor: 'requirements',
      },
      {
        label: '来源确认的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合谁',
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
            text: 'Grux AI是一款免费的、采用MIT许可证的Mac AI智能体，可通过Ollama使用本地模型，并记录它执行的每条命令。',
          },
          {
            type: 'plain-terms',
            text: '通过磁盘映像安装，选择模型（Mac上的Ollama、Anthropic密钥或兼容OpenAI的端点），它就能处理你的邮件、日历、文件，并在你选定的文件夹内使用shell。',
          },
        ],
        items: [
          '价格：MIT许可证，免费；托管模型的提供方会直接向你收费。',
          '平台：macOS 14及以上的Apple芯片；Intel版Mac无法启动。',
          '本地还是云端：据开发者介绍，聊天可用Ollama无需密钥运行；Focus log、Research、Mailbox和Compare会使用外部服务。',
          '安全设计：据官网，shell在任何看似具破坏性的命令之前会为项目做快照，每条命令都写入纯文本日志。',
          '维护情况：3.4.0版日期为2026年12月16日，因此不触发停更警告。',
        ],
        callouts: [
          {
            type: 'note',
            text: '基于2026年12月25日查阅的公开资料。PromptQuorum没有运行过Grux AI，因此未评估其实际表现。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Grux AI 之前',
        content: '**安装Grux AI前请确认四点：哪些功能使用外部服务、它会执行shell命令、需要Apple芯片，以及首次启动会要求什么。**',
        items: [
          '首先要知道：使用Ollama时模型环节是本地的，但据[开发者的本地助手页面](https://gruxai.com/answers/local-ai-assistant-for-mac/)，Focus log开启期间会把屏幕画面发给Claude。',
          '已知限制：使用本地Grux Local模型时，首页说明撤销和日志建议会改为给出设置步骤，因为小型本地模型尚不能可靠地使用这些工具。开发者称Research需要Brave Search密钥，Mailbox需要IMAP信息。',
          '注意：Grux可以执行shell命令。据官网，命令在你选定的文件夹内运行，在受保护模式下，push、部署、发布或sudo会等待你批准；[条款](https://gruxai.com/terms)将软件按“现状”提供，不作保证。',
          '要求：macOS 14及以上的Apple芯片；据[下载页面](https://gruxai.com/download/)，Grux不会安装Ollama，需要你自行安装。据首页，应用每天向GitHub查询一次新版本，可在设置中关闭。',
          '替代方案：[Zeno](/zh/power-local-llm/zeno-review)是自带模型的免费Mac工作区，[Enconvo](/zh/power-local-llm/enconvo-review)是闭源桌面助手，[Kerlig](/zh/power-local-llm/kerlig-review)是用于写作和聊天的Mac应用；此处均未测试。',
          '本页的价值：把Grux哪些部分留在你的Mac上、哪些会调用外部服务，以及让智能体执行命令前该检查什么，集中在一处说明。',
        ],
        note: '2026年12月25日查阅；均为开发者的说法，不是测试结果。',
      },
      overview: {
        id: 'what-is-grux-ai',
        title: 'Grux AI 是什么？',
        content: [
          '**Grux AI是一款原生Mac应用，作为AI智能体运行：读取你当前所在的窗口，在你选定的文件夹中执行命令，并连接你的邮件、日历和文件。**据官网，没有Grux账号，也没有Grux服务器；聊天从你的Mac直接发往你选择的模型。',
          '项目由DotcomJack在GitHub上以MIT许可证发布，官网为[gruxai.com](https://gruxai.com/)。据其[隐私页面](https://gruxai.com/privacy)，项目由位于美国密歇根州底特律的DotcomJack开发和维护。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        itemHeadings: true,
        content: [
          '**Grux AI可通过磁盘映像或Homebrew安装；使用磁盘映像无需终端。**',
        ],
        columns: [
          '项目',
          '获取方法',
        ],
        rows: [
          {
            '项目': '磁盘映像',
            '获取方法': '[下载页面](https://gruxai.com/download/)或[发布页面](https://github.com/dotcomjack/grux/releases/latest)上的Grux.dmg；据官网约26.8 MB',
          },
          {
            '项目': 'Homebrew',
            '获取方法': 'brew install --cask dotcomjack/tap/grux（据官网和仓库）',
          },
          {
            '项目': '官网',
            '获取方法': '[gruxai.com](https://gruxai.com/)',
          },
          {
            '项目': '文档',
            '获取方法': '[gruxai.com/docs](https://gruxai.com/docs/)',
          },
          {
            '项目': '源代码',
            '获取方法': '[github.com/dotcomjack/grux](https://github.com/dotcomjack/grux)',
          },
          {
            '项目': '隐私政策',
            '获取方法': '[gruxai.com/privacy](https://gruxai.com/privacy)',
          },
        ],
        note: '核查的版本：3.4.0，据GitHub发布于2026年12月16日，是核查时的最新版本。据官网，应用和磁盘映像已用Developer ID签名并通过Apple公证；PromptQuorum没有验证签名。',
      },
      requirements: {
        id: 'requirements',
        title: '使用条件',
        itemHeadings: true,
        content: [
          '**需要一台Apple芯片、macOS 14及以上的Mac，以及一个用于聊天的模型。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': 'Mac',
            '来源说明': 'Apple芯片和macOS 14及以上；发布包只含一个arm64版本，因此Intel版Mac无法启动',
          },
          {
            '项目': '聊天模型',
            '来源说明': '此Mac上的Ollama（无需密钥）、Anthropic API密钥，或你添加的兼容OpenAI的端点',
          },
          {
            '项目': 'Grux Local的规格',
            '来源说明': '据开发者：8 GB的Mac用2B（仅文本），16 GB用4B，24 GB及以上用9B，通过Ollama下载',
          },
          {
            '项目': 'Ollama',
            '来源说明': 'Grux不会安装；需从ollama.com或用Homebrew自行安装',
          },
          {
            '项目': '可选功能',
            '来源说明': 'Research需要Brave Search密钥，Mailbox需要IMAP信息，Compare需要一个托管模型和一个本地模型',
          },
          {
            '项目': '价格',
            '来源说明': '免费；托管模型的提供方直接向你收费',
          },
        ],
        note: '开发者公布的Grux Local模型规格和任务得分（例如4B在保留的464项任务中完成454项）是开发者用自己的任务测得的，PromptQuorum没有复现。',
      },
      features: {
        id: 'key-features',
        title: '来源确认的功能',
        content: [
          '**每一项都来自官网、其问答页面或README；均未经测试。**',
        ],
        items: [
          '**可撤销的shell。**据官网，在看似具破坏性的命令之前，shell会把项目快照到一个独立的影子仓库，撤销即可恢复你的文件。',
          '**纯文本日志。**shell执行的每条命令和文件工具读取的每个文件（包括被拒绝的）都会写入你Mac上的日志。',
          '**批准机制。**在聊天中，每条shell命令都等待你批准；在受保护模式下，push、部署、发布或sudo在你批准前不会运行。',
          '**Grux Local。**开发者在Qwen 3.5基础上微调的模型，有2B、4B和9B规格，通过Ollama运行。',
          '**邮件、日历和文件。**据官网，它从你Mac上已有的账号读取，并提供带有大量工具的Command Panel。',
          '**会议。**据开发者介绍，会议音频使用WhisperKit在设备上转写。',
          '**工具服务器。**3.4.0版新增通过网址接入MCP工具服务器，可用浏览器登录或粘贴令牌。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据开发者称，没有Grux账号，也没有Grux服务器，聊天从你的Mac直接发往你选择的模型。**[本地助手页面](https://gruxai.com/answers/local-ai-assistant-for-mac/)说，使用Ollama时，模型环节没有任何令牌离开本机；而使用托管模型时，该提供方能看到你发送的内容。README称代码中没有分析SDK、崩溃上报器或使用情况信标。',
          '**不过仍有些内容会发出。**同一页面说，Focus log开启期间，即使使用Ollama也会把屏幕画面发给Claude。应用每天查询一次GitHub的公开发布页面，这会让对方知道你的Grux和macOS版本，据首页可在设置中关闭。据README，询问天气会把所在地发给Open-Meteo。一个默认关闭的开关可把部分后台任务发送到你自己运行的代理。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发者的说法，不是审计结果。PromptQuorum没有检查Grux的网络流量。能执行shell命令、读取邮件和文件的智能体，需要像对待任何拥有此类权限的工具一样谨慎；据条款，软件不提供任何保证。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**想要使用本地模型的智能体**、并愿意自行安装Ollama的Mac用户。',
          '**想要记录每条已执行命令**，并希望风险较大的shell命令可撤销的人，其做法以开发者的描述为准。',
          '**内存16 GB及以上**、可使用开发者推荐的Grux Local 4B或9B规格的用户。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**智能体质量。**PromptQuorum没有运行任何任务，因此没有评估Grux和Grux Local完成真实工作的能力；开发者公布的得分来自其自己的测试。',
          '**shell与撤销的安全性。**快照和批准的设计是开发者的描述；PromptQuorum没有测试，请先用你自己的案例试验，条款也如此建议。',
          '**速度与适配。**开发者给出的速度和内存数据来自其自己的Mac；这里没有测量任何一项。',
          '**未解决的Issue。**一位用户的报告[Issue 29](https://github.com/dotcomjack/grux/issues/29)称，监视文件夹的设置指向一个不存在的设置项；该Issue创建于2026年11月。',
          '**平台。**没有Intel、Windows或Linux版本。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        columns: [
          '工具',
          '许可证',
          '主要区别',
        ],
        rows: [
          {
            '工具': '[Zeno](/zh/power-local-llm/zeno-review)',
            '许可证': '闭源',
            '主要区别': '据开发者介绍，自带模型、可离线处理文件的免费Mac工作区',
          },
          {
            '工具': '[Enconvo](/zh/power-local-llm/enconvo-review)',
            '许可证': '专有（闭源）',
            '主要区别': '据开发者介绍，支持本地和云端模型、覆盖Mac、Windows和Linux的桌面助手',
          },
          {
            '工具': '[Kerlig](/zh/power-local-llm/kerlig-review)',
            '许可证': '专有（闭源）',
            '主要区别': '据开发者介绍，可用你自己的API密钥或本地模型进行写作和聊天的Mac应用',
          },
        ],
        note: '许可证与描述依据目录条目；均未与Grux AI对比测试。Grux AI采用MIT许可证。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Grux AI免费吗？',
            a: '代码采用MIT许可证，据官网没有账号或订阅。你接入的托管模型提供方会直接向你收费；据开发者介绍，通过Ollama使用本地模型没有运行成本。',
          },
          {
            q: 'Grux AI可以离线使用吗？',
            a: '据开发者介绍，模型环节可通过Ollama离线运行。依赖网络的功能（如Research和Mailbox）仍需联网，而Focus log开启期间会把屏幕画面发给Claude。',
          },
          {
            q: 'Grux AI使用本地模型需要什么？',
            a: '需要你自己安装的Ollama和一个模型。据开发者页面，Grux Local有2B、4B、9B规格，分别对应8 GB、16 GB和24 GB及以上内存。',
          },
          {
            q: 'Grux AI能在Intel Mac或Windows上运行吗？',
            a: '不能。据下载页面，发布包只有适用于macOS 14及以上Apple芯片的版本。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Grux AI适合这样的Mac用户：想要一个可使用本地模型的开源智能体，希望有易读的日志和shell命令撤销功能，并愿意自己安装Ollama、设置权限。请把“本地”理解为模型环节：若屏幕画面不能发给Claude，就关闭Focus log，核对哪些功能需要密钥，并在把shell交给智能体之前，用你自己的案例试验批准和撤销功能。使用Intel Mac、Windows或Linux的用户应另寻他选。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Grux AI官网](https://gruxai.com/) — 官方网站、功能与问答。',
          '[下载页面](https://gruxai.com/download/) — 系统要求、首次启动和Homebrew。',
          '[Mac上的本地AI助手](https://gruxai.com/answers/local-ai-assistant-for-mac/) — 哪些在本地运行、哪些不是。',
          '[Grux Local](https://gruxai.com/answers/grux-local-model/) — 开发者的本地模型及其得分。',
          '[隐私页面](https://gruxai.com/privacy) — 网站隐私和运营方地址。',
          '[条款](https://gruxai.com/terms) — 许可证与免责声明。',
          '[仓库与README](https://github.com/dotcomjack/grux#readme) — 功能、隐私立场和MIT许可证。',
          '[版本v3.4.0](https://github.com/dotcomjack/grux/releases/tag/v3.4.0) — 2026年12月16日的发布说明。',
          '[Issue 29](https://github.com/dotcomjack/grux/issues/29) — 用户关于监视文件夹设置的报告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Zeno](/zh/power-local-llm/zeno-review) — 自带模型的免费Mac工作区',
          '[Enconvo](/zh/power-local-llm/enconvo-review) — 支持本地和云端模型的桌面助手',
          '[Kerlig](/zh/power-local-llm/kerlig-review) — 用于写作和聊天的Mac应用',
          '[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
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
    title: 'مراجعة Grux AI: يعمل مع Ollama لكن Focus log يستعين بـ Claude',
    seoTitle: 'مراجعة Grux AI: دردشة محلية لكن Focus log يرسل إلى Claude',
    intro: '[Grux AI](https://gruxai.com/) وكيل ذكاء اصطناعي مجاني بترخيص MIT لنظام macOS 14 أو أحدث على معالجات Apple silicon. بحسب موقعه، يمكنه العمل بالكامل على جهاز Mac لديك عبر Ollama ونموذج ضبطه المطوّر، مع تراجع عن أوامر shell وسجل نصي بسيط. تغطي هذه المراجعة الإصدار 3.4.0 الصادر في 16 ديسمبر 2026، وتستند إلى موقع المشروع وصفحات التوثيق ومستودع GitHub التي قُرئت في 25 ديسمبر 2026؛ لم تثبّته PromptQuorum ولم تختبره.',
    metaDescription: 'مراجعة Grux AI: وكيل Mac مجاني بترخيص MIT يعمل مع Ollama. بحسب موقعه، يرسل Focus log لقطة من الشاشة إلى Claude وبعض الميزات تحتاج مفاتيح سحابية.',
    twitterDescription: 'مراجعة Grux AI: وكيل Mac مجاني بترخيص MIT. يمكن تشغيل الدردشة عبر Ollama، لكن بحسب موقعه تستخدم ميزات Focus log وResearch وMailbox خدمات خارجية مثل Claude.',
    audience: 'مستخدمو Mac الذين يريدون وكيل ذكاء اصطناعي بنماذج محلية ويحتاجون إلى معرفة أي الميزات ما زالت تستخدم السحابة.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة grux ai',
    targetKeywords: [
      'مراجعة grux ai',
      'grux ai',
      'grux ai mac',
      'وكيل ذكاء اصطناعي محلي mac',
      'وكيل ذكاء اصطناعي مفتوح المصدر macos',
      'grux local ollama',
    ],
    current_models_mentioned: [
      'Grux Local 2B',
      'Grux Local 4B',
      'Grux Local 9B',
      'Qwen 3.5',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
    ],
    leadAnswerBlock: '**Grux AI وكيل Mac مجاني ومفتوح المصدر يمكنه العمل على جهاز Mac لديك عبر Ollama، مع تراجع عن أوامر shell وسجل نصي بسيط لما نفّذه.** **الأمر الذي يستحق الموازنة: بحسب موقعه نفسه، يمكن أن تكون الدردشة محلية بالكامل، لكن Focus log يرسل لقطة من شاشتك إلى Claude أثناء تشغيله، وتحتاج عدة ميزات إلى حسابات أو مفاتيح خارجية.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Grux AI بالكامل على جهاز Mac الخاص بي؟',
        answer: 'خطوة النموذج يمكنها ذلك. بحسب المطوّر، توجيه Grux إلى Ollama، بنموذجه Grux Local أو بنموذج آخر، يُبقي الدردشة على جهازك دون مفتاح. لكن بعض الميزات تستخدم خدمات خارجية: يرسل Focus log لقطة من شاشتك إلى Claude أثناء تشغيله، ويحتاج Research إلى مفتاح Brave Search، ويحتاج Mailbox إلى بيانات IMAP.',
        bullets: [
          'ترخيص MIT ومجاني؛ تدفع مباشرة لمزوّد النماذج إن استخدمت نموذجًا مستضافًا.',
          'macOS 14 أو أحدث على Apple silicon فقط؛ لا توجد نسخة لأجهزة Intel.',
          'موقّع بشهادة Developer ID ومُوثَّق من Apple، بحسب المطوّر.',
          'أحدث إصدار: 3.4.0 بتاريخ 16 ديسمبر 2026.',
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
        label: 'قبل تثبيت Grux AI',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Grux AI؟',
        anchor: 'what-is-grux-ai',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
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
            text: 'Grux AI وكيل ذكاء اصطناعي مجاني بترخيص MIT لنظام Mac، يمكنه استخدام نموذج محلي عبر Ollama ويسجّل كل أمر ينفّذه.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّته من صورة قرص، ثم تختار نموذجًا (Ollama على جهازك أو مفتاح Anthropic أو نقطة نهاية متوافقة مع OpenAI)، فيعمل مع بريدك وتقويمك وملفاتك وshell داخل المجلدات التي تحددها.',
          },
        ],
        items: [
          'السعر: مجاني بترخيص MIT؛ يحاسبك مزوّدو النماذج المستضافة مباشرة.',
          'المنصة: macOS 14 أو أحدث على Apple silicon؛ لا يمكن تشغيله على جهاز Mac بمعالج Intel.',
          'محلي أم سحابي: بحسب المطوّر، يمكن تشغيل الدردشة عبر Ollama دون مفتاح؛ وتستخدم ميزات Focus log وResearch وMailbox وCompare خدمات خارجية.',
          'تصميم الأمان: بحسب الموقع، يلتقط shell لقطة من مشروعك قبل أي أمر يبدو مدمّرًا، ويذهب كل أمر إلى سجل نصي بسيط.',
          'الصيانة: الإصدار 3.4.0 بتاريخ 16 ديسمبر 2026، فلا ينطبق تحذير توقف المشروع.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى مصادر عامة قُرئت في 25 ديسمبر 2026. لم تشغّل PromptQuorum تطبيق Grux AI، لذا لم يُقيَّم مدى جودة أدائه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Grux AI',
        content: '**تحقق من أربعة أمور قبل تثبيت Grux AI: أي الميزات تستخدم خدمات خارجية، وأنه ينفّذ أوامر shell، وأنه يحتاج Apple silicon، وما يطلبه التشغيل الأول.**',
        items: [
          'أول ما ينبغي معرفته: مع Ollama تكون خطوة النموذج محلية، لكن بحسب [صفحة المطوّر عن المساعد المحلي](https://gruxai.com/answers/local-ai-assistant-for-mac/) يرسل Focus log لقطة من شاشتك إلى Claude أثناء تشغيله.',
          'قيد معروف: مع نموذج Grux Local المحلي، تقول الصفحة الرئيسية إن اقتراحات التراجع والسجل تُستبدل بخطوات إعداد، لأن النموذج المحلي الصغير لا يستخدم هذه الأدوات بثبات بعد. ويحتاج Research إلى مفتاح Brave Search وMailbox إلى بيانات IMAP، بحسب المطوّر.',
          'تنبيه: يستطيع Grux تنفيذ أوامر shell. بحسب الموقع، تُنفَّذ داخل مجلدات تختارها، وفي الوضع المحمي ينتظر push أو النشر أو الإصدار أو sudo موافقتك؛ وتصف [الشروط](https://gruxai.com/terms) البرنامج «كما هو» دون ضمان.',
          'المتطلبات: macOS 14 أو أحدث على Apple silicon؛ لا يثبّت Grux برنامج Ollama، بل تثبّته بنفسك، بحسب [صفحة التنزيل](https://gruxai.com/download/). مرة يوميًا يسأل التطبيق GitHub عن إصدار جديد، ويمكن إيقاف ذلك من الإعدادات، بحسب الصفحة الرئيسية.',
          'بدائل: [Zeno](/ar/power-local-llm/zeno-review) مساحة عمل مجانية لنظام Mac بنموذج خاص، و[Enconvo](/ar/power-local-llm/enconvo-review) مساعد مكتبي مغلق المصدر، و[Kerlig](/ar/power-local-llm/kerlig-review) تطبيق Mac للكتابة والدردشة؛ لم يُختبر أي منها هنا.',
          'ما تضيفه هذه الصفحة: أي أجزاء Grux تبقى على جهازك، وأيها يستدعي خدمات خارجية، وما ينبغي فحصه قبل أن تترك وكيلًا ينفّذ الأوامر، في مكان واحد.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ هذه أقوال المطوّر وليست نتائج اختبار.',
      },
      overview: {
        id: 'what-is-grux-ai',
        title: 'ما هو Grux AI؟',
        content: [
          '**Grux AI تطبيق Mac أصيل يعمل كوكيل ذكاء اصطناعي: يقرأ النافذة التي أنت فيها، وينفّذ أوامر في مجلدات تختارها، ويتصل ببريدك وتقويمك وملفاتك.** بحسب موقعه، لا يوجد حساب Grux ولا خادم Grux؛ تنتقل الدردشة مباشرة من جهازك إلى النموذج الذي تختاره.',
          'يُنشر المشروع على GitHub بواسطة DotcomJack بترخيص MIT، وموقعه [gruxai.com](https://gruxai.com/). بحسب [صفحة الخصوصية](https://gruxai.com/privacy)، يطوّره ويصونه DotcomJack في ديترويت بولاية ميشيغان في الولايات المتحدة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        itemHeadings: true,
        content: [
          '**يُثبَّت Grux AI من صورة قرص أو عبر Homebrew؛ ولا حاجة إلى الطرفية مع صورة القرص.**',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'صورة القرص',
            'كيفية الحصول عليه': 'Grux.dmg من [صفحة التنزيل](https://gruxai.com/download/) أو [صفحة الإصدارات](https://github.com/dotcomjack/grux/releases/latest)؛ نحو 26.8 MB بحسب الموقع',
          },
          {
            'الخيار': 'Homebrew',
            'كيفية الحصول عليه': 'brew install --cask dotcomjack/tap/grux، بحسب الموقع والمستودع',
          },
          {
            'الخيار': 'الموقع',
            'كيفية الحصول عليه': '[gruxai.com](https://gruxai.com/)',
          },
          {
            'الخيار': 'التوثيق',
            'كيفية الحصول عليه': '[gruxai.com/docs](https://gruxai.com/docs/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيفية الحصول عليه': '[github.com/dotcomjack/grux](https://github.com/dotcomjack/grux)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيفية الحصول عليه': '[gruxai.com/privacy](https://gruxai.com/privacy)',
          },
        ],
        note: 'الإصدار المفحوص: 3.4.0، صدر في 16 ديسمبر 2026 بحسب GitHub، وهو الأحدث وقت الفحص. بحسب الموقع، التطبيق وصورة القرص موقّعان بشهادة Developer ID ومُوثَّقان من Apple؛ لم تتحقق PromptQuorum من التوقيع.',
      },
      requirements: {
        id: 'requirements',
        title: 'المتطلبات',
        itemHeadings: true,
        content: [
          '**تحتاج إلى جهاز Mac بمعالج Apple silicon ونظام macOS 14 أو أحدث، إضافة إلى نموذج للدردشة.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'جهاز Mac',
            'ما تقوله المصادر': 'Apple silicon وmacOS 14 أو أحدث؛ يضم الإصدار بناءً واحدًا arm64، فلا يمكن تشغيله على جهاز Mac بمعالج Intel',
          },
          {
            'البند': 'نموذج الدردشة',
            'ما تقوله المصادر': 'Ollama على هذا الجهاز دون مفتاح، أو مفتاح Anthropic API، أو نقطة نهاية متوافقة مع OpenAI تضيفها',
          },
          {
            'البند': 'أحجام Grux Local',
            'ما تقوله المصادر': 'بحسب المطوّر: 2B لأجهزة 8 GB (نص فقط)، و4B لـ 16 GB، و9B لـ 24 GB أو أكثر، تُنزَّل عبر Ollama',
          },
          {
            'البند': 'Ollama',
            'ما تقوله المصادر': 'لا يثبّته Grux؛ تثبّته من ollama.com أو عبر Homebrew',
          },
          {
            'البند': 'ميزات اختيارية',
            'ما تقوله المصادر': 'يطلب Research مفتاح Brave Search، ويطلب Mailbox بيانات IMAP، ويحتاج Compare إلى نموذج مستضاف وآخر محلي',
          },
          {
            'البند': 'السعر',
            'ما تقوله المصادر': 'مجاني؛ يحاسبك مزوّد النماذج المستضافة مباشرة',
          },
        ],
        note: 'أحجام النماذج ونتائج المهام التي ينشرها المطوّر لـ Grux Local (مثل 454 من 464 مهمة محتجزة للنموذج 4B) هي قياسات المطوّر على مهامه الخاصة؛ لم تكررها PromptQuorum.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: [
          '**كل بند مأخوذ من الموقع أو صفحات الأسئلة والأجوبة أو ملف README؛ ولم يُختبر شيء منها.**',
        ],
        items: [
          '**shell مع تراجع.** بحسب الموقع، يلتقط shell لقطة من مشروعك في مستودع ظلّي منفصل قبل أمر يبدو مدمّرًا، ويعيد التراجع ملفاتك.',
          '**سجل نصي بسيط.** كل أمر ينفّذه shell وكل ملف تقرؤه أداة الملفات، بما في ذلك الرفض، يُسجَّل في سجل على جهازك.',
          '**الموافقات.** في الدردشة ينتظر كل أمر shell موافقتك، وفي الوضع المحمي لا يعمل push أو النشر أو الإصدار أو sudo حتى توافق.',
          '**Grux Local.** نموذج ضبطه المطوّر انطلاقًا من Qwen 3.5، بأحجام 2B و4B و9B، ويعمل عبر Ollama.',
          '**البريد والتقويم والملفات.** بحسب الموقع، يقرؤها من الحسابات الموجودة أصلًا على جهازك ويوفّر Command Panel بأدوات كثيرة.',
          '**الاجتماعات.** بحسب المطوّر، يُفرَّغ صوت الاجتماعات نصيًا على الجهاز عبر WhisperKit.',
          '**خوادم الأدوات.** يضيف الإصدار 3.4.0 خوادم أدوات MCP عبر عنوان ويب، مع تسجيل دخول من المتصفح أو رمز يُلصق.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب المطوّر، لا يوجد حساب Grux ولا خادم Grux، وتنتقل الدردشة مباشرة من جهازك إلى النموذج الذي اخترته.** تقول [صفحة المساعد المحلي](https://gruxai.com/answers/local-ai-assistant-for-mac/) إنه مع Ollama لا يغادر أي رمز الجهاز في خطوة النموذج، بينما مع نموذج مستضاف يرى ذلك المزوّد ما ترسله. ويقول README إن الشيفرة لا تحتوي على SDK للتحليلات ولا مُبلِّغ أعطال ولا إشارة استخدام.',
          '**ومع ذلك تخرج بعض الأشياء.** تقول الصفحة نفسها إن Focus log يرسل، أثناء تشغيله، لقطة من شاشتك إلى Claude حتى مع Ollama. مرة يوميًا يستعلم التطبيق عن صفحة الإصدارات العامة في GitHub، فيعرف الطرف الآخر إصداري Grux وmacOS لديك، ويمكن إيقافه من الإعدادات بحسب الصفحة الرئيسية. والسؤال عن الطقس يرسل الموقع إلى Open-Meteo بحسب README. ومفتاح مُعطَّل افتراضيًا قد يرسل بعض مهام الخلفية إلى وكيل (proxy) تشغّله بنفسك.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة في Grux. الوكيل الذي ينفّذ أوامر shell ويقرأ بريدك وملفاتك يتطلب الحذر نفسه الذي تتطلبه أي أداة بهذه الصلاحيات؛ وبحسب الشروط يُقدَّم البرنامج دون ضمان.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مستخدمو Mac الذين يريدون وكيلًا بنموذج محلي** وسيثبّتون Ollama بأنفسهم.',
          '**من يريدون سجلًا لكل أمر نُفِّذ** وتراجعًا عن أوامر shell الخطرة كما وصفها المطوّر.',
          '**أصحاب ذاكرة 16 GB أو أكثر،** القادرون على استخدام حجمي Grux Local 4B أو 9B اللذين يوصي بهما المطوّر.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة الوكيل.** لم تنفّذ PromptQuorum أي مهمة، فلم يُقيَّم مدى جودة أداء Grux وGrux Local في عمل حقيقي؛ ونتائج المطوّر مصدرها اختباراته الخاصة.',
          '**أمان shell والتراجع.** تصميم اللقطات والموافقات هو وصف المطوّر؛ لم تختبره PromptQuorum، فجرّبه أولًا على حالاتك كما تنصح الشروط.',
          '**السرعة والملاءمة.** أرقام السرعة والذاكرة لدى المطوّر من أجهزة Mac الخاصة به؛ ولم يُقَس أي منها هنا.',
          '**مشكلة مفتوحة.** يقول بلاغ مستخدم، [Issue 29](https://github.com/dotcomjack/grux/issues/29)، إن إعداد المجلدات المراقَبة يشير إلى إعداد غير موجود؛ فُتح في نوفمبر 2026.',
          '**المنصات.** لا توجد نسخة لأجهزة Intel أو Windows أو Linux.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        columns: [
          'الأداة',
          'الترخيص',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'الأداة': '[Zeno](/ar/power-local-llm/zeno-review)',
            'الترخيص': 'مغلق المصدر',
            'الفرق الرئيسي': 'مساحة عمل مجانية لنظام Mac بنموذج خاص تعمل مع الملفات دون اتصال، بحسب مطوّرها',
          },
          {
            'الأداة': '[Enconvo](/ar/power-local-llm/enconvo-review)',
            'الترخيص': 'ملكي (مغلق المصدر)',
            'الفرق الرئيسي': 'مساعد مكتبي لأنظمة Mac وWindows وLinux بنماذج محلية وسحابية، بحسب مطوّره',
          },
          {
            'الأداة': '[Kerlig](/ar/power-local-llm/kerlig-review)',
            'الترخيص': 'ملكي (مغلق المصدر)',
            'الفرق الرئيسي': 'تطبيق Mac للكتابة والدردشة بمفاتيح API الخاصة بك أو بنماذج محلية، بحسب مطوّره',
          },
        ],
        note: 'التراخيص والأوصاف من بطاقات الدليل؛ لم يُختبر أي منها مقابل Grux AI. ترخيص Grux AI هو MIT.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Grux AI مجاني؟',
            a: 'الشيفرة بترخيص MIT، وبحسب الموقع لا يوجد حساب ولا اشتراك. يحاسبك مباشرة أي مزوّد نماذج مستضافة تربطه به؛ وبحسب المطوّر لا توجد تكلفة تشغيل مع نموذج محلي عبر Ollama.',
          },
          {
            q: 'هل يعمل Grux AI دون اتصال بالإنترنت؟',
            a: 'بحسب المطوّر، يمكن تشغيل خطوة النموذج دون اتصال عبر Ollama. أما الميزات المعتمدة على الشبكة مثل Research وMailbox فما زالت تحتاج إليها، ويرسل Focus log لقطة من شاشتك إلى Claude أثناء تشغيله.',
          },
          {
            q: 'ماذا يحتاج Grux AI لاستخدام نموذج محلي؟',
            a: 'برنامج Ollama الذي تثبّته بنفسك ونموذجًا. يتوفر Grux Local من المطوّر بأحجام 2B و4B و9B لذاكرة 8 GB و16 GB و24 GB أو أكثر، بحسب صفحاته.',
          },
          {
            q: 'هل يعمل Grux AI على Mac بمعالج Intel أو على Windows؟',
            a: 'لا. يضم الإصدار بناءً واحدًا لـ Apple silicon مع macOS 14 أو أحدث، بحسب صفحة التنزيل.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Grux AI مستخدمي Mac الذين يريدون وكيلًا مفتوح المصدر قادرًا على استخدام نموذج محلي، مع سجل مقروء وتراجع عن أوامر shell، والذين سيثبّتون Ollama ويضبطون الأذونات بأنفسهم. طبّق كلمة «محلي» على خطوة النموذج فقط: أبقِ Focus log مُعطَّلًا إن كان لا يجوز أن تذهب لقطات الشاشة إلى Claude، وتحقق من الميزات التي تطلب مفاتيح، وجرّب الموافقة والتراجع على حالاتك قبل أن تأتمن وكيلًا على shell لديك. ومن يستخدم Mac بمعالج Intel أو Windows أو Linux فعليه البحث في مكان آخر.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Grux AI](https://gruxai.com/) — الموقع الرسمي والميزات والأجوبة.',
          '[صفحة التنزيل](https://gruxai.com/download/) — المتطلبات والتشغيل الأول وHomebrew.',
          '[مساعد ذكاء اصطناعي محلي لنظام Mac](https://gruxai.com/answers/local-ai-assistant-for-mac/) — ما يعمل محليًا وما لا يعمل.',
          '[Grux Local](https://gruxai.com/answers/grux-local-model/) — نموذج المطوّر المحلي ونتائجه.',
          '[صفحة الخصوصية](https://gruxai.com/privacy) — خصوصية الموقع وعنوان المشغّل.',
          '[الشروط](https://gruxai.com/terms) — الترخيص وإخلاء الضمان.',
          '[المستودع وREADME](https://github.com/dotcomjack/grux#readme) — الميزات وموقف الخصوصية وترخيص MIT.',
          '[الإصدار v3.4.0](https://github.com/dotcomjack/grux/releases/tag/v3.4.0) — ملاحظات إصدار 16 ديسمبر 2026.',
          '[Issue 29](https://github.com/dotcomjack/grux/issues/29) — بلاغ مستخدم عن إعداد المجلدات المراقَبة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Zeno](/ar/power-local-llm/zeno-review) — مساحة عمل مجانية لنظام Mac بنموذج مدمج',
          '[Enconvo](/ar/power-local-llm/enconvo-review) — مساعد مكتبي بنماذج محلية وسحابية',
          '[Kerlig](/ar/power-local-llm/kerlig-review) — تطبيق Mac للكتابة والدردشة',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Grux AI 리뷰: Ollama로 돌지만 Focus log는 Claude를 씁니다',
    seoTitle: 'Grux AI 리뷰: 로컬 채팅, Focus log는 Claude',
    intro: '[Grux AI](https://gruxai.com/)는 Apple 실리콘의 macOS 14 이상용 MIT 라이선스 무료 AI 에이전트입니다. 공식 사이트에 따르면 Ollama와 개발자가 조정한 모델로 Mac에서 전부 실행할 수 있고, 셸 명령 되돌리기와 일반 텍스트 로그를 제공합니다. 이 리뷰는 2026년 12월 16일 공개된 3.4.0 버전을 다루며, 2026년 12월 25일에 확인한 프로젝트 사이트, 문서, GitHub 저장소에 근거합니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Grux AI 리뷰: Ollama로 돌아가는 MIT 무료 Mac 에이전트. 공식 사이트에 따르면 Focus log는 화면 프레임을 Claude로 보내고 일부 기능은 클라우드 키가 필요합니다.',
    twitterDescription: 'Grux AI 리뷰: MIT 라이선스 무료 Mac 에이전트. 채팅은 Ollama로 실행할 수 있지만 공식 사이트에 따르면 Focus log, Research, Mailbox는 Claude 등 외부 서비스를 씁니다.',
    audience: '로컬 모델로 AI 에이전트를 쓰고 싶고, 어떤 기능이 여전히 클라우드를 쓰는지 알아야 하는 Mac 사용자.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'grux ai 리뷰',
    targetKeywords: [
      'grux ai 리뷰',
      'grux ai',
      'grux ai mac',
      '로컬 ai 에이전트 mac',
      '오픈소스 ai 에이전트 macos',
      'grux local ollama',
    ],
    current_models_mentioned: [
      'Grux Local 2B',
      'Grux Local 4B',
      'Grux Local 9B',
      'Qwen 3.5',
    ],
    current_hardware_mentioned: [
      'Apple silicon',
    ],
    leadAnswerBlock: '**Grux AI는 Ollama를 통해 내 Mac에서 실행할 수 있는 무료 오픈소스 Mac 에이전트로, 셸 명령 되돌리기와 실행한 내용의 일반 텍스트 로그를 제공합니다.** **따져 볼 점: 공식 사이트에 따르면 채팅은 완전히 로컬일 수 있지만, Focus log는 켜져 있는 동안 화면 프레임을 Claude로 보내며 여러 기능은 외부 계정이나 키가 필요합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Grux AI는 전부 내 Mac에서 실행되나요?',
        answer: '모델 단계는 그럴 수 있습니다. 개발자에 따르면 Grux를 Ollama(자체 Grux Local 모델 또는 다른 모델)로 지정하면 키 없이 채팅이 Mac 안에 머뭅니다. 일부 기능은 여전히 외부 서비스를 씁니다. Focus log는 켜져 있는 동안 화면 프레임을 Claude로 보내고, Research는 Brave Search 키, Mailbox는 IMAP 정보가 필요합니다.',
        bullets: [
          'MIT 라이선스에 무료입니다. 호스팅 모델을 쓰면 제공업체에 직접 지불합니다.',
          'macOS 14 이상의 Apple 실리콘 전용이며 Intel용 빌드는 없습니다.',
          '개발자에 따르면 Developer ID로 서명되고 Apple 공증을 받았습니다.',
          '최신 버전은 2026년 12월 16일의 3.4.0입니다.',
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
        label: 'Grux AI 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Grux AI란?',
        anchor: 'what-is-grux-ai',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '필요한 환경',
        anchor: 'requirements',
      },
      {
        label: '출처로 확인된 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '누구에게 적합한가',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 사항',
        anchor: 'who-should-not-use',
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
        label: '결론',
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
            text: 'Grux AI는 Ollama로 로컬 모델을 쓸 수 있고 실행한 모든 명령을 기록하는, MIT 라이선스의 무료 Mac용 AI 에이전트입니다.',
          },
          {
            type: 'plain-terms',
            text: '디스크 이미지로 설치하고 모델(Mac의 Ollama, Anthropic 키, OpenAI 호환 엔드포인트)을 고르면, 메일, 캘린더, 파일, 선택한 폴더 안의 셸을 다룹니다.',
          },
        ],
        items: [
          '가격: MIT 라이선스로 무료이며, 호스팅 모델 제공업체는 직접 청구합니다.',
          '플랫폼: macOS 14 이상의 Apple 실리콘이며 Intel Mac에서는 실행할 수 없습니다.',
          '로컬 또는 클라우드: 개발자에 따르면 채팅은 키 없이 Ollama로 실행할 수 있고, Focus log, Research, Mailbox, Compare는 외부 서비스를 씁니다.',
          '안전 설계: 사이트에 따르면 셸은 파괴적으로 보이는 명령 전에 프로젝트 스냅샷을 만들고, 모든 명령을 일반 텍스트 로그에 남깁니다.',
          '유지보수: 3.4.0 버전은 2026년 12월 16일자이므로 방치 프로젝트 경고는 적용되지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 확인한 공개 자료에 근거합니다. PromptQuorum은 Grux AI를 실행하지 않았으므로 성능은 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Grux AI 설치 전에',
        content: '**Grux AI를 설치하기 전에 네 가지를 확인하십시오. 어떤 기능이 외부 서비스를 쓰는지, 셸 명령을 실행한다는 점, Apple 실리콘이 필요하다는 점, 첫 실행이 요구하는 것입니다.**',
        items: [
          '먼저 알아 둘 점: Ollama를 쓰면 모델 단계는 로컬이지만, [개발자의 로컬 어시스턴트 페이지](https://gruxai.com/answers/local-ai-assistant-for-mac/)에 따르면 Focus log는 켜져 있는 동안 화면 프레임을 Claude로 보냅니다.',
          '알려진 제한: 로컬 Grux Local 모델에서는 작은 로컬 모델이 아직 그 도구를 안정적으로 쓰지 못하므로, 되돌리기와 로그 제안이 설정 안내로 대체된다고 홈페이지에 적혀 있습니다. 개발자에 따르면 Research는 Brave Search 키, Mailbox는 IMAP 정보가 필요합니다.',
          '주의: Grux는 셸 명령을 실행할 수 있습니다. 사이트에 따르면 선택한 폴더 안에서 실행되며, 보호 모드에서는 push, 배포, 게시, sudo가 승인을 기다립니다. [약관](https://gruxai.com/terms)은 소프트웨어를 "있는 그대로" 보증 없이 제공한다고 설명합니다.',
          '요구 사항: macOS 14 이상의 Apple 실리콘입니다. [다운로드 페이지](https://gruxai.com/download/)에 따르면 Grux는 Ollama를 설치하지 않으므로 직접 설치해야 합니다. 홈페이지에 따르면 앱은 하루 한 번 GitHub에서 새 버전을 확인하며, 설정에서 끌 수 있습니다.',
          '대안: [Zeno](/ko/power-local-llm/zeno-review)는 자체 모델이 있는 무료 Mac 워크스페이스, [Enconvo](/ko/power-local-llm/enconvo-review)는 비공개 소스 데스크톱 어시스턴트, [Kerlig](/ko/power-local-llm/kerlig-review)는 글쓰기와 채팅용 Mac 앱입니다. 어느 것도 여기서 테스트하지 않았습니다.',
          '이 페이지가 더하는 것: Grux의 어느 부분이 Mac에 머물고 어느 부분이 외부 서비스를 호출하는지, 에이전트에게 명령을 맡기기 전에 무엇을 확인할지를 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 25일에 확인했으며, 개발자의 주장이지 테스트 결과가 아닙니다.',
      },
      overview: {
        id: 'what-is-grux-ai',
        title: 'Grux AI란?',
        content: [
          '**Grux AI는 AI 에이전트로 동작하는 네이티브 Mac 앱입니다. 지금 보고 있는 창을 읽고, 선택한 폴더에서 명령을 실행하며, 메일, 캘린더, 파일에 연결합니다.** 공식 사이트에 따르면 Grux 계정도 Grux 서버도 없으며, 채팅은 Mac에서 선택한 모델로 직접 전달됩니다.',
          '프로젝트는 DotcomJack이 MIT 라이선스로 GitHub에 공개했으며 사이트는 [gruxai.com](https://gruxai.com/)입니다. [개인정보 페이지](https://gruxai.com/privacy)에 따르면 미국 미시간주 디트로이트의 DotcomJack이 개발하고 유지합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        itemHeadings: true,
        content: [
          '**Grux AI는 디스크 이미지나 Homebrew로 설치합니다. 디스크 이미지는 터미널이 필요 없습니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': '디스크 이미지',
            '받는 방법': '[다운로드 페이지](https://gruxai.com/download/) 또는 [릴리스 페이지](https://github.com/dotcomjack/grux/releases/latest)의 Grux.dmg, 사이트에 따르면 약 26.8 MB',
          },
          {
            '항목': 'Homebrew',
            '받는 방법': 'brew install --cask dotcomjack/tap/grux (사이트와 저장소에 따름)',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[gruxai.com](https://gruxai.com/)',
          },
          {
            '항목': '문서',
            '받는 방법': '[gruxai.com/docs](https://gruxai.com/docs/)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/dotcomjack/grux](https://github.com/dotcomjack/grux)',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 방법': '[gruxai.com/privacy](https://gruxai.com/privacy)',
          },
        ],
        note: '확인한 버전: 3.4.0, GitHub에 따르면 2026년 12월 16일 공개되었으며 확인 시점의 최신입니다. 사이트에 따르면 앱과 디스크 이미지는 Developer ID로 서명되고 Apple 공증을 받았지만, PromptQuorum은 서명을 검증하지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 환경',
        itemHeadings: true,
        content: [
          '**Apple 실리콘에 macOS 14 이상인 Mac과 채팅용 모델이 필요합니다.**',
        ],
        columns: [
          '항목',
          '출처 내용',
        ],
        rows: [
          {
            '항목': 'Mac',
            '출처 내용': 'Apple 실리콘과 macOS 14 이상. 릴리스에는 arm64 빌드 하나뿐이어서 Intel Mac에서는 실행할 수 없습니다',
          },
          {
            '항목': '채팅용 모델',
            '출처 내용': '이 Mac의 Ollama(키 불필요), Anthropic API 키, 또는 추가하는 OpenAI 호환 엔드포인트',
          },
          {
            '항목': 'Grux Local 크기',
            '출처 내용': '개발자에 따르면 8 GB Mac에는 2B(텍스트 전용), 16 GB에는 4B, 24 GB 이상에는 9B이며 Ollama로 내려받습니다',
          },
          {
            '항목': 'Ollama',
            '출처 내용': 'Grux가 설치하지 않으며, ollama.com이나 Homebrew로 직접 설치합니다',
          },
          {
            '항목': '선택 기능',
            '출처 내용': 'Research는 Brave Search 키, Mailbox는 IMAP 정보, Compare는 호스팅 모델과 로컬 모델이 모두 필요합니다',
          },
          {
            '항목': '가격',
            '출처 내용': '무료이며, 호스팅 모델 제공업체는 직접 청구합니다',
          },
        ],
        note: '개발자가 공개한 Grux Local의 모델 크기와 작업 점수(예: 4B는 보류한 464개 작업 중 454개)는 개발자가 자체 작업으로 측정한 값이며, PromptQuorum은 재현하지 않았습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**각 항목은 공식 사이트, 답변 페이지 또는 README에 근거하며 아무것도 테스트하지 않았습니다.**',
        ],
        items: [
          '**되돌리기가 있는 셸.** 사이트에 따르면 파괴적으로 보이는 명령 전에 프로젝트를 별도의 섀도 저장소에 스냅샷으로 남기고, 되돌리기로 파일을 복원합니다.',
          '**일반 텍스트 로그.** 셸이 실행한 모든 명령과 파일 도구가 읽은 모든 파일(거부 포함)이 Mac의 로그에 남습니다.',
          '**승인.** 채팅에서는 각 셸 명령이 승인을 기다리고, 보호 모드에서는 push, 배포, 게시, sudo가 승인할 때까지 실행되지 않습니다.',
          '**Grux Local.** 개발자가 Qwen 3.5를 바탕으로 조정한 모델로, 2B, 4B, 9B 크기가 있으며 Ollama로 실행합니다.',
          '**메일, 캘린더, 파일.** 사이트에 따르면 Mac에 이미 있는 계정에서 읽고, 많은 도구가 있는 Command Panel을 제공합니다.',
          '**회의.** 개발자에 따르면 회의 오디오는 WhisperKit으로 기기에서 전사됩니다.',
          '**도구 서버.** 3.4.0 버전은 웹 주소로 MCP 도구 서버를 추가하며, 브라우저 로그인이나 붙여넣은 토큰을 씁니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**개발자에 따르면 Grux 계정도 Grux 서버도 없으며, 채팅은 Mac에서 선택한 모델로 직접 전달됩니다.** [로컬 어시스턴트 페이지](https://gruxai.com/answers/local-ai-assistant-for-mac/)는 Ollama를 쓰면 모델 단계에서 토큰이 기기를 떠나지 않고, 호스팅 모델이면 그 제공업체가 보낸 내용을 본다고 설명합니다. README에 따르면 코드에는 분석 SDK, 충돌 보고기, 사용 신호가 없습니다.',
          '**그래도 나가는 것이 있습니다.** 같은 페이지에 따르면 Focus log는 켜져 있는 동안 Ollama를 써도 화면 프레임을 Claude로 보냅니다. 앱은 하루 한 번 GitHub의 공개 릴리스 페이지를 조회하며, 이때 Grux와 macOS 버전이 전달되고 홈페이지에 따르면 설정에서 끌 수 있습니다. README에 따르면 날씨를 물으면 위치가 Open-Meteo로 전송됩니다. 기본값이 꺼진 스위치를 켜면 일부 백그라운드 작업이 직접 운영하는 프록시로 전송될 수 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발자의 주장이며 감사 결과가 아닙니다. PromptQuorum은 Grux의 네트워크 트래픽을 검사하지 않았습니다. 셸 명령을 실행하고 메일과 파일을 읽는 에이전트는 그런 권한을 가진 어떤 도구와도 같은 주의가 필요하며, 약관에 따르면 소프트웨어는 보증 없이 제공됩니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 적합한가',
        items: [
          '**로컬 모델로 동작하는 에이전트를 원하고** Ollama를 직접 설치할 Mac 사용자.',
          '**실행한 모든 명령의 기록과 위험한 셸 명령의 되돌리기**를 개발자의 설명대로 원하는 사람.',
          '**메모리 16 GB 이상**으로 개발자가 권하는 Grux Local 4B 또는 9B를 쓸 수 있는 사용자.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**에이전트 품질.** PromptQuorum은 작업을 실행하지 않았으므로 Grux와 Grux Local이 실제 업무를 얼마나 잘 하는지 평가하지 않았으며, 개발자의 점수는 자체 테스트에서 나온 것입니다.',
          '**셸과 되돌리기의 안전성.** 스냅샷과 승인 설계는 개발자의 설명이며 PromptQuorum은 테스트하지 않았습니다. 약관의 조언대로 먼저 자신의 사례로 시험하십시오.',
          '**속도와 적합성.** 개발자의 속도와 메모리 수치는 자체 Mac에서 나온 것이며, 여기서는 아무것도 측정하지 않았습니다.',
          '**열린 이슈.** 사용자 보고인 [Issue 29](https://github.com/dotcomjack/grux/issues/29)에 따르면 감시 폴더 설정이 없는 설정 항목을 가리킵니다. 2026년 11월에 등록되었습니다.',
          '**플랫폼.** Intel, Windows, Linux용 빌드는 없습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '경쟁 도구와 대안',
        itemHeadings: true,
        columns: [
          '도구',
          '라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '도구': '[Zeno](/ko/power-local-llm/zeno-review)',
            '라이선스': '비공개 소스',
            '주요 차이': '개발자에 따르면 오프라인으로 파일을 다루는, 자체 모델이 있는 무료 Mac 워크스페이스',
          },
          {
            '도구': '[Enconvo](/ko/power-local-llm/enconvo-review)',
            '라이선스': '독점(비공개 소스)',
            '주요 차이': '개발자에 따르면 Mac, Windows, Linux에서 로컬과 클라우드 모델을 쓰는 데스크톱 어시스턴트',
          },
          {
            '도구': '[Kerlig](/ko/power-local-llm/kerlig-review)',
            '라이선스': '독점(비공개 소스)',
            '주요 차이': '개발자에 따르면 자신의 API 키나 로컬 모델로 글쓰기와 채팅을 하는 Mac 앱',
          },
        ],
        note: '라이선스와 설명은 디렉터리 항목에 따르며, Grux AI와 비교 테스트하지 않았습니다. Grux AI는 MIT 라이선스입니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Grux AI는 무료인가요?',
            a: '코드는 MIT 라이선스이며 사이트에 따르면 계정이나 구독이 없습니다. 연결하는 호스팅 모델 제공업체는 직접 청구하며, 개발자에 따르면 Ollama의 로컬 모델에는 실행 비용이 없습니다.',
          },
          {
            q: 'Grux AI는 오프라인으로 쓸 수 있나요?',
            a: '개발자에 따르면 모델 단계는 Ollama로 오프라인 실행이 가능합니다. Research와 Mailbox처럼 네트워크가 필요한 기능은 여전히 네트워크가 필요하고, Focus log는 켜져 있는 동안 화면 프레임을 Claude로 보냅니다.',
          },
          {
            q: 'Grux AI가 로컬 모델을 쓰려면 무엇이 필요한가요?',
            a: '직접 설치하는 Ollama와 모델입니다. 개발자 페이지에 따르면 Grux Local은 8 GB, 16 GB, 24 GB 이상 메모리용으로 2B, 4B, 9B 크기가 있습니다.',
          },
          {
            q: 'Grux AI는 Intel Mac이나 Windows에서 실행되나요?',
            a: '아니요. 다운로드 페이지에 따르면 macOS 14 이상 Apple 실리콘용 빌드만 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Grux AI는 로컬 모델을 쓸 수 있는 오픈소스 에이전트를 원하고, 읽기 쉬운 로그와 셸 명령 되돌리기를 바라며, Ollama 설치와 권한 설정을 직접 할 Mac 사용자에게 맞습니다. "로컬"은 모델 단계에만 해당한다고 이해하십시오. 화면 프레임이 Claude로 가면 안 된다면 Focus log를 꺼 두고, 어떤 기능이 키를 요구하는지 확인하며, 셸을 에이전트에게 맡기기 전에 승인과 되돌리기를 자신의 사례로 시험하십시오. Intel Mac, Windows, Linux 사용자는 다른 곳을 찾아보는 것이 좋습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Grux AI 웹사이트](https://gruxai.com/) — 공식 사이트, 기능, 답변.',
          '[다운로드 페이지](https://gruxai.com/download/) — 요구 사항, 첫 실행, Homebrew.',
          '[Mac용 로컬 AI 어시스턴트](https://gruxai.com/answers/local-ai-assistant-for-mac/) — 로컬에서 실행되는 부분과 아닌 부분.',
          '[Grux Local](https://gruxai.com/answers/grux-local-model/) — 개발자의 로컬 모델과 점수.',
          '[개인정보 페이지](https://gruxai.com/privacy) — 사이트 개인정보와 운영자 주소.',
          '[약관](https://gruxai.com/terms) — 라이선스와 보증 면책.',
          '[저장소와 README](https://github.com/dotcomjack/grux#readme) — 기능, 개인정보 입장, MIT 라이선스.',
          '[릴리스 v3.4.0](https://github.com/dotcomjack/grux/releases/tag/v3.4.0) — 2026년 12월 16일자 릴리스 노트.',
          '[Issue 29](https://github.com/dotcomjack/grux/issues/29) — 감시 폴더 설정에 관한 사용자 보고.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Zeno](/ko/power-local-llm/zeno-review) — 모델이 내장된 무료 Mac 워크스페이스',
          '[Enconvo](/ko/power-local-llm/enconvo-review) — 로컬과 클라우드 모델을 쓰는 데스크톱 어시스턴트',
          '[Kerlig](/ko/power-local-llm/kerlig-review) — 글쓰기와 채팅용 Mac 앱',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
