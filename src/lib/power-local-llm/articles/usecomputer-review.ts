// usecomputer Review: desktop automation CLI for AI agents by Tommy D. Rossi
// Slug: usecomputer-review
// Companion to: localdive-review, tabpilot-review, browser-use-review, phone-harness-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/remorses/usecomputer (README, LICENSE, CHANGELOG,
// skills/approving-passkeys, zig/src/lib.zig, releases, issue 1), usecomputer.org, npm registry. No privacy policy found.
// Free tool: no price localisation needed. No founder badge. No pictures (owner rule).
import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://usecomputer.org',
    nugget: {
      angle: 'the repository includes a passkey approval skill',
      fact: 'The repository holds an approving-passkeys skill that has an agent press macOS passkey dialogs and fill the Mac login password from Keychain with usecomputer set-value.',
      sourceUrl: 'https://github.com/remorses/usecomputer/blob/main/skills/approving-passkeys/SKILL.md',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'usecomputer: Its Repo Has a Passkey Approval Skill',
    seoTitle: 'usecomputer: Its Repo Has a Passkey Approval Skill',
    intro: 'usecomputer is a free, MIT-licensed command-line tool by Tommy D. Rossi that lets an AI agent take screenshots and control the mouse and keyboard on macOS, Linux and Windows. Version 0.3.0 was released on 14 December 2026 and the latest commit seen is dated 22 December 2026. This review is based on the [repository](https://github.com/remorses/usecomputer), the [project site](https://usecomputer.org) and the source code; PromptQuorum has not installed or tested the tool.',
    metaDescription: 'usecomputer gives AI agents screenshots, clicks and typing on your desktop. No model is included, and one repo skill approves passkeys. Check first.',
    twitterDescription: 'An open-source desktop control layer for AI agents. What it needs, what it can reach and what the repository adds before you install it.',
    audience: 'Developers who want to let an AI agent operate their desktop and need to know the permissions, limits and model requirements.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'usecomputer review',
    targetKeywords: [
      'usecomputer review',
      'usecomputer',
      'desktop automation cli ai agent',
      'computer use cli',
      'usecomputer passkey',
    ],
    current_models_mentioned: [
      'GPT',
      'Claude',
    ],
    current_hardware_mentioned: [
      'macOS',
      'Linux',
      'Windows',
    ],
    leadAnswerBlock: '**usecomputer is a free, open-source command-line tool that lets an AI agent see and operate a desktop on macOS, Linux and Windows.** **It brings no model of its own, and its repository also holds a skill for approving passkey prompts with your Mac login password.**',
    quickAnswerTop: {
      en: {
        question: 'Does usecomputer run a local AI model?',
        answer: 'No. It only carries out actions; the agent you connect decides what to click. The examples in the README use the hosted computer tools of OpenAI and Anthropic, and no setup with a local model is documented.',
        bullets: [
          'Screenshots go to whichever model your agent uses.',
          'The clicks and keystrokes are performed by a native program on your computer.',
          'A local vision model would have to be wired up by you; this was not tried here.',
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
        label: 'Before You Install usecomputer',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is usecomputer?',
        anchor: 'what-is-usecomputer',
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
        label: 'Features of the Tool',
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
            text: 'usecomputer is a desktop automation command-line tool and TypeScript library that turns an agent’s decisions into screenshots, clicks, typing and scrolling.',
          },
          {
            type: 'plain-terms',
            text: 'It is the hands and eyes for an AI agent; the thinking happens in whatever model the agent is connected to.',
          },
        ],
        items: [
          'Maintenance: version 0.3.0 of 14 December 2026 and a commit of 22 December 2026, so no stale-project warning applies.',
          'Commands: screenshot, click, type, press, scroll, drag, mouse movement and window listing.',
          'Price and license: free, MIT.',
          'Form: installed with npm, with prebuilt native binaries on GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the repository, source code, changelog and project site. How accurately agents click with it is not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install usecomputer',
        content: '**Read the passkey skill and the permission list before you give an agent this tool.**',
        items: [
          'What the front page does not lead with: the repository contains [approving-passkeys](https://github.com/remorses/usecomputer/blob/main/skills/approving-passkeys/SKILL.md), a skill in which the agent presses the macOS passkey dialog buttons and pipes your login password from Keychain into the password sheet. It works only after you store that password in Keychain yourself, and it instructs the agent to approve only prompts you asked for. The [0.3.0 release](https://github.com/remorses/usecomputer/releases/tag/v0.3.0) says it was approved this way with no human in the loop. Which skills the documented install command adds was not checked.',
          'Known limit: observe and wake work on macOS only, and the [source](https://github.com/remorses/usecomputer/blob/main/zig/src/lib.zig) says window screenshots are not supported on Linux yet.',
          'Be careful: an agent with this tool can do what you can do with mouse and keyboard, and observe streams global input events, including the keys you press.',
          'Alternatives: [LocalDive](/power-local-llm/localdive-review), [TabPilot](/power-local-llm/tabpilot-review) or [browser-use](/power-local-llm/browser-use-review).',
          'What this page adds: the passkey skill, the missing local-model documentation and the limits per platform in one place.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested usecomputer.',
      },
      overview: {
        id: 'what-is-usecomputer',
        title: 'What Is usecomputer?',
        content: [
          '**usecomputer is the action layer for computer-use agents: it captures the screen and sends mouse and keyboard input.** Screenshots are scaled so the longest side is at most 1568 pixels and come with a coordinate map, so a click chosen on the image lands on the matching point of the real screen.',
          'It is written in Zig by Tommy D. Rossi and can be used from the terminal or as a TypeScript library. It includes no language or vision model.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**usecomputer is installed from a terminal; there is no graphical installer.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'npm',
            'How to get it': '`npm install -g usecomputer`',
          },
          {
            Option: 'Agent skill',
            'How to get it': '`npx -y skills add remorses/usecomputer -g -y`',
          },
          {
            Option: 'Binaries',
            'How to get it': 'tar.gz or zip for Mac, Linux and Windows on [Releases](https://github.com/remorses/usecomputer/releases/latest)',
          },
          {
            Option: 'Website',
            'How to get it': '[usecomputer.org](https://usecomputer.org)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'No separate page found',
          },
          {
            Option: 'Source code',
            'How to get it': '[remorses/usecomputer](https://github.com/remorses/usecomputer), MIT',
          },
        ],
        note: 'Version 0.3.0, released 14 December 2026. The README says no Node.js runtime is required by the native backend.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**The requirements are system permissions rather than hardware.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'macOS control',
            'What the sources say': 'Accessibility and Screen Recording permissions',
          },
          {
            Item: 'macOS observe',
            'What the sources say': 'Input Monitoring permission',
          },
          {
            Item: 'Linux',
            'What the sources say': 'X11 session with DISPLAY set; Wayland via XWayland',
          },
          {
            Item: 'Windows',
            'What the sources say': 'Interactive desktop; input is blocked when locked',
          },
          {
            Item: 'AI model',
            'What the sources say': 'Not included; supplied by your agent',
          },
        ],
        note: 'No memory or graphics requirement is published for the tool itself; a model you run locally would set its own.',
      },
      features: {
        id: 'key-features',
        title: 'Features of the Tool',
        content: [
          '**All items come from the README and changelog; none has been tested here.**',
        ],
        items: [
          '**Coordinate mapping and checks.** debug-point draws a marker where a click would land before you send it.',
          '**Window screenshots.** A single window can be captured to give the model a smaller image.',
          '**set-value.** On macOS it writes into the focused field through Accessibility, including password sheets that ignore typed keys.',
          '**wake.** On macOS it wakes a sleeping display; commands stop with SCREEN_LOCKED while a password lock is active.',
          '**Library and agent support.** Exported TypeScript functions mirror the commands, and a Kitty graphics mode passes images to an OpenCode plugin.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The commands run on your own computer, but what happens to a screenshot depends on your agent.** If the agent uses a hosted model, images of your screen are sent to that provider.',
          'No privacy policy page was found, and a text search of the source found no analytics library.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A text search is not an audit. PromptQuorum has not inspected network traffic.',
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
            App: '[LocalDive](/power-local-llm/localdive-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Assistant with local models through Ollama',
          },
          {
            App: '[TabPilot](/power-local-llm/tabpilot-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Controls Chrome only, not the whole desktop',
          },
          {
            App: '[browser-use](/power-local-llm/browser-use-review)',
            Platforms: 'Mac, Windows, Linux, Web',
            'Price / license': 'Free library, paid cloud / MIT',
            'Key difference': 'Web tasks; can use a local Ollama model',
          },
        ],
        note: 'Choose usecomputer when you already have an agent and need desktop-wide input; none of these was tested against it.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I use usecomputer with a local model?',
            a: 'The project does not document it. Any agent able to run shell commands can call the tool, but how well a local vision model picks click positions is untested here.',
          },
          {
            q: 'Why does a command fail with SCREEN_LOCKED?',
            a: 'Since version 0.3.0, input and screenshot commands stop while the screen is locked. On macOS, wake is meant to dismiss a lock screen that needs no password; a fix for cases where that failed is not in a release yet.',
          },
          {
            q: 'Does usecomputer work on Windows?',
            a: 'The README lists Windows and version 0.3.0 ships a Windows x64 build, yet the only [open issue](https://github.com/remorses/usecomputer/issues/1), from March 2026, still asks for Windows support.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'usecomputer is a small, open-source way to give an existing agent real desktop control on three systems, with clear commands and a coordinate map. It does not make your setup local by itself, and the permissions it needs are broad. The passkey skill shows how far that control can reach. It suits developers who choose their model and watch what the agent does; anyone looking for a finished local assistant should pick something else.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[usecomputer repository](https://github.com/remorses/usecomputer): README, LICENSE and source code, read 25 December 2026.',
          '[Changelog](https://github.com/remorses/usecomputer/blob/main/CHANGELOG.md): permissions, set-value and wake.',
          '[approving-passkeys skill](https://github.com/remorses/usecomputer/blob/main/skills/approving-passkeys/SKILL.md).',
          '[Release 0.3.0](https://github.com/remorses/usecomputer/releases/tag/v0.3.0): binaries and notes.',
          '[Issue 1](https://github.com/remorses/usecomputer/issues/1): the open Windows request.',
          '[Project site](https://usecomputer.org).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LocalDive Review](/power-local-llm/localdive-review): a desktop assistant with local models.',
          '[TabPilot Review](/power-local-llm/tabpilot-review): let a coding agent control Chrome.',
          '[browser-use Review](/power-local-llm/browser-use-review): browser tasks from Python.',
          '[phone-harness Review](/power-local-llm/phone-harness-review): the same idea for phones.',
          '[Local LLM Software Directory](/directory): the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'usecomputer: Its Repo Has a Passkey Approval Skill',
      description: 'usecomputer gives AI agents screenshots, clicks and typing on your desktop. No model is included, and one repo skill approves passkeys. Check first.',
      url: 'https://www.promptquorum.com/power-local-llm/usecomputer-review',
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
        audienceType: 'Developers connecting an AI agent to their desktop',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'usecomputer',
        },
        {
          '@type': 'Thing',
          name: 'Desktop automation',
        },
        {
          '@type': 'Thing',
          name: 'AI agents',
        },
        {
          '@type': 'Thing',
          name: 'Computer use',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/usecomputer-review',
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
          name: 'usecomputer Review',
          item: 'https://www.promptquorum.com/power-local-llm/usecomputer-review',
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
    title: 'usecomputer: Im Repo liegt ein Passkey-Freigabe-Skill',
    seoTitle: 'usecomputer: Im Repo liegt ein Passkey-Freigabe-Skill',
    intro: 'usecomputer ist ein kostenloses Kommandozeilenwerkzeug unter MIT-Lizenz von Tommy D. Rossi, mit dem ein KI-Agent unter macOS, Linux und Windows Screenshots macht und Maus und Tastatur steuert. Version 0.3.0 erschien am 14. Dezember 2026, der neueste gesehene Commit stammt vom 22. Dezember 2026. Diese Rezension stützt sich auf das [Repository](https://github.com/remorses/usecomputer), die [Projektseite](https://usecomputer.org) und den Quellcode; PromptQuorum hat das Werkzeug weder installiert noch getestet.',
    metaDescription: 'usecomputer gibt KI-Agenten Screenshots, Klicks und Tippen auf Ihrem Desktop. Kein Modell dabei, ein Skill im Repo bestätigt Passkeys. Erst prüfen.',
    twitterDescription: 'Eine Open-Source-Schicht zur Desktopsteuerung für KI-Agenten. Was sie braucht, was sie erreicht und was das Repository zusätzlich enthält.',
    audience: 'Entwickler, die einen KI-Agenten ihren Desktop bedienen lassen möchten und Berechtigungen, Grenzen und Modellanforderungen kennen müssen.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'usecomputer test',
    targetKeywords: [
      'usecomputer test',
      'usecomputer',
      'desktop automatisierung ki agent',
      'computer use cli',
      'usecomputer passkey',
    ],
    current_models_mentioned: [
      'GPT',
      'Claude',
    ],
    current_hardware_mentioned: [
      'macOS',
      'Linux',
      'Windows',
    ],
    leadAnswerBlock: '**usecomputer ist ein kostenloses Open-Source-Werkzeug für die Kommandozeile, mit dem ein KI-Agent einen Desktop unter macOS, Linux und Windows sieht und bedient.** **Ein eigenes Modell bringt es nicht mit, und im Repository liegt auch ein Skill, der Passkey-Abfragen mit Ihrem Mac-Anmeldepasswort bestätigt.**',
    quickAnswerTop: {
      de: {
        question: 'Führt usecomputer ein lokales KI-Modell aus?',
        answer: 'Nein. Es führt nur Aktionen aus; welcher Klick folgt, entscheidet der angeschlossene Agent. Die Beispiele in der README nutzen die gehosteten Computer-Tools von OpenAI und Anthropic; ein Aufbau mit lokalem Modell ist nicht dokumentiert.',
        bullets: [
          'Screenshots gehen an das Modell, das Ihr Agent verwendet.',
          'Klicks und Tastendrücke führt ein natives Programm auf Ihrem Rechner aus.',
          'Ein lokales Vision-Modell müssten Sie selbst anbinden; hier wurde das nicht versucht.',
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
        label: 'Bevor Sie usecomputer installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist usecomputer?',
        anchor: 'what-is-usecomputer',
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
        label: 'Funktionen des Werkzeugs',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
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
            text: 'usecomputer ist ein Werkzeug zur Desktop-Automatisierung und eine TypeScript-Bibliothek, die Entscheidungen eines Agenten in Screenshots, Klicks, Tippen und Scrollen umsetzt.',
          },
          {
            type: 'plain-terms',
            text: 'Es sind Hände und Augen für einen KI-Agenten; gedacht wird in dem Modell, mit dem der Agent verbunden ist.',
          },
        ],
        items: [
          'Pflege: Version 0.3.0 vom 14. Dezember 2026 und ein Commit vom 22. Dezember 2026, daher keine Warnung vor einem verwaisten Projekt.',
          'Befehle: Screenshot, Klick, Tippen, Tastendruck, Scrollen, Ziehen, Mausbewegung und Fensterliste.',
          'Preis und Lizenz: kostenlos, MIT.',
          'Form: Installation über npm, dazu fertige native Binärdateien auf GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Repository, Quellcode, Changelog und Projektseite. Wie treffsicher Agenten damit klicken, wird nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie usecomputer installieren',
        content: '**Lesen Sie den Passkey-Skill und die Berechtigungen, bevor Sie einem Agenten dieses Werkzeug geben.**',
        items: [
          'Was die Startseite nicht voranstellt: Das Repository enthält [approving-passkeys](https://github.com/remorses/usecomputer/blob/main/skills/approving-passkeys/SKILL.md), einen Skill, bei dem der Agent die Schaltflächen der macOS-Passkey-Dialoge drückt und Ihr Anmeldepasswort aus dem Schlüsselbund in das Passwortfenster leitet. Das geht erst, nachdem Sie das Passwort selbst im Schlüsselbund gespeichert haben, und der Skill weist an, nur von Ihnen gewünschte Abfragen zu bestätigen. Laut [Release 0.3.0](https://github.com/remorses/usecomputer/releases/tag/v0.3.0) wurde dieses so ohne menschliches Zutun freigegeben. Welche Skills der dokumentierte Installationsbefehl hinzufügt, wurde nicht geprüft.',
          'Bekannte Grenze: observe und wake gibt es nur unter macOS, und laut [Quellcode](https://github.com/remorses/usecomputer/blob/main/zig/src/lib.zig) sind Fenster-Screenshots unter Linux noch nicht möglich.',
          'Vorsicht: Ein Agent mit diesem Werkzeug kann, was Sie mit Maus und Tastatur können, und observe streamt globale Eingaben einschließlich Ihrer Tastendrücke.',
          'Alternativen: [LocalDive](/de/power-local-llm/localdive-review), [TabPilot](/de/power-local-llm/tabpilot-review) oder [browser-use](/de/power-local-llm/browser-use-review).',
          'Was diese Seite ergänzt: den Passkey-Skill, die fehlende Dokumentation zu lokalen Modellen und die Grenzen je Plattform.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat usecomputer nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-usecomputer',
        title: 'Was ist usecomputer?',
        content: [
          '**usecomputer ist die Ausführungsschicht für Computer-Use-Agenten: Es erfasst den Bildschirm und sendet Maus- und Tastatureingaben.** Screenshots werden auf höchstens 1568 Pixel an der langen Seite verkleinert und mit einer Koordinatenzuordnung geliefert, damit ein im Bild gewählter Klick die richtige Stelle trifft.',
          'Tommy D. Rossi hat es in Zig geschrieben; nutzbar im Terminal oder als TypeScript-Bibliothek. Ein Sprach- oder Vision-Modell ist nicht enthalten.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**usecomputer wird im Terminal installiert; einen grafischen Installer gibt es nicht.**',
        ],
        columns: [
          'Weg',
          'So kommen Sie daran',
        ],
        rows: [
          {
            Weg: 'npm',
            'So kommen Sie daran': '`npm install -g usecomputer`',
          },
          {
            Weg: 'Agent-Skill',
            'So kommen Sie daran': '`npx -y skills add remorses/usecomputer -g -y`',
          },
          {
            Weg: 'Binärdateien',
            'So kommen Sie daran': 'tar.gz/zip für Mac, Linux, Windows: [Releases](https://github.com/remorses/usecomputer/releases/latest)',
          },
          {
            Weg: 'Website',
            'So kommen Sie daran': '[usecomputer.org](https://usecomputer.org)',
          },
          {
            Weg: 'Datenschutzerklärung',
            'So kommen Sie daran': 'Keine eigene Seite gefunden',
          },
          {
            Weg: 'Quellcode',
            'So kommen Sie daran': '[remorses/usecomputer](https://github.com/remorses/usecomputer), MIT',
          },
        ],
        note: 'Version 0.3.0, veröffentlicht am 14. Dezember 2026. Laut README braucht der native Kern keine Node.js-Laufzeit.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Verlangt werden vor allem Systemberechtigungen, weniger Hardware.**',
        ],
        columns: [
          'Punkt',
          'Angabe der Quellen',
        ],
        rows: [
          {
            Punkt: 'Steuerung unter macOS',
            'Angabe der Quellen': 'Bedienungshilfen und Bildschirmaufnahme',
          },
          {
            Punkt: 'observe unter macOS',
            'Angabe der Quellen': 'Berechtigung zur Eingabeüberwachung',
          },
          {
            Punkt: 'Linux',
            'Angabe der Quellen': 'X11 mit DISPLAY; Wayland über XWayland',
          },
          {
            Punkt: 'Windows',
            'Angabe der Quellen': 'Interaktiver Desktop; gesperrt keine Eingabe',
          },
          {
            Punkt: 'KI-Modell',
            'Angabe der Quellen': 'Nicht enthalten; kommt von Ihrem Agenten',
          },
        ],
        note: 'Für das Werkzeug selbst gibt es keine RAM- oder Grafikangabe; ein lokal betriebenes Modell bringt eigene Anforderungen mit.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen des Werkzeugs',
        content: [
          '**Alle Punkte stammen aus README und Changelog; nichts davon wurde hier getestet.**',
        ],
        items: [
          '**Koordinaten prüfen.** debug-point zeichnet vor dem Klick eine Markierung an die Zielstelle.',
          '**Fenster-Screenshots.** Ein einzelnes Fenster lässt sich erfassen, damit das Modell ein kleineres Bild erhält.',
          '**set-value.** Unter macOS schreibt es über die Bedienungshilfen ins fokussierte Feld, auch in Passwortfenster, die getippte Tasten ignorieren.',
          '**wake.** Unter macOS weckt es ein schlafendes Display; bei Passwortsperre brechen Befehle mit SCREEN_LOCKED ab.',
          '**Bibliothek und Agenten.** TypeScript-Funktionen spiegeln die Befehle, und ein Kitty-Grafikmodus reicht Bilder an ein OpenCode-Plugin weiter.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Die Befehle laufen auf Ihrem Rechner, was mit einem Screenshot geschieht, hängt aber vom Agenten ab.** Nutzt er ein gehostetes Modell, gehen Bilder Ihres Bildschirms an diesen Anbieter.',
          'Eine Datenschutzseite wurde nicht gefunden, und eine Textsuche im Quellcode fand keine Analysebibliothek.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Eine Textsuche ist kein Audit. PromptQuorum hat keinen Netzwerkverkehr untersucht.',
          },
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
            App: '[LocalDive](/de/power-local-llm/localdive-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'Assistent mit lokalen Modellen über Ollama',
          },
          {
            App: '[TabPilot](/de/power-local-llm/tabpilot-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Steuert nur Chrome, nicht den ganzen Desktop',
          },
          {
            App: '[browser-use](/de/power-local-llm/browser-use-review)',
            Plattformen: 'Mac, Windows, Linux, Web',
            'Preis / Lizenz': 'Bibliothek gratis, Cloud kostenpflichtig / MIT',
            'Wichtigster Unterschied': 'Web-Aufgaben; lokales Ollama möglich',
          },
        ],
        note: 'usecomputer passt, wenn Sie schon einen Agenten haben und Eingaben auf dem ganzen Desktop brauchen; keines wurde dagegen getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann ich usecomputer mit einem lokalen Modell nutzen?',
            a: 'Das Projekt dokumentiert es nicht. Jeder Agent, der Shell-Befehle ausführen kann, kann das Werkzeug aufrufen; wie gut ein lokales Vision-Modell Klickpositionen wählt, ist hier ungetestet.',
          },
          {
            q: 'Warum bricht ein Befehl mit SCREEN_LOCKED ab?',
            a: 'Seit Version 0.3.0 brechen Eingabe- und Screenshot-Befehle bei gesperrtem Bildschirm ab. Unter macOS soll wake eine Sperre ohne Passwort aufheben; eine Korrektur für Fälle, in denen das scheiterte, ist noch nicht veröffentlicht.',
          },
          {
            q: 'Läuft usecomputer unter Windows?',
            a: 'Die README nennt Windows und Version 0.3.0 enthält einen Windows-x64-Build, doch das einzige [offene Issue](https://github.com/remorses/usecomputer/issues/1) von März 2026 fragt noch nach Windows-Unterstützung.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'usecomputer ist ein kleiner Open-Source-Weg, einem vorhandenen Agenten echte Desktopsteuerung auf drei Systemen zu geben, mit klaren Befehlen und Koordinatenzuordnung. Lokal wird Ihr Aufbau dadurch nicht von selbst, und die nötigen Berechtigungen sind weitreichend. Der Passkey-Skill zeigt, wie weit die Kontrolle reichen kann. Geeignet für Entwickler, die ihr Modell selbst wählen und dem Agenten zusehen; wer einen fertigen lokalen Assistenten sucht, sollte etwas anderes nehmen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Repository von usecomputer](https://github.com/remorses/usecomputer): README, LICENSE und Quellcode, gelesen am 25. Dezember 2026.',
          '[Changelog](https://github.com/remorses/usecomputer/blob/main/CHANGELOG.md): Berechtigungen, set-value und wake.',
          '[Skill approving-passkeys](https://github.com/remorses/usecomputer/blob/main/skills/approving-passkeys/SKILL.md).',
          '[Release 0.3.0](https://github.com/remorses/usecomputer/releases/tag/v0.3.0): Binärdateien und Hinweise.',
          '[Issue 1](https://github.com/remorses/usecomputer/issues/1): die offene Windows-Anfrage.',
          '[Projektseite](https://usecomputer.org).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[LocalDive im Test](/de/power-local-llm/localdive-review): Desktop-Assistent mit lokalen Modellen.',
          '[TabPilot im Test](/de/power-local-llm/tabpilot-review): Ein Coding-Agent steuert Chrome.',
          '[browser-use im Test](/de/power-local-llm/browser-use-review): Browser-Aufgaben mit Python.',
          '[phone-harness im Test](/de/power-local-llm/phone-harness-review): dieselbe Idee für Smartphones.',
          '[Verzeichnis lokaler KI-Software](/de/directory): der vollständige Katalog.',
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
    title: 'usecomputer: su repo trae un skill para passkeys',
    seoTitle: 'usecomputer: su repo trae un skill para passkeys',
    intro: 'usecomputer es una herramienta de línea de comandos gratuita con licencia MIT, de Tommy D. Rossi, que permite a un agente de IA hacer capturas y controlar el ratón y el teclado en macOS, Linux y Windows. La versión 0.3.0 se publicó el 14 de diciembre de 2026 y el último commit que vimos es del 22 de diciembre de 2026. Este análisis se basa en el [repositorio](https://github.com/remorses/usecomputer), la [web del proyecto](https://usecomputer.org) y el código fuente; PromptQuorum no ha instalado ni probado la herramienta.',
    metaDescription: 'usecomputer da a agentes de IA capturas, clics y teclado en tu escritorio. No incluye modelo y un skill del repo aprueba passkeys. Revísalo antes.',
    twitterDescription: 'Una capa de código abierto para que agentes de IA controlen el escritorio. Qué necesita, hasta dónde llega y qué más trae el repositorio.',
    audience: 'Desarrolladores que quieren que un agente de IA maneje su escritorio y necesitan conocer permisos, límites y requisitos de modelo.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'usecomputer análisis',
    targetKeywords: [
      'usecomputer análisis',
      'usecomputer',
      'automatización de escritorio agente ia',
      'computer use cli',
      'usecomputer passkey',
    ],
    current_models_mentioned: [
      'GPT',
      'Claude',
    ],
    current_hardware_mentioned: [
      'macOS',
      'Linux',
      'Windows',
    ],
    leadAnswerBlock: '**usecomputer es una herramienta de línea de comandos gratuita y de código abierto que permite a un agente de IA ver y manejar un escritorio en macOS, Linux y Windows.** **No trae un modelo propio, y su repositorio incluye además un skill que aprueba avisos de passkey con la contraseña de inicio de sesión de tu Mac.**',
    quickAnswerTop: {
      es: {
        question: '¿usecomputer ejecuta un modelo de IA local?',
        answer: 'No. Solo ejecuta acciones; el agente que conectes decide dónde hacer clic. Los ejemplos del README usan las herramientas de computadora alojadas de OpenAI y Anthropic, y no se documenta ninguna configuración con un modelo local.',
        bullets: [
          'Las capturas van al modelo que use tu agente.',
          'Los clics y pulsaciones los ejecuta un programa nativo en tu equipo.',
          'Un modelo de visión local tendrías que conectarlo tú; aquí no se ha intentado.',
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
        label: 'Antes de instalar usecomputer',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es usecomputer?',
        anchor: 'what-is-usecomputer',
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
        label: 'Funciones de la herramienta',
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
            text: 'usecomputer es una herramienta de automatización de escritorio y biblioteca TypeScript que convierte las decisiones de un agente en capturas, clics, texto y desplazamiento.',
          },
          {
            type: 'plain-terms',
            text: 'Son las manos y los ojos de un agente de IA; el razonamiento ocurre en el modelo al que esté conectado.',
          },
        ],
        items: [
          'Mantenimiento: versión 0.3.0 del 14 de diciembre de 2026 y un commit del 22 de diciembre de 2026, así que no aplica el aviso de proyecto abandonado.',
          'Comandos: captura, clic, escritura, pulsación, desplazamiento, arrastre, movimiento del ratón y lista de ventanas.',
          'Precio y licencia: gratis, MIT.',
          'Formato: se instala con npm y hay binarios nativos en GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en el repositorio, el código, el registro de cambios y la web. No se valora la precisión con la que hacen clic los agentes.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar usecomputer',
        content: '**Lee el skill de passkeys y la lista de permisos antes de dar esta herramienta a un agente.**',
        items: [
          'Lo que la portada no destaca: el repositorio contiene [approving-passkeys](https://github.com/remorses/usecomputer/blob/main/skills/approving-passkeys/SKILL.md), un skill en el que el agente pulsa los botones de los diálogos de passkey de macOS y envía tu contraseña de inicio de sesión desde el Llavero a la ventana de contraseña. Solo funciona si antes la guardas tú en el Llavero, y ordena aprobar únicamente los avisos que pediste. La [versión 0.3.0](https://github.com/remorses/usecomputer/releases/tag/v0.3.0) dice que se aprobó así, sin ninguna persona de por medio. No se ha comprobado qué skills añade el comando de instalación documentado.',
          'Límite conocido: observe y wake solo funcionan en macOS, y según el [código](https://github.com/remorses/usecomputer/blob/main/zig/src/lib.zig) las capturas de ventana aún no se admiten en Linux.',
          'Cuidado: un agente con esta herramienta puede hacer lo que tú haces con ratón y teclado, y observe transmite eventos globales de entrada, incluidas tus pulsaciones.',
          'Alternativas: [LocalDive](/es/power-local-llm/localdive-review), [TabPilot](/es/power-local-llm/tabpilot-review) o [browser-use](/es/power-local-llm/browser-use-review).',
          'Qué aporta esta página: el skill de passkeys, la falta de documentación para modelos locales y los límites por plataforma.',
        ],
        note: 'Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado usecomputer.',
      },
      overview: {
        id: 'what-is-usecomputer',
        title: '¿Qué es usecomputer?',
        content: [
          '**usecomputer es la capa de ejecución para agentes que usan el ordenador: captura la pantalla y envía entradas de ratón y teclado.** Las capturas se reducen a un máximo de 1568 píxeles en el lado largo e incluyen un mapa de coordenadas, para que un clic elegido sobre la imagen caiga en el punto correcto.',
          'Tommy D. Rossi la escribió en Zig; se usa desde la terminal o como biblioteca TypeScript. No incluye ningún modelo de lenguaje ni de visión.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**usecomputer se instala desde la terminal; no hay instalador gráfico.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'npm',
            'Cómo conseguirlo': '`npm install -g usecomputer`',
          },
          {
            'Opción': 'Skill para agentes',
            'Cómo conseguirlo': '`npx -y skills add remorses/usecomputer -g -y`',
          },
          {
            'Opción': 'Binarios',
            'Cómo conseguirlo': 'tar.gz/zip para Mac, Linux y Windows: [Releases](https://github.com/remorses/usecomputer/releases/latest)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[usecomputer.org](https://usecomputer.org)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirlo': 'No se encontró una página propia',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[remorses/usecomputer](https://github.com/remorses/usecomputer), MIT',
          },
        ],
        note: 'Versión 0.3.0, publicada el 14 de diciembre de 2026. Según el README, el núcleo nativo no necesita Node.js.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Los requisitos son permisos del sistema más que hardware.**',
        ],
        columns: [
          'Aspecto',
          'Qué dicen las fuentes',
        ],
        rows: [
          {
            Aspecto: 'Control en macOS',
            'Qué dicen las fuentes': 'Accesibilidad y grabación de pantalla',
          },
          {
            Aspecto: 'observe en macOS',
            'Qué dicen las fuentes': 'Permiso de monitorización de entrada',
          },
          {
            Aspecto: 'Linux',
            'Qué dicen las fuentes': 'Sesión X11 con DISPLAY; Wayland vía XWayland',
          },
          {
            Aspecto: 'Windows',
            'Qué dicen las fuentes': 'Escritorio interactivo; bloqueado no admite entrada',
          },
          {
            Aspecto: 'Modelo de IA',
            'Qué dicen las fuentes': 'No incluido; lo aporta tu agente',
          },
        ],
        note: 'No se publican requisitos de memoria ni de gráfica para la herramienta; un modelo local tendría los suyos.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones de la herramienta',
        content: [
          '**Todo procede del README y del registro de cambios; aquí no se ha probado nada.**',
        ],
        items: [
          '**Comprobar coordenadas.** debug-point dibuja una marca donde caería el clic antes de enviarlo.',
          '**Capturas de ventana.** Se puede capturar una sola ventana para dar al modelo una imagen más pequeña.',
          '**set-value.** En macOS escribe en el campo activo mediante Accesibilidad, incluso en ventanas de contraseña que ignoran las pulsaciones.',
          '**wake.** En macOS despierta una pantalla dormida; con bloqueo por contraseña los comandos terminan con SCREEN_LOCKED.',
          '**Biblioteca y agentes.** Funciones TypeScript equivalen a los comandos, y un modo gráfico Kitty pasa imágenes a un complemento de OpenCode.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Los comandos se ejecutan en tu equipo, pero lo que pasa con una captura depende del agente.** Si usa un modelo alojado, las imágenes de tu pantalla se envían a ese proveedor.',
          'No se encontró página de privacidad, y una búsqueda de texto en el código no halló bibliotecas de analítica.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Una búsqueda de texto no es una auditoría. PromptQuorum no ha inspeccionado el tráfico de red.',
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
            App: '[LocalDive](/es/power-local-llm/localdive-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia principal': 'Asistente con modelos locales vía Ollama',
          },
          {
            App: '[TabPilot](/es/power-local-llm/tabpilot-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Controla solo Chrome, no todo el escritorio',
          },
          {
            App: '[browser-use](/es/power-local-llm/browser-use-review)',
            Plataformas: 'Mac, Windows, Linux, Web',
            'Precio / licencia': 'Biblioteca gratis, nube de pago / MIT',
            'Diferencia principal': 'Tareas web; admite Ollama local',
          },
        ],
        note: 'Elige usecomputer si ya tienes un agente y necesitas controlar todo el escritorio; ninguno se ha probado frente a él.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puedo usar usecomputer con un modelo local?',
            a: 'El proyecto no lo documenta. Cualquier agente que ejecute comandos de shell puede llamarlo, pero aquí no se ha probado cómo elige los clics un modelo de visión local.',
          },
          {
            q: '¿Por qué un comando falla con SCREEN_LOCKED?',
            a: 'Desde la versión 0.3.0, los comandos de entrada y captura se detienen con la pantalla bloqueada. En macOS, wake debe quitar un bloqueo sin contraseña; la corrección de los casos en que fallaba aún no está publicada.',
          },
          {
            q: '¿usecomputer funciona en Windows?',
            a: 'El README menciona Windows y la versión 0.3.0 incluye una compilación x64, pero la única [incidencia abierta](https://github.com/remorses/usecomputer/issues/1), de marzo de 2026, sigue pidiendo compatibilidad con Windows.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'usecomputer es una forma pequeña y abierta de dar a un agente existente control real del escritorio en tres sistemas, con comandos claros y mapa de coordenadas. Por sí sola no hace local tu montaje, y los permisos que pide son amplios. El skill de passkeys muestra hasta dónde llega ese control. Encaja con desarrolladores que eligen su modelo y vigilan al agente; quien busque un asistente local terminado debería elegir otra cosa.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Repositorio de usecomputer](https://github.com/remorses/usecomputer): README, LICENSE y código, consultados el 25 de diciembre de 2026.',
          '[Registro de cambios](https://github.com/remorses/usecomputer/blob/main/CHANGELOG.md): permisos, set-value y wake.',
          '[Skill approving-passkeys](https://github.com/remorses/usecomputer/blob/main/skills/approving-passkeys/SKILL.md).',
          '[Versión 0.3.0](https://github.com/remorses/usecomputer/releases/tag/v0.3.0): binarios y notas.',
          '[Incidencia 1](https://github.com/remorses/usecomputer/issues/1): la petición abierta sobre Windows.',
          '[Web del proyecto](https://usecomputer.org).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de LocalDive](/es/power-local-llm/localdive-review): asistente de escritorio con modelos locales.',
          '[Análisis de TabPilot](/es/power-local-llm/tabpilot-review): un agente de código controla Chrome.',
          '[Análisis de browser-use](/es/power-local-llm/browser-use-review): tareas de navegador con Python.',
          '[Análisis de phone-harness](/es/power-local-llm/phone-harness-review): la misma idea para móviles.',
          '[Directorio de software de IA local](/es/directory): el catálogo completo.',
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
    title: 'usecomputer : son dépôt contient un skill passkey',
    seoTitle: 'usecomputer : son dépôt contient un skill passkey',
    intro: 'usecomputer est un outil en ligne de commande gratuit sous licence MIT, de Tommy D. Rossi, qui permet à un agent IA de capturer l’écran et de piloter la souris et le clavier sur macOS, Linux et Windows. La version 0.3.0 date du 14 décembre 2026 et le dernier commit vu du 22 décembre 2026. Cet avis repose sur le [dépôt](https://github.com/remorses/usecomputer), le [site du projet](https://usecomputer.org) et le code source ; PromptQuorum n’a ni installé ni testé l’outil.',
    metaDescription: 'usecomputer donne aux agents IA captures, clics et saisie sur votre bureau. Sans modèle inclus, avec un skill qui valide les passkeys. À vérifier.',
    twitterDescription: 'Une couche open source pour que des agents IA pilotent le bureau. Ses besoins, sa portée et ce que le dépôt ajoute avant de l’installer.',
    audience: 'Les développeurs qui veulent laisser un agent IA utiliser leur bureau et doivent connaître autorisations, limites et besoins en modèle.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'usecomputer avis',
    targetKeywords: [
      'usecomputer avis',
      'usecomputer',
      'automatisation de bureau agent ia',
      'computer use cli',
      'usecomputer passkey',
    ],
    current_models_mentioned: [
      'GPT',
      'Claude',
    ],
    current_hardware_mentioned: [
      'macOS',
      'Linux',
      'Windows',
    ],
    leadAnswerBlock: '**usecomputer est un outil en ligne de commande gratuit et open source qui permet à un agent IA de voir et de manipuler un bureau sous macOS, Linux et Windows.** **Il ne fournit aucun modèle, et son dépôt contient aussi un skill qui valide les demandes de passkey avec le mot de passe de session de votre Mac.**',
    quickAnswerTop: {
      fr: {
        question: 'usecomputer exécute-t-il un modèle IA local ?',
        answer: 'Non. Il se contente d’exécuter des actions ; c’est l’agent connecté qui choisit où cliquer. Les exemples du README utilisent les outils hébergés d’OpenAI et d’Anthropic, et aucune configuration avec un modèle local n’est documentée.',
        bullets: [
          'Les captures partent vers le modèle utilisé par votre agent.',
          'Les clics et frappes sont exécutés par un programme natif sur votre ordinateur.',
          'Un modèle de vision local resterait à brancher vous-même ; cela n’a pas été essayé ici.',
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
        label: 'Avant d’installer usecomputer',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que usecomputer ?',
        anchor: 'what-is-usecomputer',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions de l’outil',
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
            text: 'usecomputer est un outil d’automatisation du bureau et une bibliothèque TypeScript qui transforment les décisions d’un agent en captures, clics, saisie et défilement.',
          },
          {
            type: 'plain-terms',
            text: 'Ce sont les mains et les yeux d’un agent IA ; la réflexion se fait dans le modèle auquel il est relié.',
          },
        ],
        items: [
          'Maintenance : version 0.3.0 du 14 décembre 2026 et commit du 22 décembre 2026 ; aucun avertissement de projet abandonné ne s’applique.',
          'Commandes : capture, clic, saisie, touches, défilement, glisser, déplacement de la souris et liste des fenêtres.',
          'Prix et licence : gratuit, MIT.',
          'Forme : installation par npm, avec des binaires natifs prêts sur GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après le dépôt, le code source, le journal des modifications et le site. La précision des clics des agents n’est pas évaluée.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer usecomputer',
        content: '**Lisez le skill passkey et la liste des autorisations avant de confier cet outil à un agent.**',
        items: [
          'Ce que la page d’accueil ne met pas en avant : le dépôt contient [approving-passkeys](https://github.com/remorses/usecomputer/blob/main/skills/approving-passkeys/SKILL.md), un skill où l’agent appuie sur les boutons des boîtes de dialogue passkey de macOS et transmet votre mot de passe de session depuis le Trousseau vers la fenêtre de mot de passe. Il faut d’abord enregistrer ce mot de passe vous-même dans le Trousseau, et le skill demande de ne valider que vos demandes. La [version 0.3.0](https://github.com/remorses/usecomputer/releases/tag/v0.3.0) indique avoir été approuvée ainsi, sans intervention humaine. Les skills ajoutés par la commande documentée n’ont pas été vérifiés.',
          'Limite connue : observe et wake n’existent que sur macOS, et selon le [code source](https://github.com/remorses/usecomputer/blob/main/zig/src/lib.zig) la capture d’une fenêtre n’est pas encore prise en charge sous Linux.',
          'Prudence : un agent doté de cet outil peut faire ce que vous faites à la souris et au clavier, et observe diffuse les entrées globales, dont vos frappes.',
          'Alternatives : [LocalDive](/fr/power-local-llm/localdive-review), [TabPilot](/fr/power-local-llm/tabpilot-review) ou [browser-use](/fr/power-local-llm/browser-use-review).',
          'Ce que cette page ajoute : le skill passkey, l’absence de documentation pour les modèles locaux et les limites par plateforme.',
        ],
        note: 'Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé usecomputer.',
      },
      overview: {
        id: 'what-is-usecomputer',
        title: 'Qu’est-ce que usecomputer ?',
        content: [
          '**usecomputer est la couche d’exécution des agents qui utilisent l’ordinateur : il capture l’écran et envoie souris et clavier.** Les captures sont réduites à 1568 pixels au plus sur le grand côté et accompagnées d’une table de coordonnées, afin qu’un clic choisi sur l’image tombe au bon endroit.',
          'Tommy D. Rossi l’a écrit en Zig ; il s’utilise au terminal ou comme bibliothèque TypeScript. Aucun modèle de langage ni de vision n’est inclus.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**usecomputer s’installe depuis un terminal ; il n’existe pas d’installateur graphique.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'npm',
            'Comment l’obtenir': '`npm install -g usecomputer`',
          },
          {
            Option: 'Skill pour agent',
            'Comment l’obtenir': '`npx -y skills add remorses/usecomputer -g -y`',
          },
          {
            Option: 'Binaires',
            'Comment l’obtenir': 'tar.gz/zip Mac, Linux, Windows : [Releases](https://github.com/remorses/usecomputer/releases/latest)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[usecomputer.org](https://usecomputer.org)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': 'Aucune page dédiée trouvée',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[remorses/usecomputer](https://github.com/remorses/usecomputer), MIT',
          },
        ],
        note: 'Version 0.3.0, publiée le 14 décembre 2026. Selon le README, le cœur natif n’exige pas Node.js.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**Les exigences portent sur les autorisations système plutôt que sur le matériel.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Contrôle sur macOS',
            'Ce que disent les sources': 'Accessibilité et enregistrement de l’écran',
          },
          {
            'Élément': 'observe sur macOS',
            'Ce que disent les sources': 'Autorisation de surveillance des saisies',
          },
          {
            'Élément': 'Linux',
            'Ce que disent les sources': 'Session X11 avec DISPLAY ; Wayland via XWayland',
          },
          {
            'Élément': 'Windows',
            'Ce que disent les sources': 'Bureau interactif ; aucune saisie si verrouillé',
          },
          {
            'Élément': 'Modèle IA',
            'Ce que disent les sources': 'Non inclus ; fourni par votre agent',
          },
        ],
        note: 'Aucune exigence de mémoire ou de carte graphique n’est publiée pour l’outil ; un modèle local aurait les siennes.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions de l’outil',
        content: [
          '**Tout vient du README et du journal des modifications ; rien n’a été testé ici.**',
        ],
        items: [
          '**Vérifier les coordonnées.** debug-point dessine un repère à l’endroit du futur clic.',
          '**Capture de fenêtre.** Une seule fenêtre peut être capturée pour fournir une image plus petite au modèle.',
          '**set-value.** Sur macOS, il écrit dans le champ actif via l’accessibilité, y compris dans les fenêtres de mot de passe qui ignorent les frappes.',
          '**wake.** Sur macOS, il réveille un écran en veille ; avec un verrouillage par mot de passe, les commandes s’arrêtent sur SCREEN_LOCKED.',
          '**Bibliothèque et agents.** Des fonctions TypeScript reprennent les commandes, et un mode graphique Kitty transmet les images à un greffon OpenCode.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Les commandes s’exécutent sur votre ordinateur, mais le sort d’une capture dépend de l’agent.** S’il utilise un modèle hébergé, des images de votre écran sont envoyées à ce fournisseur.',
          'Aucune page de confidentialité n’a été trouvée, et une recherche textuelle dans le code n’a révélé aucune bibliothèque d’analyse.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Une recherche textuelle n’est pas un audit. PromptQuorum n’a pas inspecté le trafic réseau.',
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
          'Différence principale',
        ],
        rows: [
          {
            Application: '[LocalDive](/fr/power-local-llm/localdive-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'Assistant avec modèles locaux via Ollama',
          },
          {
            Application: '[TabPilot](/fr/power-local-llm/tabpilot-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Pilote seulement Chrome, pas tout le bureau',
          },
          {
            Application: '[browser-use](/fr/power-local-llm/browser-use-review)',
            Plateformes: 'Mac, Windows, Linux, Web',
            'Prix / licence': 'Bibliothèque gratuite, cloud payant / MIT',
            'Différence principale': 'Tâches web ; Ollama local possible',
          },
        ],
        note: 'Choisissez usecomputer si vous avez déjà un agent et voulez piloter tout le bureau ; aucun n’a été testé face à lui.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Puis-je utiliser usecomputer avec un modèle local ?',
            a: 'Le projet ne le documente pas. Tout agent capable de lancer des commandes shell peut l’appeler, mais la précision des clics d’un modèle de vision local n’a pas été testée ici.',
          },
          {
            q: 'Pourquoi une commande échoue-t-elle avec SCREEN_LOCKED ?',
            a: 'Depuis la version 0.3.0, les commandes de saisie et de capture s’arrêtent quand l’écran est verrouillé. Sur macOS, wake est censé lever un verrouillage sans mot de passe ; le correctif des cas d’échec n’est pas encore publié.',
          },
          {
            q: 'usecomputer fonctionne-t-il sous Windows ?',
            a: 'Le README cite Windows et la version 0.3.0 fournit un binaire x64, mais le seul [ticket ouvert](https://github.com/remorses/usecomputer/issues/1), de mars 2026, réclame encore la prise en charge de Windows.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'usecomputer est un moyen modeste et ouvert de donner à un agent existant un vrai contrôle du bureau sur trois systèmes, avec des commandes claires et une table de coordonnées. Il ne rend pas à lui seul votre installation locale, et les autorisations demandées sont larges. Le skill passkey montre jusqu’où va ce contrôle. Il convient aux développeurs qui choisissent leur modèle et surveillent l’agent ; qui cherche un assistant local prêt à l’emploi devrait regarder ailleurs.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dépôt usecomputer](https://github.com/remorses/usecomputer) : README, LICENSE et code, consultés le 25 décembre 2026.',
          '[Journal des modifications](https://github.com/remorses/usecomputer/blob/main/CHANGELOG.md) : autorisations, set-value et wake.',
          '[Skill approving-passkeys](https://github.com/remorses/usecomputer/blob/main/skills/approving-passkeys/SKILL.md).',
          '[Version 0.3.0](https://github.com/remorses/usecomputer/releases/tag/v0.3.0) : binaires et notes.',
          '[Ticket 1](https://github.com/remorses/usecomputer/issues/1) : la demande ouverte sur Windows.',
          '[Site du projet](https://usecomputer.org).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur LocalDive](/fr/power-local-llm/localdive-review) : assistant de bureau avec modèles locaux.',
          '[Avis sur TabPilot](/fr/power-local-llm/tabpilot-review) : un agent de code pilote Chrome.',
          '[Avis sur browser-use](/fr/power-local-llm/browser-use-review) : tâches de navigateur en Python.',
          '[Avis sur phone-harness](/fr/power-local-llm/phone-harness-review) : la même idée pour les téléphones.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) : le catalogue complet.',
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
    title: 'usecomputer：リポジトリにパスキー承認スキル',
    seoTitle: 'usecomputer：リポジトリにパスキー承認スキル',
    intro: 'usecomputerは、Tommy D. Rossi氏によるMITライセンスの無料コマンドラインツールで、AIエージェントがmacOS・Linux・Windowsで画面を撮影し、マウスとキーボードを操作できるようにします。バージョン0.3.0は2026年12月14日公開、確認できた最新コミットは2026年12月22日です。本レビューは[リポジトリ](https://github.com/remorses/usecomputer)、[公式サイト](https://usecomputer.org)、ソースコードに基づき、PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'usecomputerはAIエージェントに画面撮影・クリック・入力を与えます。モデルは非同梱で、リポジトリにはパスキー承認スキルもあります。導入前に確認を。',
    twitterDescription: 'AIエージェント向けのオープンソースなデスクトップ操作レイヤー。必要な権限、できること、リポジトリの追加内容を確認します。',
    audience: 'AIエージェントにデスクトップを操作させたい開発者で、権限・制限・モデル要件を知りたい方。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'usecomputer レビュー',
    targetKeywords: [
      'usecomputer レビュー',
      'usecomputer',
      'デスクトップ自動化 AIエージェント',
      'computer use cli',
      'usecomputer パスキー',
    ],
    current_models_mentioned: [
      'GPT',
      'Claude',
    ],
    current_hardware_mentioned: [
      'macOS',
      'Linux',
      'Windows',
    ],
    leadAnswerBlock: '**usecomputerは、AIエージェントがmacOS・Linux・Windowsのデスクトップを見て操作するための、無料のオープンソースCLIです。** **モデルは付属せず、リポジトリにはMacのログインパスワードでパスキー確認を承認するスキルも含まれます。**',
    quickAnswerTop: {
      ja: {
        question: 'usecomputerはローカルAIモデルを実行しますか？',
        answer: 'いいえ。操作を実行するだけで、どこをクリックするかは接続したエージェントが決めます。READMEの例はOpenAIとAnthropicのホスト型ツールを使っており、ローカルモデルの設定方法は記載されていません。',
        bullets: [
          'スクリーンショットは、エージェントが使うモデルに送られます。',
          'クリックやキー入力は、PC上のネイティブプログラムが実行します。',
          'ローカルの視覚モデルは自分で接続する必要があり、ここでは試していません。',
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
        label: 'usecomputerをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'usecomputerとは',
        anchor: 'what-is-usecomputer',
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
        label: 'ツールの主な機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '競合・代替アプリ',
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
            text: 'usecomputerは、エージェントの判断を画面撮影・クリック・入力・スクロールに変える、デスクトップ自動化ツール兼TypeScriptライブラリです。',
          },
          {
            type: 'plain-terms',
            text: 'AIエージェントの手と目にあたり、考える部分は接続先のモデルが担います。',
          },
        ],
        items: [
          'メンテナンス状況：2026年12月14日の0.3.0と12月22日のコミットがあるため、更新停止の警告は対象外です。',
          'コマンド：撮影、クリック、文字入力、キー押下、スクロール、ドラッグ、マウス移動、ウィンドウ一覧。',
          '価格とライセンス：無料、MIT。',
          '形態：npmで導入し、GitHubにビルド済みバイナリもあります。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'リポジトリ、ソースコード、変更履歴、公式サイトに基づきます。エージェントのクリック精度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'usecomputerをインストールする前に',
        content: '**エージェントに渡す前に、パスキースキルと必要権限を確認してください。**',
        items: [
          'トップページで強調されていない点：リポジトリの[approving-passkeys](https://github.com/remorses/usecomputer/blob/main/skills/approving-passkeys/SKILL.md)は、エージェントがmacOSのパスキーダイアログのボタンを押し、キーチェーンのログインパスワードを入力欄に渡すスキルです。先に自分でキーチェーンに保存した場合にのみ動き、依頼した確認だけを承認するよう指示しています。[0.3.0のリリース](https://github.com/remorses/usecomputer/releases/tag/v0.3.0)には、人の手を介さずこの方法で承認したとあります。案内されたコマンドがどのスキルを追加するかは確認していません。',
          '既知の制限：observeとwakeはmacOSのみで、[ソース](https://github.com/remorses/usecomputer/blob/main/zig/src/lib.zig)によるとLinuxのウィンドウ撮影は未対応です。',
          '注意点：このツールを持つエージェントはマウスとキーボードでできることを行え、observeはキー入力を含む全体の入力イベントを出力します。',
          '代替ツール：[LocalDive](/ja/power-local-llm/localdive-review)、[TabPilot](/ja/power-local-llm/tabpilot-review)、[browser-use](/ja/power-local-llm/browser-use-review)。',
          'このページの付加情報：パスキースキル、ローカルモデルの記載不足、OSごとの制限をまとめています。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはusecomputerをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-usecomputer',
        title: 'usecomputerとは',
        content: [
          '**usecomputerはコンピュータ操作エージェントの実行層です。画面を取り込み、マウスとキーボードの入力を送ります。** 画像は長辺1568ピクセル以下に縮小され、座標対応表が付くため、画像上で選んだ位置が実画面の正しい点になります。',
          'Tommy D. Rossi氏がZigで開発し、端末からもTypeScriptライブラリとしても使えます。言語モデルや視覚モデルは含みません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**usecomputerは端末から導入します。GUIのインストーラーはありません。**',
        ],
        columns: [
          '方法',
          '入手先',
        ],
        rows: [
          {
            '方法': 'npm',
            '入手先': '`npm install -g usecomputer`',
          },
          {
            '方法': 'エージェント用スキル',
            '入手先': '`npx -y skills add remorses/usecomputer -g -y`',
          },
          {
            '方法': 'バイナリ',
            '入手先': 'Mac・Linux・Windows用は[Releases](https://github.com/remorses/usecomputer/releases/latest)',
          },
          {
            '方法': '公式サイト',
            '入手先': '[usecomputer.org](https://usecomputer.org)',
          },
          {
            '方法': 'プライバシーポリシー',
            '入手先': '専用ページは見つかりませんでした',
          },
          {
            '方法': 'ソースコード',
            '入手先': '[remorses/usecomputer](https://github.com/remorses/usecomputer)、MIT',
          },
        ],
        note: 'バージョン0.3.0、2026年12月14日公開。READMEによるとネイティブ部分にNode.jsは不要です。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**必要なのはハードウェアより、OSの権限です。**',
        ],
        columns: [
          '項目',
          '出典の記載内容',
        ],
        rows: [
          {
            '項目': 'macOSの操作',
            '出典の記載内容': 'アクセシビリティと画面収録の権限',
          },
          {
            '項目': 'macOSのobserve',
            '出典の記載内容': '入力監視の権限',
          },
          {
            '項目': 'Linux',
            '出典の記載内容': 'DISPLAY設定済みのX11。WaylandはXWayland経由',
          },
          {
            '項目': 'Windows',
            '出典の記載内容': '対話型デスクトップ。ロック中は入力不可',
          },
          {
            '項目': 'AIモデル',
            '出典の記載内容': '非同梱。エージェント側で用意',
          },
        ],
        note: 'ツール本体のメモリやGPUの要件は公表されていません。ローカルモデルを使う場合はその要件が加わります。',
      },
      features: {
        id: 'key-features',
        title: 'ツールの主な機能',
        content: [
          '**READMEと変更履歴に基づく内容で、当サイトでは検証していません。**',
        ],
        items: [
          '**座標の確認。** debug-pointは、クリック前に着地点へ目印を描きます。',
          '**ウィンドウ撮影。** 1つのウィンドウだけを撮り、モデルに小さな画像を渡せます。',
          '**set-value。** macOSでは、キー入力を受け付けないパスワード欄を含め、フォーカス中の欄にアクセシビリティ経由で書き込みます。',
          '**wake。** macOSでスリープ中の画面を起こします。パスワードロック中はSCREEN_LOCKEDで停止します。',
          '**ライブラリ連携。** TypeScriptの関数がコマンドに対応し、Kittyグラフィックモードで画像をOpenCodeのプラグインに渡せます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**コマンドはPC内で実行されますが、撮影画像の行き先はエージェント次第です。** ホスト型モデルを使う場合、画面の画像はその事業者に送られます。',
          'プライバシー方針のページは見つからず、ソースの文字列検索でも解析ライブラリは見当たりませんでした。',
        ],
        callouts: [
          {
            type: 'note',
            text: '文字列検索は監査ではありません。PromptQuorumは通信内容を調査していません。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合・代替アプリ',
        columns: [
          'アプリ',
          '対応OS',
          '価格・ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[LocalDive](/ja/power-local-llm/localdive-review)',
            '対応OS': 'Mac・Windows・Linux',
            '価格・ライセンス': '無料 / Apache-2.0',
            '主な違い': 'Ollamaのローカルモデルを使う助手',
          },
          {
            'アプリ': '[TabPilot](/ja/power-local-llm/tabpilot-review)',
            '対応OS': 'Mac・Windows・Linux',
            '価格・ライセンス': '無料 / MIT',
            '主な違い': '操作対象はChromeのみ',
          },
          {
            'アプリ': '[browser-use](/ja/power-local-llm/browser-use-review)',
            '対応OS': 'Mac・Windows・Linux・Web',
            '価格・ライセンス': '本体無料・クラウド有料 / MIT',
            '主な違い': 'Web操作。ローカルのOllamaも可',
          },
        ],
        note: 'エージェントが既にあり、デスクトップ全体を操作したい場合はusecomputerが向きます。比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ローカルモデルと組み合わせて使えますか？',
            a: '公式な手順はありません。シェルコマンドを実行できるエージェントなら呼び出せますが、ローカル視覚モデルのクリック位置の精度は未検証です。',
          },
          {
            q: 'コマンドがSCREEN_LOCKEDで失敗するのはなぜですか？',
            a: '0.3.0以降、画面ロック中は入力と撮影のコマンドが停止します。macOSのwakeはパスワード不要のロック解除を想定していますが、失敗する場合への修正はまだリリースされていません。',
          },
          {
            q: 'Windowsで動きますか？',
            a: 'READMEはWindows対応を掲げ0.3.0にはx64版がありますが、唯一の[未解決Issue](https://github.com/remorses/usecomputer/issues/1)（2026年3月）はまだWindows対応を求めています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'まとめ',
        content: 'usecomputerは、既存のエージェントに3つのOSでのデスクトップ操作を与える、小型のオープンソース手段です。コマンドは明快で座標対応もありますが、それだけで環境がローカルになるわけではなく、必要な権限も広範です。パスキースキルは操作の及ぶ範囲を示しています。モデルを自分で選び、動作を見守れる開発者向けで、完成したローカル助手を探す人は別の選択を。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[usecomputerのリポジトリ](https://github.com/remorses/usecomputer)：README、LICENSE、ソース（2026年12月25日確認）。',
          '[変更履歴](https://github.com/remorses/usecomputer/blob/main/CHANGELOG.md)：権限、set-value、wake。',
          '[approving-passkeysスキル](https://github.com/remorses/usecomputer/blob/main/skills/approving-passkeys/SKILL.md)。',
          '[リリース0.3.0](https://github.com/remorses/usecomputer/releases/tag/v0.3.0)：バイナリと説明。',
          '[Issue 1](https://github.com/remorses/usecomputer/issues/1)：未解決のWindows要望。',
          '[公式サイト](https://usecomputer.org)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LocalDiveレビュー](/ja/power-local-llm/localdive-review)：ローカルモデルのデスクトップ助手。',
          '[TabPilotレビュー](/ja/power-local-llm/tabpilot-review)：コーディングエージェントでChromeを操作。',
          '[browser-useレビュー](/ja/power-local-llm/browser-use-review)：Pythonでのブラウザー作業。',
          '[phone-harnessレビュー](/ja/power-local-llm/phone-harness-review)：スマートフォン版の同種ツール。',
          '[ローカルAIソフトウェア一覧](/ja/directory)：全カタログ。',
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
    title: 'usecomputer: o repositório traz um skill de passkey',
    seoTitle: 'usecomputer: o repositório traz um skill de passkey',
    intro: 'O usecomputer é uma ferramenta de linha de comando gratuita com licença MIT, de Tommy D. Rossi, que permite a um agente de IA capturar a tela e controlar mouse e teclado no macOS, Linux e Windows. A versão 0.3.0 saiu em 14 de dezembro de 2026 e o último commit que vimos é de 22 de dezembro de 2026. Esta análise se baseia no [repositório](https://github.com/remorses/usecomputer), no [site do projeto](https://usecomputer.org) e no código-fonte; o PromptQuorum não instalou nem testou a ferramenta.',
    metaDescription: 'O usecomputer dá a agentes de IA capturas, cliques e digitação no seu desktop. Não traz modelo, e um skill do repo aprova passkeys. Confira antes.',
    twitterDescription: 'Uma camada de código aberto para agentes de IA controlarem o desktop. Do que precisa, até onde chega e o que mais vem no repositório.',
    audience: 'Desenvolvedores que querem deixar um agente de IA operar o desktop e precisam saber das permissões, limites e exigências de modelo.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'usecomputer análise',
    targetKeywords: [
      'usecomputer análise',
      'usecomputer',
      'automação de desktop agente de ia',
      'computer use cli',
      'usecomputer passkey',
    ],
    current_models_mentioned: [
      'GPT',
      'Claude',
    ],
    current_hardware_mentioned: [
      'macOS',
      'Linux',
      'Windows',
    ],
    leadAnswerBlock: '**O usecomputer é uma ferramenta de linha de comando gratuita e de código aberto que permite a um agente de IA ver e operar um desktop no macOS, Linux e Windows.** **Ele não traz modelo próprio, e o repositório também contém um skill que aprova pedidos de passkey com a senha de login do seu Mac.**',
    quickAnswerTop: {
      pt: {
        question: 'O usecomputer roda um modelo de IA local?',
        answer: 'Não. Ele só executa ações; o agente que você conecta decide onde clicar. Os exemplos do README usam as ferramentas de computador hospedadas da OpenAI e da Anthropic, e nenhuma configuração com modelo local é documentada.',
        bullets: [
          'As capturas vão para o modelo que seu agente usar.',
          'Os cliques e teclas são executados por um programa nativo no seu computador.',
          'Um modelo de visão local teria de ser conectado por você; isso não foi tentado aqui.',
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
        label: 'Antes de instalar o usecomputer',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o usecomputer?',
        anchor: 'what-is-usecomputer',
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
        label: 'Recursos da ferramenta',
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
            text: 'O usecomputer é uma ferramenta de automação de desktop e biblioteca TypeScript que transforma as decisões de um agente em capturas, cliques, digitação e rolagem.',
          },
          {
            type: 'plain-terms',
            text: 'São as mãos e os olhos de um agente de IA; o raciocínio acontece no modelo ao qual ele está ligado.',
          },
        ],
        items: [
          'Manutenção: versão 0.3.0 de 14 de dezembro de 2026 e commit de 22 de dezembro de 2026; o aviso de projeto parado não se aplica.',
          'Comandos: captura, clique, digitação, teclas, rolagem, arrasto, movimento do mouse e lista de janelas.',
          'Preço e licença: grátis, MIT.',
          'Formato: instalação via npm, com binários nativos prontos no GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado no repositório, no código, no registro de mudanças e no site. A precisão dos cliques dos agentes não é avaliada.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o usecomputer',
        content: '**Leia o skill de passkey e a lista de permissões antes de entregar esta ferramenta a um agente.**',
        items: [
          'O que a página inicial não destaca: o repositório contém o [approving-passkeys](https://github.com/remorses/usecomputer/blob/main/skills/approving-passkeys/SKILL.md), um skill em que o agente aperta os botões das caixas de passkey do macOS e envia sua senha de login das Chaves para a janela de senha. Só funciona depois que você mesmo guarda essa senha nas Chaves, e ele manda aprovar apenas pedidos solicitados. A [versão 0.3.0](https://github.com/remorses/usecomputer/releases/tag/v0.3.0) diz que foi aprovada assim, sem nenhuma pessoa no processo. Não foi verificado quais skills o comando documentado instala.',
          'Limite conhecido: observe e wake funcionam só no macOS, e segundo o [código](https://github.com/remorses/usecomputer/blob/main/zig/src/lib.zig) a captura de janelas ainda não é suportada no Linux.',
          'Cuidado: um agente com essa ferramenta faz o que você faz com mouse e teclado, e o observe transmite eventos globais de entrada, inclusive suas teclas.',
          'Alternativas: [LocalDive](/pt/power-local-llm/localdive-review), [TabPilot](/pt/power-local-llm/tabpilot-review) ou [browser-use](/pt/power-local-llm/browser-use-review).',
          'O que esta página acrescenta: o skill de passkey, a falta de documentação para modelos locais e os limites por plataforma.',
        ],
        note: 'Consultado em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o usecomputer.',
      },
      overview: {
        id: 'what-is-usecomputer',
        title: 'O que é o usecomputer?',
        content: [
          '**O usecomputer é a camada de execução para agentes que usam o computador: captura a tela e envia comandos de mouse e teclado.** As capturas são reduzidas a no máximo 1568 pixels no lado maior e vêm com um mapa de coordenadas, para que um clique escolhido na imagem caia no ponto certo.',
          'Tommy D. Rossi o escreveu em Zig; pode ser usado no terminal ou como biblioteca TypeScript. Não inclui modelo de linguagem nem de visão.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O usecomputer é instalado pelo terminal; não há instalador gráfico.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'npm',
            'Como obter': '`npm install -g usecomputer`',
          },
          {
            'Opção': 'Skill para agentes',
            'Como obter': '`npx -y skills add remorses/usecomputer -g -y`',
          },
          {
            'Opção': 'Binários',
            'Como obter': 'tar.gz/zip para Mac, Linux, Windows: [Releases](https://github.com/remorses/usecomputer/releases/latest)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[usecomputer.org](https://usecomputer.org)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': 'Nenhuma página própria encontrada',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[remorses/usecomputer](https://github.com/remorses/usecomputer), MIT',
          },
        ],
        note: 'Versão 0.3.0, publicada em 14 de dezembro de 2026. Segundo o README, o núcleo nativo não exige Node.js.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Os requisitos são permissões do sistema mais do que hardware.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Controle no macOS',
            'O que dizem as fontes': 'Acessibilidade e gravação de tela',
          },
          {
            Item: 'observe no macOS',
            'O que dizem as fontes': 'Permissão de monitoramento de entrada',
          },
          {
            Item: 'Linux',
            'O que dizem as fontes': 'Sessão X11 com DISPLAY; Wayland via XWayland',
          },
          {
            Item: 'Windows',
            'O que dizem as fontes': 'Desktop interativo; bloqueado não aceita entrada',
          },
          {
            Item: 'Modelo de IA',
            'O que dizem as fontes': 'Não incluso; vem do seu agente',
          },
        ],
        note: 'Não há requisito de memória ou placa de vídeo publicado para a ferramenta; um modelo local teria os seus.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos da ferramenta',
        content: [
          '**Tudo vem do README e do registro de mudanças; nada foi testado aqui.**',
        ],
        items: [
          '**Conferir coordenadas.** O debug-point desenha uma marca onde o clique cairia antes de enviá-lo.',
          '**Captura de janela.** Dá para capturar uma única janela e entregar ao modelo uma imagem menor.',
          '**set-value.** No macOS, escreve no campo em foco pela Acessibilidade, inclusive em janelas de senha que ignoram teclas digitadas.',
          '**wake.** No macOS, acorda a tela em repouso; com bloqueio por senha, os comandos param com SCREEN_LOCKED.',
          '**Biblioteca e agentes.** Funções TypeScript espelham os comandos, e um modo gráfico Kitty repassa imagens a um plugin do OpenCode.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Os comandos rodam no seu computador, mas o destino de uma captura depende do agente.** Se ele usar um modelo hospedado, imagens da sua tela são enviadas a esse provedor.',
          'Nenhuma página de privacidade foi encontrada, e uma busca de texto no código não achou bibliotecas de análise.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Busca de texto não é auditoria. O PromptQuorum não inspecionou o tráfego de rede.',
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
          'Principal diferença',
        ],
        rows: [
          {
            App: '[LocalDive](/pt/power-local-llm/localdive-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Principal diferença': 'Assistente com modelos locais via Ollama',
          },
          {
            App: '[TabPilot](/pt/power-local-llm/tabpilot-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Controla só o Chrome, não o desktop todo',
          },
          {
            App: '[browser-use](/pt/power-local-llm/browser-use-review)',
            Plataformas: 'Mac, Windows, Linux, Web',
            'Preço / licença': 'Biblioteca grátis, nuvem paga / MIT',
            'Principal diferença': 'Tarefas web; aceita Ollama local',
          },
        ],
        note: 'Escolha o usecomputer se você já tem um agente e precisa controlar o desktop inteiro; nenhum foi testado contra ele.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Posso usar o usecomputer com um modelo local?',
            a: 'O projeto não documenta isso. Qualquer agente que rode comandos de shell pode chamá-lo, mas a escolha de cliques por um modelo de visão local não foi testada aqui.',
          },
          {
            q: 'Por que um comando falha com SCREEN_LOCKED?',
            a: 'Desde a versão 0.3.0, comandos de entrada e captura param com a tela bloqueada. No macOS, o wake deve remover um bloqueio sem senha; a correção dos casos em que falhava ainda não foi publicada.',
          },
          {
            q: 'O usecomputer funciona no Windows?',
            a: 'O README cita o Windows e a versão 0.3.0 traz um binário x64, mas a única [issue aberta](https://github.com/remorses/usecomputer/issues/1), de março de 2026, ainda pede suporte ao Windows.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O usecomputer é um jeito pequeno e aberto de dar a um agente existente controle real do desktop em três sistemas, com comandos claros e mapa de coordenadas. Sozinho ele não torna sua montagem local, e as permissões pedidas são amplas. O skill de passkey mostra até onde esse controle chega. Serve a desenvolvedores que escolhem o próprio modelo e acompanham o agente; quem procura um assistente local pronto deve escolher outra coisa.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Repositório do usecomputer](https://github.com/remorses/usecomputer): README, LICENSE e código, lidos em 25 de dezembro de 2026.',
          '[Registro de mudanças](https://github.com/remorses/usecomputer/blob/main/CHANGELOG.md): permissões, set-value e wake.',
          '[Skill approving-passkeys](https://github.com/remorses/usecomputer/blob/main/skills/approving-passkeys/SKILL.md).',
          '[Versão 0.3.0](https://github.com/remorses/usecomputer/releases/tag/v0.3.0): binários e notas.',
          '[Issue 1](https://github.com/remorses/usecomputer/issues/1): o pedido aberto sobre Windows.',
          '[Site do projeto](https://usecomputer.org).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do LocalDive](/pt/power-local-llm/localdive-review): assistente de desktop com modelos locais.',
          '[Análise do TabPilot](/pt/power-local-llm/tabpilot-review): um agente de código controla o Chrome.',
          '[Análise do browser-use](/pt/power-local-llm/browser-use-review): tarefas de navegador com Python.',
          '[Análise do phone-harness](/pt/power-local-llm/phone-harness-review): a mesma ideia para celulares.',
          '[Diretório de software de IA local](/pt/directory): o catálogo completo.',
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
    title: 'usecomputer: في مستودعه مهارة لاعتماد مفاتيح المرور',
    seoTitle: 'usecomputer: في مستودعه مهارة لاعتماد مفاتيح المرور',
    intro: 'usecomputer أداة سطر أوامر مجانية بترخيص MIT من تطوير Tommy D. Rossi، تتيح لوكيل ذكاء اصطناعي التقاط الشاشة والتحكم بالفأرة ولوحة المفاتيح على macOS وLinux وWindows. صدر الإصدار 0.3.0 في 14 ديسمبر 2026، وأحدث إيداع رأيناه مؤرخ في 22 ديسمبر 2026. تعتمد المراجعة على [المستودع](https://github.com/remorses/usecomputer) و[موقع المشروع](https://usecomputer.org) والشيفرة المصدرية؛ لم تثبّت PromptQuorum الأداة ولم تختبرها.',
    metaDescription: 'تمنح usecomputer وكلاء الذكاء الاصطناعي لقطات الشاشة والنقر والكتابة. لا تتضمن نموذجاً، وفي مستودعها مهارة تعتمد مفاتيح المرور. تحقق أولاً.',
    twitterDescription: 'طبقة مفتوحة المصدر لتحكم وكلاء الذكاء الاصطناعي بسطح المكتب. ما تحتاجه من أذونات وما تصل إليه وما يضيفه المستودع.',
    audience: 'المطورون الذين يريدون أن يشغّل وكيل ذكاء اصطناعي سطح مكتبهم ويحتاجون إلى معرفة الأذونات والقيود ومتطلبات النموذج.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة usecomputer',
    targetKeywords: [
      'مراجعة usecomputer',
      'usecomputer',
      'أتمتة سطح المكتب وكيل ذكاء اصطناعي',
      'computer use cli',
      'usecomputer مفاتيح المرور',
    ],
    current_models_mentioned: [
      'GPT',
      'Claude',
    ],
    current_hardware_mentioned: [
      'macOS',
      'Linux',
      'Windows',
    ],
    leadAnswerBlock: '**usecomputer أداة سطر أوامر مجانية مفتوحة المصدر تتيح لوكيل ذكاء اصطناعي رؤية سطح المكتب وتشغيله على macOS وLinux وWindows.** **لا تأتي بنموذج خاص بها، ويحوي مستودعها كذلك مهارة تعتمد طلبات مفاتيح المرور بكلمة سر الدخول إلى Mac.**',
    quickAnswerTop: {
      ar: {
        question: 'هل تشغّل usecomputer نموذج ذكاء اصطناعي محلياً؟',
        answer: 'لا. إنها تنفذ الإجراءات فقط، والوكيل الذي تصله بها هو من يقرر موضع النقر. تستخدم أمثلة README أدوات الحاسوب المستضافة من OpenAI وAnthropic، ولا يوثَّق أي إعداد مع نموذج محلي.',
        bullets: [
          'تذهب لقطات الشاشة إلى النموذج الذي يستخدمه وكيلك.',
          'ينفذ برنامج أصلي على حاسوبك النقرات وضغطات المفاتيح.',
          'عليك أن تصل أي نموذج رؤية محلي بنفسك، ولم يُجرَّب ذلك هنا.',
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
        label: 'قبل تثبيت usecomputer',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو usecomputer؟',
        anchor: 'what-is-usecomputer',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'ميزات الأداة',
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
        label: 'مقالات ذات صلة',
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
            text: 'usecomputer أداة لأتمتة سطح المكتب ومكتبة TypeScript تحوّل قرارات الوكيل إلى لقطات ونقرات وكتابة وتمرير.',
          },
          {
            type: 'plain-terms',
            text: 'هي يدا الوكيل وعيناه، أما التفكير فيجري في النموذج المتصل به الوكيل.',
          },
        ],
        items: [
          'الصيانة: الإصدار 0.3.0 بتاريخ 14 ديسمبر 2026 وإيداع بتاريخ 22 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المهمل.',
          'الأوامر: لقطة الشاشة والنقر والكتابة وضغط المفاتيح والتمرير والسحب وتحريك الفأرة وسرد النوافذ.',
          'السعر والترخيص: مجاني، MIT.',
          'الشكل: يُثبَّت عبر npm، وتتوفر ملفات تنفيذية جاهزة على GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند إلى المستودع والشيفرة وسجل التغييرات وموقع المشروع. لم تُقيَّم دقة نقر الوكلاء بها.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت usecomputer',
        content: '**اقرأ مهارة مفاتيح المرور وقائمة الأذونات قبل أن تمنح وكيلاً هذه الأداة.**',
        items: [
          'ما لا تبرزه الصفحة الأولى: يحوي المستودع [approving-passkeys](https://github.com/remorses/usecomputer/blob/main/skills/approving-passkeys/SKILL.md)، وهي مهارة يضغط فيها الوكيل أزرار حوارات مفاتيح المرور في macOS ويمرر كلمة سر الدخول من Keychain إلى نافذة كلمة السر. لا تعمل إلا بعد أن تحفظ الكلمة في Keychain بنفسك، وتأمر باعتماد ما طلبته فقط. ويذكر [إصدار 0.3.0](https://github.com/remorses/usecomputer/releases/tag/v0.3.0) أنه اعتُمد بهذه الطريقة دون تدخل بشري. لم يُتحقق من المهارات التي يضيفها أمر التثبيت الموثّق.',
          'قيد معروف: يعمل observe وwake على macOS فقط، وتقول [الشيفرة](https://github.com/remorses/usecomputer/blob/main/zig/src/lib.zig) إن لقطات النوافذ غير مدعومة في Linux بعد.',
          'انتبه: الوكيل المزوّد بهذه الأداة يفعل ما تفعله بالفأرة ولوحة المفاتيح، ويبث observe أحداث الإدخال العامة ومنها ضغطات مفاتيحك.',
          'البدائل: [LocalDive](/ar/power-local-llm/localdive-review) أو [TabPilot](/ar/power-local-llm/tabpilot-review) أو [browser-use](/ar/power-local-llm/browser-use-review).',
          'ما تضيفه هذه الصفحة: مهارة مفاتيح المرور وغياب توثيق النماذج المحلية وقيود كل منصة.',
        ],
        note: 'اطُّلع على المصادر في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum برنامج usecomputer ولم تختبره.',
      },
      overview: {
        id: 'what-is-usecomputer',
        title: 'ما هو usecomputer؟',
        content: [
          '**usecomputer هي طبقة التنفيذ لوكلاء استخدام الحاسوب: تلتقط الشاشة وترسل إدخال الفأرة ولوحة المفاتيح.** تُصغَّر اللقطات بحيث لا يتجاوز الضلع الأطول 1568 بكسلاً وتأتي مع خريطة إحداثيات، فتقع النقرة المختارة على الصورة في موضعها الصحيح على الشاشة.',
          'كتبها Tommy D. Rossi بلغة Zig، وتُستخدم من الطرفية أو كمكتبة TypeScript. لا تتضمن أي نموذج لغوي أو رؤية.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**تُثبَّت usecomputer من الطرفية، ولا يوجد مثبّت رسومي.**',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'npm',
            'كيفية الحصول عليه': '`npm install -g usecomputer`',
          },
          {
            'الخيار': 'مهارة الوكيل',
            'كيفية الحصول عليه': '`npx -y skills add remorses/usecomputer -g -y`',
          },
          {
            'الخيار': 'ملفات تنفيذية',
            'كيفية الحصول عليه': 'لأنظمة Mac وLinux وWindows من [Releases](https://github.com/remorses/usecomputer/releases/latest)',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'كيفية الحصول عليه': '[usecomputer.org](https://usecomputer.org)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيفية الحصول عليه': 'لم يُعثر على صفحة مستقلة',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيفية الحصول عليه': '[remorses/usecomputer](https://github.com/remorses/usecomputer)، MIT',
          },
        ],
        note: 'الإصدار 0.3.0 بتاريخ 14 ديسمبر 2026. يقول README إن النواة الأصلية لا تحتاج إلى Node.js.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**المتطلبات أذونات نظام أكثر منها عتاداً.**',
        ],
        columns: [
          'البند',
          'ما تذكره المصادر',
        ],
        rows: [
          {
            'البند': 'التحكم في macOS',
            'ما تذكره المصادر': 'إذنا إمكانية الوصول وتسجيل الشاشة',
          },
          {
            'البند': 'observe في macOS',
            'ما تذكره المصادر': 'إذن مراقبة الإدخال',
          },
          {
            'البند': 'Linux',
            'ما تذكره المصادر': 'جلسة X11 مع DISPLAY؛ وWayland عبر XWayland',
          },
          {
            'البند': 'Windows',
            'ما تذكره المصادر': 'سطح مكتب تفاعلي؛ لا إدخال عند القفل',
          },
          {
            'البند': 'نموذج الذكاء الاصطناعي',
            'ما تذكره المصادر': 'غير مضمّن؛ يوفره وكيلك',
          },
        ],
        note: 'لا توجد متطلبات ذاكرة أو رسوميات معلنة للأداة نفسها، وللنموذج المحلي متطلباته الخاصة.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات الأداة',
        content: [
          '**مصدرها README وسجل التغييرات، ولم يُختبر أي منها هنا.**',
        ],
        items: [
          '**التحقق من الإحداثيات.** يرسم debug-point علامة حيث ستقع النقرة قبل إرسالها.',
          '**لقطة نافذة.** يمكن التقاط نافذة واحدة لتقديم صورة أصغر للنموذج.',
          '**set-value.** في macOS يكتب في الحقل النشط عبر إمكانية الوصول، بما في ذلك نوافذ كلمة السر التي تتجاهل المفاتيح.',
          '**wake.** في macOS يوقظ الشاشة النائمة؛ ومع قفل بكلمة سر تتوقف الأوامر بـ SCREEN_LOCKED.',
          '**المكتبة والوكلاء.** دوال TypeScript تطابق الأوامر، ووضع رسوميات Kitty يمرر الصور إلى إضافة OpenCode.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تُنفَّذ الأوامر على حاسوبك، لكن مصير اللقطة يتوقف على الوكيل.** فإذا استخدم نموذجاً مستضافاً أُرسلت صور شاشتك إلى ذلك المزوّد.',
          'لم يُعثر على صفحة خصوصية، ولم يكشف بحث نصي في الشيفرة عن مكتبة تحليلات.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'البحث النصي ليس تدقيقاً. لم تفحص PromptQuorum حركة الشبكة.',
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
            'التطبيق': '[LocalDive](/ar/power-local-llm/localdive-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الأساسي': 'مساعد بنماذج محلية عبر Ollama',
          },
          {
            'التطبيق': '[TabPilot](/ar/power-local-llm/tabpilot-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'يتحكم في Chrome فقط لا في كل سطح المكتب',
          },
          {
            'التطبيق': '[browser-use](/ar/power-local-llm/browser-use-review)',
            'المنصات': 'Mac وWindows وLinux وWeb',
            'السعر / الترخيص': 'مكتبة مجانية وسحابة مدفوعة / MIT',
            'الفرق الأساسي': 'مهام الويب؛ ويدعم Ollama المحلي',
          },
        ],
        note: 'اختر usecomputer إن كان لديك وكيل وتحتاج إلى التحكم في سطح المكتب كله؛ لم يُختبر أي منها مقابلها.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكنني استخدام usecomputer مع نموذج محلي؟',
            a: 'لا يوثّق المشروع ذلك. أي وكيل يستطيع تنفيذ أوامر الصدفة يمكنه استدعاؤها، لكن مدى دقة نموذج رؤية محلي في اختيار موضع النقر لم يُختبر هنا.',
          },
          {
            q: 'لماذا يفشل أمر بالرسالة SCREEN_LOCKED؟',
            a: 'منذ الإصدار 0.3.0 تتوقف أوامر الإدخال واللقطات والشاشة مقفلة. وفي macOS يُفترض أن يزيل wake قفلاً لا يطلب كلمة سر؛ أما إصلاح حالات فشله فلم يصدر بعد.',
          },
          {
            q: 'هل تعمل usecomputer على Windows؟',
            a: 'يذكر README نظام Windows ويتضمن الإصدار 0.3.0 بناءً لمعمارية x64، لكن [البلاغ المفتوح](https://github.com/remorses/usecomputer/issues/1) الوحيد من مارس 2026 لا يزال يطلب دعم Windows.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'usecomputer وسيلة صغيرة مفتوحة المصدر تمنح وكيلاً قائماً تحكماً حقيقياً بسطح المكتب على ثلاثة أنظمة، بأوامر واضحة وخريطة إحداثيات. لكنها لا تجعل إعدادك محلياً بمفردها، وأذوناتها واسعة. وتبيّن مهارة مفاتيح المرور إلى أي مدى يصل هذا التحكم. تناسب المطورين الذين يختارون نموذجهم ويراقبون الوكيل؛ ومن يبحث عن مساعد محلي جاهز فليختر غيرها.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[مستودع usecomputer](https://github.com/remorses/usecomputer): README وLICENSE والشيفرة، اطُّلع عليها في 25 ديسمبر 2026.',
          '[سجل التغييرات](https://github.com/remorses/usecomputer/blob/main/CHANGELOG.md): الأذونات وset-value وwake.',
          '[مهارة approving-passkeys](https://github.com/remorses/usecomputer/blob/main/skills/approving-passkeys/SKILL.md).',
          '[الإصدار 0.3.0](https://github.com/remorses/usecomputer/releases/tag/v0.3.0): الملفات والملاحظات.',
          '[البلاغ 1](https://github.com/remorses/usecomputer/issues/1): طلب دعم Windows المفتوح.',
          '[موقع المشروع](https://usecomputer.org).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'مقالات ذات صلة',
        items: [
          '[مراجعة LocalDive](/ar/power-local-llm/localdive-review): مساعد سطح مكتب بنماذج محلية.',
          '[مراجعة TabPilot](/ar/power-local-llm/tabpilot-review): وكيل برمجة يتحكم في Chrome.',
          '[مراجعة browser-use](/ar/power-local-llm/browser-use-review): مهام المتصفح بلغة Python.',
          '[مراجعة phone-harness](/ar/power-local-llm/phone-harness-review): الفكرة نفسها للهواتف.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): القائمة الكاملة.',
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
    title: 'usecomputer：仓库里附带通行密钥审批技能',
    seoTitle: 'usecomputer：仓库里附带通行密钥审批技能',
    intro: 'usecomputer 是 Tommy D. Rossi 开发的免费命令行工具，采用 MIT 许可证，让 AI 智能体在 macOS、Linux 和 Windows 上截图并操控鼠标键盘。0.3.0 版发布于 2026年12月14日，我们看到的最新提交为 2026年12月22日。本评测依据[代码仓库](https://github.com/remorses/usecomputer)、[项目网站](https://usecomputer.org)和源代码；PromptQuorum 未安装或测试该工具。',
    metaDescription: 'usecomputer 让 AI 智能体在你的电脑上截图、点击和打字。它不含模型，仓库里还有一个可批准通行密钥的技能，安装前请先了解权限和限制，再决定是否使用。',
    twitterDescription: '面向 AI 智能体的开源桌面操控层。安装前了解它需要什么权限、能做到哪一步、仓库里还有什么。',
    audience: '想让 AI 智能体操作自己桌面、需要了解权限、限制和模型要求的开发者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'usecomputer 评测',
    targetKeywords: [
      'usecomputer 评测',
      'usecomputer',
      '桌面自动化 AI 智能体',
      'computer use cli',
      'usecomputer 通行密钥',
    ],
    current_models_mentioned: [
      'GPT',
      'Claude',
    ],
    current_hardware_mentioned: [
      'macOS',
      'Linux',
      'Windows',
    ],
    leadAnswerBlock: '**usecomputer 是免费开源的命令行工具，让 AI 智能体在 macOS、Linux 和 Windows 上查看并操作桌面。** **它不自带模型，仓库里还有一个用你的 Mac 登录密码批准通行密钥提示的技能。**',
    quickAnswerTop: {
      zh: {
        question: 'usecomputer 会运行本地 AI 模型吗？',
        answer: '不会。它只负责执行动作，点哪里由你连接的智能体决定。README 示例使用 OpenAI 和 Anthropic 的托管电脑操作工具，没有记载任何本地模型配置方法。',
        bullets: [
          '截图会发给你的智能体所使用的模型。',
          '点击和按键由你电脑上的原生程序执行。',
          '本地视觉模型需要你自己接入，本站没有尝试。',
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
        label: '安装 usecomputer 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'usecomputer 是什么？',
        anchor: 'what-is-usecomputer',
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
        label: '工具功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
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
            text: 'usecomputer 是桌面自动化命令行工具和 TypeScript 库，把智能体的决定变成截图、点击、输入和滚动。',
          },
          {
            type: 'plain-terms',
            text: '它相当于 AI 智能体的手和眼睛，思考由智能体连接的模型完成。',
          },
        ],
        items: [
          '维护情况：2026年12月14日发布 0.3.0，12月22日仍有提交，因此不适用停更警告。',
          '命令：截图、点击、输入、按键、滚动、拖动、移动鼠标和列出窗口。',
          '价格与许可证：免费，MIT。',
          '形式：用 npm 安装，GitHub 上另有编译好的原生程序。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据代码仓库、源代码、更新日志和项目网站。不评价智能体借助它点击的准确度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 usecomputer 之前',
        content: '**把这个工具交给智能体之前，请先看通行密钥技能和权限清单。**',
        items: [
          '首页没有突出的一点：仓库包含 [approving-passkeys](https://github.com/remorses/usecomputer/blob/main/skills/approving-passkeys/SKILL.md) 技能，让智能体点击 macOS 通行密钥对话框的按钮，并把钥匙串中的登录密码送入密码窗口。只有你先亲自把密码存入钥匙串才能用，技能要求只批准你请求过的提示。[0.3.0 发布说明](https://github.com/remorses/usecomputer/releases/tag/v0.3.0)称该版本就是这样在无人参与下获批的。文档中的安装命令会添加哪些技能，本站未核实。',
          '已知限制：observe 和 wake 仅限 macOS；据[源代码](https://github.com/remorses/usecomputer/blob/main/zig/src/lib.zig)，Linux 尚不支持窗口截图。',
          '请注意：拿到此工具的智能体能做你用鼠标键盘能做的事，observe 会输出全局输入事件，包括你的按键。',
          '替代品：[LocalDive](/zh/power-local-llm/localdive-review)、[TabPilot](/zh/power-local-llm/tabpilot-review) 或 [browser-use](/zh/power-local-llm/browser-use-review)。',
          '本页的补充：通行密钥技能、缺少本地模型文档以及各平台限制。',
        ],
        note: '2026年12月25日查阅；PromptQuorum 未安装或测试 usecomputer。',
      },
      overview: {
        id: 'what-is-usecomputer',
        title: 'usecomputer 是什么？',
        content: [
          '**usecomputer 是电脑操作智能体的执行层：抓取屏幕并发送鼠标和键盘输入。** 截图缩放到长边不超过 1568 像素，并附带坐标映射，使在图上选定的点击落到屏幕的对应位置。',
          '由 Tommy D. Rossi 用 Zig 编写，可在终端使用，也可作为 TypeScript 库调用。不包含任何语言或视觉模型。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**usecomputer 通过终端安装，没有图形安装程序。**',
        ],
        columns: [
          '方式',
          '如何获取',
        ],
        rows: [
          {
            '方式': 'npm',
            '如何获取': '`npm install -g usecomputer`',
          },
          {
            '方式': '智能体技能',
            '如何获取': '`npx -y skills add remorses/usecomputer -g -y`',
          },
          {
            '方式': '编译版本',
            '如何获取': 'Mac、Linux、Windows 版见 [Releases](https://github.com/remorses/usecomputer/releases/latest)',
          },
          {
            '方式': '官方网站',
            '如何获取': '[usecomputer.org](https://usecomputer.org)',
          },
          {
            '方式': '隐私政策',
            '如何获取': '未找到单独页面',
          },
          {
            '方式': '源代码',
            '如何获取': '[remorses/usecomputer](https://github.com/remorses/usecomputer)，MIT',
          },
        ],
        note: '版本 0.3.0，2026年12月14日发布。README 称原生后端不需要 Node.js。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求',
        content: [
          '**要求主要在系统权限上，而非硬件。**',
        ],
        columns: [
          '项目',
          '来源的说法',
        ],
        rows: [
          {
            '项目': 'macOS 操控',
            '来源的说法': '辅助功能和屏幕录制权限',
          },
          {
            '项目': 'macOS observe',
            '来源的说法': '输入监控权限',
          },
          {
            '项目': 'Linux',
            '来源的说法': '设置了 DISPLAY 的 X11；Wayland 经 XWayland',
          },
          {
            '项目': 'Windows',
            '来源的说法': '交互式桌面；锁屏时无法输入',
          },
          {
            '项目': 'AI 模型',
            '来源的说法': '不附带，由智能体提供',
          },
        ],
        note: '官方没有给出工具本身的内存或显卡要求；本地运行的模型另有要求。',
      },
      features: {
        id: 'key-features',
        title: '工具功能',
        content: [
          '**以下内容来自 README 和更新日志，本站未测试。**',
        ],
        items: [
          '**核对坐标。** debug-point 会在点击前于目标位置画出标记。',
          '**窗口截图。** 可只截取单个窗口，给模型更小的图像。',
          '**set-value。** 在 macOS 上通过辅助功能写入当前输入框，包括不接收按键的密码窗口。',
          '**wake。** 在 macOS 上唤醒休眠屏幕；密码锁定时命令以 SCREEN_LOCKED 结束。',
          '**库与智能体。** TypeScript 函数对应各命令，Kitty 图形模式可把图像交给 OpenCode 插件。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**命令在你的电脑上执行，但截图去向取决于智能体。** 如果它使用托管模型，你的屏幕图像会发给该服务商。',
          '未找到隐私政策页面，对源代码做文本搜索也未发现分析统计库。',
        ],
        callouts: [
          {
            type: 'note',
            text: '文本搜索不等于审计。PromptQuorum 未检查网络流量。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类产品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[LocalDive](/zh/power-local-llm/localdive-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / Apache-2.0',
            '主要区别': '通过 Ollama 使用本地模型的助手',
          },
          {
            '应用': '[TabPilot](/zh/power-local-llm/tabpilot-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '只控制 Chrome，不是整个桌面',
          },
          {
            '应用': '[browser-use](/zh/power-local-llm/browser-use-review)',
            '平台': 'Mac、Windows、Linux、Web',
            '价格 / 许可证': '库免费、云端付费 / MIT',
            '主要区别': '网页任务；可用本地 Ollama',
          },
        ],
        note: '如果你已有智能体并需要操控整个桌面，可选 usecomputer；本站未做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '可以搭配本地模型使用吗？',
            a: '项目没有相关说明。能执行 shell 命令的智能体都可以调用它，但本地视觉模型选择点击位置的效果本站未测。',
          },
          {
            q: '命令为什么以 SCREEN_LOCKED 失败？',
            a: '从 0.3.0 起，锁屏时输入和截图命令会停止。在 macOS 上，wake 用于解除无需密码的锁屏；针对解除失败情况的修复尚未发布。',
          },
          {
            q: 'usecomputer 支持 Windows 吗？',
            a: 'README 列出了 Windows，0.3.0 也有 x64 版本，但唯一的[未关闭 Issue](https://github.com/remorses/usecomputer/issues/1)（2026年3月）仍在要求支持 Windows。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'usecomputer 是给现有智能体在三种系统上提供真实桌面控制的小型开源方案，命令清晰并带坐标映射。它本身并不会让你的方案变成本地运行，所需权限也很广。通行密钥技能说明了这种控制能达到的程度。适合自行选择模型并盯着智能体操作的开发者；想要现成本地助手的人应另选。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[usecomputer 代码仓库](https://github.com/remorses/usecomputer)：README、LICENSE 和源代码，2026年12月25日查阅。',
          '[更新日志](https://github.com/remorses/usecomputer/blob/main/CHANGELOG.md)：权限、set-value 与 wake。',
          '[approving-passkeys 技能](https://github.com/remorses/usecomputer/blob/main/skills/approving-passkeys/SKILL.md)。',
          '[0.3.0 发布](https://github.com/remorses/usecomputer/releases/tag/v0.3.0)：编译文件与说明。',
          '[Issue 1](https://github.com/remorses/usecomputer/issues/1)：未关闭的 Windows 请求。',
          '[项目网站](https://usecomputer.org)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[LocalDive 评测](/zh/power-local-llm/localdive-review)：使用本地模型的桌面助手。',
          '[TabPilot 评测](/zh/power-local-llm/tabpilot-review)：让编程智能体控制 Chrome。',
          '[browser-use 评测](/zh/power-local-llm/browser-use-review)：用 Python 做浏览器任务。',
          '[phone-harness 评测](/zh/power-local-llm/phone-harness-review)：面向手机的同类工具。',
          '[本地 AI 软件目录](/zh/directory)：完整列表。',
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
    title: 'usecomputer: 저장소의 패스키 승인 스킬',
    seoTitle: 'usecomputer: 저장소의 패스키 승인 스킬',
    intro: 'usecomputer는 Tommy D. Rossi가 만든 MIT 라이선스 무료 명령줄 도구로, AI 에이전트가 macOS, Linux, Windows에서 화면을 캡처하고 마우스와 키보드를 조작하게 합니다. 0.3.0 버전은 2026년 12월 14일에 공개되었고, 확인한 최신 커밋은 2026년 12월 22일입니다. 이 리뷰는 [저장소](https://github.com/remorses/usecomputer), [프로젝트 웹사이트](https://usecomputer.org), 소스 코드를 바탕으로 하며 PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'usecomputer는 AI 에이전트에게 화면 캡처, 클릭, 입력을 맡깁니다. 모델은 없고 저장소에는 패스키 승인 스킬도 있습니다. 설치 전에 확인하세요.',
    twitterDescription: 'AI 에이전트를 위한 오픈소스 데스크톱 제어 도구. 필요한 권한과 가능한 범위, 저장소의 추가 내용을 정리합니다.',
    audience: 'AI 에이전트가 자신의 데스크톱을 조작하게 하려는 개발자로, 권한과 제한, 모델 요구 사항을 알아야 하는 분.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'usecomputer 리뷰',
    targetKeywords: [
      'usecomputer 리뷰',
      'usecomputer',
      '데스크톱 자동화 AI 에이전트',
      'computer use cli',
      'usecomputer 패스키',
    ],
    current_models_mentioned: [
      'GPT',
      'Claude',
    ],
    current_hardware_mentioned: [
      'macOS',
      'Linux',
      'Windows',
    ],
    leadAnswerBlock: '**usecomputer는 AI 에이전트가 macOS, Linux, Windows 데스크톱을 보고 조작하게 해 주는 무료 오픈소스 명령줄 도구입니다.** **자체 모델은 없으며, 저장소에는 Mac 로그인 암호로 패스키 요청을 승인하는 스킬도 들어 있습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'usecomputer는 로컬 AI 모델을 실행합니까?',
        answer: '아니요. 동작만 수행하며 어디를 클릭할지는 연결한 에이전트가 정합니다. README 예제는 OpenAI와 Anthropic의 호스팅 컴퓨터 도구를 사용하고, 로컬 모델 설정 방법은 문서에 없습니다.',
        bullets: [
          '스크린샷은 에이전트가 쓰는 모델로 전달됩니다.',
          '클릭과 키 입력은 컴퓨터의 네이티브 프로그램이 실행합니다.',
          '로컬 비전 모델은 직접 연결해야 하며, 여기서는 시도하지 않았습니다.',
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
        label: 'usecomputer 설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'usecomputer란?',
        anchor: 'what-is-usecomputer',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항',
        anchor: 'requirements',
      },
      {
        label: '도구의 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '경쟁 앱과 대안',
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
            text: 'usecomputer는 에이전트의 판단을 화면 캡처, 클릭, 입력, 스크롤로 바꾸는 데스크톱 자동화 도구이자 TypeScript 라이브러리입니다.',
          },
          {
            type: 'plain-terms',
            text: 'AI 에이전트의 손과 눈 역할을 하며, 생각은 연결된 모델이 합니다.',
          },
        ],
        items: [
          '유지보수: 2026년 12월 14일의 0.3.0과 12월 22일 커밋이 있어 방치 프로젝트 경고는 해당하지 않습니다.',
          '명령: 스크린샷, 클릭, 입력, 키 누르기, 스크롤, 드래그, 마우스 이동, 창 목록.',
          '가격과 라이선스: 무료, MIT.',
          '형태: npm으로 설치하며 GitHub에 빌드된 바이너리도 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '저장소, 소스 코드, 변경 기록, 웹사이트를 바탕으로 합니다. 에이전트의 클릭 정확도는 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'usecomputer 설치 전에 확인할 점',
        content: '**에이전트에게 이 도구를 주기 전에 패스키 스킬과 권한 목록을 읽어 보세요.**',
        items: [
          '첫 화면에서 앞세우지 않는 점: 저장소의 [approving-passkeys](https://github.com/remorses/usecomputer/blob/main/skills/approving-passkeys/SKILL.md)는 에이전트가 macOS 패스키 대화상자의 버튼을 누르고 키체인의 로그인 암호를 암호 창에 넣는 스킬입니다. 사용자가 먼저 암호를 키체인에 저장해야 작동하며, 요청한 승인만 하도록 지시합니다. [0.3.0 릴리스](https://github.com/remorses/usecomputer/releases/tag/v0.3.0)는 이 방식으로 사람의 개입 없이 승인했다고 밝힙니다. 안내된 설치 명령이 어떤 스킬을 추가하는지는 확인하지 않았습니다.',
          '알려진 제한: observe와 wake는 macOS 전용이며, [소스](https://github.com/remorses/usecomputer/blob/main/zig/src/lib.zig)에 따르면 Linux 창 캡처는 아직 지원되지 않습니다.',
          '주의: 이 도구를 가진 에이전트는 마우스와 키보드로 할 수 있는 일을 할 수 있고, observe는 키 입력을 포함한 전역 입력 이벤트를 내보냅니다.',
          '대안: [LocalDive](/ko/power-local-llm/localdive-review), [TabPilot](/ko/power-local-llm/tabpilot-review), [browser-use](/ko/power-local-llm/browser-use-review).',
          '이 페이지가 더하는 것: 패스키 스킬, 로컬 모델 문서의 부재, 플랫폼별 제한을 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일에 확인했으며, PromptQuorum은 usecomputer를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-usecomputer',
        title: 'usecomputer란?',
        content: [
          '**usecomputer는 컴퓨터 사용 에이전트의 실행 계층으로, 화면을 캡처하고 마우스와 키보드 입력을 보냅니다.** 스크린샷은 긴 변이 최대 1568픽셀로 줄고 좌표 매핑이 함께 제공되어, 이미지에서 고른 클릭이 실제 화면의 같은 지점에 닿습니다.',
          'Tommy D. Rossi가 Zig로 작성했으며 터미널이나 TypeScript 라이브러리로 씁니다. 언어 모델이나 비전 모델은 포함되지 않습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**usecomputer는 터미널에서 설치하며 그래픽 설치 프로그램은 없습니다.**',
        ],
        columns: [
          '방법',
          '받는 곳',
        ],
        rows: [
          {
            '방법': 'npm',
            '받는 곳': '`npm install -g usecomputer`',
          },
          {
            '방법': '에이전트 스킬',
            '받는 곳': '`npx -y skills add remorses/usecomputer -g -y`',
          },
          {
            '방법': '바이너리',
            '받는 곳': 'Mac, Linux, Windows용은 [Releases](https://github.com/remorses/usecomputer/releases/latest)',
          },
          {
            '방법': '공식 웹사이트',
            '받는 곳': '[usecomputer.org](https://usecomputer.org)',
          },
          {
            '방법': '개인정보처리방침',
            '받는 곳': '별도 페이지를 찾지 못함',
          },
          {
            '방법': '소스 코드',
            '받는 곳': '[remorses/usecomputer](https://github.com/remorses/usecomputer), MIT',
          },
        ],
        note: '버전 0.3.0, 2026년 12월 14일 공개. README에 따르면 네이티브 부분은 Node.js가 필요 없습니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**요구 사항은 하드웨어보다 시스템 권한입니다.**',
        ],
        columns: [
          '항목',
          '출처에 적힌 내용',
        ],
        rows: [
          {
            '항목': 'macOS 조작',
            '출처에 적힌 내용': '손쉬운 사용 및 화면 기록 권한',
          },
          {
            '항목': 'macOS observe',
            '출처에 적힌 내용': '입력 모니터링 권한',
          },
          {
            '항목': 'Linux',
            '출처에 적힌 내용': 'DISPLAY가 설정된 X11, Wayland는 XWayland',
          },
          {
            '항목': 'Windows',
            '출처에 적힌 내용': '대화형 데스크톱, 잠금 시 입력 불가',
          },
          {
            '항목': 'AI 모델',
            '출처에 적힌 내용': '미포함, 에이전트가 제공',
          },
        ],
        note: '도구 자체의 메모리나 그래픽 요구 사항은 공개되지 않았으며, 로컬 모델에는 별도의 요구 사항이 있습니다.',
      },
      features: {
        id: 'key-features',
        title: '도구의 기능',
        content: [
          '**README와 변경 기록에 근거하며, 여기서 테스트한 항목은 없습니다.**',
        ],
        items: [
          '**좌표 확인.** debug-point는 클릭 전에 목표 위치에 표시를 그립니다.',
          '**창 캡처.** 창 하나만 캡처해 모델에 더 작은 이미지를 줄 수 있습니다.',
          '**set-value.** macOS에서 입력 키를 무시하는 암호 창을 포함해, 손쉬운 사용으로 현재 필드에 값을 씁니다.',
          '**wake.** macOS에서 잠자는 화면을 깨우며, 암호 잠금 중에는 명령이 SCREEN_LOCKED로 끝납니다.',
          '**라이브러리와 에이전트.** TypeScript 함수가 명령에 대응하고, Kitty 그래픽 모드로 OpenCode 플러그인에 이미지를 전달합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**명령은 내 컴퓨터에서 실행되지만 스크린샷의 행선지는 에이전트에 달려 있습니다.** 호스팅 모델을 쓰면 화면 이미지가 그 업체로 전송됩니다.',
          '개인정보 페이지는 찾지 못했고, 소스 텍스트 검색에서도 분석 라이브러리는 발견되지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '텍스트 검색은 감사가 아닙니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 앱과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[LocalDive](/ko/power-local-llm/localdive-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': 'Ollama 로컬 모델을 쓰는 도우미',
          },
          {
            '앱': '[TabPilot](/ko/power-local-llm/tabpilot-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '데스크톱 전체가 아닌 Chrome만 제어',
          },
          {
            '앱': '[browser-use](/ko/power-local-llm/browser-use-review)',
            '플랫폼': 'Mac, Windows, Linux, Web',
            '가격 / 라이선스': '라이브러리 무료, 클라우드 유료 / MIT',
            '주요 차이': '웹 작업, 로컬 Ollama 가능',
          },
        ],
        note: '이미 에이전트가 있고 데스크톱 전체 입력이 필요하면 usecomputer가 맞습니다. 비교 테스트는 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '로컬 모델과 함께 쓸 수 있습니까?',
            a: '프로젝트 문서에는 없습니다. 셸 명령을 실행하는 에이전트라면 호출할 수 있지만, 로컬 비전 모델의 클릭 선택 성능은 테스트하지 않았습니다.',
          },
          {
            q: '명령이 SCREEN_LOCKED로 실패하는 이유는 무엇입니까?',
            a: '0.3.0부터 화면이 잠겨 있으면 입력과 캡처 명령이 중단됩니다. macOS의 wake는 암호 없는 잠금 화면 해제를 위한 것이며, 해제에 실패하던 경우의 수정은 아직 릴리스되지 않았습니다.',
          },
          {
            q: 'Windows에서 작동합니까?',
            a: 'README는 Windows를 명시하고 0.3.0에는 x64 빌드가 있지만, 2026년 3월의 유일한 [미해결 이슈](https://github.com/remorses/usecomputer/issues/1)는 여전히 Windows 지원을 요청합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'usecomputer는 기존 에이전트에 세 운영체제의 실제 데스크톱 제어를 더하는 작은 오픈소스 방법으로, 명령이 명확하고 좌표 매핑이 있습니다. 이 도구만으로 구성이 로컬이 되지는 않으며 필요한 권한도 넓습니다. 패스키 스킬은 그 제어가 어디까지 닿는지 보여 줍니다. 모델을 직접 고르고 에이전트를 지켜보는 개발자에게 적합하며, 완성된 로컬 도우미를 찾는다면 다른 선택이 낫습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[usecomputer 저장소](https://github.com/remorses/usecomputer): README, LICENSE, 소스 코드, 2026년 12월 25일 확인.',
          '[변경 기록](https://github.com/remorses/usecomputer/blob/main/CHANGELOG.md): 권한, set-value, wake.',
          '[approving-passkeys 스킬](https://github.com/remorses/usecomputer/blob/main/skills/approving-passkeys/SKILL.md).',
          '[릴리스 0.3.0](https://github.com/remorses/usecomputer/releases/tag/v0.3.0): 바이너리와 설명.',
          '[이슈 1](https://github.com/remorses/usecomputer/issues/1): 미해결 Windows 요청.',
          '[프로젝트 웹사이트](https://usecomputer.org).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[LocalDive 리뷰](/ko/power-local-llm/localdive-review): 로컬 모델 데스크톱 도우미.',
          '[TabPilot 리뷰](/ko/power-local-llm/tabpilot-review): 코딩 에이전트의 Chrome 제어.',
          '[browser-use 리뷰](/ko/power-local-llm/browser-use-review): Python 브라우저 작업.',
          '[phone-harness 리뷰](/ko/power-local-llm/phone-harness-review): 휴대폰용 같은 개념.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory): 전체 목록.',
        ],
      },
    },
  },
}
