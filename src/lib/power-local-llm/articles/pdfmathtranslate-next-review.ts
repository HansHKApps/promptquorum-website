// PDFMathTranslate-next Review
// Slug: pdfmathtranslate-next-review
// The 2.x line (package pdf2zh-next); the original project has its own page, pdfmathtranslate-review.
// Sources read 2026-12-25, no hands-on testing: pdf2zh-next.com, github.com/PDFMathTranslate-next/PDFMathTranslate-next (README, docs/en, v2.10.2 source and release). AGPL-3.0, no prices. No founder badge. HQ unset.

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
    originalSource: 'https://pdf2zh-next.com',
    nugget: {"angle": "PDF translation that keeps layout and formulas and can run with Ollama", "fact": "PDFMathTranslate-next keeps PDF layout and formulas while translating, and can switch from its free default service to Ollama.", "sourceUrl": "https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py", "readDate": "2026-12-25"},
    title: 'PDFMathTranslate-next Review: Translate PDFs, Keep Layout',
    seoTitle: 'PDFMathTranslate-next Review: Translate PDFs, Keep Layout',
    intro: 'PDFMathTranslate-next, installed as `pdf2zh-next`, translates scientific PDFs and keeps the layout. It runs on your computer, but its default translation service is online: in [version 2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py) your text goes to a proxy on pdf2zh-next.com. PromptQuorum has not installed or tested it.',
    metaDescription: 'PDFMathTranslate-next translates PDFs while keeping layout and formulas, and can run with Ollama. Setup, translation services and privacy checks.',
    twitterDescription: 'PDFMathTranslate-next translates PDFs while keeping layout and formulas, and can run with Ollama. Setup, translation services and privacy checks.',
    audience: 'Students and researchers who want translated papers with intact layout and need to know where the text goes.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PDFMathTranslate-next review',
    targetKeywords: [
      'PDFMathTranslate-next review',
      'pdf2zh-next',
      'pdfmathtranslate next',
      'pdf2zh next ollama',
      'pdf2zh 2.0',
    ],
    current_models_mentioned: [
      'gemma2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PDFMathTranslate-next is the separate 2.x line of PDFMathTranslate, an AGPL-3.0 tool that writes translated and bilingual PDFs.** **Local translation is possible, but you have to choose it.**',
    quickAnswerTop: {
      en: {
        question: 'Does PDFMathTranslate-next translate offline by default?',
        answer: 'No. The default engine in 2.10.2 is SiliconFlowFree, an online service. Select Ollama or Xinference to use your own model.',
        bullets: [
          'Free and open source under AGPL-3.0.',
          'Windows ZIP, uv package or Docker.',
          'Choose `--ollama` for a local model.',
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
        label: 'Before You Install PDFMathTranslate-next',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is PDFMathTranslate-next?',
        anchor: 'what-is-pdfmathtranslate-next',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What It Does',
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
            text: 'PDFMathTranslate-next translates PDF documents and writes a translated copy and a bilingual copy with the original layout.',
          },
          {
            type: 'plain-terms',
            text: 'You give it a paper and get the pages back in another language, with formulas and figures in place.',
          },
        ],
        items: [
          'Maintenance: version [2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2) is dated 7 November 2026, so no stale-project warning applies.',
          'That release lists no changes of its own; it was published alongside a move to BabelDOC 0.7.1.',
          'Support: the [README](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next#readme) says the maintainers give no usage help and close such issues.',
          'Project: a different repository and package from the original PDFMathTranslate.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install PDFMathTranslate-next',
        content: [
          '**Decide where your text may go before the first document.**',
        ],
        items: [
          'Default: [the code sets SiliconFlowFree](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/translate_engine_model.py); it [posts your text](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py) to api1 or api2.pdf2zh-next.com. One documentation line still names Google, which the [service page](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html) lists as deprecated.',
          'Local: pick Ollama, for example `pdf2zh_next paper.pdf --ollama --ollama-model gemma2`. The model must be pulled in Ollama first.',
          'Watermark: the [default output mode](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/model.py) is watermarked; use `--watermark-output-mode no_watermark` to change it.',
          'Downloads: take the Windows ZIP [with assets](https://pdf2zh-next.com/getting-started/INSTALLATION_winexe.html) if fonts and models should not be fetched at run time.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested PDFMathTranslate-next.',
      },
      overview: {
        id: 'what-is-pdfmathtranslate-next',
        title: 'What Is PDFMathTranslate-next?',
        content: [
          '**PDFMathTranslate-next reads a PDF, detects its layout and replaces the text with a translation.** It builds on the BabelDOC backend.',
          'The original PDFMathTranslate continues in its own repository and is [reviewed separately](/power-local-llm/pdfmathtranslate-review). Its README calls this one a fork meant for development, without compatibility promises.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Pick the Windows ZIP, the uv package or Docker.** The browser interface opens on port 7860.',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Website',
            'How to get it': '[pdf2zh-next.com](https://pdf2zh-next.com)',
          },
          {
            Option: 'Windows',
            'How to get it': '[win64 ZIP](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2), see [the guide](https://pdf2zh-next.com/getting-started/INSTALLATION_winexe.html)',
          },
          {
            Option: 'uv (macOS)',
            'How to get it': '`uv tool install --python 3.12 pdf2zh-next`, [guide](https://pdf2zh-next.com/getting-started/INSTALLATION_uv.html)',
          },
          {
            Option: 'Docker',
            'How to get it': '`docker run -d -p 7860:7860 awwaawwa/pdfmathtranslate-next`, [guide](https://pdf2zh-next.com/getting-started/INSTALLATION_docker.html)',
          },
          {
            Option: 'Browser interface',
            'How to get it': '`pdf2zh_next --gui`',
          },
          {
            Option: 'Source code',
            'How to get it': '[PDFMathTranslate-next](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next), AGPL-3.0',
          },
          {
            Option: 'Price',
            'How to get it': 'Free; paid services bill separately',
          },
        ],
        note: 'The uv guide asks for Python 3.10 to 3.12. No GPU is required, according to the project FAQ.',
      },
      features: {
        id: 'key-features',
        title: 'What It Does',
        content: [
          '**The documented features focus on papers.**',
        ],
        items: [
          '**Layout:** formulas, charts, contents and annotations are preserved, per the project.',
          '**Two files:** translated and bilingual output.',
          '**Services:** SiliconFlow, OpenAI-compatible APIs, DeepSeek, Ollama and others.',
          '**Interfaces:** command line, browser interface, Docker and a Python API.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Where your text goes depends on the service you pick.** With Ollama on your own computer it stays on your machines; with the free default or a cloud API it leaves them.',
          'The project says SiliconFlow provides the free service. We found no privacy policy for it on the pages we read. The program saves its settings under `~/.config/pdf2zh`, so protect that folder if you store API keys.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Readers of technical papers** who want equations left intact.',
          '**Ollama users** comfortable with a few options.',
          '**Not for you** if you need vendor support or private translation without changing settings.',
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
            Tool: '[PDFMathTranslate](/power-local-llm/pdfmathtranslate-review)',
            'What it is': 'The original project, `pdf2zh`',
            'Choose it when': 'you want its MCP mode or existing setup',
          },
          {
            Tool: '[TranslateBooksWithLLMs](/power-local-llm/translate-books-with-llms-review)',
            'What it is': 'Book and document translator with Ollama support',
            'Choose it when': 'you translate EPUB, subtitles or books',
          },
          {
            Tool: '[Immersive Translate](/power-local-llm/immersive-translate-review)',
            'What it is': 'Browser extension with a PDF option',
            'Choose it when': 'you mainly translate web pages',
          },
          {
            Tool: '[LibreTranslate](/power-local-llm/libretranslate-review)',
            'What it is': 'Self-hosted translation server with an API',
            'Choose it when': 'you want engine translation for your own programs',
          },
        ],
        note: 'Translation quality depends on the chosen service; we have not compared outputs.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is it the same as PDFMathTranslate?',
            a: 'No. It has its own repository, package name and documentation. Both translate PDFs and keep the layout.',
          },
          {
            q: 'Is the free service unlimited?',
            a: 'We found no published limit. The program asks the server for its request-rate settings.',
          },
          {
            q: 'Can I use it offline?',
            a: 'Choose a local engine and have the assets in place. The project can generate an offline asset package.',
          },
          {
            q: 'Which engines do the maintainers support directly?',
            a: 'The [service page](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html) lists SiliconFlow, OpenAI, DeepSeek and a few others as tier 1; Ollama is in the community tier.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'PDFMathTranslate-next is worth a look for layout-preserving paper translation if you set the engine yourself. Do not feed it confidential files on the default setting.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[pdf2zh-next.com](https://pdf2zh-next.com), official website.',
          '[README](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next#readme), installation, licence and support notice.',
          '[translate_engine_model.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/translate_engine_model.py), default engine and Ollama settings.',
          '[siliconflowfree.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py), where the free engine sends requests.',
          '[model.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/model.py), watermark default.',
          '[v2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2), release of 7 November 2026.',
          '[Translation services](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html), engine support tiers.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[PDFMathTranslate Review](/power-local-llm/pdfmathtranslate-review), the original project.',
          '[Argos Translate Review](/power-local-llm/argos-translate-review), an offline translation library.',
          '[Ollama Review](/power-local-llm/ollama-review), the local model server.',
          '[Local AI Software Directory](/directory)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'PDFMathTranslate-next Review: Translate PDFs, Keep Layout',
      description: 'PDFMathTranslate-next translates PDFs while keeping layout and formulas, and can run with Ollama. Setup, translation services and privacy checks.',
      url: 'https://www.promptquorum.com/power-local-llm/pdfmathtranslate-next-review',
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
        audienceType: 'Students and researchers who want translated papers with intact layout and need to know where the text goes.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'PDFMathTranslate-next',
        },
        {
          '@type': 'Thing',
          name: 'pdf2zh-next',
        },
        {
          '@type': 'Thing',
          name: 'PDF translation',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/pdfmathtranslate-next-review',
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
          name: 'PDFMathTranslate-next Review',
          item: 'https://www.promptquorum.com/power-local-llm/pdfmathtranslate-next-review',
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
    title: 'PDFMathTranslate-next im Check: PDFs übersetzen',
    seoTitle: 'PDFMathTranslate-next im Check: PDFs übersetzen',
    intro: 'PDFMathTranslate-next, installiert als `pdf2zh-next`, übersetzt wissenschaftliche PDFs und erhält das Layout. Es läuft auf Ihrem Rechner, der voreingestellte Übersetzungsdienst ist aber online: In [Version 2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py) geht der Text an einen Proxy auf pdf2zh-next.com. PromptQuorum hat das Programm weder installiert noch getestet.',
    metaDescription: 'PDFMathTranslate-next übersetzt PDFs mit erhaltenem Layout und Formeln und kann mit Ollama laufen. Setup, Übersetzungsdienste und Datenschutzprüfung.',
    twitterDescription: 'PDFMathTranslate-next übersetzt PDFs mit erhaltenem Layout und Formeln und kann mit Ollama laufen. Setup, Übersetzungsdienste und Datenschutzprüfung.',
    audience: 'Studierende und Forschende, die übersetzte Paper mit intaktem Layout wollen und wissen müssen, wohin der Text geht.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PDFMathTranslate-next Test',
    targetKeywords: [
      'PDFMathTranslate-next Test',
      'pdf2zh-next',
      'pdfmathtranslate next',
      'pdf2zh next ollama',
      'pdf2zh 2.0',
    ],
    current_models_mentioned: [
      'gemma2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PDFMathTranslate-next ist die eigenständige 2.x-Linie von PDFMathTranslate, ein AGPL-3.0-Werkzeug für übersetzte und zweisprachige PDFs.** **Lokales Übersetzen ist möglich, muss aber gewählt werden.**',
    quickAnswerTop: {
      de: {
        question: 'Übersetzt PDFMathTranslate-next standardmäßig offline?',
        answer: 'Nein. Voreingestellt ist in 2.10.2 SiliconFlowFree, ein Online-Dienst. Für ein eigenes Modell wählen Sie Ollama oder Xinference.',
        bullets: [
          'Kostenlos und quelloffen unter AGPL-3.0.',
          'Windows-ZIP, uv-Paket oder Docker.',
          'Für ein lokales Modell `--ollama` wählen.',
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
        label: 'Bevor Sie PDFMathTranslate-next installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist PDFMathTranslate-next?',
        anchor: 'what-is-pdfmathtranslate-next',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen sich die Software eignet',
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
            text: 'PDFMathTranslate-next übersetzt PDF-Dokumente und erzeugt eine übersetzte und eine zweisprachige Fassung im Originallayout.',
          },
          {
            type: 'plain-terms',
            text: 'Sie geben ihm ein Paper und erhalten die Seiten in einer anderen Sprache; Formeln und Abbildungen bleiben an ihrem Platz.',
          },
        ],
        items: [
          'Pflege: Version [2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2) stammt vom 7. November 2026, daher keine Warnung wegen Stillstands.',
          'Diese Version nennt keine eigenen Änderungen; sie erschien zusammen mit dem Wechsel auf BabelDOC 0.7.1.',
          'Hilfe: Laut [README](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next#readme) geben die Betreuer keine Anwendungshilfe und schließen solche Meldungen.',
          'Projekt: eigenes Repository und Paket, getrennt vom ursprünglichen PDFMathTranslate.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie PDFMathTranslate-next installieren',
        content: [
          '**Legen Sie vor dem ersten Dokument fest, wohin Ihr Text darf.**',
        ],
        items: [
          'Standard: [Der Code setzt SiliconFlowFree](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/translate_engine_model.py); der Dienst [sendet Ihren Text](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py) an api1 oder api2.pdf2zh-next.com. Eine Zeile der Doku nennt noch Google, das die [Dienstseite](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html) als veraltet führt.',
          'Lokal: Wählen Sie Ollama, etwa `pdf2zh_next paper.pdf --ollama --ollama-model gemma2`. Das Modell muss vorher in Ollama geladen sein.',
          'Wasserzeichen: Die [voreingestellte Ausgabe](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/model.py) trägt ein Wasserzeichen; `--watermark-output-mode no_watermark` ändert das.',
          'Downloads: Nehmen Sie das Windows-ZIP [mit Ressourcen](https://pdf2zh-next.com/getting-started/INSTALLATION_winexe.html), wenn Schriften und Modelle nicht zur Laufzeit geladen werden sollen.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat PDFMathTranslate-next weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-pdfmathtranslate-next',
        title: 'Was ist PDFMathTranslate-next?',
        content: [
          '**PDFMathTranslate-next liest ein PDF, erkennt das Layout und ersetzt den Text durch eine Übersetzung.** Es baut auf dem Backend BabelDOC auf.',
          'Das ursprüngliche PDFMathTranslate läuft in eigenem Repository weiter und wird [separat besprochen](/de/power-local-llm/pdfmathtranslate-review). Dessen README nennt dieses Projekt einen Fork für die Entwicklung ohne Kompatibilitätszusagen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Wählen Sie Windows-ZIP, uv-Paket oder Docker.** Die Weboberfläche läuft auf Port 7860.',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'Website',
            Bezug: '[pdf2zh-next.com](https://pdf2zh-next.com)',
          },
          {
            Option: 'Windows',
            Bezug: '[win64-ZIP](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2), siehe [Anleitung](https://pdf2zh-next.com/getting-started/INSTALLATION_winexe.html)',
          },
          {
            Option: 'uv (macOS)',
            Bezug: '`uv tool install --python 3.12 pdf2zh-next`, [Anleitung](https://pdf2zh-next.com/getting-started/INSTALLATION_uv.html)',
          },
          {
            Option: 'Docker',
            Bezug: '`docker run -d -p 7860:7860 awwaawwa/pdfmathtranslate-next`, [Anleitung](https://pdf2zh-next.com/getting-started/INSTALLATION_docker.html)',
          },
          {
            Option: 'Weboberfläche',
            Bezug: '`pdf2zh_next --gui`',
          },
          {
            Option: 'Quellcode',
            Bezug: '[PDFMathTranslate-next](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next), AGPL-3.0',
          },
          {
            Option: 'Preis',
            Bezug: 'Kostenlos; Bezahldienste rechnen selbst ab',
          },
        ],
        note: 'Die uv-Anleitung verlangt Python 3.10 bis 3.12. Laut Projekt-FAQ ist keine GPU nötig.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen',
        content: [
          '**Die dokumentierten Funktionen zielen auf Fachaufsätze.**',
        ],
        items: [
          '**Layout:** Formeln, Diagramme, Verzeichnisse und Anmerkungen bleiben laut Projekt erhalten.',
          '**Zwei Dateien:** übersetzte und zweisprachige Ausgabe.',
          '**Dienste:** SiliconFlow, OpenAI-kompatible APIs, DeepSeek, Ollama und weitere.',
          '**Oberflächen:** Kommandozeile, Weboberfläche, Docker und eine Python-API.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Wohin der Text geht, hängt vom gewählten Dienst ab.** Mit Ollama auf dem eigenen Rechner bleibt er auf Ihren Geräten; mit dem Gratis-Standard oder einer Cloud-API verlässt er sie.',
          'Laut Projekt stellt SiliconFlow den Gratisdienst bereit. Eine Datenschutzerklärung dazu fanden wir auf den gelesenen Seiten nicht. Einstellungen liegen unter `~/.config/pdf2zh`; schützen Sie den Ordner, wenn dort API-Schlüssel liegen.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die Software eignet',
        items: [
          '**Leser technischer Paper**, die Gleichungen intakt wollen.',
          '**Ollama-Nutzer**, die ein paar Optionen setzen können.',
          '**Nichts für Sie**, wenn Sie Support oder private Übersetzung ohne Einstellungen brauchen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'Programm',
          'Was es ist',
          'Passend, wenn',
        ],
        rows: [
          {
            Programm: '[PDFMathTranslate](/de/power-local-llm/pdfmathtranslate-review)',
            'Was es ist': 'Das ursprüngliche Projekt `pdf2zh`',
            'Passend, wenn': 'Sie dessen MCP-Modus oder Ihre Einrichtung nutzen',
          },
          {
            Programm: '[TranslateBooksWithLLMs](/de/power-local-llm/translate-books-with-llms-review)',
            'Was es ist': 'Buch- und Dokumentübersetzer mit Ollama',
            'Passend, wenn': 'Sie EPUB, Untertitel oder Bücher übersetzen',
          },
          {
            Programm: '[Immersive Translate](/de/power-local-llm/immersive-translate-review)',
            'Was es ist': 'Browsererweiterung mit PDF-Option',
            'Passend, wenn': 'Sie vor allem Webseiten übersetzen',
          },
          {
            Programm: '[LibreTranslate](/de/power-local-llm/libretranslate-review)',
            'Was es ist': 'Selbst gehosteter Übersetzungsserver mit API',
            'Passend, wenn': 'eigene Programme übersetzen lassen wollen',
          },
        ],
        note: 'Die Qualität hängt vom Dienst ab; wir haben keine Ausgaben verglichen.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist es dasselbe wie PDFMathTranslate?',
            a: 'Nein. Es hat eigenes Repository, Paket und eigene Doku. Beide übersetzen PDFs und erhalten das Layout.',
          },
          {
            q: 'Ist der Gratisdienst unbegrenzt?',
            a: 'Eine veröffentlichte Grenze fanden wir nicht. Das Programm fragt beim Server die zulässige Anfragerate ab.',
          },
          {
            q: 'Geht es offline?',
            a: 'Wählen Sie einen lokalen Dienst und halten Sie die Ressourcen bereit. Ein Offline-Ressourcenpaket lässt sich erzeugen.',
          },
          {
            q: 'Welche Dienste betreuen die Entwickler selbst?',
            a: 'Die [Dienstseite](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html) führt SiliconFlow, OpenAI, DeepSeek und wenige weitere als Stufe 1; Ollama gehört zur Community-Stufe.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'PDFMathTranslate-next lohnt sich für layouttreue Paper-Übersetzung, wenn Sie den Dienst selbst einstellen. Geben Sie ihm mit der Voreinstellung keine vertraulichen Dateien.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[pdf2zh-next.com](https://pdf2zh-next.com), offizielle Website.',
          '[README](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next#readme), Installation, Lizenz und Support-Hinweis.',
          '[translate_engine_model.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/translate_engine_model.py), Standarddienst und Ollama-Einstellungen.',
          '[siliconflowfree.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py), Ziel der Anfragen des Gratisdienstes.',
          '[model.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/model.py), Wasserzeichen-Vorgabe.',
          '[v2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2), Version vom 7. November 2026.',
          '[Translation services](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html), Support-Stufen der Dienste.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[PDFMathTranslate Review](/de/power-local-llm/pdfmathtranslate-review), das ursprüngliche Projekt.',
          '[Argos Translate Review](/de/power-local-llm/argos-translate-review), eine Offline-Übersetzungsbibliothek.',
          '[Ollama Review](/de/power-local-llm/ollama-review), der lokale Modellserver.',
          '[Verzeichnis für lokale KI-Software](/de/directory)',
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
    title: 'PDFMathTranslate-next : traduction de PDF fidèle',
    seoTitle: 'PDFMathTranslate-next : traduction de PDF fidèle',
    intro: 'PDFMathTranslate-next, installé sous le nom `pdf2zh-next`, traduit des PDF scientifiques en gardant la mise en page. Il tourne sur votre ordinateur, mais le service de traduction par défaut est en ligne : dans la [version 2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py), le texte part vers un proxy sur pdf2zh-next.com. PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'PDFMathTranslate-next traduit les PDF en gardant mise en page et formules, et peut fonctionner avec Ollama.',
    twitterDescription: 'PDFMathTranslate-next traduit les PDF en gardant mise en page et formules, et peut fonctionner avec Ollama.',
    audience: 'Étudiants et chercheurs qui veulent des articles traduits à la mise en page intacte et savoir où part le texte.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis PDFMathTranslate-next',
    targetKeywords: [
      'avis PDFMathTranslate-next',
      'pdf2zh-next',
      'pdfmathtranslate next',
      'pdf2zh next ollama',
      'pdf2zh 2.0',
    ],
    current_models_mentioned: [
      'gemma2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PDFMathTranslate-next est la lignée 2.x distincte de PDFMathTranslate, un outil AGPL-3.0 qui produit des PDF traduits et bilingues.** **La traduction locale est possible, mais il faut la choisir.**',
    quickAnswerTop: {
      fr: {
        question: 'PDFMathTranslate-next traduit-il hors ligne par défaut ?',
        answer: 'Non. En 2.10.2, le moteur par défaut est SiliconFlowFree, un service en ligne. Choisissez Ollama ou Xinference pour utiliser votre modèle.',
        bullets: [
          'Gratuit et open source sous AGPL-3.0.',
          'ZIP Windows, paquet uv ou Docker.',
          'Choisir `--ollama` pour un modèle local.',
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
        label: 'Avant d’installer PDFMathTranslate-next',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que PDFMathTranslate-next ?',
        anchor: 'what-is-pdfmathtranslate-next',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions',
        anchor: 'key-features',
      },
      {
        label: 'Circulation des données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'À qui s’adresse l’outil',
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
            text: 'PDFMathTranslate-next traduit des documents PDF et produit une version traduite et une version bilingue avec la mise en page d’origine.',
          },
          {
            type: 'plain-terms',
            text: 'Vous lui donnez un article et récupérez les pages dans une autre langue, formules et figures à leur place.',
          },
        ],
        items: [
          'Suivi : la version [2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2) date du 7 novembre 2026, aucun avertissement de projet inactif.',
          'Cette version n’annonce aucun changement propre ; elle accompagne le passage à BabelDOC 0.7.1.',
          'Aide : selon le [README](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next#readme), les mainteneurs n’assurent aucune assistance d’usage et ferment ces tickets.',
          'Projet : dépôt et paquet distincts du PDFMathTranslate d’origine.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer PDFMathTranslate-next',
        content: [
          '**Décidez où votre texte peut aller avant le premier document.**',
        ],
        items: [
          'Par défaut : [le code règle SiliconFlowFree](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/translate_engine_model.py), qui [envoie votre texte](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py) à api1 ou api2.pdf2zh-next.com. Une ligne de la documentation cite encore Google, que la [page des services](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html) classe comme obsolète.',
          'Local : choisissez Ollama, par exemple `pdf2zh_next paper.pdf --ollama --ollama-model gemma2`. Le modèle doit d’abord être téléchargé dans Ollama.',
          'Filigrane : le [mode de sortie par défaut](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/model.py) ajoute un filigrane ; `--watermark-output-mode no_watermark` le change.',
          'Téléchargements : prenez le ZIP Windows [avec ressources](https://pdf2zh-next.com/getting-started/INSTALLATION_winexe.html) pour éviter de récupérer polices et modèles à l’exécution.',
        ],
        note: 'Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé PDFMathTranslate-next.',
      },
      overview: {
        id: 'what-is-pdfmathtranslate-next',
        title: 'Qu’est-ce que PDFMathTranslate-next ?',
        content: [
          '**PDFMathTranslate-next lit un PDF, détecte sa mise en page et remplace le texte par une traduction.** Il s’appuie sur le moteur BabelDOC.',
          'Le PDFMathTranslate d’origine vit dans son propre dépôt et fait l’objet d’un [avis séparé](/fr/power-local-llm/pdfmathtranslate-review). Son README qualifie ce projet de fork destiné au développement, sans garantie de compatibilité.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Choisissez le ZIP Windows, le paquet uv ou Docker.** L’interface web s’ouvre sur le port 7860.',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Site web',
            'Comment l’obtenir': '[pdf2zh-next.com](https://pdf2zh-next.com)',
          },
          {
            Option: 'Windows',
            'Comment l’obtenir': '[ZIP win64](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2), voir [le guide](https://pdf2zh-next.com/getting-started/INSTALLATION_winexe.html)',
          },
          {
            Option: 'uv (macOS)',
            'Comment l’obtenir': '`uv tool install --python 3.12 pdf2zh-next`, [guide](https://pdf2zh-next.com/getting-started/INSTALLATION_uv.html)',
          },
          {
            Option: 'Docker',
            'Comment l’obtenir': '`docker run -d -p 7860:7860 awwaawwa/pdfmathtranslate-next`, [guide](https://pdf2zh-next.com/getting-started/INSTALLATION_docker.html)',
          },
          {
            Option: 'Interface web',
            'Comment l’obtenir': '`pdf2zh_next --gui`',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[PDFMathTranslate-next](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next), AGPL-3.0',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit ; les services payants facturent à part',
          },
        ],
        note: 'Le guide uv demande Python 3.10 à 3.12. Aucun GPU n’est requis selon la FAQ du projet.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions',
        content: [
          '**Les fonctions documentées visent les articles scientifiques.**',
        ],
        items: [
          '**Mise en page :** formules, graphiques, sommaire et annotations conservés, selon le projet.',
          '**Deux fichiers :** sortie traduite et bilingue.',
          '**Services :** SiliconFlow, API compatibles OpenAI, DeepSeek, Ollama et d’autres.',
          '**Interfaces :** ligne de commande, navigateur, Docker et API Python.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Circulation des données et confidentialité',
        content: [
          '**Le trajet du texte dépend du service choisi.** Avec Ollama sur votre ordinateur, il reste sur vos machines ; avec le service gratuit par défaut ou une API cloud, il en sort.',
          'Le projet indique que SiliconFlow fournit le service gratuit. Nous n’avons trouvé aucune politique de confidentialité à son sujet sur les pages lues. Les réglages sont sous `~/.config/pdf2zh` : protégez ce dossier s’il contient des clés d’API.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui s’adresse l’outil',
        items: [
          '**Lecteurs d’articles techniques** qui veulent des équations intactes.',
          '**Utilisateurs d’Ollama** à l’aise avec quelques options.',
          '**Pas pour vous** s’il vous faut un support ou une traduction privée sans réglage.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Outil',
          'Ce que c’est',
          'À choisir si',
        ],
        rows: [
          {
            Outil: '[PDFMathTranslate](/fr/power-local-llm/pdfmathtranslate-review)',
            'Ce que c’est': 'Le projet d’origine, `pdf2zh`',
            'À choisir si': 'vous voulez son mode MCP ou votre installation',
          },
          {
            Outil: '[TranslateBooksWithLLMs](/fr/power-local-llm/translate-books-with-llms-review)',
            'Ce que c’est': 'Traducteur de livres et documents avec Ollama',
            'À choisir si': 'vous traduisez EPUB, sous-titres ou livres',
          },
          {
            Outil: '[Immersive Translate](/fr/power-local-llm/immersive-translate-review)',
            'Ce que c’est': 'Extension de navigateur avec option PDF',
            'À choisir si': 'vous traduisez surtout des pages web',
          },
          {
            Outil: '[LibreTranslate](/fr/power-local-llm/libretranslate-review)',
            'Ce que c’est': 'Serveur de traduction auto-hébergé avec API',
            'À choisir si': 'vos programmes doivent traduire',
          },
        ],
        note: 'La qualité dépend du service ; nous n’avons pas comparé les résultats.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Est-ce la même chose que PDFMathTranslate ?',
            a: 'Non. Dépôt, paquet et documentation sont distincts. Les deux traduisent des PDF en gardant la mise en page.',
          },
          {
            q: 'Le service gratuit est-il illimité ?',
            a: 'Nous n’avons trouvé aucune limite publiée. Le programme demande au serveur le débit de requêtes autorisé.',
          },
          {
            q: 'Peut-on travailler hors ligne ?',
            a: 'Choisissez un moteur local avec les ressources en place. Un paquet de ressources hors ligne peut être généré.',
          },
          {
            q: 'Quels services les développeurs suivent-ils ?',
            a: 'La [page des services](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html) classe SiliconFlow, OpenAI, DeepSeek et quelques autres au niveau 1 ; Ollama relève de la communauté.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'PDFMathTranslate-next mérite un essai pour traduire des articles sans casser la mise en page, si vous réglez le moteur vous-même. Ne lui confiez pas de fichiers confidentiels avec le réglage par défaut.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[pdf2zh-next.com](https://pdf2zh-next.com), site officiel.',
          '[README](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next#readme), installation, licence et avis d’assistance.',
          '[translate_engine_model.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/translate_engine_model.py), moteur par défaut et réglages Ollama.',
          '[siliconflowfree.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py), destination des requêtes du service gratuit.',
          '[model.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/model.py), filigrane par défaut.',
          '[v2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2), version du 7 novembre 2026.',
          '[Translation services](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html), niveaux de prise en charge.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[PDFMathTranslate Review](/fr/power-local-llm/pdfmathtranslate-review), le projet d’origine.',
          '[Argos Translate Review](/fr/power-local-llm/argos-translate-review), une bibliothèque de traduction hors ligne.',
          '[Ollama Review](/fr/power-local-llm/ollama-review), le serveur de modèles local.',
          '[Annuaire des logiciels d’IA locale](/fr/directory)',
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
    title: 'PDFMathTranslate-next: traduce PDF y conserva el diseño',
    seoTitle: 'PDFMathTranslate-next: traduce PDF y conserva el diseño',
    intro: 'PDFMathTranslate-next, instalado como `pdf2zh-next`, traduce PDF científicos conservando el diseño. Se ejecuta en tu equipo, pero el servicio de traducción por defecto está en línea: en la [versión 2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py) el texto va a un proxy en pdf2zh-next.com. PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'PDFMathTranslate-next traduce PDF conservando el diseño y las fórmulas, y puede funcionar con Ollama. Configuración, servicios de traducción y privacidad.',
    twitterDescription: 'PDFMathTranslate-next traduce PDF conservando el diseño y las fórmulas, y puede funcionar con Ollama. Configuración, servicios de traducción y privacidad.',
    audience: 'Estudiantes e investigadores que quieren artículos traducidos con el diseño intacto y saber adónde va el texto.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PDFMathTranslate-next opinión',
    targetKeywords: [
      'PDFMathTranslate-next opinión',
      'pdf2zh-next',
      'pdfmathtranslate next',
      'pdf2zh next ollama',
      'pdf2zh 2.0',
    ],
    current_models_mentioned: [
      'gemma2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PDFMathTranslate-next es la línea 2.x independiente de PDFMathTranslate, una herramienta AGPL-3.0 que genera PDF traducidos y bilingües.** **La traducción local es posible, pero hay que elegirla.**',
    quickAnswerTop: {
      es: {
        question: '¿PDFMathTranslate-next traduce sin conexión por defecto?',
        answer: 'No. En 2.10.2 el motor por defecto es SiliconFlowFree, un servicio en línea. Elige Ollama o Xinference para usar tu propio modelo.',
        bullets: [
          'Gratis y de código abierto bajo AGPL-3.0.',
          'ZIP para Windows, paquete uv o Docker.',
          'Usa `--ollama` para un modelo local.',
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
        label: 'Antes de instalar PDFMathTranslate-next',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es PDFMathTranslate-next?',
        anchor: 'what-is-pdfmathtranslate-next',
      },
      {
        label: 'Cómo obtenerlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'A quién le conviene',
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
            text: 'PDFMathTranslate-next traduce documentos PDF y genera una copia traducida y otra bilingüe con el diseño original.',
          },
          {
            type: 'plain-terms',
            text: 'Le das un artículo y recibes las páginas en otro idioma, con fórmulas y figuras en su sitio.',
          },
        ],
        items: [
          'Mantenimiento: la versión [2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2) es del 7 de noviembre de 2026, así que no hay aviso de proyecto parado.',
          'Esa versión no enumera cambios propios; salió junto con el paso a BabelDOC 0.7.1.',
          'Ayuda: según el [README](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next#readme), los responsables no dan soporte de uso y cierran esas incidencias.',
          'Proyecto: repositorio y paquete distintos del PDFMathTranslate original.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar PDFMathTranslate-next',
        content: [
          '**Decide adónde puede ir tu texto antes del primer documento.**',
        ],
        items: [
          'Por defecto: [el código fija SiliconFlowFree](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/translate_engine_model.py), que [envía tu texto](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py) a api1 o api2.pdf2zh-next.com. Una línea de la documentación aún cita Google, que la [página de servicios](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html) da por obsoleto.',
          'Local: elige Ollama, por ejemplo `pdf2zh_next paper.pdf --ollama --ollama-model gemma2`. Antes hay que descargar el modelo en Ollama.',
          'Marca de agua: el [modo de salida por defecto](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/model.py) la añade; `--watermark-output-mode no_watermark` lo cambia.',
          'Descargas: usa el ZIP de Windows [con recursos](https://pdf2zh-next.com/getting-started/INSTALLATION_winexe.html) si no quieres bajar fuentes y modelos al ejecutar.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado PDFMathTranslate-next.',
      },
      overview: {
        id: 'what-is-pdfmathtranslate-next',
        title: '¿Qué es PDFMathTranslate-next?',
        content: [
          '**PDFMathTranslate-next lee un PDF, detecta su diseño y sustituye el texto por una traducción.** Se apoya en el motor BabelDOC.',
          'El PDFMathTranslate original sigue en su propio repositorio y tiene [análisis aparte](/es/power-local-llm/pdfmathtranslate-review). Su README describe este proyecto como una bifurcación para desarrollo, sin garantías de compatibilidad.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Elige el ZIP de Windows, el paquete uv o Docker.** La interfaz web se abre en el puerto 7860.',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[pdf2zh-next.com](https://pdf2zh-next.com)',
          },
          {
            'Opción': 'Windows',
            'Cómo obtenerlo': '[ZIP win64](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2), ver [la guía](https://pdf2zh-next.com/getting-started/INSTALLATION_winexe.html)',
          },
          {
            'Opción': 'uv (macOS)',
            'Cómo obtenerlo': '`uv tool install --python 3.12 pdf2zh-next`, [guía](https://pdf2zh-next.com/getting-started/INSTALLATION_uv.html)',
          },
          {
            'Opción': 'Docker',
            'Cómo obtenerlo': '`docker run -d -p 7860:7860 awwaawwa/pdfmathtranslate-next`, [guía](https://pdf2zh-next.com/getting-started/INSTALLATION_docker.html)',
          },
          {
            'Opción': 'Interfaz web',
            'Cómo obtenerlo': '`pdf2zh_next --gui`',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[PDFMathTranslate-next](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next), AGPL-3.0',
          },
          {
            'Opción': 'Precio',
            'Cómo obtenerlo': 'Gratis; los servicios de pago facturan aparte',
          },
        ],
        note: 'La guía de uv pide Python 3.10 a 3.12. Según la FAQ del proyecto, no hace falta GPU.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones',
        content: [
          '**Las funciones documentadas se centran en artículos.**',
        ],
        items: [
          '**Diseño:** fórmulas, gráficos, índice y anotaciones se conservan, según el proyecto.',
          '**Dos archivos:** salida traducida y bilingüe.',
          '**Servicios:** SiliconFlow, APIs compatibles con OpenAI, DeepSeek, Ollama y otros.',
          '**Interfaces:** línea de comandos, navegador, Docker y API de Python.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**El destino del texto depende del servicio elegido.** Con Ollama en tu equipo se queda en tus máquinas; con el servicio gratuito por defecto o una API en la nube sale de ellas.',
          'El proyecto indica que SiliconFlow presta el servicio gratuito. No encontramos política de privacidad para él en las páginas leídas. Los ajustes se guardan en `~/.config/pdf2zh`; protege la carpeta si contiene claves de API.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'A quién le conviene',
        items: [
          '**Lectores de artículos técnicos** que quieren ecuaciones intactas.',
          '**Usuarios de Ollama** que manejan algunas opciones.',
          '**No es para ti** si necesitas soporte o traducción privada sin ajustar nada.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Herramienta',
          'Qué es',
          'Elígela si',
        ],
        rows: [
          {
            Herramienta: '[PDFMathTranslate](/es/power-local-llm/pdfmathtranslate-review)',
            'Qué es': 'El proyecto original, `pdf2zh`',
            'Elígela si': 'quieres su modo MCP o tu instalación actual',
          },
          {
            Herramienta: '[TranslateBooksWithLLMs](/es/power-local-llm/translate-books-with-llms-review)',
            'Qué es': 'Traductor de libros y documentos con Ollama',
            'Elígela si': 'traduces EPUB, subtítulos o libros',
          },
          {
            Herramienta: '[Immersive Translate](/es/power-local-llm/immersive-translate-review)',
            'Qué es': 'Extensión de navegador con opción PDF',
            'Elígela si': 'traduces sobre todo páginas web',
          },
          {
            Herramienta: '[LibreTranslate](/es/power-local-llm/libretranslate-review)',
            'Qué es': 'Servidor de traducción autoalojado con API',
            'Elígela si': 'tus programas necesitan traducir',
          },
        ],
        note: 'La calidad depende del servicio; no hemos comparado resultados.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es lo mismo que PDFMathTranslate?',
            a: 'No. Tiene repositorio, paquete y documentación propios. Ambos traducen PDF conservando el diseño.',
          },
          {
            q: '¿El servicio gratuito es ilimitado?',
            a: 'No encontramos un límite publicado. El programa pide al servidor el ritmo de peticiones permitido.',
          },
          {
            q: '¿Se puede usar sin conexión?',
            a: 'Elige un motor local con los recursos ya descargados. Se puede generar un paquete de recursos sin conexión.',
          },
          {
            q: '¿Qué motores mantienen los responsables?',
            a: 'La [página de servicios](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html) sitúa SiliconFlow, OpenAI, DeepSeek y pocos más en el nivel 1; Ollama es de la comunidad.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'PDFMathTranslate-next merece una prueba para traducir artículos sin romper el diseño si configuras tú el motor. No le des archivos confidenciales con el ajuste por defecto.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[pdf2zh-next.com](https://pdf2zh-next.com), sitio oficial.',
          '[README](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next#readme), instalación, licencia y aviso de soporte.',
          '[translate_engine_model.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/translate_engine_model.py), motor por defecto y ajustes de Ollama.',
          '[siliconflowfree.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py), destino de las peticiones del servicio gratuito.',
          '[model.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/model.py), marca de agua por defecto.',
          '[v2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2), versión del 7 de noviembre de 2026.',
          '[Translation services](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html), niveles de soporte.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[PDFMathTranslate Review](/es/power-local-llm/pdfmathtranslate-review), el proyecto original.',
          '[Argos Translate Review](/es/power-local-llm/argos-translate-review), una biblioteca de traducción sin conexión.',
          '[Ollama Review](/es/power-local-llm/ollama-review), el servidor de modelos local.',
          '[Directorio de software de IA local](/es/directory)',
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
    title: 'PDFMathTranslate-next: traduza PDFs e mantenha o layout',
    seoTitle: 'PDFMathTranslate-next: traduza PDFs e mantenha o layout',
    intro: 'O PDFMathTranslate-next, instalado como `pdf2zh-next`, traduz PDFs científicos preservando o layout. Ele roda no seu computador, mas o serviço de tradução padrão é online: na [versão 2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py) o texto vai para um proxy em pdf2zh-next.com. A PromptQuorum não o instalou nem testou.',
    metaDescription: 'PDFMathTranslate-next traduz PDFs mantendo layout e fórmulas, e pode funcionar com Ollama.',
    twitterDescription: 'PDFMathTranslate-next traduz PDFs mantendo layout e fórmulas, e pode funcionar com Ollama.',
    audience: 'Estudantes e pesquisadores que querem artigos traduzidos com o layout intacto e saber para onde vai o texto.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PDFMathTranslate-next análise',
    targetKeywords: [
      'PDFMathTranslate-next análise',
      'pdf2zh-next',
      'pdfmathtranslate next',
      'pdf2zh next ollama',
      'pdf2zh 2.0',
    ],
    current_models_mentioned: [
      'gemma2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O PDFMathTranslate-next é a linha 2.x separada do PDFMathTranslate, uma ferramenta AGPL-3.0 que gera PDFs traduzidos e bilíngues.** **A tradução local é possível, mas precisa ser escolhida.**',
    quickAnswerTop: {
      pt: {
        question: 'O PDFMathTranslate-next traduz offline por padrão?',
        answer: 'Não. Na 2.10.2 o motor padrão é o SiliconFlowFree, um serviço online. Escolha Ollama ou Xinference para usar seu próprio modelo.',
        bullets: [
          'Gratuito e de código aberto sob AGPL-3.0.',
          'ZIP para Windows, pacote uv ou Docker.',
          'Use `--ollama` para um modelo local.',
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
        label: 'Antes de instalar o PDFMathTranslate-next',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o PDFMathTranslate-next?',
        anchor: 'what-is-pdfmathtranslate-next',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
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
            text: 'O PDFMathTranslate-next traduz documentos PDF e gera uma cópia traduzida e outra bilíngue com o layout original.',
          },
          {
            type: 'plain-terms',
            text: 'Você entrega um artigo e recebe as páginas em outro idioma, com fórmulas e figuras no lugar.',
          },
        ],
        items: [
          'Manutenção: a versão [2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2) é de 7 de novembro de 2026, portanto não há aviso de projeto parado.',
          'Essa versão não lista mudanças próprias; saiu junto com a passagem para o BabelDOC 0.7.1.',
          'Ajuda: segundo o [README](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next#readme), os mantenedores não dão suporte de uso e fecham esses chamados.',
          'Projeto: repositório e pacote diferentes do PDFMathTranslate original.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o PDFMathTranslate-next',
        content: [
          '**Decida para onde seu texto pode ir antes do primeiro documento.**',
        ],
        items: [
          'Padrão: [o código define SiliconFlowFree](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/translate_engine_model.py), que [envia seu texto](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py) para api1 ou api2.pdf2zh-next.com. Uma linha da documentação ainda cita o Google, que a [página de serviços](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html) marca como obsoleto.',
          'Local: escolha o Ollama, por exemplo `pdf2zh_next paper.pdf --ollama --ollama-model gemma2`. Antes é preciso baixar o modelo no Ollama.',
          'Marca d’água: o [modo de saída padrão](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/model.py) a adiciona; `--watermark-output-mode no_watermark` muda isso.',
          'Downloads: use o ZIP do Windows [com recursos](https://pdf2zh-next.com/getting-started/INSTALLATION_winexe.html) se não quiser baixar fontes e modelos na execução.',
        ],
        note: 'Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o PDFMathTranslate-next.',
      },
      overview: {
        id: 'what-is-pdfmathtranslate-next',
        title: 'O que é o PDFMathTranslate-next?',
        content: [
          '**O PDFMathTranslate-next lê um PDF, detecta o layout e substitui o texto por uma tradução.** Ele se apoia no motor BabelDOC.',
          'O PDFMathTranslate original segue em repositório próprio e tem [análise separada](/pt/power-local-llm/pdfmathtranslate-review). O README dele chama este projeto de fork voltado ao desenvolvimento, sem garantias de compatibilidade.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Escolha o ZIP do Windows, o pacote uv ou Docker.** A interface web abre na porta 7860.',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Site',
            'Como obter': '[pdf2zh-next.com](https://pdf2zh-next.com)',
          },
          {
            'Opção': 'Windows',
            'Como obter': '[ZIP win64](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2), veja [o guia](https://pdf2zh-next.com/getting-started/INSTALLATION_winexe.html)',
          },
          {
            'Opção': 'uv (macOS)',
            'Como obter': '`uv tool install --python 3.12 pdf2zh-next`, [guia](https://pdf2zh-next.com/getting-started/INSTALLATION_uv.html)',
          },
          {
            'Opção': 'Docker',
            'Como obter': '`docker run -d -p 7860:7860 awwaawwa/pdfmathtranslate-next`, [guia](https://pdf2zh-next.com/getting-started/INSTALLATION_docker.html)',
          },
          {
            'Opção': 'Interface web',
            'Como obter': '`pdf2zh_next --gui`',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[PDFMathTranslate-next](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next), AGPL-3.0',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Gratuito; serviços pagos cobram à parte',
          },
        ],
        note: 'O guia do uv pede Python 3.10 a 3.12. Segundo o FAQ do projeto, não é preciso GPU.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos',
        content: [
          '**Os recursos documentados focam em artigos.**',
        ],
        items: [
          '**Layout:** fórmulas, gráficos, sumário e anotações são preservados, segundo o projeto.',
          '**Dois arquivos:** saída traduzida e bilíngue.',
          '**Serviços:** SiliconFlow, APIs compatíveis com OpenAI, DeepSeek, Ollama e outros.',
          '**Interfaces:** linha de comando, navegador, Docker e API Python.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**O destino do texto depende do serviço escolhido.** Com o Ollama no seu computador ele fica nas suas máquinas; com o serviço gratuito padrão ou uma API na nuvem, sai delas.',
          'O projeto informa que o SiliconFlow fornece o serviço gratuito. Não encontramos política de privacidade dele nas páginas lidas. As configurações ficam em `~/.config/pdf2zh`; proteja a pasta se houver chaves de API.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Leitores de artigos técnicos** que querem equações intactas.',
          '**Usuários do Ollama** à vontade com algumas opções.',
          '**Não é para você** se precisa de suporte ou tradução privada sem configurar nada.',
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
            Ferramenta: '[PDFMathTranslate](/pt/power-local-llm/pdfmathtranslate-review)',
            'O que é': 'O projeto original, `pdf2zh`',
            'Escolha quando': 'você quer o modo MCP dele ou sua instalação atual',
          },
          {
            Ferramenta: '[TranslateBooksWithLLMs](/pt/power-local-llm/translate-books-with-llms-review)',
            'O que é': 'Tradutor de livros e documentos com Ollama',
            'Escolha quando': 'você traduz EPUB, legendas ou livros',
          },
          {
            Ferramenta: '[Immersive Translate](/pt/power-local-llm/immersive-translate-review)',
            'O que é': 'Extensão de navegador com opção PDF',
            'Escolha quando': 'você traduz principalmente páginas web',
          },
          {
            Ferramenta: '[LibreTranslate](/pt/power-local-llm/libretranslate-review)',
            'O que é': 'Servidor de tradução auto-hospedado com API',
            'Escolha quando': 'seus programas precisam traduzir',
          },
        ],
        note: 'A qualidade depende do serviço; não comparamos resultados.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'É o mesmo que o PDFMathTranslate?',
            a: 'Não. Tem repositório, pacote e documentação próprios. Ambos traduzem PDFs preservando o layout.',
          },
          {
            q: 'O serviço gratuito é ilimitado?',
            a: 'Não encontramos limite publicado. O programa pede ao servidor o ritmo de requisições permitido.',
          },
          {
            q: 'Dá para usar offline?',
            a: 'Escolha um motor local com os recursos já baixados. É possível gerar um pacote de recursos offline.',
          },
          {
            q: 'Quais motores os mantenedores cuidam?',
            a: 'A [página de serviços](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html) coloca SiliconFlow, OpenAI, DeepSeek e poucos outros no nível 1; o Ollama é da comunidade.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O PDFMathTranslate-next vale o teste para traduzir artigos sem quebrar o layout, se você mesmo definir o motor. Não envie arquivos confidenciais com a configuração padrão.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[pdf2zh-next.com](https://pdf2zh-next.com), site oficial.',
          '[README](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next#readme), instalação, licença e aviso de suporte.',
          '[translate_engine_model.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/translate_engine_model.py), motor padrão e ajustes do Ollama.',
          '[siliconflowfree.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py), destino das requisições do serviço gratuito.',
          '[model.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/model.py), marca d’água padrão.',
          '[v2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2), versão de 7 de novembro de 2026.',
          '[Translation services](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html), níveis de suporte.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[PDFMathTranslate Review](/pt/power-local-llm/pdfmathtranslate-review), o projeto original.',
          '[Argos Translate Review](/pt/power-local-llm/argos-translate-review), uma biblioteca de tradução offline.',
          '[Ollama Review](/pt/power-local-llm/ollama-review), o servidor local de modelos.',
          '[Diretório de software de IA local](/pt/directory)',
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
    title: 'PDFMathTranslate-next：PDF翻訳',
    seoTitle: 'PDFMathTranslate-next：PDF翻訳',
    intro: 'PDFMathTranslate-next（`pdf2zh-next`）は、レイアウトを保って論文PDFを翻訳します。手元のPCで動きますが、初期の翻訳サービスはオンラインです。[2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py)では、本文がpdf2zh-next.comのプロキシに送られます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'PDFMathTranslate-nextは、レイアウトや数式を保ったままPDFを翻訳し、Ollamaでも動かせます。セットアップ、翻訳サービス、プライバシーの確認点を解説します。',
    twitterDescription: 'PDFMathTranslate-nextは、レイアウトや数式を保ったままPDFを翻訳し、Ollamaでも動かせます。セットアップ、翻訳サービス、プライバシーの確認点を解説します。',
    audience: '体裁を保った翻訳論文がほしく、本文の送り先を把握したい学生や研究者。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PDFMathTranslate-next レビュー',
    targetKeywords: [
      'PDFMathTranslate-next レビュー',
      'pdf2zh-next',
      'pdfmathtranslate next',
      'pdf2zh next ollama',
      'pdf2zh 2.0',
    ],
    current_models_mentioned: [
      'gemma2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PDFMathTranslate-nextはPDFMathTranslateから分かれた2.x系で、翻訳版と対訳版のPDFを作るAGPL-3.0のツールです。** **ローカル翻訳は可能ですが、自分で選ぶ必要があります。**',
    quickAnswerTop: {
      ja: {
        question: 'PDFMathTranslate-nextは初期設定でオフライン翻訳しますか？',
        answer: 'いいえ。2.10.2の初期エンジンはオンラインサービスのSiliconFlowFreeです。自分のモデルを使うにはOllamaかXinferenceを選びます。',
        bullets: [
          'AGPL-3.0の無料オープンソースです。',
          'Windows用ZIP、uvパッケージ、Dockerがあります。',
          'ローカルモデルは`--ollama`で指定します。',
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
        label: 'PDFMathTranslate-nextを導入する前に',
        anchor: 'before-you-install',
      },
      {
        label: 'PDFMathTranslate-nextとは',
        anchor: 'what-is-pdfmathtranslate-next',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '主な機能',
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
        label: '競合と代替手段',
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
            text: 'PDFMathTranslate-nextはPDFを翻訳し、元の体裁のまま翻訳版と対訳版を出力します。',
          },
          {
            type: 'plain-terms',
            text: '論文を渡すと、数式や図はそのままで別の言語のページが返ります。',
          },
        ],
        items: [
          '保守状況：[2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2)は2026年11月7日付けのため、更新停止の警告はありません。',
          'この版に固有の変更点は記載がなく、BabelDOC 0.7.1への移行に合わせて公開されました。',
          'サポート：[README](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next#readme)によると、使い方の相談は受け付けず該当の報告は閉じられます。',
          '別プロジェクト：元のPDFMathTranslateとはリポジトリもパッケージも異なります。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'PDFMathTranslate-nextを導入する前に',
        content: [
          '**最初の文書を入れる前に、本文をどこへ送ってよいか決めてください。**',
        ],
        items: [
          '初期設定：[コードはSiliconFlowFree](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/translate_engine_model.py)で、本文をapi1またはapi2.pdf2zh-next.comへ[送信します](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py)。文書の一部には今もGoogleとありますが、[サービス一覧](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html)ではGoogleは非推奨です。',
          'ローカル：例は`pdf2zh_next paper.pdf --lang-out ja --ollama --ollama-model gemma2`です。モデルは先にOllamaで取得します。',
          '透かし：[初期の出力](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/model.py)には透かしが入ります。`--watermark-output-mode no_watermark`で変更できます。',
          'ダウンロード：実行時の取得を避けるなら、Windows版は[アセット同梱ZIP](https://pdf2zh-next.com/getting-started/INSTALLATION_winexe.html)を選びます。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはPDFMathTranslate-nextをインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-pdfmathtranslate-next',
        title: 'PDFMathTranslate-nextとは',
        content: [
          '**PDFMathTranslate-nextはPDFの体裁を解析し、本文を翻訳に置き換えます。** 基盤はBabelDOCです。',
          '元のPDFMathTranslateは別のリポジトリで続いており、[別記事](/ja/power-local-llm/pdfmathtranslate-review)で扱っています。そのREADMEは本プロジェクトを、互換性を保証しない開発向けのフォークと説明しています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Windows用ZIP、uvパッケージ、Dockerから選びます。** ブラウザー画面はポート7860です。',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '入手先': '[pdf2zh-next.com](https://pdf2zh-next.com)',
          },
          {
            '項目': 'Windows',
            '入手先': '[win64 ZIP](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2)、[手順](https://pdf2zh-next.com/getting-started/INSTALLATION_winexe.html)',
          },
          {
            '項目': 'uv（macOS）',
            '入手先': '`uv tool install --python 3.12 pdf2zh-next`、[手順](https://pdf2zh-next.com/getting-started/INSTALLATION_uv.html)',
          },
          {
            '項目': 'Docker',
            '入手先': '`docker run -d -p 7860:7860 awwaawwa/pdfmathtranslate-next`、[手順](https://pdf2zh-next.com/getting-started/INSTALLATION_docker.html)',
          },
          {
            '項目': 'ブラウザー画面',
            '入手先': '`pdf2zh_next --gui`',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[PDFMathTranslate-next](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next)、AGPL-3.0',
          },
          {
            '項目': '価格',
            '入手先': '無料。有料サービスは別途課金',
          },
        ],
        note: 'uvの手順はPython 3.10から3.12を指定しています。プロジェクトのFAQではGPUは必須ではありません。',
      },
      features: {
        id: 'key-features',
        title: '主な機能',
        content: [
          '**文書化された機能は論文向けです。**',
        ],
        items: [
          '**体裁：**数式、図表、目次、注釈を保つとされます。',
          '**出力：**翻訳版と対訳版の2ファイル。',
          '**サービス：**SiliconFlow、OpenAI互換API、DeepSeek、Ollamaなど。',
          '**利用方法：**コマンドライン、ブラウザー画面、Docker、Python API。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**本文の行き先は選んだサービスで変わります。** 自分のPCのOllamaなら手元に残り、初期の無料サービスやクラウドAPIでは外に出ます。',
          '無料サービスはSiliconFlowの提供とされています。確認したページではそのプライバシーポリシーは見つかりませんでした。設定は`~/.config/pdf2zh`に保存されるため、APIキーを入れる場合は保護してください。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**数式を崩したくない**技術論文の読者。',
          '**いくつかの指定を扱える**Ollama利用者。',
          '**サポートや設定なしの非公開翻訳が必要な方には向きません。**',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替手段',
        columns: [
          'ツール',
          '概要',
          '選ぶ場面',
        ],
        rows: [
          {
            'ツール': '[PDFMathTranslate](/ja/power-local-llm/pdfmathtranslate-review)',
            '概要': '元のプロジェクト`pdf2zh`',
            '選ぶ場面': 'MCPモードや今の環境を使いたい',
          },
          {
            'ツール': '[TranslateBooksWithLLMs](/ja/power-local-llm/translate-books-with-llms-review)',
            '概要': 'Ollama対応の書籍・文書翻訳',
            '選ぶ場面': 'EPUBや字幕、本を訳す',
          },
          {
            'ツール': '[Immersive Translate](/ja/power-local-llm/immersive-translate-review)',
            '概要': 'PDF翻訳もできる拡張機能',
            '選ぶ場面': '主にWebページを訳す',
          },
          {
            'ツール': '[LibreTranslate](/ja/power-local-llm/libretranslate-review)',
            '概要': 'APIを持つ自前運用の翻訳サーバー',
            '選ぶ場面': '自作プログラムから翻訳したい',
          },
        ],
        note: '品質はサービス次第です。出力の比較はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'PDFMathTranslateと同じですか？',
            a: 'いいえ。リポジトリ、パッケージ名、文書が別です。どちらも体裁を保ってPDFを翻訳します。',
          },
          {
            q: '無料サービスは無制限ですか？',
            a: '公開された上限は見つかりませんでした。プログラムはサーバーから許可される要求頻度を取得します。',
          },
          {
            q: 'オフラインで使えますか？',
            a: 'ローカルエンジンを選び、必要なアセットを用意してください。オフライン用パッケージも作成できます。',
          },
          {
            q: '日本語に翻訳するには？',
            a: 'コマンドラインでは`--lang-out ja`を指定します。公式のWindows手順にもこの例があります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: '翻訳エンジンを自分で設定するなら、体裁を保つ論文翻訳として検討できます。初期設定のまま機密文書を入れないでください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[pdf2zh-next.com](https://pdf2zh-next.com), 公式サイト。',
          '[README](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next#readme), 導入、ライセンス、サポート方針。',
          '[translate_engine_model.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/translate_engine_model.py), 初期エンジンとOllama設定。',
          '[siliconflowfree.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py), 無料サービスの送信先。',
          '[model.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/model.py), 透かしの初期値。',
          '[v2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2), 2026年11月7日のリリース。',
          '[Translation services](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html), サービスの対応区分。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[PDFMathTranslate Review](/ja/power-local-llm/pdfmathtranslate-review), 元のプロジェクト。',
          '[Argos Translate Review](/ja/power-local-llm/argos-translate-review), オフライン翻訳ライブラリ。',
          '[Ollama Review](/ja/power-local-llm/ollama-review), ローカルモデルサーバー。',
          '[ローカルAIソフトウェア一覧](/ja/directory)',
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
    title: 'PDFMathTranslate-next：PDF 翻译',
    seoTitle: 'PDFMathTranslate-next：PDF 翻译',
    intro: 'PDFMathTranslate-next（安装名 `pdf2zh-next`）在翻译论文 PDF 时保留版式。它在你的电脑上运行，但默认翻译服务在线：[2.10.2 版](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py)会把文本发送到 pdf2zh-next.com 上的代理。PromptQuorum 未安装或测试过它。',
    metaDescription: 'PDFMathTranslate-next 在保留版式和公式的同时翻译 PDF，并可配合 Ollama 运行。介绍设置、翻译服务与隐私核对。',
    twitterDescription: 'PDFMathTranslate-next 在保留版式和公式的同时翻译 PDF，并可配合 Ollama 运行。介绍设置、翻译服务与隐私核对。',
    audience: '希望译文保持原版式、并需要了解文本去向的学生和研究者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PDFMathTranslate-next 评测',
    targetKeywords: [
      'PDFMathTranslate-next 评测',
      'pdf2zh-next',
      'pdfmathtranslate next',
      'pdf2zh next ollama',
      'pdf2zh 2.0',
    ],
    current_models_mentioned: [
      'gemma2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PDFMathTranslate-next 是从 PDFMathTranslate 分出的 2.x 版本线，采用 AGPL-3.0，可输出译文和双语 PDF。** **可以本地翻译，但需要你自己选择。**',
    quickAnswerTop: {
      zh: {
        question: 'PDFMathTranslate-next 默认离线翻译吗？',
        answer: '不是。2.10.2 的默认引擎是在线服务 SiliconFlowFree。要用自己的模型，请选择 Ollama 或 Xinference。',
        bullets: [
          'AGPL-3.0 开源免费。',
          '提供 Windows ZIP、uv 包和 Docker。',
          '用 `--ollama` 指定本地模型。',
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
        label: '安装 PDFMathTranslate-next 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'PDFMathTranslate-next 是什么？',
        anchor: 'what-is-pdfmathtranslate-next',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '主要功能',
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
            text: 'PDFMathTranslate-next 翻译 PDF 文档，输出保留原版式的译文版和双语版。',
          },
          {
            type: 'plain-terms',
            text: '交给它一篇论文，拿回另一种语言的页面，公式和图片仍在原位。',
          },
        ],
        items: [
          '维护情况：[2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2) 版本日期为 2026年11月7日，因此无停更警告。',
          '该版本未列出自身改动，随改用 BabelDOC 0.7.1 一同发布。',
          '支持：[README](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next#readme) 称维护者不提供使用帮助，相关问题会被关闭。',
          '项目：与原版 PDFMathTranslate 的仓库和软件包不同。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 PDFMathTranslate-next 之前',
        content: [
          '**导入第一份文档前，先决定文本可以发到哪里。**',
        ],
        items: [
          '默认值：[代码设为 SiliconFlowFree](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/translate_engine_model.py)，它把文本[发送](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py)到 api1 或 api2.pdf2zh-next.com。文档中仍有一处写着 Google，而[服务页面](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html)把 Google 列为已弃用。',
          '本地：例如 `pdf2zh_next paper.pdf --ollama --ollama-model gemma2`。需先在 Ollama 中下载模型。',
          '水印：[默认输出](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/model.py)带水印，可用 `--watermark-output-mode no_watermark` 修改。',
          '下载：若不想在运行时拉取字体和模型，请选[带资源的 Windows ZIP](https://pdf2zh-next.com/getting-started/INSTALLATION_winexe.html)。',
        ],
        note: '阅读日期为 2026年12月25日；PromptQuorum 未安装或测试 PDFMathTranslate-next。',
      },
      overview: {
        id: 'what-is-pdfmathtranslate-next',
        title: 'PDFMathTranslate-next 是什么？',
        content: [
          '**PDFMathTranslate-next 读取 PDF、识别版式，并用译文替换原文。** 它基于 BabelDOC 后端。',
          '原版 PDFMathTranslate 仍在自己的仓库中，另有[单独评测](/zh/power-local-llm/pdfmathtranslate-review)。原版 README 称本项目是面向开发的分支，不保证兼容性。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**可选 Windows ZIP、uv 包或 Docker。** 浏览器界面使用 7860 端口。',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': '官网',
            '获取方式': '[pdf2zh-next.com](https://pdf2zh-next.com)',
          },
          {
            '项目': 'Windows',
            '获取方式': '[win64 ZIP](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2)，见[指南](https://pdf2zh-next.com/getting-started/INSTALLATION_winexe.html)',
          },
          {
            '项目': 'uv（macOS）',
            '获取方式': '`uv tool install --python 3.12 pdf2zh-next`，[指南](https://pdf2zh-next.com/getting-started/INSTALLATION_uv.html)',
          },
          {
            '项目': 'Docker',
            '获取方式': '`docker run -d -p 7860:7860 awwaawwa/pdfmathtranslate-next`，[指南](https://pdf2zh-next.com/getting-started/INSTALLATION_docker.html)',
          },
          {
            '项目': '浏览器界面',
            '获取方式': '`pdf2zh_next --gui`',
          },
          {
            '项目': '源代码',
            '获取方式': '[PDFMathTranslate-next](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next)，AGPL-3.0',
          },
          {
            '项目': '价格',
            '获取方式': '免费；付费服务另行计费',
          },
        ],
        note: 'uv 指南要求 Python 3.10 至 3.12。项目常见问题称无需 GPU。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**文档中的功能面向学术论文。**',
        ],
        items: [
          '**版式：**项目称保留公式、图表、目录和批注。',
          '**双文件：**译文版和双语版。',
          '**服务：**SiliconFlow、兼容 OpenAI 的 API、DeepSeek、Ollama 等。',
          '**使用方式：**命令行、浏览器界面、Docker 和 Python API。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**文本去向取决于所选服务。** 用本机 Ollama 时留在自己的设备上；用默认免费服务或云端 API 时会离开设备。',
          '项目称免费服务由 SiliconFlow 提供。在所读页面中未找到其隐私政策。设置保存在 `~/.config/pdf2zh`，如存有 API 密钥请妥善保护。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**希望公式保持完好的**技术论文读者。',
          '**能设置几个选项的** Ollama 用户。',
          '**需要技术支持、或不做设置就要私密翻译者不适合。**',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '工具',
          '类型',
          '适用情形',
        ],
        rows: [
          {
            '工具': '[PDFMathTranslate](/zh/power-local-llm/pdfmathtranslate-review)',
            '类型': '原项目 `pdf2zh`',
            '适用情形': '需要其 MCP 模式或沿用现有环境',
          },
          {
            '工具': '[TranslateBooksWithLLMs](/zh/power-local-llm/translate-books-with-llms-review)',
            '类型': '支持 Ollama 的图书与文档翻译器',
            '适用情形': '翻译 EPUB、字幕或整本书',
          },
          {
            '工具': '[Immersive Translate](/zh/power-local-llm/immersive-translate-review)',
            '类型': '带 PDF 功能的浏览器扩展',
            '适用情形': '主要翻译网页',
          },
          {
            '工具': '[LibreTranslate](/zh/power-local-llm/libretranslate-review)',
            '类型': '带 API 的自托管翻译服务器',
            '适用情形': '让自己的程序调用翻译',
          },
        ],
        note: '质量取决于所选服务；我们未比较输出。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '它和 PDFMathTranslate 一样吗？',
            a: '不一样。仓库、包名和文档各自独立，两者都能保留版式翻译 PDF。',
          },
          {
            q: '免费服务没有限制吗？',
            a: '未找到公开的上限。程序会向服务器获取允许的请求频率。',
          },
          {
            q: '能离线使用吗？',
            a: '选择本地引擎并备好资源即可，项目还支持生成离线资源包。',
          },
          {
            q: '中文用户需要注意什么？',
            a: '项目常见问题建议下载模型受网络影响的用户使用镜像；浏览器界面的默认目标语言为简体中文。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你愿意自己设置引擎，它适合做保留版式的论文翻译。不要在默认设置下放入机密文件。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[pdf2zh-next.com](https://pdf2zh-next.com), 官方网站。',
          '[README](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next#readme), 安装、许可证与支持说明。',
          '[translate_engine_model.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/translate_engine_model.py), 默认引擎与 Ollama 设置。',
          '[siliconflowfree.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py), 免费服务的请求去向。',
          '[model.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/model.py), 水印默认值。',
          '[v2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2), 2026年11月7日发布。',
          '[Translation services](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html), 服务支持级别。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[PDFMathTranslate Review](/zh/power-local-llm/pdfmathtranslate-review), 原项目。',
          '[Argos Translate Review](/zh/power-local-llm/argos-translate-review), 离线翻译库。',
          '[Ollama Review](/zh/power-local-llm/ollama-review), 本地模型服务器。',
          '[本地 AI 软件目录](/zh/directory)',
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
    title: 'PDFMathTranslate-next: ترجمة PDF مع حفظ التنسيق',
    seoTitle: 'PDFMathTranslate-next: ترجمة PDF مع حفظ التنسيق',
    intro: 'PDFMathTranslate-next (اسم التثبيت `pdf2zh-next`) يترجم أبحاث PDF مع حفظ التنسيق. يعمل على حاسوبك، لكن خدمة الترجمة الافتراضية عبر الإنترنت: في [الإصدار 2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py) يذهب النص إلى وسيط على pdf2zh-next.com. لم تثبّته PromptQuorum ولم تختبره.',
    metaDescription: 'يترجم PDFMathTranslate-next ملفات PDF مع الحفاظ على التنسيق والمعادلات ويمكنه العمل مع Ollama. الإعداد وخدمات الترجمة وفحوص الخصوصية.',
    twitterDescription: 'يترجم PDFMathTranslate-next ملفات PDF مع الحفاظ على التنسيق والمعادلات ويمكنه العمل مع Ollama. الإعداد وخدمات الترجمة وفحوص الخصوصية.',
    audience: 'الطلاب والباحثون الذين يريدون أبحاثاً مترجمة بتنسيق سليم ومعرفة وجهة النص.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة PDFMathTranslate-next',
    targetKeywords: [
      'مراجعة PDFMathTranslate-next',
      'pdf2zh-next',
      'pdfmathtranslate next',
      'pdf2zh next ollama',
      'pdf2zh 2.0',
    ],
    current_models_mentioned: [
      'gemma2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PDFMathTranslate-next هو خط الإصدار 2.x المنفصل من PDFMathTranslate، أداة برخصة AGPL-3.0 تنتج ملفات PDF مترجمة وثنائية اللغة.** **الترجمة المحلية ممكنة لكن عليك اختيارها.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يترجم PDFMathTranslate-next دون اتصال افتراضياً؟',
        answer: 'لا. المحرك الافتراضي في 2.10.2 هو SiliconFlowFree وهو خدمة عبر الإنترنت. اختر Ollama أو Xinference لاستخدام نموذجك.',
        bullets: [
          'مجاني ومفتوح المصدر برخصة AGPL-3.0.',
          'ملف ZIP لنظام Windows أو حزمة uv أو Docker.',
          'استخدم `--ollama` لنموذج محلي.',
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
        label: 'قبل تثبيت PDFMathTranslate-next',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو PDFMathTranslate-next؟',
        anchor: 'what-is-pdfmathtranslate-next',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ما الذي يقدمه',
        anchor: 'key-features',
      },
      {
        label: 'مسار البيانات والخصوصية',
        anchor: 'privacy',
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
            text: 'PDFMathTranslate-next يترجم مستندات PDF ويخرج نسخة مترجمة وأخرى ثنائية اللغة بالتنسيق الأصلي.',
          },
          {
            type: 'plain-terms',
            text: 'تعطيه بحثاً فيعيد الصفحات بلغة أخرى مع بقاء المعادلات والأشكال في مكانها.',
          },
        ],
        items: [
          'الصيانة: تاريخ الإصدار [2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2) هو 7 نوفمبر 2026، فلا تحذير من توقف المشروع.',
          'لا يذكر هذا الإصدار تغييرات خاصة به، وقد صدر مع الانتقال إلى BabelDOC 0.7.1.',
          'الدعم: يقول ملف [README](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next#readme) إن القائمين لا يقدمون مساعدة في الاستخدام ويغلقون مثل هذه البلاغات.',
          'المشروع: مستودع وحزمة مختلفان عن PDFMathTranslate الأصلي.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت PDFMathTranslate-next',
        content: [
          '**حدّد أين يجوز أن يذهب نصك قبل أول مستند.**',
        ],
        items: [
          'الافتراضي: [تضبط الشيفرة SiliconFlowFree](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/translate_engine_model.py) الذي [يرسل نصك](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py) إلى api1 أو api2.pdf2zh-next.com. ولا يزال سطر في الوثائق يذكر Google، التي تصنفها [صفحة الخدمات](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html) مهجورة.',
          'محلياً: اختر Ollama، مثل `pdf2zh_next paper.pdf --ollama --ollama-model gemma2`، ونزّل النموذج في Ollama أولاً.',
          'العلامة المائية: [وضع الإخراج الافتراضي](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/model.py) يضيفها، ويغيّر ذلك `--watermark-output-mode no_watermark`.',
          'التنزيلات: اختر ملف Windows [مع الموارد](https://pdf2zh-next.com/getting-started/INSTALLATION_winexe.html) إن لم ترد جلب الخطوط والنماذج أثناء التشغيل.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum برنامج PDFMathTranslate-next ولم تختبره.',
      },
      overview: {
        id: 'what-is-pdfmathtranslate-next',
        title: 'ما هو PDFMathTranslate-next؟',
        content: [
          '**يقرأ PDFMathTranslate-next ملف PDF ويكتشف تنسيقه ويستبدل النص بترجمته.** ويعتمد على محرك BabelDOC.',
          'يستمر PDFMathTranslate الأصلي في مستودعه وله [مراجعة منفصلة](/ar/power-local-llm/pdfmathtranslate-review). ويصف ملف README الخاص به هذا المشروع بأنه تفرّع للتطوير دون وعود توافق.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**اختر ملف Windows أو حزمة uv أو Docker.** تعمل واجهة المتصفح على المنفذ 7860.',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[pdf2zh-next.com](https://pdf2zh-next.com)',
          },
          {
            'الخيار': 'Windows',
            'طريقة الحصول عليه': '[ملف win64 ZIP](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2)، راجع [الدليل](https://pdf2zh-next.com/getting-started/INSTALLATION_winexe.html)',
          },
          {
            'الخيار': 'uv (macOS)',
            'طريقة الحصول عليه': '`uv tool install --python 3.12 pdf2zh-next`، [الدليل](https://pdf2zh-next.com/getting-started/INSTALLATION_uv.html)',
          },
          {
            'الخيار': 'Docker',
            'طريقة الحصول عليه': '`docker run -d -p 7860:7860 awwaawwa/pdfmathtranslate-next`، [الدليل](https://pdf2zh-next.com/getting-started/INSTALLATION_docker.html)',
          },
          {
            'الخيار': 'واجهة المتصفح',
            'طريقة الحصول عليه': '`pdf2zh_next --gui`',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[PDFMathTranslate-next](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next)، AGPL-3.0',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول عليه': 'مجاني؛ الخدمات المدفوعة تحاسب منفصلة',
          },
        ],
        note: 'يطلب دليل uv إصدار Python من 3.10 إلى 3.12. ولا يشترط المشروع GPU وفق الأسئلة الشائعة.',
      },
      features: {
        id: 'key-features',
        title: 'ما الذي يقدمه',
        content: [
          '**تركز الوظائف الموثقة على الأبحاث.**',
        ],
        items: [
          '**التنسيق:** يقول المشروع إن المعادلات والرسوم والفهرس والتعليقات تبقى.',
          '**ملفان:** مخرجات مترجمة وثنائية اللغة.',
          '**الخدمات:** SiliconFlow وواجهات متوافقة مع OpenAI وDeepSeek وOllama وغيرها.',
          '**الاستخدام:** سطر الأوامر والمتصفح وDocker وواجهة Python.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'مسار البيانات والخصوصية',
        content: [
          '**وجهة النص تتوقف على الخدمة المختارة.** مع Ollama على حاسوبك يبقى على أجهزتك، ومع الخدمة المجانية الافتراضية أو واجهة سحابية يغادرها.',
          'يذكر المشروع أن SiliconFlow يوفر الخدمة المجانية. ولم نجد سياسة خصوصية لها في الصفحات التي قرأناها. تُحفظ الإعدادات في `~/.config/pdf2zh`، فاحمِ المجلد إن خزّنت فيه مفاتيح API.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**قراء الأبحاث التقنية** الذين يريدون معادلات سليمة.',
          '**مستخدمو Ollama** المرتاحون لبعض الخيارات.',
          '**لا يناسبك** إن احتجت إلى دعم أو ترجمة خاصة دون ضبط.',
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
            'الأداة': '[PDFMathTranslate](/ar/power-local-llm/pdfmathtranslate-review)',
            'ما هي': 'المشروع الأصلي `pdf2zh`',
            'اخترها عندما': 'تريد وضع MCP فيه أو إعدادك الحالي',
          },
          {
            'الأداة': '[TranslateBooksWithLLMs](/ar/power-local-llm/translate-books-with-llms-review)',
            'ما هي': 'مترجم كتب ومستندات يدعم Ollama',
            'اخترها عندما': 'تترجم EPUB أو ترجمات أو كتباً',
          },
          {
            'الأداة': '[Immersive Translate](/ar/power-local-llm/immersive-translate-review)',
            'ما هي': 'إضافة متصفح فيها خيار PDF',
            'اخترها عندما': 'تترجم صفحات الويب أساساً',
          },
          {
            'الأداة': '[LibreTranslate](/ar/power-local-llm/libretranslate-review)',
            'ما هي': 'خادم ترجمة ذاتي الاستضافة بواجهة برمجية',
            'اخترها عندما': 'تريد أن تترجم برامجك',
          },
        ],
        note: 'تعتمد الجودة على الخدمة المختارة، ولم نقارن المخرجات.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل هو نفسه PDFMathTranslate؟',
            a: 'لا. له مستودع واسم حزمة ووثائق خاصة. وكلاهما يترجم PDF مع حفظ التنسيق.',
          },
          {
            q: 'هل الخدمة المجانية بلا حدود؟',
            a: 'لم نجد حداً منشوراً. يطلب البرنامج من الخادم معدل الطلبات المسموح.',
          },
          {
            q: 'هل يعمل دون اتصال؟',
            a: 'اختر محركاً محلياً مع توفر الموارد. ويمكن إنشاء حزمة موارد للعمل دون اتصال.',
          },
          {
            q: 'ما المحركات التي يدعمها القائمون مباشرة؟',
            a: 'تضع [صفحة الخدمات](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html) خدمات SiliconFlow وOpenAI وDeepSeek وقليلاً غيرها في المستوى الأول، وOllama في مستوى المجتمع.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يستحق PDFMathTranslate-next التجربة لترجمة الأبحاث مع حفظ التنسيق إن ضبطت المحرك بنفسك. لا تعطه ملفات سرية بالإعداد الافتراضي.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[pdf2zh-next.com](https://pdf2zh-next.com), الموقع الرسمي.',
          '[README](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next#readme), التثبيت والرخصة وسياسة الدعم.',
          '[translate_engine_model.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/translate_engine_model.py), المحرك الافتراضي وإعدادات Ollama.',
          '[siliconflowfree.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py), وجهة طلبات الخدمة المجانية.',
          '[model.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/model.py), العلامة المائية الافتراضية.',
          '[v2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2), إصدار 7 نوفمبر 2026.',
          '[Translation services](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html), مستويات دعم الخدمات.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'مقالات ذات صلة',
        items: [
          '[PDFMathTranslate Review](/ar/power-local-llm/pdfmathtranslate-review), المشروع الأصلي.',
          '[Argos Translate Review](/ar/power-local-llm/argos-translate-review), مكتبة ترجمة دون اتصال.',
          '[Ollama Review](/ar/power-local-llm/ollama-review), خادم النماذج المحلي.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)',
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
    title: 'PDFMathTranslate-next: PDF 번역',
    seoTitle: 'PDFMathTranslate-next: PDF 번역',
    intro: 'PDFMathTranslate-next(`pdf2zh-next`)는 레이아웃을 유지하며 논문 PDF를 번역합니다. 내 컴퓨터에서 실행되지만 기본 번역 서비스는 온라인입니다. [2.10.2 버전](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py)에서는 본문이 pdf2zh-next.com의 프록시로 전송됩니다. PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'PDFMathTranslate-next는 레이아웃과 수식을 유지한 채 PDF를 번역하며 Ollama로도 실행할 수 있습니다. 설정, 번역 서비스, 개인정보 점검을 다룹니다.',
    twitterDescription: 'PDFMathTranslate-next는 레이아웃과 수식을 유지한 채 PDF를 번역하며 Ollama로도 실행할 수 있습니다. 설정, 번역 서비스, 개인정보 점검을 다룹니다.',
    audience: '레이아웃이 유지된 번역 논문을 원하면서 본문의 전송 위치를 알아야 하는 학생과 연구자.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PDFMathTranslate-next 리뷰',
    targetKeywords: [
      'PDFMathTranslate-next 리뷰',
      'pdf2zh-next',
      'pdfmathtranslate next',
      'pdf2zh next ollama',
      'pdf2zh 2.0',
    ],
    current_models_mentioned: [
      'gemma2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PDFMathTranslate-next는 PDFMathTranslate에서 분리된 2.x 계열로, 번역본과 대역본 PDF를 만드는 AGPL-3.0 도구입니다.** **로컬 번역이 가능하지만 직접 선택해야 합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'PDFMathTranslate-next는 기본적으로 오프라인 번역을 합니까?',
        answer: '아닙니다. 2.10.2의 기본 엔진은 온라인 서비스 SiliconFlowFree입니다. 자신의 모델을 쓰려면 Ollama나 Xinference를 선택하십시오.',
        bullets: [
          'AGPL-3.0 무료 오픈소스입니다.',
          'Windows ZIP, uv 패키지, Docker를 제공합니다.',
          '로컬 모델은 `--ollama`로 지정합니다.',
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
        label: 'PDFMathTranslate-next 설치 전에 확인할 것',
        anchor: 'before-you-install',
      },
      {
        label: 'PDFMathTranslate-next란?',
        anchor: 'what-is-pdfmathtranslate-next',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '주요 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '누구에게 맞나',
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
            text: 'PDFMathTranslate-next는 PDF 문서를 번역해 원래 레이아웃의 번역본과 대역본을 만듭니다.',
          },
          {
            type: 'plain-terms',
            text: '논문을 넣으면 수식과 그림은 그대로 둔 채 다른 언어의 페이지를 돌려줍니다.',
          },
        ],
        items: [
          '유지 관리: [2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2) 버전은 2026년 11월 7일자이므로 중단 경고가 없습니다.',
          '이 버전은 자체 변경 사항을 적지 않았으며 BabelDOC 0.7.1 전환과 함께 공개되었습니다.',
          '지원: [README](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next#readme)에 따르면 사용법 도움은 제공하지 않으며 해당 이슈는 닫습니다.',
          '프로젝트: 원래 PDFMathTranslate와 저장소와 패키지가 다릅니다.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'PDFMathTranslate-next 설치 전에 확인할 것',
        content: [
          '**첫 문서를 넣기 전에 본문이 어디로 가도 되는지 정하십시오.**',
        ],
        items: [
          '기본값: [코드는 SiliconFlowFree](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/translate_engine_model.py)로 설정되어 본문을 api1 또는 api2.pdf2zh-next.com으로 [전송합니다](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py). 문서 한 줄에는 아직 Google이 적혀 있으나 [서비스 페이지](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html)는 Google을 지원 중단으로 분류합니다.',
          '로컬: 예를 들어 `pdf2zh_next paper.pdf --lang-out ko --ollama --ollama-model gemma2`. 모델은 먼저 Ollama에서 받아야 합니다.',
          '워터마크: [기본 출력](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/model.py)에는 워터마크가 들어가며 `--watermark-output-mode no_watermark`로 바꿉니다.',
          '다운로드: 실행 중에 글꼴과 모델을 받지 않으려면 [리소스 포함 Windows ZIP](https://pdf2zh-next.com/getting-started/INSTALLATION_winexe.html)을 고르십시오.',
        ],
        note: '2026년 12월 25일에 확인했으며 PromptQuorum은 PDFMathTranslate-next를 설치하거나 시험하지 않았습니다.',
      },
      overview: {
        id: 'what-is-pdfmathtranslate-next',
        title: 'PDFMathTranslate-next란?',
        content: [
          '**PDFMathTranslate-next는 PDF를 읽어 레이아웃을 파악하고 본문을 번역문으로 바꿉니다.** BabelDOC 백엔드를 사용합니다.',
          '원래 PDFMathTranslate는 자체 저장소에서 이어지며 [별도 리뷰](/ko/power-local-llm/pdfmathtranslate-review)가 있습니다. 그 README는 이 프로젝트를 호환성을 보장하지 않는 개발용 포크라고 설명합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Windows ZIP, uv 패키지, Docker 중에서 고르십시오.** 브라우저 화면은 7860 포트를 씁니다.',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '받는 방법': '[pdf2zh-next.com](https://pdf2zh-next.com)',
          },
          {
            '항목': 'Windows',
            '받는 방법': '[win64 ZIP](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2), [안내](https://pdf2zh-next.com/getting-started/INSTALLATION_winexe.html)',
          },
          {
            '항목': 'uv(macOS)',
            '받는 방법': '`uv tool install --python 3.12 pdf2zh-next`, [안내](https://pdf2zh-next.com/getting-started/INSTALLATION_uv.html)',
          },
          {
            '항목': 'Docker',
            '받는 방법': '`docker run -d -p 7860:7860 awwaawwa/pdfmathtranslate-next`, [안내](https://pdf2zh-next.com/getting-started/INSTALLATION_docker.html)',
          },
          {
            '항목': '브라우저 화면',
            '받는 방법': '`pdf2zh_next --gui`',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[PDFMathTranslate-next](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next), AGPL-3.0',
          },
          {
            '항목': '가격',
            '받는 방법': '무료, 유료 서비스는 별도 청구',
          },
        ],
        note: 'uv 안내는 Python 3.10~3.12를 요구합니다. 프로젝트 FAQ에 따르면 GPU는 필수가 아닙니다.',
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**문서에 있는 기능은 논문에 맞춰져 있습니다.**',
        ],
        items: [
          '**레이아웃:** 수식, 도표, 목차, 주석을 유지한다고 합니다.',
          '**두 파일:** 번역본과 대역본 출력.',
          '**서비스:** SiliconFlow, OpenAI 호환 API, DeepSeek, Ollama 등.',
          '**사용 방식:** 명령줄, 브라우저 화면, Docker, Python API.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**본문의 이동 경로는 선택한 서비스에 달려 있습니다.** 내 컴퓨터의 Ollama를 쓰면 내 장비에 남고, 무료 기본 서비스나 클라우드 API를 쓰면 밖으로 나갑니다.',
          '프로젝트는 무료 서비스를 SiliconFlow가 제공한다고 밝힙니다. 확인한 페이지에서 해당 개인정보 처리방침은 찾지 못했습니다. 설정은 `~/.config/pdf2zh`에 저장되므로 API 키를 넣는다면 폴더를 보호하십시오.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 맞나',
        items: [
          '**수식이 깨지지 않기를 원하는** 기술 논문 독자.',
          '**옵션 몇 가지를 다룰 수 있는** Ollama 사용자.',
          '**지원이 필요하거나 설정 없이 비공개 번역을 원한다면 맞지 않습니다.**',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '도구',
          '설명',
          '선택할 때',
        ],
        rows: [
          {
            '도구': '[PDFMathTranslate](/ko/power-local-llm/pdfmathtranslate-review)',
            '설명': '원래 프로젝트 `pdf2zh`',
            '선택할 때': 'MCP 모드나 기존 환경을 쓰려 할 때',
          },
          {
            '도구': '[TranslateBooksWithLLMs](/ko/power-local-llm/translate-books-with-llms-review)',
            '설명': 'Ollama를 지원하는 도서·문서 번역기',
            '선택할 때': 'EPUB, 자막, 책을 번역할 때',
          },
          {
            '도구': '[Immersive Translate](/ko/power-local-llm/immersive-translate-review)',
            '설명': 'PDF 기능이 있는 브라우저 확장',
            '선택할 때': '주로 웹 페이지를 번역할 때',
          },
          {
            '도구': '[LibreTranslate](/ko/power-local-llm/libretranslate-review)',
            '설명': 'API가 있는 자체 호스팅 번역 서버',
            '선택할 때': '직접 만든 프로그램에서 번역할 때',
          },
        ],
        note: '품질은 선택한 서비스에 따라 다르며 결과를 비교하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'PDFMathTranslate와 같은 것입니까?',
            a: '아닙니다. 저장소, 패키지 이름, 문서가 따로 있습니다. 둘 다 레이아웃을 유지하며 PDF를 번역합니다.',
          },
          {
            q: '무료 서비스는 무제한입니까?',
            a: '공개된 한도는 찾지 못했습니다. 프로그램은 서버에서 허용 요청 속도를 받아옵니다.',
          },
          {
            q: '오프라인에서 쓸 수 있습니까?',
            a: '로컬 엔진을 고르고 리소스를 갖추면 됩니다. 오프라인 리소스 패키지도 만들 수 있습니다.',
          },
          {
            q: '한국어로 번역하려면?',
            a: '명령줄에서 `--lang-out ko`를 지정합니다. 지원 언어는 공식 사이트의 언어 코드 문서에서 확인하십시오.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: '엔진을 직접 설정한다면 레이아웃을 유지하는 논문 번역 도구로 살펴볼 만합니다. 기본 설정 그대로 기밀 파일을 넣지 마십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[pdf2zh-next.com](https://pdf2zh-next.com), 공식 웹사이트.',
          '[README](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next#readme), 설치, 라이선스, 지원 방침.',
          '[translate_engine_model.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/translate_engine_model.py), 기본 엔진과 Ollama 설정.',
          '[siliconflowfree.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/translator/translator_impl/siliconflowfree.py), 무료 서비스의 요청 대상.',
          '[model.py](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/blob/v2.10.2/pdf2zh_next/config/model.py), 워터마크 기본값.',
          '[v2.10.2](https://github.com/PDFMathTranslate-next/PDFMathTranslate-next/releases/tag/v2.10.2), 2026년 11월 7일 릴리스.',
          '[Translation services](https://pdf2zh-next.com/advanced/Documentation-of-Translation-Services.html), 서비스 지원 등급.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[PDFMathTranslate Review](/ko/power-local-llm/pdfmathtranslate-review), 원래 프로젝트.',
          '[Argos Translate Review](/ko/power-local-llm/argos-translate-review), 오프라인 번역 라이브러리.',
          '[Ollama Review](/ko/power-local-llm/ollama-review), 로컬 모델 서버.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory)',
        ],
      },
    },
  },
}
