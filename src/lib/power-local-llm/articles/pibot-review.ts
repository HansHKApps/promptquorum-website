// PiBot Review: open-source desktop app where several named AI Bots work on your computer and a paired phone approves risky steps (pibotspace/PiBot)
// Slug: pibot-review
// Companion to: openclaw-review, goose-review, mindroom-review
// Sources (all read 2026-12-25, no hands-on testing): pibot.space (home, download, releases, about, privacy policy updated 2026-11-19, terms),
// github.com/pibotspace/PiBot (README raw, Apache-2.0, Releases v0.3.0 published 2026-12-18). See docs/name-search-facts/pibot.md.
// No prices stated anywhere (open source), so no currency localisation. No founder badge. HQ: not stated (maker unnamed, no imprint, policy and terms name no country) so no flag.
// Open item: release notes list a "Continue with ChatGPT" sign-in that runs OpenAI models on a ChatGPT plan; not mentioned as a feature in the review, listed in not-verified.

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    originalSource: 'https://pibot.space/en/privacy/',
    nugget: {
      angle: 'site pages disagree on Windows command isolation',
      fact: 'The home page says commands on Windows are not isolated, so each one is confirmed, while the 0.3.0 release notes say Bot commands on Windows run in WSL2 or a Windows sandbox; the README also says no telemetry, while the privacy policy says update checks and the relay keep aggregate counts.',
      sourceUrl: 'https://pibot.space/en/privacy/',
      readDate: '2026-12-25',
    },
    title: 'PiBot: Open-Source AI Bot Team, Windows Sandbox Unclear',
    seoTitle: 'PiBot: Open-Source AI Bot Team, Windows Sandbox Unclear',
    intro: 'PiBot (Pi Bot) is a free, open-source desktop app in which several named AI Bots work on your computer, hand tasks to each other in group chats and ask your approval on a paired phone. It is described on its [official site](https://pibot.space/en/), which names no company or maker. Per the site, commands run in a sandbox on macOS and Linux, but its pages disagree on Windows: the home page says commands there are not isolated, the release notes describe isolation through WSL2 or a Windows sandbox. This review is based on the site and the repository, read on 25 December 2026; PromptQuorum has not installed or tested PiBot.',
    metaDescription: 'PiBot is a free open-source app where several AI Bots work on your computer, with Ollama and phone approvals. Its pages disagree on Windows isolation.',
    twitterDescription: 'PiBot is a free open-source Bot team for your computer, with Ollama and phone approvals. Its pages disagree on Windows command isolation.',
    audience: 'People who want several AI Bots working on their own computer and need to know the requirements, the Windows sandbox question and what data leaves the machine.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PiBot review',
    targetKeywords: [
      'pibot',
      'pi bot',
      'pibot review',
      'multi-bot ai assistant',
      'local ai agent team',
      'pibot ollama',
      'ai agent phone approvals',
    ],
    current_models_mentioned: [
      'Ollama',
      'Claude Code',
      'Codex',
    ],
    current_hardware_mentioned: [
      'Ollama',
    ],
    leadAnswerBlock: '**PiBot is a free, open-source desktop app for macOS, Windows and Linux in which several named AI Bots work on your computer, can include Claude Code or Codex, and ask approval on a paired phone; it works with local Ollama models or your own provider keys.** **Its pages disagree on Windows: the home page says commands there are not isolated and each is confirmed, while the release notes describe a WSL2 or Windows sandbox.**',
    quickAnswerTop: {
      en: {
        question: 'Does PiBot run locally and does it collect data?',
        answer: 'Per the maker, the brain runs on your computer and chats, memory and settings are stored on your devices. Requests go to the model provider you choose unless you use Ollama; the policy says update checks and the official relay keep aggregate counts.',
        bullets: [
          'Desktop apps for macOS, Windows and Linux; Android app, runner, and an iPhone beta on TestFlight.',
          'The app is free under Apache-2.0; you pay your own model provider, if you use one.',
          'The home page says the current release is still being developed and tested.',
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
        label: 'Before You Install PiBot',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is PiBot?',
        anchor: 'what-is-pibot',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Requirements',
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
            text: 'PiBot is a free, open-source desktop app where named AI Bots work on your files and commands, hand work to each other and wait for your approval on risky steps.',
          },
          {
            type: 'plain-terms',
            text: 'You set up a model, create Bots, give them tasks in chats or group plans, and approve or deny sensitive actions on the desktop or on a paired phone.',
          },
        ],
        items: [
          'Maintenance: version 0.3.0 was [released](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0) on 18 December 2026 and the repository had commits on 22 December 2026, so no stale-project warning applies.',
          'Agents: Claude Code, Codex, Cursor and OpenCode can join as Bots, per the release notes; models can be local Ollama or your own keys.',
          'Licence: Apache-2.0.',
          'Maker: no company or person is named on the site, and no country is stated.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Everything here comes from the PiBot site and its repository. PromptQuorum has not run PiBot, so Bot quality, speed and ease of use are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install PiBot',
        content: [
          '**Check how commands are isolated on your system and note the beta status before you give Bots access to real files.**',
        ],
        items: [
          'What the home page leads with less: the home page says that on macOS and Linux commands run in a sandbox, while on Windows they are not isolated and every command is confirmed, yet the [release notes](https://pibot.space/en/releases/) for 0.3.0 say Windows commands run in WSL2 or a Windows sandbox; the [terms](https://pibot.space/en/terms/) add that the current release is still being developed and tested.',
          'Limit: the iPhone app is a public beta on TestFlight, and the [download page](https://pibot.space/en/download/) says the desktop installers are notarized by Apple.',
          'Be careful: Bots read files in the folders you allow and send the context they need to the model provider you chose; use Ollama if prompts must stay on the machine.',
          'Alternatives: [OpenClaw](/power-local-llm/openclaw-review), [Goose](/power-local-llm/goose-review) or [MindRoom](/power-local-llm/mindroom-review), compared below.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested PiBot.',
      },
      overview: {
        id: 'what-is-pibot',
        title: 'What Is PiBot?',
        content: [
          '**PiBot is a local-first multi-agent app: you create named Bots, give them work in private chats or group plans, and review their progress, deliverables, file changes and activity logs.** Per the [about page](https://pibot.space/en/about/), installed coding agents such as Claude Code and Codex can join as Bots, and tools follow permission rules with approval cards that also appear on a paired phone.',
          'The site describes four parts: the desktop app, which works on its own once a model is set up; an Android phone or iPhone for starting tasks and handling approvals; a Runner that runs commands on another machine; and an always-on host for a Linux server, Raspberry Pi or NAS. A browser extension lets Bots work in your own browser. The site does not name who makes PiBot.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**PiBot is a free download for desktop and Android from its site and GitHub; the iPhone app is a TestFlight beta.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'macOS',
            'How to get it': '[Download PiBot](https://pibot.space/en/download/), DMG for Apple silicon or Intel, notarized by Apple per the site',
          },
          {
            Option: 'Windows',
            'How to get it': '[Download PiBot](https://pibot.space/en/download/), EXE installer',
          },
          {
            Option: 'Linux',
            'How to get it': '[Download PiBot](https://pibot.space/en/download/), AppImage (x64) or .deb (amd64)',
          },
          {
            Option: 'Android',
            'How to get it': '[Download PiBot](https://pibot.space/en/download/), APK installer',
          },
          {
            Option: 'iPhone',
            'How to get it': '[Download PiBot](https://pibot.space/en/download/), public beta via TestFlight',
          },
          {
            Option: 'Source code',
            'How to get it': '[pibotspace/PiBot](https://github.com/pibotspace/PiBot), Apache-2.0',
          },
          {
            Option: 'Runner and host',
            'How to get it': '[Download PiBot](https://pibot.space/en/download/), runner installers and Linux resident host archives',
          },
        ],
        note: 'The latest release is [0.3.0](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0), published on 18 December 2026. The [privacy policy](https://pibot.space/en/privacy/) was last updated on 19 November 2026.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**PiBot needs a supported desktop system and a model to connect; the sources state no minimum hardware.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Desktop',
            'What the sources say': 'macOS (Apple silicon or Intel), Windows or Linux (x64 AppImage or amd64 .deb)',
          },
          {
            Item: 'Models',
            'What the sources say': 'Local Ollama, OpenRouter or your own API keys',
          },
          {
            Item: 'Phone',
            'What the sources say': 'Android APK or iPhone TestFlight beta, paired with the desktop app',
          },
          {
            Item: 'Windows commands',
            'What the sources say': 'Home page: not isolated, each confirmed; release notes: WSL2 or a Windows sandbox',
          },
          {
            Item: 'Always-on host',
            'What the sources say': '64-bit Linux device, x64 or ARM64, such as a NAS or Raspberry Pi',
          },
          {
            Item: 'Internet',
            'What the sources say': 'For cloud models, plugins, updates and the relay; not needed with Ollama alone',
          },
        ],
        note: 'Hardware needs depend on the local model you choose; the sources state no minimum for PiBot itself.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the site or the README; none has been tested here.**',
        ],
        items: [
          '**Bot teams.** Named Bots work in private chats or group plans and hand tasks to each other; you review progress, deliverables, file changes and activity logs.',
          '**Coding agents as Bots.** Claude Code, Codex, Cursor and OpenCode can join and run in PiBot\'s sandbox under the same approval cards, per the release notes.',
          '**Phone and runner.** Pair an Android phone or iPhone to start tasks and approve actions; a Runner runs commands on another machine and returns output, not the folder.',
          '**Approvals and audit.** Every tool call goes through one policy engine; approvals, commands and anything sent outward are written to an audit log, and sending, spending and permanent deletion always ask.',
          '**Models.** Local models through Ollama, OpenRouter or your own keys, with an online provider receiving the context a request needs.',
          '**Browser extension.** Chrome, Edge, Brave and Firefox extensions let Bots work in a dedicated tab group and ask before submitting a form.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the [privacy policy](https://pibot.space/en/privacy/), the PiBot brain runs on your computer and conversations, settings, memories and activity records are stored on your devices by default.** Phones and runners use end-to-end encrypted connections, and the official relay only forwards encrypted data. With a local model, requests can stay on your computer; a cloud model or a connected service receives the content it needs.',
          'The same policy says website download clicks, app update checks and the relay keep aggregate counts by date, version, platform or device type, with no IP addresses or cross-click identifiers in the download statistics. The README calls PiBot telemetry-free. The Gmail plugin uses an authorization service that temporarily handles Google\'s authorization code and does not keep tokens.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker\'s statements, not audit results. PromptQuorum has not inspected the app\'s network traffic. The policy and terms name no company, address or country.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**People who want several AI Bots on their own computer** with approvals they can handle from a phone.',
          '**Developers who use Claude Code or Codex** and want them in one group with other Bots.',
          '**Ollama users** who want a Bot team that can keep model requests on the machine.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Bot quality and speed.** The videos on the site are the maker\'s recordings; PromptQuorum ran no Bots.',
          '**Sandbox and approvals.** The sandbox on macOS and Linux and the Windows behaviour are the maker\'s description, and the home page and release notes differ on Windows; none of it was checked in the app.',
          '**Telemetry.** The README\'s no-telemetry statement and the policy\'s aggregate counts were not checked by inspecting traffic.',
          '**Provider terms.** The release notes list a sign-in with a ChatGPT plan and agents such as Claude Code and Codex; whether such use fits each provider\'s terms was not checked.',
          '**Maker and location.** No maker or country is named, so no country is assigned.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'Tool',
          'What it is',
          'Choose it when',
        ],
        rows: [
          {
            Tool: '[OpenClaw](/power-local-llm/openclaw-review)',
            'What it is': 'Open-source personal agent that works through chat apps',
            'Choose it when': 'you want an assistant reachable from messaging apps',
          },
          {
            Tool: '[Goose](/power-local-llm/goose-review)',
            'What it is': 'Open-source agent that works on your computer with extensions',
            'Choose it when': 'you want one agent with extension support',
          },
          {
            Tool: '[MindRoom](/power-local-llm/mindroom-review)',
            'What it is': 'Open-source agents that live in chat rooms with shared memory',
            'Choose it when': 'you want agents inside a chat system',
          },
        ],
        note: 'Check current price, licence and platforms on each project\'s own page; none of these was tested against PiBot.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is PiBot free?',
            a: 'The app is open source under Apache-2.0 and the sources state no price or paid tier. You pay your own model provider if you use a cloud model, or use local Ollama models.',
          },
          {
            q: 'Can it run offline?',
            a: 'Per the about page, you can use a local model through Ollama on the desktop, so model requests can stay on your computer. Cloud models, plugins and the relay need internet.',
          },
          {
            q: 'Are commands sandboxed?',
            a: 'On macOS and Linux, yes, per the site. On Windows the home page says commands are not isolated and each is confirmed, while the 0.3.0 release notes say they run in WSL2 or a Windows sandbox; check the current pages before relying on either.',
          },
          {
            q: 'Who makes PiBot?',
            a: 'The site and the repository do not name a company or person; the privacy policy points to the website issue tracker for contact. PromptQuorum could not establish the maker\'s country.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'PiBot is a recent, actively updated, open-source Bot team for your own computer, with Ollama support, phone approvals, notarized Mac installers and an audit log. Against that, the maker is unnamed, the site\'s pages disagree on Windows command isolation, the iPhone app is a beta, the terms call the release still under development, and PromptQuorum tested none of it. It suits technical users who will approve each risky step; anyone needing documented accountability should wait for independent testing.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[PiBot site](https://pibot.space/en/), home page, about page and download page, read 25 December 2026.',
          '[PiBot privacy policy](https://pibot.space/en/privacy/), last updated 19 November 2026, and [terms](https://pibot.space/en/terms/).',
          '[PiBot releases page](https://pibot.space/en/releases/), release notes up to version 0.3.0.',
          '[PiBot repository](https://github.com/pibotspace/PiBot), README and Releases.',
          '[Release 0.3.0](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0), 18 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[OpenClaw Review](/power-local-llm/openclaw-review), a personal agent for chat apps.',
          '[Goose Review](/power-local-llm/goose-review), an open-source agent with extensions.',
          '[MindRoom Review](/power-local-llm/mindroom-review), agents in chat rooms.',
          '[Local AI Software Directory](/directory), more local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'PiBot: Open-Source AI Bot Team, Windows Sandbox Unclear',
      description: 'PiBot is a free open-source app where several AI Bots work on your computer, with Ollama and phone approvals. Its pages disagree on Windows isolation.',
      url: 'https://www.promptquorum.com/power-local-llm/pibot-review',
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
        audienceType: 'People who want a team of AI Bots on their own computer with phone approvals',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'PiBot',
        },
        {
          '@type': 'Thing',
          name: 'Multi-agent assistant',
        },
        {
          '@type': 'Thing',
          name: 'Local AI agents',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/pibot-review',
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
          name: 'PiBot Review',
          item: 'https://www.promptquorum.com/power-local-llm/pibot-review',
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
    title: 'PiBot: quelloffenes KI-Bot-Team, Windows-Sandbox unklar',
    seoTitle: 'PiBot: quelloffenes KI-Bot-Team, Windows-Sandbox unklar',
    intro: 'PiBot (Pi Bot) ist eine kostenlose, quelloffene Desktop-App, in der mehrere benannte KI-Bots auf Ihrem Rechner arbeiten, in Gruppenchats Aufgaben weitergeben und auf einem gekoppelten Handy um Freigabe bitten. Sie wird auf der [offiziellen Website](https://pibot.space/en/) beschrieben, die weder Firma noch Hersteller nennt. Laut Website laufen Befehle unter macOS und Linux in einer Sandbox, doch die Seiten widersprechen sich bei Windows: Die Startseite nennt Befehle dort nicht isoliert, die Versionshinweise beschreiben Isolation über WSL2 oder eine Windows-Sandbox. Diese Rezension stützt sich auf die Website und das Repository, gelesen am 25. Dezember 2026; PromptQuorum hat PiBot weder installiert noch getestet.',
    metaDescription: 'PiBot: kostenlose Open-Source-App, in der mehrere KI-Bots auf Ihrem Rechner arbeiten, mit Ollama und Handy-Freigabe. Seiten widersprechen sich bei Windows.',
    twitterDescription: 'PiBot ist ein kostenloses, quelloffenes Bot-Team für Ihren Rechner, mit Ollama und Handy-Freigaben. Die Seiten widersprechen sich bei der Windows-Isolation.',
    audience: 'Menschen, die mehrere KI-Bots auf dem eigenen Rechner arbeiten lassen wollen und Voraussetzungen, die Windows-Sandbox-Frage und den Datenfluss kennen müssen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PiBot Rezension',
    targetKeywords: [
      'pibot',
      'pi bot',
      'pibot rezension',
      'multi-bot ki-assistent',
      'lokales ki-agententeam',
      'pibot ollama',
      'ki-agent handy freigabe',
    ],
    current_models_mentioned: [
      'Ollama',
      'Claude Code',
      'Codex',
    ],
    current_hardware_mentioned: [
      'Ollama',
    ],
    leadAnswerBlock: '**PiBot ist eine kostenlose, quelloffene Desktop-App für macOS, Windows und Linux, in der mehrere benannte KI-Bots auf Ihrem Rechner arbeiten, auch Claude Code oder Codex einbinden und auf einem gekoppelten Handy um Freigabe bitten; sie arbeitet mit lokalen Ollama-Modellen oder Ihren eigenen Anbieter-Schlüsseln.** **Die Seiten widersprechen sich bei Windows: Die Startseite nennt Befehle dort nicht isoliert und einzeln zu bestätigen, die Versionshinweise beschreiben eine WSL2- oder Windows-Sandbox.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft PiBot lokal und sammelt es Daten?',
        answer: 'Laut Hersteller läuft das Gehirn auf Ihrem Rechner, und Chats, Gedächtnis und Einstellungen liegen auf Ihren Geräten. Anfragen gehen an den gewählten Modellanbieter, außer Sie nutzen Ollama; laut Richtlinie führen Update-Prüfungen und das offizielle Relay Zählungen in Summe.',
        bullets: [
          'Desktop-Apps für macOS, Windows und Linux; Android-App, Runner und eine iPhone-Beta über TestFlight.',
          'Die App ist kostenlos unter Apache-2.0; Sie zahlen Ihren eigenen Modellanbieter, falls Sie einen nutzen.',
          'Die Startseite sagt, die aktuelle Version werde noch entwickelt und getestet.',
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
        label: 'Bevor Sie PiBot installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist PiBot?',
        anchor: 'what-is-pibot',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Anforderungen',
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
        label: 'Für wen geeignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Wettbewerber und Alternativen',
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
            text: 'PiBot ist eine kostenlose, quelloffene Desktop-App, in der benannte KI-Bots mit Ihren Dateien und Befehlen arbeiten, Aufgaben untereinander weitergeben und bei riskanten Schritten auf Ihre Freigabe warten.',
          },
          {
            type: 'plain-terms',
            text: 'Sie richten ein Modell ein, legen Bots an, geben ihnen Aufgaben in Chats oder Gruppenplänen und genehmigen oder verweigern sensible Aktionen am Desktop oder auf einem gekoppelten Handy.',
          },
        ],
        items: [
          'Pflege: Version 0.3.0 wurde am 18. Dezember 2026 [veröffentlicht](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0), und das Repository hatte Commits am 22. Dezember 2026; eine Warnung vor einem veralteten Projekt entfällt.',
          'Agenten: Claude Code, Codex, Cursor und OpenCode können laut Versionshinweisen als Bots mitmachen; Modelle sind lokales Ollama oder Ihre eigenen Schlüssel.',
          'Lizenz: Apache-2.0.',
          'Hersteller: Die Website nennt weder Firma noch Person und kein Land.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Alles hier stammt von der PiBot-Website und dem Repository. PromptQuorum hat PiBot nicht ausgeführt, daher werden Qualität der Bots, Tempo und Bedienbarkeit nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie PiBot installieren',
        content: [
          '**Prüfen Sie, wie Befehle auf Ihrem System isoliert werden, und beachten Sie den Beta-Status, bevor Bots Zugriff auf echte Dateien bekommen.**',
        ],
        items: [
          'Was die Startseite weniger betont: Sie sagt, unter macOS und Linux liefen Befehle in einer Sandbox, unter Windows seien sie nicht isoliert und jeder werde bestätigt; die [Versionshinweise](https://pibot.space/en/releases/) zu 0.3.0 sagen dagegen, Befehle unter Windows liefen in WSL2 oder einer Windows-Sandbox; die [Nutzungsbedingungen](https://pibot.space/en/terms/) ergänzen, die aktuelle Version werde noch entwickelt und getestet.',
          'Einschränkung: Die iPhone-App ist eine öffentliche Beta über TestFlight, und die [Download-Seite](https://pibot.space/en/download/) sagt, die Desktop-Installer seien von Apple notarisiert.',
          'Vorsicht: Bots lesen Dateien in den freigegebenen Ordnern und senden den nötigen Kontext an den gewählten Modellanbieter; nutzen Sie Ollama, wenn Prompts auf dem Rechner bleiben sollen.',
          'Alternativen: [OpenClaw](/de/power-local-llm/openclaw-review), [Goose](/de/power-local-llm/goose-review) oder [MindRoom](/de/power-local-llm/mindroom-review), unten verglichen.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat PiBot weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-pibot',
        title: 'Was ist PiBot?',
        content: [
          '**PiBot ist eine lokal ausgerichtete Multi-Agenten-App: Sie legen benannte Bots an, geben ihnen Arbeit in privaten Chats oder Gruppenplänen und prüfen Fortschritt, Ergebnisse, Dateiänderungen und Aktivitätsprotokolle.** Laut [Info-Seite](https://pibot.space/en/about/) können installierte Coding-Agenten wie Claude Code und Codex als Bots mitmachen, und Werkzeuge folgen Berechtigungsregeln mit Freigabekarten, die auch auf einem gekoppelten Handy erscheinen.',
          'Die Website nennt vier Teile: die Desktop-App, die nach der Modelleinrichtung allein funktioniert; ein Android-Handy oder iPhone zum Starten von Aufgaben und für Freigaben; einen Runner, der Befehle auf einem anderen Rechner ausführt; und einen Dauerbetrieb-Host für einen Linux-Server, Raspberry Pi oder NAS. Eine Browser-Erweiterung lässt Bots im eigenen Browser arbeiten. Wer PiBot herstellt, nennt die Website nicht.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**PiBot ist ein kostenloser Download für Desktop und Android von der Website und GitHub; die iPhone-App ist eine TestFlight-Beta.**',
        ],
        columns: [
          'Option',
          'So bekommen Sie es',
        ],
        rows: [
          {
            Option: 'macOS',
            'So bekommen Sie es': '[PiBot herunterladen](https://pibot.space/en/download/), DMG für Apple Silicon oder Intel, laut Website von Apple notarisiert',
          },
          {
            Option: 'Windows',
            'So bekommen Sie es': '[PiBot herunterladen](https://pibot.space/en/download/), EXE-Installer',
          },
          {
            Option: 'Linux',
            'So bekommen Sie es': '[PiBot herunterladen](https://pibot.space/en/download/), AppImage (x64) oder .deb (amd64)',
          },
          {
            Option: 'Android',
            'So bekommen Sie es': '[PiBot herunterladen](https://pibot.space/en/download/), APK-Installer',
          },
          {
            Option: 'iPhone',
            'So bekommen Sie es': '[PiBot herunterladen](https://pibot.space/en/download/), öffentliche Beta über TestFlight',
          },
          {
            Option: 'Quellcode',
            'So bekommen Sie es': '[pibotspace/PiBot](https://github.com/pibotspace/PiBot), Apache-2.0',
          },
          {
            Option: 'Runner und Host',
            'So bekommen Sie es': '[PiBot herunterladen](https://pibot.space/en/download/), Runner-Installer und Linux-Host-Archive',
          },
        ],
        note: 'Die neueste Version ist [0.3.0](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0), veröffentlicht am 18. Dezember 2026. Die [Datenschutzerklärung](https://pibot.space/en/privacy/) wurde zuletzt am 19. November 2026 aktualisiert.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**PiBot braucht ein unterstütztes Desktop-System und ein Modell zum Verbinden; die Quellen nennen keine Mindest-Hardware.**',
        ],
        columns: [
          'Punkt',
          'Laut Quellen',
        ],
        rows: [
          {
            Punkt: 'Desktop',
            'Laut Quellen': 'macOS (Apple Silicon oder Intel), Windows oder Linux (x64-AppImage oder amd64-.deb)',
          },
          {
            Punkt: 'Modelle',
            'Laut Quellen': 'Lokales Ollama, OpenRouter oder eigene API-Schlüssel',
          },
          {
            Punkt: 'Handy',
            'Laut Quellen': 'Android-APK oder iPhone-TestFlight-Beta, mit der Desktop-App gekoppelt',
          },
          {
            Punkt: 'Windows-Befehle',
            'Laut Quellen': 'Startseite: nicht isoliert, jeder bestätigt; Versionshinweise: WSL2 oder Windows-Sandbox',
          },
          {
            Punkt: 'Dauerbetrieb-Host',
            'Laut Quellen': '64-Bit-Linux-Gerät, x64 oder ARM64, etwa NAS oder Raspberry Pi',
          },
          {
            Punkt: 'Internet',
            'Laut Quellen': 'Für Cloud-Modelle, Plugins, Updates und das Relay; mit Ollama allein nicht nötig',
          },
        ],
        note: 'Die Hardware-Anforderungen hängen vom gewählten lokalen Modell ab; die Quellen nennen für PiBot selbst keine Mindestwerte.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt stammt von der Website oder der README; keiner wurde hier getestet.**',
        ],
        items: [
          '**Bot-Teams.** Benannte Bots arbeiten in privaten Chats oder Gruppenplänen und geben Aufgaben weiter; Sie prüfen Fortschritt, Ergebnisse, Dateiänderungen und Aktivitätsprotokolle.',
          '**Coding-Agenten als Bots.** Claude Code, Codex, Cursor und OpenCode können laut Versionshinweisen mitmachen und laufen unter denselben Freigabekarten in der Sandbox von PiBot.',
          '**Handy und Runner.** Koppeln Sie ein Android-Handy oder iPhone, um Aufgaben zu starten und Aktionen freizugeben; ein Runner führt Befehle auf einem anderen Rechner aus und liefert Ausgabe, nicht den Ordner.',
          '**Freigaben und Protokoll.** Jeder Werkzeugaufruf läuft über eine Richtlinien-Engine; Freigaben, Befehle und alles Ausgehende werden protokolliert, und Senden, Bezahlen und endgültiges Löschen fragen immer nach.',
          '**Modelle.** Lokale Modelle über Ollama, OpenRouter oder eigene Schlüssel; ein Online-Anbieter erhält den Kontext, den eine Anfrage braucht.',
          '**Browser-Erweiterung.** Erweiterungen für Chrome, Edge, Brave und Firefox lassen Bots in einer eigenen Tab-Gruppe arbeiten und fragen vor dem Absenden eines Formulars.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut [Datenschutzerklärung](https://pibot.space/en/privacy/) läuft das Gehirn von PiBot auf Ihrem Rechner, und Unterhaltungen, Einstellungen, Gedächtnis und Aktivitätsprotokolle liegen standardmäßig auf Ihren Geräten.** Handys und Runner nutzen Ende-zu-Ende-verschlüsselte Verbindungen, und das offizielle Relay leitet nur Verschlüsseltes weiter. Mit einem lokalen Modell können Anfragen auf Ihrem Rechner bleiben; ein Cloud-Modell oder ein verbundener Dienst erhält den nötigen Inhalt.',
          'Dieselbe Erklärung sagt, Download-Klicks der Website, Update-Prüfungen der App und das Relay führten Zählungen in Summe nach Datum, Version, Plattform oder Gerätetyp, ohne IP-Adressen oder klickübergreifende Kennungen in den Download-Statistiken. Die README nennt PiBot telemetriefrei. Das Gmail-Plugin nutzt einen Autorisierungsdienst, der Googles Autorisierungscode kurz verarbeitet und keine Token speichert.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr der App nicht untersucht. Erklärung und Bedingungen nennen weder Firma noch Adresse noch Land.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Menschen, die mehrere KI-Bots auf dem eigenen Rechner wollen**, mit Freigaben, die sich vom Handy erledigen lassen.',
          '**Entwickler, die Claude Code oder Codex nutzen** und sie mit anderen Bots in einer Gruppe haben möchten.',
          '**Ollama-Nutzer**, die ein Bot-Team wollen, das Modellanfragen auf dem Rechner halten kann.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Qualität der Bots und Tempo.** Die Videos der Website sind Aufnahmen des Herstellers; PromptQuorum hat keine Bots laufen lassen.',
          '**Sandbox und Freigaben.** Die Sandbox unter macOS und Linux und das Verhalten unter Windows beschreibt der Hersteller, wobei Startseite und Versionshinweise bei Windows abweichen; nichts davon wurde in der App geprüft.',
          '**Telemetrie.** Die Aussage der README zu fehlender Telemetrie und die Zählungen laut Richtlinie wurden nicht durch Verkehrsanalyse geprüft.',
          '**Anbieterbedingungen.** Die Versionshinweise nennen eine Anmeldung mit einem ChatGPT-Tarif und Agenten wie Claude Code und Codex; ob eine solche Nutzung zu den Bedingungen des jeweiligen Anbieters passt, wurde nicht geprüft.',
          '**Hersteller und Standort.** Weder Hersteller noch Land werden genannt, daher wird kein Land zugeordnet.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'Werkzeug',
          'Was es ist',
          'Wählen Sie es, wenn',
        ],
        rows: [
          {
            Werkzeug: '[OpenClaw](/de/power-local-llm/openclaw-review)',
            'Was es ist': 'Quelloffener persönlicher Agent über Chat-Apps',
            'Wählen Sie es, wenn': 'Sie einen Assistenten über Messenger-Apps wollen',
          },
          {
            Werkzeug: '[Goose](/de/power-local-llm/goose-review)',
            'Was es ist': 'Quelloffener Agent mit Erweiterungen auf Ihrem Rechner',
            'Wählen Sie es, wenn': 'Sie einen Agenten mit Erweiterungs-Unterstützung wollen',
          },
          {
            Werkzeug: '[MindRoom](/de/power-local-llm/mindroom-review)',
            'Was es ist': 'Quelloffene Agenten in Chaträumen mit gemeinsamem Gedächtnis',
            'Wählen Sie es, wenn': 'Sie Agenten innerhalb eines Chatsystems wollen',
          },
        ],
        note: 'Prüfen Sie aktuellen Preis, Lizenz und Plattformen jeweils auf der Seite des Projekts; keines dieser Werkzeuge wurde gegen PiBot getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist PiBot kostenlos?',
            a: 'Die App ist quelloffen unter Apache-2.0, und die Quellen nennen weder Preis noch Bezahltarif. Sie zahlen Ihren eigenen Modellanbieter, wenn Sie ein Cloud-Modell nutzen, oder verwenden lokale Ollama-Modelle.',
          },
          {
            q: 'Läuft es offline?',
            a: 'Laut Info-Seite können Sie am Desktop ein lokales Modell über Ollama nutzen, sodass Modellanfragen auf Ihrem Rechner bleiben können. Cloud-Modelle, Plugins und das Relay brauchen Internet.',
          },
          {
            q: 'Laufen Befehle in einer Sandbox?',
            a: 'Unter macOS und Linux ja, laut Website. Unter Windows sagt die Startseite, Befehle seien nicht isoliert und jeder werde bestätigt, während die Versionshinweise zu 0.3.0 WSL2 oder eine Windows-Sandbox nennen; prüfen Sie die aktuellen Seiten, bevor Sie sich auf eines verlassen.',
          },
          {
            q: 'Wer steckt hinter PiBot?',
            a: 'Weder Website noch Repository nennen Firma oder Person; die Datenschutzerklärung verweist für Kontakt auf den Issue-Tracker der Website. PromptQuorum konnte das Land des Herstellers nicht feststellen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'PiBot ist ein aktuelles, aktiv gepflegtes, quelloffenes Bot-Team für den eigenen Rechner, mit Ollama-Unterstützung, Handy-Freigaben, notarisierten Mac-Installern und einem Aktivitätsprotokoll. Dagegen ist der Hersteller unbenannt, die Seiten der Website widersprechen sich bei der Windows-Befehlsisolation, die iPhone-App ist eine Beta, die Bedingungen nennen die Version noch in Entwicklung, und PromptQuorum hat nichts davon getestet. Geeignet für technische Nutzer, die jeden riskanten Schritt freigeben; wer dokumentierte Verantwortlichkeit braucht, sollte auf unabhängige Tests warten.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[PiBot-Website](https://pibot.space/en/), Startseite, Info-Seite und Download-Seite, gelesen am 25. Dezember 2026.',
          '[PiBot-Datenschutzerklärung](https://pibot.space/en/privacy/), zuletzt aktualisiert am 19. November 2026, und [Nutzungsbedingungen](https://pibot.space/en/terms/).',
          '[PiBot-Versionsseite](https://pibot.space/en/releases/), Versionshinweise bis Version 0.3.0.',
          '[PiBot-Repository](https://github.com/pibotspace/PiBot), README und Releases.',
          '[Release 0.3.0](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0), 18. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[OpenClaw Rezension](/de/power-local-llm/openclaw-review), ein persönlicher Agent für Chat-Apps.',
          '[Goose Rezension](/de/power-local-llm/goose-review), ein quelloffener Agent mit Erweiterungen.',
          '[MindRoom Rezension](/de/power-local-llm/mindroom-review), Agenten in Chaträumen.',
          '[Verzeichnis lokaler KI-Software](/de/directory), weitere lokale KI-Werkzeuge.',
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
    title: 'PiBot: equipo de bots de IA de código abierto, sandbox de Windows poco claro',
    seoTitle: 'PiBot: equipo de bots de IA, sandbox de Windows incierto',
    intro: 'PiBot (Pi Bot) es una app de escritorio gratuita y de código abierto en la que varios bots de IA con nombre trabajan en tu equipo, se pasan tareas en chats de grupo y piden tu aprobación en un móvil emparejado. Se describe en su [sitio oficial](https://pibot.space/en/), que no nombra ninguna empresa ni creador. Según el sitio, los comandos se ejecutan en un sandbox en macOS y Linux, pero sus páginas se contradicen sobre Windows: la página de inicio dice que allí los comandos no están aislados, y las notas de versión describen aislamiento con WSL2 o un sandbox de Windows. Esta reseña se basa en el sitio y el repositorio, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado PiBot.',
    metaDescription: 'PiBot es una app gratuita de código abierto donde varios bots de IA trabajan en tu equipo, con Ollama y aprobaciones móviles. Se contradice sobre Windows.',
    twitterDescription: 'PiBot es un equipo de bots gratuito y de código abierto para tu equipo, con Ollama y aprobaciones en el móvil. Sus páginas se contradicen sobre el aislamiento en Windows.',
    audience: 'Personas que quieren varios bots de IA trabajando en su propio equipo y necesitan conocer los requisitos, la duda sobre el sandbox de Windows y qué datos salen de la máquina.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de PiBot',
    targetKeywords: [
      'pibot',
      'pi bot',
      'reseña pibot',
      'asistente de ia multibot',
      'equipo de agentes de ia local',
      'pibot ollama',
      'agente de ia aprobaciones móvil',
    ],
    current_models_mentioned: [
      'Ollama',
      'Claude Code',
      'Codex',
    ],
    current_hardware_mentioned: [
      'Ollama',
    ],
    leadAnswerBlock: '**PiBot es una app de escritorio gratuita y de código abierto para macOS, Windows y Linux en la que varios bots de IA con nombre trabajan en tu equipo, pueden incluir Claude Code o Codex y piden aprobación en un móvil emparejado; funciona con modelos locales de Ollama o tus propias claves de proveedor.** **Sus páginas se contradicen sobre Windows: la página de inicio dice que allí los comandos no están aislados y se confirman uno a uno, y las notas de versión describen un sandbox con WSL2 o de Windows.**',
    quickAnswerTop: {
      es: {
        question: '¿PiBot se ejecuta en local y recopila datos?',
        answer: 'Según el creador, el cerebro funciona en tu equipo y los chats, la memoria y los ajustes se guardan en tus dispositivos. Las solicitudes van al proveedor de modelos que elijas, salvo que uses Ollama; según la política, las comprobaciones de actualización y el relay oficial guardan recuentos agregados.',
        bullets: [
          'Apps de escritorio para macOS, Windows y Linux; app de Android, runner y una beta de iPhone en TestFlight.',
          'La app es gratuita bajo Apache-2.0; pagas a tu propio proveedor de modelos, si usas uno.',
          'La página de inicio dice que la versión actual aún se está desarrollando y probando.',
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
        label: 'Antes de instalar PiBot',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es PiBot?',
        anchor: 'what-is-pibot',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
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
            text: 'PiBot es una app de escritorio gratuita y de código abierto en la que bots de IA con nombre trabajan con tus archivos y comandos, se pasan trabajo entre sí y esperan tu aprobación en los pasos arriesgados.',
          },
          {
            type: 'plain-terms',
            text: 'Configuras un modelo, creas bots, les das tareas en chats o planes de grupo, y apruebas o rechazas las acciones sensibles en el escritorio o en un móvil emparejado.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.3.0 se [publicó](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0) el 18 de diciembre de 2026 y el repositorio tuvo commits el 22 de diciembre de 2026, así que no aplica el aviso de proyecto abandonado.',
          'Agentes: Claude Code, Codex, Cursor y OpenCode pueden unirse como bots, según las notas de versión; los modelos pueden ser Ollama local o tus propias claves.',
          'Licencia: Apache-2.0.',
          'Creador: el sitio no nombra empresa ni persona, y no indica ningún país.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Todo lo de aquí viene del sitio de PiBot y de su repositorio. PromptQuorum no ha ejecutado PiBot, así que no se valoran la calidad de los bots, la velocidad ni la facilidad de uso.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar PiBot',
        content: [
          '**Comprueba cómo se aíslan los comandos en tu sistema y ten en cuenta el estado beta antes de dar a los bots acceso a archivos reales.**',
        ],
        items: [
          'Lo que la página de inicio destaca menos: dice que en macOS y Linux los comandos se ejecutan en un sandbox, mientras que en Windows no están aislados y cada uno se confirma; sin embargo, las [notas de versión](https://pibot.space/en/releases/) de la 0.3.0 dicen que en Windows se ejecutan en WSL2 o en un sandbox de Windows; las [condiciones](https://pibot.space/en/terms/) añaden que la versión actual aún se está desarrollando y probando.',
          'Límite: la app de iPhone es una beta pública en TestFlight, y la [página de descarga](https://pibot.space/en/download/) dice que los instaladores de escritorio están notarizados por Apple.',
          'Ten cuidado: los bots leen archivos en las carpetas que permitas y envían el contexto necesario al proveedor de modelos elegido; usa Ollama si los prompts deben quedarse en el equipo.',
          'Alternativas: [OpenClaw](/es/power-local-llm/openclaw-review), [Goose](/es/power-local-llm/goose-review) o [MindRoom](/es/power-local-llm/mindroom-review), comparadas abajo.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado PiBot.',
      },
      overview: {
        id: 'what-is-pibot',
        title: '¿Qué es PiBot?',
        content: [
          '**PiBot es una app multiagente centrada en lo local: creas bots con nombre, les das trabajo en chats privados o planes de grupo y revisas su progreso, entregables, cambios de archivos y registros de actividad.** Según la [página de información](https://pibot.space/en/about/), los agentes de programación instalados, como Claude Code y Codex, pueden unirse como bots, y las herramientas siguen reglas de permisos con tarjetas de aprobación que también aparecen en un móvil emparejado.',
          'El sitio describe cuatro partes: la app de escritorio, que funciona sola una vez configurado un modelo; un móvil Android o iPhone para iniciar tareas y gestionar aprobaciones; un Runner que ejecuta comandos en otra máquina; y un host siempre activo para un servidor Linux, Raspberry Pi o NAS. Una extensión de navegador permite que los bots trabajen en tu propio navegador. El sitio no nombra quién hace PiBot.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**PiBot se descarga gratis para escritorio y Android desde su sitio y GitHub; la app de iPhone es una beta en TestFlight.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'macOS',
            'Cómo obtenerlo': '[Descargar PiBot](https://pibot.space/en/download/), DMG para Apple Silicon o Intel, notarizado por Apple según el sitio',
          },
          {
            'Opción': 'Windows',
            'Cómo obtenerlo': '[Descargar PiBot](https://pibot.space/en/download/), instalador EXE',
          },
          {
            'Opción': 'Linux',
            'Cómo obtenerlo': '[Descargar PiBot](https://pibot.space/en/download/), AppImage (x64) o .deb (amd64)',
          },
          {
            'Opción': 'Android',
            'Cómo obtenerlo': '[Descargar PiBot](https://pibot.space/en/download/), instalador APK',
          },
          {
            'Opción': 'iPhone',
            'Cómo obtenerlo': '[Descargar PiBot](https://pibot.space/en/download/), beta pública vía TestFlight',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[pibotspace/PiBot](https://github.com/pibotspace/PiBot), Apache-2.0',
          },
          {
            'Opción': 'Runner y host',
            'Cómo obtenerlo': '[Descargar PiBot](https://pibot.space/en/download/), instaladores de runner y archivos del host residente de Linux',
          },
        ],
        note: 'La última versión es la [0.3.0](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0), publicada el 18 de diciembre de 2026. La [política de privacidad](https://pibot.space/en/privacy/) se actualizó por última vez el 19 de noviembre de 2026.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**PiBot necesita un sistema de escritorio compatible y un modelo que conectar; las fuentes no indican hardware mínimo.**',
        ],
        columns: [
          'Elemento',
          'Según las fuentes',
        ],
        rows: [
          {
            Elemento: 'Escritorio',
            'Según las fuentes': 'macOS (Apple Silicon o Intel), Windows o Linux (AppImage x64 o .deb amd64)',
          },
          {
            Elemento: 'Modelos',
            'Según las fuentes': 'Ollama local, OpenRouter o tus propias claves de API',
          },
          {
            Elemento: 'Móvil',
            'Según las fuentes': 'APK de Android o beta de iPhone en TestFlight, emparejado con la app de escritorio',
          },
          {
            Elemento: 'Comandos en Windows',
            'Según las fuentes': 'Inicio: sin aislar, cada uno confirmado; notas de versión: WSL2 o sandbox de Windows',
          },
          {
            Elemento: 'Host siempre activo',
            'Según las fuentes': 'Dispositivo Linux de 64 bits, x64 o ARM64, como un NAS o una Raspberry Pi',
          },
          {
            Elemento: 'Internet',
            'Según las fuentes': 'Para modelos en la nube, plugins, actualizaciones y el relay; no hace falta solo con Ollama',
          },
        ],
        note: 'Los requisitos de hardware dependen del modelo local que elijas; las fuentes no indican un mínimo para PiBot en sí.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto viene del sitio o del README; ninguno se ha probado aquí.**',
        ],
        items: [
          '**Equipos de bots.** Bots con nombre trabajan en chats privados o planes de grupo y se pasan tareas; revisas progreso, entregables, cambios de archivos y registros de actividad.',
          '**Agentes de programación como bots.** Claude Code, Codex, Cursor y OpenCode pueden unirse y se ejecutan en el sandbox de PiBot con las mismas tarjetas de aprobación, según las notas de versión.',
          '**Móvil y runner.** Empareja un Android o iPhone para iniciar tareas y aprobar acciones; un Runner ejecuta comandos en otra máquina y devuelve la salida, no la carpeta.',
          '**Aprobaciones y auditoría.** Cada llamada a una herramienta pasa por un motor de políticas; aprobaciones, comandos y todo lo que sale se registran, y enviar, gastar y borrar de forma permanente siempre preguntan.',
          '**Modelos.** Modelos locales con Ollama, OpenRouter o tus propias claves; un proveedor en línea recibe el contexto que necesita la solicitud.',
          '**Extensión de navegador.** Extensiones para Chrome, Edge, Brave y Firefox dejan que los bots trabajen en un grupo de pestañas dedicado y preguntan antes de enviar un formulario.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la [política de privacidad](https://pibot.space/en/privacy/), el cerebro de PiBot funciona en tu equipo y las conversaciones, ajustes, memorias y registros de actividad se guardan por defecto en tus dispositivos.** Los móviles y runners usan conexiones cifradas de extremo a extremo, y el relay oficial solo reenvía datos cifrados. Con un modelo local las solicitudes pueden quedarse en tu equipo; un modelo en la nube o un servicio conectado recibe el contenido necesario.',
          'La misma política dice que los clics de descarga del sitio, las comprobaciones de actualización de la app y el relay guardan recuentos agregados por fecha, versión, plataforma o tipo de dispositivo, sin direcciones IP ni identificadores entre clics en las estadísticas de descarga. El README califica a PiBot de libre de telemetría. El plugin de Gmail usa un servicio de autorización que gestiona brevemente el código de autorización de Google y no conserva tokens.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del creador, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red de la app. La política y las condiciones no nombran empresa, dirección ni país.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Personas que quieren varios bots de IA en su propio equipo** con aprobaciones que puedan gestionar desde el móvil.',
          '**Desarrolladores que usan Claude Code o Codex** y los quieren en un grupo con otros bots.',
          '**Usuarios de Ollama** que quieren un equipo de bots que pueda mantener las solicitudes de modelo en el equipo.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad de los bots y velocidad.** Los vídeos del sitio son grabaciones del creador; PromptQuorum no ejecutó ningún bot.',
          '**Sandbox y aprobaciones.** El sandbox en macOS y Linux y el comportamiento en Windows son descripción del creador, y la página de inicio y las notas de versión difieren sobre Windows; nada se comprobó en la app.',
          '**Telemetría.** La afirmación del README de que no hay telemetría y los recuentos agregados de la política no se comprobaron inspeccionando el tráfico.',
          '**Condiciones de los proveedores.** Las notas de versión mencionan un inicio de sesión con un plan de ChatGPT y agentes como Claude Code y Codex; no se comprobó si ese uso encaja con las condiciones de cada proveedor.',
          '**Creador y ubicación.** No se nombra creador ni país, así que no se asigna ninguno.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Herramienta',
          'Qué es',
          'Elígela cuando',
        ],
        rows: [
          {
            Herramienta: '[OpenClaw](/es/power-local-llm/openclaw-review)',
            'Qué es': 'Agente personal de código abierto que funciona por apps de chat',
            'Elígela cuando': 'quieres un asistente accesible desde apps de mensajería',
          },
          {
            Herramienta: '[Goose](/es/power-local-llm/goose-review)',
            'Qué es': 'Agente de código abierto con extensiones que trabaja en tu equipo',
            'Elígela cuando': 'quieres un agente con soporte de extensiones',
          },
          {
            Herramienta: '[MindRoom](/es/power-local-llm/mindroom-review)',
            'Qué es': 'Agentes de código abierto que viven en salas de chat con memoria compartida',
            'Elígela cuando': 'quieres agentes dentro de un sistema de chat',
          },
        ],
        note: 'Revisa el precio, la licencia y las plataformas actuales en la página de cada proyecto; ninguna de estas herramientas se probó frente a PiBot.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿PiBot es gratis?',
            a: 'La app es de código abierto bajo Apache-2.0 y las fuentes no indican precio ni plan de pago. Pagas a tu propio proveedor de modelos si usas un modelo en la nube, o usas modelos locales de Ollama.',
          },
          {
            q: '¿Funciona sin conexión?',
            a: 'Según la página de información, en el escritorio puedes usar un modelo local con Ollama, de modo que las solicitudes de modelo pueden quedarse en tu equipo. Los modelos en la nube, los plugins y el relay necesitan internet.',
          },
          {
            q: '¿Los comandos se ejecutan en un sandbox?',
            a: 'En macOS y Linux sí, según el sitio. En Windows la página de inicio dice que los comandos no están aislados y se confirman uno a uno, mientras que las notas de la versión 0.3.0 dicen que se ejecutan en WSL2 o en un sandbox de Windows; revisa las páginas actuales antes de fiarte de una u otra.',
          },
          {
            q: '¿Quién hace PiBot?',
            a: 'Ni el sitio ni el repositorio nombran una empresa o persona; la política de privacidad remite al gestor de incidencias del sitio para contactar. PromptQuorum no pudo establecer el país del creador.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'PiBot es un equipo de bots reciente, con actualizaciones activas y de código abierto para tu propio equipo, con soporte de Ollama, aprobaciones en el móvil, instaladores de Mac notarizados y un registro de actividad. En contra, el creador no está nombrado, las páginas del sitio se contradicen sobre el aislamiento de comandos en Windows, la app de iPhone es una beta, las condiciones dicen que la versión aún está en desarrollo y PromptQuorum no probó nada. Encaja con usuarios técnicos que aprobarán cada paso arriesgado; quien necesite responsabilidad documentada debería esperar pruebas independientes.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio de PiBot](https://pibot.space/en/), página de inicio, de información y de descarga, leídas el 25 de diciembre de 2026.',
          '[Política de privacidad de PiBot](https://pibot.space/en/privacy/), actualizada por última vez el 19 de noviembre de 2026, y [condiciones](https://pibot.space/en/terms/).',
          '[Página de versiones de PiBot](https://pibot.space/en/releases/), notas de versión hasta la 0.3.0.',
          '[Repositorio de PiBot](https://github.com/pibotspace/PiBot), README y versiones.',
          '[Versión 0.3.0](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0), 18 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de OpenClaw](/es/power-local-llm/openclaw-review), un agente personal para apps de chat.',
          '[Reseña de Goose](/es/power-local-llm/goose-review), un agente de código abierto con extensiones.',
          '[Reseña de MindRoom](/es/power-local-llm/mindroom-review), agentes en salas de chat.',
          '[Directorio de software de IA local](/es/directory), más herramientas de IA local.',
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
    title: 'PiBot : équipe de bots IA open source, bac à sable Windows flou',
    seoTitle: 'PiBot : équipe de bots IA open source, Windows flou',
    intro: 'PiBot (Pi Bot) est une application de bureau gratuite et open source où plusieurs bots IA nommés travaillent sur votre ordinateur, se transmettent des tâches dans des discussions de groupe et demandent votre accord sur un téléphone jumelé. Elle est décrite sur son [site officiel](https://pibot.space/en/), qui ne nomme ni société ni créateur. Selon le site, les commandes s\'exécutent dans un bac à sable sous macOS et Linux, mais ses pages se contredisent pour Windows : la page d\'accueil dit que les commandes n\'y sont pas isolées, les notes de version décrivent une isolation par WSL2 ou un bac à sable Windows. Cet avis repose sur le site et le dépôt, lus le 25 décembre 2026 ; PromptQuorum n\'a ni installé ni testé PiBot.',
    metaDescription: 'PiBot est une appli gratuite et open source où des bots IA travaillent sur votre ordinateur, avec Ollama et accord mobile. Windows : pages contradictoires.',
    twitterDescription: 'PiBot est une équipe de bots gratuite et open source pour votre ordinateur, avec Ollama et accords sur téléphone. Ses pages se contredisent sur l\'isolation sous Windows.',
    audience: 'Personnes qui veulent plusieurs bots IA sur leur propre ordinateur et doivent connaître la configuration requise, la question du bac à sable Windows et les données qui quittent la machine.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis PiBot',
    targetKeywords: [
      'pibot',
      'pi bot',
      'avis pibot',
      'assistant ia multi-bots',
      'équipe d\'agents ia locale',
      'pibot ollama',
      'agent ia approbation téléphone',
    ],
    current_models_mentioned: [
      'Ollama',
      'Claude Code',
      'Codex',
    ],
    current_hardware_mentioned: [
      'Ollama',
    ],
    leadAnswerBlock: '**PiBot est une application de bureau gratuite et open source pour macOS, Windows et Linux où plusieurs bots IA nommés travaillent sur votre ordinateur, peuvent inclure Claude Code ou Codex et demandent votre accord sur un téléphone jumelé ; elle fonctionne avec des modèles Ollama locaux ou vos propres clés de fournisseur.** **Ses pages se contredisent pour Windows : la page d\'accueil dit que les commandes n\'y sont pas isolées et se confirment une à une, les notes de version décrivent un bac à sable WSL2 ou Windows.**',
    quickAnswerTop: {
      fr: {
        question: 'PiBot fonctionne-t-il en local et collecte-t-il des données ?',
        answer: 'Selon le créateur, le cerveau tourne sur votre ordinateur et les conversations, la mémoire et les réglages sont stockés sur vos appareils. Les requêtes vont au fournisseur de modèles choisi, sauf avec Ollama ; selon la politique, les vérifications de mise à jour et le relais officiel conservent des comptages agrégés.',
        bullets: [
          'Applications de bureau pour macOS, Windows et Linux ; application Android, runner et bêta iPhone via TestFlight.',
          'L\'application est gratuite sous Apache-2.0 ; vous payez votre propre fournisseur de modèles, si vous en utilisez un.',
          'La page d\'accueil dit que la version actuelle est encore en développement et en test.',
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
        label: 'Avant d\'installer PiBot',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu\'est-ce que PiBot ?',
        anchor: 'what-is-pibot',
      },
      {
        label: 'L\'obtenir',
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
        label: 'À qui il s\'adresse',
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
            text: 'PiBot est une application de bureau gratuite et open source où des bots IA nommés travaillent sur vos fichiers et commandes, se transmettent du travail et attendent votre accord pour les étapes risquées.',
          },
          {
            type: 'plain-terms',
            text: 'Vous configurez un modèle, créez des bots, leur donnez des tâches dans des discussions ou des plans de groupe, puis approuvez ou refusez les actions sensibles sur le bureau ou sur un téléphone jumelé.',
          },
        ],
        items: [
          'Maintenance : la version 0.3.0 a été [publiée](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0) le 18 décembre 2026 et le dépôt a reçu des commits le 22 décembre 2026, donc aucun avertissement de projet abandonné ne s\'applique.',
          'Agents : Claude Code, Codex, Cursor et OpenCode peuvent rejoindre comme bots, selon les notes de version ; les modèles peuvent être Ollama en local ou vos propres clés.',
          'Licence : Apache-2.0.',
          'Créateur : le site ne nomme ni société ni personne et n\'indique aucun pays.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Tout ce qui suit provient du site de PiBot et de son dépôt. PromptQuorum n\'a pas exécuté PiBot : la qualité des bots, la vitesse et la facilité d\'usage ne sont donc pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d\'installer PiBot',
        content: [
          '**Vérifiez comment les commandes sont isolées sur votre système et notez le statut bêta avant de donner aux bots l\'accès à de vrais fichiers.**',
        ],
        items: [
          'Ce que la page d\'accueil met moins en avant : elle dit que sous macOS et Linux les commandes s\'exécutent dans un bac à sable, alors que sous Windows elles ne sont pas isolées et chacune est confirmée ; or les [notes de version](https://pibot.space/en/releases/) de la 0.3.0 disent que sous Windows elles tournent dans WSL2 ou un bac à sable Windows ; les [conditions](https://pibot.space/en/terms/) ajoutent que la version actuelle est encore en développement et en test.',
          'Limite : l\'application iPhone est une bêta publique sur TestFlight, et la [page de téléchargement](https://pibot.space/en/download/) dit que les installateurs de bureau sont notarisés par Apple.',
          'Attention : les bots lisent les fichiers des dossiers autorisés et envoient le contexte nécessaire au fournisseur de modèles choisi ; utilisez Ollama si les prompts doivent rester sur la machine.',
          'Alternatives : [OpenClaw](/fr/power-local-llm/openclaw-review), [Goose](/fr/power-local-llm/goose-review) ou [MindRoom](/fr/power-local-llm/mindroom-review), comparés ci-dessous.',
        ],
        note: 'Lu le 25 décembre 2026 ; PromptQuorum n\'a ni installé ni testé PiBot.',
      },
      overview: {
        id: 'what-is-pibot',
        title: 'Qu\'est-ce que PiBot ?',
        content: [
          '**PiBot est une application multi-agents orientée local : vous créez des bots nommés, leur confiez du travail dans des discussions privées ou des plans de groupe, et suivez leur progression, livrables, modifications de fichiers et journaux d\'activité.** Selon la [page À propos](https://pibot.space/en/about/), des agents de code installés comme Claude Code et Codex peuvent rejoindre comme bots, et les outils suivent des règles d\'autorisation avec des cartes d\'approbation qui apparaissent aussi sur un téléphone jumelé.',
          'Le site décrit quatre éléments : l\'application de bureau, qui fonctionne seule une fois un modèle configuré ; un téléphone Android ou un iPhone pour lancer des tâches et gérer les approbations ; un Runner qui exécute des commandes sur une autre machine ; et un hôte toujours actif pour un serveur Linux, un Raspberry Pi ou un NAS. Une extension de navigateur permet aux bots de travailler dans votre propre navigateur. Le site ne dit pas qui fabrique PiBot.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'L\'obtenir',
        content: [
          '**PiBot se télécharge gratuitement pour le bureau et Android depuis son site et GitHub ; l\'application iPhone est une bêta TestFlight.**',
        ],
        columns: [
          'Option',
          'Comment l\'obtenir',
        ],
        rows: [
          {
            Option: 'macOS',
            'Comment l\'obtenir': '[Télécharger PiBot](https://pibot.space/en/download/), DMG pour Apple Silicon ou Intel, notarisé par Apple selon le site',
          },
          {
            Option: 'Windows',
            'Comment l\'obtenir': '[Télécharger PiBot](https://pibot.space/en/download/), installateur EXE',
          },
          {
            Option: 'Linux',
            'Comment l\'obtenir': '[Télécharger PiBot](https://pibot.space/en/download/), AppImage (x64) ou .deb (amd64)',
          },
          {
            Option: 'Android',
            'Comment l\'obtenir': '[Télécharger PiBot](https://pibot.space/en/download/), installateur APK',
          },
          {
            Option: 'iPhone',
            'Comment l\'obtenir': '[Télécharger PiBot](https://pibot.space/en/download/), bêta publique via TestFlight',
          },
          {
            Option: 'Code source',
            'Comment l\'obtenir': '[pibotspace/PiBot](https://github.com/pibotspace/PiBot), Apache-2.0',
          },
          {
            Option: 'Runner et hôte',
            'Comment l\'obtenir': '[Télécharger PiBot](https://pibot.space/en/download/), installateurs du runner et archives de l\'hôte résident Linux',
          },
        ],
        note: 'La dernière version est la [0.3.0](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0), publiée le 18 décembre 2026. La [politique de confidentialité](https://pibot.space/en/privacy/) a été mise à jour pour la dernière fois le 19 novembre 2026.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**PiBot exige un système de bureau pris en charge et un modèle à connecter ; les sources n\'indiquent aucun matériel minimal.**',
        ],
        columns: [
          'Élément',
          'Selon les sources',
        ],
        rows: [
          {
            'Élément': 'Bureau',
            'Selon les sources': 'macOS (Apple Silicon ou Intel), Windows ou Linux (AppImage x64 ou .deb amd64)',
          },
          {
            'Élément': 'Modèles',
            'Selon les sources': 'Ollama local, OpenRouter ou vos propres clés d\'API',
          },
          {
            'Élément': 'Téléphone',
            'Selon les sources': 'APK Android ou bêta iPhone TestFlight, jumelé à l\'application de bureau',
          },
          {
            'Élément': 'Commandes Windows',
            'Selon les sources': 'Accueil : non isolées, chacune confirmée ; notes de version : WSL2 ou bac à sable Windows',
          },
          {
            'Élément': 'Hôte toujours actif',
            'Selon les sources': 'Appareil Linux 64 bits, x64 ou ARM64, comme un NAS ou un Raspberry Pi',
          },
          {
            'Élément': 'Internet',
            'Selon les sources': 'Pour les modèles cloud, plugins, mises à jour et le relais ; inutile avec Ollama seul',
          },
        ],
        note: 'La configuration matérielle dépend du modèle local choisi ; les sources n\'indiquent aucun minimum pour PiBot lui-même.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point provient du site ou du README ; aucun n\'a été testé ici.**',
        ],
        items: [
          '**Équipes de bots.** Des bots nommés travaillent dans des discussions privées ou des plans de groupe et se transmettent des tâches ; vous suivez progression, livrables, modifications de fichiers et journaux d\'activité.',
          '**Agents de code comme bots.** Claude Code, Codex, Cursor et OpenCode peuvent rejoindre et s\'exécutent dans le bac à sable de PiBot avec les mêmes cartes d\'approbation, selon les notes de version.',
          '**Téléphone et runner.** Jumelez un téléphone Android ou un iPhone pour lancer des tâches et approuver des actions ; un Runner exécute des commandes sur une autre machine et renvoie la sortie, pas le dossier.',
          '**Approbations et audit.** Chaque appel d\'outil passe par un moteur de politiques ; approbations, commandes et tout ce qui sort sont consignés, et envoyer, dépenser et supprimer définitivement demandent toujours confirmation.',
          '**Modèles.** Modèles locaux via Ollama, OpenRouter ou vos propres clés ; un fournisseur en ligne reçoit le contexte dont une requête a besoin.',
          '**Extension de navigateur.** Des extensions pour Chrome, Edge, Brave et Firefox laissent les bots travailler dans un groupe d\'onglets dédié et demandent avant d\'envoyer un formulaire.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la [politique de confidentialité](https://pibot.space/en/privacy/), le cerveau de PiBot tourne sur votre ordinateur et les conversations, réglages, mémoires et journaux d\'activité sont stockés par défaut sur vos appareils.** Téléphones et runners utilisent des connexions chiffrées de bout en bout, et le relais officiel ne fait que transmettre des données chiffrées. Avec un modèle local, les requêtes peuvent rester sur votre ordinateur ; un modèle cloud ou un service connecté reçoit le contenu nécessaire.',
          'La même politique dit que les clics de téléchargement du site, les vérifications de mise à jour de l\'application et le relais conservent des comptages agrégés par date, version, plateforme ou type d\'appareil, sans adresses IP ni identifiants reliant les clics dans les statistiques de téléchargement. Le README qualifie PiBot de sans télémétrie. Le plugin Gmail utilise un service d\'autorisation qui traite brièvement le code d\'autorisation de Google et ne conserve pas de jetons.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations du créateur, pas des résultats d\'audit. PromptQuorum n\'a pas inspecté le trafic réseau de l\'application. La politique et les conditions ne nomment ni société, ni adresse, ni pays.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s\'adresse',
        items: [
          '**Les personnes qui veulent plusieurs bots IA sur leur propre ordinateur**, avec des approbations gérables depuis un téléphone.',
          '**Les développeurs qui utilisent Claude Code ou Codex** et veulent les avoir dans un groupe avec d\'autres bots.',
          '**Les utilisateurs d\'Ollama** qui veulent une équipe de bots capable de garder les requêtes de modèle sur la machine.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'Ce que nous n\'avons pas pu vérifier',
        items: [
          '**Qualité des bots et vitesse.** Les vidéos du site sont des enregistrements du créateur ; PromptQuorum n\'a lancé aucun bot.',
          '**Bac à sable et approbations.** Le bac à sable sous macOS et Linux et le comportement sous Windows sont décrits par le créateur, et la page d\'accueil et les notes de version diffèrent sur Windows ; rien n\'a été vérifié dans l\'application.',
          '**Télémétrie.** L\'affirmation du README d\'une absence de télémétrie et les comptages agrégés de la politique n\'ont pas été vérifiés en inspectant le trafic.',
          '**Conditions des fournisseurs.** Les notes de version mentionnent une connexion avec un forfait ChatGPT et des agents comme Claude Code et Codex ; la conformité de cet usage aux conditions de chaque fournisseur n\'a pas été vérifiée.',
          '**Créateur et lieu.** Ni créateur ni pays ne sont nommés, donc aucun pays n\'est attribué.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Outil',
          'Ce que c\'est',
          'À choisir si',
        ],
        rows: [
          {
            Outil: '[OpenClaw](/fr/power-local-llm/openclaw-review)',
            'Ce que c\'est': 'Agent personnel open source qui passe par des applis de messagerie',
            'À choisir si': 'vous voulez un assistant joignable depuis des applis de messagerie',
          },
          {
            Outil: '[Goose](/fr/power-local-llm/goose-review)',
            'Ce que c\'est': 'Agent open source avec extensions qui travaille sur votre ordinateur',
            'À choisir si': 'vous voulez un agent avec prise en charge d\'extensions',
          },
          {
            Outil: '[MindRoom](/fr/power-local-llm/mindroom-review)',
            'Ce que c\'est': 'Agents open source dans des salons de discussion avec mémoire partagée',
            'À choisir si': 'vous voulez des agents au sein d\'un système de discussion',
          },
        ],
        note: 'Vérifiez prix, licence et plateformes actuels sur la page de chaque projet ; aucun de ces outils n\'a été testé face à PiBot.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'PiBot est-il gratuit ?',
            a: 'L\'application est open source sous Apache-2.0 et les sources n\'indiquent ni prix ni offre payante. Vous payez votre propre fournisseur de modèles si vous utilisez un modèle cloud, ou vous utilisez des modèles Ollama locaux.',
          },
          {
            q: 'Fonctionne-t-il hors ligne ?',
            a: 'Selon la page À propos, vous pouvez utiliser un modèle local via Ollama sur le bureau, si bien que les requêtes de modèle peuvent rester sur votre ordinateur. Les modèles cloud, plugins et le relais exigent internet.',
          },
          {
            q: 'Les commandes sont-elles dans un bac à sable ?',
            a: 'Sous macOS et Linux oui, selon le site. Sous Windows, la page d\'accueil dit que les commandes ne sont pas isolées et que chacune est confirmée, alors que les notes de la version 0.3.0 disent qu\'elles tournent dans WSL2 ou un bac à sable Windows ; consultez les pages actuelles avant de vous fier à l\'une ou l\'autre.',
          },
          {
            q: 'Qui fait PiBot ?',
            a: 'Ni le site ni le dépôt ne nomment une société ou une personne ; la politique de confidentialité renvoie au suivi des tickets du site pour le contact. PromptQuorum n\'a pas pu établir le pays du créateur.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'PiBot est une équipe de bots récente, activement mise à jour et open source pour votre propre ordinateur, avec prise en charge d\'Ollama, approbations sur téléphone, installateurs Mac notarisés et journal d\'activité. En revanche, le créateur n\'est pas nommé, les pages du site se contredisent sur l\'isolation des commandes sous Windows, l\'application iPhone est une bêta, les conditions disent que la version est encore en développement et PromptQuorum n\'a rien testé. Il convient aux utilisateurs techniques qui approuveront chaque étape risquée ; qui exige une responsabilité documentée doit attendre des tests indépendants.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de PiBot](https://pibot.space/en/), page d\'accueil, page À propos et page de téléchargement, lues le 25 décembre 2026.',
          '[Politique de confidentialité de PiBot](https://pibot.space/en/privacy/), mise à jour le 19 novembre 2026, et [conditions](https://pibot.space/en/terms/).',
          '[Page des versions de PiBot](https://pibot.space/en/releases/), notes de version jusqu\'à la version 0.3.0.',
          '[Dépôt de PiBot](https://github.com/pibotspace/PiBot), README et versions.',
          '[Version 0.3.0](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0), 18 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis OpenClaw](/fr/power-local-llm/openclaw-review), un agent personnel pour applis de messagerie.',
          '[Avis Goose](/fr/power-local-llm/goose-review), un agent open source avec extensions.',
          '[Avis MindRoom](/fr/power-local-llm/mindroom-review), des agents dans des salons de discussion.',
          '[Répertoire des logiciels d\'IA locale](/fr/directory), d\'autres outils d\'IA locale.',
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
    title: 'PiBot：オープンソースのAIボットチーム、Windowsの隔離は不明',
    seoTitle: 'PiBot：無料のAIボットチーム、Windows隔離は不明',
    intro: 'PiBot（Pi Bot）は、複数の名前付きAIボットがあなたのパソコン上で働き、グループチャットで作業を受け渡し、ペアリングしたスマートフォンで承認を求める無料のオープンソースデスクトップアプリです。[公式サイト](https://pibot.space/en/)に説明がありますが、会社名も作者名も書かれていません。サイトによると、コマンドはmacOSとLinuxではサンドボックス内で実行されますが、Windowsについてはページ同士が食い違っています。トップページはWindowsでは隔離されないと述べ、リリースノートはWSL2またはWindowsサンドボックスでの隔離を説明しています。このレビューは2026年12月25日に読んだサイトとリポジトリに基づいており、PromptQuorumはPiBotをインストールも検証もしていません。',
    metaDescription: 'PiBotは複数のAIボットがパソコン上で働く無料のオープンソースアプリ。Ollamaとスマホ承認に対応。Windowsの隔離についてサイトの記述が食い違います。',
    twitterDescription: 'PiBotはパソコン向けの無料オープンソースのボットチーム。Ollamaとスマホ承認に対応。Windowsの隔離はページ間で記述が食い違います。',
    audience: '自分のパソコンで複数のAIボットを動かしたく、必要環境、Windowsのサンドボックスの疑問、端末から出るデータを知りたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PiBot レビュー',
    targetKeywords: [
      'pibot',
      'pi bot',
      'pibot レビュー',
      'マルチボット AIアシスタント',
      'ローカル AIエージェントチーム',
      'pibot ollama',
      'スマホ承認 AIエージェント',
    ],
    current_models_mentioned: [
      'Ollama',
      'Claude Code',
      'Codex',
    ],
    current_hardware_mentioned: [
      'Ollama',
    ],
    leadAnswerBlock: '**PiBotは、macOS・Windows・Linux向けの無料のオープンソースのデスクトップアプリで、名前付きの複数のAIボットがパソコン上で働き、Claude CodeやCodexも加えられ、ペアリングしたスマートフォンで承認を求めます。ローカルのOllamaモデルか自分のプロバイダーのキーで動きます。** **Windowsについてはページ同士が食い違っています。トップページは、Windowsではコマンドが隔離されず1件ずつ確認すると述べ、リリースノートはWSL2またはWindowsサンドボックスを説明しています。**',
    quickAnswerTop: {
      ja: {
        question: 'PiBotはローカルで動き、データを収集しますか？',
        answer: '作者によると、頭脳部分はあなたのパソコンで動き、チャット・メモリ・設定は端末に保存されます。Ollamaを使わない場合、リクエストは選んだモデルプロバイダーに送られます。プライバシーポリシーによると、更新確認と公式リレーは集計カウントを保持します。',
        bullets: [
          'macOS・Windows・Linux向けデスクトップアプリ、Androidアプリ、ランナー、TestFlightのiPhoneベータがあります。',
          'アプリはApache-2.0で無料です。クラウドモデルを使う場合は自分でプロバイダーに支払います。',
          'トップページは、現行バージョンはまだ開発とテストの段階だと述べています。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡潔な回答',
        anchor: 'quick-answer',
      },
      {
        label: 'PiBotをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'PiBotとは？',
        anchor: 'what-is-pibot',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '動作要件',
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
        label: '競合と代替候補',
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
            text: 'PiBotは、名前付きのAIボットがファイルとコマンドを扱い、互いに作業を渡し、危険な手順では承認を待つ、無料のオープンソースのデスクトップアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'モデルを設定し、ボットを作り、チャットやグループの計画で作業を任せ、デスクトップまたはペアリングしたスマホで重要な操作を承認または拒否します。',
          },
        ],
        items: [
          'メンテナンス：バージョン0.3.0は2026年12月18日に[公開](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0)され、リポジトリには2026年12月22日にコミットがあるため、放置プロジェクトの警告は当てはまりません。',
          'エージェント：リリースノートによると、Claude Code、Codex、Cursor、OpenCodeをボットとして加えられます。モデルはローカルのOllamaか自分のキーです。',
          'ライセンス：Apache-2.0。',
          '作者：サイトは会社も個人も挙げておらず、国も示していません。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以下はすべてPiBotのサイトとリポジトリに基づきます。PromptQuorumはPiBotを実行していないため、ボットの品質、速度、使いやすさは評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'PiBotをインストールする前に',
        content: [
          '**ボットに実ファイルへのアクセスを与える前に、お使いのシステムでコマンドがどう隔離されるかを確認し、ベータ段階であることに注意してください。**',
        ],
        items: [
          'トップページでは目立たない点：macOSとLinuxではコマンドがサンドボックス内で実行されるが、Windowsでは隔離されず1件ずつ確認する、とある一方、0.3.0の[リリースノート](https://pibot.space/en/releases/)はWindowsではWSL2またはWindowsサンドボックスで実行されると述べています。[利用規約](https://pibot.space/en/terms/)は、現行バージョンはまだ開発とテスト中だと付け加えています。',
          '制限：iPhoneアプリはTestFlightの公開ベータで、[ダウンロードページ](https://pibot.space/en/download/)はデスクトップ版インストーラーがAppleの公証済みだと述べています。',
          '注意：ボットは許可したフォルダーのファイルを読み、必要な文脈を選んだモデルプロバイダーに送ります。プロンプトを端末内に留めたい場合はOllamaを使ってください。',
          '代替：[OpenClaw](/ja/power-local-llm/openclaw-review)、[Goose](/ja/power-local-llm/goose-review)、[MindRoom](/ja/power-local-llm/mindroom-review)を下で比較しています。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはPiBotをインストールも検証もしていません。',
      },
      overview: {
        id: 'what-is-pibot',
        title: 'PiBotとは？',
        content: [
          '**PiBotはローカル志向のマルチエージェントアプリです。名前付きのボットを作り、個別チャットやグループの計画で作業を任せ、進捗、成果物、ファイル変更、アクティビティログを確認します。** [概要ページ](https://pibot.space/en/about/)によると、Claude CodeやCodexなどインストール済みのコーディングエージェントもボットとして加えられ、ツールは許可ルールに従い、承認カードはペアリングしたスマホにも表示されます。',
          'サイトは4つの要素を説明しています。モデルを設定すれば単独で動くデスクトップアプリ、タスクの開始と承認用のAndroidまたはiPhone、別のマシンでコマンドを実行するランナー、LinuxサーバーやRaspberry Pi、NAS向けの常時稼働ホストです。ブラウザー拡張により、ボットが自分のブラウザーで作業できます。サイトはPiBotの作者を明らかにしていません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**PiBotはサイトとGitHubからデスクトップ版とAndroid版を無料でダウンロードできます。iPhone版はTestFlightのベータです。**',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': 'macOS',
            '入手先': '[PiBotをダウンロード](https://pibot.space/en/download/)、Apple SiliconまたはIntel用DMG、サイトによるとApple公証済み',
          },
          {
            '項目': 'Windows',
            '入手先': '[PiBotをダウンロード](https://pibot.space/en/download/)、EXEインストーラー',
          },
          {
            '項目': 'Linux',
            '入手先': '[PiBotをダウンロード](https://pibot.space/en/download/)、AppImage（x64）または.deb（amd64）',
          },
          {
            '項目': 'Android',
            '入手先': '[PiBotをダウンロード](https://pibot.space/en/download/)、APKインストーラー',
          },
          {
            '項目': 'iPhone',
            '入手先': '[PiBotをダウンロード](https://pibot.space/en/download/)、TestFlightの公開ベータ',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[pibotspace/PiBot](https://github.com/pibotspace/PiBot)、Apache-2.0',
          },
          {
            '項目': 'ランナーとホスト',
            '入手先': '[PiBotをダウンロード](https://pibot.space/en/download/)、ランナーのインストーラーとLinux常駐ホストのアーカイブ',
          },
        ],
        note: '最新版は2026年12月18日公開の[0.3.0](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0)です。[プライバシーポリシー](https://pibot.space/en/privacy/)の最終更新は2026年11月19日です。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**PiBotには対応するデスクトップOSと接続するモデルが必要です。情報源は最低ハードウェア要件を示していません。**',
        ],
        columns: [
          '項目',
          '出典の記載',
        ],
        rows: [
          {
            '項目': 'デスクトップ',
            '出典の記載': 'macOS（Apple SiliconまたはIntel）、Windows、Linux（AppImage x64または.deb amd64）',
          },
          {
            '項目': 'モデル',
            '出典の記載': 'ローカルのOllama、OpenRouter、または自分のAPIキー',
          },
          {
            '項目': 'スマートフォン',
            '出典の記載': 'AndroidのAPKまたはiPhoneのTestFlightベータ、デスクトップアプリとペアリング',
          },
          {
            '項目': 'Windowsのコマンド',
            '出典の記載': 'トップページ：隔離なし、1件ずつ確認。リリースノート：WSL2またはWindowsサンドボックス',
          },
          {
            '項目': '常時稼働ホスト',
            '出典の記載': '64ビットLinux端末、x64またはARM64、NASやRaspberry Piなど',
          },
          {
            '項目': 'インターネット',
            '出典の記載': 'クラウドモデル、プラグイン、更新、リレーに必要。Ollamaのみなら不要',
          },
        ],
        note: 'ハードウェア要件は選ぶローカルモデルによって異なります。PiBot自体の最低要件は情報源にありません。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**各項目はサイトまたはREADMEに基づくもので、ここで検証したものはありません。**',
        ],
        items: [
          '**ボットチーム。** 名前付きのボットが個別チャットやグループの計画で作業し、互いにタスクを渡します。進捗、成果物、ファイル変更、アクティビティログを確認できます。',
          '**ボットとしてのコーディングエージェント。** リリースノートによると、Claude Code、Codex、Cursor、OpenCodeを加えられ、同じ承認カードのもとでPiBotのサンドボックス内で動きます。',
          '**スマホとランナー。** AndroidやiPhoneをペアリングしてタスクを始め、操作を承認します。ランナーは別のマシンでコマンドを実行し、フォルダーではなく出力を返します。',
          '**承認と監査。** すべてのツール呼び出しはポリシーエンジンを通り、承認、コマンド、外に出るものは記録されます。送信、支出、完全削除は常に確認を求めます。',
          '**モデル。** Ollama経由のローカルモデル、OpenRouter、自分のキー。オンラインのプロバイダーにはリクエストに必要な文脈が送られます。',
          '**ブラウザー拡張。** Chrome、Edge、Brave、Firefox用の拡張により、ボットは専用のタブグループで作業し、フォーム送信前に確認します。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**[プライバシーポリシー](https://pibot.space/en/privacy/)によると、PiBotの頭脳はあなたのパソコンで動き、会話、設定、メモリ、アクティビティログは既定で端末に保存されます。** スマホとランナーはエンドツーエンド暗号化接続を使い、公式リレーは暗号化されたデータを中継するだけです。ローカルモデルならリクエストはパソコンに留まり、クラウドモデルや連携サービスは必要な内容を受け取ります。',
          '同じポリシーは、サイトのダウンロードクリック、アプリの更新確認、リレーが、日付、バージョン、プラットフォーム、端末種別ごとの集計カウントを保持し、ダウンロード統計ではIPアドレスやクリックをまたぐ識別子を持たないと述べています。READMEはPiBotをテレメトリーなしとしています。Gmailプラグインは、Googleの認可コードを短時間処理しトークンを保持しない認可サービスを使います。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは作者の主張であり、監査結果ではありません。PromptQuorumはアプリの通信を調べていません。ポリシーと規約は会社名、住所、国を挙げていません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**自分のパソコンで複数のAIボットを動かしたい方**。承認をスマホで処理できます。',
          '**Claude CodeやCodexを使う開発者**で、ほかのボットと同じグループにまとめたい方。',
          '**Ollamaを使う方**で、モデルへのリクエストを端末内に留められるボットチームが欲しい方。',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**ボットの品質と速度。** サイトの動画は作者の録画です。PromptQuorumはボットを動かしていません。',
          '**サンドボックスと承認。** macOSとLinuxのサンドボックスやWindowsの挙動は作者の説明で、トップページとリリースノートはWindowsについて食い違っています。アプリでは何も確認していません。',
          '**テレメトリー。** READMEのテレメトリーなしという記述とポリシーの集計カウントは、通信を調べて確認していません。',
          '**プロバイダーの規約。** リリースノートはChatGPTプランでのサインインやClaude Code、Codexなどのエージェントに触れていますが、その使い方が各プロバイダーの規約に合うかは確認していません。',
          '**作者と所在地。** 作者も国も示されていないため、国は割り当てていません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替候補',
        columns: [
          'ツール',
          '概要',
          '選ぶ場面',
        ],
        rows: [
          {
            'ツール': '[OpenClaw](/ja/power-local-llm/openclaw-review)',
            '概要': 'チャットアプリ経由で動くオープンソースの個人エージェント',
            '選ぶ場面': 'メッセージアプリから使えるアシスタントが欲しい',
          },
          {
            'ツール': '[Goose](/ja/power-local-llm/goose-review)',
            '概要': 'パソコン上で作業する拡張対応のオープンソースエージェント',
            '選ぶ場面': '拡張に対応したエージェントが欲しい',
          },
          {
            'ツール': '[MindRoom](/ja/power-local-llm/mindroom-review)',
            '概要': '共有メモリを持ちチャットルームで動くオープンソースのエージェント',
            '選ぶ場面': 'チャットシステムの中でエージェントを使いたい',
          },
        ],
        note: '現在の価格、ライセンス、対応プラットフォームは各プロジェクトのページで確認してください。これらのツールをPiBotと比較検証してはいません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'PiBotは無料ですか？',
            a: 'アプリはApache-2.0のオープンソースで、情報源に価格や有料プランの記載はありません。クラウドモデルを使う場合は自分のモデルプロバイダーに支払うか、ローカルのOllamaモデルを使います。',
          },
          {
            q: 'オフラインで動きますか？',
            a: '概要ページによると、デスクトップでOllama経由のローカルモデルを使えるため、モデルへのリクエストはパソコン内に留められます。クラウドモデル、プラグイン、リレーにはインターネットが必要です。',
          },
          {
            q: 'コマンドはサンドボックスで実行されますか？',
            a: 'サイトによると、macOSとLinuxでは実行されます。Windowsについては、トップページはコマンドが隔離されず1件ずつ確認すると述べ、0.3.0のリリースノートはWSL2またはWindowsサンドボックスで実行されると述べています。どちらかに頼る前に最新のページを確認してください。',
          },
          {
            q: 'PiBotは誰が作っていますか？',
            a: 'サイトにもリポジトリにも会社や個人は挙げられておらず、プライバシーポリシーの連絡先はサイトのイシュートラッカーです。PromptQuorumは作者の国を確認できませんでした。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'PiBotは、更新が活発なオープンソースの新しいボットチームで、自分のパソコン向けにOllama対応、スマホ承認、公証済みのMacインストーラー、アクティビティログを備えます。一方で、作者は明らかにされず、Windowsのコマンド隔離についてサイトのページ同士が食い違い、iPhoneアプリはベータで、規約は現行バージョンが開発中だと述べ、PromptQuorumは何も検証していません。危険な手順を1件ずつ承認できる技術者向けです。文書化された責任体制が必要な方は、第三者による検証を待つべきです。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[PiBotサイト](https://pibot.space/en/)のトップページ、概要ページ、ダウンロードページ（2026年12月25日に確認）。',
          '[PiBotのプライバシーポリシー](https://pibot.space/en/privacy/)（2026年11月19日更新）と[利用規約](https://pibot.space/en/terms/)。',
          '[PiBotのリリースページ](https://pibot.space/en/releases/)、バージョン0.3.0までのリリースノート。',
          '[PiBotのリポジトリ](https://github.com/pibotspace/PiBot)のREADMEとリリース。',
          '[バージョン0.3.0](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0)、2026年12月18日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[OpenClawレビュー](/ja/power-local-llm/openclaw-review)、メッセージアプリ向けの個人エージェント。',
          '[Gooseレビュー](/ja/power-local-llm/goose-review)、拡張対応のオープンソースエージェント。',
          '[MindRoomレビュー](/ja/power-local-llm/mindroom-review)、チャットルームで動くエージェント。',
          '[ローカルAIソフトウェア一覧](/ja/directory)、ほかのローカルAIツール。',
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
    title: 'PiBot: equipe de bots de IA de código aberto, sandbox no Windows incerto',
    seoTitle: 'PiBot: equipe de bots de IA, sandbox no Windows incerto',
    intro: 'O PiBot (Pi Bot) é um app de desktop gratuito e de código aberto em que vários bots de IA nomeados trabalham no seu computador, passam tarefas entre si em chats de grupo e pedem sua aprovação em um celular pareado. Ele é descrito no [site oficial](https://pibot.space/en/), que não cita empresa nem criador. Segundo o site, os comandos rodam em um sandbox no macOS e no Linux, mas suas páginas se contradizem sobre o Windows: a página inicial diz que ali os comandos não são isolados, e as notas de versão descrevem isolamento por WSL2 ou um sandbox do Windows. Esta análise se baseia no site e no repositório, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o PiBot.',
    metaDescription: 'O PiBot é um app gratuito de código aberto em que bots de IA trabalham no seu computador, com Ollama e aprovação no celular. Páginas divergem no Windows.',
    twitterDescription: 'O PiBot é uma equipe de bots gratuita e de código aberto para o seu computador, com Ollama e aprovações no celular. Suas páginas se contradizem sobre o isolamento no Windows.',
    audience: 'Pessoas que querem vários bots de IA trabalhando no próprio computador e precisam conhecer os requisitos, a dúvida sobre o sandbox do Windows e quais dados saem da máquina.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do PiBot',
    targetKeywords: [
      'pibot',
      'pi bot',
      'análise pibot',
      'assistente de ia multibot',
      'equipe de agentes de ia local',
      'pibot ollama',
      'agente de ia aprovação celular',
    ],
    current_models_mentioned: [
      'Ollama',
      'Claude Code',
      'Codex',
    ],
    current_hardware_mentioned: [
      'Ollama',
    ],
    leadAnswerBlock: '**O PiBot é um app de desktop gratuito e de código aberto para macOS, Windows e Linux em que vários bots de IA nomeados trabalham no seu computador, podem incluir Claude Code ou Codex e pedem aprovação em um celular pareado; funciona com modelos locais do Ollama ou suas próprias chaves de provedor.** **Suas páginas se contradizem sobre o Windows: a página inicial diz que ali os comandos não são isolados e cada um é confirmado, e as notas de versão descrevem um sandbox WSL2 ou do Windows.**',
    quickAnswerTop: {
      pt: {
        question: 'O PiBot roda localmente e coleta dados?',
        answer: 'Segundo o criador, o cérebro roda no seu computador e chats, memória e configurações ficam nos seus dispositivos. As solicitações vão ao provedor de modelos escolhido, a menos que você use Ollama; segundo a política, as verificações de atualização e o relay oficial guardam contagens agregadas.',
        bullets: [
          'Apps de desktop para macOS, Windows e Linux; app Android, runner e um beta de iPhone no TestFlight.',
          'O app é gratuito sob Apache-2.0; você paga seu próprio provedor de modelos, se usar um.',
          'A página inicial diz que a versão atual ainda está em desenvolvimento e teste.',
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
        label: 'Antes de instalar o PiBot',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o PiBot?',
        anchor: 'what-is-pibot',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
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
        label: 'Para quem é',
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
        label: 'Leia também',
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
            text: 'O PiBot é um app de desktop gratuito e de código aberto em que bots de IA nomeados trabalham com seus arquivos e comandos, passam trabalho entre si e esperam sua aprovação nas etapas arriscadas.',
          },
          {
            type: 'plain-terms',
            text: 'Você configura um modelo, cria bots, dá tarefas a eles em chats ou planos de grupo e aprova ou nega ações sensíveis no desktop ou em um celular pareado.',
          },
        ],
        items: [
          'Manutenção: a versão 0.3.0 foi [lançada](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0) em 18 de dezembro de 2026 e o repositório teve commits em 22 de dezembro de 2026, então não se aplica o aviso de projeto abandonado.',
          'Agentes: Claude Code, Codex, Cursor e OpenCode podem entrar como bots, segundo as notas de versão; os modelos podem ser Ollama local ou suas próprias chaves.',
          'Licença: Apache-2.0.',
          'Criador: o site não cita empresa nem pessoa e não informa país.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Tudo aqui vem do site do PiBot e do repositório. A PromptQuorum não executou o PiBot, então qualidade dos bots, velocidade e facilidade de uso não são avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o PiBot',
        content: [
          '**Confira como os comandos são isolados no seu sistema e note o status beta antes de dar aos bots acesso a arquivos reais.**',
        ],
        items: [
          'O que a página inicial destaca menos: ela diz que no macOS e no Linux os comandos rodam em um sandbox, enquanto no Windows não são isolados e cada um é confirmado; já as [notas de versão](https://pibot.space/en/releases/) da 0.3.0 dizem que no Windows eles rodam em WSL2 ou em um sandbox do Windows; os [termos](https://pibot.space/en/terms/) acrescentam que a versão atual ainda está em desenvolvimento e teste.',
          'Limite: o app de iPhone é um beta público no TestFlight, e a [página de download](https://pibot.space/en/download/) diz que os instaladores de desktop são notarizados pela Apple.',
          'Cuidado: os bots leem arquivos nas pastas que você permite e enviam o contexto necessário ao provedor de modelos escolhido; use Ollama se os prompts precisarem ficar na máquina.',
          'Alternativas: [OpenClaw](/pt/power-local-llm/openclaw-review), [Goose](/pt/power-local-llm/goose-review) ou [MindRoom](/pt/power-local-llm/mindroom-review), comparados abaixo.',
        ],
        note: 'Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o PiBot.',
      },
      overview: {
        id: 'what-is-pibot',
        title: 'O que é o PiBot?',
        content: [
          '**O PiBot é um app multiagente voltado ao local: você cria bots nomeados, dá a eles trabalho em chats privados ou planos de grupo e acompanha progresso, entregas, mudanças em arquivos e registros de atividade.** Segundo a [página sobre](https://pibot.space/en/about/), agentes de código instalados, como Claude Code e Codex, podem entrar como bots, e as ferramentas seguem regras de permissão com cartões de aprovação que também aparecem em um celular pareado.',
          'O site descreve quatro partes: o app de desktop, que funciona sozinho depois de configurar um modelo; um celular Android ou iPhone para iniciar tarefas e cuidar das aprovações; um Runner que executa comandos em outra máquina; e um host sempre ligado para um servidor Linux, Raspberry Pi ou NAS. Uma extensão de navegador deixa os bots trabalharem no seu próprio navegador. O site não diz quem faz o PiBot.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O PiBot é um download gratuito para desktop e Android no site e no GitHub; o app de iPhone é um beta no TestFlight.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'macOS',
            'Como obter': '[Baixar o PiBot](https://pibot.space/en/download/), DMG para Apple Silicon ou Intel, notarizado pela Apple segundo o site',
          },
          {
            'Opção': 'Windows',
            'Como obter': '[Baixar o PiBot](https://pibot.space/en/download/), instalador EXE',
          },
          {
            'Opção': 'Linux',
            'Como obter': '[Baixar o PiBot](https://pibot.space/en/download/), AppImage (x64) ou .deb (amd64)',
          },
          {
            'Opção': 'Android',
            'Como obter': '[Baixar o PiBot](https://pibot.space/en/download/), instalador APK',
          },
          {
            'Opção': 'iPhone',
            'Como obter': '[Baixar o PiBot](https://pibot.space/en/download/), beta público via TestFlight',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[pibotspace/PiBot](https://github.com/pibotspace/PiBot), Apache-2.0',
          },
          {
            'Opção': 'Runner e host',
            'Como obter': '[Baixar o PiBot](https://pibot.space/en/download/), instaladores do runner e arquivos do host residente Linux',
          },
        ],
        note: 'A versão mais recente é a [0.3.0](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0), publicada em 18 de dezembro de 2026. A [política de privacidade](https://pibot.space/en/privacy/) foi atualizada pela última vez em 19 de novembro de 2026.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**O PiBot exige um sistema de desktop compatível e um modelo para conectar; as fontes não indicam hardware mínimo.**',
        ],
        columns: [
          'Item',
          'Segundo as fontes',
        ],
        rows: [
          {
            Item: 'Desktop',
            'Segundo as fontes': 'macOS (Apple Silicon ou Intel), Windows ou Linux (AppImage x64 ou .deb amd64)',
          },
          {
            Item: 'Modelos',
            'Segundo as fontes': 'Ollama local, OpenRouter ou suas próprias chaves de API',
          },
          {
            Item: 'Celular',
            'Segundo as fontes': 'APK Android ou beta de iPhone no TestFlight, pareado com o app de desktop',
          },
          {
            Item: 'Comandos no Windows',
            'Segundo as fontes': 'Início: sem isolamento, cada um confirmado; notas de versão: WSL2 ou sandbox do Windows',
          },
          {
            Item: 'Host sempre ligado',
            'Segundo as fontes': 'Dispositivo Linux de 64 bits, x64 ou ARM64, como NAS ou Raspberry Pi',
          },
          {
            Item: 'Internet',
            'Segundo as fontes': 'Para modelos na nuvem, plugins, atualizações e o relay; não é preciso só com Ollama',
          },
        ],
        note: 'Os requisitos de hardware dependem do modelo local escolhido; as fontes não indicam mínimo para o PiBot em si.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item vem do site ou do README; nenhum foi testado aqui.**',
        ],
        items: [
          '**Equipes de bots.** Bots nomeados trabalham em chats privados ou planos de grupo e passam tarefas entre si; você acompanha progresso, entregas, mudanças em arquivos e registros de atividade.',
          '**Agentes de código como bots.** Claude Code, Codex, Cursor e OpenCode podem entrar e rodam no sandbox do PiBot sob os mesmos cartões de aprovação, segundo as notas de versão.',
          '**Celular e runner.** Pareie um Android ou iPhone para iniciar tarefas e aprovar ações; um Runner executa comandos em outra máquina e devolve a saída, não a pasta.',
          '**Aprovações e auditoria.** Cada chamada de ferramenta passa por um mecanismo de políticas; aprovações, comandos e tudo que sai são registrados, e enviar, gastar e apagar permanentemente sempre perguntam.',
          '**Modelos.** Modelos locais via Ollama, OpenRouter ou suas próprias chaves; um provedor online recebe o contexto de que a solicitação precisa.',
          '**Extensão de navegador.** Extensões para Chrome, Edge, Brave e Firefox deixam os bots trabalharem em um grupo de abas dedicado e perguntam antes de enviar um formulário.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a [política de privacidade](https://pibot.space/en/privacy/), o cérebro do PiBot roda no seu computador e conversas, configurações, memórias e registros de atividade ficam, por padrão, nos seus dispositivos.** Celulares e runners usam conexões criptografadas de ponta a ponta, e o relay oficial só repassa dados criptografados. Com um modelo local as solicitações podem ficar no seu computador; um modelo na nuvem ou um serviço conectado recebe o conteúdo necessário.',
          'A mesma política diz que cliques de download do site, verificações de atualização do app e o relay guardam contagens agregadas por data, versão, plataforma ou tipo de dispositivo, sem endereços IP nem identificadores entre cliques nas estatísticas de download. O README descreve o PiBot como sem telemetria. O plugin do Gmail usa um serviço de autorização que trata brevemente o código de autorização do Google e não guarda tokens.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do criador, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede do app. A política e os termos não citam empresa, endereço nem país.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Pessoas que querem vários bots de IA no próprio computador**, com aprovações que dá para resolver pelo celular.',
          '**Desenvolvedores que usam Claude Code ou Codex** e querem os dois em um grupo com outros bots.',
          '**Usuários de Ollama** que querem uma equipe de bots capaz de manter as solicitações de modelo na máquina.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade dos bots e velocidade.** Os vídeos do site são gravações do criador; a PromptQuorum não rodou nenhum bot.',
          '**Sandbox e aprovações.** O sandbox no macOS e no Linux e o comportamento no Windows são descrição do criador, e a página inicial e as notas de versão divergem sobre o Windows; nada foi conferido no app.',
          '**Telemetria.** A afirmação do README de que não há telemetria e as contagens agregadas da política não foram checadas inspecionando o tráfego.',
          '**Termos dos provedores.** As notas de versão citam um login com um plano do ChatGPT e agentes como Claude Code e Codex; não se verificou se esse uso se encaixa nos termos de cada provedor.',
          '**Criador e local.** Não há criador nem país citados, então nenhum país é atribuído.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Ferramenta',
          'O que é',
          'Escolha quando',
        ],
        rows: [
          {
            Ferramenta: '[OpenClaw](/pt/power-local-llm/openclaw-review)',
            'O que é': 'Agente pessoal de código aberto que funciona por apps de chat',
            'Escolha quando': 'você quer um assistente acessível por apps de mensagens',
          },
          {
            Ferramenta: '[Goose](/pt/power-local-llm/goose-review)',
            'O que é': 'Agente de código aberto com extensões que trabalha no seu computador',
            'Escolha quando': 'você quer um agente com suporte a extensões',
          },
          {
            Ferramenta: '[MindRoom](/pt/power-local-llm/mindroom-review)',
            'O que é': 'Agentes de código aberto que vivem em salas de chat com memória compartilhada',
            'Escolha quando': 'você quer agentes dentro de um sistema de chat',
          },
        ],
        note: 'Confira preço, licença e plataformas atuais na página de cada projeto; nenhuma destas ferramentas foi testada contra o PiBot.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O PiBot é grátis?',
            a: 'O app é de código aberto sob Apache-2.0 e as fontes não indicam preço nem plano pago. Você paga seu próprio provedor de modelos se usar um modelo na nuvem, ou usa modelos locais do Ollama.',
          },
          {
            q: 'Funciona offline?',
            a: 'Segundo a página sobre, no desktop você pode usar um modelo local via Ollama, então as solicitações de modelo podem ficar no seu computador. Modelos na nuvem, plugins e o relay precisam de internet.',
          },
          {
            q: 'Os comandos rodam em um sandbox?',
            a: 'No macOS e no Linux sim, segundo o site. No Windows a página inicial diz que os comandos não são isolados e cada um é confirmado, enquanto as notas da versão 0.3.0 dizem que rodam em WSL2 ou em um sandbox do Windows; confira as páginas atuais antes de confiar em uma ou outra.',
          },
          {
            q: 'Quem faz o PiBot?',
            a: 'Nem o site nem o repositório citam empresa ou pessoa; a política de privacidade remete ao rastreador de issues do site para contato. A PromptQuorum não conseguiu estabelecer o país do criador.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O PiBot é uma equipe de bots recente, com atualizações ativas e de código aberto para o seu próprio computador, com suporte a Ollama, aprovações no celular, instaladores de Mac notarizados e registro de atividade. Em contrapartida, o criador não é nomeado, as páginas do site se contradizem sobre o isolamento de comandos no Windows, o app de iPhone é um beta, os termos dizem que a versão ainda está em desenvolvimento e a PromptQuorum não testou nada. Serve a usuários técnicos que aprovarão cada etapa arriscada; quem precisa de responsabilidade documentada deve esperar testes independentes.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do PiBot](https://pibot.space/en/), página inicial, página sobre e página de download, lidas em 25 de dezembro de 2026.',
          '[Política de privacidade do PiBot](https://pibot.space/en/privacy/), atualizada em 19 de novembro de 2026, e [termos](https://pibot.space/en/terms/).',
          '[Página de versões do PiBot](https://pibot.space/en/releases/), notas de versão até a versão 0.3.0.',
          '[Repositório do PiBot](https://github.com/pibotspace/PiBot), README e versões.',
          '[Versão 0.3.0](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0), 18 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Análise do OpenClaw](/pt/power-local-llm/openclaw-review), um agente pessoal para apps de chat.',
          '[Análise do Goose](/pt/power-local-llm/goose-review), um agente de código aberto com extensões.',
          '[Análise do MindRoom](/pt/power-local-llm/mindroom-review), agentes em salas de chat.',
          '[Diretório de software de IA local](/pt/directory), mais ferramentas de IA local.',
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
    title: 'PiBot: فريق بوتات ذكاء اصطناعي مفتوح المصدر وعزل Windows غير واضح',
    seoTitle: 'PiBot: فريق بوتات ذكاء اصطناعي مفتوح وعزل Windows غير واضح',
    intro: 'PiBot (Pi Bot) تطبيق مكتبي مجاني ومفتوح المصدر تعمل فيه عدة بوتات ذكاء اصطناعي مسمّاة على حاسوبك، وتمرّر المهام بينها في محادثات جماعية، وتطلب موافقتك على هاتف مقترن. يصفه [الموقع الرسمي](https://pibot.space/en/) دون ذكر شركة أو صانع. وفق الموقع تُنفَّذ الأوامر داخل صندوق عزل على macOS وLinux، لكن صفحاته تتعارض بشأن Windows: تقول الصفحة الرئيسية إن الأوامر هناك غير معزولة، بينما تصف ملاحظات الإصدار عزلًا عبر WSL2 أو صندوق عزل Windows. تستند هذه المراجعة إلى الموقع والمستودع كما قُرئا في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق PiBot ولم تختبره.',
    metaDescription: 'PiBot تطبيق مجاني مفتوح المصدر تعمل فيه عدة بوتات ذكاء اصطناعي على حاسوبك، مع Ollama وموافقات الهاتف. صفحاته تتعارض بشأن عزل Windows.',
    twitterDescription: 'PiBot فريق بوتات مجاني ومفتوح المصدر لحاسوبك، مع Ollama وموافقات الهاتف. صفحاته تتعارض بشأن عزل الأوامر على Windows.',
    audience: 'من يريد تشغيل عدة بوتات ذكاء اصطناعي على حاسوبه ويحتاج إلى معرفة المتطلبات وسؤال صندوق عزل Windows والبيانات التي تغادر الجهاز.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة PiBot',
    targetKeywords: [
      'pibot',
      'pi bot',
      'مراجعة pibot',
      'مساعد ذكاء اصطناعي متعدد البوتات',
      'فريق وكلاء ذكاء اصطناعي محلي',
      'pibot ollama',
      'وكيل ذكاء اصطناعي موافقة الهاتف',
    ],
    current_models_mentioned: [
      'Ollama',
      'Claude Code',
      'Codex',
    ],
    current_hardware_mentioned: [
      'Ollama',
    ],
    leadAnswerBlock: '**PiBot تطبيق مكتبي مجاني ومفتوح المصدر لأنظمة macOS وWindows وLinux، تعمل فيه عدة بوتات ذكاء اصطناعي مسمّاة على حاسوبك، ويمكن أن تضم Claude Code أو Codex، وتطلب الموافقة على هاتف مقترن؛ ويعمل مع نماذج Ollama المحلية أو مفاتيح مزوّدك الخاصة.** **صفحاته تتعارض بشأن Windows: تقول الصفحة الرئيسية إن الأوامر هناك غير معزولة وتُؤكَّد واحدًا واحدًا، بينما تصف ملاحظات الإصدار صندوق عزل WSL2 أو Windows.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل PiBot محليًا وهل يجمع بيانات؟',
        answer: 'وفق الصانع يعمل جوهر التطبيق على حاسوبك وتُحفظ المحادثات والذاكرة والإعدادات على أجهزتك. تذهب الطلبات إلى مزوّد النموذج الذي تختاره ما لم تستخدم Ollama؛ ووفق سياسة الخصوصية تحتفظ عمليات التحقق من التحديثات والمرحّل الرسمي بأعداد مجمّعة.',
        bullets: [
          'تطبيقات مكتبية لأنظمة macOS وWindows وLinux، وتطبيق Android، ومشغّل، ونسخة iPhone تجريبية عبر TestFlight.',
          'التطبيق مجاني بترخيص Apache-2.0؛ وتدفع لمزوّد النماذج الخاص بك إن استخدمت نموذجًا سحابيًا.',
          'تقول الصفحة الرئيسية إن الإصدار الحالي لا يزال قيد التطوير والاختبار.',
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
        label: 'قبل تثبيت PiBot',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو PiBot؟',
        anchor: 'what-is-pibot',
      },
      {
        label: 'الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'الميزات المؤكدة من المصادر',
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
            text: 'PiBot تطبيق مكتبي مجاني ومفتوح المصدر تتعامل فيه بوتات ذكاء اصطناعي مسمّاة مع ملفاتك وأوامرك وتمرّر العمل بينها وتنتظر موافقتك في الخطوات الخطرة.',
          },
          {
            type: 'plain-terms',
            text: 'تضبط نموذجًا وتنشئ بوتات وتكلّفها بمهام في محادثات أو خطط جماعية، ثم توافق على الإجراءات الحساسة أو ترفضها من سطح المكتب أو من هاتف مقترن.',
          },
        ],
        items: [
          'الصيانة: [صدر](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0) الإصدار 0.3.0 في 18 ديسمبر 2026 وسُجّلت التزامات في المستودع في 22 ديسمبر 2026، فلا ينطبق تحذير المشروع المهجور.',
          'الوكلاء: وفق ملاحظات الإصدار يمكن لـ Claude Code وCodex وCursor وOpenCode الانضمام كبوتات؛ والنماذج إما Ollama المحلي أو مفاتيحك.',
          'الترخيص: Apache-2.0.',
          'الصانع: لا يذكر الموقع شركة ولا شخصًا ولا يحدد دولة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'كل ما يلي مصدره موقع PiBot ومستودعه. لم تشغّل PromptQuorum تطبيق PiBot، لذلك لم تُقيَّم جودة البوتات ولا سرعتها ولا سهولة استخدامها.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت PiBot',
        content: [
          '**تحقق من كيفية عزل الأوامر على نظامك وانتبه إلى أنه في طور تجريبي قبل منح البوتات وصولًا إلى ملفات حقيقية.**',
        ],
        items: [
          'ما تبرزه الصفحة الرئيسية أقل: تقول إن الأوامر تعمل داخل صندوق عزل على macOS وLinux، أما على Windows فهي غير معزولة وتُؤكَّد واحدًا واحدًا؛ في المقابل تقول [ملاحظات الإصدار](https://pibot.space/en/releases/) للإصدار 0.3.0 إنها تعمل على Windows داخل WSL2 أو صندوق عزل Windows؛ وتضيف [الشروط](https://pibot.space/en/terms/) أن الإصدار الحالي لا يزال قيد التطوير والاختبار.',
          'قيد: تطبيق iPhone نسخة تجريبية عامة على TestFlight، وتقول [صفحة التنزيل](https://pibot.space/en/download/) إن مثبّتات سطح المكتب موثّقة لدى Apple.',
          'تنبيه: تقرأ البوتات الملفات في المجلدات التي تسمح بها وترسل السياق اللازم إلى مزوّد النموذج الذي تختاره؛ استخدم Ollama إن أردت بقاء المطالبات على الجهاز.',
          'البدائل: [OpenClaw](/ar/power-local-llm/openclaw-review) أو [Goose](/ar/power-local-llm/goose-review) أو [MindRoom](/ar/power-local-llm/mindroom-review)، وتجد المقارنة أدناه.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق PiBot ولم تختبره.',
      },
      overview: {
        id: 'what-is-pibot',
        title: 'ما هو PiBot؟',
        content: [
          '**PiBot تطبيق متعدد الوكلاء يميل إلى العمل المحلي: تنشئ بوتات مسمّاة وتكلّفها بالعمل في محادثات خاصة أو خطط جماعية وتتابع التقدم والمخرجات وتغييرات الملفات وسجلات النشاط.** وفق [صفحة نبذة](https://pibot.space/en/about/) يمكن لوكلاء البرمجة المثبّتين مثل Claude Code وCodex الانضمام كبوتات، وتتبع الأدوات قواعد أذونات وتظهر بطاقات الموافقة أيضًا على هاتف مقترن.',
          'يصف الموقع أربعة أجزاء: تطبيق سطح المكتب الذي يعمل وحده بعد ضبط نموذج؛ وهاتف Android أو iPhone لبدء المهام وإدارة الموافقات؛ ومشغّل ينفّذ الأوامر على جهاز آخر؛ ومضيف دائم التشغيل لخادم Linux أو Raspberry Pi أو NAS. وتتيح إضافة المتصفح للبوتات العمل في متصفحك. ولا يذكر الموقع من يصنع PiBot.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول عليه',
        content: [
          '**يتوفر PiBot للتنزيل مجانًا لسطح المكتب وAndroid من موقعه ومن GitHub؛ وتطبيق iPhone نسخة تجريبية على TestFlight.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'macOS',
            'طريقة الحصول': '[تنزيل PiBot](https://pibot.space/en/download/)، ملف DMG لمعالجات Apple أو Intel، وفق الموقع موثّق لدى Apple',
          },
          {
            'الخيار': 'Windows',
            'طريقة الحصول': '[تنزيل PiBot](https://pibot.space/en/download/)، مثبّت EXE',
          },
          {
            'الخيار': 'Linux',
            'طريقة الحصول': '[تنزيل PiBot](https://pibot.space/en/download/)، AppImage (x64) أو .deb (amd64)',
          },
          {
            'الخيار': 'Android',
            'طريقة الحصول': '[تنزيل PiBot](https://pibot.space/en/download/)، مثبّت APK',
          },
          {
            'الخيار': 'iPhone',
            'طريقة الحصول': '[تنزيل PiBot](https://pibot.space/en/download/)، نسخة تجريبية عامة عبر TestFlight',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[pibotspace/PiBot](https://github.com/pibotspace/PiBot)، Apache-2.0',
          },
          {
            'الخيار': 'المشغّل والمضيف',
            'طريقة الحصول': '[تنزيل PiBot](https://pibot.space/en/download/)، مثبّتات المشغّل وأرشيفات مضيف Linux المقيم',
          },
        ],
        note: 'أحدث إصدار هو [0.3.0](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0) الذي نُشر في 18 ديسمبر 2026. وآخر تحديث لـ[سياسة الخصوصية](https://pibot.space/en/privacy/) كان في 19 نوفمبر 2026.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**يتطلب PiBot نظام سطح مكتب مدعومًا ونموذجًا للربط؛ ولا تذكر المصادر حدًّا أدنى للعتاد.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'سطح المكتب',
            'ما تقوله المصادر': 'macOS (Apple أو Intel) أو Windows أو Linux (AppImage x64 أو .deb amd64)',
          },
          {
            'البند': 'النماذج',
            'ما تقوله المصادر': 'Ollama محلي أو OpenRouter أو مفاتيح API الخاصة بك',
          },
          {
            'البند': 'الهاتف',
            'ما تقوله المصادر': 'APK لـ Android أو نسخة iPhone التجريبية عبر TestFlight، مقترن بتطبيق سطح المكتب',
          },
          {
            'البند': 'أوامر Windows',
            'ما تقوله المصادر': 'الصفحة الرئيسية: بلا عزل وكل أمر يُؤكَّد؛ ملاحظات الإصدار: WSL2 أو صندوق عزل Windows',
          },
          {
            'البند': 'المضيف الدائم',
            'ما تقوله المصادر': 'جهاز Linux بنظام 64 بت، x64 أو ARM64، مثل NAS أو Raspberry Pi',
          },
          {
            'البند': 'الإنترنت',
            'ما تقوله المصادر': 'للنماذج السحابية والإضافات والتحديثات والمرحّل؛ غير لازم مع Ollama وحده',
          },
        ],
        note: 'يعتمد العتاد المطلوب على النموذج المحلي الذي تختاره؛ ولا تذكر المصادر حدًّا أدنى لـ PiBot نفسه.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات المؤكدة من المصادر',
        content: [
          '**كل بند مصدره الموقع أو ملف README؛ ولم يُختبر أي منها هنا.**',
        ],
        items: [
          '**فرق البوتات.** تعمل بوتات مسمّاة في محادثات خاصة أو خطط جماعية وتمرّر المهام بينها؛ وتتابع التقدم والمخرجات وتغييرات الملفات وسجلات النشاط.',
          '**وكلاء البرمجة كبوتات.** وفق ملاحظات الإصدار يمكن لـ Claude Code وCodex وCursor وOpenCode الانضمام والعمل داخل صندوق عزل PiBot بنفس بطاقات الموافقة.',
          '**الهاتف والمشغّل.** اقرن هاتف Android أو iPhone لبدء المهام والموافقة على الإجراءات؛ وينفّذ المشغّل الأوامر على جهاز آخر ويعيد المخرجات لا المجلد.',
          '**الموافقات والتدقيق.** تمر كل أداة عبر محرك سياسات؛ وتُسجَّل الموافقات والأوامر وكل ما يخرج، ويطلب الإرسال والإنفاق والحذف النهائي تأكيدًا دائمًا.',
          '**النماذج.** نماذج محلية عبر Ollama أو OpenRouter أو مفاتيحك؛ ويتلقى المزوّد عبر الإنترنت السياق الذي يحتاجه الطلب.',
          '**إضافة المتصفح.** تتيح إضافات Chrome وEdge وBrave وFirefox للبوتات العمل في مجموعة علامات تبويب مخصصة وتسأل قبل إرسال أي نموذج.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**وفق [سياسة الخصوصية](https://pibot.space/en/privacy/) يعمل جوهر PiBot على حاسوبك وتُخزَّن المحادثات والإعدادات والذاكرة وسجلات النشاط افتراضيًا على أجهزتك.** تستخدم الهواتف والمشغّلات اتصالات مشفّرة من طرف إلى طرف ولا يمرّر المرحّل الرسمي سوى بيانات مشفّرة. مع نموذج محلي يمكن أن تبقى الطلبات على حاسوبك؛ أما النموذج السحابي أو الخدمة المتصلة فيتلقى المحتوى اللازم.',
          'وتقول السياسة نفسها إن نقرات التنزيل من الموقع وعمليات التحقق من التحديثات في التطبيق والمرحّل تحتفظ بأعداد مجمّعة حسب التاريخ أو الإصدار أو المنصة أو نوع الجهاز، دون عناوين IP أو معرّفات تربط النقرات في إحصاءات التنزيل. ويصف ملف README التطبيق بأنه بلا قياس عن بعد. وتستخدم إضافة Gmail خدمة تفويض تعالج رمز تفويض Google لحظيًا ولا تحتفظ بالرموز.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه ادعاءات من الصانع لا نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة للتطبيق. ولا تذكر السياسة والشروط شركة أو عنوانًا أو دولة.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**من يريد عدة بوتات ذكاء اصطناعي على حاسوبه**، مع موافقات يمكن إدارتها من الهاتف.',
          '**المطورون الذين يستخدمون Claude Code أو Codex** ويريدونهما في مجموعة مع بوتات أخرى.',
          '**مستخدمو Ollama** الذين يريدون فريق بوتات يبقي طلبات النموذج على الجهاز.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة البوتات وسرعتها.** مقاطع الفيديو في الموقع تسجيلات من الصانع؛ ولم تشغّل PromptQuorum أي بوت.',
          '**صندوق العزل والموافقات.** صندوق العزل على macOS وLinux وسلوك Windows وصف من الصانع، وتختلف الصفحة الرئيسية وملاحظات الإصدار بشأن Windows؛ ولم يُتحقق من شيء في التطبيق.',
          '**القياس عن بعد.** لم يُتحقق من ادعاء README بعدم وجود قياس عن بعد ولا من الأعداد المجمّعة في السياسة بفحص الحركة.',
          '**شروط المزوّدين.** تذكر ملاحظات الإصدار تسجيل الدخول بخطة ChatGPT ووكلاء مثل Claude Code وCodex؛ ولم يُتحقق من توافق هذا الاستخدام مع شروط كل مزوّد.',
          '**الصانع والموقع.** لا يُذكر صانع ولا دولة، لذلك لا تُنسب دولة.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'الأداة',
          'ما هي',
          'اخترها عندما',
        ],
        rows: [
          {
            'الأداة': '[OpenClaw](/ar/power-local-llm/openclaw-review)',
            'ما هي': 'وكيل شخصي مفتوح المصدر يعمل عبر تطبيقات المحادثة',
            'اخترها عندما': 'تريد مساعدًا يمكن الوصول إليه من تطبيقات المراسلة',
          },
          {
            'الأداة': '[Goose](/ar/power-local-llm/goose-review)',
            'ما هي': 'وكيل مفتوح المصدر يدعم الإضافات ويعمل على حاسوبك',
            'اخترها عندما': 'تريد وكيلًا يدعم الإضافات',
          },
          {
            'الأداة': '[MindRoom](/ar/power-local-llm/mindroom-review)',
            'ما هي': 'وكلاء مفتوحو المصدر يعيشون في غرف محادثة بذاكرة مشتركة',
            'اخترها عندما': 'تريد وكلاء داخل نظام محادثة',
          },
        ],
        note: 'راجع السعر والترخيص والمنصات الحالية في صفحة كل مشروع؛ ولم تُختبر هذه الأدوات مقابل PiBot.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل PiBot مجاني؟',
            a: 'التطبيق مفتوح المصدر بترخيص Apache-2.0 ولا تذكر المصادر سعرًا أو خطة مدفوعة. تدفع لمزوّد النماذج الخاص بك إن استخدمت نموذجًا سحابيًا، أو تستخدم نماذج Ollama المحلية.',
          },
          {
            q: 'هل يعمل دون اتصال؟',
            a: 'وفق صفحة نبذة يمكنك استخدام نموذج محلي عبر Ollama على سطح المكتب، فيمكن أن تبقى طلبات النموذج على حاسوبك. أما النماذج السحابية والإضافات والمرحّل فتحتاج إلى الإنترنت.',
          },
          {
            q: 'هل تعمل الأوامر داخل صندوق عزل؟',
            a: 'على macOS وLinux نعم وفق الموقع. أما على Windows فتقول الصفحة الرئيسية إن الأوامر غير معزولة وتُؤكَّد واحدًا واحدًا، بينما تقول ملاحظات الإصدار 0.3.0 إنها تعمل داخل WSL2 أو صندوق عزل Windows؛ راجع الصفحات الحالية قبل الاعتماد على أي منهما.',
          },
          {
            q: 'من يصنع PiBot؟',
            a: 'لا يذكر الموقع ولا المستودع شركة أو شخصًا؛ وتحيل سياسة الخصوصية إلى متتبّع المشكلات في الموقع للتواصل. ولم تتمكن PromptQuorum من تحديد دولة الصانع.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'PiBot فريق بوتات مفتوح المصدر حديث ويُحدَّث بنشاط لحاسوبك، مع دعم Ollama وموافقات الهاتف ومثبّتات Mac موثّقة وسجل نشاط. في المقابل الصانع غير مسمّى، وتتعارض صفحات الموقع بشأن عزل الأوامر على Windows، وتطبيق iPhone تجريبي، وتقول الشروط إن الإصدار لا يزال قيد التطوير، ولم تختبر PromptQuorum شيئًا. يناسب المستخدمين التقنيين الذين سيوافقون على كل خطوة خطرة؛ ومن يحتاج إلى مساءلة موثّقة فعليه انتظار اختبارات مستقلة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع PiBot](https://pibot.space/en/) والصفحة الرئيسية وصفحة نبذة وصفحة التنزيل، قُرئت في 25 ديسمبر 2026.',
          '[سياسة خصوصية PiBot](https://pibot.space/en/privacy/) (حُدّثت في 19 نوفمبر 2026) و[الشروط](https://pibot.space/en/terms/).',
          '[صفحة إصدارات PiBot](https://pibot.space/en/releases/)، ملاحظات الإصدار حتى الإصدار 0.3.0.',
          '[مستودع PiBot](https://github.com/pibotspace/PiBot)، ملف README والإصدارات.',
          '[الإصدار 0.3.0](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0)، 18 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review)، وكيل شخصي لتطبيقات المراسلة.',
          '[مراجعة Goose](/ar/power-local-llm/goose-review)، وكيل مفتوح المصدر يدعم الإضافات.',
          '[مراجعة MindRoom](/ar/power-local-llm/mindroom-review)، وكلاء في غرف المحادثة.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)، مزيد من أدوات الذكاء الاصطناعي المحلي.',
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
    title: 'PiBot：开源AI机器人团队，Windows隔离说法不一',
    seoTitle: 'PiBot：开源AI机器人团队，Windows隔离不明',
    intro: 'PiBot（Pi Bot）是一款免费的开源桌面应用：多个命名的AI机器人在你的电脑上工作，在群聊中交接任务，并在配对的手机上请求你的批准。它在[官方网站](https://pibot.space/cn/)上有介绍，但网站没有写明公司或作者。据网站称，命令在macOS和Linux上于沙盒中运行，但关于Windows各页面说法不一：首页称Windows上命令不隔离，版本说明则描述通过WSL2或Windows沙盒隔离。本评测基于2026年12月25日阅读的网站和代码仓库；PromptQuorum没有安装或测试PiBot。',
    metaDescription: 'PiBot是免费的开源应用，多个AI机器人在你的电脑上协同工作，支持本地Ollama模型和手机审批。关于Windows上的命令隔离，网站各页面说法不一，需自行核实。',
    twitterDescription: 'PiBot是免费的开源电脑机器人团队，支持Ollama和手机审批。关于Windows上的命令隔离，其各页面说法不一。',
    audience: '想在自己的电脑上运行多个AI机器人，并需要了解系统要求、Windows沙盒疑问以及哪些数据会离开本机的读者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PiBot 评测',
    targetKeywords: [
      'pibot',
      'pi bot',
      'pibot 评测',
      '多机器人 AI 助手',
      '本地 AI 智能体团队',
      'pibot ollama',
      '手机审批 AI 智能体',
    ],
    current_models_mentioned: [
      'Ollama',
      'Claude Code',
      'Codex',
    ],
    current_hardware_mentioned: [
      'Ollama',
    ],
    leadAnswerBlock: '**PiBot是适用于macOS、Windows和Linux的免费开源桌面应用，多个命名的AI机器人在你的电脑上工作，可以包含Claude Code或Codex，并在配对的手机上请求批准；它可使用本地Ollama模型或你自己的服务商密钥。** **关于Windows各页面说法不一：首页称Windows上命令不隔离、需逐条确认，版本说明则描述WSL2或Windows沙盒。**',
    quickAnswerTop: {
      zh: {
        question: 'PiBot在本地运行吗，会收集数据吗？',
        answer: '据开发者称，核心在你的电脑上运行，聊天、记忆和设置保存在你的设备上。除非使用Ollama，请求会发送给所选的模型服务商；据隐私政策，更新检查和官方中继会保存汇总计数。',
        bullets: [
          '提供macOS、Windows和Linux桌面应用、Android应用、Runner，以及TestFlight上的iPhone测试版。',
          '应用采用Apache-2.0，免费；若使用云端模型，需向自己的服务商付费。',
          '首页称当前版本仍在开发和测试中。',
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
        label: '安装PiBot之前',
        anchor: 'before-you-install',
      },
      {
        label: 'PiBot是什么？',
        anchor: 'what-is-pibot',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '系统要求',
        anchor: 'requirements',
      },
      {
        label: '资料证实的功能',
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
        label: '未能核实的内容',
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
        label: '延伸阅读',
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
            text: 'PiBot是一款免费的开源桌面应用，命名的AI机器人处理你的文件和命令、相互交接工作，并在高风险步骤前等待你的批准。',
          },
          {
            type: 'plain-terms',
            text: '你配置模型、创建机器人，在聊天或群组计划中给它们分配任务，然后在桌面或配对的手机上批准或拒绝敏感操作。',
          },
        ],
        items: [
          '维护情况：0.3.0版于2026年12月18日[发布](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0)，仓库在2026年12月22日有提交，因此不适用项目停更警告。',
          '智能体：据版本说明，Claude Code、Codex、Cursor和OpenCode可作为机器人加入；模型可以是本地Ollama或你自己的密钥。',
          '许可证：Apache-2.0。',
          '开发者：网站没有写明公司或个人，也没有给出国家。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以下内容均来自PiBot的网站和仓库。PromptQuorum没有运行PiBot，因此机器人质量、速度和易用性均未评估。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装PiBot之前',
        content: [
          '**在让机器人访问真实文件之前，请先确认命令在你的系统上如何隔离，并留意其测试版状态。**',
        ],
        items: [
          '首页不太突出的内容：它称macOS和Linux上命令在沙盒中运行，而Windows上不隔离、需逐条确认；但0.3.0的[版本说明](https://pibot.space/cn/releases/)称Windows上它们在WSL2或Windows沙盒中运行；[条款](https://pibot.space/cn/terms/)补充说当前版本仍在开发和测试中。',
          '限制：iPhone应用是TestFlight上的公开测试版，[下载页面](https://pibot.space/cn/download/)称桌面安装包已通过Apple公证。',
          '注意：机器人会读取你允许的文件夹中的文件，并把所需上下文发送给所选模型服务商；若希望提示词留在本机，请使用Ollama。',
          '替代方案：[OpenClaw](/zh/power-local-llm/openclaw-review)、[Goose](/zh/power-local-llm/goose-review)或[MindRoom](/zh/power-local-llm/mindroom-review)，下文有对比。',
        ],
        note: '2026年12月25日阅读；PromptQuorum没有安装或测试PiBot。',
      },
      overview: {
        id: 'what-is-pibot',
        title: 'PiBot是什么？',
        content: [
          '**PiBot是一款以本地为主的多智能体应用：你创建命名的机器人，在私聊或群组计划中分配工作，并跟踪进度、交付物、文件改动和活动日志。** 据[关于页面](https://pibot.space/cn/about/)，已安装的编程智能体（如Claude Code和Codex）可作为机器人加入，工具遵循权限规则，批准卡片也会出现在配对的手机上。',
          '网站描述了四个部分：配置模型后即可独立运行的桌面应用；用于发起任务和处理批准的Android或iPhone手机；在另一台机器上执行命令的Runner；以及面向Linux服务器、Raspberry Pi或NAS的常驻主机。浏览器扩展让机器人在你自己的浏览器中工作。网站没有说明PiBot由谁制作。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**PiBot可从其网站和GitHub免费下载桌面版和Android版；iPhone版是TestFlight测试版。**',
        ],
        columns: [
          '项目',
          '获取途径',
        ],
        rows: [
          {
            '项目': 'macOS',
            '获取途径': '[下载PiBot](https://pibot.space/cn/download/)，适用于Apple芯片或Intel的DMG，据网站称已通过Apple公证',
          },
          {
            '项目': 'Windows',
            '获取途径': '[下载PiBot](https://pibot.space/cn/download/)，EXE安装程序',
          },
          {
            '项目': 'Linux',
            '获取途径': '[下载PiBot](https://pibot.space/cn/download/)，AppImage（x64）或.deb（amd64）',
          },
          {
            '项目': 'Android',
            '获取途径': '[下载PiBot](https://pibot.space/cn/download/)，APK安装包',
          },
          {
            '项目': 'iPhone',
            '获取途径': '[下载PiBot](https://pibot.space/cn/download/)，通过TestFlight的公开测试版',
          },
          {
            '项目': '源代码',
            '获取途径': '[pibotspace/PiBot](https://github.com/pibotspace/PiBot)，Apache-2.0',
          },
          {
            '项目': 'Runner和主机',
            '获取途径': '[下载PiBot](https://pibot.space/cn/download/)，Runner安装包和Linux常驻主机压缩包',
          },
        ],
        note: '最新版本为2026年12月18日发布的[0.3.0](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0)。[隐私政策](https://pibot.space/cn/privacy/)最后更新于2026年11月19日。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求',
        content: [
          '**PiBot需要受支持的桌面系统和要连接的模型；资料未给出最低硬件要求。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': '桌面',
            '来源说明': 'macOS（Apple芯片或Intel）、Windows或Linux（AppImage x64或.deb amd64）',
          },
          {
            '项目': '模型',
            '来源说明': '本地Ollama、OpenRouter或你自己的API密钥',
          },
          {
            '项目': '手机',
            '来源说明': 'Android APK或iPhone TestFlight测试版，与桌面应用配对',
          },
          {
            '项目': 'Windows上的命令',
            '来源说明': '首页：不隔离、逐条确认；版本说明：WSL2或Windows沙盒',
          },
          {
            '项目': '常驻主机',
            '来源说明': '64位Linux设备，x64或ARM64，如NAS或Raspberry Pi',
          },
          {
            '项目': '互联网',
            '来源说明': '云端模型、插件、更新和中继需要；仅用Ollama时不需要',
          },
        ],
        note: '硬件需求取决于你选择的本地模型；资料未给出PiBot本身的最低要求。',
      },
      features: {
        id: 'key-features',
        title: '资料证实的功能',
        content: [
          '**每一项都来自网站或README；这里没有验证其中任何一项。**',
        ],
        items: [
          '**机器人团队。** 命名的机器人在私聊或群组计划中工作并相互交接任务；你可以跟踪进度、交付物、文件改动和活动日志。',
          '**作为机器人的编程智能体。** 据版本说明，Claude Code、Codex、Cursor和OpenCode可以加入，并在PiBot的沙盒中使用相同的批准卡片运行。',
          '**手机和Runner。** 配对Android或iPhone来发起任务并批准操作；Runner在另一台机器上执行命令，返回输出而不是文件夹。',
          '**批准与审计。** 每次工具调用都经过策略引擎；批准、命令和一切外发内容都会被记录，发送、花钱和永久删除始终需要确认。',
          '**模型。** 通过Ollama使用本地模型、OpenRouter或你自己的密钥；在线服务商会收到请求所需的上下文。',
          '**浏览器扩展。** Chrome、Edge、Brave和Firefox的扩展让机器人在专用标签组中工作，并在提交表单前询问。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据[隐私政策](https://pibot.space/cn/privacy/)，PiBot的核心在你的电脑上运行，对话、设置、记忆和活动日志默认保存在你的设备上。** 手机和Runner使用端到端加密连接，官方中继只转发加密数据。使用本地模型时请求可留在你的电脑上；云端模型或已连接的服务会收到所需内容。',
          '该政策还称，网站的下载点击、应用的更新检查和中继会按日期、版本、平台或设备类型保存汇总计数，下载统计中不含IP地址或跨点击的标识符。README称PiBot无遥测。Gmail插件使用一个授权服务，短暂处理Google授权码，不保存令牌。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发者的声明，不是审计结果。PromptQuorum没有检查该应用的网络流量。政策和条款没有写明公司、地址或国家。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**想在自己的电脑上运行多个AI机器人的人**，并可用手机处理批准。',
          '**使用Claude Code或Codex的开发者**，希望把它们与其他机器人放在同一个群组。',
          '**Ollama用户**，想要能把模型请求留在本机的机器人团队。',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: '未能核实的内容',
        items: [
          '**机器人质量和速度。** 网站视频是开发者的录制；PromptQuorum没有运行任何机器人。',
          '**沙盒和批准。** macOS和Linux上的沙盒以及Windows上的行为是开发者的描述，且首页和版本说明对Windows的说法不一致；没有在应用中验证任何内容。',
          '**遥测。** README称无遥测以及政策中的汇总计数，均未通过检查流量来核实。',
          '**服务商条款。** 版本说明提到使用ChatGPT套餐登录以及Claude Code、Codex等智能体；这种用法是否符合各服务商的条款，未经核实。',
          '**开发者和所在地。** 没有写明开发者或国家，因此不标注国家。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '工具',
          '定位',
          '适用场景',
        ],
        rows: [
          {
            '工具': '[OpenClaw](/zh/power-local-llm/openclaw-review)',
            '定位': '通过聊天应用运行的开源个人智能体',
            '适用场景': '你想要一个能通过消息应用联系的助手',
          },
          {
            '工具': '[Goose](/zh/power-local-llm/goose-review)',
            '定位': '在你电脑上工作、支持扩展的开源智能体',
            '适用场景': '你想要支持扩展的智能体',
          },
          {
            '工具': '[MindRoom](/zh/power-local-llm/mindroom-review)',
            '定位': '生活在聊天室里、共享记忆的开源智能体',
            '适用场景': '你想要聊天系统中的智能体',
          },
        ],
        note: '请在各项目页面核对当前的价格、许可证和平台；这些工具都没有与PiBot做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'PiBot免费吗？',
            a: '该应用采用Apache-2.0开源，资料中没有价格或付费方案。若使用云端模型，需向自己的模型服务商付费，或者使用本地Ollama模型。',
          },
          {
            q: '可以离线使用吗？',
            a: '据关于页面，你可以在桌面上通过Ollama使用本地模型，因此模型请求可以留在你的电脑上。云端模型、插件和中继需要互联网。',
          },
          {
            q: '命令是在沙盒中运行吗？',
            a: '据网站称，macOS和Linux上是。关于Windows，首页称命令不隔离、需逐条确认，而0.3.0版本说明称它们在WSL2或Windows沙盒中运行；请在依赖任何一种说法之前查看当前页面。',
          },
          {
            q: 'PiBot是谁做的？',
            a: '网站和仓库都没有写明公司或个人；隐私政策把联系方式指向网站的问题跟踪器。PromptQuorum无法确定开发者所在的国家。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'PiBot是一个较新、更新活跃的开源机器人团队，面向你自己的电脑，支持Ollama、手机审批、经公证的Mac安装包和活动日志。但开发者未具名，网站各页面对Windows命令隔离说法不一，iPhone应用是测试版，条款称当前版本仍在开发中，PromptQuorum也没有测试任何内容。它适合会逐条批准高风险步骤的技术用户；需要有文件可查的责任归属的人，应等待独立测试。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[PiBot网站](https://pibot.space/cn/)的首页、关于页面和下载页面，阅读于2026年12月25日。',
          '[PiBot隐私政策](https://pibot.space/cn/privacy/)（2026年11月19日更新）和[条款](https://pibot.space/cn/terms/)。',
          '[PiBot版本页面](https://pibot.space/cn/releases/)，截至0.3.0版的版本说明。',
          '[PiBot仓库](https://github.com/pibotspace/PiBot)的README和版本。',
          '[0.3.0版](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0)，2026年12月18日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[OpenClaw评测](/zh/power-local-llm/openclaw-review)，面向消息应用的个人智能体。',
          '[Goose评测](/zh/power-local-llm/goose-review)，支持扩展的开源智能体。',
          '[MindRoom评测](/zh/power-local-llm/mindroom-review)，聊天室中的智能体。',
          '[本地AI软件目录](/zh/directory)，更多本地AI工具。',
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
    title: 'PiBot: 오픈소스 AI 봇 팀, Windows 격리 불명확',
    seoTitle: 'PiBot: 무료 AI 봇 팀, Windows 격리 불명확',
    intro: 'PiBot(Pi Bot)은 이름이 있는 여러 AI 봇이 내 컴퓨터에서 일하고, 그룹 채팅에서 작업을 넘기며, 연결한 휴대폰에서 승인을 요청하는 무료 오픈소스 데스크톱 앱입니다. [공식 사이트](https://pibot.space/en/)에 설명이 있지만 회사나 제작자 이름은 나오지 않습니다. 사이트에 따르면 명령은 macOS와 Linux에서 샌드박스 안에서 실행되지만, Windows에 대해서는 페이지끼리 내용이 어긋납니다. 홈페이지는 Windows에서 명령이 격리되지 않는다고 하고, 릴리스 노트는 WSL2 또는 Windows 샌드박스 격리를 설명합니다. 이 리뷰는 2026년 12월 25일에 읽은 사이트와 저장소를 바탕으로 하며, PromptQuorum은 PiBot을 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'PiBot은 여러 AI 봇이 내 컴퓨터에서 일하는 무료 오픈소스 앱입니다. Ollama와 휴대폰 승인을 지원하며 Windows 격리에 대한 사이트 설명이 엇갈립니다.',
    twitterDescription: 'PiBot은 컴퓨터용 무료 오픈소스 봇 팀으로 Ollama와 휴대폰 승인을 지원합니다. Windows 격리는 페이지마다 설명이 다릅니다.',
    audience: '자기 컴퓨터에서 여러 AI 봇을 돌리려 하며 요구 사양, Windows 샌드박스 의문, 기기 밖으로 나가는 데이터를 알아야 하는 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PiBot 리뷰',
    targetKeywords: [
      'pibot',
      'pi bot',
      'pibot 리뷰',
      '멀티 봇 AI 어시스턴트',
      '로컬 AI 에이전트 팀',
      'pibot ollama',
      '휴대폰 승인 AI 에이전트',
    ],
    current_models_mentioned: [
      'Ollama',
      'Claude Code',
      'Codex',
    ],
    current_hardware_mentioned: [
      'Ollama',
    ],
    leadAnswerBlock: '**PiBot은 macOS, Windows, Linux용 무료 오픈소스 데스크톱 앱으로, 이름이 있는 여러 AI 봇이 내 컴퓨터에서 일하고 Claude Code나 Codex도 포함할 수 있으며 연결한 휴대폰에서 승인을 요청합니다. 로컬 Ollama 모델이나 내 공급자 키로 작동합니다.** **Windows에 대해서는 페이지끼리 내용이 다릅니다. 홈페이지는 Windows에서 명령이 격리되지 않고 하나씩 확인한다고 하지만, 릴리스 노트는 WSL2 또는 Windows 샌드박스를 설명합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'PiBot은 로컬에서 실행되며 데이터를 수집하나요?',
        answer: '제작자에 따르면 핵심 부분은 내 컴퓨터에서 실행되고 채팅, 메모리, 설정은 내 기기에 저장됩니다. Ollama를 쓰지 않으면 요청은 선택한 모델 공급자로 갑니다. 개인정보 처리방침에 따르면 업데이트 확인과 공식 릴레이는 집계된 횟수를 보관합니다.',
        bullets: [
          'macOS, Windows, Linux 데스크톱 앱, Android 앱, 러너, TestFlight의 iPhone 베타가 있습니다.',
          '앱은 Apache-2.0으로 무료이며, 클라우드 모델을 쓰면 직접 공급자에게 비용을 냅니다.',
          '홈페이지는 현재 버전이 아직 개발 및 테스트 중이라고 밝힙니다.',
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
        label: 'PiBot을 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'PiBot이란?',
        anchor: 'what-is-pibot',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항',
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
        label: '추천 대상',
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
            text: 'PiBot은 이름이 있는 AI 봇이 파일과 명령을 다루고 서로 작업을 넘기며 위험한 단계에서는 승인을 기다리는 무료 오픈소스 데스크톱 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '모델을 설정하고 봇을 만들어 채팅이나 그룹 계획으로 작업을 맡긴 뒤, 데스크톱이나 연결한 휴대폰에서 민감한 동작을 승인하거나 거부합니다.',
          },
        ],
        items: [
          '유지 관리: 버전 0.3.0이 2026년 12월 18일에 [릴리스](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0)되었고 저장소에 2026년 12월 22일 커밋이 있어 방치 프로젝트 경고는 해당하지 않습니다.',
          '에이전트: 릴리스 노트에 따르면 Claude Code, Codex, Cursor, OpenCode를 봇으로 추가할 수 있으며, 모델은 로컬 Ollama나 내 키입니다.',
          '라이선스: Apache-2.0.',
          '제작자: 사이트는 회사나 개인을 밝히지 않고 국가도 알리지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '아래 내용은 모두 PiBot의 사이트와 저장소에 근거합니다. PromptQuorum은 PiBot을 실행하지 않았으므로 봇의 품질, 속도, 사용 편의성은 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'PiBot을 설치하기 전에',
        content: [
          '**봇에게 실제 파일 접근을 주기 전에 내 시스템에서 명령이 어떻게 격리되는지 확인하고 베타 상태임을 유념하세요.**',
        ],
        items: [
          '홈페이지에서 덜 눈에 띄는 점: macOS와 Linux에서는 명령이 샌드박스에서 실행되지만 Windows에서는 격리되지 않고 하나씩 확인한다고 하는 반면, 0.3.0 [릴리스 노트](https://pibot.space/en/releases/)는 Windows에서 WSL2 또는 Windows 샌드박스에서 실행된다고 합니다. [약관](https://pibot.space/en/terms/)은 현재 버전이 아직 개발 및 테스트 중이라고 덧붙입니다.',
          '제한: iPhone 앱은 TestFlight 공개 베타이며, [다운로드 페이지](https://pibot.space/en/download/)는 데스크톱 설치 파일이 Apple 공증을 받았다고 밝힙니다.',
          '주의: 봇은 허용한 폴더의 파일을 읽고 필요한 맥락을 선택한 모델 공급자에게 보냅니다. 프롬프트를 기기에 두려면 Ollama를 사용하세요.',
          '대안: [OpenClaw](/ko/power-local-llm/openclaw-review), [Goose](/ko/power-local-llm/goose-review), [MindRoom](/ko/power-local-llm/mindroom-review)를 아래에서 비교합니다.',
        ],
        note: '2026년 12월 25일에 확인했으며 PromptQuorum은 PiBot을 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-pibot',
        title: 'PiBot이란?',
        content: [
          '**PiBot은 로컬 중심의 멀티 에이전트 앱입니다. 이름이 있는 봇을 만들고 개인 채팅이나 그룹 계획으로 일을 맡기며 진행 상황, 결과물, 파일 변경, 활동 로그를 확인합니다.** [소개 페이지](https://pibot.space/en/about/)에 따르면 Claude Code와 Codex 같은 설치된 코딩 에이전트도 봇으로 추가할 수 있고, 도구는 권한 규칙을 따르며 승인 카드는 연결한 휴대폰에도 표시됩니다.',
          '사이트는 네 가지 구성 요소를 설명합니다. 모델을 설정하면 단독으로 작동하는 데스크톱 앱, 작업 시작과 승인용 Android 또는 iPhone, 다른 기기에서 명령을 실행하는 러너, Linux 서버·Raspberry Pi·NAS용 상시 가동 호스트입니다. 브라우저 확장으로 봇이 내 브라우저에서 일할 수 있습니다. 사이트는 PiBot을 누가 만드는지 밝히지 않습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**PiBot은 사이트와 GitHub에서 데스크톱과 Android용을 무료로 받을 수 있고, iPhone 앱은 TestFlight 베타입니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': 'macOS',
            '받는 방법': '[PiBot 다운로드](https://pibot.space/en/download/), Apple 실리콘 또는 Intel용 DMG, 사이트에 따르면 Apple 공증',
          },
          {
            '항목': 'Windows',
            '받는 방법': '[PiBot 다운로드](https://pibot.space/en/download/), EXE 설치 파일',
          },
          {
            '항목': 'Linux',
            '받는 방법': '[PiBot 다운로드](https://pibot.space/en/download/), AppImage(x64) 또는 .deb(amd64)',
          },
          {
            '항목': 'Android',
            '받는 방법': '[PiBot 다운로드](https://pibot.space/en/download/), APK 설치 파일',
          },
          {
            '항목': 'iPhone',
            '받는 방법': '[PiBot 다운로드](https://pibot.space/en/download/), TestFlight 공개 베타',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[pibotspace/PiBot](https://github.com/pibotspace/PiBot), Apache-2.0',
          },
          {
            '항목': '러너와 호스트',
            '받는 방법': '[PiBot 다운로드](https://pibot.space/en/download/), 러너 설치 파일과 Linux 상주 호스트 압축 파일',
          },
        ],
        note: '최신 버전은 2026년 12월 18일에 공개된 [0.3.0](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0)입니다. [개인정보 처리방침](https://pibot.space/en/privacy/)은 2026년 11월 19일에 마지막으로 갱신되었습니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**PiBot에는 지원되는 데스크톱 시스템과 연결할 모델이 필요하며, 출처는 최소 하드웨어 요건을 밝히지 않습니다.**',
        ],
        columns: [
          '항목',
          '출처 내용',
        ],
        rows: [
          {
            '항목': '데스크톱',
            '출처 내용': 'macOS(Apple 실리콘 또는 Intel), Windows, Linux(AppImage x64 또는 .deb amd64)',
          },
          {
            '항목': '모델',
            '출처 내용': '로컬 Ollama, OpenRouter 또는 내 API 키',
          },
          {
            '항목': '휴대폰',
            '출처 내용': 'Android APK 또는 iPhone TestFlight 베타, 데스크톱 앱과 연결',
          },
          {
            '항목': 'Windows 명령',
            '출처 내용': '홈페이지: 격리 없음, 하나씩 확인. 릴리스 노트: WSL2 또는 Windows 샌드박스',
          },
          {
            '항목': '상시 가동 호스트',
            '출처 내용': '64비트 Linux 기기, x64 또는 ARM64, NAS나 Raspberry Pi 등',
          },
          {
            '항목': '인터넷',
            '출처 내용': '클라우드 모델, 플러그인, 업데이트, 릴레이에 필요. Ollama만 쓰면 불필요',
          },
        ],
        note: '하드웨어 요건은 고른 로컬 모델에 따라 다르며, PiBot 자체의 최소 사양은 출처에 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**각 항목은 사이트나 README에 근거하며 여기서 검증한 것은 없습니다.**',
        ],
        items: [
          '**봇 팀.** 이름이 있는 봇이 개인 채팅이나 그룹 계획에서 일하고 서로 작업을 넘깁니다. 진행 상황, 결과물, 파일 변경, 활동 로그를 볼 수 있습니다.',
          '**봇으로서의 코딩 에이전트.** 릴리스 노트에 따르면 Claude Code, Codex, Cursor, OpenCode가 참여할 수 있으며 같은 승인 카드 아래 PiBot 샌드박스에서 실행됩니다.',
          '**휴대폰과 러너.** Android나 iPhone을 연결해 작업을 시작하고 동작을 승인합니다. 러너는 다른 기기에서 명령을 실행하고 폴더가 아닌 출력을 돌려줍니다.',
          '**승인과 감사.** 모든 도구 호출은 정책 엔진을 거치며, 승인, 명령, 외부로 나가는 모든 것이 기록됩니다. 전송, 지출, 영구 삭제는 항상 확인을 요구합니다.',
          '**모델.** Ollama를 통한 로컬 모델, OpenRouter, 내 키를 사용합니다. 온라인 공급자는 요청에 필요한 맥락을 받습니다.',
          '**브라우저 확장.** Chrome, Edge, Brave, Firefox 확장으로 봇이 전용 탭 그룹에서 일하며 양식을 제출하기 전에 묻습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**[개인정보 처리방침](https://pibot.space/en/privacy/)에 따르면 PiBot의 핵심은 내 컴퓨터에서 실행되며 대화, 설정, 메모리, 활동 로그는 기본적으로 내 기기에 저장됩니다.** 휴대폰과 러너는 종단 간 암호화 연결을 쓰고 공식 릴레이는 암호화된 데이터만 전달합니다. 로컬 모델을 쓰면 요청이 컴퓨터에 머물 수 있고, 클라우드 모델이나 연결된 서비스는 필요한 내용을 받습니다.',
          '같은 방침은 사이트의 다운로드 클릭, 앱의 업데이트 확인, 릴레이가 날짜, 버전, 플랫폼 또는 기기 유형별 집계 횟수를 보관하며 다운로드 통계에는 IP 주소나 클릭 간 식별자가 없다고 밝힙니다. README는 PiBot을 텔레메트리 없음으로 설명합니다. Gmail 플러그인은 Google 인증 코드를 잠시 처리하고 토큰을 보관하지 않는 인증 서비스를 사용합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 제작자의 주장이며 감사 결과가 아닙니다. PromptQuorum은 앱의 네트워크 트래픽을 점검하지 않았습니다. 방침과 약관은 회사, 주소, 국가를 밝히지 않습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**자기 컴퓨터에서 여러 AI 봇을 돌리고 싶은 분**, 휴대폰으로 승인을 처리할 수 있습니다.',
          '**Claude Code나 Codex를 쓰는 개발자**로 다른 봇과 한 그룹에 두고 싶은 분.',
          '**Ollama 사용자**로 모델 요청을 기기에 둘 수 있는 봇 팀을 원하는 분.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**봇 품질과 속도.** 사이트의 영상은 제작자가 녹화한 것이며 PromptQuorum은 어떤 봇도 실행하지 않았습니다.',
          '**샌드박스와 승인.** macOS와 Linux의 샌드박스 및 Windows 동작은 제작자의 설명이고 홈페이지와 릴리스 노트가 Windows에 대해 다르게 말합니다. 앱에서 확인한 것은 없습니다.',
          '**텔레메트리.** README의 텔레메트리 없음 주장과 방침의 집계 횟수는 트래픽을 점검해 확인하지 않았습니다.',
          '**공급자 약관.** 릴리스 노트는 ChatGPT 요금제 로그인과 Claude Code, Codex 같은 에이전트를 언급하지만, 그런 사용이 각 공급자 약관에 맞는지는 확인하지 않았습니다.',
          '**제작자와 소재지.** 제작자도 국가도 밝혀지지 않아 국가를 지정하지 않습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '도구',
          '무엇인가',
          '선택할 때',
        ],
        rows: [
          {
            '도구': '[OpenClaw](/ko/power-local-llm/openclaw-review)',
            '무엇인가': '채팅 앱을 통해 작동하는 오픈소스 개인 에이전트',
            '선택할 때': '메시지 앱으로 접근하는 어시스턴트를 원한다',
          },
          {
            '도구': '[Goose](/ko/power-local-llm/goose-review)',
            '무엇인가': '내 컴퓨터에서 일하는 확장 지원 오픈소스 에이전트',
            '선택할 때': '확장을 지원하는 에이전트를 원한다',
          },
          {
            '도구': '[MindRoom](/ko/power-local-llm/mindroom-review)',
            '무엇인가': '공유 메모리로 채팅방에서 사는 오픈소스 에이전트',
            '선택할 때': '채팅 시스템 안의 에이전트를 원한다',
          },
        ],
        note: '현재 가격, 라이선스, 플랫폼은 각 프로젝트 페이지에서 확인하세요. 이 도구들을 PiBot과 비교 테스트하지는 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'PiBot은 무료인가요?',
            a: '앱은 Apache-2.0 오픈소스이며 출처에 가격이나 유료 요금제 언급이 없습니다. 클라우드 모델을 쓰면 자신의 모델 공급자에게 비용을 내거나, 로컬 Ollama 모델을 씁니다.',
          },
          {
            q: '오프라인에서 작동하나요?',
            a: '소개 페이지에 따르면 데스크톱에서 Ollama를 통해 로컬 모델을 쓸 수 있어 모델 요청을 컴퓨터에 둘 수 있습니다. 클라우드 모델, 플러그인, 릴레이는 인터넷이 필요합니다.',
          },
          {
            q: '명령은 샌드박스에서 실행되나요?',
            a: '사이트에 따르면 macOS와 Linux에서는 그렇습니다. Windows에 대해 홈페이지는 명령이 격리되지 않고 하나씩 확인한다고 하고, 0.3.0 릴리스 노트는 WSL2 또는 Windows 샌드박스에서 실행된다고 합니다. 어느 쪽에 의존하기 전에 현재 페이지를 확인하세요.',
          },
          {
            q: 'PiBot은 누가 만드나요?',
            a: '사이트도 저장소도 회사나 개인을 밝히지 않으며, 개인정보 처리방침은 연락처로 사이트의 이슈 트래커를 안내합니다. PromptQuorum은 제작자의 국가를 확인할 수 없었습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'PiBot은 업데이트가 활발한 새 오픈소스 봇 팀으로, 내 컴퓨터용 Ollama 지원, 휴대폰 승인, 공증된 Mac 설치 파일, 활동 로그를 갖췄습니다. 반면 제작자가 밝혀지지 않았고, Windows 명령 격리에 대해 사이트 페이지끼리 내용이 어긋나며, iPhone 앱은 베타이고, 약관은 현재 버전이 개발 중이라고 하며, PromptQuorum은 아무것도 테스트하지 않았습니다. 위험한 단계를 하나씩 승인할 기술 사용자에게 맞고, 문서화된 책임이 필요한 분은 독립 테스트를 기다리는 편이 좋습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[PiBot 사이트](https://pibot.space/en/)의 홈페이지, 소개, 다운로드 페이지(2026년 12월 25일 확인).',
          '[PiBot 개인정보 처리방침](https://pibot.space/en/privacy/)(2026년 11월 19일 갱신)과 [약관](https://pibot.space/en/terms/).',
          '[PiBot 릴리스 페이지](https://pibot.space/en/releases/), 버전 0.3.0까지의 릴리스 노트.',
          '[PiBot 저장소](https://github.com/pibotspace/PiBot)의 README와 릴리스.',
          '[버전 0.3.0](https://github.com/pibotspace/PiBot/releases/tag/v0.3.0), 2026년 12월 18일.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review), 메시지 앱용 개인 에이전트.',
          '[Goose 리뷰](/ko/power-local-llm/goose-review), 확장을 지원하는 오픈소스 에이전트.',
          '[MindRoom 리뷰](/ko/power-local-llm/mindroom-review), 채팅방의 에이전트.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory), 더 많은 로컬 AI 도구.',
        ],
      },
    },
  },
}
