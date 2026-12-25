// DevoxxGenie review. Facts read 2026-12-25 from genie.devoxx.com (docs) and github.com/devoxx/DevoxxGenieIDEAPlugin.
// No hands-on testing by PromptQuorum.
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
    title: 'DevoxxGenie: Its CLI Runners Skip Permission Prompts',
    seoTitle: 'DevoxxGenie: Its CLI Runners Skip Permission Prompts',
    intro: 'DevoxxGenie is a free, MIT-licensed coding assistant plugin for IntelliJ IDEA that can use a model running on your own computer. This review is based on the official documentation at [genie.devoxx.com](https://genie.devoxx.com), the repository [devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin) and its releases, read on 25 December 2026. PromptQuorum has not installed or tested DevoxxGenie.',
    metaDescription: 'DevoxxGenie adds local AI to IntelliJ through Ollama or LM Studio. Its CLI runner presets skip permission prompts: what to check before use.',
    twitterDescription: 'DevoxxGenie review: local model setup in IntelliJ, what agent mode asks before writing, and where the CLI runners differ.',
    audience: 'Java and IntelliJ developers who want chat, completion and an agent in the IDE with a model on their own machine.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DevoxxGenie review',
    targetKeywords: [
      'devoxxgenie',
      'devoxxgenie review',
      'devoxx genie intellij',
      'intellij local llm plugin',
      'intellij ollama plugin',
      'devoxxgenie ollama',
      'devoxxgenie agent mode',
    ],
    current_models_mentioned: [
      'starcoder2:3b',
      'qwen2.5-coder:7b',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    originalSource: 'https://genie.devoxx.com',
    nugget: {
      angle: 'the CLI runner presets skip permission prompts',
      fact: 'The documented default arguments for the Claude Code CLI runner include --dangerously-skip-permissions, and the documentation says CLI and ACP runner edits do not go through the built-in write tools and their change list.',
      sourceUrl: 'https://genie.devoxx.com/docs/features/cli-runners',
      readDate: '2026-12-25',
    },
    leadAnswerBlock: '**DevoxxGenie connects IntelliJ IDEA to a local model server such as Ollama or LM Studio, and also to cloud providers.** **Its built-in agent asks before writing by default, but the optional CLI runners follow their own, permissive presets.**',
    quickAnswerTop: {
      en: {
        question: 'Can DevoxxGenie write files without asking?',
        answer: 'The built-in agent asks before write operations by default. The optional [CLI runners](https://genie.devoxx.com/docs/features/cli-runners) are different: the Claude Code preset includes --dangerously-skip-permissions, and their edits do not go through the built-in write tools.',
        bullets: [
          'Agent mode is switched off in the source defaults.',
          'Built-in write and terminal tools require approval by default.',
          'CLI runner arguments can be changed in the settings.',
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
        label: 'Before You Install DevoxxGenie',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is DevoxxGenie?',
        anchor: 'what-is-devoxxgenie',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Local Models With DevoxxGenie',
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
            text: 'DevoxxGenie is an open-source plugin that adds chat, inline completion and an agent to IntelliJ IDEA, with local or cloud models.',
          },
          {
            type: 'plain-terms',
            text: 'You install it from the JetBrains Marketplace, point it at Ollama or LM Studio, and ask questions about your code inside the IDE.',
          },
        ],
        items: [
          'Current release: [1.20.0](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0), published 1 December 2026.',
          'Licence: MIT; the plugin is free.',
          'Needs IntelliJ IDEA 2025.3.3 or newer and JDK 17 or newer, according to the [installation guide](https://genie.devoxx.com/docs/getting-started/installation).',
          'Local providers listed include Ollama, LM Studio, llama.cpp, Jan, GPT4All and custom OpenAI-compatible servers.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the official documentation and repository; no hands-on test by PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install DevoxxGenie',
        content: '**Check these points before you turn on agent features.**',
        items: [
          'IDE version: older builds than 2025.3.3 are not supported.',
          'CLI runners: the presets pass --dangerously-skip-permissions to Claude Code, --allow-all to Copilot, --full-auto to Codex and --yolo to Kimi; edit the arguments if you do not want that.',
          'Local is not offline: the [privacy page](https://genie.devoxx.com/docs/configuration/privacy-and-analytics) says web search, remote MCP servers and external runners can contact other services whatever chat model you pick.',
          'Open report: [issue #1486](https://github.com/devoxx/DevoxxGenieIDEAPlugin/issues/1486) describes the chat timing out after about 300 seconds with Ollama although a longer timeout was set.',
          'What this page adds: the runner flags next to the built-in approval rules.',
        ],
      },
      overview: {
        id: 'what-is-devoxxgenie',
        title: 'What Is DevoxxGenie?',
        content: [
          '**The [devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin) README describes a fully Java-based LLM code assistant for IntelliJ IDEA.** It offers chat about your code, inline completion, an agent that reads and edits project files, MCP servers and spec-driven task lists.',
          'By default the built-in write tools show a diff and wait for approval, according to the [agent documentation](https://genie.devoxx.com/docs/features/agent-mode). You can relax this and add a command blacklist.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Install it from inside the IDE; the official site is [genie.devoxx.com](https://genie.devoxx.com).**',
        ],
        columns: [
          'Item',
          'Details',
        ],
        rows: [
          {
            Item: 'Website',
            Details: '[genie.devoxx.com](https://genie.devoxx.com)',
          },
          {
            Item: 'Marketplace',
            Details: 'Settings, Plugins, Marketplace, search for DevoxxGenie',
          },
          {
            Item: 'Manual',
            Details: 'ZIP from the [releases](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0), then Install Plugin from Disk',
          },
          {
            Item: 'Source',
            Details: '[devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin)',
          },
          {
            Item: 'Price',
            Details: 'Free under the MIT licence; cloud providers bill you separately',
          },
        ],
        note: 'Restart IntelliJ IDEA after installing.',
      },
      localModels: {
        id: 'local-models',
        title: 'Local Models With DevoxxGenie',
        content: [
          '**For a local setup, start Ollama or LM Studio and select it as the provider.** The [local providers page](https://genie.devoxx.com/docs/llm-providers/local-models) gives http://localhost:11434 as the Ollama default and http://localhost:1234/v1 for LM Studio.',
          '[Inline completion](https://genie.devoxx.com/docs/features/inline-completion) works with Ollama or LM Studio only and needs a fill-in-the-middle model; the documentation names starcoder2:3b as a light option and qwen2.5-coder:7b for better quality.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Features in the Sources',
        content: [
          '**The following comes from the project documentation; none of it was tested.**',
        ],
        items: [
          'Agent mode with file, search, code-navigation, terminal and test tools.',
          'Inline completion as ghost text.',
          'MCP support and portable SKILL.md files.',
          'Retrieval over your project and security scanning with Gitleaks, OpenGrep and Trivy.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Permissions and Data Flow',
        content: '**With a local provider, prompts go to the address you configure; with a cloud provider, prompts and included code go to that provider.** The [privacy page](https://genie.devoxx.com/docs/configuration/privacy-and-analytics) says usage analytics is not sent until you acknowledge a consent notice, contains no prompts or source files, and can be disabled under Settings, Tools, DevoxxGenie, Analytics. Debug logging of raw requests does capture conversation text.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It and Who Should Not',
        items: [
          '**Good fit:** IntelliJ developers who want a free assistant with a local model.',
          '**Good fit:** people who want to approve each file change.',
          '**Poor fit:** users of older IDE builds, or anyone who wants to run the CLI presets unchanged on sensitive code.',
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
            Tool: '[Cline](/power-local-llm/cline-review)',
            'Where it differs': 'A coding agent for VS Code and JetBrains that also connects to local models.',
          },
          {
            Tool: '[Kilo Code](/power-local-llm/kilo-code-review)',
            'Where it differs': 'An agentic assistant for VS Code, JetBrains and the terminal.',
          },
          {
            Tool: '[Twinny](/power-local-llm/twinny-review)',
            'Where it differs': 'A VS Code extension focused on completion and chat with local models.',
          },
        ],
        note: 'Features change; check each project. None was tested against DevoxxGenie.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I use DevoxxGenie with only local models?',
            a: 'Yes, according to the documentation: chat works with local providers and inline completion requires Ollama or LM Studio. Optional web search and external runners still use other services.',
          },
          {
            q: 'Does it send usage data?',
            a: 'Only after you acknowledge the consent notice and leave analytics on; the privacy page lists what is included.',
          },
          {
            q: 'Is it free?',
            a: 'The plugin is open source under the MIT licence. Cloud model providers charge separately.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'DevoxxGenie is a solid choice to look at if you work in IntelliJ IDEA and want chat, completion and an agent with a local model. Keep write approval on, and read the preset arguments before you add a CLI runner.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin) — README, source and changelog, read 25 December 2026.',
          '[CLI runners](https://genie.devoxx.com/docs/features/cli-runners) — preset arguments.',
          '[Agent mode](https://genie.devoxx.com/docs/features/agent-mode) — approval rules.',
          '[Privacy and analytics](https://genie.devoxx.com/docs/configuration/privacy-and-analytics) — data flow.',
          '[Release 1.20.0](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0) — 1 December 2026.',
          '[genie.devoxx.com](https://genie.devoxx.com) — official site.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Cline](/power-local-llm/cline-review) — A coding agent for VS Code and JetBrains that also connects to local models.',
          '[Kilo Code](/power-local-llm/kilo-code-review) — An agentic assistant for VS Code, JetBrains and the terminal.',
          '[Twinny](/power-local-llm/twinny-review) — A VS Code extension focused on completion and chat with local models.',
          '[Local AI Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'DevoxxGenie: Its CLI Runners Skip Permission Prompts',
      description: 'DevoxxGenie adds local AI to IntelliJ through Ollama or LM Studio. Its CLI runner presets skip permission prompts: what to check before use.',
      url: 'https://www.promptquorum.com/power-local-llm/devoxxgenie-review',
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
        audienceType: 'Developers using JetBrains IDEs',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'DevoxxGenie',
        },
        {
          '@type': 'Thing',
          name: 'IntelliJ IDEA plugin',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/devoxxgenie-review',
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
          name: 'DevoxxGenie Review',
          item: 'https://www.promptquorum.com/power-local-llm/devoxxgenie-review',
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
    title: 'DevoxxGenie: CLI-Runner überspringen die Rückfragen',
    seoTitle: 'DevoxxGenie: CLI-Runner überspringen die Rückfragen',
    intro: 'DevoxxGenie ist ein kostenloses Coding-Assistenz-Plugin unter MIT-Lizenz für IntelliJ IDEA, das ein Modell auf Ihrem eigenen Rechner nutzen kann. Diese Besprechung stützt sich auf die offizielle Dokumentation unter [genie.devoxx.com](https://genie.devoxx.com), das Repository [devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin) und dessen Releases, gelesen am 25. Dezember 2026. PromptQuorum hat DevoxxGenie weder installiert noch getestet.',
    metaDescription: 'DevoxxGenie bringt lokale KI per Ollama oder LM Studio in IntelliJ. Die CLI-Runner-Vorgaben überspringen Rückfragen: das sollten Sie prüfen.',
    twitterDescription: 'DevoxxGenie im Überblick: lokale Modelle in IntelliJ, was der Agent vor dem Schreiben fragt und wo die CLI-Runner abweichen.',
    audience: 'Java- und IntelliJ-Entwickler, die Chat, Vervollständigung und Agent in der IDE mit einem Modell auf dem eigenen Rechner wollen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DevoxxGenie review',
    targetKeywords: [
      'devoxxgenie',
      'devoxxgenie test',
      'devoxx genie intellij',
      'intellij lokales llm plugin',
      'intellij ollama plugin',
      'devoxxgenie ollama',
      'devoxxgenie agent',
    ],
    current_models_mentioned: [
      'starcoder2:3b',
      'qwen2.5-coder:7b',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**DevoxxGenie verbindet IntelliJ IDEA mit einem lokalen Modellserver wie Ollama oder LM Studio und auch mit Cloud-Anbietern.** **Der eingebaute Agent fragt standardmäßig vor dem Schreiben, die optionalen CLI-Runner folgen dagegen eigenen, freizügigen Vorgaben.**',
    quickAnswerTop: {
      de: {
        question: 'Kann DevoxxGenie ohne Rückfrage Dateien schreiben?',
        answer: 'Der eingebaute Agent fragt standardmäßig vor Schreibvorgängen. Die optionalen [CLI-Runner](https://genie.devoxx.com/docs/features/cli-runners) sind anders: Die Vorgabe für Claude Code enthält --dangerously-skip-permissions, und ihre Änderungen laufen nicht über die eingebauten Schreibwerkzeuge.',
        bullets: [
          'Der Agentenmodus ist laut Quellcode-Vorgabe ausgeschaltet.',
          'Eingebaute Schreib- und Terminalwerkzeuge verlangen standardmäßig eine Freigabe.',
          'Die Argumente der CLI-Runner lassen sich in den Einstellungen ändern.',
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
        label: 'Vor der Installation von DevoxxGenie',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist DevoxxGenie?',
        anchor: 'what-is-devoxxgenie',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Lokale Modelle mit DevoxxGenie',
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
            text: 'DevoxxGenie ist ein quelloffenes Plugin, das IntelliJ IDEA um Chat, Inline-Vervollständigung und einen Agenten mit lokalen oder Cloud-Modellen erweitert.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren es aus dem JetBrains Marketplace, verbinden es mit Ollama oder LM Studio und fragen in der IDE zu Ihrem Code.',
          },
        ],
        items: [
          'Aktuelles Release: [1.20.0](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0), veröffentlicht am 1. Dezember 2026.',
          'Lizenz: MIT; das Plugin ist kostenlos.',
          'Laut [Installationsanleitung](https://genie.devoxx.com/docs/getting-started/installation) sind IntelliJ IDEA ab 2025.3.3 und JDK 17 oder neuer nötig.',
          'Als lokale Anbieter werden unter anderem Ollama, LM Studio, llama.cpp, Jan, GPT4All und eigene OpenAI-kompatible Server genannt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind die offizielle Dokumentation und das Repository; kein eigener Praxistest von PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von DevoxxGenie',
        content: '**Prüfen Sie diese Punkte, bevor Sie Agentenfunktionen einschalten.**',
        items: [
          'IDE-Version: Builds älter als 2025.3.3 werden nicht unterstützt.',
          'CLI-Runner: Die Vorgaben übergeben --dangerously-skip-permissions an Claude Code, --allow-all an Copilot, --full-auto an Codex und --yolo an Kimi; ändern Sie die Argumente, wenn Sie das nicht wollen.',
          'Lokal heißt nicht offline: Laut [Datenschutzseite](https://genie.devoxx.com/docs/configuration/privacy-and-analytics) können Websuche, entfernte MCP-Server und externe Runner unabhängig vom Chatmodell andere Dienste ansprechen.',
          'Offene Meldung: [Issue #1486](https://github.com/devoxx/DevoxxGenieIDEAPlugin/issues/1486) beschreibt, dass der Chat mit Ollama nach rund 300 Sekunden abbricht, obwohl eine längere Zeit eingestellt war.',
          'Das ergänzt diese Seite: die Runner-Flags neben den Freigaberegeln des eingebauten Agenten.',
        ],
      },
      overview: {
        id: 'what-is-devoxxgenie',
        title: 'Was ist DevoxxGenie?',
        content: [
          '**Das README von [devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin) beschreibt einen vollständig in Java geschriebenen LLM-Codeassistenten für IntelliJ IDEA.** Er bietet Chat zum Code, Inline-Vervollständigung, einen Agenten, der Projektdateien liest und bearbeitet, MCP-Server und spezifikationsgetriebene Aufgabenlisten.',
          'Standardmäßig zeigen die eingebauten Schreibwerkzeuge laut [Agenten-Dokumentation](https://genie.devoxx.com/docs/features/agent-mode) einen Diff und warten auf Freigabe. Das lässt sich lockern und um eine Befehls-Sperrliste ergänzen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Installiert wird direkt in der IDE; die offizielle Website ist [genie.devoxx.com](https://genie.devoxx.com).**',
        ],
        columns: [
          'Punkt',
          'Details',
        ],
        rows: [
          {
            Punkt: 'Website',
            Details: '[genie.devoxx.com](https://genie.devoxx.com)',
          },
          {
            Punkt: 'Marketplace',
            Details: 'Settings, Plugins, Marketplace, nach DevoxxGenie suchen',
          },
          {
            Punkt: 'Manuell',
            Details: 'ZIP aus den [Releases](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0), dann Install Plugin from Disk',
          },
          {
            Punkt: 'Quellcode',
            Details: '[devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin)',
          },
          {
            Punkt: 'Preis',
            Details: 'Kostenlos unter MIT-Lizenz; Cloud-Anbieter rechnen separat ab',
          },
        ],
        note: 'Starten Sie IntelliJ IDEA nach der Installation neu.',
      },
      localModels: {
        id: 'local-models',
        title: 'Lokale Modelle mit DevoxxGenie',
        content: [
          '**Für den lokalen Betrieb starten Sie Ollama oder LM Studio und wählen es als Anbieter.** Die [Seite zu lokalen Anbietern](https://genie.devoxx.com/docs/llm-providers/local-models) nennt http://localhost:11434 als Ollama-Standard und http://localhost:1234/v1 für LM Studio.',
          'Die [Inline-Vervollständigung](https://genie.devoxx.com/docs/features/inline-completion) funktioniert nur mit Ollama oder LM Studio und braucht ein Fill-in-the-Middle-Modell; die Dokumentation nennt starcoder2:3b als leichte Option und qwen2.5-coder:7b für bessere Qualität.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: [
          '**Die folgenden Angaben stammen aus der Projektdokumentation; getestet wurde nichts davon.**',
        ],
        items: [
          'Agentenmodus mit Datei-, Such-, Code-Navigations-, Terminal- und Testwerkzeugen.',
          'Inline-Vervollständigung als Ghost-Text.',
          'MCP-Unterstützung und portable SKILL.md-Dateien.',
          'Abruf über das eigene Projekt und Sicherheitsscans mit Gitleaks, OpenGrep und Trivy.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Berechtigungen und Datenfluss',
        content: '**Bei einem lokalen Anbieter gehen Prompts an die eingestellte Adresse, bei einem Cloud-Anbieter gehen Prompts und mitgesendeter Code an diesen.** Laut [Datenschutzseite](https://genie.devoxx.com/docs/configuration/privacy-and-analytics) wird Nutzungsanalyse erst nach Bestätigung eines Einwilligungshinweises gesendet, enthält keine Prompts oder Quelldateien und lässt sich unter Settings, Tools, DevoxxGenie, Analytics abschalten. Die Debug-Protokollierung roher Anfragen erfasst dagegen Gesprächstext.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet und für wen nicht',
        items: [
          '**Passt gut:** IntelliJ-Entwickler, die einen kostenlosen Assistenten mit lokalem Modell wollen.',
          '**Passt gut:** Wer jede Dateiänderung freigeben möchte.',
          '**Passt nicht:** Nutzer älterer IDE-Builds oder wer die CLI-Vorgaben unverändert auf sensiblem Code laufen lassen will.',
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
            Werkzeug: '[Cline](/de/power-local-llm/cline-review)',
            Unterschied: 'Ein Coding-Agent für VS Code und JetBrains, der auch lokale Modelle anbindet.',
          },
          {
            Werkzeug: '[Kilo Code](/de/power-local-llm/kilo-code-review)',
            Unterschied: 'Ein agentischer Assistent für VS Code, JetBrains und das Terminal.',
          },
          {
            Werkzeug: '[Twinny](/de/power-local-llm/twinny-review)',
            Unterschied: 'Eine VS-Code-Erweiterung mit Fokus auf Vervollständigung und Chat mit lokalen Modellen.',
          },
        ],
        note: 'Funktionen ändern sich; prüfen Sie jedes Projekt. Keines wurde im Vergleich mit DevoxxGenie getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Kann ich DevoxxGenie nur mit lokalen Modellen nutzen?',
            a: 'Laut Dokumentation ja: Der Chat funktioniert mit lokalen Anbietern, die Inline-Vervollständigung verlangt Ollama oder LM Studio. Optionale Websuche und externe Runner nutzen weiterhin andere Dienste.',
          },
          {
            q: 'Werden Nutzungsdaten gesendet?',
            a: 'Erst nachdem Sie den Einwilligungshinweis bestätigt haben und die Analyse aktiv lassen; die Datenschutzseite listet den Inhalt auf.',
          },
          {
            q: 'Ist es kostenlos?',
            a: 'Das Plugin ist quelloffen unter MIT-Lizenz. Cloud-Anbieter rechnen separat ab.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'DevoxxGenie ist einen Blick wert, wenn Sie in IntelliJ IDEA arbeiten und Chat, Vervollständigung und Agent mit lokalem Modell wollen. Lassen Sie die Schreibfreigabe eingeschaltet und lesen Sie die Vorgabe-Argumente, bevor Sie einen CLI-Runner hinzufügen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin) — README, Quellcode und Änderungsprotokoll, gelesen am 25. Dezember 2026.',
          '[CLI-Runner](https://genie.devoxx.com/docs/features/cli-runners) — Vorgabe-Argumente.',
          '[Agentenmodus](https://genie.devoxx.com/docs/features/agent-mode) — Freigaberegeln.',
          '[Datenschutz und Analyse](https://genie.devoxx.com/docs/configuration/privacy-and-analytics) — Datenfluss.',
          '[Release 1.20.0](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0) — 1. Dezember 2026.',
          '[genie.devoxx.com](https://genie.devoxx.com) — offizielle Website.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Cline](/de/power-local-llm/cline-review) — Ein Coding-Agent für VS Code und JetBrains, der auch lokale Modelle anbindet.',
          '[Kilo Code](/de/power-local-llm/kilo-code-review) — Ein agentischer Assistent für VS Code, JetBrains und das Terminal.',
          '[Twinny](/de/power-local-llm/twinny-review) — Eine VS-Code-Erweiterung mit Fokus auf Vervollständigung und Chat mit lokalen Modellen.',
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
    title: 'DevoxxGenie : les runners CLI sautent les permissions',
    seoTitle: 'DevoxxGenie : les runners CLI sautent les permissions',
    intro: 'DevoxxGenie est un plugin d’assistance au code gratuit, sous licence MIT, pour IntelliJ IDEA, capable d’utiliser un modèle exécuté sur votre ordinateur. Cet avis repose sur la documentation officielle sur [genie.devoxx.com](https://genie.devoxx.com), le dépôt [devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin) et ses versions, consultés le 25 décembre 2026. PromptQuorum n’a ni installé ni testé DevoxxGenie.',
    metaDescription: 'DevoxxGenie apporte l’IA locale à IntelliJ via Ollama ou LM Studio. Ses préréglages CLI sautent les confirmations : les points à vérifier avant usage.',
    twitterDescription: 'DevoxxGenie en bref : modèle local dans IntelliJ, ce que l’agent demande avant d’écrire et ce que changent les runners CLI.',
    audience: 'Développeurs Java et IntelliJ qui veulent chat, complétion et agent dans l’IDE avec un modèle sur leur machine.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DevoxxGenie review',
    targetKeywords: [
      'devoxxgenie',
      'devoxxgenie avis',
      'devoxx genie intellij',
      'plugin intellij llm local',
      'intellij ollama plugin',
      'devoxxgenie ollama',
      'devoxxgenie mode agent',
    ],
    current_models_mentioned: [
      'starcoder2:3b',
      'qwen2.5-coder:7b',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**DevoxxGenie relie IntelliJ IDEA à un serveur de modèles local comme Ollama ou LM Studio, et aussi à des fournisseurs cloud.** **Son agent intégré demande avant d’écrire par défaut, mais les runners CLI facultatifs suivent leurs propres préréglages permissifs.**',
    quickAnswerTop: {
      fr: {
        question: 'DevoxxGenie peut-il écrire des fichiers sans demander ?',
        answer: 'L’agent intégré demande avant toute écriture par défaut. Les [runners CLI](https://genie.devoxx.com/docs/features/cli-runners) facultatifs sont différents : le préréglage Claude Code contient --dangerously-skip-permissions et leurs modifications ne passent pas par les outils d’écriture intégrés.',
        bullets: [
          'Le mode agent est désactivé dans les valeurs par défaut du code.',
          'Les outils intégrés d’écriture et de terminal exigent une approbation par défaut.',
          'Les arguments des runners CLI se modifient dans les réglages.',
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
        label: 'Avant d’installer DevoxxGenie',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que DevoxxGenie ?',
        anchor: 'what-is-devoxxgenie',
      },
      {
        label: 'Obtenir DevoxxGenie',
        anchor: 'get-it',
      },
      {
        label: 'Modèles locaux avec DevoxxGenie',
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
            text: 'DevoxxGenie est un plugin open source qui ajoute à IntelliJ IDEA le chat, la complétion en ligne et un agent, avec des modèles locaux ou cloud.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’installez depuis le JetBrains Marketplace, le pointez vers Ollama ou LM Studio et interrogez votre code dans l’IDE.',
          },
        ],
        items: [
          'Version actuelle : [1.20.0](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0), publiée le 1er décembre 2026.',
          'Licence : MIT ; le plugin est gratuit.',
          'Il faut IntelliJ IDEA 2025.3.3 ou plus récent et JDK 17 ou plus récent, selon le [guide d’installation](https://genie.devoxx.com/docs/getting-started/installation).',
          'Les fournisseurs locaux cités comprennent Ollama, LM Studio, llama.cpp, Jan, GPT4All et des serveurs compatibles OpenAI.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après la documentation officielle et le dépôt ; aucun test pratique par PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer DevoxxGenie',
        content: '**Vérifiez ces points avant d’activer les fonctions d’agent.**',
        items: [
          'Version de l’IDE : les builds antérieurs à 2025.3.3 ne sont pas pris en charge.',
          'Runners CLI : les préréglages passent --dangerously-skip-permissions à Claude Code, --allow-all à Copilot, --full-auto à Codex et --yolo à Kimi ; modifiez les arguments si vous n’en voulez pas.',
          'Local ne veut pas dire hors ligne : la [page confidentialité](https://genie.devoxx.com/docs/configuration/privacy-and-analytics) indique que la recherche web, les serveurs MCP distants et les runners externes peuvent contacter d’autres services quel que soit le modèle de chat.',
          'Signalement ouvert : l’[issue #1486](https://github.com/devoxx/DevoxxGenieIDEAPlugin/issues/1486) décrit une expiration du chat après environ 300 secondes avec Ollama malgré un délai plus long réglé.',
          'Apport de cette page : les options des runners mises en face des règles d’approbation intégrées.',
        ],
      },
      overview: {
        id: 'what-is-devoxxgenie',
        title: 'Qu’est-ce que DevoxxGenie ?',
        content: [
          '**Le README de [devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin) le présente comme un assistant de code LLM entièrement écrit en Java pour IntelliJ IDEA.** Il propose le chat sur le code, la complétion en ligne, un agent qui lit et modifie les fichiers du projet, des serveurs MCP et des listes de tâches pilotées par spécifications.',
          'Par défaut, les outils d’écriture intégrés affichent un diff et attendent l’approbation, selon la [documentation de l’agent](https://genie.devoxx.com/docs/features/agent-mode). On peut assouplir cela et ajouter une liste noire de commandes.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir DevoxxGenie',
        content: [
          '**L’installation se fait depuis l’IDE ; le site officiel est [genie.devoxx.com](https://genie.devoxx.com).**',
        ],
        columns: [
          'Élément',
          'Détails',
        ],
        rows: [
          {
            'Élément': 'Site web',
            Détails: '[genie.devoxx.com](https://genie.devoxx.com)',
          },
          {
            'Élément': 'Marketplace',
            Détails: 'Settings, Plugins, Marketplace, rechercher DevoxxGenie',
          },
          {
            'Élément': 'Manuel',
            Détails: 'ZIP des [versions](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0), puis Install Plugin from Disk',
          },
          {
            'Élément': 'Code source',
            Détails: '[devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin)',
          },
          {
            'Élément': 'Prix',
            Détails: 'Gratuit sous licence MIT ; les fournisseurs cloud facturent à part',
          },
        ],
        note: 'Redémarrez IntelliJ IDEA après l’installation.',
      },
      localModels: {
        id: 'local-models',
        title: 'Modèles locaux avec DevoxxGenie',
        content: [
          '**Pour un usage local, lancez Ollama ou LM Studio et choisissez-le comme fournisseur.** La [page des fournisseurs locaux](https://genie.devoxx.com/docs/llm-providers/local-models) donne http://localhost:11434 comme adresse par défaut d’Ollama et http://localhost:1234/v1 pour LM Studio.',
          'La [complétion en ligne](https://genie.devoxx.com/docs/features/inline-completion) fonctionne uniquement avec Ollama ou LM Studio et requiert un modèle fill-in-the-middle ; la documentation cite starcoder2:3b comme option légère et qwen2.5-coder:7b pour une meilleure qualité.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions citées par les sources',
        content: [
          '**Les éléments suivants viennent de la documentation du projet ; rien n’a été testé.**',
        ],
        items: [
          'Mode agent avec outils de fichiers, recherche, navigation dans le code, terminal et tests.',
          'Complétion en ligne sous forme de texte fantôme.',
          'Prise en charge de MCP et fichiers SKILL.md portables.',
          'Recherche dans votre projet et analyses de sécurité avec Gitleaks, OpenGrep et Trivy.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Autorisations et flux de données',
        content: '**Avec un fournisseur local, les requêtes vont à l’adresse configurée ; avec un fournisseur cloud, les requêtes et le code joint lui sont envoyés.** Selon la [page confidentialité](https://genie.devoxx.com/docs/configuration/privacy-and-analytics), aucune statistique d’usage n’est envoyée avant que vous ayez pris acte d’un avis de consentement ; elle ne contient ni requêtes ni fichiers source et se désactive dans Settings, Tools, DevoxxGenie, Analytics. La journalisation de débogage des requêtes brutes, elle, enregistre le texte des conversations.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui, et pour qui non',
        items: [
          '**Adapté :** aux développeurs IntelliJ qui veulent un assistant gratuit avec un modèle local.',
          '**Adapté :** à ceux qui veulent approuver chaque modification de fichier.',
          '**Peu adapté :** aux anciens builds de l’IDE, ou à qui veut lancer les préréglages CLI tels quels sur du code sensible.',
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
            Outil: '[Cline](/fr/power-local-llm/cline-review)',
            Différence: 'Un agent de code pour VS Code et JetBrains qui se connecte aussi à des modèles locaux.',
          },
          {
            Outil: '[Kilo Code](/fr/power-local-llm/kilo-code-review)',
            Différence: 'Un assistant agentique pour VS Code, JetBrains et le terminal.',
          },
          {
            Outil: '[Twinny](/fr/power-local-llm/twinny-review)',
            Différence: 'Une extension VS Code centrée sur la complétion et le chat avec des modèles locaux.',
          },
        ],
        note: 'Les fonctions évoluent ; vérifiez chaque projet. Aucun n’a été testé face à DevoxxGenie.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Peut-on utiliser DevoxxGenie avec des modèles locaux seulement ?',
            a: 'Oui d’après la documentation : le chat fonctionne avec les fournisseurs locaux et la complétion en ligne exige Ollama ou LM Studio. La recherche web facultative et les runners externes utilisent toujours d’autres services.',
          },
          {
            q: 'Des données d’usage sont-elles envoyées ?',
            a: 'Seulement après que vous avez pris acte de l’avis de consentement et laissé les statistiques activées ; la page confidentialité en détaille le contenu.',
          },
          {
            q: 'Est-ce gratuit ?',
            a: 'Le plugin est open source sous licence MIT. Les fournisseurs cloud facturent à part.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'DevoxxGenie mérite un coup d’œil si vous travaillez dans IntelliJ IDEA et voulez chat, complétion et agent avec un modèle local. Gardez l’approbation des écritures et lisez les arguments préréglés avant d’ajouter un runner CLI.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin) — README, code source et journal des modifications, consultés le 25 décembre 2026.',
          '[Runners CLI](https://genie.devoxx.com/docs/features/cli-runners) — arguments préréglés.',
          '[Mode agent](https://genie.devoxx.com/docs/features/agent-mode) — règles d’approbation.',
          '[Confidentialité et statistiques](https://genie.devoxx.com/docs/configuration/privacy-and-analytics) — flux de données.',
          '[Version 1.20.0](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0) — 1er décembre 2026.',
          '[genie.devoxx.com](https://genie.devoxx.com) — site officiel.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Cline](/fr/power-local-llm/cline-review) — Un agent de code pour VS Code et JetBrains qui se connecte aussi à des modèles locaux.',
          '[Kilo Code](/fr/power-local-llm/kilo-code-review) — Un assistant agentique pour VS Code, JetBrains et le terminal.',
          '[Twinny](/fr/power-local-llm/twinny-review) — Une extension VS Code centrée sur la complétion et le chat avec des modèles locaux.',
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
    title: 'DevoxxGenie: sus runners de CLI omiten los permisos',
    seoTitle: 'DevoxxGenie: sus runners de CLI omiten los permisos',
    intro: 'DevoxxGenie es un plugin gratuito de asistencia de código con licencia MIT para IntelliJ IDEA que puede usar un modelo ejecutado en su propio equipo. Este análisis se basa en la documentación oficial de [genie.devoxx.com](https://genie.devoxx.com), el repositorio [devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin) y sus versiones, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado DevoxxGenie.',
    metaDescription: 'DevoxxGenie lleva la IA local a IntelliJ con Ollama o LM Studio. Sus ajustes de CLI omiten las confirmaciones: qué conviene revisar antes de usarlo.',
    twitterDescription: 'Análisis de DevoxxGenie: modelo local en IntelliJ, qué pide el agente antes de escribir y en qué difieren los runners de CLI.',
    audience: 'Desarrolladores de Java e IntelliJ que quieren chat, autocompletado y agente en el IDE con un modelo en su equipo.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DevoxxGenie review',
    targetKeywords: [
      'devoxxgenie',
      'devoxxgenie análisis',
      'devoxx genie intellij',
      'plugin intellij llm local',
      'intellij ollama plugin',
      'devoxxgenie ollama',
      'devoxxgenie modo agente',
    ],
    current_models_mentioned: [
      'starcoder2:3b',
      'qwen2.5-coder:7b',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**DevoxxGenie conecta IntelliJ IDEA con un servidor de modelos local como Ollama o LM Studio, y también con proveedores en la nube.** **Su agente integrado pregunta antes de escribir de forma predeterminada, pero los runners de CLI opcionales siguen sus propios ajustes permisivos.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede DevoxxGenie escribir archivos sin preguntar?',
        answer: 'El agente integrado pregunta antes de escribir de forma predeterminada. Los [runners de CLI](https://genie.devoxx.com/docs/features/cli-runners) opcionales son distintos: el ajuste de Claude Code incluye --dangerously-skip-permissions y sus cambios no pasan por las herramientas de escritura integradas.',
        bullets: [
          'El modo agente está desactivado en los valores predeterminados del código.',
          'Las herramientas integradas de escritura y terminal requieren aprobación de forma predeterminada.',
          'Los argumentos de los runners de CLI se pueden cambiar en los ajustes.',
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
        label: 'Antes de instalar DevoxxGenie',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es DevoxxGenie?',
        anchor: 'what-is-devoxxgenie',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Modelos locales con DevoxxGenie',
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
            text: 'DevoxxGenie es un plugin de código abierto que añade a IntelliJ IDEA chat, autocompletado en línea y un agente, con modelos locales o en la nube.',
          },
          {
            type: 'plain-terms',
            text: 'Lo instala desde JetBrains Marketplace, lo apunta a Ollama o LM Studio y pregunta sobre su código dentro del IDE.',
          },
        ],
        items: [
          'Versión actual: [1.20.0](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0), publicada el 1 de diciembre de 2026.',
          'Licencia: MIT; el plugin es gratuito.',
          'Requiere IntelliJ IDEA 2025.3.3 o posterior y JDK 17 o posterior, según la [guía de instalación](https://genie.devoxx.com/docs/getting-started/installation).',
          'Entre los proveedores locales citados están Ollama, LM Studio, llama.cpp, Jan, GPT4All y servidores compatibles con OpenAI.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la documentación oficial y el repositorio; sin prueba práctica de PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar DevoxxGenie',
        content: '**Revise estos puntos antes de activar las funciones de agente.**',
        items: [
          'Versión del IDE: no se admiten builds anteriores a 2025.3.3.',
          'Runners de CLI: los ajustes pasan --dangerously-skip-permissions a Claude Code, --allow-all a Copilot, --full-auto a Codex y --yolo a Kimi; cambie los argumentos si no los quiere.',
          'Local no significa sin conexión: la [página de privacidad](https://genie.devoxx.com/docs/configuration/privacy-and-analytics) indica que la búsqueda web, los servidores MCP remotos y los runners externos pueden contactar con otros servicios sea cual sea el modelo de chat.',
          'Aviso abierto: la [issue #1486](https://github.com/devoxx/DevoxxGenieIDEAPlugin/issues/1486) describe que el chat con Ollama agota el tiempo a los 300 segundos aproximadamente aunque se configuró uno mayor.',
          'Lo que añade esta página: las opciones de los runners junto a las reglas de aprobación integradas.',
        ],
      },
      overview: {
        id: 'what-is-devoxxgenie',
        title: '¿Qué es DevoxxGenie?',
        content: [
          '**El README de [devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin) lo describe como un asistente de código LLM escrito íntegramente en Java para IntelliJ IDEA.** Ofrece chat sobre el código, autocompletado en línea, un agente que lee y edita archivos del proyecto, servidores MCP y listas de tareas guiadas por especificaciones.',
          'De forma predeterminada, las herramientas de escritura integradas muestran un diff y esperan aprobación, según la [documentación del agente](https://genie.devoxx.com/docs/features/agent-mode). Puede relajarlo y añadir una lista negra de comandos.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Se instala desde el propio IDE; el sitio oficial es [genie.devoxx.com](https://genie.devoxx.com).**',
        ],
        columns: [
          'Elemento',
          'Detalles',
        ],
        rows: [
          {
            Elemento: 'Sitio web',
            Detalles: '[genie.devoxx.com](https://genie.devoxx.com)',
          },
          {
            Elemento: 'Marketplace',
            Detalles: 'Settings, Plugins, Marketplace, buscar DevoxxGenie',
          },
          {
            Elemento: 'Manual',
            Detalles: 'ZIP de las [versiones](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0) y luego Install Plugin from Disk',
          },
          {
            Elemento: 'Código fuente',
            Detalles: '[devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin)',
          },
          {
            Elemento: 'Precio',
            Detalles: 'Gratis con licencia MIT; los proveedores en la nube cobran aparte',
          },
        ],
        note: 'Reinicie IntelliJ IDEA después de instalarlo.',
      },
      localModels: {
        id: 'local-models',
        title: 'Modelos locales con DevoxxGenie',
        content: [
          '**Para un uso local, arranque Ollama o LM Studio y selecciónelo como proveedor.** La [página de proveedores locales](https://genie.devoxx.com/docs/llm-providers/local-models) indica http://localhost:11434 como dirección predeterminada de Ollama y http://localhost:1234/v1 para LM Studio.',
          'El [autocompletado en línea](https://genie.devoxx.com/docs/features/inline-completion) solo funciona con Ollama o LM Studio y necesita un modelo fill-in-the-middle; la documentación cita starcoder2:3b como opción ligera y qwen2.5-coder:7b para más calidad.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones según las fuentes',
        content: [
          '**Lo siguiente procede de la documentación del proyecto; no se ha probado nada.**',
        ],
        items: [
          'Modo agente con herramientas de archivos, búsqueda, navegación de código, terminal y pruebas.',
          'Autocompletado en línea como texto fantasma.',
          'Compatibilidad con MCP y archivos SKILL.md portables.',
          'Recuperación sobre su proyecto y análisis de seguridad con Gitleaks, OpenGrep y Trivy.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Permisos y flujo de datos',
        content: '**Con un proveedor local, las peticiones van a la dirección configurada; con uno en la nube, las peticiones y el código incluido van a ese proveedor.** Según la [página de privacidad](https://genie.devoxx.com/docs/configuration/privacy-and-analytics), la analítica de uso no se envía hasta que confirme un aviso de consentimiento, no contiene peticiones ni archivos fuente y se desactiva en Settings, Tools, DevoxxGenie, Analytics. El registro de depuración de peticiones sin procesar sí guarda el texto de las conversaciones.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es y para quién no',
        items: [
          '**Encaja bien:** desarrolladores de IntelliJ que quieren un asistente gratuito con modelo local.',
          '**Encaja bien:** quienes quieren aprobar cada cambio de archivo.',
          '**No encaja:** usuarios de builds antiguos del IDE o quien quiera usar los ajustes de CLI sin cambios sobre código sensible.',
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
            Herramienta: '[Cline](/es/power-local-llm/cline-review)',
            'En qué se diferencia': 'Un agente de código para VS Code y JetBrains que también se conecta a modelos locales.',
          },
          {
            Herramienta: '[Kilo Code](/es/power-local-llm/kilo-code-review)',
            'En qué se diferencia': 'Un asistente agéntico para VS Code, JetBrains y la terminal.',
          },
          {
            Herramienta: '[Twinny](/es/power-local-llm/twinny-review)',
            'En qué se diferencia': 'Una extensión de VS Code centrada en autocompletado y chat con modelos locales.',
          },
        ],
        note: 'Las funciones cambian; revise cada proyecto. Ninguno se probó frente a DevoxxGenie.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puedo usar DevoxxGenie solo con modelos locales?',
            a: 'Sí, según la documentación: el chat funciona con proveedores locales y el autocompletado en línea requiere Ollama o LM Studio. La búsqueda web opcional y los runners externos siguen usando otros servicios.',
          },
          {
            q: '¿Envía datos de uso?',
            a: 'Solo después de que confirme el aviso de consentimiento y deje la analítica activada; la página de privacidad detalla el contenido.',
          },
          {
            q: '¿Es gratis?',
            a: 'El plugin es de código abierto con licencia MIT. Los proveedores en la nube cobran aparte.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'DevoxxGenie merece una mirada si trabaja en IntelliJ IDEA y quiere chat, autocompletado y agente con un modelo local. Mantenga la aprobación de escritura y lea los argumentos predefinidos antes de añadir un runner de CLI.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin) — README, código fuente y registro de cambios, leídos el 25 de diciembre de 2026.',
          '[Runners de CLI](https://genie.devoxx.com/docs/features/cli-runners) — argumentos predefinidos.',
          '[Modo agente](https://genie.devoxx.com/docs/features/agent-mode) — reglas de aprobación.',
          '[Privacidad y analítica](https://genie.devoxx.com/docs/configuration/privacy-and-analytics) — flujo de datos.',
          '[Versión 1.20.0](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0) — 1 de diciembre de 2026.',
          '[genie.devoxx.com](https://genie.devoxx.com) — sitio oficial.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Cline](/es/power-local-llm/cline-review) — Un agente de código para VS Code y JetBrains que también se conecta a modelos locales.',
          '[Kilo Code](/es/power-local-llm/kilo-code-review) — Un asistente agéntico para VS Code, JetBrains y la terminal.',
          '[Twinny](/es/power-local-llm/twinny-review) — Una extensión de VS Code centrada en autocompletado y chat con modelos locales.',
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
    title: 'DevoxxGenie: os runners de CLI ignoram permissões',
    seoTitle: 'DevoxxGenie: os runners de CLI ignoram permissões',
    intro: 'O DevoxxGenie é um plugin gratuito de assistência de código, com licença MIT, para o IntelliJ IDEA, que pode usar um modelo rodando no seu próprio computador. Esta análise se baseia na documentação oficial em [genie.devoxx.com](https://genie.devoxx.com), no repositório [devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin) e nas versões publicadas, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o DevoxxGenie.',
    metaDescription: 'O DevoxxGenie leva IA local ao IntelliJ com Ollama ou LM Studio. Os padrões de CLI ignoram confirmações: veja o que conferir antes de usar o plugin.',
    twitterDescription: 'Análise do DevoxxGenie: modelo local no IntelliJ, o que o agente pede antes de gravar e no que os runners de CLI diferem.',
    audience: 'Desenvolvedores Java e IntelliJ que querem chat, autocompletar e agente na IDE com um modelo na própria máquina.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DevoxxGenie review',
    targetKeywords: [
      'devoxxgenie',
      'devoxxgenie análise',
      'devoxx genie intellij',
      'plugin intellij llm local',
      'intellij ollama plugin',
      'devoxxgenie ollama',
      'devoxxgenie modo agente',
    ],
    current_models_mentioned: [
      'starcoder2:3b',
      'qwen2.5-coder:7b',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**O DevoxxGenie conecta o IntelliJ IDEA a um servidor de modelos local como Ollama ou LM Studio, e também a provedores em nuvem.** **O agente integrado pergunta antes de gravar por padrão, mas os runners de CLI opcionais seguem padrões próprios e permissivos.**',
    quickAnswerTop: {
      pt: {
        question: 'O DevoxxGenie pode gravar arquivos sem perguntar?',
        answer: 'O agente integrado pergunta antes de gravar por padrão. Os [runners de CLI](https://genie.devoxx.com/docs/features/cli-runners) opcionais são diferentes: o padrão do Claude Code inclui --dangerously-skip-permissions e as alterações deles não passam pelas ferramentas de gravação integradas.',
        bullets: [
          'O modo agente vem desligado nos padrões do código.',
          'Ferramentas integradas de gravação e terminal exigem aprovação por padrão.',
          'Os argumentos dos runners de CLI podem ser alterados nas configurações.',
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
        label: 'Antes de instalar o DevoxxGenie',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o DevoxxGenie?',
        anchor: 'what-is-devoxxgenie',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Modelos locais com o DevoxxGenie',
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
            text: 'O DevoxxGenie é um plugin de código aberto que adiciona ao IntelliJ IDEA chat, autocompletar em linha e um agente, com modelos locais ou em nuvem.',
          },
          {
            type: 'plain-terms',
            text: 'Você o instala pelo JetBrains Marketplace, aponta para Ollama ou LM Studio e pergunta sobre o seu código dentro da IDE.',
          },
        ],
        items: [
          'Versão atual: [1.20.0](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0), publicada em 1º de dezembro de 2026.',
          'Licença: MIT; o plugin é gratuito.',
          'Exige IntelliJ IDEA 2025.3.3 ou mais recente e JDK 17 ou mais recente, segundo o [guia de instalação](https://genie.devoxx.com/docs/getting-started/installation).',
          'Entre os provedores locais citados estão Ollama, LM Studio, llama.cpp, Jan, GPT4All e servidores compatíveis com OpenAI.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base na documentação oficial e no repositório; sem teste prático da PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o DevoxxGenie',
        content: '**Confira estes pontos antes de ativar os recursos de agente.**',
        items: [
          'Versão da IDE: builds anteriores a 2025.3.3 não são compatíveis.',
          'Runners de CLI: os padrões passam --dangerously-skip-permissions ao Claude Code, --allow-all ao Copilot, --full-auto ao Codex e --yolo ao Kimi; altere os argumentos se não quiser isso.',
          'Local não é offline: a [página de privacidade](https://genie.devoxx.com/docs/configuration/privacy-and-analytics) diz que a busca na web, servidores MCP remotos e runners externos podem contatar outros serviços, seja qual for o modelo de chat.',
          'Relato em aberto: a [issue #1486](https://github.com/devoxx/DevoxxGenieIDEAPlugin/issues/1486) descreve o chat com Ollama expirando após cerca de 300 segundos, mesmo com um prazo maior configurado.',
          'O que esta página acrescenta: as opções dos runners ao lado das regras de aprovação integradas.',
        ],
      },
      overview: {
        id: 'what-is-devoxxgenie',
        title: 'O que é o DevoxxGenie?',
        content: [
          '**O README do [devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin) o descreve como um assistente de código com LLM escrito totalmente em Java para o IntelliJ IDEA.** Oferece chat sobre o código, autocompletar em linha, um agente que lê e edita arquivos do projeto, servidores MCP e listas de tarefas guiadas por especificações.',
          'Por padrão, as ferramentas de gravação integradas mostram um diff e esperam aprovação, segundo a [documentação do agente](https://genie.devoxx.com/docs/features/agent-mode). É possível afrouxar isso e adicionar uma lista de comandos bloqueados.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**A instalação é feita pela própria IDE; o site oficial é [genie.devoxx.com](https://genie.devoxx.com).**',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Site',
            Detalhes: '[genie.devoxx.com](https://genie.devoxx.com)',
          },
          {
            Item: 'Marketplace',
            Detalhes: 'Settings, Plugins, Marketplace, buscar DevoxxGenie',
          },
          {
            Item: 'Manual',
            Detalhes: 'ZIP das [versões](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0) e depois Install Plugin from Disk',
          },
          {
            Item: 'Código-fonte',
            Detalhes: '[devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin)',
          },
          {
            Item: 'Preço',
            Detalhes: 'Gratuito sob licença MIT; provedores em nuvem cobram à parte',
          },
        ],
        note: 'Reinicie o IntelliJ IDEA após instalar.',
      },
      localModels: {
        id: 'local-models',
        title: 'Modelos locais com o DevoxxGenie',
        content: [
          '**Para uso local, inicie o Ollama ou o LM Studio e selecione-o como provedor.** A [página de provedores locais](https://genie.devoxx.com/docs/llm-providers/local-models) indica http://localhost:11434 como padrão do Ollama e http://localhost:1234/v1 para o LM Studio.',
          'O [autocompletar em linha](https://genie.devoxx.com/docs/features/inline-completion) funciona apenas com Ollama ou LM Studio e precisa de um modelo fill-in-the-middle; a documentação cita starcoder2:3b como opção leve e qwen2.5-coder:7b para mais qualidade.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'Recursos citados pelas fontes',
        content: [
          '**O que segue vem da documentação do projeto; nada foi testado.**',
        ],
        items: [
          'Modo agente com ferramentas de arquivos, busca, navegação no código, terminal e testes.',
          'Autocompletar em linha como texto fantasma.',
          'Suporte a MCP e arquivos SKILL.md portáteis.',
          'Recuperação sobre o seu projeto e varreduras de segurança com Gitleaks, OpenGrep e Trivy.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Permissões e fluxo de dados',
        content: '**Com um provedor local, os prompts vão para o endereço configurado; com um provedor em nuvem, prompts e código incluído vão para ele.** Segundo a [página de privacidade](https://genie.devoxx.com/docs/configuration/privacy-and-analytics), a análise de uso só é enviada depois que você reconhece um aviso de consentimento, não contém prompts nem arquivos-fonte e pode ser desligada em Settings, Tools, DevoxxGenie, Analytics. Já o log de depuração das requisições brutas registra o texto das conversas.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve e para quem não',
        items: [
          '**Boa opção:** desenvolvedores IntelliJ que querem um assistente gratuito com modelo local.',
          '**Boa opção:** quem quer aprovar cada alteração de arquivo.',
          '**Não indicado:** quem usa builds antigos da IDE ou quer rodar os padrões de CLI sem mudanças em código sensível.',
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
            Ferramenta: '[Cline](/pt/power-local-llm/cline-review)',
            'No que difere': 'Um agente de código para VS Code e JetBrains que também se conecta a modelos locais.',
          },
          {
            Ferramenta: '[Kilo Code](/pt/power-local-llm/kilo-code-review)',
            'No que difere': 'Um assistente agêntico para VS Code, JetBrains e terminal.',
          },
          {
            Ferramenta: '[Twinny](/pt/power-local-llm/twinny-review)',
            'No que difere': 'Uma extensão do VS Code focada em autocompletar e chat com modelos locais.',
          },
        ],
        note: 'Os recursos mudam; confira cada projeto. Nenhum foi testado contra o DevoxxGenie.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Posso usar o DevoxxGenie só com modelos locais?',
            a: 'Sim, segundo a documentação: o chat funciona com provedores locais e o autocompletar em linha exige Ollama ou LM Studio. A busca na web opcional e os runners externos continuam usando outros serviços.',
          },
          {
            q: 'Ele envia dados de uso?',
            a: 'Somente depois que você reconhece o aviso de consentimento e mantém a análise ligada; a página de privacidade lista o conteúdo.',
          },
          {
            q: 'É gratuito?',
            a: 'O plugin é de código aberto sob licença MIT. Provedores em nuvem cobram à parte.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O DevoxxGenie vale a avaliação se você trabalha no IntelliJ IDEA e quer chat, autocompletar e agente com um modelo local. Mantenha a aprovação de gravação e leia os argumentos padrão antes de adicionar um runner de CLI.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin) — README, código-fonte e histórico de mudanças, lidos em 25 de dezembro de 2026.',
          '[Runners de CLI](https://genie.devoxx.com/docs/features/cli-runners) — argumentos padrão.',
          '[Modo agente](https://genie.devoxx.com/docs/features/agent-mode) — regras de aprovação.',
          '[Privacidade e análise](https://genie.devoxx.com/docs/configuration/privacy-and-analytics) — fluxo de dados.',
          '[Versão 1.20.0](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0) — 1º de dezembro de 2026.',
          '[genie.devoxx.com](https://genie.devoxx.com) — site oficial.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Cline](/pt/power-local-llm/cline-review) — Um agente de código para VS Code e JetBrains que também se conecta a modelos locais.',
          '[Kilo Code](/pt/power-local-llm/kilo-code-review) — Um assistente agêntico para VS Code, JetBrains e terminal.',
          '[Twinny](/pt/power-local-llm/twinny-review) — Uma extensão do VS Code focada em autocompletar e chat com modelos locais.',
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
    title: 'DevoxxGenieのCLIランナーは権限確認を省略',
    seoTitle: 'DevoxxGenieのCLIランナーは権限確認を省略',
    intro: 'DevoxxGenieはIntelliJ IDEA向けの無料のコーディング支援プラグインで、MITライセンスです。自分のコンピューター上で動くモデルを利用できます。このレビューは2026年12月25日に確認した公式ドキュメント[genie.devoxx.com](https://genie.devoxx.com)、リポジトリ[devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin)、リリース情報に基づきます。PromptQuorumはDevoxxGenieをインストールもテストもしていません。',
    metaDescription: 'DevoxxGenieはOllamaやLM StudioでIntelliJにローカルAIを追加するプラグインです。CLIランナーの既定引数は権限確認を省くため、導入前の確認点をまとめます。',
    twitterDescription: 'DevoxxGenieの要点。IntelliJでのローカルモデル利用、エージェントの書き込み前確認、CLIランナーとの違い。',
    audience: '手元のモデルを使い、IDE内でチャット、補完、エージェントを利用したいJavaおよびIntelliJの開発者。',
    readTime: '約6分',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DevoxxGenie review',
    targetKeywords: [
      'devoxxgenie',
      'devoxxgenie レビュー',
      'devoxx genie intellij',
      'intellij ローカルLLM プラグイン',
      'intellij ollama',
      'devoxxgenie ollama',
      'devoxxgenie エージェント',
    ],
    current_models_mentioned: [
      'starcoder2:3b',
      'qwen2.5-coder:7b',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**DevoxxGenieはIntelliJ IDEAをOllamaやLM Studioなどのローカルモデルサーバーにも、クラウド事業者にも接続します。** **内蔵エージェントは既定で書き込み前に確認しますが、任意のCLIランナーは独自の寛容な既定引数で動きます。**',
    quickAnswerTop: {
      ja: {
        question: 'DevoxxGenieは確認なしでファイルを書き込みますか',
        answer: '内蔵エージェントは既定で書き込み前に確認します。任意の[CLIランナー](https://genie.devoxx.com/docs/features/cli-runners)は異なり、Claude Codeの既定引数には--dangerously-skip-permissionsが含まれ、その編集は内蔵の書き込みツールを経由しません。',
        bullets: [
          'ソースの既定値ではエージェントモードはオフです。',
          '内蔵の書き込みとターミナルのツールは既定で承認が必要です。',
          'CLIランナーの引数は設定で変更できます。',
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
        label: 'DevoxxGenieをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'DevoxxGenieとは',
        anchor: 'what-is-devoxxgenie',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'DevoxxGenieでローカルモデルを使う',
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
            text: 'DevoxxGenieは、ローカルまたはクラウドのモデルでIntelliJ IDEAにチャット、インライン補完、エージェントを追加するオープンソースのプラグインです。',
          },
          {
            type: 'plain-terms',
            text: 'JetBrains Marketplaceから導入し、OllamaかLM Studioに接続して、IDE内でコードについて質問します。',
          },
        ],
        items: [
          '現行版は[1.20.0](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0)で、2026年12月1日に公開されました。',
          'ライセンスはMITで、プラグインは無料です。',
          '[インストールガイド](https://genie.devoxx.com/docs/getting-started/installation)によると、IntelliJ IDEA 2025.3.3以降とJDK 17以降が必要です。',
          'ローカルの接続先にはOllama、LM Studio、llama.cpp、Jan、GPT4All、OpenAI互換サーバーなどが挙げられています。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公式ドキュメントとリポジトリに基づく内容で、PromptQuorumによる実機テストはありません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'DevoxxGenieをインストールする前に',
        content: '**エージェント機能を有効にする前に次の点を確認してください。**',
        items: [
          'IDEの版：2025.3.3より古いビルドは対象外です。',
          'CLIランナー：既定ではClaude Codeに--dangerously-skip-permissions、Copilotに--allow-all、Codexに--full-auto、Kimiに--yoloを渡します。不要なら引数を変更してください。',
          'ローカルはオフラインと同じではありません。[プライバシーのページ](https://genie.devoxx.com/docs/configuration/privacy-and-analytics)によると、ウェブ検索、リモートMCPサーバー、外部ランナーはチャットモデルに関係なく他のサービスに接続することがあります。',
          '未解決の報告：[issue #1486](https://github.com/devoxx/DevoxxGenieIDEAPlugin/issues/1486)は、より長い時間を設定してもOllama利用時に約300秒でチャットがタイムアウトすると述べています。',
          'このページの追加点：ランナーの引数と内蔵の承認ルールを並べて示します。',
        ],
      },
      overview: {
        id: 'what-is-devoxxgenie',
        title: 'DevoxxGenieとは',
        content: [
          '**[devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin)のREADMEは、IntelliJ IDEA向けの完全にJavaで書かれたLLMコードアシスタントと説明しています。** コードに関するチャット、インライン補完、プロジェクトのファイルを読み書きするエージェント、MCPサーバー、仕様駆動のタスク一覧を備えます。',
          '[エージェントのドキュメント](https://genie.devoxx.com/docs/features/agent-mode)によると、内蔵の書き込みツールは既定で差分を表示して承認を待ちます。この設定は緩めることも、コマンドの禁止リストを加えることもできます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**IDE内からインストールします。公式サイトは[genie.devoxx.com](https://genie.devoxx.com)です。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': 'ウェブサイト',
            '内容': '[genie.devoxx.com](https://genie.devoxx.com)',
          },
          {
            '項目': 'Marketplace',
            '内容': 'Settings、Plugins、MarketplaceでDevoxxGenieを検索',
          },
          {
            '項目': '手動',
            '内容': '[リリース](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0)のZIPをInstall Plugin from Diskで指定',
          },
          {
            '項目': 'ソース',
            '内容': '[devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin)',
          },
          {
            '項目': '料金',
            '内容': 'MITライセンスで無料。クラウド事業者の料金は別',
          },
        ],
        note: 'インストール後にIntelliJ IDEAを再起動してください。',
      },
      localModels: {
        id: 'local-models',
        title: 'DevoxxGenieでローカルモデルを使う',
        content: [
          '**ローカルで使うには、OllamaかLM Studioを起動して接続先に選びます。** [ローカル接続先のページ](https://genie.devoxx.com/docs/llm-providers/local-models)では、Ollamaの既定はhttp://localhost:11434、LM Studioはhttp://localhost:1234/v1です。',
          '[インライン補完](https://genie.devoxx.com/docs/features/inline-completion)はOllamaかLM Studioのみで動き、fill-in-the-middle対応モデルが必要です。ドキュメントは軽量な選択肢にstarcoder2:3b、品質重視にqwen2.5-coder:7bを挙げています。',
        ],
      },
      features: {
        id: 'key-features',
        title: '情報源に記載された機能',
        content: [
          '**以下はプロジェクトのドキュメントに記載された内容で、動作は確認していません。**',
        ],
        items: [
          'ファイル、検索、コード移動、ターミナル、テストのツールを持つエージェントモード。',
          'ゴーストテキストで表示するインライン補完。',
          'MCP対応と持ち運べるSKILL.mdファイル。',
          'プロジェクトの検索とGitleaks、OpenGrep、Trivyによるセキュリティ検査。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '権限とデータの流れ',
        content: '**ローカルの接続先ではプロンプトは設定したアドレスに送られ、クラウドではプロンプトと含めたコードがその事業者に送られます。** [プライバシーのページ](https://genie.devoxx.com/docs/configuration/privacy-and-analytics)によると、利用分析は同意通知を確認するまで送信されず、プロンプトやソースファイルを含まず、Settings、Tools、DevoxxGenie、Analyticsで無効にできます。生のリクエストのデバッグ記録には会話の本文が残ります。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人と向いていない人',
        items: [
          '**向いている人：** ローカルモデルで使える無料の支援ツールを求めるIntelliJ開発者。',
          '**向いている人：** ファイル変更を一つずつ承認したい人。',
          '**向いていない人：** 古いIDEビルドの利用者や、機密コードでCLIの既定引数をそのまま使いたい人。',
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
            'ツール': '[Cline](/ja/power-local-llm/cline-review)',
            '違い': 'VS CodeとJetBrains向けのコーディングエージェントで、ローカルモデルにも接続できます。',
          },
          {
            'ツール': '[Kilo Code](/ja/power-local-llm/kilo-code-review)',
            '違い': 'VS Code、JetBrains、ターミナル向けのエージェント型アシスタントです。',
          },
          {
            'ツール': '[Twinny](/ja/power-local-llm/twinny-review)',
            '違い': 'ローカルモデルでの補完とチャットに重点を置くVS Code拡張です。',
          },
        ],
        note: '機能は変わるため各プロジェクトを確認してください。DevoxxGenieとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ローカルモデルだけで使えますか。',
            a: 'ドキュメントによれば可能です。チャットはローカル接続先で動き、インライン補完はOllamaかLM Studioが必要です。任意のウェブ検索や外部ランナーは別のサービスを使います。',
          },
          {
            q: '利用データは送信されますか。',
            a: '同意通知を確認し、分析を有効のままにした場合のみです。内容はプライバシーのページに列挙されています。',
          },
          {
            q: '無料ですか。',
            a: 'プラグインはMITライセンスのオープンソースです。クラウド事業者の料金は別です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'IntelliJ IDEAで作業し、ローカルモデルでチャット、補完、エージェントを使いたいなら検討する価値があります。書き込み承認はオンのままにし、CLIランナーを追加する前に既定の引数を読んでください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin) — README、ソース、変更履歴。2026年12月25日確認。',
          '[CLIランナー](https://genie.devoxx.com/docs/features/cli-runners) — 既定の引数。',
          '[エージェントモード](https://genie.devoxx.com/docs/features/agent-mode) — 承認ルール。',
          '[プライバシーと分析](https://genie.devoxx.com/docs/configuration/privacy-and-analytics) — データの流れ。',
          '[リリース1.20.0](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0) — 2026年12月1日。',
          '[genie.devoxx.com](https://genie.devoxx.com) — 公式サイト。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Cline](/ja/power-local-llm/cline-review) — VS CodeとJetBrains向けのコーディングエージェントで、ローカルモデルにも接続できます。',
          '[Kilo Code](/ja/power-local-llm/kilo-code-review) — VS Code、JetBrains、ターミナル向けのエージェント型アシスタントです。',
          '[Twinny](/ja/power-local-llm/twinny-review) — ローカルモデルでの補完とチャットに重点を置くVS Code拡張です。',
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
    title: 'DevoxxGenie 的 CLI 运行器默认跳过权限确认',
    seoTitle: 'DevoxxGenie 的 CLI 运行器默认跳过权限确认',
    intro: 'DevoxxGenie 是一款面向 IntelliJ IDEA 的免费编程辅助插件，采用 MIT 许可证，可使用在你自己电脑上运行的模型。本文依据 2026 年 12 月 25 日查阅的官方文档 [genie.devoxx.com](https://genie.devoxx.com)、代码仓库 [devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin) 及其发布记录。PromptQuorum 未安装也未测试过 DevoxxGenie。',
    metaDescription: 'DevoxxGenie 通过 Ollama 或 LM Studio 为 IntelliJ 带来本地 AI。它的 CLI 运行器预设参数会跳过权限确认，本文说明使用前应检查哪些设置与数据流向。',
    twitterDescription: 'DevoxxGenie 简评：在 IntelliJ 中使用本地模型，代理写入前会确认什么，CLI 运行器有何不同。',
    audience: '希望在 IDE 中用本机模型进行对话、补全和代理操作的 Java 与 IntelliJ 开发者。',
    readTime: '约 6 分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DevoxxGenie review',
    targetKeywords: [
      'devoxxgenie',
      'devoxxgenie 评测',
      'devoxx genie intellij',
      'intellij 本地 LLM 插件',
      'intellij ollama 插件',
      'devoxxgenie ollama',
      'devoxxgenie 代理模式',
    ],
    current_models_mentioned: [
      'starcoder2:3b',
      'qwen2.5-coder:7b',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**DevoxxGenie 把 IntelliJ IDEA 连接到 Ollama 或 LM Studio 等本地模型服务，也可连接云端服务商。** **内置代理默认在写入前请求批准，而可选的 CLI 运行器按自己较宽松的预设参数运行。**',
    quickAnswerTop: {
      zh: {
        question: 'DevoxxGenie 会不经询问就写文件吗？',
        answer: '内置代理默认在写入前请求批准。可选的 [CLI 运行器](https://genie.devoxx.com/docs/features/cli-runners) 则不同：Claude Code 预设包含 --dangerously-skip-permissions，其改动不经过内置写入工具。',
        bullets: [
          '按源码默认值，代理模式是关闭的。',
          '内置写入和终端工具默认需要批准。',
          'CLI 运行器的参数可在设置中修改。',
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
        label: '安装 DevoxxGenie 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'DevoxxGenie 是什么？',
        anchor: 'what-is-devoxxgenie',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '用 DevoxxGenie 运行本地模型',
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
            text: 'DevoxxGenie 是一款开源插件，用本地或云端模型为 IntelliJ IDEA 增加对话、行内补全和代理功能。',
          },
          {
            type: 'plain-terms',
            text: '从 JetBrains Marketplace 安装，指向 Ollama 或 LM Studio，然后在 IDE 里就代码提问。',
          },
        ],
        items: [
          '当前版本为 [1.20.0](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0)，发布于 2026 年 12 月 1 日。',
          '许可证为 MIT，插件免费。',
          '据[安装指南](https://genie.devoxx.com/docs/getting-started/installation)，需要 IntelliJ IDEA 2025.3.3 或更高版本以及 JDK 17 或更高版本。',
          '列出的本地服务包括 Ollama、LM Studio、llama.cpp、Jan、GPT4All 和兼容 OpenAI 的服务器。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据官方文档和代码仓库撰写，PromptQuorum 未做实际测试。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 DevoxxGenie 之前',
        content: '**启用代理功能前请检查以下几点。**',
        items: [
          'IDE 版本：不支持早于 2025.3.3 的构建版本。',
          'CLI 运行器：预设会向 Claude Code 传 --dangerously-skip-permissions，向 Copilot 传 --allow-all，向 Codex 传 --full-auto，向 Kimi 传 --yolo；不需要时请修改参数。',
          '本地不等于离线：[隐私页面](https://genie.devoxx.com/docs/configuration/privacy-and-analytics)指出，无论选用哪个对话模型，网页搜索、远程 MCP 服务器和外部运行器都可能联系其他服务。',
          '未关闭的反馈：[issue #1486](https://github.com/devoxx/DevoxxGenieIDEAPlugin/issues/1486) 称使用 Ollama 时，即使设置了更长超时，对话仍在约 300 秒后超时。',
          '本页补充：把运行器参数与内置批准规则放在一起对照。',
        ],
      },
      overview: {
        id: 'what-is-devoxxgenie',
        title: 'DevoxxGenie 是什么？',
        content: [
          '**[devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin) 的 README 称其为完全用 Java 编写、面向 IntelliJ IDEA 的 LLM 代码助手。** 它提供代码对话、行内补全、可读写项目文件的代理、MCP 服务器以及规格驱动的任务列表。',
          '据[代理文档](https://genie.devoxx.com/docs/features/agent-mode)，内置写入工具默认显示差异并等待批准。你可以放宽该设置，也可以添加命令黑名单。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**可直接在 IDE 中安装，官方网站为 [genie.devoxx.com](https://genie.devoxx.com)。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': '网站',
            '说明': '[genie.devoxx.com](https://genie.devoxx.com)',
          },
          {
            '项目': 'Marketplace',
            '说明': 'Settings、Plugins、Marketplace，搜索 DevoxxGenie',
          },
          {
            '项目': '手动安装',
            '说明': '从[发布页](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0)下载 ZIP，再用 Install Plugin from Disk',
          },
          {
            '项目': '源码',
            '说明': '[devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin)',
          },
          {
            '项目': '价格',
            '说明': 'MIT 许可证下免费；云端服务商另行收费',
          },
        ],
        note: '安装后请重启 IntelliJ IDEA。',
      },
      localModels: {
        id: 'local-models',
        title: '用 DevoxxGenie 运行本地模型',
        content: [
          '**本地使用时，启动 Ollama 或 LM Studio 并选作服务来源。** [本地服务页面](https://genie.devoxx.com/docs/llm-providers/local-models)给出的 Ollama 默认地址是 http://localhost:11434，LM Studio 是 http://localhost:1234/v1。',
          '[行内补全](https://genie.devoxx.com/docs/features/inline-completion)仅支持 Ollama 或 LM Studio，且需要 fill-in-the-middle 模型；文档推荐轻量的 starcoder2:3b 和质量更好的 qwen2.5-coder:7b。',
        ],
      },
      features: {
        id: 'key-features',
        title: '来源中提到的功能',
        content: [
          '**以下内容来自项目文档，均未经测试。**',
        ],
        items: [
          '带文件、搜索、代码导航、终端和测试工具的代理模式。',
          '以幽灵文本显示的行内补全。',
          '支持 MCP 和可移植的 SKILL.md 文件。',
          '对项目做检索，并用 Gitleaks、OpenGrep 和 Trivy 做安全扫描。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '权限与数据流向',
        content: '**使用本地服务时，提示发送到你配置的地址；使用云端服务时，提示和附带的代码会发给该服务商。** 据[隐私页面](https://genie.devoxx.com/docs/configuration/privacy-and-analytics)，在你确认同意提示之前不会发送使用分析数据，其中不含提示内容和源文件，并可在 Settings、Tools、DevoxxGenie、Analytics 中关闭。原始请求的调试日志则会记录对话内容。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合与不适合的人群',
        items: [
          '**适合：** 想要用本地模型的免费助手的 IntelliJ 开发者。',
          '**适合：** 希望逐一批准文件改动的人。',
          '**不适合：** 仍用旧版 IDE 的用户，或想在敏感代码上原样使用 CLI 预设的人。',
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
            '工具': '[Cline](/zh/power-local-llm/cline-review)',
            '区别': '面向 VS Code 和 JetBrains 的编程代理，也能连接本地模型。',
          },
          {
            '工具': '[Kilo Code](/zh/power-local-llm/kilo-code-review)',
            '区别': '面向 VS Code、JetBrains 和终端的代理式助手。',
          },
          {
            '工具': '[Twinny](/zh/power-local-llm/twinny-review)',
            '区别': '侧重用本地模型做补全和对话的 VS Code 扩展。',
          },
        ],
        note: '功能会变化，请查看各项目。均未与 DevoxxGenie 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '能只用本地模型吗？',
            a: '据文档可以：对话支持本地服务，行内补全需要 Ollama 或 LM Studio。可选的网页搜索和外部运行器仍会使用其他服务。',
          },
          {
            q: '会发送使用数据吗？',
            a: '只有在你确认同意提示并保持分析开启时才会发送，隐私页面列出了具体内容。',
          },
          {
            q: '是免费的吗？',
            a: '插件以 MIT 许可证开源。云端服务商另行收费。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你使用 IntelliJ IDEA，想用本地模型进行对话、补全和代理操作，DevoxxGenie 值得一试。请保持写入批准开启，并在添加 CLI 运行器之前先看清预设参数。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin) — README、源码和更新日志，2026 年 12 月 25 日查阅。',
          '[CLI 运行器](https://genie.devoxx.com/docs/features/cli-runners) — 预设参数。',
          '[代理模式](https://genie.devoxx.com/docs/features/agent-mode) — 批准规则。',
          '[隐私与分析](https://genie.devoxx.com/docs/configuration/privacy-and-analytics) — 数据流向。',
          '[版本 1.20.0](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0) — 2026 年 12 月 1 日。',
          '[genie.devoxx.com](https://genie.devoxx.com) — 官方网站。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Cline](/zh/power-local-llm/cline-review) — 面向 VS Code 和 JetBrains 的编程代理，也能连接本地模型。',
          '[Kilo Code](/zh/power-local-llm/kilo-code-review) — 面向 VS Code、JetBrains 和终端的代理式助手。',
          '[Twinny](/zh/power-local-llm/twinny-review) — 侧重用本地模型做补全和对话的 VS Code 扩展。',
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
    title: 'DevoxxGenie: مشغّلات CLI تتخطى طلبات الإذن افتراضياً',
    seoTitle: 'DevoxxGenie: مشغّلات CLI تتخطى طلبات الإذن افتراضياً',
    intro: 'DevoxxGenie إضافة مجانية لمساعدة البرمجة برخصة MIT لبيئة IntelliJ IDEA، ويمكنها استخدام نموذج يعمل على حاسوبك. تستند هذه المراجعة إلى الوثائق الرسمية على [genie.devoxx.com](https://genie.devoxx.com) والمستودع [devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin) وإصداراته، وقد قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum أداة DevoxxGenie ولم تختبرها.',
    metaDescription: 'يضيف DevoxxGenie الذكاء الاصطناعي المحلي إلى IntelliJ عبر Ollama أو LM Studio. إعدادات مشغّلات CLI تتخطى طلبات الإذن: هذا ما يجب فحصه.',
    twitterDescription: 'مراجعة DevoxxGenie: النموذج المحلي في IntelliJ، وما يطلبه الوكيل قبل الكتابة، وبماذا تختلف مشغّلات CLI.',
    audience: 'مطورو Java وIntelliJ الذين يريدون المحادثة والإكمال والوكيل داخل بيئة التطوير بنموذج على أجهزتهم.',
    readTime: '6 دقائق قراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DevoxxGenie review',
    targetKeywords: [
      'devoxxgenie',
      'مراجعة devoxxgenie',
      'devoxx genie intellij',
      'إضافة intellij لنموذج محلي',
      'intellij ollama plugin',
      'devoxxgenie ollama',
      'وضع الوكيل devoxxgenie',
    ],
    current_models_mentioned: [
      'starcoder2:3b',
      'qwen2.5-coder:7b',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**يربط DevoxxGenie بيئة IntelliJ IDEA بخادم نماذج محلي مثل Ollama أو LM Studio، وكذلك بمزودين سحابيين.** **الوكيل المدمج يطلب الموافقة قبل الكتابة افتراضياً، أما مشغّلات CLI الاختيارية فتعمل بإعداداتها المتساهلة.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يستطيع DevoxxGenie كتابة الملفات دون سؤال؟',
        answer: 'الوكيل المدمج يطلب الموافقة قبل عمليات الكتابة افتراضياً. [مشغّلات CLI](https://genie.devoxx.com/docs/features/cli-runners) الاختيارية مختلفة: إعداد Claude Code يتضمن --dangerously-skip-permissions، وتعديلاتها لا تمر بأدوات الكتابة المدمجة.',
        bullets: [
          'وضع الوكيل متوقف في القيم الافتراضية بالشيفرة.',
          'أدوات الكتابة والطرفية المدمجة تتطلب موافقة افتراضياً.',
          'يمكن تغيير وسائط مشغّلات CLI من الإعدادات.',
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
        label: 'قبل تثبيت DevoxxGenie',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو DevoxxGenie؟',
        anchor: 'what-is-devoxxgenie',
      },
      {
        label: 'طرق الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'النماذج المحلية مع DevoxxGenie',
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
            text: 'DevoxxGenie إضافة مفتوحة المصدر تضيف إلى IntelliJ IDEA المحادثة والإكمال المضمّن ووكيلاً، بنماذج محلية أو سحابية.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّتها من JetBrains Marketplace وتوجّهها إلى Ollama أو LM Studio وتسأل عن شيفرتك داخل بيئة التطوير.',
          },
        ],
        items: [
          'الإصدار الحالي: [1.20.0](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0)، نُشر في 1 ديسمبر 2026.',
          'الرخصة: MIT، والإضافة مجانية.',
          'تتطلب IntelliJ IDEA 2025.3.3 أو أحدث وJDK 17 أو أحدث وفق [دليل التثبيت](https://genie.devoxx.com/docs/getting-started/installation).',
          'من المزودين المحليين المذكورين Ollama وLM Studio وllama.cpp وJan وGPT4All وخوادم متوافقة مع OpenAI.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'بناءً على الوثائق الرسمية والمستودع، دون اختبار عملي من PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت DevoxxGenie',
        content: '**تحقق من هذه النقاط قبل تفعيل ميزات الوكيل.**',
        items: [
          'إصدار بيئة التطوير: الإصدارات الأقدم من 2025.3.3 غير مدعومة.',
          'مشغّلات CLI: تمرر الإعدادات --dangerously-skip-permissions إلى Claude Code و--allow-all إلى Copilot و--full-auto إلى Codex و--yolo إلى Kimi؛ عدّل الوسائط إن لم ترغب بذلك.',
          'المحلي لا يعني دون اتصال: تذكر [صفحة الخصوصية](https://genie.devoxx.com/docs/configuration/privacy-and-analytics) أن البحث في الويب وخوادم MCP البعيدة والمشغّلات الخارجية قد تتصل بخدمات أخرى مهما كان نموذج المحادثة.',
          'بلاغ مفتوح: تصف [المشكلة #1486](https://github.com/devoxx/DevoxxGenieIDEAPlugin/issues/1486) انتهاء مهلة المحادثة بعد نحو 300 ثانية مع Ollama رغم ضبط مهلة أطول.',
          'ما تضيفه هذه الصفحة: وسائط المشغّلات إلى جانب قواعد الموافقة المدمجة.',
        ],
      },
      overview: {
        id: 'what-is-devoxxgenie',
        title: 'ما هو DevoxxGenie؟',
        content: [
          '**يصف ملف README في [devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin) الأداة بأنها مساعد برمجة بنماذج LLM مكتوب بالكامل بلغة Java لبيئة IntelliJ IDEA.** وهي تقدم محادثة حول الشيفرة وإكمالاً مضمّناً ووكيلاً يقرأ ملفات المشروع ويعدلها وخوادم MCP وقوائم مهام مبنية على المواصفات.',
          'تعرض أدوات الكتابة المدمجة افتراضياً الفروق وتنتظر الموافقة وفق [وثائق الوكيل](https://genie.devoxx.com/docs/features/agent-mode). ويمكنك تخفيف ذلك وإضافة قائمة أوامر محظورة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول عليه',
        content: [
          '**يتم التثبيت من داخل بيئة التطوير، والموقع الرسمي هو [genie.devoxx.com](https://genie.devoxx.com).**',
        ],
        columns: [
          'البند',
          'التفاصيل',
        ],
        rows: [
          {
            'البند': 'الموقع',
            'التفاصيل': '[genie.devoxx.com](https://genie.devoxx.com)',
          },
          {
            'البند': 'Marketplace',
            'التفاصيل': 'Settings ثم Plugins ثم Marketplace وابحث عن DevoxxGenie',
          },
          {
            'البند': 'يدوياً',
            'التفاصيل': 'ملف ZIP من [الإصدارات](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0) ثم Install Plugin from Disk',
          },
          {
            'البند': 'المصدر',
            'التفاصيل': '[devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin)',
          },
          {
            'البند': 'السعر',
            'التفاصيل': 'مجاني برخصة MIT، والمزودون السحابيون يحاسبون بشكل منفصل',
          },
        ],
        note: 'أعد تشغيل IntelliJ IDEA بعد التثبيت.',
      },
      localModels: {
        id: 'local-models',
        title: 'النماذج المحلية مع DevoxxGenie',
        content: [
          '**للاستخدام المحلي شغّل Ollama أو LM Studio واختره مزوداً.** تذكر [صفحة المزودين المحليين](https://genie.devoxx.com/docs/llm-providers/local-models) أن العنوان الافتراضي لـ Ollama هو http://localhost:11434 وللأداة LM Studio هو http://localhost:1234/v1.',
          'يعمل [الإكمال المضمّن](https://genie.devoxx.com/docs/features/inline-completion) مع Ollama أو LM Studio فقط ويحتاج إلى نموذج fill-in-the-middle؛ وتسمي الوثائق starcoder2:3b خياراً خفيفاً وqwen2.5-coder:7b لجودة أفضل.',
        ],
      },
      features: {
        id: 'key-features',
        title: 'الوظائف المذكورة في المصادر',
        content: [
          '**ما يلي مأخوذ من وثائق المشروع، ولم يُختبر شيء منه.**',
        ],
        items: [
          'وضع الوكيل بأدوات للملفات والبحث والتنقل في الشيفرة والطرفية والاختبارات.',
          'إكمال مضمّن على شكل نص شبحي.',
          'دعم MCP وملفات SKILL.md قابلة للنقل.',
          'استرجاع من مشروعك وفحوص أمنية بأدوات Gitleaks وOpenGrep وTrivy.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الأذونات ومسار البيانات',
        content: '**مع المزود المحلي تذهب المطالبات إلى العنوان الذي تضبطه، ومع المزود السحابي تذهب المطالبات والشيفرة المرفقة إليه.** وفق [صفحة الخصوصية](https://genie.devoxx.com/docs/configuration/privacy-and-analytics) لا تُرسل تحليلات الاستخدام قبل أن تقرّ بإشعار الموافقة، ولا تتضمن مطالبات أو ملفات مصدرية، ويمكن تعطيلها من Settings ثم Tools ثم DevoxxGenie ثم Analytics. أما سجل تصحيح الأخطاء للطلبات الخام فيلتقط نص المحادثات.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب ولمن لا يناسب',
        items: [
          '**مناسب:** لمطوري IntelliJ الذين يريدون مساعداً مجانياً بنموذج محلي.',
          '**مناسب:** لمن يريد الموافقة على كل تغيير في الملفات.',
          '**غير مناسب:** لمستخدمي الإصدارات القديمة، أو لمن يريد تشغيل إعدادات CLI كما هي على شيفرة حساسة.',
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
            'الأداة': '[Cline](/ar/power-local-llm/cline-review)',
            'وجه الاختلاف': 'وكيل برمجة لبيئتي VS Code وJetBrains يتصل أيضاً بالنماذج المحلية.',
          },
          {
            'الأداة': '[Kilo Code](/ar/power-local-llm/kilo-code-review)',
            'وجه الاختلاف': 'مساعد وكيلي لبيئتي VS Code وJetBrains وللطرفية.',
          },
          {
            'الأداة': '[Twinny](/ar/power-local-llm/twinny-review)',
            'وجه الاختلاف': 'إضافة لـ VS Code تركز على الإكمال والمحادثة بنماذج محلية.',
          },
        ],
        note: 'تتغير الميزات، فراجع كل مشروع. لم يُختبر أي منها مقابل DevoxxGenie.',
      },
      faq: {
        id: 'faq',
        title: 'أسئلة شائعة',
        faqs: [
          {
            q: 'هل يمكن استخدام DevoxxGenie بنماذج محلية فقط؟',
            a: 'نعم وفق الوثائق: المحادثة تعمل مع المزودين المحليين، والإكمال المضمّن يتطلب Ollama أو LM Studio. أما البحث الاختياري في الويب والمشغّلات الخارجية فتستخدم خدمات أخرى.',
          },
          {
            q: 'هل يرسل بيانات استخدام؟',
            a: 'فقط بعد أن تقرّ بإشعار الموافقة وتبقي التحليلات مفعلة، وتسرد صفحة الخصوصية محتواها.',
          },
          {
            q: 'هل هو مجاني؟',
            a: 'الإضافة مفتوحة المصدر برخصة MIT، والمزودون السحابيون يحاسبون بشكل منفصل.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يستحق DevoxxGenie الاطلاع إن كنت تعمل في IntelliJ IDEA وتريد المحادثة والإكمال والوكيل بنموذج محلي. أبقِ الموافقة على الكتابة مفعلة، واقرأ الوسائط الافتراضية قبل إضافة مشغّل CLI.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin) — ملف README والشيفرة وسجل التغييرات، قُرئت في 25 ديسمبر 2026.',
          '[مشغّلات CLI](https://genie.devoxx.com/docs/features/cli-runners) — الوسائط الافتراضية.',
          '[وضع الوكيل](https://genie.devoxx.com/docs/features/agent-mode) — قواعد الموافقة.',
          '[الخصوصية والتحليلات](https://genie.devoxx.com/docs/configuration/privacy-and-analytics) — مسار البيانات.',
          '[الإصدار 1.20.0](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0) — 1 ديسمبر 2026.',
          '[genie.devoxx.com](https://genie.devoxx.com) — الموقع الرسمي.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Cline](/ar/power-local-llm/cline-review) — وكيل برمجة لبيئتي VS Code وJetBrains يتصل أيضاً بالنماذج المحلية.',
          '[Kilo Code](/ar/power-local-llm/kilo-code-review) — مساعد وكيلي لبيئتي VS Code وJetBrains وللطرفية.',
          '[Twinny](/ar/power-local-llm/twinny-review) — إضافة لـ VS Code تركز على الإكمال والمحادثة بنماذج محلية.',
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
    title: 'DevoxxGenie CLI 러너는 권한 확인을 건너뜀',
    seoTitle: 'DevoxxGenie CLI 러너는 권한 확인을 건너뜀',
    intro: 'DevoxxGenie는 IntelliJ IDEA용 무료 코딩 보조 플러그인으로 MIT 라이선스이며, 내 컴퓨터에서 실행되는 모델을 사용할 수 있습니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 문서 [genie.devoxx.com](https://genie.devoxx.com), 저장소 [devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin), 릴리스를 바탕으로 합니다. PromptQuorum은 DevoxxGenie를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'DevoxxGenie는 Ollama나 LM Studio로 IntelliJ에 로컬 AI를 더하는 플러그인입니다. CLI 러너 기본 인수는 권한 확인을 건너뛰므로 사용 전 확인할 점을 정리했습니다.',
    twitterDescription: 'DevoxxGenie 요약: IntelliJ의 로컬 모델, 에이전트가 쓰기 전에 묻는 것, CLI 러너의 차이점.',
    audience: '내 컴퓨터의 모델로 IDE 안에서 채팅, 자동 완성, 에이전트를 쓰려는 Java 및 IntelliJ 개발자.',
    readTime: '약 6분',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DevoxxGenie review',
    targetKeywords: [
      'devoxxgenie',
      'devoxxgenie 리뷰',
      'devoxx genie intellij',
      'intellij 로컬 LLM 플러그인',
      'intellij ollama 플러그인',
      'devoxxgenie ollama',
      'devoxxgenie 에이전트 모드',
    ],
    current_models_mentioned: [
      'starcoder2:3b',
      'qwen2.5-coder:7b',
    ],
    current_hardware_mentioned: [
      'Mac',
      'Linux PC',
      'Windows PC',
    ],
    leadAnswerBlock: '**DevoxxGenie는 IntelliJ IDEA를 Ollama나 LM Studio 같은 로컬 모델 서버는 물론 클라우드 제공업체에도 연결합니다.** **내장 에이전트는 기본적으로 쓰기 전에 승인을 묻지만, 선택 사항인 CLI 러너는 자체의 느슨한 기본 인수로 동작합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'DevoxxGenie는 묻지 않고 파일을 쓸 수 있나요?',
        answer: '내장 에이전트는 기본적으로 쓰기 작업 전에 승인을 묻습니다. 선택 사항인 [CLI 러너](https://genie.devoxx.com/docs/features/cli-runners)는 다릅니다. Claude Code 기본 인수에는 --dangerously-skip-permissions가 포함되며, 러너의 수정은 내장 쓰기 도구를 거치지 않습니다.',
        bullets: [
          '소스의 기본값에서 에이전트 모드는 꺼져 있습니다.',
          '내장 쓰기 및 터미널 도구는 기본적으로 승인이 필요합니다.',
          'CLI 러너 인수는 설정에서 바꿀 수 있습니다.',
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
        label: 'DevoxxGenie 설치 전 확인 사항',
        anchor: 'before-you-install',
      },
      {
        label: 'DevoxxGenie란?',
        anchor: 'what-is-devoxxgenie',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: 'DevoxxGenie에서 로컬 모델 사용',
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
            text: 'DevoxxGenie는 로컬 또는 클라우드 모델로 IntelliJ IDEA에 채팅, 인라인 자동 완성, 에이전트를 더하는 오픈소스 플러그인입니다.',
          },
          {
            type: 'plain-terms',
            text: 'JetBrains Marketplace에서 설치하고 Ollama나 LM Studio에 연결한 뒤 IDE 안에서 코드에 대해 질문합니다.',
          },
        ],
        items: [
          '현재 릴리스는 [1.20.0](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0)이며 2026년 12월 1일에 공개됐습니다.',
          '라이선스는 MIT이고 플러그인은 무료입니다.',
          '[설치 안내](https://genie.devoxx.com/docs/getting-started/installation)에 따르면 IntelliJ IDEA 2025.3.3 이상과 JDK 17 이상이 필요합니다.',
          '로컬 제공자로는 Ollama, LM Studio, llama.cpp, Jan, GPT4All, OpenAI 호환 서버 등이 나열되어 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '공식 문서와 저장소를 바탕으로 했으며 PromptQuorum의 실제 테스트는 없습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'DevoxxGenie 설치 전 확인 사항',
        content: '**에이전트 기능을 켜기 전에 다음을 확인하세요.**',
        items: [
          'IDE 버전: 2025.3.3보다 오래된 빌드는 지원되지 않습니다.',
          'CLI 러너: 기본 설정은 Claude Code에 --dangerously-skip-permissions, Copilot에 --allow-all, Codex에 --full-auto, Kimi에 --yolo를 전달합니다. 원하지 않으면 인수를 수정하세요.',
          '로컬이 곧 오프라인은 아닙니다. [개인정보 페이지](https://genie.devoxx.com/docs/configuration/privacy-and-analytics)에 따르면 웹 검색, 원격 MCP 서버, 외부 러너는 채팅 모델과 관계없이 다른 서비스에 접속할 수 있습니다.',
          '미해결 보고: [이슈 #1486](https://github.com/devoxx/DevoxxGenieIDEAPlugin/issues/1486)은 더 긴 시간을 설정해도 Ollama 사용 시 약 300초 후 채팅이 시간 초과된다고 설명합니다.',
          '이 페이지의 보탬: 러너 인수를 내장 승인 규칙과 나란히 정리했습니다.',
        ],
      },
      overview: {
        id: 'what-is-devoxxgenie',
        title: 'DevoxxGenie란?',
        content: [
          '**[devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin)의 README는 IntelliJ IDEA용으로 전부 Java로 작성한 LLM 코드 어시스턴트라고 설명합니다.** 코드에 대한 채팅, 인라인 자동 완성, 프로젝트 파일을 읽고 수정하는 에이전트, MCP 서버, 명세 기반 작업 목록을 제공합니다.',
          '[에이전트 문서](https://genie.devoxx.com/docs/features/agent-mode)에 따르면 내장 쓰기 도구는 기본적으로 변경 내용을 보여 주고 승인을 기다립니다. 이 설정을 완화하거나 명령 차단 목록을 추가할 수 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**IDE 안에서 설치하며 공식 사이트는 [genie.devoxx.com](https://genie.devoxx.com)입니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '내용': '[genie.devoxx.com](https://genie.devoxx.com)',
          },
          {
            '항목': 'Marketplace',
            '내용': 'Settings, Plugins, Marketplace에서 DevoxxGenie 검색',
          },
          {
            '항목': '수동 설치',
            '내용': '[릴리스](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0)의 ZIP을 Install Plugin from Disk로 선택',
          },
          {
            '항목': '소스',
            '내용': '[devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin)',
          },
          {
            '항목': '가격',
            '내용': 'MIT 라이선스로 무료. 클라우드 제공업체 요금은 별도',
          },
        ],
        note: '설치 후 IntelliJ IDEA를 다시 시작하세요.',
      },
      localModels: {
        id: 'local-models',
        title: 'DevoxxGenie에서 로컬 모델 사용',
        content: [
          '**로컬로 쓰려면 Ollama나 LM Studio를 실행하고 제공자로 선택합니다.** [로컬 제공자 페이지](https://genie.devoxx.com/docs/llm-providers/local-models)는 Ollama 기본 주소를 http://localhost:11434, LM Studio를 http://localhost:1234/v1로 안내합니다.',
          '[인라인 자동 완성](https://genie.devoxx.com/docs/features/inline-completion)은 Ollama나 LM Studio에서만 동작하며 fill-in-the-middle 모델이 필요합니다. 문서는 가벼운 선택으로 starcoder2:3b, 더 나은 품질로 qwen2.5-coder:7b를 언급합니다.',
        ],
      },
      features: {
        id: 'key-features',
        title: '출처에 나온 기능',
        content: [
          '**다음 내용은 프로젝트 문서에서 가져온 것이며 테스트하지 않았습니다.**',
        ],
        items: [
          '파일, 검색, 코드 탐색, 터미널, 테스트 도구를 갖춘 에이전트 모드.',
          '고스트 텍스트로 보이는 인라인 자동 완성.',
          'MCP 지원과 이식 가능한 SKILL.md 파일.',
          '프로젝트 검색과 Gitleaks, OpenGrep, Trivy를 이용한 보안 검사.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '권한과 데이터 흐름',
        content: '**로컬 제공자를 쓰면 프롬프트는 설정한 주소로 가고, 클라우드 제공자를 쓰면 프롬프트와 포함한 코드가 그 업체로 전송됩니다.** [개인정보 페이지](https://genie.devoxx.com/docs/configuration/privacy-and-analytics)에 따르면 사용 분석은 동의 안내를 확인하기 전에는 전송되지 않고, 프롬프트나 소스 파일을 담지 않으며, Settings, Tools, DevoxxGenie, Analytics에서 끌 수 있습니다. 원본 요청의 디버그 로그에는 대화 내용이 기록됩니다.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자와 부적합한 사용자',
        items: [
          '**적합:** 로컬 모델로 쓰는 무료 보조 도구를 원하는 IntelliJ 개발자.',
          '**적합:** 파일 변경을 하나씩 승인하고 싶은 사람.',
          '**부적합:** 오래된 IDE 빌드 사용자, 또는 민감한 코드에 CLI 기본 인수를 그대로 쓰려는 사람.',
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
            '도구': '[Cline](/ko/power-local-llm/cline-review)',
            '차이점': '로컬 모델에도 연결되는 VS Code 및 JetBrains용 코딩 에이전트입니다.',
          },
          {
            '도구': '[Kilo Code](/ko/power-local-llm/kilo-code-review)',
            '차이점': 'VS Code, JetBrains, 터미널용 에이전트형 어시스턴트입니다.',
          },
          {
            '도구': '[Twinny](/ko/power-local-llm/twinny-review)',
            '차이점': '로컬 모델을 이용한 자동 완성과 채팅에 중점을 둔 VS Code 확장입니다.',
          },
        ],
        note: '기능은 바뀔 수 있으니 각 프로젝트를 확인하세요. DevoxxGenie와 비교 테스트한 것은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '로컬 모델만으로 쓸 수 있나요?',
            a: '문서에 따르면 가능합니다. 채팅은 로컬 제공자로 동작하고 인라인 자동 완성은 Ollama나 LM Studio가 필요합니다. 선택적인 웹 검색과 외부 러너는 다른 서비스를 사용합니다.',
          },
          {
            q: '사용 데이터를 보내나요?',
            a: '동의 안내를 확인하고 분석을 켜 둔 경우에만 보냅니다. 포함 항목은 개인정보 페이지에 나와 있습니다.',
          },
          {
            q: '무료인가요?',
            a: '플러그인은 MIT 라이선스 오픈소스입니다. 클라우드 제공업체 요금은 별도입니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'IntelliJ IDEA에서 작업하며 로컬 모델로 채팅, 자동 완성, 에이전트를 쓰고 싶다면 살펴볼 만합니다. 쓰기 승인은 켜 두고, CLI 러너를 추가하기 전에 기본 인수를 확인하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[devoxx/DevoxxGenieIDEAPlugin](https://github.com/devoxx/DevoxxGenieIDEAPlugin) — README, 소스, 변경 기록. 2026년 12월 25일 확인.',
          '[CLI 러너](https://genie.devoxx.com/docs/features/cli-runners) — 기본 인수.',
          '[에이전트 모드](https://genie.devoxx.com/docs/features/agent-mode) — 승인 규칙.',
          '[개인정보 및 분석](https://genie.devoxx.com/docs/configuration/privacy-and-analytics) — 데이터 흐름.',
          '[릴리스 1.20.0](https://github.com/devoxx/DevoxxGenieIDEAPlugin/releases/tag/v1.20.0) — 2026년 12월 1일.',
          '[genie.devoxx.com](https://genie.devoxx.com) — 공식 사이트.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Cline](/ko/power-local-llm/cline-review) — 로컬 모델에도 연결되는 VS Code 및 JetBrains용 코딩 에이전트입니다.',
          '[Kilo Code](/ko/power-local-llm/kilo-code-review) — VS Code, JetBrains, 터미널용 에이전트형 어시스턴트입니다.',
          '[Twinny](/ko/power-local-llm/twinny-review) — 로컬 모델을 이용한 자동 완성과 채팅에 중점을 둔 VS Code 확장입니다.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
