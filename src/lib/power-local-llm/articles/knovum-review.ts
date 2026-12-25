// Knovum Review: local-first desktop knowledge workspace (madebyzan/knovum, MIT).
// Slug: knovum-review
// Sources (all read 2026-12-25, no hands-on testing): knovum.app (privacy, download, llms.txt), README, LICENSE,
// cloudflare/analytics/README.md, src-tauri/src/desktop/analytics.rs, release v0.6.2 (2026-12-21), commits on main 2026-12-22.
// No impressum or terms found: no HQ country. No founder badge.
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
    theme: 'Productivity & Knowledge Tools',
    originalSource: 'https://knovum.app',
    nugget: {
      angle: 'daily analytics ping is on by default',
      fact: 'The desktop app sends one daily usage ping with a hashed installation ID unless the user switches it off in Settings → About.',
      sourceUrl: 'https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md',
      readDate: '2026-12-25',
    },
    title: 'Knovum Review: Cited Answers, and a Daily Analytics Ping',
    seoTitle: 'Knovum Review: Cited Answers, and a Daily Analytics Ping',
    intro: '[Knovum](https://knovum.app) is a desktop workspace that collects notes, PDFs, web pages and recordings on a canvas and answers questions with links back to the source. This review is based on the official site and repository, read on 25 December 2026; PromptQuorum has not installed or tested Knovum.',
    metaDescription: 'Knovum review: a free local-first workspace for notes, PDFs and recordings with cited answers. A daily usage ping is on until you switch it off.',
    twitterDescription: 'Knovum review: local-first knowledge workspace with cited answers; a daily usage ping is on by default.',
    audience: 'People who want their research library on their own computer and need to know what still goes over the network.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'knovum review',
    targetKeywords: [
      'knovum review',
      'knovum',
      'knovum app',
      'knovum privacy',
      'local-first knowledge workspace',
      'knovum ollama',
      'knovum vs notebooklm',
    ],
    current_models_mentioned: [
      'Whisper',
      'Qwen3',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
      'Windows x64',
    ],
    leadAnswerBlock: '**Knovum is a free, MIT-licensed desktop workspace for macOS and Windows that keeps your library on your own disk.** **Search and transcription can run locally; answers need a model you connect, either a local endpoint such as Ollama or a cloud provider.**',
    quickAnswerTop: {
      en: {
        question: 'Does Knovum keep everything on your computer?',
        answer: 'The library, search index and backups stay local, per the maker. A cloud model receives the context you send it, and a daily usage ping is on until you turn it off.',
        bullets: [
          'Desktop app for macOS 14 or later and 64-bit Windows 10 or later.',
          'Free and open source under the MIT licence.',
          'Works with Ollama or other OpenAI-compatible endpoints.',
          'Daily usage ping can be disabled in Settings → About.',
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
        label: 'Before You Install Knovum',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Knovum?',
        anchor: 'what-is-knovum',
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
            text: 'Knovum is a local-first desktop app that gathers your sources on a canvas and answers questions about them with citations.',
          },
          {
            type: 'plain-terms',
            text: 'You drop in documents, links and recordings, arrange them, and ask questions; each answer points back to the page or timestamp it used.',
          },
        ],
        items: [
          'Maintenance: the latest release is 0.6.2 of 21 December 2026 and the repository had new commits on 22 December 2026, so no stale-project warning applies.',
          'Licence: MIT; no account and no Knovum cloud, per the maker.',
          'Telemetry: one daily ping with a hashed installation ID, on by default.',
          'Maker: the GitHub account madebyzan; no country is shown because no legal notice was found.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review rests on the maker’s pages and the repository, read on 25 December 2026. PromptQuorum has not run Knovum, so the quality of its search, citations and transcripts is not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Knovum',
        content: '**Know about the usage ping, the unsigned installers and the missing Linux build before you install.**',
        items: [
          'Not up front: a daily usage ping is enabled on first launch; the [analytics notes](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md) say you can turn it off in Settings → About.',
          'Known limit: builds are not yet notarized by Apple or signed for Windows, per the [download page](https://knovum.app/download), so the system asks you to confirm the first launch.',
          'Platforms: the same page lists Linux and Windows on ARM as not supported yet.',
          'Alternatives: [Open Notebook](/power-local-llm/open-notebook-review) for a self-hosted server, [SurfSense](/power-local-llm/surfsense-review) for a research app with Linux builds, or [SiYuan](/power-local-llm/siyuan-review) for notes on mobile too.',
          'What this page adds: what stays local, what goes out and how to switch the ping off.',
        ],
        note: 'Read on 25 December 2026.',
      },
      overview: {
        id: 'what-is-knovum',
        title: 'What Is Knovum?',
        content: [
          '**Knovum brings notes, saved web pages and videos, recordings, PDFs, Office files, images and code into one space on an infinite canvas.** You can link claims to evidence, search by keyword or meaning and ask a connected model about the material.',
          'A built-in agent and a local MCP server let compatible agents read or change a space, with access levels you set. The code is at [madebyzan/knovum](https://github.com/madebyzan/knovum).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Download an installer from the site or GitHub, or use Homebrew on macOS.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'macOS',
            'How to get it': '[Download page](https://knovum.app/download) for Apple Silicon and Intel, or `brew install --cask madebyzan/knovum/knovum`',
          },
          {
            Option: 'Windows',
            'How to get it': '[64-bit installer](https://knovum.app/download)',
          },
          {
            Option: 'Website',
            'How to get it': '[knovum.app](https://knovum.app)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[knovum.app/privacy](https://knovum.app/privacy)',
          },
          {
            Option: 'Licence',
            'How to get it': '[MIT](https://github.com/madebyzan/knovum/blob/main/LICENSE)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub](https://github.com/madebyzan/knovum)',
          },
        ],
        note: 'Updates after the first install are delivered in the app and checked against the release signature, per the maker.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**You need a recent Mac or a 64-bit Windows PC; a model is only needed for answers and generation.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'macOS',
            'What the sources say': 'macOS 14 or later, Apple Silicon or Intel',
          },
          {
            Item: 'Windows',
            'What the sources say': 'Windows 10 version 2004 or later, x64',
          },
          {
            Item: 'AI model',
            'What the sources say': 'Ollama or another OpenAI-compatible endpoint, or a cloud provider with your own key',
          },
          {
            Item: 'Downloads',
            'What the sources say': 'On-device models are fetched on first use, so an internet connection is needed then',
          },
          {
            Item: 'Memory',
            'What the sources say': 'No minimum RAM figure was found in the sources',
          },
        ],
        note: 'Larger on-device models need more memory and disk space than the app itself.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**The items below come from the README and website; none has been tested.**',
        ],
        items: [
          '**Cited answers.** Citations lead back to a PDF page, a time range in a recording or a heading in a note.',
          '**Local search.** Keyword and meaning-based search run on your machine.',
          '**On-device media.** Transcription with Whisper, speaker labels, OCR and speech synthesis run locally once models are downloaded.',
          '**Voice cloning.** The speech studio can clone voices; use only voices you have permission to use.',
          '**Export.** Notes can be exported to DOCX, PDF, PPTX, HTML, Markdown and plain text, and canvases to JSON Canvas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Your library stays in local application data; cloud use depends on the model and agent you choose.** The maker says a cloud model receives only the context needed for the task, under that provider’s terms.',
          'The [privacy page](https://knovum.app/privacy) describes one anonymous daily ping to count active installs, without file names, prompts or stored IP addresses. The README’s local-first section does not mention it.',
          'The [analytics notes](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md) say it is on by default, can be disabled in Settings → About, and that records older than 90 days are deleted.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum did not capture network traffic from the app.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Network behaviour.** The ping and provider traffic were not observed.',
          '**Accuracy.** Citations, search and transcription are untested here.',
          '**Next version.** The main branch [removed the video editor](https://github.com/madebyzan/knovum/commits/main) after release 0.6.2, so later versions may differ.',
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
            App: '[Open Notebook](/power-local-llm/open-notebook-review)',
            Platforms: 'Windows, macOS, Linux (Docker)',
            'Price / license': 'Free / MIT',
            'Key difference': 'Self-hosted notebook server with an API',
          },
          {
            App: '[SurfSense](/power-local-llm/surfsense-review)',
            Platforms: 'Windows, macOS, Linux',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Research workspace with cited answers',
          },
          {
            App: '[SiYuan](/power-local-llm/siyuan-review)',
            Platforms: 'Windows, macOS, Linux, iOS, Android',
            'Price / license': 'Free app, paid sync / AGPL-3.0',
            'Key difference': 'Block-based notes with mobile apps',
          },
        ],
        note: 'Check each project’s own page for current terms; none was tested against Knovum.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Knovum free?',
            a: 'Yes. It is published under the MIT licence; cloud model providers bill their own usage.',
          },
          {
            q: 'Does Knovum work offline?',
            a: 'The maker says editing, search, transcription and OCR work offline once their models are downloaded; cloud answers need a connection.',
          },
          {
            q: 'Can I use Ollama?',
            a: 'Yes, the README lists Ollama and any OpenAI-compatible endpoint.',
          },
          {
            q: 'How do I turn off the usage ping?',
            a: 'Open Settings → About and disable usage analytics; the choice is kept across restarts, per the repository.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Knovum suits people who want sources, a canvas and cited answers in one desktop app on macOS or Windows. Switch off the usage ping if you do not want it, and look elsewhere if you need Linux or a signed installer today.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Knovum repository and README](https://github.com/madebyzan/knovum), read 25 December 2026.',
          '[Release v0.6.2](https://github.com/madebyzan/knovum/releases/tag/v0.6.2), 21 December 2026.',
          '[Privacy page](https://knovum.app/privacy) and [download page](https://knovum.app/download).',
          '[Desktop analytics notes](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md) and [licence](https://github.com/madebyzan/knovum/blob/main/LICENSE).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Open Notebook](/power-local-llm/open-notebook-review) — a self-hosted notebook for sources and chat.',
          '[SurfSense](/power-local-llm/surfsense-review) — a research workspace with cited answers.',
          '[SiYuan](/power-local-llm/siyuan-review) — a local-first block notes app.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Knovum Review: Cited Answers, and a Daily Analytics Ping',
      description: 'Knovum review: a free local-first workspace for notes, PDFs and recordings with cited answers. A daily usage ping is on until you switch it off.',
      url: 'https://www.promptquorum.com/power-local-llm/knovum-review',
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
        audienceType: 'People choosing a local-first research and notes workspace',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Knovum',
        },
        {
          '@type': 'Thing',
          name: 'Local-first knowledge workspace',
        },
        {
          '@type': 'Thing',
          name: 'Document chat',
        },
        {
          '@type': 'Thing',
          name: 'Note-taking',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/knovum-review',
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
          name: 'Knovum Review',
          item: 'https://www.promptquorum.com/power-local-llm/knovum-review',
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
    title: 'Knovum Review: Belegte Antworten und ein täglicher Ping',
    seoTitle: 'Knovum Review: Belegte Antworten und ein täglicher Ping',
    intro: '[Knovum](https://knovum.app) ist eine Desktop-Arbeitsfläche, die Notizen, PDFs, Webseiten und Aufnahmen auf einem Canvas sammelt und Fragen mit Verweisen auf die Quelle beantwortet. Diese Rezension stützt sich auf die offizielle Website und das Repository, gelesen am 25. Dezember 2026; PromptQuorum hat Knovum weder installiert noch getestet.',
    metaDescription: 'Knovum Review: kostenloser lokaler Arbeitsbereich für Notizen, PDFs und Aufnahmen mit belegten Antworten. Ein täglicher Nutzungs-Ping ist aktiv.',
    twitterDescription: 'Knovum Review: lokaler Wissensbereich mit belegten Antworten; ein täglicher Nutzungs-Ping ist voreingestellt.',
    audience: 'Menschen, die ihre Recherchebibliothek auf dem eigenen Rechner wollen und wissen müssen, was trotzdem ins Netz geht.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'knovum review',
    targetKeywords: [
      'knovum review',
      'knovum',
      'knovum app',
      'knovum datenschutz',
      'lokaler wissensspeicher',
      'knovum ollama',
      'knovum vs notebooklm',
    ],
    current_models_mentioned: [
      'Whisper',
      'Qwen3',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
      'Windows x64',
    ],
    leadAnswerBlock: '**Knovum ist eine kostenlose, MIT-lizenzierte Desktop-App für macOS und Windows, die Ihre Bibliothek auf der eigenen Festplatte hält.** **Suche und Transkription können lokal laufen; Antworten brauchen ein angebundenes Modell, lokal wie Ollama oder bei einem Cloud-Anbieter.**',
    quickAnswerTop: {
      de: {
        question: 'Bleibt bei Knovum alles auf dem eigenen Rechner?',
        answer: 'Bibliothek, Suchindex und Sicherungen bleiben laut Hersteller lokal. Ein Cloud-Modell erhält den gesendeten Kontext, und ein täglicher Nutzungs-Ping ist aktiv, bis Sie ihn abschalten.',
        bullets: [
          'Desktop-App für macOS 14 oder neuer und 64-Bit-Windows 10 oder neuer.',
          'Kostenlos und quelloffen unter MIT-Lizenz.',
          'Funktioniert mit Ollama oder anderen OpenAI-kompatiblen Endpunkten.',
          'Nutzungs-Ping in den Einstellungen → Info abschaltbar.',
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
        label: 'Vor der Installation von Knovum',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Knovum?',
        anchor: 'what-is-knovum',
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
        label: 'Von den Quellen belegte Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Was wir nicht überprüfen konnten',
        anchor: 'who-should-not-use',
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
            text: 'Knovum ist eine lokal ausgerichtete Desktop-App, die Quellen auf einem Canvas bündelt und Fragen dazu mit Belegen beantwortet.',
          },
          {
            type: 'plain-terms',
            text: 'Sie legen Dokumente, Links und Aufnahmen ab, ordnen sie und stellen Fragen; jede Antwort verweist auf Seite oder Zeitstempel.',
          },
        ],
        items: [
          'Pflege: Die neueste Version ist 0.6.2 vom 21. Dezember 2026, und das Repository hatte am 22. Dezember 2026 neue Commits; kein Warnhinweis für veraltete Projekte.',
          'Lizenz: MIT; laut Hersteller kein Konto und keine Knovum-Cloud.',
          'Telemetrie: ein täglicher Ping mit gehashter Installations-ID, voreingestellt aktiv.',
          'Hersteller: das GitHub-Konto madebyzan; kein Land angegeben, weil kein Impressum gefunden wurde.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Herstellerseiten und Repository, gelesen am 25. Dezember 2026. PromptQuorum hat Knovum nicht ausgeführt; Suche, Belege und Transkripte werden nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Knovum',
        content: '**Beachten Sie vor der Installation den Nutzungs-Ping, die unsignierten Installer und die fehlende Linux-Version.**',
        items: [
          'Nicht sofort sichtbar: Ein täglicher Nutzungs-Ping ist ab dem ersten Start aktiv; laut [Analytics-Notizen](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md) lässt er sich unter Einstellungen → Info abschalten.',
          'Bekannte Grenze: Laut [Download-Seite](https://knovum.app/download) sind die Builds noch nicht bei Apple notarisiert und unter Windows nicht signiert; das System fragt beim ersten Start nach.',
          'Plattformen: Linux und Windows auf ARM werden laut derselben Seite noch nicht unterstützt.',
          'Alternativen: [Open Notebook](/de/power-local-llm/open-notebook-review) als selbst gehosteter Server, [SurfSense](/de/power-local-llm/surfsense-review) als Recherche-App mit Linux-Version oder [SiYuan](/de/power-local-llm/siyuan-review) für Notizen auch mobil.',
          'Was diese Seite ergänzt: was lokal bleibt, was nach außen geht und wie man den Ping abschaltet.',
        ],
        note: 'Gelesen am 25. Dezember 2026.',
      },
      overview: {
        id: 'what-is-knovum',
        title: 'Was ist Knovum?',
        content: [
          '**Knovum führt Notizen, gespeicherte Webseiten und Videos, Aufnahmen, PDFs, Office-Dateien, Bilder und Code in einem Bereich auf einem endlosen Canvas zusammen.** Sie verknüpfen Aussagen mit Belegen, suchen nach Stichwort oder Bedeutung und befragen ein angebundenes Modell.',
          'Ein eingebauter Agent und ein lokaler MCP-Server erlauben kompatiblen Agenten Lese- oder Schreibzugriff in von Ihnen gesetzten Stufen. Der Code liegt unter [madebyzan/knovum](https://github.com/madebyzan/knovum).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Installer von der Website oder GitHub laden, unter macOS auch per Homebrew.**',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'macOS',
            Bezug: '[Download-Seite](https://knovum.app/download) für Apple Silicon und Intel oder `brew install --cask madebyzan/knovum/knovum`',
          },
          {
            Option: 'Windows',
            Bezug: '[64-Bit-Installer](https://knovum.app/download)',
          },
          {
            Option: 'Website',
            Bezug: '[knovum.app](https://knovum.app)',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezug: '[knovum.app/privacy](https://knovum.app/privacy)',
          },
          {
            Option: 'Lizenz',
            Bezug: '[MIT](https://github.com/madebyzan/knovum/blob/main/LICENSE)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[GitHub](https://github.com/madebyzan/knovum)',
          },
        ],
        note: 'Spätere Updates kommen laut Hersteller in der App und werden gegen die Release-Signatur geprüft.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Sie brauchen einen neueren Mac oder einen 64-Bit-Windows-PC; ein Modell ist nur für Antworten und Erzeugung nötig.**',
        ],
        columns: [
          'Punkt',
          'Angaben der Quellen',
        ],
        rows: [
          {
            Punkt: 'macOS',
            'Angaben der Quellen': 'macOS 14 oder neuer, Apple Silicon oder Intel',
          },
          {
            Punkt: 'Windows',
            'Angaben der Quellen': 'Windows 10 Version 2004 oder neuer, x64',
          },
          {
            Punkt: 'KI-Modell',
            'Angaben der Quellen': 'Ollama oder ein anderer OpenAI-kompatibler Endpunkt oder ein Cloud-Anbieter mit eigenem Schlüssel',
          },
          {
            Punkt: 'Downloads',
            'Angaben der Quellen': 'Lokale Modelle werden bei der ersten Nutzung geladen, dafür ist Internet nötig',
          },
          {
            Punkt: 'Arbeitsspeicher',
            'Angaben der Quellen': 'Die Quellen nennen keine Mindestgröße',
          },
        ],
        note: 'Größere lokale Modelle brauchen mehr Speicher und Plattenplatz als die App selbst.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen belegte Funktionen',
        content: [
          '**Die folgenden Punkte stammen aus README und Website; keiner wurde getestet.**',
        ],
        items: [
          '**Belegte Antworten.** Zitate führen zur PDF-Seite, zum Zeitabschnitt einer Aufnahme oder zur Überschrift einer Notiz.',
          '**Lokale Suche.** Stichwort- und Bedeutungssuche laufen auf Ihrem Rechner.',
          '**Medien auf dem Gerät.** Transkription mit Whisper, Sprechererkennung, OCR und Sprachsynthese laufen nach dem Modell-Download lokal.',
          '**Stimmklonen.** Das Sprachstudio kann Stimmen klonen; verwenden Sie nur Stimmen, für die Sie die Erlaubnis haben.',
          '**Export.** Notizen lassen sich als DOCX, PDF, PPTX, HTML, Markdown und Text ausgeben, Canvases als JSON Canvas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Ihre Bibliothek liegt in lokalen Anwendungsdaten; Cloud-Nutzung hängt vom gewählten Modell und Agenten ab.** Laut Hersteller erhält ein Cloud-Modell nur den für die Aufgabe nötigen Kontext, zu den Bedingungen des Anbieters.',
          'Die [Datenschutzseite](https://knovum.app/privacy) beschreibt einen anonymen täglichen Ping zum Zählen aktiver Installationen, ohne Dateinamen, Prompts oder gespeicherte IP-Adressen. Der Abschnitt zum lokalen Betrieb im README erwähnt ihn nicht.',
          'Laut [Analytics-Notizen](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md) ist er voreingestellt aktiv, unter Einstellungen → Info abschaltbar, und Einträge älter als 90 Tage werden gelöscht.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat keinen Netzwerkverkehr der App aufgezeichnet.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Netzwerkverhalten.** Ping und Anbieterverkehr wurden nicht beobachtet.',
          '**Genauigkeit.** Belege, Suche und Transkription sind hier ungeprüft.',
          '**Nächste Version.** Der Hauptzweig hat nach Version 0.6.2 den [Videoeditor entfernt](https://github.com/madebyzan/knovum/commits/main); spätere Versionen können abweichen.',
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
          'Hauptunterschied',
        ],
        rows: [
          {
            App: '[Open Notebook](/de/power-local-llm/open-notebook-review)',
            Plattformen: 'Windows, macOS, Linux (Docker)',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Selbst gehosteter Notebook-Server mit API',
          },
          {
            App: '[SurfSense](/de/power-local-llm/surfsense-review)',
            Plattformen: 'Windows, macOS, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            Hauptunterschied: 'Recherche-Arbeitsbereich mit belegten Antworten',
          },
          {
            App: '[SiYuan](/de/power-local-llm/siyuan-review)',
            Plattformen: 'Windows, macOS, Linux, iOS, Android',
            'Preis / Lizenz': 'App kostenlos, Sync kostenpflichtig / AGPL-3.0',
            Hauptunterschied: 'Blockbasierte Notizen mit Mobil-Apps',
          },
        ],
        note: 'Aktuelle Bedingungen auf den Projektseiten prüfen; keines wurde gegen Knovum getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist Knovum kostenlos?',
            a: 'Ja. Es steht unter MIT-Lizenz; Cloud-Modellanbieter rechnen ihre Nutzung selbst ab.',
          },
          {
            q: 'Funktioniert Knovum offline?',
            a: 'Laut Hersteller laufen Bearbeiten, Suche, Transkription und OCR nach dem Modell-Download offline; Cloud-Antworten brauchen eine Verbindung.',
          },
          {
            q: 'Kann ich Ollama nutzen?',
            a: 'Ja, das README nennt Ollama und jeden OpenAI-kompatiblen Endpunkt.',
          },
          {
            q: 'Wie schalte ich den Nutzungs-Ping ab?',
            a: 'Unter Einstellungen → Info die Nutzungsanalyse deaktivieren; laut Repository bleibt die Wahl über Neustarts erhalten.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Knovum passt zu Menschen, die Quellen, Canvas und belegte Antworten in einer Desktop-App unter macOS oder Windows wollen. Schalten Sie den Ping ab, wenn Sie ihn nicht möchten, und wählen Sie anderes, wenn Sie heute Linux oder einen signierten Installer brauchen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Knovum-Repository und README](https://github.com/madebyzan/knovum), gelesen am 25. Dezember 2026.',
          '[Release v0.6.2](https://github.com/madebyzan/knovum/releases/tag/v0.6.2), 21. Dezember 2026.',
          '[Datenschutzseite](https://knovum.app/privacy) und [Download-Seite](https://knovum.app/download).',
          '[Notizen zur Desktop-Analyse](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md) und [Lizenz](https://github.com/madebyzan/knovum/blob/main/LICENSE).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Open Notebook](/de/power-local-llm/open-notebook-review) — ein selbst gehostetes Notebook für Quellen und Chat.',
          '[SurfSense](/de/power-local-llm/surfsense-review) — ein Recherche-Arbeitsbereich mit belegten Antworten.',
          '[SiYuan](/de/power-local-llm/siyuan-review) — eine lokale Block-Notiz-App.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der Katalog lokaler KI-Werkzeuge.',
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
    title: 'Avis Knovum : réponses sourcées et un ping quotidien',
    seoTitle: 'Avis Knovum : réponses sourcées et un ping quotidien',
    intro: '[Knovum](https://knovum.app) est un espace de travail de bureau qui rassemble notes, PDF, pages web et enregistrements sur un canevas et répond aux questions avec des renvois vers la source. Cet avis repose sur le site officiel et le dépôt, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Knovum.',
    metaDescription: 'Avis Knovum : un espace local gratuit pour notes, PDF et enregistrements avec réponses sourcées. Un ping d’usage quotidien est actif par défaut.',
    twitterDescription: 'Avis Knovum : espace de connaissances local avec réponses sourcées ; un ping d’usage quotidien est activé par défaut.',
    audience: 'Les personnes qui veulent garder leur bibliothèque de recherche sur leur ordinateur et savoir ce qui passe quand même par le réseau.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis knovum',
    targetKeywords: [
      'avis knovum',
      'knovum',
      'application knovum',
      'knovum confidentialité',
      'base de connaissances locale',
      'knovum ollama',
      'knovum vs notebooklm',
    ],
    current_models_mentioned: [
      'Whisper',
      'Qwen3',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
      'Windows x64',
    ],
    leadAnswerBlock: '**Knovum est une application de bureau gratuite sous licence MIT pour macOS et Windows, qui garde votre bibliothèque sur votre disque.** **La recherche et la transcription peuvent tourner en local ; les réponses demandent un modèle connecté, local comme Ollama ou chez un fournisseur cloud.**',
    quickAnswerTop: {
      fr: {
        question: 'Knovum garde-t-il tout sur votre ordinateur ?',
        answer: 'La bibliothèque, l’index et les sauvegardes restent en local, selon l’éditeur. Un modèle cloud reçoit le contexte envoyé, et un ping d’usage quotidien est actif tant que vous ne le coupez pas.',
        bullets: [
          'Application de bureau pour macOS 14 ou plus récent et Windows 10 64 bits ou plus récent.',
          'Gratuit et open source sous licence MIT.',
          'Compatible avec Ollama ou d’autres points d’accès compatibles OpenAI.',
          'Ping d’usage désactivable dans Réglages → À propos.',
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
        label: 'Avant d’installer Knovum',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Knovum ?',
        anchor: 'what-is-knovum',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Prérequis',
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
        label: 'Ce que nous n’avons pas pu vérifier',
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
            text: 'Knovum est une application de bureau centrée sur le local qui réunit vos sources sur un canevas et répond avec des citations.',
          },
          {
            type: 'plain-terms',
            text: 'Vous déposez documents, liens et enregistrements, les organisez, puis posez des questions ; chaque réponse renvoie à la page ou à l’horodatage.',
          },
        ],
        items: [
          'Maintenance : la dernière version est la 0.6.2 du 21 décembre 2026 et le dépôt a reçu des commits le 22 décembre 2026 ; aucun avertissement de projet délaissé.',
          'Licence : MIT ; ni compte ni cloud Knovum, selon l’éditeur.',
          'Télémétrie : un ping quotidien avec un identifiant d’installation haché, actif par défaut.',
          'Éditeur : le compte GitHub madebyzan ; aucun pays indiqué faute de mentions légales trouvées.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis repose sur les pages de l’éditeur et le dépôt, lus le 25 décembre 2026. PromptQuorum n’a pas exécuté Knovum ; la qualité de la recherche, des citations et des transcriptions n’est pas évaluée.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Knovum',
        content: '**Avant d’installer, notez le ping d’usage, les installateurs non signés et l’absence de version Linux.**',
        items: [
          'Pas visible d’emblée : un ping d’usage quotidien est actif dès le premier lancement ; les [notes d’analyse](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md) indiquent qu’il se coupe dans Réglages → À propos.',
          'Limite connue : selon la [page de téléchargement](https://knovum.app/download), les versions ne sont pas encore notarisées par Apple ni signées sous Windows ; le système demande une confirmation au premier lancement.',
          'Plateformes : la même page indique que Linux et Windows sur ARM ne sont pas encore pris en charge.',
          'Alternatives : [Open Notebook](/fr/power-local-llm/open-notebook-review) pour un serveur auto-hébergé, [SurfSense](/fr/power-local-llm/surfsense-review) pour la recherche avec une version Linux, ou [SiYuan](/fr/power-local-llm/siyuan-review) pour des notes aussi sur mobile.',
          'Ce que cette page ajoute : ce qui reste local, ce qui sort et comment couper le ping.',
        ],
        note: 'Lu le 25 décembre 2026.',
      },
      overview: {
        id: 'what-is-knovum',
        title: 'Qu’est-ce que Knovum ?',
        content: [
          '**Knovum réunit notes, pages web et vidéos enregistrées, enregistrements, PDF, fichiers Office, images et code dans un espace sur un canevas infini.** Vous reliez des affirmations à des preuves, cherchez par mot-clé ou par sens et interrogez un modèle connecté.',
          'Un agent intégré et un serveur MCP local permettent à des agents compatibles de lire ou modifier un espace selon les droits que vous fixez. Le code est sur [madebyzan/knovum](https://github.com/madebyzan/knovum).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Téléchargez un installateur sur le site ou GitHub, ou passez par Homebrew sur macOS.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'macOS',
            'Comment l’obtenir': '[Page de téléchargement](https://knovum.app/download) pour Apple Silicon et Intel, ou `brew install --cask madebyzan/knovum/knovum`',
          },
          {
            Option: 'Windows',
            'Comment l’obtenir': '[Installateur 64 bits](https://knovum.app/download)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[knovum.app](https://knovum.app)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[knovum.app/privacy](https://knovum.app/privacy)',
          },
          {
            Option: 'Licence',
            'Comment l’obtenir': '[MIT](https://github.com/madebyzan/knovum/blob/main/LICENSE)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub](https://github.com/madebyzan/knovum)',
          },
        ],
        note: 'Les mises à jour suivantes arrivent dans l’application et sont vérifiées avec la signature de la version, selon l’éditeur.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Prérequis',
        content: [
          '**Il faut un Mac récent ou un PC Windows 64 bits ; un modèle n’est nécessaire que pour les réponses et la génération.**',
        ],
        columns: [
          'Élément',
          'Ce qu’indiquent les sources',
        ],
        rows: [
          {
            'Élément': 'macOS',
            'Ce qu’indiquent les sources': 'macOS 14 ou plus récent, Apple Silicon ou Intel',
          },
          {
            'Élément': 'Windows',
            'Ce qu’indiquent les sources': 'Windows 10 version 2004 ou plus récent, x64',
          },
          {
            'Élément': 'Modèle d’IA',
            'Ce qu’indiquent les sources': 'Ollama ou un autre point d’accès compatible OpenAI, ou un fournisseur cloud avec votre clé',
          },
          {
            'Élément': 'Téléchargements',
            'Ce qu’indiquent les sources': 'Les modèles locaux sont récupérés au premier usage, une connexion est alors nécessaire',
          },
          {
            'Élément': 'Mémoire',
            'Ce qu’indiquent les sources': 'Aucun minimum de RAM trouvé dans les sources',
          },
        ],
        note: 'Les grands modèles locaux demandent plus de mémoire et d’espace disque que l’application.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Les points ci-dessous viennent du README et du site ; aucun n’a été testé.**',
        ],
        items: [
          '**Réponses sourcées.** Les citations renvoient à une page PDF, à un passage d’enregistrement ou à un titre de note.',
          '**Recherche locale.** La recherche par mot-clé et par sens s’exécute sur votre machine.',
          '**Médias sur l’appareil.** Transcription Whisper, identification des locuteurs, OCR et synthèse vocale tournent en local après téléchargement des modèles.',
          '**Clonage de voix.** Le studio vocal peut cloner des voix ; n’utilisez que des voix pour lesquelles vous avez une autorisation.',
          '**Export.** Les notes s’exportent en DOCX, PDF, PPTX, HTML, Markdown et texte, les canevas en JSON Canvas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Votre bibliothèque reste dans les données locales de l’application ; le recours au cloud dépend du modèle et de l’agent choisis.** Selon l’éditeur, un modèle cloud ne reçoit que le contexte utile à la tâche, aux conditions du fournisseur.',
          'La [page de confidentialité](https://knovum.app/privacy) décrit un ping quotidien anonyme pour compter les installations actives, sans noms de fichiers, requêtes ni adresses IP conservées. La section « local-first » du README ne le mentionne pas.',
          'Les [notes d’analyse](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md) précisent qu’il est actif par défaut, désactivable dans Réglages → À propos, et que les données de plus de 90 jours sont supprimées.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a pas capturé le trafic réseau de l’application.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Réseau.** Le ping et les échanges avec les fournisseurs n’ont pas été observés.',
          '**Exactitude.** Citations, recherche et transcription ne sont pas testées ici.',
          '**Version suivante.** La branche principale a [retiré l’éditeur vidéo](https://github.com/madebyzan/knovum/commits/main) après la version 0.6.2 ; les versions ultérieures pourront différer.',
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
            Application: '[Open Notebook](/fr/power-local-llm/open-notebook-review)',
            Plateformes: 'Windows, macOS, Linux (Docker)',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Serveur de carnets auto-hébergé avec API',
          },
          {
            Application: '[SurfSense](/fr/power-local-llm/surfsense-review)',
            Plateformes: 'Windows, macOS, Linux',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'Espace de recherche avec réponses citées',
          },
          {
            Application: '[SiYuan](/fr/power-local-llm/siyuan-review)',
            Plateformes: 'Windows, macOS, Linux, iOS, Android',
            'Prix / licence': 'Application gratuite, synchro payante / AGPL-3.0',
            'Différence principale': 'Notes en blocs avec applications mobiles',
          },
        ],
        note: 'Vérifiez les conditions actuelles sur les pages des projets ; aucun n’a été comparé à Knovum par test.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Knovum est-il gratuit ?',
            a: 'Oui. Il est publié sous licence MIT ; les fournisseurs de modèles cloud facturent leur propre usage.',
          },
          {
            q: 'Knovum fonctionne-t-il hors ligne ?',
            a: 'Selon l’éditeur, édition, recherche, transcription et OCR fonctionnent hors ligne une fois les modèles téléchargés ; les réponses cloud exigent une connexion.',
          },
          {
            q: 'Puis-je utiliser Ollama ?',
            a: 'Oui, le README cite Ollama et tout point d’accès compatible OpenAI.',
          },
          {
            q: 'Comment couper le ping d’usage ?',
            a: 'Désactivez l’analyse d’usage dans Réglages → À propos ; selon le dépôt, le choix est conservé après redémarrage.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Knovum convient à qui veut sources, canevas et réponses citées dans une seule application sur macOS ou Windows. Coupez le ping si vous n’en voulez pas, et cherchez ailleurs s’il vous faut Linux ou un installateur signé aujourd’hui.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dépôt et README de Knovum](https://github.com/madebyzan/knovum), lus le 25 décembre 2026.',
          '[Version v0.6.2](https://github.com/madebyzan/knovum/releases/tag/v0.6.2), 21 décembre 2026.',
          '[Page de confidentialité](https://knovum.app/privacy) et [page de téléchargement](https://knovum.app/download).',
          '[Notes sur l’analyse de bureau](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md) et [licence](https://github.com/madebyzan/knovum/blob/main/LICENSE).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Open Notebook](/fr/power-local-llm/open-notebook-review) — un carnet auto-hébergé pour sources et discussion.',
          '[SurfSense](/fr/power-local-llm/surfsense-review) — un espace de recherche avec réponses citées.',
          '[SiYuan](/fr/power-local-llm/siyuan-review) — une application de notes en blocs, locale d’abord.',
          '[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue des outils d’IA locale.',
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
    title: 'Reseña de Knovum: respuestas citadas y un ping diario',
    seoTitle: 'Reseña de Knovum: respuestas citadas y un ping diario',
    intro: '[Knovum](https://knovum.app) es un espacio de trabajo de escritorio que reúne notas, PDF, páginas web y grabaciones en un lienzo y responde preguntas con enlaces a la fuente. Esta reseña se basa en el sitio oficial y el repositorio, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Knovum.',
    metaDescription: 'Reseña de Knovum: espacio local gratuito para notas, PDF y grabaciones con respuestas citadas. Un ping de uso diario viene activado de serie.',
    twitterDescription: 'Reseña de Knovum: espacio de conocimiento local con respuestas citadas; el ping de uso diario viene activado.',
    audience: 'Quienes quieren su biblioteca de investigación en su propio ordenador y saber qué sigue saliendo a la red.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña knovum',
    targetKeywords: [
      'reseña knovum',
      'knovum',
      'knovum app',
      'knovum privacidad',
      'base de conocimiento local',
      'knovum ollama',
      'knovum vs notebooklm',
    ],
    current_models_mentioned: [
      'Whisper',
      'Qwen3',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
      'Windows x64',
    ],
    leadAnswerBlock: '**Knovum es una aplicación de escritorio gratuita con licencia MIT para macOS y Windows que guarda su biblioteca en su propio disco.** **La búsqueda y la transcripción pueden ejecutarse en local; las respuestas necesitan un modelo conectado, local como Ollama o de un proveedor en la nube.**',
    quickAnswerTop: {
      es: {
        question: '¿Knovum lo guarda todo en su ordenador?',
        answer: 'La biblioteca, el índice y las copias quedan en local, según el desarrollador. Un modelo en la nube recibe el contexto enviado, y hay un ping de uso diario activo hasta que lo apague.',
        bullets: [
          'Aplicación de escritorio para macOS 14 o posterior y Windows 10 de 64 bits o posterior.',
          'Gratuita y de código abierto con licencia MIT.',
          'Funciona con Ollama u otros puntos de acceso compatibles con OpenAI.',
          'El ping de uso se desactiva en Ajustes → Acerca de.',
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
        label: 'Antes de instalar Knovum',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Knovum?',
        anchor: 'what-is-knovum',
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
        label: 'Funciones confirmadas por las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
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
            text: 'Knovum es una aplicación de escritorio centrada en lo local que reúne sus fuentes en un lienzo y responde con citas.',
          },
          {
            type: 'plain-terms',
            text: 'Añade documentos, enlaces y grabaciones, los ordena y pregunta; cada respuesta señala la página o el minuto utilizado.',
          },
        ],
        items: [
          'Mantenimiento: la última versión es la 0.6.2 del 21 de diciembre de 2026 y el repositorio tuvo cambios el 22 de diciembre de 2026; no hay aviso de proyecto parado.',
          'Licencia: MIT; sin cuenta ni nube de Knovum, según el desarrollador.',
          'Telemetría: un ping diario con un identificador de instalación cifrado mediante hash, activado de serie.',
          'Desarrollador: la cuenta de GitHub madebyzan; no se indica país porque no se encontró aviso legal.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en las páginas del desarrollador y el repositorio, leídos el 25 de diciembre de 2026. PromptQuorum no ha ejecutado Knovum, así que no valora la búsqueda, las citas ni las transcripciones.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Knovum',
        content: '**Antes de instalar, tenga en cuenta el ping de uso, los instaladores sin firma y la falta de versión para Linux.**',
        items: [
          'No se ve a primera vista: un ping de uso diario está activo desde el primer arranque; las [notas de analítica](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md) indican que se apaga en Ajustes → Acerca de.',
          'Límite conocido: según la [página de descarga](https://knovum.app/download), las compilaciones aún no están notarizadas por Apple ni firmadas en Windows, y el sistema pide confirmación al abrirlas.',
          'Plataformas: la misma página señala que Linux y Windows en ARM todavía no son compatibles.',
          'Alternativas: [Open Notebook](/es/power-local-llm/open-notebook-review) como servidor propio, [SurfSense](/es/power-local-llm/surfsense-review) para investigación con versión Linux o [SiYuan](/es/power-local-llm/siyuan-review) para notas también en el móvil.',
          'Lo que añade esta página: qué queda en local, qué sale y cómo apagar el ping.',
        ],
        note: 'Leído el 25 de diciembre de 2026.',
      },
      overview: {
        id: 'what-is-knovum',
        title: '¿Qué es Knovum?',
        content: [
          '**Knovum reúne notas, páginas web y vídeos guardados, grabaciones, PDF, archivos de Office, imágenes y código en un espacio sobre un lienzo infinito.** Puede enlazar afirmaciones con pruebas, buscar por palabra o significado y preguntar a un modelo conectado.',
          'Un agente integrado y un servidor MCP local permiten que agentes compatibles lean o cambien un espacio con los permisos que usted fije. El código está en [madebyzan/knovum](https://github.com/madebyzan/knovum).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: [
          '**Descargue un instalador del sitio o de GitHub, o use Homebrew en macOS.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'macOS',
            'Cómo conseguirlo': '[Página de descarga](https://knovum.app/download) para Apple Silicon e Intel, o `brew install --cask madebyzan/knovum/knovum`',
          },
          {
            'Opción': 'Windows',
            'Cómo conseguirlo': '[Instalador de 64 bits](https://knovum.app/download)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[knovum.app](https://knovum.app)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirlo': '[knovum.app/privacy](https://knovum.app/privacy)',
          },
          {
            'Opción': 'Licencia',
            'Cómo conseguirlo': '[MIT](https://github.com/madebyzan/knovum/blob/main/LICENSE)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[GitHub](https://github.com/madebyzan/knovum)',
          },
        ],
        note: 'Las actualizaciones posteriores llegan dentro de la aplicación y se verifican con la firma de la versión, según el desarrollador.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Hace falta un Mac reciente o un PC con Windows de 64 bits; el modelo solo es necesario para respuestas y generación.**',
        ],
        columns: [
          'Aspecto',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Aspecto: 'macOS',
            'Lo que dicen las fuentes': 'macOS 14 o posterior, Apple Silicon o Intel',
          },
          {
            Aspecto: 'Windows',
            'Lo que dicen las fuentes': 'Windows 10 versión 2004 o posterior, x64',
          },
          {
            Aspecto: 'Modelo de IA',
            'Lo que dicen las fuentes': 'Ollama u otro punto de acceso compatible con OpenAI, o un proveedor en la nube con su clave',
          },
          {
            Aspecto: 'Descargas',
            'Lo que dicen las fuentes': 'Los modelos locales se bajan en el primer uso y entonces hace falta conexión',
          },
          {
            Aspecto: 'Memoria',
            'Lo que dicen las fuentes': 'Las fuentes no indican un mínimo de RAM',
          },
        ],
        note: 'Los modelos locales grandes necesitan más memoria y disco que la propia aplicación.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Los puntos siguientes proceden del README y del sitio; ninguno se ha probado.**',
        ],
        items: [
          '**Respuestas citadas.** Las citas llevan a una página de PDF, un tramo de una grabación o un título de una nota.',
          '**Búsqueda local.** La búsqueda por palabra y por significado se ejecuta en su equipo.',
          '**Medios en el dispositivo.** Transcripción con Whisper, identificación de hablantes, OCR y síntesis de voz funcionan en local tras descargar los modelos.',
          '**Clonación de voz.** El estudio de voz puede clonar voces; use solo las voces para las que tenga permiso.',
          '**Exportación.** Las notas se exportan a DOCX, PDF, PPTX, HTML, Markdown y texto, y los lienzos a JSON Canvas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Su biblioteca queda en los datos locales de la aplicación; el uso de la nube depende del modelo y el agente que elija.** Según el desarrollador, un modelo en la nube solo recibe el contexto necesario, con las condiciones de ese proveedor.',
          'La [página de privacidad](https://knovum.app/privacy) describe un ping diario anónimo para contar instalaciones activas, sin nombres de archivo, consultas ni direcciones IP guardadas. El apartado sobre funcionamiento local del README no lo menciona.',
          'Las [notas de analítica](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md) dicen que viene activado, que se desactiva en Ajustes → Acerca de y que los registros de más de 90 días se borran.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no capturó el tráfico de red de la aplicación.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Red.** No se observaron el ping ni el tráfico con proveedores.',
          '**Precisión.** Citas, búsqueda y transcripción no se han probado aquí.',
          '**Próxima versión.** La rama principal [retiró el editor de vídeo](https://github.com/madebyzan/knovum/commits/main) tras la versión 0.6.2, así que versiones posteriores pueden diferir.',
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
          'Diferencia clave',
        ],
        rows: [
          {
            'Aplicación': '[Open Notebook](/es/power-local-llm/open-notebook-review)',
            Plataformas: 'Windows, macOS, Linux (Docker)',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Servidor de cuadernos propio con API',
          },
          {
            'Aplicación': '[SurfSense](/es/power-local-llm/surfsense-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia clave': 'Espacio de investigación con respuestas citadas',
          },
          {
            'Aplicación': '[SiYuan](/es/power-local-llm/siyuan-review)',
            Plataformas: 'Windows, macOS, Linux, iOS, Android',
            'Precio / licencia': 'App gratis, sincronización de pago / AGPL-3.0',
            'Diferencia clave': 'Notas por bloques con apps móviles',
          },
        ],
        note: 'Consulte las condiciones actuales en la página de cada proyecto; ninguno se ha probado frente a Knovum.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Knovum es gratis?',
            a: 'Sí. Se publica con licencia MIT; los proveedores de modelos en la nube cobran su propio uso.',
          },
          {
            q: '¿Funciona Knovum sin conexión?',
            a: 'Según el desarrollador, edición, búsqueda, transcripción y OCR funcionan sin conexión tras descargar los modelos; las respuestas en la nube necesitan red.',
          },
          {
            q: '¿Puedo usar Ollama?',
            a: 'Sí, el README menciona Ollama y cualquier punto de acceso compatible con OpenAI.',
          },
          {
            q: '¿Cómo apago el ping de uso?',
            a: 'Desactive la analítica de uso en Ajustes → Acerca de; según el repositorio, la elección se mantiene al reiniciar.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Knovum encaja con quien quiere fuentes, lienzo y respuestas citadas en una sola aplicación en macOS o Windows. Apague el ping si no lo quiere, y busque otra opción si hoy necesita Linux o un instalador firmado.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Repositorio y README de Knovum](https://github.com/madebyzan/knovum), leídos el 25 de diciembre de 2026.',
          '[Versión v0.6.2](https://github.com/madebyzan/knovum/releases/tag/v0.6.2), 21 de diciembre de 2026.',
          '[Página de privacidad](https://knovum.app/privacy) y [página de descarga](https://knovum.app/download).',
          '[Notas sobre la analítica de escritorio](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md) y [licencia](https://github.com/madebyzan/knovum/blob/main/LICENSE).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Open Notebook](/es/power-local-llm/open-notebook-review) — un cuaderno propio para fuentes y chat.',
          '[SurfSense](/es/power-local-llm/surfsense-review) — un espacio de investigación con respuestas citadas.',
          '[SiYuan](/es/power-local-llm/siyuan-review) — una app de notas por bloques, primero local.',
          '[Directorio de software LLM local](/es/directory) — el catálogo de herramientas de IA local.',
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
    title: 'Review do Knovum: respostas citadas e um ping diário',
    seoTitle: 'Review do Knovum: respostas citadas e um ping diário',
    intro: 'O [Knovum](https://knovum.app) é um espaço de trabalho para desktop que reúne notas, PDFs, páginas web e gravações em uma tela e responde perguntas com links para a fonte. Esta análise se baseia no site oficial e no repositório, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Knovum.',
    metaDescription: 'Review do Knovum: espaço local gratuito para notas, PDFs e gravações com respostas citadas. Um ping de uso diário vem ativado por padrão no app.',
    twitterDescription: 'Review do Knovum: espaço de conhecimento local com respostas citadas; o ping de uso diário vem ativado.',
    audience: 'Quem quer a biblioteca de pesquisa no próprio computador e precisa saber o que ainda vai para a rede.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'review knovum',
    targetKeywords: [
      'review knovum',
      'knovum',
      'knovum app',
      'knovum privacidade',
      'base de conhecimento local',
      'knovum ollama',
      'knovum vs notebooklm',
    ],
    current_models_mentioned: [
      'Whisper',
      'Qwen3',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
      'Windows x64',
    ],
    leadAnswerBlock: '**O Knovum é um aplicativo de desktop gratuito, com licença MIT, para macOS e Windows, que mantém sua biblioteca no seu disco.** **Busca e transcrição podem rodar localmente; as respostas precisam de um modelo conectado, local como o Ollama ou de um provedor em nuvem.**',
    quickAnswerTop: {
      pt: {
        question: 'O Knovum guarda tudo no seu computador?',
        answer: 'Biblioteca, índice e backups ficam locais, segundo o desenvolvedor. Um modelo em nuvem recebe o contexto enviado, e um ping de uso diário fica ativo até você desligar.',
        bullets: [
          'Aplicativo para macOS 14 ou posterior e Windows 10 de 64 bits ou posterior.',
          'Gratuito e de código aberto sob licença MIT.',
          'Funciona com Ollama ou outros endpoints compatíveis com OpenAI.',
          'O ping de uso pode ser desligado em Configurações → Sobre.',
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
        label: 'Antes de instalar o Knovum',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Knovum?',
        anchor: 'what-is-knovum',
      },
      {
        label: 'Onde obter',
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
            text: 'O Knovum é um aplicativo local-first que reúne suas fontes em uma tela e responde perguntas sobre elas com citações.',
          },
          {
            type: 'plain-terms',
            text: 'Você adiciona documentos, links e gravações, organiza e pergunta; cada resposta aponta a página ou o minuto usado.',
          },
        ],
        items: [
          'Manutenção: a versão mais recente é a 0.6.2, de 21 de dezembro de 2026, e o repositório recebeu commits em 22 de dezembro de 2026; não há alerta de projeto parado.',
          'Licença: MIT; sem conta e sem nuvem da Knovum, segundo o desenvolvedor.',
          'Telemetria: um ping diário com ID de instalação em hash, ativado por padrão.',
          'Desenvolvedor: a conta do GitHub madebyzan; nenhum país é indicado porque não foi encontrado aviso legal.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia nas páginas do desenvolvedor e no repositório, lidos em 25 de dezembro de 2026. A PromptQuorum não executou o Knovum, portanto não avalia busca, citações nem transcrições.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Knovum',
        content: '**Antes de instalar, saiba do ping de uso, dos instaladores sem assinatura e da falta de versão para Linux.**',
        items: [
          'Não fica evidente: um ping de uso diário está ativo desde a primeira abertura; as [notas de analytics](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md) dizem que ele pode ser desligado em Configurações → Sobre.',
          'Limite conhecido: segundo a [página de download](https://knovum.app/download), as versões ainda não são autenticadas pela Apple nem assinadas no Windows, e o sistema pede confirmação na primeira abertura.',
          'Plataformas: a mesma página informa que Linux e Windows em ARM ainda não são suportados.',
          'Alternativas: [Open Notebook](/pt/power-local-llm/open-notebook-review) como servidor próprio, [SurfSense](/pt/power-local-llm/surfsense-review) para pesquisa com versão Linux ou [SiYuan](/pt/power-local-llm/siyuan-review) para notas também no celular.',
          'O que esta página acrescenta: o que fica local, o que sai e como desligar o ping.',
        ],
        note: 'Lido em 25 de dezembro de 2026.',
      },
      overview: {
        id: 'what-is-knovum',
        title: 'O que é o Knovum?',
        content: [
          '**O Knovum junta notas, páginas e vídeos salvos, gravações, PDFs, arquivos do Office, imagens e código em um espaço sobre uma tela infinita.** Dá para ligar afirmações a evidências, buscar por palavra ou significado e perguntar a um modelo conectado.',
          'Um agente integrado e um servidor MCP local permitem que agentes compatíveis leiam ou alterem um espaço com as permissões que você definir. O código está em [madebyzan/knovum](https://github.com/madebyzan/knovum).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**Baixe um instalador no site ou no GitHub, ou use o Homebrew no macOS.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'macOS',
            'Como obter': '[Página de download](https://knovum.app/download) para Apple Silicon e Intel, ou `brew install --cask madebyzan/knovum/knovum`',
          },
          {
            'Opção': 'Windows',
            'Como obter': '[Instalador de 64 bits](https://knovum.app/download)',
          },
          {
            'Opção': 'Site oficial',
            'Como obter': '[knovum.app](https://knovum.app)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[knovum.app/privacy](https://knovum.app/privacy)',
          },
          {
            'Opção': 'Licença',
            'Como obter': '[MIT](https://github.com/madebyzan/knovum/blob/main/LICENSE)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub](https://github.com/madebyzan/knovum)',
          },
        ],
        note: 'As atualizações seguintes chegam pelo próprio aplicativo e são verificadas pela assinatura da versão, segundo o desenvolvedor.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**É preciso um Mac recente ou um PC com Windows de 64 bits; o modelo só é necessário para respostas e geração.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'macOS',
            'O que dizem as fontes': 'macOS 14 ou posterior, Apple Silicon ou Intel',
          },
          {
            Item: 'Windows',
            'O que dizem as fontes': 'Windows 10 versão 2004 ou posterior, x64',
          },
          {
            Item: 'Modelo de IA',
            'O que dizem as fontes': 'Ollama ou outro endpoint compatível com OpenAI, ou um provedor em nuvem com sua chave',
          },
          {
            Item: 'Downloads',
            'O que dizem as fontes': 'Os modelos locais são baixados no primeiro uso, o que exige internet',
          },
          {
            Item: 'Memória',
            'O que dizem as fontes': 'As fontes não indicam um mínimo de RAM',
          },
        ],
        note: 'Modelos locais grandes pedem mais memória e disco do que o próprio aplicativo.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Os itens abaixo vêm do README e do site; nenhum foi testado.**',
        ],
        items: [
          '**Respostas citadas.** As citações levam a uma página de PDF, a um trecho de gravação ou a um título de nota.',
          '**Busca local.** A busca por palavra e por significado roda na sua máquina.',
          '**Mídia no dispositivo.** Transcrição com Whisper, identificação de falantes, OCR e síntese de voz rodam localmente após o download dos modelos.',
          '**Clonagem de voz.** O estúdio de voz pode clonar vozes; use apenas vozes para as quais você tem permissão.',
          '**Exportação.** Notas saem em DOCX, PDF, PPTX, HTML, Markdown e texto, e telas em JSON Canvas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Sua biblioteca fica nos dados locais do aplicativo; o uso da nuvem depende do modelo e do agente escolhidos.** Segundo o desenvolvedor, um modelo em nuvem recebe só o contexto necessário, sob os termos daquele provedor.',
          'A [página de privacidade](https://knovum.app/privacy) descreve um ping diário anônimo para contar instalações ativas, sem nomes de arquivos, consultas ou endereços IP armazenados. A seção sobre uso local do README não o menciona.',
          'As [notas de analytics](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md) dizem que ele vem ativado, pode ser desligado em Configurações → Sobre e que registros com mais de 90 dias são apagados.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não capturou o tráfego de rede do aplicativo.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Rede.** O ping e o tráfego com provedores não foram observados.',
          '**Precisão.** Citações, busca e transcrição não foram testadas aqui.',
          '**Próxima versão.** O branch principal [removeu o editor de vídeo](https://github.com/madebyzan/knovum/commits/main) depois da versão 0.6.2, então versões futuras podem diferir.',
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
            Aplicativo: '[Open Notebook](/pt/power-local-llm/open-notebook-review)',
            Plataformas: 'Windows, macOS, Linux (Docker)',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Servidor de cadernos próprio com API',
          },
          {
            Aplicativo: '[SurfSense](/pt/power-local-llm/surfsense-review)',
            Plataformas: 'Windows, macOS, Linux',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Principal diferença': 'Espaço de pesquisa com respostas citadas',
          },
          {
            Aplicativo: '[SiYuan](/pt/power-local-llm/siyuan-review)',
            Plataformas: 'Windows, macOS, Linux, iOS, Android',
            'Preço / licença': 'App grátis, sincronização paga / AGPL-3.0',
            'Principal diferença': 'Notas em blocos com apps móveis',
          },
        ],
        note: 'Confira as condições atuais na página de cada projeto; nenhum foi testado contra o Knovum.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Knovum é gratuito?',
            a: 'Sim. Ele é publicado sob licença MIT; provedores de modelos em nuvem cobram o próprio uso.',
          },
          {
            q: 'O Knovum funciona offline?',
            a: 'Segundo o desenvolvedor, edição, busca, transcrição e OCR funcionam offline depois de baixados os modelos; respostas em nuvem exigem conexão.',
          },
          {
            q: 'Posso usar o Ollama?',
            a: 'Sim, o README cita o Ollama e qualquer endpoint compatível com OpenAI.',
          },
          {
            q: 'Como desligo o ping de uso?',
            a: 'Desative o analytics de uso em Configurações → Sobre; segundo o repositório, a escolha é mantida ao reiniciar.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Knovum serve a quem quer fontes, tela e respostas citadas em um único aplicativo no macOS ou Windows. Desligue o ping se não quiser e procure outra opção se hoje precisar de Linux ou de um instalador assinado.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Repositório e README do Knovum](https://github.com/madebyzan/knovum), lidos em 25 de dezembro de 2026.',
          '[Versão v0.6.2](https://github.com/madebyzan/knovum/releases/tag/v0.6.2), 21 de dezembro de 2026.',
          '[Página de privacidade](https://knovum.app/privacy) e [página de download](https://knovum.app/download).',
          '[Notas sobre o analytics do desktop](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md) e [licença](https://github.com/madebyzan/knovum/blob/main/LICENSE).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Open Notebook](/pt/power-local-llm/open-notebook-review) — um caderno próprio para fontes e conversa.',
          '[SurfSense](/pt/power-local-llm/surfsense-review) — um espaço de pesquisa com respostas citadas.',
          '[SiYuan](/pt/power-local-llm/siyuan-review) — um app de notas em blocos, local primeiro.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo de ferramentas de IA local.',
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
    title: 'Knovumレビュー：出典付きの回答と毎日の利用状況送信',
    seoTitle: 'Knovumレビュー：出典付きの回答と毎日の利用状況送信',
    intro: '[Knovum](https://knovum.app)は、ノート、PDF、Webページ、録音をキャンバスに集め、出典へのリンク付きで質問に答えるデスクトップ用の作業環境です。本レビューは2026年12月25日に公式サイトとリポジトリを読んだ内容に基づきます。PromptQuorumはKnovumをインストールもテストもしていません。',
    metaDescription: 'Knovumレビュー。ノート、PDF、録音を端末内に集め、出典付きで回答する無料アプリです。毎日の利用状況送信は、設定でオフにするまで有効です。データの流れと注意点も整理します。',
    twitterDescription: 'Knovumレビュー。出典付きで答えるローカル重視の知識アプリ。毎日の利用状況送信は初期状態でオンです。',
    audience: '調査資料を自分のPCに置きつつ、何がネットワークに出るのかを知りたい人向け。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'knovum レビュー',
    targetKeywords: [
      'knovum レビュー',
      'knovum',
      'knovum アプリ',
      'knovum プライバシー',
      'ローカル ナレッジ管理',
      'knovum ollama',
      'knovum notebooklm 比較',
    ],
    current_models_mentioned: [
      'Whisper',
      'Qwen3',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
      'Windows x64',
    ],
    leadAnswerBlock: '**KnovumはMITライセンスの無料デスクトップアプリで、macOSとWindowsで動き、ライブラリを自分のディスクに保存します。** **検索と文字起こしはローカルで実行できます。回答には、OllamaなどのローカルAIかクラウド事業者のモデル接続が必要です。**',
    quickAnswerTop: {
      ja: {
        question: 'Knovumはすべてを自分のPCに保存しますか？',
        answer: '開発元によると、ライブラリ、索引、バックアップはローカルに残ります。クラウドモデルには送った文脈が渡り、毎日の利用状況送信はオフにするまで有効です。',
        bullets: [
          'macOS 14以降と64ビット版Windows 10以降向けのデスクトップアプリ。',
          'MITライセンスの無料オープンソース。',
          'OllamaなどOpenAI互換のエンドポイントに対応。',
          '利用状況送信は「設定 → About」で停止できます。',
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
        label: 'Knovumを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Knovumとは',
        anchor: 'what-is-knovum',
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
        label: '出典で確認できる機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '確認できなかったこと',
        anchor: 'who-should-not-use',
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
            text: 'Knovumは、資料をキャンバスに集めて出典付きで質問に答える、ローカル重視のデスクトップアプリです。',
          },
          {
            type: 'plain-terms',
            text: '文書、リンク、録音を入れて整理し、質問します。回答はそれぞれ該当ページや時刻を示します。',
          },
        ],
        items: [
          '保守状況：最新版は2026年12月21日の0.6.2で、2026年12月22日にもコミットがあり、更新停止の警告は不要です。',
          'ライセンス：MIT。開発元によると、アカウントもKnovumのクラウドもありません。',
          'テレメトリ：ハッシュ化したインストールIDを含む毎日1回の送信が初期状態で有効です。',
          '開発元：GitHubアカウントmadebyzan。法的表記が見つからないため、国は記載しません。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本レビューは2026年12月25日に読んだ開発元のページとリポジトリに基づきます。PromptQuorumはKnovumを実行していないため、検索、出典、文字起こしの品質は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Knovumを入れる前に',
        content: '**インストール前に、利用状況送信、署名のないインストーラー、Linux版がないことを確認してください。**',
        items: [
          '分かりにくい点：毎日の利用状況送信は初回起動から有効です。[解析の説明](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md)によると「設定 → About」でオフにできます。',
          '既知の制限：[ダウンロードページ](https://knovum.app/download)によると、Appleの公証もWindows向け署名もまだなく、初回起動時に確認を求められます。',
          '対応環境：同じページでは、LinuxとARM版Windowsは未対応とされています。',
          '代替案：自前サーバーなら[Open Notebook](/ja/power-local-llm/open-notebook-review)、Linux版のある調査アプリなら[SurfSense](/ja/power-local-llm/surfsense-review)、モバイルでもノートを使うなら[SiYuan](/ja/power-local-llm/siyuan-review)。',
          'このページの価値：ローカルに残るもの、外に出るもの、送信の止め方をまとめています。',
        ],
        note: '2026年12月25日に確認。',
      },
      overview: {
        id: 'what-is-knovum',
        title: 'Knovumとは',
        content: [
          '**Knovumは、ノート、保存したWebページや動画、録音、PDF、Officeファイル、画像、コードを無限キャンバス上の一つのスペースに集めます。** 主張と根拠を結び、キーワードや意味で検索し、接続したモデルに質問できます。',
          '内蔵エージェントとローカルMCPサーバーにより、対応エージェントは設定した権限でスペースを読み書きできます。コードは[madebyzan/knovum](https://github.com/madebyzan/knovum)にあります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**公式サイトかGitHubからインストーラーを入手します。macOSはHomebrewも使えます。**',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': 'macOS',
            '入手先': 'Apple SiliconとIntel向けの[ダウンロードページ](https://knovum.app/download)、または`brew install --cask madebyzan/knovum/knovum`',
          },
          {
            '項目': 'Windows',
            '入手先': '[64ビット版インストーラー](https://knovum.app/download)',
          },
          {
            '項目': '公式サイト',
            '入手先': '[knovum.app](https://knovum.app)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手先': '[knovum.app/privacy](https://knovum.app/privacy)',
          },
          {
            '項目': 'ライセンス',
            '入手先': '[MIT](https://github.com/madebyzan/knovum/blob/main/LICENSE)',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[GitHub](https://github.com/madebyzan/knovum)',
          },
        ],
        note: '開発元によると、以降の更新はアプリ内で配信され、リリース署名で検証されます。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**比較的新しいMacか64ビット版Windowsが必要です。モデルは回答と生成にのみ必要です。**',
        ],
        columns: [
          '項目',
          '出典の記載',
        ],
        rows: [
          {
            '項目': 'macOS',
            '出典の記載': 'macOS 14以降、Apple SiliconまたはIntel',
          },
          {
            '項目': 'Windows',
            '出典の記載': 'Windows 10 バージョン2004以降、x64',
          },
          {
            '項目': 'AIモデル',
            '出典の記載': 'OllamaなどのOpenAI互換エンドポイント、または自分のキーを使うクラウド事業者',
          },
          {
            '項目': 'ダウンロード',
            '出典の記載': '端末内モデルは初回利用時に取得するため、その際はネット接続が必要',
          },
          {
            '項目': 'メモリ',
            '出典の記載': '情報源に最小RAMの記載はありません',
          },
        ],
        note: '大きなローカルモデルには、アプリ本体より多くのメモリと空き容量が必要です。',
      },
      features: {
        id: 'key-features',
        title: '出典で確認できる機能',
        content: [
          '**以下はREADMEと公式サイトに基づく内容で、いずれもテストしていません。**',
        ],
        items: [
          '**出典付き回答。** 引用はPDFのページ、録音の時間帯、ノートの見出しに戻れます。',
          '**ローカル検索。** キーワード検索と意味検索は端末上で動きます。',
          '**端末内のメディア処理。** Whisperによる文字起こし、話者識別、OCR、音声合成は、モデル取得後はローカルで動きます。',
          '**音声クローン。** 音声スタジオは声を複製できます。使用許可のある声だけを使ってください。',
          '**書き出し。** ノートはDOCX、PDF、PPTX、HTML、Markdown、テキストに、キャンバスはJSON Canvasに出力できます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**ライブラリはローカルのアプリデータに保存されます。クラウド利用は選ぶモデルとエージェント次第です。** 開発元によると、クラウドモデルには作業に必要な文脈だけが渡り、その事業者の条件が適用されます。',
          '[プライバシーページ](https://knovum.app/privacy)は、稼働数を数えるための匿名の毎日の送信を説明しています。ファイル名、プロンプト、IPアドレスの保存はないとされます。READMEのローカル重視の節には記載がありません。',
          '[解析の説明](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md)によると、初期状態で有効で、「設定 → About」で停止でき、90日を超えた記録は削除されます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはアプリの通信を記録していません。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**通信の実態。** 利用状況送信と事業者への通信は観測していません。',
          '**精度。** 出典、検索、文字起こしはテストしていません。',
          '**次の版。** 0.6.2の後、メインブランチは[動画エディタを削除](https://github.com/madebyzan/knovum/commits/main)しており、今後の版は異なる可能性があります。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応環境',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Open Notebook](/ja/power-local-llm/open-notebook-review)',
            '対応環境': 'Windows, macOS, Linux (Docker)',
            '価格／ライセンス': '無料 / MIT',
            '主な違い': 'APIを持つセルフホスト型ノートブック',
          },
          {
            'アプリ': '[SurfSense](/ja/power-local-llm/surfsense-review)',
            '対応環境': 'Windows, macOS, Linux',
            '価格／ライセンス': '無料 / Apache-2.0',
            '主な違い': '出典付き回答の調査用ワークスペース',
          },
          {
            'アプリ': '[SiYuan](/ja/power-local-llm/siyuan-review)',
            '対応環境': 'Windows, macOS, Linux, iOS, Android',
            '価格／ライセンス': 'アプリ無料、同期は有料 / AGPL-3.0',
            '主な違い': 'モバイル版もあるブロック型ノート',
          },
        ],
        note: '最新の条件は各プロジェクトのページで確認してください。Knovumとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Knovumは無料ですか？',
            a: 'はい。MITライセンスで公開されています。クラウドモデルの利用料は各事業者が請求します。',
          },
          {
            q: 'オフラインで使えますか？',
            a: '開発元によると、モデル取得後は編集、検索、文字起こし、OCRがオフラインで動きます。クラウドの回答には接続が必要です。',
          },
          {
            q: 'Ollamaは使えますか？',
            a: 'はい。READMEはOllamaと任意のOpenAI互換エンドポイントを挙げています。',
          },
          {
            q: '利用状況送信はどう止めますか？',
            a: '「設定 → About」で利用状況の解析を無効にします。リポジトリによると、再起動後も設定は保たれます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Knovumは、資料、キャンバス、出典付き回答をmacOSかWindowsの一つのアプリにまとめたい人に向きます。送信が不要ならオフにしてください。今すぐLinux版や署名済みインストーラーが必要なら別の選択肢を検討してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[KnovumのリポジトリとREADME](https://github.com/madebyzan/knovum)、2026年12月25日確認。',
          '[リリースv0.6.2](https://github.com/madebyzan/knovum/releases/tag/v0.6.2)、2026年12月21日。',
          '[プライバシーページ](https://knovum.app/privacy)と[ダウンロードページ](https://knovum.app/download)。',
          '[デスクトップ解析の説明](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md)と[ライセンス](https://github.com/madebyzan/knovum/blob/main/LICENSE)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Open Notebook](/ja/power-local-llm/open-notebook-review) — 資料と対話のためのセルフホスト型ノートブック。',
          '[SurfSense](/ja/power-local-llm/surfsense-review) — 出典付き回答の調査用ワークスペース。',
          '[SiYuan](/ja/power-local-llm/siyuan-review) — ローカル重視のブロック型ノート。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの総合カタログ。',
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
    title: 'Knovum 评测：带出处的回答与默认开启的每日统计',
    seoTitle: 'Knovum 评测：带出处的回答与默认开启的每日统计',
    intro: '[Knovum](https://knovum.app) 是一款桌面工作区，把笔记、PDF、网页和录音汇集到画布上，回答问题时附上指向来源的链接。本评测依据 2026 年 12 月 25 日读取的官网和代码仓库；PromptQuorum 未安装也未测试过 Knovum。',
    metaDescription: 'Knovum 评测：免费的本地优先工作区，整理笔记、PDF 和录音，回答附带出处。每日使用统计默认开启，可在设置中关闭。本文同时说明哪些数据留在本机、哪些会发往网络。',
    twitterDescription: 'Knovum 评测：回答附带出处的本地优先知识库应用；每日使用统计默认开启。',
    audience: '希望研究资料库保存在自己电脑上，并想知道哪些内容仍会联网的人。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'knovum 评测',
    targetKeywords: [
      'knovum 评测',
      'knovum',
      'knovum 应用',
      'knovum 隐私',
      '本地知识库',
      'knovum ollama',
      'knovum notebooklm 对比',
    ],
    current_models_mentioned: [
      'Whisper',
      'Qwen3',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
      'Windows x64',
    ],
    leadAnswerBlock: '**Knovum 是一款免费、采用 MIT 许可证的桌面应用，支持 macOS 和 Windows，资料库保存在你自己的磁盘上。** **搜索和转写可在本地运行；生成回答需要连接模型，可以是 Ollama 这样的本地端点，也可以是云服务商。**',
    quickAnswerTop: {
      zh: {
        question: 'Knovum 会把所有内容都留在本机吗？',
        answer: '据开发者称，资料库、索引和备份保存在本地。云端模型会收到你发送的上下文，每日使用统计在关闭之前一直开启。',
        bullets: [
          '支持 macOS 14 及以上和 64 位 Windows 10 及以上的桌面应用。',
          'MIT 许可证，免费开源。',
          '可连接 Ollama 或其他兼容 OpenAI 的端点。',
          '使用统计可在“设置 → 关于”中关闭。',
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
        label: '安装 Knovum 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Knovum 是什么？',
        anchor: 'what-is-knovum',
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
        label: '来源可证实的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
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
            text: 'Knovum 是一款本地优先的桌面应用，把资料汇集到画布上，并带出处地回答问题。',
          },
          {
            type: 'plain-terms',
            text: '放入文档、链接和录音，整理后提问；每条回答都指向所用的页码或时间点。',
          },
        ],
        items: [
          '维护情况：最新版本是 2026 年 12 月 21 日发布的 0.6.2，2026 年 12 月 22 日仍有提交，因此无需停更警告。',
          '许可证：MIT；据开发者称无需账号，也没有 Knovum 云服务。',
          '遥测：每天一次、带哈希安装 ID 的统计请求，默认开启。',
          '开发者：GitHub 账号 madebyzan；未找到法律声明，因此不标注国家。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测依据 2026 年 12 月 25 日读取的开发者页面和代码仓库。PromptQuorum 未运行过 Knovum，因此不评价搜索、引文和转写质量。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Knovum 之前',
        content: '**安装前请了解：使用统计、未签名的安装包，以及暂无 Linux 版本。**',
        items: [
          '不易发现：每日使用统计从首次启动即开启；[统计说明](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md)称可在“设置 → 关于”中关闭。',
          '已知限制：据[下载页](https://knovum.app/download)，安装包尚未经 Apple 公证，也没有 Windows 代码签名，首次启动时系统会要求确认。',
          '平台：同一页面称暂不支持 Linux 和 ARM 版 Windows。',
          '替代方案：需要自托管服务器可看 [Open Notebook](/zh/power-local-llm/open-notebook-review)，需要带 Linux 版的研究应用可看 [SurfSense](/zh/power-local-llm/surfsense-review)，手机上也要记笔记可看 [SiYuan](/zh/power-local-llm/siyuan-review)。',
          '本页的补充价值：哪些留在本地、哪些会发出，以及如何关闭统计。',
        ],
        note: '2026 年 12 月 25 日读取。',
      },
      overview: {
        id: 'what-is-knovum',
        title: 'Knovum 是什么？',
        content: [
          '**Knovum 把笔记、保存的网页和视频、录音、PDF、Office 文件、图片和代码放进无限画布上的同一个空间。** 可以把论断与证据关联，按关键词或语义搜索，并向已连接的模型提问。',
          '内置智能体和本地 MCP 服务器让兼容的智能体按你设定的权限读取或修改空间。代码位于 [madebyzan/knovum](https://github.com/madebyzan/knovum)。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**从官网或 GitHub 下载安装包，macOS 也可用 Homebrew。**',
        ],
        columns: [
          '项目',
          '获取途径',
        ],
        rows: [
          {
            '项目': 'macOS',
            '获取途径': '适用于 Apple Silicon 和 Intel 的[下载页](https://knovum.app/download)，或 `brew install --cask madebyzan/knovum/knovum`',
          },
          {
            '项目': 'Windows',
            '获取途径': '[64 位安装包](https://knovum.app/download)',
          },
          {
            '项目': '官方网站',
            '获取途径': '[knovum.app](https://knovum.app)',
          },
          {
            '项目': '隐私政策',
            '获取途径': '[knovum.app/privacy](https://knovum.app/privacy)',
          },
          {
            '项目': '许可证',
            '获取途径': '[MIT](https://github.com/madebyzan/knovum/blob/main/LICENSE)',
          },
          {
            '项目': '源代码',
            '获取途径': '[GitHub](https://github.com/madebyzan/knovum)',
          },
        ],
        note: '据开发者称，之后的更新在应用内推送，并用发布签名校验。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求',
        content: [
          '**需要较新的 Mac 或 64 位 Windows 电脑；只有回答和生成功能才需要模型。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': 'macOS',
            '来源说明': 'macOS 14 及以上，Apple Silicon 或 Intel',
          },
          {
            '项目': 'Windows',
            '来源说明': 'Windows 10 版本 2004 及以上，x64',
          },
          {
            '项目': 'AI 模型',
            '来源说明': 'Ollama 等兼容 OpenAI 的端点，或使用自有密钥的云服务商',
          },
          {
            '项目': '下载',
            '来源说明': '本地模型在首次使用时下载，届时需要联网',
          },
          {
            '项目': '内存',
            '来源说明': '资料中未找到最低内存要求',
          },
        ],
        note: '较大的本地模型所需内存和磁盘空间超过应用本身。',
      },
      features: {
        id: 'key-features',
        title: '来源可证实的功能',
        content: [
          '**以下内容来自 README 和官网，均未经测试。**',
        ],
        items: [
          '**带出处的回答。** 引文可跳回 PDF 页码、录音时间段或笔记标题。',
          '**本地搜索。** 关键词和语义搜索在本机运行。',
          '**设备端媒体处理。** 模型下载后，Whisper 转写、说话人识别、OCR 和语音合成在本地运行。',
          '**声音克隆。** 语音工作室可以克隆声音；请只使用你获得授权的声音。',
          '**导出。** 笔记可导出为 DOCX、PDF、PPTX、HTML、Markdown 和纯文本，画布可导出为 JSON Canvas。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**资料库保存在本地应用数据中；是否使用云端取决于你选择的模型和智能体。** 据开发者称，云端模型只收到完成任务所需的上下文，并适用该服务商的条款。',
          '[隐私页面](https://knovum.app/privacy)说明每天发送一次匿名请求以统计活跃安装量，不包含文件名、提示词，也不存储 IP 地址。README 的本地优先章节未提及此项。',
          '[统计说明](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md)称该功能默认开启，可在“设置 → 关于”中关闭，超过 90 天的记录会被删除。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未抓取该应用的网络流量。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '未能核实的内容',
        items: [
          '**网络行为。** 未实际观察统计请求和服务商流量。',
          '**准确性。** 引文、搜索和转写未在此测试。',
          '**后续版本。** 主分支在 0.6.2 之后[移除了视频编辑器](https://github.com/madebyzan/knovum/commits/main)，之后的版本可能有所不同。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Open Notebook](/zh/power-local-llm/open-notebook-review)',
            '平台': 'Windows, macOS, Linux (Docker)',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '带 API 的自托管笔记本服务',
          },
          {
            '应用': '[SurfSense](/zh/power-local-llm/surfsense-review)',
            '平台': 'Windows, macOS, Linux',
            '价格 / 许可': '免费 / Apache-2.0',
            '主要区别': '回答附引文的研究工作区',
          },
          {
            '应用': '[SiYuan](/zh/power-local-llm/siyuan-review)',
            '平台': 'Windows, macOS, Linux, iOS, Android',
            '价格 / 许可': '应用免费，同步付费 / AGPL-3.0',
            '主要区别': '带移动应用的块式笔记',
          },
        ],
        note: '现行条款请查阅各项目页面；这些应用均未与 Knovum 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Knovum 免费吗？',
            a: '是的。它以 MIT 许可证发布；云端模型的用量由各服务商收费。',
          },
          {
            q: '可以离线使用吗？',
            a: '据开发者称，模型下载后，编辑、搜索、转写和 OCR 可离线运行；云端回答需要联网。',
          },
          {
            q: '能用 Ollama 吗？',
            a: '可以，README 列出了 Ollama 和任何兼容 OpenAI 的端点。',
          },
          {
            q: '如何关闭使用统计？',
            a: '在“设置 → 关于”中停用使用分析；据代码仓库说明，重启后该选择仍然保留。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Knovum 适合想在 macOS 或 Windows 上用一个应用管理资料、画布和带出处回答的人。不想发送统计请关闭它；如果现在就需要 Linux 版或已签名的安装包，请考虑其他选择。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Knovum 代码仓库和 README](https://github.com/madebyzan/knovum)，2026 年 12 月 25 日读取。',
          '[v0.6.2 版本](https://github.com/madebyzan/knovum/releases/tag/v0.6.2)，2026 年 12 月 21 日。',
          '[隐私页面](https://knovum.app/privacy)和[下载页](https://knovum.app/download)。',
          '[桌面统计说明](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md)和[许可证](https://github.com/madebyzan/knovum/blob/main/LICENSE)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Open Notebook](/zh/power-local-llm/open-notebook-review) — 用于资料和对话的自托管笔记本。',
          '[SurfSense](/zh/power-local-llm/surfsense-review) — 回答附引文的研究工作区。',
          '[SiYuan](/zh/power-local-llm/siyuan-review) — 本地优先的块式笔记应用。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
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
    title: 'مراجعة Knovum: إجابات موثقة وإشارة استخدام يومية',
    seoTitle: 'مراجعة Knovum: إجابات موثقة وإشارة استخدام يومية',
    intro: '[Knovum](https://knovum.app) مساحة عمل لسطح المكتب تجمع الملاحظات وملفات PDF وصفحات الويب والتسجيلات على لوحة، وتجيب عن الأسئلة بروابط تعود إلى المصدر. تستند هذه المراجعة إلى الموقع الرسمي والمستودع، وقد قُرئا في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق Knovum ولم تختبره.',
    metaDescription: 'مراجعة Knovum: مساحة محلية مجانية للملاحظات وملفات PDF والتسجيلات بإجابات موثقة، وإشارة استخدام يومية مفعّلة حتى توقفها من الإعدادات.',
    twitterDescription: 'مراجعة Knovum: مساحة معرفة محلية بإجابات موثقة؛ إشارة الاستخدام اليومية مفعّلة افتراضيًا.',
    audience: 'من يريد مكتبة بحثه على حاسوبه ويريد معرفة ما يخرج مع ذلك إلى الشبكة.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة knovum',
    targetKeywords: [
      'مراجعة knovum',
      'knovum',
      'تطبيق knovum',
      'خصوصية knovum',
      'قاعدة معرفة محلية',
      'knovum ollama',
      'knovum مقابل notebooklm',
    ],
    current_models_mentioned: [
      'Whisper',
      'Qwen3',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
      'Windows x64',
    ],
    leadAnswerBlock: '**Knovum تطبيق سطح مكتب مجاني برخصة MIT لنظامي macOS وWindows، ويحفظ مكتبتك على قرصك.** **يمكن تشغيل البحث والتفريغ الصوتي محليًا؛ أما الإجابات فتحتاج إلى نموذج متصل، محلي مثل Ollama أو لدى مزوّد سحابي.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يبقي Knovum كل شيء على حاسوبك؟',
        answer: 'تبقى المكتبة والفهرس والنسخ الاحتياطية محلية بحسب المطوّر. يتلقى النموذج السحابي السياق المرسل، وتبقى إشارة الاستخدام اليومية مفعّلة حتى توقفها.',
        bullets: [
          'تطبيق سطح مكتب لنظام macOS 14 فأحدث وWindows 10 بإصدار 64 بت فأحدث.',
          'مجاني ومفتوح المصدر برخصة MIT.',
          'يعمل مع Ollama أو نقاط وصول أخرى متوافقة مع OpenAI.',
          'يمكن إيقاف إشارة الاستخدام من الإعدادات ← حول.',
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
        label: 'قبل تثبيت Knovum',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Knovum؟',
        anchor: 'what-is-knovum',
      },
      {
        label: 'طرق الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'ميزات تؤكدها المصادر',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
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
            text: 'Knovum تطبيق سطح مكتب محلي أولًا يجمع مصادرك على لوحة ويجيب عن الأسئلة مع ذكر المصدر.',
          },
          {
            type: 'plain-terms',
            text: 'تضيف المستندات والروابط والتسجيلات وترتبها ثم تسأل؛ وتشير كل إجابة إلى الصفحة أو التوقيت المستخدم.',
          },
        ],
        items: [
          'الصيانة: أحدث إصدار هو 0.6.2 بتاريخ 21 ديسمبر 2026، وشهد المستودع تعديلات في 22 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.',
          'الرخصة: MIT؛ بلا حساب ولا سحابة خاصة بـ Knovum بحسب المطوّر.',
          'القياس: إشارة يومية واحدة بمعرّف تثبيت مجزّأ، مفعّلة افتراضيًا.',
          'المطوّر: حساب GitHub باسم madebyzan؛ لا يُذكر بلد لعدم العثور على إشعار قانوني.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى صفحات المطوّر والمستودع المقروءة في 25 ديسمبر 2026. لم تشغّل PromptQuorum تطبيق Knovum، لذا لا تقيّم جودة البحث أو الاستشهادات أو التفريغ.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Knovum',
        content: '**قبل التثبيت، اعرف إشارة الاستخدام والمثبّتات غير الموقّعة وغياب إصدار Linux.**',
        items: [
          'غير ظاهر من البداية: إشارة استخدام يومية مفعّلة منذ أول تشغيل؛ وتقول [ملاحظات التحليلات](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md) إنه يمكن إيقافها من الإعدادات ← حول.',
          'قيد معروف: بحسب [صفحة التنزيل](https://knovum.app/download) لم توثّق Apple الإصدارات بعد ولم توقَّع لنظام Windows، فيطلب النظام التأكيد عند أول تشغيل.',
          'المنصات: تذكر الصفحة نفسها أن Linux وWindows على ARM غير مدعومين بعد.',
          'بدائل: [Open Notebook](/ar/power-local-llm/open-notebook-review) لخادم ذاتي الاستضافة، أو [SurfSense](/ar/power-local-llm/surfsense-review) للبحث مع إصدار Linux، أو [SiYuan](/ar/power-local-llm/siyuan-review) للملاحظات على الهاتف أيضًا.',
          'ما تضيفه هذه الصفحة: ما يبقى محليًا وما يخرج وكيف توقف الإشارة.',
        ],
        note: 'قُرئت في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is-knovum',
        title: 'ما هو Knovum؟',
        content: [
          '**يجمع Knovum الملاحظات وصفحات الويب والفيديوهات المحفوظة والتسجيلات وملفات PDF وOffice والصور والشيفرة في مساحة واحدة على لوحة غير محدودة.** يمكنك ربط الادعاءات بالأدلة والبحث بالكلمة أو بالمعنى وسؤال نموذج متصل.',
          'يتيح وكيل مدمج وخادم MCP محلي للوكلاء المتوافقين قراءة المساحة أو تعديلها وفق الصلاحيات التي تحددها. الشيفرة في [madebyzan/knovum](https://github.com/madebyzan/knovum).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول عليه',
        content: [
          '**نزّل المثبّت من الموقع أو GitHub، أو استخدم Homebrew على macOS.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'macOS',
            'طريقة الحصول': '[صفحة التنزيل](https://knovum.app/download) لمعالجات Apple Silicon وIntel، أو `brew install --cask madebyzan/knovum/knovum`',
          },
          {
            'الخيار': 'Windows',
            'طريقة الحصول': '[مثبّت 64 بت](https://knovum.app/download)',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'طريقة الحصول': '[knovum.app](https://knovum.app)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول': '[knovum.app/privacy](https://knovum.app/privacy)',
          },
          {
            'الخيار': 'الرخصة',
            'طريقة الحصول': '[MIT](https://github.com/madebyzan/knovum/blob/main/LICENSE)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[GitHub](https://github.com/madebyzan/knovum)',
          },
        ],
        note: 'تصل التحديثات اللاحقة داخل التطبيق ويُتحقق منها بتوقيع الإصدار بحسب المطوّر.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**تحتاج إلى جهاز Mac حديث أو حاسوب Windows بإصدار 64 بت؛ ولا يلزم النموذج إلا للإجابات والتوليد.**',
        ],
        columns: [
          'البند',
          'ما تذكره المصادر',
        ],
        rows: [
          {
            'البند': 'macOS',
            'ما تذكره المصادر': 'macOS 14 فأحدث، Apple Silicon أو Intel',
          },
          {
            'البند': 'Windows',
            'ما تذكره المصادر': 'Windows 10 الإصدار 2004 فأحدث، x64',
          },
          {
            'البند': 'نموذج الذكاء الاصطناعي',
            'ما تذكره المصادر': 'Ollama أو نقطة وصول أخرى متوافقة مع OpenAI، أو مزوّد سحابي بمفتاحك',
          },
          {
            'البند': 'التنزيلات',
            'ما تذكره المصادر': 'تُجلب النماذج المحلية عند أول استخدام ويلزم حينها اتصال بالإنترنت',
          },
          {
            'البند': 'الذاكرة',
            'ما تذكره المصادر': 'لم يرد في المصادر حد أدنى للذاكرة',
          },
        ],
        note: 'تحتاج النماذج المحلية الكبيرة إلى ذاكرة ومساحة قرص أكثر من التطبيق نفسه.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: [
          '**العناصر التالية مأخوذة من README والموقع؛ ولم يُختبر أي منها.**',
        ],
        items: [
          '**إجابات موثقة.** تعود الاستشهادات إلى صفحة PDF أو مقطع زمني في تسجيل أو عنوان في ملاحظة.',
          '**بحث محلي.** يعمل البحث بالكلمة وبالمعنى على جهازك.',
          '**وسائط على الجهاز.** يعمل التفريغ عبر Whisper وتمييز المتحدثين وOCR وتوليد الكلام محليًا بعد تنزيل النماذج.',
          '**استنساخ الصوت.** يستطيع استوديو الصوت استنساخ الأصوات؛ لا تستخدم إلا أصواتًا لديك إذن باستخدامها.',
          '**التصدير.** تُصدَّر الملاحظات بصيغ DOCX وPDF وPPTX وHTML وMarkdown والنص، واللوحات بصيغة JSON Canvas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تبقى مكتبتك في بيانات التطبيق المحلية؛ ويتوقف استخدام السحابة على النموذج والوكيل اللذين تختارهما.** بحسب المطوّر لا يتلقى النموذج السحابي إلا السياق اللازم للمهمة، وفق شروط ذلك المزوّد.',
          'تصف [صفحة الخصوصية](https://knovum.app/privacy) إشارة يومية مجهولة لعدّ التثبيتات النشطة، دون أسماء ملفات أو أوامر أو عناوين IP مخزنة. ولا يذكرها قسم العمل المحلي في README.',
          'تقول [ملاحظات التحليلات](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md) إنها مفعّلة افتراضيًا ويمكن إيقافها من الإعدادات ← حول، وإن السجلات الأقدم من 90 يومًا تُحذف.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تلتقط PromptQuorum حركة الشبكة الخاصة بالتطبيق.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**سلوك الشبكة.** لم تُراقَب الإشارة ولا حركة البيانات مع المزوّدين.',
          '**الدقة.** لم تُختبر الاستشهادات والبحث والتفريغ هنا.',
          '**الإصدار القادم.** [أزال الفرع الرئيسي محرر الفيديو](https://github.com/madebyzan/knovum/commits/main) بعد الإصدار 0.6.2، وقد تختلف الإصدارات اللاحقة.',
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
            'التطبيق': '[Open Notebook](/ar/power-local-llm/open-notebook-review)',
            'المنصات': 'Windows, macOS, Linux (Docker)',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'خادم دفاتر ذاتي الاستضافة مع API',
          },
          {
            'التطبيق': '[SurfSense](/ar/power-local-llm/surfsense-review)',
            'المنصات': 'Windows, macOS, Linux',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الرئيسي': 'مساحة بحث بإجابات موثقة',
          },
          {
            'التطبيق': '[SiYuan](/ar/power-local-llm/siyuan-review)',
            'المنصات': 'Windows, macOS, Linux, iOS, Android',
            'السعر / الترخيص': 'التطبيق مجاني والمزامنة مدفوعة / AGPL-3.0',
            'الفرق الرئيسي': 'ملاحظات قائمة على الكتل مع تطبيقات للهاتف',
          },
        ],
        note: 'راجع الشروط الحالية في صفحة كل مشروع؛ لم يُختبر أي منها مقارنة بـ Knovum.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Knovum مجاني؟',
            a: 'نعم. يُنشر برخصة MIT؛ ويحاسبك مزوّدو النماذج السحابية على استخدامك لديهم.',
          },
          {
            q: 'هل يعمل Knovum دون اتصال؟',
            a: 'بحسب المطوّر يعمل التحرير والبحث والتفريغ وOCR دون اتصال بعد تنزيل النماذج؛ وتحتاج الإجابات السحابية إلى الإنترنت.',
          },
          {
            q: 'هل يمكنني استخدام Ollama؟',
            a: 'نعم، يذكر README تطبيق Ollama وأي نقطة وصول متوافقة مع OpenAI.',
          },
          {
            q: 'كيف أوقف إشارة الاستخدام؟',
            a: 'عطّل تحليلات الاستخدام من الإعدادات ← حول؛ وبحسب المستودع يبقى الاختيار بعد إعادة التشغيل.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Knovum من يريد المصادر واللوحة والإجابات الموثقة في تطبيق واحد على macOS أو Windows. أوقف الإشارة إن لم ترغب بها، وابحث عن بديل إن كنت تحتاج اليوم إلى Linux أو مثبّت موقّع.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[مستودع Knovum وملف README](https://github.com/madebyzan/knovum)، قُرئا في 25 ديسمبر 2026.',
          '[الإصدار v0.6.2](https://github.com/madebyzan/knovum/releases/tag/v0.6.2)، 21 ديسمبر 2026.',
          '[صفحة الخصوصية](https://knovum.app/privacy) و[صفحة التنزيل](https://knovum.app/download).',
          '[ملاحظات تحليلات سطح المكتب](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md) و[الرخصة](https://github.com/madebyzan/knovum/blob/main/LICENSE).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Open Notebook](/ar/power-local-llm/open-notebook-review) — دفتر ذاتي الاستضافة للمصادر والمحادثة.',
          '[SurfSense](/ar/power-local-llm/surfsense-review) — مساحة بحث بإجابات موثقة.',
          '[SiYuan](/ar/power-local-llm/siyuan-review) — تطبيق ملاحظات بالكتل يعمل محليًا أولًا.',
          '[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Knovum 리뷰: 출처 달린 답변과 기본 켜진 일일 통계',
    seoTitle: 'Knovum 리뷰: 출처 달린 답변과 기본 켜진 일일 통계',
    intro: '[Knovum](https://knovum.app)은 노트, PDF, 웹페이지, 녹음을 캔버스에 모으고 출처 링크와 함께 질문에 답하는 데스크톱 작업 공간입니다. 이 리뷰는 2026년 12월 25일에 읽은 공식 사이트와 저장소를 바탕으로 합니다. PromptQuorum은 Knovum을 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Knovum 리뷰: 노트, PDF, 녹음을 내 컴퓨터에 모으고 출처와 함께 답하는 무료 앱. 일일 사용 통계는 설정에서 끄기 전까지 켜져 있습니다. 데이터 흐름도 정리합니다.',
    twitterDescription: 'Knovum 리뷰: 출처와 함께 답하는 로컬 우선 지식 앱. 일일 사용 통계는 기본으로 켜져 있습니다.',
    audience: '연구 자료를 자기 컴퓨터에 두면서 무엇이 네트워크로 나가는지 알고 싶은 사람.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'knovum 리뷰',
    targetKeywords: [
      'knovum 리뷰',
      'knovum',
      'knovum 앱',
      'knovum 개인정보',
      '로컬 지식 관리',
      'knovum ollama',
      'knovum notebooklm 비교',
    ],
    current_models_mentioned: [
      'Whisper',
      'Qwen3',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Intel Mac',
      'Windows x64',
    ],
    leadAnswerBlock: '**Knovum은 MIT 라이선스의 무료 데스크톱 앱으로 macOS와 Windows를 지원하며 라이브러리를 내 디스크에 보관합니다.** **검색과 전사는 로컬에서 실행할 수 있고, 답변에는 Ollama 같은 로컬 엔드포인트나 클라우드 업체의 모델 연결이 필요합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Knovum은 모든 것을 내 컴퓨터에 보관하나요?',
        answer: '개발사에 따르면 라이브러리, 색인, 백업은 로컬에 남습니다. 클라우드 모델은 보낸 맥락을 받고, 일일 사용 통계는 끄기 전까지 켜져 있습니다.',
        bullets: [
          'macOS 14 이상과 64비트 Windows 10 이상용 데스크톱 앱.',
          'MIT 라이선스의 무료 오픈 소스.',
          'Ollama 등 OpenAI 호환 엔드포인트 지원.',
          '사용 통계는 설정 → About에서 끌 수 있습니다.',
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
        label: 'Knovum 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Knovum란 무엇입니까?',
        anchor: 'what-is-knovum',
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
        label: '출처로 확인되는 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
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
            text: 'Knovum은 자료를 캔버스에 모으고 출처를 달아 답하는 로컬 우선 데스크톱 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '문서, 링크, 녹음을 넣고 정리한 뒤 질문하면, 답변마다 사용한 쪽이나 시각을 가리킵니다.',
          },
        ],
        items: [
          '유지 관리: 최신 버전은 2026년 12월 21일의 0.6.2이며 2026년 12월 22일에도 커밋이 있어 방치 경고 대상이 아닙니다.',
          '라이선스: MIT. 개발사에 따르면 계정과 Knovum 클라우드가 없습니다.',
          '원격 통계: 해시 처리한 설치 ID를 담은 하루 한 번의 신호가 기본으로 켜져 있습니다.',
          '개발사: GitHub 계정 madebyzan. 법적 고지를 찾지 못해 국가는 표시하지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 2026년 12월 25일에 읽은 개발사 페이지와 저장소를 바탕으로 합니다. PromptQuorum은 Knovum을 실행하지 않았으므로 검색, 인용, 전사 품질은 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Knovum 설치 전에',
        content: '**설치 전에 사용 통계, 서명되지 않은 설치 파일, Linux 버전 부재를 알아 두세요.**',
        items: [
          '바로 보이지 않는 점: 일일 사용 통계는 첫 실행부터 켜져 있으며, [분석 안내](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md)에 따르면 설정 → About에서 끌 수 있습니다.',
          '알려진 한계: [다운로드 페이지](https://knovum.app/download)에 따르면 아직 Apple 공증과 Windows 코드 서명이 없어 첫 실행 때 확인을 요구합니다.',
          '플랫폼: 같은 페이지는 Linux와 ARM용 Windows를 아직 지원하지 않는다고 밝힙니다.',
          '대안: 자체 호스팅 서버는 [Open Notebook](/ko/power-local-llm/open-notebook-review), Linux 버전이 있는 연구 앱은 [SurfSense](/ko/power-local-llm/surfsense-review), 모바일 노트까지 원하면 [SiYuan](/ko/power-local-llm/siyuan-review).',
          '이 페이지가 더하는 것: 로컬에 남는 것, 밖으로 나가는 것, 통계를 끄는 방법.',
        ],
        note: '2026년 12월 25일 확인.',
      },
      overview: {
        id: 'what-is-knovum',
        title: 'Knovum란 무엇입니까?',
        content: [
          '**Knovum은 노트, 저장한 웹페이지와 영상, 녹음, PDF, Office 파일, 이미지, 코드를 무한 캔버스의 한 공간에 모읍니다.** 주장과 근거를 연결하고, 키워드나 의미로 검색하고, 연결한 모델에 질문할 수 있습니다.',
          '내장 에이전트와 로컬 MCP 서버를 통해 호환 에이전트가 사용자가 정한 권한으로 공간을 읽거나 수정할 수 있습니다. 코드는 [madebyzan/knovum](https://github.com/madebyzan/knovum)에 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**사이트나 GitHub에서 설치 파일을 받거나 macOS에서는 Homebrew를 사용합니다.**',
        ],
        columns: [
          '항목',
          '받는 곳',
        ],
        rows: [
          {
            '항목': 'macOS',
            '받는 곳': 'Apple Silicon과 Intel용 [다운로드 페이지](https://knovum.app/download) 또는 `brew install --cask madebyzan/knovum/knovum`',
          },
          {
            '항목': 'Windows',
            '받는 곳': '[64비트 설치 파일](https://knovum.app/download)',
          },
          {
            '항목': '공식 웹사이트',
            '받는 곳': '[knovum.app](https://knovum.app)',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 곳': '[knovum.app/privacy](https://knovum.app/privacy)',
          },
          {
            '항목': '라이선스',
            '받는 곳': '[MIT](https://github.com/madebyzan/knovum/blob/main/LICENSE)',
          },
          {
            '항목': '소스 코드',
            '받는 곳': '[GitHub](https://github.com/madebyzan/knovum)',
          },
        ],
        note: '개발사에 따르면 이후 업데이트는 앱 안에서 제공되며 릴리스 서명으로 검증됩니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**최신 Mac이나 64비트 Windows PC가 필요하며, 모델은 답변과 생성에만 필요합니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': 'macOS',
            '출처의 설명': 'macOS 14 이상, Apple Silicon 또는 Intel',
          },
          {
            '항목': 'Windows',
            '출처의 설명': 'Windows 10 버전 2004 이상, x64',
          },
          {
            '항목': 'AI 모델',
            '출처의 설명': 'Ollama 등 OpenAI 호환 엔드포인트, 또는 본인 키를 쓰는 클라우드 업체',
          },
          {
            '항목': '다운로드',
            '출처의 설명': '로컬 모델은 처음 사용할 때 내려받으므로 그때 인터넷이 필요',
          },
          {
            '항목': '메모리',
            '출처의 설명': '출처에서 최소 RAM 수치를 찾지 못함',
          },
        ],
        note: '큰 로컬 모델은 앱 자체보다 많은 메모리와 디스크 공간이 필요합니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인되는 기능',
        content: [
          '**아래 항목은 README와 웹사이트에서 가져온 것으로, 어느 것도 테스트하지 않았습니다.**',
        ],
        items: [
          '**출처 달린 답변.** 인용은 PDF 쪽, 녹음의 시간 구간, 노트의 제목으로 돌아갑니다.',
          '**로컬 검색.** 키워드 검색과 의미 검색이 내 컴퓨터에서 실행됩니다.',
          '**기기 내 미디어 처리.** 모델을 내려받으면 Whisper 전사, 화자 구분, OCR, 음성 합성이 로컬에서 실행됩니다.',
          '**음성 복제.** 음성 스튜디오는 목소리를 복제할 수 있습니다. 사용 허락을 받은 목소리만 사용하세요.',
          '**내보내기.** 노트는 DOCX, PDF, PPTX, HTML, Markdown, 텍스트로, 캔버스는 JSON Canvas로 내보냅니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**라이브러리는 로컬 앱 데이터에 남고, 클라우드 사용은 선택한 모델과 에이전트에 달려 있습니다.** 개발사에 따르면 클라우드 모델은 작업에 필요한 맥락만 받으며 해당 업체의 약관이 적용됩니다.',
          '[개인정보 페이지](https://knovum.app/privacy)는 활성 설치 수를 세는 익명의 일일 신호를 설명하며, 파일 이름, 프롬프트, IP 주소는 저장하지 않는다고 합니다. README의 로컬 우선 절에는 이 내용이 없습니다.',
          '[분석 안내](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md)에 따르면 기본으로 켜져 있고 설정 → About에서 끌 수 있으며 90일이 지난 기록은 삭제됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 이 앱의 네트워크 트래픽을 수집하지 않았습니다.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**네트워크 동작.** 통계 신호와 업체 통신은 관찰하지 않았습니다.',
          '**정확도.** 인용, 검색, 전사는 여기서 테스트하지 않았습니다.',
          '**다음 버전.** 0.6.2 이후 메인 브랜치에서 [영상 편집기가 제거](https://github.com/madebyzan/knovum/commits/main)되어 이후 버전은 다를 수 있습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[Open Notebook](/ko/power-local-llm/open-notebook-review)',
            '플랫폼': 'Windows, macOS, Linux (Docker)',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': 'API를 갖춘 자체 호스팅 노트북 서버',
          },
          {
            '앱': '[SurfSense](/ko/power-local-llm/surfsense-review)',
            '플랫폼': 'Windows, macOS, Linux',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': '인용 답변을 주는 연구 작업 공간',
          },
          {
            '앱': '[SiYuan](/ko/power-local-llm/siyuan-review)',
            '플랫폼': 'Windows, macOS, Linux, iOS, Android',
            '가격 / 라이선스': '앱 무료, 동기화 유료 / AGPL-3.0',
            '주요 차이': '모바일 앱이 있는 블록형 노트',
          },
        ],
        note: '최신 조건은 각 프로젝트 페이지에서 확인하세요. Knovum과 비교 테스트한 것은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Knovum은 무료인가요?',
            a: '네. MIT 라이선스로 공개되며, 클라우드 모델 사용료는 각 업체가 청구합니다.',
          },
          {
            q: '오프라인에서 작동하나요?',
            a: '개발사에 따르면 모델을 내려받은 뒤에는 편집, 검색, 전사, OCR이 오프라인으로 실행됩니다. 클라우드 답변에는 연결이 필요합니다.',
          },
          {
            q: 'Ollama를 쓸 수 있나요?',
            a: '네. README는 Ollama와 모든 OpenAI 호환 엔드포인트를 명시합니다.',
          },
          {
            q: '사용 통계는 어떻게 끄나요?',
            a: '설정 → About에서 사용 분석을 끄면 됩니다. 저장소에 따르면 다시 시작해도 유지됩니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Knovum은 자료, 캔버스, 출처 달린 답변을 macOS나 Windows의 앱 하나에서 쓰려는 사람에게 맞습니다. 통계를 원하지 않으면 끄고, 지금 Linux나 서명된 설치 파일이 필요하면 다른 선택지를 보세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Knovum 저장소와 README](https://github.com/madebyzan/knovum), 2026년 12월 25일 확인.',
          '[v0.6.2 릴리스](https://github.com/madebyzan/knovum/releases/tag/v0.6.2), 2026년 12월 21일.',
          '[개인정보 페이지](https://knovum.app/privacy)와 [다운로드 페이지](https://knovum.app/download).',
          '[데스크톱 분석 안내](https://github.com/madebyzan/knovum/blob/main/cloudflare/analytics/README.md)와 [라이선스](https://github.com/madebyzan/knovum/blob/main/LICENSE).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Open Notebook](/ko/power-local-llm/open-notebook-review) — 자료와 대화를 위한 자체 호스팅 노트북.',
          '[SurfSense](/ko/power-local-llm/surfsense-review) — 인용 답변을 주는 연구 작업 공간.',
          '[SiYuan](/ko/power-local-llm/siyuan-review) — 로컬 우선 블록형 노트 앱.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구의 전체 목록입니다.',
        ],
      },
    },
  },
}
