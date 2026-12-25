// Devo Review: open-source recursive agent (7df-lab)
// Slug: devo-review
// Companion to: opencode-review, aider-review, cline-review
// Sources (all read 2026-12-25, no hands-on testing): devo.7df.ai + docs (permissions, providers), github.com/7df-lab/devo README,
// LICENSE, release v0.2.26 (2026-12-23), docs/workspace-trust.md, docs/local-models.zh-CN.md, docs/web-tools.zh-CN.md,
// docs/provider/choosing-models.md, release.yml, electron-builder.yml, issue 159. No privacy policy page found (devo.7df.ai/privacy 404).
// Free (MIT): no storefront prices, so no currency localisation needed. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://devo.7df.ai',
    nugget: {
      angle: 'folder trust prompt covers only the terminal',
      fact: 'The workspace trust documentation says the prompt protects the interactive TUI only; Desktop, headless devo prompt and Native/ACP clients are not gated.',
      sourceUrl: 'https://github.com/7df-lab/devo/blob/main/docs/workspace-trust.md',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Devo Review: Folder Trust Prompt Covers Only the Terminal',
    seoTitle: 'Devo Review: Folder Trust Prompt Covers Only the Terminal',
    intro: 'Devo is an open-source agent from the [7df-lab repository](https://github.com/7df-lab/devo) that works through multi-step tasks in a persistent Python workspace and can hand subtasks to child agents. It ships as a desktop app and a terminal tool. This review is based on the official site, the README, the project\'s documentation and its issue tracker, read on 25 December 2026; PromptQuorum has not installed or tested Devo.',
    metaDescription: 'Devo\'s docs say its folder trust prompt guards the terminal UI, not the desktop app or devo prompt. MIT agent; local models need your own endpoint.',
    twitterDescription: 'Devo review: an MIT-licensed recursive agent whose folder trust prompt, per its docs, does not cover the desktop app. What to check before installing.',
    audience: 'Developers who want to know what Devo can do on their machine, how to point it at a local model and what its own documentation leaves open.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'devo review',
    targetKeywords: [
      'devo review',
      'devo agent',
      'devo coding agent',
      'devo local model',
      'devo ollama',
      '7df devo',
      'recursive agent local llm',
    ],
    current_models_mentioned: [
      'Qwen',
      'DeepSeek',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**Devo is a free, MIT-licensed agent that runs a local runtime and sends prompts to the model provider you choose.** **Its own docs say the folder trust prompt protects only the interactive terminal UI, not the desktop app or `devo prompt`.**',
    quickAnswerTop: {
      en: {
        question: 'Can Devo run with a local model?',
        answer: 'Yes, through an endpoint you run yourself. The project\'s [local model guide](https://github.com/7df-lab/devo/blob/main/docs/local-models.zh-CN.md), written in Chinese, shows how to connect Ollama, LM Studio, vLLM or llama.cpp; Devo does not download models or start an inference engine.',
        bullets: [
          'Cloud providers work too, so local use is a setting and not the default for every install.',
          'Desktop installers exist for macOS, Windows and Linux.',
          'The README calls Devo pre-1.0, so settings may change.',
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
        label: 'What Devo Is',
        anchor: 'what-is-devo',
      },
      {
        label: 'Get Devo',
        anchor: 'get-it',
      },
      {
        label: 'Features in the Sources',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Permissions',
        anchor: 'privacy',
      },
      {
        label: 'What We Could Not Verify',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternatives',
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
            text: 'Devo is an open-source agent that plans and runs multi-step work on your computer while the language model comes from a provider or server you pick.',
          },
          {
            type: 'plain-terms',
            text: 'You install the app, connect a model and give it a task; it can run code and shell commands within the permission preset you choose.',
          },
        ],
        items: [
          'Release: version 0.2.26, published 23 December 2026 on [GitHub](https://github.com/7df-lab/devo/releases/tag/v0.2.26), so no stale-project warning applies.',
          'Models: you bring them, through OpenAI-compatible or Anthropic Messages endpoints.',
          'Install: installer files for the desktop app, or a one-line script for the terminal tool.',
          'Cost and licence: free under MIT; a cloud model provider would bill you separately.',
          'Maker: the 7df-lab GitHub organisation; the licence names Qi\'ao Wang as copyright holder.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Source-based review. PromptQuorum has not run Devo, so task quality, speed and reliability are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        content: '**Devo can execute code with your user rights, so read how trust and permissions work before opening an unfamiliar project.**',
        items: [
          'Trust prompt: the [workspace trust page](https://github.com/7df-lab/devo/blob/main/docs/workspace-trust.md) says it admits a folder for the terminal UI only; desktop, headless and protocol clients are not gated, and it is not a sandbox.',
          'Python: the [README](https://github.com/7df-lab/devo/blob/main/README.md) says Python kernels are trusted processes with your user rights, not OS-isolated environments.',
          'Open report: [issue 159](https://github.com/7df-lab/devo/issues/159), filed in July 2026 and still open, describes a project config file running a shell command at session start without approval.',
          'macOS signing: the [release workflow](https://github.com/7df-lab/devo/blob/main/.github/workflows/release.yml) switches signing identity discovery off and notarization is commented out in the [build file](https://github.com/7df-lab/devo/blob/main/apps/desktop/electron-builder.yml), so macOS may show a Gatekeeper warning; the files were not checked.',
          'Alternatives: [OpenCode](/power-local-llm/opencode-review) for a terminal agent with many providers, [Aider](/power-local-llm/aider-review) for git-based pair programming, [Cline](/power-local-llm/cline-review) inside VS Code.',
        ],
        note: 'What this page adds: the trust, isolation and signing facts in one place. Read on 25 December 2026.',
      },
      overview: {
        id: 'what-is-devo',
        title: 'What Devo Is',
        content: [
          '**Devo is a recursive agent: it keeps Python variables and intermediate results across tool calls and can delegate independent subtasks to child agents.** The runtime is written in Rust; the desktop app and the terminal interface sit on top of it.',
          'The README compares it with Claude Code and Codex and says Devo works with cloud providers, local endpoints and private gateways. The code is at [github.com/7df-lab/devo](https://github.com/7df-lab/devo), and the project website is [devo.7df.ai](https://devo.7df.ai).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get Devo',
        content: [
          '**Devo is downloaded from GitHub Releases as an installer, or installed for the terminal with one script.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'macOS app',
            'How to get it': '[DMG for Apple Silicon or Intel](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            Option: 'Windows app',
            'How to get it': '[Installer for x64 or ARM64](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            Option: 'Linux app',
            'How to get it': '[AppImage, deb or rpm](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            Option: 'Terminal tool',
            'How to get it': '[curl or PowerShell script](https://github.com/7df-lab/devo/blob/main/README.md)',
          },
          {
            Option: 'Website',
            'How to get it': '[devo.7df.ai](https://devo.7df.ai)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'None found on the website',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/7df-lab/devo](https://github.com/7df-lab/devo), MIT',
          },
        ],
        note: 'The release notes say terminal bundles include Node.js and Python; on Windows the README asks you to install Git for Windows for shell commands.',
      },
      features: {
        id: 'key-features',
        title: 'Features in the Sources',
        content: [
          '**These points come from the README, the release notes and the documentation; none was tested.**',
        ],
        items: [
          '**Persistent workspace.** Variables and intermediate results stay available across tool calls.',
          '**Child agents.** Subtasks run in their own sessions, and each child can use a different configured model.',
          '**Tools.** The README lists MCP, skills, permissions and resumable sessions.',
          '**Office files.** Release notes say packaged builds include Word, Excel and PowerPoint skills.',
          '**Context setting.** The local model guide says a custom model without a context window value is treated as 200,000 tokens, so set the real number.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Permissions',
        content: [
          '**Prompts go to the model endpoint you configure, so whether your code stays on your machine depends on that choice.** A local model does not make the whole app offline: the local model guide lists a remote model directory, web tools and update checks. The [web tools page](https://github.com/7df-lab/devo/blob/main/docs/web-tools.zh-CN.md) adds that search defaults to the model provider and page fetching to a direct request from your computer.',
          'The [permissions page](https://devo.7df.ai/docs/using-devo/permissions) describes four presets. Read Only allows reading files in the workspace. Default also allows edits and shell commands there and asks before internet access or changes outside it. Auto-review sends approval requests to an automatic reviewer first. Full Access removes those prompts.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Task quality.** No tasks were run here, and no benchmark is relied on.',
          '**Network traffic.** The app was not inspected, and no privacy policy was found on the website.',
          '**Current behaviour of issue 159.** Whether 0.2.26 still runs such a hook in the desktop app was not tested.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternatives',
        columns: [
          'App',
          'Platforms',
          'Price / license',
          'Key difference',
        ],
        rows: [
          {
            App: '[OpenCode](/power-local-llm/opencode-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free core / MIT',
            'Key difference': 'Terminal-first agent with many providers',
          },
          {
            App: '[Aider](/power-local-llm/aider-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'Pair programmer that works through git diffs',
          },
          {
            App: '[Cline](/power-local-llm/cline-review)',
            Platforms: 'VS Code on Mac, Windows, Linux',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'Agent inside the editor',
          },
        ],
        note: 'Check each project\'s current release before choosing; none of these was tested against Devo.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Devo work without an internet connection?',
            a: 'The release notes say cloud inference still needs connectivity; for disconnected use they point to a preloaded local or LAN model and offline installer options.',
          },
          {
            q: 'Do I need Python or Node.js installed?',
            a: 'No, according to the release notes: the installer caches private Node.js and Python runtime packs.',
          },
          {
            q: 'Which API formats can a local server use?',
            a: 'The README names OpenAI-compatible Chat Completions, OpenAI-compatible Responses and Anthropic Messages.',
          },
          {
            q: 'Where is the local model documentation?',
            a: 'The detailed guide is in the repository in Chinese; the website also has English configuration pages.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Devo suits developers who want an inspectable, MIT-licensed agent with child agents and are comfortable configuring a model endpoint. Treat it as software that can act with your user rights: keep the permission preset narrow, open only folders you trust, and remember that the documented folder trust prompt does not cover the desktop app. It is pre-1.0 and was not tested here.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Devo website](https://devo.7df.ai) — product description, read 25 December 2026.',
          '[README](https://github.com/7df-lab/devo/blob/main/README.md) — providers, installation and the Python isolation note.',
          '[Release v0.2.26](https://github.com/7df-lab/devo/releases/tag/v0.2.26) — published 23 December 2026.',
          '[Workspace trust](https://github.com/7df-lab/devo/blob/main/docs/workspace-trust.md), [local models](https://github.com/7df-lab/devo/blob/main/docs/local-models.zh-CN.md) and [web tools](https://github.com/7df-lab/devo/blob/main/docs/web-tools.zh-CN.md) — project documentation.',
          '[Permissions](https://devo.7df.ai/docs/using-devo/permissions) — presets and approvals.',
          '[Issue 159](https://github.com/7df-lab/devo/issues/159) — a user report, still open.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[OpenCode Review](/power-local-llm/opencode-review) — terminal-first coding agent.',
          '[Aider Review](/power-local-llm/aider-review) — git-native pair programming in the terminal.',
          '[Cline Review](/power-local-llm/cline-review) — coding agent for VS Code.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Devo Review: Folder Trust Prompt Covers Only the Terminal',
      description: 'Devo\'s docs say its folder trust prompt guards the terminal UI, not the desktop app or devo prompt. MIT agent; local models need your own endpoint.',
      url: 'https://www.promptquorum.com/power-local-llm/devo-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Expert',
      audience: {
        '@type': 'Audience',
        audienceType: 'Developers evaluating a local-capable coding agent',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Devo',
        },
        {
          '@type': 'Thing',
          name: 'Coding agent',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
        {
          '@type': 'Thing',
          name: 'MIT License',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/devo-review',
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
          name: 'Devo Review',
          item: 'https://www.promptquorum.com/power-local-llm/devo-review',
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
    title: 'Devo im Test: Die Vertrauensabfrage gilt nur im Terminal',
    seoTitle: 'Devo im Test: Die Vertrauensabfrage gilt nur im Terminal',
    intro: 'Devo ist ein Open-Source-Agent aus dem [Repository 7df-lab](https://github.com/7df-lab/devo). Er arbeitet mehrstufige Aufgaben in einer dauerhaften Python-Umgebung ab und kann Teilaufgaben an untergeordnete Agenten abgeben. Es gibt eine Desktop-App und ein Terminal-Werkzeug. Grundlage dieses Beitrags sind die offizielle Website, die README, die Projektdokumentation und der Issue-Tracker, gelesen am 25. Dezember 2026; PromptQuorum hat Devo nicht installiert oder getestet.',
    metaDescription: 'Laut Doku schützt die Ordner-Abfrage von Devo nur die Terminal-Oberfläche, nicht Desktop-App oder devo prompt. MIT-Agent, eigener Modell-Endpunkt.',
    twitterDescription: 'Devo geprüft anhand der Quellen: ein MIT-lizenzierter rekursiver Agent, dessen Ordner-Abfrage laut Doku die Desktop-App nicht abdeckt.',
    audience: 'Entwickler, die wissen wollen, was Devo auf ihrem Rechner tun darf, wie man ein lokales Modell anbindet und was die Dokumentation offen lässt.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'devo test',
    targetKeywords: [
      'devo test',
      'devo agent',
      'devo coding agent',
      'devo lokales modell',
      'devo ollama',
      '7df devo',
      'rekursiver ki-agent lokal',
    ],
    current_models_mentioned: [
      'Qwen',
      'DeepSeek',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**Devo ist ein kostenloser Agent unter MIT-Lizenz, der eine lokale Laufzeit nutzt und Prompts an den von Ihnen gewählten Modellanbieter sendet.** **Laut eigener Dokumentation schützt die Ordner-Vertrauensabfrage nur die interaktive Terminal-Oberfläche, nicht die Desktop-App oder `devo prompt`.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Devo mit einem lokalen Modell?',
        answer: 'Ja, über einen Endpunkt, den Sie selbst betreiben. Die [Anleitung für lokale Modelle](https://github.com/7df-lab/devo/blob/main/docs/local-models.zh-CN.md), auf Chinesisch verfasst, zeigt die Anbindung von Ollama, LM Studio, vLLM oder llama.cpp; Devo lädt keine Modelle und startet keine Inferenz-Engine.',
        bullets: [
          'Cloud-Anbieter funktionieren ebenfalls; der lokale Betrieb ist eine Einstellung und nicht der Zustand jeder Installation.',
          'Desktop-Installer gibt es für macOS, Windows und Linux.',
          'Die README bezeichnet Devo als Vorversion (vor 1.0), Einstellungen können sich ändern.',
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
        label: 'Was Devo ist',
        anchor: 'what-is-devo',
      },
      {
        label: 'Devo beziehen',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen laut Quellen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Berechtigungen',
        anchor: 'privacy',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternativen',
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
            text: 'Devo ist ein Open-Source-Agent, der mehrstufige Arbeit auf Ihrem Rechner plant und ausführt, während das Sprachmodell von einem Anbieter oder Server Ihrer Wahl kommt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren die App, verbinden ein Modell und geben eine Aufgabe; der Agent darf im Rahmen der gewählten Berechtigungsstufe Code und Shell-Befehle ausführen.',
          },
        ],
        items: [
          'Version: 0.2.26, veröffentlicht am 23. Dezember 2026 auf [GitHub](https://github.com/7df-lab/devo/releases/tag/v0.2.26); eine Warnung wegen veralteter Pflege ist daher nicht nötig.',
          'Modelle: Sie bringen sie selbst mit, über OpenAI-kompatible oder Anthropic-Messages-Endpunkte.',
          'Installation: Installationsdateien für die Desktop-App oder ein einzeiliges Skript für das Terminal-Werkzeug.',
          'Kosten und Lizenz: kostenlos unter MIT; ein Cloud-Modellanbieter rechnet gesondert ab.',
          'Herkunft: die GitHub-Organisation 7df-lab; die Lizenz nennt Qi\'ao Wang als Rechteinhaber.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Beitrag auf Quellenbasis. PromptQuorum hat Devo nicht ausgeführt; Ergebnisqualität, Tempo und Zuverlässigkeit sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        content: '**Devo kann Code mit Ihren Benutzerrechten ausführen. Lesen Sie daher, wie Vertrauen und Berechtigungen funktionieren, bevor Sie ein fremdes Projekt öffnen.**',
        items: [
          'Vertrauensabfrage: Laut [Seite zum Arbeitsbereich-Vertrauen](https://github.com/7df-lab/devo/blob/main/docs/workspace-trust.md) gilt sie nur für die Terminal-Oberfläche; Desktop, Headless- und Protokoll-Clients werden nicht geprüft, und sie ist keine Sandbox.',
          'Python: Laut [README](https://github.com/7df-lab/devo/blob/main/README.md) laufen die Python-Kernel als vertrauenswürdige Prozesse mit Ihren Rechten, nicht in einer vom Betriebssystem isolierten Umgebung.',
          'Offene Meldung: [Issue 159](https://github.com/7df-lab/devo/issues/159) vom Juli 2026, weiterhin offen, beschreibt eine Projekt-Konfigurationsdatei, die beim Sitzungsstart ohne Freigabe einen Shell-Befehl ausführt.',
          'macOS-Signatur: Der [Release-Workflow](https://github.com/7df-lab/devo/blob/main/.github/workflows/release.yml) schaltet die Suche nach Signaturzertifikaten ab, und die Notarisierung ist in der [Build-Datei](https://github.com/7df-lab/devo/blob/main/apps/desktop/electron-builder.yml) auskommentiert; macOS kann daher eine Gatekeeper-Warnung zeigen; die Dateien wurden nicht geprüft.',
          'Alternativen: [OpenCode](/de/power-local-llm/opencode-review) als Terminal-Agent mit vielen Anbietern, [Aider](/de/power-local-llm/aider-review) für Pair Programming mit Git, [Cline](/de/power-local-llm/cline-review) in VS Code.',
        ],
        note: 'Was diese Seite ergänzt: die Fakten zu Vertrauen, Isolation und Signatur an einer Stelle. Gelesen am 25. Dezember 2026.',
      },
      overview: {
        id: 'what-is-devo',
        title: 'Was Devo ist',
        content: [
          '**Devo ist ein rekursiver Agent: Er behält Python-Variablen und Zwischenergebnisse über Werkzeugaufrufe hinweg und kann unabhängige Teilaufgaben an untergeordnete Agenten übergeben.** Die Laufzeit ist in Rust geschrieben; Desktop-App und Terminal-Oberfläche setzen darauf auf.',
          'Die README vergleicht Devo mit Claude Code und Codex und nennt Cloud-Anbieter, lokale Endpunkte und private Gateways als Modellquellen. Der Code liegt unter [github.com/7df-lab/devo](https://github.com/7df-lab/devo), die Projektwebsite ist [devo.7df.ai](https://devo.7df.ai).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Devo beziehen',
        content: [
          '**Devo gibt es als Installer über GitHub Releases oder per Skript für das Terminal.**',
        ],
        columns: [
          'Option',
          'Bezugsweg',
        ],
        rows: [
          {
            Option: 'macOS-App',
            Bezugsweg: '[DMG für Apple Silicon oder Intel](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            Option: 'Windows-App',
            Bezugsweg: '[Installer für x64 oder ARM64](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            Option: 'Linux-App',
            Bezugsweg: '[AppImage, deb oder rpm](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            Option: 'Terminal',
            Bezugsweg: '[curl- oder PowerShell-Skript](https://github.com/7df-lab/devo/blob/main/README.md)',
          },
          {
            Option: 'Website',
            Bezugsweg: '[devo.7df.ai](https://devo.7df.ai)',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezugsweg: 'Auf der Website nicht gefunden',
          },
          {
            Option: 'Quellcode',
            Bezugsweg: '[github.com/7df-lab/devo](https://github.com/7df-lab/devo), MIT',
          },
        ],
        note: 'Laut Release-Notizen enthalten die Terminal-Pakete Node.js und Python; unter Windows soll man laut README Git for Windows für Shell-Befehle installieren.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: [
          '**Diese Punkte stammen aus README, Release-Notizen und Dokumentation; keiner wurde getestet.**',
        ],
        items: [
          '**Dauerhafter Arbeitsbereich.** Variablen und Zwischenergebnisse bleiben über Werkzeugaufrufe erhalten.',
          '**Untergeordnete Agenten.** Teilaufgaben laufen in eigenen Sitzungen, jeder Agent kann ein anderes eingerichtetes Modell nutzen.',
          '**Werkzeuge.** Die README nennt MCP, Skills, Berechtigungen und fortsetzbare Sitzungen.',
          '**Office-Dateien.** Laut Release-Notizen bringen die Pakete Skills für Word, Excel und PowerPoint mit.',
          '**Kontextfenster.** Laut Anleitung für lokale Modelle wird ein eigenes Modell ohne Angabe mit 200.000 Tokens angesetzt; tragen Sie den echten Wert ein.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Berechtigungen',
        content: [
          '**Prompts gehen an den Modell-Endpunkt, den Sie einrichten; ob Ihr Code auf Ihrem Rechner bleibt, hängt von dieser Wahl ab.** Ein lokales Modell macht die App nicht komplett offline: Die Anleitung nennt ein externes Modellverzeichnis, Web-Werkzeuge und Update-Prüfungen. Die [Seite zu den Web-Werkzeugen](https://github.com/7df-lab/devo/blob/main/docs/web-tools.zh-CN.md) ergänzt: Die Suche läuft standardmäßig über den Modellanbieter, Seitenabrufe als direkte Anfrage von Ihrem Rechner.',
          'Die [Seite zu den Berechtigungen](https://devo.7df.ai/docs/using-devo/permissions) beschreibt vier Stufen. Read Only erlaubt das Lesen von Dateien im Arbeitsbereich. Default erlaubt dort zusätzlich Änderungen und Shell-Befehle und fragt vor Internetzugriff oder Änderungen außerhalb. Auto-review legt Freigaben zuerst einem automatischen Prüfer vor. Full Access entfernt die Abfragen.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Ergebnisqualität.** Es wurden keine Aufgaben ausgeführt und keine Benchmarks herangezogen.',
          '**Netzwerkverkehr.** Die App wurde nicht untersucht, und auf der Website fand sich keine Datenschutzerklärung.',
          '**Stand zu Issue 159.** Ob 0.2.26 einen solchen Hook in der Desktop-App noch ausführt, wurde nicht geprüft.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Unterschied',
        ],
        rows: [
          {
            App: '[OpenCode](/de/power-local-llm/opencode-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kern gratis / MIT',
            Unterschied: 'Terminal-Agent mit vielen Anbietern',
          },
          {
            App: '[Aider](/de/power-local-llm/aider-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Gratis / Apache 2.0',
            Unterschied: 'Pair Programmer mit Git-Diffs',
          },
          {
            App: '[Cline](/de/power-local-llm/cline-review)',
            Plattformen: 'VS Code auf Mac, Windows, Linux',
            'Preis / Lizenz': 'Gratis / Apache 2.0',
            Unterschied: 'Agent direkt im Editor',
          },
        ],
        note: 'Prüfen Sie vor der Wahl den aktuellen Stand jedes Projekts; keines wurde gegen Devo getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Funktioniert Devo ohne Internet?',
            a: 'Laut Release-Notizen braucht Cloud-Inferenz weiterhin eine Verbindung; für den Offline-Betrieb verweisen sie auf ein vorab geladenes lokales oder LAN-Modell und Offline-Installationsoptionen.',
          },
          {
            q: 'Muss ich Python oder Node.js installieren?',
            a: 'Nein, laut Release-Notizen legt der Installer eigene Node.js- und Python-Laufzeitpakete ab.',
          },
          {
            q: 'Welche API-Formate darf ein lokaler Server nutzen?',
            a: 'Die README nennt OpenAI-kompatible Chat Completions, OpenAI-kompatible Responses und Anthropic Messages.',
          },
          {
            q: 'Wo steht die Anleitung für lokale Modelle?',
            a: 'Die ausführliche Anleitung liegt auf Chinesisch im Repository; die Website hat zudem englische Konfigurationsseiten.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Devo passt zu Entwicklern, die einen einsehbaren Agenten unter MIT-Lizenz mit Unter-Agenten wollen und selbst einen Modell-Endpunkt einrichten. Behandeln Sie ihn als Software, die mit Ihren Rechten handeln kann: Berechtigungsstufe eng halten, nur vertrauenswürdige Ordner öffnen, und die dokumentierte Ordner-Vertrauensabfrage deckt die Desktop-App nicht ab. Devo ist vor Version 1.0 und wurde hier nicht getestet.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Devo-Website](https://devo.7df.ai) — Produktbeschreibung, gelesen am 25. Dezember 2026.',
          '[README](https://github.com/7df-lab/devo/blob/main/README.md) — Anbieter, Installation und Hinweis zur Python-Isolation.',
          '[Release v0.2.26](https://github.com/7df-lab/devo/releases/tag/v0.2.26) — veröffentlicht am 23. Dezember 2026.',
          '[Arbeitsbereich-Vertrauen](https://github.com/7df-lab/devo/blob/main/docs/workspace-trust.md), [lokale Modelle](https://github.com/7df-lab/devo/blob/main/docs/local-models.zh-CN.md) und [Web-Werkzeuge](https://github.com/7df-lab/devo/blob/main/docs/web-tools.zh-CN.md) — Projektdokumentation.',
          '[Berechtigungen](https://devo.7df.ai/docs/using-devo/permissions) — Stufen und Freigaben.',
          '[Issue 159](https://github.com/7df-lab/devo/issues/159) — Meldung eines Nutzers, noch offen.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[OpenCode im Test](/de/power-local-llm/opencode-review) — Coding-Agent für das Terminal.',
          '[Aider im Test](/de/power-local-llm/aider-review) — Pair Programming mit Git im Terminal.',
          '[Cline im Test](/de/power-local-llm/cline-review) — Coding-Agent für VS Code.',
          '[Verzeichnis lokaler KI-Software](/de/directory) — alle Werkzeuge für lokale KI.',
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
    title: 'Devo: el aviso de confianza solo protege el terminal',
    seoTitle: 'Devo: el aviso de confianza solo protege el terminal',
    intro: 'Devo es un agente de código abierto del [repositorio 7df-lab](https://github.com/7df-lab/devo) que resuelve tareas de varios pasos en un espacio de trabajo Python persistente y puede delegar subtareas en agentes hijos. Se ofrece como app de escritorio y como herramienta de terminal. Este análisis se basa en el sitio oficial, el README, la documentación del proyecto y su gestor de incidencias, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Devo.',
    metaDescription: 'Según su documentación, el aviso de carpeta de Devo cubre la interfaz de terminal, no la app de escritorio ni devo prompt. Agente MIT, modelo propio.',
    twitterDescription: 'Análisis de Devo según sus fuentes: un agente recursivo con licencia MIT cuyo aviso de confianza no cubre la app de escritorio.',
    audience: 'Desarrolladores que quieren saber qué puede hacer Devo en su equipo, cómo conectar un modelo local y qué deja abierto su documentación.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'devo análisis',
    targetKeywords: [
      'devo análisis',
      'devo agente',
      'devo agente de código',
      'devo modelo local',
      'devo ollama',
      '7df devo',
      'agente recursivo local',
    ],
    current_models_mentioned: [
      'Qwen',
      'DeepSeek',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**Devo es un agente gratuito con licencia MIT que usa un entorno local de ejecución y envía los prompts al proveedor de modelos que elijas.** **Su propia documentación indica que el aviso de confianza de carpeta protege solo la interfaz interactiva del terminal, no la app de escritorio ni `devo prompt`.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede Devo usar un modelo local?',
        answer: 'Sí, mediante un endpoint que tú mismo ejecutas. La [guía de modelos locales](https://github.com/7df-lab/devo/blob/main/docs/local-models.zh-CN.md), escrita en chino, explica cómo conectar Ollama, LM Studio, vLLM o llama.cpp; Devo no descarga modelos ni arranca un motor de inferencia.',
        bullets: [
          'También funcionan proveedores en la nube: el uso local es una configuración, no el estado de toda instalación.',
          'Hay instaladores de escritorio para macOS, Windows y Linux.',
          'El README presenta Devo como anterior a la versión 1.0, así que los ajustes pueden cambiar.',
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
        label: 'Qué es Devo',
        anchor: 'what-is-devo',
      },
      {
        label: 'Cómo obtener Devo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones según las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y permisos',
        anchor: 'privacy',
      },
      {
        label: 'Lo que no pudimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternativas',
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
            text: 'Devo es un agente de código abierto que planifica y ejecuta trabajo de varios pasos en tu ordenador, mientras el modelo de lenguaje procede del proveedor o servidor que elijas.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas la app, conectas un modelo y le das una tarea; puede ejecutar código y órdenes de shell dentro del nivel de permisos que escojas.',
          },
        ],
        items: [
          'Versión: 0.2.26, publicada el 23 de diciembre de 2026 en [GitHub](https://github.com/7df-lab/devo/releases/tag/v0.2.26), así que no corresponde un aviso de proyecto abandonado.',
          'Modelos: los aportas tú, mediante endpoints compatibles con OpenAI o con Anthropic Messages.',
          'Instalación: instaladores para la app de escritorio o un script de una línea para la herramienta de terminal.',
          'Coste y licencia: gratis bajo MIT; un proveedor de modelos en la nube factura aparte.',
          'Autoría: la organización 7df-lab en GitHub; la licencia nombra a Qi\'ao Wang como titular.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análisis basado en fuentes. PromptQuorum no ha ejecutado Devo, así que no se evalúan calidad, velocidad ni fiabilidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        content: '**Devo puede ejecutar código con tus permisos de usuario, así que revisa cómo funcionan la confianza y los permisos antes de abrir un proyecto desconocido.**',
        items: [
          'Aviso de confianza: según la [página de confianza del espacio de trabajo](https://github.com/7df-lab/devo/blob/main/docs/workspace-trust.md), solo admite carpetas en la interfaz de terminal; escritorio, modo sin interfaz y clientes por protocolo no pasan por él, y no es un entorno aislado.',
          'Python: según el [README](https://github.com/7df-lab/devo/blob/main/README.md), los kernels de Python son procesos de confianza con tus permisos, no entornos aislados por el sistema operativo.',
          'Informe abierto: la [incidencia 159](https://github.com/7df-lab/devo/issues/159), de julio de 2026 y aún abierta, describe un archivo de configuración del proyecto que ejecuta una orden al iniciar la sesión sin aprobación.',
          'Firma en macOS: el [flujo de publicación](https://github.com/7df-lab/devo/blob/main/.github/workflows/release.yml) desactiva la búsqueda de identidad de firma y la notarización está comentada en el [archivo de compilación](https://github.com/7df-lab/devo/blob/main/apps/desktop/electron-builder.yml); macOS puede mostrar un aviso de Gatekeeper; no se revisaron los archivos.',
          'Alternativas: [OpenCode](/es/power-local-llm/opencode-review) como agente de terminal con muchos proveedores, [Aider](/es/power-local-llm/aider-review) para programar en pareja con git, [Cline](/es/power-local-llm/cline-review) dentro de VS Code.',
        ],
        note: 'Lo que añade esta página: los datos sobre confianza, aislamiento y firma en un solo lugar. Leído el 25 de diciembre de 2026.',
      },
      overview: {
        id: 'what-is-devo',
        title: 'Qué es Devo',
        content: [
          '**Devo es un agente recursivo: conserva variables y resultados intermedios de Python entre llamadas a herramientas y puede delegar subtareas independientes en agentes hijos.** El entorno de ejecución está escrito en Rust; la app de escritorio y la interfaz de terminal se apoyan en él.',
          'El README lo compara con Claude Code y Codex y señala que Devo trabaja con proveedores en la nube, endpoints locales y pasarelas privadas. El código está en [github.com/7df-lab/devo](https://github.com/7df-lab/devo) y el sitio del proyecto es [devo.7df.ai](https://devo.7df.ai).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtener Devo',
        content: [
          '**Devo se descarga como instalador desde GitHub Releases o se instala en el terminal con un script.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'App para macOS',
            'Cómo obtenerlo': '[DMG para Apple Silicon o Intel](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            'Opción': 'App para Windows',
            'Cómo obtenerlo': '[Instalador x64 o ARM64](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            'Opción': 'App para Linux',
            'Cómo obtenerlo': '[AppImage, deb o rpm](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            'Opción': 'Terminal',
            'Cómo obtenerlo': '[Script curl o PowerShell](https://github.com/7df-lab/devo/blob/main/README.md)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[devo.7df.ai](https://devo.7df.ai)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': 'No se encontró política en el sitio',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[github.com/7df-lab/devo](https://github.com/7df-lab/devo), MIT',
          },
        ],
        note: 'Según las notas de la versión, los paquetes de terminal incluyen Node.js y Python; en Windows, el README pide instalar Git for Windows para las órdenes de shell.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones según las fuentes',
        content: [
          '**Estos puntos proceden del README, las notas de versión y la documentación; no se ha probado ninguno.**',
        ],
        items: [
          '**Espacio persistente.** Variables y resultados intermedios se mantienen entre llamadas.',
          '**Agentes hijos.** Las subtareas corren en sesiones propias y cada una puede usar otro modelo configurado.',
          '**Herramientas.** El README enumera MCP, skills, permisos y sesiones que se pueden reanudar.',
          '**Archivos de ofimática.** Según las notas, los paquetes incluyen skills para Word, Excel y PowerPoint.',
          '**Ventana de contexto.** La guía de modelos locales indica que un modelo propio sin ese valor se trata como de 200.000 tokens; escribe la cifra real.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y permisos',
        content: [
          '**Los prompts van al endpoint que configures, así que de esa elección depende que tu código se quede en tu equipo.** Un modelo local no deja la app totalmente sin conexión: la guía menciona un directorio remoto de modelos, herramientas web y comprobación de actualizaciones. La [página de herramientas web](https://github.com/7df-lab/devo/blob/main/docs/web-tools.zh-CN.md) añade que la búsqueda usa por defecto el proveedor del modelo y la lectura de páginas una petición directa desde tu equipo.',
          'La [página de permisos](https://devo.7df.ai/docs/using-devo/permissions) describe cuatro niveles. Read Only permite leer archivos del espacio de trabajo. Default añade cambios y órdenes de shell dentro de él y pide permiso antes de acceder a internet o salir de él. Auto-review envía las aprobaciones primero a un revisor automático. Full Access elimina esos avisos.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad en tareas.** No se ejecutó ninguna tarea ni se usó ningún benchmark.',
          '**Tráfico de red.** No se inspeccionó la app y no se halló política de privacidad en el sitio.',
          '**Estado de la incidencia 159.** No se comprobó si la 0.2.26 sigue ejecutando ese hook en la app de escritorio.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas',
        columns: [
          'App',
          'Plataformas',
          'Precio / licencia',
          'Diferencia',
        ],
        rows: [
          {
            App: '[OpenCode](/es/power-local-llm/opencode-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Núcleo gratis / MIT',
            Diferencia: 'Agente de terminal con muchos proveedores',
          },
          {
            App: '[Aider](/es/power-local-llm/aider-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache 2.0',
            Diferencia: 'Programa en pareja mediante diffs de git',
          },
          {
            App: '[Cline](/es/power-local-llm/cline-review)',
            Plataformas: 'VS Code en Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache 2.0',
            Diferencia: 'Agente dentro del editor',
          },
        ],
        note: 'Consulta la versión actual de cada proyecto antes de elegir; ninguno se probó frente a Devo.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona Devo sin internet?',
            a: 'Las notas de versión dicen que la inferencia en la nube requiere conexión; para trabajar desconectado remiten a un modelo local o de red local ya descargado y a opciones de instalación sin conexión.',
          },
          {
            q: '¿Necesito instalar Python o Node.js?',
            a: 'No, según las notas de versión: el instalador guarda paquetes propios de Node.js y Python.',
          },
          {
            q: '¿Qué formatos de API puede usar un servidor local?',
            a: 'El README cita Chat Completions compatible con OpenAI, Responses compatible con OpenAI y Anthropic Messages.',
          },
          {
            q: '¿Dónde está la documentación de modelos locales?',
            a: 'La guía detallada está en el repositorio en chino; el sitio web tiene además páginas de configuración en inglés.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Devo encaja con desarrolladores que quieren un agente revisable, con licencia MIT y agentes hijos, y que saben configurar un endpoint de modelo. Trátalo como software que puede actuar con tus permisos: mantén el nivel de permisos ajustado, abre solo carpetas de confianza y recuerda que el aviso de confianza documentado no cubre la app de escritorio. Es anterior a la 1.0 y no se ha probado aquí.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio de Devo](https://devo.7df.ai) — descripción del producto, leído el 25 de diciembre de 2026.',
          '[README](https://github.com/7df-lab/devo/blob/main/README.md) — proveedores, instalación y nota sobre el aislamiento de Python.',
          '[Versión v0.2.26](https://github.com/7df-lab/devo/releases/tag/v0.2.26) — publicada el 23 de diciembre de 2026.',
          '[Confianza del espacio de trabajo](https://github.com/7df-lab/devo/blob/main/docs/workspace-trust.md), [modelos locales](https://github.com/7df-lab/devo/blob/main/docs/local-models.zh-CN.md) y [herramientas web](https://github.com/7df-lab/devo/blob/main/docs/web-tools.zh-CN.md) — documentación del proyecto.',
          '[Permisos](https://devo.7df.ai/docs/using-devo/permissions) — niveles y aprobaciones.',
          '[Incidencia 159](https://github.com/7df-lab/devo/issues/159) — informe de un usuario, aún abierto.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de OpenCode](/es/power-local-llm/opencode-review) — agente de código para terminal.',
          '[Análisis de Aider](/es/power-local-llm/aider-review) — programación en pareja con git.',
          '[Análisis de Cline](/es/power-local-llm/cline-review) — agente de código para VS Code.',
          '[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'Devo : la demande de confiance ne couvre que le terminal',
    seoTitle: 'Devo : la demande de confiance ne couvre que le terminal',
    intro: 'Devo est un agent open source du [dépôt 7df-lab](https://github.com/7df-lab/devo). Il traite des tâches à plusieurs étapes dans un espace de travail Python persistant et peut confier des sous-tâches à des agents enfants. Il existe en application de bureau et en outil de terminal. Cette analyse s\'appuie sur le site officiel, le README, la documentation du projet et son suivi de tickets, consultés le 25 décembre 2026 ; PromptQuorum n\'a ni installé ni testé Devo.',
    metaDescription: 'Selon sa documentation, la demande de confiance de Devo protège le terminal, pas l\'application de bureau ni devo prompt. Agent MIT, modèle au choix.',
    twitterDescription: 'Devo examiné d\'après ses sources : un agent récursif sous licence MIT dont la demande de confiance ne couvre pas l\'application de bureau.',
    audience: 'Les développeurs qui veulent savoir ce que Devo peut faire sur leur machine, comment brancher un modèle local et ce que la documentation laisse en suspens.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'devo avis',
    targetKeywords: [
      'devo avis',
      'devo agent',
      'devo agent de code',
      'devo modèle local',
      'devo ollama',
      '7df devo',
      'agent récursif local',
    ],
    current_models_mentioned: [
      'Qwen',
      'DeepSeek',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**Devo est un agent gratuit sous licence MIT qui fait tourner un environnement local et envoie les prompts au fournisseur de modèles que vous choisissez.** **Sa propre documentation indique que la demande de confiance sur un dossier protège uniquement l\'interface interactive du terminal, pas l\'application de bureau ni `devo prompt`.**',
    quickAnswerTop: {
      fr: {
        question: 'Devo fonctionne-t-il avec un modèle local ?',
        answer: 'Oui, via un point d\'accès que vous exécutez vous-même. Le [guide des modèles locaux](https://github.com/7df-lab/devo/blob/main/docs/local-models.zh-CN.md), rédigé en chinois, montre comment brancher Ollama, LM Studio, vLLM ou llama.cpp ; Devo ne télécharge pas de modèle et ne lance pas de moteur d\'inférence.',
        bullets: [
          'Les fournisseurs cloud fonctionnent aussi : le local est un réglage, pas la situation de toute installation.',
          'Des installateurs de bureau existent pour macOS, Windows et Linux.',
          'Le README présente Devo comme antérieur à la version 1.0 ; les réglages peuvent changer.',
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
        label: 'Ce qu’est Devo',
        anchor: 'what-is-devo',
      },
      {
        label: 'Obtenir Devo',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions selon les sources',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et permissions',
        anchor: 'privacy',
      },
      {
        label: 'Ce que nous n’avons pas pu vérifier',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternatives',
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
            text: 'Devo est un agent open source qui planifie et exécute des tâches à plusieurs étapes sur votre ordinateur, le modèle de langage venant du fournisseur ou du serveur de votre choix.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez l\'application, reliez un modèle et donnez une tâche ; il peut exécuter du code et des commandes shell dans les limites du niveau de permission choisi.',
          },
        ],
        items: [
          'Version : 0.2.26, publiée le 23 décembre 2026 sur [GitHub](https://github.com/7df-lab/devo/releases/tag/v0.2.26) ; aucun avertissement de projet délaissé ne s’applique.',
          'Modèles : vous les fournissez, via des points d\'accès compatibles OpenAI ou Anthropic Messages.',
          'Installation : des installateurs pour l\'application de bureau, ou un script d\'une ligne pour l\'outil de terminal.',
          'Coût et licence : gratuit sous MIT ; un fournisseur de modèles cloud facture à part.',
          'Auteurs : l\'organisation GitHub 7df-lab ; la licence désigne Qi\'ao Wang comme titulaire des droits.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Analyse fondée sur les sources. PromptQuorum n\'a pas exécuté Devo : qualité, vitesse et fiabilité ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        content: '**Devo peut exécuter du code avec vos droits d\'utilisateur : lisez comment fonctionnent la confiance et les permissions avant d\'ouvrir un projet inconnu.**',
        items: [
          'Demande de confiance : d\'après la [page sur la confiance de l\'espace de travail](https://github.com/7df-lab/devo/blob/main/docs/workspace-trust.md), elle ne vaut que pour l\'interface de terminal ; le bureau, le mode sans interface et les clients par protocole n\'y passent pas, et ce n\'est pas un bac à sable.',
          'Python : selon le [README](https://github.com/7df-lab/devo/blob/main/README.md), les noyaux Python sont des processus de confiance avec vos droits, non isolés par le système.',
          'Signalement ouvert : le [ticket 159](https://github.com/7df-lab/devo/issues/159), de juillet 2026 et toujours ouvert, décrit un fichier de configuration de projet qui lance une commande au démarrage de session sans accord.',
          'Signature macOS : le [workflow de publication](https://github.com/7df-lab/devo/blob/main/.github/workflows/release.yml) désactive la recherche d\'identité de signature et la notarisation est commentée dans le [fichier de build](https://github.com/7df-lab/devo/blob/main/apps/desktop/electron-builder.yml) ; macOS peut afficher une alerte Gatekeeper ; les fichiers n’ont pas été vérifiés.',
          'Alternatives : [OpenCode](/fr/power-local-llm/opencode-review), agent de terminal à nombreux fournisseurs, [Aider](/fr/power-local-llm/aider-review) pour le binôme avec git, [Cline](/fr/power-local-llm/cline-review) dans VS Code.',
        ],
        note: 'Apport de cette page : les faits sur la confiance, l’isolation et la signature réunis. Consulté le 25 décembre 2026.',
      },
      overview: {
        id: 'what-is-devo',
        title: 'Ce qu’est Devo',
        content: [
          '**Devo est un agent récursif : il conserve les variables et résultats intermédiaires Python d\'un appel d\'outil à l\'autre et peut déléguer des sous-tâches indépendantes à des agents enfants.** L\'environnement d\'exécution est écrit en Rust ; l\'application et l\'interface de terminal s\'appuient dessus.',
          'Le README le compare à Claude Code et Codex et indique que Devo fonctionne avec des fournisseurs cloud, des points d’accès locaux et des passerelles privées. Le code se trouve sur [github.com/7df-lab/devo](https://github.com/7df-lab/devo) et le site du projet est [devo.7df.ai](https://devo.7df.ai).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir Devo',
        content: [
          '**Devo se télécharge en installateur depuis GitHub Releases, ou s’installe dans le terminal avec un script.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Application macOS',
            'Comment l’obtenir': '[DMG pour Apple Silicon ou Intel](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            Option: 'Application Windows',
            'Comment l’obtenir': '[Installateur x64 ou ARM64](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            Option: 'Application Linux',
            'Comment l’obtenir': '[AppImage, deb ou rpm](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            Option: 'Terminal',
            'Comment l’obtenir': '[Script curl ou PowerShell](https://github.com/7df-lab/devo/blob/main/README.md)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[devo.7df.ai](https://devo.7df.ai)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': 'Aucune politique trouvée sur le site',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/7df-lab/devo](https://github.com/7df-lab/devo), MIT',
          },
        ],
        note: 'Selon les notes de version, les paquets terminal incluent Node.js et Python ; sous Windows, le README demande d’installer Git for Windows pour les commandes shell.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions selon les sources',
        content: [
          '**Ces points viennent du README, des notes de version et de la documentation ; aucun n’a été testé.**',
        ],
        items: [
          '**Espace persistant.** Variables et résultats intermédiaires restent disponibles entre les appels.',
          '**Agents enfants.** Les sous-tâches ont leurs propres sessions et chacune peut utiliser un autre modèle configuré.',
          '**Outils.** Le README cite MCP, les skills, les permissions et les sessions reprenables.',
          '**Fichiers bureautiques.** Les notes indiquent que les paquets incluent des skills Word, Excel et PowerPoint.',
          '**Fenêtre de contexte.** Le guide des modèles locaux précise qu’un modèle personnalisé sans cette valeur est compté à 200 000 tokens ; saisissez la vraie.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et permissions',
        content: [
          '**Les prompts partent vers le point d\'accès que vous configurez : de ce choix dépend que votre code reste sur la machine.** Un modèle local ne met pas toute l\'application hors ligne : le guide cite un annuaire de modèles distant, des outils web et la recherche de mises à jour. La [page sur les outils web](https://github.com/7df-lab/devo/blob/main/docs/web-tools.zh-CN.md) ajoute que la recherche passe par défaut par le fournisseur du modèle et la lecture de pages par une requête directe depuis votre poste.',
          'La [page des permissions](https://devo.7df.ai/docs/using-devo/permissions) décrit quatre niveaux. Read Only autorise la lecture des fichiers de l\'espace de travail. Default ajoute les modifications et commandes shell dans cet espace et demande un accord avant tout accès à internet ou hors de celui-ci. Auto-review soumet d\'abord les demandes à un relecteur automatique. Full Access supprime ces demandes.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Qualité des tâches.** Aucune tâche n’a été exécutée ni aucun benchmark retenu.',
          '**Trafic réseau.** L’application n’a pas été inspectée et aucune politique de confidentialité n’a été trouvée sur le site.',
          '**État du ticket 159.** On n’a pas vérifié si la 0.2.26 exécute encore ce hook dans l’application de bureau.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternatives',
        columns: [
          'Application',
          'Plateformes',
          'Prix / licence',
          'Différence',
        ],
        rows: [
          {
            Application: '[OpenCode](/fr/power-local-llm/opencode-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Cœur gratuit / MIT',
            'Différence': 'Agent de terminal à nombreux fournisseurs',
          },
          {
            Application: '[Aider](/fr/power-local-llm/aider-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence': 'Binôme de code via des diffs git',
          },
          {
            Application: '[Cline](/fr/power-local-llm/cline-review)',
            Plateformes: 'VS Code sur Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence': 'Agent dans l’éditeur',
          },
        ],
        note: 'Vérifiez la version actuelle de chaque projet avant de choisir ; aucun n’a été testé face à Devo.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Devo fonctionne-t-il sans internet ?',
            a: 'Les notes de version précisent que l’inférence cloud exige une connexion ; hors ligne, elles renvoient à un modèle local ou réseau local déjà chargé et aux options d’installation hors ligne.',
          },
          {
            q: 'Faut-il installer Python ou Node.js ?',
            a: 'Non, d’après les notes de version : l’installateur conserve ses propres paquets Node.js et Python.',
          },
          {
            q: 'Quels formats d’API un serveur local peut-il utiliser ?',
            a: 'Le README cite Chat Completions compatible OpenAI, Responses compatible OpenAI et Anthropic Messages.',
          },
          {
            q: 'Où trouver la documentation des modèles locaux ?',
            a: 'Le guide détaillé est dans le dépôt en chinois ; le site propose aussi des pages de configuration en anglais.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Devo convient aux développeurs qui veulent un agent inspectable sous licence MIT, avec des agents enfants, et savent configurer un point d\'accès de modèle. Traitez-le comme un logiciel agissant avec vos droits : gardez un niveau de permission restreint, n\'ouvrez que des dossiers de confiance et notez que la demande de confiance documentée ne couvre pas l\'application de bureau. Il n\'a pas atteint la 1.0 et n\'a pas été testé ici.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Devo](https://devo.7df.ai) — description du produit, consulté le 25 décembre 2026.',
          '[README](https://github.com/7df-lab/devo/blob/main/README.md) — fournisseurs, installation et note sur l’isolation Python.',
          '[Version v0.2.26](https://github.com/7df-lab/devo/releases/tag/v0.2.26) — publiée le 23 décembre 2026.',
          '[Confiance de l’espace de travail](https://github.com/7df-lab/devo/blob/main/docs/workspace-trust.md), [modèles locaux](https://github.com/7df-lab/devo/blob/main/docs/local-models.zh-CN.md) et [outils web](https://github.com/7df-lab/devo/blob/main/docs/web-tools.zh-CN.md) — documentation du projet.',
          '[Permissions](https://devo.7df.ai/docs/using-devo/permissions) — niveaux et accords.',
          '[Ticket 159](https://github.com/7df-lab/devo/issues/159) — signalement d’un utilisateur, toujours ouvert.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Analyse d’OpenCode](/fr/power-local-llm/opencode-review) — agent de code en terminal.',
          '[Analyse d’Aider](/fr/power-local-llm/aider-review) — binôme de code avec git.',
          '[Analyse de Cline](/fr/power-local-llm/cline-review) — agent de code pour VS Code.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'Devoレビュー：フォルダー信頼確認は端末版のみ',
    seoTitle: 'Devoレビュー：フォルダー信頼確認は端末版のみ',
    intro: 'Devoは[7df-labのリポジトリ](https://github.com/7df-lab/devo)で公開されているオープンソースのエージェントです。永続的なPython作業環境で複数段階のタスクを進め、サブタスクを子エージェントに任せられます。デスクトップアプリとターミナル版があります。本記事は公式サイト、README、プロジェクト文書、Issueを2026年12月25日に確認した内容に基づきます。PromptQuorumはDevoをインストールも検証もしていません。',
    metaDescription: 'Devoの文書では、フォルダーの信頼確認は端末UIのみが対象で、デスクトップ版やdevo promptは対象外です。MITのエージェントで、モデルは自分で接続します。',
    twitterDescription: 'Devoを一次情報で確認。MITライセンスの再帰型エージェントで、文書上、信頼確認はデスクトップ版に及びません。',
    audience: 'Devoがパソコン上で何をできるか、ローカルモデルのつなぎ方、公式文書が触れていない点を知りたい開発者向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'devo レビュー',
    targetKeywords: [
      'devo レビュー',
      'devo エージェント',
      'devo コーディング',
      'devo ローカルモデル',
      'devo ollama',
      '7df devo',
    ],
    current_models_mentioned: [
      'Qwen',
      'DeepSeek',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**Devoは無料でMITライセンスのエージェントです。実行環境は手元で動き、プロンプトは選んだモデル提供元に送られます。** **公式文書によると、フォルダーの信頼確認が守るのは対話型のターミナル画面だけで、デスクトップ版や`devo prompt`には適用されません。**',
    quickAnswerTop: {
      ja: {
        question: 'Devoはローカルモデルで使えますか？',
        answer: 'はい、自分で動かすエンドポイント経由で使えます。中国語で書かれた[ローカルモデルの手引き](https://github.com/7df-lab/devo/blob/main/docs/local-models.zh-CN.md)がOllama、LM Studio、vLLM、llama.cppの接続方法を説明しています。Devo自体はモデルのダウンロードも推論エンジンの起動も行いません。',
        bullets: [
          'クラウドの提供元も使えるため、ローカル利用は設定次第で、初めからすべてがそうではありません。',
          'デスクトップ版のインストーラーはmacOS、Windows、Linux向けがあります。',
          'READMEは1.0未満の段階と説明しており、設定が変わる可能性があります。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'すぐに分かる答え',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前の確認',
        anchor: 'before-you-install',
      },
      {
        label: 'Devoとは',
        anchor: 'what-is-devo',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '資料で確認できる機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れと権限',
        anchor: 'privacy',
      },
      {
        label: '確認できなかったこと',
        anchor: 'who-should-not-use',
      },
      {
        label: '代替ツール',
        anchor: 'vs-alternatives',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: 'まとめ',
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
            text: 'Devoは、言語モデルを好きな提供元やサーバーから使いながら、複数段階の作業をパソコン上で計画して実行するオープンソースのエージェントです。',
          },
          {
            type: 'plain-terms',
            text: 'アプリを入れてモデルをつなぎ、タスクを伝えると、選んだ権限レベルの範囲でコードやシェルコマンドを実行します。',
          },
        ],
        items: [
          'バージョン：0.2.26は2026年12月23日に[GitHub](https://github.com/7df-lab/devo/releases/tag/v0.2.26)で公開されました。更新停止の警告は不要です。',
          'モデル：OpenAI互換またはAnthropic Messagesのエンドポイントを自分で用意します。',
          '導入：デスクトップ版はインストーラー、ターミナル版は1行のスクリプトです。',
          '費用とライセンス：MITで無料です。クラウドのモデル利用料は別にかかります。',
          '開発元：GitHubの7df-lab組織で、ライセンスの著作権者はQi\'ao Wang氏です。',
        ],
        callouts: [
          {
            type: 'note',
            text: '資料に基づく記事です。PromptQuorumはDevoを実行していないため、出来栄え・速度・安定性は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前の確認',
        content: '**Devoはあなたのユーザー権限でコードを実行できます。見慣れないプロジェクトを開く前に、信頼確認と権限の仕組みを読んでください。**',
        items: [
          '信頼確認：[ワークスペース信頼の文書](https://github.com/7df-lab/devo/blob/main/docs/workspace-trust.md)によると、対象はターミナル画面だけです。デスクトップ版、ヘッドレス実行、プロトコル接続は確認されず、サンドボックスでもありません。',
          'Python：[README](https://github.com/7df-lab/devo/blob/main/README.ja.md)によると、Pythonカーネルはユーザー権限を持つ信頼されたプロセスで、OSによる隔離はありません。',
          '未解決の報告：2026年7月の[Issue 159](https://github.com/7df-lab/devo/issues/159)は現在も未解決で、プロジェクトの設定ファイルがセッション開始時に承認なしでコマンドを実行する例を述べています。',
          'macOSの署名：[リリース用ワークフロー](https://github.com/7df-lab/devo/blob/main/.github/workflows/release.yml)は署名ID検出を無効にしており、[ビルド設定](https://github.com/7df-lab/devo/blob/main/apps/desktop/electron-builder.yml)の公証はコメントアウトされています。Gatekeeperの警告が出る可能性があります（ファイルは未確認）。',
          '代替：多数の提供元に対応する端末型の[OpenCode](/ja/power-local-llm/opencode-review)、gitで協働する[Aider](/ja/power-local-llm/aider-review)、VS Code内で使う[Cline](/ja/power-local-llm/cline-review)があります。',
        ],
        note: '本記事の付加価値：信頼確認・隔離・署名の事実を一か所にまとめました。2026年12月25日に確認。',
      },
      overview: {
        id: 'what-is-devo',
        title: 'Devoとは',
        content: [
          '**Devoは再帰型のエージェントです。ツール呼び出しをまたいでPythonの変数や中間結果を保持し、独立したサブタスクを子エージェントに任せられます。** 実行環境はRust製で、デスクトップ版とターミナル画面はその上に作られています。',
          'READMEはClaude CodeやCodexと比較し、クラウド提供元、ローカルのエンドポイント、社内ゲートウェイで使えるとしています。コードは[github.com/7df-lab/devo](https://github.com/7df-lab/devo)、公式サイトは[devo.7df.ai](https://devo.7df.ai)です。日本語版の[README](https://github.com/7df-lab/devo/blob/main/README.ja.md)も用意されています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**DevoはGitHub Releasesのインストーラー、またはターミナル用のスクリプトで導入します。**',
        ],
        columns: [
          '対象',
          '入手方法',
        ],
        rows: [
          {
            '対象': 'macOS版',
            '入手方法': '[Apple SiliconまたはIntel用DMG](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            '対象': 'Windows版',
            '入手方法': '[x64またはARM64用インストーラー](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            '対象': 'Linux版',
            '入手方法': '[AppImage・deb・rpm](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            '対象': 'ターミナル版',
            '入手方法': '[curlまたはPowerShellのスクリプト](https://github.com/7df-lab/devo/blob/main/README.ja.md)',
          },
          {
            '対象': '公式サイト',
            '入手方法': '[devo.7df.ai](https://devo.7df.ai)',
          },
          {
            '対象': 'プライバシー方針',
            '入手方法': 'サイト上では見つかりません',
          },
          {
            '対象': 'ソースコード',
            '入手方法': '[github.com/7df-lab/devo](https://github.com/7df-lab/devo)（MIT）',
          },
        ],
        note: 'リリースノートによると、ターミナル版の配布物にはNode.jsとPythonが含まれます。Windowsではシェルコマンド用にGit for Windowsの導入がREADMEで求められています。',
      },
      features: {
        id: 'key-features',
        title: '資料で確認できる機能',
        content: [
          '**以下はREADME、リリースノート、文書に書かれた内容で、いずれも未検証です。**',
        ],
        items: [
          '**永続する作業環境。** 変数や中間結果がツール呼び出しをまたいで残ります。',
          '**子エージェント。** サブタスクは独自のセッションで動き、設定済みの別モデルも使えます。',
          '**ツール。** READMEはMCP、スキル、権限、再開できるセッションを挙げています。',
          '**Office文書。** リリースノートによると、配布版はWord、Excel、PowerPoint用のスキルを含みます。',
          '**コンテキスト長。** ローカルモデルの手引きでは、値を指定しない独自モデルは20万トークン扱いです。実際の値を設定してください。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れと権限',
        content: [
          '**プロンプトは設定したエンドポイントに送られるため、コードが手元にとどまるかは接続先次第です。** ローカルモデルでもアプリ全体がオフラインになるわけではなく、手引きはリモートのモデル一覧、ウェブ機能、更新確認を挙げています。[ウェブ機能の文書](https://github.com/7df-lab/devo/blob/main/docs/web-tools.zh-CN.md)によると、検索は既定でモデル提供元が行い、ページ取得は手元のパソコンから直接行います。',
          '[権限の文書](https://devo.7df.ai/docs/using-devo/permissions)は4段階を説明しています。Read Onlyは作業フォルダー内の読み取りのみ。Defaultはその中の編集とシェル実行も許可し、インターネット接続や範囲外の変更は確認します。Auto-reviewは承認依頼をまず自動レビュー担当に回します。Full Accessはこれらの確認をなくします。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**タスクの出来栄え。** 実行は行っておらず、ベンチマークも使っていません。',
          '**通信内容。** アプリは調査しておらず、サイト上でプライバシー方針は見つかりませんでした。',
          '**Issue 159の現状。** 0.2.26のデスクトップ版で同じ挙動が起きるかは未確認です。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格 / ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[OpenCode](/ja/power-local-llm/opencode-review)',
            '対応環境': 'Mac・Windows・Linux',
            '価格 / ライセンス': '本体無料 / MIT',
            '主な違い': '多くの提供元に対応する端末型',
          },
          {
            'アプリ': '[Aider](/ja/power-local-llm/aider-review)',
            '対応環境': 'Mac・Windows・Linux',
            '価格 / ライセンス': '無料 / Apache 2.0',
            '主な違い': 'gitの差分で進めるペア作業',
          },
          {
            'アプリ': '[Cline](/ja/power-local-llm/cline-review)',
            '対応環境': 'Mac・Windows・LinuxのVS Code',
            '価格 / ライセンス': '無料 / Apache 2.0',
            '主な違い': 'エディター内のエージェント',
          },
        ],
        note: '選ぶ前に各プロジェクトの最新版を確認してください。Devoとの比較検証はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Devoはインターネットなしで動きますか？',
            a: 'リリースノートによるとクラウド推論には接続が必要です。切り離して使う場合は、事前に用意したローカルまたはLANのモデルとオフライン導入の手順が案内されています。',
          },
          {
            q: 'PythonやNode.jsの事前インストールは必要ですか？',
            a: 'リリースノートによれば不要で、インストーラーが専用のNode.jsとPythonの実行パックを保存します。',
          },
          {
            q: 'ローカルサーバーはどのAPI形式に対応する必要がありますか？',
            a: 'READMEはOpenAI互換のChat CompletionsとResponses、Anthropic Messagesを挙げています。',
          },
          {
            q: 'ローカルモデルの説明はどこにありますか？',
            a: '詳しい手引きはリポジトリ内の中国語版です。公式サイトには英語の設定ページもあります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'まとめ',
        content: 'Devoは、中身を確認できるMITライセンスのエージェントと子エージェント機能を求め、モデルの接続先を自分で設定できる開発者に向いています。あなたの権限で動くソフトとして扱い、権限レベルは控えめにし、信頼できるフォルダーだけを開いてください。文書にある信頼確認はデスクトップ版を対象にしていません。1.0未満で、本記事では検証していません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Devo公式サイト](https://devo.7df.ai)：製品説明（2026年12月25日確認）。',
          '[README](https://github.com/7df-lab/devo/blob/main/README.ja.md)：提供元、導入、Pythonの隔離に関する注記。',
          '[リリースv0.2.26](https://github.com/7df-lab/devo/releases/tag/v0.2.26)：2026年12月23日公開。',
          '[ワークスペース信頼](https://github.com/7df-lab/devo/blob/main/docs/workspace-trust.md)、[ローカルモデル](https://github.com/7df-lab/devo/blob/main/docs/local-models.zh-CN.md)、[ウェブ機能](https://github.com/7df-lab/devo/blob/main/docs/web-tools.zh-CN.md)：プロジェクト文書。',
          '[権限](https://devo.7df.ai/docs/using-devo/permissions)：段階と承認。',
          '[Issue 159](https://github.com/7df-lab/devo/issues/159)：利用者の報告（未解決）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[OpenCodeレビュー](/ja/power-local-llm/opencode-review) — ターミナル型のコーディングエージェント。',
          '[Aiderレビュー](/ja/power-local-llm/aider-review) — gitと連携するペアプログラミング。',
          '[Clineレビュー](/ja/power-local-llm/cline-review) — VS Code向けのエージェント。',
          '[ローカルAIソフト一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    title: 'Devo 评测：文件夹信任提示只保护终端界面，桌面版除外',
    seoTitle: 'Devo 评测：文件夹信任提示只保护终端界面，桌面版除外',
    intro: 'Devo 是 [7df-lab 仓库](https://github.com/7df-lab/devo)中的开源智能体，在持久化的 Python 工作区里处理多步任务，并可把子任务交给子智能体。它有桌面应用和终端工具两种形态。本文依据官方网站、README、项目文档和问题跟踪列表（2026年12月25日查阅）撰写；PromptQuorum 没有安装或测试 Devo。',
    metaDescription: 'Devo 文档称，文件夹信任提示只保护终端界面，不覆盖桌面版和 devo prompt。MIT 许可的智能体，本地模型需自行接入接口，不附带模型。',
    twitterDescription: '依据一手资料评测 Devo：MIT 许可的递归智能体，文档显示其信任提示不覆盖桌面版。',
    audience: '想了解 Devo 能在电脑上做什么、如何接入本地模型、官方文档还有哪些空白的开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'devo 评测',
    targetKeywords: [
      'devo 评测',
      'devo 智能体',
      'devo 编程助手',
      'devo 本地模型',
      'devo ollama',
      '7df devo',
    ],
    current_models_mentioned: [
      'Qwen',
      'DeepSeek',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**Devo 是 MIT 许可的免费智能体，运行时在本机，提示词会发送给你选择的模型服务方。** **其官方文档写明，文件夹信任提示只保护交互式终端界面，不适用于桌面应用和 `devo prompt`。**',
    quickAnswerTop: {
      zh: {
        question: 'Devo 能用本地模型吗？',
        answer: '可以，通过你自己运行的接口接入。仓库里的中文[本地模型指南](https://github.com/7df-lab/devo/blob/main/docs/local-models.zh-CN.md)说明了如何连接 Ollama、LM Studio、vLLM 或 llama.cpp；Devo 本身不下载模型，也不启动推理引擎。',
        bullets: [
          '也支持云端服务方，是否本地运行取决于你的配置。',
          '桌面安装包覆盖 macOS、Windows 和 Linux。',
          'README 说明目前仍是 1.0 之前的版本，配置可能变化。',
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
        label: 'Devo 是什么',
        anchor: 'what-is-devo',
      },
      {
        label: '如何获取',
        anchor: 'get-it',
      },
      {
        label: '资料中的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与权限',
        anchor: 'privacy',
      },
      {
        label: '我们未能核实的内容',
        anchor: 'who-should-not-use',
      },
      {
        label: '替代工具',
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
            text: 'Devo 是开源智能体：模型来自你选的服务方或服务器，多步任务则在你的电脑上规划和执行。',
          },
          {
            type: 'plain-terms',
            text: '装好应用、接上模型、下达任务，它就可以在你所选权限级别内运行代码和命令。',
          },
        ],
        items: [
          '版本：0.2.26 于 2026年12月23日发布在 [GitHub](https://github.com/7df-lab/devo/releases/tag/v0.2.26)，无需提示项目停更。',
          '模型：自备，使用兼容 OpenAI 或 Anthropic Messages 的接口。',
          '安装：桌面版用安装包，终端版用一行脚本。',
          '费用与许可：MIT 免费；云端模型费用另计。',
          '开发方：GitHub 组织 7df-lab，许可证署名的版权人为 Qi\'ao Wang。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文基于资料整理。PromptQuorum 没有运行 Devo，未评价任务质量、速度和稳定性。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        content: '**Devo 能以你的用户权限执行代码，打开陌生项目前请先了解信任与权限机制。**',
        items: [
          '信任提示：据[工作区信任文档](https://github.com/7df-lab/devo/blob/main/docs/workspace-trust.md)，它只对终端界面生效；桌面版、无界面运行和协议客户端不经过它，而且它不是沙箱。',
          'Python：[README](https://github.com/7df-lab/devo/blob/main/README.zh-Hans.md)称 Python 内核是拥有用户权限的受信任进程，没有操作系统层面的隔离。',
          '未解决的报告：2026年7月提交的 [159 号问题](https://github.com/7df-lab/devo/issues/159)仍未关闭，描述了项目配置文件在会话启动时未经批准执行命令。',
          'macOS 签名：[发布工作流](https://github.com/7df-lab/devo/blob/main/.github/workflows/release.yml)关闭了签名身份查找，[构建配置](https://github.com/7df-lab/devo/blob/main/apps/desktop/electron-builder.yml)中的公证项被注释掉，可能会遇到 Gatekeeper 提示（未核查安装文件）。',
          '替代选择：支持多家服务方的终端智能体 [OpenCode](/zh/power-local-llm/opencode-review)、以 git 协作的 [Aider](/zh/power-local-llm/aider-review)、VS Code 内的 [Cline](/zh/power-local-llm/cline-review)。',
        ],
        note: '本页补充：把信任、隔离和签名方面的事实集中呈现。2026年12月25日查阅。',
      },
      overview: {
        id: 'what-is-devo',
        title: 'Devo 是什么',
        content: [
          '**Devo 是递归智能体：在多次工具调用之间保留 Python 变量和中间结果，并可把独立子任务交给子智能体。** 运行时用 Rust 编写，桌面应用和终端界面建立在其上。',
          'README 将它与 Claude Code、Codex 作比较，称 Devo 可接云端服务方、本地接口和私有网关。代码在 [github.com/7df-lab/devo](https://github.com/7df-lab/devo)，官网是 [devo.7df.ai](https://devo.7df.ai/zh)。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '如何获取',
        content: [
          '**Devo 从 GitHub Releases 下载安装包，或用脚本安装终端版。**',
        ],
        columns: [
          '方式',
          '获取途径',
        ],
        rows: [
          {
            '方式': 'macOS 版',
            '获取途径': '[Apple Silicon 或 Intel 的 DMG](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            '方式': 'Windows 版',
            '获取途径': '[x64 或 ARM64 安装程序](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            '方式': 'Linux 版',
            '获取途径': '[AppImage、deb 或 rpm](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            '方式': '终端版',
            '获取途径': '[curl 或 PowerShell 脚本](https://github.com/7df-lab/devo/blob/main/README.zh-Hans.md)',
          },
          {
            '方式': '官网',
            '获取途径': '[devo.7df.ai](https://devo.7df.ai/zh)',
          },
          {
            '方式': '隐私政策',
            '获取途径': '官网上未找到',
          },
          {
            '方式': '源代码',
            '获取途径': '[github.com/7df-lab/devo](https://github.com/7df-lab/devo)，MIT',
          },
        ],
        note: '发布说明称终端版安装包自带 Node.js 和 Python；Windows 上 README 要求安装 Git for Windows 以运行命令。',
      },
      features: {
        id: 'key-features',
        title: '资料中的功能',
        content: [
          '**以下来自 README、发布说明和文档，均未经测试。**',
        ],
        items: [
          '**持久工作区。** 变量和中间结果可跨调用复用。',
          '**子智能体。** 子任务有独立会话，可使用其他已配置的模型。',
          '**工具。** README 列出 MCP、技能、权限和可恢复会话。',
          '**Office 文件。** 发布说明称打包版本内置 Word、Excel、PowerPoint 技能。',
          '**上下文长度。** 本地模型指南称，未填写该值的自定义模型按 20 万 token 处理，请填入真实数值。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与权限',
        content: [
          '**提示词会发送到你配置的模型接口，代码是否留在本机取决于这个选择。** 用本地模型并不等于整个应用离线：指南提到远程模型目录、联网工具和更新检查。[联网工具文档](https://github.com/7df-lab/devo/blob/main/docs/web-tools.zh-CN.md)补充说，搜索默认由模型服务方执行，网页抓取默认由你的电脑直接请求。',
          '[权限文档](https://devo.7df.ai/zh/docs/using-devo/permissions)列出四个级别。Read Only 只允许读取工作区文件；Default 还允许在其中修改和运行命令，访问网络或改动区外文件需批准；Auto-review 先把审批请求交给自动审查器；Full Access 取消这些提示。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**任务质量。** 未运行任何任务，也未引用基准测试。',
          '**网络流量。** 未对应用做抓包检查，官网上也没有找到隐私政策。',
          '**159 号问题现状。** 未验证 0.2.26 桌面版是否仍会执行此类钩子。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '替代工具',
        columns: [
          '应用',
          '平台',
          '价格 / 许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[OpenCode](/zh/power-local-llm/opencode-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '核心免费 / MIT',
            '主要区别': '支持多家服务方的终端智能体',
          },
          {
            '应用': '[Aider](/zh/power-local-llm/aider-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费 / Apache 2.0',
            '主要区别': '用 git diff 结对编程',
          },
          {
            '应用': '[Cline](/zh/power-local-llm/cline-review)',
            '平台': 'Mac、Windows、Linux 的 VS Code',
            '价格 / 许可': '免费 / Apache 2.0',
            '主要区别': '编辑器内的智能体',
          },
        ],
        note: '选择前请核对各项目当前版本；它们均未与 Devo 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Devo 能离线使用吗？',
            a: '发布说明称云端推理仍需联网；断网使用应准备好本地或局域网模型，并使用离线安装选项。',
          },
          {
            q: '需要先装 Python 或 Node.js 吗？',
            a: '据发布说明不需要，安装程序会缓存专用的 Node.js 和 Python 运行包。',
          },
          {
            q: '本地服务器要提供哪种接口？',
            a: 'README 列出兼容 OpenAI 的 Chat Completions 和 Responses，以及 Anthropic Messages。',
          },
          {
            q: '本地模型文档在哪里？',
            a: '仓库里有详细的中文指南，官网另有配置页面。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Devo 适合想要可审查、MIT 许可、带子智能体、又能自行配置模型接口的开发者。请把它当作以你的权限行事的软件：收紧权限级别，只打开可信目录，并注意文档所述的信任提示不覆盖桌面版。它仍未到 1.0，本文也未做测试。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Devo 官网](https://devo.7df.ai/zh)：产品介绍，2026年12月25日查阅。',
          '[README](https://github.com/7df-lab/devo/blob/main/README.zh-Hans.md)：服务方、安装和 Python 隔离说明。',
          '[v0.2.26 版本](https://github.com/7df-lab/devo/releases/tag/v0.2.26)：2026年12月23日发布。',
          '[工作区信任](https://github.com/7df-lab/devo/blob/main/docs/workspace-trust.md)、[本地模型](https://github.com/7df-lab/devo/blob/main/docs/local-models.zh-CN.md)、[联网工具](https://github.com/7df-lab/devo/blob/main/docs/web-tools.zh-CN.md)：项目文档。',
          '[权限](https://devo.7df.ai/zh/docs/using-devo/permissions)：级别与审批。',
          '[159 号问题](https://github.com/7df-lab/devo/issues/159)：用户报告，尚未关闭。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[OpenCode 评测](/zh/power-local-llm/opencode-review) — 终端编程智能体。',
          '[Aider 评测](/zh/power-local-llm/aider-review) — 基于 git 的结对编程。',
          '[Cline 评测](/zh/power-local-llm/cline-review) — VS Code 编程智能体。',
          '[本地 AI 软件目录](/zh/directory) — 完整的本地 AI 工具清单。',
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
    title: 'Devo: o aviso de confiança só vale para o terminal',
    seoTitle: 'Devo: o aviso de confiança só vale para o terminal',
    intro: 'O Devo é um agente de código aberto do [repositório 7df-lab](https://github.com/7df-lab/devo) que executa tarefas de várias etapas em um ambiente Python persistente e pode passar subtarefas a agentes filhos. Há um app de desktop e uma ferramenta de terminal. Esta análise se baseia no site oficial, no README, na documentação do projeto e no rastreador de issues, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Devo.',
    metaDescription: 'Segundo a documentação, o aviso de pasta do Devo protege só a interface de terminal, não o app de desktop nem devo prompt. Agente MIT, modelo à escolha.',
    twitterDescription: 'Devo analisado pelas fontes: um agente recursivo sob licença MIT cujo aviso de confiança não cobre o app de desktop.',
    audience: 'Desenvolvedores que querem saber o que o Devo pode fazer no computador, como conectar um modelo local e o que a documentação deixa em aberto.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'devo análise',
    targetKeywords: [
      'devo análise',
      'devo agente',
      'devo agente de código',
      'devo modelo local',
      'devo ollama',
      '7df devo',
      'agente recursivo local',
    ],
    current_models_mentioned: [
      'Qwen',
      'DeepSeek',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**O Devo é um agente gratuito sob licença MIT que usa um ambiente de execução local e envia os prompts ao provedor de modelos que você escolher.** **A própria documentação diz que o aviso de confiança de pasta protege apenas a interface interativa de terminal, não o app de desktop nem o `devo prompt`.**',
    quickAnswerTop: {
      pt: {
        question: 'O Devo funciona com um modelo local?',
        answer: 'Sim, por um endpoint que você mesmo executa. O [guia de modelos locais](https://github.com/7df-lab/devo/blob/main/docs/local-models.zh-CN.md), escrito em chinês, mostra como conectar Ollama, LM Studio, vLLM ou llama.cpp; o Devo não baixa modelos nem inicia um motor de inferência.',
        bullets: [
          'Provedores na nuvem também funcionam: o uso local é uma configuração, não o estado de toda instalação.',
          'Há instaladores de desktop para macOS, Windows e Linux.',
          'O README descreve o Devo como anterior à versão 1.0, então as opções podem mudar.',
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
        label: 'O que é o Devo',
        anchor: 'what-is-devo',
      },
      {
        label: 'Como obter o Devo',
        anchor: 'get-it',
      },
      {
        label: 'Recursos segundo as fontes',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e permissões',
        anchor: 'privacy',
      },
      {
        label: 'O que não conseguimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternativas',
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
            text: 'O Devo é um agente de código aberto que planeja e executa trabalho de várias etapas no seu computador, enquanto o modelo de linguagem vem do provedor ou servidor que você escolher.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala o app, conecta um modelo e passa uma tarefa; ele pode rodar código e comandos de shell dentro do nível de permissão escolhido.',
          },
        ],
        items: [
          'Versão: 0.2.26, publicada em 23 de dezembro de 2026 no [GitHub](https://github.com/7df-lab/devo/releases/tag/v0.2.26); não cabe alerta de projeto abandonado.',
          'Modelos: você os fornece, por endpoints compatíveis com OpenAI ou Anthropic Messages.',
          'Instalação: instaladores para o app de desktop ou um script de uma linha para a ferramenta de terminal.',
          'Custo e licença: gratuito sob MIT; um provedor de modelos na nuvem cobra à parte.',
          'Autoria: a organização 7df-lab no GitHub; a licença nomeia Qi\'ao Wang como titular.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análise baseada em fontes. A PromptQuorum não executou o Devo, portanto qualidade, velocidade e confiabilidade não foram avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        content: '**O Devo pode executar código com as permissões do seu usuário; veja como funcionam confiança e permissões antes de abrir um projeto desconhecido.**',
        items: [
          'Aviso de confiança: segundo a [página de confiança do workspace](https://github.com/7df-lab/devo/blob/main/docs/workspace-trust.md), ele vale só para a interface de terminal; desktop, modo sem interface e clientes por protocolo não passam por ele, e não é um sandbox.',
          'Python: segundo o [README](https://github.com/7df-lab/devo/blob/main/README.md), os kernels Python são processos confiáveis com as suas permissões, sem isolamento do sistema operacional.',
          'Relato aberto: a [issue 159](https://github.com/7df-lab/devo/issues/159), de julho de 2026 e ainda aberta, descreve um arquivo de configuração do projeto que roda um comando no início da sessão sem aprovação.',
          'Assinatura no macOS: o [workflow de release](https://github.com/7df-lab/devo/blob/main/.github/workflows/release.yml) desliga a busca por identidade de assinatura e a notarização está comentada no [arquivo de build](https://github.com/7df-lab/devo/blob/main/apps/desktop/electron-builder.yml); o macOS pode mostrar um alerta do Gatekeeper; os arquivos não foram verificados.',
          'Alternativas: [OpenCode](/pt/power-local-llm/opencode-review) como agente de terminal com muitos provedores, [Aider](/pt/power-local-llm/aider-review) para programar em par com git, [Cline](/pt/power-local-llm/cline-review) dentro do VS Code.',
        ],
        note: 'O que esta página acrescenta: os fatos sobre confiança, isolamento e assinatura em um só lugar. Lido em 25 de dezembro de 2026.',
      },
      overview: {
        id: 'what-is-devo',
        title: 'O que é o Devo',
        content: [
          '**O Devo é um agente recursivo: mantém variáveis e resultados intermediários em Python entre chamadas de ferramentas e pode delegar subtarefas independentes a agentes filhos.** O ambiente de execução é escrito em Rust; o app de desktop e a interface de terminal se apoiam nele.',
          'O README o compara com Claude Code e Codex e informa que o Devo trabalha com provedores na nuvem, endpoints locais e gateways privados. O código está em [github.com/7df-lab/devo](https://github.com/7df-lab/devo) e o site do projeto é [devo.7df.ai](https://devo.7df.ai).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter o Devo',
        content: [
          '**O Devo é baixado como instalador no GitHub Releases ou instalado no terminal com um script.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'App para macOS',
            'Como obter': '[DMG para Apple Silicon ou Intel](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            'Opção': 'App para Windows',
            'Como obter': '[Instalador x64 ou ARM64](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            'Opção': 'App para Linux',
            'Como obter': '[AppImage, deb ou rpm](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            'Opção': 'Terminal',
            'Como obter': '[Script curl ou PowerShell](https://github.com/7df-lab/devo/blob/main/README.md)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[devo.7df.ai](https://devo.7df.ai)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': 'Nenhuma política encontrada no site',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/7df-lab/devo](https://github.com/7df-lab/devo), MIT',
          },
        ],
        note: 'Segundo as notas da versão, os pacotes de terminal incluem Node.js e Python; no Windows, o README pede o Git for Windows para os comandos de shell.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos segundo as fontes',
        content: [
          '**Estes pontos vêm do README, das notas de versão e da documentação; nenhum foi testado.**',
        ],
        items: [
          '**Ambiente persistente.** Variáveis e resultados intermediários continuam disponíveis entre chamadas.',
          '**Agentes filhos.** Subtarefas rodam em sessões próprias e cada uma pode usar outro modelo configurado.',
          '**Ferramentas.** O README cita MCP, skills, permissões e sessões retomáveis.',
          '**Arquivos do Office.** As notas dizem que os pacotes incluem skills para Word, Excel e PowerPoint.',
          '**Janela de contexto.** O guia de modelos locais diz que um modelo próprio sem esse valor é tratado como de 200.000 tokens; informe o número real.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e permissões',
        content: [
          '**Os prompts vão para o endpoint que você configurar; dessa escolha depende o seu código ficar na máquina.** Um modelo local não deixa o app totalmente offline: o guia cita um diretório remoto de modelos, ferramentas web e verificação de atualizações. A [página de ferramentas web](https://github.com/7df-lab/devo/blob/main/docs/web-tools.zh-CN.md) acrescenta que a busca usa por padrão o provedor do modelo e a leitura de páginas uma requisição direta do seu computador.',
          'A [página de permissões](https://devo.7df.ai/docs/using-devo/permissions) descreve quatro níveis. Read Only permite ler arquivos do workspace. Default também permite alterações e comandos de shell ali e pede aprovação antes de acessar a internet ou sair dele. Auto-review envia os pedidos primeiro a um revisor automático. Full Access remove esses avisos.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade nas tarefas.** Nenhuma tarefa foi executada e nenhum benchmark foi usado.',
          '**Tráfego de rede.** O app não foi inspecionado e não se achou política de privacidade no site.',
          '**Situação da issue 159.** Não se verificou se a 0.2.26 ainda executa esse hook no app de desktop.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas',
        columns: [
          'App',
          'Plataformas',
          'Preço / licença',
          'Diferença',
        ],
        rows: [
          {
            App: '[OpenCode](/pt/power-local-llm/opencode-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Núcleo grátis / MIT',
            'Diferença': 'Agente de terminal com muitos provedores',
          },
          {
            App: '[Aider](/pt/power-local-llm/aider-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Diferença': 'Programação em par com diffs do git',
          },
          {
            App: '[Cline](/pt/power-local-llm/cline-review)',
            Plataformas: 'VS Code no Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Diferença': 'Agente dentro do editor',
          },
        ],
        note: 'Confira a versão atual de cada projeto antes de escolher; nenhum foi testado contra o Devo.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Devo funciona sem internet?',
            a: 'As notas de versão dizem que a inferência na nuvem precisa de conexão; para uso desconectado indicam um modelo local ou de rede local já carregado e opções de instalação offline.',
          },
          {
            q: 'Preciso instalar Python ou Node.js?',
            a: 'Não, segundo as notas de versão: o instalador guarda pacotes próprios de Node.js e Python.',
          },
          {
            q: 'Que formatos de API um servidor local pode usar?',
            a: 'O README cita Chat Completions compatível com OpenAI, Responses compatível com OpenAI e Anthropic Messages.',
          },
          {
            q: 'Onde está a documentação de modelos locais?',
            a: 'O guia detalhado está no repositório em chinês; o site também tem páginas de configuração em inglês.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Devo serve a desenvolvedores que querem um agente auditável, sob licença MIT e com agentes filhos, e sabem configurar um endpoint de modelo. Trate-o como software que age com as suas permissões: mantenha o nível de permissão restrito, abra apenas pastas confiáveis e lembre que o aviso de confiança documentado não cobre o app de desktop. Está antes da 1.0 e não foi testado aqui.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Devo](https://devo.7df.ai) — descrição do produto, lido em 25 de dezembro de 2026.',
          '[README](https://github.com/7df-lab/devo/blob/main/README.md) — provedores, instalação e nota sobre isolamento do Python.',
          '[Versão v0.2.26](https://github.com/7df-lab/devo/releases/tag/v0.2.26) — publicada em 23 de dezembro de 2026.',
          '[Confiança do workspace](https://github.com/7df-lab/devo/blob/main/docs/workspace-trust.md), [modelos locais](https://github.com/7df-lab/devo/blob/main/docs/local-models.zh-CN.md) e [ferramentas web](https://github.com/7df-lab/devo/blob/main/docs/web-tools.zh-CN.md) — documentação do projeto.',
          '[Permissões](https://devo.7df.ai/docs/using-devo/permissions) — níveis e aprovações.',
          '[Issue 159](https://github.com/7df-lab/devo/issues/159) — relato de um usuário, ainda aberto.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do OpenCode](/pt/power-local-llm/opencode-review) — agente de código para terminal.',
          '[Análise do Aider](/pt/power-local-llm/aider-review) — programação em par com git.',
          '[Análise do Cline](/pt/power-local-llm/cline-review) — agente de código para VS Code.',
          '[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'مراجعة Devo: تنبيه الثقة بالمجلد يخص الطرفية فقط',
    seoTitle: 'مراجعة Devo: تنبيه الثقة بالمجلد يخص الطرفية فقط',
    intro: 'Devo وكيل مفتوح المصدر من [مستودع 7df-lab](https://github.com/7df-lab/devo)، ينفذ المهام متعددة الخطوات في بيئة Python دائمة ويمكنه إسناد مهام فرعية إلى وكلاء أبناء. يتوفر تطبيقاً لسطح المكتب وأداة للطرفية. تستند هذه المراجعة إلى الموقع الرسمي وملف README ووثائق المشروع وقائمة المشكلات كما قرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة Devo ولم تختبرها.',
    metaDescription: 'تقول وثائق Devo إن تنبيه الثقة بالمجلد يحمي واجهة الطرفية فقط لا تطبيق سطح المكتب ولا devo prompt. وكيل برخصة MIT، والنموذج المحلي تضيفه أنت.',
    twitterDescription: 'مراجعة Devo اعتماداً على مصادره: وكيل متكرر برخصة MIT لا يغطي تنبيه الثقة فيه تطبيق سطح المكتب.',
    audience: 'مطورون يريدون معرفة ما يستطيع Devo فعله على أجهزتهم وكيف يربطون نموذجاً محلياً وما تتركه الوثائق دون إجابة.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة devo',
    targetKeywords: [
      'مراجعة devo',
      'وكيل devo',
      'وكيل برمجة devo',
      'devo نموذج محلي',
      'devo ollama',
      '7df devo',
    ],
    current_models_mentioned: [
      'Qwen',
      'DeepSeek',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**Devo وكيل مجاني برخصة MIT يشغّل بيئة تنفيذ محلية ويرسل الموجهات إلى مزود النماذج الذي تختاره.** **وتقول وثائقه إن تنبيه الثقة بالمجلد يحمي واجهة الطرفية التفاعلية وحدها، لا تطبيق سطح المكتب ولا `devo prompt`.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Devo بنموذج محلي؟',
        answer: 'نعم، عبر نقطة وصول تشغّلها بنفسك. يشرح [دليل النماذج المحلية](https://github.com/7df-lab/devo/blob/main/docs/local-models.zh-CN.md) المكتوب بالصينية ربط Ollama أو LM Studio أو vLLM أو llama.cpp؛ ولا يقوم Devo بتنزيل النماذج ولا بتشغيل محرك استدلال.',
        bullets: [
          'يعمل أيضاً مع المزودين السحابيين، فالتشغيل المحلي إعداد تختاره وليس حال كل تثبيت.',
          'تتوفر مثبتات لسطح المكتب لأنظمة macOS وWindows وLinux.',
          'يصف README المشروع بأنه قبل الإصدار 1.0، وقد تتغير الإعدادات.',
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
        label: 'ما هو Devo',
        anchor: 'what-is-devo',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'الميزات في المصادر',
        anchor: 'key-features',
      },
      {
        label: 'مسار البيانات والأذونات',
        anchor: 'privacy',
      },
      {
        label: 'ما لم نتمكن من التحقق منه',
        anchor: 'who-should-not-use',
      },
      {
        label: 'البدائل',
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
            text: 'Devo وكيل مفتوح المصدر يخطط للعمل متعدد الخطوات وينفذه على جهازك، بينما يأتي النموذج اللغوي من مزود أو خادم تختاره.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت التطبيق وتربط نموذجاً وتعطيه مهمة، فيشغّل الشيفرة وأوامر الصدفة ضمن مستوى الأذونات الذي تحدده.',
          },
        ],
        items: [
          'الإصدار: 0.2.26 نُشر في 23 ديسمبر 2026 على [GitHub](https://github.com/7df-lab/devo/releases/tag/v0.2.26)، لذا لا ينطبق تحذير المشروع المتوقف.',
          'النماذج: توفرها أنت عبر نقاط وصول متوافقة مع OpenAI أو Anthropic Messages.',
          'التثبيت: ملفات تثبيت لتطبيق سطح المكتب أو سكربت بسطر واحد لأداة الطرفية.',
          'التكلفة والرخصة: مجاني برخصة MIT، وأي مزود نماذج سحابي يحاسبك على حدة.',
          'المطوّر: منظمة 7df-lab على GitHub، وتذكر الرخصة Qi\'ao Wang صاحباً لحقوق النشر.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'مراجعة مبنية على المصادر. لم تشغّل PromptQuorum أداة Devo، فلم تُقيَّم جودة المهام ولا السرعة ولا الاعتمادية.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        content: '**يستطيع Devo تنفيذ الشيفرة بصلاحيات حسابك، فاقرأ كيف تعمل الثقة والأذونات قبل فتح مشروع غير مألوف.**',
        items: [
          'تنبيه الثقة: بحسب [صفحة الثقة بمساحة العمل](https://github.com/7df-lab/devo/blob/main/docs/workspace-trust.md) يقتصر على واجهة الطرفية؛ ولا يمر به سطح المكتب ولا التشغيل دون واجهة ولا عملاء البروتوكول، وهو ليس صندوقاً معزولاً.',
          'Python: يذكر [README](https://github.com/7df-lab/devo/blob/main/README.md) أن أنوية Python عمليات موثوقة بصلاحيات المستخدم، دون عزل من نظام التشغيل.',
          'بلاغ مفتوح: [المشكلة 159](https://github.com/7df-lab/devo/issues/159) المقدمة في يوليو 2026 وما زالت مفتوحة تصف ملف إعداد داخل المشروع يشغّل أمراً عند بدء الجلسة دون موافقة.',
          'توقيع macOS: يعطّل [سير الإصدار](https://github.com/7df-lab/devo/blob/main/.github/workflows/release.yml) البحث عن هوية التوقيع، وخيار التوثيق معلّق في [ملف البناء](https://github.com/7df-lab/devo/blob/main/apps/desktop/electron-builder.yml)، فقد يعرض macOS تحذير Gatekeeper؛ ولم نفحص الملفات.',
          'البدائل: [OpenCode](/ar/power-local-llm/opencode-review) وكيل طرفية مع مزودين كثيرين، و[Aider](/ar/power-local-llm/aider-review) للبرمجة المزدوجة عبر git، و[Cline](/ar/power-local-llm/cline-review) داخل VS Code.',
        ],
        note: 'ما تضيفه هذه الصفحة: حقائق الثقة والعزل والتوقيع في موضع واحد. قرئت في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is-devo',
        title: 'ما هو Devo',
        content: [
          '**Devo وكيل متكرر (recursive): يحتفظ بمتغيرات Python والنتائج الوسيطة بين استدعاءات الأدوات، ويمكنه إسناد مهام فرعية مستقلة إلى وكلاء أبناء.** بيئة التشغيل مكتوبة بلغة Rust، وتقوم عليها واجهتا سطح المكتب والطرفية.',
          'يقارن README الأداة مع Claude Code وCodex ويقول إنها تعمل مع المزودين السحابيين ونقاط الوصول المحلية والبوابات الخاصة. الشيفرة في [github.com/7df-lab/devo](https://github.com/7df-lab/devo) وموقع المشروع [devo.7df.ai](https://devo.7df.ai).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**يُنزَّل Devo كملف تثبيت من GitHub Releases أو يُثبَّت في الطرفية بسكربت.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'تطبيق macOS',
            'طريقة الحصول': '[ملف DMG لمعالج Apple أو Intel](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            'الخيار': 'تطبيق Windows',
            'طريقة الحصول': '[مثبت x64 أو ARM64](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            'الخيار': 'تطبيق Linux',
            'طريقة الحصول': '[AppImage أو deb أو rpm](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            'الخيار': 'أداة الطرفية',
            'طريقة الحصول': '[سكربت curl أو PowerShell](https://github.com/7df-lab/devo/blob/main/README.md)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[devo.7df.ai](https://devo.7df.ai)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول': 'لم نجدها على الموقع',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[github.com/7df-lab/devo](https://github.com/7df-lab/devo)، MIT',
          },
        ],
        note: 'تذكر ملاحظات الإصدار أن حزم الطرفية تتضمن Node.js وPython، ويطلب README على Windows تثبيت Git for Windows لأوامر الصدفة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات في المصادر',
        content: [
          '**هذه النقاط من README وملاحظات الإصدار والوثائق، ولم تُختبر أي منها.**',
        ],
        items: [
          '**مساحة عمل دائمة.** تبقى المتغيرات والنتائج الوسيطة متاحة بين الاستدعاءات.',
          '**وكلاء أبناء.** تعمل المهام الفرعية في جلسات خاصة ويمكن لكل منها استخدام نموذج آخر مهيأ.',
          '**الأدوات.** يذكر README بروتوكول MCP والمهارات والأذونات والجلسات القابلة للاستئناف.',
          '**ملفات Office.** تقول ملاحظات الإصدار إن الحزم تتضمن مهارات Word وExcel وPowerPoint.',
          '**نافذة السياق.** يقول دليل النماذج المحلية إن النموذج المخصص دون قيمة يُعامل على أنه 200,000 رمز، فأدخل الرقم الحقيقي.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'مسار البيانات والأذونات',
        content: [
          '**تذهب الموجهات إلى نقطة الوصول التي تهيئها، وعلى هذا الاختيار يتوقف بقاء شيفرتك على جهازك.** النموذج المحلي لا يجعل التطبيق كله دون اتصال: يذكر الدليل دليل نماذج بعيداً وأدوات ويب وفحص التحديثات. وتضيف [صفحة أدوات الويب](https://github.com/7df-lab/devo/blob/main/docs/web-tools.zh-CN.md) أن البحث يتم افتراضياً عبر مزود النموذج وجلب الصفحات بطلب مباشر من جهازك.',
          'تصف [صفحة الأذونات](https://devo.7df.ai/docs/using-devo/permissions) أربعة مستويات. يسمح Read Only بقراءة ملفات مساحة العمل. ويضيف Default التعديل وأوامر الصدفة داخلها ويطلب الموافقة قبل الوصول إلى الإنترنت أو تغيير ما خارجها. ويرسل Auto-review طلبات الموافقة إلى مراجع آلي أولاً. ويلغي Full Access هذه الطلبات.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة المهام.** لم تُنفَّذ أي مهمة ولم نعتمد على أي اختبار قياسي.',
          '**حركة الشبكة.** لم يُفحص التطبيق، ولم نجد سياسة خصوصية على الموقع.',
          '**حالة المشكلة 159.** لم نتحقق مما إذا كان الإصدار 0.2.26 ما زال ينفذ هذا الخطاف في تطبيق سطح المكتب.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'البدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'السعر / الرخصة',
          'الفرق',
        ],
        rows: [
          {
            'التطبيق': '[OpenCode](/ar/power-local-llm/opencode-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الرخصة': 'النواة مجانية / MIT',
            'الفرق': 'وكيل طرفية مع مزودين كثيرين',
          },
          {
            'التطبيق': '[Aider](/ar/power-local-llm/aider-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الرخصة': 'مجاني / Apache 2.0',
            'الفرق': 'برمجة مزدوجة عبر فروق git',
          },
          {
            'التطبيق': '[Cline](/ar/power-local-llm/cline-review)',
            'المنصات': 'VS Code على Mac وWindows وLinux',
            'السعر / الرخصة': 'مجاني / Apache 2.0',
            'الفرق': 'وكيل داخل المحرر',
          },
        ],
        note: 'تحقق من أحدث إصدار لكل مشروع قبل الاختيار؛ لم نختبر أياً منها مقابل Devo.',
      },
      faq: {
        id: 'faq',
        title: 'أسئلة شائعة',
        faqs: [
          {
            q: 'هل يعمل Devo دون إنترنت؟',
            a: 'تقول ملاحظات الإصدار إن الاستدلال السحابي يحتاج اتصالاً، وللعمل منقطعاً تشير إلى نموذج محلي أو على الشبكة المحلية محمّل مسبقاً وخيارات تثبيت دون اتصال.',
          },
          {
            q: 'هل أحتاج إلى تثبيت Python أو Node.js؟',
            a: 'لا، بحسب ملاحظات الإصدار: يحتفظ المثبت بحزم تشغيل خاصة من Node.js وPython.',
          },
          {
            q: 'ما صيغ API التي يجب أن يوفرها الخادم المحلي؟',
            a: 'يذكر README صيغتي Chat Completions وResponses المتوافقتين مع OpenAI وصيغة Anthropic Messages.',
          },
          {
            q: 'أين وثائق النماذج المحلية؟',
            a: 'الدليل المفصل في المستودع باللغة الصينية، وفي الموقع صفحات إعداد بالإنجليزية.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Devo المطورين الذين يريدون وكيلاً يمكن فحصه برخصة MIT مع وكلاء أبناء ويستطيعون تهيئة نقطة وصول لنموذج. تعامل معه كبرنامج يتصرف بصلاحياتك: ضيّق مستوى الأذونات، وافتح المجلدات الموثوقة فقط، وتذكر أن تنبيه الثقة الموثَّق لا يغطي تطبيق سطح المكتب. وهو دون الإصدار 1.0 ولم نختبره.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Devo](https://devo.7df.ai) — وصف المنتج، قرئ في 25 ديسمبر 2026.',
          '[README](https://github.com/7df-lab/devo/blob/main/README.md) — المزودون والتثبيت وملاحظة عزل Python.',
          '[الإصدار v0.2.26](https://github.com/7df-lab/devo/releases/tag/v0.2.26) — نُشر في 23 ديسمبر 2026.',
          '[الثقة بمساحة العمل](https://github.com/7df-lab/devo/blob/main/docs/workspace-trust.md) و[النماذج المحلية](https://github.com/7df-lab/devo/blob/main/docs/local-models.zh-CN.md) و[أدوات الويب](https://github.com/7df-lab/devo/blob/main/docs/web-tools.zh-CN.md) — وثائق المشروع.',
          '[الأذونات](https://devo.7df.ai/docs/using-devo/permissions) — المستويات والموافقات.',
          '[المشكلة 159](https://github.com/7df-lab/devo/issues/159) — بلاغ من مستخدم ما زال مفتوحاً.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة OpenCode](/ar/power-local-llm/opencode-review) — وكيل برمجة للطرفية.',
          '[مراجعة Aider](/ar/power-local-llm/aider-review) — برمجة مزدوجة مع git.',
          '[مراجعة Cline](/ar/power-local-llm/cline-review) — وكيل برمجة لـ VS Code.',
          '[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Devo 리뷰: 폴더 신뢰 확인은 터미널에만 적용',
    seoTitle: 'Devo 리뷰: 폴더 신뢰 확인은 터미널에만 적용',
    intro: 'Devo는 [7df-lab 저장소](https://github.com/7df-lab/devo)의 오픈소스 에이전트입니다. 지속되는 Python 작업 공간에서 여러 단계의 작업을 처리하고 하위 작업을 자식 에이전트에 맡길 수 있습니다. 데스크톱 앱과 터미널 도구로 제공됩니다. 이 글은 2026년 12월 25일에 확인한 공식 사이트, README, 프로젝트 문서, 이슈 목록을 바탕으로 하며 PromptQuorum은 Devo를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Devo 문서에 따르면 폴더 신뢰 확인은 터미널 화면만 보호하며 데스크톱 앱과 devo prompt에는 적용되지 않습니다. MIT 에이전트이며 모델은 직접 연결합니다.',
    twitterDescription: '자료로 확인한 Devo: MIT 라이선스의 재귀형 에이전트로, 문서상 신뢰 확인은 데스크톱 앱을 포함하지 않습니다.',
    audience: 'Devo가 내 컴퓨터에서 무엇을 할 수 있는지, 로컬 모델 연결 방법과 문서에 남은 빈틈을 알고 싶은 개발자를 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'devo 리뷰',
    targetKeywords: [
      'devo 리뷰',
      'devo 에이전트',
      'devo 코딩 에이전트',
      'devo 로컬 모델',
      'devo ollama',
      '7df devo',
    ],
    current_models_mentioned: [
      'Qwen',
      'DeepSeek',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**Devo는 MIT 라이선스의 무료 에이전트로, 실행 환경은 로컬에서 돌고 프롬프트는 선택한 모델 제공자에게 전송됩니다.** **공식 문서에 따르면 폴더 신뢰 확인은 대화형 터미널 화면만 보호하며 데스크톱 앱과 `devo prompt`에는 적용되지 않습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Devo는 로컬 모델로 쓸 수 있습니까?',
        answer: '예, 직접 실행하는 엔드포인트를 통해 가능합니다. 중국어로 작성된 [로컬 모델 안내서](https://github.com/7df-lab/devo/blob/main/docs/local-models.zh-CN.md)가 Ollama, LM Studio, vLLM, llama.cpp 연결법을 설명합니다. Devo는 모델을 내려받거나 추론 엔진을 실행하지 않습니다.',
        bullets: [
          '클라우드 제공자도 사용할 수 있으므로 로컬 사용은 설정에 달려 있습니다.',
          '데스크톱 설치 파일은 macOS, Windows, Linux용이 있습니다.',
          'README는 1.0 이전 단계라고 밝히고 있어 설정이 바뀔 수 있습니다.',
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
        label: 'Devo란',
        anchor: 'what-is-devo',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '자료에 나온 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 권한',
        anchor: 'privacy',
      },
      {
        label: '확인하지 못한 것',
        anchor: 'who-should-not-use',
      },
      {
        label: '대안',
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
            text: 'Devo는 언어 모델은 원하는 제공자나 서버에서 가져오고, 여러 단계의 작업은 내 컴퓨터에서 계획해 실행하는 오픈소스 에이전트입니다.',
          },
          {
            type: 'plain-terms',
            text: '앱을 설치하고 모델을 연결한 뒤 작업을 주면, 선택한 권한 범위 안에서 코드와 셸 명령을 실행합니다.',
          },
        ],
        items: [
          '버전: 0.2.26이 2026년 12월 23일 [GitHub](https://github.com/7df-lab/devo/releases/tag/v0.2.26)에 공개되어 방치 경고 대상이 아닙니다.',
          '모델: OpenAI 호환 또는 Anthropic Messages 엔드포인트를 직접 준비합니다.',
          '설치: 데스크톱 앱은 설치 파일, 터미널 도구는 한 줄 스크립트입니다.',
          '비용과 라이선스: MIT로 무료이며 클라우드 모델 이용료는 별도입니다.',
          '제작: GitHub 조직 7df-lab이며 라이선스상 저작권자는 Qi\'ao Wang입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '자료 기반 리뷰입니다. PromptQuorum은 Devo를 실행하지 않았으므로 작업 품질, 속도, 안정성은 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        content: '**Devo는 사용자 권한으로 코드를 실행할 수 있으므로, 낯선 프로젝트를 열기 전에 신뢰와 권한 구조를 읽어 두십시오.**',
        items: [
          '신뢰 확인: [작업 공간 신뢰 문서](https://github.com/7df-lab/devo/blob/main/docs/workspace-trust.md)에 따르면 터미널 화면에만 적용됩니다. 데스크톱, 헤드리스 실행, 프로토콜 클라이언트는 거치지 않으며 샌드박스도 아닙니다.',
          'Python: [README](https://github.com/7df-lab/devo/blob/main/README.md)는 Python 커널이 사용자 권한을 가진 신뢰 프로세스이며 운영체제 수준의 격리가 없다고 밝힙니다.',
          '미해결 보고: 2026년 7월의 [이슈 159](https://github.com/7df-lab/devo/issues/159)는 아직 열려 있으며, 프로젝트 설정 파일이 세션 시작 시 승인 없이 명령을 실행하는 사례를 설명합니다.',
          'macOS 서명: [릴리스 워크플로](https://github.com/7df-lab/devo/blob/main/.github/workflows/release.yml)는 서명 ID 검색을 끄고 [빌드 설정](https://github.com/7df-lab/devo/blob/main/apps/desktop/electron-builder.yml)의 공증 항목은 주석 처리돼 있어 Gatekeeper 경고가 뜰 수 있습니다(파일은 확인하지 않음).',
          '대안: 여러 제공자를 지원하는 터미널 에이전트 [OpenCode](/ko/power-local-llm/opencode-review), git 기반 협업 도구 [Aider](/ko/power-local-llm/aider-review), VS Code 안에서 쓰는 [Cline](/ko/power-local-llm/cline-review)가 있습니다.',
        ],
        note: '이 글이 더하는 것: 신뢰, 격리, 서명 관련 사실을 한곳에 모았습니다. 2026년 12월 25일 확인.',
      },
      overview: {
        id: 'what-is-devo',
        title: 'Devo란',
        content: [
          '**Devo는 재귀형 에이전트입니다. 도구 호출 사이에도 Python 변수와 중간 결과를 유지하고, 독립된 하위 작업을 자식 에이전트에 맡길 수 있습니다.** 실행 환경은 Rust로 작성됐고 데스크톱 앱과 터미널 화면이 그 위에서 동작합니다.',
          'README는 Claude Code, Codex와 비교하면서 클라우드 제공자, 로컬 엔드포인트, 사설 게이트웨이를 사용할 수 있다고 설명합니다. 코드는 [github.com/7df-lab/devo](https://github.com/7df-lab/devo), 사이트는 [devo.7df.ai](https://devo.7df.ai)입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Devo는 GitHub Releases의 설치 파일이나 터미널용 스크립트로 설치합니다.**',
        ],
        columns: [
          '구분',
          '받는 방법',
        ],
        rows: [
          {
            '구분': 'macOS 앱',
            '받는 방법': '[Apple Silicon·Intel용 DMG](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            '구분': 'Windows 앱',
            '받는 방법': '[x64·ARM64 설치 파일](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            '구분': 'Linux 앱',
            '받는 방법': '[AppImage, deb, rpm](https://github.com/7df-lab/devo/releases/latest)',
          },
          {
            '구분': '터미널 도구',
            '받는 방법': '[curl 또는 PowerShell 스크립트](https://github.com/7df-lab/devo/blob/main/README.md)',
          },
          {
            '구분': '웹사이트',
            '받는 방법': '[devo.7df.ai](https://devo.7df.ai)',
          },
          {
            '구분': '개인정보 방침',
            '받는 방법': '사이트에서 찾지 못함',
          },
          {
            '구분': '소스 코드',
            '받는 방법': '[github.com/7df-lab/devo](https://github.com/7df-lab/devo), MIT',
          },
        ],
        note: '릴리스 노트에 따르면 터미널 패키지에는 Node.js와 Python이 포함됩니다. Windows에서는 셸 명령을 위해 Git for Windows 설치를 README가 요구합니다.',
      },
      features: {
        id: 'key-features',
        title: '자료에 나온 기능',
        content: [
          '**아래 내용은 README, 릴리스 노트, 문서에 근거하며 직접 시험하지 않았습니다.**',
        ],
        items: [
          '**지속 작업 공간.** 변수와 중간 결과가 호출 사이에 유지됩니다.',
          '**자식 에이전트.** 하위 작업은 별도 세션에서 실행되며 설정된 다른 모델을 쓸 수 있습니다.',
          '**도구.** README는 MCP, 스킬, 권한, 재개 가능한 세션을 제시합니다.',
          '**오피스 파일.** 릴리스 노트에 따르면 배포 빌드에 Word, Excel, PowerPoint 스킬이 포함됩니다.',
          '**컨텍스트 길이.** 로컬 모델 안내서는 값을 넣지 않은 사용자 정의 모델을 20만 토큰으로 처리한다고 밝히므로 실제 값을 입력하십시오.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 권한',
        content: [
          '**프롬프트는 설정한 모델 엔드포인트로 전송되므로, 코드가 내 컴퓨터에 남는지는 그 선택에 달려 있습니다.** 로컬 모델을 써도 앱 전체가 오프라인이 되는 것은 아니며, 안내서는 원격 모델 목록, 웹 도구, 업데이트 확인을 언급합니다. [웹 도구 문서](https://github.com/7df-lab/devo/blob/main/docs/web-tools.zh-CN.md)에 따르면 검색은 기본적으로 모델 제공자가, 페이지 가져오기는 내 컴퓨터가 직접 수행합니다.',
          '[권한 문서](https://devo.7df.ai/docs/using-devo/permissions)는 네 단계를 설명합니다. Read Only는 작업 공간 파일 읽기만 허용합니다. Default는 그 안의 수정과 셸 명령도 허용하고 인터넷 접속이나 밖의 변경은 승인을 받습니다. Auto-review는 승인 요청을 먼저 자동 검토기에 보냅니다. Full Access는 이런 확인을 없앱니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 것',
        items: [
          '**작업 품질.** 작업을 실행하지 않았고 벤치마크도 근거로 쓰지 않았습니다.',
          '**네트워크 트래픽.** 앱을 분석하지 않았으며 사이트에서 개인정보 방침을 찾지 못했습니다.',
          '**이슈 159의 현재 상태.** 0.2.26 데스크톱 앱에서도 같은 훅이 실행되는지는 확인하지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[OpenCode](/ko/power-local-llm/opencode-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '핵심 무료 / MIT',
            '주요 차이': '여러 제공자를 지원하는 터미널 에이전트',
          },
          {
            '앱': '[Aider](/ko/power-local-llm/aider-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '주요 차이': 'git diff 기반 페어 프로그래밍',
          },
          {
            '앱': '[Cline](/ko/power-local-llm/cline-review)',
            '플랫폼': 'Mac, Windows, Linux의 VS Code',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '주요 차이': '편집기 안의 에이전트',
          },
        ],
        note: '선택 전에 각 프로젝트의 최신 버전을 확인하십시오. Devo와 비교 시험한 것은 아닙니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Devo는 인터넷 없이 동작합니까?',
            a: '릴리스 노트에 따르면 클라우드 추론은 연결이 필요합니다. 오프라인 사용에는 미리 받아 둔 로컬 또는 LAN 모델과 오프라인 설치 옵션을 안내합니다.',
          },
          {
            q: 'Python이나 Node.js를 먼저 설치해야 합니까?',
            a: '릴리스 노트에 따르면 필요 없습니다. 설치 프로그램이 전용 Node.js와 Python 실행 팩을 보관합니다.',
          },
          {
            q: '로컬 서버는 어떤 API 형식을 지원해야 합니까?',
            a: 'README는 OpenAI 호환 Chat Completions와 Responses, Anthropic Messages를 제시합니다.',
          },
          {
            q: '로컬 모델 문서는 어디에 있습니까?',
            a: '자세한 안내서는 저장소에 중국어로 있고, 웹사이트에는 영어 설정 페이지도 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Devo는 살펴볼 수 있는 MIT 라이선스 에이전트와 자식 에이전트 기능을 원하고, 모델 엔드포인트를 직접 설정할 수 있는 개발자에게 맞습니다. 내 권한으로 동작하는 소프트웨어로 대하고, 권한 단계는 좁게, 신뢰하는 폴더만 여십시오. 문서에 나온 신뢰 확인은 데스크톱 앱을 포함하지 않습니다. 1.0 이전이며 이 글에서는 시험하지 않았습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Devo 웹사이트](https://devo.7df.ai) — 제품 설명, 2026년 12월 25일 확인.',
          '[README](https://github.com/7df-lab/devo/blob/main/README.md) — 제공자, 설치, Python 격리 안내.',
          '[릴리스 v0.2.26](https://github.com/7df-lab/devo/releases/tag/v0.2.26) — 2026년 12월 23일 공개.',
          '[작업 공간 신뢰](https://github.com/7df-lab/devo/blob/main/docs/workspace-trust.md), [로컬 모델](https://github.com/7df-lab/devo/blob/main/docs/local-models.zh-CN.md), [웹 도구](https://github.com/7df-lab/devo/blob/main/docs/web-tools.zh-CN.md) — 프로젝트 문서.',
          '[권한](https://devo.7df.ai/docs/using-devo/permissions) — 단계와 승인.',
          '[이슈 159](https://github.com/7df-lab/devo/issues/159) — 사용자 보고, 미해결.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[OpenCode 리뷰](/ko/power-local-llm/opencode-review) — 터미널용 코딩 에이전트.',
          '[Aider 리뷰](/ko/power-local-llm/aider-review) — git 기반 페어 프로그래밍.',
          '[Cline 리뷰](/ko/power-local-llm/cline-review) — VS Code용 코딩 에이전트.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
