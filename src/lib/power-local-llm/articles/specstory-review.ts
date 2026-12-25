// SpecStory review (FeatureAppPost, 9 locales). Added 2026-12-25. Facts read 2026-12-25 from specstory.com (product, CLI, terms, privacy),
// docs.specstory.com/llms.txt and github.com/specstoryai/getspecstory (README, CLI README, docs/POSTHOG.md, release v2.17.0, issues 443/274/224).
// Not hands-on tested. Pairs with apps/specstory.ts.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://specstory.com',
    nugget: {
      angle: 'Usage analytics in the SpecStory CLI are on by default and include the project path and command line.',
      fact: 'The developer\'s analytics document lists cli_command (full command line) and project_path (current working directory) on every PostHog event; the CLI README says analytics are enabled by default.',
      sourceUrl: 'https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Coding Assistants',
    heroImage: '/images/specstory-review-hero-en.webp',
    title: 'SpecStory: Usage Analytics Include Your Project Path',
    seoTitle: 'SpecStory: Usage Analytics Include Your Project Path',
    intro: 'SpecStory is a tool from SpecStory, Inc. that saves your conversations with AI coding agents as Markdown files inside your project. This review is based on the official website, the repository, the analytics document, the terms and the privacy policy, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'SpecStory saves coding-agent chats as Markdown in your project. Its CLI sends usage analytics by default, with your project path, unless you opt out.',
    twitterDescription: 'SpecStory saves coding-agent chats as Markdown in your project. Its CLI sends usage analytics by default, with your project path, unless you opt out.',
    audience: 'Developers who use AI coding agents and want a local record of the sessions, and need to know what leaves the machine first.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SpecStory review',
    targetKeywords: [
      'SpecStory review',
      'specstory cli',
      'specstory privacy',
      'specstory analytics opt out',
      'specstory cursor extension',
      'save claude code history',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**SpecStory saves AI coding sessions to a `.specstory/history/` folder in your project, using a command-line tool or an editor extension.** **The CLI has usage analytics switched on by default, and the developer\'s own document says each event includes the command line and the current project path.**',
    quickAnswerTop: {
      en: {
        question: 'Does SpecStory keep my coding sessions on my own computer?',
        answer: 'According to the README, yes: history is written into your project and nothing syncs to SpecStory Cloud without an optional sign-up and login. Usage analytics are a separate matter and are on by default in the CLI.',
        bullets: [
          'Turn analytics off with `--no-usage-analytics` or in the config file.',
          'Cloud sync is optional; read the terms before you log in.',
          'SpecStory includes no AI model of its own.',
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
        label: 'Before You Install SpecStory',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is SpecStory?',
        anchor: 'what-is-specstory',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Analytics and What Leaves Your Machine',
        anchor: 'analytics',
      },
      {
        label: 'License and Cloud Terms',
        anchor: 'license-and-cloud-terms',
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
            text: 'SpecStory records your sessions with coding agents such as Claude Code, Codex, Cursor or Copilot as searchable Markdown files in the project folder.',
          },
          {
            type: 'plain-terms',
            text: 'It is a logbook for AI-assisted programming: you keep the prompts and decisions next to the code.',
          },
        ],
        items: [
          'Maintenance: version 2.17.0 was released on 6 November 2026, so no stale-project warning applies.',
          'Setup: one command on macOS or Linux, a binary download on Windows, or an editor extension.',
          'Cost: the extensions and the CLI are listed as free; some cloud features depend on a paid plan.',
          'Maker: SpecStory, Inc., a United States company.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review rests on the maker\'s documents and public repository. PromptQuorum has not run SpecStory, so reliability and redaction quality are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install SpecStory',
        content: '**Read these five points before you let it record a work project.**',
        items: [
          '**Analytics are on by default.** The [analytics document](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md) calls them anonymous and lists the command line and current working directory in every event. Opt out with `--no-usage-analytics` or `enabled = false` under `[analytics]`.',
          '**Secrets.** The CLI README says secrets are redacted by default. No pattern-based filter is complete, so check the files before you commit them.',
          '**History in Git.** The files sit inside your project. A user [points out that the history folder is not ignored by default](https://github.com/specstoryai/getspecstory/issues/224). Decide whether it belongs in your repository.',
          '**Cloud terms.** Logging in enables sync by default. The [terms](https://specstory.com/terms) give SpecStory a broad license over session data, explained below.',
          '**Open user reports.** A user reports that [some Cursor chat records can be dropped](https://github.com/specstoryai/getspecstory/issues/443), and another that the watch process [shows the cloud token in its command line](https://github.com/specstoryai/getspecstory/issues/274). PromptQuorum has not reproduced either.',
        ],
      },
      overview: {
        id: 'what-is-specstory',
        title: 'What Is SpecStory?',
        content: [
          '**SpecStory turns coding-agent conversations into local Markdown files that you can read, search and keep with the code.** The maker offers editor extensions for Cursor and VS Code Copilot and a CLI for terminal agents.',
          'The [repository](https://github.com/specstoryai/getspecstory) lists Claude Code, Codex CLI, Copilot CLI, Cursor CLI, Gemini CLI, Droid CLI, OpenCode, Qwen Code and others. The same company also sells RunStory, a separate QA agent that this review does not cover.',
        ],
        items: [
          '**Session capture.** Saves to `.specstory/history/` in the project.',
          '**Search and resume.** `specstory search` and `specstory resume`; resuming a session from another machine needs Cloud login and a Pro plan.',
          '**Secret redaction.** On by default in the CLI, according to its README.',
          '**Lore skill.** Lets an agent draw on past sessions; needs Node.js 22.5 or higher.',
          '**OpenTelemetry.** Sends traces only if you configure an endpoint; prompt text is then included unless you turn it off.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**On macOS and Linux the CLI installs with Homebrew or one script; editor users install the extension inside the editor.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Homebrew',
            'How to get it': '`brew tap specstoryai/tap` / `brew install specstory`',
          },
          {
            Option: 'Install script',
            'How to get it': '`curl -fsSL https://specstory.com/install.sh | sh`',
          },
          {
            Option: 'Windows',
            'How to get it': '[Binaries on GitHub](https://github.com/specstoryai/getspecstory/releases/tag/v2.17.0)',
          },
          {
            Option: 'Cursor / VS Code',
            'How to get it': 'Search "SpecStory" in Extensions',
          },
          {
            Option: 'Lore skill',
            'How to get it': '`npx skills add specstoryai/getspecstory --skill lore`',
          },
          {
            Option: 'Website',
            'How to get it': '[specstory.com](https://specstory.com/specstory)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/specstoryai/getspecstory](https://github.com/specstoryai/getspecstory)',
          },
          {
            Option: 'Price',
            'How to get it': '[Extensions and CLI listed as free; no Pro price found](https://docs.specstory.com/llms.txt)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[specstory.com/privacy](https://specstory.com/privacy)',
          },
        ],
        note: 'Version reviewed: 2.17.0. Last upstream update: 6 November 2026, the release of that version. The install script covers macOS and Linux including WSL; according to the website it installs without administrator rights and checks a SHA-256 checksum. Then run `specstory check` and `specstory run claude` (or another agent).',
      },
      analytics: {
        id: 'analytics',
        title: 'Analytics and What Leaves Your Machine',
        content: [
          '**The CLI sends usage events to the analytics service PostHog unless you opt out.** The [analytics document](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md) lists the full command line, the current working directory, the agent, operating system details and the version as event data, plus a stored or hashed identifier.',
          'A project path can contain a client name, a user name or an unreleased product name. The document does not say that session text is part of these analytics events.',
        ],
        items: [
          '**Version check.** The CLI README says a check for new versions runs at startup by default.',
          '**Cloud sync.** Off until you log in; keep it local with `--no-cloud-sync`.',
          '**Your agent.** SpecStory only records; what the agent sends to its model provider is governed by that agent.',
        ],
      },
      licenseAndCloud: {
        id: 'license-and-cloud-terms',
        title: 'License and Cloud Terms',
        content: [
          '**The CLI is open source under Apache 2.0, while the [repository](https://github.com/specstoryai/getspecstory) marks the source of the Cursor and VS Code extensions as closed.** The [developer\'s docs](https://docs.specstory.com/llms.txt) say extensions and CLI are free, Cloud has a free plan, and features such as analytics and skills depend on your plan. We found no published Pro price.',
          'The [terms](https://specstory.com/terms), updated 13 October 2026, say you keep ownership of your session data. They also grant SpecStory a worldwide, royalty-free license to use, modify, publish, distribute, sell and resell it for any purpose, including after your account ends.',
        ],
        items: [
          '**Your responsibility.** You state that you have the right to grant this license, including for employer-owned code.',
          '**Shared sessions.** They are public web addresses, and an account owner such as an employer may create them.',
          '**Privacy policy.** The [policy](https://specstory.com/privacy) says synced session data may be used as the terms describe and can be retained after account deletion.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The privacy policy states that SpecStory may sell or resell session data you choose to store or synchronize; it does not say that this has happened. The license clause in the terms is not worded as limited to synced sessions, although the README says nothing reaches the Cloud without a login. Have the terms checked before using an account for work code.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'Tool',
          'License',
          'What differs',
        ],
        rows: [
          {
            Tool: '[Wake](/power-local-llm/wake-review)',
            License: 'MIT',
            'What differs': 'Desktop app that indexes agent histories',
          },
          {
            Tool: '[LongMemory](/power-local-llm/longmemory-review)',
            License: 'Apache-2.0',
            'What differs': 'Self-hosted memory store for agents',
          },
          {
            Tool: '[Opcode](/power-local-llm/opcode-review)',
            License: 'AGPL-3.0',
            'What differs': 'Desktop GUI for Claude Code',
          },
          {
            Tool: '[ReMynd](/power-local-llm/remynd-review)',
            License: 'Proprietary',
            'What differs': 'Records screen and calls, not only agents',
          },
        ],
        note: 'Wake reads the session files agents already write; SpecStory writes its own Markdown copy into the project.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is SpecStory free?',
            a: 'According to the developer, the extensions and the CLI are free and Cloud has a free plan. Some features depend on a paid plan, and we found no published price for it.',
          },
          {
            q: 'Is SpecStory open source?',
            a: 'The CLI is, under Apache 2.0. The repository marks the Cursor and VS Code extension source as closed.',
          },
          {
            q: 'How do I turn off SpecStory analytics?',
            a: 'Run the CLI with `--no-usage-analytics`, or set `enabled = false` under `[analytics]` in `~/.specstory/cli/config.toml` or in the project config.',
          },
          {
            q: 'Does SpecStory work with local models?',
            a: 'SpecStory records sessions and runs no model. Whether a session works offline depends on the agent and model you use; we have not verified any local model setup.',
          },
          {
            q: 'Should I commit the history folder to Git?',
            a: 'Only after checking it. Sessions can contain secrets or private details that automatic redaction misses.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          '**SpecStory suits developers who want the reasoning behind AI-written code kept next to that code as plain files.** Before using it on private work, switch off usage analytics if project paths are sensitive, and decide about the history folder.',
          'Stay logged out unless the cloud license terms are acceptable for your code. If you only want to search histories that already exist, a read-only index such as Wake is the narrower tool.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[SpecStory product page](https://specstory.com/specstory)',
          '[CLI install page](https://specstory.com/specstory-cli)',
          '[Repository README](https://github.com/specstoryai/getspecstory)',
          '[CLI README](https://github.com/specstoryai/getspecstory/tree/dev/specstory-cli)',
          '[Analytics document](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md)',
          '[Release v2.17.0](https://github.com/specstoryai/getspecstory/releases/tag/v2.17.0)',
          '[Terms of service](https://specstory.com/terms)',
          '[Privacy policy](https://specstory.com/privacy)',
          '[Documentation index](https://docs.specstory.com/llms.txt)',
          '[Issue report #443](https://github.com/specstoryai/getspecstory/issues/443)',
          '[Issue report #274](https://github.com/specstoryai/getspecstory/issues/274)',
          '[Issue report #224](https://github.com/specstoryai/getspecstory/issues/224)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Wake review](/power-local-llm/wake-review)',
          '[LongMemory review](/power-local-llm/longmemory-review)',
          '[Local AI app directory](/directory)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'SpecStory: Usage Analytics Include Your Project Path',
      description: 'SpecStory saves coding-agent chats as Markdown in your project. Its CLI sends usage analytics by default, with your project path, unless you opt out.',
      url: 'https://www.promptquorum.com/power-local-llm/specstory-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'Developers',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'SpecStory',
        },
        {
          '@type': 'Thing',
          name: 'AI coding session history',
        },
        {
          '@type': 'Thing',
          name: 'Developer privacy',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/specstory-review',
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
          name: 'SpecStory Review',
          item: 'https://www.promptquorum.com/power-local-llm/specstory-review',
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
    theme: 'Coding Assistants',
    heroImage: '/images/specstory-review-hero-de.webp',
    title: 'SpecStory: Die Nutzungsanalyse enthält den Projektpfad',
    seoTitle: 'SpecStory: Die Nutzungsanalyse enthält den Projektpfad',
    intro: 'SpecStory ist ein Werkzeug der SpecStory, Inc., das Ihre Gespräche mit KI-Coding-Agenten als Markdown-Dateien im Projekt speichert. Dieser Testbericht stützt sich auf die offizielle Website, das Repository, das Analyse-Dokument, die Nutzungsbedingungen und die Datenschutzerklärung, gelesen am 25. Dezember 2026; PromptQuorum hat das Programm weder installiert noch getestet.',
    metaDescription: 'SpecStory speichert Chats mit Coding-Agenten als Markdown im Projekt. Die CLI sendet ab Werk Nutzungsdaten samt Projektpfad, wenn Sie sie nicht abschalten.',
    twitterDescription: 'SpecStory speichert Chats mit Coding-Agenten als Markdown im Projekt. Die CLI sendet ab Werk Nutzungsdaten samt Projektpfad, wenn Sie sie nicht abschalten.',
    audience: 'Entwickler, die KI-Coding-Agenten nutzen, ein lokales Protokoll der Sitzungen wollen und vorher wissen müssen, was den Rechner verlässt.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SpecStory Test',
    targetKeywords: [
      'SpecStory Test',
      'specstory cli',
      'specstory datenschutz',
      'specstory analyse abschalten',
      'specstory cursor erweiterung',
      'claude code verlauf speichern',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**SpecStory speichert KI-Coding-Sitzungen im Ordner `.specstory/history/` Ihres Projekts, per Kommandozeilenwerkzeug oder Editor-Erweiterung.** **In der CLI ist die Nutzungsanalyse ab Werk eingeschaltet, und laut dem Dokument des Entwicklers enthält jedes Ereignis die Befehlszeile und den aktuellen Projektpfad.**',
    quickAnswerTop: {
      de: {
        question: 'Bleiben meine Coding-Sitzungen mit SpecStory auf meinem Rechner?',
        answer: 'Laut README ja: Der Verlauf wird in Ihr Projekt geschrieben, und ohne freiwillige Registrierung und Anmeldung wird nichts in die SpecStory Cloud übertragen. Die Nutzungsanalyse ist davon getrennt und in der CLI ab Werk aktiv.',
        bullets: [
          'Analyse abschalten mit `--no-usage-analytics` oder in der Konfigurationsdatei.',
          'Cloud-Synchronisation ist freiwillig; lesen Sie vor der Anmeldung die Bedingungen.',
          'SpecStory bringt kein eigenes KI-Modell mit.',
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
        label: 'Vor der Installation von SpecStory',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist SpecStory?',
        anchor: 'what-is-specstory',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Analyse und was den Rechner verlässt',
        anchor: 'analytics',
      },
      {
        label: 'Lizenz und Cloud-Bedingungen',
        anchor: 'license-and-cloud-terms',
      },
      {
        label: 'Alternativen und Konkurrenten',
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
        title: 'Kurzfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SpecStory zeichnet Sitzungen mit Coding-Agenten wie Claude Code, Codex, Cursor oder Copilot als durchsuchbare Markdown-Dateien im Projektordner auf.',
          },
          {
            type: 'plain-terms',
            text: 'Es ist ein Logbuch für KI-gestütztes Programmieren: Prompts und Entscheidungen bleiben beim Code.',
          },
        ],
        items: [
          'Pflege: Version 2.17.0 erschien am 6. November 2026, eine Veraltet-Warnung gilt daher nicht.',
          'Einrichtung: ein Befehl unter macOS oder Linux, ein Binärdownload unter Windows oder eine Editor-Erweiterung.',
          'Kosten: Erweiterungen und CLI werden als kostenlos genannt; einige Cloud-Funktionen setzen einen Bezahltarif voraus.',
          'Anbieter: SpecStory, Inc., ein US-Unternehmen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Der Bericht beruht auf den Unterlagen des Anbieters und dem öffentlichen Repository. PromptQuorum hat SpecStory nicht ausgeführt; Zuverlässigkeit und Qualität der Schwärzung sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von SpecStory',
        content: '**Lesen Sie diese fünf Punkte, bevor Sie ein Arbeitsprojekt aufzeichnen lassen.**',
        items: [
          '**Analyse ab Werk an.** Das [Analyse-Dokument](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md) nennt sie anonym und führt Befehlszeile und aktuelles Arbeitsverzeichnis in jedem Ereignis auf. Abschalten mit `--no-usage-analytics` oder `enabled = false` unter `[analytics]`.',
          '**Geheimnisse.** Laut CLI-README werden Geheimnisse ab Werk geschwärzt. Kein musterbasierter Filter ist vollständig; prüfen Sie die Dateien vor dem Commit.',
          '**Verlauf in Git.** Die Dateien liegen im Projekt. Ein Nutzer [weist darauf hin, dass der Verlaufsordner nicht ab Werk ignoriert wird](https://github.com/specstoryai/getspecstory/issues/224). Entscheiden Sie, ob er ins Repository gehört.',
          '**Cloud-Bedingungen.** Mit der Anmeldung ist die Synchronisation ab Werk aktiv. Die [Bedingungen](https://specstory.com/terms) räumen SpecStory eine weitreichende Lizenz an Sitzungsdaten ein, siehe unten.',
          '**Offene Nutzermeldungen.** Ein Nutzer meldet, dass [einige Cursor-Chateinträge verloren gehen können](https://github.com/specstoryai/getspecstory/issues/443), ein anderer, dass der Watch-Prozess [das Cloud-Token in seiner Befehlszeile zeigt](https://github.com/specstoryai/getspecstory/issues/274). PromptQuorum hat beides nicht nachgestellt.',
        ],
      },
      overview: {
        id: 'what-is-specstory',
        title: 'Was ist SpecStory?',
        content: [
          '**SpecStory macht aus Gesprächen mit Coding-Agenten lokale Markdown-Dateien, die Sie lesen, durchsuchen und beim Code aufbewahren können.** Der Anbieter liefert Erweiterungen für Cursor und VS Code Copilot sowie eine CLI für Terminal-Agenten.',
          'Das [Repository](https://github.com/specstoryai/getspecstory) nennt Claude Code, Codex CLI, Copilot CLI, Cursor CLI, Gemini CLI, Droid CLI, OpenCode, Qwen Code und weitere. Dieselbe Firma verkauft mit RunStory einen separaten QA-Agenten, den dieser Bericht nicht behandelt.',
        ],
        items: [
          '**Sitzungen erfassen.** Speichert nach `.specstory/history/` im Projekt.',
          '**Suchen und fortsetzen.** `specstory search` und `specstory resume`; das Fortsetzen einer Sitzung von einem anderen Rechner braucht Cloud-Anmeldung und Pro-Tarif.',
          '**Schwärzen von Geheimnissen.** Laut README der CLI ab Werk aktiv.',
          '**Lore-Skill.** Lässt einen Agenten auf frühere Sitzungen zugreifen; benötigt Node.js 22.5 oder neuer.',
          '**OpenTelemetry.** Sendet Traces nur bei konfiguriertem Endpunkt; Prompt-Texte sind dann enthalten, sofern Sie das nicht abschalten.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Unter macOS und Linux wird die CLI mit Homebrew oder einem Skript installiert; Editor-Nutzer installieren die Erweiterung direkt im Editor.**',
        ],
        columns: [
          'Weg',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Weg: 'Homebrew',
            'So erhalten Sie es': '`brew tap specstoryai/tap` / `brew install specstory`',
          },
          {
            Weg: 'Installationsskript',
            'So erhalten Sie es': '`curl -fsSL https://specstory.com/install.sh | sh`',
          },
          {
            Weg: 'Windows',
            'So erhalten Sie es': '[Binärdateien auf GitHub](https://github.com/specstoryai/getspecstory/releases/tag/v2.17.0)',
          },
          {
            Weg: 'Cursor / VS Code',
            'So erhalten Sie es': 'In den Erweiterungen "SpecStory" suchen',
          },
          {
            Weg: 'Lore-Skill',
            'So erhalten Sie es': '`npx skills add specstoryai/getspecstory --skill lore`',
          },
          {
            Weg: 'Website',
            'So erhalten Sie es': '[specstory.com](https://specstory.com/specstory)',
          },
          {
            Weg: 'Quellcode',
            'So erhalten Sie es': '[github.com/specstoryai/getspecstory](https://github.com/specstoryai/getspecstory)',
          },
          {
            Weg: 'Preis',
            'So erhalten Sie es': '[Erweiterungen und CLI gratis; kein Pro-Preis gefunden](https://docs.specstory.com/llms.txt)',
          },
          {
            Weg: 'Datenschutz',
            'So erhalten Sie es': '[specstory.com/privacy](https://specstory.com/privacy)',
          },
        ],
        note: 'Geprüfte Version: 2.17.0. Letztes Update des Projekts: 6. November 2026, mit dem Release dieser Version. Das Skript deckt macOS und Linux einschließlich WSL ab; laut Website installiert es ohne Administratorrechte und prüft eine SHA-256-Prüfsumme. Danach `specstory check` und `specstory run claude` (oder ein anderer Agent) ausführen.',
      },
      analytics: {
        id: 'analytics',
        title: 'Analyse und was den Rechner verlässt',
        content: [
          '**Die CLI sendet Nutzungsereignisse an den Analysedienst PostHog, solange Sie nicht widersprechen.** Das [Analyse-Dokument](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md) nennt als Ereignisdaten die vollständige Befehlszeile, das aktuelle Arbeitsverzeichnis, den Agenten, Angaben zum Betriebssystem und die Version, dazu eine gespeicherte oder gehashte Kennung.',
          'Ein Projektpfad kann einen Kundennamen, Benutzernamen oder unveröffentlichten Produktnamen enthalten. Dass Sitzungstexte Teil dieser Analyseereignisse sind, sagt das Dokument nicht.',
        ],
        items: [
          '**Versionsprüfung.** Laut CLI-README wird beim Start ab Werk nach neuen Versionen gesucht.',
          '**Cloud-Synchronisation.** Bis zur Anmeldung aus; rein lokal bleiben Sie mit `--no-cloud-sync`.',
          '**Ihr Agent.** SpecStory zeichnet nur auf; was der Agent an seinen Modellanbieter sendet, regelt der Agent.',
        ],
      },
      licenseAndCloud: {
        id: 'license-and-cloud-terms',
        title: 'Lizenz und Cloud-Bedingungen',
        content: [
          '**Die CLI ist Open Source unter Apache 2.0, während das [Repository](https://github.com/specstoryai/getspecstory) den Quellcode der Erweiterungen für Cursor und VS Code als geschlossen kennzeichnet.** Laut der [Dokumentation](https://docs.specstory.com/llms.txt) sind Erweiterungen und CLI kostenlos, die Cloud hat einen Gratistarif, und Funktionen wie Analysen und Skills hängen vom Tarif ab. Einen veröffentlichten Pro-Preis haben wir nicht gefunden.',
          'Die [Bedingungen](https://specstory.com/terms), Stand 13. Oktober 2026, sagen, dass Sie Inhaber Ihrer Sitzungsdaten bleiben. Zugleich räumen Sie SpecStory eine weltweite, gebührenfreie Lizenz ein, diese für beliebige Zwecke zu nutzen, zu ändern, zu veröffentlichen, zu verbreiten, zu verkaufen und weiterzuverkaufen, auch nach Kontoende.',
        ],
        items: [
          '**Ihre Verantwortung.** Sie versichern, diese Lizenz erteilen zu dürfen, auch für Code, der dem Arbeitgeber gehört.',
          '**Geteilte Sitzungen.** Sie sind öffentliche Webadressen, und ein Kontoinhaber wie der Arbeitgeber kann sie anlegen.',
          '**Datenschutzerklärung.** Laut [Erklärung](https://specstory.com/privacy) können synchronisierte Sitzungsdaten wie in den Bedingungen beschrieben genutzt und auch nach Löschung des Kontos aufbewahrt werden.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Laut Datenschutzerklärung darf SpecStory Sitzungsdaten, die Sie speichern oder synchronisieren, verkaufen oder weiterverkaufen; dass dies geschehen ist, sagt sie nicht. Die Lizenzklausel in den Bedingungen ist ihrem Wortlaut nach nicht auf synchronisierte Sitzungen beschränkt, auch wenn laut README ohne Anmeldung nichts in die Cloud gelangt. Lassen Sie die Bedingungen prüfen, bevor Sie ein Konto für Arbeitscode nutzen.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen und Konkurrenten',
        columns: [
          'Werkzeug',
          'Lizenz',
          'Unterschied',
        ],
        rows: [
          {
            Werkzeug: '[Wake](/de/power-local-llm/wake-review)',
            Lizenz: 'MIT',
            Unterschied: 'Desktop-App, indiziert Agentenverläufe',
          },
          {
            Werkzeug: '[LongMemory](/de/power-local-llm/longmemory-review)',
            Lizenz: 'Apache-2.0',
            Unterschied: 'Selbst gehosteter Speicher für Agenten',
          },
          {
            Werkzeug: '[Opcode](/de/power-local-llm/opcode-review)',
            Lizenz: 'AGPL-3.0',
            Unterschied: 'Desktop-Oberfläche für Claude Code',
          },
          {
            Werkzeug: '[ReMynd](/de/power-local-llm/remynd-review)',
            Lizenz: 'Proprietär',
            Unterschied: 'Zeichnet Bildschirm und Anrufe auf',
          },
        ],
        note: 'Wake liest die Sitzungsdateien, die Agenten ohnehin schreiben; SpecStory legt eine eigene Markdown-Kopie im Projekt an.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist SpecStory kostenlos?',
            a: 'Laut Entwickler sind Erweiterungen und CLI kostenlos und die Cloud hat einen Gratistarif. Manche Funktionen setzen einen Bezahltarif voraus, dessen Preis wir nicht veröffentlicht gefunden haben.',
          },
          {
            q: 'Ist SpecStory Open Source?',
            a: 'Die CLI ja, unter Apache 2.0. Den Quellcode der Erweiterungen für Cursor und VS Code kennzeichnet das Repository als geschlossen.',
          },
          {
            q: 'Wie schalte ich die Analyse von SpecStory ab?',
            a: 'CLI mit `--no-usage-analytics` starten oder `enabled = false` unter `[analytics]` in `~/.specstory/cli/config.toml` oder in der Projektkonfiguration setzen.',
          },
          {
            q: 'Funktioniert SpecStory mit lokalen Modellen?',
            a: 'SpecStory zeichnet Sitzungen auf und führt kein Modell aus. Ob eine Sitzung offline läuft, hängt von Agent und Modell ab; ein Setup mit lokalem Modell haben wir nicht geprüft.',
          },
          {
            q: 'Soll ich den Verlaufsordner in Git einchecken?',
            a: 'Erst nach Prüfung. Sitzungen können Geheimnisse oder private Angaben enthalten, die die automatische Schwärzung übersieht.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          '**SpecStory passt zu Entwicklern, die die Überlegungen hinter KI-geschriebenem Code als einfache Dateien beim Code behalten wollen.** Schalten Sie bei privater Arbeit die Analyse ab, falls Projektpfade sensibel sind, und entscheiden Sie über den Verlaufsordner.',
          'Melden Sie sich nur an, wenn die Cloud-Lizenzbedingungen für Ihren Code akzeptabel sind. Wer nur vorhandene Verläufe durchsuchen will, ist mit einem schreibgeschützten Index wie Wake schmaler bedient.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[SpecStory-Produktseite](https://specstory.com/specstory)',
          '[Installationsseite der CLI](https://specstory.com/specstory-cli)',
          '[README des Repositorys](https://github.com/specstoryai/getspecstory)',
          '[README der CLI](https://github.com/specstoryai/getspecstory/tree/dev/specstory-cli)',
          '[Analyse-Dokument](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md)',
          '[Release v2.17.0](https://github.com/specstoryai/getspecstory/releases/tag/v2.17.0)',
          '[Nutzungsbedingungen](https://specstory.com/terms)',
          '[Datenschutzerklärung](https://specstory.com/privacy)',
          '[Dokumentationsindex](https://docs.specstory.com/llms.txt)',
          '[Nutzermeldung #443](https://github.com/specstoryai/getspecstory/issues/443)',
          '[Nutzermeldung #274](https://github.com/specstoryai/getspecstory/issues/274)',
          '[Nutzermeldung #224](https://github.com/specstoryai/getspecstory/issues/224)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Testbericht Wake](/de/power-local-llm/wake-review)',
          '[Testbericht LongMemory](/de/power-local-llm/longmemory-review)',
          '[Verzeichnis lokaler KI-Apps](/de/directory)',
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
    theme: 'Coding Assistants',
    heroImage: '/images/specstory-review-hero-fr.webp',
    title: 'SpecStory : les statistiques incluent le chemin du projet',
    seoTitle: 'SpecStory : les statistiques incluent le chemin du projet',
    intro: 'SpecStory est un outil de SpecStory, Inc. qui enregistre vos conversations avec des agents de code IA sous forme de fichiers Markdown dans votre projet. Cet avis repose sur le site officiel, le dépôt, le document sur les statistiques, les conditions d’utilisation et la politique de confidentialité, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'SpecStory enregistre vos échanges avec les agents de code en Markdown. Sa CLI envoie par défaut des statistiques d’usage avec le chemin du projet.',
    twitterDescription: 'SpecStory enregistre vos échanges avec les agents de code en Markdown. Sa CLI envoie par défaut des statistiques d’usage avec le chemin du projet.',
    audience: 'Les développeurs qui utilisent des agents de code, veulent une trace locale des sessions et doivent d’abord savoir ce qui quitte leur machine.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis SpecStory',
    targetKeywords: [
      'avis SpecStory',
      'specstory cli',
      'specstory confidentialité',
      'désactiver statistiques specstory',
      'extension specstory cursor',
      'sauvegarder historique claude code',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**SpecStory enregistre les sessions de code avec l’IA dans le dossier `.specstory/history/` de votre projet, via un outil en ligne de commande ou une extension d’éditeur.** **Les statistiques d’usage de la CLI sont activées par défaut, et le document du développeur indique que chaque événement contient la ligne de commande et le chemin du projet en cours.**',
    quickAnswerTop: {
      fr: {
        question: 'SpecStory garde-t-il mes sessions de code sur mon ordinateur ?',
        answer: 'D’après le README, oui : l’historique est écrit dans votre projet et rien n’est synchronisé vers SpecStory Cloud sans inscription et connexion facultatives. Les statistiques d’usage sont un sujet distinct et sont activées par défaut dans la CLI.',
        bullets: [
          'Désactivez-les avec `--no-usage-analytics` ou dans le fichier de configuration.',
          'La synchronisation cloud est facultative ; lisez les conditions avant de vous connecter.',
          'SpecStory n’embarque aucun modèle d’IA.',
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
        label: 'Avant d’installer SpecStory',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que SpecStory ?',
        anchor: 'what-is-specstory',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Statistiques et données sortantes',
        anchor: 'analytics',
      },
      {
        label: 'Licence et conditions cloud',
        anchor: 'license-and-cloud-terms',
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
        title: 'En bref',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SpecStory consigne vos sessions avec des agents de code comme Claude Code, Codex, Cursor ou Copilot dans des fichiers Markdown consultables du dossier projet.',
          },
          {
            type: 'plain-terms',
            text: 'C’est un journal de bord de la programmation assistée : les requêtes et les décisions restent à côté du code.',
          },
        ],
        items: [
          'Maintenance : la version 2.17.0 est sortie le 6 novembre 2026, aucun avertissement de projet inactif ne s’applique.',
          'Installation : une commande sous macOS ou Linux, un binaire sous Windows ou une extension d’éditeur.',
          'Coût : les extensions et la CLI sont annoncées gratuites ; certaines fonctions cloud dépendent d’une offre payante.',
          'Éditeur : SpecStory, Inc., une société américaine.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis repose sur les documents de l’éditeur et le dépôt public. PromptQuorum n’a pas exécuté SpecStory : la fiabilité et la qualité du masquage ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer SpecStory',
        content: '**Lisez ces cinq points avant de le laisser enregistrer un projet professionnel.**',
        items: [
          '**Statistiques activées par défaut.** Le [document dédié](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md) les dit anonymes et cite la ligne de commande et le répertoire courant dans chaque événement. Désactivez-les avec `--no-usage-analytics` ou `enabled = false` sous `[analytics]`.',
          '**Secrets.** Le README de la CLI indique que les secrets sont masqués par défaut. Aucun filtre par motifs n’est complet : vérifiez les fichiers avant un commit.',
          '**Historique dans Git.** Les fichiers sont dans votre projet. Un utilisateur [signale que le dossier d’historique n’est pas ignoré par défaut](https://github.com/specstoryai/getspecstory/issues/224). Décidez s’il a sa place dans le dépôt.',
          '**Conditions cloud.** La connexion active la synchronisation par défaut. Les [conditions](https://specstory.com/terms) accordent à SpecStory une large licence sur les données de session, détaillée plus bas.',
          '**Signalements ouverts.** Un utilisateur signale que [certains messages Cursor peuvent être perdus](https://github.com/specstoryai/getspecstory/issues/443), un autre que le processus watch [expose le jeton cloud dans sa ligne de commande](https://github.com/specstoryai/getspecstory/issues/274). PromptQuorum n’a reproduit ni l’un ni l’autre.',
        ],
      },
      overview: {
        id: 'what-is-specstory',
        title: 'Qu’est-ce que SpecStory ?',
        content: [
          '**SpecStory transforme les conversations avec des agents de code en fichiers Markdown locaux, à lire, rechercher et conserver avec le code.** L’éditeur propose des extensions pour Cursor et VS Code Copilot ainsi qu’une CLI pour les agents en terminal.',
          'Le [dépôt](https://github.com/specstoryai/getspecstory) cite Claude Code, Codex CLI, Copilot CLI, Cursor CLI, Gemini CLI, Droid CLI, OpenCode, Qwen Code et d’autres. La même société vend aussi RunStory, un agent de test distinct non couvert ici.',
        ],
        items: [
          '**Capture des sessions.** Enregistrement dans `.specstory/history/`.',
          '**Recherche et reprise.** `specstory search` et `specstory resume` ; reprendre une session d’une autre machine exige une connexion Cloud et une offre Pro.',
          '**Masquage des secrets.** Activé par défaut dans la CLI, selon son README.',
          '**Skill Lore.** Permet à un agent d’exploiter les sessions passées ; Node.js 22.5 ou plus.',
          '**OpenTelemetry.** Envoie des traces seulement si un point de collecte est configuré ; le texte des requêtes est alors inclus sauf désactivation.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Sous macOS et Linux, la CLI s’installe avec Homebrew ou un script ; les utilisateurs d’éditeur installent l’extension depuis celui-ci.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Homebrew',
            'Comment l’obtenir': '`brew tap specstoryai/tap` / `brew install specstory`',
          },
          {
            Option: 'Script d’installation',
            'Comment l’obtenir': '`curl -fsSL https://specstory.com/install.sh | sh`',
          },
          {
            Option: 'Windows',
            'Comment l’obtenir': '[Binaires sur GitHub](https://github.com/specstoryai/getspecstory/releases/tag/v2.17.0)',
          },
          {
            Option: 'Cursor / VS Code',
            'Comment l’obtenir': 'Chercher "SpecStory" dans les extensions',
          },
          {
            Option: 'Skill Lore',
            'Comment l’obtenir': '`npx skills add specstoryai/getspecstory --skill lore`',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[specstory.com](https://specstory.com/specstory)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/specstoryai/getspecstory](https://github.com/specstoryai/getspecstory)',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': '[Extensions et CLI gratuites ; prix Pro non trouvé](https://docs.specstory.com/llms.txt)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[specstory.com/privacy](https://specstory.com/privacy)',
          },
        ],
        note: 'Version examinée : 2.17.0. Dernière mise à jour du projet : 6 novembre 2026, avec la publication de cette version. Le script couvre macOS et Linux, WSL compris ; selon le site, il s’installe sans droits administrateur et vérifie une somme SHA-256. Lancez ensuite `specstory check` puis `specstory run claude` (ou un autre agent).',
      },
      analytics: {
        id: 'analytics',
        title: 'Statistiques et données sortantes',
        content: [
          '**La CLI envoie des événements d’usage au service d’analyse PostHog tant que vous ne les désactivez pas.** Le [document sur les statistiques](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md) cite comme données la ligne de commande complète, le répertoire courant, l’agent, des informations système et la version, avec un identifiant stocké ou haché.',
          'Un chemin de projet peut contenir un nom de client, d’utilisateur ou de produit non annoncé. Le document n’indique pas que le texte des sessions fasse partie de ces événements.',
        ],
        items: [
          '**Vérification de version.** Selon le README de la CLI, elle a lieu au démarrage par défaut.',
          '**Synchronisation cloud.** Inactive sans connexion ; restez en local avec `--no-cloud-sync`.',
          '**Votre agent.** SpecStory ne fait qu’enregistrer ; ce que l’agent envoie à son fournisseur de modèle relève de l’agent.',
        ],
      },
      licenseAndCloud: {
        id: 'license-and-cloud-terms',
        title: 'Licence et conditions cloud',
        content: [
          '**La CLI est open source sous Apache 2.0, alors que le [dépôt](https://github.com/specstoryai/getspecstory) indique que le code des extensions Cursor et VS Code est fermé.** La [documentation](https://docs.specstory.com/llms.txt) précise qu’extensions et CLI sont gratuites, que Cloud a une offre gratuite et que des fonctions comme les analyses et les skills dépendent de l’offre. Nous n’avons trouvé aucun tarif Pro publié.',
          'Les [conditions](https://specstory.com/terms), mises à jour le 13 octobre 2026, disent que vous restez propriétaire de vos données de session. Elles accordent aussi à SpecStory une licence mondiale et gratuite pour les utiliser, modifier, publier, diffuser, vendre et revendre à toute fin, même après la fin du compte.',
        ],
        items: [
          '**Votre responsabilité.** Vous déclarez avoir le droit d’accorder cette licence, y compris pour du code appartenant à votre employeur.',
          '**Sessions partagées.** Ce sont des adresses web publiques, et le titulaire du compte, par exemple un employeur, peut en créer.',
          '**Confidentialité.** La [politique](https://specstory.com/privacy) indique que les données synchronisées peuvent être utilisées comme le prévoient les conditions et conservées après suppression du compte.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La politique de confidentialité indique que SpecStory peut vendre ou revendre les données de session que vous choisissez de stocker ou de synchroniser ; elle ne dit pas que cela a eu lieu. Le texte de la clause de licence des conditions ne se limite pas aux sessions synchronisées, même si le README affirme que rien n’atteint le Cloud sans connexion. Faites vérifier les conditions avant d’utiliser un compte pour du code professionnel.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Outil',
          'Licence',
          'Différence',
        ],
        rows: [
          {
            Outil: '[Wake](/fr/power-local-llm/wake-review)',
            Licence: 'MIT',
            Différence: 'App de bureau indexant les historiques',
          },
          {
            Outil: '[LongMemory](/fr/power-local-llm/longmemory-review)',
            Licence: 'Apache-2.0',
            Différence: 'Mémoire auto-hébergée pour agents',
          },
          {
            Outil: '[Opcode](/fr/power-local-llm/opcode-review)',
            Licence: 'AGPL-3.0',
            Différence: 'Interface de bureau pour Claude Code',
          },
          {
            Outil: '[ReMynd](/fr/power-local-llm/remynd-review)',
            Licence: 'Propriétaire',
            Différence: 'Enregistre écran et appels',
          },
        ],
        note: 'Wake lit les fichiers de session que les agents écrivent déjà ; SpecStory crée sa propre copie Markdown dans le projet.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'SpecStory est-il gratuit ?',
            a: 'Selon le développeur, les extensions et la CLI sont gratuites et Cloud propose une offre gratuite. Certaines fonctions exigent une offre payante dont nous n’avons pas trouvé le prix publié.',
          },
          {
            q: 'SpecStory est-il open source ?',
            a: 'La CLI oui, sous Apache 2.0. Le dépôt indique que le code des extensions Cursor et VS Code est fermé.',
          },
          {
            q: 'Comment désactiver les statistiques de SpecStory ?',
            a: 'Lancez la CLI avec `--no-usage-analytics` ou définissez `enabled = false` sous `[analytics]` dans `~/.specstory/cli/config.toml` ou la configuration du projet.',
          },
          {
            q: 'SpecStory fonctionne-t-il avec des modèles locaux ?',
            a: 'SpecStory enregistre les sessions et n’exécute aucun modèle. Le fonctionnement hors ligne dépend de l’agent et du modèle ; nous n’avons vérifié aucune configuration locale.',
          },
          {
            q: 'Faut-il versionner le dossier d’historique ?',
            a: 'Seulement après vérification. Les sessions peuvent contenir des secrets ou des informations privées que le masquage automatique ne repère pas.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          '**SpecStory convient aux développeurs qui veulent garder, sous forme de fichiers simples, le raisonnement derrière le code écrit avec l’IA.** Sur un travail privé, désactivez les statistiques si les chemins de projet sont sensibles et décidez du sort du dossier d’historique.',
          'Ne vous connectez que si les conditions de licence cloud sont acceptables pour votre code. Pour seulement chercher dans des historiques existants, un index en lecture seule comme Wake est plus ciblé.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Page produit SpecStory](https://specstory.com/specstory)',
          '[Page d’installation de la CLI](https://specstory.com/specstory-cli)',
          '[README du dépôt](https://github.com/specstoryai/getspecstory)',
          '[README de la CLI](https://github.com/specstoryai/getspecstory/tree/dev/specstory-cli)',
          '[Document sur les statistiques](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md)',
          '[Version v2.17.0](https://github.com/specstoryai/getspecstory/releases/tag/v2.17.0)',
          '[Conditions d’utilisation](https://specstory.com/terms)',
          '[Politique de confidentialité](https://specstory.com/privacy)',
          '[Index de la documentation](https://docs.specstory.com/llms.txt)',
          '[Signalement #443](https://github.com/specstoryai/getspecstory/issues/443)',
          '[Signalement #274](https://github.com/specstoryai/getspecstory/issues/274)',
          '[Signalement #224](https://github.com/specstoryai/getspecstory/issues/224)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur Wake](/fr/power-local-llm/wake-review)',
          '[Avis sur LongMemory](/fr/power-local-llm/longmemory-review)',
          '[Annuaire des applications d’IA locale](/fr/directory)',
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
    theme: 'Coding Assistants',
    heroImage: '/images/specstory-review-hero-es.webp',
    title: 'SpecStory: la analítica incluye la ruta de tu proyecto',
    seoTitle: 'SpecStory: la analítica incluye la ruta de tu proyecto',
    intro: 'SpecStory es una herramienta de SpecStory, Inc. que guarda tus conversaciones con agentes de programación de IA como archivos Markdown dentro del proyecto. Esta reseña se basa en la web oficial, el repositorio, el documento de analítica, los términos y la política de privacidad, leídos el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni probado.',
    metaDescription: 'SpecStory guarda las charlas con agentes de programación en Markdown. Su CLI envía por defecto analítica de uso con la ruta del proyecto si no la apagas.',
    twitterDescription: 'SpecStory guarda las charlas con agentes de programación en Markdown. Su CLI envía por defecto analítica de uso con la ruta del proyecto si no la apagas.',
    audience: 'Desarrolladores que usan agentes de programación, quieren un registro local de las sesiones y necesitan saber antes qué sale de su equipo.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña SpecStory',
    targetKeywords: [
      'reseña SpecStory',
      'specstory cli',
      'specstory privacidad',
      'desactivar analítica specstory',
      'extensión specstory cursor',
      'guardar historial claude code',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**SpecStory guarda las sesiones de programación con IA en la carpeta `.specstory/history/` de tu proyecto, con una herramienta de terminal o una extensión del editor.** **La CLI trae activada la analítica de uso, y el documento del propio desarrollador dice que cada evento incluye la línea de órdenes y la ruta del proyecto actual.**',
    quickAnswerTop: {
      es: {
        question: '¿SpecStory mantiene mis sesiones de código en mi equipo?',
        answer: 'Según el README, sí: el historial se escribe en tu proyecto y nada se sincroniza con SpecStory Cloud sin un registro e inicio de sesión opcionales. La analítica de uso es un asunto aparte y viene activada en la CLI.',
        bullets: [
          'Desactívala con `--no-usage-analytics` o en el archivo de configuración.',
          'La sincronización en la nube es opcional; lee los términos antes de iniciar sesión.',
          'SpecStory no incluye ningún modelo de IA propio.',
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
        label: 'Antes de instalar SpecStory',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es SpecStory?',
        anchor: 'what-is-specstory',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Analítica y datos que salen de tu equipo',
        anchor: 'analytics',
      },
      {
        label: 'Licencia y términos de la nube',
        anchor: 'license-and-cloud-terms',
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
        title: 'En resumen',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SpecStory registra tus sesiones con agentes como Claude Code, Codex, Cursor o Copilot en archivos Markdown con búsqueda dentro de la carpeta del proyecto.',
          },
          {
            type: 'plain-terms',
            text: 'Es un cuaderno de bitácora de la programación con IA: las peticiones y decisiones quedan junto al código.',
          },
        ],
        items: [
          'Mantenimiento: la versión 2.17.0 se publicó el 6 de noviembre de 2026, así que no hay aviso de proyecto parado.',
          'Instalación: una orden en macOS o Linux, un binario en Windows o una extensión del editor.',
          'Coste: las extensiones y la CLI figuran como gratuitas; algunas funciones de la nube dependen de un plan de pago.',
          'Fabricante: SpecStory, Inc., una empresa estadounidense.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La reseña se apoya en los documentos del fabricante y el repositorio público. PromptQuorum no ha ejecutado SpecStory, así que no valora su fiabilidad ni la calidad del ocultado.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar SpecStory',
        content: '**Lee estos cinco puntos antes de dejar que grabe un proyecto de trabajo.**',
        items: [
          '**Analítica activada por defecto.** El [documento de analítica](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md) la llama anónima e incluye la línea de órdenes y el directorio actual en cada evento. Desactívala con `--no-usage-analytics` o `enabled = false` en `[analytics]`.',
          '**Secretos.** El README de la CLI dice que se ocultan por defecto. Ningún filtro por patrones es completo: revisa los archivos antes de hacer commit.',
          '**Historial en Git.** Los archivos están dentro del proyecto. Un usuario [señala que la carpeta del historial no se ignora por defecto](https://github.com/specstoryai/getspecstory/issues/224). Decide si debe estar en tu repositorio.',
          '**Términos de la nube.** Al iniciar sesión, la sincronización queda activa. Los [términos](https://specstory.com/terms) dan a SpecStory una licencia amplia sobre los datos de sesión, explicada abajo.',
          '**Informes abiertos.** Un usuario avisa de que [pueden perderse algunos registros de chat de Cursor](https://github.com/specstoryai/getspecstory/issues/443) y otro de que el proceso watch [muestra el token de la nube en su línea de órdenes](https://github.com/specstoryai/getspecstory/issues/274). PromptQuorum no los ha reproducido.',
        ],
      },
      overview: {
        id: 'what-is-specstory',
        title: '¿Qué es SpecStory?',
        content: [
          '**SpecStory convierte las conversaciones con agentes en archivos Markdown locales que puedes leer, buscar y guardar con el código.** El fabricante ofrece extensiones para Cursor y VS Code Copilot y una CLI para agentes de terminal.',
          'El [repositorio](https://github.com/specstoryai/getspecstory) enumera Claude Code, Codex CLI, Copilot CLI, Cursor CLI, Gemini CLI, Droid CLI, OpenCode, Qwen Code y otros. La misma empresa vende además RunStory, un agente de control de calidad aparte que esta reseña no cubre.',
        ],
        items: [
          '**Captura de sesiones.** Guarda en `.specstory/history/`.',
          '**Buscar y reanudar.** `specstory search` y `specstory resume`; reanudar una sesión de otro equipo exige iniciar sesión en la nube y un plan Pro.',
          '**Ocultado de secretos.** Activado por defecto en la CLI, según su README.',
          '**Skill Lore.** Permite que un agente use sesiones anteriores; requiere Node.js 22.5 o superior.',
          '**OpenTelemetry.** Solo envía trazas si configuras un destino; entonces incluye el texto de las peticiones salvo que lo apagues.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**En macOS y Linux la CLI se instala con Homebrew o un script; en el editor se instala la extensión desde dentro.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            Opción: 'Homebrew',
            'Cómo conseguirlo': '`brew tap specstoryai/tap` / `brew install specstory`',
          },
          {
            Opción: 'Script de instalación',
            'Cómo conseguirlo': '`curl -fsSL https://specstory.com/install.sh | sh`',
          },
          {
            Opción: 'Windows',
            'Cómo conseguirlo': '[Binarios en GitHub](https://github.com/specstoryai/getspecstory/releases/tag/v2.17.0)',
          },
          {
            Opción: 'Cursor / VS Code',
            'Cómo conseguirlo': 'Buscar "SpecStory" en Extensiones',
          },
          {
            Opción: 'Skill Lore',
            'Cómo conseguirlo': '`npx skills add specstoryai/getspecstory --skill lore`',
          },
          {
            Opción: 'Sitio web',
            'Cómo conseguirlo': '[specstory.com](https://specstory.com/specstory)',
          },
          {
            Opción: 'Código fuente',
            'Cómo conseguirlo': '[github.com/specstoryai/getspecstory](https://github.com/specstoryai/getspecstory)',
          },
          {
            Opción: 'Precio',
            'Cómo conseguirlo': '[Extensiones y CLI gratis; sin precio Pro localizado](https://docs.specstory.com/llms.txt)',
          },
          {
            Opción: 'Privacidad',
            'Cómo conseguirlo': '[specstory.com/privacy](https://specstory.com/privacy)',
          },
        ],
        note: 'Versión analizada: 2.17.0. Última actualización del proyecto: 6 de noviembre de 2026, con la publicación de esa versión. El script sirve para macOS y Linux, incluido WSL; según la web, instala sin permisos de administrador y comprueba una suma SHA-256. Después ejecuta `specstory check` y `specstory run claude` (u otro agente).',
      },
      analytics: {
        id: 'analytics',
        title: 'Analítica y datos que salen de tu equipo',
        content: [
          '**La CLI envía eventos de uso al servicio de analítica PostHog mientras no la desactives.** El [documento de analítica](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md) enumera como datos la línea de órdenes completa, el directorio actual, el agente, datos del sistema operativo y la versión, con un identificador guardado o cifrado por hash.',
          'La ruta de un proyecto puede contener el nombre de un cliente, de un usuario o de un producto sin anunciar. El documento no dice que el texto de las sesiones forme parte de estos eventos.',
        ],
        items: [
          '**Comprobación de versión.** Según el README de la CLI, se hace al arrancar por defecto.',
          '**Sincronización en la nube.** Inactiva sin inicio de sesión; quédate en local con `--no-cloud-sync`.',
          '**Tu agente.** SpecStory solo graba; lo que el agente envía a su proveedor de modelos depende del agente.',
        ],
      },
      licenseAndCloud: {
        id: 'license-and-cloud-terms',
        title: 'Licencia y términos de la nube',
        content: [
          '**La CLI es de código abierto con Apache 2.0, mientras el [repositorio](https://github.com/specstoryai/getspecstory) marca como cerrado el código de las extensiones de Cursor y VS Code.** La [documentación](https://docs.specstory.com/llms.txt) indica que extensiones y CLI son gratuitas, que la nube tiene un plan gratuito y que funciones como analíticas y skills dependen del plan. No encontramos ningún precio Pro publicado.',
          'Los [términos](https://specstory.com/terms), actualizados el 13 de octubre de 2026, dicen que conservas la propiedad de tus datos de sesión. También conceden a SpecStory una licencia mundial y sin regalías para usarlos, modificarlos, publicarlos, distribuirlos, venderlos y revenderlos con cualquier fin, incluso tras cerrar la cuenta.',
        ],
        items: [
          '**Tu responsabilidad.** Declaras tener derecho a conceder esa licencia, también sobre código de tu empleador.',
          '**Sesiones compartidas.** Son direcciones web públicas, y el titular de la cuenta, como un empleador, puede crearlas.',
          '**Privacidad.** La [política](https://specstory.com/privacy) dice que los datos sincronizados pueden usarse como describen los términos y conservarse tras borrar la cuenta.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La política de privacidad dice que SpecStory puede vender o revender los datos de sesión que decidas guardar o sincronizar; no dice que lo haya hecho. La redacción de la cláusula de licencia de los términos no se limita a sesiones sincronizadas, aunque el README afirma que nada llega a la nube sin iniciar sesión. Haz revisar los términos antes de usar una cuenta con código de trabajo.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Herramienta',
          'Licencia',
          'En qué difiere',
        ],
        rows: [
          {
            Herramienta: '[Wake](/es/power-local-llm/wake-review)',
            Licencia: 'MIT',
            'En qué difiere': 'App de escritorio que indexa historiales',
          },
          {
            Herramienta: '[LongMemory](/es/power-local-llm/longmemory-review)',
            Licencia: 'Apache-2.0',
            'En qué difiere': 'Memoria autoalojada para agentes',
          },
          {
            Herramienta: '[Opcode](/es/power-local-llm/opcode-review)',
            Licencia: 'AGPL-3.0',
            'En qué difiere': 'Interfaz de escritorio para Claude Code',
          },
          {
            Herramienta: '[ReMynd](/es/power-local-llm/remynd-review)',
            Licencia: 'Propietaria',
            'En qué difiere': 'Graba pantalla y llamadas',
          },
        ],
        note: 'Wake lee los archivos de sesión que los agentes ya escriben; SpecStory crea su propia copia en Markdown en el proyecto.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿SpecStory es gratis?',
            a: 'Según el desarrollador, las extensiones y la CLI son gratuitas y la nube tiene un plan gratuito. Algunas funciones exigen un plan de pago cuyo precio no hemos encontrado publicado.',
          },
          {
            q: '¿SpecStory es de código abierto?',
            a: 'La CLI sí, con Apache 2.0. El repositorio marca como cerrado el código de las extensiones de Cursor y VS Code.',
          },
          {
            q: '¿Cómo desactivo la analítica de SpecStory?',
            a: 'Ejecuta la CLI con `--no-usage-analytics` o pon `enabled = false` en `[analytics]` en `~/.specstory/cli/config.toml` o en la configuración del proyecto.',
          },
          {
            q: '¿Funciona SpecStory con modelos locales?',
            a: 'SpecStory graba sesiones y no ejecuta ningún modelo. Que una sesión funcione sin conexión depende del agente y del modelo; no hemos comprobado ninguna configuración local.',
          },
          {
            q: '¿Debo subir la carpeta del historial a Git?',
            a: 'Solo después de revisarla. Las sesiones pueden contener secretos o datos privados que el ocultado automático pasa por alto.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          '**SpecStory encaja con quien quiere conservar junto al código, en archivos sencillos, el razonamiento detrás del código escrito con IA.** En trabajo privado, apaga la analítica si las rutas son sensibles y decide qué hacer con la carpeta del historial.',
          'Inicia sesión solo si los términos de licencia de la nube son aceptables para tu código. Si solo quieres buscar en historiales ya existentes, un índice de solo lectura como Wake es más acotado.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Página de SpecStory](https://specstory.com/specstory)',
          '[Instalación de la CLI](https://specstory.com/specstory-cli)',
          '[README del repositorio](https://github.com/specstoryai/getspecstory)',
          '[README de la CLI](https://github.com/specstoryai/getspecstory/tree/dev/specstory-cli)',
          '[Documento de analítica](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md)',
          '[Versión v2.17.0](https://github.com/specstoryai/getspecstory/releases/tag/v2.17.0)',
          '[Términos del servicio](https://specstory.com/terms)',
          '[Política de privacidad](https://specstory.com/privacy)',
          '[Índice de documentación](https://docs.specstory.com/llms.txt)',
          '[Informe de usuario #443](https://github.com/specstoryai/getspecstory/issues/443)',
          '[Informe de usuario #274](https://github.com/specstoryai/getspecstory/issues/274)',
          '[Informe de usuario #224](https://github.com/specstoryai/getspecstory/issues/224)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Wake](/es/power-local-llm/wake-review)',
          '[Reseña de LongMemory](/es/power-local-llm/longmemory-review)',
          '[Directorio de apps de IA local](/es/directory)',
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
    theme: 'Coding Assistants',
    heroImage: '/images/specstory-review-hero-pt.webp',
    title: 'SpecStory: a análise de uso inclui o caminho do projeto',
    seoTitle: 'SpecStory: a análise de uso inclui o caminho do projeto',
    intro: 'SpecStory é uma ferramenta da SpecStory, Inc. que salva suas conversas com agentes de programação de IA como arquivos Markdown dentro do projeto. Esta análise se baseia no site oficial, no repositório, no documento de métricas, nos termos e na política de privacidade, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou a ferramenta.',
    metaDescription: 'O SpecStory salva conversas com agentes de código em Markdown. A CLI envia por padrão dados de uso com o caminho do projeto, se você não desativar.',
    twitterDescription: 'O SpecStory salva conversas com agentes de código em Markdown. A CLI envia por padrão dados de uso com o caminho do projeto, se você não desativar.',
    audience: 'Desenvolvedores que usam agentes de código, querem um registro local das sessões e precisam saber antes o que sai do computador.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise SpecStory',
    targetKeywords: [
      'análise SpecStory',
      'specstory cli',
      'specstory privacidade',
      'desativar métricas specstory',
      'extensão specstory cursor',
      'salvar histórico claude code',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O SpecStory grava as sessões de programação com IA na pasta `.specstory/history/` do seu projeto, por uma ferramenta de linha de comando ou extensão do editor.** **A CLI vem com a análise de uso ligada, e o documento do próprio desenvolvedor diz que cada evento inclui a linha de comando e o caminho do projeto atual.**',
    quickAnswerTop: {
      pt: {
        question: 'O SpecStory mantém minhas sessões de código no meu computador?',
        answer: 'Segundo o README, sim: o histórico é gravado no seu projeto e nada é sincronizado com o SpecStory Cloud sem cadastro e login opcionais. A análise de uso é outro assunto e vem ligada na CLI.',
        bullets: [
          'Desligue com `--no-usage-analytics` ou no arquivo de configuração.',
          'A sincronização na nuvem é opcional; leia os termos antes de entrar.',
          'O SpecStory não traz um modelo de IA próprio.',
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
        label: 'Antes de instalar o SpecStory',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o SpecStory?',
        anchor: 'what-is-specstory',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Métricas e o que sai do computador',
        anchor: 'analytics',
      },
      {
        label: 'Licença e termos da nuvem',
        anchor: 'license-and-cloud-terms',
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
        title: 'Resumo',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O SpecStory registra suas sessões com agentes como Claude Code, Codex, Cursor ou Copilot em arquivos Markdown pesquisáveis na pasta do projeto.',
          },
          {
            type: 'plain-terms',
            text: 'É um diário de bordo da programação com IA: os pedidos e as decisões ficam junto do código.',
          },
        ],
        items: [
          'Manutenção: a versão 2.17.0 saiu em 6 de novembro de 2026, então não há aviso de projeto parado.',
          'Instalação: um comando no macOS ou Linux, um binário no Windows ou uma extensão do editor.',
          'Custo: as extensões e a CLI são anunciadas como gratuitas; alguns recursos de nuvem dependem de plano pago.',
          'Fabricante: SpecStory, Inc., uma empresa dos Estados Unidos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A análise se apoia nos documentos do fabricante e no repositório público. A PromptQuorum não executou o SpecStory; confiabilidade e qualidade da ocultação não foram avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o SpecStory',
        content: '**Leia estes cinco pontos antes de deixar a ferramenta gravar um projeto de trabalho.**',
        items: [
          '**Análise ligada por padrão.** O [documento de métricas](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md) a chama de anônima e lista a linha de comando e o diretório atual em cada evento. Desligue com `--no-usage-analytics` ou `enabled = false` em `[analytics]`.',
          '**Segredos.** O README da CLI diz que são ocultados por padrão. Nenhum filtro por padrões é completo: confira os arquivos antes do commit.',
          '**Histórico no Git.** Os arquivos ficam dentro do projeto. Um usuário [aponta que a pasta de histórico não é ignorada por padrão](https://github.com/specstoryai/getspecstory/issues/224). Decida se ela pertence ao repositório.',
          '**Termos da nuvem.** Ao entrar, a sincronização fica ligada. Os [termos](https://specstory.com/terms) dão à SpecStory uma licença ampla sobre os dados de sessão, explicada abaixo.',
          '**Relatos em aberto.** Um usuário relata que [alguns registros de chat do Cursor podem se perder](https://github.com/specstoryai/getspecstory/issues/443) e outro que o processo watch [mostra o token da nuvem na linha de comando](https://github.com/specstoryai/getspecstory/issues/274). A PromptQuorum não reproduziu nenhum dos dois.',
        ],
      },
      overview: {
        id: 'what-is-specstory',
        title: 'O que é o SpecStory?',
        content: [
          '**O SpecStory transforma conversas com agentes em arquivos Markdown locais que você pode ler, pesquisar e guardar com o código.** O fabricante oferece extensões para Cursor e VS Code Copilot e uma CLI para agentes de terminal.',
          'O [repositório](https://github.com/specstoryai/getspecstory) lista Claude Code, Codex CLI, Copilot CLI, Cursor CLI, Gemini CLI, Droid CLI, OpenCode, Qwen Code e outros. A mesma empresa também vende o RunStory, um agente de testes separado que esta análise não cobre.',
        ],
        items: [
          '**Captura de sessões.** Grava em `.specstory/history/`.',
          '**Buscar e retomar.** `specstory search` e `specstory resume`; retomar uma sessão de outra máquina exige login na nuvem e plano Pro.',
          '**Ocultação de segredos.** Ligada por padrão na CLI, segundo o README.',
          '**Skill Lore.** Permite que um agente use sessões anteriores; requer Node.js 22.5 ou superior.',
          '**OpenTelemetry.** Só envia rastros se você configurar um destino; então inclui o texto dos pedidos, a menos que você desligue.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**No macOS e no Linux a CLI é instalada com Homebrew ou um script; no editor, a extensão é instalada por dentro dele.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Homebrew',
            'Como obter': '`brew tap specstoryai/tap` / `brew install specstory`',
          },
          {
            Opção: 'Script de instalação',
            'Como obter': '`curl -fsSL https://specstory.com/install.sh | sh`',
          },
          {
            Opção: 'Windows',
            'Como obter': '[Binários no GitHub](https://github.com/specstoryai/getspecstory/releases/tag/v2.17.0)',
          },
          {
            Opção: 'Cursor / VS Code',
            'Como obter': 'Buscar "SpecStory" em Extensões',
          },
          {
            Opção: 'Skill Lore',
            'Como obter': '`npx skills add specstoryai/getspecstory --skill lore`',
          },
          {
            Opção: 'Site',
            'Como obter': '[specstory.com](https://specstory.com/specstory)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[github.com/specstoryai/getspecstory](https://github.com/specstoryai/getspecstory)',
          },
          {
            Opção: 'Preço',
            'Como obter': '[Extensões e CLI grátis; preço Pro não encontrado](https://docs.specstory.com/llms.txt)',
          },
          {
            Opção: 'Privacidade',
            'Como obter': '[specstory.com/privacy](https://specstory.com/privacy)',
          },
        ],
        note: 'Versão analisada: 2.17.0. Última atualização do projeto: 6 de novembro de 2026, com o lançamento dessa versão. O script atende macOS e Linux, inclusive WSL; segundo o site, instala sem direitos de administrador e confere uma soma SHA-256. Depois execute `specstory check` e `specstory run claude` (ou outro agente).',
      },
      analytics: {
        id: 'analytics',
        title: 'Métricas e o que sai do computador',
        content: [
          '**A CLI envia eventos de uso ao serviço de análise PostHog enquanto você não desativar.** O [documento de métricas](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md) lista como dados a linha de comando completa, o diretório atual, o agente, dados do sistema operacional e a versão, com um identificador salvo ou gerado por hash.',
          'O caminho de um projeto pode conter nome de cliente, de usuário ou de produto não anunciado. O documento não diz que o texto das sessões faz parte desses eventos.',
        ],
        items: [
          '**Verificação de versão.** Segundo o README da CLI, ocorre na inicialização por padrão.',
          '**Sincronização na nuvem.** Desligada sem login; fique local com `--no-cloud-sync`.',
          '**Seu agente.** O SpecStory apenas grava; o que o agente envia ao provedor do modelo depende do agente.',
        ],
      },
      licenseAndCloud: {
        id: 'license-and-cloud-terms',
        title: 'Licença e termos da nuvem',
        content: [
          '**A CLI é de código aberto sob Apache 2.0, enquanto o [repositório](https://github.com/specstoryai/getspecstory) marca como fechado o código das extensões do Cursor e do VS Code.** A [documentação](https://docs.specstory.com/llms.txt) informa que extensões e CLI são gratuitas, que a nuvem tem plano gratuito e que recursos como métricas e skills dependem do plano. Não encontramos preço Pro publicado.',
          'Os [termos](https://specstory.com/terms), atualizados em 13 de outubro de 2026, dizem que você continua dono dos dados de sessão. Também concedem à SpecStory uma licença mundial e isenta de royalties para usar, modificar, publicar, distribuir, vender e revender esses dados para qualquer fim, mesmo após o fim da conta.',
        ],
        items: [
          '**Sua responsabilidade.** Você declara ter o direito de conceder essa licença, inclusive sobre código do empregador.',
          '**Sessões compartilhadas.** São endereços públicos na web, e o titular da conta, como um empregador, pode criá-las.',
          '**Privacidade.** A [política](https://specstory.com/privacy) diz que os dados sincronizados podem ser usados como os termos descrevem e mantidos após a exclusão da conta.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A política de privacidade diz que a SpecStory pode vender ou revender os dados de sessão que você decidir armazenar ou sincronizar; ela não diz que isso tenha ocorrido. O texto da cláusula de licença dos termos não se limita a sessões sincronizadas, embora o README afirme que nada chega à nuvem sem login. Mande revisar os termos antes de usar uma conta com código de trabalho.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Ferramenta',
          'Licença',
          'O que muda',
        ],
        rows: [
          {
            Ferramenta: '[Wake](/pt/power-local-llm/wake-review)',
            Licença: 'MIT',
            'O que muda': 'App de desktop que indexa históricos',
          },
          {
            Ferramenta: '[LongMemory](/pt/power-local-llm/longmemory-review)',
            Licença: 'Apache-2.0',
            'O que muda': 'Memória auto-hospedada para agentes',
          },
          {
            Ferramenta: '[Opcode](/pt/power-local-llm/opcode-review)',
            Licença: 'AGPL-3.0',
            'O que muda': 'Interface de desktop para Claude Code',
          },
          {
            Ferramenta: '[ReMynd](/pt/power-local-llm/remynd-review)',
            Licença: 'Proprietária',
            'O que muda': 'Grava tela e chamadas',
          },
        ],
        note: 'O Wake lê os arquivos de sessão que os agentes já gravam; o SpecStory cria a própria cópia em Markdown no projeto.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O SpecStory é gratuito?',
            a: 'Segundo o desenvolvedor, as extensões e a CLI são gratuitas e a nuvem tem plano gratuito. Alguns recursos exigem plano pago, cujo preço não encontramos publicado.',
          },
          {
            q: 'O SpecStory é de código aberto?',
            a: 'A CLI sim, sob Apache 2.0. O repositório marca como fechado o código das extensões do Cursor e do VS Code.',
          },
          {
            q: 'Como desligo a análise de uso do SpecStory?',
            a: 'Execute a CLI com `--no-usage-analytics` ou defina `enabled = false` em `[analytics]` em `~/.specstory/cli/config.toml` ou na configuração do projeto.',
          },
          {
            q: 'O SpecStory funciona com modelos locais?',
            a: 'O SpecStory grava sessões e não executa modelo algum. Se uma sessão funciona offline depende do agente e do modelo; não verificamos nenhuma configuração local.',
          },
          {
            q: 'Devo versionar a pasta de histórico no Git?',
            a: 'Só depois de conferir. As sessões podem conter segredos ou dados privados que a ocultação automática não percebe.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          '**O SpecStory serve para quem quer guardar junto do código, em arquivos simples, o raciocínio por trás do código escrito com IA.** Em trabalho privado, desligue a análise se os caminhos forem sensíveis e decida o destino da pasta de histórico.',
          'Faça login apenas se os termos de licença da nuvem forem aceitáveis para o seu código. Para só pesquisar históricos que já existem, um índice somente leitura como o Wake é mais enxuto.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Página do SpecStory](https://specstory.com/specstory)',
          '[Instalação da CLI](https://specstory.com/specstory-cli)',
          '[README do repositório](https://github.com/specstoryai/getspecstory)',
          '[README da CLI](https://github.com/specstoryai/getspecstory/tree/dev/specstory-cli)',
          '[Documento de métricas](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md)',
          '[Versão v2.17.0](https://github.com/specstoryai/getspecstory/releases/tag/v2.17.0)',
          '[Termos de serviço](https://specstory.com/terms)',
          '[Política de privacidade](https://specstory.com/privacy)',
          '[Índice da documentação](https://docs.specstory.com/llms.txt)',
          '[Relato de usuário #443](https://github.com/specstoryai/getspecstory/issues/443)',
          '[Relato de usuário #274](https://github.com/specstoryai/getspecstory/issues/274)',
          '[Relato de usuário #224](https://github.com/specstoryai/getspecstory/issues/224)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Wake](/pt/power-local-llm/wake-review)',
          '[Análise do LongMemory](/pt/power-local-llm/longmemory-review)',
          '[Diretório de apps de IA local](/pt/directory)',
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
    theme: 'Coding Assistants',
    heroImage: '/images/specstory-review-hero-ja.webp',
    title: 'SpecStory：利用分析にプロジェクトのパスが含まれる',
    seoTitle: 'SpecStory：利用分析にプロジェクトのパスが含まれる',
    intro: 'SpecStoryは、AIコーディングエージェントとの会話をMarkdownファイルとしてプロジェクト内に保存する、SpecStory, Inc.のツールです。本レビューは2026年12月25日に確認した公式サイト、リポジトリ、利用分析の説明文書、利用規約、プライバシーポリシーに基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'SpecStoryはコーディングエージェントとの会話をMarkdownでプロジェクトに保存します。CLIは初期設定で利用分析を送信し、プロジェクトのパスも含まれます。停止は設定かオプションで行います。',
    twitterDescription: 'SpecStoryはコーディングエージェントとの会話をMarkdownでプロジェクトに保存します。CLIは初期設定で利用分析を送信し、プロジェクトのパスも含まれます。停止は設定かオプションで行います。',
    audience: 'コーディングエージェントを使い、セッションの記録を手元に残したいが、まず何がPCの外に出るのかを知りたい開発者。',
    readTime: '約6分',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SpecStory レビュー',
    targetKeywords: [
      'SpecStory レビュー',
      'specstory cli',
      'specstory プライバシー',
      'specstory 利用分析 停止',
      'specstory cursor 拡張機能',
      'claude code 履歴 保存',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**SpecStoryは、コマンドラインツールかエディタ拡張機能を使い、AIコーディングのセッションをプロジェクトの`.specstory/history/`フォルダに保存します。** **CLIの利用分析は初期状態で有効で、開発元の文書には各イベントにコマンドラインと現在のプロジェクトのパスが含まれると記されています。**',
    quickAnswerTop: {
      ja: {
        question: 'SpecStoryはコーディングのセッションを自分のPCに保存しますか？',
        answer: 'READMEによれば保存します。履歴はプロジェクト内に書き込まれ、任意の登録とログインをしない限りSpecStory Cloudには同期されません。利用分析は別の話で、CLIでは初期状態で有効です。',
        bullets: [
          '利用分析は`--no-usage-analytics`か設定ファイルで停止できます。',
          'クラウド同期は任意です。ログイン前に規約を読んでください。',
          'SpecStory自体にAIモデルは含まれません。',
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
        label: 'SpecStoryをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'SpecStoryとは',
        anchor: 'what-is-specstory',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '利用分析と外部に送られる情報',
        anchor: 'analytics',
      },
      {
        label: 'ライセンスとクラウドの規約',
        anchor: 'license-and-cloud-terms',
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
        label: '結論',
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
        title: '要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SpecStoryは、Claude Code、Codex、Cursor、Copilotなどのコーディングエージェントとのセッションを、検索できるMarkdownファイルとしてプロジェクトフォルダに記録します。',
          },
          {
            type: 'plain-terms',
            text: 'AIを使ったプログラミングの作業日誌のようなもので、指示と判断の記録がコードの隣に残ります。',
          },
        ],
        items: [
          '保守状況：2026年11月6日にバージョン2.17.0が公開されたため、更新停止の警告は対象外です。',
          '導入：macOSとLinuxは1コマンド、Windowsはバイナリの取得、またはエディタ拡張機能。',
          '費用：拡張機能とCLIは無料とされ、一部のクラウド機能は有料プランが必要です。',
          '開発元：米国企業のSpecStory, Inc.。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本レビューは開発元の資料と公開リポジトリに基づきます。PromptQuorumはSpecStoryを実行していないため、信頼性や秘匿化の精度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'SpecStoryをインストールする前に',
        content: '**業務のプロジェクトを記録させる前に、次の5点を確認してください。**',
        items: [
          '**利用分析は初期状態で有効。** [説明文書](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md)では匿名とされ、すべてのイベントにコマンドラインと現在の作業ディレクトリが含まれます。`--no-usage-analytics`か、`[analytics]`の`enabled = false`で停止します。',
          '**秘密情報。** CLIのREADMEによれば初期状態で伏せ字処理されます。パターン方式の検出は完全ではないため、コミット前に内容を確認してください。',
          '**Gitの履歴。** ファイルはプロジェクト内に置かれます。[履歴フォルダが初期状態で無視対象にならないという利用者の指摘](https://github.com/specstoryai/getspecstory/issues/224)があります。リポジトリに含めるか決めてください。',
          '**クラウドの規約。** ログインすると同期が初期状態で有効になります。[利用規約](https://specstory.com/terms)はセッションデータについて広いライセンスをSpecStoryに与えます（後述）。',
          '**未解決の利用者報告。** [Cursorのチャット記録の一部が欠落しうる](https://github.com/specstoryai/getspecstory/issues/443)との報告と、watchプロセスが[クラウドのトークンをコマンドラインに表示する](https://github.com/specstoryai/getspecstory/issues/274)との報告があります。PromptQuorumは再現していません。',
        ],
      },
      overview: {
        id: 'what-is-specstory',
        title: 'SpecStoryとは',
        content: [
          '**SpecStoryはコーディングエージェントとの会話を手元のMarkdownファイルに変え、読んだり検索したりコードと一緒に保管したりできるようにします。** CursorとVS Code Copilot向けの拡張機能と、ターミナル型エージェント向けのCLIがあります。',
          '[リポジトリ](https://github.com/specstoryai/getspecstory)には、Claude Code、Codex CLI、Copilot CLI、Cursor CLI、Gemini CLI、Droid CLI、OpenCode、Qwen Codeなどが挙げられています。同社は別製品のQAエージェントRunStoryも販売していますが、本レビューの対象外です。',
        ],
        items: [
          '**セッションの記録。** `.specstory/history/`に保存します。',
          '**検索と再開。** `specstory search`と`specstory resume`。別のPCのセッションを再開するにはCloudへのログインとProプランが必要です。',
          '**秘密情報の伏せ字化。** READMEによればCLIで初期状態から有効です。',
          '**Loreスキル。** 過去のセッションをエージェントが参照できます。Node.js 22.5以上が必要です。',
          '**OpenTelemetry。** 送信先を設定した場合のみトレースを送ります。その場合、無効にしない限り指示の本文も含まれます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**macOSとLinuxではHomebrewかスクリプトでCLIを導入し、エディタではエディタ内から拡張機能を追加します。**',
        ],
        columns: [
          '方法',
          '入手手順',
        ],
        rows: [
          {
            '方法': 'Homebrew',
            '入手手順': '`brew tap specstoryai/tap` / `brew install specstory`',
          },
          {
            '方法': '導入スクリプト',
            '入手手順': '`curl -fsSL https://specstory.com/install.sh | sh`',
          },
          {
            '方法': 'Windows',
            '入手手順': '[GitHubのバイナリ](https://github.com/specstoryai/getspecstory/releases/tag/v2.17.0)',
          },
          {
            '方法': 'Cursor / VS Code',
            '入手手順': '拡張機能で「SpecStory」を検索',
          },
          {
            '方法': 'Loreスキル',
            '入手手順': '`npx skills add specstoryai/getspecstory --skill lore`',
          },
          {
            '方法': '公式サイト',
            '入手手順': '[specstory.com](https://specstory.com/specstory)',
          },
          {
            '方法': 'ソースコード',
            '入手手順': '[github.com/specstoryai/getspecstory](https://github.com/specstoryai/getspecstory)',
          },
          {
            '方法': '価格',
            '入手手順': '[拡張機能とCLIは無料。Proの価格は未確認](https://docs.specstory.com/llms.txt)',
          },
          {
            '方法': 'プライバシー',
            '入手手順': '[specstory.com/privacy](https://specstory.com/privacy)',
          },
        ],
        note: '確認した版：2.17.0。最終更新：2026年11月6日の同版のリリース。スクリプトはWSLを含むmacOSとLinuxに対応します。公式サイトによれば管理者権限なしで導入され、SHA-256のチェックサムを検証します。導入後は`specstory check`と`specstory run claude`（または他のエージェント）を実行します。',
      },
      analytics: {
        id: 'analytics',
        title: '利用分析と外部に送られる情報',
        content: [
          '**CLIは、停止しない限り利用イベントを分析サービスのPostHogに送ります。** [説明文書](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md)は、送信内容として完全なコマンドライン、現在の作業ディレクトリ、エージェント、OSの情報、バージョン、および保存またはハッシュ化した識別子を挙げています。',
          'プロジェクトのパスには、顧客名、ユーザー名、未発表の製品名が含まれることがあります。セッションの本文がこの分析イベントに含まれるとは書かれていません。',
        ],
        items: [
          '**バージョン確認。** CLIのREADMEによれば、初期状態で起動時に新版を確認します。',
          '**クラウド同期。** ログインするまで無効です。`--no-cloud-sync`で手元だけに保てます。',
          '**エージェント側。** SpecStoryは記録するだけです。エージェントがモデル提供元に送る内容は、そのエージェントに依存します。',
        ],
      },
      licenseAndCloud: {
        id: 'license-and-cloud-terms',
        title: 'ライセンスとクラウドの規約',
        content: [
          '**CLIはApache 2.0のオープンソースですが、[リポジトリ](https://github.com/specstoryai/getspecstory)ではCursorとVS Codeの拡張機能のソースは非公開と示されています。** [ドキュメント](https://docs.specstory.com/llms.txt)によれば拡張機能とCLIは無料で、Cloudには無料プランがあり、分析やスキルなどの機能はプランによります。公開されたProの価格は確認できませんでした。',
          '2026年10月13日更新の[利用規約](https://specstory.com/terms)は、セッションデータの所有権は利用者に残るとしています。一方で、あらゆる目的で利用、改変、公開、配布、販売、再販売できる、全世界かつ無償のライセンスをSpecStoryに与え、アカウント終了後も有効としています。',
        ],
        items: [
          '**利用者の責任。** 勤務先が所有するコードも含め、このライセンスを与える権利があると表明することになります。',
          '**共有セッション。** 公開のWebアドレスになり、勤務先などのアカウント所有者が作成できます。',
          '**プライバシー。** [ポリシー](https://specstory.com/privacy)は、同期したデータが規約の定めるとおりに利用され、アカウント削除後も保持されうるとしています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'プライバシーポリシーは、利用者が保存または同期を選んだセッションデータをSpecStoryが販売・再販売することがあるとしていますが、実際に販売したとは述べていません。READMEはログインしない限り何もCloudに送られないとしていますが、利用規約のライセンス条項の文言は同期したセッションに限定されていません。業務コードでアカウントを使う前に規約の確認を受けてください。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'ツール',
          'ライセンス',
          '違い',
        ],
        rows: [
          {
            'ツール': '[Wake](/ja/power-local-llm/wake-review)',
            'ライセンス': 'MIT',
            '違い': '履歴を索引化するデスクトップアプリ',
          },
          {
            'ツール': '[LongMemory](/ja/power-local-llm/longmemory-review)',
            'ライセンス': 'Apache-2.0',
            '違い': 'エージェント用の自前運用メモリ',
          },
          {
            'ツール': '[Opcode](/ja/power-local-llm/opcode-review)',
            'ライセンス': 'AGPL-3.0',
            '違い': 'Claude Code用のデスクトップGUI',
          },
          {
            'ツール': '[ReMynd](/ja/power-local-llm/remynd-review)',
            'ライセンス': '非公開',
            '違い': '画面と通話も記録する',
          },
        ],
        note: 'Wakeはエージェントがすでに書き出したセッションファイルを読みます。SpecStoryは独自のMarkdownの写しをプロジェクトに作ります。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'SpecStoryは無料ですか？',
            a: '開発元によれば拡張機能とCLIは無料で、Cloudには無料プランがあります。一部の機能は有料プランが必要で、その価格の公開情報は見つかりませんでした。',
          },
          {
            q: 'SpecStoryはオープンソースですか？',
            a: 'CLIはApache 2.0です。CursorとVS Codeの拡張機能のソースは、リポジトリで非公開とされています。',
          },
          {
            q: 'SpecStoryの利用分析はどう停止しますか？',
            a: '`--no-usage-analytics`を付けてCLIを実行するか、`~/.specstory/cli/config.toml`またはプロジェクト設定の`[analytics]`で`enabled = false`にします。',
          },
          {
            q: 'SpecStoryはローカルモデルで使えますか？',
            a: 'SpecStoryは記録するだけでモデルは実行しません。オフラインで動くかはエージェントとモデル次第で、ローカル構成は確認していません。',
          },
          {
            q: '履歴フォルダはGitにコミットすべきですか？',
            a: '内容を確認してからにしてください。自動の伏せ字処理が見逃した秘密情報や個人情報が含まれる可能性があります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: [
          '**SpecStoryは、AIで書いたコードの背景にある考えを、素朴なファイルとしてコードのそばに残したい開発者に向いています。** 非公開の作業では、パスが機密なら利用分析を停止し、履歴フォルダの扱いを決めてください。',
          'クラウドのライセンス条件を自分のコードについて受け入れられる場合にのみログインしてください。既存の履歴を検索するだけなら、読み取り専用の索引であるWakeのほうが用途に絞られています。',
        ],
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[SpecStory製品ページ](https://specstory.com/specstory)',
          '[CLI導入ページ](https://specstory.com/specstory-cli)',
          '[リポジトリのREADME](https://github.com/specstoryai/getspecstory)',
          '[CLIのREADME](https://github.com/specstoryai/getspecstory/tree/dev/specstory-cli)',
          '[利用分析の説明文書](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md)',
          '[リリース v2.17.0](https://github.com/specstoryai/getspecstory/releases/tag/v2.17.0)',
          '[利用規約](https://specstory.com/terms)',
          '[プライバシーポリシー](https://specstory.com/privacy)',
          '[ドキュメント索引](https://docs.specstory.com/llms.txt)',
          '[利用者の報告 #443](https://github.com/specstoryai/getspecstory/issues/443)',
          '[利用者の報告 #274](https://github.com/specstoryai/getspecstory/issues/274)',
          '[利用者の報告 #224](https://github.com/specstoryai/getspecstory/issues/224)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Wakeのレビュー](/ja/power-local-llm/wake-review)',
          '[LongMemoryのレビュー](/ja/power-local-llm/longmemory-review)',
          '[ローカルAIアプリ一覧](/ja/directory)',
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
    theme: 'Coding Assistants',
    heroImage: '/images/specstory-review-hero-zh.webp',
    title: 'SpecStory：默认使用统计会包含你的项目路径',
    seoTitle: 'SpecStory：默认使用统计会包含你的项目路径',
    intro: 'SpecStory 是 SpecStory, Inc. 的一款工具，把你与 AI 编程智能体的对话以 Markdown 文件形式保存在项目里。本评测依据 2026 年 12 月 25 日查阅的官网、代码仓库、统计说明文档、服务条款和隐私政策撰写；PromptQuorum 未安装或测试该工具。',
    metaDescription: 'SpecStory 把与编程智能体的对话以 Markdown 保存在项目中。其命令行工具默认发送使用统计，其中包含当前项目路径和完整命令行；可用启动参数或配置文件将其关闭。本文还说明云端条款。',
    twitterDescription: 'SpecStory 把与编程智能体的对话以 Markdown 保存在项目中。其命令行工具默认发送使用统计，其中包含当前项目路径和完整命令行；可用启动参数或配置文件将其关闭。本文还说明云端条款。',
    audience: '使用编程智能体、希望在本地留存会话记录，并想先弄清哪些数据会离开电脑的开发者。',
    readTime: '约 6 分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SpecStory 评测',
    targetKeywords: [
      'SpecStory 评测',
      'specstory cli',
      'specstory 隐私',
      'specstory 关闭统计',
      'specstory cursor 扩展',
      '保存 claude code 历史',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**SpecStory 通过命令行工具或编辑器扩展，把 AI 编程会话保存到项目的 `.specstory/history/` 文件夹。** **命令行工具默认开启使用统计，开发者自己的文档写明每条事件都包含命令行和当前项目路径。**',
    quickAnswerTop: {
      zh: {
        question: 'SpecStory 会把我的编程会话留在自己的电脑上吗？',
        answer: '据 README，会：历史记录写入你的项目，若不自愿注册并登录，任何内容都不会同步到 SpecStory Cloud。使用统计是另一回事，在命令行工具中默认开启。',
        bullets: [
          '用 `--no-usage-analytics` 或配置文件关闭统计。',
          '云同步是可选的；登录前请阅读条款。',
          'SpecStory 本身不带任何 AI 模型。',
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
        label: '安装 SpecStory 之前',
        anchor: 'before-you-install',
      },
      {
        label: '什么是 SpecStory',
        anchor: 'what-is-specstory',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '使用统计与离开电脑的数据',
        anchor: 'analytics',
      },
      {
        label: '许可证与云端条款',
        anchor: 'license-and-cloud-terms',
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
        label: '延伸阅读',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点速览',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SpecStory 把你与 Claude Code、Codex、Cursor、Copilot 等编程智能体的会话记录为项目文件夹中可搜索的 Markdown 文件。',
          },
          {
            type: 'plain-terms',
            text: '它相当于 AI 辅助编程的工作日志：提示词和决定就保存在代码旁边。',
          },
        ],
        items: [
          '维护状态：2.17.0 版本于 2026 年 11 月 6 日发布，因此不适用停更警告。',
          '安装：macOS 或 Linux 一条命令，Windows 下载可执行文件，或安装编辑器扩展。',
          '费用：扩展和命令行工具标明免费；部分云功能需要付费方案。',
          '开发商：美国公司 SpecStory, Inc.。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测依据开发商文档和公开仓库。PromptQuorum 没有运行过 SpecStory，因此不评价其可靠性和脱敏效果。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 SpecStory 之前',
        content: '**在让它记录工作项目之前，请先看这五点。**',
        items: [
          '**统计默认开启。** [统计说明文档](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md)称其为匿名数据，并在每条事件中列出命令行和当前工作目录。可用 `--no-usage-analytics` 或在 `[analytics]` 下设置 `enabled = false` 关闭。',
          '**密钥等敏感信息。** 命令行工具的 README 称默认会脱敏。基于模式的过滤并不完备，提交前请检查文件。',
          '**Git 中的历史。** 文件就在项目内。有用户[指出历史文件夹默认不会被忽略](https://github.com/specstoryai/getspecstory/issues/224)。请决定是否应放进仓库。',
          '**云端条款。** 登录后默认开启同步。[服务条款](https://specstory.com/terms)授予 SpecStory 对会话数据的宽泛许可，详见下文。',
          '**未解决的用户反馈。** 有用户称[部分 Cursor 聊天记录可能丢失](https://github.com/specstoryai/getspecstory/issues/443)，另有用户称 watch 进程[在命令行中暴露云端令牌](https://github.com/specstoryai/getspecstory/issues/274)。PromptQuorum 均未复现。',
        ],
      },
      overview: {
        id: 'what-is-specstory',
        title: '什么是 SpecStory',
        content: [
          '**SpecStory 把与编程智能体的对话变成本地 Markdown 文件，可阅读、搜索并随代码一起保存。** 开发商提供 Cursor 和 VS Code Copilot 扩展，以及面向终端智能体的命令行工具。',
          '[代码仓库](https://github.com/specstoryai/getspecstory)列出了 Claude Code、Codex CLI、Copilot CLI、Cursor CLI、Gemini CLI、Droid CLI、OpenCode、Qwen Code 等。同一公司还销售另一款测试智能体 RunStory，本评测不涉及。',
        ],
        items: [
          '**记录会话。** 保存到项目的 `.specstory/history/`。',
          '**搜索与恢复。** `specstory search` 与 `specstory resume`；恢复另一台电脑上的会话需要登录云端并使用 Pro 方案。',
          '**敏感信息脱敏。** 据 README，命令行工具默认开启。',
          '**Lore 技能。** 让智能体利用过往会话；需要 Node.js 22.5 或更高版本。',
          '**OpenTelemetry。** 仅在配置了接收端时发送追踪数据；此时除非关闭，否则包含提示词文本。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**在 macOS 和 Linux 上用 Homebrew 或脚本安装命令行工具；编辑器用户在编辑器内安装扩展。**',
        ],
        columns: [
          '方式',
          '如何获取',
        ],
        rows: [
          {
            '方式': 'Homebrew',
            '如何获取': '`brew tap specstoryai/tap` / `brew install specstory`',
          },
          {
            '方式': '安装脚本',
            '如何获取': '`curl -fsSL https://specstory.com/install.sh | sh`',
          },
          {
            '方式': 'Windows',
            '如何获取': '[GitHub 上的可执行文件](https://github.com/specstoryai/getspecstory/releases/tag/v2.17.0)',
          },
          {
            '方式': 'Cursor / VS Code',
            '如何获取': '在扩展中搜索“SpecStory”',
          },
          {
            '方式': 'Lore 技能',
            '如何获取': '`npx skills add specstoryai/getspecstory --skill lore`',
          },
          {
            '方式': '官方网站',
            '如何获取': '[specstory.com](https://specstory.com/specstory)',
          },
          {
            '方式': '源代码',
            '如何获取': '[github.com/specstoryai/getspecstory](https://github.com/specstoryai/getspecstory)',
          },
          {
            '方式': '价格',
            '如何获取': '[扩展和命令行工具免费；未找到 Pro 价格](https://docs.specstory.com/llms.txt)',
          },
          {
            '方式': '隐私政策',
            '如何获取': '[specstory.com/privacy](https://specstory.com/privacy)',
          },
        ],
        note: '评测版本：2.17.0。项目最后更新：2026 年 11 月 6 日发布该版本。脚本适用于 macOS 和 Linux（含 WSL）；官网称安装无需管理员权限，并校验 SHA-256。之后运行 `specstory check` 和 `specstory run claude`（或其他智能体）。',
      },
      analytics: {
        id: 'analytics',
        title: '使用统计与离开电脑的数据',
        content: [
          '**除非关闭，命令行工具会把使用事件发送到分析服务 PostHog。** [统计说明文档](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md)列出的事件数据包括完整命令行、当前工作目录、智能体、操作系统信息和版本号，以及一个已保存或经哈希处理的标识符。',
          '项目路径可能含有客户名、用户名或尚未公布的产品名。该文档并未说明会话正文属于这些统计事件。',
        ],
        items: [
          '**版本检查。** 据命令行工具 README，启动时默认检查新版本。',
          '**云同步。** 未登录时关闭；用 `--no-cloud-sync` 保持仅本地。',
          '**你的智能体。** SpecStory 只负责记录；智能体向模型提供方发送什么，由该智能体决定。',
        ],
      },
      licenseAndCloud: {
        id: 'license-and-cloud-terms',
        title: '许可证与云端条款',
        content: [
          '**命令行工具以 Apache 2.0 开源，而[仓库](https://github.com/specstoryai/getspecstory)将 Cursor 和 VS Code 扩展的源代码标为闭源。** [文档](https://docs.specstory.com/llms.txt)称扩展和命令行工具免费，云端有免费方案，分析和技能等功能取决于方案。我们未找到公开的 Pro 价格。',
          '2026 年 10 月 13 日更新的[服务条款](https://specstory.com/terms)称会话数据仍归你所有。条款同时授予 SpecStory 全球范围、免版税的许可，可出于任何目的使用、修改、公开、分发、出售和转售这些数据，账户终止后仍然有效。',
        ],
        items: [
          '**你的责任。** 你声明有权授予该许可，包括涉及雇主所有的代码。',
          '**共享会话。** 它们是公开网址，雇主等账户所有者可以创建。',
          '**隐私政策。** [政策](https://specstory.com/privacy)称已同步的数据可按条款所述使用，账户删除后仍可能保留。',
        ],
        callouts: [
          {
            type: 'note',
            text: '隐私政策写明，SpecStory 可以出售或转售你选择存储或同步的会话数据；但并未说明已经发生过出售。尽管 README 称不登录就不会有内容进入云端，服务条款中许可条款的措辞并未限定于已同步的会话。用账户处理工作代码前，请先让人审阅条款。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '工具',
          '许可证',
          '区别',
        ],
        rows: [
          {
            '工具': '[Wake](/zh/power-local-llm/wake-review)',
            '许可证': 'MIT',
            '区别': '索引智能体历史的桌面应用',
          },
          {
            '工具': '[LongMemory](/zh/power-local-llm/longmemory-review)',
            '许可证': 'Apache-2.0',
            '区别': '面向智能体的自托管记忆库',
          },
          {
            '工具': '[Opcode](/zh/power-local-llm/opcode-review)',
            '许可证': 'AGPL-3.0',
            '区别': 'Claude Code 的桌面界面',
          },
          {
            '工具': '[ReMynd](/zh/power-local-llm/remynd-review)',
            '许可证': '闭源',
            '区别': '记录屏幕和通话',
          },
        ],
        note: 'Wake 读取智能体本来就写出的会话文件；SpecStory 则在项目中另存自己的 Markdown 副本。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'SpecStory 免费吗？',
            a: '开发者称扩展和命令行工具免费，云端有免费方案。部分功能需要付费方案，我们未找到其公开价格。',
          },
          {
            q: 'SpecStory 开源吗？',
            a: '命令行工具是，采用 Apache 2.0。仓库将 Cursor 和 VS Code 扩展的源代码标为闭源。',
          },
          {
            q: '如何关闭 SpecStory 的使用统计？',
            a: '运行命令行工具时加 `--no-usage-analytics`，或在 `~/.specstory/cli/config.toml` 或项目配置的 `[analytics]` 下设置 `enabled = false`。',
          },
          {
            q: 'SpecStory 能配合本地模型使用吗？',
            a: 'SpecStory 只记录会话，不运行模型。能否离线取决于所用智能体和模型；我们未验证任何本地模型配置。',
          },
          {
            q: '应该把历史文件夹提交到 Git 吗？',
            a: '请先检查。会话中可能含有自动脱敏漏掉的密钥或私人信息。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '**SpecStory 适合希望把 AI 编写代码背后的思路以普通文件形式留在代码旁的开发者。** 处理私有项目时，若路径敏感请关闭统计，并决定历史文件夹如何处理。',
          '只有当云端许可条款对你的代码可以接受时才登录。如果只想搜索已有历史，像 Wake 这样的只读索引工具更为专一。',
        ],
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[SpecStory 产品页](https://specstory.com/specstory)',
          '[命令行工具安装页](https://specstory.com/specstory-cli)',
          '[仓库 README](https://github.com/specstoryai/getspecstory)',
          '[命令行工具 README](https://github.com/specstoryai/getspecstory/tree/dev/specstory-cli)',
          '[统计说明文档](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md)',
          '[v2.17.0 发布页](https://github.com/specstoryai/getspecstory/releases/tag/v2.17.0)',
          '[服务条款](https://specstory.com/terms)',
          '[隐私政策](https://specstory.com/privacy)',
          '[文档索引](https://docs.specstory.com/llms.txt)',
          '[用户反馈 #443](https://github.com/specstoryai/getspecstory/issues/443)',
          '[用户反馈 #274](https://github.com/specstoryai/getspecstory/issues/274)',
          '[用户反馈 #224](https://github.com/specstoryai/getspecstory/issues/224)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Wake 评测](/zh/power-local-llm/wake-review)',
          '[LongMemory 评测](/zh/power-local-llm/longmemory-review)',
          '[本地 AI 应用目录](/zh/directory)',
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
    theme: 'Coding Assistants',
    heroImage: '/images/specstory-review-hero-ar.webp',
    title: 'SpecStory: إحصاءات الاستخدام تتضمن مسار مشروعك الحالي',
    seoTitle: 'SpecStory: إحصاءات الاستخدام تتضمن مسار مشروعك الحالي',
    intro: 'SpecStory أداة من شركة SpecStory, Inc. تحفظ محادثاتك مع وكلاء البرمجة بالذكاء الاصطناعي في ملفات Markdown داخل مشروعك. تستند هذه المراجعة إلى الموقع الرسمي والمستودع ووثيقة الإحصاءات وشروط الخدمة وسياسة الخصوصية، وقد قُرئت في 25 ديسمبر 2026؛ لم تقم PromptQuorum بتثبيت الأداة أو اختبارها.',
    metaDescription: 'يحفظ SpecStory محادثات وكلاء البرمجة بصيغة Markdown داخل المشروع. وترسل أداة الأوامر إحصاءات الاستخدام افتراضياً مع مسار المشروع ما لم توقفها.',
    twitterDescription: 'يحفظ SpecStory محادثات وكلاء البرمجة بصيغة Markdown داخل المشروع. وترسل أداة الأوامر إحصاءات الاستخدام افتراضياً مع مسار المشروع ما لم توقفها.',
    audience: 'المطورون الذين يستخدمون وكلاء البرمجة ويريدون سجلاً محلياً للجلسات، ويحتاجون أولاً إلى معرفة ما يغادر أجهزتهم.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة SpecStory',
    targetKeywords: [
      'مراجعة SpecStory',
      'specstory cli',
      'خصوصية specstory',
      'إيقاف إحصاءات specstory',
      'إضافة specstory لمحرر cursor',
      'حفظ سجل claude code',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**يحفظ SpecStory جلسات البرمجة بالذكاء الاصطناعي في المجلد `.specstory/history/` داخل مشروعك، عبر أداة سطر أوامر أو إضافة للمحرر.** **إحصاءات الاستخدام في أداة الأوامر مفعّلة افتراضياً، وتذكر وثيقة المطور أن كل حدث يتضمن سطر الأمر ومسار المشروع الحالي.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يبقي SpecStory جلسات البرمجة على حاسوبي؟',
        answer: 'بحسب ملف README نعم: يُكتب السجل داخل مشروعك، ولا يُزامَن شيء مع SpecStory Cloud دون تسجيل ودخول اختياريين. أما إحصاءات الاستخدام فمسألة منفصلة وهي مفعّلة افتراضياً في أداة الأوامر.',
        bullets: [
          'أوقف الإحصاءات بالخيار `--no-usage-analytics` أو من ملف الإعدادات.',
          'المزامنة السحابية اختيارية؛ اقرأ الشروط قبل تسجيل الدخول.',
          'لا يتضمن SpecStory أي نموذج ذكاء اصطناعي خاص به.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'الإجابة السريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'قبل تثبيت SpecStory',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو SpecStory؟',
        anchor: 'what-is-specstory',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'الإحصاءات وما يغادر جهازك',
        anchor: 'analytics',
      },
      {
        label: 'الترخيص وشروط السحابة',
        anchor: 'license-and-cloud-terms',
      },
      {
        label: 'المنافسون والبدائل',
        anchor: 'vs-alternatives',
      },
      {
        label: 'أسئلة شائعة',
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
        title: 'باختصار',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يسجّل SpecStory جلساتك مع وكلاء برمجة مثل Claude Code وCodex وCursor وCopilot في ملفات Markdown قابلة للبحث داخل مجلد المشروع.',
          },
          {
            type: 'plain-terms',
            text: 'إنه دفتر يوميات للبرمجة بمساعدة الذكاء الاصطناعي: تبقى الطلبات والقرارات بجوار الشيفرة.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 2.17.0 في 6 نوفمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.',
          'التثبيت: أمر واحد على macOS أو Linux، أو ملف تنفيذي على Windows، أو إضافة للمحرر.',
          'التكلفة: الإضافات وأداة الأوامر مجانية بحسب المطور؛ وبعض ميزات السحابة تتطلب خطة مدفوعة.',
          'الشركة: SpecStory, Inc. وهي شركة أمريكية.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تعتمد المراجعة على وثائق الشركة والمستودع العام. لم تشغّل PromptQuorum الأداة، لذا لا تقيّم موثوقيتها ولا جودة إخفاء البيانات.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت SpecStory',
        content: '**اقرأ هذه النقاط الخمس قبل أن تتركه يسجّل مشروع عمل.**',
        items: [
          '**الإحصاءات مفعّلة افتراضياً.** تصفها [وثيقة الإحصاءات](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md) بأنها مجهولة الهوية، وتذكر سطر الأمر ومجلد العمل الحالي ضمن كل حدث. أوقفها بالخيار `--no-usage-analytics` أو بضبط `enabled = false` تحت `[analytics]`.',
          '**الأسرار.** يذكر ملف README الخاص بالأداة أن الأسرار تُحجب افتراضياً. لا يوجد مرشّح أنماط كامل، فراجع الملفات قبل إيداعها.',
          '**السجل في Git.** الملفات داخل مشروعك. [ينبّه مستخدم إلى أن مجلد السجل لا يُتجاهل افتراضياً](https://github.com/specstoryai/getspecstory/issues/224). قرر هل ينتمي إلى مستودعك.',
          '**شروط السحابة.** تسجيل الدخول يفعّل المزامنة افتراضياً. وتمنح [الشروط](https://specstory.com/terms) الشركة ترخيصاً واسعاً على بيانات الجلسات، كما يرد أدناه.',
          '**بلاغات مفتوحة.** يبلّغ مستخدم أن [بعض سجلات محادثات Cursor قد تضيع](https://github.com/specstoryai/getspecstory/issues/443)، ويبلّغ آخر أن عملية watch [تُظهر رمز السحابة في سطر الأمر](https://github.com/specstoryai/getspecstory/issues/274). لم تُعد PromptQuorum إنتاج أي منهما.',
        ],
      },
      overview: {
        id: 'what-is-specstory',
        title: 'ما هو SpecStory؟',
        content: [
          '**يحوّل SpecStory المحادثات مع وكلاء البرمجة إلى ملفات Markdown محلية يمكنك قراءتها والبحث فيها وحفظها مع الشيفرة.** توفر الشركة إضافات لمحرري Cursor وVS Code Copilot وأداة أوامر للوكلاء العاملين في الطرفية.',
          'يذكر [المستودع](https://github.com/specstoryai/getspecstory) أدوات Claude Code وCodex CLI وCopilot CLI وCursor CLI وGemini CLI وDroid CLI وOpenCode وQwen Code وغيرها. وتبيع الشركة نفسها وكيل اختبار منفصلاً باسم RunStory لا تتناوله هذه المراجعة.',
        ],
        items: [
          '**تسجيل الجلسات.** الحفظ في `.specstory/history/`.',
          '**البحث والاستئناف.** `specstory search` و`specstory resume`؛ استئناف جلسة من جهاز آخر يتطلب دخول السحابة وخطة Pro.',
          '**حجب الأسرار.** مفعّل افتراضياً في أداة الأوامر بحسب ملف README.',
          '**مهارة Lore.** تتيح للوكيل الاستفادة من الجلسات السابقة؛ تتطلب Node.js 22.5 أو أحدث.',
          '**OpenTelemetry.** لا يرسل التتبعات إلا إذا ضبطت وجهة لها؛ وعندها يشمل نص الطلبات ما لم توقف ذلك.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**على macOS وLinux تُثبَّت أداة الأوامر عبر Homebrew أو سكربت؛ ومستخدمو المحرر يثبّتون الإضافة من داخله.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'Homebrew',
            'طريقة الحصول': '`brew tap specstoryai/tap` / `brew install specstory`',
          },
          {
            'الخيار': 'سكربت التثبيت',
            'طريقة الحصول': '`curl -fsSL https://specstory.com/install.sh | sh`',
          },
          {
            'الخيار': 'Windows',
            'طريقة الحصول': '[ملفات تنفيذية على GitHub](https://github.com/specstoryai/getspecstory/releases/tag/v2.17.0)',
          },
          {
            'الخيار': 'Cursor / VS Code',
            'طريقة الحصول': 'ابحث عن "SpecStory" في الإضافات',
          },
          {
            'الخيار': 'مهارة Lore',
            'طريقة الحصول': '`npx skills add specstoryai/getspecstory --skill lore`',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[specstory.com](https://specstory.com/specstory)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[github.com/specstoryai/getspecstory](https://github.com/specstoryai/getspecstory)',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول': '[الإضافات والأداة مجانية؛ لم نجد سعر Pro](https://docs.specstory.com/llms.txt)',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول': '[specstory.com/privacy](https://specstory.com/privacy)',
          },
        ],
        note: 'الإصدار المُراجَع: 2.17.0. آخر تحديث للمشروع: 6 نوفمبر 2026 بإصدار هذه النسخة. يغطي السكربت macOS وLinux بما في ذلك WSL؛ وبحسب الموقع يثبّت دون صلاحيات المدير ويتحقق من مجموع SHA-256. بعدها شغّل `specstory check` ثم `specstory run claude` (أو وكيلاً آخر).',
      },
      analytics: {
        id: 'analytics',
        title: 'الإحصاءات وما يغادر جهازك',
        content: [
          '**ترسل أداة الأوامر أحداث الاستخدام إلى خدمة التحليلات PostHog ما لم توقفها.** تذكر [وثيقة الإحصاءات](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md) ضمن بيانات الحدث سطر الأمر كاملاً ومجلد العمل الحالي والوكيل وبيانات نظام التشغيل والإصدار، مع معرّف محفوظ أو مجزّأ.',
          'قد يتضمن مسار المشروع اسم عميل أو مستخدم أو منتج لم يُعلن عنه. ولا تقول الوثيقة إن نص الجلسات جزء من أحداث الإحصاءات هذه.',
        ],
        items: [
          '**فحص الإصدار.** بحسب ملف README يجري عند بدء التشغيل افتراضياً.',
          '**المزامنة السحابية.** متوقفة دون تسجيل دخول؛ وتبقى محلياً بالخيار `--no-cloud-sync`.',
          '**وكيلك.** يكتفي SpecStory بالتسجيل؛ أما ما يرسله الوكيل إلى مزوّد النموذج فيحكمه الوكيل نفسه.',
        ],
      },
      licenseAndCloud: {
        id: 'license-and-cloud-terms',
        title: 'الترخيص وشروط السحابة',
        content: [
          '**أداة الأوامر مفتوحة المصدر بترخيص Apache 2.0، بينما يصنّف [المستودع](https://github.com/specstoryai/getspecstory) شيفرة إضافتي Cursor وVS Code على أنها مغلقة.** تذكر [الوثائق](https://docs.specstory.com/llms.txt) أن الإضافات وأداة الأوامر مجانية وأن للسحابة خطة مجانية وأن ميزات مثل التحليلات والمهارات تتوقف على الخطة. لم نجد سعراً منشوراً لخطة Pro.',
          'تنص [الشروط](https://specstory.com/terms) المحدّثة في 13 أكتوبر 2026 على أنك تبقى مالك بيانات جلساتك. وتمنح SpecStory أيضاً ترخيصاً عالمياً دون إتاوة لاستخدامها وتعديلها ونشرها وتوزيعها وبيعها وإعادة بيعها لأي غرض، حتى بعد انتهاء حسابك.',
        ],
        items: [
          '**مسؤوليتك.** تقرّ بأن لك الحق في منح هذا الترخيص، بما يشمل شيفرة يملكها صاحب العمل.',
          '**الجلسات المشتركة.** عناوين ويب عامة، ويمكن لمالك الحساب، كصاحب العمل، إنشاؤها.',
          '**الخصوصية.** تذكر [السياسة](https://specstory.com/privacy) أن البيانات المزامَنة قد تُستخدم كما تصف الشروط وقد تُحفظ بعد حذف الحساب.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تنص سياسة الخصوصية على أنه يجوز لـ SpecStory بيع بيانات الجلسات التي تختار تخزينها أو مزامنتها أو إعادة بيعها، ولا تقول إن ذلك قد حدث. وصياغة بند الترخيص في الشروط غير مقصورة على الجلسات المزامَنة، مع أن ملف README يؤكد أن لا شيء يصل إلى السحابة دون تسجيل دخول. اطلب مراجعة الشروط قبل استخدام حساب مع شيفرة العمل.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'الأداة',
          'الترخيص',
          'الفرق',
        ],
        rows: [
          {
            'الأداة': '[Wake](/ar/power-local-llm/wake-review)',
            'الترخيص': 'MIT',
            'الفرق': 'تطبيق مكتبي يفهرس سجلات الوكلاء',
          },
          {
            'الأداة': '[LongMemory](/ar/power-local-llm/longmemory-review)',
            'الترخيص': 'Apache-2.0',
            'الفرق': 'ذاكرة ذاتية الاستضافة للوكلاء',
          },
          {
            'الأداة': '[Opcode](/ar/power-local-llm/opcode-review)',
            'الترخيص': 'AGPL-3.0',
            'الفرق': 'واجهة مكتبية لأداة Claude Code',
          },
          {
            'الأداة': '[ReMynd](/ar/power-local-llm/remynd-review)',
            'الترخيص': 'مغلق',
            'الفرق': 'يسجّل الشاشة والمكالمات',
          },
        ],
        note: 'يقرأ Wake ملفات الجلسات التي يكتبها الوكلاء أصلاً، بينما ينشئ SpecStory نسخته الخاصة بصيغة Markdown في المشروع.',
      },
      faq: {
        id: 'faq',
        title: 'أسئلة شائعة',
        faqs: [
          {
            q: 'هل SpecStory مجاني؟',
            a: 'بحسب المطور، الإضافات وأداة الأوامر مجانية وللسحابة خطة مجانية. بعض الميزات تتطلب خطة مدفوعة لم نجد سعرها منشوراً.',
          },
          {
            q: 'هل SpecStory مفتوح المصدر؟',
            a: 'أداة الأوامر نعم بترخيص Apache 2.0. ويصنّف المستودع شيفرة إضافتي Cursor وVS Code على أنها مغلقة.',
          },
          {
            q: 'كيف أوقف إحصاءات SpecStory؟',
            a: 'شغّل الأداة بالخيار `--no-usage-analytics` أو اضبط `enabled = false` تحت `[analytics]` في `~/.specstory/cli/config.toml` أو إعدادات المشروع.',
          },
          {
            q: 'هل يعمل SpecStory مع النماذج المحلية؟',
            a: 'يسجّل SpecStory الجلسات ولا يشغّل أي نموذج. عمل الجلسة دون اتصال يتوقف على الوكيل والنموذج؛ ولم نتحقق من أي إعداد محلي.',
          },
          {
            q: 'هل أودع مجلد السجل في Git؟',
            a: 'بعد مراجعته فقط. قد تحتوي الجلسات على أسرار أو تفاصيل خاصة يفوّتها الحجب التلقائي.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          '**يناسب SpecStory المطورين الذين يريدون حفظ التفكير الكامن وراء الشيفرة المكتوبة بالذكاء الاصطناعي في ملفات بسيطة بجوارها.** في العمل الخاص، أوقف الإحصاءات إن كانت المسارات حساسة، وقرر مصير مجلد السجل.',
          'لا تسجّل الدخول إلا إذا كانت شروط ترخيص السحابة مقبولة لشيفرتك. وإن أردت فقط البحث في سجلات موجودة، ففهرس للقراءة فقط مثل Wake أضيق غرضاً.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[صفحة منتج SpecStory](https://specstory.com/specstory)',
          '[صفحة تثبيت أداة الأوامر](https://specstory.com/specstory-cli)',
          '[ملف README للمستودع](https://github.com/specstoryai/getspecstory)',
          '[ملف README لأداة الأوامر](https://github.com/specstoryai/getspecstory/tree/dev/specstory-cli)',
          '[وثيقة الإحصاءات](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md)',
          '[الإصدار v2.17.0](https://github.com/specstoryai/getspecstory/releases/tag/v2.17.0)',
          '[شروط الخدمة](https://specstory.com/terms)',
          '[سياسة الخصوصية](https://specstory.com/privacy)',
          '[فهرس الوثائق](https://docs.specstory.com/llms.txt)',
          '[بلاغ مستخدم #443](https://github.com/specstoryai/getspecstory/issues/443)',
          '[بلاغ مستخدم #274](https://github.com/specstoryai/getspecstory/issues/274)',
          '[بلاغ مستخدم #224](https://github.com/specstoryai/getspecstory/issues/224)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Wake](/ar/power-local-llm/wake-review)',
          '[مراجعة LongMemory](/ar/power-local-llm/longmemory-review)',
          '[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)',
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
    theme: 'Coding Assistants',
    heroImage: '/images/specstory-review-hero-ko.webp',
    title: 'SpecStory: 사용 통계에 프로젝트 경로가 포함됩니다',
    seoTitle: 'SpecStory: 사용 통계에 프로젝트 경로가 포함됩니다',
    intro: 'SpecStory는 AI 코딩 에이전트와 나눈 대화를 프로젝트 안에 Markdown 파일로 저장하는 SpecStory, Inc.의 도구입니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 웹사이트, 저장소, 통계 문서, 이용약관, 개인정보 처리방침을 바탕으로 하며, PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'SpecStory는 코딩 에이전트와의 대화를 Markdown으로 프로젝트에 저장합니다. CLI는 기본 설정으로 사용 통계를 보내며, 끄지 않으면 프로젝트 경로도 함께 전송됩니다.',
    twitterDescription: 'SpecStory는 코딩 에이전트와의 대화를 Markdown으로 프로젝트에 저장합니다. CLI는 기본 설정으로 사용 통계를 보내며, 끄지 않으면 프로젝트 경로도 함께 전송됩니다.',
    audience: '코딩 에이전트를 쓰면서 세션 기록을 로컬에 남기고 싶고, 무엇이 컴퓨터 밖으로 나가는지 먼저 알아야 하는 개발자.',
    readTime: '약 6분',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'SpecStory 리뷰',
    targetKeywords: [
      'SpecStory 리뷰',
      'specstory cli',
      'specstory 개인정보',
      'specstory 통계 끄기',
      'specstory cursor 확장',
      'claude code 기록 저장',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**SpecStory는 명령줄 도구나 편집기 확장으로 AI 코딩 세션을 프로젝트의 `.specstory/history/` 폴더에 저장합니다.** **CLI의 사용 통계는 기본으로 켜져 있으며, 개발사 문서에 따르면 모든 이벤트에 명령줄과 현재 프로젝트 경로가 포함됩니다.**',
    quickAnswerTop: {
      ko: {
        question: 'SpecStory는 코딩 세션을 내 컴퓨터에 보관하나요?',
        answer: 'README에 따르면 그렇습니다. 기록은 프로젝트에 저장되며, 선택 사항인 가입과 로그인 없이는 SpecStory Cloud로 동기화되지 않습니다. 사용 통계는 별개이며 CLI에서 기본으로 켜져 있습니다.',
        bullets: [
          '`--no-usage-analytics` 옵션이나 설정 파일로 통계를 끌 수 있습니다.',
          '클라우드 동기화는 선택 사항이며, 로그인 전에 약관을 읽어야 합니다.',
          'SpecStory에는 자체 AI 모델이 없습니다.',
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
        label: 'SpecStory 설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'SpecStory란',
        anchor: 'what-is-specstory',
      },
      {
        label: '구하는 방법',
        anchor: 'get-it',
      },
      {
        label: '사용 통계와 외부 전송 데이터',
        anchor: 'analytics',
      },
      {
        label: '라이선스와 클라우드 약관',
        anchor: 'license-and-cloud-terms',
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
        label: '관련 글',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '요약',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'SpecStory는 Claude Code, Codex, Cursor, Copilot 같은 코딩 에이전트와의 세션을 프로젝트 폴더에 검색 가능한 Markdown 파일로 기록합니다.',
          },
          {
            type: 'plain-terms',
            text: 'AI와 함께하는 프로그래밍의 작업 일지로, 프롬프트와 결정이 코드 옆에 남습니다.',
          },
        ],
        items: [
          '유지보수: 2026년 11월 6일에 2.17.0 버전이 공개되어 업데이트 중단 경고 대상이 아닙니다.',
          '설치: macOS와 Linux는 명령 한 줄, Windows는 실행 파일 내려받기, 또는 편집기 확장.',
          '비용: 확장과 CLI는 무료로 안내되며 일부 클라우드 기능은 유료 요금제가 필요합니다.',
          '개발사: 미국 기업 SpecStory, Inc.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 개발사 문서와 공개 저장소를 근거로 합니다. PromptQuorum은 SpecStory를 실행하지 않았으므로 안정성과 마스킹 품질은 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'SpecStory 설치 전 확인',
        content: '**업무 프로젝트를 기록하게 하기 전에 다음 다섯 가지를 확인하십시오.**',
        items: [
          '**통계는 기본으로 켜짐.** [통계 문서](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md)는 익명이라고 설명하며 모든 이벤트에 명령줄과 현재 작업 디렉터리를 포함한다고 적었습니다. `--no-usage-analytics` 옵션이나 `[analytics]`의 `enabled = false`로 끕니다.',
          '**비밀 정보.** CLI README에 따르면 기본으로 마스킹됩니다. 패턴 방식 필터는 완전하지 않으므로 커밋 전에 파일을 확인하십시오.',
          '**Git 속 기록.** 파일은 프로젝트 안에 있습니다. 한 사용자는 [기록 폴더가 기본으로 무시 처리되지 않는다고 지적](https://github.com/specstoryai/getspecstory/issues/224)했습니다. 저장소에 넣을지 결정하십시오.',
          '**클라우드 약관.** 로그인하면 동기화가 기본으로 켜집니다. [약관](https://specstory.com/terms)은 세션 데이터에 대해 SpecStory에 넓은 라이선스를 부여하며, 아래에서 설명합니다.',
          '**미해결 사용자 보고.** [일부 Cursor 대화 기록이 누락될 수 있다](https://github.com/specstoryai/getspecstory/issues/443)는 보고와 watch 프로세스가 [명령줄에 클라우드 토큰을 노출한다](https://github.com/specstoryai/getspecstory/issues/274)는 보고가 있습니다. PromptQuorum은 둘 다 재현하지 않았습니다.',
        ],
      },
      overview: {
        id: 'what-is-specstory',
        title: 'SpecStory란',
        content: [
          '**SpecStory는 코딩 에이전트와의 대화를 로컬 Markdown 파일로 바꿔 읽고 검색하고 코드와 함께 보관할 수 있게 합니다.** Cursor와 VS Code Copilot용 확장, 터미널 에이전트용 CLI를 제공합니다.',
          '[저장소](https://github.com/specstoryai/getspecstory)에는 Claude Code, Codex CLI, Copilot CLI, Cursor CLI, Gemini CLI, Droid CLI, OpenCode, Qwen Code 등이 나와 있습니다. 같은 회사는 별도의 QA 에이전트 RunStory도 판매하지만 이 리뷰에서는 다루지 않습니다.',
        ],
        items: [
          '**세션 기록.** 프로젝트의 `.specstory/history/`에 저장합니다.',
          '**검색과 이어가기.** `specstory search`와 `specstory resume`. 다른 컴퓨터의 세션을 이어가려면 클라우드 로그인과 Pro 요금제가 필요합니다.',
          '**비밀 정보 마스킹.** README에 따르면 CLI에서 기본으로 켜져 있습니다.',
          '**Lore 스킬.** 에이전트가 지난 세션을 참고하게 합니다. Node.js 22.5 이상이 필요합니다.',
          '**OpenTelemetry.** 수신 주소를 설정한 경우에만 추적 데이터를 보내며, 끄지 않으면 프롬프트 본문이 포함됩니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '구하는 방법',
        content: [
          '**macOS와 Linux에서는 Homebrew나 스크립트로 CLI를 설치하고, 편집기 사용자는 편집기 안에서 확장을 설치합니다.**',
        ],
        columns: [
          '방법',
          '구하는 법',
        ],
        rows: [
          {
            '방법': 'Homebrew',
            '구하는 법': '`brew tap specstoryai/tap` / `brew install specstory`',
          },
          {
            '방법': '설치 스크립트',
            '구하는 법': '`curl -fsSL https://specstory.com/install.sh | sh`',
          },
          {
            '방법': 'Windows',
            '구하는 법': '[GitHub 실행 파일](https://github.com/specstoryai/getspecstory/releases/tag/v2.17.0)',
          },
          {
            '방법': 'Cursor / VS Code',
            '구하는 법': '확장에서 "SpecStory" 검색',
          },
          {
            '방법': 'Lore 스킬',
            '구하는 법': '`npx skills add specstoryai/getspecstory --skill lore`',
          },
          {
            '방법': '웹사이트',
            '구하는 법': '[specstory.com](https://specstory.com/specstory)',
          },
          {
            '방법': '소스 코드',
            '구하는 법': '[github.com/specstoryai/getspecstory](https://github.com/specstoryai/getspecstory)',
          },
          {
            '방법': '가격',
            '구하는 법': '[확장과 CLI 무료, Pro 가격 미확인](https://docs.specstory.com/llms.txt)',
          },
          {
            '방법': '개인정보',
            '구하는 법': '[specstory.com/privacy](https://specstory.com/privacy)',
          },
        ],
        note: '검토한 버전: 2.17.0. 마지막 업데이트: 2026년 11월 6일 해당 버전 릴리스. 스크립트는 WSL을 포함한 macOS와 Linux를 지원합니다. 웹사이트에 따르면 관리자 권한 없이 설치되며 SHA-256 체크섬을 확인합니다. 이후 `specstory check`와 `specstory run claude`(또는 다른 에이전트)를 실행합니다.',
      },
      analytics: {
        id: 'analytics',
        title: '사용 통계와 외부 전송 데이터',
        content: [
          '**CLI는 끄지 않으면 사용 이벤트를 분석 서비스 PostHog로 보냅니다.** [통계 문서](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md)는 이벤트 데이터로 전체 명령줄, 현재 작업 디렉터리, 에이전트, 운영체제 정보, 버전, 그리고 저장되거나 해시된 식별자를 나열합니다.',
          '프로젝트 경로에는 고객명, 사용자명, 공개 전 제품명이 들어 있을 수 있습니다. 문서에는 세션 본문이 이 통계 이벤트에 포함된다는 내용이 없습니다.',
        ],
        items: [
          '**버전 확인.** CLI README에 따르면 기본으로 시작할 때 새 버전을 확인합니다.',
          '**클라우드 동기화.** 로그인 전에는 꺼져 있으며, `--no-cloud-sync`로 로컬에만 둘 수 있습니다.',
          '**사용 중인 에이전트.** SpecStory는 기록만 합니다. 에이전트가 모델 제공사에 무엇을 보내는지는 에이전트에 달려 있습니다.',
        ],
      },
      licenseAndCloud: {
        id: 'license-and-cloud-terms',
        title: '라이선스와 클라우드 약관',
        content: [
          '**CLI는 Apache 2.0 오픈소스지만, [저장소](https://github.com/specstoryai/getspecstory)는 Cursor와 VS Code 확장의 소스를 비공개로 표시합니다.** [문서](https://docs.specstory.com/llms.txt)에 따르면 확장과 CLI는 무료이고 클라우드에는 무료 요금제가 있으며 분석과 스킬 같은 기능은 요금제에 따라 다릅니다. 공개된 Pro 가격은 찾지 못했습니다.',
          '2026년 10월 13일 갱신된 [약관](https://specstory.com/terms)은 세션 데이터의 소유권이 사용자에게 남는다고 밝힙니다. 동시에 SpecStory에 어떤 목적으로든 사용, 수정, 게시, 배포, 판매, 재판매할 수 있는 전 세계 무상 라이선스를 부여하며 계정 종료 후에도 유지됩니다.',
        ],
        items: [
          '**사용자의 책임.** 고용주 소유 코드를 포함해 이 라이선스를 부여할 권리가 있다고 진술하게 됩니다.',
          '**공유 세션.** 공개 웹 주소이며, 고용주 같은 계정 소유자가 만들 수 있습니다.',
          '**개인정보.** [처리방침](https://specstory.com/privacy)은 동기화된 데이터가 약관에 따라 사용될 수 있고 계정 삭제 후에도 보관될 수 있다고 밝힙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '개인정보 처리방침은 사용자가 저장하거나 동기화하기로 한 세션 데이터를 SpecStory가 판매하거나 재판매할 수 있다고 밝히지만, 실제로 판매했다고 말하지는 않습니다. README는 로그인 없이는 아무것도 클라우드에 가지 않는다고 하지만, 약관의 라이선스 조항 문구는 동기화된 세션으로 한정되어 있지 않습니다. 업무 코드에 계정을 쓰기 전에 약관 검토를 받으십시오.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '도구',
          '라이선스',
          '차이점',
        ],
        rows: [
          {
            '도구': '[Wake](/ko/power-local-llm/wake-review)',
            '라이선스': 'MIT',
            '차이점': '에이전트 기록을 색인하는 데스크톱 앱',
          },
          {
            '도구': '[LongMemory](/ko/power-local-llm/longmemory-review)',
            '라이선스': 'Apache-2.0',
            '차이점': '에이전트용 자체 호스팅 메모리',
          },
          {
            '도구': '[Opcode](/ko/power-local-llm/opcode-review)',
            '라이선스': 'AGPL-3.0',
            '차이점': 'Claude Code용 데스크톱 GUI',
          },
          {
            '도구': '[ReMynd](/ko/power-local-llm/remynd-review)',
            '라이선스': '비공개',
            '차이점': '화면과 통화까지 기록',
          },
        ],
        note: 'Wake는 에이전트가 이미 쓰는 세션 파일을 읽고, SpecStory는 프로젝트에 자체 Markdown 사본을 만듭니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'SpecStory는 무료인가요?',
            a: '개발사에 따르면 확장과 CLI는 무료이고 클라우드에는 무료 요금제가 있습니다. 일부 기능은 유료 요금제가 필요하며 공개된 가격은 찾지 못했습니다.',
          },
          {
            q: 'SpecStory는 오픈소스인가요?',
            a: 'CLI는 Apache 2.0 오픈소스입니다. 저장소는 Cursor와 VS Code 확장의 소스를 비공개로 표시합니다.',
          },
          {
            q: 'SpecStory 사용 통계는 어떻게 끄나요?',
            a: '`--no-usage-analytics` 옵션으로 CLI를 실행하거나, `~/.specstory/cli/config.toml` 또는 프로젝트 설정의 `[analytics]`에서 `enabled = false`로 설정합니다.',
          },
          {
            q: 'SpecStory는 로컬 모델에서도 쓸 수 있나요?',
            a: 'SpecStory는 세션을 기록할 뿐 모델을 실행하지 않습니다. 오프라인 동작 여부는 에이전트와 모델에 달려 있으며, 로컬 구성은 확인하지 않았습니다.',
          },
          {
            q: '기록 폴더를 Git에 커밋해야 하나요?',
            a: '내용을 확인한 뒤에 하십시오. 자동 마스킹이 놓친 비밀 정보나 개인 정보가 있을 수 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          '**SpecStory는 AI가 작성한 코드의 배경이 된 생각을 단순한 파일로 코드 옆에 남기려는 개발자에게 맞습니다.** 비공개 작업에서는 경로가 민감하면 통계를 끄고, 기록 폴더를 어떻게 할지 정하십시오.',
          '클라우드 라이선스 조건이 자신의 코드에 괜찮을 때만 로그인하십시오. 기존 기록을 검색하기만 원한다면 Wake 같은 읽기 전용 색인 도구가 더 좁은 용도에 맞습니다.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[SpecStory 제품 페이지](https://specstory.com/specstory)',
          '[CLI 설치 페이지](https://specstory.com/specstory-cli)',
          '[저장소 README](https://github.com/specstoryai/getspecstory)',
          '[CLI README](https://github.com/specstoryai/getspecstory/tree/dev/specstory-cli)',
          '[통계 문서](https://github.com/specstoryai/getspecstory/blob/dev/specstory-cli/docs/POSTHOG.md)',
          '[v2.17.0 릴리스](https://github.com/specstoryai/getspecstory/releases/tag/v2.17.0)',
          '[이용약관](https://specstory.com/terms)',
          '[개인정보 처리방침](https://specstory.com/privacy)',
          '[문서 색인](https://docs.specstory.com/llms.txt)',
          '[사용자 보고 #443](https://github.com/specstoryai/getspecstory/issues/443)',
          '[사용자 보고 #274](https://github.com/specstoryai/getspecstory/issues/274)',
          '[사용자 보고 #224](https://github.com/specstoryai/getspecstory/issues/224)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Wake 리뷰](/ko/power-local-llm/wake-review)',
          '[LongMemory 리뷰](/ko/power-local-llm/longmemory-review)',
          '[로컬 AI 앱 디렉터리](/ko/directory)',
        ],
      },
    },
  },
}
