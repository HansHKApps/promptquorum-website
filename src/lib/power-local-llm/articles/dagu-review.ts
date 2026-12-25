// Dagu review — added 2026-12-25. Facts and sources: docs/name-search-facts/dagu.md. Not installed or tested by PromptQuorum.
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
    originalSource: 'https://dagu.sh',
    nugget: {
      angle: 'every user is an admin in the free edition',
      fact: 'The pricing page lists the free Community edition with unlimited users who are all admins; role-based access control, SSO and audit logging need a Team or Pro license.',
      sourceUrl: 'https://dagu.sh/pricing',
      readDate: '2026-12-25',
    },
    heroImage: '/images/dagu-review-hero-en.webp',
    title: 'Dagu Review: Every User Is an Admin in the Free Edition',
    seoTitle: 'Dagu Review: Every User Is an Admin in the Free Edition',
    intro: 'Dagu is an open-source workflow engine: you describe jobs in YAML files and it schedules, runs and logs them on your own machines. This review is based on the project website, pricing page, repository and privacy policy, read on 25 December 2026; PromptQuorum has not installed or tested Dagu.',
    metaDescription: 'Dagu runs YAML workflows with a web interface on your own machines. What the free edition leaves out, how local models connect and what to check first.',
    twitterDescription: 'Dagu runs YAML workflows with a web interface on your own machines. What the free edition leaves out, how local models connect and what to check first.',
    audience: 'People who schedule scripts or containers, want a web interface for them and may add a step that calls a local model.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Dagu review',
    targetKeywords: [
      'dagu review',
      'dagu workflow',
      'dagu ollama',
      'dagu rbac',
      'self-hosted workflow engine',
      'dagu vs n8n',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Dagu turns scripts into scheduled workflows on your own computers.** **In the free Community edition every user is an admin, so give accounts only to people you trust with everything.**',
    quickAnswerTop: {
      en: {
        question: 'Can Dagu workflows use a local model?',
        answer: 'Yes: a chat step can point at Ollama, vLLM, llama.cpp or LocalAI, according to the project’s source code.',
        bullets: [
          'One program with a web interface, no external database.',
          'Community edition is free under GPL 3.0.',
          'No model is bundled.',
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
        label: 'Before You Install Dagu',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Dagu?',
        anchor: 'what-is-dagu',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features and Local Models',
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
            text: 'Dagu is a self-hosted workflow engine that runs tasks defined in YAML and shows them in a web interface.',
          },
          {
            type: 'plain-terms',
            text: 'You write down which commands run in which order, and Dagu runs them on time, retries failures and keeps the logs.',
          },
        ],
        items: [
          'Maintenance: version 2.31.1 was released on 20 December 2026 and the code was last changed on 25 December 2026, so no stale-project warning applies.',
          'Systems: macOS, Windows and Linux, plus Docker and Kubernetes.',
          'Steps: shell commands, containers, SSH, chat models and human approval tasks.',
          'Maker: the dagucloud organisation on GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Read on 25 December 2026; reliability and throughput claims were not tested.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Dagu',
        content: '**Decide who gets an account and where the workflows may reach.**',
        items: [
          'The [pricing page](https://dagu.sh/pricing) shows that the Community edition makes all users admins. Role-based access, single sign-on and audit logging need a Team (50 US dollars a month) or Pro (150 US dollars a month) plan.',
          'Workflows run real commands. The [README](https://github.com/dagucloud/dagu#readme) warns that mounting the Docker socket gives them control of the host.',
          'A local model address such as localhost points to the Dagu host; per the [connection spec](https://github.com/dagucloud/dagu/blob/v2.31.1/specs/093-model-connections.md), a run on a separate worker fails with it.',
          'The desktop app is still marked beta; the command-line program is the longer-standing route.',
        ],
        note: 'Prices and terms are those on the maker’s site on the reading date.',
      },
      overview: {
        id: 'what-is-dagu',
        title: 'What Is Dagu?',
        content: [
          '**Dagu is a single program that replaces a pile of cron entries with workflows you can see.** Each workflow lists its steps and dependencies in a YAML file, and the web interface includes a visual workflow editor, logs and run history.',
          'The source is at [dagucloud/dagu](https://github.com/dagucloud/dagu) and the [project website](https://dagu.sh) has the documentation links. A built-in MCP server lets AI assistants read, edit and run workflows.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Choose a package manager, the Windows installer, the desktop beta or Docker.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Website',
            'How to get it': '[dagu.sh](https://dagu.sh)',
          },
          {
            Option: 'Homebrew',
            'How to get it': 'brew install dagu',
          },
          {
            Option: 'Windows installer',
            'How to get it': '[Download](https://github.com/dagucloud/dagu/releases/latest/download/dagu-windows-amd64-setup.exe)',
          },
          {
            Option: 'Desktop app (beta)',
            'How to get it': '[Instructions](https://docs.dagu.sh/getting-started/installation/desktop)',
          },
          {
            Option: 'Docker',
            'How to get it': '[Instructions](https://docs.dagu.sh/getting-started/installation/docker)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub](https://github.com/dagucloud/dagu)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[Privacy](https://dagu.sh/privacy)',
          },
        ],
        note: 'After installing, the documented command dagu start-all opens the interface at localhost port 8080.',
      },
      features: {
        id: 'key-features',
        title: 'Features and Local Models',
        content: [
          '**All items come from the project’s website, README and source code.**',
        ],
        items: [
          'Cron schedules with time zones, retries, queues and catch-up for missed runs.',
          'Human tasks that pause a run until someone answers.',
          'Commands over SSH, Docker containers and Kubernetes Jobs as steps.',
          'A [local model provider](https://github.com/dagucloud/dagu/tree/v2.31.1/internal/llm/providers/local) for Ollama, vLLM, llama.cpp and LocalAI that needs no API key; the Ollama default is http://localhost:11434/v1.',
          'Hosted model providers can be used instead; those steps send their input to that provider.',
          'A REST API and the built-in MCP server.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**According to the project, a self-hosted Dagu stores workflows, logs and history in files on your server.** The [privacy policy](https://dagu.sh/privacy) says sending server audit logs to Dagu is off by default and describes website analytics as consent-based.',
          'The source code shows an update check against GitHub that is on by default; set DAGU_CHECK_UPDATES=false to stop it. Dagu Cloud, part of the paid plans, is a hosted console.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum did not inspect network traffic.',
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
            App: '[n8n](/power-local-llm/n8n-review)',
            Platforms: 'Web, Linux, Mac, Windows',
            'Price / license': 'Freemium / fair-code',
            'Key difference': 'Visual node editor with many integrations',
          },
          {
            App: '[Activepieces](/power-local-llm/activepieces-review)',
            Platforms: 'Self-hosted, web',
            'Price / license': 'Freemium / MIT core',
            'Key difference': 'No-code automation flows',
          },
          {
            App: '[Sim](/power-local-llm/sim-review)',
            Platforms: 'Self-hosted, web, Mac, Linux',
            'Price / license': 'Freemium / Apache-2.0 core',
            'Key difference': 'Canvas for building agent workflows',
          },
        ],
        note: 'Check current terms on each project page; none was tested against Dagu.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Do I need a database?',
            a: 'No. The README says Dagu keeps its state in local files and needs no external database or message broker.',
          },
          {
            q: 'Is Dagu a visual builder?',
            a: 'Workflows are YAML files; the web interface adds a visual workflow editor.',
          },
          {
            q: 'Can it run without internet access?',
            a: 'The project describes air-gapped use; offline licenses for paid features are listed for Team, Pro and Enterprise.',
          },
          {
            q: 'Is it free for company use?',
            a: 'The Community edition is GPL 3.0 and free on any number of servers; ask a lawyer about licence duties if you redistribute it.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Dagu suits people who already have scripts and want schedules, logs and retries without running a database. Teams that need separate roles should budget for a paid plan, and anyone adding model steps should test them on the machine that will run them.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dagu](https://dagu.sh) — project website',
          '[Dagu pricing](https://dagu.sh/pricing) — editions and prices',
          '[Dagu README](https://github.com/dagucloud/dagu#readme) — features, install and warnings',
          '[Local model provider code](https://github.com/dagucloud/dagu/tree/v2.31.1/internal/llm/providers/local) — local provider support',
          '[Model connections spec](https://github.com/dagucloud/dagu/blob/v2.31.1/specs/093-model-connections.md) — local presets and worker limit',
          '[Dagu privacy policy](https://dagu.sh/privacy) — data handling',
          '[Release v2.31.1](https://github.com/dagucloud/dagu/releases/tag/v2.31.1) — latest release',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[n8n Review](/power-local-llm/n8n-review) — a node-based automation platform.',
          '[Activepieces Review](/power-local-llm/activepieces-review) — a no-code automation tool.',
          '[Sim Review](/power-local-llm/sim-review) — a canvas for agent workflows.',
          '[Local AI App Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Dagu Review: Every User Is an Admin in the Free Edition',
      description: 'Dagu runs YAML workflows with a web interface on your own machines. What the free edition leaves out, how local models connect and what to check first.',
      url: 'https://www.promptquorum.com/power-local-llm/dagu-review',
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
        audienceType: 'People who run scheduled scripts and workflows on their own machines',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Dagu',
        },
        {
          '@type': 'Thing',
          name: 'Workflow engine',
        },
        {
          '@type': 'Thing',
          name: 'Self-hosting',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/dagu-review',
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
          name: 'Dagu Review',
          item: 'https://www.promptquorum.com/power-local-llm/dagu-review',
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
    heroImage: '/images/dagu-review-hero-de.webp',
    title: 'Dagu im Test: Gratis-Version macht jeden Nutzer zum Admin',
    seoTitle: 'Dagu im Test: Gratis-Version macht jeden Nutzer zum Admin',
    intro: 'Dagu ist eine quelloffene Workflow-Engine: Sie beschreiben Aufgaben in YAML-Dateien, Dagu plant sie, führt sie auf Ihren Rechnern aus und protokolliert sie. Dieser Testbericht stützt sich auf Projektwebsite, Preisseite, Repository und Datenschutzerklärung, gelesen am 25. Dezember 2026; PromptQuorum hat Dagu nicht installiert oder getestet.',
    metaDescription: 'Dagu führt YAML-Workflows mit Weboberfläche auf eigenen Rechnern aus. Was der Gratis-Version fehlt, wie lokale Modelle laufen und was zu prüfen ist.',
    twitterDescription: 'Dagu führt YAML-Workflows mit Weboberfläche auf eigenen Rechnern aus. Was der Gratis-Version fehlt, wie lokale Modelle laufen und was zu prüfen ist.',
    audience: 'Für alle, die Skripte oder Container zeitgesteuert ausführen, dafür eine Weboberfläche wollen und eventuell ein lokales Modell ansprechen.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Dagu Test',
    targetKeywords: [
      'dagu test',
      'dagu workflow',
      'dagu ollama',
      'dagu rbac',
      'selbst gehostete workflow engine',
      'dagu vs n8n',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Dagu macht aus Skripten geplante Workflows auf Ihren eigenen Rechnern.** **In der kostenlosen Community-Version ist jeder Nutzer Admin; geben Sie Konten nur an Personen, denen Sie alles anvertrauen.**',
    quickAnswerTop: {
      de: {
        question: 'Können Dagu-Workflows ein lokales Modell nutzen?',
        answer: 'Ja: Laut Quellcode des Projekts kann ein Chat-Schritt Ollama, vLLM, llama.cpp oder LocalAI ansprechen.',
        bullets: [
          'Ein Programm mit Weboberfläche, ohne externe Datenbank.',
          'Community-Version kostenlos unter GPL 3.0.',
          'Ein Modell ist nicht enthalten.',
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
        label: 'Bevor Sie Dagu installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Dagu?',
        anchor: 'what-is-dagu',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen und lokale Modelle',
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
            text: 'Dagu ist eine selbst gehostete Workflow-Engine, die in YAML definierte Aufgaben ausführt und im Browser anzeigt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie legen fest, welche Befehle in welcher Reihenfolge laufen; Dagu startet sie pünktlich, wiederholt Fehlschläge und behält die Protokolle.',
          },
        ],
        items: [
          'Pflege: Version 2.31.1 erschien am 20. Dezember 2026, der Code wurde zuletzt am 25. Dezember 2026 geändert; eine Warnung vor einem verwaisten Projekt gilt nicht.',
          'Systeme: macOS, Windows und Linux, außerdem Docker und Kubernetes.',
          'Schritte: Shell-Befehle, Container, SSH, Chat-Modelle und manuelle Freigaben.',
          'Urheber: die GitHub-Organisation dagucloud.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Gelesen am 25. Dezember 2026; Angaben zu Zuverlässigkeit und Durchsatz wurden nicht getestet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Dagu installieren',
        content: '**Klären Sie, wer ein Konto bekommt und worauf die Workflows zugreifen dürfen.**',
        items: [
          'Laut [Preisseite](https://dagu.sh/de/pricing) sind in der Community-Version alle Nutzer Admins. Rollenrechte, Single Sign-on und Audit-Protokolle gibt es erst im Team-Tarif (50 US-Dollar monatlich) oder Pro-Tarif (150 US-Dollar monatlich). Preise in US-Dollar; die Preise in Deutschland können abweichen.',
          'Workflows führen echte Befehle aus. Die [README](https://github.com/dagucloud/dagu#readme) warnt: Wer den Docker-Socket einbindet, gibt ihnen Kontrolle über den Host.',
          'Eine Modelladresse wie localhost meint den Dagu-Rechner; laut [Spezifikation](https://github.com/dagucloud/dagu/blob/v2.31.1/specs/093-model-connections.md) schlägt ein Lauf auf einem separaten Worker damit fehl.',
          'Die Desktop-App ist noch als Beta gekennzeichnet; das Kommandozeilenprogramm ist der etabliertere Weg.',
        ],
        note: 'Preise und Bedingungen entsprechen der Website des Anbieters am Lesetag.',
      },
      overview: {
        id: 'what-is-dagu',
        title: 'Was ist Dagu?',
        content: [
          '**Dagu ist ein einzelnes Programm, das verstreute Cron-Einträge durch sichtbare Workflows ersetzt.** Jeder Workflow listet Schritte und Abhängigkeiten in einer YAML-Datei; die Weboberfläche bietet einen visuellen Workflow-Editor, Protokolle und Laufhistorie.',
          'Der Quellcode liegt bei [dagucloud/dagu](https://github.com/dagucloud/dagu), die [Projektwebsite](https://dagu.sh/de) verlinkt die Dokumentation. Ein eingebauter MCP-Server lässt KI-Assistenten Workflows lesen, ändern und starten.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Zur Wahl stehen Paketmanager, Windows-Installer, Desktop-Beta oder Docker.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Website',
            'So erhalten Sie es': '[dagu.sh](https://dagu.sh/de)',
          },
          {
            Option: 'Homebrew',
            'So erhalten Sie es': 'brew install dagu',
          },
          {
            Option: 'Windows-Installer',
            'So erhalten Sie es': '[Download](https://github.com/dagucloud/dagu/releases/latest/download/dagu-windows-amd64-setup.exe)',
          },
          {
            Option: 'Desktop-App (Beta)',
            'So erhalten Sie es': '[Anleitung](https://docs.dagu.sh/getting-started/installation/desktop)',
          },
          {
            Option: 'Docker',
            'So erhalten Sie es': '[Anleitung](https://docs.dagu.sh/getting-started/installation/docker)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[GitHub](https://github.com/dagucloud/dagu)',
          },
          {
            Option: 'Datenschutz',
            'So erhalten Sie es': '[Erklärung](https://dagu.sh/privacy)',
          },
        ],
        note: 'Nach der Installation öffnet der dokumentierte Befehl dagu start-all die Oberfläche auf localhost, Port 8080.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen und lokale Modelle',
        content: [
          '**Alle Punkte stammen aus Website, README und Quellcode des Projekts.**',
        ],
        items: [
          'Cron-Zeitpläne mit Zeitzonen, Wiederholungen, Warteschlangen und Nachholen verpasster Läufe.',
          'Manuelle Aufgaben, die einen Lauf bis zur Antwort anhalten.',
          'Befehle per SSH, Docker-Container und Kubernetes-Jobs als Schritte.',
          'Ein [Anbieter für lokale Modelle](https://github.com/dagucloud/dagu/tree/v2.31.1/internal/llm/providers/local) für Ollama, vLLM, llama.cpp und LocalAI ohne API-Schlüssel; Standard für Ollama ist http://localhost:11434/v1.',
          'Alternativ gehostete Modellanbieter; diese Schritte senden ihre Eingaben dorthin.',
          'Eine REST-API und der eingebaute MCP-Server.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Projekt speichert ein selbst gehostetes Dagu Workflows, Protokolle und Historie in Dateien auf Ihrem Server.** Laut [Datenschutzerklärung](https://dagu.sh/privacy) ist das Senden von Server-Audit-Protokollen an Dagu standardmäßig aus, und die Website-Analyse erfolgt nur mit Einwilligung.',
          'Laut Quellcode ist eine Update-Prüfung bei GitHub standardmäßig aktiv; DAGU_CHECK_UPDATES=false schaltet sie ab. Dagu Cloud aus den Bezahltarifen ist eine gehostete Konsole.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat den Netzwerkverkehr nicht untersucht.',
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
            App: '[n8n](/de/power-local-llm/n8n-review)',
            Plattformen: 'Web, Linux, Mac, Windows',
            'Preis / Lizenz': 'Freemium / Fair-Code',
            Hauptunterschied: 'Node-Editor mit vielen Integrationen',
          },
          {
            App: '[Activepieces](/de/power-local-llm/activepieces-review)',
            Plattformen: 'Selbst gehostet, Web',
            'Preis / Lizenz': 'Freemium / MIT-Kern',
            Hauptunterschied: 'No-Code-Automatisierungen',
          },
          {
            App: '[Sim](/de/power-local-llm/sim-review)',
            Plattformen: 'Selbst gehostet, Web, Mac, Linux',
            'Preis / Lizenz': 'Freemium / Apache-2.0-Kern',
            Hauptunterschied: 'Oberfläche für Agenten-Abläufe',
          },
        ],
        note: 'Prüfen Sie die aktuellen Bedingungen beim jeweiligen Projekt; keines wurde gegen Dagu getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Brauche ich eine Datenbank?',
            a: 'Nein. Laut README speichert Dagu seinen Zustand in lokalen Dateien und braucht weder externe Datenbank noch Message Broker.',
          },
          {
            q: 'Ist Dagu ein visueller Editor?',
            a: 'Workflows sind YAML-Dateien; die Weboberfläche ergänzt einen visuellen Workflow-Editor.',
          },
          {
            q: 'Läuft es ohne Internet?',
            a: 'Das Projekt beschreibt Air-Gap-Betrieb; Offline-Lizenzen für Bezahlfunktionen gibt es in Team, Pro und Enterprise.',
          },
          {
            q: 'Ist die Nutzung in Firmen kostenlos?',
            a: 'Die Community-Version steht unter GPL 3.0 und ist auf beliebig vielen Servern kostenlos; klären Sie Lizenzpflichten bei Weitergabe rechtlich.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Dagu passt zu Menschen, die bereits Skripte haben und Zeitpläne, Protokolle und Wiederholungen ohne Datenbank wollen. Teams mit getrennten Rollen sollten einen Bezahltarif einplanen; Modellschritte testen Sie auf dem Rechner, der sie ausführt.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Dagu](https://dagu.sh/de) — Projektwebsite',
          '[Dagu pricing](https://dagu.sh/de/pricing) — Versionen und Preise',
          '[Dagu README](https://github.com/dagucloud/dagu#readme) — Funktionen, Installation und Warnungen',
          '[Local model provider code](https://github.com/dagucloud/dagu/tree/v2.31.1/internal/llm/providers/local) — Unterstützung lokaler Modelle',
          '[Model connections spec](https://github.com/dagucloud/dagu/blob/v2.31.1/specs/093-model-connections.md) — lokale Voreinstellungen und Worker-Grenze',
          '[Dagu privacy policy](https://dagu.sh/privacy) — Umgang mit Daten',
          '[Release v2.31.1](https://github.com/dagucloud/dagu/releases/tag/v2.31.1) — aktuelles Release',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[n8n Review](/de/power-local-llm/n8n-review) — eine Node-basierte Automatisierungsplattform.',
          '[Activepieces Review](/de/power-local-llm/activepieces-review) — ein No-Code-Automatisierungswerkzeug.',
          '[Sim Review](/de/power-local-llm/sim-review) — eine Oberfläche für Agenten-Abläufe.',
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
    heroImage: '/images/dagu-review-hero-es.webp',
    title: 'Dagu: en la edición gratis todos los usuarios son admin',
    seoTitle: 'Dagu: en la edición gratis todos los usuarios son admin',
    intro: 'Dagu es un motor de flujos de trabajo de código abierto: describes las tareas en archivos YAML y él las programa, ejecuta y registra en tus equipos. Este análisis se basa en la web del proyecto, la página de precios, el repositorio y la política de privacidad, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Dagu.',
    metaDescription: 'Dagu ejecuta flujos YAML con interfaz web en tus propios equipos. Qué no incluye la edición gratuita, cómo se conectan modelos locales y qué revisar antes.',
    twitterDescription: 'Dagu ejecuta flujos YAML con interfaz web en tus propios equipos. Qué no incluye la edición gratuita, cómo se conectan modelos locales y qué revisar antes.',
    audience: 'Para quien programa scripts o contenedores, quiere una interfaz web y quizá un paso que llame a un modelo local.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de Dagu',
    targetKeywords: [
      'dagu análisis',
      'dagu workflow',
      'dagu ollama',
      'dagu rbac',
      'motor de flujos autoalojado',
      'dagu vs n8n',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Dagu convierte scripts en flujos programados en tus propios equipos.** **En la edición Community gratuita todos los usuarios son administradores: da cuentas solo a quien confíes todo.**',
    quickAnswerTop: {
      es: {
        question: '¿Pueden los flujos de Dagu usar un modelo local?',
        answer: 'Sí: según el código del proyecto, un paso de chat puede apuntar a Ollama, vLLM, llama.cpp o LocalAI.',
        bullets: [
          'Un solo programa con interfaz web, sin base de datos externa.',
          'La edición Community es gratuita bajo GPL 3.0.',
          'No incluye ningún modelo.',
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
        label: 'Antes de instalar Dagu',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Dagu?',
        anchor: 'what-is-dagu',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones y modelos locales',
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
            text: 'Dagu es un motor de flujos autoalojado que ejecuta tareas definidas en YAML y las muestra en el navegador.',
          },
          {
            type: 'plain-terms',
            text: 'Indicas qué órdenes se ejecutan y en qué orden; Dagu las lanza a tiempo, reintenta los fallos y guarda los registros.',
          },
        ],
        items: [
          'Mantenimiento: la versión 2.31.1 salió el 20 de diciembre de 2026 y el código cambió por última vez el 25 de diciembre de 2026, así que no se aplica el aviso de proyecto parado.',
          'Sistemas: macOS, Windows y Linux, además de Docker y Kubernetes.',
          'Pasos: órdenes de shell, contenedores, SSH, modelos de chat y aprobaciones manuales.',
          'Autor: la organización dagucloud en GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Consultado el 25 de diciembre de 2026; no se probaron las afirmaciones de fiabilidad ni rendimiento.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Dagu',
        content: '**Decide quién tendrá cuenta y a qué podrán acceder los flujos.**',
        items: [
          'Según la [página de precios](https://dagu.sh/pricing), en la edición Community todos los usuarios son administradores. Los roles, el inicio de sesión único y la auditoría requieren el plan Team (50 dólares al mes) o Pro (150 dólares al mes). Los precios en tu país pueden variar según impuestos locales.',
          'Los flujos ejecutan órdenes reales. El [README](https://github.com/dagucloud/dagu#readme) advierte que montar el socket de Docker les da control del equipo anfitrión.',
          'Una dirección como localhost apunta al equipo de Dagu; según la [especificación](https://github.com/dagucloud/dagu/blob/v2.31.1/specs/093-model-connections.md), una ejecución en un worker aparte falla con ella.',
          'La app de escritorio sigue en beta; el programa de línea de comandos es la vía más asentada.',
        ],
        note: 'Precios y condiciones son los que mostraba la web del autor en la fecha de lectura.',
      },
      overview: {
        id: 'what-is-dagu',
        title: '¿Qué es Dagu?',
        content: [
          '**Dagu es un único programa que sustituye entradas sueltas de cron por flujos visibles.** Cada flujo enumera pasos y dependencias en un archivo YAML, y la interfaz web incluye un editor visual de flujos, registros e historial.',
          'El código está en [dagucloud/dagu](https://github.com/dagucloud/dagu) y la [web del proyecto](https://dagu.sh/es) enlaza la documentación. Un servidor MCP integrado permite a asistentes de IA leer, editar y ejecutar flujos.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Puedes elegir gestor de paquetes, instalador de Windows, app beta de escritorio o Docker.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[dagu.sh](https://dagu.sh/es)',
          },
          {
            'Opción': 'Homebrew',
            'Cómo conseguirlo': 'brew install dagu',
          },
          {
            'Opción': 'Instalador de Windows',
            'Cómo conseguirlo': '[Descargar](https://github.com/dagucloud/dagu/releases/latest/download/dagu-windows-amd64-setup.exe)',
          },
          {
            'Opción': 'App de escritorio (beta)',
            'Cómo conseguirlo': '[Instrucciones](https://docs.dagu.sh/getting-started/installation/desktop)',
          },
          {
            'Opción': 'Docker',
            'Cómo conseguirlo': '[Instrucciones](https://docs.dagu.sh/getting-started/installation/docker)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[GitHub](https://github.com/dagucloud/dagu)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo conseguirlo': '[Política](https://dagu.sh/privacy)',
          },
        ],
        note: 'Tras instalar, la orden documentada dagu start-all abre la interfaz en localhost, puerto 8080.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones y modelos locales',
        content: [
          '**Todo procede de la web, el README y el código del proyecto.**',
        ],
        items: [
          'Horarios cron con zonas horarias, reintentos, colas y recuperación de ejecuciones perdidas.',
          'Tareas humanas que detienen una ejecución hasta que alguien responde.',
          'Órdenes por SSH, contenedores Docker y Jobs de Kubernetes como pasos.',
          'Un [proveedor de modelos locales](https://github.com/dagucloud/dagu/tree/v2.31.1/internal/llm/providers/local) para Ollama, vLLM, llama.cpp y LocalAI que no necesita clave API; el valor por defecto de Ollama es http://localhost:11434/v1.',
          'También admite proveedores alojados; esos pasos les envían su entrada.',
          'Una API REST y el servidor MCP integrado.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según el proyecto, un Dagu autoalojado guarda flujos, registros e historial en archivos de tu servidor.** La [política de privacidad](https://dagu.sh/privacy) indica que el envío de registros de auditoría del servidor a Dagu está desactivado por defecto y que la analítica web requiere consentimiento.',
          'El código fuente muestra una comprobación de actualizaciones en GitHub activada por defecto; DAGU_CHECK_UPDATES=false la detiene. Dagu Cloud, incluido en los planes de pago, es una consola alojada.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no inspeccionó el tráfico de red.',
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
            App: '[n8n](/es/power-local-llm/n8n-review)',
            Plataformas: 'Web, Linux, Mac, Windows',
            'Precio / licencia': 'Freemium / fair-code',
            'Diferencia principal': 'Editor de nodos con muchas integraciones',
          },
          {
            App: '[Activepieces](/es/power-local-llm/activepieces-review)',
            Plataformas: 'Autoalojado, web',
            'Precio / licencia': 'Freemium / núcleo MIT',
            'Diferencia principal': 'Automatizaciones sin código',
          },
          {
            App: '[Sim](/es/power-local-llm/sim-review)',
            Plataformas: 'Autoalojado, web, Mac, Linux',
            'Precio / licencia': 'Freemium / núcleo Apache-2.0',
            'Diferencia principal': 'Lienzo para flujos de agentes',
          },
        ],
        note: 'Comprueba las condiciones actuales en cada proyecto; ninguno se probó frente a Dagu.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Necesito una base de datos?',
            a: 'No. Según el README, Dagu guarda su estado en archivos locales y no requiere base de datos ni gestor de mensajes externos.',
          },
          {
            q: '¿Es un editor visual?',
            a: 'Los flujos son archivos YAML; la interfaz web añade un editor visual de flujos.',
          },
          {
            q: '¿Funciona sin internet?',
            a: 'El proyecto describe el uso aislado de la red; las licencias sin conexión para funciones de pago figuran en Team, Pro y Enterprise.',
          },
          {
            q: '¿Es gratis para empresas?',
            a: 'La edición Community usa GPL 3.0 y es gratuita en cualquier número de servidores; consulta las obligaciones de licencia si la redistribuyes.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Dagu encaja con quien ya tiene scripts y quiere horarios, registros y reintentos sin mantener una base de datos. Los equipos que necesiten roles deben presupuestar un plan de pago y probar los pasos con modelos en el equipo que los ejecutará.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Dagu](https://dagu.sh/es) — web del proyecto',
          '[Dagu pricing](https://dagu.sh/pricing) — ediciones y precios',
          '[Dagu README](https://github.com/dagucloud/dagu#readme) — funciones, instalación y avisos',
          '[Local model provider code](https://github.com/dagucloud/dagu/tree/v2.31.1/internal/llm/providers/local) — soporte de modelos locales',
          '[Model connections spec](https://github.com/dagucloud/dagu/blob/v2.31.1/specs/093-model-connections.md) — ajustes locales y límite de workers',
          '[Dagu privacy policy](https://dagu.sh/privacy) — tratamiento de datos',
          '[Release v2.31.1](https://github.com/dagucloud/dagu/releases/tag/v2.31.1) — última versión',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[n8n Review](/es/power-local-llm/n8n-review) — una plataforma de automatización por nodos.',
          '[Activepieces Review](/es/power-local-llm/activepieces-review) — una herramienta de automatización sin código.',
          '[Sim Review](/es/power-local-llm/sim-review) — un lienzo para flujos de agentes.',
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
    heroImage: '/images/dagu-review-hero-fr.webp',
    title: 'Dagu : en version gratuite, chaque utilisateur est admin',
    seoTitle: 'Dagu : en version gratuite, chaque utilisateur est admin',
    intro: 'Dagu est un moteur de workflows open source : vous décrivez les tâches dans des fichiers YAML, il les planifie, les exécute et les journalise sur vos machines. Cet avis repose sur le site du projet, la page tarifaire, le dépôt et la politique de confidentialité, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Dagu.',
    metaDescription: 'Dagu exécute des workflows YAML avec interface web sur vos machines. Ce qui manque en version gratuite, comment brancher un modèle local et que vérifier.',
    twitterDescription: 'Dagu exécute des workflows YAML avec interface web sur vos machines. Ce qui manque en version gratuite, comment brancher un modèle local et que vérifier.',
    audience: 'Pour les personnes qui planifient des scripts ou des conteneurs, veulent une interface web et parfois une étape avec un modèle local.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Dagu',
    targetKeywords: [
      'dagu avis',
      'dagu workflow',
      'dagu ollama',
      'dagu rbac',
      'moteur de workflows auto-hébergé',
      'dagu vs n8n',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Dagu transforme des scripts en workflows planifiés sur vos propres machines.** **Dans l’édition Community gratuite, chaque utilisateur est administrateur : ne créez de comptes que pour des personnes de confiance.**',
    quickAnswerTop: {
      fr: {
        question: 'Les workflows Dagu peuvent-ils utiliser un modèle local ?',
        answer: 'Oui : d’après le code du projet, une étape de discussion peut viser Ollama, vLLM, llama.cpp ou LocalAI.',
        bullets: [
          'Un seul programme avec interface web, sans base externe.',
          'Édition Community gratuite sous GPL 3.0.',
          'Aucun modèle n’est fourni.',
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
        label: 'Avant d’installer Dagu',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Dagu ?',
        anchor: 'what-is-dagu',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions et modèles locaux',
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
            text: 'Dagu est un moteur de workflows auto-hébergé qui exécute des tâches définies en YAML et les affiche dans le navigateur.',
          },
          {
            type: 'plain-terms',
            text: 'Vous indiquez quelles commandes s’exécutent dans quel ordre ; Dagu les lance à l’heure, relance les échecs et garde les journaux.',
          },
        ],
        items: [
          'Suivi : la version 2.31.1 est sortie le 20 décembre 2026 et le code a été modifié pour la dernière fois le 25 décembre 2026 ; aucun avertissement de projet délaissé ne s’applique.',
          'Systèmes : macOS, Windows et Linux, ainsi que Docker et Kubernetes.',
          'Étapes : commandes shell, conteneurs, SSH, modèles de discussion et validations humaines.',
          'Auteur : l’organisation GitHub dagucloud.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Consulté le 25 décembre 2026 ; les affirmations sur la fiabilité et le débit n’ont pas été testées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Dagu',
        content: '**Décidez qui aura un compte et à quoi les workflows peuvent accéder.**',
        items: [
          'Selon la [page tarifaire](https://dagu.sh/pricing), tous les utilisateurs de l’édition Community sont administrateurs. Les rôles, l’authentification unique et l’audit exigent l’offre Team (50 dollars US par mois) ou Pro (150 dollars US par mois). Prix en dollars US ; les prix en France peuvent varier.',
          'Les workflows lancent de vraies commandes. Le [README](https://github.com/dagucloud/dagu#readme) prévient que monter le socket Docker leur donne la main sur l’hôte.',
          'Une adresse comme localhost désigne la machine Dagu ; selon la [spécification](https://github.com/dagucloud/dagu/blob/v2.31.1/specs/093-model-connections.md), une exécution sur un worker distinct échoue avec elle.',
          'L’application de bureau est encore en bêta ; le programme en ligne de commande est la voie la mieux établie.',
        ],
        note: 'Prix et conditions sont ceux affichés sur le site de l’éditeur à la date de lecture.',
      },
      overview: {
        id: 'what-is-dagu',
        title: 'Qu’est-ce que Dagu ?',
        content: [
          '**Dagu est un programme unique qui remplace des lignes cron éparses par des workflows visibles.** Chaque workflow liste ses étapes et dépendances dans un fichier YAML ; l’interface web ajoute un éditeur visuel, les journaux et l’historique.',
          'Le code est sur [dagucloud/dagu](https://github.com/dagucloud/dagu) et le [site du projet](https://dagu.sh/fr) renvoie vers la documentation. Un serveur MCP intégré permet à des assistants IA de lire, modifier et lancer les workflows.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Au choix : gestionnaire de paquets, installateur Windows, application bêta ou Docker.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Site web',
            'Comment l’obtenir': '[dagu.sh](https://dagu.sh/fr)',
          },
          {
            Option: 'Homebrew',
            'Comment l’obtenir': 'brew install dagu',
          },
          {
            Option: 'Installateur Windows',
            'Comment l’obtenir': '[Télécharger](https://github.com/dagucloud/dagu/releases/latest/download/dagu-windows-amd64-setup.exe)',
          },
          {
            Option: 'Application de bureau (bêta)',
            'Comment l’obtenir': '[Instructions](https://docs.dagu.sh/getting-started/installation/desktop)',
          },
          {
            Option: 'Docker',
            'Comment l’obtenir': '[Instructions](https://docs.dagu.sh/getting-started/installation/docker)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub](https://github.com/dagucloud/dagu)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[Politique](https://dagu.sh/privacy)',
          },
        ],
        note: 'Après installation, la commande documentée dagu start-all ouvre l’interface sur localhost, port 8080.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions et modèles locaux',
        content: [
          '**Tout vient du site, du README et du code du projet.**',
        ],
        items: [
          'Planification cron avec fuseaux horaires, relances, files d’attente et rattrapage.',
          'Tâches humaines qui suspendent une exécution jusqu’à la réponse.',
          'Commandes SSH, conteneurs Docker et Jobs Kubernetes comme étapes.',
          'Un [fournisseur de modèles locaux](https://github.com/dagucloud/dagu/tree/v2.31.1/internal/llm/providers/local) pour Ollama, vLLM, llama.cpp et LocalAI, sans clé API ; la valeur par défaut d’Ollama est http://localhost:11434/v1.',
          'Des fournisseurs hébergés sont possibles ; ces étapes leur envoient leur contenu.',
          'Une API REST et le serveur MCP intégré.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon le projet, un Dagu auto-hébergé conserve workflows, journaux et historique dans des fichiers sur votre serveur.** La [politique de confidentialité](https://dagu.sh/privacy) indique que l’envoi des journaux d’audit du serveur à Dagu est désactivé par défaut et que la mesure d’audience du site exige un consentement.',
          'Le code source montre une vérification des mises à jour auprès de GitHub activée par défaut ; DAGU_CHECK_UPDATES=false la coupe. Dagu Cloud, inclus dans les offres payantes, est une console hébergée.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a pas inspecté le trafic réseau.',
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
            Application: '[n8n](/fr/power-local-llm/n8n-review)',
            Plateformes: 'Web, Linux, Mac, Windows',
            'Prix / licence': 'Freemium / fair-code',
            'Différence clé': 'Éditeur à nœuds et nombreux connecteurs',
          },
          {
            Application: '[Activepieces](/fr/power-local-llm/activepieces-review)',
            Plateformes: 'Auto-hébergé, web',
            'Prix / licence': 'Freemium / cœur MIT',
            'Différence clé': 'Automatisations sans code',
          },
          {
            Application: '[Sim](/fr/power-local-llm/sim-review)',
            Plateformes: 'Auto-hébergé, web, Mac, Linux',
            'Prix / licence': 'Freemium / cœur Apache-2.0',
            'Différence clé': 'Canevas pour workflows d’agents',
          },
        ],
        note: 'Vérifiez les conditions actuelles de chaque projet ; aucun n’a été testé face à Dagu.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Faut-il une base de données ?',
            a: 'Non. D’après le README, Dagu stocke son état dans des fichiers locaux, sans base ni courtier de messages externes.',
          },
          {
            q: 'Est-ce un éditeur visuel ?',
            a: 'Les workflows sont des fichiers YAML ; l’interface web ajoute un éditeur visuel.',
          },
          {
            q: 'Fonctionne-t-il sans internet ?',
            a: 'Le projet décrit un usage isolé du réseau ; des licences hors ligne pour les fonctions payantes figurent dans Team, Pro et Enterprise.',
          },
          {
            q: 'Est-ce gratuit en entreprise ?',
            a: 'L’édition Community est sous GPL 3.0, gratuite quel que soit le nombre de serveurs ; vérifiez les obligations de licence en cas de redistribution.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Dagu convient à ceux qui ont déjà des scripts et veulent planification, journaux et relances sans entretenir de base de données. Les équipes qui ont besoin de rôles doivent prévoir une offre payante et tester les étapes avec modèle sur la machine d’exécution.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dagu](https://dagu.sh/fr) — site du projet',
          '[Dagu pricing](https://dagu.sh/pricing) — éditions et tarifs',
          '[Dagu README](https://github.com/dagucloud/dagu#readme) — fonctions, installation et mises en garde',
          '[Local model provider code](https://github.com/dagucloud/dagu/tree/v2.31.1/internal/llm/providers/local) — prise en charge des modèles locaux',
          '[Model connections spec](https://github.com/dagucloud/dagu/blob/v2.31.1/specs/093-model-connections.md) — préréglages locaux et limite des workers',
          '[Dagu privacy policy](https://dagu.sh/privacy) — traitement des données',
          '[Release v2.31.1](https://github.com/dagucloud/dagu/releases/tag/v2.31.1) — dernière version',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[n8n Review](/fr/power-local-llm/n8n-review) — une plateforme d’automatisation à nœuds.',
          '[Activepieces Review](/fr/power-local-llm/activepieces-review) — un outil d’automatisation sans code.',
          '[Sim Review](/fr/power-local-llm/sim-review) — un canevas pour workflows d’agents.',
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
    heroImage: '/images/dagu-review-hero-ja.webp',
    title: 'Daguレビュー：無料版は全ユーザーが管理者になる',
    seoTitle: 'Daguレビュー：無料版は全ユーザーが管理者になる',
    intro: 'Daguはオープンソースのワークフローエンジンです。YAMLファイルに作業を書くと、自分のマシンで予定実行し、ログを残します。本レビューは公式サイト、料金ページ、リポジトリ、プライバシーポリシーを2026年12月25日に確認した内容に基づきます。PromptQuorumはDaguを導入も検証もしていません。',
    metaDescription: 'Daguは自分のマシンでYAMLのワークフローを実行するツールです。無料版にない機能、ローカルモデルの接続方法、導入前の確認点をまとめました。',
    twitterDescription: 'Daguは自分のマシンでYAMLのワークフローを実行するツールです。無料版にない機能、ローカルモデルの接続方法、導入前の確認点をまとめました。',
    audience: 'スクリプトやコンテナを定期実行し、Web画面で管理しつつ、必要ならローカルモデルを呼びたい方。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Dagu レビュー',
    targetKeywords: [
      'dagu レビュー',
      'dagu ワークフロー',
      'dagu ollama',
      'dagu rbac',
      'セルフホスト ワークフローエンジン',
      'dagu n8n 比較',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Daguはスクリプトを自分のマシン上の予定実行ワークフローにします。** **無料のCommunity版では全ユーザーが管理者なので、すべてを任せられる人にだけアカウントを作ってください。**',
    quickAnswerTop: {
      ja: {
        question: 'Daguのワークフローはローカルモデルを使えますか。',
        answer: '使えます。ソースコードによると、チャットのステップはOllama、vLLM、llama.cpp、LocalAIを指定できます。',
        bullets: [
          'Web画面付きの単体プログラムで、外部データベースは不要。',
          'Community版はGPL 3.0で無料です。',
          'モデルは同梱されません。',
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
        label: 'Daguを導入する前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Daguとは',
        anchor: 'what-is-dagu',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '機能とローカルモデル',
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
            text: 'Daguは、YAMLで定義した作業を実行しブラウザで確認できるセルフホスト型ワークフローエンジンです。',
          },
          {
            type: 'plain-terms',
            text: 'どのコマンドをどの順に動かすかを書くと、Daguが時刻どおりに実行し、失敗を再試行してログを残します。',
          },
        ],
        items: [
          '保守状況：バージョン2.31.1は2026年12月20日公開、コードの最終変更は2026年12月25日のため、放置の警告は対象外です。',
          '対応：macOS、Windows、Linuxのほか、DockerとKubernetes。',
          'ステップ：シェルコマンド、コンテナ、SSH、チャットモデル、人の承認。',
          '開発：GitHubの組織dagucloud。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に確認。信頼性や処理量の主張は検証していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Daguを導入する前に',
        content: '**誰にアカウントを渡すか、ワークフローが何に触れてよいかを先に決めてください。**',
        items: [
          '[料金ページ](https://dagu.sh/pricing)によると、Community版は全員が管理者です。役割ごとの権限、シングルサインオン、監査ログはTeam（月50米ドル）またはPro（月150米ドル）が必要です。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
          'ワークフローは実際のコマンドを実行します。[README](https://github.com/dagucloud/dagu#readme)は、Dockerソケットを渡すとホストを操作できると警告しています。',
          'localhostのようなモデルのアドレスはDaguのマシンを指します。[仕様書](https://github.com/dagucloud/dagu/blob/v2.31.1/specs/093-model-connections.md)によると、別のワーカーでの実行はこのアドレスでは失敗します。',
          'デスクトップ版はまだベータです。コマンドライン版のほうが定着した方法です。',
        ],
        note: '価格と条件は確認日の開発元サイトの表示です。',
      },
      overview: {
        id: 'what-is-dagu',
        title: 'Daguとは',
        content: [
          '**Daguは、散らばったcron設定を目で追えるワークフローに置き換える単体プログラムです。** 各ワークフローはステップと依存関係をYAMLに書き、Web画面にはビジュアルなワークフローエディタ、ログ、実行履歴があります。',
          'ソースは[dagucloud/dagu](https://github.com/dagucloud/dagu)、文書は[公式サイト](https://dagu.sh/ja)から参照できます。内蔵MCPサーバーにより、AIアシスタントがワークフローを読み、編集し、実行できます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**パッケージマネージャー、Windowsインストーラー、デスクトップ版ベータ、Dockerから選べます。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '入手方法': '[dagu.sh](https://dagu.sh/ja)',
          },
          {
            '項目': 'Homebrew',
            '入手方法': 'brew install dagu',
          },
          {
            '項目': 'Windows版',
            '入手方法': '[ダウンロード](https://github.com/dagucloud/dagu/releases/latest/download/dagu-windows-amd64-setup.exe)',
          },
          {
            '項目': 'デスクトップ版（ベータ）',
            '入手方法': '[手順](https://docs.dagu.sh/getting-started/installation/desktop)',
          },
          {
            '項目': 'Docker',
            '入手方法': '[手順](https://docs.dagu.sh/getting-started/installation/docker)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[GitHub](https://github.com/dagucloud/dagu)',
          },
          {
            '項目': 'プライバシー',
            '入手方法': '[ポリシー](https://dagu.sh/privacy)',
          },
        ],
        note: '導入後、文書にあるdagu start-allを実行すると、localhostの8080番ポートで画面が開きます。',
      },
      features: {
        id: 'key-features',
        title: '機能とローカルモデル',
        content: [
          '**以下は公式サイト、README、ソースコードに基づきます。**',
        ],
        items: [
          'タイムゾーン対応のcron実行、再試行、キュー、実行漏れの補完。',
          '人の回答を待って実行を止めるタスク。',
          'SSHのコマンド、Dockerコンテナ、Kubernetes Jobをステップにできます。',
          'Ollama、vLLM、llama.cpp、LocalAI向けの[ローカルモデル接続](https://github.com/dagucloud/dagu/tree/v2.31.1/internal/llm/providers/local)はAPIキー不要で、Ollamaの既定はhttp://localhost:11434/v1です。',
          'ホスト型のモデル提供元も使えます。そのステップの入力は提供元に送られます。',
          'REST APIと内蔵MCPサーバー。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プロジェクトの説明では、セルフホストのDaguはワークフロー、ログ、履歴を自分のサーバー上のファイルに保存します。** [プライバシーポリシー](https://dagu.sh/privacy)によると、サーバーの監査ログをDaguへ送る機能は既定でオフ、サイトの解析は同意制です。',
          'ソースコードによると、GitHubへの更新確認は既定でオンです。DAGU_CHECK_UPDATES=falseで停止できます。有料プランのDagu Cloudはホスト型の管理画面です。',
        ],
        callouts: [
          {
            type: 'note',
            text: '通信は解析していません。',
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
            'アプリ': '[n8n](/ja/power-local-llm/n8n-review)',
            '対応': 'Web、Linux、Mac、Windows',
            '価格／ライセンス': 'フリーミアム／fair-code',
            '主な違い': '多数の連携を持つノードエディタ',
          },
          {
            'アプリ': '[Activepieces](/ja/power-local-llm/activepieces-review)',
            '対応': 'セルフホスト、Web',
            '価格／ライセンス': 'フリーミアム／中核はMIT',
            '主な違い': 'ノーコードの自動化',
          },
          {
            'アプリ': '[Sim](/ja/power-local-llm/sim-review)',
            '対応': 'セルフホスト、Web、Mac、Linux',
            '価格／ライセンス': 'フリーミアム／中核はApache-2.0',
            '主な違い': 'エージェント用のキャンバス',
          },
        ],
        note: '最新の条件は各プロジェクトで確認してください。比較検証はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'データベースは必要ですか。',
            a: '不要です。READMEによると状態はローカルファイルに保存し、外部のデータベースやメッセージ基盤は要りません。',
          },
          {
            q: 'ビジュアルエディタですか。',
            a: 'ワークフローはYAMLで、Web画面にビジュアルなエディタがあります。',
          },
          {
            q: 'インターネットなしで動きますか。',
            a: 'エアギャップ環境での利用が説明されています。有料機能のオフラインライセンスはTeam、Pro、Enterpriseに記載があります。',
          },
          {
            q: '会社で無料で使えますか。',
            a: 'Community版はGPL 3.0で台数を問わず無料です。再配布する場合はライセンス義務を確認してください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: '手元のスクリプトに予定実行、ログ、再試行を足したく、データベースは持ちたくない方に向きます。役割分担が必要なチームは有料プランを見込み、モデルのステップは実行するマシンで試してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Dagu](https://dagu.sh/ja) — 公式サイト',
          '[Dagu pricing](https://dagu.sh/pricing) — 版と料金',
          '[Dagu README](https://github.com/dagucloud/dagu#readme) — 機能、導入、注意',
          '[Local model provider code](https://github.com/dagucloud/dagu/tree/v2.31.1/internal/llm/providers/local) — ローカルモデル対応',
          '[Model connections spec](https://github.com/dagucloud/dagu/blob/v2.31.1/specs/093-model-connections.md) — 接続の初期値とワーカーの制限',
          '[Dagu privacy policy](https://dagu.sh/privacy) — データの扱い',
          '[Release v2.31.1](https://github.com/dagucloud/dagu/releases/tag/v2.31.1) — 最新リリース',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[n8n Review](/ja/power-local-llm/n8n-review) — ノード型の自動化プラットフォーム。',
          '[Activepieces Review](/ja/power-local-llm/activepieces-review) — ノーコードの自動化ツール。',
          '[Sim Review](/ja/power-local-llm/sim-review) — エージェント用のキャンバス。',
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
    heroImage: '/images/dagu-review-hero-pt.webp',
    title: 'Dagu: na edição grátis, todo usuário é administrador',
    seoTitle: 'Dagu: na edição grátis, todo usuário é administrador',
    intro: 'O Dagu é um motor de fluxos de trabalho de código aberto: você descreve as tarefas em arquivos YAML e ele agenda, executa e registra tudo nas suas máquinas. Esta análise se baseia no site do projeto, na página de preços, no repositório e na política de privacidade, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Dagu.',
    metaDescription: 'O Dagu executa fluxos em YAML com interface web nas suas máquinas. O que a edição grátis não tem, como ligar modelos locais e o que conferir antes.',
    twitterDescription: 'O Dagu executa fluxos em YAML com interface web nas suas máquinas. O que a edição grátis não tem, como ligar modelos locais e o que conferir antes.',
    audience: 'Para quem agenda scripts ou contêineres, quer uma interface web e talvez um passo que chame um modelo local.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Dagu',
    targetKeywords: [
      'dagu análise',
      'dagu workflow',
      'dagu ollama',
      'dagu rbac',
      'motor de fluxos auto-hospedado',
      'dagu vs n8n',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**O Dagu transforma scripts em fluxos agendados nas suas próprias máquinas.** **Na edição Community grátis, todo usuário é administrador: crie contas só para quem pode ter acesso a tudo.**',
    quickAnswerTop: {
      pt: {
        question: 'Os fluxos do Dagu usam modelo local?',
        answer: 'Sim: segundo o código do projeto, um passo de chat pode apontar para Ollama, vLLM, llama.cpp ou LocalAI.',
        bullets: [
          'Um único programa com interface web, sem banco externo.',
          'A edição Community é grátis sob GPL 3.0.',
          'Não traz nenhum modelo.',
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
        label: 'Antes de instalar o Dagu',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Dagu?',
        anchor: 'what-is-dagu',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos e modelos locais',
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
            text: 'O Dagu é um motor de fluxos auto-hospedado que executa tarefas definidas em YAML e as mostra no navegador.',
          },
          {
            type: 'plain-terms',
            text: 'Você descreve quais comandos rodam e em que ordem; o Dagu executa no horário, repete falhas e guarda os registros.',
          },
        ],
        items: [
          'Manutenção: a versão 2.31.1 saiu em 20 de dezembro de 2026 e o código mudou pela última vez em 25 de dezembro de 2026, então não há alerta de projeto abandonado.',
          'Sistemas: macOS, Windows e Linux, além de Docker e Kubernetes.',
          'Passos: comandos de shell, contêineres, SSH, modelos de chat e aprovações humanas.',
          'Autor: a organização dagucloud no GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Lido em 25 de dezembro de 2026; afirmações sobre confiabilidade e desempenho não foram testadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Dagu',
        content: '**Decida quem terá conta e o que os fluxos podem acessar.**',
        items: [
          'Segundo a [página de preços](https://dagu.sh/pricing), na edição Community todos os usuários são administradores. Papéis de acesso, login único e auditoria exigem o plano Team (50 dólares por mês) ou Pro (150 dólares por mês). Os preços no Brasil podem variar bastante devido a impostos de importação.',
          'Os fluxos executam comandos reais. O [README](https://github.com/dagucloud/dagu#readme) avisa que montar o socket do Docker dá a eles controle do host.',
          'Um endereço como localhost aponta para a máquina do Dagu; segundo a [especificação](https://github.com/dagucloud/dagu/blob/v2.31.1/specs/093-model-connections.md), uma execução em um worker separado falha com ele.',
          'O app de desktop ainda está em beta; o programa de linha de comando é o caminho mais consolidado.',
        ],
        note: 'Preços e condições são os exibidos no site do autor na data de leitura.',
      },
      overview: {
        id: 'what-is-dagu',
        title: 'O que é o Dagu?',
        content: [
          '**O Dagu é um programa único que troca entradas soltas do cron por fluxos visíveis.** Cada fluxo lista passos e dependências em um arquivo YAML, e a interface web traz um editor visual, registros e histórico.',
          'O código está em [dagucloud/dagu](https://github.com/dagucloud/dagu) e o [site do projeto](https://dagu.sh/pt) leva à documentação. Um servidor MCP embutido permite que assistentes de IA leiam, editem e executem fluxos.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Escolha gerenciador de pacotes, instalador do Windows, app beta ou Docker.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Site',
            'Como obter': '[dagu.sh](https://dagu.sh/pt)',
          },
          {
            'Opção': 'Homebrew',
            'Como obter': 'brew install dagu',
          },
          {
            'Opção': 'Instalador do Windows',
            'Como obter': '[Baixar](https://github.com/dagucloud/dagu/releases/latest/download/dagu-windows-amd64-setup.exe)',
          },
          {
            'Opção': 'App de desktop (beta)',
            'Como obter': '[Instruções](https://docs.dagu.sh/getting-started/installation/desktop)',
          },
          {
            'Opção': 'Docker',
            'Como obter': '[Instruções](https://docs.dagu.sh/getting-started/installation/docker)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub](https://github.com/dagucloud/dagu)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[Política](https://dagu.sh/privacy)',
          },
        ],
        note: 'Depois de instalar, o comando documentado dagu start-all abre a interface em localhost, porta 8080.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos e modelos locais',
        content: [
          '**Tudo vem do site, do README e do código do projeto.**',
        ],
        items: [
          'Agendamentos cron com fusos, novas tentativas, filas e recuperação de execuções perdidas.',
          'Tarefas humanas que pausam a execução até alguém responder.',
          'Comandos via SSH, contêineres Docker e Jobs do Kubernetes como passos.',
          'Um [provedor de modelos locais](https://github.com/dagucloud/dagu/tree/v2.31.1/internal/llm/providers/local) para Ollama, vLLM, llama.cpp e LocalAI sem chave de API; o padrão do Ollama é http://localhost:11434/v1.',
          'Provedores hospedados também funcionam; esses passos enviam a entrada a eles.',
          'Uma API REST e o servidor MCP embutido.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o projeto, um Dagu auto-hospedado guarda fluxos, registros e histórico em arquivos no seu servidor.** A [política de privacidade](https://dagu.sh/privacy) diz que o envio de registros de auditoria do servidor ao Dagu vem desativado e que a análise do site depende de consentimento.',
          'O código-fonte mostra uma verificação de atualização no GitHub ligada por padrão; DAGU_CHECK_UPDATES=false a desliga. O Dagu Cloud, dos planos pagos, é um console hospedado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não inspecionou o tráfego de rede.',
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
            App: '[n8n](/pt/power-local-llm/n8n-review)',
            Plataformas: 'Web, Linux, Mac, Windows',
            'Preço / licença': 'Freemium / fair-code',
            'Diferença principal': 'Editor de nós com muitas integrações',
          },
          {
            App: '[Activepieces](/pt/power-local-llm/activepieces-review)',
            Plataformas: 'Auto-hospedado, web',
            'Preço / licença': 'Freemium / núcleo MIT',
            'Diferença principal': 'Automações sem código',
          },
          {
            App: '[Sim](/pt/power-local-llm/sim-review)',
            Plataformas: 'Auto-hospedado, web, Mac, Linux',
            'Preço / licença': 'Freemium / núcleo Apache-2.0',
            'Diferença principal': 'Quadro para fluxos de agentes',
          },
        ],
        note: 'Confira as condições atuais em cada projeto; nenhum foi testado contra o Dagu.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Preciso de banco de dados?',
            a: 'Não. Segundo o README, o Dagu guarda o estado em arquivos locais, sem banco nem broker de mensagens externos.',
          },
          {
            q: 'É um editor visual?',
            a: 'Os fluxos são arquivos YAML; a interface web acrescenta um editor visual.',
          },
          {
            q: 'Funciona sem internet?',
            a: 'O projeto descreve uso isolado da rede; licenças offline para recursos pagos aparecem em Team, Pro e Enterprise.',
          },
          {
            q: 'É grátis para empresas?',
            a: 'A edição Community é GPL 3.0 e grátis em qualquer número de servidores; consulte as obrigações da licença se for redistribuir.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Dagu serve para quem já tem scripts e quer agendamento, registros e novas tentativas sem manter um banco de dados. Equipes que precisam de papéis devem prever um plano pago e testar passos com modelo na máquina que vai executá-los.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Dagu](https://dagu.sh/pt) — site do projeto',
          '[Dagu pricing](https://dagu.sh/pricing) — edições e preços',
          '[Dagu README](https://github.com/dagucloud/dagu#readme) — recursos, instalação e avisos',
          '[Local model provider code](https://github.com/dagucloud/dagu/tree/v2.31.1/internal/llm/providers/local) — suporte a modelos locais',
          '[Model connections spec](https://github.com/dagucloud/dagu/blob/v2.31.1/specs/093-model-connections.md) — predefinições locais e limite de workers',
          '[Dagu privacy policy](https://dagu.sh/privacy) — tratamento de dados',
          '[Release v2.31.1](https://github.com/dagucloud/dagu/releases/tag/v2.31.1) — última versão',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[n8n Review](/pt/power-local-llm/n8n-review) — uma plataforma de automação por nós.',
          '[Activepieces Review](/pt/power-local-llm/activepieces-review) — uma ferramenta de automação sem código.',
          '[Sim Review](/pt/power-local-llm/sim-review) — um quadro para fluxos de agentes.',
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
    heroImage: '/images/dagu-review-hero-ar.webp',
    title: 'Dagu: في النسخة المجانية يكون كل مستخدم مديرًا للنظام',
    seoTitle: 'Dagu: في النسخة المجانية يكون كل مستخدم مديرًا للنظام',
    intro: 'Dagu محرك مسارات عمل مفتوح المصدر: تصف المهام في ملفات YAML فيجدولها وينفذها ويسجلها على أجهزتك. تستند هذه المراجعة إلى موقع المشروع وصفحة الأسعار والمستودع وسياسة الخصوصية، وقد اطّلعنا عليها في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum أداة Dagu ولم تختبرها.',
    metaDescription: 'يشغّل Dagu مسارات عمل بصيغة YAML بواجهة ويب على أجهزتك. ما الذي ينقص النسخة المجانية، وكيف تربط نموذجًا محليًا، وما الذي تتحقق منه قبل التثبيت.',
    twitterDescription: 'يشغّل Dagu مسارات عمل بصيغة YAML بواجهة ويب على أجهزتك. ما الذي ينقص النسخة المجانية، وكيف تربط نموذجًا محليًا، وما الذي تتحقق منه قبل التثبيت.',
    audience: 'لمن يجدول سكربتات أو حاويات ويريد واجهة ويب وربما خطوة تستدعي نموذجًا محليًا.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Dagu',
    targetKeywords: [
      'مراجعة dagu',
      'dagu workflow',
      'dagu ollama',
      'dagu rbac',
      'محرك مسارات عمل مستضاف ذاتيا',
      'dagu مقابل n8n',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**يحوّل Dagu السكربتات إلى مسارات عمل مجدولة على أجهزتك.** **في نسخة Community المجانية يكون كل مستخدم مديرًا، فلا تنشئ حسابات إلا لمن تأتمنه على كل شيء.**',
    quickAnswerTop: {
      ar: {
        question: 'هل تستطيع مسارات Dagu استخدام نموذج محلي؟',
        answer: 'نعم: بحسب شيفرة المشروع يمكن لخطوة المحادثة أن تتصل بـ Ollama أو vLLM أو llama.cpp أو LocalAI.',
        bullets: [
          'برنامج واحد بواجهة ويب دون قاعدة بيانات خارجية.',
          'نسخة Community مجانية برخصة GPL 3.0.',
          'لا يأتي معه أي نموذج.',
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
        label: 'قبل تثبيت Dagu',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Dagu؟',
        anchor: 'what-is-dagu',
      },
      {
        label: 'طرق الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'الميزات والنماذج المحلية',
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
            text: 'Dagu محرك مسارات عمل مستضاف ذاتيًا ينفذ مهام معرّفة بصيغة YAML ويعرضها في المتصفح.',
          },
          {
            type: 'plain-terms',
            text: 'تحدد الأوامر وترتيبها، فيشغّلها Dagu في موعدها ويعيد المحاولة عند الفشل ويحفظ السجلات.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 2.31.1 في 20 ديسمبر 2026 وآخر تغيير في الشيفرة في 25 ديسمبر 2026، فلا ينطبق تحذير المشروع المهمل.',
          'الأنظمة: macOS وWindows وLinux، إضافة إلى Docker وKubernetes.',
          'الخطوات: أوامر الطرفية والحاويات وSSH ونماذج المحادثة وموافقات بشرية.',
          'المطوّر: منظمة dagucloud على GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'اطّلعنا على المصادر في 25 ديسمبر 2026؛ لم نختبر ادعاءات الموثوقية أو الأداء.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Dagu',
        content: '**قرّر من يحصل على حساب وما الذي يجوز لمسارات العمل الوصول إليه.**',
        items: [
          'تُظهر [صفحة الأسعار](https://dagu.sh/pricing) أن جميع مستخدمي نسخة Community مديرون. أما الأدوار وتسجيل الدخول الموحد وسجلات التدقيق فتتطلب خطة Team (50 دولارًا أمريكيًا شهريًا) أو Pro (150 دولارًا شهريًا).',
          'تنفذ مسارات العمل أوامر حقيقية. ويحذر [README](https://github.com/dagucloud/dagu#readme) من أن ربط مقبس Docker يمنحها التحكم في الجهاز المضيف.',
          'يشير عنوان مثل localhost إلى جهاز Dagu؛ وبحسب [المواصفة](https://github.com/dagucloud/dagu/blob/v2.31.1/specs/093-model-connections.md) يفشل التشغيل على عامل منفصل بهذا العنوان.',
          'لا يزال تطبيق سطح المكتب تجريبيًا، وبرنامج سطر الأوامر هو الطريق الأرسخ.',
        ],
        note: 'الأسعار والشروط كما عرضها موقع المطوّر في تاريخ القراءة.',
      },
      overview: {
        id: 'what-is-dagu',
        title: 'ما هو Dagu؟',
        content: [
          '**Dagu برنامج واحد يستبدل مدخلات cron المبعثرة بمسارات عمل مرئية.** يسرد كل مسار خطواته واعتمادياته في ملف YAML، وتقدم واجهة الويب محررًا مرئيًا وسجلات وتاريخ التشغيل.',
          'الشيفرة في [dagucloud/dagu](https://github.com/dagucloud/dagu)، ويقود [موقع المشروع](https://dagu.sh/ar) إلى التوثيق. ويتيح خادم MCP مدمج لمساعدي الذكاء الاصطناعي قراءة المسارات وتعديلها وتشغيلها.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول عليه',
        content: [
          '**اختر مدير حزم أو مثبّت Windows أو التطبيق التجريبي أو Docker.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[dagu.sh](https://dagu.sh/ar)',
          },
          {
            'الخيار': 'Homebrew',
            'طريقة الحصول': 'brew install dagu',
          },
          {
            'الخيار': 'مثبّت Windows',
            'طريقة الحصول': '[تنزيل](https://github.com/dagucloud/dagu/releases/latest/download/dagu-windows-amd64-setup.exe)',
          },
          {
            'الخيار': 'تطبيق سطح المكتب (تجريبي)',
            'طريقة الحصول': '[التعليمات](https://docs.dagu.sh/getting-started/installation/desktop)',
          },
          {
            'الخيار': 'Docker',
            'طريقة الحصول': '[التعليمات](https://docs.dagu.sh/getting-started/installation/docker)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[GitHub](https://github.com/dagucloud/dagu)',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول': '[السياسة](https://dagu.sh/privacy)',
          },
        ],
        note: 'بعد التثبيت يفتح الأمر الموثق dagu start-all الواجهة على localhost في المنفذ 8080.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات والنماذج المحلية',
        content: [
          '**كل ما يلي من موقع المشروع وREADME والشيفرة.**',
        ],
        items: [
          'جدولة cron بمناطق زمنية وإعادة محاولة وطوابير واستدراك التشغيلات الفائتة.',
          'مهام بشرية توقف التشغيل حتى يجيب شخص ما.',
          'أوامر عبر SSH وحاويات Docker ومهام Kubernetes بوصفها خطوات.',
          '[مزوّد للنماذج المحلية](https://github.com/dagucloud/dagu/tree/v2.31.1/internal/llm/providers/local) لـ Ollama وvLLM وllama.cpp وLocalAI دون مفتاح API، والعنوان الافتراضي لـ Ollama هو http://localhost:11434/v1.',
          'يمكن استخدام مزوّدين مستضافين بدلًا من ذلك، وترسل تلك الخطوات مدخلاتها إليهم.',
          'واجهة REST وخادم MCP المدمج.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب المشروع، يحفظ Dagu المستضاف ذاتيًا مسارات العمل والسجلات والتاريخ في ملفات على خادمك.** وتقول [سياسة الخصوصية](https://dagu.sh/privacy) إن إرسال سجلات تدقيق الخادم إلى Dagu متوقف افتراضيًا، وإن تحليلات الموقع تعتمد على الموافقة.',
          'تُظهر الشيفرة المصدرية فحص تحديثات لدى GitHub مفعّلًا افتراضيًا، ويوقفه DAGU_CHECK_UPDATES=false. أما Dagu Cloud ضمن الخطط المدفوعة فلوحة تحكم مستضافة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تفحص PromptQuorum حركة الشبكة.',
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
            'التطبيق': '[n8n](/ar/power-local-llm/n8n-review)',
            'المنصات': 'ويب وLinux وMac وWindows',
            'السعر / الترخيص': 'مجاني جزئيًا / fair-code',
            'الفرق الأساسي': 'محرر عقد بتكاملات كثيرة',
          },
          {
            'التطبيق': '[Activepieces](/ar/power-local-llm/activepieces-review)',
            'المنصات': 'استضافة ذاتية، ويب',
            'السعر / الترخيص': 'مجاني جزئيًا / نواة MIT',
            'الفرق الأساسي': 'أتمتة دون برمجة',
          },
          {
            'التطبيق': '[Sim](/ar/power-local-llm/sim-review)',
            'المنصات': 'استضافة ذاتية وويب وMac وLinux',
            'السعر / الترخيص': 'مجاني جزئيًا / نواة Apache-2.0',
            'الفرق الأساسي': 'لوحة لبناء مسارات الوكلاء',
          },
        ],
        note: 'راجع الشروط الحالية لدى كل مشروع؛ لم نختبر أيًا منها مقابل Dagu.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل أحتاج إلى قاعدة بيانات؟',
            a: 'لا. يقول README إن Dagu يحفظ حالته في ملفات محلية دون قاعدة بيانات أو وسيط رسائل خارجي.',
          },
          {
            q: 'هل هو محرر مرئي؟',
            a: 'مسارات العمل ملفات YAML، وتضيف واجهة الويب محررًا مرئيًا.',
          },
          {
            q: 'هل يعمل دون إنترنت؟',
            a: 'يصف المشروع العمل في بيئات معزولة، وتُدرج تراخيص دون اتصال للميزات المدفوعة في Team وPro وEnterprise.',
          },
          {
            q: 'هل هو مجاني للشركات؟',
            a: 'نسخة Community برخصة GPL 3.0 ومجانية على أي عدد من الخوادم؛ استشر مختصًا بشأن التزامات الترخيص عند إعادة التوزيع.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Dagu من لديه سكربتات ويريد جدولة وسجلات وإعادة محاولة دون قاعدة بيانات. على الفرق التي تحتاج إلى أدوار أن تخطط لخطة مدفوعة، وأن تختبر خطوات النماذج على الجهاز الذي سينفذها.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Dagu](https://dagu.sh/ar) — موقع المشروع',
          '[Dagu pricing](https://dagu.sh/pricing) — النسخ والأسعار',
          '[Dagu README](https://github.com/dagucloud/dagu#readme) — الميزات والتثبيت والتحذيرات',
          '[Local model provider code](https://github.com/dagucloud/dagu/tree/v2.31.1/internal/llm/providers/local) — دعم النماذج المحلية',
          '[Model connections spec](https://github.com/dagucloud/dagu/blob/v2.31.1/specs/093-model-connections.md) — الإعدادات المحلية وقيد العمال',
          '[Dagu privacy policy](https://dagu.sh/privacy) — معالجة البيانات',
          '[Release v2.31.1](https://github.com/dagucloud/dagu/releases/tag/v2.31.1) — آخر إصدار',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[n8n Review](/ar/power-local-llm/n8n-review) — منصة أتمتة قائمة على العقد.',
          '[Activepieces Review](/ar/power-local-llm/activepieces-review) — أداة أتمتة دون برمجة.',
          '[Sim Review](/ar/power-local-llm/sim-review) — لوحة لمسارات الوكلاء.',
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
    heroImage: '/images/dagu-review-hero-zh.webp',
    title: 'Dagu 评测：免费版中每个用户都拥有管理员权限',
    seoTitle: 'Dagu 评测：免费版中每个用户都拥有管理员权限',
    intro: 'Dagu 是一款开源工作流引擎：用 YAML 文件描述任务，它在你的机器上定时执行并记录日志。本评测依据 2026年12月25日查阅的项目网站、价格页、代码仓库和隐私政策；PromptQuorum 未安装或测试过 Dagu。',
    metaDescription: 'Dagu 在自己的机器上运行 YAML 工作流，并提供网页界面。本文说明免费版缺少哪些功能、本地模型如何接入，以及安装前应当逐项核对的要点与注意事项。',
    twitterDescription: 'Dagu 在自己的机器上运行 YAML 工作流，并提供网页界面。本文说明免费版缺少哪些功能、本地模型如何接入，以及安装前应当逐项核对的要点与注意事项。',
    audience: '适合需要定时运行脚本或容器、想要网页界面并可能调用本地模型的读者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Dagu 评测',
    targetKeywords: [
      'dagu 评测',
      'dagu 工作流',
      'dagu ollama',
      'dagu 权限',
      '自托管工作流引擎',
      'dagu 对比 n8n',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Dagu 把脚本变成在自己机器上定时运行的工作流。** **免费的 Community 版中所有用户都是管理员，账号只应发给可以完全信任的人。**',
    quickAnswerTop: {
      zh: {
        question: 'Dagu 工作流能用本地模型吗？',
        answer: '可以：据项目源代码，聊天步骤可指向 Ollama、vLLM、llama.cpp 或 LocalAI。',
        bullets: [
          '单个程序自带网页界面，无需外部数据库。',
          'Community 版免费，采用 GPL 3.0。',
          '不附带任何模型。',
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
        label: '安装 Dagu 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Dagu 是什么？',
        anchor: 'what-is-dagu',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '功能与本地模型',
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
            text: 'Dagu 是一款自托管工作流引擎，执行用 YAML 定义的任务并在浏览器中展示。',
          },
          {
            type: 'plain-terms',
            text: '写明哪些命令按什么顺序运行，Dagu 就会按时执行、失败重试并保存日志。',
          },
        ],
        items: [
          '维护情况：2.31.1 版本于 2026年12月20日发布，代码最近一次改动为 2026年12月25日，因此不适用“项目停更”提醒。',
          '系统：macOS、Windows、Linux，以及 Docker 和 Kubernetes。',
          '步骤类型：Shell 命令、容器、SSH、聊天模型和人工审批。',
          '作者：GitHub 组织 dagucloud。',
        ],
        callouts: [
          {
            type: 'note',
            text: '资料查阅于 2026年12月25日；可靠性和吞吐量方面的说法未经测试。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Dagu 之前',
        content: '**先决定谁能拿到账号，以及工作流可以访问什么。**',
        items: [
          '[价格页](https://dagu.sh/pricing)显示 Community 版所有用户均为管理员。按角色授权、单点登录和审计日志需要 Team（每月50美元）或 Pro（每月150美元）。',
          '工作流执行的是真实命令。[README](https://github.com/dagucloud/dagu#readme) 提醒：挂载 Docker 套接字会让工作流控制宿主机。',
          'localhost 这类模型地址指向 Dagu 所在机器；据[规范文档](https://github.com/dagucloud/dagu/blob/v2.31.1/specs/093-model-connections.md)，在独立 worker 上运行时使用它会失败。',
          '桌面应用仍标注为测试版；命令行程序是更成熟的方式。',
        ],
        note: '价格与条款以查阅当日开发方网站为准。',
      },
      overview: {
        id: 'what-is-dagu',
        title: 'Dagu 是什么？',
        content: [
          '**Dagu 是一个单一程序，用看得见的工作流替代零散的 cron 任务。** 每个工作流在 YAML 文件中列出步骤和依赖，网页界面提供可视化工作流编辑器、日志和运行历史。',
          '源代码在 [dagucloud/dagu](https://github.com/dagucloud/dagu)，[项目网站](https://dagu.sh/zh)提供文档入口。内置 MCP 服务器让 AI 助手读取、编辑和运行工作流。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**可选包管理器、Windows 安装程序、桌面测试版或 Docker。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': '官网',
            '获取方式': '[dagu.sh](https://dagu.sh/zh)',
          },
          {
            '项目': 'Homebrew',
            '获取方式': 'brew install dagu',
          },
          {
            '项目': 'Windows 安装程序',
            '获取方式': '[下载](https://github.com/dagucloud/dagu/releases/latest/download/dagu-windows-amd64-setup.exe)',
          },
          {
            '项目': '桌面应用（测试版）',
            '获取方式': '[说明](https://docs.dagu.sh/getting-started/installation/desktop)',
          },
          {
            '项目': 'Docker',
            '获取方式': '[说明](https://docs.dagu.sh/getting-started/installation/docker)',
          },
          {
            '项目': '源代码',
            '获取方式': '[GitHub](https://github.com/dagucloud/dagu)',
          },
          {
            '项目': '隐私政策',
            '获取方式': '[政策](https://dagu.sh/privacy)',
          },
        ],
        note: '安装后运行文档中的 dagu start-all，即可在 localhost 的 8080 端口打开界面。',
      },
      features: {
        id: 'key-features',
        title: '功能与本地模型',
        content: [
          '**以下内容来自项目网站、README 和源代码。**',
        ],
        items: [
          '支持时区的 cron 定时、重试、队列和错过任务补跑。',
          '需要人工回应时暂停运行的任务。',
          'SSH 命令、Docker 容器和 Kubernetes Job 均可作为步骤。',
          '面向 Ollama、vLLM、llama.cpp 和 LocalAI 的[本地模型接入](https://github.com/dagucloud/dagu/tree/v2.31.1/internal/llm/providers/local)无需 API 密钥，Ollama 默认地址为 http://localhost:11434/v1。',
          '也可改用托管模型服务商，此类步骤会把输入发送给对方。',
          'REST API 和内置 MCP 服务器。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**按项目方说明，自托管的 Dagu 把工作流、日志和历史以文件形式保存在你的服务器上。** [隐私政策](https://dagu.sh/privacy)称向 Dagu 发送服务器审计日志默认关闭，网站分析需经同意。',
          '源代码显示，向 GitHub 检查更新默认开启；设置 DAGU_CHECK_UPDATES=false 可关闭。付费版中的 Dagu Cloud 是托管控制台。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未检查网络流量。',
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
            '应用': '[n8n](/zh/power-local-llm/n8n-review)',
            '平台': '网页、Linux、Mac、Windows',
            '价格/许可': '免费增值 / fair-code',
            '主要区别': '集成众多的节点编辑器',
          },
          {
            '应用': '[Activepieces](/zh/power-local-llm/activepieces-review)',
            '平台': '自托管、网页',
            '价格/许可': '免费增值 / MIT 核心',
            '主要区别': '无代码自动化',
          },
          {
            '应用': '[Sim](/zh/power-local-llm/sim-review)',
            '平台': '自托管、网页、Mac、Linux',
            '价格/许可': '免费增值 / Apache-2.0 核心',
            '主要区别': '搭建智能体流程的画布',
          },
        ],
        note: '请到各项目核对最新条款；未与 Dagu 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '需要数据库吗？',
            a: '不需要。README 称 Dagu 把状态存在本地文件中，无需外部数据库或消息中间件。',
          },
          {
            q: '它是可视化编辑器吗？',
            a: '工作流是 YAML 文件，网页界面另提供可视化编辑器。',
          },
          {
            q: '能离线运行吗？',
            a: '项目介绍了隔离网络的用法；付费功能的离线许可列于 Team、Pro 和 Enterprise。',
          },
          {
            q: '公司使用免费吗？',
            a: 'Community 版为 GPL 3.0，任意数量服务器均免费；如需再分发请确认许可义务。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Dagu 适合已有脚本、想要定时、日志和重试而不想维护数据库的人。需要区分角色的团队应预算付费版，含模型的步骤请在实际执行的机器上测试。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Dagu](https://dagu.sh/zh) — 项目网站',
          '[Dagu pricing](https://dagu.sh/pricing) — 版本与价格',
          '[Dagu README](https://github.com/dagucloud/dagu#readme) — 功能、安装与提醒',
          '[Local model provider code](https://github.com/dagucloud/dagu/tree/v2.31.1/internal/llm/providers/local) — 本地模型支持',
          '[Model connections spec](https://github.com/dagucloud/dagu/blob/v2.31.1/specs/093-model-connections.md) — 本地预设与 worker 限制',
          '[Dagu privacy policy](https://dagu.sh/privacy) — 数据处理方式',
          '[Release v2.31.1](https://github.com/dagucloud/dagu/releases/tag/v2.31.1) — 最新版本',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[n8n Review](/zh/power-local-llm/n8n-review) — 节点式自动化平台。',
          '[Activepieces Review](/zh/power-local-llm/activepieces-review) — 无代码自动化工具。',
          '[Sim Review](/zh/power-local-llm/sim-review) — 搭建智能体流程的画布。',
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
    heroImage: '/images/dagu-review-hero-ko.webp',
    title: 'Dagu 리뷰: 무료판에서는 모든 사용자가 관리자입니다',
    seoTitle: 'Dagu 리뷰: 무료판에서는 모든 사용자가 관리자입니다',
    intro: 'Dagu는 오픈 소스 워크플로 엔진입니다. 작업을 YAML 파일에 적으면 내 컴퓨터에서 예약 실행하고 기록합니다. 이 리뷰는 2026년 12월 25일에 확인한 프로젝트 사이트, 요금 페이지, 저장소, 개인정보 처리방침을 바탕으로 합니다. PromptQuorum은 Dagu를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Dagu는 내 컴퓨터에서 YAML 워크플로를 실행하고 웹 화면으로 보여 줍니다. 무료판에 없는 기능, 로컬 모델 연결, 설치 전 확인할 점을 정리했습니다.',
    twitterDescription: 'Dagu는 내 컴퓨터에서 YAML 워크플로를 실행하고 웹 화면으로 보여 줍니다. 무료판에 없는 기능, 로컬 모델 연결, 설치 전 확인할 점을 정리했습니다.',
    audience: '스크립트나 컨테이너를 예약 실행하고 웹 화면을 원하며, 필요하면 로컬 모델을 부르고 싶은 분.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Dagu 리뷰',
    targetKeywords: [
      'dagu 리뷰',
      'dagu 워크플로',
      'dagu ollama',
      'dagu rbac',
      '셀프 호스팅 워크플로 엔진',
      'dagu n8n 비교',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Dagu는 스크립트를 내 컴퓨터에서 예약 실행되는 워크플로로 바꿉니다.** **무료 Community 판에서는 모든 사용자가 관리자이므로, 모든 것을 맡길 수 있는 사람에게만 계정을 주십시오.**',
    quickAnswerTop: {
      ko: {
        question: 'Dagu 워크플로에서 로컬 모델을 쓸 수 있습니까?',
        answer: '가능합니다. 프로젝트 소스 코드에 따르면 채팅 단계가 Ollama, vLLM, llama.cpp, LocalAI를 지정할 수 있습니다.',
        bullets: [
          '웹 화면을 갖춘 단일 프로그램이며 외부 데이터베이스가 없습니다.',
          'Community 판은 GPL 3.0으로 무료입니다.',
          '모델은 포함되어 있지 않습니다.',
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
        label: 'Dagu를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Dagu란?',
        anchor: 'what-is-dagu',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '기능과 로컬 모델',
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
            text: 'Dagu는 YAML로 정의한 작업을 실행하고 브라우저에 보여 주는 셀프 호스팅 워크플로 엔진입니다.',
          },
          {
            type: 'plain-terms',
            text: '어떤 명령을 어떤 순서로 실행할지 적으면 Dagu가 제때 실행하고, 실패하면 다시 시도하며 기록을 남깁니다.',
          },
        ],
        items: [
          '유지보수: 2.31.1 버전은 2026년 12월 20일 출시, 코드의 마지막 변경은 2026년 12월 25일이라 방치 프로젝트 경고 대상이 아닙니다.',
          '지원: macOS, Windows, Linux와 Docker, Kubernetes.',
          '단계: 셸 명령, 컨테이너, SSH, 채팅 모델, 사람의 승인.',
          '개발: GitHub 조직 dagucloud.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일 확인. 안정성과 처리량에 관한 주장은 시험하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Dagu를 설치하기 전에',
        content: '**누구에게 계정을 줄지, 워크플로가 무엇에 접근해도 되는지 먼저 정하십시오.**',
        items: [
          '[요금 페이지](https://dagu.sh/pricing)에 따르면 Community 판은 모든 사용자가 관리자입니다. 역할별 권한, 통합 로그인, 감사 로그는 Team(월 50달러) 또는 Pro(월 150달러)가 필요합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
          '워크플로는 실제 명령을 실행합니다. [README](https://github.com/dagucloud/dagu#readme)는 Docker 소켓을 연결하면 호스트를 제어할 수 있게 된다고 경고합니다.',
          'localhost 같은 모델 주소는 Dagu가 설치된 컴퓨터를 가리킵니다. [명세](https://github.com/dagucloud/dagu/blob/v2.31.1/specs/093-model-connections.md)에 따르면 별도 워커에서 실행하면 이 주소는 실패합니다.',
          '데스크톱 앱은 아직 베타이며, 명령줄 프로그램이 더 자리 잡은 방식입니다.',
        ],
        note: '가격과 조건은 확인 당시 개발사 사이트 기준입니다.',
      },
      overview: {
        id: 'what-is-dagu',
        title: 'Dagu란?',
        content: [
          '**Dagu는 흩어진 cron 설정을 눈에 보이는 워크플로로 바꾸는 단일 프로그램입니다.** 워크플로마다 단계와 의존 관계를 YAML 파일에 적고, 웹 화면은 시각적 워크플로 편집기와 로그, 실행 이력을 제공합니다.',
          '소스는 [dagucloud/dagu](https://github.com/dagucloud/dagu), 문서는 [프로젝트 사이트](https://dagu.sh)에서 연결됩니다. 내장 MCP 서버로 AI 도우미가 워크플로를 읽고 수정하고 실행할 수 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**패키지 관리자, Windows 설치 파일, 데스크톱 베타, Docker 중에서 고릅니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '받는 방법': '[dagu.sh](https://dagu.sh)',
          },
          {
            '항목': 'Homebrew',
            '받는 방법': 'brew install dagu',
          },
          {
            '항목': 'Windows 설치 파일',
            '받는 방법': '[다운로드](https://github.com/dagucloud/dagu/releases/latest/download/dagu-windows-amd64-setup.exe)',
          },
          {
            '항목': '데스크톱 앱(베타)',
            '받는 방법': '[안내](https://docs.dagu.sh/getting-started/installation/desktop)',
          },
          {
            '항목': 'Docker',
            '받는 방법': '[안내](https://docs.dagu.sh/getting-started/installation/docker)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[GitHub](https://github.com/dagucloud/dagu)',
          },
          {
            '항목': '개인정보',
            '받는 방법': '[처리방침](https://dagu.sh/privacy)',
          },
        ],
        note: '설치 후 문서의 dagu start-all 명령을 실행하면 localhost 8080 포트에서 화면이 열립니다.',
      },
      features: {
        id: 'key-features',
        title: '기능과 로컬 모델',
        content: [
          '**모두 프로젝트 사이트, README, 소스 코드를 따른 것입니다.**',
        ],
        items: [
          '시간대를 지원하는 cron 예약, 재시도, 대기열, 누락 실행 보충.',
          '사람이 답할 때까지 실행을 멈추는 작업.',
          'SSH 명령, Docker 컨테이너, Kubernetes Job을 단계로 사용.',
          'Ollama, vLLM, llama.cpp, LocalAI용 [로컬 모델 연결](https://github.com/dagucloud/dagu/tree/v2.31.1/internal/llm/providers/local)은 API 키가 필요 없으며, Ollama 기본 주소는 http://localhost:11434/v1입니다.',
          '호스팅 모델 제공사도 쓸 수 있으며, 해당 단계의 입력은 제공사로 전송됩니다.',
          'REST API와 내장 MCP 서버.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**프로젝트 설명에 따르면 셀프 호스팅한 Dagu는 워크플로, 로그, 이력을 내 서버의 파일에 저장합니다.** [개인정보 처리방침](https://dagu.sh/privacy)에 따르면 서버 감사 로그의 Dagu 전송은 기본적으로 꺼져 있고, 웹사이트 분석은 동의를 받습니다.',
          '소스 코드에 따르면 GitHub 업데이트 확인이 기본으로 켜져 있으며 DAGU_CHECK_UPDATES=false로 끌 수 있습니다. 유료 요금제의 Dagu Cloud는 호스팅 콘솔입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 네트워크 트래픽을 분석하지 않았습니다.',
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
            '앱': '[n8n](/ko/power-local-llm/n8n-review)',
            '플랫폼': '웹, Linux, Mac, Windows',
            '가격 / 라이선스': '부분 유료 / fair-code',
            '주요 차이': '연동이 많은 노드 편집기',
          },
          {
            '앱': '[Activepieces](/ko/power-local-llm/activepieces-review)',
            '플랫폼': '셀프 호스팅, 웹',
            '가격 / 라이선스': '부분 유료 / MIT 코어',
            '주요 차이': '노코드 자동화',
          },
          {
            '앱': '[Sim](/ko/power-local-llm/sim-review)',
            '플랫폼': '셀프 호스팅, 웹, Mac, Linux',
            '가격 / 라이선스': '부분 유료 / Apache-2.0 코어',
            '주요 차이': '에이전트 흐름 캔버스',
          },
        ],
        note: '최신 조건은 각 프로젝트에서 확인하십시오. Dagu와 비교 시험하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '데이터베이스가 필요합니까?',
            a: '아닙니다. README에 따르면 상태를 로컬 파일에 저장하며 외부 데이터베이스나 메시지 브로커가 필요 없습니다.',
          },
          {
            q: '시각적 편집기입니까?',
            a: '워크플로는 YAML 파일이고, 웹 화면에 시각적 편집기가 더해집니다.',
          },
          {
            q: '인터넷 없이 동작합니까?',
            a: '프로젝트는 폐쇄망 사용을 설명하며, 유료 기능의 오프라인 라이선스는 Team, Pro, Enterprise에 있습니다.',
          },
          {
            q: '회사에서 무료로 쓸 수 있습니까?',
            a: 'Community 판은 GPL 3.0이며 서버 수와 관계없이 무료입니다. 재배포한다면 라이선스 의무를 확인하십시오.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: '이미 스크립트가 있고 데이터베이스 없이 예약, 로그, 재시도를 원하는 분에게 맞습니다. 역할 구분이 필요한 팀은 유료 요금제를 고려하고, 모델 단계는 실제 실행할 컴퓨터에서 시험하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Dagu](https://dagu.sh) — 프로젝트 사이트',
          '[Dagu pricing](https://dagu.sh/pricing) — 판과 요금',
          '[Dagu README](https://github.com/dagucloud/dagu#readme) — 기능, 설치, 주의 사항',
          '[Local model provider code](https://github.com/dagucloud/dagu/tree/v2.31.1/internal/llm/providers/local) — 로컬 모델 지원',
          '[Model connections spec](https://github.com/dagucloud/dagu/blob/v2.31.1/specs/093-model-connections.md) — 로컬 기본값과 워커 제한',
          '[Dagu privacy policy](https://dagu.sh/privacy) — 데이터 처리',
          '[Release v2.31.1](https://github.com/dagucloud/dagu/releases/tag/v2.31.1) — 최신 릴리스',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[n8n Review](/ko/power-local-llm/n8n-review) — 노드 기반 자동화 플랫폼.',
          '[Activepieces Review](/ko/power-local-llm/activepieces-review) — 노코드 자동화 도구.',
          '[Sim Review](/ko/power-local-llm/sim-review) — 에이전트 흐름 캔버스.',
          '[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
