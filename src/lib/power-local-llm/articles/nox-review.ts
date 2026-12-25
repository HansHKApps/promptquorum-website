// Nox Review: open-source security scanner with checks for AI applications
// Slug: nox-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/Nox-HQ/nox (README, docs/intelligence.md, release v1.74.0, issue 1410),
// nox-hq.dev (home, get-started, enterprise, impressum, terms). Fact file: docs/name-search-facts/nox.md

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    originalSource: 'https://nox-hq.dev',
    nugget: {
      angle: 'A default scan sends your dependency list',
      fact: 'Unless run with --offline or the service is disabled, a scan sends the dependency list (ecosystem, package, version) to the maker’s NOX Intelligence service.',
      sourceUrl: 'https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md',
      readDate: '2026-12-25',
    },
    title: 'Nox Review: A Default Scan Sends Your Dependency List',
    seoTitle: 'Nox Review: A Default Scan Sends Your Dependency List',
    intro: 'Nox is an open-source command-line security scanner for code, with extra checks for apps that use language models. The newest release is [v1.74.0 of 23 December 2026](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0) and the repository was last updated on 25 December 2026. This review is based on the repository and website, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'Nox scans code for AI app security flaws, but a normal scan sends your dependency list to the maker. How to go offline, and where Ollama fits in.',
    twitterDescription: 'Nox review: a security scanner for AI apps whose default scan sends the dependency list online. How to switch that off.',
    audience: 'Developers who ship features built on language models and want to know what a scanner sends over the network and how it works with local models.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Nox security scanner review',
    targetKeywords: [
      'nox security scanner',
      'nox review',
      'nox-hq nox',
      'nox scan offline',
      'ai application security scanner',
      'mcp security scanner',
    ],
    current_models_mentioned: [
      'Llama 3',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Nox is a free Apache-2.0 scanner that checks source code for secrets, vulnerable dependencies, configuration errors and risks specific to AI apps.** **Its default scan is not fully offline: the project says adding `--offline` stops all outbound connections.**',
    quickAnswerTop: {
      en: {
        question: 'Does Nox work without sending data anywhere?',
        answer: 'Yes, with `nox scan . --offline`, which the project says makes no outbound connections. A plain scan sends the dependency list to NOX Intelligence, the maker’s lookup service.',
        bullets: [
          'Release files exist for macOS, Linux and Windows.',
          'No language model is needed for the scan itself.',
          'Ollama can be used for optional explanations of findings.',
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
        label: 'What Is Nox?',
        anchor: 'what-is-nox',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features and Local Models',
        anchor: 'how-it-works',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Who It Suits and Who Should Skip It',
        anchor: 'who-should-use',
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
            text: 'Nox is a command-line program that reads a project folder and lists likely security problems.',
          },
          {
            type: 'plain-terms',
            text: 'You point it at your code, it writes a report, and its exit code tells a build pipeline whether something was found.',
          },
        ],
        items: [
          'Network: the default lookup sends package names and versions, not source code, according to the maker.',
          'Licence: Apache-2.0; the site says open-source use stays free and prices for enterprise services are on request.',
          'Known gap: an [open issue](https://github.com/Nox-HQ/nox/issues/1410) says one server-side request forgery check does not cover Go, C#, PHP or Ruby.',
          'Install name: the maker says to use the full Homebrew tap name, as a plain `nox` formula is a different program.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the repository and website, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked Nox.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Nox',
        content: '**Decide first whether a dependency list may leave your network.**',
        items: [
          'According to the [network documentation](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md), the lookup service is on by default; `scan.intelligence.disabled: true` queries OSV.dev directly instead, and `--offline` stops all outbound traffic.',
          'A normal scan can also pull base images named in Dockerfiles and let Go fetch missing modules; the project says each prints a `[network]` line.',
          'Sharing observations with the maker is a separate, opt-in setting.',
          'The `nox attack run` command sends test attacks to a running program. It requires `--authorize`, and you should only target systems you own.',
        ],
      },
      overview: {
        id: 'what-is-nox',
        title: 'What Is Nox?',
        content: [
          '**Nox is a static analyzer: it reads files and does not need to run your program to scan it.** Besides secrets, dependency vulnerabilities, infrastructure files and containers, the project lists checks for prompt injection, sensitive data entering vector stores, agents with too many rights and risky MCP server setups.',
          'The maker is Felix Geelhaar of klarlabs-studio in Munich, according to the [legal notice](https://nox-hq.dev/impressum).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**It is a terminal tool; no desktop installer is offered.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Homebrew (macOS, Linux)',
            'How to get it': '`brew install felixgeelhaar/tap/nox`',
          },
          {
            Option: 'Release download',
            'How to get it': '[Binaries for macOS, Linux, Windows](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0)',
          },
          {
            Option: 'Docker image',
            'How to get it': '`ghcr.io/nox-hq/nox`',
          },
          {
            Option: 'Website',
            'How to get it': '[nox-hq.dev](https://nox-hq.dev)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub](https://github.com/Nox-HQ/nox)',
          },
          {
            Option: 'Legal notice',
            'How to get it': '[Impressum](https://nox-hq.dev/impressum)',
          },
        ],
        note: 'We found no separate privacy policy page on the website.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Features and Local Models',
        content: [
          '**The capabilities below are the project’s own description; none was tested here.**',
        ],
        items: [
          '**Reports.** JSON, SARIF for code-scanning tools, software bills of materials (CycloneDX, SPDX), HTML and an inventory of AI components.',
          '**Pipelines and editors.** A GitHub Action, pre-commit hooks and a language server for VS Code and JetBrains editors.',
          '**Agents.** `nox serve` starts an MCP server limited to the paths you allow.',
          '**Local model.** `nox explain` accepts an OpenAI-compatible address; the README shows Ollama at `http://localhost:11434/v1`. Explanations do not change scan results.',
          '**Plugins.** Optional triage plugins list Ollama among their providers. With a cloud endpoint, the second-opinion plugin sends the finding and a code snippet there.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The maker says source code is never uploaded.** The default lookup transmits the ecosystem, name and version of each dependency. The [network documentation](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md) lists what else can be requested.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are statements by the project, not the result of an audit or a traffic capture by PromptQuorum.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Who It Suits and Who Should Skip It',
        items: [
          '**Suits:** developers who want one scanner for classic and AI-specific risks in a build pipeline.',
          '**Suits:** teams that can enforce `--offline` or point the lookup elsewhere.',
          '**Skip:** anyone who wants a graphical app.',
          '**Skip:** projects that need certified or vendor-supported scanning without talking to the maker first.',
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
          'Choose it when',
        ],
        rows: [
          {
            App: '[OpenQodex](/power-local-llm/openqodex-review)',
            Platforms: 'Mac, Linux',
            License: 'Apache-2.0',
            'Choose it when': 'you want AI code review of a change before you push',
          },
          {
            App: '[PR-Agent](/power-local-llm/pr-agent-review)',
            Platforms: 'Linux',
            License: 'MIT',
            'Choose it when': 'you want review comments on pull requests with a model you choose',
          },
        ],
        note: 'Both centre on a model reviewing code changes (OpenQodex also runs scanners), which is a different job from Nox. None was compared hands-on.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Nox free?',
            a: 'The code is Apache-2.0. The [enterprise page](https://nox-hq.dev/enterprise) offers extra services without listed prices.',
          },
          {
            q: 'Does a clean result mean my code is safe?',
            a: 'No. A scanner only finds what its rules cover, and the exit code says nothing about areas it did not check.',
          },
          {
            q: 'Does it change my code?',
            a: 'The README says it never applies fixes automatically.',
          },
          {
            q: 'Why does `brew install nox` give something else?',
            a: 'The maker says the short name belongs to an unrelated package, so the tap name is needed.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Nox is an actively developed scanner with an unusual focus on AI application risks and a documented offline switch. Set the network behaviour before first use and treat findings as leads to verify.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Repository and README](https://github.com/Nox-HQ/nox), read 25 December 2026.',
          '[Release v1.74.0](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0), dated 23 December 2026.',
          '[What leaves the machine](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md).',
          '[Get started](https://nox-hq.dev/get-started), [enterprise page](https://nox-hq.dev/enterprise) and [legal notice](https://nox-hq.dev/impressum).',
          '[Open issue 1410](https://github.com/Nox-HQ/nox/issues/1410).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[OpenQodex](/power-local-llm/openqodex-review) — AI code review that also runs scanners.',
          '[PR-Agent](/power-local-llm/pr-agent-review) — open-source pull request reviewer.',
          '[Local AI Directory](/directory) — more local AI apps.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Nox Review: A Default Scan Sends Your Dependency List',
      description: 'Nox scans code for AI app security flaws, but a normal scan sends your dependency list to the maker. How to go offline, and where Ollama fits in.',
      url: 'https://www.promptquorum.com/power-local-llm/nox-review',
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
      proficiencyLevel: 'Expert',
      audience: {
        '@type': 'Audience',
        audienceType: 'Developers who ship features built on language models and want to know what a scanner sends over the network and how it works with local models.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Nox',
        },
        {
          '@type': 'Thing',
          name: 'Static application security testing',
        },
        {
          '@type': 'Thing',
          name: 'AI application security',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/nox-review',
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
          name: 'Nox Review',
          item: 'https://www.promptquorum.com/power-local-llm/nox-review',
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
    title: 'Nox im Test: Der Standard-Scan sendet Ihre Paketliste',
    seoTitle: 'Nox im Test: Der Standard-Scan sendet Ihre Paketliste',
    intro: 'Nox ist ein quelloffener Sicherheitsscanner für die Kommandozeile, mit zusätzlichen Prüfungen für Apps, die Sprachmodelle nutzen. Die neueste Version ist [v1.74.0 vom 23. Dezember 2026](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0), das Repository wurde zuletzt am 25. Dezember 2026 aktualisiert. Grundlage sind Repository und Website, gelesen am 25. Dezember 2026; PromptQuorum hat Nox nicht installiert oder getestet.',
    metaDescription: 'Nox prüft Code auf Sicherheitslücken in KI-Apps, doch ein normaler Scan schickt Ihre Paketliste an den Hersteller. So bleibt er offline, mit Ollama.',
    twitterDescription: 'Nox im Test: ein Scanner für KI-Apps, dessen Standard-Scan die Abhängigkeitsliste ins Netz sendet. So schalten Sie das ab.',
    audience: 'Entwickler, die Funktionen auf Basis von Sprachmodellen ausliefern und wissen wollen, was ein Scanner übers Netz sendet und wie er mit lokaler KI zusammenarbeitet.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Nox Sicherheitsscanner Test',
    targetKeywords: [
      'nox sicherheitsscanner',
      'nox test',
      'nox-hq nox',
      'nox scan offline',
      'sicherheitsscanner ki app',
      'mcp sicherheit scanner',
    ],
    current_models_mentioned: [
      'Llama 3',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Nox ist ein kostenloser Apache-2.0-Scanner, der Quellcode auf Geheimnisse, verwundbare Abhängigkeiten, Konfigurationsfehler und KI-typische Risiken prüft.** **Der Standard-Scan ist nicht vollständig offline: Laut Projekt unterbindet `--offline` alle ausgehenden Verbindungen.**',
    quickAnswerTop: {
      de: {
        question: 'Arbeitet Nox, ohne Daten zu senden?',
        answer: 'Ja, mit `nox scan . --offline`; laut Projekt entstehen dann keine ausgehenden Verbindungen. Ein einfacher Scan schickt die Abhängigkeitsliste an NOX Intelligence, den Abfragedienst des Herstellers.',
        bullets: [
          'Release-Dateien gibt es für macOS, Linux und Windows.',
          'Der Scan selbst braucht kein Sprachmodell.',
          'Für optionale Erklärungen der Funde lässt sich Ollama nutzen.',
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
        label: 'Was ist Nox?',
        anchor: 'what-is-nox',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen und lokale Modelle',
        anchor: 'how-it-works',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen geeignet und für wen nicht',
        anchor: 'who-should-use',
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
            text: 'Nox ist ein Kommandozeilenprogramm, das einen Projektordner liest und mögliche Sicherheitsprobleme auflistet.',
          },
          {
            type: 'plain-terms',
            text: 'Sie richten es auf Ihren Code, es schreibt einen Bericht, und der Rückgabecode sagt der Build-Pipeline, ob etwas gefunden wurde.',
          },
        ],
        items: [
          'Netzwerk: Laut Hersteller gehen standardmäßig Paketnamen und Versionen hinaus, kein Quellcode.',
          'Lizenz: Apache-2.0; laut Website bleibt die Open-Source-Nutzung kostenlos, Preise für Unternehmensleistungen gibt es auf Anfrage.',
          'Bekannte Lücke: Ein [offenes Issue](https://github.com/Nox-HQ/nox/issues/1410) besagt, dass eine Prüfung auf Server-Side-Request-Forgery Go, C#, PHP und Ruby nicht abdeckt.',
          'Installationsname: Laut Hersteller ist der volle Homebrew-Tap-Name nötig, da eine Formel namens `nox` ein anderes Programm ist.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Repository und Website, gelesen am 25. Dezember 2026. PromptQuorum hat Nox nicht installiert, ausgeführt oder gemessen.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Nox',
        content: '**Klären Sie zuerst, ob eine Abhängigkeitsliste Ihr Netz verlassen darf.**',
        items: [
          'Laut [Netzwerkdokumentation](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md) ist der Abfragedienst standardmäßig aktiv; `scan.intelligence.disabled: true` fragt stattdessen direkt OSV.dev ab, und `--offline` unterbindet jeden ausgehenden Verkehr.',
          'Ein normaler Scan kann außerdem in Dockerfiles genannte Basis-Images laden und Go fehlende Module holen lassen; laut Projekt erscheint jeweils eine `[network]`-Zeile.',
          'Das Teilen von Beobachtungen mit dem Hersteller ist eine separate Einstellung, die Sie erst aktivieren müssen.',
          'Der Befehl `nox attack run` schickt Testangriffe an ein laufendes Programm. Er verlangt `--authorize`, und Ziele sollten nur eigene Systeme sein.',
        ],
      },
      overview: {
        id: 'what-is-nox',
        title: 'Was ist Nox?',
        content: [
          '**Nox ist ein statischer Analysator: Er liest Dateien und muss Ihr Programm zum Scannen nicht ausführen.** Neben Geheimnissen, Schwachstellen in Abhängigkeiten, Infrastrukturdateien und Containern nennt das Projekt Prüfungen auf Prompt Injection, sensible Daten in Vektorspeichern, Agenten mit zu vielen Rechten und riskante MCP-Server.',
          'Dahinter steht laut [Impressum](https://nox-hq.dev/impressum) Felix Geelhaar von klarlabs-studio in München.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Es ist ein Terminal-Werkzeug; einen Desktop-Installer gibt es nicht.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Homebrew (macOS, Linux)',
            'So erhalten Sie es': '`brew install felixgeelhaar/tap/nox`',
          },
          {
            Option: 'Release-Download',
            'So erhalten Sie es': '[Binärdateien für macOS, Linux, Windows](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0)',
          },
          {
            Option: 'Docker-Image',
            'So erhalten Sie es': '`ghcr.io/nox-hq/nox`',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[nox-hq.dev](https://nox-hq.dev)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[GitHub](https://github.com/Nox-HQ/nox)',
          },
          {
            Option: 'Impressum',
            'So erhalten Sie es': '[Impressum](https://nox-hq.dev/impressum)',
          },
        ],
        note: 'Eine eigene Datenschutzseite haben wir auf der Website nicht gefunden.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Funktionen und lokale Modelle',
        content: [
          '**Die folgenden Funktionen beschreibt das Projekt selbst; hier wurde keine getestet.**',
        ],
        items: [
          '**Berichte.** JSON, SARIF für Code-Scanning-Werkzeuge, Software-Stücklisten (CycloneDX, SPDX), HTML und ein Verzeichnis der KI-Komponenten.',
          '**Pipelines und Editoren.** Eine GitHub Action, Pre-Commit-Hooks und ein Language Server für VS Code und JetBrains-Editoren.',
          '**Agenten.** `nox serve` startet einen MCP-Server, der auf die erlaubten Pfade beschränkt ist.',
          '**Lokales Modell.** `nox explain` akzeptiert eine OpenAI-kompatible Adresse; die README zeigt Ollama unter `http://localhost:11434/v1`. Erklärungen ändern die Scan-Ergebnisse nicht.',
          '**Plugins.** Optionale Triage-Plugins führen Ollama unter ihren Anbietern. Mit einem Cloud-Endpunkt sendet das Zweitmeinungs-Plugin den Fund samt Codeausschnitt dorthin.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Hersteller wird nie Quellcode hochgeladen.** Die Standardabfrage überträgt Ökosystem, Name und Version jeder Abhängigkeit. Die [Netzwerkdokumentation](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md) listet weitere mögliche Anfragen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Projekts, kein Prüfergebnis und kein Netzwerkmitschnitt von PromptQuorum.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet und für wen nicht',
        items: [
          '**Passt:** Entwickler, die einen Scanner für klassische und KI-spezifische Risiken in der Build-Pipeline suchen.',
          '**Passt:** Teams, die `--offline` vorschreiben oder die Abfrage umleiten können.',
          '**Weniger:** wer eine grafische App möchte.',
          '**Weniger:** Projekte, die zertifiziertes oder betreutes Scanning brauchen, ohne vorher mit dem Hersteller zu sprechen.',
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
          'Passend, wenn',
        ],
        rows: [
          {
            App: '[OpenQodex](/de/power-local-llm/openqodex-review)',
            Plattformen: 'Mac, Linux',
            Lizenz: 'Apache-2.0',
            'Passend, wenn': 'Sie vor dem Push ein KI-Review der Änderung wollen',
          },
          {
            App: '[PR-Agent](/de/power-local-llm/pr-agent-review)',
            Plattformen: 'Linux',
            Lizenz: 'MIT',
            'Passend, wenn': 'Sie Review-Kommentare an Pull Requests mit selbst gewähltem Modell wollen',
          },
        ],
        note: 'Bei beiden steht die Prüfung von Codeänderungen durch ein Modell im Mittelpunkt (OpenQodex führt auch Scanner aus), eine andere Aufgabe als bei Nox. Keiner wurde praktisch verglichen.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Nox kostenlos?',
            a: 'Der Code steht unter Apache-2.0. Die [Unternehmensseite](https://nox-hq.dev/enterprise) bietet Zusatzleistungen ohne Preisangabe an.',
          },
          {
            q: 'Heißt ein leeres Ergebnis, dass mein Code sicher ist?',
            a: 'Nein. Ein Scanner findet nur, was seine Regeln abdecken, und der Rückgabecode sagt nichts über ungeprüfte Bereiche.',
          },
          {
            q: 'Ändert Nox meinen Code?',
            a: 'Laut README wendet es nie automatisch Korrekturen an.',
          },
          {
            q: 'Warum installiert `brew install nox` etwas anderes?',
            a: 'Laut Hersteller gehört der kurze Name zu einem fremden Paket, daher ist der Tap-Name nötig.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Nox ist ein aktiv entwickelter Scanner mit ungewöhnlichem Schwerpunkt auf Risiken von KI-Apps und dokumentiertem Offline-Schalter. Legen Sie das Netzwerkverhalten vor dem ersten Einsatz fest und prüfen Sie Funde nach.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Repository und README](https://github.com/Nox-HQ/nox), gelesen am 25. Dezember 2026.',
          '[Release v1.74.0](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0) vom 23. Dezember 2026.',
          '[Was den Rechner verlässt](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md).',
          '[Erste Schritte](https://nox-hq.dev/get-started), [Unternehmensseite](https://nox-hq.dev/enterprise) und [Impressum](https://nox-hq.dev/impressum).',
          '[Offenes Issue 1410](https://github.com/Nox-HQ/nox/issues/1410).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[OpenQodex](/de/power-local-llm/openqodex-review) — KI-Code-Review, das auch Scanner ausführt.',
          '[PR-Agent](/de/power-local-llm/pr-agent-review) — quelloffener Prüfer für Pull Requests.',
          '[Verzeichnis für lokale KI](/de/directory) — weitere Apps für lokale KI.',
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
    title: 'Nox: por defecto el escaneo envía tus dependencias',
    seoTitle: 'Nox: por defecto el escaneo envía tus dependencias',
    intro: 'Nox es un escáner de seguridad de código abierto para la línea de comandos, con comprobaciones extra para aplicaciones que usan modelos de lenguaje. La versión más reciente es la [v1.74.0 del 23 de diciembre de 2026](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0) y el repositorio se actualizó por última vez el 25 de diciembre de 2026. Esta reseña se basa en el repositorio y la web, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'Nox busca fallos de seguridad en apps de IA, pero un escaneo normal envía tu lista de dependencias al autor. Cómo dejarlo sin red y usar Ollama.',
    twitterDescription: 'Reseña de Nox: un escáner para apps de IA cuyo escaneo por defecto envía las dependencias a internet. Así se desactiva.',
    audience: 'Desarrolladores que publican funciones basadas en modelos de lenguaje y quieren saber qué envía un escáner por la red y cómo encaja con la IA local.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña escáner de seguridad Nox',
    targetKeywords: [
      'nox escáner de seguridad',
      'nox reseña',
      'nox-hq nox',
      'nox scan offline',
      'escáner seguridad aplicaciones ia',
      'escáner seguridad mcp',
    ],
    current_models_mentioned: [
      'Llama 3',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Nox es un escáner gratuito con licencia Apache-2.0 que revisa el código en busca de secretos, dependencias vulnerables, errores de configuración y riesgos propios de las aplicaciones de IA.** **El escaneo por defecto no es totalmente sin conexión: según el proyecto, `--offline` impide toda conexión saliente.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede Nox trabajar sin enviar datos?',
        answer: 'Sí, con `nox scan . --offline`, que según el proyecto no abre conexiones salientes. Un escaneo simple envía la lista de dependencias a NOX Intelligence, el servicio de consulta del autor.',
        bullets: [
          'Hay archivos de versión para macOS, Linux y Windows.',
          'El escaneo en sí no necesita ningún modelo de lenguaje.',
          'Se puede usar Ollama para explicar los hallazgos, de forma opcional.',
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
        label: '¿Qué es Nox?',
        anchor: 'what-is-nox',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones y modelos locales',
        anchor: 'how-it-works',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Para quién es y para quién no',
        anchor: 'who-should-use',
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
            text: 'Nox es un programa de terminal que lee la carpeta de un proyecto y enumera posibles problemas de seguridad.',
          },
          {
            type: 'plain-terms',
            text: 'Lo apuntas a tu código, genera un informe y su código de salida indica a la integración continua si ha encontrado algo.',
          },
        ],
        items: [
          'Red: según el autor, la consulta por defecto envía nombres y versiones de paquetes, no el código fuente.',
          'Licencia: Apache-2.0; la web dice que el uso de código abierto sigue siendo gratis y los servicios para empresas se presupuestan.',
          'Límite conocido: una [incidencia abierta](https://github.com/Nox-HQ/nox/issues/1410) indica que una comprobación de SSRF no cubre Go, C#, PHP ni Ruby.',
          'Nombre de instalación: el autor indica usar el nombre completo del tap de Homebrew, porque la fórmula `nox` es otro programa.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en el repositorio y la web, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido Nox.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Nox',
        content: '**Decide primero si una lista de dependencias puede salir de tu red.**',
        items: [
          'Según la [documentación de red](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md), el servicio de consulta está activado por defecto; `scan.intelligence.disabled: true` consulta OSV.dev directamente y `--offline` corta todo el tráfico saliente.',
          'Un escaneo normal también puede descargar imágenes base citadas en los Dockerfile y dejar que Go obtenga módulos; según el proyecto, cada caso imprime una línea `[network]`.',
          'Compartir observaciones con el autor es un ajuste aparte que hay que activar.',
          'La orden `nox attack run` lanza ataques de prueba contra un programa en marcha. Exige `--authorize` y solo debe apuntar a sistemas tuyos.',
        ],
      },
      overview: {
        id: 'what-is-nox',
        title: '¿Qué es Nox?',
        content: [
          '**Nox es un analizador estático: lee archivos y no necesita ejecutar tu programa para escanearlo.** Además de secretos, vulnerabilidades en dependencias, ficheros de infraestructura y contenedores, el proyecto enumera comprobaciones de inyección de prompts, datos sensibles en bases vectoriales, agentes con demasiados permisos y servidores MCP arriesgados.',
          'Según el [aviso legal](https://nox-hq.dev/impressum), lo mantiene Felix Geelhaar, de klarlabs-studio, en Múnich.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Es una herramienta de terminal; no se ofrece instalador de escritorio.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Homebrew (macOS, Linux)',
            'Cómo conseguirlo': '`brew install felixgeelhaar/tap/nox`',
          },
          {
            'Opción': 'Descarga de la versión',
            'Cómo conseguirlo': '[Binarios para macOS, Linux, Windows](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0)',
          },
          {
            'Opción': 'Imagen Docker',
            'Cómo conseguirlo': '`ghcr.io/nox-hq/nox`',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[nox-hq.dev](https://nox-hq.dev)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[GitHub](https://github.com/Nox-HQ/nox)',
          },
          {
            'Opción': 'Aviso legal',
            'Cómo conseguirlo': '[Impressum](https://nox-hq.dev/impressum)',
          },
        ],
        note: 'No encontramos en la web una página de política de privacidad aparte.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Funciones y modelos locales',
        content: [
          '**Las funciones siguientes son la descripción del propio proyecto; aquí no se ha probado ninguna.**',
        ],
        items: [
          '**Informes.** JSON, SARIF para herramientas de análisis, listas de materiales de software (CycloneDX, SPDX), HTML y un inventario de componentes de IA.',
          '**Integraciones.** Una GitHub Action, ganchos pre-commit y un servidor de lenguaje para VS Code y editores de JetBrains.',
          '**Agentes.** `nox serve` arranca un servidor MCP limitado a las rutas permitidas.',
          '**Modelo local.** `nox explain` acepta una dirección compatible con OpenAI; el README muestra Ollama en `http://localhost:11434/v1`. Las explicaciones no cambian los resultados.',
          '**Plugins.** Los plugins opcionales de triaje incluyen Ollama entre sus proveedores. Con un punto de acceso en la nube, el de segunda opinión envía allí el hallazgo y un fragmento de código.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**El autor afirma que el código fuente nunca se sube.** La consulta por defecto transmite ecosistema, nombre y versión de cada dependencia. La [documentación de red](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md) enumera qué más se puede solicitar.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del proyecto, no el resultado de una auditoría ni de una captura de tráfico de PromptQuorum.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Para quién es y para quién no',
        items: [
          '**Encaja:** con desarrolladores que quieren un escáner para riesgos clásicos y de IA en la integración continua.',
          '**Encaja:** con equipos que puedan exigir `--offline` o redirigir la consulta.',
          '**Descártalo:** si quieres una aplicación gráfica.',
          '**Descártalo:** si necesitas análisis certificado o con soporte sin hablar antes con el autor.',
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
          'Elígelo cuando',
        ],
        rows: [
          {
            App: '[OpenQodex](/es/power-local-llm/openqodex-review)',
            Plataformas: 'Mac, Linux',
            Licencia: 'Apache-2.0',
            'Elígelo cuando': 'quieres una revisión con IA del cambio antes de subirlo',
          },
          {
            App: '[PR-Agent](/es/power-local-llm/pr-agent-review)',
            Plataformas: 'Linux',
            Licencia: 'MIT',
            'Elígelo cuando': 'quieres comentarios en pull requests con el modelo que elijas',
          },
        ],
        note: 'Ambos se centran en que un modelo revise cambios de código (OpenQodex también ejecuta escáneres), una tarea distinta de la de Nox. Ninguno se ha comparado en la práctica.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Nox es gratis?',
            a: 'El código es Apache-2.0. La [página para empresas](https://nox-hq.dev/enterprise) ofrece servicios extra sin precios publicados.',
          },
          {
            q: '¿Un resultado limpio significa que mi código es seguro?',
            a: 'No. Un escáner solo encuentra lo que cubren sus reglas y el código de salida no dice nada de lo que no revisó.',
          },
          {
            q: '¿Modifica mi código?',
            a: 'El README dice que nunca aplica correcciones automáticamente.',
          },
          {
            q: '¿Por qué `brew install nox` instala otra cosa?',
            a: 'El autor explica que el nombre corto pertenece a un paquete ajeno, por eso hace falta el nombre del tap.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Nox es un escáner en desarrollo activo, con un enfoque poco habitual en riesgos de aplicaciones de IA y un modo sin conexión documentado. Define su comportamiento de red antes de usarlo y verifica cada hallazgo.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Repositorio y README](https://github.com/Nox-HQ/nox), leídos el 25 de diciembre de 2026.',
          '[Versión v1.74.0](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0), del 23 de diciembre de 2026.',
          '[Qué sale del equipo](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md).',
          '[Primeros pasos](https://nox-hq.dev/get-started), [página para empresas](https://nox-hq.dev/enterprise) y [aviso legal](https://nox-hq.dev/impressum).',
          '[Incidencia abierta 1410](https://github.com/Nox-HQ/nox/issues/1410).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[OpenQodex](/es/power-local-llm/openqodex-review) — revisión de código con IA que también ejecuta escáneres.',
          '[PR-Agent](/es/power-local-llm/pr-agent-review) — revisor de pull requests de código abierto.',
          '[Directorio de IA local](/es/directory) — más aplicaciones de IA local.',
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
    title: 'Nox : par défaut, le scan envoie vos dépendances',
    seoTitle: 'Nox : par défaut, le scan envoie vos dépendances',
    intro: 'Nox est un scanner de sécurité open source en ligne de commande, avec des contrôles supplémentaires pour les applications qui utilisent des modèles de langage. La version la plus récente est la [v1.74.0 du 23 décembre 2026](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0) et le dépôt a été mis à jour pour la dernière fois le 25 décembre 2026. Cet avis repose sur le dépôt et le site, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'Nox cherche les failles des apps d’IA, mais un scan normal envoie votre liste de dépendances à l’éditeur. Passer hors ligne et brancher Ollama.',
    twitterDescription: 'Avis sur Nox : un scanner pour apps d’IA dont le scan par défaut envoie les dépendances en ligne. Comment le désactiver.',
    audience: 'Développeurs qui livrent des fonctions fondées sur des modèles de langage et veulent savoir ce qu’un scanner envoie sur le réseau et comment il s’accorde avec l’IA locale.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis scanner de sécurité Nox',
    targetKeywords: [
      'nox scanner de sécurité',
      'nox avis',
      'nox-hq nox',
      'nox scan offline',
      'scanner sécurité application ia',
      'scanner sécurité mcp',
    ],
    current_models_mentioned: [
      'Llama 3',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Nox est un scanner gratuit sous Apache-2.0 qui cherche dans le code des secrets, des dépendances vulnérables, des erreurs de configuration et des risques propres aux applications d’IA.** **Son scan par défaut n’est pas entièrement hors ligne : selon le projet, `--offline` supprime toute connexion sortante.**',
    quickAnswerTop: {
      fr: {
        question: 'Nox peut-il fonctionner sans envoyer de données ?',
        answer: 'Oui, avec `nox scan . --offline`, qui selon le projet n’ouvre aucune connexion sortante. Un scan simple envoie la liste des dépendances à NOX Intelligence, le service de consultation de l’éditeur.',
        bullets: [
          'Des fichiers de version existent pour macOS, Linux et Windows.',
          'Le scan lui-même n’a besoin d’aucun modèle de langage.',
          'Ollama peut servir, en option, à expliquer les résultats.',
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
        label: 'Qu’est-ce que Nox ?',
        anchor: 'what-is-nox',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions et modèles locaux',
        anchor: 'how-it-works',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Pour qui, et pour qui pas',
        anchor: 'who-should-use',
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
            text: 'Nox est un programme en ligne de commande qui lit un dossier de projet et liste des problèmes de sécurité probables.',
          },
          {
            type: 'plain-terms',
            text: 'Vous le pointez sur votre code, il écrit un rapport et son code de sortie indique à la chaîne de build s’il a trouvé quelque chose.',
          },
        ],
        items: [
          'Réseau : selon l’éditeur, la consultation par défaut envoie noms et versions de paquets, pas le code source.',
          'Licence : Apache-2.0 ; le site indique que l’usage open source reste gratuit et que les services aux entreprises sont sur devis.',
          'Limite connue : un [ticket ouvert](https://github.com/Nox-HQ/nox/issues/1410) signale qu’un contrôle SSRF ne couvre ni Go, ni C#, ni PHP, ni Ruby.',
          'Nom d’installation : l’éditeur demande le nom complet du tap Homebrew, car la formule `nox` désigne un autre programme.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur le dépôt et le site, lus le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré Nox.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Nox',
        content: '**Décidez d’abord si une liste de dépendances peut sortir de votre réseau.**',
        items: [
          'Selon la [documentation réseau](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md), le service de consultation est actif par défaut ; `scan.intelligence.disabled: true` interroge OSV.dev directement et `--offline` bloque tout trafic sortant.',
          'Un scan normal peut aussi télécharger les images de base citées dans les Dockerfile et laisser Go récupérer des modules ; chaque cas affiche une ligne `[network]`, selon le projet.',
          'Le partage d’observations avec l’éditeur est un réglage distinct, à activer.',
          'La commande `nox attack run` envoie des attaques de test à un programme en cours d’exécution. Elle exige `--authorize` et ne doit viser que vos propres systèmes.',
        ],
      },
      overview: {
        id: 'what-is-nox',
        title: 'Qu’est-ce que Nox ?',
        content: [
          '**Nox est un analyseur statique : il lit des fichiers et n’a pas besoin d’exécuter votre programme pour le scanner.** Outre les secrets, les vulnérabilités des dépendances, les fichiers d’infrastructure et les conteneurs, le projet annonce des contrôles contre l’injection de prompts, les données sensibles dans les bases vectorielles, les agents aux droits excessifs et les serveurs MCP risqués.',
          'D’après les [mentions légales](https://nox-hq.dev/impressum), il est tenu par Felix Geelhaar, de klarlabs-studio, à Munich.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**C’est un outil de terminal ; aucun installateur de bureau n’est proposé.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Homebrew (macOS, Linux)',
            'Comment l’obtenir': '`brew install felixgeelhaar/tap/nox`',
          },
          {
            Option: 'Téléchargement de version',
            'Comment l’obtenir': '[Binaires pour macOS, Linux, Windows](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0)',
          },
          {
            Option: 'Image Docker',
            'Comment l’obtenir': '`ghcr.io/nox-hq/nox`',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[nox-hq.dev](https://nox-hq.dev)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub](https://github.com/Nox-HQ/nox)',
          },
          {
            Option: 'Mentions légales',
            'Comment l’obtenir': '[Impressum](https://nox-hq.dev/impressum)',
          },
        ],
        note: 'Nous n’avons pas trouvé de page de confidentialité distincte sur le site.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Fonctions et modèles locaux',
        content: [
          '**Les capacités ci-dessous sont décrites par le projet ; aucune n’a été testée ici.**',
        ],
        items: [
          '**Rapports.** JSON, SARIF pour les outils d’analyse, nomenclatures logicielles (CycloneDX, SPDX), HTML et inventaire des composants d’IA.',
          '**Chaînes et éditeurs.** Une GitHub Action, des hooks pre-commit et un serveur de langage pour VS Code et les éditeurs JetBrains.',
          '**Agents.** `nox serve` lance un serveur MCP limité aux chemins autorisés.',
          '**Modèle local.** `nox explain` accepte une adresse compatible OpenAI ; le README montre Ollama sur `http://localhost:11434/v1`. Les explications ne changent pas les résultats.',
          '**Plugins.** Les plugins de tri, facultatifs, citent Ollama parmi leurs fournisseurs. Avec un point d’accès cloud, celui de second avis y envoie le résultat et un extrait de code.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**L’éditeur affirme que le code source n’est jamais téléversé.** La consultation par défaut transmet l’écosystème, le nom et la version de chaque dépendance. La [documentation réseau](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md) liste les autres requêtes possibles.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Il s’agit de déclarations du projet, pas d’un audit ni d’une capture de trafic par PromptQuorum.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Pour qui, et pour qui pas',
        items: [
          '**Convient :** aux développeurs qui veulent un seul scanner pour les risques classiques et ceux de l’IA en intégration continue.',
          '**Convient :** aux équipes capables d’imposer `--offline` ou de rediriger la consultation.',
          '**À éviter :** si vous cherchez une application graphique.',
          '**À éviter :** si vous avez besoin d’une analyse certifiée ou assistée sans contacter l’éditeur.',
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
          'À choisir si',
        ],
        rows: [
          {
            Application: '[OpenQodex](/fr/power-local-llm/openqodex-review)',
            Plateformes: 'Mac, Linux',
            Licence: 'Apache-2.0',
            'À choisir si': 'vous voulez une relecture par IA du changement avant de le pousser',
          },
          {
            Application: '[PR-Agent](/fr/power-local-llm/pr-agent-review)',
            Plateformes: 'Linux',
            Licence: 'MIT',
            'À choisir si': 'vous voulez des commentaires sur les pull requests avec le modèle de votre choix',
          },
        ],
        note: 'Ces deux outils reposent sur la relecture des changements par un modèle (OpenQodex lance aussi des scanners), un autre travail que celui de Nox. Aucun n’a été comparé en pratique.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Nox est-il gratuit ?',
            a: 'Le code est sous Apache-2.0. La [page entreprise](https://nox-hq.dev/enterprise) propose des services en plus sans tarif affiché.',
          },
          {
            q: 'Un résultat vide signifie-t-il que mon code est sûr ?',
            a: 'Non. Un scanner ne trouve que ce que couvrent ses règles, et le code de sortie ne dit rien des zones non vérifiées.',
          },
          {
            q: 'Modifie-t-il mon code ?',
            a: 'Le README indique qu’il n’applique jamais de correctif automatiquement.',
          },
          {
            q: 'Pourquoi `brew install nox` installe-t-il autre chose ?',
            a: 'Selon l’éditeur, le nom court appartient à un paquet sans rapport, d’où le nom du tap.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Nox est un scanner activement développé, avec un accent peu courant sur les risques des applications d’IA et un mode hors ligne documenté. Réglez son comportement réseau avant usage et vérifiez chaque résultat.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dépôt et README](https://github.com/Nox-HQ/nox), lus le 25 décembre 2026.',
          '[Version v1.74.0](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0) du 23 décembre 2026.',
          '[Ce qui quitte la machine](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md).',
          '[Démarrage](https://nox-hq.dev/get-started), [page entreprise](https://nox-hq.dev/enterprise) et [mentions légales](https://nox-hq.dev/impressum).',
          '[Ticket ouvert 1410](https://github.com/Nox-HQ/nox/issues/1410).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[OpenQodex](/fr/power-local-llm/openqodex-review) — relecture de code par IA qui lance aussi des scanners.',
          '[PR-Agent](/fr/power-local-llm/pr-agent-review) — relecteur de pull requests open source.',
          '[Annuaire de l’IA locale](/fr/directory) — d’autres applications d’IA locale.',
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
    title: 'Noxレビュー：標準スキャンは依存関係を送信する',
    seoTitle: 'Noxレビュー：標準スキャンは依存関係を送信する',
    intro: 'Noxはコマンドラインで使うオープンソースのセキュリティスキャナーで、言語モデルを使うアプリ向けの検査も備えています。最新版は[2026年12月23日のv1.74.0](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0)で、リポジトリの最終更新は2026年12月25日です。本記事は2026年12月25日に読んだリポジトリと公式サイトに基づきます。PromptQuorumはインストールも検証もしていません。',
    metaDescription: 'NoxはAIアプリの脆弱性を調べるスキャナーですが、通常の実行では依存パッケージの一覧を開発元に送ります。オフラインにする方法とOllamaの使い方を解説します。',
    twitterDescription: 'Noxレビュー：標準スキャンが依存関係一覧を外部に送るAIアプリ向けスキャナー。止め方を解説。',
    audience: '言語モデルを使う機能を公開する開発者で、スキャナーが何を送信するのか、ローカルAIとどう組み合わせるのかを知りたい人。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Nox セキュリティスキャナー レビュー',
    targetKeywords: [
      'nox セキュリティスキャナー',
      'nox レビュー',
      'nox-hq nox',
      'nox scan offline',
      'AIアプリ 脆弱性診断',
      'MCP セキュリティ',
    ],
    current_models_mentioned: [
      'Llama 3',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Noxは、秘密情報、脆弱な依存関係、設定ミス、AIアプリ特有のリスクをソースコードから探す、Apache-2.0ライセンスの無料スキャナーです。** **標準スキャンは完全なオフラインではありません。プロジェクトは、`--offline`を付けると外部接続を行わないとしています。**',
    quickAnswerTop: {
      ja: {
        question: 'データを送らずに使えますか？',
        answer: '`nox scan . --offline`を使えば可能です。プロジェクトは外部接続が発生しないとしています。通常のスキャンは依存関係の一覧を開発元の照会サービスNOX Intelligenceに送ります。',
        bullets: [
          'リリースファイルはmacOS、Linux、Windows向けがあります。',
          'スキャン自体に言語モデルは不要です。',
          '検出結果の解説には任意でOllamaを使えます。',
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
        label: 'インストール前の確認',
        anchor: 'before-you-install',
      },
      {
        label: 'Noxとは',
        anchor: 'what-is-nox',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '機能とローカルモデル',
        anchor: 'how-it-works',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '向いている人・向かない人',
        anchor: 'who-should-use',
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
        label: '評価',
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
            text: 'Noxはプロジェクトのフォルダーを読み、考えられるセキュリティ上の問題を一覧にするコマンドラインプログラムです。',
          },
          {
            type: 'plain-terms',
            text: 'コードを指定するとレポートが出力され、終了コードで問題の有無をビルドパイプラインに伝えます。',
          },
        ],
        items: [
          '通信：開発元によれば、標準の照会で送るのはパッケージ名とバージョンで、ソースコードは送りません。',
          'ライセンス：Apache-2.0。公式サイトはオープンソース利用は無料のままで、企業向けサービスは問い合わせ制としています。',
          '既知の制限：[未解決のIssue](https://github.com/Nox-HQ/nox/issues/1410)によると、SSRFの検査の一つはGo、C#、PHP、Rubyに対応していません。',
          'インストール名：開発元によると`nox`という名前のHomebrewパッケージは別物なので、tap名を含めて指定します。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に読んだリポジトリと公式サイトに基づきます。PromptQuorumはNoxをインストール、実行、計測していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Noxをインストールする前に',
        content: '**依存関係の一覧を社外に出してよいかを先に決めてください。**',
        items: [
          '[通信に関する文書](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md)によると照会サービスは初期状態で有効です。`scan.intelligence.disabled: true`にするとOSV.devへ直接照会し、`--offline`は外部通信をすべて止めます。',
          '通常のスキャンはDockerfileに書かれたベースイメージの取得や、Goの不足モジュール取得を行うこともあります。プロジェクトは、その都度`[network]`行が表示されるとしています。',
          '開発元への観測データ提供は、別途有効にする必要がある設定です。',
          '`nox attack run`は稼働中のプログラムにテスト攻撃を送ります。`--authorize`が必須で、対象は自分の管理下のシステムに限ってください。',
        ],
      },
      overview: {
        id: 'what-is-nox',
        title: 'Noxとは',
        content: [
          '**Noxは静的解析ツールで、ファイルを読むだけなのでスキャンにプログラムの実行は不要です。** 秘密情報、依存関係の脆弱性、インフラ定義、コンテナに加え、プロンプトインジェクション、ベクトルストアに入る機密データ、権限の多すぎるエージェント、危険なMCPサーバー設定の検査を挙げています。',
          '[法的表示](https://nox-hq.dev/impressum)によると、運営者はミュンヘンのklarlabs-studioのFelix Geelhaar氏です。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**ターミナル用のツールで、デスクトップ版インストーラーはありません。**',
        ],
        columns: [
          '方法',
          '入手先',
        ],
        rows: [
          {
            '方法': 'Homebrew（macOS、Linux）',
            '入手先': '`brew install felixgeelhaar/tap/nox`',
          },
          {
            '方法': 'リリースのダウンロード',
            '入手先': '[macOS・Linux・Windows向けバイナリ](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0)',
          },
          {
            '方法': 'Dockerイメージ',
            '入手先': '`ghcr.io/nox-hq/nox`',
          },
          {
            '方法': '公式サイト',
            '入手先': '[nox-hq.dev](https://nox-hq.dev)',
          },
          {
            '方法': 'ソースコード',
            '入手先': '[GitHub](https://github.com/Nox-HQ/nox)',
          },
          {
            '方法': '法的表示',
            '入手先': '[Impressum](https://nox-hq.dev/impressum)',
          },
        ],
        note: '公式サイトに独立したプライバシーポリシーのページは見つかりませんでした。',
      },
      howItWorks: {
        id: 'how-it-works',
        title: '機能とローカルモデル',
        content: [
          '**以下の機能はプロジェクト自身の説明で、ここでは検証していません。**',
        ],
        items: [
          '**レポート。** JSON、コードスキャン向けのSARIF、ソフトウェア部品表（CycloneDX、SPDX）、HTML、AIコンポーネントの一覧。',
          '**連携。** GitHub Action、pre-commitフック、VS CodeとJetBrains向けの言語サーバー。',
          '**エージェント。** `nox serve`は許可したパスに限定したMCPサーバーを起動します。',
          '**ローカルモデル。** `nox explain`はOpenAI互換のアドレスを受け付け、READMEは`http://localhost:11434/v1`のOllamaを例示しています。解説はスキャン結果を変えません。',
          '**プラグイン。** 任意のトリアージ用プラグインは提供元にOllamaを含みます。クラウドのエンドポイントを指定すると、セカンドオピニオン用プラグインは検出内容とコード片をそこへ送ります。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**開発元はソースコードをアップロードしないとしています。** 標準の照会では各依存関係のエコシステム、名称、バージョンを送ります。ほかの通信は[通信に関する文書](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md)に記載されています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはプロジェクトの説明であり、PromptQuorumによる監査や通信の確認結果ではありません。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: '向いている人・向かない人',
        items: [
          '**向いている：** 従来型のリスクとAI特有のリスクを一つのスキャナーでCIに組み込みたい開発者。',
          '**向いている：** `--offline`を徹底できる、または照会先を切り替えられるチーム。',
          '**向かない：** グラフィカルなアプリが欲しい人。',
          '**向かない：** 開発元に相談せずに、認証済みやサポート付きの診断を必要とする案件。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          'ライセンス',
          '向いている場合',
        ],
        rows: [
          {
            'アプリ': '[OpenQodex](/ja/power-local-llm/openqodex-review)',
            '対応環境': 'Mac, Linux',
            'ライセンス': 'Apache-2.0',
            '向いている場合': 'プッシュ前に変更内容をAIにレビューさせたい場合',
          },
          {
            'アプリ': '[PR-Agent](/ja/power-local-llm/pr-agent-review)',
            '対応環境': 'Linux',
            'ライセンス': 'MIT',
            '向いている場合': '選んだモデルでプルリクエストにレビューコメントを付けたい場合',
          },
        ],
        note: 'どちらもモデルによる変更差分のレビューが中心で（OpenQodexはスキャナーも実行します）、Noxとは役割が異なります。実機での比較はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Noxは無料ですか？',
            a: 'コードはApache-2.0です。[企業向けページ](https://nox-hq.dev/enterprise)には価格の記載がない追加サービスがあります。',
          },
          {
            q: '何も検出されなければ安全ですか？',
            a: 'いいえ。ルールの範囲しか見つけられず、終了コードは未検査の部分については何も示しません。',
          },
          {
            q: 'コードを書き換えますか？',
            a: 'READMEは自動で修正を適用することはないとしています。',
          },
          {
            q: '`brew install nox`で別のものが入るのはなぜですか？',
            a: '開発元によると短い名前は無関係のパッケージのもので、tap名の指定が必要です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '評価',
        content: 'Noxは活発に開発されているスキャナーで、AIアプリのリスクに重点を置き、オフライン指定も文書化されています。使う前に通信の扱いを決め、検出結果は必ず確認してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[リポジトリとREADME](https://github.com/Nox-HQ/nox)（2026年12月25日に確認）',
          '[リリースv1.74.0](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0)（2026年12月23日付）',
          '[端末から送られる情報](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md)',
          '[導入手順](https://nox-hq.dev/get-started)、[企業向けページ](https://nox-hq.dev/enterprise)、[法的表示](https://nox-hq.dev/impressum)',
          '[未解決のIssue 1410](https://github.com/Nox-HQ/nox/issues/1410)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[OpenQodex](/ja/power-local-llm/openqodex-review) — スキャナーも実行するAIコードレビュー。',
          '[PR-Agent](/ja/power-local-llm/pr-agent-review) — オープンソースのプルリクエストレビュアー。',
          '[ローカルAIディレクトリ](/ja/directory) — ほかのローカルAIアプリ。',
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
    title: 'Nox 评测：默认扫描会把依赖清单发送到在线服务',
    seoTitle: 'Nox 评测：默认扫描会把依赖清单发送到在线服务',
    intro: 'Nox 是一款开源的命令行安全扫描器，并为使用语言模型的应用提供额外检查。最新版本是[2026年12月23日发布的 v1.74.0](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0)，仓库最后更新于 2026年12月25日。本文依据 2026年12月25日查阅的代码仓库和官网撰写；PromptQuorum 未安装也未测试过它。',
    metaDescription: 'Nox 扫描 AI 应用的安全隐患，但普通扫描会把依赖包清单发给开发者的查询服务。本文说明如何完全离线运行，以及它如何配合 Ollama 使用。',
    twitterDescription: 'Nox 评测：面向 AI 应用的扫描器，默认扫描会把依赖清单发到网上。附关闭方法。',
    audience: '发布语言模型功能、想弄清扫描器会向网络发送什么以及如何配合本地 AI 的开发者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Nox 安全扫描器评测',
    targetKeywords: [
      'nox 安全扫描器',
      'nox 评测',
      'nox-hq nox',
      'nox scan offline',
      'AI 应用安全扫描',
      'MCP 安全扫描',
    ],
    current_models_mentioned: [
      'Llama 3',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Nox 是一款 Apache-2.0 许可的免费扫描器，检查源代码中的密钥、有漏洞的依赖、配置错误以及 AI 应用特有的风险。** **默认扫描并非完全离线：项目称加上 `--offline` 后不会有任何外联。**',
    quickAnswerTop: {
      zh: {
        question: 'Nox 能在不发送数据的情况下使用吗？',
        answer: '可以，使用 `nox scan . --offline`，项目称此时不会有任何外联。普通扫描会把依赖清单发给开发者的查询服务 NOX Intelligence。',
        bullets: [
          '发布文件覆盖 macOS、Linux 和 Windows。',
          '扫描本身不需要语言模型。',
          '可选用 Ollama 来解释扫描结果。',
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
        label: 'Nox 是什么？',
        anchor: 'what-is-nox',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '功能与本地模型',
        anchor: 'how-it-works',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合谁，不适合谁',
        anchor: 'who-should-use',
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
            text: 'Nox 是一个读取项目文件夹并列出潜在安全问题的命令行程序。',
          },
          {
            type: 'plain-terms',
            text: '把它指向你的代码，它生成报告，并用退出码告诉构建流水线是否发现了问题。',
          },
        ],
        items: [
          '网络：据开发者说明，默认查询发送的是包名和版本，不是源代码。',
          '许可证：Apache-2.0；官网称开源使用保持免费，企业服务需询价。',
          '已知缺口：一个[未关闭的 Issue](https://github.com/Nox-HQ/nox/issues/1410) 指出某项 SSRF 检查不覆盖 Go、C#、PHP 和 Ruby。',
          '安装名称：开发者提示请使用完整的 Homebrew tap 名称，单独的 `nox` 公式是另一个程序。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026年12月25日查阅的仓库和官网。PromptQuorum 未安装、运行或测量过 Nox。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Nox 之前',
        content: '**先决定依赖清单是否允许离开你的网络。**',
        items: [
          '根据[网络说明文档](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md)，查询服务默认开启；`scan.intelligence.disabled: true` 会改为直接查询 OSV.dev，`--offline` 则阻止一切外联。',
          '普通扫描还可能拉取 Dockerfile 中指定的基础镜像，或让 Go 下载缺失模块；项目称每一项都会打印一行 `[network]`。',
          '向开发者分享观测数据是单独的、需要主动开启的设置。',
          '`nox attack run` 会向正在运行的程序发送测试攻击。它要求 `--authorize`，只应针对你自己的系统。',
        ],
      },
      overview: {
        id: 'what-is-nox',
        title: 'Nox 是什么？',
        content: [
          '**Nox 是静态分析工具：只读取文件，扫描时无需运行你的程序。** 除密钥、依赖漏洞、基础设施文件和容器外，项目还列出了针对提示注入、进入向量库的敏感数据、权限过大的智能体以及有风险的 MCP 服务器配置的检查。',
          '根据[法律声明](https://nox-hq.dev/impressum)，运营者是慕尼黑 klarlabs-studio 的 Felix Geelhaar。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**这是终端工具，不提供桌面安装程序。**',
        ],
        columns: [
          '方式',
          '如何获取',
        ],
        rows: [
          {
            '方式': 'Homebrew（macOS、Linux）',
            '如何获取': '`brew install felixgeelhaar/tap/nox`',
          },
          {
            '方式': '下载发布版本',
            '如何获取': '[macOS、Linux、Windows 二进制](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0)',
          },
          {
            '方式': 'Docker 镜像',
            '如何获取': '`ghcr.io/nox-hq/nox`',
          },
          {
            '方式': '官网',
            '如何获取': '[nox-hq.dev](https://nox-hq.dev)',
          },
          {
            '方式': '源代码',
            '如何获取': '[GitHub](https://github.com/Nox-HQ/nox)',
          },
          {
            '方式': '法律声明',
            '如何获取': '[Impressum](https://nox-hq.dev/impressum)',
          },
        ],
        note: '我们未在官网找到单独的隐私政策页面。',
      },
      howItWorks: {
        id: 'how-it-works',
        title: '功能与本地模型',
        content: [
          '**以下功能均为项目自身的描述，本文未做测试。**',
        ],
        items: [
          '**报告。** JSON、供代码扫描工具使用的 SARIF、软件物料清单（CycloneDX、SPDX）、HTML 以及 AI 组件清单。',
          '**集成。** GitHub Action、pre-commit 钩子，以及面向 VS Code 和 JetBrains 编辑器的语言服务器。',
          '**智能体。** `nox serve` 启动仅限于允许路径的 MCP 服务器。',
          '**本地模型。** `nox explain` 接受兼容 OpenAI 的地址，README 以 `http://localhost:11434/v1` 上的 Ollama 为例。解释不会改变扫描结果。',
          '**插件。** 可选的分诊插件把 Ollama 列在支持的提供方中。如果指向云端接口，二次判断插件会把发现内容和代码片段发送过去。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**开发者称源代码从不上传。** 默认查询会传输每个依赖的生态系统、名称和版本。其他可能的请求见[网络说明文档](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md)。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上是项目方的说法，并非 PromptQuorum 的审计或抓包结果。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: '适合谁，不适合谁',
        items: [
          '**适合：** 希望在持续集成中用一个扫描器同时覆盖传统风险和 AI 风险的开发者。',
          '**适合：** 能强制使用 `--offline` 或改换查询来源的团队。',
          '**不适合：** 想要图形界面应用的人。',
          '**不适合：** 不事先联系开发者却需要认证或带支持服务的扫描的项目。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '许可证',
          '适用情况',
        ],
        rows: [
          {
            '应用': '[OpenQodex](/zh/power-local-llm/openqodex-review)',
            '平台': 'Mac, Linux',
            '许可证': 'Apache-2.0',
            '适用情况': '希望在推送前让 AI 审查改动',
          },
          {
            '应用': '[PR-Agent](/zh/power-local-llm/pr-agent-review)',
            '平台': 'Linux',
            '许可证': 'MIT',
            '适用情况': '希望用自选模型在拉取请求上留下审查意见',
          },
        ],
        note: '这两款以模型审查代码改动为核心（OpenQodex 也会运行扫描器），与 Nox 的用途不同。均未实际对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Nox 免费吗？',
            a: '代码采用 Apache-2.0。[企业页面](https://nox-hq.dev/enterprise)提供未标价的附加服务。',
          },
          {
            q: '结果为空就代表代码安全吗？',
            a: '不是。扫描器只能发现规则覆盖的问题，退出码也不说明未检查的部分。',
          },
          {
            q: '它会改我的代码吗？',
            a: 'README 称它从不自动应用修复。',
          },
          {
            q: '为什么 `brew install nox` 装到的是别的东西？',
            a: '开发者说明短名称属于一个无关的软件包，因此需要写 tap 名称。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Nox 是一款活跃开发中的扫描器，重点关注 AI 应用风险这一少见方向，并提供有文档说明的离线开关。首次使用前先确定网络行为，并逐条核实结果。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[仓库与 README](https://github.com/Nox-HQ/nox)，2026年12月25日查阅。',
          '[版本 v1.74.0](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0)，发布于 2026年12月23日。',
          '[哪些数据会离开本机](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md)。',
          '[入门页面](https://nox-hq.dev/get-started)、[企业页面](https://nox-hq.dev/enterprise)和[法律声明](https://nox-hq.dev/impressum)。',
          '[未关闭的 Issue 1410](https://github.com/Nox-HQ/nox/issues/1410)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[OpenQodex](/zh/power-local-llm/openqodex-review) — 同时运行扫描器的 AI 代码审查。',
          '[PR-Agent](/zh/power-local-llm/pr-agent-review) — 开源的拉取请求审查工具。',
          '[本地 AI 目录](/zh/directory) — 更多本地 AI 应用。',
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
    title: 'Nox: por padrão a varredura envia suas dependências',
    seoTitle: 'Nox: por padrão a varredura envia suas dependências',
    intro: 'O Nox é um scanner de segurança de código aberto para linha de comando, com verificações extras para aplicativos que usam modelos de linguagem. A versão mais recente é a [v1.74.0 de 23 de dezembro de 2026](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0) e o repositório foi atualizado pela última vez em 25 de dezembro de 2026. Esta análise se baseia no repositório e no site, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou a ferramenta.',
    metaDescription: 'O Nox procura falhas em apps de IA, mas uma varredura normal envia sua lista de dependências ao autor. Veja como deixar offline e usar com o Ollama.',
    twitterDescription: 'Análise do Nox: um scanner para apps de IA cuja varredura padrão envia as dependências para a internet. Veja como desligar.',
    audience: 'Desenvolvedores que entregam recursos baseados em modelos de linguagem e querem saber o que um scanner envia pela rede e como ele funciona com IA local.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do scanner de segurança Nox',
    targetKeywords: [
      'nox scanner de segurança',
      'nox análise',
      'nox-hq nox',
      'nox scan offline',
      'scanner segurança aplicativo ia',
      'scanner segurança mcp',
    ],
    current_models_mentioned: [
      'Llama 3',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Nox é um scanner gratuito sob Apache-2.0 que procura no código segredos, dependências vulneráveis, erros de configuração e riscos próprios de aplicativos de IA.** **A varredura padrão não é totalmente offline: segundo o projeto, `--offline` impede qualquer conexão de saída.**',
    quickAnswerTop: {
      pt: {
        question: 'Dá para usar o Nox sem enviar dados?',
        answer: 'Sim, com `nox scan . --offline`, que segundo o projeto não abre conexões de saída. Uma varredura simples envia a lista de dependências ao NOX Intelligence, o serviço de consulta do autor.',
        bullets: [
          'Há arquivos de versão para macOS, Linux e Windows.',
          'A varredura em si não precisa de modelo de linguagem.',
          'O Ollama pode ser usado, opcionalmente, para explicar os achados.',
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
        label: 'O que é o Nox?',
        anchor: 'what-is-nox',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos e modelos locais',
        anchor: 'how-it-works',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem serve e para quem não',
        anchor: 'who-should-use',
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
            text: 'O Nox é um programa de terminal que lê a pasta de um projeto e lista prováveis problemas de segurança.',
          },
          {
            type: 'plain-terms',
            text: 'Você aponta para o seu código, ele gera um relatório e o código de saída informa ao pipeline de build se encontrou algo.',
          },
        ],
        items: [
          'Rede: segundo o autor, a consulta padrão envia nomes e versões de pacotes, não o código-fonte.',
          'Licença: Apache-2.0; o site diz que o uso de código aberto continua gratuito e os serviços corporativos são sob consulta.',
          'Limite conhecido: uma [issue aberta](https://github.com/Nox-HQ/nox/issues/1410) informa que uma verificação de SSRF não cobre Go, C#, PHP nem Ruby.',
          'Nome de instalação: o autor orienta usar o nome completo do tap do Homebrew, pois a fórmula `nox` é outro programa.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base no repositório e no site, lidos em 25 de dezembro de 2026. O PromptQuorum não instalou, executou nem mediu o Nox.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Nox',
        content: '**Decida primeiro se uma lista de dependências pode sair da sua rede.**',
        items: [
          'Segundo a [documentação de rede](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md), o serviço de consulta vem ligado; `scan.intelligence.disabled: true` consulta o OSV.dev diretamente, e `--offline` bloqueia todo o tráfego de saída.',
          'Uma varredura normal também pode baixar imagens base citadas em Dockerfiles e deixar o Go buscar módulos; segundo o projeto, cada caso imprime uma linha `[network]`.',
          'Compartilhar observações com o autor é uma opção separada, que precisa ser ativada.',
          'O comando `nox attack run` envia ataques de teste a um programa em execução. Ele exige `--authorize` e só deve mirar sistemas seus.',
        ],
      },
      overview: {
        id: 'what-is-nox',
        title: 'O que é o Nox?',
        content: [
          '**O Nox é um analisador estático: lê arquivos e não precisa executar seu programa para varrê-lo.** Além de segredos, vulnerabilidades em dependências, arquivos de infraestrutura e contêineres, o projeto lista verificações de injeção de prompt, dados sensíveis em bancos vetoriais, agentes com permissões demais e servidores MCP arriscados.',
          'Segundo o [aviso legal](https://nox-hq.dev/impressum), o responsável é Felix Geelhaar, da klarlabs-studio, em Munique.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**É uma ferramenta de terminal; não há instalador para desktop.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Homebrew (macOS, Linux)',
            'Como obter': '`brew install felixgeelhaar/tap/nox`',
          },
          {
            'Opção': 'Download da versão',
            'Como obter': '[Binários para macOS, Linux, Windows](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0)',
          },
          {
            'Opção': 'Imagem Docker',
            'Como obter': '`ghcr.io/nox-hq/nox`',
          },
          {
            'Opção': 'Site',
            'Como obter': '[nox-hq.dev](https://nox-hq.dev)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub](https://github.com/Nox-HQ/nox)',
          },
          {
            'Opção': 'Aviso legal',
            'Como obter': '[Impressum](https://nox-hq.dev/impressum)',
          },
        ],
        note: 'Não encontramos no site uma página de privacidade separada.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Recursos e modelos locais',
        content: [
          '**Os recursos abaixo são descritos pelo próprio projeto; nenhum foi testado aqui.**',
        ],
        items: [
          '**Relatórios.** JSON, SARIF para ferramentas de análise, listas de materiais de software (CycloneDX, SPDX), HTML e um inventário de componentes de IA.',
          '**Integrações.** Uma GitHub Action, hooks de pre-commit e um servidor de linguagem para VS Code e editores da JetBrains.',
          '**Agentes.** `nox serve` inicia um servidor MCP limitado aos caminhos permitidos.',
          '**Modelo local.** `nox explain` aceita um endereço compatível com OpenAI; o README mostra o Ollama em `http://localhost:11434/v1`. As explicações não mudam os resultados.',
          '**Plugins.** Os plugins opcionais de triagem citam o Ollama entre os provedores. Com um endpoint na nuvem, o de segunda opinião envia para lá o achado e um trecho de código.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**O autor afirma que o código-fonte nunca é enviado.** A consulta padrão transmite ecossistema, nome e versão de cada dependência. A [documentação de rede](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md) lista o que mais pode ser requisitado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do projeto, não resultado de auditoria nem de captura de tráfego do PromptQuorum.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Para quem serve e para quem não',
        items: [
          '**Serve:** para desenvolvedores que querem um só scanner para riscos clássicos e de IA na integração contínua.',
          '**Serve:** para equipes que possam exigir `--offline` ou redirecionar a consulta.',
          '**Não serve:** para quem quer um aplicativo gráfico.',
          '**Não serve:** para quem precisa de análise certificada ou com suporte sem falar antes com o autor.',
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
          'Escolha quando',
        ],
        rows: [
          {
            App: '[OpenQodex](/pt/power-local-llm/openqodex-review)',
            Plataformas: 'Mac, Linux',
            'Licença': 'Apache-2.0',
            'Escolha quando': 'você quer uma revisão por IA da mudança antes do push',
          },
          {
            App: '[PR-Agent](/pt/power-local-llm/pr-agent-review)',
            Plataformas: 'Linux',
            'Licença': 'MIT',
            'Escolha quando': 'você quer comentários em pull requests com o modelo que escolher',
          },
        ],
        note: 'Os dois giram em torno de um modelo revisando mudanças de código (o OpenQodex também roda scanners), um trabalho diferente do Nox. Nenhum foi comparado na prática.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Nox é gratuito?',
            a: 'O código é Apache-2.0. A [página corporativa](https://nox-hq.dev/enterprise) oferece serviços extras sem preço publicado.',
          },
          {
            q: 'Um resultado vazio significa que meu código está seguro?',
            a: 'Não. Um scanner só acha o que suas regras cobrem, e o código de saída nada diz sobre o que não foi verificado.',
          },
          {
            q: 'Ele altera meu código?',
            a: 'O README diz que nunca aplica correções automaticamente.',
          },
          {
            q: 'Por que `brew install nox` instala outra coisa?',
            a: 'Segundo o autor, o nome curto pertence a um pacote sem relação, por isso é preciso o nome do tap.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Nox é um scanner em desenvolvimento ativo, com foco incomum em riscos de aplicativos de IA e uma opção offline documentada. Defina o comportamento de rede antes de usar e confira cada achado.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Repositório e README](https://github.com/Nox-HQ/nox), lidos em 25 de dezembro de 2026.',
          '[Versão v1.74.0](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0), de 23 de dezembro de 2026.',
          '[O que sai da máquina](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md).',
          '[Primeiros passos](https://nox-hq.dev/get-started), [página corporativa](https://nox-hq.dev/enterprise) e [aviso legal](https://nox-hq.dev/impressum).',
          '[Issue aberta 1410](https://github.com/Nox-HQ/nox/issues/1410).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[OpenQodex](/pt/power-local-llm/openqodex-review) — revisão de código por IA que também roda scanners.',
          '[PR-Agent](/pt/power-local-llm/pr-agent-review) — revisor de pull requests de código aberto.',
          '[Diretório de IA local](/pt/directory) — mais aplicativos de IA local.',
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
    title: 'مراجعة Nox: الفحص الافتراضي يرسل قائمة الاعتماديات',
    seoTitle: 'مراجعة Nox: الفحص الافتراضي يرسل قائمة الاعتماديات',
    intro: 'Nox أداة مفتوحة المصدر لفحص الأمان من سطر الأوامر، مع فحوص إضافية للتطبيقات التي تستخدم النماذج اللغوية. أحدث إصدار هو [v1.74.0 بتاريخ 23 ديسمبر 2026](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0)، وآخر تحديث للمستودع كان في 25 ديسمبر 2026. تستند هذه المراجعة إلى المستودع والموقع كما قرئا في 25 ديسمبر 2026، ولم يثبّت PromptQuorum الأداة ولم يختبرها.',
    metaDescription: 'يفحص Nox ثغرات تطبيقات الذكاء الاصطناعي، لكن الفحص العادي يرسل قائمة اعتمادياتك إلى المطوّر. كيف تشغّله دون اتصال وكيف يعمل مع Ollama.',
    twitterDescription: 'مراجعة Nox: أداة فحص لتطبيقات الذكاء الاصطناعي يرسل فحصها الافتراضي قائمة الاعتماديات عبر الإنترنت. وكيف توقف ذلك.',
    audience: 'المطوّرون الذين يطلقون ميزات مبنية على النماذج اللغوية ويريدون معرفة ما ترسله أداة الفحص عبر الشبكة وكيف تعمل مع الذكاء الاصطناعي المحلي.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة أداة الفحص الأمني Nox',
    targetKeywords: [
      'أداة فحص أمني Nox',
      'مراجعة Nox',
      'nox-hq nox',
      'nox scan offline',
      'فحص أمان تطبيقات الذكاء الاصطناعي',
      'فحص أمان MCP',
    ],
    current_models_mentioned: [
      'Llama 3',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Nox أداة فحص مجانية برخصة Apache-2.0 تبحث في الشيفرة عن المفاتيح السرية والاعتماديات المعرّضة للثغرات وأخطاء الإعداد والمخاطر الخاصة بتطبيقات الذكاء الاصطناعي.** **الفحص الافتراضي ليس معزولاً تماماً عن الشبكة: ويقول المشروع إن `--offline` يمنع كل اتصال صادر.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Nox دون إرسال بيانات؟',
        answer: 'نعم، باستخدام `nox scan . --offline`، ويقول المشروع إنه لا يفتح حينها أي اتصال صادر. أما الفحص العادي فيرسل قائمة الاعتماديات إلى NOX Intelligence، خدمة الاستعلام التابعة للمطوّر.',
        bullets: [
          'تتوفر ملفات الإصدار لأنظمة macOS وLinux وWindows.',
          'الفحص نفسه لا يحتاج إلى نموذج لغوي.',
          'يمكن استخدام Ollama اختيارياً لشرح النتائج.',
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
        label: 'ما هو Nox؟',
        anchor: 'what-is-nox',
      },
      {
        label: 'طرق الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'الميزات والنماذج المحلية',
        anchor: 'how-it-works',
      },
      {
        label: 'مسار البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'لمن يناسب ولمن لا يناسب',
        anchor: 'who-should-use',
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
        label: 'الحكم',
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
            text: 'Nox برنامج سطر أوامر يقرأ مجلد المشروع ويسرد المشكلات الأمنية المحتملة.',
          },
          {
            type: 'plain-terms',
            text: 'توجّهه إلى شيفرتك فيكتب تقريراً، ويخبر رمز الخروج خط البناء إن وُجد شيء.',
          },
        ],
        items: [
          'الشبكة: بحسب المطوّر، يرسل الاستعلام الافتراضي أسماء الحزم وإصداراتها لا الشيفرة المصدرية.',
          'الرخصة: Apache-2.0؛ ويقول الموقع إن الاستخدام مفتوح المصدر يبقى مجانياً وخدمات المؤسسات بالطلب.',
          'قصور معروف: تذكر [مسألة مفتوحة](https://github.com/Nox-HQ/nox/issues/1410) أن أحد فحوص SSRF لا يشمل Go وC# وPHP وRuby.',
          'اسم التثبيت: يوصي المطوّر باستخدام اسم tap الكامل في Homebrew لأن الحزمة المسماة `nox` برنامج مختلف.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'بالاستناد إلى المستودع والموقع كما قرئا في 25 ديسمبر 2026. لم يثبّت PromptQuorum أداة Nox ولم يشغّلها ولم يقس أداءها.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Nox',
        content: '**قرّر أولاً هل يجوز أن تغادر قائمة الاعتماديات شبكتك.**',
        items: [
          'بحسب [توثيق الشبكة](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md)، خدمة الاستعلام مفعّلة افتراضياً؛ والإعداد `scan.intelligence.disabled: true` يستعلم من OSV.dev مباشرة، و`--offline` يمنع كل اتصال صادر.',
          'قد يسحب الفحص العادي أيضاً الصور الأساسية المذكورة في ملفات Dockerfile أو يترك Go يجلب الوحدات الناقصة، ويقول المشروع إن كل حالة تطبع سطر `[network]`.',
          'مشاركة الملاحظات مع المطوّر إعداد منفصل يجب تفعيله يدوياً.',
          'الأمر `nox attack run` يرسل هجمات اختبارية إلى برنامج قيد التشغيل. يتطلب `--authorize` ولا ينبغي توجيهه إلا إلى أنظمتك.',
        ],
      },
      overview: {
        id: 'what-is-nox',
        title: 'ما هو Nox؟',
        content: [
          '**Nox محلّل ساكن: يقرأ الملفات ولا يحتاج إلى تشغيل برنامجك ليفحصه.** إلى جانب المفاتيح السرية وثغرات الاعتماديات وملفات البنية التحتية والحاويات، يذكر المشروع فحوصاً لحقن المطالبات والبيانات الحساسة الداخلة إلى مخازن المتجهات والوكلاء ذوي الصلاحيات الزائدة وإعدادات خوادم MCP الخطرة.',
          'وبحسب [الإشعار القانوني](https://nox-hq.dev/impressum) يديره Felix Geelhaar من klarlabs-studio في ميونخ.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول عليه',
        content: [
          '**هي أداة طرفية، ولا يتوفر مثبّت لسطح المكتب.**',
        ],
        columns: [
          'الطريقة',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الطريقة': 'Homebrew (macOS وLinux)',
            'كيفية الحصول عليه': '`brew install felixgeelhaar/tap/nox`',
          },
          {
            'الطريقة': 'تنزيل الإصدار',
            'كيفية الحصول عليه': '[ملفات تنفيذية لأنظمة macOS وLinux وWindows](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0)',
          },
          {
            'الطريقة': 'صورة Docker',
            'كيفية الحصول عليه': '`ghcr.io/nox-hq/nox`',
          },
          {
            'الطريقة': 'الموقع',
            'كيفية الحصول عليه': '[nox-hq.dev](https://nox-hq.dev)',
          },
          {
            'الطريقة': 'الشيفرة المصدرية',
            'كيفية الحصول عليه': '[GitHub](https://github.com/Nox-HQ/nox)',
          },
          {
            'الطريقة': 'الإشعار القانوني',
            'كيفية الحصول عليه': '[Impressum](https://nox-hq.dev/impressum)',
          },
        ],
        note: 'لم نجد في الموقع صفحة مستقلة لسياسة الخصوصية.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'الميزات والنماذج المحلية',
        content: [
          '**القدرات التالية هي وصف المشروع نفسه، ولم يُختبر أي منها هنا.**',
        ],
        items: [
          '**التقارير.** JSON وSARIF لأدوات فحص الشيفرة وقوائم مكوّنات البرمجيات (CycloneDX وSPDX) وHTML وجرد لمكوّنات الذكاء الاصطناعي.',
          '**التكامل.** إجراء GitHub Action وخطافات pre-commit وخادم لغة لمحرر VS Code ومحررات JetBrains.',
          '**الوكلاء.** يشغّل `nox serve` خادم MCP مقصوراً على المسارات التي تسمح بها.',
          '**النموذج المحلي.** يقبل `nox explain` عنواناً متوافقاً مع OpenAI، ويعرض ملف README مثال Ollama على `http://localhost:11434/v1`. الشروح لا تغيّر نتائج الفحص.',
          '**الإضافات.** تذكر إضافات الفرز الاختيارية Ollama ضمن المزوّدين. ومع نقطة اتصال سحابية ترسل إضافة الرأي الثاني النتيجة ومقطعاً من الشيفرة إليها.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'مسار البيانات والخصوصية',
        content: [
          '**يقول المطوّر إن الشيفرة المصدرية لا تُرفع أبداً.** ينقل الاستعلام الافتراضي منظومة كل اعتمادية واسمها وإصدارها. ويسرد [توثيق الشبكة](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md) ما قد يُطلب غير ذلك.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المشروع، وليست نتيجة تدقيق أو رصد لحركة الشبكة من PromptQuorum.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'لمن يناسب ولمن لا يناسب',
        items: [
          '**يناسب:** المطوّرين الذين يريدون أداة واحدة للمخاطر التقليدية ومخاطر الذكاء الاصطناعي في خط البناء.',
          '**يناسب:** الفرق القادرة على فرض `--offline` أو توجيه الاستعلام إلى جهة أخرى.',
          '**لا يناسب:** من يريد تطبيقاً بواجهة رسومية.',
          '**لا يناسب:** من يحتاج إلى فحص معتمد أو مدعوم دون مخاطبة المطوّر أولاً.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'الترخيص',
          'اختره إذا',
        ],
        rows: [
          {
            'التطبيق': '[OpenQodex](/ar/power-local-llm/openqodex-review)',
            'المنصات': 'Mac, Linux',
            'الترخيص': 'Apache-2.0',
            'اختره إذا': 'تريد مراجعة بالذكاء الاصطناعي للتغيير قبل دفعه',
          },
          {
            'التطبيق': '[PR-Agent](/ar/power-local-llm/pr-agent-review)',
            'المنصات': 'Linux',
            'الترخيص': 'MIT',
            'اختره إذا': 'تريد تعليقات مراجعة على طلبات الدمج بنموذج تختاره',
          },
        ],
        note: 'كلتاهما تتمحور حول مراجعة نموذج لتغييرات الشيفرة (وتشغّل OpenQodex أدوات فحص أيضاً)، وهي مهمة تختلف عن مهمة Nox. لم تُقارَن أي منها عملياً.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Nox مجاني؟',
            a: 'الشيفرة برخصة Apache-2.0. وتعرض [صفحة المؤسسات](https://nox-hq.dev/enterprise) خدمات إضافية دون أسعار معلنة.',
          },
          {
            q: 'هل تعني النتيجة الخالية أن شيفرتي آمنة؟',
            a: 'لا. لا تكتشف الأداة إلا ما تغطيه قواعدها، ولا يقول رمز الخروج شيئاً عما لم تفحصه.',
          },
          {
            q: 'هل تعدّل شيفرتي؟',
            a: 'يقول ملف README إنها لا تطبّق الإصلاحات تلقائياً أبداً.',
          },
          {
            q: 'لماذا يثبّت `brew install nox` شيئاً آخر؟',
            a: 'يوضّح المطوّر أن الاسم القصير يخص حزمة لا علاقة لها، لذا يلزم اسم tap.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'Nox أداة فحص يجري تطويرها بنشاط، بتركيز غير شائع على مخاطر تطبيقات الذكاء الاصطناعي ومفتاح موثّق للعمل دون اتصال. اضبط سلوكها على الشبكة قبل أول استخدام وتحقّق من النتائج.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[المستودع وملف README](https://github.com/Nox-HQ/nox)، قرئا في 25 ديسمبر 2026.',
          '[الإصدار v1.74.0](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0) بتاريخ 23 ديسمبر 2026.',
          '[ما الذي يغادر الجهاز](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md).',
          '[البدء](https://nox-hq.dev/get-started) و[صفحة المؤسسات](https://nox-hq.dev/enterprise) و[الإشعار القانوني](https://nox-hq.dev/impressum).',
          '[المسألة المفتوحة 1410](https://github.com/Nox-HQ/nox/issues/1410).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[OpenQodex](/ar/power-local-llm/openqodex-review) — مراجعة شيفرة بالذكاء الاصطناعي تشغّل أدوات فحص أيضاً.',
          '[PR-Agent](/ar/power-local-llm/pr-agent-review) — مراجع طلبات دمج مفتوح المصدر.',
          '[دليل الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من تطبيقات الذكاء الاصطناعي المحلي.',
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
    title: 'Nox 리뷰: 기본 스캔은 의존성 목록을 외부로 보냅니다',
    seoTitle: 'Nox 리뷰: 기본 스캔은 의존성 목록을 외부로 보냅니다',
    intro: 'Nox는 명령줄에서 쓰는 오픈소스 보안 스캐너로, 언어 모델을 사용하는 앱을 위한 검사도 제공합니다. 최신 버전은 [2026년 12월 23일의 v1.74.0](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0)이며 저장소는 2026년 12월 25일에 마지막으로 업데이트되었습니다. 이 글은 2026년 12월 25일에 읽은 저장소와 웹사이트를 바탕으로 하며, PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Nox는 AI 앱의 보안 결함을 검사하지만, 일반 스캔은 의존성 목록을 개발사의 조회 서비스로 보냅니다. 완전 오프라인 실행법과 Ollama 연동을 정리했습니다.',
    twitterDescription: 'Nox 리뷰: 기본 스캔이 의존성 목록을 온라인으로 보내는 AI 앱용 스캐너. 끄는 방법을 안내합니다.',
    audience: '언어 모델 기반 기능을 배포하며 스캐너가 네트워크로 무엇을 보내는지, 로컬 AI와 어떻게 함께 쓰는지 알고 싶은 개발자.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Nox 보안 스캐너 리뷰',
    targetKeywords: [
      'nox 보안 스캐너',
      'nox 리뷰',
      'nox-hq nox',
      'nox scan offline',
      'AI 앱 보안 검사',
      'MCP 보안 스캐너',
    ],
    current_models_mentioned: [
      'Llama 3',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Nox는 소스 코드에서 비밀 키, 취약한 의존성, 설정 오류, AI 앱 특유의 위험을 찾는 Apache-2.0 무료 스캐너입니다.** **기본 스캔은 완전한 오프라인이 아닙니다. 프로젝트는 `--offline`을 붙이면 외부 연결이 없다고 설명합니다.**',
    quickAnswerTop: {
      ko: {
        question: '데이터를 보내지 않고 쓸 수 있습니까?',
        answer: '`nox scan . --offline`을 사용하면 가능하며, 프로젝트는 이때 외부 연결이 없다고 설명합니다. 일반 스캔은 의존성 목록을 개발사의 조회 서비스인 NOX Intelligence로 보냅니다.',
        bullets: [
          'macOS, Linux, Windows용 릴리스 파일이 있습니다.',
          '스캔 자체에는 언어 모델이 필요 없습니다.',
          '결과 설명에는 선택적으로 Ollama를 쓸 수 있습니다.',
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
        label: 'Nox이란?',
        anchor: 'what-is-nox',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '기능과 로컬 모델',
        anchor: 'how-it-works',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '적합한 사용자와 그렇지 않은 사용자',
        anchor: 'who-should-use',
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
        label: '평가',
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
            text: 'Nox는 프로젝트 폴더를 읽고 가능성 있는 보안 문제를 나열하는 명령줄 프로그램입니다.',
          },
          {
            type: 'plain-terms',
            text: '코드를 지정하면 보고서를 만들고, 종료 코드로 문제가 발견되었는지 빌드 파이프라인에 알려 줍니다.',
          },
        ],
        items: [
          '네트워크: 개발자 설명에 따르면 기본 조회는 소스 코드가 아니라 패키지 이름과 버전을 보냅니다.',
          '라이선스: Apache-2.0. 웹사이트는 오픈소스 사용은 계속 무료이며 기업 서비스는 문의 방식이라고 밝힙니다.',
          '알려진 한계: [열린 이슈](https://github.com/Nox-HQ/nox/issues/1410)에 따르면 SSRF 검사 하나는 Go, C#, PHP, Ruby를 지원하지 않습니다.',
          '설치 이름: 개발자에 따르면 `nox`라는 Homebrew 패키지는 다른 프로그램이므로 전체 tap 이름을 써야 합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 읽은 저장소와 웹사이트를 바탕으로 합니다. PromptQuorum은 Nox를 설치, 실행, 측정하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Nox 설치 전 확인',
        content: '**의존성 목록이 내부 네트워크를 벗어나도 되는지 먼저 정하십시오.**',
        items: [
          '[네트워크 문서](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md)에 따르면 조회 서비스는 기본으로 켜져 있습니다. `scan.intelligence.disabled: true`는 OSV.dev에 직접 조회하고, `--offline`은 모든 외부 통신을 차단합니다.',
          '일반 스캔은 Dockerfile에 적힌 베이스 이미지를 받거나 Go가 누락된 모듈을 가져오게 할 수도 있으며, 프로젝트는 그때마다 `[network]` 줄이 출력된다고 설명합니다.',
          '개발자에게 관찰 데이터를 공유하는 것은 직접 켜야 하는 별도 설정입니다.',
          '`nox attack run`은 실행 중인 프로그램에 시험 공격을 보냅니다. `--authorize`가 필요하며 본인 소유 시스템만 대상으로 해야 합니다.',
        ],
      },
      overview: {
        id: 'what-is-nox',
        title: 'Nox이란?',
        content: [
          '**Nox는 정적 분석기로, 파일을 읽을 뿐이며 스캔을 위해 프로그램을 실행할 필요가 없습니다.** 비밀 키, 의존성 취약점, 인프라 파일, 컨테이너 외에도 프롬프트 인젝션, 벡터 저장소에 들어가는 민감 정보, 권한이 과한 에이전트, 위험한 MCP 서버 설정 검사를 내세웁니다.',
          '[법적 고지](https://nox-hq.dev/impressum)에 따르면 운영자는 뮌헨 klarlabs-studio의 Felix Geelhaar입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**터미널 도구이며 데스크톱 설치 프로그램은 없습니다.**',
        ],
        columns: [
          '방법',
          '설치 안내',
        ],
        rows: [
          {
            '방법': 'Homebrew(macOS, Linux)',
            '설치 안내': '`brew install felixgeelhaar/tap/nox`',
          },
          {
            '방법': '릴리스 다운로드',
            '설치 안내': '[macOS, Linux, Windows 바이너리](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0)',
          },
          {
            '방법': 'Docker 이미지',
            '설치 안내': '`ghcr.io/nox-hq/nox`',
          },
          {
            '방법': '웹사이트',
            '설치 안내': '[nox-hq.dev](https://nox-hq.dev)',
          },
          {
            '방법': '소스 코드',
            '설치 안내': '[GitHub](https://github.com/Nox-HQ/nox)',
          },
          {
            '방법': '법적 고지',
            '설치 안내': '[Impressum](https://nox-hq.dev/impressum)',
          },
        ],
        note: '웹사이트에서 별도의 개인정보처리방침 페이지는 찾지 못했습니다.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: '기능과 로컬 모델',
        content: [
          '**아래 기능은 프로젝트의 설명이며 여기서 시험한 것은 없습니다.**',
        ],
        items: [
          '**보고서.** JSON, 코드 스캔 도구용 SARIF, 소프트웨어 자재 명세(CycloneDX, SPDX), HTML, AI 구성 요소 목록.',
          '**연동.** GitHub Action, pre-commit 훅, VS Code와 JetBrains 편집기용 언어 서버.',
          '**에이전트.** `nox serve`는 허용한 경로로 제한된 MCP 서버를 실행합니다.',
          '**로컬 모델.** `nox explain`은 OpenAI 호환 주소를 받으며 README는 `http://localhost:11434/v1`의 Ollama를 예로 듭니다. 설명은 스캔 결과를 바꾸지 않습니다.',
          '**플러그인.** 선택형 분류 플러그인은 지원 제공자에 Ollama를 포함합니다. 클라우드 엔드포인트를 지정하면 2차 판정 플러그인이 발견 내용과 코드 일부를 그곳으로 보냅니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**개발자는 소스 코드를 업로드하지 않는다고 말합니다.** 기본 조회는 각 의존성의 생태계, 이름, 버전을 전송합니다. 그 밖의 요청은 [네트워크 문서](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md)에 정리되어 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 프로젝트의 설명이며 PromptQuorum의 감사나 통신 분석 결과가 아닙니다.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: '적합한 사용자와 그렇지 않은 사용자',
        items: [
          '**적합:** 일반적인 위험과 AI 위험을 하나의 스캐너로 CI에서 점검하려는 개발자.',
          '**적합:** `--offline`을 강제하거나 조회 경로를 바꿀 수 있는 팀.',
          '**부적합:** 그래픽 앱을 원하는 사용자.',
          '**부적합:** 개발자에게 문의하지 않고 인증되었거나 지원이 제공되는 검사가 필요한 경우.',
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
          '이럴 때 선택',
        ],
        rows: [
          {
            '앱': '[OpenQodex](/ko/power-local-llm/openqodex-review)',
            '플랫폼': 'Mac, Linux',
            '라이선스': 'Apache-2.0',
            '이럴 때 선택': '푸시하기 전에 변경 사항을 AI로 검토하고 싶을 때',
          },
          {
            '앱': '[PR-Agent](/ko/power-local-llm/pr-agent-review)',
            '플랫폼': 'Linux',
            '라이선스': 'MIT',
            '이럴 때 선택': '원하는 모델로 풀 리퀘스트에 리뷰 의견을 달고 싶을 때',
          },
        ],
        note: '두 도구는 모델의 코드 변경 검토가 중심이며(OpenQodex는 스캐너도 실행합니다) Nox와 용도가 다릅니다. 직접 비교 시험은 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Nox는 무료입니까?',
            a: '코드는 Apache-2.0입니다. [기업 페이지](https://nox-hq.dev/enterprise)에는 가격이 공개되지 않은 추가 서비스가 있습니다.',
          },
          {
            q: '결과가 깨끗하면 코드가 안전합니까?',
            a: '아닙니다. 스캐너는 규칙이 다루는 것만 찾으며 종료 코드는 검사하지 않은 영역에 대해 알려 주지 않습니다.',
          },
          {
            q: '코드를 수정합니까?',
            a: 'README에 따르면 수정 사항을 자동으로 적용하지 않습니다.',
          },
          {
            q: '`brew install nox`가 다른 것을 설치하는 이유는 무엇입니까?',
            a: '개발자 설명으로는 짧은 이름이 무관한 패키지의 것이어서 tap 이름이 필요합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '평가',
        content: 'Nox는 활발히 개발 중인 스캐너로, AI 앱 위험에 초점을 둔 점이 드물고 오프라인 옵션이 문서화되어 있습니다. 처음 쓰기 전에 네트워크 동작을 정하고 결과는 직접 확인하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[저장소와 README](https://github.com/Nox-HQ/nox), 2026년 12월 25일 확인.',
          '[릴리스 v1.74.0](https://github.com/Nox-HQ/nox/releases/tag/v1.74.0), 2026년 12월 23일.',
          '[컴퓨터를 벗어나는 정보](https://github.com/Nox-HQ/nox/blob/main/docs/intelligence.md).',
          '[시작 안내](https://nox-hq.dev/get-started), [기업 페이지](https://nox-hq.dev/enterprise), [법적 고지](https://nox-hq.dev/impressum).',
          '[열린 이슈 1410](https://github.com/Nox-HQ/nox/issues/1410).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[OpenQodex](/ko/power-local-llm/openqodex-review) — 스캐너도 실행하는 AI 코드 리뷰.',
          '[PR-Agent](/ko/power-local-llm/pr-agent-review) — 오픈소스 풀 리퀘스트 리뷰 도구.',
          '[로컬 AI 디렉터리](/ko/directory) — 더 많은 로컬 AI 앱.',
        ],
      },
    },
  },
}
