// Avibe review — added 2026-12-25. Facts and sources: docs/name-search-facts/avibe.md. Not installed or tested by PromptQuorum.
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
    originalSource: 'https://avibe.bot',
    nugget: {
      angle: 'local-first does not mean local models',
      fact: 'The README says local-first means files and work stay on your machine, not necessarily the model; a model you run yourself must accept requests in the format of the major AI services.',
      sourceUrl: 'https://github.com/avibe-bot/avibe#readme',
      readDate: '2026-12-25',
    },
    heroImage: '/images/avibe-review-hero-en.webp',
    title: 'Avibe Review: Local-First Does Not Mean Local Models',
    seoTitle: 'Avibe Review: Local-First Does Not Mean Local Models',
    intro: 'Avibe is a free, MIT-licensed desktop and command-line workspace in which AI agents work with your files on your own computer. This review is based on the official site, README, documentation and privacy policy, read on 25 December 2026; PromptQuorum has not installed or tested Avibe.',
    metaDescription: 'Avibe runs its agents on your computer, but the model is whatever you connect. How a self-run model fits in, what leaves the machine and what to check.',
    twitterDescription: 'Avibe runs its agents on your computer, but the model is whatever you connect. How a self-run model fits in, what leaves the machine and what to check.',
    audience: 'People who want long-running agents on their own machine and want to know which parts stay local and what a self-run model needs.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Avibe review',
    targetKeywords: [
      'avibe review',
      'avibe bot',
      'avibe local model',
      'avibe vibey',
      'local-first agent os',
      'avibe privacy',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      'Mac',
    ],
    leadAnswerBlock: '**According to the project, Avibe keeps your files and agents on your computer, not necessarily the model.** **A model you run yourself works only if its server accepts the same request format as the major AI services.**',
    quickAnswerTop: {
      en: {
        question: 'Can Avibe run with a local model?',
        answer: 'Yes, according to the project: add your own server in Model Hub, provided it speaks a compatible API.',
        bullets: [
          'No model is bundled.',
          'Free and MIT-licensed; your model provider bills separately.',
          'The computer must stay on for scheduled work.',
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
        label: 'Before You Install Avibe',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Avibe?',
        anchor: 'what-is-avibe',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features and Model Connections',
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
            text: 'Avibe is a local-first agent workspace with a built-in assistant called Vibey.',
          },
          {
            type: 'plain-terms',
            text: 'You install it on a computer, connect a model once, and ask for tasks from the app, a phone or a chat service.',
          },
        ],
        items: [
          'Maintenance: stable version 3.2.14 was released on 18 December 2026 and the code was last changed on 25 December 2026, so no stale-project warning applies.',
          'Systems: macOS (Apple silicon and Intel), Windows x64 and Linux.',
          'Other agents: Claude Code, Codex, OpenCode and Antigravity can run next to Vibey.',
          'Maker: the avibe-bot organisation on GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Read on 25 December 2026; answer quality, memory and security claims were not tested.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Avibe',
        content: '**Check what you connect and what still goes through the maker’s service.**',
        items: [
          'Model: the [README](https://github.com/avibe-bot/avibe#readme) says local-first refers to your files and work, and that a self-run model can be added if it accepts the major services’ request format.',
          'Voice input is transcribed through avibe.bot; the [privacy policy](https://avibe.bot/privacy) says that for personal use it runs on Alibaba Cloud in Singapore, after you agree.',
          'Web search uses a free Exa service that works without setup and receives your queries; it can be turned off under Models > Tools.',
          'Agents act on real files, so start with a folder you have backed up.',
        ],
        note: 'These are the maker’s statements; PromptQuorum did not inspect the app or its traffic.',
      },
      overview: {
        id: 'what-is-avibe',
        title: 'What Is Avibe?',
        content: [
          '**Avibe is an app for your computer where an assistant takes on tasks, schedules them and reports back.** The project calls it a local-first Agent OS. It combines a workbench with files, terminal and editor, a model gateway, a password vault and shareable result pages.',
          'Source code is at [avibe-bot/avibe](https://github.com/avibe-bot/avibe), and the [official site](https://avibe.bot) offers the downloads.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Desktop installers for Mac and Windows; Linux and servers use a command line.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Website',
            'How to get it': '[avibe.bot](https://avibe.bot)',
          },
          {
            Option: 'Release',
            'How to get it': '[Version 3.2.14](https://github.com/avibe-bot/avibe/releases/tag/v3.2.14)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub](https://github.com/avibe-bot/avibe)',
          },
          {
            Option: 'iPhone',
            'How to get it': '[TestFlight beta](https://testflight.apple.com/join/HXqwMqeX), iOS 17.4 or later',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[Privacy](https://avibe.bot/privacy)',
          },
        ],
        note: 'The README says the Mac app is notarized by Apple and the Windows installer is signed but new enough that Windows will probably show a warning. The iPhone app only connects to Avibe on your computer.',
      },
      features: {
        id: 'key-features',
        title: 'Features and Model Connections',
        content: [
          '**All items are taken from the project’s README and documentation.**',
        ],
        items: [
          '[Model Hub](https://docs.avibe.bot/concepts/model-hub) accepts Claude or ChatGPT sign-ins, API keys, or a base URL for a self-hosted compatible service. The documentation notes that Anthropic’s subscription terms cover only its own apps.',
          'Bots keep their own memory and can schedule tasks or wait for a change in the background.',
          'A Vault passes passwords and keys to commands without showing them to the agent.',
          'MCP servers and written Skills can be shared by all agents.',
          'Voice input, and on macOS an optional Computer Use mode that is off until you turn it on.',
          'Messages can also arrive through Slack, Discord, Telegram, WeChat or Lark.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**According to the project, your files, keys and agents stay on the computer, while each request and the relevant parts of a file go to the model provider you chose.** The [local-first page](https://docs.avibe.bot/concepts/local-first) lists every path that carries content.',
          'Remote access is optional, needs an avibe.bot account and runs through a Cloudflare Tunnel. The privacy policy says the apps include no analytics or error reporting; the website and servers send error reports to Sentry.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Update checks, downloads and web fonts also contact outside servers, per the same policy.',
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
            App: '[OpenClaw](/power-local-llm/openclaw-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Framework for agent workflows',
          },
          {
            App: '[Hermes Agent](/power-local-llm/hermes-agent-review)',
            Platforms: 'Mac, Linux, Windows',
            'Price / license': 'Free / MIT',
            'Key difference': 'Personal agent with persistent memory',
          },
          {
            App: '[Leon](/power-local-llm/leon-ai-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Open-source assistant framework',
          },
        ],
        note: 'Verify current terms with each project; none was tested against Avibe.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Do I need an avibe.bot account?',
            a: 'No. The README says the app works on your computer without one; an account is for reaching it from a phone or another computer.',
          },
          {
            q: 'What happens when I close the window?',
            a: 'Per the README, Avibe keeps running; the computer itself has to stay on.',
          },
          {
            q: 'Do I need Claude Code or Codex?',
            a: 'No. Vibey is built in and the coding agents are optional.',
          },
          {
            q: 'How do I remove it?',
            a: 'The desktop app has an uninstall command and keeps your data in ~/.avibe unless you delete it.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Avibe fits people who already pay for a model plan and want agents that keep working on their own computer. Anyone who needs everything offline should first confirm that their model server is compatible and turn off the outside services.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Avibe](https://avibe.bot) — official site and downloads',
          '[Avibe README](https://github.com/avibe-bot/avibe#readme) — setup, features and FAQ',
          '[Model Hub](https://docs.avibe.bot/concepts/model-hub) — provider connections',
          '[Local-first architecture](https://docs.avibe.bot/concepts/local-first) — what leaves the machine',
          '[Avibe privacy policy](https://avibe.bot/privacy) — data handling',
          '[Release v3.2.14](https://github.com/avibe-bot/avibe/releases/tag/v3.2.14) — latest stable release',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[OpenClaw Review](/power-local-llm/openclaw-review) — an agent orchestration framework.',
          '[Hermes Agent Review](/power-local-llm/hermes-agent-review) — a personal agent with memory.',
          '[Leon AI Review](/power-local-llm/leon-ai-review) — an open-source assistant.',
          '[Local AI App Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Avibe Review: Local-First Does Not Mean Local Models',
      description: 'Avibe runs its agents on your computer, but the model is whatever you connect. How a self-run model fits in, what leaves the machine and what to check.',
      url: 'https://www.promptquorum.com/power-local-llm/avibe-review',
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
        audienceType: 'People who want agents running on their own computer',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Avibe',
        },
        {
          '@type': 'Thing',
          name: 'AI agents',
        },
        {
          '@type': 'Thing',
          name: 'Local-first software',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/avibe-review',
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
          name: 'Avibe Review',
          item: 'https://www.promptquorum.com/power-local-llm/avibe-review',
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
    heroImage: '/images/avibe-review-hero-de.webp',
    title: 'Avibe Test: Local-first heißt nicht lokales Modell',
    seoTitle: 'Avibe Test: Local-first heißt nicht lokales Modell',
    intro: 'Avibe ist eine kostenlose Arbeitsumgebung unter MIT-Lizenz für Desktop und Kommandozeile, in der KI-Agenten auf Ihrem Rechner mit Ihren Dateien arbeiten. Dieser Testbericht stützt sich auf die offizielle Website, README, Dokumentation und Datenschutzerklärung, gelesen am 25. Dezember 2026; PromptQuorum hat Avibe nicht installiert oder getestet.',
    metaDescription: 'Avibe führt seine Agenten auf Ihrem Rechner aus, das Modell wählen Sie selbst. Wie ein eigenes Modell passt, was das Gerät verlässt und was zu prüfen ist.',
    twitterDescription: 'Avibe führt seine Agenten auf Ihrem Rechner aus, das Modell wählen Sie selbst. Wie ein eigenes Modell passt, was das Gerät verlässt und was zu prüfen ist.',
    audience: 'Für alle, die dauerhaft laufende Agenten auf dem eigenen Rechner wollen und wissen möchten, was lokal bleibt und was ein eigenes Modell braucht.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Avibe Test',
    targetKeywords: [
      'avibe test',
      'avibe bot',
      'avibe lokales modell',
      'avibe vibey',
      'local-first agent os',
      'avibe datenschutz',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      'Mac',
    ],
    leadAnswerBlock: '**Laut Projekt behält Avibe Dateien und Agenten auf Ihrem Rechner, nicht zwingend das Modell.** **Ein selbst betriebenes Modell funktioniert nur, wenn sein Server dasselbe Anfrageformat wie die großen KI-Dienste annimmt.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Avibe mit einem lokalen Modell?',
        answer: 'Laut Projekt ja: Sie tragen Ihren eigenen Server im Model Hub ein, sofern er eine kompatible API spricht.',
        bullets: [
          'Ein Modell ist nicht enthalten.',
          'Kostenlos unter MIT-Lizenz; der Modellanbieter rechnet separat ab.',
          'Für geplante Aufgaben muss der Rechner eingeschaltet bleiben.',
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
        label: 'Bevor Sie Avibe installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Avibe?',
        anchor: 'what-is-avibe',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen und Modellanbindung',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Konkurrenz und Alternativen',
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
            text: 'Avibe ist eine Local-first-Arbeitsumgebung für Agenten mit einem eingebauten Assistenten namens Vibey.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App, verbinden einmal ein Modell und vergeben Aufgaben per App, Telefon oder Chatdienst.',
          },
        ],
        items: [
          'Pflege: Die stabile Version 3.2.14 erschien am 18. Dezember 2026, der Code wurde zuletzt am 25. Dezember 2026 geändert; eine Warnung vor einem verwaisten Projekt gilt nicht.',
          'Systeme: macOS (Apple Silicon und Intel), Windows x64 und Linux.',
          'Weitere Agenten: Claude Code, Codex, OpenCode und Antigravity können neben Vibey laufen.',
          'Urheber: die GitHub-Organisation avibe-bot.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Gelesen am 25. Dezember 2026; Antwortqualität, Gedächtnis- und Sicherheitsangaben wurden nicht getestet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Avibe installieren',
        content: '**Prüfen Sie, was Sie verbinden und was weiterhin über den Dienst des Anbieters läuft.**',
        items: [
          'Modell: Laut [README](https://github.com/avibe-bot/avibe#readme) bezieht sich Local-first auf Dateien und Arbeit; ein eigenes Modell lässt sich einbinden, wenn es das Anfrageformat der großen Dienste annimmt.',
          'Spracheingaben werden über avibe.bot transkribiert; laut [Datenschutzerklärung](https://avibe.bot/privacy) läuft das bei privater Nutzung nach Ihrer Zustimmung auf Alibaba Cloud in Singapur.',
          'Die Websuche nutzt einen kostenlosen Exa-Dienst, der ohne Einrichtung arbeitet und Ihre Suchanfragen erhält; abschalten lässt er sich unter Models > Tools.',
          'Agenten greifen auf echte Dateien zu. Beginnen Sie mit einem gesicherten Ordner.',
        ],
        note: 'Dies sind Angaben des Anbieters; PromptQuorum hat App und Datenverkehr nicht untersucht.',
      },
      overview: {
        id: 'what-is-avibe',
        title: 'Was ist Avibe?',
        content: [
          '**Avibe ist eine App für Ihren Rechner, in der ein Assistent Aufgaben übernimmt, plant und Rückmeldung gibt.** Das Projekt nennt sie ein Local-first Agent OS. Dazu gehören eine Arbeitsfläche mit Dateien, Terminal und Editor, ein Modell-Gateway, ein Passwort-Tresor und teilbare Ergebnisseiten.',
          'Der Quellcode liegt bei [avibe-bot/avibe](https://github.com/avibe-bot/avibe), Downloads bietet die [offizielle Website](https://avibe.bot).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Für Mac und Windows gibt es Desktop-Installer; Linux und Server nutzen die Kommandozeile.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Website',
            'So erhalten Sie es': '[avibe.bot](https://avibe.bot)',
          },
          {
            Option: 'Release',
            'So erhalten Sie es': '[Version 3.2.14](https://github.com/avibe-bot/avibe/releases/tag/v3.2.14)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[GitHub](https://github.com/avibe-bot/avibe)',
          },
          {
            Option: 'iPhone',
            'So erhalten Sie es': '[TestFlight-Beta](https://testflight.apple.com/join/HXqwMqeX), ab iOS 17.4',
          },
          {
            Option: 'Datenschutz',
            'So erhalten Sie es': '[Erklärung](https://avibe.bot/privacy)',
          },
        ],
        note: 'Laut README ist die Mac-App von Apple notarisiert und der Windows-Installer signiert, aber so neu, dass Windows voraussichtlich warnt. Die iPhone-App verbindet sich nur mit Avibe auf Ihrem Rechner.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen und Modellanbindung',
        content: [
          '**Alle Punkte stammen aus README und Dokumentation des Projekts.**',
        ],
        items: [
          'Der [Model Hub](https://docs.avibe.bot/concepts/model-hub) akzeptiert Claude- oder ChatGPT-Anmeldungen, API-Schlüssel oder die Basis-URL eines selbst gehosteten kompatiblen Dienstes. Laut Dokumentation gelten die Abo-Bedingungen von Anthropic nur für eigene Anthropic-Apps.',
          'Bots führen ein eigenes Gedächtnis, planen Aufgaben oder warten im Hintergrund auf Änderungen.',
          'Ein Tresor reicht Passwörter und Schlüssel an Befehle weiter, ohne sie dem Agenten zu zeigen.',
          'MCP-Server und aufgeschriebene Skills stehen allen Agenten zur Verfügung.',
          'Spracheingabe, unter macOS zudem ein optionaler Computer-Use-Modus, der zunächst ausgeschaltet ist.',
          'Nachrichten sind auch über Slack, Discord, Telegram, WeChat oder Lark möglich.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Projekt bleiben Dateien, Schlüssel und Agenten auf dem Rechner; jede Anfrage und die relevanten Dateiausschnitte gehen an den gewählten Modellanbieter.** Die [Local-first-Seite](https://docs.avibe.bot/concepts/local-first) listet jeden Weg, auf dem Inhalte übertragen werden.',
          'Der Fernzugriff ist optional, braucht ein avibe.bot-Konto und läuft über einen Cloudflare Tunnel. Laut Datenschutzerklärung enthalten die Apps weder Analyse noch Fehlerberichte; Website und Server melden Fehler an Sentry.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Auch Update-Prüfungen, Downloads und Webschriften kontaktieren laut derselben Erklärung externe Server.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Konkurrenz und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Hauptunterschied',
        ],
        rows: [
          {
            App: '[OpenClaw](/de/power-local-llm/openclaw-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Gratis / MIT',
            Hauptunterschied: 'Framework für Agenten-Abläufe',
          },
          {
            App: '[Hermes Agent](/de/power-local-llm/hermes-agent-review)',
            Plattformen: 'Mac, Linux, Windows',
            'Preis / Lizenz': 'Gratis / MIT',
            Hauptunterschied: 'Persönlicher Agent mit Gedächtnis',
          },
          {
            App: '[Leon](/de/power-local-llm/leon-ai-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Gratis / MIT',
            Hauptunterschied: 'Quelloffenes Assistenz-Framework',
          },
        ],
        note: 'Prüfen Sie die aktuellen Bedingungen beim jeweiligen Projekt; keines wurde gegen Avibe getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Brauche ich ein avibe.bot-Konto?',
            a: 'Nein. Laut README funktioniert die App ohne Konto auf Ihrem Rechner; es dient dem Zugriff vom Telefon oder einem anderen Gerät.',
          },
          {
            q: 'Was passiert, wenn ich das Fenster schließe?',
            a: 'Laut README läuft Avibe weiter; der Rechner selbst muss eingeschaltet bleiben.',
          },
          {
            q: 'Brauche ich Claude Code oder Codex?',
            a: 'Nein. Vibey ist eingebaut, die Coding-Agenten sind optional.',
          },
          {
            q: 'Wie entferne ich die Software?',
            a: 'Die Desktop-App hat eine Deinstallationsfunktion und behält die Daten in ~/.avibe, bis Sie sie löschen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Avibe passt zu Menschen, die bereits ein Modell-Abo haben und Agenten wollen, die auf dem eigenen Rechner weiterarbeiten. Wer alles offline braucht, sollte zuerst die Kompatibilität seines Modellservers prüfen und die externen Dienste abschalten.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Avibe](https://avibe.bot) — offizielle Website und Downloads',
          '[Avibe README](https://github.com/avibe-bot/avibe#readme) — Einrichtung, Funktionen und FAQ',
          '[Model Hub](https://docs.avibe.bot/concepts/model-hub) — Anbindung von Anbietern',
          '[Local-first architecture](https://docs.avibe.bot/concepts/local-first) — was den Rechner verlässt',
          '[Avibe privacy policy](https://avibe.bot/privacy) — Umgang mit Daten',
          '[Release v3.2.14](https://github.com/avibe-bot/avibe/releases/tag/v3.2.14) — aktuelles stabiles Release',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[OpenClaw Review](/de/power-local-llm/openclaw-review) — ein Framework zur Agenten-Orchestrierung.',
          '[Hermes Agent Review](/de/power-local-llm/hermes-agent-review) — ein persönlicher Agent mit Gedächtnis.',
          '[Leon AI Review](/de/power-local-llm/leon-ai-review) — ein quelloffener Assistent.',
          '[Verzeichnis für lokale KI-Apps](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    heroImage: '/images/avibe-review-hero-es.webp',
    title: 'Avibe: local-first no significa usar un modelo local',
    seoTitle: 'Avibe: local-first no significa usar un modelo local',
    intro: 'Avibe es un espacio de trabajo gratuito, con licencia MIT, para escritorio y línea de comandos en el que agentes de IA trabajan con tus archivos en tu propio equipo. Este análisis se basa en la web oficial, el README, la documentación y la política de privacidad, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Avibe.',
    metaDescription: 'Avibe ejecuta sus agentes en tu equipo, pero el modelo es el que tú conectes. Cómo encaja un modelo propio, qué sale del equipo y qué conviene revisar.',
    twitterDescription: 'Avibe ejecuta sus agentes en tu equipo, pero el modelo es el que tú conectes. Cómo encaja un modelo propio, qué sale del equipo y qué conviene revisar.',
    audience: 'Para quien quiere agentes de larga duración en su equipo y saber qué partes son locales y qué necesita un modelo propio.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de Avibe',
    targetKeywords: [
      'avibe análisis',
      'avibe bot',
      'avibe modelo local',
      'avibe vibey',
      'agent os local-first',
      'avibe privacidad',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      'Mac',
    ],
    leadAnswerBlock: '**Según el proyecto, Avibe mantiene tus archivos y agentes en tu equipo, no necesariamente el modelo.** **Un modelo que ejecutes tú solo sirve si su servidor acepta el mismo formato de peticiones que los grandes servicios de IA.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede Avibe funcionar con un modelo local?',
        answer: 'Sí, según el proyecto: añades tu propio servidor en Model Hub siempre que hable una API compatible.',
        bullets: [
          'No incluye ningún modelo.',
          'Gratis y con licencia MIT; el proveedor del modelo cobra aparte.',
          'El equipo debe seguir encendido para las tareas programadas.',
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
        label: 'Antes de instalar Avibe',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Avibe?',
        anchor: 'what-is-avibe',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones y conexión de modelos',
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
            text: 'Avibe es un espacio de agentes local-first con un asistente integrado llamado Vibey.',
          },
          {
            type: 'plain-terms',
            text: 'Lo instalas, conectas un modelo una vez y pides tareas desde la app, el teléfono o un chat.',
          },
        ],
        items: [
          'Mantenimiento: la versión estable 3.2.14 salió el 18 de diciembre de 2026 y el código cambió por última vez el 25 de diciembre de 2026, así que no se aplica el aviso de proyecto parado.',
          'Sistemas: macOS (Apple silicon e Intel), Windows x64 y Linux.',
          'Otros agentes: Claude Code, Codex, OpenCode y Antigravity pueden funcionar junto a Vibey.',
          'Autor: la organización avibe-bot en GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Consultado el 25 de diciembre de 2026; no se probaron la calidad de respuesta ni las afirmaciones sobre memoria y seguridad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Avibe',
        content: '**Revisa qué conectas y qué sigue pasando por el servicio del autor.**',
        items: [
          'Modelo: el [README](https://github.com/avibe-bot/avibe#readme) dice que local-first se refiere a tus archivos y tu trabajo, y que puedes añadir un modelo propio si acepta el formato de los grandes servicios.',
          'La entrada de voz se transcribe a través de avibe.bot; según la [política de privacidad](https://avibe.bot/privacy), para uso personal se procesa en Alibaba Cloud en Singapur, previo consentimiento.',
          'La búsqueda web usa un servicio gratuito de Exa que funciona sin configuración y recibe tus consultas; se puede desactivar en Models > Tools.',
          'Los agentes actúan sobre archivos reales: empieza con una carpeta que tenga copia de seguridad.',
        ],
        note: 'Son declaraciones del autor; PromptQuorum no inspeccionó la app ni su tráfico.',
      },
      overview: {
        id: 'what-is-avibe',
        title: '¿Qué es Avibe?',
        content: [
          '**Avibe es una app para tu equipo en la que un asistente asume tareas, las programa e informa.** El proyecto la describe como un Agent OS local-first. Reúne un banco de trabajo con archivos, terminal y editor, una pasarela de modelos, una bóveda de contraseñas y páginas de resultados para compartir.',
          'El código está en [avibe-bot/avibe](https://github.com/avibe-bot/avibe) y la [web oficial](https://avibe.bot) ofrece las descargas.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Hay instaladores de escritorio para Mac y Windows; Linux y servidores usan la línea de comandos.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[avibe.bot](https://avibe.bot)',
          },
          {
            'Opción': 'Versión',
            'Cómo conseguirlo': '[Versión 3.2.14](https://github.com/avibe-bot/avibe/releases/tag/v3.2.14)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[GitHub](https://github.com/avibe-bot/avibe)',
          },
          {
            'Opción': 'iPhone',
            'Cómo conseguirlo': '[Beta en TestFlight](https://testflight.apple.com/join/HXqwMqeX), iOS 17.4 o posterior',
          },
          {
            'Opción': 'Privacidad',
            'Cómo conseguirlo': '[Política](https://avibe.bot/privacy)',
          },
        ],
        note: 'El README indica que la app de Mac está notarizada por Apple y que el instalador de Windows está firmado, pero es tan nuevo que Windows probablemente muestre un aviso. La app de iPhone solo se conecta al Avibe de tu equipo.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones y conexión de modelos',
        content: [
          '**Todo lo siguiente procede del README y la documentación del proyecto.**',
        ],
        items: [
          '[Model Hub](https://docs.avibe.bot/concepts/model-hub) admite inicios de sesión de Claude o ChatGPT, claves API o la URL base de un servicio compatible autoalojado. La documentación advierte que las condiciones de suscripción de Anthropic solo cubren sus propias apps.',
          'Los bots conservan su memoria, programan tareas o esperan cambios en segundo plano.',
          'Una bóveda entrega contraseñas y claves a los comandos sin mostrarlas al agente.',
          'Los servidores MCP y las Skills escritas se comparten entre todos los agentes.',
          'Entrada de voz y, en macOS, un modo opcional de Computer Use que está apagado hasta que lo actives.',
          'También admite mensajes por Slack, Discord, Telegram, WeChat o Lark.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según el proyecto, tus archivos, claves y agentes se quedan en el equipo; cada petición y las partes relevantes de un archivo van al proveedor de modelo elegido.** La [página local-first](https://docs.avibe.bot/concepts/local-first) enumera cada vía que transporta contenido.',
          'El acceso remoto es opcional, requiere cuenta en avibe.bot y usa un túnel de Cloudflare. La política de privacidad dice que las apps no incluyen analítica ni informes de errores; la web y los servidores envían errores a Sentry.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Las comprobaciones de actualizaciones, las descargas y las fuentes web también contactan con servidores externos, según la misma política.',
          },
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
            'Diferencia principal': 'Marco para flujos de agentes',
          },
          {
            App: '[Hermes Agent](/es/power-local-llm/hermes-agent-review)',
            Plataformas: 'Mac, Linux, Windows',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Agente personal con memoria',
          },
          {
            App: '[Leon](/es/power-local-llm/leon-ai-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Marco de asistente de código abierto',
          },
        ],
        note: 'Comprueba las condiciones actuales en cada proyecto; ninguno se probó frente a Avibe.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Necesito una cuenta en avibe.bot?',
            a: 'No. El README dice que la app funciona sin cuenta; sirve para acceder desde el teléfono u otro equipo.',
          },
          {
            q: '¿Qué pasa si cierro la ventana?',
            a: 'Según el README, Avibe sigue en marcha; el equipo sí debe permanecer encendido.',
          },
          {
            q: '¿Necesito Claude Code o Codex?',
            a: 'No. Vibey viene integrado y los agentes de programación son opcionales.',
          },
          {
            q: '¿Cómo se desinstala?',
            a: 'La app de escritorio tiene una opción de desinstalación y conserva los datos en ~/.avibe hasta que los borres.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Avibe encaja con quien ya paga un plan de modelo y quiere agentes que sigan trabajando en su equipo. Si necesitas todo sin conexión, confirma primero que tu servidor de modelos es compatible y desactiva los servicios externos.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Avibe](https://avibe.bot) — web oficial y descargas',
          '[Avibe README](https://github.com/avibe-bot/avibe#readme) — instalación, funciones y preguntas',
          '[Model Hub](https://docs.avibe.bot/concepts/model-hub) — conexión de proveedores',
          '[Local-first architecture](https://docs.avibe.bot/concepts/local-first) — qué sale del equipo',
          '[Avibe privacy policy](https://avibe.bot/privacy) — tratamiento de datos',
          '[Release v3.2.14](https://github.com/avibe-bot/avibe/releases/tag/v3.2.14) — última versión estable',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[OpenClaw Review](/es/power-local-llm/openclaw-review) — un marco de orquestación de agentes.',
          '[Hermes Agent Review](/es/power-local-llm/hermes-agent-review) — un agente personal con memoria.',
          '[Leon AI Review](/es/power-local-llm/leon-ai-review) — un asistente de código abierto.',
          '[Directorio de apps de IA local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    heroImage: '/images/avibe-review-hero-fr.webp',
    title: 'Avibe : local-first ne veut pas dire modèle local',
    seoTitle: 'Avibe : local-first ne veut pas dire modèle local',
    intro: 'Avibe est un espace de travail gratuit sous licence MIT, en application de bureau et en ligne de commande, où des agents IA travaillent avec vos fichiers sur votre ordinateur. Cet avis repose sur le site officiel, le README, la documentation et la politique de confidentialité, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Avibe.',
    metaDescription: 'Avibe fait tourner ses agents sur votre ordinateur, mais le modèle est celui que vous branchez. Comment utiliser le vôtre et ce qui quitte la machine.',
    twitterDescription: 'Avibe fait tourner ses agents sur votre ordinateur, mais le modèle est celui que vous branchez. Comment utiliser le vôtre et ce qui quitte la machine.',
    audience: 'Pour les personnes qui veulent des agents persistants sur leur machine et savoir ce qui reste local et ce qu’exige un modèle personnel.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Avibe',
    targetKeywords: [
      'avibe avis',
      'avibe bot',
      'avibe modèle local',
      'avibe vibey',
      'agent os local-first',
      'avibe confidentialité',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      'Mac',
    ],
    leadAnswerBlock: '**Selon le projet, Avibe garde vos fichiers et agents sur votre ordinateur, pas forcément le modèle.** **Un modèle que vous exécutez ne fonctionne que si son serveur accepte le même format de requêtes que les grands services d’IA.**',
    quickAnswerTop: {
      fr: {
        question: 'Avibe fonctionne-t-il avec un modèle local ?',
        answer: 'Oui selon le projet : ajoutez votre serveur dans Model Hub, à condition qu’il parle une API compatible.',
        bullets: [
          'Aucun modèle n’est fourni.',
          'Gratuit sous licence MIT ; le fournisseur du modèle facture à part.',
          'L’ordinateur doit rester allumé pour les tâches planifiées.',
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
        label: 'Avant d’installer Avibe',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Avibe ?',
        anchor: 'what-is-avibe',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions et branchement des modèles',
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
            text: 'Avibe est un espace d’agents local-first avec un assistant intégré nommé Vibey.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’installez, branchez un modèle une fois, puis confiez des tâches depuis l’application, le téléphone ou une messagerie.',
          },
        ],
        items: [
          'Suivi : la version stable 3.2.14 est sortie le 18 décembre 2026 et le code a été modifié pour la dernière fois le 25 décembre 2026 ; aucun avertissement de projet délaissé ne s’applique.',
          'Systèmes : macOS (Apple silicon et Intel), Windows x64 et Linux.',
          'Autres agents : Claude Code, Codex, OpenCode et Antigravity peuvent tourner à côté de Vibey.',
          'Auteur : l’organisation GitHub avibe-bot.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Consulté le 25 décembre 2026 ; la qualité des réponses et les affirmations sur la mémoire et la sécurité n’ont pas été testées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Avibe',
        content: '**Vérifiez ce que vous branchez et ce qui passe encore par le service de l’éditeur.**',
        items: [
          'Modèle : le [README](https://github.com/avibe-bot/avibe#readme) précise que local-first concerne vos fichiers et votre travail ; un modèle personnel peut être ajouté s’il accepte le format des grands services.',
          'La saisie vocale est transcrite via avibe.bot ; selon la [politique de confidentialité](https://avibe.bot/privacy), en usage personnel elle est traitée sur Alibaba Cloud à Singapour, après votre accord.',
          'La recherche web utilise un service Exa gratuit qui fonctionne sans réglage et reçoit vos requêtes ; on le coupe dans Models > Tools.',
          'Les agents agissent sur de vrais fichiers : commencez par un dossier sauvegardé.',
        ],
        note: 'Ce sont les déclarations de l’éditeur ; PromptQuorum n’a pas inspecté l’application ni son trafic.',
      },
      overview: {
        id: 'what-is-avibe',
        title: 'Qu’est-ce que Avibe ?',
        content: [
          '**Avibe est une application pour votre ordinateur où un assistant prend des tâches, les planifie et rend compte.** Le projet la présente comme un Agent OS local-first. Elle réunit un atelier avec fichiers, terminal et éditeur, une passerelle de modèles, un coffre de mots de passe et des pages de résultats partageables.',
          'Le code est sur [avibe-bot/avibe](https://github.com/avibe-bot/avibe) et le [site officiel](https://avibe.bot) propose les téléchargements.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Des installateurs de bureau pour Mac et Windows ; Linux et les serveurs passent par la ligne de commande.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Site web',
            'Comment l’obtenir': '[avibe.bot](https://avibe.bot)',
          },
          {
            Option: 'Version',
            'Comment l’obtenir': '[Version 3.2.14](https://github.com/avibe-bot/avibe/releases/tag/v3.2.14)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub](https://github.com/avibe-bot/avibe)',
          },
          {
            Option: 'iPhone',
            'Comment l’obtenir': '[Bêta TestFlight](https://testflight.apple.com/join/HXqwMqeX), iOS 17.4 ou plus',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[Politique](https://avibe.bot/privacy)',
          },
        ],
        note: 'Le README indique que l’application Mac est notariée par Apple et que l’installateur Windows est signé, mais assez récent pour que Windows affiche probablement un avertissement. L’application iPhone se connecte uniquement à l’Avibe de votre ordinateur.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions et branchement des modèles',
        content: [
          '**Tout ce qui suit vient du README et de la documentation du projet.**',
        ],
        items: [
          '[Model Hub](https://docs.avibe.bot/concepts/model-hub) accepte les connexions Claude ou ChatGPT, des clés API ou l’URL de base d’un service compatible auto-hébergé. La documentation signale que les conditions d’abonnement d’Anthropic ne couvrent que ses propres applications.',
          'Les bots gardent leur mémoire, planifient des tâches ou attendent un changement en arrière-plan.',
          'Un coffre transmet mots de passe et clés aux commandes sans les montrer à l’agent.',
          'Les serveurs MCP et les Skills rédigées sont partagés entre tous les agents.',
          'Saisie vocale et, sur macOS, un mode Computer Use facultatif désactivé par défaut.',
          'Des messages peuvent aussi passer par Slack, Discord, Telegram, WeChat ou Lark.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon le projet, vos fichiers, clés et agents restent sur l’ordinateur ; chaque requête et les extraits utiles d’un fichier partent chez le fournisseur choisi.** La [page local-first](https://docs.avibe.bot/concepts/local-first) recense chaque chemin qui transporte du contenu.',
          'L’accès à distance est facultatif, exige un compte avibe.bot et passe par un tunnel Cloudflare. La politique indique que les applications n’embarquent ni mesure d’audience ni rapports d’erreur ; le site et les serveurs envoient les erreurs à Sentry.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Les vérifications de mise à jour, les téléchargements et les polices web contactent aussi des serveurs externes, selon la même politique.',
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
          'Différence clé',
        ],
        rows: [
          {
            Application: '[OpenClaw](/fr/power-local-llm/openclaw-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Cadre pour enchaîner des agents',
          },
          {
            Application: '[Hermes Agent](/fr/power-local-llm/hermes-agent-review)',
            Plateformes: 'Mac, Linux, Windows',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Agent personnel avec mémoire',
          },
          {
            Application: '[Leon](/fr/power-local-llm/leon-ai-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Cadre d’assistant open source',
          },
        ],
        note: 'Vérifiez les conditions actuelles de chaque projet ; aucun n’a été testé face à Avibe.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Faut-il un compte avibe.bot ?',
            a: 'Non. Selon le README, l’application fonctionne sans compte ; il sert à y accéder depuis un téléphone ou un autre ordinateur.',
          },
          {
            q: 'Que se passe-t-il si je ferme la fenêtre ?',
            a: 'D’après le README, Avibe continue de tourner ; l’ordinateur doit rester allumé.',
          },
          {
            q: 'Faut-il Claude Code ou Codex ?',
            a: 'Non. Vibey est intégré et les agents de code sont facultatifs.',
          },
          {
            q: 'Comment le désinstaller ?',
            a: 'L’application de bureau propose une désinstallation et conserve les données dans ~/.avibe tant que vous ne les supprimez pas.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Avibe convient à ceux qui paient déjà un abonnement à un modèle et veulent des agents qui continuent de travailler sur leur machine. Pour un usage entièrement hors ligne, vérifiez d’abord la compatibilité de votre serveur de modèles et coupez les services externes.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Avibe](https://avibe.bot) — site officiel et téléchargements',
          '[Avibe README](https://github.com/avibe-bot/avibe#readme) — installation, fonctions et questions',
          '[Model Hub](https://docs.avibe.bot/concepts/model-hub) — connexion des fournisseurs',
          '[Local-first architecture](https://docs.avibe.bot/concepts/local-first) — ce qui quitte la machine',
          '[Avibe privacy policy](https://avibe.bot/privacy) — traitement des données',
          '[Release v3.2.14](https://github.com/avibe-bot/avibe/releases/tag/v3.2.14) — dernière version stable',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[OpenClaw Review](/fr/power-local-llm/openclaw-review) — un cadre d’orchestration d’agents.',
          '[Hermes Agent Review](/fr/power-local-llm/hermes-agent-review) — un agent personnel avec mémoire.',
          '[Leon AI Review](/fr/power-local-llm/leon-ai-review) — un assistant open source.',
          '[Annuaire des applications d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    heroImage: '/images/avibe-review-hero-ja.webp',
    title: 'Avibe：ローカルファーストとローカルモデルは別物',
    seoTitle: 'Avibe：ローカルファーストとローカルモデルは別物',
    intro: 'Avibeは、AIエージェントが自分のコンピュータ上のファイルを扱って作業する、MITライセンスの無料ワークスペースです（デスクトップとコマンドライン）。本レビューは公式サイト、README、ドキュメント、プライバシーポリシーを2026年12月25日に確認した内容に基づきます。PromptQuorumは導入も検証もしていません。',
    metaDescription: 'Avibeのエージェントは自分のPCで動きますが、モデルは接続先しだいです。自前モデルの条件、PCの外に出る情報、導入前の確認点をまとめました。',
    twitterDescription: 'Avibeのエージェントは自分のPCで動きますが、モデルは接続先しだいです。自前モデルの条件、PCの外に出る情報、導入前の確認点をまとめました。',
    audience: '自分のPCで常駐するエージェントを使いたく、何がローカルに残り、自前モデルに何が必要かを知りたい方。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Avibe レビュー',
    targetKeywords: [
      'avibe レビュー',
      'avibe bot',
      'avibe ローカルモデル',
      'avibe vibey',
      'ローカルファースト エージェント',
      'avibe プライバシー',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      'Mac',
    ],
    leadAnswerBlock: '**プロジェクトの説明では、Avibeがローカルに置くのはファイルとエージェントで、モデルとは限りません。** **自分で動かすモデルは、主要AIサービスと同じ形式のリクエストを受け付けるサーバーが必要です。**',
    quickAnswerTop: {
      ja: {
        question: 'Avibeはローカルモデルで使えますか。',
        answer: 'プロジェクトによると可能です。互換APIを持つ自分のサーバーをModel Hubに追加します。',
        bullets: [
          'モデルは同梱されません。',
          'MITライセンスで無料。モデル提供元の料金は別です。',
          '予約タスクにはPCの電源が必要です。',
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
        label: 'Avibeを導入する前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Avibeとは',
        anchor: 'what-is-avibe',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '機能とモデル接続',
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
            text: 'Avibeは、Vibeyという内蔵アシスタントを持つローカルファーストのエージェント環境です。',
          },
          {
            type: 'plain-terms',
            text: 'PCに入れてモデルを一度接続し、アプリやスマートフォン、チャットから仕事を頼みます。',
          },
        ],
        items: [
          '保守状況：安定版3.2.14は2026年12月18日公開、コードの最終変更は2026年12月25日のため、放置の警告は対象外です。',
          '対応：macOS（Apple SiliconとIntel）、Windows x64、Linux。',
          '他のエージェント：Claude Code、Codex、OpenCode、AntigravityもVibeyと併用できます。',
          '開発：GitHubの組織avibe-bot。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に確認。回答品質や記憶・安全性の主張は検証していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avibeを導入する前に',
        content: '**何を接続するか、開発元のサービスを経由するものは何かを確認してください。**',
        items: [
          'モデル：[README](https://github.com/avibe-bot/avibe#readme)は、ローカルファーストはファイルと作業を指し、主要サービスと同じ形式を受け付ける自前モデルなら追加できるとしています。',
          '音声入力はavibe.bot経由で文字起こしされます。[プライバシーポリシー](https://avibe.bot/privacy)によると、個人利用では同意後にシンガポールのAlibaba Cloudで処理されます。',
          'Web検索は設定なしで使える無料のExaサービスに検索語を送ります。Models > Toolsで無効にできます。',
          'エージェントは実際のファイルを操作します。まずバックアップ済みのフォルダで試してください。',
        ],
        note: 'いずれも開発元の説明で、PromptQuorumはアプリや通信を調べていません。',
      },
      overview: {
        id: 'what-is-avibe',
        title: 'Avibeとは',
        content: [
          '**Avibeは、アシスタントが仕事を引き受け、予約し、結果を報告するPC向けアプリです。** 公式には「ローカルファーストのAgent OS」と呼ばれます。ファイル・端末・エディタを備えた作業画面、モデルゲートウェイ、パスワード保管庫、共有できる結果ページを備えます。',
          'ソースコードは[avibe-bot/avibe](https://github.com/avibe-bot/avibe)、ダウンロードは[公式サイト](https://avibe.bot)にあります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**MacとWindowsはデスクトップ用インストーラー、Linuxとサーバーはコマンドラインで導入します。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '入手方法': '[avibe.bot](https://avibe.bot)',
          },
          {
            '項目': 'リリース',
            '入手方法': '[バージョン3.2.14](https://github.com/avibe-bot/avibe/releases/tag/v3.2.14)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[GitHub](https://github.com/avibe-bot/avibe)',
          },
          {
            '項目': 'iPhone',
            '入手方法': '[TestFlightベータ](https://testflight.apple.com/join/HXqwMqeX)、iOS 17.4以降',
          },
          {
            '項目': 'プライバシー',
            '入手方法': '[ポリシー](https://avibe.bot/privacy)',
          },
        ],
        note: 'READMEによると、Mac版はAppleの公証済みで、Windows版は署名済みですが公開間もないため警告が出る可能性があります。iPhoneアプリはPC上のAvibeに接続する専用です。',
      },
      features: {
        id: 'key-features',
        title: '機能とモデル接続',
        content: [
          '**以下はREADMEとドキュメントの記載です。**',
        ],
        items: [
          '[Model Hub](https://docs.avibe.bot/concepts/model-hub)は、ClaudeやChatGPTのサインイン、APIキー、自前の互換サービスのベースURLに対応します。文書は、Anthropicのサブスク規約は同社アプリのみが対象だと注記しています。',
          'ボットは独自の記憶を持ち、予約実行や変化の待ち受けをバックグラウンドで行います。',
          '保管庫はパスワードや鍵をエージェントに見せずにコマンドへ渡します。',
          'MCPサーバーと手順書（Skills）は全エージェントで共有できます。',
          '音声入力に対応し、macOSでは既定でオフのComputer Useも使えます。',
          'Slack、Discord、Telegram、WeChat、Larkからも指示できます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プロジェクトの説明では、ファイル、鍵、エージェントはPCに残りますが、依頼内容と関連するファイル部分は選んだモデル提供元に送られます。** 内容が通る経路は[ローカルファーストの解説](https://docs.avibe.bot/concepts/local-first)に一覧があります。',
          '遠隔アクセスは任意で、avibe.botのアカウントとCloudflare Tunnelを使います。ポリシーによるとアプリに解析やエラー報告はなく、サイトとサーバーはSentryへエラーを送ります。',
        ],
        callouts: [
          {
            type: 'note',
            text: '同ポリシーでは、更新確認、ダウンロード、Webフォントでも外部サーバーに接続します。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[OpenClaw](/ja/power-local-llm/openclaw-review)',
            '対応': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'エージェント連携のフレームワーク',
          },
          {
            'アプリ': '[Hermes Agent](/ja/power-local-llm/hermes-agent-review)',
            '対応': 'Mac、Linux、Windows',
            '価格／ライセンス': '無料／MIT',
            '主な違い': '記憶を持つ個人向けエージェント',
          },
          {
            'アプリ': '[Leon](/ja/power-local-llm/leon-ai-review)',
            '対応': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'OSSのアシスタント基盤',
          },
        ],
        note: '最新の条件は各プロジェクトで確認してください。比較検証はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'avibe.botのアカウントは必要ですか。',
            a: '不要です。READMEによるとPC上では未登録で使え、外出先から接続する場合に使います。',
          },
          {
            q: 'ウィンドウを閉じるとどうなりますか。',
            a: 'READMEではAvibeは動き続けます。ただしPCの電源は入れたままにします。',
          },
          {
            q: 'Claude CodeやCodexは必須ですか。',
            a: '必須ではありません。Vibeyが内蔵され、コーディング用エージェントは任意です。',
          },
          {
            q: '削除方法は。',
            a: 'デスクトップ版にアンインストール機能があり、~/.avibeのデータは削除するまで残ります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'モデルの契約がすでにあり、自分のPCで働き続けるエージェントがほしい方に向きます。完全オフラインが必要なら、先にモデルサーバーの互換性を確かめ、外部サービスを無効にしてください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Avibe](https://avibe.bot) — 公式サイトとダウンロード',
          '[Avibe README](https://github.com/avibe-bot/avibe#readme) — 導入、機能、FAQ',
          '[Model Hub](https://docs.avibe.bot/concepts/model-hub) — 提供元の接続',
          '[Local-first architecture](https://docs.avibe.bot/concepts/local-first) — PCの外に出る情報',
          '[Avibe privacy policy](https://avibe.bot/privacy) — データの扱い',
          '[Release v3.2.14](https://github.com/avibe-bot/avibe/releases/tag/v3.2.14) — 最新の安定版',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[OpenClaw Review](/ja/power-local-llm/openclaw-review) — エージェント連携のフレームワーク。',
          '[Hermes Agent Review](/ja/power-local-llm/hermes-agent-review) — 記憶を持つ個人向けエージェント。',
          '[Leon AI Review](/ja/power-local-llm/leon-ai-review) — オープンソースのアシスタント。',
          '[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    heroImage: '/images/avibe-review-hero-pt.webp',
    title: 'Avibe: local-first não significa usar modelo local',
    seoTitle: 'Avibe: local-first não significa usar modelo local',
    intro: 'O Avibe é um espaço de trabalho gratuito, sob licença MIT, para desktop e linha de comando, em que agentes de IA trabalham com seus arquivos no seu próprio computador. Esta análise se baseia no site oficial, no README, na documentação e na política de privacidade, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Avibe.',
    metaDescription: 'O Avibe roda os agentes no seu computador, mas o modelo é o que você conectar. Como usar um modelo próprio, o que sai da máquina e o que verificar.',
    twitterDescription: 'O Avibe roda os agentes no seu computador, mas o modelo é o que você conectar. Como usar um modelo próprio, o que sai da máquina e o que verificar.',
    audience: 'Para quem quer agentes de longa duração no próprio computador e saber o que fica local e o que um modelo próprio exige.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Avibe',
    targetKeywords: [
      'avibe análise',
      'avibe bot',
      'avibe modelo local',
      'avibe vibey',
      'agent os local-first',
      'avibe privacidade',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      'Mac',
    ],
    leadAnswerBlock: '**Segundo o projeto, o Avibe mantém arquivos e agentes no seu computador, não necessariamente o modelo.** **Um modelo executado por você só funciona se o servidor aceitar o mesmo formato de requisição dos grandes serviços de IA.**',
    quickAnswerTop: {
      pt: {
        question: 'O Avibe funciona com um modelo local?',
        answer: 'Sim, segundo o projeto: adicione seu servidor no Model Hub, desde que ele fale uma API compatível.',
        bullets: [
          'Nenhum modelo vem incluído.',
          'Gratuito sob licença MIT; o provedor do modelo cobra à parte.',
          'O computador precisa ficar ligado para tarefas agendadas.',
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
        label: 'Antes de instalar o Avibe',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Avibe?',
        anchor: 'what-is-avibe',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos e conexão de modelos',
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
            text: 'O Avibe é um ambiente de agentes local-first com um assistente embutido chamado Vibey.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala, conecta um modelo uma vez e pede tarefas pelo app, pelo celular ou por um chat.',
          },
        ],
        items: [
          'Manutenção: a versão estável 3.2.14 saiu em 18 de dezembro de 2026 e o código mudou pela última vez em 25 de dezembro de 2026, então não há alerta de projeto abandonado.',
          'Sistemas: macOS (Apple silicon e Intel), Windows x64 e Linux.',
          'Outros agentes: Claude Code, Codex, OpenCode e Antigravity rodam ao lado do Vibey.',
          'Autor: a organização avibe-bot no GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Lido em 25 de dezembro de 2026; qualidade das respostas e afirmações sobre memória e segurança não foram testadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Avibe',
        content: '**Verifique o que você conecta e o que ainda passa pelo serviço do autor.**',
        items: [
          'Modelo: o [README](https://github.com/avibe-bot/avibe#readme) diz que local-first se refere a arquivos e trabalho, e que um modelo próprio pode ser adicionado se aceitar o formato dos grandes serviços.',
          'A entrada de voz é transcrita via avibe.bot; segundo a [política de privacidade](https://avibe.bot/privacy), no uso pessoal ela roda na Alibaba Cloud em Singapura, após o seu consentimento.',
          'A busca na web usa um serviço Exa gratuito que funciona sem configuração e recebe suas consultas; dá para desligar em Models > Tools.',
          'Os agentes mexem em arquivos reais: comece por uma pasta com backup.',
        ],
        note: 'São declarações do autor; a PromptQuorum não inspecionou o app nem o tráfego.',
      },
      overview: {
        id: 'what-is-avibe',
        title: 'O que é o Avibe?',
        content: [
          '**O Avibe é um app para o seu computador em que um assistente assume tarefas, agenda e presta contas.** O projeto o chama de Agent OS local-first. Ele reúne uma bancada com arquivos, terminal e editor, um gateway de modelos, um cofre de senhas e páginas de resultado compartilháveis.',
          'O código está em [avibe-bot/avibe](https://github.com/avibe-bot/avibe) e o [site oficial](https://avibe.bot) oferece os downloads.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Há instaladores de desktop para Mac e Windows; Linux e servidores usam a linha de comando.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Site',
            'Como obter': '[avibe.bot](https://avibe.bot)',
          },
          {
            'Opção': 'Versão',
            'Como obter': '[Versão 3.2.14](https://github.com/avibe-bot/avibe/releases/tag/v3.2.14)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub](https://github.com/avibe-bot/avibe)',
          },
          {
            'Opção': 'iPhone',
            'Como obter': '[Beta no TestFlight](https://testflight.apple.com/join/HXqwMqeX), iOS 17.4 ou superior',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[Política](https://avibe.bot/privacy)',
          },
        ],
        note: 'O README diz que o app de Mac é autenticado pela Apple e que o instalador de Windows é assinado, mas novo a ponto de o Windows provavelmente exibir um aviso. O app de iPhone apenas se conecta ao Avibe do seu computador.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos e conexão de modelos',
        content: [
          '**Tudo abaixo vem do README e da documentação do projeto.**',
        ],
        items: [
          'O [Model Hub](https://docs.avibe.bot/concepts/model-hub) aceita login do Claude ou do ChatGPT, chaves de API ou a URL base de um serviço compatível auto-hospedado. A documentação avisa que os termos de assinatura da Anthropic cobrem só os apps dela.',
          'Os bots guardam a própria memória, agendam tarefas ou esperam mudanças em segundo plano.',
          'Um cofre entrega senhas e chaves aos comandos sem mostrá-las ao agente.',
          'Servidores MCP e Skills escritas são compartilhados entre todos os agentes.',
          'Entrada de voz e, no macOS, um modo Computer Use opcional que vem desligado.',
          'Mensagens também podem chegar por Slack, Discord, Telegram, WeChat ou Lark.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o projeto, arquivos, chaves e agentes ficam no computador; cada pedido e os trechos relevantes de um arquivo vão ao provedor de modelo escolhido.** A [página local-first](https://docs.avibe.bot/concepts/local-first) lista cada caminho que leva conteúdo.',
          'O acesso remoto é opcional, exige conta no avibe.bot e usa um túnel da Cloudflare. A política informa que os apps não têm analytics nem relatório de erros; o site e os servidores enviam erros ao Sentry.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Verificação de atualizações, downloads e fontes web também contatam servidores externos, segundo a mesma política.',
          },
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
            App: '[OpenClaw](/pt/power-local-llm/openclaw-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Framework de fluxos de agentes',
          },
          {
            App: '[Hermes Agent](/pt/power-local-llm/hermes-agent-review)',
            Plataformas: 'Mac, Linux, Windows',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Agente pessoal com memória',
          },
          {
            App: '[Leon](/pt/power-local-llm/leon-ai-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Framework de assistente aberto',
          },
        ],
        note: 'Confira as condições atuais em cada projeto; nenhum foi testado contra o Avibe.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Preciso de uma conta no avibe.bot?',
            a: 'Não. Segundo o README, o app funciona sem conta; ela serve para acessar pelo celular ou outro computador.',
          },
          {
            q: 'O que acontece se eu fechar a janela?',
            a: 'De acordo com o README, o Avibe continua rodando; o computador precisa ficar ligado.',
          },
          {
            q: 'Preciso do Claude Code ou do Codex?',
            a: 'Não. O Vibey é embutido e os agentes de código são opcionais.',
          },
          {
            q: 'Como desinstalo?',
            a: 'O app de desktop tem opção de desinstalação e mantém os dados em ~/.avibe até você apagá-los.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Avibe serve para quem já paga um plano de modelo e quer agentes que continuem trabalhando no próprio computador. Para uso totalmente offline, confirme antes a compatibilidade do seu servidor de modelos e desligue os serviços externos.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Avibe](https://avibe.bot) — site oficial e downloads',
          '[Avibe README](https://github.com/avibe-bot/avibe#readme) — instalação, recursos e perguntas',
          '[Model Hub](https://docs.avibe.bot/concepts/model-hub) — conexão de provedores',
          '[Local-first architecture](https://docs.avibe.bot/concepts/local-first) — o que sai da máquina',
          '[Avibe privacy policy](https://avibe.bot/privacy) — tratamento de dados',
          '[Release v3.2.14](https://github.com/avibe-bot/avibe/releases/tag/v3.2.14) — última versão estável',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[OpenClaw Review](/pt/power-local-llm/openclaw-review) — um framework de orquestração de agentes.',
          '[Hermes Agent Review](/pt/power-local-llm/hermes-agent-review) — um agente pessoal com memória.',
          '[Leon AI Review](/pt/power-local-llm/leon-ai-review) — um assistente de código aberto.',
          '[Diretório de apps de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    heroImage: '/images/avibe-review-hero-ar.webp',
    title: 'Avibe: مبدأ «المحلي أولًا» لا يعني بالضرورة نموذجًا محليًا',
    seoTitle: 'Avibe: مبدأ «المحلي أولًا» لا يعني بالضرورة نموذجًا محليًا',
    intro: 'Avibe مساحة عمل مجانية برخصة MIT لسطح المكتب وسطر الأوامر، يعمل فيها وكلاء الذكاء الاصطناعي على ملفاتك في حاسوبك. تستند هذه المراجعة إلى الموقع الرسمي وملف README والتوثيق وسياسة الخصوصية، وقد اطّلعنا عليها في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum برنامج Avibe ولم تختبره.',
    metaDescription: 'يشغّل Avibe وكلاءه على حاسوبك، أما النموذج فهو ما توصله أنت. كيف تستخدم نموذجك الخاص، وما الذي يغادر جهازك، وما الذي تتحقق منه قبل التثبيت.',
    twitterDescription: 'يشغّل Avibe وكلاءه على حاسوبك، أما النموذج فهو ما توصله أنت. كيف تستخدم نموذجك الخاص، وما الذي يغادر جهازك، وما الذي تتحقق منه قبل التثبيت.',
    audience: 'لمن يريد وكلاء يعملون لفترات طويلة على جهازه ويريد معرفة ما يبقى محليًا وما يتطلبه النموذج الخاص.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Avibe',
    targetKeywords: [
      'مراجعة avibe',
      'avibe bot',
      'avibe نموذج محلي',
      'avibe vibey',
      'وكلاء محليون أولا',
      'خصوصية avibe',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      'Mac',
    ],
    leadAnswerBlock: '**بحسب المشروع، يُبقي Avibe ملفاتك ووكلاءك على حاسوبك، لا النموذج بالضرورة.** **لا يعمل النموذج الذي تشغّله بنفسك إلا إذا قبل خادمه صيغة الطلبات نفسها التي تقبلها خدمات الذكاء الاصطناعي الكبرى.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Avibe مع نموذج محلي؟',
        answer: 'نعم بحسب المشروع: تضيف خادمك في Model Hub بشرط أن يدعم واجهة برمجية متوافقة.',
        bullets: [
          'لا يأتي معه أي نموذج.',
          'مجاني برخصة MIT، ويحاسبك مزوّد النموذج على حدة.',
          'يجب أن يبقى الحاسوب مشغّلًا للمهام المجدولة.',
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
        label: 'قبل تثبيت Avibe',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Avibe؟',
        anchor: 'what-is-avibe',
      },
      {
        label: 'طرق الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'الميزات وربط النماذج',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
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
            text: 'Avibe بيئة وكلاء «محلية أولًا» مع مساعد مدمج اسمه Vibey.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّته وتوصل نموذجًا مرة واحدة ثم تطلب المهام من التطبيق أو الهاتف أو خدمة محادثة.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار المستقر 3.2.14 في 18 ديسمبر 2026 وآخر تغيير في الشيفرة في 25 ديسمبر 2026، فلا ينطبق تحذير المشروع المهمل.',
          'الأنظمة: macOS (Apple silicon وIntel) وWindows x64 وLinux.',
          'وكلاء آخرون: يمكن تشغيل Claude Code وCodex وOpenCode وAntigravity إلى جانب Vibey.',
          'المطوّر: منظمة avibe-bot على GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'اطّلعنا على المصادر في 25 ديسمبر 2026؛ لم نختبر جودة الإجابات ولا ادعاءات الذاكرة والأمان.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Avibe',
        content: '**تحقّق مما توصله وما يمر عبر خدمة المطوّر.**',
        items: [
          'النموذج: يقول ملف [README](https://github.com/avibe-bot/avibe#readme) إن «المحلي أولًا» يخص ملفاتك وعملك، وإنه يمكن إضافة نموذج خاص إذا قبل صيغة طلبات الخدمات الكبرى.',
          'يُحوَّل الصوت إلى نص عبر avibe.bot، وتذكر [سياسة الخصوصية](https://avibe.bot/privacy) أن ذلك في الاستخدام الشخصي يجري على Alibaba Cloud في سنغافورة بعد موافقتك.',
          'يستخدم البحث على الويب خدمة Exa مجانية تعمل دون إعداد وتتلقى استعلاماتك، ويمكن إيقافها من Models > Tools.',
          'يتصرف الوكلاء في ملفات حقيقية، فابدأ بمجلد لديك نسخة احتياطية منه.',
        ],
        note: 'هذه تصريحات المطوّر؛ لم تفحص PromptQuorum التطبيق ولا حركة بياناته.',
      },
      overview: {
        id: 'what-is-avibe',
        title: 'ما هو Avibe؟',
        content: [
          '**Avibe تطبيق لحاسوبك يتولى فيه مساعدٌ المهام ويجدولها ويعود بالنتيجة.** يصفه المشروع بأنه Agent OS محلي أولًا. ويضم مساحة عمل بملفات وطرفية ومحرر، وبوابة نماذج، وخزنة كلمات مرور، وصفحات نتائج قابلة للمشاركة.',
          'الشيفرة في [avibe-bot/avibe](https://github.com/avibe-bot/avibe)، والتنزيلات في [الموقع الرسمي](https://avibe.bot).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول عليه',
        content: [
          '**مثبّتات لسطح المكتب على Mac وWindows، وسطر أوامر لأنظمة Linux والخوادم.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[avibe.bot](https://avibe.bot)',
          },
          {
            'الخيار': 'الإصدار',
            'طريقة الحصول': '[الإصدار 3.2.14](https://github.com/avibe-bot/avibe/releases/tag/v3.2.14)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[GitHub](https://github.com/avibe-bot/avibe)',
          },
          {
            'الخيار': 'iPhone',
            'طريقة الحصول': '[نسخة TestFlight التجريبية](https://testflight.apple.com/join/HXqwMqeX)، iOS 17.4 أو أحدث',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول': '[السياسة](https://avibe.bot/privacy)',
          },
        ],
        note: 'يذكر README أن تطبيق Mac موثّق من Apple وأن مثبّت Windows موقّع لكنه جديد بحيث يُرجَّح أن يعرض Windows تحذيرًا. ولا يفعل تطبيق iPhone سوى الاتصال بـ Avibe على حاسوبك.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات وربط النماذج',
        content: [
          '**كل ما يلي من README وتوثيق المشروع.**',
        ],
        items: [
          'يقبل [Model Hub](https://docs.avibe.bot/concepts/model-hub) تسجيل الدخول إلى Claude أو ChatGPT، أو مفاتيح API، أو العنوان الأساسي لخدمة متوافقة مستضافة ذاتيًا. ويشير التوثيق إلى أن شروط اشتراك Anthropic تغطي تطبيقاتها وحدها.',
          'تحتفظ البوتات بذاكرتها وتجدول المهام أو تنتظر حدوث تغيير في الخلفية.',
          'تمرّر الخزنة كلمات المرور والمفاتيح إلى الأوامر دون أن يراها الوكيل.',
          'خوادم MCP والمهارات المكتوبة مشتركة بين جميع الوكلاء.',
          'إدخال صوتي، وعلى macOS وضع Computer Use اختياري يبقى متوقفًا حتى تفعّله.',
          'يمكن المراسلة أيضًا عبر Slack أو Discord أو Telegram أو WeChat أو Lark.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب المشروع، تبقى ملفاتك ومفاتيحك ووكلاؤك على الحاسوب، بينما يذهب كل طلب والأجزاء المعنية من الملف إلى مزوّد النموذج الذي اخترته.** تعدّد [صفحة «المحلي أولًا»](https://docs.avibe.bot/concepts/local-first) كل مسار ينقل محتوى.',
          'الوصول عن بُعد اختياري ويتطلب حسابًا في avibe.bot ويمر عبر نفق Cloudflare. وتقول سياسة الخصوصية إن التطبيقات لا تتضمن تحليلات ولا تقارير أخطاء، وإن الموقع والخوادم ترسل الأخطاء إلى Sentry.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'وتتصل عمليات فحص التحديثات والتنزيلات وخطوط الويب بخوادم خارجية أيضًا بحسب السياسة نفسها.',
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
            'التطبيق': '[OpenClaw](/ar/power-local-llm/openclaw-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'إطار لسير عمل الوكلاء',
          },
          {
            'التطبيق': '[Hermes Agent](/ar/power-local-llm/hermes-agent-review)',
            'المنصات': 'Mac وLinux وWindows',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'وكيل شخصي بذاكرة دائمة',
          },
          {
            'التطبيق': '[Leon](/ar/power-local-llm/leon-ai-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'إطار مساعد مفتوح المصدر',
          },
        ],
        note: 'راجع الشروط الحالية لدى كل مشروع؛ لم نختبر أيًا منها مقابل Avibe.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل أحتاج إلى حساب في avibe.bot؟',
            a: 'لا. يقول README إن التطبيق يعمل دون حساب؛ والحساب للوصول من هاتف أو حاسوب آخر.',
          },
          {
            q: 'ماذا يحدث إذا أغلقت النافذة؟',
            a: 'يستمر Avibe بحسب README، لكن يجب أن يبقى الحاسوب مشغّلًا.',
          },
          {
            q: 'هل أحتاج إلى Claude Code أو Codex؟',
            a: 'لا. Vibey مدمج ووكلاء البرمجة اختياريون.',
          },
          {
            q: 'كيف أزيله؟',
            a: 'يتضمن تطبيق سطح المكتب أمر إزالة، وتبقى البيانات في ~/.avibe حتى تحذفها.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Avibe من يدفع أصلًا مقابل خطة نموذج ويريد وكلاء يواصلون العمل على حاسوبه. أما من يحتاج إلى العمل دون اتصال تمامًا فليتأكد أولًا من توافق خادم النماذج وليوقف الخدمات الخارجية.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Avibe](https://avibe.bot) — الموقع الرسمي والتنزيلات',
          '[Avibe README](https://github.com/avibe-bot/avibe#readme) — الإعداد والميزات والأسئلة',
          '[Model Hub](https://docs.avibe.bot/concepts/model-hub) — ربط المزوّدين',
          '[Local-first architecture](https://docs.avibe.bot/concepts/local-first) — ما يغادر الجهاز',
          '[Avibe privacy policy](https://avibe.bot/privacy) — معالجة البيانات',
          '[Release v3.2.14](https://github.com/avibe-bot/avibe/releases/tag/v3.2.14) — آخر إصدار مستقر',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[OpenClaw Review](/ar/power-local-llm/openclaw-review) — إطار لتنسيق الوكلاء.',
          '[Hermes Agent Review](/ar/power-local-llm/hermes-agent-review) — وكيل شخصي بذاكرة.',
          '[Leon AI Review](/ar/power-local-llm/leon-ai-review) — مساعد مفتوح المصدر.',
          '[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    heroImage: '/images/avibe-review-hero-zh.webp',
    title: 'Avibe 评测：本地优先并不意味着模型也在本地运行',
    seoTitle: 'Avibe 评测：本地优先并不意味着模型也在本地运行',
    intro: 'Avibe 是一款免费、采用 MIT 许可的工作区（桌面版与命令行版），AI 智能体在你自己的电脑上处理你的文件。本评测依据 2026年12月25日查阅的官网、README、文档和隐私政策；PromptQuorum 未安装或测试过 Avibe。',
    metaDescription: 'Avibe 的智能体在你自己的电脑上运行，模型则由你接入。本文说明自建模型需要什么条件、哪些内容会离开电脑，以及安装前应当逐项核对的几个要点与注意事项。',
    twitterDescription: 'Avibe 的智能体在你自己的电脑上运行，模型则由你接入。本文说明自建模型需要什么条件、哪些内容会离开电脑，以及安装前应当逐项核对的几个要点与注意事项。',
    audience: '适合想在自己电脑上长期运行智能体、想弄清哪些留在本地以及自建模型有何要求的读者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Avibe 评测',
    targetKeywords: [
      'avibe 评测',
      'avibe bot',
      'avibe 本地模型',
      'avibe vibey',
      '本地优先 智能体',
      'avibe 隐私',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      'Mac',
    ],
    leadAnswerBlock: '**按项目方说明，Avibe 留在你电脑上的是文件和智能体，未必是模型。** **自己运行的模型，只有当其服务器接受与主流 AI 服务相同的请求格式时才能接入。**',
    quickAnswerTop: {
      zh: {
        question: 'Avibe 能用本地模型吗？',
        answer: '项目方称可以：在 Model Hub 中添加你自己的服务器，前提是接口兼容。',
        bullets: [
          '不附带任何模型。',
          '免费、MIT 许可；模型服务商另行收费。',
          '定时任务需要电脑保持开机。',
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
        label: '安装 Avibe 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Avibe 是什么？',
        anchor: 'what-is-avibe',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '功能与模型接入',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '同类工具与替代方案',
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
            text: 'Avibe 是一个本地优先的智能体工作区，内置名为 Vibey 的助手。',
          },
          {
            type: 'plain-terms',
            text: '装到电脑上，接入一次模型，然后从应用、手机或聊天软件派发任务。',
          },
        ],
        items: [
          '维护情况：稳定版 3.2.14 于 2026年12月18日发布，代码最近一次改动为 2026年12月25日，因此不适用“项目停更”提醒。',
          '系统：macOS（Apple 芯片与 Intel）、Windows x64 和 Linux。',
          '其他智能体：Claude Code、Codex、OpenCode、Antigravity 可与 Vibey 并行。',
          '作者：GitHub 组织 avibe-bot。',
        ],
        callouts: [
          {
            type: 'note',
            text: '资料查阅于 2026年12月25日；回答质量、记忆与安全方面的说法未经测试。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Avibe 之前',
        content: '**先核对你要接入什么，以及哪些内容仍经过开发方的服务。**',
        items: [
          '模型：[README](https://github.com/avibe-bot/avibe/blob/master/README_ZH.md)说明“本地优先”指文件和工作留在本机；自建模型需接受主流服务的请求格式才能添加。',
          '语音输入经 avibe.bot 转写；[隐私政策](https://avibe.bot/privacy?lang=zh)称个人使用时在征得同意后由新加坡的阿里云处理。',
          '网页搜索默认使用无需设置的免费 Exa 服务，会收到你的查询词；可在 Models > Tools 中关闭。',
          '智能体操作的是真实文件，请先在已备份的文件夹中试用。',
        ],
        note: '以上为开发方说明；PromptQuorum 未检查应用及其网络流量。',
      },
      overview: {
        id: 'what-is-avibe',
        title: 'Avibe 是什么？',
        content: [
          '**Avibe 是一款电脑应用，助手在其中接任务、排定时间并汇报结果。** 项目方称之为本地优先的 Agent OS。它包含带文件、终端和编辑器的工作台、模型网关、密码保险库和可分享的结果页面。',
          '源代码在 [avibe-bot/avibe](https://github.com/avibe-bot/avibe)，下载见[官网](https://avibe.bot/?lang=zh)。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Mac 和 Windows 提供桌面安装包；Linux 和服务器使用命令行安装。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': '官网',
            '获取方式': '[avibe.bot](https://avibe.bot/?lang=zh)',
          },
          {
            '项目': '版本',
            '获取方式': '[3.2.14 版](https://github.com/avibe-bot/avibe/releases/tag/v3.2.14)',
          },
          {
            '项目': '源代码',
            '获取方式': '[GitHub](https://github.com/avibe-bot/avibe)',
          },
          {
            '项目': 'iPhone',
            '获取方式': '[TestFlight 测试版](https://testflight.apple.com/join/HXqwMqeX)，需 iOS 17.4 及以上',
          },
          {
            '项目': '隐私政策',
            '获取方式': '[政策](https://avibe.bot/privacy?lang=zh)',
          },
        ],
        note: 'README 称 Mac 版已通过 Apple 公证，Windows 安装包已签名但发布时间短，可能出现系统警告。iPhone 应用只能连接你电脑上的 Avibe。',
      },
      features: {
        id: 'key-features',
        title: '功能与模型接入',
        content: [
          '**以下内容来自项目的 README 和文档。**',
        ],
        items: [
          '[Model Hub](https://docs.avibe.bot/zh/concepts/model-hub) 支持 Claude 或 ChatGPT 账号登录、API 密钥，或自建兼容服务的基础地址。文档注明 Anthropic 的订阅条款仅涵盖其自家应用。',
          '机器人拥有各自的记忆，可定时执行任务或在后台等待变化。',
          '保险库把密码和密钥交给命令使用，而不让智能体看到。',
          'MCP 服务器和书面的 Skills 可供所有智能体共用。',
          '支持语音输入；macOS 上另有默认关闭的 Computer Use 模式。',
          '也可通过 Slack、Discord、Telegram、微信或飞书发消息。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**按项目方说明，文件、密钥和智能体留在电脑上，但每次请求及相关文件内容会发给你选择的模型服务商。** [本地优先说明](https://docs.avibe.bot/zh/concepts/local-first)列出了所有传输内容的路径。',
          '远程访问是可选项，需要 avibe.bot 账号并通过 Cloudflare Tunnel。隐私政策称应用不含分析或错误上报；网站和服务器会把错误报告发给 Sentry。',
        ],
        callouts: [
          {
            type: 'note',
            text: '同一政策还说明，检查更新、下载和网页字体也会连接外部服务器。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类工具与替代方案',
        columns: [
          '应用',
          '平台',
          '价格/许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[OpenClaw](/zh/power-local-llm/openclaw-review)',
            '平台': 'Mac、Windows、Linux',
            '价格/许可': '免费 / MIT',
            '主要区别': '智能体流程编排框架',
          },
          {
            '应用': '[Hermes Agent](/zh/power-local-llm/hermes-agent-review)',
            '平台': 'Mac、Linux、Windows',
            '价格/许可': '免费 / MIT',
            '主要区别': '带长期记忆的个人智能体',
          },
          {
            '应用': '[Leon](/zh/power-local-llm/leon-ai-review)',
            '平台': 'Mac、Windows、Linux',
            '价格/许可': '免费 / MIT',
            '主要区别': '开源助手框架',
          },
        ],
        note: '请到各项目核对最新条款；未与 Avibe 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '需要注册 avibe.bot 账号吗？',
            a: '不需要。README 称在本机无账号即可使用；账号用于从手机或其他电脑访问。',
          },
          {
            q: '关闭窗口后会怎样？',
            a: 'README 称 Avibe 会继续运行，但电脑需保持开机。',
          },
          {
            q: '必须安装 Claude Code 或 Codex 吗？',
            a: '不必。Vibey 已内置，编程智能体为可选项。',
          },
          {
            q: '如何卸载？',
            a: '桌面版带有卸载功能，~/.avibe 中的数据会保留到你删除为止。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Avibe 适合已经订阅模型服务、希望智能体在自己电脑上持续干活的人。若要求完全离线，请先确认模型服务器兼容，并关闭外部服务。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Avibe](https://avibe.bot/?lang=zh) — 官网与下载',
          '[Avibe README](https://github.com/avibe-bot/avibe/blob/master/README_ZH.md) — 安装、功能与常见问题',
          '[Model Hub](https://docs.avibe.bot/zh/concepts/model-hub) — 服务商接入',
          '[Local-first architecture](https://docs.avibe.bot/zh/concepts/local-first) — 哪些内容离开电脑',
          '[Avibe privacy policy](https://avibe.bot/privacy?lang=zh) — 数据处理方式',
          '[Release v3.2.14](https://github.com/avibe-bot/avibe/releases/tag/v3.2.14) — 最新稳定版',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[OpenClaw Review](/zh/power-local-llm/openclaw-review) — 智能体编排框架。',
          '[Hermes Agent Review](/zh/power-local-llm/hermes-agent-review) — 带记忆的个人智能体。',
          '[Leon AI Review](/zh/power-local-llm/leon-ai-review) — 开源助手。',
          '[本地 AI 应用目录](/zh/directory) — 本地 AI 工具完整目录。',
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
    heroImage: '/images/avibe-review-hero-ko.webp',
    title: 'Avibe 리뷰: 로컬 우선이 로컬 모델은 아닙니다',
    seoTitle: 'Avibe 리뷰: 로컬 우선이 로컬 모델은 아닙니다',
    intro: 'Avibe는 AI 에이전트가 내 컴퓨터의 파일로 작업하는 MIT 라이선스 무료 작업 공간입니다(데스크톱·명령줄). 이 리뷰는 2026년 12월 25일에 확인한 공식 사이트, README, 문서, 개인정보 처리방침을 바탕으로 합니다. PromptQuorum은 Avibe를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Avibe의 에이전트는 내 컴퓨터에서 실행되지만 모델은 직접 연결한 것입니다. 자체 모델의 조건, 컴퓨터 밖으로 나가는 정보, 설치 전 확인할 점을 정리했습니다.',
    twitterDescription: 'Avibe의 에이전트는 내 컴퓨터에서 실행되지만 모델은 직접 연결한 것입니다. 자체 모델의 조건, 컴퓨터 밖으로 나가는 정보, 설치 전 확인할 점을 정리했습니다.',
    audience: '내 컴퓨터에서 계속 도는 에이전트를 원하고, 무엇이 로컬에 남는지와 자체 모델 조건을 알고 싶은 분.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Avibe 리뷰',
    targetKeywords: [
      'avibe 리뷰',
      'avibe bot',
      'avibe 로컬 모델',
      'avibe vibey',
      '로컬 우선 에이전트',
      'avibe 개인정보',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
      'Mac',
    ],
    leadAnswerBlock: '**프로젝트 설명에 따르면 Avibe가 내 컴퓨터에 두는 것은 파일과 에이전트이며, 모델까지는 아닐 수 있습니다.** **직접 운영하는 모델은 서버가 주요 AI 서비스와 같은 요청 형식을 받아야 연결됩니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Avibe는 로컬 모델로 쓸 수 있습니까?',
        answer: '프로젝트에 따르면 가능합니다. 호환 API를 제공하는 자체 서버를 Model Hub에 추가합니다.',
        bullets: [
          '모델은 포함되어 있지 않습니다.',
          'MIT 라이선스 무료이며 모델 제공사 요금은 별도입니다.',
          '예약 작업을 위해 컴퓨터가 켜져 있어야 합니다.',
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
        label: 'Avibe를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Avibe란?',
        anchor: 'what-is-avibe',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '기능과 모델 연결',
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
            text: 'Avibe는 Vibey라는 내장 도우미가 있는 로컬 우선 에이전트 작업 공간입니다.',
          },
          {
            type: 'plain-terms',
            text: '컴퓨터에 설치해 모델을 한 번 연결한 뒤, 앱이나 휴대전화, 채팅에서 일을 맡깁니다.',
          },
        ],
        items: [
          '유지보수: 안정판 3.2.14는 2026년 12월 18일 출시, 코드의 마지막 변경은 2026년 12월 25일이라 방치 프로젝트 경고 대상이 아닙니다.',
          '지원: macOS(Apple Silicon·Intel), Windows x64, Linux.',
          '다른 에이전트: Claude Code, Codex, OpenCode, Antigravity를 Vibey와 함께 쓸 수 있습니다.',
          '개발: GitHub 조직 avibe-bot.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일 확인. 답변 품질과 기억·보안 관련 주장은 시험하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avibe를 설치하기 전에',
        content: '**무엇을 연결하는지, 개발사 서비스를 거치는 것이 무엇인지 확인하십시오.**',
        items: [
          '모델: [README](https://github.com/avibe-bot/avibe#readme)는 로컬 우선이 파일과 작업을 뜻하며, 주요 서비스의 요청 형식을 받는 자체 모델은 추가할 수 있다고 설명합니다.',
          '음성 입력은 avibe.bot을 통해 받아쓰기됩니다. [개인정보 처리방침](https://avibe.bot/privacy)에 따르면 개인 사용 시 동의 후 싱가포르의 Alibaba Cloud에서 처리됩니다.',
          '웹 검색은 설정 없이 동작하는 무료 Exa 서비스에 검색어를 보냅니다. Models > Tools에서 끌 수 있습니다.',
          '에이전트는 실제 파일을 다루므로 백업해 둔 폴더로 시작하십시오.',
        ],
        note: '모두 개발사의 설명이며, PromptQuorum은 앱과 통신을 분석하지 않았습니다.',
      },
      overview: {
        id: 'what-is-avibe',
        title: 'Avibe란?',
        content: [
          '**Avibe는 도우미가 일을 맡아 예약하고 결과를 알려 주는 컴퓨터용 앱입니다.** 프로젝트는 이를 로컬 우선 Agent OS라고 부릅니다. 파일·터미널·편집기가 있는 작업 화면, 모델 게이트웨이, 비밀번호 보관함, 공유 가능한 결과 페이지를 갖췄습니다.',
          '소스 코드는 [avibe-bot/avibe](https://github.com/avibe-bot/avibe), 다운로드는 [공식 사이트](https://avibe.bot)에 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Mac과 Windows는 데스크톱 설치 파일, Linux와 서버는 명령줄로 설치합니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '받는 방법': '[avibe.bot](https://avibe.bot)',
          },
          {
            '항목': '릴리스',
            '받는 방법': '[버전 3.2.14](https://github.com/avibe-bot/avibe/releases/tag/v3.2.14)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[GitHub](https://github.com/avibe-bot/avibe)',
          },
          {
            '항목': 'iPhone',
            '받는 방법': '[TestFlight 베타](https://testflight.apple.com/join/HXqwMqeX), iOS 17.4 이상',
          },
          {
            '항목': '개인정보',
            '받는 방법': '[처리방침](https://avibe.bot/privacy)',
          },
        ],
        note: 'README에 따르면 Mac 앱은 Apple 공증을 받았고 Windows 설치 파일은 서명되었지만 출시 초기라 경고가 뜰 수 있습니다. iPhone 앱은 내 컴퓨터의 Avibe에 접속하는 용도입니다.',
      },
      features: {
        id: 'key-features',
        title: '기능과 모델 연결',
        content: [
          '**아래 내용은 README와 문서를 따른 것입니다.**',
        ],
        items: [
          '[Model Hub](https://docs.avibe.bot/concepts/model-hub)는 Claude나 ChatGPT 로그인, API 키, 자체 호스팅 호환 서비스의 기본 URL을 받습니다. 문서는 Anthropic 구독 약관이 자사 앱에만 적용된다고 알립니다.',
          '봇은 각자의 기억을 유지하고 작업을 예약하거나 변화를 백그라운드에서 기다립니다.',
          '보관함은 비밀번호와 키를 에이전트에게 보여 주지 않고 명령에 전달합니다.',
          'MCP 서버와 작성해 둔 Skills는 모든 에이전트가 함께 씁니다.',
          '음성 입력을 지원하며, macOS에는 기본적으로 꺼진 Computer Use 모드가 있습니다.',
          'Slack, Discord, Telegram, WeChat, Lark로도 메시지를 보낼 수 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**프로젝트 설명에 따르면 파일, 키, 에이전트는 컴퓨터에 남지만 요청과 관련 파일 내용은 선택한 모델 제공사로 전송됩니다.** 내용이 오가는 모든 경로는 [로컬 우선 설명](https://docs.avibe.bot/concepts/local-first)에 정리되어 있습니다.',
          '원격 접속은 선택 사항으로 avibe.bot 계정과 Cloudflare Tunnel을 사용합니다. 처리방침에 따르면 앱에는 분석이나 오류 보고가 없고, 웹사이트와 서버는 Sentry로 오류를 보냅니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '같은 방침에 따르면 업데이트 확인, 다운로드, 웹 글꼴도 외부 서버에 접속합니다.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[OpenClaw](/ko/power-local-llm/openclaw-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '에이전트 흐름 프레임워크',
          },
          {
            '앱': '[Hermes Agent](/ko/power-local-llm/hermes-agent-review)',
            '플랫폼': 'Mac, Linux, Windows',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '기억을 지닌 개인 에이전트',
          },
          {
            '앱': '[Leon](/ko/power-local-llm/leon-ai-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '오픈 소스 도우미 프레임워크',
          },
        ],
        note: '최신 조건은 각 프로젝트에서 확인하십시오. Avibe와 비교 시험하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'avibe.bot 계정이 필요합니까?',
            a: '아닙니다. README에 따르면 계정 없이 컴퓨터에서 동작하며, 계정은 휴대전화나 다른 컴퓨터에서 접속할 때 씁니다.',
          },
          {
            q: '창을 닫으면 어떻게 됩니까?',
            a: 'README에 따르면 Avibe는 계속 실행됩니다. 컴퓨터는 켜 두어야 합니다.',
          },
          {
            q: 'Claude Code나 Codex가 필요합니까?',
            a: '아닙니다. Vibey가 내장되어 있고 코딩 에이전트는 선택 사항입니다.',
          },
          {
            q: '어떻게 삭제합니까?',
            a: '데스크톱 앱에 제거 기능이 있으며, ~/.avibe의 데이터는 직접 지우기 전까지 남습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: '이미 모델 요금제를 쓰면서 내 컴퓨터에서 계속 일하는 에이전트를 원하는 분에게 맞습니다. 완전한 오프라인이 필요하면 먼저 모델 서버의 호환성을 확인하고 외부 서비스를 끄십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Avibe](https://avibe.bot) — 공식 사이트와 다운로드',
          '[Avibe README](https://github.com/avibe-bot/avibe#readme) — 설치, 기능, FAQ',
          '[Model Hub](https://docs.avibe.bot/concepts/model-hub) — 제공사 연결',
          '[Local-first architecture](https://docs.avibe.bot/concepts/local-first) — 컴퓨터 밖으로 나가는 것',
          '[Avibe privacy policy](https://avibe.bot/privacy) — 데이터 처리',
          '[Release v3.2.14](https://github.com/avibe-bot/avibe/releases/tag/v3.2.14) — 최신 안정판',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[OpenClaw Review](/ko/power-local-llm/openclaw-review) — 에이전트 오케스트레이션 프레임워크.',
          '[Hermes Agent Review](/ko/power-local-llm/hermes-agent-review) — 기억을 지닌 개인 에이전트.',
          '[Leon AI Review](/ko/power-local-llm/leon-ai-review) — 오픈 소스 도우미.',
          '[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
