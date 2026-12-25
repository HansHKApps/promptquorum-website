// CodeBurn Review
// Slug: codeburn-review
// Sources (read 2026-12-25, no hands-on testing): github.com/getagentseal/codeburn (README, SECURITY.md, docs/configuration.md, releases, issues).
// codeburn.app pages were not fetched because its robots.txt lists ClaudeBot under Disallow. Fact file: docs/name-search-facts/codeburn.md.

import { authorPerson } from '@/lib/author'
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
    originalSource: 'https://codeburn.app/',
    nugget: {
      angle: 'telemetry is on by default',
      fact: 'The desktop app, macOS menu bar and Windows tray send an anonymous usage report that is on by default and includes model, tool, skill and MCP server names; the CLI sends no telemetry.',
      sourceUrl: 'https://github.com/getagentseal/codeburn#telemetry',
      readDate: '2026-12-25',
    },
    title: 'CodeBurn Review: Its App Telemetry Is On by Default',
    seoTitle: 'CodeBurn Review: Its App Telemetry Is On by Default',
    intro: 'CodeBurn is a free, MIT-licensed tool from AgentSeal that reads the session files your AI coding tools already write and shows token use and cost by tool, model, project and task. It comes as a command line, a desktop app and a menu bar or tray app for Mac, Windows and Linux. This review is based on the project\'s repository; PromptQuorum has not installed or tested CodeBurn. Version 0.9.29 was released on 14 December 2026.',
    metaDescription: 'CodeBurn tracks AI coding token costs from local session files. Its desktop and tray apps send anonymous telemetry by default. How to turn it off.',
    twitterDescription: 'CodeBurn review: AI coding costs from your local session files. What it reads, what leaves your computer and how to switch telemetry off.',
    audience: 'Developers who use AI coding tools and want to know where tokens and money go, without routing traffic through a proxy.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'CodeBurn review',
    targetKeywords: [
      'CodeBurn review',
      'codeburn token tracker',
      'codeburn telemetry',
      'claude code cost tracker',
      'ai coding cost monitor local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**CodeBurn shows what your AI coding sessions cost by reading files already on your computer.** **The project says its desktop, menu bar and tray apps send anonymous usage reports by default, while the command line sends no telemetry.**',
    quickAnswerTop: {
      en: {
        question: 'Does CodeBurn send my code anywhere?',
        answer: 'No, according to the project: prompts, code, file names and project names are read on disk and never sent. It does make some network requests, listed below.',
        bullets: [
          'Free under the MIT license, with no account or API key.',
          'Not a proxy: your agent keeps talking to its provider directly.',
          'The command line needs Node.js 22.15 or later.',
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
        label: 'Before You Install',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is CodeBurn?',
        anchor: 'what-is-codeburn',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What It Does',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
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
            text: 'CodeBurn is a local cost and token tracker that turns the session logs of AI coding tools into spending reports.',
          },
          {
            type: 'plain-terms',
            text: 'Your coding assistants keep logs; CodeBurn reads them and tells you what you spent and on what.',
          },
        ],
        items: [
          'Maintenance: version 0.9.29 was released on 14 December 2026 and the main branch had commits on 24 December 2026, so no stale-project warning applies.',
          'Coverage: dozens of tools, including Claude Code, Codex, Gemini CLI and OpenCode.',
          'Local models can be counted as savings against a paid model you pick.',
          'Maker: AgentSeal, an open-source project.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the project\'s repository and release notes. PromptQuorum has not run CodeBurn or checked its figures against a bill.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**Telemetry.** The desktop app and macOS menu bar start with it on; the Windows tray asks once. The report includes the names of models, tools, skills and MCP servers you use, with bucketed counts. Turn it off under Settings, Privacy & data.',
          '**Costs are estimates.** The project says the dollar figures use published API prices and are not an invoice; a model without a known price shows as unpriced.',
          '**Other network calls.** Model prices from LiteLLM, exchange rates if you pick another currency, plan limits from providers you are signed in to, and for the Cursor desktop app a usage export from cursor.com.',
          '**Installers.** The project says the Mac builds are signed and notarized. Its Windows .msi tray preview is unsigned, so it recommends the Microsoft Store.',
          '**Old sessions.** Daily totals are kept, but per-session detail disappears when a tool deletes its transcripts.',
        ],
      },
      overview: {
        id: 'what-is-codeburn',
        title: 'What Is CodeBurn?',
        content: [
          '**CodeBurn is a reporting layer over the logs that AI coding tools write.** It prices each token, breaks spend down by tool, model, project and task, lists likely waste with `codeburn optimize` and can set spending caps for Claude Code with an opt-in guard.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**CodeBurn is a free download or a one-line npm install.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Command line',
            'How to get it': '`npx codeburn`, or `npm install -g codeburn`, or `brew install codeburn` (Node.js 22.15+)',
          },
          {
            Option: 'Mac',
            'How to get it': 'Desktop app for Apple silicon or Intel from [the releases page](https://github.com/getagentseal/codeburn/releases)',
          },
          {
            Option: 'Windows',
            'How to get it': '[Microsoft Store](https://apps.microsoft.com/detail/9P0R4ZL5XMB8) (recommended) or a direct installer',
          },
          {
            Option: 'Linux',
            'How to get it': '.deb, .rpm or AppImage from [the releases page](https://github.com/getagentseal/codeburn/releases)',
          },
          {
            Option: 'Website',
            'How to get it': '[codeburn.app](https://codeburn.app/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/getagentseal/codeburn](https://github.com/getagentseal/codeburn), MIT',
          },
          {
            Option: 'Privacy',
            'How to get it': '[Privacy page](https://codeburn.app/docs/privacy) named in the README',
          },
        ],
        note: 'The project states there is no paid tier.',
      },
      features: {
        id: 'key-features',
        title: 'What It Does',
        content: [
          '**Features as the project describes them; none has been tested here.**',
        ],
        items: [
          '**Breakdowns.** Cost by tool, model, project and task, and a report of spend per pull request.',
          '**Plan tracking.** Shows how much of a subscription you have used and whether the month is on pace to run past it.',
          '**Local models.** `codeburn model-savings` records a free local model at zero cost and shows what the same tokens would have cost on a paid baseline.',
          '**MCP server.** Lets your agent ask where its tokens went, running locally over stdio.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**CodeBurn reads files already on your disk; the project says there is no account and no proxy.** The command line sends no telemetry.',
          'The app telemetry is described field by field in the README. The project says it never collects prompts, code, file or project names, exact amounts or API keys, and that the only identifier is a random ID created on your machine. It does include your country.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the project\'s statements. PromptQuorum has not inspected the network traffic. The project suggests checking it with a network monitor.',
          },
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
            App: '[claude-devtools](/power-local-llm/claude-devtools-review)',
            Platforms: 'Mac, Windows, Linux, self-hosted',
            'Price / license': 'Free / MIT',
            'Key difference': 'Reads Claude Code logs only, with tool calls and subagent trees',
          },
          {
            App: '[Mission Control](/power-local-llm/mission-control-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Self-hosted dashboard that also dispatches agent tasks',
          },
          {
            App: '[Torrix](/power-local-llm/torrix-review)',
            Platforms: 'Mac, Windows, Linux, self-hosted',
            'Price / license': 'Freemium / source-available',
            'Key difference': 'Records model and tool calls of your own agents, with spend caps',
          },
        ],
        note: 'Pick CodeBurn for a quick view across many coding tools; pick another if you need traces of your own application.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is CodeBurn affiliated with CodeBurn Bt. or codeburn.hu?',
            a: 'No. The project states it is an AgentSeal open-source project with no affiliation to either.',
          },
          {
            q: 'Can I combine a laptop and a desktop?',
            a: 'Yes, on the same local network: the project describes PIN pairing with `codeburn share --pair`.',
          },
          {
            q: 'Does Claude Code deleting old sessions erase my history?',
            a: 'Daily cost and token totals are kept locally, according to the project; session-level detail is lost with the transcripts.',
          },
          {
            q: 'Are there known pricing gaps?',
            a: 'An issue in the tracker, open when we checked, says models with several price tiers are priced at the first tier.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'CodeBurn suits developers who want a free, local view of AI coding spend across several tools. Treat the numbers as estimates, and switch telemetry off in the apps or use only the command line if you do not want usage reports sent.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[GitHub repository](https://github.com/getagentseal/codeburn): README, telemetry table, license and network calls.',
          '[Releases](https://github.com/getagentseal/codeburn/releases): version 0.9.29 and installers.',
          '[Configuration guide](https://github.com/getagentseal/codeburn/blob/main/docs/configuration.md): local models and price overrides.',
          '[Issue 2015](https://github.com/getagentseal/codeburn/issues/2015): tiered pricing report.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[claude-devtools Review](/power-local-llm/claude-devtools-review): Claude Code log viewer.',
          '[Mission Control Review](/power-local-llm/mission-control-review): agent control panel with spend tracking.',
          '[Torrix Review](/power-local-llm/torrix-review): self-hosted call records and spend caps.',
          '[Local AI Software Directory](/directory): more local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'CodeBurn Review: Its App Telemetry Is On by Default',
      description: 'CodeBurn tracks AI coding token costs from local session files. Its desktop and tray apps send anonymous telemetry by default. How to turn it off.',
      url: 'https://www.promptquorum.com/power-local-llm/codeburn-review',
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
        audienceType: 'Developers tracking AI coding token costs',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'CodeBurn',
        },
        {
          '@type': 'Thing',
          name: 'AI coding cost tracking',
        },
        {
          '@type': 'Thing',
          name: 'Token usage',
        },
        {
          '@type': 'Thing',
          name: 'AgentSeal',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/codeburn-review',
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
          name: 'CodeBurn Review',
          item: 'https://www.promptquorum.com/power-local-llm/codeburn-review',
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
    title: 'CodeBurn Review: App-Telemetrie ist standardmäßig an',
    seoTitle: 'CodeBurn Review: App-Telemetrie ist standardmäßig an',
    intro: 'CodeBurn ist ein kostenloses Werkzeug unter MIT-Lizenz von AgentSeal. Es liest die Sitzungsdateien, die Ihre KI-Coding-Tools ohnehin schreiben, und zeigt Token-Verbrauch und Kosten nach Tool, Modell, Projekt und Aufgabe. Es gibt eine Kommandozeile, eine Desktop-App sowie eine Menüleisten- bzw. Tray-App für Mac, Windows und Linux. Grundlage ist das Repository des Projekts; PromptQuorum hat CodeBurn weder installiert noch getestet. Version 0.9.29 erschien am 14. Dezember 2026.',
    metaDescription: 'CodeBurn liest KI-Coding-Kosten aus lokalen Sitzungsdateien. Desktop- und Tray-App senden standardmäßig anonyme Telemetrie. So schalten Sie sie ab.',
    twitterDescription: 'CodeBurn im Überblick: KI-Coding-Kosten aus lokalen Sitzungsdateien. Was gelesen wird, was Ihren Rechner verlässt und wie Sie die Telemetrie abschalten.',
    audience: 'Für Entwicklerinnen und Entwickler, die wissen wollen, wohin Token und Geld fließen, ohne den Datenverkehr über einen Proxy zu leiten.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'CodeBurn Test',
    targetKeywords: [
      'CodeBurn Test',
      'codeburn token tracker',
      'codeburn telemetrie',
      'claude code kosten tracker',
      'ki coding kosten überwachen lokal',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**CodeBurn zeigt, was Ihre KI-Coding-Sitzungen kosten, indem es Dateien liest, die bereits auf Ihrem Rechner liegen.** **Laut Projekt senden Desktop-, Menüleisten- und Tray-App standardmäßig anonyme Nutzungsberichte, die Kommandozeile dagegen keine.**',
    quickAnswerTop: {
      de: {
        question: 'Sendet CodeBurn meinen Code irgendwohin?',
        answer: 'Laut Projekt nein: Prompts, Code, Datei- und Projektnamen werden lokal gelesen und nie gesendet. Einige Netzwerkanfragen gibt es dennoch, siehe unten.',
        bullets: [
          'Kostenlos unter MIT-Lizenz, ohne Konto und ohne API-Schlüssel.',
          'Kein Proxy: Ihr Agent spricht weiter direkt mit seinem Anbieter.',
          'Die Kommandozeile braucht Node.js 22.15 oder neuer.',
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
        label: 'Vor der Installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist CodeBurn?',
        anchor: 'what-is-codeburn',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Was die App kann',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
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
            text: 'CodeBurn ist ein lokaler Kosten- und Token-Tracker, der die Sitzungsprotokolle von KI-Coding-Tools in Ausgabenberichte verwandelt.',
          },
          {
            type: 'plain-terms',
            text: 'Ihre Coding-Assistenten führen Protokoll; CodeBurn liest es und sagt, was Sie wofür ausgegeben haben.',
          },
        ],
        items: [
          'Pflege: Version 0.9.29 erschien am 14. Dezember 2026, im Hauptzweig gab es am 24. Dezember 2026 Commits; keine Warnung wegen Stillstands.',
          'Abdeckung: Dutzende Tools, darunter Claude Code, Codex, Gemini CLI und OpenCode.',
          'Lokale Modelle lassen sich als Ersparnis gegenüber einem kostenpflichtigen Modell Ihrer Wahl zählen.',
          'Hersteller: AgentSeal, ein Open-Source-Projekt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Repository und Versionshinweise. PromptQuorum hat CodeBurn nicht ausgeführt und die Zahlen nicht mit einer Rechnung verglichen.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Telemetrie.** In Desktop-App und macOS-Menüleiste ist sie von Anfang an aktiv; die Windows-Tray-App fragt einmal. Der Bericht enthält die Namen der genutzten Modelle, Tools, Skills und MCP-Server mit gerundeten Mengenbereichen. Abschalten unter Settings, Privacy & data.',
          '**Kosten sind Schätzungen.** Laut Projekt beruhen die Dollarbeträge auf veröffentlichten API-Preisen und sind keine Rechnung; Modelle ohne bekannten Preis erscheinen als unbepreist.',
          '**Weitere Netzwerkzugriffe.** Modellpreise von LiteLLM, Wechselkurse bei anderer Währung, Kontingente bei Anbietern, bei denen Sie angemeldet sind, und für die Cursor-Desktop-App ein Nutzungsexport von cursor.com.',
          '**Installer.** Laut Projekt sind die Mac-Builds signiert und notarisiert. Die .msi-Vorschau der Windows-Tray-App ist unsigniert; empfohlen wird der Microsoft Store.',
          '**Alte Sitzungen.** Tagessummen bleiben erhalten, Details einzelner Sitzungen gehen verloren, wenn ein Tool seine Protokolle löscht.',
        ],
      },
      overview: {
        id: 'what-is-codeburn',
        title: 'Was ist CodeBurn?',
        content: [
          '**CodeBurn ist eine Auswertungsschicht über den Protokollen von KI-Coding-Tools.** Es bepreist jedes Token, schlüsselt Ausgaben nach Tool, Modell, Projekt und Aufgabe auf, listet mit `codeburn optimize` mögliche Verschwendung und kann für Claude Code optional Ausgabenlimits setzen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**CodeBurn ist kostenlos, als Download oder mit einem npm-Befehl.**',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'Kommandozeile',
            Bezug: '`npx codeburn`, `npm install -g codeburn` oder `brew install codeburn` (Node.js 22.15+)',
          },
          {
            Option: 'Mac',
            Bezug: 'Desktop-App für Apple Silicon oder Intel von der [Release-Seite](https://github.com/getagentseal/codeburn/releases)',
          },
          {
            Option: 'Windows',
            Bezug: '[Microsoft Store](https://apps.microsoft.com/detail/9P0R4ZL5XMB8) (empfohlen) oder direkter Installer',
          },
          {
            Option: 'Linux',
            Bezug: '.deb, .rpm oder AppImage von der [Release-Seite](https://github.com/getagentseal/codeburn/releases)',
          },
          {
            Option: 'Website',
            Bezug: '[codeburn.app](https://codeburn.app/)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[github.com/getagentseal/codeburn](https://github.com/getagentseal/codeburn), MIT',
          },
          {
            Option: 'Datenschutz',
            Bezug: '[Datenschutzseite](https://codeburn.app/docs/privacy), auf die die README verweist',
          },
        ],
        note: 'Laut Projekt gibt es keine kostenpflichtige Stufe.',
      },
      features: {
        id: 'key-features',
        title: 'Was die App kann',
        content: [
          '**Funktionen laut Projekt; getestet haben wir keine davon.**',
        ],
        items: [
          '**Aufschlüsselung.** Kosten nach Tool, Modell, Projekt und Aufgabe sowie Ausgaben je Pull Request.',
          '**Abo-Kontrolle.** Zeigt, wie viel eines Abonnements verbraucht ist und ob der Monat darüber hinauszulaufen droht.',
          '**Lokale Modelle.** `codeburn model-savings` führt ein kostenloses lokales Modell ohne Kosten und zeigt, was dieselben Token auf einem kostenpflichtigen Vergleichsmodell gekostet hätten.',
          '**MCP-Server.** Ihr Agent kann lokal über stdio abfragen, wohin seine Token geflossen sind.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**CodeBurn liest Dateien auf Ihrer Festplatte; laut Projekt gibt es weder Konto noch Proxy.** Die Kommandozeile sendet keine Telemetrie.',
          'Die Telemetrie der Apps ist in der README Feld für Feld beschrieben. Demnach werden nie Prompts, Code, Datei- oder Projektnamen, genaue Beträge oder API-Schlüssel erfasst, und die einzige Kennung ist eine auf Ihrem Rechner erzeugte Zufalls-ID. Ihr Land wird mitgesendet.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Projekts. PromptQuorum hat den Netzwerkverkehr nicht geprüft. Das Projekt empfiehlt dafür einen Netzwerkmonitor.',
          },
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
            App: '[claude-devtools](/de/power-local-llm/claude-devtools-review)',
            Plattformen: 'Mac, Windows, Linux, selbst gehostet',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Liest nur Claude-Code-Protokolle, mit Tool-Aufrufen und Subagenten-Bäumen',
          },
          {
            App: '[Mission Control](/de/power-local-llm/mission-control-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Selbst gehostetes Dashboard, das auch Agentenaufgaben verteilt',
          },
          {
            App: '[Torrix](/de/power-local-llm/torrix-review)',
            Plattformen: 'Mac, Windows, Linux, selbst gehostet',
            'Preis / Lizenz': 'Freemium / quelloffen einsehbar',
            'Wichtigster Unterschied': 'Protokolliert Aufrufe eigener Agenten, mit Ausgabenlimits',
          },
        ],
        note: 'CodeBurn für den schnellen Überblick über viele Coding-Tools; wer Traces der eigenen Anwendung braucht, wählt anders.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Gehört CodeBurn zu CodeBurn Bt. oder codeburn.hu?',
            a: 'Nein. Laut Projekt ist es ein Open-Source-Projekt von AgentSeal ohne Verbindung zu beiden.',
          },
          {
            q: 'Kann ich Laptop und Desktop zusammenführen?',
            a: 'Ja, im selben lokalen Netz: Das Projekt beschreibt die Kopplung per PIN mit `codeburn share --pair`.',
          },
          {
            q: 'Verschwindet meine Historie, wenn Claude Code alte Sitzungen löscht?',
            a: 'Laut Projekt bleiben tägliche Kosten- und Token-Summen lokal erhalten; die Sitzungsdetails gehen mit den Protokollen verloren.',
          },
          {
            q: 'Gibt es bekannte Lücken bei den Preisen?',
            a: 'Ein bei unserer Prüfung offenes Issue berichtet, dass Modelle mit mehreren Preisstufen zur ersten Stufe berechnet werden.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'CodeBurn passt zu Entwicklern, die kostenlos und lokal sehen wollen, was KI-Coding über mehrere Tools kostet. Behandeln Sie die Werte als Schätzung und schalten Sie die Telemetrie in den Apps ab oder nutzen Sie nur die Kommandozeile, wenn keine Nutzungsberichte gesendet werden sollen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[GitHub-Repository](https://github.com/getagentseal/codeburn): README, Telemetrie-Tabelle, Lizenz und Netzwerkzugriffe.',
          '[Releases](https://github.com/getagentseal/codeburn/releases): Version 0.9.29 und Installer.',
          '[Konfigurationsanleitung](https://github.com/getagentseal/codeburn/blob/main/docs/configuration.md): lokale Modelle und Preisüberschreibungen.',
          '[Issue 2015](https://github.com/getagentseal/codeburn/issues/2015): Meldung zu gestaffelten Preisen.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[claude-devtools im Test](/de/power-local-llm/claude-devtools-review): Protokoll-Betrachter für Claude Code.',
          '[Mission Control im Test](/de/power-local-llm/mission-control-review): Agenten-Zentrale mit Kostenübersicht.',
          '[Torrix im Test](/de/power-local-llm/torrix-review): selbst gehostete Aufrufprotokolle und Ausgabenlimits.',
          '[Verzeichnis lokaler KI-Software](/de/directory): weitere lokale KI-Werkzeuge.',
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
    title: 'CodeBurn : la télémétrie des applis est activée par défaut',
    seoTitle: 'CodeBurn : ses applications envoient une télémétrie',
    intro: 'CodeBurn est un outil gratuit sous licence MIT, édité par AgentSeal. Il lit les fichiers de session que vos outils de code IA écrivent déjà et affiche la consommation de tokens et le coût par outil, modèle, projet et tâche. Il existe en ligne de commande, en application de bureau et en application de barre de menus ou de zone de notification pour Mac, Windows et Linux. Cet article repose sur le dépôt du projet ; PromptQuorum n\'a ni installé ni testé CodeBurn. La version 0.9.29 est sortie le 14 décembre 2026.',
    metaDescription: 'CodeBurn calcule le coût du code IA à partir de fichiers locaux. Ses applications envoient par défaut une télémétrie anonyme. Comment la couper.',
    twitterDescription: 'CodeBurn : le coût du code IA lu dans vos sessions locales. Ce qui est lu, ce qui sort de votre machine et comment couper la télémétrie.',
    audience: 'Pour les développeurs qui veulent savoir où partent tokens et argent sans faire passer leur trafic par un proxy.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'CodeBurn avis',
    targetKeywords: [
      'CodeBurn avis',
      'codeburn suivi des tokens',
      'codeburn télémétrie',
      'coût claude code',
      'suivi des dépenses de code ia local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**CodeBurn indique ce que coûtent vos sessions de code IA en lisant des fichiers déjà présents sur votre ordinateur.** **Selon le projet, les applications de bureau, de barre de menus et de zone de notification envoient par défaut des rapports d\'usage anonymes, contrairement à la ligne de commande, qui n\'en envoie aucun.**',
    quickAnswerTop: {
      fr: {
        question: 'CodeBurn envoie-t-il mon code quelque part ?',
        answer: 'Non selon le projet : prompts, code, noms de fichiers et de projets sont lus sur le disque et jamais envoyés. Quelques requêtes réseau existent toutefois, détaillées plus bas.',
        bullets: [
          'Gratuit sous licence MIT, sans compte ni clé d\'API.',
          'Pas de proxy : votre agent parle toujours directement à son fournisseur.',
          'La ligne de commande demande Node.js 22.15 ou plus.',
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
        label: 'Avant d\'installer',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu\'est-ce que CodeBurn ?',
        anchor: 'what-is-codeburn',
      },
      {
        label: 'Téléchargement',
        anchor: 'get-it',
      },
      {
        label: 'Ce que fait l\'application',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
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
            text: 'CodeBurn est un suivi local des coûts et des tokens qui transforme les journaux des outils de code IA en rapports de dépenses.',
          },
          {
            type: 'plain-terms',
            text: 'Vos assistants de code tiennent un journal ; CodeBurn le lit et vous dit ce que vous avez dépensé et pour quoi.',
          },
        ],
        items: [
          'Suivi : la version 0.9.29 date du 14 décembre 2026 et la branche principale recevait des commits le 24 décembre 2026 ; aucun avertissement d\'abandon.',
          'Couverture : des dizaines d\'outils, dont Claude Code, Codex, Gemini CLI et OpenCode.',
          'Les modèles locaux peuvent être comptés comme des économies face à un modèle payant de votre choix.',
          'Éditeur : AgentSeal, projet open source.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur le dépôt et les notes de version. PromptQuorum n\'a pas exécuté CodeBurn ni comparé ses chiffres à une facture.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d\'installer',
        items: [
          '**Télémétrie.** L\'application de bureau et la barre de menus macOS démarrent avec elle activée ; l\'application Windows pose la question une fois. Le rapport contient les noms des modèles, outils, skills et serveurs MCP utilisés, avec des volumes par tranches. Désactivation dans Settings, Privacy & data.',
          '**Coûts estimés.** Selon le projet, les montants en dollars reposent sur les tarifs publics des API et ne constituent pas une facture ; un modèle sans tarif connu apparaît sans prix.',
          '**Autres accès réseau.** Tarifs des modèles via LiteLLM, taux de change pour une autre devise, quotas auprès des fournisseurs auxquels vous êtes connecté et, pour l\'application de bureau Cursor, un export d\'usage depuis cursor.com.',
          '**Installateurs.** Selon le projet, les versions Mac sont signées et notariées. L\'aperçu .msi de l\'application Windows n\'est pas signé ; le Microsoft Store est recommandé.',
          '**Anciennes sessions.** Les totaux quotidiens restent, mais le détail par session disparaît quand un outil efface ses transcriptions.',
        ],
      },
      overview: {
        id: 'what-is-codeburn',
        title: 'Qu\'est-ce que CodeBurn ?',
        content: [
          '**CodeBurn est une couche de rapports posée sur les journaux des outils de code IA.** Il chiffre chaque token, répartit la dépense par outil, modèle, projet et tâche, signale les gaspillages probables avec `codeburn optimize` et peut, en option, plafonner la dépense de Claude Code.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Téléchargement',
        content: [
          '**CodeBurn est gratuit, en téléchargement ou avec une commande npm.**',
        ],
        columns: [
          'Option',
          'Comment l\'obtenir',
        ],
        rows: [
          {
            Option: 'Ligne de commande',
            'Comment l\'obtenir': '`npx codeburn`, `npm install -g codeburn` ou `brew install codeburn` (Node.js 22.15+)',
          },
          {
            Option: 'Mac',
            'Comment l\'obtenir': 'Application de bureau Apple Silicon ou Intel depuis la [page des versions](https://github.com/getagentseal/codeburn/releases)',
          },
          {
            Option: 'Windows',
            'Comment l\'obtenir': '[Microsoft Store](https://apps.microsoft.com/detail/9P0R4ZL5XMB8) (recommandé) ou installateur direct',
          },
          {
            Option: 'Linux',
            'Comment l\'obtenir': '.deb, .rpm ou AppImage depuis la [page des versions](https://github.com/getagentseal/codeburn/releases)',
          },
          {
            Option: 'Site web',
            'Comment l\'obtenir': '[codeburn.app](https://codeburn.app/)',
          },
          {
            Option: 'Code source',
            'Comment l\'obtenir': '[github.com/getagentseal/codeburn](https://github.com/getagentseal/codeburn), MIT',
          },
          {
            Option: 'Confidentialité',
            'Comment l\'obtenir': '[Page de confidentialité](https://codeburn.app/docs/privacy) citée dans le README',
          },
        ],
        note: 'Le projet indique qu\'il n\'existe aucune offre payante.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que fait l\'application',
        content: [
          '**Fonctions décrites par le projet ; aucune n\'a été testée ici.**',
        ],
        items: [
          '**Répartition.** Coût par outil, modèle, projet et tâche, ainsi que dépense par pull request.',
          '**Suivi d\'abonnement.** Montre la part consommée et si le mois risque de dépasser l\'offre.',
          '**Modèles locaux.** `codeburn model-savings` compte un modèle local gratuit comme sans coût et indique ce que les mêmes tokens auraient coûté sur un modèle payant de référence.',
          '**Serveur MCP.** Votre agent peut demander où sont partis ses tokens, en local via stdio.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**CodeBurn lit des fichiers présents sur votre disque ; selon le projet, sans compte ni proxy.** La ligne de commande n\'envoie aucune télémétrie.',
          'La télémétrie des applications est décrite champ par champ dans le README. Le projet affirme ne jamais collecter prompts, code, noms de fichiers ou de projets, montants exacts ni clés d\'API, avec pour seul identifiant un ID aléatoire créé sur votre machine. Votre pays est inclus.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations du projet. PromptQuorum n\'a pas inspecté le trafic ; le projet suggère de le vérifier avec un moniteur réseau.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Plateformes',
          'Prix / licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: '[claude-devtools](/fr/power-local-llm/claude-devtools-review)',
            Plateformes: 'Mac, Windows, Linux, auto-hébergé',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Lit uniquement les journaux de Claude Code, avec appels d\'outils et sous-agents',
          },
          {
            Application: '[Mission Control](/fr/power-local-llm/mission-control-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Tableau de bord auto-hébergé qui distribue aussi des tâches aux agents',
          },
          {
            Application: '[Torrix](/fr/power-local-llm/torrix-review)',
            Plateformes: 'Mac, Windows, Linux, auto-hébergé',
            'Prix / licence': 'Freemium / source consultable',
            'Différence principale': 'Enregistre les appels de vos propres agents, avec plafonds de dépense',
          },
        ],
        note: 'CodeBurn pour une vue rapide sur de nombreux outils de code ; pour tracer votre propre application, choisissez autre chose.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'CodeBurn est-il lié à CodeBurn Bt. ou codeburn.hu ?',
            a: 'Non. Le projet indique être un projet open source d\'AgentSeal, sans lien avec l\'un ou l\'autre.',
          },
          {
            q: 'Peut-on réunir un portable et un ordinateur fixe ?',
            a: 'Oui, sur le même réseau local : le projet décrit un appairage par code PIN avec `codeburn share --pair`.',
          },
          {
            q: 'La suppression des anciennes sessions par Claude Code efface-t-elle l\'historique ?',
            a: 'Selon le projet, les totaux quotidiens sont conservés localement ; le détail par session disparaît avec les transcriptions.',
          },
          {
            q: 'Y a-t-il des lacunes de tarification connues ?',
            a: 'Un ticket encore ouvert lors de notre vérification signale que les modèles à plusieurs paliers sont facturés au premier palier.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'CodeBurn convient aux développeurs qui veulent voir gratuitement et localement ce que coûte le code IA sur plusieurs outils. Considérez les chiffres comme des estimations, et coupez la télémétrie dans les applications ou limitez-vous à la ligne de commande si vous ne voulez envoyer aucun rapport.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dépôt GitHub](https://github.com/getagentseal/codeburn) : README, tableau de télémétrie, licence et accès réseau.',
          '[Versions](https://github.com/getagentseal/codeburn/releases) : version 0.9.29 et installateurs.',
          '[Guide de configuration](https://github.com/getagentseal/codeburn/blob/main/docs/configuration.md) : modèles locaux et tarifs personnalisés.',
          '[Ticket 2015](https://github.com/getagentseal/codeburn/issues/2015) : signalement sur les paliers de prix.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Test de claude-devtools](/fr/power-local-llm/claude-devtools-review) : visionneuse des journaux Claude Code.',
          '[Test de Mission Control](/fr/power-local-llm/mission-control-review) : pilotage d\'agents avec suivi des coûts.',
          '[Test de Torrix](/fr/power-local-llm/torrix-review) : journal d\'appels auto-hébergé et plafonds.',
          '[Annuaire des logiciels d\'IA locale](/fr/directory) : d\'autres outils d\'IA locale.',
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
    title: 'CodeBurn: la telemetría de las apps viene activada',
    seoTitle: 'CodeBurn: la telemetría de las apps viene activada',
    intro: 'CodeBurn es una herramienta gratuita con licencia MIT de AgentSeal. Lee los archivos de sesión que tus herramientas de programación con IA ya escriben y muestra el consumo de tokens y el coste por herramienta, modelo, proyecto y tarea. Hay línea de comandos, aplicación de escritorio y aplicación de barra de menús o bandeja para Mac, Windows y Linux. Este análisis se basa en el repositorio del proyecto; PromptQuorum no ha instalado ni probado CodeBurn. La versión 0.9.29 salió el 14 de diciembre de 2026.',
    metaDescription: 'CodeBurn calcula el coste de programar con IA desde archivos locales. Sus apps envían telemetría anónima por defecto. Así se puede desactivar.',
    twitterDescription: 'CodeBurn: el coste de programar con IA leído de tus sesiones locales. Qué lee, qué sale de tu equipo y cómo desactivar la telemetría.',
    audience: 'Para desarrolladores que quieren saber en qué se van los tokens y el dinero sin pasar el tráfico por un proxy.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'CodeBurn análisis',
    targetKeywords: [
      'CodeBurn análisis',
      'codeburn control de tokens',
      'codeburn telemetría',
      'coste de claude code',
      'gasto de programación con ia local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**CodeBurn muestra lo que cuestan tus sesiones de programación con IA leyendo archivos que ya están en tu equipo.** **Según el proyecto, las apps de escritorio, barra de menús y bandeja envían por defecto informes de uso anónimos; la línea de comandos no envía telemetría.**',
    quickAnswerTop: {
      es: {
        question: '¿CodeBurn envía mi código a algún sitio?',
        answer: 'Según el proyecto, no: instrucciones, código y nombres de archivos y proyectos se leen en disco y nunca se envían. Sí hace algunas peticiones de red, detalladas abajo.',
        bullets: [
          'Gratis con licencia MIT, sin cuenta ni clave de API.',
          'No es un proxy: tu agente sigue hablando directamente con su proveedor.',
          'La línea de comandos necesita Node.js 22.15 o posterior.',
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
        label: 'Antes de instalar',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es CodeBurn?',
        anchor: 'what-is-codeburn',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Qué hace',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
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
            text: 'CodeBurn es un medidor local de coste y tokens que convierte los registros de las herramientas de IA para programar en informes de gasto.',
          },
          {
            type: 'plain-terms',
            text: 'Tus asistentes de código llevan un registro; CodeBurn lo lee y te dice cuánto gastaste y en qué.',
          },
        ],
        items: [
          'Mantenimiento: la versión 0.9.29 es del 14 de diciembre de 2026 y la rama principal tenía cambios el 24 de diciembre de 2026, sin aviso de abandono.',
          'Cobertura: decenas de herramientas, entre ellas Claude Code, Codex, Gemini CLI y OpenCode.',
          'Los modelos locales pueden contarse como ahorro frente a un modelo de pago que elijas.',
          'Fabricante: AgentSeal, proyecto de código abierto.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en el repositorio y las notas de versión. PromptQuorum no ha ejecutado CodeBurn ni comparado sus cifras con una factura.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Telemetría.** La app de escritorio y la barra de menús de macOS arrancan con ella activada; la bandeja de Windows pregunta una vez. El informe incluye los nombres de modelos, herramientas, skills y servidores MCP que usas, con volúmenes por tramos. Se desactiva en Settings, Privacy & data.',
          '**Costes estimados.** Según el proyecto, las cifras en dólares usan precios públicos de API y no son una factura; un modelo sin precio conocido aparece sin precio.',
          '**Otras conexiones.** Precios de modelos desde LiteLLM, tipos de cambio si eliges otra moneda, límites del plan en proveedores donde has iniciado sesión y, para la app de escritorio de Cursor, una exportación de uso desde cursor.com.',
          '**Instaladores.** El proyecto indica que las versiones de Mac están firmadas y notarizadas. La vista previa .msi de la bandeja de Windows no está firmada; recomienda Microsoft Store.',
          '**Sesiones antiguas.** Se conservan los totales diarios, pero el detalle por sesión desaparece cuando una herramienta borra sus transcripciones.',
        ],
      },
      overview: {
        id: 'what-is-codeburn',
        title: '¿Qué es CodeBurn?',
        content: [
          '**CodeBurn es una capa de informes sobre los registros que escriben las herramientas de IA para programar.** Pone precio a cada token, reparte el gasto por herramienta, modelo, proyecto y tarea, señala posibles derroches con `codeburn optimize` y puede, de forma opcional, poner topes de gasto en Claude Code.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**CodeBurn es gratis, como descarga o con una orden de npm.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Línea de comandos',
            'Cómo conseguirlo': '`npx codeburn`, `npm install -g codeburn` o `brew install codeburn` (Node.js 22.15+)',
          },
          {
            'Opción': 'Mac',
            'Cómo conseguirlo': 'App de escritorio para Apple Silicon o Intel desde la [página de versiones](https://github.com/getagentseal/codeburn/releases)',
          },
          {
            'Opción': 'Windows',
            'Cómo conseguirlo': '[Microsoft Store](https://apps.microsoft.com/detail/9P0R4ZL5XMB8) (recomendado) o instalador directo',
          },
          {
            'Opción': 'Linux',
            'Cómo conseguirlo': '.deb, .rpm o AppImage desde la [página de versiones](https://github.com/getagentseal/codeburn/releases)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[codeburn.app](https://codeburn.app/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[github.com/getagentseal/codeburn](https://github.com/getagentseal/codeburn), MIT',
          },
          {
            'Opción': 'Privacidad',
            'Cómo conseguirlo': '[Página de privacidad](https://codeburn.app/docs/privacy) citada en el README',
          },
        ],
        note: 'El proyecto afirma que no hay plan de pago.',
      },
      features: {
        id: 'key-features',
        title: 'Qué hace',
        content: [
          '**Funciones según el proyecto; aquí no se ha probado ninguna.**',
        ],
        items: [
          '**Desgloses.** Coste por herramienta, modelo, proyecto y tarea, y gasto por pull request.',
          '**Seguimiento del plan.** Indica cuánto llevas consumido de una suscripción y si el mes va camino de superarla.',
          '**Modelos locales.** `codeburn model-savings` cuenta un modelo local gratuito sin coste y muestra lo que habrían costado los mismos tokens en un modelo de pago de referencia.',
          '**Servidor MCP.** Tu agente puede preguntar en local, por stdio, en qué se fueron sus tokens.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**CodeBurn lee archivos de tu disco; según el proyecto, sin cuenta ni proxy.** La línea de comandos no envía telemetría.',
          'El README describe campo por campo la telemetría de las apps. El proyecto afirma que nunca recoge instrucciones, código, nombres de archivos o proyectos, importes exactos ni claves de API, y que el único identificador es un ID aleatorio creado en tu equipo. Sí incluye tu país.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del proyecto. PromptQuorum no ha inspeccionado el tráfico; el proyecto sugiere comprobarlo con un monitor de red.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Aplicación',
          'Plataformas',
          'Precio / licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            'Aplicación': '[claude-devtools](/es/power-local-llm/claude-devtools-review)',
            Plataformas: 'Mac, Windows, Linux, autoalojado',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Solo lee registros de Claude Code, con llamadas a herramientas y subagentes',
          },
          {
            'Aplicación': '[Mission Control](/es/power-local-llm/mission-control-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Panel autoalojado que además reparte tareas a agentes',
          },
          {
            'Aplicación': '[Torrix](/es/power-local-llm/torrix-review)',
            Plataformas: 'Mac, Windows, Linux, autoalojado',
            'Precio / licencia': 'Freemium / código visible',
            'Diferencia principal': 'Registra las llamadas de tus propios agentes, con topes de gasto',
          },
        ],
        note: 'CodeBurn para una vista rápida de muchas herramientas de código; si necesitas trazas de tu aplicación, elige otra.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿CodeBurn está relacionado con CodeBurn Bt. o codeburn.hu?',
            a: 'No. El proyecto indica que es de código abierto de AgentSeal, sin relación con ninguno.',
          },
          {
            q: '¿Puedo juntar un portátil y un sobremesa?',
            a: 'Sí, en la misma red local: el proyecto describe el emparejamiento con PIN mediante `codeburn share --pair`.',
          },
          {
            q: 'Si Claude Code borra sesiones antiguas, ¿pierdo el historial?',
            a: 'Según el proyecto, los totales diarios se guardan en local; el detalle por sesión se pierde con las transcripciones.',
          },
          {
            q: '¿Hay fallos de precios conocidos?',
            a: 'Una incidencia abierta al revisarlo señala que los modelos con varios tramos de precio se calculan con el primero.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'CodeBurn encaja con quien quiera ver gratis y en local cuánto cuesta programar con IA en varias herramientas. Toma las cifras como estimaciones y desactiva la telemetría en las apps, o usa solo la línea de comandos, si no quieres enviar informes.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Repositorio en GitHub](https://github.com/getagentseal/codeburn): README, tabla de telemetría, licencia y conexiones.',
          '[Versiones](https://github.com/getagentseal/codeburn/releases): versión 0.9.29 e instaladores.',
          '[Guía de configuración](https://github.com/getagentseal/codeburn/blob/main/docs/configuration.md): modelos locales y precios propios.',
          '[Incidencia 2015](https://github.com/getagentseal/codeburn/issues/2015): aviso sobre tramos de precio.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de claude-devtools](/es/power-local-llm/claude-devtools-review): visor de registros de Claude Code.',
          '[Análisis de Mission Control](/es/power-local-llm/mission-control-review): control de agentes con seguimiento de gasto.',
          '[Análisis de Torrix](/es/power-local-llm/torrix-review): registro de llamadas autoalojado y topes.',
          '[Directorio de software de IA local](/es/directory): más herramientas de IA local.',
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
    title: 'CodeBurn: a telemetria dos apps vem ligada por padrão',
    seoTitle: 'CodeBurn: a telemetria dos apps já vem ligada no início',
    intro: 'O CodeBurn é uma ferramenta gratuita com licença MIT da AgentSeal. Ele lê os arquivos de sessão que suas ferramentas de programação com IA já gravam e mostra o consumo de tokens e o custo por ferramenta, modelo, projeto e tarefa. Há linha de comando, aplicativo de desktop e aplicativo de barra de menus ou bandeja para Mac, Windows e Linux. Esta análise se baseia no repositório do projeto; a PromptQuorum não instalou nem testou o CodeBurn. A versão 0.9.29 saiu em 14 de dezembro de 2026.',
    metaDescription: 'O CodeBurn calcula o custo de programar com IA a partir de arquivos locais. Os apps enviam telemetria anônima por padrão. Veja como desligar.',
    twitterDescription: 'CodeBurn: o custo de programar com IA lido das suas sessões locais. O que ele lê, o que sai do computador e como desligar a telemetria.',
    audience: 'Para quem programa e quer saber para onde vão tokens e dinheiro sem passar o tráfego por um proxy.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'CodeBurn análise',
    targetKeywords: [
      'CodeBurn análise',
      'codeburn controle de tokens',
      'codeburn telemetria',
      'custo do claude code',
      'gasto de programação com ia local',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O CodeBurn mostra quanto custam suas sessões de programação com IA lendo arquivos que já estão no seu computador.** **Segundo o projeto, os apps de desktop, barra de menus e bandeja enviam relatórios de uso anônimos por padrão; a linha de comando não envia telemetria.**',
    quickAnswerTop: {
      pt: {
        question: 'O CodeBurn envia meu código para algum lugar?',
        answer: 'Segundo o projeto, não: prompts, código e nomes de arquivos e projetos são lidos no disco e nunca enviados. Há algumas requisições de rede, listadas abaixo.',
        bullets: [
          'Gratuito sob licença MIT, sem conta nem chave de API.',
          'Não é um proxy: seu agente continua falando direto com o provedor.',
          'A linha de comando exige Node.js 22.15 ou mais recente.',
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
        label: 'Antes de instalar',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o CodeBurn?',
        anchor: 'what-is-codeburn',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'O que ele faz',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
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
            text: 'O CodeBurn é um medidor local de custo e tokens que transforma os registros das ferramentas de IA para programação em relatórios de gasto.',
          },
          {
            type: 'plain-terms',
            text: 'Seus assistentes de código guardam um registro; o CodeBurn o lê e diz quanto você gastou e em quê.',
          },
        ],
        items: [
          'Manutenção: a versão 0.9.29 é de 14 de dezembro de 2026 e o ramo principal recebia commits em 24 de dezembro de 2026, sem aviso de abandono.',
          'Cobertura: dezenas de ferramentas, entre elas Claude Code, Codex, Gemini CLI e OpenCode.',
          'Modelos locais podem ser contados como economia frente a um modelo pago que você escolher.',
          'Fabricante: AgentSeal, projeto de código aberto.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado no repositório e nas notas de versão. A PromptQuorum não executou o CodeBurn nem comparou os números com uma fatura.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Telemetria.** O app de desktop e a barra de menus do macOS começam com ela ligada; a bandeja do Windows pergunta uma vez. O relatório inclui os nomes de modelos, ferramentas, skills e servidores MCP usados, com volumes em faixas. Desligue em Settings, Privacy & data.',
          '**Custos são estimativas.** Segundo o projeto, os valores em dólar usam preços públicos de API e não são fatura; um modelo sem preço conhecido aparece sem preço.',
          '**Outras conexões.** Preços de modelos do LiteLLM, câmbio se você escolher outra moeda, limites do plano nos provedores em que está conectado e, para o app de desktop do Cursor, uma exportação de uso do cursor.com.',
          '**Instaladores.** O projeto informa que as versões para Mac são assinadas e notarizadas. A prévia .msi da bandeja do Windows não é assinada; a recomendação é a Microsoft Store.',
          '**Sessões antigas.** Os totais diários ficam, mas o detalhe por sessão some quando a ferramenta apaga as transcrições.',
        ],
      },
      overview: {
        id: 'what-is-codeburn',
        title: 'O que é o CodeBurn?',
        content: [
          '**O CodeBurn é uma camada de relatórios sobre os registros que as ferramentas de IA para programação gravam.** Ele precifica cada token, divide o gasto por ferramenta, modelo, projeto e tarefa, aponta desperdícios prováveis com `codeburn optimize` e pode, opcionalmente, limitar o gasto no Claude Code.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O CodeBurn é gratuito, por download ou com um comando npm.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Linha de comando',
            'Como obter': '`npx codeburn`, `npm install -g codeburn` ou `brew install codeburn` (Node.js 22.15+)',
          },
          {
            'Opção': 'Mac',
            'Como obter': 'App de desktop para Apple Silicon ou Intel na [página de versões](https://github.com/getagentseal/codeburn/releases)',
          },
          {
            'Opção': 'Windows',
            'Como obter': '[Microsoft Store](https://apps.microsoft.com/detail/9P0R4ZL5XMB8) (recomendado) ou instalador direto',
          },
          {
            'Opção': 'Linux',
            'Como obter': '.deb, .rpm ou AppImage na [página de versões](https://github.com/getagentseal/codeburn/releases)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[codeburn.app](https://codeburn.app/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/getagentseal/codeburn](https://github.com/getagentseal/codeburn), MIT',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[Página de privacidade](https://codeburn.app/docs/privacy) citada no README',
          },
        ],
        note: 'O projeto afirma que não há plano pago.',
      },
      features: {
        id: 'key-features',
        title: 'O que ele faz',
        content: [
          '**Recursos descritos pelo projeto; nenhum foi testado aqui.**',
        ],
        items: [
          '**Detalhamento.** Custo por ferramenta, modelo, projeto e tarefa, e gasto por pull request.',
          '**Acompanhamento do plano.** Mostra quanto da assinatura foi usado e se o mês caminha para estourá-la.',
          '**Modelos locais.** `codeburn model-savings` registra um modelo local gratuito sem custo e mostra quanto os mesmos tokens custariam em um modelo pago de referência.',
          '**Servidor MCP.** Seu agente pode perguntar localmente, via stdio, para onde foram os tokens.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**O CodeBurn lê arquivos do seu disco; segundo o projeto, sem conta e sem proxy.** A linha de comando não envia telemetria.',
          'O README descreve a telemetria dos apps campo a campo. O projeto diz que nunca coleta prompts, código, nomes de arquivos ou projetos, valores exatos nem chaves de API, e que o único identificador é um ID aleatório gerado na sua máquina. O país é incluído.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do projeto. A PromptQuorum não inspecionou o tráfego; o projeto sugere conferir com um monitor de rede.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Aplicativo',
          'Plataformas',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            Aplicativo: '[claude-devtools](/pt/power-local-llm/claude-devtools-review)',
            Plataformas: 'Mac, Windows, Linux, auto-hospedado',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Lê só os registros do Claude Code, com chamadas de ferramentas e subagentes',
          },
          {
            Aplicativo: '[Mission Control](/pt/power-local-llm/mission-control-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Painel auto-hospedado que também distribui tarefas a agentes',
          },
          {
            Aplicativo: '[Torrix](/pt/power-local-llm/torrix-review)',
            Plataformas: 'Mac, Windows, Linux, auto-hospedado',
            'Preço / licença': 'Freemium / código visível',
            'Principal diferença': 'Registra chamadas dos seus próprios agentes, com tetos de gasto',
          },
        ],
        note: 'CodeBurn para uma visão rápida de várias ferramentas de código; para rastrear sua própria aplicação, escolha outra.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O CodeBurn tem ligação com a CodeBurn Bt. ou o codeburn.hu?',
            a: 'Não. O projeto afirma ser um projeto de código aberto da AgentSeal, sem vínculo com nenhum deles.',
          },
          {
            q: 'Posso juntar notebook e desktop?',
            a: 'Sim, na mesma rede local: o projeto descreve o pareamento por PIN com `codeburn share --pair`.',
          },
          {
            q: 'Se o Claude Code apagar sessões antigas, perco o histórico?',
            a: 'Segundo o projeto, os totais diários ficam guardados localmente; o detalhe por sessão se perde com as transcrições.',
          },
          {
            q: 'Há falhas de preço conhecidas?',
            a: 'Uma issue aberta quando consultamos relata que modelos com várias faixas de preço são cobrados pela primeira.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O CodeBurn serve para quem quer ver de graça e localmente quanto custa programar com IA em várias ferramentas. Trate os números como estimativas e desligue a telemetria nos apps, ou use só a linha de comando, se não quiser enviar relatórios.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Repositório no GitHub](https://github.com/getagentseal/codeburn): README, tabela de telemetria, licença e conexões.',
          '[Versões](https://github.com/getagentseal/codeburn/releases): versão 0.9.29 e instaladores.',
          '[Guia de configuração](https://github.com/getagentseal/codeburn/blob/main/docs/configuration.md): modelos locais e preços próprios.',
          '[Issue 2015](https://github.com/getagentseal/codeburn/issues/2015): relato sobre faixas de preço.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do claude-devtools](/pt/power-local-llm/claude-devtools-review): visualizador de registros do Claude Code.',
          '[Análise do Mission Control](/pt/power-local-llm/mission-control-review): controle de agentes com acompanhamento de gastos.',
          '[Análise do Torrix](/pt/power-local-llm/torrix-review): registro de chamadas auto-hospedado e tetos.',
          '[Diretório de software de IA local](/pt/directory): mais ferramentas de IA local.',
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
    title: 'CodeBurnレビュー：アプリの利用統計は初期状態でオン',
    seoTitle: 'CodeBurnレビュー：アプリの利用統計は初期状態でオン',
    intro: 'CodeBurnは、AgentSealが公開している無料・MITライセンスのツールです。AIコーディングツールが書き出すセッションファイルを読み、ツール・モデル・プロジェクト・タスクごとのトークン量と費用を表示します。コマンドライン版、デスクトップアプリ、Mac・Windows・Linux向けのメニューバー／トレイアプリがあります。本レビューは公式リポジトリに基づき、PromptQuorumはCodeBurnをインストールも検証もしていません。バージョン0.9.29は2026年12月14日に公開されました。',
    metaDescription: 'CodeBurnはローカルの記録からAIコーディング費用を集計。デスクトップ系アプリは匿名の利用統計を初期状態で送信します。その止め方を解説。',
    twitterDescription: 'CodeBurnレビュー：ローカルのセッション記録からAIコーディング費用を集計。読む情報、外に出る情報、利用統計の停止方法を解説します。',
    audience: 'プロキシを挟まずに、トークンと費用の内訳を把握したい開発者向けです。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'CodeBurn レビュー',
    targetKeywords: [
      'CodeBurn レビュー',
      'codeburn トークン 管理',
      'codeburn テレメトリ',
      'claude code 費用 確認',
      'ai コーディング コスト ローカル',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**CodeBurnは、手元のファイルを読んでAIコーディングの費用を見える化します。** **開発元によると、デスクトップ・メニューバー・トレイの各アプリは匿名の利用統計を初期状態で送信し、コマンドライン版は利用統計を送りません。**',
    quickAnswerTop: {
      ja: {
        question: 'CodeBurnはコードをどこかに送りますか？',
        answer: '開発元によれば送りません。プロンプト、コード、ファイル名、プロジェクト名はディスク上で読むだけです。ただし下記の通信はあります。',
        bullets: [
          'MITライセンスで無料。アカウントもAPIキーも不要です。',
          'プロキシではないため、エージェントは提供元と直接通信します。',
          'コマンドライン版はNode.js 22.15以降が必要です。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡易回答',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前に確認すること',
        anchor: 'before-you-install',
      },
      {
        label: 'CodeBurnとは',
        anchor: 'what-is-codeburn',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'できること',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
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
            text: 'CodeBurnは、AIコーディングツールのログを費用レポートに変えるローカルのコスト・トークン集計ツールです。',
          },
          {
            type: 'plain-terms',
            text: 'コーディング支援ツールが残す記録を読み、何にいくら使ったかを教えてくれます。',
          },
        ],
        items: [
          '保守状況：0.9.29は2026年12月14日公開で、2026年12月24日にもコミットがあり、更新停止の警告はありません。',
          '対応：Claude Code、Codex、Gemini CLI、OpenCodeなど数十種類。',
          'ローカルモデルは、指定した有料モデルとの差額を節約分として集計できます。',
          '提供元：AgentSealのオープンソースプロジェクト。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公式リポジトリとリリースノートに基づきます。PromptQuorumはCodeBurnを実行せず、請求額との照合もしていません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前に確認すること',
        items: [
          '**利用統計。** デスクトップアプリとmacOSメニューバーは初期状態でオン、Windowsトレイは一度だけ確認します。使ったモデル、ツール、スキル、MCPサーバーの名前と、区分化した件数が含まれます。「Settings」の「Privacy & data」でオフにできます。',
          '**費用は推定値。** 開発元によれば公開API価格に基づく金額で、請求書ではありません。価格が不明なモデルは未設定になります。',
          '**その他の通信。** LiteLLMのモデル価格、別通貨を選んだ場合の為替レート、ログイン中の提供元への利用枠の問い合わせ、Cursorのデスクトップアプリではcursor.comからの利用データ取得があります。',
          '**インストーラー。** 開発元はMac版が署名・公証済みとしています。Windowsトレイの.msiプレビュー版は未署名で、Microsoft Storeが推奨されています。',
          '**古いセッション。** 日ごとの合計は残りますが、ツールが記録を削除するとセッション単位の詳細は失われます。',
        ],
      },
      overview: {
        id: 'what-is-codeburn',
        title: 'CodeBurnとは',
        content: [
          '**CodeBurnは、AIコーディングツールの記録を集計するレポート層です。** トークンに価格を付け、ツール・モデル・プロジェクト・タスク別に支出を分け、`codeburn optimize`で無駄の候補を示します。Claude Code向けには任意で支出の上限も設定できます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**CodeBurnは無料で、ダウンロードまたはnpmの1コマンドで導入できます。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'コマンドライン',
            '入手方法': '`npx codeburn`、`npm install -g codeburn`、`brew install codeburn`（Node.js 22.15以降）',
          },
          {
            '項目': 'Mac',
            '入手方法': '[リリースページ](https://github.com/getagentseal/codeburn/releases)のApple Silicon／Intel向けアプリ',
          },
          {
            '項目': 'Windows',
            '入手方法': '[Microsoft Store](https://apps.microsoft.com/detail/9P0R4ZL5XMB8)（推奨）または直接インストーラー',
          },
          {
            '項目': 'Linux',
            '入手方法': '[リリースページ](https://github.com/getagentseal/codeburn/releases)の.deb、.rpm、AppImage',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[codeburn.app](https://codeburn.app/)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/getagentseal/codeburn](https://github.com/getagentseal/codeburn)、MIT',
          },
          {
            '項目': 'プライバシー',
            '入手方法': 'READMEが案内する[プライバシーページ](https://codeburn.app/docs/privacy)',
          },
        ],
        note: '開発元は有料プランはないとしています。',
      },
      features: {
        id: 'key-features',
        title: 'できること',
        content: [
          '**以下は開発元が説明する機能で、当サイトでは検証していません。**',
        ],
        items: [
          '**内訳表示。** ツール・モデル・プロジェクト・タスク別の費用と、プルリクエストごとの支出。',
          '**定額プランの管理。** 利用済みの量と、今月超過しそうかを表示します。',
          '**ローカルモデル。** `codeburn model-savings`で無料のローカルモデルを費用ゼロとして記録し、有料の基準モデルならいくらだったかを示します。',
          '**MCPサーバー。** エージェントがstdio経由で、トークンの使い道をローカルで問い合わせられます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**CodeBurnはディスク上のファイルを読むだけで、開発元によればアカウントもプロキシもありません。** コマンドライン版は利用統計を送りません。',
          'アプリの利用統計はREADMEに項目ごとに記載されています。プロンプト、コード、ファイル名やプロジェクト名、正確な金額、APIキーは収集せず、識別子は端末で生成するランダムIDのみとされています。国の情報は含まれます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の説明です。PromptQuorumは通信を調べていません。開発元はネットワークモニターでの確認を勧めています。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応環境',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[claude-devtools](/ja/power-local-llm/claude-devtools-review)',
            '対応環境': 'Mac、Windows、Linux、セルフホスト',
            '価格・ライセンス': '無料 / MIT',
            '主な違い': 'Claude Codeの記録専用。ツール呼び出しとサブエージェントの構造を表示',
          },
          {
            'アプリ': '[Mission Control](/ja/power-local-llm/mission-control-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格・ライセンス': '無料 / MIT',
            '主な違い': 'エージェントへのタスク割り当てもできるセルフホスト型ダッシュボード',
          },
          {
            'アプリ': '[Torrix](/ja/power-local-llm/torrix-review)',
            '対応環境': 'Mac、Windows、Linux、セルフホスト',
            '価格・ライセンス': 'フリーミアム / ソース公開型',
            '主な違い': '自作エージェントの呼び出しを記録し、支出上限を設定',
          },
        ],
        note: '多くのコーディングツールを手早く見るならCodeBurn、自作アプリのトレースが必要なら別の選択肢です。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '日本円で表示できますか？',
            a: '開発元は米ドル以外の通貨を設定でき、為替レートはFrankfurterから取得すると説明しています。円で見る場合も、請求額そのものではなく公開API価格の換算だと理解してください。',
          },
          {
            q: 'CodeBurn Bt.やcodeburn.huと関係がありますか？',
            a: 'ありません。AgentSealのオープンソースプロジェクトで、どちらとも無関係だと明記されています。',
          },
          {
            q: 'ノートPCとデスクトップをまとめられますか？',
            a: '同じローカルネットワークなら可能です。`codeburn share --pair`でPINによるペアリングができます。',
          },
          {
            q: '価格計算に既知の問題はありますか？',
            a: '確認時点で、価格帯が複数あるモデルが最初の価格帯で計算されるというIssueが未解決でした。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'CodeBurnは、複数のAIコーディングツールの費用を無料・ローカルで把握したい開発者向けです。数値は推定として扱い、利用統計を送りたくない場合はアプリでオフにするか、コマンドライン版だけを使ってください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[GitHubリポジトリ](https://github.com/getagentseal/codeburn)：README、利用統計の表、ライセンス、通信内容。',
          '[リリース](https://github.com/getagentseal/codeburn/releases)：0.9.29とインストーラー。',
          '[設定ガイド](https://github.com/getagentseal/codeburn/blob/main/docs/configuration.md)：ローカルモデルと価格の上書き。',
          '[Issue 2015](https://github.com/getagentseal/codeburn/issues/2015)：段階価格に関する報告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[claude-devtoolsレビュー](/ja/power-local-llm/claude-devtools-review)：Claude Codeのログビューア。',
          '[Mission Controlレビュー](/ja/power-local-llm/mission-control-review)：費用も追えるエージェント管理。',
          '[Torrixレビュー](/ja/power-local-llm/torrix-review)：セルフホストの呼び出し記録と上限。',
          '[ローカルAIソフトウェア一覧](/ja/directory)：ほかのローカルAIツール。',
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
    title: 'CodeBurn 评测：桌面应用的遥测默认开启',
    seoTitle: 'CodeBurn 评测：桌面与托盘应用的遥测默认开启',
    intro: 'CodeBurn 是 AgentSeal 推出的免费工具，采用 MIT 许可证。它读取 AI 编程工具本来就会写下的会话文件，按工具、模型、项目和任务显示令牌用量与费用。提供命令行、桌面应用，以及面向 Mac、Windows 和 Linux 的菜单栏或托盘应用。本文基于项目代码仓库，PromptQuorum 未安装也未测试 CodeBurn。0.9.29 版本发布于 2026年12月14日。',
    metaDescription: 'CodeBurn 从本地会话文件统计 AI 编程费用。其桌面和托盘应用默认发送匿名遥测数据。本文说明发送哪些内容、还有哪些联网请求，以及如何关闭遥测。',
    twitterDescription: 'CodeBurn 评测：从本地会话记录统计 AI 编程费用。读取什么、哪些数据离开电脑、如何关闭遥测。',
    audience: '适合想弄清令牌和费用花在哪里、又不想让流量经过代理的开发者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'CodeBurn 评测',
    targetKeywords: [
      'CodeBurn 评测',
      'codeburn 令牌统计',
      'codeburn 遥测',
      'claude code 费用统计',
      '本地 ai 编程成本监控',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**CodeBurn 通过读取电脑上已有的文件，显示你的 AI 编程会话花了多少钱。** **项目称桌面、菜单栏和托盘应用默认发送匿名使用报告，命令行版本则不发送遥测数据。**',
    quickAnswerTop: {
      zh: {
        question: 'CodeBurn 会把我的代码发出去吗？',
        answer: '项目称不会：提示词、代码、文件名和项目名只在本地读取，从不发送。不过它仍有下述一些联网请求。',
        bullets: [
          'MIT 许可证下免费，无需账号或 API 密钥。',
          '它不是代理，智能体仍直接与服务商通信。',
          '命令行版本需要 Node.js 22.15 或更高。',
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
        label: '安装前须知',
        anchor: 'before-you-install',
      },
      {
        label: 'CodeBurn 是什么？',
        anchor: 'what-is-codeburn',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '主要功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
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
            text: 'CodeBurn 是本地的费用与令牌统计工具，把 AI 编程工具的日志变成支出报告。',
          },
          {
            type: 'plain-terms',
            text: '编程助手会留下记录，CodeBurn 读取这些记录，告诉你花了多少钱、花在哪里。',
          },
        ],
        items: [
          '维护情况：0.9.29 发布于 2026年12月14日，主分支在 2026年12月24日仍有提交，因此无需停更提醒。',
          '覆盖范围：数十种工具，包括 Claude Code、Codex、Gemini CLI 和 OpenCode。',
          '本地模型可以按与某个付费模型的差价记为节省。',
          '开发方：AgentSeal 开源项目。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据项目仓库和版本说明。PromptQuorum 未运行 CodeBurn，也未将其数字与账单核对。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**遥测。** 桌面应用和 macOS 菜单栏默认开启，Windows 托盘会询问一次。报告包含你使用的模型、工具、技能和 MCP 服务器名称，以及分档后的数量。可在 Settings 的 Privacy & data 中关闭。',
          '**费用是估算值。** 项目称美元金额按公开的 API 价格计算，并非账单；没有已知价格的模型显示为未定价。',
          '**其他联网请求。** 从 LiteLLM 获取模型价格；选择其他货币时获取汇率；向已登录的服务商查询套餐额度；使用 Cursor 桌面应用时还会从 cursor.com 下载你自己的用量导出。',
          '**安装包。** 项目称 Mac 版本已签名并经过公证；Windows 托盘的 .msi 预览版未签名，推荐使用 Microsoft Store。',
          '**旧会话。** 每日汇总会保留，但工具删除记录后，单个会话的细节会丢失。',
        ],
      },
      overview: {
        id: 'what-is-codeburn',
        title: 'CodeBurn 是什么？',
        content: [
          '**CodeBurn 是建立在 AI 编程工具日志之上的报表层。** 它为每个令牌计价，按工具、模型、项目和任务拆分支出，用 `codeburn optimize` 列出可能的浪费，还可选择为 Claude Code 设置支出上限。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**CodeBurn 免费，可直接下载或用一条 npm 命令安装。**',
        ],
        columns: [
          '选项',
          '获取方法',
        ],
        rows: [
          {
            '选项': '命令行',
            '获取方法': '`npx codeburn`、`npm install -g codeburn` 或 `brew install codeburn`（Node.js 22.15+）',
          },
          {
            '选项': 'Mac',
            '获取方法': '从[发布页面](https://github.com/getagentseal/codeburn/releases)下载 Apple 芯片或 Intel 版桌面应用',
          },
          {
            '选项': 'Windows',
            '获取方法': '[Microsoft Store](https://apps.microsoft.com/detail/9P0R4ZL5XMB8)（推荐）或直接安装程序',
          },
          {
            '选项': 'Linux',
            '获取方法': '从[发布页面](https://github.com/getagentseal/codeburn/releases)下载 .deb、.rpm 或 AppImage',
          },
          {
            '选项': '官网',
            '获取方法': '[codeburn.app](https://codeburn.app/)',
          },
          {
            '选项': '源代码',
            '获取方法': '[github.com/getagentseal/codeburn](https://github.com/getagentseal/codeburn)，MIT',
          },
          {
            '选项': '隐私',
            '获取方法': 'README 指向的[隐私页面](https://codeburn.app/docs/privacy)',
          },
        ],
        note: '项目称没有付费档位。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**以下功能来自项目说明，本站均未实测。**',
        ],
        items: [
          '**费用拆分。** 按工具、模型、项目和任务统计，并可查看每个 pull request 的支出。',
          '**套餐跟踪。** 显示订阅已用多少，以及本月是否可能超出。',
          '**本地模型。** `codeburn model-savings` 把免费的本地模型记为零成本，并显示同样的令牌在付费参照模型上要花多少。',
          '**MCP 服务器。** 智能体可在本地通过 stdio 查询令牌花在哪里。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**CodeBurn 读取你磁盘上的文件；项目称没有账号，也不做代理。** 命令行版本不发送遥测。',
          '应用遥测在 README 中逐项列出。项目称绝不收集提示词、代码、文件或项目名称、精确金额或 API 密钥，唯一标识是在你电脑上生成的随机 ID。报告会附带国家信息。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为项目方说法。PromptQuorum 未检查网络流量；项目建议用网络监控工具自行核实。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[claude-devtools](/zh/power-local-llm/claude-devtools-review)',
            '平台': 'Mac、Windows、Linux、自托管',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '只读取 Claude Code 日志，展示工具调用和子智能体树',
          },
          {
            '应用': '[Mission Control](/zh/power-local-llm/mission-control-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '自托管控制面板，还能向智能体派发任务',
          },
          {
            '应用': '[Torrix](/zh/power-local-llm/torrix-review)',
            '平台': 'Mac、Windows、Linux、自托管',
            '价格 / 许可证': '免费增值 / 源码可见',
            '主要区别': '记录你自己智能体的调用，并设支出上限',
          },
        ],
        note: '想快速查看多种编程工具就用 CodeBurn；需要追踪自己应用的调用链则另选。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'CodeBurn 与 CodeBurn Bt. 或 codeburn.hu 有关系吗？',
            a: '没有。项目声明它是 AgentSeal 的开源项目，与两者均无关联。',
          },
          {
            q: '能把笔记本和台式机的数据合并吗？',
            a: '可以，需在同一局域网内：项目介绍了用 `codeburn share --pair` 进行 PIN 配对。',
          },
          {
            q: 'Claude Code 删除旧会话会丢失历史吗？',
            a: '项目称每日费用和令牌总量保存在本地；会话级细节会随记录一起丢失。',
          },
          {
            q: '有已知的计价问题吗？',
            a: '我们查看时，有一个未关闭的 issue 称多档定价的模型按第一档计算。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'CodeBurn 适合想免费、本地查看多种 AI 编程工具花费的开发者。请把数字当作估算；如果不想发送使用报告，就在应用中关闭遥测，或只用命令行版本。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[GitHub 仓库](https://github.com/getagentseal/codeburn)：README、遥测字段表、许可证和联网请求。',
          '[版本发布](https://github.com/getagentseal/codeburn/releases)：0.9.29 与安装包。',
          '[配置指南](https://github.com/getagentseal/codeburn/blob/main/docs/configuration.md)：本地模型与价格覆盖。',
          '[Issue 2015](https://github.com/getagentseal/codeburn/issues/2015)：分档定价问题报告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[claude-devtools 评测](/zh/power-local-llm/claude-devtools-review)：Claude Code 日志查看器。',
          '[Mission Control 评测](/zh/power-local-llm/mission-control-review)：带费用跟踪的智能体控制台。',
          '[Torrix 评测](/zh/power-local-llm/torrix-review)：自托管调用记录与支出上限。',
          '[本地 AI 软件目录](/zh/directory)：更多本地 AI 工具。',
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
    title: 'مراجعة CodeBurn: القياس عن بُعد مفعّل في التطبيقات افتراضيًا',
    seoTitle: 'مراجعة CodeBurn: القياس عن بُعد مفعّل في التطبيقات',
    intro: 'CodeBurn أداة مجانية برخصة MIT من AgentSeal. تقرأ ملفات الجلسات التي تكتبها أدوات البرمجة بالذكاء الاصطناعي أصلًا، وتعرض استهلاك الرموز والتكلفة حسب الأداة والنموذج والمشروع والمهمة. تتوفر كسطر أوامر وتطبيق سطح مكتب وتطبيق في شريط القوائم أو علبة النظام لأنظمة Mac وWindows وLinux. تعتمد هذه المراجعة على مستودع المشروع، ولم يثبّت PromptQuorum أداة CodeBurn ولم يختبرها. صدر الإصدار 0.9.29 في 14 ديسمبر 2026.',
    metaDescription: 'يحسب CodeBurn تكلفة البرمجة بالذكاء الاصطناعي من ملفات محلية. تطبيقاته ترسل قياسات مجهولة افتراضيًا. إليك كيف توقفها.',
    twitterDescription: 'مراجعة CodeBurn: تكلفة البرمجة من سجلاتك المحلية. ما يقرؤه وما يغادر حاسوبك وكيف توقف القياس عن بُعد.',
    audience: 'للمطورين الذين يريدون معرفة أين تذهب الرموز والأموال دون تمرير حركة البيانات عبر وسيط.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة CodeBurn',
    targetKeywords: [
      'مراجعة CodeBurn',
      'تتبع الرموز codeburn',
      'codeburn القياس عن بعد',
      'تكلفة claude code',
      'تتبع تكلفة البرمجة بالذكاء الاصطناعي محليًا',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**يُظهر CodeBurn تكلفة جلسات البرمجة بالذكاء الاصطناعي بقراءة ملفات موجودة على حاسوبك.** **يقول المشروع إن تطبيقات سطح المكتب وشريط القوائم وعلبة النظام ترسل تقارير استخدام مجهولة افتراضيًا، أما سطر الأوامر فلا يرسل أي قياسات.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يرسل CodeBurn شيفرتي إلى أي مكان؟',
        answer: 'لا بحسب المشروع: تُقرأ الأوامر والشيفرة وأسماء الملفات والمشاريع من القرص ولا تُرسل أبدًا. لكنه يجري بعض طلبات الشبكة المذكورة أدناه.',
        bullets: [
          'مجاني برخصة MIT دون حساب أو مفتاح API.',
          'ليس وسيطًا: يتواصل وكيلك مع مزوده مباشرة.',
          'يحتاج سطر الأوامر إلى Node.js 22.15 أو أحدث.',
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
        label: 'قبل التثبيت',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو CodeBurn؟',
        anchor: 'what-is-codeburn',
      },
      {
        label: 'طرق الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ماذا يفعل',
        anchor: 'key-features',
      },
      {
        label: 'مسار البيانات والخصوصية',
        anchor: 'privacy',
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
            text: 'CodeBurn أداة محلية لتتبع التكلفة والرموز تحوّل سجلات أدوات البرمجة بالذكاء الاصطناعي إلى تقارير إنفاق.',
          },
          {
            type: 'plain-terms',
            text: 'تحتفظ مساعدات البرمجة بسجلات، فيقرؤها CodeBurn ويخبرك بما أنفقته وعلى ماذا.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 0.9.29 في 14 ديسمبر 2026 وكان الفرع الرئيسي يتلقى تعديلات في 24 ديسمبر 2026، فلا ينطبق تحذير التوقف.',
          'التغطية: عشرات الأدوات منها Claude Code وCodex وGemini CLI وOpenCode.',
          'يمكن احتساب النماذج المحلية كتوفير مقارنة بنموذج مدفوع تختاره.',
          'الجهة المطورة: AgentSeal، مشروع مفتوح المصدر.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى المستودع وملاحظات الإصدارات. لم يشغّل PromptQuorum الأداة ولم يقارن أرقامها بفاتورة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**القياس عن بُعد.** يبدأ مفعّلًا في تطبيق سطح المكتب وشريط قوائم macOS، ويسأل تطبيق Windows مرة واحدة. يتضمن التقرير أسماء النماذج والأدوات والمهارات وخوادم MCP التي تستخدمها مع أعداد ضمن نطاقات. يمكن إيقافه من Settings ثم Privacy & data.',
          '**التكاليف تقديرية.** بحسب المشروع تستند المبالغ بالدولار إلى أسعار API المنشورة وليست فاتورة، ويظهر النموذج مجهول السعر دون تسعير.',
          '**اتصالات أخرى.** أسعار النماذج من LiteLLM، وأسعار الصرف عند اختيار عملة أخرى، وحدود الخطط لدى المزودين الذين سجّلت الدخول إليهم، ولتطبيق Cursor المكتبي ملف استخدامك من cursor.com.',
          '**المثبّتات.** يقول المشروع إن نسخ Mac موقّعة وموثّقة من Apple، وإن معاينة .msi لتطبيق Windows غير موقّعة ويوصي بمتجر Microsoft.',
          '**الجلسات القديمة.** تبقى المجاميع اليومية، وتضيع تفاصيل الجلسات حين تحذف الأداة سجلاتها.',
        ],
      },
      overview: {
        id: 'what-is-codeburn',
        title: 'ما هو CodeBurn؟',
        content: [
          '**CodeBurn طبقة تقارير فوق السجلات التي تكتبها أدوات البرمجة.** يسعّر كل رمز ويوزع الإنفاق حسب الأداة والنموذج والمشروع والمهمة، ويشير إلى الهدر المحتمل عبر `codeburn optimize`، ويمكنه اختياريًا وضع سقف إنفاق لـ Claude Code.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول عليه',
        content: [
          '**CodeBurn مجاني، بالتنزيل أو بأمر npm واحد.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'سطر الأوامر',
            'طريقة الحصول عليه': '`npx codeburn` أو `npm install -g codeburn` أو `brew install codeburn` (Node.js 22.15+)',
          },
          {
            'الخيار': 'Mac',
            'طريقة الحصول عليه': 'تطبيق لمعالجات Apple أو Intel من [صفحة الإصدارات](https://github.com/getagentseal/codeburn/releases)',
          },
          {
            'الخيار': 'Windows',
            'طريقة الحصول عليه': '[متجر Microsoft](https://apps.microsoft.com/detail/9P0R4ZL5XMB8) (موصى به) أو مثبّت مباشر',
          },
          {
            'الخيار': 'Linux',
            'طريقة الحصول عليه': '.deb أو .rpm أو AppImage من [صفحة الإصدارات](https://github.com/getagentseal/codeburn/releases)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[codeburn.app](https://codeburn.app/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[github.com/getagentseal/codeburn](https://github.com/getagentseal/codeburn)، MIT',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول عليه': '[صفحة الخصوصية](https://codeburn.app/docs/privacy) المذكورة في README',
          },
        ],
        note: 'يقول المشروع إنه لا توجد خطة مدفوعة.',
      },
      features: {
        id: 'key-features',
        title: 'ماذا يفعل',
        content: [
          '**هذه ميزات يصفها المشروع ولم نختبر أيًا منها.**',
        ],
        items: [
          '**التفصيل.** التكلفة حسب الأداة والنموذج والمشروع والمهمة، والإنفاق لكل طلب دمج.',
          '**متابعة الاشتراك.** يبين المستهلك منه وهل يتجه الشهر لتجاوزه.',
          '**النماذج المحلية.** يسجل `codeburn model-savings` النموذج المحلي المجاني بلا تكلفة ويعرض تكلفة الرموز نفسها على نموذج مدفوع مرجعي.',
          '**خادم MCP.** يستطيع وكيلك أن يسأل محليًا عبر stdio أين ذهبت رموزه.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'مسار البيانات والخصوصية',
        content: [
          '**يقرأ CodeBurn ملفات من قرصك، وبحسب المشروع بلا حساب ولا وسيط.** ولا يرسل سطر الأوامر أي قياسات.',
          'يصف ملف README قياسات التطبيقات حقلًا حقلًا. ويقول المشروع إنه لا يجمع الأوامر أو الشيفرة أو أسماء الملفات أو المشاريع أو المبالغ الدقيقة أو مفاتيح API، وإن المعرّف الوحيد رقم عشوائي يُنشأ على جهازك. ويتضمن التقرير بلدك.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المشروع. لم يفحص PromptQuorum حركة الشبكة، ويقترح المشروع التحقق بأداة مراقبة.',
          },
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
          'الفرق الأساسي',
        ],
        rows: [
          {
            'التطبيق': '[claude-devtools](/ar/power-local-llm/claude-devtools-review)',
            'المنصات': 'Mac وWindows وLinux واستضافة ذاتية',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'يقرأ سجلات Claude Code فقط مع استدعاءات الأدوات والوكلاء الفرعيين',
          },
          {
            'التطبيق': '[Mission Control](/ar/power-local-llm/mission-control-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'لوحة تحكم ذاتية الاستضافة توزع المهام على الوكلاء أيضًا',
          },
          {
            'التطبيق': '[Torrix](/ar/power-local-llm/torrix-review)',
            'المنصات': 'Mac وWindows وLinux واستضافة ذاتية',
            'السعر / الترخيص': 'مجاني مع خطط مدفوعة / الشيفرة متاحة للاطلاع',
            'الفرق الأساسي': 'يسجل استدعاءات وكلائك مع سقوف إنفاق',
          },
        ],
        note: 'اختر CodeBurn لنظرة سريعة على أدوات برمجة كثيرة، واختر غيره لتتبع تطبيقك الخاص.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل لـ CodeBurn صلة بشركة CodeBurn Bt. أو codeburn.hu؟',
            a: 'لا. يذكر المشروع أنه مشروع مفتوح المصدر من AgentSeal ولا صلة له بأي منهما.',
          },
          {
            q: 'هل يمكن جمع بيانات حاسوبين؟',
            a: 'نعم على الشبكة المحلية نفسها: يصف المشروع الإقران برقم PIN عبر `codeburn share --pair`.',
          },
          {
            q: 'هل يضيع سجلي حين يحذف Claude Code الجلسات القديمة؟',
            a: 'بحسب المشروع تُحفظ المجاميع اليومية محليًا، وتضيع تفاصيل الجلسات مع السجلات.',
          },
          {
            q: 'هل هناك ثغرات تسعير معروفة؟',
            a: 'كان بلاغ مفتوح وقت التحقق يفيد بأن النماذج متعددة الشرائح تُسعَّر بالشريحة الأولى.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب CodeBurn المطورين الذين يريدون رؤية محلية مجانية لتكلفة البرمجة عبر أدوات عدة. تعامل مع الأرقام كتقديرات، وأوقف القياس عن بُعد في التطبيقات أو اكتفِ بسطر الأوامر إن لم ترد إرسال تقارير.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[مستودع GitHub](https://github.com/getagentseal/codeburn): ملف README وجدول القياسات والرخصة والاتصالات.',
          '[الإصدارات](https://github.com/getagentseal/codeburn/releases): الإصدار 0.9.29 والمثبّتات.',
          '[دليل الإعداد](https://github.com/getagentseal/codeburn/blob/main/docs/configuration.md): النماذج المحلية وتعديل الأسعار.',
          '[البلاغ 2015](https://github.com/getagentseal/codeburn/issues/2015): عن شرائح الأسعار.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة claude-devtools](/ar/power-local-llm/claude-devtools-review): عارض سجلات Claude Code.',
          '[مراجعة Mission Control](/ar/power-local-llm/mission-control-review): إدارة وكلاء مع تتبع الإنفاق.',
          '[مراجعة Torrix](/ar/power-local-llm/torrix-review): سجل استدعاءات ذاتي الاستضافة وسقوف.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): أدوات محلية أخرى.',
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
    title: 'CodeBurn 리뷰: 앱 원격 측정이 기본으로 켜져 있음',
    seoTitle: 'CodeBurn 리뷰: 데스크톱 앱 원격 측정이 기본으로 켜짐',
    intro: 'CodeBurn은 AgentSeal이 만든 MIT 라이선스의 무료 도구입니다. AI 코딩 도구가 이미 남기는 세션 파일을 읽어 도구, 모델, 프로젝트, 작업별 토큰 사용량과 비용을 보여 줍니다. 명령줄, 데스크톱 앱, Mac·Windows·Linux용 메뉴 막대 또는 트레이 앱이 있습니다. 이 리뷰는 프로젝트 저장소를 바탕으로 하며, PromptQuorum은 CodeBurn을 설치하거나 시험하지 않았습니다. 0.9.29 버전은 2026년 12월 14일에 출시되었습니다.',
    metaDescription: 'CodeBurn은 로컬 세션 파일로 AI 코딩 비용을 집계합니다. 데스크톱·트레이 앱은 익명 원격 측정을 기본 전송합니다. 끄는 방법을 정리했습니다.',
    twitterDescription: 'CodeBurn 리뷰: 로컬 세션 기록으로 AI 코딩 비용 확인. 무엇을 읽고 무엇이 나가며 원격 측정을 어떻게 끄는지.',
    audience: '프록시를 거치지 않고 토큰과 비용이 어디에 쓰이는지 알고 싶은 개발자를 위한 글입니다.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'CodeBurn 리뷰',
    targetKeywords: [
      'CodeBurn 리뷰',
      'codeburn 토큰 추적',
      'codeburn 원격 측정',
      'claude code 비용 확인',
      '로컬 ai 코딩 비용 모니터',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**CodeBurn은 컴퓨터에 이미 있는 파일을 읽어 AI 코딩 세션 비용을 보여 줍니다.** **프로젝트에 따르면 데스크톱, 메뉴 막대, 트레이 앱은 익명 사용 보고를 기본으로 보내고, 명령줄은 원격 측정을 보내지 않습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'CodeBurn이 내 코드를 어딘가로 보내나요?',
        answer: '프로젝트에 따르면 아닙니다. 프롬프트, 코드, 파일명, 프로젝트명은 디스크에서 읽을 뿐 전송하지 않습니다. 다만 아래와 같은 네트워크 요청은 있습니다.',
        bullets: [
          'MIT 라이선스로 무료이며 계정이나 API 키가 필요 없습니다.',
          '프록시가 아니므로 에이전트는 제공업체와 직접 통신합니다.',
          '명령줄은 Node.js 22.15 이상이 필요합니다.',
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
        label: '설치 전에 확인할 것',
        anchor: 'before-you-install',
      },
      {
        label: 'CodeBurn란?',
        anchor: 'what-is-codeburn',
      },
      {
        label: '다운로드',
        anchor: 'get-it',
      },
      {
        label: '주요 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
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
        label: '총평',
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
            text: 'CodeBurn은 AI 코딩 도구의 기록을 지출 보고서로 바꾸는 로컬 비용·토큰 추적기입니다.',
          },
          {
            type: 'plain-terms',
            text: '코딩 도우미가 남긴 기록을 읽어 무엇에 얼마를 썼는지 알려 줍니다.',
          },
        ],
        items: [
          '유지 관리: 0.9.29는 2026년 12월 14일에 출시되었고 2026년 12월 24일에도 커밋이 있어 중단 경고는 없습니다.',
          '지원 범위: Claude Code, Codex, Gemini CLI, OpenCode 등 수십 가지 도구.',
          '로컬 모델은 지정한 유료 모델 대비 절약액으로 계산할 수 있습니다.',
          '개발사: AgentSeal의 오픈소스 프로젝트.',
        ],
        callouts: [
          {
            type: 'note',
            text: '저장소와 릴리스 노트를 바탕으로 합니다. PromptQuorum은 CodeBurn을 실행하거나 청구서와 대조하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전에 확인할 것',
        items: [
          '**원격 측정.** 데스크톱 앱과 macOS 메뉴 막대는 켜진 상태로 시작하고 Windows 트레이는 한 번 묻습니다. 보고에는 사용한 모델, 도구, 스킬, MCP 서버 이름과 구간으로 묶은 횟수가 들어갑니다. Settings의 Privacy & data에서 끌 수 있습니다.',
          '**비용은 추정치.** 프로젝트에 따르면 달러 금액은 공개 API 가격 기준이며 청구서가 아닙니다. 가격을 모르는 모델은 미책정으로 표시됩니다.',
          '**그 밖의 통신.** LiteLLM의 모델 가격, 다른 통화 선택 시 환율, 로그인한 제공업체의 요금제 한도, Cursor 데스크톱 앱의 경우 cursor.com의 사용 내역 내려받기가 있습니다.',
          '**설치 파일.** 프로젝트는 Mac 빌드가 서명·공증되었다고 밝힙니다. Windows 트레이 .msi 미리보기는 서명이 없어 Microsoft Store를 권장합니다.',
          '**오래된 세션.** 일별 합계는 남지만 도구가 기록을 지우면 세션별 상세는 사라집니다.',
        ],
      },
      overview: {
        id: 'what-is-codeburn',
        title: 'CodeBurn란?',
        content: [
          '**CodeBurn은 AI 코딩 도구의 기록 위에 얹는 보고 계층입니다.** 토큰마다 가격을 매겨 도구, 모델, 프로젝트, 작업별로 지출을 나누고, `codeburn optimize`로 낭비 가능성을 알려 주며, 선택적으로 Claude Code에 지출 한도를 둘 수 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '다운로드',
        content: [
          '**CodeBurn은 무료이며 내려받거나 npm 명령 한 줄로 설치합니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': '명령줄',
            '받는 방법': '`npx codeburn`, `npm install -g codeburn`, `brew install codeburn` (Node.js 22.15+)',
          },
          {
            '항목': 'Mac',
            '받는 방법': '[릴리스 페이지](https://github.com/getagentseal/codeburn/releases)의 Apple 실리콘 또는 Intel용 앱',
          },
          {
            '항목': 'Windows',
            '받는 방법': '[Microsoft Store](https://apps.microsoft.com/detail/9P0R4ZL5XMB8)(권장) 또는 직접 설치 파일',
          },
          {
            '항목': 'Linux',
            '받는 방법': '[릴리스 페이지](https://github.com/getagentseal/codeburn/releases)의 .deb, .rpm, AppImage',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[codeburn.app](https://codeburn.app/)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/getagentseal/codeburn](https://github.com/getagentseal/codeburn), MIT',
          },
          {
            '항목': '개인정보',
            '받는 방법': 'README가 안내하는 [개인정보 페이지](https://codeburn.app/docs/privacy)',
          },
        ],
        note: '프로젝트는 유료 등급이 없다고 밝힙니다.',
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**아래는 프로젝트가 설명하는 기능이며 여기서는 시험하지 않았습니다.**',
        ],
        items: [
          '**비용 분석.** 도구, 모델, 프로젝트, 작업별 비용과 풀 리퀘스트별 지출.',
          '**구독 추적.** 요금제를 얼마나 썼는지, 이번 달 초과할 흐름인지 보여 줍니다.',
          '**로컬 모델.** `codeburn model-savings`는 무료 로컬 모델을 비용 0으로 두고 유료 기준 모델이었다면 얼마였을지 보여 줍니다.',
          '**MCP 서버.** 에이전트가 stdio로 로컬에서 토큰 사용처를 물을 수 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**CodeBurn은 디스크의 파일을 읽으며, 프로젝트에 따르면 계정도 프록시도 없습니다.** 명령줄은 원격 측정을 보내지 않습니다.',
          '앱 원격 측정 항목은 README에 하나씩 적혀 있습니다. 프롬프트, 코드, 파일·프로젝트 이름, 정확한 금액, API 키는 수집하지 않으며 식별자는 기기에서 만든 무작위 ID뿐이라고 합니다. 국가 정보는 포함됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 프로젝트의 설명입니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다. 프로젝트는 네트워크 모니터로 확인하라고 권합니다.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 앱과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[claude-devtools](/ko/power-local-llm/claude-devtools-review)',
            '플랫폼': 'Mac, Windows, Linux, 자체 호스팅',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': 'Claude Code 기록 전용, 도구 호출과 하위 에이전트 트리 표시',
          },
          {
            '앱': '[Mission Control](/ko/power-local-llm/mission-control-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '에이전트 작업 배분까지 하는 자체 호스팅 대시보드',
          },
          {
            '앱': '[Torrix](/ko/power-local-llm/torrix-review)',
            '플랫폼': 'Mac, Windows, Linux, 자체 호스팅',
            '가격 / 라이선스': '부분 유료 / 소스 공개형',
            '주요 차이': '자체 에이전트 호출을 기록하고 지출 상한 설정',
          },
        ],
        note: '여러 코딩 도구를 빠르게 보려면 CodeBurn, 내 애플리케이션 추적이 필요하면 다른 도구를 고르십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '원화로 볼 수 있나요?',
            a: '프로젝트는 달러 외 통화를 설정할 수 있고 환율은 Frankfurter에서 가져온다고 설명합니다. 원화로 보더라도 실제 청구액이 아니라 공개 API 가격의 환산치입니다.',
          },
          {
            q: 'CodeBurn Bt.나 codeburn.hu와 관련이 있나요?',
            a: '없습니다. AgentSeal의 오픈소스 프로젝트이며 두 곳과 무관하다고 밝힙니다.',
          },
          {
            q: '노트북과 데스크톱을 합칠 수 있나요?',
            a: '같은 로컬 네트워크에서 가능합니다. `codeburn share --pair`로 PIN 페어링합니다.',
          },
          {
            q: '알려진 가격 계산 문제가 있나요?',
            a: '확인 시점에, 가격 구간이 여럿인 모델이 첫 구간 가격으로 계산된다는 이슈가 열려 있었습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'CodeBurn은 여러 AI 코딩 도구의 비용을 무료로 로컬에서 보려는 개발자에게 맞습니다. 수치는 추정치로 보고, 사용 보고를 보내고 싶지 않다면 앱에서 원격 측정을 끄거나 명령줄만 쓰십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[GitHub 저장소](https://github.com/getagentseal/codeburn): README, 원격 측정 표, 라이선스, 통신 내역.',
          '[릴리스](https://github.com/getagentseal/codeburn/releases): 0.9.29와 설치 파일.',
          '[설정 안내](https://github.com/getagentseal/codeburn/blob/main/docs/configuration.md): 로컬 모델과 가격 재정의.',
          '[이슈 2015](https://github.com/getagentseal/codeburn/issues/2015): 구간 가격 관련 보고.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[claude-devtools 리뷰](/ko/power-local-llm/claude-devtools-review): Claude Code 로그 뷰어.',
          '[Mission Control 리뷰](/ko/power-local-llm/mission-control-review): 비용 추적이 있는 에이전트 관리.',
          '[Torrix 리뷰](/ko/power-local-llm/torrix-review): 자체 호스팅 호출 기록과 상한.',
          '[로컬 AI 소프트웨어 목록](/ko/directory): 다른 로컬 AI 도구.',
        ],
      },
    },
  },
}
