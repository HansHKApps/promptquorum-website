// Pretype Review: system-wide AI autocomplete for macOS (open-source project by nikiomori, MIT)
// Slug: pretype-review
// Companion to: fluidvoice-review, voiceink-review, thunderai-review
// Sources (all read 2026-12-25, no hands-on testing): pretype.app (+ /de/, /es/, /zh/), GitHub nikiomori/Pretype README, docs/privacy.md,
// docs/models.md, docs/troubleshooting.md, releases and commits (v2.11.0 of 2026-11-12; newest substantive commit 2026-11-30), issue #13.
// No privacy-policy/imprint page with an operator address was found, so no HQ flag. Free: no storefront prices, so no currency localisation.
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
    originalSource: 'https://pretype.app',
    nugget: {
      angle: 'typing journal is on by default',
      fact: 'Pretype keeps a plain-text journal of every suggestion with the text around the caret (up to 1,000 characters before and 192 after), on by default; switching it off deletes it.',
      sourceUrl: 'https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md',
      readDate: '2026-12-25',
    },
    theme: 'Productivity & Knowledge Tools',
    title: 'Pretype Review: Its Typing Journal Is On by Default',
    seoTitle: 'Pretype Review: Its Typing Journal Is On by Default',
    intro: '[Pretype](https://pretype.app) is a free, MIT-licensed Mac app that suggests text at your cursor in other apps, using a model on your own machine. Before you install it, know that it keeps a [local journal](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md) of what you typed around each suggestion. This review is based on the project site, documentation and release history, read on 25 December 2026; PromptQuorum has not installed or tested Pretype.',
    metaDescription: 'Pretype is a free Mac autocomplete with a local model. Check its on-by-default typing journal, Accessibility access and language limits first.',
    twitterDescription: 'Pretype review: free Mac autocomplete with a local model. What its typing journal stores, what access it needs and where it stays silent.',
    audience: 'Mac users who want AI suggestions in every text field and want to know what the app reads and stores before they grant it access.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Pretype review',
    targetKeywords: [
      'pretype review',
      'pretype mac',
      'pretype app',
      'mac ai autocomplete local',
      'system-wide autocomplete macos',
      'cotypist alternative free',
    ],
    current_models_mentioned: ['Gemma', 'Qwen'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac'],
    leadAnswerBlock: '**Pretype is a free, open-source autocomplete for Macs with Apple Silicon and macOS 26, with the model running on the machine by default.** **Its documentation says it also writes a plain-text journal of the text around your cursor, switched on by default.**',
    quickAnswerTop: {
      en: {
        question: 'Does Pretype send what you type anywhere?',
        answer: 'Not by default, according to the [project documentation](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md): the model runs on your Mac, and the network is used for model downloads and a daily version check. If you turn on a hosted provider or sign in with ChatGPT, text goes to that provider.',
        bullets: [
          'Needs macOS 26 or later and an M1 or newer Mac.',
          'Free under the MIT licence, with no account.',
          'On an 8 GB Mac it starts in word-completion mode, without a model for suggestions.',
          'Tab accepts a word; Shift-Tab accepts the whole suggestion.',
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
        label: 'What Is Pretype?',
        anchor: 'what-is-pretype',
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
        label: 'Features',
        anchor: 'key-features',
      },
      {
        label: 'The Journal and Data Flow',
        anchor: 'privacy',
      },
      {
        label: 'Limits and Open Questions',
        anchor: 'limits',
      },
      {
        label: 'Who Should Use It',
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
            text: 'Pretype shows ghost-text suggestions at the cursor across Mac apps, produced by a local model.',
          },
          {
            type: 'plain-terms',
            text: 'You type as usual, a grey suggestion appears, and one key accepts it; the app needs permission to read the field you type in.',
          },
        ],
        items: [
          'Maintenance: the latest release is [v2.11.0](https://github.com/nikiomori/Pretype/releases) of 12 November 2026, and the newest code change we found is from 30 November 2026.',
          'Journal: on by default, stored on the Mac in plain text, and deleted when you switch it off.',
          'Languages: the maker says Pretype shows no inline suggestions in Japanese.',
          'Install: a download from GitHub or Homebrew; the maker says releases are notarised by Apple since version 2.5.0.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the project website, documentation, releases and issue tracker read on 25 December 2026. PromptQuorum has not installed, run or measured Pretype.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**Access.** Pretype requires the macOS Accessibility permission to read the field, catch the accept key and type text back. The documentation itself notes that a keylogger asks for the same permission.',
          '**Stored text.** Decide whether a local record of your typing is acceptable; the settings are described under [The Journal and Data Flow](#privacy).',
          '**Known problem.** A user [reports](https://github.com/nikiomori/Pretype/issues/13) that Pretype does not detect the input field in the ChatGPT Mac app while VoiceOver is off; the report was open when we read it.',
          '**Alternatives.** For dictation only, or for email only, a narrower tool may fit better; see [Competitors and Alternatives](#vs-alternatives).',
        ],
      },
      overview: {
        id: 'what-is-pretype',
        title: 'What Is Pretype?',
        content: [
          '**Pretype is a menu-bar app that puts a suggestion at the cursor in native apps, Electron apps such as VS Code or Slack, and web pages.** The developer publishes it on GitHub under the account nikiomori and calls it a free and independent alternative to Cotypist. In terminals it acts only in the prompt of an AI agent such as Claude Code.',
          'The maker picks a default model by the memory of the Mac from a fixed table; its [model guide](https://github.com/nikiomori/Pretype/blob/main/docs/models.md) lists builds based on Gemma and Qwen and its own fine-tunes.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: ['**Pretype is free, and the only platform listed is macOS on Apple Silicon.**'],
        columns: ['Option', 'How to get it'],
        rows: [
          {
            Option: 'Download',
            'How to get it': '[Pretype.app.zip](https://github.com/nikiomori/Pretype/releases/latest/download/Pretype.app.zip), unzip and move to Applications',
          },
          {
            Option: 'Homebrew',
            'How to get it': '`brew install nikiomori/tap/pretype`',
          },
          {
            Option: 'Website',
            'How to get it': '[pretype.app](https://pretype.app)',
          },
          {
            Option: 'Privacy documentation',
            'How to get it': '[Privacy and permissions](https://pretype.app/docs/privacy/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub](https://github.com/nikiomori/Pretype) (MIT)',
          },
        ],
        note: 'The model downloads separately on first launch. The bundled libraries and model weights carry their own licences.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requirements',
        itemHeadings: true,
        content: ['**Pretype runs only on recent Apple Silicon Macs.**'],
        columns: ['Item', 'What the maker states'],
        rows: [
          {
            Item: 'System',
            'What the maker states': 'macOS 26 or later',
          },
          {
            Item: 'Chip',
            'What the maker states': 'Apple Silicon, M1 or newer',
          },
          {
            Item: 'Memory',
            'What the maker states': '8 GB is enough',
          },
          {
            Item: 'Model download',
            'What the maker states': 'About 1.5 to 5.3 GB for the default model',
          },
          {
            Item: 'Permissions',
            'What the maker states': 'Accessibility required; Screen Recording and Microphone only for optional features',
          },
        ],
        note: 'On a Mac with 8 GB you can switch from word completion to full-sentence suggestions in the settings.',
      },
      features: {
        id: 'key-features',
        title: 'Features',
        content: ['**All of the following comes from the maker; none has been tested.**'],
        items: [
          '**Typo fixes** appear as a small pill above a misspelled word, using the macOS spell checker.',
          '**Rewrites** with Option-Tab correct grammar and phrasing and show a preview first.',
          '**Reply drafts** with Option-Shift-Tab write a next message from the conversation on screen.',
          '**Dictation** is off by default and uses the macOS speech models, with an optional Parakeet model.',
          '**Quiet zones:** no suggestions in password managers, at a shell prompt or while macOS reports secure input.',
          '**Small helpers:** emoji shortcodes and simple arithmetic.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'The Journal and Data Flow',
        content: [
          '**According to the [privacy documentation](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md), the journal holds every suggestion Pretype showed, its outcome, and up to 1,000 characters before the cursor and 192 after it.** It sits in your user Library under Application Support, can grow to 50 MB, and a second file keeps the typo and rewrite fixes. Pretype uses it for on-device personalisation.',
          'You can turn it off under Settings, Personalization, Advanced, which the documentation says deletes it including imported text. Screen text, clipboard text and agent sessions are listed as never journalled.',
          'Network use by default is limited to model downloads from Hugging Face, Apple speech models if you use dictation, and a daily version check against GitHub that you can switch off.',
          'Hosted providers such as OpenAI, Anthropic or Google are off by default. Once you enable one for text, the text before the cursor goes to it with each suggestion; a local server such as Ollama or LM Studio keeps the data on the Mac, per the maker.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the developer\'s statements. The source is public, but PromptQuorum has not audited the code or watched the app\'s network traffic.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limits and Open Questions',
        items: [
          '**Japanese, Chinese and Korean.** Per the maker, Japanese gets no inline suggestions, and Chinese and Korean suggestions pass a confidence filter because unfiltered ones cost more time than they save.',
          '**Arabic and Hebrew.** The maker reports low accuracy and no inline typo fixes, because macOS has no dictionary for them.',
          '**Accuracy and speed.** The project publishes its own evaluation figures; PromptQuorum did not reproduce them.',
          '**Operator.** We found no imprint or company address; the project is published under a personal GitHub account.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Good fit:** you write a lot in English or another supported language on a recent Mac and want suggestions without a subscription.',
          '**Think twice:** you handle confidential text and are not willing to manage or disable the journal.',
          '**Not for you:** Intel Macs, older macOS, Windows, Linux or phones.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: ['App', 'What it covers', 'Price model', 'Choose it when'],
        rows: [
          {
            App: '[FluidVoice](/power-local-llm/fluidvoice-review)',
            'What it covers': 'Mac dictation with a hotkey',
            'Price model': 'Free, GPL-3.0',
            'Choose it when': 'You mainly want to speak instead of type',
          },
          {
            App: '[VoiceInk](/power-local-llm/voiceink-review)',
            'What it covers': 'Mac dictation',
            'Price model': 'Paid one-time licence, source available under GPL-3.0',
            'Choose it when': 'You prefer a supported paid dictation app',
          },
          {
            App: '[ThunderAI](/power-local-llm/thunderai-review)',
            'What it covers': 'AI help inside Thunderbird',
            'Price model': 'Free add-on, GPL-3.0',
            'Choose it when': 'Your writing task is mostly email',
          },
        ],
        note: 'None of these replaces system-wide inline completion, and none was tested against Pretype.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I use Pretype with Ollama or LM Studio?',
            a: 'Yes. The maker lists a local server such as Ollama or LM Studio among the optional providers under Settings, API, as an alternative to the built-in models.',
          },
          {
            q: 'Does removing the app remove my data?',
            a: 'No. The [uninstall steps](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md) also delete downloaded models, the journal folder, caches, keychain keys and permissions. Note the warning there: the model-removal command can delete models that other MLX tools share.',
          },
          {
            q: 'Is there a Windows version?',
            a: 'None is listed. The project states macOS 26 on Apple Silicon.',
          },
          {
            q: 'Can I stop it in one app?',
            a: 'Yes. You can disable it per app or per website from the menu, and the maker says it stops by itself where you almost never accept suggestions.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Pretype is an actively developed, free and open way to get inline suggestions across a recent Mac without sending text to a server by default, according to its documentation. The price of that convenience is broad Accessibility access and a journal of your typing that is on until you turn it off. It suits users who will check that setting on day one; users with strict confidentiality duties should clear it with whoever sets those rules first.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[pretype.app](https://pretype.app): features, requirements, price; read 25 December 2026.',
          '[GitHub repository and README](https://github.com/nikiomori/Pretype): licence, install, providers.',
          '[Privacy and permissions](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md): journal, network requests, uninstall.',
          '[Model guide](https://github.com/nikiomori/Pretype/blob/main/docs/models.md): default models and language limits.',
          '[Releases](https://github.com/nikiomori/Pretype/releases) and [issue 13](https://github.com/nikiomori/Pretype/issues/13): version 2.11.0 and the reported field problem.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[FluidVoice Review](/power-local-llm/fluidvoice-review): free dictation for the Mac.',
          '[VoiceInk Review](/power-local-llm/voiceink-review): paid Mac dictation with local models.',
          '[ThunderAI Review](/power-local-llm/thunderai-review): AI help for Thunderbird email.',
          '[Local AI Software Directory](/directory): browse more local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Pretype Review: Its Typing Journal Is On by Default',
      description: 'Pretype is a free Mac autocomplete with a local model. Check its on-by-default typing journal, Accessibility access and language limits first.',
      url: 'https://www.promptquorum.com/power-local-llm/pretype-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: {
        '@type': 'Audience',
        audienceType: 'Mac users considering system-wide AI autocomplete',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Pretype',
        },
        {
          '@type': 'Thing',
          name: 'AI autocomplete',
        },
        {
          '@type': 'Thing',
          name: 'macOS',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/pretype-review',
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
          name: 'Pretype Review',
          item: 'https://www.promptquorum.com/power-local-llm/pretype-review',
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
    title: 'Pretype-Test: Das Tipp-Protokoll ist ab Werk aktiv',
    seoTitle: 'Pretype-Test: Das Tipp-Protokoll ist ab Werk aktiv',
    intro: '[Pretype](https://pretype.app/de/) ist eine kostenlose Mac-App unter MIT-Lizenz, die in anderen Apps Text an der Schreibmarke vorschlägt und dafür ein Modell auf Ihrem Rechner nutzt. Vor der Installation sollten Sie wissen: Sie führt ein [lokales Protokoll](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md) des Textes rund um jeden Vorschlag. Dieser Test beruht auf Website, Dokumentation und Versionsverlauf (Stand 25. Dezember 2026); PromptQuorum hat Pretype weder installiert noch getestet.',
    metaDescription: 'Pretype ist eine kostenlose Mac-Autovervollständigung mit lokalem Modell. Prüfen Sie vorab das aktive Tipp-Protokoll, Zugriffsrechte und Sprachgrenzen.',
    twitterDescription: 'Pretype im Test: kostenlose Mac-Autovervollständigung mit lokalem Modell. Was das Tipp-Protokoll speichert und welchen Zugriff die App braucht.',
    audience: 'Mac-Nutzer, die KI-Vorschläge in jedem Textfeld möchten und wissen wollen, was die App liest und speichert, bevor sie den Zugriff erlauben.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Pretype Test',
    targetKeywords: [
      'pretype test',
      'pretype mac',
      'pretype app',
      'lokale ki autovervollständigung mac',
      'autovervollständigung macos systemweit',
      'cotypist alternative kostenlos',
    ],
    current_models_mentioned: ['Gemma', 'Qwen'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac'],
    leadAnswerBlock: '**Pretype ist eine kostenlose, quelloffene Autovervollständigung für Macs mit Apple Silicon und macOS 26; das Modell läuft standardmäßig auf dem Gerät.** **Laut Dokumentation schreibt die App außerdem ab Werk ein Klartext-Protokoll des Textes rund um Ihre Schreibmarke.**',
    quickAnswerTop: {
      de: {
        question: 'Schickt Pretype Ihre Eingaben irgendwohin?',
        answer: 'Laut [Projektdokumentation](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md) standardmäßig nicht: Das Modell läuft auf dem Mac, und das Netz wird für Modell-Downloads und eine tägliche Versionsprüfung genutzt. Wenn Sie einen gehosteten Anbieter einschalten oder sich mit ChatGPT anmelden, geht Text an diesen Anbieter.',
        bullets: [
          'Benötigt macOS 26 oder neuer und einen Mac ab M1.',
          'Kostenlos unter MIT-Lizenz, ohne Konto.',
          'Auf einem Mac mit 8 GB startet die App im Wortmodus ohne Modell für Vorschläge.',
          'Tab übernimmt ein Wort, Umschalt-Tab den ganzen Vorschlag.',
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
        label: 'Vor der Installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Pretype?',
        anchor: 'what-is-pretype',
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
        label: 'Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Protokoll und Datenfluss',
        anchor: 'privacy',
      },
      {
        label: 'Grenzen und offene Fragen',
        anchor: 'limits',
      },
      {
        label: 'Für wen sich die App eignet',
        anchor: 'who-should-use',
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
            text: 'Pretype zeigt in Mac-Apps grau hinterlegte Textvorschläge an der Schreibmarke, erzeugt von einem lokalen Modell.',
          },
          {
            type: 'plain-terms',
            text: 'Sie tippen wie gewohnt, ein Vorschlag erscheint, eine Taste übernimmt ihn; dafür darf die App das Textfeld lesen, in dem Sie schreiben.',
          },
        ],
        items: [
          'Pflege: Die neueste Version ist [v2.11.0](https://github.com/nikiomori/Pretype/releases) vom 12. November 2026; die jüngste gefundene Code-Änderung stammt vom 30. November 2026.',
          'Protokoll: ab Werk aktiv, als Klartext auf dem Mac gespeichert und beim Abschalten gelöscht.',
          'Sprachen: Laut Hersteller zeigt Pretype auf Japanisch keine Vorschläge im Text.',
          'Installation: Download von GitHub oder per Homebrew; laut Hersteller sind die Versionen seit 2.5.0 von Apple notarisiert.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Website, Dokumentation, Versionen und Fehlerliste des Projekts, gelesen am 25. Dezember 2026. PromptQuorum hat Pretype weder installiert noch ausgeführt oder gemessen.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Zugriff.** Pretype braucht die macOS-Bedienungshilfen-Berechtigung, um das Feld zu lesen, die Übernahmetaste abzufangen und Text einzugeben. Die Dokumentation weist selbst darauf hin, dass ein Keylogger dieselbe Berechtigung verlangt.',
          '**Gespeicherter Text.** Entscheiden Sie, ob eine lokale Aufzeichnung Ihrer Eingaben für Sie tragbar ist; die Einstellungen stehen unter [Protokoll und Datenfluss](#privacy).',
          '**Bekanntes Problem.** Ein Nutzer [meldet](https://github.com/nikiomori/Pretype/issues/13), dass Pretype das Eingabefeld der ChatGPT-Mac-App bei ausgeschaltetem VoiceOver nicht erkennt; die Meldung war beim Lesen offen.',
          '**Alternativen.** Nur für Diktat oder nur für E-Mail kann ein schmaleres Werkzeug besser passen, siehe [Wettbewerber und Alternativen](#vs-alternatives).',
        ],
      },
      overview: {
        id: 'what-is-pretype',
        title: 'Was ist Pretype?',
        content: [
          '**Pretype ist eine Menüleisten-App, die in nativen Apps, Electron-Apps wie VS Code oder Slack und auf Webseiten einen Vorschlag an die Schreibmarke setzt.** Der Entwickler veröffentlicht sie auf GitHub unter dem Konto nikiomori und nennt sie eine kostenlose, unabhängige Alternative zu Cotypist. Im Terminal arbeitet sie nur in der Eingabezeile eines KI-Agenten wie Claude Code.',
          'Welches Modell voreingestellt ist, richtet sich laut Hersteller nach dem Arbeitsspeicher des Mac. Der [Modell-Leitfaden](https://github.com/nikiomori/Pretype/blob/main/docs/models.md) nennt Varianten auf Basis von Gemma und Qwen sowie eigene Feinabstimmungen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: ['**Pretype ist kostenlos; als Plattform ist nur macOS auf Apple Silicon genannt.**'],
        columns: ['Option', 'Bezug'],
        rows: [
          {
            Option: 'Download',
            Bezug: '[Pretype.app.zip](https://github.com/nikiomori/Pretype/releases/latest/download/Pretype.app.zip), entpacken und in den Programme-Ordner ziehen',
          },
          {
            Option: 'Homebrew',
            Bezug: '`brew install nikiomori/tap/pretype`',
          },
          {
            Option: 'Website',
            Bezug: '[pretype.app/de](https://pretype.app/de/)',
          },
          {
            Option: 'Datenschutz-Dokumentation',
            Bezug: '[Datenschutz und Berechtigungen (Englisch)](https://pretype.app/docs/privacy/)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[GitHub](https://github.com/nikiomori/Pretype) (MIT)',
          },
        ],
        note: 'Das Modell wird beim ersten Start separat geladen. Mitgelieferte Bibliotheken und Modellgewichte haben eigene Lizenzen.',
      },
      requirements: {
        id: 'requirements',
        title: 'Anforderungen',
        itemHeadings: true,
        content: ['**Pretype läuft nur auf neueren Macs mit Apple Silicon.**'],
        columns: ['Punkt', 'Angabe des Herstellers'],
        rows: [
          {
            Punkt: 'System',
            'Angabe des Herstellers': 'macOS 26 oder neuer',
          },
          {
            Punkt: 'Chip',
            'Angabe des Herstellers': 'Apple Silicon, M1 oder neuer',
          },
          {
            Punkt: 'Arbeitsspeicher',
            'Angabe des Herstellers': '8 GB reichen',
          },
          {
            Punkt: 'Modell-Download',
            'Angabe des Herstellers': 'Etwa 1,5 bis 5,3 GB für das Standardmodell',
          },
          {
            Punkt: 'Berechtigungen',
            'Angabe des Herstellers': 'Bedienungshilfen erforderlich; Bildschirmaufnahme und Mikrofon nur für Zusatzfunktionen',
          },
        ],
        note: 'Auf einem Mac mit 8 GB können Sie in den Einstellungen von der Wortergänzung auf ganze Satzvorschläge umstellen.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen',
        content: ['**Alle Angaben stammen vom Hersteller; nichts davon wurde getestet.**'],
        items: [
          '**Tippfehlerkorrektur** erscheint als kleines Feld über dem falsch geschriebenen Wort und nutzt die macOS-Rechtschreibprüfung.',
          '**Umformulieren** mit Wahltaste-Tab verbessert Grammatik und Ausdruck, mit Vorschau.',
          '**Antwortentwürfe** mit Wahltaste-Umschalt-Tab schreiben die nächste Nachricht aus dem sichtbaren Gesprächsverlauf.',
          '**Diktat** ist standardmäßig aus und nutzt die Sprachmodelle von macOS, optional ein Parakeet-Modell.',
          '**Ruhezonen:** keine Vorschläge in Passwortmanagern, an der Shell-Eingabe oder während macOS eine sichere Eingabe meldet.',
          '**Kleine Helfer:** Emoji-Kürzel und einfaches Rechnen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Protokoll und Datenfluss',
        content: [
          '**Laut [Datenschutz-Dokumentation](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md) enthält das Protokoll jeden gezeigten Vorschlag, dessen Ergebnis sowie bis zu 1.000 Zeichen vor und 192 Zeichen nach der Schreibmarke.** Es liegt in Ihrer Benutzer-Library unter Application Support, kann bis zu 50 MB groß werden, und eine zweite Datei hält die Korrekturen fest. Pretype nutzt es zur Anpassung auf dem Gerät.',
          'Sie können es unter Einstellungen, Personalization, Advanced abschalten; laut Dokumentation wird es dabei samt importiertem Text gelöscht. Bildschirmtext, Zwischenablage und Agentensitzungen werden demnach nie protokolliert.',
          'Standardmäßig nutzt die App das Netz nur für Modell-Downloads von Hugging Face, für Apple-Sprachmodelle beim Diktat und für eine tägliche, abschaltbare Versionsprüfung bei GitHub.',
          'Gehostete Anbieter wie OpenAI, Anthropic oder Google sind ab Werk aus. Ist einer für Text aktiv, geht der Text vor der Schreibmarke bei jedem Vorschlag dorthin; ein lokaler Server wie Ollama oder LM Studio behält die Daten laut Hersteller auf dem Mac.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Angaben des Entwicklers. Der Quellcode ist öffentlich, PromptQuorum hat ihn aber nicht geprüft und den Netzwerkverkehr nicht beobachtet.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'Grenzen und offene Fragen',
        items: [
          '**Japanisch, Chinesisch, Koreanisch.** Laut Hersteller gibt es auf Japanisch keine Vorschläge im Text; chinesische und koreanische Vorschläge durchlaufen einen Konfidenzfilter, weil ungefilterte mehr Zeit kosten als sie sparen.',
          '**Arabisch und Hebräisch.** Der Hersteller nennt geringe Treffsicherheit und keine Tippfehlerkorrektur, da macOS dafür kein Wörterbuch hat.',
          '**Treffsicherheit und Tempo.** Das Projekt veröffentlicht eigene Messwerte; PromptQuorum hat sie nicht nachvollzogen.',
          '**Betreiber.** Wir haben weder Impressum noch Firmenanschrift gefunden; das Projekt läuft unter einem persönlichen GitHub-Konto.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die App eignet',
        items: [
          '**Passt:** Sie schreiben viel auf Deutsch, Englisch oder in einer anderen unterstützten Sprache auf einem neueren Mac und möchten Vorschläge ohne Abo.',
          '**Genau abwägen:** Sie bearbeiten vertrauliche Texte und wollen das Protokoll weder verwalten noch abschalten.',
          '**Nicht geeignet:** Intel-Macs, älteres macOS, Windows, Linux oder Smartphones.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Wettbewerber und Alternativen',
        itemHeadings: true,
        columns: ['App', 'Abdeckung', 'Preismodell', 'Sinnvoll, wenn'],
        rows: [
          {
            App: '[FluidVoice](/de/power-local-llm/fluidvoice-review)',
            Abdeckung: 'Mac-Diktat per Tastenkürzel',
            Preismodell: 'Kostenlos, GPL-3.0',
            'Sinnvoll, wenn': 'Sie vor allem sprechen statt tippen möchten',
          },
          {
            App: '[VoiceInk](/de/power-local-llm/voiceink-review)',
            Abdeckung: 'Mac-Diktat',
            Preismodell: 'Bezahlte Einmallizenz, Quellcode unter GPL-3.0',
            'Sinnvoll, wenn': 'Sie eine bezahlte Diktier-App bevorzugen',
          },
          {
            App: '[ThunderAI](/de/power-local-llm/thunderai-review)',
            Abdeckung: 'KI-Hilfe in Thunderbird',
            Preismodell: 'Kostenloses Add-on, GPL-3.0',
            'Sinnvoll, wenn': 'Ihre Schreibarbeit vor allem E-Mail ist',
          },
        ],
        note: 'Keines davon ersetzt eine systemweite Vervollständigung im Text, und keines wurde gegen Pretype getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann ich Pretype mit Ollama oder LM Studio nutzen?',
            a: 'Ja. Der Hersteller führt einen lokalen Server wie Ollama oder LM Studio unter Einstellungen, API als Alternative zu den eingebauten Modellen auf.',
          },
          {
            q: 'Sind beim Löschen der App auch die Daten weg?',
            a: 'Nein. Die [Deinstallationsschritte](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md) löschen zusätzlich geladene Modelle, den Protokollordner, Caches, Schlüsselbund-Einträge und Berechtigungen. Beachten Sie die Warnung dort: Der Befehl zum Entfernen der Modelle kann Modelle löschen, die andere MLX-Werkzeuge mitnutzen.',
          },
          {
            q: 'Gibt es eine Windows-Version?',
            a: 'Keine ist aufgeführt. Das Projekt nennt macOS 26 auf Apple Silicon.',
          },
          {
            q: 'Kann ich die App in einzelnen Programmen abschalten?',
            a: 'Ja. Über das Menü lässt sie sich pro App oder Website deaktivieren, und laut Hersteller hört sie dort, wo Sie fast nie Vorschläge übernehmen, von selbst auf.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Pretype ist ein aktiv entwickelter, kostenloser und offener Weg zu Textvorschlägen auf einem neueren Mac, ohne dass laut Dokumentation Text standardmäßig an einen Server geht. Der Preis dafür sind ein weitreichender Bedienungshilfen-Zugriff und ein Tipp-Protokoll, das läuft, bis Sie es abschalten. Die App passt zu Nutzern, die diese Einstellung am ersten Tag prüfen; wer strenge Vertraulichkeitspflichten hat, sollte das vorher mit den Zuständigen klären.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[pretype.app/de](https://pretype.app/de/): Funktionen, Anforderungen, Preis; gelesen am 25. Dezember 2026.',
          '[GitHub-Repository und README](https://github.com/nikiomori/Pretype): Lizenz, Installation, Anbieter.',
          '[Datenschutz und Berechtigungen](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md): Protokoll, Netzwerkzugriffe, Deinstallation.',
          '[Modell-Leitfaden](https://github.com/nikiomori/Pretype/blob/main/docs/models.md): Standardmodelle und Sprachgrenzen.',
          '[Versionen](https://github.com/nikiomori/Pretype/releases) und [Meldung 13](https://github.com/nikiomori/Pretype/issues/13): Version 2.11.0 und das gemeldete Feldproblem.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[FluidVoice im Test](/de/power-local-llm/fluidvoice-review): kostenloses Diktat für den Mac.',
          '[VoiceInk im Test](/de/power-local-llm/voiceink-review): bezahltes Mac-Diktat mit lokalen Modellen.',
          '[ThunderAI im Test](/de/power-local-llm/thunderai-review): KI-Hilfe für E-Mail in Thunderbird.',
          '[Verzeichnis lokaler KI-Software](/de/directory): weitere Werkzeuge für lokale KI.',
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
    title: 'Pretype a examen: su diario de escritura viene activo',
    seoTitle: 'Pretype: su diario de escritura viene activado de serie',
    intro: '[Pretype](https://pretype.app/es/) es una app gratuita para Mac con licencia MIT que sugiere texto en el cursor dentro de otras apps, con un modelo que se ejecuta en tu equipo. Antes de instalarla conviene saber que guarda un [diario local](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md) del texto que rodea cada sugerencia. Este análisis se basa en la web, la documentación y el historial de versiones, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Pretype.',
    metaDescription: 'Pretype es un autocompletado gratuito para Mac con modelo local. Revisa antes su diario de escritura activado, los permisos y los idiomas limitados.',
    twitterDescription: 'Análisis de Pretype: autocompletado gratuito para Mac con modelo local. Qué guarda su diario de escritura y qué acceso necesita.',
    audience: 'Usuarios de Mac que quieren sugerencias de IA en cualquier campo de texto y saber qué lee y guarda la app antes de darle acceso.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Pretype análisis',
    targetKeywords: [
      'pretype análisis',
      'pretype mac',
      'pretype app',
      'autocompletado ia local mac',
      'autocompletado en todo macos',
      'alternativa gratis a cotypist',
    ],
    current_models_mentioned: ['Gemma', 'Qwen'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac'],
    leadAnswerBlock: '**Pretype es un autocompletado gratuito y de código abierto para Mac con Apple Silicon y macOS 26; por defecto el modelo se ejecuta en el equipo.** **Según su documentación, además lleva activado de serie un diario en texto plano de lo que rodea tu cursor.**',
    quickAnswerTop: {
      es: {
        question: '¿Envía Pretype lo que escribes a algún sitio?',
        answer: 'Por defecto no, según la [documentación del proyecto](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md): el modelo funciona en tu Mac y la red se usa para descargar modelos y comprobar la versión a diario. Si activas un proveedor en la nube o inicias sesión con ChatGPT, el texto va a ese proveedor.',
        bullets: [
          'Requiere macOS 26 o posterior y un Mac con M1 o superior.',
          'Gratis con licencia MIT y sin cuenta.',
          'En un Mac de 8 GB arranca en modo de palabras, sin modelo para sugerir.',
          'Tab acepta una palabra; Mayús-Tab, la sugerencia entera.',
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
        label: '¿Qué es Pretype?',
        anchor: 'what-is-pretype',
      },
      {
        label: 'Dónde conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Funciones',
        anchor: 'key-features',
      },
      {
        label: 'El diario y el flujo de datos',
        anchor: 'privacy',
      },
      {
        label: 'Límites y dudas abiertas',
        anchor: 'limits',
      },
      {
        label: 'Para quién es',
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
            text: 'Pretype muestra sugerencias atenuadas en el cursor en las apps de Mac, generadas por un modelo local.',
          },
          {
            type: 'plain-terms',
            text: 'Escribes como siempre, aparece una sugerencia y una tecla la acepta; para ello la app necesita permiso para leer el campo donde escribes.',
          },
        ],
        items: [
          'Mantenimiento: la última versión es la [v2.11.0](https://github.com/nikiomori/Pretype/releases) del 12 de noviembre de 2026 y el cambio de código más reciente que hallamos es del 30 de noviembre de 2026.',
          'Diario: activado por defecto, guardado en texto plano en el Mac y borrado al desactivarlo.',
          'Idiomas: según su autor, Pretype no muestra sugerencias en línea en japonés.',
          'Instalación: descarga desde GitHub o Homebrew; según el autor, las versiones están notarizadas por Apple desde la 2.5.0.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la web, la documentación, las versiones y las incidencias del proyecto, consultadas el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido Pretype.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Acceso.** Pretype exige el permiso de Accesibilidad de macOS para leer el campo, captar la tecla de aceptar y escribir el texto. La propia documentación señala que un keylogger pide ese mismo permiso.',
          '**Texto guardado.** Decide si te parece aceptable un registro local de lo que escribes; los ajustes se explican en [El diario y el flujo de datos](#privacy).',
          '**Problema conocido.** Un usuario [informa](https://github.com/nikiomori/Pretype/issues/13) de que Pretype no detecta el campo de texto de la app de ChatGPT para Mac con VoiceOver desactivado; la incidencia seguía abierta al consultarla.',
          '**Alternativas.** Si solo quieres dictado o ayuda con el correo, quizá encaje mejor una herramienta más concreta; consulta [Competidores y alternativas](#vs-alternatives).',
        ],
      },
      overview: {
        id: 'what-is-pretype',
        title: '¿Qué es Pretype?',
        content: [
          '**Pretype es una app de la barra de menús que coloca una sugerencia en el cursor en apps nativas, en apps Electron como VS Code o Slack y en páginas web.** El desarrollador la publica en GitHub bajo la cuenta nikiomori y la presenta como alternativa gratuita e independiente a Cotypist. En el terminal solo actúa en el cuadro de instrucciones de un agente de IA como Claude Code.',
          'El modelo predeterminado depende de la memoria del Mac, según una tabla fija del autor. Su [guía de modelos](https://github.com/nikiomori/Pretype/blob/main/docs/models.md) recoge variantes basadas en Gemma y Qwen y ajustes propios.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: ['**Pretype es gratis y la única plataforma indicada es macOS en Apple Silicon.**'],
        columns: ['Opción', 'Cómo obtenerlo'],
        rows: [
          {
            'Opción': 'Descarga',
            'Cómo obtenerlo': '[Pretype.app.zip](https://github.com/nikiomori/Pretype/releases/latest/download/Pretype.app.zip), descomprime y mueve a Aplicaciones',
          },
          {
            'Opción': 'Homebrew',
            'Cómo obtenerlo': '`brew install nikiomori/tap/pretype`',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[pretype.app/es](https://pretype.app/es/)',
          },
          {
            'Opción': 'Documentación de privacidad',
            'Cómo obtenerlo': '[Privacidad y permisos (en inglés)](https://pretype.app/docs/privacy/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[GitHub](https://github.com/nikiomori/Pretype) (MIT)',
          },
        ],
        note: 'El modelo se descarga aparte en el primer arranque. Las bibliotecas incluidas y los pesos de los modelos tienen sus propias licencias.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        itemHeadings: true,
        content: ['**Pretype solo funciona en Mac recientes con Apple Silicon.**'],
        columns: ['Elemento', 'Lo que indica el autor'],
        rows: [
          {
            Elemento: 'Sistema',
            'Lo que indica el autor': 'macOS 26 o posterior',
          },
          {
            Elemento: 'Chip',
            'Lo que indica el autor': 'Apple Silicon, M1 o superior',
          },
          {
            Elemento: 'Memoria',
            'Lo que indica el autor': 'Bastan 8 GB',
          },
          {
            Elemento: 'Descarga del modelo',
            'Lo que indica el autor': 'Entre 1,5 y 5,3 GB aproximadamente para el modelo predeterminado',
          },
          {
            Elemento: 'Permisos',
            'Lo que indica el autor': 'Accesibilidad obligatorio; Grabación de pantalla y Micrófono solo para funciones opcionales',
          },
        ],
        note: 'En un Mac de 8 GB puedes pasar en los ajustes del completado de palabras a sugerencias de frases completas.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones',
        content: ['**Todo lo que sigue procede del autor; nada se ha probado.**'],
        items: [
          '**Corrección de erratas** en un pequeño aviso sobre la palabra mal escrita, con el corrector de macOS.',
          '**Reescritura** con Opción-Tab para mejorar gramática y redacción, con vista previa.',
          '**Borradores de respuesta** con Opción-Mayús-Tab a partir de la conversación visible.',
          '**Dictado** desactivado por defecto, con los modelos de voz de macOS y un modelo Parakeet opcional.',
          '**Zonas silenciosas:** sin sugerencias en gestores de contraseñas, en la línea de órdenes o con la entrada segura de macOS.',
          '**Pequeñas ayudas:** atajos de emoji y aritmética sencilla.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'El diario y el flujo de datos',
        content: [
          '**Según la [documentación de privacidad](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md), el diario guarda cada sugerencia mostrada, su resultado y hasta 1.000 caracteres antes del cursor y 192 después.** Está en la carpeta Library del usuario, en Application Support, puede llegar a 50 MB y un segundo archivo conserva las correcciones. Pretype lo usa para personalizar en el propio equipo.',
          'Puedes desactivarlo en Ajustes, Personalization, Advanced; la documentación dice que entonces se borra, incluido el texto importado. El texto de pantalla, el portapapeles y las sesiones de agentes figuran como nunca registrados.',
          'Por defecto, la red se usa solo para descargar modelos de Hugging Face, los modelos de voz de Apple si dictas y una comprobación diaria de versión en GitHub que se puede apagar.',
          'Los proveedores en la nube como OpenAI, Anthropic o Google vienen desactivados. Si activas uno para texto, lo anterior al cursor se envía con cada sugerencia; un servidor local como Ollama o LM Studio mantiene los datos en el Mac, según el autor.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del desarrollador. El código es público, pero PromptQuorum no lo ha auditado ni ha observado el tráfico de red.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'Límites y dudas abiertas',
        items: [
          '**Japonés, chino y coreano.** Según el autor, en japonés no hay sugerencias en línea, y en chino y coreano pasan un filtro de confianza porque sin él cuestan más tiempo del que ahorran.',
          '**Árabe y hebreo.** El autor indica baja precisión y ninguna corrección de erratas, porque macOS no tiene diccionario para ellos.',
          '**Precisión y velocidad.** El proyecto publica sus propias mediciones; PromptQuorum no las ha reproducido.',
          '**Responsable.** No encontramos aviso legal ni dirección de empresa; el proyecto se publica desde una cuenta personal de GitHub.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Encaja:** escribes mucho en español, inglés u otro idioma admitido en un Mac reciente y quieres sugerencias sin suscripción.',
          '**Piénsalo bien:** manejas textos confidenciales y no vas a gestionar ni desactivar el diario.',
          '**No es para ti:** Mac con Intel, macOS antiguos, Windows, Linux o móviles.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        columns: ['App', 'Qué cubre', 'Modelo de precio', 'Elígela si'],
        rows: [
          {
            App: '[FluidVoice](/es/power-local-llm/fluidvoice-review)',
            'Qué cubre': 'Dictado en Mac con atajo',
            'Modelo de precio': 'Gratis, GPL-3.0',
            'Elígela si': 'Prefieres hablar en vez de teclear',
          },
          {
            App: '[VoiceInk](/es/power-local-llm/voiceink-review)',
            'Qué cubre': 'Dictado en Mac',
            'Modelo de precio': 'Licencia de pago único, código bajo GPL-3.0',
            'Elígela si': 'Quieres una app de dictado de pago',
          },
          {
            App: '[ThunderAI](/es/power-local-llm/thunderai-review)',
            'Qué cubre': 'Ayuda de IA en Thunderbird',
            'Modelo de precio': 'Complemento gratuito, GPL-3.0',
            'Elígela si': 'Lo que escribes es sobre todo correo',
          },
        ],
        note: 'Ninguna sustituye al autocompletado en línea en todo el sistema, y ninguna se ha comparado en pruebas con Pretype.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puedo usar Pretype con Ollama o LM Studio?',
            a: 'Sí. El autor incluye un servidor local como Ollama o LM Studio entre los proveedores opcionales de Ajustes, API, como alternativa a los modelos integrados.',
          },
          {
            q: '¿Al borrar la app se borran mis datos?',
            a: 'No. Los [pasos de desinstalación](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md) eliminan además los modelos descargados, la carpeta del diario, cachés, claves del llavero y permisos. Atención a la advertencia: la orden para borrar modelos puede eliminar los que comparten otras herramientas MLX.',
          },
          {
            q: '¿Hay versión para Windows?',
            a: 'No figura ninguna. El proyecto indica macOS 26 en Apple Silicon.',
          },
          {
            q: '¿Puedo desactivarla en una app concreta?',
            a: 'Sí. Desde el menú se desactiva por app o por sitio web, y, según el autor, se detiene sola donde casi nunca aceptas sugerencias.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Pretype es una forma gratuita, abierta y en desarrollo activo de tener sugerencias en línea en un Mac reciente sin enviar texto a un servidor por defecto, según su documentación. A cambio pide un acceso amplio de Accesibilidad y mantiene un diario de lo que escribes hasta que lo apagas. Le conviene a quien revise ese ajuste el primer día; si tienes obligaciones estrictas de confidencialidad, consúltalo antes con quien las fije.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[pretype.app/es](https://pretype.app/es/): funciones, requisitos y precio; consultado el 25 de diciembre de 2026.',
          '[Repositorio y README en GitHub](https://github.com/nikiomori/Pretype): licencia, instalación, proveedores.',
          '[Privacidad y permisos](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md): diario, conexiones de red, desinstalación.',
          '[Guía de modelos](https://github.com/nikiomori/Pretype/blob/main/docs/models.md): modelos predeterminados y límites de idioma.',
          '[Versiones](https://github.com/nikiomori/Pretype/releases) e [incidencia 13](https://github.com/nikiomori/Pretype/issues/13): versión 2.11.0 y el problema del campo de texto.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de FluidVoice](/es/power-local-llm/fluidvoice-review): dictado gratuito para Mac.',
          '[Análisis de VoiceInk](/es/power-local-llm/voiceink-review): dictado de pago para Mac con modelos locales.',
          '[Análisis de ThunderAI](/es/power-local-llm/thunderai-review): ayuda de IA para el correo en Thunderbird.',
          '[Directorio de software de IA local](/es/directory): más herramientas de IA local.',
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
    title: 'Test de Pretype : le journal de frappe est activé',
    seoTitle: 'Test Pretype : le journal de frappe est activé d’origine',
    intro: '[Pretype](https://pretype.app) est une application Mac gratuite sous licence MIT qui propose du texte au niveau du curseur dans les autres applications, avec un modèle exécuté sur votre machine. Avant de l\'installer, sachez qu\'elle tient un [journal local](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md) du texte entourant chaque suggestion. Ce test s\'appuie sur le site, la documentation et l\'historique des versions, lus le 25 décembre 2026 ; PromptQuorum n\'a ni installé ni essayé Pretype.',
    metaDescription: 'Pretype est une saisie prédictive gratuite pour Mac avec modèle local. Vérifiez le journal de frappe activé, les accès requis et les langues limitées.',
    twitterDescription: 'Test de Pretype : saisie prédictive gratuite pour Mac avec modèle local. Ce que stocke son journal de frappe et les accès qu’elle exige.',
    audience: 'Utilisateurs de Mac qui veulent des suggestions d’IA dans tous les champs de texte et savoir ce que l’application lit et conserve avant de lui donner accès.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'test Pretype',
    targetKeywords: [
      'pretype avis',
      'pretype mac',
      'pretype application',
      'saisie prédictive ia locale mac',
      'autocomplétion macos globale',
      'alternative gratuite cotypist',
    ],
    current_models_mentioned: ['Gemma', 'Qwen'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac'],
    leadAnswerBlock: '**Pretype est une saisie prédictive gratuite et open source pour les Mac Apple Silicon sous macOS 26 ; par défaut, le modèle tourne sur la machine.** **Selon sa documentation, elle tient aussi, activé d’origine, un journal en texte brut de ce qui entoure votre curseur.**',
    quickAnswerTop: {
      fr: {
        question: 'Pretype envoie-t-elle ce que vous tapez ailleurs ?',
        answer: 'Pas par défaut, selon la [documentation du projet](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md) : le modèle fonctionne sur votre Mac et le réseau sert aux téléchargements de modèles et à une vérification de version quotidienne. Si vous activez un fournisseur en ligne ou vous connectez avec ChatGPT, le texte lui est transmis.',
        bullets: [
          'Exige macOS 26 ou plus récent et un Mac M1 ou supérieur.',
          'Gratuit sous licence MIT, sans compte.',
          'Sur un Mac de 8 Go, elle démarre en mode mots, sans modèle pour suggérer.',
          'Tab accepte un mot ; Maj-Tab la suggestion entière.',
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
        label: 'Qu’est-ce que Pretype ?',
        anchor: 'what-is-pretype',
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
        label: 'Fonctions',
        anchor: 'key-features',
      },
      {
        label: 'Le journal et le flux de données',
        anchor: 'privacy',
      },
      {
        label: 'Limites et points ouverts',
        anchor: 'limits',
      },
      {
        label: 'Pour qui',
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
            text: 'Pretype affiche des suggestions grisées au curseur dans les applications Mac, produites par un modèle local.',
          },
          {
            type: 'plain-terms',
            text: 'Vous tapez normalement, une suggestion apparaît et une touche la valide ; l’application doit pour cela lire le champ où vous écrivez.',
          },
        ],
        items: [
          'Maintenance : la dernière version est la [v2.11.0](https://github.com/nikiomori/Pretype/releases) du 12 novembre 2026 et la modification de code la plus récente trouvée date du 30 novembre 2026.',
          'Journal : activé par défaut, conservé en texte brut sur le Mac et supprimé à la désactivation.',
          'Langues : selon l’auteur, Pretype n’affiche pas de suggestions en ligne en japonais.',
          'Installation : téléchargement depuis GitHub ou Homebrew ; selon l’auteur, les versions sont notariées par Apple depuis la 2.5.0.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après le site, la documentation, les versions et le suivi des problèmes, lus le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré Pretype.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Accès.** Pretype exige l’autorisation Accessibilité de macOS pour lire le champ, capter la touche de validation et saisir le texte. La documentation note elle-même qu’un enregistreur de frappe demande la même autorisation.',
          '**Texte conservé.** Décidez si un relevé local de vos frappes vous convient ; les réglages sont décrits dans [Le journal et le flux de données](#privacy).',
          '**Problème connu.** Un utilisateur [signale](https://github.com/nikiomori/Pretype/issues/13) que Pretype ne détecte pas le champ de saisie de l’application ChatGPT pour Mac quand VoiceOver est désactivé ; le signalement était ouvert à la lecture.',
          '**Alternatives.** Pour la seule dictée ou le seul courrier, un outil plus ciblé peut mieux convenir ; voir [Concurrents et alternatives](#vs-alternatives).',
        ],
      },
      overview: {
        id: 'what-is-pretype',
        title: 'Qu’est-ce que Pretype ?',
        content: [
          '**Pretype est une application de la barre des menus qui place une suggestion au curseur dans les applications natives, les applications Electron comme VS Code ou Slack et les pages web.** Le développeur la publie sur GitHub sous le compte nikiomori et la présente comme une alternative gratuite et indépendante à Cotypist. Dans un terminal, elle n’agit que dans la saisie d’un agent d’IA tel que Claude Code.',
          'Le modèle par défaut dépend de la mémoire du Mac, selon un tableau fixe de l’auteur. Son [guide des modèles](https://github.com/nikiomori/Pretype/blob/main/docs/models.md) recense des versions fondées sur Gemma et Qwen ainsi que des ajustements maison.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: ['**Pretype est gratuit et la seule plateforme indiquée est macOS sur Apple Silicon.**'],
        columns: ['Option', 'Comment l’obtenir'],
        rows: [
          {
            Option: 'Téléchargement',
            'Comment l’obtenir': '[Pretype.app.zip](https://github.com/nikiomori/Pretype/releases/latest/download/Pretype.app.zip), décompresser puis placer dans Applications',
          },
          {
            Option: 'Homebrew',
            'Comment l’obtenir': '`brew install nikiomori/tap/pretype`',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[pretype.app](https://pretype.app) (en anglais)',
          },
          {
            Option: 'Documentation de confidentialité',
            'Comment l’obtenir': '[Confidentialité et autorisations (en anglais)](https://pretype.app/docs/privacy/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub](https://github.com/nikiomori/Pretype) (MIT)',
          },
        ],
        note: 'Le modèle se télécharge à part au premier lancement. Les bibliothèques incluses et les poids des modèles ont leurs propres licences.',
      },
      requirements: {
        id: 'requirements',
        title: 'Configuration requise',
        itemHeadings: true,
        content: ['**Pretype ne fonctionne que sur des Mac Apple Silicon récents.**'],
        columns: ['Élément', 'Indication de l’auteur'],
        rows: [
          {
            'Élément': 'Système',
            'Indication de l’auteur': 'macOS 26 ou plus récent',
          },
          {
            'Élément': 'Puce',
            'Indication de l’auteur': 'Apple Silicon, M1 ou supérieur',
          },
          {
            'Élément': 'Mémoire',
            'Indication de l’auteur': '8 Go suffisent',
          },
          {
            'Élément': 'Téléchargement du modèle',
            'Indication de l’auteur': 'Environ 1,5 à 5,3 Go pour le modèle par défaut',
          },
          {
            'Élément': 'Autorisations',
            'Indication de l’auteur': 'Accessibilité obligatoire ; enregistrement d’écran et micro seulement pour les options',
          },
        ],
        note: 'Sur un Mac de 8 Go, vous pouvez passer dans les réglages de la complétion de mots aux suggestions de phrases entières.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions',
        content: ['**Tout ce qui suit vient de l’auteur ; rien n’a été testé.**'],
        items: [
          '**Correction des fautes de frappe** dans une petite pastille au-dessus du mot, avec le correcteur de macOS.',
          '**Reformulation** par Option-Tab pour la grammaire et la tournure, avec aperçu.',
          '**Brouillons de réponse** par Option-Maj-Tab à partir de la conversation affichée.',
          '**Dictée** désactivée par défaut, avec les modèles vocaux de macOS et un modèle Parakeet en option.',
          '**Zones silencieuses :** aucune suggestion dans les gestionnaires de mots de passe, à l’invite d’un shell ou en saisie sécurisée.',
          '**Petites aides :** raccourcis d’emoji et calculs simples.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Le journal et le flux de données',
        content: [
          '**Selon la [documentation de confidentialité](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md), le journal contient chaque suggestion affichée, son résultat et jusqu’à 1 000 caractères avant le curseur et 192 après.** Il se trouve dans la Bibliothèque de l’utilisateur, sous Application Support, peut atteindre 50 Mo, et un second fichier conserve les corrections. Pretype s’en sert pour personnaliser sur l’appareil.',
          'Vous pouvez le désactiver dans Réglages, Personalization, Advanced ; la documentation indique qu’il est alors supprimé, texte importé compris. Le texte à l’écran, le presse-papiers et les sessions d’agents y sont annoncés comme jamais consignés.',
          'Par défaut, le réseau ne sert qu’à télécharger des modèles depuis Hugging Face, les modèles vocaux d’Apple pour la dictée et à vérifier chaque jour la version sur GitHub, ce qui se désactive.',
          'Les fournisseurs en ligne comme OpenAI, Anthropic ou Google sont désactivés d’origine. Une fois l’un activé pour le texte, ce qui précède le curseur lui est envoyé à chaque suggestion ; un serveur local comme Ollama ou LM Studio garde les données sur le Mac, selon l’auteur.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations du développeur. Le code est public, mais PromptQuorum ne l’a pas audité et n’a pas observé le trafic réseau.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limites et points ouverts',
        items: [
          '**Japonais, chinois et coréen.** Selon l’auteur, pas de suggestions en ligne en japonais ; en chinois et en coréen, elles passent un filtre de confiance, car sans lui elles coûtent plus de temps qu’elles n’en font gagner.',
          '**Arabe et hébreu.** L’auteur signale une faible précision et aucune correction de frappe, faute de dictionnaire dans macOS.',
          '**Précision et vitesse.** Le projet publie ses propres mesures ; PromptQuorum ne les a pas reproduites.',
          '**Éditeur.** Nous n’avons trouvé ni mentions légales ni adresse de société ; le projet est publié depuis un compte GitHub personnel.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Adapté :** vous écrivez beaucoup en français, en anglais ou dans une autre langue prise en charge sur un Mac récent et voulez des suggestions sans abonnement.',
          '**À bien peser :** vous traitez des textes confidentiels et ne comptez ni gérer ni désactiver le journal.',
          '**Pas pour vous :** Mac Intel, anciens macOS, Windows, Linux ou téléphones.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        columns: ['Application', 'Ce qu’elle couvre', 'Modèle tarifaire', 'À choisir si'],
        rows: [
          {
            Application: '[FluidVoice](/fr/power-local-llm/fluidvoice-review)',
            'Ce qu’elle couvre': 'Dictée Mac par raccourci',
            'Modèle tarifaire': 'Gratuit, GPL-3.0',
            'À choisir si': 'Vous voulez surtout parler plutôt que taper',
          },
          {
            Application: '[VoiceInk](/fr/power-local-llm/voiceink-review)',
            'Ce qu’elle couvre': 'Dictée Mac',
            'Modèle tarifaire': 'Licence payante unique, code sous GPL-3.0',
            'À choisir si': 'Vous préférez une app de dictée payante',
          },
          {
            Application: '[ThunderAI](/fr/power-local-llm/thunderai-review)',
            'Ce qu’elle couvre': 'Aide par IA dans Thunderbird',
            'Modèle tarifaire': 'Module gratuit, GPL-3.0',
            'À choisir si': 'Vous écrivez surtout des e-mails',
          },
        ],
        note: 'Aucune ne remplace la complétion en ligne à l’échelle du système, et aucune n’a été comparée par test à Pretype.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Peut-on utiliser Pretype avec Ollama ou LM Studio ?',
            a: 'Oui. L’auteur cite un serveur local comme Ollama ou LM Studio parmi les fournisseurs facultatifs dans Réglages, API, à la place des modèles intégrés.',
          },
          {
            q: 'Supprimer l’application efface-t-il mes données ?',
            a: 'Non. La [procédure de désinstallation](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md) supprime aussi les modèles téléchargés, le dossier du journal, les caches, les clés du trousseau et les autorisations. Attention à l’avertissement : la commande de suppression des modèles peut effacer ceux que d’autres outils MLX partagent.',
          },
          {
            q: 'Existe-t-il une version Windows ?',
            a: 'Aucune n’est indiquée. Le projet mentionne macOS 26 sur Apple Silicon.',
          },
          {
            q: 'Peut-on la couper dans une seule application ?',
            a: 'Oui. Le menu permet de la désactiver par application ou par site, et, selon l’auteur, elle s’arrête d’elle-même là où vous n’acceptez presque jamais ses suggestions.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Pretype est un moyen gratuit, ouvert et activement développé d’obtenir des suggestions en ligne sur un Mac récent sans envoyer de texte à un serveur par défaut, selon sa documentation. La contrepartie : un large accès Accessibilité et un journal de frappe actif tant que vous ne le coupez pas. Elle convient à qui vérifie ce réglage dès le premier jour ; en cas d’obligations strictes de confidentialité, consultez d’abord les responsables.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[pretype.app](https://pretype.app) : fonctions, configuration, prix ; lu le 25 décembre 2026.',
          '[Dépôt GitHub et README](https://github.com/nikiomori/Pretype) : licence, installation, fournisseurs.',
          '[Confidentialité et autorisations](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md) : journal, requêtes réseau, désinstallation.',
          '[Guide des modèles](https://github.com/nikiomori/Pretype/blob/main/docs/models.md) : modèles par défaut et limites de langue.',
          '[Versions](https://github.com/nikiomori/Pretype/releases) et [signalement 13](https://github.com/nikiomori/Pretype/issues/13) : version 2.11.0 et problème de champ signalé.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Test de FluidVoice](/fr/power-local-llm/fluidvoice-review) : dictée gratuite pour Mac.',
          '[Test de VoiceInk](/fr/power-local-llm/voiceink-review) : dictée Mac payante avec modèles locaux.',
          '[Test de ThunderAI](/fr/power-local-llm/thunderai-review) : aide par IA pour les e-mails Thunderbird.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) : d’autres outils d’IA locale.',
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
    title: 'Pretypeレビュー：入力履歴の記録は初期設定でオン',
    seoTitle: 'Pretypeレビュー：入力記録は初期状態でオン',
    intro: '[Pretype](https://pretype.app)は、他のアプリのカーソル位置に文章の候補を表示するMac用の無料アプリです（MITライセンス）。候補はお使いのMac上のモデルが作ります。導入前に知っておきたいのは、候補の前後の文章を[ローカルの記録ファイル](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md)に残す点です。本レビューは2026年12月25日に読んだ公式サイト、ドキュメント、リリース履歴に基づき、PromptQuorumはPretypeをインストールも試用もしていません。',
    metaDescription: 'PretypeはMac用の無料ローカルAI入力補完です。初期状態でオンの入力記録、必要な権限、日本語の候補が出ない点を導入前に確認しましょう。',
    twitterDescription: 'Pretypeレビュー：Mac用の無料ローカルAI入力補完。入力記録に何が残るか、どんな権限が必要かを整理します。',
    audience: 'あらゆる入力欄でAIの候補を使いたいMacユーザーで、権限を与える前に何を読み、何を保存するのかを知りたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Pretype レビュー',
    targetKeywords: ['pretype レビュー', 'pretype mac', 'pretype 日本語', 'mac 入力補完 ローカルai', 'macos 自動補完アプリ', 'cotypist 代替 無料'],
    current_models_mentioned: ['Gemma', 'Qwen'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac'],
    leadAnswerBlock: '**PretypeはApple SiliconとmacOS 26のMac向けの、無料・オープンソースの入力補完アプリで、モデルは標準では端末上で動きます。** **さらにドキュメントによると、カーソル周辺の文章を平文で記録する機能が初期状態でオンです。**',
    quickAnswerTop: {
      ja: {
        question: 'Pretypeは入力内容をどこかに送りますか？',
        answer: '[公式ドキュメント](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md)によれば、標準では送りません。モデルはMac上で動き、通信はモデルの取得と1日1回のバージョン確認に使われます。クラウドの提供元を有効にするか、ChatGPTでサインインすると、文章はその提供元に送られます。',
        bullets: [
          'macOS 26以降とM1以降のMacが必要です。',
          'MITライセンスで無料、アカウント不要です。',
          '8GBのMacでは、候補用モデルを使わない単語補完モードで始まります。',
          'Tabで1語、Shift-Tabで候補全体を確定します。',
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
        label: 'Pretypeとは',
        anchor: 'what-is-pretype',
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
        label: '主な機能',
        anchor: 'key-features',
      },
      {
        label: '入力記録とデータの流れ',
        anchor: 'privacy',
      },
      {
        label: '制限と未確認の点',
        anchor: 'limits',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '競合と代替アプリ',
        anchor: 'vs-alternatives',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: '総評',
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
            text: 'PretypeはMacのアプリ上で、ローカルモデルが作る薄い文字の候補をカーソル位置に表示します。',
          },
          {
            type: 'plain-terms',
            text: '普段どおり入力すると候補が現れ、キーひとつで確定できます。そのために、入力中の欄を読み取る権限が必要です。',
          },
        ],
        items: [
          '保守状況：最新版は2026年11月12日の[v2.11.0](https://github.com/nikiomori/Pretype/releases)で、確認できた最新のコード変更は2026年11月30日です。',
          '入力記録：初期状態でオン。Mac内に平文で保存され、オフにすると削除されます。',
          '言語：開発者によると、日本語では文中の候補は表示されません。',
          '導入：GitHubからの取得かHomebrew。開発者によると、2.5.0以降のリリースはAppleの公証を受けています。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公式サイト、ドキュメント、リリース、課題一覧を2026年12月25日に読んだ内容です。PromptQuorumはPretypeをインストール、実行、測定していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前の確認',
        items: [
          '**権限。** 入力欄を読み、確定キーを受け取り、文章を入力するために、macOSのアクセシビリティ権限が必須です。ドキュメント自体も、キーロガーが求めるのと同じ権限だと明記しています。',
          '**保存される文章。** 入力の記録が手元に残ることを許容できるか決めてください。設定は[入力記録とデータの流れ](#privacy)で説明します。',
          '**既知の不具合。** VoiceOverがオフだとChatGPTのMacアプリの入力欄を認識しないという[ユーザー報告](https://github.com/nikiomori/Pretype/issues/13)があり、確認時点で未解決でした。',
          '**代替。** 音声入力だけ、あるいはメールだけなら、用途を絞ったツールが合う場合もあります。[競合と代替アプリ](#vs-alternatives)を参照してください。',
        ],
      },
      overview: {
        id: 'what-is-pretype',
        title: 'Pretypeとは',
        content: [
          '**Pretypeはメニューバー常駐型のアプリで、ネイティブアプリ、VS CodeやSlackなどのElectronアプリ、Webページのカーソル位置に候補を表示します。** 開発者はGitHubのnikiomoriアカウントで公開し、Cotypistに代わる無料の独立系アプリと位置づけています。ターミナルでは、Claude CodeのようなAIエージェントの入力欄でのみ動きます。',
          '標準のモデルはMacのメモリ量に応じ、開発者の固定の表で選ばれます。[モデル案内](https://github.com/nikiomori/Pretype/blob/main/docs/models.md)にはGemmaやQwenをもとにしたものと独自の追加学習版が載っています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**Pretypeは無料で、記載されている対応環境はApple SiliconのmacOSだけです。**'],
        columns: ['方法', '入手先'],
        rows: [
          {
            '方法': 'ダウンロード',
            '入手先': '[Pretype.app.zip](https://github.com/nikiomori/Pretype/releases/latest/download/Pretype.app.zip)を展開し、アプリケーションフォルダに移動',
          },
          {
            '方法': 'Homebrew',
            '入手先': '`brew install nikiomori/tap/pretype`',
          },
          {
            '方法': '公式サイト',
            '入手先': '[pretype.app](https://pretype.app)（英語）',
          },
          {
            '方法': 'プライバシー資料',
            '入手先': '[プライバシーと権限（英語）](https://pretype.app/docs/privacy/)',
          },
          {
            '方法': 'ソースコード',
            '入手先': '[GitHub](https://github.com/nikiomori/Pretype)（MIT）',
          },
        ],
        note: 'モデルは初回起動時に別途ダウンロードされます。同梱ライブラリとモデルの重みには、それぞれ固有のライセンスがあります。',
      },
      requirements: {
        id: 'requirements',
        title: '動作要件',
        itemHeadings: true,
        content: ['**Pretypeは新しめのApple Silicon搭載Macでのみ動作します。**'],
        columns: ['項目', '開発者の記載'],
        rows: [
          {
            '項目': 'OS',
            '開発者の記載': 'macOS 26以降',
          },
          {
            '項目': 'チップ',
            '開発者の記載': 'Apple Silicon（M1以降）',
          },
          {
            '項目': 'メモリ',
            '開発者の記載': '8GBで足りる',
          },
          {
            '項目': 'モデルの取得',
            '開発者の記載': '標準モデルで約1.5〜5.3GB',
          },
          {
            '項目': '権限',
            '開発者の記載': 'アクセシビリティは必須。画面収録とマイクは追加機能でのみ使用',
          },
        ],
        note: '8GBのMacでは、設定で単語補完から文章の候補表示に切り替えられます。',
      },
      features: {
        id: 'key-features',
        title: '主な機能',
        content: ['**以下はすべて開発者の説明で、検証はしていません。**'],
        items: [
          '**誤字の修正**は、macOSのスペルチェックを使い、単語の上に小さな候補を表示します。',
          '**書き直し**はOption-Tabで文法や表現を整え、事前に確認できます。',
          '**返信の下書き**はOption-Shift-Tabで、画面上の会話から次の文面を作ります。',
          '**音声入力**は初期状態でオフ。macOSの音声モデルを使い、任意でParakeetも選べます。',
          '**停止する場面：** パスワード管理アプリ、シェルの入力行、macOSが安全な入力中と示す間は候補を出しません。',
          '**小さな補助：** 絵文字の短縮入力と簡単な計算。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '入力記録とデータの流れ',
        content: [
          '**[プライバシー資料](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md)によると、記録には表示した候補とその結果に加え、カーソル前の最大1,000文字と後ろの192文字が含まれます。** 保存先はユーザーのライブラリ内のApplication Supportで、最大50MBまで増え、修正内容は別のファイルに残ります。用途は端末上での個人最適化です。',
          '設定のPersonalization、Advancedでオフにでき、取り込んだ文章も含めて削除されると説明されています。画面の文字、クリップボード、エージェントのセッションは記録しないとされています。',
          '標準の通信は、Hugging Faceからのモデル取得、音声入力時のApple音声モデル、そして停止できる1日1回のGitHubのバージョン確認に限られます。',
          'OpenAI、Anthropic、Googleなどのクラウド提供元は初期状態でオフです。文章用に有効にすると、候補のたびにカーソル前の文章が送られます。OllamaやLM Studioのようなローカルサーバーなら、データはMacに留まると開発者は述べています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'いずれも開発者の説明です。ソースは公開されていますが、PromptQuorumはコードを監査しておらず、通信も観測していません。',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: '制限と未確認の点',
        items: [
          '**日本語では候補が出ません。** 開発者の評価では、日本語は最初の単語が当たる割合が低く、誤った候補を読む時間のほうが大きいためとされます。誤字修正、返信の下書き、音声入力は日本語でも使えると説明されています。中国語と韓国語の候補は確信度フィルターを通ります。',
          '**アラビア語とヘブライ語。** 精度が低く、macOSに辞書がないため誤字修正はないと説明されています。',
          '**精度と速度。** 開発者独自の測定値が公開されていますが、PromptQuorumは再現していません。',
          '**運営者。** 運営者の住所や法的表記は見つからず、個人のGitHubアカウントで公開されています。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**向いている：** 新しいMacで英語などの対応言語を多く書き、サブスクなしで候補を使いたい人。',
          '**慎重に：** 機密性の高い文章を扱い、記録の管理や停止をするつもりがない人。',
          '**向かない：** 日本語の入力補完が目的の人、Intel Mac、古いmacOS、Windows、Linux、スマートフォンの利用者。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合と代替アプリ',
        itemHeadings: true,
        columns: ['アプリ', '対象', '価格形態', '選ぶ場面'],
        rows: [
          {
            'アプリ': '[FluidVoice](/ja/power-local-llm/fluidvoice-review)',
            '対象': 'ホットキーで使うMacの音声入力',
            '価格形態': '無料、GPL-3.0',
            '選ぶ場面': 'キー入力より話して書きたい',
          },
          {
            'アプリ': '[VoiceInk](/ja/power-local-llm/voiceink-review)',
            '対象': 'Macの音声入力',
            '価格形態': '有料の買い切り、ソースはGPL-3.0',
            '選ぶ場面': '有料の音声入力アプリを選びたい',
          },
          {
            'アプリ': '[ThunderAI](/ja/power-local-llm/thunderai-review)',
            '対象': 'Thunderbird内のAI支援',
            '価格形態': '無料アドオン、GPL-3.0',
            '選ぶ場面': '書く作業の中心がメール',
          },
        ],
        note: 'いずれもシステム全体の文中補完の代わりにはならず、Pretypeと比較検証もしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'OllamaやLM Studioと一緒に使えますか？',
            a: 'はい。開発者は、内蔵モデルの代わりに使える任意の提供元として、設定のAPIにOllamaやLM Studioなどのローカルサーバーを挙げています。',
          },
          {
            q: 'アプリを削除すればデータも消えますか？',
            a: 'いいえ。[アンインストール手順](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md)では、取得したモデル、記録フォルダ、キャッシュ、キーチェーンの鍵、権限も削除します。モデル削除のコマンドは他のMLXツールと共有するモデルまで消す可能性があると注意書きがあります。',
          },
          {
            q: 'Windows版はありますか？',
            a: '記載はありません。プロジェクトはApple SiliconのmacOS 26を示しています。',
          },
          {
            q: '特定のアプリだけ止められますか？',
            a: 'はい。メニューからアプリやサイトごとに無効にでき、開発者によると、候補をほとんど使わない場所では自動的に控えます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Pretypeは、ドキュメントによれば標準では文章をサーバーに送らずに、新しいMacで文中の候補を使える、無料で開発の続くオープンなアプリです。引き換えに広いアクセシビリティ権限が必要で、停止するまで入力の記録が残ります。初日にこの設定を確認できる人向けです。日本語の補完を期待する人には合いません。厳しい守秘義務がある場合は、先に担当者に確認してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[pretype.app](https://pretype.app)：機能、要件、価格（2026年12月25日閲覧）。',
          '[GitHubリポジトリとREADME](https://github.com/nikiomori/Pretype)：ライセンス、導入、提供元。',
          '[プライバシーと権限](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md)：記録、通信、アンインストール。',
          '[モデル案内](https://github.com/nikiomori/Pretype/blob/main/docs/models.md)：標準モデルと言語の制限。',
          '[リリース](https://github.com/nikiomori/Pretype/releases)と[課題13](https://github.com/nikiomori/Pretype/issues/13)：バージョン2.11.0と報告された不具合。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[FluidVoiceレビュー](/ja/power-local-llm/fluidvoice-review)：Mac向けの無料音声入力。',
          '[VoiceInkレビュー](/ja/power-local-llm/voiceink-review)：ローカルモデルを使う有料の音声入力。',
          '[ThunderAIレビュー](/ja/power-local-llm/thunderai-review)：ThunderbirdのメールAI支援。',
          '[ローカルAIソフトウェア一覧](/ja/directory)：ほかのローカルAIツール。',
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
    title: 'Pretype em análise: o diário de digitação vem ligado',
    seoTitle: 'Pretype: o diário de digitação já vem ligado de fábrica',
    intro: 'O [Pretype](https://pretype.app) é um app gratuito para Mac, sob licença MIT, que sugere texto no cursor dentro de outros apps usando um modelo que roda no seu computador. Antes de instalar, saiba que ele mantém um [diário local](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md) do texto ao redor de cada sugestão. Esta análise se baseia no site, na documentação e no histórico de versões, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Pretype.',
    metaDescription: 'Pretype é um autocompletar gratuito para Mac com modelo local. Veja antes o diário de digitação ligado por padrão, as permissões e os idiomas.',
    twitterDescription: 'Análise do Pretype: autocompletar gratuito para Mac com modelo local. O que o diário de digitação guarda e que acesso o app exige.',
    audience: 'Usuários de Mac que querem sugestões de IA em qualquer campo de texto e saber o que o app lê e guarda antes de liberar o acesso.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Pretype',
    targetKeywords: [
      'pretype análise',
      'pretype mac',
      'pretype app',
      'autocompletar ia local mac',
      'autocompletar em todo o macos',
      'alternativa grátis ao cotypist',
    ],
    current_models_mentioned: ['Gemma', 'Qwen'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac'],
    leadAnswerBlock: '**O Pretype é um autocompletar gratuito e de código aberto para Macs com Apple Silicon e macOS 26; por padrão o modelo roda no próprio computador.** **Segundo a documentação, ele também mantém, já ligado de fábrica, um diário em texto simples do que está ao redor do seu cursor.**',
    quickAnswerTop: {
      pt: {
        question: 'O Pretype envia o que você digita para algum lugar?',
        answer: 'Por padrão não, segundo a [documentação do projeto](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md): o modelo roda no seu Mac e a rede é usada para baixar modelos e verificar a versão uma vez por dia. Se você ativar um provedor na nuvem ou entrar com o ChatGPT, o texto vai para esse provedor.',
        bullets: [
          'Exige macOS 26 ou posterior e um Mac com M1 ou superior.',
          'Gratuito sob licença MIT, sem conta.',
          'Em um Mac de 8 GB começa no modo de palavras, sem modelo para sugerir.',
          'Tab aceita uma palavra; Shift-Tab, a sugestão inteira.',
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
        label: 'O que é o Pretype?',
        anchor: 'what-is-pretype',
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
        label: 'Recursos',
        anchor: 'key-features',
      },
      {
        label: 'O diário e o fluxo de dados',
        anchor: 'privacy',
      },
      {
        label: 'Limites e pontos em aberto',
        anchor: 'limits',
      },
      {
        label: 'Para quem serve',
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
            text: 'O Pretype mostra sugestões esmaecidas no cursor em apps do Mac, geradas por um modelo local.',
          },
          {
            type: 'plain-terms',
            text: 'Você digita como sempre, surge uma sugestão e uma tecla a aceita; para isso o app precisa ler o campo onde você escreve.',
          },
        ],
        items: [
          'Manutenção: a versão mais recente é a [v2.11.0](https://github.com/nikiomori/Pretype/releases), de 12 de novembro de 2026, e a alteração de código mais nova que achamos é de 30 de novembro de 2026.',
          'Diário: ligado por padrão, guardado em texto simples no Mac e apagado quando desligado.',
          'Idiomas: segundo o autor, o Pretype não mostra sugestões em linha em japonês.',
          'Instalação: download pelo GitHub ou Homebrew; segundo o autor, as versões são notarizadas pela Apple desde a 2.5.0.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado no site, na documentação, nas versões e nas issues do projeto, lidos em 25 de dezembro de 2026. O PromptQuorum não instalou, executou nem mediu o Pretype.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Acesso.** O Pretype exige a permissão de Acessibilidade do macOS para ler o campo, captar a tecla de aceitar e digitar o texto. A própria documentação observa que um keylogger pede a mesma permissão.',
          '**Texto armazenado.** Decida se um registro local da sua digitação é aceitável; os ajustes estão em [O diário e o fluxo de dados](#privacy).',
          '**Problema conhecido.** Um usuário [relata](https://github.com/nikiomori/Pretype/issues/13) que o Pretype não detecta o campo de texto do app ChatGPT para Mac com o VoiceOver desligado; o relato estava aberto quando lemos.',
          '**Alternativas.** Só para ditado ou só para e-mail, uma ferramenta mais específica pode servir melhor; veja [Concorrentes e alternativas](#vs-alternatives).',
        ],
      },
      overview: {
        id: 'what-is-pretype',
        title: 'O que é o Pretype?',
        content: [
          '**O Pretype é um app de barra de menus que coloca uma sugestão no cursor em apps nativos, apps Electron como VS Code ou Slack e páginas web.** O desenvolvedor o publica no GitHub na conta nikiomori e o apresenta como alternativa gratuita e independente ao Cotypist. No terminal, ele só atua no prompt de um agente de IA como o Claude Code.',
          'O modelo padrão depende da memória do Mac, segundo uma tabela fixa do autor. O [guia de modelos](https://github.com/nikiomori/Pretype/blob/main/docs/models.md) lista versões baseadas em Gemma e Qwen e ajustes próprios.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: ['**O Pretype é gratuito e a única plataforma indicada é macOS em Apple Silicon.**'],
        columns: ['Opção', 'Como obter'],
        rows: [
          {
            'Opção': 'Download',
            'Como obter': '[Pretype.app.zip](https://github.com/nikiomori/Pretype/releases/latest/download/Pretype.app.zip), descompacte e mova para Aplicativos',
          },
          {
            'Opção': 'Homebrew',
            'Como obter': '`brew install nikiomori/tap/pretype`',
          },
          {
            'Opção': 'Site',
            'Como obter': '[pretype.app](https://pretype.app) (em inglês)',
          },
          {
            'Opção': 'Documentação de privacidade',
            'Como obter': '[Privacidade e permissões (em inglês)](https://pretype.app/docs/privacy/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub](https://github.com/nikiomori/Pretype) (MIT)',
          },
        ],
        note: 'O modelo é baixado à parte na primeira execução. As bibliotecas incluídas e os pesos dos modelos têm licenças próprias.',
      },
      requirements: {
        id: 'requirements',
        title: 'Requisitos',
        itemHeadings: true,
        content: ['**O Pretype só roda em Macs recentes com Apple Silicon.**'],
        columns: ['Item', 'O que o autor informa'],
        rows: [
          {
            Item: 'Sistema',
            'O que o autor informa': 'macOS 26 ou posterior',
          },
          {
            Item: 'Chip',
            'O que o autor informa': 'Apple Silicon, M1 ou superior',
          },
          {
            Item: 'Memória',
            'O que o autor informa': '8 GB bastam',
          },
          {
            Item: 'Download do modelo',
            'O que o autor informa': 'Cerca de 1,5 a 5,3 GB para o modelo padrão',
          },
          {
            Item: 'Permissões',
            'O que o autor informa': 'Acessibilidade obrigatória; Gravação de Tela e Microfone só para recursos opcionais',
          },
        ],
        note: 'Em um Mac de 8 GB você pode trocar nos ajustes a conclusão de palavras por sugestões de frases inteiras.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos',
        content: ['**Tudo a seguir vem do autor; nada foi testado.**'],
        items: [
          '**Correção de erros de digitação** em um balão sobre a palavra, com o corretor do macOS.',
          '**Reescrita** com Option-Tab para gramática e fraseado, com prévia.',
          '**Rascunhos de resposta** com Option-Shift-Tab a partir da conversa na tela.',
          '**Ditado** desligado por padrão, com os modelos de voz do macOS e um modelo Parakeet opcional.',
          '**Zonas silenciosas:** sem sugestões em gerenciadores de senhas, no prompt do shell ou durante entrada segura.',
          '**Ajudas pequenas:** atalhos de emoji e contas simples.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'O diário e o fluxo de dados',
        content: [
          '**Segundo a [documentação de privacidade](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md), o diário guarda cada sugestão exibida, o resultado e até 1.000 caracteres antes do cursor e 192 depois.** Ele fica na Biblioteca do usuário, em Application Support, pode chegar a 50 MB, e um segundo arquivo guarda as correções. O Pretype o usa para personalização no próprio aparelho.',
          'É possível desligá-lo em Ajustes, Personalization, Advanced; a documentação diz que então ele é apagado, inclusive o texto importado. Texto da tela, área de transferência e sessões de agentes constam como nunca registrados.',
          'Por padrão, a rede serve só para baixar modelos do Hugging Face, os modelos de voz da Apple no ditado e para uma checagem diária de versão no GitHub, que pode ser desligada.',
          'Provedores na nuvem como OpenAI, Anthropic ou Google vêm desligados. Com um deles ativo para texto, o que vem antes do cursor é enviado a cada sugestão; um servidor local como Ollama ou LM Studio mantém os dados no Mac, segundo o autor.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do desenvolvedor. O código é público, mas o PromptQuorum não o auditou nem observou o tráfego de rede.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limites e pontos em aberto',
        items: [
          '**Japonês, chinês e coreano.** Segundo o autor, não há sugestões em linha em japonês, e em chinês e coreano elas passam por um filtro de confiança, pois sem ele custam mais tempo do que poupam.',
          '**Árabe e hebraico.** O autor relata baixa precisão e nenhuma correção de digitação, por falta de dicionário no macOS.',
          '**Precisão e velocidade.** O projeto publica medições próprias; o PromptQuorum não as reproduziu.',
          '**Responsável.** Não encontramos aviso legal nem endereço de empresa; o projeto é publicado por uma conta pessoal no GitHub.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Combina:** você escreve muito em português, inglês ou outro idioma atendido em um Mac recente e quer sugestões sem assinatura.',
          '**Pense bem:** você lida com textos confidenciais e não vai gerenciar nem desligar o diário.',
          '**Não serve:** Macs com Intel, macOS antigo, Windows, Linux ou celulares.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        columns: ['App', 'O que cobre', 'Modelo de preço', 'Escolha se'],
        rows: [
          {
            App: '[FluidVoice](/pt/power-local-llm/fluidvoice-review)',
            'O que cobre': 'Ditado no Mac por atalho',
            'Modelo de preço': 'Grátis, GPL-3.0',
            'Escolha se': 'Você quer falar em vez de digitar',
          },
          {
            App: '[VoiceInk](/pt/power-local-llm/voiceink-review)',
            'O que cobre': 'Ditado no Mac',
            'Modelo de preço': 'Licença paga única, código sob GPL-3.0',
            'Escolha se': 'Você prefere um app de ditado pago',
          },
          {
            App: '[ThunderAI](/pt/power-local-llm/thunderai-review)',
            'O que cobre': 'Ajuda de IA no Thunderbird',
            'Modelo de preço': 'Complemento grátis, GPL-3.0',
            'Escolha se': 'Sua escrita é principalmente e-mail',
          },
        ],
        note: 'Nenhum substitui o autocompletar em linha no sistema todo, e nenhum foi comparado em teste com o Pretype.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Posso usar o Pretype com Ollama ou LM Studio?',
            a: 'Sim. O autor lista um servidor local como Ollama ou LM Studio entre os provedores opcionais em Ajustes, API, como alternativa aos modelos embutidos.',
          },
          {
            q: 'Apagar o app apaga meus dados?',
            a: 'Não. Os [passos de desinstalação](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md) também removem modelos baixados, a pasta do diário, caches, chaves do chaveiro e permissões. Atenção ao aviso: o comando que remove modelos pode apagar os que outras ferramentas MLX compartilham.',
          },
          {
            q: 'Existe versão para Windows?',
            a: 'Nenhuma é listada. O projeto informa macOS 26 em Apple Silicon.',
          },
          {
            q: 'Dá para desligá-lo em um app só?',
            a: 'Sim. Pelo menu ele é desativado por app ou site, e, segundo o autor, para sozinho onde você quase nunca aceita sugestões.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Pretype é um jeito gratuito, aberto e em desenvolvimento ativo de ter sugestões em linha em um Mac recente sem enviar texto a um servidor por padrão, segundo a documentação. Em troca, pede amplo acesso de Acessibilidade e mantém um diário da digitação até você desligá-lo. Serve a quem confere esse ajuste no primeiro dia; quem tem deveres rígidos de confidencialidade deve consultar antes os responsáveis.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[pretype.app](https://pretype.app): recursos, requisitos, preço; lido em 25 de dezembro de 2026.',
          '[Repositório e README no GitHub](https://github.com/nikiomori/Pretype): licença, instalação, provedores.',
          '[Privacidade e permissões](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md): diário, conexões de rede, desinstalação.',
          '[Guia de modelos](https://github.com/nikiomori/Pretype/blob/main/docs/models.md): modelos padrão e limites de idioma.',
          '[Versões](https://github.com/nikiomori/Pretype/releases) e [issue 13](https://github.com/nikiomori/Pretype/issues/13): versão 2.11.0 e o problema relatado.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do FluidVoice](/pt/power-local-llm/fluidvoice-review): ditado gratuito para Mac.',
          '[Análise do VoiceInk](/pt/power-local-llm/voiceink-review): ditado pago no Mac com modelos locais.',
          '[Análise do ThunderAI](/pt/power-local-llm/thunderai-review): ajuda de IA para e-mail no Thunderbird.',
          '[Diretório de software de IA local](/pt/directory): mais ferramentas de IA local.',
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
    title: 'مراجعة Pretype: سجل الكتابة مفعّل افتراضيًا',
    seoTitle: 'مراجعة Pretype: سجل الكتابة على Mac مفعّل افتراضيًا',
    intro: '[Pretype](https://pretype.app) تطبيق مجاني لنظام Mac برخصة MIT يقترح نصًا عند المؤشر داخل التطبيقات الأخرى، بنموذج يعمل على جهازك. قبل تثبيته اعلم أنه يحتفظ [بسجل محلي](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md) للنص المحيط بكل اقتراح. تستند هذه المراجعة إلى الموقع والتوثيق وسجل الإصدارات كما قُرئت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum تطبيق Pretype ولم يختبره.',
    metaDescription: 'Pretype أداة إكمال كتابة مجانية لنظام Mac بنموذج محلي. تحقق أولًا من سجل الكتابة المفعّل افتراضيًا وأذونات الوصول وحدود اللغات.',
    twitterDescription: 'مراجعة Pretype: إكمال كتابة مجاني على Mac بنموذج محلي. ماذا يخزن سجل الكتابة وأي أذونات يحتاج.',
    audience: 'مستخدمو Mac الذين يريدون اقتراحات بالذكاء الاصطناعي في أي حقل نصي ويودّون معرفة ما يقرؤه التطبيق ويخزنه قبل منحه الوصول.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Pretype',
    targetKeywords: [
      'مراجعة pretype',
      'pretype mac',
      'تطبيق pretype',
      'إكمال تلقائي محلي لنظام mac',
      'ذكاء اصطناعي محلي للكتابة',
      'بديل cotypist مجاني',
    ],
    current_models_mentioned: ['Gemma', 'Qwen'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac'],
    leadAnswerBlock: '**Pretype أداة إكمال كتابة مجانية مفتوحة المصدر لأجهزة Mac بمعالج Apple Silicon ونظام macOS 26، ويعمل النموذج افتراضيًا على الجهاز.** **ويذكر توثيقه أنه يكتب أيضًا سجلًا بنص عادي لما حول المؤشر، وهو مفعّل من البداية.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يرسل Pretype ما تكتبه إلى أي مكان؟',
        answer: 'ليس افتراضيًا بحسب [توثيق المشروع](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md): يعمل النموذج على جهاز Mac، وتُستخدم الشبكة لتنزيل النماذج وفحص الإصدار يوميًا. وإذا فعّلت مزودًا سحابيًا أو سجّلت الدخول عبر ChatGPT فسيذهب النص إلى ذلك المزود.',
        bullets: [
          'يتطلب macOS 26 أو أحدث وجهاز Mac بمعالج M1 أو أحدث.',
          'مجاني برخصة MIT ودون حساب.',
          'على Mac بذاكرة 8 GB يبدأ بوضع إكمال الكلمات دون نموذج للاقتراح.',
          'مفتاح Tab يقبل كلمة، وShift-Tab يقبل الاقتراح كله.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'الإجابة السريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'قبل التثبيت',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Pretype؟',
        anchor: 'what-is-pretype',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'الميزات',
        anchor: 'key-features',
      },
      {
        label: 'السجل وتدفق البيانات',
        anchor: 'privacy',
      },
      {
        label: 'الحدود وما لم يُتحقق منه',
        anchor: 'limits',
      },
      {
        label: 'لمن يناسب',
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
            text: 'يعرض Pretype اقتراحات باهتة عند المؤشر في تطبيقات Mac ينتجها نموذج محلي.',
          },
          {
            type: 'plain-terms',
            text: 'تكتب كالمعتاد فيظهر اقتراح وتقبله بمفتاح واحد، ولهذا يحتاج التطبيق إلى قراءة الحقل الذي تكتب فيه.',
          },
        ],
        items: [
          'الصيانة: أحدث إصدار هو [v2.11.0](https://github.com/nikiomori/Pretype/releases) بتاريخ 12 نوفمبر 2026، وآخر تغيير في الشيفرة وجدناه بتاريخ 30 نوفمبر 2026.',
          'السجل: مفعّل افتراضيًا، ويُحفظ نصًا عاديًا على Mac، ويُحذف عند إيقافه.',
          'اللغات: يقول المطوّر إن Pretype لا يعرض اقتراحات داخل النص باليابانية.',
          'التثبيت: تنزيل من GitHub أو عبر Homebrew، ويقول المطوّر إن Apple توثّق الإصدارات منذ 2.5.0.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى الموقع والتوثيق والإصدارات وقائمة المشكلات كما قُرئت في 25 ديسمبر 2026. لم يثبّت PromptQuorum تطبيق Pretype ولم يشغّله ولم يقسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**الوصول.** يتطلب Pretype إذن إمكانية الوصول في macOS لقراءة الحقل والتقاط مفتاح القبول وكتابة النص. ويشير التوثيق نفسه إلى أن برامج تسجيل المفاتيح تطلب الإذن ذاته.',
          '**النص المخزَّن.** قرّر هل يناسبك وجود سجل محلي لما تكتبه، وتجد الإعدادات في [السجل وتدفق البيانات](#privacy).',
          '**مشكلة معروفة.** [يُبلغ](https://github.com/nikiomori/Pretype/issues/13) أحد المستخدمين أن Pretype لا يكتشف حقل الإدخال في تطبيق ChatGPT على Mac عند إيقاف VoiceOver، وكان البلاغ مفتوحًا وقت القراءة.',
          '**البدائل.** للإملاء فقط أو للبريد فقط قد تناسبك أداة أضيق، راجع [المنافسون والبدائل](#vs-alternatives).',
        ],
      },
      overview: {
        id: 'what-is-pretype',
        title: 'ما هو Pretype؟',
        content: [
          '**Pretype تطبيق في شريط القوائم يضع اقتراحًا عند المؤشر في التطبيقات الأصلية وتطبيقات Electron مثل VS Code وSlack وصفحات الويب.** ينشره المطوّر على GitHub باسم الحساب nikiomori ويقدمه بديلًا مجانيًا ومستقلًا عن Cotypist. وفي الطرفية يعمل فقط داخل حقل إدخال وكيل ذكاء اصطناعي مثل Claude Code.',
          'يُختار النموذج الافتراضي حسب ذاكرة الجهاز من جدول ثابت للمطوّر، ويذكر [دليل النماذج](https://github.com/nikiomori/Pretype/blob/main/docs/models.md) نسخًا مبنية على Gemma وQwen وضبطًا خاصًا به.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: ['**Pretype مجاني، والمنصة المذكورة الوحيدة هي macOS على Apple Silicon.**'],
        columns: ['الخيار', 'طريقة الحصول'],
        rows: [
          {
            'الخيار': 'تنزيل',
            'طريقة الحصول': '[Pretype.app.zip](https://github.com/nikiomori/Pretype/releases/latest/download/Pretype.app.zip)، ثم فك الضغط وانقله إلى مجلد التطبيقات',
          },
          {
            'الخيار': 'Homebrew',
            'طريقة الحصول': '`brew install nikiomori/tap/pretype`',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[pretype.app](https://pretype.app) (بالإنجليزية)',
          },
          {
            'الخيار': 'توثيق الخصوصية',
            'طريقة الحصول': '[الخصوصية والأذونات (بالإنجليزية)](https://pretype.app/docs/privacy/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[GitHub](https://github.com/nikiomori/Pretype) (MIT)',
          },
        ],
        note: 'يُنزَّل النموذج منفصلًا عند أول تشغيل، وللمكتبات المضمنة وأوزان النماذج تراخيصها الخاصة.',
      },
      requirements: {
        id: 'requirements',
        title: 'المتطلبات',
        itemHeadings: true,
        content: ['**يعمل Pretype فقط على أجهزة Mac الحديثة بمعالج Apple Silicon.**'],
        columns: ['البند', 'ما يذكره المطوّر'],
        rows: [
          {
            'البند': 'النظام',
            'ما يذكره المطوّر': 'macOS 26 أو أحدث',
          },
          {
            'البند': 'المعالج',
            'ما يذكره المطوّر': 'Apple Silicon، من M1 فأحدث',
          },
          {
            'البند': 'الذاكرة',
            'ما يذكره المطوّر': 'تكفي 8 GB',
          },
          {
            'البند': 'تنزيل النموذج',
            'ما يذكره المطوّر': 'نحو 1.5 إلى 5.3 GB للنموذج الافتراضي',
          },
          {
            'البند': 'الأذونات',
            'ما يذكره المطوّر': 'إمكانية الوصول إلزامية؛ تسجيل الشاشة والميكروفون للميزات الاختيارية فقط',
          },
        ],
        note: 'على Mac بذاكرة 8 GB يمكنك التبديل في الإعدادات من إكمال الكلمات إلى اقتراح الجمل.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات',
        content: ['**كل ما يلي من قول المطوّر ولم يُختبر.**'],
        items: [
          '**تصحيح الأخطاء الإملائية** في فقاعة فوق الكلمة عبر مدقق macOS.',
          '**إعادة الصياغة** بمفتاحي Option-Tab لتحسين النحو والأسلوب مع معاينة.',
          '**مسودات الرد** بمفاتيح Option-Shift-Tab من المحادثة الظاهرة على الشاشة.',
          '**الإملاء** متوقف افتراضيًا، ويستخدم نماذج الكلام في macOS مع نموذج Parakeet اختياري.',
          '**مناطق صامتة:** لا اقتراحات في مديري كلمات المرور أو موجّه الطرفية أو أثناء الإدخال الآمن.',
          '**مساعدات صغيرة:** اختصارات الرموز التعبيرية وحساب بسيط.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'السجل وتدفق البيانات',
        content: [
          '**بحسب [توثيق الخصوصية](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md) يحفظ السجل كل اقتراح ظهر ونتيجته وما يصل إلى 1,000 حرف قبل المؤشر و192 بعده.** ويقع في مكتبة المستخدم ضمن Application Support، وقد يبلغ 50 MB، ويحتفظ ملف ثانٍ بالتصحيحات، ويُستخدم للتخصيص على الجهاز.',
          'يمكنك إيقافه من الإعدادات ثم Personalization ثم Advanced، ويقول التوثيق إنه يُحذف حينها مع أي نص مستورد. أما نص الشاشة والحافظة وجلسات الوكلاء فمذكورة على أنها لا تُسجَّل أبدًا.',
          'افتراضيًا تقتصر الشبكة على تنزيل النماذج من Hugging Face ونماذج كلام Apple عند الإملاء وفحص يومي للإصدار في GitHub يمكن إيقافه.',
          'المزودون السحابيون مثل OpenAI وAnthropic وGoogle متوقفون افتراضيًا. وعند تفعيل أحدهم للنص يُرسل ما قبل المؤشر مع كل اقتراح؛ أما الخادم المحلي مثل Ollama أو LM Studio فيُبقي البيانات على Mac بحسب المطوّر.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المطوّر. الشيفرة منشورة، لكن PromptQuorum لم يدققها ولم يراقب حركة الشبكة.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: 'الحدود وما لم يُتحقق منه',
        items: [
          '**العربية.** يذكر المطوّر أن دقة الاقتراحات بالعربية منخفضة، وأن تصحيح الأخطاء داخل النص لا يعمل لعدم وجود قاموس عربي في macOS. توقّع فائدة أقل بكثير مما في الإنجليزية.',
          '**اليابانية والصينية والكورية.** لا اقتراحات داخل النص باليابانية، وتمر اقتراحات الصينية والكورية عبر مرشّح ثقة.',
          '**الدقة والسرعة.** ينشر المشروع قياساته الخاصة ولم يُعِد PromptQuorum إنتاجها.',
          '**المشغّل.** لم نجد بيانًا قانونيًا أو عنوان شركة؛ المشروع منشور من حساب GitHub شخصي.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**مناسب:** تكتب كثيرًا بالإنجليزية أو بلغة مدعومة أخرى على Mac حديث وتريد اقتراحات دون اشتراك.',
          '**فكّر جيدًا:** تتعامل مع نصوص سرية ولا تنوي إدارة السجل أو إيقافه.',
          '**غير مناسب:** أجهزة Mac بمعالج Intel أو إصدارات macOS القديمة أو Windows أو Linux أو الهواتف.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        columns: ['التطبيق', 'نطاقه', 'نموذج السعر', 'اختره إذا'],
        rows: [
          {
            'التطبيق': '[FluidVoice](/ar/power-local-llm/fluidvoice-review)',
            'نطاقه': 'إملاء على Mac باختصار لوحة المفاتيح',
            'نموذج السعر': 'مجاني، GPL-3.0',
            'اختره إذا': 'تفضل التحدث على الكتابة',
          },
          {
            'التطبيق': '[VoiceInk](/ar/power-local-llm/voiceink-review)',
            'نطاقه': 'إملاء على Mac',
            'نموذج السعر': 'رخصة مدفوعة لمرة واحدة، المصدر برخصة GPL-3.0',
            'اختره إذا': 'تفضل تطبيق إملاء مدفوعًا',
          },
          {
            'التطبيق': '[ThunderAI](/ar/power-local-llm/thunderai-review)',
            'نطاقه': 'مساعدة بالذكاء الاصطناعي داخل Thunderbird',
            'نموذج السعر': 'إضافة مجانية، GPL-3.0',
            'اختره إذا': 'كتابتك في معظمها بريد إلكتروني',
          },
        ],
        note: 'لا يغني أيٌّ منها عن الإكمال داخل النص على مستوى النظام، ولم يُقارن أيٌّ منها باختبار مع Pretype.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكن استخدام Pretype مع Ollama أو LM Studio؟',
            a: 'نعم. يذكر المطوّر خادمًا محليًا مثل Ollama أو LM Studio ضمن المزودين الاختياريين في الإعدادات ثم API بديلًا عن النماذج المدمجة.',
          },
          {
            q: 'هل يحذف حذف التطبيق بياناتي؟',
            a: 'لا. تشمل [خطوات إلغاء التثبيت](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md) حذف النماذج المنزّلة ومجلد السجل وذاكرة التخزين المؤقت ومفاتيح Keychain والأذونات. وانتبه للتحذير هناك: قد يحذف أمر إزالة النماذج نماذج تتشاركها أدوات MLX أخرى.',
          },
          {
            q: 'هل توجد نسخة لنظام Windows؟',
            a: 'لا توجد نسخة مذكورة؛ يذكر المشروع macOS 26 على Apple Silicon.',
          },
          {
            q: 'هل يمكن إيقافه في تطبيق واحد؟',
            a: 'نعم. يمكن تعطيله لكل تطبيق أو موقع من القائمة، ويقول المطوّر إنه يتوقف من تلقاء نفسه حيث نادرًا ما تقبل اقتراحاته.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Pretype طريقة مجانية ومفتوحة ونشطة التطوير للحصول على اقتراحات داخل النص على Mac حديث دون إرسال النص إلى خادم افتراضيًا بحسب توثيقه. وثمن ذلك إذن وصول واسع وسجل للكتابة يبقى مفعّلًا حتى توقفه. يناسب من يتحقق من هذا الإعداد في اليوم الأول، ومن عليه التزامات سرية صارمة فليراجع المسؤولين عنها أولًا.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[pretype.app](https://pretype.app): الميزات والمتطلبات والسعر، قُرئ في 25 ديسمبر 2026.',
          '[مستودع GitHub وملف README](https://github.com/nikiomori/Pretype): الرخصة والتثبيت والمزودون.',
          '[الخصوصية والأذونات](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md): السجل وطلبات الشبكة وإلغاء التثبيت.',
          '[دليل النماذج](https://github.com/nikiomori/Pretype/blob/main/docs/models.md): النماذج الافتراضية وحدود اللغات.',
          '[الإصدارات](https://github.com/nikiomori/Pretype/releases) و[البلاغ 13](https://github.com/nikiomori/Pretype/issues/13): الإصدار 2.11.0 والمشكلة المبلغ عنها.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة FluidVoice](/ar/power-local-llm/fluidvoice-review): إملاء مجاني لنظام Mac.',
          '[مراجعة VoiceInk](/ar/power-local-llm/voiceink-review): إملاء مدفوع بنماذج محلية.',
          '[مراجعة ThunderAI](/ar/power-local-llm/thunderai-review): مساعدة بالذكاء الاصطناعي لبريد Thunderbird.',
          '[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory): أدوات أخرى للذكاء الاصطناعي المحلي.',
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
    title: 'Pretype 评测：打字记录功能默认开启',
    seoTitle: 'Pretype 评测：打字记录默认开启，安装前请留意',
    intro: '[Pretype](https://pretype.app/zh/) 是一款免费的 Mac 应用（MIT 许可证），在其他应用的光标处给出文字建议，模型在你自己的电脑上运行。安装前需要知道：它会把每条建议周围的文字写入[本地记录](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md)。本文依据 2026 年 12 月 25 日阅读的官网、文档和版本记录撰写；PromptQuorum 未安装、未测试 Pretype。',
    metaDescription: 'Pretype 是一款免费的 Mac 本地 AI 输入补全工具。安装前请了解默认开启的打字记录、所需权限，以及中文建议会经过置信度过滤等使用限制。',
    twitterDescription: 'Pretype 评测：免费的 Mac 本地 AI 输入补全。打字记录里存了什么、需要什么权限。',
    audience: '想在任意输入框使用 AI 建议、并希望在授权前弄清应用读取和保存什么内容的 Mac 用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Pretype 评测',
    targetKeywords: ['pretype 评测', 'pretype mac', 'pretype 中文', 'mac 本地ai 输入补全', 'macos 全局自动补全', 'cotypist 免费替代'],
    current_models_mentioned: ['Gemma', 'Qwen'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac'],
    leadAnswerBlock: '**Pretype 是面向 Apple Silicon 与 macOS 26 的免费开源输入补全应用，模型默认在本机运行。** **据其文档，它还默认开启一项功能：以纯文本记录光标周围的内容。**',
    quickAnswerTop: {
      zh: {
        question: 'Pretype 会把你输入的内容发送出去吗？',
        answer: '据[项目文档](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md)，默认不会：模型在 Mac 上运行，网络只用于下载模型和每天一次的版本检查。如果启用云端服务商或使用 ChatGPT 登录，文字就会发给该服务商。',
        bullets: [
          '需要 macOS 26 或更高版本以及 M1 或更新的 Mac。',
          'MIT 许可证免费，无需账号。',
          '在 8 GB 内存的 Mac 上默认使用单词补全模式，建议不调用模型。',
          'Tab 接受一个词，Shift-Tab 接受整条建议。',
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
        label: 'Pretype 是什么',
        anchor: 'what-is-pretype',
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
        label: '功能',
        anchor: 'key-features',
      },
      {
        label: '打字记录与数据流向',
        anchor: 'privacy',
      },
      {
        label: '限制与未核实事项',
        anchor: 'limits',
      },
      {
        label: '适合谁',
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
            text: 'Pretype 在 Mac 应用的光标处显示由本地模型生成的灰色文字建议。',
          },
          {
            type: 'plain-terms',
            text: '照常打字，建议随即出现，按一个键即可采用；为此应用需要读取你正在输入的文本框。',
          },
        ],
        items: [
          '维护情况：最新版本为 2026年11月12日 发布的 [v2.11.0](https://github.com/nikiomori/Pretype/releases)，查到的最新代码改动为 2026年11月30日。',
          '打字记录：默认开启，以纯文本存于 Mac，关闭时删除。',
          '语言：开发者称日语不显示行内建议。',
          '安装：从 GitHub 下载或使用 Homebrew；开发者称 2.5.0 起的版本经过 Apple 公证。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据官网、文档、版本记录和问题列表，读取于 2026年12月25日。PromptQuorum 未安装、运行或测量 Pretype。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**权限。** 读取输入框、捕捉确认键并写入文字需要 macOS 的辅助功能权限。文档自己也指出，键盘记录器要的是同一项权限。',
          '**保存的文字。** 请先判断本机保留打字记录是否可以接受；相关设置见[打字记录与数据流向](#privacy)。',
          '**已知问题。** 有用户[反馈](https://github.com/nikiomori/Pretype/issues/13)：VoiceOver 关闭时，Pretype 识别不到 ChatGPT Mac 应用的输入框；阅读时该问题仍未关闭。',
          '**替代方案。** 只需语音输入或只处理邮件，更专一的工具可能更合适，见[竞品与替代方案](#vs-alternatives)。',
        ],
      },
      overview: {
        id: 'what-is-pretype',
        title: 'Pretype 是什么',
        content: [
          '**Pretype 是一款菜单栏应用，在原生应用、VS Code 或 Slack 等 Electron 应用以及网页的光标处放置建议。** 开发者以 nikiomori 账号在 GitHub 发布，并称其为 Cotypist 的免费独立替代品。在终端里，它只在 Claude Code 等 AI 代理的输入框中工作。',
          '默认模型按 Mac 内存大小从开发者的固定表中选取。[模型指南](https://github.com/nikiomori/Pretype/blob/main/docs/models.md)列出了基于 Gemma、Qwen 的版本和自行微调的版本。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**Pretype 免费，列出的平台只有 Apple Silicon 上的 macOS。**'],
        columns: ['方式', '获取途径'],
        rows: [
          {
            '方式': '下载',
            '获取途径': '[Pretype.app.zip](https://github.com/nikiomori/Pretype/releases/latest/download/Pretype.app.zip)，解压后移入“应用程序”',
          },
          {
            '方式': 'Homebrew',
            '获取途径': '`brew install nikiomori/tap/pretype`',
          },
          {
            '方式': '官网',
            '获取途径': '[pretype.app/zh](https://pretype.app/zh/)',
          },
          {
            '方式': '隐私文档',
            '获取途径': '[隐私与权限（英文）](https://pretype.app/docs/privacy/)',
          },
          {
            '方式': '源代码',
            '获取途径': '[GitHub](https://github.com/nikiomori/Pretype)（MIT）',
          },
        ],
        note: '模型在首次启动时单独下载。内置库和模型权重各有其许可证。',
      },
      requirements: {
        id: 'requirements',
        title: '系统要求',
        itemHeadings: true,
        content: ['**Pretype 只能在较新的 Apple Silicon Mac 上运行。**'],
        columns: ['项目', '开发者说明'],
        rows: [
          {
            '项目': '系统',
            '开发者说明': 'macOS 26 或更高',
          },
          {
            '项目': '芯片',
            '开发者说明': 'Apple Silicon，M1 或更新',
          },
          {
            '项目': '内存',
            '开发者说明': '8 GB 即可',
          },
          {
            '项目': '模型下载',
            '开发者说明': '默认模型约 1.5 至 5.3 GB',
          },
          {
            '项目': '权限',
            '开发者说明': '辅助功能为必需；屏幕录制和麦克风仅用于可选功能',
          },
        ],
        note: '在 8 GB 的 Mac 上，可在设置中从单词补全改为整句建议。',
      },
      features: {
        id: 'key-features',
        title: '功能',
        content: ['**以下内容均来自开发者说明，未经测试。**'],
        items: [
          '**错字修正**：利用 macOS 拼写检查，在词上方显示小提示。',
          '**改写**：按 Option-Tab 修正语法和措辞，并先显示预览。',
          '**回复草稿**：按 Option-Shift-Tab 根据屏幕上的对话写出下一条消息。',
          '**语音输入**：默认关闭，使用 macOS 语音模型，可选 Parakeet 模型。',
          '**静默区域**：密码管理器、命令行提示符或系统处于安全输入状态时不给建议。',
          '**小工具**：表情短码和简单计算。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '打字记录与数据流向',
        content: [
          '**据[隐私文档](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md)，记录包含每条显示过的建议及其结果，以及光标前最多 1,000 个字符和之后 192 个字符。** 文件位于用户资源库的 Application Support 中，最大可达 50 MB，修正内容另存一个文件，用于在本机做个性化。',
          '可在设置的 Personalization、Advanced 中关闭，文档称此时记录连同导入的文字一起删除。屏幕文字、剪贴板和代理会话被列为从不记录。',
          '默认情况下，网络仅用于从 Hugging Face 下载模型、语音输入时下载 Apple 语音模型，以及可关闭的每日 GitHub 版本检查。',
          'OpenAI、Anthropic、Google 等云端服务默认关闭。为文字启用后，每次建议都会把光标前的文字发过去；开发者称 Ollama、LM Studio 等本地服务器可让数据留在 Mac 上。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为开发者的说法。源代码公开，但 PromptQuorum 未做代码审计，也未观察网络流量。',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: '限制与未核实事项',
        items: [
          '**中文建议经过过滤。** 开发者称，若全部显示中文和韩语建议，花费的时间多于节省的时间，因此始终启用置信度门槛；日语不显示行内建议。如果你主要写中文，实际看到的建议会更少。',
          '**阿拉伯语和希伯来语。** 开发者称准确率低，且因 macOS 无相应词典而没有错字修正。',
          '**准确率与速度。** 项目公布了自测数据；PromptQuorum 未复现。',
          '**运营方。** 未找到公司地址或法律声明，项目以个人 GitHub 账号发布。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**适合：** 在较新的 Mac 上大量用英语等受支持语言写作、想要不订阅的建议功能的人。',
          '**需权衡：** 处理保密内容又不打算管理或关闭记录的人。',
          '**不适合：** Intel Mac、旧版 macOS、Windows、Linux 或手机用户。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        columns: ['应用', '覆盖范围', '价格方式', '适用场景'],
        rows: [
          {
            '应用': '[FluidVoice](/zh/power-local-llm/fluidvoice-review)',
            '覆盖范围': '快捷键调用的 Mac 语音输入',
            '价格方式': '免费，GPL-3.0',
            '适用场景': '更想说话而不是打字',
          },
          {
            '应用': '[VoiceInk](/zh/power-local-llm/voiceink-review)',
            '覆盖范围': 'Mac 语音输入',
            '价格方式': '一次性付费授权，源码为 GPL-3.0',
            '适用场景': '愿意为语音输入应用付费',
          },
          {
            '应用': '[ThunderAI](/zh/power-local-llm/thunderai-review)',
            '覆盖范围': 'Thunderbird 内的 AI 辅助',
            '价格方式': '免费插件，GPL-3.0',
            '适用场景': '写作以邮件为主',
          },
        ],
        note: '它们都不能替代全系统的行内补全，也未与 Pretype 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '可以配合 Ollama 或 LM Studio 使用吗？',
            a: '可以。开发者把 Ollama、LM Studio 等本地服务器列在设置的 API 中，作为内置模型之外的可选来源。',
          },
          {
            q: '删除应用会删掉我的数据吗？',
            a: '不会。[卸载步骤](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md)还包括删除已下载模型、记录文件夹、缓存、钥匙串密钥和权限。请注意文档中的警告：删除模型的命令可能连同其他 MLX 工具共用的模型一起删掉。',
          },
          {
            q: '有 Windows 版吗？',
            a: '未列出。项目写明为 Apple Silicon 上的 macOS 26。',
          },
          {
            q: '能只在某个应用里停用吗？',
            a: '能。可在菜单中按应用或网站停用；开发者称，在你几乎从不采用建议的地方，它也会自行停下。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Pretype 免费、开源且持续开发，据其文档默认不把文字发往服务器，就能在较新的 Mac 上获得行内建议。代价是需要较大的辅助功能权限，并且在你关闭之前会一直保留打字记录。适合会在第一天检查该设置的人；有严格保密要求的用户应先征得相关负责人同意。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[pretype.app/zh](https://pretype.app/zh/)：功能、要求、价格，读取于 2026年12月25日。',
          '[GitHub 仓库与 README](https://github.com/nikiomori/Pretype)：许可证、安装、服务商。',
          '[隐私与权限](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md)：记录、网络请求、卸载。',
          '[模型指南](https://github.com/nikiomori/Pretype/blob/main/docs/models.md)：默认模型与语言限制。',
          '[版本记录](https://github.com/nikiomori/Pretype/releases)和[问题 13](https://github.com/nikiomori/Pretype/issues/13)：2.11.0 版与用户反馈的问题。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[FluidVoice 评测](/zh/power-local-llm/fluidvoice-review)：免费的 Mac 语音输入。',
          '[VoiceInk 评测](/zh/power-local-llm/voiceink-review)：使用本地模型的付费语音输入。',
          '[ThunderAI 评测](/zh/power-local-llm/thunderai-review)：Thunderbird 邮件的 AI 辅助。',
          '[本地 AI 软件目录](/zh/directory)：更多本地 AI 工具。',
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
    title: 'Pretype 리뷰: 타이핑 기록이 기본으로 켜져 있습니다',
    seoTitle: 'Pretype 리뷰: 타이핑 기록이 기본으로 켜져 있음',
    intro: '[Pretype](https://pretype.app)는 다른 앱의 커서 위치에 글을 제안하는 MIT 라이선스의 무료 Mac 앱으로, 모델은 사용자의 컴퓨터에서 실행됩니다. 설치 전에 알아둘 점은 각 제안 주변의 글을 [로컬 기록](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md)으로 남긴다는 것입니다. 이 리뷰는 2026년 12월 25일에 읽은 웹사이트, 문서, 릴리스 기록을 바탕으로 하며, PromptQuorum은 Pretype를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Pretype는 로컬 모델을 쓰는 무료 Mac 자동완성 앱입니다. 기본으로 켜진 타이핑 기록, 필요한 권한, 언어별 제한을 설치 전에 확인하세요.',
    twitterDescription: 'Pretype 리뷰: 로컬 모델 기반 무료 Mac 자동완성. 타이핑 기록에 무엇이 남고 어떤 권한이 필요한지 정리했습니다.',
    audience: '모든 입력창에서 AI 제안을 쓰고 싶고, 권한을 주기 전에 앱이 무엇을 읽고 저장하는지 알고 싶은 Mac 사용자.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Pretype 리뷰',
    targetKeywords: ['pretype 리뷰', 'pretype mac', 'pretype 한국어', '맥 로컬 ai 자동완성', 'macos 전역 자동완성', 'cotypist 무료 대안'],
    current_models_mentioned: ['Gemma', 'Qwen'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac'],
    leadAnswerBlock: '**Pretype는 Apple Silicon과 macOS 26을 갖춘 Mac용 무료 오픈소스 자동완성 앱이며, 모델은 기본적으로 기기에서 실행됩니다.** **문서에 따르면 커서 주변 글을 일반 텍스트로 남기는 기록 기능이 처음부터 켜져 있습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Pretype는 입력한 내용을 어딘가로 보냅니까?',
        answer: '[프로젝트 문서](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md)에 따르면 기본적으로는 보내지 않습니다. 모델은 Mac에서 작동하고, 네트워크는 모델 다운로드와 하루 한 번의 버전 확인에 쓰입니다. 클라우드 제공자를 켜거나 ChatGPT로 로그인하면 글이 해당 제공자에게 전송됩니다.',
        bullets: [
          'macOS 26 이상과 M1 이후 Mac이 필요합니다.',
          'MIT 라이선스로 무료이며 계정이 필요 없습니다.',
          '8GB Mac에서는 제안용 모델 없이 단어 완성 모드로 시작합니다.',
          'Tab은 한 단어, Shift-Tab은 제안 전체를 받아들입니다.',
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
        label: 'Pretype란?',
        anchor: 'what-is-pretype',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사양',
        anchor: 'requirements',
      },
      {
        label: '기능',
        anchor: 'key-features',
      },
      {
        label: '기록과 데이터 흐름',
        anchor: 'privacy',
      },
      {
        label: '제한과 미확인 사항',
        anchor: 'limits',
      },
      {
        label: '어떤 사람에게 맞나',
        anchor: 'who-should-use',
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
        label: '총평',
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
            text: 'Pretype는 Mac 앱의 커서 위치에 로컬 모델이 만든 흐린 글자 제안을 보여 줍니다.',
          },
          {
            type: 'plain-terms',
            text: '평소처럼 입력하면 제안이 나타나고 키 하나로 받아들입니다. 이를 위해 입력 중인 칸을 읽을 권한이 필요합니다.',
          },
        ],
        items: [
          '유지 관리: 최신 버전은 2026년 11월 12일의 [v2.11.0](https://github.com/nikiomori/Pretype/releases)이며, 확인한 가장 최근 코드 변경은 2026년 11월 30일입니다.',
          '기록: 기본으로 켜져 있고, Mac에 일반 텍스트로 저장되며 끄면 삭제됩니다.',
          '언어: 개발자에 따르면 일본어에서는 문장 내 제안이 표시되지 않습니다.',
          '설치: GitHub 다운로드 또는 Homebrew. 개발자에 따르면 2.5.0부터 Apple 공증을 받았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 읽은 웹사이트, 문서, 릴리스, 이슈 목록에 근거합니다. PromptQuorum은 Pretype를 설치, 실행, 측정하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        items: [
          '**권한.** 입력 칸을 읽고 확정 키를 잡아 글을 입력하려면 macOS 손쉬운 사용 권한이 필수입니다. 문서 스스로도 키로거가 요구하는 것과 같은 권한이라고 밝힙니다.',
          '**저장되는 글.** 입력 기록이 기기에 남아도 괜찮은지 먼저 판단하세요. 설정은 [기록과 데이터 흐름](#privacy)에 설명합니다.',
          '**알려진 문제.** VoiceOver를 끈 상태에서는 ChatGPT Mac 앱의 입력 칸을 인식하지 못한다는 [사용자 보고](https://github.com/nikiomori/Pretype/issues/13)가 있으며, 확인 당시 미해결이었습니다.',
          '**대안.** 받아쓰기만, 또는 이메일만 필요하다면 범위가 좁은 도구가 나을 수 있습니다. [경쟁 제품과 대안](#vs-alternatives)을 참고하세요.',
        ],
      },
      overview: {
        id: 'what-is-pretype',
        title: 'Pretype란?',
        content: [
          '**Pretype는 메뉴 막대 앱으로, 네이티브 앱, VS Code나 Slack 같은 Electron 앱, 웹 페이지의 커서 위치에 제안을 띄웁니다.** 개발자는 GitHub의 nikiomori 계정으로 배포하며 Cotypist를 대신할 무료 독립 앱이라고 소개합니다. 터미널에서는 Claude Code 같은 AI 에이전트의 입력란에서만 동작합니다.',
          '기본 모델은 Mac 메모리에 따라 개발자의 고정 표에서 정해집니다. [모델 안내](https://github.com/nikiomori/Pretype/blob/main/docs/models.md)에는 Gemma, Qwen 기반 버전과 자체 미세 조정 버전이 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: ['**Pretype는 무료이며, 명시된 플랫폼은 Apple Silicon의 macOS뿐입니다.**'],
        columns: ['방법', '받는 곳'],
        rows: [
          {
            '방법': '다운로드',
            '받는 곳': '[Pretype.app.zip](https://github.com/nikiomori/Pretype/releases/latest/download/Pretype.app.zip)의 압축을 풀어 응용 프로그램 폴더로 이동',
          },
          {
            '방법': 'Homebrew',
            '받는 곳': '`brew install nikiomori/tap/pretype`',
          },
          {
            '방법': '웹사이트',
            '받는 곳': '[pretype.app](https://pretype.app) (영어)',
          },
          {
            '방법': '개인정보 문서',
            '받는 곳': '[개인정보 및 권한(영어)](https://pretype.app/docs/privacy/)',
          },
          {
            '방법': '소스 코드',
            '받는 곳': '[GitHub](https://github.com/nikiomori/Pretype) (MIT)',
          },
        ],
        note: '모델은 첫 실행 때 따로 내려받습니다. 포함된 라이브러리와 모델 가중치에는 각각의 라이선스가 있습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '요구 사양',
        itemHeadings: true,
        content: ['**Pretype는 비교적 최신 Apple Silicon Mac에서만 작동합니다.**'],
        columns: ['항목', '개발자 설명'],
        rows: [
          {
            '항목': '운영체제',
            '개발자 설명': 'macOS 26 이상',
          },
          {
            '항목': '칩',
            '개발자 설명': 'Apple Silicon, M1 이상',
          },
          {
            '항목': '메모리',
            '개발자 설명': '8GB면 충분',
          },
          {
            '항목': '모델 다운로드',
            '개발자 설명': '기본 모델 약 1.5~5.3GB',
          },
          {
            '항목': '권한',
            '개발자 설명': '손쉬운 사용은 필수, 화면 기록과 마이크는 선택 기능에만 사용',
          },
        ],
        note: '8GB Mac에서는 설정에서 단어 완성을 문장 제안으로 바꿀 수 있습니다.',
      },
      features: {
        id: 'key-features',
        title: '기능',
        content: ['**아래 내용은 모두 개발자 설명이며 시험하지 않았습니다.**'],
        items: [
          '**오타 수정**은 macOS 맞춤법 검사를 이용해 단어 위에 작은 표시로 나타납니다.',
          '**고쳐 쓰기**는 Option-Tab으로 문법과 표현을 다듬고 미리 보여 줍니다.',
          '**답장 초안**은 Option-Shift-Tab으로 화면의 대화에서 다음 메시지를 씁니다.',
          '**받아쓰기**는 기본 꺼짐이며 macOS 음성 모델을 쓰고 Parakeet 모델을 선택할 수 있습니다.',
          '**조용한 구역:** 암호 관리자, 셸 프롬프트, 보안 입력 중에는 제안하지 않습니다.',
          '**작은 도우미:** 이모지 단축어와 간단한 계산.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '기록과 데이터 흐름',
        content: [
          '**[개인정보 문서](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md)에 따르면 기록에는 표시된 모든 제안과 그 결과, 커서 앞 최대 1,000자와 뒤 192자가 담깁니다.** 사용자 라이브러리의 Application Support에 있고 최대 50MB까지 커지며, 수정 내역은 별도 파일에 남습니다. 기기 내 개인 맞춤에 쓰입니다.',
          '설정의 Personalization, Advanced에서 끌 수 있고, 문서에 따르면 이때 가져온 글까지 삭제됩니다. 화면 글자, 클립보드, 에이전트 세션은 기록하지 않는다고 적혀 있습니다.',
          '기본 네트워크 사용은 Hugging Face의 모델 다운로드, 받아쓰기용 Apple 음성 모델, 끌 수 있는 일일 GitHub 버전 확인에 한정됩니다.',
          'OpenAI, Anthropic, Google 같은 클라우드 제공자는 기본으로 꺼져 있습니다. 글에 대해 켜면 제안 때마다 커서 앞 글이 전송됩니다. Ollama나 LM Studio 같은 로컬 서버는 데이터를 Mac에 둔다고 개발자는 설명합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '모두 개발자의 설명입니다. 소스는 공개되어 있지만 PromptQuorum은 코드를 감사하거나 네트워크 통신을 관찰하지 않았습니다.',
          },
        ],
      },
      limits: {
        id: 'limits',
        title: '제한과 미확인 사항',
        items: [
          '**한국어 제안은 걸러집니다.** 개발자에 따르면 한국어와 중국어는 모든 제안을 표시하면 아끼는 시간보다 쓰는 시간이 더 많아 신뢰도 기준이 항상 적용됩니다. 한국어 위주라면 보이는 제안이 더 적습니다. 일본어는 문장 내 제안이 없습니다.',
          '**아랍어와 히브리어.** 정확도가 낮고 macOS에 사전이 없어 오타 수정이 없다고 합니다.',
          '**정확도와 속도.** 프로젝트가 자체 측정값을 공개했으나 PromptQuorum은 재현하지 않았습니다.',
          '**운영자.** 회사 주소나 법적 고지를 찾지 못했으며, 개인 GitHub 계정으로 배포됩니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '어떤 사람에게 맞나',
        items: [
          '**적합:** 최신 Mac에서 영어 등 지원 언어로 글을 많이 쓰고 구독 없는 제안을 원하는 사람.',
          '**신중히:** 기밀 문서를 다루면서 기록을 관리하거나 끌 생각이 없는 사람.',
          '**부적합:** Intel Mac, 구버전 macOS, Windows, Linux, 휴대전화 사용자.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '경쟁 제품과 대안',
        itemHeadings: true,
        columns: ['앱', '다루는 범위', '가격 방식', '선택할 때'],
        rows: [
          {
            '앱': '[FluidVoice](/ko/power-local-llm/fluidvoice-review)',
            '다루는 범위': '단축키로 쓰는 Mac 받아쓰기',
            '가격 방식': '무료, GPL-3.0',
            '선택할 때': '입력보다 말하기를 원할 때',
          },
          {
            '앱': '[VoiceInk](/ko/power-local-llm/voiceink-review)',
            '다루는 범위': 'Mac 받아쓰기',
            '가격 방식': '1회 결제 라이선스, 소스는 GPL-3.0',
            '선택할 때': '유료 받아쓰기 앱을 선호할 때',
          },
          {
            '앱': '[ThunderAI](/ko/power-local-llm/thunderai-review)',
            '다루는 범위': 'Thunderbird 안의 AI 도움',
            '가격 방식': '무료 부가 기능, GPL-3.0',
            '선택할 때': '글쓰기가 주로 이메일일 때',
          },
        ],
        note: '어느 것도 시스템 전체의 문장 내 완성을 대신하지 않으며, Pretype와 비교 시험하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Ollama나 LM Studio와 함께 쓸 수 있습니까?',
            a: '네. 개발자는 내장 모델 대신 쓸 수 있는 선택형 제공자로, 설정의 API에서 Ollama나 LM Studio 같은 로컬 서버를 안내합니다.',
          },
          {
            q: '앱을 지우면 데이터도 지워집니까?',
            a: '아닙니다. [삭제 절차](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md)에는 내려받은 모델, 기록 폴더, 캐시, 키체인 키, 권한 삭제가 따로 있습니다. 모델 삭제 명령은 다른 MLX 도구와 공유하는 모델까지 지울 수 있다는 경고에 유의하세요.',
          },
          {
            q: 'Windows 버전이 있습니까?',
            a: '안내된 것은 없습니다. 프로젝트는 Apple Silicon의 macOS 26을 명시합니다.',
          },
          {
            q: '특정 앱에서만 끌 수 있습니까?',
            a: '네. 메뉴에서 앱이나 웹사이트별로 끌 수 있고, 개발자에 따르면 제안을 거의 받아들이지 않는 곳에서는 스스로 멈춥니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'Pretype는 문서에 따르면 기본적으로 글을 서버로 보내지 않고 최신 Mac에서 문장 내 제안을 쓸 수 있는, 무료이며 활발히 개발되는 오픈소스 앱입니다. 대신 넓은 손쉬운 사용 권한이 필요하고, 끄기 전까지 타이핑 기록이 남습니다. 첫날 이 설정을 확인할 사람에게 맞으며, 엄격한 비밀 유지 의무가 있다면 담당자와 먼저 상의하세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[pretype.app](https://pretype.app): 기능, 요구 사양, 가격(2026년 12월 25일 확인).',
          '[GitHub 저장소와 README](https://github.com/nikiomori/Pretype): 라이선스, 설치, 제공자.',
          '[개인정보 및 권한](https://github.com/nikiomori/Pretype/blob/main/docs/privacy.md): 기록, 네트워크 요청, 삭제.',
          '[모델 안내](https://github.com/nikiomori/Pretype/blob/main/docs/models.md): 기본 모델과 언어 제한.',
          '[릴리스](https://github.com/nikiomori/Pretype/releases)와 [이슈 13](https://github.com/nikiomori/Pretype/issues/13): 2.11.0 버전과 보고된 문제.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[FluidVoice 리뷰](/ko/power-local-llm/fluidvoice-review): Mac용 무료 받아쓰기.',
          '[VoiceInk 리뷰](/ko/power-local-llm/voiceink-review): 로컬 모델을 쓰는 유료 받아쓰기.',
          '[ThunderAI 리뷰](/ko/power-local-llm/thunderai-review): Thunderbird 이메일용 AI 도움.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory): 더 많은 로컬 AI 도구.',
        ],
      },
    },
  },
}
