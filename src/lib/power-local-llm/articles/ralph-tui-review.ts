// Ralph TUI Review — slug: ralph-tui-review
// Sources read 2026-12-25, no hands-on testing: ralph-tui.com (+ docs), github.com/subsy/ralph-tui (README, v0.12.1 source, issues), npm ralph-tui. Version 0.12.1 (npm 2026-12-25). Stale warning off.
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Ralph TUI Skips Claude Permission Prompts by Default',
    seoTitle: 'Ralph TUI Skips Claude Permission Prompts by Default',
    intro: 'Ralph TUI is a free, MIT-licensed terminal program that works through a task list by running a coding agent such as Claude Code or OpenCode again and again. This review is based on the official site [ralph-tui.com](https://ralph-tui.com), the repository, the package on [npm](https://www.npmjs.com/package/ralph-tui) and the source of version 0.12.1, read on 25 December 2026; PromptQuorum has not installed or tested Ralph TUI.',
    metaDescription: 'Ralph TUI runs Claude Code with permission prompts off by default and its sandbox is opt-in. Requirements, local models via Ollama and open points.',
    twitterDescription: 'Ralph TUI review: what runs unattended by default, how to use local models and what to check first.',
    audience: 'Developers who want a coding agent to work through a task list on its own and need to know what it may do on their machine first.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ralph TUI review',
    targetKeywords: [
      'ralph tui',
      'ralph tui review',
      'ralph loop',
      'ralph tui ollama',
      'ralph tui opencode',
      'ai agent loop orchestrator',
      'ralph tui sandbox',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    originalSource: 'https://ralph-tui.com',
    nugget: {
      angle: 'Claude permission prompts skipped by default',
      fact: 'In version 0.12.1 the Claude Code agent plugin has skipPermissions set to true by default and passes --dangerously-skip-permissions with IS_SANDBOX=1; Ralph TUI’s own sandbox is opt-in.',
      sourceUrl: 'https://github.com/subsy/ralph-tui/blob/v0.12.1/src/plugins/agents/builtin/claude.ts',
      readDate: '2026-12-25',
    },
    leadAnswerBlock: '**Ralph TUI drives a coding agent you already have; it does not contain a model.** **With the Claude Code plugin, version 0.12.1 skips permission prompts unless you turn that off, so decide on a sandbox before the first run.**',
    quickAnswerTop: {
      en: {
        question: 'Is it safe to let Ralph TUI run unattended?',
        answer: 'Treat it as an agent with write access. According to [claude.ts](https://github.com/subsy/ralph-tui/blob/v0.12.1/src/plugins/agents/builtin/claude.ts), the Claude plugin passes --dangerously-skip-permissions by default and sets IS_SANDBOX=1 itself. The [sandbox documentation](https://ralph-tui.com/docs/configuration/sandbox) says sandboxing is opt-in and not a virtual-machine boundary.',
        bullets: [
          'Set skipPermissions to false, or run with the sandbox flag, if the agent should not act freely.',
          'Use a disposable branch or a separate machine for long loops.',
          'The Factory Droid plugin also skips permissions by default, per the source.',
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
        label: 'Before You Install Ralph TUI',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Ralph TUI?',
        anchor: 'what-is-ralph-tui',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Local Models With Ralph TUI',
        anchor: 'local-models',
      },
      {
        label: 'Features in the Sources',
        anchor: 'key-features',
      },
      {
        label: 'Permissions and Data Flow',
        anchor: 'privacy',
      },
      {
        label: 'Who Should Use It and Who Should Not',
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
            text: 'Ralph TUI is a terminal loop that hands tasks from a list to a coding agent, one after another.',
          },
          {
            type: 'plain-terms',
            text: 'You write the tasks, it starts the agent for each one and watches for a completion signal.',
          },
        ],
        items: [
          'Current package: 0.12.1, published to npm on 25 December 2026.',
          'Licence: MIT; the source is public on GitHub.',
          'Task sources: a prd.json file, Beads, Jira or Linear.',
          'Local models: through OpenCode with Ollama.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the official site, documentation and source code; no hands-on test by PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Ralph TUI',
        content: '**Check these points before the first loop.**',
        items: [
          'Runtime: you need Bun; package.json asks for 1.3.6 or newer, while the [installation page](https://ralph-tui.com/docs/getting-started/installation) still says 1.0.0.',
          'Agent: at least one agent command-line tool must be installed and signed in or configured.',
          'Documentation: the site also lists Amp, Antigravity and Grok, which are on the main branch but not in the 0.12.1 package.',
          'Open report: [issue #462](https://github.com/subsy/ralph-tui/issues/462) says an interrupted session can be saved as completed after a graceful stop.',
          'What this page adds: the permission defaults, the version gap and the local-model route in one place.',
        ],
      },
      overview: {
        id: 'what-is-ralph-tui',
        title: 'What Is Ralph TUI?',
        content: [
          '**The [ralph-tui.com](https://ralph-tui.com) calls it an AI agent loop orchestrator for the terminal.** It picks the next task, builds a prompt from a template, runs the agent, checks for the completion marker and moves on.',
          'You can pause and resume sessions, run tasks in parallel with git worktrees and watch agent output in the interface.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Install the package with Bun; the site is [ralph-tui.com](https://ralph-tui.com) and the code is at [subsy/ralph-tui](https://github.com/subsy/ralph-tui).**',
        ],
        columns: [
          'Item',
          'Details',
        ],
        rows: [
          {
            Item: 'Website',
            Details: '[ralph-tui.com](https://ralph-tui.com)',
          },
          {
            Item: 'Install',
            Details: 'bun install -g ralph-tui',
          },
          {
            Item: 'Source',
            Details: '[subsy/ralph-tui](https://github.com/subsy/ralph-tui)',
          },
          {
            Item: 'Package',
            Details: '[npm](https://www.npmjs.com/package/ralph-tui), version 0.12.1',
          },
          {
            Item: 'Price',
            Details: 'Free under the MIT licence; the agent you connect may bill you separately',
          },
        ],
        note: 'A terminal and Bun are required. Run ralph-tui setup inside your project after installing.',
      },
      localModels: {
        id: 'local-models',
        title: 'Local Models With Ralph TUI',
        content: [
          '**Ralph TUI reaches local models through the agent, not by itself.** The [OpenCode plugin page](https://ralph-tui.com/docs/plugins/agents/opencode) shows a setup with Ollama: agent = "opencode", [agentOptions] provider = "ollama", model = "llama3", after pulling the model in Ollama.',
          'The documentation also mentions Claude Code Router as a way to send Claude requests to other providers, including Ollama. Small local models may struggle with long agent tasks; the docs say they may be slower and less capable.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Features in the Sources',
        content: [
          '**The following comes from the documentation and source code; none of it was tested.**',
        ],
        items: [
          'Plugins for Claude Code, OpenCode, Codex, Cursor, Gemini, Kiro, GitHub Copilot, Kimi, Factory Droid and Pi.',
          'Templates that turn task data into prompts, plus setup of bundled skills for writing task lists.',
          'Parallel execution in separate git worktrees.',
          'A [remote mode](https://ralph-tui.com/docs/cli/remote) to watch instances on other machines.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Permissions and Data Flow',
        content: '**The text of your tasks and code goes wherever the connected agent sends it.** A cloud agent sends it to its provider; with a model pulled into Ollama on your own computer, model requests stay there. In the source, the remote listener binds to 127.0.0.1 without a token and to all network interfaces once a token is set, so use a firewall or TLS proxy before exposing it.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It and Who Should Not',
        items: [
          '**Good fit:** developers with a well-defined backlog who already use a command-line coding agent.',
          '**Good fit:** people who want to try the loop approach with a local model on a spare branch.',
          '**Poor fit:** anyone who wants to approve each agent action, or who needs a graphical app.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: [
          'Tool',
          'Where it differs',
        ],
        rows: [
          {
            Tool: '[opencode](/power-local-llm/opencode-review)',
            'Where it differs': 'An open-source terminal coding agent; Ralph TUI can drive it.',
          },
          {
            Tool: '[Emdash](/power-local-llm/emdash-review)',
            'Where it differs': 'A desktop app that runs several agent command-line tools side by side.',
          },
          {
            Tool: '[Mission Control](/power-local-llm/mission-control-review)',
            'Where it differs': 'A self-hosted control panel to dispatch tasks and review runs.',
          },
        ],
        note: 'Features change; check each project. None was tested against Ralph TUI.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Ralph TUI include a model?',
            a: 'No. It starts an agent you install, and that agent talks to the model.',
          },
          {
            q: 'Can it run on Windows?',
            a: 'The package installs with Bun on Windows, but the built-in sandbox is not supported there natively; the [sandbox page](https://ralph-tui.com/docs/configuration/sandbox) suggests WSL2.',
          },
          {
            q: 'Can the sandbox block the network with a cloud agent?',
            a: 'The documentation warns that --no-network also blocks the model calls, so cloud agents fail with it.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Ralph TUI suits developers who want an unattended task loop and accept that the agent acts with wide rights unless they restrict it. Before using it, turn on the sandbox or disable skipPermissions, keep work on a separate branch and check the release you installed against the docs.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[ralph-tui.com](https://ralph-tui.com) — overview and documentation, read 25 December 2026.',
          '[subsy/ralph-tui](https://github.com/subsy/ralph-tui) — README, licence and issues.',
          '[claude.ts](https://github.com/subsy/ralph-tui/blob/v0.12.1/src/plugins/agents/builtin/claude.ts) — permission defaults in version 0.12.1.',
          '[Sandbox documentation](https://ralph-tui.com/docs/configuration/sandbox) — what the sandbox does and does not protect.',
          '[OpenCode plugin page](https://ralph-tui.com/docs/plugins/agents/opencode) — local model setup with Ollama.',
          '[npm](https://www.npmjs.com/package/ralph-tui) — version 0.12.1, published 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[opencode](/power-local-llm/opencode-review) — An open-source terminal coding agent; Ralph TUI can drive it.',
          '[Emdash](/power-local-llm/emdash-review) — A desktop app that runs several agent command-line tools side by side.',
          '[Mission Control](/power-local-llm/mission-control-review) — A self-hosted control panel to dispatch tasks and review runs.',
          '[Local AI Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Ralph TUI Skips Claude Permission Prompts by Default',
      description: 'Ralph TUI runs Claude Code with permission prompts off by default and its sandbox is opt-in. Requirements, local models via Ollama and open points.',
      url: 'https://www.promptquorum.com/power-local-llm/ralph-tui-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'Developers running coding agents from the terminal',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Ralph TUI',
        },
        {
          '@type': 'Thing',
          name: 'AI coding agents',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/ralph-tui-review',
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
          name: 'Ralph TUI Review',
          item: 'https://www.promptquorum.com/power-local-llm/ralph-tui-review',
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
    title: 'Ralph TUI: Claude läuft standardmäßig ohne Rückfragen',
    seoTitle: 'Ralph TUI: Claude läuft standardmäßig ohne Rückfragen',
    intro: 'Ralph TUI ist ein kostenloses Terminalprogramm unter MIT-Lizenz, das eine Aufgabenliste abarbeitet, indem es einen Coding-Agenten wie Claude Code oder OpenCode immer wieder startet. Diese Besprechung stützt sich auf die offizielle Website [ralph-tui.com](https://ralph-tui.com), das Repository, das Paket auf [npm](https://www.npmjs.com/package/ralph-tui) und den Quellcode von Version 0.12.1, gelesen am 25. Dezember 2026; PromptQuorum hat Ralph TUI weder installiert noch getestet.',
    metaDescription: 'Ralph TUI startet Claude Code standardmäßig ohne Rückfragen, die Sandbox muss man selbst einschalten. Anforderungen, Ollama-Modelle, offene Punkte.',
    twitterDescription: 'Ralph TUI im Überblick: was unbeaufsichtigt erlaubt ist, wie lokale Modelle gehen und was Sie vorher prüfen sollten.',
    audience: 'Entwickler, die einen Coding-Agenten selbstständig eine Aufgabenliste abarbeiten lassen wollen und vorher wissen müssen, was er auf ihrem Rechner darf.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ralph TUI review',
    targetKeywords: [
      'ralph tui',
      'ralph tui test',
      'ralph tui ollama',
      'ralph tui opencode',
      'ai agent loop',
      'ralph tui sandbox',
      'ralph loop terminal',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**Ralph TUI steuert einen Coding-Agenten, den Sie bereits haben; ein Modell ist nicht enthalten.** **Mit dem Claude-Code-Plugin überspringt Version 0.12.1 die Rückfragen, solange Sie das nicht abschalten. Entscheiden Sie vor dem ersten Lauf über eine Sandbox.**',
    quickAnswerTop: {
      de: {
        question: 'Kann man Ralph TUI unbeaufsichtigt laufen lassen?',
        answer: 'Behandeln Sie es wie einen Agenten mit Schreibzugriff. Laut [claude.ts](https://github.com/subsy/ralph-tui/blob/v0.12.1/src/plugins/agents/builtin/claude.ts) übergibt das Claude-Plugin standardmäßig --dangerously-skip-permissions und setzt selbst IS_SANDBOX=1. Laut [Sandbox-Dokumentation](https://ralph-tui.com/docs/configuration/sandbox) ist die Sandbox optional und keine Grenze wie eine virtuelle Maschine.',
        bullets: [
          'Setzen Sie skipPermissions auf false oder starten Sie mit Sandbox, wenn der Agent nicht frei handeln soll.',
          'Nutzen Sie für lange Schleifen einen Wegwerf-Branch oder einen separaten Rechner.',
          'Auch das Plugin für Factory Droid überspringt laut Quellcode standardmäßig die Rückfragen.',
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
        label: 'Vor der Installation von Ralph TUI',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Ralph TUI?',
        anchor: 'what-is-ralph-tui',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Lokale Modelle mit Ralph TUI',
        anchor: 'local-models',
      },
      {
        label: 'Funktionen laut Quellen',
        anchor: 'key-features',
      },
      {
        label: 'Berechtigungen und Datenfluss',
        anchor: 'privacy',
      },
      {
        label: 'Für wen geeignet und für wen nicht',
        anchor: 'who-should-use',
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
            text: 'Ralph TUI ist eine Terminal-Schleife, die Aufgaben aus einer Liste nacheinander an einen Coding-Agenten übergibt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie schreiben die Aufgaben, das Programm startet für jede den Agenten und wartet auf ein Fertig-Signal.',
          },
        ],
        items: [
          'Aktuelles Paket: 0.12.1, am 25. Dezember 2026 auf npm veröffentlicht.',
          'Lizenz: MIT; der Quellcode liegt öffentlich auf GitHub.',
          'Aufgabenquellen: eine prd.json-Datei, Beads, Jira oder Linear.',
          'Lokale Modelle: über OpenCode mit Ollama.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Website, Dokumentation und Quellcode; kein eigener Praxistest von PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Ralph TUI',
        content: '**Prüfen Sie diese Punkte vor der ersten Schleife.**',
        items: [
          'Laufzeitumgebung: Sie brauchen Bun; package.json verlangt 1.3.6 oder neuer, die [Installationsseite](https://ralph-tui.com/docs/getting-started/installation) nennt noch 1.0.0.',
          'Agent: Mindestens ein Agenten-Kommandozeilenwerkzeug muss installiert und angemeldet oder konfiguriert sein.',
          'Dokumentation: Die Website führt auch Amp, Antigravity und Grok auf; diese liegen im Hauptzweig, aber nicht im Paket 0.12.1.',
          'Offene Meldung: [Issue #462](https://github.com/subsy/ralph-tui/issues/462) beschreibt, dass eine abgebrochene Sitzung nach sauberem Stoppen als erledigt gespeichert werden kann.',
          'Das ergänzt diese Seite: Rückfrage-Voreinstellungen, Versionslücke und der Weg zu lokalen Modellen an einem Ort.',
        ],
      },
      overview: {
        id: 'what-is-ralph-tui',
        title: 'Was ist Ralph TUI?',
        content: [
          '**Laut [ralph-tui.com](https://ralph-tui.com) ist es ein Orchestrator für Agenten-Schleifen im Terminal.** Es wählt die nächste Aufgabe, baut aus einer Vorlage einen Prompt, startet den Agenten, prüft die Fertig-Markierung und macht weiter.',
          'Sitzungen lassen sich pausieren und fortsetzen, Aufgaben parallel in Git-Worktrees ausführen und die Ausgaben in der Oberfläche verfolgen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Installiert wird mit Bun; die Website ist [ralph-tui.com](https://ralph-tui.com), der Code liegt bei [subsy/ralph-tui](https://github.com/subsy/ralph-tui).**',
        ],
        columns: [
          'Punkt',
          'Details',
        ],
        rows: [
          {
            Punkt: 'Website',
            Details: '[ralph-tui.com](https://ralph-tui.com)',
          },
          {
            Punkt: 'Installation',
            Details: 'bun install -g ralph-tui',
          },
          {
            Punkt: 'Quellcode',
            Details: '[subsy/ralph-tui](https://github.com/subsy/ralph-tui)',
          },
          {
            Punkt: 'Paket',
            Details: '[npm](https://www.npmjs.com/package/ralph-tui), Version 0.12.1',
          },
          {
            Punkt: 'Preis',
            Details: 'Kostenlos unter MIT-Lizenz; der angebundene Agent kann separat abrechnen',
          },
        ],
        note: 'Ein Terminal und Bun sind nötig. Führen Sie nach der Installation im Projekt ralph-tui setup aus.',
      },
      localModels: {
        id: 'local-models',
        title: 'Lokale Modelle mit Ralph TUI',
        content: [
          '**Lokale Modelle erreicht Ralph TUI über den Agenten, nicht selbst.** Die [Seite zum OpenCode-Plugin](https://ralph-tui.com/docs/plugins/agents/opencode) zeigt eine Einrichtung mit Ollama: agent = "opencode", [agentOptions] provider = "ollama", model = "llama3", nachdem das Modell in Ollama geladen wurde.',
          'Die Dokumentation nennt außerdem Claude Code Router, um Claude-Anfragen an andere Anbieter zu leiten, auch an Ollama. Kleine lokale Modelle können bei langen Agentenaufgaben Mühe haben; laut Dokumentation sind sie womöglich langsamer und schwächer.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: [
          '**Die folgenden Angaben stammen aus Dokumentation und Quellcode; getestet wurde nichts davon.**',
        ],
        items: [
          'Plugins für Claude Code, OpenCode, Codex, Cursor, Gemini, Kiro, GitHub Copilot, Kimi, Factory Droid und Pi.',
          'Vorlagen, die Aufgabendaten in Prompts verwandeln, sowie mitgelieferte Skills zum Schreiben von Aufgabenlisten.',
          'Parallele Ausführung in getrennten Git-Worktrees.',
          'Ein [Fernzugriffsmodus](https://ralph-tui.com/docs/cli/remote), um Instanzen auf anderen Rechnern zu verfolgen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Berechtigungen und Datenfluss',
        content: '**Aufgabentexte und Code gehen dorthin, wohin der angebundene Agent sie sendet.** Ein Cloud-Agent schickt sie an seinen Anbieter; mit einem auf dem eigenen Rechner in Ollama geladenen Modell bleiben die Modellanfragen dort. Laut Quellcode lauscht der Fernzugriff ohne Token nur auf 127.0.0.1 und mit Token auf allen Netzwerkschnittstellen; setzen Sie also Firewall oder TLS-Proxy davor.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet und für wen nicht',
        items: [
          '**Passt gut:** Entwickler mit klar umrissener Aufgabenliste, die bereits einen Kommandozeilen-Agenten nutzen.',
          '**Passt gut:** wer das Schleifenprinzip mit einem lokalen Modell auf einem Extra-Branch ausprobieren will.',
          '**Passt nicht:** wer jede Aktion des Agenten freigeben will oder eine grafische App braucht.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Konkurrenz und Alternativen',
        itemHeadings: true,
        columns: [
          'Werkzeug',
          'Unterschied',
        ],
        rows: [
          {
            Werkzeug: '[opencode](/de/power-local-llm/opencode-review)',
            Unterschied: 'Ein quelloffener Coding-Agent für das Terminal, den Ralph TUI steuern kann.',
          },
          {
            Werkzeug: '[Emdash](/de/power-local-llm/emdash-review)',
            Unterschied: 'Eine Desktop-App, die mehrere Agenten-Kommandozeilenwerkzeuge nebeneinander ausführt.',
          },
          {
            Werkzeug: '[Mission Control](/de/power-local-llm/mission-control-review)',
            Unterschied: 'Ein selbst gehostetes Steuerpult zum Verteilen von Aufgaben und Prüfen der Läufe.',
          },
        ],
        note: 'Funktionen ändern sich; prüfen Sie jedes Projekt. Keines wurde mit Ralph TUI verglichen getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Enthält Ralph TUI ein Modell?',
            a: 'Nein. Es startet einen Agenten, den Sie installieren, und dieser spricht mit dem Modell.',
          },
          {
            q: 'Läuft es unter Windows?',
            a: 'Das Paket lässt sich mit Bun unter Windows installieren, die eingebaute Sandbox wird dort aber nicht direkt unterstützt; die [Sandbox-Seite](https://ralph-tui.com/docs/configuration/sandbox) schlägt WSL2 vor.',
          },
          {
            q: 'Kann die Sandbox bei einem Cloud-Agenten das Netz sperren?',
            a: 'Die Dokumentation warnt, dass --no-network auch die Modellaufrufe blockiert; Cloud-Agenten scheitern dann.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Ralph TUI passt zu Entwicklern, die eine unbeaufsichtigte Aufgabenschleife wollen und akzeptieren, dass der Agent weitreichende Rechte hat, solange sie ihn nicht einschränken. Schalten Sie vorher die Sandbox ein oder skipPermissions aus, arbeiten Sie auf einem eigenen Branch und gleichen Sie Ihre Version mit der Dokumentation ab.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[ralph-tui.com](https://ralph-tui.com) — Überblick und Dokumentation, gelesen am 25. Dezember 2026.',
          '[subsy/ralph-tui](https://github.com/subsy/ralph-tui) — README, Lizenz und Issues.',
          '[claude.ts](https://github.com/subsy/ralph-tui/blob/v0.12.1/src/plugins/agents/builtin/claude.ts) — Rückfrage-Voreinstellungen in Version 0.12.1.',
          '[Sandbox-Dokumentation](https://ralph-tui.com/docs/configuration/sandbox) — was die Sandbox schützt und was nicht.',
          '[Seite zum OpenCode-Plugin](https://ralph-tui.com/docs/plugins/agents/opencode) — Einrichtung lokaler Modelle mit Ollama.',
          '[npm](https://www.npmjs.com/package/ralph-tui) — Version 0.12.1, veröffentlicht am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[opencode](/de/power-local-llm/opencode-review) — Ein quelloffener Coding-Agent für das Terminal, den Ralph TUI steuern kann.',
          '[Emdash](/de/power-local-llm/emdash-review) — Eine Desktop-App, die mehrere Agenten-Kommandozeilenwerkzeuge nebeneinander ausführt.',
          '[Mission Control](/de/power-local-llm/mission-control-review) — Ein selbst gehostetes Steuerpult zum Verteilen von Aufgaben und Prüfen der Läufe.',
          '[Verzeichnis für lokale KI-Software](/de/directory) — der gesamte Katalog lokaler KI-Werkzeuge.',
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
    title: 'Ralph TUI : Claude agit sans demander par défaut',
    seoTitle: 'Ralph TUI : Claude agit sans demander par défaut',
    intro: 'Ralph TUI est un programme en terminal gratuit, sous licence MIT, qui traite une liste de tâches en lançant à répétition un agent de code comme Claude Code ou OpenCode. Cet avis s’appuie sur le site officiel [ralph-tui.com](https://ralph-tui.com), le dépôt, le paquet sur [npm](https://www.npmjs.com/package/ralph-tui) et le code source de la version 0.12.1, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Ralph TUI.',
    metaDescription: 'Ralph TUI lance Claude Code sans demandes d’autorisation par défaut et sa sandbox est à activer. Prérequis, modèles locaux avec Ollama et points ouverts.',
    twitterDescription: 'Avis sur Ralph TUI : ce qui est permis sans surveillance, comment utiliser des modèles locaux et quoi vérifier.',
    audience: 'Développeurs qui veulent qu’un agent de code avance seul dans une liste de tâches et qui doivent d’abord savoir ce qu’il peut faire sur leur machine.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ralph TUI review',
    targetKeywords: [
      'ralph tui',
      'ralph tui avis',
      'ralph tui ollama',
      'ralph tui opencode',
      'boucle agent ia',
      'ralph tui sandbox',
      'ralph loop terminal',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**Ralph TUI pilote un agent de code que vous avez déjà ; il ne contient aucun modèle.** **Avec le plugin Claude Code, la version 0.12.1 ignore les demandes d’autorisation tant que vous ne désactivez pas ce réglage : choisissez une sandbox avant le premier lancement.**',
    quickAnswerTop: {
      fr: {
        question: 'Peut-on laisser Ralph TUI tourner sans surveillance ?',
        answer: 'Considérez-le comme un agent avec accès en écriture. Selon [claude.ts](https://github.com/subsy/ralph-tui/blob/v0.12.1/src/plugins/agents/builtin/claude.ts), le plugin Claude transmet par défaut --dangerously-skip-permissions et définit lui-même IS_SANDBOX=1. La [documentation de la sandbox](https://ralph-tui.com/docs/configuration/sandbox) indique qu’elle est facultative et n’équivaut pas à une machine virtuelle.',
        bullets: [
          'Mettez skipPermissions à false ou activez la sandbox si l’agent ne doit pas agir librement.',
          'Utilisez une branche jetable ou une machine dédiée pour les longues boucles.',
          'Le plugin Factory Droid ignore lui aussi les autorisations par défaut, d’après le code.',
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
        label: 'Avant d’installer Ralph TUI',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Ralph TUI ?',
        anchor: 'what-is-ralph-tui',
      },
      {
        label: 'Obtenir Ralph TUI',
        anchor: 'get-it',
      },
      {
        label: 'Modèles locaux avec Ralph TUI',
        anchor: 'local-models',
      },
      {
        label: 'Fonctions citées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Autorisations et flux de données',
        anchor: 'privacy',
      },
      {
        label: 'Pour qui, et pour qui non',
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
            text: 'Ralph TUI est une boucle en terminal qui confie une à une les tâches d’une liste à un agent de code.',
          },
          {
            type: 'plain-terms',
            text: 'Vous rédigez les tâches, il lance l’agent pour chacune et guette un signal de fin.',
          },
        ],
        items: [
          'Paquet actuel : 0.12.1, publié sur npm le 25 décembre 2026.',
          'Licence : MIT ; le code source est public sur GitHub.',
          'Sources de tâches : un fichier prd.json, Beads, Jira ou Linear.',
          'Modèles locaux : via OpenCode avec Ollama.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après le site, la documentation et le code source ; aucun test pratique de PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Ralph TUI',
        content: '**Vérifiez ces points avant la première boucle.**',
        items: [
          'Environnement : Bun est nécessaire ; package.json demande la version 1.3.6 ou plus, alors que la [page d’installation](https://ralph-tui.com/docs/getting-started/installation) indique encore 1.0.0.',
          'Agent : au moins un outil d’agent en ligne de commande doit être installé et connecté ou configuré.',
          'Documentation : le site cite aussi Amp, Antigravity et Grok, présents sur la branche principale mais absents du paquet 0.12.1.',
          'Signalement ouvert : selon l’[issue #462](https://github.com/subsy/ralph-tui/issues/462), une session interrompue peut être enregistrée comme terminée après un arrêt propre.',
          'Ce que cette page apporte : réglages d’autorisation, écart de version et accès aux modèles locaux réunis.',
        ],
      },
      overview: {
        id: 'what-is-ralph-tui',
        title: 'Qu’est-ce que Ralph TUI ?',
        content: [
          '**Le site [ralph-tui.com](https://ralph-tui.com) le présente comme un orchestrateur de boucles d’agents en terminal.** Il choisit la tâche suivante, construit un prompt à partir d’un modèle, lance l’agent, cherche le marqueur de fin et continue.',
          'Les sessions peuvent être mises en pause et reprises, les tâches exécutées en parallèle dans des worktrees git et la sortie suivie à l’écran.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir Ralph TUI',
        content: [
          '**Le paquet s’installe avec Bun ; le site est [ralph-tui.com](https://ralph-tui.com) et le code se trouve sur [subsy/ralph-tui](https://github.com/subsy/ralph-tui).**',
        ],
        columns: [
          'Élément',
          'Détails',
        ],
        rows: [
          {
            'Élément': 'Site web',
            Détails: '[ralph-tui.com](https://ralph-tui.com)',
          },
          {
            'Élément': 'Installation',
            Détails: 'bun install -g ralph-tui',
          },
          {
            'Élément': 'Code source',
            Détails: '[subsy/ralph-tui](https://github.com/subsy/ralph-tui)',
          },
          {
            'Élément': 'Paquet',
            Détails: '[npm](https://www.npmjs.com/package/ralph-tui), version 0.12.1',
          },
          {
            'Élément': 'Prix',
            Détails: 'Gratuit sous licence MIT ; l’agent connecté peut facturer à part',
          },
        ],
        note: 'Un terminal et Bun sont requis. Après l’installation, lancez ralph-tui setup dans votre projet.',
      },
      localModels: {
        id: 'local-models',
        title: 'Modèles locaux avec Ralph TUI',
        content: [
          '**Ralph TUI atteint les modèles locaux par l’intermédiaire de l’agent.** La [page du plugin OpenCode](https://ralph-tui.com/docs/plugins/agents/opencode) montre une configuration avec Ollama : agent = "opencode", [agentOptions] provider = "ollama", model = "llama3", après avoir téléchargé le modèle dans Ollama.',
          'La documentation cite aussi Claude Code Router pour envoyer les requêtes de Claude vers d’autres fournisseurs, dont Ollama. De petits modèles locaux peuvent peiner sur de longues tâches ; la documentation les dit parfois plus lents et moins capables.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions citées par les sources',
        content: [
          '**Ce qui suit vient de la documentation et du code ; rien n’a été testé.**',
        ],
        items: [
          'Plugins pour Claude Code, OpenCode, Codex, Cursor, Gemini, Kiro, GitHub Copilot, Kimi, Factory Droid et Pi.',
          'Modèles transformant les données des tâches en prompts, et compétences fournies pour rédiger des listes de tâches.',
          'Exécution parallèle dans des worktrees git distincts.',
          'Un [mode distant](https://ralph-tui.com/docs/cli/remote) pour suivre des instances sur d’autres machines.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Autorisations et flux de données',
        content: '**Vos tâches et votre code vont là où l’agent connecté les envoie.** Un agent cloud les transmet à son fournisseur ; avec un modèle téléchargé dans Ollama sur votre ordinateur, les requêtes au modèle y restent. D’après le code, l’écoute distante se limite à 127.0.0.1 sans jeton et s’ouvre à toutes les interfaces réseau dès qu’un jeton est défini : placez un pare-feu ou un proxy TLS devant.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui, et pour qui non',
        items: [
          '**Pour vous :** si vous avez un backlog bien défini et utilisez déjà un agent en ligne de commande.',
          '**Pour vous :** si vous voulez essayer la boucle avec un modèle local sur une branche à part.',
          '**À éviter :** si vous voulez valider chaque action de l’agent ou préférez une application graphique.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        columns: [
          'Outil',
          'Différence',
        ],
        rows: [
          {
            Outil: '[opencode](/fr/power-local-llm/opencode-review)',
            Différence: 'Un agent de code open source en terminal, que Ralph TUI peut piloter.',
          },
          {
            Outil: '[Emdash](/fr/power-local-llm/emdash-review)',
            Différence: 'Une application de bureau qui exécute plusieurs agents en ligne de commande côte à côte.',
          },
          {
            Outil: '[Mission Control](/fr/power-local-llm/mission-control-review)',
            Différence: 'Un tableau de bord auto-hébergé pour distribuer des tâches et relire les exécutions.',
          },
        ],
        note: 'Les fonctions évoluent ; vérifiez chaque projet. Aucun n’a été testé face à Ralph TUI.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Ralph TUI contient-il un modèle ?',
            a: 'Non. Il lance un agent que vous installez, et c’est cet agent qui dialogue avec le modèle.',
          },
          {
            q: 'Fonctionne-t-il sous Windows ?',
            a: 'Le paquet s’installe avec Bun sous Windows, mais la sandbox intégrée n’y est pas prise en charge nativement ; la [page sandbox](https://ralph-tui.com/docs/configuration/sandbox) propose WSL2.',
          },
          {
            q: 'La sandbox peut-elle couper le réseau avec un agent cloud ?',
            a: 'La documentation prévient que --no-network bloque aussi les appels au modèle : les agents cloud échouent alors.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Ralph TUI convient aux développeurs qui veulent une boucle de tâches sans surveillance et acceptent que l’agent dispose de droits étendus tant qu’ils ne les limitent pas. Activez la sandbox ou désactivez skipPermissions, travaillez sur une branche séparée et comparez votre version à la documentation.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[ralph-tui.com](https://ralph-tui.com) — présentation et documentation, consultées le 25 décembre 2026.',
          '[subsy/ralph-tui](https://github.com/subsy/ralph-tui) — README, licence et tickets.',
          '[claude.ts](https://github.com/subsy/ralph-tui/blob/v0.12.1/src/plugins/agents/builtin/claude.ts) — réglages d’autorisation de la version 0.12.1.',
          '[Documentation de la sandbox](https://ralph-tui.com/docs/configuration/sandbox) — ce qu’elle protège ou non.',
          '[Page du plugin OpenCode](https://ralph-tui.com/docs/plugins/agents/opencode) — modèles locaux avec Ollama.',
          '[npm](https://www.npmjs.com/package/ralph-tui) — version 0.12.1, publiée le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[opencode](/fr/power-local-llm/opencode-review) — Un agent de code open source en terminal, que Ralph TUI peut piloter.',
          '[Emdash](/fr/power-local-llm/emdash-review) — Une application de bureau qui exécute plusieurs agents en ligne de commande côte à côte.',
          '[Mission Control](/fr/power-local-llm/mission-control-review) — Un tableau de bord auto-hébergé pour distribuer des tâches et relire les exécutions.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'Ralph TUI: Claude actúa sin pedir permiso por defecto',
    seoTitle: 'Ralph TUI: Claude actúa sin pedir permiso por defecto',
    intro: 'Ralph TUI es un programa de terminal gratuito, con licencia MIT, que recorre una lista de tareas ejecutando una y otra vez un agente de programación como Claude Code u OpenCode. Esta reseña se basa en el sitio oficial [ralph-tui.com](https://ralph-tui.com), el repositorio, el paquete en [npm](https://www.npmjs.com/package/ralph-tui) y el código de la versión 0.12.1, consultados el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'Ralph TUI ejecuta Claude Code sin pedir permisos por defecto y su sandbox es opcional. Requisitos, modelos locales con Ollama y puntos abiertos.',
    twitterDescription: 'Reseña de Ralph TUI: qué puede hacer sin supervisión, cómo usar modelos locales y qué revisar antes.',
    audience: 'Desarrolladores que quieren que un agente avance solo por una lista de tareas y necesitan saber antes qué puede hacer en su equipo.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ralph TUI review',
    targetKeywords: [
      'ralph tui',
      'ralph tui reseña',
      'ralph tui ollama',
      'ralph tui opencode',
      'bucle de agentes ia',
      'ralph tui sandbox',
      'ralph loop terminal',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**Ralph TUI maneja un agente de programación que ya tienes; no incluye ningún modelo.** **Con el plugin de Claude Code, la versión 0.12.1 se salta las solicitudes de permiso mientras no lo desactives, así que decide sobre el sandbox antes de la primera ejecución.**',
    quickAnswerTop: {
      es: {
        question: '¿Se puede dejar Ralph TUI trabajando solo?',
        answer: 'Trátalo como un agente con permiso de escritura. Según [claude.ts](https://github.com/subsy/ralph-tui/blob/v0.12.1/src/plugins/agents/builtin/claude.ts), el plugin de Claude pasa por defecto --dangerously-skip-permissions y define él mismo IS_SANDBOX=1. La [documentación del sandbox](https://ralph-tui.com/docs/configuration/sandbox) dice que es opcional y que no es un límite como el de una máquina virtual.',
        bullets: [
          'Pon skipPermissions en false o activa el sandbox si el agente no debe actuar con libertad.',
          'Usa una rama desechable o un equipo aparte para bucles largos.',
          'El plugin de Factory Droid también omite los permisos por defecto, según el código.',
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
        label: 'Antes de instalar Ralph TUI',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Ralph TUI?',
        anchor: 'what-is-ralph-tui',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Modelos locales con Ralph TUI',
        anchor: 'local-models',
      },
      {
        label: 'Funciones según las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Permisos y flujo de datos',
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
            text: 'Ralph TUI es un bucle de terminal que entrega una a una las tareas de una lista a un agente de programación.',
          },
          {
            type: 'plain-terms',
            text: 'Tú escribes las tareas, él arranca el agente para cada una y espera una señal de fin.',
          },
        ],
        items: [
          'Paquete actual: 0.12.1, publicado en npm el 25 de diciembre de 2026.',
          'Licencia: MIT; el código es público en GitHub.',
          'Origen de tareas: un archivo prd.json, Beads, Jira o Linear.',
          'Modelos locales: mediante OpenCode con Ollama.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en el sitio, la documentación y el código; sin pruebas prácticas de PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Ralph TUI',
        content: '**Revisa estos puntos antes del primer bucle.**',
        items: [
          'Entorno: necesitas Bun; package.json pide la versión 1.3.6 o superior, mientras la [página de instalación](https://ralph-tui.com/docs/getting-started/installation) aún dice 1.0.0.',
          'Agente: debe haber al menos una herramienta de agente en línea de comandos instalada y con sesión iniciada o configurada.',
          'Documentación: el sitio también menciona Amp, Antigravity y Grok, que están en la rama principal pero no en el paquete 0.12.1.',
          'Aviso abierto: según la [incidencia #462](https://github.com/subsy/ralph-tui/issues/462), una sesión interrumpida puede guardarse como completada tras una parada ordenada.',
          'Lo que añade esta página: permisos por defecto, desfase de versiones y la ruta a modelos locales en un solo sitio.',
        ],
      },
      overview: {
        id: 'what-is-ralph-tui',
        title: '¿Qué es Ralph TUI?',
        content: [
          '**El sitio [ralph-tui.com](https://ralph-tui.com) lo describe como un orquestador de bucles de agentes en terminal.** Elige la siguiente tarea, construye un prompt a partir de una plantilla, ejecuta el agente, busca la marca de fin y sigue.',
          'Las sesiones se pueden pausar y reanudar, las tareas ejecutar en paralelo con worktrees de git y ver la salida del agente en la interfaz.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**El paquete se instala con Bun; el sitio es [ralph-tui.com](https://ralph-tui.com) y el código está en [subsy/ralph-tui](https://github.com/subsy/ralph-tui).**',
        ],
        columns: [
          'Elemento',
          'Detalles',
        ],
        rows: [
          {
            Elemento: 'Sitio web',
            Detalles: '[ralph-tui.com](https://ralph-tui.com)',
          },
          {
            Elemento: 'Instalación',
            Detalles: 'bun install -g ralph-tui',
          },
          {
            Elemento: 'Código',
            Detalles: '[subsy/ralph-tui](https://github.com/subsy/ralph-tui)',
          },
          {
            Elemento: 'Paquete',
            Detalles: '[npm](https://www.npmjs.com/package/ralph-tui), versión 0.12.1',
          },
          {
            Elemento: 'Precio',
            Detalles: 'Gratis con licencia MIT; el agente que conectes puede cobrar aparte',
          },
        ],
        note: 'Se necesitan una terminal y Bun. Tras instalar, ejecuta ralph-tui setup dentro de tu proyecto.',
      },
      localModels: {
        id: 'local-models',
        title: 'Modelos locales con Ralph TUI',
        content: [
          '**Ralph TUI llega a los modelos locales a través del agente, no por sí solo.** La [página del plugin de OpenCode](https://ralph-tui.com/docs/plugins/agents/opencode) muestra una configuración con Ollama: agent = "opencode", [agentOptions] provider = "ollama", model = "llama3", después de descargar el modelo en Ollama.',
          'La documentación también menciona Claude Code Router para enviar las peticiones de Claude a otros proveedores, incluido Ollama. Los modelos locales pequeños pueden tener dificultades en tareas largas; según la documentación, pueden ser más lentos y menos capaces.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones según las fuentes',
        content: [
          '**Lo siguiente procede de la documentación y el código; nada se ha probado.**',
        ],
        items: [
          'Plugins para Claude Code, OpenCode, Codex, Cursor, Gemini, Kiro, GitHub Copilot, Kimi, Factory Droid y Pi.',
          'Plantillas que convierten los datos de cada tarea en prompts, con habilidades incluidas para redactar listas de tareas.',
          'Ejecución en paralelo en worktrees de git separados.',
          'Un [modo remoto](https://ralph-tui.com/docs/cli/remote) para vigilar instancias en otros equipos.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Permisos y flujo de datos',
        content: '**Tus tareas y tu código van adonde los envíe el agente conectado.** Un agente en la nube los manda a su proveedor; con un modelo descargado en Ollama en tu propio equipo, las peticiones al modelo se quedan ahí. Según el código, la escucha remota se limita a 127.0.0.1 sin token y se abre a todas las interfaces de red cuando hay un token, así que pon un cortafuegos o un proxy TLS delante.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es y para quién no',
        items: [
          '**Encaja:** desarrolladores con un backlog bien definido que ya usan un agente de línea de comandos.',
          '**Encaja:** quien quiera probar el bucle con un modelo local en una rama aparte.',
          '**No encaja:** quien quiera aprobar cada acción del agente o necesite una aplicación gráfica.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        columns: [
          'Herramienta',
          'En qué se diferencia',
        ],
        rows: [
          {
            Herramienta: '[opencode](/es/power-local-llm/opencode-review)',
            'En qué se diferencia': 'Un agente de programación de código abierto para terminal, que Ralph TUI puede manejar.',
          },
          {
            Herramienta: '[Emdash](/es/power-local-llm/emdash-review)',
            'En qué se diferencia': 'Una aplicación de escritorio que ejecuta varios agentes de línea de comandos a la vez.',
          },
          {
            Herramienta: '[Mission Control](/es/power-local-llm/mission-control-review)',
            'En qué se diferencia': 'Un panel autoalojado para repartir tareas y revisar ejecuciones.',
          },
        ],
        note: 'Las funciones cambian; revisa cada proyecto. Ninguno se ha probado frente a Ralph TUI.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Ralph TUI incluye un modelo?',
            a: 'No. Arranca un agente que instalas tú, y ese agente habla con el modelo.',
          },
          {
            q: '¿Funciona en Windows?',
            a: 'El paquete se instala con Bun en Windows, pero el sandbox integrado no es compatible de forma nativa; la [página del sandbox](https://ralph-tui.com/docs/configuration/sandbox) propone WSL2.',
          },
          {
            q: '¿Puede el sandbox cortar la red con un agente en la nube?',
            a: 'La documentación avisa de que --no-network bloquea también las llamadas al modelo, así que los agentes en la nube fallan.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Ralph TUI sirve a desarrolladores que quieren un bucle de tareas sin supervisión y aceptan que el agente tenga permisos amplios si no los limitan. Antes de usarlo, activa el sandbox o desactiva skipPermissions, trabaja en una rama aparte y compara tu versión con la documentación.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[ralph-tui.com](https://ralph-tui.com) — descripción y documentación, consultadas el 25 de diciembre de 2026.',
          '[subsy/ralph-tui](https://github.com/subsy/ralph-tui) — README, licencia e incidencias.',
          '[claude.ts](https://github.com/subsy/ralph-tui/blob/v0.12.1/src/plugins/agents/builtin/claude.ts) — permisos por defecto en la versión 0.12.1.',
          '[Documentación del sandbox](https://ralph-tui.com/docs/configuration/sandbox) — qué protege y qué no.',
          '[Página del plugin de OpenCode](https://ralph-tui.com/docs/plugins/agents/opencode) — modelos locales con Ollama.',
          '[npm](https://www.npmjs.com/package/ralph-tui) — versión 0.12.1, publicada el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[opencode](/es/power-local-llm/opencode-review) — Un agente de programación de código abierto para terminal, que Ralph TUI puede manejar.',
          '[Emdash](/es/power-local-llm/emdash-review) — Una aplicación de escritorio que ejecuta varios agentes de línea de comandos a la vez.',
          '[Mission Control](/es/power-local-llm/mission-control-review) — Un panel autoalojado para repartir tareas y revisar ejecuciones.',
          '[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'Ralph TUI: o Claude age sem pedir permissão por padrão',
    seoTitle: 'Ralph TUI: o Claude age sem pedir permissão por padrão',
    intro: 'O Ralph TUI é um programa de terminal gratuito, sob licença MIT, que percorre uma lista de tarefas executando repetidamente um agente de código como o Claude Code ou o OpenCode. Esta análise se baseia no site oficial [ralph-tui.com](https://ralph-tui.com), no repositório, no pacote no [npm](https://www.npmjs.com/package/ralph-tui) e no código da versão 0.12.1, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Ralph TUI.',
    metaDescription: 'O Ralph TUI roda o Claude Code sem pedir permissões por padrão e a sandbox é opcional. Requisitos, modelos locais com Ollama e pontos em aberto.',
    twitterDescription: 'Análise do Ralph TUI: o que ele faz sem supervisão, como usar modelos locais e o que conferir antes.',
    audience: 'Desenvolvedores que querem um agente avançando sozinho por uma lista de tarefas e precisam saber antes o que ele pode fazer no computador.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ralph TUI review',
    targetKeywords: [
      'ralph tui',
      'ralph tui análise',
      'ralph tui ollama',
      'ralph tui opencode',
      'loop de agentes ia',
      'ralph tui sandbox',
      'ralph loop terminal',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**O Ralph TUI comanda um agente de código que você já tem; não inclui modelo.** **Com o plugin do Claude Code, a versão 0.12.1 ignora os pedidos de permissão enquanto você não desativar isso, então decida sobre a sandbox antes da primeira execução.**',
    quickAnswerTop: {
      pt: {
        question: 'Dá para deixar o Ralph TUI rodando sozinho?',
        answer: 'Trate-o como um agente com permissão de escrita. Segundo o [claude.ts](https://github.com/subsy/ralph-tui/blob/v0.12.1/src/plugins/agents/builtin/claude.ts), o plugin do Claude passa por padrão --dangerously-skip-permissions e define ele mesmo IS_SANDBOX=1. A [documentação da sandbox](https://ralph-tui.com/docs/configuration/sandbox) diz que ela é opcional e não é uma barreira como a de uma máquina virtual.',
        bullets: [
          'Coloque skipPermissions em false ou ative a sandbox se o agente não deve agir livremente.',
          'Use um branch descartável ou um computador separado em loops longos.',
          'O plugin do Factory Droid também ignora as permissões por padrão, segundo o código.',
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
        label: 'Antes de instalar o Ralph TUI',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Ralph TUI?',
        anchor: 'what-is-ralph-tui',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Modelos locais com o Ralph TUI',
        anchor: 'local-models',
      },
      {
        label: 'Recursos citados pelas fontes',
        anchor: 'key-features',
      },
      {
        label: 'Permissões e fluxo de dados',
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
            text: 'O Ralph TUI é um loop de terminal que entrega, uma a uma, as tarefas de uma lista a um agente de código.',
          },
          {
            type: 'plain-terms',
            text: 'Você escreve as tarefas, ele inicia o agente para cada uma e espera um sinal de conclusão.',
          },
        ],
        items: [
          'Pacote atual: 0.12.1, publicado no npm em 25 de dezembro de 2026.',
          'Licença: MIT; o código é público no GitHub.',
          'Fontes de tarefas: arquivo prd.json, Beads, Jira ou Linear.',
          'Modelos locais: por meio do OpenCode com Ollama.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base no site, na documentação e no código; sem teste prático da PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Ralph TUI',
        content: '**Confira estes pontos antes do primeiro loop.**',
        items: [
          'Ambiente: é preciso ter o Bun; o package.json pede 1.3.6 ou superior, enquanto a [página de instalação](https://ralph-tui.com/docs/getting-started/installation) ainda diz 1.0.0.',
          'Agente: pelo menos uma ferramenta de agente em linha de comando precisa estar instalada e conectada ou configurada.',
          'Documentação: o site também cita Amp, Antigravity e Grok, que estão no branch principal mas não no pacote 0.12.1.',
          'Relato em aberto: segundo a [issue #462](https://github.com/subsy/ralph-tui/issues/462), uma sessão interrompida pode ser salva como concluída após uma parada normal.',
          'O que esta página acrescenta: permissões padrão, defasagem de versão e o caminho para modelos locais em um só lugar.',
        ],
      },
      overview: {
        id: 'what-is-ralph-tui',
        title: 'O que é o Ralph TUI?',
        content: [
          '**O site [ralph-tui.com](https://ralph-tui.com) o descreve como um orquestrador de loops de agentes no terminal.** Ele escolhe a próxima tarefa, monta um prompt a partir de um modelo, roda o agente, procura o marcador de conclusão e segue.',
          'Dá para pausar e retomar sessões, rodar tarefas em paralelo com worktrees do git e acompanhar a saída do agente na interface.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O pacote é instalado com o Bun; o site é [ralph-tui.com](https://ralph-tui.com) e o código está em [subsy/ralph-tui](https://github.com/subsy/ralph-tui).**',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Site',
            Detalhes: '[ralph-tui.com](https://ralph-tui.com)',
          },
          {
            Item: 'Instalação',
            Detalhes: 'bun install -g ralph-tui',
          },
          {
            Item: 'Código',
            Detalhes: '[subsy/ralph-tui](https://github.com/subsy/ralph-tui)',
          },
          {
            Item: 'Pacote',
            Detalhes: '[npm](https://www.npmjs.com/package/ralph-tui), versão 0.12.1',
          },
          {
            Item: 'Preço',
            Detalhes: 'Gratuito sob licença MIT; o agente conectado pode cobrar à parte',
          },
        ],
        note: 'São necessários um terminal e o Bun. Depois de instalar, rode ralph-tui setup no seu projeto.',
      },
      localModels: {
        id: 'local-models',
        title: 'Modelos locais com o Ralph TUI',
        content: [
          '**O Ralph TUI chega aos modelos locais pelo agente, não sozinho.** A [página do plugin OpenCode](https://ralph-tui.com/docs/plugins/agents/opencode) mostra uma configuração com Ollama: agent = "opencode", [agentOptions] provider = "ollama", model = "llama3", depois de baixar o modelo no Ollama.',
          'A documentação também cita o Claude Code Router para enviar as requisições do Claude a outros provedores, incluindo o Ollama. Modelos locais pequenos podem sofrer em tarefas longas; segundo a documentação, podem ser mais lentos e menos capazes.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Recursos citados pelas fontes',
        content: [
          '**O que segue vem da documentação e do código; nada foi testado.**',
        ],
        items: [
          'Plugins para Claude Code, OpenCode, Codex, Cursor, Gemini, Kiro, GitHub Copilot, Kimi, Factory Droid e Pi.',
          'Modelos que transformam os dados das tarefas em prompts, com habilidades incluídas para escrever listas de tarefas.',
          'Execução paralela em worktrees do git separados.',
          'Um [modo remoto](https://ralph-tui.com/docs/cli/remote) para acompanhar instâncias em outras máquinas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Permissões e fluxo de dados',
        content: '**Suas tarefas e seu código vão para onde o agente conectado os enviar.** Um agente em nuvem os manda ao provedor; com um modelo baixado no Ollama do seu próprio computador, as requisições ao modelo ficam nele. Segundo o código, a escuta remota fica em 127.0.0.1 sem token e abre em todas as interfaces de rede quando há um token; use firewall ou proxy TLS na frente.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve e para quem não',
        items: [
          '**Serve bem:** quem tem um backlog bem definido e já usa um agente de linha de comando.',
          '**Serve bem:** quem quer testar o loop com um modelo local em um branch separado.',
          '**Não serve:** quem quer aprovar cada ação do agente ou precisa de um aplicativo gráfico.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        columns: [
          'Ferramenta',
          'No que difere',
        ],
        rows: [
          {
            Ferramenta: '[opencode](/pt/power-local-llm/opencode-review)',
            'No que difere': 'Um agente de código aberto para terminal, que o Ralph TUI pode comandar.',
          },
          {
            Ferramenta: '[Emdash](/pt/power-local-llm/emdash-review)',
            'No que difere': 'Um app de desktop que roda vários agentes de linha de comando lado a lado.',
          },
          {
            Ferramenta: '[Mission Control](/pt/power-local-llm/mission-control-review)',
            'No que difere': 'Um painel auto-hospedado para distribuir tarefas e revisar execuções.',
          },
        ],
        note: 'Os recursos mudam; confira cada projeto. Nenhum foi testado em comparação com o Ralph TUI.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Ralph TUI inclui um modelo?',
            a: 'Não. Ele inicia um agente que você instala, e é esse agente que fala com o modelo.',
          },
          {
            q: 'Funciona no Windows?',
            a: 'O pacote é instalado com o Bun no Windows, mas a sandbox embutida não tem suporte nativo; a [página da sandbox](https://ralph-tui.com/docs/configuration/sandbox) sugere o WSL2.',
          },
          {
            q: 'A sandbox pode cortar a rede com um agente em nuvem?',
            a: 'A documentação avisa que --no-network bloqueia também as chamadas ao modelo, e os agentes em nuvem falham.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Ralph TUI atende desenvolvedores que querem um loop de tarefas sem supervisão e aceitam que o agente tenha permissões amplas se não forem limitadas. Antes de usar, ative a sandbox ou desligue skipPermissions, trabalhe em um branch separado e compare sua versão com a documentação.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[ralph-tui.com](https://ralph-tui.com) — visão geral e documentação, lidas em 25 de dezembro de 2026.',
          '[subsy/ralph-tui](https://github.com/subsy/ralph-tui) — README, licença e issues.',
          '[claude.ts](https://github.com/subsy/ralph-tui/blob/v0.12.1/src/plugins/agents/builtin/claude.ts) — permissões padrão na versão 0.12.1.',
          '[Documentação da sandbox](https://ralph-tui.com/docs/configuration/sandbox) — o que ela protege e o que não.',
          '[Página do plugin OpenCode](https://ralph-tui.com/docs/plugins/agents/opencode) — modelos locais com Ollama.',
          '[npm](https://www.npmjs.com/package/ralph-tui) — versão 0.12.1, publicada em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[opencode](/pt/power-local-llm/opencode-review) — Um agente de código aberto para terminal, que o Ralph TUI pode comandar.',
          '[Emdash](/pt/power-local-llm/emdash-review) — Um app de desktop que roda vários agentes de linha de comando lado a lado.',
          '[Mission Control](/pt/power-local-llm/mission-control-review) — Um painel auto-hospedado para distribuir tarefas e revisar execuções.',
          '[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'Ralph TUIは既定でClaudeの権限確認を省略',
    seoTitle: 'Ralph TUIは既定でClaudeの権限確認を省略',
    intro: 'Ralph TUIは、Claude CodeやOpenCodeなどのコーディングエージェントを繰り返し起動してタスク一覧を順に処理する、MITライセンスの無料ターミナルツールです。本レビューは公式サイト[ralph-tui.com](https://ralph-tui.com)、リポジトリ、[npm](https://www.npmjs.com/package/ralph-tui)のパッケージ、バージョン0.12.1のソースコードを2026年12月25日に確認した内容に基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'Ralph TUIは既定でClaude Codeの権限確認を省略し、サンドボックスは任意設定です。必要環境、Ollamaでのローカルモデル利用、注意点をまとめます。',
    twitterDescription: 'Ralph TUIレビュー：無人実行で許される操作、ローカルモデルの使い方、事前の確認点。',
    audience: 'エージェントにタスク一覧を自律的に進めさせたい開発者で、まず自分のPCで何ができるのかを知りたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ralph TUI review',
    targetKeywords: [
      'ralph tui',
      'ralph tui レビュー',
      'ralph tui ollama',
      'ralph tui opencode',
      'AIエージェント ループ',
      'ralph tui サンドボックス',
      'ralph loop',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**Ralph TUIは手元のコーディングエージェントを動かすツールで、モデルは含みません。** **Claude Codeプラグインでは、0.12.1は無効にしない限り権限確認を省略します。初回実行の前にサンドボックスの方針を決めてください。**',
    quickAnswerTop: {
      ja: {
        question: 'Ralph TUIを無人で動かしても大丈夫ですか？',
        answer: '書き込み権限を持つエージェントとして扱ってください。[claude.ts](https://github.com/subsy/ralph-tui/blob/v0.12.1/src/plugins/agents/builtin/claude.ts)によると、Claudeプラグインは既定で--dangerously-skip-permissionsを渡し、IS_SANDBOX=1を自ら設定します。[サンドボックスの文書](https://ralph-tui.com/docs/configuration/sandbox)では、サンドボックスは任意で、仮想マシンのような境界ではないとされています。',
        bullets: [
          '自由に動かしたくない場合は、skipPermissionsをfalseにするかサンドボックスを有効にします。',
          '長時間のループは使い捨てのブランチや別のPCで行いましょう。',
          'ソース上、Factory Droidプラグインも既定で権限確認を省略します。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡単な回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Ralph TUIをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Ralph TUIとは',
        anchor: 'what-is-ralph-tui',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'Ralph TUIでローカルモデルを使う',
        anchor: 'local-models',
      },
      {
        label: '情報源に記載された機能',
        anchor: 'key-features',
      },
      {
        label: '権限とデータの流れ',
        anchor: 'privacy',
      },
      {
        label: '向いている人と向いていない人',
        anchor: 'who-should-use',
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
            text: 'Ralph TUIは、一覧のタスクを1件ずつコーディングエージェントに渡すターミナル上のループです。',
          },
          {
            type: 'plain-terms',
            text: 'タスクを書いておけば、1件ごとにエージェントを起動し、完了の合図を待ちます。',
          },
        ],
        items: [
          '現行パッケージは0.12.1で、2026年12月25日にnpmで公開されました。',
          'ライセンスはMITで、ソースはGitHubで公開されています。',
          'タスクの供給元はprd.json、Beads、Jira、Linearです。',
          'ローカルモデルはOpenCodeとOllama経由で使えます。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公式サイト、文書、ソースコードに基づく内容で、PromptQuorumの実機テストはありません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Ralph TUIをインストールする前に',
        content: '**最初のループの前に次の点を確認してください。**',
        items: [
          '実行環境：Bunが必要です。package.jsonは1.3.6以上を要求しますが、[インストールページ](https://ralph-tui.com/docs/getting-started/installation)には1.0.0と書かれたままです。',
          'エージェント：少なくとも1つのCLIエージェントをインストールし、ログインまたは設定しておく必要があります。',
          '文書：サイトにはAmp、Antigravity、Grokも載っていますが、メインブランチにはあっても0.12.1のパッケージには含まれません。',
          '未解決の報告：[issue #462](https://github.com/subsy/ralph-tui/issues/462)は、中断したセッションが正常停止後に完了として保存されることがあると指摘しています。',
          '本ページの補足：権限の既定値、バージョンの差、ローカルモデルへの経路をまとめて確認できます。',
        ],
      },
      overview: {
        id: 'what-is-ralph-tui',
        title: 'Ralph TUIとは',
        content: [
          '**[ralph-tui.com](https://ralph-tui.com)はこれを、ターミナル向けのAIエージェントループ制御ツールと説明しています。**次のタスクを選び、テンプレートからプロンプトを作り、エージェントを実行し、完了の目印を確認して次へ進みます。',
          'セッションの一時停止と再開、git worktreeを使った並列実行、画面上でのエージェント出力の確認ができます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Bunでインストールします。公式サイトは[ralph-tui.com](https://ralph-tui.com)、ソースは[subsy/ralph-tui](https://github.com/subsy/ralph-tui)です。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '内容': '[ralph-tui.com](https://ralph-tui.com)',
          },
          {
            '項目': 'インストール',
            '内容': 'bun install -g ralph-tui',
          },
          {
            '項目': 'ソース',
            '内容': '[subsy/ralph-tui](https://github.com/subsy/ralph-tui)',
          },
          {
            '項目': 'パッケージ',
            '内容': '[npm](https://www.npmjs.com/package/ralph-tui)、バージョン0.12.1',
          },
          {
            '項目': '価格',
            '内容': 'MITライセンスで無料。接続するエージェント側で別途課金される場合があります',
          },
        ],
        note: 'ターミナルとBunが必要です。インストール後、プロジェクト内でralph-tui setupを実行します。',
      },
      localModels: {
        id: 'local-models',
        title: 'Ralph TUIでローカルモデルを使う',
        content: [
          '**ローカルモデルはRalph TUI単体ではなく、エージェント経由で使います。**[OpenCodeプラグインのページ](https://ralph-tui.com/docs/plugins/agents/opencode)には、Ollamaでモデルを取得した後の設定例があります：agent = "opencode", [agentOptions] provider = "ollama", model = "llama3"。',
          '文書では、Claudeへの要求をOllamaなど他の提供元へ回す手段としてClaude Code Routerも挙げています。小型のローカルモデルは長いエージェント作業で苦戦することがあり、文書も遅くなったり能力が劣ったりする可能性に触れています。',
        ],
      },
      features: {
        id: 'key-features',
        title: '情報源に記載された機能',
        content: [
          '**以下は文書とソースコードの情報で、いずれもテストしていません。**',
        ],
        items: [
          'Claude Code、OpenCode、Codex、Cursor、Gemini、Kiro、GitHub Copilot、Kimi、Factory Droid、Piのプラグイン。',
          'タスク情報をプロンプトに変換するテンプレートと、タスク一覧を書くための同梱スキル。',
          '別々のgit worktreeでの並列実行。',
          '他のマシンのインスタンスを監視する[リモートモード](https://ralph-tui.com/docs/cli/remote)。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '権限とデータの流れ',
        content: '**タスクの内容とコードは、接続したエージェントの送信先に渡ります。**クラウド型エージェントは提供元に送り、自分のPCのOllamaに取得したモデルを使う場合、モデルへの要求はそのPCに留まります。ソース上、リモート待ち受けはトークンなしでは127.0.0.1のみ、トークン設定後は全ネットワークインターフェースで受け付けるため、公開する前にファイアウォールやTLSプロキシを用意してください。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人と向いていない人',
        items: [
          '**向いている：**タスクが明確に整理され、すでにCLIのコーディングエージェントを使っている開発者。',
          '**向いている：**別ブランチでローカルモデルを使い、ループ方式を試したい方。',
          '**向いていない：**エージェントの操作を都度承認したい方や、GUIアプリが必要な方。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合と代替',
        itemHeadings: true,
        columns: [
          'ツール',
          '違い',
        ],
        rows: [
          {
            'ツール': '[opencode](/ja/power-local-llm/opencode-review)',
            '違い': 'Ralph TUIから操作できる、ターミナル向けのオープンソースのコーディングエージェント。',
          },
          {
            'ツール': '[Emdash](/ja/power-local-llm/emdash-review)',
            '違い': '複数のCLIエージェントを並べて実行するデスクトップアプリ。',
          },
          {
            'ツール': '[Mission Control](/ja/power-local-llm/mission-control-review)',
            '違い': 'タスクを割り振り、実行結果を確認するセルフホストの管理画面。',
          },
        ],
        note: '機能は変わります。各プロジェクトを確認してください。Ralph TUIとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Ralph TUIにモデルは含まれますか？',
            a: 'いいえ。別途インストールしたエージェントを起動し、モデルとの通信はそのエージェントが行います。',
          },
          {
            q: 'Windowsで使えますか？',
            a: 'WindowsでもBunでインストールできますが、内蔵サンドボックスはネイティブ非対応です。[サンドボックスのページ](https://ralph-tui.com/docs/configuration/sandbox)はWSL2を案内しています。',
          },
          {
            q: 'クラウドエージェントでネットワークを遮断できますか？',
            a: '文書では、--no-networkはモデルへの通信も止めるため、クラウドエージェントは失敗すると警告しています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Ralph TUIは無人のタスクループを求め、制限しなければエージェントが広い権限を持つことを理解できる開発者向けです。使う前にサンドボックスを有効にするかskipPermissionsを無効にし、別ブランチで作業して、入れたバージョンと文書の差を確認してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[ralph-tui.com](https://ralph-tui.com) — 概要と文書（2026年12月25日確認）。',
          '[subsy/ralph-tui](https://github.com/subsy/ralph-tui) — README、ライセンス、issue。',
          '[claude.ts](https://github.com/subsy/ralph-tui/blob/v0.12.1/src/plugins/agents/builtin/claude.ts) — 0.12.1の権限の既定値。',
          '[サンドボックスの文書](https://ralph-tui.com/docs/configuration/sandbox) — 保護できる範囲と限界。',
          '[OpenCodeプラグインのページ](https://ralph-tui.com/docs/plugins/agents/opencode) — Ollamaでのローカルモデル設定。',
          '[npm](https://www.npmjs.com/package/ralph-tui) — バージョン0.12.1、2026年12月25日公開。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[opencode](/ja/power-local-llm/opencode-review) — Ralph TUIから操作できる、ターミナル向けのオープンソースのコーディングエージェント。',
          '[Emdash](/ja/power-local-llm/emdash-review) — 複数のCLIエージェントを並べて実行するデスクトップアプリ。',
          '[Mission Control](/ja/power-local-llm/mission-control-review) — タスクを割り振り、実行結果を確認するセルフホストの管理画面。',
          '[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    title: 'Ralph TUI 默认跳过 Claude 权限确认须知',
    seoTitle: 'Ralph TUI 默认跳过 Claude 权限确认须知',
    intro: 'Ralph TUI 是一款免费的 MIT 许可终端工具，反复启动 Claude Code 或 OpenCode 等编程智能体，逐项处理任务清单。本评测基于官网 [ralph-tui.com](https://ralph-tui.com)、代码仓库、[npm](https://www.npmjs.com/package/ralph-tui) 上的软件包以及 0.12.1 版源代码，读取日期为 2026年12月25日；PromptQuorum 没有安装或测试过 Ralph TUI。',
    metaDescription: 'Ralph TUI 默认让 Claude Code 跳过权限确认，沙箱需要自行开启。本文说明运行要求、通过 Ollama 使用本地模型的方法，以及使用前应核实的问题。',
    twitterDescription: 'Ralph TUI 评测：无人值守时默认允许什么、如何使用本地模型、使用前要查什么。',
    audience: '希望编程智能体自动完成任务清单、但要先弄清它在自己电脑上能做什么的开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ralph TUI review',
    targetKeywords: [
      'ralph tui',
      'ralph tui 评测',
      'ralph tui ollama',
      'ralph tui opencode',
      'AI智能体循环',
      'ralph tui 沙箱',
      'ralph loop',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**Ralph TUI 只负责驱动你已有的编程智能体，本身不带模型。** **使用 Claude Code 插件时，0.12.1 版默认跳过权限确认，除非你手动关闭；首次运行前请先决定是否启用沙箱。**',
    quickAnswerTop: {
      zh: {
        question: '可以让 Ralph TUI 无人值守运行吗？',
        answer: '请把它当作拥有写入权限的智能体。据 [claude.ts](https://github.com/subsy/ralph-tui/blob/v0.12.1/src/plugins/agents/builtin/claude.ts)，Claude 插件默认传入 --dangerously-skip-permissions，并自行设置 IS_SANDBOX=1。[沙箱文档](https://ralph-tui.com/docs/configuration/sandbox)称沙箱是可选功能，且并非虚拟机级别的隔离。',
        bullets: [
          '若不希望智能体自由操作，请将 skipPermissions 设为 false 或启用沙箱。',
          '长时间循环请使用可丢弃的分支或单独的机器。',
          '源代码显示 Factory Droid 插件同样默认跳过权限确认。',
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
        label: '安装 Ralph TUI 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Ralph TUI 是什么？',
        anchor: 'what-is-ralph-tui',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '用 Ralph TUI 运行本地模型',
        anchor: 'local-models',
      },
      {
        label: '来源中提到的功能',
        anchor: 'key-features',
      },
      {
        label: '权限与数据流向',
        anchor: 'privacy',
      },
      {
        label: '适合与不适合的人群',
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
            text: 'Ralph TUI 是一个终端循环工具，把清单中的任务逐个交给编程智能体。',
          },
          {
            type: 'plain-terms',
            text: '你写好任务，它为每项任务启动智能体，并等待完成信号。',
          },
        ],
        items: [
          '当前软件包为 0.12.1，2026年12月25日发布到 npm。',
          '许可证为 MIT，源代码在 GitHub 公开。',
          '任务来源：prd.json 文件、Beads、Jira 或 Linear。',
          '本地模型：通过 OpenCode 搭配 Ollama 使用。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据官网、文档和源代码整理，PromptQuorum 未做实测。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Ralph TUI 之前',
        content: '**首次运行循环前请核对以下几点。**',
        items: [
          '运行环境：需要 Bun；package.json 要求 1.3.6 或更高版本，而[安装页面](https://ralph-tui.com/docs/getting-started/installation)仍写着 1.0.0。',
          '智能体：至少需安装一个命令行智能体，并完成登录或配置。',
          '文档：官网还列出了 Amp、Antigravity 和 Grok，它们在主分支中，但不在 0.12.1 软件包内。',
          '未解决的报告：[issue #462](https://github.com/subsy/ralph-tui/issues/462) 称正常停止后，被中断的会话可能被记录为已完成。',
          '本页补充：把默认权限、版本差异和本地模型接入方式放在一起说明。',
        ],
      },
      overview: {
        id: 'what-is-ralph-tui',
        title: 'Ralph TUI 是什么？',
        content: [
          '**[ralph-tui.com](https://ralph-tui.com) 称其为终端中的 AI 智能体循环编排器。**它挑选下一项任务，用模板生成提示词，运行智能体，检查完成标记后继续。',
          '支持暂停和恢复会话、用 git worktree 并行执行任务，并在界面中查看智能体输出。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**用 Bun 安装软件包；官网为 [ralph-tui.com](https://ralph-tui.com)，代码在 [subsy/ralph-tui](https://github.com/subsy/ralph-tui)。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': '官网',
            '说明': '[ralph-tui.com](https://ralph-tui.com)',
          },
          {
            '项目': '安装命令',
            '说明': 'bun install -g ralph-tui',
          },
          {
            '项目': '源代码',
            '说明': '[subsy/ralph-tui](https://github.com/subsy/ralph-tui)',
          },
          {
            '项目': '软件包',
            '说明': '[npm](https://www.npmjs.com/package/ralph-tui)，版本 0.12.1',
          },
          {
            '项目': '价格',
            '说明': 'MIT 许可，免费；所连接的智能体可能另行收费',
          },
        ],
        note: '需要终端和 Bun。安装后在项目目录中运行 ralph-tui setup。',
      },
      localModels: {
        id: 'local-models',
        title: '用 Ralph TUI 运行本地模型',
        content: [
          '**Ralph TUI 通过智能体使用本地模型，而不是自己运行。**[OpenCode 插件页面](https://ralph-tui.com/docs/plugins/agents/opencode)给出了 Ollama 配置示例：在 Ollama 中拉取模型后设置 agent = "opencode", [agentOptions] provider = "ollama", model = "llama3"。',
          '文档还提到可用 Claude Code Router 把 Claude 请求转到其他服务商，包括 Ollama。小型本地模型处理长任务可能吃力，文档也说它们可能更慢、能力更弱。',
        ],
      },
      features: {
        id: 'key-features',
        title: '来源中提到的功能',
        content: [
          '**以下内容来自文档和源代码，均未实测。**',
        ],
        items: [
          '支持 Claude Code、OpenCode、Codex、Cursor、Gemini、Kiro、GitHub Copilot、Kimi、Factory Droid 和 Pi 插件。',
          '用模板把任务数据变成提示词，并附带编写任务清单的技能。',
          '在独立的 git worktree 中并行执行。',
          '[远程模式](https://ralph-tui.com/docs/cli/remote)可查看其他机器上的实例。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '权限与数据流向',
        content: '**任务内容和代码会发往所连接智能体的目的地。**云端智能体会发送给其服务商；使用本机 Ollama 中已下载的模型时，模型请求留在本机。源代码显示，远程监听在未设置令牌时只绑定 127.0.0.1，设置令牌后绑定所有网络接口，对外开放前请配置防火墙或 TLS 代理。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合与不适合的人群',
        items: [
          '**适合：**任务清单清晰、已在使用命令行编程智能体的开发者。',
          '**适合：**想在独立分支上用本地模型尝试循环模式的人。',
          '**不适合：**希望逐项批准智能体操作，或需要图形界面应用的人。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        columns: [
          '工具',
          '区别',
        ],
        rows: [
          {
            '工具': '[opencode](/zh/power-local-llm/opencode-review)',
            '区别': '开源的终端编程智能体，Ralph TUI 可以驱动它。',
          },
          {
            '工具': '[Emdash](/zh/power-local-llm/emdash-review)',
            '区别': '可并排运行多个命令行智能体的桌面应用。',
          },
          {
            '工具': '[Mission Control](/zh/power-local-llm/mission-control-review)',
            '区别': '自托管的控制面板，用于分派任务和复查运行结果。',
          },
        ],
        note: '功能会变化，请查阅各项目说明；上述工具均未与 Ralph TUI 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Ralph TUI 自带模型吗？',
            a: '不带。它启动你安装的智能体，由智能体与模型通信。',
          },
          {
            q: '能在 Windows 上运行吗？',
            a: '软件包可在 Windows 上用 Bun 安装，但内置沙箱不支持原生 Windows；[沙箱页面](https://ralph-tui.com/docs/configuration/sandbox)建议使用 WSL2。',
          },
          {
            q: '使用云端智能体时能用沙箱断网吗？',
            a: '文档提醒 --no-network 也会阻断模型调用，云端智能体会因此失败。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Ralph TUI 适合想要无人值守任务循环、并明白不加限制时智能体权限很大的开发者。使用前请启用沙箱或关闭 skipPermissions，在单独分支上工作，并把安装的版本与文档对照。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[ralph-tui.com](https://ralph-tui.com) — 概述与文档，2026年12月25日读取。',
          '[subsy/ralph-tui](https://github.com/subsy/ralph-tui) — README、许可证与问题列表。',
          '[claude.ts](https://github.com/subsy/ralph-tui/blob/v0.12.1/src/plugins/agents/builtin/claude.ts) — 0.12.1 版的默认权限设置。',
          '[沙箱文档](https://ralph-tui.com/docs/configuration/sandbox) — 沙箱能保护与不能保护的内容。',
          '[OpenCode 插件页面](https://ralph-tui.com/docs/plugins/agents/opencode) — 用 Ollama 配置本地模型。',
          '[npm](https://www.npmjs.com/package/ralph-tui) — 0.12.1 版，2026年12月25日发布。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[opencode](/zh/power-local-llm/opencode-review) — 开源的终端编程智能体，Ralph TUI 可以驱动它。',
          '[Emdash](/zh/power-local-llm/emdash-review) — 可并排运行多个命令行智能体的桌面应用。',
          '[Mission Control](/zh/power-local-llm/mission-control-review) — 自托管的控制面板，用于分派任务和复查运行结果。',
          '[本地 AI 软件目录](/zh/directory) — 全部本地 AI 工具。',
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
    title: 'Ralph TUI يتخطى تأكيدات أذونات Claude بشكل افتراضي',
    seoTitle: 'Ralph TUI يتخطى تأكيدات أذونات Claude بشكل افتراضي',
    intro: 'Ralph TUI برنامج طرفية مجاني برخصة MIT ينجز قائمة مهام بتشغيل وكيل برمجة مثل Claude Code أو OpenCode مرة بعد مرة. تستند هذه المراجعة إلى الموقع الرسمي [ralph-tui.com](https://ralph-tui.com) والمستودع والحزمة على [npm](https://www.npmjs.com/package/ralph-tui) وشيفرة الإصدار 0.12.1، وقد قرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum البرنامج ولم تختبره.',
    metaDescription: 'يشغّل Ralph TUI وكيل Claude Code دون طلب أذونات افتراضيًا، والعزل اختياري. المتطلبات والنماذج المحلية عبر Ollama والنقاط المفتوحة.',
    twitterDescription: 'مراجعة Ralph TUI: ما يُسمح به دون إشراف، وكيفية استخدام النماذج المحلية، وما يجب فحصه أولًا.',
    audience: 'مطورون يريدون وكيلًا ينجز قائمة مهام بمفرده ويحتاجون أولًا إلى معرفة ما يمكنه فعله على أجهزتهم.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ralph TUI review',
    targetKeywords: [
      'ralph tui',
      'مراجعة ralph tui',
      'ralph tui ollama',
      'ralph tui opencode',
      'حلقة وكلاء الذكاء الاصطناعي',
      'ralph tui sandbox',
      'ralph loop',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**يدير Ralph TUI وكيل برمجة لديك مسبقًا ولا يتضمن نموذجًا.** **مع إضافة Claude Code يتخطى الإصدار 0.12.1 طلبات الأذونات ما لم تعطّل ذلك، لذا قرر أمر العزل قبل التشغيل الأول.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكن ترك Ralph TUI يعمل دون مراقبة؟',
        answer: 'عامله كوكيل لديه صلاحية الكتابة. وفق [claude.ts](https://github.com/subsy/ralph-tui/blob/v0.12.1/src/plugins/agents/builtin/claude.ts) تمرر إضافة Claude افتراضيًا --dangerously-skip-permissions وتضبط IS_SANDBOX=1 بنفسها. وتقول [وثائق العزل](https://ralph-tui.com/docs/configuration/sandbox) إن العزل اختياري وليس حدًا كحدود الآلة الافتراضية.',
        bullets: [
          'اضبط skipPermissions على false أو فعّل العزل إن لم ترد أن يتصرف الوكيل بحرية.',
          'استخدم فرعًا يمكن التخلص منه أو جهازًا منفصلًا للحلقات الطويلة.',
          'تتخطى إضافة Factory Droid الأذونات افتراضيًا أيضًا وفق الشيفرة.',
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
        label: 'قبل تثبيت Ralph TUI',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Ralph TUI؟',
        anchor: 'what-is-ralph-tui',
      },
      {
        label: 'طرق الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'النماذج المحلية مع Ralph TUI',
        anchor: 'local-models',
      },
      {
        label: 'الوظائف المذكورة في المصادر',
        anchor: 'key-features',
      },
      {
        label: 'الأذونات ومسار البيانات',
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
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ralph TUI حلقة في الطرفية تسلّم مهام القائمة واحدة بعد أخرى إلى وكيل برمجة.',
          },
          {
            type: 'plain-terms',
            text: 'تكتب المهام فيشغّل الوكيل لكل منها وينتظر إشارة الإنجاز.',
          },
        ],
        items: [
          'الحزمة الحالية 0.12.1، نُشرت على npm في 25 ديسمبر 2026.',
          'الرخصة MIT والشيفرة علنية على GitHub.',
          'مصادر المهام: ملف prd.json أو Beads أو Jira أو Linear.',
          'النماذج المحلية: عبر OpenCode مع Ollama.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى الموقع والوثائق والشيفرة؛ لم تُجرِ PromptQuorum اختبارًا عمليًا.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Ralph TUI',
        content: '**تحقق من هذه النقاط قبل الحلقة الأولى.**',
        items: [
          'بيئة التشغيل: تحتاج إلى Bun؛ يطلب package.json الإصدار 1.3.6 أو أحدث، بينما لا تزال [صفحة التثبيت](https://ralph-tui.com/docs/getting-started/installation) تذكر 1.0.0.',
          'الوكيل: يلزم تثبيت أداة وكيل واحدة على الأقل لسطر الأوامر مع تسجيل الدخول أو الإعداد.',
          'الوثائق: يذكر الموقع أيضًا Amp وAntigravity وGrok، وهي في الفرع الرئيسي لكنها ليست في حزمة 0.12.1.',
          'بلاغ مفتوح: تقول [القضية #462](https://github.com/subsy/ralph-tui/issues/462) إن جلسة متوقفة قد تُحفظ على أنها مكتملة بعد إيقاف عادي.',
          'ما تضيفه هذه الصفحة: الأذونات الافتراضية وفارق الإصدارات وطريق النماذج المحلية في موضع واحد.',
        ],
      },
      overview: {
        id: 'what-is-ralph-tui',
        title: 'ما هو Ralph TUI؟',
        content: [
          '**يصفه موقع [ralph-tui.com](https://ralph-tui.com) بأنه منسق حلقات لوكلاء الذكاء الاصطناعي في الطرفية.** يختار المهمة التالية ويبني أمرًا من قالب ويشغّل الوكيل ويبحث عن علامة الإنجاز ثم يتابع.',
          'يمكنك إيقاف الجلسات واستئنافها وتنفيذ المهام بالتوازي في worktrees من git ومتابعة مخرجات الوكيل في الواجهة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول عليه',
        content: [
          '**ثبّت الحزمة باستخدام Bun؛ الموقع [ralph-tui.com](https://ralph-tui.com) والشيفرة على [subsy/ralph-tui](https://github.com/subsy/ralph-tui).**',
        ],
        columns: [
          'البند',
          'التفاصيل',
        ],
        rows: [
          {
            'البند': 'الموقع',
            'التفاصيل': '[ralph-tui.com](https://ralph-tui.com)',
          },
          {
            'البند': 'التثبيت',
            'التفاصيل': 'bun install -g ralph-tui',
          },
          {
            'البند': 'الشيفرة',
            'التفاصيل': '[subsy/ralph-tui](https://github.com/subsy/ralph-tui)',
          },
          {
            'البند': 'الحزمة',
            'التفاصيل': '[npm](https://www.npmjs.com/package/ralph-tui)، الإصدار 0.12.1',
          },
          {
            'البند': 'السعر',
            'التفاصيل': 'مجاني برخصة MIT؛ وقد يحاسبك الوكيل الموصول على حدة',
          },
        ],
        note: 'تحتاج إلى طرفية وBun. بعد التثبيت شغّل ralph-tui setup داخل مشروعك.',
      },
      localModels: {
        id: 'local-models',
        title: 'النماذج المحلية مع Ralph TUI',
        content: [
          '**يصل Ralph TUI إلى النماذج المحلية عبر الوكيل لا بنفسه.** تعرض [صفحة إضافة OpenCode](https://ralph-tui.com/docs/plugins/agents/opencode) إعدادًا مع Ollama: agent = "opencode", [agentOptions] provider = "ollama", model = "llama3" بعد تنزيل النموذج في Ollama.',
          'تذكر الوثائق كذلك Claude Code Router لتوجيه طلبات Claude إلى مزودين آخرين منهم Ollama. وقد تتعثر النماذج المحلية الصغيرة في المهام الطويلة، وتقول الوثائق إنها قد تكون أبطأ وأقل قدرة.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'الوظائف المذكورة في المصادر',
        content: [
          '**ما يلي مأخوذ من الوثائق والشيفرة ولم يُختبر.**',
        ],
        items: [
          'إضافات لـ Claude Code وOpenCode وCodex وCursor وGemini وKiro وGitHub Copilot وKimi وFactory Droid وPi.',
          'قوالب تحول بيانات المهمة إلى أوامر، مع مهارات مضمنة لكتابة قوائم المهام.',
          'تنفيذ متوازٍ في worktrees منفصلة.',
          '[وضع بعيد](https://ralph-tui.com/docs/cli/remote) لمتابعة النسخ العاملة على أجهزة أخرى.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الأذونات ومسار البيانات',
        content: '**تذهب مهامك وشيفرتك إلى حيث يرسلها الوكيل الموصول.** يرسلها الوكيل السحابي إلى مزوده، أما مع نموذج منزَّل في Ollama على جهازك فتبقى طلبات النموذج عليه. ووفق الشيفرة يقتصر الاستماع البعيد على 127.0.0.1 دون رمز، ويفتح على كل واجهات الشبكة عند ضبط رمز، فضع جدارًا ناريًا أو وكيل TLS أمامه.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب ولمن لا يناسب',
        items: [
          '**مناسب:** لمطورين لديهم قائمة مهام واضحة ويستخدمون وكيلًا من سطر الأوامر.',
          '**مناسب:** لمن يريد تجربة أسلوب الحلقة بنموذج محلي على فرع منفصل.',
          '**غير مناسب:** لمن يريد الموافقة على كل إجراء أو يحتاج تطبيقًا رسوميًا.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        columns: [
          'الأداة',
          'وجه الاختلاف',
        ],
        rows: [
          {
            'الأداة': '[opencode](/ar/power-local-llm/opencode-review)',
            'وجه الاختلاف': 'وكيل برمجة مفتوح المصدر للطرفية يمكن لـ Ralph TUI تشغيله.',
          },
          {
            'الأداة': '[Emdash](/ar/power-local-llm/emdash-review)',
            'وجه الاختلاف': 'تطبيق مكتبي يشغّل عدة وكلاء سطر أوامر جنبًا إلى جنب.',
          },
          {
            'الأداة': '[Mission Control](/ar/power-local-llm/mission-control-review)',
            'وجه الاختلاف': 'لوحة تحكم ذاتية الاستضافة لتوزيع المهام ومراجعة عمليات التنفيذ.',
          },
        ],
        note: 'تتغير الوظائف، فراجع كل مشروع. لم يُختبر أي منها مقابل Ralph TUI.',
      },
      faq: {
        id: 'faq',
        title: 'أسئلة شائعة',
        faqs: [
          {
            q: 'هل يتضمن Ralph TUI نموذجًا؟',
            a: 'لا. يشغّل وكيلًا تثبّته أنت، والوكيل هو الذي يتواصل مع النموذج.',
          },
          {
            q: 'هل يعمل على Windows؟',
            a: 'تُثبَّت الحزمة بـ Bun على Windows، لكن العزل المدمج غير مدعوم أصليًا هناك؛ تقترح [صفحة العزل](https://ralph-tui.com/docs/configuration/sandbox) استخدام WSL2.',
          },
          {
            q: 'هل يمكن للعزل قطع الشبكة مع وكيل سحابي؟',
            a: 'تحذر الوثائق من أن --no-network يحجب طلبات النموذج أيضًا، فيفشل الوكيل السحابي.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Ralph TUI المطورين الذين يريدون حلقة مهام دون إشراف ويقبلون أن للوكيل صلاحيات واسعة ما لم يقيدوها. قبل استخدامه فعّل العزل أو عطّل skipPermissions، واعمل على فرع منفصل، وقارن الإصدار المثبت بالوثائق.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[ralph-tui.com](https://ralph-tui.com) — نظرة عامة ووثائق، قرئت في 25 ديسمبر 2026.',
          '[subsy/ralph-tui](https://github.com/subsy/ralph-tui) — README والرخصة والقضايا.',
          '[claude.ts](https://github.com/subsy/ralph-tui/blob/v0.12.1/src/plugins/agents/builtin/claude.ts) — الأذونات الافتراضية في الإصدار 0.12.1.',
          '[وثائق العزل](https://ralph-tui.com/docs/configuration/sandbox) — ما يحميه العزل وما لا يحميه.',
          '[صفحة إضافة OpenCode](https://ralph-tui.com/docs/plugins/agents/opencode) — إعداد النماذج المحلية مع Ollama.',
          '[npm](https://www.npmjs.com/package/ralph-tui) — الإصدار 0.12.1، نُشر في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[opencode](/ar/power-local-llm/opencode-review) — وكيل برمجة مفتوح المصدر للطرفية يمكن لـ Ralph TUI تشغيله.',
          '[Emdash](/ar/power-local-llm/emdash-review) — تطبيق مكتبي يشغّل عدة وكلاء سطر أوامر جنبًا إلى جنب.',
          '[Mission Control](/ar/power-local-llm/mission-control-review) — لوحة تحكم ذاتية الاستضافة لتوزيع المهام ومراجعة عمليات التنفيذ.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — القائمة الكاملة لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Ralph TUI는 기본으로 Claude 권한 확인을 건너뜀',
    seoTitle: 'Ralph TUI는 기본으로 Claude 권한 확인을 건너뜀',
    intro: 'Ralph TUI는 Claude Code나 OpenCode 같은 코딩 에이전트를 반복 실행해 작업 목록을 처리하는 MIT 라이선스의 무료 터미널 프로그램입니다. 이 리뷰는 공식 사이트 [ralph-tui.com](https://ralph-tui.com), 저장소, [npm](https://www.npmjs.com/package/ralph-tui) 패키지와 0.12.1 버전 소스 코드를 2026년 12월 25일에 확인한 내용에 근거합니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Ralph TUI는 기본 설정에서 Claude Code의 권한 확인을 건너뛰며 샌드박스는 선택 사항입니다. 요구 사항, Ollama 로컬 모델, 남은 확인점을 정리했습니다.',
    twitterDescription: 'Ralph TUI 리뷰: 무인 실행 시 허용되는 범위, 로컬 모델 사용법, 먼저 확인할 점.',
    audience: '에이전트가 작업 목록을 혼자 처리하기를 원하면서, 먼저 내 컴퓨터에서 무엇을 할 수 있는지 알아야 하는 개발자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Ralph TUI review',
    targetKeywords: [
      'ralph tui',
      'ralph tui 리뷰',
      'ralph tui ollama',
      'ralph tui opencode',
      'AI 에이전트 루프',
      'ralph tui 샌드박스',
      'ralph loop',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**Ralph TUI는 이미 가진 코딩 에이전트를 구동할 뿐 모델을 포함하지 않습니다.** **Claude Code 플러그인의 경우 0.12.1은 끄지 않으면 권한 확인을 건너뛰므로, 첫 실행 전에 샌드박스 사용 여부를 정하시기 바랍니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Ralph TUI를 사람 없이 실행해도 됩니까?',
        answer: '쓰기 권한이 있는 에이전트로 취급하셔야 합니다. [claude.ts](https://github.com/subsy/ralph-tui/blob/v0.12.1/src/plugins/agents/builtin/claude.ts)에 따르면 Claude 플러그인은 기본으로 --dangerously-skip-permissions를 전달하고 IS_SANDBOX=1을 직접 설정합니다. [샌드박스 문서](https://ralph-tui.com/docs/configuration/sandbox)는 샌드박스가 선택 사항이며 가상 머신 수준의 경계가 아니라고 설명합니다.',
        bullets: [
          '에이전트가 자유롭게 행동하지 않기를 원하면 skipPermissions를 false로 하거나 샌드박스를 켜십시오.',
          '긴 루프는 버려도 되는 브랜치나 별도 컴퓨터에서 실행하십시오.',
          '소스상 Factory Droid 플러그인도 기본으로 권한 확인을 건너뜁니다.',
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
        label: 'Ralph TUI 설치 전 확인 사항',
        anchor: 'before-you-install',
      },
      {
        label: 'Ralph TUI란?',
        anchor: 'what-is-ralph-tui',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: 'Ralph TUI에서 로컬 모델 사용',
        anchor: 'local-models',
      },
      {
        label: '출처에 나온 기능',
        anchor: 'key-features',
      },
      {
        label: '권한과 데이터 흐름',
        anchor: 'privacy',
      },
      {
        label: '적합한 사용자와 부적합한 사용자',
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
            text: 'Ralph TUI는 목록의 작업을 하나씩 코딩 에이전트에 넘기는 터미널 루프입니다.',
          },
          {
            type: 'plain-terms',
            text: '작업을 적어 두면 각 작업마다 에이전트를 실행하고 완료 신호를 기다립니다.',
          },
        ],
        items: [
          '현재 패키지는 0.12.1이며 2026년 12월 25일 npm에 게시되었습니다.',
          '라이선스는 MIT이며 소스는 GitHub에 공개되어 있습니다.',
          '작업 소스: prd.json 파일, Beads, Jira, Linear.',
          '로컬 모델: OpenCode와 Ollama를 통해 사용합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '공식 사이트, 문서, 소스 코드에 근거하며 PromptQuorum의 직접 테스트는 없습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Ralph TUI 설치 전 확인 사항',
        content: '**첫 루프를 돌리기 전에 다음을 확인하십시오.**',
        items: [
          '실행 환경: Bun이 필요합니다. package.json은 1.3.6 이상을 요구하지만 [설치 페이지](https://ralph-tui.com/docs/getting-started/installation)에는 아직 1.0.0으로 적혀 있습니다.',
          '에이전트: 명령줄 에이전트 도구가 하나 이상 설치되고 로그인 또는 설정되어 있어야 합니다.',
          '문서: 사이트에는 Amp, Antigravity, Grok도 있으나 메인 브랜치에만 있고 0.12.1 패키지에는 없습니다.',
          '미해결 보고: [이슈 #462](https://github.com/subsy/ralph-tui/issues/462)는 정상 중지 후 중단된 세션이 완료로 저장될 수 있다고 합니다.',
          '이 페이지의 추가 정보: 권한 기본값, 버전 차이, 로컬 모델 연결 방법을 한곳에 모았습니다.',
        ],
      },
      overview: {
        id: 'what-is-ralph-tui',
        title: 'Ralph TUI란?',
        content: [
          '**[ralph-tui.com](https://ralph-tui.com)는 이를 터미널용 AI 에이전트 루프 오케스트레이터라고 설명합니다.** 다음 작업을 고르고 템플릿으로 프롬프트를 만들어 에이전트를 실행한 뒤 완료 표시를 확인하고 넘어갑니다.',
          '세션 일시 중지와 재개, git worktree를 이용한 병렬 실행, 화면에서 에이전트 출력 확인이 가능합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Bun으로 패키지를 설치합니다. 사이트는 [ralph-tui.com](https://ralph-tui.com), 코드는 [subsy/ralph-tui](https://github.com/subsy/ralph-tui)에 있습니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '내용': '[ralph-tui.com](https://ralph-tui.com)',
          },
          {
            '항목': '설치',
            '내용': 'bun install -g ralph-tui',
          },
          {
            '항목': '소스',
            '내용': '[subsy/ralph-tui](https://github.com/subsy/ralph-tui)',
          },
          {
            '항목': '패키지',
            '내용': '[npm](https://www.npmjs.com/package/ralph-tui), 버전 0.12.1',
          },
          {
            '항목': '가격',
            '내용': 'MIT 라이선스 무료. 연결한 에이전트는 별도 과금될 수 있습니다',
          },
        ],
        note: '터미널과 Bun이 필요합니다. 설치 후 프로젝트에서 ralph-tui setup을 실행하십시오.',
      },
      localModels: {
        id: 'local-models',
        title: 'Ralph TUI에서 로컬 모델 사용',
        content: [
          '**Ralph TUI는 에이전트를 통해 로컬 모델을 사용합니다.** [OpenCode 플러그인 페이지](https://ralph-tui.com/docs/plugins/agents/opencode)에는 Ollama에서 모델을 받은 뒤의 설정 예가 있습니다: agent = "opencode", [agentOptions] provider = "ollama", model = "llama3".',
          '문서는 Claude 요청을 Ollama 등 다른 제공자로 보내는 방법으로 Claude Code Router도 언급합니다. 작은 로컬 모델은 긴 에이전트 작업에서 어려움을 겪을 수 있으며, 문서도 더 느리고 성능이 낮을 수 있다고 밝힙니다.',
        ],
      },
      features: {
        id: 'key-features',
        title: '출처에 나온 기능',
        content: [
          '**다음은 문서와 소스 코드에서 가져온 내용이며 테스트하지 않았습니다.**',
        ],
        items: [
          'Claude Code, OpenCode, Codex, Cursor, Gemini, Kiro, GitHub Copilot, Kimi, Factory Droid, Pi 플러그인.',
          '작업 데이터를 프롬프트로 바꾸는 템플릿과 작업 목록 작성용 기본 스킬.',
          '분리된 git worktree에서의 병렬 실행.',
          '다른 컴퓨터의 인스턴스를 확인하는 [원격 모드](https://ralph-tui.com/docs/cli/remote).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '권한과 데이터 흐름',
        content: '**작업 내용과 코드는 연결한 에이전트가 보내는 곳으로 전달됩니다.** 클라우드 에이전트는 제공자에게 보내고, 내 컴퓨터의 Ollama에 받은 모델을 쓰면 모델 요청이 그 컴퓨터에 머뭅니다. 소스상 원격 수신은 토큰이 없으면 127.0.0.1에만, 토큰을 설정하면 모든 네트워크 인터페이스에 바인딩되므로 외부에 열기 전에 방화벽이나 TLS 프록시를 두십시오.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자와 부적합한 사용자',
        items: [
          '**적합:** 작업 목록이 명확하고 이미 명령줄 코딩 에이전트를 쓰는 개발자.',
          '**적합:** 별도 브랜치에서 로컬 모델로 루프 방식을 시험하려는 분.',
          '**부적합:** 에이전트의 모든 동작을 직접 승인하거나 그래픽 앱이 필요한 분.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '경쟁 도구와 대안',
        itemHeadings: true,
        columns: [
          '도구',
          '차이점',
        ],
        rows: [
          {
            '도구': '[opencode](/ko/power-local-llm/opencode-review)',
            '차이점': 'Ralph TUI가 구동할 수 있는 오픈소스 터미널 코딩 에이전트입니다.',
          },
          {
            '도구': '[Emdash](/ko/power-local-llm/emdash-review)',
            '차이점': '여러 명령줄 에이전트를 나란히 실행하는 데스크톱 앱입니다.',
          },
          {
            '도구': '[Mission Control](/ko/power-local-llm/mission-control-review)',
            '차이점': '작업을 배정하고 실행 결과를 검토하는 셀프 호스팅 관리 화면입니다.',
          },
        ],
        note: '기능은 바뀔 수 있으니 각 프로젝트를 확인하십시오. Ralph TUI와 비교 테스트한 적은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Ralph TUI에 모델이 포함되어 있습니까?',
            a: '아닙니다. 사용자가 설치한 에이전트를 실행하며, 모델과의 통신은 에이전트가 맡습니다.',
          },
          {
            q: 'Windows에서 동작합니까?',
            a: 'Windows에서도 Bun으로 설치할 수 있지만 내장 샌드박스는 기본 지원되지 않습니다. [샌드박스 페이지](https://ralph-tui.com/docs/configuration/sandbox)는 WSL2를 권합니다.',
          },
          {
            q: '클라우드 에이전트에서 샌드박스로 네트워크를 차단할 수 있습니까?',
            a: '문서는 --no-network가 모델 호출도 막으므로 클라우드 에이전트가 실패한다고 경고합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Ralph TUI는 무인 작업 루프를 원하고, 제한하지 않으면 에이전트 권한이 넓다는 점을 받아들이는 개발자에게 맞습니다. 사용 전에 샌드박스를 켜거나 skipPermissions를 끄고, 별도 브랜치에서 작업하며, 설치한 버전을 문서와 대조하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[ralph-tui.com](https://ralph-tui.com) — 개요와 문서, 2026년 12월 25일 확인.',
          '[subsy/ralph-tui](https://github.com/subsy/ralph-tui) — README, 라이선스, 이슈.',
          '[claude.ts](https://github.com/subsy/ralph-tui/blob/v0.12.1/src/plugins/agents/builtin/claude.ts) — 0.12.1의 권한 기본값.',
          '[샌드박스 문서](https://ralph-tui.com/docs/configuration/sandbox) — 보호 범위와 한계.',
          '[OpenCode 플러그인 페이지](https://ralph-tui.com/docs/plugins/agents/opencode) — Ollama 로컬 모델 설정.',
          '[npm](https://www.npmjs.com/package/ralph-tui) — 버전 0.12.1, 2026년 12월 25일 게시.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[opencode](/ko/power-local-llm/opencode-review) — Ralph TUI가 구동할 수 있는 오픈소스 터미널 코딩 에이전트입니다.',
          '[Emdash](/ko/power-local-llm/emdash-review) — 여러 명령줄 에이전트를 나란히 실행하는 데스크톱 앱입니다.',
          '[Mission Control](/ko/power-local-llm/mission-control-review) — 작업을 배정하고 실행 결과를 검토하는 셀프 호스팅 관리 화면입니다.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
