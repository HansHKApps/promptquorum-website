// Blurt Review (voice input and screen capture for AI agents)
// Slug: blurt-review. Companion to: handy-review, openwhispr-review, speakoflow-review.
// Sources (all read 2026-12-25, no hands-on testing): blurt.work (home and /en/), github.com/AGIHunt/blurt (README, docs/faq.md,
// LICENSE, release v1.4.1 of 2026-12-20, issues #151 and #196 as user reports). The only dollar figure is the maker's agent-API
// cost estimate (vendor-billed USD). No founder badge. HQ not stated.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://blurt.work',
    nugget: {
      angle: 'text around your cursor',
      fact: 'Dictation History keeps each dictation’s text, its audio and the text around the cursor for 30 days; the period can be changed and audio storage stopped.',
      sourceUrl: 'https://github.com/AGIHunt/blurt/blob/main/docs/faq.md',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Voice, Speech & Multimodal',
    title: 'Blurt Keeps Text Around Your Cursor: Check Before Use',
    seoTitle: 'Blurt Keeps Text Around Your Cursor: Check Before Use',
    intro: '[Blurt](https://blurt.work/en/) is a free, MIT-licensed voice input tool for Mac, Windows and Linux that also captures screenshots, voice notes and screen recordings for coding agents. This review is based on the official website and the project\'s GitHub repository, FAQ, releases and issue tracker, checked on 25 December 2026; PromptQuorum has not installed or tested Blurt.',
    metaDescription: 'Blurt review: free local dictation for Mac, Windows and Linux. History keeps audio and nearby text for 30 days, and the Windows installer is unsigned.',
    twitterDescription: 'Blurt is free local dictation for agent users. Its history keeps audio and the text around your cursor for 30 days by default.',
    audience: 'People who dictate into coding agents and want to know what Blurt stores, what needs the cloud and which platforms get what.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Blurt review',
    targetKeywords: [
      'blurt review',
      'blurt app',
      'blurt.work',
      'blurt dictation',
      'agent voice input app',
      'local dictation windows linux mac',
      'qwen3-asr dictation',
    ],
    current_models_mentioned: [
      'Qwen3-ASR',
      'Gemma',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Blurt recognizes speech on your computer by default, but its [FAQ](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md) says Dictation History keeps each dictation\'s text, audio and the text around your cursor for 30 days.** **You can shorten that or stop keeping audio in the settings.**',
    quickAnswerTop: {
      en: {
        question: 'Is Blurt local or cloud-based?',
        answer: 'Dictation is local by default, per the project; cloud speech, cloud polishing and translation are optional. On Windows and Linux, polishing uses cloud models only.',
        bullets: [
          'Free, MIT-licensed, with no account or word limit, per the maker.',
          'Runs on macOS 13 or later, Windows 10 and 11, and Ubuntu 24.04 or Debian 13 and later.',
          'Local speech models on a Mac need Apple silicon.',
          'iPhone, iPad and Android apps only remote-control a computer.',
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
        label: 'Before You Install Blurt',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Blurt?',
        anchor: 'what-is-blurt',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'At a Glance',
        anchor: 'at-a-glance',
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
            text: 'Blurt is a voice input app that types what you say into any program and packages screenshots and recordings for AI agents.',
          },
          {
            type: 'plain-terms',
            text: 'Tap a key, talk, tap again, and the words appear; separate keys grab a piece of the screen with your spoken note.',
          },
        ],
        items: [
          'Maintenance: version 1.4.1 was released on 20 December 2026 and the last upstream update was 23 December 2026.',
          'Agents: the project lists Claude Code, Codex, Cursor and others, connected through a skill and MCP.',
          'Languages: dictation was tested by the project in Chinese, English and mixed Chinese–English.',
          'Recordings: organizing one uses your own agent and its tokens.',
          'Maker: AGI Hunt, per the README and website.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review rests on the maker\'s website, repository and public issues. PromptQuorum has not installed, run or benchmarked Blurt, so the speed and accuracy figures the project publishes are not repeated as findings.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Blurt',
        content: '**Decide what your history may hold before you dictate.**',
        items: [
          'Not said up front: the [FAQ](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md) says Blurt reads about 500 characters around the cursor to get names right (never password fields, and you can turn it off).',
          'Known problems, as user reports open on 25 December 2026: [a memory leak on Linux](https://github.com/AGIHunt/blurt/issues/151), filed against version 1.2.2, and [cloud polishing swapping correct words for the app name](https://github.com/AGIHunt/blurt/issues/196).',
          'Be careful: the Windows installer is not signed, so SmartScreen warns. On a Mac it asks for Microphone, Accessibility, Input Monitoring and Screen Recording.',
          'Alternatives: [Handy](/power-local-llm/handy-review), [OpenWhispr](/power-local-llm/openwhispr-review) or [SpeakoFlow](/power-local-llm/speakoflow-review).',
          'What this page adds: the storage, platform and cloud facts and open reports in one place.',
        ],
        note: 'Read on 25 December 2026.',
      },
      overview: {
        id: 'what-is-blurt',
        title: 'What Is Blurt?',
        content: [
          '**Blurt is not an AI agent itself; it feeds the ones you already use with what you say, show and record.** Besides dictation at the cursor it takes annotated screenshots, voice notes and screen recordings, copies text out of the screen and lets a phone act as trackpad, keyboard and microphone.',
          'The code is public at [AGIHunt/blurt](https://github.com/AGIHunt/blurt) under the MIT licence, and the [English site](https://blurt.work/en/) says it is made by AGI Hunt. The app\'s interface is in English and Simplified Chinese.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Blurt is downloaded from GitHub Releases through links on the official website.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Mac',
            'How to get it': '[Blurt.dmg](https://github.com/AGIHunt/blurt/releases/latest/download/Blurt.dmg), signed and notarized per the README, macOS 13 or later',
          },
          {
            Option: 'Windows',
            'How to get it': '[Setup .exe on Releases](https://github.com/AGIHunt/blurt/releases), unsigned, Windows 10 (1903) or later',
          },
          {
            Option: 'Linux',
            'How to get it': '[.deb or AppImage on Releases](https://github.com/AGIHunt/blurt/releases), Ubuntu 24.04+ or Debian 13+',
          },
          {
            Option: 'Phone (remote control)',
            'How to get it': '[Blurt Remote on the App Store](https://apps.apple.com/app/blurt-remote/id6837930182) or the APK on [Releases](https://github.com/AGIHunt/blurt/releases)',
          },
          {
            Option: 'Website',
            'How to get it': '[blurt.work](https://blurt.work)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'No separate page found; see the [FAQ privacy section](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub](https://github.com/AGIHunt/blurt), MIT',
          },
          {
            Option: 'Price',
            'How to get it': 'Free',
          },
        ],
        note: 'Current version 1.4.1, released on 20 December 2026; last upstream update 23 December 2026.',
      },
      features: {
        id: 'at-a-glance',
        title: 'At a Glance',
        content: [
          '**These are the project\'s statements; none has been tested here.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Speech recognition',
            'What the sources say': 'macOS 26 built-in recognition, or Qwen3-ASR 1.7B (2.5 GB download) on Macs with 16 GB or more; smaller models on 8 GB',
          },
          {
            Item: 'Windows and Linux',
            'What the sources say': 'Local recognition on the CPU (about 1 GB download) or a cloud model',
          },
          {
            Item: 'Text polishing',
            'What the sources say': 'Local on Macs with 16 GB or more (3.4 GB model); cloud only on Windows and Linux',
          },
          {
            Item: 'Languages',
            'What the sources say': '30 for Qwen3-ASR',
          },
          {
            Item: 'Live words',
            'What the sources say': 'Words show while you talk',
          },
          {
            Item: 'Local API server',
            'What the sources say': 'Not stated; agents connect through MCP',
          },
          {
            Item: 'Running cost',
            'What the sources say': 'Free; organizing a recording costs about $2 in your own agent, per the maker',
          },
        ],
        note: 'Local models need Apple silicon; 8 GB Macs use a smaller speech model and do not polish locally.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The project says dictation, screen-text copying and recording transcripts are processed on your device by default.** Audio or text goes to a cloud service only when you add its key and turn the feature on, according to the [FAQ](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md), and no account is needed. Its "On Your Mac Only" setting keeps speech local even when a key is saved.',
          'Other traffic listed in the FAQ: model downloads, update checks, recordings handed to your agent, feedback you send (selected dictations, deleted within 14 days) and Remote Control. Across networks, Remote Control may pass through the project\'s free shared relay in Hong Kong; the project says the session is encrypted end to end.',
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
            App: '[Handy](/power-local-llm/handy-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Small, focused desktop dictation with local Whisper or Parakeet',
          },
          {
            App: '[OpenWhispr](/power-local-llm/openwhispr-review)',
            Platforms: 'Mac, Windows, Linux, iOS',
            'Price / license': 'Free local dictation, paid cloud plans / MIT',
            'Key difference': 'Adds meeting notes and an iPhone app',
          },
          {
            App: '[SpeakoFlow](/power-local-llm/speakoflow-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Desktop dictation with a voice assistant and meeting notes',
          },
        ],
        note: 'Details come from our directory entries; check each project. None was tested against Blurt.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I use Blurt without any agent?',
            a: 'Yes, the dictation and screen-text functions work on their own; agents matter for turning recordings into task items.',
          },
          {
            q: 'Does Blurt work offline?',
            a: 'The project says dictation needs no network once models are downloaded, and notes it has not yet tested that with the network off.',
          },
          {
            q: 'Is Blurt Remote available everywhere?',
            a: 'The App Store version is not available in mainland China, per the README.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Blurt is a free and broad voice tool for people who steer coding agents, with local dictation and open code. Weigh the 30-day history with surrounding text, the unsigned Windows installer, cloud-only polishing outside the Mac and open user reports. It suits Apple silicon Macs with 16 GB or more best; if you only want dictation, Handy is simpler.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[blurt.work](https://blurt.work) and [English page](https://blurt.work/en/) — features, price and platforms, read 25 December 2026.',
          '[GitHub README](https://github.com/AGIHunt/blurt) and [FAQ](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md) — platforms, models, privacy and licence.',
          '[Releases](https://github.com/AGIHunt/blurt/releases) — version 1.4.1 of 20 December 2026.',
          'Issues [151](https://github.com/AGIHunt/blurt/issues/151) and [196](https://github.com/AGIHunt/blurt/issues/196) — user reports, open on 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Handy](/power-local-llm/handy-review) — a small free dictation app.',
          '[OpenWhispr](/power-local-llm/openwhispr-review) — local or cloud dictation and meeting notes.',
          '[SpeakoFlow](/power-local-llm/speakoflow-review) — dictation with a voice assistant.',
          '[Local AI App Directory](/directory)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Blurt Keeps Text Around Your Cursor: Check Before Use',
      description: 'Blurt review: free local dictation for Mac, Windows and Linux. History keeps audio and nearby text for 30 days, and the Windows installer is unsigned.',
      url: 'https://www.promptquorum.com/power-local-llm/blurt-review',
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
        audienceType: 'People who dictate to coding agents',
      },
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Blurt',
          operatingSystem: 'macOS, Windows, Linux',
          softwareVersion: '1.4.1',
          license: 'MIT',
          url: 'https://blurt.work',
        },
        {
          '@type': 'Thing',
          name: 'Local AI dictation',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/blurt-review',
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
          name: 'Blurt Review',
          item: 'https://www.promptquorum.com/power-local-llm/blurt-review',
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
    title: 'Blurt speichert Text rund um den Cursor: erst prüfen',
    seoTitle: 'Blurt speichert Text rund um den Cursor: erst prüfen',
    intro: '[Blurt](https://blurt.work/en/) ist ein kostenloses, MIT-lizenziertes Spracheingabe-Werkzeug für Mac, Windows und Linux, das auch Screenshots, Sprachnotizen und Bildschirmaufnahmen für Coding-Agenten erfasst. Grundlage sind die offizielle Website sowie Repository, FAQ, Releases und Issues auf GitHub, geprüft am 25. Dezember 2026; PromptQuorum hat Blurt weder installiert noch getestet.',
    metaDescription: 'Blurt: kostenloses lokales Diktat für Mac, Windows und Linux. Der Verlauf hält Audio und umliegenden Text 30 Tage, Windows-Installer ohne Signatur.',
    twitterDescription: 'Blurt ist kostenloses lokales Diktat für Agenten-Nutzer. Der Verlauf speichert standardmäßig 30 Tage lang Audio und Text rund um den Cursor.',
    audience: 'Für alle, die in Coding-Agenten diktieren und wissen wollen, was Blurt speichert, was die Cloud braucht und welche Plattform was bekommt.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Blurt Test',
    targetKeywords: [
      'blurt app',
      'blurt.work',
      'blurt diktat',
      'blurt erfahrungen',
      'spracheingabe für ki agenten',
      'lokales diktat windows linux mac',
      'qwen3-asr diktat',
    ],
    current_models_mentioned: [
      'Qwen3-ASR',
      'Gemma',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Blurt erkennt Sprache standardmäßig auf Ihrem Rechner, doch laut [FAQ](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md) speichert der Diktatverlauf von jedem Diktat Text, Audio und den Text rund um den Cursor 30 Tage lang.** **In den Einstellungen lässt sich das verkürzen oder die Audiospeicherung abschalten.**',
    quickAnswerTop: {
      de: {
        question: 'Ist Blurt lokal oder cloudbasiert?',
        answer: 'Diktieren läuft laut Projekt standardmäßig lokal; Cloud-Erkennung, Cloud-Überarbeitung und Übersetzung sind freiwillig. Unter Windows und Linux nutzt die Textüberarbeitung nur Cloud-Modelle.',
        bullets: [
          'Kostenlos, MIT-lizenziert, laut Anbieter ohne Konto und Wortlimit.',
          'Läuft ab macOS 13, unter Windows 10 und 11 sowie ab Ubuntu 24.04 oder Debian 13.',
          'Lokale Sprachmodelle auf dem Mac brauchen Apple Silicon.',
          'Die Apps für iPhone, iPad und Android steuern nur einen Rechner fern.',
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
        label: 'Bevor Sie Blurt installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Blurt?',
        anchor: 'what-is-blurt',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Auf einen Blick',
        anchor: 'at-a-glance',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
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
            text: 'Blurt ist eine Spracheingabe-App, die Gesprochenes in jedes Programm tippt und Screenshots und Aufnahmen für KI-Agenten aufbereitet.',
          },
          {
            type: 'plain-terms',
            text: 'Taste antippen, sprechen, erneut antippen, und der Text erscheint; andere Tasten erfassen einen Bildschirmausschnitt samt gesprochener Notiz.',
          },
        ],
        items: [
          'Pflege: Version 1.4.1 erschien am 20. Dezember 2026, die letzte Aktualisierung im Repository war am 23. Dezember 2026.',
          'Agenten: Genannt werden unter anderem Claude Code, Codex und Cursor, angebunden über Skill und MCP.',
          'Sprachen: Das Projekt hat das Diktat auf Chinesisch, Englisch und gemischt getestet.',
          'Aufnahmen: Das Aufbereiten nutzt Ihren eigenen Agenten und dessen Tokens.',
          'Anbieter: AGI Hunt laut README und Website.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dieser Bericht stützt sich auf Website, Repository und öffentliche Issues. PromptQuorum hat Blurt nicht installiert, ausgeführt oder gemessen; die vom Projekt veröffentlichten Tempo- und Genauigkeitswerte geben wir nicht als eigene Befunde wieder.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Blurt installieren',
        content: '**Entscheiden Sie vor dem ersten Diktat, was der Verlauf enthalten darf.**',
        items: [
          'Was nicht vorne steht: Laut [FAQ](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md) liest Blurt rund 500 Zeichen um den Cursor, um Namen richtig zu schreiben (nie in Passwortfeldern, abschaltbar).',
          'Bekannte Probleme, als Nutzerberichte, offen am 25. Dezember 2026: [ein Speicherleck unter Linux](https://github.com/AGIHunt/blurt/issues/151), gemeldet zu Version 1.2.2, und [Cloud-Überarbeitung, die richtige Wörter durch den App-Namen ersetzt](https://github.com/AGIHunt/blurt/issues/196).',
          'Vorsicht: Der Windows-Installer ist nicht signiert, SmartScreen warnt. Am Mac sind Mikrofon, Bedienungshilfen, Eingabeüberwachung und Bildschirmaufnahme nötig.',
          'Alternativen: [Handy](/de/power-local-llm/handy-review), [OpenWhispr](/de/power-local-llm/openwhispr-review) oder [SpeakoFlow](/de/power-local-llm/speakoflow-review).',
          'Was diese Seite ergänzt: Speicherung, Plattformen, Cloud-Anteile und offene Berichte an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026.',
      },
      overview: {
        id: 'what-is-blurt',
        title: 'Was ist Blurt?',
        content: [
          '**Blurt ist selbst kein KI-Agent, sondern liefert den Agenten, die Sie schon nutzen, was Sie sagen, zeigen und aufnehmen.** Neben dem Diktat am Cursor macht es beschriftete Screenshots, Sprachnotizen und Bildschirmaufnahmen, liest Text vom Bildschirm aus und lässt ein Telefon als Trackpad, Tastatur und Mikrofon dienen.',
          'Der Code liegt unter MIT-Lizenz bei [AGIHunt/blurt](https://github.com/AGIHunt/blurt); laut [englischer Website](https://blurt.work/en/) stammt die App von AGI Hunt. Die Oberfläche gibt es auf Englisch und vereinfachtem Chinesisch.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Blurt wird über die Links der offiziellen Website aus den GitHub-Releases geladen.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Mac',
            'So erhalten Sie es': '[Blurt.dmg](https://github.com/AGIHunt/blurt/releases/latest/download/Blurt.dmg), laut README signiert und notarisiert, ab macOS 13',
          },
          {
            Option: 'Windows',
            'So erhalten Sie es': '[Setup-.exe in den Releases](https://github.com/AGIHunt/blurt/releases), unsigniert, ab Windows 10 (1903)',
          },
          {
            Option: 'Linux',
            'So erhalten Sie es': '[.deb oder AppImage in den Releases](https://github.com/AGIHunt/blurt/releases), ab Ubuntu 24.04 oder Debian 13',
          },
          {
            Option: 'Telefon (Fernsteuerung)',
            'So erhalten Sie es': '[Blurt Remote im App Store](https://apps.apple.com/app/blurt-remote/id6837930182) oder die APK in den [Releases](https://github.com/AGIHunt/blurt/releases)',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[blurt.work](https://blurt.work)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': 'Keine eigene Seite gefunden; siehe den [Datenschutzteil der FAQ](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[GitHub](https://github.com/AGIHunt/blurt), MIT',
          },
          {
            Option: 'Preis',
            'So erhalten Sie es': 'Kostenlos',
          },
        ],
        note: 'Aktuelle Version 1.4.1 vom 20. Dezember 2026; letzte Aktualisierung im Repository am 23. Dezember 2026.',
      },
      features: {
        id: 'at-a-glance',
        title: 'Auf einen Blick',
        content: [
          '**Dies sind Angaben des Projekts; nichts davon wurde hier getestet.**',
        ],
        columns: [
          'Punkt',
          'Das sagen die Quellen',
        ],
        rows: [
          {
            Punkt: 'Spracherkennung',
            'Das sagen die Quellen': 'Eingebaute Erkennung von macOS 26 oder Qwen3-ASR 1.7B (2,5 GB) auf Macs ab 16 GB; kleinere Modelle bei 8 GB',
          },
          {
            Punkt: 'Windows und Linux',
            'Das sagen die Quellen': 'Lokale Erkennung auf der CPU (rund 1 GB Download) oder Cloud-Modell',
          },
          {
            Punkt: 'Textüberarbeitung',
            'Das sagen die Quellen': 'Lokal auf Macs ab 16 GB (3,4-GB-Modell); unter Windows und Linux nur Cloud',
          },
          {
            Punkt: 'Sprachen',
            'Das sagen die Quellen': '30 bei Qwen3-ASR',
          },
          {
            Punkt: 'Live-Text',
            'Das sagen die Quellen': 'Wörter erscheinen beim Sprechen',
          },
          {
            Punkt: 'Lokaler API-Server',
            'Das sagen die Quellen': 'Nicht angegeben; Agenten binden sich über MCP an',
          },
          {
            Punkt: 'Laufende Kosten',
            'Das sagen die Quellen': 'Kostenlos; das Aufbereiten einer Aufnahme kostet laut Anbieter rund 2 $ in Ihrem eigenen Agenten',
          },
        ],
        note: 'Lokale Modelle brauchen Apple Silicon; Macs mit 8 GB nutzen ein kleineres Sprachmodell und überarbeiten Text nicht lokal. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Projekt werden Diktat, Bildschirmtext und Aufnahme-Transkripte standardmäßig auf Ihrem Gerät verarbeitet.** Audio oder Text gehen laut [FAQ](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md) nur an einen Cloud-Dienst, wenn Sie dessen Schlüssel eintragen und die Funktion einschalten; ein Konto ist nicht nötig. Die Einstellung „On Your Mac Only“ hält die Sprache auch bei hinterlegtem Schlüssel lokal.',
          'Weitere in der FAQ genannte Verbindungen: Modell-Downloads, Update-Prüfungen, an Ihren Agenten übergebene Aufnahmen, von Ihnen gesendetes Feedback (ausgewählte Diktate, Löschung binnen 14 Tagen) und die Fernsteuerung. Netzübergreifend kann sie über den kostenlosen Relay-Server des Projekts in Hongkong laufen; laut Projekt ist die Sitzung Ende-zu-Ende verschlüsselt.',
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
            App: '[Handy](/de/power-local-llm/handy-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Gratis / MIT',
            'Wichtigster Unterschied': 'Kleines, fokussiertes Desktop-Diktat mit lokalem Whisper oder Parakeet',
          },
          {
            App: '[OpenWhispr](/de/power-local-llm/openwhispr-review)',
            Plattformen: 'Mac, Windows, Linux, iOS',
            'Preis / Lizenz': 'Lokales Diktat gratis, Cloud-Tarife kostenpflichtig / MIT',
            'Wichtigster Unterschied': 'Mit Besprechungsnotizen und iPhone-App',
          },
          {
            App: '[SpeakoFlow](/de/power-local-llm/speakoflow-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Gratis / MIT',
            'Wichtigster Unterschied': 'Desktop-Diktat mit Sprachassistent und Besprechungsnotizen',
          },
        ],
        note: 'Angaben aus unseren Verzeichniseinträgen; prüfen Sie jedes Projekt. Keines wurde gegen Blurt getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Geht Blurt auch ohne Agenten?',
            a: 'Ja, Diktat und Bildschirmtext funktionieren allein; Agenten braucht es, um aus Aufnahmen Aufgaben zu machen.',
          },
          {
            q: 'Funktioniert Blurt offline?',
            a: 'Laut Projekt braucht das Diktat nach dem Modell-Download kein Netz; mit abgeschaltetem Netz habe man das noch nicht getestet.',
          },
          {
            q: 'Gibt es Blurt Remote überall?',
            a: 'Die App-Store-Version ist laut README in Festlandchina nicht erhältlich.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Blurt ist ein kostenloses, breites Sprachwerkzeug für alle, die Coding-Agenten steuern, mit lokalem Diktat und offenem Code. Abzuwägen sind der 30-Tage-Verlauf samt umliegendem Text, der unsignierte Windows-Installer, die reine Cloud-Überarbeitung außerhalb des Macs und offene Nutzerberichte. Am besten passt es zu Apple-Silicon-Macs ab 16 GB; wer nur diktieren will, fährt mit Handy einfacher.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[blurt.work](https://blurt.work) und [englische Seite](https://blurt.work/en/) — Funktionen, Preis und Plattformen, gelesen am 25. Dezember 2026.',
          '[GitHub-README](https://github.com/AGIHunt/blurt) und [FAQ](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md) — Plattformen, Modelle, Datenschutz und Lizenz.',
          '[Releases](https://github.com/AGIHunt/blurt/releases) — Version 1.4.1 vom 20. Dezember 2026.',
          'Issues [151](https://github.com/AGIHunt/blurt/issues/151) und [196](https://github.com/AGIHunt/blurt/issues/196) — Nutzerberichte, offen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Handy](/de/power-local-llm/handy-review) — eine kleine, kostenlose Diktier-App.',
          '[OpenWhispr](/de/power-local-llm/openwhispr-review) — lokales oder Cloud-Diktat mit Besprechungsnotizen.',
          '[SpeakoFlow](/de/power-local-llm/speakoflow-review) — Diktat mit Sprachassistent.',
          '[Verzeichnis für lokale KI-Apps](/de/directory)',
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
    title: 'Blurt garde le texte autour du curseur : à vérifier',
    seoTitle: 'Blurt garde le texte autour du curseur : à vérifier',
    intro: '[Blurt](https://blurt.work/en/) est un outil de saisie vocale gratuit, sous licence MIT, pour Mac, Windows et Linux, qui capture aussi des écrans, des notes vocales et des enregistrements pour les agents de code. Cette présentation s’appuie sur le site officiel et sur le dépôt, la FAQ, les versions et les tickets GitHub, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Blurt.',
    metaDescription: 'Blurt : dictée locale gratuite sur Mac, Windows et Linux. L’historique garde audio et texte voisin 30 jours, l’installateur Windows n’est pas signé.',
    twitterDescription: 'Blurt est une dictée locale gratuite pour agents. Son historique conserve 30 jours l’audio et le texte autour du curseur.',
    audience: 'Pour qui dicte à des agents de code et veut savoir ce que Blurt conserve, ce qui exige le cloud et ce que chaque plateforme permet.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Blurt avis',
    targetKeywords: [
      'blurt app',
      'blurt.work',
      'blurt dictée',
      'blurt avis',
      'saisie vocale pour agents ia',
      'dictée locale windows linux mac',
      'qwen3-asr dictée',
    ],
    current_models_mentioned: [
      'Qwen3-ASR',
      'Gemma',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Blurt reconnaît la parole sur votre ordinateur par défaut, mais sa [FAQ](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md) indique que l’historique conserve 30 jours le texte, l’audio et le texte entourant le curseur de chaque dictée.** **Les réglages permettent de raccourcir ce délai ou de ne plus garder l’audio.**',
    quickAnswerTop: {
      fr: {
        question: 'Blurt est-il local ou dans le cloud ?',
        answer: 'La dictée est locale par défaut, selon le projet ; reconnaissance, retouche et traduction dans le cloud sont facultatives. Sous Windows et Linux, la retouche n’utilise que des modèles cloud.',
        bullets: [
          'Gratuit, sous licence MIT, sans compte ni limite de mots selon l’éditeur.',
          'Fonctionne sous macOS 13 ou plus, Windows 10 et 11, Ubuntu 24.04 ou Debian 13 et plus.',
          'Les modèles vocaux locaux sur Mac exigent Apple Silicon.',
          'Les applications iPhone, iPad et Android servent seulement à piloter un ordinateur.',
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
        label: 'Avant d’installer Blurt',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Blurt ?',
        anchor: 'what-is-blurt',
      },
      {
        label: 'Obtenir l’application',
        anchor: 'get-it',
      },
      {
        label: 'En un coup d’œil',
        anchor: 'at-a-glance',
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
            text: 'Blurt est une application de saisie vocale qui écrit vos paroles dans n’importe quel programme et prépare captures et enregistrements pour les agents IA.',
          },
          {
            type: 'plain-terms',
            text: 'Une touche, vous parlez, à nouveau la touche, et le texte apparaît ; d’autres touches capturent une zone d’écran avec une note dictée.',
          },
        ],
        items: [
          'Suivi : la version 1.4.1 est sortie le 20 décembre 2026 et la dernière mise à jour du dépôt date du 23 décembre 2026.',
          'Agents : Claude Code, Codex et Cursor, entre autres, reliés par une compétence et MCP.',
          'Langues : le projet a testé la dictée en chinois, en anglais et en mélange des deux.',
          'Enregistrements : leur mise en forme utilise votre propre agent et ses tokens.',
          'Éditeur : AGI Hunt, d’après le README et le site.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cette présentation repose sur le site, le dépôt et les tickets publics. PromptQuorum n’a ni installé, ni exécuté, ni mesuré Blurt ; les chiffres de vitesse et de précision publiés par le projet ne sont pas repris comme constats.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Blurt',
        content: '**Décidez avant de dicter ce que l’historique peut contenir.**',
        items: [
          'Ce qui n’est pas mis en avant : la [FAQ](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md) indique que Blurt lit environ 500 caractères autour du curseur pour bien écrire les noms (jamais les champs de mot de passe, désactivable).',
          'Problèmes connus, signalements ouverts au 25 décembre 2026 : [une fuite mémoire sous Linux](https://github.com/AGIHunt/blurt/issues/151), signalée sur la version 1.2.2, et [une retouche cloud qui remplace des mots corrects par le nom de l’application](https://github.com/AGIHunt/blurt/issues/196).',
          'Prudence : l’installateur Windows n’est pas signé et SmartScreen avertit. Sur Mac, il faut Micro, Accessibilité, Surveillance de la saisie et Enregistrement de l’écran.',
          'Alternatives : [Handy](/fr/power-local-llm/handy-review), [OpenWhispr](/fr/power-local-llm/openwhispr-review) ou [SpeakoFlow](/fr/power-local-llm/speakoflow-review).',
          'Ce que cette page apporte : stockage, plateformes, part du cloud et signalements au même endroit.',
        ],
        note: 'Consulté le 25 décembre 2026.',
      },
      overview: {
        id: 'what-is-blurt',
        title: 'Qu’est-ce que Blurt ?',
        content: [
          '**Blurt n’est pas un agent IA : il alimente ceux que vous utilisez avec ce que vous dites, montrez et enregistrez.** En plus de la dictée au curseur, il réalise des captures annotées, des notes vocales et des enregistrements d’écran, extrait le texte affiché et transforme un téléphone en pavé tactile, clavier et micro.',
          'Le code est public sur [AGIHunt/blurt](https://github.com/AGIHunt/blurt) sous licence MIT et le [site anglais](https://blurt.work/en/) attribue l’outil à AGI Hunt. L’interface est en anglais et en chinois simplifié.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir l’application',
        content: [
          '**Blurt se télécharge depuis les Releases GitHub via les liens du site officiel.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Mac',
            'Comment l’obtenir': '[Blurt.dmg](https://github.com/AGIHunt/blurt/releases/latest/download/Blurt.dmg), signé et notarisé selon le README, macOS 13 ou plus',
          },
          {
            Option: 'Windows',
            'Comment l’obtenir': '[.exe d’installation dans les Releases](https://github.com/AGIHunt/blurt/releases), non signé, Windows 10 (1903) ou plus',
          },
          {
            Option: 'Linux',
            'Comment l’obtenir': '[.deb ou AppImage dans les Releases](https://github.com/AGIHunt/blurt/releases), Ubuntu 24.04+ ou Debian 13+',
          },
          {
            Option: 'Téléphone (télécommande)',
            'Comment l’obtenir': '[Blurt Remote sur l’App Store](https://apps.apple.com/app/blurt-remote/id6837930182) ou l’APK dans les [Releases](https://github.com/AGIHunt/blurt/releases)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[blurt.work](https://blurt.work)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': 'Pas de page distincte trouvée ; voir la [section confidentialité de la FAQ](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub](https://github.com/AGIHunt/blurt), MIT',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit',
          },
        ],
        note: 'Version actuelle 1.4.1, publiée le 20 décembre 2026 ; dernière mise à jour du dépôt le 23 décembre 2026.',
      },
      features: {
        id: 'at-a-glance',
        title: 'En un coup d’œil',
        content: [
          '**Ce sont les déclarations du projet ; rien n’a été testé ici.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Reconnaissance vocale',
            'Ce que disent les sources': 'Reconnaissance intégrée de macOS 26, ou Qwen3-ASR 1.7B (2,5 GB) sur Mac de 16 GB ou plus ; modèles plus petits à 8 GB',
          },
          {
            'Élément': 'Windows et Linux',
            'Ce que disent les sources': 'Reconnaissance locale sur CPU (environ 1 GB à télécharger) ou modèle cloud',
          },
          {
            'Élément': 'Retouche du texte',
            'Ce que disent les sources': 'Locale sur Mac de 16 GB ou plus (modèle de 3,4 GB) ; cloud seulement sous Windows et Linux',
          },
          {
            'Élément': 'Langues',
            'Ce que disent les sources': '30 avec Qwen3-ASR',
          },
          {
            'Élément': 'Texte en direct',
            'Ce que disent les sources': 'Les mots s’affichent pendant la parole',
          },
          {
            'Élément': 'Serveur API local',
            'Ce que disent les sources': 'Non indiqué ; les agents se connectent par MCP',
          },
          {
            'Élément': 'Coût d’usage',
            'Ce que disent les sources': 'Gratuit ; la mise en forme d’un enregistrement coûte environ 2 $ dans votre agent, selon l’éditeur',
          },
        ],
        note: 'Les modèles locaux exigent Apple Silicon ; les Mac de 8 GB utilisent un modèle vocal plus petit et ne retouchent pas en local. Prix en dollars US ; les prix en France peuvent varier.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon le projet, la dictée, le texte d’écran et les transcriptions d’enregistrements sont traités sur votre appareil par défaut.** D’après la [FAQ](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md), l’audio ou le texte ne partent vers un service cloud que si vous ajoutez sa clé et activez la fonction ; aucun compte n’est requis. Le réglage « On Your Mac Only » garde la voix en local même avec une clé enregistrée.',
          'Autres connexions citées par la FAQ : téléchargements de modèles, vérifications de mise à jour, enregistrements transmis à votre agent, retours que vous envoyez (dictées choisies, supprimées sous 14 jours) et télécommande. Entre réseaux différents, celle-ci peut passer par le relais gratuit du projet à Hong Kong ; le projet dit la session chiffrée de bout en bout.',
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
            Application: '[Handy](/fr/power-local-llm/handy-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Dictée de bureau compacte avec Whisper ou Parakeet en local',
          },
          {
            Application: '[OpenWhispr](/fr/power-local-llm/openwhispr-review)',
            Plateformes: 'Mac, Windows, Linux, iOS',
            'Prix / licence': 'Dictée locale gratuite, offres cloud payantes / MIT',
            'Différence principale': 'Notes de réunion et application iPhone',
          },
          {
            Application: '[SpeakoFlow](/fr/power-local-llm/speakoflow-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Dictée avec assistant vocal et notes de réunion',
          },
        ],
        note: 'Les détails viennent de nos fiches d’annuaire ; vérifiez chaque projet. Aucun n’a été comparé par test à Blurt.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Peut-on utiliser Blurt sans agent ?',
            a: 'Oui, dictée et texte d’écran fonctionnent seuls ; les agents servent à transformer les enregistrements en tâches.',
          },
          {
            q: 'Blurt fonctionne-t-il hors ligne ?',
            a: 'Selon le projet, la dictée n’a pas besoin de réseau une fois les modèles téléchargés, mais cela n’a pas encore été essayé réseau coupé.',
          },
          {
            q: 'Blurt Remote est-il disponible partout ?',
            a: 'Selon le README, la version App Store n’est pas proposée en Chine continentale.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Blurt est un outil vocal gratuit et très complet pour qui pilote des agents de code, avec dictée locale et code ouvert. À mettre dans la balance : l’historique de 30 jours avec le texte voisin, l’installateur Windows non signé, la retouche uniquement cloud hors Mac et des signalements ouverts. Il convient surtout aux Mac Apple Silicon de 16 GB ou plus ; pour dicter seulement, Handy est plus simple.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[blurt.work](https://blurt.work) et [page anglaise](https://blurt.work/en/) — fonctions, prix et plateformes, consultés le 25 décembre 2026.',
          '[README GitHub](https://github.com/AGIHunt/blurt) et [FAQ](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md) — plateformes, modèles, confidentialité et licence.',
          '[Releases](https://github.com/AGIHunt/blurt/releases) — version 1.4.1 du 20 décembre 2026.',
          'Tickets [151](https://github.com/AGIHunt/blurt/issues/151) et [196](https://github.com/AGIHunt/blurt/issues/196) — signalements d’utilisateurs, ouverts au 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Handy](/fr/power-local-llm/handy-review) — une petite dictée gratuite.',
          '[OpenWhispr](/fr/power-local-llm/openwhispr-review) — dictée locale ou cloud avec notes de réunion.',
          '[SpeakoFlow](/fr/power-local-llm/speakoflow-review) — dictée avec assistant vocal.',
          '[Annuaire des applications d’IA locale](/fr/directory)',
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
    title: 'Blurt guarda el texto junto al cursor: revísalo antes',
    seoTitle: 'Blurt guarda el texto junto al cursor: revísalo antes',
    intro: '[Blurt](https://blurt.work/en/) es una herramienta de entrada por voz gratuita y con licencia MIT para Mac, Windows y Linux que además captura pantallas, notas de voz y grabaciones para agentes de código. Este análisis se basa en la web oficial y en el repositorio, las preguntas frecuentes, las versiones y las incidencias de GitHub, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Blurt.',
    metaDescription: 'Blurt: dictado local gratis para Mac, Windows y Linux. El historial guarda audio y texto cercano 30 días y el instalador de Windows no está firmado.',
    twitterDescription: 'Blurt es dictado local gratuito para quien usa agentes. Su historial guarda 30 días el audio y el texto junto al cursor.',
    audience: 'Para quien dicta a agentes de código y quiere saber qué guarda Blurt, qué necesita la nube y qué recibe cada plataforma.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Blurt análisis',
    targetKeywords: [
      'blurt app',
      'blurt.work',
      'blurt dictado',
      'blurt opiniones',
      'entrada de voz para agentes de ia',
      'dictado local windows linux mac',
      'qwen3-asr dictado',
    ],
    current_models_mentioned: [
      'Qwen3-ASR',
      'Gemma',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Blurt reconoce la voz en tu equipo por defecto, pero sus [preguntas frecuentes](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md) dicen que el historial guarda 30 días el texto, el audio y el texto que rodea el cursor de cada dictado.** **En los ajustes puedes acortarlo o dejar de guardar el audio.**',
    quickAnswerTop: {
      es: {
        question: '¿Blurt es local o en la nube?',
        answer: 'El dictado es local por defecto, según el proyecto; el reconocimiento, el pulido y la traducción en la nube son opcionales. En Windows y Linux el pulido solo usa modelos en la nube.',
        bullets: [
          'Gratis, con licencia MIT, sin cuenta ni límite de palabras según el autor.',
          'Funciona en macOS 13 o posterior, Windows 10 y 11 y Ubuntu 24.04 o Debian 13 en adelante.',
          'Los modelos de voz locales en Mac requieren Apple Silicon.',
          'Las apps de iPhone, iPad y Android solo controlan un ordenador a distancia.',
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
        label: 'Antes de instalar Blurt',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Blurt?',
        anchor: 'what-is-blurt',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'De un vistazo',
        anchor: 'at-a-glance',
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
            text: 'Blurt es una app de entrada por voz que escribe lo que dices en cualquier programa y prepara capturas y grabaciones para agentes de IA.',
          },
          {
            type: 'plain-terms',
            text: 'Pulsas una tecla, hablas, vuelves a pulsar y aparece el texto; otras teclas capturan una zona de la pantalla con tu nota hablada.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.4.1 salió el 20 de diciembre de 2026 y la última actualización del repositorio fue el 23 de diciembre de 2026.',
          'Agentes: Claude Code, Codex y Cursor, entre otros, conectados mediante una habilidad y MCP.',
          'Idiomas: el proyecto probó el dictado en chino, inglés y mezcla de ambos.',
          'Grabaciones: ordenarlas usa tu propio agente y sus tokens.',
          'Autor: AGI Hunt, según el README y la web.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Este análisis se apoya en la web, el repositorio y las incidencias públicas. PromptQuorum no ha instalado, ejecutado ni medido Blurt; las cifras de velocidad y precisión del proyecto no se presentan como hallazgos propios.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Blurt',
        content: '**Decide antes de dictar qué puede contener el historial.**',
        items: [
          'Lo que no se destaca: las [preguntas frecuentes](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md) dicen que Blurt lee unos 500 caracteres alrededor del cursor para escribir bien los nombres (nunca campos de contraseña, y se puede desactivar).',
          'Problemas conocidos, como informes de usuarios abiertos el 25 de diciembre de 2026: [una fuga de memoria en Linux](https://github.com/AGIHunt/blurt/issues/151), registrada contra la versión 1.2.2, y [un pulido en la nube que sustituye palabras correctas por el nombre de la app](https://github.com/AGIHunt/blurt/issues/196).',
          'Cuidado: el instalador de Windows no está firmado y SmartScreen avisa. En Mac pide Micrófono, Accesibilidad, Monitorización de entrada y Grabación de pantalla.',
          'Alternativas: [Handy](/es/power-local-llm/handy-review), [OpenWhispr](/es/power-local-llm/openwhispr-review) o [SpeakoFlow](/es/power-local-llm/speakoflow-review).',
          'Lo que añade esta página: almacenamiento, plataformas, uso de la nube e informes abiertos en un solo lugar.',
        ],
        note: 'Consultado el 25 de diciembre de 2026.',
      },
      overview: {
        id: 'what-is-blurt',
        title: '¿Qué es Blurt?',
        content: [
          '**Blurt no es un agente de IA: alimenta los que ya usas con lo que dices, muestras y grabas.** Además de dictar en el cursor, hace capturas anotadas, notas de voz y grabaciones de pantalla, extrae texto visible y convierte un teléfono en panel táctil, teclado y micrófono.',
          'El código es público en [AGIHunt/blurt](https://github.com/AGIHunt/blurt) con licencia MIT y la [web en inglés](https://blurt.work/en/) lo atribuye a AGI Hunt. La interfaz está en inglés y chino simplificado.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Blurt se descarga de las Releases de GitHub mediante los enlaces de la web oficial.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Mac',
            'Cómo conseguirlo': '[Blurt.dmg](https://github.com/AGIHunt/blurt/releases/latest/download/Blurt.dmg), firmado y notarizado según el README, macOS 13 o posterior',
          },
          {
            'Opción': 'Windows',
            'Cómo conseguirlo': '[.exe de instalación en Releases](https://github.com/AGIHunt/blurt/releases), sin firmar, Windows 10 (1903) o posterior',
          },
          {
            'Opción': 'Linux',
            'Cómo conseguirlo': '[.deb o AppImage en Releases](https://github.com/AGIHunt/blurt/releases), Ubuntu 24.04+ o Debian 13+',
          },
          {
            'Opción': 'Teléfono (control remoto)',
            'Cómo conseguirlo': '[Blurt Remote en la App Store](https://apps.apple.com/app/blurt-remote/id6837930182) o el APK en [Releases](https://github.com/AGIHunt/blurt/releases)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[blurt.work](https://blurt.work)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo conseguirlo': 'No se ha encontrado página propia; consulta el [apartado de privacidad](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[GitHub](https://github.com/AGIHunt/blurt), MIT',
          },
          {
            'Opción': 'Precio',
            'Cómo conseguirlo': 'Gratis',
          },
        ],
        note: 'Versión actual 1.4.1, del 20 de diciembre de 2026; última actualización del repositorio el 23 de diciembre de 2026.',
      },
      features: {
        id: 'at-a-glance',
        title: 'De un vistazo',
        content: [
          '**Son afirmaciones del proyecto; aquí no se ha probado ninguna.**',
        ],
        columns: [
          'Aspecto',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Aspecto: 'Reconocimiento de voz',
            'Lo que dicen las fuentes': 'El de macOS 26 o Qwen3-ASR 1.7B (2,5 GB) en Mac con 16 GB o más; modelos menores con 8 GB',
          },
          {
            Aspecto: 'Windows y Linux',
            'Lo que dicen las fuentes': 'Reconocimiento local en CPU (descarga de alrededor de 1 GB) o modelo en la nube',
          },
          {
            Aspecto: 'Pulido de texto',
            'Lo que dicen las fuentes': 'Local en Mac con 16 GB o más (modelo de 3,4 GB); solo nube en Windows y Linux',
          },
          {
            Aspecto: 'Idiomas',
            'Lo que dicen las fuentes': '30 con Qwen3-ASR',
          },
          {
            Aspecto: 'Texto en directo',
            'Lo que dicen las fuentes': 'Las palabras aparecen mientras hablas',
          },
          {
            Aspecto: 'Servidor API local',
            'Lo que dicen las fuentes': 'No se indica; los agentes se conectan por MCP',
          },
          {
            Aspecto: 'Coste de uso',
            'Lo que dicen las fuentes': 'Gratis; ordenar una grabación cuesta unos 2 $ en tu propio agente, según el autor',
          },
        ],
        note: 'Los modelos locales requieren Apple Silicon; los Mac de 8 GB usan un modelo de voz menor y no pulen en local. Los precios en tu país pueden variar según impuestos locales.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según el proyecto, el dictado, el texto de pantalla y las transcripciones de grabaciones se procesan en tu equipo por defecto.** Según las [preguntas frecuentes](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md), el audio o el texto solo van a un servicio en la nube si añades su clave y activas la función; no hace falta cuenta. El ajuste «On Your Mac Only» mantiene la voz en local aunque haya una clave guardada.',
          'Otras conexiones que cita ese documento: descargas de modelos, comprobaciones de actualización, grabaciones entregadas a tu agente, comentarios que envíes (dictados elegidos, borrados en 14 días) y el control remoto. Entre redes distintas, este puede pasar por el relé gratuito del proyecto en Hong Kong; el proyecto dice que la sesión va cifrada de extremo a extremo.',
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
            App: '[Handy](/es/power-local-llm/handy-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Dictado de escritorio compacto con Whisper o Parakeet en local',
          },
          {
            App: '[OpenWhispr](/es/power-local-llm/openwhispr-review)',
            Plataformas: 'Mac, Windows, Linux, iOS',
            'Precio / licencia': 'Dictado local gratis, planes en la nube de pago / MIT',
            'Diferencia principal': 'Con notas de reuniones y app para iPhone',
          },
          {
            App: '[SpeakoFlow](/es/power-local-llm/speakoflow-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Dictado con asistente de voz y notas de reuniones',
          },
        ],
        note: 'Los datos salen de nuestras fichas del directorio; comprueba cada proyecto. Ninguno se ha probado frente a Blurt.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Se puede usar Blurt sin agentes?',
            a: 'Sí, el dictado y el texto de pantalla funcionan solos; los agentes sirven para convertir grabaciones en tareas.',
          },
          {
            q: '¿Funciona sin conexión?',
            a: 'Según el proyecto, el dictado no necesita red tras descargar los modelos, aunque aún no lo ha probado con la red cortada.',
          },
          {
            q: '¿Blurt Remote está en todas partes?',
            a: 'Según el README, la versión de la App Store no está disponible en China continental.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Blurt es una herramienta de voz gratuita y muy amplia para quien dirige agentes de código, con dictado local y código abierto. Hay que valorar el historial de 30 días con el texto cercano, el instalador de Windows sin firmar, el pulido solo en la nube fuera del Mac y los informes abiertos. Encaja sobre todo en Mac Apple Silicon con 16 GB o más; si solo quieres dictar, Handy es más sencillo.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[blurt.work](https://blurt.work) y [página en inglés](https://blurt.work/en/) — funciones, precio y plataformas, consultados el 25 de diciembre de 2026.',
          '[README de GitHub](https://github.com/AGIHunt/blurt) y [preguntas frecuentes](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md) — plataformas, modelos, privacidad y licencia.',
          '[Releases](https://github.com/AGIHunt/blurt/releases) — versión 1.4.1 del 20 de diciembre de 2026.',
          'Incidencias [151](https://github.com/AGIHunt/blurt/issues/151) y [196](https://github.com/AGIHunt/blurt/issues/196) — informes de usuarios, abiertos el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Handy](/es/power-local-llm/handy-review) — una app de dictado gratuita y pequeña.',
          '[OpenWhispr](/es/power-local-llm/openwhispr-review) — dictado local o en la nube con notas de reuniones.',
          '[SpeakoFlow](/es/power-local-llm/speakoflow-review) — dictado con asistente de voz.',
          '[Directorio de apps de IA local](/es/directory)',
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
    title: 'Blurt guarda o texto ao redor do cursor: confira',
    seoTitle: 'Blurt guarda o texto ao redor do cursor: confira',
    intro: 'O [Blurt](https://blurt.work/en/) é uma ferramenta de entrada por voz gratuita, de licença MIT, para Mac, Windows e Linux, que também captura telas, notas de voz e gravações para agentes de código. Esta análise se baseia no site oficial e no repositório, nas perguntas frequentes, nas versões e nas issues do GitHub, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Blurt.',
    metaDescription: 'Blurt: ditado local grátis para Mac, Windows e Linux. O histórico guarda áudio e texto próximo por 30 dias, e o instalador do Windows não é assinado.',
    twitterDescription: 'O Blurt é ditado local gratuito para quem usa agentes. O histórico guarda por 30 dias o áudio e o texto ao redor do cursor.',
    audience: 'Para quem dita para agentes de código e quer saber o que o Blurt guarda, o que precisa da nuvem e o que cada plataforma recebe.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Blurt análise',
    targetKeywords: [
      'blurt app',
      'blurt.work',
      'blurt ditado',
      'blurt é bom',
      'entrada de voz para agentes de ia',
      'ditado local windows linux mac',
      'qwen3-asr ditado',
    ],
    current_models_mentioned: [
      'Qwen3-ASR',
      'Gemma',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**O Blurt reconhece a fala no seu computador por padrão, mas as [perguntas frequentes](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md) dizem que o histórico guarda por 30 dias o texto, o áudio e o texto ao redor do cursor de cada ditado.** **Nos ajustes dá para reduzir o prazo ou parar de guardar o áudio.**',
    quickAnswerTop: {
      pt: {
        question: 'O Blurt é local ou na nuvem?',
        answer: 'O ditado é local por padrão, segundo o projeto; reconhecimento, polimento e tradução na nuvem são opcionais. No Windows e no Linux o polimento usa apenas modelos na nuvem.',
        bullets: [
          'Grátis, sob licença MIT, sem conta nem limite de palavras, segundo o autor.',
          'Roda no macOS 13 ou superior, Windows 10 e 11 e Ubuntu 24.04 ou Debian 13 em diante.',
          'Modelos de voz locais no Mac exigem Apple Silicon.',
          'Os apps de iPhone, iPad e Android apenas controlam um computador à distância.',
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
        label: 'Antes de instalar o Blurt',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Blurt?',
        anchor: 'what-is-blurt',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Em resumo',
        anchor: 'at-a-glance',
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
            text: 'O Blurt é um app de entrada por voz que digita o que você fala em qualquer programa e prepara capturas e gravações para agentes de IA.',
          },
          {
            type: 'plain-terms',
            text: 'Você toca numa tecla, fala, toca de novo e o texto aparece; outras teclas capturam um trecho da tela com a sua nota falada.',
          },
        ],
        items: [
          'Manutenção: a versão 1.4.1 saiu em 20 de dezembro de 2026 e a última atualização do repositório foi em 23 de dezembro de 2026.',
          'Agentes: Claude Code, Codex e Cursor, entre outros, ligados por uma skill e por MCP.',
          'Idiomas: o projeto testou o ditado em chinês, inglês e mistura dos dois.',
          'Gravações: organizá-las usa o seu próprio agente e os tokens dele.',
          'Autor: AGI Hunt, conforme o README e o site.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se apoia no site, no repositório e nas issues públicas. A PromptQuorum não instalou, executou nem mediu o Blurt; os números de velocidade e precisão do projeto não são tratados como achados nossos.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Blurt',
        content: '**Decida antes de ditar o que o histórico pode conter.**',
        items: [
          'O que não aparece em destaque: as [perguntas frequentes](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md) dizem que o Blurt lê cerca de 500 caracteres ao redor do cursor para acertar nomes (nunca campos de senha, e dá para desligar).',
          'Problemas conhecidos, como relatos de usuários abertos em 25 de dezembro de 2026: [um vazamento de memória no Linux](https://github.com/AGIHunt/blurt/issues/151), registrado na versão 1.2.2, e [polimento na nuvem trocando palavras certas pelo nome do app](https://github.com/AGIHunt/blurt/issues/196).',
          'Atenção: o instalador do Windows não é assinado e o SmartScreen avisa. No Mac ele pede Microfone, Acessibilidade, Monitoramento de Entrada e Gravação de Tela.',
          'Alternativas: [Handy](/pt/power-local-llm/handy-review), [OpenWhispr](/pt/power-local-llm/openwhispr-review) ou [SpeakoFlow](/pt/power-local-llm/speakoflow-review).',
          'O que esta página acrescenta: armazenamento, plataformas, uso de nuvem e relatos abertos num só lugar.',
        ],
        note: 'Consultado em 25 de dezembro de 2026.',
      },
      overview: {
        id: 'what-is-blurt',
        title: 'O que é o Blurt?',
        content: [
          '**O Blurt não é um agente de IA: ele alimenta os que você já usa com o que você fala, mostra e grava.** Além de ditar no cursor, faz capturas anotadas, notas de voz e gravações de tela, extrai texto visível e transforma um telefone em touchpad, teclado e microfone.',
          'O código é público em [AGIHunt/blurt](https://github.com/AGIHunt/blurt) sob licença MIT, e o [site em inglês](https://blurt.work/en/) o atribui à AGI Hunt. A interface está em inglês e chinês simplificado.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Blurt é baixado das Releases do GitHub pelos links do site oficial.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Mac',
            'Como obter': '[Blurt.dmg](https://github.com/AGIHunt/blurt/releases/latest/download/Blurt.dmg), assinado e notarizado segundo o README, macOS 13 ou superior',
          },
          {
            'Opção': 'Windows',
            'Como obter': '[.exe de instalação nas Releases](https://github.com/AGIHunt/blurt/releases), sem assinatura, Windows 10 (1903) ou superior',
          },
          {
            'Opção': 'Linux',
            'Como obter': '[.deb ou AppImage nas Releases](https://github.com/AGIHunt/blurt/releases), Ubuntu 24.04+ ou Debian 13+',
          },
          {
            'Opção': 'Telefone (controle remoto)',
            'Como obter': '[Blurt Remote na App Store](https://apps.apple.com/app/blurt-remote/id6837930182) ou o APK nas [Releases](https://github.com/AGIHunt/blurt/releases)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[blurt.work](https://blurt.work)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': 'Nenhuma página própria encontrada; veja a [parte de privacidade](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub](https://github.com/AGIHunt/blurt), MIT',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Grátis',
          },
        ],
        note: 'Versão atual 1.4.1, de 20 de dezembro de 2026; última atualização do repositório em 23 de dezembro de 2026.',
      },
      features: {
        id: 'at-a-glance',
        title: 'Em resumo',
        content: [
          '**São afirmações do projeto; nada foi testado aqui.**',
        ],
        columns: [
          'Item',
          'O que as fontes dizem',
        ],
        rows: [
          {
            Item: 'Reconhecimento de voz',
            'O que as fontes dizem': 'O do macOS 26 ou Qwen3-ASR 1.7B (2,5 GB) em Macs com 16 GB ou mais; modelos menores com 8 GB',
          },
          {
            Item: 'Windows e Linux',
            'O que as fontes dizem': 'Reconhecimento local na CPU (download de cerca de 1 GB) ou modelo na nuvem',
          },
          {
            Item: 'Polimento de texto',
            'O que as fontes dizem': 'Local em Macs com 16 GB ou mais (modelo de 3,4 GB); só nuvem no Windows e no Linux',
          },
          {
            Item: 'Idiomas',
            'O que as fontes dizem': '30 com Qwen3-ASR',
          },
          {
            Item: 'Texto ao vivo',
            'O que as fontes dizem': 'As palavras aparecem enquanto você fala',
          },
          {
            Item: 'Servidor de API local',
            'O que as fontes dizem': 'Não informado; agentes se conectam via MCP',
          },
          {
            Item: 'Custo de uso',
            'O que as fontes dizem': 'Grátis; organizar uma gravação custa cerca de US$ 2 no seu próprio agente, segundo o autor',
          },
        ],
        note: 'Modelos locais exigem Apple Silicon; Macs de 8 GB usam um modelo de voz menor e não fazem o polimento localmente. Os preços no Brasil podem variar bastante devido a impostos de importação.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o projeto, o ditado, o texto de tela e as transcrições de gravações são processados no seu aparelho por padrão.** De acordo com as [perguntas frequentes](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md), áudio ou texto só vão para um serviço na nuvem se você adicionar a chave e ligar a função; não é preciso conta. O ajuste “On Your Mac Only” mantém a voz local mesmo com uma chave salva.',
          'Outras conexões citadas no documento: download de modelos, verificação de atualizações, gravações entregues ao seu agente, feedback que você enviar (ditados escolhidos, apagados em até 14 dias) e controle remoto. Entre redes diferentes, ele pode passar pelo relé gratuito do projeto em Hong Kong; o projeto diz que a sessão é criptografada de ponta a ponta.',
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
            App: '[Handy](/pt/power-local-llm/handy-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Ditado de desktop enxuto com Whisper ou Parakeet local',
          },
          {
            App: '[OpenWhispr](/pt/power-local-llm/openwhispr-review)',
            Plataformas: 'Mac, Windows, Linux, iOS',
            'Preço / licença': 'Ditado local grátis, planos de nuvem pagos / MIT',
            'Principal diferença': 'Com notas de reunião e app para iPhone',
          },
          {
            App: '[SpeakoFlow](/pt/power-local-llm/speakoflow-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Ditado com assistente de voz e notas de reunião',
          },
        ],
        note: 'Os dados vêm das nossas fichas do diretório; confira cada projeto. Nenhum foi testado contra o Blurt.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Dá para usar o Blurt sem agentes?',
            a: 'Sim, o ditado e o texto de tela funcionam sozinhos; os agentes servem para transformar gravações em tarefas.',
          },
          {
            q: 'O Blurt funciona offline?',
            a: 'Segundo o projeto, o ditado não precisa de rede depois de baixar os modelos, mas isso ainda não foi testado com a rede desligada.',
          },
          {
            q: 'O Blurt Remote está em todo lugar?',
            a: 'Segundo o README, a versão da App Store não está disponível na China continental.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Blurt é uma ferramenta de voz gratuita e bem ampla para quem comanda agentes de código, com ditado local e código aberto. Pese o histórico de 30 dias com o texto ao redor, o instalador de Windows sem assinatura, o polimento só na nuvem fora do Mac e os relatos abertos. Serve melhor a Macs Apple Silicon com 16 GB ou mais; se você só quer ditar, o Handy é mais simples.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[blurt.work](https://blurt.work) e [página em inglês](https://blurt.work/en/) — recursos, preço e plataformas, consultados em 25 de dezembro de 2026.',
          '[README no GitHub](https://github.com/AGIHunt/blurt) e [perguntas frequentes](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md) — plataformas, modelos, privacidade e licença.',
          '[Releases](https://github.com/AGIHunt/blurt/releases) — versão 1.4.1 de 20 de dezembro de 2026.',
          'Issues [151](https://github.com/AGIHunt/blurt/issues/151) e [196](https://github.com/AGIHunt/blurt/issues/196) — relatos de usuários, abertos em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Handy](/pt/power-local-llm/handy-review) — um app de ditado grátis e enxuto.',
          '[OpenWhispr](/pt/power-local-llm/openwhispr-review) — ditado local ou na nuvem com notas de reunião.',
          '[SpeakoFlow](/pt/power-local-llm/speakoflow-review) — ditado com assistente de voz.',
          '[Diretório de apps de IA local](/pt/directory)',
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
    title: 'Blurtはカーソル周辺の文章も保存：導入前に確認',
    seoTitle: 'Blurtはカーソル周辺の文章も保存：導入前に確認',
    intro: '[Blurt](https://blurt.work/en/)はMac・Windows・Linux向けの無料MITライセンス音声入力ツールで、コーディングエージェントに渡すスクリーンショット、音声メモ、画面録画の機能もあります。本記事は公式サイトとGitHubのリポジトリ、FAQ、リリース、課題一覧を2026年12月25日に確認して作成しました。PromptQuorumはインストールも検証もしていません。',
    metaDescription: 'BlurtはMac・Windows・Linux向けの無料ローカル音声入力です。履歴は音声と周辺の文章を30日保存し、Windows版インストーラーは未署名です。確認点を整理します。',
    twitterDescription: 'Blurtはエージェント利用者向けの無料ローカル音声入力。履歴は音声とカーソル周辺の文章を30日保持します。',
    audience: 'コーディングエージェントに口述する人で、Blurtが何を保存し、何にクラウドが必要で、OSごとに何が使えるかを知りたい人向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Blurt レビュー',
    targetKeywords: [
      'blurt app',
      'blurt.work',
      'blurt 音声入力',
      'blurt レビュー',
      'aiエージェント 音声入力',
      'ローカル 音声入力 windows linux mac',
      'qwen3-asr 音声入力',
    ],
    current_models_mentioned: [
      'Qwen3-ASR',
      'Gemma',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Blurtは標準でコンピュータ上で音声認識しますが、[FAQ](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md)によると、履歴には各入力の文章、音声、カーソル周辺の文章が30日間保存されます。** **設定で期間を短くしたり、音声の保存を止めたりできます。**',
    quickAnswerTop: {
      ja: {
        question: 'Blurtはローカルですか、クラウドですか？',
        answer: 'プロジェクトによれば音声入力は標準でローカルで、クラウドの認識・整形・翻訳は任意です。WindowsとLinuxの整形はクラウドモデルのみです。',
        bullets: [
          '無料のMITライセンスで、開発者によればアカウントも文字数制限もありません。',
          'macOS 13以降、Windows 10/11、Ubuntu 24.04以降またはDebian 13以降で動作します。',
          'Macのローカル音声モデルはApple Siliconが必要です。',
          'iPhone、iPad、Androidのアプリはコンピュータの遠隔操作専用です。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡易回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Blurtをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Blurtとは',
        anchor: 'what-is-blurt',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '早見表',
        anchor: 'at-a-glance',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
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
            text: 'Blurtは、話した内容をどのアプリにも入力し、スクリーンショットや録画をAIエージェント向けにまとめる音声入力アプリです。',
          },
          {
            type: 'plain-terms',
            text: 'キーを押して話し、もう一度押すと文章が現れます。別のキーで画面の一部を話した注釈付きで取り込めます。',
          },
        ],
        items: [
          '保守状況：バージョン1.4.1は2026年12月20日公開、リポジトリの最終更新は2026年12月23日です。',
          'エージェント：Claude Code、Codex、CursorなどをスキルとMCPで接続します。',
          '言語：プロジェクトは中国語、英語、中英混じりで音声入力をテストしています。',
          '録画：整理には自分のエージェントとそのトークンを使います。',
          '開発元：READMEと公式サイトによるとAGI Huntです。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本記事は開発元のサイト、リポジトリ、公開課題に基づきます。PromptQuorumはインストール・実行・計測していないため、プロジェクトが公表する速度や精度の数値は当サイトの知見として扱いません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Blurtをインストールする前に',
        content: '**話す前に、履歴に何を残してよいか決めてください。**',
        items: [
          '目立たない点：[FAQ](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md)によると、Blurtは固有名詞を正しく書くためにカーソル周辺の約500文字を読みます(パスワード欄は読まず、オフにもできます)。',
          '既知の問題(2026年12月25日時点で未解決の利用者報告)：[Linuxでのメモリリーク](https://github.com/AGIHunt/blurt/issues/151)(バージョン1.2.2について報告)、[クラウド整形が正しい語をアプリ名に置き換える](https://github.com/AGIHunt/blurt/issues/196)。',
          '注意：Windows版インストーラーは未署名でSmartScreenが警告します。Macではマイク、アクセシビリティ、入力監視、画面収録の許可が必要です。',
          '代替：[Handy](/ja/power-local-llm/handy-review)、[OpenWhispr](/ja/power-local-llm/openwhispr-review)、[SpeakoFlow](/ja/power-local-llm/speakoflow-review)。',
          'このページが加える情報：保存内容、OSごとの差、クラウド利用、未解決の報告を一か所にまとめています。',
        ],
        note: '2026年12月25日に確認。',
      },
      overview: {
        id: 'what-is-blurt',
        title: 'Blurtとは',
        content: [
          '**Blurt自体はAIエージェントではなく、すでに使っているエージェントに、話したこと、見せたこと、録ったものを渡す道具です。** カーソル位置への音声入力に加え、注釈付きスクリーンショット、音声メモ、画面録画、画面上の文字の抽出、スマホをトラックパッド・キーボード・マイクにする機能があります。',
          'コードは[AGIHunt/blurt](https://github.com/AGIHunt/blurt)でMITライセンスで公開され、[英語版サイト](https://blurt.work/en/)はAGI Hunt製としています。画面の言語は英語と簡体字中国語で、日本語はありません。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**公式サイトのリンクからGitHub Releasesの配布ファイルをダウンロードします。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Mac',
            '入手方法': '[Blurt.dmg](https://github.com/AGIHunt/blurt/releases/latest/download/Blurt.dmg)(READMEによると署名・公証済み)、macOS 13以降',
          },
          {
            '項目': 'Windows',
            '入手方法': '[Releasesのインストーラー .exe](https://github.com/AGIHunt/blurt/releases)(未署名)、Windows 10(1903)以降',
          },
          {
            '項目': 'Linux',
            '入手方法': '[Releasesの.debまたはAppImage](https://github.com/AGIHunt/blurt/releases)、Ubuntu 24.04以降かDebian 13以降',
          },
          {
            '項目': 'スマホ(遠隔操作)',
            '入手方法': '[App StoreのBlurt Remote](https://apps.apple.com/app/blurt-remote/id6837930182)、または[Releases](https://github.com/AGIHunt/blurt/releases)のAPK',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[blurt.work](https://blurt.work)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '専用ページは見つかりません。[FAQのプライバシー欄](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md)を参照',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[GitHub](https://github.com/AGIHunt/blurt)、MIT',
          },
          {
            '項目': '価格',
            '入手方法': '無料',
          },
        ],
        note: '最新版は2026年12月20日公開の1.4.1で、リポジトリの最終更新は2026年12月23日です。',
      },
      features: {
        id: 'at-a-glance',
        title: '早見表',
        content: [
          '**以下はプロジェクトの説明で、当サイトでは検証していません。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': '音声認識',
            '情報源の記載': 'macOS 26の内蔵認識、または16 GB以上のMacでQwen3-ASR 1.7B(2.5 GB)。8 GBでは小型モデル',
          },
          {
            '項目': 'Windows/Linux',
            '情報源の記載': 'CPUでのローカル認識(約1 GBのダウンロード)かクラウドモデル',
          },
          {
            '項目': '文章の整形',
            '情報源の記載': '16 GB以上のMacはローカル(3.4 GBのモデル)。WindowsとLinuxはクラウドのみ',
          },
          {
            '項目': '言語',
            '情報源の記載': 'Qwen3-ASRで30言語',
          },
          {
            '項目': 'リアルタイム表示',
            '情報源の記載': '話しながら文字が表示されます',
          },
          {
            '項目': 'ローカルAPIサーバー',
            '情報源の記載': '記載なし。エージェントはMCPで接続',
          },
          {
            '項目': '利用コスト',
            '情報源の記載': '無料。録画の整理は開発者によると自分のエージェントで約2ドル',
          },
        ],
        note: 'ローカルモデルはApple Siliconが必要です。8 GBのMacは小型の音声モデル(中国語・英語・日本語向けはFun-ASR-Nano)を使い、ローカル整形はしません。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プロジェクトによると、音声入力、画面の文字、録画の文字起こしは標準で端末内で処理されます。** [FAQ](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md)では、音声や文章がクラウドに送られるのはキーを登録して機能をオンにした場合だけで、アカウントは不要です。「On Your Mac Only」設定にすると、キーがあっても音声はローカルのままです。',
          'FAQが挙げる他の通信は、モデルのダウンロード、更新確認、エージェントに渡す録画、送信するフィードバック(選んだ入力で14日以内に削除)、遠隔操作です。異なるネットワーク間の遠隔操作は香港の無料共有リレーを経由することがあり、プロジェクトはエンドツーエンドで暗号化されると述べています。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応OS',
          '価格 / ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Handy](/ja/power-local-llm/handy-review)',
            '対応OS': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'WhisperかParakeetをローカルで使う小型の音声入力',
          },
          {
            'アプリ': '[OpenWhispr](/ja/power-local-llm/openwhispr-review)',
            '対応OS': 'Mac, Windows, Linux, iOS',
            '価格 / ライセンス': 'ローカル入力は無料、クラウドは有料 / MIT',
            '主な違い': '会議メモとiPhoneアプリもあります',
          },
          {
            'アプリ': '[SpeakoFlow](/ja/power-local-llm/speakoflow-review)',
            '対応OS': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': '音声アシスタントと会議メモを備えた音声入力',
          },
        ],
        note: '内容は当サイトのディレクトリ掲載情報です。各プロジェクトで確認してください。比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'エージェントなしでも使えますか？',
            a: '使えます。音声入力と画面の文字抽出は単独で動き、エージェントは録画をタスクにする際に必要です。',
          },
          {
            q: 'オフラインで使えますか？',
            a: 'プロジェクトによるとモデル取得後は通信不要ですが、ネットワークを切った状態ではまだ試していないとしています。',
          },
          {
            q: 'Blurt Remoteはどこでも使えますか？',
            a: 'READMEによると、App Store版は中国本土では提供されていません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Blurtはコーディングエージェントを使う人向けの無料で多機能な音声ツールで、ローカル音声入力と公開コードが強みです。周辺の文章を含む30日の履歴、未署名のWindowsインストーラー、Mac以外はクラウド整形のみ、未解決の報告は考慮が必要です。16 GB以上のApple Silicon Macに特に向き、音声入力だけならHandyが手軽です。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[blurt.work](https://blurt.work)と[英語ページ](https://blurt.work/en/) — 機能、価格、対応OS(2026年12月25日確認)。',
          '[GitHubのREADME](https://github.com/AGIHunt/blurt)と[FAQ](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md) — 対応OS、モデル、プライバシー、ライセンス。',
          '[Releases](https://github.com/AGIHunt/blurt/releases) — 2026年12月20日の1.4.1。',
          '課題[151](https://github.com/AGIHunt/blurt/issues/151)と[196](https://github.com/AGIHunt/blurt/issues/196) — 利用者の報告(2026年12月25日時点で未解決)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Handy](/ja/power-local-llm/handy-review) — 小型の無料音声入力アプリ。',
          '[OpenWhispr](/ja/power-local-llm/openwhispr-review) — ローカル・クラウド両対応で会議メモ付き。',
          '[SpeakoFlow](/ja/power-local-llm/speakoflow-review) — 音声アシスタント付きの音声入力。',
          '[ローカルAIアプリ一覧](/ja/directory)',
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
    title: 'Blurt 会保存光标周围的文字：使用之前请先核对',
    seoTitle: 'Blurt 会保存光标周围的文字：使用之前请先核对',
    intro: '[Blurt](https://blurt.work) 是一款免费、MIT 许可的语音输入工具，支持 Mac、Windows 和 Linux，还能为编程 Agent 截图、录语音备注和录屏。本文依据官网以及 GitHub 仓库、常见问题、版本发布和问题列表撰写（查阅日期 2026 年 12 月 25 日），PromptQuorum 未安装或测试过它。',
    metaDescription: 'Blurt 是支持 Mac、Windows、Linux 的免费本地听写工具。历史记录保存音频和周围文字 30 天，Windows 安装包未签名。本文整理使用前应核对的内容。',
    twitterDescription: 'Blurt 是面向 Agent 用户的免费本地听写。历史记录默认保存音频和光标周围文字 30 天。',
    audience: '适合向编程 Agent 口述、想了解 Blurt 保存什么、哪些功能需要云端以及各系统差异的读者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Blurt 评测',
    targetKeywords: [
      'blurt app',
      'blurt.work',
      'blurt 语音输入',
      'blurt 评测',
      'ai agent 语音输入法',
      '本地 听写 windows linux mac',
      'qwen3-asr 听写',
    ],
    current_models_mentioned: [
      'Qwen3-ASR',
      'Gemma',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Blurt 默认在你的电脑上识别语音，但其[常见问题](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md)称，听写历史会把每次听写的文字、音频和光标周围的文字保存 30 天。** **可在设置中缩短期限或停止保存音频。**',
    quickAnswerTop: {
      zh: {
        question: 'Blurt 是本地运行还是依赖云端？',
        answer: '项目称听写默认在本地完成，云端识别、润色和翻译为可选项。Windows 和 Linux 上的润色只能用云端模型。',
        bullets: [
          '免费、MIT 许可，开发者称无需账号、不限字数。',
          '支持 macOS 13 及以上、Windows 10/11、Ubuntu 24.04 或 Debian 13 及以上。',
          'Mac 上的本地语音模型需要 Apple 芯片。',
          'iPhone、iPad 和 Android 应用仅用于远程控制电脑。',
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
        label: '安装 Blurt 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Blurt 是什么？',
        anchor: 'what-is-blurt',
      },
      {
        label: '如何获取',
        anchor: 'get-it',
      },
      {
        label: '一览',
        anchor: 'at-a-glance',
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
            text: 'Blurt 是一款语音输入应用，能把你说的话打到任何程序里，并把截图和录屏整理给 AI Agent。',
          },
          {
            type: 'plain-terms',
            text: '按一下键、说话、再按一下，文字就出现了；另外的快捷键可截取屏幕区域并附上语音说明。',
          },
        ],
        items: [
          '维护情况：1.4.1 版于 2026 年 12 月 20 日发布，仓库最近一次更新为 2026 年 12 月 23 日。',
          'Agent：支持 Claude Code、Codex、Cursor 等，通过技能和 MCP 连接。',
          '语言：项目用中文、英文和中英混合测试过听写。',
          '录屏：整理录屏使用你自己的 Agent 和它的 token。',
          '开发者：据 README 和官网为 AGI Hunt。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文基于开发者的网站、仓库和公开问题。PromptQuorum 未安装、运行或测量过 Blurt，因此项目公布的速度和准确率数字不作为本站结论。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Blurt 之前',
        content: '**开口之前，先决定历史记录里可以留下什么。**',
        items: [
          '不显眼的一点：[常见问题](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md)称 Blurt 会读取光标附近约 500 个字符以正确书写人名（不读密码框，可关闭）。',
          '已知问题（用户报告，2026 年 12 月 25 日仍未关闭）：[Linux 上的内存泄漏](https://github.com/AGIHunt/blurt/issues/151)（针对 1.2.2 版报告）、[云端润色把正确的词改成应用名](https://github.com/AGIHunt/blurt/issues/196)。',
          '需要留意：Windows 安装包未签名，SmartScreen 会提示。Mac 上需要麦克风、辅助功能、输入监控和屏幕录制权限。',
          '替代方案：[Handy](/zh/power-local-llm/handy-review)、[OpenWhispr](/zh/power-local-llm/openwhispr-review) 或 [SpeakoFlow](/zh/power-local-llm/speakoflow-review)。',
          '本页补充：把存储内容、系统差异、云端使用和未关闭的报告放在一处。',
        ],
        note: '查阅日期：2026 年 12 月 25 日。',
      },
      overview: {
        id: 'what-is-blurt',
        title: 'Blurt 是什么？',
        content: [
          '**Blurt 本身不是 AI Agent，而是把你说的、展示的和录下的内容交给你已在用的 Agent。** 除了在光标处听写，它还能做带标注的截图、语音备注、录屏、提取屏幕文字，并让手机充当触控板、键盘和麦克风。',
          '代码以 MIT 许可发布在 [AGIHunt/blurt](https://github.com/AGIHunt/blurt)，[英文网站](https://blurt.work/en/)标明由 AGI Hunt 制作。界面语言为英文和简体中文。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '如何获取',
        content: [
          '**通过官网链接从 GitHub Releases 下载。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Mac',
            '获取方式': '[Blurt.dmg](https://github.com/AGIHunt/blurt/releases/latest/download/Blurt.dmg)（README 称已签名公证），macOS 13 及以上',
          },
          {
            '选项': 'Windows',
            '获取方式': '[Releases 中的安装程序 .exe](https://github.com/AGIHunt/blurt/releases)（未签名），Windows 10（1903）及以上',
          },
          {
            '选项': 'Linux',
            '获取方式': '[Releases 中的 .deb 或 AppImage](https://github.com/AGIHunt/blurt/releases)，Ubuntu 24.04+ 或 Debian 13+',
          },
          {
            '选项': '手机（远程控制）',
            '获取方式': '[App Store 的 Blurt Remote](https://apps.apple.com/app/blurt-remote/id6837930182) 或 [Releases](https://github.com/AGIHunt/blurt/releases) 里的 APK',
          },
          {
            '选项': '官网',
            '获取方式': '[blurt.work](https://blurt.work)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '未找到单独页面，见[常见问题的隐私部分](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md)',
          },
          {
            '选项': '源代码',
            '获取方式': '[GitHub](https://github.com/AGIHunt/blurt)，MIT',
          },
          {
            '选项': '价格',
            '获取方式': '免费',
          },
        ],
        note: '当前版本为 2026 年 12 月 20 日发布的 1.4.1，仓库最近更新为 2026 年 12 月 23 日。',
      },
      features: {
        id: 'at-a-glance',
        title: '一览',
        content: [
          '**以下为项目方说法，本站均未测试。**',
        ],
        columns: [
          '项目',
          '来源说法',
        ],
        rows: [
          {
            '项目': '语音识别',
            '来源说法': 'macOS 26 内置识别，或在 16 GB 及以上 Mac 上用 Qwen3-ASR 1.7B（2.5 GB）；8 GB 机型用小模型',
          },
          {
            '项目': 'Windows 与 Linux',
            '来源说法': 'CPU 本地识别（下载约 1 GB）或云端模型',
          },
          {
            '项目': '文字润色',
            '来源说法': '16 GB 及以上 Mac 可本地润色（3.4 GB 模型）；Windows 和 Linux 只能用云端',
          },
          {
            '项目': '语言',
            '来源说法': 'Qwen3-ASR 支持 30 种',
          },
          {
            '项目': '实时显示',
            '来源说法': '说话时即显示文字',
          },
          {
            '项目': '本地 API 服务',
            '来源说法': '未说明；Agent 通过 MCP 连接',
          },
          {
            '项目': '使用成本',
            '来源说法': '免费；开发者称整理一次录屏在你自己的 Agent 上约花 $2',
          },
        ],
        note: '本地模型需要 Apple 芯片；8 GB 内存的 Mac 使用更小的语音模型，且不做本地润色。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**项目称听写、屏幕取字和录屏转写默认在你的设备上处理。** 据[常见问题](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md)，只有添加云端密钥并开启功能后，音频或文字才会发送到云服务，且无需账号。开启“On Your Mac Only”后，即使保存了密钥，语音也留在本地。',
          '文档列出的其他联网行为包括：下载模型、检查更新、把录屏交给你的 Agent、你主动发送的反馈（所选听写，14 天内删除）以及远程控制。跨网络时，远程控制可能经过项目在香港的免费共享中转服务器；项目称会话端到端加密。',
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
            '应用': '[Handy](/zh/power-local-llm/handy-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '小巧的桌面听写，本地运行 Whisper 或 Parakeet',
          },
          {
            '应用': '[OpenWhispr](/zh/power-local-llm/openwhispr-review)',
            '平台': 'Mac, Windows, Linux, iOS',
            '价格 / 许可证': '本地听写免费，云端套餐付费 / MIT',
            '主要区别': '带会议纪要，另有 iPhone 应用',
          },
          {
            '应用': '[SpeakoFlow](/zh/power-local-llm/speakoflow-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '带语音助手和会议纪要的听写',
          },
        ],
        note: '信息来自本站目录条目，请向各项目核实。我们未将它们与 Blurt 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '不用 Agent 能用吗？',
            a: '能，听写和屏幕取字可独立使用；把录屏变成任务才需要 Agent。',
          },
          {
            q: '能离线使用吗？',
            a: '项目称下载模型后听写无需网络，但注明尚未在断网状态下测试。',
          },
          {
            q: 'Blurt Remote 到处都能下载吗？',
            a: 'README 称 App Store 版本在中国大陆不提供。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Blurt 是给指挥编程 Agent 的人用的免费、功能很全的语音工具，本地听写、代码公开。需要权衡：包含周围文字的 30 天历史、未签名的 Windows 安装包、Mac 之外只能云端润色，以及尚未关闭的用户报告。最适合 16 GB 及以上的 Apple 芯片 Mac；只想听写的话，Handy 更简单。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[blurt.work](https://blurt.work) 与[英文页面](https://blurt.work/en/) — 功能、价格与平台，2026 年 12 月 25 日查阅。',
          '[GitHub README](https://github.com/AGIHunt/blurt) 与[常见问题](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md) — 平台、模型、隐私与许可。',
          '[Releases](https://github.com/AGIHunt/blurt/releases) — 2026 年 12 月 20 日的 1.4.1 版。',
          '问题 [151](https://github.com/AGIHunt/blurt/issues/151) 和 [196](https://github.com/AGIHunt/blurt/issues/196) — 用户报告，2026 年 12 月 25 日仍未关闭。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Handy](/zh/power-local-llm/handy-review) — 小巧的免费听写应用。',
          '[OpenWhispr](/zh/power-local-llm/openwhispr-review) — 本地或云端听写，带会议纪要。',
          '[SpeakoFlow](/zh/power-local-llm/speakoflow-review) — 带语音助手的听写。',
          '[本地 AI 应用目录](/zh/directory)',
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
    title: 'Blurt يحفظ النص المحيط بالمؤشر: تحقّق قبل الاستخدام',
    seoTitle: 'Blurt يحفظ النص المحيط بالمؤشر: تحقّق قبل الاستخدام',
    intro: '[Blurt](https://blurt.work/en/) أداة إدخال صوتي مجانية برخصة MIT لأنظمة Mac وWindows وLinux، وتلتقط أيضاً لقطات الشاشة والملاحظات الصوتية وتسجيلات الشاشة لوكلاء البرمجة. يستند هذا العرض إلى الموقع الرسمي ومستودع GitHub والأسئلة الشائعة والإصدارات وسجل المشكلات كما اطّلعنا عليها في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum التطبيق ولم يختبره.',
    metaDescription: 'Blurt إملاء محلي مجاني على Mac وWindows وLinux. يحفظ السجل الصوت والنص المجاور 30 يوماً، ومثبّت Windows غير موقّع. ما ينبغي فحصه.',
    twitterDescription: 'Blurt إملاء محلي مجاني لمستخدمي الوكلاء. يحتفظ سجلّه بالصوت والنص المحيط بالمؤشر 30 يوماً.',
    audience: 'لمن يُملي على وكلاء البرمجة ويريد معرفة ما يحفظه Blurt وما يحتاج السحابة وما تقدمه كل منصة.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Blurt',
    targetKeywords: [
      'blurt app',
      'blurt.work',
      'إملاء blurt',
      'مراجعة blurt',
      'إدخال صوتي لوكلاء الذكاء الاصطناعي',
      'إملاء محلي ويندوز لينكس ماك',
      'qwen3-asr إملاء',
    ],
    current_models_mentioned: [
      'Qwen3-ASR',
      'Gemma',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**يتعرّف Blurt على الكلام على حاسوبك افتراضياً، لكن [الأسئلة الشائعة](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md) تقول إن سجل الإملاء يحفظ لكل إملاء نصه وصوته والنص المحيط بالمؤشر لمدة 30 يوماً.** **يمكنك من الإعدادات تقصير المدة أو إيقاف حفظ الصوت.**',
    quickAnswerTop: {
      ar: {
        question: 'هل Blurt محلي أم سحابي؟',
        answer: 'الإملاء محلي افتراضياً بحسب المشروع؛ والتعرّف والتحسين والترجمة السحابية اختيارية. على Windows وLinux يقتصر التحسين على النماذج السحابية.',
        bullets: [
          'مجاني برخصة MIT، دون حساب أو حد للكلمات وفق المطوّر.',
          'يعمل على macOS 13 أو أحدث، وWindows 10 و11، وUbuntu 24.04 أو Debian 13 فأحدث.',
          'تتطلب النماذج الصوتية المحلية على Mac معالج Apple Silicon.',
          'تطبيقات iPhone وiPad وAndroid للتحكم عن بُعد بالحاسوب فقط.',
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
        label: 'قبل تثبيت Blurt',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Blurt؟',
        anchor: 'what-is-blurt',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'لمحة سريعة',
        anchor: 'at-a-glance',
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
            text: 'Blurt تطبيق إدخال صوتي يكتب كلامك في أي برنامج ويجهّز لقطات الشاشة والتسجيلات لوكلاء الذكاء الاصطناعي.',
          },
          {
            type: 'plain-terms',
            text: 'تضغط مفتاحاً وتتكلم ثم تضغط ثانية فيظهر النص؛ وتلتقط مفاتيح أخرى جزءاً من الشاشة مع ملاحظتك الصوتية.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 1.4.1 في 20 ديسمبر 2026 وآخر تحديث للمستودع في 23 ديسمبر 2026.',
          'الوكلاء: Claude Code وCodex وCursor وغيرها، عبر مهارة وMCP.',
          'اللغات: اختبر المشروع الإملاء بالصينية والإنجليزية ومزيج منهما.',
          'التسجيلات: تنظيمها يستخدم وكيلك الخاص ورموزه.',
          'المطوّر: AGI Hunt بحسب README والموقع.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'يعتمد هذا العرض على الموقع والمستودع والمشكلات العامة. لم يثبّت PromptQuorum التطبيق ولم يشغّله أو يقِسه، فلا نعرض أرقام السرعة والدقة المنشورة على أنها نتائجنا.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Blurt',
        content: '**قرّر قبل الإملاء ما يجوز أن يحتويه السجل.**',
        items: [
          'ما لا يُبرز: تقول [الأسئلة الشائعة](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md) إن Blurt يقرأ نحو 500 حرف حول المؤشر لكتابة الأسماء بشكل صحيح (لا يقرأ حقول كلمات المرور، ويمكن إيقافه).',
          'مشكلات معروفة، تقارير مستخدمين مفتوحة في 25 ديسمبر 2026: [تسرب ذاكرة على Linux](https://github.com/AGIHunt/blurt/issues/151) أُبلغ عنه في الإصدار 1.2.2، و[تحسين سحابي يستبدل كلمات صحيحة باسم التطبيق](https://github.com/AGIHunt/blurt/issues/196).',
          'احذر: مثبّت Windows غير موقّع فيحذّر SmartScreen. على Mac يطلب أذونات الميكروفون وإمكانية الوصول ومراقبة الإدخال وتسجيل الشاشة.',
          'البدائل: [Handy](/ar/power-local-llm/handy-review) أو [OpenWhispr](/ar/power-local-llm/openwhispr-review) أو [SpeakoFlow](/ar/power-local-llm/speakoflow-review).',
          'ما تضيفه هذه الصفحة: التخزين والمنصات ودور السحابة والتقارير المفتوحة في مكان واحد.',
        ],
        note: 'تم الاطلاع في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is-blurt',
        title: 'ما هو Blurt؟',
        content: [
          '**Blurt ليس وكيل ذكاء اصطناعي، بل يزوّد الوكلاء الذين تستخدمهم بما تقوله وتعرضه وتسجّله.** إلى جانب الإملاء عند المؤشر يلتقط لقطات مع تعليقات وملاحظات صوتية وتسجيلات للشاشة، ويستخرج النص الظاهر، ويجعل الهاتف لوحة لمس ولوحة مفاتيح وميكروفوناً.',
          'الشيفرة عامة في [AGIHunt/blurt](https://github.com/AGIHunt/blurt) برخصة MIT، وينسب [الموقع الإنجليزي](https://blurt.work/en/) الأداة إلى AGI Hunt. الواجهة بالإنجليزية والصينية المبسطة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: [
          '**يُنزّل Blurt من GitHub Releases عبر روابط الموقع الرسمي.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'Mac',
            'طريقة الحصول': '[Blurt.dmg](https://github.com/AGIHunt/blurt/releases/latest/download/Blurt.dmg)، موقّع وموثّق وفق README، macOS 13 أو أحدث',
          },
          {
            'الخيار': 'Windows',
            'طريقة الحصول': '[ملف التثبيت .exe في Releases](https://github.com/AGIHunt/blurt/releases)، غير موقّع، Windows 10 (1903) أو أحدث',
          },
          {
            'الخيار': 'Linux',
            'طريقة الحصول': '[ملف .deb أو AppImage في Releases](https://github.com/AGIHunt/blurt/releases)، Ubuntu 24.04+ أو Debian 13+',
          },
          {
            'الخيار': 'الهاتف (تحكم عن بُعد)',
            'طريقة الحصول': '[Blurt Remote في App Store](https://apps.apple.com/app/blurt-remote/id6837930182) أو ملف APK في [Releases](https://github.com/AGIHunt/blurt/releases)',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[blurt.work](https://blurt.work)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول': 'لم نجد صفحة مستقلة؛ انظر [قسم الخصوصية في الأسئلة الشائعة](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[GitHub](https://github.com/AGIHunt/blurt)، MIT',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول': 'مجاني',
          },
        ],
        note: 'الإصدار الحالي 1.4.1 بتاريخ 20 ديسمبر 2026، وآخر تحديث للمستودع في 23 ديسمبر 2026.',
      },
      features: {
        id: 'at-a-glance',
        title: 'لمحة سريعة',
        content: [
          '**هذه أقوال المشروع، ولم نختبر أياً منها.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'التعرّف على الكلام',
            'ما تقوله المصادر': 'المدمج في macOS 26، أو Qwen3-ASR 1.7B (2.5 GB) على أجهزة Mac بذاكرة 16 GB فأكثر؛ ونماذج أصغر مع 8 GB',
          },
          {
            'البند': 'Windows وLinux',
            'ما تقوله المصادر': 'تعرّف محلي على CPU (تنزيل نحو 1 GB) أو نموذج سحابي',
          },
          {
            'البند': 'تحسين النص',
            'ما تقوله المصادر': 'محلي على Mac بذاكرة 16 GB فأكثر (نموذج 3.4 GB)؛ وسحابي فقط على Windows وLinux',
          },
          {
            'البند': 'اللغات',
            'ما تقوله المصادر': '30 مع Qwen3-ASR',
          },
          {
            'البند': 'النص الحي',
            'ما تقوله المصادر': 'تظهر الكلمات أثناء الكلام',
          },
          {
            'البند': 'خادم API محلي',
            'ما تقوله المصادر': 'غير مذكور؛ يتصل الوكلاء عبر MCP',
          },
          {
            'البند': 'كلفة الاستخدام',
            'ما تقوله المصادر': 'مجاني؛ تنظيم تسجيل يكلّف نحو $2 في وكيلك الخاص وفق المطوّر',
          },
        ],
        note: 'تتطلب النماذج المحلية Apple Silicon؛ وأجهزة Mac بذاكرة 8 GB تستخدم نموذجاً صوتياً أصغر ولا تحسّن النص محلياً.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**بحسب المشروع يُعالَج الإملاء ونص الشاشة ونصوص التسجيلات على جهازك افتراضياً.** ووفق [الأسئلة الشائعة](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md) لا يذهب الصوت أو النص إلى خدمة سحابية إلا إذا أضفت مفتاحها وفعّلت الميزة، ولا حاجة إلى حساب. ويُبقي إعداد «On Your Mac Only» الصوت محلياً حتى مع وجود مفتاح محفوظ.',
          'ومن الاتصالات الأخرى المذكورة: تنزيل النماذج والتحقق من التحديثات والتسجيلات المسلّمة إلى وكيلك والملاحظات التي ترسلها (إملاءات مختارة تُحذف خلال 14 يوماً) والتحكم عن بُعد. بين شبكتين مختلفتين قد يمر التحكم بمُرحّل المشروع المجاني في هونغ كونغ، ويقول المشروع إن الجلسة مشفّرة من طرف إلى طرف.',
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
            'التطبيق': '[Handy](/ar/power-local-llm/handy-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'إملاء مكتبي صغير بـ Whisper أو Parakeet محلياً',
          },
          {
            'التطبيق': '[OpenWhispr](/ar/power-local-llm/openwhispr-review)',
            'المنصات': 'Mac, Windows, Linux, iOS',
            'السعر / الترخيص': 'إملاء محلي مجاني وخطط سحابية مدفوعة / MIT',
            'الفرق الرئيسي': 'مع ملاحظات الاجتماعات وتطبيق iPhone',
          },
          {
            'التطبيق': '[SpeakoFlow](/ar/power-local-llm/speakoflow-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'إملاء مع مساعد صوتي وملاحظات اجتماعات',
          },
        ],
        note: 'المعلومات من سجلات دليلنا؛ تحقّق من كل مشروع. لم نختبر أياً منها مقارنةً بـ Blurt.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكن استخدام Blurt دون وكيل؟',
            a: 'نعم، يعمل الإملاء واستخراج نص الشاشة وحدهما؛ ويلزم الوكيل لتحويل التسجيلات إلى مهام.',
          },
          {
            q: 'هل يعمل دون اتصال؟',
            a: 'يقول المشروع إن الإملاء لا يحتاج شبكة بعد تنزيل النماذج، ويشير إلى أنه لم يختبر ذلك بعد مع قطع الشبكة.',
          },
          {
            q: 'هل Blurt Remote متاح في كل مكان؟',
            a: 'يذكر README أن نسخة App Store غير متاحة في البر الصيني.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'Blurt أداة صوتية مجانية واسعة الإمكانات لمن يوجّه وكلاء البرمجة، بإملاء محلي وشيفرة مفتوحة. وازِن بين ذلك وبين سجل 30 يوماً يتضمن النص المحيط، ومثبّت Windows غير الموقّع، والتحسين السحابي فقط خارج Mac، والتقارير المفتوحة. يناسب أجهزة Mac بشرائح Apple Silicon بذاكرة 16 GB فأكثر؛ وإن أردت الإملاء فقط فـ Handy أبسط.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[blurt.work](https://blurt.work) و[الصفحة الإنجليزية](https://blurt.work/en/) — الميزات والسعر والمنصات، اطُّلع عليها في 25 ديسمبر 2026.',
          '[README في GitHub](https://github.com/AGIHunt/blurt) و[الأسئلة الشائعة](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md) — المنصات والنماذج والخصوصية والترخيص.',
          '[Releases](https://github.com/AGIHunt/blurt/releases) — الإصدار 1.4.1 بتاريخ 20 ديسمبر 2026.',
          'المشكلتان [151](https://github.com/AGIHunt/blurt/issues/151) و[196](https://github.com/AGIHunt/blurt/issues/196) — تقارير مستخدمين مفتوحة في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Handy](/ar/power-local-llm/handy-review) — تطبيق إملاء مجاني صغير.',
          '[OpenWhispr](/ar/power-local-llm/openwhispr-review) — إملاء محلي أو سحابي مع ملاحظات الاجتماعات.',
          '[SpeakoFlow](/ar/power-local-llm/speakoflow-review) — إملاء مع مساعد صوتي.',
          '[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)',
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
    title: 'Blurt는 커서 주변 글도 저장합니다: 사용 전 확인',
    seoTitle: 'Blurt는 커서 주변 글도 저장합니다: 사용 전 확인',
    intro: '[Blurt](https://blurt.work/en/)는 Mac·Windows·Linux용 무료 MIT 라이선스 음성 입력 도구로, 코딩 에이전트에 넘길 스크린샷, 음성 메모, 화면 녹화 기능도 있습니다. 이 글은 공식 웹사이트와 GitHub 저장소, FAQ, 릴리스, 이슈 목록을 2026년 12월 25일에 확인해 작성했으며 PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Blurt는 Mac·Windows·Linux용 무료 로컬 받아쓰기 도구입니다. 기록은 음성과 주변 글을 30일 보관하고 Windows 설치 파일은 서명이 없습니다.',
    twitterDescription: 'Blurt는 에이전트 사용자를 위한 무료 로컬 받아쓰기입니다. 기록은 음성과 커서 주변 글을 30일 보관합니다.',
    audience: '코딩 에이전트에 말로 지시하며 Blurt가 무엇을 저장하고 어디에 클라우드가 필요한지, OS별 차이를 알고 싶은 분을 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Blurt 리뷰',
    targetKeywords: [
      'blurt app',
      'blurt.work',
      'blurt 받아쓰기',
      'blurt 리뷰',
      'ai 에이전트 음성 입력',
      '로컬 받아쓰기 windows linux mac',
      'qwen3-asr 받아쓰기',
    ],
    current_models_mentioned: [
      'Qwen3-ASR',
      'Gemma',
      'Whisper',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Blurt는 기본으로 내 컴퓨터에서 음성을 인식하지만 [FAQ](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md)에 따르면 기록에는 받아쓰기마다 글, 음성, 커서 주변의 글이 30일 동안 보관됩니다.** **설정에서 기간을 줄이거나 음성 저장을 끌 수 있습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Blurt는 로컬입니까, 클라우드입니까?',
        answer: '프로젝트에 따르면 받아쓰기는 기본이 로컬이며 클라우드 인식, 다듬기, 번역은 선택 사항입니다. Windows와 Linux의 다듬기는 클라우드 모델만 사용합니다.',
        bullets: [
          '무료이며 MIT 라이선스로, 개발자에 따르면 계정과 글자 수 제한이 없습니다.',
          'macOS 13 이상, Windows 10/11, Ubuntu 24.04 또는 Debian 13 이상에서 실행됩니다.',
          'Mac의 로컬 음성 모델에는 Apple Silicon이 필요합니다.',
          'iPhone, iPad, Android 앱은 컴퓨터 원격 조작 전용입니다.',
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
        label: 'Blurt 설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'Blurt란?',
        anchor: 'what-is-blurt',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '한눈에 보기',
        anchor: 'at-a-glance',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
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
            text: 'Blurt는 말한 내용을 어떤 프로그램에든 입력하고 스크린샷과 녹화를 AI 에이전트용으로 정리하는 음성 입력 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '키를 누르고 말한 뒤 다시 누르면 글이 나타나며, 다른 키로 화면 일부를 음성 설명과 함께 담습니다.',
          },
        ],
        items: [
          '유지보수: 버전 1.4.1은 2026년 12월 20일에 출시되었고 저장소의 마지막 업데이트는 2026년 12월 23일입니다.',
          '에이전트: Claude Code, Codex, Cursor 등을 스킬과 MCP로 연결합니다.',
          '언어: 프로젝트는 중국어, 영어, 혼용으로 받아쓰기를 시험했습니다.',
          '녹화: 정리에는 본인의 에이전트와 그 토큰을 사용합니다.',
          '개발자: README와 웹사이트에 따르면 AGI Hunt입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 글은 개발사의 웹사이트, 저장소, 공개 이슈에 근거합니다. PromptQuorum은 Blurt를 설치·실행·측정하지 않았으므로 프로젝트가 공개한 속도·정확도 수치를 본 사이트의 결과로 제시하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Blurt 설치 전에 확인할 점',
        content: '**말하기 전에 기록에 무엇이 남아도 되는지 정하십시오.**',
        items: [
          '눈에 잘 띄지 않는 점: [FAQ](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md)에 따르면 Blurt는 이름을 정확히 쓰려고 커서 주변 약 500자를 읽습니다(비밀번호 칸은 읽지 않으며 끌 수 있습니다).',
          '알려진 문제(2026년 12월 25일 기준 열려 있는 사용자 제보): [Linux 메모리 누수](https://github.com/AGIHunt/blurt/issues/151)(1.2.2 버전 제보), [클라우드 다듬기가 올바른 단어를 앱 이름으로 바꿈](https://github.com/AGIHunt/blurt/issues/196).',
          '주의: Windows 설치 파일은 서명이 없어 SmartScreen이 경고합니다. Mac에서는 마이크, 손쉬운 사용, 입력 모니터링, 화면 녹화 권한이 필요합니다.',
          '대안: [Handy](/ko/power-local-llm/handy-review), [OpenWhispr](/ko/power-local-llm/openwhispr-review), [SpeakoFlow](/ko/power-local-llm/speakoflow-review).',
          '이 페이지가 더하는 것: 저장 내용, 플랫폼 차이, 클라우드 사용, 열린 제보를 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일 확인.',
      },
      overview: {
        id: 'what-is-blurt',
        title: 'Blurt란?',
        content: [
          '**Blurt는 AI 에이전트가 아니라, 이미 쓰는 에이전트에 말하고 보여 주고 녹화한 것을 넘기는 도구입니다.** 커서 위치 받아쓰기 외에 주석 달린 스크린샷, 음성 메모, 화면 녹화, 화면 글자 추출을 하며 휴대폰을 트랙패드·키보드·마이크로 씁니다.',
          '코드는 [AGIHunt/blurt](https://github.com/AGIHunt/blurt)에 MIT 라이선스로 공개되어 있고 [영문 사이트](https://blurt.work/en/)는 AGI Hunt가 만들었다고 밝힙니다. 화면 언어는 영어와 중국어 간체이며 한국어는 없습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**공식 웹사이트의 링크를 통해 GitHub Releases에서 내려받습니다.**',
        ],
        columns: [
          '항목',
          '설치 방법',
        ],
        rows: [
          {
            '항목': 'Mac',
            '설치 방법': '[Blurt.dmg](https://github.com/AGIHunt/blurt/releases/latest/download/Blurt.dmg)(README에 따르면 서명·공증), macOS 13 이상',
          },
          {
            '항목': 'Windows',
            '설치 방법': '[Releases의 설치 파일 .exe](https://github.com/AGIHunt/blurt/releases)(서명 없음), Windows 10(1903) 이상',
          },
          {
            '항목': 'Linux',
            '설치 방법': '[Releases의 .deb 또는 AppImage](https://github.com/AGIHunt/blurt/releases), Ubuntu 24.04+ 또는 Debian 13+',
          },
          {
            '항목': '휴대폰(원격 조작)',
            '설치 방법': '[App Store의 Blurt Remote](https://apps.apple.com/app/blurt-remote/id6837930182) 또는 [Releases](https://github.com/AGIHunt/blurt/releases)의 APK',
          },
          {
            '항목': '웹사이트',
            '설치 방법': '[blurt.work](https://blurt.work)',
          },
          {
            '항목': '개인정보 처리방침',
            '설치 방법': '별도 페이지를 찾지 못했습니다. [FAQ의 개인정보 항목](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md)을 참고하십시오',
          },
          {
            '항목': '소스 코드',
            '설치 방법': '[GitHub](https://github.com/AGIHunt/blurt), MIT',
          },
          {
            '항목': '가격',
            '설치 방법': '무료',
          },
        ],
        note: '현재 버전은 2026년 12월 20일에 출시된 1.4.1이며 저장소의 마지막 업데이트는 2026년 12월 23일입니다.',
      },
      features: {
        id: 'at-a-glance',
        title: '한눈에 보기',
        content: [
          '**아래는 프로젝트의 설명이며 여기서 시험한 것은 없습니다.**',
        ],
        columns: [
          '항목',
          '출처에 적힌 내용',
        ],
        rows: [
          {
            '항목': '음성 인식',
            '출처에 적힌 내용': 'macOS 26 내장 인식, 또는 16 GB 이상 Mac에서 Qwen3-ASR 1.7B(2.5 GB). 8 GB는 작은 모델',
          },
          {
            '항목': 'Windows와 Linux',
            '출처에 적힌 내용': 'CPU 로컬 인식(약 1 GB 다운로드) 또는 클라우드 모델',
          },
          {
            '항목': '글 다듬기',
            '출처에 적힌 내용': '16 GB 이상 Mac은 로컬(3.4 GB 모델), Windows와 Linux는 클라우드만',
          },
          {
            '항목': '언어',
            '출처에 적힌 내용': 'Qwen3-ASR 기준 30개',
          },
          {
            '항목': '실시간 표시',
            '출처에 적힌 내용': '말하는 동안 글자가 표시됩니다',
          },
          {
            '항목': '로컬 API 서버',
            '출처에 적힌 내용': '명시 없음. 에이전트는 MCP로 연결',
          },
          {
            '항목': '사용 비용',
            '출처에 적힌 내용': '무료. 녹화 정리는 개발자에 따르면 본인 에이전트에서 약 $2',
          },
        ],
        note: '로컬 모델은 Apple Silicon이 필요하며, 8 GB Mac은 더 작은 음성 모델을 쓰고 로컬 다듬기를 하지 않습니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**프로젝트에 따르면 받아쓰기, 화면 글자, 녹화 전사는 기본으로 기기에서 처리됩니다.** [FAQ](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md)에 따르면 클라우드 키를 넣고 기능을 켠 경우에만 음성이나 글이 클라우드로 가며 계정은 필요 없습니다. "On Your Mac Only" 설정을 쓰면 키가 있어도 음성은 로컬에 남습니다.',
          '문서가 적은 다른 통신은 모델 다운로드, 업데이트 확인, 에이전트에 넘기는 녹화, 직접 보내는 피드백(선택한 받아쓰기, 14일 안에 삭제), 원격 조작입니다. 서로 다른 네트워크에서는 원격 조작이 홍콩의 무료 공유 릴레이를 거칠 수 있으며 프로젝트는 종단 간 암호화된다고 설명합니다.',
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
            '앱': '[Handy](/ko/power-local-llm/handy-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': 'Whisper나 Parakeet을 로컬에서 쓰는 간결한 받아쓰기',
          },
          {
            '앱': '[OpenWhispr](/ko/power-local-llm/openwhispr-review)',
            '플랫폼': 'Mac, Windows, Linux, iOS',
            '가격 / 라이선스': '로컬 받아쓰기 무료, 클라우드 요금제 유료 / MIT',
            '주요 차이': '회의록과 iPhone 앱 제공',
          },
          {
            '앱': '[SpeakoFlow](/ko/power-local-llm/speakoflow-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '음성 비서와 회의록이 있는 받아쓰기',
          },
        ],
        note: '내용은 본 사이트 디렉터리 항목을 따랐습니다. 각 프로젝트에서 확인하십시오. Blurt와 비교 시험은 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '에이전트 없이도 쓸 수 있습니까?',
            a: '쓸 수 있습니다. 받아쓰기와 화면 글자 추출은 단독으로 동작하며 녹화를 작업 항목으로 만들 때 에이전트가 필요합니다.',
          },
          {
            q: '오프라인에서 됩니까?',
            a: '프로젝트는 모델을 받은 뒤에는 네트워크가 필요 없다고 하면서, 네트워크를 끈 상태로는 아직 시험하지 않았다고 밝힙니다.',
          },
          {
            q: 'Blurt Remote는 어디서나 받을 수 있습니까?',
            a: 'README에 따르면 App Store 버전은 중국 본토에서 제공되지 않습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Blurt는 코딩 에이전트를 쓰는 사람을 위한 무료의 폭넓은 음성 도구로, 로컬 받아쓰기와 공개 코드가 장점입니다. 주변 글을 포함한 30일 기록, 서명 없는 Windows 설치 파일, Mac 외에서는 클라우드 다듬기뿐이라는 점, 열린 제보를 따져 보십시오. 16 GB 이상 Apple Silicon Mac에 가장 잘 맞으며, 받아쓰기만 원하면 Handy가 더 간단합니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[blurt.work](https://blurt.work)와 [영문 페이지](https://blurt.work/en/) — 기능, 가격, 플랫폼(2026년 12월 25일 확인).',
          '[GitHub README](https://github.com/AGIHunt/blurt)와 [FAQ](https://github.com/AGIHunt/blurt/blob/main/docs/faq.md) — 플랫폼, 모델, 개인정보, 라이선스.',
          '[Releases](https://github.com/AGIHunt/blurt/releases) — 2026년 12월 20일의 1.4.1.',
          '이슈 [151](https://github.com/AGIHunt/blurt/issues/151), [196](https://github.com/AGIHunt/blurt/issues/196) — 사용자 제보(2026년 12월 25일 기준 열림).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Handy](/ko/power-local-llm/handy-review) — 작고 무료인 받아쓰기 앱.',
          '[OpenWhispr](/ko/power-local-llm/openwhispr-review) — 로컬·클라우드 받아쓰기와 회의록.',
          '[SpeakoFlow](/ko/power-local-llm/speakoflow-review) — 음성 비서가 있는 받아쓰기.',
          '[로컬 AI 앱 디렉터리](/ko/directory)',
        ],
      },
    },
  },
}
