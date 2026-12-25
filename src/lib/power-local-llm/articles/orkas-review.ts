// Orkas Review. Slug: orkas-review. Sources read 2026-12-25, no hands-on testing: GitHub README and releases (app 3.5.1, tag v2026.12.25), orkas.ai home, security, pricing, privacy (updated 2026-10-13), terms, issue #174.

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
    originalSource: 'https://orkas.ai',
    nugget: {
      angle: 'Installer needs a sign-in',
      fact: 'The packaged desktop app asks you to sign in on first launch; only the source build has no account layer.',
      sourceUrl: 'https://github.com/Orkas-AI/Orkas#readme',
      readDate: '2026-12-25',
    },
    title: 'Orkas Review: The Installer Needs a Sign-In, Source Does Not',
    seoTitle: 'Orkas Review: The Installer Needs a Sign-In to Start',
    intro: '[Orkas](https://orkas.ai) is an MIT-licensed desktop app in which a “Commander” agent splits a goal into to-dos and hands them to specialist agents. The latest release, app version 3.5.1, is dated 25 December 2026. This review rests on the project’s website, policies and repository, read on 25 December 2026; PromptQuorum has not installed or tested Orkas.',
    metaDescription: 'Orkas review: open-source multi-agent desktop app. The ready-made installer asks you to sign in; only the source build runs without an account.',
    twitterDescription: 'Orkas runs a team of AI agents on your desktop. What needs an account, what stays local and what goes to Orkas servers.',
    audience: 'People considering an agent app who want to know what works without an account, what runs locally and what it costs.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'orkas review',
    targetKeywords: [
      'orkas review',
      'orkas ai agents',
      'orkas app',
      'local multi-agent desktop app',
      'open source claude cowork alternative',
      'orkas local model',
      'orkas pricing',
    ],
    current_models_mentioned: [
      'Claude',
      'GPT',
      'Gemini',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Apple Silicon',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**The Orkas installer for macOS and Windows asks you to sign in on first launch, according to the project’s own README; the build you run from source has no account.** **Orkas is an agent organizer, not a model: it needs the built-in cloud model, your own provider key or a local endpoint.**',
    quickAnswerTop: {
      en: {
        question: 'Can Orkas run fully offline?',
        answer: 'According to the project, yes, but only the source build with a local OpenAI-compatible or Anthropic-compatible model endpoint. The packaged app needs a sign-in, and cloud models need a network connection.',
        bullets: [
          'Free plan with starter credits; paid plans exist.',
          'Installers for macOS 12+ and Windows 10+; Linux runs from source only.',
          'Conversations and files stay on your disk by default.',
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
        label: 'Before You Install Orkas',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Orkas?',
        anchor: 'what-is-orkas',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features Stated by the Project',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Limits and What We Did Not Verify',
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
            text: 'Orkas is a desktop app that coordinates several AI agents, including command-line agents you already have, to finish multi-step work.',
          },
          {
            type: 'plain-terms',
            text: 'You describe a goal, one agent plans it, and other agents do the parts on your computer. The thinking happens in whichever AI model you connect.',
          },
        ],
        items: [
          'Maintenance: version 3.5.1 was released on 25 December 2026.',
          'Licence: MIT for the public code.',
          'Account: required by the installer, not by the source build.',
          'Money: free plan; US prices listed from $5.99 a month.',
          'Permissions: the default mode asks before sensitive local operations; one mode does not.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the project’s website, policies and repository. PromptQuorum has not installed or tested Orkas, so the quality of the agents’ work is not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Orkas',
        content: '**Check the account requirement, the permission mode and where your model calls go before giving Orkas real files.**',
        items: [
          'Account: per the [README](https://github.com/Orkas-AI/Orkas#readme), the packaged app asks you to sign in at first launch, and the source build has no account layer.',
          'Permissions: the [security page](https://orkas.ai/security/) lists three local-access modes; the default, an all-files approval mode, asks before sensitive file or shell operations, while “all-files auto” does not.',
          'Model route: with your own key, calls go straight to your provider; the built-in Orkas model and other managed features send content to Orkas servers and upstream providers, per the [privacy policy](https://orkas.ai/views/legal/privacy.html).',
          'A user report: an [open issue](https://github.com/Orkas-AI/Orkas/issues/174) says version 1.9.5 with a local Qwen3 8B model reported approvals and finished steps that the user could not verify. Check an agent’s claims against the files.',
          'Alternatives: [AionUi](/power-local-llm/aionui-review), [Eigent](/power-local-llm/eigent-review) or [OpenWork](/power-local-llm/openwork-review).',
        ],
        note: 'The issue is one user’s account and not a confirmed defect. The maintainers replied that they would evaluate it. This is not legal advice.',
      },
      overview: {
        id: 'what-is-orkas',
        title: 'What Is Orkas?',
        content: [
          '**Orkas is an open-source multi-agent desktop app: a Commander plans the work and dispatches 16 built-in specialists for research, content, code, office files and e-commerce.** It can also drive Claude Code, Codex, OpenCode, OpenClaw and Hermes-Agent as local sessions when you have them installed.',
          'The code is at [Orkas-AI/Orkas](https://github.com/Orkas-AI/Orkas). Per the [README](https://github.com/Orkas-AI/Orkas#readme), shared projects, cloud sync and web-app publishing exist only in the packaged app, not in the open-source build.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Orkas has installers for macOS and Windows; Linux users run it from source.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Installer (recommended by the project)',
            'How to get it': '[Download](https://orkas.ai/download/), macOS 12+ (Apple Silicon and Intel) and Windows 10+',
          },
          {
            Option: 'Release files',
            'How to get it': '[GitHub releases](https://github.com/Orkas-AI/Orkas/releases/latest)',
          },
          {
            Option: 'From source',
            'How to get it': 'Node 22.12+; macOS, Windows or Linux with glibc 2.34+, per the [README](https://github.com/Orkas-AI/Orkas#readme)',
          },
          {
            Option: 'Website',
            'How to get it': '[orkas.ai](https://orkas.ai)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[Orkas privacy policy](https://orkas.ai/views/legal/privacy.html)',
          },
          {
            Option: 'Price',
            'How to get it': 'Free; Lite $5.99, Pro $16.99, Max $29.99 a month on the [pricing page](https://orkas.ai/pricing/)',
          },
        ],
        note: 'Prices are Orkas’s own US-dollar subscription prices. Providers you connect with your own key bill you separately. The installers are about 411 to 520 MB.',
      },
      features: {
        id: 'key-features',
        title: 'Features Stated by the Project',
        content: [
          '**Features as the project describes them; none was tested here.**',
        ],
        items: [
          '**Projects and to-dos** with shared goals, memory and files; “Auto-advance” lets the team take the next item.',
          '**Scheduled automations** that run hourly to monthly while your computer is awake.',
          '**Local document library** with answers that cite source passages.',
          '**Connectors** such as Gmail, Google Drive, Notion and Slack; by default Orkas asks before it sends, posts or deletes.',
          '**Local models** such as Ollama or LM Studio through a custom compatible endpoint.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The privacy policy, last updated 13 October 2026, says tasks, files and agent settings are kept on your device by default.** Content reaches Orkas servers if you choose Orkas-managed models, search, media or connectors, or turn on sync. Page views and some in-app events are collected as anonymous statistics, and the policy says your content is not used to train models.',
          'The terms name the law of the People’s Republic of China and courts at the registered address of the operating entity in mainland China. The [README](https://github.com/Orkas-AI/Orkas#readme) also says the open-source app reports views and clicks on its GitHub star invitation.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements. PromptQuorum has not audited the code or inspected network traffic.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Limits and What We Did Not Verify',
        items: [
          '**Agent output quality and reliability:** not tested by us.',
          '**Memory needs for local models:** the project states no RAM figure.',
          '**Offline operation:** not verified by us.',
          '**Automations need an awake computer:** nothing runs while it is off.',
          '**Refunds:** the terms make subscription fees non-refundable after the first charge, apart from rights your local consumer law gives you.',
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
            App: '[AionUi](/power-local-llm/aionui-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Apache-2.0 / free app, model use extra',
            'Key difference': 'Desktop front end for local or cloud models and agents',
          },
          {
            App: '[Eigent](/power-local-llm/eigent-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Apache-2.0 / free and paid',
            'Key difference': 'Single agent or a team working on files, browser and terminal',
          },
          {
            App: '[OpenWork](/power-local-llm/openwork-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'MIT app, separate EE licence / free and paid',
            'Key difference': 'Built on OpenCode, own keys or Ollama',
          },
        ],
        note: 'Sign-in rules, licences and prices change; check each project. We have not compared their results.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Do I need an API key?',
            a: 'Not at first: the project says the packaged app comes with starter credits.',
          },
          {
            q: 'Is Orkas itself a local model?',
            a: 'No. It runs on your machine and calls the model you choose.',
          },
          {
            q: 'Does work continue when my laptop sleeps?',
            a: 'No. The project says the computer must be awake and Orkas running.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Orkas suits people who want several agents, including coding agents they already use, organized around projects. If you want no account and local models only, plan on the source build and check the permission mode. It is less suited to anyone who needs proven reliability for unattended actions.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Orkas website](https://orkas.ai), read 25 December 2026.',
          '[README](https://github.com/Orkas-AI/Orkas#readme) and [releases](https://github.com/Orkas-AI/Orkas/releases/latest).',
          '[Privacy policy](https://orkas.ai/views/legal/privacy.html) and [terms](https://orkas.ai/views/legal/terms.html).',
          '[Security page](https://orkas.ai/security/) and [pricing](https://orkas.ai/pricing/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[AionUi Review](/power-local-llm/aionui-review) — agent front end for local and cloud models.',
          '[Eigent Review](/power-local-llm/eigent-review) — open-source agent workspace.',
          '[OpenWork Review](/power-local-llm/openwork-review) — agents on your own files.',
          '[Local AI Software Directory](/directory) — more local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Orkas Review: The Installer Needs a Sign-In, Source Does Not',
      description: 'Orkas review: open-source multi-agent desktop app. The ready-made installer asks you to sign in; only the source build runs without an account.',
      url: 'https://www.promptquorum.com/power-local-llm/orkas-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        url: 'https://www.promptquorum.com/author/hans-kuepper',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      about: [
        {
          '@type': 'Thing',
          name: 'Orkas',
        },
        {
          '@type': 'Thing',
          name: 'Multi-agent desktop app',
        },
        {
          '@type': 'Thing',
          name: 'Local AI agents',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/orkas-review',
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
          name: 'Orkas Review',
          item: 'https://www.promptquorum.com/power-local-llm/orkas-review',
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
    title: 'Orkas-Test: Der Installer verlangt eine Anmeldung',
    seoTitle: 'Orkas-Test: Der Installer verlangt zuerst eine Anmeldung',
    intro: '[Orkas](https://orkas.ai) ist eine Desktop-App unter MIT-Lizenz, in der ein „Commander“-Agent ein Ziel in Aufgaben zerlegt und an spezialisierte Agenten verteilt. Die neueste Version 3.5.1 ist vom 25. Dezember 2026. Grundlage sind Website, Richtlinien und Repository, gelesen am 25. Dezember 2026; PromptQuorum hat Orkas weder installiert noch getestet.',
    metaDescription: 'Orkas-Test: Open-Source-App mit mehreren KI-Agenten. Der fertige Installer verlangt eine Anmeldung; ohne Konto läuft nur der Build aus dem Quellcode.',
    twitterDescription: 'Orkas führt ein Team von KI-Agenten auf Ihrem Desktop aus. Was ein Konto braucht, was lokal bleibt und was an Orkas geht.',
    audience: 'Für alle, die eine Agenten-App erwägen und wissen wollen, was ohne Konto geht, was lokal läuft und was es kostet.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'orkas test',
    targetKeywords: [
      'orkas test',
      'orkas ki agenten',
      'orkas app',
      'lokale multi agenten app',
      'open source claude cowork alternative',
      'orkas lokales modell',
      'orkas preise',
    ],
    current_models_mentioned: [
      'Claude',
      'GPT',
      'Gemini',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Apple Silicon',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**Der Orkas-Installer für macOS und Windows verlangt laut README des Projekts beim ersten Start eine Anmeldung; der selbst aus dem Quellcode gestartete Build hat kein Konto.** **Orkas organisiert Agenten und ist kein Modell: Es braucht das eingebaute Cloud-Modell, Ihren eigenen Anbieterschlüssel oder einen lokalen Endpunkt.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Orkas vollständig offline?',
        answer: 'Laut Projekt ja, aber nur der Build aus dem Quellcode mit einem lokalen, OpenAI- oder Anthropic-kompatiblen Modell-Endpunkt. Die fertige App braucht eine Anmeldung, Cloud-Modelle brauchen eine Verbindung.',
        bullets: [
          'Kostenloser Tarif mit Startguthaben; es gibt Bezahltarife.',
          'Installer für macOS 12+ und Windows 10+; Linux nur aus dem Quellcode.',
          'Gespräche und Dateien bleiben standardmäßig auf Ihrer Festplatte.',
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
        label: 'Bevor Sie Orkas installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Orkas?',
        anchor: 'what-is-orkas',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen laut Projekt',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Grenzen und Ungeprüftes',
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
            text: 'Orkas ist eine Desktop-App, die mehrere KI-Agenten koordiniert, auch vorhandene Kommandozeilen-Agenten, um mehrstufige Arbeit zu erledigen.',
          },
          {
            type: 'plain-terms',
            text: 'Sie beschreiben ein Ziel, ein Agent plant, andere erledigen die Teile auf Ihrem Rechner. Gedacht wird im KI-Modell, das Sie anbinden.',
          },
        ],
        items: [
          'Pflege: Version 3.5.1 erschien am 25. Dezember 2026.',
          'Lizenz: MIT für den öffentlichen Code.',
          'Konto: beim Installer nötig, beim Quellcode-Build nicht.',
          'Kosten: Gratis-Tarif; US-Preise ab 5,99 $ pro Monat.',
          'Rechte: Der Standardmodus fragt vor heiklen lokalen Aktionen nach, ein Modus nicht.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Website, Richtlinien und Repository. PromptQuorum hat Orkas nicht installiert oder getestet; die Qualität der Agentenarbeit ist nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Orkas installieren',
        content: '**Prüfen Sie Kontopflicht, Berechtigungsmodus und den Weg Ihrer Modellanfragen, bevor Sie Orkas echte Dateien geben.**',
        items: [
          'Konto: Laut [README](https://github.com/Orkas-AI/Orkas#readme) verlangt die fertige App beim ersten Start eine Anmeldung; der Quellcode-Build hat keine Kontoebene.',
          'Rechte: Die [Sicherheitsseite](https://orkas.ai/security/) nennt drei Modi für lokalen Zugriff; der Standard fragt vor heiklen Datei- oder Shell-Aktionen nach, „all-files auto“ nicht.',
          'Modellweg: Mit eigenem Schlüssel gehen Anfragen direkt an Ihren Anbieter; das eingebaute Orkas-Modell und andere verwaltete Funktionen senden Inhalte laut [Datenschutzerklärung](https://orkas.ai/views/legal/privacy.html) an Orkas und nachgelagerte Anbieter.',
          'Ein Nutzerbericht: Laut [offenem Issue](https://github.com/Orkas-AI/Orkas/issues/174) meldete Version 1.9.5 mit einem lokalen Qwen3-8B-Modell Freigaben und erledigte Schritte, die sich nicht bestätigen ließen. Prüfen Sie Behauptungen eines Agenten an den Dateien.',
          'Alternativen: [AionUi](/de/power-local-llm/aionui-review), [Eigent](/de/power-local-llm/eigent-review) oder [OpenWork](/de/power-local-llm/openwork-review).',
        ],
        note: 'Das Issue ist der Bericht eines Nutzers und kein bestätigter Fehler. Die Entwickler antworteten, sie würden es prüfen. Dies ist keine Rechtsberatung.',
      },
      overview: {
        id: 'what-is-orkas',
        title: 'Was ist Orkas?',
        content: [
          '**Orkas ist eine quelloffene Multi-Agenten-App: Ein Commander plant und setzt 16 eingebaute Spezialisten für Recherche, Inhalte, Code, Office-Dateien und E-Commerce ein.** Zusätzlich steuert er Claude Code, Codex, OpenCode, OpenClaw und Hermes-Agent als lokale Sitzungen, wenn diese installiert sind.',
          'Der Code liegt unter [Orkas-AI/Orkas](https://github.com/Orkas-AI/Orkas). Laut [README](https://github.com/Orkas-AI/Orkas#readme) gibt es geteilte Projekte, Cloud-Sync und das Veröffentlichen von Web-Apps nur in der fertigen App.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Orkas hat Installer für macOS und Windows; unter Linux startet man aus dem Quellcode.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Installer (vom Projekt empfohlen)',
            'So erhalten Sie es': '[Download](https://orkas.ai/download/), macOS 12+ (Apple Silicon und Intel) und Windows 10+',
          },
          {
            Option: 'Release-Dateien',
            'So erhalten Sie es': '[GitHub-Releases](https://github.com/Orkas-AI/Orkas/releases/latest)',
          },
          {
            Option: 'Aus dem Quellcode',
            'So erhalten Sie es': 'Node 22.12+; macOS, Windows oder Linux mit glibc 2.34+, laut [README](https://github.com/Orkas-AI/Orkas#readme)',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[orkas.ai](https://orkas.ai)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[Datenschutz von Orkas](https://orkas.ai/views/legal/privacy.html)',
          },
          {
            Option: 'Preis',
            'So erhalten Sie es': 'Kostenlos; Lite 5,99 $, Pro 16,99 $, Max 29,99 $ pro Monat laut [Preisseite](https://orkas.ai/pricing/)',
          },
        ],
        note: 'Preise in US-Dollar; die Preise in Deutschland können abweichen. Anbieter, die Sie mit eigenem Schlüssel nutzen, rechnen separat ab. Die Installer sind etwa 411 bis 520 MB groß.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Projekt',
        content: [
          '**Funktionen laut Projekt; hier nicht getestet.**',
        ],
        items: [
          '**Projekte und Aufgaben** mit gemeinsamen Zielen, Gedächtnis und Dateien; „Auto-advance“ nimmt die nächste Aufgabe.',
          '**Geplante Automationen**, stündlich bis monatlich, solange der Rechner wach ist.',
          '**Lokale Dokumentbibliothek** mit Antworten samt Quellstellen.',
          '**Konnektoren** wie Gmail, Google Drive, Notion und Slack; standardmäßig fragt Orkas vor Senden, Posten oder Löschen.',
          '**Lokale Modelle** wie Ollama oder LM Studio über einen eigenen kompatiblen Endpunkt.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzerklärung (Stand 13. Oktober 2026) bleiben Aufgaben, Dateien und Agenten-Einstellungen standardmäßig auf Ihrem Gerät.** Inhalte erreichen Orkas-Server, wenn Sie verwaltete Modelle, Suche, Medien oder Konnektoren wählen oder Sync aktivieren. Seitenaufrufe und einige App-Ereignisse werden als anonyme Statistik erfasst; Ihre Inhalte werden laut Erklärung nicht zum Training genutzt.',
          'Die Nutzungsbedingungen nennen das Recht der Volksrepublik China und Gerichte am Sitz der Betreibergesellschaft auf dem chinesischen Festland. Laut [README](https://github.com/Orkas-AI/Orkas#readme) meldet die Open-Source-App außerdem Aufrufe und Klicks ihrer GitHub-Stern-Einladung.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Angaben des Herstellers. PromptQuorum hat weder Code noch Netzwerkverkehr geprüft.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Grenzen und Ungeprüftes',
        items: [
          '**Qualität und Zuverlässigkeit der Agenten:** von uns nicht getestet.',
          '**Speicherbedarf für lokale Modelle:** Das Projekt nennt keinen RAM-Wert.',
          '**Offline-Betrieb:** von uns nicht verifiziert.',
          '**Automationen brauchen einen wachen Rechner:** Ist er aus, läuft nichts.',
          '**Erstattung:** Laut Bedingungen werden Abogebühren nach der ersten Abbuchung nicht erstattet, gesetzliche Verbraucherrechte ausgenommen.',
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
            App: '[AionUi](/de/power-local-llm/aionui-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Apache-2.0 / App gratis, Modellnutzung extra',
            'Wichtigster Unterschied': 'Desktop-Oberfläche für lokale oder Cloud-Modelle und Agenten',
          },
          {
            App: '[Eigent](/de/power-local-llm/eigent-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Apache-2.0 / gratis und bezahlt',
            'Wichtigster Unterschied': 'Ein Agent oder Team für Dateien, Browser und Terminal',
          },
          {
            App: '[OpenWork](/de/power-local-llm/openwork-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'MIT-App, separate EE-Lizenz / gratis und bezahlt',
            'Wichtigster Unterschied': 'Baut auf OpenCode auf, eigene Schlüssel oder Ollama',
          },
        ],
        note: 'Anmelderegeln, Lizenzen und Preise ändern sich; prüfen Sie jedes Projekt. Die Ergebnisse haben wir nicht verglichen.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Brauche ich einen API-Schlüssel?',
            a: 'Zunächst nicht: Laut Projekt bringt die fertige App Startguthaben mit.',
          },
          {
            q: 'Ist Orkas selbst ein lokales Modell?',
            a: 'Nein. Es läuft auf Ihrem Rechner und ruft das gewählte Modell auf.',
          },
          {
            q: 'Arbeitet es weiter, wenn der Laptop schläft?',
            a: 'Nein. Laut Projekt müssen der Rechner wach und Orkas gestartet sein.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Orkas passt, wenn Sie mehrere Agenten, auch bereits genutzte Coding-Agenten, rund um Projekte organisieren möchten. Wollen Sie kein Konto und nur lokale Modelle, planen Sie den Quellcode-Build ein und prüfen Sie den Berechtigungsmodus. Weniger geeignet ist es, wenn unbeaufsichtigte Aktionen nachweislich zuverlässig sein müssen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Website von Orkas](https://orkas.ai), gelesen am 25. Dezember 2026.',
          '[README](https://github.com/Orkas-AI/Orkas#readme) und [Releases](https://github.com/Orkas-AI/Orkas/releases/latest).',
          '[Datenschutzerklärung](https://orkas.ai/views/legal/privacy.html) und [Nutzungsbedingungen](https://orkas.ai/views/legal/terms.html).',
          '[Sicherheitsseite](https://orkas.ai/security/) und [Preise](https://orkas.ai/pricing/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[AionUi im Test](/de/power-local-llm/aionui-review) — Agenten-Oberfläche für lokale und Cloud-Modelle.',
          '[Eigent im Test](/de/power-local-llm/eigent-review) — quelloffener Agenten-Arbeitsplatz.',
          '[OpenWork im Test](/de/power-local-llm/openwork-review) — Agenten für eigene Dateien.',
          '[Verzeichnis für lokale KI-Software](/de/directory) — weitere lokale KI-Werkzeuge.',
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
    title: 'Test d’Orkas : l’installeur exige une connexion au compte',
    seoTitle: 'Test d’Orkas : l’installeur exige d’abord un compte',
    intro: '[Orkas](https://orkas.ai) est une application de bureau sous licence MIT où un agent « Commander » découpe un objectif en tâches et les confie à des agents spécialisés. La dernière version, 3.5.1, date du 25 décembre 2026. Ce test s’appuie sur le site, les politiques et le dépôt, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Orkas.',
    metaDescription: 'Test d’Orkas : application open source à plusieurs agents IA. L’installeur demande un compte ; seule la version compilée depuis les sources s’en passe.',
    twitterDescription: 'Orkas fait travailler une équipe d’agents IA sur votre ordinateur. Compte requis, données locales et envois aux serveurs Orkas.',
    audience: 'Pour qui envisage une application d’agents et veut savoir ce qui marche sans compte, ce qui reste local et ce que cela coûte.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'test orkas',
    targetKeywords: [
      'test orkas',
      'orkas agents ia',
      'application orkas',
      'multi-agents local',
      'alternative open source à claude cowork',
      'orkas modèle local',
      'tarifs orkas',
    ],
    current_models_mentioned: [
      'Claude',
      'GPT',
      'Gemini',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Apple Silicon',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**L’installeur d’Orkas pour macOS et Windows demande de vous connecter au premier lancement, selon le README du projet ; la version lancée depuis les sources n’a pas de compte.** **Orkas organise des agents, ce n’est pas un modèle : il lui faut le modèle cloud intégré, votre propre clé fournisseur ou un point d’accès local.**',
    quickAnswerTop: {
      fr: {
        question: 'Orkas peut-il fonctionner entièrement hors ligne ?',
        answer: 'Selon le projet, oui, mais seulement la version issue des sources avec un point d’accès local compatible OpenAI ou Anthropic. L’application prête à l’emploi exige une connexion au compte, et les modèles cloud un réseau.',
        bullets: [
          'Offre gratuite avec crédits de départ ; des offres payantes existent.',
          'Installeurs pour macOS 12+ et Windows 10+ ; Linux depuis les sources.',
          'Conversations et fichiers restent sur votre disque par défaut.',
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
        label: 'Avant d\'installer Orkas',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu\'est-ce que Orkas ?',
        anchor: 'what-is-orkas',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions annoncées par le projet',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Limites et points non vérifiés',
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
            text: 'Orkas est une application de bureau qui coordonne plusieurs agents IA, y compris vos agents en ligne de commande, pour des travaux en plusieurs étapes.',
          },
          {
            type: 'plain-terms',
            text: 'Vous décrivez un objectif, un agent planifie, les autres exécutent sur votre ordinateur. La réflexion vient du modèle que vous reliez.',
          },
        ],
        items: [
          'Maintenance : version 3.5.1 publiée le 25 décembre 2026.',
          'Licence : MIT pour le code public.',
          'Compte : exigé par l’installeur, pas par la version des sources.',
          'Coût : offre gratuite ; prix en dollars à partir de 5,99 $ par mois.',
          'Droits : le mode par défaut demande avant les opérations sensibles ; un mode ne le fait pas.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après le site, les politiques et le dépôt. PromptQuorum n’a pas installé ni testé Orkas ; la qualité du travail des agents n’est pas évaluée.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d\'installer Orkas',
        content: '**Vérifiez l’exigence de compte, le mode d’autorisation et le trajet de vos requêtes avant de confier de vrais fichiers à Orkas.**',
        items: [
          'Compte : selon le [README](https://github.com/Orkas-AI/Orkas#readme), l’application empaquetée demande de se connecter au premier lancement ; la version des sources n’a pas de couche de compte.',
          'Autorisations : la [page sécurité](https://orkas.ai/security/) décrit trois modes d’accès local ; le mode par défaut confirme les opérations sensibles sur fichiers ou terminal, « all-files auto » non.',
          'Trajet des requêtes : avec votre clé, elles vont directement au fournisseur ; le modèle Orkas intégré et les services gérés envoient le contenu aux serveurs d’Orkas et à des prestataires, d’après la [politique de confidentialité](https://orkas.ai/views/legal/privacy.html).',
          'Un témoignage : un [ticket ouvert](https://github.com/Orkas-AI/Orkas/issues/174) rapporte qu’en version 1.9.5, avec un modèle local Qwen3 8B, des autorisations et des étapes annoncées n’ont pas pu être vérifiées. Contrôlez les affirmations d’un agent dans les fichiers.',
          'Alternatives : [AionUi](/fr/power-local-llm/aionui-review), [Eigent](/fr/power-local-llm/eigent-review) ou [OpenWork](/fr/power-local-llm/openwork-review).',
        ],
        note: 'Il s’agit du récit d’un utilisateur, pas d’un défaut confirmé. Les mainteneurs ont répondu qu’ils l’évalueraient. Ceci n’est pas un conseil juridique.',
      },
      overview: {
        id: 'what-is-orkas',
        title: 'Qu\'est-ce que Orkas ?',
        content: [
          '**Orkas est une application multi-agents open source : un Commander planifie et mobilise 16 spécialistes intégrés (recherche, contenu, code, bureautique, e-commerce).** Il peut aussi piloter Claude Code, Codex, OpenCode, OpenClaw et Hermes-Agent en sessions locales s’ils sont installés.',
          'Le code est sur [Orkas-AI/Orkas](https://github.com/Orkas-AI/Orkas). Selon le [README](https://github.com/Orkas-AI/Orkas#readme), projets partagés, synchronisation cloud et publication d’applis web n’existent que dans la version empaquetée.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Orkas propose des installeurs pour macOS et Windows ; sous Linux, on le lance depuis les sources.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Installeur (recommandé par le projet)',
            'Comment l’obtenir': '[Télécharger](https://orkas.ai/download/), macOS 12+ (Apple Silicon et Intel) et Windows 10+',
          },
          {
            Option: 'Fichiers de version',
            'Comment l’obtenir': '[releases GitHub](https://github.com/Orkas-AI/Orkas/releases/latest)',
          },
          {
            Option: 'Depuis les sources',
            'Comment l’obtenir': 'Node 22.12+ ; macOS, Windows ou Linux avec glibc 2.34+, selon le [README](https://github.com/Orkas-AI/Orkas#readme)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[orkas.ai](https://orkas.ai)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[confidentialité d’Orkas](https://orkas.ai/views/legal/privacy.html)',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit ; Lite 5,99 $, Pro 16,99 $, Max 29,99 $ par mois selon la [page tarifs](https://orkas.ai/pricing/)',
          },
        ],
        note: 'Prix en dollars US ; les prix en France peuvent varier. Les fournisseurs reliés par votre propre clé facturent à part. Les installeurs pèsent environ 411 à 520 Mo.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions annoncées par le projet',
        content: [
          '**Fonctions décrites par le projet, non testées ici.**',
        ],
        items: [
          '**Projets et tâches** avec objectifs, mémoire et fichiers communs ; « Auto-advance » enchaîne la tâche suivante.',
          '**Automatisations planifiées**, de l’heure au mois, tant que l’ordinateur est éveillé.',
          '**Bibliothèque de documents locale** avec réponses citant les passages.',
          '**Connecteurs** (Gmail, Google Drive, Notion, Slack) ; par défaut Orkas demande avant d’envoyer, publier ou supprimer.',
          '**Modèles locaux** comme Ollama ou LM Studio via un point d’accès compatible personnalisé.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**La politique de confidentialité, mise à jour le 13 octobre 2026, indique que tâches, fichiers et réglages restent sur votre appareil par défaut.** Du contenu atteint les serveurs d’Orkas si vous choisissez des modèles, recherches, médias ou connecteurs gérés, ou activez la synchronisation. Des pages vues et certains événements sont collectés en statistiques anonymes ; vos contenus ne servent pas à l’entraînement, selon la politique.',
          'Les conditions désignent le droit de la République populaire de Chine et les tribunaux du siège de l’entité exploitante en Chine continentale. Le [README](https://github.com/Orkas-AI/Orkas#readme) précise aussi que l’application open source signale les affichages et clics de son invitation à mettre une étoile GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations de l’éditeur. PromptQuorum n’a audité ni le code ni le trafic réseau.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Limites et points non vérifiés',
        items: [
          '**Qualité et fiabilité des agents :** non testées.',
          '**Mémoire requise pour les modèles locaux :** aucun chiffre de RAM n’est donné.',
          '**Usage hors ligne :** non vérifié par nous.',
          '**Les automatisations exigent un ordinateur éveillé :** rien ne tourne s’il est éteint.',
          '**Remboursement :** selon les conditions, les abonnements ne sont plus remboursés après le premier débit, hors droits légaux du consommateur.',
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
            Application: '[AionUi](/fr/power-local-llm/aionui-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Apache-2.0 / application gratuite, modèles en sus',
            'Différence principale': 'Interface de bureau pour modèles et agents locaux ou cloud',
          },
          {
            Application: '[Eigent](/fr/power-local-llm/eigent-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Apache-2.0 / gratuit et payant',
            'Différence principale': 'Un agent ou une équipe sur fichiers, navigateur et terminal',
          },
          {
            Application: '[OpenWork](/fr/power-local-llm/openwork-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Appli MIT, licence EE séparée / gratuit et payant',
            'Différence principale': 'Fondé sur OpenCode, clés personnelles ou Ollama',
          },
        ],
        note: 'Règles de connexion, licences et prix changent ; vérifiez chaque projet. Nous n’avons pas comparé les résultats.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Faut-il une clé API ?',
            a: 'Pas au départ : le projet indique que l’application inclut des crédits de départ.',
          },
          {
            q: 'Orkas est-il un modèle local ?',
            a: 'Non. Il tourne sur votre machine et appelle le modèle choisi.',
          },
          {
            q: 'Le travail continue-t-il si le portable dort ?',
            a: 'Non. Selon le projet, l’ordinateur doit être éveillé et Orkas lancé.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Orkas convient si vous voulez organiser autour de projets plusieurs agents, dont vos agents de code. Si vous voulez des modèles locaux sans compte, prévoyez la version des sources et vérifiez le mode d’autorisation. Il convient moins si des actions sans surveillance doivent être d’une fiabilité prouvée.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site d’Orkas](https://orkas.ai), consulté le 25 décembre 2026.',
          '[README](https://github.com/Orkas-AI/Orkas#readme) et [versions](https://github.com/Orkas-AI/Orkas/releases/latest).',
          '[Politique de confidentialité](https://orkas.ai/views/legal/privacy.html) et [conditions](https://orkas.ai/views/legal/terms.html).',
          '[Page sécurité](https://orkas.ai/security/) et [tarifs](https://orkas.ai/pricing/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Test d’AionUi](/fr/power-local-llm/aionui-review) — interface d’agents pour modèles locaux et cloud.',
          '[Test d’Eigent](/fr/power-local-llm/eigent-review) — espace d’agents open source.',
          '[Test d’OpenWork](/fr/power-local-llm/openwork-review) — des agents sur vos fichiers.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale.',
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
    title: 'Análisis de Orkas: el instalador exige iniciar sesión',
    seoTitle: 'Orkas, análisis: el instalador exige iniciar sesión',
    intro: '[Orkas](https://orkas.ai) es una aplicación de escritorio con licencia MIT en la que un agente «Commander» divide un objetivo en tareas y las reparte entre agentes especialistas. La última versión, 3.5.1, es del 25 de diciembre de 2026. Este análisis se basa en la web, las políticas y el repositorio, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Orkas.',
    metaDescription: 'Análisis de Orkas: app de código abierto con varios agentes de IA. El instalador pide cuenta; solo la versión compilada desde el código no la necesita.',
    twitterDescription: 'Orkas pone un equipo de agentes de IA en tu escritorio. Qué exige cuenta, qué queda en local y qué llega a sus servidores.',
    audience: 'Para quien valora una app de agentes y quiere saber qué funciona sin cuenta, qué se ejecuta en local y cuánto cuesta.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'orkas análisis',
    targetKeywords: [
      'orkas análisis',
      'orkas agentes ia',
      'app orkas',
      'multiagente local',
      'alternativa abierta a claude cowork',
      'orkas modelo local',
      'precios orkas',
    ],
    current_models_mentioned: [
      'Claude',
      'GPT',
      'Gemini',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Apple Silicon',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**El instalador de Orkas para macOS y Windows pide iniciar sesión en el primer arranque, según el README del proyecto; la versión que ejecutas desde el código no tiene cuenta.** **Orkas organiza agentes, no es un modelo: necesita el modelo en la nube integrado, tu propia clave de proveedor o un endpoint local.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede Orkas funcionar totalmente sin conexión?',
        answer: 'Según el proyecto, sí, pero solo la versión desde el código con un endpoint de modelo local compatible con OpenAI o Anthropic. La app empaquetada exige iniciar sesión y los modelos en la nube requieren red.',
        bullets: [
          'Plan gratuito con créditos iniciales; hay planes de pago.',
          'Instaladores para macOS 12+ y Windows 10+; en Linux, desde el código.',
          'Conversaciones y archivos quedan en tu disco por defecto.',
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
        label: 'Antes de instalar Orkas',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Orkas?',
        anchor: 'what-is-orkas',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones que declara el proyecto',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Límites y lo que no verificamos',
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
            text: 'Orkas es una aplicación de escritorio que coordina varios agentes de IA, incluidos tus agentes de terminal, para trabajos de varios pasos.',
          },
          {
            type: 'plain-terms',
            text: 'Describes un objetivo, un agente planifica y los demás hacen las partes en tu ordenador. El razonamiento lo pone el modelo que conectes.',
          },
        ],
        items: [
          'Mantenimiento: la versión 3.5.1 salió el 25 de diciembre de 2026.',
          'Licencia: MIT para el código público.',
          'Cuenta: la exige el instalador, no la versión desde el código.',
          'Coste: plan gratis; precios en dólares desde $5.99 al mes.',
          'Permisos: el modo por defecto pregunta antes de operaciones sensibles; uno de los modos no.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la web, las políticas y el repositorio. PromptQuorum no ha instalado ni probado Orkas; no valora la calidad del trabajo de los agentes.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Orkas',
        content: '**Revisa la exigencia de cuenta, el modo de permisos y por dónde van tus consultas antes de darle archivos reales.**',
        items: [
          'Cuenta: según el [README](https://github.com/Orkas-AI/Orkas#readme), la app empaquetada pide iniciar sesión en el primer arranque; la versión desde el código no tiene capa de cuentas.',
          'Permisos: la [página de seguridad](https://orkas.ai/security/) describe tres modos de acceso local; el predeterminado confirma operaciones sensibles de archivos o terminal, «all-files auto» no.',
          'Ruta del modelo: con tu clave, las consultas van directas a tu proveedor; el modelo integrado de Orkas y las funciones gestionadas envían contenido a los servidores de Orkas y a terceros, según la [política de privacidad](https://orkas.ai/views/legal/privacy.html).',
          'Un relato de usuario: una [incidencia abierta](https://github.com/Orkas-AI/Orkas/issues/174) dice que la versión 1.9.5, con un modelo local Qwen3 8B, informó de autorizaciones y pasos que no se pudieron verificar. Comprueba en los archivos lo que afirme un agente.',
          'Alternativas: [AionUi](/es/power-local-llm/aionui-review), [Eigent](/es/power-local-llm/eigent-review) u [OpenWork](/es/power-local-llm/openwork-review).',
        ],
        note: 'La incidencia es el relato de una persona, no un fallo confirmado. Los responsables respondieron que la evaluarían. Esto no es asesoramiento jurídico.',
      },
      overview: {
        id: 'what-is-orkas',
        title: '¿Qué es Orkas?',
        content: [
          '**Orkas es una app multiagente de código abierto: un Commander planifica y reparte el trabajo entre 16 especialistas integrados (investigación, contenido, código, ofimática y comercio electrónico).** También puede manejar Claude Code, Codex, OpenCode, OpenClaw y Hermes-Agent como sesiones locales si los tienes instalados.',
          'El código está en [Orkas-AI/Orkas](https://github.com/Orkas-AI/Orkas). Según el [README](https://github.com/Orkas-AI/Orkas#readme), los proyectos compartidos, la sincronización y la publicación de apps web solo están en la app empaquetada.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Orkas tiene instaladores para macOS y Windows; en Linux se ejecuta desde el código.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Instalador (recomendado por el proyecto)',
            'Cómo conseguirlo': '[Descargar](https://orkas.ai/download/), macOS 12+ (Apple Silicon e Intel) y Windows 10+',
          },
          {
            'Opción': 'Archivos de versión',
            'Cómo conseguirlo': '[releases en GitHub](https://github.com/Orkas-AI/Orkas/releases/latest)',
          },
          {
            'Opción': 'Desde el código',
            'Cómo conseguirlo': 'Node 22.12+; macOS, Windows o Linux con glibc 2.34+, según el [README](https://github.com/Orkas-AI/Orkas#readme)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[orkas.ai](https://orkas.ai)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirlo': '[privacidad de Orkas](https://orkas.ai/views/legal/privacy.html)',
          },
          {
            'Opción': 'Precio',
            'Cómo conseguirlo': 'Gratis; Lite $5.99, Pro $16.99, Max $29.99 al mes según la [página de precios](https://orkas.ai/pricing/)',
          },
        ],
        note: 'Los precios en tu país pueden variar según impuestos locales. Los proveedores que conectes con tu clave facturan aparte. Los instaladores ocupan entre unos 411 y 520 MB.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones que declara el proyecto',
        content: [
          '**Funciones según el proyecto; no probadas aquí.**',
        ],
        items: [
          '**Proyectos y tareas** con objetivos, memoria y archivos comunes; «Auto-advance» toma la siguiente.',
          '**Automatizaciones programadas**, de cada hora a cada mes, con el ordenador encendido y despierto.',
          '**Biblioteca local de documentos** con respuestas que citan pasajes.',
          '**Conectores** como Gmail, Google Drive, Notion y Slack; por defecto pregunta antes de enviar, publicar o borrar.',
          '**Modelos locales** como Ollama o LM Studio mediante un endpoint compatible propio.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La política de privacidad, actualizada el 13 de octubre de 2026, dice que tareas, archivos y ajustes permanecen en tu dispositivo por defecto.** El contenido llega a servidores de Orkas si eliges modelos, búsqueda, medios o conectores gestionados, o activas la sincronización. Se recogen visitas y algunos eventos como estadística anónima, y según la política tu contenido no entrena modelos.',
          'Los términos señalan la ley de la República Popular China y los tribunales del domicilio de la entidad operadora en China continental. El [README](https://github.com/Orkas-AI/Orkas#readme) añade que la app abierta informa de vistas y clics en su invitación a dar una estrella en GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del desarrollador. PromptQuorum no ha auditado el código ni el tráfico de red.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Límites y lo que no verificamos',
        items: [
          '**Calidad y fiabilidad de los agentes:** no probadas.',
          '**Memoria para modelos locales:** el proyecto no indica cifra de RAM.',
          '**Uso sin conexión:** no verificado por nosotros.',
          '**Las automatizaciones requieren el equipo despierto:** apagado no se ejecuta nada.',
          '**Reembolsos:** según los términos, las cuotas no se devuelven tras el primer cobro, salvo derechos legales del consumidor.',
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
            'Aplicación': '[AionUi](/es/power-local-llm/aionui-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Apache-2.0 / app gratis, modelos aparte',
            'Diferencia principal': 'Interfaz de escritorio para modelos y agentes locales o en la nube',
          },
          {
            'Aplicación': '[Eigent](/es/power-local-llm/eigent-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Apache-2.0 / gratis y de pago',
            'Diferencia principal': 'Un agente o equipo sobre archivos, navegador y terminal',
          },
          {
            'Aplicación': '[OpenWork](/es/power-local-llm/openwork-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'App MIT, licencia EE aparte / gratis y de pago',
            'Diferencia principal': 'Basado en OpenCode, claves propias u Ollama',
          },
        ],
        note: 'Las reglas de acceso, licencias y precios cambian; compruébalos. No hemos comparado resultados.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Necesito una clave de API?',
            a: 'Al principio no: el proyecto dice que la app incluye créditos iniciales.',
          },
          {
            q: '¿Orkas es un modelo local?',
            a: 'No. Se ejecuta en tu equipo y llama al modelo que elijas.',
          },
          {
            q: '¿Sigue trabajando si el portátil duerme?',
            a: 'No. Según el proyecto, el equipo debe estar despierto y Orkas abierto.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Orkas encaja si quieres organizar por proyectos varios agentes, incluidos los de programación que ya usas. Si buscas modelos locales y sin cuenta, cuenta con la versión desde el código y revisa el modo de permisos. Encaja menos si necesitas fiabilidad demostrada en acciones sin supervisión.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Orkas](https://orkas.ai), consultada el 25 de diciembre de 2026.',
          '[README](https://github.com/Orkas-AI/Orkas#readme) y [versiones](https://github.com/Orkas-AI/Orkas/releases/latest).',
          '[Política de privacidad](https://orkas.ai/views/legal/privacy.html) y [términos](https://orkas.ai/views/legal/terms.html).',
          '[Página de seguridad](https://orkas.ai/security/) y [precios](https://orkas.ai/pricing/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de AionUi](/es/power-local-llm/aionui-review) — interfaz de agentes para modelos locales y en la nube.',
          '[Análisis de Eigent](/es/power-local-llm/eigent-review) — espacio de agentes abierto.',
          '[Análisis de OpenWork](/es/power-local-llm/openwork-review) — agentes sobre tus archivos.',
          '[Directorio de software de IA local](/es/directory) — más herramientas de IA local.',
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
    title: 'Análise do Orkas: o instalador exige login para começar',
    seoTitle: 'Análise do Orkas: o instalador exige login no início',
    intro: '[Orkas](https://orkas.ai) é um aplicativo de desktop com licença MIT em que um agente “Commander” divide um objetivo em tarefas e as entrega a agentes especialistas. A versão mais recente, 3.5.1, é de 25 de dezembro de 2026. Esta análise se baseia no site, nas políticas e no repositório, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Orkas.',
    metaDescription: 'Análise do Orkas: app de código aberto com vários agentes de IA. O instalador pede conta; só a versão rodada a partir do código dispensa o login.',
    twitterDescription: 'O Orkas coloca uma equipe de agentes de IA no seu desktop. O que exige conta, o que fica local e o que vai aos servidores.',
    audience: 'Para quem avalia um app de agentes e quer saber o que funciona sem conta, o que roda localmente e quanto custa.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'orkas análise',
    targetKeywords: [
      'orkas análise',
      'orkas agentes de ia',
      'app orkas',
      'multiagente local',
      'alternativa open source ao claude cowork',
      'orkas modelo local',
      'preço orkas',
    ],
    current_models_mentioned: [
      'Claude',
      'GPT',
      'Gemini',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Apple Silicon',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**O instalador do Orkas para macOS e Windows pede login na primeira abertura, segundo o README do projeto; a versão executada a partir do código não tem conta.** **O Orkas organiza agentes e não é um modelo: precisa do modelo em nuvem embutido, da sua chave de provedor ou de um endpoint local.**',
    quickAnswerTop: {
      pt: {
        question: 'O Orkas funciona totalmente offline?',
        answer: 'Segundo o projeto, sim, mas só a versão a partir do código com um endpoint local compatível com OpenAI ou Anthropic. O app pronto exige login e os modelos em nuvem precisam de rede.',
        bullets: [
          'Plano grátis com créditos iniciais; há planos pagos.',
          'Instaladores para macOS 12+ e Windows 10+; no Linux, a partir do código.',
          'Conversas e arquivos ficam no seu disco por padrão.',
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
        label: 'Antes de instalar o Orkas',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Orkas?',
        anchor: 'what-is-orkas',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos declarados pelo projeto',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Limites e o que não verificamos',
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
            text: 'O Orkas é um aplicativo de desktop que coordena vários agentes de IA, inclusive seus agentes de terminal, em trabalhos de várias etapas.',
          },
          {
            type: 'plain-terms',
            text: 'Você descreve um objetivo, um agente planeja e os outros fazem as partes no seu computador. O raciocínio vem do modelo que você conectar.',
          },
        ],
        items: [
          'Manutenção: a versão 3.5.1 saiu em 25 de dezembro de 2026.',
          'Licença: MIT para o código público.',
          'Conta: exigida pelo instalador, não pela versão do código.',
          'Custo: plano grátis; preços em dólar a partir de US$ 5,99 por mês.',
          'Permissões: o modo padrão pergunta antes de operações sensíveis; um dos modos não.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base no site, nas políticas e no repositório. A PromptQuorum não instalou nem testou o Orkas; a qualidade do trabalho dos agentes não foi avaliada.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Orkas',
        content: '**Verifique a exigência de conta, o modo de permissão e o caminho das consultas antes de entregar arquivos reais ao Orkas.**',
        items: [
          'Conta: segundo o [README](https://github.com/Orkas-AI/Orkas#readme), o app pronto pede login na primeira abertura; a versão do código não tem camada de conta.',
          'Permissões: a [página de segurança](https://orkas.ai/security/) lista três modos de acesso local; o padrão confirma operações sensíveis em arquivos ou terminal, “all-files auto” não.',
          'Rota do modelo: com sua chave, as consultas vão direto ao provedor; o modelo do Orkas e os recursos gerenciados enviam conteúdo aos servidores do Orkas e a terceiros, segundo a [política de privacidade](https://orkas.ai/views/legal/privacy.html).',
          'Relato de usuário: uma [issue aberta](https://github.com/Orkas-AI/Orkas/issues/174) diz que a versão 1.9.5, com um modelo local Qwen3 8B, informou autorizações e etapas que não puderam ser comprovadas. Confira nos arquivos o que o agente afirmar.',
          'Alternativas: [AionUi](/pt/power-local-llm/aionui-review), [Eigent](/pt/power-local-llm/eigent-review) ou [OpenWork](/pt/power-local-llm/openwork-review).',
        ],
        note: 'A issue é o relato de uma pessoa, não um defeito confirmado. Os mantenedores responderam que vão avaliar. Isto não é aconselhamento jurídico.',
      },
      overview: {
        id: 'what-is-orkas',
        title: 'O que é o Orkas?',
        content: [
          '**O Orkas é um app multiagente de código aberto: um Commander planeja e aciona 16 especialistas embutidos (pesquisa, conteúdo, código, arquivos de escritório e e-commerce).** Ele também controla Claude Code, Codex, OpenCode, OpenClaw e Hermes-Agent como sessões locais, se instalados.',
          'O código está em [Orkas-AI/Orkas](https://github.com/Orkas-AI/Orkas). Segundo o [README](https://github.com/Orkas-AI/Orkas#readme), projetos compartilhados, sincronização e publicação de apps web existem só no app pronto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Orkas tem instaladores para macOS e Windows; no Linux, roda a partir do código.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Instalador (recomendado pelo projeto)',
            'Como obter': '[Baixar](https://orkas.ai/download/), macOS 12+ (Apple Silicon e Intel) e Windows 10+',
          },
          {
            'Opção': 'Arquivos de versão',
            'Como obter': '[releases no GitHub](https://github.com/Orkas-AI/Orkas/releases/latest)',
          },
          {
            'Opção': 'A partir do código',
            'Como obter': 'Node 22.12+; macOS, Windows ou Linux com glibc 2.34+, segundo o [README](https://github.com/Orkas-AI/Orkas#readme)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[orkas.ai](https://orkas.ai)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[privacidade do Orkas](https://orkas.ai/views/legal/privacy.html)',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Grátis; Lite US$ 5,99, Pro US$ 16,99, Max US$ 29,99 por mês na [página de preços](https://orkas.ai/pricing/)',
          },
        ],
        note: 'Os preços no Brasil podem variar bastante devido a impostos de importação. Provedores ligados com sua chave cobram à parte. Os instaladores têm cerca de 411 a 520 MB.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos declarados pelo projeto',
        content: [
          '**Recursos conforme o projeto; não testados aqui.**',
        ],
        items: [
          '**Projetos e tarefas** com objetivos, memória e arquivos comuns; o “Auto-advance” pega a próxima.',
          '**Automações agendadas**, de hora em hora a mensais, com o computador acordado.',
          '**Biblioteca local de documentos** com respostas que citam os trechos.',
          '**Conectores** como Gmail, Google Drive, Notion e Slack; por padrão, pergunta antes de enviar, publicar ou apagar.',
          '**Modelos locais** como Ollama ou LM Studio por um endpoint compatível personalizado.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**A política de privacidade, atualizada em 13 de outubro de 2026, diz que tarefas, arquivos e configurações ficam no seu dispositivo por padrão.** O conteúdo chega aos servidores do Orkas se você escolher modelos, busca, mídia ou conectores gerenciados, ou ativar a sincronização. Visualizações e alguns eventos são coletados como estatística anônima, e seu conteúdo não treina modelos, segundo a política.',
          'Os termos indicam a lei da República Popular da China e os tribunais do endereço registrado da entidade operadora na China continental. O [README](https://github.com/Orkas-AI/Orkas#readme) diz ainda que o app aberto reporta visualizações e cliques no convite para dar estrela no GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações da empresa. A PromptQuorum não auditou o código nem o tráfego de rede.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Limites e o que não verificamos',
        items: [
          '**Qualidade e confiabilidade dos agentes:** não testadas.',
          '**Memória para modelos locais:** o projeto não informa RAM.',
          '**Uso offline:** não verificado por nós.',
          '**Automações exigem o computador acordado:** desligado, nada roda.',
          '**Reembolso:** pelos termos, mensalidades não são devolvidas após a primeira cobrança, salvo direitos do consumidor.',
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
            Aplicativo: '[AionUi](/pt/power-local-llm/aionui-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Apache-2.0 / app grátis, modelos à parte',
            'Principal diferença': 'Interface de desktop para modelos e agentes locais ou em nuvem',
          },
          {
            Aplicativo: '[Eigent](/pt/power-local-llm/eigent-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Apache-2.0 / grátis e pago',
            'Principal diferença': 'Um agente ou equipe em arquivos, navegador e terminal',
          },
          {
            Aplicativo: '[OpenWork](/pt/power-local-llm/openwork-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'App MIT, licença EE separada / grátis e pago',
            'Principal diferença': 'Baseado no OpenCode, chaves próprias ou Ollama',
          },
        ],
        note: 'Regras de login, licenças e preços mudam; confira cada projeto. Não comparamos resultados.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Preciso de uma chave de API?',
            a: 'No começo não: o projeto diz que o app vem com créditos iniciais.',
          },
          {
            q: 'O Orkas é um modelo local?',
            a: 'Não. Ele roda na sua máquina e chama o modelo escolhido.',
          },
          {
            q: 'Continua trabalhando com o notebook suspenso?',
            a: 'Não. Segundo o projeto, o computador precisa estar acordado e o Orkas aberto.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Orkas serve para quem quer organizar por projetos vários agentes, inclusive os de programação que já usa. Se quer modelos locais sem conta, planeje usar a versão do código e confira o modo de permissão. Serve menos a quem exige confiabilidade comprovada em ações sem supervisão.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Orkas](https://orkas.ai), lido em 25 de dezembro de 2026.',
          '[README](https://github.com/Orkas-AI/Orkas#readme) e [versões](https://github.com/Orkas-AI/Orkas/releases/latest).',
          '[Política de privacidade](https://orkas.ai/views/legal/privacy.html) e [termos](https://orkas.ai/views/legal/terms.html).',
          '[Página de segurança](https://orkas.ai/security/) e [preços](https://orkas.ai/pricing/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do AionUi](/pt/power-local-llm/aionui-review) — interface de agentes para modelos locais e em nuvem.',
          '[Análise do Eigent](/pt/power-local-llm/eigent-review) — espaço de agentes aberto.',
          '[Análise do OpenWork](/pt/power-local-llm/openwork-review) — agentes nos seus arquivos.',
          '[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local.',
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
    title: 'Orkasレビュー：インストーラー版はサインインが必要',
    seoTitle: 'Orkasレビュー：インストーラー版はサインイン必須',
    intro: '[Orkas](https://orkas.ai)はMITライセンスのデスクトップアプリで、「Commander」エージェントが目標をタスクに分け、専門エージェントに割り振ります。最新版3.5.1は2026年12月25日公開です。本記事は同日に確認した公式サイト、ポリシー、リポジトリに基づきます。PromptQuorumはインストールも検証もしていません。',
    metaDescription: 'Orkasは複数のAIエージェントを動かすオープンソースアプリです。配布版は初回起動でサインインが必要で、アカウントなしで使えるのはソースからのビルドだけです。',
    twitterDescription: 'OrkasはデスクトップでAIエージェントのチームを動かします。アカウントの要否、端末に残るもの、サーバーに送られるものを解説。',
    audience: 'エージェントアプリを検討し、アカウントなしで使える範囲、ローカルで動く部分、費用を知りたい方向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'orkas レビュー',
    targetKeywords: [
      'orkas レビュー',
      'orkas aiエージェント',
      'orkas アプリ',
      'ローカル マルチエージェント',
      'claude cowork 代替 オープンソース',
      'orkas ローカルモデル',
      'orkas 料金',
    ],
    current_models_mentioned: [
      'Claude',
      'GPT',
      'Gemini',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Apple Silicon',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**プロジェクトのREADMEによれば、macOS・Windows向けインストーラー版は初回起動でサインインを求めます。ソースから起動するビルドにはアカウントがありません。** **Orkasはモデルではなくエージェントの調整役で、内蔵クラウドモデル、自分のAPIキー、ローカルのエンドポイントのいずれかが必要です。**',
    quickAnswerTop: {
      ja: {
        question: 'Orkasは完全オフラインで使えますか？',
        answer: 'プロジェクトによれば可能ですが、ソースからのビルドで、OpenAIまたはAnthropic互換のローカルモデルを使う場合に限ります。配布版はサインインが必要で、クラウドモデルには通信が必要です。',
        bullets: [
          '無料プランに初期クレジット付き。有料プランもあります。',
          'インストーラーはmacOS 12以降とWindows 10以降。Linuxはソースから。',
          '会話とファイルは初期設定で端末に保存されます。',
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
        label: 'Orkasをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Orkasとは',
        anchor: 'what-is-orkas',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'プロジェクトが説明する機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '制限と未確認の点',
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
            text: 'Orkasは、手元のコマンドライン型エージェントも含めて複数のAIエージェントを束ね、複数段階の作業を進めるデスクトップアプリです。',
          },
          {
            type: 'plain-terms',
            text: '目標を伝えると、1つのエージェントが計画し、他が端末上で分担します。考える部分は接続したAIモデルが担います。',
          },
        ],
        items: [
          '保守状況：バージョン3.5.1は2026年12月25日公開。',
          'ライセンス：公開コードはMIT。',
          'アカウント：インストーラー版は必要、ソースビルドは不要。',
          '費用：無料プランあり。米ドル価格は月$5.99から。',
          '権限：初期モードは重要な操作の前に確認しますが、確認しないモードもあります。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公式サイト、ポリシー、リポジトリに基づきます。PromptQuorumは検証しておらず、エージェントの成果の質は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Orkasをインストールする前に',
        content: '**本物のファイルを任せる前に、アカウントの要否、権限モード、モデルへの通信経路を確認してください。**',
        items: [
          'アカウント：[README](https://github.com/Orkas-AI/Orkas#readme)によれば、配布版は初回起動でサインインを求め、ソースビルドにはアカウントの仕組みがありません。',
          '権限：[セキュリティページ](https://orkas.ai/security/)は3つのローカルアクセスモードを示しています。初期モードは重要なファイル・シェル操作を確認し、「all-files auto」は確認しません。',
          '通信経路：自分のキーなら提供元へ直接送られます。内蔵のOrkasモデルや管理機能では、[プライバシーポリシー](https://orkas.ai/views/legal/privacy.html)によれば内容がOrkasのサーバーと委託先に送られます。',
          '利用者の報告：[未解決のIssue](https://github.com/Orkas-AI/Orkas/issues/174)は、1.9.5でローカルのQwen3 8Bを使った際、確認できない承認や完了作業が報告されたとしています。エージェントの主張はファイルで確かめてください。',
          '代替：[AionUi](/ja/power-local-llm/aionui-review)、[Eigent](/ja/power-local-llm/eigent-review)、[OpenWork](/ja/power-local-llm/openwork-review)。',
        ],
        note: 'このIssueは一利用者の報告で、確認済みの欠陥ではありません。開発側は検討すると回答しています。これは法的助言ではありません。',
      },
      overview: {
        id: 'what-is-orkas',
        title: 'Orkasとは',
        content: [
          '**Orkasはオープンソースのマルチエージェントアプリで、Commanderが計画し、調査、コンテンツ、コード、Office文書、EC向けの16の内蔵エージェントに割り振ります。** インストール済みならClaude Code、Codex、OpenCode、OpenClaw、Hermes-Agentもローカルで操作します。',
          'コードは[Orkas-AI/Orkas](https://github.com/Orkas-AI/Orkas)にあります。[README](https://github.com/Orkas-AI/Orkas#readme)によれば、共有プロジェクト、クラウド同期、Webアプリ公開は配布版のみです。READMEは日本語版も用意されています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**macOSとWindowsはインストーラー、Linuxはソースから起動します。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'インストーラー（公式推奨）',
            '入手方法': '[ダウンロード](https://orkas.ai/download/)、macOS 12以降（Apple Silicon・Intel）とWindows 10以降',
          },
          {
            '項目': 'リリースファイル',
            '入手方法': '[GitHubリリース](https://github.com/Orkas-AI/Orkas/releases/latest)',
          },
          {
            '項目': 'ソースから',
            '入手方法': 'Node 22.12以降。macOS、Windows、glibc 2.34以降のLinux（[README](https://github.com/Orkas-AI/Orkas#readme)による）',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[orkas.ai](https://orkas.ai)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[Orkasのプライバシー](https://orkas.ai/views/legal/privacy.html)',
          },
          {
            '項目': '価格',
            '入手方法': '無料。Lite $5.99、Pro $16.99、Max $29.99／月（[料金ページ](https://orkas.ai/pricing/)）',
          },
        ],
        note: '価格は米ドル表記です。日本での価格は地域や販売店によって異なります。自分のキーで使う提供元の料金は別です。インストーラーは約411〜520MBです。',
      },
      features: {
        id: 'key-features',
        title: 'プロジェクトが説明する機能',
        content: [
          '**以下はプロジェクトの説明で、未検証です。**',
        ],
        items: [
          '目標、記憶、ファイルを共有する**プロジェクトとToDo**。「Auto-advance」は次の項目に進みます。',
          'PCが起きている間に動く毎時〜毎月の**定期実行**。',
          '出典箇所を示す**ローカル文書ライブラリ**。',
          'Gmail、Google Drive、Notion、Slackなどの**コネクター**。初期設定では送信・投稿・削除前に確認します。',
          'カスタム互換エンドポイントでの**ローカルモデル**（Ollama、LM Studioなど）。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**2026年10月13日更新のプライバシーポリシーは、タスク、ファイル、設定は初期状態で端末に保存されるとしています。** 管理型のモデル、検索、メディア、コネクターや同期を使うと内容がOrkasのサーバーに届きます。ページ閲覧や一部の操作は匿名統計として収集され、コンテンツは学習に使わないとされています。',
          '利用規約は中華人民共和国の法律と、中国本土の運営法人の登記住所を管轄する裁判所を指定しています。また[README](https://github.com/Orkas-AI/Orkas#readme)は、オープンソース版がGitHubスター案内の表示とクリックを送信すると説明しています。',
        ],
        callouts: [
          {
            type: 'note',
            text: '開発元の説明です。PromptQuorumはコードも通信も監査していません。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '制限と未確認の点',
        items: [
          '**成果の質と信頼性**：未検証。',
          '**ローカルモデルの必要メモリ**：公式の数値はありません。',
          '**オフライン動作**：当サイトでは未確認。',
          '**定期実行にはPCの起動が必要**：電源が切れていると動きません。',
          '**返金**：規約では初回課金後の定期料金は返金されません（法定の消費者の権利を除く）。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[AionUi](/ja/power-local-llm/aionui-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': 'Apache-2.0／アプリ無料、モデル利用は別',
            '主な違い': 'ローカル・クラウドのモデルとエージェント向けUI',
          },
          {
            'アプリ': '[Eigent](/ja/power-local-llm/eigent-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': 'Apache-2.0／無料と有料',
            '主な違い': 'ファイル、ブラウザ、端末を扱うエージェント',
          },
          {
            'アプリ': '[OpenWork](/ja/power-local-llm/openwork-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': 'アプリはMIT、EEは別ライセンス／無料と有料',
            '主な違い': 'OpenCodeベース、自分のキーかOllama',
          },
        ],
        note: 'サインイン要件、ライセンス、価格は変わるため各公式で確認してください。成果は比較していません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'APIキーは必要ですか？',
            a: '最初は不要です。配布版には初期クレジットがあるとされています。',
          },
          {
            q: 'Orkas自体がローカルモデルですか？',
            a: 'いいえ。端末で動き、選んだモデルを呼び出します。',
          },
          {
            q: 'PCがスリープしても作業は続きますか？',
            a: 'いいえ。PCが起きていてOrkasが起動している必要があります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: '普段使うコーディングエージェントを含め、複数のエージェントをプロジェクト単位でまとめたい方に向いています。アカウントなしでローカルモデルを使うならソースビルドを前提にし、権限モードを確認してください。無人操作に実証済みの信頼性が必要な用途には向きません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Orkas公式サイト](https://orkas.ai)（2026年12月25日確認）。',
          '[README](https://github.com/Orkas-AI/Orkas#readme)と[リリース](https://github.com/Orkas-AI/Orkas/releases/latest)。',
          '[プライバシーポリシー](https://orkas.ai/views/legal/privacy.html)と[利用規約](https://orkas.ai/views/legal/terms.html)。',
          '[セキュリティページ](https://orkas.ai/security/)と[料金](https://orkas.ai/pricing/)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[AionUiレビュー](/ja/power-local-llm/aionui-review) — ローカル・クラウド対応のエージェントUI。',
          '[Eigentレビュー](/ja/power-local-llm/eigent-review) — オープンソースのエージェント作業環境。',
          '[OpenWorkレビュー](/ja/power-local-llm/openwork-review) — 手元のファイルで動くエージェント。',
          '[ローカルAIソフトウェア一覧](/ja/directory) — そのほかのローカルAIツール。',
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
    title: 'Orkas 评测：安装版首次启动需要登录账户',
    seoTitle: 'Orkas 评测：安装版首次启动时必须先登录账户',
    intro: '[Orkas](https://orkas.ai) 是采用 MIT 许可的桌面应用，由名为 Commander 的代理把目标拆成任务，再分给各专长代理。最新版本 3.5.1 发布于 2026 年 12 月 25 日。本文依据当天查阅的官网、政策和代码仓库撰写；PromptQuorum 未安装也未测试 Orkas。',
    metaDescription: 'Orkas 评测：开源的多代理桌面应用。安装版首次启动要求登录账户，只有从源码运行的版本没有账户体系。本文介绍数据流向、权限模式与收费方案。',
    twitterDescription: 'Orkas 在桌面上运行一组 AI 代理。哪些功能需要账户、哪些留在本机、哪些会发到服务器。',
    audience: '适合正在考虑代理应用、想知道无账户能做什么、哪些在本地运行以及费用的读者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'orkas 评测',
    targetKeywords: [
      'orkas 评测',
      'orkas ai 代理',
      'orkas 应用',
      '本地多代理桌面应用',
      'claude cowork 开源替代',
      'orkas 本地模型',
      'orkas 价格',
    ],
    current_models_mentioned: [
      'Claude',
      'GPT',
      'Gemini',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Apple Silicon',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**据项目 README，macOS 和 Windows 安装版首次启动会要求登录；从源码运行的版本没有账户。** **Orkas 是代理的调度工具而非模型：需要内置云模型、你自己的服务商密钥或本地接口之一。**',
    quickAnswerTop: {
      zh: {
        question: 'Orkas 能完全离线使用吗？',
        answer: '项目称可以，但仅限从源码运行并接入本地的 OpenAI 或 Anthropic 兼容模型接口。打包版需要登录，云端模型需要联网。',
        bullets: [
          '有免费方案和初始额度，另有付费方案。',
          '安装包支持 macOS 12+ 和 Windows 10+；Linux 需从源码运行。',
          '对话和文件默认保存在本机磁盘。',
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
        label: '安装 Orkas 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Orkas 是什么？',
        anchor: 'what-is-orkas',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '项目自述的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '局限与未核实之处',
        anchor: 'who-should-not-use',
      },
      {
        label: '同类产品与替代方案',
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
            text: 'Orkas 是一款协调多个 AI 代理（包括你已有的命令行代理）完成多步骤工作的桌面应用。',
          },
          {
            type: 'plain-terms',
            text: '你说明目标，一个代理做计划，其他代理在你的电脑上分工完成。思考部分由你接入的模型承担。',
          },
        ],
        items: [
          '维护情况：3.5.1 版发布于 2026 年 12 月 25 日。',
          '许可：公开代码为 MIT。',
          '账户：安装版需要，源码版不需要。',
          '费用：有免费方案；美元价格每月 $5.99 起。',
          '权限：默认模式在敏感操作前询问，但有一种模式不询问。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据官网、政策和代码仓库。PromptQuorum 未安装或测试 Orkas，不评价代理的产出质量。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Orkas 之前',
        content: '**把真实文件交给它之前，先确认账户要求、权限模式和模型请求的去向。**',
        items: [
          '账户：据 [README](https://github.com/Orkas-AI/Orkas#readme)，打包版首次启动要求登录，源码版没有账户层。',
          '权限：[安全页面](https://orkas.ai/security/)列出三种本地访问模式；默认模式会确认敏感的文件或终端操作，“all-files auto” 则不确认。',
          '模型路径：用自己的密钥时请求直接发给服务商；据[隐私政策](https://orkas.ai/views/legal/privacy.html)，内置 Orkas 模型等托管功能会把内容发到 Orkas 服务器和上游服务商。',
          '用户报告：一条[未关闭的 issue](https://github.com/Orkas-AI/Orkas/issues/174)称，1.9.5 版配合本地 Qwen3 8B 模型时，代理声称已获授权并完成步骤，但用户无法核实。请对照文件检查代理的说法。',
          '替代方案：[AionUi](/zh/power-local-llm/aionui-review)、[Eigent](/zh/power-local-llm/eigent-review) 或 [OpenWork](/zh/power-local-llm/openwork-review)。',
        ],
        note: '该 issue 为单个用户的陈述，并非已确认的缺陷。维护者回复将进行评估。本文不构成法律建议。',
      },
      overview: {
        id: 'what-is-orkas',
        title: 'Orkas 是什么？',
        content: [
          '**Orkas 是开源多代理桌面应用：Commander 制定计划，并调派 16 个内置专长代理处理研究、内容、代码、办公文件和电商工作。** 若已安装，它还能以本地会话方式调用 Claude Code、Codex、OpenCode、OpenClaw 和 Hermes-Agent。',
          '代码位于 [Orkas-AI/Orkas](https://github.com/Orkas-AI/Orkas)。据 [README](https://github.com/Orkas-AI/Orkas#readme)，共享项目、云同步和网页应用发布仅打包版提供。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**macOS 和 Windows 有安装包；Linux 需从源码运行。**',
        ],
        columns: [
          '项目',
          '获取方法',
        ],
        rows: [
          {
            '项目': '安装包（项目推荐）',
            '获取方法': '[下载](https://orkas.ai/download/)，macOS 12+（Apple Silicon 与 Intel）和 Windows 10+',
          },
          {
            '项目': '发布文件',
            '获取方法': '[GitHub 发布页](https://github.com/Orkas-AI/Orkas/releases/latest)',
          },
          {
            '项目': '从源码运行',
            '获取方法': 'Node 22.12+；macOS、Windows 或 glibc 2.34+ 的 Linux（见 [README](https://github.com/Orkas-AI/Orkas#readme)）',
          },
          {
            '项目': '官网',
            '获取方法': '[orkas.ai](https://orkas.ai)',
          },
          {
            '项目': '隐私政策',
            '获取方法': '[Orkas 隐私政策](https://orkas.ai/views/legal/privacy.html)',
          },
          {
            '项目': '价格',
            '获取方法': '免费；Lite $5.99、Pro $16.99、Max $29.99 每月（见[价格页](https://orkas.ai/pricing/)）',
          },
        ],
        note: '价格为美元订阅价，用自己密钥接入的服务商另行收费。安装包约 411 至 520 MB。',
      },
      features: {
        id: 'key-features',
        title: '项目自述的功能',
        content: [
          '**以下为项目自述，本站未测试。**',
        ],
        items: [
          '带共享目标、记忆和文件的**项目与待办**，“Auto-advance” 可自动接下一项。',
          '电脑保持唤醒时按小时到月运行的**定时任务**。',
          '回答附原文出处的**本地文档库**。',
          'Gmail、Google Drive、Notion、Slack 等**连接器**；默认在发送、发布或删除前询问。',
          '通过自定义兼容接口使用 Ollama、LM Studio 等**本地模型**。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**2026 年 10 月 13 日更新的隐私政策称，任务、文件和代理设置默认保存在你的设备上。** 选择托管模型、搜索、媒体、连接器或开启同步时，内容会到达 Orkas 服务器。页面浏览和部分应用内事件以匿名统计方式收集，政策称不用你的内容训练模型。',
          '服务条款指定适用中华人民共和国法律，并由中国大陆运营主体注册地有管辖权的法院处理争议。[README](https://github.com/Orkas-AI/Orkas#readme) 还说明开源版会上报 GitHub 加星邀请的展示与点击。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为开发方声明。PromptQuorum 未审计代码或网络流量。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '局限与未核实之处',
        items: [
          '**代理产出质量与可靠性**：未测试。',
          '**本地模型内存需求**：项目未给出 RAM 数值。',
          '**离线运行**：本站未验证。',
          '**定时任务要求电脑唤醒**：关机时不运行。',
          '**退款**：条款称首次扣费后订阅费不退，法定消费者权利除外。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类产品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[AionUi](/zh/power-local-llm/aionui-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': 'Apache-2.0／应用免费，模型费用另计',
            '主要区别': '用于本地或云端模型与代理的桌面界面',
          },
          {
            '应用': '[Eigent](/zh/power-local-llm/eigent-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': 'Apache-2.0／免费及付费',
            '主要区别': '操作文件、浏览器和终端的单代理或团队',
          },
          {
            '应用': '[OpenWork](/zh/power-local-llm/openwork-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '应用 MIT，EE 另行许可／免费及付费',
            '主要区别': '基于 OpenCode，自备密钥或 Ollama',
          },
        ],
        note: '登录要求、许可与价格会变化，请以各项目为准。本站未比较产出结果。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '需要 API 密钥吗？',
            a: '起步不需要：项目称打包版附带初始额度。',
          },
          {
            q: 'Orkas 本身是本地模型吗？',
            a: '不是。它在本机运行并调用你选择的模型。',
          },
          {
            q: '笔记本休眠后还会继续工作吗？',
            a: '不会。项目称电脑须保持唤醒且 Orkas 在运行。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你想按项目组织多个代理（包括常用的编程代理），Orkas 值得考虑。若要无账户并只用本地模型，请按源码版来规划，并检查权限模式。对无人值守操作要求经过验证的可靠性时，它不太合适。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Orkas 官网](https://orkas.ai)，2026 年 12 月 25 日查阅。',
          '[README](https://github.com/Orkas-AI/Orkas#readme) 与[发布页](https://github.com/Orkas-AI/Orkas/releases/latest)。',
          '[隐私政策](https://orkas.ai/views/legal/privacy.html)与[服务条款](https://orkas.ai/views/legal/terms.html)。',
          '[安全页面](https://orkas.ai/security/)与[价格](https://orkas.ai/pricing/)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[AionUi 评测](/zh/power-local-llm/aionui-review) — 支持本地与云端模型的代理界面。',
          '[Eigent 评测](/zh/power-local-llm/eigent-review) — 开源代理工作台。',
          '[OpenWork 评测](/zh/power-local-llm/openwork-review) — 在自己文件上工作的代理。',
          '[本地 AI 软件目录](/zh/directory) — 更多本地 AI 工具。',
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
    title: 'مراجعة Orkas: نسخة التثبيت تتطلب تسجيل الدخول',
    seoTitle: 'مراجعة Orkas: نسخة التثبيت تطلب تسجيل الدخول أولاً',
    intro: '[Orkas](https://orkas.ai) تطبيق سطح مكتب برخصة MIT يقسّم فيه وكيل «Commander» الهدف إلى مهام ويوزّعها على وكلاء متخصصين. أحدث إصدار 3.5.1 بتاريخ 25 ديسمبر 2026. تستند هذه المراجعة إلى الموقع والسياسات والمستودع، وقد قُرئت في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum التطبيق ولم تختبره.',
    metaDescription: 'مراجعة Orkas: تطبيق مفتوح المصدر بعدة وكلاء ذكاء اصطناعي. نسخة التثبيت تطلب تسجيل الدخول، والبناء من المصدر وحده يعمل دون حساب.',
    twitterDescription: 'يشغّل Orkas فريقاً من الوكلاء على جهازك. ما يحتاج إلى حساب، وما يبقى محلياً، وما يصل إلى خوادمه.',
    audience: 'لمن يدرس تطبيق وكلاء ويريد معرفة ما يعمل دون حساب وما يبقى محلياً وكم يكلّف.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة orkas',
    targetKeywords: [
      'مراجعة orkas',
      'وكلاء orkas',
      'تطبيق orkas',
      'وكلاء متعددون محليون',
      'بديل مفتوح المصدر لـ claude cowork',
      'orkas نموذج محلي',
      'أسعار orkas',
    ],
    current_models_mentioned: [
      'Claude',
      'GPT',
      'Gemini',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Apple Silicon',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**بحسب README المشروع، تطلب نسخة التثبيت على macOS وWindows تسجيل الدخول عند أول تشغيل؛ أما البناء من المصدر فلا حساب فيه.** **Orkas منسّق وكلاء وليس نموذجاً: يحتاج إلى النموذج السحابي المدمج أو مفتاح مزوّدك أو نقطة وصول محلية.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Orkas دون اتصال تماماً؟',
        answer: 'بحسب المشروع نعم، لكن فقط في البناء من المصدر مع نقطة وصول لنموذج محلي متوافقة مع OpenAI أو Anthropic. النسخة الجاهزة تتطلب تسجيل الدخول والنماذج السحابية تحتاج إلى شبكة.',
        bullets: [
          'خطة مجانية برصيد أولي، وتوجد خطط مدفوعة.',
          'مثبّتات لـ macOS 12+ وWindows 10+؛ وعلى Linux من المصدر.',
          'تبقى المحادثات والملفات على قرصك افتراضياً.',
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
        label: 'قبل تثبيت Orkas',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Orkas؟',
        anchor: 'what-is-orkas',
      },
      {
        label: 'طرق الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'الميزات كما يذكرها المشروع',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'الحدود وما لم نتحقق منه',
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
            text: 'Orkas تطبيق سطح مكتب ينسّق عدة وكلاء، بينهم وكلاء سطر الأوامر لديك، لإنجاز أعمال متعددة الخطوات.',
          },
          {
            type: 'plain-terms',
            text: 'تصف الهدف فيخطط وكيل وينفّذ الآخرون الأجزاء على جهازك. ويأتي التفكير من النموذج الذي تربطه.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 3.5.1 في 25 ديسمبر 2026.',
          'الرخصة: MIT للشيفرة العامة.',
          'الحساب: تشترطه نسخة التثبيت لا البناء من المصدر.',
          'التكلفة: خطة مجانية، وأسعار بالدولار من $5.99 شهرياً.',
          'الصلاحيات: الوضع الافتراضي يسأل قبل العمليات الحساسة، وأحد الأوضاع لا يسأل.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استناداً إلى الموقع والسياسات والمستودع. لم تثبّت PromptQuorum التطبيق ولم تختبره، ولا تقيّم جودة عمل الوكلاء.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Orkas',
        content: '**تحقق من شرط الحساب ووضع الصلاحيات ومسار طلباتك قبل أن تمنح Orkas ملفات حقيقية.**',
        items: [
          'الحساب: بحسب [README](https://github.com/Orkas-AI/Orkas#readme) تطلب النسخة الجاهزة تسجيل الدخول عند أول تشغيل، ولا توجد طبقة حسابات في البناء من المصدر.',
          'الصلاحيات: تذكر [صفحة الأمان](https://orkas.ai/security/) ثلاثة أوضاع للوصول المحلي؛ الافتراضي يطلب تأكيد العمليات الحساسة على الملفات أو الطرفية، ووضع «all-files auto» لا يطلب.',
          'مسار النموذج: بمفتاحك تذهب الطلبات مباشرة إلى المزوّد؛ أما نموذج Orkas المدمج والخدمات المُدارة فترسل المحتوى إلى خوادم Orkas ومزوّدين آخرين بحسب [سياسة الخصوصية](https://orkas.ai/views/legal/privacy.html).',
          'بلاغ مستخدم: يقول [بلاغ مفتوح](https://github.com/Orkas-AI/Orkas/issues/174) إن الإصدار 1.9.5 مع نموذج Qwen3 8B محلي أبلغ عن موافقات وخطوات منجزة لم يمكن التحقق منها. راجع ادعاءات الوكيل في الملفات.',
          'البدائل: [AionUi](/ar/power-local-llm/aionui-review) أو [Eigent](/ar/power-local-llm/eigent-review) أو [OpenWork](/ar/power-local-llm/openwork-review).',
        ],
        note: 'البلاغ رواية مستخدم واحد وليس عيباً مؤكداً. وردّ القائمون على المشروع بأنهم سيقيّمونه. وهذا ليس استشارة قانونية.',
      },
      overview: {
        id: 'what-is-orkas',
        title: 'ما هو Orkas؟',
        content: [
          '**Orkas تطبيق مفتوح المصدر متعدد الوكلاء: يخطط Commander ويوزّع العمل على 16 وكيلاً متخصصاً مدمجاً للبحث والمحتوى والبرمجة وملفات المكتب والتجارة الإلكترونية.** ويمكنه تشغيل Claude Code وCodex وOpenCode وOpenClaw وHermes-Agent كجلسات محلية إن كانت مثبتة.',
          'الشيفرة في [Orkas-AI/Orkas](https://github.com/Orkas-AI/Orkas). بحسب [README](https://github.com/Orkas-AI/Orkas#readme) لا تتوفر المشاريع المشتركة والمزامنة السحابية ونشر تطبيقات الويب إلا في النسخة الجاهزة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول عليه',
        content: [
          '**يوفّر Orkas مثبّتات لـ macOS وWindows، ويُشغَّل من المصدر على Linux.**',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'المثبّت (يوصي به المشروع)',
            'كيفية الحصول عليه': '[التنزيل](https://orkas.ai/download/)، macOS 12+ (Apple Silicon وIntel) وWindows 10+',
          },
          {
            'الخيار': 'ملفات الإصدار',
            'كيفية الحصول عليه': '[إصدارات GitHub](https://github.com/Orkas-AI/Orkas/releases/latest)',
          },
          {
            'الخيار': 'من المصدر',
            'كيفية الحصول عليه': 'Node 22.12+؛ macOS أو Windows أو Linux مع glibc 2.34+ بحسب [README](https://github.com/Orkas-AI/Orkas#readme)',
          },
          {
            'الخيار': 'الموقع',
            'كيفية الحصول عليه': '[orkas.ai](https://orkas.ai)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيفية الحصول عليه': '[خصوصية Orkas](https://orkas.ai/views/legal/privacy.html)',
          },
          {
            'الخيار': 'السعر',
            'كيفية الحصول عليه': 'مجاني؛ Lite $5.99 وPro $16.99 وMax $29.99 شهرياً بحسب [صفحة الأسعار](https://orkas.ai/pricing/)',
          },
        ],
        note: 'هذه أسعار اشتراك بالدولار الأمريكي، ومزوّدو النماذج الذين تربطهم بمفتاحك يحاسبونك بشكل منفصل. حجم المثبّتات نحو 411 إلى 520 MB.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات كما يذكرها المشروع',
        content: [
          '**ميزات كما يصفها المشروع ولم تُختبر هنا.**',
        ],
        items: [
          '**مشاريع ومهام** بأهداف وذاكرة وملفات مشتركة؛ و«Auto-advance» يبدأ المهمة التالية.',
          '**أتمتة مجدولة** من كل ساعة إلى كل شهر ما دام الحاسوب مستيقظاً.',
          '**مكتبة مستندات محلية** بإجابات تستشهد بالمقاطع.',
          '**موصلات** مثل Gmail وGoogle Drive وNotion وSlack؛ ويسأل افتراضياً قبل الإرسال أو النشر أو الحذف.',
          '**نماذج محلية** مثل Ollama أو LM Studio عبر نقطة وصول متوافقة مخصصة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تقول سياسة الخصوصية المحدّثة في 13 أكتوبر 2026 إن المهام والملفات وإعدادات الوكلاء تبقى على جهازك افتراضياً.** يصل المحتوى إلى خوادم Orkas إذا اخترت النماذج أو البحث أو الوسائط أو الموصلات المُدارة أو فعّلت المزامنة. تُجمع مشاهدات الصفحات وبعض الأحداث كإحصاءات مجهولة، ولا يُدرَّب على محتواك بحسب السياسة.',
          'تنص الشروط على قانون جمهورية الصين الشعبية ومحاكم العنوان المسجل للجهة المشغّلة في البر الرئيسي الصيني. ويذكر [README](https://github.com/Orkas-AI/Orkas#readme) أيضاً أن النسخة المفتوحة ترسل بيانات ظهور دعوة منح النجمة على GitHub والنقر عليها.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المطوّر. لم تدقق PromptQuorum الشيفرة ولا حركة الشبكة.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'الحدود وما لم نتحقق منه',
        items: [
          '**جودة الوكلاء وموثوقيتهم:** لم تُختبر.',
          '**ذاكرة النماذج المحلية:** لا يذكر المشروع رقماً للذاكرة.',
          '**العمل دون اتصال:** لم نتحقق منه.',
          '**الأتمتة تحتاج إلى حاسوب مستيقظ:** لا يعمل شيء وهو مطفأ.',
          '**الاسترداد:** بحسب الشروط لا تُرد رسوم الاشتراك بعد أول خصم، باستثناء حقوقك القانونية كمستهلك.',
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
            'التطبيق': '[AionUi](/ar/power-local-llm/aionui-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'Apache-2.0 / التطبيق مجاني والنماذج إضافية',
            'الفرق الرئيسي': 'واجهة سطح مكتب لنماذج ووكلاء محليين أو سحابيين',
          },
          {
            'التطبيق': '[Eigent](/ar/power-local-llm/eigent-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'Apache-2.0 / مجاني ومدفوع',
            'الفرق الرئيسي': 'وكيل أو فريق يعمل على الملفات والمتصفح والطرفية',
          },
          {
            'التطبيق': '[OpenWork](/ar/power-local-llm/openwork-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'تطبيق MIT ورخصة EE منفصلة / مجاني ومدفوع',
            'الفرق الرئيسي': 'مبني على OpenCode، بمفاتيحك أو Ollama',
          },
        ],
        note: 'تتغير شروط الدخول والرخص والأسعار فتحقق من كل مشروع. لم نقارن النتائج.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل أحتاج إلى مفتاح API؟',
            a: 'ليس في البداية: يقول المشروع إن التطبيق يأتي برصيد أولي.',
          },
          {
            q: 'هل Orkas نموذج محلي؟',
            a: 'لا. يعمل على جهازك ويستدعي النموذج الذي تختاره.',
          },
          {
            q: 'هل يستمر العمل إذا نام الحاسوب؟',
            a: 'لا. يجب أن يبقى الحاسوب مستيقظاً وOrkas يعمل.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Orkas من يريد تنظيم عدة وكلاء، ومنهم وكلاء البرمجة لديه، حول المشاريع. إن أردت نماذج محلية دون حساب فخطط للبناء من المصدر وتحقق من وضع الصلاحيات. وهو أقل ملاءمة لمن يشترط موثوقية مثبتة للعمليات دون إشراف.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Orkas](https://orkas.ai)، قُرئ في 25 ديسمبر 2026.',
          '[README](https://github.com/Orkas-AI/Orkas#readme) و[الإصدارات](https://github.com/Orkas-AI/Orkas/releases/latest).',
          '[سياسة الخصوصية](https://orkas.ai/views/legal/privacy.html) و[الشروط](https://orkas.ai/views/legal/terms.html).',
          '[صفحة الأمان](https://orkas.ai/security/) و[الأسعار](https://orkas.ai/pricing/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة AionUi](/ar/power-local-llm/aionui-review) — واجهة وكلاء لنماذج محلية وسحابية.',
          '[مراجعة Eigent](/ar/power-local-llm/eigent-review) — بيئة وكلاء مفتوحة المصدر.',
          '[مراجعة OpenWork](/ar/power-local-llm/openwork-review) — وكلاء على ملفاتك.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — أدوات ذكاء محلي أخرى.',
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
    title: 'Orkas 리뷰: 설치판은 로그인이 필요합니다',
    seoTitle: 'Orkas 리뷰: 설치판은 처음 실행에 로그인이 필요',
    intro: '[Orkas](https://orkas.ai)는 MIT 라이선스의 데스크톱 앱으로, “Commander” 에이전트가 목표를 할 일로 나누어 전문 에이전트에게 맡깁니다. 최신 버전 3.5.1은 2026년 12월 25일에 공개되었습니다. 이 글은 같은 날 확인한 공식 사이트, 정책, 저장소를 바탕으로 하며 PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Orkas 리뷰: 여러 AI 에이전트를 쓰는 오픈소스 앱입니다. 설치판은 로그인을 요구하며, 계정 없이 쓰려면 소스에서 실행해야 합니다.',
    twitterDescription: 'Orkas는 데스크톱에서 AI 에이전트 팀을 실행합니다. 계정이 필요한 것, 로컬에 남는 것, 서버로 가는 것을 정리합니다.',
    audience: '에이전트 앱을 검토하며 계정 없이 가능한 범위, 로컬 실행 범위, 비용을 알고 싶은 분을 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'orkas 리뷰',
    targetKeywords: [
      'orkas 리뷰',
      'orkas ai 에이전트',
      'orkas 앱',
      '로컬 멀티 에이전트',
      'claude cowork 오픈소스 대안',
      'orkas 로컬 모델',
      'orkas 가격',
    ],
    current_models_mentioned: [
      'Claude',
      'GPT',
      'Gemini',
      'DeepSeek',
      'Qwen',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Apple Silicon',
      'Windows PC',
      'Linux PC',
    ],
    leadAnswerBlock: '**프로젝트 README에 따르면 macOS와 Windows 설치판은 처음 실행할 때 로그인을 요구하며, 소스에서 실행한 빌드에는 계정이 없습니다.** **Orkas는 모델이 아니라 에이전트 조율 도구이므로 내장 클라우드 모델, 본인의 API 키, 로컬 엔드포인트 중 하나가 필요합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Orkas는 완전히 오프라인으로 쓸 수 있습니까?',
        answer: '프로젝트에 따르면 가능하지만, 소스에서 실행하고 OpenAI 또는 Anthropic 호환 로컬 모델 엔드포인트를 쓰는 경우에 한합니다. 설치판은 로그인이 필요하고 클라우드 모델은 네트워크가 필요합니다.',
        bullets: [
          '초기 크레딧이 있는 무료 요금제와 유료 요금제가 있습니다.',
          'macOS 12+와 Windows 10+는 설치 파일, Linux는 소스 실행입니다.',
          '대화와 파일은 기본적으로 내 디스크에 저장됩니다.',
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
        label: 'Orkas 설치 전 확인 사항',
        anchor: 'before-you-install',
      },
      {
        label: 'Orkas란?',
        anchor: 'what-is-orkas',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '프로젝트가 설명하는 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보 보호',
        anchor: 'privacy',
      },
      {
        label: '한계와 확인하지 못한 점',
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
            text: 'Orkas는 이미 쓰는 명령줄 에이전트를 포함해 여러 AI 에이전트를 조율해 여러 단계 작업을 처리하는 데스크톱 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '목표를 말하면 한 에이전트가 계획하고 다른 에이전트가 컴퓨터에서 나누어 수행합니다. 추론은 연결한 AI 모델이 담당합니다.',
          },
        ],
        items: [
          '유지 관리: 3.5.1 버전이 2026년 12월 25일 공개되었습니다.',
          '라이선스: 공개 코드는 MIT.',
          '계정: 설치판은 필요, 소스 빌드는 불필요.',
          '비용: 무료 요금제, 미국 달러 가격은 월 $5.99부터.',
          '권한: 기본 모드는 민감한 작업 전에 묻지만 묻지 않는 모드도 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '공식 사이트, 정책, 저장소를 바탕으로 합니다. PromptQuorum은 설치하거나 시험하지 않았으며 에이전트 결과물의 품질은 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Orkas 설치 전 확인 사항',
        content: '**실제 파일을 맡기기 전에 계정 조건, 권한 모드, 모델 요청 경로를 확인하십시오.**',
        items: [
          '계정: [README](https://github.com/Orkas-AI/Orkas#readme)에 따르면 설치판은 첫 실행에 로그인을 요구하고, 소스 빌드에는 계정 계층이 없습니다.',
          '권한: [보안 페이지](https://orkas.ai/security/)는 로컬 접근 모드 3가지를 안내합니다. 기본 모드는 민감한 파일·셸 작업을 확인하고, “all-files auto”는 확인하지 않습니다.',
          '모델 경로: 본인 키를 쓰면 요청이 공급자에게 직접 갑니다. 내장 Orkas 모델 등 관리형 기능은 [개인정보 처리방침](https://orkas.ai/views/legal/privacy.html)에 따라 내용을 Orkas 서버와 상위 공급자에게 보냅니다.',
          '사용자 보고: [미해결 이슈](https://github.com/Orkas-AI/Orkas/issues/174)는 1.9.5 버전에서 로컬 Qwen3 8B 모델을 썼을 때 확인되지 않는 승인과 완료 작업이 보고되었다고 합니다. 에이전트의 주장은 파일로 확인하십시오.',
          '대안: [AionUi](/ko/power-local-llm/aionui-review), [Eigent](/ko/power-local-llm/eigent-review), [OpenWork](/ko/power-local-llm/openwork-review).',
        ],
        note: '해당 이슈는 한 사용자의 보고이며 확인된 결함이 아닙니다. 개발진은 검토하겠다고 답했습니다. 이는 법률 자문이 아닙니다.',
      },
      overview: {
        id: 'what-is-orkas',
        title: 'Orkas란?',
        content: [
          '**Orkas는 오픈소스 멀티 에이전트 앱으로, Commander가 계획을 세우고 조사, 콘텐츠, 코드, 오피스 파일, 전자상거래를 맡는 16개 내장 에이전트를 배정합니다.** 설치되어 있다면 Claude Code, Codex, OpenCode, OpenClaw, Hermes-Agent도 로컬 세션으로 실행합니다.',
          '코드는 [Orkas-AI/Orkas](https://github.com/Orkas-AI/Orkas)에 있습니다. [README](https://github.com/Orkas-AI/Orkas#readme)에 따르면 공유 프로젝트, 클라우드 동기화, 웹 앱 게시는 설치판에만 있습니다. README는 한국어판도 제공합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**macOS와 Windows는 설치 파일이 있고, Linux는 소스에서 실행합니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': '설치 파일(프로젝트 권장)',
            '받는 방법': '[다운로드](https://orkas.ai/download/), macOS 12+(Apple Silicon·Intel)와 Windows 10+',
          },
          {
            '항목': '릴리스 파일',
            '받는 방법': '[GitHub 릴리스](https://github.com/Orkas-AI/Orkas/releases/latest)',
          },
          {
            '항목': '소스 실행',
            '받는 방법': 'Node 22.12+, macOS·Windows·glibc 2.34+ Linux([README](https://github.com/Orkas-AI/Orkas#readme))',
          },
          {
            '항목': '공식 사이트',
            '받는 방법': '[orkas.ai](https://orkas.ai)',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 방법': '[Orkas 개인정보 처리방침](https://orkas.ai/views/legal/privacy.html)',
          },
          {
            '항목': '가격',
            '받는 방법': '무료, Lite $5.99·Pro $16.99·Max $29.99/월([요금 페이지](https://orkas.ai/pricing/))',
          },
        ],
        note: '가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. 본인 키로 연결한 공급자는 별도로 청구합니다. 설치 파일은 약 411~520 MB입니다.',
      },
      features: {
        id: 'key-features',
        title: '프로젝트가 설명하는 기능',
        content: [
          '**프로젝트가 설명하는 기능이며 시험하지 않았습니다.**',
        ],
        items: [
          '목표, 기억, 파일을 공유하는 **프로젝트와 할 일**. “Auto-advance”는 다음 항목을 이어서 처리합니다.',
          '컴퓨터가 깨어 있는 동안 시간별~월별로 실행되는 **예약 자동화**.',
          '원문 위치를 인용해 답하는 **로컬 문서 라이브러리**.',
          'Gmail, Google Drive, Notion, Slack 등의 **커넥터**. 기본적으로 전송·게시·삭제 전에 묻습니다.',
          '사용자 지정 호환 엔드포인트를 통한 Ollama, LM Studio 등의 **로컬 모델**.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보 보호',
        content: [
          '**2026년 10월 13일 갱신된 개인정보 처리방침은 작업, 파일, 에이전트 설정이 기본적으로 기기에 남는다고 밝힙니다.** 관리형 모델, 검색, 미디어, 커넥터를 선택하거나 동기화를 켜면 내용이 Orkas 서버에 도달합니다. 페이지 조회와 일부 앱 이벤트는 익명 통계로 수집되며, 콘텐츠는 모델 학습에 쓰지 않는다고 합니다.',
          '이용약관은 중화인민공화국 법률과 중국 본토 운영 법인의 등록 주소 관할 법원을 지정합니다. [README](https://github.com/Orkas-AI/Orkas#readme)는 오픈소스 앱이 GitHub 별 요청 화면의 표시와 클릭을 보고한다고도 밝힙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '개발사의 설명입니다. PromptQuorum은 코드와 네트워크 트래픽을 감사하지 않았습니다.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '한계와 확인하지 못한 점',
        items: [
          '**결과 품질과 신뢰성**: 시험하지 않았습니다.',
          '**로컬 모델 메모리**: 프로젝트가 RAM 수치를 밝히지 않습니다.',
          '**오프라인 동작**: 확인하지 않았습니다.',
          '**자동화에는 깨어 있는 컴퓨터가 필요**: 꺼져 있으면 실행되지 않습니다.',
          '**환불**: 약관상 첫 결제 후 구독료는 환불되지 않습니다(법정 소비자 권리 제외).',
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
            '앱': '[AionUi](/ko/power-local-llm/aionui-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': 'Apache-2.0 / 앱 무료, 모델 비용 별도',
            '주요 차이': '로컬·클라우드 모델과 에이전트용 데스크톱 화면',
          },
          {
            '앱': '[Eigent](/ko/power-local-llm/eigent-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': 'Apache-2.0 / 무료·유료',
            '주요 차이': '파일, 브라우저, 터미널을 다루는 에이전트',
          },
          {
            '앱': '[OpenWork](/ko/power-local-llm/openwork-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '앱은 MIT, EE는 별도 / 무료·유료',
            '주요 차이': 'OpenCode 기반, 본인 키 또는 Ollama',
          },
        ],
        note: '로그인 조건, 라이선스, 가격은 바뀌므로 각 프로젝트에서 확인하십시오. 결과는 비교하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'API 키가 필요합니까?',
            a: '처음에는 필요 없습니다. 설치판에 초기 크레딧이 있다고 합니다.',
          },
          {
            q: 'Orkas 자체가 로컬 모델입니까?',
            a: '아닙니다. 내 기기에서 실행되며 선택한 모델을 호출합니다.',
          },
          {
            q: '노트북이 절전 상태여도 작업이 계속됩니까?',
            a: '아닙니다. 컴퓨터가 깨어 있고 Orkas가 실행 중이어야 합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: '이미 쓰는 코딩 에이전트를 포함해 여러 에이전트를 프로젝트 중심으로 묶고 싶다면 Orkas가 맞습니다. 계정 없이 로컬 모델만 쓰려면 소스 빌드를 전제로 하고 권한 모드를 확인하십시오. 무인 작업에 검증된 신뢰성이 필요하다면 적합하지 않습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Orkas 공식 사이트](https://orkas.ai), 2026년 12월 25일 확인.',
          '[README](https://github.com/Orkas-AI/Orkas#readme)와 [릴리스](https://github.com/Orkas-AI/Orkas/releases/latest).',
          '[개인정보 처리방침](https://orkas.ai/views/legal/privacy.html)과 [이용약관](https://orkas.ai/views/legal/terms.html).',
          '[보안 페이지](https://orkas.ai/security/)와 [요금](https://orkas.ai/pricing/).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[AionUi 리뷰](/ko/power-local-llm/aionui-review) — 로컬·클라우드 모델용 에이전트 화면.',
          '[Eigent 리뷰](/ko/power-local-llm/eigent-review) — 오픈소스 에이전트 작업 공간.',
          '[OpenWork 리뷰](/ko/power-local-llm/openwork-review) — 내 파일에서 일하는 에이전트.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구.',
        ],
      },
    },
  },
}
