// Dodaios Review: free open-source desktop workspace that writes briefs for coding agents and runs them from one chat (Dodaios/Dodaios, formerly Personal Jarvis)
// Slug: dodaios-review
// Companion to: emdash-review, opencode-review, cline-review
// Sources (all read 2026-12-25, no hands-on testing): dodaios.ai (home, architecture, FAQ, compare, code signing, macOS first launch, privacy policy updated 2026-12-06, imprint updated 2026-10-02),
// github.com/Dodaios/Dodaios (README raw, Apache-2.0, Releases v7.3.1 published 2026-12-21). See docs/name-search-facts/dodaios.md.
// Free app, no prices stated, so no currency localisation. No founder badge. HQ: Germany (imprint and privacy policy name a German operator address).

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Coding Assistants',
    originalSource: 'https://dodaios.ai/architecture/',
    nugget: {
      angle: 'zero telemetry claimed, but new chats start with approvals off',
      fact: 'The architecture page says Dodaios sends no telemetry and keeps chats and settings as local files, and also that a new chat opens in Bypass permissions mode, where nothing pauses to ask except hard-refused commands, so approval prompts must be switched on by the user.',
      sourceUrl: 'https://dodaios.ai/architecture/',
      readDate: '2026-12-25',
    },
    title: 'Dodaios: Free Coding-Agent App, Permissions Start Open',
    seoTitle: 'Dodaios: Free Coding-Agent App, Permissions Start Open',
    intro: 'Dodaios is a free, open-source desktop app that turns a rough request into a written brief for each coding agent and runs the agents from one chat; it was called Personal Jarvis until October 2026. Per its [official site](https://dodaios.ai/), it works with your own plans, API keys or local Ollama models and sends no telemetry. Its [architecture page](https://dodaios.ai/architecture/) adds a default the home page does not lead with: new chats start with approval prompts switched off. This review is based on the site and the repository, read on 25 December 2026; PromptQuorum has not installed or tested Dodaios.',
    metaDescription: 'Dodaios is a free open-source app that runs Claude Code, Codex and other coding agents from one chat, with Ollama. New chats start without approvals.',
    twitterDescription: 'Dodaios runs several coding agents from one chat, free and open source, with Ollama support. Its docs say new chats start with approval prompts off.',
    audience: 'Developers who use several coding agents and need to know the requirements, the default permission mode and what leaves the computer.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Dodaios review',
    targetKeywords: [
      'dodaios',
      'dodaios review',
      'personal jarvis dodaios',
      'coding agent workspace',
      'run claude code and codex together',
      'dodaios ollama',
      'agentic ide open source',
    ],
    current_models_mentioned: [
      'Claude Code',
      'Codex',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Ollama',
    ],
    leadAnswerBlock: '**Dodaios is a free, open-source desktop app for Windows, macOS and Linux that writes a brief for each coding agent, runs agents such as Claude Code and Codex side by side, and also works with local Ollama models.** **Its docs say new chats start in a mode with approval prompts off, so switch on an asking mode before you let agents act.**',
    quickAnswerTop: {
      en: {
        question: 'Is Dodaios local and does it send telemetry?',
        answer: 'Per the maker, chats, memory and settings stay as local files and the app contains no telemetry, analytics or crash uploads. Prompts still go to the model provider you pick, unless you use Ollama or another local server.',
        bullets: [
          'Needs 64-bit Windows, macOS or glibc Linux, Python 3.11 to 3.14 and Git; the installer fetches what is missing.',
          'The app is free under Apache-2.0; you pay your own model or agent provider.',
          'New chats start with approval prompts off, per the architecture page.',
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
        label: 'Before You Install Dodaios',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Dodaios?',
        anchor: 'what-is-dodaios',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Requirements',
        anchor: 'requirements',
      },
      {
        label: 'Features Confirmed by the Sources',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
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
            text: 'Dodaios is a free, open-source desktop app that writes briefs for coding agents, runs them side by side in one workspace and checks what they report back.',
          },
          {
            type: 'plain-terms',
            text: 'You describe what you want in plain words, Dodaios writes a separate task for each agent such as Claude Code or Codex, starts them in their own Git worktrees and tells you what each one changed.',
          },
        ],
        items: [
          'Maintenance: version 7.3.1 was [released](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1) on 21 December 2026, so no stale-project warning applies.',
          'Agents: ten built-in coding agents, including Claude Code, Codex and OpenCode, each started through its own official command-line tool where you sign in yourself.',
          'Licence: Apache-2.0; releases up to 1.6.0 and 5.7.0 stay MIT, per the site.',
          'Operator: the [imprint](https://dodaios.ai/imprint/) names a private operator in Germany; the site credits the Dodaios contributors.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Everything here comes from the Dodaios site and its repository. PromptQuorum has not run Dodaios, so brief quality, speed and ease of use are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Dodaios',
        content: [
          '**Switch on an asking mode and check the installer before you let agents run on a real repository.**',
        ],
        items: [
          'What the home page leads with less: the [architecture page](https://dodaios.ai/architecture/) says a new chat opens in Bypass permissions mode, where nothing pauses to ask; the Ask before acting, Auto-accept edits and Always ask modes add approval cards, and four hard limits (moving money, credentials, permanent deletion, first contact with someone new) always wait.',
          'Limit: the macOS disk images are not notarized by Apple and the Windows installer is not code-signed yet, so the systems warn on first launch ([code signing policy](https://dodaios.ai/code-signing/)).',
          'Be careful: the quick install is a one-line command that pipes a script from GitHub into your shell; the releases page also offers installers and checksums you can verify first.',
          'Alternatives: [Emdash](/power-local-llm/emdash-review), [OpenCode](/power-local-llm/opencode-review) or [Cline](/power-local-llm/cline-review), compared below.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Dodaios.',
      },
      overview: {
        id: 'what-is-dodaios',
        title: 'What Is Dodaios?',
        content: [
          '**Dodaios is a desktop workspace in which an assistant turns a loose request into a brief for each coding agent, starts the agents and reports back what they changed.** Per the [home page](https://dodaios.ai/), the briefs name what to change, what to leave alone and how to tell it is done, and the result is held against what the run left behind, such as whether the tests ran.',
          'The same app offers a grid of terminals, Git worktrees, a code review view tied to GitHub, voice with a local wake word, 17 plugins, 22 command-line tools and 24 skill files, according to the site. It runs on your computer or as a headless server with `dodaios serve`, and the maker says there is no Dodaios account and no paid tier. The project was called Personal Jarvis until October 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Dodaios installs with one command or from the installers on its releases page; there is no store app.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'One command',
            'How to get it': '[Install instructions](https://dodaios.ai/), shell script for macOS and Linux, PowerShell script for Windows',
          },
          {
            Option: 'Windows',
            'How to get it': '[Releases](https://github.com/Dodaios/Dodaios/releases), Dodaios-Setup-x64.exe, not code-signed yet',
          },
          {
            Option: 'Mac',
            'How to get it': '[Releases](https://github.com/Dodaios/Dodaios/releases), DMG for Apple Silicon and Intel, not notarized',
          },
          {
            Option: 'Linux',
            'How to get it': '[Releases](https://github.com/Dodaios/Dodaios/releases), AppImage and .deb',
          },
          {
            Option: 'Website',
            'How to get it': '[dodaios.ai](https://dodaios.ai/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[Dodaios/Dodaios](https://github.com/Dodaios/Dodaios), Apache-2.0',
          },
          {
            Option: 'Phone',
            'How to get it': 'No native app; a web app served by your computer or by dodaios serve',
          },
        ],
        note: 'The latest release is [7.3.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1), published on 21 December 2026. The site says Windows 11 holds the recorded live sign-off; macOS and Linux installers ship with every release.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**Dodaios needs a 64-bit system, Python and Git, plus at least one model or coding agent to connect.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'System',
            'What the sources say': '64-bit Windows, macOS (with Xcode Command Line Tools) or glibc-based Linux',
          },
          {
            Item: 'Runtime',
            'What the sources say': 'Python 3.11 to 3.14 and Git; the installer fetches a missing Python and offers to install Git',
          },
          {
            Item: 'Models',
            'What the sources say': 'An API key, a plan you sign in to, or local Ollama or an OpenAI-compatible local server',
          },
          {
            Item: 'Coding agents',
            'What the sources say': 'At least one agent CLI you sign in to yourself, such as Claude Code or Codex',
          },
          {
            Item: 'Voice',
            'What the sources say': 'Live calls need a realtime voice provider; the wake word and dictation can run locally',
          },
          {
            Item: 'Internet',
            'What the sources say': 'For providers, plugins and update checks; Ollama with local speech needs no cloud AI traffic',
          },
        ],
        note: 'Hardware needs depend on the local model you choose; the sources state no minimum for Dodaios itself.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the site or the README; none has been tested here.**',
        ],
        items: [
          '**Briefs.** An assistant writes a separate brief per agent with context and completion criteria, and you can read each brief in the agent\'s thread.',
          '**Ten coding agents.** Claude Code, Codex, Cursor CLI, OpenCode, Kimi Code, GLM Coding Plan, Grok Build, Antigravity, DeepSeek Harness and Devin, plus custom CLIs.',
          '**Workspace.** Threads and a four-pane terminal grid, one-click Git worktrees, SSH hosts and a code review view that sends reviews to GitHub when you press the button.',
          '**Checked results.** Reported work is compared with what the run left behind; a full verdict also reads the diff and the GitHub checks.',
          '**Local model option.** Ollama or a local OpenAI-compatible server can serve the assistant; with local wake word and speech-to-text the site says no cloud AI traffic occurs.',
          '**Plugins and safety gate.** 17 plugins, any MCP server, 22 command-line tools behind a four-tier gate with 113 refused patterns.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the [architecture page](https://dodaios.ai/architecture/), chats, Markdown memory, documents and settings live as local files, with no Dodaios account and no cloud sync.** Prompt context goes to the model provider you select, never to a Dodaios cloud server. API keys and tokens sit in the operating system keychain.',
          'Other network use: an update check against GitHub Releases, plugins and command-line tools talking to the services you connect, and a token broker at token.personaljarvis.ai on Cloudflare that handles sign-in for Google, Slack and Figma but, per the page, never sees chats or files. The page says the app contains zero telemetry, analytics or crash uploads. The [privacy policy](https://dodaios.ai/privacy/) covers the website, which sets no cookies.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker\'s statements, not audit results. PromptQuorum has not inspected the app\'s network traffic. The imprint and privacy policy give an operator address in Germany.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Developers who already pay for Claude Code, Codex or similar** and want briefs, worktrees and results in one window.',
          '**People who want a local Ollama option** for the assistant while keeping cloud agents for coding.',
          '**Teams that review agent work on GitHub** and want a review view next to their inbox.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Brief quality and speed.** The demo on the site is a recording; PromptQuorum ran no agents.',
          '**Permission behaviour.** The Bypass default and the safety gate are described by the maker; neither was checked in the app.',
          '**Network traffic.** The zero-telemetry claim was not checked by inspecting traffic.',
          '**Provider terms.** Each agent is started through its official tool and the FAQ says use follows that provider\'s own terms; PromptQuorum did not review those terms.',
          '**Plugin maturity.** The site says most plugins carry a Preview badge until live checks are recorded.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'Tool',
          'What it is',
          'Choose it when',
        ],
        rows: [
          {
            Tool: '[Emdash](/power-local-llm/emdash-review)',
            'What it is': 'Desktop workspace that runs coding agent CLIs in parallel',
            'Choose it when': 'you want a code-only multi-agent workspace',
          },
          {
            Tool: '[OpenCode](/power-local-llm/opencode-review)',
            'What it is': 'Open-source terminal coding agent',
            'Choose it when': 'you want one agent in the terminal, with many providers',
          },
          {
            Tool: '[Cline](/power-local-llm/cline-review)',
            'What it is': 'Open-source coding agent for editors',
            'Choose it when': 'you work inside VS Code and prefer an editor extension',
          },
        ],
        note: 'Check current price, licence and platforms on each project\'s own page; none of these was tested against Dodaios.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Dodaios free?',
            a: 'The app is free and open source under Apache-2.0, with no Dodaios account and no paid tier. You pay your own model or coding-agent provider, or use local Ollama models.',
          },
          {
            q: 'Does it pool or resell my AI subscriptions?',
            a: 'According to the FAQ, no: Dodaios sells no model access and starts each tool\'s official command-line program, where you sign in yourself. Your use of each provider follows that provider\'s own terms.',
          },
          {
            q: 'Can it run fully offline?',
            a: 'Per the architecture page, yes for the assistant: with Ollama or a local OpenAI-compatible server plus local wake word and speech-to-text, no cloud AI traffic occurs. The coding agents you start still call their own providers.',
          },
          {
            q: 'Is the installer signed?',
            a: 'Not yet. The code signing policy says the Windows installer is unsigned and the macOS disk images are not notarized, so Windows SmartScreen and macOS Gatekeeper may warn on first launch.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Dodaios is a recent, actively updated, open-source workspace for running several coding agents from one chat, with a local Ollama option, a stated zero-telemetry design and a candid list of its own limits. Against that, new chats start with approvals off, the installers are unsigned, the quick install pipes a script into your shell, and PromptQuorum tested none of it. It suits developers who already use coding agents and will switch on an asking mode; anyone needing audited permissions should wait for independent testing.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dodaios site](https://dodaios.ai/), product description, FAQ and comparison page, read 25 December 2026.',
          '[Architecture and local data](https://dodaios.ai/architecture/), data boundaries and permission modes.',
          '[Code signing policy](https://dodaios.ai/code-signing/) and [privacy policy](https://dodaios.ai/privacy/), last updated 6 December 2026.',
          '[Dodaios repository](https://github.com/Dodaios/Dodaios), README and Releases.',
          '[Release 7.3.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1), 21 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Emdash Review](/power-local-llm/emdash-review), a multi-agent coding workspace.',
          '[OpenCode Review](/power-local-llm/opencode-review), an open-source terminal coding agent.',
          '[Cline Review](/power-local-llm/cline-review), a coding agent for editors.',
          '[Local AI Software Directory](/directory), more local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Dodaios: Free Coding-Agent App, Permissions Start Open',
      description: 'Dodaios is a free open-source app that runs Claude Code, Codex and other coding agents from one chat, with Ollama. New chats start without approvals.',
      url: 'https://www.promptquorum.com/power-local-llm/dodaios-review',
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
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'Developers who run several coding agents and want one workspace',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Dodaios',
        },
        {
          '@type': 'Thing',
          name: 'Coding agents',
        },
        {
          '@type': 'Thing',
          name: 'Agentic IDE',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/dodaios-review',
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
          name: 'Dodaios Review',
          item: 'https://www.promptquorum.com/power-local-llm/dodaios-review',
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
    theme: 'Coding Assistants',
    title: 'Dodaios: Kostenlose Coding-Agent-App, Rechte starten offen',
    seoTitle: 'Dodaios: Kostenlose Coding-Agent-App, Rechte starten offen',
    intro: 'Dodaios ist eine kostenlose, quelloffene Desktop-App, die aus einer groben Anfrage für jeden Coding-Agenten einen schriftlichen Auftrag macht und die Agenten aus einem Chat startet; bis Oktober 2026 hieß sie Personal Jarvis. Laut [offizieller Website](https://dodaios.ai/de/) arbeitet sie mit Ihren eigenen Tarifen, API-Schlüsseln oder lokalen Ollama-Modellen und sendet keine Telemetrie. Die [Architekturseite](https://dodaios.ai/architecture/) nennt eine Voreinstellung, die die Startseite weniger betont: Neue Chats starten ohne Freigabeabfragen. Diese Rezension stützt sich auf die Website und das Repository, gelesen am 25. Dezember 2026; PromptQuorum hat Dodaios weder installiert noch getestet.',
    metaDescription: 'Dodaios ist eine kostenlose, quelloffene App für Claude Code, Codex und weitere Agenten in einem Chat, mit Ollama. Neue Chats starten ohne Freigaben.',
    twitterDescription: 'Dodaios startet mehrere Coding-Agenten aus einem Chat, kostenlos und quelloffen, mit Ollama. Laut Doku starten neue Chats ohne Freigabeabfragen.',
    audience: 'Entwickler, die mehrere Coding-Agenten nutzen und Voraussetzungen, Standard-Berechtigungsmodus und Datenfluss kennen wollen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Dodaios Rezension',
    targetKeywords: [
      'dodaios',
      'dodaios rezension',
      'personal jarvis dodaios',
      'coding agent workspace',
      'claude code und codex zusammen nutzen',
      'dodaios ollama',
      'agentic ide open source',
    ],
    current_models_mentioned: [
      'Claude Code',
      'Codex',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Ollama',
    ],
    leadAnswerBlock: '**Dodaios ist eine kostenlose, quelloffene Desktop-App für Windows, macOS und Linux, die für jeden Coding-Agenten einen Auftrag schreibt, Agenten wie Claude Code und Codex nebeneinander startet und auch mit lokalen Ollama-Modellen arbeitet.** **Laut Doku starten neue Chats in einem Modus ohne Freigabeabfragen; schalten Sie daher einen Nachfrage-Modus ein, bevor Agenten handeln.**',
    quickAnswerTop: {
      de: {
        question: 'Ist Dodaios lokal und sendet es Telemetrie?',
        answer: 'Laut Hersteller bleiben Chats, Gedächtnis und Einstellungen lokale Dateien, und die App enthält keine Telemetrie, Analysen oder Absturzberichte. Prompts gehen weiterhin an den gewählten Modellanbieter, außer Sie nutzen Ollama oder einen anderen lokalen Server.',
        bullets: [
          'Braucht 64-Bit-Windows, macOS oder glibc-Linux, Python 3.11 bis 3.14 und Git; der Installer holt Fehlendes nach.',
          'Die App ist kostenlos unter Apache-2.0; Sie zahlen Ihren eigenen Modell- oder Agentenanbieter.',
          'Neue Chats starten laut Architekturseite ohne Freigabeabfragen.',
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
        label: 'Bevor Sie Dodaios installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Dodaios?',
        anchor: 'what-is-dodaios',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Anforderungen',
        anchor: 'requirements',
      },
      {
        label: 'Von den Quellen bestätigte Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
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
        label: 'Wettbewerber und Alternativen',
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
            text: 'Dodaios ist eine kostenlose, quelloffene Desktop-App, die Aufträge für Coding-Agenten schreibt, sie nebeneinander in einem Arbeitsbereich startet und prüft, was sie zurückmelden.',
          },
          {
            type: 'plain-terms',
            text: 'Sie beschreiben in einfachen Worten, was Sie wollen, Dodaios schreibt für jeden Agenten wie Claude Code oder Codex einen eigenen Auftrag, startet ihn in einem eigenen Git-Worktree und sagt Ihnen, was jeder geändert hat.',
          },
        ],
        items: [
          'Pflege: Version 7.3.1 wurde am 21. Dezember 2026 [veröffentlicht](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1); eine Warnung vor einem veralteten Projekt entfällt.',
          'Agenten: zehn eingebaute Coding-Agenten, darunter Claude Code, Codex und OpenCode, jeweils über das eigene offizielle Kommandozeilenwerkzeug, bei dem Sie sich selbst anmelden.',
          'Lizenz: Apache-2.0; Versionen bis 1.6.0 und 5.7.0 bleiben laut Website unter MIT.',
          'Betreiber: Das [Impressum](https://dodaios.ai/imprint/) nennt einen privaten Betreiber in Deutschland; die Website nennt die Dodaios-Mitwirkenden.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Alles hier stammt von der Dodaios-Website und dem Repository. PromptQuorum hat Dodaios nicht ausgeführt, daher werden Qualität der Aufträge, Tempo und Bedienbarkeit nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Dodaios installieren',
        content: [
          '**Schalten Sie einen Nachfrage-Modus ein und prüfen Sie den Installer, bevor Agenten an einem echten Repository arbeiten.**',
        ],
        items: [
          'Was die Startseite weniger betont: Die [Architekturseite](https://dodaios.ai/architecture/) sagt, ein neuer Chat starte im Modus Bypass permissions, in dem nichts nachfragt; die Modi Ask before acting, Auto-accept edits und Always ask fügen Freigabekarten hinzu, und vier harte Grenzen (Geld bewegen, Zugangsdaten, endgültiges Löschen, Erstkontakt mit neuen Personen) warten immer.',
          'Einschränkung: Die macOS-Images sind nicht von Apple notarisiert und der Windows-Installer ist noch nicht codesigniert, daher warnen die Systeme beim ersten Start ([Code-Signing-Richtlinie](https://dodaios.ai/code-signing/)).',
          'Vorsicht: Die Schnellinstallation ist ein Einzeiler, der ein Skript von GitHub in Ihre Shell leitet; die Releases-Seite bietet auch Installer und Prüfsummen, die Sie vorher prüfen können.',
          'Alternativen: [Emdash](/de/power-local-llm/emdash-review), [OpenCode](/de/power-local-llm/opencode-review) oder [Cline](/de/power-local-llm/cline-review), unten verglichen.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Dodaios weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-dodaios',
        title: 'Was ist Dodaios?',
        content: [
          '**Dodaios ist ein Desktop-Arbeitsbereich, in dem ein Assistent aus einer losen Anfrage einen Auftrag für jeden Coding-Agenten macht, die Agenten startet und berichtet, was sie geändert haben.** Laut [Startseite](https://dodaios.ai/de/) nennen die Aufträge, was zu ändern ist, was unangetastet bleibt und woran man das Ergebnis erkennt; das Resultat wird mit dem verglichen, was der Lauf hinterlassen hat, etwa ob die Tests liefen.',
          'Dieselbe App bietet laut Website ein Terminal-Raster, Git-Worktrees, eine Code-Review-Ansicht mit GitHub-Anbindung, Sprache mit lokalem Weckwort, 17 Plugins, 22 Kommandozeilenwerkzeuge und 24 Skill-Dateien. Sie läuft auf Ihrem Rechner oder als Headless-Server mit `dodaios serve`; der Hersteller nennt kein Dodaios-Konto und keinen Bezahltarif. Bis Oktober 2026 hieß das Projekt Personal Jarvis.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Dodaios installieren Sie mit einem Befehl oder über die Installer auf der Releases-Seite; eine Store-App gibt es nicht.**',
        ],
        columns: [
          'Option',
          'So bekommen Sie es',
        ],
        rows: [
          {
            Option: 'Ein Befehl',
            'So bekommen Sie es': '[Installationsanleitung](https://dodaios.ai/de/), Shell-Skript für macOS und Linux, PowerShell-Skript für Windows',
          },
          {
            Option: 'Windows',
            'So bekommen Sie es': '[Releases](https://github.com/Dodaios/Dodaios/releases), Dodaios-Setup-x64.exe, noch nicht codesigniert',
          },
          {
            Option: 'Mac',
            'So bekommen Sie es': '[Releases](https://github.com/Dodaios/Dodaios/releases), DMG für Apple Silicon und Intel, nicht notarisiert',
          },
          {
            Option: 'Linux',
            'So bekommen Sie es': '[Releases](https://github.com/Dodaios/Dodaios/releases), AppImage und .deb',
          },
          {
            Option: 'Website',
            'So bekommen Sie es': '[dodaios.ai](https://dodaios.ai/de/)',
          },
          {
            Option: 'Quellcode',
            'So bekommen Sie es': '[Dodaios/Dodaios](https://github.com/Dodaios/Dodaios), Apache-2.0',
          },
          {
            Option: 'Handy',
            'So bekommen Sie es': 'Keine native App; eine Web-App, die Ihr Rechner oder dodaios serve bereitstellt',
          },
        ],
        note: 'Die neueste Version ist [7.3.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1), veröffentlicht am 21. Dezember 2026. Laut Website liegt die dokumentierte Live-Abnahme für Windows 11 vor; Installer für macOS und Linux erscheinen mit jedem Release.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Dodaios braucht ein 64-Bit-System, Python und Git sowie mindestens ein Modell oder einen Coding-Agenten zum Verbinden.**',
        ],
        columns: [
          'Punkt',
          'Laut Quellen',
        ],
        rows: [
          {
            Punkt: 'System',
            'Laut Quellen': '64-Bit-Windows, macOS (mit Xcode Command Line Tools) oder glibc-basiertes Linux',
          },
          {
            Punkt: 'Laufzeit',
            'Laut Quellen': 'Python 3.11 bis 3.14 und Git; der Installer holt fehlendes Python und bietet Git an',
          },
          {
            Punkt: 'Modelle',
            'Laut Quellen': 'Ein API-Schlüssel, ein Tarif mit Anmeldung oder lokales Ollama bzw. ein lokaler OpenAI-kompatibler Server',
          },
          {
            Punkt: 'Coding-Agenten',
            'Laut Quellen': 'Mindestens ein Agenten-CLI, bei dem Sie sich selbst anmelden, etwa Claude Code oder Codex',
          },
          {
            Punkt: 'Sprache',
            'Laut Quellen': 'Live-Anrufe brauchen einen Echtzeit-Sprachanbieter; Weckwort und Diktat können lokal laufen',
          },
          {
            Punkt: 'Internet',
            'Laut Quellen': 'Für Anbieter, Plugins und Update-Prüfung; Ollama mit lokaler Sprache braucht keinen Cloud-KI-Verkehr',
          },
        ],
        note: 'Die Hardware-Anforderungen hängen vom gewählten lokalen Modell ab; die Quellen nennen für Dodaios selbst keine Mindestwerte.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt stammt von der Website oder der README; keiner wurde hier getestet.**',
        ],
        items: [
          '**Aufträge.** Ein Assistent schreibt je Agent einen eigenen Auftrag mit Kontext und Abschlusskriterien; jeden Auftrag können Sie im Thread des Agenten lesen.',
          '**Zehn Coding-Agenten.** Claude Code, Codex, Cursor CLI, OpenCode, Kimi Code, GLM Coding Plan, Grok Build, Antigravity, DeepSeek Harness und Devin sowie eigene CLIs.',
          '**Arbeitsbereich.** Threads und ein Terminal-Raster mit vier Feldern, Git-Worktrees per Klick, SSH-Hosts und eine Review-Ansicht, die Reviews erst nach Ihrem Klick an GitHub sendet.',
          '**Geprüfte Ergebnisse.** Gemeldete Arbeit wird mit dem verglichen, was der Lauf hinterlassen hat; ein volles Urteil liest zusätzlich den Diff und die GitHub-Checks.',
          '**Lokale Modelle.** Ollama oder ein lokaler OpenAI-kompatibler Server kann den Assistenten bedienen; mit lokalem Weckwort und lokaler Spracherkennung fällt laut Website kein Cloud-KI-Verkehr an.',
          '**Plugins und Sicherheitsschranke.** 17 Plugins, beliebige MCP-Server, 22 Kommandozeilenwerkzeuge hinter einer vierstufigen Schranke mit 113 abgelehnten Mustern.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut [Architekturseite](https://dodaios.ai/architecture/) liegen Chats, Markdown-Gedächtnis, Dokumente und Einstellungen als lokale Dateien vor, ohne Dodaios-Konto und ohne Cloud-Sync.** Der Prompt-Kontext geht an den gewählten Modellanbieter, nie an einen Dodaios-Cloud-Server. API-Schlüssel und Token liegen im Schlüsselbund des Betriebssystems.',
          'Weiterer Netzwerkverkehr: eine Update-Prüfung bei GitHub Releases, Plugins und Kommandozeilenwerkzeuge, die mit Ihren verbundenen Diensten sprechen, sowie ein Token-Broker unter token.personaljarvis.ai bei Cloudflare, der die Anmeldung für Google, Slack und Figma abwickelt, laut Seite aber nie Chats oder Dateien sieht. Die Seite sagt, die App enthalte keinerlei Telemetrie, Analysen oder Absturz-Uploads. Die [Datenschutzerklärung](https://dodaios.ai/privacy/) betrifft die Website, die keine Cookies setzt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr der App nicht untersucht. Impressum und Datenschutzerklärung nennen eine Betreiberadresse in Deutschland.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Entwickler, die bereits Claude Code, Codex oder Ähnliches bezahlen** und Aufträge, Worktrees und Ergebnisse in einem Fenster wollen.',
          '**Menschen, die für den Assistenten eine lokale Ollama-Option wünschen** und Cloud-Agenten fürs Programmieren behalten.',
          '**Teams, die Agentenarbeit auf GitHub prüfen** und eine Review-Ansicht neben dem Posteingang möchten.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Qualität der Aufträge und Tempo.** Die Demo auf der Website ist eine Aufzeichnung; PromptQuorum hat keine Agenten laufen lassen.',
          '**Berechtigungsverhalten.** Die Voreinstellung ohne Freigaben und die Sicherheitsschranke beschreibt der Hersteller; beides wurde in der App nicht geprüft.',
          '**Netzwerkverkehr.** Die Aussage, es gebe keine Telemetrie, wurde nicht durch Verkehrsanalyse geprüft.',
          '**Anbieterbedingungen.** Jeder Agent startet über sein offizielles Werkzeug, und laut FAQ folgt die Nutzung den Bedingungen des jeweiligen Anbieters; PromptQuorum hat diese Bedingungen nicht geprüft.',
          '**Plugin-Reife.** Laut Website tragen die meisten Plugins ein Preview-Zeichen, bis Live-Prüfungen dokumentiert sind.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'Werkzeug',
          'Was es ist',
          'Wählen Sie es, wenn',
        ],
        rows: [
          {
            Werkzeug: '[Emdash](/de/power-local-llm/emdash-review)',
            'Was es ist': 'Desktop-Arbeitsbereich, der Coding-Agenten-CLIs parallel startet',
            'Wählen Sie es, wenn': 'Sie einen reinen Multi-Agenten-Arbeitsbereich für Code wollen',
          },
          {
            Werkzeug: '[OpenCode](/de/power-local-llm/opencode-review)',
            'Was es ist': 'Quelloffener Coding-Agent fürs Terminal',
            'Wählen Sie es, wenn': 'Sie einen Agenten im Terminal mit vielen Anbietern wollen',
          },
          {
            Werkzeug: '[Cline](/de/power-local-llm/cline-review)',
            'Was es ist': 'Quelloffener Coding-Agent für Editoren',
            'Wählen Sie es, wenn': 'Sie in VS Code arbeiten und eine Editor-Erweiterung bevorzugen',
          },
        ],
        note: 'Prüfen Sie aktuellen Preis, Lizenz und Plattformen jeweils auf der Seite des Projekts; keines dieser Werkzeuge wurde gegen Dodaios getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Dodaios kostenlos?',
            a: 'Die App ist kostenlos und quelloffen unter Apache-2.0, ohne Dodaios-Konto und ohne Bezahltarif. Sie zahlen Ihren eigenen Modell- oder Coding-Agenten-Anbieter oder nutzen lokale Ollama-Modelle.',
          },
          {
            q: 'Bündelt oder verkauft es meine KI-Abos weiter?',
            a: 'Laut FAQ nein: Dodaios verkauft keinen Modellzugang und startet das offizielle Kommandozeilenprogramm jedes Werkzeugs, bei dem Sie sich selbst anmelden. Ihre Nutzung folgt den Bedingungen des jeweiligen Anbieters.',
          },
          {
            q: 'Läuft es komplett offline?',
            a: 'Laut Architekturseite ja für den Assistenten: Mit Ollama oder einem lokalen OpenAI-kompatiblen Server sowie lokalem Weckwort und lokaler Spracherkennung fällt kein Cloud-KI-Verkehr an. Die gestarteten Coding-Agenten rufen weiterhin ihre eigenen Anbieter auf.',
          },
          {
            q: 'Ist der Installer signiert?',
            a: 'Noch nicht. Die Code-Signing-Richtlinie sagt, der Windows-Installer sei unsigniert und die macOS-Images nicht notarisiert, sodass Windows SmartScreen und macOS Gatekeeper beim ersten Start warnen können.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Dodaios ist ein aktueller, aktiv gepflegter, quelloffener Arbeitsbereich, um mehrere Coding-Agenten aus einem Chat zu starten, mit lokaler Ollama-Option, erklärtem Verzicht auf Telemetrie und einer offenen Liste eigener Grenzen. Dagegen starten neue Chats ohne Freigaben, die Installer sind unsigniert, die Schnellinstallation leitet ein Skript in Ihre Shell, und PromptQuorum hat nichts davon getestet. Geeignet für Entwickler, die schon Coding-Agenten nutzen und einen Nachfrage-Modus einschalten; wer geprüfte Berechtigungen braucht, sollte auf unabhängige Tests warten.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Dodaios-Website](https://dodaios.ai/de/), Produktbeschreibung, FAQ und Vergleichsseite, gelesen am 25. Dezember 2026.',
          '[Architektur und lokale Daten](https://dodaios.ai/architecture/), Datengrenzen und Berechtigungsmodi.',
          '[Code-Signing-Richtlinie](https://dodaios.ai/code-signing/) und [Datenschutzerklärung](https://dodaios.ai/privacy/), zuletzt aktualisiert am 6. Dezember 2026.',
          '[Dodaios-Repository](https://github.com/Dodaios/Dodaios), README und Releases.',
          '[Release 7.3.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1), 21. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Emdash Rezension](/de/power-local-llm/emdash-review), ein Multi-Agenten-Arbeitsbereich für Code.',
          '[OpenCode Rezension](/de/power-local-llm/opencode-review), ein quelloffener Coding-Agent fürs Terminal.',
          '[Cline Rezension](/de/power-local-llm/cline-review), ein Coding-Agent für Editoren.',
          '[Verzeichnis lokaler KI-Software](/de/directory), weitere lokale KI-Werkzeuge.',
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
    theme: 'Coding Assistants',
    title: 'Dodaios: app gratis de agentes de código, permisos abiertos',
    seoTitle: 'Dodaios: app gratis de agentes de código, permisos libres',
    intro: 'Dodaios es una app de escritorio gratuita y de código abierto que convierte una petición vaga en un encargo escrito para cada agente de programación y los ejecuta desde un chat; se llamó Personal Jarvis hasta octubre de 2026. Según su [sitio oficial](https://dodaios.ai/), funciona con tus propios planes, claves de API o modelos locales de Ollama y no envía telemetría. Su [página de arquitectura](https://dodaios.ai/architecture/) añade un valor por defecto que la página de inicio destaca menos: los chats nuevos empiezan sin avisos de aprobación. Esta reseña se basa en el sitio y el repositorio, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Dodaios.',
    metaDescription: 'Dodaios es una app gratuita y de código abierto que ejecuta Claude Code, Codex y otros agentes desde un chat, con Ollama. Chats nuevos sin aprobaciones.',
    twitterDescription: 'Dodaios ejecuta varios agentes de programación desde un chat, gratis y de código abierto, con Ollama. Su documentación dice que los chats nuevos empiezan sin avisos de aprobación.',
    audience: 'Desarrolladores que usan varios agentes de programación y necesitan conocer los requisitos, el modo de permisos por defecto y lo que sale del equipo.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Dodaios',
    targetKeywords: [
      'dodaios',
      'reseña dodaios',
      'personal jarvis dodaios',
      'espacio de trabajo agentes de código',
      'usar claude code y codex juntos',
      'dodaios ollama',
      'ide agéntico código abierto',
    ],
    current_models_mentioned: [
      'Claude Code',
      'Codex',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Ollama',
    ],
    leadAnswerBlock: '**Dodaios es una app de escritorio gratuita y de código abierto para Windows, macOS y Linux que escribe un encargo para cada agente de programación, ejecuta agentes como Claude Code y Codex en paralelo y también funciona con modelos locales de Ollama.** **Su documentación dice que los chats nuevos empiezan en un modo sin avisos de aprobación, así que activa un modo con preguntas antes de dejar que los agentes actúen.**',
    quickAnswerTop: {
      es: {
        question: '¿Dodaios es local y envía telemetría?',
        answer: 'Según el creador, los chats, la memoria y los ajustes siguen siendo archivos locales y la app no contiene telemetría, analítica ni envíos de fallos. Los prompts siguen yendo al proveedor de modelos que elijas, salvo que uses Ollama u otro servidor local.',
        bullets: [
          'Necesita Windows, macOS o Linux con glibc de 64 bits, Python 3.11 a 3.14 y Git; el instalador obtiene lo que falte.',
          'La app es gratuita bajo Apache-2.0; pagas a tu propio proveedor de modelos o agentes.',
          'Los chats nuevos empiezan sin avisos de aprobación, según la página de arquitectura.',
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
        label: 'Antes de instalar Dodaios',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Dodaios?',
        anchor: 'what-is-dodaios',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Funciones confirmadas por las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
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
            text: 'Dodaios es una app de escritorio gratuita y de código abierto que redacta encargos para agentes de programación, los ejecuta en paralelo en un mismo espacio de trabajo y revisa lo que informan.',
          },
          {
            type: 'plain-terms',
            text: 'Describes lo que quieres con palabras sencillas, Dodaios escribe un encargo aparte para cada agente, como Claude Code o Codex, los lanza en su propio worktree de Git y te dice qué cambió cada uno.',
          },
        ],
        items: [
          'Mantenimiento: la versión 7.3.1 se [publicó](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1) el 21 de diciembre de 2026, así que no aplica el aviso de proyecto abandonado.',
          'Agentes: diez agentes de programación integrados, entre ellos Claude Code, Codex y OpenCode, cada uno a través de su propia herramienta oficial de línea de comandos en la que inicias sesión tú.',
          'Licencia: Apache-2.0; las versiones hasta 1.6.0 y la 5.7.0 siguen bajo MIT, según el sitio.',
          'Operador: el [aviso legal](https://dodaios.ai/imprint/) nombra a un operador particular en Alemania; el sitio cita a los colaboradores de Dodaios.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Todo lo de aquí viene del sitio de Dodaios y de su repositorio. PromptQuorum no ha ejecutado Dodaios, así que no se valoran la calidad de los encargos, la velocidad ni la facilidad de uso.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Dodaios',
        content: [
          '**Activa un modo con preguntas y revisa el instalador antes de dejar que los agentes trabajen en un repositorio real.**',
        ],
        items: [
          'Lo que la página de inicio destaca menos: la [página de arquitectura](https://dodaios.ai/architecture/) dice que un chat nuevo se abre en el modo Bypass permissions, donde nada se detiene a preguntar; los modos Ask before acting, Auto-accept edits y Always ask añaden tarjetas de aprobación, y cuatro límites estrictos (mover dinero, credenciales, borrado permanente, primer contacto con alguien nuevo) siempre esperan confirmación.',
          'Límite: las imágenes de macOS no están notarizadas por Apple y el instalador de Windows aún no está firmado, así que los sistemas avisan al primer arranque ([política de firma de código](https://dodaios.ai/code-signing/)).',
          'Ten cuidado: la instalación rápida es un comando de una línea que pasa un script de GitHub a tu shell; la página de versiones también ofrece instaladores y sumas de comprobación que puedes verificar antes.',
          'Alternativas: [Emdash](/es/power-local-llm/emdash-review), [OpenCode](/es/power-local-llm/opencode-review) o [Cline](/es/power-local-llm/cline-review), comparadas abajo.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Dodaios.',
      },
      overview: {
        id: 'what-is-dodaios',
        title: '¿Qué es Dodaios?',
        content: [
          '**Dodaios es un espacio de trabajo de escritorio en el que un asistente convierte una petición vaga en un encargo para cada agente de programación, lanza los agentes e informa de lo que cambiaron.** Según la [página de inicio](https://dodaios.ai/), los encargos indican qué cambiar, qué dejar intacto y cómo saber que está hecho, y el resultado se contrasta con lo que dejó la ejecución, por ejemplo si las pruebas se ejecutaron.',
          'La misma app ofrece, según el sitio, una cuadrícula de terminales, worktrees de Git, una vista de revisión de código conectada a GitHub, voz con palabra de activación local, 17 plugins, 22 herramientas de línea de comandos y 24 archivos de skills. Funciona en tu equipo o como servidor sin interfaz con `dodaios serve`, y el creador dice que no hay cuenta de Dodaios ni plan de pago. El proyecto se llamó Personal Jarvis hasta octubre de 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Dodaios se instala con un comando o desde los instaladores de su página de versiones; no hay app de tienda.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Un comando',
            'Cómo obtenerlo': '[Instrucciones de instalación](https://dodaios.ai/), script de shell para macOS y Linux, script de PowerShell para Windows',
          },
          {
            'Opción': 'Windows',
            'Cómo obtenerlo': '[Releases](https://github.com/Dodaios/Dodaios/releases), Dodaios-Setup-x64.exe, aún sin firma de código',
          },
          {
            'Opción': 'Mac',
            'Cómo obtenerlo': '[Releases](https://github.com/Dodaios/Dodaios/releases), DMG para Apple Silicon e Intel, sin notarizar',
          },
          {
            'Opción': 'Linux',
            'Cómo obtenerlo': '[Releases](https://github.com/Dodaios/Dodaios/releases), AppImage y .deb',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[dodaios.ai](https://dodaios.ai/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[Dodaios/Dodaios](https://github.com/Dodaios/Dodaios), Apache-2.0',
          },
          {
            'Opción': 'Móvil',
            'Cómo obtenerlo': 'Sin app nativa; una app web servida por tu equipo o por dodaios serve',
          },
        ],
        note: 'La última versión es la [7.3.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1), publicada el 21 de diciembre de 2026. El sitio dice que la validación en vivo registrada es la de Windows 11; los instaladores de macOS y Linux salen con cada versión.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Dodaios necesita un sistema de 64 bits, Python y Git, y al menos un modelo o agente de programación que conectar.**',
        ],
        columns: [
          'Elemento',
          'Según las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema',
            'Según las fuentes': 'Windows de 64 bits, macOS (con Xcode Command Line Tools) o Linux con glibc',
          },
          {
            Elemento: 'Entorno',
            'Según las fuentes': 'Python 3.11 a 3.14 y Git; el instalador obtiene Python si falta y ofrece instalar Git',
          },
          {
            Elemento: 'Modelos',
            'Según las fuentes': 'Una clave de API, un plan en el que inicias sesión, u Ollama local o un servidor local compatible con OpenAI',
          },
          {
            Elemento: 'Agentes',
            'Según las fuentes': 'Al menos una CLI de agente en la que inicies sesión tú, como Claude Code o Codex',
          },
          {
            Elemento: 'Voz',
            'Según las fuentes': 'Las llamadas en vivo necesitan un proveedor de voz en tiempo real; la palabra de activación y el dictado pueden ser locales',
          },
          {
            Elemento: 'Internet',
            'Según las fuentes': 'Para proveedores, plugins y comprobación de actualizaciones; Ollama con voz local no necesita tráfico de IA en la nube',
          },
        ],
        note: 'Los requisitos de hardware dependen del modelo local que elijas; las fuentes no indican un mínimo para Dodaios en sí.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto viene del sitio o del README; ninguno se ha probado aquí.**',
        ],
        items: [
          '**Encargos.** Un asistente escribe un encargo por agente con contexto y criterios de finalización, y puedes leer cada encargo en el hilo del agente.',
          '**Diez agentes de programación.** Claude Code, Codex, Cursor CLI, OpenCode, Kimi Code, GLM Coding Plan, Grok Build, Antigravity, DeepSeek Harness y Devin, además de CLI personalizadas.',
          '**Espacio de trabajo.** Hilos y una cuadrícula de cuatro terminales, worktrees de Git con un clic, hosts SSH y una vista de revisión que envía las revisiones a GitHub cuando pulsas el botón.',
          '**Resultados comprobados.** El trabajo informado se contrasta con lo que dejó la ejecución; un veredicto completo lee además el diff y las comprobaciones de GitHub.',
          '**Modelos locales.** Ollama o un servidor local compatible con OpenAI puede servir al asistente; con palabra de activación y voz a texto locales, el sitio dice que no hay tráfico de IA en la nube.',
          '**Plugins y barrera de seguridad.** 17 plugins, cualquier servidor MCP y 22 herramientas de línea de comandos tras una barrera de cuatro niveles con 113 patrones rechazados.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la [página de arquitectura](https://dodaios.ai/architecture/), los chats, la memoria en Markdown, los documentos y los ajustes viven como archivos locales, sin cuenta de Dodaios ni sincronización en la nube.** El contexto del prompt va al proveedor de modelos que eliges, nunca a un servidor en la nube de Dodaios. Las claves de API y los tokens están en el llavero del sistema operativo.',
          'Otro uso de red: una comprobación de actualizaciones en GitHub Releases, plugins y herramientas de línea de comandos que hablan con los servicios que conectes, y un intermediario de tokens en token.personaljarvis.ai, en Cloudflare, que gestiona el inicio de sesión de Google, Slack y Figma pero, según la página, nunca ve chats ni archivos. La página dice que la app no contiene telemetría, analítica ni envíos de fallos. La [política de privacidad](https://dodaios.ai/privacy/) cubre el sitio web, que no usa cookies.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del creador, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red de la app. El aviso legal y la política de privacidad dan una dirección de operador en Alemania.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Desarrolladores que ya pagan Claude Code, Codex o similares** y quieren encargos, worktrees y resultados en una sola ventana.',
          '**Quienes quieren una opción local con Ollama** para el asistente y mantener agentes en la nube para programar.',
          '**Equipos que revisan el trabajo de los agentes en GitHub** y quieren una vista de revisión junto a su bandeja.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Calidad de los encargos y velocidad.** La demo del sitio es una grabación; PromptQuorum no ejecutó ningún agente.',
          '**Comportamiento de permisos.** El valor por defecto sin aprobaciones y la barrera de seguridad los describe el creador; ninguno se comprobó en la app.',
          '**Tráfico de red.** La afirmación de que no hay telemetría no se comprobó inspeccionando el tráfico.',
          '**Condiciones de los proveedores.** Cada agente se lanza con su herramienta oficial y las preguntas frecuentes dicen que el uso sigue las condiciones de cada proveedor; PromptQuorum no revisó esas condiciones.',
          '**Madurez de los plugins.** El sitio dice que la mayoría de los plugins llevan una insignia de Preview hasta que se registren comprobaciones en vivo.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Herramienta',
          'Qué es',
          'Elígela cuando',
        ],
        rows: [
          {
            Herramienta: '[Emdash](/es/power-local-llm/emdash-review)',
            'Qué es': 'Espacio de escritorio que ejecuta CLI de agentes de programación en paralelo',
            'Elígela cuando': 'quieres un espacio multiagente solo para código',
          },
          {
            Herramienta: '[OpenCode](/es/power-local-llm/opencode-review)',
            'Qué es': 'Agente de programación de código abierto para la terminal',
            'Elígela cuando': 'quieres un agente en la terminal con muchos proveedores',
          },
          {
            Herramienta: '[Cline](/es/power-local-llm/cline-review)',
            'Qué es': 'Agente de programación de código abierto para editores',
            'Elígela cuando': 'trabajas en VS Code y prefieres una extensión del editor',
          },
        ],
        note: 'Revisa el precio, la licencia y las plataformas actuales en la página de cada proyecto; ninguna de estas herramientas se probó frente a Dodaios.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Dodaios es gratis?',
            a: 'La app es gratuita y de código abierto bajo Apache-2.0, sin cuenta de Dodaios ni plan de pago. Pagas a tu propio proveedor de modelos o de agentes de programación, o usas modelos locales de Ollama.',
          },
          {
            q: '¿Agrupa o revende mis suscripciones de IA?',
            a: 'Según las preguntas frecuentes, no: Dodaios no vende acceso a modelos y lanza el programa oficial de línea de comandos de cada herramienta, donde inicias sesión tú. Tu uso sigue las condiciones de cada proveedor.',
          },
          {
            q: '¿Funciona totalmente sin conexión?',
            a: 'Según la página de arquitectura, sí para el asistente: con Ollama o un servidor local compatible con OpenAI, más palabra de activación y voz a texto locales, no hay tráfico de IA en la nube. Los agentes de programación que lances siguen llamando a sus propios proveedores.',
          },
          {
            q: '¿El instalador está firmado?',
            a: 'Todavía no. La política de firma de código dice que el instalador de Windows no está firmado y las imágenes de macOS no están notarizadas, así que Windows SmartScreen y Gatekeeper de macOS pueden avisar al primer arranque.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Dodaios es un espacio de trabajo reciente, con actualizaciones activas y de código abierto para ejecutar varios agentes de programación desde un chat, con opción local de Ollama, un diseño declarado sin telemetría y una lista franca de sus propios límites. En contra, los chats nuevos empiezan sin aprobaciones, los instaladores no están firmados, la instalación rápida pasa un script a tu shell y PromptQuorum no probó nada. Encaja con desarrolladores que ya usan agentes de programación y activarán un modo con preguntas; quien necesite permisos auditados debería esperar pruebas independientes.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio de Dodaios](https://dodaios.ai/), descripción, preguntas frecuentes y página de comparación, leídos el 25 de diciembre de 2026.',
          '[Arquitectura y datos locales](https://dodaios.ai/architecture/), límites de datos y modos de permisos.',
          '[Política de firma de código](https://dodaios.ai/code-signing/) y [política de privacidad](https://dodaios.ai/privacy/), actualizadas por última vez el 6 de diciembre de 2026.',
          '[Repositorio de Dodaios](https://github.com/Dodaios/Dodaios), README y versiones.',
          '[Versión 7.3.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1), 21 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Emdash](/es/power-local-llm/emdash-review), un espacio multiagente de programación.',
          '[Reseña de OpenCode](/es/power-local-llm/opencode-review), un agente de programación de código abierto para la terminal.',
          '[Reseña de Cline](/es/power-local-llm/cline-review), un agente de programación para editores.',
          '[Directorio de software de IA local](/es/directory), más herramientas de IA local.',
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
    theme: 'Coding Assistants',
    title: 'Dodaios : appli gratuite d\'agents de code, droits ouverts',
    seoTitle: 'Dodaios : appli gratuite d\'agents de code, droits ouverts',
    intro: 'Dodaios est une application de bureau gratuite et open source qui transforme une demande approximative en consigne écrite pour chaque agent de programmation et les lance depuis une seule conversation ; elle s\'appelait Personal Jarvis jusqu\'en octobre 2026. Selon son [site officiel](https://dodaios.ai/), elle fonctionne avec vos propres forfaits, clés d\'API ou modèles Ollama locaux et n\'envoie aucune télémétrie. Sa [page d\'architecture](https://dodaios.ai/architecture/) ajoute un réglage par défaut que la page d\'accueil met moins en avant : les nouvelles conversations démarrent sans demande d\'approbation. Cet avis repose sur le site et le dépôt, lus le 25 décembre 2026 ; PromptQuorum n\'a ni installé ni testé Dodaios.',
    metaDescription: 'Dodaios est une appli gratuite et open source qui lance Claude Code, Codex et d\'autres agents depuis un chat, avec Ollama. Pas d\'approbation par défaut.',
    twitterDescription: 'Dodaios lance plusieurs agents de code depuis une conversation, gratuit et open source, avec Ollama. Selon sa doc, les nouvelles conversations démarrent sans approbation.',
    audience: 'Développeurs qui utilisent plusieurs agents de code et veulent connaître la configuration requise, le mode d\'autorisation par défaut et ce qui quitte l\'ordinateur.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Dodaios',
    targetKeywords: [
      'dodaios',
      'avis dodaios',
      'personal jarvis dodaios',
      'espace de travail agents de code',
      'utiliser claude code et codex ensemble',
      'dodaios ollama',
      'ide agentique open source',
    ],
    current_models_mentioned: [
      'Claude Code',
      'Codex',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Ollama',
    ],
    leadAnswerBlock: '**Dodaios est une application de bureau gratuite et open source pour Windows, macOS et Linux qui rédige une consigne pour chaque agent de code, lance des agents comme Claude Code et Codex côte à côte et fonctionne aussi avec des modèles Ollama locaux.** **Sa documentation indique que les nouvelles conversations démarrent dans un mode sans demande d\'approbation : activez un mode avec confirmations avant de laisser agir les agents.**',
    quickAnswerTop: {
      fr: {
        question: 'Dodaios est-il local et envoie-t-il de la télémétrie ?',
        answer: 'Selon le créateur, les conversations, la mémoire et les réglages restent des fichiers locaux et l\'application ne contient ni télémétrie, ni analyse, ni envoi de rapports de plantage. Les prompts vont toutefois au fournisseur de modèles choisi, sauf avec Ollama ou un autre serveur local.',
        bullets: [
          'Il faut Windows, macOS ou Linux glibc 64 bits, Python 3.11 à 3.14 et Git ; l\'installateur récupère ce qui manque.',
          'L\'application est gratuite sous Apache-2.0 ; vous payez votre propre fournisseur de modèles ou d\'agents.',
          'Les nouvelles conversations démarrent sans demande d\'approbation, selon la page d\'architecture.',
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
        label: 'Avant d\'installer Dodaios',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu\'est-ce que Dodaios ?',
        anchor: 'what-is-dodaios',
      },
      {
        label: 'L\'obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'À qui il s\'adresse',
        anchor: 'who-should-use',
      },
      {
        label: 'Ce que nous n\'avons pas pu vérifier',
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
            text: 'Dodaios est une application de bureau gratuite et open source qui rédige des consignes pour des agents de code, les lance côte à côte dans un même espace de travail et vérifie ce qu\'ils rapportent.',
          },
          {
            type: 'plain-terms',
            text: 'Vous décrivez ce que vous voulez en mots simples, Dodaios rédige une consigne distincte pour chaque agent, comme Claude Code ou Codex, les démarre dans leur propre worktree Git et vous dit ce que chacun a modifié.',
          },
        ],
        items: [
          'Maintenance : la version 7.3.1 a été [publiée](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1) le 21 décembre 2026, donc aucun avertissement de projet abandonné ne s\'applique.',
          'Agents : dix agents de code intégrés, dont Claude Code, Codex et OpenCode, chacun via son propre outil officiel en ligne de commande où vous vous connectez vous-même.',
          'Licence : Apache-2.0 ; les versions jusqu\'à 1.6.0 et la 5.7.0 restent sous MIT, selon le site.',
          'Exploitant : les [mentions légales](https://dodaios.ai/imprint/) nomment un exploitant privé en Allemagne ; le site cite les contributeurs de Dodaios.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Tout ce qui suit provient du site de Dodaios et de son dépôt. PromptQuorum n\'a pas exécuté Dodaios : la qualité des consignes, la vitesse et la facilité d\'usage ne sont donc pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d\'installer Dodaios',
        content: [
          '**Activez un mode avec confirmations et vérifiez l\'installateur avant de laisser des agents travailler sur un vrai dépôt.**',
        ],
        items: [
          'Ce que la page d\'accueil met moins en avant : la [page d\'architecture](https://dodaios.ai/architecture/) indique qu\'une nouvelle conversation s\'ouvre en mode Bypass permissions, où rien ne s\'interrompt pour demander ; les modes Ask before acting, Auto-accept edits et Always ask ajoutent des cartes d\'approbation, et quatre limites strictes (déplacer de l\'argent, identifiants, suppression définitive, premier contact avec quelqu\'un) attendent toujours une confirmation.',
          'Limite : les images macOS ne sont pas notarisées par Apple et l\'installateur Windows n\'est pas encore signé, si bien que les systèmes avertissent au premier lancement ([politique de signature du code](https://dodaios.ai/code-signing/)).',
          'Attention : l\'installation rapide est une commande d\'une ligne qui envoie un script GitHub dans votre shell ; la page des versions propose aussi des installateurs et des sommes de contrôle à vérifier avant.',
          'Alternatives : [Emdash](/fr/power-local-llm/emdash-review), [OpenCode](/fr/power-local-llm/opencode-review) ou [Cline](/fr/power-local-llm/cline-review), comparés ci-dessous.',
        ],
        note: 'Lu le 25 décembre 2026 ; PromptQuorum n\'a ni installé ni testé Dodaios.',
      },
      overview: {
        id: 'what-is-dodaios',
        title: 'Qu\'est-ce que Dodaios ?',
        content: [
          '**Dodaios est un espace de travail de bureau où un assistant transforme une demande floue en consigne pour chaque agent de code, lance les agents et rapporte ce qu\'ils ont modifié.** Selon la [page d\'accueil](https://dodaios.ai/), les consignes précisent ce qu\'il faut changer, ce qu\'il faut laisser intact et comment savoir que c\'est fini, et le résultat est confronté à ce que l\'exécution a laissé, par exemple si les tests ont tourné.',
          'Selon le site, la même application propose une grille de terminaux, des worktrees Git, une vue de revue de code reliée à GitHub, la voix avec mot d\'activation local, 17 plugins, 22 outils en ligne de commande et 24 fichiers de skills. Elle tourne sur votre ordinateur ou comme serveur sans interface avec `dodaios serve`, et le créateur dit qu\'il n\'y a ni compte Dodaios ni offre payante. Le projet s\'appelait Personal Jarvis jusqu\'en octobre 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'L\'obtenir',
        content: [
          '**Dodaios s\'installe avec une commande ou depuis les installateurs de sa page des versions ; il n\'y a pas d\'application de boutique.**',
        ],
        columns: [
          'Option',
          'Comment l\'obtenir',
        ],
        rows: [
          {
            Option: 'Une commande',
            'Comment l\'obtenir': '[Instructions d\'installation](https://dodaios.ai/), script shell pour macOS et Linux, script PowerShell pour Windows',
          },
          {
            Option: 'Windows',
            'Comment l\'obtenir': '[Releases](https://github.com/Dodaios/Dodaios/releases), Dodaios-Setup-x64.exe, pas encore signé',
          },
          {
            Option: 'Mac',
            'Comment l\'obtenir': '[Releases](https://github.com/Dodaios/Dodaios/releases), DMG pour Apple Silicon et Intel, non notarisé',
          },
          {
            Option: 'Linux',
            'Comment l\'obtenir': '[Releases](https://github.com/Dodaios/Dodaios/releases), AppImage et .deb',
          },
          {
            Option: 'Site web',
            'Comment l\'obtenir': '[dodaios.ai](https://dodaios.ai/)',
          },
          {
            Option: 'Code source',
            'Comment l\'obtenir': '[Dodaios/Dodaios](https://github.com/Dodaios/Dodaios), Apache-2.0',
          },
          {
            Option: 'Téléphone',
            'Comment l\'obtenir': 'Pas d\'application native ; une application web servie par votre ordinateur ou par dodaios serve',
          },
        ],
        note: 'La dernière version est la [7.3.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1), publiée le 21 décembre 2026. Le site indique que la validation en conditions réelles enregistrée concerne Windows 11 ; les installateurs macOS et Linux sortent avec chaque version.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**Dodaios exige un système 64 bits, Python et Git, ainsi qu\'au moins un modèle ou un agent de code à connecter.**',
        ],
        columns: [
          'Élément',
          'Selon les sources',
        ],
        rows: [
          {
            'Élément': 'Système',
            'Selon les sources': 'Windows 64 bits, macOS (avec Xcode Command Line Tools) ou Linux glibc',
          },
          {
            'Élément': 'Exécution',
            'Selon les sources': 'Python 3.11 à 3.14 et Git ; l\'installateur récupère Python s\'il manque et propose d\'installer Git',
          },
          {
            'Élément': 'Modèles',
            'Selon les sources': 'Une clé d\'API, un forfait où vous vous connectez, ou Ollama local ou un serveur local compatible OpenAI',
          },
          {
            'Élément': 'Agents de code',
            'Selon les sources': 'Au moins une CLI d\'agent où vous vous connectez vous-même, comme Claude Code ou Codex',
          },
          {
            'Élément': 'Voix',
            'Selon les sources': 'Les appels en direct exigent un fournisseur de voix en temps réel ; mot d\'activation et dictée peuvent tourner en local',
          },
          {
            'Élément': 'Internet',
            'Selon les sources': 'Pour les fournisseurs, plugins et vérifications de mise à jour ; Ollama avec voix locale n\'a pas de trafic d\'IA dans le cloud',
          },
        ],
        note: 'La configuration matérielle dépend du modèle local choisi ; les sources n\'indiquent aucun minimum pour Dodaios lui-même.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point provient du site ou du README ; aucun n\'a été testé ici.**',
        ],
        items: [
          '**Consignes.** Un assistant rédige une consigne par agent avec contexte et critères d\'achèvement, et vous pouvez lire chacune dans le fil de l\'agent.',
          '**Dix agents de code.** Claude Code, Codex, Cursor CLI, OpenCode, Kimi Code, GLM Coding Plan, Grok Build, Antigravity, DeepSeek Harness et Devin, plus des CLI personnalisées.',
          '**Espace de travail.** Fils et grille de quatre terminaux, worktrees Git en un clic, hôtes SSH et vue de revue qui n\'envoie les revues à GitHub que lorsque vous appuyez sur le bouton.',
          '**Résultats vérifiés.** Le travail rapporté est confronté à ce que l\'exécution a laissé ; un verdict complet lit aussi le diff et les vérifications GitHub.',
          '**Modèles locaux.** Ollama ou un serveur local compatible OpenAI peut servir l\'assistant ; avec mot d\'activation et reconnaissance vocale locaux, le site dit qu\'il n\'y a pas de trafic d\'IA dans le cloud.',
          '**Plugins et barrière de sécurité.** 17 plugins, tout serveur MCP, 22 outils en ligne de commande derrière une barrière à quatre niveaux avec 113 motifs refusés.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la [page d\'architecture](https://dodaios.ai/architecture/), les conversations, la mémoire en Markdown, les documents et les réglages sont des fichiers locaux, sans compte Dodaios ni synchronisation cloud.** Le contexte du prompt va au fournisseur de modèles choisi, jamais à un serveur cloud de Dodaios. Clés d\'API et jetons sont dans le trousseau du système.',
          'Autres usages du réseau : une vérification de mise à jour auprès de GitHub Releases, des plugins et outils en ligne de commande qui parlent aux services connectés, et un courtier de jetons sur token.personaljarvis.ai, chez Cloudflare, qui gère la connexion à Google, Slack et Figma mais, selon la page, ne voit jamais conversations ni fichiers. La page dit que l\'application ne contient ni télémétrie, ni analyse, ni envoi de rapports de plantage. La [politique de confidentialité](https://dodaios.ai/privacy/) couvre le site web, qui ne dépose aucun cookie.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations du créateur, pas des résultats d\'audit. PromptQuorum n\'a pas inspecté le trafic réseau de l\'application. Les mentions légales et la politique de confidentialité donnent une adresse d\'exploitant en Allemagne.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s\'adresse',
        items: [
          '**Les développeurs qui paient déjà Claude Code, Codex ou équivalent** et veulent consignes, worktrees et résultats dans une seule fenêtre.',
          '**Ceux qui veulent une option Ollama locale** pour l\'assistant tout en gardant des agents cloud pour coder.',
          '**Les équipes qui relisent le travail des agents sur GitHub** et veulent une vue de revue à côté de leur boîte de réception.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'Ce que nous n\'avons pas pu vérifier',
        items: [
          '**Qualité des consignes et vitesse.** La démo du site est un enregistrement ; PromptQuorum n\'a lancé aucun agent.',
          '**Comportement des autorisations.** Le réglage par défaut sans approbation et la barrière de sécurité sont décrits par le créateur ; aucun n\'a été vérifié dans l\'application.',
          '**Trafic réseau.** L\'affirmation d\'une absence de télémétrie n\'a pas été vérifiée en inspectant le trafic.',
          '**Conditions des fournisseurs.** Chaque agent démarre via son outil officiel et la FAQ dit que l\'usage suit les conditions de chaque fournisseur ; PromptQuorum n\'a pas examiné ces conditions.',
          '**Maturité des plugins.** Le site dit que la plupart des plugins portent un badge Preview tant que les vérifications en conditions réelles ne sont pas enregistrées.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Outil',
          'Ce que c\'est',
          'À choisir si',
        ],
        rows: [
          {
            Outil: '[Emdash](/fr/power-local-llm/emdash-review)',
            'Ce que c\'est': 'Espace de bureau qui lance des CLI d\'agents de code en parallèle',
            'À choisir si': 'vous voulez un espace multi-agents réservé au code',
          },
          {
            Outil: '[OpenCode](/fr/power-local-llm/opencode-review)',
            'Ce que c\'est': 'Agent de code open source pour le terminal',
            'À choisir si': 'vous voulez un agent dans le terminal avec de nombreux fournisseurs',
          },
          {
            Outil: '[Cline](/fr/power-local-llm/cline-review)',
            'Ce que c\'est': 'Agent de code open source pour les éditeurs',
            'À choisir si': 'vous travaillez dans VS Code et préférez une extension',
          },
        ],
        note: 'Vérifiez prix, licence et plateformes actuels sur la page de chaque projet ; aucun de ces outils n\'a été testé face à Dodaios.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Dodaios est-il gratuit ?',
            a: 'L\'application est gratuite et open source sous Apache-2.0, sans compte Dodaios ni offre payante. Vous payez votre propre fournisseur de modèles ou d\'agents de code, ou utilisez des modèles Ollama locaux.',
          },
          {
            q: 'Regroupe-t-il ou revend-il mes abonnements d\'IA ?',
            a: 'Selon la FAQ, non : Dodaios ne vend aucun accès à des modèles et lance le programme officiel en ligne de commande de chaque outil, où vous vous connectez vous-même. Votre usage suit les conditions de chaque fournisseur.',
          },
          {
            q: 'Fonctionne-t-il entièrement hors ligne ?',
            a: 'Selon la page d\'architecture, oui pour l\'assistant : avec Ollama ou un serveur local compatible OpenAI, plus mot d\'activation et reconnaissance vocale locaux, il n\'y a pas de trafic d\'IA dans le cloud. Les agents de code que vous lancez appellent toujours leurs propres fournisseurs.',
          },
          {
            q: 'L\'installateur est-il signé ?',
            a: 'Pas encore. La politique de signature du code indique que l\'installateur Windows n\'est pas signé et que les images macOS ne sont pas notarisées : Windows SmartScreen et macOS Gatekeeper peuvent donc avertir au premier lancement.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Dodaios est un espace de travail récent, activement mis à jour et open source pour lancer plusieurs agents de code depuis une conversation, avec une option Ollama locale, une conception sans télémétrie annoncée et une liste franche de ses propres limites. En revanche, les nouvelles conversations démarrent sans approbation, les installateurs ne sont pas signés, l\'installation rapide envoie un script dans votre shell et PromptQuorum n\'a rien testé. Il convient aux développeurs qui utilisent déjà des agents de code et activeront un mode avec confirmations ; qui exige des autorisations auditées doit attendre des tests indépendants.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Dodaios](https://dodaios.ai/), description, FAQ et page de comparaison, lus le 25 décembre 2026.',
          '[Architecture et données locales](https://dodaios.ai/architecture/), limites de données et modes d\'autorisation.',
          '[Politique de signature du code](https://dodaios.ai/code-signing/) et [politique de confidentialité](https://dodaios.ai/privacy/), mises à jour le 6 décembre 2026.',
          '[Dépôt de Dodaios](https://github.com/Dodaios/Dodaios), README et versions.',
          '[Version 7.3.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1), 21 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis Emdash](/fr/power-local-llm/emdash-review), un espace multi-agents pour le code.',
          '[Avis OpenCode](/fr/power-local-llm/opencode-review), un agent de code open source pour le terminal.',
          '[Avis Cline](/fr/power-local-llm/cline-review), un agent de code pour les éditeurs.',
          '[Répertoire des logiciels d\'IA locale](/fr/directory), d\'autres outils d\'IA locale.',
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
    theme: 'Coding Assistants',
    title: 'Dodaios：無料のコーディングエージェント用アプリ、権限は開放が初期値',
    seoTitle: 'Dodaios：無料のコーディングエージェント用アプリ、権限は開放が初期値',
    intro: 'Dodaiosは、ざっくりした依頼を各コーディングエージェント向けの指示書に変え、1つのチャットからエージェントを動かす、無料のオープンソースのデスクトップアプリです。2026年10月まではPersonal Jarvisという名前でした。[公式サイト](https://dodaios.ai/)によると、自分のプラン、APIキー、ローカルのOllamaモデルで動き、テレメトリーは送りません。[アーキテクチャのページ](https://dodaios.ai/architecture/)には、トップページでは目立たない初期設定があり、新しいチャットは承認の確認なしで始まります。本レビューは2026年12月25日に確認したサイトとリポジトリに基づいており、PromptQuorumはDodaiosをインストールも検証もしていません。',
    metaDescription: 'Dodaiosは、Claude CodeやCodexなどを1つのチャットから動かす無料のオープンソースアプリで、Ollamaに対応。新しいチャットは承認なしで始まります。',
    twitterDescription: 'Dodaiosは複数のコーディングエージェントを1つのチャットから動かす無料のオープンソースアプリ。Ollama対応で、新しいチャットは承認なしで始まります。',
    audience: '複数のコーディングエージェントを使う開発者で、動作環境、初期の権限モード、外部に出るデータを知りたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Dodaios レビュー',
    targetKeywords: [
      'dodaios',
      'dodaios レビュー',
      'personal jarvis dodaios',
      'コーディングエージェント ワークスペース',
      'claude code codex 併用',
      'dodaios ollama',
      'エージェント型IDE オープンソース',
    ],
    current_models_mentioned: [
      'Claude Code',
      'Codex',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Ollama',
    ],
    leadAnswerBlock: '**Dodaiosは、各コーディングエージェント向けの指示書を書き、Claude CodeやCodexなどを並べて動かし、ローカルのOllamaモデルにも対応する、Windows、macOS、Linux用の無料のオープンソースのデスクトップアプリです。** **ドキュメントによると新しいチャットは承認の確認がないモードで始まるため、エージェントを動かす前に確認ありのモードに切り替えてください。**',
    quickAnswerTop: {
      ja: {
        question: 'Dodaiosはローカルで動き、テレメトリーを送りますか？',
        answer: '作者によると、チャット、メモリ、設定はローカルのファイルとして残り、アプリにはテレメトリー、分析、クラッシュ送信がありません。ただしプロンプトは、Ollamaなどのローカルサーバーでなければ選んだモデルプロバイダーに送られます。',
        bullets: [
          '64ビットのWindows、macOS、glibc系Linux、Python 3.11〜3.14、Gitが必要で、足りないものはインストーラーが取得します。',
          'アプリはApache-2.0で無料です。費用はご自身のモデルやエージェントの提供元に払います。',
          'アーキテクチャのページによると、新しいチャットは承認の確認なしで始まります。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡潔な回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Dodaiosをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Dodaiosとは',
        anchor: 'what-is-dodaios',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '動作要件',
        anchor: 'requirements',
      },
      {
        label: '出典で確認できた機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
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
        label: '競合と代替候補',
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
            text: 'Dodaiosは、コーディングエージェント向けの指示書を書き、1つの作業スペースで並べて動かし、報告内容を確認する、無料のオープンソースのデスクトップアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'やりたいことを普通の言葉で伝えると、DodaiosがClaude CodeやCodexなどエージェントごとに別々の指示を書き、それぞれ専用のGit worktreeで起動して、何を変更したかを報告します。',
          },
        ],
        items: [
          'メンテナンス：バージョン7.3.1は2026年12月21日に[公開](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1)されており、更新停止の警告は不要です。',
          'エージェント：Claude Code、Codex、OpenCodeなど10個を内蔵し、それぞれ公式のコマンドラインツール経由で、ログインは自分で行います。',
          'ライセンス：Apache-2.0。サイトによると1.6.0までと5.7.0はMITのままです。',
          '運営者：[運営者情報](https://dodaios.ai/imprint/)にはドイツの個人運営者が記載され、サイトではDodaiosの貢献者がクレジットされています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'ここに書いた内容はDodaiosのサイトとリポジトリに基づきます。PromptQuorumはDodaiosを動かしていないため、指示書の質、速度、使いやすさは評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Dodaiosをインストールする前に',
        content: [
          '**実際のリポジトリでエージェントを動かす前に、確認ありのモードに切り替え、インストーラーを確認してください。**',
        ],
        items: [
          'トップページでは目立たない点：[アーキテクチャのページ](https://dodaios.ai/architecture/)によると、新しいチャットはBypass permissionsモードで始まり、何も確認されません。Ask before acting、Auto-accept edits、Always askの各モードでは承認カードが加わり、送金、認証情報、完全削除、初めての相手への連絡の4つの上限は常に確認を待ちます。',
          '制限：macOS用イメージはAppleの公証を受けておらず、Windowsのインストーラーもまだコード署名がないため、初回起動時に警告が出ます（[コード署名ポリシー](https://dodaios.ai/code-signing/)）。',
          '注意：クイックインストールはGitHubのスクリプトをシェルに渡す1行のコマンドです。リリースのページにはインストーラーとチェックサムもあり、事前に確認できます。',
          '代替：[Emdash](/ja/power-local-llm/emdash-review)、[OpenCode](/ja/power-local-llm/opencode-review)、[Cline](/ja/power-local-llm/cline-review)を下で比較します。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはDodaiosをインストールも検証もしていません。',
      },
      overview: {
        id: 'what-is-dodaios',
        title: 'Dodaiosとは',
        content: [
          '**Dodaiosは、アシスタントがざっくりした依頼を各コーディングエージェント向けの指示書に変え、エージェントを起動して変更内容を報告するデスクトップの作業スペースです。** [トップページ](https://dodaios.ai/)によると、指示書には変えること、触れないこと、完了の見分け方が書かれ、結果はテストが実行されたかなど、実行後に残ったものと突き合わせて確認されます。',
          'サイトによると、同じアプリにターミナルのグリッド、Git worktree、GitHubと連携するコードレビュー画面、ローカルのウェイクワードによる音声、17のプラグイン、22のコマンドラインツール、24のスキルファイルがあります。パソコン上でも、`dodaios serve`によるサーバーとしても動かせ、作者はDodaiosのアカウントも有料プランもないと述べています。プロジェクトは2026年10月までPersonal Jarvisという名前でした。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Dodaiosは、1つのコマンド、またはリリースのページのインストーラーで導入します。ストアアプリはありません。**',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': '1コマンド',
            '入手先': '[インストール手順](https://dodaios.ai/)、macOSとLinuxはシェルスクリプト、WindowsはPowerShellスクリプト',
          },
          {
            '項目': 'Windows',
            '入手先': '[Releases](https://github.com/Dodaios/Dodaios/releases)、Dodaios-Setup-x64.exe、コード署名はまだありません',
          },
          {
            '項目': 'Mac',
            '入手先': '[Releases](https://github.com/Dodaios/Dodaios/releases)、Apple SiliconとIntel用DMG、公証なし',
          },
          {
            '項目': 'Linux',
            '入手先': '[Releases](https://github.com/Dodaios/Dodaios/releases)、AppImageと.deb',
          },
          {
            '項目': '公式サイト',
            '入手先': '[dodaios.ai](https://dodaios.ai/)',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[Dodaios/Dodaios](https://github.com/Dodaios/Dodaios)、Apache-2.0',
          },
          {
            '項目': 'スマートフォン',
            '入手先': 'ネイティブアプリなし。パソコンまたはdodaios serveが配信するWebアプリ',
          },
        ],
        note: '最新版は2026年12月21日公開の[7.3.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1)です。サイトによると、記録された実機での確認はWindows 11で、macOSとLinuxのインストーラーは毎回のリリースに含まれます。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**Dodaiosには、64ビットのシステム、PythonとGit、そして接続するモデルまたはコーディングエージェントが少なくとも1つ必要です。**',
        ],
        columns: [
          '項目',
          '出典の記載',
        ],
        rows: [
          {
            '項目': 'システム',
            '出典の記載': '64ビットのWindows、macOS（Xcode Command Line Toolsあり）、またはglibc系Linux',
          },
          {
            '項目': '実行環境',
            '出典の記載': 'Python 3.11〜3.14とGit。Pythonが無ければインストーラーが取得し、Gitは導入を案内します',
          },
          {
            '項目': 'モデル',
            '出典の記載': 'APIキー、ログインするプラン、ローカルのOllama、またはOpenAI互換のローカルサーバー',
          },
          {
            '項目': 'エージェント',
            '出典の記載': 'Claude CodeやCodexなど、自分でログインするエージェントのCLIを1つ以上',
          },
          {
            '項目': '音声',
            '出典の記載': 'ライブ通話にはリアルタイム音声のプロバイダーが必要。ウェイクワードと音声入力はローカルで動作可能',
          },
          {
            '項目': 'インターネット',
            '出典の記載': 'プロバイダー、プラグイン、更新確認に使用。ローカルの音声とOllamaならクラウドAI通信はなし',
          },
        ],
        note: 'ハードウェア要件は選ぶローカルモデルによります。Dodaios自体の最小要件は出典に記載がありません。',
      },
      features: {
        id: 'key-features',
        title: '出典で確認できた機能',
        content: [
          '**以下はすべてサイトまたはREADMEの記載で、ここでは検証していません。**',
        ],
        items: [
          '**指示書。** アシスタントがエージェントごとに文脈と完了条件のある指示書を書き、各エージェントのスレッドで読めます。',
          '**10のコーディングエージェント。** Claude Code、Codex、Cursor CLI、OpenCode、Kimi Code、GLM Coding Plan、Grok Build、Antigravity、DeepSeek Harness、Devinと、独自のCLI。',
          '**作業スペース。** スレッドと4画面のターミナルグリッド、ワンクリックのGit worktree、SSHホスト、ボタンを押したときだけGitHubにレビューを送るレビュー画面。',
          '**確認された結果。** 報告された作業は実行後に残ったものと突き合わせられ、完全な判定ではdiffとGitHubのチェックも読みます。',
          '**ローカルモデル。** OllamaやローカルのOpenAI互換サーバーでアシスタントを動かせ、サイトによるとローカルのウェイクワードと音声認識を併用すればクラウドAI通信はありません。',
          '**プラグインと安全ゲート。** 17のプラグイン、任意のMCPサーバー、113の拒否パターンを持つ4段階のゲートの内側の22のコマンドラインツール。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**[アーキテクチャのページ](https://dodaios.ai/architecture/)によると、チャット、Markdownのメモリ、ドキュメント、設定はローカルファイルとして保存され、Dodaiosのアカウントもクラウド同期もありません。** プロンプトの文脈は選んだモデルプロバイダーに送られ、Dodaiosのクラウドサーバーには送られません。APIキーとトークンはOSのキーチェーンに保存されます。',
          'その他の通信は、GitHub Releasesでの更新確認、接続したサービスと通信するプラグインやコマンドラインツール、そしてCloudflare上のtoken.personaljarvis.aiにあるトークン中継です。中継はGoogle、Slack、Figmaのサインインを扱いますが、ページによるとチャットやファイルは見ません。ページはアプリにテレメトリー、分析、クラッシュ送信はないと述べています。[プライバシーポリシー](https://dodaios.ai/privacy/)はWebサイトに関するもので、Cookieは使いません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これは作者の説明であり、監査結果ではありません。PromptQuorumはアプリのネットワーク通信を調べていません。運営者情報とプライバシーポリシーには、ドイツの運営者住所が記載されています。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**すでにClaude CodeやCodexなどを契約している開発者**で、指示書、worktree、結果を1つの画面で扱いたい方。',
          '**アシスタントにローカルのOllamaを使いたい方**で、コーディングはクラウドのエージェントに任せる方。',
          '**エージェントの作業をGitHubでレビューするチーム**で、受信トレイの隣にレビュー画面が欲しい方。',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**指示書の質と速度。** サイトのデモは録画です。PromptQuorumはエージェントを動かしていません。',
          '**権限の動作。** 承認なしの初期設定と安全ゲートは作者の説明で、アプリ内では確認していません。',
          '**ネットワーク通信。** テレメトリーがないという説明は、通信を調べて確認していません。',
          '**プロバイダーの規約。** 各エージェントは公式ツール経由で起動され、FAQは利用が各提供元の規約に従うとしています。PromptQuorumはその規約を確認していません。',
          '**プラグインの成熟度。** サイトによると、実機の確認が記録されるまで、ほとんどのプラグインにPreviewの表示が付きます。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替候補',
        columns: [
          'ツール',
          '概要',
          '選ぶ場面',
        ],
        rows: [
          {
            'ツール': '[Emdash](/ja/power-local-llm/emdash-review)',
            '概要': 'コーディングエージェントのCLIを並列で動かすデスクトップの作業スペース',
            '選ぶ場面': 'コード専用のマルチエージェント環境が欲しいとき',
          },
          {
            'ツール': '[OpenCode](/ja/power-local-llm/opencode-review)',
            '概要': 'ターミナル用のオープンソースのコーディングエージェント',
            '選ぶ場面': '多くのプロバイダーに対応した1つのエージェントをターミナルで使いたいとき',
          },
          {
            'ツール': '[Cline](/ja/power-local-llm/cline-review)',
            '概要': 'エディター用のオープンソースのコーディングエージェント',
            '選ぶ場面': 'VS Codeで作業し、拡張機能を好むとき',
          },
        ],
        note: '価格、ライセンス、対応プラットフォームは各プロジェクトのページで最新を確認してください。これらのツールをDodaiosと比べて検証してはいません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Dodaiosは無料ですか？',
            a: 'アプリは無料のオープンソース（Apache-2.0）で、Dodaiosのアカウントも有料プランもありません。費用は、ご自身のモデルやコーディングエージェントの提供元に払うか、ローカルのOllamaモデルを使います。',
          },
          {
            q: '私のAIサブスクリプションをまとめたり転売したりしますか？',
            a: 'FAQによると、しません。Dodaiosはモデルへのアクセスを販売せず、各ツールの公式コマンドラインプログラムを起動し、ログインはご自身で行います。利用は各提供元の規約に従います。',
          },
          {
            q: '完全にオフラインで使えますか？',
            a: 'アーキテクチャのページによると、アシスタントについては可能です。OllamaまたはOpenAI互換のローカルサーバーに、ローカルのウェイクワードと音声認識を組み合わせれば、クラウドAI通信はありません。起動したコーディングエージェントは引き続きそれぞれの提供元を呼び出します。',
          },
          {
            q: 'インストーラーは署名されていますか？',
            a: 'まだです。コード署名ポリシーによると、Windowsのインストーラーは署名されておらず、macOS用イメージは公証されていないため、Windows SmartScreenやmacOSのGatekeeperが初回起動時に警告することがあります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Dodaiosは、複数のコーディングエージェントを1つのチャットから動かす、最近更新されたオープンソースの作業スペースで、ローカルのOllama、テレメトリーなしの設計、自らの制限の率直な一覧を備えています。一方で、新しいチャットは承認なしで始まり、インストーラーは署名されておらず、クイックインストールはスクリプトをシェルに渡し、PromptQuorumは何も検証していません。すでにコーディングエージェントを使い、確認ありのモードに切り替えられる開発者向けで、監査された権限が必要な方は独立した検証を待ってください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Dodaiosサイト](https://dodaios.ai/)、製品説明、FAQ、比較ページ。2026年12月25日に確認。',
          '[アーキテクチャとローカルデータ](https://dodaios.ai/architecture/)、データの境界と権限モード。',
          '[コード署名ポリシー](https://dodaios.ai/code-signing/)と[プライバシーポリシー](https://dodaios.ai/privacy/)、2026年12月6日更新。',
          '[Dodaiosリポジトリ](https://github.com/Dodaios/Dodaios)、READMEとリリース。',
          '[リリース7.3.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1)、2026年12月21日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Emdashレビュー](/ja/power-local-llm/emdash-review)、コード向けのマルチエージェント作業スペース。',
          '[OpenCodeレビュー](/ja/power-local-llm/opencode-review)、ターミナル用のオープンソースのコーディングエージェント。',
          '[Clineレビュー](/ja/power-local-llm/cline-review)、エディター用のコーディングエージェント。',
          '[ローカルAIソフトウェア一覧](/ja/directory)、その他のローカルAIツール。',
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
    theme: 'Coding Assistants',
    title: 'Dodaios: app grátis de agentes de código, permissões abertas',
    seoTitle: 'Dodaios: app grátis de agentes de código, sem aprovações',
    intro: 'O Dodaios é um app de desktop gratuito e de código aberto que transforma um pedido vago em uma tarefa escrita para cada agente de programação e os executa a partir de um chat; chamava-se Personal Jarvis até outubro de 2026. Segundo o [site oficial](https://dodaios.ai/), funciona com seus próprios planos, chaves de API ou modelos locais do Ollama e não envia telemetria. A [página de arquitetura](https://dodaios.ai/architecture/) traz um padrão que a página inicial destaca menos: os chats novos começam sem pedidos de aprovação. Esta análise se baseia no site e no repositório, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Dodaios.',
    metaDescription: 'O Dodaios é um app gratuito e de código aberto que roda Claude Code, Codex e outros agentes em um chat, com Ollama. Chats novos sem aprovações.',
    twitterDescription: 'O Dodaios roda vários agentes de código a partir de um chat, grátis e de código aberto, com Ollama. A documentação diz que chats novos começam sem pedidos de aprovação.',
    audience: 'Desenvolvedores que usam vários agentes de código e precisam conhecer os requisitos, o modo de permissão padrão e o que sai do computador.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Dodaios',
    targetKeywords: [
      'dodaios',
      'análise dodaios',
      'personal jarvis dodaios',
      'espaço de trabalho agentes de código',
      'usar claude code e codex juntos',
      'dodaios ollama',
      'ide agêntica código aberto',
    ],
    current_models_mentioned: [
      'Claude Code',
      'Codex',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Ollama',
    ],
    leadAnswerBlock: '**O Dodaios é um app de desktop gratuito e de código aberto para Windows, macOS e Linux que escreve uma tarefa para cada agente de código, roda agentes como Claude Code e Codex lado a lado e também funciona com modelos locais do Ollama.** **A documentação diz que chats novos começam em um modo sem pedidos de aprovação, então ative um modo com perguntas antes de deixar os agentes agirem.**',
    quickAnswerTop: {
      pt: {
        question: 'O Dodaios é local e envia telemetria?',
        answer: 'Segundo o criador, chats, memória e configurações continuam como arquivos locais e o app não contém telemetria, análises nem envio de falhas. Os prompts ainda vão ao provedor de modelos escolhido, a menos que você use Ollama ou outro servidor local.',
        bullets: [
          'Precisa de Windows, macOS ou Linux com glibc de 64 bits, Python 3.11 a 3.14 e Git; o instalador busca o que faltar.',
          'O app é gratuito sob Apache-2.0; você paga seu próprio provedor de modelos ou agentes.',
          'Chats novos começam sem pedidos de aprovação, segundo a página de arquitetura.',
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
        label: 'Antes de instalar o Dodaios',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Dodaios?',
        anchor: 'what-is-dodaios',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Recursos confirmados pelas fontes',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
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
            text: 'O Dodaios é um app de desktop gratuito e de código aberto que escreve tarefas para agentes de código, roda os agentes lado a lado em um só espaço de trabalho e confere o que eles relatam.',
          },
          {
            type: 'plain-terms',
            text: 'Você descreve o que quer com palavras simples, o Dodaios escreve uma tarefa separada para cada agente, como Claude Code ou Codex, inicia cada um em seu próprio worktree do Git e diz o que cada um mudou.',
          },
        ],
        items: [
          'Manutenção: a versão 7.3.1 foi [lançada](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1) em 21 de dezembro de 2026, então não se aplica o aviso de projeto abandonado.',
          'Agentes: dez agentes de código integrados, incluindo Claude Code, Codex e OpenCode, cada um pela própria ferramenta oficial de linha de comando, onde você mesmo faz o login.',
          'Licença: Apache-2.0; as versões até 1.6.0 e a 5.7.0 continuam sob MIT, segundo o site.',
          'Operador: o [aviso legal](https://dodaios.ai/imprint/) nomeia um operador particular na Alemanha; o site cita os colaboradores do Dodaios.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Tudo aqui vem do site do Dodaios e do repositório. A PromptQuorum não executou o Dodaios, então qualidade das tarefas, velocidade e facilidade de uso não são avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Dodaios',
        content: [
          '**Ative um modo com perguntas e confira o instalador antes de deixar agentes trabalharem em um repositório real.**',
        ],
        items: [
          'O que a página inicial destaca menos: a [página de arquitetura](https://dodaios.ai/architecture/) diz que um chat novo abre no modo Bypass permissions, em que nada para para perguntar; os modos Ask before acting, Auto-accept edits e Always ask adicionam cartões de aprovação, e quatro limites rígidos (mover dinheiro, credenciais, exclusão permanente, primeiro contato com alguém) sempre aguardam confirmação.',
          'Limite: as imagens do macOS não são notarizadas pela Apple e o instalador do Windows ainda não tem assinatura de código, então os sistemas avisam na primeira execução ([política de assinatura de código](https://dodaios.ai/code-signing/)).',
          'Cuidado: a instalação rápida é um comando de uma linha que passa um script do GitHub para o seu shell; a página de versões também oferece instaladores e somas de verificação para conferir antes.',
          'Alternativas: [Emdash](/pt/power-local-llm/emdash-review), [OpenCode](/pt/power-local-llm/opencode-review) ou [Cline](/pt/power-local-llm/cline-review), comparados abaixo.',
        ],
        note: 'Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Dodaios.',
      },
      overview: {
        id: 'what-is-dodaios',
        title: 'O que é o Dodaios?',
        content: [
          '**O Dodaios é um espaço de trabalho de desktop em que um assistente transforma um pedido solto em uma tarefa para cada agente de código, inicia os agentes e relata o que eles mudaram.** Segundo a [página inicial](https://dodaios.ai/), as tarefas dizem o que mudar, o que deixar intacto e como saber que acabou, e o resultado é comparado com o que a execução deixou, por exemplo se os testes rodaram.',
          'O mesmo app oferece, segundo o site, uma grade de terminais, worktrees do Git, uma visão de revisão de código ligada ao GitHub, voz com palavra de ativação local, 17 plugins, 22 ferramentas de linha de comando e 24 arquivos de skills. Roda no seu computador ou como servidor sem interface com `dodaios serve`, e o criador diz que não há conta do Dodaios nem plano pago. O projeto se chamava Personal Jarvis até outubro de 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Dodaios se instala com um comando ou pelos instaladores da página de versões; não há app de loja.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Um comando',
            'Como obter': '[Instruções de instalação](https://dodaios.ai/), script de shell para macOS e Linux, script de PowerShell para Windows',
          },
          {
            'Opção': 'Windows',
            'Como obter': '[Releases](https://github.com/Dodaios/Dodaios/releases), Dodaios-Setup-x64.exe, ainda sem assinatura de código',
          },
          {
            'Opção': 'Mac',
            'Como obter': '[Releases](https://github.com/Dodaios/Dodaios/releases), DMG para Apple Silicon e Intel, sem notarização',
          },
          {
            'Opção': 'Linux',
            'Como obter': '[Releases](https://github.com/Dodaios/Dodaios/releases), AppImage e .deb',
          },
          {
            'Opção': 'Site',
            'Como obter': '[dodaios.ai](https://dodaios.ai/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[Dodaios/Dodaios](https://github.com/Dodaios/Dodaios), Apache-2.0',
          },
          {
            'Opção': 'Celular',
            'Como obter': 'Sem app nativo; um app web servido pelo seu computador ou por dodaios serve',
          },
        ],
        note: 'A versão mais recente é a [7.3.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1), publicada em 21 de dezembro de 2026. O site diz que a validação ao vivo registrada é a do Windows 11; os instaladores de macOS e Linux saem com cada versão.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**O Dodaios exige um sistema de 64 bits, Python e Git, além de pelo menos um modelo ou agente de código para conectar.**',
        ],
        columns: [
          'Item',
          'Segundo as fontes',
        ],
        rows: [
          {
            Item: 'Sistema',
            'Segundo as fontes': 'Windows de 64 bits, macOS (com Xcode Command Line Tools) ou Linux com glibc',
          },
          {
            Item: 'Ambiente',
            'Segundo as fontes': 'Python 3.11 a 3.14 e Git; o instalador busca o Python se faltar e oferece instalar o Git',
          },
          {
            Item: 'Modelos',
            'Segundo as fontes': 'Uma chave de API, um plano com login, ou Ollama local ou servidor local compatível com OpenAI',
          },
          {
            Item: 'Agentes de código',
            'Segundo as fontes': 'Pelo menos uma CLI de agente em que você mesmo faz login, como Claude Code ou Codex',
          },
          {
            Item: 'Voz',
            'Segundo as fontes': 'Chamadas ao vivo exigem um provedor de voz em tempo real; palavra de ativação e ditado podem rodar localmente',
          },
          {
            Item: 'Internet',
            'Segundo as fontes': 'Para provedores, plugins e verificação de atualizações; Ollama com voz local não gera tráfego de IA na nuvem',
          },
        ],
        note: 'Os requisitos de hardware dependem do modelo local escolhido; as fontes não indicam mínimo para o Dodaios em si.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item vem do site ou do README; nenhum foi testado aqui.**',
        ],
        items: [
          '**Tarefas.** Um assistente escreve uma tarefa por agente com contexto e critérios de conclusão, e você pode ler cada uma na thread do agente.',
          '**Dez agentes de código.** Claude Code, Codex, Cursor CLI, OpenCode, Kimi Code, GLM Coding Plan, Grok Build, Antigravity, DeepSeek Harness e Devin, além de CLIs personalizadas.',
          '**Espaço de trabalho.** Threads e uma grade de quatro terminais, worktrees do Git com um clique, hosts SSH e uma visão de revisão que só envia revisões ao GitHub quando você aperta o botão.',
          '**Resultados conferidos.** O trabalho relatado é comparado com o que a execução deixou; um veredicto completo lê também o diff e as verificações do GitHub.',
          '**Modelos locais.** Ollama ou um servidor local compatível com OpenAI pode atender o assistente; com palavra de ativação e fala para texto locais, o site diz que não há tráfego de IA na nuvem.',
          '**Plugins e barreira de segurança.** 17 plugins, qualquer servidor MCP e 22 ferramentas de linha de comando atrás de uma barreira de quatro níveis com 113 padrões recusados.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a [página de arquitetura](https://dodaios.ai/architecture/), chats, memória em Markdown, documentos e configurações ficam como arquivos locais, sem conta do Dodaios e sem sincronização na nuvem.** O contexto do prompt vai ao provedor de modelos escolhido, nunca a um servidor em nuvem do Dodaios. Chaves de API e tokens ficam no chaveiro do sistema operacional.',
          'Outro uso de rede: uma verificação de atualização no GitHub Releases, plugins e ferramentas de linha de comando que falam com os serviços conectados, e um intermediário de tokens em token.personaljarvis.ai, na Cloudflare, que trata o login do Google, Slack e Figma mas, segundo a página, nunca vê chats nem arquivos. A página diz que o app não contém telemetria, análises nem envio de falhas. A [política de privacidade](https://dodaios.ai/privacy/) cobre o site, que não usa cookies.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do criador, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede do app. O aviso legal e a política de privacidade trazem um endereço de operador na Alemanha.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Desenvolvedores que já pagam Claude Code, Codex ou similares** e querem tarefas, worktrees e resultados em uma janela.',
          '**Quem quer uma opção local com Ollama** para o assistente e mantém agentes na nuvem para programar.',
          '**Equipes que revisam o trabalho dos agentes no GitHub** e querem uma visão de revisão ao lado da caixa de entrada.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Qualidade das tarefas e velocidade.** A demonstração do site é uma gravação; a PromptQuorum não rodou nenhum agente.',
          '**Comportamento das permissões.** O padrão sem aprovações e a barreira de segurança são descritos pelo criador; nenhum foi conferido no app.',
          '**Tráfego de rede.** A afirmação de que não há telemetria não foi checada inspecionando o tráfego.',
          '**Termos dos provedores.** Cada agente é iniciado pela ferramenta oficial e o FAQ diz que o uso segue os termos de cada provedor; a PromptQuorum não revisou esses termos.',
          '**Maturidade dos plugins.** O site diz que a maioria dos plugins leva um selo Preview até que verificações ao vivo sejam registradas.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Ferramenta',
          'O que é',
          'Escolha quando',
        ],
        rows: [
          {
            Ferramenta: '[Emdash](/pt/power-local-llm/emdash-review)',
            'O que é': 'Espaço de desktop que roda CLIs de agentes de código em paralelo',
            'Escolha quando': 'você quer um espaço multiagente só para código',
          },
          {
            Ferramenta: '[OpenCode](/pt/power-local-llm/opencode-review)',
            'O que é': 'Agente de código de código aberto para o terminal',
            'Escolha quando': 'você quer um agente no terminal com muitos provedores',
          },
          {
            Ferramenta: '[Cline](/pt/power-local-llm/cline-review)',
            'O que é': 'Agente de código de código aberto para editores',
            'Escolha quando': 'você trabalha no VS Code e prefere uma extensão',
          },
        ],
        note: 'Confira preço, licença e plataformas atuais na página de cada projeto; nenhuma destas ferramentas foi testada contra o Dodaios.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Dodaios é grátis?',
            a: 'O app é gratuito e de código aberto sob Apache-2.0, sem conta do Dodaios nem plano pago. Você paga seu próprio provedor de modelos ou de agentes de código, ou usa modelos locais do Ollama.',
          },
          {
            q: 'Ele agrupa ou revende minhas assinaturas de IA?',
            a: 'Segundo o FAQ, não: o Dodaios não vende acesso a modelos e inicia o programa oficial de linha de comando de cada ferramenta, em que você mesmo faz login. Seu uso segue os termos de cada provedor.',
          },
          {
            q: 'Funciona totalmente offline?',
            a: 'Segundo a página de arquitetura, sim para o assistente: com Ollama ou um servidor local compatível com OpenAI, mais palavra de ativação e fala para texto locais, não há tráfego de IA na nuvem. Os agentes de código iniciados ainda chamam seus próprios provedores.',
          },
          {
            q: 'O instalador é assinado?',
            a: 'Ainda não. A política de assinatura de código diz que o instalador do Windows não é assinado e as imagens do macOS não são notarizadas, então o Windows SmartScreen e o Gatekeeper do macOS podem avisar na primeira execução.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Dodaios é um espaço de trabalho recente, com atualizações ativas e de código aberto para rodar vários agentes de código a partir de um chat, com opção local de Ollama, um projeto declarado sem telemetria e uma lista franca de seus próprios limites. Em contrapartida, chats novos começam sem aprovações, os instaladores não são assinados, a instalação rápida passa um script ao seu shell e a PromptQuorum não testou nada. Serve a desenvolvedores que já usam agentes de código e ativarão um modo com perguntas; quem precisa de permissões auditadas deve esperar testes independentes.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Dodaios](https://dodaios.ai/), descrição, FAQ e página de comparação, lidos em 25 de dezembro de 2026.',
          '[Arquitetura e dados locais](https://dodaios.ai/architecture/), limites de dados e modos de permissão.',
          '[Política de assinatura de código](https://dodaios.ai/code-signing/) e [política de privacidade](https://dodaios.ai/privacy/), atualizadas em 6 de dezembro de 2026.',
          '[Repositório do Dodaios](https://github.com/Dodaios/Dodaios), README e versões.',
          '[Versão 7.3.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1), 21 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Análise do Emdash](/pt/power-local-llm/emdash-review), um espaço multiagente para código.',
          '[Análise do OpenCode](/pt/power-local-llm/opencode-review), um agente de código de código aberto para o terminal.',
          '[Análise do Cline](/pt/power-local-llm/cline-review), um agente de código para editores.',
          '[Diretório de software de IA local](/pt/directory), mais ferramentas de IA local.',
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
    theme: 'Coding Assistants',
    title: 'Dodaios: تطبيق مجاني لوكلاء البرمجة، الأذونات مفتوحة افتراضيًا',
    seoTitle: 'Dodaios: تطبيق مجاني لوكلاء البرمجة، أذونات مفتوحة',
    intro: 'Dodaios تطبيق مكتبي مجاني ومفتوح المصدر يحوّل طلبًا عامًا إلى مهمة مكتوبة لكل وكيل برمجة ويشغّل الوكلاء من محادثة واحدة؛ وكان اسمه Personal Jarvis حتى أكتوبر 2026. بحسب [الموقع الرسمي](https://dodaios.ai/) يعمل مع خططك وشفرات API الخاصة بك أو مع نماذج Ollama المحلية ولا يرسل بيانات تتبّع. وتذكر [صفحة البنية](https://dodaios.ai/architecture/) إعدادًا افتراضيًا لا تبرزه الصفحة الرئيسية: المحادثات الجديدة تبدأ دون طلبات موافقة. تستند هذه المراجعة إلى الموقع والمستودع اللذين قُرئا في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Dodaios ولم تختبره.',
    metaDescription: 'Dodaios تطبيق مجاني ومفتوح المصدر يشغّل Claude Code وCodex ووكلاء برمجة آخرين من محادثة واحدة مع دعم Ollama. المحادثات الجديدة تبدأ دون موافقات.',
    twitterDescription: 'يشغّل Dodaios عدة وكلاء برمجة من محادثة واحدة، مجانًا وبمصدر مفتوح ومع Ollama. تقول وثائقه إن المحادثات الجديدة تبدأ دون موافقات.',
    audience: 'مطورون يستخدمون عدة وكلاء برمجة ويحتاجون إلى معرفة المتطلبات ونمط الأذونات الافتراضي وما يغادر الحاسوب.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Dodaios',
    targetKeywords: [
      'dodaios',
      'مراجعة dodaios',
      'personal jarvis dodaios',
      'مساحة عمل وكلاء البرمجة',
      'استخدام claude code و codex معًا',
      'dodaios ollama',
      'بيئة تطوير وكيلية مفتوحة المصدر',
    ],
    current_models_mentioned: [
      'Claude Code',
      'Codex',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Ollama',
    ],
    leadAnswerBlock: '**Dodaios تطبيق مكتبي مجاني ومفتوح المصدر لأنظمة Windows وmacOS وLinux يكتب مهمة لكل وكيل برمجة ويشغّل وكلاء مثل Claude Code وCodex جنبًا إلى جنب ويعمل أيضًا مع نماذج Ollama المحلية.** **تقول وثائقه إن المحادثات الجديدة تبدأ في نمط بلا طلبات موافقة، فانتقل إلى نمط يسأل قبل أن تترك الوكلاء يعملون.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Dodaios محليًا وهل يرسل بيانات تتبّع؟',
        answer: 'بحسب صانعه تبقى المحادثات والذاكرة والإعدادات ملفات محلية ولا يحتوي التطبيق على تتبّع أو تحليلات أو رفع لتقارير الأعطال. ومع ذلك تذهب الأوصاف إلى مزوّد النماذج الذي تختاره، إلا إذا استخدمت Ollama أو خادمًا محليًا آخر.',
        bullets: [
          'يحتاج إلى Windows أو macOS أو Linux بنظام glibc بمعمارية 64 بت، وPython من 3.11 إلى 3.14 وGit؛ ويجلب المثبّت ما ينقص.',
          'التطبيق مجاني بترخيص Apache-2.0؛ وتدفع لمزوّد النماذج أو الوكلاء الخاص بك.',
          'بحسب صفحة البنية تبدأ المحادثات الجديدة دون طلبات موافقة.',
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
        label: 'قبل تثبيت Dodaios',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Dodaios؟',
        anchor: 'what-is-dodaios',
      },
      {
        label: 'الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'الميزات المؤكدة من المصادر',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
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
            text: 'Dodaios تطبيق مكتبي مجاني ومفتوح المصدر يكتب مهامًا لوكلاء البرمجة ويشغّلهم جنبًا إلى جنب في مساحة عمل واحدة ويتحقق مما يبلغون عنه.',
          },
          {
            type: 'plain-terms',
            text: 'تصف ما تريده بكلمات بسيطة، فيكتب Dodaios مهمة منفصلة لكل وكيل مثل Claude Code أو Codex، ويشغّل كلًا منهم في worktree خاص به في Git، ويخبرك بما غيّره كل منهم.',
          },
        ],
        items: [
          'الصيانة: [صدر](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1) الإصدار 7.3.1 في 21 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.',
          'الوكلاء: عشرة وكلاء برمجة مدمجة، منها Claude Code وCodex وOpenCode، كل منها عبر أداة سطر الأوامر الرسمية الخاصة به حيث تسجّل الدخول بنفسك.',
          'الترخيص: Apache-2.0؛ وتبقى الإصدارات حتى 1.6.0 والإصدار 5.7.0 بترخيص MIT بحسب الموقع.',
          'المشغّل: تذكر [صفحة البيانات القانونية](https://dodaios.ai/imprint/) مشغّلًا خاصًا في ألمانيا؛ ويذكر الموقع مساهمي Dodaios.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'كل ما هنا مأخوذ من موقع Dodaios ومستودعه. لم تشغّل PromptQuorum التطبيق، لذلك لا تُقيَّم جودة المهام ولا السرعة ولا سهولة الاستخدام.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Dodaios',
        content: [
          '**فعّل نمطًا يسأل وافحص المثبّت قبل أن تترك الوكلاء يعملون على مستودع حقيقي.**',
        ],
        items: [
          'ما لا تبرزه الصفحة الرئيسية: تقول [صفحة البنية](https://dodaios.ai/architecture/) إن المحادثة الجديدة تُفتح بنمط Bypass permissions الذي لا يتوقف فيه شيء للسؤال؛ وتضيف أنماط Ask before acting وAuto-accept edits وAlways ask بطاقات موافقة، وتنتظر أربعة حدود صارمة (تحويل الأموال، بيانات الاعتماد، الحذف النهائي، أول تواصل مع شخص جديد) تأكيدك دائمًا.',
          'قيد: صور macOS غير موثّقة من Apple ومثبّت Windows غير موقّع بعد، لذلك تحذّر الأنظمة عند أول تشغيل ([سياسة توقيع الشيفرة](https://dodaios.ai/code-signing/)).',
          'انتبه: التثبيت السريع أمر من سطر واحد يمرّر سكربتًا من GitHub إلى الصدفة لديك؛ وتتيح صفحة الإصدارات أيضًا مثبّتات وقيم تحقق يمكنك فحصها قبل ذلك.',
          'البدائل: [Emdash](/ar/power-local-llm/emdash-review) أو [OpenCode](/ar/power-local-llm/opencode-review) أو [Cline](/ar/power-local-llm/cline-review)، مقارنة أدناه.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Dodaios ولم تختبره.',
      },
      overview: {
        id: 'what-is-dodaios',
        title: 'ما هو Dodaios؟',
        content: [
          '**Dodaios مساحة عمل مكتبية يحوّل فيها مساعد طلبًا عامًا إلى مهمة لكل وكيل برمجة، ويشغّل الوكلاء ويبلغ بما غيّروه.** بحسب [الصفحة الرئيسية](https://dodaios.ai/) تذكر المهام ما يجب تغييره وما يجب تركه وكيف يُعرف الانتهاء، ويُقارَن الناتج بما تركه التشغيل، مثل ما إذا جرت الاختبارات.',
          'بحسب الموقع يقدّم التطبيق نفسه شبكة طرفيات وworktrees في Git وعرض مراجعة شيفرة مرتبطًا بـ GitHub وصوتًا بكلمة تنبيه محلية و17 إضافة و22 أداة سطر أوامر و24 ملف مهارات. ويعمل على حاسوبك أو كخادم بلا واجهة بالأمر `dodaios serve`، ويقول صانعه إنه لا يوجد حساب Dodaios ولا خطة مدفوعة. وكان المشروع يسمى Personal Jarvis حتى أكتوبر 2026.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول عليه',
        content: [
          '**يُثبَّت Dodaios بأمر واحد أو من المثبّتات في صفحة الإصدارات؛ ولا يوجد تطبيق متجر.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'أمر واحد',
            'طريقة الحصول': '[تعليمات التثبيت](https://dodaios.ai/)، سكربت صدفة لـ macOS وLinux وسكربت PowerShell لـ Windows',
          },
          {
            'الخيار': 'Windows',
            'طريقة الحصول': '[Releases](https://github.com/Dodaios/Dodaios/releases)، ‏Dodaios-Setup-x64.exe، غير موقّع بعد',
          },
          {
            'الخيار': 'Mac',
            'طريقة الحصول': '[Releases](https://github.com/Dodaios/Dodaios/releases)، ‏DMG لـ Apple Silicon وIntel، غير موثّق',
          },
          {
            'الخيار': 'Linux',
            'طريقة الحصول': '[Releases](https://github.com/Dodaios/Dodaios/releases)، ‏AppImage و.deb',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[dodaios.ai](https://dodaios.ai/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[Dodaios/Dodaios](https://github.com/Dodaios/Dodaios)، ‏Apache-2.0',
          },
          {
            'الخيار': 'الهاتف',
            'طريقة الحصول': 'لا يوجد تطبيق أصلي؛ تطبيق ويب يقدّمه حاسوبك أو dodaios serve',
          },
        ],
        note: 'أحدث إصدار هو [7.3.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1) الصادر في 21 ديسمبر 2026. ويقول الموقع إن الاعتماد الحي المسجَّل هو لنظام Windows 11؛ وتصدر مثبّتات macOS وLinux مع كل إصدار.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**يحتاج Dodaios إلى نظام 64 بت وPython وGit، ونموذج أو وكيل برمجة واحد على الأقل للربط.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'النظام',
            'ما تقوله المصادر': 'Windows بـ 64 بت أو macOS (مع Xcode Command Line Tools) أو Linux قائم على glibc',
          },
          {
            'البند': 'بيئة التشغيل',
            'ما تقوله المصادر': 'Python من 3.11 إلى 3.14 وGit؛ ويجلب المثبّت Python إن غاب ويعرض تثبيت Git',
          },
          {
            'البند': 'النماذج',
            'ما تقوله المصادر': 'شفرة API أو خطة تسجّل الدخول إليها أو Ollama محلي أو خادم محلي متوافق مع OpenAI',
          },
          {
            'البند': 'وكلاء البرمجة',
            'ما تقوله المصادر': 'واجهة سطر أوامر لوكيل واحد على الأقل تسجّل الدخول إليه بنفسك مثل Claude Code أو Codex',
          },
          {
            'البند': 'الصوت',
            'ما تقوله المصادر': 'المكالمات الحية تحتاج إلى مزوّد صوت فوري؛ وكلمة التنبيه والإملاء قد يعملان محليًا',
          },
          {
            'البند': 'الإنترنت',
            'ما تقوله المصادر': 'للمزوّدين والإضافات وفحص التحديثات؛ ومع Ollama والصوت المحلي لا توجد حركة ذكاء اصطناعي سحابية',
          },
        ],
        note: 'تتوقف متطلبات العتاد على النموذج المحلي الذي تختاره؛ ولا تذكر المصادر حدًا أدنى لـ Dodaios نفسه.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات المؤكدة من المصادر',
        content: [
          '**كل بند أدناه مأخوذ من الموقع أو README، ولم يُختبر أي منها هنا.**',
        ],
        items: [
          '**المهام.** يكتب مساعد مهمة لكل وكيل مع السياق ومعايير الإنجاز، ويمكنك قراءة كل مهمة في سلسلة الوكيل.',
          '**عشرة وكلاء برمجة.** Claude Code وCodex وCursor CLI وOpenCode وKimi Code وGLM Coding Plan وGrok Build وAntigravity وDeepSeek Harness وDevin، إضافة إلى واجهات سطر أوامر مخصصة.',
          '**مساحة العمل.** سلاسل وشبكة طرفيات من أربع نوافذ وworktrees في Git بنقرة وخوادم SSH وعرض مراجعة لا يرسل المراجعات إلى GitHub إلا عند ضغطك الزر.',
          '**نتائج متحقَّق منها.** يُقارَن العمل المبلَّغ عنه بما تركه التشغيل؛ ويقرأ الحكم الكامل أيضًا الفروق وفحوص GitHub.',
          '**النماذج المحلية.** يمكن لـ Ollama أو خادم محلي متوافق مع OpenAI أن يخدم المساعد؛ ومع كلمة تنبيه وتعرّف صوتي محليين يقول الموقع إنه لا توجد حركة ذكاء اصطناعي سحابية.',
          '**الإضافات وبوابة الأمان.** 17 إضافة وأي خادم MCP و22 أداة سطر أوامر خلف بوابة من أربعة مستويات فيها 113 نمطًا مرفوضًا.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب [صفحة البنية](https://dodaios.ai/architecture/) تُحفظ المحادثات وذاكرة Markdown والمستندات والإعدادات ملفات محلية، دون حساب Dodaios ودون مزامنة سحابية.** ويذهب سياق الوصف إلى مزوّد النماذج الذي تختاره، لا إلى خادم سحابي تابع لـ Dodaios. وتُحفظ شفرات API والرموز في سلسلة مفاتيح نظام التشغيل.',
          'استخدامات الشبكة الأخرى: فحص تحديث لدى GitHub Releases، وإضافات وأدوات سطر أوامر تتصل بالخدمات التي تربطها، ووسيط رموز على token.personaljarvis.ai لدى Cloudflare يعالج تسجيل الدخول إلى Google وSlack وFigma لكنه لا يرى بحسب الصفحة المحادثات أو الملفات. وتقول الصفحة إن التطبيق لا يحتوي على تتبّع أو تحليلات أو رفع أعطال. وتخص [سياسة الخصوصية](https://dodaios.ai/privacy/) الموقع الذي لا يضع ملفات تعريف ارتباط.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال الصانع وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة للتطبيق. وتذكر صفحة البيانات القانونية وسياسة الخصوصية عنوان مشغّل في ألمانيا.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مطورون يدفعون بالفعل لـ Claude Code أو Codex أو ما شابههما** ويريدون المهام وworktrees والنتائج في نافذة واحدة.',
          '**من يريدون خيار Ollama محليًا** للمساعد مع إبقاء وكلاء سحابيين للبرمجة.',
          '**فرق تراجع عمل الوكلاء على GitHub** وتريد عرض مراجعة بجانب صندوق الوارد.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**جودة المهام والسرعة.** العرض التجريبي على الموقع تسجيل؛ ولم تشغّل PromptQuorum أي وكيل.',
          '**سلوك الأذونات.** الإعداد الافتراضي بلا موافقات وبوابة الأمان يصفهما الصانع؛ ولم يُتحقق من أي منهما في التطبيق.',
          '**حركة الشبكة.** لم يُتحقق من القول بعدم وجود تتبّع بفحص حركة الشبكة.',
          '**شروط المزوّدين.** يُشغَّل كل وكيل عبر أداته الرسمية وتقول الأسئلة الشائعة إن الاستخدام يخضع لشروط كل مزوّد؛ ولم تراجع PromptQuorum تلك الشروط.',
          '**نضج الإضافات.** يقول الموقع إن معظم الإضافات تحمل شارة Preview حتى تُسجَّل فحوص حية.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'الأداة',
          'ما هي',
          'اخترها عندما',
        ],
        rows: [
          {
            'الأداة': '[Emdash](/ar/power-local-llm/emdash-review)',
            'ما هي': 'مساحة عمل مكتبية تشغّل واجهات وكلاء البرمجة بالتوازي',
            'اخترها عندما': 'تريد مساحة متعددة الوكلاء للشيفرة فقط',
          },
          {
            'الأداة': '[OpenCode](/ar/power-local-llm/opencode-review)',
            'ما هي': 'وكيل برمجة مفتوح المصدر للطرفية',
            'اخترها عندما': 'تريد وكيلًا واحدًا في الطرفية مع مزوّدين كثر',
          },
          {
            'الأداة': '[Cline](/ar/power-local-llm/cline-review)',
            'ما هي': 'وكيل برمجة مفتوح المصدر للمحررات',
            'اخترها عندما': 'تعمل في VS Code وتفضّل إضافة للمحرر',
          },
        ],
        note: 'تحقق من السعر والترخيص والمنصات الحالية في صفحة كل مشروع؛ ولم تُختبر هذه الأدوات مقابل Dodaios.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Dodaios مجاني؟',
            a: 'التطبيق مجاني ومفتوح المصدر بترخيص Apache-2.0، دون حساب Dodaios ودون خطة مدفوعة. وتدفع لمزوّد النماذج أو وكلاء البرمجة الخاص بك، أو تستخدم نماذج Ollama المحلية.',
          },
          {
            q: 'هل يجمّع اشتراكاتي في الذكاء الاصطناعي أو يعيد بيعها؟',
            a: 'بحسب الأسئلة الشائعة لا: لا يبيع Dodaios وصولًا إلى النماذج، ويشغّل برنامج سطر الأوامر الرسمي لكل أداة حيث تسجّل الدخول بنفسك. ويخضع استخدامك لشروط كل مزوّد.',
          },
          {
            q: 'هل يعمل دون اتصال كليًا؟',
            a: 'بحسب صفحة البنية نعم بالنسبة للمساعد: مع Ollama أو خادم محلي متوافق مع OpenAI، إضافة إلى كلمة تنبيه وتعرّف صوتي محليين، لا توجد حركة ذكاء اصطناعي سحابية. أما وكلاء البرمجة التي تشغّلها فتستمر في استدعاء مزوّديها.',
          },
          {
            q: 'هل المثبّت موقّع؟',
            a: 'ليس بعد. تقول سياسة توقيع الشيفرة إن مثبّت Windows غير موقّع وصور macOS غير موثّقة، فقد يحذّر Windows SmartScreen وGatekeeper في macOS عند أول تشغيل.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Dodaios مساحة عمل مفتوحة المصدر حديثة ومحدَّثة بنشاط لتشغيل عدة وكلاء برمجة من محادثة واحدة، مع خيار Ollama محلي وتصميم معلن بلا تتبّع وقائمة صريحة بحدوده. في المقابل تبدأ المحادثات الجديدة دون موافقات، والمثبّتات غير موقّعة، والتثبيت السريع يمرّر سكربتًا إلى الصدفة، ولم تختبر PromptQuorum شيئًا منه. يناسب المطورين الذين يستخدمون وكلاء البرمجة ويفعّلون نمطًا يسأل؛ ومن يحتاج أذونات مدقَّقة فلينتظر اختبارًا مستقلًا.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Dodaios](https://dodaios.ai/)، وصف المنتج والأسئلة الشائعة وصفحة المقارنة، قُرئ في 25 ديسمبر 2026.',
          '[البنية والبيانات المحلية](https://dodaios.ai/architecture/)، حدود البيانات وأنماط الأذونات.',
          '[سياسة توقيع الشيفرة](https://dodaios.ai/code-signing/) و[سياسة الخصوصية](https://dodaios.ai/privacy/)، حُدّثتا في 6 ديسمبر 2026.',
          '[مستودع Dodaios](https://github.com/Dodaios/Dodaios)، ملف README والإصدارات.',
          '[الإصدار 7.3.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1)، 21 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Emdash](/ar/power-local-llm/emdash-review)، مساحة عمل متعددة الوكلاء للشيفرة.',
          '[مراجعة OpenCode](/ar/power-local-llm/opencode-review)، وكيل برمجة مفتوح المصدر للطرفية.',
          '[مراجعة Cline](/ar/power-local-llm/cline-review)، وكيل برمجة للمحررات.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)، مزيد من أدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'Coding Assistants',
    title: 'Dodaios：免费编程智能体应用，权限默认开放',
    seoTitle: 'Dodaios：免费编程智能体应用，权限默认开放',
    intro: 'Dodaios 是一款免费开源的桌面应用，能把含糊的需求写成给每个编程智能体的任务说明，并在一个对话里运行这些智能体；2026年10月之前它叫 Personal Jarvis。据[官方网站](https://dodaios.ai/)介绍，它可搭配你自己的套餐、API 密钥或本地 Ollama 模型，不发送遥测数据。[架构页面](https://dodaios.ai/architecture/)写明了首页不太突出的一项默认设置：新对话启动时不弹出审批提示。本评测基于2026年12月25日查阅的网站和代码仓库；PromptQuorum 未安装也未测试 Dodaios。',
    metaDescription: 'Dodaios 是免费开源应用，可在一个对话中运行 Claude Code、Codex 等编程智能体并支持 Ollama。新对话默认不弹出审批提示，使用前请先调整权限模式。',
    twitterDescription: 'Dodaios 在一个对话里运行多个编程智能体，免费开源，支持 Ollama。文档称新对话默认不弹出审批提示。',
    audience: '使用多个编程智能体、需要了解配置要求、默认权限模式和数据流向的开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Dodaios 评测',
    targetKeywords: [
      'dodaios',
      'dodaios 评测',
      'personal jarvis dodaios',
      '编程智能体工作区',
      '同时使用 claude code 和 codex',
      'dodaios ollama',
      '开源智能体 IDE',
    ],
    current_models_mentioned: [
      'Claude Code',
      'Codex',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Ollama',
    ],
    leadAnswerBlock: '**Dodaios 是一款适用于 Windows、macOS 和 Linux 的免费开源桌面应用，为每个编程智能体撰写任务说明，并排运行 Claude Code、Codex 等智能体，也支持本地 Ollama 模型。** **文档称新对话默认处于不弹出审批提示的模式，让智能体动手前请先切换到会询问的模式。**',
    quickAnswerTop: {
      zh: {
        question: 'Dodaios 在本地运行吗？会发送遥测数据吗？',
        answer: '据开发者称，对话、记忆和设置都保存为本地文件，应用不含遥测、分析或崩溃上传。不过提示词仍会发送给你选择的模型提供商，除非使用 Ollama 等本地服务器。',
        bullets: [
          '需要64位 Windows、macOS 或 glibc Linux，以及 Python 3.11 至 3.14 和 Git；缺少的部分由安装程序获取。',
          '应用采用 Apache-2.0，免费；费用付给你自己的模型或智能体提供商。',
          '据架构页面，新对话默认不弹出审批提示。',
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
        label: '安装 Dodaios 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Dodaios 是什么？',
        anchor: 'what-is-dodaios',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '系统要求',
        anchor: 'requirements',
      },
      {
        label: '来源确认的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合谁',
        anchor: 'who-should-use',
      },
      {
        label: '未能核实的内容',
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
            text: 'Dodaios 是一款免费开源的桌面应用，为编程智能体撰写任务说明，在同一个工作区并排运行它们，并核对它们的回报。',
          },
          {
            type: 'plain-terms',
            text: '你用平常的话说想要什么，Dodaios 为 Claude Code、Codex 等每个智能体写一份单独的任务，在各自的 Git worktree 中启动，并告诉你每个智能体改了什么。',
          },
        ],
        items: [
          '维护：7.3.1版于2026年12月21日[发布](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1)，因此无需“项目停更”警告。',
          '智能体：内置十个编程智能体，包括 Claude Code、Codex 和 OpenCode，各自通过其官方命令行工具运行，由你自己登录。',
          '许可：Apache-2.0；据网站，1.6.0之前的版本和5.7.0仍为 MIT。',
          '运营者：[版权信息页](https://dodaios.ai/imprint/)列出一名德国的个人运营者；网站署名为 Dodaios 贡献者。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这里的内容全部来自 Dodaios 网站及其代码仓库。PromptQuorum 未运行 Dodaios，因此不评估任务说明的质量、速度和易用性。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Dodaios 之前',
        content: [
          '**在让智能体处理真实代码库之前，请先切换到会询问的权限模式，并检查安装程序。**',
        ],
        items: [
          '首页不太突出的一点：[架构页面](https://dodaios.ai/architecture/)称，新对话以 Bypass permissions 模式打开，不会停下来询问；Ask before acting、Auto-accept edits 和 Always ask 模式会增加审批卡片，四项硬性限制（转账、凭据、永久删除、首次联系新对象）始终等待确认。',
          '限制：macOS 磁盘映像未经 Apple 公证，Windows 安装程序尚未代码签名，因此系统会在首次启动时警告（[代码签名政策](https://dodaios.ai/code-signing/)）。',
          '注意：快速安装是一行命令，会把 GitHub 上的脚本交给你的 shell 执行；发布页也提供安装程序和校验和，可事先核对。',
          '替代方案：[Emdash](/zh/power-local-llm/emdash-review)、[OpenCode](/zh/power-local-llm/opencode-review)或[Cline](/zh/power-local-llm/cline-review)，见下方对比。',
        ],
        note: '阅读于2026年12月25日；PromptQuorum 未安装也未测试 Dodaios。',
      },
      overview: {
        id: 'what-is-dodaios',
        title: 'Dodaios 是什么？',
        content: [
          '**Dodaios 是一个桌面工作区：助手把含糊的需求变成给每个编程智能体的任务说明，启动智能体，并汇报它们改了什么。** 据[首页](https://dodaios.ai/)介绍，任务说明会写明要改什么、不要动什么、如何判断完成，结果会与运行留下的内容核对，例如测试是否运行。',
          '据网站介绍，同一应用还提供终端网格、Git worktree、与 GitHub 相连的代码评审视图、带本地唤醒词的语音、17个插件、22个命令行工具和24个技能文件。它可在你的电脑上运行，也可用 `dodaios serve` 作为无界面服务器运行，开发者称没有 Dodaios 账号，也没有付费套餐。该项目在2026年10月之前叫 Personal Jarvis。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Dodaios 可用一条命令安装，或使用发布页的安装程序；没有应用商店版本。**',
        ],
        columns: [
          '项目',
          '获取途径',
        ],
        rows: [
          {
            '项目': '一条命令',
            '获取途径': '[安装说明](https://dodaios.ai/)，macOS 和 Linux 用 shell 脚本，Windows 用 PowerShell 脚本',
          },
          {
            '项目': 'Windows',
            '获取途径': '[Releases](https://github.com/Dodaios/Dodaios/releases)，Dodaios-Setup-x64.exe，尚未代码签名',
          },
          {
            '项目': 'Mac',
            '获取途径': '[Releases](https://github.com/Dodaios/Dodaios/releases)，Apple Silicon 和 Intel 版 DMG，未公证',
          },
          {
            '项目': 'Linux',
            '获取途径': '[Releases](https://github.com/Dodaios/Dodaios/releases)，AppImage 和 .deb',
          },
          {
            '项目': '官方网站',
            '获取途径': '[dodaios.ai](https://dodaios.ai/)',
          },
          {
            '项目': '源代码',
            '获取途径': '[Dodaios/Dodaios](https://github.com/Dodaios/Dodaios)，Apache-2.0',
          },
          {
            '项目': '手机',
            '获取途径': '无原生应用；由你的电脑或 dodaios serve 提供的网页应用',
          },
        ],
        note: '最新版本是2026年12月21日发布的[7.3.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1)。网站称有记录的实机验收是 Windows 11；macOS 和 Linux 的安装程序随每个版本发布。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求',
        content: [
          '**Dodaios 需要64位系统、Python 和 Git，以及至少一个可连接的模型或编程智能体。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': '系统',
            '来源说明': '64位 Windows、macOS（需 Xcode Command Line Tools）或基于 glibc 的 Linux',
          },
          {
            '项目': '运行环境',
            '来源说明': 'Python 3.11 至 3.14 和 Git；缺少 Python 时安装程序会获取，并提示安装 Git',
          },
          {
            '项目': '模型',
            '来源说明': 'API 密钥、需登录的套餐，或本地 Ollama、兼容 OpenAI 的本地服务器',
          },
          {
            '项目': '编程智能体',
            '来源说明': '至少一个由你自己登录的智能体命令行，如 Claude Code 或 Codex',
          },
          {
            '项目': '语音',
            '来源说明': '实时通话需要实时语音提供商；唤醒词和听写可在本地运行',
          },
          {
            '项目': '互联网',
            '来源说明': '用于提供商、插件和更新检查；使用 Ollama 加本地语音时没有云端AI流量',
          },
        ],
        note: '硬件要求取决于你选择的本地模型；来源未给出 Dodaios 本身的最低配置。',
      },
      features: {
        id: 'key-features',
        title: '来源确认的功能',
        content: [
          '**以下每项都来自网站或 README，此处均未测试。**',
        ],
        items: [
          '**任务说明。** 助手为每个智能体写一份带背景和完成标准的任务说明，你可以在该智能体的线程里读到。',
          '**十个编程智能体。** Claude Code、Codex、Cursor CLI、OpenCode、Kimi Code、GLM Coding Plan、Grok Build、Antigravity、DeepSeek Harness 和 Devin，另可添加自定义命令行。',
          '**工作区。** 线程和四窗格终端网格、一键 Git worktree、SSH 主机，以及只在你点击按钮后才把评审发到 GitHub 的评审视图。',
          '**核对结果。** 汇报的工作会与运行留下的内容核对；完整判定还会读取 diff 和 GitHub 检查。',
          '**本地模型。** Ollama 或兼容 OpenAI 的本地服务器可为助手提供服务；据网站，配合本地唤醒词和语音识别时没有云端AI流量。',
          '**插件与安全闸。** 17个插件、任意 MCP 服务器，以及位于四级安全闸之后、有113条拒绝规则的22个命令行工具。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据[架构页面](https://dodaios.ai/architecture/)，对话、Markdown 记忆、文档和设置均为本地文件，没有 Dodaios 账号，也没有云同步。** 提示词上下文会发给你选择的模型提供商，不会发给 Dodaios 的云服务器。API 密钥和令牌保存在操作系统的钥匙串中。',
          '其他网络用途包括：向 GitHub Releases 检查更新、插件和命令行工具与你连接的服务通信，以及位于 Cloudflare 的 token.personaljarvis.ai 令牌中转，用于 Google、Slack 和 Figma 登录，据该页面它不会看到对话或文件。页面称应用不含遥测、分析或崩溃上传。[隐私政策](https://dodaios.ai/privacy/)针对网站，网站不设置 Cookie。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发者的说法，不是审计结果。PromptQuorum 未检查应用的网络流量。版权信息页和隐私政策给出了德国的运营者地址。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**已经付费使用 Claude Code、Codex 等的开发者**，希望在一个窗口里处理任务说明、worktree 和结果。',
          '**想让助手使用本地 Ollama 的用户**，编程仍交给云端智能体。',
          '**在 GitHub 上评审智能体工作的团队**，希望评审视图紧邻收件箱。',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: '未能核实的内容',
        items: [
          '**任务说明质量与速度。** 网站演示是录制的，PromptQuorum 未运行任何智能体。',
          '**权限行为。** 默认不审批的设置和安全闸由开发者描述，均未在应用中核对。',
          '**网络流量。** “没有遥测”的说法未通过抓包检查来验证。',
          '**提供商条款。** 每个智能体通过官方工具启动，FAQ 称使用遵循各提供商自己的条款；PromptQuorum 未审阅这些条款。',
          '**插件成熟度。** 据网站，在记录实机检查之前，大多数插件带有 Preview 标记。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '工具',
          '定位',
          '适用场景',
        ],
        rows: [
          {
            '工具': '[Emdash](/zh/power-local-llm/emdash-review)',
            '定位': '并行运行编程智能体命令行的桌面工作区',
            '适用场景': '想要只面向代码的多智能体工作区时',
          },
          {
            '工具': '[OpenCode](/zh/power-local-llm/opencode-review)',
            '定位': '面向终端的开源编程智能体',
            '适用场景': '想在终端中用一个支持众多提供商的智能体时',
          },
          {
            '工具': '[Cline](/zh/power-local-llm/cline-review)',
            '定位': '面向编辑器的开源编程智能体',
            '适用场景': '在 VS Code 中工作并偏好编辑器扩展时',
          },
        ],
        note: '请在各项目自己的页面核对当前价格、许可和平台；这些工具均未与 Dodaios 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Dodaios 免费吗？',
            a: '应用免费开源，采用 Apache-2.0，没有 Dodaios 账号，也没有付费套餐。你向自己的模型或编程智能体提供商付费，或使用本地 Ollama 模型。',
          },
          {
            q: '它会合并或转售我的AI订阅吗？',
            a: '据 FAQ，不会：Dodaios 不出售模型访问，而是启动各工具官方的命令行程序，由你自己登录。你的使用遵循各提供商自己的条款。',
          },
          {
            q: '能完全离线运行吗？',
            a: '据架构页面，助手部分可以：使用 Ollama 或兼容 OpenAI 的本地服务器，再加本地唤醒词和语音识别，就没有云端AI流量。你启动的编程智能体仍会调用各自的提供商。',
          },
          {
            q: '安装程序签名了吗？',
            a: '还没有。代码签名政策称 Windows 安装程序未签名，macOS 磁盘映像未公证，因此 Windows SmartScreen 和 macOS Gatekeeper 可能在首次启动时警告。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Dodaios 是一款近期更新、开源的工作区，可在一个对话中运行多个编程智能体，提供本地 Ollama 选项、声明无遥测的设计，并坦率列出自身局限。另一方面，新对话默认不审批，安装程序未签名，快速安装会把脚本交给 shell 执行，PromptQuorum 未测试其中任何一项。它适合已在使用编程智能体并会切换到询问模式的开发者；需要经过审计的权限控制的用户应等待独立测试。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Dodaios 网站](https://dodaios.ai/)，产品介绍、FAQ 和对比页，阅读于2026年12月25日。',
          '[架构与本地数据](https://dodaios.ai/architecture/)，数据边界和权限模式。',
          '[代码签名政策](https://dodaios.ai/code-signing/)和[隐私政策](https://dodaios.ai/privacy/)，更新于2026年12月6日。',
          '[Dodaios 代码仓库](https://github.com/Dodaios/Dodaios)，README 和 Releases。',
          '[7.3.1版本](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1)，2026年12月21日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Emdash 评测](/zh/power-local-llm/emdash-review)，面向代码的多智能体工作区。',
          '[OpenCode 评测](/zh/power-local-llm/opencode-review)，面向终端的开源编程智能体。',
          '[Cline 评测](/zh/power-local-llm/cline-review)，面向编辑器的编程智能体。',
          '[本地AI软件目录](/zh/directory)，更多本地AI工具。',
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
    theme: 'Coding Assistants',
    title: 'Dodaios: 무료 코딩 에이전트 앱, 권한은 열린 채 시작',
    seoTitle: 'Dodaios: 무료 코딩 에이전트 앱, 권한은 열린 채 시작',
    intro: 'Dodaios는 대략적인 요청을 각 코딩 에이전트용 지시서로 바꾸고 하나의 채팅에서 에이전트를 실행하는 무료 오픈소스 데스크톱 앱입니다. 2026년 10월까지는 Personal Jarvis라는 이름이었습니다. [공식 사이트](https://dodaios.ai/)에 따르면 내 요금제, API 키, 로컬 Ollama 모델로 동작하며 텔레메트리는 보내지 않습니다. [아키텍처 페이지](https://dodaios.ai/architecture/)에는 첫 화면에서 덜 강조되는 기본값이 있는데, 새 채팅은 승인 확인 없이 시작됩니다. 이 리뷰는 2026년 12월 25일에 읽은 사이트와 저장소를 바탕으로 하며, PromptQuorum은 Dodaios를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Dodaios는 Claude Code, Codex 같은 에이전트를 한 채팅에서 실행하는 무료 오픈소스 앱으로 Ollama를 지원합니다. 새 채팅은 승인 없이 시작됩니다.',
    twitterDescription: 'Dodaios는 여러 코딩 에이전트를 한 채팅에서 실행하는 무료 오픈소스 앱이며 Ollama를 지원합니다. 새 채팅은 승인 없이 시작됩니다.',
    audience: '여러 코딩 에이전트를 쓰며 요구 사양, 기본 권한 모드, 외부로 나가는 데이터를 알고 싶은 개발자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Dodaios 리뷰',
    targetKeywords: [
      'dodaios',
      'dodaios 리뷰',
      'personal jarvis dodaios',
      '코딩 에이전트 워크스페이스',
      'claude code codex 함께 사용',
      'dodaios ollama',
      '오픈소스 에이전트 IDE',
    ],
    current_models_mentioned: [
      'Claude Code',
      'Codex',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Ollama',
    ],
    leadAnswerBlock: '**Dodaios는 각 코딩 에이전트용 지시서를 쓰고 Claude Code, Codex 같은 에이전트를 나란히 실행하며 로컬 Ollama 모델도 지원하는 Windows, macOS, Linux용 무료 오픈소스 데스크톱 앱입니다.** **문서에 따르면 새 채팅은 승인 확인이 없는 모드로 시작하므로, 에이전트가 작업하기 전에 확인 모드로 바꾸세요.**',
    quickAnswerTop: {
      ko: {
        question: 'Dodaios는 로컬에서 동작하며 텔레메트리를 보냅니까?',
        answer: '제작자에 따르면 채팅, 메모리, 설정은 로컬 파일로 남고 앱에는 텔레메트리, 분석, 충돌 보고 전송이 없습니다. 다만 Ollama 같은 로컬 서버를 쓰지 않으면 프롬프트는 선택한 모델 제공업체로 전송됩니다.',
        bullets: [
          '64비트 Windows, macOS 또는 glibc Linux와 Python 3.11~3.14, Git이 필요하며 부족한 것은 설치 프로그램이 받습니다.',
          '앱은 Apache-2.0으로 무료이며, 비용은 내가 쓰는 모델이나 에이전트 제공업체에 냅니다.',
          '아키텍처 페이지에 따르면 새 채팅은 승인 확인 없이 시작됩니다.',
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
        label: 'Dodaios를 설치하기 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Dodaios란?',
        anchor: 'what-is-dodaios',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항',
        anchor: 'requirements',
      },
      {
        label: '출처로 확인된 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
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
        label: '경쟁 제품과 대안',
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
            text: 'Dodaios는 코딩 에이전트용 지시서를 쓰고, 하나의 작업 공간에서 나란히 실행하며, 에이전트의 보고를 확인하는 무료 오픈소스 데스크톱 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '원하는 것을 쉬운 말로 설명하면 Dodaios가 Claude Code나 Codex 같은 에이전트마다 별도의 지시를 쓰고, 각자의 Git worktree에서 시작해 무엇을 바꿨는지 알려 줍니다.',
          },
        ],
        items: [
          '유지보수: 7.3.1 버전이 2026년 12월 21일에 [공개](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1)되어 방치 프로젝트 경고는 해당되지 않습니다.',
          '에이전트: Claude Code, Codex, OpenCode 등 10개가 내장되어 있으며 각각 공식 명령줄 도구로 실행되고 로그인은 직접 합니다.',
          '라이선스: Apache-2.0이며 사이트에 따르면 1.6.0까지와 5.7.0은 MIT로 남습니다.',
          '운영자: [운영자 정보](https://dodaios.ai/imprint/)에는 독일의 개인 운영자가 나와 있고, 사이트는 Dodaios 기여자를 표기합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '여기 내용은 모두 Dodaios 사이트와 저장소에서 가져왔습니다. PromptQuorum은 Dodaios를 실행하지 않았으므로 지시서 품질, 속도, 사용 편의성은 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Dodaios를 설치하기 전에',
        content: [
          '**실제 저장소에서 에이전트를 돌리기 전에 확인 모드로 바꾸고 설치 프로그램을 점검하세요.**',
        ],
        items: [
          '첫 화면에서 덜 강조되는 점: [아키텍처 페이지](https://dodaios.ai/architecture/)에 따르면 새 채팅은 Bypass permissions 모드로 열리며 아무것도 묻지 않습니다. Ask before acting, Auto-accept edits, Always ask 모드는 승인 카드를 더하고, 송금, 자격 증명, 영구 삭제, 처음 보는 상대에게 연락하기의 네 가지 한도는 항상 확인을 기다립니다.',
          '제한: macOS 이미지는 Apple 공증을 받지 않았고 Windows 설치 프로그램은 아직 코드 서명이 없어 처음 실행할 때 시스템이 경고합니다([코드 서명 정책](https://dodaios.ai/code-signing/)).',
          '주의: 빠른 설치는 GitHub의 스크립트를 셸에 넘기는 한 줄 명령입니다. 릴리스 페이지에는 설치 프로그램과 체크섬도 있어 미리 확인할 수 있습니다.',
          '대안: [Emdash](/ko/power-local-llm/emdash-review), [OpenCode](/ko/power-local-llm/opencode-review), [Cline](/ko/power-local-llm/cline-review)을 아래에서 비교합니다.',
        ],
        note: '2026년 12월 25일에 확인했으며, PromptQuorum은 Dodaios를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-dodaios',
        title: 'Dodaios란?',
        content: [
          '**Dodaios는 어시스턴트가 막연한 요청을 각 코딩 에이전트용 지시서로 바꾸고, 에이전트를 실행해 변경 내용을 보고하는 데스크톱 작업 공간입니다.** [첫 화면](https://dodaios.ai/)에 따르면 지시서에는 바꿀 것, 건드리지 않을 것, 끝났는지 확인하는 방법이 적히고, 결과는 테스트가 실행됐는지처럼 실행 후 남은 것과 대조됩니다.',
          '사이트에 따르면 같은 앱에 터미널 그리드, Git worktree, GitHub와 연결된 코드 리뷰 화면, 로컬 호출어 음성, 플러그인 17개, 명령줄 도구 22개, 스킬 파일 24개가 있습니다. 내 컴퓨터에서 실행하거나 `dodaios serve`로 서버처럼 실행할 수 있으며, 제작자는 Dodaios 계정과 유료 요금제가 없다고 밝힙니다. 이 프로젝트는 2026년 10월까지 Personal Jarvis였습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**Dodaios는 명령 한 줄이나 릴리스 페이지의 설치 프로그램으로 설치합니다. 스토어 앱은 없습니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': '명령 한 줄',
            '받는 방법': '[설치 안내](https://dodaios.ai/), macOS와 Linux는 셸 스크립트, Windows는 PowerShell 스크립트',
          },
          {
            '항목': 'Windows',
            '받는 방법': '[Releases](https://github.com/Dodaios/Dodaios/releases), Dodaios-Setup-x64.exe, 아직 코드 서명 없음',
          },
          {
            '항목': 'Mac',
            '받는 방법': '[Releases](https://github.com/Dodaios/Dodaios/releases), Apple Silicon과 Intel용 DMG, 공증 없음',
          },
          {
            '항목': 'Linux',
            '받는 방법': '[Releases](https://github.com/Dodaios/Dodaios/releases), AppImage와 .deb',
          },
          {
            '항목': '웹사이트',
            '받는 방법': '[dodaios.ai](https://dodaios.ai/)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[Dodaios/Dodaios](https://github.com/Dodaios/Dodaios), Apache-2.0',
          },
          {
            '항목': '휴대폰',
            '받는 방법': '네이티브 앱 없음, 컴퓨터나 dodaios serve가 제공하는 웹 앱',
          },
        ],
        note: '최신 버전은 2026년 12월 21일에 공개된 [7.3.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1)입니다. 사이트에 따르면 기록된 실기 확인은 Windows 11이고, macOS와 Linux 설치 프로그램은 매 릴리스에 포함됩니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**Dodaios에는 64비트 시스템, Python과 Git, 그리고 연결할 모델이나 코딩 에이전트가 하나 이상 필요합니다.**',
        ],
        columns: [
          '항목',
          '출처 내용',
        ],
        rows: [
          {
            '항목': '시스템',
            '출처 내용': '64비트 Windows, macOS(Xcode Command Line Tools 필요), glibc 기반 Linux',
          },
          {
            '항목': '실행 환경',
            '출처 내용': 'Python 3.11~3.14와 Git, Python이 없으면 설치 프로그램이 받고 Git 설치를 안내',
          },
          {
            '항목': '모델',
            '출처 내용': 'API 키, 로그인하는 요금제, 로컬 Ollama 또는 OpenAI 호환 로컬 서버',
          },
          {
            '항목': '에이전트',
            '출처 내용': 'Claude Code, Codex처럼 직접 로그인하는 에이전트 CLI 하나 이상',
          },
          {
            '항목': '음성',
            '출처 내용': '라이브 통화에는 실시간 음성 제공업체 필요, 호출어와 받아쓰기는 로컬 실행 가능',
          },
          {
            '항목': '인터넷',
            '출처 내용': '제공업체, 플러그인, 업데이트 확인용. 로컬 음성과 Ollama를 쓰면 클라우드 AI 통신 없음',
          },
        ],
        note: '하드웨어 요구 사항은 고르는 로컬 모델에 따라 다르며, Dodaios 자체의 최소 사양은 출처에 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래는 모두 사이트나 README의 내용이며 여기서 테스트한 것은 없습니다.**',
        ],
        items: [
          '**지시서.** 어시스턴트가 에이전트마다 맥락과 완료 기준이 담긴 지시서를 쓰며, 각 에이전트의 스레드에서 읽을 수 있습니다.',
          '**코딩 에이전트 10개.** Claude Code, Codex, Cursor CLI, OpenCode, Kimi Code, GLM Coding Plan, Grok Build, Antigravity, DeepSeek Harness, Devin과 사용자 지정 CLI.',
          '**작업 공간.** 스레드와 4분할 터미널 그리드, 클릭 한 번의 Git worktree, SSH 호스트, 버튼을 누를 때만 GitHub로 리뷰를 보내는 리뷰 화면.',
          '**확인된 결과.** 보고된 작업은 실행 후 남은 것과 대조되며, 전체 판정은 diff와 GitHub 검사도 읽습니다.',
          '**로컬 모델.** Ollama나 로컬 OpenAI 호환 서버가 어시스턴트를 맡을 수 있고, 사이트에 따르면 로컬 호출어와 음성 인식을 함께 쓰면 클라우드 AI 통신이 없습니다.',
          '**플러그인과 안전 게이트.** 플러그인 17개, 모든 MCP 서버, 거부 패턴 113개가 있는 4단계 게이트 뒤의 명령줄 도구 22개.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**[아키텍처 페이지](https://dodaios.ai/architecture/)에 따르면 채팅, Markdown 메모리, 문서, 설정은 로컬 파일이고 Dodaios 계정도 클라우드 동기화도 없습니다.** 프롬프트 맥락은 선택한 모델 제공업체로 가며 Dodaios 클라우드 서버로는 가지 않습니다. API 키와 토큰은 운영체제 키체인에 저장됩니다.',
          '그 밖의 네트워크 사용은 GitHub Releases의 업데이트 확인, 연결한 서비스와 통신하는 플러그인과 명령줄 도구, Cloudflare의 token.personaljarvis.ai 토큰 중계입니다. 중계는 Google, Slack, Figma 로그인을 처리하지만 페이지에 따르면 채팅이나 파일은 보지 않습니다. 페이지는 앱에 텔레메트리, 분석, 충돌 업로드가 없다고 합니다. [개인정보 처리방침](https://dodaios.ai/privacy/)은 웹사이트에 관한 것이며 쿠키를 쓰지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 제작자의 설명일 뿐 감사 결과가 아닙니다. PromptQuorum은 앱의 네트워크 트래픽을 조사하지 않았습니다. 운영자 정보와 개인정보 처리방침에는 독일의 운영자 주소가 나와 있습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**이미 Claude Code나 Codex 등을 결제 중인 개발자**로, 지시서, worktree, 결과를 한 창에서 다루려는 분.',
          '**어시스턴트에 로컬 Ollama를 쓰고 싶은 사용자**로, 코딩은 클라우드 에이전트에 맡기는 분.',
          '**에이전트의 작업을 GitHub에서 검토하는 팀**으로, 받은편지함 옆에 리뷰 화면을 원하는 분.',
        ],
      },
      notVerified: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**지시서 품질과 속도.** 사이트의 데모는 녹화본이며 PromptQuorum은 에이전트를 실행하지 않았습니다.',
          '**권한 동작.** 승인 없는 기본값과 안전 게이트는 제작자의 설명이며 앱에서 확인하지 않았습니다.',
          '**네트워크 트래픽.** 텔레메트리가 없다는 설명은 트래픽을 조사해 확인하지 않았습니다.',
          '**제공업체 약관.** 각 에이전트는 공식 도구로 실행되며 FAQ는 사용이 각 제공업체의 약관을 따른다고 합니다. PromptQuorum은 그 약관을 검토하지 않았습니다.',
          '**플러그인 성숙도.** 사이트에 따르면 실기 확인이 기록될 때까지 대부분의 플러그인에 Preview 표시가 붙습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '도구',
          '무엇인가',
          '선택할 때',
        ],
        rows: [
          {
            '도구': '[Emdash](/ko/power-local-llm/emdash-review)',
            '무엇인가': '코딩 에이전트 CLI를 병렬로 실행하는 데스크톱 작업 공간',
            '선택할 때': '코드 전용 멀티 에이전트 환경이 필요할 때',
          },
          {
            '도구': '[OpenCode](/ko/power-local-llm/opencode-review)',
            '무엇인가': '터미널용 오픈소스 코딩 에이전트',
            '선택할 때': '여러 제공업체를 지원하는 에이전트 하나를 터미널에서 쓰고 싶을 때',
          },
          {
            '도구': '[Cline](/ko/power-local-llm/cline-review)',
            '무엇인가': '에디터용 오픈소스 코딩 에이전트',
            '선택할 때': 'VS Code에서 작업하며 확장 프로그램을 선호할 때',
          },
        ],
        note: '현재 가격, 라이선스, 지원 플랫폼은 각 프로젝트 페이지에서 확인하세요. 이 도구들은 Dodaios와 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Dodaios는 무료입니까?',
            a: '앱은 Apache-2.0의 무료 오픈소스이며 Dodaios 계정도 유료 요금제도 없습니다. 비용은 내가 쓰는 모델이나 코딩 에이전트 제공업체에 내거나 로컬 Ollama 모델을 씁니다.',
          },
          {
            q: '내 AI 구독을 모으거나 되팔지 않습니까?',
            a: 'FAQ에 따르면 그렇지 않습니다. Dodaios는 모델 접근을 팔지 않고 각 도구의 공식 명령줄 프로그램을 실행하며 로그인은 직접 합니다. 사용은 각 제공업체의 약관을 따릅니다.',
          },
          {
            q: '완전히 오프라인으로 쓸 수 있습니까?',
            a: '아키텍처 페이지에 따르면 어시스턴트는 가능합니다. Ollama나 로컬 OpenAI 호환 서버에 로컬 호출어와 음성 인식을 더하면 클라우드 AI 통신이 없습니다. 실행한 코딩 에이전트는 계속 자체 제공업체를 호출합니다.',
          },
          {
            q: '설치 프로그램에 서명이 있습니까?',
            a: '아직 없습니다. 코드 서명 정책에 따르면 Windows 설치 프로그램은 서명되지 않았고 macOS 이미지는 공증되지 않아, Windows SmartScreen이나 macOS Gatekeeper가 처음 실행할 때 경고할 수 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Dodaios는 여러 코딩 에이전트를 한 채팅에서 실행하는, 최근 업데이트된 오픈소스 작업 공간으로 로컬 Ollama 옵션, 텔레메트리 없는 설계, 스스로의 한계를 솔직히 적은 목록을 갖췄습니다. 반면 새 채팅은 승인 없이 시작하고, 설치 프로그램은 서명되지 않았으며, 빠른 설치는 스크립트를 셸에 넘기고, PromptQuorum은 아무것도 테스트하지 않았습니다. 이미 코딩 에이전트를 쓰고 확인 모드로 바꿀 개발자에게 맞으며, 감사된 권한이 필요하다면 독립적인 테스트를 기다리세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Dodaios 사이트](https://dodaios.ai/), 제품 설명, FAQ, 비교 페이지. 2026년 12월 25일에 확인.',
          '[아키텍처와 로컬 데이터](https://dodaios.ai/architecture/), 데이터 경계와 권한 모드.',
          '[코드 서명 정책](https://dodaios.ai/code-signing/)과 [개인정보 처리방침](https://dodaios.ai/privacy/), 2026년 12월 6일 갱신.',
          '[Dodaios 저장소](https://github.com/Dodaios/Dodaios), README와 릴리스.',
          '[릴리스 7.3.1](https://github.com/Dodaios/Dodaios/releases/tag/v7.3.1), 2026년 12월 21일.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Emdash 리뷰](/ko/power-local-llm/emdash-review), 코드용 멀티 에이전트 작업 공간.',
          '[OpenCode 리뷰](/ko/power-local-llm/opencode-review), 터미널용 오픈소스 코딩 에이전트.',
          '[Cline 리뷰](/ko/power-local-llm/cline-review), 에디터용 코딩 에이전트.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory), 더 많은 로컬 AI 도구.',
        ],
      },
    },
  },
}
