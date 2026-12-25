// Beetroot (Max Nardit) Review. Slug: beetroot-review. Sources read 2026-12-25, no hands-on testing: max.nardit.com/beetroot,
// GitHub README, PRIVACY.md, docs/public/AI_SETUP.md, docs/public/FAQ.md, releases API (v1.6.8, 2026-12-17), issue tracker.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Productivity & Knowledge Tools',
    originalSource: 'https://max.nardit.com/beetroot',
    nugget: {
      angle: 'clipboard history is stored unencrypted',
      fact: 'The privacy policy says the clipboard history database is not encrypted and that masking of likely passwords only changes the display, not the stored text.',
      sourceUrl: 'https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md',
      readDate: '2026-12-25',
    },
    title: 'Beetroot Review: Free Clipboard, Unencrypted History',
    seoTitle: 'Beetroot Review: Free Clipboard, Unencrypted History',
    intro: '[Beetroot](https://max.nardit.com/beetroot) is a free, Apache 2.0 licensed clipboard manager for Windows by Max Nardit, with searchable history, tags, offline text tools, OCR and optional AI transforms. The latest release, 1.6.8, is dated 17 December 2026. This review rests on the project website, documentation, source repository and issue tracker, read on 25 December 2026; PromptQuorum has not installed or tested Beetroot.',
    metaDescription: 'Beetroot review: a free Windows clipboard manager that can use Ollama or LM Studio. The history database is not encrypted, so check what you copy.',
    twitterDescription: 'Beetroot keeps a searchable clipboard history on Windows and can run AI transforms on a local model. Check how it stores your clips first.',
    audience: 'Windows users who want a searchable clipboard history and optional AI text actions on a local model.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'beetroot review',
    targetKeywords: [
      'beetroot review',
      'beetroot clipboard manager',
      'windows clipboard manager open source',
      'clipboard manager ollama',
      'local ai clipboard',
      'lm studio clipboard',
      'max nardit beetroot',
    ],
    current_models_mentioned: [
      'qwen3:8b',
    ],
    current_hardware_mentioned: [
      'Windows 10',
      'Windows 11',
    ],
    leadAnswerBlock: '**Beetroot is a free, open-source Windows clipboard manager that can translate or summarize a clip with a local model through Ollama or LM Studio.** **The catch: the history database is not encrypted, and passwords copied without an exclusion marker can be saved.**',
    quickAnswerTop: {
      en: {
        question: 'Does Beetroot send my clipboard to the cloud?',
        answer: 'Not by default for history: the project says there is no sync service. A clip goes to a cloud provider only when you run a cloud AI transform with your own key; a local model keeps the request on your computer.',
        bullets: [
          'Free and open source, no paid tier.',
          'Windows 10 and 11 only.',
          'Local AI needs Ollama, LM Studio or a compatible server.',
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
        label: 'Before You Install Beetroot',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Beetroot?',
        anchor: 'what-is-beetroot',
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
            text: 'Beetroot is a Windows clipboard manager with search, tags, offline text tools and optional AI transforms through your own cloud key or a local model server.',
          },
          {
            type: 'plain-terms',
            text: 'It remembers what you copied so you can find and paste it again, and can rewrite a copied text if you connect a model.',
          },
        ],
        items: [
          'Maintenance: version 1.6.8 was released on 17 December 2026.',
          'Maker: Max Nardit, per the README.',
          'Licence: Apache 2.0.',
          'Platform: Windows 10 and 11; no macOS or Linux version.',
          'Caveat: the history database is not encrypted.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the project’s own site, documentation and repository. PromptQuorum has not installed or tested Beetroot, so search quality and AI results are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Beetroot',
        content: '**Think about what you copy, because the history keeps it.**',
        items: [
          'Passwords: the [privacy policy](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md) says apps that mark their copies are skipped, but text copied without the marker can be saved; masking only hides it on screen.',
          'Storage: the database is unencrypted, and other software running as your Windows user may be able to read it.',
          'Local AI: the [setup guide](https://github.com/mnardit/beetroot-releases/blob/main/docs/public/AI_SETUP.md) allows only servers on the same computer (localhost addresses).',
          'Known problem, as a user report: an [open issue](https://github.com/mnardit/beetroot-releases/issues/55) says image clips above 5 MB cannot be copied.',
          'Alternatives: [Enconvo](/power-local-llm/enconvo-review) for a desktop assistant on several systems, [Kerlig](/power-local-llm/kerlig-review) for writing help on a Mac, [ThunderAI](/power-local-llm/thunderai-review) for AI inside Thunderbird.',
        ],
        note: 'An issue report is a user’s account, not a confirmed defect. This is not legal advice.',
      },
      overview: {
        id: 'what-is-beetroot',
        title: 'What Is Beetroot?',
        content: [
          '**Beetroot replaces the short Windows clipboard list with a searchable one:** text and images, stars, tags, notes, regular expressions and pasting several clips together.',
          'Offline tools sort lines or remove duplicates, and Windows OCR reads text from screenshots. For translations, summaries or your own prompts you connect a cloud provider or a local model server.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Beetroot comes as a Windows installer, from the Microsoft Store or through package managers.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Windows',
            'How to get it': '[GitHub Releases](https://github.com/mnardit/beetroot-releases/releases/latest) (.exe or .msi) or [Microsoft Store](https://apps.microsoft.com/detail/9ng50mkds58x)',
          },
          {
            Option: 'winget',
            'How to get it': '`winget install MNardit.Beetroot`, also Scoop and Chocolatey',
          },
          {
            Option: 'Price',
            'How to get it': 'Free, Apache 2.0',
          },
          {
            Option: 'Website',
            'How to get it': '[max.nardit.com/beetroot](https://max.nardit.com/beetroot)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[PRIVACY.md](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md)',
          },
          {
            Option: 'Source code',
            'How to get it': '[mnardit/beetroot-releases](https://github.com/mnardit/beetroot-releases), Apache 2.0',
          },
        ],
        note: 'The website states no minimum hardware. Windows may show a SmartScreen warning for an unrecognized publisher.',
      },
      features: {
        id: 'key-features',
        title: 'Features Stated by the Project',
        content: [
          '**These are the project’s descriptions; none was tested here.**',
        ],
        items: [
          '**History and search:** typo-tolerant search across text, notes and window titles, with regular expressions.',
          '**Tags and stars:** tagged and starred clips are kept by automatic cleanup.',
          '**Offline tools:** text transforms such as sorting lines and removing duplicates.',
          '**OCR:** reads text from image clips with Windows OCR.',
          '**AI transforms:** translate, summarize or run your own prompt with a cloud key or a local model.',
          '**Languages and themes:** 26 interface languages and 9 themes.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**According to the [privacy policy](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md), there are no usage analytics, crash reports or history sync.** History stays in a local database, 500 clips by default, plus starred and tagged ones.',
          'A cloud transform sends the full text or image of one clip to the provider you chose. The standalone app checks GitHub for updates at startup unless you turn that off, and the WebView2 component it runs on follows Microsoft’s diagnostic settings.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the project’s statements. PromptQuorum has not audited the code or inspected network traffic.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Limits and What We Did Not Verify',
        items: [
          '**Encryption.** The database is not encrypted, so it is not a password store.',
          '**Password detection.** Not tested; the project says detection can miss sensitive content.',
          '**Remote model servers.** A server on another computer is not supported.',
          '**Other systems.** There is no macOS or Linux version.',
          '**AI result quality.** Not tested; it depends on the model you connect.',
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
            App: '[Enconvo](/power-local-llm/enconvo-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / proprietary',
            'Key difference': 'Broader desktop assistant with local or cloud models',
          },
          {
            App: '[Kerlig](/power-local-llm/kerlig-review)',
            Platforms: 'Mac',
            'Price / license': 'Paid / proprietary',
            'Key difference': 'Writing and chat help on the Mac only',
          },
          {
            App: '[ThunderAI](/power-local-llm/thunderai-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / GPL-3.0',
            'Key difference': 'AI actions inside the Thunderbird mail app',
          },
        ],
        note: 'Based on our own reviews of those apps; we have not compared them side by side. None of those reviews describes a searchable clipboard history like this one.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Beetroot free?',
            a: 'Yes. The project says there are no ads, trials or paid tiers; a cloud provider you connect charges its own fees.',
          },
          {
            q: 'Can it work offline?',
            a: 'History, search and tags work offline, according to the project. A downloaded model on a local server can too.',
          },
          {
            q: 'How do I remove my data?',
            a: 'Quit the app, uninstall it and delete its data folder; saved API keys and settings may remain in Windows and need removing separately.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Beetroot fits Windows users who want a searchable clipboard history and are willing to run Ollama or LM Studio for AI actions. Because the history is unencrypted, pause monitoring or exclude apps before copying secrets. It is not for Mac or Linux.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Beetroot website](https://max.nardit.com/beetroot), read 25 December 2026.',
          '[README](https://github.com/mnardit/beetroot-releases#readme), [privacy policy](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md) and [AI setup guide](https://github.com/mnardit/beetroot-releases/blob/main/docs/public/AI_SETUP.md).',
          '[Release 1.6.8](https://github.com/mnardit/beetroot-releases/releases/tag/v1.6.8) and [open issues](https://github.com/mnardit/beetroot-releases/issues).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Enconvo](/power-local-llm/enconvo-review) — desktop assistant for several systems.',
          '[Kerlig](/power-local-llm/kerlig-review) — writing help on the Mac.',
          '[ThunderAI](/power-local-llm/thunderai-review) — AI actions in Thunderbird.',
          '[Local AI Software Directory](/directory) — more local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Beetroot Review: Free Clipboard, Unencrypted History',
      description: 'Beetroot review: a free Windows clipboard manager that can use Ollama or LM Studio. The history database is not encrypted, so check what you copy.',
      url: 'https://www.promptquorum.com/power-local-llm/beetroot-review',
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
          name: 'Beetroot',
        },
        {
          '@type': 'Thing',
          name: 'Clipboard manager',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'LM Studio',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/beetroot-review',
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
          name: 'Beetroot Review',
          item: 'https://www.promptquorum.com/power-local-llm/beetroot-review',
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
    title: 'Beetroot Review: Gratis, aber Verlauf unverschlüsselt',
    seoTitle: 'Beetroot Review: Gratis, aber Verlauf unverschlüsselt',
    intro: '[Beetroot](https://max.nardit.com/de/beetroot) ist ein kostenloser Zwischenablage-Manager für Windows von Max Nardit unter Apache-2.0-Lizenz, mit durchsuchbarem Verlauf, Tags, Offline-Textwerkzeugen, OCR und optionalen KI-Aktionen. Die neueste Version 1.6.8 ist vom 17. Dezember 2026. Grundlage sind Website, Dokumentation, Repository und Issue-Tracker, gelesen am 25. Dezember 2026; PromptQuorum hat Beetroot weder installiert noch getestet.',
    metaDescription: 'Beetroot Review: Gratis-Clipboard-Manager für Windows, auch mit Ollama oder LM Studio. Die Verlaufsdatenbank ist nicht verschlüsselt, also Vorsicht.',
    twitterDescription: 'Beetroot führt unter Windows einen durchsuchbaren Verlauf und nutzt für KI-Aktionen auch ein lokales Modell. Vorher die Speicherung prüfen.',
    audience: 'Windows-Nutzer, die einen durchsuchbaren Zwischenablage-Verlauf und optionale KI-Textaktionen mit lokalem Modell wollen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'beetroot review',
    targetKeywords: [
      'beetroot review',
      'beetroot clipboard manager',
      'zwischenablage manager windows open source',
      'zwischenablage ollama',
      'lokale ki zwischenablage',
      'lm studio zwischenablage',
      'max nardit beetroot',
    ],
    current_models_mentioned: [
      'qwen3:8b',
    ],
    current_hardware_mentioned: [
      'Windows 10',
      'Windows 11',
    ],
    leadAnswerBlock: '**Beetroot ist ein kostenloser Open-Source-Zwischenablage-Manager für Windows, der einen Eintrag über Ollama oder LM Studio lokal übersetzen oder zusammenfassen kann.** **Der Haken: Die Verlaufsdatenbank ist nicht verschlüsselt, und Passwörter ohne Ausschluss-Markierung können mitgespeichert werden.**',
    quickAnswerTop: {
      de: {
        question: 'Schickt Beetroot meine Zwischenablage in die Cloud?',
        answer: 'Den Verlauf nicht: Laut Projekt gibt es keinen Sync-Dienst. Ein Eintrag geht nur an einen Cloud-Anbieter, wenn Sie dort mit eigenem Schlüssel eine KI-Aktion starten; mit lokalem Modell bleibt die Anfrage auf Ihrem Rechner.',
        bullets: [
          'Kostenlos und quelloffen, keine Bezahlstufe.',
          'Nur für Windows 10 und 11.',
          'Lokale KI braucht Ollama, LM Studio oder einen kompatiblen Server.',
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
        label: 'Vor der Installation von Beetroot',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Beetroot?',
        anchor: 'what-is-beetroot',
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
            text: 'Beetroot ist ein Windows-Zwischenablage-Manager mit Suche, Tags, Offline-Textwerkzeugen und optionalen KI-Aktionen über eigenen Cloud-Schlüssel oder lokalen Modellserver.',
          },
          {
            type: 'plain-terms',
            text: 'Er merkt sich Kopiertes, damit Sie es wiederfinden und einfügen, und kann Text umschreiben, wenn Sie ein Modell anbinden.',
          },
        ],
        items: [
          'Pflege: Version 1.6.8 erschien am 17. Dezember 2026.',
          'Entwickler: Max Nardit laut README.',
          'Lizenz: Apache 2.0.',
          'Plattform: Windows 10 und 11; keine Version für macOS oder Linux.',
          'Vorbehalt: Die Verlaufsdatenbank ist nicht verschlüsselt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Website, Dokumentation und Repository des Projekts. PromptQuorum hat Beetroot weder installiert noch getestet; Suche und KI-Ergebnisse sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Beetroot',
        content: '**Überlegen Sie, was Sie kopieren, denn der Verlauf behält es.**',
        items: [
          'Passwörter: Laut [Datenschutzerklärung](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md) werden markierte Kopien übersprungen, unmarkierter Text kann gespeichert werden; die Maskierung verbirgt ihn nur am Bildschirm.',
          'Speicherung: Die Datenbank ist unverschlüsselt, andere Programme unter Ihrem Windows-Konto können sie womöglich lesen.',
          'Lokale KI: Die [Einrichtungsanleitung](https://github.com/mnardit/beetroot-releases/blob/main/docs/public/AI_SETUP.md) erlaubt nur Server auf demselben Rechner (localhost-Adressen).',
          'Bekanntes Problem laut Nutzerbericht: Ein [offenes Issue](https://github.com/mnardit/beetroot-releases/issues/55) meldet, dass Bildeinträge über 5 MB nicht kopiert werden können.',
          'Alternativen: [Enconvo](/de/power-local-llm/enconvo-review) als Desktop-Assistent für mehrere Systeme, [Kerlig](/de/power-local-llm/kerlig-review) als Schreibhilfe am Mac, [ThunderAI](/de/power-local-llm/thunderai-review) für KI in Thunderbird.',
        ],
        note: 'Ein Issue ist der Bericht eines Nutzers, kein bestätigter Fehler. Dies ist keine Rechtsberatung.',
      },
      overview: {
        id: 'what-is-beetroot',
        title: 'Was ist Beetroot?',
        content: [
          '**Beetroot ersetzt die kurze Windows-Zwischenablage durch eine durchsuchbare:** Texte und Bilder, Sterne, Tags, Notizen, reguläre Ausdrücke und gemeinsames Einfügen mehrerer Einträge.',
          'Offline-Werkzeuge sortieren Zeilen oder entfernen Duplikate, die Windows-OCR liest Text aus Screenshots. Für Übersetzungen, Zusammenfassungen oder eigene Prompts binden Sie einen Cloud-Anbieter oder lokalen Modellserver an.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Download und Installation',
        content: [
          '**Beetroot gibt es als Windows-Installer, im Microsoft Store und über Paketmanager.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Windows',
            'So erhalten Sie es': '[GitHub Releases](https://github.com/mnardit/beetroot-releases/releases/latest) (.exe oder .msi) oder [Microsoft Store](https://apps.microsoft.com/detail/9ng50mkds58x)',
          },
          {
            Option: 'winget',
            'So erhalten Sie es': '`winget install MNardit.Beetroot`, auch Scoop und Chocolatey',
          },
          {
            Option: 'Preis',
            'So erhalten Sie es': 'Kostenlos, Apache 2.0',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[max.nardit.com/de/beetroot](https://max.nardit.com/de/beetroot)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': '[PRIVACY.md](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[mnardit/beetroot-releases](https://github.com/mnardit/beetroot-releases), Apache 2.0',
          },
        ],
        note: 'Die Website nennt keine Mindesthardware. Windows kann bei unbekanntem Herausgeber eine SmartScreen-Warnung zeigen.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Projekt',
        content: [
          '**Dies sind Angaben des Projekts; nichts davon wurde hier getestet.**',
        ],
        items: [
          '**Verlauf und Suche:** fehlertolerante Suche in Texten, Notizen und Fenstertiteln, auch mit regulären Ausdrücken.',
          '**Tags und Sterne:** markierte Einträge bleiben bei der automatischen Bereinigung erhalten.',
          '**Offline-Werkzeuge:** Textumformungen wie Zeilen sortieren und Duplikate entfernen.',
          '**OCR:** liest Text aus Bildeinträgen mit der Windows-OCR.',
          '**KI-Aktionen:** übersetzen, zusammenfassen oder eigene Prompts mit Cloud-Schlüssel oder lokalem Modell.',
          '**Sprachen und Designs:** 26 Oberflächensprachen und 9 Designs.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut [Datenschutzerklärung](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md) gibt es keine Nutzungsanalyse, keine Absturzberichte und keine Synchronisierung.** Der Verlauf liegt in einer lokalen Datenbank, standardmäßig 500 Einträge plus markierte.',
          'Eine Cloud-Aktion sendet Text oder Bild eines Eintrags vollständig an den gewählten Anbieter. Die Einzelversion fragt beim Start GitHub nach Updates, sofern nicht abgeschaltet, und die WebView2-Komponente folgt den Diagnoseeinstellungen von Microsoft.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Angaben des Projekts. PromptQuorum hat weder den Code geprüft noch den Netzwerkverkehr untersucht.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Grenzen und was wir nicht geprüft haben',
        items: [
          '**Verschlüsselung.** Die Datenbank ist nicht verschlüsselt, also kein Passwortspeicher.',
          '**Passworterkennung.** Nicht getestet; laut Projekt kann sie Sensibles übersehen.',
          '**Entfernte Modellserver.** Ein Server auf einem anderen Rechner wird nicht unterstützt.',
          '**Andere Systeme.** Es gibt keine Version für macOS oder Linux.',
          '**Qualität der KI-Ergebnisse.** Nicht getestet; sie hängt vom angebundenen Modell ab.',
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
            App: '[Enconvo](/de/power-local-llm/enconvo-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / proprietär',
            'Wichtigster Unterschied': 'Breiterer Desktop-Assistent mit lokalen oder Cloud-Modellen',
          },
          {
            App: '[Kerlig](/de/power-local-llm/kerlig-review)',
            Plattformen: 'Mac',
            'Preis / Lizenz': 'Kostenpflichtig / proprietär',
            'Wichtigster Unterschied': 'Schreib- und Chathilfe nur für den Mac',
          },
          {
            App: '[ThunderAI](/de/power-local-llm/thunderai-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / GPL-3.0',
            'Wichtigster Unterschied': 'KI-Aktionen im Mailprogramm Thunderbird',
          },
        ],
        note: 'Auf Basis unserer eigenen Reviews; wir haben die Apps nicht direkt verglichen. Keines dieser Reviews beschreibt einen vergleichbaren durchsuchbaren Zwischenablage-Verlauf.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Beetroot kostenlos?',
            a: 'Ja. Laut Projekt gibt es weder Werbung noch Testphase oder Bezahlstufe; ein angebundener Cloud-Anbieter berechnet eigene Gebühren.',
          },
          {
            q: 'Funktioniert es offline?',
            a: 'Verlauf, Suche und Tags laut Projekt ja, ein heruntergeladenes Modell auf lokalem Server ebenfalls.',
          },
          {
            q: 'Wie entferne ich meine Daten?',
            a: 'App beenden, deinstallieren und den Datenordner löschen; gespeicherte Schlüssel und Einstellungen können in Windows bleiben und müssen separat entfernt werden.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Beetroot passt zu Windows-Nutzern, die einen durchsuchbaren Verlauf wollen und für KI-Aktionen Ollama oder LM Studio betreiben. Da der Verlauf unverschlüsselt ist, pausieren Sie die Erfassung oder schließen Sie Apps aus, bevor Sie Geheimnisse kopieren. Nichts für Mac oder Linux.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Beetroot-Website](https://max.nardit.com/de/beetroot), gelesen am 25. Dezember 2026.',
          '[README](https://github.com/mnardit/beetroot-releases/blob/main/README.de.md), [Datenschutzerklärung](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md) und [KI-Einrichtung](https://github.com/mnardit/beetroot-releases/blob/main/docs/public/AI_SETUP.md).',
          '[Release 1.6.8](https://github.com/mnardit/beetroot-releases/releases/tag/v1.6.8) und [offene Issues](https://github.com/mnardit/beetroot-releases/issues).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Enconvo](/de/power-local-llm/enconvo-review) — Desktop-Assistent für mehrere Systeme.',
          '[Kerlig](/de/power-local-llm/kerlig-review) — Schreibhilfe am Mac.',
          '[ThunderAI](/de/power-local-llm/thunderai-review) — KI-Aktionen in Thunderbird.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Beetroot : gratuit, mais un historique non chiffré',
    seoTitle: 'Beetroot : gratuit, mais un historique non chiffré',
    intro: '[Beetroot](https://max.nardit.com/beetroot) est un gestionnaire de presse-papiers gratuit pour Windows, sous licence Apache 2.0, créé par Max Nardit : historique consultable, étiquettes, outils texte hors ligne, OCR et actions d’IA facultatives. La dernière version, 1.6.8, date du 17 décembre 2026. Cette analyse repose sur le site, la documentation, le dépôt et les tickets, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Beetroot.',
    metaDescription: 'Beetroot : presse-papiers gratuit pour Windows, avec Ollama ou LM Studio. La base de l’historique n’est pas chiffrée : attention à vos copies.',
    twitterDescription: 'Beetroot garde un historique consultable sous Windows et peut utiliser un modèle local pour l’IA. Vérifiez d’abord comment il stocke vos copies.',
    audience: 'Utilisateurs de Windows qui veulent un historique consultable et des actions texte facultatives avec un modèle local.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'beetroot avis',
    targetKeywords: [
      'beetroot avis',
      'beetroot presse-papiers',
      'gestionnaire presse-papiers windows open source',
      'presse-papiers ollama',
      'ia locale presse-papiers',
      'lm studio presse-papiers',
      'max nardit beetroot',
    ],
    current_models_mentioned: [
      'qwen3:8b',
    ],
    current_hardware_mentioned: [
      'Windows 10',
      'Windows 11',
    ],
    leadAnswerBlock: '**Beetroot est un gestionnaire de presse-papiers gratuit et open source pour Windows, capable de traduire ou résumer une entrée avec un modèle local via Ollama ou LM Studio.** **Le point à connaître : la base de l’historique n’est pas chiffrée et les mots de passe copiés sans marqueur d’exclusion peuvent être enregistrés.**',
    quickAnswerTop: {
      fr: {
        question: 'Beetroot envoie-t-il mon presse-papiers dans le cloud ?',
        answer: 'Pas l’historique : le projet indique qu’il n’y a aucune synchronisation. Une entrée ne part chez un fournisseur cloud que si vous lancez une action d’IA avec votre propre clé ; avec un modèle local, la demande reste sur votre ordinateur.',
        bullets: [
          'Gratuit et open source, sans offre payante.',
          'Windows 10 et 11 uniquement.',
          'L’IA locale exige Ollama, LM Studio ou un serveur compatible.',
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
        label: 'Avant d’installer Beetroot',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Beetroot ?',
        anchor: 'what-is-beetroot',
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
            text: 'Beetroot est un gestionnaire de presse-papiers Windows avec recherche, étiquettes, outils hors ligne et actions d’IA facultatives via votre clé cloud ou un serveur local.',
          },
          {
            type: 'plain-terms',
            text: 'Il retient ce que vous copiez pour le retrouver et le recoller, et peut réécrire un texte si vous reliez un modèle.',
          },
        ],
        items: [
          'Suivi : la version 1.6.8 date du 17 décembre 2026.',
          'Auteur : Max Nardit, selon le README.',
          'Licence : Apache 2.0.',
          'Plateforme : Windows 10 et 11 ; pas de version macOS ni Linux.',
          'Réserve : la base de l’historique n’est pas chiffrée.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après le site, la documentation et le dépôt du projet. PromptQuorum n’a ni installé ni testé Beetroot ; recherche et résultats d’IA ne sont pas évalués.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Beetroot',
        content: '**Réfléchissez à ce que vous copiez, car l’historique le conserve.**',
        items: [
          'Mots de passe : la [politique de confidentialité](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md) indique que les copies marquées sont ignorées, mais un texte sans marqueur peut être enregistré ; le masquage ne le cache qu’à l’écran.',
          'Stockage : la base n’est pas chiffrée et d’autres logiciels de votre session Windows peuvent sans doute la lire.',
          'IA locale : le [guide de configuration](https://github.com/mnardit/beetroot-releases/blob/main/docs/public/AI_SETUP.md) n’autorise que des serveurs sur le même ordinateur (adresses localhost).',
          'Problème connu, signalé par un utilisateur : un [ticket ouvert](https://github.com/mnardit/beetroot-releases/issues/55) indique que les images de plus de 5 Mo ne peuvent pas être copiées.',
          'Alternatives : [Enconvo](/fr/power-local-llm/enconvo-review), assistant de bureau multisystème, [Kerlig](/fr/power-local-llm/kerlig-review), aide à la rédaction sur Mac, [ThunderAI](/fr/power-local-llm/thunderai-review), IA dans Thunderbird.',
        ],
        note: 'Un ticket est le récit d’un utilisateur, pas un défaut confirmé. Ceci ne constitue pas un conseil juridique.',
      },
      overview: {
        id: 'what-is-beetroot',
        title: 'Qu’est-ce que Beetroot ?',
        content: [
          '**Beetroot remplace la courte liste du presse-papiers Windows par un historique consultable :** textes et images, favoris, étiquettes, notes, expressions régulières et collage groupé.',
          'Des outils hors ligne trient les lignes ou suppriment les doublons, l’OCR de Windows lit les captures. Pour traduire, résumer ou lancer vos requêtes, vous reliez un fournisseur cloud ou un serveur de modèles local.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Téléchargement et installation',
        content: [
          '**Beetroot s’installe avec un installateur Windows, depuis le Microsoft Store ou via un gestionnaire de paquets.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Windows',
            'Comment l’obtenir': '[GitHub Releases](https://github.com/mnardit/beetroot-releases/releases/latest) (.exe ou .msi) ou [Microsoft Store](https://apps.microsoft.com/detail/9ng50mkds58x)',
          },
          {
            Option: 'winget',
            'Comment l’obtenir': '`winget install MNardit.Beetroot`, aussi Scoop et Chocolatey',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit, Apache 2.0',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[max.nardit.com/beetroot](https://max.nardit.com/beetroot)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[PRIVACY.md](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[mnardit/beetroot-releases](https://github.com/mnardit/beetroot-releases), Apache 2.0',
          },
        ],
        note: 'Le site n’indique pas de matériel minimal. Windows peut afficher un avertissement SmartScreen pour un éditeur inconnu.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions annoncées par le projet',
        content: [
          '**Ce sont les descriptions du projet ; aucune n’a été testée ici.**',
        ],
        items: [
          '**Historique et recherche :** recherche tolérante aux fautes dans les textes, notes et titres de fenêtres, avec expressions régulières.',
          '**Étiquettes et favoris :** les entrées marquées sont conservées par le nettoyage automatique.',
          '**Outils hors ligne :** trier les lignes, supprimer les doublons et autres transformations.',
          '**OCR :** lit le texte des images avec l’OCR de Windows.',
          '**Actions d’IA :** traduire, résumer ou lancer vos requêtes avec une clé cloud ou un modèle local.',
          '**Langues et thèmes :** 26 langues d’interface et 9 thèmes.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Circulation des données et confidentialité',
        content: [
          '**Selon la [politique de confidentialité](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md), il n’y a ni statistiques d’usage, ni rapports de plantage, ni synchronisation.** L’historique reste dans une base locale, 500 entrées par défaut plus les marquées.',
          'Une action cloud envoie le texte ou l’image entière d’une entrée au fournisseur choisi. La version autonome interroge GitHub au démarrage sauf désactivation, et le composant WebView2 suit les réglages de diagnostic de Microsoft.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations du projet. PromptQuorum n’a ni audité le code ni inspecté le trafic réseau.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Limites et points non vérifiés',
        items: [
          '**Chiffrement.** La base n’est pas chiffrée : ce n’est pas un coffre à mots de passe.',
          '**Détection des mots de passe.** Non testée ; le projet dit qu’elle peut manquer des données sensibles.',
          '**Serveurs distants.** Un serveur sur une autre machine n’est pas pris en charge.',
          '**Autres systèmes.** Pas de version macOS ni Linux.',
          '**Qualité des résultats d’IA.** Non testée ; elle dépend du modèle relié.',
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
            Application: '[Enconvo](/fr/power-local-llm/enconvo-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / propriétaire',
            'Différence principale': 'Assistant de bureau plus large, avec modèles locaux ou cloud',
          },
          {
            Application: '[Kerlig](/fr/power-local-llm/kerlig-review)',
            Plateformes: 'Mac',
            'Prix / licence': 'Payant / propriétaire',
            'Différence principale': 'Aide à la rédaction et au chat sur Mac uniquement',
          },
          {
            Application: '[ThunderAI](/fr/power-local-llm/thunderai-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / GPL-3.0',
            'Différence principale': 'Actions d’IA dans la messagerie Thunderbird',
          },
        ],
        note: 'D’après nos propres analyses ; nous ne les avons pas comparées côte à côte. Aucune de ces analyses ne décrit un historique de presse-papiers consultable comparable.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Beetroot est-il gratuit ?',
            a: 'Oui. Selon le projet, ni publicité, ni essai, ni offre payante ; un fournisseur cloud relié facture ses propres frais.',
          },
          {
            q: 'Fonctionne-t-il hors ligne ?',
            a: 'Historique, recherche et étiquettes oui selon le projet, ainsi qu’un modèle téléchargé sur un serveur local.',
          },
          {
            q: 'Comment supprimer mes données ?',
            a: 'Quittez l’application, désinstallez-la et supprimez son dossier de données ; clés et réglages peuvent rester dans Windows et sont à retirer à part.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Beetroot convient aux utilisateurs de Windows qui veulent un historique consultable et acceptent d’exécuter Ollama ou LM Studio pour l’IA. L’historique n’étant pas chiffré, suspendez la capture ou excluez des applications avant de copier des secrets. Pas pour Mac ni Linux.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Beetroot](https://max.nardit.com/beetroot), lu le 25 décembre 2026.',
          '[README](https://github.com/mnardit/beetroot-releases#readme), [politique de confidentialité](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md) et [guide IA](https://github.com/mnardit/beetroot-releases/blob/main/docs/public/AI_SETUP.md).',
          '[Version 1.6.8](https://github.com/mnardit/beetroot-releases/releases/tag/v1.6.8) et [tickets ouverts](https://github.com/mnardit/beetroot-releases/issues).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Enconvo](/fr/power-local-llm/enconvo-review) — assistant de bureau multisystème.',
          '[Kerlig](/fr/power-local-llm/kerlig-review) — aide à la rédaction sur Mac.',
          '[ThunderAI](/fr/power-local-llm/thunderai-review) — actions d’IA dans Thunderbird.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Beetroot: portapapeles gratis, historial sin cifrar',
    seoTitle: 'Beetroot: portapapeles gratis, historial sin cifrar',
    intro: '[Beetroot](https://max.nardit.com/beetroot) es un gestor de portapapeles gratuito para Windows con licencia Apache 2.0, de Max Nardit, con historial consultable, etiquetas, herramientas de texto sin conexión, OCR y acciones de IA opcionales. La última versión, 1.6.8, es del 17 de diciembre de 2026. Esta reseña se basa en la web, la documentación, el repositorio y las incidencias, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Beetroot.',
    metaDescription: 'Beetroot: portapapeles gratis para Windows que puede usar Ollama o LM Studio. La base del historial no está cifrada, así que cuida lo que copias.',
    twitterDescription: 'Beetroot guarda un historial consultable en Windows y puede usar un modelo local para la IA. Revisa antes cómo guarda tus copias.',
    audience: 'Usuarios de Windows que quieren un historial consultable y acciones de texto opcionales con un modelo local.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'beetroot reseña',
    targetKeywords: [
      'beetroot reseña',
      'beetroot portapapeles',
      'gestor portapapeles windows código abierto',
      'portapapeles ollama',
      'ia local portapapeles',
      'lm studio portapapeles',
      'max nardit beetroot',
    ],
    current_models_mentioned: [
      'qwen3:8b',
    ],
    current_hardware_mentioned: [
      'Windows 10',
      'Windows 11',
    ],
    leadAnswerBlock: '**Beetroot es un gestor de portapapeles gratuito y de código abierto para Windows que puede traducir o resumir una entrada con un modelo local mediante Ollama o LM Studio.** **El detalle importante: la base del historial no está cifrada y las contraseñas copiadas sin marca de exclusión pueden guardarse.**',
    quickAnswerTop: {
      es: {
        question: '¿Envía Beetroot mi portapapeles a la nube?',
        answer: 'El historial no: el proyecto dice que no hay sincronización. Una entrada solo llega a un proveedor en la nube si ejecutas una acción de IA con tu propia clave; con un modelo local la petición se queda en tu equipo.',
        bullets: [
          'Gratis y de código abierto, sin versión de pago.',
          'Solo Windows 10 y 11.',
          'La IA local necesita Ollama, LM Studio o un servidor compatible.',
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
        label: 'Antes de instalar Beetroot',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Beetroot?',
        anchor: 'what-is-beetroot',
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
            text: 'Beetroot es un gestor de portapapeles para Windows con búsqueda, etiquetas, herramientas sin conexión y acciones de IA opcionales con tu clave en la nube o un servidor local.',
          },
          {
            type: 'plain-terms',
            text: 'Recuerda lo que copias para encontrarlo y pegarlo otra vez, y puede reescribir un texto si conectas un modelo.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.6.8 es del 17 de diciembre de 2026.',
          'Autor: Max Nardit, según el README.',
          'Licencia: Apache 2.0.',
          'Plataforma: Windows 10 y 11; no hay versión para macOS ni Linux.',
          'Advertencia: la base del historial no está cifrada.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la web, la documentación y el repositorio del proyecto. PromptQuorum no ha instalado ni probado Beetroot; no se valoran la búsqueda ni los resultados de IA.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Beetroot',
        content: '**Piensa en lo que copias, porque el historial lo conserva.**',
        items: [
          'Contraseñas: la [política de privacidad](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md) dice que se omiten las copias marcadas, pero el texto sin marca puede guardarse; el enmascarado solo lo oculta en pantalla.',
          'Almacenamiento: la base no está cifrada y otros programas de tu sesión de Windows quizá puedan leerla.',
          'IA local: la [guía de configuración](https://github.com/mnardit/beetroot-releases/blob/main/docs/public/AI_SETUP.md) solo admite servidores en el mismo equipo (direcciones localhost).',
          'Problema conocido, según un usuario: una [incidencia abierta](https://github.com/mnardit/beetroot-releases/issues/55) indica que no se pueden copiar imágenes de más de 5 MB.',
          'Alternativas: [Enconvo](/es/power-local-llm/enconvo-review), asistente de escritorio para varios sistemas, [Kerlig](/es/power-local-llm/kerlig-review), ayuda para escribir en Mac, [ThunderAI](/es/power-local-llm/thunderai-review), IA dentro de Thunderbird.',
        ],
        note: 'Una incidencia es el relato de un usuario, no un fallo confirmado. Esto no es asesoramiento legal.',
      },
      overview: {
        id: 'what-is-beetroot',
        title: '¿Qué es Beetroot?',
        content: [
          '**Beetroot sustituye la corta lista del portapapeles de Windows por un historial consultable:** textos e imágenes, favoritos, etiquetas, notas, expresiones regulares y pegado conjunto.',
          'Herramientas sin conexión ordenan líneas o quitan duplicados y el OCR de Windows lee capturas. Para traducir, resumir o usar tus propias órdenes conectas un proveedor en la nube o un servidor de modelos local.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Descarga e instalación',
        content: [
          '**Beetroot se ofrece como instalador de Windows, en Microsoft Store y mediante gestores de paquetes.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            Opción: 'Windows',
            'Cómo conseguirlo': '[GitHub Releases](https://github.com/mnardit/beetroot-releases/releases/latest) (.exe o .msi) o [Microsoft Store](https://apps.microsoft.com/detail/9ng50mkds58x)',
          },
          {
            Opción: 'winget',
            'Cómo conseguirlo': '`winget install MNardit.Beetroot`, también Scoop y Chocolatey',
          },
          {
            Opción: 'Precio',
            'Cómo conseguirlo': 'Gratis, Apache 2.0',
          },
          {
            Opción: 'Sitio web',
            'Cómo conseguirlo': '[max.nardit.com/beetroot](https://max.nardit.com/beetroot)',
          },
          {
            Opción: 'Política de privacidad',
            'Cómo conseguirlo': '[PRIVACY.md](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md)',
          },
          {
            Opción: 'Código fuente',
            'Cómo conseguirlo': '[mnardit/beetroot-releases](https://github.com/mnardit/beetroot-releases), Apache 2.0',
          },
        ],
        note: 'La web no indica hardware mínimo. Windows puede mostrar un aviso de SmartScreen con un editor desconocido.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones que declara el proyecto',
        content: [
          '**Son descripciones del proyecto; aquí no se ha probado ninguna.**',
        ],
        items: [
          '**Historial y búsqueda:** búsqueda tolerante a errores en textos, notas y títulos de ventana, con expresiones regulares.',
          '**Etiquetas y favoritos:** la limpieza automática conserva las entradas marcadas.',
          '**Herramientas sin conexión:** ordenar líneas, quitar duplicados y otras transformaciones.',
          '**OCR:** lee texto de imágenes con el OCR de Windows.',
          '**Acciones de IA:** traducir, resumir o usar tus órdenes con clave en la nube o modelo local.',
          '**Idiomas y temas:** 26 idiomas de interfaz y 9 temas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la [política de privacidad](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md), no hay analítica de uso, informes de fallos ni sincronización.** El historial queda en una base local, 500 entradas por defecto más las marcadas.',
          'Una acción en la nube envía el texto o la imagen completa de una entrada al proveedor elegido. La versión independiente consulta GitHub al arrancar salvo que lo desactives, y el componente WebView2 sigue los ajustes de diagnóstico de Microsoft.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del proyecto. PromptQuorum no ha auditado el código ni inspeccionado el tráfico.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Límites y lo que no verificamos',
        items: [
          '**Cifrado.** La base no está cifrada: no es un gestor de contraseñas.',
          '**Detección de contraseñas.** No probada; el proyecto dice que puede pasar por alto datos sensibles.',
          '**Servidores remotos.** No admite un servidor en otro equipo.',
          '**Otros sistemas.** No hay versión para macOS ni Linux.',
          '**Calidad de la IA.** No probada; depende del modelo que conectes.',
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
            Aplicación: '[Enconvo](/es/power-local-llm/enconvo-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / propietaria',
            'Diferencia principal': 'Asistente de escritorio más amplio, con modelos locales o en la nube',
          },
          {
            Aplicación: '[Kerlig](/es/power-local-llm/kerlig-review)',
            Plataformas: 'Mac',
            'Precio / licencia': 'De pago / propietaria',
            'Diferencia principal': 'Ayuda para escribir y chatear solo en Mac',
          },
          {
            Aplicación: '[ThunderAI](/es/power-local-llm/thunderai-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / GPL-3.0',
            'Diferencia principal': 'Acciones de IA en el correo Thunderbird',
          },
        ],
        note: 'Según nuestras propias reseñas; no las hemos comparado una junto a otra. Ninguna de esas reseñas describe un historial de portapapeles consultable comparable.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis Beetroot?',
            a: 'Sí. Según el proyecto no hay anuncios, pruebas ni versión de pago; un proveedor en la nube conectado cobra lo suyo.',
          },
          {
            q: '¿Funciona sin conexión?',
            a: 'Historial, búsqueda y etiquetas sí, según el proyecto, y también un modelo descargado en un servidor local.',
          },
          {
            q: '¿Cómo borro mis datos?',
            a: 'Cierra la app, desinstálala y borra su carpeta de datos; las claves y ajustes pueden quedar en Windows y se eliminan aparte.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Beetroot encaja si usas Windows, quieres un historial consultable y ejecutas Ollama o LM Studio para la IA. Como el historial no está cifrado, pausa la captura o excluye apps antes de copiar secretos. No es para Mac ni Linux.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Web de Beetroot](https://max.nardit.com/beetroot), leída el 25 de diciembre de 2026.',
          '[README](https://github.com/mnardit/beetroot-releases/blob/main/README.es.md), [política de privacidad](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md) y [guía de IA](https://github.com/mnardit/beetroot-releases/blob/main/docs/public/AI_SETUP.md).',
          '[Versión 1.6.8](https://github.com/mnardit/beetroot-releases/releases/tag/v1.6.8) e [incidencias abiertas](https://github.com/mnardit/beetroot-releases/issues).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Enconvo](/es/power-local-llm/enconvo-review) — asistente de escritorio para varios sistemas.',
          '[Kerlig](/es/power-local-llm/kerlig-review) — ayuda para escribir en Mac.',
          '[ThunderAI](/es/power-local-llm/thunderai-review) — acciones de IA en Thunderbird.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Beetroot: área de transferência grátis, sem cifragem',
    seoTitle: 'Beetroot: área de transferência grátis, sem cifragem',
    intro: 'O [Beetroot](https://max.nardit.com/beetroot) é um gerenciador de área de transferência gratuito para Windows, sob licença Apache 2.0, de Max Nardit, com histórico pesquisável, tags, ferramentas de texto offline, OCR e ações de IA opcionais. A versão mais recente, 1.6.8, é de 17 de dezembro de 2026. Esta análise se baseia no site, na documentação, no repositório e nas issues, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Beetroot.',
    metaDescription: 'Beetroot: gerenciador de clipboard grátis para Windows com Ollama ou LM Studio. O banco do histórico não é criptografado; cuidado com o que copia.',
    twitterDescription: 'O Beetroot guarda um histórico pesquisável no Windows e pode usar um modelo local para IA. Veja antes como ele armazena as cópias.',
    audience: 'Usuários de Windows que querem um histórico pesquisável e ações de texto opcionais com um modelo local.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'beetroot análise',
    targetKeywords: [
      'beetroot análise',
      'beetroot área de transferência',
      'gerenciador clipboard windows código aberto',
      'clipboard ollama',
      'ia local área de transferência',
      'lm studio clipboard',
      'max nardit beetroot',
    ],
    current_models_mentioned: [
      'qwen3:8b',
    ],
    current_hardware_mentioned: [
      'Windows 10',
      'Windows 11',
    ],
    leadAnswerBlock: '**O Beetroot é um gerenciador de área de transferência gratuito e de código aberto para Windows que pode traduzir ou resumir um item com um modelo local via Ollama ou LM Studio.** **O porém: o banco do histórico não é criptografado, e senhas copiadas sem marcação de exclusão podem ficar salvas.**',
    quickAnswerTop: {
      pt: {
        question: 'O Beetroot envia minha área de transferência para a nuvem?',
        answer: 'O histórico, não: o projeto diz que não há sincronização. Um item só vai a um provedor de nuvem quando você executa uma ação de IA com sua própria chave; com um modelo local, o pedido fica no computador.',
        bullets: [
          'Grátis e de código aberto, sem versão paga.',
          'Apenas Windows 10 e 11.',
          'IA local exige Ollama, LM Studio ou servidor compatível.',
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
        label: 'Antes de instalar o Beetroot',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Beetroot?',
        anchor: 'what-is-beetroot',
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
            text: 'O Beetroot é um gerenciador de área de transferência para Windows com busca, tags, ferramentas offline e ações de IA opcionais com sua chave de nuvem ou um servidor local.',
          },
          {
            type: 'plain-terms',
            text: 'Ele lembra o que você copiou para achar e colar de novo, e pode reescrever um texto se você conectar um modelo.',
          },
        ],
        items: [
          'Manutenção: a versão 1.6.8 é de 17 de dezembro de 2026.',
          'Autor: Max Nardit, segundo o README.',
          'Licença: Apache 2.0.',
          'Plataforma: Windows 10 e 11; sem versão para macOS ou Linux.',
          'Alerta: o banco do histórico não é criptografado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado no site, na documentação e no repositório do projeto. A PromptQuorum não instalou nem testou o Beetroot; busca e resultados de IA não são avaliados.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Beetroot',
        content: '**Pense no que você copia, pois o histórico guarda.**',
        items: [
          'Senhas: a [política de privacidade](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md) diz que cópias marcadas são ignoradas, mas texto sem marca pode ser salvo; o mascaramento só o esconde na tela.',
          'Armazenamento: o banco não é criptografado, e outros programas na sua conta do Windows talvez possam lê-lo.',
          'IA local: o [guia de configuração](https://github.com/mnardit/beetroot-releases/blob/main/docs/public/AI_SETUP.md) só aceita servidores no mesmo computador (endereços localhost).',
          'Problema conhecido, relatado por usuário: uma [issue aberta](https://github.com/mnardit/beetroot-releases/issues/55) diz que imagens acima de 5 MB não podem ser copiadas.',
          'Alternativas: [Enconvo](/pt/power-local-llm/enconvo-review), assistente de desktop para vários sistemas, [Kerlig](/pt/power-local-llm/kerlig-review), ajuda de escrita no Mac, [ThunderAI](/pt/power-local-llm/thunderai-review), IA dentro do Thunderbird.',
        ],
        note: 'Uma issue é o relato de um usuário, não um defeito confirmado. Isto não é aconselhamento jurídico.',
      },
      overview: {
        id: 'what-is-beetroot',
        title: 'O que é o Beetroot?',
        content: [
          '**O Beetroot troca a lista curta do Windows por um histórico pesquisável:** textos e imagens, favoritos, tags, notas, expressões regulares e colagem de vários itens.',
          'Ferramentas offline ordenam linhas ou removem duplicatas, e o OCR do Windows lê capturas. Para traduzir, resumir ou usar seus próprios prompts, você conecta um provedor de nuvem ou um servidor de modelos local.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Download e instalação',
        content: [
          '**O Beetroot vem como instalador para Windows, pela Microsoft Store ou por gerenciadores de pacotes.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Windows',
            'Como obter': '[GitHub Releases](https://github.com/mnardit/beetroot-releases/releases/latest) (.exe ou .msi) ou [Microsoft Store](https://apps.microsoft.com/detail/9ng50mkds58x)',
          },
          {
            Opção: 'winget',
            'Como obter': '`winget install MNardit.Beetroot`, também Scoop e Chocolatey',
          },
          {
            Opção: 'Preço',
            'Como obter': 'Grátis, Apache 2.0',
          },
          {
            Opção: 'Site',
            'Como obter': '[max.nardit.com/beetroot](https://max.nardit.com/beetroot)',
          },
          {
            Opção: 'Política de privacidade',
            'Como obter': '[PRIVACY.md](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[mnardit/beetroot-releases](https://github.com/mnardit/beetroot-releases), Apache 2.0',
          },
        ],
        note: 'O site não informa hardware mínimo. O Windows pode exibir um aviso do SmartScreen para um editor desconhecido.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos declarados pelo projeto',
        content: [
          '**São descrições do projeto; nenhuma foi testada aqui.**',
        ],
        items: [
          '**Histórico e busca:** busca tolerante a erros em textos, notas e títulos de janela, com expressões regulares.',
          '**Tags e favoritos:** a limpeza automática preserva os itens marcados.',
          '**Ferramentas offline:** ordenar linhas, remover duplicatas e outras transformações.',
          '**OCR:** lê texto de imagens com o OCR do Windows.',
          '**Ações de IA:** traduzir, resumir ou usar seus prompts com chave de nuvem ou modelo local.',
          '**Idiomas e temas:** 26 idiomas de interface e 9 temas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a [política de privacidade](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md), não há análise de uso, relatórios de falha nem sincronização.** O histórico fica num banco local, 500 itens por padrão mais os marcados.',
          'Uma ação na nuvem envia o texto ou a imagem inteira de um item ao provedor escolhido. A versão avulsa consulta o GitHub ao iniciar, se não for desligado, e o componente WebView2 segue as configurações de diagnóstico da Microsoft.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do projeto. A PromptQuorum não auditou o código nem inspecionou o tráfego.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Limites e o que não verificamos',
        items: [
          '**Criptografia.** O banco não é criptografado: não é cofre de senhas.',
          '**Detecção de senhas.** Não testada; o projeto diz que pode deixar passar dados sensíveis.',
          '**Servidores remotos.** Não há suporte a servidor em outro computador.',
          '**Outros sistemas.** Não há versão para macOS ou Linux.',
          '**Qualidade da IA.** Não testada; depende do modelo conectado.',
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
            Aplicativo: '[Enconvo](/pt/power-local-llm/enconvo-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / proprietária',
            'Principal diferença': 'Assistente de desktop mais amplo, com modelos locais ou na nuvem',
          },
          {
            Aplicativo: '[Kerlig](/pt/power-local-llm/kerlig-review)',
            Plataformas: 'Mac',
            'Preço / licença': 'Pago / proprietária',
            'Principal diferença': 'Ajuda para escrever e conversar só no Mac',
          },
          {
            Aplicativo: '[ThunderAI](/pt/power-local-llm/thunderai-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / GPL-3.0',
            'Principal diferença': 'Ações de IA no e-mail Thunderbird',
          },
        ],
        note: 'Com base nas nossas próprias análises; não as comparamos lado a lado. Nenhuma dessas análises descreve um histórico de cópias pesquisável comparável.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Beetroot é grátis?',
            a: 'Sim. Segundo o projeto não há anúncios, testes nem versão paga; um provedor de nuvem conectado cobra suas taxas.',
          },
          {
            q: 'Funciona offline?',
            a: 'Histórico, busca e tags sim, segundo o projeto, e também um modelo baixado num servidor local.',
          },
          {
            q: 'Como apago meus dados?',
            a: 'Feche o app, desinstale e apague a pasta de dados; chaves e ajustes podem ficar no Windows e precisam ser removidos à parte.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Beetroot serve para quem usa Windows, quer um histórico pesquisável e roda Ollama ou LM Studio para IA. Como o histórico não é criptografado, pause a captura ou exclua apps antes de copiar segredos. Não é para Mac nem Linux.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Beetroot](https://max.nardit.com/beetroot), lido em 25 de dezembro de 2026.',
          '[README](https://github.com/mnardit/beetroot-releases#readme), [política de privacidade](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md) e [guia de IA](https://github.com/mnardit/beetroot-releases/blob/main/docs/public/AI_SETUP.md).',
          '[Versão 1.6.8](https://github.com/mnardit/beetroot-releases/releases/tag/v1.6.8) e [issues abertas](https://github.com/mnardit/beetroot-releases/issues).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Enconvo](/pt/power-local-llm/enconvo-review) — assistente de desktop para vários sistemas.',
          '[Kerlig](/pt/power-local-llm/kerlig-review) — ajuda de escrita no Mac.',
          '[ThunderAI](/pt/power-local-llm/thunderai-review) — ações de IA no Thunderbird.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Beetrootレビュー：無料だが履歴は暗号化なし',
    seoTitle: 'Beetrootレビュー：無料だが履歴は暗号化なし',
    intro: '[Beetroot](https://max.nardit.com/ja/beetroot)はMax Nardit氏によるApache 2.0ライセンスのWindows向け無料クリップボード管理ツールです。検索できる履歴、タグ、オフラインのテキストツール、OCR、任意のAI変換を備えます。最新版1.6.8は2026年12月17日公開です。本記事は2026年12月25日に公式サイト、ドキュメント、リポジトリ、Issueを読んで作成しました。PromptQuorumはBeetrootのインストールも動作確認もしていません。',
    metaDescription: 'BeetrootはWindows向けの無料クリップボード管理。OllamaやLM Studioで変換できますが、履歴データベースは暗号化されないため注意が必要です。',
    twitterDescription: 'BeetrootはWindowsで検索できる履歴を残し、AI変換にローカルモデルも使えます。まず保存方法を確認してください。',
    audience: '検索できるクリップボード履歴と、ローカルモデルによる任意のテキスト変換がほしいWindows利用者。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Beetroot レビュー',
    targetKeywords: [
      'Beetroot レビュー',
      'Beetroot クリップボード',
      'Windows クリップボード管理 オープンソース',
      'クリップボード Ollama',
      'ローカルAI クリップボード',
      'LM Studio クリップボード',
      'Max Nardit Beetroot',
    ],
    current_models_mentioned: [
      'qwen3:8b',
    ],
    current_hardware_mentioned: [
      'Windows 10',
      'Windows 11',
    ],
    leadAnswerBlock: '**BeetrootはWindows向けの無料オープンソースのクリップボード管理ツールで、OllamaやLM Studio経由のローカルモデルで項目を翻訳・要約できます。** **注意点は、履歴データベースが暗号化されず、除外指定のないパスワードも保存される可能性があることです。**',
    quickAnswerTop: {
      ja: {
        question: 'Beetrootはクリップボードをクラウドに送りますか？',
        answer: '履歴は送りません。プロジェクトによると同期機能はありません。自分のキーでクラウドのAI変換を実行したときだけ項目が事業者に送られ、ローカルモデルなら依頼はPC内にとどまります。',
        bullets: [
          '無料のオープンソースで有料版はありません。',
          '対応はWindows 10と11のみ。',
          'ローカルAIにはOllama、LM Studio、互換サーバーが必要。',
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
        label: 'Beetrootをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Beetrootとは？',
        anchor: 'what-is-beetroot',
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
            text: 'Beetrootは検索、タグ、オフラインツールと、自分のクラウドキーかローカルサーバーを使う任意のAI変換を備えたWindowsのクリップボード管理ツールです。',
          },
          {
            type: 'plain-terms',
            text: 'コピーした内容を覚えておいて探して貼り直せ、モデルをつなげば文章の書き換えもできます。',
          },
        ],
        items: [
          '保守状況：1.6.8は2026年12月17日公開です。',
          '作者：READMEによるとMax Nardit氏。',
          'ライセンス：Apache 2.0。',
          '対応：Windows 10と11。macOS版とLinux版はありません。',
          '注意：履歴データベースは暗号化されません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'プロジェクトのサイト、ドキュメント、リポジトリに基づきます。PromptQuorumは未検証のため、検索とAIの結果は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Beetrootをインストールする前に',
        content: '**履歴に残るため、何をコピーするかを考えてください。**',
        items: [
          'パスワード：[プライバシーポリシー](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md)では指定付きのコピーは除外されますが、指定のない文字列は保存されます。マスクは画面表示を隠すだけです。',
          '保存：データベースは暗号化されず、同じWindowsユーザーの他のソフトが読める可能性があります。',
          'ローカルAI：[設定ガイド](https://github.com/mnardit/beetroot-releases/blob/main/docs/public/AI_SETUP.md)では同じPC上のサーバー（localhost）だけが使えます。',
          '利用者報告の既知の問題：[未解決のIssue](https://github.com/mnardit/beetroot-releases/issues/55)は5MBを超える画像をコピーできないとしています。',
          '代替：複数OS向けの支援ツールは[Enconvo](/ja/power-local-llm/enconvo-review)、Macの文章支援は[Kerlig](/ja/power-local-llm/kerlig-review)、Thunderbird内のAIは[ThunderAI](/ja/power-local-llm/thunderai-review)。',
        ],
        note: 'Issueは利用者の報告であり確認済みの不具合ではありません。法的助言ではありません。',
      },
      overview: {
        id: 'what-is-beetroot',
        title: 'Beetrootとは？',
        content: [
          '**BeetrootはWindows標準の短い履歴を、検索できる履歴に置き換えます。**文章と画像、スター、タグ、メモ、正規表現、複数項目の一括貼り付けに対応します。',
          'オフラインツールは行の並べ替えや重複削除を行い、Windows OCRは画面の文字を読みます。翻訳、要約、独自の指示にはクラウド事業者かローカルのモデルサーバーをつなぎます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**BeetrootはWindows用インストーラー、Microsoft Store、パッケージ管理ツールから入手できます。**',
        ],
        columns: [
          '項目',
          '入手先・内容',
        ],
        rows: [
          {
            '項目': 'Windows',
            '入手先・内容': '[GitHub Releases](https://github.com/mnardit/beetroot-releases/releases/latest)（.exe／.msi）または[Microsoft Store](https://apps.microsoft.com/detail/9ng50mkds58x)',
          },
          {
            '項目': 'winget',
            '入手先・内容': '`winget install MNardit.Beetroot`（Scoop、Chocolateyにも対応）',
          },
          {
            '項目': '価格',
            '入手先・内容': '無料、Apache 2.0',
          },
          {
            '項目': '公式サイト',
            '入手先・内容': '[max.nardit.com/ja/beetroot](https://max.nardit.com/ja/beetroot)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手先・内容': '[PRIVACY.md](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md)',
          },
          {
            '項目': 'ソースコード',
            '入手先・内容': '[mnardit/beetroot-releases](https://github.com/mnardit/beetroot-releases), Apache 2.0',
          },
        ],
        note: '公式サイトは最低要件を示していません。発行元が認識されない場合、SmartScreenの警告が出ることがあります。',
      },
      features: {
        id: 'key-features',
        title: 'プロジェクトが示す機能',
        content: [
          '**以下はプロジェクトの説明で、当サイトでは検証していません。**',
        ],
        items: [
          '**履歴と検索：**文章、メモ、ウィンドウ名を誤字に強い検索で探せ、正規表現も使えます。',
          '**タグとスター：**指定した項目は自動整理で消えません。',
          '**オフラインツール：**行の並べ替えや重複削除などの変換。',
          '**OCR：**Windows OCRで画像の文字を読み取ります。',
          '**AI変換：**クラウドキーかローカルモデルで翻訳、要約、独自の指示。',
          '**言語とテーマ：**26の表示言語と9種のテーマ。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**[プライバシーポリシー](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md)によると、利用解析、クラッシュ報告、同期はありません。** 履歴はローカルのデータベースに残り、初期値は500件と指定項目です。',
          'クラウド変換は1件の文章または画像全体を選んだ事業者に送ります。単体版は設定を切らない限り起動時にGitHubで更新を確認し、WebView2部品はMicrosoftの診断設定に従います。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはプロジェクトの説明です。PromptQuorumはコード監査も通信調査もしていません。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '制約と未確認の点',
        items: [
          '**暗号化。**データベースは暗号化されず、パスワード保管庫ではありません。',
          '**パスワード検出。**未検証です。見逃すことがあるとされています。',
          '**離れたサーバー。**別のPCのモデルサーバーは使えません。',
          '**他のOS。**macOS版とLinux版はありません。',
          '**AIの出力品質。**未検証で、つなぐモデル次第です。',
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
            'アプリ': '[Enconvo](/ja/power-local-llm/enconvo-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': 'フリーミアム／プロプライエタリ',
            '主な違い': 'ローカルとクラウドのモデルを使える、より広い支援ツール',
          },
          {
            'アプリ': '[Kerlig](/ja/power-local-llm/kerlig-review)',
            '対応環境': 'Mac',
            '価格／ライセンス': '有料／プロプライエタリ',
            '主な違い': 'Mac専用の文章と会話の支援',
          },
          {
            'アプリ': '[ThunderAI](/ja/power-local-llm/thunderai-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／GPL-3.0',
            '主な違い': 'メールソフトThunderbird内のAI操作',
          },
        ],
        note: '当サイトの各レビューに基づきます。並べた比較はしていません。どのレビューにも、同様の検索できるクリップボード履歴の記載はありません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Beetrootは無料ですか？',
            a: 'はい。広告、試用期間、有料版はないとされています。接続するクラウド事業者の料金は別です。',
          },
          {
            q: 'オフラインで使えますか？',
            a: '履歴、検索、タグは使えるとされ、ローカルサーバー上の取得済みモデルも同様です。',
          },
          {
            q: 'データを削除するには？',
            a: '終了してアンインストールし、データフォルダーを削除します。キーや設定はWindowsに残ることがあり、別に削除します。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: '検索できる履歴がほしく、AI変換にOllamaやLM Studioを動かせるWindows利用者に向きます。履歴は暗号化されないため、秘密をコピーする前に監視を止めるかアプリを除外してください。MacやLinuxには対応しません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Beetroot公式サイト](https://max.nardit.com/ja/beetroot)（2026年12月25日閲覧）。',
          '[README](https://github.com/mnardit/beetroot-releases/blob/main/README.ja.md)、[プライバシーポリシー](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md)、[AI設定ガイド](https://github.com/mnardit/beetroot-releases/blob/main/docs/public/AI_SETUP.md)。',
          '[リリース1.6.8](https://github.com/mnardit/beetroot-releases/releases/tag/v1.6.8)と[未解決のIssue](https://github.com/mnardit/beetroot-releases/issues)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Enconvo](/ja/power-local-llm/enconvo-review)：複数OS向けの支援ツール。',
          '[Kerlig](/ja/power-local-llm/kerlig-review)：Macの文章支援。',
          '[ThunderAI](/ja/power-local-llm/thunderai-review)：ThunderbirdのAI操作。',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Beetroot评测：免费剪贴板，但历史记录未加密',
    seoTitle: 'Beetroot评测：免费剪贴板，但历史记录未加密',
    intro: '[Beetroot](https://max.nardit.com/beetroot)是Max Nardit开发的Windows免费剪贴板管理器，采用Apache 2.0许可，提供可搜索的历史记录、标签、离线文本工具、OCR和可选的AI转换。最新版本1.6.8发布于2026年12月17日。本文依据2026年12月25日读取的官网、文档、仓库和Issue撰写；PromptQuorum未安装或测试过Beetroot。',
    metaDescription: 'Beetroot评测：Windows免费剪贴板管理器，可用Ollama或LM Studio处理内容。历史数据库未加密，复制密码或隐私内容前请先留意保存方式。',
    twitterDescription: 'Beetroot在Windows上保存可搜索的剪贴板历史，AI转换可用本地模型。请先了解它如何保存内容。',
    audience: '想要可搜索的剪贴板历史，以及用本地模型做可选文本处理的Windows用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Beetroot评测',
    targetKeywords: [
      'Beetroot评测',
      'Beetroot剪贴板',
      'Windows剪贴板管理器 开源',
      '剪贴板 Ollama',
      '本地AI 剪贴板',
      'LM Studio 剪贴板',
      'Max Nardit Beetroot',
    ],
    current_models_mentioned: [
      'qwen3:8b',
    ],
    current_hardware_mentioned: [
      'Windows 10',
      'Windows 11',
    ],
    leadAnswerBlock: '**Beetroot是Windows上的免费开源剪贴板管理器，可通过Ollama或LM Studio用本地模型翻译或总结条目。** **需要注意：历史数据库未加密，没有排除标记的密码也可能被保存。**',
    quickAnswerTop: {
      zh: {
        question: 'Beetroot会把剪贴板内容发到云端吗？',
        answer: '历史记录不会：项目称没有同步服务。只有当你用自己的密钥运行云端AI转换时，该条目才发给服务商；使用本地模型时请求留在本机。',
        bullets: [
          '免费开源，没有付费版。',
          '仅支持Windows 10和11。',
          '本地AI需要Ollama、LM Studio或兼容服务器。',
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
        label: '安装Beetroot之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Beetroot是什么？',
        anchor: 'what-is-beetroot',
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
            text: 'Beetroot是带搜索、标签、离线工具的Windows剪贴板管理器，可选用自己的云端密钥或本地模型服务器做AI转换。',
          },
          {
            type: 'plain-terms',
            text: '它记住你复制过的内容，方便查找和再次粘贴；接上模型还能改写文字。',
          },
        ],
        items: [
          '维护情况：1.6.8发布于2026年12月17日。',
          '作者：README称为Max Nardit。',
          '许可证：Apache 2.0。',
          '平台：Windows 10和11；没有macOS或Linux版。',
          '注意：历史数据库未加密。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据项目官网、文档和仓库。PromptQuorum未安装或测试Beetroot，搜索和AI结果未作评价。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装Beetroot之前',
        content: '**历史记录会保留内容，复制前请想清楚。**',
        items: [
          '密码：[隐私政策](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md)称带标记的复制会被跳过，但没有标记的文本可能被保存；遮蔽只影响屏幕显示。',
          '存储：数据库未加密，同一Windows账户下的其他软件可能读取。',
          '本地AI：[设置指南](https://github.com/mnardit/beetroot-releases/blob/main/docs/public/AI_SETUP.md)只允许同一台电脑上的服务器（localhost地址）。',
          '用户报告的已知问题：一条[未关闭的Issue](https://github.com/mnardit/beetroot-releases/issues/55)称超过5MB的图片条目无法复制。',
          '替代方案：多系统桌面助手看[Enconvo](/zh/power-local-llm/enconvo-review)，Mac写作辅助看[Kerlig](/zh/power-local-llm/kerlig-review)，Thunderbird内的AI看[ThunderAI](/zh/power-local-llm/thunderai-review)。',
        ],
        note: 'Issue是用户描述，并非已确认缺陷。本文不构成法律建议。',
      },
      overview: {
        id: 'what-is-beetroot',
        title: 'Beetroot是什么？',
        content: [
          '**Beetroot用可搜索的历史替代Windows简短的剪贴板列表：**支持文本和图片、星标、标签、备注、正则表达式和多条合并粘贴。',
          '离线工具可排序行或去重，Windows OCR读取截图文字。翻译、总结或自定义指令需接入云服务商或本地模型服务器。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Beetroot可通过Windows安装包、Microsoft Store或包管理器获取。**',
        ],
        columns: [
          '项目',
          '获取方式或说明',
        ],
        rows: [
          {
            '项目': 'Windows',
            '获取方式或说明': '[GitHub Releases](https://github.com/mnardit/beetroot-releases/releases/latest)（.exe或.msi）或[Microsoft Store](https://apps.microsoft.com/detail/9ng50mkds58x)',
          },
          {
            '项目': 'winget',
            '获取方式或说明': '`winget install MNardit.Beetroot`，也支持Scoop和Chocolatey',
          },
          {
            '项目': '价格',
            '获取方式或说明': '免费，Apache 2.0',
          },
          {
            '项目': '官方网站',
            '获取方式或说明': '[max.nardit.com/beetroot](https://max.nardit.com/beetroot)',
          },
          {
            '项目': '隐私政策',
            '获取方式或说明': '[PRIVACY.md](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md)',
          },
          {
            '项目': '源代码',
            '获取方式或说明': '[mnardit/beetroot-releases](https://github.com/mnardit/beetroot-releases), Apache 2.0',
          },
        ],
        note: '官网未说明最低硬件要求。遇到无法识别的发布者时，Windows可能弹出SmartScreen警告。',
      },
      features: {
        id: 'key-features',
        title: '项目声明的功能',
        content: [
          '**以下为项目方描述，本站未做验证。**',
        ],
        items: [
          '**历史与搜索：**在文本、备注和窗口标题中容错搜索，支持正则表达式。',
          '**标签与星标：**自动清理会保留标记过的条目。',
          '**离线工具：**排序行、去重等文本处理。',
          '**OCR：**用Windows OCR读取图片条目中的文字。',
          '**AI转换：**用云端密钥或本地模型翻译、总结或执行自定义指令。',
          '**语言与主题：**26种界面语言和9种主题。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**按[隐私政策](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md)，没有使用分析、崩溃报告或同步。** 历史保存在本地数据库，默认500条，另加标记条目。',
          '云端转换会把一个条目的完整文本或图片发给所选服务商。独立版在启动时向GitHub检查更新（可关闭），其运行的WebView2组件遵循微软的诊断设置。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为项目方说法。PromptQuorum未审计代码，也未检查网络流量。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '限制与未核实事项',
        items: [
          '**加密。**数据库未加密，不能当密码库用。',
          '**密码识别。**未测试；项目称可能漏掉敏感内容。',
          '**远程模型服务器。**不支持其他电脑上的服务器。',
          '**其他系统。**没有macOS或Linux版。',
          '**AI输出质量。**未测试，取决于接入的模型。',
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
            '应用': '[Enconvo](/zh/power-local-llm/enconvo-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费增值／专有',
            '主要区别': '功能更广的桌面助手，可用本地或云端模型',
          },
          {
            '应用': '[Kerlig](/zh/power-local-llm/kerlig-review)',
            '平台': 'Mac',
            '价格／许可证': '付费／专有',
            '主要区别': '仅限Mac的写作与聊天辅助',
          },
          {
            '应用': '[ThunderAI](/zh/power-local-llm/thunderai-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费／GPL-3.0',
            '主要区别': '在邮件客户端Thunderbird内执行AI操作',
          },
        ],
        note: '依据本站各自的评测，未做并排比较。这些评测均未提到类似的可搜索剪贴板历史。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Beetroot免费吗？',
            a: '是的。项目称没有广告、试用期或付费版；接入的云服务商另行收费。',
          },
          {
            q: '能离线使用吗？',
            a: '项目称历史、搜索和标签可以，本地服务器上已下载的模型也可以。',
          },
          {
            q: '如何删除数据？',
            a: '退出并卸载应用，删除其数据文件夹；密钥和设置可能留在Windows中，需另行清除。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '想要可搜索的剪贴板历史，并愿意运行Ollama或LM Studio做AI处理的Windows用户适合Beetroot。历史未加密，复制机密前请暂停监控或排除应用。不适用于Mac或Linux。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Beetroot官网](https://max.nardit.com/beetroot)，2026年12月25日读取。',
          '[README](https://github.com/mnardit/beetroot-releases/blob/main/README.zh.md)、[隐私政策](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md)与[AI设置指南](https://github.com/mnardit/beetroot-releases/blob/main/docs/public/AI_SETUP.md)。',
          '[1.6.8版本](https://github.com/mnardit/beetroot-releases/releases/tag/v1.6.8)与[未关闭的Issue](https://github.com/mnardit/beetroot-releases/issues)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Enconvo](/zh/power-local-llm/enconvo-review)：多系统桌面助手。',
          '[Kerlig](/zh/power-local-llm/kerlig-review)：Mac上的写作辅助。',
          '[ThunderAI](/zh/power-local-llm/thunderai-review)：Thunderbird中的AI操作。',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'مراجعة Beetroot: مدير حافظة مجاني بسجل غير مشفّر',
    seoTitle: 'مراجعة Beetroot: مدير حافظة مجاني بسجل غير مشفّر',
    intro: '[Beetroot](https://max.nardit.com/beetroot) مدير حافظة مجاني لنظام Windows بترخيص Apache 2.0 من Max Nardit، بسجل قابل للبحث ووسوم وأدوات نصية دون اتصال وOCR وإجراءات ذكاء اصطناعي اختيارية. أحدث إصدار 1.6.8 بتاريخ 17 ديسمبر 2026. تستند المراجعة إلى الموقع والتوثيق والمستودع وسجل المسائل كما قُرئت في 25 ديسمبر 2026، ولم تثبّت PromptQuorum تطبيق Beetroot ولم تختبره.',
    metaDescription: 'مراجعة Beetroot: مدير حافظة مجاني لـ Windows يعمل مع Ollama أو LM Studio. قاعدة السجل غير مشفّرة، فانتبه لما تنسخه من كلمات مرور وبيانات.',
    twitterDescription: 'يحفظ Beetroot سجلًا قابلًا للبحث في Windows ويمكنه استخدام نموذج محلي. تحقق أولًا من طريقة حفظ ما تنسخه.',
    audience: 'مستخدمو Windows الذين يريدون سجل حافظة قابلًا للبحث وإجراءات نصية اختيارية بنموذج محلي.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Beetroot',
    targetKeywords: [
      'مراجعة Beetroot',
      'Beetroot حافظة',
      'مدير حافظة Windows مفتوح المصدر',
      'حافظة Ollama',
      'ذكاء اصطناعي محلي للحافظة',
      'حافظة LM Studio',
      'Max Nardit Beetroot',
    ],
    current_models_mentioned: [
      'qwen3:8b',
    ],
    current_hardware_mentioned: [
      'Windows 10',
      'Windows 11',
    ],
    leadAnswerBlock: '**Beetroot مدير حافظة مجاني مفتوح المصدر لـ Windows يمكنه ترجمة عنصر أو تلخيصه بنموذج محلي عبر Ollama أو LM Studio.** **التنبيه المهم: قاعدة بيانات السجل غير مشفّرة، وقد تُحفظ كلمات المرور المنسوخة دون علامة استثناء.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يرسل Beetroot محتوى الحافظة إلى السحابة؟',
        answer: 'السجل لا يُرسل، إذ يقول المشروع إنه لا توجد مزامنة. لا يصل عنصر إلى مزوّد سحابي إلا عند تشغيل إجراء ذكاء اصطناعي بمفتاحك، ومع النموذج المحلي يبقى الطلب على حاسوبك.',
        bullets: [
          'مجاني مفتوح المصدر دون فئة مدفوعة.',
          'Windows 10 و11 فقط.',
          'الذكاء المحلي يحتاج Ollama أو LM Studio أو خادمًا متوافقًا.',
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
        label: 'قبل تثبيت Beetroot',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Beetroot؟',
        anchor: 'what-is-beetroot',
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
            text: 'Beetroot مدير حافظة لـ Windows مع بحث ووسوم وأدوات دون اتصال وإجراءات ذكاء اصطناعي اختيارية بمفتاحك السحابي أو بخادم محلي.',
          },
          {
            type: 'plain-terms',
            text: 'يتذكر ما نسخته لتجده وتلصقه مجددًا، ويمكنه إعادة صياغة نص إذا ربطت نموذجًا.',
          },
        ],
        items: [
          'الصيانة: صدر 1.6.8 في 17 ديسمبر 2026.',
          'المطوّر: Max Nardit وفق README.',
          'الترخيص: Apache 2.0.',
          'المنصة: Windows 10 و11، ولا نسخة لـ macOS أو Linux.',
          'تنبيه: قاعدة بيانات السجل غير مشفّرة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى موقع المشروع وتوثيقه ومستودعه. لم تثبّت PromptQuorum التطبيق ولم تختبره، فلم يُقيَّم البحث ولا نتائج الذكاء الاصطناعي.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Beetroot',
        content: '**فكّر فيما تنسخه، لأن السجل يحتفظ به.**',
        items: [
          'كلمات المرور: تقول [سياسة الخصوصية](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md) إن النسخ المعلَّمة تُتجاهل، لكن النص دون علامة قد يُحفظ، والإخفاء يقتصر على العرض.',
          'التخزين: قاعدة البيانات غير مشفّرة، وقد تقرأها برامج أخرى تعمل بحسابك في Windows.',
          'الذكاء المحلي: يسمح [دليل الإعداد](https://github.com/mnardit/beetroot-releases/blob/main/docs/public/AI_SETUP.md) بخوادم على الحاسوب نفسه فقط (عناوين localhost).',
          'مشكلة معروفة وفق بلاغ مستخدم: تذكر [مسألة مفتوحة](https://github.com/mnardit/beetroot-releases/issues/55) تعذّر نسخ صور تتجاوز 5 ميغابايت.',
          'البدائل: [Enconvo](/ar/power-local-llm/enconvo-review) مساعد مكتبي لعدة أنظمة، و[Kerlig](/ar/power-local-llm/kerlig-review) للمساعدة في الكتابة على Mac، و[ThunderAI](/ar/power-local-llm/thunderai-review) داخل Thunderbird.',
        ],
        note: 'البلاغ رواية مستخدم وليس عيبًا مؤكدًا. هذا لا يُعد استشارة قانونية.',
      },
      overview: {
        id: 'what-is-beetroot',
        title: 'ما هو Beetroot؟',
        content: [
          '**يستبدل Beetroot قائمة حافظة Windows القصيرة بسجل قابل للبحث:** نصوص وصور ونجوم ووسوم وملاحظات وتعابير نمطية ولصق عدة عناصر معًا.',
          'تفرز أدوات دون اتصال الأسطر أو تزيل المكرر، ويقرأ OCR في Windows لقطات الشاشة. للترجمة والتلخيص وأوامرك الخاصة تربط مزوّدًا سحابيًا أو خادم نماذج محليًا.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'التنزيل والتثبيت',
        content: [
          '**يتوفر Beetroot بمثبّت Windows ومن Microsoft Store وعبر مديري الحزم.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'Windows',
            'طريقة الحصول عليه': '[GitHub Releases](https://github.com/mnardit/beetroot-releases/releases/latest) (‏.exe أو .msi) أو [Microsoft Store](https://apps.microsoft.com/detail/9ng50mkds58x)',
          },
          {
            'الخيار': 'winget',
            'طريقة الحصول عليه': '`winget install MNardit.Beetroot`، وكذلك Scoop وChocolatey',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول عليه': 'مجاني، Apache 2.0',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'طريقة الحصول عليه': '[max.nardit.com/beetroot](https://max.nardit.com/beetroot)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': '[PRIVACY.md](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[mnardit/beetroot-releases](https://github.com/mnardit/beetroot-releases), Apache 2.0',
          },
        ],
        note: 'لا يذكر الموقع حدًا أدنى للعتاد. قد يعرض Windows تحذير SmartScreen لناشر غير معروف.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات كما يذكرها المشروع',
        content: [
          '**هذه أوصاف المشروع، ولم يُختبر أي منها هنا.**',
        ],
        items: [
          '**السجل والبحث:** بحث متسامح مع الأخطاء في النصوص والملاحظات وعناوين النوافذ، مع التعابير النمطية.',
          '**الوسوم والنجوم:** يحتفظ التنظيف التلقائي بالعناصر المعلَّمة.',
          '**أدوات دون اتصال:** فرز الأسطر وإزالة المكرر وغيرها.',
          '**OCR:** قراءة نص الصور بـ OCR في Windows.',
          '**إجراءات الذكاء الاصطناعي:** ترجمة أو تلخيص أو أوامرك بمفتاح سحابي أو نموذج محلي.',
          '**اللغات والسمات:** 26 لغة واجهة و9 سمات.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'مسار البيانات والخصوصية',
        content: [
          '**وفق [سياسة الخصوصية](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md) لا توجد تحليلات استخدام ولا تقارير أعطال ولا مزامنة.** يبقى السجل في قاعدة محلية، 500 عنصر افتراضيًا إضافة إلى المعلَّمة.',
          'يرسل الإجراء السحابي النص أو الصورة كاملة لعنصر واحد إلى المزوّد المختار. تفحص النسخة المستقلة GitHub عند التشغيل ما لم توقف ذلك، ويتبع مكوّن WebView2 إعدادات التشخيص من Microsoft.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المشروع. لم تدقق PromptQuorum الشيفرة ولم تفحص حركة الشبكة.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'الحدود وما لم نتحقق منه',
        items: [
          '**التشفير.** القاعدة غير مشفّرة، فليست خزنة لكلمات المرور.',
          '**كشف كلمات المرور.** لم يُختبر، ويقول المشروع إنه قد يفوّت محتوى حساسًا.',
          '**الخوادم البعيدة.** لا يدعم خادمًا على حاسوب آخر.',
          '**أنظمة أخرى.** لا نسخة لـ macOS أو Linux.',
          '**جودة نتائج الذكاء الاصطناعي.** لم تُختبر وتعتمد على النموذج.',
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
            'التطبيق': '[Enconvo](/ar/power-local-llm/enconvo-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني جزئيًا / احتكاري',
            'الفرق الرئيسي': 'مساعد مكتبي أوسع بنماذج محلية أو سحابية',
          },
          {
            'التطبيق': '[Kerlig](/ar/power-local-llm/kerlig-review)',
            'المنصات': 'Mac',
            'السعر / الترخيص': 'مدفوع / احتكاري',
            'الفرق الرئيسي': 'مساعدة في الكتابة والمحادثة على Mac فقط',
          },
          {
            'التطبيق': '[ThunderAI](/ar/power-local-llm/thunderai-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / GPL-3.0',
            'الفرق الرئيسي': 'إجراءات ذكاء اصطناعي داخل بريد Thunderbird',
          },
        ],
        note: 'استنادًا إلى مراجعاتنا، ولم نقارنها جنبًا إلى جنب. ولا تصف أي من تلك المراجعات سجل حافظة قابلًا للبحث مماثلًا.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Beetroot مجاني؟',
            a: 'نعم. يقول المشروع إنه لا إعلانات ولا فترة تجريبية ولا فئة مدفوعة، وللمزوّد السحابي المتصل رسومه.',
          },
          {
            q: 'هل يعمل دون اتصال؟',
            a: 'السجل والبحث والوسوم نعم وفق المشروع، وكذلك نموذج منزَّل على خادم محلي.',
          },
          {
            q: 'كيف أحذف بياناتي؟',
            a: 'أغلق التطبيق وأزله واحذف مجلد بياناته، وقد تبقى المفاتيح والإعدادات في Windows فتُحذف منفصلة.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Beetroot مستخدمي Windows الذين يريدون سجلًا قابلًا للبحث ويشغّلون Ollama أو LM Studio للذكاء الاصطناعي. ولأن السجل غير مشفّر، أوقف المراقبة أو استثنِ تطبيقات قبل نسخ الأسرار. ليس لأجهزة Mac أو Linux.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Beetroot](https://max.nardit.com/beetroot)، قُرئ في 25 ديسمبر 2026.',
          '[README](https://github.com/mnardit/beetroot-releases#readme) و[سياسة الخصوصية](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md) و[دليل إعداد الذكاء الاصطناعي](https://github.com/mnardit/beetroot-releases/blob/main/docs/public/AI_SETUP.md).',
          '[الإصدار 1.6.8](https://github.com/mnardit/beetroot-releases/releases/tag/v1.6.8) و[المسائل المفتوحة](https://github.com/mnardit/beetroot-releases/issues).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Enconvo](/ar/power-local-llm/enconvo-review) — مساعد مكتبي لعدة أنظمة.',
          '[Kerlig](/ar/power-local-llm/kerlig-review) — مساعدة في الكتابة على Mac.',
          '[ThunderAI](/ar/power-local-llm/thunderai-review) — إجراءات ذكاء اصطناعي في Thunderbird.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Beetroot 리뷰: 무료지만 기록은 암호화 안 됨',
    seoTitle: 'Beetroot 리뷰: 무료지만 기록은 암호화 안 됨',
    intro: '[Beetroot](https://max.nardit.com/beetroot)은 Max Nardit이 만든 Apache 2.0 라이선스의 Windows용 무료 클립보드 관리자로, 검색 가능한 기록, 태그, 오프라인 텍스트 도구, OCR, 선택형 AI 변환을 제공합니다. 최신 버전 1.6.8은 2026년 12월 17일에 나왔습니다. 이 글은 2026년 12월 25일에 읽은 웹사이트, 문서, 저장소, 이슈를 바탕으로 하며 PromptQuorum은 Beetroot을 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Beetroot 리뷰: Windows 무료 클립보드 관리자로 Ollama나 LM Studio를 쓸 수 있습니다. 기록 데이터베이스는 암호화되지 않으므로 주의해야 합니다.',
    twitterDescription: 'Beetroot은 Windows에서 검색 가능한 기록을 남기며 AI 변환에 로컬 모델도 씁니다. 저장 방식을 먼저 확인하십시오.',
    audience: '검색 가능한 클립보드 기록과 로컬 모델을 이용한 선택형 텍스트 작업을 원하는 Windows 사용자.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Beetroot 리뷰',
    targetKeywords: [
      'Beetroot 리뷰',
      'Beetroot 클립보드',
      'Windows 클립보드 관리자 오픈소스',
      '클립보드 Ollama',
      '로컬 AI 클립보드',
      'LM Studio 클립보드',
      'Max Nardit Beetroot',
    ],
    current_models_mentioned: [
      'qwen3:8b',
    ],
    current_hardware_mentioned: [
      'Windows 10',
      'Windows 11',
    ],
    leadAnswerBlock: '**Beetroot은 Ollama나 LM Studio의 로컬 모델로 항목을 번역하거나 요약할 수 있는 Windows용 무료 오픈소스 클립보드 관리자입니다.** **주의할 점은 기록 데이터베이스가 암호화되지 않으며 제외 표시 없이 복사한 비밀번호도 저장될 수 있다는 것입니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Beetroot은 클립보드를 클라우드로 보냅니까?',
        answer: '기록은 보내지 않습니다. 프로젝트에 따르면 동기화 기능이 없습니다. 자신의 키로 클라우드 AI 변환을 실행할 때만 항목이 업체로 가며, 로컬 모델을 쓰면 요청이 내 컴퓨터에 남습니다.',
        bullets: [
          '무료 오픈소스이며 유료 등급이 없습니다.',
          'Windows 10과 11 전용입니다.',
          '로컬 AI에는 Ollama, LM Studio 또는 호환 서버가 필요합니다.',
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
        label: 'Beetroot 설치 전에 확인할 것',
        anchor: 'before-you-install',
      },
      {
        label: 'Beetroot란 무엇입니까?',
        anchor: 'what-is-beetroot',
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
            text: 'Beetroot은 검색, 태그, 오프라인 도구와 자신의 클라우드 키나 로컬 서버를 쓰는 선택형 AI 변환을 갖춘 Windows 클립보드 관리자입니다.',
          },
          {
            type: 'plain-terms',
            text: '복사한 내용을 기억해 다시 찾아 붙여 넣게 해 주고, 모델을 연결하면 글을 고쳐 씁니다.',
          },
        ],
        items: [
          '유지 관리: 1.6.8은 2026년 12월 17일에 나왔습니다.',
          '개발자: README에 따르면 Max Nardit.',
          '라이선스: Apache 2.0.',
          '플랫폼: Windows 10과 11, macOS·Linux 버전 없음.',
          '주의: 기록 데이터베이스는 암호화되지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '프로젝트의 사이트, 문서, 저장소에 근거합니다. PromptQuorum은 시험하지 않아 검색과 AI 결과는 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Beetroot 설치 전에 확인할 것',
        content: '**기록에 남으므로 무엇을 복사하는지 생각하십시오.**',
        items: [
          '비밀번호: [개인정보 처리방침](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md)에 따르면 표시가 있는 복사는 건너뛰지만 표시 없는 텍스트는 저장될 수 있고, 가리기는 화면에만 적용됩니다.',
          '저장: 데이터베이스가 암호화되지 않아 같은 Windows 계정의 다른 소프트웨어가 읽을 수 있습니다.',
          '로컬 AI: [설정 안내](https://github.com/mnardit/beetroot-releases/blob/main/docs/public/AI_SETUP.md)는 같은 컴퓨터의 서버(localhost)만 허용합니다.',
          '사용자가 보고한 알려진 문제: [열린 이슈](https://github.com/mnardit/beetroot-releases/issues/55)는 5MB를 넘는 이미지를 복사할 수 없다고 합니다.',
          '대안: 여러 운영체제용 데스크톱 비서는 [Enconvo](/ko/power-local-llm/enconvo-review), Mac 글쓰기 도움은 [Kerlig](/ko/power-local-llm/kerlig-review), Thunderbird 안의 AI는 [ThunderAI](/ko/power-local-llm/thunderai-review).',
        ],
        note: '이슈는 사용자의 보고이며 확인된 결함이 아닙니다. 법률 자문이 아닙니다.',
      },
      overview: {
        id: 'what-is-beetroot',
        title: 'Beetroot란 무엇입니까?',
        content: [
          '**Beetroot은 Windows의 짧은 클립보드 목록을 검색 가능한 기록으로 바꿉니다.** 텍스트와 이미지, 별표, 태그, 메모, 정규식, 여러 항목 한 번에 붙여넣기를 지원합니다.',
          '오프라인 도구는 줄을 정렬하거나 중복을 없애고 Windows OCR은 화면 속 글자를 읽습니다. 번역, 요약, 직접 만든 지시에는 클라우드 업체나 로컬 모델 서버를 연결합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Beetroot은 Windows 설치 파일, Microsoft Store, 패키지 관리자로 받을 수 있습니다.**',
        ],
        columns: [
          '항목',
          '받는 곳과 설명',
        ],
        rows: [
          {
            '항목': 'Windows',
            '받는 곳과 설명': '[GitHub Releases](https://github.com/mnardit/beetroot-releases/releases/latest) (.exe 또는 .msi) 또는 [Microsoft Store](https://apps.microsoft.com/detail/9ng50mkds58x)',
          },
          {
            '항목': 'winget',
            '받는 곳과 설명': '`winget install MNardit.Beetroot`, Scoop과 Chocolatey도 지원',
          },
          {
            '항목': '가격',
            '받는 곳과 설명': '무료, Apache 2.0',
          },
          {
            '항목': '공식 웹사이트',
            '받는 곳과 설명': '[max.nardit.com/beetroot](https://max.nardit.com/beetroot)',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 곳과 설명': '[PRIVACY.md](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md)',
          },
          {
            '항목': '소스 코드',
            '받는 곳과 설명': '[mnardit/beetroot-releases](https://github.com/mnardit/beetroot-releases), Apache 2.0',
          },
        ],
        note: '웹사이트는 최소 사양을 밝히지 않습니다. 인식되지 않은 게시자에 대해 SmartScreen 경고가 뜰 수 있습니다.',
      },
      features: {
        id: 'key-features',
        title: '프로젝트가 밝힌 기능',
        content: [
          '**아래는 프로젝트의 설명이며 여기에서 시험하지 않았습니다.**',
        ],
        items: [
          '**기록과 검색:** 텍스트, 메모, 창 제목을 오타에 강하게 검색하며 정규식을 지원합니다.',
          '**태그와 별표:** 표시한 항목은 자동 정리에서 지워지지 않습니다.',
          '**오프라인 도구:** 줄 정렬, 중복 제거 같은 텍스트 변환.',
          '**OCR:** Windows OCR로 이미지 속 글자를 읽습니다.',
          '**AI 변환:** 클라우드 키나 로컬 모델로 번역, 요약, 직접 만든 지시 실행.',
          '**언어와 테마:** 26개 화면 언어와 9개 테마.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**[개인정보 처리방침](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md)에 따르면 사용 분석, 충돌 보고, 동기화가 없습니다.** 기록은 로컬 데이터베이스에 남으며 기본 500개와 표시한 항목입니다.',
          '클라우드 변환은 항목 하나의 전체 텍스트나 이미지를 선택한 업체에 보냅니다. 단독 설치판은 끄지 않으면 시작할 때 GitHub에서 업데이트를 확인하며, WebView2 구성 요소는 Microsoft의 진단 설정을 따릅니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 프로젝트의 진술입니다. PromptQuorum은 코드를 감사하거나 통신을 확인하지 않았습니다.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '한계와 확인하지 않은 사항',
        items: [
          '**암호화.** 데이터베이스가 암호화되지 않아 비밀번호 보관함이 아닙니다.',
          '**비밀번호 감지.** 시험하지 않았으며 민감한 내용을 놓칠 수 있다고 합니다.',
          '**원격 모델 서버.** 다른 컴퓨터의 서버는 지원하지 않습니다.',
          '**다른 운영체제.** macOS와 Linux 버전이 없습니다.',
          '**AI 결과 품질.** 시험하지 않았으며 연결한 모델에 달려 있습니다.',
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
            '앱': '[Enconvo](/ko/power-local-llm/enconvo-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '부분 유료 / 독점',
            '주요 차이': '로컬·클라우드 모델을 쓰는 더 넓은 데스크톱 비서',
          },
          {
            '앱': '[Kerlig](/ko/power-local-llm/kerlig-review)',
            '플랫폼': 'Mac',
            '가격 / 라이선스': '유료 / 독점',
            '주요 차이': 'Mac 전용 글쓰기·대화 도움',
          },
          {
            '앱': '[ThunderAI](/ko/power-local-llm/thunderai-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / GPL-3.0',
            '주요 차이': '메일 앱 Thunderbird 안의 AI 작업',
          },
        ],
        note: '당사 리뷰를 바탕으로 하며 나란히 비교하지는 않았습니다. 어느 리뷰에도 이와 비슷한 검색 가능한 클립보드 기록은 나오지 않습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Beetroot은 무료입니까?',
            a: '네. 프로젝트에 따르면 광고, 체험 기간, 유료 등급이 없으며 연결한 클라우드 업체의 요금은 별도입니다.',
          },
          {
            q: '오프라인에서 작동합니까?',
            a: '프로젝트에 따르면 기록, 검색, 태그는 가능하며 로컬 서버의 내려받은 모델도 가능합니다.',
          },
          {
            q: '데이터는 어떻게 지웁니까?',
            a: '앱을 종료하고 삭제한 뒤 데이터 폴더를 지웁니다. 키와 설정은 Windows에 남을 수 있어 따로 지워야 합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: '검색 가능한 기록을 원하고 AI 작업에 Ollama나 LM Studio를 돌릴 수 있는 Windows 사용자에게 맞습니다. 기록이 암호화되지 않으므로 비밀을 복사하기 전에 감시를 멈추거나 앱을 제외하십시오. Mac이나 Linux용은 아닙니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Beetroot 웹사이트](https://max.nardit.com/beetroot), 2026년 12월 25일 확인.',
          '[README](https://github.com/mnardit/beetroot-releases#readme), [개인정보 처리방침](https://github.com/mnardit/beetroot-releases/blob/main/PRIVACY.md), [AI 설정 안내](https://github.com/mnardit/beetroot-releases/blob/main/docs/public/AI_SETUP.md).',
          '[릴리스 1.6.8](https://github.com/mnardit/beetroot-releases/releases/tag/v1.6.8)과 [열린 이슈](https://github.com/mnardit/beetroot-releases/issues).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Enconvo](/ko/power-local-llm/enconvo-review) — 여러 운영체제용 데스크톱 비서.',
          '[Kerlig](/ko/power-local-llm/kerlig-review) — Mac 글쓰기 도움.',
          '[ThunderAI](/ko/power-local-llm/thunderai-review) — Thunderbird의 AI 작업.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 다른 로컬 AI 도구.',
        ],
      },
    },
  },
}
