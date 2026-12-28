// Open Multi-Agent Review: self-hosted TypeScript multi-agent runtime (open-multi-agent.com)
// Slug: open-multi-agent-review
// Companion to: mastra-review, crewai-review, langgraph-review
// Sources (read 2026-12-25, no hands-on testing): open-multi-agent.com (+ about, contact, privacy, terms), GitHub README, releases,
// CHANGELOG, docs (self-hosting, run-journal, sandbox-and-shell, providers, durable-approvals, egress-policy), issue 829, GitHub API.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://open-multi-agent.com',
    nugget: {"angle": "MIT-licensed TypeScript agent runtime with approval gates and local-model support", "fact": "Open Multi-Agent is an MIT-licensed TypeScript agent runtime with approval gates and local-model support.", "sourceUrl": "https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/run-journal.md", "readDate": "2026-12-25"},
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Open Multi-Agent Review: MIT TypeScript Agent Runtime',
    seoTitle: 'Open Multi-Agent Review: MIT TypeScript Agent Runtime',
    intro: 'Open Multi-Agent, or OMA, is an MIT-licensed TypeScript runtime that lets several AI agents work on a task inside your own Node.js application, with approval gates and recorded runs. The project site speaks of records you can verify offline; its documentation states what that check cannot show. This review uses the [project site](https://open-multi-agent.com), the repository and its documentation. PromptQuorum has not installed or tested OMA.',
    metaDescription: 'Open Multi-Agent is an MIT-licensed TypeScript agent runtime with approval gates and local-model support. How the run journal and checks work.',
    twitterDescription: 'Open Multi-Agent is an MIT-licensed TypeScript agent runtime with approval gates and local-model support. How the run journal and checks work.',
    audience: 'TypeScript developers who need agent orchestration with human approvals and want to know what the recorded runs can and cannot prove.',
    readTime: '6 min read',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'Open Multi-Agent review',
    targetKeywords: [
      'open multi-agent',
      'open multi agent review',
      'oma typescript',
      'open-multi-agent ollama',
      'typescript multi agent framework',
      'agent approval gates',
      'self hosted agent runtime',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Open Multi-Agent is a free TypeScript library for running teams of AI agents inside your own application, with cloud or local models.** **Its offline run check compares a journal with itself, so it shows drift between runs rather than proving who edited the file.**',
    quickAnswerTop: {
      en: {
        question: 'Can Open Multi-Agent run with local models?',
        answer: 'Yes. The documentation lists Ollama, vLLM, LM Studio and the llama.cpp server through an OpenAI-compatible base URL.',
        bullets: [
          'Needs Node.js 22 or newer.',
          'Human approval can pause a plan, a task or a tool call.',
          'No telemetry or hosted control plane, according to the maker.',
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
        label: 'Before You Install Open Multi-Agent',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Open Multi-Agent?',
        anchor: 'what-is-open-multi-agent',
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
            text: 'Open Multi-Agent is a TypeScript package that plans and runs tasks across several AI agents within your own program.',
          },
          {
            type: 'plain-terms',
            text: 'You give a team of agents a goal, they split it into steps, and your code can stop and ask a person before a risky step.',
          },
        ],
        items: [
          'An optional coordinator turns a goal into a task graph; you can also write the graph yourself.',
          'Built-in adapters cover major cloud providers, and compatible local servers connect by address.',
          'Checkpoints let a restarted process continue after an approval.',
          'There is no user interface for approvals: your application supplies it.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the project’s own pages and one public issue, read on 25 December 2026. PromptQuorum has not installed or tested OMA.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Open Multi-Agent',
        content: '**Read four limits first: what verification proves, what the shell tool can reach, what redaction misses and one open bug report.**',
        items: [
          'Verification: the [run-journal notes](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/run-journal.md) say `verifyRun()` detects drift, not tampering. Whoever can edit the file can recompute its hashes, and there is no signature or hash chain.',
          'Shell access: per the [sandbox notes](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/sandbox-and-shell.md), file tools stay inside a working directory, but the `bash` tool runs with your process’s permissions.',
          'Stored data: the [self-hosting page](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md) says built-in redaction targets credentials, not personal data, and file stores write unencrypted text.',
          'Open report: a reporter who discloses working for testing vendor TestMu AI says in [issue 829](https://github.com/open-multi-agent/open-multi-agent/issues/829) that a run reported success although the requested file was never written; `mode: \'team\'` worked around it.',
          'Alternatives: [Mastra](/power-local-llm/mastra-review) if you want a broader TypeScript framework with a studio.',
        ],
        note: 'The first three points are the project’s own statements; the last is a user report that we did not reproduce.',
      },
      overview: {
        id: 'what-is-open-multi-agent',
        title: 'What Is Open Multi-Agent?',
        content: [
          '**OMA is a library, not a service: there is no OMA account or backend, and state goes only into stores you provide.** It offers three ways to run work: one agent, a task list you define, or a goal that a coordinator breaks into a plan.',
          'External agents such as Claude Code, Gemini CLI and Codex can join the same task graph through process or ACP backends, and MCP servers connect over stdio.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**A starter command creates a project with a demo that needs no API key; an existing backend adds one package.**',
        ],
        columns: ['Option', 'Details'],
        rows: [
          {
            Option: 'New project',
            Details: '`npm create oma-app@latest my-oma`',
          },
          {
            Option: 'Existing app',
            Details: '`npm install @open-multi-agent/core`',
          },
          {
            Option: 'Requirements',
            Details: 'Node.js 22 or newer',
          },
          {
            Option: 'Price',
            Details: 'Free; you pay any model provider yourself',
          },
          {
            Option: 'Website',
            Details: '[open-multi-agent.com](https://open-multi-agent.com)',
          },
          {
            Option: 'Privacy',
            Details: 'No telemetry in the package, per [self-hosting](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md); the website has its own [privacy page](https://open-multi-agent.com/privacy)',
          },
          {
            Option: 'Source code',
            Details: '[GitHub](https://github.com/open-multi-agent/open-multi-agent), MIT',
          },
        ],
        note: 'The latest release read for this review was 1.28.1, published on 20 December 2026; the main branch had commits on 24 December 2026.',
      },
      features: {
        id: 'key-features',
        title: 'Features and Local Models',
        content: ['**These items come from the README and documentation; none was tested.**'],
        items: [
          '**Approval gates.** A request can be stored and decided later by another process, using a checkpoint store.',
          '**Run journal.** Optional recording of model inputs, tool calls and results for later inspection.',
          '**Required roles.** You can declare which agents must take part, then check the `governanceConclusion` field, because a successful run may still fail that check.',
          '**Local models.** Point the `openai` adapter at your server with `baseURL`, as the [provider list](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/providers.md) shows.',
          '**Egress policy.** `offline` limits OMA’s own model requests to the same machine; tools, subprocesses and MCP servers are [outside its scope](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/egress-policy.md).',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          'TypeScript teams adding agent steps to an existing backend.',
          'Projects where a person must approve certain tool calls and the run has to survive a restart.',
          'People who want to keep model traffic on a local server and will enforce network limits outside the library too.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          'How reliably local models plan and call tools in this runtime.',
          'Token cost of coordinator runs compared with hand-written task lists.',
          'Behaviour of approvals across several machines; the shipped stores do not guarantee cross-process atomicity.',
          'The user-reported failure in issue 829.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            App: '[Mastra](/power-local-llm/mastra-review)',
            Platforms: 'Mac, Windows, Linux, self-hosted',
            'Price / license': 'Freemium / Apache-2.0 with enterprise parts',
            'Key difference': 'Broader TypeScript framework with memory, a studio and a hosted platform',
          },
          {
            App: '[CrewAI](/power-local-llm/crewai-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Python library built around agents with defined roles',
          },
          {
            App: '[LangGraph](/power-local-llm/langgraph-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Graph-based workflows with explicit state, from the LangChain team',
          },
        ],
        note: 'Check each project’s current documentation; PromptQuorum has not run them side by side.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does OMA include a screen for approving requests?',
            a: 'No. The documentation says it provides the suspend, decide and resume calls; the reviewer interface is yours to build.',
          },
          {
            q: 'Is it multi-tenant or does it handle user logins?',
            a: 'No. The self-hosting page lists multi-tenancy, role-based access and authentication as not included.',
          },
          {
            q: 'Which database does it use?',
            a: 'None is bundled. It ships in-memory and single-file stores, and you write an adapter for anything else.',
          },
          {
            q: 'Can I trace runs without a hosted service?',
            a: 'Yes, according to the README: traces stay local and an offline Run Viewer displays them. An OpenTelemetry package is optional.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Open Multi-Agent is a sensible candidate for TypeScript developers who want agent orchestration with approval gates as a library, and its documentation is unusually plain about what is not included. Do not treat the journal as tamper-evident audit storage, and leave the shell tool off unless the host is isolated.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[open-multi-agent.com](https://open-multi-agent.com) — product claims, read 25 December 2026',
          '[GitHub: open-multi-agent/open-multi-agent](https://github.com/open-multi-agent/open-multi-agent) — README, releases and changelog, read 25 December 2026',
          '[Self-hosting and data residency](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md) — network behaviour, redaction and missing features',
          '[Run journal](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/run-journal.md) — what verification checks',
          '[Providers](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/providers.md), [durable approvals](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/durable-approvals.md), [sandbox and shell](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/sandbox-and-shell.md), [egress policy](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/egress-policy.md) — local models, approvals, tool limits and network policy',
          '[Issue 829 (user report, open when read)](https://github.com/open-multi-agent/open-multi-agent/issues/829)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Mastra](/power-local-llm/mastra-review) — a TypeScript framework for agents and workflows.',
          '[CrewAI](/power-local-llm/crewai-review) — role-based agent teams in Python.',
          '[LangGraph](/power-local-llm/langgraph-review) — stateful graph workflows.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Open Multi-Agent Review: MIT TypeScript Agent Runtime',
      description: 'Open Multi-Agent is an MIT-licensed TypeScript agent runtime with approval gates and local-model support. How the run journal and checks work.',
      url: 'https://www.promptquorum.com/power-local-llm/open-multi-agent-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: 'TypeScript developers evaluating a multi-agent runtime',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Open Multi-Agent',
        },
        {
          '@type': 'Thing',
          name: 'Multi-agent orchestration',
        },
        {
          '@type': 'Thing',
          name: 'TypeScript',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/open-multi-agent-review',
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
          name: 'Open Multi-Agent Review',
          item: 'https://www.promptquorum.com/power-local-llm/open-multi-agent-review',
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
    title: 'Open Multi-Agent im Check: MIT-TypeScript-Agenten-Runtime',
    seoTitle: 'Open Multi-Agent im Check: MIT-TypeScript-Agenten-Runtime',
    intro: 'Open Multi-Agent, kurz OMA, ist eine TypeScript-Laufzeit unter MIT-Lizenz, mit der mehrere KI-Agenten in Ihrer eigenen Node.js-Anwendung an einer Aufgabe arbeiten, mit Freigabeschritten und aufgezeichneten Läufen. Die Projektseite spricht von offline prüfbaren Aufzeichnungen; die Dokumentation sagt, was diese Prüfung nicht zeigen kann. Grundlage sind die [Projektseite](https://open-multi-agent.com), das Repository und die Dokumentation. PromptQuorum hat OMA weder installiert noch getestet.',
    metaDescription: 'Open Multi-Agent ist eine MIT-lizenzierte TypeScript-Agenten-Runtime mit Freigabe-Gates und Unterstützung für lokale Modelle.',
    twitterDescription: 'Open Multi-Agent ist eine MIT-lizenzierte TypeScript-Agenten-Runtime mit Freigabe-Gates und Unterstützung für lokale Modelle.',
    audience: 'TypeScript-Entwickler, die Agenten mit menschlicher Freigabe steuern wollen und wissen müssen, was die aufgezeichneten Läufe belegen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'Open Multi-Agent Review',
    targetKeywords: [
      'open multi-agent',
      'open multi agent test',
      'oma typescript',
      'open-multi-agent ollama',
      'typescript multi agent framework',
      'agenten freigabe',
      'selbst gehostete agenten laufzeit',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Open Multi-Agent ist eine kostenlose TypeScript-Bibliothek, die Teams von KI-Agenten in Ihrer Anwendung mit Cloud- oder lokalen Modellen ausführt.** **Die Offline-Laufprüfung vergleicht ein Journal mit sich selbst; sie zeigt Abweichungen zwischen Läufen, beweist aber nicht, wer die Datei bearbeitet hat.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Open Multi-Agent mit lokalen Modellen?',
        answer: 'Ja. Die Dokumentation nennt Ollama, vLLM, LM Studio und den llama.cpp-Server über eine OpenAI-kompatible Basis-URL.',
        bullets: [
          'Benötigt Node.js 22 oder neuer.',
          'Eine menschliche Freigabe kann Plan, Aufgabe oder Werkzeugaufruf anhalten.',
          'Laut Anbieter keine Telemetrie und kein gehosteter Steuerdienst.',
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
        label: 'Bevor Sie Open Multi-Agent installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Open Multi-Agent?',
        anchor: 'what-is-open-multi-agent',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen und lokale Modelle',
        anchor: 'key-features',
      },
      {
        label: 'Für wen es geeignet ist',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternativen und Konkurrenten',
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
            text: 'Open Multi-Agent ist ein TypeScript-Paket, das Aufgaben auf mehrere KI-Agenten in Ihrem eigenen Programm verteilt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie geben einem Agententeam ein Ziel, es zerlegt das in Schritte, und Ihr Code kann vor riskanten Schritten einen Menschen fragen.',
          },
        ],
        items: [
          'Ein optionaler Koordinator macht aus einem Ziel einen Aufgabengraphen; Sie können ihn auch selbst schreiben.',
          'Eingebaute Adapter decken große Cloud-Anbieter ab, kompatible lokale Server werden per Adresse angebunden.',
          'Checkpoints lassen einen neu gestarteten Prozess nach einer Freigabe weitermachen.',
          'Eine Oberfläche für Freigaben gibt es nicht: Die liefert Ihre Anwendung.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Stand der Projektseiten und eines öffentlichen Issues am 25. Dezember 2026. PromptQuorum hat OMA weder installiert noch getestet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Open Multi-Agent installieren',
        content: '**Vorab vier Grenzen: Was die Prüfung belegt, was das Shell-Werkzeug erreicht, was die Schwärzung übersieht und ein offener Fehlerbericht.**',
        items: [
          'Prüfung: Laut [Protokoll-Dokumentation](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/run-journal.md) erkennt `verifyRun()` Abweichungen, keine Manipulation. Wer die Datei bearbeiten kann, kann die Hashes neu berechnen; Signatur oder Hash-Kette fehlen.',
          'Shell-Zugriff: Laut [Sandbox-Hinweisen](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/sandbox-and-shell.md) bleiben Dateiwerkzeuge im Arbeitsverzeichnis, das `bash`-Werkzeug läuft aber mit den Rechten Ihres Prozesses.',
          'Gespeicherte Daten: Laut [Seite zum Selbsthosting](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md) zielt die eingebaute Schwärzung auf Zugangsdaten, nicht auf personenbezogene Daten, und Dateispeicher schreiben unverschlüsselt.',
          'Offener Bericht: Ein Melder, der für den Testanbieter TestMu AI arbeitet (laut eigener Angabe), schildert in [Issue 829](https://github.com/open-multi-agent/open-multi-agent/issues/829), dass ein Lauf Erfolg meldete, obwohl die verlangte Datei nie geschrieben wurde; `mode: \'team\'` half.',
          'Alternative: [Mastra](/de/power-local-llm/mastra-review), wenn Sie ein breiteres TypeScript-Framework mit Studio wollen.',
        ],
        note: 'Die ersten drei Punkte sind Angaben des Projekts; der letzte ist ein Nutzerbericht, den wir nicht nachgestellt haben.',
      },
      overview: {
        id: 'what-is-open-multi-agent',
        title: 'Was ist Open Multi-Agent?',
        content: [
          '**OMA ist eine Bibliothek, kein Dienst: Es gibt weder ein OMA-Konto noch ein Backend, und Zustände landen nur in Speichern, die Sie bereitstellen.** Drei Wege stehen offen: ein einzelner Agent, eine eigene Aufgabenliste oder ein Ziel, das ein Koordinator in einen Plan zerlegt.',
          'Externe Agenten wie Claude Code, Gemini CLI und Codex lassen sich über Prozess- oder ACP-Backends in denselben Graphen einbinden; MCP-Server werden über stdio verbunden.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Ein Startbefehl legt ein Projekt mit Demo ohne API-Schlüssel an; eine bestehende Anwendung ergänzt ein Paket.**',
        ],
        columns: ['Option', 'Details'],
        rows: [
          {
            Option: 'Neues Projekt',
            Details: '`npm create oma-app@latest my-oma`',
          },
          {
            Option: 'Bestehende App',
            Details: '`npm install @open-multi-agent/core`',
          },
          {
            Option: 'Voraussetzungen',
            Details: 'Node.js 22 oder neuer',
          },
          {
            Option: 'Preis',
            Details: 'Kostenlos; Modellanbieter bezahlen Sie selbst',
          },
          {
            Option: 'Website',
            Details: '[open-multi-agent.com](https://open-multi-agent.com)',
          },
          {
            Option: 'Datenschutz',
            Details: 'Keine Telemetrie im Paket laut [Selbsthosting](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md); die Website hat eine eigene [Datenschutzseite](https://open-multi-agent.com/privacy)',
          },
          {
            Option: 'Quellcode',
            Details: '[GitHub](https://github.com/open-multi-agent/open-multi-agent), MIT',
          },
        ],
        note: 'Die neueste gelesene Version ist 1.28.1 vom 20. Dezember 2026; der Hauptzweig hatte Commits am 24. Dezember 2026.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen und lokale Modelle',
        content: ['**Die Punkte stammen aus README und Dokumentation; keiner wurde getestet.**'],
        items: [
          '**Freigabeschritte.** Eine Anfrage kann gespeichert und später von einem anderen Prozess entschieden werden; dafür braucht es einen Checkpoint-Speicher.',
          '**Laufprotokoll.** Optional werden Modelleingaben, Werkzeugaufrufe und Ergebnisse aufgezeichnet.',
          '**Pflichtrollen.** Sie legen fest, welche Agenten mitwirken müssen, und prüfen das Feld `governanceConclusion`, denn ein erfolgreicher Lauf kann diese Vorgabe verfehlen.',
          '**Lokale Modelle.** Den `openai`-Adapter per `baseURL` auf Ihren Server richten, siehe [Anbieterliste](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/providers.md).',
          '**Egress-Richtlinie.** `offline` beschränkt OMAs eigene Modellanfragen auf denselben Rechner; Werkzeuge, Unterprozesse und MCP-Server liegen [außerhalb](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/egress-policy.md).',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es geeignet ist',
        items: [
          'TypeScript-Teams, die Agentenschritte in ein bestehendes Backend einbauen.',
          'Projekte, in denen ein Mensch bestimmte Werkzeugaufrufe freigeben muss und der Lauf Neustarts überstehen soll.',
          'Wer Modellverkehr auf einem lokalen Server halten will und Netzgrenzen zusätzlich außerhalb der Bibliothek setzt.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          'Wie zuverlässig lokale Modelle in dieser Laufzeit planen und Werkzeuge aufrufen.',
          'Token-Kosten der Koordinatorläufe gegenüber eigenen Aufgabenlisten.',
          'Freigaben über mehrere Rechner; die mitgelieferten Speicher garantieren keine prozessübergreifende Atomarität.',
          'Der Fehler aus dem Nutzerbericht in Issue 829.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen und Konkurrenten',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wichtigster Unterschied'],
        rows: [
          {
            App: '[Mastra](/de/power-local-llm/mastra-review)',
            Plattformen: 'Mac, Windows, Linux, selbst gehostet',
            'Preis / Lizenz': 'Freemium / Apache-2.0 mit Enterprise-Teilen',
            'Wichtigster Unterschied': 'Breiteres TypeScript-Framework mit Gedächtnis, Studio und Hosting-Angebot',
          },
          {
            App: '[CrewAI](/de/power-local-llm/crewai-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Python-Bibliothek rund um Agenten mit festen Rollen',
          },
          {
            App: '[LangGraph](/de/power-local-llm/langgraph-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Graphbasierte Abläufe mit explizitem Zustand vom LangChain-Team',
          },
        ],
        note: 'Prüfen Sie die aktuelle Dokumentation; PromptQuorum hat die Werkzeuge nicht nebeneinander ausgeführt.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Bringt OMA eine Freigabe-Oberfläche mit?',
            a: 'Nein. Laut Dokumentation liefert es die Aufrufe zum Anhalten, Entscheiden und Fortsetzen; die Oberfläche bauen Sie selbst.',
          },
          {
            q: 'Gibt es Mandanten oder Benutzeranmeldung?',
            a: 'Nein. Mandantenfähigkeit, Rollenrechte und Authentifizierung stehen ausdrücklich auf der Liste des Nicht-Enthaltenen.',
          },
          {
            q: 'Welche Datenbank nutzt es?',
            a: 'Keine ist beigelegt. Es gibt Speicher im Arbeitsspeicher und in einer Datei; für anderes schreiben Sie einen Adapter.',
          },
          {
            q: 'Lassen sich Läufe ohne gehosteten Dienst nachverfolgen?',
            a: 'Laut README ja: Traces bleiben lokal, ein Offline-Run-Viewer zeigt sie an. Ein OpenTelemetry-Paket ist optional.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Open Multi-Agent ist ein vernünftiger Kandidat für TypeScript-Entwickler, die Agentensteuerung mit Freigaben als Bibliothek suchen, und die Dokumentation benennt ungewöhnlich offen, was fehlt. Behandeln Sie das Protokoll nicht als manipulationssicheres Prüfarchiv und geben Sie das Shell-Werkzeug nur auf abgeschotteten Rechnern frei.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[open-multi-agent.com](https://open-multi-agent.com) — Produktaussagen, gelesen am 25. Dezember 2026',
          '[GitHub: open-multi-agent/open-multi-agent](https://github.com/open-multi-agent/open-multi-agent) — README, Releases und Changelog, gelesen am 25. Dezember 2026',
          '[Self-hosting and data residency](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md) — Netzverhalten, Schwärzung und fehlende Funktionen',
          '[Run journal](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/run-journal.md) — was die Prüfung abdeckt',
          '[Providers](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/providers.md), [durable approvals](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/durable-approvals.md), [sandbox and shell](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/sandbox-and-shell.md), [egress policy](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/egress-policy.md) — lokale Modelle, Freigaben, Werkzeuggrenzen und Netzrichtlinie',
          '[Issue 829 (Nutzerbericht, beim Lesen offen)](https://github.com/open-multi-agent/open-multi-agent/issues/829)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Mastra](/de/power-local-llm/mastra-review) — TypeScript-Framework für Agenten und Abläufe.',
          '[CrewAI](/de/power-local-llm/crewai-review) — rollenbasierte Agententeams in Python.',
          '[LangGraph](/de/power-local-llm/langgraph-review) — zustandsbehaftete Graph-Abläufe.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog für lokale KI.',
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
    title: 'Open Multi-Agent: runtime de agentes TypeScript con MIT',
    seoTitle: 'Open Multi-Agent: runtime de agentes TypeScript con MIT',
    intro: 'Open Multi-Agent, u OMA, es un runtime TypeScript con licencia MIT que hace trabajar a varios agentes de IA dentro de tu propia aplicación Node.js, con aprobaciones y ejecuciones registradas. La web del proyecto habla de registros verificables sin conexión; su documentación indica lo que esa comprobación no puede demostrar. Esta reseña usa la [web del proyecto](https://open-multi-agent.com), el repositorio y la documentación. PromptQuorum no ha instalado ni probado OMA.',
    metaDescription: 'Open Multi-Agent es un runtime de agentes en TypeScript con licencia MIT, con puertas de aprobación y soporte de modelos locales.',
    twitterDescription: 'Open Multi-Agent es un runtime de agentes en TypeScript con licencia MIT, con puertas de aprobación y soporte de modelos locales.',
    audience: 'Desarrolladores de TypeScript que necesitan orquestar agentes con aprobación humana y saber qué prueban las ejecuciones registradas.',
    readTime: '6 min de lectura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'reseña Open Multi-Agent',
    targetKeywords: [
      'open multi-agent',
      'open multi agent reseña',
      'oma typescript',
      'open-multi-agent ollama',
      'framework multiagente typescript',
      'aprobación de agentes',
      'runtime de agentes autoalojado',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Open Multi-Agent es una biblioteca TypeScript gratuita que ejecuta equipos de agentes de IA dentro de tu aplicación, con modelos en la nube o locales.** **Su comprobación de ejecución sin conexión compara un diario consigo mismo, así que muestra desvíos entre ejecuciones sin demostrar quién editó el archivo.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona Open Multi-Agent con modelos locales?',
        answer: 'Sí. La documentación cita Ollama, vLLM, LM Studio y el servidor de llama.cpp mediante una URL base compatible con OpenAI.',
        bullets: [
          'Requiere Node.js 22 o posterior.',
          'Una aprobación humana puede pausar un plan, una tarea o una llamada a herramienta.',
          'Sin telemetría ni plano de control alojado, según el autor.',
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
        label: 'Antes de instalar Open Multi-Agent',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Open Multi-Agent?',
        anchor: 'what-is-open-multi-agent',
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
            text: 'Open Multi-Agent es un paquete TypeScript que planifica y ejecuta tareas entre varios agentes de IA dentro de tu programa.',
          },
          {
            type: 'plain-terms',
            text: 'Das un objetivo a un equipo de agentes, lo dividen en pasos y tu código puede preguntar a una persona antes de un paso delicado.',
          },
        ],
        items: [
          'Un coordinador opcional convierte un objetivo en un grafo de tareas; también puedes escribirlo tú.',
          'Hay adaptadores para los grandes proveedores en la nube y los servidores locales compatibles se conectan por dirección.',
          'Los puntos de control permiten que un proceso reiniciado continúe tras una aprobación.',
          'No incluye interfaz de aprobaciones: la pone tu aplicación.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en las páginas del proyecto y una incidencia pública, leídas el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado OMA.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Open Multi-Agent',
        content: '**Antes, cuatro límites: qué demuestra la verificación, qué alcanza la shell, qué no oculta el filtrado y un informe de error abierto.**',
        items: [
          'Verificación: las [notas del registro](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/run-journal.md) dicen que `verifyRun()` detecta desajustes, no manipulaciones. Quien pueda editar el archivo puede recalcular los hashes; no hay firma ni cadena de hashes.',
          'Shell: según las [notas de aislamiento](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/sandbox-and-shell.md), las herramientas de archivos no salen del directorio de trabajo, pero `bash` se ejecuta con los permisos de tu proceso.',
          'Datos guardados: la [página de autoalojamiento](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md) dice que el filtrado integrado busca credenciales, no datos personales, y que los almacenes en archivo escriben sin cifrar.',
          'Informe abierto: quien lo reporta, que declara trabajar para el proveedor de pruebas TestMu AI, cuenta en la [incidencia 829](https://github.com/open-multi-agent/open-multi-agent/issues/829) que una ejecución indicó éxito sin haber escrito el archivo pedido; `mode: \'team\'` lo evitó.',
          'Alternativa: [Mastra](/es/power-local-llm/mastra-review) si quieres un framework TypeScript más amplio con un studio.',
        ],
        note: 'Los tres primeros puntos son afirmaciones del proyecto; el último es un informe de usuario que no reprodujimos.',
      },
      overview: {
        id: 'what-is-open-multi-agent',
        title: '¿Qué es Open Multi-Agent?',
        content: [
          '**OMA es una biblioteca, no un servicio: no hay cuenta ni backend de OMA, y el estado solo va a los almacenes que tú aportes.** Ofrece tres formas de trabajar: un agente, una lista de tareas propia o un objetivo que un coordinador convierte en plan.',
          'Agentes externos como Claude Code, Gemini CLI y Codex pueden unirse al mismo grafo mediante backends de proceso o ACP, y los servidores MCP se conectan por stdio.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Un comando crea un proyecto con una demo sin clave de API; una aplicación existente añade un paquete.**',
        ],
        columns: ['Opción', 'Detalles'],
        rows: [
          {
            Opción: 'Proyecto nuevo',
            Detalles: '`npm create oma-app@latest my-oma`',
          },
          {
            Opción: 'App existente',
            Detalles: '`npm install @open-multi-agent/core`',
          },
          {
            Opción: 'Requisitos',
            Detalles: 'Node.js 22 o posterior',
          },
          {
            Opción: 'Precio',
            Detalles: 'Gratis; los proveedores de modelos se pagan aparte',
          },
          {
            Opción: 'Web',
            Detalles: '[open-multi-agent.com](https://open-multi-agent.com)',
          },
          {
            Opción: 'Privacidad',
            Detalles: 'Sin telemetría en el paquete según [autoalojamiento](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md); la web tiene su propia [página de privacidad](https://open-multi-agent.com/privacy)',
          },
          {
            Opción: 'Código fuente',
            Detalles: '[GitHub](https://github.com/open-multi-agent/open-multi-agent), MIT',
          },
        ],
        note: 'La versión más reciente consultada es la 1.28.1, del 20 de diciembre de 2026; la rama principal tenía commits del 24 de diciembre de 2026.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones y modelos locales',
        content: ['**Salen del README y la documentación; ninguna se probó.**'],
        items: [
          '**Aprobaciones.** Una solicitud puede guardarse y decidirla más tarde otro proceso, con un almacén de puntos de control.',
          '**Registro de ejecución.** Opcionalmente anota entradas al modelo, llamadas a herramientas y resultados.',
          '**Roles obligatorios.** Declaras qué agentes deben participar y compruebas `governanceConclusion`, porque una ejecución correcta puede incumplirlo.',
          '**Modelos locales.** Apunta el adaptador `openai` a tu servidor con `baseURL`, como muestra la [lista de proveedores](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/providers.md).',
          '**Política de salida.** `offline` limita las peticiones de modelo de OMA a la propia máquina; herramientas, subprocesos y servidores MCP quedan [fuera](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/egress-policy.md).',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          'Equipos de TypeScript que añaden pasos con agentes a un backend existente.',
          'Proyectos en los que una persona debe aprobar ciertas llamadas y la ejecución tiene que sobrevivir a reinicios.',
          'Quien quiere mantener el tráfico de modelos en un servidor local y además fijar límites de red fuera de la biblioteca.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          'La fiabilidad de los modelos locales al planificar y usar herramientas aquí.',
          'El coste en tokens de las ejecuciones con coordinador frente a listas propias.',
          'Aprobaciones entre varias máquinas; los almacenes incluidos no garantizan atomicidad entre procesos.',
          'El fallo descrito por un usuario en la incidencia 829.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          {
            App: '[Mastra](/es/power-local-llm/mastra-review)',
            Plataformas: 'Mac, Windows, Linux, autoalojado',
            'Precio / licencia': 'Freemium / Apache-2.0 con partes empresariales',
            'Diferencia clave': 'Framework TypeScript más amplio, con memoria, studio y plataforma alojada',
          },
          {
            App: '[CrewAI](/es/power-local-llm/crewai-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Biblioteca Python centrada en agentes con roles',
          },
          {
            App: '[LangGraph](/es/power-local-llm/langgraph-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Flujos en grafo con estado explícito, del equipo de LangChain',
          },
        ],
        note: 'Consulta la documentación actual; PromptQuorum no los ha ejecutado en paralelo.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Incluye OMA una pantalla para aprobar?',
            a: 'No. La documentación dice que ofrece las llamadas para suspender, decidir y reanudar; la interfaz la construyes tú.',
          },
          {
            q: '¿Gestiona varios clientes o inicios de sesión?',
            a: 'No. La multitenencia, los roles y la autenticación figuran como no incluidos.',
          },
          {
            q: '¿Qué base de datos usa?',
            a: 'Ninguna incluida. Trae almacenes en memoria y en un archivo; para otros escribes un adaptador.',
          },
          {
            q: '¿Se pueden revisar ejecuciones sin servicio alojado?',
            a: 'Según el README, sí: las trazas quedan en local y un Run Viewer sin conexión las muestra. El paquete OpenTelemetry es opcional.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Open Multi-Agent es una opción sensata para quien programa en TypeScript y quiere orquestar agentes con aprobaciones como biblioteca, y su documentación dice con claridad poco común lo que falta. No uses el registro como archivo de auditoría a prueba de manipulaciones y no actives la shell salvo en un equipo aislado.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[open-multi-agent.com](https://open-multi-agent.com) — afirmaciones del producto, leídas el 25 de diciembre de 2026',
          '[GitHub: open-multi-agent/open-multi-agent](https://github.com/open-multi-agent/open-multi-agent) — README, versiones y changelog, leídos el 25 de diciembre de 2026',
          '[Self-hosting and data residency](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md) — comportamiento de red, filtrado y funciones ausentes',
          '[Run journal](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/run-journal.md) — qué comprueba la verificación',
          '[Providers](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/providers.md), [durable approvals](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/durable-approvals.md), [sandbox and shell](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/sandbox-and-shell.md), [egress policy](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/egress-policy.md) — modelos locales, aprobaciones, límites de herramientas y red',
          '[Incidencia 829 (informe de usuario, abierta al leerla)](https://github.com/open-multi-agent/open-multi-agent/issues/829)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Mastra](/es/power-local-llm/mastra-review) — framework TypeScript para agentes y flujos.',
          '[CrewAI](/es/power-local-llm/crewai-review) — equipos de agentes por roles en Python.',
          '[LangGraph](/es/power-local-llm/langgraph-review) — flujos en grafo con estado.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'Open Multi-Agent : runtime d’agents TypeScript sous MIT',
    seoTitle: 'Open Multi-Agent : runtime d’agents TypeScript sous MIT',
    intro: 'Open Multi-Agent, ou OMA, est un runtime TypeScript sous licence MIT qui fait travailler plusieurs agents d’IA dans votre propre application Node.js, avec des validations et des exécutions enregistrées. Le site du projet parle de traces vérifiables hors ligne ; la documentation précise ce que cette vérification ne peut pas prouver. Cet avis s’appuie sur le [site du projet](https://open-multi-agent.com), le dépôt et la documentation. PromptQuorum n’a ni installé ni testé OMA.',
    metaDescription: 'Open Multi-Agent est un runtime d’agents TypeScript sous licence MIT, avec portes d’approbation et prise en charge des modèles locaux.',
    twitterDescription: 'Open Multi-Agent est un runtime d’agents TypeScript sous licence MIT, avec portes d’approbation et prise en charge des modèles locaux.',
    audience: 'Développeurs TypeScript qui veulent orchestrer des agents avec validation humaine et savoir ce que prouvent les exécutions enregistrées.',
    readTime: '6 min de lecture',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'avis Open Multi-Agent',
    targetKeywords: [
      'open multi-agent',
      'open multi agent avis',
      'oma typescript',
      'open-multi-agent ollama',
      'framework multi agents typescript',
      'validation humaine agents',
      'runtime agents auto hébergé',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Open Multi-Agent est une bibliothèque TypeScript gratuite qui exécute des équipes d’agents d’IA dans votre application, avec des modèles cloud ou locaux.** **Son contrôle d’exécution hors ligne compare un journal à lui-même : il montre les écarts entre exécutions sans prouver qui a modifié le fichier.**',
    quickAnswerTop: {
      fr: {
        question: 'Open Multi-Agent fonctionne-t-il avec des modèles locaux ?',
        answer: 'Oui. La documentation cite Ollama, vLLM, LM Studio et le serveur llama.cpp via une URL de base compatible OpenAI.',
        bullets: [
          'Node.js 22 ou plus récent requis.',
          'Une validation humaine peut suspendre un plan, une tâche ou un appel d’outil.',
          'Ni télémétrie ni plan de contrôle hébergé, selon l’auteur.',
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
        label: 'Avant d’installer Open Multi-Agent',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Open Multi-Agent ?',
        anchor: 'what-is-open-multi-agent',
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
            text: 'Open Multi-Agent est un paquet TypeScript qui planifie et exécute des tâches entre plusieurs agents d’IA dans votre programme.',
          },
          {
            type: 'plain-terms',
            text: 'Vous donnez un objectif à une équipe d’agents, elle le découpe en étapes et votre code peut demander l’avis d’une personne avant une étape sensible.',
          },
        ],
        items: [
          'Un coordinateur optionnel transforme un objectif en graphe de tâches ; vous pouvez aussi l’écrire.',
          'Des adaptateurs couvrent les grands fournisseurs cloud et les serveurs locaux compatibles se branchent par adresse.',
          'Des points de reprise permettent à un processus redémarré de continuer après une validation.',
          'Aucune interface de validation n’est fournie : votre application s’en charge.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après les pages du projet et un ticket public, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni testé OMA.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Open Multi-Agent',
        content: '**Quatre limites à lire : la portée de la vérification, celle du shell, les oublis du masquage et un ticket d’anomalie ouvert.**',
        items: [
          'Vérification : selon la [documentation du journal](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/run-journal.md), `verifyRun()` détecte des écarts, pas une falsification. Qui peut éditer le fichier peut recalculer les empreintes ; ni signature ni chaînage.',
          'Shell : d’après les [notes d’isolation](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/sandbox-and-shell.md), les outils de fichiers restent dans un répertoire de travail, mais `bash` s’exécute avec les droits de votre processus.',
          'Données stockées : la [page d’auto-hébergement](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md) indique que le masquage intégré vise les identifiants, pas les données personnelles, et que les stockages en fichier ne sont pas chiffrés.',
          'Ticket ouvert : un auteur déclarant travailler pour l’éditeur d’outils de test TestMu AI rapporte dans le [ticket 829](https://github.com/open-multi-agent/open-multi-agent/issues/829) qu’une exécution a signalé un succès sans écrire le fichier demandé ; `mode: \'team\'` a contourné le problème.',
          'Alternative : [Mastra](/fr/power-local-llm/mastra-review) pour un framework TypeScript plus large avec studio.',
        ],
        note: 'Les trois premiers points viennent du projet ; le dernier est un signalement d’utilisateur que nous n’avons pas reproduit.',
      },
      overview: {
        id: 'what-is-open-multi-agent',
        title: 'Qu’est-ce que Open Multi-Agent ?',
        content: [
          '**OMA est une bibliothèque et non un service : pas de compte ni de backend OMA, et l’état ne va que dans les stockages que vous fournissez.** Trois modes : un seul agent, une liste de tâches que vous définissez, ou un objectif qu’un coordinateur transforme en plan.',
          'Des agents externes comme Claude Code, Gemini CLI et Codex rejoignent le même graphe via des backends process ou ACP ; les serveurs MCP se connectent en stdio.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Une commande crée un projet avec une démo sans clé API ; une application existante ajoute un paquet.**',
        ],
        columns: ['Option', 'Détails'],
        rows: [
          {
            Option: 'Nouveau projet',
            Détails: '`npm create oma-app@latest my-oma`',
          },
          {
            Option: 'Application existante',
            Détails: '`npm install @open-multi-agent/core`',
          },
          {
            Option: 'Prérequis',
            Détails: 'Node.js 22 ou plus récent',
          },
          {
            Option: 'Prix',
            Détails: 'Gratuit ; les fournisseurs de modèles se paient à part',
          },
          {
            Option: 'Site web',
            Détails: '[open-multi-agent.com](https://open-multi-agent.com)',
          },
          {
            Option: 'Confidentialité',
            Détails: 'Pas de télémétrie dans le paquet selon [l’auto-hébergement](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md) ; le site a sa propre [page de confidentialité](https://open-multi-agent.com/privacy)',
          },
          {
            Option: 'Code source',
            Détails: '[GitHub](https://github.com/open-multi-agent/open-multi-agent), MIT',
          },
        ],
        note: 'La dernière version consultée est la 1.28.1 du 20 décembre 2026 ; la branche principale comportait des commits du 24 décembre 2026.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions et modèles locaux',
        content: ['**Ces points viennent du README et de la documentation ; aucun n’a été testé.**'],
        items: [
          '**Validations.** Une demande peut être enregistrée puis tranchée plus tard par un autre processus, avec un stockage de points de reprise.',
          '**Journal d’exécution.** Enregistrement optionnel des entrées du modèle, appels d’outils et résultats.',
          '**Rôles obligatoires.** Vous déclarez quels agents doivent intervenir puis contrôlez `governanceConclusion`, car une exécution réussie peut ne pas les respecter.',
          '**Modèles locaux.** Dirigez l’adaptateur `openai` vers votre serveur avec `baseURL`, comme dans la [liste des fournisseurs](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/providers.md).',
          '**Politique de sortie.** `offline` limite les requêtes de modèle d’OMA à la machine ; outils, sous-processus et serveurs MCP restent [hors champ](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/egress-policy.md).',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          'Équipes TypeScript qui ajoutent des étapes agentiques à un backend existant.',
          'Projets où une personne doit valider certains appels et où l’exécution doit survivre à un redémarrage.',
          'Ceux qui veulent garder le trafic des modèles sur un serveur local et poser aussi des limites réseau hors de la bibliothèque.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          'La fiabilité des modèles locaux pour planifier et appeler des outils ici.',
          'Le coût en tokens des exécutions avec coordinateur face à des listes écrites à la main.',
          'Les validations entre plusieurs machines ; les stockages fournis ne garantissent pas l’atomicité entre processus.',
          'L’anomalie rapportée dans le ticket 829.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence principale'],
        rows: [
          {
            Application: '[Mastra](/fr/power-local-llm/mastra-review)',
            Plateformes: 'Mac, Windows, Linux, auto-hébergé',
            'Prix / licence': 'Freemium / Apache-2.0 avec parties entreprise',
            'Différence principale': 'Framework TypeScript plus large avec mémoire, studio et plateforme hébergée',
          },
          {
            Application: '[CrewAI](/fr/power-local-llm/crewai-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Bibliothèque Python autour d’agents à rôles définis',
          },
          {
            Application: '[LangGraph](/fr/power-local-llm/langgraph-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Flux en graphe à état explicite, par l’équipe LangChain',
          },
        ],
        note: 'Vérifiez la documentation actuelle ; PromptQuorum ne les a pas exécutés côte à côte.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'OMA fournit-il un écran de validation ?',
            a: 'Non. La documentation dit qu’il fournit les appels pour suspendre, décider et reprendre ; l’interface est à construire.',
          },
          {
            q: 'Gère-t-il plusieurs clients ou des connexions ?',
            a: 'Non. Le multi-locataire, les rôles et l’authentification sont listés comme absents.',
          },
          {
            q: 'Quelle base de données utilise-t-il ?',
            a: 'Aucune n’est fournie. Il offre des stockages en mémoire et en fichier ; au-delà, vous écrivez un adaptateur.',
          },
          {
            q: 'Peut-on suivre les exécutions sans service hébergé ?',
            a: 'Oui selon le README : les traces restent locales et un Run Viewer hors ligne les affiche. Le paquet OpenTelemetry est optionnel.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Open Multi-Agent est un candidat raisonnable pour les développeurs TypeScript qui veulent une orchestration d’agents avec validations sous forme de bibliothèque, et sa documentation annonce avec une rare franchise ce qui manque. Ne traitez pas le journal comme une archive d’audit infalsifiable et n’activez le shell que sur une machine isolée.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[open-multi-agent.com](https://open-multi-agent.com) — affirmations du produit, lues le 25 décembre 2026',
          '[GitHub: open-multi-agent/open-multi-agent](https://github.com/open-multi-agent/open-multi-agent) — README, versions et changelog, lus le 25 décembre 2026',
          '[Self-hosting and data residency](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md) — comportement réseau, masquage et fonctions absentes',
          '[Run journal](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/run-journal.md) — ce que contrôle la vérification',
          '[Providers](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/providers.md), [durable approvals](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/durable-approvals.md), [sandbox and shell](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/sandbox-and-shell.md), [egress policy](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/egress-policy.md) — modèles locaux, validations, limites des outils et du réseau',
          '[Ticket 829 (signalement d’utilisateur, ouvert à la lecture)](https://github.com/open-multi-agent/open-multi-agent/issues/829)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Mastra](/fr/power-local-llm/mastra-review) — framework TypeScript pour agents et flux.',
          '[CrewAI](/fr/power-local-llm/crewai-review) — équipes d’agents à rôles en Python.',
          '[LangGraph](/fr/power-local-llm/langgraph-review) — flux en graphe avec état.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'Open Multi-Agent：TSエージェント基盤',
    seoTitle: 'Open Multi-Agent：TSエージェント基盤',
    intro: 'Open Multi-Agent（OMA）は、複数のAIエージェントを自分のNode.jsアプリ内で動かし、承認手順と実行記録を扱えるMITライセンスのTypeScriptランタイムです。公式サイトはオフラインで検証できる記録をうたいますが、ドキュメントにはその検証で示せないことも書かれています。本記事は[公式サイト](https://open-multi-agent.com)、リポジトリ、ドキュメントに基づきます。PromptQuorumはOMAをインストールもテストもしていません。',
    metaDescription: 'Open Multi-Agentは、承認ゲートとローカルモデル対応を備えたMITライセンスのTypeScriptエージェントランタイムです。実行ジャーナルと検証の仕組みを解説します。',
    twitterDescription: 'Open Multi-Agentは、承認ゲートとローカルモデル対応を備えたMITライセンスのTypeScriptエージェントランタイムです。実行ジャーナルと検証の仕組みを解説します。',
    audience: '人の承認を挟むエージェント制御が必要で、実行記録が何を証明できるかを知りたいTypeScript開発者。',
    readTime: '6分で読める',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'Open Multi-Agent レビュー',
    targetKeywords: [
      'open multi-agent',
      'open multi agent レビュー',
      'oma typescript',
      'open-multi-agent ollama',
      'typescript マルチエージェント',
      'エージェント 承認フロー',
      'セルフホスト エージェント',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Open Multi-Agentは、クラウドやローカルのモデルを使うAIエージェントのチームを自分のアプリ内で動かす無料のTypeScriptライブラリです。** **オフラインの実行チェックはジャーナルを自分自身と比較するため、実行間のずれは分かりますが、誰がファイルを編集したかは証明できません。**',
    quickAnswerTop: {
      ja: {
        question: 'Open Multi-Agentはローカルモデルで動きますか？',
        answer: '動きます。ドキュメントはOpenAI互換のベースURL経由でOllama、vLLM、LM Studio、llama.cppサーバーを挙げています。',
        bullets: ['Node.js 22以降が必要です。', '人の承認で計画、タスク、ツール呼び出しを一時停止できます。', '公式説明ではテレメトリーもホスト型の管理基盤もありません。'],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'クイックアンサー',
        anchor: 'quick-answer',
      },
      {
        label: 'Open Multi-Agentをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Open Multi-Agentとは',
        anchor: 'what-is-open-multi-agent',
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
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '確認できなかったこと',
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
            text: 'Open Multi-Agentは、複数のAIエージェントにタスクを計画・実行させるTypeScriptパッケージです。',
          },
          {
            type: 'plain-terms',
            text: 'エージェントのチームに目標を渡すと手順に分け、危険な手順の前にはコードから人に確認できます。',
          },
        ],
        items: [
          '任意のコーディネーターが目標をタスクグラフにします。自分で定義することもできます。',
          '主要クラウド向けのアダプターがあり、互換のローカルサーバーはアドレス指定で接続します。',
          'チェックポイントにより、承認後に再起動したプロセスが続きから実行できます。',
          '承認画面は含まれず、アプリ側で用意します。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に確認した公式情報と公開Issue 1件に基づきます。インストールもテストもしていません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Open Multi-Agentをインストールする前に',
        content: '**先に知っておきたいのは、検証の範囲、シェルの権限、伏せ字処理の対象外、未解決の不具合報告の4点です。**',
        items: [
          '検証：[実行ジャーナルの説明](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/run-journal.md)によると、`verifyRun()`は不整合の検出であり改ざん検出ではありません。編集できる人はハッシュも再計算でき、署名やハッシュチェーンはありません。',
          'シェル：[サンドボックスの説明](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/sandbox-and-shell.md)では、ファイル系ツールは作業ディレクトリ内に限定されますが、`bash`は自分のプロセスの権限で動きます。',
          '保存データ：[セルフホストのページ](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md)によると、組み込みの伏せ字処理は認証情報が対象で個人情報は対象外、ファイル保存は暗号化されません。',
          '未解決の報告：[Issue 829](https://github.com/open-multi-agent/open-multi-agent/issues/829)で、テストツール企業TestMu AIに勤務すると明かす報告者が、要求したファイルが書かれていないのに成功と返ったと述べています。`mode: \'team\'`で回避できたとのことです。',
          '代替案：スタジオ付きの幅広いTypeScriptフレームワークなら[Mastra](/ja/power-local-llm/mastra-review)があります。',
        ],
        note: '最初の3点はプロジェクト側の記載、最後は利用者の報告で、再現はしていません。',
      },
      overview: {
        id: 'what-is-open-multi-agent',
        title: 'Open Multi-Agentとは',
        content: [
          '**OMAはサービスではなくライブラリです。OMAのアカウントもバックエンドもなく、状態は自分で用意した保存先にのみ書かれます。** 単一エージェント、自分で定義したタスク一覧、コーディネーターが計画に分解する目標の3通りで実行できます。',
          'Claude Code、Gemini CLI、Codexなどの外部エージェントはプロセスやACPのバックエンドで同じグラフに参加でき、MCPサーバーはstdioで接続します。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**スターターコマンドでAPIキー不要のデモ付きプロジェクトを作れます。既存アプリにはパッケージを追加します。**'],
        columns: ['項目', '内容'],
        rows: [
          {
            '項目': '新規プロジェクト',
            '内容': '`npm create oma-app@latest my-oma`',
          },
          {
            '項目': '既存アプリ',
            '内容': '`npm install @open-multi-agent/core`',
          },
          {
            '項目': '動作要件',
            '内容': 'Node.js 22以降',
          },
          {
            '項目': '価格',
            '内容': '無料。モデル利用料は各提供元に支払います',
          },
          {
            '項目': '公式サイト',
            '内容': '[open-multi-agent.com](https://open-multi-agent.com)',
          },
          {
            '項目': 'プライバシー',
            '内容': '[セルフホストの説明](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md)ではパッケージにテレメトリーなし。サイトは別途[プライバシーページ](https://open-multi-agent.com/privacy)があります',
          },
          {
            '項目': 'ソースコード',
            '内容': '[GitHub](https://github.com/open-multi-agent/open-multi-agent), MIT',
          },
        ],
        note: '確認した最新版は1.28.1（2026年12月20日公開）で、メインブランチには2026年12月24日のコミットがあります。',
      },
      features: {
        id: 'key-features',
        title: '機能とローカルモデル',
        content: ['**以下はREADMEとドキュメントの記載で、未検証です。**'],
        items: [
          '**承認ゲート。** 要求を保存し、後で別のプロセスが判断できます。チェックポイント保存先が必要です。',
          '**実行ジャーナル。** モデル入力、ツール呼び出し、結果を任意で記録します。',
          '**必須の役割。** 参加すべきエージェントを宣言し、`governanceConclusion`を確認します。実行が成功でも条件を満たさない場合があります。',
          '**ローカルモデル。** [プロバイダー一覧](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/providers.md)のとおり、`openai`アダプターの`baseURL`を自分のサーバーに向けます。',
          '**送信先ポリシー。** `offline`はOMA自身のモデル通信を同一マシンに限定します。ツール、子プロセス、MCPサーバーは[対象外](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/egress-policy.md)です。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '既存のバックエンドにエージェント処理を加えたいTypeScriptチーム。',
          '特定のツール呼び出しを人が承認し、再起動をまたいで実行したいプロジェクト。',
          'モデル通信をローカルサーバーに留め、ネットワーク制限をライブラリ外でも設定できる人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          'ローカルモデルでの計画やツール呼び出しの信頼性。',
          'コーディネーター実行と手書きのタスク一覧のトークン費用の差。',
          '複数マシンでの承認。同梱の保存先はプロセス間の原子性を保証しません。',
          'Issue 829の利用者報告の再現。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: ['アプリ', '対応環境', '価格 / ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[Mastra](/ja/power-local-llm/mastra-review)',
            '対応環境': 'Mac、Windows、Linux、自己ホスト',
            '価格 / ライセンス': 'フリーミアム / Apache-2.0と企業向け部分',
            '主な違い': '記憶機能、スタジオ、ホスト版を持つ幅広いTypeScript基盤',
          },
          {
            'アプリ': '[CrewAI](/ja/power-local-llm/crewai-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': '役割を持つエージェントを中心にしたPythonライブラリ',
          },
          {
            'アプリ': '[LangGraph](/ja/power-local-llm/langgraph-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': '状態を明示するグラフ型ワークフロー（LangChainチーム）',
          },
        ],
        note: '最新の公式文書で確認してください。並べて実行した比較はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '承認用の画面は付属しますか？',
            a: '付属しません。停止、判断、再開の呼び出しが提供され、画面は自分で作ると説明されています。',
          },
          {
            q: 'マルチテナントやログインに対応しますか？',
            a: '対応しません。マルチテナント、権限管理、認証は含まれないと明記されています。',
          },
          {
            q: 'どのデータベースを使いますか？',
            a: '同梱はありません。メモリー保存と単一ファイル保存があり、それ以外はアダプターを書きます。',
          },
          {
            q: 'ホスト型サービスなしで実行を追えますか？',
            a: 'READMEによれば可能です。トレースは手元に残り、オフラインのRun Viewerで表示できます。OpenTelemetry連携は任意です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Open Multi-Agentは、承認付きのエージェント制御をライブラリとして使いたいTypeScript開発者にとって検討に値し、含まれないものを率直に書いている点も参考になります。ジャーナルを改ざん耐性のある監査保管庫とは見なさず、シェルは隔離した環境以外では無効にしてください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[open-multi-agent.com](https://open-multi-agent.com) — 製品の説明（2026年12月25日確認）',
          '[GitHub: open-multi-agent/open-multi-agent](https://github.com/open-multi-agent/open-multi-agent) — README、リリース、変更履歴（2026年12月25日確認）',
          '[Self-hosting and data residency](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md) — 通信、伏せ字処理、未対応機能',
          '[Run journal](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/run-journal.md) — 検証が確認する内容',
          '[Providers](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/providers.md), [durable approvals](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/durable-approvals.md), [sandbox and shell](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/sandbox-and-shell.md), [egress policy](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/egress-policy.md) — ローカルモデル、承認、ツールと通信の制限',
          '[Issue 829（利用者報告、確認時点で未解決）](https://github.com/open-multi-agent/open-multi-agent/issues/829)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Mastra](/ja/power-local-llm/mastra-review) — エージェントとワークフローのTypeScript基盤。',
          '[CrewAI](/ja/power-local-llm/crewai-review) — 役割ベースのPythonエージェントチーム。',
          '[LangGraph](/ja/power-local-llm/langgraph-review) — 状態を持つグラフ型ワークフロー。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。',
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
    title: 'Open Multi-Agent: runtime de agentes TypeScript com MIT',
    seoTitle: 'Open Multi-Agent: runtime de agentes TypeScript com MIT',
    intro: 'O Open Multi-Agent, ou OMA, é um runtime TypeScript sob licença MIT que coloca vários agentes de IA para trabalhar dentro da sua própria aplicação Node.js, com aprovações e execuções registradas. O site do projeto fala em registros verificáveis offline; a documentação diz o que essa verificação não consegue mostrar. Esta análise usa o [site do projeto](https://open-multi-agent.com), o repositório e a documentação. A PromptQuorum não instalou nem testou o OMA.',
    metaDescription: 'Open Multi-Agent é um runtime de agentes em TypeScript com licença MIT, com portas de aprovação e suporte a modelos locais.',
    twitterDescription: 'Open Multi-Agent é um runtime de agentes em TypeScript com licença MIT, com portas de aprovação e suporte a modelos locais.',
    audience: 'Desenvolvedores TypeScript que precisam orquestrar agentes com aprovação humana e saber o que as execuções registradas provam.',
    readTime: '6 min de leitura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'análise Open Multi-Agent',
    targetKeywords: [
      'open multi-agent',
      'open multi agent análise',
      'oma typescript',
      'open-multi-agent ollama',
      'framework multiagente typescript',
      'aprovação de agentes',
      'runtime de agentes auto-hospedado',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Open Multi-Agent é uma biblioteca TypeScript gratuita que executa equipes de agentes de IA dentro da sua aplicação, com modelos na nuvem ou locais.** **A verificação offline de execução compara um diário consigo mesmo, então mostra desvios entre execuções sem provar quem editou o arquivo.**',
    quickAnswerTop: {
      pt: {
        question: 'O Open Multi-Agent roda com modelos locais?',
        answer: 'Sim. A documentação cita Ollama, vLLM, LM Studio e o servidor do llama.cpp por uma URL base compatível com OpenAI.',
        bullets: [
          'Exige Node.js 22 ou mais recente.',
          'Uma aprovação humana pode pausar um plano, uma tarefa ou uma chamada de ferramenta.',
          'Sem telemetria nem plano de controle hospedado, segundo o autor.',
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
        label: 'Antes de instalar o Open Multi-Agent',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Open Multi-Agent?',
        anchor: 'what-is-open-multi-agent',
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
            text: 'O Open Multi-Agent é um pacote TypeScript que planeja e executa tarefas entre vários agentes de IA dentro do seu programa.',
          },
          {
            type: 'plain-terms',
            text: 'Você dá um objetivo a uma equipe de agentes, ela divide em etapas e seu código pode consultar uma pessoa antes de um passo arriscado.',
          },
        ],
        items: [
          'Um coordenador opcional transforma um objetivo em grafo de tarefas; você também pode escrevê-lo.',
          'Há adaptadores para os grandes provedores na nuvem, e servidores locais compatíveis entram pelo endereço.',
          'Checkpoints permitem que um processo reiniciado continue após uma aprovação.',
          'Não há tela de aprovação: ela vem da sua aplicação.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base nas páginas do projeto e em uma issue pública, lidas em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o OMA.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Open Multi-Agent',
        content: '**Antes, quatro limites: o que a verificação prova, o que o shell alcança, o que a ocultação deixa passar e um relato de falha aberto.**',
        items: [
          'Verificação: as [notas do registro](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/run-journal.md) dizem que `verifyRun()` detecta divergências, não adulteração. Quem edita o arquivo pode recalcular os hashes; não há assinatura nem cadeia de hashes.',
          'Shell: segundo as [notas de isolamento](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/sandbox-and-shell.md), as ferramentas de arquivo ficam no diretório de trabalho, mas o `bash` roda com as permissões do seu processo.',
          'Dados gravados: a [página de auto-hospedagem](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md) diz que a ocultação embutida mira credenciais, não dados pessoais, e que os armazenamentos em arquivo não são criptografados.',
          'Relato aberto: um autor que declara trabalhar para a fornecedora de testes TestMu AI conta na [issue 829](https://github.com/open-multi-agent/open-multi-agent/issues/829) que uma execução indicou sucesso sem ter gravado o arquivo pedido; `mode: \'team\'` contornou.',
          'Alternativa: [Mastra](/pt/power-local-llm/mastra-review), se você quer um framework TypeScript mais amplo com studio.',
        ],
        note: 'Os três primeiros pontos são do projeto; o último é um relato de usuário que não reproduzimos.',
      },
      overview: {
        id: 'what-is-open-multi-agent',
        title: 'O que é o Open Multi-Agent?',
        content: [
          '**O OMA é uma biblioteca, não um serviço: não há conta nem backend do OMA, e o estado só vai para os armazenamentos que você fornecer.** São três formas de uso: um agente, uma lista de tarefas sua ou um objetivo que o coordenador transforma em plano.',
          'Agentes externos como Claude Code, Gemini CLI e Codex entram no mesmo grafo por backends de processo ou ACP, e servidores MCP se conectam via stdio.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Um comando cria um projeto com demo sem chave de API; uma aplicação existente adiciona um pacote.**',
        ],
        columns: ['Opção', 'Detalhes'],
        rows: [
          {
            Opção: 'Projeto novo',
            Detalhes: '`npm create oma-app@latest my-oma`',
          },
          {
            Opção: 'App existente',
            Detalhes: '`npm install @open-multi-agent/core`',
          },
          {
            Opção: 'Requisitos',
            Detalhes: 'Node.js 22 ou mais recente',
          },
          {
            Opção: 'Preço',
            Detalhes: 'Grátis; os provedores de modelo são pagos à parte',
          },
          {
            Opção: 'Site',
            Detalhes: '[open-multi-agent.com](https://open-multi-agent.com)',
          },
          {
            Opção: 'Privacidade',
            Detalhes: 'Sem telemetria no pacote segundo a [auto-hospedagem](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md); o site tem sua própria [página de privacidade](https://open-multi-agent.com/privacy)',
          },
          {
            Opção: 'Código-fonte',
            Detalhes: '[GitHub](https://github.com/open-multi-agent/open-multi-agent), MIT',
          },
        ],
        note: 'A versão mais recente consultada é a 1.28.1, de 20 de dezembro de 2026; o ramo principal tinha commits de 24 de dezembro de 2026.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos e modelos locais',
        content: ['**Os itens vêm do README e da documentação; nenhum foi testado.**'],
        items: [
          '**Aprovações.** Um pedido pode ser salvo e decidido depois por outro processo, com um armazenamento de checkpoints.',
          '**Registro de execução.** Opcionalmente grava entradas do modelo, chamadas de ferramentas e resultados.',
          '**Papéis obrigatórios.** Você declara quais agentes precisam participar e confere `governanceConclusion`, pois uma execução bem-sucedida pode não cumprir.',
          '**Modelos locais.** Aponte o adaptador `openai` para seu servidor com `baseURL`, como na [lista de provedores](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/providers.md).',
          '**Política de saída.** `offline` limita os pedidos de modelo do OMA à própria máquina; ferramentas, subprocessos e servidores MCP ficam [fora](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/egress-policy.md).',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          'Equipes TypeScript que adicionam etapas com agentes a um backend existente.',
          'Projetos em que uma pessoa aprova certas chamadas e a execução precisa sobreviver a reinícios.',
          'Quem quer manter o tráfego de modelos num servidor local e também impor limites de rede fora da biblioteca.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          'A confiabilidade de modelos locais para planejar e chamar ferramentas aqui.',
          'O custo em tokens das execuções com coordenador frente a listas escritas à mão.',
          'Aprovações entre várias máquinas; os armazenamentos incluídos não garantem atomicidade entre processos.',
          'A falha relatada na issue 829.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Principal diferença'],
        rows: [
          {
            App: '[Mastra](/pt/power-local-llm/mastra-review)',
            Plataformas: 'Mac, Windows, Linux, auto-hospedado',
            'Preço / licença': 'Freemium / Apache-2.0 com partes empresariais',
            'Principal diferença': 'Framework TypeScript mais amplo, com memória, studio e plataforma hospedada',
          },
          {
            App: '[CrewAI](/pt/power-local-llm/crewai-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Biblioteca Python baseada em agentes com papéis',
          },
          {
            App: '[LangGraph](/pt/power-local-llm/langgraph-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Fluxos em grafo com estado explícito, da equipe do LangChain',
          },
        ],
        note: 'Confira a documentação atual; a PromptQuorum não os executou lado a lado.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O OMA traz uma tela de aprovação?',
            a: 'Não. A documentação diz que oferece as chamadas para suspender, decidir e retomar; a interface é sua.',
          },
          {
            q: 'Há multilocação ou login de usuários?',
            a: 'Não. Multilocação, papéis e autenticação aparecem como não incluídos.',
          },
          {
            q: 'Que banco de dados ele usa?',
            a: 'Nenhum vem junto. Há armazenamento em memória e em arquivo; para o resto você escreve um adaptador.',
          },
          {
            q: 'Dá para acompanhar execuções sem serviço hospedado?',
            a: 'Segundo o README, sim: os traces ficam locais e um Run Viewer offline os exibe. O pacote OpenTelemetry é opcional.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Open Multi-Agent é um candidato sensato para quem programa em TypeScript e quer orquestração de agentes com aprovações como biblioteca, e sua documentação diz com franqueza incomum o que falta. Não trate o registro como arquivo de auditoria à prova de adulteração e só ative o shell em máquina isolada.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[open-multi-agent.com](https://open-multi-agent.com) — afirmações do produto, lidas em 25 de dezembro de 2026',
          '[GitHub: open-multi-agent/open-multi-agent](https://github.com/open-multi-agent/open-multi-agent) — README, versões e changelog, lidos em 25 de dezembro de 2026',
          '[Self-hosting and data residency](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md) — comportamento de rede, ocultação e recursos ausentes',
          '[Run journal](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/run-journal.md) — o que a verificação checa',
          '[Providers](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/providers.md), [durable approvals](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/durable-approvals.md), [sandbox and shell](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/sandbox-and-shell.md), [egress policy](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/egress-policy.md) — modelos locais, aprovações, limites de ferramentas e rede',
          '[Issue 829 (relato de usuário, aberta na leitura)](https://github.com/open-multi-agent/open-multi-agent/issues/829)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Mastra](/pt/power-local-llm/mastra-review) — framework TypeScript para agentes e fluxos.',
          '[CrewAI](/pt/power-local-llm/crewai-review) — equipes de agentes por papéis em Python.',
          '[LangGraph](/pt/power-local-llm/langgraph-review) — fluxos em grafo com estado.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'Open Multi-Agent: بيئة وكلاء TypeScript بترخيص MIT',
    seoTitle: 'Open Multi-Agent: بيئة وكلاء TypeScript بترخيص MIT',
    intro: 'Open Multi-Agent أو OMA بيئة تشغيل بلغة TypeScript برخصة MIT تجعل عدة وكلاء ذكاء اصطناعي يعملون داخل تطبيق Node.js الخاص بك، مع خطوات موافقة وتسجيل للتشغيل. يتحدث موقع المشروع عن سجلات يمكن التحقق منها دون اتصال، ويذكر توثيقه ما لا يستطيع هذا التحقق إثباته. تستند المراجعة إلى [موقع المشروع](https://open-multi-agent.com) والمستودع والتوثيق. لم تقم PromptQuorum بتثبيت OMA أو اختباره.',
    metaDescription: 'Open Multi-Agent بيئة تشغيل وكلاء بلغة TypeScript بترخيص MIT مع بوابات موافقة ودعم للنماذج المحلية. كيف يعمل السجل وفحوصاته.',
    twitterDescription: 'Open Multi-Agent بيئة تشغيل وكلاء بلغة TypeScript بترخيص MIT مع بوابات موافقة ودعم للنماذج المحلية. كيف يعمل السجل وفحوصاته.',
    audience: 'مطورو TypeScript الذين يحتاجون إلى تنسيق الوكلاء مع موافقة بشرية ومعرفة ما تثبته سجلات التشغيل.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Open Multi-Agent',
    targetKeywords: [
      'open multi-agent',
      'مراجعة open multi agent',
      'oma typescript',
      'open-multi-agent ollama',
      'إطار وكلاء متعددين typescript',
      'موافقة بشرية للوكلاء',
      'بيئة وكلاء ذاتية الاستضافة',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Open Multi-Agent مكتبة TypeScript مجانية تشغّل فرقًا من وكلاء الذكاء الاصطناعي داخل تطبيقك بنماذج سحابية أو محلية.** **يقارن فحص التشغيل دون اتصال السجل بنفسه، فيُظهر الانحراف بين التشغيلات دون أن يثبت من عدّل الملف.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Open Multi-Agent مع النماذج المحلية؟',
        answer: 'نعم. يذكر التوثيق Ollama وvLLM وLM Studio وخادم llama.cpp عبر عنوان أساسي متوافق مع OpenAI.',
        bullets: [
          'يتطلب Node.js 22 أو أحدث.',
          'يمكن للموافقة البشرية إيقاف خطة أو مهمة أو استدعاء أداة مؤقتًا.',
          'لا قياس عن بعد ولا لوحة تحكم مستضافة بحسب المطوّر.',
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
        label: 'قبل تثبيت Open Multi-Agent',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Open Multi-Agent؟',
        anchor: 'what-is-open-multi-agent',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'الميزات والنماذج المحلية',
        anchor: 'key-features',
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
        label: 'الحكم',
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
            text: 'Open Multi-Agent حزمة TypeScript تخطّط المهام وتنفّذها عبر عدة وكلاء ذكاء اصطناعي داخل برنامجك.',
          },
          {
            type: 'plain-terms',
            text: 'تعطي فريق الوكلاء هدفًا فيقسمه إلى خطوات، ويمكن لشيفرتك أن تسأل إنسانًا قبل الخطوة الحساسة.',
          },
        ],
        items: [
          'منسّق اختياري يحوّل الهدف إلى رسم مهام، ويمكنك كتابته بنفسك.',
          'محوّلات جاهزة لكبار مزوّدي السحابة، وتتصل الخوادم المحلية المتوافقة بالعنوان.',
          'نقاط الحفظ تسمح لعملية أعيد تشغيلها بالمتابعة بعد الموافقة.',
          'لا توجد واجهة للموافقات، فتطبيقك هو من يوفرها.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى صفحات المشروع وبلاغ علني واحد، قُرئت في 25 ديسمبر 2026. لم نثبّت OMA ولم نختبره.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Open Multi-Agent',
        content: '**أربعة حدود تُقرأ أولًا: ما يثبته التحقق، وما تصل إليه الأوامر، وما يفوت الإخفاء، وبلاغ خطأ مفتوح.**',
        items: [
          'التحقق: تقول [وثيقة السجل](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/run-journal.md) إن `verifyRun()` يكشف الانحراف لا التلاعب. من يستطيع تعديل الملف يستطيع إعادة حساب البصمات، ولا يوجد توقيع ولا سلسلة بصمات.',
          'سطر الأوامر: بحسب [ملاحظات العزل](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/sandbox-and-shell.md) تبقى أدوات الملفات داخل مجلد العمل، أما أداة `bash` فتعمل بصلاحيات عمليتك.',
          'البيانات المحفوظة: تقول [صفحة الاستضافة الذاتية](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md) إن الإخفاء المدمج يستهدف بيانات الاعتماد لا البيانات الشخصية، وإن مخازن الملفات غير مشفّرة.',
          'بلاغ مفتوح: يذكر صاحب بلاغ يصرّح بعمله لدى شركة الاختبار TestMu AI في [البلاغ 829](https://github.com/open-multi-agent/open-multi-agent/issues/829) أن تشغيلًا أعلن النجاح دون كتابة الملف المطلوب، وأن `mode: \'team\'` تجاوز المشكلة.',
          'بديل: [Mastra](/ar/power-local-llm/mastra-review) إن أردت إطار TypeScript أوسع مع استوديو.',
        ],
        note: 'النقاط الثلاث الأولى من المشروع نفسه، والأخيرة بلاغ مستخدم لم نُعد إنتاجه.',
      },
      overview: {
        id: 'what-is-open-multi-agent',
        title: 'ما هو Open Multi-Agent؟',
        content: [
          '**OMA مكتبة لا خدمة: لا حساب ولا خادم خلفي خاص به، والحالة تُكتب فقط في المخازن التي توفرها.** ثلاث طرق للتشغيل: وكيل واحد، أو قائمة مهام تعرّفها، أو هدف يحوّله المنسّق إلى خطة.',
          'يمكن لوكلاء خارجيين مثل Claude Code وGemini CLI وCodex الانضمام إلى الرسم نفسه عبر واجهات العمليات أو ACP، وتتصل خوادم MCP عبر stdio.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**أمر بدء ينشئ مشروعًا مع عرض لا يحتاج إلى مفتاح API، والتطبيق القائم يضيف حزمة واحدة.**',
        ],
        columns: ['الخيار', 'التفاصيل'],
        rows: [
          {
            'الخيار': 'مشروع جديد',
            'التفاصيل': '`npm create oma-app@latest my-oma`',
          },
          {
            'الخيار': 'تطبيق قائم',
            'التفاصيل': '`npm install @open-multi-agent/core`',
          },
          {
            'الخيار': 'المتطلبات',
            'التفاصيل': 'Node.js 22 أو أحدث',
          },
          {
            'الخيار': 'السعر',
            'التفاصيل': 'مجاني، وتدفع لمزوّدي النماذج بنفسك',
          },
          {
            'الخيار': 'الموقع',
            'التفاصيل': '[open-multi-agent.com](https://open-multi-agent.com)',
          },
          {
            'الخيار': 'الخصوصية',
            'التفاصيل': 'لا قياس عن بعد في الحزمة بحسب [الاستضافة الذاتية](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md)، وللموقع [صفحة خصوصية](https://open-multi-agent.com/privacy) مستقلة',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'التفاصيل': '[GitHub](https://github.com/open-multi-agent/open-multi-agent), MIT',
          },
        ],
        note: 'أحدث إصدار اطّلعنا عليه 1.28.1 بتاريخ 20 ديسمبر 2026، وكانت في الفرع الرئيسي التزامات بتاريخ 24 ديسمبر 2026.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات والنماذج المحلية',
        content: ['**هذه البنود من README والتوثيق ولم يُختبر أي منها.**'],
        items: [
          '**بوابات الموافقة.** يمكن حفظ الطلب لتقرره عملية أخرى لاحقًا، مع مخزن لنقاط الحفظ.',
          '**سجل التشغيل.** تسجيل اختياري لمدخلات النموذج واستدعاءات الأدوات والنتائج.',
          '**أدوار إلزامية.** تحدد الوكلاء الواجب مشاركتهم ثم تفحص `governanceConclusion`، فقد ينجح التشغيل ولا يستوفي الشرط.',
          '**نماذج محلية.** وجّه محوّل `openai` إلى خادمك عبر `baseURL` كما في [قائمة المزوّدين](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/providers.md).',
          '**سياسة الاتصال الصادر.** `offline` تحصر طلبات النماذج من OMA في الجهاز نفسه، أما الأدوات والعمليات الفرعية وخوادم MCP فهي [خارجها](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/egress-policy.md).',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          'فرق TypeScript التي تضيف خطوات وكلاء إلى خلفية قائمة.',
          'مشاريع تتطلب موافقة إنسان على استدعاءات معينة واستمرار التشغيل بعد إعادة الإقلاع.',
          'من يريد إبقاء حركة النماذج على خادم محلي ويفرض قيود الشبكة خارج المكتبة أيضًا.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          'موثوقية النماذج المحلية في التخطيط واستدعاء الأدوات هنا.',
          'كلفة الرموز في التشغيل بالمنسّق مقارنة بقوائم المهام المكتوبة يدويًا.',
          'الموافقات عبر عدة أجهزة، فالمخازن المرفقة لا تضمن الذرية بين العمليات.',
          'الخلل الوارد في البلاغ 829.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الأساسي'],
        rows: [
          {
            'التطبيق': '[Mastra](/ar/power-local-llm/mastra-review)',
            'المنصات': 'Mac وWindows وLinux واستضافة ذاتية',
            'السعر / الترخيص': 'Freemium / رخصة Apache-2.0 مع أجزاء للمؤسسات',
            'الفرق الأساسي': 'إطار TypeScript أوسع بذاكرة واستوديو ومنصة مستضافة',
          },
          {
            'التطبيق': '[CrewAI](/ar/power-local-llm/crewai-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'مكتبة Python قائمة على وكلاء بأدوار محددة',
          },
          {
            'التطبيق': '[LangGraph](/ar/power-local-llm/langgraph-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'سير عمل على شكل رسم بحالة صريحة من فريق LangChain',
          },
        ],
        note: 'راجع التوثيق الحالي لكل مشروع؛ لم نشغّلها جنبًا إلى جنب.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يتضمن OMA شاشة للموافقة؟',
            a: 'لا. يقول التوثيق إنه يوفر استدعاءات التعليق والقرار والاستئناف، والواجهة تبنيها أنت.',
          },
          {
            q: 'هل يدعم تعدد العملاء أو تسجيل الدخول؟',
            a: 'لا. يرد تعدد المستأجرين والصلاحيات والمصادقة ضمن ما لا يتوفر.',
          },
          {
            q: 'ما قاعدة البيانات المستخدمة؟',
            a: 'لا شيء مرفق. هناك مخزن في الذاكرة وآخر في ملف، ولغير ذلك تكتب محوّلًا.',
          },
          {
            q: 'هل يمكن تتبع التشغيل دون خدمة مستضافة؟',
            a: 'نعم بحسب README: تبقى الآثار محلية ويعرضها Run Viewer دون اتصال، وحزمة OpenTelemetry اختيارية.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'يعدّ Open Multi-Agent خيارًا معقولًا لمطوري TypeScript الذين يريدون تنسيق وكلاء مع موافقات على شكل مكتبة، وتوثيقه صريح على نحو لافت بشأن ما ينقصه. لا تعامل السجل كأرشيف تدقيق مقاوم للتلاعب، ولا تفعّل سطر الأوامر إلا على جهاز معزول.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[open-multi-agent.com](https://open-multi-agent.com) — ادعاءات المنتج، قُرئت في 25 ديسمبر 2026',
          '[GitHub: open-multi-agent/open-multi-agent](https://github.com/open-multi-agent/open-multi-agent) — README والإصدارات وسجل التغييرات، قُرئت في 25 ديسمبر 2026',
          '[Self-hosting and data residency](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md) — السلوك الشبكي والإخفاء والميزات الغائبة',
          '[Run journal](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/run-journal.md) — ما يفحصه التحقق',
          '[Providers](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/providers.md), [durable approvals](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/durable-approvals.md), [sandbox and shell](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/sandbox-and-shell.md), [egress policy](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/egress-policy.md) — النماذج المحلية والموافقات وحدود الأدوات والشبكة',
          '[البلاغ 829 (بلاغ مستخدم، مفتوح وقت القراءة)](https://github.com/open-multi-agent/open-multi-agent/issues/829)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Mastra](/ar/power-local-llm/mastra-review) — إطار TypeScript للوكلاء وسير العمل.',
          '[CrewAI](/ar/power-local-llm/crewai-review) — فرق وكلاء قائمة على الأدوار بلغة Python.',
          '[LangGraph](/ar/power-local-llm/langgraph-review) — سير عمل رسومي بحالة محفوظة.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Open Multi-Agent：TS 代理运行时',
    seoTitle: 'Open Multi-Agent：TS 代理运行时',
    intro: 'Open Multi-Agent（简称 OMA）是采用 MIT 许可的 TypeScript 运行时，让多个 AI 智能体在你自己的 Node.js 应用里协作，支持审批环节和运行记录。项目网站称记录可离线验证，而文档也写明了这种验证证明不了什么。本文依据[项目网站](https://open-multi-agent.com)、代码仓库和文档。PromptQuorum 未安装也未测试 OMA。',
    metaDescription: 'Open Multi-Agent 是 MIT 许可的 TypeScript 智能体运行时，带审批关卡并支持本地模型。介绍运行日志与检查的工作方式。',
    twitterDescription: 'Open Multi-Agent 是 MIT 许可的 TypeScript 智能体运行时，带审批关卡并支持本地模型。介绍运行日志与检查的工作方式。',
    audience: '需要带人工审批的智能体编排、并想知道运行记录能证明什么的 TypeScript 开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'Open Multi-Agent 评测',
    targetKeywords: [
      'open multi-agent',
      'open multi agent 评测',
      'oma typescript',
      'open-multi-agent ollama',
      'typescript 多智能体框架',
      '智能体 人工审批',
      '自托管智能体运行时',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Open Multi-Agent 是免费的 TypeScript 库，可在你的应用里用云端或本地模型运行 AI 智能体团队。** **其离线运行检查是把日志与自身比较，因此能发现各次运行之间的偏差，但无法证明是谁编辑了文件。**',
    quickAnswerTop: {
      zh: {
        question: 'Open Multi-Agent 能配合本地模型吗？',
        answer: '可以。文档列出通过 OpenAI 兼容基础地址接入 Ollama、vLLM、LM Studio 和 llama.cpp 服务器。',
        bullets: ['需要 Node.js 22 或更高版本。', '人工审批可暂停计划、任务或工具调用。', '官方称没有遥测，也没有托管控制面。'],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '安装 Open Multi-Agent 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Open Multi-Agent 是什么？',
        anchor: 'what-is-open-multi-agent',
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
            text: 'Open Multi-Agent 是一个 TypeScript 包，在你的程序里把任务规划并分给多个 AI 智能体执行。',
          },
          {
            type: 'plain-terms',
            text: '给智能体团队一个目标，它们拆成步骤，你的代码可以在风险步骤前先问人。',
          },
        ],
        items: [
          '可选的协调器把目标变成任务图，也可以自己编写。',
          '内置主要云服务适配器，兼容的本地服务器用地址接入。',
          '检查点让重启后的进程在审批后继续执行。',
          '不含审批界面，需要你的应用提供。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026年12月25日读取的项目页面和一个公开 issue。我们未安装也未测试。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Open Multi-Agent 之前',
        content: '**先看四个限制：校验能证明什么、命令行工具能碰到什么、脱敏漏掉什么，以及一个未关闭的缺陷报告。**',
        items: [
          '校验：[运行日志说明](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/run-journal.md)称 `verifyRun()` 检测的是偏移而非篡改。能改文件的人可以重算哈希，日志没有签名或哈希链。',
          '命令行：据[沙箱说明](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/sandbox-and-shell.md)，文件工具限制在工作目录内，但 `bash` 工具以你进程的权限运行。',
          '存储数据：[自托管页面](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md)称内置脱敏针对凭据，不涵盖个人信息，文件存储不加密。',
          '未关闭报告：一位自称任职于测试工具厂商 TestMu AI 的报告者在 [issue 829](https://github.com/open-multi-agent/open-multi-agent/issues/829) 中称运行返回成功，但要求的文件并未写出；改用 `mode: \'team\'` 可绕过。',
          '替代方案：需要带 Studio、范围更广的 TypeScript 框架可看 [Mastra](/zh/power-local-llm/mastra-review)。',
        ],
        note: '前三点是项目方自己的说明，最后一点是用户报告，我们没有复现。',
      },
      overview: {
        id: 'what-is-open-multi-agent',
        title: 'Open Multi-Agent 是什么？',
        content: [
          '**OMA 是库而不是服务：没有 OMA 账号或后端，状态只写入你提供的存储。** 三种运行方式：单个智能体、你定义的任务清单，或由协调器拆解为计划的目标。',
          'Claude Code、Gemini CLI、Codex 等外部智能体可经进程或 ACP 后端加入同一任务图，MCP 服务器通过 stdio 连接。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**一条起步命令即可生成带无需 API 密钥演示的项目；现有应用添加一个包即可。**'],
        columns: ['项目', '详情'],
        rows: [
          {
            '项目': '新项目',
            '详情': '`npm create oma-app@latest my-oma`',
          },
          {
            '项目': '现有应用',
            '详情': '`npm install @open-multi-agent/core`',
          },
          {
            '项目': '要求',
            '详情': 'Node.js 22 或更高',
          },
          {
            '项目': '价格',
            '详情': '免费；模型供应商费用自理',
          },
          {
            '项目': '官网',
            '详情': '[open-multi-agent.com](https://open-multi-agent.com)',
          },
          {
            '项目': '隐私',
            '详情': '据[自托管说明](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md)软件包无遥测；网站另有自己的[隐私页面](https://open-multi-agent.com/privacy)',
          },
          {
            '项目': '源代码',
            '详情': '[GitHub](https://github.com/open-multi-agent/open-multi-agent), MIT',
          },
        ],
        note: '本文读取到的最新版本是 1.28.1，发布于 2026年12月20日；主分支在 2026年12月24日仍有提交。',
      },
      features: {
        id: 'key-features',
        title: '功能与本地模型',
        content: ['**以下来自 README 和文档，均未测试。**'],
        items: [
          '**审批关卡。** 请求可保存，稍后由另一个进程决定，需要检查点存储。',
          '**运行日志。** 可选记录模型输入、工具调用和结果。',
          '**必需角色。** 声明哪些智能体必须参与并检查 `governanceConclusion`，因为运行成功也可能不满足要求。',
          '**本地模型。** 按[供应商列表](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/providers.md)用 `baseURL` 把 `openai` 适配器指向自己的服务器。',
          '**出站策略。** `offline` 只限制 OMA 自身的模型请求到本机；工具、子进程和 MCP 服务器[不在范围内](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/egress-policy.md)。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '想在现有后端里加入智能体步骤的 TypeScript 团队。',
          '需要人工批准特定工具调用、且运行要能跨重启继续的项目。',
          '希望模型流量留在本地服务器，并另在库外设置网络限制的人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '本地模型在此运行时中规划和调用工具的可靠性。',
          '协调器运行与手写任务清单的 token 成本差异。',
          '多机审批；自带存储不保证跨进程原子性。',
          'issue 829 所报问题。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
          {
            '应用': '[Mastra](/zh/power-local-llm/mastra-review)',
            '平台': 'Mac、Windows、Linux、自部署',
            '价格 / 许可证': '免费增值 / Apache-2.0（含企业部分）',
            '主要区别': '范围更广的 TypeScript 框架，带记忆、Studio 和托管平台',
          },
          {
            '应用': '[CrewAI](/zh/power-local-llm/crewai-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '以角色化智能体为核心的 Python 库',
          },
          {
            '应用': '[LangGraph](/zh/power-local-llm/langgraph-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': 'LangChain 团队的显式状态图工作流',
          },
        ],
        note: '请查阅各项目当前文档；我们没有并排运行比较。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'OMA 自带审批界面吗？',
            a: '不带。文档称它提供挂起、决定和恢复接口，界面需自行开发。',
          },
          {
            q: '支持多租户或用户登录吗？',
            a: '不支持。多租户、角色权限和身份认证被列为未提供。',
          },
          {
            q: '使用什么数据库？',
            a: '不捆绑数据库。自带内存和单文件存储，其他需编写适配器。',
          },
          {
            q: '没有托管服务能查看运行过程吗？',
            a: 'README 称可以：追踪数据留在本地，离线 Run Viewer 可展示，OpenTelemetry 包为可选。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Open Multi-Agent 适合想以库的形式获得带审批的智能体编排的 TypeScript 开发者，文档对缺失功能也写得很直白。不要把运行日志当作防篡改的审计存档，除非主机已隔离，否则不要开启命令行工具。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[open-multi-agent.com](https://open-multi-agent.com) — 产品说法，2026年12月25日读取',
          '[GitHub: open-multi-agent/open-multi-agent](https://github.com/open-multi-agent/open-multi-agent) — README、发布记录与变更日志，2026年12月25日读取',
          '[Self-hosting and data residency](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md) — 网络行为、脱敏与缺失功能',
          '[Run journal](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/run-journal.md) — 校验检查的内容',
          '[Providers](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/providers.md), [durable approvals](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/durable-approvals.md), [sandbox and shell](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/sandbox-and-shell.md), [egress policy](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/egress-policy.md) — 本地模型、审批、工具与网络限制',
          '[Issue 829（用户报告，读取时未关闭）](https://github.com/open-multi-agent/open-multi-agent/issues/829)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Mastra](/zh/power-local-llm/mastra-review) — 用于智能体和工作流的 TypeScript 框架。',
          '[CrewAI](/zh/power-local-llm/crewai-review) — Python 角色化智能体团队。',
          '[LangGraph](/zh/power-local-llm/langgraph-review) — 有状态的图工作流。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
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
    title: 'Open Multi-Agent: TS 에이전트 런타임',
    seoTitle: 'Open Multi-Agent: TS 에이전트 런타임',
    intro: 'Open Multi-Agent(OMA)는 여러 AI 에이전트가 내 Node.js 애플리케이션 안에서 함께 작업하게 하는 MIT 라이선스 TypeScript 런타임으로, 승인 단계와 실행 기록을 지원합니다. 프로젝트 사이트는 오프라인 검증이 가능한 기록을 말하지만, 문서는 그 검증이 보여 주지 못하는 것도 밝힙니다. 이 글은 [프로젝트 사이트](https://open-multi-agent.com), 저장소, 문서를 바탕으로 합니다. PromptQuorum은 OMA를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Open Multi-Agent는 승인 게이트와 로컬 모델을 지원하는 MIT 라이선스 TypeScript 에이전트 런타임입니다. 실행 저널과 검증 방식을 다룹니다.',
    twitterDescription: 'Open Multi-Agent는 승인 게이트와 로컬 모델을 지원하는 MIT 라이선스 TypeScript 에이전트 런타임입니다. 실행 저널과 검증 방식을 다룹니다.',
    audience: '사람의 승인이 들어가는 에이전트 오케스트레이션이 필요하고 실행 기록이 무엇을 증명하는지 알고 싶은 TypeScript 개발자.',
    readTime: '6분 읽기',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'Open Multi-Agent 리뷰',
    targetKeywords: [
      'open multi-agent',
      'open multi agent 리뷰',
      'oma typescript',
      'open-multi-agent ollama',
      'typescript 멀티 에이전트 프레임워크',
      '에이전트 승인 절차',
      '자체 호스팅 에이전트',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Open Multi-Agent는 클라우드나 로컬 모델을 쓰는 AI 에이전트 팀을 내 애플리케이션 안에서 실행하는 무료 TypeScript 라이브러리입니다.** **오프라인 실행 검사는 저널을 자기 자신과 비교하므로 실행 간 차이는 보여 주지만 누가 파일을 편집했는지는 증명하지 못합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Open Multi-Agent는 로컬 모델로 실행할 수 있습니까?',
        answer: '가능합니다. 문서는 OpenAI 호환 기본 URL로 Ollama, vLLM, LM Studio, llama.cpp 서버를 연결한다고 안내합니다.',
        bullets: [
          'Node.js 22 이상이 필요합니다.',
          '사람의 승인으로 계획, 작업, 도구 호출을 멈출 수 있습니다.',
          '개발사 설명에 따르면 원격 측정과 호스팅 제어부가 없습니다.',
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
        label: 'Open Multi-Agent 설치 전에 확인할 것',
        anchor: 'before-you-install',
      },
      {
        label: 'Open Multi-Agent란?',
        anchor: 'what-is-open-multi-agent',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '기능과 로컬 모델',
        anchor: 'key-features',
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
            text: 'Open Multi-Agent는 여러 AI 에이전트에게 작업을 계획하고 실행시키는 TypeScript 패키지입니다.',
          },
          {
            type: 'plain-terms',
            text: '에이전트 팀에 목표를 주면 단계로 나누고, 위험한 단계 전에는 코드가 사람에게 물을 수 있습니다.',
          },
        ],
        items: [
          '선택형 코디네이터가 목표를 작업 그래프로 바꾸며, 직접 작성할 수도 있습니다.',
          '주요 클라우드용 어댑터가 있고 호환 로컬 서버는 주소로 연결합니다.',
          '체크포인트 덕분에 재시작한 프로세스가 승인 후 이어서 실행합니다.',
          '승인 화면은 없으며 애플리케이션이 제공해야 합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 읽은 프로젝트 자료와 공개 이슈 1건 기준입니다. 설치와 테스트는 하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Open Multi-Agent 설치 전에 확인할 것',
        content: '**먼저 볼 네 가지 한계: 검증의 범위, 셸 도구의 권한, 가림 처리의 빈틈, 열려 있는 오류 보고.**',
        items: [
          '검증: [실행 저널 문서](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/run-journal.md)는 `verifyRun()`이 변조가 아니라 불일치를 탐지한다고 밝힙니다. 파일을 고칠 수 있는 사람은 해시도 다시 계산할 수 있고 서명이나 해시 체인이 없습니다.',
          '셸 접근: [샌드박스 설명](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/sandbox-and-shell.md)에 따르면 파일 도구는 작업 디렉터리에 묶이지만 `bash` 도구는 프로세스 권한으로 실행됩니다.',
          '저장 데이터: [자체 호스팅 페이지](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md)는 내장 가림 처리가 자격 증명 대상이고 개인정보는 아니며 파일 저장소는 암호화하지 않는다고 설명합니다.',
          '열린 보고: 테스트 도구 업체 TestMu AI에 근무한다고 밝힌 보고자가 [이슈 829](https://github.com/open-multi-agent/open-multi-agent/issues/829)에서 요청한 파일이 만들어지지 않았는데 성공으로 보고됐다고 적었습니다. `mode: \'team\'`으로 피했습니다.',
          '대안: 스튜디오를 갖춘 더 넓은 TypeScript 프레임워크가 필요하면 [Mastra](/ko/power-local-llm/mastra-review)가 있습니다.',
        ],
        note: '앞의 세 항목은 프로젝트의 설명이고 마지막은 사용자 보고이며 재현하지 않았습니다.',
      },
      overview: {
        id: 'what-is-open-multi-agent',
        title: 'Open Multi-Agent란?',
        content: [
          '**OMA는 서비스가 아닌 라이브러리입니다. OMA 계정이나 백엔드가 없고 상태는 직접 마련한 저장소에만 기록됩니다.** 단일 에이전트, 직접 정의한 작업 목록, 코디네이터가 계획으로 나누는 목표의 세 가지 방식이 있습니다.',
          'Claude Code, Gemini CLI, Codex 같은 외부 에이전트는 프로세스나 ACP 백엔드로 같은 그래프에 참여하며 MCP 서버는 stdio로 연결합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: ['**시작 명령 하나로 API 키가 필요 없는 데모 프로젝트를 만들고, 기존 앱에는 패키지를 추가합니다.**'],
        columns: ['항목', '내용'],
        rows: [
          {
            '항목': '새 프로젝트',
            '내용': '`npm create oma-app@latest my-oma`',
          },
          {
            '항목': '기존 앱',
            '내용': '`npm install @open-multi-agent/core`',
          },
          {
            '항목': '요구 사항',
            '내용': 'Node.js 22 이상',
          },
          {
            '항목': '가격',
            '내용': '무료. 모델 제공업체 요금은 별도',
          },
          {
            '항목': '웹사이트',
            '내용': '[open-multi-agent.com](https://open-multi-agent.com)',
          },
          {
            '항목': '개인정보',
            '내용': '[자체 호스팅 설명](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md)에 따르면 패키지에는 원격 측정이 없으며 웹사이트는 별도 [개인정보 페이지](https://open-multi-agent.com/privacy)를 둡니다',
          },
          {
            '항목': '소스 코드',
            '내용': '[GitHub](https://github.com/open-multi-agent/open-multi-agent), MIT',
          },
        ],
        note: '확인한 최신 버전은 2026년 12월 20일의 1.28.1이며, 기본 브랜치에는 2026년 12월 24일 커밋이 있습니다.',
      },
      features: {
        id: 'key-features',
        title: '기능과 로컬 모델',
        content: ['**README와 문서의 내용이며 직접 확인하지 않았습니다.**'],
        items: [
          '**승인 게이트.** 요청을 저장해 두었다가 다른 프로세스가 나중에 결정할 수 있습니다. 체크포인트 저장소가 필요합니다.',
          '**실행 저널.** 모델 입력, 도구 호출, 결과를 선택적으로 기록합니다.',
          '**필수 역할.** 참여해야 할 에이전트를 선언하고 `governanceConclusion`을 확인합니다. 성공한 실행도 이 조건을 못 채울 수 있습니다.',
          '**로컬 모델.** [제공업체 목록](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/providers.md)처럼 `openai` 어댑터의 `baseURL`을 내 서버로 지정합니다.',
          '**송신 정책.** `offline`은 OMA 자체의 모델 요청을 같은 기기로 제한합니다. 도구, 하위 프로세스, MCP 서버는 [범위 밖](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/egress-policy.md)입니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 적합한가',
        items: [
          '기존 백엔드에 에이전트 단계를 더하려는 TypeScript 팀.',
          '특정 도구 호출을 사람이 승인하고 재시작 후에도 이어가야 하는 프로젝트.',
          '모델 트래픽을 로컬 서버에 두고 네트워크 제한을 라이브러리 밖에서도 설정할 사람.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '로컬 모델의 계획 수립과 도구 호출 신뢰도.',
          '코디네이터 실행과 직접 작성한 작업 목록의 토큰 비용 차이.',
          '여러 기기에 걸친 승인. 기본 저장소는 프로세스 간 원자성을 보장하지 않습니다.',
          '이슈 829의 사용자 보고.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '주요 차이'],
        rows: [
          {
            '앱': '[Mastra](/ko/power-local-llm/mastra-review)',
            '플랫폼': 'Mac, Windows, Linux, 자체 호스팅',
            '가격 / 라이선스': '부분 유료 / Apache-2.0 및 기업용 부분',
            '주요 차이': '메모리, 스튜디오, 호스팅 플랫폼을 갖춘 더 넓은 TypeScript 프레임워크',
          },
          {
            '앱': '[CrewAI](/ko/power-local-llm/crewai-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '역할을 가진 에이전트 중심의 Python 라이브러리',
          },
          {
            '앱': '[LangGraph](/ko/power-local-llm/langgraph-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': 'LangChain 팀의 명시적 상태 그래프 워크플로',
          },
        ],
        note: '각 프로젝트의 최신 문서를 확인하십시오. 나란히 실행해 비교하지는 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '승인 화면이 포함됩니까?',
            a: '아닙니다. 중단, 결정, 재개 호출을 제공하며 화면은 직접 만들어야 한다고 설명합니다.',
          },
          {
            q: '멀티테넌시나 로그인을 지원합니까?',
            a: '아닙니다. 멀티테넌시, 역할 권한, 인증은 제공하지 않는 항목으로 적혀 있습니다.',
          },
          {
            q: '어떤 데이터베이스를 씁니까?',
            a: '기본 제공 데이터베이스는 없습니다. 메모리와 단일 파일 저장소가 있고 그 밖은 어댑터를 작성합니다.',
          },
          {
            q: '호스팅 서비스 없이 실행을 추적할 수 있습니까?',
            a: 'README에 따르면 가능합니다. 추적 기록은 로컬에 남고 오프라인 Run Viewer로 봅니다. OpenTelemetry 패키지는 선택입니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Open Multi-Agent는 승인 기능이 있는 에이전트 오케스트레이션을 라이브러리로 원하는 TypeScript 개발자에게 검토할 만하며, 없는 기능을 문서에서 솔직하게 밝힙니다. 저널을 변조 방지 감사 보관소로 여기지 말고, 격리된 환경이 아니면 셸 도구를 켜지 마십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[open-multi-agent.com](https://open-multi-agent.com) — 제품 설명, 2026년 12월 25일 확인',
          '[GitHub: open-multi-agent/open-multi-agent](https://github.com/open-multi-agent/open-multi-agent) — README, 릴리스, 변경 이력, 2026년 12월 25일 확인',
          '[Self-hosting and data residency](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/self-hosting.md) — 네트워크 동작, 가림 처리, 없는 기능',
          '[Run journal](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/run-journal.md) — 검증이 확인하는 범위',
          '[Providers](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/providers.md), [durable approvals](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/durable-approvals.md), [sandbox and shell](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/sandbox-and-shell.md), [egress policy](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/egress-policy.md) — 로컬 모델, 승인, 도구와 네트워크 제한',
          '[이슈 829(사용자 보고, 확인 시 열림)](https://github.com/open-multi-agent/open-multi-agent/issues/829)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Mastra](/ko/power-local-llm/mastra-review) — 에이전트와 워크플로용 TypeScript 프레임워크.',
          '[CrewAI](/ko/power-local-llm/crewai-review) — 역할 기반 Python 에이전트 팀.',
          '[LangGraph](/ko/power-local-llm/langgraph-review) — 상태 기반 그래프 워크플로.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
