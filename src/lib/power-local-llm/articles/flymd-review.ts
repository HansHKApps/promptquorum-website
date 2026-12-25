// FlyMD Review: The Built-In Free AI Is Not Local AI
// Slug: flymd-review
// Companion to: qownnotes-review, notegen-review, tolaria-review, silverbullet-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/flyhunterl/flymd (README, LICENSE, releases v1.4.5, commits,
// plugin source for ai-assistant, flymd-RAG, pdf2doc, ai-novel, mineru, src/extensions, src/core), flymd.llingfei.com (home, docs, donate).
// No privacy policy or impressum found (404), so no HQ country. PDF page prices are vendor-billed CNY amounts (no storefront prices).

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
    theme: 'Productivity & Knowledge Tools',
    originalSource: 'https://github.com/flyhunterl/flymd',
    nugget: {
      angle: 'the built-in free AI is not local',
      fact: 'The AI Assistant defaults to a free mode that sends requests to a proxy on flymd.llingfei.com; the site says SiliconFlow provides the free service.',
      sourceUrl: 'https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-assistant/main.js',
      readDate: '2026-12-25',
    },
    title: 'FlyMD Review: The Built-In Free AI Is Not Local AI',
    seoTitle: 'FlyMD Review: The Built-In Free AI Is Not Local AI',
    intro: 'FlyMD is a Markdown editor published on GitHub by [flyhunterl](https://github.com/flyhunterl/flymd). Its files stay on your device, but its ready-to-use AI assistant is an online service. This review is based on the official site, the README and the source code, read on 25 December 2026; PromptQuorum has not installed or tested FlyMD.',
    metaDescription: 'FlyMD review: an open-source Markdown editor whose free AI goes through the maker’s server. Local model support, downloads, paid add-ons and caveats.',
    twitterDescription: 'FlyMD is a local-first Markdown editor, but its free AI mode is a cloud service. What the source code shows, and what it does not.',
    audience: 'People who want a Markdown editor with AI features and need to know which parts run on their own computer and which send text to a server.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'FlyMD review',
    targetKeywords: [
      'flymd review',
      'flymd markdown editor',
      'flymd ai assistant',
      'flymd ollama',
      'flymd privacy',
      'markdown editor with ai',
      'flymd download',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**FlyMD is a GPL-3.0 Markdown editor for Windows, macOS, Linux and Android that keeps documents as files on your device.** **Its built-in free AI is not local AI: the source code sends those requests to a server run by the project.**',
    quickAnswerTop: {
      en: {
        question: 'Can you use FlyMD without sending text to a server?',
        answer: 'Yes for writing and editing, according to the README, which describes the editor as local-first. The AI features are different: they call an online service unless you set another endpoint.',
        bullets: [
          'Editing works without any AI feature.',
          'The AI features come as extensions that you can remove.',
          'Semantic search over your notes is off until you turn it on.',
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
        label: 'Before You Install FlyMD',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is FlyMD?',
        anchor: 'what-is-flymd',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Where Your Text Goes',
        anchor: 'ai-data-flow',
      },
      {
        label: 'Price and License',
        anchor: 'price-and-license',
      },
      {
        label: 'What We Could Not Verify',
        anchor: 'what-we-could-not-verify',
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
            text: 'FlyMD is an open-source Markdown editor whose optional AI features mostly rely on online services.',
          },
          {
            type: 'plain-terms',
            text: 'Your notes are ordinary files on your computer; asking the built-in AI about them sends the text out.',
          },
        ],
        items: [
          'Maintenance: version 1.4.5 is dated 30 November 2026 and the last commit 4 December 2026, so no stale-project warning applies.',
          'Local models: we found no mention of Ollama or LM Studio in the README or the code we searched.',
          'Note search: semantic search needs an embedding service, and the free chat mode cannot supply it.',
          'Extras: high-precision PDF parsing and the AI novel engine are metered services you pay for separately.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or inspected the network traffic of FlyMD. Statements about its behaviour come from reading the README, website and source code on 25 December 2026.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install FlyMD',
        content: '**Check the AI settings before you paste anything private into FlyMD.**',
        items: [
          'First launch: the [source code](https://github.com/flyhunterl/flymd/blob/main/src/extensions/coreExtensions.ts) installs the AI assistant extension from GitHub after start-up, as the README also says, unless you removed it.',
          'Known limit: the [README](https://github.com/flyhunterl/flymd/blob/main/README.en.md) says the macOS build is not notarised by Apple, so macOS may report it as damaged.',
          'Network: the README lists "zero background network"; the source code we read also fetches an [announcements file](https://github.com/flyhunterl/flymd/blob/main/src/core/onlineAnnouncements.ts) from the project site and checks GitHub for updates after start-up; the update check can be switched off.',
          'Alternatives: [NoteGen](/power-local-llm/notegen-review) documents Ollama and LM Studio; [QOwnNotes](/power-local-llm/qownnotes-review) offers opt-in AI including local models.',
          'What this page adds: the route your text takes in each AI mode, and which extensions cost money.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested FlyMD.',
      },
      overview: {
        id: 'what-is-flymd',
        title: 'What Is FlyMD?',
        content: [
          '**FlyMD, or 飞速MarkDown in Chinese, is a Markdown editor built with Tauri.** It has a source view and a rendered editing view, tabs, an outline, full-text search and export to PDF and DOCX.',
          'More functions come as extensions from a built-in market, among them WebDAV sync, Git history, backlinks, a graph view and publishing to Typecho, WordPress or Halo. The [README](https://github.com/flyhunterl/flymd/blob/main/README.en.md) says portable mode keeps settings in the app folder.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The downloads are free on the GitHub release page.**',
        ],
        columns: [
          'Platform',
          'Download',
        ],
        rows: [
          {
            Platform: 'Windows',
            Download: '[Installer or portable ZIP](https://github.com/flyhunterl/flymd/releases/latest), also `winget install flyhunterl.FlyMD`',
          },
          {
            Platform: 'macOS',
            Download: '[Universal DMG](https://github.com/flyhunterl/flymd/releases/latest), Intel and Apple Silicon',
          },
          {
            Platform: 'Linux',
            Download: '[AppImage or DEB](https://github.com/flyhunterl/flymd/releases/latest); AUR package `flymd`',
          },
          {
            Platform: 'Android (beta)',
            Download: '[APK releases](https://github.com/flyhunterl/flymd/releases?q=android&expanded=true)',
          },
          {
            Platform: 'Website',
            Download: '[flymd.llingfei.com](https://flymd.llingfei.com/)',
          },
          {
            Platform: 'Source code',
            Download: '[GitHub](https://github.com/flyhunterl/flymd)',
          },
          {
            Platform: 'Privacy policy',
            Download: 'No privacy page found on the website',
          },
        ],
        note: 'Current desktop version: 1.4.5, released 30 November 2026. The AppImage file was replaced on 4 December, the day of a commit that fixes a Linux X11 start-up crash. The newest Android beta we found, 0.1.6, dates from January 2026. The interface offers Chinese and English.',
      },
      aiData: {
        id: 'ai-data-flow',
        title: 'Where Your Text Goes',
        content: [
          '**The [AI assistant code](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-assistant/main.js) starts in "free" mode.** In that mode requests go to a proxy at flymd.llingfei.com, and the [home page](https://flymd.llingfei.com/) says SiliconFlow provides the free service. What the proxy stores is not documented anywhere we looked.',
          'A custom mode accepts an OpenAI-compatible base URL, an API key and a model name. The code stops if the key field is empty. A server on your own computer may work this way, but the project does not document it and we did not test it.',
          'The [semantic search extension](https://github.com/flyhunterl/flymd/blob/main/public/plugins/flymd-RAG/main.js) is off by default. It takes its embeddings from your custom provider, a separate endpoint where the key may be left empty, or a proxy on the project site; it does not work with the assistant\'s free mode. The index is written inside your note library.',
          '[Voice transcription](https://github.com/flyhunterl/flymd/blob/main/src/extensions/speechTranscribe.ts) in the app also defaults to a proxy on the project site. The optional [MinerU extension](https://github.com/flyhunterl/flymd/blob/main/public/plugins/mineru/main.js) sends documents to mineru.net.',
        ],
      },
      costs: {
        id: 'price-and-license',
        title: 'Price and License',
        content: [
          '**The editor costs nothing; some extensions sell usage.**',
        ],
        columns: [
          'Item',
          'Cost',
        ],
        rows: [
          {
            Item: 'Editor',
            Cost: 'Free, GPL-3.0',
          },
          {
            Item: 'Free AI mode',
            Cost: 'No charge, with rate limits',
          },
          {
            Item: 'High-precision PDF parsing',
            Cost: '3 CNY per 100 pages, 5 per 200, 12 per 500',
          },
          {
            Item: 'AI novel engine',
            Cost: 'Usage balance bought as card codes',
          },
        ],
        note: 'Page prices are from the [extension source](https://github.com/flyhunterl/flymd/blob/main/public/plugins/pdf2doc/main.js) and are paid by Alipay QR code. The [novel engine](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-novel/main.js) runs on a project server. The [LICENSE](https://github.com/flyhunterl/flymd/blob/main/LICENSE) is GPL-3.0 and the README says commercial use is allowed; the website\'s [donation page](https://flymd.llingfei.com/donate.html) instead speaks of free use for non-profit purposes. Ask the maintainer if that matters to you.',
      },
      limits: {
        id: 'what-we-could-not-verify',
        title: 'What We Could Not Verify',
        items: [
          '**Data handling.** No privacy policy, retention period or company details were found for the project server.',
          '**Local models.** Whether a local model server works in custom mode is untested here.',
          '**Performance.** The README gives start-up time and memory figures; we measured none.',
          '**Code signing on Windows.** We found no statement about it.',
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
            App: '[QOwnNotes](/power-local-llm/qownnotes-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / GPL-2.0',
            'Key difference': 'Plain-text notes with Nextcloud sync and opt-in AI',
          },
          {
            App: '[NoteGen](/power-local-llm/notegen-review)',
            Platforms: 'Mac, Windows, Linux, iOS, Android',
            'Price / license': 'Free / GPL-3.0',
            'Key difference': 'You configure the AI provider, including local ones',
          },
          {
            App: '[Tolaria](/power-local-llm/tolaria-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Git-backed note vault that connects AI agents or models',
          },
          {
            App: '[SilverBullet](/power-local-llm/silverbullet-review)',
            Platforms: 'Mac, Windows, Linux, self-hosted',
            'Price / license': 'Freemium / MIT server',
            'Key difference': 'Optional local semantic search; scriptable',
          },
        ],
        note: 'Compare each app’s current terms on its own page; none was tested against FlyMD.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is FlyMD open source?',
            a: 'Yes. The repository carries a GPL-3.0 notice, and third-party components are listed with their own licences in the repository.',
          },
          {
            q: 'Can I stop the AI assistant from being installed?',
            a: 'The README says that once you uninstall it, FlyMD does not install it again automatically.',
          },
          {
            q: 'Does FlyMD run on an iPhone or iPad?',
            a: 'We found no iOS build in the releases or on the website.',
          },
          {
            q: 'Where do I report problems?',
            a: 'Through [GitHub issues](https://github.com/flyhunterl/flymd/issues); the README also lists a Telegram group and a QQ group.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'FlyMD suits people who want a small, open-source Markdown editor with many extensions and who treat its AI as an online service. It is a weaker choice if AI must run on your own computer: the free mode goes through the project’s server, and local model use is not documented. Before using AI on private notes, uninstall the assistant or point it at a service you trust.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[flyhunterl/flymd README](https://github.com/flyhunterl/flymd/blob/main/README.en.md), releases and commits, read 25 December 2026.',
          '[FlyMD website](https://flymd.llingfei.com/) with documentation and donation pages, read 25 December 2026.',
          '[AI assistant source](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-assistant/main.js) and [semantic search source](https://github.com/flyhunterl/flymd/blob/main/public/plugins/flymd-RAG/main.js), read 25 December 2026.',
          '[PDF extension source](https://github.com/flyhunterl/flymd/blob/main/public/plugins/pdf2doc/main.js) and [LICENSE](https://github.com/flyhunterl/flymd/blob/main/LICENSE), read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[NoteGen Review](/power-local-llm/notegen-review) — Markdown notes with a provider you choose.',
          '[QOwnNotes Review](/power-local-llm/qownnotes-review) — plain-text notes with opt-in AI.',
          '[Tolaria Review](/power-local-llm/tolaria-review) — a Git-backed Markdown vault.',
          '[SilverBullet Review](/power-local-llm/silverbullet-review) — a scriptable Markdown knowledge base.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'FlyMD Review: The Built-In Free AI Is Not Local AI',
      description: 'FlyMD review: an open-source Markdown editor whose free AI goes through the maker’s server. Local model support, downloads, paid add-ons and caveats.',
      url: 'https://www.promptquorum.com/power-local-llm/flymd-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: {
        '@type': 'Audience',
        audienceType: 'People choosing a Markdown editor with AI features',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'FlyMD',
        },
        {
          '@type': 'Thing',
          name: 'Markdown editor',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/flymd-review',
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
          name: 'FlyMD Review',
          item: 'https://www.promptquorum.com/power-local-llm/flymd-review',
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
    title: 'FlyMD im Test: Die kostenlose KI läuft nicht lokal',
    seoTitle: 'FlyMD im Test: Die kostenlose KI läuft nicht lokal',
    intro: 'FlyMD ist ein Markdown-Editor, den [flyhunterl](https://github.com/flyhunterl/flymd) auf GitHub veröffentlicht. Ihre Dateien bleiben auf Ihrem Gerät, der sofort nutzbare KI-Assistent ist jedoch ein Onlinedienst. Diese Rezension stützt sich auf die offizielle Website, das README und den Quellcode, gelesen am 25. Dezember 2026; PromptQuorum hat FlyMD weder installiert noch getestet.',
    metaDescription: 'FlyMD im Check: quelloffener Markdown-Editor, dessen Gratis-KI über den Server des Projekts läuft. Lokale Modelle, Downloads, Kosten und Vorbehalte.',
    twitterDescription: 'FlyMD ist ein Markdown-Editor mit lokalen Dateien, doch der kostenlose KI-Modus ist ein Cloud-Dienst. Was der Quellcode zeigt und was offenbleibt.',
    audience: 'Alle, die einen Markdown-Editor mit KI-Funktionen suchen und wissen müssen, was auf dem eigenen Rechner läuft und was Text an einen Server sendet.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'FlyMD Test',
    targetKeywords: [
      'flymd test',
      'flymd markdown editor',
      'flymd ki assistent',
      'flymd ollama',
      'flymd datenschutz',
      'markdown editor mit ki',
      'flymd download',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**FlyMD ist ein Markdown-Editor unter GPL-3.0 für Windows, macOS, Linux und Android, der Dokumente als Dateien auf Ihrem Gerät speichert.** **Die eingebaute Gratis-KI ist keine lokale KI: Laut Quellcode gehen diese Anfragen an einen Server des Projekts.**',
    quickAnswerTop: {
      de: {
        question: 'Lässt sich FlyMD nutzen, ohne Text an einen Server zu senden?',
        answer: 'Beim Schreiben und Bearbeiten ja: Das README beschreibt den Editor als lokal ausgerichtet. Bei den KI-Funktionen ist es anders, sie rufen einen Onlinedienst auf, solange Sie keinen anderen Endpunkt einstellen.',
        bullets: [
          'Das Bearbeiten funktioniert ganz ohne KI-Funktion.',
          'Die KI-Funktionen sind Erweiterungen, die Sie entfernen können.',
          'Die semantische Suche in Ihren Notizen ist aus, bis Sie sie einschalten.',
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
        label: 'Vor der Installation von FlyMD',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist FlyMD?',
        anchor: 'what-is-flymd',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Wohin Ihr Text geht',
        anchor: 'ai-data-flow',
      },
      {
        label: 'Preis und Lizenz',
        anchor: 'price-and-license',
      },
      {
        label: 'Was wir nicht überprüfen konnten',
        anchor: 'what-we-could-not-verify',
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
            text: 'FlyMD ist ein quelloffener Markdown-Editor, dessen optionale KI-Funktionen überwiegend auf Onlinedienste angewiesen sind.',
          },
          {
            type: 'plain-terms',
            text: 'Ihre Notizen sind normale Dateien auf dem Rechner; wenn Sie die eingebaute KI dazu befragen, verlässt der Text das Gerät.',
          },
        ],
        items: [
          'Pflege: Version 1.4.5 ist vom 30. November 2026, der letzte Commit vom 4. Dezember 2026; eine Warnung vor einem veralteten Projekt ist daher nicht nötig.',
          'Lokale Modelle: Im README und im durchsuchten Code haben wir weder Ollama noch LM Studio erwähnt gefunden.',
          'Notizsuche: Die semantische Suche braucht einen Embedding-Dienst, den der kostenlose Chatmodus nicht liefert.',
          'Extras: Die hochpräzise PDF-Erkennung und die KI-Romanwerkstatt sind gesondert zu bezahlende Kontingentdienste.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat FlyMD weder installiert noch ausgeführt und den Netzwerkverkehr nicht untersucht. Aussagen zum Verhalten stammen aus README, Website und Quellcode, gelesen am 25. Dezember 2026.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von FlyMD',
        content: '**Prüfen Sie die KI-Einstellungen, bevor Sie Vertrauliches in FlyMD einfügen.**',
        items: [
          'Erster Start: Laut [Quellcode](https://github.com/flyhunterl/flymd/blob/main/src/extensions/coreExtensions.ts) und auch laut README wird die Erweiterung „KI-Assistent“ von GitHub installiert, sofern Sie sie nicht entfernt haben.',
          'Bekannte Grenze: Laut [README](https://github.com/flyhunterl/flymd/blob/main/README.en.md) ist der macOS-Build nicht von Apple notariell beglaubigt; macOS kann ihn daher als beschädigt melden.',
          'Netzwerk: Das README nennt „keine Netzwerkzugriffe im Hintergrund“; der gelesene Code lädt außerdem nach dem Start eine [Ankündigungsdatei](https://github.com/flyhunterl/flymd/blob/main/src/core/onlineAnnouncements.ts) von der Projektseite und sucht bei GitHub nach Updates; die Updatesuche lässt sich abschalten.',
          'Alternativen: [NoteGen](/de/power-local-llm/notegen-review) dokumentiert Ollama und LM Studio; [QOwnNotes](/de/power-local-llm/qownnotes-review) bietet zuschaltbare KI, auch mit lokalen Modellen.',
          'Was diese Seite ergänzt: den Weg Ihres Textes in jedem KI-Modus und welche Erweiterungen Geld kosten.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat FlyMD nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-flymd',
        title: 'Was ist FlyMD?',
        content: [
          '**FlyMD, auf Chinesisch 飞速MarkDown, ist ein mit Tauri gebauter Markdown-Editor.** Er bietet Quelltext- und formatierte Bearbeitungsansicht, Tabs, Gliederung, Volltextsuche sowie Export als PDF und DOCX.',
          'Weitere Funktionen kommen als Erweiterungen aus einem eingebauten Marktplatz, darunter WebDAV-Synchronisation, Git-Verlauf, Backlinks, Graphansicht und das Veröffentlichen nach Typecho, WordPress oder Halo. Laut [README](https://github.com/flyhunterl/flymd/blob/main/README.en.md) speichert der portable Modus die Einstellungen im Programmordner.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Die Downloads stehen kostenlos auf der Release-Seite bei GitHub.**',
        ],
        columns: [
          'Plattform',
          'Download',
        ],
        rows: [
          {
            Plattform: 'Windows',
            Download: '[Installer oder portables ZIP](https://github.com/flyhunterl/flymd/releases/latest), auch `winget install flyhunterl.FlyMD`',
          },
          {
            Plattform: 'macOS',
            Download: '[Universal-DMG](https://github.com/flyhunterl/flymd/releases/latest), Intel und Apple Silicon',
          },
          {
            Plattform: 'Linux',
            Download: '[AppImage oder DEB](https://github.com/flyhunterl/flymd/releases/latest); AUR-Paket `flymd`',
          },
          {
            Plattform: 'Android (Beta)',
            Download: '[APK-Releases](https://github.com/flyhunterl/flymd/releases?q=android&expanded=true)',
          },
          {
            Plattform: 'Website',
            Download: '[flymd.llingfei.com](https://flymd.llingfei.com/)',
          },
          {
            Plattform: 'Quellcode',
            Download: '[GitHub](https://github.com/flyhunterl/flymd)',
          },
          {
            Plattform: 'Datenschutzerklärung',
            Download: 'Auf der Website keine Datenschutzseite gefunden',
          },
        ],
        note: 'Aktuelle Desktop-Version: 1.4.5, veröffentlicht am 30. November 2026. Die AppImage-Datei wurde am 4. Dezember ersetzt, am Tag eines Commits, der einen Startabsturz unter Linux mit X11 behebt. Die neueste gefundene Android-Beta, 0.1.6, stammt vom Januar 2026. Die Oberfläche gibt es auf Chinesisch und Englisch.',
      },
      aiData: {
        id: 'ai-data-flow',
        title: 'Wohin Ihr Text geht',
        content: [
          '**Der [Code des KI-Assistenten](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-assistant/main.js) startet im Modus „kostenlos“.** Dann gehen Anfragen an einen Proxy auf flymd.llingfei.com; laut [Startseite](https://flymd.llingfei.com/) stellt SiliconFlow den kostenlosen Dienst bereit. Was der Proxy speichert, ist nirgends dokumentiert, wo wir gesucht haben.',
          'Ein eigener Modus nimmt eine OpenAI-kompatible Basis-URL, einen API-Schlüssel und einen Modellnamen an. Bei leerem Schlüsselfeld bricht der Code ab. Ein Server auf Ihrem eigenen Rechner könnte so funktionieren, das Projekt dokumentiert dies aber nicht, und wir haben es nicht getestet.',
          'Die [Erweiterung für semantische Suche](https://github.com/flyhunterl/flymd/blob/main/public/plugins/flymd-RAG/main.js) ist standardmäßig aus. Ihre Embeddings holt sie von Ihrem eigenen Anbieter, von einem separaten Endpunkt, bei dem der Schlüssel leer bleiben darf, oder von einem Proxy der Projektseite; mit dem Gratis-Modus des Assistenten funktioniert sie nicht. Der Index liegt in Ihrer Notizbibliothek.',
          'Auch die [Sprachtranskription](https://github.com/flyhunterl/flymd/blob/main/src/extensions/speechTranscribe.ts) der App nutzt standardmäßig einen Proxy der Projektseite. Die optionale [MinerU-Erweiterung](https://github.com/flyhunterl/flymd/blob/main/public/plugins/mineru/main.js) sendet Dokumente an mineru.net.',
        ],
      },
      costs: {
        id: 'price-and-license',
        title: 'Preis und Lizenz',
        content: [
          '**Der Editor kostet nichts; manche Erweiterungen verkaufen Kontingente.**',
        ],
        columns: [
          'Posten',
          'Kosten',
        ],
        rows: [
          {
            Posten: 'Editor',
            Kosten: 'Kostenlos, GPL-3.0',
          },
          {
            Posten: 'Gratis-KI-Modus',
            Kosten: 'Kostenlos, mit Ratenbegrenzung',
          },
          {
            Posten: 'Hochpräzise PDF-Erkennung',
            Kosten: '3 CNY je 100 Seiten, 5 je 200, 12 je 500',
          },
          {
            Posten: 'KI-Romanwerkstatt',
            Kosten: 'Guthaben per Kartencode',
          },
        ],
        note: 'Die Seitenpreise stehen im [Quellcode der Erweiterung](https://github.com/flyhunterl/flymd/blob/main/public/plugins/pdf2doc/main.js) und werden per Alipay-QR-Code bezahlt. Die [Romanwerkstatt](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-novel/main.js) läuft auf einem Server des Projekts. Die [LICENSE](https://github.com/flyhunterl/flymd/blob/main/LICENSE) ist GPL-3.0, und laut README ist kommerzielle Nutzung erlaubt; die [Spendenseite](https://flymd.llingfei.com/donate.html) der Website spricht dagegen von kostenloser Nutzung für nicht gewinnorientierte Zwecke. Fragen Sie den Betreuer, falls das für Sie zählt.',
      },
      limits: {
        id: 'what-we-could-not-verify',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Umgang mit Daten.** Zum Projektserver fanden wir weder Datenschutzerklärung noch Speicherfrist oder Firmenangaben.',
          '**Lokale Modelle.** Ob ein lokaler Modellserver im eigenen Modus funktioniert, ist hier ungetestet.',
          '**Leistung.** Das README nennt Startzeit und Speicherbedarf; wir haben nichts gemessen.',
          '**Code-Signatur unter Windows.** Dazu fanden wir keine Angabe.',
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
            App: '[QOwnNotes](/de/power-local-llm/qownnotes-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / GPL-2.0',
            'Wichtigster Unterschied': 'Reine Textnotizen, Nextcloud-Sync, KI zuschaltbar',
          },
          {
            App: '[NoteGen](/de/power-local-llm/notegen-review)',
            Plattformen: 'Mac, Windows, Linux, iOS, Android',
            'Preis / Lizenz': 'Kostenlos / GPL-3.0',
            'Wichtigster Unterschied': 'KI-Anbieter frei wählbar, auch lokal',
          },
          {
            App: '[Tolaria](/de/power-local-llm/tolaria-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / AGPL-3.0',
            'Wichtigster Unterschied': 'Git-gestützter Notizordner mit KI-Agenten oder Modellen',
          },
          {
            App: '[SilverBullet](/de/power-local-llm/silverbullet-review)',
            Plattformen: 'Mac, Windows, Linux, selbst gehostet',
            'Preis / Lizenz': 'Freemium / Server MIT',
            'Wichtigster Unterschied': 'Optionale lokale semantische Suche; skriptfähig',
          },
        ],
        note: 'Prüfen Sie die aktuellen Bedingungen jeder App auf deren eigener Seite; keine wurde gegen FlyMD getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist FlyMD quelloffen?',
            a: 'Ja. Das Repository trägt einen GPL-3.0-Vermerk, und fremde Bestandteile sind dort mit ihren eigenen Lizenzen aufgeführt.',
          },
          {
            q: 'Kann ich verhindern, dass der KI-Assistent installiert wird?',
            a: 'Laut README installiert FlyMD ihn nach einer Deinstallation nicht wieder automatisch.',
          },
          {
            q: 'Läuft FlyMD auf iPhone oder iPad?',
            a: 'In den Releases und auf der Website fanden wir keinen iOS-Build.',
          },
          {
            q: 'Wo melde ich Probleme?',
            a: 'Über die [GitHub-Issues](https://github.com/flyhunterl/flymd/issues); das README nennt außerdem eine Telegram- und eine QQ-Gruppe.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'FlyMD passt zu Menschen, die einen kleinen, quelloffenen Markdown-Editor mit vielen Erweiterungen wollen und seine KI als Onlinedienst verstehen. Weniger geeignet ist er, wenn die KI auf dem eigenen Rechner laufen muss: Der Gratis-Modus läuft über den Server des Projekts, und lokale Modelle sind nicht dokumentiert. Bevor Sie KI auf private Notizen anwenden, deinstallieren Sie den Assistenten oder verbinden Sie ihn mit einem Dienst, dem Sie vertrauen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[README von flyhunterl/flymd](https://github.com/flyhunterl/flymd/blob/main/README.en.md), Releases und Commits, gelesen am 25. Dezember 2026.',
          '[Website von FlyMD](https://flymd.llingfei.com/) mit Dokumentation und Spendenseite, gelesen am 25. Dezember 2026.',
          '[Quellcode des KI-Assistenten](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-assistant/main.js) und [der semantischen Suche](https://github.com/flyhunterl/flymd/blob/main/public/plugins/flymd-RAG/main.js), gelesen am 25. Dezember 2026.',
          '[Quellcode der PDF-Erweiterung](https://github.com/flyhunterl/flymd/blob/main/public/plugins/pdf2doc/main.js) und [LICENSE](https://github.com/flyhunterl/flymd/blob/main/LICENSE), gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[NoteGen-Test](/de/power-local-llm/notegen-review) — Markdown-Notizen mit frei gewähltem Anbieter.',
          '[QOwnNotes-Test](/de/power-local-llm/qownnotes-review) — Textnotizen mit zuschaltbarer KI.',
          '[Tolaria-Test](/de/power-local-llm/tolaria-review) — ein Git-gestützter Markdown-Ordner.',
          '[SilverBullet-Test](/de/power-local-llm/silverbullet-review) — eine skriptfähige Markdown-Wissensbasis.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'FlyMD: su IA gratuita integrada no es una IA local',
    seoTitle: 'FlyMD: su IA gratuita integrada no es una IA local',
    intro: 'FlyMD es un editor de Markdown que [flyhunterl](https://github.com/flyhunterl/flymd) publica en GitHub. Tus archivos se quedan en tu equipo, pero el asistente de IA listo para usar es un servicio en línea. Esta reseña se basa en la web oficial, el README y el código fuente, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado FlyMD.',
    metaDescription: 'Reseña de FlyMD: editor Markdown de código abierto cuya IA gratuita pasa por el servidor del proyecto. Modelos locales, descargas, pagos y reservas.',
    twitterDescription: 'FlyMD guarda tus archivos en local, pero su modo de IA gratuito es un servicio en la nube. Qué muestra el código y qué queda sin aclarar.',
    audience: 'Quien busca un editor de Markdown con funciones de IA y necesita saber qué se ejecuta en su equipo y qué envía texto a un servidor.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de FlyMD',
    targetKeywords: [
      'reseña flymd',
      'flymd editor markdown',
      'flymd asistente ia',
      'flymd ollama',
      'flymd privacidad',
      'editor markdown con ia',
      'descargar flymd',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**FlyMD es un editor de Markdown con licencia GPL-3.0 para Windows, macOS, Linux y Android que guarda los documentos como archivos en tu equipo.** **Su IA gratuita integrada no es IA local: el código fuente envía esas peticiones a un servidor del proyecto.**',
    quickAnswerTop: {
      es: {
        question: '¿Puedes usar FlyMD sin enviar texto a un servidor?',
        answer: 'Para escribir y editar, sí: el README describe el editor como orientado a lo local. Las funciones de IA son distintas: llaman a un servicio en línea salvo que configures otro punto de acceso.',
        bullets: [
          'La edición funciona sin ninguna función de IA.',
          'Las funciones de IA son extensiones que puedes quitar.',
          'La búsqueda semántica en tus notas está desactivada hasta que la actives.',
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
        label: 'Antes de instalar FlyMD',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es FlyMD?',
        anchor: 'what-is-flymd',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Adónde va tu texto',
        anchor: 'ai-data-flow',
      },
      {
        label: 'Precio y licencia',
        anchor: 'price-and-license',
      },
      {
        label: 'Lo que no pudimos verificar',
        anchor: 'what-we-could-not-verify',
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
            text: 'FlyMD es un editor de Markdown de código abierto cuyas funciones de IA opcionales dependen en su mayoría de servicios en línea.',
          },
          {
            type: 'plain-terms',
            text: 'Tus notas son archivos normales en tu equipo; si preguntas a la IA integrada por ellas, el texto sale fuera.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.4.5 es del 30 de noviembre de 2026 y el último commit del 4 de diciembre de 2026, así que no corresponde aviso de proyecto abandonado.',
          'Modelos locales: no encontramos ninguna mención de Ollama ni LM Studio en el README ni en el código revisado.',
          'Búsqueda en notas: la búsqueda semántica necesita un servicio de embeddings, que el modo de chat gratuito no proporciona.',
          'Extras: el análisis de PDF de alta precisión y el motor de novelas con IA son servicios medidos que se pagan aparte.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado ni ejecutado FlyMD ni ha inspeccionado su tráfico de red. Lo que se dice sobre su comportamiento procede del README, la web y el código, consultados el 25 de diciembre de 2026.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar FlyMD',
        content: '**Revisa los ajustes de IA antes de pegar algo privado en FlyMD.**',
        items: [
          'Primer arranque: según el [código fuente](https://github.com/flyhunterl/flymd/blob/main/src/extensions/coreExtensions.ts), y como también indica el README, la extensión del asistente de IA se instala desde GitHub salvo que la hayas quitado.',
          'Límite conocido: el [README](https://github.com/flyhunterl/flymd/blob/main/README.en.md) indica que la versión de macOS no está notarizada por Apple, así que macOS puede señalarla como dañada.',
          'Red: el README habla de «cero red en segundo plano»; el código revisado además descarga un [archivo de anuncios](https://github.com/flyhunterl/flymd/blob/main/src/core/onlineAnnouncements.ts) de la web del proyecto y busca actualizaciones en GitHub tras el arranque; la búsqueda se puede desactivar.',
          'Alternativas: [NoteGen](/es/power-local-llm/notegen-review) documenta Ollama y LM Studio; [QOwnNotes](/es/power-local-llm/qownnotes-review) ofrece IA opcional, también con modelos locales.',
          'Lo que añade esta página: el recorrido de tu texto en cada modo de IA y qué extensiones cuestan dinero.',
        ],
        note: 'Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado FlyMD.',
      },
      overview: {
        id: 'what-is-flymd',
        title: '¿Qué es FlyMD?',
        content: [
          '**FlyMD, en chino 飞速MarkDown, es un editor de Markdown creado con Tauri.** Tiene vista de código y de edición con formato, pestañas, esquema, búsqueda de texto completo y exportación a PDF y DOCX.',
          'Otras funciones llegan como extensiones de un mercado integrado, entre ellas sincronización WebDAV, historial de Git, enlaces inversos, vista de grafo y publicación en Typecho, WordPress o Halo. El [README](https://github.com/flyhunterl/flymd/blob/main/README.en.md) dice que el modo portátil guarda los ajustes en la carpeta del programa.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Las descargas son gratuitas en la página de versiones de GitHub.**',
        ],
        columns: [
          'Plataforma',
          'Descarga',
        ],
        rows: [
          {
            Plataforma: 'Windows',
            Descarga: '[Instalador o ZIP portátil](https://github.com/flyhunterl/flymd/releases/latest), también `winget install flyhunterl.FlyMD`',
          },
          {
            Plataforma: 'macOS',
            Descarga: '[DMG universal](https://github.com/flyhunterl/flymd/releases/latest), Intel y Apple Silicon',
          },
          {
            Plataforma: 'Linux',
            Descarga: '[AppImage o DEB](https://github.com/flyhunterl/flymd/releases/latest); paquete AUR `flymd`',
          },
          {
            Plataforma: 'Android (beta)',
            Descarga: '[Versiones APK](https://github.com/flyhunterl/flymd/releases?q=android&expanded=true)',
          },
          {
            Plataforma: 'Sitio web',
            Descarga: '[flymd.llingfei.com](https://flymd.llingfei.com/)',
          },
          {
            Plataforma: 'Código fuente',
            Descarga: '[GitHub](https://github.com/flyhunterl/flymd)',
          },
          {
            Plataforma: 'Política de privacidad',
            Descarga: 'No se encontró página de privacidad en la web',
          },
        ],
        note: 'Versión de escritorio actual: 1.4.5, publicada el 30 de noviembre de 2026. El archivo AppImage se sustituyó el 4 de diciembre, el día de un commit que corrige un cierre al arrancar en Linux con X11. La beta de Android más reciente que encontramos, 0.1.6, es de enero de 2026. La interfaz está en chino e inglés.',
      },
      aiData: {
        id: 'ai-data-flow',
        title: 'Adónde va tu texto',
        content: [
          '**El [código del asistente de IA](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-assistant/main.js) arranca en modo «gratuito».** En ese modo las peticiones van a un proxy en flymd.llingfei.com, y la [página principal](https://flymd.llingfei.com/) dice que SiliconFlow presta el servicio gratuito. Qué guarda el proxy no está documentado en ningún sitio que hayamos revisado.',
          'Un modo personalizado acepta una URL base compatible con OpenAI, una clave de API y un nombre de modelo. El código se detiene si la clave está vacía. Un servidor en tu propio equipo podría funcionar así, pero el proyecto no lo documenta y no lo hemos probado.',
          'La [extensión de búsqueda semántica](https://github.com/flyhunterl/flymd/blob/main/public/plugins/flymd-RAG/main.js) está desactivada por defecto. Obtiene los embeddings de tu proveedor personalizado, de un punto de acceso aparte donde la clave puede quedar vacía o de un proxy de la web del proyecto; no funciona con el modo gratuito del asistente. El índice se escribe dentro de tu biblioteca de notas.',
          'La [transcripción de voz](https://github.com/flyhunterl/flymd/blob/main/src/extensions/speechTranscribe.ts) de la aplicación también usa por defecto un proxy de la web del proyecto. La [extensión MinerU](https://github.com/flyhunterl/flymd/blob/main/public/plugins/mineru/main.js), opcional, envía documentos a mineru.net.',
        ],
      },
      costs: {
        id: 'price-and-license',
        title: 'Precio y licencia',
        content: [
          '**El editor no cuesta nada; algunas extensiones venden consumo.**',
        ],
        columns: [
          'Concepto',
          'Coste',
        ],
        rows: [
          {
            Concepto: 'Editor',
            Coste: 'Gratis, GPL-3.0',
          },
          {
            Concepto: 'Modo de IA gratuito',
            Coste: 'Sin coste, con límites de uso',
          },
          {
            Concepto: 'Análisis de PDF de alta precisión',
            Coste: '3 CNY por 100 páginas, 5 por 200, 12 por 500',
          },
          {
            Concepto: 'Motor de novelas con IA',
            Coste: 'Saldo comprado con códigos de tarjeta',
          },
        ],
        note: 'Los precios por página figuran en el [código de la extensión](https://github.com/flyhunterl/flymd/blob/main/public/plugins/pdf2doc/main.js) y se pagan con un código QR de Alipay. El [motor de novelas](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-novel/main.js) funciona en un servidor del proyecto. La [LICENSE](https://github.com/flyhunterl/flymd/blob/main/LICENSE) es GPL-3.0 y el README dice que se permite el uso comercial; la [página de donaciones](https://flymd.llingfei.com/donate.html) de la web habla en cambio de uso gratuito sin ánimo de lucro. Pregunta al responsable si eso te afecta.',
      },
      limits: {
        id: 'what-we-could-not-verify',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Tratamiento de datos.** No encontramos política de privacidad, plazo de conservación ni datos de empresa sobre el servidor del proyecto.',
          '**Modelos locales.** No hemos probado si un servidor de modelos local funciona en el modo personalizado.',
          '**Rendimiento.** El README da cifras de arranque y memoria; no hemos medido ninguna.',
          '**Firma de código en Windows.** No encontramos ninguna indicación.',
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
            'Aplicación': '[QOwnNotes](/es/power-local-llm/qownnotes-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / GPL-2.0',
            'Diferencia principal': 'Notas en texto plano, sync con Nextcloud, IA opcional',
          },
          {
            'Aplicación': '[NoteGen](/es/power-local-llm/notegen-review)',
            Plataformas: 'Mac, Windows, Linux, iOS, Android',
            'Precio / licencia': 'Gratis / GPL-3.0',
            'Diferencia principal': 'Tú configuras el proveedor de IA, también local',
          },
          {
            'Aplicación': '[Tolaria](/es/power-local-llm/tolaria-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia principal': 'Carpeta de notas con Git que conecta agentes o modelos',
          },
          {
            'Aplicación': '[SilverBullet](/es/power-local-llm/silverbullet-review)',
            Plataformas: 'Mac, Windows, Linux, autoalojado',
            'Precio / licencia': 'Freemium / servidor MIT',
            'Diferencia principal': 'Búsqueda semántica local opcional; programable',
          },
        ],
        note: 'Compara las condiciones actuales de cada aplicación en su propia página; ninguna se ha probado frente a FlyMD.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es FlyMD de código abierto?',
            a: 'Sí. El repositorio lleva un aviso GPL-3.0 y enumera los componentes de terceros con sus propias licencias.',
          },
          {
            q: '¿Puedo impedir que se instale el asistente de IA?',
            a: 'Según el README, una vez desinstalado, FlyMD no vuelve a instalarlo automáticamente.',
          },
          {
            q: '¿Funciona FlyMD en iPhone o iPad?',
            a: 'No encontramos ninguna versión para iOS en las publicaciones ni en la web.',
          },
          {
            q: '¿Dónde informo de problemas?',
            a: 'En las [incidencias de GitHub](https://github.com/flyhunterl/flymd/issues); el README también enumera un grupo de Telegram y otro de QQ.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'FlyMD encaja con quien quiere un editor de Markdown pequeño, de código abierto y con muchas extensiones, y entiende su IA como un servicio en línea. Es peor opción si la IA debe ejecutarse en tu equipo: el modo gratuito pasa por el servidor del proyecto y el uso de modelos locales no está documentado. Antes de usar IA con notas privadas, desinstala el asistente o conéctalo a un servicio de confianza.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[README de flyhunterl/flymd](https://github.com/flyhunterl/flymd/blob/main/README.en.md), versiones y commits, consultados el 25 de diciembre de 2026.',
          '[Web de FlyMD](https://flymd.llingfei.com/) con la documentación y la página de donaciones, consultada el 25 de diciembre de 2026.',
          '[Código del asistente de IA](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-assistant/main.js) y [de la búsqueda semántica](https://github.com/flyhunterl/flymd/blob/main/public/plugins/flymd-RAG/main.js), consultados el 25 de diciembre de 2026.',
          '[Código de la extensión de PDF](https://github.com/flyhunterl/flymd/blob/main/public/plugins/pdf2doc/main.js) y [LICENSE](https://github.com/flyhunterl/flymd/blob/main/LICENSE), consultados el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de NoteGen](/es/power-local-llm/notegen-review) — notas en Markdown con el proveedor que elijas.',
          '[Reseña de QOwnNotes](/es/power-local-llm/qownnotes-review) — notas en texto plano con IA opcional.',
          '[Reseña de Tolaria](/es/power-local-llm/tolaria-review) — carpeta Markdown respaldada con Git.',
          '[Reseña de SilverBullet](/es/power-local-llm/silverbullet-review) — base de conocimiento Markdown programable.',
          '[Directorio de software de LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'FlyMD : son IA gratuite intégrée n’est pas locale',
    seoTitle: 'FlyMD : son IA gratuite intégrée n’est pas locale',
    intro: 'FlyMD est un éditeur Markdown publié sur GitHub par [flyhunterl](https://github.com/flyhunterl/flymd). Vos fichiers restent sur votre appareil, mais l’assistant IA prêt à l’emploi est un service en ligne. Cet avis repose sur le site officiel, le README et le code source, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé FlyMD.',
    metaDescription: 'Avis FlyMD : éditeur Markdown open source dont l’IA gratuite passe par le serveur du projet. Modèles locaux, téléchargements, options payantes.',
    twitterDescription: 'FlyMD garde vos fichiers en local, mais son mode IA gratuit est un service cloud. Ce que montre le code source, et ce qui reste inconnu.',
    audience: 'Les personnes qui cherchent un éditeur Markdown avec des fonctions d’IA et veulent savoir ce qui tourne sur leur machine et ce qui part vers un serveur.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis FlyMD',
    targetKeywords: [
      'avis flymd',
      'flymd éditeur markdown',
      'flymd assistant ia',
      'flymd ollama',
      'flymd confidentialité',
      'éditeur markdown avec ia',
      'télécharger flymd',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**FlyMD est un éditeur Markdown sous GPL-3.0 pour Windows, macOS, Linux et Android qui enregistre les documents sous forme de fichiers sur votre appareil.** **Son IA gratuite intégrée n’est pas une IA locale : le code source envoie ces requêtes à un serveur du projet.**',
    quickAnswerTop: {
      fr: {
        question: 'Peut-on utiliser FlyMD sans envoyer de texte à un serveur ?',
        answer: 'Oui pour écrire et modifier : le README présente l’éditeur comme tourné vers le local. Les fonctions d’IA sont différentes, elles appellent un service en ligne tant que vous ne réglez pas un autre point d’accès.',
        bullets: [
          'L’édition fonctionne sans aucune fonction d’IA.',
          'Les fonctions d’IA sont des extensions que vous pouvez retirer.',
          'La recherche sémantique dans vos notes reste désactivée tant que vous ne l’activez pas.',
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
        label: 'Avant d’installer FlyMD',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que FlyMD ?',
        anchor: 'what-is-flymd',
      },
      {
        label: 'Où le télécharger',
        anchor: 'get-it',
      },
      {
        label: 'Où va votre texte',
        anchor: 'ai-data-flow',
      },
      {
        label: 'Prix et licence',
        anchor: 'price-and-license',
      },
      {
        label: 'Ce que nous n’avons pas pu vérifier',
        anchor: 'what-we-could-not-verify',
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
        label: 'Lectures associées',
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
            text: 'FlyMD est un éditeur Markdown open source dont les fonctions d’IA facultatives reposent surtout sur des services en ligne.',
          },
          {
            type: 'plain-terms',
            text: 'Vos notes sont des fichiers ordinaires sur votre ordinateur ; interroger l’IA intégrée à leur sujet fait sortir le texte.',
          },
        ],
        items: [
          'Maintenance : la version 1.4.5 date du 30 novembre 2026 et le dernier commit du 4 décembre 2026, donc aucun avertissement d’abandon ne s’impose.',
          'Modèles locaux : ni Ollama ni LM Studio ne sont mentionnés dans le README ou le code que nous avons parcourus.',
          'Recherche dans les notes : la recherche sémantique exige un service d’embeddings, que le mode de discussion gratuit ne fournit pas.',
          'Options : l’analyse PDF haute précision et le moteur de roman par IA sont des services au compteur, payés à part.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé ni exécuté FlyMD et n’a pas examiné son trafic réseau. Ce qui est dit de son comportement vient du README, du site et du code, consultés le 25 décembre 2026.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer FlyMD',
        content: '**Vérifiez les réglages d’IA avant de coller un contenu privé dans FlyMD.**',
        items: [
          'Premier démarrage : selon le [code source](https://github.com/flyhunterl/flymd/blob/main/src/extensions/coreExtensions.ts), et comme le dit aussi le README, l’extension d’assistant IA est installée depuis GitHub, sauf si vous l’avez retirée.',
          'Limite connue : le [README](https://github.com/flyhunterl/flymd/blob/main/README.en.md) indique que la version macOS n’est pas notarisée par Apple ; macOS peut donc la signaler comme endommagée.',
          'Réseau : le README annonce « zéro réseau en arrière-plan » ; le code consulté récupère aussi un [fichier d’annonces](https://github.com/flyhunterl/flymd/blob/main/src/core/onlineAnnouncements.ts) sur le site du projet et cherche des mises à jour sur GitHub après le démarrage ; cette recherche peut être désactivée.',
          'Alternatives : [NoteGen](/fr/power-local-llm/notegen-review) documente Ollama et LM Studio ; [QOwnNotes](/fr/power-local-llm/qownnotes-review) propose une IA facultative, y compris avec des modèles locaux.',
          'Ce que cette page apporte : le trajet de votre texte dans chaque mode d’IA et les extensions payantes.',
        ],
        note: 'Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé FlyMD.',
      },
      overview: {
        id: 'what-is-flymd',
        title: 'Qu’est-ce que FlyMD ?',
        content: [
          '**FlyMD, 飞速MarkDown en chinois, est un éditeur Markdown construit avec Tauri.** Il offre une vue source et une vue d’édition mise en forme, des onglets, un plan, une recherche plein texte et l’export en PDF et DOCX.',
          'D’autres fonctions arrivent sous forme d’extensions depuis une boutique intégrée : synchronisation WebDAV, historique Git, rétroliens, vue en graphe, publication vers Typecho, WordPress ou Halo. Le [README](https://github.com/flyhunterl/flymd/blob/main/README.en.md) indique que le mode portable garde les réglages dans le dossier du programme.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où le télécharger',
        content: [
          '**Les téléchargements sont gratuits sur la page des versions de GitHub.**',
        ],
        columns: [
          'Plateforme',
          'Téléchargement',
        ],
        rows: [
          {
            Plateforme: 'Windows',
            'Téléchargement': '[Installateur ou ZIP portable](https://github.com/flyhunterl/flymd/releases/latest), aussi `winget install flyhunterl.FlyMD`',
          },
          {
            Plateforme: 'macOS',
            'Téléchargement': '[DMG universel](https://github.com/flyhunterl/flymd/releases/latest), Intel et Apple Silicon',
          },
          {
            Plateforme: 'Linux',
            'Téléchargement': '[AppImage ou DEB](https://github.com/flyhunterl/flymd/releases/latest) ; paquet AUR `flymd`',
          },
          {
            Plateforme: 'Android (bêta)',
            'Téléchargement': '[Versions APK](https://github.com/flyhunterl/flymd/releases?q=android&expanded=true)',
          },
          {
            Plateforme: 'Site web',
            'Téléchargement': '[flymd.llingfei.com](https://flymd.llingfei.com/)',
          },
          {
            Plateforme: 'Code source',
            'Téléchargement': '[GitHub](https://github.com/flyhunterl/flymd)',
          },
          {
            Plateforme: 'Politique de confidentialité',
            'Téléchargement': 'Aucune page de confidentialité trouvée sur le site',
          },
        ],
        note: 'Version de bureau actuelle : 1.4.5, publiée le 30 novembre 2026. Le fichier AppImage a été remplacé le 4 décembre, jour d’un commit qui corrige un plantage au démarrage sous Linux avec X11. La bêta Android la plus récente trouvée, 0.1.6, date de janvier 2026. L’interface existe en chinois et en anglais.',
      },
      aiData: {
        id: 'ai-data-flow',
        title: 'Où va votre texte',
        content: [
          '**Le [code de l’assistant IA](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-assistant/main.js) démarre en mode « gratuit ».** Les requêtes partent alors vers un proxy sur flymd.llingfei.com, et la [page d’accueil](https://flymd.llingfei.com/) indique que SiliconFlow fournit le service gratuit. Ce que le proxy conserve n’est documenté nulle part où nous avons cherché.',
          'Un mode personnalisé accepte une URL de base compatible OpenAI, une clé d’API et un nom de modèle. Le code s’arrête si la clé est vide. Un serveur sur votre propre ordinateur pourrait fonctionner ainsi, mais le projet ne le documente pas et nous ne l’avons pas testé.',
          'L’[extension de recherche sémantique](https://github.com/flyhunterl/flymd/blob/main/public/plugins/flymd-RAG/main.js) est désactivée par défaut. Elle tire ses embeddings de votre fournisseur personnalisé, d’un point d’accès distinct dont la clé peut rester vide, ou d’un proxy du site du projet ; elle ne fonctionne pas avec le mode gratuit de l’assistant. L’index est écrit dans votre bibliothèque de notes.',
          'La [transcription vocale](https://github.com/flyhunterl/flymd/blob/main/src/extensions/speechTranscribe.ts) de l’application passe elle aussi par défaut par un proxy du site du projet. L’[extension MinerU](https://github.com/flyhunterl/flymd/blob/main/public/plugins/mineru/main.js), facultative, envoie les documents à mineru.net.',
        ],
      },
      costs: {
        id: 'price-and-license',
        title: 'Prix et licence',
        content: [
          '**L’éditeur est gratuit ; certaines extensions vendent de la consommation.**',
        ],
        columns: [
          'Élément',
          'Coût',
        ],
        rows: [
          {
            'Élément': 'Éditeur',
            'Coût': 'Gratuit, GPL-3.0',
          },
          {
            'Élément': 'Mode IA gratuit',
            'Coût': 'Sans frais, avec limites de débit',
          },
          {
            'Élément': 'Analyse PDF haute précision',
            'Coût': '3 CNY pour 100 pages, 5 pour 200, 12 pour 500',
          },
          {
            'Élément': 'Moteur de roman par IA',
            'Coût': 'Solde acheté sous forme de codes',
          },
        ],
        note: 'Les tarifs par page figurent dans le [code de l’extension](https://github.com/flyhunterl/flymd/blob/main/public/plugins/pdf2doc/main.js) et se règlent par QR code Alipay. Le [moteur de roman](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-novel/main.js) tourne sur un serveur du projet. La [LICENSE](https://github.com/flyhunterl/flymd/blob/main/LICENSE) est la GPL-3.0 et le README dit que l’usage commercial est permis ; la [page de dons](https://flymd.llingfei.com/donate.html) du site évoque au contraire un usage gratuit à but non lucratif. Demandez au mainteneur si cela compte pour vous.',
      },
      limits: {
        id: 'what-we-could-not-verify',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Traitement des données.** Aucune politique de confidentialité, durée de conservation ni mention d’entreprise trouvée pour le serveur du projet.',
          '**Modèles locaux.** Nous n’avons pas testé si un serveur de modèles local fonctionne en mode personnalisé.',
          '**Performances.** Le README donne des chiffres de démarrage et de mémoire ; nous n’en avons mesuré aucun.',
          '**Signature du code sous Windows.** Nous n’avons trouvé aucune indication.',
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
          'Différence clé',
        ],
        rows: [
          {
            Application: '[QOwnNotes](/fr/power-local-llm/qownnotes-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / GPL-2.0',
            'Différence clé': 'Notes en texte brut, synchro Nextcloud, IA facultative',
          },
          {
            Application: '[NoteGen](/fr/power-local-llm/notegen-review)',
            Plateformes: 'Mac, Windows, Linux, iOS, Android',
            'Prix / licence': 'Gratuit / GPL-3.0',
            'Différence clé': 'Vous choisissez le fournisseur d’IA, même local',
          },
          {
            Application: '[Tolaria](/fr/power-local-llm/tolaria-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence clé': 'Dossier de notes versionné avec Git, agents ou modèles',
          },
          {
            Application: '[SilverBullet](/fr/power-local-llm/silverbullet-review)',
            Plateformes: 'Mac, Windows, Linux, auto-hébergé',
            'Prix / licence': 'Freemium / serveur MIT',
            'Différence clé': 'Recherche sémantique locale facultative ; scriptable',
          },
        ],
        note: 'Comparez les conditions actuelles de chaque application sur sa propre page ; aucune n’a été testée face à FlyMD.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'FlyMD est-il open source ?',
            a: 'Oui. Le dépôt porte une mention GPL-3.0 et liste les composants tiers avec leurs propres licences.',
          },
          {
            q: 'Puis-je empêcher l’installation de l’assistant IA ?',
            a: 'Selon le README, une fois désinstallé, FlyMD ne le réinstalle pas automatiquement.',
          },
          {
            q: 'FlyMD fonctionne-t-il sur iPhone ou iPad ?',
            a: 'Nous n’avons trouvé aucune version iOS dans les publications ni sur le site.',
          },
          {
            q: 'Où signaler un problème ?',
            a: 'Dans les [tickets GitHub](https://github.com/flyhunterl/flymd/issues) ; le README mentionne aussi un groupe Telegram et un groupe QQ.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'FlyMD convient à qui veut un petit éditeur Markdown open source, riche en extensions, et considère son IA comme un service en ligne. Il convient moins si l’IA doit tourner sur votre ordinateur : le mode gratuit passe par le serveur du projet et l’usage de modèles locaux n’est pas documenté. Avant d’utiliser l’IA sur des notes privées, désinstallez l’assistant ou reliez-le à un service de confiance.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README de flyhunterl/flymd](https://github.com/flyhunterl/flymd/blob/main/README.en.md), versions et commits, consultés le 25 décembre 2026.',
          '[Site de FlyMD](https://flymd.llingfei.com/) avec la documentation et la page de dons, consulté le 25 décembre 2026.',
          '[Code de l’assistant IA](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-assistant/main.js) et [de la recherche sémantique](https://github.com/flyhunterl/flymd/blob/main/public/plugins/flymd-RAG/main.js), consultés le 25 décembre 2026.',
          '[Code de l’extension PDF](https://github.com/flyhunterl/flymd/blob/main/public/plugins/pdf2doc/main.js) et [LICENSE](https://github.com/flyhunterl/flymd/blob/main/LICENSE), consultés le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Avis NoteGen](/fr/power-local-llm/notegen-review) — des notes Markdown avec le fournisseur de votre choix.',
          '[Avis QOwnNotes](/fr/power-local-llm/qownnotes-review) — des notes en texte brut avec IA facultative.',
          '[Avis Tolaria](/fr/power-local-llm/tolaria-review) — un dossier Markdown versionné avec Git.',
          '[Avis SilverBullet](/fr/power-local-llm/silverbullet-review) — une base de connaissances Markdown scriptable.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    title: 'FlyMDレビュー：内蔵の無料AIはローカルではない',
    seoTitle: 'FlyMDレビュー：内蔵の無料AIはローカルではない',
    intro: 'FlyMDは、[flyhunterl](https://github.com/flyhunterl/flymd)がGitHubで公開しているMarkdownエディタです。ファイルは端末内に残りますが、すぐ使えるAIアシスタントはオンラインサービスです。本レビューは公式サイト、README、ソースコードを2026年12月25日に読んだ内容に基づきます。PromptQuorumはFlyMDをインストールもテストもしていません。',
    metaDescription: 'FlyMDレビュー。オープンソースのMarkdownエディタですが、無料AIは開発側のサーバーを経由します。ローカルモデル対応、入手方法、有料拡張、注意点を解説します。',
    twitterDescription: 'FlyMDはファイルを手元に置くエディタですが、無料AIモードはクラウドサービスです。ソースコードから分かることと分からないことを整理します。',
    audience: 'AI機能付きのMarkdownエディタを探し、何が自分のPCで動き、何がサーバーに送られるかを知りたい人。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'FlyMD レビュー',
    targetKeywords: [
      'flymd レビュー',
      'flymd markdownエディタ',
      'flymd aiアシスタント',
      'flymd ollama',
      'flymd プライバシー',
      'ai搭載markdownエディタ',
      'flymd ダウンロード',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**FlyMDは、文書を端末内のファイルとして保存する、GPL-3.0のWindows・macOS・Linux・Android向けMarkdownエディタです。** **内蔵の無料AIはローカルAIではありません。ソースコードでは、そのリクエストはプロジェクトのサーバーに送られます。**',
    quickAnswerTop: {
      ja: {
        question: 'テキストをサーバーに送らずにFlyMDを使えますか？',
        answer: '執筆と編集については使えます。READMEはこのエディタをローカル重視と説明しています。AI機能は別で、別のエンドポイントを設定しない限りオンラインサービスを呼び出します。',
        bullets: [
          '編集はAI機能がなくても動きます。',
          'AI機能は削除できる拡張機能として提供されます。',
          'ノートの意味検索は、有効にするまでオフです。',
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
        label: 'FlyMDをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'FlyMDとは',
        anchor: 'what-is-flymd',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'テキストの送り先',
        anchor: 'ai-data-flow',
      },
      {
        label: '価格とライセンス',
        anchor: 'price-and-license',
      },
      {
        label: '確認できなかったこと',
        anchor: 'what-we-could-not-verify',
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
            text: 'FlyMDは、任意のAI機能の多くがオンラインサービスに依存する、オープンソースのMarkdownエディタです。',
          },
          {
            type: 'plain-terms',
            text: 'ノートは手元の普通のファイルです。内蔵AIに内容を尋ねると、その文章は外部に送られます。',
          },
        ],
        items: [
          '保守状況：バージョン1.4.5は2026年11月30日、最後のコミットは2026年12月4日で、放置プロジェクトの警告は不要です。',
          'ローカルモデル：READMEと調べた範囲のコードに、OllamaやLM Studioの記述は見つかりませんでした。',
          'ノート検索：意味検索には埋め込みサービスが必要で、無料チャットモードでは利用できません。',
          '追加機能：高精度PDF解析とAI小説エンジンは、別途支払う従量制サービスです。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはFlyMDをインストールも実行もしておらず、通信内容も調べていません。動作に関する記述は、2026年12月25日に読んだREADME、サイト、ソースコードに基づきます。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'FlyMDをインストールする前に',
        content: '**非公開の内容を貼り付ける前に、AIの設定を確認してください。**',
        items: [
          '初回起動：[ソースコード](https://github.com/flyhunterl/flymd/blob/main/src/extensions/coreExtensions.ts)では（READMEにも記載があるとおり）、削除していない限りAIアシスタント拡張がGitHubからインストールされます。',
          '既知の制限：[README](https://github.com/flyhunterl/flymd/blob/main/README.en.md)によると、macOS版はAppleの公証を受けていないため、「壊れている」と表示される場合があります。',
          '通信：READMEは「バックグラウンド通信ゼロ」と記しています。確認したコードはさらに、起動後にプロジェクトサイトから[お知らせファイル](https://github.com/flyhunterl/flymd/blob/main/src/core/onlineAnnouncements.ts)を取得し、GitHubで更新を確認します。更新確認は停止できます。',
          '代替：[NoteGen](/ja/power-local-llm/notegen-review)はOllamaとLM Studioを文書化しています。[QOwnNotes](/ja/power-local-llm/qownnotes-review)はローカルモデルも使える任意のAI機能を備えます。',
          '本ページの追加情報：各AIモードでの文章の経路と、有料の拡張機能。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはFlyMDをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-flymd',
        title: 'FlyMDとは',
        content: [
          '**FlyMD（中国語名：飞速MarkDown）は、Tauriで作られたMarkdownエディタです。** ソース表示と整形表示の編集、タブ、アウトライン、全文検索、PDF・DOCX書き出しを備えます。',
          'そのほかの機能は内蔵マーケットの拡張として追加します。WebDAV同期、Git履歴、バックリンク、グラフ表示、Typecho・WordPress・Haloへの投稿などです。[README](https://github.com/flyhunterl/flymd/blob/main/README.en.md)によると、ポータブルモードでは設定がアプリのフォルダに保存されます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**ダウンロードはGitHubのリリースページから無料です。**',
        ],
        columns: [
          '対象OS',
          'ダウンロード',
        ],
        rows: [
          {
            '対象OS': 'Windows',
            'ダウンロード': '[インストーラーまたはポータブルZIP](https://github.com/flyhunterl/flymd/releases/latest)、`winget install flyhunterl.FlyMD`も可',
          },
          {
            '対象OS': 'macOS',
            'ダウンロード': '[ユニバーサルDMG](https://github.com/flyhunterl/flymd/releases/latest)、IntelとApple Silicon',
          },
          {
            '対象OS': 'Linux',
            'ダウンロード': '[AppImageまたはDEB](https://github.com/flyhunterl/flymd/releases/latest)、AURパッケージ`flymd`',
          },
          {
            '対象OS': 'Android（ベータ版）',
            'ダウンロード': '[APKリリース](https://github.com/flyhunterl/flymd/releases?q=android&expanded=true)',
          },
          {
            '対象OS': '公式サイト',
            'ダウンロード': '[flymd.llingfei.com](https://flymd.llingfei.com/)',
          },
          {
            '対象OS': 'ソースコード',
            'ダウンロード': '[GitHub](https://github.com/flyhunterl/flymd)',
          },
          {
            '対象OS': 'プライバシーポリシー',
            'ダウンロード': '公式サイトに該当ページは見つかりません',
          },
        ],
        note: '現在のデスクトップ版は2026年11月30日公開の1.4.5です。AppImageは、LinuxのX11で起動時に落ちる不具合を直すコミットと同じ12月4日に差し替えられました。確認できた最新のAndroidベータ版0.1.6は2026年1月のものです。画面表示は中国語と英語のみで、日本語表示はありません。',
      },
      aiData: {
        id: 'ai-data-flow',
        title: 'テキストの送り先',
        content: [
          '**[AIアシスタントのコード](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-assistant/main.js)は「無料」モードで始まります。** このモードのリクエストはflymd.llingfei.comのプロキシに送られ、[トップページ](https://flymd.llingfei.com/)は無料サービスをSiliconFlowが提供すると記しています。プロキシが何を保存するかは、調べた範囲では文書化されていません。',
          'カスタムモードでは、OpenAI互換のベースURL、APIキー、モデル名を指定できます。キー欄が空だとコードは処理を止めます。自分のPC上のサーバーもこの方法で使える可能性はありますが、プロジェクトは文書化しておらず、当サイトも試していません。',
          '[意味検索の拡張](https://github.com/flyhunterl/flymd/blob/main/public/plugins/flymd-RAG/main.js)は初期状態でオフです。埋め込みは、カスタム提供元、キーを空にできる専用エンドポイント、またはプロジェクトサイトのプロキシから取得します。アシスタントの無料モードでは動きません。索引はノートライブラリ内に書き込まれます。',
          'アプリの[音声文字起こし](https://github.com/flyhunterl/flymd/blob/main/src/extensions/speechTranscribe.ts)も、初期設定ではプロジェクトサイトのプロキシを使います。任意の[MinerU拡張](https://github.com/flyhunterl/flymd/blob/main/public/plugins/mineru/main.js)は文書をmineru.netに送ります。',
        ],
      },
      costs: {
        id: 'price-and-license',
        title: '価格とライセンス',
        content: [
          '**エディタは無料ですが、一部の拡張は利用量を販売しています。**',
        ],
        columns: [
          '項目',
          '費用',
        ],
        rows: [
          {
            '項目': 'エディタ',
            '費用': '無料、GPL-3.0',
          },
          {
            '項目': '無料AIモード',
            '費用': '無料、利用回数の制限あり',
          },
          {
            '項目': '高精度PDF解析',
            '費用': '100ページ3人民元、200ページ5元、500ページ12元',
          },
          {
            '項目': 'AI小説エンジン',
            '費用': 'カードコードで残高を購入',
          },
        ],
        note: 'ページ料金は[拡張のソース](https://github.com/flyhunterl/flymd/blob/main/public/plugins/pdf2doc/main.js)に記載され、AlipayのQRコードで支払います。[小説エンジン](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-novel/main.js)はプロジェクトのサーバーで動きます。[LICENSE](https://github.com/flyhunterl/flymd/blob/main/LICENSE)はGPL-3.0で、READMEは商用利用を認めています。一方、サイトの[寄付ページ](https://flymd.llingfei.com/donate.html)は非営利目的なら無料と述べています。重要な場合は開発者に確認してください。',
      },
      limits: {
        id: 'what-we-could-not-verify',
        title: '確認できなかったこと',
        items: [
          '**データの扱い。** プロジェクトのサーバーについて、プライバシーポリシー、保存期間、運営会社の情報は見つかりませんでした。',
          '**ローカルモデル。** カスタムモードでローカルのモデルサーバーが使えるかは未検証です。',
          '**性能。** READMEは起動時間とメモリ使用量を示しますが、当サイトは測定していません。',
          '**Windowsのコード署名。** 記述は見つかりませんでした。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替アプリ',
        columns: [
          'アプリ',
          '対応OS',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[QOwnNotes](/ja/power-local-llm/qownnotes-review)',
            '対応OS': 'Mac, Windows, Linux',
            '価格／ライセンス': '無料 / GPL-2.0',
            '主な違い': 'プレーンテキスト。Nextcloud同期、AIは任意',
          },
          {
            'アプリ': '[NoteGen](/ja/power-local-llm/notegen-review)',
            '対応OS': 'Mac, Windows, Linux, iOS, Android',
            '価格／ライセンス': '無料 / GPL-3.0',
            '主な違い': 'AI提供元を自分で設定。ローカルも可',
          },
          {
            'アプリ': '[Tolaria](/ja/power-local-llm/tolaria-review)',
            '対応OS': 'Mac, Windows, Linux',
            '価格／ライセンス': '無料 / AGPL-3.0',
            '主な違い': 'Git管理のノート保管庫にAIエージェントやモデルを接続',
          },
          {
            'アプリ': '[SilverBullet](/ja/power-local-llm/silverbullet-review)',
            '対応OS': 'Mac、Windows、Linux、セルフホスト',
            '価格／ライセンス': 'フリーミアム / サーバーはMIT',
            '主な違い': '任意のローカル意味検索。スクリプト可能',
          },
        ],
        note: '各アプリの最新条件は個別ページで確認してください。FlyMDとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'FlyMDはオープンソースですか？',
            a: 'はい。リポジトリにはGPL-3.0の表示があり、第三者部品はそれぞれのライセンスとともに一覧化されています。',
          },
          {
            q: 'AIアシスタントのインストールを防げますか？',
            a: 'READMEによると、一度アンインストールすれば自動で再インストールされません。',
          },
          {
            q: 'iPhoneやiPadで使えますか？',
            a: 'リリースにもサイトにもiOS版は見つかりませんでした。',
          },
          {
            q: '不具合はどこに報告しますか？',
            a: '[GitHubのIssues](https://github.com/flyhunterl/flymd/issues)です。READMEにはTelegramとQQのグループも載っています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'FlyMDは、拡張の多い小型のオープンソースMarkdownエディタを求め、そのAIをオンラインサービスと割り切れる人に向きます。AIを自分のPC上で動かす必要がある場合には不向きです。無料モードはプロジェクトのサーバーを経由し、ローカルモデルの利用は文書化されていません。非公開ノートにAIを使う前に、アシスタントを削除するか、信頼できるサービスに接続してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[flyhunterl/flymdのREADME](https://github.com/flyhunterl/flymd/blob/main/README.en.md)、リリース、コミット（2026年12月25日確認）。',
          '[FlyMD公式サイト](https://flymd.llingfei.com/)のドキュメントと寄付ページ（2026年12月25日確認）。',
          '[AIアシスタントのソース](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-assistant/main.js)と[意味検索のソース](https://github.com/flyhunterl/flymd/blob/main/public/plugins/flymd-RAG/main.js)（2026年12月25日確認）。',
          '[PDF拡張のソース](https://github.com/flyhunterl/flymd/blob/main/public/plugins/pdf2doc/main.js)と[LICENSE](https://github.com/flyhunterl/flymd/blob/main/LICENSE)（2026年12月25日確認）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[NoteGenレビュー](/ja/power-local-llm/notegen-review) — 提供元を選べるMarkdownノート。',
          '[QOwnNotesレビュー](/ja/power-local-llm/qownnotes-review) — AIを任意で使えるテキストノート。',
          '[Tolariaレビュー](/ja/power-local-llm/tolaria-review) — Git管理のMarkdown保管庫。',
          '[SilverBulletレビュー](/ja/power-local-llm/silverbullet-review) — スクリプトで拡張できるMarkdown知識ベース。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。',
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
    title: 'FlyMD: a IA grátis embutida não é uma IA local de fato',
    seoTitle: 'FlyMD: a IA grátis embutida não é uma IA local de fato',
    intro: 'O FlyMD é um editor de Markdown publicado no GitHub por [flyhunterl](https://github.com/flyhunterl/flymd). Seus arquivos ficam no seu aparelho, mas o assistente de IA pronto para uso é um serviço online. Esta análise se baseia no site oficial, no README e no código-fonte, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o FlyMD.',
    metaDescription: 'Análise do FlyMD: editor Markdown de código aberto cuja IA grátis passa pelo servidor do projeto. Modelos locais, downloads, extras pagos e ressalvas.',
    twitterDescription: 'O FlyMD guarda seus arquivos localmente, mas o modo de IA grátis é um serviço em nuvem. O que o código mostra e o que continua sem resposta.',
    audience: 'Quem procura um editor de Markdown com recursos de IA e precisa saber o que roda no próprio computador e o que envia texto a um servidor.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do FlyMD',
    targetKeywords: [
      'análise flymd',
      'flymd editor markdown',
      'flymd assistente de ia',
      'flymd ollama',
      'flymd privacidade',
      'editor markdown com ia',
      'baixar flymd',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O FlyMD é um editor de Markdown sob a GPL-3.0 para Windows, macOS, Linux e Android que salva os documentos como arquivos no seu aparelho.** **A IA grátis embutida não é IA local: o código-fonte envia essas solicitações a um servidor do projeto.**',
    quickAnswerTop: {
      pt: {
        question: 'Dá para usar o FlyMD sem enviar texto a um servidor?',
        answer: 'Para escrever e editar, sim: o README descreve o editor como voltado ao uso local. Os recursos de IA são diferentes e chamam um serviço online, a não ser que você configure outro endpoint.',
        bullets: [
          'A edição funciona sem nenhum recurso de IA.',
          'Os recursos de IA são extensões que você pode remover.',
          'A busca semântica nas suas notas fica desligada até você ativá-la.',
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
        label: 'Antes de instalar o FlyMD',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o FlyMD?',
        anchor: 'what-is-flymd',
      },
      {
        label: 'Onde baixar',
        anchor: 'get-it',
      },
      {
        label: 'Para onde vai o seu texto',
        anchor: 'ai-data-flow',
      },
      {
        label: 'Preço e licença',
        anchor: 'price-and-license',
      },
      {
        label: 'O que não conseguimos verificar',
        anchor: 'what-we-could-not-verify',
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
            text: 'O FlyMD é um editor de Markdown de código aberto cujos recursos opcionais de IA dependem em sua maioria de serviços online.',
          },
          {
            type: 'plain-terms',
            text: 'Suas notas são arquivos comuns no computador; perguntar sobre elas à IA embutida faz o texto sair do aparelho.',
          },
        ],
        items: [
          'Manutenção: a versão 1.4.5 é de 30 de novembro de 2026 e o último commit de 4 de dezembro de 2026, portanto não cabe aviso de projeto abandonado.',
          'Modelos locais: não encontramos menção a Ollama ou LM Studio no README nem no código pesquisado.',
          'Busca nas notas: a busca semântica precisa de um serviço de embeddings, que o modo de chat grátis não fornece.',
          'Extras: a análise de PDF de alta precisão e o motor de romances com IA são serviços medidos, pagos à parte.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O PromptQuorum não instalou nem executou o FlyMD e não inspecionou seu tráfego de rede. O que se diz sobre o comportamento vem do README, do site e do código, lidos em 25 de dezembro de 2026.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o FlyMD',
        content: '**Confira os ajustes de IA antes de colar algo privado no FlyMD.**',
        items: [
          'Primeira inicialização: segundo o [código-fonte](https://github.com/flyhunterl/flymd/blob/main/src/extensions/coreExtensions.ts), e como o README também informa, a extensão do assistente de IA é instalada do GitHub, a menos que você a tenha removido.',
          'Limite conhecido: o [README](https://github.com/flyhunterl/flymd/blob/main/README.en.md) diz que a versão para macOS não é notarizada pela Apple, então o macOS pode apontá-la como danificada.',
          'Rede: o README cita "zero rede em segundo plano"; o código consultado também busca um [arquivo de avisos](https://github.com/flyhunterl/flymd/blob/main/src/core/onlineAnnouncements.ts) no site do projeto e procura atualizações no GitHub após iniciar; a busca de atualizações pode ser desligada.',
          'Alternativas: o [NoteGen](/pt/power-local-llm/notegen-review) documenta Ollama e LM Studio; o [QOwnNotes](/pt/power-local-llm/qownnotes-review) oferece IA opcional, inclusive com modelos locais.',
          'O que esta página acrescenta: o caminho do seu texto em cada modo de IA e quais extensões custam dinheiro.',
        ],
        note: 'Lido em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o FlyMD.',
      },
      overview: {
        id: 'what-is-flymd',
        title: 'O que é o FlyMD?',
        content: [
          '**O FlyMD, em chinês 飞速MarkDown, é um editor de Markdown feito com Tauri.** Ele tem visão de código e de edição formatada, abas, sumário, busca em texto completo e exportação para PDF e DOCX.',
          'Outras funções chegam como extensões de uma loja embutida, entre elas sincronização WebDAV, histórico do Git, backlinks, visão em grafo e publicação em Typecho, WordPress ou Halo. O [README](https://github.com/flyhunterl/flymd/blob/main/README.en.md) diz que o modo portátil guarda os ajustes na pasta do programa.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde baixar',
        content: [
          '**Os downloads são gratuitos na página de versões do GitHub.**',
        ],
        columns: [
          'Plataforma',
          'Download',
        ],
        rows: [
          {
            Plataforma: 'Windows',
            Download: '[Instalador ou ZIP portátil](https://github.com/flyhunterl/flymd/releases/latest), também `winget install flyhunterl.FlyMD`',
          },
          {
            Plataforma: 'macOS',
            Download: '[DMG universal](https://github.com/flyhunterl/flymd/releases/latest), Intel e Apple Silicon',
          },
          {
            Plataforma: 'Linux',
            Download: '[AppImage ou DEB](https://github.com/flyhunterl/flymd/releases/latest); pacote AUR `flymd`',
          },
          {
            Plataforma: 'Android (beta)',
            Download: '[Versões APK](https://github.com/flyhunterl/flymd/releases?q=android&expanded=true)',
          },
          {
            Plataforma: 'Site',
            Download: '[flymd.llingfei.com](https://flymd.llingfei.com/)',
          },
          {
            Plataforma: 'Código-fonte',
            Download: '[GitHub](https://github.com/flyhunterl/flymd)',
          },
          {
            Plataforma: 'Política de privacidade',
            Download: 'Nenhuma página de privacidade encontrada no site',
          },
        ],
        note: 'Versão atual para computador: 1.4.5, publicada em 30 de novembro de 2026. O arquivo AppImage foi substituído em 4 de dezembro, dia de um commit que corrige uma falha ao iniciar no Linux com X11. O beta mais recente para Android que encontramos, o 0.1.6, é de janeiro de 2026. A interface existe em chinês e inglês.',
      },
      aiData: {
        id: 'ai-data-flow',
        title: 'Para onde vai o seu texto',
        content: [
          '**O [código do assistente de IA](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-assistant/main.js) começa no modo "grátis".** Nele as solicitações vão para um proxy em flymd.llingfei.com, e a [página inicial](https://flymd.llingfei.com/) informa que a SiliconFlow fornece o serviço gratuito. O que o proxy armazena não está documentado em nenhum lugar que consultamos.',
          'Um modo personalizado aceita uma URL base compatível com a OpenAI, uma chave de API e um nome de modelo. O código para se a chave estiver vazia. Um servidor no seu próprio computador talvez funcione assim, mas o projeto não documenta isso e não testamos.',
          'A [extensão de busca semântica](https://github.com/flyhunterl/flymd/blob/main/public/plugins/flymd-RAG/main.js) vem desligada. Ela obtém os embeddings do seu provedor personalizado, de um endpoint separado em que a chave pode ficar vazia ou de um proxy do site do projeto; não funciona com o modo grátis do assistente. O índice é gravado dentro da sua biblioteca de notas.',
          'A [transcrição de voz](https://github.com/flyhunterl/flymd/blob/main/src/extensions/speechTranscribe.ts) do aplicativo também usa por padrão um proxy do site do projeto. A [extensão MinerU](https://github.com/flyhunterl/flymd/blob/main/public/plugins/mineru/main.js), opcional, envia documentos para mineru.net.',
        ],
      },
      costs: {
        id: 'price-and-license',
        title: 'Preço e licença',
        content: [
          '**O editor não custa nada; algumas extensões vendem consumo.**',
        ],
        columns: [
          'Item',
          'Custo',
        ],
        rows: [
          {
            Item: 'Editor',
            Custo: 'Grátis, GPL-3.0',
          },
          {
            Item: 'Modo de IA grátis',
            Custo: 'Sem custo, com limites de uso',
          },
          {
            Item: 'Análise de PDF de alta precisão',
            Custo: '3 CNY por 100 páginas, 5 por 200, 12 por 500',
          },
          {
            Item: 'Motor de romances com IA',
            Custo: 'Saldo comprado por códigos de cartão',
          },
        ],
        note: 'Os preços por página estão no [código da extensão](https://github.com/flyhunterl/flymd/blob/main/public/plugins/pdf2doc/main.js) e são pagos por QR code do Alipay. O [motor de romances](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-novel/main.js) roda em um servidor do projeto. A [LICENSE](https://github.com/flyhunterl/flymd/blob/main/LICENSE) é GPL-3.0 e o README diz que o uso comercial é permitido; já a [página de doações](https://flymd.llingfei.com/donate.html) do site fala em uso gratuito para fins não lucrativos. Pergunte ao mantenedor se isso importa para você.',
      },
      limits: {
        id: 'what-we-could-not-verify',
        title: 'O que não conseguimos verificar',
        items: [
          '**Tratamento de dados.** Não encontramos política de privacidade, prazo de retenção nem dados de empresa sobre o servidor do projeto.',
          '**Modelos locais.** Não testamos se um servidor de modelos local funciona no modo personalizado.',
          '**Desempenho.** O README traz números de inicialização e memória; não medimos nenhum.',
          '**Assinatura de código no Windows.** Não encontramos nenhuma indicação.',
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
            Aplicativo: '[QOwnNotes](/pt/power-local-llm/qownnotes-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / GPL-2.0',
            'Principal diferença': 'Notas em texto puro, sync com Nextcloud, IA opcional',
          },
          {
            Aplicativo: '[NoteGen](/pt/power-local-llm/notegen-review)',
            Plataformas: 'Mac, Windows, Linux, iOS, Android',
            'Preço / licença': 'Grátis / GPL-3.0',
            'Principal diferença': 'Você configura o provedor de IA, inclusive local',
          },
          {
            Aplicativo: '[Tolaria](/pt/power-local-llm/tolaria-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Principal diferença': 'Cofre de notas com Git que conecta agentes ou modelos',
          },
          {
            Aplicativo: '[SilverBullet](/pt/power-local-llm/silverbullet-review)',
            Plataformas: 'Mac, Windows, Linux, auto-hospedado',
            'Preço / licença': 'Freemium / servidor MIT',
            'Principal diferença': 'Busca semântica local opcional; programável',
          },
        ],
        note: 'Compare as condições atuais de cada aplicativo na própria página; nenhum foi testado contra o FlyMD.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O FlyMD é de código aberto?',
            a: 'Sim. O repositório traz um aviso GPL-3.0 e lista os componentes de terceiros com suas próprias licenças.',
          },
          {
            q: 'Posso impedir a instalação do assistente de IA?',
            a: 'Segundo o README, depois de desinstalado o FlyMD não o reinstala automaticamente.',
          },
          {
            q: 'O FlyMD funciona no iPhone ou iPad?',
            a: 'Não encontramos versão para iOS nas publicações nem no site.',
          },
          {
            q: 'Onde relato problemas?',
            a: 'Nas [issues do GitHub](https://github.com/flyhunterl/flymd/issues); o README também lista um grupo no Telegram e outro no QQ.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O FlyMD serve a quem quer um editor de Markdown pequeno, de código aberto e cheio de extensões, e entende a IA dele como um serviço online. É uma escolha mais fraca se a IA precisa rodar no seu computador: o modo grátis passa pelo servidor do projeto e o uso de modelos locais não está documentado. Antes de usar IA em notas privadas, desinstale o assistente ou ligue-o a um serviço em que você confie.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[README de flyhunterl/flymd](https://github.com/flyhunterl/flymd/blob/main/README.en.md), versões e commits, lidos em 25 de dezembro de 2026.',
          '[Site do FlyMD](https://flymd.llingfei.com/) com a documentação e a página de doações, lido em 25 de dezembro de 2026.',
          '[Código do assistente de IA](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-assistant/main.js) e [da busca semântica](https://github.com/flyhunterl/flymd/blob/main/public/plugins/flymd-RAG/main.js), lidos em 25 de dezembro de 2026.',
          '[Código da extensão de PDF](https://github.com/flyhunterl/flymd/blob/main/public/plugins/pdf2doc/main.js) e [LICENSE](https://github.com/flyhunterl/flymd/blob/main/LICENSE), lidos em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do NoteGen](/pt/power-local-llm/notegen-review) — notas em Markdown com o provedor que você escolher.',
          '[Análise do QOwnNotes](/pt/power-local-llm/qownnotes-review) — notas em texto puro com IA opcional.',
          '[Análise do Tolaria](/pt/power-local-llm/tolaria-review) — um cofre de Markdown com Git.',
          '[Análise do SilverBullet](/pt/power-local-llm/silverbullet-review) — uma base de conhecimento Markdown programável.',
          '[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'FlyMD 评测：内置免费 AI 并非本地 AI',
    seoTitle: 'FlyMD 评测：内置免费 AI 并非本地 AI',
    intro: 'FlyMD（飞速MarkDown）是 [flyhunterl](https://github.com/flyhunterl/flymd) 在 GitHub 上发布的 Markdown 编辑器。文件保留在你的设备上，但开箱即用的 AI 助手是在线服务。本评测依据 2026年12月25日读取的官网、README 和源代码；PromptQuorum 未安装也未测试 FlyMD。',
    metaDescription: 'FlyMD 评测：开源 Markdown 编辑器，内置免费 AI 会经过项目方服务器。本文说明本地模型支持情况、下载方式、付费扩展，以及使用前需要注意的问题与尚未核实之处。',
    twitterDescription: 'FlyMD 的文件保存在本地，但免费 AI 模式是云服务。源代码能说明什么，哪些仍不清楚。',
    audience: '想要带 AI 功能的 Markdown 编辑器，并需要知道哪些在本机运行、哪些会把文本发到服务器的人。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'FlyMD 评测',
    targetKeywords: [
      'flymd 评测',
      '飞速markdown',
      'flymd ai助手',
      'flymd ollama',
      'flymd 隐私',
      '带ai的markdown编辑器',
      'flymd 下载',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**FlyMD 是一款采用 GPL-3.0 许可、支持 Windows、macOS、Linux 和 Android 的 Markdown 编辑器，文档以文件形式保存在你的设备上。** **它内置的免费 AI 并非本地 AI：按源代码，这些请求会发往项目方运行的服务器。**',
    quickAnswerTop: {
      zh: {
        question: '能否在不向服务器发送文本的情况下使用 FlyMD？',
        answer: '写作和编辑可以，README 称该编辑器以本地优先。AI 功能则不同：除非你设置其他接口，否则它们会调用在线服务。',
        bullets: [
          '不使用任何 AI 功能也能正常编辑。',
          'AI 功能以扩展形式提供，可以移除。',
          '笔记的语义搜索默认关闭，需要你手动开启。',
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
        label: '安装 FlyMD 之前',
        anchor: 'before-you-install',
      },
      {
        label: '什么是 FlyMD？',
        anchor: 'what-is-flymd',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '你的文本发往哪里',
        anchor: 'ai-data-flow',
      },
      {
        label: '价格与许可',
        anchor: 'price-and-license',
      },
      {
        label: '我们未能核实的内容',
        anchor: 'what-we-could-not-verify',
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
            text: 'FlyMD 是一款开源 Markdown 编辑器，其可选 AI 功能大多依赖在线服务。',
          },
          {
            type: 'plain-terms',
            text: '笔记是电脑上的普通文件；向内置 AI 提问时，相关文本会发送出去。',
          },
        ],
        items: [
          '维护情况：1.4.5 版发布于 2026年11月30日，最近一次提交在 2026年12月4日，因此无需停更警告。',
          '本地模型：在 README 和我们检索过的代码中，未发现对 Ollama 或 LM Studio 的提及。',
          '笔记搜索：语义搜索需要向量嵌入服务，免费聊天模式无法提供。',
          '附加功能：高精度 PDF 解析和 AI 小说引擎是需另外付费的计量服务。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、未运行 FlyMD，也未检查其网络流量。有关其行为的描述来自 2026年12月25日读取的 README、官网和源代码。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 FlyMD 之前',
        content: '**在 FlyMD 中粘贴私密内容之前，请先检查 AI 设置。**',
        items: [
          '首次启动：按[源代码](https://github.com/flyhunterl/flymd/blob/main/src/extensions/coreExtensions.ts)（README 也有说明），除非你已将其删除，AI 助手扩展会从 GitHub 安装。',
          '已知限制：[README](https://github.com/flyhunterl/flymd/blob/main/README.en.md) 称 macOS 版本未经 Apple 公证，系统可能提示“已损坏”。',
          '网络：README 写着“零后台网络”；我们读到的代码还会在启动后从项目网站获取[公告文件](https://github.com/flyhunterl/flymd/blob/main/src/core/onlineAnnouncements.ts)，并向 GitHub 检查更新；更新检查可以关闭。',
          '替代方案：[NoteGen](/zh/power-local-llm/notegen-review) 的文档支持 Ollama 和 LM Studio；[QOwnNotes](/zh/power-local-llm/qownnotes-review) 提供可选 AI，也支持本地模型。',
          '本页补充：各种 AI 模式下文本的去向，以及哪些扩展需要付费。',
        ],
        note: '读取于 2026年12月25日；PromptQuorum 未安装也未测试 FlyMD。',
      },
      overview: {
        id: 'what-is-flymd',
        title: '什么是 FlyMD？',
        content: [
          '**FlyMD（飞速MarkDown）是基于 Tauri 构建的 Markdown 编辑器。** 它提供源码与所见即所得两种编辑视图、标签页、大纲、全文搜索，以及 PDF 和 DOCX 导出。',
          '其他功能以扩展形式从内置市场安装，包括 WebDAV 同步、Git 历史、双向链接、关系图谱，以及发布到 Typecho、WordPress 或 Halo。[README](https://github.com/flyhunterl/flymd/blob/main/README.en.md) 称便携模式会把设置保存在程序目录中。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**可在 GitHub 发布页免费下载。**',
        ],
        columns: [
          '平台',
          '下载',
        ],
        rows: [
          {
            '平台': 'Windows',
            '下载': '[安装包或便携版 ZIP](https://github.com/flyhunterl/flymd/releases/latest)，也可执行 `winget install flyhunterl.FlyMD`',
          },
          {
            '平台': 'macOS',
            '下载': '[通用版 DMG](https://github.com/flyhunterl/flymd/releases/latest)，支持 Intel 和 Apple Silicon',
          },
          {
            '平台': 'Linux',
            '下载': '[AppImage 或 DEB](https://github.com/flyhunterl/flymd/releases/latest)；AUR 包 `flymd`',
          },
          {
            '平台': 'Android（测试版）',
            '下载': '[APK 发布页](https://github.com/flyhunterl/flymd/releases?q=android&expanded=true)',
          },
          {
            '平台': '官网',
            '下载': '[flymd.llingfei.com](https://flymd.llingfei.com/)',
          },
          {
            '平台': '源代码',
            '下载': '[GitHub](https://github.com/flyhunterl/flymd)',
          },
          {
            '平台': '隐私政策',
            '下载': '官网未找到隐私页面',
          },
        ],
        note: '当前桌面版为 2026年11月30日发布的 1.4.5。AppImage 文件于 12月4日替换，当天有一次修复 Linux X11 启动崩溃的提交。我们找到的最新 Android 测试版 0.1.6 发布于 2026年1月。界面提供中文和英文。',
      },
      aiData: {
        id: 'ai-data-flow',
        title: '你的文本发往哪里',
        content: [
          '**[AI 助手代码](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-assistant/main.js) 默认处于“免费”模式。** 该模式下请求发往 flymd.llingfei.com 上的代理，[官网首页](https://flymd.llingfei.com/) 称免费服务由硅基流动提供。代理保存哪些数据，在我们查阅的范围内没有说明。',
          '自定义模式接受 OpenAI 兼容的 Base URL、API Key 和模型名称。Key 为空时代码会停止执行。本机上的服务或许可以这样接入，但项目没有相关文档，我们也未测试。',
          '[语义搜索扩展](https://github.com/flyhunterl/flymd/blob/main/public/plugins/flymd-RAG/main.js) 默认关闭。其向量嵌入来自你的自定义服务商、可不填 Key 的单独接口，或项目网站的代理；助手的免费模式下无法使用。索引写在你的笔记库内。',
          '应用内的[语音转写](https://github.com/flyhunterl/flymd/blob/main/src/extensions/speechTranscribe.ts)默认也经由项目网站的代理。可选的 [MinerU 扩展](https://github.com/flyhunterl/flymd/blob/main/public/plugins/mineru/main.js) 会把文档发送到 mineru.net。',
        ],
      },
      costs: {
        id: 'price-and-license',
        title: '价格与许可',
        content: [
          '**编辑器本身免费，部分扩展按用量收费。**',
        ],
        columns: [
          '项目',
          '费用',
        ],
        rows: [
          {
            '项目': '编辑器',
            '费用': '免费，GPL-3.0',
          },
          {
            '项目': '免费 AI 模式',
            '费用': '不收费，有速率限制',
          },
          {
            '项目': '高精度 PDF 解析',
            '费用': '100 页 3 元，200 页 5 元，500 页 12 元',
          },
          {
            '项目': 'AI 小说引擎',
            '费用': '用充值卡购买余额',
          },
        ],
        note: '页数价格见[扩展源代码](https://github.com/flyhunterl/flymd/blob/main/public/plugins/pdf2doc/main.js)，通过支付宝扫码支付。[小说引擎](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-novel/main.js)运行在项目方服务器上。[LICENSE](https://github.com/flyhunterl/flymd/blob/main/LICENSE) 为 GPL-3.0，README 称允许商业使用；而官网[捐助页](https://flymd.llingfei.com/donate.html)表述为非盈利用途可免费使用。如果这对你重要，请向维护者确认。',
      },
      limits: {
        id: 'what-we-could-not-verify',
        title: '我们未能核实的内容',
        items: [
          '**数据处理。** 未找到项目服务器的隐私政策、保存期限或公司信息。',
          '**本地模型。** 自定义模式能否连接本地模型服务，本站未测试。',
          '**性能。** README 给出了启动时间和内存数字，我们没有实测。',
          '**Windows 代码签名。** 未找到相关说明。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格／许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[QOwnNotes](/zh/power-local-llm/qownnotes-review)',
            '平台': 'Mac, Windows, Linux',
            '价格／许可': '免费 / GPL-2.0',
            '主要区别': '纯文本笔记，Nextcloud 同步，AI 可选',
          },
          {
            '应用': '[NoteGen](/zh/power-local-llm/notegen-review)',
            '平台': 'Mac, Windows, Linux, iOS, Android',
            '价格／许可': '免费 / GPL-3.0',
            '主要区别': '自行配置 AI 服务商，含本地',
          },
          {
            '应用': '[Tolaria](/zh/power-local-llm/tolaria-review)',
            '平台': 'Mac, Windows, Linux',
            '价格／许可': '免费 / AGPL-3.0',
            '主要区别': 'Git 管理的笔记库，可接入 AI 代理或模型',
          },
          {
            '应用': '[SilverBullet](/zh/power-local-llm/silverbullet-review)',
            '平台': 'Mac、Windows、Linux、自托管',
            '价格／许可': '免费增值 / 服务端 MIT',
            '主要区别': '可选本地语义搜索，可编写脚本',
          },
        ],
        note: '请在各应用页面核对最新条款；我们未将它们与 FlyMD 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'FlyMD 开源吗？',
            a: '是。仓库带有 GPL-3.0 声明，并列出第三方组件各自的许可证。',
          },
          {
            q: '能阻止安装 AI 助手吗？',
            a: '按 README，卸载后 FlyMD 不会再自动安装。',
          },
          {
            q: '支持 iPhone 或 iPad 吗？',
            a: '发布页和官网都未找到 iOS 版本。',
          },
          {
            q: '在哪里反馈问题？',
            a: '在 [GitHub Issues](https://github.com/flyhunterl/flymd/issues)；README 还列出了 Telegram 群和 QQ 群。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你想要一款小巧、开源、扩展丰富的 Markdown 编辑器，并接受它的 AI 是在线服务，FlyMD 适合你。如果 AI 必须在自己的电脑上运行，它就不太合适：免费模式经过项目方服务器，本地模型用法没有文档。在用 AI 处理私密笔记之前，请卸载助手，或接入你信任的服务。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[flyhunterl/flymd 的 README](https://github.com/flyhunterl/flymd/blob/main/README.en.md)、发布记录与提交记录，2026年12月25日读取。',
          '[FlyMD 官网](https://flymd.llingfei.com/)及其文档页和捐助页，2026年12月25日读取。',
          '[AI 助手源代码](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-assistant/main.js)与[语义搜索源代码](https://github.com/flyhunterl/flymd/blob/main/public/plugins/flymd-RAG/main.js)，2026年12月25日读取。',
          '[PDF 扩展源代码](https://github.com/flyhunterl/flymd/blob/main/public/plugins/pdf2doc/main.js)与 [LICENSE](https://github.com/flyhunterl/flymd/blob/main/LICENSE)，2026年12月25日读取。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[NoteGen 评测](/zh/power-local-llm/notegen-review) — 可自选服务商的 Markdown 笔记。',
          '[QOwnNotes 评测](/zh/power-local-llm/qownnotes-review) — AI 可选的纯文本笔记。',
          '[Tolaria 评测](/zh/power-local-llm/tolaria-review) — 用 Git 管理的 Markdown 笔记库。',
          '[SilverBullet 评测](/zh/power-local-llm/silverbullet-review) — 可编写脚本的 Markdown 知识库。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整清单。',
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
    title: 'مراجعة FlyMD: الذكاء الاصطناعي المجاني ليس محليًا',
    seoTitle: 'مراجعة FlyMD: الذكاء الاصطناعي المجاني ليس محليًا',
    intro: 'FlyMD محرر Markdown ينشره [flyhunterl](https://github.com/flyhunterl/flymd) على GitHub. تبقى ملفاتك على جهازك، لكن مساعد الذكاء الاصطناعي الجاهز للاستخدام خدمة عبر الإنترنت. تستند هذه المراجعة إلى الموقع الرسمي وملف README والشيفرة المصدرية كما قرأناها في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum تطبيق FlyMD ولم يختبره.',
    metaDescription: 'مراجعة FlyMD: محرر Markdown مفتوح المصدر يمر ذكاؤه المجاني عبر خادم المشروع. دعم النماذج المحلية والتنزيل والإضافات المدفوعة والتحفظات.',
    twitterDescription: 'يحفظ FlyMD ملفاتك محليًا، لكن وضع الذكاء الاصطناعي المجاني خدمة سحابية. ما تُظهره الشيفرة وما يبقى مجهولًا.',
    audience: 'من يبحث عن محرر Markdown بميزات ذكاء اصطناعي ويريد معرفة ما يعمل على حاسوبه وما يرسل النص إلى خادم.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة FlyMD',
    targetKeywords: [
      'مراجعة flymd',
      'محرر markdown flymd',
      'مساعد الذكاء الاصطناعي flymd',
      'flymd ollama',
      'خصوصية flymd',
      'محرر markdown بالذكاء الاصطناعي',
      'تنزيل flymd',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**FlyMD محرر Markdown برخصة GPL-3.0 لأنظمة Windows وmacOS وLinux وAndroid يحفظ المستندات ملفاتٍ على جهازك.** **لكن الذكاء الاصطناعي المجاني المدمج فيه ليس ذكاءً اصطناعيًا محليًا: فالشيفرة المصدرية ترسل هذه الطلبات إلى خادم يديره المشروع.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكن استخدام FlyMD دون إرسال النص إلى خادم؟',
        answer: 'في الكتابة والتحرير نعم، إذ يصف ملف README المحرر بأنه محلي أولًا. أما ميزات الذكاء الاصطناعي فمختلفة: تستدعي خدمة عبر الإنترنت ما لم تضبط نقطة وصول أخرى.',
        bullets: [
          'يعمل التحرير دون أي ميزة ذكاء اصطناعي.',
          'ميزات الذكاء الاصطناعي إضافات يمكنك إزالتها.',
          'البحث الدلالي في ملاحظاتك متوقف إلى أن تفعّله.',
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
        label: 'قبل تثبيت FlyMD',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو FlyMD؟',
        anchor: 'what-is-flymd',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'إلى أين يذهب نصك',
        anchor: 'ai-data-flow',
      },
      {
        label: 'السعر والترخيص',
        anchor: 'price-and-license',
      },
      {
        label: 'ما تعذّر علينا التحقق منه',
        anchor: 'what-we-could-not-verify',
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
            text: 'FlyMD محرر Markdown مفتوح المصدر تعتمد ميزاته الاختيارية للذكاء الاصطناعي في معظمها على خدمات عبر الإنترنت.',
          },
          {
            type: 'plain-terms',
            text: 'ملاحظاتك ملفات عادية على حاسوبك، وسؤال الذكاء الاصطناعي المدمج عنها يرسل النص خارج الجهاز.',
          },
        ],
        items: [
          'الصيانة: الإصدار 1.4.5 مؤرخ في 30 نوفمبر 2026 وآخر تعديل في المستودع في 4 ديسمبر 2026، فلا داعي لتحذير من مشروع متروك.',
          'النماذج المحلية: لم نجد ذكرًا لـ Ollama أو LM Studio في README ولا في الشيفرة التي بحثنا فيها.',
          'البحث في الملاحظات: يحتاج البحث الدلالي إلى خدمة تضمين لا يوفرها وضع الدردشة المجاني.',
          'الإضافات: تحليل PDF عالي الدقة ومحرك الروايات بالذكاء الاصطناعي خدمتان محسوبتا الاستهلاك تُدفعان على حدة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم يثبّت PromptQuorum تطبيق FlyMD ولم يشغّله ولم يفحص حركته الشبكية. ما يرد عن سلوكه مأخوذ من README والموقع والشيفرة كما قرأناها في 25 ديسمبر 2026.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت FlyMD',
        content: '**تحقّق من إعدادات الذكاء الاصطناعي قبل لصق أي محتوى خاص في FlyMD.**',
        items: [
          'أول تشغيل: بحسب [الشيفرة المصدرية](https://github.com/flyhunterl/flymd/blob/main/src/extensions/coreExtensions.ts)، وكما يذكر README أيضًا، تُثبَّت إضافة المساعد من GitHub ما لم تكن قد أزلتها.',
          'قيد معروف: يذكر [README](https://github.com/flyhunterl/flymd/blob/main/README.en.md) أن نسخة macOS غير موثّقة لدى Apple، فقد يعدّها النظام تالفة.',
          'الشبكة: يذكر README «صفر اتصال في الخلفية»، والشيفرة التي قرأناها تجلب أيضًا [ملف إعلانات](https://github.com/flyhunterl/flymd/blob/main/src/core/onlineAnnouncements.ts) من موقع المشروع وتتحقق من التحديثات على GitHub بعد البدء، ويمكن إيقاف التحقق من التحديثات.',
          'البدائل: يوثّق [NoteGen](/ar/power-local-llm/notegen-review) دعم Ollama وLM Studio، ويقدّم [QOwnNotes](/ar/power-local-llm/qownnotes-review) ذكاءً اصطناعيًا اختياريًا يشمل النماذج المحلية.',
          'ما تضيفه هذه الصفحة: مسار نصك في كل وضع، والإضافات التي تكلّف مالًا.',
        ],
        note: 'قرأناه في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum تطبيق FlyMD ولم يختبره.',
      },
      overview: {
        id: 'what-is-flymd',
        title: 'ما هو FlyMD؟',
        content: [
          '**FlyMD، واسمه بالصينية 飞速MarkDown، محرر Markdown مبني على Tauri.** يوفّر عرض الشيفرة وعرض التحرير المنسّق، والتبويبات، والمخطط، والبحث في النص الكامل، والتصدير إلى PDF وDOCX.',
          'تأتي وظائف أخرى في صورة إضافات من متجر مدمج، منها مزامنة WebDAV وسجل Git والروابط العكسية وعرض الرسم البياني والنشر إلى Typecho أو WordPress أو Halo. ويذكر [README](https://github.com/flyhunterl/flymd/blob/main/README.en.md) أن الوضع المحمول يحفظ الإعدادات في مجلد البرنامج.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**التنزيل مجاني من صفحة الإصدارات على GitHub.**',
        ],
        columns: [
          'المنصة',
          'التنزيل',
        ],
        rows: [
          {
            'المنصة': 'Windows',
            'التنزيل': '[مثبّت أو ملف ZIP محمول](https://github.com/flyhunterl/flymd/releases/latest)، وكذلك `winget install flyhunterl.FlyMD`',
          },
          {
            'المنصة': 'macOS',
            'التنزيل': '[ملف DMG شامل](https://github.com/flyhunterl/flymd/releases/latest) لمعالجات Intel وApple Silicon',
          },
          {
            'المنصة': 'Linux',
            'التنزيل': '[AppImage أو DEB](https://github.com/flyhunterl/flymd/releases/latest) وحزمة AUR باسم `flymd`',
          },
          {
            'المنصة': 'Android (تجريبي)',
            'التنزيل': '[إصدارات APK](https://github.com/flyhunterl/flymd/releases?q=android&expanded=true)',
          },
          {
            'المنصة': 'الموقع',
            'التنزيل': '[flymd.llingfei.com](https://flymd.llingfei.com/)',
          },
          {
            'المنصة': 'الشيفرة المصدرية',
            'التنزيل': '[GitHub](https://github.com/flyhunterl/flymd)',
          },
          {
            'المنصة': 'سياسة الخصوصية',
            'التنزيل': 'لم نجد صفحة خصوصية في الموقع',
          },
        ],
        note: 'إصدار سطح المكتب الحالي 1.4.5 ونُشر في 30 نوفمبر 2026. استُبدل ملف AppImage في 4 ديسمبر، يوم تعديل يصلح تعطلًا عند بدء التشغيل على Linux مع X11. وأحدث نسخة تجريبية لنظام Android وجدناها، 0.1.6، تعود إلى يناير 2026. تتوفر الواجهة بالصينية والإنجليزية.',
      },
      aiData: {
        id: 'ai-data-flow',
        title: 'إلى أين يذهب نصك',
        content: [
          '**تبدأ [شيفرة المساعد](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-assistant/main.js) في وضع «مجاني».** في هذا الوضع تذهب الطلبات إلى وسيط على flymd.llingfei.com، وتذكر [الصفحة الرئيسية](https://flymd.llingfei.com/) أن SiliconFlow تقدّم الخدمة المجانية. ولم نجد توثيقًا لما يخزّنه الوسيط.',
          'يقبل الوضع المخصّص عنوانًا أساسيًا متوافقًا مع OpenAI ومفتاح API واسم نموذج، وتتوقف الشيفرة إذا كان حقل المفتاح فارغًا. قد يعمل خادم على حاسوبك بهذه الطريقة، لكن المشروع لا يوثّق ذلك ولم نختبره.',
          '[إضافة البحث الدلالي](https://github.com/flyhunterl/flymd/blob/main/public/plugins/flymd-RAG/main.js) متوقفة افتراضيًا. تأخذ التضمينات من مزوّدك المخصّص أو من نقطة وصول منفصلة يجوز ترك مفتاحها فارغًا أو من وسيط على موقع المشروع، ولا تعمل مع وضع المساعد المجاني. ويُكتب الفهرس داخل مكتبة ملاحظاتك.',
          'يستخدم [تفريغ الصوت](https://github.com/flyhunterl/flymd/blob/main/src/extensions/speechTranscribe.ts) في التطبيق افتراضيًا وسيطًا على موقع المشروع أيضًا. وترسل [إضافة MinerU](https://github.com/flyhunterl/flymd/blob/main/public/plugins/mineru/main.js) الاختيارية المستندات إلى mineru.net.',
        ],
      },
      costs: {
        id: 'price-and-license',
        title: 'السعر والترخيص',
        content: [
          '**المحرر مجاني، وبعض الإضافات تبيع رصيد استخدام.**',
        ],
        columns: [
          'البند',
          'التكلفة',
        ],
        rows: [
          {
            'البند': 'المحرر',
            'التكلفة': 'مجاني، GPL-3.0',
          },
          {
            'البند': 'وضع الذكاء المجاني',
            'التكلفة': 'بلا رسوم، مع حدود للمعدل',
          },
          {
            'البند': 'تحليل PDF عالي الدقة',
            'التكلفة': '3 يوانات لكل 100 صفحة، 5 لكل 200، 12 لكل 500',
          },
          {
            'البند': 'محرك الروايات',
            'التكلفة': 'رصيد يُشترى برموز بطاقات',
          },
        ],
        note: 'أسعار الصفحات واردة في [شيفرة الإضافة](https://github.com/flyhunterl/flymd/blob/main/public/plugins/pdf2doc/main.js) وتُدفع برمز QR من Alipay. ويعمل [محرك الروايات](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-novel/main.js) على خادم للمشروع. رخصة [LICENSE](https://github.com/flyhunterl/flymd/blob/main/LICENSE) هي GPL-3.0 ويذكر README أن الاستخدام التجاري مسموح، بينما تتحدث [صفحة التبرع](https://flymd.llingfei.com/donate.html) عن استخدام مجاني للأغراض غير الربحية. اسأل المطوّر إن كان ذلك يهمك.',
      },
      limits: {
        id: 'what-we-could-not-verify',
        title: 'ما تعذّر علينا التحقق منه',
        items: [
          '**التعامل مع البيانات.** لم نجد سياسة خصوصية أو مدة احتفاظ أو بيانات شركة تخص خادم المشروع.',
          '**النماذج المحلية.** لم نختبر ما إذا كان خادم نماذج محلي يعمل في الوضع المخصّص.',
          '**الأداء.** يذكر README أرقامًا لزمن البدء والذاكرة، ولم نقس أيًّا منها.',
          '**التوقيع الرقمي على Windows.** لم نجد أي إفادة بشأنه.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'السعر / الرخصة',
          'الفرق الأهم',
        ],
        rows: [
          {
            'التطبيق': '[QOwnNotes](/ar/power-local-llm/qownnotes-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الرخصة': 'مجاني / GPL-2.0',
            'الفرق الأهم': 'ملاحظات نصية ومزامنة Nextcloud وذكاء اختياري',
          },
          {
            'التطبيق': '[NoteGen](/ar/power-local-llm/notegen-review)',
            'المنصات': 'Mac, Windows, Linux, iOS, Android',
            'السعر / الرخصة': 'مجاني / GPL-3.0',
            'الفرق الأهم': 'تضبط مزوّد الذكاء بنفسك، ومنه المحلي',
          },
          {
            'التطبيق': '[Tolaria](/ar/power-local-llm/tolaria-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الرخصة': 'مجاني / AGPL-3.0',
            'الفرق الأهم': 'خزنة ملاحظات مع Git تتصل بوكلاء أو نماذج',
          },
          {
            'التطبيق': '[SilverBullet](/ar/power-local-llm/silverbullet-review)',
            'المنصات': 'Mac وWindows وLinux واستضافة ذاتية',
            'السعر / الرخصة': 'مجاني جزئيًا / خادم MIT',
            'الفرق الأهم': 'بحث دلالي محلي اختياري وقابلية البرمجة',
          },
        ],
        note: 'قارن الشروط الحالية لكل تطبيق في صفحته؛ ولم نختبر أيًّا منها مقابل FlyMD.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل FlyMD مفتوح المصدر؟',
            a: 'نعم. يحمل المستودع إشعار GPL-3.0 ويسرد مكوّنات الأطراف الأخرى برخصها.',
          },
          {
            q: 'هل يمكنني منع تثبيت المساعد؟',
            a: 'بحسب README لا يعيد FlyMD تثبيته تلقائيًا بعد إلغاء تثبيته.',
          },
          {
            q: 'هل يعمل على iPhone أو iPad؟',
            a: 'لم نجد نسخة iOS في الإصدارات ولا في الموقع.',
          },
          {
            q: 'أين أبلّغ عن المشكلات؟',
            a: 'عبر [بلاغات GitHub](https://github.com/flyhunterl/flymd/issues)، ويذكر README أيضًا مجموعة على Telegram وأخرى على QQ.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب FlyMD من يريد محرر Markdown صغيرًا مفتوح المصدر كثير الإضافات ويتعامل مع ذكائه الاصطناعي بوصفه خدمة عبر الإنترنت. وهو أضعف خيارًا إذا وجب أن يعمل الذكاء الاصطناعي على حاسوبك: فالوضع المجاني يمر بخادم المشروع، واستخدام النماذج المحلية غير موثّق. قبل استخدام الذكاء الاصطناعي على ملاحظات خاصة، أزل المساعد أو وجّهه إلى خدمة تثق بها.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[ملف README لمشروع flyhunterl/flymd](https://github.com/flyhunterl/flymd/blob/main/README.en.md) والإصدارات والتعديلات، قرئت في 25 ديسمبر 2026.',
          '[موقع FlyMD](https://flymd.llingfei.com/) مع صفحتي التوثيق والتبرع، قرئ في 25 ديسمبر 2026.',
          '[شيفرة المساعد](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-assistant/main.js) و[شيفرة البحث الدلالي](https://github.com/flyhunterl/flymd/blob/main/public/plugins/flymd-RAG/main.js)، قرئتا في 25 ديسمبر 2026.',
          '[شيفرة إضافة PDF](https://github.com/flyhunterl/flymd/blob/main/public/plugins/pdf2doc/main.js) و[LICENSE](https://github.com/flyhunterl/flymd/blob/main/LICENSE)، قرئتا في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة NoteGen](/ar/power-local-llm/notegen-review) — ملاحظات Markdown مع المزوّد الذي تختاره.',
          '[مراجعة QOwnNotes](/ar/power-local-llm/qownnotes-review) — ملاحظات نصية مع ذكاء اختياري.',
          '[مراجعة Tolaria](/ar/power-local-llm/tolaria-review) — خزنة Markdown مدعومة بـ Git.',
          '[مراجعة SilverBullet](/ar/power-local-llm/silverbullet-review) — قاعدة معرفة Markdown قابلة للبرمجة.',
          '[دليل برامج النماذج اللغوية المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.',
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
    title: 'FlyMD 리뷰: 내장 무료 AI는 로컬 AI가 아닙니다',
    seoTitle: 'FlyMD 리뷰: 내장 무료 AI는 로컬 AI가 아닙니다',
    intro: 'FlyMD는 [flyhunterl](https://github.com/flyhunterl/flymd)이 GitHub에 공개한 Markdown 편집기입니다. 파일은 기기에 남지만, 바로 쓸 수 있는 AI 도우미는 온라인 서비스입니다. 이 리뷰는 2026년 12월 25일에 읽은 공식 사이트, README, 소스 코드를 바탕으로 하며, PromptQuorum은 FlyMD를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'FlyMD 리뷰: 오픈소스 Markdown 편집기이지만 무료 AI는 프로젝트 서버를 거칩니다. 로컬 모델 지원, 다운로드, 유료 확장, 주의할 점을 정리했습니다.',
    twitterDescription: 'FlyMD는 파일을 로컬에 두지만 무료 AI 모드는 클라우드 서비스입니다. 소스 코드가 보여 주는 것과 남는 의문을 정리합니다.',
    audience: 'AI 기능이 있는 Markdown 편집기를 찾으며, 무엇이 내 컴퓨터에서 실행되고 무엇이 서버로 전송되는지 알아야 하는 사람.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'FlyMD 리뷰',
    targetKeywords: [
      'flymd 리뷰',
      'flymd 마크다운 편집기',
      'flymd ai 도우미',
      'flymd ollama',
      'flymd 개인정보',
      'ai 마크다운 편집기',
      'flymd 다운로드',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**FlyMD는 문서를 기기의 파일로 저장하는 GPL-3.0 라이선스의 Windows, macOS, Linux, Android용 Markdown 편집기입니다.** **다만 내장 무료 AI는 로컬 AI가 아닙니다. 소스 코드상 해당 요청은 프로젝트가 운영하는 서버로 전송됩니다.**',
    quickAnswerTop: {
      ko: {
        question: '텍스트를 서버로 보내지 않고 FlyMD를 쓸 수 있습니까?',
        answer: '글쓰기와 편집은 가능합니다. README는 이 편집기를 로컬 우선으로 설명합니다. AI 기능은 다르며, 다른 엔드포인트를 설정하지 않으면 온라인 서비스를 호출합니다.',
        bullets: [
          'AI 기능 없이도 편집할 수 있습니다.',
          'AI 기능은 제거할 수 있는 확장으로 제공됩니다.',
          '노트의 의미 검색은 직접 켜기 전까지 꺼져 있습니다.',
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
        label: 'FlyMD 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'FlyMD란',
        anchor: 'what-is-flymd',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '텍스트가 가는 곳',
        anchor: 'ai-data-flow',
      },
      {
        label: '가격과 라이선스',
        anchor: 'price-and-license',
      },
      {
        label: '확인하지 못한 사항',
        anchor: 'what-we-could-not-verify',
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
            text: 'FlyMD는 선택형 AI 기능 대부분이 온라인 서비스에 의존하는 오픈소스 Markdown 편집기입니다.',
          },
          {
            type: 'plain-terms',
            text: '노트는 컴퓨터의 일반 파일이지만, 내장 AI에게 물으면 해당 텍스트가 외부로 전송됩니다.',
          },
        ],
        items: [
          '유지 관리: 1.4.5 버전은 2026년 11월 30일, 마지막 커밋은 2026년 12월 4일이므로 방치 경고 대상이 아닙니다.',
          '로컬 모델: README와 검색한 코드에서 Ollama나 LM Studio 언급을 찾지 못했습니다.',
          '노트 검색: 의미 검색에는 임베딩 서비스가 필요하며 무료 채팅 모드로는 제공되지 않습니다.',
          '부가 기능: 고정밀 PDF 분석과 AI 소설 엔진은 별도로 비용을 내는 종량제 서비스입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 FlyMD를 설치하거나 실행하지 않았고 네트워크 통신도 검사하지 않았습니다. 동작에 관한 설명은 2026년 12월 25일에 읽은 README, 사이트, 소스 코드에 근거합니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'FlyMD 설치 전에',
        content: '**비공개 내용을 붙여 넣기 전에 FlyMD의 AI 설정을 확인하십시오.**',
        items: [
          '첫 실행: [소스 코드](https://github.com/flyhunterl/flymd/blob/main/src/extensions/coreExtensions.ts)에 따르면(README에도 안내되어 있듯) 삭제하지 않은 한 AI 도우미 확장이 GitHub에서 설치됩니다.',
          '알려진 제한: [README](https://github.com/flyhunterl/flymd/blob/main/README.en.md)는 macOS 빌드가 Apple 공증을 받지 않아 "손상됨"으로 표시될 수 있다고 안내합니다.',
          '네트워크: README는 "백그라운드 통신 없음"이라고 적고 있으며, 확인한 코드는 추가로 시작 후 프로젝트 사이트에서 [공지 파일](https://github.com/flyhunterl/flymd/blob/main/src/core/onlineAnnouncements.ts)을 받고 GitHub에서 업데이트를 확인합니다. 업데이트 확인은 끌 수 있습니다.',
          '대안: [NoteGen](/ko/power-local-llm/notegen-review)은 Ollama와 LM Studio를 문서화하며, [QOwnNotes](/ko/power-local-llm/qownnotes-review)는 로컬 모델을 포함한 선택형 AI를 제공합니다.',
          '이 페이지가 더하는 것: AI 모드별 텍스트 경로와 유료 확장 목록.',
        ],
        note: '2026년 12월 25일 확인. PromptQuorum은 FlyMD를 설치하거나 시험하지 않았습니다.',
      },
      overview: {
        id: 'what-is-flymd',
        title: 'FlyMD란',
        content: [
          '**FlyMD(중국어 이름 飞速MarkDown)는 Tauri로 만든 Markdown 편집기입니다.** 소스 보기와 서식 편집 보기, 탭, 개요, 전체 텍스트 검색, PDF와 DOCX 내보내기를 제공합니다.',
          '그 밖의 기능은 내장 마켓의 확장으로 추가합니다. WebDAV 동기화, Git 기록, 백링크, 그래프 보기, Typecho·WordPress·Halo 게시 등이 있습니다. [README](https://github.com/flyhunterl/flymd/blob/main/README.en.md)에 따르면 포터블 모드는 설정을 프로그램 폴더에 저장합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**GitHub 릴리스 페이지에서 무료로 내려받을 수 있습니다.**',
        ],
        columns: [
          '플랫폼',
          '다운로드',
        ],
        rows: [
          {
            '플랫폼': 'Windows',
            '다운로드': '[설치 파일 또는 포터블 ZIP](https://github.com/flyhunterl/flymd/releases/latest), `winget install flyhunterl.FlyMD`도 가능',
          },
          {
            '플랫폼': 'macOS',
            '다운로드': '[유니버설 DMG](https://github.com/flyhunterl/flymd/releases/latest), Intel 및 Apple Silicon',
          },
          {
            '플랫폼': 'Linux',
            '다운로드': '[AppImage 또는 DEB](https://github.com/flyhunterl/flymd/releases/latest), AUR 패키지 `flymd`',
          },
          {
            '플랫폼': 'Android(베타)',
            '다운로드': '[APK 릴리스](https://github.com/flyhunterl/flymd/releases?q=android&expanded=true)',
          },
          {
            '플랫폼': '웹사이트',
            '다운로드': '[flymd.llingfei.com](https://flymd.llingfei.com/)',
          },
          {
            '플랫폼': '소스 코드',
            '다운로드': '[GitHub](https://github.com/flyhunterl/flymd)',
          },
          {
            '플랫폼': '개인정보처리방침',
            '다운로드': '웹사이트에서 해당 페이지를 찾지 못함',
          },
        ],
        note: '현재 데스크톱 버전은 2026년 11월 30일에 배포된 1.4.5입니다. AppImage 파일은 Linux X11 시작 충돌을 고친 커밋과 같은 12월 4일에 교체되었습니다. 확인한 최신 Android 베타 0.1.6은 2026년 1월 버전입니다. 화면 언어는 중국어와 영어뿐이며 한국어는 없습니다.',
      },
      aiData: {
        id: 'ai-data-flow',
        title: '텍스트가 가는 곳',
        content: [
          '**[AI 도우미 코드](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-assistant/main.js)는 "무료" 모드로 시작합니다.** 이 모드의 요청은 flymd.llingfei.com의 프록시로 가며, [첫 페이지](https://flymd.llingfei.com/)는 무료 서비스를 SiliconFlow가 제공한다고 밝힙니다. 프록시가 무엇을 저장하는지는 확인한 범위에서 문서화되어 있지 않습니다.',
          '사용자 지정 모드는 OpenAI 호환 기본 URL, API 키, 모델 이름을 받습니다. 키 칸이 비어 있으면 코드가 중단됩니다. 내 컴퓨터의 서버도 이 방식으로 동작할 수 있으나, 프로젝트가 문서화하지 않았고 당사도 시험하지 않았습니다.',
          '[의미 검색 확장](https://github.com/flyhunterl/flymd/blob/main/public/plugins/flymd-RAG/main.js)은 기본적으로 꺼져 있습니다. 임베딩은 사용자 지정 제공업체, 키를 비워 둘 수 있는 별도 엔드포인트, 또는 프로젝트 사이트의 프록시에서 가져오며, 도우미의 무료 모드에서는 동작하지 않습니다. 색인은 노트 보관함 안에 기록됩니다.',
          '앱의 [음성 받아쓰기](https://github.com/flyhunterl/flymd/blob/main/src/extensions/speechTranscribe.ts)도 기본적으로 프로젝트 사이트의 프록시를 사용합니다. 선택형 [MinerU 확장](https://github.com/flyhunterl/flymd/blob/main/public/plugins/mineru/main.js)은 문서를 mineru.net으로 보냅니다.',
        ],
      },
      costs: {
        id: 'price-and-license',
        title: '가격과 라이선스',
        content: [
          '**편집기는 무료이며 일부 확장은 사용량을 판매합니다.**',
        ],
        columns: [
          '항목',
          '비용',
        ],
        rows: [
          {
            '항목': '편집기',
            '비용': '무료, GPL-3.0',
          },
          {
            '항목': '무료 AI 모드',
            '비용': '요금 없음, 속도 제한 있음',
          },
          {
            '항목': '고정밀 PDF 분석',
            '비용': '100쪽 3위안, 200쪽 5위안, 500쪽 12위안',
          },
          {
            '항목': 'AI 소설 엔진',
            '비용': '카드 코드로 잔액 구매',
          },
        ],
        note: '쪽당 요금은 [확장 소스](https://github.com/flyhunterl/flymd/blob/main/public/plugins/pdf2doc/main.js)에 적혀 있으며 Alipay QR 코드로 결제합니다. [소설 엔진](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-novel/main.js)은 프로젝트 서버에서 동작합니다. [LICENSE](https://github.com/flyhunterl/flymd/blob/main/LICENSE)는 GPL-3.0이고 README는 상업적 사용을 허용한다고 밝히지만, 사이트의 [후원 페이지](https://flymd.llingfei.com/donate.html)는 비영리 목적의 무료 사용을 말합니다. 중요하다면 관리자에게 확인하십시오.',
      },
      limits: {
        id: 'what-we-could-not-verify',
        title: '확인하지 못한 사항',
        items: [
          '**데이터 처리.** 프로젝트 서버에 대한 개인정보처리방침, 보관 기간, 회사 정보를 찾지 못했습니다.',
          '**로컬 모델.** 사용자 지정 모드에서 로컬 모델 서버가 동작하는지는 시험하지 않았습니다.',
          '**성능.** README는 시작 시간과 메모리 수치를 제시하지만 당사는 측정하지 않았습니다.',
          '**Windows 코드 서명.** 관련 설명을 찾지 못했습니다.',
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
            '앱': '[QOwnNotes](/ko/power-local-llm/qownnotes-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / GPL-2.0',
            '주요 차이': '일반 텍스트 노트, Nextcloud 동기화, AI 선택',
          },
          {
            '앱': '[NoteGen](/ko/power-local-llm/notegen-review)',
            '플랫폼': 'Mac, Windows, Linux, iOS, Android',
            '가격 / 라이선스': '무료 / GPL-3.0',
            '주요 차이': 'AI 제공업체를 직접 설정, 로컬 포함',
          },
          {
            '앱': '[Tolaria](/ko/power-local-llm/tolaria-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '주요 차이': 'Git 기반 노트 보관함에 AI 에이전트·모델 연결',
          },
          {
            '앱': '[SilverBullet](/ko/power-local-llm/silverbullet-review)',
            '플랫폼': 'Mac, Windows, Linux, 자체 호스팅',
            '가격 / 라이선스': '부분 유료 / 서버 MIT',
            '주요 차이': '선택형 로컬 의미 검색, 스크립트 가능',
          },
        ],
        note: '각 앱의 최신 조건은 해당 페이지에서 확인하십시오. FlyMD와의 비교 시험은 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'FlyMD는 오픈소스입니까?',
            a: '예. 저장소에 GPL-3.0 고지가 있고 외부 구성 요소는 각자의 라이선스와 함께 나열되어 있습니다.',
          },
          {
            q: 'AI 도우미 설치를 막을 수 있습니까?',
            a: 'README에 따르면 한 번 삭제하면 FlyMD가 자동으로 다시 설치하지 않습니다.',
          },
          {
            q: 'iPhone이나 iPad에서 쓸 수 있습니까?',
            a: '릴리스와 웹사이트에서 iOS 빌드를 찾지 못했습니다.',
          },
          {
            q: '문제는 어디에 알립니까?',
            a: '[GitHub 이슈](https://github.com/flyhunterl/flymd/issues)에 올리면 됩니다. README에는 Telegram 및 QQ 그룹도 안내되어 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'FlyMD는 확장이 많은 작은 오픈소스 Markdown 편집기를 원하고 그 AI를 온라인 서비스로 받아들이는 사람에게 맞습니다. AI가 내 컴퓨터에서 실행되어야 한다면 적합하지 않습니다. 무료 모드는 프로젝트 서버를 거치고, 로컬 모델 사용법은 문서에 없습니다. 비공개 노트에 AI를 쓰기 전에 도우미를 삭제하거나 신뢰하는 서비스에 연결하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[flyhunterl/flymd의 README](https://github.com/flyhunterl/flymd/blob/main/README.en.md), 릴리스와 커밋, 2026년 12월 25일 확인.',
          '[FlyMD 웹사이트](https://flymd.llingfei.com/)의 문서 및 후원 페이지, 2026년 12월 25일 확인.',
          '[AI 도우미 소스](https://github.com/flyhunterl/flymd/blob/main/public/plugins/ai-assistant/main.js)와 [의미 검색 소스](https://github.com/flyhunterl/flymd/blob/main/public/plugins/flymd-RAG/main.js), 2026년 12월 25일 확인.',
          '[PDF 확장 소스](https://github.com/flyhunterl/flymd/blob/main/public/plugins/pdf2doc/main.js)와 [LICENSE](https://github.com/flyhunterl/flymd/blob/main/LICENSE), 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[NoteGen 리뷰](/ko/power-local-llm/notegen-review) — 제공업체를 고를 수 있는 Markdown 노트.',
          '[QOwnNotes 리뷰](/ko/power-local-llm/qownnotes-review) — 선택형 AI를 갖춘 텍스트 노트.',
          '[Tolaria 리뷰](/ko/power-local-llm/tolaria-review) — Git 기반 Markdown 보관함.',
          '[SilverBullet 리뷰](/ko/power-local-llm/silverbullet-review) — 스크립트가 가능한 Markdown 지식 베이스.',
          '[로컬 LLM 소프트웨어 목록](/ko/directory) — 로컬 AI 도구 전체 카탈로그.',
        ],
      },
    },
  },
}
