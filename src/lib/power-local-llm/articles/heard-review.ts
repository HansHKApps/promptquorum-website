// Heard Review. Slug: heard-review. Sources read 2026-12-25, no hands-on testing: heard.dev (/, /pricing, /download, /security, /privacy updated 2026-12-11,
// /terms), GitHub README, releases API (v2.0.16), commit history and issue tracker of heardlabs/heard.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    originalSource: 'https://heard.dev',
    nugget: {
      angle: 'free means building the engine from source',
      fact: 'The Mac download is a closed build with a 14-day Power trial; per the README it goes quiet when the trial ends without a plan. The free path is building the Apache 2.0 engine from source.',
      sourceUrl: 'https://github.com/heardlabs/heard#readme',
      readDate: '2026-12-25',
    },
    title: 'Heard Review: Free Means Building It From Source',
    seoTitle: 'Heard Review: Free Means Building It From Source',
    intro: '[Heard](https://heard.dev), now presented as Parrot by Heard, is a Mac app from Heard Labs that says aloud what Claude Code or Codex has just done. The Mac download is a closed build with a trial; the free, open-source engine is built from [its repository](https://github.com/heardlabs/heard). The latest app release, 2.0.16, is dated 8 November 2026. This review rests on the website, policies and repository, read on 25 December 2026; PromptQuorum has not installed or tested Heard.',
    metaDescription: 'Heard review: spoken updates for Claude Code and Codex on Mac. The app goes quiet after its trial; the free path is building the open-source engine.',
    twitterDescription: 'Heard reads your coding agent’s progress aloud. What is free, what costs money, what can leave your Mac and which sharing setting to check.',
    audience: 'Mac users of Claude Code or Codex who want spoken updates and need to know what is free, what is paid and what leaves the machine.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'heard review',
    targetKeywords: [
      'heard review',
      'heard dev app',
      'parrot by heard',
      'claude code text to speech',
      'codex spoken notifications',
      'kokoro voice for coding agents',
      'heard labs',
    ],
    current_models_mentioned: [
      'Kokoro',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Heard speaks a short summary when Claude Code or Codex finishes, fails or needs your approval.** **The catch: per the README, the downloadable app goes quiet when its 14-day trial ends without a paid plan, and the free route means building the engine from source.**',
    quickAnswerTop: {
      en: {
        question: 'Is Heard free?',
        answer: 'Partly. The Apache 2.0 engine is free if you build it from source. The downloadable Mac app starts with a 14-day Power trial; Power is listed at $24 a month billed yearly or $30 billed monthly.',
        bullets: [
          'No card is needed to start the trial, per the maker.',
          'The engine can speak with the Kokoro voice on your Mac.',
          'The app needs macOS 14 or later on Apple Silicon.',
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
        label: 'Before You Install Heard',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Heard?',
        anchor: 'what-is-heard',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features Stated by the Project',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Limits and What We Did Not Verify',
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
            text: 'Heard is a voice layer for coding agents on the Mac: it tells you out loud what changed, what failed and what needs a decision.',
          },
          {
            type: 'plain-terms',
            text: 'You can step away from the screen and still hear when your coding agent is done or stuck.',
          },
        ],
        items: [
          'Maintenance: app 2.0.16 is dated 8 November 2026; the latest code fix to the engine is from 24 November 2026.',
          'Two products: a closed Mac app and an open-source engine that lags behind it in features.',
          'Maker: SNACKAI Inc., doing business as Heard, in the San Francisco Bay Area.',
          'Local voice: Kokoro, about 350 MB, downloaded once; the pricing page also lists on-device voices for Power.',
          'Check: a data-sharing setting that is on by default in many countries.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the maker’s website, policies and repository. PromptQuorum has not installed or tested Heard, so narration quality is not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Heard',
        content: '**Check two things before you install: whether you want the paid app or the source build, and what the sharing setting sends.**',
        items: [
          'Sharing: the [security page](https://heard.dev/security) says Help improve Heard is on by default except in the EU, EEA, UK and Switzerland, and off by default for business and team accounts. Turn it off in Settings, General.',
          'Cloud fallback in the engine: per the [README](https://github.com/heardlabs/heard#readme), if the claude command is installed, the engine can send agent activity to Anthropic with your Claude login; an [open request](https://github.com/heardlabs/heard/issues/69) asks for a setting to switch that off.',
          'Quarantine: the README’s paste-into-your-AI-tool install line removes the macOS quarantine flag from the app. The DMG or Homebrew route avoids running that command.',
          'Known problem, as a user report: an [open issue](https://github.com/heardlabs/heard/issues/81) says people using their own OpenAI key would lose persona rewrites when the model the engine calls is shut down on 14 January 2027.',
          'Alternatives: if you only need speech from text, [openai-edge-tts](/power-local-llm/openai-edge-tts-review), [mlx-audio](/power-local-llm/mlx-audio-review) or [LocalText2Voice](/power-local-llm/localtext2voice-review) do that job without following coding agents.',
        ],
        note: 'Issue reports are users’ accounts, not confirmed defects.',
      },
      overview: {
        id: 'what-is-heard',
        title: 'What Is Heard?',
        content: [
          '**Heard follows your coding-agent sessions and reads out short updates instead of the full reply.** The README says Claude Code and Codex are connected through hooks, and cloud agents such as Devin or Manus report through a remote MCP server.',
          'The Mac app, rebuilt as Heard 2.0, adds cloud voices, push to talk and the Parrot voice assistant. The [compatibility page](https://heard.dev/compatibility) says Cursor, Gemini CLI and several other local agents only show sessions and approvals, without narration.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**There are two ways to get Heard: a Mac download with a trial, or a free source build in a terminal.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Mac',
            'How to get it': '[Heard.dmg](https://heard.dev/download) or Homebrew; macOS 14 or later, Apple Silicon',
          },
          {
            Option: 'Engine',
            'How to get it': 'Clone the repository and install with pip in a terminal',
          },
          {
            Option: 'Price',
            'How to get it': 'Free source build; Power $24 a month billed yearly, $30 monthly',
          },
          {
            Option: 'Website',
            'How to get it': '[heard.dev](https://heard.dev)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[heard.dev/privacy](https://heard.dev/privacy)',
          },
          {
            Option: 'Terms',
            'How to get it': '[heard.dev/terms](https://heard.dev/terms)',
          },
          {
            Option: 'Source code',
            'How to get it': '[heardlabs/heard](https://github.com/heardlabs/heard), Apache 2.0',
          },
        ],
        note: 'Prices are the maker’s US-dollar list prices, taxes excluded per the terms. The release DMG is about 56 MB; the local Kokoro voice is a separate download of about 350 MB. The repository also documents an experimental headless Windows setup for the engine.',
      },
      features: {
        id: 'key-features',
        title: 'Features Stated by the Project',
        content: [
          '**These are the maker’s descriptions; none was tested here.**',
        ],
        items: [
          '**Spoken results:** questions, approval requests, results and failures.',
          '**Several sessions:** routine activity is batched and each line names the project.',
          '**Modes (engine):** Co-pilot, Companion and Focus, where Focus speaks only when something needs you.',
          '**Voices:** local Kokoro, or your own ElevenLabs or Speechify key.',
          '**Voice input (Power):** hold the right Command key to talk to Parrot or to a session.',
          '**Any command (engine):** `heard run` wraps other command-line tools, with rougher results.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The documented way to keep speech on your Mac is the source build with the local voice, and even it has two outbound paths.** The README names the claude fallback and usage analytics, which are on by default and can be turned off with product_analytics: false in the config file.',
          'The [privacy policy](https://heard.dev/privacy), last updated 11 December 2026, says that with hosted features, narration snippets go through Heard’s servers to providers such as ElevenLabs or Anthropic, and that the narration text and audio are not retained. Reports from connected cloud agents are stored for 7 days.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker’s statements. PromptQuorum has not audited the code or inspected network traffic. The Mac app is closed source, so it cannot be checked from the repository.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Limits and What We Did Not Verify',
        items: [
          '**Voice and summary quality.** Not tested by us.',
          '**Fully local use.** An open request in the project’s own tracker says the engine cannot yet be called fully local.',
          '**Intel Macs, Windows and Android.** The Mac app does not support them; Windows has only the experimental engine.',
          '**Full-screen terminal tools.** The README says `heard run` may get little to narrate from them.',
          '**App code.** The licence in the repository covers the engine, not the Mac app.',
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
            App: '[openai-edge-tts](/power-local-llm/openai-edge-tts-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / GPL-3.0',
            'Key difference': 'Local server with an OpenAI-style speech API, using Microsoft’s online voices',
          },
          {
            App: '[mlx-audio](/power-local-llm/mlx-audio-review)',
            Platforms: 'Apple Silicon Mac',
            'Price / license': 'Free / MIT',
            'Key difference': 'Library for running speech models on the Mac',
          },
          {
            App: '[LocalText2Voice](/power-local-llm/localtext2voice-review)',
            Platforms: 'Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Desktop app that turns text into audio files',
          },
        ],
        note: 'None of these follows coding agents; they are alternatives only for the speech part. Check current licence and price at each project.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Heard slow down my coding agent?',
            a: 'The maker says no: hooks hand events off and return at once, and speech plays separately.',
          },
          {
            q: 'Can I use my own voice provider?',
            a: 'Yes, in the engine: ElevenLabs or Speechify keys, which send the spoken text to that provider.',
          },
          {
            q: 'Does Heard listen all the time?',
            a: 'The README describes push to talk in the app and says the open-source engine only speaks and does not listen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Heard is worth a look if you run Claude Code or Codex on an Apple Silicon Mac and want to hear when you are needed. Decide first whether you will pay for the closed app or build the engine, and check the sharing and analytics settings. It is not the choice for anyone who needs a fully offline app without a terminal.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Heard website](https://heard.dev), [pricing](https://heard.dev/pricing), [download](https://heard.dev/download) and [compatibility](https://heard.dev/compatibility), read 25 December 2026.',
          '[Privacy policy](https://heard.dev/privacy), updated 11 December 2026, [security page](https://heard.dev/security) and [terms](https://heard.dev/terms).',
          '[README](https://github.com/heardlabs/heard#readme), [releases](https://github.com/heardlabs/heard/releases/latest) (version 2.0.16) and [commits](https://github.com/heardlabs/heard/commits/main).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[openai-edge-tts](/power-local-llm/openai-edge-tts-review) — a local speech server with an OpenAI-style API.',
          '[mlx-audio](/power-local-llm/mlx-audio-review) — speech models on Apple Silicon.',
          '[LocalText2Voice](/power-local-llm/localtext2voice-review) — local text-to-speech on Windows and Linux.',
          '[Local AI Software Directory](/directory) — more local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Heard Review: Free Means Building It From Source',
      description: 'Heard review: spoken updates for Claude Code and Codex on Mac. The app goes quiet after its trial; the free path is building the open-source engine.',
      url: 'https://www.promptquorum.com/power-local-llm/heard-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        url: 'https://www.promptquorum.com/author/hans-kuepper',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      about: [
        {
          '@type': 'Thing',
          name: 'Heard',
        },
        {
          '@type': 'Thing',
          name: 'Text-to-speech',
        },
        {
          '@type': 'Thing',
          name: 'AI coding agents',
        },
        {
          '@type': 'Thing',
          name: 'Heard Labs',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/heard-review',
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
          name: 'Heard Review',
          item: 'https://www.promptquorum.com/power-local-llm/heard-review',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Heard Review: Kostenlos nur als Eigenbau aus dem Quellcode',
    seoTitle: 'Heard Review: Kostenlos nur als Eigenbau aus dem Quellcode',
    intro: '[Heard](https://heard.dev), inzwischen als Parrot by Heard vorgestellt, ist eine Mac-App von Heard Labs, die ausspricht, was Claude Code oder Codex gerade getan hat. Der Mac-Download ist ein geschlossener Build mit Testphase; die kostenlose Open-Source-Engine baut man aus [ihrem Repository](https://github.com/heardlabs/heard). Die neueste App-Version 2.0.16 ist vom 8. November 2026. Grundlage sind Website, Richtlinien und Repository, gelesen am 25. Dezember 2026; PromptQuorum hat Heard weder installiert noch getestet.',
    metaDescription: 'Heard Review: gesprochene Meldungen für Claude Code und Codex am Mac. Die App verstummt nach der Testphase; kostenlos ist nur die Engine im Eigenbau.',
    twitterDescription: 'Heard liest den Stand Ihres Coding-Agenten vor. Was gratis ist, was kostet, was den Mac verlassen kann und welche Freigabe Sie prüfen sollten.',
    audience: 'Mac-Nutzer von Claude Code oder Codex, die gesprochene Meldungen möchten und wissen müssen, was gratis ist, was kostet und was den Rechner verlässt.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'heard review',
    targetKeywords: [
      'heard review',
      'heard dev app',
      'parrot by heard',
      'claude code sprachausgabe',
      'codex sprachbenachrichtigung',
      'kokoro stimme coding agent',
      'heard labs',
    ],
    current_models_mentioned: [
      'Kokoro',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Heard spricht eine kurze Zusammenfassung, wenn Claude Code oder Codex fertig ist, scheitert oder Ihre Freigabe braucht.** **Der Haken: Laut README verstummt die App nach der 14-tägigen Testphase ohne bezahlten Tarif, und kostenlos ist nur der Eigenbau der Engine aus dem Quellcode.**',
    quickAnswerTop: {
      de: {
        question: 'Ist Heard kostenlos?',
        answer: 'Teilweise. Die Engine unter Apache 2.0 ist gratis, wenn Sie sie selbst aus dem Quellcode bauen. Die Mac-App beginnt mit 14 Tagen Power-Test; Power kostet laut Liste 24 $ im Monat bei Jahreszahlung oder 30 $ bei Monatszahlung.',
        bullets: [
          'Für den Test ist laut Hersteller keine Karte nötig.',
          'Die Engine kann mit der Stimme Kokoro auf dem Mac sprechen.',
          'Die App braucht macOS 14 oder neuer auf Apple Silicon.',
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
        label: 'Vor der Installation von Heard',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Heard?',
        anchor: 'what-is-heard',
      },
      {
        label: 'Download und Installation',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen laut Projekt',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Grenzen und was wir nicht geprüft haben',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Konkurrenten und Alternativen',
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
            text: 'Heard ist eine Sprachschicht für Coding-Agenten am Mac: Sie sagt laut, was sich geändert hat, was fehlschlug und wo eine Entscheidung ansteht.',
          },
          {
            type: 'plain-terms',
            text: 'Sie können vom Bildschirm weggehen und hören trotzdem, wann Ihr Coding-Agent fertig ist oder festhängt.',
          },
        ],
        items: [
          'Pflege: App 2.0.16 ist vom 8. November 2026; die letzte Code-Korrektur an der Engine stammt vom 24. November 2026.',
          'Zwei Produkte: eine geschlossene Mac-App und eine Open-Source-Engine mit weniger Funktionen.',
          'Anbieter: SNACKAI Inc., auftretend als Heard, San Francisco Bay Area.',
          'Lokale Stimme: Kokoro, rund 350 MB, einmaliger Download; die Preisseite nennt Stimmen auf dem Gerät auch für Power.',
          'Prüfen: eine Datenfreigabe, die in vielen Ländern von Haus aus eingeschaltet ist.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Website, Richtlinien und Repository des Herstellers. PromptQuorum hat Heard weder installiert noch getestet; die Qualität der Ansagen ist nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Heard',
        content: '**Klären Sie vor der Installation zwei Dinge: bezahlte App oder Eigenbau, und was die Freigabe-Einstellung sendet.**',
        items: [
          'Freigabe: Laut [Sicherheitsseite](https://heard.dev/security) ist „Help improve Heard“ von Haus aus an, außer in der EU, im EWR, im Vereinigten Königreich und in der Schweiz; für Geschäfts- und Teamkonten ist es aus. Abschalten unter Settings, General.',
          'Cloud-Rückfall der Engine: Laut [README](https://github.com/heardlabs/heard#readme) kann die Engine Agentenaktivität mit Ihrem Claude-Login an Anthropic senden, wenn der Befehl claude installiert ist; eine [offene Anfrage](https://github.com/heardlabs/heard/issues/69) wünscht einen Schalter dagegen.',
          'Quarantäne: Die Installationszeile im README, die man in ein KI-Werkzeug einfügen soll, entfernt das macOS-Quarantänemerkmal der App. Mit DMG oder Homebrew führen Sie diesen Befehl nicht aus.',
          'Bekanntes Problem laut Nutzerbericht: Ein [offenes Issue](https://github.com/heardlabs/heard/issues/81) meldet, dass Nutzer mit eigenem OpenAI-Schlüssel die Persona-Umformulierung verlieren, wenn das aufgerufene Modell am 14. Januar 2027 abgeschaltet wird.',
          'Alternativen: Wenn Sie nur Sprache aus Text brauchen, erledigen das [openai-edge-tts](/de/power-local-llm/openai-edge-tts-review), [mlx-audio](/de/power-local-llm/mlx-audio-review) oder [LocalText2Voice](/de/power-local-llm/localtext2voice-review), ohne Coding-Agenten zu verfolgen.',
        ],
        note: 'Issue-Meldungen sind Angaben von Nutzern, keine bestätigten Fehler.',
      },
      overview: {
        id: 'what-is-heard',
        title: 'Was ist Heard?',
        content: [
          '**Heard verfolgt Ihre Agentensitzungen und liest kurze Meldungen vor statt der ganzen Antwort.** Laut README werden Claude Code und Codex über Hooks angebunden; Cloud-Agenten wie Devin oder Manus melden sich über einen entfernten MCP-Server.',
          'Die als Heard 2.0 neu gebaute Mac-App ergänzt Cloud-Stimmen, Push-to-Talk und den Sprachassistenten Parrot. Laut [Kompatibilitätsseite](https://heard.dev/compatibility) zeigen Cursor, Gemini CLI und weitere lokale Agenten nur Sitzungen und Freigaben an, ohne Vorlesen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Download und Installation',
        content: [
          '**Heard gibt es auf zwei Wegen: als Mac-Download mit Testphase oder als kostenlosen Eigenbau im Terminal.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Mac',
            'So erhalten Sie es': '[Heard.dmg](https://heard.dev/download) oder Homebrew; ab macOS 14, Apple Silicon',
          },
          {
            Option: 'Engine',
            'So erhalten Sie es': 'Repository klonen und im Terminal mit pip installieren',
          },
          {
            Option: 'Preis',
            'So erhalten Sie es': 'Eigenbau gratis; Power 24 $ im Monat bei Jahreszahlung, 30 $ monatlich',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[heard.dev](https://heard.dev)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[heard.dev/privacy](https://heard.dev/privacy)',
          },
          {
            Option: 'Nutzungsbedingungen',
            'So erhalten Sie es': '[heard.dev/terms](https://heard.dev/terms)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[heardlabs/heard](https://github.com/heardlabs/heard), Apache 2.0',
          },
        ],
        note: 'Preise in US-Dollar; die Preise in Deutschland können abweichen. Es sind Listenpreise ohne Steuern laut Nutzungsbedingungen. Das DMG ist etwa 56 MB groß, die lokale Kokoro-Stimme kommt mit rund 350 MB separat. Das Repository beschreibt außerdem einen experimentellen Windows-Betrieb der Engine ohne Oberfläche.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Projekt',
        content: [
          '**Dies sind Angaben des Herstellers; nichts davon wurde hier getestet.**',
        ],
        items: [
          '**Gesprochene Ergebnisse:** Fragen, Freigabeanfragen, Resultate und Fehler.',
          '**Mehrere Sitzungen:** Routine wird gebündelt, jede Ansage nennt das Projekt.',
          '**Modi (Engine):** Co-pilot, Companion und Focus; Focus meldet sich nur, wenn Sie gebraucht werden.',
          '**Stimmen:** lokales Kokoro oder eigener Schlüssel für ElevenLabs oder Speechify.',
          '**Spracheingabe (Power):** rechte Befehlstaste halten, um mit Parrot oder einer Sitzung zu sprechen.',
          '**Beliebiger Befehl (Engine):** `heard run` umhüllt andere Kommandozeilenwerkzeuge, mit gröberen Ergebnissen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Der dokumentierte Weg, die Sprachausgabe auf dem Mac zu halten, ist der Eigenbau mit lokaler Stimme, und auch er hat zwei Wege nach außen.** Das README nennt den claude-Rückfall und die Nutzungsstatistik, die von Haus aus an ist und mit product_analytics: false in der Konfigurationsdatei abgeschaltet wird.',
          'Laut [Datenschutzerklärung](https://heard.dev/privacy), Stand 11. Dezember 2026, laufen bei gehosteten Funktionen Textausschnitte über Heards Server zu Anbietern wie ElevenLabs oder Anthropic; Ansagetext und Audio werden demnach nicht gespeichert. Meldungen angebundener Cloud-Agenten bleiben 7 Tage gespeichert.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Angaben des Herstellers. PromptQuorum hat weder den Code geprüft noch den Netzwerkverkehr untersucht. Die Mac-App ist nicht quelloffen und lässt sich über das Repository nicht kontrollieren.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Grenzen und was wir nicht geprüft haben',
        items: [
          '**Qualität von Stimme und Zusammenfassung.** Von uns nicht getestet.',
          '**Vollständig lokaler Betrieb.** Die offene Anfrage im Projekt selbst sagt, die Engine könne noch nicht als vollständig lokal bezeichnet werden.',
          '**Intel-Macs, Windows und Android.** Die Mac-App unterstützt sie nicht; für Windows gibt es nur die experimentelle Engine.',
          '**Vollbild-Terminalprogramme.** Laut README bekommt `heard run` dort womöglich wenig zum Vorlesen.',
          '**App-Code.** Die Lizenz im Repository gilt für die Engine, nicht für die Mac-App.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Konkurrenten und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[openai-edge-tts](/de/power-local-llm/openai-edge-tts-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / GPL-3.0',
            'Wichtigster Unterschied': 'Lokaler Server mit Sprach-API im OpenAI-Stil, nutzt Online-Stimmen von Microsoft',
          },
          {
            App: '[mlx-audio](/de/power-local-llm/mlx-audio-review)',
            Plattformen: 'Apple-Silicon-Mac',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Bibliothek für Sprachmodelle auf dem Mac',
          },
          {
            App: '[LocalText2Voice](/de/power-local-llm/localtext2voice-review)',
            Plattformen: 'Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Desktop-App, die Text in Audiodateien umwandelt',
          },
        ],
        note: 'Keines davon verfolgt Coding-Agenten; sie ersetzen nur den Sprachteil. Lizenz und Preis bitte beim jeweiligen Projekt prüfen.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Bremst Heard meinen Coding-Agenten?',
            a: 'Laut Hersteller nein: Hooks geben Ereignisse weiter und kehren sofort zurück, die Sprache läuft getrennt.',
          },
          {
            q: 'Kann ich einen eigenen Sprachanbieter nutzen?',
            a: 'Ja, in der Engine: Schlüssel für ElevenLabs oder Speechify, wobei der gesprochene Text an diesen Anbieter geht.',
          },
          {
            q: 'Hört Heard ständig mit?',
            a: 'Das README beschreibt Push-to-Talk in der App und sagt, die Open-Source-Engine spreche nur und höre nicht zu.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Heard lohnt einen Blick, wenn Sie Claude Code oder Codex auf einem Mac mit Apple Silicon nutzen und hören wollen, wann Sie gebraucht werden. Entscheiden Sie vorher, ob Sie die geschlossene App bezahlen oder die Engine bauen, und prüfen Sie Freigabe und Statistik. Wer eine vollständig offline laufende App ohne Terminal braucht, sollte anderes wählen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Heard-Website](https://heard.dev), [Preise](https://heard.dev/pricing), [Download](https://heard.dev/download) und [Kompatibilität](https://heard.dev/compatibility), gelesen am 25. Dezember 2026.',
          '[Datenschutzerklärung](https://heard.dev/privacy), Stand 11. Dezember 2026, [Sicherheitsseite](https://heard.dev/security) und [Nutzungsbedingungen](https://heard.dev/terms).',
          '[README](https://github.com/heardlabs/heard#readme), [Releases](https://github.com/heardlabs/heard/releases/latest) (Version 2.0.16) und [Commits](https://github.com/heardlabs/heard/commits/main).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[openai-edge-tts](/de/power-local-llm/openai-edge-tts-review) — lokaler Sprachserver mit API im OpenAI-Stil.',
          '[mlx-audio](/de/power-local-llm/mlx-audio-review) — Sprachmodelle auf Apple Silicon.',
          '[LocalText2Voice](/de/power-local-llm/localtext2voice-review) — lokale Sprachausgabe für Windows und Linux.',
          '[Verzeichnis für lokale KI-Software](/de/directory) — weitere Werkzeuge für lokale KI.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Heard : gratuit seulement si vous le compilez vous-même',
    seoTitle: 'Heard : gratuit seulement en compilant depuis le code',
    intro: '[Heard](https://heard.dev), désormais présenté comme Parrot by Heard, est une application Mac de Heard Labs qui annonce à voix haute ce que Claude Code ou Codex vient de faire. Le téléchargement Mac est une version fermée avec essai ; le moteur libre et gratuit se construit depuis [son dépôt](https://github.com/heardlabs/heard). La dernière version de l’application, 2.0.16, date du 8 novembre 2026. Cette analyse repose sur le site, les politiques et le dépôt, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Heard.',
    metaDescription: 'Test Heard : annonces vocales pour Claude Code et Codex sur Mac. L’application se tait après l’essai ; gratuit veut dire compiler le moteur libre.',
    twitterDescription: 'Heard lit à voix haute l’avancée de votre agent de code. Ce qui est gratuit, ce qui est payant, ce qui peut quitter le Mac et le réglage à vérifier.',
    audience: 'Utilisateurs Mac de Claude Code ou Codex qui veulent des annonces vocales et doivent savoir ce qui est gratuit, payant et ce qui quitte la machine.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'heard avis',
    targetKeywords: [
      'heard avis',
      'heard dev application',
      'parrot by heard',
      'claude code synthèse vocale',
      'notifications vocales codex',
      'voix kokoro agent de code',
      'heard labs',
    ],
    current_models_mentioned: [
      'Kokoro',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Heard prononce un court résumé quand Claude Code ou Codex termine, échoue ou attend votre accord.** **Le point à connaître : d’après le README, l’application se tait à la fin de l’essai de 14 jours sans abonnement, et la voie gratuite consiste à compiler le moteur depuis le code source.**',
    quickAnswerTop: {
      fr: {
        question: 'Heard est-il gratuit ?',
        answer: 'En partie. Le moteur sous licence Apache 2.0 est gratuit si vous le construisez depuis le code. L’application Mac commence par 14 jours d’essai Power ; Power est affiché à 24 $ par mois en facturation annuelle ou 30 $ au mois.',
        bullets: [
          'Aucune carte n’est demandée pour l’essai, selon l’éditeur.',
          'Le moteur peut parler avec la voix Kokoro sur votre Mac.',
          'L’application exige macOS 14 ou plus sur Apple Silicon.',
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
        label: 'Avant d’installer Heard',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Heard ?',
        anchor: 'what-is-heard',
      },
      {
        label: 'Téléchargement et installation',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions annoncées par le projet',
        anchor: 'key-features',
      },
      {
        label: 'Circulation des données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Limites et points non vérifiés',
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
            text: 'Heard est une couche vocale pour les agents de code sur Mac : il dit ce qui a changé, ce qui a échoué et ce qui attend une décision.',
          },
          {
            type: 'plain-terms',
            text: 'Vous pouvez quitter l’écran et entendre quand même que votre agent a terminé ou qu’il est bloqué.',
          },
        ],
        items: [
          'Suivi : l’application 2.0.16 date du 8 novembre 2026 ; le dernier correctif de code du moteur est du 24 novembre 2026.',
          'Deux produits : une application Mac fermée et un moteur libre aux fonctions plus limitées.',
          'Éditeur : SNACKAI Inc., exerçant sous le nom Heard, baie de San Francisco.',
          'Voix locale : Kokoro, environ 350 Mo, un seul téléchargement ; la page des tarifs cite aussi des voix sur l’appareil pour Power.',
          'À vérifier : un partage de données activé par défaut dans de nombreux pays.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après le site, les politiques et le dépôt de l’éditeur. PromptQuorum n’a ni installé ni testé Heard ; la qualité des annonces n’est pas évaluée.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Heard',
        content: '**Vérifiez deux choses avant d’installer : application payante ou compilation, et ce qu’envoie le réglage de partage.**',
        items: [
          'Partage : la [page sécurité](https://heard.dev/security) indique que « Help improve Heard » est activé par défaut, sauf dans l’UE, l’EEE, au Royaume-Uni et en Suisse, et désactivé pour les comptes professionnels et d’équipe. Désactivez-le dans Settings, General.',
          'Repli cloud du moteur : selon le [README](https://github.com/heardlabs/heard#readme), si la commande claude est installée, le moteur peut envoyer l’activité de l’agent à Anthropic avec votre compte Claude ; une [demande ouverte](https://github.com/heardlabs/heard/issues/69) réclame un réglage pour le couper.',
          'Quarantaine : la ligne d’installation du README à coller dans un outil d’IA retire le marqueur de quarantaine de macOS sur l’application. Avec le DMG ou Homebrew, vous n’exécutez pas cette commande.',
          'Problème connu, signalé par un utilisateur : un [ticket ouvert](https://github.com/heardlabs/heard/issues/81) indique que les personnes utilisant leur propre clé OpenAI perdraient la réécriture en « persona » quand le modèle appelé sera arrêté le 14 janvier 2027.',
          'Alternatives : si vous voulez seulement transformer du texte en voix, [openai-edge-tts](/fr/power-local-llm/openai-edge-tts-review), [mlx-audio](/fr/power-local-llm/mlx-audio-review) ou [LocalText2Voice](/fr/power-local-llm/localtext2voice-review) le font sans suivre d’agent de code.',
        ],
        note: 'Les tickets sont des récits d’utilisateurs, pas des défauts confirmés.',
      },
      overview: {
        id: 'what-is-heard',
        title: 'Qu’est-ce que Heard ?',
        content: [
          '**Heard suit vos sessions d’agents et lit de courtes annonces au lieu de toute la réponse.** Selon le README, Claude Code et Codex sont reliés par des hooks, et des agents cloud comme Devin ou Manus passent par un serveur MCP distant.',
          'L’application Mac, reconstruite sous le nom Heard 2.0, ajoute des voix cloud, le bouton pour parler et l’assistant vocal Parrot. La [page de compatibilité](https://heard.dev/compatibility) précise que Cursor, Gemini CLI et d’autres agents locaux n’affichent que les sessions et les demandes d’accord, sans lecture.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Téléchargement et installation',
        content: [
          '**Heard s’obtient de deux façons : un téléchargement Mac avec essai, ou une compilation gratuite dans un terminal.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Mac',
            'Comment l’obtenir': '[Heard.dmg](https://heard.dev/download) ou Homebrew ; macOS 14 ou plus, Apple Silicon',
          },
          {
            Option: 'Engine',
            'Comment l’obtenir': 'Cloner le dépôt et installer avec pip dans un terminal',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Compilation gratuite ; Power 24 $ par mois à l’année, 30 $ au mois',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[heard.dev](https://heard.dev)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[heard.dev/privacy](https://heard.dev/privacy)',
          },
          {
            Option: 'Conditions',
            'Comment l’obtenir': '[heard.dev/terms](https://heard.dev/terms)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[heardlabs/heard](https://github.com/heardlabs/heard), Apache 2.0',
          },
        ],
        note: 'Prix en dollars US ; les prix en France peuvent varier. Ce sont les tarifs affichés, hors taxes selon les conditions. Le DMG pèse environ 56 Mo ; la voix locale Kokoro, environ 350 Mo, se télécharge à part. Le dépôt décrit aussi un fonctionnement expérimental du moteur sous Windows, sans interface.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions annoncées par le projet',
        content: [
          '**Ce sont les descriptions de l’éditeur ; aucune n’a été testée ici.**',
        ],
        items: [
          '**Résultats parlés :** questions, demandes d’accord, résultats et échecs.',
          '**Plusieurs sessions :** la routine est regroupée et chaque annonce nomme le projet.',
          '**Modes (moteur) :** Co-pilot, Companion et Focus, ce dernier ne parlant que si l’on a besoin de vous.',
          '**Voix :** Kokoro en local, ou votre clé ElevenLabs ou Speechify.',
          '**Commande vocale (Power) :** maintenez la touche Commande droite pour parler à Parrot ou à une session.',
          '**Toute commande (moteur) :** `heard run` enveloppe d’autres outils en ligne de commande, avec un résultat plus sommaire.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Circulation des données et confidentialité',
        content: [
          '**La voie documentée pour garder la synthèse sur le Mac est la compilation avec la voix locale, et elle a tout de même deux sorties réseau.** Le README cite le repli claude et les statistiques d’usage, actives par défaut et désactivables avec product_analytics: false dans le fichier de configuration.',
          'La [politique de confidentialité](https://heard.dev/privacy), mise à jour le 11 décembre 2026, indique qu’avec les fonctions hébergées, des extraits passent par les serveurs de Heard vers des fournisseurs comme ElevenLabs ou Anthropic, sans conservation du texte ni de l’audio. Les rapports des agents cloud sont conservés 7 jours.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations de l’éditeur. PromptQuorum n’a ni audité le code ni inspecté le trafic réseau. L’application Mac est à code fermé et ne peut pas être vérifiée via le dépôt.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Limites et points non vérifiés',
        items: [
          '**Qualité de la voix et des résumés.** Non testée par nous.',
          '**Usage entièrement local.** La demande ouverte du projet lui-même dit que le moteur ne peut pas encore être présenté comme entièrement local.',
          '**Mac Intel, Windows et Android.** L’application Mac ne les prend pas en charge ; sous Windows il n’existe que le moteur expérimental.',
          '**Outils de terminal en plein écran.** Selon le README, `heard run` peut y trouver peu à lire.',
          '**Code de l’application.** La licence du dépôt couvre le moteur, pas l’application Mac.',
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
            Application: '[openai-edge-tts](/fr/power-local-llm/openai-edge-tts-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / GPL-3.0',
            'Différence principale': 'Serveur local avec API vocale de style OpenAI, utilisant les voix en ligne de Microsoft',
          },
          {
            Application: '[mlx-audio](/fr/power-local-llm/mlx-audio-review)',
            Plateformes: 'Mac Apple Silicon',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Bibliothèque pour exécuter des modèles vocaux sur le Mac',
          },
          {
            Application: '[LocalText2Voice](/fr/power-local-llm/localtext2voice-review)',
            Plateformes: 'Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Application de bureau qui transforme du texte en fichiers audio',
          },
        ],
        note: 'Aucun ne suit les agents de code ; ils ne remplacent que la partie vocale. Vérifiez la licence et le prix auprès de chaque projet.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Heard ralentit-il mon agent de code ?',
            a: 'L’éditeur dit que non : les hooks transmettent l’événement et rendent la main aussitôt, la voix est jouée à part.',
          },
          {
            q: 'Puis-je utiliser mon propre fournisseur de voix ?',
            a: 'Oui, dans le moteur : clé ElevenLabs ou Speechify, le texte prononcé étant alors envoyé à ce fournisseur.',
          },
          {
            q: 'Heard écoute-t-il en permanence ?',
            a: 'Le README décrit un bouton pour parler dans l’application et dit que le moteur libre parle seulement et n’écoute pas.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Heard mérite un essai si vous utilisez Claude Code ou Codex sur un Mac Apple Silicon et voulez entendre quand on a besoin de vous. Décidez d’abord entre payer l’application fermée et compiler le moteur, puis vérifiez le partage et les statistiques. Ce n’est pas le bon choix si vous voulez une application entièrement hors ligne sans terminal.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Heard](https://heard.dev), [tarifs](https://heard.dev/pricing), [téléchargement](https://heard.dev/download) et [compatibilité](https://heard.dev/compatibility), lus le 25 décembre 2026.',
          '[Politique de confidentialité](https://heard.dev/privacy), mise à jour le 11 décembre 2026, [page sécurité](https://heard.dev/security) et [conditions](https://heard.dev/terms).',
          '[README](https://github.com/heardlabs/heard#readme), [versions](https://github.com/heardlabs/heard/releases/latest) (2.0.16) et [commits](https://github.com/heardlabs/heard/commits/main).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[openai-edge-tts](/fr/power-local-llm/openai-edge-tts-review) — serveur vocal local avec API de style OpenAI.',
          '[mlx-audio](/fr/power-local-llm/mlx-audio-review) — modèles vocaux sur Apple Silicon.',
          '[LocalText2Voice](/fr/power-local-llm/localtext2voice-review) — synthèse vocale locale sous Windows et Linux.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Heard: gratis solo si lo compilas tú desde el código',
    seoTitle: 'Heard: gratis solo si lo compilas desde el código',
    intro: '[Heard](https://heard.dev), ahora presentado como Parrot by Heard, es una app para Mac de Heard Labs que dice en voz alta lo que Claude Code o Codex acaban de hacer. La descarga para Mac es una versión cerrada con prueba; el motor gratuito y de código abierto se compila desde [su repositorio](https://github.com/heardlabs/heard). La última versión de la app, 2.0.16, es del 8 de noviembre de 2026. Esta reseña se basa en la web, las políticas y el repositorio, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Heard.',
    metaDescription: 'Heard: avisos hablados para Claude Code y Codex en Mac. La app enmudece tras la prueba; lo gratuito es compilar tú mismo el motor de código abierto.',
    twitterDescription: 'Heard lee en voz alta el avance de tu agente de código. Qué es gratis, qué se paga, qué puede salir del Mac y qué ajuste conviene revisar.',
    audience: 'Usuarios de Mac con Claude Code o Codex que quieren avisos hablados y necesitan saber qué es gratis, qué se paga y qué sale del equipo.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'heard reseña',
    targetKeywords: [
      'heard reseña',
      'heard dev app',
      'parrot by heard',
      'claude code texto a voz',
      'notificaciones de voz codex',
      'voz kokoro agentes de código',
      'heard labs',
    ],
    current_models_mentioned: [
      'Kokoro',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Heard dice un resumen corto cuando Claude Code o Codex termina, falla o necesita tu aprobación.** **El detalle importante: según el README, la app descargable enmudece cuando acaba la prueba de 14 días sin plan de pago, y la vía gratuita es compilar el motor desde el código.**',
    quickAnswerTop: {
      es: {
        question: '¿Heard es gratis?',
        answer: 'En parte. El motor con licencia Apache 2.0 es gratis si lo compilas tú. La app para Mac empieza con 14 días de prueba de Power; Power figura a 24 $ al mes con pago anual o 30 $ con pago mensual.',
        bullets: [
          'Según el fabricante, la prueba no pide tarjeta.',
          'El motor puede hablar con la voz Kokoro en tu Mac.',
          'La app necesita macOS 14 o posterior en Apple Silicon.',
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
        label: 'Antes de instalar Heard',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Heard?',
        anchor: 'what-is-heard',
      },
      {
        label: 'Descarga e instalación',
        anchor: 'get-it',
      },
      {
        label: 'Funciones que declara el proyecto',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Límites y lo que no verificamos',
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
            text: 'Heard es una capa de voz para agentes de código en Mac: dice qué cambió, qué falló y qué requiere una decisión.',
          },
          {
            type: 'plain-terms',
            text: 'Puedes apartarte de la pantalla y aun así oír cuándo tu agente ha terminado o se ha atascado.',
          },
        ],
        items: [
          'Mantenimiento: la app 2.0.16 es del 8 de noviembre de 2026; la última corrección de código del motor es del 24 de noviembre de 2026.',
          'Dos productos: una app cerrada para Mac y un motor abierto con menos funciones.',
          'Fabricante: SNACKAI Inc., que opera como Heard, en la bahía de San Francisco.',
          'Voz local: Kokoro, unos 350 MB, se descarga una vez; la página de precios también cita voces en el dispositivo para Power.',
          'Revisa: un ajuste para compartir datos activado por defecto en muchos países.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la web, las políticas y el repositorio del fabricante. PromptQuorum no ha instalado ni probado Heard; la calidad de los avisos no se evalúa.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Heard',
        content: '**Comprueba dos cosas antes de instalar: si quieres la app de pago o compilar, y qué envía el ajuste de compartir.**',
        items: [
          'Compartir: la [página de seguridad](https://heard.dev/security) dice que «Help improve Heard» viene activado salvo en la UE, el EEE, el Reino Unido y Suiza, y desactivado en cuentas de empresa y de equipo. Se apaga en Settings, General.',
          'Recurso a la nube del motor: según el [README](https://github.com/heardlabs/heard#readme), si está instalado el comando claude, el motor puede enviar actividad del agente a Anthropic con tu sesión de Claude; una [petición abierta](https://github.com/heardlabs/heard/issues/69) pide un ajuste para desactivarlo.',
          'Cuarentena: la línea de instalación del README para pegar en una herramienta de IA elimina la marca de cuarentena de macOS de la app. Con el DMG o Homebrew no ejecutas ese comando.',
          'Problema conocido, según un usuario: una [incidencia abierta](https://github.com/heardlabs/heard/issues/81) indica que quien use su propia clave de OpenAI perdería la reescritura con personaje cuando el modelo que se llama se apague el 14 de enero de 2027.',
          'Alternativas: si solo necesitas pasar texto a voz, [openai-edge-tts](/es/power-local-llm/openai-edge-tts-review), [mlx-audio](/es/power-local-llm/mlx-audio-review) o [LocalText2Voice](/es/power-local-llm/localtext2voice-review) lo hacen sin seguir agentes de código.',
        ],
        note: 'Las incidencias son relatos de usuarios, no fallos confirmados.',
      },
      overview: {
        id: 'what-is-heard',
        title: '¿Qué es Heard?',
        content: [
          '**Heard sigue tus sesiones de agentes y lee avisos breves en vez de la respuesta completa.** Según el README, Claude Code y Codex se conectan mediante hooks, y agentes en la nube como Devin o Manus informan a través de un servidor MCP remoto.',
          'La app para Mac, rehecha como Heard 2.0, añade voces en la nube, pulsar para hablar y el asistente de voz Parrot. La [página de compatibilidad](https://heard.dev/compatibility) indica que Cursor, Gemini CLI y otros agentes locales solo muestran sesiones y aprobaciones, sin narración.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Descarga e instalación',
        content: [
          '**Heard se obtiene de dos formas: una descarga para Mac con prueba o una compilación gratuita en la terminal.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            Opción: 'Mac',
            'Cómo conseguirlo': '[Heard.dmg](https://heard.dev/download) o Homebrew; macOS 14 o posterior, Apple Silicon',
          },
          {
            Opción: 'Engine',
            'Cómo conseguirlo': 'Clonar el repositorio e instalar con pip en una terminal',
          },
          {
            Opción: 'Precio',
            'Cómo conseguirlo': 'Compilación gratis; Power 24 $ al mes con pago anual, 30 $ mensual',
          },
          {
            Opción: 'Sitio web',
            'Cómo conseguirlo': '[heard.dev](https://heard.dev)',
          },
          {
            Opción: 'Política de privacidad',
            'Cómo conseguirlo': '[heard.dev/privacy](https://heard.dev/privacy)',
          },
          {
            Opción: 'Condiciones',
            'Cómo conseguirlo': '[heard.dev/terms](https://heard.dev/terms)',
          },
          {
            Opción: 'Código fuente',
            'Cómo conseguirlo': '[heardlabs/heard](https://github.com/heardlabs/heard), Apache 2.0',
          },
        ],
        note: 'Los precios en tu país pueden variar según impuestos locales. Son precios de lista en dólares, sin impuestos según las condiciones. El DMG ocupa unos 56 MB; la voz local Kokoro, unos 350 MB, se descarga aparte. El repositorio describe además un uso experimental del motor en Windows, sin interfaz.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones que declara el proyecto',
        content: [
          '**Son descripciones del fabricante; aquí no se ha probado ninguna.**',
        ],
        items: [
          '**Resultados hablados:** preguntas, peticiones de aprobación, resultados y fallos.',
          '**Varias sesiones:** la actividad rutinaria se agrupa y cada aviso nombra el proyecto.',
          '**Modos (motor):** Co-pilot, Companion y Focus; Focus solo habla cuando se te necesita.',
          '**Voces:** Kokoro local, o tu clave de ElevenLabs o Speechify.',
          '**Entrada de voz (Power):** mantén la tecla Comando derecha para hablar con Parrot o con una sesión.',
          '**Cualquier comando (motor):** `heard run` envuelve otras herramientas de línea de comandos, con resultados más toscos.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La vía documentada para que la síntesis se quede en el Mac es la compilación propia con voz local, y aun así tiene dos salidas a la red.** El README cita el recurso a claude y las analíticas de uso, activas por defecto y desactivables con product_analytics: false en el archivo de configuración.',
          'La [política de privacidad](https://heard.dev/privacy), actualizada el 11 de diciembre de 2026, dice que con las funciones alojadas, fragmentos pasan por los servidores de Heard hacia proveedores como ElevenLabs o Anthropic, sin conservar el texto ni el audio. Los informes de agentes en la nube se guardan 7 días.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del fabricante. PromptQuorum no ha auditado el código ni inspeccionado el tráfico. La app para Mac es cerrada y no puede revisarse desde el repositorio.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Límites y lo que no verificamos',
        items: [
          '**Calidad de voz y resúmenes.** No la hemos probado.',
          '**Uso totalmente local.** La petición abierta del propio proyecto dice que el motor todavía no puede llamarse totalmente local.',
          '**Mac con Intel, Windows y Android.** La app de Mac no los admite; en Windows solo existe el motor experimental.',
          '**Programas de terminal a pantalla completa.** Según el README, `heard run` puede obtener poco que narrar.',
          '**Código de la app.** La licencia del repositorio cubre el motor, no la app para Mac.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Aplicación',
          'Plataformas',
          'Precio / licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            Aplicación: '[openai-edge-tts](/es/power-local-llm/openai-edge-tts-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / GPL-3.0',
            'Diferencia principal': 'Servidor local con API de voz estilo OpenAI que usa las voces en línea de Microsoft',
          },
          {
            Aplicación: '[mlx-audio](/es/power-local-llm/mlx-audio-review)',
            Plataformas: 'Mac con Apple Silicon',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Biblioteca para ejecutar modelos de voz en el Mac',
          },
          {
            Aplicación: '[LocalText2Voice](/es/power-local-llm/localtext2voice-review)',
            Plataformas: 'Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'App de escritorio que convierte texto en archivos de audio',
          },
        ],
        note: 'Ninguna sigue agentes de código; solo sustituyen la parte de voz. Comprueba licencia y precio en cada proyecto.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Heard ralentiza mi agente de código?',
            a: 'El fabricante dice que no: los hooks entregan el evento y vuelven al instante; la voz se reproduce aparte.',
          },
          {
            q: '¿Puedo usar mi propio proveedor de voz?',
            a: 'Sí, en el motor: claves de ElevenLabs o Speechify, con lo que el texto hablado se envía a ese proveedor.',
          },
          {
            q: '¿Heard escucha todo el tiempo?',
            a: 'El README describe pulsar para hablar en la app y dice que el motor abierto solo habla y no escucha.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Heard merece una mirada si usas Claude Code o Codex en un Mac con Apple Silicon y quieres oír cuándo te necesitan. Decide antes si pagarás la app cerrada o compilarás el motor, y revisa los ajustes de compartir y analíticas. No es la opción para quien necesite una app totalmente sin conexión y sin terminal.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Heard](https://heard.dev), [precios](https://heard.dev/pricing), [descarga](https://heard.dev/download) y [compatibilidad](https://heard.dev/compatibility), leídos el 25 de diciembre de 2026.',
          '[Política de privacidad](https://heard.dev/privacy), actualizada el 11 de diciembre de 2026, [página de seguridad](https://heard.dev/security) y [condiciones](https://heard.dev/terms).',
          '[README](https://github.com/heardlabs/heard#readme), [versiones](https://github.com/heardlabs/heard/releases/latest) (2.0.16) y [commits](https://github.com/heardlabs/heard/commits/main).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[openai-edge-tts](/es/power-local-llm/openai-edge-tts-review) — servidor de voz local con API estilo OpenAI.',
          '[mlx-audio](/es/power-local-llm/mlx-audio-review) — modelos de voz en Apple Silicon.',
          '[LocalText2Voice](/es/power-local-llm/localtext2voice-review) — texto a voz local en Windows y Linux.',
          '[Directorio de software de IA local](/es/directory) — más herramientas de IA local.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Heard: de graça só compilando você mesmo o código',
    seoTitle: 'Heard: de graça só compilando a partir do código',
    intro: '[Heard](https://heard.dev), agora apresentado como Parrot by Heard, é um app para Mac da Heard Labs que diz em voz alta o que o Claude Code ou o Codex acabou de fazer. O download para Mac é uma versão fechada com período de teste; o motor gratuito e de código aberto é compilado a partir do [repositório](https://github.com/heardlabs/heard). A versão mais recente do app, 2.0.16, é de 8 de novembro de 2026. Esta análise se baseia no site, nas políticas e no repositório, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Heard.',
    metaDescription: 'Heard: avisos falados para Claude Code e Codex no Mac. O app fica mudo após o teste; de graça, só compilando você mesmo o motor de código aberto.',
    twitterDescription: 'O Heard lê em voz alta o andamento do seu agente de código. O que é grátis, o que é pago, o que pode sair do Mac e qual ajuste conferir.',
    audience: 'Usuários de Mac com Claude Code ou Codex que querem avisos falados e precisam saber o que é grátis, o que é pago e o que sai do computador.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'heard análise',
    targetKeywords: [
      'heard análise',
      'heard dev app',
      'parrot by heard',
      'claude code texto para voz',
      'notificação por voz codex',
      'voz kokoro agente de código',
      'heard labs',
    ],
    current_models_mentioned: [
      'Kokoro',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**O Heard fala um resumo curto quando o Claude Code ou o Codex termina, falha ou precisa da sua aprovação.** **O porém: segundo o README, o app baixado fica mudo quando o teste de 14 dias acaba sem plano pago, e o caminho gratuito é compilar o motor a partir do código.**',
    quickAnswerTop: {
      pt: {
        question: 'O Heard é gratuito?',
        answer: 'Em parte. O motor sob licença Apache 2.0 é gratuito se você compilar. O app para Mac começa com 14 dias de teste do Power; o Power é listado a US$ 24 por mês no plano anual ou US$ 30 no mensal.',
        bullets: [
          'Segundo o fabricante, o teste não pede cartão.',
          'O motor pode falar com a voz Kokoro no seu Mac.',
          'O app exige macOS 14 ou posterior em Apple Silicon.',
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
        label: 'Antes de instalar o Heard',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Heard?',
        anchor: 'what-is-heard',
      },
      {
        label: 'Download e instalação',
        anchor: 'get-it',
      },
      {
        label: 'Recursos declarados pelo projeto',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Limites e o que não verificamos',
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
            text: 'O Heard é uma camada de voz para agentes de código no Mac: diz o que mudou, o que falhou e o que precisa de decisão.',
          },
          {
            type: 'plain-terms',
            text: 'Você pode sair da frente da tela e ainda ouvir quando o agente terminou ou travou.',
          },
        ],
        items: [
          'Manutenção: o app 2.0.16 é de 8 de novembro de 2026; a última correção de código do motor é de 24 de novembro de 2026.',
          'Dois produtos: um app fechado para Mac e um motor aberto com menos recursos.',
          'Fabricante: SNACKAI Inc., que opera como Heard, na região da baía de São Francisco.',
          'Voz local: Kokoro, cerca de 350 MB, baixada uma vez; a página de preços também cita vozes no aparelho para o Power.',
          'Confira: um compartilhamento de dados ligado por padrão em muitos países.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado no site, nas políticas e no repositório do fabricante. A PromptQuorum não instalou nem testou o Heard; a qualidade dos avisos não é avaliada.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Heard',
        content: '**Verifique duas coisas antes de instalar: se quer o app pago ou compilar, e o que o ajuste de compartilhamento envia.**',
        items: [
          'Compartilhamento: a [página de segurança](https://heard.dev/security) diz que «Help improve Heard» vem ligado, exceto na UE, no EEE, no Reino Unido e na Suíça, e desligado em contas empresariais e de equipe. Desligue em Settings, General.',
          'Recurso à nuvem no motor: segundo o [README](https://github.com/heardlabs/heard#readme), se o comando claude estiver instalado, o motor pode enviar atividade do agente à Anthropic com o seu login do Claude; um [pedido aberto](https://github.com/heardlabs/heard/issues/69) solicita um ajuste para desativar isso.',
          'Quarentena: a linha de instalação do README para colar numa ferramenta de IA remove a marca de quarentena do macOS no app. Pelo DMG ou Homebrew você não executa esse comando.',
          'Problema conhecido, relatado por usuário: uma [issue aberta](https://github.com/heardlabs/heard/issues/81) diz que quem usa a própria chave da OpenAI perderia a reescrita com persona quando o modelo chamado for desligado em 14 de janeiro de 2027.',
          'Alternativas: se você só precisa transformar texto em voz, [openai-edge-tts](/pt/power-local-llm/openai-edge-tts-review), [mlx-audio](/pt/power-local-llm/mlx-audio-review) ou [LocalText2Voice](/pt/power-local-llm/localtext2voice-review) fazem isso sem acompanhar agentes de código.',
        ],
        note: 'Issues são relatos de usuários, não defeitos confirmados.',
      },
      overview: {
        id: 'what-is-heard',
        title: 'O que é o Heard?',
        content: [
          '**O Heard acompanha suas sessões de agentes e lê avisos curtos em vez da resposta inteira.** Segundo o README, Claude Code e Codex são ligados por hooks, e agentes na nuvem como Devin ou Manus reportam por um servidor MCP remoto.',
          'O app para Mac, refeito como Heard 2.0, acrescenta vozes na nuvem, apertar para falar e o assistente de voz Parrot. A [página de compatibilidade](https://heard.dev/compatibility) informa que Cursor, Gemini CLI e outros agentes locais só mostram sessões e aprovações, sem narração.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Download e instalação',
        content: [
          '**Há duas formas de obter o Heard: um download para Mac com teste ou uma compilação gratuita no terminal.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Mac',
            'Como obter': '[Heard.dmg](https://heard.dev/download) ou Homebrew; macOS 14 ou posterior, Apple Silicon',
          },
          {
            Opção: 'Engine',
            'Como obter': 'Clonar o repositório e instalar com pip no terminal',
          },
          {
            Opção: 'Preço',
            'Como obter': 'Compilação grátis; Power US$ 24 por mês no anual, US$ 30 no mensal',
          },
          {
            Opção: 'Site',
            'Como obter': '[heard.dev](https://heard.dev)',
          },
          {
            Opção: 'Política de privacidade',
            'Como obter': '[heard.dev/privacy](https://heard.dev/privacy)',
          },
          {
            Opção: 'Termos',
            'Como obter': '[heard.dev/terms](https://heard.dev/terms)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[heardlabs/heard](https://github.com/heardlabs/heard), Apache 2.0',
          },
        ],
        note: 'Os preços no Brasil podem variar bastante devido a impostos de importação. São preços de tabela em dólar, sem impostos segundo os termos. O DMG tem cerca de 56 MB; a voz local Kokoro, cerca de 350 MB, é baixada à parte. O repositório também descreve um uso experimental do motor no Windows, sem interface.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos declarados pelo projeto',
        content: [
          '**São descrições do fabricante; nenhuma foi testada aqui.**',
        ],
        items: [
          '**Resultados falados:** perguntas, pedidos de aprovação, resultados e falhas.',
          '**Várias sessões:** a rotina é agrupada e cada aviso cita o projeto.',
          '**Modos (motor):** Co-pilot, Companion e Focus; o Focus só fala quando precisam de você.',
          '**Vozes:** Kokoro local, ou sua chave da ElevenLabs ou Speechify.',
          '**Entrada por voz (Power):** segure a tecla Command direita para falar com o Parrot ou com uma sessão.',
          '**Qualquer comando (motor):** `heard run` envolve outras ferramentas de linha de comando, com resultados mais toscos.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**O caminho documentado para manter a síntese no Mac é a compilação própria com voz local, e ainda assim há duas saídas para a rede.** O README cita o recurso ao claude e a telemetria de uso, ligada por padrão e desativável com product_analytics: false no arquivo de configuração.',
          'A [política de privacidade](https://heard.dev/privacy), atualizada em 11 de dezembro de 2026, diz que nos recursos hospedados trechos passam pelos servidores do Heard até provedores como ElevenLabs ou Anthropic, sem retenção do texto nem do áudio. Relatórios de agentes na nuvem ficam guardados por 7 dias.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do fabricante. A PromptQuorum não auditou o código nem inspecionou o tráfego. O app para Mac é fechado e não pode ser conferido pelo repositório.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Limites e o que não verificamos',
        items: [
          '**Qualidade da voz e dos resumos.** Não testamos.',
          '**Uso totalmente local.** O próprio pedido aberto do projeto diz que o motor ainda não pode ser chamado de totalmente local.',
          '**Macs Intel, Windows e Android.** O app para Mac não os suporta; no Windows há apenas o motor experimental.',
          '**Programas de terminal em tela cheia.** Segundo o README, `heard run` pode ter pouco o que narrar.',
          '**Código do app.** A licença do repositório vale para o motor, não para o app.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Aplicativo',
          'Plataformas',
          'Preço / licença',
          'Principal diferença',
        ],
        rows: [
          {
            Aplicativo: '[openai-edge-tts](/pt/power-local-llm/openai-edge-tts-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / GPL-3.0',
            'Principal diferença': 'Servidor local com API de voz no estilo OpenAI, usando as vozes on-line da Microsoft',
          },
          {
            Aplicativo: '[mlx-audio](/pt/power-local-llm/mlx-audio-review)',
            Plataformas: 'Mac com Apple Silicon',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Biblioteca para rodar modelos de voz no Mac',
          },
          {
            Aplicativo: '[LocalText2Voice](/pt/power-local-llm/localtext2voice-review)',
            Plataformas: 'Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'App de desktop que transforma texto em arquivos de áudio',
          },
        ],
        note: 'Nenhuma acompanha agentes de código; substituem apenas a parte de voz. Confira licença e preço em cada projeto.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Heard deixa meu agente de código mais lento?',
            a: 'O fabricante diz que não: os hooks entregam o evento e retornam na hora; a fala toca à parte.',
          },
          {
            q: 'Posso usar meu próprio provedor de voz?',
            a: 'Sim, no motor: chaves da ElevenLabs ou Speechify, e o texto falado é enviado a esse provedor.',
          },
          {
            q: 'O Heard fica escutando o tempo todo?',
            a: 'O README descreve apertar para falar no app e diz que o motor aberto só fala e não escuta.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'Vale olhar o Heard se você usa Claude Code ou Codex num Mac com Apple Silicon e quer ouvir quando precisam de você. Decida antes entre pagar o app fechado ou compilar o motor e revise o compartilhamento e a telemetria. Não é a escolha para quem precisa de um app totalmente off-line sem terminal.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Heard](https://heard.dev), [preços](https://heard.dev/pricing), [download](https://heard.dev/download) e [compatibilidade](https://heard.dev/compatibility), lidos em 25 de dezembro de 2026.',
          '[Política de privacidade](https://heard.dev/privacy), de 11 de dezembro de 2026, [página de segurança](https://heard.dev/security) e [termos](https://heard.dev/terms).',
          '[README](https://github.com/heardlabs/heard#readme), [versões](https://github.com/heardlabs/heard/releases/latest) (2.0.16) e [commits](https://github.com/heardlabs/heard/commits/main).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[openai-edge-tts](/pt/power-local-llm/openai-edge-tts-review) — servidor de voz local com API no estilo OpenAI.',
          '[mlx-audio](/pt/power-local-llm/mlx-audio-review) — modelos de voz em Apple Silicon.',
          '[LocalText2Voice](/pt/power-local-llm/localtext2voice-review) — texto para voz local no Windows e no Linux.',
          '[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Heardレビュー：無料で使うには自分でビルド',
    seoTitle: 'Heardレビュー：無料で使うには自分でビルドが必要',
    intro: '[Heard](https://heard.dev)（現在はParrot by Heardとして案内）は、Claude CodeやCodexの作業状況を声で伝えるHeard LabsのMacアプリです。配布されているMac版は試用期間付きの非公開ビルドで、無料のオープンソースエンジンは[リポジトリ](https://github.com/heardlabs/heard)からビルドします。アプリの最新版2.0.16は2026年11月8日公開です。本記事は2026年12月25日に公式サイト・各種ポリシー・リポジトリを読んで作成しました。PromptQuorumはHeardのインストールも動作確認もしていません。',
    metaDescription: 'Claude CodeとCodexの状況を読み上げるMacアプリHeard。試用後は有料プランがないと無音に。無料で使うにはエンジンを自分でビルドします。',
    twitterDescription: 'Heardはコーディングエージェントの進捗を読み上げます。無料の範囲、有料の内容、Macの外に出るデータ、確認すべき設定をまとめました。',
    audience: 'Claude CodeやCodexを使うMacユーザーで、音声通知がほしく、無料と有料の境目や送信されるデータを知りたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Heard レビュー',
    targetKeywords: [
      'Heard レビュー',
      'heard dev アプリ',
      'parrot by heard',
      'Claude Code 読み上げ',
      'Codex 音声通知',
      'Kokoro 音声 エージェント',
      'heard labs',
    ],
    current_models_mentioned: [
      'Kokoro',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Heardは、Claude CodeやCodexが完了・失敗・承認待ちになると短い要約を声で伝えます。** **注意点は、READMEによると、14日間の試用後に有料プランがないとアプリは無音になり、無料で使うにはソースからエンジンをビルドする必要があることです。**',
    quickAnswerTop: {
      ja: {
        question: 'Heardは無料ですか？',
        answer: '一部は無料です。Apache 2.0のエンジンは、ソースから自分でビルドすれば無料です。Mac版アプリは14日間のPower試用で始まり、Powerは年払いで月24ドル、月払いで30ドルと表示されています。',
        bullets: [
          '開発元によると試用にカードは不要です。',
          'エンジンはMac上のKokoro音声で読み上げできます。',
          'アプリはApple SiliconのmacOS 14以降が必要です。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'クイック回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Heardをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Heardとは？',
        anchor: 'what-is-heard',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'プロジェクトが示す機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '制約と未確認の点',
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
            text: 'Heardは、Mac上のコーディングエージェント向け音声レイヤーで、何が変わり、何が失敗し、どこで判断が必要かを声で伝えます。',
          },
          {
            type: 'plain-terms',
            text: '画面の前を離れても、エージェントが終わったのか止まっているのかが耳でわかります。',
          },
        ],
        items: [
          '保守状況：アプリ2.0.16は2026年11月8日公開、エンジンの直近のコード修正は2026年11月24日。',
          '製品は2つ：非公開のMacアプリと、機能が少ないオープンソースエンジン。',
          '開発元：Heardの名称で事業を行うSNACKAI Inc.（サンフランシスコ・ベイエリア）。',
          'ローカル音声：Kokoro（約350MB、初回のみ）。料金ページはPowerにも端末内音声を挙げています。',
          '要確認：多くの国で初期状態がオンのデータ共有設定。',
        ],
        callouts: [
          {
            type: 'note',
            text: '開発元のサイト・ポリシー・リポジトリに基づきます。PromptQuorumはインストールも動作確認もしていないため、読み上げの品質は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Heardをインストールする前に',
        content: '**インストール前に2点を確認してください。有料アプリか自前ビルドか、そして共有設定が何を送るかです。**',
        items: [
          'データ共有：[セキュリティページ](https://heard.dev/security)によると、Help improve HeardはEU・EEA・英国・スイス以外では初期状態でオン、法人・チームアカウントではオフです。Settings→Generalで無効にできます。',
          'エンジンのクラウド経路：[README](https://github.com/heardlabs/heard#readme)によると、claudeコマンドが入っている場合、エンジンは自分のClaudeログインでAnthropicに作業内容を送ることがあります。無効化設定を求める[要望](https://github.com/heardlabs/heard/issues/69)が未解決です。',
          '隔離属性：READMEにあるAIツールへ貼り付けるインストール用の指示は、アプリのmacOS隔離属性を削除します。DMGやHomebrewなら、このコマンドを実行せずに済みます。',
          '利用者報告の既知の問題：[未解決のIssue](https://github.com/heardlabs/heard/issues/81)は、自分のOpenAIキーを使う人は、呼び出し先モデルが2027年1月14日に停止すると口調の書き換えが使えなくなるとしています。',
          '代替：テキストの読み上げだけが目的なら、[openai-edge-tts](/ja/power-local-llm/openai-edge-tts-review)、[mlx-audio](/ja/power-local-llm/mlx-audio-review)、[LocalText2Voice](/ja/power-local-llm/localtext2voice-review)があります（エージェントは追跡しません）。',
        ],
        note: 'Issueは利用者の報告であり、確認済みの不具合ではありません。',
      },
      overview: {
        id: 'what-is-heard',
        title: 'Heardとは？',
        content: [
          '**Heardはエージェントのセッションを追い、返答全文ではなく短い知らせを読み上げます。** READMEによると、Claude CodeとCodexはフックで接続し、DevinやManusなどのクラウドエージェントはリモートMCPサーバー経由で報告します。',
          'Heard 2.0として作り直されたMacアプリには、クラウド音声、プッシュトゥトーク、音声アシスタントParrotがあります。[互換性ページ](https://heard.dev/compatibility)によると、CursorやGemini CLIなど一部のローカルエージェントはセッションと承認の表示のみで、読み上げはしません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**入手方法は2つです。試用付きのMac版ダウンロードか、ターミナルでの無料ビルドです。**',
        ],
        columns: [
          '項目',
          '入手先・内容',
        ],
        rows: [
          {
            '項目': 'Mac',
            '入手先・内容': '[Heard.dmg](https://heard.dev/download) またはHomebrew（macOS 14以降、Apple Silicon）',
          },
          {
            '項目': 'Engine',
            '入手先・内容': 'リポジトリをクローンし、ターミナルでpipインストール',
          },
          {
            '項目': '価格',
            '入手先・内容': '自前ビルドは無料。Powerは年払いで月24ドル、月払いで30ドル',
          },
          {
            '項目': '公式サイト',
            '入手先・内容': '[heard.dev](https://heard.dev)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手先・内容': '[heard.dev/privacy](https://heard.dev/privacy)',
          },
          {
            '項目': '利用規約',
            '入手先・内容': '[heard.dev/terms](https://heard.dev/terms)',
          },
          {
            '項目': 'ソースコード',
            '入手先・内容': '[heardlabs/heard](https://github.com/heardlabs/heard), Apache 2.0',
          },
        ],
        note: '価格は米ドル表記です。日本での価格は地域や販売店によって異なります。利用規約によると税は別です。DMGは約56MBで、ローカル音声のKokoro（約350MB）は別途ダウンロードします。リポジトリには、画面なしでWindowsでエンジンを動かす実験的な方法も記載されています。',
      },
      features: {
        id: 'key-features',
        title: 'プロジェクトが示す機能',
        content: [
          '**以下は開発元の説明で、当サイトでは検証していません。**',
        ],
        items: [
          '**結果の読み上げ：**質問、承認依頼、結果、失敗。',
          '**複数セッション：**定型作業はまとめ、各通知にプロジェクト名を付けます。',
          '**モード（エンジン）：**Co-pilot、Companion、Focus。Focusは対応が必要な時だけ話します。',
          '**音声：**ローカルのKokoro、または自分のElevenLabs・Speechifyキー。',
          '**音声入力（Power）：**右Commandキーを押しながらParrotやセッションに話しかけます。',
          '**任意のコマンド（エンジン）：**`heard run`で他のCLIツールも包めますが、精度は粗くなります。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**音声合成をMac内にとどめる方法として文書化されているのはローカル音声の自前ビルドで、それでも外部への経路が2つあります。** READMEが挙げるのはclaudeへのフォールバックと利用分析です。分析は初期状態でオンで、設定ファイルのproduct_analytics: falseで無効にできます。',
          '2026年12月11日更新の[プライバシーポリシー](https://heard.dev/privacy)によると、ホスト型機能では抜粋テキストがHeardのサーバーを経由してElevenLabsやAnthropicなどに送られ、本文と音声は保持されません。クラウドエージェントの報告は7日間保存されます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは開発元の説明です。PromptQuorumはコードの監査も通信の調査もしていません。Macアプリは非公開ソースのため、リポジトリからは確認できません。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '制約と未確認の点',
        items: [
          '**音声と要約の品質。**当サイトでは未検証です。',
          '**完全ローカル運用。**プロジェクト自身の未解決の要望は、エンジンはまだ完全ローカルとは言えないとしています。',
          '**Intel Mac・Windows・Android。**Macアプリは非対応で、Windowsには実験的なエンジンしかありません。',
          '**全画面型のターミナルツール。**READMEによると、`heard run`では読み上げる内容がほとんど得られない場合があります。',
          '**アプリのコード。**リポジトリのライセンスはエンジンが対象で、Macアプリは対象外です。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[openai-edge-tts](/ja/power-local-llm/openai-edge-tts-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／GPL-3.0',
            '主な違い': 'OpenAI形式の音声APIを持つローカルサーバー（Microsoftのオンライン音声を使用）',
          },
          {
            'アプリ': '[mlx-audio](/ja/power-local-llm/mlx-audio-review)',
            '対応環境': 'Apple Silicon搭載Mac',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'Mac上で音声モデルを動かすライブラリ',
          },
          {
            'アプリ': '[LocalText2Voice](/ja/power-local-llm/localtext2voice-review)',
            '対応環境': 'Windows、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'テキストを音声ファイルに変換するデスクトップアプリ',
          },
        ],
        note: 'いずれもコーディングエージェントは追跡せず、音声部分の代替にとどまります。ライセンスと価格は各プロジェクトで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Heardはエージェントの動作を遅くしますか？',
            a: '開発元によると遅くなりません。フックはイベントを渡してすぐ戻り、読み上げは別に行われます。',
          },
          {
            q: '自分の音声サービスを使えますか？',
            a: 'エンジンではElevenLabsやSpeechifyのキーを使えます。その場合、読み上げる文章はその事業者に送られます。',
          },
          {
            q: 'Heardは常に音を聞いていますか？',
            a: 'READMEではアプリはプッシュトゥトーク方式で、オープンソースエンジンは話すだけで聞き取りはしないとされています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Apple SiliconのMacでClaude CodeやCodexを使い、呼ばれた時を耳で知りたい人には試す価値があります。先に、非公開アプリに支払うかエンジンをビルドするかを決め、共有と分析の設定を確認してください。ターミナルなしで完全オフラインに使いたい人には向きません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Heard公式サイト](https://heard.dev)、[料金](https://heard.dev/pricing)、[ダウンロード](https://heard.dev/download)、[互換性](https://heard.dev/compatibility)（2026年12月25日閲覧）。',
          '[プライバシーポリシー](https://heard.dev/privacy)（2026年12月11日更新）、[セキュリティページ](https://heard.dev/security)、[利用規約](https://heard.dev/terms)。',
          '[README](https://github.com/heardlabs/heard#readme)、[リリース](https://github.com/heardlabs/heard/releases/latest)（2.0.16）、[コミット履歴](https://github.com/heardlabs/heard/commits/main)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[openai-edge-tts](/ja/power-local-llm/openai-edge-tts-review)：OpenAI形式のAPIを持つローカル音声サーバー。',
          '[mlx-audio](/ja/power-local-llm/mlx-audio-review)：Apple Siliconで動く音声モデル。',
          '[LocalText2Voice](/ja/power-local-llm/localtext2voice-review)：WindowsとLinux向けのローカル読み上げ。',
          '[ローカルAIソフトウェア一覧](/ja/directory)：ほかのローカルAIツール。',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Heard评测：想免费用，需自行编译源码',
    seoTitle: 'Heard评测：想免费使用，需要自己从源码编译安装',
    intro: '[Heard](https://heard.dev)（现以Parrot by Heard名义推介）是Heard Labs推出的Mac应用，会把Claude Code或Codex刚完成的事情读出来。可下载的Mac版是带试用期的闭源版本；免费开源的引擎需从[代码仓库](https://github.com/heardlabs/heard)编译。应用最新版本2.0.16发布于2026年11月8日。本文依据2026年12月25日读取的官网、政策与仓库撰写；PromptQuorum未安装或测试过Heard。',
    metaDescription: 'Heard评测：在Mac上语音播报Claude Code与Codex进度。试用结束后若不订阅，应用会静默；想免费用，需要自行编译开源引擎才行。',
    twitterDescription: 'Heard把编程代理的进度读给你听。哪些免费、哪些收费、哪些数据会离开Mac，以及安装后应检查的设置。',
    audience: '使用Claude Code或Codex的Mac用户，希望获得语音提醒，并想了解免费与收费的界限和数据去向。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Heard评测',
    targetKeywords: [
      'Heard评测',
      'heard dev应用',
      'parrot by heard',
      'Claude Code语音播报',
      'Codex语音通知',
      'Kokoro语音编程代理',
      'heard labs',
    ],
    current_models_mentioned: [
      'Kokoro',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**当Claude Code或Codex完成、失败或需要你批准时，Heard会说一段简短摘要。** **需要注意：按README说明，14天试用结束后若不订阅，应用会保持静默；免费途径是从源码编译引擎。**',
    quickAnswerTop: {
      zh: {
        question: 'Heard免费吗？',
        answer: '部分免费。Apache 2.0许可的引擎自行编译可免费使用。Mac应用从14天Power试用开始；Power标价为按年付费每月24美元，按月付费每月30美元。',
        bullets: [
          '开发商称试用无需绑定银行卡。',
          '引擎可用Mac本地的Kokoro语音播报。',
          '应用要求Apple Silicon上的macOS 14或更高版本。',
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
        label: '安装Heard之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Heard是什么？',
        anchor: 'what-is-heard',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '项目声明的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '限制与未核实事项',
        anchor: 'who-should-not-use',
      },
      {
        label: '同类工具与替代选择',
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
            text: 'Heard是Mac上面向编程代理的语音层，会说出改了什么、哪里失败、哪里需要你拿主意。',
          },
          {
            type: 'plain-terms',
            text: '离开屏幕也能听到代理是做完了还是卡住了。',
          },
        ],
        items: [
          '维护情况：应用2.0.16发布于2026年11月8日；引擎最近一次代码修复为2026年11月24日。',
          '两个产品：闭源的Mac应用，以及功能较少的开源引擎。',
          '开发方：以Heard名义经营的SNACKAI Inc.，位于旧金山湾区。',
          '本地语音：Kokoro，约350MB，一次性下载；价格页也为Power列出了设备端语音。',
          '请检查：许多国家默认开启的数据共享选项。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据开发方官网、政策与仓库。PromptQuorum未安装或测试Heard，播报质量未作评价。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装Heard之前',
        content: '**安装前先确认两件事：用付费应用还是自行编译，以及共享设置会发送什么。**',
        items: [
          '数据共享：[安全页面](https://heard.dev/security)称，除欧盟、欧洲经济区、英国和瑞士外，Help improve Heard默认开启；企业和团队账户默认关闭。可在Settings、General中关闭。',
          '引擎的云端回退：按[README](https://github.com/heardlabs/heard#readme)，如果装有claude命令，引擎可能用你的Claude登录把代理活动发给Anthropic；一条[未解决的请求](https://github.com/heardlabs/heard/issues/69)希望增加关闭开关。',
          '隔离标记：README中供粘贴给AI工具的安装指令会移除应用的macOS隔离标记。改用DMG或Homebrew就无需执行该命令。',
          '用户报告的已知问题：一条[未关闭的Issue](https://github.com/heardlabs/heard/issues/81)称，使用自己OpenAI密钥的用户，在所调用模型于2027年1月14日停用后会失去人设改写。',
          '替代方案：如果只需要文字转语音，可看[openai-edge-tts](/zh/power-local-llm/openai-edge-tts-review)、[mlx-audio](/zh/power-local-llm/mlx-audio-review)或[LocalText2Voice](/zh/power-local-llm/localtext2voice-review)，它们不跟踪编程代理。',
        ],
        note: 'Issue是用户的描述，并非已确认的缺陷。',
      },
      overview: {
        id: 'what-is-heard',
        title: 'Heard是什么？',
        content: [
          '**Heard跟踪编程代理会话，播报简短消息而不是整段回复。** README称Claude Code和Codex通过钩子接入，Devin、Manus等云端代理通过远程MCP服务器汇报。',
          '以Heard 2.0重写的Mac应用增加了云端语音、按键说话和语音助手Parrot。[兼容性页面](https://heard.dev/compatibility)说明，Cursor、Gemini CLI等本地代理只显示会话与审批，不做播报。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**获取方式有两种：带试用期的Mac下载版，或在终端免费自行编译。**',
        ],
        columns: [
          '项目',
          '获取方式或说明',
        ],
        rows: [
          {
            '项目': 'Mac',
            '获取方式或说明': '[Heard.dmg](https://heard.dev/download)或Homebrew；macOS 14及以上，Apple Silicon',
          },
          {
            '项目': 'Engine',
            '获取方式或说明': '克隆仓库后在终端用pip安装',
          },
          {
            '项目': '价格',
            '获取方式或说明': '自行编译免费；Power按年付每月24美元，按月付30美元',
          },
          {
            '项目': '官方网站',
            '获取方式或说明': '[heard.dev](https://heard.dev)',
          },
          {
            '项目': '隐私政策',
            '获取方式或说明': '[heard.dev/privacy](https://heard.dev/privacy)',
          },
          {
            '项目': '服务条款',
            '获取方式或说明': '[heard.dev/terms](https://heard.dev/terms)',
          },
          {
            '项目': '源代码',
            '获取方式或说明': '[heardlabs/heard](https://github.com/heardlabs/heard), Apache 2.0',
          },
        ],
        note: '价格为开发商的美元标价，条款注明不含税。DMG约56MB；本地语音Kokoro约350MB，另行下载。仓库还记载了引擎在Windows上无界面运行的实验性方式。',
      },
      features: {
        id: 'key-features',
        title: '项目声明的功能',
        content: [
          '**以下为开发方描述，本站未做验证。**',
        ],
        items: [
          '**结果播报：**提问、审批请求、结果和失败。',
          '**多会话：**常规操作合并播报，每条注明项目名。',
          '**模式（引擎）：**Co-pilot、Companion和Focus，Focus仅在需要你时出声。',
          '**语音：**本地Kokoro，或自备ElevenLabs、Speechify密钥。',
          '**语音输入（Power）：**按住右Command键与Parrot或某个会话对话。',
          '**任意命令（引擎）：**用`heard run`包装其他命令行工具，效果较粗糙。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**文档给出的让语音合成留在Mac上的办法是使用本地语音的自编译版，即便如此仍有两条外发途径。** README列出claude回退和使用分析；分析默认开启，可在配置文件中设product_analytics: false关闭。',
          '2026年12月11日更新的[隐私政策](https://heard.dev/privacy)称，使用托管功能时，文本片段经Heard服务器发给ElevenLabs、Anthropic等服务商，播报文本和音频不保留。云端代理的汇报保存7天。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为开发方的说法。PromptQuorum未审计代码，也未检查网络流量。Mac应用为闭源，无法通过仓库核查。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '限制与未核实事项',
        items: [
          '**语音与摘要质量。**本站未测试。',
          '**完全本地运行。**项目自身一条未解决的请求表示，引擎目前还不能称为完全本地。',
          '**Intel Mac、Windows与Android。**Mac应用不支持；Windows仅有实验性引擎。',
          '**全屏终端工具。**README称`heard run`可能读不到多少内容。',
          '**应用代码。**仓库许可证覆盖引擎，不包括Mac应用。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类工具与替代选择',
        columns: [
          '应用',
          '平台',
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[openai-edge-tts](/zh/power-local-llm/openai-edge-tts-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费／GPL-3.0',
            '主要区别': '提供OpenAI式语音API的本地服务器，使用微软在线语音',
          },
          {
            '应用': '[mlx-audio](/zh/power-local-llm/mlx-audio-review)',
            '平台': 'Apple Silicon Mac',
            '价格／许可证': '免费／MIT',
            '主要区别': '在Mac上运行语音模型的库',
          },
          {
            '应用': '[LocalText2Voice](/zh/power-local-llm/localtext2voice-review)',
            '平台': 'Windows、Linux',
            '价格／许可证': '免费／MIT',
            '主要区别': '把文字转为音频文件的桌面应用',
          },
        ],
        note: '它们都不跟踪编程代理，只能替代语音部分。许可证和价格请以各项目为准。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Heard会拖慢编程代理吗？',
            a: '开发商称不会：钩子交出事件后立即返回，语音另行播放。',
          },
          {
            q: '可以用自己的语音服务吗？',
            a: '引擎支持ElevenLabs或Speechify密钥，此时播报文本会发送给该服务商。',
          },
          {
            q: 'Heard会一直监听吗？',
            a: 'README描述应用采用按键说话，并称开源引擎只说不听。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你在Apple Silicon Mac上使用Claude Code或Codex，并想听到何时需要你出面，Heard值得一看。请先决定是为闭源应用付费还是自行编译引擎，并检查共享与分析设置。需要免终端且完全离线应用的人不适合选它。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Heard官网](https://heard.dev)、[价格](https://heard.dev/pricing)、[下载](https://heard.dev/download)与[兼容性](https://heard.dev/compatibility)，2026年12月25日读取。',
          '[隐私政策](https://heard.dev/privacy)（2026年12月11日更新）、[安全页面](https://heard.dev/security)与[服务条款](https://heard.dev/terms)。',
          '[README](https://github.com/heardlabs/heard#readme)、[发布页](https://github.com/heardlabs/heard/releases/latest)（2.0.16）与[提交记录](https://github.com/heardlabs/heard/commits/main)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[openai-edge-tts](/zh/power-local-llm/openai-edge-tts-review)：提供OpenAI式API的本地语音服务器。',
          '[mlx-audio](/zh/power-local-llm/mlx-audio-review)：Apple Silicon上的语音模型。',
          '[LocalText2Voice](/zh/power-local-llm/localtext2voice-review)：Windows与Linux上的本地文字转语音。',
          '[本地AI软件目录](/zh/directory)：更多本地AI工具。',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'مراجعة Heard: النسخة المجانية تعني بناءه من الشيفرة',
    seoTitle: 'مراجعة Heard: النسخة المجانية تعني بناءه من الشيفرة',
    intro: '[Heard](https://heard.dev)، الذي يُقدَّم الآن باسم Parrot by Heard، تطبيق لنظام Mac من Heard Labs ينطق بما أنجزه Claude Code أو Codex للتو. النسخة القابلة للتنزيل إصدار مغلق المصدر مع فترة تجريبية، أما المحرك المجاني المفتوح المصدر فيُبنى من [مستودعه](https://github.com/heardlabs/heard). أحدث إصدار للتطبيق 2.0.16 بتاريخ 8 نوفمبر 2026. تستند هذه المراجعة إلى الموقع والسياسات والمستودع كما قُرئت في 25 ديسمبر 2026، ولم تثبّت PromptQuorum تطبيق Heard ولم تختبره.',
    metaDescription: 'مراجعة Heard: تنبيهات منطوقة لـ Claude Code وCodex على Mac. يصمت التطبيق بعد التجربة دون اشتراك، والمجاني يعني بناء المحرك المفتوح بنفسك.',
    twitterDescription: 'يقرأ Heard تقدّم وكيل البرمجة بصوت عالٍ. ما المجاني وما المدفوع وما الذي قد يغادر جهازك وأي إعداد تتحقق منه.',
    audience: 'مستخدمو Mac الذين يعملون مع Claude Code أو Codex ويريدون تنبيهات صوتية ومعرفة المجاني والمدفوع وما يغادر الجهاز.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Heard',
    targetKeywords: [
      'مراجعة Heard',
      'تطبيق heard dev',
      'parrot by heard',
      'تحويل النص إلى كلام Claude Code',
      'إشعارات صوتية Codex',
      'صوت Kokoro لوكلاء البرمجة',
      'heard labs',
    ],
    current_models_mentioned: [
      'Kokoro',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**ينطق Heard بملخص قصير حين ينتهي Claude Code أو Codex أو يفشل أو يحتاج موافقتك.** **التنبيه المهم: وفق ملف README يصمت التطبيق بعد تجربة 14 يومًا إن لم تشترك، والطريق المجاني هو بناء المحرك من الشيفرة المصدرية.**',
    quickAnswerTop: {
      ar: {
        question: 'هل Heard مجاني؟',
        answer: 'جزئيًا. المحرك المرخص بموجب Apache 2.0 مجاني إن بنيته بنفسك. يبدأ تطبيق Mac بتجربة Power لمدة 14 يومًا، وسعر Power المعلن 24 دولارًا شهريًا بالدفع السنوي أو 30 دولارًا بالدفع الشهري.',
        bullets: [
          'لا تتطلب التجربة بطاقة، وفق المطوّر.',
          'يستطيع المحرك النطق بصوت Kokoro على جهازك.',
          'يتطلب التطبيق macOS 14 أو أحدث على Apple Silicon.',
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
        label: 'قبل تثبيت Heard',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Heard؟',
        anchor: 'what-is-heard',
      },
      {
        label: 'التنزيل والتثبيت',
        anchor: 'get-it',
      },
      {
        label: 'الميزات كما يذكرها المشروع',
        anchor: 'key-features',
      },
      {
        label: 'مسار البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'الحدود وما لم نتحقق منه',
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
            text: 'Heard طبقة صوتية لوكلاء البرمجة على Mac: تخبرك بما تغيّر وما فشل وما يحتاج قرارًا.',
          },
          {
            type: 'plain-terms',
            text: 'يمكنك الابتعاد عن الشاشة ومع ذلك تسمع متى انتهى الوكيل أو تعثّر.',
          },
        ],
        items: [
          'الصيانة: إصدار التطبيق 2.0.16 بتاريخ 8 نوفمبر 2026، وآخر إصلاح برمجي للمحرك في 24 نوفمبر 2026.',
          'منتجان: تطبيق Mac مغلق ومحرك مفتوح المصدر بميزات أقل.',
          'المطوّر: SNACKAI Inc. التي تعمل باسم Heard في منطقة خليج سان فرانسيسكو.',
          'الصوت المحلي: Kokoro بنحو 350 ميجابايت يُنزَّل مرة واحدة، وتذكر صفحة الأسعار أصواتًا على الجهاز لخطة Power أيضًا.',
          'تحقّق من: خيار مشاركة بيانات مفعّل افتراضيًا في دول كثيرة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى موقع المطوّر وسياساته ومستودعه. لم تثبّت PromptQuorum التطبيق ولم تختبره، ولذلك لم تُقيَّم جودة النطق.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Heard',
        content: '**تحقّق من أمرين قبل التثبيت: التطبيق المدفوع أم البناء الذاتي، وما الذي يرسله إعداد المشاركة.**',
        items: [
          'المشاركة: تقول [صفحة الأمان](https://heard.dev/security) إن خيار Help improve Heard مفعّل افتراضيًا ما عدا في الاتحاد الأوروبي والمنطقة الاقتصادية الأوروبية والمملكة المتحدة وسويسرا، ومعطّل لحسابات الأعمال والفرق. أوقفه من Settings ثم General.',
          'الرجوع إلى السحابة في المحرك: وفق [README](https://github.com/heardlabs/heard#readme)، إذا كان الأمر claude مثبتًا فقد يرسل المحرك نشاط الوكيل إلى Anthropic بحسابك في Claude، ويوجد [طلب مفتوح](https://github.com/heardlabs/heard/issues/69) لإضافة إعداد يوقف ذلك.',
          'العزل: سطر التثبيت في README المعدّ للصقه في أداة ذكاء اصطناعي يزيل علامة العزل التي يضعها macOS على التطبيق. عبر DMG أو Homebrew لا تنفّذ هذا الأمر.',
          'مشكلة معروفة وفق بلاغ مستخدم: تذكر [مسألة مفتوحة](https://github.com/heardlabs/heard/issues/81) أن من يستخدم مفتاح OpenAI الخاص به سيفقد إعادة الصياغة بالشخصية عند إيقاف النموذج المستدعى في 14 يناير 2027.',
          'البدائل: إن كنت تريد تحويل النص إلى كلام فقط فتفعل ذلك [openai-edge-tts](/ar/power-local-llm/openai-edge-tts-review) أو [mlx-audio](/ar/power-local-llm/mlx-audio-review) أو [LocalText2Voice](/ar/power-local-llm/localtext2voice-review) دون متابعة وكلاء البرمجة.',
        ],
        note: 'بلاغات المسائل روايات مستخدمين وليست عيوبًا مؤكدة.',
      },
      overview: {
        id: 'what-is-heard',
        title: 'ما هو Heard؟',
        content: [
          '**يتابع Heard جلسات وكلاء البرمجة ويقرأ تنبيهات قصيرة بدلًا من الرد كاملًا.** وفق README يتصل Claude Code وCodex عبر hooks، وتبلّغ الوكلاء السحابية مثل Devin وManus عبر خادم MCP بعيد.',
          'يضيف تطبيق Mac المعاد بناؤه باسم Heard 2.0 أصواتًا سحابية وخاصية الضغط للتحدث ومساعد Parrot الصوتي. وتوضح [صفحة التوافق](https://heard.dev/compatibility) أن Cursor وGemini CLI ووكلاء محليين آخرين يعرضون الجلسات والموافقات فقط دون قراءة صوتية.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'التنزيل والتثبيت',
        content: [
          '**يمكن الحصول على Heard بطريقتين: تنزيل لنظام Mac مع تجربة، أو بناء مجاني من الطرفية.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'Mac',
            'طريقة الحصول عليه': '[Heard.dmg](https://heard.dev/download) أو Homebrew، مع macOS 14 أو أحدث على Apple Silicon',
          },
          {
            'الخيار': 'Engine',
            'طريقة الحصول عليه': 'استنساخ المستودع والتثبيت بـ pip من الطرفية',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول عليه': 'البناء الذاتي مجاني، وPower بـ 24 دولارًا شهريًا سنويًا أو 30 دولارًا شهريًا',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'طريقة الحصول عليه': '[heard.dev](https://heard.dev)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': '[heard.dev/privacy](https://heard.dev/privacy)',
          },
          {
            'الخيار': 'الشروط',
            'طريقة الحصول عليه': '[heard.dev/terms](https://heard.dev/terms)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[heardlabs/heard](https://github.com/heardlabs/heard), Apache 2.0',
          },
        ],
        note: 'الأسعار هي أسعار المطوّر المعلنة بالدولار ولا تشمل الضرائب وفق الشروط. حجم ملف DMG نحو 56 ميجابايت، ويُنزَّل صوت Kokoro المحلي، نحو 350 ميجابايت، على حدة. يصف المستودع أيضًا تشغيلًا تجريبيًا للمحرك على Windows دون واجهة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات كما يذكرها المشروع',
        content: [
          '**هذه أوصاف المطوّر، ولم يُختبر أي منها هنا.**',
        ],
        items: [
          '**نتائج منطوقة:** الأسئلة وطلبات الموافقة والنتائج والإخفاقات.',
          '**عدة جلسات:** تُجمَّع الأعمال الروتينية ويذكر كل تنبيه اسم المشروع.',
          '**أنماط (المحرك):** Co-pilot وCompanion وFocus، ولا يتكلم Focus إلا عند الحاجة إليك.',
          '**الأصوات:** Kokoro محليًا أو مفتاحك لدى ElevenLabs أو Speechify.',
          '**الإدخال الصوتي (Power):** اضغط مطولًا على مفتاح Command الأيمن للتحدث إلى Parrot أو إلى جلسة.',
          '**أي أمر (المحرك):** يغلّف `heard run` أدوات سطر أوامر أخرى بنتائج أقل دقة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'مسار البيانات والخصوصية',
        content: [
          '**الطريقة الموثّقة لإبقاء توليد الصوت على جهازك هي البناء الذاتي بالصوت المحلي، ومع ذلك له مساران إلى الخارج.** يذكر README الرجوع إلى claude وتحليلات الاستخدام، وهي مفعّلة افتراضيًا وتُعطَّل بإضافة product_analytics: false في ملف الإعدادات.',
          'تقول [سياسة الخصوصية](https://heard.dev/privacy)، المحدّثة في 11 ديسمبر 2026، إن مقتطفات النص في الميزات المستضافة تمر عبر خوادم Heard إلى مزوّدين مثل ElevenLabs أو Anthropic، ولا يُحتفظ بالنص ولا بالصوت. وتُحفظ تقارير الوكلاء السحابية 7 أيام.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المطوّر. لم تدقق PromptQuorum الشيفرة ولم تفحص حركة الشبكة. تطبيق Mac مغلق المصدر ولا يمكن التحقق منه عبر المستودع.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'الحدود وما لم نتحقق منه',
        items: [
          '**جودة الصوت والملخصات.** لم نختبرها.',
          '**التشغيل المحلي الكامل.** يذكر طلب مفتوح في المشروع نفسه أنه لا يمكن بعد وصف المحرك بأنه محلي بالكامل.',
          '**أجهزة Mac بمعالج Intel وWindows وAndroid.** لا يدعمها تطبيق Mac، ولا يوجد على Windows سوى المحرك التجريبي.',
          '**أدوات الطرفية بملء الشاشة.** وفق README قد لا يجد `heard run` فيها ما يقرأه.',
          '**شيفرة التطبيق.** ترخيص المستودع يشمل المحرك لا تطبيق Mac.',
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
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'التطبيق': '[openai-edge-tts](/ar/power-local-llm/openai-edge-tts-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / GPL-3.0',
            'الفرق الرئيسي': 'خادم محلي بواجهة كلام على نمط OpenAI يستخدم أصوات Microsoft عبر الإنترنت',
          },
          {
            'التطبيق': '[mlx-audio](/ar/power-local-llm/mlx-audio-review)',
            'المنصات': 'أجهزة Mac بمعالج Apple Silicon',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'مكتبة لتشغيل نماذج الكلام على Mac',
          },
          {
            'التطبيق': '[LocalText2Voice](/ar/power-local-llm/localtext2voice-review)',
            'المنصات': 'Windows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'تطبيق مكتبي يحوّل النص إلى ملفات صوتية',
          },
        ],
        note: 'لا يتابع أي منها وكلاء البرمجة، فهي بديل لجزء الصوت فقط. تحقق من الترخيص والسعر لدى كل مشروع.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يبطئ Heard وكيل البرمجة؟',
            a: 'يقول المطوّر لا: تمرر الـ hooks الحدث وتعود فورًا، ويُشغَّل الصوت منفصلًا.',
          },
          {
            q: 'هل يمكنني استخدام مزوّد صوت خاص بي؟',
            a: 'نعم في المحرك، بمفاتيح ElevenLabs أو Speechify، وعندها يُرسل النص المنطوق إلى ذلك المزوّد.',
          },
          {
            q: 'هل يستمع Heard طوال الوقت؟',
            a: 'يصف README الضغط للتحدث في التطبيق ويقول إن المحرك المفتوح يتكلم فقط ولا يستمع.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يستحق Heard النظر إن كنت تستخدم Claude Code أو Codex على Mac بمعالج Apple Silicon وتريد أن تسمع متى يُحتاج إليك. قرر أولًا بين الدفع للتطبيق المغلق وبناء المحرك، وراجع إعدادي المشاركة والتحليلات. ليس خيارًا لمن يريد تطبيقًا يعمل دون اتصال تمامًا ودون طرفية.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Heard](https://heard.dev) و[الأسعار](https://heard.dev/pricing) و[التنزيل](https://heard.dev/download) و[التوافق](https://heard.dev/compatibility)، قُرئت في 25 ديسمبر 2026.',
          '[سياسة الخصوصية](https://heard.dev/privacy) المحدّثة في 11 ديسمبر 2026 و[صفحة الأمان](https://heard.dev/security) و[الشروط](https://heard.dev/terms).',
          '[README](https://github.com/heardlabs/heard#readme) و[الإصدارات](https://github.com/heardlabs/heard/releases/latest) (2.0.16) و[سجل التعديلات](https://github.com/heardlabs/heard/commits/main).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[openai-edge-tts](/ar/power-local-llm/openai-edge-tts-review) — خادم كلام محلي بواجهة على نمط OpenAI.',
          '[mlx-audio](/ar/power-local-llm/mlx-audio-review) — نماذج الكلام على Apple Silicon.',
          '[LocalText2Voice](/ar/power-local-llm/localtext2voice-review) — تحويل محلي للنص إلى كلام على Windows وLinux.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'Heard 리뷰: 무료로 쓰려면 직접 빌드해야 합니다',
    seoTitle: 'Heard 리뷰: 무료로 쓰려면 소스에서 직접 빌드해야',
    intro: '[Heard](https://heard.dev)는 현재 Parrot by Heard라는 이름으로 소개되는 Heard Labs의 Mac 앱으로, Claude Code나 Codex가 방금 한 일을 음성으로 알려 줍니다. 내려받는 Mac 앱은 체험 기간이 있는 비공개 빌드이고, 무료 오픈소스 엔진은 [저장소](https://github.com/heardlabs/heard)에서 직접 빌드합니다. 앱의 최신 버전 2.0.16은 2026년 11월 8일에 나왔습니다. 이 글은 2026년 12월 25일에 읽은 웹사이트, 정책, 저장소를 바탕으로 하며 PromptQuorum은 Heard를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Heard 리뷰: Mac에서 Claude Code와 Codex 진행 상황을 음성으로 알립니다. 체험 후 요금제가 없으면 앱은 조용해지고, 무료는 직접 빌드입니다.',
    twitterDescription: 'Heard는 코딩 에이전트의 진행 상황을 읽어 줍니다. 무료 범위, 유료 항목, Mac 밖으로 나가는 데이터, 확인할 설정을 정리했습니다.',
    audience: 'Claude Code나 Codex를 쓰는 Mac 사용자로, 음성 알림을 원하고 무료와 유료의 경계와 전송되는 데이터를 알아야 하는 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Heard 리뷰',
    targetKeywords: [
      'Heard 리뷰',
      'heard dev 앱',
      'parrot by heard',
      'Claude Code 음성 읽기',
      'Codex 음성 알림',
      'Kokoro 코딩 에이전트 음성',
      'heard labs',
    ],
    current_models_mentioned: [
      'Kokoro',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Heard는 Claude Code나 Codex가 끝나거나 실패하거나 승인이 필요할 때 짧은 요약을 말해 줍니다.** **주의할 점은 README에 따르면 14일 체험 후 유료 요금제가 없으면 앱이 조용해지며, 무료로 쓰려면 소스에서 엔진을 빌드해야 한다는 것입니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Heard는 무료입니까?',
        answer: '일부만 무료입니다. Apache 2.0 엔진은 직접 빌드하면 무료입니다. Mac 앱은 14일 Power 체험으로 시작하며, Power는 연간 결제 시 월 24달러, 월간 결제 시 30달러로 안내됩니다.',
        bullets: [
          '개발사에 따르면 체험에 카드는 필요 없습니다.',
          '엔진은 Mac의 Kokoro 음성으로 말할 수 있습니다.',
          '앱은 Apple Silicon의 macOS 14 이상이 필요합니다.',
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
        label: 'Heard 설치 전에 확인할 것',
        anchor: 'before-you-install',
      },
      {
        label: 'Heard란 무엇입니까?',
        anchor: 'what-is-heard',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '프로젝트가 밝힌 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '한계와 확인하지 않은 사항',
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
        label: '함께 읽기',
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
            text: 'Heard는 Mac의 코딩 에이전트용 음성 계층으로, 무엇이 바뀌었고 무엇이 실패했으며 어디서 결정이 필요한지 말해 줍니다.',
          },
          {
            type: 'plain-terms',
            text: '화면에서 떨어져 있어도 에이전트가 끝났는지 막혔는지 들을 수 있습니다.',
          },
        ],
        items: [
          '유지 관리: 앱 2.0.16은 2026년 11월 8일, 엔진의 최근 코드 수정은 2026년 11월 24일입니다.',
          '제품은 둘입니다. 비공개 Mac 앱과 기능이 적은 오픈소스 엔진입니다.',
          '개발사: Heard라는 이름으로 사업하는 SNACKAI Inc.(샌프란시스코 베이 지역).',
          '로컬 음성: Kokoro, 약 350MB를 한 번 내려받습니다. 요금 페이지는 Power에도 기기 내 음성을 적고 있습니다.',
          '확인할 것: 여러 국가에서 기본으로 켜져 있는 데이터 공유 설정.',
        ],
        callouts: [
          {
            type: 'note',
            text: '개발사의 웹사이트, 정책, 저장소에 근거합니다. PromptQuorum은 Heard를 설치하거나 시험하지 않아 음성 안내 품질은 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Heard 설치 전에 확인할 것',
        content: '**설치 전에 두 가지를 확인하십시오. 유료 앱과 직접 빌드 중 무엇을 쓸지, 그리고 공유 설정이 무엇을 보내는지입니다.**',
        items: [
          '공유: [보안 페이지](https://heard.dev/security)에 따르면 Help improve Heard는 EU, EEA, 영국, 스위스를 제외하면 기본으로 켜져 있고 기업·팀 계정에서는 꺼져 있습니다. Settings의 General에서 끌 수 있습니다.',
          '엔진의 클라우드 경로: [README](https://github.com/heardlabs/heard#readme)에 따르면 claude 명령이 설치되어 있으면 엔진이 Claude 로그인으로 에이전트 활동을 Anthropic에 보낼 수 있습니다. 이를 끄는 설정을 요청하는 [미해결 이슈](https://github.com/heardlabs/heard/issues/69)가 있습니다.',
          '격리 속성: README의 AI 도구에 붙여 넣는 설치 문구는 앱의 macOS 격리 표시를 제거합니다. DMG나 Homebrew를 쓰면 이 명령을 실행하지 않습니다.',
          '사용자가 보고한 알려진 문제: [열린 이슈](https://github.com/heardlabs/heard/issues/81)는 자체 OpenAI 키를 쓰는 경우 호출하는 모델이 2027년 1월 14일 종료되면 말투 재작성이 사라진다고 말합니다.',
          '대안: 글을 음성으로 바꾸기만 하면 된다면 [openai-edge-tts](/ko/power-local-llm/openai-edge-tts-review), [mlx-audio](/ko/power-local-llm/mlx-audio-review), [LocalText2Voice](/ko/power-local-llm/localtext2voice-review)가 코딩 에이전트를 추적하지 않고 그 일을 합니다.',
        ],
        note: '이슈 보고는 사용자의 주장이며 확인된 결함이 아닙니다.',
      },
      overview: {
        id: 'what-is-heard',
        title: 'Heard란 무엇입니까?',
        content: [
          '**Heard는 코딩 에이전트 세션을 따라가며 전체 답변 대신 짧은 알림을 읽어 줍니다.** README에 따르면 Claude Code와 Codex는 hook으로 연결되고 Devin, Manus 같은 클라우드 에이전트는 원격 MCP 서버로 보고합니다.',
          'Heard 2.0으로 다시 만든 Mac 앱은 클라우드 음성, 누르고 말하기, 음성 비서 Parrot을 더합니다. [호환성 페이지](https://heard.dev/compatibility)에 따르면 Cursor, Gemini CLI 등 일부 로컬 에이전트는 세션과 승인만 표시하고 읽어 주지는 않습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**받는 방법은 두 가지입니다. 체험이 포함된 Mac 다운로드와 터미널에서 하는 무료 빌드입니다.**',
        ],
        columns: [
          '항목',
          '받는 곳과 설명',
        ],
        rows: [
          {
            '항목': 'Mac',
            '받는 곳과 설명': '[Heard.dmg](https://heard.dev/download) 또는 Homebrew, macOS 14 이상, Apple Silicon',
          },
          {
            '항목': 'Engine',
            '받는 곳과 설명': '저장소를 복제하고 터미널에서 pip로 설치',
          },
          {
            '항목': '가격',
            '받는 곳과 설명': '직접 빌드는 무료, Power는 연간 결제 시 월 24달러, 월간 30달러',
          },
          {
            '항목': '공식 웹사이트',
            '받는 곳과 설명': '[heard.dev](https://heard.dev)',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 곳과 설명': '[heard.dev/privacy](https://heard.dev/privacy)',
          },
          {
            '항목': '이용약관',
            '받는 곳과 설명': '[heard.dev/terms](https://heard.dev/terms)',
          },
          {
            '항목': '소스 코드',
            '받는 곳과 설명': '[heardlabs/heard](https://github.com/heardlabs/heard), Apache 2.0',
          },
        ],
        note: '가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. 약관에 따르면 세금은 별도입니다. DMG는 약 56MB이고 로컬 음성 Kokoro(약 350MB)는 따로 내려받습니다. 저장소에는 화면 없이 Windows에서 엔진을 돌리는 실험적 방법도 있습니다.',
      },
      features: {
        id: 'key-features',
        title: '프로젝트가 밝힌 기능',
        content: [
          '**아래는 개발사의 설명이며 여기에서 시험하지 않았습니다.**',
        ],
        items: [
          '**결과 음성 안내:** 질문, 승인 요청, 결과, 실패.',
          '**여러 세션:** 일상 작업은 묶고 각 안내에 프로젝트 이름을 붙입니다.',
          '**모드(엔진):** Co-pilot, Companion, Focus. Focus는 필요할 때만 말합니다.',
          '**음성:** 로컬 Kokoro 또는 자신의 ElevenLabs, Speechify 키.',
          '**음성 입력(Power):** 오른쪽 Command 키를 누른 채 Parrot이나 세션에 말합니다.',
          '**임의 명령(엔진):** `heard run`으로 다른 명령줄 도구를 감쌀 수 있으나 결과가 거칩니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**음성 합성을 Mac에 남기는 문서화된 방법은 로컬 음성으로 직접 빌드하는 것이며, 그래도 외부 경로가 두 가지 있습니다.** README는 claude 대체 경로와 사용 분석을 언급합니다. 분석은 기본으로 켜져 있고 설정 파일의 product_analytics: false로 끕니다.',
          '2026년 12월 11일 갱신된 [개인정보 처리방침](https://heard.dev/privacy)에 따르면 호스팅 기능에서는 텍스트 일부가 Heard 서버를 거쳐 ElevenLabs나 Anthropic 같은 업체로 가며, 안내 문장과 음성은 보관하지 않습니다. 클라우드 에이전트 보고는 7일 보관됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발사의 진술입니다. PromptQuorum은 코드를 감사하거나 네트워크 통신을 확인하지 않았습니다. Mac 앱은 비공개 소스라 저장소로 검증할 수 없습니다.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '한계와 확인하지 않은 사항',
        items: [
          '**음성과 요약 품질.** 시험하지 않았습니다.',
          '**완전한 로컬 사용.** 프로젝트의 미해결 요청은 엔진을 아직 완전 로컬이라고 부를 수 없다고 말합니다.',
          '**Intel Mac, Windows, Android.** Mac 앱은 지원하지 않으며 Windows에는 실험적 엔진만 있습니다.',
          '**전체 화면 터미널 도구.** README에 따르면 `heard run`이 읽을 내용이 거의 없을 수 있습니다.',
          '**앱 코드.** 저장소의 라이선스는 엔진에 적용되며 Mac 앱은 해당하지 않습니다.',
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
            '앱': '[openai-edge-tts](/ko/power-local-llm/openai-edge-tts-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / GPL-3.0',
            '주요 차이': 'OpenAI 방식 음성 API를 제공하는 로컬 서버로 Microsoft 온라인 음성을 사용',
          },
          {
            '앱': '[mlx-audio](/ko/power-local-llm/mlx-audio-review)',
            '플랫폼': 'Apple Silicon Mac',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': 'Mac에서 음성 모델을 실행하는 라이브러리',
          },
          {
            '앱': '[LocalText2Voice](/ko/power-local-llm/localtext2voice-review)',
            '플랫폼': 'Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '글을 오디오 파일로 바꾸는 데스크톱 앱',
          },
        ],
        note: '이들은 코딩 에이전트를 추적하지 않으며 음성 부분만 대신합니다. 라이선스와 가격은 각 프로젝트에서 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Heard가 코딩 에이전트를 느리게 합니까?',
            a: '개발사는 아니라고 합니다. hook은 이벤트를 넘기고 바로 돌아오며 음성은 따로 재생됩니다.',
          },
          {
            q: '제 음성 서비스를 쓸 수 있습니까?',
            a: '엔진에서는 ElevenLabs나 Speechify 키를 쓸 수 있고, 이때 읽는 문장은 해당 업체로 전송됩니다.',
          },
          {
            q: 'Heard는 항상 듣고 있습니까?',
            a: 'README는 앱의 누르고 말하기 방식을 설명하며 오픈소스 엔진은 말하기만 하고 듣지 않는다고 합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Apple Silicon Mac에서 Claude Code나 Codex를 쓰며 언제 나를 찾는지 듣고 싶다면 살펴볼 만합니다. 비공개 앱에 비용을 낼지 엔진을 빌드할지 먼저 정하고 공유와 분석 설정을 확인하십시오. 터미널 없이 완전히 오프라인인 앱을 원한다면 맞지 않습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Heard 웹사이트](https://heard.dev), [요금](https://heard.dev/pricing), [다운로드](https://heard.dev/download), [호환성](https://heard.dev/compatibility), 2026년 12월 25일 확인.',
          '2026년 12월 11일 갱신된 [개인정보 처리방침](https://heard.dev/privacy), [보안 페이지](https://heard.dev/security), [이용약관](https://heard.dev/terms).',
          '[README](https://github.com/heardlabs/heard#readme), [릴리스](https://github.com/heardlabs/heard/releases/latest)(2.0.16), [커밋 기록](https://github.com/heardlabs/heard/commits/main).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[openai-edge-tts](/ko/power-local-llm/openai-edge-tts-review) — OpenAI 방식 API를 갖춘 로컬 음성 서버.',
          '[mlx-audio](/ko/power-local-llm/mlx-audio-review) — Apple Silicon의 음성 모델.',
          '[LocalText2Voice](/ko/power-local-llm/localtext2voice-review) — Windows와 Linux의 로컬 음성 합성.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 다른 로컬 AI 도구.',
        ],
      },
    },
  },
}
