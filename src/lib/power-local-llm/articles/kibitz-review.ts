// Kibitz Review: live commentary and prompt dispatch for Claude Code and Codex sessions
// Slug: kibitz-review
// Sources (all read 2026-12-25, no hands-on testing): kibitz.sh and its privacy page and terms, GitHub repository kibitzsh/kibitz (README, LICENSE,
// src/core, package.json, commits, release v0.0.5), VS Code Marketplace listing, npm registry, Homebrew tap formula.
// Added at the owner's request, not the maker's (no founder badge). Last upstream update 2026-10-02 (commit) => not stale on 2026-12-25;
// it crosses the 3-month line in early January 2027.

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
    heroImage: '/images/kibitz-review-hero-en.webp',
    originalSource: 'https://kibitz.sh',
    nugget: {
      angle: 'commentary runs on your Claude or Codex plan',
      fact: 'Kibitz generates its commentary by calling the Claude or Codex command-line tool on your own subscription; the default model in the code is Claude Opus and the default summary interval is 30 seconds.',
      sourceUrl: 'https://github.com/kibitzsh/kibitz/blob/master/src/core/types.ts',
      readDate: '2026-12-25',
    },
    title: 'Kibitz Review: Its Commentary Runs on Your Claude or Codex Plan',
    seoTitle: 'Kibitz Review: Commentary Uses Your Claude or Codex Plan',
    intro: '[Kibitz](https://kibitz.sh) is a VS Code extension and terminal tool that watches Claude Code and Codex sessions, explains in short commentary what each one is doing, and sends prompts to them. It runs on your computer, but the commentary is written by cloud models that you reach through your own Claude or Codex login. This review is based on the official site, the source code and the package listings, read on 25 December 2026; PromptQuorum has not installed or tested Kibitz.',
    metaDescription: 'Kibitz review: watch Claude Code and Codex sessions in one feed. The commentary uses your own Claude or Codex plan. Install options and limits.',
    twitterDescription: 'Kibitz narrates your Claude Code and Codex sessions. The commentary runs on your own plan. What to check first.',
    audience: 'Developers who run several Claude Code or Codex sessions and want to know what Kibitz does with them',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kibitz review',
    targetKeywords: [
      'Kibitz review',
      'Kibitz VS Code',
      'monitor Claude Code sessions',
      'Codex session monitor',
      'Kibitz CLI',
      'Kibitz install',
    ],
    current_models_mentioned: [
      'Claude',
      'GPT-4o',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Kibitz is a free, MIT-licensed monitor for Claude Code and Codex sessions on macOS and Windows, with best-effort Linux support.** **It has no model of its own: according to the source code, each commentary is a call to Claude or Codex on your subscription.**',
    quickAnswerTop: {
      en: {
        question: 'Does Kibitz run a local model?',
        answer: 'No local-model option is documented. Kibitz itself runs on your machine and hands the writing to the Claude or Codex command-line tool you already use.',
        bullets: [
          'At least one of the two tools must be installed and signed in.',
          'Summaries are batched; the default interval in the code is 30 seconds, adjustable up to 1 hour.',
          'The maker lists macOS and Windows as supported.',
          'The published packages date from 1 March 2026.',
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
        label: 'Before You Install Kibitz',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Kibitz?',
        anchor: 'what-is',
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
        label: 'Features',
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
            text: 'Kibitz shows a running, plain-language feed of what your coding agents are doing and lets you send them prompts from one box.',
          },
          {
            type: 'plain-terms',
            text: 'Think of a commentator sitting next to your terminal windows: it reads the session logs and tells you what happened, and you can reply to any of them.',
          },
        ],
        items: [
          'Maintenance: the last commit found is from 2 October 2026 (a Windows build fix); the newest Marketplace version is 0.0.9 from 1 March 2026. No stale warning applies today, but the three-month mark falls in early January 2027.',
          'Sessions: reads Claude Code and Codex session files; no other agent is listed.',
          'Control: prompts go to one chosen session or a new one, not to several at once.',
          'Licence: MIT, free.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the Kibitz site, repository and package listings, read on 25 December 2026. PromptQuorum has not installed or run Kibitz.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Kibitz',
        content: '**Four things to know that the landing page does not lead with.**',
        items: [
          'Usage cost: the commentary calls count against your own plan, and the [default model in the code](https://github.com/kibitzsh/kibitz/blob/master/src/core/types.ts) is Claude Opus. Pick a smaller model or a longer interval if you want to spend less.',
          'Versions differ by channel: [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz) 0.0.9, [npm](https://www.npmjs.com/package/@kibitzsh/kibitz) and the Homebrew formula 0.0.6, GitHub release 0.0.5.',
          'Be careful: event summaries from your sessions go to the model provider behind the chosen tool; see the data-flow section.',
          'Alternatives: [Emdash](/power-local-llm/emdash-review) or [opcode](/power-local-llm/opcode-review) if you want a desktop app to manage agent sessions.',
          'What this page adds: the version gap, the model defaults and the data path, read from the code.',
        ],
        note: 'Read on 25 December 2026.',
      },
      overview: {
        id: 'what-is',
        title: 'What Is Kibitz?',
        content: [
          '**Kibitz is a feed and control box for coding-agent sessions.** It detects active Claude Code and Codex sessions, turns their raw events into commentary and lets you dispatch a prompt to a selected session or start a new one.',
          'The maker publishes it as open source under the kibitzsh organisation on GitHub. The privacy page says no hosted Kibitz account is required.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Kibitz is free and installs from the VS Code Marketplace, Homebrew or npm.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'VS Code',
            'How to get it': '[Marketplace](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz), version 0.0.9',
          },
          {
            Option: 'macOS / Linux CLI',
            'How to get it': '`brew install kibitzsh/tap/kibitz`',
          },
          {
            Option: 'CLI (npm)',
            'How to get it': '`npm install -g @kibitzsh/kibitz`',
          },
          {
            Option: 'Website',
            'How to get it': '[kibitz.sh](https://kibitz.sh)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[kibitz.sh/privacy](https://kibitz.sh/privacy.html)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub](https://github.com/kibitzsh/kibitz)',
          },
          {
            Option: 'Price',
            'How to get it': 'Free, MIT',
          },
        ],
        note: 'The 2 October 2026 build fix is in the repository; no newer package has been published since 1 March 2026.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requirements',
        itemHeadings: true,
        content: [
          '**You need a coding-agent CLI that is already installed and signed in.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Agent tool',
            'What the sources say': 'Claude Code or Codex CLI',
          },
          {
            Item: 'macOS, Windows',
            'What the sources say': 'Supported',
          },
          {
            Item: 'Linux',
            'What the sources say': 'Best effort',
          },
          {
            Item: 'VS Code',
            'What the sources say': '1.85 or newer for the panel',
          },
          {
            Item: 'Build from source',
            'What the sources say': 'Node.js 20+ and npm 10+',
          },
          {
            Item: 'API key',
            'What the sources say': 'Not used; your CLI login',
          },
        ],
        note: 'The pages read give no RAM or disk requirement.',
      },
      features: {
        id: 'key-features',
        title: 'Features',
        content: [
          '**The points below come from the README and source code; none has been tested.**',
        ],
        items: [
          '**Live commentary.** Short summaries of what each watched session is doing, in several formats.',
          '**Targeted dispatch.** Send a prompt to an existing session or a new one, with status events queued, started, sent or failed.',
          '**Slash commands.** Pause, resume, focus, change model, preset and summary interval.',
          '**Risk flags.** The code contains rules that mark patterns such as a downloaded script piped into a shell, or Git hooks skipped with --no-verify.',
          '**Limits, per the README.** Only sessions with recent activity can be targeted, and one send cannot go to several sessions.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The maker’s [privacy page](https://kibitz.sh/privacy.html) says Kibitz stores its data locally and sells no personal data.** It also says third-party tools such as the Claude and Codex command-line tools handle data under their own policies.',
          'That matters because the commentary request contains the project name, the session title, summaries of recent actions and any flagged evidence. It is sent through Claude or Codex, so it reaches that provider. For Codex, the [code passes no model name](https://github.com/kibitzsh/kibitz/blob/master/src/core/providers/openai.ts), so your own Codex settings decide which model answers, even though the picker lists GPT-4o. Kibitz also checks the Marketplace and npm for new versions.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This reads the repository code on 25 December 2026; published packages are older and may behave differently. PromptQuorum did not inspect network traffic.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        content: [
          '**Choose by whether you want narration or a place to run agents.**',
        ],
        columns: [
          'Tool',
          'Licence',
          'Best when',
          'Key difference',
        ],
        rows: [
          {
            Tool: '[Emdash](/power-local-llm/emdash-review)',
            Licence: 'Apache-2.0',
            'Best when': 'You run agents in parallel',
            'Key difference': 'Desktop app using git worktrees',
          },
          {
            Tool: '[opcode](/power-local-llm/opcode-review)',
            Licence: 'AGPL-3.0',
            'Best when': 'You only use Claude Code',
            'Key difference': 'Desktop interface for sessions and usage',
          },
          {
            Tool: '[Mission Control](/power-local-llm/mission-control-review)',
            Licence: 'MIT',
            'Best when': 'You want a team dashboard',
            'Key difference': 'Self-hosted task dispatch and spend tracking',
          },
        ],
        note: 'None was compared with Kibitz by testing. Check each project page for current platforms and terms.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Do I need an API key?',
            a: 'No. The code states both providers use your command-line subscription, so you sign in to Claude Code or Codex as usual.',
          },
          {
            q: 'Can I turn the commentary off for a while?',
            a: 'Yes, the composer has pause and resume commands. Pausing is the simplest way to stop new commentary calls.',
          },
          {
            q: 'Does Kibitz work with other coding agents?',
            a: 'The README and source name only Claude Code and Codex.',
          },
          {
            q: 'Where do I report a problem?',
            a: 'The site links to GitHub issues for bug reports.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Kibitz suits developers who already pay for Claude Code or Codex and want one readable view of several sessions. Count the extra model calls against your plan, and note the gap between the published packages and the repository. It is a small project with no new package since 1 March 2026; PromptQuorum has not tested it.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Kibitz website](https://kibitz.sh) and [privacy page](https://kibitz.sh/privacy.html), read 25 December 2026.',
          '[GitHub repository](https://github.com/kibitzsh/kibitz): README, licence, source code and commit history.',
          '[VS Code Marketplace listing](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz) and [npm package](https://www.npmjs.com/package/@kibitzsh/kibitz), read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Emdash Review](/power-local-llm/emdash-review): run coding agents in parallel.',
          '[opcode Review](/power-local-llm/opcode-review): a desktop interface for Claude Code.',
          '[Munder Difflin Review](/power-local-llm/munder-difflin-review): a multi-agent office for CLI agents.',
          '[Local LLM Software Directory](/directory): the full catalogue of local AI tools.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/kibitz-review-hero-de.webp',
    title: 'Kibitz im Check: Die Kommentare laufen über Ihr Claude- oder Codex-Abo',
    seoTitle: 'Kibitz: Kommentare nutzen Ihr Claude- oder Codex-Abo',
    intro: '[Kibitz](https://kibitz.sh) ist eine VS-Code-Erweiterung und ein Terminalwerkzeug, das Sitzungen von Claude Code und Codex beobachtet, in kurzen Kommentaren erklärt, was jede gerade tut, und Prompts an sie sendet. Es läuft auf Ihrem Rechner, die Kommentare schreiben jedoch Cloud-Modelle, die Sie über Ihr eigenes Claude- oder Codex-Konto erreichen. Dieser Überblick beruht auf der offiziellen Website, dem Quellcode und den Paketseiten, gelesen am 25. Dezember 2026; PromptQuorum hat Kibitz weder installiert noch getestet.',
    metaDescription: 'Kibitz beobachtet Claude-Code- und Codex-Sitzungen in einem Feed. Die Kommentare laufen über Ihr eigenes Abo. Installation, Datenfluss und Grenzen.',
    twitterDescription: 'Kibitz kommentiert Ihre Claude-Code- und Codex-Sitzungen über Ihr eigenes Abo. Das sollten Sie vorher wissen.',
    audience: 'Entwickler mit mehreren Claude-Code- oder Codex-Sitzungen, die wissen wollen, was Kibitz damit macht',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kibitz Überblick',
    targetKeywords: [
      'Kibitz VS Code',
      'Claude Code Sitzungen überwachen',
      'Codex Sitzungen überwachen',
      'Kibitz CLI',
      'Kibitz installieren',
      'Kibitz Überblick',
    ],
    current_models_mentioned: [
      'Claude',
      'GPT-4o',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Kibitz ist ein kostenloser Monitor unter MIT-Lizenz für Claude-Code- und Codex-Sitzungen unter macOS und Windows, mit Linux-Unterstützung nach Möglichkeit.** **Ein eigenes Modell hat es nicht: Laut Quellcode ist jeder Kommentar ein Aufruf von Claude oder Codex über Ihr Abo.**',
    quickAnswerTop: {
      de: {
        question: 'Führt Kibitz ein lokales Modell aus?',
        answer: 'Eine Option für lokale Modelle ist nicht dokumentiert. Kibitz selbst läuft auf Ihrem Rechner und übergibt das Schreiben an das Claude- oder Codex-Kommandozeilenwerkzeug, das Sie bereits nutzen.',
        bullets: [
          'Mindestens eines der beiden Werkzeuge muss installiert und angemeldet sein.',
          'Zusammenfassungen werden gebündelt; im Code beträgt der Standardabstand 30 Sekunden, einstellbar bis 1 Stunde.',
          'Laut Hersteller werden macOS und Windows unterstützt.',
          'Die veröffentlichten Pakete stammen vom 1. März 2026.',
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
        label: 'Vor der Installation von Kibitz',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Kibitz?',
        anchor: 'what-is',
      },
      {
        label: 'Download und Installation',
        anchor: 'get-it',
      },
      {
        label: 'Voraussetzungen',
        anchor: 'requirements',
      },
      {
        label: 'Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Alternativen im Vergleich',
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
            text: 'Kibitz zeigt fortlaufend in verständlicher Sprache, was Ihre Coding-Agenten tun, und lässt Sie ihnen aus einem Feld Prompts schicken.',
          },
          {
            type: 'plain-terms',
            text: 'Stellen Sie sich einen Kommentator neben Ihren Terminalfenstern vor: Er liest die Sitzungsprotokolle, berichtet, was passiert ist, und Sie können jeder Sitzung antworten.',
          },
        ],
        items: [
          'Pflege: Der letzte gefundene Commit stammt vom 2. Oktober 2026 (Korrektur des Windows-Builds); die neueste Marketplace-Version ist 0.0.9 vom 1. März 2026. Heute greift keine Veraltet-Warnung, die Drei-Monats-Grenze liegt aber Anfang Januar 2027.',
          'Sitzungen: gelesen werden Sitzungsdateien von Claude Code und Codex; andere Agenten sind nicht genannt.',
          'Steuerung: Prompts gehen an eine gewählte oder eine neue Sitzung, nicht an mehrere zugleich.',
          'Lizenz: MIT, kostenlos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Website, Repository und Paketseiten von Kibitz, gelesen am 25. Dezember 2026. PromptQuorum hat Kibitz nicht installiert oder ausgeführt.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Kibitz',
        content: '**Vier Punkte, die die Startseite nicht voranstellt.**',
        items: [
          'Verbrauch: Die Kommentaraufrufe zählen auf Ihr eigenes Abo, und das [Standardmodell im Code](https://github.com/kibitzsh/kibitz/blob/master/src/core/types.ts) ist Claude Opus. Wer sparen will, wählt ein kleineres Modell oder einen längeren Abstand.',
          'Je nach Bezugsweg andere Version: [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz) 0.0.9, [npm](https://www.npmjs.com/package/@kibitzsh/kibitz) und Homebrew-Formel 0.0.6, GitHub-Release 0.0.5.',
          'Vorsicht: Zusammenfassungen von Ereignissen aus Ihren Sitzungen gehen an den Modellanbieter hinter dem gewählten Werkzeug; siehe Abschnitt zum Datenfluss.',
          'Alternativen: [Emdash](/de/power-local-llm/emdash-review) oder [opcode](/de/power-local-llm/opcode-review), wenn Sie eine Desktop-App zur Verwaltung von Agentensitzungen suchen.',
          'Was diese Seite ergänzt: die Versionslücke, die Modellvorgaben und den Datenweg, aus dem Code gelesen.',
        ],
        note: 'Gelesen am 25. Dezember 2026.',
      },
      overview: {
        id: 'what-is',
        title: 'Was ist Kibitz?',
        content: [
          '**Kibitz ist ein Feed und eine Schaltzentrale für Sitzungen von Coding-Agenten.** Es erkennt aktive Sitzungen von Claude Code und Codex, macht aus ihren Rohereignissen Kommentare und schickt einen Prompt an eine gewählte Sitzung oder startet eine neue.',
          'Der Hersteller veröffentlicht es als Open Source unter der GitHub-Organisation kibitzsh. Laut Datenschutzseite ist kein Kibitz-Konto nötig.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Download und Installation',
        content: [
          '**Kibitz ist kostenlos und über VS Code Marketplace, Homebrew oder npm installierbar.**',
        ],
        columns: [
          'Variante',
          'So geht es',
        ],
        rows: [
          {
            Variante: 'VS Code',
            'So geht es': '[Marketplace](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz), Version 0.0.9',
          },
          {
            Variante: 'CLI für macOS / Linux',
            'So geht es': '`brew install kibitzsh/tap/kibitz`',
          },
          {
            Variante: 'CLI (npm)',
            'So geht es': '`npm install -g @kibitzsh/kibitz`',
          },
          {
            Variante: 'Website',
            'So geht es': '[kibitz.sh](https://kibitz.sh)',
          },
          {
            Variante: 'Datenschutz',
            'So geht es': '[kibitz.sh/privacy](https://kibitz.sh/privacy.html)',
          },
          {
            Variante: 'Quellcode',
            'So geht es': '[GitHub](https://github.com/kibitzsh/kibitz)',
          },
          {
            Variante: 'Preis',
            'So geht es': 'Kostenlos, MIT',
          },
        ],
        note: 'Die Build-Korrektur vom 2. Oktober 2026 liegt im Repository; seit dem 1. März 2026 wurde kein neueres Paket veröffentlicht.',
      },
      requirements: {
        id: 'requirements',
        title: 'Voraussetzungen',
        itemHeadings: true,
        content: [
          '**Sie brauchen eine installierte und angemeldete Kommandozeile eines Coding-Agenten.**',
        ],
        columns: [
          'Punkt',
          'Laut Quellen',
        ],
        rows: [
          {
            Punkt: 'Agenten-Werkzeug',
            'Laut Quellen': 'Claude Code oder Codex CLI',
          },
          {
            Punkt: 'macOS, Windows',
            'Laut Quellen': 'Unterstützt',
          },
          {
            Punkt: 'Linux',
            'Laut Quellen': 'Nach Möglichkeit',
          },
          {
            Punkt: 'VS Code',
            'Laut Quellen': 'Ab 1.85 für das Panel',
          },
          {
            Punkt: 'Aus Quellcode bauen',
            'Laut Quellen': 'Node.js 20+ und npm 10+',
          },
          {
            Punkt: 'API-Schlüssel',
            'Laut Quellen': 'Nicht genutzt; CLI-Anmeldung',
          },
        ],
        note: 'Die gelesenen Seiten nennen keine Anforderungen an RAM oder Speicherplatz.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen',
        content: [
          '**Die folgenden Angaben stammen aus README und Quellcode; getestet wurde keine.**',
        ],
        items: [
          '**Laufende Kommentare.** Kurze Zusammenfassungen jeder beobachteten Sitzung in mehreren Formaten.',
          '**Gezieltes Senden.** Prompt an eine bestehende oder neue Sitzung, mit den Status queued, started, sent oder failed.',
          '**Slash-Befehle.** Pausieren, fortsetzen, Fokus, Modell, Voreinstellung und Zusammenfassungsabstand.',
          '**Risikohinweise.** Der Code enthält Regeln, die etwa ein heruntergeladenes Skript, das direkt an die Shell geleitet wird, oder mit --no-verify übersprungene Git-Hooks markieren.',
          '**Grenzen laut README.** Ansprechbar sind nur Sitzungen mit jüngster Aktivität, und eine Sendung geht nicht an mehrere Sitzungen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut [Datenschutzseite](https://kibitz.sh/privacy.html) des Herstellers speichert Kibitz seine Daten lokal und verkauft keine personenbezogenen Daten.** Dort steht auch, dass Drittwerkzeuge wie die Kommandozeilen von Claude und Codex Daten nach eigenen Richtlinien verarbeiten.',
          'Das ist wichtig, weil die Kommentaranfrage Projektname, Sitzungstitel, Zusammenfassungen der letzten Aktionen und markierte Fundstellen enthält. Sie läuft über Claude oder Codex und erreicht damit den jeweiligen Anbieter. Bei Codex [übergibt der Code keinen Modellnamen](https://github.com/kibitzsh/kibitz/blob/master/src/core/providers/openai.ts), also entscheiden Ihre Codex-Einstellungen über das Modell, obwohl die Auswahl GPT-4o nennt. Außerdem prüft Kibitz Marketplace und npm auf neue Versionen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Gelesen wurde der Code im Repository am 25. Dezember 2026; die veröffentlichten Pakete sind älter und können sich anders verhalten. PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Alternativen im Vergleich',
        itemHeadings: true,
        content: [
          '**Entscheidend ist, ob Sie Kommentare oder einen Ort zum Ausführen von Agenten suchen.**',
        ],
        columns: [
          'Werkzeug',
          'Lizenz',
          'Passt, wenn',
          'Unterschied',
        ],
        rows: [
          {
            Werkzeug: '[Emdash](/de/power-local-llm/emdash-review)',
            Lizenz: 'Apache-2.0',
            'Passt, wenn': 'Agenten parallel laufen',
            Unterschied: 'Desktop-App mit Git-Worktrees',
          },
          {
            Werkzeug: '[opcode](/de/power-local-llm/opcode-review)',
            Lizenz: 'AGPL-3.0',
            'Passt, wenn': 'Sie nur Claude Code nutzen',
            Unterschied: 'Oberfläche für Sitzungen und Verbrauch',
          },
          {
            Werkzeug: '[Mission Control](/de/power-local-llm/mission-control-review)',
            Lizenz: 'MIT',
            'Passt, wenn': 'Sie ein Team-Dashboard wollen',
            Unterschied: 'Selbst gehostet, Aufgaben und Kosten',
          },
        ],
        note: 'Keines wurde durch Tests mit Kibitz verglichen. Aktuelle Plattformen und Bedingungen stehen auf den Projektseiten.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Brauche ich einen API-Schlüssel?',
            a: 'Nein. Laut Code nutzen beide Anbieter Ihr Kommandozeilen-Abo; Sie melden sich wie gewohnt bei Claude Code oder Codex an.',
          },
          {
            q: 'Kann ich die Kommentare vorübergehend abschalten?',
            a: 'Ja, das Eingabefeld kennt Befehle zum Pausieren und Fortsetzen. Pausieren ist der einfachste Weg, neue Kommentaraufrufe zu stoppen.',
          },
          {
            q: 'Funktioniert Kibitz mit anderen Coding-Agenten?',
            a: 'README und Quellcode nennen nur Claude Code und Codex.',
          },
          {
            q: 'Wo melde ich ein Problem?',
            a: 'Die Website verlinkt für Fehlermeldungen die GitHub-Issues.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Kibitz passt zu Entwicklern, die Claude Code oder Codex bereits bezahlen und eine lesbare Übersicht über mehrere Sitzungen wollen. Rechnen Sie die zusätzlichen Modellaufrufe in Ihr Abo ein und beachten Sie die Lücke zwischen veröffentlichten Paketen und Repository. Es ist ein kleines Projekt ohne neues Paket seit dem 1. März 2026; PromptQuorum hat es nicht getestet.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Kibitz-Website](https://kibitz.sh) und [Datenschutzseite](https://kibitz.sh/privacy.html), gelesen am 25. Dezember 2026.',
          '[GitHub-Repository](https://github.com/kibitzsh/kibitz): README, Lizenz, Quellcode und Commit-Verlauf.',
          '[VS-Code-Marketplace-Eintrag](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz) und [npm-Paket](https://www.npmjs.com/package/@kibitzsh/kibitz), gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Emdash im Überblick](/de/power-local-llm/emdash-review): Coding-Agenten parallel ausführen.',
          '[opcode im Überblick](/de/power-local-llm/opcode-review): Desktop-Oberfläche für Claude Code.',
          '[Munder Difflin im Überblick](/de/power-local-llm/munder-difflin-review): Multi-Agenten-Büro für CLI-Agenten.',
          '[Verzeichnis für lokale LLM-Software](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge.',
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
    heroImage: '/images/kibitz-review-hero-es.webp',
    title: 'Kibitz a fondo: sus comentarios consumen tu plan de Claude o Codex',
    seoTitle: 'Kibitz: los comentarios usan tu plan de Claude o Codex',
    intro: '[Kibitz](https://kibitz.sh) es una extensión de VS Code y una herramienta de terminal que observa sesiones de Claude Code y Codex, explica con comentarios breves qué hace cada una y les envía prompts. Se ejecuta en tu ordenador, pero los comentarios los escriben modelos en la nube a los que accedes con tu propia cuenta de Claude o Codex. Este análisis se basa en la web oficial, el código fuente y las páginas de los paquetes, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Kibitz.',
    metaDescription: 'Kibitz muestra tus sesiones de Claude Code y Codex en un solo canal. Los comentarios usan tu propio plan. Instalación, flujo de datos y límites.',
    twitterDescription: 'Kibitz narra tus sesiones de Claude Code y Codex usando tu propio plan. Qué revisar antes.',
    audience: 'Desarrolladores con varias sesiones de Claude Code o Codex que quieren saber qué hace Kibitz con ellas',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kibitz análisis',
    targetKeywords: [
      'Kibitz VS Code',
      'supervisar sesiones de Claude Code',
      'monitor de sesiones Codex',
      'Kibitz CLI',
      'instalar Kibitz',
      'Kibitz análisis',
    ],
    current_models_mentioned: [
      'Claude',
      'GPT-4o',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Kibitz es un monitor gratuito con licencia MIT para sesiones de Claude Code y Codex en macOS y Windows, con soporte en Linux en la medida de lo posible.** **No tiene modelo propio: según el código fuente, cada comentario es una llamada a Claude o Codex con tu suscripción.**',
    quickAnswerTop: {
      es: {
        question: '¿Kibitz ejecuta un modelo local?',
        answer: 'No hay ninguna opción de modelo local documentada. Kibitz se ejecuta en tu equipo y delega la redacción en la herramienta de línea de comandos de Claude o Codex que ya usas.',
        bullets: [
          'Al menos una de las dos herramientas debe estar instalada y con sesión iniciada.',
          'Los resúmenes se agrupan; el intervalo predeterminado del código es de 30 segundos, ajustable hasta 1 hora.',
          'El autor indica que macOS y Windows son compatibles.',
          'Los paquetes publicados son del 1 de marzo de 2026.',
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
        label: 'Antes de instalar Kibitz',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Kibitz?',
        anchor: 'what-is',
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
        label: 'Funciones',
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
            text: 'Kibitz muestra en lenguaje sencillo lo que hacen tus agentes de programación y permite enviarles prompts desde una sola caja.',
          },
          {
            type: 'plain-terms',
            text: 'Imagina un comentarista junto a tus ventanas de terminal: lee los registros de cada sesión, cuenta lo ocurrido y puedes responder a cualquiera.',
          },
        ],
        items: [
          'Mantenimiento: el último commit encontrado es del 2 de octubre de 2026 (arreglo de la compilación en Windows); la versión más reciente del Marketplace es la 0.0.9 del 1 de marzo de 2026. Hoy no procede el aviso de abandono, pero los tres meses se cumplen a principios de enero de 2027.',
          'Sesiones: lee archivos de sesión de Claude Code y Codex; no se cita ningún otro agente.',
          'Control: los prompts van a una sesión elegida o a una nueva, no a varias a la vez.',
          'Licencia: MIT, gratis.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la web, el repositorio y las páginas de los paquetes de Kibitz, consultados el 25 de diciembre de 2026. PromptQuorum no ha instalado ni ejecutado Kibitz.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Kibitz',
        content: '**Cuatro cosas que la página de inicio no pone en primer plano.**',
        items: [
          'Consumo: las llamadas de comentario cuentan contra tu plan y el [modelo predeterminado del código](https://github.com/kibitzsh/kibitz/blob/master/src/core/types.ts) es Claude Opus. Para gastar menos, elige un modelo menor o un intervalo más largo.',
          'La versión cambia según el canal: [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz) 0.0.9, [npm](https://www.npmjs.com/package/@kibitzsh/kibitz) y la fórmula de Homebrew 0.0.6, release de GitHub 0.0.5.',
          'Precaución: los resúmenes de eventos de tus sesiones llegan al proveedor del modelo detrás de la herramienta elegida; consulta el apartado sobre datos.',
          'Alternativas: [Emdash](/es/power-local-llm/emdash-review) u [opcode](/es/power-local-llm/opcode-review) si quieres una app de escritorio para gestionar sesiones de agentes.',
          'Lo que aporta esta página: la diferencia de versiones, los valores por defecto del modelo y el recorrido de los datos, leídos en el código.',
        ],
        note: 'Consultado el 25 de diciembre de 2026.',
      },
      overview: {
        id: 'what-is',
        title: '¿Qué es Kibitz?',
        content: [
          '**Kibitz es un canal y un panel de control para sesiones de agentes de programación.** Detecta sesiones activas de Claude Code y Codex, convierte sus eventos en comentarios y envía un prompt a la sesión elegida o crea una nueva.',
          'El autor lo publica como código abierto en la organización kibitzsh de GitHub. La página de privacidad dice que no hace falta cuenta de Kibitz.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Kibitz es gratuito y se instala desde VS Code Marketplace, Homebrew o npm.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'VS Code',
            'Cómo obtenerlo': '[Marketplace](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz), versión 0.0.9',
          },
          {
            'Opción': 'CLI en macOS / Linux',
            'Cómo obtenerlo': '`brew install kibitzsh/tap/kibitz`',
          },
          {
            'Opción': 'CLI (npm)',
            'Cómo obtenerlo': '`npm install -g @kibitzsh/kibitz`',
          },
          {
            'Opción': 'Web',
            'Cómo obtenerlo': '[kibitz.sh](https://kibitz.sh)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': '[kibitz.sh/privacy](https://kibitz.sh/privacy.html)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[GitHub](https://github.com/kibitzsh/kibitz)',
          },
          {
            'Opción': 'Precio',
            'Cómo obtenerlo': 'Gratis, MIT',
          },
        ],
        note: 'El arreglo de compilación del 2 de octubre de 2026 está en el repositorio; no se ha publicado ningún paquete desde el 1 de marzo de 2026.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        itemHeadings: true,
        content: [
          '**Necesitas una CLI de agente de programación instalada y con sesión iniciada.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Herramienta',
            'Lo que dicen las fuentes': 'CLI de Claude Code o Codex',
          },
          {
            Elemento: 'macOS, Windows',
            'Lo que dicen las fuentes': 'Compatible',
          },
          {
            Elemento: 'Linux',
            'Lo que dicen las fuentes': 'En la medida de lo posible',
          },
          {
            Elemento: 'VS Code',
            'Lo que dicen las fuentes': '1.85 o posterior para el panel',
          },
          {
            Elemento: 'Compilar desde código',
            'Lo que dicen las fuentes': 'Node.js 20+ y npm 10+',
          },
          {
            Elemento: 'Clave de API',
            'Lo que dicen las fuentes': 'No se usa; sesión de la CLI',
          },
        ],
        note: 'Las páginas consultadas no indican requisitos de RAM ni de disco.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones',
        content: [
          '**Lo siguiente procede del README y del código; nada se ha probado.**',
        ],
        items: [
          '**Comentario en directo.** Resúmenes breves de cada sesión observada, en varios formatos.',
          '**Envío dirigido.** Un prompt a una sesión existente o nueva, con estados queued, started, sent o failed.',
          '**Comandos con barra.** Pausar, reanudar, enfocar, cambiar de modelo, ajuste e intervalo.',
          '**Avisos de riesgo.** El código incluye reglas que señalan, por ejemplo, un script descargado enviado directamente al shell o hooks de Git omitidos con --no-verify.',
          '**Límites según el README.** Solo se puede apuntar a sesiones con actividad reciente, y un envío no llega a varias.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La [página de privacidad](https://kibitz.sh/privacy.html) del autor dice que Kibitz guarda sus datos en local y no vende datos personales.** También indica que herramientas de terceros como las CLI de Claude y Codex tratan los datos según sus propias políticas.',
          'Esto importa porque la petición de comentario contiene el nombre del proyecto, el título de la sesión, resúmenes de las acciones recientes y los indicios marcados. Se envía a través de Claude o Codex, así que llega a ese proveedor. En Codex, el [código no pasa ningún nombre de modelo](https://github.com/kibitzsh/kibitz/blob/master/src/core/providers/openai.ts), por lo que decide tu configuración de Codex aunque el selector muestre GPT-4o. Kibitz además consulta el Marketplace y npm en busca de versiones nuevas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Se leyó el código del repositorio el 25 de diciembre de 2026; los paquetes publicados son más antiguos y pueden comportarse de otro modo. PromptQuorum no inspeccionó el tráfico de red.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        content: [
          '**Elige según busques narración o un lugar donde ejecutar agentes.**',
        ],
        columns: [
          'Herramienta',
          'Licencia',
          'Indicada si',
          'Diferencia',
        ],
        rows: [
          {
            Herramienta: '[Emdash](/es/power-local-llm/emdash-review)',
            Licencia: 'Apache-2.0',
            'Indicada si': 'Ejecutas agentes en paralelo',
            Diferencia: 'App de escritorio con git worktrees',
          },
          {
            Herramienta: '[opcode](/es/power-local-llm/opcode-review)',
            Licencia: 'AGPL-3.0',
            'Indicada si': 'Solo usas Claude Code',
            Diferencia: 'Interfaz de sesiones y consumo',
          },
          {
            Herramienta: '[Mission Control](/es/power-local-llm/mission-control-review)',
            Licencia: 'MIT',
            'Indicada si': 'Quieres un panel de equipo',
            Diferencia: 'Autoalojado: tareas y gasto',
          },
        ],
        note: 'Ninguna se ha comparado con Kibitz mediante pruebas. Revisa plataformas y condiciones actuales en cada proyecto.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Necesito una clave de API?',
            a: 'No. El código indica que ambos proveedores usan tu suscripción de línea de comandos; inicias sesión en Claude Code o Codex como siempre.',
          },
          {
            q: '¿Puedo desactivar los comentarios un rato?',
            a: 'Sí, la caja de entrada tiene comandos para pausar y reanudar. Pausar es la forma más sencilla de frenar nuevas llamadas.',
          },
          {
            q: '¿Funciona con otros agentes de programación?',
            a: 'El README y el código solo nombran Claude Code y Codex.',
          },
          {
            q: '¿Dónde informo de un problema?',
            a: 'La web enlaza las incidencias de GitHub para los errores.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Kibitz encaja con desarrolladores que ya pagan Claude Code o Codex y quieren una vista legible de varias sesiones. Cuenta las llamadas extra dentro de tu plan y ten presente la distancia entre los paquetes publicados y el repositorio. Es un proyecto pequeño sin paquete nuevo desde el 1 de marzo de 2026; PromptQuorum no lo ha probado.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Kibitz](https://kibitz.sh) y [página de privacidad](https://kibitz.sh/privacy.html), consultadas el 25 de diciembre de 2026.',
          '[Repositorio en GitHub](https://github.com/kibitzsh/kibitz): README, licencia, código e historial de commits.',
          '[Ficha en VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz) y [paquete npm](https://www.npmjs.com/package/@kibitzsh/kibitz), consultados el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Emdash](/es/power-local-llm/emdash-review): agentes de programación en paralelo.',
          '[Análisis de opcode](/es/power-local-llm/opcode-review): interfaz de escritorio para Claude Code.',
          '[Análisis de Munder Difflin](/es/power-local-llm/munder-difflin-review): oficina multiagente para agentes CLI.',
          '[Directorio de software para LLM locales](/es/directory): el catálogo completo de herramientas de IA local.',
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
    heroImage: '/images/kibitz-review-hero-fr.webp',
    title: 'Kibitz à la loupe : ses commentaires consomment votre abonnement Claude ou Codex',
    seoTitle: 'Kibitz : des commentaires sur votre abonnement Claude',
    intro: '[Kibitz](https://kibitz.sh) est une extension VS Code et un outil de terminal qui observe les sessions Claude Code et Codex, explique en courts commentaires ce que chacune fait et leur envoie des prompts. Il tourne sur votre ordinateur, mais les commentaires sont rédigés par des modèles cloud auxquels vous accédez avec votre propre compte Claude ou Codex. Cette analyse s’appuie sur le site officiel, le code source et les pages des paquets, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Kibitz.',
    metaDescription: 'Kibitz réunit vos sessions Claude Code et Codex dans un fil. Les commentaires passent par votre abonnement. Installation, données envoyées et limites.',
    twitterDescription: 'Kibitz commente vos sessions Claude Code et Codex avec votre propre abonnement. À vérifier avant.',
    audience: 'Développeurs qui font tourner plusieurs sessions Claude Code ou Codex et veulent savoir ce que Kibitz en fait',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kibitz analyse',
    targetKeywords: [
      'Kibitz VS Code',
      'surveiller des sessions Claude Code',
      'suivi de sessions Codex',
      'Kibitz CLI',
      'installer Kibitz',
      'analyse Kibitz',
    ],
    current_models_mentioned: [
      'Claude',
      'GPT-4o',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Kibitz est un moniteur gratuit sous licence MIT pour les sessions Claude Code et Codex sur macOS et Windows, avec une prise en charge de Linux au mieux.** **Il n’a pas de modèle propre : d’après le code source, chaque commentaire est un appel à Claude ou Codex sur votre abonnement.**',
    quickAnswerTop: {
      fr: {
        question: 'Kibitz exécute-t-il un modèle local ?',
        answer: 'Aucune option de modèle local n’est documentée. Kibitz tourne sur votre machine et confie la rédaction à l’outil en ligne de commande Claude ou Codex que vous utilisez déjà.',
        bullets: [
          'Au moins l’un des deux outils doit être installé et connecté.',
          'Les résumés sont regroupés ; l’intervalle par défaut du code est de 30 secondes, réglable jusqu’à 1 heure.',
          'L’éditeur annonce la prise en charge de macOS et Windows.',
          'Les paquets publiés datent du 1er mars 2026.',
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
        label: 'Avant d’installer Kibitz',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Kibitz ?',
        anchor: 'what-is',
      },
      {
        label: 'Se le procurer',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions',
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
            text: 'Kibitz affiche en langage clair ce que font vos agents de code et vous permet de leur envoyer des prompts depuis un seul champ.',
          },
          {
            type: 'plain-terms',
            text: 'Imaginez un commentateur à côté de vos terminaux : il lit les journaux de session, raconte ce qui s’est passé et vous pouvez répondre à chacun.',
          },
        ],
        items: [
          'Maintenance : le dernier commit trouvé date du 2 octobre 2026 (correctif de compilation sous Windows) ; la version la plus récente du Marketplace est la 0.0.9 du 1er mars 2026. Aucun avertissement d’abandon ne s’applique aujourd’hui, mais le seuil de trois mois tombe début janvier 2027.',
          'Sessions : lecture des fichiers de session de Claude Code et Codex ; aucun autre agent n’est cité.',
          'Pilotage : un prompt va à une session choisie ou nouvelle, pas à plusieurs à la fois.',
          'Licence : MIT, gratuit.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur le site, le dépôt et les pages des paquets de Kibitz, consultés le 25 décembre 2026. PromptQuorum n’a ni installé ni exécuté Kibitz.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Kibitz',
        content: '**Quatre points que la page d’accueil ne met pas en avant.**',
        items: [
          'Consommation : les appels de commentaire comptent sur votre abonnement et le [modèle par défaut du code](https://github.com/kibitzsh/kibitz/blob/master/src/core/types.ts) est Claude Opus. Pour dépenser moins, choisissez un modèle plus petit ou un intervalle plus long.',
          'La version dépend du canal : [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz) 0.0.9, [npm](https://www.npmjs.com/package/@kibitzsh/kibitz) et formule Homebrew 0.0.6, release GitHub 0.0.5.',
          'Prudence : des résumés d’événements de vos sessions parviennent au fournisseur du modèle derrière l’outil choisi ; voir la section sur les données.',
          'Alternatives : [Emdash](/fr/power-local-llm/emdash-review) ou [opcode](/fr/power-local-llm/opcode-review) si vous voulez une application de bureau pour gérer les sessions.',
          'Ce que cette page apporte : l’écart de versions, les réglages de modèle par défaut et le trajet des données, lus dans le code.',
        ],
        note: 'Consulté le 25 décembre 2026.',
      },
      overview: {
        id: 'what-is',
        title: 'Qu’est-ce que Kibitz ?',
        content: [
          '**Kibitz est un fil et un poste de contrôle pour les sessions d’agents de code.** Il détecte les sessions actives de Claude Code et Codex, transforme leurs événements en commentaires et envoie un prompt à la session choisie ou en démarre une.',
          'L’éditeur le publie en open source sous l’organisation GitHub kibitzsh. La page de confidentialité indique qu’aucun compte Kibitz n’est requis.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Se le procurer',
        content: [
          '**Kibitz est gratuit et s’installe depuis le VS Code Marketplace, Homebrew ou npm.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'VS Code',
            'Comment l’obtenir': '[Marketplace](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz), version 0.0.9',
          },
          {
            Option: 'CLI macOS / Linux',
            'Comment l’obtenir': '`brew install kibitzsh/tap/kibitz`',
          },
          {
            Option: 'CLI (npm)',
            'Comment l’obtenir': '`npm install -g @kibitzsh/kibitz`',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[kibitz.sh](https://kibitz.sh)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[kibitz.sh/privacy](https://kibitz.sh/privacy.html)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub](https://github.com/kibitzsh/kibitz)',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit, MIT',
          },
        ],
        note: 'Le correctif de compilation du 2 octobre 2026 est dans le dépôt ; aucun paquet n’a été publié depuis le 1er mars 2026.',
      },
      requirements: {
        id: 'requirements',
        title: 'Configuration requise',
        itemHeadings: true,
        content: [
          '**Il faut un outil d’agent de code en ligne de commande déjà installé et connecté.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Outil d’agent',
            'Ce que disent les sources': 'CLI Claude Code ou Codex',
          },
          {
            'Élément': 'macOS, Windows',
            'Ce que disent les sources': 'Pris en charge',
          },
          {
            'Élément': 'Linux',
            'Ce que disent les sources': 'Au mieux',
          },
          {
            'Élément': 'VS Code',
            'Ce que disent les sources': '1.85 ou plus pour le panneau',
          },
          {
            'Élément': 'Compiler les sources',
            'Ce que disent les sources': 'Node.js 20+ et npm 10+',
          },
          {
            'Élément': 'Clé API',
            'Ce que disent les sources': 'Non utilisée ; connexion CLI',
          },
        ],
        note: 'Les pages consultées n’indiquent aucune exigence de RAM ou de disque.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions',
        content: [
          '**Les points suivants viennent du README et du code ; aucun n’a été testé.**',
        ],
        items: [
          '**Commentaire en direct.** Courts résumés de chaque session suivie, sous plusieurs formats.',
          '**Envoi ciblé.** Un prompt vers une session existante ou nouvelle, avec les états queued, started, sent ou failed.',
          '**Commandes à barre oblique.** Pause, reprise, focus, modèle, préréglage et intervalle.',
          '**Signalements de risque.** Le code contient des règles qui marquent par exemple un script téléchargé envoyé directement au shell ou des hooks Git contournés avec --no-verify.',
          '**Limites selon le README.** Seules les sessions récemment actives sont ciblables, et un envoi ne va pas vers plusieurs sessions.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**La [page de confidentialité](https://kibitz.sh/privacy.html) de l’éditeur indique que Kibitz stocke ses données en local et ne vend pas de données personnelles.** Elle précise que les outils tiers, comme les CLI Claude et Codex, traitent les données selon leurs propres règles.',
          'C’est important, car la demande de commentaire contient le nom du projet, le titre de la session, des résumés des dernières actions et les éléments signalés. Elle passe par Claude ou Codex et atteint donc ce fournisseur. Pour Codex, le [code ne transmet aucun nom de modèle](https://github.com/kibitzsh/kibitz/blob/master/src/core/providers/openai.ts) : vos réglages Codex décident, même si le sélecteur affiche GPT-4o. Kibitz vérifie aussi les nouvelles versions sur le Marketplace et npm.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Lecture du code du dépôt le 25 décembre 2026 ; les paquets publiés sont plus anciens et peuvent se comporter autrement. PromptQuorum n’a pas inspecté le trafic réseau.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        content: [
          '**Choisissez selon que vous cherchez un commentaire ou un lieu pour exécuter des agents.**',
        ],
        columns: [
          'Outil',
          'Licence',
          'Adapté si',
          'Différence',
        ],
        rows: [
          {
            Outil: '[Emdash](/fr/power-local-llm/emdash-review)',
            Licence: 'Apache-2.0',
            'Adapté si': 'Agents en parallèle',
            'Différence': 'Application avec git worktrees',
          },
          {
            Outil: '[opcode](/fr/power-local-llm/opcode-review)',
            Licence: 'AGPL-3.0',
            'Adapté si': 'Vous n’utilisez que Claude Code',
            'Différence': 'Interface des sessions et usage',
          },
          {
            Outil: '[Mission Control](/fr/power-local-llm/mission-control-review)',
            Licence: 'MIT',
            'Adapté si': 'Vous voulez un tableau d’équipe',
            'Différence': 'Auto-hébergé : tâches et dépenses',
          },
        ],
        note: 'Aucun n’a été comparé à Kibitz par des essais. Vérifiez plateformes et conditions actuelles sur chaque projet.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Faut-il une clé API ?',
            a: 'Non. Le code indique que les deux fournisseurs utilisent votre abonnement en ligne de commande ; vous vous connectez à Claude Code ou Codex comme d’habitude.',
          },
          {
            q: 'Puis-je couper les commentaires un moment ?',
            a: 'Oui, le champ de saisie propose des commandes de pause et de reprise. La pause est le moyen le plus simple d’arrêter les nouveaux appels.',
          },
          {
            q: 'Kibitz fonctionne-t-il avec d’autres agents ?',
            a: 'Le README et le code ne citent que Claude Code et Codex.',
          },
          {
            q: 'Où signaler un problème ?',
            a: 'Le site renvoie aux tickets GitHub pour les bugs.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Kibitz convient aux développeurs qui paient déjà Claude Code ou Codex et veulent une vue lisible de plusieurs sessions. Comptez les appels supplémentaires dans votre abonnement et gardez en tête l’écart entre paquets publiés et dépôt. C’est un petit projet sans nouveau paquet depuis le 1er mars 2026 ; PromptQuorum ne l’a pas testé.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Kibitz](https://kibitz.sh) et [page de confidentialité](https://kibitz.sh/privacy.html), consultés le 25 décembre 2026.',
          '[Dépôt GitHub](https://github.com/kibitzsh/kibitz) : README, licence, code et historique des commits.',
          '[Fiche VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz) et [paquet npm](https://www.npmjs.com/package/@kibitzsh/kibitz), consultés le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Analyse d’Emdash](/fr/power-local-llm/emdash-review) : des agents de code en parallèle.',
          '[Analyse d’opcode](/fr/power-local-llm/opcode-review) : une interface de bureau pour Claude Code.',
          '[Analyse de Munder Difflin](/fr/power-local-llm/munder-difflin-review) : un bureau multi-agents pour les CLI.',
          '[Annuaire des logiciels de LLM locaux](/fr/directory) : le catalogue complet des outils d’IA locale.',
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
    heroImage: '/images/kibitz-review-hero-ja.webp',
    title: 'Kibitzの確認点：実況はあなたのClaude・Codex契約で生成される',
    seoTitle: 'Kibitz：実況はClaudeやCodexの契約枠を使います',
    intro: '[Kibitz](https://kibitz.sh)は、Claude CodeとCodexのセッションを監視し、それぞれの作業を短い実況で説明してプロンプトを送れるVS Code拡張機能兼ターミナルツールです。手元のコンピューターで動きますが、実況文はご自身のClaudeまたはCodexのログインで利用するクラウドモデルが書きます。本記事は公式サイト、ソースコード、パッケージ掲載ページを2026年12月25日に確認して作成しました。PromptQuorumはKibitzをインストールもテストもしていません。',
    metaDescription: 'KibitzはClaude CodeとCodexのセッションを1つのフィードで実況します。実況はご自身の契約枠を使います。導入方法、データの流れ、制限を解説。',
    twitterDescription: 'KibitzはClaude CodeとCodexの作業を自分の契約枠で実況します。導入前の確認点。',
    audience: '複数のClaude CodeやCodexのセッションを動かし、Kibitzがそれをどう扱うか知りたい開発者',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kibitz レビュー',
    targetKeywords: [
      'Kibitz VS Code',
      'Claude Code セッション監視',
      'Codex セッション監視',
      'Kibitz CLI',
      'Kibitz インストール',
      'Kibitz レビュー',
    ],
    current_models_mentioned: [
      'Claude',
      'GPT-4o',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Kibitzは、macOSとWindows向け（Linuxはベストエフォート）の、Claude CodeとCodexセッション用の無料MITライセンス監視ツールです。** **独自モデルはなく、ソースコードによると実況1件ごとにご自身の契約でClaudeかCodexを呼び出します。**',
    quickAnswerTop: {
      ja: {
        question: 'Kibitzはローカルモデルを実行しますか？',
        answer: 'ローカルモデルの選択肢は記載されていません。Kibitz本体は手元で動き、文章の生成はお使いのClaudeやCodexのコマンドラインツールに任せます。',
        bullets: [
          '2つのツールのうち少なくとも1つがインストール・ログイン済みである必要があります。',
          '要約はまとめて生成され、コード上の既定間隔は30秒、最長1時間まで変更できます。',
          '作者はmacOSとWindowsを対応としています。',
          '公開パッケージは2026年3月1日のものです。',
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
        label: 'Kibitzをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Kibitzとは？',
        anchor: 'what-is',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '必要環境',
        anchor: 'requirements',
      },
      {
        label: '主な機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '競合・代替ツール',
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
            text: 'Kibitzはコーディングエージェントの作業をわかりやすい言葉で流し続け、1つの入力欄からプロンプトを送れるツールです。',
          },
          {
            type: 'plain-terms',
            text: 'ターミナルの横にいる実況者のようなもので、セッションの記録を読んで出来事を伝え、どのセッションにも返信できます。',
          },
        ],
        items: [
          '保守状況：確認できた最新コミットは2026年10月2日（Windowsビルドの修正）で、Marketplaceの最新版は2026年3月1日の0.0.9です。現時点で停止警告の対象ではありませんが、3か月の節目は2027年1月上旬です。',
          '対象セッション：Claude CodeとCodexのセッションファイルを読みます。他のエージェントは挙げられていません。',
          '操作：プロンプトは選んだ1つか新規のセッションに送られ、一斉送信はできません。',
          'ライセンス：MIT、無料。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Kibitzの公式サイト、リポジトリ、パッケージ掲載ページ（2026年12月25日確認）に基づきます。PromptQuorumはKibitzをインストール・実行していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Kibitzをインストールする前に',
        content: '**公式サイトの冒頭では目立たない4つの点です。**',
        items: [
          '利用量：実況の呼び出しは契約枠を消費し、[コード上の既定モデル](https://github.com/kibitzsh/kibitz/blob/master/src/core/types.ts)はClaude Opusです。抑えたい場合は小さいモデルか長い間隔を選びます。',
          '入手経路で版が異なります：[VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz)は0.0.9、[npm](https://www.npmjs.com/package/@kibitzsh/kibitz)とHomebrewは0.0.6、GitHubのリリースは0.0.5です。',
          '注意：セッションの出来事の要約が、選んだツールの背後にあるモデル提供元に送られます。データの流れの節をご覧ください。',
          '代替候補：エージェントのセッションをデスクトップアプリで管理したいなら[Emdash](/ja/power-local-llm/emdash-review)や[opcode](/ja/power-local-llm/opcode-review)。',
          'このページで分かること：版の差、モデルの既定値、データの経路をコードから確認しています。',
        ],
        note: '2026年12月25日に確認しました。',
      },
      overview: {
        id: 'what-is',
        title: 'Kibitzとは？',
        content: [
          '**Kibitzはコーディングエージェントのセッション向けのフィード兼操作盤です。** 稼働中のClaude CodeとCodexのセッションを検出し、生のイベントを実況に変え、選んだセッションにプロンプトを送るか新規に開始します。',
          '作者はGitHubのkibitzsh組織でオープンソースとして公開しています。プライバシーページによると、Kibitzのアカウントは不要です。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Kibitzは無料で、VS Code Marketplace、Homebrew、npmから導入できます。**',
        ],
        columns: [
          '方法',
          '入手手順',
        ],
        rows: [
          {
            '方法': 'VS Code',
            '入手手順': '[Marketplace](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz)（版0.0.9）',
          },
          {
            '方法': 'macOS・LinuxのCLI',
            '入手手順': '`brew install kibitzsh/tap/kibitz`',
          },
          {
            '方法': 'CLI (npm)',
            '入手手順': '`npm install -g @kibitzsh/kibitz`',
          },
          {
            '方法': '公式サイト',
            '入手手順': '[kibitz.sh](https://kibitz.sh)',
          },
          {
            '方法': 'プライバシー',
            '入手手順': '[kibitz.sh/privacy](https://kibitz.sh/privacy.html)',
          },
          {
            '方法': 'ソースコード',
            '入手手順': '[GitHub](https://github.com/kibitzsh/kibitz)',
          },
          {
            '方法': '価格',
            '入手手順': '無料（MIT）',
          },
        ],
        note: '2026年10月2日のビルド修正はリポジトリにあり、2026年3月1日以降に新しいパッケージは公開されていません。',
      },
      requirements: {
        id: 'requirements',
        title: '必要環境',
        itemHeadings: true,
        content: [
          '**インストールとログインを済ませたコーディングエージェントのCLIが必要です。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'エージェント',
            '情報源の記載': 'Claude CodeまたはCodex CLI',
          },
          {
            '項目': 'macOS・Windows',
            '情報源の記載': '対応',
          },
          {
            '項目': 'Linux',
            '情報源の記載': 'ベストエフォート',
          },
          {
            '項目': 'VS Code',
            '情報源の記載': 'パネルは1.85以上',
          },
          {
            '項目': 'ソースからのビルド',
            '情報源の記載': 'Node.js 20+とnpm 10+',
          },
          {
            '項目': 'APIキー',
            '情報源の記載': '不要（CLIのログインを使用）',
          },
        ],
        note: '確認したページにはRAMやディスク容量の要件がありません。',
      },
      features: {
        id: 'key-features',
        title: '主な機能',
        content: [
          '**以下はREADMEとソースコードの記載で、いずれも未検証です。**',
        ],
        items: [
          '**ライブ実況。** 監視中の各セッションの短い要約を複数の形式で表示します。',
          '**宛先指定の送信。** 既存または新規のセッションへ送り、queued、started、sent、failedの状態が出ます。',
          '**スラッシュコマンド。** 一時停止、再開、フォーカス、モデル、プリセット、要約間隔を変更できます。',
          '**注意喚起。** ダウンロードしたスクリプトを直接シェルに渡す操作や、--no-verifyでGitフックを飛ばす操作などを示すルールがコードにあります。',
          '**READMEにある制限。** 対象は直近に動いたセッションのみで、複数への一斉送信はできません。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**作者の[プライバシーページ](https://kibitz.sh/privacy.html)は、Kibitzはデータを端末に保存し、個人データを販売しないとしています。** ClaudeやCodexのCLIなど外部ツールは各自の方針でデータを扱う、とも記されています。',
          'これが重要なのは、実況の依頼にプロジェクト名、セッション名、直近の操作の要約、指摘箇所が含まれるためです。ClaudeかCodexを経由するので、その提供元に届きます。Codexでは[コードがモデル名を渡さない](https://github.com/kibitzsh/kibitz/blob/master/src/core/providers/openai.ts)ため、選択欄にGPT-4oとあっても実際のモデルはCodex側の設定で決まります。KibitzはMarketplaceとnpmで新版の確認も行います。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日にリポジトリのコードを確認した内容で、公開パッケージはより古く挙動が異なる可能性があります。PromptQuorumは通信を調査していません。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合・代替ツール',
        itemHeadings: true,
        content: [
          '**実況が欲しいのか、エージェントを動かす場が欲しいのかで選びます。**',
        ],
        columns: [
          'ツール',
          'ライセンス',
          '向く場面',
          '違い',
        ],
        rows: [
          {
            'ツール': '[Emdash](/ja/power-local-llm/emdash-review)',
            'ライセンス': 'Apache-2.0',
            '向く場面': '並列で動かすとき',
            '違い': 'git worktreeを使うアプリ',
          },
          {
            'ツール': '[opcode](/ja/power-local-llm/opcode-review)',
            'ライセンス': 'AGPL-3.0',
            '向く場面': 'Claude Codeのみのとき',
            '違い': 'セッションと使用量のGUI',
          },
          {
            'ツール': '[Mission Control](/ja/power-local-llm/mission-control-review)',
            'ライセンス': 'MIT',
            '向く場面': 'チーム画面が欲しいとき',
            '違い': '自前運用のタスクと費用管理',
          },
        ],
        note: 'いずれもKibitzとの比較テストはしていません。最新の対応状況は各プロジェクトでご確認ください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'APIキーは必要ですか？',
            a: '不要です。コードによると両提供元ともコマンドラインの契約を使うため、普段どおりClaude CodeやCodexにログインします。',
          },
          {
            q: '実況を一時的に止められますか？',
            a: 'はい、入力欄に一時停止と再開のコマンドがあります。一時停止が新しい呼び出しを止める最も簡単な方法です。',
          },
          {
            q: '他のコーディングエージェントでも使えますか？',
            a: 'READMEとコードに挙がるのはClaude CodeとCodexだけです。',
          },
          {
            q: '不具合はどこに報告しますか？',
            a: '公式サイトは不具合報告先としてGitHubのIssuesにリンクしています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Kibitzは、Claude CodeやCodexに既に契約があり、複数のセッションを読みやすく見渡したい開発者向けです。追加のモデル呼び出しを契約枠に見込み、公開パッケージとリポジトリの差にも注意してください。2026年3月1日以降に新しいパッケージがない小規模なプロジェクトで、当サイトでは未検証です。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Kibitz公式サイト](https://kibitz.sh)と[プライバシーページ](https://kibitz.sh/privacy.html)（2026年12月25日確認）',
          '[GitHubリポジトリ](https://github.com/kibitzsh/kibitz)：README、ライセンス、ソースコード、コミット履歴',
          '[VS Code Marketplaceの掲載](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz)と[npmパッケージ](https://www.npmjs.com/package/@kibitzsh/kibitz)（2026年12月25日確認）',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Emdashレビュー](/ja/power-local-llm/emdash-review)：コーディングエージェントを並列実行。',
          '[opcodeレビュー](/ja/power-local-llm/opcode-review)：Claude Code用のデスクトップ画面。',
          '[Munder Difflinレビュー](/ja/power-local-llm/munder-difflin-review)：CLIエージェント向けのマルチエージェント環境。',
          '[ローカルLLMソフトウェア一覧](/ja/directory)：ローカルAIツールの全カタログ。',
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
    heroImage: '/images/kibitz-review-hero-pt.webp',
    title: 'Kibitz em foco: os comentários consomem o seu plano do Claude ou Codex',
    seoTitle: 'Kibitz: comentários usam seu plano do Claude ou Codex',
    intro: 'O [Kibitz](https://kibitz.sh) é uma extensão do VS Code e uma ferramenta de terminal que observa sessões do Claude Code e do Codex, explica em comentários curtos o que cada uma está fazendo e envia prompts a elas. Ele roda no seu computador, mas os comentários são escritos por modelos na nuvem acessados pela sua própria conta do Claude ou do Codex. Esta análise se baseia no site oficial, no código-fonte e nas páginas dos pacotes, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Kibitz.',
    metaDescription: 'Kibitz junta sessões do Claude Code e do Codex em um só feed. Os comentários usam o seu próprio plano. Veja instalação, fluxo de dados e limites.',
    twitterDescription: 'O Kibitz narra suas sessões do Claude Code e do Codex usando o seu plano. O que conferir antes.',
    audience: 'Desenvolvedores com várias sessões do Claude Code ou Codex que querem saber o que o Kibitz faz com elas',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kibitz análise',
    targetKeywords: [
      'Kibitz VS Code',
      'monitorar sessões do Claude Code',
      'monitor de sessões Codex',
      'Kibitz CLI',
      'instalar Kibitz',
      'análise do Kibitz',
    ],
    current_models_mentioned: [
      'Claude',
      'GPT-4o',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Kibitz é um monitor gratuito com licença MIT para sessões do Claude Code e do Codex no macOS e no Windows, com suporte no Linux na medida do possível.** **Não tem modelo próprio: segundo o código-fonte, cada comentário é uma chamada ao Claude ou ao Codex pela sua assinatura.**',
    quickAnswerTop: {
      pt: {
        question: 'O Kibitz roda um modelo local?',
        answer: 'Não há opção de modelo local documentada. O Kibitz roda na sua máquina e passa a redação para a ferramenta de linha de comando do Claude ou Codex que você já usa.',
        bullets: [
          'Pelo menos uma das duas ferramentas precisa estar instalada e conectada.',
          'Os resumos são agrupados; o intervalo padrão no código é de 30 segundos, ajustável até 1 hora.',
          'O autor indica suporte a macOS e Windows.',
          'Os pacotes publicados são de 1º de março de 2026.',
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
        label: 'Antes de instalar o Kibitz',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Kibitz?',
        anchor: 'what-is',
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
        label: 'Recursos',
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
            text: 'O Kibitz mostra em linguagem simples o que seus agentes de programação estão fazendo e permite enviar prompts a eles de uma única caixa.',
          },
          {
            type: 'plain-terms',
            text: 'Imagine um comentarista ao lado das janelas do terminal: ele lê os registros das sessões, conta o que aconteceu e você pode responder a qualquer uma.',
          },
        ],
        items: [
          'Manutenção: o último commit encontrado é de 2 de outubro de 2026 (correção do build no Windows); a versão mais nova no Marketplace é a 0.0.9, de 1º de março de 2026. Hoje não se aplica aviso de projeto parado, mas os três meses se completam no início de janeiro de 2027.',
          'Sessões: lê arquivos de sessão do Claude Code e do Codex; nenhum outro agente é citado.',
          'Controle: o prompt vai para uma sessão escolhida ou nova, não para várias de uma vez.',
          'Licença: MIT, grátis.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base no site, no repositório e nas páginas dos pacotes do Kibitz, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem executou o Kibitz.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Kibitz',
        content: '**Quatro pontos que a página inicial não destaca.**',
        items: [
          'Consumo: as chamadas de comentário contam no seu plano e o [modelo padrão no código](https://github.com/kibitzsh/kibitz/blob/master/src/core/types.ts) é o Claude Opus. Para gastar menos, escolha um modelo menor ou um intervalo maior.',
          'A versão muda conforme o canal: [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz) 0.0.9, [npm](https://www.npmjs.com/package/@kibitzsh/kibitz) e a fórmula do Homebrew 0.0.6, release no GitHub 0.0.5.',
          'Atenção: resumos de eventos das suas sessões chegam ao provedor do modelo por trás da ferramenta escolhida; veja a seção sobre dados.',
          'Alternativas: [Emdash](/pt/power-local-llm/emdash-review) ou [opcode](/pt/power-local-llm/opcode-review) se você quer um app de desktop para gerenciar sessões de agentes.',
          'O que esta página acrescenta: a diferença de versões, os padrões de modelo e o caminho dos dados, lidos no código.',
        ],
        note: 'Consultado em 25 de dezembro de 2026.',
      },
      overview: {
        id: 'what-is',
        title: 'O que é o Kibitz?',
        content: [
          '**O Kibitz é um feed e um painel de controle para sessões de agentes de programação.** Ele detecta sessões ativas do Claude Code e do Codex, transforma os eventos em comentários e envia um prompt à sessão escolhida ou cria uma nova.',
          'O autor o publica como código aberto na organização kibitzsh no GitHub. A página de privacidade diz que não é preciso conta do Kibitz.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Kibitz é gratuito e se instala pelo VS Code Marketplace, Homebrew ou npm.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'VS Code',
            'Como obter': '[Marketplace](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz), versão 0.0.9',
          },
          {
            'Opção': 'CLI no macOS / Linux',
            'Como obter': '`brew install kibitzsh/tap/kibitz`',
          },
          {
            'Opção': 'CLI (npm)',
            'Como obter': '`npm install -g @kibitzsh/kibitz`',
          },
          {
            'Opção': 'Site',
            'Como obter': '[kibitz.sh](https://kibitz.sh)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[kibitz.sh/privacy](https://kibitz.sh/privacy.html)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub](https://github.com/kibitzsh/kibitz)',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Grátis, MIT',
          },
        ],
        note: 'A correção de build de 2 de outubro de 2026 está no repositório; nenhum pacote novo saiu desde 1º de março de 2026.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        itemHeadings: true,
        content: [
          '**É preciso ter uma CLI de agente de programação instalada e conectada.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Ferramenta de agente',
            'O que dizem as fontes': 'CLI do Claude Code ou Codex',
          },
          {
            Item: 'macOS, Windows',
            'O que dizem as fontes': 'Suportados',
          },
          {
            Item: 'Linux',
            'O que dizem as fontes': 'Na medida do possível',
          },
          {
            Item: 'VS Code',
            'O que dizem as fontes': '1.85 ou mais novo para o painel',
          },
          {
            Item: 'Compilar do código',
            'O que dizem as fontes': 'Node.js 20+ e npm 10+',
          },
          {
            Item: 'Chave de API',
            'O que dizem as fontes': 'Não usada; login da CLI',
          },
        ],
        note: 'As páginas lidas não informam requisitos de RAM nem de disco.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos',
        content: [
          '**Os itens abaixo vêm do README e do código; nenhum foi testado.**',
        ],
        items: [
          '**Comentário ao vivo.** Resumos curtos de cada sessão observada, em vários formatos.',
          '**Envio direcionado.** Um prompt para uma sessão existente ou nova, com os estados queued, started, sent ou failed.',
          '**Comandos com barra.** Pausar, retomar, focar, trocar modelo, predefinição e intervalo.',
          '**Alertas de risco.** O código tem regras que marcam, por exemplo, um script baixado enviado direto ao shell ou hooks do Git ignorados com --no-verify.',
          '**Limites segundo o README.** Só sessões com atividade recente podem ser alvo, e um envio não vai para várias.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**A [página de privacidade](https://kibitz.sh/privacy.html) do autor diz que o Kibitz guarda os dados localmente e não vende dados pessoais.** Ela também informa que ferramentas de terceiros, como as CLIs do Claude e do Codex, tratam os dados pelas próprias políticas.',
          'Isso importa porque o pedido de comentário contém o nome do projeto, o título da sessão, resumos das ações recentes e os trechos marcados. Ele passa pelo Claude ou Codex e chega, portanto, a esse provedor. No Codex, o [código não informa nenhum nome de modelo](https://github.com/kibitzsh/kibitz/blob/master/src/core/providers/openai.ts), então suas configurações do Codex decidem, mesmo que o seletor mostre GPT-4o. O Kibitz também consulta o Marketplace e o npm atrás de versões novas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Lemos o código do repositório em 25 de dezembro de 2026; os pacotes publicados são mais antigos e podem se comportar de outro modo. A PromptQuorum não inspecionou o tráfego de rede.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        content: [
          '**Escolha conforme você queira narração ou um lugar para rodar agentes.**',
        ],
        columns: [
          'Ferramenta',
          'Licença',
          'Indicada se',
          'Diferença',
        ],
        rows: [
          {
            Ferramenta: '[Emdash](/pt/power-local-llm/emdash-review)',
            'Licença': 'Apache-2.0',
            'Indicada se': 'Roda agentes em paralelo',
            'Diferença': 'App de desktop com git worktrees',
          },
          {
            Ferramenta: '[opcode](/pt/power-local-llm/opcode-review)',
            'Licença': 'AGPL-3.0',
            'Indicada se': 'Usa só o Claude Code',
            'Diferença': 'Interface de sessões e consumo',
          },
          {
            Ferramenta: '[Mission Control](/pt/power-local-llm/mission-control-review)',
            'Licença': 'MIT',
            'Indicada se': 'Quer um painel de equipe',
            'Diferença': 'Auto-hospedado: tarefas e gastos',
          },
        ],
        note: 'Nenhuma foi comparada ao Kibitz em testes. Confira plataformas e termos atuais em cada projeto.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Preciso de chave de API?',
            a: 'Não. O código informa que os dois provedores usam a sua assinatura de linha de comando; você entra no Claude Code ou Codex como de costume.',
          },
          {
            q: 'Posso desligar os comentários por um tempo?',
            a: 'Sim, a caixa de entrada tem comandos de pausar e retomar. Pausar é o jeito mais simples de parar novas chamadas.',
          },
          {
            q: 'Funciona com outros agentes de programação?',
            a: 'O README e o código citam só o Claude Code e o Codex.',
          },
          {
            q: 'Onde relato um problema?',
            a: 'O site traz o link das issues do GitHub para erros.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Kibitz combina com quem já paga o Claude Code ou o Codex e quer uma visão legível de várias sessões. Conte as chamadas extras no seu plano e lembre da distância entre os pacotes publicados e o repositório. É um projeto pequeno sem pacote novo desde 1º de março de 2026; a PromptQuorum não o testou.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Kibitz](https://kibitz.sh) e [página de privacidade](https://kibitz.sh/privacy.html), consultados em 25 de dezembro de 2026.',
          '[Repositório no GitHub](https://github.com/kibitzsh/kibitz): README, licença, código e histórico de commits.',
          '[Página no VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz) e [pacote npm](https://www.npmjs.com/package/@kibitzsh/kibitz), consultados em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Emdash](/pt/power-local-llm/emdash-review): agentes de programação em paralelo.',
          '[Análise do opcode](/pt/power-local-llm/opcode-review): interface de desktop para o Claude Code.',
          '[Análise do Munder Difflin](/pt/power-local-llm/munder-difflin-review): escritório multiagente para CLIs.',
          '[Diretório de software para LLM local](/pt/directory): o catálogo completo de ferramentas de IA local.',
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
    heroImage: '/images/kibitz-review-hero-ar.webp',
    title: 'Kibitz قبل التثبيت: التعليقات تُحتسب على اشتراكك في Claude أو Codex',
    seoTitle: 'مراجعة Kibitz: التعليقات تستهلك اشتراك Claude أو Codex',
    intro: '‏[Kibitz](https://kibitz.sh) إضافة لـ VS Code وأداة طرفية تراقب جلسات Claude Code وCodex وتشرح بتعليقات قصيرة ما تفعله كل جلسة وترسل إليها المطالبات. تعمل على حاسوبك، لكن التعليقات تكتبها نماذج سحابية تصل إليها بحسابك في Claude أو Codex. تستند هذه المراجعة إلى الموقع الرسمي والشيفرة المصدرية وصفحات الحزم التي اطّلعنا عليها في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت Kibitz أو اختباره.',
    metaDescription: 'يجمع Kibitz جلسات Claude Code وCodex في موجز واحد، وتُحتسب تعليقاته على اشتراكك. التثبيت ومسار البيانات والقيود.',
    twitterDescription: 'يعلّق Kibitz على جلسات Claude Code وCodex من اشتراكك. ما ينبغي معرفته أولاً.',
    audience: 'المطورون الذين يشغّلون عدة جلسات Claude Code أو Codex ويريدون معرفة ما يفعله Kibitz بها',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kibitz مراجعة',
    targetKeywords: [
      'Kibitz VS Code',
      'مراقبة جلسات Claude Code',
      'مراقبة جلسات Codex',
      'Kibitz CLI',
      'تثبيت Kibitz',
      'مراجعة Kibitz',
    ],
    current_models_mentioned: [
      'Claude',
      'GPT-4o',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Kibitz أداة مراقبة مجانية برخصة MIT لجلسات Claude Code وCodex على macOS وWindows، مع دعم Linux قدر المستطاع.** **ليس لها نموذج خاص: وفق الشيفرة المصدرية، كل تعليق هو استدعاء لـ Claude أو Codex من اشتراكك.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يشغّل Kibitz نموذجاً محلياً؟',
        answer: 'لا يوجد خيار موثّق لنموذج محلي. يعمل Kibitz على جهازك ويوكل الكتابة إلى أداة سطر الأوامر الخاصة بـ Claude أو Codex التي تستخدمها أصلاً.',
        bullets: [
          'يجب تثبيت إحدى الأداتين على الأقل وتسجيل الدخول إليها.',
          'تُجمَع الملخصات على دفعات؛ الفاصل الافتراضي في الشيفرة 30 ثانية ويمكن رفعه إلى ساعة.',
          'يذكر المطوّر دعم macOS وWindows.',
          'تعود الحزم المنشورة إلى 1 مارس 2026.',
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
        label: 'قبل تثبيت Kibitz',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Kibitz؟',
        anchor: 'what-is',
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
        label: 'الميزات',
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
            text: 'يعرض Kibitz بلغة واضحة ما يفعله وكلاء البرمجة لديك ويتيح إرسال المطالبات إليهم من مربع واحد.',
          },
          {
            type: 'plain-terms',
            text: 'تخيّل معلّقاً يجلس بجوار نوافذ الطرفية: يقرأ سجلات الجلسات ويخبرك بما حدث، ويمكنك الرد على أي منها.',
          },
        ],
        items: [
          'الصيانة: آخر commit عثرنا عليه بتاريخ 2 أكتوبر 2026 (إصلاح بناء Windows)؛ وأحدث إصدار في Marketplace هو 0.0.9 بتاريخ 1 مارس 2026. لا ينطبق تحذير التوقف اليوم، لكن مهلة الأشهر الثلاثة تحلّ في مطلع يناير 2027.',
          'الجلسات: يقرأ ملفات جلسات Claude Code وCodex، ولا يُذكر وكيل آخر.',
          'التحكم: تُرسَل المطالبة إلى جلسة مختارة أو جديدة، لا إلى عدة جلسات معاً.',
          'الرخصة: MIT، مجاني.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استناداً إلى موقع Kibitz ومستودعه وصفحات حزمه التي اطّلعنا عليها في 25 ديسمبر 2026. لم تقم PromptQuorum بتثبيت Kibitz أو تشغيله.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Kibitz',
        content: '**أربعة أمور لا تتصدّر الصفحة الرئيسية.**',
        items: [
          'الاستهلاك: استدعاءات التعليق تُحتسب على اشتراكك، و[النموذج الافتراضي في الشيفرة](https://github.com/kibitzsh/kibitz/blob/master/src/core/types.ts) هو Claude Opus. للتوفير اختر نموذجاً أصغر أو فاصلاً أطول.',
          'يختلف الإصدار بحسب القناة: [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz) الإصدار 0.0.9، و[npm](https://www.npmjs.com/package/@kibitzsh/kibitz) وHomebrew الإصدار 0.0.6، وإصدار GitHub رقم 0.0.5.',
          'احذر: تصل ملخصات أحداث جلساتك إلى مزوّد النموذج خلف الأداة المختارة؛ انظر قسم مسار البيانات.',
          'البدائل: [Emdash](/ar/power-local-llm/emdash-review) أو [opcode](/ar/power-local-llm/opcode-review) إن أردت تطبيق سطح مكتب لإدارة جلسات الوكلاء.',
          'ما تضيفه هذه الصفحة: فجوة الإصدارات والإعدادات الافتراضية للنموذج ومسار البيانات كما تظهر في الشيفرة.',
        ],
        note: 'اطّلعنا عليها في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is',
        title: 'ما هو Kibitz؟',
        content: [
          '**Kibitz موجز ولوحة تحكم لجلسات وكلاء البرمجة.** يكتشف جلسات Claude Code وCodex النشطة ويحوّل أحداثها إلى تعليقات ويرسل مطالبة إلى الجلسة المختارة أو يبدأ جلسة جديدة.',
          'ينشره المطوّر مفتوح المصدر ضمن منظمة kibitzsh على GitHub. وتقول صفحة الخصوصية إنه لا يلزم حساب لدى Kibitz.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**Kibitz مجاني ويُثبَّت من VS Code Marketplace أو Homebrew أو npm.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'VS Code',
            'طريقة الحصول': '[Marketplace](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz)، الإصدار 0.0.9',
          },
          {
            'الخيار': 'CLI على macOS / Linux',
            'طريقة الحصول': '`brew install kibitzsh/tap/kibitz`',
          },
          {
            'الخيار': 'CLI (npm)',
            'طريقة الحصول': '`npm install -g @kibitzsh/kibitz`',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[kibitz.sh](https://kibitz.sh)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول': '[kibitz.sh/privacy](https://kibitz.sh/privacy.html)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[GitHub](https://github.com/kibitzsh/kibitz)',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول': 'مجاني، MIT',
          },
        ],
        note: 'إصلاح البناء بتاريخ 2 أكتوبر 2026 موجود في المستودع؛ ولم تُنشر حزمة أحدث منذ 1 مارس 2026.',
      },
      requirements: {
        id: 'requirements',
        title: 'المتطلبات',
        itemHeadings: true,
        content: [
          '**تحتاج إلى أداة سطر أوامر لوكيل برمجة مثبّتة ومسجَّل الدخول إليها.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'أداة الوكيل',
            'ما تقوله المصادر': 'Claude Code أو Codex CLI',
          },
          {
            'البند': 'macOS وWindows',
            'ما تقوله المصادر': 'مدعومان',
          },
          {
            'البند': 'Linux',
            'ما تقوله المصادر': 'قدر المستطاع',
          },
          {
            'البند': 'VS Code',
            'ما تقوله المصادر': '1.85 أو أحدث للوحة',
          },
          {
            'البند': 'البناء من المصدر',
            'ما تقوله المصادر': 'Node.js 20+ وnpm 10+',
          },
          {
            'البند': 'مفتاح API',
            'ما تقوله المصادر': 'لا يُستخدم؛ دخول CLI',
          },
        ],
        note: 'لا تذكر الصفحات التي قرأناها متطلبات ذاكرة أو قرص.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات',
        content: [
          '**النقاط التالية من ملف README والشيفرة، ولم يُختبر أي منها.**',
        ],
        items: [
          '**تعليق مباشر.** ملخصات قصيرة لكل جلسة مراقَبة بعدة تنسيقات.',
          '**إرسال موجَّه.** مطالبة إلى جلسة قائمة أو جديدة مع الحالات queued وstarted وsent وfailed.',
          '**أوامر الشرطة المائلة.** إيقاف مؤقت واستئناف وتركيز وتغيير النموذج والإعداد والفاصل.',
          '**تنبيهات المخاطر.** تتضمن الشيفرة قواعد تؤشر مثلاً على سكربت منزَّل يُمرَّر مباشرة إلى shell، أو تخطي خطافات Git بواسطة --no-verify.',
          '**قيود بحسب README.** لا يمكن استهداف إلا الجلسات النشطة حديثاً، ولا يُرسَل إلى عدة جلسات دفعة واحدة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'مسار البيانات والخصوصية',
        content: [
          '**تقول [صفحة الخصوصية](https://kibitz.sh/privacy.html) للمطوّر إن Kibitz يخزّن بياناته محلياً ولا يبيع بيانات شخصية.** وتذكر أيضاً أن أدوات الطرف الثالث مثل أدوات Claude وCodex تعالج البيانات وفق سياساتها.',
          'هذا مهم لأن طلب التعليق يتضمن اسم المشروع وعنوان الجلسة وملخصات الإجراءات الأخيرة والمقاطع المؤشَّر عليها. ويمرّ عبر Claude أو Codex فيصل إلى ذلك المزوّد. وفي حالة Codex [لا تمرّر الشيفرة اسم نموذج](https://github.com/kibitzsh/kibitz/blob/master/src/core/providers/openai.ts)، لذا تحدده إعدادات Codex لديك حتى لو أظهرت القائمة GPT-4o. كما يتحقق Kibitz من الإصدارات الجديدة في Marketplace وnpm.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'قرأنا شيفرة المستودع في 25 ديسمبر 2026؛ الحزم المنشورة أقدم وقد تتصرف بشكل مختلف. لم تفحص PromptQuorum حركة الشبكة.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        content: [
          '**اختر بحسب ما إذا كنت تريد تعليقاً أم مكاناً لتشغيل الوكلاء.**',
        ],
        columns: [
          'الأداة',
          'الرخصة',
          'مناسبة إذا',
          'الفرق',
        ],
        rows: [
          {
            'الأداة': '[Emdash](/ar/power-local-llm/emdash-review)',
            'الرخصة': 'Apache-2.0',
            'مناسبة إذا': 'تشغّل وكلاء بالتوازي',
            'الفرق': 'تطبيق يستخدم git worktrees',
          },
          {
            'الأداة': '[opcode](/ar/power-local-llm/opcode-review)',
            'الرخصة': 'AGPL-3.0',
            'مناسبة إذا': 'تستخدم Claude Code فقط',
            'الفرق': 'واجهة للجلسات والاستهلاك',
          },
          {
            'الأداة': '[Mission Control](/ar/power-local-llm/mission-control-review)',
            'الرخصة': 'MIT',
            'مناسبة إذا': 'تريد لوحة للفريق',
            'الفرق': 'استضافة ذاتية للمهام والتكلفة',
          },
        ],
        note: 'لم تُقارن أي منها مع Kibitz بالاختبار. راجع المنصات والشروط الحالية في صفحة كل مشروع.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل أحتاج إلى مفتاح API؟',
            a: 'لا. تشير الشيفرة إلى أن المزوّدَين يستخدمان اشتراكك في سطر الأوامر، فتسجّل الدخول إلى Claude Code أو Codex كالمعتاد.',
          },
          {
            q: 'هل يمكنني إيقاف التعليقات مؤقتاً؟',
            a: 'نعم، يوفّر مربع الإدخال أمرين للإيقاف والاستئناف. والإيقاف المؤقت أبسط طريقة لوقف الاستدعاءات الجديدة.',
          },
          {
            q: 'هل يعمل مع وكلاء برمجة آخرين؟',
            a: 'لا يذكر ملف README والشيفرة سوى Claude Code وCodex.',
          },
          {
            q: 'أين أبلّغ عن مشكلة؟',
            a: 'يربط الموقع بصفحة GitHub Issues للإبلاغ عن الأخطاء.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Kibitz المطورين المشتركين أصلاً في Claude Code أو Codex ويريدون رؤية مقروءة لعدة جلسات. احسب الاستدعاءات الإضافية ضمن اشتراكك وانتبه للفجوة بين الحزم المنشورة والمستودع. إنه مشروع صغير دون حزمة جديدة منذ 1 مارس 2026؛ ولم تختبره PromptQuorum.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Kibitz](https://kibitz.sh) و[صفحة الخصوصية](https://kibitz.sh/privacy.html)، اطّلعنا عليهما في 25 ديسمبر 2026.',
          '[مستودع GitHub](https://github.com/kibitzsh/kibitz): ملف README والرخصة والشيفرة وسجل التغييرات.',
          '[صفحة VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz) و[حزمة npm](https://www.npmjs.com/package/@kibitzsh/kibitz)، في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Emdash](/ar/power-local-llm/emdash-review): تشغيل وكلاء البرمجة بالتوازي.',
          '[مراجعة opcode](/ar/power-local-llm/opcode-review): واجهة سطح مكتب لـ Claude Code.',
          '[مراجعة Munder Difflin](/ar/power-local-llm/munder-difflin-review): مساحة متعددة الوكلاء لأدوات CLI.',
          '[دليل برمجيات LLM المحلية](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    heroImage: '/images/kibitz-review-hero-zh.webp',
    title: 'Kibitz 须知：解说内容消耗你的 Claude 或 Codex 订阅',
    seoTitle: 'Kibitz 测评：解说消耗 Claude 或 Codex 额度',
    intro: '[Kibitz](https://kibitz.sh) 是一款 VS Code 扩展兼终端工具，可监视 Claude Code 和 Codex 会话，用简短解说说明每个会话在做什么，并向它们发送提示词。它运行在你的电脑上，但解说文字由云端模型撰写，通过你自己的 Claude 或 Codex 登录调用。本文依据官方网站、源代码和软件包页面编写，查阅日期为2026年12月25日；PromptQuorum 未安装或测试过 Kibitz。',
    metaDescription: 'Kibitz 把 Claude Code 和 Codex 会话汇总成一条解说动态，解说消耗你自己的订阅额度。本文说明安装方式、数据流向、默认模型和使用限制，适合安装前阅读。',
    twitterDescription: 'Kibitz 用你自己的订阅额度为 Claude Code 和 Codex 会话做解说。安装前须知。',
    audience: '同时运行多个 Claude Code 或 Codex 会话、想了解 Kibitz 如何处理它们的开发者',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kibitz 测评',
    targetKeywords: [
      'Kibitz VS Code',
      '监控 Claude Code 会话',
      'Codex 会话监控',
      'Kibitz CLI',
      'Kibitz 安装',
      'Kibitz 测评',
    ],
    current_models_mentioned: [
      'Claude',
      'GPT-4o',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Kibitz 是一款免费的 MIT 许可会话监视工具，面向 macOS 和 Windows 上的 Claude Code 与 Codex，Linux 为尽力支持。** **它没有自带模型：据源代码，每条解说都是用你的订阅对 Claude 或 Codex 的一次调用。**',
    quickAnswerTop: {
      zh: {
        question: 'Kibitz 会运行本地模型吗？',
        answer: '文档中没有本地模型选项。Kibitz 本身在你的机器上运行，文字生成交给你已在使用的 Claude 或 Codex 命令行工具。',
        bullets: [
          '两个工具中至少要有一个已安装并登录。',
          '解说按批生成，代码中的默认间隔为 30 秒，最长可调到 1 小时。',
          '作者标明支持 macOS 和 Windows。',
          '已发布的软件包日期为2026年3月1日。',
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
        label: '安装 Kibitz 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Kibitz 是什么？',
        anchor: 'what-is',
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
            text: 'Kibitz 用通俗语言持续显示编程代理在做什么，并可在同一个输入框向它们发送提示词。',
          },
          {
            type: 'plain-terms',
            text: '就像坐在终端窗口旁的解说员：读取会话记录、告诉你发生了什么，你可以回复任何一个会话。',
          },
        ],
        items: [
          '维护状态：查到的最新提交是2026年10月2日（修复 Windows 构建）；Marketplace 最新版为2026年3月1日的 0.0.9。目前不适用停更警告，但三个月期限在2027年1月上旬到达。',
          '会话范围：读取 Claude Code 和 Codex 的会话文件，未列出其他代理。',
          '控制方式：提示词发给选定的或新建的一个会话，不能同时群发。',
          '许可证：MIT，免费。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 Kibitz 网站、代码仓库和软件包页面（查阅日期：2026年12月25日）。PromptQuorum 未安装或运行 Kibitz。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Kibitz 之前',
        content: '**官网首页没有放在前面的四件事。**',
        items: [
          '额度消耗：解说调用计入你的订阅，[代码中的默认模型](https://github.com/kibitzsh/kibitz/blob/master/src/core/types.ts)是 Claude Opus。想省额度可选更小的模型或更长的间隔。',
          '不同渠道版本不同：[VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz) 为 0.0.9，[npm](https://www.npmjs.com/package/@kibitzsh/kibitz) 和 Homebrew 为 0.0.6，GitHub 发布版为 0.0.5。',
          '注意：会话事件摘要会送到所选工具背后的模型服务商，详见数据流向部分。',
          '替代方案：如果想用桌面应用管理代理会话，可看 [Emdash](/zh/power-local-llm/emdash-review) 或 [opcode](/zh/power-local-llm/opcode-review)。',
          '本页的补充：从代码中读出版本差距、默认模型设置和数据路径。',
        ],
        note: '查阅日期：2026年12月25日。',
      },
      overview: {
        id: 'what-is',
        title: 'Kibitz 是什么？',
        content: [
          '**Kibitz 是面向编程代理会话的动态流和控制框。** 它检测活动中的 Claude Code 与 Codex 会话，把原始事件转成解说，并向选定会话发送提示词或新建会话。',
          '作者在 GitHub 的 kibitzsh 组织下以开源方式发布。隐私页面称无需 Kibitz 账户。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Kibitz 免费，可从 VS Code Marketplace、Homebrew 或 npm 安装。**',
        ],
        columns: [
          '方式',
          '获取方法',
        ],
        rows: [
          {
            '方式': 'VS Code',
            '获取方法': '[Marketplace](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz)，版本 0.0.9',
          },
          {
            '方式': 'macOS / Linux 命令行',
            '获取方法': '`brew install kibitzsh/tap/kibitz`',
          },
          {
            '方式': 'CLI (npm)',
            '获取方法': '`npm install -g @kibitzsh/kibitz`',
          },
          {
            '方式': '官网',
            '获取方法': '[kibitz.sh](https://kibitz.sh)',
          },
          {
            '方式': '隐私政策',
            '获取方法': '[kibitz.sh/privacy](https://kibitz.sh/privacy.html)',
          },
          {
            '方式': '源代码',
            '获取方法': '[GitHub](https://github.com/kibitzsh/kibitz)',
          },
          {
            '方式': '价格',
            '获取方法': '免费（MIT）',
          },
        ],
        note: '2026年10月2日的构建修复在代码仓库中；2026年3月1日以后没有发布新的软件包。',
      },
      requirements: {
        id: 'requirements',
        title: '系统要求',
        itemHeadings: true,
        content: [
          '**需要一个已安装并登录的编程代理命令行工具。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': '代理工具',
            '来源说明': 'Claude Code 或 Codex CLI',
          },
          {
            '项目': 'macOS、Windows',
            '来源说明': '支持',
          },
          {
            '项目': 'Linux',
            '来源说明': '尽力支持',
          },
          {
            '项目': 'VS Code',
            '来源说明': '面板需 1.85 及以上',
          },
          {
            '项目': '从源码构建',
            '来源说明': 'Node.js 20+ 和 npm 10+',
          },
          {
            '项目': 'API 密钥',
            '来源说明': '不使用，沿用命令行登录',
          },
        ],
        note: '所查页面未给出内存或磁盘要求。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**以下内容来自 README 和源代码，均未经测试。**',
        ],
        items: [
          '**实时解说。** 以多种格式给出每个被监视会话的简短摘要。',
          '**定向发送。** 向现有或新会话发送提示词，状态为 queued、started、sent 或 failed。',
          '**斜杠命令。** 可暂停、继续、聚焦、换模型、换预设和调整间隔。',
          '**风险提示。** 代码中有规则标记例如把下载脚本直接交给 shell、或用 --no-verify 跳过 Git 钩子等操作。',
          '**README 所述限制。** 只能指向近期活跃的会话，一次发送不能发给多个。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**作者的[隐私页面](https://kibitz.sh/privacy.html)称 Kibitz 把数据存在本地，且不出售个人数据。** 页面还写明，Claude 和 Codex 命令行等第三方工具按其各自政策处理数据。',
          '这一点很重要，因为解说请求包含项目名、会话标题、近期操作摘要和被标记的内容。请求经由 Claude 或 Codex 发出，因此会到达相应服务商。调用 Codex 时[代码不传模型名称](https://github.com/kibitzsh/kibitz/blob/master/src/core/providers/openai.ts)，所以即使选择器显示 GPT-4o，实际模型仍由你的 Codex 设置决定。Kibitz 还会到 Marketplace 和 npm 检查新版本。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上基于2026年12月25日查阅的仓库代码；已发布的软件包更旧，行为可能不同。PromptQuorum 未检查网络流量。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        content: [
          '**按你需要的是解说还是运行代理的场所来选。**',
        ],
        columns: [
          '工具',
          '许可证',
          '适用情形',
          '区别',
        ],
        rows: [
          {
            '工具': '[Emdash](/zh/power-local-llm/emdash-review)',
            '许可证': 'Apache-2.0',
            '适用情形': '并行运行代理',
            '区别': '基于 git worktree 的桌面应用',
          },
          {
            '工具': '[opcode](/zh/power-local-llm/opcode-review)',
            '许可证': 'AGPL-3.0',
            '适用情形': '只用 Claude Code',
            '区别': '会话与用量图形界面',
          },
          {
            '工具': '[Mission Control](/zh/power-local-llm/mission-control-review)',
            '许可证': 'MIT',
            '适用情形': '需要团队看板',
            '区别': '自托管的任务与费用管理',
          },
        ],
        note: '均未与 Kibitz 做过实测比较，当前平台和条款请查看各项目页面。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '需要 API 密钥吗？',
            a: '不需要。代码说明两家服务都使用你的命令行订阅，照常登录 Claude Code 或 Codex 即可。',
          },
          {
            q: '能暂时关掉解说吗？',
            a: '可以，输入框提供暂停和继续命令。暂停是停止新增调用最简单的办法。',
          },
          {
            q: '支持其他编程代理吗？',
            a: 'README 和代码只提到 Claude Code 和 Codex。',
          },
          {
            q: '问题去哪里反馈？',
            a: '官网链接到 GitHub Issues 用于提交错误。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Kibitz 适合已付费使用 Claude Code 或 Codex、想清楚纵览多个会话的开发者。请把额外的模型调用算进订阅额度，并注意已发布软件包与代码仓库之间的差距。这是一个自2026年3月1日起未发布新软件包的小项目，PromptQuorum 未做测试。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Kibitz 网站](https://kibitz.sh)与[隐私页面](https://kibitz.sh/privacy.html)，查阅日期：2026年12月25日。',
          '[GitHub 仓库](https://github.com/kibitzsh/kibitz)：README、许可证、源代码和提交记录。',
          '[VS Code Marketplace 页面](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz)与 [npm 软件包](https://www.npmjs.com/package/@kibitzsh/kibitz)，查阅日期：2026年12月25日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Emdash 测评](/zh/power-local-llm/emdash-review)：并行运行编程代理。',
          '[opcode 测评](/zh/power-local-llm/opcode-review)：Claude Code 的桌面界面。',
          '[Munder Difflin 测评](/zh/power-local-llm/munder-difflin-review)：面向命令行代理的多代理工作区。',
          '[本地 LLM 软件目录](/zh/directory)：本地 AI 工具完整目录。',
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
    heroImage: '/images/kibitz-review-hero-ko.webp',
    title: 'Kibitz 확인 사항: 해설은 내 Claude·Codex 구독으로 생성됩니다',
    seoTitle: 'Kibitz 리뷰: 해설에 Claude·Codex 구독 사용',
    intro: '[Kibitz](https://kibitz.sh)는 Claude Code와 Codex 세션을 지켜보며 각 세션이 하는 일을 짧은 해설로 알려 주고 프롬프트를 보낼 수 있는 VS Code 확장 겸 터미널 도구입니다. 사용자의 컴퓨터에서 실행되지만 해설은 본인의 Claude 또는 Codex 로그인으로 호출하는 클라우드 모델이 작성합니다. 이 리뷰는 공식 사이트, 소스 코드, 패키지 페이지를 2026년 12월 25일에 확인하여 작성했으며 PromptQuorum은 Kibitz를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Kibitz는 Claude Code와 Codex 세션을 하나의 피드로 해설합니다. 해설은 본인 구독을 사용합니다. 설치 방법, 데이터 흐름, 제한을 정리했습니다.',
    twitterDescription: 'Kibitz는 본인 구독으로 Claude Code와 Codex 세션을 해설합니다. 설치 전 확인 사항입니다.',
    audience: '여러 Claude Code 또는 Codex 세션을 돌리며 Kibitz가 이를 어떻게 다루는지 알고 싶은 개발자',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Kibitz 리뷰',
    targetKeywords: [
      'Kibitz VS Code',
      'Claude Code 세션 모니터링',
      'Codex 세션 모니터',
      'Kibitz CLI',
      'Kibitz 설치',
      'Kibitz 리뷰',
    ],
    current_models_mentioned: [
      'Claude',
      'GPT-4o',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Kibitz는 macOS와 Windows에서(Linux는 가능한 범위 지원) Claude Code와 Codex 세션을 감시하는 MIT 라이선스 무료 도구입니다.** **자체 모델은 없으며, 소스 코드에 따르면 해설 한 건마다 본인 구독으로 Claude 또는 Codex를 호출합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Kibitz는 로컬 모델을 실행합니까?',
        answer: '문서에 로컬 모델 선택지는 없습니다. Kibitz 자체는 내 컴퓨터에서 실행되고 글 작성은 이미 쓰는 Claude 또는 Codex 명령줄 도구에 맡깁니다.',
        bullets: [
          '두 도구 중 하나 이상이 설치되고 로그인되어 있어야 합니다.',
          '요약은 묶어서 생성되며 코드의 기본 간격은 30초, 최대 1시간까지 조절합니다.',
          '제작자는 macOS와 Windows를 지원한다고 밝힙니다.',
          '배포된 패키지는 2026년 3월 1일 자입니다.',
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
        label: 'Kibitz를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Kibitz란?',
        anchor: 'what-is',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항',
        anchor: 'requirements',
      },
      {
        label: '기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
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
            text: 'Kibitz는 코딩 에이전트가 하는 일을 쉬운 말로 계속 보여 주고 하나의 입력창에서 프롬프트를 보내게 해 줍니다.',
          },
          {
            type: 'plain-terms',
            text: '터미널 창 옆의 해설자처럼 세션 기록을 읽고 무슨 일이 있었는지 알려 주며, 어느 세션에든 답할 수 있습니다.',
          },
        ],
        items: [
          '유지 보수: 확인한 최신 커밋은 2026년 10월 2일(Windows 빌드 수정)이고 Marketplace 최신 버전은 2026년 3월 1일의 0.0.9입니다. 현재는 중단 경고 대상이 아니지만 3개월 기준은 2027년 1월 초에 도달합니다.',
          '세션: Claude Code와 Codex의 세션 파일을 읽으며 다른 에이전트는 언급되지 않습니다.',
          '제어: 프롬프트는 선택한 세션 또는 새 세션 하나로만 가며 동시 전송은 없습니다.',
          '라이선스: MIT, 무료.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Kibitz 웹사이트, 저장소, 패키지 페이지(2026년 12월 25일 확인)를 바탕으로 했습니다. PromptQuorum은 Kibitz를 설치하거나 실행하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Kibitz를 설치하기 전에',
        content: '**첫 화면이 앞세우지 않는 네 가지입니다.**',
        items: [
          '사용량: 해설 호출은 본인 구독에 반영되며 [코드의 기본 모델](https://github.com/kibitzsh/kibitz/blob/master/src/core/types.ts)은 Claude Opus입니다. 아끼려면 작은 모델이나 긴 간격을 고르십시오.',
          '배포 경로마다 버전이 다릅니다: [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz) 0.0.9, [npm](https://www.npmjs.com/package/@kibitzsh/kibitz)과 Homebrew 0.0.6, GitHub 릴리스 0.0.5.',
          '주의: 세션 이벤트 요약이 선택한 도구 뒤의 모델 제공업체로 전달됩니다. 데이터 흐름 항목을 보십시오.',
          '대안: 에이전트 세션을 데스크톱 앱으로 관리하려면 [Emdash](/ko/power-local-llm/emdash-review) 또는 [opcode](/ko/power-local-llm/opcode-review).',
          '이 페이지가 더하는 것: 버전 차이, 모델 기본값, 데이터 경로를 코드에서 확인해 정리했습니다.',
        ],
        note: '2026년 12월 25일에 확인했습니다.',
      },
      overview: {
        id: 'what-is',
        title: 'Kibitz란?',
        content: [
          '**Kibitz는 코딩 에이전트 세션용 피드 겸 제어창입니다.** 활성 상태의 Claude Code와 Codex 세션을 감지해 이벤트를 해설로 바꾸고, 선택한 세션에 프롬프트를 보내거나 새 세션을 시작합니다.',
          '제작자는 GitHub의 kibitzsh 조직에서 오픈소스로 공개합니다. 개인정보 페이지에 따르면 Kibitz 계정은 필요 없습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Kibitz는 무료이며 VS Code Marketplace, Homebrew, npm으로 설치합니다.**',
        ],
        columns: [
          '방법',
          '설치 방법',
        ],
        rows: [
          {
            '방법': 'VS Code',
            '설치 방법': '[Marketplace](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz), 버전 0.0.9',
          },
          {
            '방법': 'macOS / Linux CLI',
            '설치 방법': '`brew install kibitzsh/tap/kibitz`',
          },
          {
            '방법': 'CLI (npm)',
            '설치 방법': '`npm install -g @kibitzsh/kibitz`',
          },
          {
            '방법': '웹사이트',
            '설치 방법': '[kibitz.sh](https://kibitz.sh)',
          },
          {
            '방법': '개인정보 처리',
            '설치 방법': '[kibitz.sh/privacy](https://kibitz.sh/privacy.html)',
          },
          {
            '방법': '소스 코드',
            '설치 방법': '[GitHub](https://github.com/kibitzsh/kibitz)',
          },
          {
            '방법': '가격',
            '설치 방법': '무료, MIT',
          },
        ],
        note: '2026년 10월 2일의 빌드 수정은 저장소에 있으며, 2026년 3월 1일 이후 새 패키지는 배포되지 않았습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '요구 사항',
        itemHeadings: true,
        content: [
          '**설치하고 로그인한 코딩 에이전트 명령줄 도구가 필요합니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '에이전트 도구',
            '출처의 설명': 'Claude Code 또는 Codex CLI',
          },
          {
            '항목': 'macOS, Windows',
            '출처의 설명': '지원',
          },
          {
            '항목': 'Linux',
            '출처의 설명': '가능한 범위 지원',
          },
          {
            '항목': 'VS Code',
            '출처의 설명': '패널은 1.85 이상',
          },
          {
            '항목': '소스 빌드',
            '출처의 설명': 'Node.js 20+ 및 npm 10+',
          },
          {
            '항목': 'API 키',
            '출처의 설명': '사용 안 함, CLI 로그인',
          },
        ],
        note: '확인한 페이지에는 RAM이나 디스크 요구 사항이 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '기능',
        content: [
          '**아래 내용은 README와 소스 코드에 있는 것으로, 어느 것도 시험하지 않았습니다.**',
        ],
        items: [
          '**실시간 해설.** 감시 중인 세션마다 짧은 요약을 여러 형식으로 보여 줍니다.',
          '**대상 지정 전송.** 기존 또는 새 세션으로 보내며 queued, started, sent, failed 상태를 표시합니다.',
          '**슬래시 명령.** 일시 중지, 재개, 초점, 모델, 프리셋, 간격을 바꿉니다.',
          '**위험 표시.** 내려받은 스크립트를 곧바로 셸에 넘기거나 --no-verify로 Git 훅을 건너뛰는 경우 등을 표시하는 규칙이 코드에 있습니다.',
          '**README의 제한.** 최근 활동한 세션만 지정할 수 있고 한 번에 여러 세션으로 보낼 수 없습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**제작자의 [개인정보 페이지](https://kibitz.sh/privacy.html)는 Kibitz가 데이터를 로컬에 저장하고 개인정보를 판매하지 않는다고 밝힙니다.** Claude와 Codex 명령줄 같은 외부 도구는 각자의 정책에 따라 데이터를 처리한다고도 적혀 있습니다.',
          '이 점이 중요한 이유는 해설 요청에 프로젝트 이름, 세션 제목, 최근 작업 요약, 표시된 부분이 담기기 때문입니다. 요청은 Claude 또는 Codex를 거치므로 해당 업체에 전달됩니다. Codex의 경우 [코드가 모델 이름을 넘기지 않아](https://github.com/kibitzsh/kibitz/blob/master/src/core/providers/openai.ts) 선택창에 GPT-4o가 보여도 실제 모델은 Codex 설정이 정합니다. Kibitz는 Marketplace와 npm에서 새 버전도 확인합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 저장소 코드를 읽은 결과이며, 배포 패키지는 더 오래되어 동작이 다를 수 있습니다. PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '경쟁 도구와 대안',
        itemHeadings: true,
        content: [
          '**해설이 필요한지, 에이전트를 실행할 공간이 필요한지에 따라 고르십시오.**',
        ],
        columns: [
          '도구',
          '라이선스',
          '적합한 경우',
          '차이점',
        ],
        rows: [
          {
            '도구': '[Emdash](/ko/power-local-llm/emdash-review)',
            '라이선스': 'Apache-2.0',
            '적합한 경우': '에이전트를 병렬 실행',
            '차이점': 'git worktree 기반 데스크톱 앱',
          },
          {
            '도구': '[opcode](/ko/power-local-llm/opcode-review)',
            '라이선스': 'AGPL-3.0',
            '적합한 경우': 'Claude Code만 사용',
            '차이점': '세션과 사용량 화면',
          },
          {
            '도구': '[Mission Control](/ko/power-local-llm/mission-control-review)',
            '라이선스': 'MIT',
            '적합한 경우': '팀 대시보드가 필요',
            '차이점': '자체 호스팅 작업·비용 관리',
          },
        ],
        note: '어느 것도 Kibitz와 시험 비교하지 않았습니다. 최신 플랫폼과 조건은 각 프로젝트에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'API 키가 필요합니까?',
            a: '필요 없습니다. 코드에 따르면 두 제공업체 모두 명령줄 구독을 사용하므로 평소처럼 Claude Code나 Codex에 로그인합니다.',
          },
          {
            q: '해설을 잠시 끌 수 있습니까?',
            a: '예, 입력창에 일시 중지와 재개 명령이 있습니다. 일시 중지가 새 호출을 멈추는 가장 간단한 방법입니다.',
          },
          {
            q: '다른 코딩 에이전트도 지원합니까?',
            a: 'README와 코드에는 Claude Code와 Codex만 나옵니다.',
          },
          {
            q: '문제는 어디에 신고합니까?',
            a: '공식 사이트가 버그 신고용으로 GitHub Issues를 안내합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Kibitz는 이미 Claude Code나 Codex를 구독 중이고 여러 세션을 읽기 쉽게 보고 싶은 개발자에게 맞습니다. 추가 모델 호출을 구독 한도에 감안하고, 배포 패키지와 저장소의 차이를 유의하십시오. 2026년 3월 1일 이후 새 패키지가 없는 작은 프로젝트이며 PromptQuorum은 시험하지 않았습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Kibitz 웹사이트](https://kibitz.sh)와 [개인정보 페이지](https://kibitz.sh/privacy.html), 2026년 12월 25일 확인.',
          '[GitHub 저장소](https://github.com/kibitzsh/kibitz): README, 라이선스, 소스 코드, 커밋 기록.',
          '[VS Code Marketplace 항목](https://marketplace.visualstudio.com/items?itemName=kibitzsh.kibitz)과 [npm 패키지](https://www.npmjs.com/package/@kibitzsh/kibitz), 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Emdash 리뷰](/ko/power-local-llm/emdash-review): 코딩 에이전트 병렬 실행.',
          '[opcode 리뷰](/ko/power-local-llm/opcode-review): Claude Code용 데스크톱 화면.',
          '[Munder Difflin 리뷰](/ko/power-local-llm/munder-difflin-review): CLI 에이전트용 멀티 에이전트 공간.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
