// roborev Review — slug: roborev-review
// Sources read 2026-12-25, no hands-on testing: github.com/kenn-io/roborev (README, docs/, issues, releases), docs.ollama.com/cloud. roborev.io robots.txt disallows ClaudeBot, so the repository docs were used. Release 0.80.0 (2026-12-23). Stale warning off.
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
    title: 'roborev: Its Local Ollama Example Uses a Cloud Model',
    seoTitle: 'roborev: Its Local Ollama Example Uses a Cloud Model',
    intro: 'roborev is a free, MIT-licensed tool that reviews every Git commit in the background with a coding agent you already use. This review is based on the official repository [kenn-io/roborev](https://github.com/kenn-io/roborev) (README and documentation files) and the releases, read on 25 December 2026; the official site is [roborev.io](https://roborev.io). PromptQuorum has not installed or tested roborev.',
    metaDescription: 'roborev reviews each commit with your coding agent. Its README Ollama example uses a cloud model: what stays local, requirements and open points.',
    twitterDescription: 'roborev review: what a local model setup really needs, what the agents may run and what is still open.',
    audience: 'Developers who let AI agents write code and want every commit checked, and who care where that code is sent.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'roborev review',
    targetKeywords: [
      'roborev',
      'roborev review',
      'roborev ollama',
      'roborev local model',
      'ai code review git hook',
      'roborev claude code',
      'roborev codex',
    ],
    current_models_mentioned: [
      'GLM-5.1',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    originalSource: 'https://roborev.io',
    nugget: {
      angle: 'the local Ollama example uses a cloud model',
      fact: 'The README example labelled local Ollama for reviews uses glm-5.1:cloud; Ollama’s documentation says cloud models run on Ollama’s cloud service.',
      sourceUrl: 'https://github.com/kenn-io/roborev#routing-claude-code-to-a-proxy-ollama-litellm-etc',
      readDate: '2026-12-25',
    },
    leadAnswerBlock: '**roborev does not contain a model: it starts a coding agent to review your commits.** **For a local setup, pick a model that is really stored on your machine, because the README example ends in :cloud.**',
    quickAnswerTop: {
      en: {
        question: 'Is the README’s Ollama example really local?',
        answer: 'No, not as written. The [README](https://github.com/kenn-io/roborev#routing-claude-code-to-a-proxy-ollama-litellm-etc) labels it "local Ollama for reviews" but uses the model glm-5.1:cloud@http://127.0.0.1:11434. [Ollama](https://docs.ollama.com/cloud) states that cloud models run on its cloud service, so replace the tag with a model you have pulled.',
        bullets: [
          'The documented local route is Claude Code pointed at a loopback address.',
          'Reviews of diffs and commit messages go to whatever that agent is configured with.',
          'Review agents may run read-only git and shell commands.',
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
        label: 'Before You Install roborev',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is roborev?',
        anchor: 'what-is-roborev',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Local Models With roborev',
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
            text: 'roborev is a background reviewer that checks each new commit using your existing AI coding agent.',
          },
          {
            type: 'plain-terms',
            text: 'You install a Git hook, commit as usual, and findings appear in a terminal or browser view.',
          },
        ],
        items: [
          'Current release: [0.80.0](https://github.com/kenn-io/roborev/releases/tag/v0.80.0), published 23 December 2026.',
          'Licence: MIT; the repository belongs to the kenn-io organisation.',
          'Platforms: macOS, Linux and Windows.',
          'Agents listed include Codex, Claude Code, Gemini, Copilot, OpenCode, Cursor, Kiro and Pi.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the repository documentation; no hands-on test by PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install roborev',
        content: '**Check these points before you add the hook.**',
        items: [
          'Agent: you need at least one supported agent installed and authenticated.',
          'Local models: the [README](https://github.com/kenn-io/roborev#routing-claude-code-to-a-proxy-ollama-litellm-etc) route uses Claude Code with a model and base URL, so Claude Code must be installed even if the model is local.',
          'Untrusted code: the [security model](https://github.com/kenn-io/roborev#security-model) says roborev is designed for trusted codebases and recommends a container or VM for unknown contributions.',
          'Open report: [issue #2772](https://github.com/kenn-io/roborev/issues/2772) says a rebase can lose reviews or move a pass onto changed code.',
          'What this page adds: the cloud-tag detail, the trust limit and the telemetry setting in one place.',
        ],
      },
      overview: {
        id: 'what-is-roborev',
        title: 'What Is roborev?',
        content: [
          '**The [kenn-io/roborev](https://github.com/kenn-io/roborev) README calls it continuous code review for AI coding agents.** After roborev init, a post-commit hook queues a review for every commit; findings are read in the terminal interface or a local browser app.',
          'roborev fix hands findings to an agent that applies changes and commits, and roborev refine repeats review and fix until reviews pass or a limit is reached.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Install with a package manager or script; the official site is [roborev.io](https://roborev.io).**',
        ],
        columns: [
          'Item',
          'Details',
        ],
        rows: [
          {
            Item: 'Website',
            Details: '[roborev.io](https://roborev.io)',
          },
          {
            Item: 'macOS',
            Details: 'brew install roborev',
          },
          {
            Item: 'Linux',
            Details: 'Install script, or DEB and RPM packages on GitHub releases',
          },
          {
            Item: 'Python',
            Details: 'pip install roborev (Python 3.9 or newer)',
          },
          {
            Item: 'Source',
            Details: '[kenn-io/roborev](https://github.com/kenn-io/roborev)',
          },
          {
            Item: 'Price',
            Details: 'Free under the MIT licence; hosted agents may bill you separately',
          },
        ],
        note: 'Run roborev init inside your repository after installing.',
      },
      localModels: {
        id: 'local-models',
        title: 'Local Models With roborev',
        content: [
          '**The documented way to use a local model is to point Claude Code at a local endpoint.** The [agents documentation](https://github.com/kenn-io/roborev/blob/main/docs/agents/index.md) shows the form model@base_url and names Ollama and LM Studio. Plain http is accepted only for loopback addresses.',
          'Optional semantic search of review history uses a separate embedding endpoint; the [configuration documentation](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md) shows both a hosted provider and a local server, and keyword search needs none.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Features in the Sources',
        content: [
          '**The following comes from the repository documentation; none of it was tested.**',
        ],
        items: [
          'Per-commit reviews through a post-commit hook.',
          'Agent hooks that bring open findings back into a running agent session.',
          'Custom review types, including stricter ones limited to read tools.',
          'Analysis types such as duplication, complexity and security.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Permissions and Data Flow',
        content: '**The review input is your diff and commit messages, and it goes where the chosen agent sends it.** roborev describes itself as running without a hosted service. Usage telemetry is off unless you opt in; setting ROBOREV_TELEMETRY_ENABLED=0 keeps it off, according to the [configuration documentation](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md). Fix agents run in separate worktrees with full tool access.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It and Who Should Not',
        items: [
          '**Good fit:** developers whose agents commit often and who want problems flagged early.',
          '**Good fit:** teams that already trust their repository contents and agent setup.',
          '**Poor fit:** reviewing strangers’ pull requests on your own machine without a sandbox.',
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
            Tool: '[Open Code Review](/power-local-llm/opencodereview-review)',
            'Where it differs': 'An open-source command-line reviewer from Alibaba that can use a local model with tool calling.',
          },
          {
            Tool: '[PR-Agent](/power-local-llm/pr-agent-review)',
            'Where it differs': 'A community-maintained reviewer for pull requests, usable as an action, CLI or service.',
          },
          {
            Tool: '[OpenQodex](/power-local-llm/openqodex-review)',
            'Where it differs': 'Runs scanners on a change, then lets a second agent process review it before you push.',
          },
        ],
        note: 'Features change; check each project. None was tested against roborev.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I use roborev without any cloud account?',
            a: 'It depends on the agent. With Claude Code routed to a loopback address and a downloaded model the review requests stay local; the other agents follow their own settings.',
          },
          {
            q: 'Does it change my code by itself?',
            a: 'Reviews only report. The fix and refine commands let an agent apply changes and commit them.',
          },
          {
            q: 'Is there a graphical app?',
            a: 'There is a terminal interface and a browser interface served by the local daemon; the Go install method leaves the browser part out.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'roborev is a sensible addition if AI agents already write much of your code and you want a second look at each commit. Choose the model tag carefully if the code must stay on your machine, keep it to repositories you trust, and check the open rebase report if you rewrite history often.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[kenn-io/roborev](https://github.com/kenn-io/roborev) — README, security model and documentation files, read 25 December 2026.',
          '[Agents documentation](https://github.com/kenn-io/roborev/blob/main/docs/agents/index.md) — routing to local endpoints.',
          '[Configuration documentation](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md) — telemetry and search settings.',
          '[Ollama](https://docs.ollama.com/cloud) — cloud models run on Ollama’s service, read 25 December 2026.',
          '[Release 0.80.0](https://github.com/kenn-io/roborev/releases/tag/v0.80.0) — 23 December 2026.',
          '[roborev.io](https://roborev.io) — official site.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Open Code Review](/power-local-llm/opencodereview-review) — An open-source command-line reviewer from Alibaba that can use a local model with tool calling.',
          '[PR-Agent](/power-local-llm/pr-agent-review) — A community-maintained reviewer for pull requests, usable as an action, CLI or service.',
          '[OpenQodex](/power-local-llm/openqodex-review) — Runs scanners on a change, then lets a second agent process review it before you push.',
          '[Local AI Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'roborev: Its Local Ollama Example Uses a Cloud Model',
      description: 'roborev reviews each commit with your coding agent. Its README Ollama example uses a cloud model: what stays local, requirements and open points.',
      url: 'https://www.promptquorum.com/power-local-llm/roborev-review',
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
        audienceType: 'Developers using AI coding agents with Git',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'roborev',
        },
        {
          '@type': 'Thing',
          name: 'AI code review',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/roborev-review',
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
          name: 'roborev Review',
          item: 'https://www.promptquorum.com/power-local-llm/roborev-review',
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
    title: 'roborev: Das lokale Ollama-Beispiel nutzt die Cloud',
    seoTitle: 'roborev: Das lokale Ollama-Beispiel nutzt die Cloud',
    intro: 'roborev ist ein kostenloses Werkzeug unter MIT-Lizenz, das jeden Git-Commit im Hintergrund mit einem Coding-Agenten prüft, den Sie bereits nutzen. Diese Besprechung stützt sich auf das offizielle Repository [kenn-io/roborev](https://github.com/kenn-io/roborev) (README und Dokumentationsdateien) und die Releases, gelesen am 25. Dezember 2026; die offizielle Website ist [roborev.io](https://roborev.io). PromptQuorum hat roborev weder installiert noch getestet.',
    metaDescription: 'roborev prüft jeden Commit mit Ihrem Coding-Agenten. Das Ollama-Beispiel im README nutzt ein Cloud-Modell: was lokal bleibt und was offen ist.',
    twitterDescription: 'roborev im Überblick: was eine lokale Einrichtung wirklich braucht, was die Agenten ausführen dürfen und was offen ist.',
    audience: 'Entwickler, die Code von KI-Agenten schreiben lassen, jeden Commit geprüft haben wollen und wissen möchten, wohin der Code geht.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'roborev review',
    targetKeywords: [
      'roborev',
      'roborev test',
      'roborev ollama',
      'roborev lokales modell',
      'code review git hook',
      'roborev claude code',
      'roborev codex',
    ],
    current_models_mentioned: [
      'GLM-5.1',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**roborev enthält kein Modell, sondern startet einen Coding-Agenten, um Ihre Commits zu prüfen.** **Wählen Sie für einen lokalen Betrieb ein Modell, das wirklich auf Ihrem Rechner liegt, denn das README-Beispiel endet auf :cloud.**',
    quickAnswerTop: {
      de: {
        question: 'Ist das Ollama-Beispiel im README wirklich lokal?',
        answer: 'So wie geschrieben nicht. Das [README](https://github.com/kenn-io/roborev#routing-claude-code-to-a-proxy-ollama-litellm-etc) nennt es „local Ollama for reviews“, verwendet aber das Modell glm-5.1:cloud@http://127.0.0.1:11434. Laut [Ollama](https://docs.ollama.com/cloud) laufen Cloud-Modelle auf dessen Cloud-Dienst; ersetzen Sie den Namen also durch ein heruntergeladenes Modell.',
        bullets: [
          'Dokumentiert ist der lokale Weg über Claude Code mit einer Loopback-Adresse.',
          'Diffs und Commit-Nachrichten gehen an das, was beim Agenten eingestellt ist.',
          'Prüf-Agenten dürfen lesende Git- und Shell-Befehle ausführen.',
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
        label: 'Vor der Installation von roborev',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist roborev?',
        anchor: 'what-is-roborev',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Lokale Modelle mit roborev',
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
            text: 'roborev ist ein Hintergrundprüfer, der jeden neuen Commit mit Ihrem vorhandenen KI-Coding-Agenten prüft.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren einen Git-Hook, committen wie gewohnt und sehen die Befunde im Terminal oder Browser.',
          },
        ],
        items: [
          'Aktuelles Release: [0.80.0](https://github.com/kenn-io/roborev/releases/tag/v0.80.0), veröffentlicht am 23. Dezember 2026.',
          'Lizenz: MIT; das Repository gehört der Organisation kenn-io.',
          'Plattformen: macOS, Linux und Windows.',
          'Unterstützt werden laut README unter anderem Codex, Claude Code, Gemini, Copilot, OpenCode, Cursor, Kiro und Pi.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage ist die Dokumentation im Repository; kein eigener Praxistest von PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von roborev',
        content: '**Prüfen Sie diese Punkte, bevor Sie den Hook anlegen.**',
        items: [
          'Agent: Mindestens ein unterstützter Agent muss installiert und angemeldet sein.',
          'Lokale Modelle: Der im [README](https://github.com/kenn-io/roborev#routing-claude-code-to-a-proxy-ollama-litellm-etc) gezeigte Weg nutzt Claude Code mit Modell und Basis-URL; Claude Code muss also auch bei lokalem Modell installiert sein.',
          'Fremder Code: Das [Sicherheitsmodell](https://github.com/kenn-io/roborev#security-model) sagt, roborev sei für vertrauenswürdige Codebasen gedacht, und empfiehlt für unbekannte Beiträge einen Container oder eine VM.',
          'Offene Meldung: [Issue #2772](https://github.com/kenn-io/roborev/issues/2772) zufolge kann ein Rebase Reviews verlieren oder ein bestandenes Ergebnis auf geänderten Code übertragen.',
          'Das ergänzt diese Seite: das Cloud-Kürzel, die Vertrauensgrenze und die Telemetrie-Einstellung an einem Ort.',
        ],
      },
      overview: {
        id: 'what-is-roborev',
        title: 'Was ist roborev?',
        content: [
          '**Das README von [kenn-io/roborev](https://github.com/kenn-io/roborev) nennt es fortlaufendes Code-Review für KI-Coding-Agenten.** Nach roborev init stellt ein Post-Commit-Hook jeden Commit zur Prüfung ein; die Befunde lesen Sie in der Terminal-Oberfläche oder einer lokalen Browser-App.',
          'roborev fix übergibt Befunde an einen Agenten, der Änderungen umsetzt und committet; roborev refine wiederholt Prüfen und Beheben, bis alles besteht oder ein Limit erreicht ist.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Installiert wird per Paketmanager oder Skript; die offizielle Website ist [roborev.io](https://roborev.io).**',
        ],
        columns: [
          'Punkt',
          'Details',
        ],
        rows: [
          {
            Punkt: 'Website',
            Details: '[roborev.io](https://roborev.io)',
          },
          {
            Punkt: 'macOS',
            Details: 'brew install roborev',
          },
          {
            Punkt: 'Linux',
            Details: 'Installationsskript oder DEB- und RPM-Pakete in den GitHub-Releases',
          },
          {
            Punkt: 'Python',
            Details: 'pip install roborev (Python 3.9 oder neuer)',
          },
          {
            Punkt: 'Quellcode',
            Details: '[kenn-io/roborev](https://github.com/kenn-io/roborev)',
          },
          {
            Punkt: 'Preis',
            Details: 'Kostenlos unter MIT-Lizenz; gehostete Agenten können separat abrechnen',
          },
        ],
        note: 'Führen Sie nach der Installation im Repository roborev init aus.',
      },
      localModels: {
        id: 'local-models',
        title: 'Lokale Modelle mit roborev',
        content: [
          '**Der dokumentierte Weg zu einem lokalen Modell ist, Claude Code auf einen lokalen Endpunkt zu richten.** Die [Agenten-Dokumentation](https://github.com/kenn-io/roborev/blob/main/docs/agents/index.md) zeigt die Form modell@basis-url und nennt Ollama und LM Studio. Unverschlüsseltes http wird nur für Loopback-Adressen akzeptiert.',
          'Die optionale semantische Suche im Review-Verlauf nutzt einen eigenen Embedding-Endpunkt; die [Konfigurationsdokumentation](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md) zeigt einen gehosteten Anbieter und einen lokalen Server, die Stichwortsuche braucht keinen.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: [
          '**Die folgenden Angaben stammen aus der Repository-Dokumentation; getestet wurde nichts davon.**',
        ],
        items: [
          'Prüfung pro Commit über einen Post-Commit-Hook.',
          'Agent-Hooks, die offene Befunde in eine laufende Agentensitzung zurückbringen.',
          'Eigene Review-Typen, auch strengere mit reinen Lesewerkzeugen.',
          'Analysearten wie Duplikate, Komplexität und Sicherheit.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Berechtigungen und Datenfluss',
        content: '**Geprüft werden Ihr Diff und die Commit-Nachrichten; sie gehen dorthin, wohin der gewählte Agent sie sendet.** roborev beschreibt sich als Werkzeug ohne gehosteten Dienst. Nutzungstelemetrie ist laut [Konfigurationsdokumentation](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md) aus, solange Sie nicht zustimmen; ROBOREV_TELEMETRY_ENABLED=0 hält sie aus. Reparatur-Agenten arbeiten in eigenen Worktrees mit vollem Werkzeugzugriff.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet und für wen nicht',
        items: [
          '**Passt gut:** Entwickler, deren Agenten oft committen und die Fehler früh sehen wollen.',
          '**Passt gut:** Teams, die Inhalt und Agenten-Einrichtung ihres Repositorys bereits kennen und ihnen vertrauen.',
          '**Passt nicht:** fremde Pull Requests ohne Sandbox auf dem eigenen Rechner prüfen.',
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
            Werkzeug: '[Open Code Review](/de/power-local-llm/opencodereview-review)',
            Unterschied: 'Ein quelloffener Kommandozeilen-Prüfer von Alibaba, der ein lokales Modell mit Tool-Aufrufen nutzen kann.',
          },
          {
            Werkzeug: '[PR-Agent](/de/power-local-llm/pr-agent-review)',
            Unterschied: 'Ein von der Community gepflegter Prüfer für Pull Requests, als Action, CLI oder Dienst nutzbar.',
          },
          {
            Werkzeug: '[OpenQodex](/de/power-local-llm/openqodex-review)',
            Unterschied: 'Lässt Scanner über eine Änderung laufen und danach einen zweiten Agentenprozess vor dem Push prüfen.',
          },
        ],
        note: 'Funktionen ändern sich; prüfen Sie jedes Projekt. Keines wurde mit roborev verglichen getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Kann ich roborev ohne Cloud-Konto nutzen?',
            a: 'Das hängt vom Agenten ab. Mit Claude Code auf einer Loopback-Adresse und einem heruntergeladenen Modell bleiben die Prüfanfragen lokal; andere Agenten folgen ihren eigenen Einstellungen.',
          },
          {
            q: 'Ändert es meinen Code selbst?',
            a: 'Reviews melden nur. Mit fix und refine lassen Sie einen Agenten Änderungen umsetzen und committen.',
          },
          {
            q: 'Gibt es eine grafische Oberfläche?',
            a: 'Es gibt eine Terminal-Oberfläche und eine Browser-Oberfläche des lokalen Dienstes; bei der Go-Installation fehlt der Browser-Teil.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'roborev lohnt sich, wenn KI-Agenten ohnehin viel Ihres Codes schreiben und Sie jeden Commit ein zweites Mal ansehen wollen. Achten Sie auf den Modellnamen, wenn der Code auf dem Rechner bleiben muss, beschränken Sie es auf vertraute Repositorys und prüfen Sie die offene Rebase-Meldung, wenn Sie oft die Historie umschreiben.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[kenn-io/roborev](https://github.com/kenn-io/roborev) — README, Sicherheitsmodell und Dokumentation, gelesen am 25. Dezember 2026.',
          '[Agenten-Dokumentation](https://github.com/kenn-io/roborev/blob/main/docs/agents/index.md) — Anbindung lokaler Endpunkte.',
          '[Konfigurationsdokumentation](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md) — Telemetrie und Suche.',
          '[Ollama](https://docs.ollama.com/cloud) — Cloud-Modelle laufen beim Ollama-Dienst, gelesen am 25. Dezember 2026.',
          '[Release 0.80.0](https://github.com/kenn-io/roborev/releases/tag/v0.80.0) — 23. Dezember 2026.',
          '[roborev.io](https://roborev.io) — offizielle Website.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Open Code Review](/de/power-local-llm/opencodereview-review) — Ein quelloffener Kommandozeilen-Prüfer von Alibaba, der ein lokales Modell mit Tool-Aufrufen nutzen kann.',
          '[PR-Agent](/de/power-local-llm/pr-agent-review) — Ein von der Community gepflegter Prüfer für Pull Requests, als Action, CLI oder Dienst nutzbar.',
          '[OpenQodex](/de/power-local-llm/openqodex-review) — Lässt Scanner über eine Änderung laufen und danach einen zweiten Agentenprozess vor dem Push prüfen.',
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
    title: 'roborev : l’exemple Ollama « local » passe au cloud',
    seoTitle: 'roborev : l’exemple Ollama « local » passe au cloud',
    intro: 'roborev est un outil gratuit sous licence MIT qui relit chaque commit Git en arrière-plan avec un agent de code que vous utilisez déjà. Cet avis s’appuie sur le dépôt officiel [kenn-io/roborev](https://github.com/kenn-io/roborev) (README et fichiers de documentation) et les versions publiées, consultés le 25 décembre 2026 ; le site officiel est [roborev.io](https://roborev.io). PromptQuorum n’a ni installé ni testé roborev.',
    metaDescription: 'roborev relit chaque commit avec votre agent. L’exemple Ollama du README utilise un modèle cloud : ce qui reste local, prérequis et points ouverts.',
    twitterDescription: 'Avis sur roborev : ce qu’exige vraiment une configuration locale, ce que les agents peuvent exécuter et ce qui reste ouvert.',
    audience: 'Développeurs qui laissent des agents IA écrire du code, veulent chaque commit vérifié et se demandent où part ce code.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'roborev review',
    targetKeywords: [
      'roborev',
      'roborev avis',
      'roborev ollama',
      'roborev modèle local',
      'revue de code git hook',
      'roborev claude code',
      'roborev codex',
    ],
    current_models_mentioned: [
      'GLM-5.1',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**roborev ne contient pas de modèle : il lance un agent de code pour relire vos commits.** **Pour rester en local, choisissez un modèle réellement présent sur votre machine, car l’exemple du README se termine par :cloud.**',
    quickAnswerTop: {
      fr: {
        question: 'L’exemple Ollama du README est-il vraiment local ?',
        answer: 'Pas tel qu’écrit. Le [README](https://github.com/kenn-io/roborev#routing-claude-code-to-a-proxy-ollama-litellm-etc) le présente comme « local Ollama for reviews » mais utilise le modèle glm-5.1:cloud@http://127.0.0.1:11434. D’après [Ollama](https://docs.ollama.com/cloud), les modèles cloud s’exécutent sur son service cloud : remplacez ce nom par un modèle que vous avez téléchargé.',
        bullets: [
          'La voie locale documentée passe par Claude Code pointé vers une adresse de bouclage.',
          'Les diffs et messages de commit vont là où l’agent est configuré.',
          'Les agents de relecture peuvent exécuter des commandes git et shell en lecture seule.',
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
        label: 'Avant d’installer roborev',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que roborev ?',
        anchor: 'what-is-roborev',
      },
      {
        label: 'Obtenir roborev',
        anchor: 'get-it',
      },
      {
        label: 'Modèles locaux avec roborev',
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
            text: 'roborev est un relecteur en arrière-plan qui vérifie chaque nouveau commit avec votre agent de code.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez un hook Git, validez comme d’habitude et consultez les remarques dans le terminal ou le navigateur.',
          },
        ],
        items: [
          'Version actuelle : [0.80.0](https://github.com/kenn-io/roborev/releases/tag/v0.80.0), publiée le 23 décembre 2026.',
          'Licence : MIT ; le dépôt appartient à l’organisation kenn-io.',
          'Plateformes : macOS, Linux et Windows.',
          'Agents cités : Codex, Claude Code, Gemini, Copilot, OpenCode, Cursor, Kiro, Pi et d’autres.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après la documentation du dépôt ; aucun test pratique de PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer roborev',
        content: '**Vérifiez ces points avant d’ajouter le hook.**',
        items: [
          'Agent : au moins un agent pris en charge doit être installé et authentifié.',
          'Modèles locaux : la voie décrite dans le [README](https://github.com/kenn-io/roborev#routing-claude-code-to-a-proxy-ollama-litellm-etc) utilise Claude Code avec un modèle et une URL de base ; Claude Code reste donc nécessaire même avec un modèle local.',
          'Code non fiable : le [modèle de sécurité](https://github.com/kenn-io/roborev#security-model) dit que roborev est conçu pour des bases de code de confiance et conseille un conteneur ou une VM pour des contributions inconnues.',
          'Signalement ouvert : selon l’[issue #2772](https://github.com/kenn-io/roborev/issues/2772), un rebase peut faire perdre des revues ou reporter une validation sur du code modifié.',
          'Ce que cette page apporte : le détail du suffixe cloud, la limite de confiance et le réglage de télémétrie réunis.',
        ],
      },
      overview: {
        id: 'what-is-roborev',
        title: 'Qu’est-ce que roborev ?',
        content: [
          '**Le README de [kenn-io/roborev](https://github.com/kenn-io/roborev) le présente comme une revue de code continue pour agents IA.** Après roborev init, un hook post-commit met chaque commit en file de relecture ; les remarques se lisent dans l’interface terminal ou une application de navigateur locale.',
          'roborev fix transmet les remarques à un agent qui corrige et valide ; roborev refine répète relecture et correction jusqu’à réussite ou limite.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir roborev',
        content: [
          '**Installation par gestionnaire de paquets ou script ; le site officiel est [roborev.io](https://roborev.io).**',
        ],
        columns: [
          'Élément',
          'Détails',
        ],
        rows: [
          {
            'Élément': 'Site web',
            Détails: '[roborev.io](https://roborev.io)',
          },
          {
            'Élément': 'macOS',
            Détails: 'brew install roborev',
          },
          {
            'Élément': 'Linux',
            Détails: 'Script d’installation, ou paquets DEB et RPM sur les releases GitHub',
          },
          {
            'Élément': 'Python',
            Détails: 'pip install roborev (Python 3.9 ou plus)',
          },
          {
            'Élément': 'Code source',
            Détails: '[kenn-io/roborev](https://github.com/kenn-io/roborev)',
          },
          {
            'Élément': 'Prix',
            Détails: 'Gratuit sous licence MIT ; les agents hébergés peuvent facturer à part',
          },
        ],
        note: 'Après l’installation, lancez roborev init dans votre dépôt.',
      },
      localModels: {
        id: 'local-models',
        title: 'Modèles locaux avec roborev',
        content: [
          '**La méthode documentée pour un modèle local consiste à pointer Claude Code vers un point d’accès local.** La [documentation des agents](https://github.com/kenn-io/roborev/blob/main/docs/agents/index.md) montre la forme modèle@url et cite Ollama et LM Studio. Le http en clair n’est accepté que pour les adresses de bouclage.',
          'La recherche sémantique facultative dans l’historique utilise un autre point d’accès d’embeddings ; la [documentation de configuration](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md) montre un fournisseur hébergé et un serveur local, et la recherche par mots-clés n’en a pas besoin.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions citées par les sources',
        content: [
          '**Ce qui suit vient de la documentation du dépôt ; rien n’a été testé.**',
        ],
        items: [
          'Relecture à chaque commit via un hook post-commit.',
          'Des hooks d’agent qui renvoient les remarques ouvertes dans une session en cours.',
          'Des types de revue personnalisés, dont des versions strictes limitées à la lecture.',
          'Des analyses comme la duplication, la complexité et la sécurité.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Autorisations et flux de données',
        content: '**La relecture porte sur votre diff et vos messages de commit, envoyés là où l’agent choisi les envoie.** roborev se dit sans service hébergé. La télémétrie d’usage est désactivée tant que vous n’y consentez pas ; ROBOREV_TELEMETRY_ENABLED=0 la maintient désactivée, d’après la [documentation de configuration](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md). Les agents de correction travaillent dans des worktrees séparés avec tous les outils.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui, et pour qui non',
        items: [
          '**Pour vous :** si vos agents valident souvent et que vous voulez repérer les problèmes tôt.',
          '**Pour vous :** les équipes qui maîtrisent le contenu de leur dépôt et la configuration des agents.',
          '**À éviter :** relire sur votre machine les pull requests d’inconnus sans sandbox.',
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
            Outil: '[Open Code Review](/fr/power-local-llm/opencodereview-review)',
            Différence: 'Un relecteur en ligne de commande open source d’Alibaba, utilisable avec un modèle local capable d’appeler des outils.',
          },
          {
            Outil: '[PR-Agent](/fr/power-local-llm/pr-agent-review)',
            Différence: 'Un relecteur de pull requests maintenu par une communauté, en action, CLI ou service.',
          },
          {
            Outil: '[OpenQodex](/fr/power-local-llm/openqodex-review)',
            Différence: 'Lance des analyseurs sur un changement puis fait relire par un second agent avant le push.',
          },
        ],
        note: 'Les fonctions évoluent ; vérifiez chaque projet. Aucun n’a été testé face à roborev.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Peut-on utiliser roborev sans compte cloud ?',
            a: 'Cela dépend de l’agent. Avec Claude Code dirigé vers une adresse de bouclage et un modèle téléchargé, les requêtes restent locales ; les autres agents suivent leurs propres réglages.',
          },
          {
            q: 'Modifie-t-il mon code tout seul ?',
            a: 'Les revues se contentent de signaler. Les commandes fix et refine laissent un agent modifier et valider.',
          },
          {
            q: 'Y a-t-il une interface graphique ?',
            a: 'Il y a une interface terminal et une interface web servie par le démon local ; l’installation avec Go n’inclut pas la partie navigateur.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'roborev est utile si des agents IA écrivent déjà une bonne partie de votre code et que vous voulez un second regard sur chaque commit. Choisissez bien le nom du modèle si le code doit rester chez vous, limitez-le aux dépôts de confiance et lisez le signalement sur le rebase si vous réécrivez souvent l’historique.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[kenn-io/roborev](https://github.com/kenn-io/roborev) — README, modèle de sécurité et documentation, consultés le 25 décembre 2026.',
          '[Documentation des agents](https://github.com/kenn-io/roborev/blob/main/docs/agents/index.md) — routage vers des points d’accès locaux.',
          '[Documentation de configuration](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md) — télémétrie et recherche.',
          '[Ollama](https://docs.ollama.com/cloud) — les modèles cloud tournent sur le service d’Ollama, consulté le 25 décembre 2026.',
          '[Version 0.80.0](https://github.com/kenn-io/roborev/releases/tag/v0.80.0) — 23 décembre 2026.',
          '[roborev.io](https://roborev.io) — site officiel.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Open Code Review](/fr/power-local-llm/opencodereview-review) — Un relecteur en ligne de commande open source d’Alibaba, utilisable avec un modèle local capable d’appeler des outils.',
          '[PR-Agent](/fr/power-local-llm/pr-agent-review) — Un relecteur de pull requests maintenu par une communauté, en action, CLI ou service.',
          '[OpenQodex](/fr/power-local-llm/openqodex-review) — Lance des analyseurs sur un changement puis fait relire par un second agent avant le push.',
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
    title: 'roborev: el ejemplo «local» de Ollama usa la nube',
    seoTitle: 'roborev: el ejemplo «local» de Ollama usa la nube',
    intro: 'roborev es una herramienta gratuita con licencia MIT que revisa en segundo plano cada commit de Git con un agente de programación que ya usas. Esta reseña se basa en el repositorio oficial [kenn-io/roborev](https://github.com/kenn-io/roborev) (README y archivos de documentación) y en las versiones publicadas, consultados el 25 de diciembre de 2026; el sitio oficial es [roborev.io](https://roborev.io). PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'roborev revisa cada commit con tu agente. El ejemplo de Ollama del README usa un modelo en la nube: qué queda local, requisitos y puntos abiertos.',
    twitterDescription: 'Reseña de roborev: qué necesita de verdad una configuración local, qué pueden ejecutar los agentes y qué queda abierto.',
    audience: 'Desarrolladores que dejan que agentes de IA escriban código, quieren revisar cada commit y se preguntan adónde va ese código.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'roborev review',
    targetKeywords: [
      'roborev',
      'roborev reseña',
      'roborev ollama',
      'roborev modelo local',
      'revisión de código git hook',
      'roborev claude code',
      'roborev codex',
    ],
    current_models_mentioned: [
      'GLM-5.1',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**roborev no incluye ningún modelo: arranca un agente de programación para revisar tus commits.** **Para trabajar en local, elige un modelo que de verdad esté en tu equipo, porque el ejemplo del README termina en :cloud.**',
    quickAnswerTop: {
      es: {
        question: '¿Es de verdad local el ejemplo de Ollama del README?',
        answer: 'Tal como está escrito, no. El [README](https://github.com/kenn-io/roborev#routing-claude-code-to-a-proxy-ollama-litellm-etc) lo llama «local Ollama for reviews», pero usa el modelo glm-5.1:cloud@http://127.0.0.1:11434. Según [Ollama](https://docs.ollama.com/cloud), los modelos en la nube se ejecutan en su servicio en la nube, así que sustituye el nombre por un modelo que hayas descargado.',
        bullets: [
          'La vía local documentada es Claude Code apuntando a una dirección de bucle local.',
          'Los diffs y mensajes de commit van adonde esté configurado el agente.',
          'Los agentes de revisión pueden ejecutar órdenes de git y shell de solo lectura.',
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
        label: 'Antes de instalar roborev',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es roborev?',
        anchor: 'what-is-roborev',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Modelos locales con roborev',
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
            text: 'roborev es un revisor en segundo plano que comprueba cada nuevo commit con tu agente de programación.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas un hook de Git, haces commits como siempre y ves los hallazgos en la terminal o el navegador.',
          },
        ],
        items: [
          'Versión actual: [0.80.0](https://github.com/kenn-io/roborev/releases/tag/v0.80.0), publicada el 23 de diciembre de 2026.',
          'Licencia: MIT; el repositorio es de la organización kenn-io.',
          'Plataformas: macOS, Linux y Windows.',
          'Entre los agentes citados: Codex, Claude Code, Gemini, Copilot, OpenCode, Cursor, Kiro y Pi.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la documentación del repositorio; sin pruebas prácticas de PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar roborev',
        content: '**Revisa estos puntos antes de añadir el hook.**',
        items: [
          'Agente: necesitas al menos un agente compatible instalado y autenticado.',
          'Modelos locales: la vía del [README](https://github.com/kenn-io/roborev#routing-claude-code-to-a-proxy-ollama-litellm-etc) usa Claude Code con un modelo y una URL base, así que hace falta Claude Code aunque el modelo sea local.',
          'Código no fiable: el [modelo de seguridad](https://github.com/kenn-io/roborev#security-model) dice que roborev está pensado para código de confianza y recomienda un contenedor o una máquina virtual para aportaciones desconocidas.',
          'Aviso abierto: según la [incidencia #2772](https://github.com/kenn-io/roborev/issues/2772), un rebase puede perder revisiones o trasladar un resultado aprobado a código cambiado.',
          'Lo que añade esta página: el detalle de la etiqueta cloud, el límite de confianza y el ajuste de telemetría en un solo sitio.',
        ],
      },
      overview: {
        id: 'what-is-roborev',
        title: '¿Qué es roborev?',
        content: [
          '**El README de [kenn-io/roborev](https://github.com/kenn-io/roborev) lo describe como revisión de código continua para agentes de IA.** Tras roborev init, un hook post-commit pone cada commit en cola; los hallazgos se leen en la interfaz de terminal o en una aplicación local de navegador.',
          'roborev fix entrega los hallazgos a un agente que aplica cambios y hace commit; roborev refine repite revisión y corrección hasta que aprueban o se alcanza un límite.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Se instala con un gestor de paquetes o un script; el sitio oficial es [roborev.io](https://roborev.io).**',
        ],
        columns: [
          'Elemento',
          'Detalles',
        ],
        rows: [
          {
            Elemento: 'Sitio web',
            Detalles: '[roborev.io](https://roborev.io)',
          },
          {
            Elemento: 'macOS',
            Detalles: 'brew install roborev',
          },
          {
            Elemento: 'Linux',
            Detalles: 'Script de instalación o paquetes DEB y RPM en las versiones de GitHub',
          },
          {
            Elemento: 'Python',
            Detalles: 'pip install roborev (Python 3.9 o superior)',
          },
          {
            Elemento: 'Código',
            Detalles: '[kenn-io/roborev](https://github.com/kenn-io/roborev)',
          },
          {
            Elemento: 'Precio',
            Detalles: 'Gratis con licencia MIT; los agentes alojados pueden cobrar aparte',
          },
        ],
        note: 'Tras instalar, ejecuta roborev init dentro de tu repositorio.',
      },
      localModels: {
        id: 'local-models',
        title: 'Modelos locales con roborev',
        content: [
          '**La forma documentada de usar un modelo local es apuntar Claude Code a un punto de acceso local.** La [documentación de agentes](https://github.com/kenn-io/roborev/blob/main/docs/agents/index.md) muestra el formato modelo@url y menciona Ollama y LM Studio. El http sin cifrar solo se admite para direcciones de bucle local.',
          'La búsqueda semántica opcional del historial usa un punto de acceso de embeddings aparte; la [documentación de configuración](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md) muestra un proveedor alojado y un servidor local, y la búsqueda por palabras no lo necesita.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones según las fuentes',
        content: [
          '**Lo siguiente procede de la documentación del repositorio; nada se ha probado.**',
        ],
        items: [
          'Revisión de cada commit mediante un hook post-commit.',
          'Hooks de agente que devuelven los hallazgos abiertos a una sesión en curso.',
          'Tipos de revisión propios, incluidos estrictos limitados a lectura.',
          'Análisis como duplicación, complejidad y seguridad.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Permisos y flujo de datos',
        content: '**Lo revisado son tu diff y tus mensajes de commit, y van adonde los envíe el agente elegido.** roborev dice funcionar sin servicio alojado. La telemetría de uso está desactivada salvo que la aceptes; ROBOREV_TELEMETRY_ENABLED=0 la mantiene así, según la [documentación de configuración](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md). Los agentes de corrección trabajan en worktrees separados con todas las herramientas.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es y para quién no',
        items: [
          '**Encaja:** desarrolladores cuyos agentes hacen muchos commits y quieren detectar fallos pronto.',
          '**Encaja:** equipos que confían en el contenido de su repositorio y en la configuración de sus agentes.',
          '**No encaja:** revisar en tu propio equipo pull requests de desconocidos sin un sandbox.',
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
            Herramienta: '[Open Code Review](/es/power-local-llm/opencodereview-review)',
            'En qué se diferencia': 'Un revisor de línea de comandos de código abierto de Alibaba que puede usar un modelo local con llamadas a herramientas.',
          },
          {
            Herramienta: '[PR-Agent](/es/power-local-llm/pr-agent-review)',
            'En qué se diferencia': 'Un revisor de pull requests mantenido por la comunidad, como acción, CLI o servicio.',
          },
          {
            Herramienta: '[OpenQodex](/es/power-local-llm/openqodex-review)',
            'En qué se diferencia': 'Pasa analizadores por un cambio y luego un segundo agente lo revisa antes del push.',
          },
        ],
        note: 'Las funciones cambian; revisa cada proyecto. Ninguno se ha probado frente a roborev.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puedo usar roborev sin cuentas en la nube?',
            a: 'Depende del agente. Con Claude Code apuntando a una dirección local y un modelo descargado, las peticiones de revisión quedan en tu equipo; otros agentes siguen sus propios ajustes.',
          },
          {
            q: '¿Cambia mi código por su cuenta?',
            a: 'Las revisiones solo informan. Las órdenes fix y refine dejan que un agente haga cambios y commits.',
          },
          {
            q: '¿Tiene interfaz gráfica?',
            a: 'Hay una interfaz de terminal y otra de navegador servida por el proceso local; la instalación con Go no incluye la parte del navegador.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'roborev merece la pena si los agentes de IA ya escriben buena parte de tu código y quieres una segunda mirada a cada commit. Elige bien el nombre del modelo si el código no debe salir de tu equipo, limítalo a repositorios de confianza y revisa el aviso sobre rebase si reescribes el historial a menudo.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[kenn-io/roborev](https://github.com/kenn-io/roborev) — README, modelo de seguridad y documentación, consultados el 25 de diciembre de 2026.',
          '[Documentación de agentes](https://github.com/kenn-io/roborev/blob/main/docs/agents/index.md) — rutas a puntos de acceso locales.',
          '[Documentación de configuración](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md) — telemetría y búsqueda.',
          '[Ollama](https://docs.ollama.com/cloud) — los modelos en la nube se ejecutan en el servicio de Ollama, consultado el 25 de diciembre de 2026.',
          '[Versión 0.80.0](https://github.com/kenn-io/roborev/releases/tag/v0.80.0) — 23 de diciembre de 2026.',
          '[roborev.io](https://roborev.io) — sitio oficial.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Open Code Review](/es/power-local-llm/opencodereview-review) — Un revisor de línea de comandos de código abierto de Alibaba que puede usar un modelo local con llamadas a herramientas.',
          '[PR-Agent](/es/power-local-llm/pr-agent-review) — Un revisor de pull requests mantenido por la comunidad, como acción, CLI o servicio.',
          '[OpenQodex](/es/power-local-llm/openqodex-review) — Pasa analizadores por un cambio y luego un segundo agente lo revisa antes del push.',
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
    title: 'roborev: o exemplo “local” do Ollama usa a nuvem',
    seoTitle: 'roborev: o exemplo “local” do Ollama usa a nuvem',
    intro: 'O roborev é uma ferramenta gratuita sob licença MIT que revisa em segundo plano cada commit do Git com um agente de código que você já usa. Esta análise se baseia no repositório oficial [kenn-io/roborev](https://github.com/kenn-io/roborev) (README e arquivos de documentação) e nas versões publicadas, lidos em 25 de dezembro de 2026; o site oficial é [roborev.io](https://roborev.io). A PromptQuorum não instalou nem testou o roborev.',
    metaDescription: 'O roborev revisa cada commit com o seu agente. O exemplo de Ollama no README usa um modelo em nuvem: o que fica local, requisitos e pontos abertos.',
    twitterDescription: 'Análise do roborev: o que uma configuração local exige, o que os agentes podem executar e o que segue em aberto.',
    audience: 'Desenvolvedores que deixam agentes de IA escrever código, querem cada commit revisado e se perguntam para onde esse código vai.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'roborev review',
    targetKeywords: [
      'roborev',
      'roborev análise',
      'roborev ollama',
      'roborev modelo local',
      'revisão de código git hook',
      'roborev claude code',
      'roborev codex',
    ],
    current_models_mentioned: [
      'GLM-5.1',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**O roborev não traz modelo: ele inicia um agente de código para revisar seus commits.** **Para trabalhar localmente, escolha um modelo que esteja mesmo no seu computador, pois o exemplo do README termina em :cloud.**',
    quickAnswerTop: {
      pt: {
        question: 'O exemplo de Ollama do README é realmente local?',
        answer: 'Como está escrito, não. O [README](https://github.com/kenn-io/roborev#routing-claude-code-to-a-proxy-ollama-litellm-etc) o chama de “local Ollama for reviews”, mas usa o modelo glm-5.1:cloud@http://127.0.0.1:11434. Segundo o [Ollama](https://docs.ollama.com/cloud), modelos em nuvem rodam no serviço de nuvem dele; troque o nome por um modelo que você baixou.',
        bullets: [
          'O caminho local documentado é o Claude Code apontado para um endereço de loopback.',
          'Diffs e mensagens de commit vão para onde o agente estiver configurado.',
          'Os agentes de revisão podem rodar comandos git e shell somente de leitura.',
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
        label: 'Antes de instalar o roborev',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o roborev?',
        anchor: 'what-is-roborev',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Modelos locais com o roborev',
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
            text: 'O roborev é um revisor em segundo plano que confere cada novo commit com o seu agente de código.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala um hook do Git, faz commits normalmente e vê os apontamentos no terminal ou no navegador.',
          },
        ],
        items: [
          'Versão atual: [0.80.0](https://github.com/kenn-io/roborev/releases/tag/v0.80.0), publicada em 23 de dezembro de 2026.',
          'Licença: MIT; o repositório é da organização kenn-io.',
          'Plataformas: macOS, Linux e Windows.',
          'Entre os agentes citados: Codex, Claude Code, Gemini, Copilot, OpenCode, Cursor, Kiro e Pi.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base na documentação do repositório; sem teste prático da PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o roborev',
        content: '**Confira estes pontos antes de adicionar o hook.**',
        items: [
          'Agente: é preciso ter pelo menos um agente compatível instalado e autenticado.',
          'Modelos locais: o caminho do [README](https://github.com/kenn-io/roborev#routing-claude-code-to-a-proxy-ollama-litellm-etc) usa o Claude Code com um modelo e uma URL base, então o Claude Code é necessário mesmo com modelo local.',
          'Código não confiável: o [modelo de segurança](https://github.com/kenn-io/roborev#security-model) diz que o roborev foi pensado para bases de código confiáveis e recomenda contêiner ou VM para contribuições desconhecidas.',
          'Relato em aberto: segundo a [issue #2772](https://github.com/kenn-io/roborev/issues/2772), um rebase pode perder revisões ou transferir uma aprovação para código alterado.',
          'O que esta página acrescenta: o detalhe do sufixo cloud, o limite de confiança e o ajuste de telemetria em um só lugar.',
        ],
      },
      overview: {
        id: 'what-is-roborev',
        title: 'O que é o roborev?',
        content: [
          '**O README de [kenn-io/roborev](https://github.com/kenn-io/roborev) o define como revisão contínua de código para agentes de IA.** Depois de roborev init, um hook pós-commit coloca cada commit na fila; os apontamentos são lidos na interface de terminal ou em um app local no navegador.',
          'roborev fix entrega os apontamentos a um agente que altera e faz commit; roborev refine repete revisão e correção até passar ou atingir um limite.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Instale por gerenciador de pacotes ou script; o site oficial é [roborev.io](https://roborev.io).**',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Site',
            Detalhes: '[roborev.io](https://roborev.io)',
          },
          {
            Item: 'macOS',
            Detalhes: 'brew install roborev',
          },
          {
            Item: 'Linux',
            Detalhes: 'Script de instalação ou pacotes DEB e RPM nas releases do GitHub',
          },
          {
            Item: 'Python',
            Detalhes: 'pip install roborev (Python 3.9 ou superior)',
          },
          {
            Item: 'Código',
            Detalhes: '[kenn-io/roborev](https://github.com/kenn-io/roborev)',
          },
          {
            Item: 'Preço',
            Detalhes: 'Gratuito sob licença MIT; agentes hospedados podem cobrar à parte',
          },
        ],
        note: 'Depois de instalar, rode roborev init dentro do seu repositório.',
      },
      localModels: {
        id: 'local-models',
        title: 'Modelos locais com o roborev',
        content: [
          '**A forma documentada de usar um modelo local é apontar o Claude Code para um endpoint local.** A [documentação de agentes](https://github.com/kenn-io/roborev/blob/main/docs/agents/index.md) mostra o formato modelo@url e cita Ollama e LM Studio. http sem criptografia só é aceito em endereços de loopback.',
          'A busca semântica opcional no histórico usa outro endpoint de embeddings; a [documentação de configuração](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md) mostra um provedor hospedado e um servidor local, e a busca por palavras não precisa de nenhum.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Recursos citados pelas fontes',
        content: [
          '**O que segue vem da documentação do repositório; nada foi testado.**',
        ],
        items: [
          'Revisão de cada commit por um hook pós-commit.',
          'Hooks de agente que devolvem os apontamentos abertos à sessão em andamento.',
          'Tipos de revisão próprios, inclusive estritos, limitados à leitura.',
          'Análises como duplicação, complexidade e segurança.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Permissões e fluxo de dados',
        content: '**A revisão usa seu diff e suas mensagens de commit, que vão para onde o agente escolhido os envia.** O roborev diz funcionar sem serviço hospedado. A telemetria de uso fica desligada a menos que você aceite; ROBOREV_TELEMETRY_ENABLED=0 a mantém assim, segundo a [documentação de configuração](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md). Agentes de correção trabalham em worktrees separados com todas as ferramentas.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve e para quem não',
        items: [
          '**Serve bem:** quem tem agentes fazendo muitos commits e quer ver problemas cedo.',
          '**Serve bem:** equipes que confiam no conteúdo do repositório e na configuração dos agentes.',
          '**Não serve:** revisar no próprio computador pull requests de desconhecidos sem sandbox.',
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
            Ferramenta: '[Open Code Review](/pt/power-local-llm/opencodereview-review)',
            'No que difere': 'Um revisor de linha de comando de código aberto da Alibaba que pode usar um modelo local com chamada de ferramentas.',
          },
          {
            Ferramenta: '[PR-Agent](/pt/power-local-llm/pr-agent-review)',
            'No que difere': 'Um revisor de pull requests mantido pela comunidade, como action, CLI ou serviço.',
          },
          {
            Ferramenta: '[OpenQodex](/pt/power-local-llm/openqodex-review)',
            'No que difere': 'Roda scanners sobre uma alteração e depois um segundo agente revisa antes do push.',
          },
        ],
        note: 'Os recursos mudam; confira cada projeto. Nenhum foi testado em comparação com o roborev.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Dá para usar o roborev sem contas em nuvem?',
            a: 'Depende do agente. Com o Claude Code apontado para um endereço local e um modelo baixado, as requisições ficam na máquina; outros agentes seguem as próprias configurações.',
          },
          {
            q: 'Ele altera meu código sozinho?',
            a: 'As revisões apenas informam. Os comandos fix e refine deixam um agente alterar e fazer commit.',
          },
          {
            q: 'Há interface gráfica?',
            a: 'Há uma interface de terminal e outra no navegador servida pelo daemon local; a instalação via Go não inclui a parte do navegador.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O roborev vale a pena se agentes de IA já escrevem boa parte do seu código e você quer um segundo olhar em cada commit. Escolha bem o nome do modelo se o código não pode sair do computador, restrinja a repositórios confiáveis e veja o relato sobre rebase se você reescreve o histórico com frequência.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[kenn-io/roborev](https://github.com/kenn-io/roborev) — README, modelo de segurança e documentação, lidos em 25 de dezembro de 2026.',
          '[Documentação de agentes](https://github.com/kenn-io/roborev/blob/main/docs/agents/index.md) — rotas para endpoints locais.',
          '[Documentação de configuração](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md) — telemetria e busca.',
          '[Ollama](https://docs.ollama.com/cloud) — modelos em nuvem rodam no serviço do Ollama, lido em 25 de dezembro de 2026.',
          '[Versão 0.80.0](https://github.com/kenn-io/roborev/releases/tag/v0.80.0) — 23 de dezembro de 2026.',
          '[roborev.io](https://roborev.io) — site oficial.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Open Code Review](/pt/power-local-llm/opencodereview-review) — Um revisor de linha de comando de código aberto da Alibaba que pode usar um modelo local com chamada de ferramentas.',
          '[PR-Agent](/pt/power-local-llm/pr-agent-review) — Um revisor de pull requests mantido pela comunidade, como action, CLI ou serviço.',
          '[OpenQodex](/pt/power-local-llm/openqodex-review) — Roda scanners sobre uma alteração e depois um segundo agente revisa antes do push.',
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
    title: 'roborevのOllama例はクラウドモデル利用',
    seoTitle: 'roborevのOllama例はクラウドモデル利用',
    intro: 'roborevは、普段使っているコーディングエージェントでGitのコミットを裏側で毎回レビューする、MITライセンスの無料ツールです。本レビューは公式リポジトリ[kenn-io/roborev](https://github.com/kenn-io/roborev)（READMEと文書ファイル）とリリース情報を2026年12月25日に確認した内容に基づきます。公式サイトは[roborev.io](https://roborev.io)です。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'roborevはコミットごとにエージェントでレビューします。READMEのOllama例はクラウドモデルです。ローカルに残る範囲、必要環境、注意点を解説します。',
    twitterDescription: 'roborevレビュー：ローカル構成に本当に必要なもの、エージェントが実行できる操作、残る課題。',
    audience: 'AIエージェントにコードを書かせ、すべてのコミットを確認したい開発者で、コードの送信先が気になる方。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'roborev review',
    targetKeywords: [
      'roborev',
      'roborev レビュー',
      'roborev ollama',
      'roborev ローカルモデル',
      'コードレビュー git hook',
      'roborev claude code',
      'roborev codex',
    ],
    current_models_mentioned: [
      'GLM-5.1',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**roborevはモデルを内蔵せず、コーディングエージェントを起動してコミットを確認します。** **ローカルで使うなら、実際にPCに保存されたモデルを指定してください。READMEの例は:cloudで終わっています。**',
    quickAnswerTop: {
      ja: {
        question: 'READMEのOllama例は本当にローカルですか？',
        answer: '書かれたままではローカルではありません。[README](https://github.com/kenn-io/roborev#routing-claude-code-to-a-proxy-ollama-litellm-etc)は「local Ollama for reviews」と注記しつつ、モデルglm-5.1:cloud@http://127.0.0.1:11434を使っています。[Ollama](https://docs.ollama.com/cloud)によるとクラウドモデルはOllamaのクラウドで動くため、ダウンロード済みのモデル名に置き換えてください。',
        bullets: [
          '文書化されたローカル構成は、Claude Codeをループバックアドレスに向ける方法です。',
          '差分とコミットメッセージは、エージェントの設定先に送られます。',
          'レビュー用エージェントは読み取り専用のgit・シェルコマンドを実行できます。',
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
        label: 'roborevをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'roborevとは',
        anchor: 'what-is-roborev',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'roborevでローカルモデルを使う',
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
            text: 'roborevは、手元のAIコーディングエージェントで新しいコミットを裏側で確認するツールです。',
          },
          {
            type: 'plain-terms',
            text: 'Gitのフックを入れて普段どおりコミットすれば、指摘がターミナルやブラウザに表示されます。',
          },
        ],
        items: [
          '現行版は[0.80.0](https://github.com/kenn-io/roborev/releases/tag/v0.80.0)で、2026年12月23日公開です。',
          'ライセンスはMIT。リポジトリはkenn-io組織が管理しています。',
          '対応OSはmacOS、Linux、Windowsです。',
          '対応エージェントにはCodex、Claude Code、Gemini、Copilot、OpenCode、Cursor、Kiro、Piなどがあります。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'リポジトリの文書に基づく内容で、PromptQuorumの実機テストはありません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'roborevをインストールする前に',
        content: '**フックを追加する前に次の点を確認してください。**',
        items: [
          'エージェント：対応エージェントを1つ以上インストールし、認証しておく必要があります。',
          'ローカルモデル：[README](https://github.com/kenn-io/roborev#routing-claude-code-to-a-proxy-ollama-litellm-etc)の方法はモデルとベースURLを指定してClaude Codeを使うため、ローカルモデルでもClaude Codeが必要です。',
          '信頼できないコード：[セキュリティ方針](https://github.com/kenn-io/roborev#security-model)は、roborevは信頼できるコードベース向けだとし、未知の貢献にはコンテナやVMの利用を勧めています。',
          '未解決の報告：[issue #2772](https://github.com/kenn-io/roborev/issues/2772)は、rebaseでレビューが失われたり、合格判定が変更後のコードに移ったりする可能性を指摘しています。',
          '本ページの補足：cloudタグの点、信頼の前提、テレメトリ設定をまとめて確認できます。',
        ],
      },
      overview: {
        id: 'what-is-roborev',
        title: 'roborevとは',
        content: [
          '**[kenn-io/roborev](https://github.com/kenn-io/roborev)のREADMEは、AIコーディングエージェント向けの継続的コードレビューと説明しています。**roborev initの後はpost-commitフックが各コミットをレビュー待ちに入れ、指摘はターミナル画面かローカルのブラウザアプリで読みます。',
          'roborev fixは指摘をエージェントに渡して修正・コミットさせ、roborev refineは合格か上限まで確認と修正を繰り返します。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**パッケージ管理ツールかスクリプトで導入します。公式サイトは[roborev.io](https://roborev.io)です。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '内容': '[roborev.io](https://roborev.io)',
          },
          {
            '項目': 'macOS',
            '内容': 'brew install roborev',
          },
          {
            '項目': 'Linux',
            '内容': 'インストールスクリプト、またはGitHubリリースのDEB・RPMパッケージ',
          },
          {
            '項目': 'Python',
            '内容': 'pip install roborev（Python 3.9以降）',
          },
          {
            '項目': 'ソース',
            '内容': '[kenn-io/roborev](https://github.com/kenn-io/roborev)',
          },
          {
            '項目': '価格',
            '内容': 'MITライセンスで無料。クラウド型エージェントは別途課金される場合があります',
          },
        ],
        note: 'インストール後、リポジトリ内でroborev initを実行します。',
      },
      localModels: {
        id: 'local-models',
        title: 'roborevでローカルモデルを使う',
        content: [
          '**文書化されたローカルモデルの使い方は、Claude Codeをローカルのエンドポイントに向ける方法です。**[エージェント文書](https://github.com/kenn-io/roborev/blob/main/docs/agents/index.md)はモデル@ベースURLの形式を示し、OllamaとLM Studioを挙げています。平文のhttpはループバックアドレスのみ許可されます。',
          '任意のレビュー履歴の意味検索は別の埋め込みエンドポイントを使います。[設定文書](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md)にはホスト型とローカルサーバーの両方の例があり、キーワード検索には不要です。',
        ],
      },
      features: {
        id: 'key-features',
        title: '情報源に記載された機能',
        content: [
          '**以下はリポジトリの文書の情報で、いずれもテストしていません。**',
        ],
        items: [
          'post-commitフックによるコミットごとのレビュー。',
          '未対応の指摘を実行中のエージェントに戻すエージェントフック。',
          '読み取り専用に絞った厳格なものを含む独自のレビュー種別。',
          '重複、複雑さ、セキュリティなどの分析。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '権限とデータの流れ',
        content: '**確認対象は差分とコミットメッセージで、選んだエージェントの送信先に渡ります。**roborevはホスト型サービスなしで動くと説明しています。[設定文書](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md)によると利用状況の送信は同意しない限り無効で、ROBOREV_TELEMETRY_ENABLED=0で無効のままになります。修正用エージェントは別のworktreeで全ツールを使います。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人と向いていない人',
        items: [
          '**向いている：**エージェントが頻繁にコミットし、早めに問題を知りたい開発者。',
          '**向いている：**リポジトリの内容とエージェント設定を信頼できるチーム。',
          '**向いていない：**見知らぬ人のプルリクエストをサンドボックスなしで手元で確認する用途。',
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
            'ツール': '[Open Code Review](/ja/power-local-llm/opencodereview-review)',
            '違い': 'ツール呼び出し対応のローカルモデルを使える、Alibaba製のオープンソースCLIレビューツール。',
          },
          {
            'ツール': '[PR-Agent](/ja/power-local-llm/pr-agent-review)',
            '違い': 'コミュニティが保守するプルリクエストレビューツール。ActionやCLI、サービスで利用できます。',
          },
          {
            'ツール': '[OpenQodex](/ja/power-local-llm/openqodex-review)',
            '違い': '変更にスキャナーをかけた後、別のエージェントがプッシュ前に確認します。',
          },
        ],
        note: '機能は変わります。各プロジェクトを確認してください。roborevとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'クラウドのアカウントなしで使えますか？',
            a: 'エージェント次第です。Claude Codeをループバックに向け、ダウンロード済みモデルを使えばレビュー要求はPC内に留まります。他のエージェントはそれぞれの設定に従います。',
          },
          {
            q: 'コードを勝手に書き換えますか？',
            a: 'レビューは指摘だけです。fixとrefineを使うと、エージェントが修正してコミットします。',
          },
          {
            q: '画面付きの操作はできますか？',
            a: 'ターミナル画面と、ローカルの常駐プロセスが提供するブラウザ画面があります。Goでの導入ではブラウザ部分は含まれません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'roborevは、AIエージェントがコードの多くを書いていて、コミットごとに別の目を入れたい場合に役立ちます。コードをPCに留めるならモデル名の指定に注意し、信頼できるリポジトリで使い、履歴を書き換える場合は未解決のrebaseの報告を確認してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[kenn-io/roborev](https://github.com/kenn-io/roborev) — README、セキュリティ方針、文書（2026年12月25日確認）。',
          '[エージェント文書](https://github.com/kenn-io/roborev/blob/main/docs/agents/index.md) — ローカルエンドポイントへの接続。',
          '[設定文書](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md) — テレメトリと検索。',
          '[Ollama](https://docs.ollama.com/cloud) — クラウドモデルはOllamaのサービスで動作（2026年12月25日確認）。',
          '[リリース0.80.0](https://github.com/kenn-io/roborev/releases/tag/v0.80.0) — 2026年12月23日。',
          '[roborev.io](https://roborev.io) — 公式サイト。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Open Code Review](/ja/power-local-llm/opencodereview-review) — ツール呼び出し対応のローカルモデルを使える、Alibaba製のオープンソースCLIレビューツール。',
          '[PR-Agent](/ja/power-local-llm/pr-agent-review) — コミュニティが保守するプルリクエストレビューツール。ActionやCLI、サービスで利用できます。',
          '[OpenQodex](/ja/power-local-llm/openqodex-review) — 変更にスキャナーをかけた後、別のエージェントがプッシュ前に確認します。',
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
    title: 'roborev 的本地 Ollama 示例其实走云端',
    seoTitle: 'roborev 的本地 Ollama 示例其实走云端',
    intro: 'roborev 是一款 MIT 许可的免费工具，在后台用你已经在用的编程智能体审查每一次 Git 提交。本评测基于官方仓库 [kenn-io/roborev](https://github.com/kenn-io/roborev)（README 与文档文件）及版本发布信息，读取日期为 2026年12月25日；官网是 [roborev.io](https://roborev.io)。PromptQuorum 没有安装或测试过 roborev。',
    metaDescription: 'roborev 用你的编程智能体审查每次提交。README 中的 Ollama 示例使用云端模型。本文说明哪些内容留在本机、运行要求以及使用前应核实的问题。',
    twitterDescription: 'roborev 评测：本地配置到底需要什么、智能体可以执行什么、还有哪些未解决问题。',
    audience: '让 AI 智能体写代码、希望每次提交都被检查，并关心代码发往何处的开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'roborev review',
    targetKeywords: [
      'roborev',
      'roborev 评测',
      'roborev ollama',
      'roborev 本地模型',
      '代码审查 git hook',
      'roborev claude code',
      'roborev codex',
    ],
    current_models_mentioned: [
      'GLM-5.1',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**roborev 不内置模型，而是启动编程智能体来审查提交。** **要在本地使用，请选择确实保存在本机的模型，因为 README 示例的名称以 :cloud 结尾。**',
    quickAnswerTop: {
      zh: {
        question: 'README 里的 Ollama 示例真的是本地的吗？',
        answer: '照原样不是。[README](https://github.com/kenn-io/roborev#routing-claude-code-to-a-proxy-ollama-litellm-etc) 注释为“local Ollama for reviews”，却使用模型 glm-5.1:cloud@http://127.0.0.1:11434。据 [Ollama](https://docs.ollama.com/cloud) 文档，云端模型运行在 Ollama 的云服务上，请换成你已下载的模型名称。',
        bullets: [
          '文档记载的本地方式是让 Claude Code 指向回环地址。',
          '差异内容和提交信息会发往智能体所配置的目的地。',
          '审查智能体可以执行只读的 git 和 shell 命令。',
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
        label: '安装 roborev 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'roborev 是什么？',
        anchor: 'what-is-roborev',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '用 roborev 运行本地模型',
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
            text: 'roborev 是后台审查工具，用你现有的 AI 编程智能体检查每个新提交。',
          },
          {
            type: 'plain-terms',
            text: '安装一个 Git 钩子，照常提交，审查意见会显示在终端或浏览器里。',
          },
        ],
        items: [
          '当前版本为 [0.80.0](https://github.com/kenn-io/roborev/releases/tag/v0.80.0)，2026年12月23日发布。',
          '许可证为 MIT；仓库属于 kenn-io 组织。',
          '支持 macOS、Linux 和 Windows。',
          '列出的智能体包括 Codex、Claude Code、Gemini、Copilot、OpenCode、Cursor、Kiro 和 Pi。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据仓库文档整理，PromptQuorum 未做实测。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 roborev 之前',
        content: '**添加钩子之前请核对以下几点。**',
        items: [
          '智能体：至少要安装并登录一个受支持的智能体。',
          '本地模型：[README](https://github.com/kenn-io/roborev#routing-claude-code-to-a-proxy-ollama-litellm-etc) 的做法是用模型加基础地址驱动 Claude Code，因此即使模型在本地，也需要安装 Claude Code。',
          '不可信代码：[安全模型](https://github.com/kenn-io/roborev#security-model) 称 roborev 面向可信代码库，并建议对陌生贡献使用容器或虚拟机。',
          '未解决的报告：[issue #2772](https://github.com/kenn-io/roborev/issues/2772) 称 rebase 可能丢失审查记录，或把通过结果挪到已改动的代码上。',
          '本页补充：把 cloud 标签、信任前提和遥测设置放在一起说明。',
        ],
      },
      overview: {
        id: 'what-is-roborev',
        title: 'roborev 是什么？',
        content: [
          '**[kenn-io/roborev](https://github.com/kenn-io/roborev) 的 README 称其为面向 AI 编程智能体的持续代码审查。**执行 roborev init 后，post-commit 钩子把每次提交排队审查，意见在终端界面或本地浏览器应用中查看。',
          'roborev fix 把意见交给智能体修改并提交；roborev refine 反复审查和修复，直到通过或达到上限。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**可用包管理器或脚本安装；官网为 [roborev.io](https://roborev.io)。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': '官网',
            '说明': '[roborev.io](https://roborev.io)',
          },
          {
            '项目': 'macOS',
            '说明': 'brew install roborev',
          },
          {
            '项目': 'Linux',
            '说明': '安装脚本，或 GitHub 发布页中的 DEB、RPM 包',
          },
          {
            '项目': 'Python',
            '说明': 'pip install roborev（Python 3.9 及以上）',
          },
          {
            '项目': '源代码',
            '说明': '[kenn-io/roborev](https://github.com/kenn-io/roborev)',
          },
          {
            '项目': '价格',
            '说明': 'MIT 许可，免费；云端智能体可能另行收费',
          },
        ],
        note: '安装后在仓库目录中运行 roborev init。',
      },
      localModels: {
        id: 'local-models',
        title: '用 roborev 运行本地模型',
        content: [
          '**文档记载的本地模型用法，是让 Claude Code 指向本地端点。**[智能体文档](https://github.com/kenn-io/roborev/blob/main/docs/agents/index.md) 给出“模型@基础地址”的写法，并提到 Ollama 和 LM Studio。明文 http 只接受回环地址。',
          '可选的审查历史语义搜索使用单独的嵌入端点；[配置文档](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md) 同时给出托管服务和本地服务器的示例，关键词搜索则不需要。',
        ],
      },
      features: {
        id: 'key-features',
        title: '来源中提到的功能',
        content: [
          '**以下内容来自仓库文档，均未实测。**',
        ],
        items: [
          '通过 post-commit 钩子逐次审查提交。',
          '智能体钩子把未处理的意见带回正在运行的会话。',
          '可自定义审查类型，包括只允许读取工具的严格类型。',
          '重复代码、复杂度和安全等分析类型。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '权限与数据流向',
        content: '**审查输入是差异内容和提交信息，会发往所选智能体的目的地。**roborev 称自身无需托管服务。据[配置文档](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md)，使用遥测默认关闭，除非你同意开启；设置 ROBOREV_TELEMETRY_ENABLED=0 可保持关闭。修复智能体在独立的 worktree 中运行并可使用全部工具。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合与不适合的人群',
        items: [
          '**适合：**智能体频繁提交、希望尽早发现问题的开发者。',
          '**适合：**信任自己仓库内容和智能体配置的团队。',
          '**不适合：**不加沙箱就在自己电脑上审查陌生人的拉取请求。',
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
            '工具': '[Open Code Review](/zh/power-local-llm/opencodereview-review)',
            '区别': '阿里巴巴的开源命令行审查工具，可使用支持工具调用的本地模型。',
          },
          {
            '工具': '[PR-Agent](/zh/power-local-llm/pr-agent-review)',
            '区别': '社区维护的拉取请求审查工具，可作为 Action、命令行或服务使用。',
          },
          {
            '工具': '[OpenQodex](/zh/power-local-llm/openqodex-review)',
            '区别': '先对改动运行扫描器，再由另一个智能体进程在推送前审查。',
          },
        ],
        note: '功能会变化，请查阅各项目说明；上述工具均未与 roborev 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '不用任何云账号能使用 roborev 吗？',
            a: '取决于智能体。让 Claude Code 指向回环地址并使用已下载的模型，审查请求就留在本机；其他智能体按各自设置。',
          },
          {
            q: '它会自己改我的代码吗？',
            a: '审查只给出意见。使用 fix 和 refine 时，智能体才会修改并提交。',
          },
          {
            q: '有图形界面吗？',
            a: '有终端界面，以及由本地守护进程提供的浏览器界面；用 Go 安装时不包含浏览器部分。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你的代码很大部分由 AI 智能体编写，并希望每次提交都有第二道检查，roborev 值得一试。若代码必须留在本机，请认真选择模型名称；仅用于可信仓库；经常改写历史的话，请留意未解决的 rebase 报告。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[kenn-io/roborev](https://github.com/kenn-io/roborev) — README、安全模型与文档，2026年12月25日读取。',
          '[智能体文档](https://github.com/kenn-io/roborev/blob/main/docs/agents/index.md) — 连接本地端点。',
          '[配置文档](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md) — 遥测与搜索设置。',
          '[Ollama](https://docs.ollama.com/cloud) — 云端模型在 Ollama 服务上运行，2026年12月25日读取。',
          '[0.80.0 版本](https://github.com/kenn-io/roborev/releases/tag/v0.80.0) — 2026年12月23日。',
          '[roborev.io](https://roborev.io) — 官方网站。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Open Code Review](/zh/power-local-llm/opencodereview-review) — 阿里巴巴的开源命令行审查工具，可使用支持工具调用的本地模型。',
          '[PR-Agent](/zh/power-local-llm/pr-agent-review) — 社区维护的拉取请求审查工具，可作为 Action、命令行或服务使用。',
          '[OpenQodex](/zh/power-local-llm/openqodex-review) — 先对改动运行扫描器，再由另一个智能体进程在推送前审查。',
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
    title: 'roborev: مثال Ollama المحلي يستخدم نموذجًا سحابيًا',
    seoTitle: 'roborev: مثال Ollama المحلي يستخدم نموذجًا سحابيًا',
    intro: 'roborev أداة مجانية برخصة MIT تراجع كل commit في Git في الخلفية باستخدام وكيل برمجة تستعمله مسبقًا. تستند هذه المراجعة إلى المستودع الرسمي [kenn-io/roborev](https://github.com/kenn-io/roborev) (ملف README وملفات الوثائق) والإصدارات، وقد قرئت في 25 ديسمبر 2026؛ والموقع الرسمي هو [roborev.io](https://roborev.io). لم تثبّت PromptQuorum الأداة ولم تختبرها.',
    metaDescription: 'يراجع roborev كل commit بوكيلك. مثال Ollama في README يستخدم نموذجًا سحابيًا: ما الذي يبقى محليًا والمتطلبات والنقاط المفتوحة.',
    twitterDescription: 'مراجعة roborev: ما يتطلبه الإعداد المحلي فعلًا، وما يمكن للوكلاء تنفيذه، وما لا يزال مفتوحًا.',
    audience: 'مطورون يتركون وكلاء الذكاء الاصطناعي يكتبون الشيفرة ويريدون فحص كل commit ويهتمون بوجهة شيفرتهم.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'roborev review',
    targetKeywords: [
      'roborev',
      'مراجعة roborev',
      'roborev ollama',
      'roborev نموذج محلي',
      'مراجعة الشيفرة git hook',
      'roborev claude code',
      'roborev codex',
    ],
    current_models_mentioned: [
      'GLM-5.1',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**لا يتضمن roborev نموذجًا، بل يشغّل وكيل برمجة لمراجعة تغييراتك.** **للعمل محليًا اختر نموذجًا مخزنًا فعلًا على جهازك، لأن مثال README ينتهي بـ ‎:cloud.**',
    quickAnswerTop: {
      ar: {
        question: 'هل مثال Ollama في README محلي فعلًا؟',
        answer: 'ليس كما هو مكتوب. يصفه [README](https://github.com/kenn-io/roborev#routing-claude-code-to-a-proxy-ollama-litellm-etc) بأنه «local Ollama for reviews» لكنه يستخدم النموذج glm-5.1:cloud@http://127.0.0.1:11434. وتقول وثائق [Ollama](https://docs.ollama.com/cloud) إن النماذج السحابية تعمل على خدمتها السحابية، فاستبدل الاسم بنموذج نزّلته.',
        bullets: [
          'الطريقة المحلية الموثقة هي توجيه Claude Code إلى عنوان loopback.',
          'تذهب الفروقات ورسائل commit إلى ما هو مضبوط في الوكيل.',
          'يمكن لوكلاء المراجعة تنفيذ أوامر git وshell للقراءة فقط.',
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
        label: 'قبل تثبيت roborev',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو roborev؟',
        anchor: 'what-is-roborev',
      },
      {
        label: 'طرق الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'النماذج المحلية مع roborev',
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
            text: 'roborev مراجع يعمل في الخلفية ويفحص كل commit جديد بوكيل البرمجة لديك.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت خطاف Git وتعمل كالمعتاد فتظهر الملاحظات في الطرفية أو المتصفح.',
          },
        ],
        items: [
          'الإصدار الحالي [0.80.0](https://github.com/kenn-io/roborev/releases/tag/v0.80.0)، نُشر في 23 ديسمبر 2026.',
          'الرخصة MIT والمستودع تابع لمؤسسة kenn-io.',
          'المنصات: macOS وLinux وWindows.',
          'من الوكلاء المذكورين: Codex وClaude Code وGemini وCopilot وOpenCode وCursor وKiro وPi.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى وثائق المستودع؛ لم تُجرِ PromptQuorum اختبارًا عمليًا.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت roborev',
        content: '**تحقق من هذه النقاط قبل إضافة الخطاف.**',
        items: [
          'الوكيل: يلزم تثبيت وكيل مدعوم واحد على الأقل وتسجيل الدخول إليه.',
          'النماذج المحلية: الطريقة في [README](https://github.com/kenn-io/roborev#routing-claude-code-to-a-proxy-ollama-litellm-etc) تستخدم Claude Code مع نموذج وعنوان أساسي، لذا تحتاج إلى Claude Code حتى مع نموذج محلي.',
          'شيفرة غير موثوقة: يقول [نموذج الأمان](https://github.com/kenn-io/roborev#security-model) إن roborev مصمم لقواعد شيفرة موثوقة وينصح بحاوية أو آلة افتراضية للمساهمات المجهولة.',
          'بلاغ مفتوح: تقول [القضية #2772](https://github.com/kenn-io/roborev/issues/2772) إن rebase قد يُضيع المراجعات أو ينقل نتيجة النجاح إلى شيفرة متغيرة.',
          'ما تضيفه هذه الصفحة: تفصيل وسم cloud وحدود الثقة وإعداد القياس في موضع واحد.',
        ],
      },
      overview: {
        id: 'what-is-roborev',
        title: 'ما هو roborev؟',
        content: [
          '**يصفه README في [kenn-io/roborev](https://github.com/kenn-io/roborev) بأنه مراجعة مستمرة للشيفرة لوكلاء البرمجة.** بعد roborev init يضع خطاف post-commit كل commit في طابور المراجعة، وتُقرأ الملاحظات في واجهة الطرفية أو تطبيق محلي في المتصفح.',
          'يسلّم roborev fix الملاحظات إلى وكيل يصلح ويعمل commit، ويكرر roborev refine المراجعة والإصلاح حتى النجاح أو بلوغ الحد.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول عليه',
        content: [
          '**التثبيت بمدير حزم أو سكربت؛ الموقع الرسمي [roborev.io](https://roborev.io).**',
        ],
        columns: [
          'البند',
          'التفاصيل',
        ],
        rows: [
          {
            'البند': 'الموقع',
            'التفاصيل': '[roborev.io](https://roborev.io)',
          },
          {
            'البند': 'macOS',
            'التفاصيل': 'brew install roborev',
          },
          {
            'البند': 'Linux',
            'التفاصيل': 'سكربت التثبيت أو حزم DEB وRPM في إصدارات GitHub',
          },
          {
            'البند': 'Python',
            'التفاصيل': 'pip install roborev (Python 3.9 أو أحدث)',
          },
          {
            'البند': 'الشيفرة',
            'التفاصيل': '[kenn-io/roborev](https://github.com/kenn-io/roborev)',
          },
          {
            'البند': 'السعر',
            'التفاصيل': 'مجاني برخصة MIT؛ وقد يحاسبك الوكلاء المستضافون على حدة',
          },
        ],
        note: 'بعد التثبيت شغّل roborev init داخل مستودعك.',
      },
      localModels: {
        id: 'local-models',
        title: 'النماذج المحلية مع roborev',
        content: [
          '**الطريقة الموثقة للنموذج المحلي هي توجيه Claude Code إلى نقطة وصول محلية.** تعرض [وثائق الوكلاء](https://github.com/kenn-io/roborev/blob/main/docs/agents/index.md) الصيغة model@base_url وتذكر Ollama وLM Studio. ولا يُقبل http غير المشفر إلا لعناوين loopback.',
          'يستخدم البحث الدلالي الاختياري في سجل المراجعات نقطة embeddings منفصلة؛ وتعرض [وثائق الإعداد](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md) مزودًا مستضافًا وخادمًا محليًا، أما البحث بالكلمات فلا يحتاج إلى شيء.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'الوظائف المذكورة في المصادر',
        content: [
          '**ما يلي من وثائق المستودع ولم يُختبر.**',
        ],
        items: [
          'مراجعة كل commit عبر خطاف post-commit.',
          'خطافات للوكلاء تعيد الملاحظات المفتوحة إلى الجلسة الجارية.',
          'أنواع مراجعة مخصصة، منها أنواع صارمة تقتصر على القراءة.',
          'تحليلات مثل التكرار والتعقيد والأمان.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الأذونات ومسار البيانات',
        content: '**مدخل المراجعة هو الفروقات ورسائل commit، وتذهب إلى حيث يرسلها الوكيل المختار.** تقول الأداة إنها تعمل دون خدمة مستضافة. ووفق [وثائق الإعداد](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md) يكون القياس عن بُعد معطلًا ما لم توافق، ويُبقيه ROBOREV_TELEMETRY_ENABLED=0 معطلًا. يعمل وكلاء الإصلاح في worktrees منفصلة بكل الأدوات.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب ولمن لا يناسب',
        items: [
          '**مناسب:** لمطورين يرسل وكلاؤهم commit كثيرًا ويريدون اكتشاف المشكلات مبكرًا.',
          '**مناسب:** لفرق تثق بمحتوى مستودعها وإعداد وكلائها.',
          '**غير مناسب:** لمراجعة طلبات دمج من غرباء على جهازك دون عزل.',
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
            'الأداة': '[Open Code Review](/ar/power-local-llm/opencodereview-review)',
            'وجه الاختلاف': 'أداة مراجعة مفتوحة المصدر من Alibaba لسطر الأوامر يمكنها استخدام نموذج محلي يدعم استدعاء الأدوات.',
          },
          {
            'الأداة': '[PR-Agent](/ar/power-local-llm/pr-agent-review)',
            'وجه الاختلاف': 'مراجع طلبات دمج يصونه المجتمع، ويعمل كـ Action أو CLI أو خدمة.',
          },
          {
            'الأداة': '[OpenQodex](/ar/power-local-llm/openqodex-review)',
            'وجه الاختلاف': 'يشغّل أدوات فحص على التغيير ثم يراجعه وكيل ثانٍ قبل الدفع.',
          },
        ],
        note: 'تتغير الوظائف، فراجع كل مشروع. لم يُختبر أي منها مقابل roborev.',
      },
      faq: {
        id: 'faq',
        title: 'أسئلة شائعة',
        faqs: [
          {
            q: 'هل يمكنني استخدام roborev دون حسابات سحابية؟',
            a: 'يعتمد على الوكيل. مع توجيه Claude Code إلى عنوان loopback ونموذج منزَّل تبقى طلبات المراجعة على جهازك، أما الوكلاء الآخرون فيتبعون إعداداتهم.',
          },
          {
            q: 'هل يغيّر شيفرتي بنفسه؟',
            a: 'المراجعات تبلّغ فقط. أما أمرا fix وrefine فيتيحان لوكيل أن يعدل ويعمل commit.',
          },
          {
            q: 'هل توجد واجهة رسومية؟',
            a: 'توجد واجهة طرفية وواجهة متصفح تقدمها خدمة محلية؛ ولا يتضمن التثبيت عبر Go جزء المتصفح.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'roborev مفيد إذا كان وكلاء الذكاء الاصطناعي يكتبون قسطًا كبيرًا من شيفرتك وتريد نظرة ثانية على كل commit. اختر اسم النموذج بعناية إن وجب أن تبقى الشيفرة على جهازك، واقصره على المستودعات الموثوقة، وتابع بلاغ rebase إن كنت تعيد كتابة السجل كثيرًا.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[kenn-io/roborev](https://github.com/kenn-io/roborev) — README ونموذج الأمان والوثائق، قرئت في 25 ديسمبر 2026.',
          '[وثائق الوكلاء](https://github.com/kenn-io/roborev/blob/main/docs/agents/index.md) — التوجيه إلى نقاط محلية.',
          '[وثائق الإعداد](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md) — القياس عن بُعد والبحث.',
          '[Ollama](https://docs.ollama.com/cloud) — النماذج السحابية تعمل على خدمة Ollama، قرئت في 25 ديسمبر 2026.',
          '[الإصدار 0.80.0](https://github.com/kenn-io/roborev/releases/tag/v0.80.0) — 23 ديسمبر 2026.',
          '[roborev.io](https://roborev.io) — الموقع الرسمي.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Open Code Review](/ar/power-local-llm/opencodereview-review) — أداة مراجعة مفتوحة المصدر من Alibaba لسطر الأوامر يمكنها استخدام نموذج محلي يدعم استدعاء الأدوات.',
          '[PR-Agent](/ar/power-local-llm/pr-agent-review) — مراجع طلبات دمج يصونه المجتمع، ويعمل كـ Action أو CLI أو خدمة.',
          '[OpenQodex](/ar/power-local-llm/openqodex-review) — يشغّل أدوات فحص على التغيير ثم يراجعه وكيل ثانٍ قبل الدفع.',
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
    title: 'roborev의 로컬 Ollama 예시는 클라우드 모델',
    seoTitle: 'roborev의 로컬 Ollama 예시는 클라우드 모델',
    intro: 'roborev는 이미 사용하는 코딩 에이전트로 모든 Git 커밋을 백그라운드에서 검토하는 MIT 라이선스의 무료 도구입니다. 이 리뷰는 공식 저장소 [kenn-io/roborev](https://github.com/kenn-io/roborev)(README와 문서 파일)와 릴리스 정보를 2026년 12월 25일에 확인한 내용에 근거합니다. 공식 사이트는 [roborev.io](https://roborev.io)입니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'roborev는 커밋마다 코딩 에이전트로 검토합니다. README의 Ollama 예시는 클라우드 모델입니다. 로컬에 남는 범위와 요구 사항, 남은 확인점을 정리했습니다.',
    twitterDescription: 'roborev 리뷰: 로컬 구성에 실제로 필요한 것, 에이전트가 실행할 수 있는 것, 남은 문제.',
    audience: 'AI 에이전트가 코드를 작성하게 하면서 모든 커밋을 점검하고, 코드가 어디로 가는지 신경 쓰는 개발자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'roborev review',
    targetKeywords: [
      'roborev',
      'roborev 리뷰',
      'roborev ollama',
      'roborev 로컬 모델',
      '코드 리뷰 git hook',
      'roborev claude code',
      'roborev codex',
    ],
    current_models_mentioned: [
      'GLM-5.1',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**roborev에는 모델이 없으며, 코딩 에이전트를 실행해 커밋을 검토합니다.** **로컬로 쓰려면 실제로 내 컴퓨터에 저장된 모델을 고르십시오. README 예시는 :cloud로 끝납니다.**',
    quickAnswerTop: {
      ko: {
        question: 'README의 Ollama 예시는 정말 로컬입니까?',
        answer: '적힌 그대로는 아닙니다. [README](https://github.com/kenn-io/roborev#routing-claude-code-to-a-proxy-ollama-litellm-etc)는 「local Ollama for reviews」라고 주석을 달았지만 모델 glm-5.1:cloud@http://127.0.0.1:11434를 사용합니다. [Ollama](https://docs.ollama.com/cloud) 문서에 따르면 클라우드 모델은 Ollama의 클라우드에서 실행되므로, 내려받은 모델 이름으로 바꾸십시오.',
        bullets: [
          '문서에 나온 로컬 방식은 Claude Code를 루프백 주소로 향하게 하는 것입니다.',
          'diff와 커밋 메시지는 에이전트에 설정된 곳으로 갑니다.',
          '검토 에이전트는 읽기 전용 git·셸 명령을 실행할 수 있습니다.',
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
        label: 'roborev 설치 전 확인 사항',
        anchor: 'before-you-install',
      },
      {
        label: 'roborev란?',
        anchor: 'what-is-roborev',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: 'roborev에서 로컬 모델 사용',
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
            text: 'roborev는 기존 AI 코딩 에이전트로 새 커밋을 확인하는 백그라운드 검토 도구입니다.',
          },
          {
            type: 'plain-terms',
            text: 'Git 훅을 설치하고 평소처럼 커밋하면 지적 사항이 터미널이나 브라우저에 나타납니다.',
          },
        ],
        items: [
          '현재 버전은 [0.80.0](https://github.com/kenn-io/roborev/releases/tag/v0.80.0)이며 2026년 12월 23일에 게시되었습니다.',
          '라이선스는 MIT이며 저장소는 kenn-io 조직이 관리합니다.',
          '지원 플랫폼: macOS, Linux, Windows.',
          '지원 에이전트에는 Codex, Claude Code, Gemini, Copilot, OpenCode, Cursor, Kiro, Pi 등이 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '저장소 문서에 근거하며 PromptQuorum의 직접 테스트는 없습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'roborev 설치 전 확인 사항',
        content: '**훅을 추가하기 전에 다음을 확인하십시오.**',
        items: [
          '에이전트: 지원 에이전트가 하나 이상 설치되고 인증되어 있어야 합니다.',
          '로컬 모델: [README](https://github.com/kenn-io/roborev#routing-claude-code-to-a-proxy-ollama-litellm-etc)의 방식은 모델과 기본 URL을 지정해 Claude Code를 사용하므로, 로컬 모델이어도 Claude Code가 필요합니다.',
          '신뢰할 수 없는 코드: [보안 모델](https://github.com/kenn-io/roborev#security-model)은 roborev가 신뢰하는 코드베이스용이라며, 모르는 기여에는 컨테이너나 VM을 권합니다.',
          '미해결 보고: [이슈 #2772](https://github.com/kenn-io/roborev/issues/2772)는 rebase 시 검토가 사라지거나 통과 결과가 변경된 코드로 옮겨질 수 있다고 합니다.',
          '이 페이지의 추가 정보: cloud 태그, 신뢰 전제, 텔레메트리 설정을 한곳에 모았습니다.',
        ],
      },
      overview: {
        id: 'what-is-roborev',
        title: 'roborev란?',
        content: [
          '**[kenn-io/roborev](https://github.com/kenn-io/roborev)의 README는 AI 코딩 에이전트를 위한 지속적 코드 리뷰라고 소개합니다.** roborev init 이후 post-commit 훅이 커밋마다 검토를 대기열에 넣고, 결과는 터미널 화면이나 로컬 브라우저 앱에서 봅니다.',
          'roborev fix는 지적 사항을 에이전트에 넘겨 수정·커밋하게 하고, roborev refine은 통과하거나 한도에 도달할 때까지 반복합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**패키지 관리자나 스크립트로 설치합니다. 공식 사이트는 [roborev.io](https://roborev.io)입니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '내용': '[roborev.io](https://roborev.io)',
          },
          {
            '항목': 'macOS',
            '내용': 'brew install roborev',
          },
          {
            '항목': 'Linux',
            '내용': '설치 스크립트 또는 GitHub 릴리스의 DEB·RPM 패키지',
          },
          {
            '항목': 'Python',
            '내용': 'pip install roborev (Python 3.9 이상)',
          },
          {
            '항목': '소스',
            '내용': '[kenn-io/roborev](https://github.com/kenn-io/roborev)',
          },
          {
            '항목': '가격',
            '내용': 'MIT 라이선스 무료. 클라우드 에이전트는 별도 과금될 수 있습니다',
          },
        ],
        note: '설치 후 저장소 안에서 roborev init을 실행하십시오.',
      },
      localModels: {
        id: 'local-models',
        title: 'roborev에서 로컬 모델 사용',
        content: [
          '**문서에 나온 로컬 모델 사용법은 Claude Code를 로컬 엔드포인트로 연결하는 것입니다.** [에이전트 문서](https://github.com/kenn-io/roborev/blob/main/docs/agents/index.md)는 모델@기본URL 형식을 보여 주며 Ollama와 LM Studio를 언급합니다. 평문 http는 루프백 주소에만 허용됩니다.',
          '선택 기능인 검토 기록 의미 검색은 별도의 임베딩 엔드포인트를 씁니다. [설정 문서](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md)에는 호스팅 제공자와 로컬 서버 예가 모두 있으며, 키워드 검색에는 필요 없습니다.',
        ],
      },
      features: {
        id: 'key-features',
        title: '출처에 나온 기능',
        content: [
          '**다음은 저장소 문서에서 가져온 내용이며 테스트하지 않았습니다.**',
        ],
        items: [
          'post-commit 훅을 통한 커밋별 검토.',
          '미해결 지적 사항을 실행 중인 에이전트 세션으로 되돌리는 에이전트 훅.',
          '읽기 도구로 제한한 엄격한 유형을 포함한 사용자 정의 검토.',
          '중복, 복잡도, 보안 등의 분석 유형.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '권한과 데이터 흐름',
        content: '**검토 입력은 diff와 커밋 메시지이며, 선택한 에이전트가 보내는 곳으로 전달됩니다.** roborev는 호스팅 서비스 없이 동작한다고 설명합니다. [설정 문서](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md)에 따르면 사용 텔레메트리는 동의하지 않으면 꺼져 있고, ROBOREV_TELEMETRY_ENABLED=0이면 계속 꺼집니다. 수정 에이전트는 별도 worktree에서 모든 도구를 사용합니다.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자와 부적합한 사용자',
        items: [
          '**적합:** 에이전트가 자주 커밋하고 문제를 일찍 알고 싶은 개발자.',
          '**적합:** 저장소 내용과 에이전트 설정을 신뢰하는 팀.',
          '**부적합:** 모르는 사람의 pull request를 샌드박스 없이 내 컴퓨터에서 검토하려는 경우.',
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
            '도구': '[Open Code Review](/ko/power-local-llm/opencodereview-review)',
            '차이점': '도구 호출이 가능한 로컬 모델을 쓸 수 있는 Alibaba의 오픈소스 명령줄 검토 도구입니다.',
          },
          {
            '도구': '[PR-Agent](/ko/power-local-llm/pr-agent-review)',
            '차이점': '커뮤니티가 관리하는 pull request 검토 도구로 Action, CLI, 서비스로 사용합니다.',
          },
          {
            '도구': '[OpenQodex](/ko/power-local-llm/openqodex-review)',
            '차이점': '변경 사항에 스캐너를 돌린 뒤 두 번째 에이전트가 push 전에 검토합니다.',
          },
        ],
        note: '기능은 바뀔 수 있으니 각 프로젝트를 확인하십시오. roborev와 비교 테스트한 적은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '클라우드 계정 없이 roborev를 쓸 수 있습니까?',
            a: '에이전트에 달려 있습니다. Claude Code를 루프백 주소로 연결하고 내려받은 모델을 쓰면 검토 요청이 내 컴퓨터에 남습니다. 다른 에이전트는 각자 설정을 따릅니다.',
          },
          {
            q: '코드를 스스로 수정합니까?',
            a: '검토는 알리기만 합니다. fix와 refine 명령을 쓰면 에이전트가 수정하고 커밋합니다.',
          },
          {
            q: '그래픽 화면이 있습니까?',
            a: '터미널 화면과 로컬 데몬이 제공하는 브라우저 화면이 있습니다. Go로 설치하면 브라우저 부분은 포함되지 않습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'roborev는 AI 에이전트가 코드의 상당 부분을 작성하고, 커밋마다 한 번 더 확인하고 싶을 때 유용합니다. 코드가 컴퓨터를 벗어나면 안 된다면 모델 이름을 신중히 고르고, 신뢰하는 저장소에만 사용하며, 이력을 자주 다시 쓴다면 미해결 rebase 보고를 확인하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[kenn-io/roborev](https://github.com/kenn-io/roborev) — README, 보안 모델, 문서, 2026년 12월 25일 확인.',
          '[에이전트 문서](https://github.com/kenn-io/roborev/blob/main/docs/agents/index.md) — 로컬 엔드포인트 연결.',
          '[설정 문서](https://github.com/kenn-io/roborev/blob/main/docs/configuration.md) — 텔레메트리와 검색.',
          '[Ollama](https://docs.ollama.com/cloud) — 클라우드 모델은 Ollama 서비스에서 실행, 2026년 12월 25일 확인.',
          '[릴리스 0.80.0](https://github.com/kenn-io/roborev/releases/tag/v0.80.0) — 2026년 12월 23일.',
          '[roborev.io](https://roborev.io) — 공식 사이트.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Open Code Review](/ko/power-local-llm/opencodereview-review) — 도구 호출이 가능한 로컬 모델을 쓸 수 있는 Alibaba의 오픈소스 명령줄 검토 도구입니다.',
          '[PR-Agent](/ko/power-local-llm/pr-agent-review) — 커뮤니티가 관리하는 pull request 검토 도구로 Action, CLI, 서비스로 사용합니다.',
          '[OpenQodex](/ko/power-local-llm/openqodex-review) — 변경 사항에 스캐너를 돌린 뒤 두 번째 에이전트가 push 전에 검토합니다.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
