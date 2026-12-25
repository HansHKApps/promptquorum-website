// Orbi Review (Low Code, LLC)
// Slug: orbi-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/orbi-build/orbi (README, releases, docs/getting-started, installation,
// security, providers), orbi.build (/, /trust, /about, /privacy, /terms). Latest release 0.7.94 (2026-12-22) -> no stale warning.
// No prices stated: self-hosting is free; Cloud prices are left to the vendor page.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    originalSource: 'https://orbi.build/',
    nugget: {
      angle: 'agent sessions are not network-sandboxed',
      fact: 'The maker\'s trust page says agent sessions have full network access with no network sandbox or command whitelist, and self-hosted sessions run as the Runner\'s user and inherit its environment.',
      sourceUrl: 'https://orbi.build/trust',
      readDate: '2026-12-25',
    },
    theme: 'Productivity & Knowledge Tools',
    title: 'Orbi: Its Docs Say Agent Runs Have No Network Sandbox',
    seoTitle: 'Orbi: Its Docs Say Agent Runs Have No Network Sandbox',
    intro: 'Orbi is an open-source tool that turns a labelled GitHub Issue into a reviewed and merged pull request, using a coding agent on your own machine or in the paid Orbi Cloud. This review is based on the GitHub repository and documentation and on orbi.build\'s trust, about, privacy and terms pages, read on 25 December 2026; PromptQuorum has not installed or tested Orbi.',
    metaDescription: 'Orbi\'s trust page says agent sessions have full network access and no command whitelist. It merges pull requests on its own, so check your CI first.',
    twitterDescription: 'Orbi review: how the Issue-to-merge loop works, what the maker says about sandboxing, and what you need to run it with a local model.',
    audience: 'Developers who want an agent to deliver GitHub Issues and need to know what it may touch before giving it a token.',
    readTime: '6 min read',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'orbi review',
    targetKeywords: [
      'orbi review',
      'orbi ai coding agent',
      'orbi github issues',
      'orbi self-hosted',
      'software dark factory',
      'orbi local model',
      'orbi security',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Orbi\'s own trust page says its agent sessions have full network access, with no network sandbox or command whitelist, and self-hosted sessions run as your Runner user.** **Orbi can also merge pull requests by itself, so give it a narrowly scoped token and a repository with real CI.**',
    quickAnswerTop: {
      en: {
        question: 'Is Orbi safe to run on my machine?',
        answer: 'Treat it as code with your user\'s rights: the maker states there is no network sandbox or command whitelist.',
        bullets: [
          'The maker says only its Runner merges, after an independent review.',
          'CI must pass when your repository reports CI; without CI that gate does not exist.',
          'Self-hosting needs Linux with systemd or macOS with launchd.',
          'A local model needs an OpenAI-compatible server that you run.',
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
        label: 'Before You Install Orbi',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Orbi?',
        anchor: 'what-is-orbi',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'How a Delivery Works',
        anchor: 'how-a-delivery-works',
      },
      {
        label: 'Safety Boundaries',
        anchor: 'safety',
      },
      {
        label: 'Running a Local Model',
        anchor: 'local-model',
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
            text: 'Orbi picks up GitHub Issues labelled ai-ready, lets an agent write the code, has a second session review it and merges the result.',
          },
          {
            type: 'plain-terms',
            text: 'You describe a task in an Issue, add a label, and later find a reviewed pull request that may already be merged.',
          },
        ],
        items: [
          'License: GNU AGPL-3.0, or the Sustainable Use License as an alternative.',
          'Maintenance: version 0.7.94 was released on 22 December 2026, so no stale-project warning applies.',
          'Maker: Low Code, LLC, registered in the United States.',
          'Price: self-hosting is free; the managed Orbi Cloud is a paid subscription.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Orbi',
        content: [
          '**Decide which repository, token and machine the agent may use before you run the installer.**',
        ],
        items: [
          'Easy to miss: the [trust page](https://orbi.build/trust) says there is no network sandbox and no command whitelist.',
          'Use a dedicated user or machine, and a fine-grained GitHub token limited to the repositories Orbi works on.',
          'Set up branch protection and required checks: a repository without CI has no CI gate.',
          'Requirements: Linux with systemd or macOS with launchd, git, gh 2.99 or newer, curl and a model endpoint; the installer provisions Python 3.14.',
          'macOS: the README says the launchd path is not yet verified on real hardware.',
          'Alternatives: [Aider](/power-local-llm/aider-review) or [OpenHands](/power-local-llm/openhands-review), if you want to steer each step yourself.',
          'What this page adds: the safety limits and requirements in one place.',
        ],
      },
      overview: {
        id: 'what-is-orbi',
        title: 'What Is Orbi?',
        content: [
          '**Orbi is what its maker calls a software dark factory for GitHub.** According to the [README](https://github.com/orbi-build/orbi#readme), GitHub Issues are the only state store, with no database, queue or daemon.',
          'A timer on your machine starts a run every five minutes. Each run works on one Issue or resumes one open pull request.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The maker recommends the installer script for self-hosting; read it before you pipe it into a shell.**',
        ],
        columns: [
          'Option',
          'Where',
        ],
        rows: [
          {
            Option: 'Installer script',
            Where: '[install.sh](https://github.com/orbi-build/orbi/blob/main/install.sh)',
          },
          {
            Option: 'CLI package',
            Where: '[PyPI: orbi-cli](https://pypi.org/project/orbi-cli/)',
          },
          {
            Option: 'Source code',
            Where: '[orbi-build/orbi](https://github.com/orbi-build/orbi)',
          },
          {
            Option: 'Website',
            Where: '[orbi.build](https://orbi.build/)',
          },
          {
            Option: 'Privacy policy',
            Where: '[orbi.build/privacy](https://orbi.build/privacy)',
          },
        ],
        note: 'Latest release: [0.7.94](https://github.com/orbi-build/orbi/releases/tag/v0.7.94). The PyPI package gives you only the orbi command; the [installation page](https://github.com/orbi-build/orbi/blob/main/docs/installation.mdx) also lists a community Docker image, which it calls unofficial.',
      },
      loop: {
        id: 'how-a-delivery-works',
        title: 'How a Delivery Works',
        content: [
          '**The maker describes this path from Issue to merge:**',
        ],
        items: [
          'You label an Issue ai-ready.',
          'Orbi creates a branch and a separate worktree.',
          'The coding agent plans, writes the code and tests, then stops at a commit.',
          'The Runner pushes the branch and opens a pull request.',
          'An independent review session checks it; review and fix is capped at five rounds.',
          'The Runner merges, or labels the Issue ai-blocked for a person.',
        ],
      },
      safety: {
        id: 'safety',
        title: 'Safety Boundaries',
        content: [
          '**The maker\'s [security page](https://github.com/orbi-build/orbi/blob/main/docs/security.mdx) describes the limits as delivery rules, not as a sandbox.**',
        ],
        items: [
          'The session inherits the Runner\'s environment, including the GitHub credential.',
          'The page says a gh command the agent runs in its shell is not intercepted by Orbi\'s guard.',
          'A release task can push a version commit straight to the base branch.',
          'Orbi ships no security scanner of its own; add scanners to your CI.',
          'GitHub branch protection remains the final boundary.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Orbi\'s [trust page](https://orbi.build/trust) states that agent sessions have full network access. Text in an Issue or a web page can influence an agent, so run it only on repositories and machines where a wrong command is something you can recover from.',
          },
        ],
      },
      local: {
        id: 'local-model',
        title: 'Running a Local Model',
        content: [
          '**The [provider guide](https://github.com/orbi-build/orbi/blob/main/docs/providers.mdx) includes a template for a local OpenAI-compatible server, such as llama.cpp.** No GPU is required by Orbi itself; a local model needs hardware of its own.',
          'The maker says that in self-hosted use your code goes only to the model endpoint you configure. Your repository, Issues and pull requests are still on GitHub, so this is not an offline workflow.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Developers with a tested repository** and CI who want small Issues delivered unattended.',
          '**Teams that keep the record in GitHub** and want every step written there.',
          '**People with a spare Linux machine** to isolate the agent.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Code quality and success rate.** We ran no deliveries.',
          '**The merge gates in practice.** We read the documentation, not a live run.',
          '**Local-model results.** We did not try any model.',
          '**Not a good fit:** projects without tests or CI, Windows-only users and anyone who cannot accept autonomous merges.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'License',
          'Focus',
        ],
        rows: [
          {
            App: '[OpenHands](/power-local-llm/openhands-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'MIT',
            Focus: 'Autonomous coding agent platform',
          },
          {
            App: '[Aider](/power-local-llm/aider-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'Apache 2.0',
            Focus: 'Pair programming in the terminal',
          },
          {
            App: '[Agent Zero](/power-local-llm/agent-zero-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'MIT',
            Focus: 'Autonomous agent that can code',
          },
        ],
        note: 'Check each project\'s current license; none was tested against Orbi.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Orbi need GitHub?',
            a: 'Yes. Issues, labels and pull requests are where it keeps its state.',
          },
          {
            q: 'Can it run without a paid API?',
            a: 'The guide includes a local OpenAI-compatible template; you supply the model and hardware.',
          },
          {
            q: 'Who can merge?',
            a: 'The maker says only the Runner merges development pull requests, after a clean review.',
          },
          {
            q: 'Is it free?',
            a: 'Self-hosting is free. Orbi Cloud is paid; see the website for current plans.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'Orbi is an actively developed way to have GitHub Issues implemented, reviewed and merged without you watching. Because the maker states that agent sessions are not sandboxed, run it on an isolated machine with a narrow token, keep branch protection on and start with a repository you can afford to revert.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README](https://github.com/orbi-build/orbi#readme), [release 0.7.94](https://github.com/orbi-build/orbi/releases/tag/v0.7.94), read 25 December 2026.',
          '[getting started](https://github.com/orbi-build/orbi/blob/main/docs/getting-started.mdx), [installation](https://github.com/orbi-build/orbi/blob/main/docs/installation.mdx), [security](https://github.com/orbi-build/orbi/blob/main/docs/security.mdx), [providers](https://github.com/orbi-build/orbi/blob/main/docs/providers.mdx).',
          '[Trust page](https://orbi.build/trust), [about](https://orbi.build/about), [privacy](https://orbi.build/privacy) and [terms](https://orbi.build/terms).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Aider Review](/power-local-llm/aider-review): terminal pair programming.',
          '[OpenHands Review](/power-local-llm/openhands-review): autonomous coding agent platform.',
          '[Agent Zero Review](/power-local-llm/agent-zero-review): an autonomous agent that can code.',
          '[Local LLM Software Directory](/directory): the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Orbi: Its Docs Say Agent Runs Have No Network Sandbox',
      description: 'Orbi\'s trust page says agent sessions have full network access and no command whitelist. It merges pull requests on its own, so check your CI first.',
      url: 'https://www.promptquorum.com/power-local-llm/orbi-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: 'Developers who deliver software through GitHub Issues and pull requests',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Orbi',
          url: 'https://orbi.build/',
          softwareVersion: '0.7.94',
          operatingSystem: 'Linux, macOS',
          applicationCategory: 'DeveloperApplication',
          license: 'https://www.gnu.org/licenses/agpl-3.0.html',
        },
        {
          '@type': 'Thing',
          name: 'Autonomous coding agents',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/orbi-review',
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
          name: 'Orbi Review',
          item: 'https://www.promptquorum.com/power-local-llm/orbi-review',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Orbi: Laut Doku keine Netzwerk-Sandbox für Agenten',
    seoTitle: 'Orbi: Laut Doku keine Netzwerk-Sandbox für Agenten',
    intro: 'Orbi ist ein quelloffenes Werkzeug, das aus einem markierten GitHub-Issue einen geprüften und zusammengeführten Pull Request macht, mit einem Coding-Agenten auf Ihrem Rechner oder in der kostenpflichtigen Orbi Cloud. Diese Rezension stützt sich auf Repository und Dokumentation sowie die Trust-, About-, Datenschutz- und Nutzungsseiten von orbi.build, gelesen am 25. Dezember 2026; PromptQuorum hat Orbi weder installiert noch getestet.',
    metaDescription: 'Laut Orbis Trust-Seite haben Agenten vollen Netzwerkzugriff ohne Befehls-Whitelist. Orbi führt Pull Requests selbst zusammen, also prüfen Sie Ihre CI.',
    twitterDescription: 'Orbi im Überblick: Ablauf vom Issue zum Merge, was der Anbieter zur Sandbox sagt und was Sie für ein lokales Modell brauchen.',
    audience: 'Entwickler, die GitHub-Issues von einem Agenten abarbeiten lassen und vor der Token-Vergabe wissen wollen, was er darf.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'orbi test',
    targetKeywords: [
      'orbi test',
      'orbi ki coding agent',
      'orbi github issues',
      'orbi self-hosted',
      'software dark factory',
      'orbi lokales modell',
      'orbi sicherheit',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Laut Orbis eigener Trust-Seite haben Agentensitzungen vollen Netzwerkzugriff ohne Netzwerk-Sandbox oder Befehls-Whitelist, und selbst gehostet laufen sie als Ihr Runner-Benutzer.** **Orbi kann Pull Requests auch selbst zusammenführen; geben Sie ihm deshalb ein eng begrenztes Token und ein Repository mit echter CI.**',
    quickAnswerTop: {
      de: {
        question: 'Ist Orbi auf meinem Rechner sicher?',
        answer: 'Behandeln Sie es wie Code mit Ihren Benutzerrechten: Laut Anbieter gibt es weder Netzwerk-Sandbox noch Befehls-Whitelist.',
        bullets: [
          'Laut Anbieter führt nur sein Runner zusammen, nach unabhängiger Prüfung.',
          'CI muss bestehen, wenn Ihr Repository CI meldet; ohne CI fehlt diese Hürde.',
          'Selbst hosten braucht Linux mit systemd oder macOS mit launchd.',
          'Ein lokales Modell braucht einen OpenAI-kompatiblen Server, den Sie betreiben.',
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
        label: 'Vor der Installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Orbi?',
        anchor: 'what-is-orbi',
      },
      {
        label: 'Bezug',
        anchor: 'get-it',
      },
      {
        label: 'So läuft eine Lieferung',
        anchor: 'how-a-delivery-works',
      },
      {
        label: 'Sicherheitsgrenzen',
        anchor: 'safety',
      },
      {
        label: 'Mit lokalem Modell',
        anchor: 'local-model',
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
            text: 'Orbi nimmt GitHub-Issues mit dem Label ai-ready, lässt einen Agenten programmieren, eine zweite Sitzung prüfen und führt das Ergebnis zusammen.',
          },
          {
            type: 'plain-terms',
            text: 'Sie beschreiben eine Aufgabe in einem Issue, setzen ein Label und finden später einen geprüften, womöglich schon zusammengeführten Pull Request.',
          },
        ],
        items: [
          'Lizenz: GNU AGPL-3.0, alternativ die Sustainable Use License.',
          'Pflege: Version 0.7.94 erschien am 22. Dezember 2026, ein Hinweis auf fehlende Pflege ist daher nicht nötig.',
          'Anbieter: Low Code, LLC, in den USA registriert.',
          'Preis: Selbst hosten ist kostenlos; die verwaltete Orbi Cloud ist ein kostenpflichtiges Abo.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        content: [
          '**Legen Sie Repository, Token und Rechner fest, bevor Sie das Installationsskript starten.**',
        ],
        items: [
          'Leicht zu übersehen: Laut [Trust-Seite](https://orbi.build/trust) gibt es weder Netzwerk-Sandbox noch Befehls-Whitelist.',
          'Nutzen Sie einen eigenen Benutzer oder Rechner und ein fein begrenztes GitHub-Token nur für die betreffenden Repositories.',
          'Richten Sie Branch-Schutz und Pflichtprüfungen ein: Ein Repository ohne CI hat keine CI-Hürde.',
          'Voraussetzungen: Linux mit systemd oder macOS mit launchd, git, gh ab 2.99, curl und ein Modell-Endpunkt; Python 3.14 stellt das Skript bereit.',
          'macOS: Laut README ist der launchd-Weg noch nicht auf echter Hardware geprüft.',
          'Alternativen: [Aider](/de/power-local-llm/aider-review) oder [OpenHands](/de/power-local-llm/openhands-review), wenn Sie jeden Schritt selbst steuern wollen.',
          'Was diese Seite ergänzt: Sicherheitsgrenzen und Voraussetzungen an einem Ort.',
        ],
      },
      overview: {
        id: 'what-is-orbi',
        title: 'Was ist Orbi?',
        content: [
          '**Orbi ist laut Anbieter eine „Software-Dark-Factory“ für GitHub.** Laut [README](https://github.com/orbi-build/orbi#readme) sind GitHub-Issues der einzige Zustandsspeicher, ohne Datenbank, Warteschlange oder Daemon.',
          'Ein Timer auf Ihrem Rechner startet alle fünf Minuten einen Lauf. Jeder Lauf bearbeitet ein Issue oder setzt einen offenen Pull Request fort.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug',
        content: [
          '**Der Anbieter empfiehlt zum Selbsthosten das Installationsskript; lesen Sie es, bevor Sie es in eine Shell leiten.**',
        ],
        columns: [
          'Weg',
          'Adresse',
        ],
        rows: [
          {
            Weg: 'Installationsskript',
            Adresse: '[install.sh](https://github.com/orbi-build/orbi/blob/main/install.sh)',
          },
          {
            Weg: 'CLI-Paket',
            Adresse: '[PyPI: orbi-cli](https://pypi.org/project/orbi-cli/)',
          },
          {
            Weg: 'Quellcode',
            Adresse: '[orbi-build/orbi](https://github.com/orbi-build/orbi)',
          },
          {
            Weg: 'Website',
            Adresse: '[orbi.build](https://orbi.build/)',
          },
          {
            Weg: 'Datenschutz',
            Adresse: '[orbi.build/privacy](https://orbi.build/privacy)',
          },
        ],
        note: 'Neueste Version: [0.7.94](https://github.com/orbi-build/orbi/releases/tag/v0.7.94). Das PyPI-Paket liefert nur den Befehl orbi; die [Installationsseite](https://github.com/orbi-build/orbi/blob/main/docs/installation.mdx) nennt auch ein Docker-Image aus der Community, das sie als inoffiziell bezeichnet.',
      },
      loop: {
        id: 'how-a-delivery-works',
        title: 'So läuft eine Lieferung',
        content: [
          '**Der Anbieter beschreibt diesen Weg vom Issue zum Merge:**',
        ],
        items: [
          'Sie geben einem Issue das Label ai-ready.',
          'Orbi legt einen Branch und ein eigenes Arbeitsverzeichnis an.',
          'Der Coding-Agent plant, schreibt Code und Tests und endet mit einem Commit.',
          'Der Runner lädt den Branch hoch und öffnet einen Pull Request.',
          'Eine unabhängige Prüfsitzung kontrolliert; Prüfen und Nachbessern sind auf fünf Runden begrenzt.',
          'Der Runner führt zusammen oder markiert das Issue als ai-blocked für einen Menschen.',
        ],
      },
      safety: {
        id: 'safety',
        title: 'Sicherheitsgrenzen',
        content: [
          '**Die [Sicherheitsseite](https://github.com/orbi-build/orbi/blob/main/docs/security.mdx) des Anbieters beschreibt die Grenzen als Ablaufregeln, nicht als Sandbox.**',
        ],
        items: [
          'Die Sitzung erbt die Umgebung des Runners, inklusive GitHub-Zugangsdaten.',
          'Laut Seite fängt Orbis Schutz einen gh-Befehl nicht ab, den der Agent in seiner Shell ausführt.',
          'Eine Release-Aufgabe kann einen Versions-Commit direkt auf den Basis-Branch schieben.',
          'Orbi bringt keinen eigenen Sicherheitsscanner mit; ergänzen Sie Scanner in Ihrer CI.',
          'Der Branch-Schutz von GitHub bleibt die letzte Grenze.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Laut [Trust-Seite](https://orbi.build/trust) haben Agentensitzungen vollen Netzwerkzugriff. Texte in Issues oder Webseiten können einen Agenten beeinflussen; nutzen Sie ihn daher nur dort, wo Sie einen falschen Befehl wieder rückgängig machen können.',
          },
        ],
      },
      local: {
        id: 'local-model',
        title: 'Mit lokalem Modell',
        content: [
          '**Die [Anbieter-Anleitung](https://github.com/orbi-build/orbi/blob/main/docs/providers.mdx) enthält eine Vorlage für einen lokalen OpenAI-kompatiblen Server, etwa llama.cpp.** Orbi selbst braucht keine GPU; ein lokales Modell braucht eigene Hardware.',
          'Laut Anbieter geht beim Selbsthosten Ihr Code nur an den konfigurierten Modell-Endpunkt. Repository, Issues und Pull Requests liegen weiter auf GitHub, offline ist der Ablauf also nicht.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Entwickler mit getestetem Repository** und CI, die kleine Issues unbeaufsichtigt umsetzen lassen wollen.',
          '**Teams, die alles in GitHub dokumentieren** und jeden Schritt dort sehen möchten.',
          '**Wer einen freien Linux-Rechner hat,** um den Agenten zu isolieren.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Codequalität und Erfolgsquote.** Wir haben nichts ausliefern lassen.',
          '**Die Merge-Hürden in der Praxis.** Wir haben die Dokumentation gelesen, keinen Lauf beobachtet.',
          '**Ergebnisse lokaler Modelle.** Wir haben keines ausprobiert.',
          '**Weniger geeignet:** Projekte ohne Tests oder CI, reine Windows-Nutzer und alle, die keine selbsttätigen Merges wollen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'App',
          'Plattformen',
          'Lizenz',
          'Schwerpunkt',
        ],
        rows: [
          {
            App: '[OpenHands](/de/power-local-llm/openhands-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'MIT',
            Schwerpunkt: 'Plattform für Coding-Agenten',
          },
          {
            App: '[Aider](/de/power-local-llm/aider-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'Apache 2.0',
            Schwerpunkt: 'Pair Programming im Terminal',
          },
          {
            App: '[Agent Zero](/de/power-local-llm/agent-zero-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'MIT',
            Schwerpunkt: 'Autonomer Agent, der programmiert',
          },
        ],
        note: 'Prüfen Sie die aktuelle Lizenz; keines wurde gegen Orbi getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Braucht Orbi GitHub?',
            a: 'Ja. Dort liegen Issues, Labels und Pull Requests als Zustand.',
          },
          {
            q: 'Läuft es ohne kostenpflichtige API?',
            a: 'Die Anleitung enthält eine Vorlage für einen lokalen OpenAI-kompatiblen Server; Modell und Hardware stellen Sie.',
          },
          {
            q: 'Wer darf zusammenführen?',
            a: 'Laut Anbieter führt nur der Runner Entwicklungs-Pull-Requests nach sauberer Prüfung zusammen.',
          },
          {
            q: 'Ist es kostenlos?',
            a: 'Selbst hosten ist kostenlos. Orbi Cloud ist kostenpflichtig; aktuelle Pläne stehen auf der Website.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          'Orbi ist ein aktiv entwickelter Weg, GitHub-Issues ohne Ihr Zutun umsetzen, prüfen und zusammenführen zu lassen. Weil Agentensitzungen laut Anbieter nicht in einer Sandbox laufen: isolierter Rechner, enges Token, Branch-Schutz an, und starten Sie mit einem Repository, das Sie notfalls zurücksetzen können.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[README](https://github.com/orbi-build/orbi#readme), [release 0.7.94](https://github.com/orbi-build/orbi/releases/tag/v0.7.94), gelesen am 25. Dezember 2026.',
          '[Erste Schritte](https://github.com/orbi-build/orbi/blob/main/docs/getting-started.mdx), [Installation](https://github.com/orbi-build/orbi/blob/main/docs/installation.mdx), [Sicherheit](https://github.com/orbi-build/orbi/blob/main/docs/security.mdx), [Anbieter](https://github.com/orbi-build/orbi/blob/main/docs/providers.mdx).',
          '[Trust-Seite](https://orbi.build/trust), [Über uns](https://orbi.build/about), [Datenschutz](https://orbi.build/privacy) und [Bedingungen](https://orbi.build/terms).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Aider im Test](/de/power-local-llm/aider-review): Pair Programming im Terminal.',
          '[OpenHands im Test](/de/power-local-llm/openhands-review): Plattform für Coding-Agenten.',
          '[Agent Zero im Test](/de/power-local-llm/agent-zero-review): autonomer Agent, der programmiert.',
          '[Verzeichnis lokaler LLM-Software](/de/directory): der Katalog lokaler KI-Werkzeuge.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Orbi : selon sa doc, pas de bac à sable réseau d’agent',
    seoTitle: 'Orbi : selon sa doc, pas de bac à sable réseau d’agent',
    intro: 'Orbi est un outil open source qui transforme une Issue GitHub étiquetée en pull request relue puis fusionnée, avec un agent de code sur votre machine ou dans l’offre payante Orbi Cloud. Cet avis repose sur le dépôt et la documentation, ainsi que sur les pages trust, about, confidentialité et conditions d’orbi.build, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Orbi.',
    metaDescription: 'Selon la page trust d’Orbi, les agents ont un accès réseau complet sans liste blanche de commandes. Il fusionne seul : vérifiez d’abord votre CI.',
    twitterDescription: 'Avis Orbi : la boucle de l’Issue à la fusion, ce que dit l’éditeur sur le bac à sable et ce qu’il faut pour un modèle local.',
    audience: 'Développeurs qui veulent confier des Issues GitHub à un agent et savoir ce qu’il peut toucher avant de lui donner un jeton.',
    readTime: '6 min de lecture',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'avis orbi',
    targetKeywords: [
      'avis orbi',
      'orbi agent de code ia',
      'orbi issues github',
      'orbi auto-hébergé',
      'software dark factory',
      'orbi modèle local',
      'orbi sécurité',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**La page trust d’Orbi indique que les sessions d’agent ont un accès réseau complet, sans bac à sable réseau ni liste blanche de commandes, et qu’en auto-hébergement elles tournent sous l’utilisateur du Runner.** **Orbi peut aussi fusionner seul des pull requests : donnez-lui un jeton très restreint et un dépôt avec une vraie CI.**',
    quickAnswerTop: {
      fr: {
        question: 'Orbi est-il sûr sur ma machine ?',
        answer: 'Traitez-le comme du code ayant vos droits : l’éditeur indique qu’il n’y a ni bac à sable réseau ni liste blanche.',
        bullets: [
          'Selon l’éditeur, seul son Runner fusionne, après une relecture indépendante.',
          'La CI doit réussir si le dépôt en signale une ; sans CI, ce verrou n’existe pas.',
          'L’auto-hébergement exige Linux avec systemd ou macOS avec launchd.',
          'Un modèle local exige un serveur compatible OpenAI que vous gérez.',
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
        label: 'Avant d’installer',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce qu’Orbi ?',
        anchor: 'what-is-orbi',
      },
      {
        label: 'Obtenir Orbi',
        anchor: 'get-it',
      },
      {
        label: 'Déroulé d’une livraison',
        anchor: 'how-a-delivery-works',
      },
      {
        label: 'Limites de sécurité',
        anchor: 'safety',
      },
      {
        label: 'Avec un modèle local',
        anchor: 'local-model',
      },
      {
        label: 'Pour qui',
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
            text: 'Orbi prend les Issues GitHub étiquetées ai-ready, fait coder un agent, fait relire par une seconde session et fusionne le résultat.',
          },
          {
            type: 'plain-terms',
            text: 'Vous décrivez une tâche dans une Issue, ajoutez une étiquette et retrouvez ensuite une pull request relue, parfois déjà fusionnée.',
          },
        ],
        items: [
          'Licence : GNU AGPL-3.0, ou la Sustainable Use License au choix.',
          'Maintenance : la version 0.7.94 est sortie le 22 décembre 2026, aucun avertissement d’abandon n’est nécessaire.',
          'Éditeur : Low Code, LLC, enregistrée aux États-Unis.',
          'Prix : l’auto-hébergement est gratuit ; Orbi Cloud, géré, est un abonnement payant.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        content: [
          '**Choisissez le dépôt, le jeton et la machine avant de lancer le script d’installation.**',
        ],
        items: [
          'Facile à manquer : la [page trust](https://orbi.build/trust) indique qu’il n’y a ni bac à sable réseau ni liste blanche de commandes.',
          'Prévoyez un utilisateur ou une machine dédiés et un jeton GitHub à granularité fine limité aux dépôts concernés.',
          'Activez la protection de branche et les vérifications requises : un dépôt sans CI n’a pas de verrou CI.',
          'Prérequis : Linux avec systemd ou macOS avec launchd, git, gh 2.99 ou plus, curl et un point d’accès modèle ; le script fournit Python 3.14.',
          'macOS : le README indique que la voie launchd n’est pas encore vérifiée sur du matériel réel.',
          'Alternatives : [Aider](/fr/power-local-llm/aider-review) ou [OpenHands](/fr/power-local-llm/openhands-review) si vous voulez piloter chaque étape.',
          'Apport de cette page : limites de sécurité et prérequis au même endroit.',
        ],
      },
      overview: {
        id: 'what-is-orbi',
        title: 'Qu’est-ce qu’Orbi ?',
        content: [
          '**Orbi est, selon son éditeur, une « software dark factory » pour GitHub.** D’après le [README](https://github.com/orbi-build/orbi#readme), les Issues GitHub sont le seul stockage d’état, sans base de données, file d’attente ni démon.',
          'Une minuterie sur votre machine lance un cycle toutes les cinq minutes. Chaque cycle traite une Issue ou reprend une pull request ouverte.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir Orbi',
        content: [
          '**Pour l’auto-hébergement, l’éditeur recommande le script d’installation ; lisez-le avant de l’envoyer dans un shell.**',
        ],
        columns: [
          'Option',
          'Adresse',
        ],
        rows: [
          {
            Option: 'Script d’installation',
            Adresse: '[install.sh](https://github.com/orbi-build/orbi/blob/main/install.sh)',
          },
          {
            Option: 'Paquet CLI',
            Adresse: '[PyPI: orbi-cli](https://pypi.org/project/orbi-cli/)',
          },
          {
            Option: 'Code source',
            Adresse: '[orbi-build/orbi](https://github.com/orbi-build/orbi)',
          },
          {
            Option: 'Site web',
            Adresse: '[orbi.build](https://orbi.build/)',
          },
          {
            Option: 'Confidentialité',
            Adresse: '[orbi.build/privacy](https://orbi.build/privacy)',
          },
        ],
        note: 'Dernière version : [0.7.94](https://github.com/orbi-build/orbi/releases/tag/v0.7.94). Le paquet PyPI ne fournit que la commande orbi ; la [page d’installation](https://github.com/orbi-build/orbi/blob/main/docs/installation.mdx) cite aussi une image Docker communautaire, qu’elle dit non officielle.',
      },
      loop: {
        id: 'how-a-delivery-works',
        title: 'Déroulé d’une livraison',
        content: [
          '**L’éditeur décrit ce chemin de l’Issue à la fusion :**',
        ],
        items: [
          'Vous étiquetez une Issue ai-ready.',
          'Orbi crée une branche et un worktree séparé.',
          'L’agent planifie, écrit code et tests, puis s’arrête au commit.',
          'Le Runner pousse la branche et ouvre une pull request.',
          'Une session de relecture indépendante vérifie ; relecture et correctifs sont limités à cinq tours.',
          'Le Runner fusionne, ou marque l’Issue ai-blocked pour un humain.',
        ],
      },
      safety: {
        id: 'safety',
        title: 'Limites de sécurité',
        content: [
          '**La [page sécurité](https://github.com/orbi-build/orbi/blob/main/docs/security.mdx) décrit les limites comme des règles de livraison, pas comme un bac à sable.**',
        ],
        items: [
          'La session hérite de l’environnement du Runner, identifiants GitHub compris.',
          'Selon la page, une commande gh lancée par l’agent dans son shell n’est pas interceptée par le garde-fou d’Orbi.',
          'Une tâche de publication peut pousser un commit de version directement sur la branche de base.',
          'Orbi ne fournit pas de scanner de sécurité ; ajoutez-en à votre CI.',
          'La protection de branche de GitHub reste la dernière limite.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'La [page trust](https://orbi.build/trust) indique un accès réseau complet pour les sessions d’agent. Le texte d’une Issue ou d’une page web peut influencer un agent : ne l’utilisez que là où une mauvaise commande est réparable.',
          },
        ],
      },
      local: {
        id: 'local-model',
        title: 'Avec un modèle local',
        content: [
          '**Le [guide des fournisseurs](https://github.com/orbi-build/orbi/blob/main/docs/providers.mdx) contient un modèle pour un serveur local compatible OpenAI, comme llama.cpp.** Orbi n’exige pas de GPU ; un modèle local a ses propres besoins matériels.',
          'Selon l’éditeur, en auto-hébergement votre code ne va qu’au point d’accès modèle configuré. Dépôt, Issues et pull requests restent sur GitHub : ce n’est pas un flux hors ligne.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Développeurs avec un dépôt testé** et une CI qui veulent livrer de petites Issues sans surveillance.',
          '**Équipes qui gardent la trace dans GitHub** et veulent y voir chaque étape.',
          '**Qui dispose d’une machine Linux libre** pour isoler l’agent.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité du code et taux de réussite.** Nous n’avons lancé aucune livraison.',
          '**Les verrous de fusion en pratique.** Nous avons lu la documentation, pas observé d’exécution.',
          '**Résultats avec un modèle local.** Nous n’en avons essayé aucun.',
          '**Peu adapté :** projets sans tests ni CI, utilisateurs Windows seuls et qui refuse les fusions autonomes.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Plateformes',
          'Licence',
          'Orientation',
        ],
        rows: [
          {
            Application: '[OpenHands](/fr/power-local-llm/openhands-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'MIT',
            Orientation: 'Plateforme d’agents de code',
          },
          {
            Application: '[Aider](/fr/power-local-llm/aider-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'Apache 2.0',
            Orientation: 'Programmation en binôme au terminal',
          },
          {
            Application: '[Agent Zero](/fr/power-local-llm/agent-zero-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'MIT',
            Orientation: 'Agent autonome qui code',
          },
        ],
        note: 'Vérifiez la licence actuelle ; aucun n’a été testé face à Orbi.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Orbi exige-t-il GitHub ?',
            a: 'Oui. Issues, étiquettes et pull requests portent son état.',
          },
          {
            q: 'Fonctionne-t-il sans API payante ?',
            a: 'Le guide contient un modèle pour un serveur local compatible OpenAI ; vous fournissez le modèle et le matériel.',
          },
          {
            q: 'Qui peut fusionner ?',
            a: 'Selon l’éditeur, seul le Runner fusionne les pull requests de développement, après une relecture propre.',
          },
          {
            q: 'Est-il gratuit ?',
            a: 'L’auto-hébergement est gratuit. Orbi Cloud est payant ; voyez les offres sur le site.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'Orbi est un moyen activement développé de faire réaliser, relire et fusionner des Issues GitHub sans surveillance. Comme l’éditeur indique que les sessions ne sont pas en bac à sable, utilisez une machine isolée et un jeton restreint, gardez la protection de branche et commencez par un dépôt que vous pouvez restaurer.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README](https://github.com/orbi-build/orbi#readme), [release 0.7.94](https://github.com/orbi-build/orbi/releases/tag/v0.7.94), lus le 25 décembre 2026.',
          '[prise en main](https://github.com/orbi-build/orbi/blob/main/docs/getting-started.mdx), [installation](https://github.com/orbi-build/orbi/blob/main/docs/installation.mdx), [sécurité](https://github.com/orbi-build/orbi/blob/main/docs/security.mdx), [fournisseurs](https://github.com/orbi-build/orbi/blob/main/docs/providers.mdx).',
          '[Page trust](https://orbi.build/trust), [à propos](https://orbi.build/about), [confidentialité](https://orbi.build/privacy) et [conditions](https://orbi.build/terms).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis Aider](/fr/power-local-llm/aider-review) : binôme au terminal.',
          '[Avis OpenHands](/fr/power-local-llm/openhands-review) : plateforme d’agents de code.',
          '[Avis Agent Zero](/fr/power-local-llm/agent-zero-review) : agent autonome qui code.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) : le catalogue des outils d’IA locale.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Orbi: según sus docs, no hay sandbox de red para agentes',
    seoTitle: 'Orbi: según sus docs, no hay sandbox de red para agentes',
    intro: 'Orbi es una herramienta de código abierto que convierte un Issue de GitHub etiquetado en un pull request revisado y fusionado, con un agente de código en tu máquina o en el servicio de pago Orbi Cloud. Esta reseña se basa en el repositorio y la documentación, y en las páginas trust, about, privacidad y términos de orbi.build, leídas el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Orbi.',
    metaDescription: 'Según la página trust de Orbi, los agentes tienen acceso total a la red sin lista blanca de órdenes. Fusiona solo: revisa antes tu CI y tu token.',
    twitterDescription: 'Reseña de Orbi: del Issue a la fusión, qué dice el fabricante sobre el aislamiento y qué hace falta para un modelo local.',
    audience: 'Desarrolladores que quieren que un agente resuelva Issues de GitHub y saber qué puede tocar antes de darle un token.',
    readTime: '6 min de lectura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'reseña orbi',
    targetKeywords: [
      'reseña orbi',
      'orbi agente de código ia',
      'orbi issues github',
      'orbi autoalojado',
      'software dark factory',
      'orbi modelo local',
      'orbi seguridad',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**La propia página trust de Orbi dice que sus sesiones de agente tienen acceso total a la red, sin sandbox de red ni lista blanca de órdenes, y que autoalojado corren como tu usuario del Runner.** **Orbi también puede fusionar pull requests por sí solo: dale un token muy limitado y un repositorio con CI real.**',
    quickAnswerTop: {
      es: {
        question: '¿Es seguro ejecutar Orbi en mi máquina?',
        answer: 'Trátalo como código con los permisos de tu usuario: el fabricante dice que no hay sandbox de red ni lista blanca.',
        bullets: [
          'Según el fabricante, solo su Runner fusiona, tras una revisión independiente.',
          'La CI debe pasar si el repositorio la informa; sin CI ese filtro no existe.',
          'Autoalojarlo exige Linux con systemd o macOS con launchd.',
          'Un modelo local requiere un servidor compatible con OpenAI que tú ejecutes.',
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
        label: 'Antes de instalarlo',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Orbi?',
        anchor: 'what-is-orbi',
      },
      {
        label: 'Cómo obtenerlo',
        anchor: 'get-it',
      },
      {
        label: 'Cómo funciona una entrega',
        anchor: 'how-a-delivery-works',
      },
      {
        label: 'Límites de seguridad',
        anchor: 'safety',
      },
      {
        label: 'Con un modelo local',
        anchor: 'local-model',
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
            text: 'Orbi toma Issues de GitHub con la etiqueta ai-ready, deja que un agente programe, otra sesión revisa y fusiona el resultado.',
          },
          {
            type: 'plain-terms',
            text: 'Describes una tarea en un Issue, pones una etiqueta y luego encuentras un pull request revisado, quizá ya fusionado.',
          },
        ],
        items: [
          'Licencia: GNU AGPL-3.0, o la Sustainable Use License como alternativa.',
          'Mantenimiento: la versión 0.7.94 salió el 22 de diciembre de 2026, así que no procede un aviso de abandono.',
          'Autor: Low Code, LLC, registrada en Estados Unidos.',
          'Precio: autoalojarlo es gratis; Orbi Cloud, gestionado, es una suscripción de pago.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalarlo',
        content: [
          '**Decide el repositorio, el token y la máquina antes de ejecutar el instalador.**',
        ],
        items: [
          'Fácil de pasar por alto: la [página trust](https://orbi.build/trust) dice que no hay sandbox de red ni lista blanca de órdenes.',
          'Usa un usuario o una máquina aparte y un token de GitHub de permisos finos limitado a esos repositorios.',
          'Activa la protección de ramas y las comprobaciones obligatorias: un repositorio sin CI no tiene filtro de CI.',
          'Requisitos: Linux con systemd o macOS con launchd, git, gh 2.99 o superior, curl y un endpoint de modelo; el instalador aporta Python 3.14.',
          'macOS: el README indica que la vía launchd aún no está verificada en hardware real.',
          'Alternativas: [Aider](/es/power-local-llm/aider-review) u [OpenHands](/es/power-local-llm/openhands-review) si quieres dirigir cada paso.',
          'Qué aporta esta página: límites de seguridad y requisitos juntos.',
        ],
      },
      overview: {
        id: 'what-is-orbi',
        title: '¿Qué es Orbi?',
        content: [
          '**Orbi es, según su fabricante, una «software dark factory» para GitHub.** Según el [README](https://github.com/orbi-build/orbi#readme), los Issues de GitHub son el único almacén de estado, sin base de datos, cola ni demonio.',
          'Un temporizador en tu máquina lanza una ejecución cada cinco minutos. Cada ejecución trabaja un Issue o retoma un pull request abierto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Para autoalojarlo, el fabricante recomienda el script instalador; léelo antes de enviarlo a una shell.**',
        ],
        columns: [
          'Opción',
          'Dirección',
        ],
        rows: [
          {
            Opción: 'Script instalador',
            Dirección: '[install.sh](https://github.com/orbi-build/orbi/blob/main/install.sh)',
          },
          {
            Opción: 'Paquete CLI',
            Dirección: '[PyPI: orbi-cli](https://pypi.org/project/orbi-cli/)',
          },
          {
            Opción: 'Código fuente',
            Dirección: '[orbi-build/orbi](https://github.com/orbi-build/orbi)',
          },
          {
            Opción: 'Web',
            Dirección: '[orbi.build](https://orbi.build/)',
          },
          {
            Opción: 'Privacidad',
            Dirección: '[orbi.build/privacy](https://orbi.build/privacy)',
          },
        ],
        note: 'Última versión: [0.7.94](https://github.com/orbi-build/orbi/releases/tag/v0.7.94). El paquete de PyPI solo da la orden orbi; la [página de instalación](https://github.com/orbi-build/orbi/blob/main/docs/installation.mdx) menciona además una imagen Docker de la comunidad, que califica de no oficial.',
      },
      loop: {
        id: 'how-a-delivery-works',
        title: 'Cómo funciona una entrega',
        content: [
          '**El fabricante describe este camino del Issue a la fusión:**',
        ],
        items: [
          'Etiquetas un Issue como ai-ready.',
          'Orbi crea una rama y un worktree aparte.',
          'El agente planifica, escribe código y pruebas y se detiene en un commit.',
          'El Runner sube la rama y abre un pull request.',
          'Una sesión de revisión independiente lo comprueba; revisión y arreglos se limitan a cinco rondas.',
          'El Runner fusiona o marca el Issue como ai-blocked para una persona.',
        ],
      },
      safety: {
        id: 'safety',
        title: 'Límites de seguridad',
        content: [
          '**La [página de seguridad](https://github.com/orbi-build/orbi/blob/main/docs/security.mdx) describe los límites como reglas de entrega, no como un sandbox.**',
        ],
        items: [
          'La sesión hereda el entorno del Runner, incluida la credencial de GitHub.',
          'Según la página, el guardián de Orbi no intercepta una orden gh que el agente ejecute en su shell.',
          'Una tarea de publicación puede empujar un commit de versión directo a la rama base.',
          'Orbi no incluye escáner de seguridad propio; añade escáneres a tu CI.',
          'La protección de ramas de GitHub sigue siendo el límite final.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'La [página trust](https://orbi.build/trust) afirma que las sesiones de agente tienen acceso total a la red. El texto de un Issue o de una web puede influir en un agente; úsalo solo donde una orden equivocada sea reversible.',
          },
        ],
      },
      local: {
        id: 'local-model',
        title: 'Con un modelo local',
        content: [
          '**La [guía de proveedores](https://github.com/orbi-build/orbi/blob/main/docs/providers.mdx) incluye una plantilla para un servidor local compatible con OpenAI, como llama.cpp.** Orbi no exige GPU; un modelo local necesita su propio hardware.',
          'Según el fabricante, al autoalojarlo tu código solo va al endpoint de modelo que configures. El repositorio, los Issues y los pull requests siguen en GitHub: no es un flujo sin conexión.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Desarrolladores con un repositorio probado** y CI que quieren entregar Issues pequeños sin vigilar.',
          '**Equipos que guardan el registro en GitHub** y quieren ver allí cada paso.',
          '**Quien tenga una máquina Linux libre** para aislar al agente.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad del código y tasa de éxito.** No ejecutamos ninguna entrega.',
          '**Los filtros de fusión en la práctica.** Leímos la documentación, no observamos una ejecución.',
          '**Resultados con modelo local.** No probamos ninguno.',
          '**No encaja:** proyectos sin pruebas ni CI, usuarios solo de Windows y quien no acepte fusiones autónomas.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licencia',
          'Enfoque',
        ],
        rows: [
          {
            App: '[OpenHands](/es/power-local-llm/openhands-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'MIT',
            Enfoque: 'Plataforma de agentes de código',
          },
          {
            App: '[Aider](/es/power-local-llm/aider-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'Apache 2.0',
            Enfoque: 'Programación en pareja en terminal',
          },
          {
            App: '[Agent Zero](/es/power-local-llm/agent-zero-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'MIT',
            Enfoque: 'Agente autónomo que programa',
          },
        ],
        note: 'Comprueba la licencia actual; ninguno se probó frente a Orbi.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Orbi necesita GitHub?',
            a: 'Sí. Issues, etiquetas y pull requests son su estado.',
          },
          {
            q: '¿Funciona sin API de pago?',
            a: 'La guía incluye una plantilla para un servidor local compatible con OpenAI; tú pones modelo y hardware.',
          },
          {
            q: '¿Quién puede fusionar?',
            a: 'Según el fabricante, solo el Runner fusiona los pull requests de desarrollo, tras una revisión limpia.',
          },
          {
            q: '¿Es gratis?',
            a: 'Autoalojarlo es gratis. Orbi Cloud es de pago; consulta los planes en la web.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'Orbi es una forma activamente desarrollada de que los Issues de GitHub se implementen, revisen y fusionen sin que mires. Como el fabricante dice que las sesiones no tienen sandbox, usa una máquina aislada y un token limitado, mantén la protección de ramas y empieza con un repositorio que puedas revertir.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[README](https://github.com/orbi-build/orbi#readme), [release 0.7.94](https://github.com/orbi-build/orbi/releases/tag/v0.7.94), leídos el 25 de diciembre de 2026.',
          '[primeros pasos](https://github.com/orbi-build/orbi/blob/main/docs/getting-started.mdx), [instalación](https://github.com/orbi-build/orbi/blob/main/docs/installation.mdx), [seguridad](https://github.com/orbi-build/orbi/blob/main/docs/security.mdx), [proveedores](https://github.com/orbi-build/orbi/blob/main/docs/providers.mdx).',
          '[Página trust](https://orbi.build/trust), [acerca de](https://orbi.build/about), [privacidad](https://orbi.build/privacy) y [términos](https://orbi.build/terms).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Aider](/es/power-local-llm/aider-review): pareja en terminal.',
          '[Reseña de OpenHands](/es/power-local-llm/openhands-review): plataforma de agentes de código.',
          '[Reseña de Agent Zero](/es/power-local-llm/agent-zero-review): agente autónomo que programa.',
          '[Directorio de software LLM local](/es/directory): el catálogo de herramientas de IA local.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Orbi: segundo a documentação, agente sem sandbox de rede',
    seoTitle: 'Orbi: segundo a documentação, agente sem sandbox de rede',
    intro: 'O Orbi é uma ferramenta de código aberto que transforma uma Issue do GitHub rotulada em um pull request revisado e mesclado, com um agente de código na sua máquina ou no serviço pago Orbi Cloud. Esta análise se baseia no repositório e na documentação, além das páginas trust, about, privacidade e termos do orbi.build, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Orbi.',
    metaDescription: 'Segundo a página trust do Orbi, os agentes têm acesso total à rede sem lista de comandos permitidos. Ele faz merge sozinho: confira antes sua CI.',
    twitterDescription: 'Análise do Orbi: da Issue ao merge, o que o fabricante diz sobre isolamento e o que é preciso para um modelo local.',
    audience: 'Desenvolvedores que querem um agente resolvendo Issues do GitHub e saber o que ele pode tocar antes de receber um token.',
    readTime: '6 min de leitura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'orbi análise',
    targetKeywords: [
      'orbi análise',
      'orbi agente de código ia',
      'orbi issues github',
      'orbi auto-hospedado',
      'software dark factory',
      'orbi modelo local',
      'orbi segurança',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**A própria página trust do Orbi diz que as sessões de agente têm acesso total à rede, sem sandbox de rede nem lista de comandos permitidos, e que auto-hospedado elas rodam como o seu usuário do Runner.** **O Orbi também pode mesclar pull requests sozinho: dê a ele um token bem restrito e um repositório com CI de verdade.**',
    quickAnswerTop: {
      pt: {
        question: 'É seguro rodar o Orbi na minha máquina?',
        answer: 'Trate como código com os direitos do seu usuário: o fabricante diz que não há sandbox de rede nem lista de permissões.',
        bullets: [
          'Segundo o fabricante, só o Runner faz merge, após revisão independente.',
          'A CI precisa passar se o repositório a informar; sem CI essa barreira não existe.',
          'Auto-hospedar exige Linux com systemd ou macOS com launchd.',
          'Um modelo local exige um servidor compatível com OpenAI que você mantenha.',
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
        label: 'O que é o Orbi?',
        anchor: 'what-is-orbi',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Como funciona uma entrega',
        anchor: 'how-a-delivery-works',
      },
      {
        label: 'Limites de segurança',
        anchor: 'safety',
      },
      {
        label: 'Com um modelo local',
        anchor: 'local-model',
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
            text: 'O Orbi pega Issues do GitHub com o rótulo ai-ready, deixa um agente programar, outra sessão revisa e mescla o resultado.',
          },
          {
            type: 'plain-terms',
            text: 'Você descreve a tarefa em uma Issue, coloca um rótulo e depois encontra um pull request revisado, talvez já mesclado.',
          },
        ],
        items: [
          'Licença: GNU AGPL-3.0, ou a Sustainable Use License como alternativa.',
          'Manutenção: a versão 0.7.94 saiu em 22 de dezembro de 2026, portanto não cabe aviso de abandono.',
          'Autor: Low Code, LLC, registrada nos Estados Unidos.',
          'Preço: auto-hospedar é grátis; o Orbi Cloud, gerenciado, é uma assinatura paga.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        content: [
          '**Defina o repositório, o token e a máquina antes de rodar o instalador.**',
        ],
        items: [
          'Fácil de passar despercebido: a [página trust](https://orbi.build/trust) diz que não há sandbox de rede nem lista de comandos permitidos.',
          'Use um usuário ou máquina separados e um token fino do GitHub limitado a esses repositórios.',
          'Ative proteção de branch e verificações obrigatórias: repositório sem CI não tem barreira de CI.',
          'Requisitos: Linux com systemd ou macOS com launchd, git, gh 2.99 ou superior, curl e um endpoint de modelo; o instalador fornece Python 3.14.',
          'macOS: o README diz que o caminho launchd ainda não foi verificado em hardware real.',
          'Alternativas: [Aider](/pt/power-local-llm/aider-review) ou [OpenHands](/pt/power-local-llm/openhands-review) se quiser conduzir cada passo.',
          'O que esta página acrescenta: limites de segurança e requisitos juntos.',
        ],
      },
      overview: {
        id: 'what-is-orbi',
        title: 'O que é o Orbi?',
        content: [
          '**O Orbi é, segundo o fabricante, uma "software dark factory" para o GitHub.** Segundo o [README](https://github.com/orbi-build/orbi#readme), as Issues do GitHub são o único armazenamento de estado, sem banco de dados, fila ou daemon.',
          'Um temporizador na sua máquina inicia uma execução a cada cinco minutos. Cada execução trata uma Issue ou retoma um pull request aberto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Para auto-hospedar, o fabricante recomenda o script instalador; leia-o antes de enviá-lo a um shell.**',
        ],
        columns: [
          'Opção',
          'Endereço',
        ],
        rows: [
          {
            Opção: 'Script instalador',
            Endereço: '[install.sh](https://github.com/orbi-build/orbi/blob/main/install.sh)',
          },
          {
            Opção: 'Pacote CLI',
            Endereço: '[PyPI: orbi-cli](https://pypi.org/project/orbi-cli/)',
          },
          {
            Opção: 'Código-fonte',
            Endereço: '[orbi-build/orbi](https://github.com/orbi-build/orbi)',
          },
          {
            Opção: 'Site',
            Endereço: '[orbi.build](https://orbi.build/)',
          },
          {
            Opção: 'Privacidade',
            Endereço: '[orbi.build/privacy](https://orbi.build/privacy)',
          },
        ],
        note: 'Versão mais recente: [0.7.94](https://github.com/orbi-build/orbi/releases/tag/v0.7.94). O pacote do PyPI só entrega o comando orbi; a [página de instalação](https://github.com/orbi-build/orbi/blob/main/docs/installation.mdx) cita também uma imagem Docker da comunidade, que chama de não oficial.',
      },
      loop: {
        id: 'how-a-delivery-works',
        title: 'Como funciona uma entrega',
        content: [
          '**O fabricante descreve este caminho da Issue ao merge:**',
        ],
        items: [
          'Você rotula uma Issue como ai-ready.',
          'O Orbi cria um branch e um worktree separado.',
          'O agente planeja, escreve código e testes e para no commit.',
          'O Runner envia o branch e abre um pull request.',
          'Uma sessão de revisão independente confere; revisão e correção vão até cinco rodadas.',
          'O Runner faz o merge ou marca a Issue como ai-blocked para uma pessoa.',
        ],
      },
      safety: {
        id: 'safety',
        title: 'Limites de segurança',
        content: [
          '**A [página de segurança](https://github.com/orbi-build/orbi/blob/main/docs/security.mdx) descreve os limites como regras de entrega, não como sandbox.**',
        ],
        items: [
          'A sessão herda o ambiente do Runner, inclusive a credencial do GitHub.',
          'Segundo a página, a proteção do Orbi não intercepta um comando gh que o agente rode no shell.',
          'Uma tarefa de release pode enviar um commit de versão direto ao branch base.',
          'O Orbi não traz scanner de segurança próprio; adicione scanners à CI.',
          'A proteção de branch do GitHub continua sendo o limite final.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'A [página trust](https://orbi.build/trust) afirma que as sessões de agente têm acesso total à rede. Texto em uma Issue ou página web pode influenciar um agente; use só onde um comando errado possa ser desfeito.',
          },
        ],
      },
      local: {
        id: 'local-model',
        title: 'Com um modelo local',
        content: [
          '**O [guia de provedores](https://github.com/orbi-build/orbi/blob/main/docs/providers.mdx) traz um modelo para servidor local compatível com OpenAI, como o llama.cpp.** O Orbi não exige GPU; um modelo local precisa de hardware próprio.',
          'Segundo o fabricante, auto-hospedado, seu código só vai ao endpoint de modelo configurado. Repositório, Issues e pull requests continuam no GitHub, então não é um fluxo offline.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Desenvolvedores com repositório testado** e CI que querem entregar Issues pequenas sem acompanhar.',
          '**Equipes que registram tudo no GitHub** e querem ver ali cada passo.',
          '**Quem tem uma máquina Linux livre** para isolar o agente.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade do código e taxa de sucesso.** Não rodamos nenhuma entrega.',
          '**As barreiras de merge na prática.** Lemos a documentação, sem observar execução.',
          '**Resultados com modelo local.** Não testamos nenhum.',
          '**Não serve bem:** projetos sem testes ou CI, quem só usa Windows e quem não aceita merges autônomos.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licença',
          'Foco',
        ],
        rows: [
          {
            App: '[OpenHands](/pt/power-local-llm/openhands-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licença: 'MIT',
            Foco: 'Plataforma de agentes de código',
          },
          {
            App: '[Aider](/pt/power-local-llm/aider-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licença: 'Apache 2.0',
            Foco: 'Programação em par no terminal',
          },
          {
            App: '[Agent Zero](/pt/power-local-llm/agent-zero-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licença: 'MIT',
            Foco: 'Agente autônomo que programa',
          },
        ],
        note: 'Confira a licença atual; nenhum foi testado contra o Orbi.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Orbi precisa do GitHub?',
            a: 'Sim. Issues, rótulos e pull requests são o estado dele.',
          },
          {
            q: 'Funciona sem API paga?',
            a: 'O guia traz um modelo para servidor local compatível com OpenAI; você fornece modelo e hardware.',
          },
          {
            q: 'Quem pode fazer merge?',
            a: 'Segundo o fabricante, só o Runner mescla pull requests de desenvolvimento, após revisão limpa.',
          },
          {
            q: 'É grátis?',
            a: 'Auto-hospedar é grátis. O Orbi Cloud é pago; veja os planos no site.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          'O Orbi é um jeito ativamente desenvolvido de ter Issues do GitHub implementadas, revisadas e mescladas sem você acompanhar. Como o fabricante diz que as sessões não têm sandbox, use uma máquina isolada e um token restrito, mantenha a proteção de branch e comece por um repositório que possa reverter.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[README](https://github.com/orbi-build/orbi#readme), [release 0.7.94](https://github.com/orbi-build/orbi/releases/tag/v0.7.94), lidos em 25 de dezembro de 2026.',
          '[primeiros passos](https://github.com/orbi-build/orbi/blob/main/docs/getting-started.mdx), [instalação](https://github.com/orbi-build/orbi/blob/main/docs/installation.mdx), [segurança](https://github.com/orbi-build/orbi/blob/main/docs/security.mdx), [provedores](https://github.com/orbi-build/orbi/blob/main/docs/providers.mdx).',
          '[Página trust](https://orbi.build/trust), [sobre](https://orbi.build/about), [privacidade](https://orbi.build/privacy) e [termos](https://orbi.build/terms).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Análise do Aider](/pt/power-local-llm/aider-review): par no terminal.',
          '[Análise do OpenHands](/pt/power-local-llm/openhands-review): plataforma de agentes de código.',
          '[Análise do Agent Zero](/pt/power-local-llm/agent-zero-review): agente autônomo que programa.',
          '[Diretório de software LLM local](/pt/directory): o catálogo de ferramentas de IA local.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Orbi：AIエージェントはネットワーク隔離なし',
    seoTitle: 'Orbi：AIエージェントはネットワーク隔離なし',
    intro: 'Orbiは、ラベルを付けたGitHub Issueを、レビュー済みでマージされたプルリクエストにするオープンソースのツールです。自分のマシンか有料のOrbi Cloudでコーディングエージェントが動きます。本レビューはリポジトリとドキュメント、orbi.buildのtrust・about・プライバシー・利用規約ページを2026年12月25日に読んだ内容に基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'Orbiのtrustページによると、エージェントはネットワークに全面的にアクセスでき、コマンドの許可リストもありません。自動でマージするため、先にCIを確認してください。',
    twitterDescription: 'Orbiレビュー：Issueからマージまでの流れ、隔離に関する開発元の説明、ローカルモデルに必要なもの。',
    audience: 'GitHub Issueをエージェントに任せたい開発者で、トークンを渡す前に何に触れるのかを知りたい人。',
    readTime: '6分で読める',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'orbi レビュー',
    targetKeywords: [
      'orbi レビュー',
      'orbi aiコーディングエージェント',
      'orbi github issues',
      'orbi セルフホスト',
      'software dark factory',
      'orbi ローカルモデル',
      'orbi セキュリティ',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Orbi自身のtrustページは、エージェントのセッションはネットワークに全面的にアクセスでき、ネットワークの隔離もコマンドの許可リストもなく、自前運用ではRunnerのユーザーとして動くとしています。** **プルリクエストを自動でマージすることもできるため、権限を絞ったトークンと、CIのあるリポジトリを使ってください。**',
    quickAnswerTop: {
      ja: {
        question: 'Orbiを自分のマシンで動かして安全ですか？',
        answer: '自分のユーザー権限を持つコードとして扱ってください。開発元は、ネットワーク隔離も許可リストもないとしています。',
        bullets: [
          '開発元によると、独立したレビューの後、Runnerだけがマージします。',
          'リポジトリがCIを報告する場合はCI通過が必要です。CIがなければこの関門はありません。',
          '自前運用にはsystemdのあるLinuxか、launchdのあるmacOSが必要です。',
          'ローカルモデルには、自分で動かすOpenAI互換サーバーが必要です。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'すぐわかる回答',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前の確認事項',
        anchor: 'before-you-install',
      },
      {
        label: 'Orbiとは',
        anchor: 'what-is-orbi',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '配信（デリバリー）の流れ',
        anchor: 'how-a-delivery-works',
      },
      {
        label: '安全上の境界',
        anchor: 'safety',
      },
      {
        label: 'ローカルモデルで使う',
        anchor: 'local-model',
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
            text: 'Orbiはai-readyラベルのIssueを拾い、エージェントが実装し、別のセッションがレビューして、結果をマージします。',
          },
          {
            type: 'plain-terms',
            text: 'Issueに作業を書いてラベルを付けると、後でレビュー済み、場合によってはマージ済みのプルリクエストができています。',
          },
        ],
        items: [
          'ライセンス：GNU AGPL-3.0、または代わりにSustainable Use License。',
          '保守状況：2026年12月22日に0.7.94が公開されており、更新停止の警告は不要です。',
          '開発元：米国に登録されたLow Code, LLC。',
          '料金：自前運用は無料。管理型のOrbi Cloudは有料の定期契約です。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前の確認事項',
        content: [
          '**インストールスクリプトを実行する前に、対象のリポジトリ、トークン、マシンを決めてください。**',
        ],
        items: [
          '見落としやすい点：[trustページ](https://orbi.build/trust)は、ネットワーク隔離もコマンド許可リストもないとしています。',
          '専用のユーザーかマシンを使い、対象リポジトリに限定した細かい権限のGitHubトークンを発行します。',
          'ブランチ保護と必須チェックを設定します。CIのないリポジトリにはCIの関門がありません。',
          '要件：systemdのあるLinuxかlaunchdのあるmacOS、git、gh 2.99以上、curl、モデルの接続先。Python 3.14はスクリプトが用意します。',
          'macOS：READMEは、launchd経路は実機でまだ検証されていないとしています。',
          '代替：各手順を自分で操作したいなら[Aider](/ja/power-local-llm/aider-review)や[OpenHands](/ja/power-local-llm/openhands-review)。',
          'このページの付加情報：安全上の境界と要件をまとめています。',
        ],
      },
      overview: {
        id: 'what-is-orbi',
        title: 'Orbiとは',
        content: [
          '**Orbiは開発元の言うところの、GitHub向け「software dark factory」です。** [README](https://github.com/orbi-build/orbi#readme)によると、状態の保存先はGitHub Issueのみで、データベース、キュー、常駐プロセスはありません。',
          'あなたのマシンのタイマーが5分ごとに実行を始めます。1回の実行で1件のIssueを処理するか、開いたプルリクエストを再開します。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**自前運用には開発元がインストールスクリプトを勧めています。シェルに渡す前に中身を読んでください。**',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': 'インストールスクリプト',
            '入手先': '[install.sh](https://github.com/orbi-build/orbi/blob/main/install.sh)',
          },
          {
            '項目': 'CLIパッケージ',
            '入手先': '[PyPI: orbi-cli](https://pypi.org/project/orbi-cli/)',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[orbi-build/orbi](https://github.com/orbi-build/orbi)',
          },
          {
            '項目': '公式サイト',
            '入手先': '[orbi.build](https://orbi.build/)',
          },
          {
            '項目': 'プライバシー',
            '入手先': '[orbi.build/privacy](https://orbi.build/privacy)',
          },
        ],
        note: '最新版：[0.7.94](https://github.com/orbi-build/orbi/releases/tag/v0.7.94)。PyPIのパッケージで入るのはorbiコマンドのみです。[インストール説明](https://github.com/orbi-build/orbi/blob/main/docs/installation.mdx)は、非公式とするコミュニティ版Dockerイメージも紹介しています。',
      },
      loop: {
        id: 'how-a-delivery-works',
        title: '配信（デリバリー）の流れ',
        content: [
          '**開発元は、Issueからマージまでを次のように説明しています。**',
        ],
        items: [
          'Issueにai-readyラベルを付けます。',
          'Orbiがブランチと専用の作業ツリーを作ります。',
          'エージェントが計画し、コードとテストを書いて、コミットで停止します。',
          'Runnerがブランチを送り、プルリクエストを作ります。',
          '独立したレビューセッションが確認します。レビューと修正は最大5回です。',
          'Runnerがマージするか、人の判断用にIssueをai-blockedにします。',
        ],
      },
      safety: {
        id: 'safety',
        title: '安全上の境界',
        content: [
          '**開発元の[セキュリティ説明](https://github.com/orbi-build/orbi/blob/main/docs/security.mdx)が示すのは作業手順上の制限で、サンドボックスではありません。**',
        ],
        items: [
          'セッションはGitHubの認証情報を含むRunnerの環境を引き継ぎます。',
          '同ページによると、エージェントがシェルで実行するghコマンドは、Orbiの防御では遮られません。',
          'リリース作業は、版番号のコミットをベースブランチへ直接送ることがあります。',
          'Orbi自体にセキュリティ検査機能はありません。CIに検査を追加してください。',
          '最後の境界はGitHubのブランチ保護です。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '[trustページ](https://orbi.build/trust)は、エージェントのセッションはネットワークに全面的にアクセスできるとしています。IssueやWebページの文章がエージェントに影響する可能性があるため、誤ったコマンドから復旧できる環境だけで使ってください。',
          },
        ],
      },
      local: {
        id: 'local-model',
        title: 'ローカルモデルで使う',
        content: [
          '**[プロバイダーガイド](https://github.com/orbi-build/orbi/blob/main/docs/providers.mdx)には、llama.cppなどのローカルOpenAI互換サーバー向けテンプレートがあります。** Orbi自体にGPUは不要ですが、ローカルモデルには相応のハードウェアが必要です。',
          '開発元によると、自前運用ではコードは設定したモデル接続先にのみ送られます。ただしリポジトリ、Issue、プルリクエストはGitHub上にあるため、オフラインの作業ではありません。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**テストとCIのあるリポジトリを持つ開発者**で、小さなIssueを任せたい人。',
          '**記録をGitHubに残すチーム**で、全工程をそこで確認したい場合。',
          '**空いているLinuxマシンがある人**で、エージェントを隔離できる場合。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**コードの品質と成功率。** 何も実行していません。',
          '**マージの関門の実際。** ドキュメントを読んだだけで、動作は観察していません。',
          '**ローカルモデルの結果。** どのモデルも試していません。',
          '**不向き：** テストやCIのないプロジェクト、Windowsだけの人、自動マージを認められない人。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応OS',
          'ライセンス',
          '特徴',
        ],
        rows: [
          {
            'アプリ': '[OpenHands](/ja/power-local-llm/openhands-review)',
            '対応OS': 'Mac, Windows, Linux',
            'ライセンス': 'MIT',
            '特徴': '自律型コーディング基盤',
          },
          {
            'アプリ': '[Aider](/ja/power-local-llm/aider-review)',
            '対応OS': 'Mac, Windows, Linux',
            'ライセンス': 'Apache 2.0',
            '特徴': 'ターミナルでのペア開発',
          },
          {
            'アプリ': '[Agent Zero](/ja/power-local-llm/agent-zero-review)',
            '対応OS': 'Mac, Windows, Linux',
            'ライセンス': 'MIT',
            '特徴': 'コードも書ける自律エージェント',
          },
        ],
        note: '最新のライセンスは各自で確認してください。比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'GitHubは必須ですか？',
            a: 'はい。Issue、ラベル、プルリクエストが状態の保存先です。',
          },
          {
            q: '有料APIなしで使えますか？',
            a: 'ガイドにローカルOpenAI互換サーバーのテンプレートがあります。モデルと機器は自分で用意します。',
          },
          {
            q: '誰がマージできますか？',
            a: '開発元によると、レビュー合格後に開発用プルリクエストをマージするのはRunnerだけです。',
          },
          {
            q: '無料ですか？',
            a: '自前運用は無料です。Orbi Cloudは有料で、プランは公式サイトで確認できます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: [
          'Orbiは、見張らなくてもGitHub Issueを実装・レビュー・マージできる、活発に開発中の手段です。開発元がセッションは隔離されないとしているため、隔離したマシンと権限を絞ったトークンを使い、ブランチ保護を有効にして、元に戻せるリポジトリから始めてください。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[README](https://github.com/orbi-build/orbi#readme), [release 0.7.94](https://github.com/orbi-build/orbi/releases/tag/v0.7.94)（2026年12月25日閲覧）。',
          '[はじめに](https://github.com/orbi-build/orbi/blob/main/docs/getting-started.mdx), [インストール](https://github.com/orbi-build/orbi/blob/main/docs/installation.mdx), [セキュリティ](https://github.com/orbi-build/orbi/blob/main/docs/security.mdx), [プロバイダー](https://github.com/orbi-build/orbi/blob/main/docs/providers.mdx)。',
          '[trustページ](https://orbi.build/trust)、[about](https://orbi.build/about)、[プライバシー](https://orbi.build/privacy)、[利用規約](https://orbi.build/terms)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Aiderレビュー](/ja/power-local-llm/aider-review)：ターミナルでのペア開発。',
          '[OpenHandsレビュー](/ja/power-local-llm/openhands-review)：自律型コーディング基盤。',
          '[Agent Zeroレビュー](/ja/power-local-llm/agent-zero-review)：コードも書ける自律エージェント。',
          '[ローカルLLMソフトウェア一覧](/ja/directory)：ローカルAIツールのカタログ。',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Orbi：官方说明：智能体会话并没有网络沙箱隔离',
    seoTitle: 'Orbi：官方说明：智能体会话并没有网络沙箱隔离',
    intro: 'Orbi 是一款开源工具，可把打了标签的 GitHub Issue 变成经过评审并合并的拉取请求，编程智能体运行在你自己的机器或付费的 Orbi Cloud 上。本文依据其仓库与文档，以及 orbi.build 的 trust、about、隐私和条款页面撰写，阅读日期为 2026年12月25日；PromptQuorum 未安装或测试过 Orbi。',
    metaDescription: 'Orbi 的 trust 页面称，智能体会话拥有完整的网络访问权限，没有命令白名单。它还能自行合并拉取请求，请先检查你的 CI、分支保护和访问令牌的权限范围。',
    twitterDescription: 'Orbi 评测：从 Issue 到合并的流程、开发方关于沙箱的说明，以及使用本地模型所需条件。',
    audience: '想让智能体处理 GitHub Issue、在交出令牌前需要了解其权限范围的开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'orbi 评测',
    targetKeywords: [
      'orbi 评测',
      'orbi ai 编程智能体',
      'orbi github issues',
      'orbi 自托管',
      'software dark factory',
      'orbi 本地模型',
      'orbi 安全',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Orbi 自己的 trust 页面称，智能体会话拥有完整网络访问权限，没有网络沙箱或命令白名单，自托管时会话以 Runner 用户身份运行。** **Orbi 还能自行合并拉取请求，因此请给它权限很窄的令牌，并使用配有真实 CI 的仓库。**',
    quickAnswerTop: {
      zh: {
        question: '在我的机器上运行 Orbi 安全吗？',
        answer: '请把它当作拥有你用户权限的代码：开发方称没有网络沙箱，也没有命令白名单。',
        bullets: [
          '开发方称只有 Runner 在独立评审后执行合并。',
          '若仓库报告 CI，则 CI 必须通过；没有 CI 就没有这道关口。',
          '自托管需要带 systemd 的 Linux 或带 launchd 的 macOS。',
          '本地模型需要你自己运行的 OpenAI 兼容服务器。',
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
        label: '安装之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Orbi 是什么？',
        anchor: 'what-is-orbi',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '一次交付的流程',
        anchor: 'how-a-delivery-works',
      },
      {
        label: '安全边界',
        anchor: 'safety',
      },
      {
        label: '使用本地模型',
        anchor: 'local-model',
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
        label: '同类与替代工具',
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
            text: 'Orbi 接手带 ai-ready 标签的 GitHub Issue，让智能体编写代码，由另一会话评审，然后合并结果。',
          },
          {
            type: 'plain-terms',
            text: '你在 Issue 里描述任务并加上标签，稍后就能看到经过评审、可能已经合并的拉取请求。',
          },
        ],
        items: [
          '许可证：GNU AGPL-3.0，或可选 Sustainable Use License。',
          '维护状态：0.7.94 版于 2026年12月22日发布，因此无需停更警告。',
          '开发方：在美国注册的 Low Code, LLC。',
          '价格：自托管免费；托管的 Orbi Cloud 为付费订阅。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装之前',
        content: [
          '**运行安装脚本前，先决定智能体可以使用哪个仓库、令牌和机器。**',
        ],
        items: [
          '容易忽略：[trust 页面](https://orbi.build/trust)称没有网络沙箱，也没有命令白名单。',
          '使用专用账户或机器，以及仅限相关仓库的细粒度 GitHub 令牌。',
          '启用分支保护和必需检查：没有 CI 的仓库就没有 CI 关口。',
          '要求：带 systemd 的 Linux 或带 launchd 的 macOS、git、gh 2.99 或更高、curl 和模型接口；脚本会提供 Python 3.14。',
          'macOS：README 称 launchd 路径尚未在真实硬件上验证。',
          '替代方案：想逐步自己掌控，可看 [Aider](/zh/power-local-llm/aider-review) 或 [OpenHands](/zh/power-local-llm/openhands-review)。',
          '本页补充：安全边界与运行要求集中呈现。',
        ],
      },
      overview: {
        id: 'what-is-orbi',
        title: 'Orbi 是什么？',
        content: [
          '**开发方把 Orbi 称为 GitHub 的“软件黑灯工厂”。** 据 [README](https://github.com/orbi-build/orbi#readme)，GitHub Issue 是唯一的状态存储，没有数据库、队列或常驻进程。',
          '你机器上的定时器每五分钟启动一次运行。每次运行处理一个 Issue 或继续一个打开的拉取请求。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**自托管时开发方推荐使用安装脚本；在送入 shell 之前请先阅读内容。**',
        ],
        columns: [
          '项目',
          '地址',
        ],
        rows: [
          {
            '项目': '安装脚本',
            '地址': '[install.sh](https://github.com/orbi-build/orbi/blob/main/install.sh)',
          },
          {
            '项目': 'CLI 软件包',
            '地址': '[PyPI: orbi-cli](https://pypi.org/project/orbi-cli/)',
          },
          {
            '项目': '源代码',
            '地址': '[orbi-build/orbi](https://github.com/orbi-build/orbi)',
          },
          {
            '项目': '官网',
            '地址': '[orbi.build](https://orbi.build/)',
          },
          {
            '项目': '隐私政策',
            '地址': '[orbi.build/privacy](https://orbi.build/privacy)',
          },
        ],
        note: '最新版本：[0.7.94](https://github.com/orbi-build/orbi/releases/tag/v0.7.94)。PyPI 软件包只提供 orbi 命令；[安装页面](https://github.com/orbi-build/orbi/blob/main/docs/installation.mdx)还列出一个社区 Docker 镜像，并称其为非官方。',
      },
      loop: {
        id: 'how-a-delivery-works',
        title: '一次交付的流程',
        content: [
          '**开发方描述的从 Issue 到合并的路径如下：**',
        ],
        items: [
          '给 Issue 加上 ai-ready 标签。',
          'Orbi 创建分支和独立的 worktree。',
          '编程智能体规划、编写代码和测试，然后停在提交处。',
          'Runner 推送分支并创建拉取请求。',
          '独立评审会话进行检查；评审与修复最多五轮。',
          'Runner 合并，或将 Issue 标为 ai-blocked 交给人处理。',
        ],
      },
      safety: {
        id: 'safety',
        title: '安全边界',
        content: [
          '**开发方的[安全页面](https://github.com/orbi-build/orbi/blob/main/docs/security.mdx)描述的是交付流程上的限制，而不是沙箱。**',
        ],
        items: [
          '会话继承 Runner 的环境，包括 GitHub 凭据。',
          '该页面称，智能体在 shell 中执行的 gh 命令不会被 Orbi 的防护拦截。',
          '发布任务可能把版本提交直接推送到基础分支。',
          'Orbi 不自带安全扫描器，请在 CI 中加入扫描。',
          'GitHub 分支保护仍是最后一道边界。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '[trust 页面](https://orbi.build/trust)称智能体会话拥有完整网络访问权限。Issue 或网页中的文字可能影响智能体，因此只在出错命令可以挽回的环境中使用。',
          },
        ],
      },
      local: {
        id: 'local-model',
        title: '使用本地模型',
        content: [
          '**[提供商指南](https://github.com/orbi-build/orbi/blob/main/docs/providers.mdx)包含面向本地 OpenAI 兼容服务器（如 llama.cpp）的模板。** Orbi 本身不需要 GPU；本地模型需要相应硬件。',
          '开发方称，自托管时代码只发送到你配置的模型接口。但仓库、Issue 和拉取请求仍在 GitHub 上，所以并非离线流程。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**有测试和 CI 仓库的开发者：** 想无人值守地交付小型 Issue。',
          '**记录保存在 GitHub 的团队：** 希望在那里看到每一步。',
          '**有闲置 Linux 机器的人：** 可隔离运行智能体。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**代码质量与成功率。** 我们没有执行任何交付。',
          '**合并关口的实际表现。** 我们只阅读了文档，未观察运行。',
          '**本地模型的效果。** 我们没有试用任何模型。',
          '**不太适合：** 没有测试或 CI 的项目、只用 Windows 的人，以及不接受自动合并的人。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类与替代工具',
        columns: [
          '应用',
          '平台',
          '许可',
          '侧重点',
        ],
        rows: [
          {
            '应用': '[OpenHands](/zh/power-local-llm/openhands-review)',
            '平台': 'Mac, Windows, Linux',
            '许可': 'MIT',
            '侧重点': '自主编程智能体平台',
          },
          {
            '应用': '[Aider](/zh/power-local-llm/aider-review)',
            '平台': 'Mac, Windows, Linux',
            '许可': 'Apache 2.0',
            '侧重点': '终端结对编程',
          },
          {
            '应用': '[Agent Zero](/zh/power-local-llm/agent-zero-review)',
            '平台': 'Mac, Windows, Linux',
            '许可': 'MIT',
            '侧重点': '能写代码的自主智能体',
          },
        ],
        note: '请核对各项目当前许可；未与 Orbi 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Orbi 必须使用 GitHub 吗？',
            a: '是的。Issue、标签和拉取请求就是它的状态。',
          },
          {
            q: '不用付费 API 能运行吗？',
            a: '指南提供本地 OpenAI 兼容服务器模板，模型和硬件由你提供。',
          },
          {
            q: '谁可以合并？',
            a: '开发方称，评审通过后只有 Runner 合并开发类拉取请求。',
          },
          {
            q: '免费吗？',
            a: '自托管免费。Orbi Cloud 收费，现行套餐见官网。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          'Orbi 是一种活跃开发中的方式，可让 GitHub Issue 在无人盯守下完成实现、评审与合并。既然开发方称会话没有沙箱，就请使用隔离的机器和权限很窄的令牌，保持分支保护，并先从可以回滚的仓库开始。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[README](https://github.com/orbi-build/orbi#readme), [release 0.7.94](https://github.com/orbi-build/orbi/releases/tag/v0.7.94)，阅读于 2026年12月25日。',
          '[入门](https://github.com/orbi-build/orbi/blob/main/docs/getting-started.mdx), [安装](https://github.com/orbi-build/orbi/blob/main/docs/installation.mdx), [安全](https://github.com/orbi-build/orbi/blob/main/docs/security.mdx), [提供商](https://github.com/orbi-build/orbi/blob/main/docs/providers.mdx)。',
          '[trust 页面](https://orbi.build/trust)、[关于](https://orbi.build/about)、[隐私](https://orbi.build/privacy)和[条款](https://orbi.build/terms)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Aider 评测](/zh/power-local-llm/aider-review)：终端结对编程。',
          '[OpenHands 评测](/zh/power-local-llm/openhands-review)：自主编程智能体平台。',
          '[Agent Zero 评测](/zh/power-local-llm/agent-zero-review)：能写代码的自主智能体。',
          '[本地 LLM 软件目录](/zh/directory)：本地 AI 工具总览。',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Orbi: وثائقه تقول إن جلسات الوكيل بلا عزل للشبكة',
    seoTitle: 'Orbi: وثائقه تقول إن جلسات الوكيل بلا عزل للشبكة',
    intro: 'Orbi أداة مفتوحة المصدر تحوّل مهمة (Issue) موسومة في GitHub إلى طلب دمج مُراجَع ومدموج، عبر وكيل برمجة على جهازك أو في خدمة Orbi Cloud المدفوعة. تستند هذه المراجعة إلى المستودع والوثائق وإلى صفحات trust وabout والخصوصية والشروط في orbi.build، وقد قُرئت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum الأداة ولم يختبرها.',
    metaDescription: 'تقول صفحة trust في Orbi إن للوكيل وصولًا كاملًا للشبكة دون قائمة أوامر مسموحة. وهو يدمج الطلبات بنفسه، فتحقق من CI أولًا.',
    twitterDescription: 'مراجعة Orbi: المسار من المهمة إلى الدمج، وما يقوله المطوّر عن العزل، ومتطلبات النموذج المحلي.',
    audience: 'مطورون يريدون وكيلًا ينفذ مهام GitHub ويحتاجون إلى معرفة ما يمكنه لمسه قبل منحه رمز وصول.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة orbi',
    targetKeywords: [
      'مراجعة orbi',
      'orbi وكيل برمجة',
      'orbi github issues',
      'orbi استضافة ذاتية',
      'software dark factory',
      'orbi نموذج محلي',
      'orbi الأمان',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**تقول صفحة trust الخاصة بـ Orbi نفسه إن جلسات الوكيل تملك وصولًا كاملًا إلى الشبكة دون عزل أو قائمة أوامر مسموحة، وإنها في الاستضافة الذاتية تعمل بحساب مستخدم Runner.** **ويستطيع Orbi دمج طلبات السحب بنفسه، فامنحه رمزًا ضيق الصلاحيات ومستودعًا فيه CI حقيقي.**',
    quickAnswerTop: {
      ar: {
        question: 'هل تشغيل Orbi على جهازي آمن؟',
        answer: 'تعامل معه كشيفرة لها صلاحيات مستخدمك: يقول المطوّر إنه لا يوجد عزل للشبكة ولا قائمة أوامر مسموحة.',
        bullets: [
          'يقول المطوّر إن Runner وحده يدمج بعد مراجعة مستقلة.',
          'يجب أن ينجح CI إن كان المستودع يبلّغ عنه، ودونه لا يوجد هذا الحاجز.',
          'تتطلب الاستضافة الذاتية Linux مع systemd أو macOS مع launchd.',
          'النموذج المحلي يتطلب خادمًا متوافقًا مع OpenAI تشغّله أنت.',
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
        label: 'ما هو Orbi؟',
        anchor: 'what-is-orbi',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'كيف تجري عملية التسليم',
        anchor: 'how-a-delivery-works',
      },
      {
        label: 'حدود الأمان',
        anchor: 'safety',
      },
      {
        label: 'مع نموذج محلي',
        anchor: 'local-model',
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
        label: 'قراءة ذات صلة',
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
            text: 'يلتقط Orbi مهام GitHub الموسومة ai-ready، ويدع وكيلًا يكتب الشيفرة وجلسة ثانية تراجعها ثم يدمج النتيجة.',
          },
          {
            type: 'plain-terms',
            text: 'تصف العمل في مهمة وتضيف وسمًا، ثم تجد لاحقًا طلب سحب مراجَعًا وربما مدموجًا.',
          },
        ],
        items: [
          'الرخصة: GNU AGPL-3.0 أو بديلًا Sustainable Use License.',
          'الصيانة: صدر الإصدار 0.7.94 في 22 ديسمبر 2026، فلا حاجة إلى تحذير توقف التطوير.',
          'الجهة المطوّرة: Low Code, LLC المسجلة في الولايات المتحدة.',
          'السعر: الاستضافة الذاتية مجانية، أما Orbi Cloud المُدار فباشتراك مدفوع.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        content: [
          '**حدد المستودع ورمز الوصول والجهاز قبل تشغيل سكربت التثبيت.**',
        ],
        items: [
          'أمر يسهل إغفاله: تقول [صفحة trust](https://orbi.build/trust) إنه لا يوجد عزل للشبكة ولا قائمة أوامر مسموحة.',
          'استخدم مستخدمًا أو جهازًا مخصصًا ورمز GitHub دقيق الصلاحيات ومقصورًا على تلك المستودعات.',
          'فعّل حماية الفروع والفحوص الإلزامية، فالمستودع دون CI لا حاجز CI فيه.',
          'المتطلبات: Linux مع systemd أو macOS مع launchd وgit وgh بإصدار 2.99 أو أحدث وcurl ونقطة وصول لنموذج، ويوفر السكربت Python 3.14.',
          'macOS: يقول ملف README إن مسار launchd لم يُتحقق منه بعد على عتاد حقيقي.',
          'البدائل: [Aider](/ar/power-local-llm/aider-review) أو [OpenHands](/ar/power-local-llm/openhands-review) إن أردت توجيه كل خطوة بنفسك.',
          'ما تضيفه هذه الصفحة: حدود الأمان والمتطلبات في مكان واحد.',
        ],
      },
      overview: {
        id: 'what-is-orbi',
        title: 'ما هو Orbi؟',
        content: [
          '**يصف المطوّر Orbi بأنه "software dark factory" لـ GitHub.** ووفق [README](https://github.com/orbi-build/orbi#readme) فإن مهام GitHub هي المخزن الوحيد للحالة، دون قاعدة بيانات أو طابور أو خدمة خلفية دائمة.',
          'يبدأ مؤقت على جهازك تشغيلًا كل خمس دقائق، يعالج فيه مهمة واحدة أو يستأنف طلب سحب مفتوحًا.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**يوصي المطوّر بسكربت التثبيت للاستضافة الذاتية، فاقرأه قبل تمريره إلى الطرفية.**',
        ],
        columns: [
          'البند',
          'العنوان',
        ],
        rows: [
          {
            'البند': 'سكربت التثبيت',
            'العنوان': '[install.sh](https://github.com/orbi-build/orbi/blob/main/install.sh)',
          },
          {
            'البند': 'حزمة CLI',
            'العنوان': '[PyPI: orbi-cli](https://pypi.org/project/orbi-cli/)',
          },
          {
            'البند': 'الشيفرة المصدرية',
            'العنوان': '[orbi-build/orbi](https://github.com/orbi-build/orbi)',
          },
          {
            'البند': 'الموقع',
            'العنوان': '[orbi.build](https://orbi.build/)',
          },
          {
            'البند': 'الخصوصية',
            'العنوان': '[orbi.build/privacy](https://orbi.build/privacy)',
          },
        ],
        note: 'أحدث إصدار: [0.7.94](https://github.com/orbi-build/orbi/releases/tag/v0.7.94). تمنحك حزمة PyPI أمر orbi فقط، وتذكر [صفحة التثبيت](https://github.com/orbi-build/orbi/blob/main/docs/installation.mdx) أيضًا صورة Docker من المجتمع تصفها بأنها غير رسمية.',
      },
      loop: {
        id: 'how-a-delivery-works',
        title: 'كيف تجري عملية التسليم',
        content: [
          '**يصف المطوّر هذا المسار من المهمة إلى الدمج:**',
        ],
        items: [
          'تضع وسم ai-ready على مهمة.',
          'ينشئ Orbi فرعًا ونسخة عمل منفصلة.',
          'يخطط الوكيل ويكتب الشيفرة والاختبارات ثم يتوقف عند الإيداع (commit).',
          'يدفع Runner الفرع ويفتح طلب سحب.',
          'تفحصه جلسة مراجعة مستقلة، والمراجعة والإصلاح محدودان بخمس جولات.',
          'يدمج Runner أو يضع على المهمة ai-blocked ليقرر إنسان.',
        ],
      },
      safety: {
        id: 'safety',
        title: 'حدود الأمان',
        content: [
          '**تصف [صفحة الأمان](https://github.com/orbi-build/orbi/blob/main/docs/security.mdx) الحدود بأنها قواعد للتسليم لا صندوقًا معزولًا.**',
        ],
        items: [
          'ترث الجلسة بيئة Runner بما فيها اعتماد GitHub.',
          'تقول الصفحة إن حماية Orbi لا تعترض أمر gh الذي ينفذه الوكيل في طرفيته.',
          'قد تدفع مهمة الإصدار إيداع رقم الإصدار مباشرة إلى الفرع الأساسي.',
          'لا يأتي Orbi بفاحص أمني خاص، فأضف فواحص إلى CI.',
          'تبقى حماية الفروع في GitHub الحد الأخير.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'تنص [صفحة trust](https://orbi.build/trust) على أن لجلسات الوكيل وصولًا كاملًا إلى الشبكة. وقد يؤثر نص في مهمة أو صفحة ويب في الوكيل، فلا تستخدمه إلا حيث يمكنك التراجع عن أمر خاطئ.',
          },
        ],
      },
      local: {
        id: 'local-model',
        title: 'مع نموذج محلي',
        content: [
          '**يتضمن [دليل المزودين](https://github.com/orbi-build/orbi/blob/main/docs/providers.mdx) قالبًا لخادم محلي متوافق مع OpenAI مثل llama.cpp.** لا يشترط Orbi نفسه معالج رسوميات، أما النموذج المحلي فيحتاج إلى عتاد خاص.',
          'يقول المطوّر إن شيفرتك في الاستضافة الذاتية لا تذهب إلا إلى نقطة النموذج التي تضبطها. لكن المستودع والمهام وطلبات السحب تبقى على GitHub، فالمسار ليس دون اتصال.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مطورون لديهم مستودع مختبَر** وCI ويريدون تنفيذ مهام صغيرة دون متابعة.',
          '**فرق تحفظ السجل في GitHub** وتريد رؤية كل خطوة هناك.',
          '**من لديه جهاز Linux فارغ** لعزل الوكيل.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة الشيفرة ونسبة النجاح.** لم ننفذ أي تسليم.',
          '**حواجز الدمج عمليًا.** قرأنا الوثائق ولم نراقب تشغيلًا.',
          '**نتائج النماذج المحلية.** لم نجرب أيًا منها.',
          '**لا يناسب:** مشاريع دون اختبارات أو CI، ومستخدمي Windows فقط، ومن لا يقبل الدمج التلقائي.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'الرخصة',
          'التركيز',
        ],
        rows: [
          {
            'التطبيق': '[OpenHands](/ar/power-local-llm/openhands-review)',
            'المنصات': 'Mac, Windows, Linux',
            'الرخصة': 'MIT',
            'التركيز': 'منصة وكلاء برمجة مستقلين',
          },
          {
            'التطبيق': '[Aider](/ar/power-local-llm/aider-review)',
            'المنصات': 'Mac, Windows, Linux',
            'الرخصة': 'Apache 2.0',
            'التركيز': 'برمجة ثنائية في الطرفية',
          },
          {
            'التطبيق': '[Agent Zero](/ar/power-local-llm/agent-zero-review)',
            'المنصات': 'Mac, Windows, Linux',
            'الرخصة': 'MIT',
            'التركيز': 'وكيل مستقل يكتب الشيفرة',
          },
        ],
        note: 'تحقق من الرخصة الحالية لكل مشروع، ولم يُختبر أي منها مقابل Orbi.',
      },
      faq: {
        id: 'faq',
        title: 'أسئلة شائعة',
        faqs: [
          {
            q: 'هل يحتاج Orbi إلى GitHub؟',
            a: 'نعم، فالمهام والوسوم وطلبات السحب هي حالته.',
          },
          {
            q: 'هل يعمل دون واجهة API مدفوعة؟',
            a: 'يتضمن الدليل قالبًا لخادم محلي متوافق مع OpenAI، وأنت توفر النموذج والعتاد.',
          },
          {
            q: 'من يستطيع الدمج؟',
            a: 'يقول المطوّر إن Runner وحده يدمج طلبات التطوير بعد مراجعة نظيفة.',
          },
          {
            q: 'هل هو مجاني؟',
            a: 'الاستضافة الذاتية مجانية، وOrbi Cloud مدفوع، والخطط على الموقع.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          'Orbi وسيلة يجري تطويرها بنشاط لتنفيذ مهام GitHub ومراجعتها ودمجها دون متابعتك. وبما أن المطوّر يقول إن الجلسات غير معزولة، استخدم جهازًا منفصلًا ورمزًا ضيق الصلاحيات، وأبقِ حماية الفروع مفعّلة، وابدأ بمستودع يمكنك التراجع فيه.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[README](https://github.com/orbi-build/orbi#readme), [release 0.7.94](https://github.com/orbi-build/orbi/releases/tag/v0.7.94)، قُرئت في 25 ديسمبر 2026.',
          '[البدء](https://github.com/orbi-build/orbi/blob/main/docs/getting-started.mdx), [التثبيت](https://github.com/orbi-build/orbi/blob/main/docs/installation.mdx), [الأمان](https://github.com/orbi-build/orbi/blob/main/docs/security.mdx), [المزودون](https://github.com/orbi-build/orbi/blob/main/docs/providers.mdx).',
          '[صفحة trust](https://orbi.build/trust) و[about](https://orbi.build/about) و[الخصوصية](https://orbi.build/privacy) و[الشروط](https://orbi.build/terms).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[مراجعة Aider](/ar/power-local-llm/aider-review): برمجة ثنائية في الطرفية.',
          '[مراجعة OpenHands](/ar/power-local-llm/openhands-review): منصة وكلاء برمجة مستقلين.',
          '[مراجعة Agent Zero](/ar/power-local-llm/agent-zero-review): وكيل مستقل يكتب الشيفرة.',
          '[دليل برامج LLM المحلية](/ar/directory): فهرس أدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Orbi: 공식 문서상 에이전트 네트워크 샌드박스 없음',
    seoTitle: 'Orbi: 공식 문서상 에이전트 네트워크 샌드박스 없음',
    intro: 'Orbi는 라벨을 붙인 GitHub Issue를 검토·병합된 풀 리퀘스트로 만드는 오픈소스 도구이며, 코딩 에이전트는 내 컴퓨터나 유료 Orbi Cloud에서 실행됩니다. 이 리뷰는 저장소와 문서, orbi.build의 trust·about·개인정보·약관 페이지를 2026년 12월 25일에 읽고 작성했습니다. PromptQuorum은 Orbi를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Orbi의 trust 페이지에 따르면 에이전트 세션은 네트워크에 완전히 접근하며 명령 허용 목록이 없습니다. 자동 병합이 되므로 CI를 먼저 확인하세요.',
    twitterDescription: 'Orbi 리뷰: Issue에서 병합까지의 흐름, 샌드박스에 관한 개발사 설명, 로컬 모델에 필요한 것.',
    audience: 'GitHub Issue를 에이전트에 맡기려 하며 토큰을 주기 전에 접근 범위를 알아야 하는 개발자.',
    readTime: '6분 읽기',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'orbi 리뷰',
    targetKeywords: [
      'orbi 리뷰',
      'orbi ai 코딩 에이전트',
      'orbi github issues',
      'orbi 자체 호스팅',
      'software dark factory',
      'orbi 로컬 모델',
      'orbi 보안',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Orbi의 trust 페이지는 에이전트 세션이 네트워크에 완전히 접근하며 네트워크 샌드박스나 명령 허용 목록이 없고, 자체 호스팅에서는 Runner 사용자 권한으로 실행된다고 밝힙니다.** **Orbi는 풀 리퀘스트를 스스로 병합할 수도 있으므로 권한이 좁은 토큰과 실제 CI가 있는 저장소를 사용하십시오.**',
    quickAnswerTop: {
      ko: {
        question: '내 컴퓨터에서 Orbi를 실행해도 안전합니까?',
        answer: '내 사용자 권한을 가진 코드로 취급하십시오. 개발사는 네트워크 샌드박스도 명령 허용 목록도 없다고 합니다.',
        bullets: [
          '개발사에 따르면 독립 검토 후 Runner만 병합합니다.',
          '저장소가 CI를 보고하면 CI를 통과해야 하며, CI가 없으면 이 관문이 없습니다.',
          '자체 호스팅에는 systemd가 있는 Linux나 launchd가 있는 macOS가 필요합니다.',
          '로컬 모델에는 직접 운영하는 OpenAI 호환 서버가 필요합니다.',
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
        label: '설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'Orbi란?',
        anchor: 'what-is-orbi',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '작업 처리 흐름',
        anchor: 'how-a-delivery-works',
      },
      {
        label: '안전 경계',
        anchor: 'safety',
      },
      {
        label: '로컬 모델 사용',
        anchor: 'local-model',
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
            text: 'Orbi는 ai-ready 라벨이 붙은 GitHub Issue를 받아 에이전트가 코드를 작성하게 하고, 다른 세션이 검토한 뒤 결과를 병합합니다.',
          },
          {
            type: 'plain-terms',
            text: 'Issue에 작업을 적고 라벨을 붙이면 나중에 검토를 마친, 때로는 이미 병합된 풀 리퀘스트를 보게 됩니다.',
          },
        ],
        items: [
          '라이선스: GNU AGPL-3.0 또는 대안인 Sustainable Use License.',
          '유지보수: 0.7.94 버전이 2026년 12월 22일에 출시되어 개발 중단 경고는 필요하지 않습니다.',
          '개발사: 미국에 등록된 Low Code, LLC.',
          '가격: 자체 호스팅은 무료이며 관리형 Orbi Cloud는 유료 구독입니다.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        content: [
          '**설치 스크립트를 실행하기 전에 에이전트가 쓸 저장소, 토큰, 컴퓨터를 정하십시오.**',
        ],
        items: [
          '놓치기 쉬운 점: [trust 페이지](https://orbi.build/trust)는 네트워크 샌드박스와 명령 허용 목록이 없다고 밝힙니다.',
          '전용 사용자 또는 컴퓨터를 쓰고, 해당 저장소로 제한한 세분화된 GitHub 토큰을 사용하십시오.',
          '브랜치 보호와 필수 검사를 설정하십시오. CI가 없는 저장소에는 CI 관문이 없습니다.',
          '요구 사항: systemd가 있는 Linux 또는 launchd가 있는 macOS, git, gh 2.99 이상, curl, 모델 엔드포인트. Python 3.14는 스크립트가 준비합니다.',
          'macOS: README는 launchd 경로가 아직 실제 하드웨어에서 검증되지 않았다고 합니다.',
          '대안: 단계마다 직접 조종하려면 [Aider](/ko/power-local-llm/aider-review)나 [OpenHands](/ko/power-local-llm/openhands-review).',
          '이 페이지가 더하는 것: 안전 경계와 요구 사항을 한곳에 정리했습니다.',
        ],
      },
      overview: {
        id: 'what-is-orbi',
        title: 'Orbi란?',
        content: [
          '**개발사는 Orbi를 GitHub용 "software dark factory"라고 부릅니다.** [README](https://github.com/orbi-build/orbi#readme)에 따르면 상태는 GitHub Issue에만 저장되며, 데이터베이스, 큐, 상주 프로세스는 없습니다.',
          '내 컴퓨터의 타이머가 5분마다 실행을 시작합니다. 한 번의 실행은 Issue 하나를 처리하거나 열린 풀 리퀘스트를 이어받습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**자체 호스팅에는 개발사가 설치 스크립트를 권합니다. 셸에 넘기기 전에 내용을 읽으십시오.**',
        ],
        columns: [
          '항목',
          '주소',
        ],
        rows: [
          {
            '항목': '설치 스크립트',
            '주소': '[install.sh](https://github.com/orbi-build/orbi/blob/main/install.sh)',
          },
          {
            '항목': 'CLI 패키지',
            '주소': '[PyPI: orbi-cli](https://pypi.org/project/orbi-cli/)',
          },
          {
            '항목': '소스 코드',
            '주소': '[orbi-build/orbi](https://github.com/orbi-build/orbi)',
          },
          {
            '항목': '웹사이트',
            '주소': '[orbi.build](https://orbi.build/)',
          },
          {
            '항목': '개인정보 방침',
            '주소': '[orbi.build/privacy](https://orbi.build/privacy)',
          },
        ],
        note: '최신 버전: [0.7.94](https://github.com/orbi-build/orbi/releases/tag/v0.7.94). PyPI 패키지는 orbi 명령만 제공합니다. [설치 안내](https://github.com/orbi-build/orbi/blob/main/docs/installation.mdx)는 비공식이라고 밝힌 커뮤니티 Docker 이미지도 소개합니다.',
      },
      loop: {
        id: 'how-a-delivery-works',
        title: '작업 처리 흐름',
        content: [
          '**개발사가 설명하는 Issue에서 병합까지의 경로입니다.**',
        ],
        items: [
          'Issue에 ai-ready 라벨을 붙입니다.',
          'Orbi가 브랜치와 별도 작업 트리를 만듭니다.',
          '코딩 에이전트가 계획하고 코드와 테스트를 작성한 뒤 커밋에서 멈춥니다.',
          'Runner가 브랜치를 올리고 풀 리퀘스트를 엽니다.',
          '독립 검토 세션이 확인하며, 검토와 수정은 최대 5회입니다.',
          'Runner가 병합하거나 사람이 판단하도록 Issue를 ai-blocked로 표시합니다.',
        ],
      },
      safety: {
        id: 'safety',
        title: '안전 경계',
        content: [
          '**개발사의 [보안 페이지](https://github.com/orbi-build/orbi/blob/main/docs/security.mdx)가 설명하는 제한은 작업 절차상의 규칙이며 샌드박스가 아닙니다.**',
        ],
        items: [
          '세션은 GitHub 자격 증명을 포함한 Runner의 환경을 물려받습니다.',
          '해당 페이지에 따르면 에이전트가 셸에서 실행하는 gh 명령은 Orbi의 보호 장치가 가로채지 않습니다.',
          '릴리스 작업은 버전 커밋을 기준 브랜치에 직접 올릴 수 있습니다.',
          'Orbi에는 자체 보안 스캐너가 없으므로 CI에 스캐너를 추가하십시오.',
          'GitHub 브랜치 보호가 마지막 경계입니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '[trust 페이지](https://orbi.build/trust)는 에이전트 세션이 네트워크에 완전히 접근한다고 밝힙니다. Issue나 웹 페이지의 글이 에이전트에 영향을 줄 수 있으므로 잘못된 명령을 되돌릴 수 있는 환경에서만 사용하십시오.',
          },
        ],
      },
      local: {
        id: 'local-model',
        title: '로컬 모델 사용',
        content: [
          '**[공급자 가이드](https://github.com/orbi-build/orbi/blob/main/docs/providers.mdx)에는 llama.cpp 같은 로컬 OpenAI 호환 서버용 템플릿이 있습니다.** Orbi 자체에는 GPU가 필요 없지만 로컬 모델에는 별도의 하드웨어가 필요합니다.',
          '개발사에 따르면 자체 호스팅에서 코드는 설정한 모델 엔드포인트로만 전송됩니다. 다만 저장소, Issue, 풀 리퀘스트는 GitHub에 있으므로 오프라인 작업은 아닙니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**테스트와 CI가 있는 저장소를 가진 개발자:** 작은 Issue를 지켜보지 않고 처리하려는 경우.',
          '**기록을 GitHub에 남기는 팀:** 모든 단계를 거기서 보려는 경우.',
          '**남는 Linux 컴퓨터가 있는 사용자:** 에이전트를 격리할 수 있는 경우.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**코드 품질과 성공률.** 어떤 작업도 실행하지 않았습니다.',
          '**병합 관문의 실제 동작.** 문서를 읽었을 뿐 실행은 관찰하지 않았습니다.',
          '**로컬 모델 결과.** 어떤 모델도 시험하지 않았습니다.',
          '**적합하지 않음:** 테스트나 CI가 없는 프로젝트, Windows만 쓰는 사용자, 자동 병합을 받아들일 수 없는 경우.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '앱',
          '플랫폼',
          '라이선스',
          '초점',
        ],
        rows: [
          {
            '앱': '[OpenHands](/ko/power-local-llm/openhands-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'MIT',
            '초점': '자율 코딩 에이전트 플랫폼',
          },
          {
            '앱': '[Aider](/ko/power-local-llm/aider-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'Apache 2.0',
            '초점': '터미널 페어 프로그래밍',
          },
          {
            '앱': '[Agent Zero](/ko/power-local-llm/agent-zero-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'MIT',
            '초점': '코딩이 가능한 자율 에이전트',
          },
        ],
        note: '각 프로젝트의 최신 라이선스를 확인하십시오. Orbi와 비교 테스트는 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Orbi에는 GitHub가 필요합니까?',
            a: '예. Issue, 라벨, 풀 리퀘스트가 상태 저장소입니다.',
          },
          {
            q: '유료 API 없이 실행할 수 있습니까?',
            a: '가이드에 로컬 OpenAI 호환 서버 템플릿이 있으며 모델과 하드웨어는 직접 준비합니다.',
          },
          {
            q: '누가 병합합니까?',
            a: '개발사에 따르면 검토를 통과한 개발용 풀 리퀘스트는 Runner만 병합합니다.',
          },
          {
            q: '무료입니까?',
            a: '자체 호스팅은 무료입니다. Orbi Cloud는 유료이며 현재 요금제는 웹사이트에 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          'Orbi는 지켜보지 않아도 GitHub Issue를 구현·검토·병합해 주는, 활발히 개발 중인 방법입니다. 개발사가 세션이 샌드박스가 아니라고 밝히므로 격리된 컴퓨터와 좁은 토큰을 쓰고, 브랜치 보호를 켠 채, 되돌릴 수 있는 저장소부터 시작하십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[README](https://github.com/orbi-build/orbi#readme), [release 0.7.94](https://github.com/orbi-build/orbi/releases/tag/v0.7.94), 2026년 12월 25일 확인.',
          '[시작하기](https://github.com/orbi-build/orbi/blob/main/docs/getting-started.mdx), [설치](https://github.com/orbi-build/orbi/blob/main/docs/installation.mdx), [보안](https://github.com/orbi-build/orbi/blob/main/docs/security.mdx), [공급자](https://github.com/orbi-build/orbi/blob/main/docs/providers.mdx).',
          '[trust 페이지](https://orbi.build/trust), [about](https://orbi.build/about), [개인정보](https://orbi.build/privacy), [약관](https://orbi.build/terms).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Aider 리뷰](/ko/power-local-llm/aider-review): 터미널 페어 프로그래밍.',
          '[OpenHands 리뷰](/ko/power-local-llm/openhands-review): 자율 코딩 에이전트 플랫폼.',
          '[Agent Zero 리뷰](/ko/power-local-llm/agent-zero-review): 코딩이 가능한 자율 에이전트.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 목록.',
        ],
      },
    },
  },
}
