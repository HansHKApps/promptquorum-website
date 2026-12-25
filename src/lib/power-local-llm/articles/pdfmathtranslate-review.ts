// PDFMathTranslate Review: layout-preserving translation of scientific PDFs (package name pdf2zh)
// Slug: pdfmathtranslate-review
// Sources (all read 2026-12-25, no hands-on testing): pdf2zh.com (page configuration), github.com/PDFMathTranslate/PDFMathTranslate (README, docs/ADVANCED.md, docs/APIS.md,
// pyproject.toml, releases, commits), PyPI. AGPL-3.0: no prices. No founder badge. HQ unset.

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
    originalSource: 'https://pdf2zh.com',
    nugget: {
      angle: 'The public demo at pdf2zh.com is limited and runs an older version',
      fact: 'On 2026-12-25 the pdf2zh.com page offered files under 5 MB, only the first page or first 20 pages, only the Google service, and reported pdf2zh version 1.9.6, while the latest release was 1.9.11.',
      sourceUrl: 'https://pdf2zh.com',
      readDate: '2026-12-25',
    },
    title: 'PDFMathTranslate Review: pdf2zh.com Stops at 20 Pages',
    seoTitle: 'PDFMathTranslate Review: pdf2zh.com Stops at 20 Pages',
    intro: 'PDFMathTranslate, installed as `pdf2zh`, translates scientific PDFs while keeping formulas, charts and layout. The public demo at [pdf2zh.com](https://pdf2zh.com) is small: on 25 December 2026 it accepted files under 5 MB, translated the first page or first 20 pages and offered only Google. A local install removes those demo settings. PromptQuorum has not installed or tested it.',
    metaDescription: 'PDFMathTranslate translates PDFs and keeps the layout. The pdf2zh.com demo is capped; a local install adds Ollama, but Google is the default service.',
    twitterDescription: 'The pdf2zh.com demo is capped at 20 pages. Here is what a local PDFMathTranslate setup needs.',
    audience: 'Students and researchers who want translated papers with intact formulas and need to know where the text goes.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PDFMathTranslate review',
    targetKeywords: [
      'pdfmathtranslate',
      'pdf2zh',
      'pdf2zh ollama',
      'pdf2zh local',
      'pdfmathtranslate review',
      'translate pdf keep layout',
    ],
    current_models_mentioned: [
      'gemma2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PDFMathTranslate is an AGPL-3.0 tool that translates PDF papers while preserving formulas and layout, run from a command line, a browser interface or Docker.** **A local install is not automatically private: the default translation service is Google.**',
    quickAnswerTop: {
      en: {
        question: 'Can PDFMathTranslate translate a PDF fully offline?',
        answer: 'It can use a local model through Ollama, so the text goes to your own model server. The first run still downloads a layout model, and the default service is online.',
        bullets: [
          'Free and open source under AGPL-3.0.',
          'Choose `-s ollama:model` for local translation.',
          'Windows ZIP, Python package or Docker.',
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
        label: 'Before You Install PDFMathTranslate',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is PDFMathTranslate?',
        anchor: 'what-is-pdfmathtranslate',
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
            text: 'PDFMathTranslate is a tool that translates PDF documents and writes a translated copy and a bilingual copy with the original layout.',
          },
          {
            type: 'plain-terms',
            text: 'You give it a research paper and it returns the same pages in another language, with equations and figures left where they were.',
          },
        ],
        items: [
          'Maintenance: the [code was updated](https://github.com/PDFMathTranslate/PDFMathTranslate/commits/main) on 18 October 2026, so no stale-project warning applies. The latest packaged [release](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11) is 1.9.11 from 11 July 2025.',
          'Output: a translated PDF and a bilingual PDF.',
          'Local models: Ollama and Xinference are listed services; Argos Translate is an optional extra.',
          'Agents: an MCP mode is included.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install PDFMathTranslate',
        content: [
          '**Check which service will receive your text before translating anything private.**',
        ],
        items: [
          'Default: the service list marks [Google as default](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/ADVANCED.md), which sends text to Google. Set `-s` to Ollama for a local model.',
          'Demo: [pdf2zh.com](https://pdf2zh.com) is a hosted copy of the web interface; uploads leave your machine, and we found no privacy policy there. It reported version 1.9.6 on 25 December 2026.',
          'Versions: OCR and `--ultrafast` are described in the current README but the 11 July 2025 release predates them.',
          'Keys: the documentation says service settings are saved in `~/.config/PDFMathTranslate/config.json`, so protect that file if you store API keys.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested PDFMathTranslate.',
      },
      overview: {
        id: 'what-is-pdfmathtranslate',
        title: 'What Is PDFMathTranslate?',
        content: [
          '**PDFMathTranslate reads a PDF, detects its layout and replaces the text with a translation.** Formulas, charts, tables of contents and annotations are meant to stay in place, according to the project.',
          'The command is `pdf2zh`. Version 2.0 is developed in a separate repository, PDFMathTranslate-next; this review covers the original project.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Pick the Windows ZIP, the Python package or Docker.** The browser interface opens on `localhost:7860`.',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Website',
            'How to get it': '[pdf2zh.com](https://pdf2zh.com), hosted demo',
          },
          {
            Option: 'Windows',
            'How to get it': '[pdf2zh-v1.9.11-win64.zip](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11)',
          },
          {
            Option: 'Python package',
            'How to get it': '`uv tool install --python 3.12 pdf2zh`',
          },
          {
            Option: 'Browser interface',
            'How to get it': '`pdf2zh -i`',
          },
          {
            Option: 'Docker',
            'How to get it': '`docker run -d -p 7860:7860 byaidu/pdf2zh`',
          },
          {
            Option: 'Local model',
            'How to get it': '`pdf2zh paper.pdf -s ollama:gemma2 -lo de`',
          },
          {
            Option: 'Source code',
            'How to get it': '[PDFMathTranslate/PDFMathTranslate](https://github.com/PDFMathTranslate/PDFMathTranslate), AGPL-3.0',
          },
          {
            Option: 'Price',
            'How to get it': 'Free; paid services bill separately',
          },
        ],
        note: 'The README asks for Python 3.11 or 3.12. Ollama must be installed and the model pulled separately; `gemma2` is the documented default model name.',
      },
      features: {
        id: 'key-features',
        title: 'What It Does',
        content: [
          '**The documented features focus on papers.**',
        ],
        items: [
          '**Layout:** formulas, charts and annotations are preserved, per the project.',
          '**Two files:** monolingual and bilingual output.',
          '**Services:** Google, Bing, DeepL, OpenAI-compatible APIs, Ollama, Xinference and others.',
          '**Integrations:** MCP mode, a documented Python and HTTP API, and a third-party Zotero plugin.',
          '**Scans:** experimental OCR exists on the main branch and is not part of the 1.9.11 release.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Where your text goes depends on the service you pick.** With Ollama on your own computer it stays on your machines; with Google, DeepL or an API it is sent to that provider.',
          'The layout model and, for OCR, language data are downloaded on first use. The hosted demo and third-party demos are separate services with their own terms.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Readers of technical papers** who want equations left intact.',
          '**Ollama users** who are comfortable with a terminal.',
          '**Not for you** if you need a polished desktop app or certified translations.',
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
            Tool: '[TranslateBooksWithLLMs](/power-local-llm/translate-books-with-llms-review)',
            'What it is': 'Book and document translator with local Ollama support',
            'Choose it when': 'you translate EPUB, subtitles or whole books',
          },
          {
            Tool: '[Immersive Translate](/power-local-llm/immersive-translate-review)',
            'What it is': 'Browser extension with a PDF translation option',
            'Choose it when': 'you mainly translate web pages',
          },
          {
            Tool: '[LibreTranslate](/power-local-llm/libretranslate-review)',
            'What it is': 'Self-hosted machine translation server with an API',
            'Choose it when': 'you want offline engine translation for your own programs',
          },
        ],
        note: 'Translation quality depends on the chosen service and language; we have not compared outputs.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is pdf2zh.com free?',
            a: 'The project lists it as a public free service. On 25 December 2026 it limited files to under 5 MB and translation to the first page or first 20 pages.',
          },
          {
            q: 'Which local models work?',
            a: 'Any model served by Ollama or Xinference can be selected; quality depends on the model.',
          },
          {
            q: 'Does it keep formulas?',
            a: 'The project says formulas, charts and layout are preserved. Check the result on your own paper.',
          },
          {
            q: 'Can I use it at work?',
            a: 'It is licensed under AGPL-3.0, which carries source-sharing duties if you offer a modified version over a network. Read the licence.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'PDFMathTranslate is a sensible choice for translating papers with formulas when you can use a terminal or a Windows ZIP. Treat pdf2zh.com as a trial, not as the product, and select a local service yourself if the text must stay with you.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[pdf2zh.com](https://pdf2zh.com), hosted demo and its limits.',
          '[README](https://github.com/PDFMathTranslate/PDFMathTranslate), installation and features.',
          '[ADVANCED.md](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/ADVANCED.md), services and configuration.',
          '[APIS.md](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/APIS.md), API documentation.',
          '[v1.9.11](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11) release, 11 July 2025.',
          '[Commits](https://github.com/PDFMathTranslate/PDFMathTranslate/commits/main), latest code changes.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[TranslateBooksWithLLMs Review](/power-local-llm/translate-books-with-llms-review), for books and subtitles.',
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
      headline: 'PDFMathTranslate Review: pdf2zh.com Stops at 20 Pages',
      description: 'PDFMathTranslate translates PDFs and keeps the layout. The pdf2zh.com demo is capped; a local install adds Ollama, but Google is the default service.',
      url: 'https://www.promptquorum.com/power-local-llm/pdfmathtranslate-review',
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
        audienceType: 'Readers and researchers evaluating a layout-preserving PDF translator',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'PDFMathTranslate',
        },
        {
          '@type': 'Thing',
          name: 'PDF translation',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/pdfmathtranslate-review',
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
          name: 'PDFMathTranslate Review',
          item: 'https://www.promptquorum.com/power-local-llm/pdfmathtranslate-review',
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
    title: 'PDFMathTranslate Review: Demo endet bei 20 Seiten',
    seoTitle: 'pdf2zh: PDF lokal übersetzen statt nur 20 Seiten Demo',
    intro: 'PDFMathTranslate, installiert als `pdf2zh`, übersetzt wissenschaftliche PDFs und erhält Formeln, Diagramme und Layout. Die öffentliche Demo auf [pdf2zh.com](https://pdf2zh.com) ist knapp bemessen: Am 25. Dezember 2026 nahm sie Dateien unter 5 MB an, übersetzte nur die erste Seite oder die ersten 20 Seiten und bot nur Google. PromptQuorum hat das Programm weder installiert noch getestet.',
    metaDescription: 'PDFMathTranslate übersetzt PDFs mit erhaltenem Layout. Die Demo ist begrenzt; lokal geht auch Ollama, Standarddienst ist aber Google. Was zu beachten ist.',
    twitterDescription: 'Die Demo auf pdf2zh.com endet bei 20 Seiten. Das braucht die lokale Einrichtung.',
    audience: 'Studierende und Forschende, die übersetzte Paper mit intakten Formeln wollen und wissen müssen, wohin der Text geht.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PDFMathTranslate Test',
    targetKeywords: [
      'pdfmathtranslate',
      'pdf2zh',
      'pdf2zh ollama',
      'pdf2zh lokal',
      'pdf übersetzen layout behalten',
    ],
    current_models_mentioned: [
      'gemma2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PDFMathTranslate ist ein AGPL-3.0-Werkzeug, das PDF-Paper übersetzt und Formeln und Layout erhält, per Kommandozeile, Weboberfläche oder Docker.** **Eine lokale Installation ist nicht automatisch privat: Standarddienst für die Übersetzung ist Google.**',
    quickAnswerTop: {
      de: {
        question: 'Kann PDFMathTranslate ein PDF komplett offline übersetzen?',
        answer: 'Es kann ein lokales Modell über Ollama nutzen, der Text geht dann an Ihren eigenen Modellserver. Beim ersten Lauf wird aber ein Layoutmodell geladen, und der Standarddienst ist online.',
        bullets: [
          'Kostenlos und quelloffen unter AGPL-3.0.',
          'Für lokale Übersetzung `-s ollama:modell` wählen.',
          'Windows-ZIP, Python-Paket oder Docker.',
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
        label: 'Bevor Sie PDFMathTranslate installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist PDFMathTranslate?',
        anchor: 'what-is-pdfmathtranslate',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Was die Software kann',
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
            text: 'PDFMathTranslate ist ein Programm, das PDF-Dokumente übersetzt und eine übersetzte sowie eine zweisprachige Fassung im Originallayout ausgibt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie geben ihm ein Fachpaper und erhalten dieselben Seiten in einer anderen Sprache; Gleichungen und Abbildungen bleiben an ihrem Platz.',
          },
        ],
        items: [
          'Pflege: Der [Code wurde](https://github.com/PDFMathTranslate/PDFMathTranslate/commits/main) am 18. Oktober 2026 aktualisiert, daher keine Warnung wegen Stillstands. Die letzte [Version](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11) 1.9.11 stammt vom 11. Juli 2025.',
          'Ausgabe: ein übersetztes PDF und ein zweisprachiges PDF.',
          'Lokale Modelle: Ollama und Xinference sind gelistet; Argos Translate ist ein optionales Extra.',
          'Agenten: ein MCP-Modus ist enthalten.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie PDFMathTranslate installieren',
        content: [
          '**Prüfen Sie vor vertraulichen Dokumenten, welcher Dienst Ihren Text erhält.**',
        ],
        items: [
          'Standard: Die Dienstliste führt [Google als Vorgabe](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/ADVANCED.md); der Text geht an Google. Für ein lokales Modell `-s` auf Ollama setzen.',
          'Demo: [pdf2zh.com](https://pdf2zh.com) ist eine gehostete Kopie der Weboberfläche; Uploads verlassen Ihren Rechner, eine Datenschutzerklärung fanden wir dort nicht. Am 25. Dezember 2026 meldete sie Version 1.9.6.',
          'Versionen: OCR und `--ultrafast` stehen in der aktuellen README, die Version vom 11. Juli 2025 ist älter.',
          'Schlüssel: Laut Dokumentation landen Diensteinstellungen in `~/.config/PDFMathTranslate/config.json`; schützen Sie die Datei, wenn dort API-Schlüssel liegen.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat PDFMathTranslate weder installiert noch getestet.',
      },
      overview: {
        id: 'what-is-pdfmathtranslate',
        title: 'Was ist PDFMathTranslate?',
        content: [
          '**PDFMathTranslate liest ein PDF, erkennt das Layout und ersetzt den Text durch eine Übersetzung.** Formeln, Diagramme, Inhaltsverzeichnisse und Anmerkungen sollen laut Projekt erhalten bleiben.',
          'Der Befehl heißt `pdf2zh`. Version 2.0 wird in einem eigenen Repository, PDFMathTranslate-next, entwickelt; hier geht es um das ursprüngliche Projekt.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Wählen Sie Windows-ZIP, Python-Paket oder Docker.** Die Weboberfläche läuft unter `localhost:7860`.',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'Website',
            Bezug: '[pdf2zh.com](https://pdf2zh.com), gehostete Demo',
          },
          {
            Option: 'Windows',
            Bezug: '[pdf2zh-v1.9.11-win64.zip](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11)',
          },
          {
            Option: 'Python-Paket',
            Bezug: '`uv tool install --python 3.12 pdf2zh`',
          },
          {
            Option: 'Weboberfläche',
            Bezug: '`pdf2zh -i`',
          },
          {
            Option: 'Docker',
            Bezug: '`docker run -d -p 7860:7860 byaidu/pdf2zh`',
          },
          {
            Option: 'Lokales Modell',
            Bezug: '`pdf2zh paper.pdf -s ollama:gemma2 -lo de`',
          },
          {
            Option: 'Quellcode',
            Bezug: '[PDFMathTranslate/PDFMathTranslate](https://github.com/PDFMathTranslate/PDFMathTranslate), AGPL-3.0',
          },
          {
            Option: 'Preis',
            Bezug: 'Kostenlos; Bezahldienste rechnen separat ab',
          },
        ],
        note: 'Die README verlangt Python 3.11 oder 3.12. Ollama muss separat installiert und das Modell geladen sein; `gemma2` ist der dokumentierte Standardmodellname.',
      },
      features: {
        id: 'key-features',
        title: 'Was die Software kann',
        content: [
          '**Die dokumentierten Funktionen zielen auf Fachpaper.**',
        ],
        items: [
          '**Layout:** Formeln, Diagramme und Anmerkungen bleiben laut Projekt erhalten.',
          '**Zwei Dateien:** einsprachige und zweisprachige Ausgabe.',
          '**Dienste:** Google, Bing, DeepL, OpenAI-kompatible APIs, Ollama, Xinference und weitere.',
          '**Anbindung:** MCP-Modus, dokumentierte Python- und HTTP-API und ein Zotero-Plugin eines Dritten.',
          '**Scans:** Experimentelles OCR gibt es im Hauptzweig, nicht in der Version 1.9.11.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Wohin Ihr Text geht, hängt vom gewählten Dienst ab.** Mit Ollama auf dem eigenen Rechner bleibt er auf Ihren Geräten; bei Google, DeepL oder einer API geht er an den Anbieter.',
          'Layoutmodell und OCR-Sprachdaten werden beim ersten Gebrauch geladen. Die gehostete Demo und Demos Dritter sind eigene Dienste mit eigenen Bedingungen.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich die Software eignet',
        items: [
          '**Leser technischer Paper**, die intakte Gleichungen brauchen.',
          '**Ollama-Nutzer**, die mit dem Terminal zurechtkommen.',
          '**Nicht passend**, wenn Sie eine fertige Desktop-App oder beglaubigte Übersetzungen brauchen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'Tool',
          'Was es ist',
          'Wählen Sie es, wenn',
        ],
        rows: [
          {
            Tool: '[TranslateBooksWithLLMs](/de/power-local-llm/translate-books-with-llms-review)',
            'Was es ist': 'Übersetzer für Bücher und Dokumente mit lokalem Ollama',
            'Wählen Sie es, wenn': 'Sie EPUB, Untertitel oder ganze Bücher übersetzen',
          },
          {
            Tool: '[Immersive Translate](/de/power-local-llm/immersive-translate-review)',
            'Was es ist': 'Browsererweiterung mit PDF-Übersetzung',
            'Wählen Sie es, wenn': 'Sie vor allem Webseiten übersetzen',
          },
          {
            Tool: '[LibreTranslate](/de/power-local-llm/libretranslate-review)',
            'Was es ist': 'Selbst gehosteter Übersetzungsserver mit API',
            'Wählen Sie es, wenn': 'Sie eine Offline-Übersetzung für eigene Programme wollen',
          },
        ],
        note: 'Die Qualität hängt von Dienst und Sprache ab; wir haben Ergebnisse nicht verglichen.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist pdf2zh.com kostenlos?',
            a: 'Das Projekt führt die Seite als kostenlosen öffentlichen Dienst. Am 25. Dezember 2026 waren Dateien auf unter 5 MB und die Übersetzung auf die erste Seite oder die ersten 20 Seiten begrenzt.',
          },
          {
            q: 'Welche lokalen Modelle funktionieren?',
            a: 'Jedes über Ollama oder Xinference bereitgestellte Modell ist wählbar; die Qualität hängt vom Modell ab.',
          },
          {
            q: 'Bleiben Formeln erhalten?',
            a: 'Laut Projekt bleiben Formeln, Diagramme und Layout erhalten. Prüfen Sie das Ergebnis an Ihrem Paper.',
          },
          {
            q: 'Darf ich es beruflich nutzen?',
            a: 'Es steht unter AGPL-3.0, die Pflichten zur Quelltextweitergabe enthält, wenn Sie eine geänderte Fassung über ein Netz anbieten. Lesen Sie die Lizenz.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'PDFMathTranslate eignet sich gut für Paper mit Formeln, wenn Sie mit Terminal oder Windows-ZIP zurechtkommen. Sehen Sie pdf2zh.com als Probelauf, nicht als das Produkt, und wählen Sie selbst einen lokalen Dienst, wenn der Text bei Ihnen bleiben muss.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[pdf2zh.com](https://pdf2zh.com), gehostete Demo und ihre Grenzen.',
          '[README](https://github.com/PDFMathTranslate/PDFMathTranslate), Installation und Funktionen.',
          '[ADVANCED.md](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/ADVANCED.md), Dienste und Konfiguration.',
          '[APIS.md](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/APIS.md), API-Dokumentation.',
          '[v1.9.11](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11), Version vom 11. Juli 2025.',
          '[Commits](https://github.com/PDFMathTranslate/PDFMathTranslate/commits/main), letzte Codeänderungen.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[TranslateBooksWithLLMs Review](/de/power-local-llm/translate-books-with-llms-review), für Bücher und Untertitel.',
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
    title: 'PDFMathTranslate : la démo pdf2zh.com s’arrête à 20 pages',
    seoTitle: 'pdf2zh : traduire un PDF en local, au-delà de la démo',
    intro: 'PDFMathTranslate, installé sous le nom `pdf2zh`, traduit des PDF scientifiques en conservant formules, graphiques et mise en page. La démo publique [pdf2zh.com](https://pdf2zh.com) est limitée : le 25 décembre 2026, elle acceptait des fichiers de moins de 5 Mo, traduisait la première page ou les 20 premières et ne proposait que Google. PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'PDFMathTranslate traduit des PDF en gardant la mise en page. La démo est limitée ; en local, Ollama est possible, mais Google reste le service par défaut.',
    twitterDescription: 'La démo pdf2zh.com s’arrête à 20 pages. Voici ce qu’exige une installation locale.',
    audience: 'Étudiants et chercheurs qui veulent des articles traduits avec formules intactes et savoir où va le texte.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis PDFMathTranslate',
    targetKeywords: [
      'pdfmathtranslate',
      'pdf2zh',
      'pdf2zh ollama',
      'pdf2zh local',
      'traduire pdf en gardant la mise en page',
    ],
    current_models_mentioned: [
      'gemma2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PDFMathTranslate est un outil AGPL-3.0 qui traduit des articles PDF en préservant formules et mise en page, en ligne de commande, dans le navigateur ou avec Docker.** **Une installation locale n’est pas automatiquement privée : le service de traduction par défaut est Google.**',
    quickAnswerTop: {
      fr: {
        question: 'PDFMathTranslate peut-il traduire un PDF entièrement hors ligne ?',
        answer: 'Il peut utiliser un modèle local via Ollama : le texte va alors à votre propre serveur de modèles. Le premier lancement télécharge toutefois un modèle de mise en page, et le service par défaut est en ligne.',
        bullets: [
          'Gratuit et open source sous AGPL-3.0.',
          'Choisir `-s ollama:modèle` pour traduire en local.',
          'ZIP Windows, paquet Python ou Docker.',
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
        label: 'Avant d’installer PDFMathTranslate',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que PDFMathTranslate ?',
        anchor: 'what-is-pdfmathtranslate',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce que fait le logiciel',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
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
            text: 'PDFMathTranslate est un outil qui traduit des documents PDF et produit une version traduite et une version bilingue avec la mise en page d’origine.',
          },
          {
            type: 'plain-terms',
            text: 'Vous lui donnez un article de recherche et il rend les mêmes pages dans une autre langue, équations et figures restant à leur place.',
          },
        ],
        items: [
          'Maintenance : le [code a été mis à jour](https://github.com/PDFMathTranslate/PDFMathTranslate/commits/main) le 18 octobre 2026, aucun avertissement d’abandon ne s’applique. La dernière [version](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11) 1.9.11 date du 11 juillet 2025.',
          'Sortie : un PDF traduit et un PDF bilingue.',
          'Modèles locaux : Ollama et Xinference figurent dans la liste ; Argos Translate est un extra optionnel.',
          'Agents : un mode MCP est inclus.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer PDFMathTranslate',
        content: [
          '**Vérifiez quel service recevra votre texte avant de traduire un document privé.**',
        ],
        items: [
          'Par défaut : la liste des services indique [Google](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/ADVANCED.md), qui reçoit le texte. Réglez `-s` sur Ollama pour un modèle local.',
          'Démo : [pdf2zh.com](https://pdf2zh.com) est une copie hébergée de l’interface ; vos fichiers quittent votre machine et nous n’y avons trouvé aucune politique de confidentialité. Elle affichait la version 1.9.6 le 25 décembre 2026.',
          'Versions : l’OCR et `--ultrafast` sont décrits dans le README actuel, mais la version du 11 juillet 2025 leur est antérieure.',
          'Clés : selon la documentation, les réglages des services sont enregistrés dans `~/.config/PDFMathTranslate/config.json` ; protégez ce fichier s’il contient des clés d’API.',
        ],
        note: 'Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé PDFMathTranslate.',
      },
      overview: {
        id: 'what-is-pdfmathtranslate',
        title: 'Qu’est-ce que PDFMathTranslate ?',
        content: [
          '**PDFMathTranslate lit un PDF, détecte sa mise en page et remplace le texte par une traduction.** Formules, graphiques, tables des matières et annotations doivent rester en place, selon le projet.',
          'La commande est `pdf2zh`. La version 2.0 est développée dans un dépôt distinct, PDFMathTranslate-next ; cet avis porte sur le projet d’origine.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Choisissez le ZIP Windows, le paquet Python ou Docker.** L’interface web s’ouvre sur `localhost:7860`.',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Site web',
            'Comment l’obtenir': '[pdf2zh.com](https://pdf2zh.com), démo hébergée',
          },
          {
            Option: 'Windows',
            'Comment l’obtenir': '[pdf2zh-v1.9.11-win64.zip](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11)',
          },
          {
            Option: 'Paquet Python',
            'Comment l’obtenir': '`uv tool install --python 3.12 pdf2zh`',
          },
          {
            Option: 'Interface web',
            'Comment l’obtenir': '`pdf2zh -i`',
          },
          {
            Option: 'Docker',
            'Comment l’obtenir': '`docker run -d -p 7860:7860 byaidu/pdf2zh`',
          },
          {
            Option: 'Modèle local',
            'Comment l’obtenir': '`pdf2zh paper.pdf -s ollama:gemma2 -lo de`',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[PDFMathTranslate/PDFMathTranslate](https://github.com/PDFMathTranslate/PDFMathTranslate), AGPL-3.0',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit ; les services payants facturent à part',
          },
        ],
        note: 'Le README demande Python 3.11 ou 3.12. Ollama s’installe séparément et le modèle doit être téléchargé ; `gemma2` est le nom de modèle par défaut documenté.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que fait le logiciel',
        content: [
          '**Les fonctions documentées visent les articles scientifiques.**',
        ],
        items: [
          '**Mise en page :** formules, graphiques et annotations préservés, selon le projet.',
          '**Deux fichiers :** sortie monolingue et bilingue.',
          '**Services :** Google, Bing, DeepL, API compatibles OpenAI, Ollama, Xinference et d’autres.',
          '**Intégrations :** mode MCP, API Python et HTTP documentées, plugin Zotero tiers.',
          '**Scans :** un OCR expérimental existe sur la branche principale, pas dans la version 1.9.11.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**La destination du texte dépend du service choisi.** Avec Ollama sur votre ordinateur, il reste sur vos machines ; avec Google, DeepL ou une API, il part chez ce fournisseur.',
          'Le modèle de mise en page et les données OCR sont téléchargés à la première utilisation. La démo hébergée et les démos tierces sont des services distincts, avec leurs propres conditions.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          '**Lecteurs d’articles techniques** qui veulent des équations intactes.',
          '**Utilisateurs d’Ollama** à l’aise avec un terminal.',
          '**À éviter** si vous voulez une application de bureau soignée ou une traduction certifiée.',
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
            Outil: '[TranslateBooksWithLLMs](/fr/power-local-llm/translate-books-with-llms-review)',
            'Ce que c’est': 'Traducteur de livres et documents avec Ollama local',
            'À choisir si': 'vous traduisez des EPUB, sous-titres ou livres entiers',
          },
          {
            Outil: '[Immersive Translate](/fr/power-local-llm/immersive-translate-review)',
            'Ce que c’est': 'Extension de navigateur avec traduction de PDF',
            'À choisir si': 'vous traduisez surtout des pages web',
          },
          {
            Outil: '[LibreTranslate](/fr/power-local-llm/libretranslate-review)',
            'Ce que c’est': 'Serveur de traduction auto-hébergé avec API',
            'À choisir si': 'vous voulez une traduction hors ligne pour vos programmes',
          },
        ],
        note: 'La qualité dépend du service et de la langue ; nous n’avons pas comparé les résultats.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'pdf2zh.com est-il gratuit ?',
            a: 'Le projet le présente comme un service public gratuit. Le 25 décembre 2026, il limitait les fichiers à moins de 5 Mo et la traduction à la première page ou aux 20 premières.',
          },
          {
            q: 'Quels modèles locaux fonctionnent ?',
            a: 'Tout modèle servi par Ollama ou Xinference peut être choisi ; la qualité dépend du modèle.',
          },
          {
            q: 'Les formules sont-elles conservées ?',
            a: 'Le projet indique que formules, graphiques et mise en page sont préservés. Vérifiez sur votre propre article.',
          },
          {
            q: 'Puis-je l’utiliser au travail ?',
            a: 'La licence est AGPL-3.0, qui impose de partager le code si vous proposez une version modifiée via un réseau. Lisez la licence.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'PDFMathTranslate est un bon choix pour traduire des articles contenant des formules si vous utilisez un terminal ou le ZIP Windows. Considérez pdf2zh.com comme un essai et non comme le produit, et choisissez vous-même un service local si le texte doit rester chez vous.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[pdf2zh.com](https://pdf2zh.com), démo hébergée et ses limites.',
          '[README](https://github.com/PDFMathTranslate/PDFMathTranslate), installation et fonctions.',
          '[ADVANCED.md](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/ADVANCED.md), services et configuration.',
          '[APIS.md](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/APIS.md), documentation de l’API.',
          '[v1.9.11](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11), version du 11 juillet 2025.',
          '[Commits](https://github.com/PDFMathTranslate/PDFMathTranslate/commits/main), derniers changements du code.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[TranslateBooksWithLLMs Review](/fr/power-local-llm/translate-books-with-llms-review), pour les livres et sous-titres.',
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
    title: 'PDFMathTranslate: la demo pdf2zh.com llega a 20 páginas',
    seoTitle: 'pdf2zh: traduce un PDF en local, sin el tope de la demo',
    intro: 'PDFMathTranslate, que se instala como `pdf2zh`, traduce PDF científicos conservando fórmulas, gráficos y maquetación. La demo pública de [pdf2zh.com](https://pdf2zh.com) es limitada: el 25 de diciembre de 2026 admitía archivos de menos de 5 MB, traducía la primera página o las primeras 20 y solo ofrecía Google. PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'PDFMathTranslate traduce PDF sin perder el formato. La demo tiene límites; en local admite Ollama, pero el servicio por defecto sigue siendo Google.',
    twitterDescription: 'La demo de pdf2zh.com llega a 20 páginas. Esto pide una instalación local.',
    audience: 'Estudiantes e investigadores que quieren artículos traducidos con las fórmulas intactas y saber adónde va el texto.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de PDFMathTranslate',
    targetKeywords: [
      'pdfmathtranslate',
      'pdf2zh',
      'pdf2zh ollama',
      'pdf2zh local',
      'traducir pdf manteniendo formato',
    ],
    current_models_mentioned: [
      'gemma2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PDFMathTranslate es una herramienta AGPL-3.0 que traduce artículos en PDF conservando fórmulas y diseño, desde la línea de comandos, el navegador o Docker.** **Instalarlo en local no lo hace privado por sí solo: el servicio de traducción por defecto es Google.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede PDFMathTranslate traducir un PDF totalmente sin conexión?',
        answer: 'Puede usar un modelo local mediante Ollama, así el texto va a tu propio servidor de modelos. La primera ejecución descarga un modelo de maquetación y el servicio por defecto es en línea.',
        bullets: [
          'Gratis y de código abierto con AGPL-3.0.',
          'Elige `-s ollama:modelo` para traducir en local.',
          'ZIP para Windows, paquete de Python o Docker.',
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
        label: 'Antes de instalar PDFMathTranslate',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es PDFMathTranslate?',
        anchor: 'what-is-pdfmathtranslate',
      },
      {
        label: 'Cómo obtenerlo',
        anchor: 'get-it',
      },
      {
        label: 'Qué hace',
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
            text: 'PDFMathTranslate es una herramienta que traduce documentos PDF y genera una copia traducida y otra bilingüe con el diseño original.',
          },
          {
            type: 'plain-terms',
            text: 'Le das un artículo científico y devuelve las mismas páginas en otro idioma, con las ecuaciones y figuras en su sitio.',
          },
        ],
        items: [
          'Mantenimiento: el [código se actualizó](https://github.com/PDFMathTranslate/PDFMathTranslate/commits/main) el 18 de octubre de 2026, así que no aplica aviso de abandono. La última [versión](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11) empaquetada, 1.9.11, es del 11 de julio de 2025.',
          'Salida: un PDF traducido y un PDF bilingüe.',
          'Modelos locales: Ollama y Xinference figuran en la lista; Argos Translate es un extra opcional.',
          'Agentes: incluye un modo MCP.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar PDFMathTranslate',
        content: [
          '**Comprueba qué servicio recibirá tu texto antes de traducir algo privado.**',
        ],
        items: [
          'Por defecto: la lista de servicios marca [Google](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/ADVANCED.md), que recibe el texto. Pon `-s` en Ollama para un modelo local.',
          'Demo: [pdf2zh.com](https://pdf2zh.com) es una copia alojada de la interfaz web; los archivos salen de tu equipo y no encontramos política de privacidad. El 25 de diciembre de 2026 indicaba la versión 1.9.6.',
          'Versiones: el OCR y `--ultrafast` aparecen en el README actual, pero la versión del 11 de julio de 2025 es anterior.',
          'Claves: según la documentación, los ajustes de los servicios se guardan en `~/.config/PDFMathTranslate/config.json`; protege ese archivo si guardas claves de API.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado PDFMathTranslate.',
      },
      overview: {
        id: 'what-is-pdfmathtranslate',
        title: '¿Qué es PDFMathTranslate?',
        content: [
          '**PDFMathTranslate lee un PDF, detecta su maquetación y sustituye el texto por una traducción.** Según el proyecto, fórmulas, gráficos, índices y anotaciones se mantienen en su lugar.',
          'El comando es `pdf2zh`. La versión 2.0 se desarrolla en un repositorio aparte, PDFMathTranslate-next; este análisis trata el proyecto original.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Elige el ZIP de Windows, el paquete de Python o Docker.** La interfaz web se abre en `localhost:7860`.',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[pdf2zh.com](https://pdf2zh.com), demo alojada',
          },
          {
            'Opción': 'Windows',
            'Cómo obtenerlo': '[pdf2zh-v1.9.11-win64.zip](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11)',
          },
          {
            'Opción': 'Paquete de Python',
            'Cómo obtenerlo': '`uv tool install --python 3.12 pdf2zh`',
          },
          {
            'Opción': 'Interfaz web',
            'Cómo obtenerlo': '`pdf2zh -i`',
          },
          {
            'Opción': 'Docker',
            'Cómo obtenerlo': '`docker run -d -p 7860:7860 byaidu/pdf2zh`',
          },
          {
            'Opción': 'Modelo local',
            'Cómo obtenerlo': '`pdf2zh paper.pdf -s ollama:gemma2 -lo de`',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[PDFMathTranslate/PDFMathTranslate](https://github.com/PDFMathTranslate/PDFMathTranslate), AGPL-3.0',
          },
          {
            'Opción': 'Precio',
            'Cómo obtenerlo': 'Gratis; los servicios de pago cobran aparte',
          },
        ],
        note: 'El README pide Python 3.11 o 3.12. Ollama se instala aparte y hay que descargar el modelo; `gemma2` es el nombre de modelo por defecto documentado.',
      },
      features: {
        id: 'key-features',
        title: 'Qué hace',
        content: [
          '**Las funciones documentadas se centran en artículos científicos.**',
        ],
        items: [
          '**Diseño:** fórmulas, gráficos y anotaciones se conservan, según el proyecto.',
          '**Dos archivos:** salida monolingüe y bilingüe.',
          '**Servicios:** Google, Bing, DeepL, API compatibles con OpenAI, Ollama, Xinference y otros.',
          '**Integraciones:** modo MCP, API de Python y HTTP documentadas y un complemento de Zotero de terceros.',
          '**Escaneos:** hay OCR experimental en la rama principal, no en la versión 1.9.11.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**El destino del texto depende del servicio que elijas.** Con Ollama en tu equipo se queda en tus máquinas; con Google, DeepL o una API se envía a ese proveedor.',
          'El modelo de maquetación y los datos de OCR se descargan en el primer uso. La demo alojada y las de terceros son servicios aparte, con sus propias condiciones.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Lectores de artículos técnicos** que quieren las ecuaciones intactas.',
          '**Usuarios de Ollama** que se manejan con la terminal.',
          '**No es para ti** si buscas una app de escritorio pulida o traducciones certificadas.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Herramienta',
          'Qué es',
          'Elígelo si',
        ],
        rows: [
          {
            Herramienta: '[TranslateBooksWithLLMs](/es/power-local-llm/translate-books-with-llms-review)',
            'Qué es': 'Traductor de libros y documentos con Ollama local',
            'Elígelo si': 'traduces EPUB, subtítulos o libros enteros',
          },
          {
            Herramienta: '[Immersive Translate](/es/power-local-llm/immersive-translate-review)',
            'Qué es': 'Extensión de navegador con traducción de PDF',
            'Elígelo si': 'traduces sobre todo páginas web',
          },
          {
            Herramienta: '[LibreTranslate](/es/power-local-llm/libretranslate-review)',
            'Qué es': 'Servidor de traducción autoalojado con API',
            'Elígelo si': 'quieres traducción sin conexión para tus programas',
          },
        ],
        note: 'La calidad depende del servicio y del idioma; no hemos comparado resultados.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis pdf2zh.com?',
            a: 'El proyecto lo presenta como un servicio público gratuito. El 25 de diciembre de 2026 limitaba los archivos a menos de 5 MB y la traducción a la primera página o las primeras 20.',
          },
          {
            q: '¿Qué modelos locales funcionan?',
            a: 'Se puede elegir cualquier modelo servido por Ollama o Xinference; la calidad depende del modelo.',
          },
          {
            q: '¿Conserva las fórmulas?',
            a: 'El proyecto dice que se conservan fórmulas, gráficos y diseño. Compruébalo con tu propio artículo.',
          },
          {
            q: '¿Puedo usarlo en el trabajo?',
            a: 'La licencia es AGPL-3.0, que obliga a compartir el código si ofreces una versión modificada por red. Lee la licencia.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'PDFMathTranslate es una buena opción para traducir artículos con fórmulas si te manejas con la terminal o el ZIP de Windows. Trata pdf2zh.com como una prueba y no como el producto, y elige tú un servicio local si el texto debe quedarse contigo.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[pdf2zh.com](https://pdf2zh.com), demo alojada y sus límites.',
          '[README](https://github.com/PDFMathTranslate/PDFMathTranslate), instalación y funciones.',
          '[ADVANCED.md](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/ADVANCED.md), servicios y configuración.',
          '[APIS.md](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/APIS.md), documentación de la API.',
          '[v1.9.11](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11), versión del 11 de julio de 2025.',
          '[Commits](https://github.com/PDFMathTranslate/PDFMathTranslate/commits/main), últimos cambios del código.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[TranslateBooksWithLLMs Review](/es/power-local-llm/translate-books-with-llms-review), para libros y subtítulos.',
          '[Argos Translate Review](/es/power-local-llm/argos-translate-review), una biblioteca de traducción sin conexión.',
          '[Ollama Review](/es/power-local-llm/ollama-review), el servidor local de modelos.',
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
    title: 'PDFMathTranslate: a demo do pdf2zh.com para em 20 páginas',
    seoTitle: 'pdf2zh: traduzir PDF no seu PC, sem o limite da demo',
    intro: 'O PDFMathTranslate, instalado como `pdf2zh`, traduz PDFs científicos preservando fórmulas, gráficos e layout. A demo pública em [pdf2zh.com](https://pdf2zh.com) é limitada: em 25 de dezembro de 2026 aceitava arquivos com menos de 5 MB, traduzia a primeira página ou as 20 primeiras e oferecia só o Google. A PromptQuorum não instalou nem testou o programa.',
    metaDescription: 'O PDFMathTranslate traduz PDFs mantendo o layout. A demo tem limites; no seu PC dá para usar o Ollama, mas o serviço padrão é o Google. Veja os detalhes.',
    twitterDescription: 'A demo do pdf2zh.com para em 20 páginas. Veja o que a instalação local exige.',
    audience: 'Estudantes e pesquisadores que querem artigos traduzidos com fórmulas intactas e precisam saber para onde o texto vai.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do PDFMathTranslate',
    targetKeywords: [
      'pdfmathtranslate',
      'pdf2zh',
      'pdf2zh ollama',
      'pdf2zh local',
      'traduzir pdf mantendo formatação',
    ],
    current_models_mentioned: [
      'gemma2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O PDFMathTranslate é uma ferramenta AGPL-3.0 que traduz artigos em PDF preservando fórmulas e layout, por linha de comando, navegador ou Docker.** **Instalar no seu computador não garante privacidade: o serviço de tradução padrão é o Google.**',
    quickAnswerTop: {
      pt: {
        question: 'O PDFMathTranslate consegue traduzir um PDF totalmente offline?',
        answer: 'Ele pode usar um modelo local pelo Ollama, e então o texto vai para o seu próprio servidor de modelos. A primeira execução baixa um modelo de layout, e o serviço padrão é online.',
        bullets: [
          'Gratuito e de código aberto sob AGPL-3.0.',
          'Use `-s ollama:modelo` para traduzir localmente.',
          'ZIP para Windows, pacote Python ou Docker.',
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
        label: 'Antes de instalar o PDFMathTranslate',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o PDFMathTranslate?',
        anchor: 'what-is-pdfmathtranslate',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'O que ele faz',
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
            text: 'O PDFMathTranslate é uma ferramenta que traduz documentos PDF e gera uma cópia traduzida e outra bilíngue com o layout original.',
          },
          {
            type: 'plain-terms',
            text: 'Você entrega um artigo científico e recebe as mesmas páginas em outro idioma, com equações e figuras no lugar.',
          },
        ],
        items: [
          'Manutenção: o [código foi atualizado](https://github.com/PDFMathTranslate/PDFMathTranslate/commits/main) em 18 de outubro de 2026, então não há aviso de abandono. A última [versão](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11) empacotada, 1.9.11, é de 11 de julho de 2025.',
          'Saída: um PDF traduzido e um PDF bilíngue.',
          'Modelos locais: Ollama e Xinference estão na lista; o Argos Translate é um extra opcional.',
          'Agentes: há um modo MCP.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o PDFMathTranslate',
        content: [
          '**Confira qual serviço vai receber o seu texto antes de traduzir algo privado.**',
        ],
        items: [
          'Padrão: a lista de serviços marca o [Google](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/ADVANCED.md), que recebe o texto. Defina `-s` como Ollama para usar um modelo local.',
          'Demo: o [pdf2zh.com](https://pdf2zh.com) é uma cópia hospedada da interface web; os arquivos saem do seu computador e não encontramos política de privacidade lá. Em 25 de dezembro de 2026 indicava a versão 1.9.6.',
          'Versões: OCR e `--ultrafast` aparecem no README atual, mas a versão de 11 de julho de 2025 é anterior.',
          'Chaves: segundo a documentação, as configurações ficam em `~/.config/PDFMathTranslate/config.json`; proteja o arquivo se guardar chaves de API.',
        ],
        note: 'Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o PDFMathTranslate.',
      },
      overview: {
        id: 'what-is-pdfmathtranslate',
        title: 'O que é o PDFMathTranslate?',
        content: [
          '**O PDFMathTranslate lê um PDF, detecta o layout e troca o texto por uma tradução.** Segundo o projeto, fórmulas, gráficos, sumários e anotações ficam no lugar.',
          'O comando é `pdf2zh`. A versão 2.0 é desenvolvida em um repositório separado, o PDFMathTranslate-next; esta análise trata do projeto original.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Escolha o ZIP para Windows, o pacote Python ou o Docker.** A interface web abre em `localhost:7860`.',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Site',
            'Como obter': '[pdf2zh.com](https://pdf2zh.com), demo hospedada',
          },
          {
            'Opção': 'Windows',
            'Como obter': '[pdf2zh-v1.9.11-win64.zip](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11)',
          },
          {
            'Opção': 'Pacote Python',
            'Como obter': '`uv tool install --python 3.12 pdf2zh`',
          },
          {
            'Opção': 'Interface web',
            'Como obter': '`pdf2zh -i`',
          },
          {
            'Opção': 'Docker',
            'Como obter': '`docker run -d -p 7860:7860 byaidu/pdf2zh`',
          },
          {
            'Opção': 'Modelo local',
            'Como obter': '`pdf2zh paper.pdf -s ollama:gemma2 -lo de`',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[PDFMathTranslate/PDFMathTranslate](https://github.com/PDFMathTranslate/PDFMathTranslate), AGPL-3.0',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Gratuito; serviços pagos cobram à parte',
          },
        ],
        note: 'O README pede Python 3.11 ou 3.12. O Ollama é instalado à parte e o modelo precisa ser baixado; `gemma2` é o nome de modelo padrão documentado.',
      },
      features: {
        id: 'key-features',
        title: 'O que ele faz',
        content: [
          '**Os recursos documentados são voltados a artigos científicos.**',
        ],
        items: [
          '**Layout:** fórmulas, gráficos e anotações são preservados, segundo o projeto.',
          '**Dois arquivos:** saída monolíngue e bilíngue.',
          '**Serviços:** Google, Bing, DeepL, APIs compatíveis com OpenAI, Ollama, Xinference e outros.',
          '**Integrações:** modo MCP, APIs Python e HTTP documentadas e um plugin de Zotero feito por terceiros.',
          '**Digitalizações:** há OCR experimental no ramo principal, não na versão 1.9.11.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**O destino do texto depende do serviço escolhido.** Com o Ollama no seu computador, ele fica nas suas máquinas; com Google, DeepL ou uma API, vai para o fornecedor.',
          'O modelo de layout e os dados de OCR são baixados no primeiro uso. A demo hospedada e as de terceiros são serviços separados, com termos próprios.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Leitores de artigos técnicos** que querem equações intactas.',
          '**Usuários do Ollama** à vontade com o terminal.',
          '**Não é para você** se precisa de um app de desktop polido ou de tradução juramentada.',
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
            Ferramenta: '[TranslateBooksWithLLMs](/pt/power-local-llm/translate-books-with-llms-review)',
            'O que é': 'Tradutor de livros e documentos com Ollama local',
            'Escolha quando': 'você traduz EPUB, legendas ou livros inteiros',
          },
          {
            Ferramenta: '[Immersive Translate](/pt/power-local-llm/immersive-translate-review)',
            'O que é': 'Extensão de navegador com tradução de PDF',
            'Escolha quando': 'você traduz principalmente páginas web',
          },
          {
            Ferramenta: '[LibreTranslate](/pt/power-local-llm/libretranslate-review)',
            'O que é': 'Servidor de tradução auto-hospedado com API',
            'Escolha quando': 'você quer tradução offline para seus programas',
          },
        ],
        note: 'A qualidade depende do serviço e do idioma; não comparamos resultados.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O pdf2zh.com é gratuito?',
            a: 'O projeto o apresenta como serviço público gratuito. Em 25 de dezembro de 2026 ele limitava os arquivos a menos de 5 MB e a tradução à primeira página ou às 20 primeiras.',
          },
          {
            q: 'Quais modelos locais funcionam?',
            a: 'Qualquer modelo servido por Ollama ou Xinference pode ser escolhido; a qualidade depende do modelo.',
          },
          {
            q: 'As fórmulas são preservadas?',
            a: 'O projeto diz que fórmulas, gráficos e layout são preservados. Confira no seu próprio artigo.',
          },
          {
            q: 'Posso usar no trabalho?',
            a: 'A licença é AGPL-3.0, que exige compartilhar o código se você oferecer uma versão modificada pela rede. Leia a licença.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O PDFMathTranslate é uma boa escolha para traduzir artigos com fórmulas se você usa o terminal ou o ZIP para Windows. Encare o pdf2zh.com como um teste, não como o produto, e escolha um serviço local se o texto precisa ficar com você.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[pdf2zh.com](https://pdf2zh.com), demo hospedada e seus limites.',
          '[README](https://github.com/PDFMathTranslate/PDFMathTranslate), instalação e recursos.',
          '[ADVANCED.md](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/ADVANCED.md), serviços e configuração.',
          '[APIS.md](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/APIS.md), documentação da API.',
          '[v1.9.11](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11), versão de 11 de julho de 2025.',
          '[Commits](https://github.com/PDFMathTranslate/PDFMathTranslate/commits/main), últimas mudanças no código.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[TranslateBooksWithLLMs Review](/pt/power-local-llm/translate-books-with-llms-review), para livros e legendas.',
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
    title: 'PDFMathTranslate評価:pdf2zh.comは20ページまで',
    seoTitle: 'PDFMathTranslate評価:pdf2zh.comは20ページまで',
    intro: 'PDFMathTranslate(コマンド名は`pdf2zh`)は、数式、図表、レイアウトを保ったまま論文PDFを翻訳します。公開デモ[pdf2zh.com](https://pdf2zh.com)は制限が多く、2026年12月25日時点では5MB未満のファイルのみ、翻訳は1ページ目か最初の20ページまで、翻訳サービスはGoogleだけでした。PromptQuorumは導入も検証もしていません。',
    metaDescription: 'PDFMathTranslateはレイアウトを保ってPDFを翻訳します。pdf2zh.comのデモは制限付き。ローカルならOllamaも使えますが、初期設定はGoogleです。',
    twitterDescription: 'pdf2zh.comのデモは20ページまで。ローカル導入に必要なものを整理しました。',
    audience: '数式を崩さず論文を翻訳したく、テキストの送り先も把握したい学生や研究者。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PDFMathTranslate レビュー',
    targetKeywords: [
      'pdfmathtranslate',
      'pdf2zh',
      'pdf2zh ollama',
      'pdf2zh ローカル',
      'PDF 翻訳 レイアウト 保持',
    ],
    current_models_mentioned: [
      'gemma2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PDFMathTranslateは、数式とレイアウトを保って論文PDFを翻訳するAGPL-3.0のツールで、コマンド、ブラウザ画面、Dockerで使います。** **ローカルに入れただけでは非公開になりません。初期の翻訳サービスはGoogleです。**',
    quickAnswerTop: {
      ja: {
        question: 'PDFMathTranslateは完全にオフラインで翻訳できますか？',
        answer: 'Ollama経由でローカルモデルを使えば、テキストは自分のモデルサーバーに送られます。ただし初回はレイアウトモデルを取得し、初期設定のサービスはオンラインです。',
        bullets: [
          'AGPL-3.0の無料オープンソースです。',
          'ローカル翻訳は`-s ollama:モデル名`を指定します。',
          'Windows用ZIP、Pythonパッケージ、Dockerがあります。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'すぐわかる回答',
        anchor: 'quick-answer',
      },
      {
        label: 'PDFMathTranslateを導入する前に',
        anchor: 'before-you-install',
      },
      {
        label: 'PDFMathTranslateとは',
        anchor: 'what-is-pdfmathtranslate',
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
        label: '競合と代替ツール',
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
            text: 'PDFMathTranslateは、PDFを翻訳し、元のレイアウトを保った訳文版と対訳版を出力するツールです。',
          },
          {
            type: 'plain-terms',
            text: '論文を渡すと、数式や図をそのままにして別の言語の同じページを返します。',
          },
        ],
        items: [
          '保守状況:[コードは](https://github.com/PDFMathTranslate/PDFMathTranslate/commits/main)2026年10月18日に更新されており、停滞の警告は付きません。最新の[配布版](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11)は2025年7月11日の1.9.11です。',
          '出力:訳文PDFと対訳PDF。',
          'ローカルモデル:OllamaとXinferenceが一覧にあり、Argos Translateは追加機能です。',
          'エージェント:MCPモードを備えます。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'PDFMathTranslateを導入する前に',
        content: [
          '**機密の文書を翻訳する前に、どのサービスに送られるかを確認してください。**',
        ],
        items: [
          '初期設定:サービス一覧の[既定はGoogle](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/ADVANCED.md)で、テキストはGoogleに送られます。ローカルモデルは`-s`でOllamaを指定します。',
          'デモ:[pdf2zh.com](https://pdf2zh.com)はWeb画面のホスト版で、ファイルは外部に送られます。プライバシーポリシーは見つかりませんでした。2026年12月25日の表示は1.9.6でした。',
          '版の違い:OCRと`--ultrafast`は現行のREADMEにありますが、2025年7月11日の版はそれ以前です。',
          'キー:文書によるとサービス設定は`~/.config/PDFMathTranslate/config.json`に保存されます。APIキーを置く場合は保護してください。',
        ],
        note: '2026年12月25日時点の情報です。PromptQuorumはPDFMathTranslateを導入も検証もしていません。',
      },
      overview: {
        id: 'what-is-pdfmathtranslate',
        title: 'PDFMathTranslateとは',
        content: [
          '**PDFMathTranslateはPDFのレイアウトを解析し、本文を訳文に置き換えます。** 公式によると数式、図表、目次、注釈はそのまま残ります。',
          'コマンドは`pdf2zh`です。2.0系は別リポジトリのPDFMathTranslate-nextで開発されており、本記事は元のプロジェクトを扱います。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Windows用ZIP、Pythonパッケージ、Dockerから選びます。** Web画面は`localhost:7860`で開きます。',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '入手先': '[pdf2zh.com](https://pdf2zh.com)(ホスト版デモ)',
          },
          {
            '項目': 'Windows',
            '入手先': '[pdf2zh-v1.9.11-win64.zip](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11)',
          },
          {
            '項目': 'Pythonパッケージ',
            '入手先': '`uv tool install --python 3.12 pdf2zh`',
          },
          {
            '項目': 'ブラウザ画面',
            '入手先': '`pdf2zh -i`',
          },
          {
            '項目': 'Docker',
            '入手先': '`docker run -d -p 7860:7860 byaidu/pdf2zh`',
          },
          {
            '項目': 'ローカルモデル',
            '入手先': '`pdf2zh paper.pdf -s ollama:gemma2 -lo de`',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[PDFMathTranslate/PDFMathTranslate](https://github.com/PDFMathTranslate/PDFMathTranslate), AGPL-3.0',
          },
          {
            '項目': '料金',
            '入手先': '無料。有料サービスは別途課金',
          },
        ],
        note: 'READMEはPython 3.11か3.12を求めています。Ollamaは別に導入してモデルを取得します。文書上の既定モデル名は`gemma2`です。',
      },
      features: {
        id: 'key-features',
        title: '主な機能',
        content: [
          '**公開されている機能は論文向けです。**',
        ],
        items: [
          '**レイアウト:** 公式によると数式、図表、注釈を保持します。',
          '**2種類の出力:** 訳文のみと対訳。',
          '**サービス:** Google、Bing、DeepL、OpenAI互換API、Ollama、Xinferenceなど。',
          '**連携:** MCPモード、文書化されたPythonとHTTPのAPI、第三者製のZoteroプラグイン。',
          '**スキャン文書:** 実験的なOCRは開発版にあり、1.9.11には含まれません。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**テキストの行き先は選ぶサービスで決まります。** 自分のPCのOllamaなら手元に留まり、Google、DeepL、APIならその事業者に送られます。',
          'レイアウトモデルとOCR用データは初回使用時に取得します。ホスト版や第三者のデモは別のサービスで、規約も別です。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**技術論文を読む人**で、数式を崩したくない人。',
          '**Ollamaの利用者**で、ターミナルに慣れている人。',
          '**向かない人**は、完成度の高いデスクトップアプリや公的な翻訳を求める人です。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'ツール',
          '概要',
          '選ぶ場面',
        ],
        rows: [
          {
            'ツール': '[TranslateBooksWithLLMs](/ja/power-local-llm/translate-books-with-llms-review)',
            '概要': 'ローカルのOllamaに対応した書籍・文書翻訳ツール',
            '選ぶ場面': 'EPUB、字幕、書籍全体を訳す場合',
          },
          {
            'ツール': '[Immersive Translate](/ja/power-local-llm/immersive-translate-review)',
            '概要': 'PDF翻訳機能を持つブラウザ拡張',
            '選ぶ場面': '主にWebページを訳す場合',
          },
          {
            'ツール': '[LibreTranslate](/ja/power-local-llm/libretranslate-review)',
            '概要': 'APIを持つ自己ホスト型翻訳サーバー',
            '選ぶ場面': '自作プログラムでオフライン翻訳したい場合',
          },
        ],
        note: '品質はサービスと言語で変わります。出力は比較していません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'pdf2zh.comは無料ですか？',
            a: '公式は無料の公開サービスとして紹介しています。2026年12月25日時点では5MB未満のファイル、翻訳は1ページ目か最初の20ページまででした。',
          },
          {
            q: '使えるローカルモデルは？',
            a: 'OllamaやXinferenceで動かすモデルを指定できます。品質はモデル次第です。',
          },
          {
            q: '数式は保たれますか？',
            a: '公式は数式、図表、レイアウトを保持すると説明しています。ご自身の論文で確認してください。',
          },
          {
            q: '仕事で使えますか？',
            a: 'ライセンスはAGPL-3.0で、改変版をネットワーク経由で提供する場合はソース公開の義務があります。条文を確認してください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'ターミナルやWindows用ZIPを扱えるなら、数式入りの論文翻訳に向いた選択肢です。pdf2zh.comは製品そのものではなく試用と考え、テキストを手元に置く必要があるなら自分でローカルのサービスを指定してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[pdf2zh.com](https://pdf2zh.com)(ホスト版デモと制限)',
          '[README](https://github.com/PDFMathTranslate/PDFMathTranslate)(導入と機能)',
          '[ADVANCED.md](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/ADVANCED.md)(サービスと設定)',
          '[APIS.md](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/APIS.md)(API文書)',
          '[v1.9.11](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11)(2025年7月11日の版)',
          '[Commits](https://github.com/PDFMathTranslate/PDFMathTranslate/commits/main)(最新のコード変更)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[TranslateBooksWithLLMs Review](/ja/power-local-llm/translate-books-with-llms-review)(書籍と字幕向け)',
          '[Argos Translate Review](/ja/power-local-llm/argos-translate-review)(オフライン翻訳ライブラリ)',
          '[Ollama Review](/ja/power-local-llm/ollama-review)(ローカルモデルサーバー)',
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
    title: 'PDFMathTranslate 评测:pdf2zh.com 仅限20页',
    seoTitle: 'pdf2zh.com 仅限20页,PDF翻译本地部署指南',
    intro: 'PDFMathTranslate(命令名为 `pdf2zh`)可在保留公式、图表和版式的前提下翻译论文 PDF。公开演示站 [pdf2zh.com](https://pdf2zh.com) 限制较多:2026年12月25日时只接受 5 MB 以下的文件,只翻译第一页或前20页,翻译服务仅有 Google。PromptQuorum 未安装或测试过该软件。',
    metaDescription: 'PDFMathTranslate 翻译 PDF 时保留版式。pdf2zh.com 演示有页数和大小限制;本地安装可接 Ollama,但默认翻译服务仍是 Google,使用前请确认。',
    twitterDescription: 'pdf2zh.com 演示只支持前20页。这里说明本地安装需要什么。',
    audience: '希望翻译论文时公式不乱、并清楚文本去向的学生和研究人员。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PDFMathTranslate 评测',
    targetKeywords: [
      'pdfmathtranslate',
      'pdf2zh',
      'pdf2zh ollama',
      'pdf2zh 本地部署',
      'PDF翻译保留格式',
    ],
    current_models_mentioned: [
      'gemma2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PDFMathTranslate 是 AGPL-3.0 许可的工具,翻译论文 PDF 时保留公式和版式,可用命令行、浏览器界面或 Docker。** **装在本地并不自动等于私密:默认翻译服务是 Google。**',
    quickAnswerTop: {
      zh: {
        question: 'PDFMathTranslate 能完全离线翻译 PDF 吗？',
        answer: '它可以通过 Ollama 使用本地模型,文本就只发给你自己的模型服务。但首次运行需下载版面模型,默认服务也是联网的。',
        bullets: [
          'AGPL-3.0 免费开源。',
          '本地翻译需指定 `-s ollama:模型名`。',
          '提供 Windows 压缩包、Python 包和 Docker。',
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
        label: '安装 PDFMathTranslate 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'PDFMathTranslate 是什么？',
        anchor: 'what-is-pdfmathtranslate',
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
        label: '适合哪些人',
        anchor: 'who-should-use',
      },
      {
        label: '同类工具与替代方案',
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
        label: '资料来源',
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
            text: 'PDFMathTranslate 是翻译 PDF 文档的工具,输出保留原版式的译文版和双语版。',
          },
          {
            type: 'plain-terms',
            text: '给它一篇论文,它返回另一种语言的相同页面,公式和图保持原位。',
          },
        ],
        items: [
          '维护情况:[代码](https://github.com/PDFMathTranslate/PDFMathTranslate/commits/main)于2026年10月18日有更新,因此不适用停滞警告。最新的[发行版](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11) 1.9.11 发布于2025年7月11日。',
          '输出:译文 PDF 和双语 PDF。',
          '本地模型:服务列表包含 Ollama 和 Xinference,Argos Translate 为可选组件。',
          '智能体:内置 MCP 模式。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 PDFMathTranslate 之前',
        content: [
          '**翻译私密文件前,先确认文本会发给哪个服务。**',
        ],
        items: [
          '默认设置:服务列表中[默认是 Google](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/ADVANCED.md),文本会发送给 Google。要用本地模型,请把 `-s` 设为 Ollama。',
          '演示站:[pdf2zh.com](https://pdf2zh.com) 是网页界面的托管版,文件会离开你的电脑,我们在页面上未找到隐私政策。2026年12月25日页面显示版本为 1.9.6。',
          '版本差异:当前 README 介绍了 OCR 和 `--ultrafast`,但2025年7月11日的发行版早于这些功能。',
          '密钥:文档称服务设置保存在 `~/.config/PDFMathTranslate/config.json`,如存有 API 密钥请妥善保护。',
        ],
        note: '信息读取于2026年12月25日;PromptQuorum 未安装或测试过 PDFMathTranslate。',
      },
      overview: {
        id: 'what-is-pdfmathtranslate',
        title: 'PDFMathTranslate 是什么？',
        content: [
          '**PDFMathTranslate 读取 PDF、识别版面,再用译文替换原文。** 按项目说明,公式、图表、目录和批注保持原位。',
          '命令为 `pdf2zh`。2.0 版在单独的仓库 PDFMathTranslate-next 开发,本文介绍的是原项目。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**可选 Windows 压缩包、Python 包或 Docker。** 网页界面在 `localhost:7860` 打开。',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': '官方网站',
            '获取方式': '[pdf2zh.com](https://pdf2zh.com)(托管演示)',
          },
          {
            '项目': 'Windows',
            '获取方式': '[pdf2zh-v1.9.11-win64.zip](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11)',
          },
          {
            '项目': 'Python 包',
            '获取方式': '`uv tool install --python 3.12 pdf2zh`',
          },
          {
            '项目': '浏览器界面',
            '获取方式': '`pdf2zh -i`',
          },
          {
            '项目': 'Docker',
            '获取方式': '`docker run -d -p 7860:7860 byaidu/pdf2zh`',
          },
          {
            '项目': '本地模型',
            '获取方式': '`pdf2zh paper.pdf -s ollama:gemma2 -lo de`',
          },
          {
            '项目': '源代码',
            '获取方式': '[PDFMathTranslate/PDFMathTranslate](https://github.com/PDFMathTranslate/PDFMathTranslate), AGPL-3.0',
          },
          {
            '项目': '价格',
            '获取方式': '免费;付费服务另行计费',
          },
        ],
        note: 'README 要求 Python 3.11 或 3.12。Ollama 需单独安装并下载模型;文档中的默认模型名为 `gemma2`。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**文档列出的功能主要面向论文。**',
        ],
        items: [
          '**版式:** 项目称保留公式、图表和批注。',
          '**两种文件:** 单语和双语输出。',
          '**服务:** Google、Bing、DeepL、OpenAI 兼容接口、Ollama、Xinference 等。',
          '**集成:** MCP 模式、有文档的 Python 与 HTTP 接口,以及第三方 Zotero 插件。',
          '**扫描件:** 实验性 OCR 在主分支中,不包含在 1.9.11 发行版。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**文本去向取决于所选服务。** 用本机的 Ollama 时文本留在自己的设备上;用 Google、DeepL 或其他接口则会发给该提供方。',
          '版面模型和 OCR 语言数据在首次使用时下载。托管演示和第三方演示是独立服务,条款各不相同。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**阅读技术论文**、需要公式完好的人。',
          '**熟悉终端**的 Ollama 用户。',
          '**不适合**需要成熟桌面应用或认证翻译的人。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类工具与替代方案',
        columns: [
          '工具',
          '定位',
          '适合选它的情况',
        ],
        rows: [
          {
            '工具': '[TranslateBooksWithLLMs](/zh/power-local-llm/translate-books-with-llms-review)',
            '定位': '支持本地 Ollama 的图书与文档翻译工具',
            '适合选它的情况': '需要翻译 EPUB、字幕或整本书',
          },
          {
            '工具': '[Immersive Translate](/zh/power-local-llm/immersive-translate-review)',
            '定位': '带 PDF 翻译功能的浏览器扩展',
            '适合选它的情况': '主要翻译网页',
          },
          {
            '工具': '[LibreTranslate](/zh/power-local-llm/libretranslate-review)',
            '定位': '带接口的自托管机器翻译服务器',
            '适合选它的情况': '想在自己的程序中离线翻译',
          },
        ],
        note: '质量取决于服务和语言;我们没有对比输出结果。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'pdf2zh.com 免费吗？',
            a: '项目将其列为免费公共服务。2026年12月25日时,文件须小于 5 MB,只翻译第一页或前20页。',
          },
          {
            q: '哪些本地模型可用？',
            a: '由 Ollama 或 Xinference 提供的模型均可指定,质量取决于模型。',
          },
          {
            q: '公式能保留吗？',
            a: '项目称保留公式、图表和版式,请用自己的论文核对。',
          },
          {
            q: '工作中能用吗？',
            a: '许可证为 AGPL-3.0,若通过网络提供修改版,需要公开源代码。请阅读许可证。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果能用终端或 Windows 压缩包,PDFMathTranslate 是翻译含公式论文的合理选择。把 pdf2zh.com 当作试用而不是产品本身;若文本必须留在本地,请自行指定本地服务。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[pdf2zh.com](https://pdf2zh.com)(托管演示及其限制)',
          '[README](https://github.com/PDFMathTranslate/PDFMathTranslate)(安装与功能)',
          '[ADVANCED.md](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/ADVANCED.md)(服务与配置)',
          '[APIS.md](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/APIS.md)(接口文档)',
          '[v1.9.11](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11)(2025年7月11日发行版)',
          '[Commits](https://github.com/PDFMathTranslate/PDFMathTranslate/commits/main)(最近的代码变更)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[TranslateBooksWithLLMs Review](/zh/power-local-llm/translate-books-with-llms-review)(图书与字幕)',
          '[Argos Translate Review](/zh/power-local-llm/argos-translate-review)(离线翻译库)',
          '[Ollama Review](/zh/power-local-llm/ollama-review)(本地模型服务)',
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
    title: 'PDFMathTranslate: نسخة pdf2zh.com تقف عند 20 صفحة',
    seoTitle: 'PDFMathTranslate: نسخة pdf2zh.com تقف عند 20 صفحة',
    intro: 'PDFMathTranslate، ويُثبَّت باسم `pdf2zh`، يترجم ملفات PDF العلمية مع الحفاظ على المعادلات والرسوم والتنسيق. النسخة العامة على [pdf2zh.com](https://pdf2zh.com) محدودة: في 25 ديسمبر 2026 كانت تقبل ملفات أقل من 5 ميغابايت، وتترجم الصفحة الأولى أو أول 20 صفحة، وتعرض خدمة Google فقط. لم يثبّت PromptQuorum البرنامج ولم يختبره.',
    metaDescription: 'PDFMathTranslate يترجم ملفات PDF مع حفظ التنسيق. النسخة على الموقع محدودة، ومحليًا يمكن استخدام Ollama، لكن الخدمة الافتراضية هي Google.',
    twitterDescription: 'نسخة pdf2zh.com تقف عند 20 صفحة. هذا ما يتطلبه التثبيت المحلي.',
    audience: 'طلاب وباحثون يريدون أبحاثًا مترجمة بمعادلات سليمة ويحتاجون إلى معرفة وجهة النص.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة PDFMathTranslate',
    targetKeywords: [
      'pdfmathtranslate',
      'pdf2zh',
      'pdf2zh ollama',
      'ترجمة pdf محليا',
      'ترجمة pdf مع الحفاظ على التنسيق',
    ],
    current_models_mentioned: [
      'gemma2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PDFMathTranslate أداة برخصة AGPL-3.0 تترجم أبحاث PDF مع حفظ المعادلات والتنسيق، عبر سطر الأوامر أو المتصفح أو Docker.** **التثبيت المحلي لا يعني الخصوصية تلقائيًا: خدمة الترجمة الافتراضية هي Google.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يستطيع PDFMathTranslate ترجمة ملف PDF دون اتصال تمامًا؟',
        answer: 'يمكنه استخدام نموذج محلي عبر Ollama فيذهب النص إلى خادم النماذج لديك. لكن التشغيل الأول ينزّل نموذجًا للتخطيط، والخدمة الافتراضية عبر الإنترنت.',
        bullets: [
          'مجاني ومفتوح المصدر برخصة AGPL-3.0.',
          'للترجمة المحلية اختر `-s ollama:model`.',
          'ملف ZIP لويندوز أو حزمة Python أو Docker.',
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
        label: 'قبل تثبيت PDFMathTranslate',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو PDFMathTranslate؟',
        anchor: 'what-is-pdfmathtranslate',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ماذا يفعل',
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
            text: 'PDFMathTranslate أداة تترجم مستندات PDF وتُخرج نسخة مترجمة ونسخة ثنائية اللغة بالتنسيق الأصلي.',
          },
          {
            type: 'plain-terms',
            text: 'تعطيه بحثًا علميًا فيعيد الصفحات نفسها بلغة أخرى مع بقاء المعادلات والأشكال في مواضعها.',
          },
        ],
        items: [
          'الصيانة: [حُدِّثت الشيفرة](https://github.com/PDFMathTranslate/PDFMathTranslate/commits/main) في 18 أكتوبر 2026، فلا ينطبق تحذير التوقف. أحدث [إصدار](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11) جاهز هو 1.9.11 بتاريخ 11 يوليو 2025.',
          'المخرجات: ملف PDF مترجم وآخر ثنائي اللغة.',
          'النماذج المحلية: Ollama وXinference ضمن الخدمات، وArgos Translate إضافة اختيارية.',
          'الوكلاء: يتضمن وضع MCP.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت PDFMathTranslate',
        content: [
          '**تحقق من الخدمة التي ستستقبل نصك قبل ترجمة أي مستند خاص.**',
        ],
        items: [
          'الافتراضي: قائمة الخدمات تحدد [Google افتراضيًا](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/ADVANCED.md)، فيُرسل النص إليها. اضبط `-s` على Ollama لاستخدام نموذج محلي.',
          'النسخة المستضافة: [pdf2zh.com](https://pdf2zh.com) نسخة مستضافة من واجهة الويب؛ ملفاتك تغادر جهازك، ولم نجد هناك سياسة خصوصية. وفي 25 ديسمبر 2026 كانت تعرض الإصدار 1.9.6.',
          'الإصدارات: يصف README الحالي ميزتي OCR و`--ultrafast`، لكن إصدار 11 يوليو 2025 أقدم منهما.',
          'المفاتيح: تقول الوثائق إن إعدادات الخدمات تُحفظ في `~/.config/PDFMathTranslate/config.json`، فاحمِ هذا الملف إن خزّنت فيه مفاتيح API.',
        ],
        note: 'قُرئت المعلومات في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum برنامج PDFMathTranslate ولم يختبره.',
      },
      overview: {
        id: 'what-is-pdfmathtranslate',
        title: 'ما هو PDFMathTranslate؟',
        content: [
          '**يقرأ PDFMathTranslate ملف PDF ويتعرف على تخطيطه ثم يستبدل بالنص ترجمة.** ووفق المشروع تبقى المعادلات والرسوم والفهارس والتعليقات في أماكنها.',
          'الأمر هو `pdf2zh`. يُطوَّر الإصدار 2.0 في مستودع منفصل هو PDFMathTranslate-next؛ وهذه المراجعة عن المشروع الأصلي.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**اختر ملف ZIP لويندوز أو حزمة Python أو Docker.** تفتح واجهة الويب على `localhost:7860`.',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'الموقع الرسمي',
            'كيفية الحصول عليه': '[pdf2zh.com](https://pdf2zh.com)، نسخة مستضافة',
          },
          {
            'الخيار': 'Windows',
            'كيفية الحصول عليه': '[pdf2zh-v1.9.11-win64.zip](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11)',
          },
          {
            'الخيار': 'حزمة Python',
            'كيفية الحصول عليه': '`uv tool install --python 3.12 pdf2zh`',
          },
          {
            'الخيار': 'واجهة المتصفح',
            'كيفية الحصول عليه': '`pdf2zh -i`',
          },
          {
            'الخيار': 'Docker',
            'كيفية الحصول عليه': '`docker run -d -p 7860:7860 byaidu/pdf2zh`',
          },
          {
            'الخيار': 'نموذج محلي',
            'كيفية الحصول عليه': '`pdf2zh paper.pdf -s ollama:gemma2 -lo de`',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيفية الحصول عليه': '[PDFMathTranslate/PDFMathTranslate](https://github.com/PDFMathTranslate/PDFMathTranslate), AGPL-3.0',
          },
          {
            'الخيار': 'السعر',
            'كيفية الحصول عليه': 'مجاني؛ الخدمات المدفوعة تُحاسَب على حدة',
          },
        ],
        note: 'يطلب README إصدار Python 3.11 أو 3.12. يُثبَّت Ollama على حدة ويُنزَّل النموذج؛ و`gemma2` هو اسم النموذج الافتراضي في الوثائق.',
      },
      features: {
        id: 'key-features',
        title: 'ماذا يفعل',
        content: [
          '**الميزات الموثقة موجهة إلى الأبحاث العلمية.**',
        ],
        items: [
          '**التنسيق:** تُحفظ المعادلات والرسوم والتعليقات وفق المشروع.',
          '**ملفان:** إخراج أحادي اللغة وثنائي اللغة.',
          '**الخدمات:** Google وBing وDeepL وواجهات متوافقة مع OpenAI وOllama وXinference وغيرها.',
          '**التكامل:** وضع MCP، وواجهتا Python وHTTP موثقتان، وإضافة Zotero من طرف ثالث.',
          '**المستندات الممسوحة:** يوجد OCR تجريبي في الفرع الرئيسي، وليس في الإصدار 1.9.11.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**وجهة النص تعتمد على الخدمة التي تختارها.** مع Ollama على حاسوبك يبقى النص على أجهزتك، ومع Google أو DeepL أو واجهة API يُرسل إلى المزوّد.',
          'يُنزَّل نموذج التخطيط وبيانات OCR عند أول استخدام. النسخة المستضافة ونسخ الأطراف الثالثة خدمات منفصلة لها شروطها.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**قرّاء الأبحاث التقنية** الذين يريدون معادلات سليمة.',
          '**مستخدمو Ollama** المرتاحون مع الطرفية.',
          '**لا يناسبك** إن أردت تطبيق سطح مكتب مصقولًا أو ترجمة معتمدة.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'الأداة',
          'ما هي',
          'اختره عندما',
        ],
        rows: [
          {
            'الأداة': '[TranslateBooksWithLLMs](/ar/power-local-llm/translate-books-with-llms-review)',
            'ما هي': 'مترجم كتب ومستندات يدعم Ollama محليًا',
            'اختره عندما': 'تترجم EPUB أو ترجمات أفلام أو كتبًا كاملة',
          },
          {
            'الأداة': '[Immersive Translate](/ar/power-local-llm/immersive-translate-review)',
            'ما هي': 'إضافة متصفح فيها ترجمة PDF',
            'اختره عندما': 'تترجم صفحات الويب في المقام الأول',
          },
          {
            'الأداة': '[LibreTranslate](/ar/power-local-llm/libretranslate-review)',
            'ما هي': 'خادم ترجمة آلية مستضاف ذاتيًا بواجهة API',
            'اختره عندما': 'تريد ترجمة دون اتصال لبرامجك',
          },
        ],
        note: 'تعتمد الجودة على الخدمة واللغة؛ ولم نقارن النتائج.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل pdf2zh.com مجاني؟',
            a: 'يقدمه المشروع خدمة عامة مجانية. في 25 ديسمبر 2026 كان يحدد الملفات بأقل من 5 ميغابايت والترجمة بالصفحة الأولى أو أول 20 صفحة.',
          },
          {
            q: 'ما النماذج المحلية المدعومة؟',
            a: 'يمكن اختيار أي نموذج يقدمه Ollama أو Xinference، والجودة تعتمد على النموذج.',
          },
          {
            q: 'هل تُحفظ المعادلات؟',
            a: 'يقول المشروع إن المعادلات والرسوم والتنسيق تُحفظ. تحقق على بحثك.',
          },
          {
            q: 'هل يمكن استخدامه في العمل؟',
            a: 'الرخصة AGPL-3.0 وتُلزم بمشاركة الشيفرة إن قدّمت نسخة معدلة عبر الشبكة. اقرأ نص الرخصة.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'PDFMathTranslate خيار معقول لترجمة أبحاث فيها معادلات إن كنت تستخدم الطرفية أو ملف ZIP لويندوز. تعامل مع pdf2zh.com بوصفه تجربة لا المنتج نفسه، واختر خدمة محلية بنفسك إن وجب أن يبقى النص لديك.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[pdf2zh.com](https://pdf2zh.com)، النسخة المستضافة وحدودها.',
          '[README](https://github.com/PDFMathTranslate/PDFMathTranslate)، التثبيت والميزات.',
          '[ADVANCED.md](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/ADVANCED.md)، الخدمات والإعدادات.',
          '[APIS.md](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/APIS.md)، وثائق الواجهة البرمجية.',
          '[v1.9.11](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11)، إصدار 11 يوليو 2025.',
          '[Commits](https://github.com/PDFMathTranslate/PDFMathTranslate/commits/main)، أحدث تغييرات الشيفرة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[TranslateBooksWithLLMs Review](/ar/power-local-llm/translate-books-with-llms-review)، للكتب والترجمات.',
          '[Argos Translate Review](/ar/power-local-llm/argos-translate-review)، مكتبة ترجمة دون اتصال.',
          '[Ollama Review](/ar/power-local-llm/ollama-review)، خادم النماذج المحلي.',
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
    title: 'PDFMathTranslate 리뷰: pdf2zh.com은 20쪽까지',
    seoTitle: 'PDFMathTranslate 리뷰: pdf2zh.com은 20쪽까지',
    intro: 'PDFMathTranslate(명령 이름 `pdf2zh`)는 수식, 그래프, 레이아웃을 유지하며 논문 PDF를 번역합니다. 공개 데모 [pdf2zh.com](https://pdf2zh.com)은 제한이 있습니다. 2026년 12월 25일 기준 5MB 미만 파일만 받고, 첫 쪽이나 처음 20쪽만 번역하며, 번역 서비스는 Google뿐이었습니다. PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'PDFMathTranslate는 레이아웃을 유지하며 PDF를 번역합니다. pdf2zh.com 데모는 제한이 있고, 로컬에서는 Ollama도 쓸 수 있지만 기본 서비스는 Google입니다.',
    twitterDescription: 'pdf2zh.com 데모는 20쪽까지입니다. 로컬 설치에 필요한 것을 정리했습니다.',
    audience: '수식을 유지한 번역 논문이 필요하고 텍스트가 어디로 가는지 알아야 하는 학생과 연구자.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PDFMathTranslate 리뷰',
    targetKeywords: [
      'pdfmathtranslate',
      'pdf2zh',
      'pdf2zh ollama',
      'pdf2zh 로컬',
      'PDF 번역 레이아웃 유지',
    ],
    current_models_mentioned: [
      'gemma2',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**PDFMathTranslate는 수식과 레이아웃을 유지하며 논문 PDF를 번역하는 AGPL-3.0 도구로, 명령줄, 브라우저 화면, Docker로 사용합니다.** **로컬에 설치했다고 자동으로 비공개가 되지는 않습니다. 기본 번역 서비스가 Google입니다.**',
    quickAnswerTop: {
      ko: {
        question: 'PDFMathTranslate로 완전히 오프라인 번역이 가능합니까?',
        answer: 'Ollama로 로컬 모델을 쓰면 텍스트는 자신의 모델 서버로 갑니다. 다만 첫 실행 때 레이아웃 모델을 내려받고, 기본 서비스는 온라인입니다.',
        bullets: [
          'AGPL-3.0 무료 오픈소스입니다.',
          '로컬 번역은 `-s ollama:모델`을 지정합니다.',
          'Windows ZIP, Python 패키지, Docker를 제공합니다.',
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
        label: 'PDFMathTranslate 설치 전에 확인할 점',
        anchor: 'before-you-install',
      },
      {
        label: 'PDFMathTranslate란 무엇인가',
        anchor: 'what-is-pdfmathtranslate',
      },
      {
        label: '다운로드 및 설치',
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
        label: '누구에게 맞는가',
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
            text: 'PDFMathTranslate는 PDF 문서를 번역해 원래 레이아웃의 번역본과 대역본을 만드는 도구입니다.',
          },
          {
            type: 'plain-terms',
            text: '논문을 넣으면 수식과 그림은 그대로 둔 채 다른 언어의 같은 페이지를 돌려줍니다.',
          },
        ],
        items: [
          '유지 관리: [코드가](https://github.com/PDFMathTranslate/PDFMathTranslate/commits/main) 2026년 10월 18일에 업데이트되어 방치 경고 대상이 아닙니다. 최신 [배포판](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11) 1.9.11은 2025년 7월 11일 것입니다.',
          '출력: 번역 PDF와 대역 PDF.',
          '로컬 모델: Ollama와 Xinference가 목록에 있고 Argos Translate는 선택 추가 기능입니다.',
          '에이전트: MCP 모드가 있습니다.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'PDFMathTranslate 설치 전에 확인할 점',
        content: [
          '**비공개 문서를 번역하기 전에 어떤 서비스가 텍스트를 받는지 확인하십시오.**',
        ],
        items: [
          '기본값: 서비스 목록의 [기본은 Google](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/ADVANCED.md)이며 텍스트가 Google로 갑니다. 로컬 모델은 `-s`를 Ollama로 지정하십시오.',
          '데모: [pdf2zh.com](https://pdf2zh.com)은 웹 화면의 호스팅 버전으로 파일이 외부로 전송되며, 개인정보 처리방침은 찾지 못했습니다. 2026년 12월 25일 표시 버전은 1.9.6이었습니다.',
          '버전: OCR과 `--ultrafast`는 현재 README에 있지만 2025년 7월 11일 배포판은 그보다 이전입니다.',
          '키: 문서에 따르면 서비스 설정은 `~/.config/PDFMathTranslate/config.json`에 저장됩니다. API 키를 둔다면 이 파일을 보호하십시오.',
        ],
        note: '2026년 12월 25일에 확인한 내용이며, PromptQuorum은 PDFMathTranslate를 설치하거나 시험하지 않았습니다.',
      },
      overview: {
        id: 'what-is-pdfmathtranslate',
        title: 'PDFMathTranslate란 무엇인가',
        content: [
          '**PDFMathTranslate는 PDF의 레이아웃을 분석해 본문을 번역문으로 바꿉니다.** 프로젝트에 따르면 수식, 그래프, 목차, 주석은 제자리에 남습니다.',
          '명령은 `pdf2zh`입니다. 2.0 버전은 별도 저장소 PDFMathTranslate-next에서 개발되며, 이 글은 원래 프로젝트를 다룹니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '다운로드 및 설치',
        content: [
          '**Windows ZIP, Python 패키지, Docker 중에서 고르십시오.** 웹 화면은 `localhost:7860`에서 열립니다.',
        ],
        columns: [
          '항목',
          '얻는 방법',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '얻는 방법': '[pdf2zh.com](https://pdf2zh.com), 호스팅 데모',
          },
          {
            '항목': 'Windows',
            '얻는 방법': '[pdf2zh-v1.9.11-win64.zip](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11)',
          },
          {
            '항목': 'Python 패키지',
            '얻는 방법': '`uv tool install --python 3.12 pdf2zh`',
          },
          {
            '항목': '브라우저 화면',
            '얻는 방법': '`pdf2zh -i`',
          },
          {
            '항목': 'Docker',
            '얻는 방법': '`docker run -d -p 7860:7860 byaidu/pdf2zh`',
          },
          {
            '항목': '로컬 모델',
            '얻는 방법': '`pdf2zh paper.pdf -s ollama:gemma2 -lo de`',
          },
          {
            '항목': '소스 코드',
            '얻는 방법': '[PDFMathTranslate/PDFMathTranslate](https://github.com/PDFMathTranslate/PDFMathTranslate), AGPL-3.0',
          },
          {
            '항목': '가격',
            '얻는 방법': '무료. 유료 서비스는 별도 과금',
          },
        ],
        note: 'README는 Python 3.11 또는 3.12를 요구합니다. Ollama는 따로 설치하고 모델을 내려받아야 하며, 문서상 기본 모델 이름은 `gemma2`입니다.',
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**문서에 나온 기능은 논문에 맞춰져 있습니다.**',
        ],
        items: [
          '**레이아웃:** 프로젝트에 따르면 수식, 그래프, 주석을 보존합니다.',
          '**두 가지 파일:** 단일 언어와 대역 출력.',
          '**서비스:** Google, Bing, DeepL, OpenAI 호환 API, Ollama, Xinference 등.',
          '**연동:** MCP 모드, 문서화된 Python·HTTP API, 제3자 Zotero 플러그인.',
          '**스캔 문서:** 실험적 OCR은 개발 브랜치에 있으며 1.9.11 배포판에는 없습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**텍스트의 도착지는 선택한 서비스에 달려 있습니다.** 내 컴퓨터의 Ollama를 쓰면 내 기기에 남고, Google, DeepL, API를 쓰면 해당 제공자에게 전송됩니다.',
          '레이아웃 모델과 OCR 언어 데이터는 처음 사용할 때 내려받습니다. 호스팅 데모와 제3자 데모는 별도 서비스이며 약관도 따로 있습니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 맞는가',
        items: [
          '**기술 논문을 읽는 사람**으로 수식이 깨지지 않길 원하는 경우.',
          '**터미널에 익숙한** Ollama 사용자.',
          '**적합하지 않은 경우**: 완성도 높은 데스크톱 앱이나 공증 번역이 필요한 사람.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '도구',
          '어떤 도구인가',
          '이럴 때 선택',
        ],
        rows: [
          {
            '도구': '[TranslateBooksWithLLMs](/ko/power-local-llm/translate-books-with-llms-review)',
            '어떤 도구인가': '로컬 Ollama를 지원하는 도서·문서 번역기',
            '이럴 때 선택': 'EPUB, 자막, 책 전체를 번역할 때',
          },
          {
            '도구': '[Immersive Translate](/ko/power-local-llm/immersive-translate-review)',
            '어떤 도구인가': 'PDF 번역 기능이 있는 브라우저 확장',
            '이럴 때 선택': '주로 웹 페이지를 번역할 때',
          },
          {
            '도구': '[LibreTranslate](/ko/power-local-llm/libretranslate-review)',
            '어떤 도구인가': 'API가 있는 셀프 호스팅 번역 서버',
            '이럴 때 선택': '내 프로그램에서 오프라인 번역이 필요할 때',
          },
        ],
        note: '품질은 서비스와 언어에 따라 다르며, 결과를 비교하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'pdf2zh.com은 무료입니까?',
            a: '프로젝트는 무료 공개 서비스로 소개합니다. 2026년 12월 25일 기준 파일은 5MB 미만, 번역은 첫 쪽 또는 처음 20쪽까지였습니다.',
          },
          {
            q: '어떤 로컬 모델을 쓸 수 있습니까?',
            a: 'Ollama나 Xinference가 제공하는 모델을 지정할 수 있으며 품질은 모델에 따라 다릅니다.',
          },
          {
            q: '수식이 유지됩니까?',
            a: '프로젝트는 수식, 그래프, 레이아웃을 보존한다고 설명합니다. 자신의 논문으로 확인하십시오.',
          },
          {
            q: '업무에 써도 됩니까?',
            a: '라이선스는 AGPL-3.0이며 수정 버전을 네트워크로 제공하면 소스 공개 의무가 있습니다. 라이선스를 읽어 보십시오.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: '터미널이나 Windows ZIP을 다룰 수 있다면 수식이 많은 논문 번역에 알맞은 선택입니다. pdf2zh.com은 제품 자체가 아니라 체험판으로 보고, 텍스트를 내부에 두어야 한다면 로컬 서비스를 직접 지정하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[pdf2zh.com](https://pdf2zh.com), 호스팅 데모와 제한.',
          '[README](https://github.com/PDFMathTranslate/PDFMathTranslate), 설치와 기능.',
          '[ADVANCED.md](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/ADVANCED.md), 서비스와 설정.',
          '[APIS.md](https://github.com/PDFMathTranslate/PDFMathTranslate/blob/main/docs/APIS.md), API 문서.',
          '[v1.9.11](https://github.com/PDFMathTranslate/PDFMathTranslate/releases/tag/v1.9.11), 2025년 7월 11일 배포판.',
          '[Commits](https://github.com/PDFMathTranslate/PDFMathTranslate/commits/main), 최근 코드 변경.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[TranslateBooksWithLLMs Review](/ko/power-local-llm/translate-books-with-llms-review), 도서와 자막용.',
          '[Argos Translate Review](/ko/power-local-llm/argos-translate-review), 오프라인 번역 라이브러리.',
          '[Ollama Review](/ko/power-local-llm/ollama-review), 로컬 모델 서버.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory)',
        ],
      },
    },
  },
}
